import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Haemostasis: Coagulation Science and Clinical Application',

  overview: `Every operation is, at its simplest, a controlled injury followed by a controlled repair, and the first part of that repair is **haemostasis**: the arrest of bleeding from a damaged vessel. The word comes from the Greek for "blood" and "standing still". In surgery it has two meanings that the trainee must hold together. **Biological haemostasis** is the patient's own system of vessel wall, platelets, coagulation proteins and fibrinolysis, which seals small vessels and the raw surfaces of every wound. **Surgical haemostasis** is what the operator adds: pressure, ligatures, clips, diathermy, energy devices, tourniquets, vasoconstrictors and topical agents. The surgeon controls named vessels; the patient's coagulation system controls the capillary ooze. When either fails, the patient bleeds.

Haemorrhage remains one of the most important causes of avoidable surgical death. Worldwide it is the leading cause of preventable death after injury, and postpartum haemorrhage is the leading single cause of maternal death, a burden that falls most heavily on sub-Saharan Africa, Nigeria included. In our own practice at Enugu the bleeding patient is rarely a textbook haemophiliac. More often it is the road traffic victim arriving hours after injury, cold and acidotic; the jaundiced patient with a periampullary tumour whose vitamin K-dependent factors are depleted; the woman bleeding after delivery in a peripheral facility; the farmer bitten by a carpet viper whose blood no longer clots; or the patient with a mechanical heart valve on warfarin who now needs an operation. Each of these demands an understanding of coagulation science, not only good surgical technique.

The surgeon therefore needs three competencies. The first is **prediction**: identifying before operation the patient who is likely to bleed, from the history, the drug chart and a sensible choice of tests. The second is **prevention**: correcting what can be corrected, timing the interruption of anticoagulant and antiplatelet drugs, choosing the right technique and the right instrument. The third is **rescue**: recognising coagulopathic bleeding early, resuscitating with the right blood products in the right ratio, giving tranexamic acid in time, and knowing when to stop operating and pack.

This lecture begins with the physiology of haemostasis, using the modern cell-based model alongside the classical cascade that is still needed to interpret laboratory tests. It then covers preoperative assessment, the interpretation of coagulation tests and viscoelastic assays, inherited and acquired bleeding disorders that matter in surgery, the perioperative management and reversal of antithrombotic drugs, the principles and tools of operative haemostasis, topical haemostatic agents, massive haemorrhage and trauma-induced coagulopathy, disseminated intravascular coagulation, special patient groups, and practice where blood products are scarce. It is pitched at the MBBS final examination, with the depth needed for the Part I and Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    'Describe the vascular, platelet, coagulation and fibrinolytic phases of haemostasis, and explain the cell-based model of coagulation and how it differs from the classical cascade.',
    'Take a focused bleeding history, select appropriate preoperative tests, and interpret the PT/INR, aPTT, thrombin time, fibrinogen, platelet count, mixing studies and viscoelastic tracings.',
    'Plan the perioperative management of patients on warfarin, heparins, direct oral anticoagulants and antiplatelet agents, including the indications for bridging and the timing of interruption and resumption.',
    'Reverse each class of anticoagulant in an emergency using vitamin K, prothrombin complex concentrate, plasma, protamine and specific antidotes, with correct doses and routes.',
    'Apply the principles of operative haemostasis, including ligation, clips, monopolar and bipolar diathermy, advanced energy devices, tourniquets, local vasoconstrictors and topical haemostatic agents.',
    'Manage massive haemorrhage using damage control resuscitation, balanced transfusion, tranexamic acid, correction of hypothermia, acidosis and hypocalcaemia, and damage control surgery.',
    'Diagnose disseminated intravascular coagulation using the ISTH score and manage it by treating the cause and replacing components selectively.',
    'Adapt haemostatic practice to children, the elderly, pregnant women, Jehovah\'s Witness patients and to resource-limited settings such as many Nigerian hospitals.',
  ],

  sections: [
    {
      title: 'Definitions and the Burden of Surgical Bleeding',
      content: `Precise language prevents muddled thinking about the bleeding patient. The terms below are used throughout the lecture and in examination questions.

| Term | Definition |
|---|---|
| Haemostasis | The physiological process that stops bleeding at the site of vessel injury while keeping blood fluid elsewhere |
| Primary haemostasis | Vasoconstriction plus formation of the platelet plug, mediated by von Willebrand factor and platelet receptors |
| Secondary haemostasis | Generation of thrombin and conversion of fibrinogen to cross-linked fibrin, which stabilises the platelet plug |
| Fibrinolysis | Plasmin-mediated breakdown of fibrin that limits and later removes the clot |
| Coagulopathy | Any disorder of clot formation or stability, inherited or acquired, that increases bleeding risk |
| Surgical bleeding | Bleeding from an identifiable vessel or anatomical source that needs a mechanical solution |
| Non-surgical (coagulopathic) bleeding | Diffuse ooze from cut surfaces, puncture sites and mucosa caused by a haemostatic defect |
| Massive haemorrhage | Loss of one blood volume in 24 hours, 50% of blood volume in 3 hours, or bleeding of 150 mL/min; operationally, transfusion of 10 or more red cell units in 24 hours |

### Surgical versus coagulopathic bleeding

The single most important bedside judgement is whether bleeding is **surgical** or **coagulopathic**, because the treatments are entirely different. Localised, pulsatile or brisk bleeding from one area, especially when coagulation tests are normal, is surgical until proven otherwise and needs re-exploration. Generalised ooze from the wound, drain sites, cannula sites and mucosa suggests a coagulopathy and needs blood products and correction of physiology. Many patients have both: a missed vessel causes enough blood loss to produce a dilutional and consumptive coagulopathy, which then makes everything bleed. Giving plasma to a patient with an untied artery wastes product and time; returning to theatre a patient whose fibrinogen is 0.6 g/L without correcting it invites a second failure.

### Epidemiology

Globally, haemorrhage accounts for a large share of early deaths after trauma, and most of these deaths occur within the first hours of injury. The CRASH-2 trial, which enrolled bleeding trauma patients in 40 countries including several in Africa, showed that a cheap antifibrinolytic reduces death from bleeding when given early. Postpartum haemorrhage is the leading cause of maternal mortality worldwide and is a major contributor to Nigeria's high maternal mortality. In elective surgery, clinically important bleeding is less common but its consequences, namely transfusion, reoperation, wound haematoma, infection and prolonged stay, are expensive everywhere and dangerous where blood is scarce.

In Nigerian practice several local factors add to the burden. Blood banks depend heavily on family replacement donors, so blood may not be immediately available. Patients often arrive late after trauma or obstetric haemorrhage, already hypothermic and acidotic. Inherited bleeding disorders such as haemophilia are under-diagnosed and factor concentrates are scarce. Obstructive jaundice, chronic liver disease from hepatitis B and C, chronic kidney disease, sepsis and snakebite envenoming are all common causes of acquired coagulopathy that a surgeon here will meet regularly.`,
    },
    {
      title: 'Physiology I: Vessel Wall and Primary Haemostasis',
      content: `Haemostasis is traditionally described in four overlapping phases: vascular spasm, platelet plug formation, coagulation, and fibrinolysis. In life they occur together, but separating them helps to understand both the tests and the drugs.`,
      subsections: [
        {
          title: 'The endothelium and vascular phase',
          content: `Intact endothelium is actively anticoagulant. It expresses **thrombomodulin**, which binds thrombin and switches it to activating protein C; **heparan sulphate**, which accelerates antithrombin; **tissue factor pathway inhibitor (TFPI)**; and it releases **prostacyclin (PGI2)** and **nitric oxide**, which inhibit platelets and relax smooth muscle. It also secretes tissue plasminogen activator (tPA).

When a vessel is cut, three things happen at once. Smooth muscle contracts by a direct myogenic response and by local release of endothelin and thromboxane A2 from activated platelets, which reduces flow. Subendothelial **collagen** and **von Willebrand factor (vWF)** are exposed to flowing blood. **Tissue factor (TF)**, a membrane protein constitutively present on fibroblasts and adventitial cells around the vessel, meets plasma for the first time.

Vascular spasm explains a familiar surgical observation: a completely transected small artery often retracts and stops bleeding, whereas a partially divided artery cannot contract its circumference and continues to bleed. This is why a partially cut vessel should be completely divided between ligatures rather than left.`,
        },
        {
          title: 'Platelet adhesion, activation and aggregation',
          content: `Platelets are anucleate fragments of megakaryocytes. The normal count is 150–400 ×10⁹/L and their lifespan is 7–10 days, which is why the effect of irreversible antiplatelet drugs lasts about a week.

1. Adhesion. Under high shear, as in arteries and arterioles, platelets adhere through their glycoprotein **GPIb–IX–V** complex binding to vWF that has attached to exposed collagen. They also bind collagen directly through GPVI and integrin α2β1.
2. Activation. Adherent platelets change shape, release the contents of their alpha granules (fibrinogen, vWF, factor V) and dense granules (ADP, serotonin, calcium), and synthesise **thromboxane A2** through cyclo-oxygenase-1. ADP acting on the P2Y12 receptor and thromboxane A2 recruit further platelets.
3. Aggregation. Activation converts the integrin **GPIIb/IIIa** to a high-affinity state; fibrinogen and vWF then bridge adjacent platelets to form the primary plug.
4. Procoagulant surface. Activated platelets expose phosphatidylserine on their outer membrane, the negatively charged surface on which the coagulation enzyme complexes assemble.

The primary plug alone is fragile and is washed away within hours unless it is reinforced by fibrin.

| Defect | Example | Typical bleeding pattern |
|---|---|---|
| Too few platelets | Immune thrombocytopenia, dilution, sepsis, hypersplenism | Petechiae, purpura, mucosal bleeding, oozing |
| Abnormal adhesion | von Willebrand disease, Bernard–Soulier syndrome | Epistaxis, menorrhagia, prolonged bleeding after dental extraction |
| Abnormal activation | Aspirin, clopidogrel, uraemia | Excess surgical ooze, especially mucosal |
| Abnormal aggregation | Glanzmann thrombasthenia, GPIIb/IIIa inhibitors | Severe mucocutaneous bleeding |`,
        },
      ],
    },
    {
      title: 'Physiology II: Coagulation, Inhibitors and Fibrinolysis',
      content: `The coagulation proteins are mostly serine protease zymogens synthesised in the liver. Factors II, VII, IX and X, and the anticoagulant proteins C and S, are **vitamin K-dependent**: they need gamma-carboxylation of glutamic acid residues to bind calcium and phospholipid membranes. This single fact explains the action of warfarin, the coagulopathy of obstructive jaundice and malabsorption, and haemorrhagic disease of the newborn.`,
      subsections: [
        {
          title: 'The classical cascade',
          content: `The cascade model, described in the 1960s, divides coagulation into three pathways. It does not describe what happens in the body accurately, but it describes what happens in a test tube, and so it remains essential for interpreting laboratory tests.

| Pathway | Factors | Triggered in vitro by | Measured by |
|---|---|---|---|
| Extrinsic | Tissue factor, VII | Thromboplastin (tissue factor plus phospholipid) | PT / INR |
| Intrinsic | XII, XI, IX, VIII (with prekallikrein and HMWK) | Contact activator such as kaolin, silica or ellagic acid | aPTT |
| Common | X, V, II (prothrombin), I (fibrinogen) | Either pathway | Both PT and aPTT; thrombin time tests only fibrinogen to fibrin |

A useful memory aid is that the PT is prolonged by the "extrinsic" drug warfarin (the first factor to fall is VII, which has the shortest half-life of about 4–6 hours), and the aPTT is prolonged by heparin, which acts mainly on thrombin and factor Xa through antithrombin. Factor XII deficiency greatly prolongs the aPTT but causes no bleeding, which was one of the clues that the cascade did not reflect physiology.`,
        },
        {
          title: 'The cell-based model',
          content: `Hoffman and Monroe described coagulation as occurring on cell surfaces in three overlapping phases, which better explains clinical bleeding.

1. Initiation. On tissue factor-bearing cells outside the vessel, the TF–VIIa complex activates small amounts of factor X and factor IX. Factor Xa with factor Va generates a small amount of thrombin. This step is quickly damped by TFPI.
2. Amplification. That small amount of thrombin activates platelets, releases factor VIII from vWF and activates it, and activates factors V and XI. The stage is now set on the platelet surface.
3. Propagation. On the activated platelet surface, the **tenase** complex (IXa with VIIIa) generates large amounts of factor Xa, and the **prothrombinase** complex (Xa with Va) produces a **thrombin burst**. Thrombin cleaves fibrinogen to fibrin and activates factor XIII, which cross-links fibrin into a stable mesh.

