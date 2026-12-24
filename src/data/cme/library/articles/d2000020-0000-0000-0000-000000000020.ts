import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Haemostasis in Surgery: Physiology, Bleeding Risk and Control of Haemorrhage`,

  overview: `Every operation is a controlled injury. The surgeon divides skin, fat, muscle and vessels, and the patient survives because a finely balanced system seals the cut vessels within minutes, keeps the rest of the circulation fluid, and later dissolves the clot once the wound has healed. When that system works, the surgeon's task is simply to deal with vessels too large for it to manage. When it fails, because of an inherited disorder, an anticoagulant tablet, liver disease, sepsis, massive blood loss or a snake bite, even a trivial procedure can become a fight for the patient's life.

Haemorrhage remains one of the commonest preventable causes of death after injury and surgery worldwide. Bleeding accounts for a large share of early trauma deaths, and post-partum haemorrhage is the leading single cause of maternal death worldwide and is consistently reported among the leading causes in Nigeria. In our own practice the problem is sharpened by late presentation, shortages of blood and blood components, the frequent absence of cryoprecipitate, platelets and factor concentrates outside tertiary centres, dependence on family replacement donors, and the widespread and often undisclosed use of herbal preparations. A surgeon who understands haemostasis can anticipate bleeding, prepare for it, prevent much of it with good technique and cheap drugs such as tranexamic acid, and manage the rest with calm, organised action.

This lecture is built for the Surgery 2 student, the house officer and the junior resident preparing for the Part I examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It begins with the physiology of normal haemostasis, including the modern cell-based model of coagulation, natural anticoagulants and fibrinolysis. It then classifies surgical bleeding, describes the inherited and acquired bleeding disorders that matter to the surgeon, and sets out how to assess bleeding risk before operation and how to interpret coagulation tests. The middle of the lecture deals with the peri-operative management of anticoagulant and antiplatelet drugs and their reversal. The operative heart of the lecture covers mechanical and thermal methods of haemostasis, energy devices, topical haemostatic agents and systemic drugs. We then deal with massive haemorrhage, damage control and blood transfusion, recognition and management of post-operative bleeding, special groups (children, the elderly, pregnancy and patients who decline blood), and practical haemostasis in a resource-limited hospital.`,

  learningObjectives: [
    `Describe the vascular, platelet and coagulation phases of normal haemostasis, contrast the classical cascade with the cell-based model, and explain the roles of natural anticoagulants and fibrinolysis.`,
    `Classify surgical bleeding by cause (surgical versus haemostatic failure) and by timing (primary, reactionary and secondary haemorrhage), and give the typical causes of each.`,
    `Take a focused bleeding history, decide which patients need pre-operative coagulation testing, and interpret the platelet count, PT/INR, APTT, fibrinogen, mixing studies and viscoelastic tests.`,
    `Plan the peri-operative management of patients with haemophilia, von Willebrand disease, liver disease, renal failure and thrombocytopenia, and of patients taking warfarin, heparins, direct oral anticoagulants and antiplatelet drugs, including urgent reversal.`,
    `Select and apply appropriate mechanical, thermal and topical methods of haemostasis, and use energy devices safely.`,
    `Recognise and grade haemorrhagic shock, activate and run a massive transfusion protocol, and apply the principles of damage control surgery and resuscitation.`,
    `Use tranexamic acid, desmopressin, vitamin K, protamine and prothrombin complex concentrate in correct indications and doses.`,
    `Recognise post-operative bleeding early, distinguish surgical from coagulopathic bleeding, and decide when to return to theatre.`,
    `Adapt haemostatic practice to children, the elderly, pregnant women, patients who decline transfusion, and hospitals with limited blood and laboratory support.`,
  ],

  sections: [
    {
      title: `Definitions and Surgical Importance`,
      content: `**Haemostasis** is the arrest of bleeding from an injured vessel by the combined action of the vessel wall, platelets and plasma coagulation proteins, while blood remains fluid in the uninjured circulation. **Surgical haemostasis** is the deliberate control of bleeding during and after an operation by mechanical, thermal, chemical and pharmacological means. **Coagulopathy** is any disorder of the clotting system that impairs haemostasis, whether inherited or acquired. **Haemorrhage** is the escape of blood from the vascular compartment, and **massive haemorrhage** is bleeding severe enough to need replacement of a large fraction of the blood volume in a short time.

Good haemostasis matters for reasons beyond the volume of blood lost. A dry field lets the surgeon see anatomy, avoid injury to nerves, ducts and ureters, and operate faster. Blood left behind forms haematoma, which is an excellent culture medium, separates tissue planes, compresses flaps, raises tension on suture lines and delays healing. Every unit of blood transfused carries immunological, infective and logistic cost. Return to theatre for bleeding increases morbidity, length of stay and mortality.`,
      subsections: [
        {
          title: `Why the surgeon must understand haemostasis`,
          content: `- Most bleeding during and after surgery is **surgical**: a vessel that was not secured or a ligature that slipped. It is cured by the surgeon, not the haematologist.
- A minority is **haemostatic failure**: the patient cannot form or keep a clot. It is cured by correcting the defect, and re-operation without correction only adds new wounds.
- The two often coexist. Prolonged surgical bleeding causes consumption, dilution, hypothermia and acidosis, which in turn cause coagulopathy, so a surgical problem becomes a medical one if it is not controlled early.
- Many bleeding disorders are first discovered by a surgeon: a boy who bleeds after circumcision, a woman who oozes after dental extraction, an adult who bleeds after tonsillectomy.
- Modern surgical patients are older and many take anticoagulant or antiplatelet drugs, so peri-operative drug management is now routine work for every surgical team.`,
        },
        {
          title: `The burden of bleeding`,
          content: `Globally, haemorrhage is a leading cause of death in the first hours after injury, and a substantial proportion of these deaths are judged preventable with earlier control of bleeding and better resuscitation. Post-partum haemorrhage remains the leading direct cause of maternal death in sub-Saharan Africa, which is why the World Health Organization prioritises uterotonics and tranexamic acid. In Nigerian surgical practice the common clinical scenarios include road traffic and gunshot trauma, ruptured ectopic pregnancy, bleeding peptic ulcer, haemorrhage from advanced malignancy, venom-induced coagulopathy after carpet viper bites in the savannah regions, and bleeding in patients with liver disease from chronic hepatitis B. Reliable national figures for surgical blood loss and transfusion outcomes are limited, so local audit is valuable and every unit should know its own data.`,
        },
      ],
    },
    {
      title: `Physiology of Normal Haemostasis`,
      content: `Haemostasis is traditionally described in phases: the vascular response, primary haemostasis (the platelet plug), secondary haemostasis (fibrin formation), and finally fibrinolysis and repair. In reality these overlap in time and space, and they take place on cell surfaces rather than in free plasma.`,
      subsections: [
        {
          title: `The vessel wall and vascular response`,
          content: `Healthy endothelium is actively anticoagulant. It expresses thrombomodulin and heparan sulphate, releases prostacyclin and nitric oxide (which inhibit platelets and dilate vessels), and secretes tissue plasminogen activator. When a vessel is cut, smooth muscle contracts by reflex and by local release of thromboxane A2 and endothelin. Arteries that are cut transversely retract and constrict, which is why a completely divided artery may bleed less than one that is partially divided and held open. Injury exposes subendothelial collagen and tissue factor, which are the triggers for platelets and coagulation respectively.

Vascular disorders such as scurvy, prolonged corticosteroid use, Ehlers–Danlos syndrome, senile purpura and hereditary haemorrhagic telangiectasia cause bleeding with normal coagulation tests, a pattern worth remembering.`,
        },
        {
          title: `Primary haemostasis: the platelet plug`,
          content: `Platelets are anucleate fragments of megakaryocytes. The normal count is 150–400 × 10^9/L and the lifespan is 7–10 days, a figure that explains how long irreversible antiplatelet drugs act.

1. Adhesion: under high shear, von Willebrand factor (vWF) binds exposed collagen and captures platelets through glycoprotein Ib/IX/V. Platelets also bind collagen directly through glycoprotein VI and integrin α2β1.
2. Activation: platelets change shape, release granule contents (ADP, serotonin, calcium, vWF, fibrinogen, factor V) and synthesise thromboxane A2 through cyclo-oxygenase 1 (COX-1). Negatively charged phospholipid (phosphatidylserine) is exposed on the surface, which becomes the stage for coagulation.
3. Aggregation: activated glycoprotein IIb/IIIa binds fibrinogen and vWF, linking platelets together into a loose plug.

Defects of primary haemostasis (low or dysfunctional platelets, von Willebrand disease, aspirin) cause immediate bleeding from skin and mucosa: petechiae, bruising, epistaxis, gum bleeding, menorrhagia and oozing from wound edges as soon as the knife cuts.`,
        },
        {
          title: `The classical coagulation cascade`,
          content: `The cascade model, derived from test-tube experiments, divides coagulation into three pathways. It no longer describes how clotting occurs in the body, but it remains the best way to understand laboratory tests.

| Pathway | Factors | Trigger | Laboratory test |
|---|---|---|---|
| Extrinsic | Tissue factor, VII | Tissue factor exposed by injury | PT / INR |
| Intrinsic | XII, XI, IX, VIII (with prekallikrein, HMWK) | Contact with negatively charged surface | APTT |
| Common | X, V, II (prothrombin), I (fibrinogen) | Xa formed by either pathway | Both PT and APTT; thrombin time for fibrinogen |
| Stabilisation | XIII | Thrombin | Not detected by routine tests |

The vitamin K dependent factors are II, VII, IX and X, together with the natural anticoagulants protein C and protein S. Factor VII has the shortest half-life (about 6 hours), so the PT is the first test to prolong when vitamin K is lacking or warfarin is started, and the first to correct when vitamin K is given.`,
        },
        {
          title: `The cell-based model of coagulation`,
          content: `The cell-based model explains why haemophilia causes severe bleeding even though the extrinsic pathway is intact, and why factor XII deficiency causes no bleeding at all. Coagulation proceeds in three overlapping phases on cell surfaces.

1. Initiation: on tissue factor bearing cells (fibroblasts, activated monocytes) outside the vessel, tissue factor binds factor VIIa and activates small amounts of factors X and IX. Xa with Va generates a small amount of thrombin, which is not enough to form a stable clot.
2. Amplification: this trace of thrombin activates platelets, releases factor VIII from vWF and activates factors V, VIII and XI. The activated platelet surface is now primed.
3. Propagation: on the activated platelet, the tenase complex (IXa with VIIIa) generates large amounts of Xa, and the prothrombinase complex (Xa with Va) produces a burst of thrombin. Thrombin converts fibrinogen to fibrin, and factor XIIIa cross-links it into a stable mesh that binds the platelet plug.

Tissue factor pathway inhibitor quickly shuts down initiation, so sustained thrombin generation depends on the IXa–VIIIa route. Without factor VIII or IX (haemophilia), the thrombin burst fails and the clot that forms is weak and friable. Calcium is required at several steps, which is why citrate in stored blood and hypocalcaemia impair clotting.`,
        },
        {
          title: `Natural anticoagulants and fibrinolysis`,
          content: `Clotting is confined to the site of injury by three natural anticoagulant systems:

- **Antithrombin** inactivates thrombin, Xa, IXa and XIa; heparin accelerates it about a thousand-fold.
- **Protein C**, activated when thrombin binds thrombomodulin on intact endothelium, inactivates Va and VIIIa with its cofactor **protein S**.
- **Tissue factor pathway inhibitor** blocks the tissue factor–VIIa–Xa complex.

**Fibrinolysis** removes clot once it is no longer needed. Tissue plasminogen activator (tPA) and urokinase convert plasminogen, bound within the clot, into plasmin, which digests fibrin into fibrin degradation products, including D-dimer. Fibrinolysis is restrained by plasminogen activator inhibitor 1, α2-antiplasmin and thrombin-activatable fibrinolysis inhibitor. Tissues rich in plasminogen activators (uterus, prostate, urinary tract, oral mucosa, lung) bleed readily after surgery because local fibrinolysis is intense, which is the rationale for antifibrinolytic drugs in prostatectomy, dental extraction and post-partum haemorrhage. Severe trauma and major surgery can trigger excessive systemic fibrinolysis (hyperfibrinolysis), a key component of trauma-induced coagulopathy.`,
        },
      ],
    },
    {
      title: `Classification of Surgical Bleeding`,
      content: `Bleeding in a surgical patient is best analysed in two ways: by its cause and by its timing. The first question at the bedside is always whether this is a surgical (local, mechanical) problem or a haemostatic (systemic) problem, because the treatments are entirely different.`,
      subsections: [
        {
          title: `Classification by cause`,
          content: `| Category | Examples | Typical clinical picture |
