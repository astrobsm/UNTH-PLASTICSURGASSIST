import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Deep Vein Thrombosis and Pulmonary Embolism: Diagnosis, Treatment and Prevention of Venous Thromboembolism`,

  overview: `Venous thromboembolism (VTE) is the umbrella term for two expressions of one disease: **deep vein thrombosis (DVT)**, in which a thrombus forms in a deep vein (most often of the leg or pelvis), and **pulmonary embolism (PE)**, in which thrombus, usually from those deep veins, travels through the right heart and lodges in the pulmonary arterial tree. About half of patients with proximal DVT have silent PE on imaging, and most patients with PE have demonstrable or recently embolised DVT, so the two are best thought of as a single condition that is detected at different points in its course.

For a surgeon, VTE matters for three reasons. First, surgery and trauma are among the most powerful provoking factors known: a patient having a major abdominal or pelvic cancer operation, a hip fracture fixation or a long reconstructive procedure without prophylaxis has a substantial risk of DVT, and fatal PE after an otherwise successful operation remains one of the most distressing and most preventable causes of postoperative death. Second, the surgeon is the doctor who decides on prophylaxis, who must recognise the swollen leg or the sudden breathlessness on the third postoperative day, and who must balance the need to anticoagulate against the risk of bleeding from a fresh anastomosis or raw surface. Third, some patients need procedures: catheter-directed thrombolysis, surgical or catheter embolectomy, inferior vena cava filters, and the management of anticoagulation around elective and emergency operations.

This lecture is pitched at the level of the final MBBS examination, with additional depth for residents preparing for the Part II fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It works from first principles: definitions and epidemiology; the anatomy of the deep veins and the pulmonary circulation; Virchow's triad and the biology of thrombus formation and resolution; risk factors and thrombophilia; the clinical features of DVT and PE; the structured diagnostic pathways (Wells scores, D-dimer, compression ultrasound, CT pulmonary angiography); risk stratification of PE; anticoagulant pharmacology and doses; the treatment of DVT and of PE at each risk level, including thrombolysis and embolectomy; complications such as bleeding, heparin-induced thrombocytopenia, post-thrombotic syndrome and chronic thromboembolic pulmonary hypertension; prophylaxis in surgical patients; special groups (pregnancy, cancer, children, the elderly, renal failure); and the realities of practice in a Nigerian teaching hospital where CT scanners, D-dimer assays, direct oral anticoagulants and interventional radiology may be unavailable, unaffordable or unavailable at night.