The model explains why haemophilia A and B cause severe bleeding even though the extrinsic pathway is intact: without factors VIII or IX, the propagation phase on platelets cannot produce enough thrombin. It also explains why platelets and coagulation factors are interdependent, and why thrombocytopenia and factor deficiency together cause much worse bleeding than either alone.`,
        },
        {
          title: 'Natural anticoagulants',
          content: `Coagulation is confined to the site of injury by three inhibitory systems.

| Inhibitor | Mechanism | Clinical relevance |
|---|---|---|
| Antithrombin | Inactivates thrombin, Xa, IXa and XIa; accelerated about a thousandfold by heparin | Heparin works through it; deficiency causes thrombosis and heparin resistance |
| Protein C and protein S | Thrombin–thrombomodulin activates protein C, which with protein S inactivates Va and VIIIa | Factor V Leiden resists this; warfarin skin necrosis follows early fall in protein C |
| TFPI | Inhibits TF–VIIa and Xa, ending the initiation phase | Explains why initiation alone cannot sustain coagulation |`,
        },
        {
          title: 'Fibrinolysis',
          content: `Plasminogen, bound to fibrin, is converted to **plasmin** by tissue plasminogen activator (released from endothelium) and urokinase. Plasmin digests fibrin into fibrin degradation products, including **D-dimer**, which is specific to cross-linked fibrin. Fibrinolysis is regulated by plasminogen activator inhibitor-1 (PAI-1) and alpha2-antiplasmin, and by thrombin-activatable fibrinolysis inhibitor.

Excessive fibrinolysis, or **hyperfibrinolysis**, is an important cause of bleeding after major trauma, in obstetric haemorrhage, in cardiopulmonary bypass and in liver surgery and transplantation. Tissues rich in plasminogen activators, such as the uterus, prostate, urinary tract, lungs and oral mucosa, are especially prone to fibrinolytic bleeding. This is the rationale for **tranexamic acid**, a lysine analogue that blocks the lysine-binding sites on plasminogen and so prevents it binding to fibrin.`,
        },
      ],
    },
    {
      title: 'Preoperative Assessment of Bleeding Risk',
      content: `The most powerful screening test for a bleeding disorder is a structured history. Routine coagulation tests in patients with a negative bleeding history and no risk factors have poor predictive value for surgical bleeding and generate false positives, chiefly mildly prolonged aPTT from lupus anticoagulant or factor XII deficiency, neither of which causes bleeding. British and international guidance therefore recommends against routine coagulation screening before elective surgery in patients with a negative bleeding history.`,
      subsections: [
        {
          title: 'The bleeding history',
          content: `Ask specifically, because patients do not volunteer what they regard as normal for them.

- Previous surgery, dental extraction, circumcision and childbirth: was bleeding prolonged, did it need return to theatre, packing or transfusion?
- Spontaneous bleeding: epistaxis lasting more than 10 minutes or needing medical attention, gum bleeding, easy bruising without injury, bruises larger than a coin on the trunk.
- Menstrual history: heavy menstrual bleeding since menarche, flooding, iron deficiency.
- Joint or muscle bleeds, which suggest a coagulation factor deficiency rather than a platelet defect.
- Family history of bleeding, especially in male relatives on the mother's side (X-linked haemophilia).
- Drugs: anticoagulants, antiplatelets, NSAIDs, selective serotonin reuptake inhibitors, and herbal remedies. Many Nigerian patients take herbal preparations whose effects on platelets and coagulation are unknown; ask directly.
- Comorbidity: liver disease, alcohol, chronic kidney disease, jaundice, malabsorption, haematological malignancy, recent sepsis.

Structured tools such as the ISTH Bleeding Assessment Tool turn this history into a score and help decide who needs investigation.

| Clinical pattern | Suggests |
|---|---|
| Petechiae, mucosal bleeding, immediate bleeding after a cut | Platelet or vWF defect |
| Deep muscle and joint haematomas, delayed bleeding hours after surgery | Coagulation factor deficiency |
| Delayed bleeding days later, poor wound healing | Factor XIII deficiency or hyperfibrinolysis |
| Bleeding from every puncture site in an ill patient | DIC or severe acquired coagulopathy |`,
        },
        {
          title: 'Examination and who needs testing',
          content: `Look for pallor, jaundice, stigmata of chronic liver disease, splenomegaly, petechiae, purpura, ecchymoses, haemarthrosis and joint deformity, and the features of uraemia or sepsis.

Coagulation tests are appropriate when there is a positive bleeding history or family history, when the patient takes anticoagulants, when there is liver disease, obstructive jaundice, malnutrition, sepsis or renal failure, before procedures where small bleeds are catastrophic (neurosurgery, spinal surgery, posterior chamber eye surgery, neuraxial anaesthesia in a patient at risk), and in major operations expected to need transfusion. A full blood count is reasonable before any major operation. Group and save or cross-match depends on the expected blood loss and local blood bank policy; a maximum surgical blood ordering schedule helps avoid both over-ordering and shortage.`,
        },
      ],
    },
    {
      title: 'Laboratory Tests and Their Interpretation',
      content: `Coagulation tests are performed on citrated plasma at 37°C with a normal pH and calcium added back. This is their great weakness in the bleeding surgical patient: they do not reflect the effects of hypothermia, acidosis, hypocalcaemia or anaemia, and they take 30–60 minutes to return. Normal ranges vary between laboratories and reagents; always use the local reference range.`,
      subsections: [
        {
          title: 'The standard tests',
          content: `| Test | What it measures | Typical normal value | Prolonged or reduced by |
|---|---|---|---|
| Platelet count | Number of platelets | 150–400 ×10⁹/L | ITP, dilution, DIC, sepsis, hypersplenism, HIT, marrow failure |
| PT / INR | Extrinsic and common pathways (VII, X, V, II, fibrinogen) | PT 11–14 s; INR 0.9–1.2 | Warfarin, vitamin K deficiency, liver disease, DIC, factor VII deficiency |
| aPTT | Intrinsic and common pathways (XII, XI, IX, VIII, X, V, II, fibrinogen) | About 25–35 s | Unfractionated heparin, haemophilia A and B, vWD (if FVIII low), lupus anticoagulant, DIC |
| Thrombin time | Conversion of fibrinogen to fibrin | About 14–19 s | Heparin, dabigatran, low or abnormal fibrinogen, high FDPs |
| Fibrinogen (Clauss) | Functional fibrinogen concentration | 2–4 g/L | Dilution, DIC, massive haemorrhage, hyperfibrinolysis, severe liver disease |
| D-dimer | Cross-linked fibrin breakdown | Laboratory specific | DIC, VTE, trauma, surgery, pregnancy (non-specific) |

The **INR** was introduced to standardise the PT for monitoring warfarin, by correcting for the sensitivity of different thromboplastin reagents. It was validated for patients on stable vitamin K antagonists, not for liver disease, and it does not measure the effect of heparin or of factor Xa inhibitors reliably.

The **bleeding time** is obsolete: it is poorly reproducible, operator-dependent and does not predict surgical bleeding. It should not be used to screen surgical patients.`,
        },
        {
          title: 'Reading patterns of abnormal results',
          content: `Interpret tests as a pattern, not one at a time.

| PT | aPTT | Platelets | Fibrinogen | Most likely causes |
|---|---|---|---|---|
| Prolonged | Normal | Normal | Normal | Warfarin, early vitamin K deficiency, early liver disease, factor VII deficiency |
| Normal | Prolonged | Normal | Normal | Heparin, haemophilia A or B, vWD, factor XI or XII deficiency, lupus anticoagulant |
| Prolonged | Prolonged | Normal | Normal or low | Severe vitamin K deficiency, liver disease, warfarin overdose, factor X, V or II deficiency |
| Prolonged | Prolonged | Low | Low | DIC, massive transfusion with dilution, severe liver disease with hypersplenism |
| Normal | Normal | Low | Normal | ITP, HIT, dilution, hypersplenism, drug-induced thrombocytopenia |
| Normal | Normal | Normal | Normal | Platelet function defect (aspirin, clopidogrel, uraemia), mild vWD, factor XIII deficiency, vascular causes, or surgical bleeding |

The last row matters: **normal tests do not exclude a bleeding disorder**. A patient with a convincing bleeding history and normal screening tests needs haematology input for vWF studies, platelet function testing and factor XIII assay.`,
        },
        {
          title: 'Mixing studies and specific assays',
          content: `When the aPTT or PT is unexpectedly prolonged, a **mixing study** separates a deficiency from an inhibitor. Patient plasma is mixed 1:1 with normal pooled plasma. If the clotting time corrects, a factor deficiency is likely, because 50% of normal factor activity is enough for a normal test. If it does not correct, an inhibitor is present: heparin contamination (often from a heparinised line), lupus anticoagulant, or an acquired factor VIII inhibitor (acquired haemophilia), which characteristically shows a time-dependent loss of correction after incubation.

Specific assays include individual factor levels, vWF antigen and activity, anti-Xa levels (to measure LMWH, unfractionated heparin and, with drug-specific calibration, the factor Xa inhibitors), dilute thrombin time or ecarin time for dabigatran, and platelet function analysis. A normal thrombin time essentially excludes a clinically relevant dabigatran level.`,
        },
        {
          title: 'Viscoelastic haemostatic assays',
          content: `Thromboelastography (TEG) and rotational thromboelastometry (ROTEM) test whole blood at the bedside, display clot formation, strength and lysis over time, and give results within 10–20 minutes. They are increasingly used in trauma, cardiac surgery, liver transplantation and obstetric haemorrhage to guide targeted component therapy instead of fixed ratios.

| TEG parameter | ROTEM equivalent | Meaning | If abnormal, give |
|---|---|---|---|
| R time (prolonged) | Clotting time (CT) | Time to initial fibrin formation; reflects coagulation factors | Plasma or prothrombin complex concentrate |
| Alpha angle (reduced) | Alpha angle | Speed of clot build-up; fibrinogen and platelets | Fibrinogen (cryoprecipitate) |
| Maximum amplitude (reduced) | Maximum clot firmness (MCF) | Clot strength; platelets about 80%, fibrinogen about 20% | Platelets, or fibrinogen if the fibrin-specific test is also low |
| LY30 (raised) | Maximum lysis (ML) | Clot breakdown at 30 minutes | Tranexamic acid |

Viscoelastic tests detect hyperfibrinolysis and the effect of hypothermia (if run at patient temperature) far better than standard tests. They do not detect the effects of aspirin or P2Y12 inhibitors well, because the thrombin generated in the assay overrides those pathways. They are expensive and not widely available in Nigeria; where absent, frequent standard tests plus clinical judgement remain the basis of management.`,
        },
      ],
    },
    {
      title: 'Inherited Bleeding Disorders in Surgical Practice',
      content: `Inherited disorders are uncommon but the consequences of missing them are severe: a child bleeding to death after circumcision, or a young man with a "simple" haemarthrosis aspirated and then infected. Most are diagnosed in childhood, but mild disease may first declare itself at an operation in adult life.`,
      subsections: [
        {
          title: 'Haemophilia A and B',
          content: `Haemophilia A (factor VIII deficiency) and haemophilia B (factor IX deficiency, Christmas disease) are X-linked recessive, so they affect males, while females are carriers who may themselves have low levels and bleed. Haemophilia A is about four to five times more common than haemophilia B. About a third of cases arise from new mutations with no family history. In Nigeria most people with haemophilia are believed to be undiagnosed, and many present for the first time with circumcision bleeding.

| Severity | Factor level | Typical bleeding |
|---|---|---|
| Severe | Below 1 IU/dL (below 1%) | Spontaneous joint and muscle bleeds from infancy |
| Moderate | 1–5 IU/dL | Occasional spontaneous bleeds; severe bleeding after minor trauma |
| Mild | Above 5 and below 40 IU/dL | Bleeding only after surgery or significant trauma |

The aPTT is prolonged, while the PT and platelet count are normal, and mucosal bleeding is less prominent than joint and muscle bleeding. Diagnosis is by specific factor assay.

Surgery in a haemophiliac should be done in a centre with a haematologist, a laboratory able to measure factor levels and an adequate supply of concentrate. The World Federation of Hemophilia guidelines recommend raising the factor level before major surgery to roughly 80–100 IU/dL in haemophilia A (with somewhat lower targets, around 60–80 IU/dL, often used in haemophilia B) and maintaining defined trough levels for about 7–14 days, falling stepwise as the wound heals. As a rule of thumb, 1 IU/kg of factor VIII raises the plasma level by about 2 IU/dL, and 1 IU/kg of plasma-derived factor IX raises it by about 1 IU/dL. Tranexamic acid is a useful adjunct, especially for dental and mucosal surgery. Up to about a third of patients with severe haemophilia A develop **inhibitors** (alloantibodies to factor VIII); these need bypassing agents such as recombinant factor VIIa or activated prothrombin complex concentrate, and an inhibitor screen is mandatory before elective surgery. Avoid intramuscular injections, NSAIDs and aspirin.