|---|---|---|
| Surgical (local) | Unligated vessel, slipped ligature, diathermy eschar separating, anastomotic bleeding | Bleeding from one site, brisk, may be pulsatile; other wounds and puncture sites dry |
| Vascular defect | Scurvy, steroids, connective tissue disease, senile purpura | Easy bruising, normal tests |
| Platelet defect (number) | ITP, marrow failure, hypersplenism, HIT, dilution | Petechiae, mucosal and wound edge oozing, immediate bleeding |
| Platelet defect (function) | Aspirin, clopidogrel, uraemia, von Willebrand disease, cardiopulmonary bypass | As above with a normal platelet count |
| Coagulation factor defect (inherited) | Haemophilia A and B, factor XI deficiency, rare factor deficiencies | Deep bleeding into joints and muscles; delayed post-operative bleeding |
| Coagulation factor defect (acquired) | Warfarin, DOACs, heparin, liver disease, vitamin K deficiency, dilution | Variable; generalised oozing |
| Consumption and fibrinolysis | DIC, trauma-induced coagulopathy, venom-induced consumption, hyperfibrinolysis | Oozing from all wounds, drips and mucosa; clot fails to form or dissolves |`,
        },
        {
          title: `Classification by timing`,
          content: `- **Primary haemorrhage** occurs at the time of injury or operation. It is controlled by the methods described later in this lecture.
- **Reactionary haemorrhage** occurs within the first 24 hours of operation. As the patient warms, vasodilates and recovers blood pressure, or coughs and strains on extubation, a vessel that was in spasm or a ligature that was loose begins to bleed. Classic examples are bleeding after thyroidectomy, tonsillectomy and haemorrhoidectomy. It usually needs re-exploration and ligation.
- **Secondary haemorrhage** occurs typically 7–14 days after operation or injury and is caused by infection eroding a vessel wall, sloughing of a ligature, or pressure necrosis from a drain or foreign body. It is seen after infected wounds, tonsillectomy, and in wounds with exposed vessels such as groin wounds over a femoral graft. It may be heralded by a small warning bleed. Treatment combines control of bleeding (pressure, packing, ligation proximal to the infected area, or endovascular methods) with treatment of infection.

The timing also gives clues to haemostatic disorders. Immediate oozing suggests a platelet or von Willebrand problem; bleeding that starts hours or days after a dry operation suggests a coagulation factor deficiency (haemophilia) or factor XIII deficiency, in which the initial plug forms but cannot be stabilised.`,
        },
        {
          title: `Classification of blood loss severity`,
          content: `The Advanced Trauma Life Support classes of haemorrhage remain a useful teaching framework, although real patients rarely fit them neatly. Adult blood volume is about 70 mL/kg (roughly 5 L in a 70 kg man); a child's is about 80 mL/kg.

| Feature | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Slightly anxious | Anxious | Confused | Lethargic, obtunded |
| Blood products | Monitor | Possible | Yes | Massive transfusion protocol |

Hypotension is a late sign: a fit young adult may lose close to a third of the blood volume before the systolic pressure falls. A shock index (heart rate divided by systolic pressure) above 1 is a simple warning that significant bleeding is likely. Beta-blockers, pacemakers, pregnancy, athletic fitness and old age all distort these signs.`,
        },
      ],
    },
    {
      title: `Inherited Bleeding Disorders in Surgical Practice`,
      content: `Inherited disorders are uncommon but carry high stakes, because an undiagnosed patient may bleed to death after a routine operation, and a known patient can be operated on safely with planning. Every elective operation in a patient with an inherited bleeding disorder should be planned jointly with a haematologist and done in a centre that can measure factor levels and supply concentrates.`,
      subsections: [
        {
          title: `Haemophilia A and B`,
          content: `Haemophilia A (factor VIII deficiency) and haemophilia B (factor IX deficiency, Christmas disease) are X-linked recessive disorders, so they affect males and are carried by females, although carriers may have low levels and bleed. Haemophilia A is about four to five times commoner than haemophilia B. About a third of cases arise from new mutations, so a negative family history does not exclude it. In Nigeria, as in much of sub-Saharan Africa, global surveys show that most people expected to have haemophilia have never been diagnosed; many die in childhood, often after circumcision or trauma.

| Severity | Factor level | Typical bleeding |
|---|---|---|
| Severe | Under 1% (under 0.01 IU/mL) | Spontaneous joint and muscle bleeds from infancy |
| Moderate | 1–5% | Occasional spontaneous bleeds; severe bleeding after minor trauma or surgery |
| Mild | Over 5% to under 40% | Bleeding only after significant trauma or surgery; often diagnosed late |

The APTT is prolonged with a normal PT and platelet count; diagnosis is confirmed by factor assay. Mild haemophilia may give an APTT close to normal, so a convincing history needs factor assays.

**Peri-operative management** follows the World Federation of Hemophilia guidelines:

- Operate early in the week and early in the day, in a centre with factor assays and concentrate.
- Screen for inhibitors (antibodies against the infused factor) before elective surgery; inhibitors change the whole plan.
- Give factor concentrate before incision to reach a peak level appropriate to the operation. For major surgery the WFH pre-operative target is about 80–100% for haemophilia A and 60–80% for haemophilia B, followed by levels that are stepped down over 10–14 days (roughly 60–80%, then 40–60%, then 30–50% for haemophilia A); minor surgery needs lower levels for fewer days. Targets vary between guidelines and with the supply of concentrate, and lower-dose regimens are used where supply is limited.
- As a rule of thumb, 1 IU/kg of factor VIII raises the plasma level by about 2%, and 1 IU/kg of factor IX by about 1%. Factor VIII has a half-life of 8–12 hours, so it is given two or three times daily or by infusion; factor IX lasts longer.
- Tranexamic acid is a valuable adjunct, especially for mucosal surgery; it is avoided in haematuria because of clot colic and obstruction.
- Desmopressin raises factor VIII in mild haemophilia A (after a test dose shows a response) but is useless in haemophilia B.
- Avoid intramuscular injections, NSAIDs and aspirin; use meticulous technique and consider fibrin sealant.
- Where concentrates are unavailable, cryoprecipitate contains factor VIII and fresh frozen plasma contains both factors VIII and IX, but large volumes are needed and viral safety is lower.`,
        },
        {
          title: `Von Willebrand disease`,
          content: `Von Willebrand disease is the commonest inherited bleeding disorder. Laboratory surveys suggest that about 1% of people have low vWF, though clinically significant disease is much rarer. It is usually autosomal dominant and affects both sexes. vWF has two jobs: it glues platelets to collagen and it carries and protects factor VIII. Deficiency therefore causes mucocutaneous bleeding (epistaxis, menorrhagia, bleeding after dental extraction) and, when factor VIII is also low, a prolonged APTT.

| Type | Defect | Desmopressin |
|---|---|---|
| Type 1 | Partial quantitative deficiency (about 70–80% of cases) | Usually effective |
| Type 2A, 2M | Qualitative defects of platelet binding | Variable; test dose needed |
| Type 2B | Gain of function; abnormal vWF binds platelets and causes thrombocytopenia | Usually avoided; may worsen thrombocytopenia |
| Type 2N | Defective factor VIII binding (mimics mild haemophilia A) | Short-lived response |
| Type 3 | Virtual absence of vWF | Ineffective; needs vWF-containing concentrate |

Screening tests may be normal; diagnosis needs vWF antigen, vWF activity and factor VIII assays, which can rise with stress, pregnancy and oestrogen and so may need repeating. For surgery, type 1 disease is usually managed with desmopressin plus tranexamic acid; other types need vWF-containing factor VIII concentrate.`,
        },
        {
          title: `Other inherited defects`,
          content: `- **Factor XI deficiency** (haemophilia C) is autosomal, commonest in Ashkenazi Jews, and causes bleeding after surgery on tissues with high fibrinolytic activity; bleeding correlates poorly with factor level.
- **Factor VII deficiency** gives an isolated prolonged PT.
- **Factor XII deficiency** prolongs the APTT dramatically but causes no bleeding; it must not delay surgery or lead to needless plasma.
- **Factor XIII deficiency** gives normal routine tests, delayed bleeding, poor wound healing and classically bleeding from the umbilical stump in the neonate.
- **Inherited platelet function disorders** such as Glanzmann thrombasthenia (glycoprotein IIb/IIIa) and Bernard–Soulier syndrome (glycoprotein Ib, with large platelets and thrombocytopenia) cause mucocutaneous bleeding; platelet transfusion and, in Glanzmann, recombinant factor VIIa are used.
- **Sickle cell disease**, very common in Nigeria, is not a bleeding disorder, but these patients often need transfusion, have alloantibodies that make cross-matching slow, and are harmed by the hypothermia, acidosis and hypoxia that accompany haemorrhage. Plan blood early.`,
        },
      ],
    },
    {
      title: `Acquired Disorders of Haemostasis`,
      content: `Acquired disorders are far commoner than inherited ones and are often multiple in the same patient. The septic, jaundiced, malnourished patient after a long operation may simultaneously have vitamin K deficiency, liver dysfunction, thrombocytopenia, dilution and early DIC.`,
      subsections: [
        {
          title: `Liver disease and obstructive jaundice`,
          content: `The liver makes almost all coagulation factors, the natural anticoagulants and plasminogen, and clears activated factors. Cirrhosis reduces both pro-coagulant and anticoagulant proteins, so haemostasis is **rebalanced** rather than simply impaired, and the INR does not predict procedural bleeding well. Portal hypertension adds thrombocytopenia from hypersplenism, and low fibrinogen or dysfibrinogenaemia may coexist. Many bleeding events in cirrhosis are caused by portal pressure (varices) rather than coagulopathy. Giving fresh frozen plasma simply to correct the INR before a procedure is not recommended: it rarely normalises the INR, expands volume and raises portal pressure. Correct fibrinogen and platelets if low and bleeding is likely, and use viscoelastic testing where available.

In **obstructive jaundice** the problem is different: bile salts are needed to absorb fat-soluble vitamin K, so the PT prolongs while liver synthetic function may be good. Parenteral vitamin K corrects it within 12–24 hours and should be given before ERCP, PTC or surgery for obstruction.`,
        },
        {
          title: `Renal failure, vitamin K deficiency and drugs`,
          content: `**Uraemia** causes platelet dysfunction with a normal count. Bleeding is reduced by dialysis, correcting anaemia (red cells push platelets towards the vessel wall), desmopressin and, for longer effect, conjugated oestrogens.

**Vitamin K deficiency** follows malnutrition, prolonged fasting, broad-spectrum antibiotics that kill gut flora, malabsorption and obstructive jaundice. It is common in surgical intensive care patients. **Vitamin K deficiency bleeding of the newborn** is prevented by a single intramuscular dose of vitamin K at birth (1 mg for term babies, with a smaller dose for preterm infants). Babies born at home without prophylaxis who bleed after circumcision may have this rather than haemophilia; the PT is prolonged in vitamin K deficiency but normal in haemophilia.

**Drugs** that impair haemostasis include anticoagulants and antiplatelet agents (next sections), NSAIDs, SSRIs, some antibiotics, and herbal products such as garlic, ginkgo, ginseng and fish oil. Ask specifically about herbal and traditional remedies; patients often do not consider them to be medicine.`,
        },
        {
          title: `Thrombocytopenia`,
          content: `Low platelets result from reduced production (marrow infiltration, aplasia, chemotherapy, alcohol, megaloblastic anaemia, HIV), increased destruction (immune thrombocytopenia, drugs, HIT, DIC, sepsis, malaria), sequestration (hypersplenism, including tropical splenomegaly) and dilution after massive transfusion. Spurious thrombocytopenia from clumping in EDTA tubes should be excluded with a blood film.

Spontaneous bleeding is unusual above 20 × 10^9/L. Commonly used thresholds for procedures are a count of at least 50 × 10^9/L for most major surgery and at least 100 × 10^9/L for neurosurgery, posterior eye surgery and multiple trauma with brain injury; for neuraxial anaesthesia many guidelines use 80 × 10^9/L, though thresholds differ. One adult dose of platelets typically raises the count by about 20–40 × 10^9/L. In immune thrombocytopenia, transfused platelets are destroyed rapidly; for elective splenectomy or other surgery the count is raised first with corticosteroids or intravenous immunoglobulin, and platelets are given only at the time of active bleeding or after the splenic artery has been ligated.

**Heparin-induced thrombocytopenia** is an immune, prothrombotic disorder: the platelet count falls by more than 50% typically 5–10 days after starting heparin (earlier with recent exposure), and patients develop venous or arterial thrombosis rather than bleeding. Assess with the 4Ts score, stop all heparin including flushes, start a non-heparin anticoagulant such as argatroban or fondaparinux, and avoid prophylactic platelet transfusion.`,
        },
        {
          title: `Disseminated intravascular coagulation`,
          content: `DIC is a systemic activation of coagulation that consumes platelets and factors, deposits microthrombi in organs and activates fibrinolysis. It is always secondary. Common surgical triggers are sepsis (especially gram-negative and peritonitis), major trauma and head injury, burns, placental abruption, amniotic fluid embolism and retained dead fetus, incompatible transfusion, advanced malignancy (particularly adenocarcinoma and acute promyelocytic leukaemia), pancreatitis and envenomation.

Laboratory findings include low or falling platelets, prolonged PT and APTT, low fibrinogen and raised D-dimer or fibrin degradation products, with fragmented red cells on the film. The International Society on Thrombosis and Haemostasis (ISTH) score combines these:

| Variable | 0 points | 1 point | 2 points | 3 points |
|---|---|---|---|---|
| Platelets (× 10^9/L) | Over 100 | 50–100 | Under 50 | Not applicable |
| Fibrin marker (D-dimer) | No increase | Not applicable | Moderate increase | Strong increase |
| PT prolongation | Under 3 s | 3–6 s | Over 6 s | Not applicable |
| Fibrinogen | Over 1 g/L | Under 1 g/L | Not applicable | Not applicable |

