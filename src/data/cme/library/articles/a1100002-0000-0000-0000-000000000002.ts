import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Blood Conservation Strategies and Autotransfusion in Modern Surgical Practice',

  overview: `Blood is a scarce, perishable and imperfect drug. Every unit that reaches a surgical patient in Enugu was given by a volunteer or, far more often in our setting, by a relative recruited at short notice as a "replacement donor". It must then be grouped, cross-matched, screened for transfusion-transmissible infections and stored at the right temperature, and it still carries risks that no laboratory can remove completely. At the same time, anaemia and surgical bleeding are among the commonest reasons that operations are cancelled, delayed or complicated. Blood conservation is the set of measures that let us operate safely while using as little donor blood as possible.

The modern framework for this is **Patient Blood Management (PBM)**: a patient-centred, evidence-based, multidisciplinary approach that manages the patient's own blood as a resource. PBM rests on three pillars: optimise the patient's own red cell mass, minimise blood loss, and harness the patient's physiological tolerance of anaemia while using evidence-based transfusion thresholds. Autotransfusion, the return of a patient's own blood, is one family of tools within the second pillar. It includes preoperative autologous donation, acute normovolaemic haemodilution, intraoperative cell salvage and postoperative salvage from drains. In many African hospitals a simple, low-cost form of intraoperative autotransfusion (collecting blood from the abdomen in a ruptured ectopic pregnancy, or from the chest in haemothorax, filtering it and giving it back) has saved lives where banked blood was simply not available.

This lecture builds from first principles. It starts with oxygen delivery and why healthy people tolerate surprisingly low haemoglobin concentrations, explains the risks and costs of allogeneic (donor) blood, and then works through each pillar of PBM as it applies on the surgical ward, in theatre and in the emergency room. Each technique is described with its indications, contraindications, practical steps and complications. Special groups (children, the elderly, pregnant women, patients with sickle cell disease, and Jehovah's Witnesses who decline blood) are considered separately, and the final sections translate the principles into a practical plan for a resource-limited hospital such as ours. A medical student should finish able to explain the principles; a house officer should finish able to apply them safely at 2 a.m.`,

  learningObjectives: [
    'Define Patient Blood Management and describe its three pillars, giving practical examples of each in preoperative, intraoperative and postoperative care.',
    'Explain the physiology of oxygen delivery and the compensatory responses that allow tolerance of normovolaemic anaemia, and identify patients whose tolerance is reduced.',
    'Detect, investigate and treat preoperative anaemia, choosing appropriately between oral iron, intravenous iron, haematinics and erythropoiesis-stimulating agents, and decide when surgery should be deferred.',
    'Describe the principles, indications, contraindications, techniques and complications of preoperative autologous donation, acute normovolaemic haemodilution, intraoperative cell salvage and postoperative drain salvage.',
    'Apply surgical, anaesthetic and pharmacological measures (including tranexamic acid) to minimise operative blood loss, with correct doses and timing.',
    'Calculate estimated blood volume and maximum allowable blood loss, and apply restrictive, evidence-based transfusion thresholds and single-unit transfusion practice.',
    'Plan blood conservation for special groups: children, the elderly, pregnant women, patients with haemoglobinopathies and patients who decline transfusion.',
    'Adapt blood conservation strategies to a resource-limited setting, including safe low-cost autotransfusion in ectopic pregnancy and haemothorax.',
  ],

  sections: [
    {
      title: 'Why Blood Conservation Matters',
      content: `Transfusion of allogeneic blood is one of the commonest procedures performed in hospital, and surgical patients receive a large share of it. For decades the reflex was simple: if the haemoglobin was low, or if the operation was big, give blood. Three developments changed that reflex. First, the HIV epidemic of the 1980s showed how a blood supply can transmit lethal infection. Second, large observational studies repeatedly found that transfusion was associated with more infection, longer stay and higher mortality, even after adjustment for illness severity. Third, randomised trials showed that giving less blood, using lower haemoglobin triggers, was at least as safe as giving more in most patient groups.

The result is a shift from asking "how much blood should this patient have?" to asking "how can this patient avoid needing blood at all?". The World Health Organization (WHO) endorsed PBM through a World Health Assembly resolution in 2010 and published a policy brief in 2021 urging all member states to implement it.`,
      subsections: [
        {
          title: 'Key definitions',
          content: `- **Allogeneic transfusion**: transfusion of blood or components from another person (a donor). Sometimes called homologous transfusion.
- **Autologous transfusion (autotransfusion)**: the collection and reinfusion of the patient's own blood. It may be collected before surgery (predeposit), during surgery (haemodilution or salvage) or after surgery (drain salvage).
- **Patient Blood Management (PBM)**: the timely application of evidence-based medical and surgical concepts designed to maintain haemoglobin concentration, optimise haemostasis and minimise blood loss, in an effort to improve patient outcome.
- **Blood conservation**: an umbrella term for all measures that reduce the need for allogeneic blood. It is older than PBM and focuses more narrowly on techniques.
- **Transfusion trigger (threshold)**: the haemoglobin concentration, or clinical state, at which transfusion is recommended.
- **Bloodless surgery**: surgery planned so that no allogeneic blood is used, classically for patients who decline transfusion on religious grounds. The techniques developed for these patients are now used for everyone.`,
        },
        {
          title: 'Why it matters in Nigeria',
          content: `The arguments for blood conservation are stronger, not weaker, in a low-resource setting.

- **Supply**: WHO reports that many low- and middle-income countries collect far less blood per head of population than high-income countries, and that a large proportion of their supply still comes from family replacement or paid donors rather than voluntary non-remunerated donors, who are the safest. Nigeria fits this pattern.
- **Safety**: the background prevalence of hepatitis B, hepatitis C, HIV and syphilis in the donor population is higher than in high-income countries, and the "window period" (infection present but tests negative) is a real risk when screening relies on rapid tests rather than nucleic acid testing.
- **Logistics**: power interruptions threaten the cold chain, and emergency blood may simply not be available at night.
- **Cost**: in many Nigerian hospitals the family pays for each unit, its screening and its cross-match, as well as the transport of donors.
- **Disease burden**: anaemia is common before surgery because of iron deficiency, malaria, hookworm and other helminths, sickle cell disease, chronic kidney disease, HIV and malignancy. Obstetric haemorrhage remains a leading cause of maternal death in sub-Saharan Africa.

In short, the blood we do not need to use is blood available for the patient who truly needs it.`,
        },
      ],
    },
    {
      title: 'Physiology: Oxygen Delivery and Anaemia Tolerance',
      content: `To understand why we can safely withhold blood, start with oxygen delivery. The tissues do not need haemoglobin for its own sake; they need oxygen.

**Oxygen delivery (DO2) = cardiac output × arterial oxygen content (CaO2)**

**CaO2 = (1.34 × Hb × SaO2) + (0.003 × PaO2)**

Here Hb is in g/dL, SaO2 is a fraction and PaO2 is in mmHg. Almost all oxygen is carried bound to haemoglobin; dissolved oxygen contributes very little at normal pressures. A healthy adult at rest delivers about 1,000 mL of oxygen per minute but consumes only about 250 mL per minute, so the oxygen extraction ratio is about 25%. That fourfold reserve is why moderate anaemia is well tolerated.`,
      subsections: [
        {
          title: 'Compensation for normovolaemic anaemia',
          content: `When haemoglobin falls but the circulating volume is maintained (normovolaemic anaemia), the body compensates in several ways.

- **Increased cardiac output**: blood viscosity falls, so venous return and stroke volume rise; heart rate also rises. Cardiac output can roughly double.
- **Increased oxygen extraction**: tissues extract a larger fraction of delivered oxygen, so the mixed venous saturation falls.
- **Redistribution of flow**: blood is diverted towards the heart and brain, organs with high oxygen demand.
- **Rightward shift of the oxygen dissociation curve**: 2,3-diphosphoglycerate (2,3-DPG) rises over hours to days, so haemoglobin releases oxygen more readily.
- **Improved microcirculatory flow**: lower viscosity improves capillary perfusion, which is the physiological basis of haemodilution.

Studies in healthy volunteers subjected to isovolaemic haemodilution showed that many tolerated haemoglobin concentrations around 50 g/L at rest, with subtle cognitive changes appearing at lower values. Ill surgical patients have less reserve, but the principle is the same: **volume first, red cells second**.`,
        },
        {
          title: 'Who tolerates anaemia poorly',
          content: `The compensation above depends on a heart that can increase its output and on coronary arteries that can increase their flow. The heart already extracts most of the oxygen delivered to it, so it can only meet extra demand by increasing coronary flow. Tolerance is therefore reduced in:

- ischaemic heart disease, valvular heart disease (especially aortic stenosis) and heart failure;
- the elderly, whose cardiac reserve is lower;
- sepsis, fever and other states of high oxygen consumption;
- hypoxaemia from lung disease, because SaO2 falls as well;
- patients on beta-blockers, which blunt the heart-rate response;
- **hypovolaemia**: this is crucial. Anaemia with a full circulation is tolerated; anaemia with an empty circulation is not. A bleeding, hypovolaemic patient loses both compensation mechanisms at once.

The house officer must therefore interpret a haemoglobin result in context. A stable patient with a haemoglobin of 75 g/L and no symptoms does not need blood; a patient with the same value who is actively bleeding, tachycardic and hypotensive needs resuscitation and probably blood, regardless of the number.`,
        },
        {
          title: 'Haemoglobin lags behind bleeding',
          content: `In acute haemorrhage the patient loses whole blood, so the concentration of haemoglobin in the remaining blood is initially unchanged. The haemoglobin falls only as interstitial fluid shifts into the vessels over hours, or when crystalloid is infused. A normal haemoglobin early after major bleeding is therefore falsely reassuring. Judge acute blood loss by the clinical picture (pulse, blood pressure, capillary refill, urine output, conscious level, lactate) and by measured losses, not by a single haemoglobin.`,
        },
      ],
    },
    {
      title: 'Risks and Costs of Allogeneic Transfusion',
      content: `Transfusion is often lifesaving, and nothing in this lecture should make a house officer hesitate to transfuse a patient who is exsanguinating. But each unit carries risks, and the decision to transfuse should be a deliberate one. The commonest serious hazards in haemovigilance reports from high-income countries are not infections but errors: the wrong blood given to the wrong patient, and transfusion-associated circulatory overload.`,
      subsections: [
        {
          title: 'Classification of transfusion hazards',
          content: `| Category | Hazard | Key features |
|---|---|---|
| Immunological, acute | Acute haemolytic reaction | Usually ABO incompatibility from a labelling or bedside error; fever, loin pain, hypotension, haemoglobinuria, DIC |
| Immunological, acute | Febrile non-haemolytic reaction | Fever and rigors from donor leucocyte cytokines; commonest reaction; reduced by leucodepletion |
| Immunological, acute | Allergic reaction and anaphylaxis | Urticaria to anaphylaxis; IgA-deficient recipients at particular risk |
| Immunological, acute | Transfusion-related acute lung injury (TRALI) | Hypoxia and bilateral infiltrates within 6 hours; donor antibodies against recipient leucocytes |
| Non-immunological, acute | Transfusion-associated circulatory overload (TACO) | Pulmonary oedema from volume; elderly, cardiac and renal patients, small adults |
| Non-immunological, acute | Massive transfusion effects | Hypothermia, hypocalcaemia, hyperkalaemia, dilutional coagulopathy, acidosis |
| Immunological, delayed | Delayed haemolytic reaction | Fall in haemoglobin and jaundice about 3–14 days later from an anamnestic antibody response |
| Immunological, delayed | Alloimmunisation | Antibodies that complicate future cross-matching and pregnancy (haemolytic disease of the newborn) |
| Immunological, delayed | Transfusion-associated graft-versus-host disease | Rare, usually fatal; prevented by irradiating components for at-risk recipients |
| Infectious | Viral, bacterial and parasitic transmission | HBV, HCV, HIV, syphilis, malaria, bacterial contamination (especially platelets) |
| Other | Iron overload | Chronic transfusion recipients such as those with thalassaemia or sickle cell disease |`,
        },
        {
          title: 'Transfusion-related immunomodulation',
          content: `Allogeneic blood modulates the recipient's immune system. The phenomenon was first noticed when kidney grafts survived better in previously transfused recipients. In surgery, observational data link perioperative transfusion with increased postoperative infection and, in some cancers such as colorectal cancer, with earlier recurrence. Whether transfusion causes these outcomes, or simply marks sicker patients who bleed more, remains debated, and randomised evidence is mixed. The practical message is that transfusion is not neutral, and avoiding unnecessary units is sensible.`,
        },
        {
          title: 'Storage lesion and cost',
          content: `Stored red cells change over time: 2,3-DPG falls, potassium leaks out, cells become less deformable and free haemoglobin accumulates. Large randomised trials (for example ABLE, RECESS and INFORM) did not show that fresher blood improves outcomes in adults, so the storage lesion is not a reason to refuse older blood. It is, however, a reminder that a transfused red cell does not work as well as the patient's own cells in the first hours.

The true cost of a unit includes donor recruitment, testing, processing, storage, cross-matching, administration, monitoring and the management of reactions. Activity-based costing studies abroad have found the total cost to be several times the purchase price. In Nigeria much of this cost falls directly on the family.`,
        },
      ],
    },
    {
      title: 'Patient Blood Management: The Three Pillars',
      content: `PBM organises blood conservation into three pillars, each applied in three phases of care. Thinking in this grid helps a team make sure that nothing is missed. The table summarises the main interventions; the following sections explain them.

| Phase | Pillar 1: optimise red cell mass | Pillar 2: minimise blood loss | Pillar 3: tolerate anaemia |
|---|---|---|---|
| Preoperative | Detect and treat anaemia; treat iron deficiency; time surgery for haemoglobin recovery | Stop or bridge anticoagulants and antiplatelets; correct coagulopathy; plan surgical technique; consider autologous donation | Assess cardiopulmonary reserve; agree a patient-specific transfusion threshold |
| Intraoperative | Time surgery to follow optimisation | Meticulous haemostasis; tranexamic acid; normothermia; positioning; tourniquets; cell salvage; haemodilution | Optimise cardiac output, ventilation and oxygenation; restrictive transfusion |
| Postoperative | Treat anaemia (iron, nutrition); stimulate erythropoiesis | Monitor and stop bleeding early; reduce phlebotomy; drain salvage; reverse anticoagulants | Restrictive thresholds; single-unit transfusion; maximise oxygen delivery; treat infection |

The 2018 Frankfurt international consensus conference on PBM (published 2019) made recommendations across these areas, including routine detection and management of preoperative anaemia, iron supplementation for iron-deficient patients, and restrictive thresholds in most stable adults.`,
      subsections: [
        {
          title: 'The PBM team',
          content: `PBM is not the business of one department. In a teaching hospital the team includes the surgeon, the anaesthetist, the haematologist and blood bank staff, the general practitioner or referring physician who first sees the anaemic patient, nursing staff who measure losses and administer blood, and the pharmacist. In practice the house officer often carries the task: checking the haemoglobin at the first clinic visit, starting iron, chasing results and ensuring that cross-matched blood is used only when needed. A short, written hospital protocol makes this reproducible.`,
        },
        {
          title: 'Blood ordering schedules',
          content: `A **maximum surgical blood ordering schedule (MSBOS)** lists, for each common elective operation, how many units should be cross-matched beforehand, based on local audit of actual use. Many procedures need only a "group and save" (the sample is grouped and screened for antibodies and the blood bank can issue compatible blood quickly if needed). The **cross-match to transfusion (C:T) ratio** measures waste: a ratio above about 2 suggests over-ordering. Over-ordering ties up units, wastes reagents and denies blood to other patients, and audits in many hospitals, including Nigerian ones, have found high C:T ratios for elective surgery.`,
        },
      ],
    },
    {
      title: 'Pillar One: Preoperative Anaemia',
      content: `Preoperative anaemia is common, affecting around one-third of patients presenting for major surgery in international series, and more in low-resource settings. It is an independent risk factor for transfusion, complications and death after surgery. It is also usually treatable. **Anaemia is a diagnosis to be explained, not just a number to be corrected**: a low haemoglobin may be the first sign of colorectal cancer, chronic kidney disease or a haemoglobinopathy.`,
      subsections: [
        {
          title: 'Definition and timing of screening',
          content: `WHO defines anaemia as haemoglobin below 130 g/L in adult men, below 120 g/L in non-pregnant women and below 110 g/L in pregnancy. The international consensus statement on perioperative anaemia (Muñoz and colleagues, 2017) argued that a target of at least 130 g/L is reasonable for both sexes before major surgery, because women have a smaller blood volume and lose a greater proportion of their red cell mass for the same bleed.

For elective surgery with expected blood loss over about 500 mL, or a transfusion risk of more than 10%, the haemoglobin should be checked as early as possible, ideally **4–6 weeks before surgery**, so that there is time to investigate and treat. Checking the haemoglobin the evening before theatre leaves only two choices: cancel, or transfuse.`,
        },
        {
          title: 'Investigating the anaemic patient',
          content: `Start with the full blood count and red cell indices, then target further tests.

| Finding | Likely cause | Next tests |
|---|---|---|
| Low MCV, low ferritin | Iron deficiency (blood loss, poor intake, hookworm, menorrhagia, GI malignancy) | Stool for occult blood and ova, endoscopy where indicated, menstrual history |
| Low or normal MCV, ferritin normal or high, low transferrin saturation | Anaemia of inflammation, often with functional iron deficiency | CRP, renal function, search for chronic infection or malignancy |
| High MCV | Vitamin B12 or folate deficiency, alcohol, liver disease, hypothyroidism, drugs | B12, folate, liver function, thyroid function, blood film |
| Normal MCV, low reticulocytes | Chronic kidney disease, marrow failure, mixed deficiency | Creatinine and eGFR, blood film, marrow assessment if unexplained |
| Raised reticulocytes, raised bilirubin | Haemolysis (sickle cell disease, G6PD deficiency, malaria) | Haemoglobin electrophoresis, blood film, malaria parasites, G6PD assay |

**Interpreting ferritin**: ferritin below 30 µg/L indicates absent iron stores. Ferritin is an acute-phase protein, so in inflammation it may be normal despite iron deficiency; a ferritin below about 100 µg/L with transferrin saturation below 20% suggests iron deficiency in the presence of inflammation. In our setting always ask about malaria and screen for it, and consider HIV testing with consent where the cause is unclear.`,
        },
        {
          title: 'Oral iron',
          content: `Oral iron is cheap, safe and effective for uncomplicated iron deficiency when there are at least 6–8 weeks before surgery.

- **Ferrous sulphate 200 mg tablets** contain about 65 mg of elemental iron (the equivalent US preparation is labelled 325 mg). One tablet once daily is enough for most adults.
- Iron absorption is regulated by hepcidin, which rises for about 24 hours after a dose. Studies of alternate-day dosing found that a single dose every other day can be absorbed as well or better, with fewer gastrointestinal side effects. Many guidelines now recommend once daily or alternate-day dosing rather than two or three times daily.
- Take on an empty stomach if tolerated, with vitamin C (for example orange juice); avoid tea, coffee, milk and antacids at the same time.
- Expect the haemoglobin to rise by about 10–20 g/L over 2–4 weeks; failure to respond suggests non-adherence, malabsorption, ongoing loss or a wrong diagnosis.
- Side effects (nausea, epigastric pain, constipation, black stools) are the main reason for poor adherence. Warn the patient that black stools are expected.
- Oral iron is poorly absorbed in inflammation because hepcidin blocks absorption, so it often fails in anaemia of inflammation and active inflammatory bowel disease.`,
        },
        {
          title: 'Intravenous iron',
          content: `Intravenous iron is preferred when oral iron has failed or is not tolerated, when absorption is impaired, when there are fewer than about 6 weeks until surgery, or when the deficit is large.

- **Calculating the deficit (Ganzoni formula)**: total iron deficit (mg) = weight (kg) × (target Hb − actual Hb in g/dL) × 2.4 + iron for stores (usually 500 mg).
- **Ferric carboxymaltose**: up to 1,000 mg (maximum 20 mg/kg) as a single infusion over about 15 minutes, repeated after a week if needed.
- **Ferric derisomaltose**: up to 20 mg/kg as a single infusion.
- **Iron sucrose**: 100–200 mg per dose, given several times over two or three weeks; cheaper and more widely available in Nigeria.
- Modern preparations rarely cause anaphylaxis, but each infusion must be given where resuscitation is available, with observation for at least 30 minutes. Older high-molecular-weight iron dextran carried a higher risk.
- Avoid during active bacteraemia, and in the first trimester of pregnancy.
- Ferric carboxymaltose can cause hypophosphataemia, sometimes prolonged.

The PREVENTT trial (Lancet, 2020) found that a single dose of intravenous iron before major abdominal surgery in unselected anaemic patients did not reduce the need for transfusion, although it raised haemoglobin and reduced readmissions. The lesson is to diagnose iron deficiency properly, and to give iron early enough to work.`,
        },
        {
          title: 'Other treatments before surgery',
          content: `- **Vitamin B12 and folate**: replace deficiencies (for example folic acid 5 mg orally daily; hydroxocobalamin 1 mg intramuscularly according to a loading schedule). Never give folate alone to a patient with B12 deficiency because it may precipitate subacute combined degeneration of the cord.
- **Erythropoiesis-stimulating agents (ESAs)**: recombinant erythropoietin raises the reticulocyte count within days and the haemoglobin over about 2–4 weeks, but is expensive, needs adequate iron and carries a thrombotic risk. It is used mainly in chronic kidney disease, in patients who decline blood, and occasionally to support autologous donation. Doses vary between protocols, so follow local haematology advice. ESAs should be used with great caution in patients with active cancer, in whom they have been linked with tumour progression and thrombosis.
- **Treat contributing conditions**: antimalarials, deworming (for example albendazole), treatment of menorrhagia, optimisation of chronic kidney disease, nutritional support.
- **Defer surgery** when the operation is elective, the anaemia is significant and treatable, and the delay will not harm the patient. For cancer surgery the delay must be weighed against tumour progression, which is why early detection matters.`,
        },
        {
          title: 'Managing drugs that increase bleeding',
          content: `Part of preoperative planning (and strictly part of pillar two) is reviewing antithrombotic drugs.

- **Aspirin** for secondary prevention after stenting or stroke is often continued for most operations; stopping it for a patient with a recent coronary stent can be fatal. Discuss with the cardiologist.
- **Clopidogrel** is usually stopped about 5 days before major elective surgery, if the cardiac indication allows.
- **Warfarin** is usually stopped about 5 days before surgery, with the INR checked the day before; patients at high thrombotic risk (for example mechanical mitral valves) need bridging with heparin.
- **Direct oral anticoagulants** are stopped 1–3 days or more before surgery depending on the drug, the renal function and the bleeding risk of the operation.
- **Herbal and traditional remedies** are commonly used in Nigeria and some (for example ginkgo, garlic and ginger in large amounts) can impair haemostasis. Ask specifically.

Also screen for a bleeding history: easy bruising, prolonged bleeding after dental extraction or circumcision, menorrhagia, and family history. A structured bleeding history is more useful than routine clotting screens in a patient with no risk factors.`,
        },
      ],
    },
    {
      title: 'Preoperative Autologous Donation',
      content: `Preoperative autologous donation (PAD), also called predeposit, involves the patient donating one or more units of their own blood in the weeks before elective surgery. The blood is stored in the blood bank and given back during or after the operation if needed. It was widely used in the 1980s and 1990s, driven by fear of HIV transmission, and is now used much less in high-income countries because the allogeneic supply has become very safe and because PAD has important drawbacks.`,
      subsections: [
        {
          title: 'Technique',
          content: `1. Select a suitable patient for an operation with a high likelihood of transfusion, a predictable date and a reliable blood bank.
2. Confirm haemoglobin of at least about 110 g/L before each donation and give oral or intravenous iron throughout.
3. Collect one unit (about 450 mL) at a time, usually weekly, starting 3–5 weeks before surgery.
4. Allow at least 72 hours, and preferably more, between the last donation and the operation so that plasma volume recovers.
5. Label, test and store units exactly as for allogeneic blood; the same bedside identity checks apply when the blood is returned.`,
        },
        {
          title: 'Advantages and disadvantages',
          content: `| Advantages | Disadvantages |
|---|---|
| Eliminates the risk of transfusion-transmitted infection from a donor | The patient often enters theatre more anaemic, increasing the chance of needing transfusion at all |
| Avoids alloimmunisation and most immune reactions | Clerical errors still occur, so the wrong unit can still be given |
| Useful for patients with rare blood groups or multiple antibodies | Bacterial contamination and storage lesion still apply |
| Reassures patients anxious about donor blood | Many units are never used and are discarded; poor cost-effectiveness |
| Can supplement a scarce supply | Requires a reliable date for surgery and a functioning blood bank and cold chain |

Contraindications include significant cardiac disease (unstable angina, severe aortic stenosis, recent myocardial infarction), active infection or bacteraemia (risk of contaminating the unit), significant anaemia and an uncertain date of surgery. Most Jehovah's Witnesses decline PAD because the blood leaves the body and is stored.`,
        },
      ],
    },
    {
      title: 'Pillar Two: Minimising Surgical Blood Loss',
      content: `The cheapest unit of blood is the one that never leaves the patient. Surgical technique is the single most powerful blood conservation tool, and it is entirely in the surgeon's hands. Anaesthetic measures complement it.`,
      subsections: [
        {
          title: 'Surgical principles',
          content: `- **Know the anatomy**: dissection in the correct tissue planes is relatively bloodless; most large bleeds come from straying out of the plane or from unrecognised vessels.
- **Meticulous haemostasis**: control each vessel as it is divided, with diathermy for small vessels and ligatures or clips for larger ones. Do not leave a bleeding point "for later".
- **Diathermy and energy devices**: monopolar and bipolar diathermy, and where available ultrasonic or advanced bipolar vessel-sealing devices, reduce blood loss in many operations.
- **Local vasoconstrictor infiltration**: dilute adrenaline (for example 1 in 200,000 with local anaesthetic, or more dilute in tumescent solutions) reduces bleeding in skin, scalp, breast and plastic surgery and in burn excision. Respect maximum local anaesthetic doses.
- **Tourniquets**: a pneumatic tourniquet gives a bloodless field in limb surgery. Exsanguinate the limb first, record the inflation time, and release to check haemostasis before closure where appropriate.
- **Staged surgery**: in large burn excisions or major reconstructions, limiting the area operated on at one sitting limits loss.
- **Packing and pressure**: direct pressure and packing control most venous and diffuse bleeding; in major trauma, damage control surgery uses packing to buy time.
- **Interventional radiology**: preoperative embolisation of vascular tumours, and angioembolisation in pelvic or solid organ trauma, where available.
- **Minimally invasive surgery**: laparoscopic and endoscopic approaches generally reduce blood loss compared with open surgery for the same operation.`,
        },
        {
          title: 'Topical haemostatic agents',
          content: `| Agent | How it works | Typical use |
|---|---|---|
| Oxidised regenerated cellulose | Provides a scaffold for clot; low pH is mildly antibacterial | Diffuse oozing from raw surfaces |
| Gelatin sponge | Absorbs blood and provides a matrix for platelets | Oozing in bone and soft tissue |
| Collagen-based products | Activate platelets on contact | Solid organ surfaces |
| Bone wax | Mechanically blocks bleeding from cut bone | Sternum, skull; can impair bone healing and increase infection |
| Fibrin sealants | Fibrinogen plus thrombin form a clot | Liver, raw surfaces, graft fixation |
| Topical tranexamic acid | Antifibrinolytic applied to the wound | Joint replacement, burns, wound beds |

These agents are adjuncts. They do not replace identifying and controlling a bleeding vessel, and they are of little use against arterial bleeding.`,
        },
        {
          title: 'Anaesthetic measures',
          content: `- **Normothermia**: hypothermia impairs platelet function and clotting enzymes. Even mild hypothermia (about 1 °C below normal) increases blood loss and transfusion. Warm fluids, use warming blankets and cover the patient.
- **Positioning**: avoid venous congestion at the operative site; for example, head-up tilt in head and neck surgery and avoiding abdominal compression in prone spinal surgery.
- **Controlled (deliberate) hypotension**: lowering mean arterial pressure modestly reduces bleeding in selected operations such as some head and neck and orthopaedic procedures. It must be avoided in patients with cerebrovascular or coronary disease, and requires careful monitoring.
- **Regional anaesthesia**: spinal and epidural anaesthesia reduce blood loss in hip and pelvic surgery, partly through lower venous pressure.
- **Avoid acidosis and hypocalcaemia**, both of which impair coagulation, especially during massive transfusion.
- **Judicious fluids**: excess crystalloid dilutes clotting factors and platelets and raises venous pressure.`,
        },
        {
          title: 'Point-of-care coagulation testing',
          content: `Standard laboratory clotting tests (prothrombin time, activated partial thromboplastin time, fibrinogen, platelet count) take time and do not show how the clot behaves. Viscoelastic tests such as thromboelastography (TEG) and rotational thromboelastometry (ROTEM) measure clot formation, strength and lysis in whole blood within minutes, allowing targeted therapy (for example fibrinogen for a weak clot, antifibrinolytic for hyperfibrinolysis) rather than empirical plasma. They reduce transfusion in cardiac surgery and are increasingly used in trauma and obstetrics. They are not widely available in Nigeria; in their absence, send a fibrinogen level early in major haemorrhage, because fibrinogen falls first.`,
        },
      ],
    },
    {
      title: 'Pharmacological Blood Conservation',
      content: `Several drugs reduce bleeding or the need for transfusion. Of these, **tranexamic acid** is the most important to a Nigerian surgical team: it is cheap, widely available, effective and has been tested in very large trials.`,
      subsections: [
        {
          title: 'Tranexamic acid',
          content: `Tranexamic acid (TXA) is a synthetic lysine analogue. It blocks the lysine-binding sites on plasminogen, preventing it from binding to and breaking down fibrin. It therefore stabilises clots that have already formed; it does not make blood clot more readily.

- **Elective surgery**: a meta-analysis by Ker and colleagues (BMJ, 2012) of randomised trials found that TXA reduced the probability of transfusion by about one-third across many types of surgery. A typical adult dose is 1 g intravenously at induction (or 10–15 mg/kg), sometimes repeated; regimens differ by specialty.
- **Trauma**: the CRASH-2 trial (Lancet, 2010) randomised over 20,000 bleeding trauma patients and showed that TXA reduced death from bleeding and all-cause mortality. The regimen is **1 g intravenously over 10 minutes, then 1 g infused over 8 hours**. Benefit was greatest when given early; an exploratory analysis found that starting after 3 hours was associated with harm, so TXA should be given **within 3 hours of injury**.
- **Postpartum haemorrhage**: the WOMAN trial (Lancet, 2017), which recruited heavily from Nigeria and other African countries, showed that 1 g intravenously, with a second 1 g if bleeding continues after 30 minutes or restarts within 24 hours, reduced death from bleeding, especially when given within 3 hours of birth. WHO recommends TXA for all women with postpartum haemorrhage in addition to standard care.
- **Head injury**: CRASH-3 (Lancet, 2019) suggested benefit in mild to moderate traumatic brain injury when given early.
- **Gastrointestinal bleeding**: HALT-IT (Lancet, 2020) found no benefit for high-dose TXA in GI bleeding and an increase in venous thromboembolic events, so it is not recommended routinely for this indication.
- **Cautions**: give slowly (rapid injection causes hypotension); reduce the dose in renal impairment; high doses have been associated with seizures, particularly in cardiac surgery. Large trials did not show an increase in vascular occlusive events in surgery and trauma, but caution is advised in patients with recent thrombosis.`,
        },
        {
          title: 'Other haemostatic drugs',
          content: `| Drug | Mechanism | Main uses and notes |
|---|---|---|
| Desmopressin (DDAVP) | Releases von Willebrand factor and factor VIII from endothelium | Mild haemophilia A, von Willebrand disease type 1, uraemic platelet dysfunction; 0.3 µg/kg IV over 20–30 min; risk of hyponatraemia, restrict fluids |
| Vitamin K (phytomenadione) | Cofactor for synthesis of factors II, VII, IX and X | Warfarin reversal (5–10 mg IV for urgent reversal, slower onset over hours); vitamin K deficiency in obstructive jaundice and malnutrition |
| Prothrombin complex concentrate | Concentrated factors II, VII, IX and X | Rapid warfarin reversal with vitamin K; dose by weight and INR per product guidance |
| Protamine sulphate | Binds and neutralises heparin | Reverses unfractionated heparin; partial effect on low-molecular-weight heparin; can cause hypotension and anaphylaxis |
| Fibrinogen concentrate or cryoprecipitate | Replaces fibrinogen | Hypofibrinogenaemia in major haemorrhage and obstetric bleeding |
| Recombinant factor VIIa | Drives thrombin generation on platelet surfaces | Haemophilia with inhibitors; off-label use in massive haemorrhage is not supported and increases arterial thrombosis |
| Aprotinin | Serine protease inhibitor | Largely withdrawn after concerns about mortality in cardiac surgery; limited use in some countries |

In obstructive jaundice, which is common on our surgical wards, give vitamin K before surgery or ERCP; a common regimen is 10 mg intravenously daily for several days, checking the INR. This one step prevents much avoidable bleeding.`,
        },
        {
          title: 'Uterotonics and vasoconstrictors',
          content: `In obstetric surgery the most effective "blood conservation drug" is an uterotonic: oxytocin, ergometrine (avoid in hypertension) and misoprostol, with carbetocin where available. Their use is covered in the obstetric literature, but surgeons operating on gravid or postpartum women must ensure they are given. In myomectomy, intramyometrial vasopressin or tourniquets around the uterine vessels reduce blood loss and are commonly used in Nigerian gynaecology practice.`,
        },
      ],
    },
    {
      title: 'Acute Normovolaemic Haemodilution',
      content: `Acute normovolaemic haemodilution (ANH) is the removal of a measured volume of the patient's whole blood immediately before or after induction of anaesthesia, with simultaneous replacement by crystalloid or colloid to maintain the circulating volume. The collected blood is kept in the operating theatre at room temperature and returned to the patient later in the operation, usually after the main blood loss has stopped.

The principle is simple. If the patient bleeds while their blood is diluted, each millilitre lost contains fewer red cells. The red cells withdrawn earlier are returned once bleeding is controlled, together with fresh platelets and clotting factors.`,
      subsections: [
        {
          title: 'Calculations',
          content: `**Estimated blood volume (EBV)**: about 70 mL/kg in adult men and 65 mL/kg in adult women (values for children are in the special groups section).

**Volume to withdraw (V)**: V = EBV × (Hi − Hf) ÷ Hav, where Hi is the initial haematocrit, Hf is the target haematocrit after dilution and Hav is the average of the two.

**Worked example**: a 70 kg man has an EBV of about 4,900 mL. His haematocrit is 0.42 and the target after dilution is 0.30, so the average is 0.36 and V = 4,900 × (0.42 − 0.30) ÷ 0.36, which is about 1,630 mL, or roughly three to four units.

**Replacement**: crystalloid is traditionally given at about three times the volume withdrawn, because much of it leaves the circulation, while colloid is given volume for volume. Modern practice is guided by haemodynamic monitoring rather than fixed ratios.

The same formula, rearranged, gives the **maximum allowable blood loss (MABL)** before transfusion is considered: MABL = EBV × (Hi − Hf) ÷ Hav, with Hf now the lowest acceptable haematocrit. This is a useful planning tool for any operation, not just ANH.`,
        },
        {
          title: 'Technique and selection',
          content: `1. Select a patient with a good starting haemoglobin (usually at least 120 g/L), good cardiac reserve and an operation expected to lose a large volume of blood (often over 1,000 mL or more than 20% of blood volume).
2. Insert a large-bore cannula or arterial line; monitor blood pressure, heart rate, oxygen saturation and urine output.
3. Withdraw blood by gravity into standard anticoagulated donor bags placed on a scale or mixer, labelling each bag with the patient's identity, the time of collection and the bag number.
4. Replace volume at the same time to keep the patient normovolaemic.
5. Keep the bags in theatre, with the patient, at room temperature; return them within 8 hours (local policies vary).
6. Return the units in **reverse order of collection**: the last bag collected has the lowest haematocrit, while the first bag has the most red cells, platelets and clotting factors and is kept for last, when haemostasis is most needed.`,
        },
        {
          title: 'Benefits, limits and contraindications',
          content: `**Benefits**: no storage lesion, no compatibility testing, no infection risk, fresh platelets and clotting factors, low cost (only bags and fluid), and the blood never leaves the patient's circuit. Because the bags can stay connected to the patient in a continuous circuit, many Jehovah's Witnesses accept ANH, although this must be confirmed with each individual.

**Limits**: the red cell saving is modest unless the starting haemoglobin is high, a large volume is withdrawn and the blood loss is large. Meta-analyses have shown a reduction in allogeneic transfusion, but with considerable variation between trials.

**Contraindications**: pre-existing anaemia, ischaemic heart disease or significant valvular disease, severe lung disease, renal impairment (cannot handle the fluid load), coagulopathy, and situations where close monitoring is not possible.`,
        },
      ],
    },
    {
      title: 'Intraoperative Cell Salvage',
      content: `Intraoperative cell salvage (ICS) is the collection of blood shed into the operative field, its processing and its return to the patient. It is the most effective form of autotransfusion for operations with heavy, unpredictable bleeding, and in high-income countries it is standard in cardiac, vascular, major orthopaedic, spinal, liver and trauma surgery. The Association of Anaesthetists (formerly AAGBI) published guidelines on cell salvage for perioperative blood conservation in 2018, and NICE guideline NG24 recommends considering it where very high blood loss is expected.`,
      subsections: [
        {
          title: 'How a cell saver works',
          content: `1. **Collection**: a double-lumen suction catheter aspirates shed blood and simultaneously mixes it with an anticoagulant (heparinised saline or citrate). Low suction pressure and avoiding skimming the surface reduce red cell damage (haemolysis).
2. **Filtration and reservoir**: blood passes through a coarse filter into a reservoir. Collection can start without committing to processing (a "collect only" setup), which saves the cost of the processing kit if little blood is lost.
3. **Centrifugation**: once enough blood has accumulated, it is pumped into a spinning bowl. Red cells, being densest, are packed against the wall.
4. **Washing**: saline washes the packed cells, removing plasma, anticoagulant, free haemoglobin, activated clotting factors, fat, cytokines and most debris.
5. **Reinfusion**: the washed red cells, suspended in saline at a haematocrit of about 0.50–0.70, are pumped into a reinfusion bag and returned to the patient through a filter, often a leucocyte depletion filter.

Washed salvaged blood contains red cells but almost no platelets or clotting factors. Large volumes therefore cause dilutional coagulopathy, and the team must monitor and replace fibrinogen, platelets and plasma as needed.`,
        },
        {
          title: 'Indications for cell salvage',
          content: `Cell salvage is worth considering when:

- the expected blood loss is more than about 1,000 mL or more than 20% of the blood volume;
- the patient has a low preoperative haemoglobin or a high risk of bleeding;
- the patient has a rare blood group or multiple red cell antibodies, so compatible blood is hard to find;
- the patient declines allogeneic blood but accepts cell salvage;
- blood supply is limited.

Typical operations include ruptured abdominal aortic aneurysm, cardiac surgery, revision hip replacement, major spinal surgery, liver resection, major trauma, and caesarean section with placenta praevia or accreta.`,
        },
        {
          title: 'Contraindications and controversies',
          content: `| Situation | Concern | Current view |
|---|---|---|
| Bacterial contamination (bowel content, infected field) | Reinfusion of bacteria and endotoxin | Relative contraindication; can be used in life-threatening haemorrhage with washing, a leucocyte depletion filter and broad-spectrum antibiotics |
| Malignancy | Reinfusion of tumour cells | Leucocyte depletion filters remove most tumour cells; studies in urological and other cancers have not shown worse outcomes; used with consent in many centres |
| Obstetric haemorrhage | Amniotic fluid and fetal red cells | Use a separate suction for amniotic fluid, wash, and filter; give anti-D to RhD-negative women as fetal cells may be reinfused; endorsed by UK obstetric and anaesthetic guidance |
| Topical agents in the field | Thrombin, collagen, cellulose, iodine, alcohol, hydrogen peroxide and antibiotics not licensed for IV use | Do not aspirate these into the salvage reservoir; use a separate sucker |
| Sickle cell disease | Red cells may sickle in the collection system | Generally avoided |
| Phaeochromocytoma | Reinfusion of catecholamines | Avoid |

Many contraindications have become relative: the question is always whether the risk of reinfusing salvaged blood is greater than the risk of the alternative, which in a remote hospital at night may be no blood at all.`,
        },
        {
          title: 'Complications of cell salvage',
          content: `- **Dilutional coagulopathy and thrombocytopenia** when large volumes are returned without replacing factors.
- **Air embolism**, if the reinfusion bag is pressurised directly from the machine; never return blood directly from the processor under pressure.
- **Hypotension** during reinfusion through leucocyte depletion filters, reported especially in obstetrics; usually transient.
- **Haemolysis** from high suction pressure, giving free haemoglobin and risk of acute kidney injury if washing is inadequate.
- **"Salvaged blood syndrome"**: a rare picture of DIC and lung injury associated with reinfusion of poorly washed blood containing activated mediators.
- **Infection** from contaminated fields.
- **Clerical error**: salvaged blood must be labelled and must never leave the patient.

Cell salvage requires trained staff, a machine and single-use kits. Cost-effectiveness depends on volume of use, so it is best organised as a hospital service rather than as an occasional item.`,
        },
      ],
    },
    {
      title: 'Low-Cost Autotransfusion in Haemothorax and Ectopic Pregnancy',
      content: `Long before cell salvage machines existed, surgeons returned shed blood to their patients. In many hospitals in Africa, including Nigeria, simple unwashed autotransfusion remains a lifesaving technique when banked blood is unavailable or delayed, particularly for **ruptured ectopic pregnancy** (haemoperitoneum) and **traumatic haemothorax**. Reports from several African centres describe its successful use. It is unwashed autotransfusion: the blood is filtered but not centrifuged, so it carries more risk than washed cell salvage, and it should be used under a written local protocol.`,
      subsections: [
        {
          title: 'Why it works',
          content: `Blood that has been in a serous cavity (peritoneum or pleura) for some hours has been in contact with the serosal lining, which removes fibrin. Such blood is often defibrinated and does not clot again, so it needs little or no added anticoagulant. Its red cells are the patient's own, compatible, warm and free from new infection risk. A woman with a ruptured ectopic pregnancy is usually young and healthy, the blood is uncontaminated, and the volume in the abdomen can be one to two litres or more: an ideal situation for autotransfusion.`,
        },
        {
          title: 'A simple technique',
          content: `1. Confirm the indication: fresh haemoperitoneum or haemothorax, no gross contamination (no bowel injury, no pus, no meconium or offensive fluid), and blood present for less than about 24 hours.
2. On opening the abdomen, scoop or aspirate the blood with a sterile bowl, ladle or low-pressure sucker, avoiding frothing.
3. Filter it through several layers of sterile gauze into a sterile container or directly into a blood donor bag containing citrate anticoagulant (an empty donor bag or one from which plasma has been expressed). Some protocols add a set volume of anticoagulant per volume of blood; follow the local protocol.
4. Label the bag with the patient's identity, and reinfuse it at once through a standard blood giving set with a filter.
5. Control the source of bleeding (for example salpingectomy) as the first priority; autotransfusion is resuscitation, not a substitute for surgery.

For haemothorax, blood can be collected from the chest drain into a sterile bottle containing anticoagulant and reinfused in the same way, within a few hours of collection.`,
        },
        {
          title: 'Precautions and risks',
          content: `- **Contraindications**: contamination with bowel contents, urine, bile or pus; infection; malignancy; blood present for more than about 24 hours or haemolysed; uncertainty about the fluid.
- **Risks**: haemolysis and free haemoglobin (risk of kidney injury), coagulopathy from activated fibrinolysis products, microemboli of fat and debris, infection and air embolism.
- **Monitor** urine output and colour, and clotting, especially after large volumes.
- **Record** the volume returned in the operation note and the fluid chart.
- **Remember** that unwashed blood is not ideal: where a cell saver or banked blood is available, they are usually preferred. In the patient who will otherwise die, the balance favours autotransfusion.`,
        },
        {
          title: 'Postoperative drain salvage',
          content: `After some operations, especially knee and hip replacement and cardiac surgery, blood collected from drains in the first 6 hours can be returned, either unwashed through a special filter system or after washing. Its use has declined since tranexamic acid reduced drain losses and drains themselves became less used in joint replacement. Blood collected after 6 hours should be discarded because the risk of bacterial growth and inflammatory mediators rises.`,
        },
      ],
    },
    {
      title: 'Pillar Three: Tolerating Anaemia and Restrictive Thresholds',
      content: `The third pillar asks the team to trust physiology: support the patient's oxygen delivery and accept a lower haemoglobin, provided the patient is stable. This is where the largest reductions in transfusion have come from in the last 25 years.`,
      subsections: [
        {
          title: 'The evidence for restrictive transfusion',
          content: `| Trial | Population | Comparison | Main finding |
|---|---|---|---|
| TRICC (NEJM, 1999) | Critically ill adults | Transfuse below 70 g/L versus below 100 g/L | Restrictive strategy as safe overall; lower mortality in less ill and younger patients |
| FOCUS (NEJM, 2011) | Elderly patients after hip fracture surgery with cardiovascular disease or risk factors | Below 80 g/L or symptoms versus below 100 g/L | No difference in death or inability to walk at 60 days |
| TRISS (NEJM, 2014) | Septic shock | Below 70 g/L versus below 90 g/L | No difference in 90-day mortality; half the transfusions |
| TITRe2 (NEJM, 2015) | Cardiac surgery | Below 75 g/L versus below 90 g/L | No significant difference in the primary outcome of infection or ischaemic events; more deaths at 90 days in the restrictive arm (a secondary outcome) |
| TRICS III (NEJM, 2017) | Moderate to high risk cardiac surgery | Below 75 g/L versus higher thresholds | Restrictive strategy non-inferior |
| MINT (NEJM, 2023) | Acute myocardial infarction with anaemia | Below 70–80 g/L versus below 100 g/L | Restrictive strategy not shown to be non-inferior; a more liberal threshold may be prudent in myocardial infarction |

The AABB international guidelines (2023) recommend a restrictive threshold of **70 g/L** for most stable hospitalised adults, **75 g/L** for cardiac surgery, and **80 g/L** for orthopaedic surgery and for patients with pre-existing cardiovascular disease. NICE NG24 uses a threshold of 70 g/L with a target of 70–90 g/L after transfusion, and 80 g/L (target 80–100 g/L) in acute coronary syndrome. Acute coronary syndromes remain an area of uncertainty, and guidelines differ. In stable critically ill children, the TRIPICU trial (NEJM, 2007) supported a threshold of 70 g/L.`,
        },
        {
          title: 'Thresholds are not the whole decision',
          content: `A threshold is a guide for a stable patient, not an instruction. The decision to transfuse should consider:

- **Symptoms and signs** of inadequate oxygen delivery: chest pain, breathlessness, dizziness, tachycardia, hypotension unresponsive to fluid, rising lactate, ECG ischaemia.
- **Ongoing bleeding**: haemoglobin will continue to fall; transfuse earlier in active haemorrhage.
- **Rate of fall** and expected further losses.
- **Comorbidity**: cardiac disease, age, lung disease.
- **The alternatives**: can iron, time, or oxygen and fluids achieve the same goal?

Massive haemorrhage is different. In a patient who is exsanguinating, do not wait for a haemoglobin; activate the massive transfusion protocol, give blood and blood products in a balanced ratio, give TXA and get the bleeding controlled. Blood conservation does not mean letting a bleeding patient die.`,
        },
        {
          title: 'Grading acute blood loss',
          content: `The ATLS classification links the estimated loss to the clinical picture in a 70 kg adult. It is a teaching guide: young patients compensate well and may stay normotensive until late, while the elderly and those on beta-blockers may not become tachycardic.

| Feature | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss (% of volume) | Under 15% | 15–30% | 31–40% | Over 40% |
| Approximate loss in 70 kg adult | Under 750 mL | 750–1,500 mL | 1,500–2,000 mL | Over 2,000 mL |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Blood pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Normal or slightly anxious | Anxious | Confused | Confused or drowsy |
| Usual need for blood | Monitor | Possible | Yes | Massive transfusion protocol |

**Measuring loss in theatre**: weigh swabs and subtract their dry weight (1 g is about 1 mL), measure suction volume minus irrigation fluid, and estimate blood on drapes and the floor. Visual estimates usually underestimate large losses. Shared, running totals called out by the anaesthetist keep the team honest.`,
        },
        {
          title: 'Massive haemorrhage protocols',
          content: `Massive haemorrhage is commonly defined as loss of one blood volume in 24 hours, loss of half the blood volume in 3 hours, or bleeding at more than about 150 mL per minute. A written protocol, activated by one telephone call, gets blood to the patient faster and in the right mix.

1. Call for help, activate the protocol and send samples for group, cross-match, full blood count, clotting screen and fibrinogen.
2. Control the source: pressure, tourniquet, pelvic binder, packing, surgery or interventional radiology.
3. Give TXA early (within 3 hours of injury or delivery).
4. Give group O red cells (O negative for women of childbearing age where stock allows) until group-specific or cross-matched blood arrives.
5. Give plasma and platelets with red cells; the PROPPR trial (JAMA, 2015) supported a ratio of about 1:1:1 of plasma, platelets and red cells in major trauma, and many protocols use at least one unit of plasma for every one or two units of red cells.
6. Keep fibrinogen above about 1.5 g/L (about 2 g/L in obstetric haemorrhage) with cryoprecipitate or fibrinogen concentrate, and platelets above about 50 × 10⁹/L (about 100 × 10⁹/L in head injury).
7. Correct hypocalcaemia, because citrate in stored blood binds calcium; give calcium when ionised calcium is low, following local guidance.
8. Warm all fluids and the patient, and correct acidosis by restoring perfusion.
9. Stand the protocol down once bleeding is controlled, and return to restrictive thresholds.

Where component therapy is not available, which is common in district hospitals, **fresh whole blood** from a screened donor provides red cells, plasma and functioning platelets in one bag and is a reasonable choice in exsanguinating haemorrhage.`,
        },
        {
          title: 'Single-unit transfusion',
          content: `In a stable, non-bleeding adult, transfuse **one unit at a time** and then reassess the patient clinically and check the haemoglobin before giving another. One unit of red cells raises the haemoglobin of an average adult by roughly 10 g/L. The old habit of always transfusing two units ("one unit is never enough") has no basis; it doubles exposure, cost and the risk of circulatory overload. "Why give two when one will do?" is a useful bedside question. In small or elderly patients, consider weight-based dosing to avoid overload.`,
        },
        {
          title: 'Supporting oxygen delivery',
          content: `- Maintain normovolaemia with appropriate fluids.
- Give supplemental oxygen to keep saturations in the target range.
- Treat pain, fever, shivering and agitation, which raise oxygen consumption.
- Treat infection promptly.
- Continue or start iron after surgery for the iron-deficient patient; intravenous iron may be appropriate after major surgery with significant loss.
- Ensure adequate nutrition, including protein, folate and vitamin B12.`,
        },
        {
          title: 'Reducing iatrogenic blood loss',
          content: `Hospital-acquired anaemia is partly caused by blood tests. Daily full blood counts, electrolytes and repeated cultures can remove a significant volume over a long admission, especially in children and in intensive care. Order tests for a reason, use the smallest tubes the laboratory accepts, combine samples, and avoid discarding large volumes when sampling from lines. Prevent and treat stress ulceration and other avoidable bleeding.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The principles do not change between patient groups, but the numbers and the priorities do.`,
      subsections: [
        {
          title: 'Children and neonates',
          content: `Children have a larger blood volume per kilogram but a smaller absolute volume, so a loss that seems trivial in an adult can be a large fraction of a child's circulation.

| Age group | Estimated blood volume |
|---|---|
| Preterm neonate | 90–100 mL/kg |
| Term neonate | 80–90 mL/kg |
| Infant | 75–80 mL/kg |
| Child | 70–75 mL/kg |
| Adult man | about 70 mL/kg |
| Adult woman | about 65 mL/kg |

- Weigh swabs (1 g of weight is about 1 mL of blood) and measure suction volumes carefully; small losses matter.
- Calculate the maximum allowable blood loss before every major paediatric operation.
- Transfuse by volume: a common guide is that about 4 mL/kg of red cell concentrate raises the haemoglobin by about 10 g/L, although formulas vary with the haematocrit of the product.
- Iron deficiency, malaria and sickle cell disease are frequent causes of anaemia in Nigerian children and should be treated before elective surgery.
- Tranexamic acid is used in craniofacial, scoliosis and cardiac surgery in children, with weight-based dosing.
- Minimise blood sampling, which is a major cause of anaemia in neonates.`,
        },
        {
          title: 'The elderly',
          content: `Older patients have less cardiac reserve, more often take antiplatelet and anticoagulant drugs, and are more prone to transfusion-associated circulatory overload. They often present with hip fractures, which bleed into the thigh before and after surgery. Check and treat anaemia early, review antithrombotic drugs, give TXA where appropriate, use the FOCUS evidence (a threshold of about 80 g/L, or symptoms) and transfuse one unit at a time, considering a diuretic only when overload is a real risk. Postoperative delirium and falls may be the presenting signs of symptomatic anaemia.`,
        },
        {
          title: 'Pregnancy and obstetric surgery',
          content: `Plasma volume rises by about 40–50% in pregnancy, more than the red cell mass, giving a physiological fall in haemoglobin. Anaemia in pregnancy (haemoglobin below 110 g/L) is very common in Nigeria and should be treated during antenatal care, with oral iron and folic acid and with intravenous iron after the first trimester when oral iron fails or delivery is near. Women at high risk of haemorrhage (placenta praevia, placenta accreta spectrum, previous caesarean sections, large fibroids) should deliver where blood and skilled surgeons are available. Active management of the third stage, uterotonics, TXA for postpartum haemorrhage (WOMAN trial), and cell salvage where available are the key tools. RhD-negative women who receive salvaged blood should have a Kleihauer test and anti-D as indicated.`,
        },
        {
          title: 'Sickle cell disease',
          content: `Sickle cell disease is common in Nigeria and creates particular challenges. Patients have chronic haemolytic anaemia, frequently have red cell antibodies from previous transfusions, and are at risk of acute chest syndrome and crises after surgery. The TAPS trial (Lancet, 2013) found that preoperative transfusion to a haemoglobin of about 100 g/L reduced complications in patients with HbSS undergoing low or medium risk surgery, so preoperative transfusion is often appropriate in this group and is not a failure of blood conservation. Avoid hypothermia, dehydration, hypoxia and acidosis; avoid cell salvage, and use tourniquets only with caution. Plan with the haematologist.`,
        },
        {
          title: 'Patients who decline blood',
          content: `Jehovah's Witnesses, and some others, decline allogeneic blood on religious or personal grounds. A competent adult has the right to refuse any treatment, including blood, even if refusal may lead to death. The approach is respectful and practical.

- Discuss early and in private, without family pressure, and document clearly which products and techniques are acceptable. Many Witnesses decline whole blood, red cells, plasma, platelets and white cells and also preoperative autologous donation; individual decisions vary for fractions such as albumin, clotting factor concentrates, cryoprecipitate, erythropoietin (which may contain albumin), cell salvage and haemodilution in a continuous circuit.
- Many carry an advance decision document; hospital liaison committees can help.
- Apply every PBM measure aggressively: optimise haemoglobin, plan meticulous surgery with senior surgeons, use TXA and cell salvage if accepted, and accept lower thresholds.
- **Children**: where a child's life is at risk and parents decline blood, the law in many jurisdictions allows the courts to authorise transfusion in the child's best interests. Involve senior clinicians, hospital management and legal advisers early. In a true emergency, act in the child's best interests and document carefully.`,
        },
      ],
    },
    {
      title: 'Resource-Limited Practice, Outcomes and Audit',
      content: `High-income PBM programmes rely on cell savers, intravenous iron clinics and viscoelastic testing. Most of the benefit, however, comes from measures that cost little or nothing. A teaching hospital in Nigeria can implement a strong programme by concentrating on these.`,
      subsections: [
        {
          title: 'High-impact, low-cost measures',
          content: `| Measure | Cost | Comment |
|---|---|---|
| Early haemoglobin check at the first surgical clinic visit | Very low | Gives time to treat anaemia |
| Oral iron, folic acid, antimalarials and deworming | Very low | Treats the commonest causes of anaemia |
| Iron sucrose for patients short of time | Moderate | Widely available alternative to newer preparations |
| Tranexamic acid in trauma, PPH and major surgery | Low | Large-trial evidence; WHO essential medicine |
| Meticulous surgical technique and adrenaline infiltration | None | Most powerful single measure |
| Keeping the patient warm | Low | Blankets, warmed fluids, theatre temperature |
| Restrictive thresholds and single-unit transfusion | Saves money | Requires a change in habits, not equipment |
| Group and save instead of routine cross-match | Saves money | Use an audited MSBOS |
| Unwashed autotransfusion in ectopic pregnancy and haemothorax | Very low | Requires a protocol and training |
| Vitamin K for obstructive jaundice | Very low | Prevents avoidable bleeding |`,
        },
        {
          title: 'Improving the blood supply',
          content: `Blood conservation and blood supply go together. Encourage voluntary non-remunerated donation, which WHO identifies as the safest source; support hospital donor drives; ensure that blood collected from family replacement donors is screened to the same standard; and keep good records of usage so that stock matches demand. Nigeria established a National Blood Service to coordinate collection and screening; hospital blood banks should work with it. Within the hospital, a hospital transfusion committee that audits ordering, usage, wastage and reactions is the engine of improvement.`,
        },
        {
          title: 'A practical plan for an elective case',
          content: `1. At the first clinic visit, take a bleeding and drug history and check the full blood count.
2. If anaemic, investigate the cause, start treatment and set a target date for re-checking.
3. Stop or bridge antithrombotic drugs according to a written plan agreed with the relevant physician.
4. Decide whether a group and save or a cross-match is needed, using the MSBOS.
5. Plan the operation: experienced surgeon for high-risk cases, tourniquet or infiltration where appropriate, interventional or staged approaches where available.
6. In theatre, give TXA where indicated, keep the patient warm, measure blood loss (weigh swabs, measure suction) and calculate the maximum allowable blood loss.
7. Use cell salvage or haemodilution for suitable high-loss cases where available.
8. After surgery, apply restrictive thresholds, transfuse one unit at a time and reassess, treat anaemia with iron, and minimise blood tests.
9. Audit outcomes and transfusion use, and feed the results back to the team.`,
        },
        {
          title: 'A practical plan for an emergency case',
          content: `Emergency patients cannot be optimised in advance, but conservation still applies.

- Control bleeding first: direct pressure, tourniquets for limb haemorrhage, pelvic binders, and early surgery or packing.
- Give TXA within 3 hours of injury or delivery.
- Use permissive hypotension in penetrating trauma (until bleeding is controlled) unless there is head injury.
- Prevent the lethal combination of hypothermia, acidosis and coagulopathy.
- Use autotransfusion in suitable haemoperitoneum or haemothorax.
- Once bleeding is controlled, switch to restrictive thresholds and treat the resulting anaemia with iron rather than reflex transfusion.`,
        },
        {
          title: 'Outcomes and prognosis',
          content: `PBM programmes in Western Australia, Europe and North America have reported large reductions in red cell use alongside stable or improved outcomes, including shorter hospital stay and fewer complications, and significant savings. These were before-and-after studies rather than randomised trials, but they are consistent with trial evidence that restrictive transfusion is safe and that preoperative anaemia predicts poor outcomes.

For the individual patient, the prognosis after major surgery is better when the patient enters theatre with a normal haemoglobin, loses less blood and avoids unnecessary transfusion. For the hospital, audit is the tool that turns principles into practice.`,
        },
        {
          title: 'What to audit',
          content: `- Proportion of elective patients with a haemoglobin check at least four weeks before surgery, and proportion of anaemic patients treated.
- Cross-match to transfusion ratio by operation.
- Units transfused per patient and the proportion of single-unit transfusions in stable patients.
- Pre-transfusion haemoglobin (how often transfusion occurs above the agreed threshold).
- Use of TXA in trauma and postpartum haemorrhage, and time to first dose.
- Wastage of units through expiry or poor handling.
- Transfusion reactions and near misses reported to the hospital transfusion committee.`,
        },
        {
          title: 'Documentation for the house officer',
          content: `Every transfusion decision should be documented: the indication, the pre-transfusion haemoglobin and clinical state, the number of units, consent (including the risks and alternatives discussed), and the post-transfusion assessment. Consent for transfusion is part of the consent for surgery but deserves its own conversation. Record measured blood loss and any autotransfusion in the operation note. Good records protect the patient, the doctor and the blood supply.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Patient Blood Management has three pillars: optimise the patient’s own red cell mass, minimise blood loss, and harness tolerance of anaemia with restrictive transfusion.',
    'Oxygen delivery depends on cardiac output and arterial oxygen content; at rest the body consumes only about a quarter of the oxygen delivered, which is why normovolaemic anaemia is well tolerated.',
    'Volume first, red cells second: anaemia with a full circulation is tolerated, but hypovolaemia removes compensation.',
    'Haemoglobin lags behind acute bleeding; judge acute haemorrhage by the clinical picture and measured losses, not a single haemoglobin.',
    'Preoperative anaemia should be detected 4–6 weeks before elective surgery, investigated for its cause and treated, usually with iron.',
    'Oral iron once daily or on alternate days is as effective as multiple daily doses and better tolerated; intravenous iron is used when time is short or oral iron fails.',
    'Tranexamic acid reduces transfusion in surgery by about one-third and reduces death from bleeding in trauma (CRASH-2) and postpartum haemorrhage (WOMAN) when given within 3 hours.',
    'Acute normovolaemic haemodilution returns fresh whole blood in reverse order of collection; its benefit depends on a high starting haemoglobin and large blood loss.',
    'Cell salvage washes and returns shed red cells but not clotting factors; large volumes require monitoring and replacement of fibrinogen, platelets and plasma.',
    'Unwashed autotransfusion of filtered blood in ruptured ectopic pregnancy and haemothorax is a lifesaving, low-cost technique when uncontaminated and fresh.',
    'A threshold of about 70 g/L is appropriate for most stable adults, 75 g/L in cardiac surgery and about 80 g/L for orthopaedic surgery and pre-existing cardiovascular disease; transfuse one unit at a time and reassess.',
    'Blood conservation never means withholding blood from a patient who is exsanguinating; massive haemorrhage needs blood, products, TXA and source control.',
  ],

  examTips: [
    'When asked to "discuss blood conservation", structure your answer by the three pillars across preoperative, intraoperative and postoperative phases; examiners reward a systematic grid.',
    'Know the CRASH-2 regimen exactly: 1 g IV over 10 minutes then 1 g over 8 hours, within 3 hours of injury.',
    'Be able to write and use the formula for maximum allowable blood loss: EBV × (initial − lowest acceptable haematocrit) ÷ average haematocrit.',
    'Memorise estimated blood volumes by age (term neonate 80–90 mL/kg, adult man about 70 mL/kg, woman about 65 mL/kg).',
    'List the contraindications to cell salvage and explain which are now relative (malignancy, obstetrics, contamination) and how they are mitigated.',
    'Quote the key restrictive transfusion trials (TRICC, FOCUS, TRISS) and the thresholds they support; examiners like names with findings.',
    'In a viva on Jehovah’s Witnesses, emphasise autonomy, early documented discussion of acceptable products, and the different legal position for children.',
  ],

  clinicalPearls: [
    'Check the haemoglobin at the first surgical clinic visit, not the night before theatre; that single habit converts many emergency transfusions into weeks of iron therapy.',
    'A normal haemoglobin in a freshly injured, tachycardic patient is not reassuring; it simply has not had time to fall.',
    'Ask "why give two when one will do?" before every non-urgent transfusion, then reassess the patient after the first unit.',
    'In obstructive jaundice give vitamin K before surgery or ERCP and check the INR; it prevents avoidable bleeding cheaply.',
    'In a ruptured ectopic pregnancy with no blood available, the blood in the abdomen is the patient’s best transfusion: filter it into a citrated bag and give it back.',
    'Keep the patient warm; a blanket and warmed fluids are among the cheapest haemostatic agents available.',
    'Weigh swabs and measure suction in children: a few soaked swabs can be a large fraction of an infant’s blood volume.',
    'In ANH return the bags in reverse order, saving the first bag (richest in red cells, platelets and factors) for last.',
  ],

  commonMistakes: [
    'Transfusing to correct a number in a stable, asymptomatic patient instead of treating the cause of the anaemia.',
    'Routinely transfusing two units when one unit followed by reassessment would suffice.',
    'Starting oral iron two or three times daily, causing side effects and non-adherence, and expecting it to work within a few days before surgery.',
    'Giving tranexamic acid late (after 3 hours) in trauma or postpartum haemorrhage, or giving it as a rapid bolus that causes hypotension.',
    'Relying on a single early haemoglobin to exclude significant acute blood loss.',
    'Stopping aspirin or clopidogrel in a patient with a recent coronary stent without discussing with the cardiologist.',
    'Aspirating topical haemostatics, antiseptics or bowel contents into the cell salvage reservoir.',
    'Over-ordering cross-matched blood for operations that only need a group and save, tying up scarce units.',
    'Withholding blood from a patient in haemorrhagic shock in the name of conservation.',
  ],

  references: [
    'World Health Organization. The urgent need to implement patient blood management: policy brief. Geneva: WHO; 2021.',
    'Mueller MM, Van Remoortel H, Meybohm P, et al. Patient blood management: recommendations from the 2018 Frankfurt Consensus Conference. JAMA. 2019;321(10):983–997.',
    'Muñoz M, Acheson AG, Auerbach M, et al. International consensus statement on the peri-operative management of anaemia and iron deficiency. Anaesthesia. 2017;72(2):233–247.',
    'Hébert PC, Wells G, Blajchman MA, et al. A multicenter, randomized, controlled clinical trial of transfusion requirements in critical care. N Engl J Med. 1999;340(6):409–417.',
    'Carson JL, Terrin ML, Noveck H, et al. Liberal or restrictive transfusion in high-risk patients after hip surgery (FOCUS). N Engl J Med. 2011;365(26):2453–2462.',
    'Holst LB, Haase N, Wetterslev J, et al. Lower versus higher hemoglobin threshold for transfusion in septic shock (TRISS). N Engl J Med. 2014;371(15):1381–1391.',
    'Carson JL, Stanworth SJ, Guyatt G, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892–1902.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN): an international, randomised, double-blind, placebo-controlled trial. Lancet. 2017;389(10084):2105–2116.',
    'Ker K, Edwards P, Perel P, Shakur H, Roberts I. Effect of tranexamic acid on surgical bleeding: systematic review and cumulative meta-analysis. BMJ. 2012;344:e3054.',
    'Klein AA, Bailey CR, Charlton AJ, et al. Association of Anaesthetists guidelines: cell salvage for peri-operative blood conservation 2018. Anaesthesia. 2018;73(9):1141–1150.',
    'Richards T, Baikady RR, Clevenger B, et al. Preoperative intravenous iron to treat anaemia before major abdominal surgery (PREVENTT): a randomised, double-blind, controlled trial. Lancet. 2020;396(10259):1353–1361.',
    'National Institute for Health and Care Excellence. Blood transfusion (NICE guideline NG24). London: NICE; 2015.',
    'Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.',
    'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.',
    'CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.',
    'HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927–1936.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th edn. Chicago: American College of Surgeons; 2018.',
    'Williams NS, O’Connell PR, McCaskie AW (eds). Bailey and Love’s Short Practice of Surgery. 28th edn. Boca Raton: CRC Press; 2023.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 45-year-old woman is listed for elective total abdominal hysterectomy for large fibroids in six weeks. Her haemoglobin is 92 g/L, MCV 68 fL and ferritin 6 µg/L. She has heavy periods and no other illness. What is the most appropriate plan?',
      options: [
        'Proceed with surgery and transfuse two units at the start of the operation',
        'Cross-match four units and proceed on the planned date without further treatment',
        'Start oral iron once daily or on alternate days, treat the menorrhagia, and recheck the haemoglobin before surgery',
        'Start erythropoietin weekly without iron and proceed on the planned date',
        'Arrange preoperative autologous donation of two units over the next four weeks',
      ],
      correctAnswer: 2,
      explanation: 'She has iron deficiency anaemia from menorrhagia and six weeks in hand, which is enough for oral iron to raise haemoglobin, provided the loss is also addressed. Prophylactic transfusion or cross-matching without treatment ignores a correctable cause. Erythropoietin without iron fails because iron is the limiting substrate, and it adds thrombotic risk and cost. Autologous donation in an already anaemic patient is contraindicated and would leave her more anaemic at the time of surgery.',
    },
    {
      id: 'q2',
      question: 'A 28-year-old motorcyclist arrives 40 minutes after a crash with a pulse of 128/min, blood pressure 86/50 mmHg and a distended abdomen. His haemoglobin on a point-of-care test is 132 g/L. Which statement best guides management?',
      options: [
        'The haemoglobin has not yet fallen because whole blood has been lost; resuscitate and prepare for transfusion based on the clinical state',
        'The normal haemoglobin excludes significant intra-abdominal bleeding',
        'He should receive crystalloid only until his haemoglobin falls below 70 g/L',
        'Transfusion should be withheld because restrictive thresholds apply to all adults',
        'The haemoglobin should be repeated in 6 hours before any decision on blood',
      ],
      correctAnswer: 0,
      explanation: 'In acute haemorrhage whole blood is lost, so haemoglobin concentration is initially preserved and only falls after haemodilution. His tachycardia and hypotension indicate shock, and he needs resuscitation, early blood and source control. A normal haemoglobin does not exclude bleeding. Restrictive thresholds apply to stable, non-bleeding patients, not to haemorrhagic shock. Waiting six hours or giving crystalloid alone until a threshold is reached would delay life-saving treatment and worsen coagulopathy.',
    },
    {
      id: 'q3',
      question: 'The same injured motorcyclist is seen 90 minutes after his injury. Which tranexamic acid regimen is supported by the CRASH-2 trial?',
      options: [
        '2 g intravenous bolus over 1 minute, with no further dose',
        '1 g orally three times daily for five days',
        '10 mg/kg intravenously once, only if fibrinogen is low',
        '1 g intravenously over 10 minutes, given only if more than 3 hours have passed since injury',
        '1 g intravenously over 10 minutes, then 1 g infused over 8 hours',
      ],
      correctAnswer: 4,
      explanation: 'CRASH-2 used 1 g over 10 minutes followed by 1 g over 8 hours, and benefit was greatest when started early, within 3 hours of injury, so at 90 minutes it should be given now. A rapid 2 g bolus risks hypotension and was not the trial regimen. Oral dosing is irrelevant to acute haemorrhage. Waiting for a fibrinogen result delays a time-critical drug. Starting after 3 hours was associated with harm in exploratory analysis, so the timing in that option is reversed.',
    },
    {
      id: 'q4',
      question: 'A 70 kg man with a haematocrit of 0.42 is to undergo a major operation. The anaesthetist accepts a lowest haematocrit of 0.27. Using an estimated blood volume of 70 mL/kg, what is his approximate maximum allowable blood loss?',
      options: [
        'About 900 mL',
        'About 2,000 mL',
        'About 3,200 mL',
        'About 1,200 mL',
        'About 4,900 mL',
      ],
      correctAnswer: 1,
      explanation: 'EBV is 70 × 70, about 4,900 mL. MABL equals EBV × (initial − final haematocrit) ÷ average haematocrit, which is 4,900 × 0.15 ÷ 0.345, about 2,130 mL, closest to 2,000 mL. 900 and 1,200 mL underestimate tolerance by ignoring the full haematocrit drop. 3,200 mL overestimates tolerance and would allow dangerous anaemia before replacement. 4,900 mL is the whole blood volume, which no patient could lose without replacement.',
    },
    {
      id: 'q5',
      question: 'During acute normovolaemic haemodilution, three units were withdrawn before incision and labelled in order of collection. Surgical bleeding has now been controlled. In which order should the units be returned, and why?',
      options: [
        'First unit collected first, because it has been stored longest',
        'All three at once through a pressure bag, to restore haemoglobin rapidly',
        'In any order, because the units are identical',
        'Last unit collected first, saving the first unit, which has the highest haematocrit and most clotting factors, for last',
        'Only the first unit, discarding the others because of dilution',
      ],
      correctAnswer: 3,
      explanation: 'Each successive ANH unit is more dilute, because the patient is being haemodiluted during collection. The last unit has the lowest haematocrit; the first is richest in red cells, platelets and clotting factors and is saved for the end, when haemostasis matters most. The units are not identical, so random order wastes this advantage. Storage time over a few hours at room temperature is not the concern. Discarding units wastes the patient’s own blood, and rapid pressurised infusion risks overload.',
    },
    {
      id: 'q6',
      question: 'A 25-year-old woman is in theatre with a ruptured left tubal ectopic pregnancy and about 1.5 litres of fresh blood in the peritoneum. No banked blood is available tonight. Her bowel is intact. What is the best course of action?',
      options: [
        'Discard the blood and give large volumes of crystalloid only',
        'Collect the blood, filter it through sterile gauze into a citrated donor bag, label it and reinfuse it while the tube is removed',
        'Close the abdomen and transfer her to another hospital for transfusion',
        'Reinfuse the blood only after it has been stored in the blood bank refrigerator overnight',
        'Collect the blood and give it intramuscularly to avoid reactions',
      ],
      correctAnswer: 1,
      explanation: 'Fresh, uncontaminated haemoperitoneum from a ruptured ectopic is ideal for unwashed autotransfusion: the blood is compatible, warm and often defibrinated, and it can be returned through a filter while the source is controlled. Crystalloid alone dilutes clotting factors and does not restore oxygen-carrying capacity. Transfer during an open laparotomy is unsafe. Overnight refrigeration of an unscreened, open-collected product increases contamination risk and wastes time. Intramuscular blood is not a transfusion and has no role.',
    },
    {
      id: 'q7',
      question: 'A 60-year-old man is undergoing laparotomy for a penetrating abdominal stab wound with a perforated colon and faecal soiling. He is bleeding heavily, and a cell saver is available. Which statement is most accurate?',
      options: [
        'Cell salvage is absolutely contraindicated and must never be used',
        'Unwashed blood from the field should be reinfused directly',
        'Salvaged blood can be given without a filter if antibiotics are given',
        'Contamination is a relative contraindication; in life-threatening bleeding, washed salvaged blood with a leucocyte depletion filter and broad-spectrum antibiotics may be used',
        'The contaminated blood should be stored for 24 hours to allow bacteria to die',
      ],
      correctAnswer: 3,
      explanation: 'Bowel contamination is now regarded as a relative contraindication. When bleeding is life-threatening and alternatives are limited, salvaged blood can be washed, filtered through a leucocyte depletion filter and given with broad-spectrum antibiotic cover. An absolute ban ignores the risk of exsanguination. Unwashed contaminated blood carries a heavy bacterial and endotoxin load. Omitting the filter removes an important safeguard. Storage allows bacteria to multiply rather than die.',
    },
    {
      id: 'q8',
      question: 'A 78-year-old woman with hypertension and stable angina is two days after a hip hemiarthroplasty. She is comfortable, her pulse is 84/min and her haemoglobin is 86 g/L. What is the most appropriate management?',
      options: [
        'No transfusion; continue monitoring, consider iron, and transfuse one unit if she becomes symptomatic or haemoglobin falls below about 80 g/L',
        'Transfuse two units to reach a haemoglobin of at least 100 g/L',
        'Transfuse one unit because all elderly patients need a haemoglobin above 90 g/L',
        'Give intravenous furosemide and transfuse three units',
        'Start erythropoietin and transfuse two units',
      ],
      correctAnswer: 0,
      explanation: 'FOCUS showed that in elderly patients with cardiovascular disease after hip surgery, a threshold of about 80 g/L or symptoms was as safe as 100 g/L. She is asymptomatic at 86 g/L, so she needs observation and treatment of iron deficiency rather than blood. Transfusing to 100 g/L, or routinely to 90 g/L, exposes her to circulatory overload without benefit. Multi-unit transfusion with diuretics is unjustified. Erythropoietin is expensive, slow and not indicated here.',
    },
    {
      id: 'q9',
      question: 'A stable 40-year-old man on the surgical ward after a laparotomy has a haemoglobin of 64 g/L with no active bleeding. He feels mildly tired. He weighs 72 kg. What is the most appropriate transfusion order?',
      options: [
        'Two units, because one unit is never enough',
        'Four units over 2 hours',
        'No transfusion under any circumstances; give oral iron only',
        'Fresh frozen plasma 15 mL/kg',
        'One unit of red cells, then clinical review and a repeat haemoglobin before deciding on further units',
      ],
      correctAnswer: 4,
      explanation: 'His haemoglobin is below the restrictive threshold of 70 g/L, so transfusion is reasonable, but in a stable, non-bleeding adult a single unit followed by reassessment is the standard. One unit raises haemoglobin by about 10 g/L and may take him above threshold. The claim that one unit is never enough is a myth. Four units is excessive and risks overload. Refusing blood below threshold ignores the evidence. Plasma does not carry oxygen and is not indicated without coagulopathy.',
    },
    {
      id: 'q10',
      question: 'A 55-year-old man with obstructive jaundice from a pancreatic head mass is booked for surgery in five days. His INR is 2.1 and he takes no anticoagulants. What is the most appropriate preoperative measure to reduce bleeding?',
      options: [
        'Fresh frozen plasma on the morning of surgery only',
        'Desmopressin 0.3 µg/kg intravenously',
        'Vitamin K (phytomenadione) intravenously daily, with repeat INR before surgery',
        'Tranexamic acid 1 g orally three times daily',
        'Platelet transfusion the night before surgery',
      ],
      correctAnswer: 2,
      explanation: 'Obstructive jaundice prevents absorption of fat-soluble vitamin K, reducing synthesis of factors II, VII, IX and X. With several days available, parenteral vitamin K corrects the INR cheaply and without donor exposure. Plasma is reserved for urgent correction and carries transfusion risks. Desmopressin treats von Willebrand disease and uraemic platelet dysfunction, not factor deficiency. Tranexamic acid does not correct a prolonged INR. Platelets are not indicated without thrombocytopenia.',
    },
    {
      id: 'q11',
      question: 'A 32-year-old woman has a postpartum haemorrhage after vaginal delivery. Oxytocin has been given and uterine massage started. Bleeding continues 45 minutes after delivery. Which additional drug is supported by the WOMAN trial?',
      options: [
        'Recombinant factor VIIa as the first-line haemostatic',
        'Intravenous vitamin K 10 mg',
        'Aprotinin infusion',
        'Desmopressin 0.3 µg/kg',
        'Tranexamic acid 1 g intravenously, with a second 1 g if bleeding continues after 30 minutes',
      ],
      correctAnswer: 4,
      explanation: 'The WOMAN trial showed that tranexamic acid 1 g intravenously, repeated once if bleeding continued, reduced death from bleeding in postpartum haemorrhage, especially within 3 hours of birth, and WHO recommends it with standard care. Recombinant factor VIIa is not first-line and increases thrombosis. Vitamin K has a slow onset and treats a different deficiency. Aprotinin has been largely withdrawn. Desmopressin is for specific bleeding disorders and is not standard therapy for postpartum haemorrhage.',
    },
    {
      id: 'q12',
      question: 'A house officer is asked why washed cell-salvaged blood can cause bleeding when large volumes are returned during a ruptured aortic aneurysm repair. Which explanation is correct?',
      options: [
        'Salvaged blood contains high levels of heparin that are never removed',
        'Salvaged red cells are destroyed within minutes of reinfusion',
        'Washing removes plasma, platelets and clotting factors, so large volumes cause dilutional coagulopathy',
        'Salvaged blood contains excess fibrinogen that causes clot instability',
        'The centrifuge activates factor VIII, causing consumption',
      ],
      correctAnswer: 2,
      explanation: 'Cell salvage returns washed red cells in saline. Washing removes plasma, platelets and clotting factors along with the anticoagulant and debris, so returning large volumes dilutes the patient’s clotting system and requires monitoring and replacement of fibrinogen, platelets and plasma. Most heparin is removed by washing. Salvaged red cells survive normally. Fibrinogen is removed, not added. Factor VIII activation by centrifugation is not the mechanism.',
    },
    {
      id: 'q13',
      question: 'A 35-year-old Jehovah’s Witness is scheduled for elective myomectomy. Her haemoglobin is 104 g/L from iron deficiency. She states she will not accept red cells, plasma or platelets. What is the most appropriate approach?',
      options: [
        'Proceed tomorrow and transfuse if needed, since consent for surgery includes blood',
        'Discuss in private and document which products and techniques she accepts, correct her anaemia with iron, and plan meticulous surgery with tranexamic acid and other conservation measures',
        'Refuse to operate on her under any circumstances',
        'Ask her family to override her decision if bleeding occurs',
        'Arrange preoperative autologous donation of three units',
      ],
      correctAnswer: 1,
      explanation: 'A competent adult may refuse blood. Good practice is a private, documented discussion of acceptable products and techniques (individual Witnesses differ on fractions and cell salvage), optimisation of haemoglobin with iron, senior surgical planning, tranexamic acid and other PBM measures. Transfusing against her wishes is assault. Refusing all care is unnecessary because bloodless techniques exist. Relatives cannot override a competent adult. Most Witnesses decline predeposit because the blood is stored outside the body.',
    },
    {
      id: 'q14',
      question: 'A 9-month-old infant weighing 8 kg is to have a major operation. Approximately what is his estimated blood volume?',
      options: [
        'About 620 mL',
        'About 300 mL',
        'About 1,000 mL',
        'About 450 mL',
        'About 1,400 mL',
      ],
      correctAnswer: 0,
      explanation: 'Infants have an estimated blood volume of about 75–80 mL/kg, so an 8 kg infant has roughly 600–640 mL, closest to 620 mL. 300 and 450 mL underestimate and would make losses seem larger than they are. 1,000 and 1,400 mL overestimate and are dangerous because they make a significant loss seem trivial. Knowing this figure lets the team calculate maximum allowable blood loss and appreciate that a few soaked swabs may be a large fraction of his circulation.',
    },
    {
      id: 'q15',
      question: 'A 62-year-old man with a drug-eluting coronary stent placed four months ago is on aspirin and clopidogrel. He is listed for elective inguinal hernia repair. What is the most appropriate preoperative step?',
      options: [
        'Stop both drugs 7 days before surgery without further discussion',
        'Continue both drugs and proceed, transfusing if bleeding occurs',
        'Replace both drugs with warfarin',
        'Discuss with the cardiologist and, as the operation is elective, consider deferring it until dual antiplatelet therapy can be safely stopped',
        'Give platelet transfusion before surgery while continuing both drugs',
      ],
      correctAnswer: 3,
      explanation: 'Early after a drug-eluting stent, stopping dual antiplatelet therapy risks stent thrombosis, which may be fatal. An elective hernia repair can usually wait, so the correct step is to involve the cardiologist and defer until clopidogrel can be stopped safely, usually continuing aspirin. Stopping both without discussion is dangerous. Operating on both drugs increases bleeding needlessly for a non-urgent procedure. Warfarin does not protect a stent. Prophylactic platelets are not appropriate here.',
    },
    {
      id: 'q16',
      question: 'Which patient is the most suitable candidate for acute normovolaemic haemodilution?',
      options: [
        'A 70-year-old with severe aortic stenosis having bowel resection',
        'A 50-year-old with haemoglobin 95 g/L having a thyroidectomy',
        'A 60-year-old with chronic kidney disease stage 4 having a vascular bypass',
        'A 40-year-old with haemoglobin 145 g/L and no cardiac disease having major spinal surgery with expected loss of 2 litres',
        'A 30-year-old with haemophilia A having a dental extraction',
      ],
      correctAnswer: 3,
      explanation: 'ANH works best in patients with a high starting haemoglobin, good cardiac reserve and an operation with large expected blood loss. Severe aortic stenosis cannot tolerate the haemodynamic changes of haemodilution. A haemoglobin of 95 g/L is too low, and thyroidectomy loses little blood. Advanced kidney disease cannot handle the fluid load. A haemophiliac needs factor replacement, not haemodilution, and a dental extraction loses little blood.',
    },
    {
      id: 'q17',
      question: 'A 38-year-old woman is listed for major surgery in two weeks. She has iron deficiency anaemia (haemoglobin 98 g/L, ferritin 8 µg/L) and could not tolerate oral iron. What is the most appropriate treatment?',
      options: [
        'Intravenous iron, calculating the deficit and giving it in a setting with resuscitation facilities',
        'Double the dose of oral ferrous sulphate to three tablets three times daily',
        'Transfuse two units the day before surgery',
        'Folic acid 5 mg daily alone',
        'Postpone treatment until after surgery',
      ],
      correctAnswer: 0,
      explanation: 'Intravenous iron is indicated when oral iron is not tolerated or when time is short, as here with two weeks to go. It can raise haemoglobin within that window and avoids donor exposure; it must be given where anaphylaxis can be managed. Increasing oral iron worsens the side effects that caused intolerance. Prophylactic transfusion ignores a treatable deficiency. Folic acid does not correct iron deficiency. Delaying treatment leaves her anaemic for surgery.',
    },
    {
      id: 'q18',
      question: 'A 14-year-old with HbSS sickle cell disease is listed for elective laparoscopic cholecystectomy. Baseline haemoglobin is 75 g/L. Which perioperative strategy is best supported by evidence?',
      options: [
        'Intraoperative cell salvage to avoid donor blood',
        'Acute normovolaemic haemodilution before incision',
        'Preoperative transfusion to a haemoglobin of about 100 g/L, with careful avoidance of hypoxia, dehydration and hypothermia',
        'No transfusion, because restrictive thresholds apply to all patients',
        'Exchange transfusion only if postoperative crisis occurs',
      ],
      correctAnswer: 2,
      explanation: 'The TAPS trial found that preoperative transfusion to about 100 g/L reduced complications such as acute chest syndrome in HbSS patients having low or medium risk surgery, so it is appropriate and not a failure of conservation. Cell salvage is avoided because red cells may sickle in the system. Haemodilution in a patient with a low baseline haemoglobin is unsafe. Restrictive adult thresholds do not apply here. Waiting for a crisis forfeits the preventive benefit.',
    },
    {
      id: 'q19',
      question: 'An audit shows that for elective thyroidectomy in your hospital, 120 units were cross-matched over a year and 6 were transfused. What is the most appropriate change?',
      options: [
        'Increase cross-matching to three units per patient',
        'Stop all blood bank testing for thyroidectomy',
        'Require preoperative autologous donation for all thyroidectomies',
        'Transfuse all cross-matched units to avoid waste',
        'Change the ordering schedule to group and save for routine thyroidectomy',
      ],
      correctAnswer: 4,
      explanation: 'A cross-match to transfusion ratio of 20 shows marked over-ordering. A maximum surgical blood ordering schedule based on audit would assign group and save, which allows compatible blood to be issued quickly if needed while freeing units for others. More cross-matching worsens waste. Stopping all testing removes the safety net. Autologous donation for a low-loss operation wastes blood and resources. Transfusing unneeded units causes harm and is never a remedy for waste.',
    },
    {
      id: 'q20',
      question: 'A woman undergoing emergency caesarean section for placenta praevia is bleeding heavily and cell salvage is being used. She is RhD negative. Which measure is essential?',
      options: [
        'Mix amniotic fluid into the salvage reservoir to preserve volume',
        'After delivery, perform a Kleihauer test and give anti-D as indicated, since fetal red cells may be reinfused',
        'Avoid any leucocyte depletion filter in obstetric cases',
        'Store the salvaged blood for 24 hours before reinfusion',
        'Return the blood directly from the processor under pressure',
      ],
      correctAnswer: 1,
      explanation: 'Cell salvage cannot separate fetal from maternal red cells, so an RhD-negative woman may receive RhD-positive fetal cells and needs anti-D (UK guidance suggests at least 1,500 IU) with a Kleihauer test to guide any further dose. Amniotic fluid should be aspirated with a separate sucker, not mixed into the reservoir. Leucocyte depletion filters are commonly used in obstetrics, though they may cause transient hypotension. Salvaged blood should be returned promptly. Pressurised return from the machine risks air embolism.',
    },
    {
      id: 'q21',
      question: 'During a long burn excision in theatre, the patient’s core temperature has fallen to 34.8 °C and diffuse oozing has increased. What is the most important first step to reduce bleeding?',
      options: [
        'Actively warm the patient with warmed fluids, forced-air warming and a warm theatre',
        'Give recombinant factor VIIa',
        'Increase crystalloid infusion to raise blood pressure',
        'Apply bone wax to the excised areas',
        'Give protamine sulphate',
      ],
      correctAnswer: 0,
      explanation: 'Hypothermia impairs platelet function and clotting enzyme activity, and even mild hypothermia increases blood loss. Active warming is the most important correction. Factor VIIa works poorly in hypothermia and acidosis and is not first-line. Excess crystalloid dilutes clotting factors and cools the patient further. Bone wax is for cut bone, not raw soft tissue. Protamine reverses heparin, which this patient has not received.',
    },
    {
      id: 'q22',
      question: 'A 50-year-old man is to have a radical cystectomy for bladder cancer, with an expected loss of more than 1.5 litres. A cell saver is available. Which statement best reflects current practice?',
      options: [
        'Cell salvage is absolutely forbidden in all cancer surgery',
        'Salvaged blood should be returned without filtering to preserve red cells',
        'Cell salvage should be used only if the tumour has already metastasised',
        'Tumour cells are destroyed by centrifugation, so no filter is required',
        'Cell salvage with a leucocyte depletion filter may be used with informed consent, as studies have not shown worse oncological outcomes',
      ],
      correctAnswer: 4,
      explanation: 'Malignancy is now a relative contraindication. Leucocyte depletion filters remove most tumour cells, and studies in urological and other cancers have not shown increased recurrence, so many centres use salvage with consent. An absolute ban ignores this evidence. Omitting the filter removes the main safeguard. Centrifugation does not destroy tumour cells. Restricting salvage to metastatic disease has no logical or evidential basis.',
    },
    {
      id: 'q23',
      question: 'A 66-year-old woman with heart failure receives two units of red cells rapidly for a haemoglobin of 68 g/L. Two hours later she is breathless, hypertensive, with raised jugular venous pressure and bibasal crepitations. What is the most likely diagnosis?',
      options: [
        'Acute haemolytic transfusion reaction',
        'Transfusion-related acute lung injury',
        'Febrile non-haemolytic reaction',
        'Transfusion-associated circulatory overload',
        'Delayed haemolytic reaction',
      ],
      correctAnswer: 3,
      explanation: 'Breathlessness with hypertension, raised venous pressure and crepitations after rapid transfusion in a patient with heart failure indicates circulatory overload. TRALI also causes hypoxia and infiltrates but typically with hypotension and normal venous pressure, without volume overload. Acute haemolysis presents with fever, loin pain, hypotension and dark urine. Febrile reactions cause fever and rigors without pulmonary oedema. Delayed haemolysis appears days later. Single-unit, slower transfusion would have reduced her risk.',
    },
    {
      id: 'q24',
      question: 'A 30-year-old man with a stab wound to the chest has a right haemothorax. The chest drain has collected 1,200 mL of fresh, non-clotted blood over 1 hour. No blood is yet available. What is the most appropriate use of the drained blood?',
      options: [
        'Discard it, as pleural blood is always contaminated',
        'Send it to the laboratory for cross-matching against donor blood',
        'Collect it into a sterile container with anticoagulant, filter it, label it and reinfuse it promptly, while arranging thoracotomy',
        'Store it in the ward refrigerator for use the next day',
        'Reinfuse it only after adding saline and boiling it',
      ],
      correctAnswer: 2,
      explanation: 'Fresh blood from a traumatic haemothorax without visceral contamination can be collected with anticoagulant, filtered and reinfused promptly; this is a valuable autotransfusion when banked blood is unavailable. A drain loss of this size also suggests thoracotomy may be needed. Pleural blood is not always contaminated. Cross-matching shed blood is pointless. Refrigeration on a ward breaks protocol and increases contamination risk. Boiling destroys red cells completely.',
    },
    {
      id: 'q25',
      question: 'A 65-year-old woman with haemoglobin 82 g/L from anaemia of chronic kidney disease (eGFR 25 mL/min) is listed for elective sigmoid colectomy for a benign diverticular stricture in six weeks. Ferritin is 250 µg/L and transferrin saturation 14%. What is the most appropriate preoperative management?',
      options: [
        'Oral iron three times daily alone, with no further assessment',
        'Involve the renal team, give intravenous iron for functional iron deficiency and consider an erythropoiesis-stimulating agent',
        'Transfuse three units immediately to reach 110 g/L',
        'Folic acid and vitamin B12 injections only',
        'Proceed without treatment, as the anaemia cannot be improved',
      ],
      correctAnswer: 1,
      explanation: 'Ferritin within the inflammatory range but low transferrin saturation in chronic kidney disease suggests functional iron deficiency. Oral iron is poorly absorbed because hepcidin is raised, so intravenous iron with renal input, and an erythropoiesis-stimulating agent where appropriate, can raise haemoglobin before surgery. Immediate multi-unit transfusion risks overload in renal disease. Haematinics alone do not address the main problem. Assuming the anaemia is untreatable forgoes six useful weeks.',
    },
  ],
};

export default article;