Where concentrates are not available, **cryoprecipitate** contains factor VIII and fresh frozen plasma contains both VIII and IX, but large volumes are needed and the risk of transfusion-transmitted infection and circulatory overload is higher. These are emergency fallbacks, not equivalents.`,
        },
        {
          title: 'Von Willebrand disease',
          content: `Von Willebrand disease is the commonest inherited bleeding disorder, affecting both sexes and mostly inherited as an autosomal dominant trait. Low or abnormal vWF impairs platelet adhesion and also shortens the survival of factor VIII, which vWF carries.

| Type | Defect | Perioperative treatment |
|---|---|---|
| Type 1 | Partial quantitative deficiency (most cases) | Desmopressin if a test dose shows response; tranexamic acid |
| Type 2 (2A, 2B, 2M, 2N) | Qualitative defect of vWF | vWF-containing concentrate; desmopressin often ineffective and in 2B may worsen thrombocytopenia |
| Type 3 | Virtually complete absence of vWF | vWF-containing concentrate; desmopressin ineffective |

**Desmopressin (DDAVP)** releases stored vWF and factor VIII from endothelium. The usual dose is 0.3 micrograms/kg IV in 50 mL saline over 30 minutes, which raises levels about two- to fivefold within an hour. Repeated doses lose effect (tachyphylaxis), and it causes fluid retention and hyponatraemia, so restrict fluids and monitor sodium, especially in children and the elderly. It is also useful in mild haemophilia A and in uraemic platelet dysfunction.`,
        },
        {
          title: 'Other inherited disorders',
          content: `- Factor XI deficiency: bleeding is unpredictable and poorly related to the factor level; it is mostly provoked by surgery in tissues with high fibrinolytic activity.
- Factor VII deficiency: isolated prolonged PT with normal aPTT; treated with recombinant factor VIIa.
- Factor XIII deficiency: all screening tests are normal, but there is delayed bleeding, poor wound healing and umbilical stump bleeding in the neonate.
- Inherited platelet disorders: Glanzmann thrombasthenia (absent GPIIb/IIIa) and Bernard–Soulier syndrome (absent GPIb, large platelets, low count) cause severe mucocutaneous bleeding and need platelet transfusion, with HLA-matched platelets where possible because of alloimmunisation.
- Hereditary haemorrhagic telangiectasia and Ehlers–Danlos syndrome are vascular causes of bleeding with normal coagulation tests.

Note that **sickle cell disease**, common in Nigeria, is not a bleeding disorder; it is a prothrombotic state, and its perioperative problems are crises, infection and thrombosis rather than haemorrhage.`,
        },
      ],
    },
    {
      title: 'Acquired Coagulopathies the Surgeon Meets',
      content: `Acquired coagulopathy is far more common than inherited disease. The surgeon must recognise the cause, because the treatment follows from it.`,
      subsections: [
        {
          title: 'Vitamin K deficiency and obstructive jaundice',
          content: `Vitamin K is fat-soluble and needs bile salts for absorption. In obstructive jaundice from gallstones, cholangiocarcinoma or carcinoma of the head of the pancreas, absorption fails and factors II, VII, IX and X fall; the PT prolongs first. Other causes are prolonged antibiotic therapy with poor oral intake, malnutrition, malabsorption, and haemorrhagic disease of the newborn.

The treatment is **vitamin K (phytomenadione) 10 mg IV daily for about 3 days** before surgery or biliary intervention, which usually corrects the PT within 24–72 hours if hepatic synthetic function is intact. Give it slowly, because rapid IV injection can rarely cause anaphylactoid reactions. Failure to correct after parenteral vitamin K points to hepatocellular disease. Obstructive jaundice also carries risks of renal failure (hepatorenal and endotoxin-related) and infection, so ensure good hydration before operation.`,
        },
        {
          title: 'Chronic liver disease',
          content: `The liver makes almost all coagulation factors and also the anticoagulants protein C, protein S and antithrombin, plus plasminogen. In cirrhosis the PT and INR rise, but the anticoagulant proteins fall in parallel, platelets fall from hypersplenism but vWF and factor VIII rise, and the result is a **rebalanced haemostasis**. The INR therefore overstates bleeding risk and does not predict procedural bleeding. These patients can thrombose (portal vein thrombosis, VTE) as well as bleed.

Practical points: do not give plasma merely to "correct" the INR before minor procedures, because it rarely corrects it and it worsens portal pressure and variceal bleeding; correct fibrinogen if below about 1.5 g/L and platelets if very low before high-risk procedures; give vitamin K, since some patients have coexisting deficiency; and use viscoelastic tests where available. In Nigeria chronic hepatitis B is the commonest cause of cirrhosis and hepatocellular carcinoma, so this patient group is common on surgical wards.`,
        },
        {
          title: 'Renal failure and other causes',
          content: `**Uraemia** causes platelet dysfunction with a normal count and normal clotting tests. Treatments are dialysis, correction of anaemia to a haematocrit of about 30% (which pushes platelets toward the vessel wall), desmopressin 0.3 micrograms/kg IV for rapid short-term effect, and cryoprecipitate or conjugated oestrogens for longer effect.

**Thrombocytopenia** in surgical patients has many causes: dilution, sepsis, DIC, hypersplenism, drugs, HIV, immune thrombocytopenia, marrow infiltration and **heparin-induced thrombocytopenia (HIT)**. HIT is an immune, prothrombotic disorder in which antibodies to heparin–platelet factor 4 complexes activate platelets; it typically causes a fall of more than 50% in the platelet count 5–10 days after starting heparin and causes thrombosis, not bleeding. It is assessed with the 4Ts score and treated by stopping all heparin and starting a non-heparin anticoagulant such as argatroban or fondaparinux. Platelet transfusion is generally avoided.

**Snakebite envenoming** is a major cause of coagulopathy in Nigeria, especially in the savannah of the north, where the carpet viper (Echis ocellatus) is responsible for most bites. Its venom contains prothrombin activators that cause a **venom-induced consumption coagulopathy**: the blood becomes incoagulable, with bleeding from gums, wounds and venepuncture sites, and intracranial haemorrhage. The **20-minute whole blood clotting test (WBCT20)** is the bedside diagnostic tool: 2 mL of venous blood is placed in a clean, dry glass tube and left undisturbed for 20 minutes, then tipped; if it has not clotted, the patient has coagulopathy and needs antivenom. The definitive treatment is an appropriate polyvalent or Echis-specific antivenom, repeated until the blood clots; blood products alone are consumed by circulating venom. The surgical lesson is never to incise or excise a swollen, bitten limb, or perform fasciotomy, before the coagulopathy is corrected with antivenom.`,
        },
      ],
    },
    {
      title: 'Perioperative Management of Antithrombotic Drugs',
      content: `Every patient on an anticoagulant or antiplatelet drug presents a balance between the **bleeding risk of the procedure** and the **thrombotic risk of stopping the drug**. The decision should be made jointly with the prescribing physician or cardiologist and documented, well before the day of surgery.

| Procedural bleeding risk | Examples |
|---|---|
| Minimal (often no interruption needed) | Minor skin surgery, cataract surgery, most dental extractions, diagnostic endoscopy |
| Low to moderate | Hernia repair, laparoscopic cholecystectomy, most hand and breast surgery |
| High | Major abdominal, cancer, major orthopaedic and plastic reconstructive surgery, urological resection, any procedure with neuraxial anaesthesia |
| Very high or critical site | Intracranial and spinal surgery, posterior eye surgery, where a small bleed is catastrophic |

| Thrombotic risk | Examples |
|---|---|
| High | Mechanical mitral valve, older caged-ball or tilting-disc aortic valve, stroke or TIA within 3 months, VTE within 3 months, severe thrombophilia, AF with very high stroke risk |
| Moderate | Bileaflet mechanical aortic valve with other risk factors, VTE within 3–12 months, AF with moderate risk |
| Low | AF with low stroke risk, single VTE more than 12 months ago |`,
      subsections: [
        {
          title: 'Warfarin',
          content: `Warfarin inhibits vitamin K epoxide reductase, preventing gamma-carboxylation of factors II, VII, IX and X and proteins C and S. Its half-life is about 36–42 hours, and its full effect depends on the slow clearance of prothrombin.

1. Stop warfarin **5 days** before surgery in most patients.
2. Check the INR the day before surgery; most operations proceed when it is below about 1.5, and if it remains above this, give oral vitamin K 1–2 mg.
3. Decide on bridging. The BRIDGE trial in atrial fibrillation showed that forgoing bridging was non-inferior for arterial thromboembolism and halved major bleeding. Bridging with therapeutic LMWH is now reserved for high thrombotic risk patients, chiefly mechanical mitral valves, recent stroke or VTE within 3 months.
4. When bridging, start therapeutic LMWH when the INR falls below the therapeutic range, give the last dose about 24 hours before surgery (half the daily dose), and restart 48–72 hours after high bleeding risk surgery or 24 hours after low risk surgery.
5. Restart warfarin at the usual dose on the evening of surgery or the next day once haemostasis is secure and the patient can take oral medication.

For minor procedures such as dental extraction or cataract surgery, warfarin is usually continued with the INR in range, using local measures such as tranexamic acid mouthwash.`,
        },
        {
          title: 'Heparins',
          content: `**Unfractionated heparin (UFH)** potentiates antithrombin against thrombin and factor Xa. Given intravenously it has a half-life of about 60–90 minutes; stop an infusion about 4–6 hours before surgery. It is monitored by aPTT or anti-Xa level and is fully reversible with protamine, which makes it the preferred agent in renal failure and when rapid on–off control is needed.

**Low molecular weight heparin (LMWH)**, such as enoxaparin, acts mainly on factor Xa, has a longer half-life (about 4–6 hours), is renally cleared and is only partly reversed by protamine. Give the last therapeutic dose about 24 hours before surgery and the last prophylactic dose at least 12 hours before.

For **neuraxial anaesthesia**, regional anaesthesia societies recommend that a prophylactic LMWH dose be given at least 12 hours, and a therapeutic dose at least 24 hours, before needle insertion or catheter removal, to reduce the risk of spinal epidural haematoma. These intervals differ slightly between national guidelines; follow your local anaesthetic protocol.`,
        },
        {
          title: 'Direct oral anticoagulants',
          content: `The direct oral anticoagulants (DOACs) are dabigatran (a direct thrombin inhibitor) and rivaroxaban, apixaban and edoxaban (direct factor Xa inhibitors). Their half-lives are about 8–15 hours, they reach peak effect within 2–4 hours, and they do not need bridging. The PAUSE study showed that a simple standardised interruption schedule, without bridging or preoperative testing, was safe.

| Drug | Low/moderate bleeding risk | High bleeding risk | Comment |
|---|---|---|---|
| Apixaban, rivaroxaban, edoxaban | Omit 1 day before (last dose 2 days before the operation day) | Omit 2 days before | Less renally dependent than dabigatran (edoxaban about 50% renal); extend if CrCl is below about 30 mL/min |
| Dabigatran, CrCl 50 mL/min or more | Omit 1 day before | Omit 2 days before | About 80% renally cleared |
| Dabigatran, CrCl below 50 mL/min | Omit 2 days before | Omit 4 days before | Extend further in severe impairment |

Resume about 24 hours after low bleeding risk surgery and 48–72 hours after high bleeding risk surgery, using prophylactic LMWH in the interval if the VTE risk is high. Before neuraxial anaesthesia many protocols require longer intervals (typically 72 hours for factor Xa inhibitors in high-risk settings). The PT and aPTT are unreliable guides to DOAC effect; use drug-specific anti-Xa levels or dilute thrombin time if available.`,
        },
        {
          title: 'Antiplatelet drugs and coronary stents',
          content: `| Drug | Mechanism | Usual interval before high-risk surgery |
|---|---|---|
| Aspirin | Irreversible COX-1 inhibition | Usually continue; stop 7 days before intracranial, spinal canal or posterior eye surgery, and consider for TURP |
| Clopidogrel | Irreversible P2Y12 inhibition | 5 days |
| Ticagrelor | Reversible P2Y12 inhibition | 3–5 days (guidelines vary) |
| Prasugrel | Irreversible P2Y12 inhibition | 7 days |
| NSAIDs | Reversible COX inhibition | 1–3 days depending on half-life |