A total of five or more is compatible with overt DIC; trends matter more than any single value. **Treat the cause**: drain the abscess, debride the necrotic tissue, deliver the placenta, give antivenom. Blood components are given to patients who are bleeding or need an invasive procedure: platelets, fresh frozen plasma and fibrinogen replacement (cryoprecipitate or concentrate). Heparin is reserved for DIC dominated by thrombosis. Tranexamic acid is generally avoided in DIC unless hyperfibrinolysis dominates, as it can be in trauma and obstetric haemorrhage.`,
        },
        {
          title: `Snake bite and viral haemorrhagic fevers`,
          content: `In the Nigerian savannah the West African carpet viper (Echis ocellatus) causes most serious bites and produces **venom-induced consumption coagulopathy**: venom procoagulants consume fibrinogen, and blood becomes incoagulable, with bleeding from gums, bite site, old wounds and venepuncture sites, and sometimes intracranial haemorrhage. The **20-minute whole blood clotting test** is the key bedside test: a few millilitres of venous blood in a clean, dry glass tube left undisturbed for 20 minutes; if it has not clotted, the patient has venom-induced coagulopathy and needs specific antivenom, which is the only effective treatment. Fresh frozen plasma and cryoprecipitate are consumed by circulating venom and do not substitute for antivenom. Avoid incisions, tourniquets and surgical debridement of the bite site while the blood is incoagulable.

Nigeria also has endemic **Lassa fever**, which can cause mucosal bleeding with fever and shock. A febrile bleeding patient from an endemic area, or an unexplained post-operative fever with bleeding, should prompt infection-control precautions and early consultation, because hospital transmission to health workers, including theatre staff operating on unrecognised cases, has been reported in Nigeria.`,
        },
        {
          title: `Trauma-induced coagulopathy`,
          content: `About a quarter of severely injured patients are already coagulopathic on arrival in hospital, before significant fluid has been given; this **acute traumatic coagulopathy** is driven by tissue injury and shock, which activate protein C, deplete fibrinogen, impair platelets and release tPA. It is then worsened by the **lethal triad** of hypothermia, acidosis and haemodilution, to which many authors add hypocalcaemia. Coagulopathic trauma patients have markedly higher mortality. This understanding underpins damage control resuscitation: early tranexamic acid, early plasma and platelets in balanced ratios, early fibrinogen, restricted crystalloid, warming, calcium replacement and early surgical control.`,
        },
      ],
    },
    {
      title: `Pre-operative Assessment of Bleeding Risk`,
      content: `The single most useful screening tool for bleeding risk is a structured history. Routine coagulation tests in unselected patients without a suggestive history are poor predictors of surgical bleeding, generate false positives (often from lupus anticoagulant or factor XII deficiency) and delay surgery. British haematology guidance and NICE guidance on pre-operative tests both advise against indiscriminate coagulation screening.`,
      subsections: [
        {
          title: `The bleeding history`,
          content: `Ask about:

- Previous challenges: bleeding after earlier operations, dental extractions, tonsillectomy, circumcision, childbirth and injuries. Excessive bleeding after a previous haemostatic challenge is the most predictive item, and uneventful major surgery in the past is reassuring.
- Spontaneous symptoms: bruising without injury or larger than the injury, recurrent nosebleeds needing treatment, gum bleeding, heavy menstrual bleeding (flooding, clots, iron deficiency), joint or muscle bleeds.
- Family history of bleeding, especially in maternal male relatives for X-linked disorders.
- Drugs: anticoagulants, antiplatelet agents, NSAIDs, SSRIs, corticosteroids, and herbal and traditional remedies.
- Medical conditions: liver disease, alcohol, renal failure, haematological malignancy, malabsorption, HIV, recent sepsis.

Structured tools such as the ISTH Bleeding Assessment Tool score these symptoms and are useful when a disorder is suspected, though they are mostly used by haematologists. Bleeding symptoms are common in healthy people, so judge severity: did the bleeding need treatment, transfusion or a return to theatre?`,
        },
        {
          title: `Examination and selective testing`,
          content: `Look for pallor, petechiae, purpura, ecchymoses, telangiectasia, joint deformity from old haemarthroses, jaundice and stigmata of chronic liver disease, splenomegaly and lymphadenopathy.

Order tests selectively:

- A full blood count with platelet count before any major operation and in patients with symptoms or relevant disease.
- PT/INR and APTT when the history is suggestive, in liver disease, malnutrition, sepsis, obstructive jaundice, on anticoagulants, and before procedures where even small bleeding is dangerous (neurosurgery, spinal, eye) according to local policy.
- Fibrinogen in liver disease, sepsis, obstetric haemorrhage and massive bleeding.
- Factor assays, vWF studies and platelet function tests when the history is positive despite normal screening tests; refer to haematology.
- Group and save or cross-match according to the expected blood loss of the operation (a maximum surgical blood ordering schedule).

A positive history with normal screening tests does not exclude a bleeding disorder: mild von Willebrand disease, mild haemophilia, platelet function disorders and factor XIII deficiency can all pass routine tests.`,
        },
        {
          title: `Classifying procedural bleeding risk`,
          content: `The risk of the procedure matters as much as the risk of the patient, and drives decisions on drug interruption.

| Procedural bleeding risk | Examples |
|---|---|
| Minimal (often no interruption) | Minor skin excision, simple dental extraction, cataract surgery, diagnostic endoscopy |
| Low to moderate | Hernia repair, laparoscopic cholecystectomy, breast surgery, endoscopy with biopsy |
| High | Major abdominal, thoracic and cancer surgery, major orthopaedic surgery, prostatectomy, liver and kidney biopsy, polypectomy of large polyps |
| Very high consequence of bleeding | Intracranial and spinal surgery, posterior chamber eye surgery, neuraxial anaesthesia |

Consequence of bleeding differs from volume: a small haematoma in the spinal canal or orbit can be catastrophic, whereas the same volume in a thigh is harmless.`,
        },
      ],
    },
    {
      title: `Laboratory Tests and Their Interpretation`,
      content: `Coagulation tests are performed on citrated plasma and measure the time to clot formation. They are sensitive to sampling errors: an underfilled citrate tube, sampling from a heparinised line, a haematocrit above 55%, haemolysis and delays in processing all give misleading results. Always repeat an unexpected abnormal result on a clean sample before acting on it.`,
      subsections: [
        {
          title: `The individual tests`,
          content: `| Test | What it measures | Prolonged or abnormal in |
|---|---|---|
| Platelet count and film | Platelet number, morphology, red cell fragments | Thrombocytopenia, clumping artefact, DIC (schistocytes) |
| PT / INR | Factors VII, X, V, II and fibrinogen | Warfarin, vitamin K deficiency, liver disease, DIC, factor VII deficiency, high-dose rivaroxaban |
| APTT | Factors XII, XI, IX, VIII and common pathway | Haemophilia A and B, vWD with low VIII, heparin, lupus anticoagulant, factor XII deficiency, DIC |
| Thrombin time | Conversion of fibrinogen to fibrin | Heparin, dabigatran, low or abnormal fibrinogen, high FDPs |
| Fibrinogen (Clauss) | Functional fibrinogen; normal about 2–4 g/L | Consumption, dilution, liver failure, hyperfibrinolysis |
| D-dimer | Cross-linked fibrin breakdown | DIC, thrombosis, surgery, trauma, pregnancy (non-specific) |
| Mixing study (50:50 with normal plasma) | Corrects if factor deficiency; fails to correct if inhibitor | Distinguishes haemophilia from lupus anticoagulant or factor inhibitor |
| Anti-Xa level | Activity of LMWH, UFH or Xa inhibitors (with drug-specific calibration) | Monitoring in renal failure, obesity, pregnancy |
| Bleeding time | In vivo primary haemostasis | Poorly reproducible; largely abandoned |

The INR was designed to standardise warfarin monitoring; it is less reliable in liver disease. DOACs affect clotting tests unpredictably: a normal PT does not exclude a clinically relevant apixaban level, and a normal thrombin time does essentially exclude significant dabigatran.`,
        },
        {
          title: `Patterns of results`,
          content: `| PT | APTT | Platelets | Most likely causes |
|---|---|---|---|
| Normal | Normal | Normal | Surgical bleeding, mild vWD, platelet function defect (aspirin, uraemia), factor XIII deficiency, vascular disorder |
| Prolonged | Normal | Normal | Warfarin, early vitamin K deficiency, early liver disease, factor VII deficiency |
| Normal | Prolonged | Normal | Haemophilia A or B, factor XI deficiency, vWD, unfractionated heparin, lupus anticoagulant, factor XII deficiency |
| Prolonged | Prolonged | Normal | Severe vitamin K deficiency or warfarin excess, liver disease, common pathway defects, DOACs, dilution |
| Prolonged | Prolonged | Low | DIC, massive transfusion, advanced liver disease with hypersplenism, venom-induced consumption |
| Normal | Normal | Low | Immune thrombocytopenia, HIT, drugs, hypersplenism, marrow failure, gestational thrombocytopenia |`,
        },
        {
          title: `Viscoelastic testing: TEG and ROTEM`,
          content: `Thromboelastography (TEG) and rotational thromboelastometry (ROTEM) measure the strength of a clot forming in whole blood over time at the bedside, and display the whole process from initiation to lysis within 10–20 minutes. They reflect the contribution of platelets and fibrinogen, which standard tests ignore, and detect hyperfibrinolysis.

| Parameter (TEG / ROTEM) | Reflects | Abnormal result suggests |
|---|---|---|
| R time / clotting time (CT) | Factor activity, initiation | Prolonged: give plasma or PCC |
| Alpha angle, K time | Speed of clot build-up, fibrinogen | Reduced angle: fibrinogen deficiency |
| Maximum amplitude (MA) / maximum clot firmness (MCF) | Platelet and fibrinogen contribution to clot strength | Low: platelets and/or fibrinogen; FIBTEM separates fibrinogen |
| LY30 / maximum lysis | Fibrinolysis | High: hyperfibrinolysis, give tranexamic acid |

Viscoelastic-guided algorithms reduce transfusion in cardiac surgery, liver transplantation and trauma. The devices are expensive and few Nigerian hospitals have them, but the principle (treat the specific deficit, not a number) applies to every bleeding patient.`,
        },
      ],
    },
    {
      title: `Peri-operative Management of Antithrombotic Drugs`,
      content: `For every patient on an anticoagulant or antiplatelet drug, the surgical team must weigh the **thrombotic risk** of stopping the drug against the **bleeding risk** of continuing it, and decide when to stop, whether to bridge, and when to restart. The decision should be documented and shared with the anaesthetist, the prescribing physician and the patient.`,
      subsections: [
        {
          title: `Warfarin`,
          content: `Warfarin inhibits vitamin K epoxide reductase and so the synthesis of factors II, VII, IX and X. Its effect lasts several days.

- For elective surgery with significant bleeding risk, stop warfarin 5 days before operation and check the INR the day before; an INR of 1.5 or less is acceptable for most surgery. If it is still raised, a small oral dose of vitamin K (for example 1–2 mg) is commonly given.
- Minor procedures such as dental extraction, cataract surgery and minor skin surgery can often proceed on warfarin with a therapeutic INR and local haemostatic measures.
- **Bridging** with heparin is now reserved for patients at very high thrombotic risk: mechanical mitral valves, older caged-ball valves, recent (within about 3 months) venous thromboembolism or stroke, and severe thrombophilia. The BRIDGE trial showed that in atrial fibrillation, bridging did not reduce thromboembolism but doubled major bleeding.
- When used, therapeutic LMWH is stopped 24 hours before surgery and restarted 48–72 hours after high-bleeding-risk surgery (24 hours after low-risk), once haemostasis is secure.
- Warfarin is usually restarted the evening of surgery or the next day at the usual dose if bleeding is controlled.

**Urgent reversal** for emergency surgery or major bleeding: give four-factor prothrombin complex concentrate (PCC), commonly 25–50 IU/kg according to INR and weight, plus vitamin K 5–10 mg by slow intravenous injection to sustain the effect. Where PCC is unavailable, fresh frozen plasma 15–20 mL/kg is used, but it is slower, less effective, needs thawing and blood group compatibility, and carries volume overload risk. Vitamin K alone takes 6–24 hours to act.`,
        },
        {
          title: `Heparins and fondaparinux`,
          content: `- **Unfractionated heparin** (UFH) potentiates antithrombin; intravenous infusion has a half-life of about 1–2 hours. Stop 4–6 hours before surgery and check the APTT. Reverse with **protamine sulphate** by slow intravenous injection: 1 mg neutralises about 80–100 units of heparin if given within 15 minutes of the heparin, and less is needed as time passes because heparin is being cleared; the maximum single dose is 50 mg, and the APTT is rechecked before more is given. Protamine can cause hypotension and anaphylaxis, especially in people previously exposed (protamine insulin, vasectomy, fish allergy).