Throughout, guideline positions from the European Society of Cardiology (ESC 2019 PE guideline), the American College of Chest Physicians (CHEST), the American Society of Hematology (ASH 2020) and the National Institute for Health and Care Excellence (NICE NG158 and NG89) are used. Where they differ, this is stated. The principles are stable even where details change: estimate probability before testing, test in the right order, anticoagulate promptly and adequately, reserve reperfusion for the patient whose life is threatened, and above all prevent the disease in the first place.`,

  learningObjectives: [
    `Define deep vein thrombosis, pulmonary embolism, provoked and unprovoked VTE, and the ESC risk classes of acute PE.`,
    `Explain Virchow's triad, the anatomy of the deep venous system and the haemodynamic consequences of acute PE on the right ventricle.`,
    `List the major acquired and inherited risk factors for VTE, including those of particular importance in Nigeria such as sickle cell disease, HIV infection, pregnancy and the puerperium.`,
    `Apply the Wells scores, D-dimer testing (including age-adjusted cut-offs), PERC and the YEARS algorithm to choose and interpret investigations for suspected DVT and PE.`,
    `Prescribe initial and long-term anticoagulation with correct agent, dose, monitoring and duration, and manage anticoagulant-related bleeding and heparin-induced thrombocytopenia.`,
    `State the indications, contraindications and options for reperfusion in PE (systemic thrombolysis, catheter-directed therapy, surgical embolectomy) and for inferior vena cava filters.`,
    `Assess surgical patients for VTE risk with a structured tool and prescribe appropriate mechanical and pharmacological prophylaxis, including timing around neuraxial anaesthesia.`,
    `Adapt diagnosis and treatment to pregnancy, cancer, children, the elderly, renal impairment and to resource-limited practice.`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `Precise terms prevent confused management decisions, and several of them carry direct treatment consequences. Knowing how common the disease is, and in whom, explains why every surgical patient needs a risk assessment.`,
      subsections: [
        {
          title: `Core definitions`,
          content: `- **Venous thromboembolism (VTE)**: the collective term for DVT and PE.
- **Deep vein thrombosis (DVT)**: thrombus in a deep vein. In the leg it is classified as **proximal** (popliteal vein or above: popliteal, femoral, common femoral and iliac veins) or **distal** (isolated calf DVT, confined to the posterior tibial, peroneal, anterior tibial, gastrocnemial or soleal veins).
- **Iliofemoral DVT**: thrombus involving the iliac vein and/or common femoral vein; it carries the highest risk of post-thrombotic syndrome and is the group in which early thrombus removal is sometimes considered.
- **Pulmonary embolism (PE)**: obstruction of the pulmonary arterial tree by thrombus that has travelled from elsewhere, usually the deep veins of the leg or pelvis. Non-thrombotic emboli (fat, amniotic fluid, air, tumour, septic material) are separate entities with different management.
- **Superficial vein thrombosis (superficial thrombophlebitis)**: thrombus in a superficial vein such as the great saphenous vein. It is not DVT, but it can extend into the deep system, especially near the saphenofemoral junction.
- **Upper extremity DVT**: thrombus in the subclavian, axillary or brachial veins, usually related to central venous catheters or pacing leads; primary effort thrombosis (Paget–Schroetter syndrome) occurs with thoracic outlet compression.`,
        },
        {
          title: `Provoked, unprovoked and cancer-associated VTE`,
          content: `Classification by provocation determines the duration of anticoagulation and is therefore one of the most important clinical judgements.

| Category | Definition | Typical examples | Implication |
|---|---|---|---|
| Provoked by a major transient factor | VTE within about 3 months of a strong, reversible risk factor | Surgery under general anaesthesia over 30 minutes, hospital admission with bed rest of 3 days or more, caesarean section, major trauma | Low recurrence after stopping; 3 months of anticoagulation usually enough |
| Provoked by a minor transient factor | Weaker reversible factor | Oestrogen therapy, pregnancy, long-haul travel, minor leg injury with reduced mobility | Intermediate recurrence risk; usually 3 months, individualise |
| Persistent risk factor | Factor that continues | Active cancer, inflammatory bowel disease, antiphospholipid syndrome | High recurrence; extended treatment |
| Unprovoked | No identifiable provoking factor | Spontaneous DVT in a previously well adult | High recurrence risk (roughly 10% in the first year after stopping); consider extended treatment |

The ESC 2019 guideline discourages the label "idiopathic" and recommends describing risk factors as transient or persistent and major or minor.`,
        },
        {
          title: `Massive, submassive and the ESC risk classes`,
          content: `Older literature divides PE into **massive** (with shock or hypotension), **submassive** (normotensive but with right ventricular dysfunction) and **non-massive**. The ESC 2019 guideline replaced these with risk classes based on early mortality: **high risk**, **intermediate-high risk**, **intermediate-low risk** and **low risk**. "High-risk PE" corresponds to massive PE, and "intermediate-high risk" broadly to submassive PE with both imaging and biomarker evidence of right ventricular strain. Examiners accept both vocabularies, but the ESC classes are now standard and are developed in detail in the risk stratification section.`,
        },
        {
          title: `Global burden of VTE`,
          content: `VTE is the third commonest acute cardiovascular syndrome after myocardial infarction and stroke. In population studies from Europe and North America the annual incidence is about 1–2 per 1,000 adults, rising steeply with age from well under 1 per 1,000 in young adults to several per 1,000 after the age of 70 years. Roughly two thirds of first events present as DVT alone and one third as PE with or without DVT. About half of all VTE events are associated with recent hospital admission or surgery, which is why hospital-acquired VTE is regarded as a leading preventable cause of hospital death and why thromboprophylaxis is a core patient safety indicator in many health systems.

Untreated PE has a historical mortality of around 30%, largely from recurrent embolism; with prompt anticoagulation, in-hospital mortality for haemodynamically stable patients falls to the low single figures, but it remains high (often quoted above 15–25%) in patients presenting in shock and higher still with cardiac arrest. Many deaths from PE are sudden and occur before diagnosis, so autopsy series consistently show that PE is under-recognised in life.`,
        },
        {
          title: `VTE in Africa and Nigeria`,
          content: `It was once widely taught that VTE is rare in Africans. That belief is not supported by modern evidence. In the United States, Black Americans have an incidence of VTE at least as high as, and in several cohorts higher than, White Americans, despite the rarity of factor V Leiden and the prothrombin G20210A mutation in people of African ancestry. In sub-Saharan Africa, systematic reviews of hospital-based studies have found VTE to be a substantial and under-diagnosed problem, with low rates of risk assessment and thromboprophylaxis in surgical and medical inpatients. Nigerian surveys of surgeons and of hospital practice have repeatedly reported that prophylaxis is used inconsistently, often only after a colleague has seen a fatal PE.

Several risk factors are disproportionately common in our population:

- **Sickle cell disease**, which is associated with an increased risk of VTE and of in situ pulmonary thrombosis, and whose acute chest syndrome can mimic PE.
- **HIV infection**, especially with low CD4 counts, opportunistic infection or protease inhibitor therapy.
- **Pregnancy and the puerperium**, with a high burden of caesarean section and postpartum haemorrhage.
- **Late-presenting cancer**, often with bulky pelvic or abdominal disease compressing veins.
- **Trauma**, particularly road traffic injuries with lower limb fractures managed by prolonged traction and bed rest, and traditional bone setter complications.
- **Obesity**, which is rising in Nigerian cities.

Reliable national incidence figures for Nigeria do not exist, partly because diagnostic imaging and autopsy are limited. The practical lesson is to assume that our patients carry at least the same risk as those in the published trials, and to apply risk assessment and prophylaxis accordingly.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `Understanding where thrombi start, how they propagate and how they kill depends on the anatomy of the deep veins of the lower limb and the physiology of the right ventricle.`,
      subsections: [
        {
          title: `Deep veins of the lower limb`,
          content: `In the calf, the **anterior tibial, posterior tibial and peroneal (fibular) veins** run as paired venae comitantes alongside their arteries. The **soleal sinuses** and **gastrocnemial veins** are large, valveless venous reservoirs within the calf muscles; they are the commonest site of origin of DVT because blood stagnates in them during immobility. The tibial and peroneal veins unite to form the **popliteal vein** behind the knee, which continues through the adductor hiatus as the **femoral vein**. The femoral vein joins the **profunda (deep) femoral vein** to form the **common femoral vein**, which passes under the inguinal ligament to become the **external iliac vein**. The external and internal iliac veins form the **common iliac vein**, and the two common iliac veins join to form the **inferior vena cava** at about the level of the fifth lumbar vertebra.

Two anatomical points are examined frequently:

- The vessel once called the "superficial femoral vein" is a **deep** vein. The old name led clinicians to withhold anticoagulation for "superficial" thrombosis that was actually proximal DVT, so the term **femoral vein** is now recommended.
- The **left common iliac vein** is crossed and can be compressed by the right common iliac artery against the fifth lumbar vertebra (**May–Thurner or iliac vein compression syndrome**). This partly explains why iliofemoral DVT is more common on the left, particularly in young women.

The **superficial veins** (great and small saphenous systems) drain into the deep system at the saphenofemoral and saphenopopliteal junctions and through perforating veins. Thrombus in the great saphenous vein within about 3 cm of the saphenofemoral junction can propagate into the common femoral vein.`,
        },
        {
          title: `The calf muscle pump and venous valves`,
          content: `About 90% of venous return from the leg passes through the deep veins. On standing, the hydrostatic column from the heart to the foot is opposed by the **calf muscle pump**: contraction of gastrocnemius and soleus squeezes the deep veins and sinuses, propelling blood upward, while bicuspid **valves** prevent reflux. When the muscles relax, deep venous pressure falls and blood flows in from the superficial system through the perforators. Immobility, paralysis, anaesthesia and plaster casts abolish this pump. Valve cusp sinuses are areas of low flow and relative hypoxia where thrombi characteristically begin. Destruction of valves by thrombus and its subsequent recanalisation causes chronic venous hypertension, the basis of post-thrombotic syndrome.`,
        },
        {
          title: `The pulmonary circulation and the right ventricle`,
          content: `The pulmonary circulation is a high-flow, low-pressure, low-resistance bed with a normal mean pulmonary artery pressure of about 15 mmHg. It has a large reserve: in a previously healthy person more than about 30–50% of the vascular bed must be obstructed before pulmonary pressure rises appreciably. The right ventricle is thin-walled and adapted to volume rather than pressure work. Acutely, a normal right ventricle cannot generate a mean pulmonary artery pressure much above 40 mmHg, so a markedly raised pulmonary artery pressure in apparently acute PE suggests chronic disease.

The lungs have a **dual blood supply** (pulmonary and bronchial arteries) and also receive oxygen from the airways, which is why most emboli do not cause infarction. Pulmonary infarction is commoner with small peripheral emboli and in patients with heart failure or lung disease.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `In 1856 Rudolf Virchow described the three factors that predispose to thrombosis. They remain the framework for understanding every risk factor.

| Element of Virchow's triad | Mechanism | Clinical examples |
|---|---|---|
| Stasis of blood flow | Loss of calf pump, low flow in valve sinuses, venous compression | Surgery and anaesthesia, bed rest, paralysis, plaster cast, long travel, heart failure, pelvic mass, gravid uterus |
| Vessel wall injury or endothelial activation | Exposure of tissue factor and subendothelium, inflammatory activation | Trauma, hip and knee surgery, central venous catheters, previous DVT, sepsis |
| Hypercoagulability | Increased procoagulants, reduced natural anticoagulants, impaired fibrinolysis | Cancer, pregnancy, oestrogens, nephrotic syndrome, inflammatory disease, thrombophilias, sickle cell disease, HIV, dehydration |`,
      subsections: [
        {
          title: `Formation and propagation of venous thrombus`,
          content: `Venous thrombi are **red thrombi**: rich in fibrin and red cells with fewer platelets, unlike the platelet-rich white thrombi of arterial disease. This is why anticoagulants rather than antiplatelet agents are the mainstay of VTE treatment. Thrombus usually begins in a valve pocket of a calf vein, where low flow and local hypoxia activate the endothelium, leucocytes and platelets and expose tissue factor. Neutrophil extracellular traps and activated platelets amplify coagulation.

Most calf thrombi lyse spontaneously. Perhaps one in five extends into the popliteal and femoral veins if untreated, and it is these proximal thrombi that cause most clinically important PE. Some thrombi, notably iliofemoral thrombi in pregnancy, cancer and May–Thurner syndrome, start proximally. A freshly formed thrombus has a loose, non-adherent "free-floating" tail that is particularly liable to embolise. Over days to weeks the thrombus becomes organised: fibroblasts and new capillaries invade it, it adheres to the wall and is partly recanalised, often leaving a scarred vein with incompetent valves.`,
        },
        {
          title: `Haemodynamics of acute PE`,
          content: `PE kills through acute **right ventricular failure**. The sequence is a useful one to draw in an examination:

1. Thrombus obstructs the pulmonary arterial tree, and released vasoconstrictors (thromboxane A2, serotonin) and hypoxic vasoconstriction add to the rise in pulmonary vascular resistance.
2. Right ventricular afterload rises abruptly; the right ventricle dilates, its wall tension and oxygen demand rise, and its contraction is prolonged.
3. The interventricular septum bulges towards the left ventricle, which together with reduced right ventricular output impairs left ventricular filling.
4. Cardiac output and systemic blood pressure fall, so right coronary perfusion falls while right ventricular demand is high, causing right ventricular ischaemia (reflected in a rise in troponin).
5. The resulting spiral of ischaemia, falling output and hypotension leads to obstructive shock, pulseless electrical activity and death.

Gas exchange is impaired by ventilation–perfusion mismatch, low mixed venous oxygen saturation from low cardiac output, and occasionally right-to-left shunting through a patent foramen ovale, which can also cause paradoxical systemic embolism and stroke. Hyperventilation produces hypocapnia and respiratory alkalosis.`,
        },
        {
          title: `Natural history and resolution`,
          content: `With anticoagulation, the body's fibrinolytic system resolves most pulmonary emboli over weeks to months, and the right ventricle usually recovers. Anticoagulants do not dissolve clot directly; they prevent propagation and recurrence while endogenous fibrinolysis does the work. In a minority, emboli organise into fibrotic obstructions that cause **chronic thromboembolic pulmonary hypertension (CTEPH)**, reported in roughly 2–4% of PE survivors in prospective series. In the leg, persistent obstruction and valve damage lead to **post-thrombotic syndrome**, which develops in a substantial proportion (often quoted at 20–50%) of patients after proximal DVT despite adequate anticoagulation.`,
        },
      ],
    },
    {
      title: `Risk Factors and Thrombophilia`,
      content: `Most patients with VTE have more than one risk factor, and risks multiply rather than add. A useful approach is to group factors as strong, moderate and weak, as the ESC guideline does.

| Strength | Risk factors |
|---|---|
| Strong (odds ratio above about 10) | Lower limb fracture, hip or knee replacement, major trauma, spinal cord injury, hospitalisation for heart failure or atrial fibrillation within 3 months, myocardial infarction within 3 months, previous VTE |
| Moderate (odds ratio about 2–9) | Arthroscopic knee surgery, central venous lines, chemotherapy, congestive heart or respiratory failure, oral contraceptives and hormone replacement therapy, postpartum period, malignancy (highest with metastatic disease), autoimmune and inflammatory bowel disease, blood transfusion, infection (pneumonia, urinary tract infection, HIV), thrombophilia, stroke with paralysis, superficial vein thrombosis, in vitro fertilisation |
| Weak (odds ratio below about 2) | Bed rest over 3 days, prolonged sitting (long car or air travel), increasing age, obesity, pregnancy (antepartum), varicose veins, laparoscopic surgery, diabetes, hypertension |

Surgery deserves emphasis. The risk depends on the type and duration of operation, the underlying disease (especially cancer), anaesthetic technique, postoperative immobility and patient factors. Major orthopaedic surgery of the lower limb, pelvic cancer surgery, major trauma and spinal cord injury carry the highest risk; the risk persists for weeks after discharge, which underlies extended prophylaxis.`,
      subsections: [
        {
          title: `Inherited and acquired thrombophilias`,
          content: `| Thrombophilia | Nature | Notes |
|---|---|---|
| Factor V Leiden | Inherited; activated protein C resistance | Commonest inherited thrombophilia in Europeans; very rare in indigenous West Africans |
| Prothrombin G20210A | Inherited; raised prothrombin | Also rare in people of African ancestry |
| Protein C deficiency | Inherited or acquired | Warfarin-induced skin necrosis if warfarin is started without heparin cover |
| Protein S deficiency | Inherited or acquired | Levels fall in pregnancy and with oestrogen |
| Antithrombin deficiency | Inherited or acquired (nephrotic syndrome, heparin) | Strongest inherited risk; may cause heparin resistance |
| Antiphospholipid syndrome | Acquired autoimmune | Arterial and venous thrombosis, pregnancy loss; warfarin preferred over DOACs, especially if triple positive |
| Hyperhomocysteinaemia, raised factor VIII | Mixed | Weak associations |

Routine thrombophilia testing after a first VTE is **not** recommended by NICE, ASH or the ESC, because results rarely change management and testing is confounded by acute thrombosis (protein C, S and antithrombin fall) and by anticoagulants. Testing is reserved for selected patients, for example a young patient with unprovoked VTE and a strong family history when extended treatment is under discussion, or suspected antiphospholipid syndrome, in whom the choice of anticoagulant changes.`,
        },
        {
          title: `Cancer and occult malignancy`,
          content: `Cancer raises VTE risk several-fold, most with pancreatic, gastric, brain, lung, ovarian, haematological and metastatic cancers, and with chemotherapy, hormonal therapy, central lines and surgery. Conversely, a small proportion of patients presenting with unprovoked VTE have an undiagnosed cancer. NICE NG158 recommends a review of the history, a physical examination and baseline blood tests (full blood count, renal and liver function, clotting screen), with further investigation for cancer only when there are relevant symptoms or signs. Other guidance describes a similar "limited screening" approach that adds a chest radiograph, urinalysis and age-appropriate cancer screening. Extensive CT screening is not recommended, because a randomised trial (SOME, Carrier and colleagues, NEJM 2015) found that adding CT of the abdomen and pelvis to limited screening did not detect significantly more occult cancers.`,
        },
      ],
    },
    {
      title: `Clinical Features of Deep Vein Thrombosis`,
      content: `Clinical diagnosis of DVT is unreliable: many patients with typical signs do not have DVT, and many DVTs, particularly postoperative calf thrombi, are asymptomatic. Symptoms and signs therefore serve to raise suspicion and to calculate pretest probability, not to confirm or exclude the diagnosis.`,
      subsections: [
        {
          title: `Symptoms and signs`,
          content: `- **Unilateral leg swelling**, often of the calf, sometimes the whole leg in proximal DVT. Measure calf circumference 10 cm below the tibial tuberosity on both sides; a difference of more than 3 cm is significant.
- **Pain or tenderness**, typically along the course of the deep veins (calf, popliteal fossa, medial thigh).
- **Pitting oedema** confined to the symptomatic leg.
- **Warmth and erythema**, and **dilated superficial collateral veins** (not varicose veins).
- A **palpable cord** is more characteristic of superficial thrombophlebitis.
- **Homans' sign** (calf pain on passive dorsiflexion) is neither sensitive nor specific and should not be relied upon; some teachers discourage it because of the theoretical risk of dislodging thrombus.
- Low-grade fever and tachycardia may occur, and an unexplained postoperative pyrexia or tachycardia should prompt examination of the legs.`,
        },
        {
          title: `Severe forms: phlegmasia and venous gangrene`,
          content: `Massive iliofemoral thrombosis may obstruct nearly all venous outflow.

| Syndrome | Features | Mechanism | Management priority |
|---|---|---|---|
| Phlegmasia alba dolens | Painful, swollen, pale (white) leg | Iliofemoral thrombosis with sparing of collaterals; oedema compromises perfusion | Anticoagulation, elevation; consider thrombus removal |
| Phlegmasia cerulea dolens | Massively swollen, intensely painful, blue or purple leg, often with blistering | Near-total venous outflow obstruction including collaterals; raised compartment pressure reduces arterial inflow | Emergency: heparin, elevation, urgent thrombus removal (catheter-directed or surgical), fasciotomy if compartment syndrome |
| Venous gangrene | Tissue necrosis of digits or foot | Progression of phlegmasia cerulea dolens | Often marks underlying cancer or heparin-induced thrombocytopenia; amputation may be needed |

Phlegmasia cerulea dolens can cause shock from fluid sequestration in the leg and carries a high risk of PE and limb loss. It should be recognised as a limb- and life-threatening emergency, and the warfarin-associated form (from protein C depletion, often in cancer or heparin-induced thrombocytopenia) is a recognised trap.`,
        },
        {
          title: `Differential diagnosis of the painful swollen leg`,
          content: `| Condition | Distinguishing features |
|---|---|
| Cellulitis | Spreading, well-demarcated erythema, fever, portal of entry such as a fissure between the toes; can coexist with DVT |
| Ruptured Baker's (popliteal) cyst | Known knee arthritis, sudden calf pain, bruising around the malleolus ("crescent sign"); ultrasound shows the cyst |
| Calf muscle tear or haematoma | Sudden pain during exertion, bruising; patient on anticoagulants may bleed into muscle |
| Superficial thrombophlebitis | Tender, red, palpable cord along a superficial vein; needs ultrasound to exclude deep extension |
| Lymphoedema | Painless, non-pitting later, involves dorsum of foot ("buffalo hump", Stemmer sign); filarial lymphoedema and podoconiosis in endemic areas |
| Chronic venous insufficiency | Long history, varicose veins, pigmentation, lipodermatosclerosis |
| Compartment syndrome | Recent trauma or reperfusion, pain on passive stretch, tense compartment |
| Pyomyositis | Common in tropical practice; fever, woody induration of a muscle, pus on aspiration or ultrasound |
| Systemic causes | Heart failure, nephrotic syndrome, hypoalbuminaemia, calcium channel blockers: usually bilateral |

When the leg is swollen bilaterally, also consider bilateral DVT or an inferior vena cava thrombosis, for example from a pelvic tumour.`,
        },
      ],
    },
    {
      title: `Clinical Features and Risk Stratification of PE`,
      content: `PE has a wide spectrum, from an incidental finding on a staging CT scan to sudden cardiac arrest. Its symptoms overlap with almost every cardiorespiratory emergency, so the key skill is to think of it.`,
      subsections: [
        {
          title: `Symptoms and signs of PE`,
          content: `- **Dyspnoea**, usually of sudden onset, is the commonest symptom. It may be the only complaint, particularly in central PE.
- **Pleuritic chest pain** and **haemoptysis** suggest peripheral emboli with pulmonary infarction.
- **Syncope** or **presyncope** suggests a large embolus with transient fall in cardiac output.
- **Tachypnoea** and **tachycardia** are the commonest signs; hypoxaemia is frequent but a normal saturation does not exclude PE.
- Signs of **right ventricular strain**: raised jugular venous pressure, a loud pulmonary component of the second heart sound, right ventricular heave, tricuspid regurgitation.
- **Hypotension**, cool peripheries and altered consciousness indicate obstructive shock.
- In the surgical patient, PE classically appears between the fifth and tenth postoperative days, often when the patient first strains or mobilises, but it can occur at any time including after discharge.
- Signs of DVT are present in only a minority of patients with PE.`,
        },
        {
          title: `Differential diagnosis of suspected PE`,
          content: `| Condition | Clues |
|---|---|
| Acute coronary syndrome | Central crushing pain, regional ST changes, troponin rise with regional wall motion abnormality |
| Pneumonia | Fever, productive cough, focal consolidation; can coexist with PE in sepsis |
| Pneumothorax | Sudden pleuritic pain, absent breath sounds, visible on radiograph or ultrasound |
| Aortic dissection | Tearing pain radiating to the back, pulse or blood pressure differential; never thrombolyse without excluding it when suspected |
| Acute heart failure or pericardial tamponade | Bilateral crackles or pulsus paradoxus; echocardiography distinguishes |
| Postoperative atelectasis | Early postoperative days, improves with physiotherapy; does not cause right ventricular dilatation |
| Acute chest syndrome in sickle cell disease | Chest pain, fever, new infiltrate; in situ pulmonary thrombosis and fat embolism may coexist |
| Fat embolism syndrome | Long bone fracture, petechiae, confusion and hypoxaemia within 24–72 hours |
| Sepsis and anaemia | Tachycardia and breathlessness without vascular obstruction |`,
        },
        {
          title: `ESC 2019 risk classes of acute PE`,
          content: `Risk stratification has two steps: first identify haemodynamic instability, then, for stable patients, combine a clinical score with markers of right ventricular dysfunction.

| Risk class | Haemodynamic instability | PESI III–V or sPESI 1 or more | RV dysfunction on echo or CTPA | Raised troponin |
|---|---|---|---|---|
| High | Yes | Not needed | Present | Not needed |
| Intermediate-high | No | Yes | Present | Present |
| Intermediate-low | No | Yes | One or none present | One or none present |
| Low | No | No (PESI I–II, sPESI 0) | Assessment optional; if done, absent | Assessment optional; if done, normal |

**Haemodynamic instability** means any of: cardiac arrest; obstructive shock (systolic blood pressure below 90 mmHg or vasopressors needed despite adequate filling, with end-organ hypoperfusion); or persistent hypotension (systolic below 90 mmHg or a drop of 40 mmHg or more for over 15 minutes, not caused by arrhythmia, hypovolaemia or sepsis).

The **simplified PESI (sPESI)** gives one point each for age over 80 years, cancer, chronic cardiopulmonary disease, heart rate of 110 per minute or more, systolic pressure below 100 mmHg and arterial oxygen saturation below 90%. A score of 0 identifies low-risk patients with 30-day mortality around 1%. Note the ESC rule that a patient with sPESI 0 in whom right ventricular dysfunction or a raised troponin is nevertheless found is placed in the **intermediate-low** class, not the low class. The **Hestia criteria** are an alternative checklist used to select patients for home treatment.`,
        },
      ],
    },
    {
      title: `Diagnosis of Suspected DVT`,
      content: `The modern diagnostic approach is a sequence: estimate the clinical (pretest) probability with a validated score, use D-dimer to rule out disease in patients of low or unlikely probability, and use imaging for the rest. Skipping steps leads either to missed thrombosis or to unnecessary scans and anticoagulation.`,
      subsections: [
        {
          title: `The two-level Wells score for DVT`,
          content: `| Clinical feature | Points |
|---|---|
| Active cancer (treatment within 6 months or palliative) | 1 |
| Paralysis, paresis or recent plaster immobilisation of the leg | 1 |
| Recently bedridden for 3 days or more, or major surgery within 12 weeks | 1 |
| Localised tenderness along the distribution of the deep veins | 1 |
| Entire leg swollen | 1 |
| Calf swelling more than 3 cm compared with the other leg | 1 |
| Pitting oedema confined to the symptomatic leg | 1 |
| Collateral superficial veins (non-varicose) | 1 |
| Previously documented DVT | 1 |
| Alternative diagnosis at least as likely as DVT | minus 2 |

A score of **2 or more** means DVT is **likely**; **1 or less** means DVT is **unlikely**. The Wells score was validated in outpatients; it performs less well in hospital inpatients and is not validated in pregnancy, where the LEFt rule (left leg, oedema with calf difference of 2 cm or more, first trimester) has been proposed.`,
        },
        {
          title: `D-dimer: what it can and cannot do`,
          content: `D-dimer is a degradation product of cross-linked fibrin. It rises whenever fibrin is formed and lysed, so it is highly **sensitive** for acute VTE but poorly **specific**. It is raised after surgery and trauma, in cancer, infection, pregnancy, sickle cell crisis, liver disease and old age.

- Its value lies in a **negative** result in a patient with an unlikely or low clinical probability, which safely excludes VTE without imaging when a high-sensitivity (ELISA or immunoturbidimetric) assay is used.
- A **positive** D-dimer does not diagnose VTE; it only means imaging is needed.
- In a patient with a **likely** probability, a normal D-dimer is not sufficient on its own in most algorithms; go straight to imaging.
- In postoperative patients D-dimer is nearly always raised, so it adds little in the first weeks after major surgery; go to ultrasound.
- **Age-adjusted cut-off**: for patients over 50 years, use age multiplied by 10 micrograms per litre (fibrinogen-equivalent units) as the upper limit. In the ADJUST-PE study (Righini and colleagues, JAMA 2014) this increased the proportion of older patients in whom PE could be excluded without imaging, without loss of safety. It is recommended by the ESC for PE and widely used for DVT.`,
        },
        {
          title: `Compression ultrasonography`,
          content: `**Compression ultrasonography (CUS)** is the imaging test of choice for DVT. The principal diagnostic criterion is **non-compressibility** of the vein under gentle probe pressure; a normal vein collapses completely. Visible echogenic thrombus, loss of phasic flow and absent augmentation on Doppler support the diagnosis.

There are two accepted strategies:

- **Proximal (two-point or three-point) CUS** examines the common femoral and popliteal veins. It is quick and can be learned by non-radiologists, but because it does not image the calf, a negative scan in a patient with a likely Wells score is repeated after about one week (or a D-dimer is done) to detect calf thrombus that has extended.
- **Whole-leg ultrasound** examines from the groin to the ankle, including the calf veins. A single negative scan excludes DVT, but it detects isolated distal thrombi of uncertain significance, which may lead to overtreatment.

Contrast venography, the historical reference standard, is now rarely used. CT or MR venography is reserved for suspected pelvic or inferior vena cava thrombosis, May–Thurner syndrome and pregnancy (MR, when iliac DVT is suspected and ultrasound is equivocal).`,
        },
        {
          title: `Putting it together: the DVT algorithm`,
          content: `1. Take a focused history and examination, and calculate the two-level Wells DVT score.
2. If DVT is likely (2 points or more): arrange proximal leg ultrasound within 4 hours. If ultrasound cannot be done within 4 hours, take blood for D-dimer and give interim therapeutic anticoagulation while waiting (NICE NG158).
3. If the proximal scan is positive, treat as DVT. If negative but D-dimer is positive, repeat the scan at 6–8 days (or perform a whole-leg scan). If negative and D-dimer negative, DVT is excluded.
4. If DVT is unlikely (1 point or less): request D-dimer. If negative, DVT is excluded and an alternative diagnosis is sought. If positive, arrange ultrasound as above.
5. Before starting treatment, take baseline full blood count, renal and liver function and clotting screen, and assess bleeding risk.`,
        },
      ],
    },
    {
      title: `Diagnosis of Suspected PE`,
      content: `Diagnostic strategy for PE depends first on whether the patient is haemodynamically stable. An unstable patient cannot be taken safely to a remote scanner for prolonged imaging, so the approach is different.`,
      subsections: [
        {
          title: `Clinical probability: Wells, Geneva and PERC`,
          content: `| Wells PE criterion | Points |
|---|---|
| Clinical signs and symptoms of DVT | 3 |
| PE the most likely diagnosis (alternative less likely) | 3 |
| Heart rate over 100 per minute | 1.5 |
| Immobilisation for 3 days or more, or surgery in the previous 4 weeks | 1.5 |
| Previous DVT or PE | 1.5 |
| Haemoptysis | 1 |
| Malignancy (treated within 6 months or palliative) | 1 |

A score of **more than 4** means PE is **likely**; **4 or less** means PE is **unlikely**. The revised **Geneva score** is an alternative based entirely on objective items and is equally valid.

The **Pulmonary Embolism Rule-out Criteria (PERC)** apply only to patients whose clinical gestalt probability is already low (below about 15%), typically in the emergency department. If all eight criteria are met, PE is excluded without D-dimer: age under 50 years; heart rate below 100 per minute; oxygen saturation 95% or more; no haemoptysis; no oestrogen use; no previous VTE; no unilateral leg swelling; and no surgery or trauma requiring hospitalisation within the previous 4 weeks. PERC is not for inpatients or postoperative patients.`,
        },
        {
          title: `The YEARS algorithm`,
          content: `The **YEARS** strategy (van der Hulle and colleagues, Lancet 2017) reduces CT use. It asks three questions: are there clinical signs of DVT, is there haemoptysis, and is PE the most likely diagnosis?

- With **no YEARS items**, PE is excluded if D-dimer is below 1,000 ng/mL.
- With **one or more items**, PE is excluded if D-dimer is below 500 ng/mL.
- Otherwise, CTPA is performed.

A **pregnancy-adapted YEARS algorithm** (the Artemis study, van der Pol and colleagues, NEJM 2019) begins with compression ultrasound if leg symptoms are present and then applies YEARS, safely avoiding CT in a substantial proportion of pregnant women.`,
        },
        {
          title: `Imaging: CTPA, V/Q scanning and echocardiography`,
          content: `**CT pulmonary angiography (CTPA)** is the main imaging test. It shows filling defects in the pulmonary arteries down to subsegmental level, gives an alternative diagnosis in many patients, and measures the right-to-left ventricular diameter ratio: an **RV/LV ratio of 1.0 or more** indicates right ventricular dilatation. Disadvantages are radiation (including to the breast in young women), iodinated contrast (allergy, contrast nephropathy) and cost. A negative CTPA of good quality excludes PE in patients without high clinical probability. Isolated subsegmental PE is a grey area; many clinicians anticoagulate if there is cancer, ongoing risk or reduced cardiopulmonary reserve.

**Ventilation–perfusion (V/Q) scintigraphy** is preferred when contrast is contraindicated, in renal impairment, in young women and in pregnancy, but it needs a normal chest radiograph for best accuracy. A normal perfusion scan excludes PE; a high-probability scan confirms it; non-diagnostic results need further testing. It is not available in most Nigerian centres.

**Transthoracic echocardiography** cannot exclude PE but, in an unstable patient, the absence of right ventricular dilatation essentially excludes PE as the cause of shock. Findings of acute right ventricular pressure overload include a dilated right ventricle with an RV/LV ratio above 1.0, a flattened septum ("D-shaped" left ventricle), reduced tricuspid annular plane systolic excursion (TAPSE below about 16 mm), **McConnell's sign** (akinesia of the right ventricular free wall with preserved apical contraction) and the **60/60 sign**. Occasionally a mobile thrombus is seen in the right heart ("clot in transit"), which is an indication for urgent reperfusion.`,
        },
        {
          title: `Supporting tests and their pitfalls`,
          content: `- **ECG**: sinus tachycardia is the commonest abnormality. Signs of right ventricular strain include T-wave inversion in V1–V4, new right bundle branch block, right axis deviation and the **S1Q3T3** pattern, which is neither sensitive nor specific. The ECG is most useful to identify an alternative such as myocardial infarction.
- **Chest radiograph**: usually normal or showing non-specific atelectasis or small effusion. Classical signs (Westermark oligaemia, Hampton's hump of wedge-shaped peripheral infarction, Fleischner's enlarged pulmonary artery) are uncommon. The radiograph identifies pneumothorax, pneumonia and pulmonary oedema.
- **Arterial blood gas**: hypoxaemia, hypocapnia and respiratory alkalosis; a widened alveolar–arterial gradient. A normal blood gas does not exclude PE.
- **Troponin and natriuretic peptides (BNP or NT-proBNP)**: not diagnostic, but elevations indicate myocardial injury and strain and contribute to risk stratification.
- **Leg ultrasound**: finding proximal DVT in a patient with suspected PE is sufficient to start treatment, which is useful when CTPA is unavailable or contraindicated.`,
        },
        {
          title: `Diagnostic pathway in suspected high-risk PE`,
          content: `1. Resuscitate: oxygen, cautious fluid (no more than about 500 mL, because overfilling a failing right ventricle worsens septal shift), and early noradrenaline for hypotension.
2. Give a bolus of unfractionated heparin immediately, unless bleeding risk is prohibitive.
3. Perform bedside echocardiography. If there is no right ventricular dysfunction, look for another cause of shock.
4. If right ventricular dysfunction is present and CTPA is immediately available and the patient can be moved safely, confirm with CTPA.
5. If CTPA is unavailable or the patient is too unstable, accept echocardiographic evidence (with or without leg ultrasound showing DVT) as sufficient to proceed to reperfusion.`,
        },
      ],
    },
    {
      title: `Anticoagulant Drugs and Doses`,
      content: `Anticoagulation is the foundation of treatment for all VTE. The choice of agent depends on availability, renal function, body weight, cancer, pregnancy, drug interactions, cost and patient preference. Doses below are those standard in international guidelines; always check local formulary and renal function.

| Agent | Mechanism | Treatment dose | Monitoring and notes |
|---|---|---|---|
| Unfractionated heparin (UFH) | Antithrombin-mediated inhibition of thrombin and factor Xa | 80 units/kg IV bolus then 18 units/kg/hour infusion | aPTT 1.5–2.5 times control (or anti-Xa); preferred when thrombolysis is planned, in severe renal failure and high bleeding risk because it is short-acting and fully reversible with protamine |
| Enoxaparin (LMWH) | Mainly anti-Xa | 1 mg/kg SC every 12 hours, or 1.5 mg/kg SC once daily | No routine monitoring; reduce to 1 mg/kg once daily if creatinine clearance below 30 mL/min; anti-Xa monitoring in pregnancy extremes and renal failure |
| Dalteparin (LMWH) | Mainly anti-Xa | 200 units/kg SC once daily (cancer: 200 units/kg daily for 1 month then 150 units/kg daily) | CLOT trial regimen for cancer-associated VTE |
| Fondaparinux | Indirect factor Xa inhibitor | 5 mg (under 50 kg), 7.5 mg (50–100 kg), 10 mg (over 100 kg) SC daily | Renally excreted; no reliable reversal; useful in heparin-induced thrombocytopenia |
| Rivaroxaban | Direct factor Xa inhibitor | 15 mg orally twice daily for 21 days, then 20 mg once daily with food | No parenteral lead-in needed; avoid if creatinine clearance below 15 mL/min |
| Apixaban | Direct factor Xa inhibitor | 10 mg orally twice daily for 7 days, then 5 mg twice daily | No lead-in; less major bleeding than conventional therapy in the AMPLIFY trial |
| Edoxaban | Direct factor Xa inhibitor | 60 mg once daily after at least 5 days of parenteral heparin; 30 mg if creatinine clearance 15–50 mL/min or weight 60 kg or less | Lead-in required |
| Dabigatran | Direct thrombin inhibitor | 150 mg twice daily after at least 5 days of parenteral heparin | Lead-in required; reversible with idarucizumab; avoid if creatinine clearance below 30 mL/min |
| Warfarin | Vitamin K antagonist (factors II, VII, IX, X, proteins C and S) | Start with heparin; overlap at least 5 days and until INR 2.0 or more on two consecutive days | Target INR 2.5 (range 2.0–3.0); many food and drug interactions; teratogenic |`,
      subsections: [
        {
          title: `Choosing an anticoagulant`,
          content: `For most non-pregnant patients without cancer or severe renal failure, guidelines (ESC 2019, CHEST, ASH 2020, NICE NG158) recommend a **direct oral anticoagulant (DOAC)** in preference to warfarin, because DOACs are as effective, cause less major and intracranial bleeding and need no INR monitoring. NICE recommends apixaban or rivaroxaban first.

DOACs are **not** recommended in: pregnancy and breastfeeding; antiphospholipid syndrome (especially triple positive); severe renal impairment (creatinine clearance below 15 mL/min for factor Xa inhibitors, below 30 mL/min for dabigatran; patients with clearance of 15–29 mL/min were largely excluded from the trials, so use factor Xa inhibitors with caution in that band); mechanical heart valves; and interaction with strong CYP3A4 and P-glycoprotein inducers or inhibitors, which include rifampicin, some antiepileptics and several antiretroviral drugs, a consideration that is important in Nigerian patients with tuberculosis or HIV. Very high body weight (over about 120 kg) calls for caution and, if a DOAC is used, preferably apixaban or rivaroxaban.

Where DOACs are unaffordable, which is common under out-of-pocket payment, **LMWH followed by warfarin** remains entirely acceptable, provided the INR can be monitored reliably. Where even LMWH is unaffordable, **UFH** by intravenous infusion or weight-adjusted subcutaneous injection can be used for the initial phase.`,
        },
        {
          title: `Warfarin initiation and INR control`,
          content: `Warfarin is started on the first day together with heparin. Because it lowers the natural anticoagulants protein C and protein S before it lowers prothrombin, warfarin alone can be transiently **prothrombotic**, which is why heparin overlap for at least 5 days, and until the INR has been 2.0 or more for at least 24 hours, is mandatory. Starting doses of 5–10 mg are usual, with lower doses in the elderly, in liver disease and in malnourished patients. Time in therapeutic range should be above about 65–70% for warfarin to be as effective as a DOAC. Common interacting drugs in our practice include metronidazole, co-trimoxazole, fluconazole, rifampicin (which lowers INR) and many herbal preparations.`,
        },
      ],
    },
    {
      title: `Treatment of Deep Vein Thrombosis`,
      content: `The goals of treatment are to prevent extension and embolism, to prevent recurrence and to reduce the late complications of post-thrombotic syndrome and CTEPH. Most patients with DVT can be treated as outpatients if they are clinically stable, have no severe pain or extensive iliofemoral thrombosis, have adequate home support and low bleeding risk, and can reliably take their medication.`,
      subsections: [
        {
          title: `Phases and duration of anticoagulation`,
          content: `Treatment is described in three phases: **initial** (first 5–21 days), **long-term** (first 3 months) and **extended** (beyond 3 months, without a planned stop date).

| Clinical situation | Recommended duration |
|---|---|
| First VTE provoked by a major transient risk factor (such as surgery) | 3 months, then stop |
| First VTE with a minor or no transient factor (unprovoked) | At least 3 months; offer extended treatment if bleeding risk is low and the patient agrees (ESC, ASH); NICE suggests considering extended treatment after weighing risks |
| Cancer-associated VTE | At least 6 months, and continue while cancer is active or under treatment |
| Recurrent unprovoked VTE | Extended (indefinite), with periodic review |
| Antiphospholipid syndrome | Indefinite warfarin |
| Isolated distal (calf) DVT, symptomatic with risk factors | 3 months |
| Isolated distal DVT, mild with no risk factors for extension | Serial ultrasound over 2 weeks instead of anticoagulation is an option |

For extended treatment, reduced DOAC doses (apixaban 2.5 mg twice daily or rivaroxaban 10 mg once daily after 6 months of full-dose therapy) were shown in the AMPLIFY-EXT and EINSTEIN CHOICE trials to prevent recurrence with low bleeding rates. Bleeding risk should be assessed at the start and at every review; tools such as HAS-BLED and VTE-BLEED are used but have only modest accuracy.`,
        },
        {
          title: `Early thrombus removal and catheter-directed therapy`,
          content: `Because anticoagulation does not remove clot, patients with extensive iliofemoral DVT have a high rate of post-thrombotic syndrome. **Catheter-directed thrombolysis (CDT)** and **pharmacomechanical thrombectomy** deliver a thrombolytic agent and mechanical disruption into the thrombus through a sheath, usually from the popliteal vein, often followed by venoplasty and stenting of an underlying iliac compression.

The evidence is mixed. The CaVenT trial (Enden and colleagues, Lancet 2012) showed a reduction in post-thrombotic syndrome with CDT. The larger ATTRACT trial (Vedantham and colleagues, NEJM 2017) of proximal DVT showed no overall reduction in post-thrombotic syndrome and more major bleeding, although it reduced the severity of post-thrombotic symptoms, with a possible benefit in iliofemoral disease. Current guidelines therefore recommend anticoagulation alone for most patients and reserve thrombus removal for **phlegmasia cerulea dolens** and selected young, active patients with acute iliofemoral DVT, low bleeding risk and access to an experienced interventional team. **Open venous thrombectomy** through a groin incision, with a temporary arteriovenous fistula, is now reserved for limb-threatening cases where catheter techniques are unavailable or have failed.`,
        },
        {
          title: `Inferior vena cava filters`,
          content: `IVC filters trap emboli but do not treat DVT, and they increase the long-term risk of DVT and of caval thrombosis. In the PREPIC trial (Decousus and colleagues, NEJM 1998) permanent filters with anticoagulation reduced early PE but increased DVT at 2 years without a survival benefit, and PREPIC2 (Mismetti and colleagues, JAMA 2015) showed no benefit from adding a retrievable filter to anticoagulation.

The accepted indications are:

- Acute proximal DVT or PE in a patient with an **absolute contraindication** to anticoagulation (for example active major haemorrhage, recent intracranial bleeding or neurosurgery).
- Proximal DVT shortly before unavoidable major surgery when anticoagulation must be interrupted.
- Recurrent PE despite adequate, documented therapeutic anticoagulation (after checking adherence and dosing).

A **retrievable filter** should be used, anticoagulation started as soon as the contraindication resolves, and the filter removed as soon as it is no longer needed; retrieval is often forgotten and must be scheduled. Filters are not indicated routinely in trauma, cancer or as prophylaxis before surgery.`,
        },
        {
          title: `Compression, mobilisation and superficial thrombosis`,
          content: `Early **mobilisation** is safe once anticoagulation has started and does not increase PE; bed rest is not required. Graduated compression stockings relieve pain and swelling in symptomatic patients, but the SOX trial (Kahn and colleagues, Lancet 2014) found that routine stockings did not prevent post-thrombotic syndrome, so they are now offered for symptom relief rather than prevention.

**Superficial vein thrombosis** of 5 cm or more in length in the leg is treated with fondaparinux 2.5 mg SC daily for 45 days (CALISTO trial) or prophylactic-dose LMWH. Thrombosis within about 3 cm of the saphenofemoral junction is treated with therapeutic anticoagulation as for DVT. Short segments distant from the junction may be managed with analgesia, anti-inflammatories and compression.`,
        },
        {
          title: `Upper extremity and catheter-related DVT`,
          content: `Upper extremity DVT accounts for a small minority of all DVT but is increasingly common because of central venous catheters, peripherally inserted central catheters (PICCs), pacing leads and cancer. It presents with arm swelling, pain, dilated veins over the shoulder and chest wall, and sometimes catheter malfunction. Compression ultrasound is the first test, although the subclavian vein behind the clavicle can be hard to compress, so Doppler flow patterns, CT or MR venography may be needed.

- **Treatment**: anticoagulate as for leg DVT, for at least 3 months. Thrombosis involving the axillary or more proximal veins can embolise, although PE is less common than with leg DVT.
- **The catheter**: a catheter that is functioning, correctly positioned and still needed can be left in place while anticoagulation is given; a catheter that is blocked, infected or no longer needed is removed, usually after a few days of anticoagulation. Anticoagulation continues for at least 3 months, and while the catheter remains in place.
- **Paget–Schroetter syndrome** (effort thrombosis): a young, active patient, often with repetitive overhead arm use, develops axillosubclavian thrombosis from thoracic outlet compression. Management in specialist centres may include catheter-directed thrombolysis followed by first rib resection to relieve the compression; the timing of surgery varies between centres.
- **Superior vena cava obstruction** from catheter thrombosis or mediastinal tumour causes facial and arm swelling and needs urgent assessment of the cause.`,
        },
      ],
    },
    {
      title: `Treatment of Pulmonary Embolism`,
      content: `Management of PE is risk-adapted. Every patient with PE needs anticoagulation; only those with haemodynamic instability need reperfusion as a first-line treatment. Many hospitals now use a **multidisciplinary PE response team** of physicians, surgeons, intensivists, radiologists and cardiologists to make rapid decisions in high- and intermediate-high-risk cases.`,
      subsections: [
        {
          title: `Initial support and anticoagulation`,
          content: `- Give oxygen to keep saturation above 90%; high-flow nasal oxygen is preferred to intubation where possible, because induction of anaesthesia and positive-pressure ventilation can precipitate cardiovascular collapse in right ventricular failure.
- Avoid aggressive fluid loading; a modest fluid challenge only if central venous pressure is low.
- Use **noradrenaline** for hypotension; dobutamine may be added for low cardiac output in normotensive patients.
- Start parenteral anticoagulation **while diagnostic tests are under way** in patients with high or intermediate clinical probability, unless bleeding risk is prohibitive.
- Use **UFH** in high-risk PE and when reperfusion may be needed; LMWH or fondaparinux (or a DOAC) are preferred in stable patients.`,
        },
        {
          title: `High-risk PE: systemic thrombolysis`,
          content: `Systemic thrombolysis rapidly reduces pulmonary obstruction and right ventricular afterload and is recommended for **high-risk PE**. It is most effective within 48 hours of symptom onset but may help up to about 14 days. Standard regimens (ESC 2019):

| Agent | Regimen |
|---|---|
| Alteplase (rtPA) | 100 mg IV over 2 hours; or accelerated 0.6 mg/kg over 15 minutes (maximum 50 mg) in cardiac arrest or extreme instability |
| Streptokinase | 250,000 IU IV over 30 minutes then 100,000 IU per hour for 12–24 hours; or accelerated 1.5 million IU over 2 hours |
| Urokinase | 4,400 IU/kg over 10 minutes then 4,400 IU/kg per hour for 12–24 hours; or 3 million IU over 2 hours |

The ESC 2019 guideline states that a UFH infusion may be continued during alteplase but should be stopped during streptokinase or urokinase; many centres nevertheless pause heparin during any lytic infusion and restart it, without a bolus, once the aPTT has fallen below about twice the upper limit of normal. Follow the local protocol. Streptokinase is antigenic, so it should not be repeated after a previous course, and it may cause hypotension and allergy; it is cheaper and remains in use in many African hospitals.

**Contraindications to thrombolysis**

| Absolute | Relative |
|---|---|
| History of haemorrhagic stroke or stroke of unknown origin | Transient ischaemic attack within 6 months |
| Ischaemic stroke within the previous 6 months | Oral anticoagulation |
| Central nervous system neoplasm | Pregnancy or first postpartum week |
| Major trauma, surgery or head injury in the previous 3 weeks | Non-compressible vascular puncture |
| Bleeding diathesis | Traumatic resuscitation |
| Active bleeding | Refractory hypertension (systolic above 180 mmHg), advanced liver disease, infective endocarditis, active peptic ulcer |

In a patient in cardiac arrest from suspected PE, thrombolysis can be given during cardiopulmonary resuscitation, which should then continue for 60–90 minutes. Contraindications are weighed against the near-certain death of untreated high-risk PE; recent surgery is the commonest dilemma in surgical wards and is the commonest reason to choose surgical or catheter embolectomy instead.`,
        },
        {
          title: `Surgical embolectomy and catheter-directed therapy`,
          content: `**Surgical pulmonary embolectomy** is recommended for high-risk PE when thrombolysis is contraindicated or has failed, and for clot in transit through a patent foramen ovale. Through a median sternotomy on cardiopulmonary bypass without aortic cross-clamping (where possible), the main pulmonary artery is opened and thrombus is extracted from the main and lobar branches under direct vision, with care not to damage the thin-walled arteries. Outcomes are good when performed early by an experienced team, before prolonged arrest. Veno-arterial extracorporeal membrane oxygenation (ECMO) may be used as a bridge in refractory collapse.

**Percutaneous catheter-directed treatment** (low-dose catheter thrombolysis, ultrasound-assisted thrombolysis, aspiration or fragmentation thrombectomy) is an alternative when surgery is unavailable or thrombolysis is contraindicated, and is used in selected intermediate-high-risk patients who deteriorate. Its role compared with systemic therapy is still being defined by ongoing trials.`,
        },
        {
          title: `Intermediate- and low-risk PE`,
          content: `**Intermediate-high-risk** patients are anticoagulated with heparin and monitored closely (ideally in a high-dependency unit) for 2–3 days. Routine primary thrombolysis is **not** recommended: in the PEITHO trial (Meyer and colleagues, NEJM 2014), tenecteplase reduced haemodynamic decompensation but did not reduce mortality, and it increased major bleeding and haemorrhagic stroke (about 2% compared with 0.2%). **Rescue** thrombolysis (or catheter or surgical therapy) is given if the patient deteriorates and develops haemodynamic instability.

**Intermediate-low-risk** patients are admitted and anticoagulated; early discharge may be possible after a short period of observation.

**Low-risk** patients (sPESI 0 or Hestia negative, with no right ventricular dysfunction if assessed, no serious comorbidity, good social support and access to follow-up) can be considered for early discharge or full outpatient treatment with a DOAC.

All patients should be reviewed at 3–6 months to decide on the duration of anticoagulation and to look for persistent breathlessness, which may indicate CTEPH.`,
        },
        {
          title: `PE management algorithm`,
          content: `1. Suspected PE: assess haemodynamic status.
2. Unstable: resuscitate, give UFH, perform bedside echocardiography; if right ventricular dysfunction, proceed to CTPA if feasible and then systemic thrombolysis, or surgical or catheter embolectomy if thrombolysis is contraindicated or fails.
3. Stable: estimate clinical probability; use D-dimer (age-adjusted, or YEARS) to exclude PE in low or unlikely probability; perform CTPA (or V/Q scan, or leg ultrasound if CTPA is unavailable) for the rest.
4. Confirmed PE in a stable patient: calculate sPESI or PESI; if not low risk, assess right ventricular function and troponin to separate intermediate-high from intermediate-low risk.
5. Intermediate-high: anticoagulate, monitor, rescue reperfusion if instability develops.
6. Intermediate-low or low: anticoagulate; consider early discharge or home treatment for low-risk patients.
7. Plan duration according to provocation, and arrange follow-up.`,
        },
      ],
    },
    {
      title: `Complications of VTE and of Its Treatment`,
      content: `Complications arise from the disease (recurrence, post-thrombotic syndrome, CTEPH) and from treatment (bleeding, heparin-induced thrombocytopenia, osteoporosis with long-term heparin, warfarin skin necrosis). Surgeons manage many of them.`,
      subsections: [
        {
          title: `Anticoagulant-related bleeding and reversal`,
          content: `Major bleeding occurs in a few per cent of patients per year on anticoagulants, highest in the first month, in the elderly and in those with cancer, renal failure, previous bleeding or a fresh surgical wound. Management follows a common pattern: stop the anticoagulant, resuscitate, identify and control the bleeding source (endoscopy, surgery, embolisation), and reverse the drug when bleeding is life-threatening or in a critical site.

| Drug | Reversal for major bleeding |
|---|---|
| UFH | Protamine sulfate 1 mg per 100 units of heparin given in the previous 2–3 hours (maximum 50 mg), slow IV |
| LMWH | Protamine gives partial reversal: 1 mg per 1 mg enoxaparin given within 8 hours |
| Warfarin | Vitamin K 5–10 mg IV plus four-factor prothrombin complex concentrate (25–50 units/kg according to INR); fresh frozen plasma 15 mL/kg if PCC is unavailable |
| Dabigatran | Idarucizumab 5 g IV; haemodialysis removes the drug |
| Apixaban, rivaroxaban | Andexanet alfa where available; otherwise four-factor prothrombin complex concentrate; tranexamic acid as an adjunct |
| Fondaparinux | No specific antidote; supportive care, PCC or recombinant factor VIIa considered |

In most Nigerian hospitals specific antidotes and PCC are unavailable, which is one practical reason why many surgeons prefer UFH or LMWH in the perioperative period, and why fresh frozen plasma and vitamin K remain the commonest reversal agents.`,
        },
        {
          title: `Heparin-induced thrombocytopenia`,
          content: `**Heparin-induced thrombocytopenia (HIT)** is an immune reaction in which IgG antibodies against complexes of platelet factor 4 and heparin activate platelets. Paradoxically it causes **thrombosis** (venous and arterial), not bleeding. It is more common with UFH than LMWH, and after cardiac and orthopaedic surgery.

Suspect HIT when the platelet count falls by more than 50% (the nadir is usually 20–100 × 10^9/L; severe thrombocytopenia below 20 × 10^9/L suggests another cause) **5–10 days** after starting heparin, or earlier if heparin was given within the previous 100 days, or when new thrombosis or skin necrosis at injection sites appears. The **4Ts score** (thrombocytopenia, timing, thrombosis, other causes) estimates probability; a low score makes HIT unlikely.

If HIT is suspected (intermediate or high 4Ts): stop **all** heparin including flushes, send an anti-PF4 antibody test, and start a non-heparin anticoagulant at therapeutic dose (argatroban, fondaparinux, bivalirudin, or a DOAC in stable patients) even without thrombosis, because the thrombotic risk is high. Do not give platelet transfusion routinely, and do not start warfarin until the platelet count has recovered (risk of venous limb gangrene). Document heparin allergy clearly in the notes. Platelet count monitoring is recommended in patients receiving UFH after surgery.`,
        },
        {
          title: `Post-thrombotic syndrome`,
          content: `Post-thrombotic syndrome is chronic venous insufficiency after DVT, caused by persistent outflow obstruction and valvular reflux producing ambulatory venous hypertension. Symptoms include heaviness, aching, swelling worse at the end of the day, itching and cramps; signs include oedema, venous ectasia, hyperpigmentation, lipodermatosclerosis, eczema and, in severe cases, venous ulceration, usually in the gaiter area above the medial malleolus. The **Villalta scale** is used to diagnose and grade it: a score of 5 or more indicates PTS, and 15 or more, or any ulcer, indicates severe disease.

Prevention depends on adequate anticoagulation (recurrent ipsilateral DVT strongly predisposes) and, in selected iliofemoral DVT, early thrombus removal. Treatment includes compression therapy, exercise, leg elevation, skin care, management of ulcers with multilayer compression, and venous stenting for iliac obstruction in selected cases.`,
        },
        {
          title: `Chronic thromboembolic pulmonary hypertension`,
          content: `CTEPH is pulmonary hypertension caused by organised fibrotic thrombus in the pulmonary arteries persisting after at least 3 months of effective anticoagulation. It presents with progressive exertional breathlessness, fatigue and eventually right heart failure. Screening echocardiography is reserved for symptomatic patients at follow-up. Diagnosis requires V/Q scanning (more sensitive than CTPA for chronic disease) and right heart catheterisation showing a mean pulmonary artery pressure above 20 mmHg with raised pulmonary vascular resistance.

**Pulmonary endarterectomy** (true endarterectomy of the organised intima and thrombus, under deep hypothermic circulatory arrest) is the treatment of choice for operable disease and can be curative. Inoperable disease is treated with **balloon pulmonary angioplasty** and the soluble guanylate cyclase stimulator **riociguat**. Lifelong anticoagulation is required. A milder form, chronic thromboembolic pulmonary disease without pulmonary hypertension, is also recognised.`,
        },
      ],
    },
    {
      title: `Prevention of VTE in Surgical Patients`,
      content: `Thromboprophylaxis is one of the most effective safety interventions in hospital medicine. Every adult admitted for surgery or with reduced mobility should have a documented VTE and bleeding risk assessment on admission, repeated at the consultant review and whenever the clinical situation changes (NICE NG89). The assessment should lead to a decision: no prophylaxis, mechanical prophylaxis, pharmacological prophylaxis, or both.`,
      subsections: [
        {
          title: `Risk assessment: Caprini and NICE`,
          content: `The **Caprini score** is the most widely validated tool in general, plastic and reconstructive surgery. It assigns points for patient and procedural factors (examples: age 41–60 years 1 point, 61–74 years 2 points, 75 years or more 3 points; minor surgery 1; major open surgery over 45 minutes 2; malignancy 2; previous VTE 3; elective hip or knee arthroplasty, hip or pelvic fracture, stroke or spinal cord injury within a month 5).

| Caprini total | Risk category | Typical recommendation (CHEST) |
|---|---|---|
| 0 | Very low | Early mobilisation only |
| 1–2 | Low | Mechanical prophylaxis (intermittent pneumatic compression preferred) |
| 3–4 | Moderate | LMWH or low-dose UFH, or mechanical if bleeding risk is high |
| 5 or more | High | LMWH or low-dose UFH combined with mechanical prophylaxis; extended prophylaxis after major cancer surgery |

NICE uses a simpler checklist (the Department of Health risk assessment tool) in which any one risk factor in a surgical patient with reduced mobility or a major operation prompts prophylaxis unless bleeding risk outweighs benefit.`,
        },
        {
          title: `Mechanical and pharmacological methods`,
          content: `**Mechanical methods** reduce stasis and carry no bleeding risk:

- Early mobilisation and leg exercises, adequate hydration and avoidance of prolonged immobilisation.
- **Intermittent pneumatic compression (IPC)** devices, which also stimulate fibrinolysis; often the best choice when bleeding risk is high.
- **Graduated compression stockings**, correctly sized and fitted; contraindicated in peripheral arterial disease, peripheral neuropathy, fragile skin, severe leg oedema and recent skin grafts on the leg. The CLOTS 1 trial showed that thigh-length stockings did not reduce DVT after stroke, so they are not used for stroke patients.

**Pharmacological prophylaxis** (standard adult doses):

- Enoxaparin 40 mg SC once daily (20 mg if creatinine clearance below 30 mL/min); consider weight-adjusted doses in obesity.
- Dalteparin 5,000 units SC once daily.
- Unfractionated heparin 5,000 units SC every 8–12 hours, preferred in severe renal failure.
- Fondaparinux 2.5 mg SC once daily.
- After hip and knee arthroplasty: LMWH, a DOAC (rivaroxaban 10 mg daily, apixaban 2.5 mg twice daily or dabigatran) or, in selected patients and with some guideline support, aspirin; durations of about 28–35 days after hip and 10–14 days after knee replacement are typical.

**Extended prophylaxis** with LMWH for 28 days after discharge is recommended after major abdominal or pelvic surgery for cancer.`,
        },
        {
          title: `Timing, bleeding risk and neuraxial anaesthesia`,
          content: `In Europe LMWH is traditionally started 12 hours before elective surgery; in North America and in most Nigerian practice it is started 6–12 hours after surgery once haemostasis is secure. Either is acceptable; the key is that it is started and continued until full mobility.

Bleeding risk factors that favour mechanical-only prophylaxis include active bleeding, acquired or inherited bleeding disorders, platelet count below 75 × 10^9/L, uncontrolled hypertension, recent intracranial haemorrhage, neurosurgery or spinal surgery, and operations where a small bleed would be catastrophic. Pharmacological prophylaxis is then added once the risk has passed.

Around **neuraxial anaesthesia** (ASRA guidance), wait at least 12 hours after a prophylactic dose of LMWH and 24 hours after a therapeutic dose before spinal or epidural puncture or catheter removal, and give the next dose no sooner than 4 hours after catheter removal. Spinal or epidural haematoma presents with back pain, weakness and numbness and needs emergency MRI and decompression.`,
        },
        {
          title: `The anticoagulated patient who needs surgery`,
          content: `- **Recent VTE**: elective surgery should be deferred until at least 3 months of anticoagulation have been completed, because recurrence risk is highest in the first month.
- **Interruption of DOACs**: stop 1–2 days before low-bleeding-risk surgery and 2–3 days before high-bleeding-risk surgery (longer for dabigatran with renal impairment); no bridging is needed; restart 24 hours after low-risk and 48–72 hours after high-risk surgery.
- **Interruption of warfarin**: stop 5 days before surgery; check INR the day before. Bridging with therapeutic LMWH is reserved for patients at high thrombotic risk, such as VTE within the previous 3 months or severe thrombophilia; the BRIDGE trial (atrial fibrillation) showed that routine bridging increases bleeding without preventing thrombosis.
- **Emergency surgery on warfarin**: reverse with vitamin K and PCC or fresh frozen plasma.
- **VTE within the previous month and surgery that cannot wait**: consider a retrievable IVC filter.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Certain patient groups change the diagnostic and therapeutic approach, and the setting in which we practise changes what is possible.`,
      subsections: [
        {
          title: `Pregnancy and the puerperium`,
          content: `VTE is a leading direct cause of maternal death in high-income countries. Risk rises throughout pregnancy and is highest in the first 6 weeks postpartum, particularly after caesarean section, postpartum haemorrhage, pre-eclampsia, obesity, multiparity and immobility. DVT in pregnancy is predominantly **left-sided** and more often **iliofemoral**.

- **Diagnosis**: D-dimer rises through normal pregnancy. Guidelines differ here: the RCOG (Green-top 37b) advises against using D-dimer to investigate VTE in pregnancy, whereas the ESC 2019 guideline accepts a negative result within validated pregnancy-adapted algorithms such as pregnancy-adapted YEARS. Start with compression ultrasound of the legs; if PE is suspected and there are no leg findings, obtain a chest radiograph and then CTPA or a perfusion scan. Radiation doses to the fetus from either test are far below thresholds for harm, and the risk of missing PE is greater than the risk of imaging.
- **Treatment**: **LMWH** in weight-based therapeutic doses (based on early pregnancy weight) throughout pregnancy. Warfarin crosses the placenta and causes embryopathy (nasal hypoplasia, stippled epiphyses) with first-trimester exposure and fetal bleeding later; DOACs are contraindicated. Treatment continues for the rest of pregnancy and at least 6 weeks postpartum, with a minimum total of 3 months (RCOG Green-top Guideline 37b). Warfarin and LMWH are compatible with breastfeeding; DOACs are not.
- **Delivery**: plan with the obstetric anaesthetist; stop LMWH at the onset of labour or 24 hours before planned induction or caesarean section to permit neuraxial anaesthesia. For VTE very close to term, consider switching to UFH, and occasionally a temporary IVC filter.
- **Prophylaxis**: RCOG Green-top Guideline 37a provides a risk score; many women need postnatal LMWH, particularly after emergency caesarean section.
- **High-risk PE in pregnancy**: thrombolysis or surgical embolectomy should still be used if life is threatened.`,
        },
        {
          title: `Cancer-associated thrombosis`,
          content: `For many years LMWH was standard for cancer-associated VTE, after the CLOT trial (Lee and colleagues, NEJM 2003) showed dalteparin halved recurrence compared with warfarin. Later trials compared DOACs with dalteparin: Hokusai VTE Cancer (edoxaban), SELECT-D (rivaroxaban) and Caravaggio (apixaban, Agnelli and colleagues, NEJM 2020). DOACs were at least as effective; edoxaban and rivaroxaban increased bleeding, mainly in **unresected gastrointestinal and genitourinary cancers**, while apixaban did not significantly increase major bleeding. Current guidance allows a DOAC for most cancer patients, preferring LMWH in luminal gastrointestinal or genitourinary tumours at high bleeding risk, with thrombocytopenia, or with drug interactions with chemotherapy. Treatment continues at least 6 months and while cancer is active.`,
        },
        {
          title: `Children, the elderly and renal failure`,
          content: `**Children** rarely develop VTE; most paediatric cases are associated with central venous catheters, sepsis, nephrotic syndrome, congenital heart disease, cancer, trauma or inherited thrombophilia, and adolescents with oestrogen use or obesity. Neonates and infants have physiologically low antithrombin and protein C. Treatment uses LMWH (enoxaparin about 1.5 mg/kg every 12 hours in infants under 2 months and 1 mg/kg every 12 hours in older children, adjusted to an anti-Xa level of 0.5–1.0 units/mL four hours after a dose) or UFH; rivaroxaban (EINSTEIN-Jr) and dabigatran have been studied and approved for children. Catheter-related thrombosis usually requires removal of a non-functioning catheter after a few days of anticoagulation. Treatment is usually 6 weeks to 3 months for provoked VTE. Thromboprophylaxis is not routine in children but is considered in post-pubertal adolescents with risk factors.

**The elderly** have both the highest VTE risk and the highest bleeding risk. D-dimer specificity falls with age, so the age-adjusted cut-off matters most here. Falls risk alone is not a reason to withhold anticoagulation. Weight, renal function and interacting drugs determine dosing, and medication reviews and adherence support are essential.

**Renal impairment**: calculate creatinine clearance (Cockcroft–Gault) before choosing and dosing. Below 30 mL/min, reduce LMWH doses and avoid dabigatran; below 15 mL/min or on dialysis, use UFH or warfarin. Fondaparinux is contraindicated in severe renal failure.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `In many Nigerian hospitals, CTPA may be available only by day or in another facility, D-dimer may not be offered as an emergency test, V/Q scanning and interventional radiology are scarce, and patients pay out of pocket. Good practice adapts the principles without abandoning them:

- **Prevent first.** Risk assessment on admission and a ward protocol for prophylaxis cost little. Early mobilisation, hydration, leg exercises and avoidance of unnecessarily long bed rest and traction are free. Subcutaneous UFH 5,000 units every 8–12 hours is inexpensive when LMWH is unaffordable.
- **Use ultrasound.** Point-of-care two-point or three-point compression ultrasound can be learned by surgeons and residents in a short course and is often the most available test. Proximal DVT on ultrasound in a patient with suspected PE justifies treatment.
- **Use echocardiography in the unstable patient.** Bedside echo showing acute right ventricular dilatation in a hypotensive patient with high clinical probability is enough to justify thrombolysis when CT is unavailable.
- **Choose affordable drugs well.** LMWH or UFH followed by warfarin with a structured INR clinic is effective. Streptokinase is cheaper than alteplase and remains a valid thrombolytic.
- **Do not anticoagulate blindly.** Treating every swollen leg empirically exposes patients to bleeding and financial cost; use Wells scoring and arrange the confirmatory scan as soon as possible, giving interim anticoagulation only when probability is high and the scan is delayed.
- **Counsel and follow up.** Explain bleeding warning signs, drug and herbal interactions, the danger of stopping early because of cost, and the need for review at 3 months. Record the diagnosis, its provocation and the planned stop date in the discharge summary so that others do not continue or stop treatment inappropriately.
- **Audit.** Departmental audit of prophylaxis prescription and of postoperative VTE events is one of the most effective ways to change practice.`,
        },
      ],
    },
  ],

  keyPoints: [
    `DVT and PE are one disease, VTE, arising from Virchow's triad of stasis, vessel wall injury and hypercoagulability; surgery, trauma, cancer, pregnancy and immobility are dominant risk factors in surgical practice.`,
    `VTE is not rare in Africans; factor V Leiden is rare in West Africans, but sickle cell disease, HIV, pregnancy, late-stage cancer and trauma make risk at least as high as in published populations.`,
    `Clinical signs of DVT are unreliable; Homans' sign should not be relied upon. Always estimate pretest probability with a validated score before testing.`,
    `A negative high-sensitivity D-dimer excludes VTE only in patients with unlikely or low clinical probability; a positive D-dimer never confirms VTE. Use the age-adjusted cut-off (age × 10 micrograms per litre) over 50 years.`,
    `Compression ultrasound is the first imaging test for DVT; CTPA is the main imaging test for PE, with V/Q scanning when contrast or radiation is a concern.`,
    `In suspected PE with shock, bedside echocardiography showing right ventricular dysfunction is sufficient to justify reperfusion when CT is not immediately possible.`,
    `ESC risk classes (high, intermediate-high, intermediate-low, low) are defined by haemodynamic instability, PESI or sPESI, right ventricular imaging and troponin, and they decide where and how the patient is treated.`,
    `Systemic thrombolysis is for high-risk PE; it is not routine for intermediate-high-risk PE, which receives anticoagulation, close monitoring and rescue reperfusion if instability develops.`,
    `DOACs are preferred for most non-pregnant patients without severe renal failure or antiphospholipid syndrome; LMWH then warfarin remains effective and often more affordable.`,
    `Duration of anticoagulation follows provocation: 3 months for a major transient factor, consider extended treatment for unprovoked VTE, and at least 6 months and while active for cancer.`,
    `IVC filters are for proximal VTE with an absolute contraindication to anticoagulation; use retrievable filters and plan their removal.`,
    `HIT causes thrombosis, not bleeding: stop all heparin and start a non-heparin anticoagulant.`,
    `Every surgical patient needs documented VTE and bleeding risk assessment, mechanical and/or pharmacological prophylaxis as indicated, and extended prophylaxis after major abdominopelvic cancer surgery.`,
  ],

  examTips: [
    `Draw the haemodynamic spiral of acute PE (RV afterload, RV dilatation, septal shift, falling LV filling, RV ischaemia, shock); it answers most "why does PE kill" questions.`,
    `Know both Wells scores by heart, including the cut-offs (DVT likely at 2 or more; PE likely above 4) and the minus 2 for an alternative diagnosis in the DVT score.`,
    `When asked about the "gold standard", say that compression ultrasound is the first-line test for DVT (contrast venography was the historical reference standard) and that CTPA is the first-line imaging test for PE.`,
    `For any PE scenario, state the risk class first (using ESC terms) and then the treatment that follows from it; examiners reward structured risk-adapted answers.`,
    `List absolute contraindications to thrombolysis confidently, and offer surgical embolectomy as the alternative when a postoperative patient has high-risk PE.`,
    `Be explicit about anticoagulant duration and the reason for it (provoked versus unprovoked versus cancer), and mention bleeding risk review.`,
    `In pregnancy, remember LMWH throughout, no warfarin or DOACs antenatally, continue at least 6 weeks postpartum with a minimum of 3 months in total.`,
  ],

  clinicalPearls: [
    `Unexplained tachycardia, low-grade fever or new atrial fibrillation in the first postoperative week is PE until proven otherwise; look at the legs and the oxygen saturation.`,
    `In a hypotensive patient with suspected PE, give only a small fluid challenge and start noradrenaline early; over-filling a failing right ventricle pushes the septum further into the left ventricle.`,
    `A normal ECG, normal chest radiograph and normal blood gas do not exclude PE; their real value is to find an alternative diagnosis.`,
    `Iliofemoral DVT in a young woman, especially on the left, should make you think of May–Thurner syndrome, pregnancy or the contraceptive pill, and in an older patient of a pelvic tumour.`,
    `A swollen, cold, blue, agonisingly painful leg with a good history of DVT is phlegmasia cerulea dolens, not arterial embolism; the pulses may be lost late, and both need emergency action.`,
    `When warfarin is started without heparin cover, early protein C depletion can cause skin necrosis or venous limb gangrene; always overlap for at least 5 days and until the INR is therapeutic.`,
    `A falling platelet count on day 5–10 of heparin with a new clot is HIT; giving more heparin, or platelets, makes it worse.`,
    `Before prescribing a DOAC to a patient on rifampicin, carbamazepine or a ritonavir-boosted antiretroviral regimen, check the interaction; LMWH or warfarin with careful INR monitoring may be safer.`,
  ],

  commonMistakes: [
    `Sending a D-dimer on a postoperative patient or a patient with a likely Wells score and being falsely reassured or falsely alarmed; in these patients go straight to imaging.`,
    `Calling thrombus in the femoral vein "superficial" because of the old name "superficial femoral vein", and withholding anticoagulation for what is a proximal DVT.`,
    `Giving systemic thrombolysis to a normotensive patient with intermediate-risk PE as routine treatment, exposing them to haemorrhagic stroke without a mortality benefit.`,
    `Inserting an IVC filter in a patient who can be anticoagulated, or inserting a retrievable filter and never removing it.`,
    `Starting warfarin alone without heparin overlap, or stopping heparin as soon as the INR first reaches 2.`,
    `Withholding prophylaxis after surgery because of a vague fear of bleeding, without documenting a bleeding risk assessment or using mechanical methods instead.`,
    `Continuing anticoagulation indefinitely after a postoperative (provoked) DVT, or stopping at 3 months in a patient with active cancer, because the provocation was never recorded.`,
    `Removing an epidural catheter too soon after a dose of LMWH, or giving the next dose too soon after removal.`,
  ],

  references: [
    `Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J. 2020;41(4):543–603.`,
    `Stevens SM, Woller SC, Baumann Kreuziger L, et al. Antithrombotic therapy for VTE disease: second update of the CHEST guideline and expert panel report. Chest. 2021;160(6):e545–e608.`,
    `Ortel TL, Neumann I, Ageno W, et al. American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism. Blood Adv. 2020;4(19):4693–4738.`,
    `National Institute for Health and Care Excellence. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158). London: NICE; 2020.`,
    `National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018.`,
    `Gould MK, Garcia DA, Wren SM, et al. Prevention of VTE in nonorthopedic surgical patients: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines. Chest. 2012;141(2 Suppl):e227S–e277S.`,
    `Wells PS, Anderson DR, Rodger M, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227–1235.`,
    `van der Hulle T, Cheung WY, Kooij S, et al. Simplified diagnostic management of suspected pulmonary embolism (the YEARS study): a prospective, multicentre, cohort study. Lancet. 2017;390(10091):289–297.`,
    `Righini M, Van Es J, Den Exter PL, et al. Age-adjusted D-dimer cutoff levels to rule out pulmonary embolism: the ADJUST-PE study. JAMA. 2014;311(11):1117–1124.`,
    `Meyer G, Vicaut E, Danays T, et al. Fibrinolysis for patients with intermediate-risk pulmonary embolism. N Engl J Med. 2014;370(15):1402–1411.`,
    `Vedantham S, Goldhaber SZ, Julian JA, et al. Pharmacomechanical catheter-directed thrombolysis for deep-vein thrombosis. N Engl J Med. 2017;377(23):2240–2252.`,
    `Royal College of Obstetricians and Gynaecologists. Thromboembolic disease in pregnancy and the puerperium: acute management. Green-top Guideline No. 37b. London: RCOG; 2015.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 46-year-old woman has a painful swollen left calf 10 days after a total abdominal hysterectomy for fibroids. The calf is 4 cm larger than the right, with pitting oedema and tenderness along the deep veins. There is no alternative explanation. What is the most appropriate next step?`,
      options: [
        `Request a D-dimer and treat only if it is positive`,
        `Arrange proximal compression ultrasound, giving interim anticoagulation if the scan is delayed beyond 4 hours`,
        `Start graduated compression stockings and review in a week`,
        `Request CT pulmonary angiography`,
        `Perform contrast venography`,
      ],
      correctAnswer: 1,
      explanation: `Her Wells DVT score is at least 4 (recent major surgery, calf swelling over 3 cm, pitting oedema, deep vein tenderness), so DVT is likely and the next step is compression ultrasound, with interim anticoagulation if imaging is delayed. D-dimer is almost always raised after surgery and, with a likely score, a negative result would not exclude DVT anyway. Stockings do not treat DVT. CTPA is not indicated without chest symptoms, and venography is an obsolete first-line test.`,
    },
    {
      id: 'q2',
      question: `A 34-year-old man presents to the emergency department with a 2-day history of mild right calf discomfort after a football match. There is minor tenderness but no swelling, and a muscle strain is thought more likely than DVT. His Wells DVT score is 0. A high-sensitivity D-dimer is normal. What is the correct management?`,
      options: [
        `Arrange whole-leg ultrasound within 24 hours`,
        `Give one week of prophylactic-dose LMWH`,
        `Repeat the D-dimer in one week`,
        `Exclude DVT and manage the muscle strain`,
        `Start rivaroxaban pending ultrasound`,
      ],
      correctAnswer: 3,
      explanation: `In a patient whose DVT is "unlikely" on the two-level Wells score, a negative high-sensitivity D-dimer safely excludes DVT without imaging, so he should be treated for the muscle strain and advised to return if symptoms change. Ultrasound adds cost without benefit here. Anticoagulation, either prophylactic or therapeutic, exposes him to bleeding risk without indication. Repeating a normal D-dimer is not part of any validated pathway.`,
    },
    {
      id: 'q3',
      question: `On the fourth day after a right hemicolectomy for carcinoma, a 62-year-old man becomes acutely breathless. Pulse is 118 per minute, blood pressure 124/76 mmHg and oxygen saturation 89% on air. His legs appear normal. Which is the most appropriate diagnostic test?`,
      options: [
        `CT pulmonary angiography`,
        `D-dimer`,
        `Ventilation–perfusion scan`,
        `Transthoracic echocardiography`,
        `Chest radiograph alone`,
      ],
      correctAnswer: 0,
      explanation: `He is haemodynamically stable with a likely clinical probability of PE (tachycardia, recent surgery, cancer, PE most likely diagnosis), so he should go straight to CTPA, which also identifies alternatives such as pneumonia or anastomotic complications. D-dimer is non-diagnostic after surgery and in a likely probability. V/Q scanning is less useful in postoperative patients with likely radiographic abnormalities. Echocardiography cannot exclude PE in a stable patient, and a chest radiograph alone cannot make the diagnosis.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old woman collapses on the rehabilitation ward 5 weeks after fixation of a hip fracture. She is breathless and confused with a blood pressure of 78/50 mmHg. Bedside echocardiography shows a dilated, hypokinetic right ventricle with septal flattening. The CT scanner is out of service. She has no other contraindication to thrombolysis. What is the most appropriate management?`,
      options: [
        `Rapid infusion of 2 litres of crystalloid`,
        `Insertion of an IVC filter`,
        `Unfractionated heparin and systemic thrombolysis`,
        `Subcutaneous enoxaparin 1 mg/kg and ward observation`,
        `Transfer for V/Q scan before any treatment`,
      ],
      correctAnswer: 2,
      explanation: `This is high-risk PE: obstructive shock with right ventricular dysfunction on bedside echo, which is sufficient for diagnosis when CT is unavailable. She needs heparin and systemic thrombolysis; her surgery was more than 3 weeks ago, so it is no longer an absolute contraindication. Large fluid boluses worsen right ventricular failure by pushing the septum into the left ventricle. Subcutaneous LMWH with ward observation is inadequate for obstructive shock. A filter does not treat embolus already in the lungs, and delaying for imaging is dangerous.`,
    },
    {
      id: 'q5',
      question: `A 52-year-old man has a CTPA-confirmed PE. He is normotensive. His sPESI is 1, echocardiography shows right ventricular dilatation, and troponin is raised. What is the most appropriate management?`,
      options: [
        `Immediate systemic thrombolysis with alteplase`,
        `Outpatient treatment with apixaban`,
        `Surgical pulmonary embolectomy`,
        `IVC filter insertion with anticoagulation`,
        `Anticoagulation with close monitoring and rescue reperfusion if he deteriorates`,
      ],
      correctAnswer: 4,
      explanation: `He has intermediate-high-risk PE (sPESI 1 or more with both RV dysfunction and raised troponin). Routine thrombolysis is not recommended: PEITHO showed reduced haemodynamic decompensation but no mortality benefit, with more major bleeding and haemorrhagic stroke. He should be anticoagulated, monitored in a high-dependency setting and given rescue reperfusion if instability develops. He is not suitable for outpatient care. Embolectomy and filters are not first-line in a stable patient who can be anticoagulated.`,
    },
    {
      id: 'q6',
      question: `A 28-year-old woman has a proximal DVT 5 weeks after an open reduction and internal fixation of a tibial plateau fracture. She is otherwise well and takes no other medicines. What is the recommended duration of anticoagulation?`,
      options: [
        `6 weeks`,
        `6 months`,
        `3 months`,
        `12 months`,
        `Lifelong`,
      ],
      correctAnswer: 2,
      explanation: `This DVT was provoked by a major transient risk factor (surgery and lower limb fracture with immobilisation). Recurrence after stopping is low, so 3 months of anticoagulation is recommended by ESC, CHEST, ASH and NICE. Six weeks was associated with more recurrence in older trials. Six or 12 months confers bleeding risk without clear additional benefit in provoked VTE, and lifelong treatment is reserved for recurrent unprovoked VTE, antiphospholipid syndrome or persistent strong risk factors.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old woman has a first episode of PE with no identifiable provoking factor. After 3 months of apixaban she is well, has no bleeding risk factors and is keen to continue treatment. Which is the most appropriate plan?`,
      options: [
        `Offer extended anticoagulation, for example apixaban 2.5 mg twice daily after 6 months of full dose, with annual review`,
        `Stop anticoagulation and give aspirin`,
        `Stop anticoagulation and perform full thrombophilia testing`,
        `Switch to warfarin with target INR 3.0–4.0`,
        `Stop anticoagulation and insert a permanent IVC filter`,
      ],
      correctAnswer: 0,
      explanation: `Unprovoked VTE carries a high recurrence risk after stopping (roughly 10% in the first year), so guidelines suggest extended anticoagulation when bleeding risk is low and the patient agrees. Reduced-dose apixaban or rivaroxaban after 6 months of full dose is effective with low bleeding (AMPLIFY-EXT, EINSTEIN CHOICE). Aspirin is less effective. Thrombophilia testing is not routine and would not change this decision. A higher INR target adds bleeding without benefit, and filters do not prevent recurrence.`,
    },
    {
      id: 'q8',
      question: `A 65-year-old man on subcutaneous unfractionated heparin after a below-knee amputation has a platelet count that falls from 280 to 95 × 10^9/L on the seventh postoperative day. He develops a new swollen, painful arm with ultrasound-confirmed axillary vein thrombosis. What is the most appropriate action?`,
      options: [
        `Switch to enoxaparin 1 mg/kg twice daily`,
        `Transfuse platelets and continue heparin`,
        `Start warfarin immediately and stop heparin`,
        `Continue heparin and insert an IVC filter`,
        `Stop all heparin and start a non-heparin anticoagulant such as argatroban or fondaparinux`,
      ],
      correctAnswer: 4,
      explanation: `A fall in platelets of more than 50% on day 5–10 of heparin with new thrombosis gives a high 4Ts score for heparin-induced thrombocytopenia. All heparin, including LMWH (which cross-reacts) and flushes, must stop, and a non-heparin anticoagulant must be started at therapeutic dose. Platelet transfusion may worsen thrombosis. Warfarin started during acute HIT depletes protein C and can cause venous limb gangrene, so it waits until platelets recover. A filter does not address the prothrombotic state.`,
    },
    {
      id: 'q9',
      question: `A 31-year-old woman at 28 weeks' gestation has a confirmed left iliofemoral DVT. Her weight is 82 kg and renal function is normal. Which treatment is most appropriate?`,
      options: [
        `Warfarin with target INR 2–3 throughout pregnancy`,
        `Weight-adjusted therapeutic LMWH continued for the rest of pregnancy and at least 6 weeks postpartum`,
        `Rivaroxaban 15 mg twice daily for 21 days then 20 mg daily`,
        `Prophylactic-dose LMWH until delivery`,
        `Aspirin 150 mg daily and compression stockings`,
      ],
      correctAnswer: 1,
      explanation: `LMWH does not cross the placenta and is the treatment of choice in pregnancy, given in therapeutic weight-based doses for the remainder of pregnancy and at least 6 weeks postpartum, with a minimum total of 3 months (RCOG Green-top 37b). Warfarin crosses the placenta and causes embryopathy and fetal bleeding. DOACs are contraindicated in pregnancy because safety data are lacking and they cross the placenta. Prophylactic doses and aspirin are inadequate treatment for established DVT.`,
    },
    {
      id: 'q10',
      question: `A 59-year-old man with metastatic pancreatic cancer develops a proximal DVT. He is receiving chemotherapy, platelet count is normal and creatinine clearance is 70 mL/min. He has no luminal gastrointestinal tumour at risk of bleeding. Which statement about his anticoagulation is most accurate?`,
      options: [
        `Warfarin is preferred because it is the most effective agent in cancer`,
        `Treatment should stop after 3 months as the DVT is provoked`,
        `An IVC filter should replace anticoagulation because of cancer`,
        `Apixaban or LMWH are suitable, continued for at least 6 months and while cancer is active`,
        `Prophylactic-dose LMWH is sufficient`,
      ],
      correctAnswer: 3,
      explanation: `In cancer-associated VTE, LMWH reduces recurrence compared with warfarin (CLOT), and DOACs such as apixaban (Caravaggio) are at least as effective as dalteparin without excess major bleeding; caution applies mainly to unresected luminal gastrointestinal or genitourinary tumours. Treatment lasts at least 6 months and continues while cancer is active. Active cancer is a persistent risk factor, so stopping at 3 months is wrong. Filters are only for contraindication to anticoagulation, and prophylactic doses are inadequate.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old man with a proximal femoral DVT is found 2 days later to have a large intracranial haemorrhage after a fall. Anticoagulation is stopped. What is the most appropriate way to protect him from PE?`,
      options: [
        `Continue therapeutic LMWH at half dose`,
        `Give aspirin 300 mg daily`,
        `Apply graduated compression stockings alone`,
        `Insert a retrievable IVC filter and plan anticoagulation and filter removal when safe`,
        `Insert a permanent IVC filter and never restart anticoagulation`,
      ],
      correctAnswer: 3,
      explanation: `Acute proximal DVT with an absolute contraindication to anticoagulation, such as intracranial haemorrhage, is the clearest indication for an IVC filter. A retrievable device should be used, anticoagulation restarted when the bleeding risk falls, and the filter removed, because filters increase late DVT. Any dose of LMWH is contraindicated with acute intracranial bleeding. Aspirin and stockings do not protect against embolism from an established proximal DVT. Permanent filters without later anticoagulation predispose to caval thrombosis.`,
    },
    {
      id: 'q12',
      question: `A 70-year-old woman presents with breathlessness. Her Wells PE score is 3 (PE unlikely). Her D-dimer is 620 micrograms per litre (FEU); the laboratory cut-off is 500. Which is the most appropriate interpretation?`,
      options: [
        `PE is confirmed and she should be anticoagulated`,
        `The D-dimer is below her age-adjusted cut-off, so PE is excluded`,
        `She needs CTPA because the D-dimer exceeds 500`,
        `The test should be repeated after 24 hours`,
        `D-dimer is invalid over the age of 65 years`,
      ],
      correctAnswer: 1,
      explanation: `For patients over 50, the age-adjusted D-dimer cut-off is age multiplied by 10 micrograms per litre (FEU); for her this is 700. With an unlikely clinical probability and D-dimer below 700, PE can be excluded, as validated in the ADJUST-PE study and recommended by the ESC. A positive D-dimer never confirms PE. Using the fixed 500 threshold leads to unnecessary CT in the elderly. Repeating the test is not part of the pathway, and D-dimer remains valid in older patients.`,
    },
    {
      id: 'q13',
      question: `A 38-year-old woman develops a massively swollen, blue, intensely painful left leg with blistering, 3 days after a diagnosis of left iliofemoral DVT was made and warfarin alone was started at another facility. Foot pulses are weak. What is the most likely diagnosis?`,
      options: [
        `Acute arterial embolism`,
        `Necrotising fasciitis`,
        `Phlegmasia alba dolens`,
        `Ruptured Baker's cyst`,
        `Phlegmasia cerulea dolens`,
      ],
      correctAnswer: 4,
      explanation: `A massively swollen, cyanosed, very painful leg with blistering after extensive iliofemoral DVT is phlegmasia cerulea dolens: near-total venous outflow obstruction raises compartment pressure and reduces arterial inflow, threatening venous gangrene. Warfarin alone, without heparin cover, may have worsened the thrombosis by depleting protein C. Phlegmasia alba dolens is the pale, less severe form. Arterial embolism produces a cold, pale, pulseless but not swollen leg. Fasciitis and Baker's cyst rupture do not cause this picture.`,
    },
    {
      id: 'q14',
      question: `A 55-year-old man is booked for an elective open anterior resection for rectal cancer. He is mobile and has no bleeding disorder. What is the most appropriate thromboprophylaxis plan?`,
      options: [
        `LMWH with mechanical prophylaxis in hospital, then LMWH continued for 28 days after surgery`,
        `Graduated compression stockings only`,
        `LMWH only while he is in hospital`,
        `Therapeutic-dose rivaroxaban for 3 months`,
        `Early mobilisation alone because he is mobile before surgery`,
      ],
      correctAnswer: 0,
      explanation: `His Caprini score is high (age, major surgery over 45 minutes, malignancy), so combined pharmacological and mechanical prophylaxis is recommended, with extended LMWH for about 28 days after major abdominal or pelvic cancer surgery because risk persists after discharge. Stockings alone are insufficient for a high-risk patient without high bleeding risk. Stopping at discharge misses much of the risk period. Therapeutic anticoagulation is not prophylaxis, and preoperative mobility does not remove postoperative risk.`,
    },
    {
      id: 'q15',
      question: `A patient receives enoxaparin 40 mg SC at 20:00 for thromboprophylaxis. He is booked for knee surgery under spinal anaesthesia the next morning. According to ASRA guidance, what is the earliest time the spinal anaesthetic can be performed?`,
      options: [
        `02:00 (6 hours after the dose)`,
        `00:00 (4 hours after the dose)`,
        `08:00 (12 hours after the dose)`,
        `20:00 the next day (24 hours after the dose)`,
        `Spinal anaesthesia is contraindicated for 72 hours`,
      ],
      correctAnswer: 2,
      explanation: `ASRA guidance requires at least 12 hours after a prophylactic dose of LMWH before neuraxial puncture or catheter removal, and 24 hours after a therapeutic dose, to minimise the risk of spinal epidural haematoma. So 08:00 is the earliest time. Four or 6 hours is too short for LMWH, whose anti-Xa effect persists. Twenty-four hours applies to therapeutic doses, and a 72-hour delay is not required for LMWH prophylaxis.`,
    },
    {
      id: 'q16',
      question: `A 33-year-old woman with sudden pleuritic chest pain has a low clinical gestalt probability of PE. Her heart rate is 88 per minute, oxygen saturation 98%, no haemoptysis, no oestrogen use, no previous VTE, no leg swelling and no recent surgery or trauma. What is the most appropriate next step regarding PE?`,
      options: [
        `No further testing for PE is needed`,
        `Request a D-dimer`,
        `Request CTPA`,
        `Request a V/Q scan`,
        `Start empirical LMWH`,
      ],
      correctAnswer: 0,
      explanation: `In a patient whose gestalt probability is already low, meeting all eight PERC criteria (age under 50, heart rate under 100, saturation 95% or more, no haemoptysis, no oestrogen, no previous VTE, no unilateral leg swelling, no recent surgery or trauma) reduces the probability of PE so far that no further testing is needed. A D-dimer would add false positives and lead to unnecessary imaging. CTPA and V/Q scanning are not indicated, and empirical anticoagulation is unjustified.`,
    },
    {
      id: 'q17',
      question: `A 72-year-old woman on warfarin for PE diagnosed 2 months ago presents with a perforated sigmoid diverticulum and generalised peritonitis. Her INR is 3.4. What is the most appropriate approach to her anticoagulation before emergency laparotomy?`,
      options: [
        `Proceed to surgery without reversal`,
        `Give protamine sulfate 50 mg IV`,
        `Give vitamin K IV with prothrombin complex concentrate, or fresh frozen plasma if PCC is unavailable`,
        `Give idarucizumab 5 g IV`,
        `Delay surgery 5 days for the INR to normalise`,
      ],
      correctAnswer: 2,
      explanation: `Emergency surgery on warfarin requires rapid reversal with IV vitamin K plus four-factor prothrombin complex concentrate, or fresh frozen plasma where PCC is unavailable, as in many Nigerian hospitals. Protamine reverses heparin, not warfarin, and idarucizumab reverses dabigatran only. Operating at an INR of 3.4 risks major haemorrhage, and delaying surgery for peritonitis is dangerous. Because the PE was recent, postoperative prophylaxis and early resumption of anticoagulation (and possibly a temporary filter) must be planned.`,
    },
    {
      id: 'q18',
      question: `A 26-year-old woman presents with an acute swollen left leg from the groin to the ankle. Duplex ultrasound shows occlusive thrombus in the left common femoral and external iliac veins. She has no history of trauma, surgery or contraceptive use. Which anatomical explanation is most likely?`,
      options: [
        `Compression of the right common iliac vein by the left common iliac artery`,
        `Compression of the left common iliac vein by the right common iliac artery`,
        `Compression of the femoral vein in the adductor canal`,
        `Thoracic outlet compression of the subclavian vein`,
        `Compression of the popliteal vein by the medial head of gastrocnemius`,
      ],
      correctAnswer: 1,
      explanation: `May–Thurner (iliac vein compression) syndrome is compression of the left common iliac vein between the overlying right common iliac artery and the fifth lumbar vertebra. It explains the predominance of left-sided iliofemoral DVT, particularly in young women. The reverse arrangement does not occur normally. Adductor canal compression and popliteal entrapment are rare and affect more distal vessels. Thoracic outlet compression causes upper limb Paget–Schroetter syndrome, not leg thrombosis.`,
    },
    {
      id: 'q19',
      question: `A 64-year-old man has an acute PE confirmed on CTPA. Blood pressure is 132/80 mmHg, heart rate 92 per minute, saturation 95% on air. He has no cancer or chronic cardiopulmonary disease. His home is close to the hospital and his family is supportive. Which statement best describes his management?`,
      options: [
        `He has high-risk PE and needs thrombolysis`,
        `He has intermediate-high-risk PE and needs high-dependency monitoring`,
        `He should have a retrievable IVC filter`,
        `He should have catheter-directed thrombolysis`,
        `He has low-risk PE and can be considered for early discharge on a DOAC`,
      ],
      correctAnswer: 4,
      explanation: `His sPESI is 0 (age under 80, no cancer, no chronic cardiopulmonary disease, heart rate under 110, systolic pressure 100 mmHg or more, saturation 90% or more) and he is haemodynamically stable, so he has low-risk PE. With good social support and access to care, early discharge or outpatient treatment with a DOAC is appropriate. He has no shock (so not high risk) and no evidence of RV dysfunction and troponin rise. Filters and catheter therapy are not indicated.`,
    },
    {
      id: 'q20',
      question: `Which mechanism best explains the hypotension in a patient with acute massive PE?`,
      options: [
        `Reflex vasodilatation from pulmonary stretch receptors`,
        `Hypovolaemia from pleural effusion`,
        `Left ventricular systolic failure from coronary embolism`,
        `Right ventricular pressure overload with septal shift reducing left ventricular filling`,
        `Anaphylaxis to thrombus-derived proteins`,
      ],
      correctAnswer: 3,
      explanation: `Massive PE causes an abrupt rise in pulmonary vascular resistance. The thin-walled right ventricle dilates and fails, the interventricular septum bulges towards the left ventricle, and left ventricular filling and cardiac output fall, producing obstructive shock. Right ventricular ischaemia from high demand and falling coronary perfusion worsens the spiral. Hypovolaemia from effusion is not significant, primary LV failure and coronary embolism are not the mechanism, and vagal vasodilatation or anaphylaxis do not explain it.`,
    },
    {
      id: 'q21',
      question: `A 25-year-old woman with sickle cell anaemia (HbSS) presents with chest pain, fever, hypoxaemia and a new right lower zone infiltrate on chest radiograph. Her D-dimer is markedly raised. Which statement is most accurate?`,
      options: [
        `A raised D-dimer confirms PE and anticoagulation should start`,
        `PE cannot occur in sickle cell disease`,
        `Thrombolysis should be given immediately`,
        `A V/Q scan is the investigation of choice with an abnormal radiograph`,
        `Acute chest syndrome is likely, but PE and in situ pulmonary thrombosis should be considered and CTPA performed if clinical suspicion is high`,
      ],
      correctAnswer: 4,
      explanation: `Fever, chest pain, hypoxaemia and a new infiltrate define acute chest syndrome, but sickle cell disease raises VTE risk and in situ pulmonary thrombosis and PE may coexist or mimic it. D-dimer is raised in sickle crisis and infection, so it cannot confirm PE. If suspicion of PE is high, CTPA (with hydration) is the appropriate test; V/Q scans are hard to interpret with an abnormal radiograph. Thrombolysis is reserved for high-risk PE, not suspected disease in a stable patient.`,
    },
    {
      id: 'q22',
      question: `A 48-year-old man with a proximal DVT is also on rifampicin-based treatment for pulmonary tuberculosis and has normal renal function. Which anticoagulant strategy is most appropriate?`,
      options: [
        `LMWH followed by warfarin, with frequent INR monitoring and dose adjustment`,
        `Rivaroxaban 20 mg once daily from the outset`,
        `Apixaban 2.5 mg twice daily`,
        `Dabigatran 150 mg twice daily without lead-in`,
        `Aspirin 75 mg daily`,
      ],
      correctAnswer: 0,
      explanation: `Rifampicin strongly induces CYP3A4 and P-glycoprotein, markedly lowering levels of rivaroxaban, apixaban, edoxaban and dabigatran, so DOACs should be avoided. LMWH followed by warfarin, or continued LMWH, is appropriate; rifampicin also reduces the effect of warfarin, so higher doses and frequent INR checks are needed, with dose reduction when rifampicin stops. Rivaroxaban needs an initial 15 mg twice-daily phase anyway, apixaban 2.5 mg is only an extended-phase dose, dabigatran requires parenteral lead-in, and aspirin is inadequate.`,
    },
    {
      id: 'q23',
      question: `A 52-year-old man is reviewed 6 months after a large PE treated with anticoagulation. He has progressive exertional breathlessness. Echocardiography shows an estimated pulmonary artery systolic pressure of 65 mmHg with right ventricular hypertrophy. What is the most appropriate next investigation?`,
      options: [
        `Repeat D-dimer`,
        `Pulmonary function tests alone`,
        `Coronary angiography`,
        `Ventilation–perfusion scan, followed by right heart catheterisation if abnormal`,
        `Exercise ECG`,
      ],
      correctAnswer: 3,
      explanation: `Persistent breathlessness with pulmonary hypertension after at least 3 months of anticoagulation suggests chronic thromboembolic pulmonary hypertension. The V/Q scan is the recommended screening test because it is more sensitive than CTPA for chronic disease; mismatched perfusion defects lead to right heart catheterisation and pulmonary angiography to confirm the diagnosis and assess operability for pulmonary endarterectomy. D-dimer is irrelevant to chronic organised thrombus. Lung function, coronary angiography and exercise ECG do not establish CTEPH.`,
    },
    {
      id: 'q24',
      question: `A 60-year-old man with a 2-day history of DVT asks why warfarin cannot be started alone. Which mechanism best explains the need for heparin overlap?`,
      options: [
        `Warfarin directly inhibits antithrombin`,
        `Warfarin is absorbed slowly from the gut`,
        `Warfarin depletes protein C faster than prothrombin, causing a transient prothrombotic state`,
        `Warfarin activates platelets during the first week`,
        `Warfarin is inactive until converted by the kidneys`,
      ],
      correctAnswer: 2,
      explanation: `Warfarin blocks vitamin K-dependent carboxylation of factors II, VII, IX and X and of proteins C and S. Protein C and factor VII have short half-lives and fall first, while prothrombin (half-life about 60 hours) falls slowly, so early warfarin creates a transient hypercoagulable state that can cause skin necrosis and thrombus extension. Warfarin is absorbed rapidly and acts in the liver, not the kidney. It does not affect antithrombin or activate platelets.`,
    },
    {
      id: 'q25',
      question: `A 4-year-old boy with a tunnelled central venous catheter for chemotherapy develops a swollen right arm. Ultrasound confirms subclavian vein thrombosis; the catheter is still functioning and needed. What is the most appropriate management?`,
      options: [
        `Remove the catheter immediately without anticoagulation`,
        `Anticoagulate with weight-based LMWH monitored by anti-Xa levels and keep the functioning catheter`,
        `Give systemic alteplase`,
        `Insert a superior vena cava filter`,
        `Observe without treatment as children rarely embolise`,
      ],
      correctAnswer: 1,
      explanation: `Most paediatric VTE is catheter-related. When the catheter still works and is needed, guidelines suggest keeping it and anticoagulating with LMWH (about 1 mg/kg twice daily in children over 2 months, adjusted to an anti-Xa level of 0.5–1.0 units/mL), usually for about 3 months. A non-functioning or unneeded catheter is removed after a few days of anticoagulation, not without it. Thrombolysis is reserved for limb- or life-threatening thrombosis, filters are not used, and observation risks embolism and post-thrombotic syndrome.`,
    },
  ],
};

export default article;