The dangerous patient is the one with a **recent coronary stent** on dual antiplatelet therapy. Premature discontinuation can cause stent thrombosis, which carries a high mortality. Elective surgery should be deferred until the minimum duration of dual therapy is complete, commonly at least 1 month after a bare-metal stent and at least 6 months after a drug-eluting stent placed electively, extended to about 12 months when the stent was placed for an acute coronary syndrome (shorter intervals are now accepted in some guidelines for newer stents). If surgery cannot wait, continue aspirin throughout, stop the P2Y12 inhibitor for the minimum time, and operate in a centre able to perform urgent percutaneous coronary intervention. Never stop antiplatelet therapy in a stented patient without speaking to the cardiologist.`,
        },
      ],
    },
    {
      title: 'Emergency Reversal of Anticoagulants',
      content: `When an anticoagulated patient is bleeding or needs an emergency operation, act quickly and in parallel: stop the drug, note the time of the last dose, check renal function and coagulation tests, resuscitate, control the source, and give the specific reversal agent.

| Anticoagulant | First-line reversal | Dose and route | Notes |
|---|---|---|---|
| Warfarin | Four-factor prothrombin complex concentrate (PCC) plus vitamin K | PCC 25–50 IU/kg IV according to INR and product; vitamin K 5–10 mg by slow IV injection | PCC corrects the INR within minutes; vitamin K sustains correction from 6–24 hours |
| Warfarin, PCC unavailable | Fresh frozen plasma plus vitamin K | FFP 15 mL/kg IV | Slower, large volume, less complete correction; risk of circulatory overload |
| Unfractionated heparin | Protamine sulphate | 1 mg per 100 units of heparin given in the previous 2–3 hours, maximum 50 mg slow IV | Hypotension and anaphylaxis if given fast; excess protamine is itself anticoagulant |
| LMWH | Protamine sulphate (partial) | 1 mg per 100 anti-Xa units (1 mg per 1 mg enoxaparin) if within 8 hours | Neutralises only about 60% of anti-Xa activity |
| Dabigatran | Idarucizumab | 5 g IV (two 2.5 g doses) | Haemodialysis also removes dabigatran |
| Apixaban, rivaroxaban, edoxaban | Andexanet alfa where licensed and available, otherwise PCC | PCC commonly 50 IU/kg IV | Andexanet dosing depends on drug, dose and timing; activated charcoal if taken within a few hours |
| Antiplatelet drugs | Platelet transfusion; desmopressin as adjunct | One adult therapeutic dose | Ineffective soon after ticagrelor, which also binds transfused platelets |

### Practical points

- For a warfarinised patient needing surgery in 6–12 hours rather than immediately, IV vitamin K alone may be enough.
- Give the full dose of vitamin K in major bleeding; do not withhold it for fear of "warfarin resistance" afterwards in a bleeding patient, though in a mechanical valve patient a lower dose may be chosen after discussion.
- PCC carries a small thrombotic risk; use it for genuine indications.
- In Nigeria, PCC, idarucizumab and andexanet are often unavailable or very costly. FFP, vitamin K and tranexamic acid remain the mainstays, and it is worth knowing what your own hospital pharmacy and blood bank actually stock before the night you need it.`,
    },
    {
      title: 'Principles and Tools of Operative Haemostasis',
      content: `Most bleeding in theatre is controlled by good technique, not by drugs. The principles have not changed since Halsted: gentle handling of tissue, accurate anatomical dissection in avascular planes, control of vessels before division, and meticulous haemostasis before closure.`,
      subsections: [
        {
          title: 'Mechanical methods',
          content: `- Pressure. Direct digital or pack pressure is the first response to any bleeding, in the ward, the emergency room and the theatre. Pressure for a full 5–10 minutes timed by the clock, rather than repeated peeks, stops most venous and capillary bleeding.
- Ligation. Ties are the most secure method for named vessels. Large arteries may be transfixed or double ligated. Absorbable ligatures suffice for most vessels; non-absorbable material is used for major arteries in some practices.
- Suture ligation and oversewing. Used for vessels that retract into tissue, bleeding from a cut surface of solid organs and from bone (with bone wax).
- Clips. Metal or polymer clips are quick and essential in laparoscopy, but can be dislodged by handling, and should be placed with an adequate cuff of vessel beyond them.
- Packing. Abdominal and pelvic packing is the cornerstone of damage control surgery; packs are left for 24–48 hours and removed at planned relook once physiology is restored.
- Vascular control. Proximal and distal control before exploring a haematoma, vascular slings, clamps and shunts; the Pringle manoeuvre for the liver; aortic compression or REBOA in selected centres.
- Balloon tamponade. Foley catheter tamponade of deep penetrating tracts, and Sengstaken-type tubes for varices.`,
        },
        {
          title: 'Thermal methods and electrosurgery',
          content: `Electrosurgery passes high-frequency alternating current through tissue, generating heat that cuts or coagulates.

| Feature | Monopolar diathermy | Bipolar diathermy |
|---|---|---|
| Current path | From active electrode through the patient to the return plate | Between the two tips of the forceps only |
| Return electrode | Needed, on a well-vascularised area away from metal implants | Not needed |
| Main uses | Cutting and coagulation in most open surgery | Fine work: neurosurgery, hand, microsurgery, appendages |
| Hazards | Plate burns, burns at alternative contact points, capacitive coupling and insulation failure in laparoscopy, interference with pacemakers | Fewer; lateral thermal spread still occurs |
| Avoid in | Appendages with end arteries such as digits and penis (risk of thrombosis and gangrene) | Generally safe in these sites |

Other safety rules: dry skin preparation before activation, because alcohol-based solutions have caused fires; avoid high-oxygen environments near the airway; check the plate site; and do not use the instrument as a retractor while active.

**Advanced energy devices** include ultrasonic shears, which seal vessels by mechanical friction and protein denaturation, and advanced bipolar vessel-sealing systems, which fuse collagen and elastin and can seal vessels up to about 7 mm. They reduce blood loss and operating time in many procedures but are expensive, cause lateral thermal spread, and depend on single-use instruments that many Nigerian hospitals cannot afford routinely. Argon beam coagulation is useful for diffuse bleeding from liver and spleen surfaces.`,
        },
        {
          title: 'Tourniquets and vasoconstrictors',
          content: `A **pneumatic tourniquet** provides a bloodless field for limb surgery. Exsanguinate the limb by elevation or an Esmarch bandage, except where there is infection, tumour or suspected DVT, when elevation alone is used. Pressures are commonly set at about 250 mmHg for the arm and 300 mmHg for the thigh, or better at limb occlusion pressure plus a margin. Keep ischaemia time within about 2 hours, record inflation and deflation times, and pad the cuff. Tourniquet complications include nerve palsy, skin burns from preparation fluid seeping under the cuff, compartment syndrome and post-tourniquet reperfusion effects. Release before closure allows identification of bleeders. An Esmarch bandage or improvised rubber band must never be used as a tourniquet without a pressure gauge, except in an emergency.

**Adrenaline** infiltration reduces bleeding in skin and soft tissue surgery, especially on the face, scalp and hands. Lidocaine with adrenaline 1:200,000 (or 1:100,000) is standard; wait at least 7–10 minutes, and ideally about 25 minutes, because maximal vasoconstriction takes longer than is traditionally taught. The maximum safe dose of lidocaine with adrenaline is about 7 mg/kg, against about 3 mg/kg without. Evidence now supports the use of dilute adrenaline in the digits in healthy patients (the wide-awake local anaesthesia no tourniquet technique), but avoid it where digital circulation is compromised. Beware tachycardia and hypertension, and the reactive bleeding that can follow when vasoconstriction wears off after closure.

**Tranexamic acid in elective surgery** reduces blood loss and transfusion in orthopaedic, cardiac, obstetric, urological and major plastic surgery. A common regimen is 1 g IV at induction (or 10–15 mg/kg), with a second dose for long operations. Topical tranexamic acid is also used. Reduce the dose in renal impairment, and be cautious in patients with recent arterial thrombosis or a history of seizures with high doses.`,
        },
        {
          title: 'Topical haemostatic agents',
          content: `Topical agents control diffuse low-pressure bleeding from raw surfaces when ligation and diathermy are impractical, such as liver and spleen surfaces, bone and the dura. They are adjuncts and never a substitute for control of a named vessel.

| Class | Examples | Mechanism | Notes |
|---|---|---|---|
| Absorbable gelatin | Gelatin sponge, gelatin powder | Matrix for platelet adhesion; swells | Can swell and compress nerves in confined spaces such as the spinal canal |
| Oxidised regenerated cellulose | Surgicel-type products | Matrix; low pH denatures proteins and is antibacterial | Remove excess near nerves and foramina; may mimic abscess on imaging |
| Microfibrillar collagen | Collagen sheets, powders | Activates platelets directly | Needs functioning platelets |
| Topical thrombin | Bovine or human thrombin | Converts fibrinogen to fibrin directly | Never intravascular; bovine thrombin can induce antibodies |
| Flowable matrices | Gelatin plus thrombin | Combined mechanical and active action | Useful in irregular cavities |
| Fibrin sealants | Fibrinogen plus thrombin | Forms a fibrin clot independent of patient coagulation | Works in coagulopathic patients; useful for skin graft fixation |
| Bone wax | Beeswax and softener | Mechanical tamponade of bone bleeding | Impairs bone healing and increases infection risk; use sparingly |

In resource-limited settings, many of these are unavailable or costly. Warm saline packs, patience with pressure, an omental or muscle patch sutured over a liver or spleen tear, and fibrin glue prepared from cryoprecipitate are cheaper alternatives.`,
        },
        {
          title: 'Postoperative bleeding: a practical algorithm',
          content: `Postoperative bleeding is classified by timing. **Primary haemorrhage** occurs during surgery. **Reactionary haemorrhage** occurs within about 24 hours, as blood pressure rises, vasospasm relaxes, a ligature slips or a clot is dislodged by coughing. **Secondary haemorrhage** occurs about 7–14 days later and is usually caused by infection eroding a vessel, classically after tonsillectomy, in infected wounds or in a pancreatic or anastomotic leak eroding a major artery.

### Step-by-step approach

1. Assess and resuscitate: airway, breathing, circulation; two large-bore cannulas; blood for full blood count, coagulation profile, fibrinogen, group and cross-match, and blood gas with lactate and ionised calcium.
2. Look at the wound, drains and dressings, and examine the whole patient: is bleeding localised or from everywhere?
3. Review the drug chart for anticoagulants, antiplatelets and heparin flushes, and the operation note for where bleeding is likely.
4. Correct physiology: warm the patient, correct calcium, and transfuse products guided by results and clinical picture; give tranexamic acid if appropriate.
5. Decide on control: localised bleeding with haemodynamic instability, an expanding haematoma, compromised airway after neck surgery, or a threatened flap needs early return to theatre. After thyroidectomy or neck dissection, an expanding haematoma causing stridor needs the wound opened at the bedside immediately, before transfer.
6. Consider interventional radiology embolisation for selected visceral, pelvic and secondary haemorrhage where available.
7. Document and debrief: what was found, what was done, and whether the cause was technical or haematological.

| Feature | Favours surgical bleeding | Favours coagulopathy |
|---|---|---|
| Site | One wound or drain | Wound, drains, cannula sites, mucosa |
| Character | Brisk, may be bright red and pulsatile | Persistent ooze, non-clotting blood |
| Coagulation tests | Normal or mildly abnormal | Clearly abnormal, low fibrinogen or platelets |
| Response to products | Persists despite correction | Improves with correction |`,
        },
      ],
    },
    {
      title: 'Massive Haemorrhage and Trauma-Induced Coagulopathy',
      content: `Massive haemorrhage is a time-critical emergency in which coagulopathy develops quickly and kills. The modern approach is **damage control resuscitation**: early haemorrhage control, permissive hypotension, early balanced blood products, tranexamic acid, and prevention of hypothermia, acidosis and hypocalcaemia, combined with **damage control surgery**.`,
      subsections: [
        {
          title: 'Pathophysiology',
          content: `The classical "lethal triad" of **hypothermia, acidosis and coagulopathy** describes a vicious cycle: shock causes acidosis and hypothermia, each of which impairs clotting enzymes and platelets, which increases bleeding, which deepens shock. **Hypocalcaemia** is now added to make the "lethal diamond", since ionised calcium is a cofactor in several steps and falls as citrate in transfused products binds it.

Brohi and colleagues showed that about a quarter of severely injured patients are already coagulopathic on arrival, before significant fluid or transfusion. This **acute traumatic coagulopathy** is driven by tissue injury and shock, through activation of protein C, endothelial glycocalyx damage, hyperfibrinolysis and early fibrinogen depletion. It is independently associated with higher mortality. Later, **iatrogenic dilution** from crystalloid and red-cell-only transfusion worsens it. Fibrinogen is the first factor to fall to critical levels in major haemorrhage.`,
        },
        {
          title: 'Recognition and activation',
          content: `Recognise massive haemorrhage early from mechanism, haemodynamics and response to initial fluid, rather than waiting for numbers. The **ABC score** (Assessment of Blood Consumption) awards one point each for penetrating mechanism, systolic BP 90 mmHg or below, heart rate 120/min or above, and a positive FAST; a score of 2 or more predicts the need for massive transfusion.