- **Low molecular weight heparin** (enoxaparin, dalteparin) inhibits mainly Xa, is renally cleared and needs no routine monitoring. Stop prophylactic doses 12 hours and therapeutic doses 24 hours before surgery, and longer in renal impairment. Protamine reverses it only partially (roughly 60% of anti-Xa activity).
- **Fondaparinux** has a long half-life and no specific antidote.
- Neuraxial anaesthesia timing after heparins follows national anaesthetic guidelines, which differ slightly; involve the anaesthetist.`,
        },
        {
          title: `Direct oral anticoagulants`,
          content: `Dabigatran (direct thrombin inhibitor) and apixaban, rivaroxaban and edoxaban (direct Xa inhibitors) have short half-lives and predictable effects, so bridging is not needed. Interruption depends on the drug, the bleeding risk of the procedure and renal function.

| Drug | Low/moderate bleeding risk surgery | High bleeding risk surgery | Note |
|---|---|---|---|
| Apixaban, rivaroxaban, edoxaban | Omit for 1 day before (last dose 2 days before operation day) | Omit for 2 days before (last dose 3 days before) | Little renal adjustment unless severe impairment |
| Dabigatran, creatinine clearance 50 mL/min or more | Omit 1–2 days | Omit 2–3 days | Heavily renally excreted |
| Dabigatran, creatinine clearance under 50 mL/min | Omit 2–3 days | Omit 4–5 days | Seek haematology advice |

These intervals follow the PAUSE study approach and current guidance, which differ slightly. Restart about 24 hours after low-risk surgery and 48–72 hours after high-risk surgery, using prophylactic LMWH in between if venous thromboembolism risk is high.

**Emergency reversal**: idarucizumab 5 g intravenously reverses dabigatran within minutes, and dabigatran can also be removed by dialysis. Andexanet alfa reverses Xa inhibitors where licensed and available; otherwise four-factor PCC (commonly about 50 IU/kg) is used as a non-specific agent. Tranexamic acid, activated charcoal for very recent ingestion, and supportive care are adjuncts. Where none of these are available, as in many Nigerian hospitals, time since the last dose and renal function are the main determinants of when surgery becomes safer, so delay non-life-saving surgery where possible.`,
        },
        {
          title: `Antiplatelet drugs and coronary stents`,
          content: `Aspirin irreversibly acetylates COX-1 and clopidogrel and prasugrel irreversibly block the P2Y12 receptor, so their effect lasts for the life of the platelet; ticagrelor is reversible but potent.

- **Aspirin** for secondary prevention is usually continued through most surgery, because the risk of myocardial infarction and stroke after withdrawal outweighs the modest extra bleeding. It is commonly stopped for 7 days before intracranial, spinal canal and posterior chamber eye surgery, and sometimes before transurethral prostatectomy, after discussion.
- **P2Y12 inhibitors**: when stopping is appropriate, stop clopidogrel 5 days, ticagrelor 3–5 days and prasugrel 7 days before surgery.
- **Coronary stents**: premature cessation of dual antiplatelet therapy carries a high risk of stent thrombosis, which is often fatal. Defer elective surgery until the minimum duration of dual therapy is complete (commonly 6 months after elective drug-eluting stent and 12 months after an acute coronary syndrome, though guidelines are shortening these). If surgery cannot wait, continue aspirin and discuss with the cardiologist before stopping the P2Y12 inhibitor.
- **NSAIDs** have reversible effects; most are stopped 1–3 days before surgery with high bleeding risk.
- There is no antidote for antiplatelet drugs. In life-threatening bleeding, platelet transfusion helps for aspirin and clopidogrel (less so for ticagrelor, whose circulating drug inhibits transfused platelets), together with desmopressin and tranexamic acid.`,
        },
      ],
    },
    {
      title: `Mechanical and Thermal Methods of Operative Haemostasis`,
      content: `Good surgical haemostasis starts before the first incision, with correct positioning, adequate exposure and a plan for the major vessels, and continues with an orderly technique that controls each vessel before it is divided. The principle is to prevent bleeding rather than chase it. Most operative bleeding is controlled by the simplest methods: pressure, ligation and diathermy.`,
      subsections: [
        {
          title: `Pressure, packing and position`,
          content: `- **Direct pressure** with a finger or a swab for several minutes controls most venous and capillary bleeding and allows time to obtain exposure, suction, help and instruments. It is the first move in any sudden haemorrhage: press, tell the anaesthetist, and then think.
- **Packing** with large abdominal packs is used for diffuse bleeding from raw surfaces, the liver and the pelvis, and is the basis of damage control surgery. Packs are placed to compress, not merely to fill a space, and are removed 24–72 hours later once the patient is warm, resuscitated and no longer coagulopathic.
- **Elevation** and head-up or head-down tilt reduce venous pressure in the operative field (head-up for thyroid and head and neck surgery, elevation of limbs). Keep the abdomen free of pressure in prone spinal surgery to avoid engorged epidural veins.
- **Controlled hypotension** under anaesthesia reduces bleeding in selected operations but is dangerous in the elderly and those with vascular disease.
- **Local infiltration** with dilute adrenaline (commonly 1:200,000) reduces bleeding in skin, scalp, flaps and nasal surgery; wait 7–10 minutes or more for full vasoconstriction. Traditional teaching forbade adrenaline in digits; current evidence shows dilute adrenaline is safe in the fingers of healthy patients, but it is still avoided in penile blocks and used cautiously where the circulation is already poor.`,
        },
        {
          title: `Ligatures, clips and suture ligation`,
          content: `- **Ligation**: the vessel is clamped, divided and tied. Use a suture of appropriate size; absorbable braided material is used for most vessels, and non-absorbable for large arteries in some situations. Tie so the knot slides down without tearing, and leave a short cuff of tissue beyond the tie.
- **Transfixion (suture ligation)**: for large vessels, pedicles and vessels that may retract (such as the splenic, renal and uterine pedicles, and the inferior thyroid artery), pass a needle through the tissue and tie around both halves so the ligature cannot slip. Double ligation of large arteries is standard.
- **Under-running** a bleeding point with a figure-of-eight suture controls vessels in a solid organ or at the base of an ulcer, for example the gastroduodenal artery in a bleeding duodenal ulcer, where sutures are placed above, below and medially to control the transverse pancreatic branch.
- **Clips** of titanium or polymer are quick and useful in laparoscopic and deep surgery; they can be dislodged by later handling and do not suit large or thick-walled vessels unless designed for them (locking polymer clips).
- **Vascular repair**: a hole in a major artery or vein is controlled proximally and distally and repaired with fine monofilament non-absorbable suture, not ligated, unless ligation is a deliberate damage control choice.
- **Pringle manoeuvre**: compressing the hepatoduodenal ligament (portal vein and hepatic artery) controls inflow bleeding from the liver; intermittent occlusion periods of about 15 minutes with short reperfusion intervals are common practice. Persistent bleeding despite it suggests hepatic vein or retrohepatic caval injury.`,
        },
        {
          title: `Tourniquets`,
          content: `A pneumatic tourniquet gives a bloodless field in limb surgery and is a life-saving pre-hospital tool for limb exsanguination.

- Exsanguinate the limb by elevation or an Esmarch bandage (not in infection, tumour or suspected deep vein thrombosis), then inflate.
- Typical pressures are about 250 mmHg for the arm and 300 mmHg for the thigh in adults, or a set margin above systolic pressure; limb occlusion pressure methods allow lower settings. Practice varies.
- Limit inflation time (about 2 hours is a widely used upper limit for the lower limb), record inflation and deflation times, and pad the skin and keep skin preparation fluid from pooling under the cuff.
- Complications include nerve palsy, skin burns, compartment syndrome, reperfusion injury and post-tourniquet syndrome. Deflate before closure in most cases so bleeding vessels can be identified and controlled.
- In trauma, a windlass tourniquet applied high and tight on a limb with catastrophic haemorrhage saves lives and should not be removed until the patient is in a place where bleeding can be controlled surgically.`,
        },
        {
          title: `Thermal methods and bone`,
          content: `Heat denatures proteins and seals small vessels. Apart from electrosurgery (next section), heat methods include the argon beam coagulator for raw liver and spleen surfaces, and hot saline packs, which some surgeons use for diffuse oozing. Cold (cryotherapy) and lasers have specialist uses.

Bleeding from bone is controlled by **bone wax** (a mixture of beeswax and a softening agent) pressed into the cut surface. It acts as a plug, is not absorbed, impairs bone healing and increases infection risk, so use the smallest amount. Alternatives include absorbable haemostatic agents and, in the skull, bipolar diathermy of diploic vessels.`,
        },
      ],
    },
    {
      title: `Electrosurgery and Energy Devices`,
      content: `Electrosurgical devices pass high-frequency alternating current (well above the frequencies that stimulate nerve and muscle) through tissue, generating heat. The surgeon must understand how they work, because they are among the commonest sources of avoidable operating theatre injury.`,
      subsections: [
        {
          title: `Monopolar and bipolar diathermy`,
          content: `In **monopolar** diathermy, current flows from the active electrode through the patient to a large return electrode (plate). The current density is high at the small active tip, producing heat, and low at the large plate.

- **Cutting** waveform: continuous current that vaporises cells, producing a cut with little coagulation.
- **Coagulation** waveform: intermittent bursts of high-voltage current that desiccate and coagulate; fulguration sprays sparks over a surface.
- **Blend** combines the two.

In **bipolar** diathermy, current passes only between the two tips of the forceps, so no plate is needed and spread is limited. Bipolar is preferred near nerves, on the digits and penis (end-arterial structures where monopolar current can cause thrombosis and necrosis), in neurosurgery, and in patients with pacemakers or implanted defibrillators.`,
        },
        {
          title: `Advanced vessel-sealing and ultrasonic devices`,
          content: `| Device type | Mechanism | Vessel size sealed (per manufacturer) | Notes |
|---|---|---|---|
| Electrothermal bipolar vessel sealer | Pressure plus feedback-controlled bipolar energy fuses collagen and elastin | Up to 7 mm | Seals withstand pressures well above normal systolic; lateral thermal spread a few millimetres |
| Ultrasonic shears | Blade vibrating at about 55,000 cycles per second denatures protein and cuts | Up to 5 mm (some newer devices up to 7 mm) | Less smoke; the active blade stays hot after activation |
| Hybrid devices | Combine ultrasonic cutting with bipolar sealing | Up to 7 mm | Costly |
| Argon beam coagulator | Monopolar current carried in argon gas | Surface coagulation only | Raw surfaces of liver and spleen; risk of gas embolism |

These devices shorten operating time and reduce blood loss in thyroidectomy, colectomy, hepatectomy and laparoscopic surgery, but they are disposable and expensive. In many Nigerian hospitals conventional ligation and diathermy remain the mainstay and are entirely safe when done well.`,
        },
        {
          title: `Electrosurgical safety`,
          content: `- **Return plate burns**: place the plate on clean, dry, shaved skin over well-vascularised muscle close to the operative site, away from bony prominences and metal implants; check contact if the patient is moved.
- **Alternative-site burns**: in older earth-referenced machines current may leave through ECG electrodes or metal contact with the table; modern isolated generators reduce this.
- **Fire**: alcoholic skin preparation must dry fully before diathermy is used; drapes trap vapour. Oxygen-enriched atmospheres in head and neck and airway surgery greatly increase fire risk.
- **Bowel and gas explosion**: hydrogen and methane in unprepared bowel can ignite.
- **Laparoscopic hazards**: direct coupling (active electrode touching another instrument), capacitive coupling through hybrid metal and plastic cannulae, and insulation failure can burn bowel out of the camera's view; injuries often present days later with peritonitis.
- **Pacemakers and implantable defibrillators**: use bipolar where possible; if monopolar is necessary use short bursts, place the plate so current does not cross the device, have the device reprogrammed or a magnet available according to cardiology advice, and have external defibrillation ready.
- **End-arteries**: avoid monopolar diathermy on the penis and digits.
- **Smoke**: surgical plume contains toxic and potentially infective particles; use evacuation.`,
        },
      ],
    },
    {
      title: `Topical and Systemic Haemostatic Agents`,
      content: `When diffuse bleeding persists from raw surfaces despite good technique, topical agents and systemic drugs help. They are adjuncts and never a substitute for ligating a bleeding vessel. They work only when the patient can form clot, so correct coagulopathy at the same time.`,
      subsections: [
        {
          title: `Topical haemostatic agents`,
          content: `| Class | Examples | Mechanism | Cautions |
|---|---|---|---|
| Passive: gelatin | Gelatin sponge, gelatin matrix | Provides a scaffold for platelets; swells | Swells considerably: avoid in bony foramina and near the spinal cord; remove excess |
| Passive: oxidised regenerated cellulose | Oxidised cellulose mesh | Scaffold; low pH denatures blood into a sticky clot and is bactericidal | Swells; acidity can inactivate thrombin; may mimic abscess or tumour on imaging |
| Passive: collagen | Microfibrillar collagen | Platelet adhesion and activation | Avoid in cell-salvage circuit; needs functioning platelets |
| Passive: polysaccharide spheres | Plant-derived microporous spheres | Absorb water, concentrate clotting factors | Relatively costly |
| Active: thrombin | Bovine, human or recombinant thrombin | Converts fibrinogen to fibrin directly | Never inject intravascularly; bovine thrombin can induce antibodies to factor V |
| Flowable combination | Gelatin matrix with thrombin | Scaffold plus active agent | Useful in irregular spaces |
| Sealants | Fibrin sealant (fibrinogen plus thrombin) | Forms fibrin clot independent of patient factors | Works in coagulopathy; costly; rare viral risk from plasma products |
| Mechanical | Bone wax | Plug | Not absorbed; impairs bone healing |
| Antifibrinolytic | Topical tranexamic acid | Inhibits local fibrinolysis | Soaked swabs for oozing surfaces; useful in dental surgery |

