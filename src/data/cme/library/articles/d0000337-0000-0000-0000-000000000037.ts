import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Venous Thromboembolism in Surgical Practice: Prevention, Diagnosis and Management`,

  overview: `A 52-year-old woman has a total abdominal hysterectomy and bilateral salpingo-oophorectomy for a large ovarian mass. The operation takes four hours. She is obese, she had a blood transfusion, and she is nursed in bed for three days because of pain and a urinary catheter. Nobody completed a VTE risk assessment, and she received no heparin because "the wound was oozing". On the sixth postoperative day she stands up to walk to the toilet, becomes acutely breathless, collapses and has a cardiac arrest. Resuscitation fails. At autopsy a large saddle embolus straddles the pulmonary trunk, and the left femoral and popliteal veins contain old and fresh thrombus.

This scenario is repeated in surgical wards across the world, including our own. **Venous thromboembolism (VTE)** is the collective term for **deep vein thrombosis (DVT)** and **pulmonary embolism (PE)**, two manifestations of a single disease process. It is one of the commonest preventable causes of death in hospitalised patients, and the surgical patient is at particular risk because surgery, anaesthesia, immobility, trauma, malignancy and sepsis all activate the coagulation system at the same time.

Three facts make VTE a central topic for every surgeon. First, it is common and often silent: most postoperative DVTs produce no symptoms, and the first sign of disease may be a fatal PE. Second, it is largely preventable: simple, inexpensive measures, applied according to a formal risk assessment, reduce the incidence of postoperative VTE by more than half. Third, its treatment requires careful judgement, because the anticoagulants that prevent extension and recurrence also cause bleeding, and the surgeon must balance the risk of clot against the risk of haemorrhage in a fresh operative field.

This lecture covers the whole subject as a surgeon needs it: the anatomy and physiology of venous return and haemostasis, the pathophysiology of thrombosis and embolism, risk factors and risk assessment models, mechanical and pharmacological prophylaxis, clinical diagnosis using validated scores, the interpretation of D-dimer, ultrasound and CT pulmonary angiography, the treatment of DVT and of PE (including thrombolysis and embolectomy), inferior vena cava filters, perioperative management of patients already on anticoagulants, complications such as heparin-induced thrombocytopenia and the post-thrombotic syndrome, special groups (pregnancy, children, the elderly, cancer, renal impairment and sickle cell disease) and practical adaptations for hospitals where CT, anti-Xa assays and direct oral anticoagulants are not always available. The material is pitched at the MBBS final examination, with the depth required for the WACS and NPMCN Part I and Part II examinations.`,

  learningObjectives: [
    `Define deep vein thrombosis, pulmonary embolism and venous thromboembolism, and describe the burden of VTE in surgical patients globally and in Nigeria`,
    `Explain the anatomy of the deep venous system, the physiology of haemostasis and fibrinolysis, and the pathophysiology of thrombosis (Virchow triad) and of the haemodynamic collapse of massive PE`,
    `List the patient-related, procedure-related, inherited and acquired risk factors for VTE, and apply the Caprini score and NICE approach to assign a surgical patient a risk category`,
    `Prescribe appropriate mechanical and pharmacological thromboprophylaxis, including the correct drug, dose, timing relative to surgery and neuraxial anaesthesia, and duration`,
    `Use the Wells scores, D-dimer, compression ultrasonography, CT pulmonary angiography, echocardiography and biomarkers in validated diagnostic algorithms for DVT and PE`,
    `Classify acute PE by the ESC risk categories and select anticoagulation, systemic thrombolysis, catheter-directed therapy or surgical embolectomy accordingly`,
    `State the indications and limitations of inferior vena cava filters and plan perioperative interruption, bridging and reversal of anticoagulants`,
    `Recognise and manage complications of VTE and its treatment, including major bleeding, heparin-induced thrombocytopenia, post-thrombotic syndrome and chronic thromboembolic pulmonary hypertension`,
    `Adapt prevention and treatment of VTE to pregnancy, children, the elderly, cancer, renal impairment, sickle cell disease and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Burden of Disease`,
      content: `**Deep vein thrombosis** is the formation of a thrombus within a deep vein, most commonly of the lower limb, but also of the pelvis, upper limb (subclavian and axillary veins), and splanchnic or cerebral veins. **Pulmonary embolism** is the obstruction of the pulmonary arterial tree by material that has travelled from elsewhere, almost always thrombus from the deep veins of the legs or pelvis. Because about half of patients with proximal DVT have silent PE on lung scanning, and most patients with PE have demonstrable DVT, the two are regarded as one disease, **venous thromboembolism**.

Useful working terms include:

- **Proximal DVT**: thrombus in the popliteal vein or above (femoral, common femoral, iliac veins, inferior vena cava). This carries the greatest risk of PE.
- **Distal (isolated calf) DVT**: thrombus confined to the calf veins (posterior tibial, peroneal, anterior tibial, gastrocnemius and soleal veins). About a fifth to a quarter propagate proximally if untreated.
- **Provoked VTE**: VTE that follows a transient major risk factor such as surgery, trauma or immobilisation, or a persistent one such as active cancer.
- **Unprovoked VTE**: VTE with no identifiable provoking factor; it carries a high risk of recurrence once anticoagulation stops.
- **Hospital-acquired VTE**: VTE occurring during admission or within 90 days of discharge.
- **Superficial vein thrombosis (thrombophlebitis)**: thrombosis of a superficial vein such as the great saphenous vein; it is not DVT, but it can extend into the deep system at the saphenofemoral junction.`,
      subsections: [
        {
          title: `Global epidemiology`,
          content: `VTE is the third commonest acute cardiovascular disease after myocardial infarction and stroke. The annual incidence in populations of European descent is about 1–2 per 1,000 adults, rising steeply with age. The International Society on Thrombosis and Haemostasis, through World Thrombosis Day, estimates that about 10 million cases occur worldwide each year and that a large proportion are associated with hospitalisation.

Among hospital patients the multinational ENDORSE study (Cohen and colleagues, Lancet 2008) found that around two thirds of surgical inpatients were at risk of VTE by the ACCP criteria, yet only about three fifths of those at-risk surgical patients received recommended prophylaxis. Without prophylaxis, older venographic studies found DVT in roughly 15–40% of patients after major general surgery and 40–60% after hip or knee arthroplasty and hip fracture surgery. Most of these clots are asymptomatic, but fatal PE occurs in a small and important minority.`,
        },
        {
          title: `VTE in Nigeria and West Africa`,
          content: `High-quality population incidence data for Nigeria do not exist. Hospital-based studies from Nigerian teaching hospitals, including audits of thromboprophylaxis practice and autopsy series, consistently report that VTE is under-diagnosed, that risk assessment is frequently not documented, and that many patients at moderate or high risk receive no prophylaxis. The perception that VTE is rare in Africans is not supported: people of African descent have VTE rates at least as high as people of European descent in studies from the United States and the United Kingdom, although factor V Leiden and the prothrombin G20210A mutation are rare in indigenous West Africans.