Every hospital should have a **massive haemorrhage protocol** that one phone call activates, delivering predefined packs of red cells, plasma, and later platelets and cryoprecipitate, with a named coordinator. Uncrossmatched group O blood (O negative for women of childbearing age where possible) is used until group-specific blood is available.`,
        },
        {
          title: 'Blood components and haemostatic products',
          content: `The surgeon who orders blood products should know what each one contains and what it can and cannot correct. Doses below are typical adult starting doses; follow local blood bank guidance.

| Product | Main haemostatic content | Typical adult dose | Main uses and cautions |
|---|---|---|---|
| Red cells | No platelets or functional clotting factors | Titrate to bleeding and haemoglobin | Oxygen delivery only; red cells alone cause dilutional coagulopathy |
| Fresh frozen plasma | All coagulation factors, fibrinogen about 2–3 g/L | 15 mL/kg IV | Multiple factor deficiency with bleeding; must be ABO compatible; risk of TACO and TRALI |
| Cryoprecipitate | Fibrinogen, factor VIII, vWF, factor XIII | About 10 single units (two adult pools) | Fibrinogen below about 1.5 g/L with bleeding (2 g/L in obstetric haemorrhage) |
| Platelets | Functioning platelets | One adult therapeutic dose | Thrombocytopenia or platelet dysfunction with bleeding; stored at room temperature, so highest bacterial risk |
| Fibrinogen concentrate | Purified fibrinogen | Commonly 3–4 g IV, guided by level | Rapid, small volume, virally inactivated; costly and often unavailable |
| Four-factor PCC | Factors II, VII, IX, X | 25–50 IU/kg IV | Warfarin reversal; adjunct for factor Xa inhibitor bleeding; small thrombotic risk |
| Fresh whole blood | Red cells, platelets, plasma factors | Unit by unit | Austere settings where components are lacking; screened donors only |

One adult therapeutic dose of platelets raises the count by roughly 20–40 ×10⁹/L in a patient without consumption; failure to rise suggests ongoing consumption, sepsis, hypersplenism or alloimmunisation. Plasma contains too little fibrinogen to correct severe hypofibrinogenaemia without very large volumes, which is why cryoprecipitate or concentrate is needed when fibrinogen is critically low.`,
        },
        {
          title: 'Damage control resuscitation',
          content: `1. Stop the bleeding. Direct pressure, tourniquets for limb haemorrhage, pelvic binder for pelvic fracture, and rapid transfer to theatre or interventional radiology. No resuscitation strategy compensates for uncontrolled bleeding.
2. Permissive hypotension. In penetrating truncal trauma without head injury, target a systolic pressure of about 80–90 mmHg (or a palpable radial pulse) until bleeding is controlled. In traumatic brain injury aim higher, generally a mean arterial pressure of at least 80 mmHg, to protect cerebral perfusion.
3. Limit crystalloid. Large volumes dilute clotting factors, worsen acidosis and cause oedema and abdominal compartment syndrome.
4. Balanced transfusion. Give plasma and platelets early with red cells, approaching a 1:1:1 ratio. The PROPPR trial compared 1:1:1 with 1:1:2 and found no difference in 24-hour or 30-day mortality overall, but more patients in the 1:1:1 group achieved haemostasis and fewer died of exsanguination in the first 24 hours.
5. Tranexamic acid. Give 1 g IV over 10 minutes within 3 hours of injury, followed by 1 g infused over 8 hours. In CRASH-2 the benefit was greatest when given within 1 hour; given after 3 hours it increased deaths from bleeding, so it must not be started late.
6. Fibrinogen. Replace with cryoprecipitate (or fibrinogen concentrate) to keep fibrinogen above about 1.5–2 g/L; a typical adult dose is two pools (about 10 single units).
7. Platelets. Keep the count above 50 ×10⁹/L in active bleeding, and above 100 ×10⁹/L in traumatic brain injury or ongoing massive bleeding.
8. Calcium. Monitor ionised calcium and keep it above about 1.1 mmol/L, giving 10 mL of 10% calcium chloride or 30 mL of 10% calcium gluconate IV as needed.
9. Temperature. Warm all fluids and blood, use forced-air warming, warm the theatre, and cover the patient. Aim for a core temperature above 36°C.
10. Acidosis. Correct by restoring perfusion, not with bicarbonate.

The European trauma guideline, now in its sixth edition, provides detailed evidence-graded recommendations on all of these, including goal-directed therapy with viscoelastic tests where available.`,
        },
        {
          title: 'Damage control surgery',
          content: `In the exsanguinating patient with deranged physiology, a long definitive operation kills. Damage control surgery has three stages.

| Stage | Location | Aims |
|---|---|---|
| Abbreviated laparotomy | Theatre, about 60–90 minutes | Control haemorrhage (packing, ligation, shunts), control contamination (stapling bowel ends), temporary abdominal closure |
| Physiological restoration | Intensive care, 24–48 hours | Rewarm, correct coagulopathy and acidosis, restore calcium and perfusion |
| Definitive surgery | Theatre, planned relook | Remove packs, restore continuity, definitive vascular repair, formal closure when possible |

Triggers for choosing damage control include core temperature below about 35°C, pH below about 7.2, base deficit worse than about 8 mmol/L, coagulopathy with non-surgical bleeding, need for massive transfusion, and inaccessible major venous injury. The same philosophy applies in obstetric, vascular and orthopaedic emergencies.`,
        },
        {
          title: 'Complications of massive transfusion',
          content: `| Complication | Cause | Prevention and management |
|---|---|---|
| Dilutional coagulopathy | Red cells and crystalloid without plasma, platelets or fibrinogen | Balanced ratios, monitor and replace |
| Hypocalcaemia | Citrate binding of calcium | Monitor ionised calcium, give calcium |
| Hyperkalaemia | Potassium leaks from stored red cells | Use fresher blood when possible, monitor ECG and potassium |
| Hypothermia | Cold products | Blood warmers |
| TACO | Circulatory overload, especially in elderly and cardiac patients | Careful rate, diuretics |
| TRALI | Donor antibodies causing acute lung injury within 6 hours | Supportive ventilation; report to blood bank |
| Acute haemolytic reaction | ABO incompatibility, usually clerical error | Stop transfusion, supportive care; rigorous bedside checks |
| Transfusion-transmitted infection | HIV, hepatitis B and C, syphilis, malaria, bacterial contamination of platelets | Donor screening; recognise that window-period infections still occur |`,
        },
      ],
    },
    {
      title: 'Disseminated Intravascular Coagulation',
      content: `Disseminated intravascular coagulation (DIC) is an acquired syndrome of systemic activation of coagulation, with widespread intravascular fibrin formation, consumption of platelets and coagulation factors, and secondary fibrinolysis. The result is the paradox of microvascular thrombosis with organ dysfunction alongside bleeding. DIC is always secondary to another disease, and the treatment of that disease is the treatment of DIC.`,
      subsections: [
        {
          title: 'Causes and clinical forms',
          content: `| Category | Surgical and obstetric examples |
|---|---|
| Sepsis | Gram-negative and Gram-positive septicaemia, peritonitis, necrotising soft tissue infection, severe malaria |
| Trauma and tissue injury | Major trauma, head injury with brain tissue release, burns, fat embolism, crush injury |
| Obstetric | Placental abruption, amniotic fluid embolism, retained dead fetus, severe pre-eclampsia and HELLP, septic abortion, massive PPH |
| Malignancy | Mucin-secreting adenocarcinomas (pancreas, prostate, stomach), acute promyelocytic leukaemia |
| Vascular | Large aortic aneurysm, giant haemangioma (Kasabach–Merritt phenomenon) |
| Toxins and reactions | Snake envenoming, ABO-incompatible transfusion, severe pancreatitis, heatstroke |

**Acute (decompensated) DIC** presents with bleeding from wounds, drain and venepuncture sites, mucosa and skin, with thrombotic organ damage such as renal failure, lung injury and skin necrosis. **Chronic (compensated) DIC**, as in malignancy or a large aneurysm, may show only laboratory changes or thrombosis.`,
        },
        {
          title: 'The ISTH score and laboratory diagnosis',
          content: `No single test diagnoses DIC. The International Society on Thrombosis and Haemostasis (ISTH) scoring system for overt DIC is used only in a patient with an underlying disorder known to be associated with DIC.

| Parameter | Result | Points |
|---|---|---|
| Platelet count | Above 100 ×10⁹/L | 0 |
| Platelet count | 50–100 ×10⁹/L | 1 |
| Platelet count | Below 50 ×10⁹/L | 2 |
| Fibrin marker (D-dimer or FDP) | No increase | 0 |
| Fibrin marker (D-dimer or FDP) | Moderate increase | 2 |
| Fibrin marker (D-dimer or FDP) | Strong increase | 3 |
| Prolongation of PT | Less than 3 seconds | 0 |
| Prolongation of PT | 3–6 seconds | 1 |
| Prolongation of PT | More than 6 seconds | 2 |
| Fibrinogen | Above 1 g/L | 0 |
| Fibrinogen | 1 g/L or below | 1 |

A total of **5 or more** is compatible with overt DIC; repeat daily. Below 5 suggests, but does not exclude, non-overt DIC, and the score should be repeated in 1–2 days. Serial trends, a falling platelet count and falling fibrinogen are more informative than single values. A blood film may show schistocytes. Fibrinogen is an acute phase reactant and may be normal early in sepsis despite consumption.`,
        },
        {
          title: 'Management',
          content: `1. Treat the cause: drain pus, debride necrotic tissue, give appropriate antibiotics, evacuate the uterus or deliver the baby, give antivenom for snakebite.
2. Support the circulation and oxygenation.
3. Do not treat laboratory numbers alone. Replace components when the patient is bleeding or needs an invasive procedure.
4. Platelets: transfuse to keep above 50 ×10⁹/L in bleeding patients; in non-bleeding patients a threshold of about 10–20 ×10⁹/L is used.
5. Plasma: FFP 15–30 mL/kg for prolonged PT or aPTT with bleeding; PCC may be considered if volume overload is a concern, though it does not replace factor V or fibrinogen.
6. Fibrinogen: cryoprecipitate when fibrinogen is below about 1.5 g/L with bleeding.
7. Heparin: therapeutic heparin is used where thrombosis predominates, such as in purpura fulminans or arterial thrombosis; prophylactic doses for VTE prevention in non-bleeding patients.
8. Tranexamic acid is generally avoided in DIC, because blocking fibrinolysis can worsen microvascular thrombosis, except in specific hyperfibrinolytic states such as trauma and obstetric haemorrhage, where it is indicated.`,
        },
      ],
    },
    {
      title: 'Special Patient Groups',
      content: `Physiology, drug handling and the consequences of bleeding differ across groups, and the examiner will often test exactly these differences.`,
      subsections: [
        {
          title: 'Neonates and children',
          content: `Neonates have low levels of vitamin K-dependent factors and contact factors, so their normal PT and aPTT are longer than in adults; use age-specific reference ranges. Vitamin K deficiency bleeding of the newborn is prevented by **vitamin K 1 mg IM at birth** (0.5 mg in preterm infants). Babies born at home or in facilities without this routine, a common situation in Nigeria, are at risk of bleeding at circumcision or from the umbilical stump.

Circumcision bleeding may be the first sign of haemophilia; a male infant who bleeds persistently after circumcision needs a coagulation screen and factor assays, and family members should be asked about bleeding. Blood volume is about 80–90 mL/kg in neonates and about 70–80 mL/kg in older children, so a loss that looks small can be a large proportion of the circulating volume. Transfusion volumes are calculated by weight; plasma 10–15 mL/kg, platelets 10–15 mL/kg, and cryoprecipitate about 5 mL/kg. Tranexamic acid is used at 10–15 mg/kg in children in elective surgery, and the CRASH-2 regimen has been adapted in paediatric trauma protocols.`,
        },
        {
          title: 'The elderly',
          content: `Older patients are more likely to be on anticoagulants and antiplatelets, to have renal impairment that prolongs DOAC and LMWH action, and to tolerate anaemia and hypotension poorly because of coronary and cerebrovascular disease. They are also at high risk of circulatory overload from transfusion. Falls on anticoagulants produce delayed intracranial haemorrhage, so a low threshold for CT and observation is needed. Frailty, polypharmacy and herbal medicine use should be sought in every preoperative assessment.`,
        },
        {
          title: 'Pregnancy and obstetric haemorrhage',
          content: `Pregnancy is a hypercoagulable state: fibrinogen rises to about 4–6 g/L at term, factors VII, VIII and vWF rise, and fibrinolysis is reduced. A fibrinogen level that would be normal outside pregnancy may be dangerously low in a bleeding woman at term; a level below 2 g/L in postpartum haemorrhage predicts progression to severe bleeding, and most guidelines aim to keep it above 2 g/L.