Choose agents by the bleeding surface: passive agents for light oozing in a patient who clots normally, active agents or sealants for brisker oozing or coagulopathic patients. Many of these products are expensive or unavailable locally; pressure, patience, warm packs and topical tranexamic acid achieve much at little cost.`,
        },
        {
          title: `Tranexamic acid`,
          content: `Tranexamic acid (TXA) is a synthetic lysine analogue that blocks the binding of plasminogen to fibrin and so inhibits fibrinolysis. It is cheap, stable at room temperature, on the WHO Essential Medicines List, and supported by large randomised trials.

- **Trauma (CRASH-2, 2010)**: in over 20,000 bleeding trauma patients, TXA 1 g intravenously over 10 minutes followed by 1 g over 8 hours reduced all-cause mortality and death from bleeding without increasing vascular occlusive events. Later analysis showed benefit only when given **within 3 hours** of injury, with the greatest benefit when given early; late administration was associated with more bleeding deaths.
- **Traumatic brain injury (CRASH-3, 2019)**: TXA within 3 hours reduced head injury deaths in patients with mild to moderate injury.
- **Post-partum haemorrhage (WOMAN trial, 2017)**: TXA 1 g intravenously, repeated after 30 minutes if bleeding continues, reduced death from bleeding, especially when given within 3 hours of birth. WHO recommends it for all women with PPH in addition to standard care.
- **Elective surgery**: TXA reduces blood loss and transfusion in orthopaedic, cardiac, spinal, gynaecological, urological and plastic surgery; doses vary (commonly 1 g or 10–15 mg/kg intravenously at induction).
- **Upper gastrointestinal bleeding (HALT-IT, 2020)**: TXA did not reduce death and increased venous thrombosis, so it is not recommended routinely.

Reduce the dose in renal failure. Avoid in active thromboembolic disease, use caution in a history of seizures (high doses), and avoid in upper urinary tract bleeding because clots may obstruct the ureter.`,
        },
        {
          title: `Desmopressin, vitamin K and other drugs`,
          content: `- **Desmopressin (DDAVP)** releases vWF and factor VIII from endothelial stores. The usual dose is 0.3 micrograms/kg, either diluted in saline and infused intravenously over about 30 minutes or given subcutaneously; the peak effect comes 30–60 minutes later. It is used for type 1 von Willebrand disease, mild haemophilia A, uraemic bleeding and some platelet function defects. Side effects are flushing, hypotension and hyponatraemia with fluid retention (restrict fluids, check sodium, take special care in young children and the elderly). Repeated doses produce tachyphylaxis.
- **Vitamin K (phytomenadione)** corrects vitamin K deficiency and warfarin effect; intravenous use acts faster than oral, and subcutaneous absorption is unreliable. Give intravenous doses slowly because of rare anaphylactoid reactions.
- **Protamine** reverses heparin (see above).
- **Prothrombin complex concentrate** contains factors II, IX, X and (in four-factor products) VII; it rapidly reverses warfarin and is used for Xa inhibitor bleeding.
- **Fibrinogen concentrate** replaces fibrinogen without the volume of cryoprecipitate.
- **Recombinant activated factor VII** is licensed for haemophilia with inhibitors, congenital factor VII deficiency and Glanzmann thrombasthenia (and, in some countries, severe post-partum haemorrhage unresponsive to uterotonics); off-label use in surgical and trauma bleeding has not improved survival and increases arterial thrombosis, so it is a last resort only after acidosis, hypothermia, fibrinogen and platelets have been corrected.`,
        },
      ],
    },
    {
      title: `Massive Haemorrhage, Damage Control and Transfusion`,
      content: `Massive haemorrhage is variously defined as transfusion of 10 or more units of red cells in 24 hours, more than 4 units in 1 hour with ongoing need, or replacement of half the blood volume within 3 hours. Practical definitions are better: bleeding that is causing shock and is not yet controlled. The principles are to stop the bleeding as fast as possible, keep the patient alive in the meantime with balanced resuscitation, and avoid the lethal triad.`,
      subsections: [
        {
          title: `Recognition and the massive transfusion protocol`,
          content: `Early recognition saves lives. Predictors include a penetrating mechanism, systolic pressure of 90 mmHg or less, heart rate of 120 or more and a positive FAST scan (the ABC score, in which two or more positive items predict massive transfusion), together with a shock index above 1, a raised lactate and a significant base deficit.

A **massive transfusion protocol** is a pre-agreed hospital procedure that delivers blood products rapidly in fixed packs, with one named person coordinating communication with the blood bank. A typical approach:

1. Call for help, declare the massive haemorrhage, and nominate a team leader and a communicator.
2. Control obvious bleeding: pressure, tourniquet, pelvic binder, packing.
3. Obtain wide-bore access, send group and cross-match, FBC, coagulation, fibrinogen, blood gas and calcium.
4. Give tranexamic acid within 3 hours of injury.
5. Transfuse red cells and plasma early in a ratio close to 1:1, with platelets, using group O emergency blood until group-specific blood arrives.
6. Give fibrinogen replacement to keep fibrinogen above about 1.5–2 g/L, platelets above 50 × 10^9/L (above 100 × 10^9/L in brain injury), and replace ionised calcium.
7. Warm all fluids and the patient, and correct acidosis by restoring perfusion rather than with bicarbonate.
8. Move to definitive control in theatre or angiography without delay; stand the protocol down once bleeding stops.

The PROPPR trial (2015) compared plasma, platelets and red cells in 1:1:1 and 1:1:2 ratios; there was no significant difference in 24-hour or 30-day mortality, but more patients in the 1:1:1 group achieved haemostasis and fewer died of exsanguination in the first 24 hours.`,
        },
        {
          title: `Damage control resuscitation and surgery`,
          content: `**Damage control resuscitation** combines permissive hypotension (targeting a systolic pressure of about 80–90 mmHg or a palpable radial pulse until bleeding is controlled, but not in head injury, where a higher pressure is needed to maintain cerebral perfusion), minimal crystalloid, early blood products, TXA, warming and calcium.

**Damage control surgery** recognises that the physiologically exhausted patient (hypothermic, acidotic, coagulopathic) will die from a long definitive operation. It proceeds in stages:

1. Abbreviated laparotomy: control haemorrhage by packing, ligation, shunting or balloon tamponade, and control contamination by stapling off injured bowel; leave the abdomen open with a temporary closure.
2. Resuscitation in the intensive care unit: rewarm, correct coagulopathy and acidosis, ventilate, monitor for abdominal compartment syndrome.
3. Planned re-look at 24–72 hours: remove packs, perform definitive repairs and anastomoses, close the abdomen when possible.

Indications include deep shock, pH below about 7.2, temperature below about 35 °C, established coagulopathy, inaccessible venous injury, and massive transfusion requirement. Endovascular techniques (angioembolisation of pelvic, splenic and hepatic bleeding, and REBOA in specialised centres) complement surgery where available.`,
        },
        {
          title: `Blood components and transfusion complications`,
          content: `| Component | Contents | Typical adult dose | Main indications |
|---|---|---|---|
| Red cells | Red cells in additive solution | 1 unit raises Hb by about 10 g/L | Restore oxygen-carrying capacity |
| Fresh frozen plasma | All coagulation factors | 15–20 mL/kg | Massive haemorrhage, multiple factor deficiency, warfarin reversal without PCC |
| Cryoprecipitate | Fibrinogen, VIII, vWF, XIII | About 1 unit per 10 kg, or two pools | Fibrinogen below 1.5 g/L with bleeding (2 g/L in obstetrics) |
| Platelets | Pooled or apheresis | One adult dose | Bleeding with low or dysfunctional platelets |
| Fresh whole blood | All components, warm | As needed | Massive haemorrhage where components are unavailable |

Transfusion thresholds for stable surgical patients are restrictive: a haemoglobin trigger of about 70 g/L for most and about 80 g/L in cardiovascular disease, as randomised trials show restrictive strategies are as safe as liberal ones. These triggers do not apply to actively bleeding patients, who are transfused according to loss and haemodynamics.

Complications include acute haemolytic reaction from ABO incompatibility (usually an identification error, so check at the bedside), febrile and allergic reactions, transfusion-associated circulatory overload, transfusion-related acute lung injury, transfusion-transmitted infection (HIV, hepatitis B and C, syphilis and, in Nigeria, malaria), bacterial contamination (especially platelets stored at room temperature), and, with massive transfusion, hypothermia, hypocalcaemia from citrate, hyperkalaemia, dilutional coagulopathy and acidosis. Transfusion-associated graft-versus-host disease is a risk with fresh blood from relatives, which is why directed donations from first-degree relatives should be irradiated where possible.`,
        },
        {
          title: `Blood conservation strategies`,
          content: `- Detect and treat pre-operative anaemia, most often iron deficiency, with oral or intravenous iron weeks before elective major surgery.
- Stop or manage antithrombotic drugs appropriately.
- Use meticulous technique, appropriate positioning, local adrenaline, tourniquets, tranexamic acid and controlled hypotension when suitable.
- **Intra-operative cell salvage** collects, washes and returns the patient's own red cells; it is valuable in ruptured ectopic pregnancy, ruptured aortic aneurysm, major orthopaedic and spinal surgery. Contamination with bowel content and malignancy were traditionally contraindications; current guidance accepts its use in some of these cases with leucocyte filters, but local policy varies.
- Acute normovolaemic haemodilution and pre-operative autologous donation have limited roles.
- Minimise blood sampling volumes in intensive care.`,
        },
      ],
    },
    {
      title: `Post-operative Bleeding`,
      content: `Post-operative bleeding must be detected early, because the signs are often subtle until a large volume has been lost. The ward team should know which patients are at risk, which observations matter, and when to call the senior surgeon.`,
      subsections: [
        {
          title: `Recognition`,
          content: `- **Haemodynamic signs**: rising pulse, falling pulse pressure, then falling blood pressure; restlessness, pallor, cold peripheries, sweating; falling urine output.
- **Local signs**: blood soaking the dressing, swelling of the wound, tense or expanding haematoma, increasing abdominal girth, blood in drains. A drain can block with clot, so a dry drain does not exclude bleeding.
- **Laboratory**: falling haemoglobin (a late sign, because haemoglobin does not fall until volume is replaced), rising lactate.
- **Specific dangers**: a neck haematoma after thyroid or carotid surgery can obstruct the airway; bleeding after tonsillectomy may be swallowed; retroperitoneal bleeding after femoral puncture or renal surgery may be hidden.

After thyroidectomy, a tense neck haematoma with stridor is an emergency: open the skin and strap muscles at the bedside (the SCOOP approach: skin exposure, cut sutures, open skin, open muscles, pack) to release the pressure, then return to theatre.`,
        },
        {
          title: `Surgical or coagulopathic bleeding?`,
          content: `| Feature | Surgical bleeding | Coagulopathic bleeding |
|---|---|---|
| Site | One site, the operative field | Generalised: wound, drains, cannula sites, mucosa, urine |
| Rate | Brisk, may be pulsatile, persistent | Diffuse ooze, often slower |
| Clot | Clots form normally in drain bags and dressings | Blood fails to clot or clots dissolve |
| Coagulation tests | Normal or mildly deranged | Clearly abnormal (or abnormal viscoelastic test) |
| Response to correction | Continues despite normal tests and products | Improves after correction of specific defect |
| Treatment | Return to theatre | Correct defects; surgery only if bleeding persists |

In practice, correct the coagulopathy while preparing to return to theatre, and do not let abnormal tests delay re-exploration when the bleeding is clearly surgical.`,
        },
        {
          title: `Management algorithm`,
          content: `1. Assess airway, breathing and circulation; give oxygen; insert two large-bore cannulae; call the senior surgeon and anaesthetist.