Several local factors increase risk: late presentation with advanced cancers, high rates of emergency surgery, prolonged bed rest after trauma and orthopaedic injury (including traditional bone-setter complications), obstetric haemorrhage and caesarean section, sickle cell disease, HIV infection and the increasing prevalence of obesity. Limited access to CT pulmonary angiography means that many PEs are never confirmed, so sudden postoperative deaths are frequently attributed to "cardiac arrest" without autopsy. The surgeon should therefore assume that VTE is common and act to prevent it.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `An understanding of venous anatomy explains where thrombi form, why proximal clots embolise, and how DVT is imaged.`,
      subsections: [
        {
          title: `Venous anatomy of the lower limb`,
          content: `The lower limb has a **superficial system** (great and small saphenous veins) lying in the subcutaneous tissue, and a **deep system** lying beneath the deep fascia and accompanying the arteries. The two are linked by **perforating veins** with valves that direct flow from superficial to deep.

- The paired **anterior tibial, posterior tibial and peroneal veins** unite to form the **popliteal vein** behind the knee.
- The popliteal vein becomes the **femoral vein** (formerly the misleading "superficial femoral vein", which is a deep vein) at the adductor hiatus.
- The femoral vein joins the **deep femoral (profunda) vein** to form the **common femoral vein**, which receives the great saphenous vein at the saphenofemoral junction and becomes the **external iliac vein** at the inguinal ligament.
- The external and internal iliac veins join to form the **common iliac vein**; the two common iliac veins form the **inferior vena cava** at the level of L5.
- The **soleal sinuses** and **gastrocnemius veins** are large, thin-walled, valveless venous lakes within the calf muscles; they are the commonest site of origin of postoperative DVT.
- The right common iliac artery crosses the left common iliac vein, which may be compressed against the vertebral body (**May–Thurner or iliac vein compression syndrome**); this explains the left-sided predominance of iliofemoral DVT, especially in pregnancy.`,
        },
        {
          title: `The calf muscle pump and venous return`,
          content: `About 90% of venous return from the leg passes through the deep veins. During walking, contraction of the calf muscles compresses the deep veins and the soleal sinuses, ejecting blood towards the heart; competent valves prevent reflux during relaxation. This **calf muscle pump** is abolished by general anaesthesia, neuromuscular blockade, paralysis, bed rest and plaster immobilisation. Venous flow then becomes slow, and blood pools in the soleal sinuses and in the pockets behind valve cusps, where local hypoxia and accumulation of activated clotting factors favour thrombosis. Mechanical prophylaxis works by restoring flow: stockings reduce vein diameter and increase velocity, and intermittent pneumatic compression mimics the calf pump and also stimulates local fibrinolysis.`,
        },
        {
          title: `Haemostasis, natural anticoagulants and fibrinolysis`,
          content: `Normal haemostasis is a balance between procoagulant and anticoagulant forces.

- **Coagulation** is initiated when tissue factor, exposed by vessel injury or expressed on activated monocytes and tumour cells, binds factor VIIa. This activates factors IX and X; factor Xa with factor Va (the prothrombinase complex) converts prothrombin (II) to **thrombin**. Thrombin converts fibrinogen to fibrin, activates platelets and amplifies its own generation by activating factors V, VIII and XI. Factor XIIIa cross-links fibrin.
- **Natural anticoagulants** limit clotting: **antithrombin** inhibits thrombin and factor Xa (and is the cofactor through which heparins act); **protein C**, activated by thrombin bound to thrombomodulin, inactivates factors Va and VIIIa with its cofactor **protein S**; tissue factor pathway inhibitor blocks the tissue factor–VIIa complex.
- **Fibrinolysis**: tissue plasminogen activator converts plasminogen to plasmin, which degrades cross-linked fibrin to fibrin degradation products, including **D-dimer**. This is why D-dimer rises whenever fibrin is being formed and broken down, not only in VTE.

The targets of the anticoagulant drugs follow from this scheme: heparins potentiate antithrombin; warfarin blocks the vitamin K-dependent carboxylation of factors II, VII, IX and X (and proteins C and S); rivaroxaban, apixaban and edoxaban inhibit factor Xa directly; dabigatran inhibits thrombin directly; fondaparinux is a synthetic pentasaccharide that potentiates antithrombin against factor Xa only.`,
        },
      ],
    },
    {
      title: `Pathophysiology and Natural History`,
      content: `In 1856 Rudolf Virchow described the three factors that predispose to thrombosis. **Virchow triad** remains the most useful framework for understanding VTE in surgical patients, because surgery activates all three components at once.`,
      subsections: [
        {
          title: `Virchow triad in the surgical patient`,
          content: `| Component | Mechanism | Surgical examples |
| --- | --- | --- |
| **Stasis of blood flow** | Loss of calf pump, venous dilatation, pooling in soleal sinuses and valve pockets | General anaesthesia, long operations, bed rest, plaster casts, pelvic tumours compressing veins, heart failure, dehydration |
| **Endothelial injury** | Exposure of subendothelial collagen and tissue factor, loss of thrombomodulin | Direct venous trauma in hip and pelvic surgery, femoral cannulation, fractures, burns, central venous catheters |
| **Hypercoagulability** | Raised tissue factor, factor VIII and fibrinogen; reduced antithrombin and fibrinolysis | Tissue injury, cancer, sepsis, pregnancy, oestrogen therapy, inherited thrombophilia, nephrotic syndrome, blood transfusion |

Following major surgery the coagulation system is maximally activated in the first few days, and fibrinolysis is suppressed (the postoperative "fibrinolytic shutdown" caused by a rise in plasminogen activator inhibitor-1). About half of postoperative DVTs begin on the operating table or within the first 24–72 hours, but the risk persists for several weeks, which is why extended prophylaxis is used after cancer and arthroplasty surgery.`,
        },
        {
          title: `Formation, propagation and embolisation`,
          content: `A venous thrombus typically begins in a valve pocket or soleal sinus as a platelet nidus with fibrin and trapped red cells (a "red thrombus"). It then propagates along the vein in the direction of flow, forming a loosely attached tail that floats in the lumen. Clots confined to the calf rarely cause large emboli; once thrombus extends into the popliteal and femoral veins the risk of clinically important PE rises sharply. Fragments break off the free-floating tail, often when the patient first mobilises, strains at stool or is moved, and travel through the right heart into the pulmonary arteries.

Thrombus that does not embolise undergoes one of several fates: spontaneous lysis, organisation with recanalisation, or persistent obstruction. Recanalisation usually destroys the valves, leading to chronic venous reflux and the **post-thrombotic syndrome**. Persistent organised emboli in the pulmonary arteries may lead to **chronic thromboembolic pulmonary hypertension (CTEPH)**.`,
        },
        {
          title: `Haemodynamics of acute pulmonary embolism`,
          content: `The consequences of PE depend on the size of the embolus and the patient's cardiopulmonary reserve.

1. Mechanical obstruction, together with release of vasoconstrictors such as thromboxane A2 and serotonin from platelets in the clot, raises pulmonary vascular resistance.
2. The thin-walled right ventricle (RV) cannot acutely generate a mean pulmonary artery pressure above about 40 mmHg, so it dilates.
3. RV dilatation increases wall tension and oxygen demand, while falling systemic pressure reduces right coronary perfusion; the result is RV ischaemia, which can be detected as a rise in troponin.
4. The dilated RV pushes the interventricular septum towards the left ventricle (ventricular interdependence), reducing left ventricular filling and cardiac output.
5. Systemic hypotension further reduces coronary perfusion, and a vicious circle ends in obstructive shock and pulseless electrical activity.

Hypoxaemia results mainly from ventilation–perfusion mismatch, with a contribution from low mixed venous oxygen saturation and, in some patients, right-to-left shunting through a patent foramen ovale (which also allows **paradoxical embolism** to the brain). Pulmonary infarction is uncommon because the lungs have a dual blood supply, but small peripheral emboli can infarct the lung and cause pleuritic pain and haemoptysis.`,
        },
      ],
    },
    {
      title: `Risk Factors for Venous Thromboembolism`,
      content: `Risk is cumulative: each additional factor adds to the total, and the type of surgery interacts with the characteristics of the patient. A young man having an inguinal hernia repair under local anaesthesia has a very low risk; a 70-year-old with rectal cancer having an abdominoperineal resection has a very high risk.`,
      subsections: [
        {
          title: `Patient and procedure-related factors`,
          content: `| Category | Risk factors |
| --- | --- |
| **Procedure** | Major surgery (over 45 minutes), hip and knee arthroplasty, hip fracture surgery, major pelvic and abdominal cancer surgery, spinal cord injury, major trauma, neurosurgery, laparoscopic surgery with long operating time |
| **Age** | Risk roughly doubles with each decade over 40 years |
| **Previous VTE** | Personal history; first-degree relative with VTE |
| **Malignancy** | Active cancer, chemotherapy, especially pancreas, stomach, brain, ovary, lung and haematological malignancy |
| **Immobility** | Bed rest over 3 days, paralysis, lower limb plaster cast, long-haul travel |
| **Hormonal** | Pregnancy and the puerperium, combined oral contraceptive pill, hormone replacement therapy, tamoxifen |
| **Medical illness** | Heart failure, sepsis, inflammatory bowel disease, nephrotic syndrome, active connective tissue disease, COPD exacerbation, stroke |
| **Other** | Obesity (BMI over 30), varicose veins with phlebitis, central venous catheter, dehydration, polycythaemia, sickle cell disease, HIV infection |`,
        },
        {
          title: `Inherited and acquired thrombophilia`,
          content: `| Thrombophilia | Type | Comment |
| --- | --- | --- |
| **Factor V Leiden** | Inherited | Resistance to activated protein C; common in Europeans, rare in West Africans |
| **Prothrombin G20210A** | Inherited | Raised prothrombin levels; rare in West Africans |
| **Antithrombin deficiency** | Inherited | Highest-risk inherited defect; heparin resistance may occur |
| **Protein C and protein S deficiency** | Inherited | Risk of warfarin-induced skin necrosis if warfarin is started without heparin cover |
| **Antiphospholipid syndrome** | Acquired | Arterial and venous thrombosis, recurrent miscarriage; warfarin preferred over DOACs, especially if triple positive |
| **Malignancy** | Acquired | Tissue factor expression, mucin, cancer procoagulant |
| **Heparin-induced thrombocytopenia** | Acquired | Paradoxical thrombosis during heparin therapy |
| **Myeloproliferative neoplasms and PNH** | Acquired | Unusual sites such as hepatic and portal veins |

Routine thrombophilia testing after a provoked VTE is not recommended because it rarely changes management. Testing may be considered in selected patients with unprovoked VTE when stopping anticoagulation is being considered, and testing for antiphospholipid antibodies matters because it changes the choice of anticoagulant. Tests should not be done during the acute thrombosis or while on anticoagulants, which alter protein C, protein S and antithrombin levels.`,
        },
      ],
    },
    {
      title: `Risk Assessment for Thromboprophylaxis`,
      content: `Every surgical patient should have a documented VTE risk assessment at admission, reassessed after surgery and whenever the clinical situation changes. The assessment has two halves: the **thrombosis risk** and the **bleeding risk**. Prophylaxis is then chosen to fit both.`,
      subsections: [
        {
          title: `The Caprini score`,
          content: `The Caprini score, validated in general, plastic, vascular and other surgical populations, adds points for each risk factor. Examples of item weights are shown below (the full form contains about 40 items).

| Points | Examples of risk factors |
| --- | --- |
| **1 point each** | Age 41–60 years, minor surgery, BMI over 25, swollen legs, varicose veins, pregnancy or postpartum, oral contraceptive or HRT, sepsis within one month, COPD, acute myocardial infarction, heart failure, bed rest (medical patient) |
| **2 points each** | Age 61–74 years, major open surgery over 45 minutes, laparoscopic surgery over 45 minutes, malignancy, confined to bed over 72 hours, immobilising plaster cast, central venous access |
| **3 points each** | Age 75 years or more, previous VTE, family history of VTE, factor V Leiden, prothrombin mutation, lupus anticoagulant, raised homocysteine, heparin-induced thrombocytopenia, other thrombophilia |
| **5 points each** | Elective lower limb arthroplasty, hip, pelvic or leg fracture, stroke within one month, acute spinal cord injury within one month |

| Total Caprini score | Risk category | Estimated VTE risk without prophylaxis | Suggested prophylaxis (ACCP 2012) |
| --- | --- | --- | --- |
| 0 | Very low | Under 0.5% | Early ambulation |
| 1–2 | Low | About 1.5% | Mechanical prophylaxis, preferably IPC |
| 3–4 | Moderate | About 3% | LMWH or low-dose UFH, or mechanical if bleeding risk high |
| 5 or more | High | About 6% | LMWH or low-dose UFH plus mechanical prophylaxis; extended prophylaxis after cancer surgery |`,
        },
        {
          title: `The NICE approach and medical patients`,
          content: `The UK NICE guideline NG89 recommends assessment with a national tool (the Department of Health VTE risk assessment form) which asks whether the patient has any of a list of thrombosis risk factors and any of a list of bleeding risk factors. Surgical inpatients are considered at increased risk if the procedure involves a total anaesthetic and surgical time over 90 minutes (or over 60 minutes for surgery involving the pelvis or lower limb), if it is acute surgery with an inflammatory or intra-abdominal condition, if mobility is expected to be significantly reduced, or if any patient-related risk factor is present.

For medical patients, including surgical patients admitted with non-operative conditions, the **Padua prediction score** is widely used; a score of 4 or more indicates high risk. The **IMPROVE bleeding score** can help quantify bleeding risk.`,
        },
        {
          title: `Assessing bleeding risk`,
          content: `Factors that increase the risk of bleeding with pharmacological prophylaxis include:

- active bleeding, or an acquired bleeding disorder such as liver failure or disseminated intravascular coagulation;
- inherited bleeding disorders (haemophilia, von Willebrand disease);
- platelet count under 75 × 10⁹/L (the threshold on the UK national form), or concurrent antiplatelet or anticoagulant therapy;
- uncontrolled systolic hypertension (230/120 mmHg or higher);
- neurosurgery, spinal surgery or eye surgery, where small volumes of blood are catastrophic;
- lumbar puncture, epidural or spinal anaesthesia within the previous 4 hours or expected within the next 12 hours;
- acute stroke, and severe renal impairment (which leads to accumulation of LMWH).

When bleeding risk outweighs thrombosis risk, mechanical prophylaxis is used and pharmacological prophylaxis is added as soon as the bleeding risk falls. The decision must be revisited every day; "the wound was oozing" on day one is not a reason to withhold heparin for a week.`,
        },
      ],
    },
    {
      title: `Thromboprophylaxis: Methods, Timing and Duration`,
      content: `Prophylaxis has three components: general measures, mechanical methods and pharmacological agents. The aim is to use the least burdensome combination that adequately covers the patient's risk.

**General measures** apply to everyone: shortest effective operating time, avoidance of dehydration, early mobilisation and leg exercises, adequate analgesia so that the patient can walk, early removal of drains and catheters that tether patients to bed, and review of oestrogen-containing drugs before elective surgery (stopping the combined pill 4 weeks before major elective surgery is commonly advised).`,
      subsections: [
        {
          title: `Mechanical prophylaxis`,
          content: `| Method | Mechanism | Notes and contraindications |
| --- | --- | --- |
| **Graduated compression stockings (GCS)** | Graduated external pressure increases deep venous velocity | Thigh or knee length, correctly measured; avoid in peripheral arterial disease (check pulses or ABPI), peripheral neuropathy, severe leg oedema, dermatitis, fragile skin and recent skin graft; the CLOTS 1 trial showed no benefit in acute stroke |
| **Intermittent pneumatic compression (IPC)** | Cyclical inflation mimics calf pump; increases fibrinolysis | Effective intraoperatively and postoperatively; preferred mechanical method; CLOTS 3 showed benefit in immobile stroke patients |
| **Venous foot pumps** | Compress plantar venous plexus | Useful when the leg is injured or in a cast |

Mechanical methods are used alone when bleeding risk is high (for example after neurosurgery or major trauma with active bleeding) and are combined with pharmacological agents in high-risk patients. They must be worn most of the day to work; stockings that are rolled down or devices that are switched off give no protection.`,
        },
        {
          title: `Pharmacological agents and doses`,
          content: `Standard prophylactic doses for adults with normal renal function are listed below. Local formularies and product information should be checked, especially for renal impairment and extremes of weight.

| Agent | Typical prophylactic dose | Comments |
| --- | --- | --- |
| **Unfractionated heparin (UFH)** | 5,000 units SC every 8–12 hours | Cheap, short-acting, reversible with protamine; preferred when creatinine clearance is under 30 mL/min; more HIT than LMWH |
| **Enoxaparin** | 40 mg SC once daily (30 mg SC 12-hourly in some North American arthroplasty and trauma regimens) | Predictable bioavailability; no routine monitoring; if creatinine clearance is under 30 mL/min reduce to 20 mg once daily (UK labelling) or 30 mg once daily (US labelling) |
| **Dalteparin** | 5,000 units SC once daily (2,500 units for lower risk) | Similar to enoxaparin |
| **Tinzaparin** | 3,500–4,500 units SC once daily or weight-based | Less dependent on renal clearance |
| **Fondaparinux** | 2.5 mg SC once daily, first dose at least 6 hours after surgery | Synthetic anti-Xa; negligible HIT risk; long half-life; renally cleared: contraindicated below 30 mL/min in US labelling, while UK labelling allows 1.5 mg daily at 20–50 mL/min and contraindicates it below 20 mL/min |
| **Rivaroxaban** | 10 mg orally once daily | Licensed after hip and knee arthroplasty |
| **Apixaban** | 2.5 mg orally twice daily | Licensed after hip and knee arthroplasty |
| **Dabigatran** | 220 mg orally once daily (110 mg for the first dose) | Arthroplasty; avoid in severe renal impairment |
| **Aspirin** | Doses vary between guidelines | Accepted in some guidelines after arthroplasty (alone or after a short course of LMWH); not adequate alone for high-risk general surgical patients |

Warfarin is effective but slow, needs monitoring and is now rarely used for prophylaxis outside some orthopaedic practice.`,
        },
        {
          title: `Timing relative to surgery`,
          content: `- In most general surgical patients, LMWH is started either 12 hours before surgery or 6–12 hours after surgery once haemostasis is secure. In Europe a preoperative start is traditional; in North America a postoperative start is common. Both are effective.
- Fondaparinux and the DOACs are started after surgery (fondaparinux at least 6 hours, rivaroxaban 6–10 hours, apixaban 12–24 hours after wound closure).
- **Neuraxial anaesthesia**: guidelines such as those of the American Society of Regional Anesthesia advise an interval of at least 12 hours after a prophylactic dose of LMWH and 24 hours after a therapeutic dose before inserting a spinal or epidural needle or removing an epidural catheter, and at least 4 hours after catheter removal before the next prophylactic dose. Spinal or epidural haematoma with paraplegia is the feared complication.
- Prophylaxis continues until the patient is fully mobile and back to baseline, and for a defined extended period in high-risk groups.`,
        },
        {
          title: `Duration and extended prophylaxis`,
          content: `| Situation | Usual duration |
| --- | --- |
| Major general surgery, risk factors resolved | Until fully mobile, usually 5–10 days |
| Major abdominal or pelvic surgery for cancer | Extended to 28 days after surgery with LMWH |
| Elective total hip replacement | 28–35 days (LMWH, rivaroxaban, apixaban, dabigatran, or LMWH followed by aspirin) |
| Elective total knee replacement | At least 10–14 days (aspirin regimens are accepted in some guidelines) |
| Hip fracture surgery | Up to 28–35 days |
| Lower limb plaster cast, ambulatory | Consider LMWH while immobilised, after individual assessment |
| Bariatric surgery | Higher doses are often used; consider extended prophylaxis |

Extended prophylaxis after abdominopelvic cancer surgery reduces venographic DVT by more than half compared with in-hospital prophylaxis alone, without a significant rise in major bleeding. Patients must be taught to self-inject, or a family member or clinic nurse must give the injections, before discharge.`,
        },
        {
          title: `Specialty-specific considerations`,
          content: `- **Trauma**: high risk, often with high bleeding risk; start IPC on admission and LMWH within 24–36 hours once bleeding is controlled, including in many patients with stable solid-organ injury or traumatic brain injury after a stable repeat CT.
- **Neurosurgery and spinal surgery**: mechanical prophylaxis first; pharmacological prophylaxis added after about 24–48 hours if the postoperative scan shows no haemorrhage.
- **Plastic and reconstructive surgery**: abdominoplasty, body contouring and long free-flap procedures carry significant risk; Caprini scoring was originally validated extensively in plastic surgery patients. Haematoma risk must be balanced against VTE risk.
- **Burns**: high risk from immobility, central lines and hypercoagulability; use LMWH when bleeding risk allows.
- **Laparoscopic surgery**: pneumoperitoneum and reverse Trendelenburg position impair venous return; long laparoscopic operations are treated like open surgery of the same duration.
- **Day-case surgery**: most patients need only early mobilisation, but those with additional risk factors may need a short course of LMWH.`,
        },
      ],
    },
    {
      title: `Clinical Features of DVT and PE`,
      content: `Clinical diagnosis of VTE is notoriously unreliable. Fewer than a third of patients with suspected DVT, and an even smaller proportion of those with suspected PE in many series, turn out to have the condition. The clinician's job is to estimate **pretest probability** with a validated score and then confirm or exclude the diagnosis with objective tests.`,
      subsections: [
        {
          title: `Deep vein thrombosis`,
          content: `Symptoms and signs (each non-specific):

- calf or thigh pain and tenderness along the line of the deep veins;
- unilateral leg swelling; a difference in calf circumference over 3 cm measured 10 cm below the tibial tuberosity is significant;
- pitting oedema confined to the symptomatic leg;
- warmth, erythema and dilated non-varicose superficial collateral veins;
- low-grade fever and tachycardia in a postoperative patient may be the only clue.

**Homans sign** (calf pain on dorsiflexion of the foot) is neither sensitive nor specific and should not be relied upon.

Two severe forms must be recognised immediately:

- **Phlegmasia cerulea dolens**: massive iliofemoral thrombosis obstructing almost all venous outflow; the leg is grossly swollen, painful and cyanosed. Arterial inflow can then fail, producing **venous gangrene**. It is associated with cancer and carries a high mortality.
- **Phlegmasia alba dolens**: massive iliofemoral DVT with a swollen, pale ("milk leg") limb, classically postpartum; it can progress to the cerulea form.`,
        },
        {
          title: `Differential diagnosis of the swollen painful leg`,
          content: `| Condition | Distinguishing features |
| --- | --- |
| **Cellulitis** | Fever, spreading erythema with a defined edge, portal of entry, lymphangitis; DVT may coexist |
| **Ruptured Baker cyst** | Known knee arthritis, sudden pain behind the knee, crescent bruising at the ankle; ultrasound shows fluid |
| **Calf muscle tear or haematoma** | Sudden pain during exertion, bruising, history of anticoagulation |
| **Superficial thrombophlebitis** | Tender, palpable cord along a superficial vein |
| **Lymphoedema** | Chronic, non-pitting in later stages, involves the dorsum of the foot (Stemmer sign) |
| **Chronic venous insufficiency** | Bilateral, varicose veins, haemosiderin pigmentation, lipodermatosclerosis |
| **Systemic oedema** | Bilateral: heart failure, nephrotic syndrome, hypoalbuminaemia, calcium channel blockers |
| **Compartment syndrome** | After trauma or reperfusion, pain on passive stretch, tense compartment |
| **Pelvic mass compressing the iliac vein** | Unilateral swelling with abdominal or pelvic signs; mass may also cause DVT |`,
        },
        {
          title: `Pulmonary embolism`,
          content: `PE presents in four broad patterns:

1. **Sudden collapse or cardiac arrest**, often with pulseless electrical activity, typically when the patient first gets out of bed or strains at stool.
2. **Acute circulatory compromise**: dyspnoea, tachycardia, hypotension, raised jugular venous pressure, a loud pulmonary component of the second heart sound and a right ventricular heave.
3. **Pulmonary infarction**: pleuritic chest pain, haemoptysis, pleural rub, small pleural effusion.
4. **Isolated dyspnoea and tachypnoea**, or unexplained hypoxaemia, tachycardia, low-grade fever, new atrial fibrillation or "failure to progress" in a postoperative patient.

The commonest symptoms are dyspnoea, pleuritic chest pain and cough; the commonest signs are tachypnoea and tachycardia. Clinical signs of DVT are present in only a minority. In a postoperative patient, the differential includes atelectasis, pneumonia, aspiration, myocardial infarction, heart failure, sepsis, anastomotic leak, pneumothorax after central line insertion, and fat embolism after long bone fractures.`,
        },
        {
          title: `ESC risk classification of acute PE`,
          content: `Early mortality depends on haemodynamic status, right ventricular dysfunction and comorbidity. The 2019 ESC guideline stratifies patients as follows.

| ESC category | Haemodynamic instability | PESI class III–V or sPESI 1 or more | RV dysfunction on echo or CT | Raised troponin |
| --- | --- | --- | --- | --- |
| **High risk** | Yes | Not needed | Yes | Not needed |
| **Intermediate–high** | No | Yes | Yes | Yes (both present) |
| **Intermediate–low** | No | Yes | One or none present | One or none present |
| **Low risk** | No | No | Not needed (if assessed, negative) | Not needed (if assessed, negative) |

Haemodynamic instability means cardiac arrest, obstructive shock (systolic BP under 90 mmHg or vasopressors needed, with end-organ hypoperfusion) or persistent hypotension (systolic BP under 90 mmHg, or a drop of 40 mmHg or more, for over 15 minutes, not caused by arrhythmia, hypovolaemia or sepsis). "High-risk PE" replaces the older term "massive PE", and "intermediate-risk" corresponds broadly to "submassive PE".

The simplified **PESI (sPESI)** gives one point each for age over 80 years, cancer, chronic heart failure or chronic lung disease, heart rate 110/min or more, systolic BP under 100 mmHg, and arterial oxygen saturation under 90%. A score of zero identifies low-risk patients.`,
        },
      ],
    },
    {
      title: `Investigations and Diagnostic Algorithms`,
      content: `The correct order is: assess clinical probability, then choose tests according to that probability. A positive D-dimer means nothing on its own; a negative D-dimer is useful only when clinical probability is not high.`,
      subsections: [
        {
          title: `Wells score for DVT`,
          content: `| Clinical feature | Points |
| --- | --- |
| Active cancer (treatment within 6 months or palliative) | 1 |
| Paralysis, paresis or recent plaster immobilisation of the leg | 1 |
| Recently bedridden 3 days or more, or major surgery within 12 weeks | 1 |
| Localised tenderness along the deep venous system | 1 |
| Entire leg swollen | 1 |
| Calf swelling over 3 cm compared with the other leg | 1 |
| Pitting oedema confined to the symptomatic leg | 1 |
| Collateral superficial veins (non-varicose) | 1 |
| Previously documented DVT | 1 |
| Alternative diagnosis at least as likely as DVT | −2 |

In the two-level version, a score of 2 or more means **DVT likely** and 1 or less means **DVT unlikely**.

**Algorithm for suspected DVT**

1. Calculate the two-level Wells score.
2. If DVT is unlikely, measure D-dimer. A negative D-dimer excludes DVT; a positive one leads to proximal compression ultrasound.
3. If DVT is likely, perform proximal leg vein ultrasound (within 4 hours, or give interim anticoagulation if delayed).
4. If ultrasound is negative but D-dimer is positive in a "likely" patient, repeat ultrasound in about a week, or perform whole-leg ultrasound.`,
        },
        {
          title: `Wells score for PE`,
          content: `| Clinical feature | Points |
| --- | --- |
| Clinical signs and symptoms of DVT | 3 |
| PE is the most likely diagnosis | 3 |
| Heart rate over 100/min | 1.5 |
| Immobilisation 3 days or more, or surgery within 4 weeks | 1.5 |
| Previous DVT or PE | 1.5 |
| Haemoptysis | 1 |
| Active cancer | 1 |

A score over 4 means **PE likely** and 4 or less means **PE unlikely**. Note that almost every postoperative patient scores 1.5 for recent surgery, and the subjective item "PE is the most likely diagnosis" carries 3 points, so the score must be applied honestly.

In patients with low clinical probability in the emergency setting, the **PERC rule** (age under 50, heart rate under 100, saturation 95% or more, no haemoptysis, no oestrogen use, no previous VTE, no unilateral leg swelling, no surgery or trauma within 4 weeks) can exclude PE without a D-dimer. By definition it cannot be used in recent surgical patients.

**Algorithm for suspected PE without shock**

1. Assess clinical probability (Wells or revised Geneva).
2. If PE is unlikely, measure D-dimer; a negative result excludes PE, and a positive one leads to CTPA.
3. If PE is likely, proceed directly to CTPA (give parenteral anticoagulation while waiting unless bleeding risk forbids it).
4. A negative CTPA of good quality excludes PE in most patients; a positive CTPA confirms it.

**Suspected high-risk PE** (shock) is handled differently: bedside transthoracic echocardiography looking for RV dilatation is performed immediately. If the RV is not dilated, PE is not the cause of shock. If it is dilated and the patient is too unstable for CT, reperfusion treatment can be justified on echocardiographic grounds alone.`,
        },
        {
          title: `D-dimer: uses and pitfalls`,
          content: `D-dimer is a degradation product of cross-linked fibrin. High-sensitivity assays have a sensitivity of over 95% for acute VTE, so a negative result reliably excludes VTE in patients of low or intermediate (unlikely) pretest probability. Specificity is poor, because D-dimer is raised after surgery, trauma, in infection, cancer, pregnancy, old age, liver disease, sickle cell crisis, disseminated intravascular coagulation and aortic dissection.

Practical points for surgeons:

- In the first weeks after major surgery D-dimer is almost always raised, so it has little value in the postoperative patient; go straight to imaging when VTE is suspected.
- **Age-adjusted cut-off**: for patients over 50 years, the threshold of age × 10 µg/L (fibrinogen-equivalent units) increases specificity without losing safety (ADJUST-PE study).
- A D-dimer should never be requested in a patient with high clinical probability, because a negative result cannot exclude VTE in that group.
- Anticoagulation started before the test lowers D-dimer and can produce a false negative.
- **The YEARS algorithm** (van der Hulle and colleagues, Lancet 2017) is a validated alternative for suspected PE. It asks three questions: clinical signs of DVT, haemoptysis, and whether PE is the most likely diagnosis. With none of the three, PE is excluded if D-dimer is under 1,000 ng/mL; with one or more, the usual threshold of 500 ng/mL applies. It reduces the number of CTPAs without loss of safety.
- **Pregnancy-adapted YEARS** (the Artemis study, NEJM 2019) adds compression ultrasound for women with leg symptoms and allowed about a third of pregnant women with suspected PE to avoid CTPA.`,
        },
        {
          title: `Imaging for DVT`,
          content: `- **Compression ultrasonography (CUS)** is the first-line test. The key diagnostic sign is **non-compressibility** of the vein under gentle pressure with the probe; echogenic thrombus, distension and absent flow on Doppler support the diagnosis. Two-point proximal CUS (common femoral and popliteal veins) is quick; whole-leg ultrasound also examines calf veins and can be done in a single visit.
- **Contrast venography** is the historical reference standard but is invasive and now rarely used.
- **CT or MR venography** is used for iliac vein and IVC thrombosis, May–Thurner syndrome and pelvic tumours.

In the acute phase, thrombus is relatively hypoechoic and the vein is distended; chronic post-thrombotic changes appear as echogenic, retracted, wall-adherent material in a small vein. Distinguishing acute from chronic thrombus is important in a patient with previous DVT.`,
        },
        {
          title: `Imaging and supporting tests for PE`,
          content: `| Test | Typical finding in PE | Interpretation |
| --- | --- | --- |
| **CT pulmonary angiography (CTPA)** | Intraluminal filling defect in pulmonary arteries; RV/LV ratio 1.0 or more indicates RV dilatation | First-line imaging; also shows alternative diagnoses; needs contrast and radiation |
| **Ventilation–perfusion (V/Q) scan** | Perfusion defect with normal ventilation (mismatch) | Useful with normal CXR, renal impairment, contrast allergy and in pregnancy; a normal perfusion scan excludes PE |
| **Transthoracic echocardiography** | RV dilatation, McConnell sign, flattened septum, tricuspid regurgitation, thrombus in transit | Key bedside test in shock; not sensitive enough to exclude PE in stable patients |
| **ECG** | Sinus tachycardia (commonest), right bundle branch block, right axis deviation, T-wave inversion in V1–V4, S1Q3T3 | Non-specific; useful to exclude myocardial infarction |
| **Chest X-ray** | Usually normal or atelectasis, effusion; rarely Westermark sign, Hampton hump | Excludes other causes; normal CXR favours V/Q scan |
| **Arterial blood gas** | Hypoxaemia, hypocapnia, respiratory alkalosis | A normal PaO2 does not exclude PE |
| **Troponin and BNP or NT-proBNP** | Raised with RV strain | Prognostic, not diagnostic; used in ESC risk stratification |
| **Leg ultrasound** | Proximal DVT | In a patient with suspected PE, a proximal DVT justifies treatment without lung imaging |

**S1Q3T3** (deep S wave in lead I, Q wave and inverted T wave in lead III) is a classic examination answer but occurs in only a minority of patients with PE.`,
        },
      ],
    },
    {
      title: `Treatment of Deep Vein Thrombosis`,
      content: `The goals of treatment are to prevent extension of the thrombus, prevent PE, prevent recurrence, and reduce the late complications of post-thrombotic syndrome and CTEPH. Anticoagulants do not dissolve the clot; they stop it growing while the body's fibrinolytic system acts.

Treatment is conventionally described in three phases: the **initial phase** (first 5–21 days), the **long-term phase** (to 3 months) and the **extended phase** (beyond 3 months, without a planned stop date).`,
      subsections: [
        {
          title: `Choice of anticoagulant`,
          content: `| Regimen | Initial phase | Maintenance | Key points |
| --- | --- | --- | --- |
| **Rivaroxaban** | 15 mg orally twice daily for 21 days | 20 mg orally once daily | No parenteral lead-in; take with food |
| **Apixaban** | 10 mg orally twice daily for 7 days | 5 mg orally twice daily | No parenteral lead-in; least renal clearance among DOACs |
| **Dabigatran** | At least 5 days of parenteral anticoagulation | 150 mg orally twice daily | Reversal with idarucizumab |
| **Edoxaban** | At least 5 days of parenteral anticoagulation | 60 mg orally once daily (30 mg in selected patients) | |
| **LMWH then warfarin** | Enoxaparin 1 mg/kg SC 12-hourly (or 1.5 mg/kg once daily) overlapping with warfarin | Warfarin, target INR 2.5 (range 2.0–3.0) | Overlap for at least 5 days and until INR is 2.0 or more on two consecutive days |
| **UFH infusion then warfarin** | Bolus 80 units/kg IV, then 18 units/kg/hour, adjusted to aPTT ratio 1.5–2.5 | Warfarin as above | Preferred if thrombolysis or surgery may be needed, or severe renal impairment |

The CHEST 2016 and 2021 and ESC 2019 guidelines prefer a DOAC over warfarin for most patients with VTE who do not have cancer, because DOACs are as effective, cause less major (particularly intracranial) bleeding and need no INR monitoring. DOACs are avoided in pregnancy and breast-feeding, severe renal impairment (creatinine clearance under 15–30 mL/min depending on the drug), antiphospholipid syndrome, mechanical heart valves, and with interacting drugs such as rifampicin, carbamazepine, phenytoin and some HIV protease inhibitors. Rifampicin interaction is especially relevant in Nigeria because of the burden of tuberculosis.`,
        },
        {
          title: `Warfarin initiation and monitoring`,
          content: `Warfarin remains the most widely available oral anticoagulant in many Nigerian hospitals. Key principles:

- It must be started together with a parenteral anticoagulant, because protein C falls faster than factors II and X; unopposed warfarin causes a transient hypercoagulable state and, rarely, **warfarin-induced skin necrosis**, particularly in protein C deficiency.
- A typical loading regimen is 5–10 mg daily for the first days, adjusted by INR; smaller doses are used in the elderly, low body weight, liver disease, heart failure and with interacting drugs.
- Heparin is stopped only after at least 5 days of overlap and once the INR has been 2.0 or more for 24 hours.
- Many drugs and foods interact: antibiotics (metronidazole, co-trimoxazole, ciprofloxacin, erythromycin), azole antifungals and amiodarone potentiate warfarin; rifampicin, carbamazepine and green leafy vegetables rich in vitamin K reduce its effect. Alcohol, herbal remedies and changes in diet are frequent causes of unstable INR.
- Patients need a written anticoagulant record, a clear target INR and a named clinic.`,
        },
        {
          title: `Duration of anticoagulation`,
          content: `| Clinical situation | Recommended duration |
| --- | --- |
| VTE provoked by surgery or another major transient risk factor | 3 months |
| VTE provoked by a minor transient factor (e.g. oestrogen, long flight, minor injury) | At least 3 months; individualise |
| First unprovoked proximal DVT or PE, low or moderate bleeding risk | At least 3 months, then consider extended (indefinite) therapy with periodic review |
| Recurrent unprovoked VTE | Extended therapy |
| Cancer-associated VTE | At least 6 months, and continue while cancer is active or under treatment |
| Isolated distal DVT provoked by surgery | 3 months if treated; alternatively serial ultrasound for 2 weeks in selected low-risk patients |

Postoperative VTE has the lowest recurrence risk of all, about 1% per year after stopping, so 3 months is sufficient. After a first unprovoked event, recurrence is about 10% in the first year and about 30% at 5 years, which is why extended therapy is considered. Reduced-dose apixaban (2.5 mg twice daily) or rivaroxaban (10 mg daily) may be used for extended therapy after the first 6 months.`,
        },
        {
          title: `Thrombus removal and compression`,
          content: `- **Catheter-directed thrombolysis or pharmacomechanical thrombectomy** may be considered for acute iliofemoral DVT with severe symptoms in young, active patients with low bleeding risk. The ATTRACT trial (Vedantham and colleagues, NEJM 2017) found no reduction in post-thrombotic syndrome overall, more bleeding, but less severe post-thrombotic symptoms in some patients; routine use is therefore not recommended.
- **Phlegmasia cerulea dolens** is an emergency: elevate the limb, give therapeutic heparin, and proceed to catheter-directed thrombolysis or open venous thrombectomy (often with fasciotomy) to save the limb.
- **Compression stockings** relieve symptoms of swelling, but the SOX trial (Kahn and colleagues, Lancet 2014) showed that routine stockings do not prevent post-thrombotic syndrome. They are used for symptom control rather than prevention.
- **Early mobilisation** with anticoagulation is safe and does not increase the risk of PE; bed rest is not required.
- Most patients with uncomplicated DVT can be treated as outpatients.`,
        },
        {
          title: `Superficial and upper limb vein thrombosis`,
          content: `- **Superficial vein thrombosis** of the leg 5 cm or longer, or close to the saphenofemoral junction, is treated with fondaparinux 2.5 mg SC daily for 45 days (CALISTO trial) or prophylactic-dose LMWH; thrombus within 3 cm of the junction is treated as DVT. Ultrasound is advised because a proportion have concurrent DVT.
- **Upper extremity DVT** is usually associated with central venous catheters, pacemaker leads or cancer. It is treated with anticoagulation for at least 3 months; a functioning, needed catheter need not be removed. **Paget–Schroetter syndrome** (effort thrombosis of the subclavian vein in thoracic outlet syndrome) may need thrombolysis followed by first rib resection.
- **Infusion thrombophlebitis** from peripheral cannulae is managed by removal of the cannula, warm compresses and NSAIDs.`,
        },
      ],
    },
    {
      title: `Management of Acute Pulmonary Embolism`,
      content: `The management of PE is driven by the ESC risk class. The first step is always resuscitation and the decision whether the patient is haemodynamically unstable.`,
      subsections: [
        {
          title: `Immediate supportive care`,
          content: `1. Call for senior help; assess airway, breathing and circulation.
2. Give oxygen to keep saturation 90% or more; high-flow nasal oxygen is preferable to intubation where possible, because induction of anaesthesia and positive-pressure ventilation can precipitate RV collapse.
3. Obtain intravenous access and send baseline blood counts, coagulation screen, urea, electrolytes, creatinine, liver function, troponin and BNP.
4. Avoid aggressive fluid loading: the distended RV is harmed by large volumes; a cautious challenge of up to 500 mL may help only if central venous pressure is low.
5. Use **noradrenaline** for hypotension to restore coronary perfusion; dobutamine may be added in low output with normal blood pressure.
6. Start **unfractionated heparin** (80 units/kg IV bolus then infusion) immediately in suspected high-risk PE, because it can be stopped quickly if thrombolysis or surgery follows.`,
        },
        {
          title: `High-risk PE: reperfusion`,
          content: `**Systemic thrombolysis** is indicated in high-risk PE unless there is an absolute contraindication. The standard regimen is **alteplase 100 mg IV over 2 hours**; an accelerated regimen of 0.6 mg/kg over 15 minutes (maximum 50 mg) is an ESC-listed alternative and is the one usually chosen in peri-arrest situations. Streptokinase and urokinase are alternatives where alteplase is unavailable. Heparin infusion is usually paused during alteplase and restarted when the aPTT falls below about twice normal. The benefit is greatest within 48 hours of symptom onset but extends to about 14 days.

| Absolute contraindications | Relative contraindications |
| --- | --- |
| History of haemorrhagic stroke or stroke of unknown origin | Transient ischaemic attack within 6 months |
| Ischaemic stroke within 6 months | Oral anticoagulation |
| Central nervous system neoplasm | Pregnancy or first postpartum week |
| Major trauma, surgery or head injury within 3 weeks | Non-compressible puncture sites |
| Bleeding diathesis | Traumatic resuscitation |
| Active bleeding | Refractory hypertension (systolic over 180 mmHg) |
| | Advanced liver disease, infective endocarditis, active peptic ulcer |

In the surgical patient, recent major surgery is a contraindication to systemic thrombolysis, so alternatives must be considered:

- **Surgical pulmonary embolectomy** on cardiopulmonary bypass, for high-risk PE when thrombolysis is contraindicated or has failed, or with thrombus in transit through a patent foramen ovale.
- **Catheter-directed therapy**: mechanical fragmentation and aspiration, or low-dose catheter-directed thrombolysis, which uses much smaller doses of thrombolytic and may be acceptable after surgery.
- **Extracorporeal membrane oxygenation (ECMO)** as a bridge in refractory shock in centres that offer it.`,
        },
        {
          title: `Intermediate and low-risk PE`,
          content: `- **Intermediate–high risk**: anticoagulate with LMWH (or UFH if rescue reperfusion is likely) and monitor closely for 2–3 days in a high-dependency setting. The PEITHO trial (Meyer and colleagues, NEJM 2014) showed that routine full-dose tenecteplase reduced haemodynamic decompensation but increased major and intracranial haemorrhage, with no difference in overall mortality; thrombolysis is therefore reserved for patients who deteriorate (**rescue thrombolysis**).
- **Intermediate–low risk**: admit, anticoagulate with LMWH or a DOAC, and mobilise.
- **Low risk**: consider early discharge or outpatient treatment with a DOAC if the patient meets criteria such as the sPESI of zero or the Hestia criteria, has good social support and can return if symptoms worsen.

Long-term anticoagulation and its duration follow the same principles as for DVT. All PE patients should be reviewed at 3–6 months for persistent breathlessness or exercise limitation, which may indicate CTEPH.`,
        },
      ],
    },
    {
      title: `IVC Filters and Perioperative Anticoagulation`,
      content: `Two practical problems recur on surgical wards: what to do when a patient with acute VTE cannot be anticoagulated, and how to manage a patient on long-term anticoagulants who needs an operation.`,
      subsections: [
        {
          title: `Inferior vena cava filters`,
          content: `IVC filters are metallic devices inserted percutaneously, usually via the femoral or jugular vein, and placed in the infrarenal IVC to trap emboli. They do not treat the thrombus and do not prevent DVT; they increase the risk of subsequent DVT.

**Accepted indications**

- Acute proximal DVT or PE with an absolute contraindication to anticoagulation (for example active major bleeding, recent intracranial haemorrhage, or very recent neurosurgery).
- Acute VTE in a patient who must stop anticoagulation for urgent major surgery within weeks of the event.
- Recurrent PE despite well-documented therapeutic anticoagulation (after checking adherence and excluding HIT or cancer).

**Evidence**: the PREPIC study showed that permanent filters in addition to anticoagulation reduced PE at the cost of more recurrent DVT, with no survival benefit over 8 years. PREPIC2 (Mismetti and colleagues, JAMA 2015) showed that adding a retrievable filter to anticoagulation did not reduce recurrent PE at 3 months. Routine filters in patients who can be anticoagulated, and prophylactic filters in trauma or bariatric patients, are therefore not recommended.

**Complications** include insertion-site thrombosis, filter migration, tilt, strut fracture and penetration of the caval wall, IVC thrombosis and recurrent DVT. A **retrievable filter** should be removed as soon as anticoagulation can be started, and anticoagulation should be begun once the contraindication resolves.`,
        },
        {
          title: `Planning elective surgery on anticoagulants`,
          content: `Four questions guide the plan:

1. **What is the thrombotic risk if anticoagulation stops?** High risk includes VTE within 3 months, mechanical mitral valve, older-generation aortic valve, recent stroke, CHA2DS2-VASc of 7 or more, and severe thrombophilia.
2. **What is the bleeding risk of the procedure?** Minor dental, skin and cataract procedures can often proceed without interruption; major abdominal, cancer, neurosurgical, spinal and urological surgery are high bleeding risk.
3. **Does the anticoagulant need to be stopped, and for how long?**
4. **Is bridging needed?**

**Warfarin**: stop 5 days before surgery; check INR the day before (give oral vitamin K 1–2 mg if INR remains above 1.5); restart in the evening of surgery or the next day if haemostasis is secure. **Bridging** with therapeutic LMWH is reserved for high thrombotic risk patients (for example VTE within the last 3 months or a mechanical mitral valve). The BRIDGE trial (Douketis and colleagues, NEJM 2015) showed that in atrial fibrillation, bridging did not reduce arterial thromboembolism but doubled major bleeding. The last therapeutic LMWH dose is given 24 hours before surgery (half the daily dose), and full-dose LMWH resumes 48–72 hours after high-bleeding-risk surgery.

**DOACs**: no bridging is needed because of their rapid offset and onset. The PAUSE study supported standardised interruption: for apixaban, rivaroxaban and edoxaban, omit for 1 day before low-bleeding-risk and 2 days before high-bleeding-risk surgery. Dabigatran needs longer interruption when creatinine clearance is reduced. Resume about 24 hours after low-risk and 48–72 hours after high-risk surgery, using prophylactic doses in the interim if VTE risk is high.`,
        },
        {
          title: `Emergency reversal of anticoagulants`,
          content: `| Anticoagulant | Reversal agent | Notes |
| --- | --- | --- |
| **Warfarin** | Vitamin K 5–10 mg IV plus four-factor prothrombin complex concentrate (dosed by INR and weight); FFP if PCC unavailable | Vitamin K takes 6–12 hours; PCC acts within minutes; FFP needs large volumes |
| **Unfractionated heparin** | Protamine sulfate 1 mg per 100 units of heparin given in the preceding 2–3 hours (maximum 50 mg) | Given slowly IV; risk of hypotension and anaphylaxis |
| **LMWH** | Protamine (partial reversal, about 60% of anti-Xa activity) | 1 mg per 1 mg enoxaparin if given within 8 hours |
| **Dabigatran** | Idarucizumab 5 g IV | Dabigatran itself is also removable by haemodialysis |
| **Rivaroxaban, apixaban, edoxaban** | Andexanet alfa where licensed and available, otherwise four-factor PCC | Andexanet is expensive, and its availability has been restricted or withdrawn in some countries |
| **Fondaparinux** | No specific antidote | Recombinant factor VIIa has been used |

In Nigeria, PCC and specific antidotes are often unavailable, so fresh frozen plasma, vitamin K and time (with tranexamic acid and local haemostasis) are the usual tools. This is a strong argument for choosing short-acting, reversible agents (UFH) in patients likely to return to theatre.`,
        },
      ],
    },
    {
      title: `Complications of VTE and Its Treatment`,
      content: `Complications arise from the disease itself (recurrence, post-thrombotic syndrome, CTEPH, death) and from its treatment (bleeding, HIT, drug-specific adverse effects).`,
      subsections: [
        {
          title: `Bleeding on anticoagulants`,
          content: `Major bleeding occurs in about 1–3% of patients per year on anticoagulation, highest in the first 3 months, in the elderly, and with renal impairment, cancer, previous bleeding, anaemia, thrombocytopenia, alcohol misuse and concomitant antiplatelet or NSAID therapy.

Management of bleeding:

1. Stop the anticoagulant and assess severity (haemodynamic status, site, haemoglobin trend).
2. Resuscitate, apply local measures (pressure, surgical or endoscopic haemostasis) and transfuse as needed.
3. Check the time of the last dose, renal function, INR, aPTT and platelet count.
4. Reverse the drug if bleeding is major or life-threatening (see the reversal table); give tranexamic acid where appropriate.
5. Decide when and how to restart anticoagulation; most patients with major non-intracranial bleeding benefit from restarting within days to weeks once the source is controlled.`,
        },
        {
          title: `Heparin-induced thrombocytopenia`,
          content: `**HIT** is an immune-mediated reaction in which IgG antibodies form against complexes of heparin and platelet factor 4, activating platelets and causing a prothrombotic state. It typically causes a fall in platelet count of more than 50% from baseline, 5–10 days after starting heparin (sooner if heparin was given in the previous 100 days). Paradoxically it causes **thrombosis** (venous more than arterial), not bleeding. It is commoner with UFH than LMWH and after cardiac and orthopaedic surgery than in medical patients.

**The 4Ts score** estimates pretest probability.

| Category | 2 points | 1 point | 0 points |
| --- | --- | --- | --- |
| **Thrombocytopenia** | Fall over 50% and nadir 20 × 10⁹/L or more | Fall 30–50% or nadir 10–19 × 10⁹/L | Fall under 30% or nadir under 10 × 10⁹/L |
| **Timing of fall** | Clear onset days 5–10, or within 1 day with heparin in the past 30 days | Consistent with days 5–10 but unclear, or after day 10 | Fall within 4 days without recent heparin |
| **Thrombosis or sequelae** | New thrombosis, skin necrosis, systemic reaction after heparin bolus | Progressive or recurrent thrombosis, suspected thrombosis | None |
| **Other causes of thrombocytopenia** | None apparent | Possible | Definite |

A score of 0–3 means low probability, 4–5 intermediate and 6–8 high. With an intermediate or high score: **stop all heparin** (including flushes and heparin-coated catheters), start a non-heparin anticoagulant at therapeutic dose (argatroban, bivalirudin, fondaparinux or a DOAC such as rivaroxaban), send an anti-PF4 antibody assay, and perform leg ultrasound for silent DVT. Do not give platelet transfusions routinely, and do not start warfarin until the platelet count has recovered. Platelet counts should be monitored in patients on UFH after cardiac surgery and in others according to local policy.`,
        },
        {
          title: `Post-thrombotic syndrome`,
          content: `Post-thrombotic syndrome (PTS) develops in about a fifth to a half of patients within 2 years of proximal DVT, and is severe in a smaller proportion. It results from valvular destruction and residual obstruction, producing **venous hypertension**: chronic aching, heaviness, swelling, venous eczema, hyperpigmentation, lipodermatosclerosis and, in severe cases, venous ulceration. Risk factors include iliofemoral DVT, recurrent ipsilateral DVT, obesity and poor-quality anticoagulation in the first 3 months.

The **Villalta score** grades PTS using five symptoms and six signs. Prevention depends on prompt, adequate anticoagulation and prevention of recurrence. Management includes compression therapy, leg elevation, exercise, skin care, treatment of ulceration with multilayer compression, and in selected patients venous stenting of iliac obstruction.`,
        },
        {
          title: `Chronic thromboembolic pulmonary hypertension`,
          content: `CTEPH develops in a small percentage of PE survivors (estimates are generally in the low single figures) when emboli organise rather than resolve, causing fixed obstruction and pulmonary vascular remodelling. Patients present with progressive exertional dyspnoea months after the acute event. Screening is by echocardiography, and V/Q scanning is the preferred test to show unresolved perfusion defects; diagnosis requires right heart catheterisation. Treatment is lifelong anticoagulation plus **pulmonary endarterectomy** in suitable patients, with balloon pulmonary angioplasty and drugs such as riociguat for inoperable disease. A milder form, chronic thromboembolic pulmonary disease without pulmonary hypertension, is also recognised.`,
        },
        {
          title: `Prognosis and follow-up`,
          content: `The outlook after VTE depends on the presentation, the provoking factor and the comorbidity of the patient.

- **Early mortality of PE** rises steeply with risk class: it is low in low-risk PE treated promptly, and highest in high-risk PE, especially when cardiac arrest occurs. A substantial proportion of PE deaths happen before the diagnosis is made, which is why prevention matters more than treatment.
- **Recurrence** is lowest after VTE provoked by surgery, intermediate after VTE with minor or non-surgical transient factors, and highest after unprovoked VTE and with active cancer. Proximal DVT and PE recur more often than isolated distal DVT, and a recurrence usually takes the same form as the first event (a PE tends to recur as a PE).
- **Late morbidity** comes from the post-thrombotic syndrome after DVT and from persistent breathlessness, reduced exercise capacity and CTEPH after PE.

A structured review at 3 months should confirm the diagnosis and provocation, decide whether to stop or extend anticoagulation, look for PTS and post-PE breathlessness, and, after unprovoked VTE, complete a careful history, examination and basic investigations for occult cancer. Extensive CT screening for cancer after unprovoked VTE has not been shown to improve outcome and is not routinely recommended.`,
        },
        {
          title: `Drug-specific adverse effects`,
          content: `- **Heparins**: HIT, osteoporosis with long-term UFH, hyperkalaemia (aldosterone suppression), injection-site haematoma, accumulation of LMWH in renal failure.
- **Warfarin**: bleeding, skin necrosis, teratogenicity (warfarin embryopathy, mainly with exposure between 6 and 12 weeks of gestation), purple toe syndrome, many interactions.
- **DOACs**: bleeding (more gastrointestinal bleeding with some agents), dyspepsia with dabigatran, accumulation in renal impairment, interactions through P-glycoprotein and CYP3A4.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Pregnancy, childhood, old age, cancer, renal failure, obesity and sickle cell disease each alter the risk of VTE and the choice of drug.`,
      subsections: [
        {
          title: `Pregnancy and the puerperium`,
          content: `Pregnancy increases VTE risk about four- to fivefold, and the puerperium (especially after caesarean section) carries the highest risk. VTE is a leading direct cause of maternal death in high-income countries, and is likely under-recognised in Nigeria where obstetric haemorrhage, hypertensive disorders and sepsis dominate maternal mortality statistics.

- **Prevention** follows a formal antenatal and postnatal risk assessment such as the RCOG Green-top Guideline 37a; LMWH at weight-based doses is used, and extended postnatal prophylaxis (10 days or 6 weeks) is given to higher-risk women.
- **Diagnosis**: D-dimer rises through normal pregnancy and is of limited value. Compression ultrasound is first-line for suspected DVT; for suspected PE, leg ultrasound is performed first if leg symptoms are present, then CTPA or a perfusion scan. The radiation dose to the fetus from either test is well below the threshold for harm, and imaging must not be withheld.
- **Treatment**: therapeutic LMWH throughout pregnancy and for at least 6 weeks postpartum (total at least 3 months). Warfarin is teratogenic and is avoided in pregnancy but is safe in breast-feeding; DOACs are contraindicated in pregnancy and breast-feeding. Neuraxial anaesthesia timing must be planned with the anaesthetist; switching to UFH near term is sometimes used.
- **Left-sided iliofemoral DVT** is characteristic because of iliac vein compression and the gravid uterus.`,
        },
        {
          title: `Children and adolescents`,
          content: `VTE is rare in children, but its incidence in hospitalised children is rising. Over 90% of paediatric VTE is provoked, with central venous catheters the commonest single cause; other factors include congenital heart disease, cancer, nephrotic syndrome, sepsis, trauma, immobility and, in adolescents, the oestrogen-containing pill, obesity and orthopaedic surgery. Neonates have physiologically low levels of antithrombin and protein C.

Routine pharmacological prophylaxis is not given to most children; it is considered in adolescents with multiple risk factors (for example major orthopaedic or trauma surgery in a post-pubertal, immobile adolescent). Treatment uses weight-based LMWH or UFH with anti-Xa monitoring, warfarin, and increasingly DOACs such as rivaroxaban and dabigatran, which now have paediatric formulations and approvals in some countries. A paediatric haematologist should guide treatment.`,
        },
        {
          title: `Elderly patients`,
          content: `Age is a powerful and independent risk factor for VTE, but the elderly also bleed more, often have impaired renal function and take many interacting drugs. Practical rules:

- calculate creatinine clearance (Cockcroft–Gault) rather than relying on serum creatinine, because low muscle mass masks renal impairment;
- use the age-adjusted D-dimer cut-off;
- check for falls risk, but remember that falls alone rarely outweigh the benefit of anticoagulation after VTE;
- review antiplatelet and NSAID co-prescription;
- hip fracture patients are among the highest-risk groups and need prophylaxis from admission.`,
        },
        {
          title: `Cancer, renal impairment and obesity`,
          content: `- **Cancer**: cancer patients have a several-fold higher risk of VTE, recurrence and bleeding. For treatment, LMWH (dalteparin 200 units/kg daily for one month then 150 units/kg, from the CLOT trial) or a DOAC (edoxaban, rivaroxaban or apixaban) are recommended for at least 6 months. DOACs are used with caution in luminal gastrointestinal or genitourinary cancers because of bleeding. The **Khorana score** identifies ambulatory chemotherapy patients who may benefit from prophylaxis.
- **Renal impairment**: with creatinine clearance under 30 mL/min, LMWH doses are reduced (or anti-Xa levels monitored), fondaparinux and most DOACs are avoided, and UFH and warfarin are preferred.
- **Obesity**: fixed prophylactic doses may be inadequate in morbid obesity; weight-adjusted doses (for example enoxaparin 40 mg twice daily for BMI 40 or more) are commonly used. Treatment doses of LMWH are based on actual body weight.`,
        },
        {
          title: `Sickle cell disease and HIV infection`,
          content: `Nigeria has the largest population of people with sickle cell disease in the world. SCD is a hypercoagulable state, with chronic haemolysis, endothelial activation, raised tissue factor and reduced proteins C and S, and functional asplenia. Patients with SCD have a higher VTE risk than the general population, including PE that may be difficult to distinguish from acute chest syndrome, and are at increased risk after surgery and during pregnancy. They should be assessed for prophylaxis like other high-risk patients, kept well hydrated and mobilised early.

HIV infection, especially with advanced disease, opportunistic infections and some protease inhibitors, is also associated with increased VTE risk, and antiretroviral drugs interact with warfarin and DOACs.`,
        },
      ],
    },
    {
      title: `VTE Practice in Resource-Limited Settings`,
      content: `The principles of VTE care are universal, but their application in a Nigerian teaching or district hospital must take account of cost, availability of tests and drugs, and staffing. The good news is that the most effective interventions, risk assessment, early mobilisation and heparin prophylaxis, are cheap.`,
      subsections: [
        {
          title: `Prevention on a budget`,
          content: `- **Make risk assessment routine**: incorporate a simple Caprini or NICE-style form into the admission clerking sheet and the surgical safety checklist (sign-out), and reassess after surgery. Many units now include VTE prophylaxis in their WHO checklist adaptation.
- **Choose affordable agents**: subcutaneous UFH 5,000 units 8–12-hourly is effective and cheaper than LMWH in many settings, although it needs more injections. Generic enoxaparin has become more widely available.
- **Early mobilisation**: plan analgesia, remove catheters early, involve physiotherapists and relatives, and discourage prolonged bed rest after uncomplicated surgery.
- **Hydration**: avoid prolonged fasting and dehydration, especially in sickle cell disease and in hot climates.
- **Mechanical methods**: stockings are cheap but must be correctly sized; IPC devices are limited but should be used in theatre for long cases where available.
- **Audit**: regular audit of documented risk assessment and appropriate prophylaxis is one of the most effective drivers of improvement.`,
        },
        {
          title: `Diagnosis without CT`,
          content: `When CTPA is unavailable or the patient is too unstable to move:

1. Use clinical probability scores honestly; in the postoperative patient D-dimer is of little use.
2. Perform **compression ultrasound of the legs**; a proximal DVT in a patient with suspected PE justifies anticoagulation.
3. Perform **bedside echocardiography**: RV dilatation in a shocked patient with suspected PE justifies reperfusion therapy.
4. ECG, chest X-ray and arterial blood gas help exclude alternative diagnoses.
5. Where diagnostic doubt persists and the clinical probability is high, a period of empirical therapeutic anticoagulation (when bleeding risk allows) is safer than no treatment, while arranging definitive imaging.`,
        },
        {
          title: `Treatment on a budget`,
          content: `- Warfarin with LMWH or UFH overlap is the most affordable long-term option; DOACs are more convenient but more expensive, and patient affordability determines adherence.
- INR monitoring requires a reliable laboratory; point-of-care INR devices and dedicated anticoagulation clinics improve control.
- Patients must be educated about bleeding symptoms, interactions (including herbal remedies, which are widely used), and the danger of stopping treatment early.
- Streptokinase may be the only available thrombolytic in some centres; it is effective but antigenic and causes hypotension.
- Surgical embolectomy and catheter-based treatment are available in few centres, so early referral pathways should be agreed in advance.
- Every unexplained sudden postoperative death should prompt consideration of PE and, where possible, an autopsy; this is how units learn the true burden of the disease.`,
        },
      ],
    },
  ],

  keyPoints: [
    `VTE comprises DVT and PE, one disease with two manifestations, and is one of the commonest preventable causes of death in surgical inpatients`,
    `Surgery activates all three elements of Virchow triad: stasis, endothelial injury and hypercoagulability, with risk persisting for weeks after major surgery`,
    `Every surgical patient needs a documented thrombosis and bleeding risk assessment at admission and after surgery, using a tool such as the Caprini score`,
    `High-risk surgical patients need pharmacological prophylaxis (LMWH or low-dose UFH) combined with mechanical prophylaxis, and 28 days of LMWH after major abdominopelvic cancer surgery`,
    `Leave at least 12 hours after prophylactic LMWH and 24 hours after therapeutic LMWH before neuraxial puncture or epidural catheter removal`,
    `Diagnosis follows clinical probability: Wells score, then D-dimer only if VTE is unlikely, then imaging; D-dimer is of little value after recent surgery`,
    `Compression ultrasound (non-compressible vein) is first-line for DVT; CTPA is first-line for PE, with V/Q scanning as an alternative`,
    `PE is risk-stratified by the ESC scheme; systemic thrombolysis is indicated for high-risk (shocked) PE, and only as rescue in intermediate–high risk PE`,
    `DOACs are preferred for most non-pregnant VTE patients without cancer contraindications, severe renal failure or antiphospholipid syndrome; warfarin needs at least 5 days of heparin overlap and INR 2.0 or more for 24 hours`,
    `Postoperative VTE is treated for 3 months; unprovoked VTE for at least 3 months with consideration of extended therapy; cancer-associated VTE for at least 6 months`,
    `IVC filters are reserved for acute proximal VTE with an absolute contraindication to anticoagulation; they do not improve survival and increase later DVT`,
    `HIT causes thrombosis, not bleeding: stop all heparin and start a non-heparin anticoagulant when the 4Ts score is intermediate or high`,
    `In pregnancy LMWH is the anticoagulant of choice; warfarin is teratogenic and DOACs are contraindicated, but imaging for suspected PE must not be withheld`,
  ],

  examTips: [
    `When asked about prophylaxis, always state risk assessment first, then general measures, mechanical methods and pharmacological agents with drug, dose, route, timing and duration`,
    `Know both Wells scores and their cut-offs (DVT: 2 or more likely; PE: over 4 likely) and draw the diagnostic algorithm as a flow chart in long-answer questions`,
    `Examiners like the statement that D-dimer has a high negative predictive value but poor specificity, and is useless after recent surgery or in high-probability patients`,
    `Define high-risk PE by haemodynamic instability, and remember that recent major surgery is a contraindication to systemic thrombolysis, so mention embolectomy and catheter-directed therapy as alternatives`,
    `For IVC filters, give the narrow indications and cite PREPIC and PREPIC2 to show that filters do not improve survival`,
    `In the clinical examination of a swollen leg, always present a differential diagnosis (cellulitis, ruptured Baker cyst, lymphoedema) and avoid relying on Homans sign`,
    `Know the timing of heparin-induced thrombocytopenia (5–10 days) and that it causes thrombosis; the 4Ts score is a favourite Part II viva question`,
  ],

  clinicalPearls: [
    `Unexplained tachycardia, low-grade fever, new atrial fibrillation or falling saturation in a postoperative patient is PE until proven otherwise`,
    `A patient who collapses on first getting out of bed or straining at stool after surgery has had a PE until proven otherwise; think of it before blaming a "cardiac arrest"`,
    `In a shocked patient with suspected PE, a normal-sized right ventricle on bedside echo effectively rules PE out as the cause of shock`,
    `Prescribe UFH rather than LMWH when the patient may return to theatre, needs an epidural soon, or has a creatinine clearance under 30 mL/min, because UFH is short-acting and fully reversible with protamine`,
    `Before starting a DOAC, check the drug list for rifampicin, carbamazepine, phenytoin and protease inhibitors, which are common in our patients and reduce DOAC levels`,
    `A swollen, cyanosed, painful leg in a patient with advanced cancer is phlegmasia cerulea dolens, a limb- and life-threatening emergency, not simple DVT`,
    `Never start warfarin alone in acute VTE: the early fall in protein C makes the patient transiently more prothrombotic`,
    `Teach the patient and family to give LMWH injections before discharge; extended prophylaxis that is prescribed but not given protects no one`,
  ],

  commonMistakes: [
    `Withholding pharmacological prophylaxis indefinitely because of minor wound oozing, instead of reassessing bleeding risk daily and using mechanical prophylaxis in the meantime`,
    `Requesting a D-dimer in a postoperative patient or in a patient with high clinical probability, then being falsely reassured or misled by the result`,
    `Delaying anticoagulation while waiting for imaging in a patient with high clinical probability and low bleeding risk`,
    `Stopping heparin as soon as the INR first reaches 2.0, before at least 5 days of overlap and two consecutive therapeutic INR values`,
    `Inserting an IVC filter in a patient who can be anticoagulated, or failing to retrieve a temporary filter and to start anticoagulation once the contraindication resolves`,
    `Giving prophylactic LMWH within 12 hours of a planned spinal or epidural block, or removing an epidural catheter shortly after a dose`,
    `Ignoring a falling platelet count on heparin, or treating suspected HIT by switching from UFH to LMWH, which cross-reacts`,
    `Applying graduated compression stockings to a patient with peripheral arterial disease, or using wrongly sized stockings that roll down and act as tourniquets`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Gould MK, Garcia DA, Wren SM, et al. Prevention of VTE in nonorthopedic surgical patients: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines. Chest. 2012;141(2 Suppl):e227S–e277S.`,
    `Kearon C, Akl EA, Ornelas J, et al. Antithrombotic therapy for VTE disease: CHEST guideline and expert panel report. Chest. 2016;149(2):315–352.`,
    `Stevens SM, Woller SC, Baumann Kreuziger L, et al. Executive summary: antithrombotic therapy for VTE disease: second update of the CHEST guideline and expert panel report. Chest. 2021;160(6):2247–2259.`,
    `Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society. Eur Heart J. 2020;41(4):543–603.`,
    `National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (updated 2019).`,
    `National Institute for Health and Care Excellence. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158). London: NICE; 2020.`,
    `Wells PS, Anderson DR, Rodger M, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227–1235.`,
    `Caprini JA. Thrombosis risk assessment as a guide to quality patient care. Dis Mon. 2005;51(2–3):70–78.`,
    `Cohen AT, Tapson VF, Bergmann JF, et al. Venous thromboembolism risk and prophylaxis in the acute hospital care setting (ENDORSE study): a multinational cross-sectional study. Lancet. 2008;371(9610):387–394.`,
    `Meyer G, Vicaut E, Danays T, et al. Fibrinolysis for patients with intermediate-risk pulmonary embolism. N Engl J Med. 2014;370(15):1402–1411.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation. N Engl J Med. 2015;373(9):823–833.`,
    `Mismetti P, Laporte S, Pellerin O, et al. Effect of a retrievable inferior vena cava filter plus anticoagulation vs anticoagulation alone on risk of recurrent pulmonary embolism: a randomized clinical trial. JAMA. 2015;313(16):1627–1635.`,
    `Vedantham S, Goldhaber SZ, Julian JA, et al. Pharmacomechanical catheter-directed thrombolysis for deep-vein thrombosis. N Engl J Med. 2017;377(23):2240–2252.`,
    `Royal College of Obstetricians and Gynaecologists. Reducing the risk of venous thromboembolism during pregnancy and the puerperium. Green-top Guideline No. 37a. London: RCOG; 2015.`,
    `Kahn SR, Shapiro S, Wells PS, et al. Compression stockings to prevent post-thrombotic syndrome: a randomised placebo-controlled trial. Lancet. 2014;383(9920):880–888.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant. JAMA Intern Med. 2019;179(11):1469–1478.`,
    `van der Hulle T, Cheung WY, Kooij S, et al. Simplified diagnostic management of suspected pulmonary embolism (the YEARS study): a prospective, multicentre, cohort study. Lancet. 2017;390(10091):289–297.`,
    `Pengo V, Denas G, Zoppellaro G, et al. Rivaroxaban vs warfarin in high-risk patients with antiphospholipid syndrome. Blood. 2018;132(13):1365–1371.`,
    `Horlocker TT, Vandermeulen E, Kopp SL, et al. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fourth edition). Reg Anesth Pain Med. 2018;43(3):263–309.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old woman is booked for an elective open right hemicolectomy for caecal adenocarcinoma. She has a BMI of 31 and no other medical history. Using the Caprini approach, which prophylaxis plan is most appropriate?`,
      options: [
        `Early ambulation alone, because she is under 60 years of age`,
        `LMWH plus intermittent pneumatic compression, with LMWH continued for 28 days after surgery`,
        `Graduated compression stockings alone until discharge`,
        `Aspirin 75 mg orally daily for 6 weeks`,
        `Therapeutic-dose LMWH from admission until the first clinic visit`,
      ],
      correctAnswer: 1,
      explanation: `She scores for age 41–60, BMI over 25, major surgery over 45 minutes and malignancy, giving a Caprini score of 5 or more (high risk). High-risk patients need pharmacological plus mechanical prophylaxis, and extended LMWH for 28 days after abdominopelvic cancer surgery more than halves venographic DVT. Ambulation or stockings alone are inadequate at this risk level. Aspirin is not adequate alone for high-risk general surgery, and therapeutic doses are for treatment, not prophylaxis, and would increase bleeding.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old man is to have an elective laparotomy under combined general and epidural anaesthesia. He received enoxaparin 40 mg subcutaneously at 20:00 the night before surgery. What is the earliest time the epidural catheter can be safely inserted?`,
      options: [
        `02:00 on the day of surgery`,
        `04:00 on the day of surgery`,
        `06:00 on the day of surgery`,
        `08:00 on the day of surgery`,
        `20:00 on the day of surgery`,
      ],
      correctAnswer: 3,
      explanation: `ASRA guidance requires at least 12 hours between a prophylactic dose of LMWH and neuraxial puncture, so 08:00 is the earliest safe time. Earlier insertion (02:00, 04:00 or 06:00) risks spinal epidural haematoma and paraplegia, because anti-Xa activity remains significant. The 24-hour interval (20:00) applies after a therapeutic dose, such as enoxaparin 1 mg/kg twice daily or 1.5 mg/kg once daily, and would unnecessarily delay surgery for a prophylactic regimen.`,
    },
    {
      id: 'q3',
      question: `A 34-year-old woman presents to the emergency room with a 2-day history of left calf pain after a 10-hour bus journey. The calf is mildly tender but not swollen; she has no other risk factors and a muscle strain is considered at least as likely. Her two-level Wells DVT score is −1. What is the most appropriate next step?`,
      options: [
        `Measure D-dimer and discharge without imaging if it is negative`,
        `Request proximal compression ultrasound immediately`,
        `Start therapeutic LMWH and request ultrasound within a week`,
        `Request contrast venography`,
        `Start rivaroxaban 15 mg twice daily for 21 days`,
      ],
      correctAnswer: 0,
      explanation: `With a Wells score of 1 or less, DVT is unlikely, and a negative high-sensitivity D-dimer safely excludes DVT without imaging. Going straight to ultrasound is appropriate for the "likely" group but wastes resources here. Empirical anticoagulation is not justified before testing a low-probability patient. Venography is invasive and no longer first-line. Starting rivaroxaban treats a diagnosis that has not been made and exposes her to bleeding risk without evidence of thrombosis.`,
    },
    {
      id: 'q4',
      question: `On the fourth day after an emergency laparotomy for perforated typhoid enteritis, a 30-year-old man develops sudden breathlessness and tachycardia. His blood pressure is 124/76 mmHg and oxygen saturation 91% on air. The Wells PE score is 6. What is the most appropriate diagnostic plan?`,
      options: [
        `D-dimer, then CTPA only if D-dimer is raised`,
        `Chest X-ray, and treat as pneumonia if consolidation is seen`,
        `ECG, and diagnose PE if S1Q3T3 pattern is present`,
        `Arterial blood gas, and exclude PE if PaO2 is normal`,
        `Start parenteral anticoagulation if bleeding risk allows and request CTPA`,
      ],
      correctAnswer: 4,
      explanation: `A Wells score over 4 makes PE likely, so the patient should go directly to CTPA, with parenteral anticoagulation (often UFH after recent surgery) while waiting if bleeding risk allows. D-dimer is almost always raised after surgery and should not be used in high-probability patients. Chest X-ray findings do not confirm or exclude PE. S1Q3T3 is insensitive and non-specific. A normal PaO2 does not exclude PE, so none of these tests can replace definitive imaging.`,
    },
    {
      id: 'q5',
      question: `A 66-year-old man collapses on the sixth day after an anterior resection. He is conscious, pale and sweaty; blood pressure is 78/50 mmHg despite 500 mL of crystalloid, and the jugular venous pressure is raised. Bedside echocardiography shows a grossly dilated right ventricle. What is the most appropriate definitive treatment?`,
      options: [
        `Systemic alteplase 100 mg IV over 2 hours`,
        `Further fluid boluses of 2 litres and observation`,
        `Surgical pulmonary embolectomy or catheter-directed therapy`,
        `Subcutaneous enoxaparin 1.5 mg/kg once daily`,
        `Insertion of an IVC filter alone`,
      ],
      correctAnswer: 2,
      explanation: `This is high-risk PE with shock, which needs reperfusion. Major surgery within 3 weeks is an absolute contraindication to full-dose systemic thrombolysis, so surgical embolectomy or catheter-directed (mechanical or low-dose lytic) therapy is preferred, with UFH and noradrenaline. Large fluid boluses worsen RV dilatation and failure. Subcutaneous LMWH alone is inadequate for shock and is not easily reversible before intervention. An IVC filter prevents further emboli but does nothing for the clot already obstructing the pulmonary arteries.`,
    },
    {
      id: 'q6',
      question: `A 50-year-old woman with a confirmed popliteal DVT 3 weeks after a total abdominal hysterectomy is to start warfarin with enoxaparin cover. Which statement about stopping the enoxaparin is correct?`,
      options: [
        `Continue enoxaparin for at least 5 days and until the INR has been 2.0 or more for 24 hours`,
        `Stop enoxaparin when the INR first reaches 1.5`,
        `Stop enoxaparin after 48 hours because warfarin acts within 2 days`,
        `Continue enoxaparin until the INR reaches 4.0`,
        `Stop enoxaparin once the D-dimer becomes normal`,
      ],
      correctAnswer: 0,
      explanation: `Warfarin's antithrombotic effect depends on depletion of prothrombin and factor X, which takes several days, whereas protein C falls quickly. Overlap for at least 5 days with INR 2.0 or more on two consecutive measurements prevents early recurrence and warfarin skin necrosis. An INR of 1.5, or 48 hours of overlap, reflects mainly factor VII depletion and is not adequately anticoagulant. An INR of 4.0 is above the target range. D-dimer normalisation is not a guide to stopping heparin.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old man with pulmonary tuberculosis on rifampicin-containing therapy develops a proximal DVT. His renal function is normal. Which anticoagulant strategy is most appropriate?`,
      options: [
        `Rivaroxaban 15 mg twice daily for 21 days then 20 mg daily`,
        `Apixaban 10 mg twice daily for 7 days then 5 mg twice daily`,
        `Dabigatran 150 mg twice daily after 5 days of LMWH`,
        `Edoxaban 60 mg daily after 5 days of LMWH`,
        `Therapeutic LMWH, with warfarin dosed to INR and monitored closely, or continued LMWH`,
      ],
      correctAnswer: 4,
      explanation: `Rifampicin is a potent inducer of CYP3A4 and P-glycoprotein and markedly lowers plasma levels of all DOACs (rivaroxaban, apixaban, dabigatran and edoxaban), risking treatment failure; their co-administration is not recommended. Warfarin is also induced, so it needs much higher doses and close INR monitoring, but its effect can be measured and adjusted. Continued LMWH is an alternative unaffected by the interaction. Each DOAC option, although the correct regimen in other circumstances, is inappropriate here.`,
    },
    {
      id: 'q8',
      question: `A 63-year-old man has been on unfractionated heparin for 7 days after aortic surgery. His platelet count has fallen from 280 to 95 × 10⁹/L and he has developed a new swollen left leg. No other cause is evident. What is the most appropriate immediate management?`,
      options: [
        `Switch from unfractionated heparin to enoxaparin`,
        `Stop all heparin and start argatroban or another non-heparin anticoagulant`,
        `Transfuse platelets and continue heparin`,
        `Stop heparin and start warfarin immediately`,
        `Stop heparin and insert an IVC filter without anticoagulation`,
      ],
      correctAnswer: 1,
      explanation: `A fall over 50% at day 7 with new thrombosis and no other cause gives a high 4Ts score, so HIT must be treated before antibody results return. All heparin is stopped and a non-heparin anticoagulant (argatroban, bivalirudin, fondaparinux or a DOAC) is started. LMWH cross-reacts with HIT antibodies. Platelet transfusion may fuel thrombosis. Warfarin alone in acute HIT can cause venous limb gangrene. A filter without anticoagulation leaves the prothrombotic state untreated.`,
    },
    {
      id: 'q9',
      question: `A 29-year-old woman, 30 weeks pregnant, presents with pleuritic chest pain and breathlessness. She has no leg symptoms; chest X-ray is normal. Which is the most appropriate approach?`,
      options: [
        `Rely on D-dimer and avoid imaging if it is raised, because it is always raised in pregnancy`,
        `Avoid all radiological imaging and treat empirically with warfarin`,
        `Start rivaroxaban and arrange imaging after delivery`,
        `Start therapeutic LMWH and arrange a perfusion lung scan or CTPA`,
        `Reassure her because PE is rare in pregnancy`,
      ],
      correctAnswer: 3,
      explanation: `Pregnancy raises VTE risk several-fold, and suspected PE must be investigated. With no leg symptoms and a normal chest X-ray, a perfusion (V/Q) scan or CTPA is appropriate; the fetal radiation dose is far below harmful thresholds. Therapeutic LMWH should be given while awaiting imaging. D-dimer rises in normal pregnancy and cannot replace imaging. Warfarin is teratogenic, rivaroxaban is contraindicated in pregnancy, and reassurance ignores a leading cause of maternal death.`,
    },
    {
      id: 'q10',
      question: `A 47-year-old woman develops a proximal DVT 10 days after a lumbar spine decompression. Three days after starting therapeutic LMWH she develops a large wound haematoma requiring evacuation and a neurosurgeon advises no anticoagulation for at least 2 weeks. What is the most appropriate management of her DVT?`,
      options: [
        `Continue therapeutic LMWH because DVT outweighs bleeding`,
        `Switch to prophylactic-dose LMWH and repeat ultrasound in a week`,
        `Insert a retrievable IVC filter and start anticoagulation when safe, then retrieve the filter`,
        `Insert a permanent IVC filter and avoid anticoagulation lifelong`,
        `Graduated compression stockings and observation alone`,
      ],
      correctAnswer: 2,
      explanation: `Acute proximal DVT with an absolute contraindication to anticoagulation is the main accepted indication for an IVC filter. A retrievable filter should be used, anticoagulation started once bleeding risk allows, and the filter removed. Continuing full anticoagulation risks catastrophic epidural bleeding. Prophylactic LMWH still carries bleeding risk and is inadequate treatment. Permanent filters without anticoagulation increase later DVT and caval thrombosis. Stockings alone do not prevent embolisation from a fresh proximal clot.`,
    },
    {
      id: 'q11',
      question: `A 72-year-old man on warfarin for atrial fibrillation (CHA2DS2-VASc score 3, no previous stroke) needs an elective anterior resection. His INR is stable at 2.5. What is the most appropriate perioperative plan?`,
      options: [
        `Continue warfarin throughout and operate at INR 2.5`,
        `Stop warfarin 5 days before and bridge with therapeutic LMWH`,
        `Stop warfarin 5 days before without bridging, check INR the day before, and restart after surgery when haemostasis is secure`,
        `Stop warfarin 1 day before surgery and give FFP in theatre`,
        `Stop warfarin permanently because of the cancer`,
      ],
      correctAnswer: 2,
      explanation: `Major bowel surgery is high bleeding risk, so warfarin must be stopped about 5 days before, with an INR check the day before. In atrial fibrillation without very high thrombotic risk, the BRIDGE trial showed bridging did not reduce thromboembolism but doubled major bleeding, so bridging is not recommended. Operating at INR 2.5 is unsafe. Stopping only one day before and relying on FFP is unplanned and wasteful. Cancer is not a reason to stop anticoagulation permanently.`,
    },
    {
      id: 'q12',
      question: `A 25-year-old man develops a proximal DVT 2 weeks after open reduction and internal fixation of a tibial fracture. He has no other risk factors and the fracture is healing well. What is the recommended duration of anticoagulation?`,
      options: [
        `3 months`,
        `6 weeks`,
        `6 months`,
        `12 months`,
        `Indefinitely`,
      ],
      correctAnswer: 0,
      explanation: `VTE provoked by surgery or a major transient risk factor has a low recurrence risk (about 1% per year) once anticoagulation stops, so 3 months is recommended by CHEST, ESC and NICE guidance. Six weeks has been associated with higher recurrence than 3 months in trials of shorter courses. Six to twelve months adds bleeding risk without meaningful benefit in provoked VTE. Indefinite therapy is considered for unprovoked or recurrent VTE or persistent risk such as active cancer.`,
    },
    {
      id: 'q13',
      question: `A 68-year-old woman with metastatic gastric cancer presents with a massively swollen, painful, blue left leg. Pedal pulses are weak and the toes are cold. Which is the most likely diagnosis?`,
      options: [
        `Acute arterial embolism`,
        `Cellulitis with lymphangitis`,
        `Ruptured Baker cyst`,
        `Phlegmasia alba dolens`,
        `Phlegmasia cerulea dolens`,
      ],
      correctAnswer: 4,
      explanation: `Phlegmasia cerulea dolens is massive iliofemoral thrombosis that blocks almost all venous outflow; the leg is grossly swollen, painful and cyanosed, and arterial inflow may fail, causing venous gangrene. It is strongly associated with malignancy. Phlegmasia alba dolens produces a pale, swollen leg without cyanosis. Acute arterial embolism causes a pale, cold, pulseless leg without massive swelling. Cellulitis causes erythema and fever, and a ruptured Baker cyst causes calf pain without cyanosis.`,
    },
    {
      id: 'q14',
      question: `A 55-year-old man is found to have an intermediate–high risk PE (normal blood pressure, RV dilatation on CTPA and raised troponin) on the second day after admission for pneumonia. He has no bleeding risk factors. What is the most appropriate initial management?`,
      options: [
        `Immediate full-dose systemic thrombolysis`,
        `Anticoagulation with close monitoring, reserving rescue thrombolysis for haemodynamic deterioration`,
        `Insertion of an IVC filter`,
        `Outpatient treatment with apixaban`,
        `Surgical embolectomy`,
      ],
      correctAnswer: 1,
      explanation: `In PEITHO, routine tenecteplase in intermediate–high risk PE reduced haemodynamic decompensation but increased major and intracranial bleeding without reducing mortality. Guidelines therefore recommend anticoagulation with close monitoring and rescue reperfusion if the patient deteriorates. An IVC filter is not indicated because anticoagulation is possible. Outpatient treatment is for low-risk patients only. Surgical embolectomy is for high-risk PE when thrombolysis is contraindicated or has failed.`,
    },
    {
      id: 'q15',
      question: `A 77-year-old woman attends clinic 2 weeks after a hip hemiarthroplasty. She has mild leg ache, and the house officer has requested a D-dimer, which is raised. Which statement best explains how this result should be interpreted?`,
      options: [
        `A raised D-dimer confirms DVT and treatment should start`,
        `A raised D-dimer is specific for VTE in patients over 75 years`,
        `D-dimer is only raised in VTE and disseminated intravascular coagulation`,
        `D-dimer is usually raised after recent surgery and cannot diagnose VTE; clinical probability and ultrasound should guide management`,
        `The test should be repeated daily until it falls`,
      ],
      correctAnswer: 3,
      explanation: `D-dimer has high sensitivity but poor specificity. It is raised after surgery, trauma, infection, cancer and in the elderly, so a positive result in a recent postoperative patient carries almost no diagnostic weight. Management should be based on clinical probability and compression ultrasound. A raised D-dimer never confirms DVT, is less specific (not more) in older patients, and occurs in many conditions besides VTE and DIC. Serial D-dimers have no role in diagnosing postoperative DVT.`,
    },
    {
      id: 'q16',
      question: `A 36-year-old woman with a third episode of unprovoked DVT has had a stillbirth and two first-trimester miscarriages. Lupus anticoagulant, anticardiolipin and anti-beta2-glycoprotein I antibodies are persistently positive. Which is the most appropriate long-term anticoagulant?`,
      options: [
        `Rivaroxaban 20 mg daily`,
        `Apixaban 5 mg twice daily`,
        `Aspirin 75 mg daily`,
        `Warfarin with a target INR of 2.5`,
        `Fondaparinux 2.5 mg daily`,
      ],
      correctAnswer: 3,
      explanation: `Triple-positive antiphospholipid syndrome carries a high thrombotic risk. Trials such as TRAPS showed more thrombotic events with rivaroxaban than with warfarin in this group, so warfarin (target INR 2.5) is preferred and DOACs are avoided. Apixaban shares the concern. Aspirin alone is inadequate secondary prevention after recurrent venous thrombosis. Fondaparinux 2.5 mg is a prophylactic dose and is not appropriate long-term treatment of recurrent VTE.`,
    },
    {
      id: 'q17',
      question: `A 26-year-old woman with sickle cell anaemia (HbSS) is admitted for open cholecystectomy. Which statement about VTE prevention is most accurate?`,
      options: [
        `Sickle cell disease protects against VTE because of the low haematocrit`,
        `She should have a formal VTE risk assessment; SCD is a hypercoagulable state, and hydration, early mobilisation and pharmacological prophylaxis are indicated if risk is moderate or high`,
        `Pharmacological prophylaxis is contraindicated because of the risk of haemolysis`,
        `Compression stockings are sufficient for all patients with SCD`,
        `Prophylaxis is unnecessary if she receives a preoperative transfusion`,
      ],
      correctAnswer: 1,
      explanation: `SCD is a hypercoagulable state with endothelial activation, raised tissue factor and reduced natural anticoagulants, and VTE risk is increased, especially after surgery. She should be risk-assessed like any surgical patient, kept well hydrated and mobilised early, and given heparin prophylaxis when indicated. Anaemia does not protect against VTE. Heparins do not cause haemolysis. Stockings alone are inadequate for moderate or high risk, and transfusion does not remove surgical VTE risk.`,
    },
    {
      id: 'q18',
      question: `A 60-year-old man presents with a tender, red cord along the great saphenous vein in the mid-thigh. Ultrasound shows a 9 cm thrombus ending 10 cm below the saphenofemoral junction, with no deep vein thrombus. What is the most appropriate management?`,
      options: [
        `Fondaparinux 2.5 mg SC daily for 45 days`,
        `Therapeutic anticoagulation for 3 months as for DVT`,
        `Oral antibiotics for 10 days`,
        `Immediate high saphenous ligation`,
        `Insertion of an IVC filter`,
      ],
      correctAnswer: 0,
      explanation: `Superficial vein thrombosis of 5 cm or more, more than 3 cm from the junction, is treated with prophylactic-dose fondaparinux (2.5 mg daily for 45 days, CALISTO) or prophylactic LMWH, which reduces extension to DVT and PE. Full therapeutic anticoagulation is for thrombus within 3 cm of the junction or concurrent DVT. Thrombophlebitis is inflammatory, not infective, so antibiotics are not indicated. Ligation is not first-line, and filters have no role.`,
    },
    {
      id: 'q19',
      question: `A 50-year-old woman on apixaban 5 mg twice daily for a DVT 9 months ago is scheduled for an elective laparoscopic cholecystectomy (low to moderate bleeding risk). Her creatinine clearance is 80 mL/min. Which plan is most appropriate?`,
      options: [
        `Stop apixaban 5 days before and bridge with therapeutic enoxaparin`,
        `Continue apixaban without interruption`,
        `Omit apixaban for 1 day before surgery (last dose 2 days before), no bridging, and resume about 24 hours after surgery if haemostasis is secure`,
        `Stop apixaban 2 weeks before and insert an IVC filter`,
        `Switch to warfarin a month before surgery`,
      ],
      correctAnswer: 2,
      explanation: `DOACs have predictable offset and onset, so bridging is unnecessary and increases bleeding. For low or moderate bleeding-risk procedures with normal renal function, PAUSE-style management omits apixaban for 1 day before surgery and resumes about 24 hours after. Continuing apixaban throughout is unsafe for an abdominal operation. Two weeks off with a filter is excessive for a DVT 9 months ago, and switching to warfarin adds complexity and bleeding risk without benefit.`,
    },
    {
      id: 'q20',
      question: `A 42-year-old man is admitted for elective clipping of an intracranial aneurysm. Which VTE prophylaxis plan is most appropriate in the immediate postoperative period?`,
      options: [
        `Therapeutic-dose LMWH starting 6 hours after surgery`,
        `Prophylactic LMWH starting 12 hours before surgery`,
        `No prophylaxis until discharge because of bleeding risk`,
        `Aspirin from the day of surgery`,
        `Intermittent pneumatic compression, adding pharmacological prophylaxis after 24–48 hours if the postoperative scan shows no haemorrhage`,
      ],
      correctAnswer: 4,
      explanation: `Neurosurgical patients have high VTE risk but small intracranial bleeds are catastrophic. Guidelines recommend mechanical prophylaxis (preferably IPC) initially, adding LMWH or UFH after about 24–48 hours once imaging excludes postoperative haemorrhage. Therapeutic doses and preoperative LMWH unnecessarily raise bleeding risk. Withholding all prophylaxis until discharge leaves a high-risk patient unprotected. Aspirin is not an adequate or standard neurosurgical VTE prophylaxis and carries its own bleeding risk.`,
    },
    {
      id: 'q21',
      question: `A 68-year-old man had an extensive iliofemoral DVT 18 months ago. He now complains of a heavy, aching leg that worsens through the day, with ankle oedema, hyperpigmentation and lipodermatosclerosis. What is the most likely diagnosis?`,
      options: [
        `Recurrent acute DVT`,
        `Lymphoedema praecox`,
        `Chronic thromboembolic pulmonary hypertension`,
        `Peripheral arterial disease`,
        `Post-thrombotic syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Post-thrombotic syndrome follows valvular damage and residual obstruction after DVT, especially iliofemoral, causing venous hypertension with heaviness worsening through the day, oedema, pigmentation, lipodermatosclerosis and ulceration. Recurrent DVT is acute, not a gradual 18-month picture. Lymphoedema praecox starts in youth and causes non-pitting swelling without pigmentation. CTEPH is a pulmonary complication causing exertional dyspnoea. Arterial disease causes claudication and is worse with exercise, not with standing.`,
    },
    {
      id: 'q22',
      question: `A 59-year-old woman is anticoagulated with an unfractionated heparin infusion at 1,200 units/hour for PE. She is found to have a perforated duodenal ulcer and requires emergency laparotomy. The infusion is stopped. Which agent and dose best reverse the residual heparin?`,
      options: [
        `Vitamin K 10 mg IV`,
        `Fresh frozen plasma 15 mL/kg`,
        `Protamine sulfate about 1 mg per 100 units of heparin given in the previous 2–3 hours, by slow IV injection`,
        `Idarucizumab 5 g IV`,
        `Tranexamic acid alone`,
      ],
      correctAnswer: 2,
      explanation: `Protamine neutralises UFH, 1 mg per 100 units, calculated on heparin given in the preceding 2–3 hours because of its short half-life; it is given slowly to avoid hypotension, to a maximum of 50 mg. Vitamin K reverses warfarin, not heparin. FFP does not reverse heparin and contains antithrombin, which may enhance its effect. Idarucizumab is specific for dabigatran. Tranexamic acid inhibits fibrinolysis but does not neutralise heparin.`,
    },
    {
      id: 'q23',
      question: `A 56-year-old man in a district hospital without CT develops sudden dyspnoea and hypotension (systolic 82 mmHg) 5 weeks after a closed femoral shaft fracture treated in skeletal traction. Echocardiography shows RV dilatation and a D-shaped septum. He has had no operation, head injury or bleeding. What is the most appropriate management?`,
      options: [
        `Withhold treatment until CTPA can be done at a referral centre`,
        `Give subcutaneous UFH 5,000 units 8-hourly`,
        `Insert an IVC filter immediately`,
        `Give systemic thrombolysis (alteplase, or streptokinase if unavailable) with supportive care and heparin`,
        `Give large-volume fluid resuscitation and observe`,
      ],
      correctAnswer: 3,
      explanation: `In a shocked patient with suspected PE who cannot have CT, echocardiographic RV dysfunction justifies reperfusion. With no contraindication, systemic thrombolysis is indicated; streptokinase is an acceptable alternative where alteplase is unavailable. Delaying for transfer risks death. Prophylactic UFH is not treatment. A filter does not relieve existing obstruction. Large fluid volumes worsen RV failure. The injury is more than 3 weeks old, so it no longer counts as an absolute contraindication, although bleeding at the fracture site must be watched.`,
    },
    {
      id: 'q24',
      question: `A 64-year-old woman with creatinine clearance of 22 mL/min is admitted for an emergency laparotomy and is at high VTE risk. Which pharmacological prophylaxis is most appropriate?`,
      options: [
        `Unfractionated heparin 5,000 units SC 8–12-hourly`,
        `Fondaparinux 2.5 mg SC daily`,
        `Dabigatran 220 mg orally daily`,
        `Standard enoxaparin 40 mg SC twice daily`,
        `Rivaroxaban 10 mg orally daily`,
      ],
      correctAnswer: 0,
      explanation: `With creatinine clearance under 30 mL/min, LMWH, fondaparinux and DOACs accumulate and raise bleeding risk. Low-dose UFH is cleared mainly by non-renal mechanisms, is short-acting and is fully reversible with protamine, making it the agent of choice. The standard 2.5 mg dose of fondaparinux is inappropriate here: it is contraindicated below 30 mL/min in US labelling and needs dose reduction in UK labelling. Dabigatran is heavily renally excreted. Enoxaparin 40 mg twice daily is a high-dose regimen for obesity; in severe renal impairment the dose is reduced to 20 mg (UK) or 30 mg (US) once daily.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old woman with no previous illness has a confirmed unprovoked proximal DVT. She has no bleeding risk factors. After 3 months of apixaban, what is the most appropriate next step?`,
      options: [
        `Stop anticoagulation, because 3 months is sufficient for all DVT`,
        `Discuss continuing anticoagulation long term (for example reduced-dose apixaban after 6 months), with periodic review of bleeding risk and patient preference`,
        `Switch to aspirin and stop apixaban immediately`,
        `Insert a retrievable IVC filter and stop apixaban`,
        `Perform full thrombophilia testing while she continues apixaban, and decide by the result`,
      ],
      correctAnswer: 1,
      explanation: `After a first unprovoked proximal DVT, recurrence is about 10% in the first year and about 30% at 5 years after stopping. CHEST and ESC guidance suggests extended therapy for patients with low or moderate bleeding risk, with annual review; reduced-dose apixaban or rivaroxaban can be used after 6 months. Three months suits provoked VTE. Aspirin is much less effective than a DOAC. Filters are not indicated. Thrombophilia tests on anticoagulants are unreliable and rarely change management.`,
    },
  ],
};

export default article;