Postpartum haemorrhage management follows the same principles as trauma: call for help, uterotonics, bimanual compression, tranexamic acid, balanced transfusion, early fibrinogen and source control (balloon tamponade, compression sutures, uterine or internal iliac artery ligation, hysterectomy). The **WOMAN trial** showed that **tranexamic acid 1 g IV**, given within 3 hours of birth, with a second 1 g dose if bleeding continues after 30 minutes or recurs within 24 hours, reduces death due to bleeding, with greatest benefit when given early. Abruption, amniotic fluid embolism and HELLP syndrome cause rapid DIC. For pregnant women on LMWH, planning delivery and neuraxial anaesthesia timing is essential.

Pregnant trauma patients should be tilted or have the uterus displaced to the left after about 20 weeks to relieve aortocaval compression, and should receive group O RhD-negative blood if their group is unknown.`,
        },
        {
          title: 'Patients who decline blood',
          content: `Jehovah's Witnesses usually refuse whole blood, red cells, plasma and platelets, but individual views differ on fractions such as albumin, cryoprecipitate, PCC and cell salvage. A competent adult's informed refusal must be respected and documented after a private, unhurried discussion of exactly what is and is not acceptable. Optimise haemoglobin before surgery with iron and erythropoietin where appropriate, minimise phlebotomy, use meticulous haemostasis, tranexamic acid, staged procedures, and cell salvage in a continuous circuit if acceptable. For children, follow the hospital's legal and ethical procedures, which in most jurisdictions allow life-saving transfusion when parents refuse.`,
        },
      ],
    },
    {
      title: 'Haemostasis in Resource-Limited Settings',
      content: `Much of the literature assumes a blood bank with immediate access to every component, viscoelastic testing and a pharmacy stocked with PCC and specific antidotes. Many Nigerian and West African hospitals have none of these consistently. Good outcomes are still possible if the surgeon plans for the reality.`,
      subsections: [
        {
          title: 'Blood supply and component availability',
          content: `- Know what your blood bank actually has: whether it separates components, whether platelets and cryoprecipitate are produced, and how quickly uncrossmatched blood can be issued.
- Family replacement donation is common, and the time needed to find donors must be built into planning for elective surgery. Ask relatives to donate before major elective operations.
- **Fresh whole blood**, collected and transfused within hours, contains functioning platelets, plasma factors and fibrinogen, and is used in military and austere settings as a balanced product when components are unavailable. A "walking blood bank" of pre-screened donors may be the only source of platelets in a crisis, but it must follow national screening rules for HIV, hepatitis B and C and syphilis.
- Cryoprecipitate can often be produced locally from FFP when concentrates are unavailable.`,
        },
        {
          title: 'Bedside tests and cheap drugs',
          content: `When laboratory turnaround is slow or unavailable, bedside tests help. The **WBCT20** identifies incoagulable blood in snakebite and is a rough indicator of severe coagulopathy in other settings. The **Lee–White clotting time** and clot observation (does a clot form, does it stay intact, does it dissolve within an hour, suggesting fibrinolysis) give crude but useful information.

**Tranexamic acid** is cheap, heat-stable and on the WHO Essential Medicines List. It should be available in every emergency room and labour ward and given early to every bleeding trauma or postpartum patient who meets the criteria. **Vitamin K**, **protamine**, **calcium** and **oxytocin** are similarly cheap and essential.`,
        },
        {
          title: 'Blood conservation strategies',
          content: `- Detect and treat preoperative anaemia, commonly iron deficiency or malaria-related, with oral or IV iron weeks before elective surgery.
- Use tourniquets, adrenaline infiltration, controlled positioning and meticulous diathermy.
- Use tranexamic acid routinely in operations with expected major blood loss.
- Accept restrictive transfusion thresholds (haemoglobin around 7–8 g/dL in stable patients without cardiac disease) rather than transfusing to "normal".
- Intraoperative autotransfusion from a ruptured ectopic pregnancy or a haemoperitoneum without contamination, using simple filtration, has long been practised in low-resource settings where cell salvage machines are absent; it should follow local protocol and avoid contaminated or malignant fields.
- Stage large reconstructive or cancer operations when blood is limited, and refer when the expected loss exceeds what the hospital can safely supply.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Haemostasis has vascular, platelet, coagulation and fibrinolytic phases; the cell-based model (initiation, amplification, propagation on the platelet surface) explains clinical bleeding better than the classical cascade.',
    'Factors II, VII, IX and X and proteins C and S are vitamin K-dependent; this explains warfarin action, the coagulopathy of obstructive jaundice and neonatal vitamin K deficiency bleeding.',
    'A structured bleeding history is a better screen than routine coagulation tests; normal tests do not exclude vWD, platelet dysfunction or factor XIII deficiency.',
    'The PT/INR tests the extrinsic and common pathways and is prolonged first by warfarin and vitamin K deficiency; the aPTT tests the intrinsic and common pathways and is prolonged by heparin and haemophilia.',
    'A mixing study distinguishes a factor deficiency (corrects) from an inhibitor such as heparin, lupus anticoagulant or acquired factor VIII inhibitor (does not correct).',
    'Stop warfarin 5 days before major surgery; bridge only high thrombotic risk patients such as those with mechanical mitral valves or VTE or stroke within 3 months.',
    'DOACs are stopped 1–2 days before surgery (longer for dabigatran in renal impairment) without bridging; reverse dabigatran with idarucizumab and factor Xa inhibitors with andexanet or PCC.',
    'Urgent warfarin reversal is with four-factor PCC plus IV vitamin K 5–10 mg; FFP 15 mL/kg is the slower alternative when PCC is not available.',
    'Never stop antiplatelet therapy in a patient with a recent coronary stent without the cardiologist; defer elective surgery until the minimum dual antiplatelet period is complete.',
    'Damage control resuscitation means haemorrhage control, permissive hypotension (not in head injury), limited crystalloid, balanced 1:1:1 transfusion, early tranexamic acid, fibrinogen replacement, calcium and warming.',
    'Tranexamic acid must be given within 3 hours of trauma or birth; late administration in trauma increases deaths from bleeding.',
    'DIC is always secondary; diagnose with the ISTH score (5 or more is overt DIC) and treat the cause, replacing components only for bleeding or procedures.',
    'In Nigeria, obstructive jaundice, liver disease, sepsis, obstetric haemorrhage and carpet viper envenoming are common causes of acquired coagulopathy; antivenom, not blood products, corrects venom coagulopathy.',
  ],

  examTips: [
    'When asked about tests, always state what each test measures, the factors involved, its normal range, and what prolongs it; examiners expect the PT/aPTT/TT/fibrinogen/platelet pattern table.',
    'In a long case or viva on obstructive jaundice, mention vitamin K 10 mg IV daily for 3 days, checking the PT, hydration to protect the kidneys, and antibiotics before biliary intervention.',
    'For any question on anticoagulated patients, structure your answer as procedural bleeding risk, thrombotic risk, timing of interruption, bridging decision, and timing of resumption.',
    'Quote the landmark trials by name and finding: CRASH-2 (tranexamic acid in trauma, within 3 hours), WOMAN (tranexamic acid in PPH), PROPPR (1:1:1 versus 1:1:2), BRIDGE (no bridging in AF) and PAUSE (DOAC interruption).',
    'In a trauma viva, describe damage control resuscitation and damage control surgery as two linked strategies, and state the physiological triggers (temperature, pH, base deficit, coagulopathy) for abbreviating laparotomy.',
    'Know the classification of postoperative haemorrhage (primary, reactionary, secondary) with timing and causes; it is a perennial short-answer question.',
    'Always relate the answer to local practice: blood availability, family donors, fresh whole blood, tranexamic acid as an essential medicine, and snakebite coagulopathy with the WBCT20.',
  ],

  clinicalPearls: [
    'Pressure timed by the clock for a full 5–10 minutes stops more bleeding than repeated swabbing; resist the urge to look.',
    'A partially divided artery keeps bleeding because it cannot retract and contract; divide it completely between ligatures.',
    'Fibrinogen is the first factor to fall to critical levels in major haemorrhage; check it early and replace it, rather than waiting for the PT to rise.',
    'An isolated prolonged aPTT in an otherwise well patient with no bleeding history is usually lupus anticoagulant or factor XII deficiency; check for heparin contamination from the sampling line first.',
    'After thyroid or neck surgery, an expanding haematoma with stridor is opened at the bedside by cutting the skin and strap muscle sutures; do not wait for theatre.',
    'A snakebite patient with a swollen limb and incoagulable blood needs antivenom, not fasciotomy; true compartment syndrome is uncommon and should be confirmed after the coagulopathy is corrected.',
    'Check the ionised calcium during massive transfusion; hypocalcaemia worsens both coagulopathy and myocardial contractility and is easily corrected.',
    'Bipolar diathermy is safe on digits and the penis; monopolar current can thrombose their end arteries.',
  ],

  commonMistakes: [
    'Ordering routine coagulation screens on every elective patient and then delaying surgery for an isolated mildly prolonged aPTT, while never taking a proper bleeding history.',
    'Giving FFP to "correct" the INR before a minor procedure in a patient with cirrhosis; it seldom corrects the INR, adds volume and raises portal pressure.',
    'Using the INR or aPTT to judge whether a DOAC has worn off; these tests are insensitive, especially to apixaban.',
    'Bridging every patient on warfarin with therapeutic LMWH, which increases bleeding without reducing thromboembolism in most patients with atrial fibrillation.',
    'Stopping clopidogrel and aspirin in a patient with a recent drug-eluting stent without cardiology advice, risking fatal stent thrombosis.',
    'Resuscitating haemorrhagic shock with litres of crystalloid and red cells alone, causing dilutional coagulopathy, hypothermia and acidosis.',
    'Starting tranexamic acid more than 3 hours after injury, when it may increase deaths from bleeding.',
    'Treating a bleeding patient\'s laboratory numbers while ignoring an untied vessel; failing to return a patient with localised bleeding and normal clotting to theatre.',
    'Leaving oxidised cellulose or gelatin sponge packed in a bony foramen or the spinal canal, where swelling can compress nerves or the cord.',
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on haemostasis, blood transfusion and surgery, and trauma.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on hemostasis, surgical bleeding and transfusion.`,
    `Hoffman M, Monroe DM. A cell-based model of hemostasis. Thromb Haemost. 2001;85(6):958–965.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN): an international, randomised, double-blind, placebo-controlled trial. Lancet. 2017;389(10084):2105–2116.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation. N Engl J Med. 2015;373(9):823–833.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant. JAMA Intern Med. 2019;179(11):1469–1478.`,
    `Douketis JD, Spyropoulos AC, Murad MH, et al. Perioperative management of antithrombotic therapy: an American College of Chest Physicians clinical practice guideline. Chest. 2022;162(5):e207–e243.`,
    `Taylor FB, Toh CH, Hoots WK, Wada H, Levi M. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86(5):1327–1330.`,
    `Brohi K, Singh J, Heron M, Coats T. Acute traumatic coagulopathy. J Trauma. 2003;54(6):1127–1130.`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80.`,
    `Srivastava A, Santagostino E, Dougall A, et al. WFH Guidelines for the Management of Hemophilia, 3rd edition. Haemophilia. 2020;26(Suppl 6):1–158.`,
    `World Health Organization. Guidelines for the prevention and clinical management of snakebite in Africa. Brazzaville: WHO Regional Office for Africa; 2010.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old man with a painless obstructive jaundice from a suspected carcinoma of the head of the pancreas is scheduled for ERCP and stenting. His PT is 24 s (control 13 s), aPTT is mildly prolonged, platelets are 240 ×10⁹/L and albumin is normal. Which is the most appropriate step before the procedure?`,
      options: [
        `Transfuse four units of fresh frozen plasma immediately before the procedure`,
        `Give oral vitamin K 10 mg daily for 3 days`,
        `Give vitamin K 10 mg by slow IV injection daily and recheck the PT`,
        `Give four-factor prothrombin complex concentrate 50 IU/kg`,
        `Proceed without correction because the platelet count is normal`,
      ],
      correctAnswer: 2,
      explanation: `Obstructive jaundice prevents absorption of fat-soluble vitamin K, so factors II, VII, IX and X fall and the PT rises first. Parenteral vitamin K, typically 10 mg IV daily for about 3 days, corrects the PT within 24–72 hours if liver synthesis is intact. Oral vitamin K is poorly absorbed without bile salts. FFP and PCC give rapid but short-lived correction and are reserved for emergencies or active bleeding. Proceeding uncorrected ignores a significant coagulopathy, which platelet count does not reflect.`,
    },
    {
      id: 'q2',
      question: `A 4-year-old boy is referred after persistent bleeding from a dental extraction site. He had prolonged bleeding after circumcision in infancy, and has had two swollen, painful knees after minor falls. His maternal uncle had similar problems. Platelet count and PT are normal; aPTT is prolonged. What is the most likely diagnosis?`,
      options: [
        `Haemophilia A`,
        `Von Willebrand disease type 1`,
        `Immune thrombocytopenia`,
        `Factor VII deficiency`,
        `Glanzmann thrombasthenia`,
      ],
      correctAnswer: 0,
      explanation: `Haemarthroses, circumcision bleeding, an affected maternal uncle (X-linked inheritance) and an isolated prolonged aPTT point to haemophilia, and haemophilia A (factor VIII deficiency) is four to five times commoner than B. Type 1 vWD mainly causes mucocutaneous bleeding, rarely haemarthrosis, and is autosomal. ITP would lower the platelet count. Factor VII deficiency prolongs the PT, not the aPTT. Glanzmann thrombasthenia causes mucocutaneous bleeding with normal clotting tests and is autosomal recessive.`,
    },
    {
      id: 'q3',
      question: `A 55-year-old woman with atrial fibrillation (moderate stroke risk, no previous stroke) on warfarin with a stable INR of 2.5 is booked for an elective open incisional hernia repair with mesh. What is the most appropriate perioperative plan?`,
      options: [
        `Continue warfarin and operate with the INR in the therapeutic range`,
        `Stop warfarin the night before surgery and give FFP in theatre`,
        `Stop warfarin 5 days before and bridge with therapeutic enoxaparin`,
        `Switch warfarin to aspirin 1 week before surgery`,
        `Stop warfarin 5 days before, check INR the day before, and restart warfarin postoperatively without bridging`,
      ],
      correctAnswer: 4,
      explanation: `Open hernia repair with mesh carries enough bleeding risk to justify interruption. Warfarin's long half-life means it is stopped about 5 days before, with an INR check the day before surgery. The BRIDGE trial showed that in atrial fibrillation without very high risk, omitting bridging was non-inferior for thromboembolism and halved major bleeding, so therapeutic enoxaparin is not indicated. Continuing warfarin risks wound haematoma and mesh infection. FFP for elective reversal is inappropriate, and aspirin does not protect against AF stroke adequately.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old man on apixaban 5 mg twice daily for atrial fibrillation is booked for elective right hemicolectomy. His creatinine clearance is 65 mL/min. When should his last dose of apixaban be taken?`,
      options: [
        `On the morning of surgery`,
        `Three days before the day of surgery, giving 2 full days off the drug`,
        `Seven days before surgery, with LMWH bridging`,
        `Five days before surgery, with INR check the day before`,
        `The evening before surgery, with an anti-Xa level on the morning of surgery`,
      ],
      correctAnswer: 1,
      explanation: `Hemicolectomy is high bleeding risk. For factor Xa inhibitors with reasonable renal function, the PAUSE regimen omits the drug for 2 full days before surgery, meaning the last dose falls 3 days before the operation day, without bridging or routine testing. Taking it the evening before or morning of surgery leaves significant anticoagulant effect. A 7-day interruption with LMWH bridging is unnecessary for a short half-life drug and increases bleeding. INR checks are a warfarin strategy and are insensitive to apixaban.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old man is brought in 50 minutes after a motorcycle crash with a fractured pelvis and a positive FAST. BP is 78/50 mmHg and pulse 132/min. A massive haemorrhage protocol is activated. Which intervention, started now, has the strongest trial evidence for reducing death from bleeding?`,
      options: [
        `Recombinant factor VIIa 90 micrograms/kg IV`,
        `Two litres of warmed crystalloid as a rapid bolus`,
        `Fresh frozen plasma 15 mL/kg before any red cells`,
        `Tranexamic acid 1 g IV over 10 minutes followed by 1 g over 8 hours`,
        `Desmopressin 0.3 micrograms/kg IV`,
      ],
      correctAnswer: 3,
      explanation: `CRASH-2 showed that tranexamic acid given within 3 hours of injury reduces death due to bleeding, with the greatest benefit within the first hour, so it should be given now. Recombinant factor VIIa has not reduced mortality in trauma trials and carries thrombotic risk. Large crystalloid boluses cause dilutional coagulopathy and acidosis. Plasma is given with red cells in a balanced ratio, not instead of them. Desmopressin has no established role in trauma coagulopathy without a specific platelet defect.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old farmer from northern Nigeria is admitted 8 hours after a snakebite on the foot. The leg is swollen to the knee and he is bleeding from his gums. Blood placed in a clean dry glass tube has not clotted after 20 minutes. What is the most appropriate definitive treatment of his coagulopathy?`,
      options: [
        `Appropriate antivenom, repeated until the blood clots`,
        `Fresh frozen plasma and cryoprecipitate until the clotting test normalises`,
        `Urgent fasciotomy of the leg to relieve pressure`,
        `Intravenous vitamin K 10 mg`,
        `Tranexamic acid 1 g IV`,
      ],
      correctAnswer: 0,
      explanation: `A positive 20-minute whole blood clotting test after a carpet viper bite indicates venom-induced consumption coagulopathy. Antivenom neutralises the circulating procoagulant toxins and is repeated, with repeat clotting tests, until coagulability returns. Blood products alone are consumed by persisting venom and give only transient benefit. Fasciotomy in an incoagulable patient is dangerous and rarely needed. Vitamin K does not address consumption of factors, and tranexamic acid does not treat the underlying procoagulant venom activity.`,
    },
    {
      id: 'q7',
      question: `A 35-year-old woman is found to have an isolated prolonged aPTT of 58 s (normal 25–35 s) on routine preoperative tests before a laparoscopic cholecystectomy. She has had two vaginal deliveries and a dental extraction without problems. The PT and platelet count are normal. A 1:1 mixing study does not correct the aPTT. What is the most likely cause?`,
      options: [
        `Haemophilia A carrier state`,
        `Factor XII deficiency`,
        `Lupus anticoagulant`,
        `Vitamin K deficiency`,
        `Von Willebrand disease type 3`,
      ],
      correctAnswer: 2,
      explanation: `Failure of the mixing study to correct indicates an inhibitor rather than a deficiency. In a woman with no bleeding history, the commonest inhibitor is lupus anticoagulant, which prolongs phospholipid-dependent tests in vitro but predisposes to thrombosis, not bleeding. Factor XII deficiency and haemophilia carrier state are deficiencies that would correct on mixing. Vitamin K deficiency prolongs the PT first. Type 3 vWD causes severe lifelong bleeding and would have declared itself at delivery.`,
    },
    {
      id: 'q8',
      question: `A 68-year-old man on dabigatran 150 mg twice daily presents with a perforated duodenal ulcer and needs laparotomy within the hour. His last dose was 4 hours ago and his thrombin time is markedly prolonged. Which agent is most appropriate to reverse his anticoagulation?`,
      options: [
        `Protamine sulphate`,
        `Vitamin K 10 mg IV`,
        `Andexanet alfa`,
        `Fresh frozen plasma 15 mL/kg`,
        `Idarucizumab 5 g IV`,
      ],
      correctAnswer: 4,
      explanation: `Idarucizumab is a humanised antibody fragment that binds dabigatran with very high affinity and reverses its effect within minutes, so 5 g IV is the specific antidote before emergency surgery. Protamine reverses heparin, not direct thrombin inhibitors. Vitamin K reverses warfarin only. Andexanet alfa is a decoy factor Xa designed for factor Xa inhibitors. FFP does not neutralise dabigatran, and haemodialysis is the alternative if idarucizumab is unavailable.`,
    },
    {
      id: 'q9',
      question: `A 58-year-old man had a drug-eluting coronary stent inserted 6 weeks ago and is on aspirin and clopidogrel. He is now found to have a symptomatic but non-obstructing inguinal hernia and asks for repair. What is the best advice?`,
      options: [
        `Stop both antiplatelet drugs 7 days before and operate next week`,
        `Defer the hernia repair until the recommended dual antiplatelet period is complete, in consultation with his cardiologist`,
        `Stop clopidogrel and continue aspirin, and operate next week`,
        `Replace both drugs with therapeutic enoxaparin and operate`,
        `Operate now under spinal anaesthesia without stopping either drug`,
      ],
      correctAnswer: 1,
      explanation: `An elective, non-urgent hernia repair should be deferred until the minimum dual antiplatelet therapy period after a drug-eluting stent is completed, usually at least 6 months, because early interruption risks stent thrombosis with high mortality. Stopping both drugs, or clopidogrel alone, exposes him to that risk for a non-essential operation. LMWH does not protect against stent thrombosis. Neuraxial anaesthesia on dual antiplatelet therapy carries a risk of spinal haematoma and is contraindicated.`,
    },
    {
      id: 'q10',
      question: `A 26-year-old man underwent laparotomy for multiple gunshot wounds. After 18 units of red cells, 6 of plasma and crystalloid, the field is oozing everywhere. Temperature is 34.2°C, pH 7.08, base deficit 13 mmol/L. Major vessels have been controlled. What is the most appropriate next step?`,
      options: [
        `Complete definitive bowel anastomoses and close the abdomen`,
        `Continue operating while transfusing more red cells`,
        `Give recombinant factor VIIa and proceed with definitive repair`,
        `Pack the abdomen, close temporarily and transfer to intensive care for rewarming and correction of coagulopathy`,
        `Give sodium bicarbonate to correct the pH and then perform anastomoses`,
      ],
      correctAnswer: 3,
      explanation: `Hypothermia, acidosis and coagulopathy (the lethal triad) after massive transfusion are classical triggers for damage control surgery. Packing, temporary closure and physiological restoration in intensive care, followed by planned relook, improves survival. Definitive anastomoses in this state are likely to fail and prolong operating time. More red cells alone worsen dilution. Factor VIIa works poorly in hypothermia and acidosis. Bicarbonate treats a number, whereas acidosis is corrected by restoring perfusion.`,
    },
    {
      id: 'q11',
      question: `A 34-year-old woman has a massive postpartum haemorrhage after a placental abruption with an intrauterine death. She is oozing from cannula sites. Platelets are 42 ×10⁹/L, PT is prolonged by 7 s, fibrinogen is 0.8 g/L and D-dimer is strongly raised. What is her ISTH overt DIC score?`,
      options: [
        `5`,
        `8`,
        `6`,
        `7`,
        `4`,
      ],
      correctAnswer: 1,
      explanation: `Using the ISTH score: platelets below 50 ×10⁹/L score 2, a strong rise in D-dimer scores 3, PT prolonged by more than 6 seconds scores 2, and fibrinogen of 1 g/L or below scores 1, giving a total of 8. A score of 5 or more is compatible with overt DIC. Lower totals arise from missing one of the components, for example scoring D-dimer as moderate (2) or the PT prolongation as 3–6 seconds (1).`,
    },
    {
      id: 'q12',
      question: `A 40-year-old woman is having a mastectomy. She has a history of heavy menstrual bleeding since menarche and nosebleeds, and her mother has similar problems. Tests show a mildly prolonged aPTT, normal platelets, low vWF antigen and activity, and a good response to a test dose of desmopressin. Which complication of desmopressin should be specifically monitored after the operation?`,
      options: [
        `Hyperkalaemia`,
        `Thrombocytosis`,
        `Hypercalcaemia`,
        `Hypoglycaemia`,
        `Hyponatraemia`,
      ],
      correctAnswer: 4,
      explanation: `This woman has type 1 von Willebrand disease, which responds to desmopressin by release of stored vWF and factor VIII. Desmopressin is a vasopressin analogue with antidiuretic action, so it causes water retention and dilutional hyponatraemia, which can lead to seizures, especially with liberal IV fluids or repeated doses. Fluid restriction and sodium monitoring are therefore required. It does not cause hyperkalaemia, hypercalcaemia or hypoglycaemia, and in type 2B vWD it may cause thrombocytopenia rather than thrombocytosis.`,
    },
    {
      id: 'q13',
      question: `A 22-year-old man is in the emergency room after a stab wound to the abdomen. BP is 82/50 mmHg, he is alert, and there is no head injury. He is being prepared for laparotomy. What is the most appropriate target for resuscitation until bleeding is surgically controlled?`,
      options: [
        `Systolic blood pressure of about 80–90 mmHg using blood products`,
        `Normal blood pressure using crystalloid boluses`,
        `Mean arterial pressure of at least 90 mmHg using vasopressors`,
        `Haemoglobin of 12 g/dL before transfer to theatre`,
        `Urine output of 1 mL/kg/h before transfer to theatre`,
      ],
      correctAnswer: 0,
      explanation: `In penetrating truncal trauma without head injury, permissive hypotension with a systolic pressure of about 80–90 mmHg limits further bleeding and clot disruption until surgical control, and resuscitation should use blood products. Restoring normal pressure with crystalloid increases bleeding and dilutes clotting factors. Vasopressors to high targets are not recommended in haemorrhagic shock. Waiting for a haemoglobin or urine output target delays definitive haemorrhage control, which is the priority.`,
    },
    {
      id: 'q14',
      question: `During a long liver resection, a 55-year-old woman develops diffuse bleeding. A ROTEM shows a normal clotting time, a reduced maximum clot firmness, and a markedly reduced fibrin-specific (platelet-inhibited) clot firmness. Platelet count is 160 ×10⁹/L. Which product is most indicated?`,
      options: [
        `Platelet transfusion`,
        `Fresh frozen plasma`,
        `Protamine sulphate`,
        `Cryoprecipitate or fibrinogen concentrate`,
        `Prothrombin complex concentrate`,
      ],
      correctAnswer: 3,
      explanation: `A reduced overall clot firmness with a low fibrin-specific firmness indicates that the weak clot is due to lack of fibrinogen, not platelets, so fibrinogen replacement with cryoprecipitate or concentrate is indicated. Platelet transfusion is appropriate when the fibrin-specific test is normal but overall firmness is low. A normal clotting time means coagulation factor initiation is adequate, so FFP and PCC are not first choices. Protamine reverses heparin, which would prolong the clotting time.`,
    },
    {
      id: 'q15',
      question: `A 60-year-old man is having a palmar fasciectomy. The surgeon needs to coagulate small bleeding vessels in the digit close to the neurovascular bundle. Which haemostatic method is most appropriate?`,
      options: [
        `Monopolar diathermy in coagulation mode`,
        `Monopolar diathermy in cutting mode`,
        `Bipolar diathermy`,
        `Topical thrombin injected into the vessel`,
        `Bone wax pressed on the bleeding point`,
      ],
      correctAnswer: 2,
      explanation: `Bipolar diathermy confines current between the forceps tips, giving precise coagulation with limited spread, and is safe in digits and other end-artery appendages. Monopolar current passes through the narrow digit to the return plate, with risk of thrombosis of the digital arteries and nerve injury, regardless of mode. Topical thrombin must never enter a vessel because it can cause thrombosis and embolism. Bone wax is for bleeding bone surfaces, not soft-tissue vessels.`,
    },
    {
      id: 'q16',
      question: `A 64-year-old man with a mechanical mitral valve on warfarin needs an elective total knee replacement. His INR is 3.0. Which is the most appropriate anticoagulation plan?`,
      options: [
        `Continue warfarin at the usual dose through surgery`,
        `Stop warfarin 5 days before without bridging and restart a week after surgery`,
        `Switch to apixaban for 2 weeks before surgery`,
        `Stop warfarin 2 days before and give vitamin K on the morning of surgery`,
        `Stop warfarin 5 days before, bridge with therapeutic LMWH, and resume LMWH and warfarin after surgery once haemostasis is secure`,
      ],
      correctAnswer: 4,
      explanation: `A mechanical mitral valve carries high thrombotic risk, so bridging with therapeutic LMWH is indicated when warfarin is stopped 5 days before major surgery, with the last LMWH dose about 24 hours before and resumption after haemostasis is secure. Continuing warfarin is unacceptable for a knee arthroplasty. Stopping without bridging, with delayed resumption, risks valve thrombosis. DOACs are contraindicated with mechanical heart valves. A 2-day interruption with vitamin K is unreliable and leaves no protection plan.`,
    },
    {
      id: 'q17',
      question: `A 29-year-old woman bleeds heavily 40 minutes after a vaginal delivery in a general hospital. Uterotonics have been given, bimanual compression is in progress, and blood has been requested. Which additional drug and regimen is supported by the WOMAN trial?`,
      options: [
        `Recombinant factor VIIa 90 micrograms/kg IV`,
        `Tranexamic acid 1 g IV, with a second 1 g if bleeding continues after 30 minutes`,
        `Desmopressin 0.3 micrograms/kg IV`,
        `Tranexamic acid 1 g orally three times daily for 5 days`,
        `Vitamin K 10 mg IV`,
      ],
      correctAnswer: 1,
      explanation: `The WOMAN trial showed that tranexamic acid 1 g IV, given within 3 hours of birth, reduced death due to bleeding in postpartum haemorrhage, with a second 1 g dose if bleeding continues after 30 minutes or restarts within 24 hours. Earlier administration gave greater benefit. Factor VIIa is a last-resort agent with thrombotic risk. Desmopressin and vitamin K have no role without a specific defect. Oral tranexamic acid is too slow and was not the trial regimen.`,
    },
    {
      id: 'q18',
      question: `Two hours after total thyroidectomy, a 48-year-old woman becomes distressed with stridor. The neck is tensely swollen beneath the dressing. Oxygen saturation is falling. What is the most appropriate immediate action?`,
      options: [
        `Open the skin and strap muscle sutures at the bedside to evacuate the haematoma`,
        `Arrange an urgent ultrasound of the neck`,
        `Give nebulised adrenaline and IV dexamethasone`,
        `Check coagulation tests and give tranexamic acid`,
        `Book the next available theatre slot for re-exploration`,
      ],
      correctAnswer: 0,
      explanation: `A tense neck haematoma with stridor after thyroidectomy is a reactionary haemorrhage compressing the airway, largely through venous congestion and laryngeal oedema. The life-saving step is immediate bedside opening of the wound, including the strap muscle layer, to decompress the haematoma, followed by formal re-exploration in theatre. Imaging, nebulisers, steroids and coagulation tests waste time. Waiting for theatre risks complete airway obstruction and death.`,
    },
    {
      id: 'q19',
      question: `A 50-year-old man on a therapeutic unfractionated heparin infusion (1,000 units/hour) for a pulmonary embolism needs emergency laparotomy for a perforated viscus. The infusion is stopped now. Approximately how much protamine sulphate is needed to neutralise the heparin given in the last 2–3 hours?`,
      options: [
        `5 mg`,
        `10 mg`,
        `25 mg`,
        `50 mg`,
        `100 mg`,
      ],
      correctAnswer: 2,
      explanation: `Protamine neutralises about 100 units of heparin per 1 mg, and only heparin given in the preceding 2–3 hours needs to be considered because of its short half-life. At 1,000 units per hour, roughly 2,000–3,000 units remain, needing about 20–30 mg, so 25 mg is closest. Smaller doses under-reverse. The maximum single dose is 50 mg, and excess protamine itself has anticoagulant effects and causes hypotension, so 100 mg is unsafe.`,
    },
    {
      id: 'q20',
      question: `Ten days after a radical neck dissection complicated by wound infection, a 57-year-old man suddenly bleeds bright red blood from the neck wound. What type of haemorrhage is this and what is the commonest underlying cause?`,
      options: [
        `Primary haemorrhage caused by an unligated vessel`,
        `Reactionary haemorrhage caused by a slipped ligature`,
        `Reactionary haemorrhage caused by rising blood pressure after anaesthesia`,
        `Secondary haemorrhage caused by infection eroding a vessel wall`,
        `Secondary haemorrhage caused by an undiagnosed haemophilia`,
      ],
      correctAnswer: 3,
      explanation: `Secondary haemorrhage occurs about 7–14 days after surgery and is classically caused by infection eroding a vessel; after neck dissection with infection the carotid artery is at risk of blow-out. Primary haemorrhage occurs during the operation. Reactionary haemorrhage occurs within about 24 hours, from slipped ligatures, dislodged clots or rising blood pressure. An undiagnosed coagulopathy would usually declare itself earlier and would not explain sudden bleeding at day 10 from an infected wound.`,
    },
    {
      id: 'q21',
      question: `A 70-year-old woman with cirrhosis from chronic hepatitis B needs an ultrasound-guided paracentesis. Her INR is 1.9, platelets 85 ×10⁹/L and fibrinogen 2.1 g/L. She has no active bleeding. What is the most appropriate approach?`,
      options: [
        `Transfuse FFP 15 mL/kg to bring the INR below 1.5 before the procedure`,
        `Give four-factor PCC 25 IU/kg before the procedure`,
        `Transfuse one adult dose of platelets before the procedure`,
        `Proceed without routine correction of the INR`,
        `Cancel the procedure until the INR normalises with vitamin K`,
      ],
      correctAnswer: 3,
      explanation: `In cirrhosis, haemostasis is rebalanced: falls in procoagulant factors are matched by falls in natural anticoagulants, and the INR does not predict procedural bleeding. Paracentesis is a low-risk procedure that can proceed without correction. FFP rarely corrects the INR, adds volume and raises portal pressure. PCC carries thrombotic risk without proven benefit here. A platelet count of 85 ×10⁹/L is adequate, and waiting for vitamin K to normalise a synthetic defect is unlikely to work.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old man with severe haemophilia A needs an open reduction of a fractured femur. He weighs 70 kg and his baseline factor VIII is below 1 IU/dL. Approximately what dose of factor VIII concentrate is needed to raise his level to about 100 IU/dL before surgery?`,
      options: [
        `700 IU`,
        `1,750 IU`,
        `3,500 IU`,
        `7,000 IU`,
        `14,000 IU`,
      ],
      correctAnswer: 2,
      explanation: `Each IU/kg of factor VIII raises the plasma level by about 2 IU/dL. To raise the level by 100 IU/dL needs about 50 IU/kg, which for 70 kg is about 3,500 IU. The 7,000 IU figure applies the factor IX recovery (1 IU/dL per IU/kg) wrongly to factor VIII, and 14,000 IU doubles that error. Lower doses produce inadequate levels for major orthopaedic surgery. An inhibitor screen must precede surgery, and trough levels are monitored afterwards.`,
    },
    {
      id: 'q23',
      question: `A 47-year-old man admitted with a perforated appendix and generalised peritonitis develops new thrombosis of the femoral vein on the seventh day. He has been on prophylactic unfractionated heparin since admission. His platelet count has fallen from 280 to 95 ×10⁹/L. What is the most appropriate management?`,
      options: [
        `Switch to therapeutic enoxaparin`,
        `Continue unfractionated heparin at a therapeutic dose`,
        `Transfuse platelets and continue heparin`,
        `Stop heparin and start warfarin immediately`,
        `Stop all heparin and start a non-heparin anticoagulant such as argatroban or fondaparinux`,
      ],
      correctAnswer: 4,
      explanation: `A fall in platelets of more than 50% around 5–10 days after starting heparin with new thrombosis strongly suggests heparin-induced thrombocytopenia, a prothrombotic immune disorder. All heparin, including LMWH and flushes, must stop, and a non-heparin anticoagulant is started while antibody tests are sent. LMWH cross-reacts with HIT antibodies. Platelet transfusion may worsen thrombosis. Warfarin started alone in acute HIT can cause venous limb gangrene through early protein C depletion.`,
    },
    {
      id: 'q24',
      question: `During an open splenectomy for trauma, the surgeon notes persistent low-pressure oozing from the raw surface of the pancreatic tail and the diaphragm, after all named vessels have been ligated. Coagulation tests are normal. Which is the most appropriate next step?`,
      options: [
        `Apply firm pressure with a warm pack for a timed 10 minutes, then use a topical haemostatic agent if ooze persists`,
        `Transfuse two units of fresh frozen plasma`,
        `Give recombinant factor VIIa`,
        `Close the abdomen and rely on postoperative drains`,
        `Apply monopolar diathermy at maximum power across the pancreatic surface`,
      ],
      correctAnswer: 0,
      explanation: `Diffuse low-pressure ooze from raw surfaces with normal coagulation tests is best managed with timed pressure using warm packs, followed by topical agents such as oxidised cellulose or fibrin sealant if needed. Plasma and factor VIIa treat a coagulopathy that is not present. Closing with active ooze risks reactionary haemorrhage. High-power monopolar diathermy on the pancreas risks pancreatic injury, necrosis and fistula, and it is not appropriate for a broad surface ooze.`,
    },
    {
      id: 'q25',
      question: `A 25-year-old man needs urgent laparotomy for a ruptured spleen at a district hospital without platelet or cryoprecipitate production. After four units of stored red cells and two of FFP, he has diffuse oozing and a platelet count of 38 ×10⁹/L. Pre-screened relatives are available. What is the most appropriate source of platelets and fibrinogen?`,
      options: [
        `Further units of stored red cells`,
        `Fresh whole blood from screened donors, transfused soon after collection`,
        `Albumin 20% infusion`,
        `Hydroxyethyl starch to restore volume`,
        `Desmopressin 0.3 micrograms/kg IV`,
      ],
      correctAnswer: 1,
      explanation: `Fresh whole blood, collected from screened donors and transfused within hours, contains functioning platelets, fibrinogen and clotting factors, making it a practical balanced product where components are unavailable. Stored red cells lack platelets and factors and worsen dilution. Albumin and starches add volume without clotting function, and starches further impair coagulation and kidney function. Desmopressin is not a substitute for absent platelets in dilutional thrombocytopenia.`,
    },
  ],
};

export default article;