2. Apply pressure to an externally bleeding wound; elevate a limb.
3. Send FBC, coagulation screen, fibrinogen, cross-match and blood gas; perform a bedside clotting test if laboratory support is slow.
4. Resuscitate with blood rather than large volumes of crystalloid; activate the massive transfusion protocol if criteria are met.
5. Review the drug chart: stop anticoagulant and antiplatelet drugs, give reversal agents as appropriate, consider tranexamic acid.
6. Keep the patient warm and correct calcium.
7. Decide on intervention: return to theatre for surgical bleeding, haemodynamic instability, expanding haematoma, or ongoing loss despite correction; consider interventional radiology for accessible arterial bleeding; observe only if the patient is stable, bleeding is slowing and coagulopathy is being corrected.
8. Document findings, communicate with the patient and family, and review the case at the morbidity and mortality meeting.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Settings`,
      content: `Physiology, bleeding signs and the consequences of blood loss vary across groups, and the haemostatic plan must be adapted accordingly. The plan must also fit the hospital: what is ideal in a fully resourced centre is not always available, and the surgeon must know which simple measures carry most of the benefit.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `Blood volume is about 80–90 mL/kg in neonates and about 80 mL/kg in children, so a loss that would be trivial in an adult may be a third of a baby's circulation. Children compensate with tachycardia and vasoconstriction and maintain blood pressure until late, then collapse suddenly. Calculate the maximum allowable blood loss before operation and measure swab weight and suction volumes carefully. A common formula is: maximum allowable blood loss = estimated blood volume × (starting haematocrit minus lowest acceptable haematocrit) ÷ starting haematocrit. For example, a 10 kg child has a blood volume of about 800 mL; with a starting haematocrit of 36% and a lowest acceptable value of 24%, the allowable loss is about 800 × 12 ÷ 36, or roughly 270 mL. Weigh swabs (1 g of extra weight is about 1 mL of blood) and keep a running total on the theatre board.

**Circumcision** is the first haemostatic challenge for many Nigerian boys, and prolonged bleeding after it is a common first presentation of haemophilia or vitamin K deficiency bleeding. Any boy who bleeds after circumcision should have a coagulation screen and factor assay before further surgery, and a family history should be taken. Ensure vitamin K prophylaxis at birth. Unexplained bruising in a child needs consideration of both a bleeding disorder and non-accidental injury; tests for the former must not delay safeguarding when indicated. Desmopressin carries a particular risk of hyponatraemic seizures in young children.`,
        },
        {
          title: `The elderly`,
          content: `Older patients are more likely to take anticoagulants and antiplatelet drugs, have fragile vessels and skin, and have impaired renal clearance of drugs such as LMWH and dabigatran. They tolerate blood loss poorly because of limited cardiac reserve, and beta-blockers may mask tachycardia. Falls on anticoagulants cause delayed intracranial haemorrhage, so a low threshold for CT scanning is needed. Restrictive transfusion triggers apply, but anaemia worsens myocardial ischaemia, and the threshold may be set higher in cardiovascular disease.`,
        },
        {
          title: `Pregnancy and obstetric surgery`,
          content: `Pregnancy is a hypercoagulable state: fibrinogen rises to about 4–6 g/L, factors VII, VIII and vWF increase, and fibrinolysis is reduced. Plasma volume expands by about 40–50%, so a woman may lose a large volume before showing signs. A fibrinogen that would be normal outside pregnancy (2 g/L) is low in late pregnancy and predicts severe post-partum haemorrhage.

Obstetric causes of coagulopathy include placental abruption, amniotic fluid embolism, severe pre-eclampsia and HELLP syndrome (haemolysis, elevated liver enzymes and low platelets), sepsis and retained dead fetus. Management of PPH combines uterotonics, uterine massage, tranexamic acid within 3 hours, early fibrinogen replacement, balloon tamponade, compression sutures, uterine or internal iliac artery ligation and hysterectomy when needed. Ruptured ectopic pregnancy, common in our general surgical and gynaecological emergencies, is a good indication for cell salvage where available. Anticoagulated pregnant women (mechanical valves, thromboembolism) need joint planning around delivery, and warfarin is generally avoided in the first trimester because of embryopathy and near term because it anticoagulates the fetus, although some women with mechanical valves stay on it under specialist care.`,
        },
        {
          title: `Patients who decline blood`,
          content: `Jehovah's Witnesses and others may decline transfusion of whole blood, red cells, plasma and platelets, while individuals vary in accepting fractions (albumin, clotting factor concentrates, cryoprecipitate) and cell salvage in continuity with the circulation. Discuss each product explicitly and document the decision; an informed, competent adult's refusal must be respected even if it leads to death. Optimise haemoglobin before surgery (iron, erythropoietin where available), stop antithrombotics, minimise blood tests, use meticulous technique, energy devices, tranexamic acid, staged procedures and early intervention for bleeding. Children of such families present legal and ethical issues that are handled through hospital procedures and, where necessary, the courts.`,
        },
        {
          title: `Resource-limited settings: the challenge`,
          content: `Many hospitals in Nigeria and West Africa operate with intermittent blood supplies, dependence on family replacement donors, limited laboratory hours, few platelet or cryoprecipitate preparations, and no viscoelastic testing or factor concentrates. Good outcomes are still possible if the team plans ahead and uses simple, evidence-based measures well.`,
        },
        {
          title: `Practical measures that work`,
          content: `- **Plan blood before elective surgery**: confirm the patient's group, arrange donors early, treat anaemia weeks in advance, and do not start a major operation without blood available.
- **Use tranexamic acid** generously within its evidence: trauma within 3 hours, PPH, and elective surgery with expected significant blood loss.
- **Bedside tests**: the 20-minute whole blood clotting test detects incoagulable blood in snakebite and gross coagulopathy; observing clot formation and lysis in a plain glass tube gives a crude estimate of fibrinogen and fibrinolysis.
- **Fresh whole blood** from screened donors provides red cells, plasma and functional platelets together and is a reasonable resource for massive haemorrhage when components are unavailable, provided screening for HIV, hepatitis B and C, syphilis and malaria is done and records are kept.
- **Simple technique**: pressure, packing, ligation, transfixion and bipolar diathermy are cheap and reliable; abdominal packing with planned re-look is an essential damage control skill for the district surgeon.
- **Know when to transfer**: patients with known haemophilia or complex coagulopathy should have elective surgery in a centre with haematology and factor support; stabilise and transfer when safe rather than embarking on surgery that cannot be supported.
- **Audit**: record blood loss, transfusion and re-operation rates; local data improve practice more than imported figures.`,
        },
        {
          title: `Herbal remedies and late presentation`,
          content: `Herbal and traditional preparations are widely used in our communities and some have antiplatelet or anticoagulant effects, but their composition is usually unknown. Ask about them directly and non-judgementally, and when in doubt allow a period off them before elective surgery. Late presentation with large tumours, long-standing obstruction, malnutrition and sepsis means that many patients arrive vitamin K deficient and anaemic; parenteral vitamin K, nutritional support and treatment of infection before surgery reduce bleeding. Traditional bone setting, scarification and other procedures may also leave wounds and infections that complicate haemostasis at the time of definitive surgery.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Most operative and post-operative bleeding is surgical (an unsecured vessel) and is cured by surgical control; haemostatic failure is less common but must be recognised because re-operation alone will not stop it.`,
    `The cell-based model of coagulation (initiation, amplification, propagation on platelet surfaces) explains why haemophilia causes serious bleeding while factor XII deficiency causes none.`,
    `Reactionary haemorrhage occurs within 24 hours of operation, often from a slipped ligature or a vessel opening as blood pressure recovers; secondary haemorrhage occurs at 7–14 days from infection eroding a vessel.`,
    `A structured bleeding history is the best pre-operative screen; routine coagulation testing in unselected patients is a poor predictor of bleeding.`,
    `PT reflects factors VII, X, V, II and fibrinogen; APTT reflects factors XII, XI, IX, VIII and the common pathway; normal screening tests do not exclude mild von Willebrand disease, platelet function defects or factor XIII deficiency.`,
    `Stop warfarin 5 days before high-bleeding-risk surgery and reserve heparin bridging for very high thrombotic risk; for urgent reversal give four-factor PCC plus intravenous vitamin K.`,
    `DOACs need no bridging; with normal renal function they are usually omitted for 1–2 days according to procedural bleeding risk, and dabigatran needs longer in renal impairment; idarucizumab reverses dabigatran.`,
    `Do not stop dual antiplatelet therapy after recent coronary stenting without cardiology input; aspirin is continued for most operations.`,
    `Tranexamic acid saves lives in trauma and post-partum haemorrhage when given within 3 hours: 1 g intravenously over 10 minutes, then 1 g over 8 hours in trauma.`,
    `Massive haemorrhage needs a protocol: early control of bleeding, red cells and plasma close to 1:1 with platelets, fibrinogen above about 1.5–2 g/L, calcium, warming and damage control surgery.`,
    `In carpet viper envenomation, incoagulable blood on the 20-minute whole blood clotting test indicates antivenom, which is the only effective treatment for the coagulopathy.`,
    `Bleeding after circumcision in a Nigerian boy is a common first presentation of haemophilia or vitamin K deficiency and must be investigated before further surgery.`,
  ],

  examTips: [
    `When asked to classify haemorrhage, give both classifications: by cause (surgical versus haemostatic failure) and by timing (primary, reactionary, secondary), with examples of each.`,
    `Draw the coagulation cascade for the laboratory tests, then explain the cell-based model for physiology; examiners reward candidates who know why the cascade model is incomplete.`,
    `For any vignette with an abnormal clotting result, state the pattern (PT, APTT, platelets) and use it to narrow the differential before naming investigations such as mixing studies or factor assays.`,
    `Quote tranexamic acid trials accurately: CRASH-2 for trauma, CRASH-3 for head injury, WOMAN for post-partum haemorrhage, HALT-IT for gastrointestinal bleeding (no benefit), and the 3-hour window.`,
    `In peri-operative drug questions, always balance thrombotic risk against bleeding risk, and mention when to stop, whether to bridge, and when to restart.`,
    `In a massive haemorrhage viva, open with control of bleeding and calling for help, then describe the protocol in order; mention the lethal triad and damage control surgery.`,
    `Know the dose rules: protamine about 1 mg per 100 units of heparin (maximum 50 mg), desmopressin 0.3 micrograms/kg, factor VIII 1 IU/kg raising the level by about 2%.`,
  ],

  clinicalPearls: [
    `When sudden heavy bleeding occurs in theatre, put a finger or a pack on it, tell the anaesthetist and wait: blind clamping in a pool of blood injures nerves, ureters and veins.`,
    `A dry drain does not mean no bleeding; drains block with clot, and the abdomen and neck must be examined.`,
    `If wounds, cannula sites and urine are all bleeding, think coagulopathy; if only one site bleeds briskly, think surgical bleeding and return to theatre.`,
    `Bleeding that starts hours after a dry operation suggests a coagulation factor deficiency such as haemophilia; immediate oozing suggests a platelet or von Willebrand problem.`,
    `A normal PT does not exclude a significant apixaban or rivaroxaban effect; ask when the last tablet was taken.`,
    `In late pregnancy a fibrinogen of 2 g/L is low, and in post-partum haemorrhage it predicts severe bleeding.`,
    `Hypocalcaemia from citrate is easy to miss during massive transfusion; check ionised calcium and replace it, because calcium is needed for clotting and for cardiac contractility.`,
    `Use bipolar, not monopolar, diathermy on the penis and digits and in patients with pacemakers.`,
    `Oxidised cellulose and gelatin swell: never leave them packed into bony foramina or around the spinal cord.`,
  ],

  commonMistakes: [
    `Ordering routine coagulation screens on every patient and then delaying surgery for a prolonged APTT caused by factor XII deficiency or lupus anticoagulant in a patient with no bleeding history.`,
    `Giving fresh frozen plasma to correct a raised INR in a stable cirrhotic patient before a minor procedure; it rarely corrects the INR and expands volume.`,
    `Stopping aspirin or clopidogrel in a patient with a recent coronary stent without cardiology advice, risking fatal stent thrombosis.`,
    `Bridging every warfarinised patient with heparin; for most patients with atrial fibrillation bridging increases bleeding without reducing thromboembolism.`,
    `Resuscitating haemorrhagic shock with large volumes of crystalloid, which dilutes clotting factors, worsens acidosis and hypothermia, and raises blood pressure enough to dislodge clot.`,
    `Giving tranexamic acid more than 3 hours after injury in trauma, or using it routinely in upper gastrointestinal bleeding, where trials show no benefit.`,
    `Treating carpet viper envenomation with fresh frozen plasma instead of antivenom, or incising the bite of a patient whose blood is incoagulable.`,
    `Re-operating repeatedly on a patient with diffuse coagulopathic oozing without first correcting temperature, calcium, fibrinogen and platelets.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on haemostasis, blood transfusion and surgical technique.`,
    `Brunicardi FC, Andersen DK, Billiar TR, et al., eds. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019. Chapter on hemostasis, surgical bleeding and transfusion.`,
    `Hoffbrand AV, Steensma DP. Hoffbrand's Essential Haematology. 8th ed. Oxford: Wiley-Blackwell; 2019.`,
    `Srivastava A, Santagostino E, Dougall A, et al. WFH Guidelines for the Management of Hemophilia, 3rd edition. Haemophilia. 2020;26(Suppl 6):1–158.`,
    `Chee YL, Crawford JC, Watson HG, Greaves M. Guidelines on the assessment of bleeding risk prior to surgery or invasive procedures. British Committee for Standards in Haematology. Br J Haematol. 2008;140(5):496–504.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN): an international, randomised, double-blind, placebo-controlled trial. Lancet. 2017;389(10084):2105–2116.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.`,
    `HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927–1936.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation. N Engl J Med. 2015;373(9):823–833.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant (PAUSE). JAMA Intern Med. 2019;179(11):1469–1478.`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27:80.`,
    `Brohi K, Singh J, Heron M, Coats T. Acute traumatic coagulopathy. J Trauma. 2003;54(6):1127–1130.`,
    `Taylor FB Jr, Toh CH, Hoots WK, Wada H, Levi M. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86(5):1327–1330.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `World Health Organization Regional Office for Africa. Guidelines for the Prevention and Clinical Management of Snakebite in Africa. Brazzaville: WHO AFRO; 2010.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman has a total thyroidectomy. Four hours later she becomes restless and complains that her neck feels tight. The neck is swollen and tense, and she has early stridor. What is the most appropriate immediate action?`,
      options: [
        `Intubate the trachea on the ward before any other step`,
        `Give intravenous tranexamic acid and observe for 30 minutes`,
        `Open the skin and strap muscle layers at the bedside to evacuate the haematoma`,
        `Arrange an urgent ultrasound scan of the neck`,
        `Send a coagulation screen and transfuse fresh frozen plasma`,
      ],
      correctAnswer: 2,
      explanation: `This is reactionary haemorrhage after thyroidectomy with airway compromise from a tense haematoma. The immediate life-saving step is to release the pressure by opening the skin sutures and strap muscles at the bedside, then return to theatre to secure the bleeding vessel. Intubation through a distorted, compressed airway is very difficult and may fail before decompression. Tranexamic acid, imaging and clotting tests waste time while the airway closes and do not relieve the compression.`,
    },
    {
      id: 'q2',
      question: `A 3-year-old boy bled for two days after circumcision as a baby. He now has a swollen, warm right knee after a minor fall. Platelet count and PT are normal, and the APTT is prolonged. A 50:50 mix with normal plasma corrects the APTT. What is the most likely diagnosis?`,
      options: [
        `Haemophilia A or B`,
        `Lupus anticoagulant`,
        `Immune thrombocytopenia`,
        `Vitamin K deficiency bleeding`,
        `Factor XII deficiency`,
      ],
      correctAnswer: 0,
      explanation: `A boy with post-circumcision bleeding and a haemarthrosis, isolated prolonged APTT and correction on mixing has a factor deficiency in the intrinsic pathway, most likely haemophilia A or B; factor VIII and IX assays will distinguish them. Lupus anticoagulant fails to correct on mixing and causes thrombosis rather than bleeding. Immune thrombocytopenia gives a low platelet count. Vitamin K deficiency prolongs the PT first. Factor XII deficiency prolongs the APTT but causes no bleeding.`,
    },
    {
      id: 'q3',
      question: `A 68-year-old man on warfarin for atrial fibrillation (no previous stroke, no valve disease) is booked for elective open right hemicolectomy. His INR is 2.6. What is the most appropriate plan for his warfarin?`,
      options: [
        `Continue warfarin and operate at the current INR`,
        `Stop warfarin 2 days before surgery and give fresh frozen plasma on the morning of operation`,
        `Stop warfarin 5 days before surgery and bridge with therapeutic enoxaparin until the night before`,
        `Stop warfarin 5 days before surgery without bridging, and check the INR the day before`,
        `Switch to aspirin 300 mg daily for the week before surgery`,
      ],
      correctAnswer: 3,
      explanation: `For high-bleeding-risk surgery warfarin is stopped 5 days before, aiming for an INR of 1.5 or less checked the day before. The BRIDGE trial showed that bridging in atrial fibrillation without very high thrombotic risk does not reduce thromboembolism and doubles major bleeding, so bridging is not indicated here. Operating at an INR of 2.6 risks serious bleeding. Plasma is a poor, slow method of elective reversal, and aspirin gives no meaningful stroke protection while adding bleeding risk.`,
    },
    {
      id: 'q4',
      question: `A 25-year-old motorcyclist arrives 90 minutes after a crash with a pelvic fracture, pulse 128 per minute and blood pressure 82/50 mmHg. A pelvic binder is applied and blood is requested. Which additional drug treatment is most strongly supported by trial evidence at this point?`,
      options: [
        `Recombinant activated factor VII 90 micrograms/kg intravenously`,
        `Tranexamic acid 1 g intravenously over 10 minutes followed by 1 g over 8 hours`,
        `Vitamin K 10 mg intravenously`,
        `Desmopressin 0.3 micrograms/kg intravenously`,
        `Sodium bicarbonate 8.4% 100 mL intravenously`,
      ],
      correctAnswer: 1,
      explanation: `CRASH-2 showed that tranexamic acid, 1 g over 10 minutes then 1 g over 8 hours, reduces death from bleeding in trauma, with benefit confined to administration within 3 hours of injury; at 90 minutes he is well within the window. Recombinant factor VIIa has not improved survival in trauma and increases arterial thrombosis. Vitamin K and desmopressin address deficits he does not have. Bicarbonate does not correct the acidosis of shock, which needs restoration of perfusion and control of bleeding.`,
    },
    {
      id: 'q5',
      question: `A farmer from northern Nigeria is bitten on the ankle while harvesting. Six hours later his gums are bleeding and the bite site oozes. Blood placed in a clean glass tube has not clotted after 20 minutes. What is the most important treatment?`,
      options: [
        `Fresh frozen plasma 15 mL/kg intravenously`,
        `Incision and suction of the bite site`,
        `Tranexamic acid 1 g intravenously`,
        `A tight arterial tourniquet above the bite`,
        `Polyvalent antivenom effective against the carpet viper`,
      ],
      correctAnswer: 4,
      explanation: `Incoagulable blood on the 20-minute whole blood clotting test after a bite in the Nigerian savannah indicates venom-induced consumption coagulopathy, usually from the carpet viper. Antivenom neutralises the circulating venom and is the only effective treatment. Plasma replacement is consumed by venom that is still circulating. Incision causes uncontrolled bleeding in incoagulable blood, and tourniquets cause ischaemia without benefit. Tranexamic acid does not address the venom procoagulant consumption of fibrinogen.`,
    },
    {
      id: 'q6',
      question: `A 60-year-old man had a drug-eluting coronary stent inserted 6 weeks ago for an acute coronary syndrome and takes aspirin and ticagrelor. He has a symptomatic but uncomplicated inguinal hernia. What is the best management?`,
      options: [
        `Stop both antiplatelet drugs 7 days before hernia repair next week`,
        `Defer the hernia repair until dual antiplatelet therapy is complete, after cardiology review`,
        `Stop ticagrelor and replace it with enoxaparin for surgery next week`,
        `Proceed with repair next week on both drugs with platelet transfusion available`,
        `Stop aspirin only and operate next week`,
      ],
      correctAnswer: 1,
      explanation: `Premature interruption of dual antiplatelet therapy soon after stenting for an acute coronary syndrome carries a high risk of stent thrombosis, which is often fatal. An uncomplicated hernia can safely wait, so elective surgery should be deferred until the recommended duration of therapy is complete, with cardiology input. Stopping both drugs is dangerous, and heparin does not protect a stent. Operating on both drugs adds bleeding risk for no gain, and stopping aspirin alone removes protection needlessly.`,
    },
    {
      id: 'q7',
      question: `Three hours into a laparotomy for a ruptured spleen and liver laceration, a 30-year-old man has a temperature of 34.2 °C, arterial pH 7.08 and diffuse oozing from all raw surfaces after 12 units of blood. The spleen has been removed. What is the most appropriate next step?`,
      options: [
        `Formal hepatic resection of the lacerated segment`,
        `Close the abdomen primarily and transfer to the ward`,
        `Give sodium bicarbonate and continue with definitive repair`,
        `Pack the liver, apply temporary abdominal closure and resuscitate in intensive care`,
        `Continue to suture-ligate each oozing point until the field is dry`,
      ],
      correctAnswer: 3,
      explanation: `Hypothermia, acidosis and coagulopathy (the lethal triad) after massive transfusion are classic indications for damage control surgery: pack the bleeding liver, leave the abdomen open with a temporary closure, and correct physiology in intensive care before a planned re-look. Definitive hepatic resection prolongs the operation in a dying patient. Primary closure risks compartment syndrome and further bleeding. Bicarbonate does not correct shock acidosis, and chasing diffuse coagulopathic ooze with sutures does not stop it.`,
    },
    {
      id: 'q8',
      question: `A 52-year-old woman on apixaban 5 mg twice daily for atrial fibrillation has normal renal function and is booked for elective laparoscopic cholecystectomy, a low to moderate bleeding risk procedure. When should her last dose of apixaban be taken?`,
      options: [
        `Two days before the day of surgery`,
        `The evening before surgery`,
        `The morning of surgery`,
        `Five days before surgery with LMWH bridging`,
        `Seven days before surgery`,
      ],
      correctAnswer: 0,
      explanation: `For a low to moderate bleeding risk operation with normal renal function, apixaban is omitted for one full day before surgery, so the last dose is taken two days before the operation day, as in the PAUSE study approach. Taking it the evening before or the morning of surgery leaves significant anticoagulant activity. Bridging is not needed with DOACs because of their short half-life, and stopping for 5 or 7 days exposes the patient to needless stroke risk.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old woman with heavy periods and nosebleeds since childhood bled heavily after a dental extraction. Her platelet count, PT and APTT are normal. Her mother has similar symptoms. Which disorder is most likely?`,
      options: [
        `Haemophilia A`,
        `Factor VII deficiency`,
        `Vitamin K deficiency`,
        `Immune thrombocytopenia`,
        `Type 1 von Willebrand disease`,
      ],
      correctAnswer: 4,
      explanation: `Lifelong mucocutaneous bleeding (menorrhagia, epistaxis, dental bleeding) with an affected mother suggests an autosomal dominant disorder of primary haemostasis, most likely type 1 von Willebrand disease, which often has normal screening tests and needs vWF antigen, activity and factor VIII assays. Haemophilia A is X-linked, rarely affects women severely and prolongs the APTT. Factor VII and vitamin K deficiency prolong the PT. Immune thrombocytopenia gives a low platelet count.`,
    },
    {
      id: 'q10',
      question: `A 55-year-old man with alcoholic cirrhosis needs an ultrasound-guided diagnostic paracentesis. His INR is 1.9, platelets 92 × 10^9/L and fibrinogen 2.1 g/L. He is not bleeding. What is the most appropriate management of his coagulation results before the procedure?`,
      options: [
        `Transfuse fresh frozen plasma 15 mL/kg to bring the INR below 1.5`,
        `Give two pools of cryoprecipitate`,
        `Proceed without prophylactic blood products`,
        `Transfuse one adult dose of platelets`,
        `Postpone until the INR normalises with oral vitamin K`,
      ],
      correctAnswer: 2,
      explanation: `In cirrhosis haemostasis is rebalanced, and the INR poorly predicts procedural bleeding. Paracentesis is low risk, and prophylactic plasma is not recommended: it rarely corrects the INR, expands volume and raises portal pressure. Fibrinogen of 2.1 g/L and platelets of 92 × 10^9/L are adequate, so cryoprecipitate and platelets are unnecessary. Vitamin K will not normalise an INR caused by poor hepatic synthesis, so waiting for it simply delays the diagnosis.`,
    },
    {
      id: 'q11',
      question: `A patient receiving prophylactic enoxaparin after an elective total hip replacement is reviewed on the seventh post-operative day. His platelet count falls from 260 to 95 × 10^9/L and his left calf becomes swollen. What is the most appropriate action?`,
      options: [
        `Stop enoxaparin and start a non-heparin anticoagulant such as fondaparinux or argatroban`,
        `Continue enoxaparin and transfuse platelets`,
        `Switch from enoxaparin to unfractionated heparin infusion`,
        `Stop all anticoagulation and give platelet transfusion`,
        `Start warfarin immediately at full dose`,
      ],
      correctAnswer: 0,
      explanation: `A fall in platelets of more than 50% around day 5–10 of heparin with new thrombosis strongly suggests heparin-induced thrombocytopenia, a prothrombotic immune disorder. All heparin must stop and a non-heparin anticoagulant be started. Switching to unfractionated heparin continues the trigger. Stopping anticoagulation leaves a high thrombosis risk, and platelet transfusion may fuel thrombosis. Warfarin started alone in acute HIT can cause venous limb gangrene through protein C depletion.`,
    },
    {
      id: 'q12',
      question: `Ten days after an inguinal lymph node dissection complicated by deep wound infection and skin necrosis over the femoral vessels, a patient has a sudden small bleed from the wound followed an hour later by a large arterial haemorrhage. What type of haemorrhage is this?`,
      options: [
        `Primary haemorrhage`,
        `Reactionary haemorrhage`,
        `Secondary haemorrhage`,
        `Coagulopathic haemorrhage from dilution`,
        `Haemorrhage from heparin-induced thrombocytopenia`,
      ],
      correctAnswer: 2,
      explanation: `Secondary haemorrhage occurs typically 7–14 days after injury or surgery when infection erodes a vessel wall, and it is often heralded by a small warning bleed. Primary haemorrhage occurs at the time of operation, and reactionary haemorrhage within the first 24 hours. Dilutional coagulopathy follows massive transfusion and causes generalised ooze, not a sudden arterial bleed. Heparin-induced thrombocytopenia causes thrombosis rather than haemorrhage.`,
    },
    {
      id: 'q13',
      question: `A 70-year-old man on dabigatran 150 mg twice daily is brought in with a perforated duodenal ulcer and needs an emergency laparotomy. His last dose was 4 hours ago and his creatinine clearance is 55 mL/min. Which agent is most appropriate to reverse the anticoagulant?`,
      options: [
        `Protamine sulphate 50 mg intravenously`,
        `Vitamin K 10 mg intravenously`,
        `Fresh frozen plasma 15 mL/kg`,
        `Desmopressin 0.3 micrograms/kg`,
        `Idarucizumab 5 g intravenously`,
      ],
      correctAnswer: 4,
      explanation: `Idarucizumab is a specific antibody fragment that binds dabigatran and reverses its effect within minutes, allowing emergency surgery. Protamine reverses heparin, not direct thrombin inhibitors. Vitamin K corrects warfarin and vitamin K deficiency only. Fresh frozen plasma has little effect on dabigatran because the drug inhibits the thrombin generated from it. Desmopressin acts on vWF and factor VIII release and does not counter thrombin inhibition. Dialysis is an alternative if idarucizumab is unavailable.`,
    },
    {
      id: 'q14',
      question: `During cardiac catheterisation a patient received 10,000 units of unfractionated heparin intravenously 30 minutes ago. He now has a major retroperitoneal bleed. What is the appropriate dose of protamine sulphate?`,
      options: [
        `10 mg`,
        `25 mg`,
        `100 mg`,
        `50 mg`,
        `200 mg`,
      ],
      correctAnswer: 3,
      explanation: `About 1 mg of protamine neutralises 80–100 units of recently given heparin. Even allowing for some clearance over 30 minutes, the remaining heparin would need well over 50 mg, but the maximum single dose is 50 mg because excess protamine is itself anticoagulant and causes hypotension and anaphylactoid reactions. So 50 mg is given slowly and the APTT rechecked. 10 mg and 25 mg are inadequate for this load, and 100 mg or 200 mg exceed the safe single dose.`,
    },
    {
      id: 'q15',
      question: `A 34-year-old woman has a post-partum haemorrhage of 1,500 mL after vaginal delivery despite oxytocin and uterine massage. Her fibrinogen is 1.8 g/L. In addition to further uterotonics, which management is most appropriate?`,
      options: [
        `Withhold fibrinogen replacement because 1.8 g/L is within the normal non-pregnant range`,
        `Give tranexamic acid 1 g intravenously and replace fibrinogen`,
        `Give recombinant factor VIIa as first-line haemostatic therapy`,
        `Give vitamin K 10 mg intravenously`,
        `Give desmopressin 0.3 micrograms/kg`,
      ],
      correctAnswer: 1,
      explanation: `The WOMAN trial showed that tranexamic acid 1 g intravenously, given within 3 hours of birth, reduces death from bleeding in post-partum haemorrhage. In pregnancy fibrinogen normally rises to about 4–6 g/L, so 1.8 g/L is low and predicts severe bleeding; replacement with cryoprecipitate or concentrate to above about 2 g/L is recommended. Recombinant factor VIIa is a last resort. Vitamin K and desmopressin do not address consumption of fibrinogen in obstetric haemorrhage.`,
    },
    {
      id: 'q16',
      question: `A 28-year-old man is brought in after a stab wound to the abdomen. Pulse 130 per minute, systolic blood pressure 85 mmHg, and FAST scan shows free fluid. According to the ABC score, what does this combination predict?`,
      options: [
        `A low likelihood of needing any transfusion`,
        `A need for non-operative management with serial examination`,
        `A need for heparin thromboprophylaxis on arrival`,
        `A high likelihood of needing massive transfusion`,
        `A need for desmopressin before laparotomy`,
      ],
      correctAnswer: 3,
      explanation: `The Assessment of Blood Consumption score gives one point each for penetrating mechanism, systolic pressure of 90 mmHg or less, heart rate of 120 or more and positive FAST; two or more points predict massive transfusion. This patient scores four, so the massive transfusion protocol should be activated with immediate laparotomy. Non-operative management is inappropriate in shock with free fluid. Thromboprophylaxis is withheld while bleeding, and desmopressin has no role in traumatic haemorrhage.`,
    },
    {
      id: 'q17',
      question: `A 65-year-old man with chronic kidney disease on haemodialysis needs a tunnelled line and has oozing from previous puncture sites. Platelet count, PT and APTT are normal; haemoglobin is 75 g/L. Which measure most directly improves his uraemic platelet dysfunction?`,
      options: [
        `Platelet transfusion of two adult doses`,
        `Desmopressin 0.3 micrograms/kg intravenously`,
        `Fresh frozen plasma 15 mL/kg`,
        `Vitamin K 10 mg intravenously`,
        `Protamine sulphate 50 mg intravenously`,
      ],
      correctAnswer: 1,
      explanation: `Uraemia impairs platelet function despite a normal count and normal clotting tests. Desmopressin releases vWF and factor VIII from endothelium and shortens bleeding within an hour; adequate dialysis, correction of anaemia and conjugated oestrogens also help. Transfused platelets quickly acquire the same uraemic defect. Plasma and vitamin K correct factor deficiencies that he does not have. Protamine reverses heparin and is not indicated without heparin effect; it may itself impair clotting.`,
    },
    {
      id: 'q18',
      question: `During a laparoscopic appendicectomy using monopolar diathermy, the surgeon notices nothing unusual. Three days later the patient develops peritonitis from a small bowel perforation well away from the operative field. What is the most likely mechanism?`,
      options: [
        `Return electrode plate burn`,
        `Ignition of alcoholic skin preparation`,
        `Bipolar thermal spread`,
        `Interference with an implanted pacemaker`,
        `Stray current from insulation failure or capacitive coupling`,
      ],
      correctAnswer: 4,
      explanation: `In laparoscopic monopolar surgery, insulation failure, direct coupling and capacitive coupling can deliver current to bowel outside the camera's view. The thermal injury often goes unnoticed and perforates days later. A return plate burn affects the skin under the plate, and skin preparation fires cause immediate superficial burns. Bipolar spread is limited to tissue between the forceps tips. Pacemaker interference causes arrhythmia, not bowel injury.`,
    },
    {
      id: 'q19',
      question: `A 4-year-old boy in a rural hospital is booked for elective repair of an inguinal hernia that reduces easily. His mother reports that he bled for several days after circumcision. No factor assays or concentrates are available locally. What is the most appropriate course?`,
      options: [
        `Arrange transfer to a centre with haematology support and factor assays before surgery`,
        `Proceed with surgery and treat any bleeding with tranexamic acid alone`,
        `Give intramuscular vitamin K and operate the next day`,
        `Give aspirin to reduce thrombosis risk and then operate`,
        `Operate under spinal anaesthesia to reduce blood loss`,
      ],
      correctAnswer: 0,
      explanation: `Prolonged bleeding after circumcision is a common first presentation of haemophilia in Nigerian boys. Surgery in a possible haemophiliac without factor assays or concentrate risks fatal bleeding, so if the procedure can wait he should be transferred to a centre with haematology support. Tranexamic acid alone does not replace missing factor. Intramuscular injections are hazardous in haemophilia and vitamin K will not help it. Aspirin is contraindicated, and neuraxial anaesthesia risks spinal haematoma.`,
    },
    {
      id: 'q20',
      question: `After 14 units of red cells and 4 units of plasma during repair of a ruptured abdominal aortic aneurysm, a patient has diffuse oozing, a prolonged QT interval on the monitor and falling blood pressure despite filling. Which deficit is most likely being overlooked?`,
      options: [
        `Hypokalaemia from stored blood`,
        `Hypernatraemia from plasma`,
        `Hypocalcaemia from citrate`,
        `Hypermagnesaemia from crystalloid`,
        `Hyperphosphataemia from red cell additive`,
      ],
      correctAnswer: 2,
      explanation: `Citrate in stored blood components binds ionised calcium. Rapid massive transfusion, particularly with impaired hepatic clearance, causes hypocalcaemia, which prolongs the QT interval, depresses myocardial contractility and impairs clotting because calcium is needed at several steps of coagulation. Stored blood tends to cause hyperkalaemia, not hypokalaemia. Plasma does not cause clinically significant hypernatraemia, and the other options are not typical complications of massive transfusion.`,
    },
    {
      id: 'q21',
      question: `During a lumbar laminectomy, the surgeon wants to control oozing from the epidural space and the bony edges. Which choice of haemostatic agent is most appropriate?`,
      options: [
        `Pack oxidised cellulose firmly into the neural foramen and leave it in place`,
        `Pack a gelatin sponge into the foramen and leave it in place`,
        `Apply generous bone wax to all exposed bone including the foramen`,
        `Inject bovine thrombin into the epidural veins`,
        `Use small amounts of bone wax on cut bone, and remove any gelatin or cellulose from around the roots before closure`,
      ],
      correctAnswer: 4,
      explanation: `Bone wax in the smallest effective amount controls bleeding from cut bone, though it impairs bone healing and raises infection risk. Gelatin and oxidised cellulose swell, so they must not be left packed into foramina or around the cord and roots, where compression can cause neurological injury; excess should be removed. Generous bone wax increases the foreign body problems. Thrombin must never be injected intravascularly because it causes thrombosis and embolism.`,
    },
    {
      id: 'q22',
      question: `A 50-year-old man needs elective excision of a large retroperitoneal sarcoma. He has no history of bleeding, takes no medication and has a normal examination. His pre-operative APTT is prolonged at 55 s (normal 26–36 s) with normal PT and platelets. What is the most appropriate next step?`,
      options: [
        `Repeat the APTT on a fresh sample and perform a mixing study with factor assays`,
        `Cancel surgery permanently because of the bleeding risk`,
        `Transfuse fresh frozen plasma 15 mL/kg on the morning of surgery and proceed`,
        `Give vitamin K and repeat the test in 6 hours`,
        `Proceed with surgery and ignore the result`,
      ],
      correctAnswer: 0,
      explanation: `An isolated prolonged APTT in a person with no bleeding history may be a sampling artefact, factor XII deficiency or lupus anticoagulant, none of which causes surgical bleeding, but mild haemophilia or factor XI deficiency must be excluded before major surgery. Repeating the test and performing a mixing study with factor assays clarifies the cause. Cancelling surgery or giving plasma blindly is unjustified, vitamin K corrects the PT not an isolated APTT, and ignoring the result risks missing a real deficiency.`,
    },
    {
      id: 'q23',
      question: `A 78-year-old woman with stable angina, on bisoprolol, is two days after a hemiarthroplasty. She is asymptomatic, haemodynamically stable and not bleeding, with a haemoglobin of 84 g/L. What is the most appropriate transfusion decision?`,
      options: [
        `Transfuse two units now to raise the haemoglobin above 100 g/L`,
        `Transfuse fresh whole blood to restore clotting factors`,
        `Do not transfuse; monitor and treat iron deficiency`,
        `Transfuse one unit of platelets`,
        `Transfuse plasma 15 mL/kg`,
      ],
      correctAnswer: 2,
      explanation: `Restrictive thresholds are as safe as liberal ones in stable surgical patients: about 70 g/L in most and about 80 g/L in those with cardiovascular disease. At 84 g/L, asymptomatic and stable, she does not need transfusion; she should be monitored for symptoms or ischaemia and given iron. Transfusing to above 100 g/L adds risk, including circulatory overload in the elderly, without proven benefit. Whole blood, platelets and plasma treat bleeding or coagulopathy, which she does not have.`,
    },
    {
      id: 'q24',
      question: `A 35-year-old man with mild haemophilia A (baseline factor VIII 12%) requires elective dental extractions. A test dose of desmopressin previously raised his factor VIII to 45%. Which regimen is most appropriate?`,
      options: [
        `Factor IX concentrate before extraction`,
        `Prothrombin complex concentrate before extraction`,
        `Fresh frozen plasma 15 mL/kg before extraction`,
        `Desmopressin before extraction with oral tranexamic acid and mouthwash for several days`,
        `No haemostatic treatment because mild haemophilia does not bleed`,
      ],
      correctAnswer: 3,
      explanation: `In mild haemophilia A with a documented response, desmopressin releases endogenous factor VIII and is sufficient for minor surgery, combined with tranexamic acid to counter the intense fibrinolysis of the oral mucosa. Factor IX concentrate treats haemophilia B, not A. Prothrombin complex concentrate contains vitamin K dependent factors, not factor VIII. Plasma contains little factor VIII per millilitre and needs large volumes. Mild haemophilia does cause serious bleeding after surgery and dental extraction.`,
    },
    {
      id: 'q25',
      question: `A septic 58-year-old woman with faecal peritonitis has oozing from cannula sites. Platelets 38 × 10^9/L, PT prolonged by 7 s, fibrinogen 0.8 g/L and D-dimer markedly raised. Which intervention is most important for her coagulopathy?`,
      options: [
        `Start a therapeutic heparin infusion`,
        `Urgent source control of the peritonitis with supportive blood components`,
        `Tranexamic acid 1 g intravenously every 8 hours`,
        `Recombinant activated factor VII`,
        `Vitamin K alone and observe`,
      ],
      correctAnswer: 1,
      explanation: `These results give an ISTH score well above five, indicating overt DIC driven by sepsis. DIC is always secondary, so treating the cause by surgical source control is the most important step, with platelets, plasma and fibrinogen replacement for bleeding. Heparin is reserved for thrombosis-dominant DIC and would worsen bleeding here. Tranexamic acid may promote microvascular thrombosis in sepsis-associated DIC. Recombinant factor VIIa is not indicated, and vitamin K alone will not reverse consumption.`,
    },
  ],
};

export default article;
