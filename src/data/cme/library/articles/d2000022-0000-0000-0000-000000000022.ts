import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Thrombo-embolism in Surgical Practice: Prevention, Diagnosis and Management of DVT and PE",
  overview: `Venous thromboembolism (VTE), the umbrella term for deep vein thrombosis (DVT) and pulmonary embolism (PE), is one of the commonest preventable causes of death in hospitalised surgical patients. It is a disease the surgical team creates as much as it treats: we immobilise patients, injure their veins, provoke an inflammatory and hypercoagulable state with every incision, and then send them to a ward bed where they may lie still for days. The patient who walks into hospital for a hernia repair, a mastectomy or a hip fracture fixation and dies suddenly on the fifth postoperative day while straining at stool is the classic and tragic picture of fatal PE. Most of these deaths are preventable with a risk assessment that takes two minutes and prophylaxis that costs less than a unit of blood.

This lecture is written for medical students on the Surgery 2 posting, for house officers who prescribe prophylaxis and who will be called first to the breathless postoperative patient, and for junior residents preparing for the WACS and NPMCN Part I examinations. It starts with the biology: Virchow's triad, the coagulation cascade and natural anticoagulants, and the venous anatomy that explains where thrombi form and why some embolise. It then deals with risk assessment using the Caprini model and with bleeding risk, followed by the principles and practice of mechanical and pharmacological prophylaxis, including the perioperative management of patients already taking anticoagulants or antiplatelet drugs.

The second half of the lecture is diagnostic and therapeutic. The clinical features of DVT and PE are described alongside their mimics; the Wells scores, D-dimer, compression ultrasound and CT pulmonary angiography are explained with emphasis on interpretation, pitfalls and the order in which they should be used. Management is set out as step-by-step algorithms, from the stable patient with a calf DVT to the collapsed patient with massive PE who needs thrombolysis or embolectomy. Complications of both the disease and its treatment, including heparin-induced thrombocytopenia, major bleeding, post-thrombotic syndrome and chronic thromboembolic pulmonary hypertension, are covered. Special groups (pregnancy and the puerperium, children, older adults, cancer, trauma, obesity and renal failure) are considered separately, and arterial embolism and the non-thrombotic emboli of fat and air are summarised for completeness. Finally, the lecture addresses practice in Nigerian and other resource-limited hospitals, where duplex scanners, CT angiography and anti-Xa assays may be unavailable at night, and where good clinical judgement has to fill the gap.`,
  learningObjectives: [
    "Define deep vein thrombosis, pulmonary embolism and venous thromboembolism, and explain the pathogenesis of thrombosis using Virchow's triad.",
    "Identify patient-related and procedure-related risk factors for VTE and stratify surgical patients with the Caprini risk assessment model, weighing thrombotic risk against bleeding risk.",
    "Prescribe appropriate mechanical and pharmacological thromboprophylaxis, including dose, timing in relation to surgery and neuraxial anaesthesia, and duration.",
    "Plan the perioperative management of patients on warfarin, direct oral anticoagulants and antiplatelet drugs, including when bridging is and is not indicated.",
    "Use clinical probability scores, D-dimer, compression ultrasound and CT pulmonary angiography in a logical sequence to diagnose or exclude DVT and PE.",
    "Risk-stratify pulmonary embolism into high, intermediate and low risk and select anticoagulation, thrombolysis, embolectomy or IVC filter accordingly.",
    "Recognise and manage complications of anticoagulation, particularly major bleeding and heparin-induced thrombocytopenia, and know the reversal agents.",
    "Adapt prevention and treatment of VTE to pregnancy, children, older adults, cancer, trauma, obesity, renal impairment and resource-limited settings.",
  ],
  sections: [
    {
      title: "Definitions and Burden of Disease",
      content: `**Deep vein thrombosis** is the formation of a thrombus within a deep vein, most often of the leg or pelvis, less often of the arm. **Pulmonary embolism** is the obstruction of the pulmonary arterial tree by material that has travelled from elsewhere, in surgical practice almost always thrombus from a leg or pelvic vein. Because the two are stages of one disease (about half of patients with proximal DVT have silent PE on imaging, and most patients with PE have a demonstrable or recently dislodged DVT) they are grouped together as **venous thromboembolism**.

**Thrombo-embolism** in its broader sense also includes arterial embolism, where thrombus from the heart or an aneurysm lodges in a systemic artery, and non-thrombotic emboli such as fat, air and amniotic fluid. These are summarised later, but the bulk of this lecture concerns VTE because that is the condition every surgical team must prevent.`,
      subsections: [
        {
          title: "Global epidemiology",
          content: `- The annual incidence of VTE in Western populations is roughly 1–2 per 1,000 adults, rising steeply with age.
- Hospitalisation is the dominant risk factor: a large share of all VTE in the community occurs within three months of a hospital admission or operation.
- Without prophylaxis, the historical rates of DVT detected by screening venography were about 10–40% after general surgery and 40–60% after major orthopaedic surgery such as hip or knee arthroplasty and hip fracture fixation.
- Fatal PE after major surgery without prophylaxis was reported in the order of 0.1–0.8% in older series, and much higher after hip fracture surgery.
- The multinational ENDORSE study found that about half of hospitalised patients were at risk of VTE, yet only around three-fifths of at-risk surgical patients received recommended prophylaxis.
- Many fatal PEs are first diagnosed at autopsy; the patient was never suspected of having VTE during life.`,
        },
        {
          title: "Nigeria and West Africa",
          content: `It was once taught that VTE was rare in Africans. That belief came from small series with little imaging and almost no autopsy confirmation, and it is no longer accepted. Hospital-based studies and audits from Nigerian teaching hospitals have repeatedly shown that a large proportion of surgical and medical inpatients fall into moderate or high risk categories by Caprini or Padua scores, while formal risk assessment and prophylaxis are used inconsistently. Reliable population-based incidence figures for Nigeria do not exist, so local rates should not be quoted as though they were known.

Several features of local practice plausibly raise the risk: late presentation with advanced cancer, long periods of bed rest, dehydration, sepsis, sickle cell disease, high parity and obstetric haemorrhage, trauma from road traffic crashes with delayed fixation of long bone fractures, traditional bone setting with tight splintage, and the rising prevalence of obesity. The practical lesson is simple: **assume VTE is as common in our patients as anywhere else, and assess every surgical admission**.`,
        },
      ],
    },
    {
      title: "Pathophysiology: Virchow's Triad and Thrombus Biology",
      content: `In 1856 Rudolf Virchow described the three factors that favour thrombosis. They remain the best framework for understanding surgical VTE.

| Element of the triad | Mechanism | Surgical examples |
| --- | --- | --- |
| Stasis of blood flow | Reduced calf muscle pump, pooling in soleal sinuses and valve pockets, local hypoxia of the endothelium | General anaesthesia, immobility, paralysis, long operations, tight plaster casts, heart failure, pneumoperitoneum, pelvic tumours compressing veins |
| Endothelial injury | Exposure of subendothelial collagen and tissue factor, loss of thrombomodulin and prostacyclin | Direct venous trauma in hip and pelvic surgery, fractures, central venous catheters, vein harvesting, previous DVT |
| Hypercoagulability | Rise in procoagulant factors, fall in natural anticoagulants, reduced fibrinolysis | Postoperative acute phase response, cancer, sepsis, pregnancy, oestrogen therapy, dehydration, thrombophilia, sickle cell disease, nephrotic syndrome |

Surgery is uniquely dangerous because it produces all three at once.`,
      subsections: [
        {
          title: "Coagulation and natural anticoagulants",
          content: `The modern cell-based model describes three overlapping phases. In **initiation**, tissue factor exposed on damaged tissue binds factor VIIa and generates small amounts of thrombin. In **amplification**, this thrombin activates platelets and factors V, VIII and XI. In **propagation**, the tenase and prothrombinase complexes on the platelet surface generate a burst of thrombin that converts fibrinogen to fibrin, cross-linked by factor XIIIa.

The system is held in check by natural anticoagulants:
- **Antithrombin**, which inactivates thrombin and factor Xa; its activity is accelerated about a thousandfold by heparin, which is how heparins work.
- **Protein C and protein S**, which inactivate factors Va and VIIIa; deficiency, or resistance to activated protein C from factor V Leiden, predisposes to thrombosis.
- **Tissue factor pathway inhibitor**, and the fibrinolytic system in which plasmin degrades fibrin, generating fibrin degradation products including **D-dimer**.

After surgery, fibrinogen, factor VIII and platelet counts rise, while fibrinolysis is suppressed by plasminogen activator inhibitor-1 for several days. This "fibrinolytic shutdown" is one reason the first postoperative week carries the greatest risk.`,
        },
        {
          title: "Natural history of a venous thrombus",
          content: `Most leg DVTs begin in the valve cusps or soleal sinuses of the calf, often during the operation itself. Their fate is variable:
1. Many small calf thrombi lyse spontaneously.
2. About one in five untreated calf thrombi extend into the popliteal and femoral veins, where the risk of embolism becomes substantial.
3. Proximal thrombi may embolise, usually in the first days while the thrombus is fresh and poorly attached.
4. The thrombus may organise and recanalise, often destroying the valves and leaving chronic venous hypertension, the basis of post-thrombotic syndrome.

Pelvic and iliofemoral thrombi, common after pelvic surgery, pregnancy and hip surgery, may form without a calf component and carry a high risk of both embolism and later post-thrombotic syndrome.`,
        },
        {
          title: "How pulmonary embolism kills",
          content: `A large embolus obstructs the pulmonary arterial bed mechanically and triggers release of vasoconstrictors such as thromboxane A2 and serotonin. Pulmonary vascular resistance rises abruptly. The thin-walled right ventricle, which cannot generate high pressures acutely, dilates; its wall tension and oxygen demand rise while coronary perfusion falls, producing right ventricular ischaemia. The dilated right ventricle pushes the septum towards the left ventricle, reducing left ventricular filling, cardiac output and blood pressure. This vicious circle of **right ventricular failure** is the cause of death in massive PE, and it explains why an over-zealous fluid bolus can worsen the patient. Hypoxaemia arises from ventilation–perfusion mismatch, low mixed venous oxygen and, sometimes, right-to-left shunting through a patent foramen ovale.`,
        },
        {
          title: "Venous anatomy relevant to VTE",
          content: `Knowing the veins helps you interpret ultrasound reports and understand why some thrombi matter more than others.

| Segment | Veins | Clinical significance |
| --- | --- | --- |
| Distal (calf) deep veins | Paired anterior tibial, posterior tibial and peroneal veins; gastrocnemius and soleal muscular veins | Commonest site of origin; lower embolic risk; isolated distal DVT may be observed with serial scans |
| Proximal deep veins | Popliteal, femoral (formerly "superficial femoral", a misleading name for a deep vein), common femoral | Proximal DVT; higher embolic risk; always anticoagulate |
| Pelvic veins | External, internal and common iliac veins, IVC | Iliofemoral DVT; marked leg swelling; risk of phlegmasia; poor visualisation on ultrasound |
| Superficial veins | Great and small saphenous veins | Superficial thrombophlebitis; thrombus within 3 cm of the saphenofemoral junction behaves like DVT |
| Upper limb | Subclavian, axillary, brachial; internal jugular | Usually catheter-related or effort thrombosis; can embolise |

The **left common iliac vein** is crossed and compressed by the right common iliac artery, which is why iliofemoral DVT is more common on the left (May–Thurner anatomy). The **calf muscle pump**, in which contraction of gastrocnemius and soleus squeezes blood upward through valved deep veins, explains why immobility and anaesthesia cause stasis and why mechanical prophylaxis and early ambulation work.`,
        },
      ],
    },
    {
      title: "Risk Factors and Risk Assessment",
      content: `Every surgical patient should have a documented VTE risk assessment on admission, repeated after surgery and whenever the clinical situation changes. The assessment has two halves: the risk of thrombosis and the risk of bleeding.`,
      subsections: [
        {
          title: "Patient and procedure risk factors",
          content: `| Patient factors | Procedure and admission factors |
| --- | --- |
| Age over 40 years, rising steeply over 60 | Major surgery over 45 minutes, especially abdominal and pelvic |
| Previous VTE or family history of VTE | Hip and knee arthroplasty, hip fracture surgery |
| Active cancer and chemotherapy | Major trauma, pelvic and long bone fractures, spinal cord injury |
| Obesity (BMI over 30 kg/m²) | Laparoscopic surgery with long pneumoperitoneum |
| Pregnancy and the first 6 weeks postpartum | Lower limb plaster cast or immobilisation |
| Oestrogen-containing contraceptives or HRT | Expected reduced mobility for 3 days or more |
| Known thrombophilia (factor V Leiden, antiphospholipid syndrome, protein C, S or antithrombin deficiency) | Central venous catheter |
| Sickle cell disease, polycythaemia, nephrotic syndrome | Sepsis and critical care admission |
| Varicose veins with phlebitis, heart failure, inflammatory bowel disease | Dehydration, prolonged fasting |`,
        },
        {
          title: "The Caprini risk assessment model",
          content: `The Caprini model assigns points to about 40 risk factors and is the tool most widely validated in general, plastic and other non-orthopaedic surgery. Examples of the weighting are: 1 point for age 41–60, minor surgery, BMI over 25, swollen legs or varicose veins; 2 points for age 61–74, major open or laparoscopic surgery over 45 minutes, malignancy, confinement to bed over 72 hours or a central venous catheter; 3 points for age 75 or over, previous VTE, family history of VTE or a thrombophilia; 5 points for elective arthroplasty, hip, pelvis or leg fracture, stroke, or acute spinal cord injury within the last month.

| Caprini score | Risk category | Approximate VTE risk without prophylaxis | Suggested prophylaxis (ACCP 2012) |
| --- | --- | --- | --- |
| 0 | Very low | Under 0.5% | Early ambulation only |
| 1–2 | Low | About 1.5% | Mechanical, preferably intermittent pneumatic compression |
| 3–4 | Moderate | About 3% | LMWH or low-dose UFH, or mechanical if bleeding risk high |
| 5 or more | High | About 6% | LMWH or low-dose UFH plus mechanical; extended prophylaxis after cancer surgery |

In the United Kingdom, NICE NG89 uses a simpler national risk assessment tool rather than Caprini. The principle is the same: identify the patient, prescribe the right measure, and document it.`,
        },
        {
          title: "Assessing bleeding risk",
          content: `Pharmacological prophylaxis should be withheld or delayed when bleeding risk outweighs thrombotic risk. Features that raise bleeding risk include:
- Active bleeding or a recent major bleed.
- Acquired bleeding disorders such as liver failure, or inherited ones such as haemophilia and von Willebrand disease.
- Platelet count below 75 × 10⁹/L (the threshold in the UK national risk assessment tool), or concurrent anticoagulant use.
- Uncontrolled systolic hypertension of 230 mmHg or more.
- Neurosurgery, spinal surgery, eye surgery and other procedures where a small bleed is catastrophic.
- Lumbar puncture, epidural or spinal anaesthesia expected within 12 hours, or performed within the previous 4 hours.
- Severe renal impairment, which causes LMWH to accumulate.

When pharmacological prophylaxis is contraindicated, mechanical prophylaxis is used and the decision is reviewed daily, because bleeding risk often falls within 24–72 hours while thrombotic risk persists.`,
        },
      ],
    },
    {
      title: "Thromboprophylaxis in Surgical Patients",
      content: `Prophylaxis rests on three pillars: general measures, mechanical methods and pharmacological agents. They are complementary, and high-risk patients usually need all three.`,
      subsections: [
        {
          title: "General measures",
          content: `- Early mobilisation, ideally on the day of surgery or the first postoperative day; enhanced recovery programmes help achieve this.
- Adequate hydration and avoidance of prolonged pre-operative fasting.
- Regional anaesthesia, which modestly reduces VTE after hip and knee surgery compared with general anaesthesia.
- Stopping oestrogen-containing contraceptives or HRT about 4 weeks before major elective surgery where it is safe to do so, with alternative contraception advised.
- Leg exercises taught by nurses and physiotherapists: ankle dorsiflexion and plantarflexion every hour while awake.`,
        },
        {
          title: "Mechanical prophylaxis",
          content: `| Method | How it works | Notes and contraindications |
| --- | --- | --- |
| Graduated compression stockings (anti-embolism stockings) | Graded external pressure greatest at the ankle increases venous velocity | Must be correctly sized and worn; contraindicated in peripheral arterial disease, peripheral neuropathy, severe leg oedema, dermatitis or fragile skin, leg deformity; CLOTS 1 showed no benefit after stroke and skin damage |
| Intermittent pneumatic compression (IPC) | Cyclical inflation of calf or thigh sleeves empties veins and stimulates fibrinolysis | Effective in surgical patients; CLOTS 3 reduced proximal DVT after stroke; avoid on a limb with known untreated DVT |
| Foot impulse devices | Compress the plantar venous plexus | Useful when calf access is impossible, such as in casts |

Mechanical methods carry no bleeding risk, which makes them the default when anticoagulants are contraindicated. Their weaknesses are poor compliance, skin injury and unavailability of IPC devices in many Nigerian wards. Note that the GAPS trial (2020) suggested that adding stockings to LMWH gave no extra benefit in moderate and high-risk elective surgical patients, and some guidelines now omit routine stockings in that group.`,
        },
        {
          title: "Pharmacological prophylaxis",
          content: `| Agent | Standard prophylactic dose (adult) | Key points |
| --- | --- | --- |
| Enoxaparin (LMWH) | 40 mg SC once daily | Most widely used; reduce to 20 mg daily (30 mg in US labelling) if creatinine clearance under 30 mL/min; consider 40 mg twice daily if BMI over 40 kg/m² |
| Dalteparin (LMWH) | 5,000 units SC once daily | Alternative LMWH |
| Unfractionated heparin | 5,000 units SC every 8–12 hours | Preferred in severe renal failure; cheap; needs more injections; higher HIT risk |
| Fondaparinux | 2.5 mg SC once daily | Synthetic Xa inhibitor; no HIT; contraindicated if creatinine clearance under 20 mL/min, and the UK label reduces the dose to 1.5 mg at 20–50 mL/min |
| Rivaroxaban | 10 mg orally once daily | Licensed after hip and knee arthroplasty |
| Apixaban | 2.5 mg orally twice daily | Licensed after hip and knee arthroplasty |
| Aspirin | Doses vary between guidelines | Accepted by some guidelines after arthroplasty, often after initial LMWH; not adequate alone for high-risk general surgery |

**Timing.** In general and abdominal surgery LMWH is usually started 6–12 hours after the operation, once haemostasis is secure; some centres give the first dose 12 hours before surgery. The first postoperative dose should never be given if the wound is still oozing significantly.

**Duration.** Continue until the patient is fully mobile, typically at least 7 days. Extended prophylaxis for 28 days is recommended after major abdominal or pelvic surgery for cancer, 28–35 days after hip arthroplasty or hip fracture surgery, and about 14 days after knee arthroplasty.`,
        },
        {
          title: "Neuraxial anaesthesia and anticoagulants",
          content: `Spinal and epidural haematoma is rare but can cause permanent paraplegia. Standard intervals (American and European regional anaesthesia guidance, which differ slightly) are:
- Prophylactic LMWH: wait at least 12 hours after a dose before needle insertion or catheter removal, and give the next dose at least 4 hours after removal.
- Therapeutic LMWH: wait at least 24 hours after the last dose.
- Subcutaneous UFH 5,000 units: wait 4–6 hours.
- Direct oral anticoagulants: intervals of 2–3 days or longer depending on the drug and renal function.

Communicate with the anaesthetist; the prophylaxis prescription should state the time of the first dose explicitly.`,
        },
      ],
    },
    {
      title: "Perioperative Management of Antithrombotic Drugs",
      content: `Increasingly, surgical patients arrive already taking warfarin, a direct oral anticoagulant (DOAC) or antiplatelet drugs. The questions are: does the drug need to stop, for how long, and does the patient need bridging?`,
      subsections: [
        {
          title: "Warfarin",
          content: `1. Decide whether the procedure needs interruption at all; minor dental, skin and cataract procedures can often proceed on warfarin with a therapeutic INR.
2. For major surgery, stop warfarin 5 days before; check INR the day before surgery and give oral vitamin K 1–2 mg if INR is still above 1.5.
3. Decide on bridging by thrombotic risk. The BRIDGE trial (2015) showed that in atrial fibrillation bridging with therapeutic LMWH did not reduce stroke but doubled major bleeding, so most patients with AF do not need bridging.
4. Bridging with therapeutic LMWH is reserved for high-risk patients: mechanical mitral valve, older-generation mechanical aortic valve, VTE within the last 3 months, or recent stroke or TIA.
5. When bridging, give the last therapeutic LMWH dose 24 hours before surgery.
6. Restart warfarin on the evening of surgery or the next day if haemostasis is secure; restart therapeutic LMWH 48–72 hours after high-bleeding-risk surgery.`,
        },
        {
          title: "Direct oral anticoagulants",
          content: `DOACs (rivaroxaban, apixaban, edoxaban and dabigatran) have short half-lives, so bridging is not needed. Stop them for a period determined by bleeding risk of the procedure and renal function: typically 1–2 days before low-bleeding-risk surgery and 2–3 days before high-bleeding-risk surgery for the Xa inhibitors, and longer for dabigatran when creatinine clearance is reduced, because it is mainly renally cleared. Restart 24 hours after low-risk surgery and 48–72 hours after high-risk surgery, using prophylactic LMWH in the interval if VTE risk is high.`,
        },
        {
          title: "Antiplatelet drugs",
          content: `- Aspirin for secondary prevention is usually continued through most surgery; stop it 7 days before surgery only where bleeding would be catastrophic, such as intracranial and some spinal procedures.
- Clopidogrel is usually stopped 5 days, ticagrelor 3–5 days and prasugrel 7 days before major surgery.
- Patients with a recent coronary stent on dual antiplatelet therapy must not have the second agent stopped without discussion with the cardiologist; elective surgery is best deferred until the minimum duration of dual therapy is complete.
- Antiplatelet drugs are not adequate VTE prophylaxis in high-risk general surgical patients.`,
        },
      ],
    },
    {
      title: "Deep Vein Thrombosis: Clinical Features and Diagnosis",
      content: `The clinical diagnosis of DVT is notoriously unreliable: most postoperative DVTs are silent, and fewer than a third of patients with a swollen, painful leg turn out to have DVT. Clinical assessment is therefore used to estimate probability, which then guides testing.`,
      subsections: [
        {
          title: "Symptoms and signs",
          content: `- Unilateral leg pain, often described as a tight ache in the calf or thigh, worse on walking.
- Swelling: measure both calves 10 cm below the tibial tuberosity; a difference of 3 cm or more is significant.
- Pitting oedema confined to the symptomatic leg, warmth, erythema and dilated superficial (collateral) veins.
- Tenderness along the deep venous system.
- Low-grade fever and tachycardia, which in a postoperative patient may be the only clue.
- Homans' sign (calf pain on dorsiflexion) is unreliable and should not be relied upon or emphasised; forceful elicitation is discouraged.

Extreme forms of iliofemoral DVT are **phlegmasia alba dolens** (a pale, swollen, painful leg) and **phlegmasia cerulea dolens** (a cyanosed, massively swollen leg with venous gangrene risk), the latter a surgical emergency.`,
        },
        {
          title: "Differential diagnosis",
          content: `| Condition | Distinguishing features |
| --- | --- |
| Cellulitis | Spreading erythema with a defined edge, fever, skin portal of entry; may coexist with DVT |
| Ruptured Baker's cyst | Sudden calf pain, history of knee arthritis, crescent bruise at the ankle; seen on ultrasound |
| Calf muscle tear or haematoma | Sudden pain during exertion, local bruising, often in anticoagulated patients |
| Superficial thrombophlebitis | Tender, cord-like superficial vein; check for deep extension |
| Lymphoedema | Painless, non-pitting late, involves the foot and toes |
| Bilateral oedema of systemic cause | Heart, liver or renal failure, hypoalbuminaemia, drugs such as calcium channel blockers |
| Compartment syndrome | After trauma or reperfusion; pain on passive stretch, tense compartment |
| Venous obstruction by a mass | Pelvic tumour, lymph nodes, gravid uterus; look for the cause |`,
        },
        {
          title: "Two-level Wells score for DVT",
          content: `| Clinical feature | Points |
| --- | --- |
| Active cancer (treatment within 6 months or palliative) | 1 |
| Paralysis, paresis or recent plaster immobilisation of the leg | 1 |
| Recently bedridden 3 days or more, or major surgery within 12 weeks | 1 |
| Localised tenderness along the deep venous system | 1 |
| Entire leg swollen | 1 |
| Calf swelling 3 cm or more compared with the other leg | 1 |
| Pitting oedema confined to the symptomatic leg | 1 |
| Collateral superficial veins (non-varicose) | 1 |
| Previously documented DVT | 1 |
| Alternative diagnosis at least as likely as DVT | Minus 2 |

A score of 2 or more means **DVT likely**; a score of 1 or less means **DVT unlikely**. Note that a recent operation alone already earns a point, so many surgical patients score at least 1.`,
        },
        {
          title: "D-dimer and its limits",
          content: `D-dimer is a fibrin degradation product. A normal result from a high-sensitivity assay has a high negative predictive value and safely excludes DVT **only when clinical probability is low ("unlikely")**. Its specificity is poor: D-dimer is raised after surgery, trauma, infection, cancer, pregnancy, in older age and in sickle cell crisis. Consequently:
- Do not request D-dimer in a patient in the first weeks after major surgery expecting it to help; it will almost always be raised.
- Never use a raised D-dimer to diagnose DVT; it only tells you to image.
- Age-adjusted cut-offs (age × 10 µg/L in patients over 50) improve specificity in older patients for PE and are increasingly used for DVT.
- In a patient with a "likely" Wells score, go straight to imaging.`,
        },
        {
          title: "Compression ultrasound and other imaging",
          content: `**Compression duplex ultrasound** is the first-line imaging test. The diagnostic criterion is **non-compressibility of the vein** under gentle probe pressure; colour Doppler adds information about flow and thrombus extent. A proximal (two-point femoral and popliteal) scan is quick and can be done by trained clinicians at the bedside; a whole-leg scan also assesses calf veins.

- A negative proximal scan in a "likely" patient should be repeated in 6–8 days or combined with a negative D-dimer, because a calf thrombus may extend.
- Pelvic veins and the IVC are poorly seen; if iliac thrombosis is suspected, use CT or MR venography.
- Ascending contrast venography was the historical gold standard but is now rarely used.

**Diagnostic algorithm for suspected DVT**
1. Calculate the two-level Wells score.
2. If DVT unlikely, request D-dimer; if negative, DVT is excluded; if positive, perform compression ultrasound.
3. If DVT likely, perform compression ultrasound within 4 hours; if it cannot be done that quickly, give interim therapeutic anticoagulation unless contraindicated, and scan within 24 hours.
4. If the scan is positive, treat; if negative but D-dimer positive, repeat the scan in 6–8 days.`,
        },
      ],
    },
    {
      title: "Pulmonary Embolism: Recognition and Diagnosis",
      content: `PE is the great imitator in postoperative care. It may present with sudden collapse, with breathlessness and pleuritic pain, or with nothing more than unexplained tachycardia, a falling oxygen saturation, new atrial fibrillation or a low-grade fever. Any postoperative patient who becomes unexpectedly breathless, tachycardic or hypoxic should have PE in the differential diagnosis until it has been considered and either excluded or treated.`,
      subsections: [
        {
          title: "Clinical presentations",
          content: `| Presentation | Typical features |
| --- | --- |
| Massive (high-risk) PE | Collapse, syncope, hypotension, raised jugular venous pressure, cyanosis, cardiac arrest with pulseless electrical activity |
| Pulmonary infarction | Pleuritic chest pain, haemoptysis, pleural rub, small effusion; usually more peripheral emboli |
| Isolated dyspnoea | Sudden unexplained breathlessness, tachypnoea, tachycardia, hypoxia with a clear chest on auscultation |
| Subtle postoperative signs | Unexplained tachycardia, low-grade fever, anxiety, confusion in the elderly, new atrial fibrillation |
| Chronic recurrent emboli | Progressive exertional dyspnoea, signs of pulmonary hypertension |

The commonest signs are tachypnoea and tachycardia. Examination is often unremarkable apart from these, which is exactly why PE is missed.`,
        },
        {
          title: "Differential diagnosis after surgery",
          content: `| Condition | Clues that favour it |
| --- | --- |
| Atelectasis and pneumonia | Fever, productive cough, bronchial breathing, consolidation on chest X-ray, typically days 1–5 after abdominal surgery |
| Myocardial infarction | Central crushing pain, ST elevation or depression, raised troponin with regional wall motion abnormality |
| Anastomotic leak and sepsis | Abdominal pain, peritonism, rising CRP, ileus; tachycardia is common to both |
| Fluid overload and heart failure | Positive fluid balance, bilateral crackles, upper lobe diversion |
| Pneumothorax | After central line insertion or thoracic surgery; absent breath sounds, visible on X-ray |
| Aspiration | Vomiting, reduced consciousness, right lower lobe changes |
| Haemorrhage | Falling haemoglobin, hypotension with a flat jugular venous pressure |

Several of these can coexist with PE, and tachycardia after abdominal surgery should always prompt thought about both leak and PE.`,
        },
        {
          title: "Clinical probability and PERC",
          content: `The **Wells score for PE** awards 3 points for clinical signs of DVT, 3 for PE being the most likely diagnosis, 1.5 for heart rate over 100/min, 1.5 for immobilisation or surgery within 4 weeks, 1.5 for previous VTE, 1 for haemoptysis and 1 for active cancer. More than 4 points means **PE likely**; 4 or fewer means **PE unlikely**. The **revised Geneva score** is an alternative that does not rely on the clinician's judgement of whether PE is the most likely diagnosis.

The **PERC rule** (age under 50, heart rate under 100, saturation 95% or more, no haemoptysis, no oestrogen use, no previous VTE, no unilateral leg swelling, no surgery or trauma requiring hospitalisation in the past 4 weeks) is designed for low-risk emergency department patients. By definition a recent postoperative patient fails PERC, so it is of little use on the surgical ward.`,
        },
        {
          title: "Initial investigations",
          content: `These help support the diagnosis, assess severity and exclude alternatives, but none confirms PE:
- **Arterial blood gas**: hypoxaemia and hypocapnia with respiratory alkalosis; a normal gas does not exclude PE.
- **ECG**: sinus tachycardia is commonest; right heart strain with right bundle branch block, right axis deviation, T-wave inversion in V1–V4 and the classic S1Q3T3 pattern are less common; new atrial fibrillation may occur.
- **Chest X-ray**: often normal; may show atelectasis, a small effusion, a wedge-shaped pleural-based opacity (Hampton's hump) or regional oligaemia (Westermark sign). Its main use is to exclude alternatives and to decide whether V/Q scanning is interpretable.
- **Troponin and BNP or NT-proBNP**: raised values indicate right ventricular strain and worse prognosis.
- **Echocardiography**: right ventricular dilatation and hypokinesia, McConnell's sign, a D-shaped left ventricle, raised pulmonary pressure, occasionally thrombus in transit; essential at the bedside in shocked patients who cannot go to CT.
- **Bedside compression ultrasound of the legs**: finding a proximal DVT in a patient with suspected PE justifies treatment.`,
        },
        {
          title: "Definitive imaging",
          content: `**CT pulmonary angiography (CTPA)** is the standard test. It shows filling defects in the pulmonary arteries, assesses right ventricular to left ventricular diameter ratio (above 1.0 suggests strain), and identifies alternative diagnoses. Its drawbacks are contrast nephropathy risk, contrast allergy and radiation to the breasts, important in young women and pregnancy. The PIOPED II study showed that the combination of clinical probability and CTPA is far more reliable than either alone: a negative CTPA in a high-probability patient, or a positive one in a low-probability patient, should be interpreted with caution.

**Ventilation–perfusion (V/Q) scanning** is preferred when contrast is contraindicated, in renal impairment and in pregnancy with a normal chest X-ray. It is reported as normal, low, intermediate or high probability; only normal and high-probability results are diagnostic.

**Algorithm for the haemodynamically stable patient**
1. Assess clinical probability with Wells or Geneva.
2. If PE unlikely, measure D-dimer (age-adjusted if over 50); if negative, PE is excluded; if positive, perform CTPA.
3. If PE likely, go straight to CTPA and start therapeutic anticoagulation while waiting unless bleeding risk is high.
4. Positive CTPA: treat and risk-stratify. Negative CTPA: PE excluded in most patients; consider further testing if probability was high.

**Algorithm for the shocked patient (suspected high-risk PE)**
1. Resuscitate and give unfractionated heparin immediately.
2. If CTPA is immediately available and the patient is stable enough, perform it.
3. If not, perform bedside echocardiography. Clear right ventricular dysfunction in a shocked patient with no other explanation justifies reperfusion therapy; a normal right ventricle makes PE an unlikely cause of shock.`,
        },
      ],
    },
    {
      title: "Risk Stratification of Pulmonary Embolism",
      content: `Treatment of PE depends on early mortality risk, which the 2019 ESC guideline stratifies as follows.

| Risk category | Haemodynamic instability | PESI class III–V or sPESI 1 or more | RV dysfunction on echo or CT | Raised troponin | Usual management |
| --- | --- | --- | --- | --- | --- |
| High (massive) | Yes | Not required | Yes | Usually | Systemic thrombolysis, or surgical or catheter embolectomy |
| Intermediate–high | No | Yes | Yes | Yes | Anticoagulate with UFH or LMWH; monitor closely; rescue thrombolysis if deterioration |
| Intermediate–low | No | Yes | One or neither | One or neither | Anticoagulate in hospital |
| Low | No | No | Optional; negative if assessed | Optional; negative if assessed | Anticoagulate; consider early discharge or home treatment |

**Haemodynamic instability** means cardiac arrest, obstructive shock (systolic pressure under 90 mmHg or need for vasopressors with end-organ hypoperfusion) or persistent hypotension (systolic under 90 mmHg or a fall of 40 mmHg or more for over 15 minutes not explained by arrhythmia, hypovolaemia or sepsis).

The **simplified PESI** gives one point each for age over 80, cancer, chronic cardiopulmonary disease, heart rate 110/min or more, systolic pressure under 100 mmHg and oxygen saturation under 90%. A score of zero identifies low-risk patients with a 30-day mortality of about 1%. Note one trap in the ESC scheme: a patient with sPESI of zero who nevertheless has right ventricular dysfunction on imaging or a raised troponin is classed as intermediate–low risk, not low risk, and should not be sent home early.`,
    },
    {
      title: "Treatment of Deep Vein Thrombosis",
      content: `The aims of treatment are to stop thrombus extension, prevent PE, prevent recurrence and reduce the risk of post-thrombotic syndrome.`,
      subsections: [
        {
          title: "Initial anticoagulation",
          content: `| Agent | Treatment dose (adult) | Notes |
| --- | --- | --- |
| Enoxaparin | 1 mg/kg SC every 12 hours, or 1.5 mg/kg SC once daily | Twice-daily dosing preferred in cancer and obesity; reduce to 1 mg/kg once daily if creatinine clearance under 30 mL/min |
| Unfractionated heparin | 80 units/kg IV bolus, then 18 units/kg/hour infusion, adjusted to aPTT ratio 1.5–2.5 (or anti-Xa level) | Preferred when surgery, thrombolysis or rapid reversal may be needed, and in severe renal failure |
| Fondaparinux | 5 mg (under 50 kg), 7.5 mg (50–100 kg) or 10 mg (over 100 kg) SC daily | No HIT; long half-life, no specific antidote |
| Rivaroxaban | 15 mg orally twice daily for 21 days, then 20 mg once daily | Single-drug approach, no initial heparin needed |
| Apixaban | 10 mg orally twice daily for 7 days, then 5 mg twice daily | Single-drug approach |
| Dabigatran or edoxaban | After at least 5 days of parenteral anticoagulation | Dabigatran 150 mg twice daily; edoxaban 60 mg once daily |
| Warfarin | Start with heparin; overlap at least 5 days and until INR is 2–3 for 24 hours | Target INR 2.5 (range 2–3); many interactions; cheap; needs INR monitoring |

DOACs are now preferred over warfarin for most patients by CHEST and ESC guidelines, but they are avoided in antiphospholipid syndrome (especially triple-positive disease, where rivaroxaban did worse than warfarin in the TRAPS trial), pregnancy, breastfeeding, severe renal impairment and with interacting drugs. In Nigerian practice cost and availability often favour LMWH followed by warfarin; this is an effective regimen when INR monitoring is reliable.`,
        },
        {
          title: "Duration of anticoagulation",
          content: `| Situation | Recommended duration |
| --- | --- |
| VTE provoked by surgery or another major transient risk factor | 3 months |
| VTE provoked by a minor transient factor (for example a flight or minor injury) | 3 months, sometimes longer |
| First unprovoked proximal DVT or PE, low bleeding risk | At least 3 months, then consider extended indefinite therapy with periodic review |
| VTE with active cancer | At least 6 months, and as long as the cancer is active |
| Recurrent unprovoked VTE | Extended (indefinite) therapy |
| Isolated distal (calf) DVT, mild symptoms, no risk factors for extension | Serial ultrasound over 2 weeks, or 3 months of anticoagulation |

Postoperative VTE is the clearest example of provoked VTE and has a low recurrence risk once 3 months of treatment are complete.`,
        },
        {
          title: "Investigating unprovoked VTE",
          content: `When VTE occurs without surgery or another clear trigger, two questions arise: is there an occult cancer, and is there a thrombophilia? NICE NG158 and most guidelines advise restraint.
- **Occult cancer**: take a full history and examination, and request a full blood count, renal and liver function, calcium, urinalysis and a chest X-ray. Routine CT of the abdomen and pelvis, or extensive tumour-marker panels, have not been shown to improve survival and are not recommended for everyone; investigate further only if symptoms or signs point to a cancer.
- **Antiphospholipid antibodies**: consider testing (lupus anticoagulant, anticardiolipin and anti-beta-2-glycoprotein I antibodies) in unprovoked VTE if stopping anticoagulation is being considered, because a positive result changes the duration and the choice of drug.
- **Hereditary thrombophilia** (factor V Leiden, prothrombin gene mutation, protein C, protein S and antithrombin deficiency): consider testing only after unprovoked VTE in a patient with a first-degree relative who has had VTE, and only if stopping anticoagulation is planned.
- Do not test patients with provoked VTE, such as postoperative DVT, and do not test during the acute event or while on anticoagulants, because heparin lowers antithrombin, warfarin lowers protein C and S, and DOACs interfere with lupus anticoagulant assays.`,
        },
        {
          title: "Other measures for DVT",
          content: `- **Mobilisation**: early walking with compression is safe once anticoagulated and does not increase PE; strict bed rest is outdated.
- **Elevation and analgesia** for symptomatic relief.
- **Compression stockings**: the SOX trial found no reduction in post-thrombotic syndrome with routine stockings, so they are now used for symptom relief rather than prevention.
- **Catheter-directed thrombolysis or mechanical thrombectomy**: considered for selected young patients with acute iliofemoral DVT and low bleeding risk, and for phlegmasia cerulea dolens; the ATTRACT trial did not show reduced post-thrombotic syndrome overall.
- **Superficial thrombophlebitis** of 5 cm or more in length is treated with prophylactic-dose fondaparinux or LMWH for 45 days; thrombus within 3 cm of the saphenofemoral junction is treated as DVT.
- **Upper limb DVT** related to a catheter: anticoagulate for at least 3 months; the catheter can remain if it is working and needed.`,
        },
        {
          title: "Inferior vena cava filters",
          content: `IVC filters trap emboli but do not treat thrombosis, and long-term they increase recurrent DVT. Their accepted indication is **acute proximal DVT or PE in a patient who cannot be anticoagulated**, for example after neurosurgery or with active major bleeding. Retrievable filters should be used and removed as soon as anticoagulation can be started. Filters added to anticoagulation do not reduce mortality (PREPIC 2 trial) and should not be used routinely, nor prophylactically in trauma without strong justification.`,
        },
      ],
    },
    {
      title: "Treatment of Pulmonary Embolism",
      content: `Management is tailored to the risk category. The principles of anticoagulation are the same as for DVT; the additional decisions concern haemodynamic support and reperfusion.`,
      subsections: [
        {
          title: "Low and intermediate-risk PE",
          content: `1. Give oxygen to keep saturations above 90–94%; avoid unnecessary intubation, which can precipitate collapse by reducing venous return.
2. Start anticoagulation as soon as PE is suspected unless bleeding risk is high; LMWH or fondaparinux is preferred over UFH in stable patients, or a DOAC as a single-drug regimen.
3. In intermediate–high-risk patients, use UFH or LMWH for the first 2–3 days, monitor in a high-dependency setting, and give rescue thrombolysis if haemodynamic decompensation develops. The PEITHO trial showed that routine thrombolysis in these patients prevented decompensation but at the cost of more major and intracranial bleeding, with no clear mortality benefit.
4. Low-risk patients with good social support can be treated as outpatients, but this is rarely appropriate in the first days after surgery.
5. Analgesia for pleuritic pain; avoid NSAIDs while anticoagulated if possible.`,
        },
        {
          title: "High-risk (massive) PE",
          content: `1. Call for senior help and the ICU team; this is a time-critical emergency.
2. Give an IV bolus of unfractionated heparin (80 units/kg) immediately.
3. Give oxygen; if intubation is unavoidable, anticipate cardiovascular collapse with induction.
4. Be cautious with fluids: a small bolus of up to about 500 mL may help if central venous pressure is low, but large volumes overdistend the failing right ventricle.
5. Start noradrenaline to restore systemic pressure and coronary perfusion of the right ventricle; dobutamine may be added for low cardiac output.
6. Give systemic thrombolysis unless contraindicated: **alteplase 100 mg IV over 2 hours**, or an accelerated regimen of 0.6 mg/kg over 15 minutes (maximum 50 mg) in cardiac arrest. Practice on heparin during the infusion varies: the ESC allows UFH to continue during alteplase (but not during streptokinase or urokinase), while many centres pause it and restart when the aPTT falls below twice normal; follow the local protocol.
7. If thrombolysis is contraindicated or fails, consider **surgical pulmonary embolectomy** on cardiopulmonary bypass or **catheter-directed** fragmentation and aspiration, where available.
8. In cardiac arrest from suspected PE, give thrombolysis and continue CPR for 60–90 minutes before stopping.`,
        },
        {
          title: "Thrombolysis after recent surgery",
          content: `Recent surgery is the commonest reason a surgical patient appears unsuitable for thrombolysis, and it is a real dilemma for the surgeon. The ESC 2019 guideline lists the following.

| Absolute contraindications | Relative contraindications |
| --- | --- |
| Previous haemorrhagic stroke or stroke of unknown origin | Transient ischaemic attack within 6 months |
| Ischaemic stroke within 6 months | Oral anticoagulant therapy |
| Central nervous system neoplasm | Pregnancy or the first postpartum week |
| Major trauma, surgery or head injury within 3 weeks | Non-compressible puncture sites |
| Bleeding diathesis | Traumatic resuscitation |
| Active bleeding | Refractory hypertension (systolic over 180 mmHg), advanced liver disease, infective endocarditis, active peptic ulcer |

The ESC also states that in immediately life-threatening high-risk PE these contraindications become relative. In a postoperative patient who is peri-arrest from PE, death is certain without reperfusion, so thrombolysis is often given after weighing the risk of wound and intra-abdominal bleeding; reduced-dose or catheter-directed thrombolysis and surgical embolectomy are alternatives. The decision is senior, multidisciplinary and must be documented.`,
        },
      ],
    },
    {
      title: "Complications of VTE and of Anticoagulation",
      content: `The surgeon must recognise complications of the disease itself and of its treatment, because the treatment can kill as surely as the disease.`,
      subsections: [
        {
          title: "Late complications of VTE",
          content: `- **Recurrent VTE**: highest after unprovoked events, cancer and antiphospholipid syndrome.
- **Post-thrombotic syndrome**: occurs in roughly a quarter to a half of patients after proximal DVT; chronic leg pain, heaviness, swelling, hyperpigmentation, lipodermatosclerosis and venous ulceration from valvular damage and residual obstruction. Prevention is prompt, adequate anticoagulation; management is compression, exercise, skin care and treatment of ulcers.
- **Chronic thromboembolic pulmonary hypertension (CTEPH)**: in a small percentage of PE survivors, failure of thrombus resolution causes progressive pulmonary hypertension. Suspect it in persistent breathlessness 3 months after PE; screen with echocardiography and V/Q scanning. Pulmonary endarterectomy can be curative.
- **Phlegmasia cerulea dolens and venous gangrene**: requires urgent thrombus removal or thrombolysis, fasciotomy where compartment syndrome develops.`,
        },
        {
          title: "Bleeding on anticoagulation",
          content: `Major bleeding complicates a few percent of anticoagulation courses per year and is the main hazard in the postoperative patient.

| Agent | Reversal |
| --- | --- |
| Unfractionated heparin | Protamine sulphate 1 mg per 100 units of heparin given in the last 2–3 hours, slowly IV, maximum 50 mg |
| LMWH (enoxaparin) | Protamine 1 mg per 1 mg enoxaparin if given within 8 hours; only partial (about 60%) neutralisation of anti-Xa activity |
| Warfarin | Vitamin K 5–10 mg IV plus four-factor prothrombin complex concentrate; fresh frozen plasma 15 mL/kg if PCC unavailable |
| Dabigatran | Idarucizumab 5 g IV; haemodialysis removes the drug |
| Rivaroxaban, apixaban, edoxaban | Andexanet alfa where available; otherwise four-factor PCC; activated charcoal if ingested within a few hours |
| Fondaparinux | No specific antidote; supportive care |

General measures apply in every case: stop the drug, resuscitate, apply local haemostasis, correct platelets and fibrinogen, give tranexamic acid where appropriate, and seek the source surgically or endoscopically. For a high INR with no bleeding or only minor bleeding, warfarin is withheld for one or more doses and, when the INR is well above range (for example over 8), a small oral dose of vitamin K (1–5 mg) is given; the exact thresholds differ between national guidelines.`,
        },
        {
          title: "Heparin-induced thrombocytopenia",
          content: `HIT is an immune reaction in which IgG antibodies form against complexes of heparin and platelet factor 4, activating platelets and producing a **prothrombotic** state despite thrombocytopenia. It is more common with UFH than LMWH and after cardiac and orthopaedic surgery.

The **4Ts score** estimates the pre-test probability of HIT. Each item scores 0, 1 or 2.

| Item | 2 points | 1 point | 0 points |
| --- | --- | --- | --- |
| Thrombocytopenia | Fall over 50% and nadir 20 × 10⁹/L or more | Fall 30–50% or nadir 10–19 × 10⁹/L | Fall under 30% or nadir under 10 × 10⁹/L |
| Timing of the fall | Days 5–10 of heparin, or within 1 day if heparin was given in the past 30 days | Probably days 5–10 but unclear, after day 10, or within 1 day with heparin 30–100 days ago | Within 4 days with no recent heparin |
| Thrombosis or sequelae | New proven thrombosis, skin necrosis at injection sites, or acute systemic reaction after an IV bolus | Progressive or recurrent thrombosis, non-necrotising skin lesions, or suspected but unproven thrombosis | None |
| Other causes of thrombocytopenia | None apparent | Possible | Definite |

A total of 0–3 is low probability (HIT very unlikely, and testing is usually unnecessary), 4–5 intermediate and 6–8 high. The typical nadir is 20–100 × 10⁹/L; severe thrombocytopenia under 10 × 10⁹/L points to another cause.

Management when HIT is suspected with intermediate or high probability:
1. Stop all heparin immediately, including heparin flushes and heparin-coated catheters.
2. Start a non-heparin anticoagulant at treatment dose: argatroban, fondaparinux or a DOAC, according to availability and renal and hepatic function.
3. Send HIT antibody (PF4 immunoassay) and, where available, a functional assay.
4. Do not give platelet transfusion unless bleeding, and do not start warfarin until the platelet count recovers, because of the risk of venous limb gangrene.
5. Document heparin allergy clearly in the notes.`,
        },
      ],
    },
    {
      title: "Special Groups",
      content: `Several groups need modified approaches to prevention, diagnosis and treatment.`,
      subsections: [
        {
          title: "Pregnancy and the puerperium",
          content: `VTE is a leading direct cause of maternal death in high-income countries, and the risk is greatest in the puerperium, especially after caesarean section. RCOG Green-top Guideline 37a recommends risk assessment at booking, on admission and after delivery.
- **Prophylaxis** uses LMWH at weight-based doses (enoxaparin 40 mg daily for 50–90 kg); after emergency caesarean section, or elective caesarean with an additional risk factor, women need at least 10 days, and those with several risk factors (a postnatal RCOG score of 4 or more) or previous VTE need 6 weeks.
- **Warfarin is teratogenic** (embryopathy with exposure in the first trimester) and DOACs are contraindicated; LMWH is the treatment of choice throughout pregnancy, continued for at least 6 weeks postnatally and 3 months in total. Warfarin and LMWH are both compatible with breastfeeding.
- **Diagnosis**: D-dimer is of limited value; start with compression ultrasound of the legs. If PE is suspected and the leg scan is negative, perform a chest X-ray and then either V/Q (or perfusion-only) scanning or CTPA after counselling about the small radiation risks to fetus and breast.
- Anticoagulation should not be withheld while waiting for imaging if clinical suspicion is high.`,
        },
        {
          title: "Children",
          content: `VTE is rare in children but is increasingly recognised, mostly in hospitalised adolescents and children with central venous catheters, cancer, major trauma, sepsis, nephrotic syndrome and congenital heart disease. Routine pharmacological prophylaxis is not recommended for most surgical children; it is considered for post-pubertal adolescents with additional risk factors such as major trauma, immobility or a family history. Treatment usually uses weight-based LMWH under paediatric haematology advice, because infants require higher doses per kilogram and anti-Xa monitoring is advisable.`,
        },
        {
          title: "Older adults",
          content: `Age itself is a strong risk factor, but older patients also have more bleeding, renal impairment, falls and drug interactions. Calculate creatinine clearance rather than relying on serum creatinine, reduce LMWH and DOAC doses where renal function requires it, review interacting drugs (antiplatelets, NSAIDs, some antibiotics with warfarin), and remember that hip fracture surgery carries one of the highest VTE risks in surgery. PE in the elderly may present only as confusion, falls or unexplained tachycardia.`,
        },
        {
          title: "Cancer, trauma, obesity and renal failure",
          content: `- **Cancer**: risk is raised several-fold, especially with pancreatic, gastric, brain, lung, ovarian and haematological cancers, chemotherapy and central lines. Give extended (28-day) prophylaxis after major abdominopelvic cancer surgery. For treatment, LMWH or selected DOACs (edoxaban, rivaroxaban, apixaban) are recommended; DOACs carry more gastrointestinal bleeding in luminal GI cancers.
- **Trauma**: major trauma, spinal cord injury, pelvic and lower limb fractures carry very high risk. Start mechanical prophylaxis on admission and LMWH as soon as bleeding is controlled, usually within 24–72 hours, including after many head injuries once CT is stable on agreement with neurosurgeons.
- **Obesity**: fixed-dose prophylaxis may be inadequate; enoxaparin 40 mg twice daily is commonly used for BMI over 40 kg/m², and treatment doses are by actual body weight with anti-Xa monitoring at extremes.
- **Renal impairment**: LMWH and fondaparinux accumulate; with creatinine clearance under 30 mL/min reduce enoxaparin doses or use UFH, which is cleared by non-renal mechanisms.`,
        },
        {
          title: "Sickle cell disease",
          content: `Sickle cell disease is a recognised prothrombotic state, with VTE occurring at younger ages than in the general population, particularly in pregnancy, after surgery and during admissions for crises. Patients with sickle cell disease undergoing surgery or admitted with acute illness should have a formal VTE risk assessment like any other patient; the frequent rise in D-dimer during painful crises limits its diagnostic value, so imaging is needed when DVT or PE is suspected. Acute chest syndrome and PE can be difficult to distinguish and can coexist.`,
        },
      ],
    },
    {
      title: "Arterial and Non-thrombotic Embolism",
      content: `Although VTE is the main concern, surgeons also manage emboli in the arterial system and emboli that are not thrombus.`,
      subsections: [
        {
          title: "Acute arterial embolism",
          content: `Most arterial emboli arise from the heart (atrial fibrillation, recent myocardial infarction with mural thrombus, rheumatic mitral stenosis, prosthetic valves and endocarditis), and some from aneurysms or atheromatous plaques. They lodge at arterial bifurcations, most often the common femoral, followed by the popliteal, the aortic bifurcation (saddle embolus) and the brachial artery.

The presentation is **acute limb ischaemia** with the six Ps: pain, pallor, pulselessness, paraesthesia, paralysis and perishing cold. Sensory loss and muscle weakness indicate a threatened limb that needs revascularisation within hours. The Rutherford (SVS) classification grades severity:

| Category | Description | Sensory loss | Muscle weakness | Arterial Doppler | Venous Doppler |
| --- | --- | --- | --- | --- | --- |
| I | Viable, not immediately threatened | None | None | Audible | Audible |
| IIa | Marginally threatened, salvageable if treated promptly | Minimal, toes only | None | Often inaudible | Audible |
| IIb | Immediately threatened, needs immediate revascularisation | More than toes, rest pain | Mild to moderate | Inaudible | Audible |
| III | Irreversible; amputation usually needed | Profound, anaesthetic | Paralysis, rigor | Inaudible | Inaudible |

| Feature | Embolism | Thrombosis in situ |
| --- | --- | --- |
| Source | Atrial fibrillation, recent MI | Pre-existing peripheral arterial disease |
| Onset | Sudden, severe | Often less abrupt |
| Claudication history | Usually absent | Usually present |
| Contralateral pulses | Usually normal | Often reduced |
| Treatment | Heparin and Fogarty balloon embolectomy | Heparin, imaging, thrombolysis or bypass |

Management is immediate IV heparin, analgesia, urgent vascular assessment, embolectomy through a groin or brachial incision, fasciotomy if compartment syndrome develops after reperfusion, and long-term anticoagulation for the embolic source. Mesenteric embolism causing acute intestinal ischaemia presents with pain out of proportion to signs and requires urgent laparotomy.`,
        },
        {
          title: "Fat embolism syndrome",
          content: `Fat globules from fractured long bones (especially femur and pelvis) or intramedullary reaming enter the circulation. The syndrome typically appears 24–72 hours after injury with the triad of **respiratory distress, neurological dysfunction (confusion) and a petechial rash** over the axillae, conjunctivae and upper chest. Gurd's criteria help diagnosis. Treatment is supportive: oxygen, ventilation if needed and fluid management. Early fracture stabilisation reduces the risk, which is relevant where long bone fractures are left on traction or with traditional bone setters for prolonged periods.`,
        },
        {
          title: "Venous air embolism",
          content: `Air enters veins during central venous line insertion or removal, neurosurgery in the sitting position, laparoscopy and some obstetric procedures. Large volumes cause an air lock in the right ventricle with sudden hypotension, hypoxia, a "mill-wheel" murmur and a fall in end-tidal carbon dioxide. Management is to stop further entry (flood the field, occlude the line), give 100% oxygen, place the patient head down in the left lateral position (Durant's manoeuvre), aspirate air through a central line if present and support the circulation. Prevention includes placing patients head down for central line insertion and removal and occluding the site promptly.`,
        },
      ],
    },
    {
      title: "Practice in Resource-limited Settings",
      content: `Many Nigerian hospitals, including teaching hospitals, face constraints: duplex ultrasound and CTPA may not be available out of hours, anti-Xa assays and HIT testing are often absent, IPC devices are scarce, and patients pay out of pocket for LMWH and DOACs. These limits demand good clinical reasoning rather than abandonment of prevention.`,
      subsections: [
        {
          title: "Making prevention work",
          content: `- **Build risk assessment into the admission routine**: a Caprini or national tool printed on the admission sheet or included in the electronic record, with a prophylaxis prompt that the surgeon must answer.
- **Use what is cheap and effective**: early mobilisation, hydration and leg exercises cost nothing; subcutaneous UFH 5,000 units 8–12 hourly is inexpensive and effective where LMWH is unaffordable.
- **Counsel patients and relatives** about the purpose of injections, because missed doses due to cost or misunderstanding are common.
- **Plan extended prophylaxis** before discharge after cancer and orthopaedic surgery, including how the patient will obtain and give injections at home.
- **Audit** prophylaxis rates and postoperative VTE events, as many surgical departments do through morbidity and mortality meetings.`,
        },
        {
          title: "Diagnosing and treating with limited imaging",
          content: `1. Use clinical probability scores honestly; they remain valid without advanced imaging.
2. Train residents in bedside two-point compression ultrasound; a portable ultrasound machine is cheaper than a CT scanner and can find a DVT in minutes.
3. In suspected PE with a high clinical probability and no CTPA, finding a proximal DVT on leg ultrasound or right ventricular dilatation on echocardiography in a compatible clinical picture is reasonable grounds to treat.
4. If imaging is delayed and bleeding risk is acceptable, start therapeutic anticoagulation while arranging it.
5. LMWH followed by warfarin with INR monitoring remains effective; teach patients about diet, drug interactions and warning signs, and ensure a clinic follows them.
6. Thrombolysis with streptokinase is still used in some centres where alteplase is unavailable; it is an accepted older regimen for PE (ESC 2019 lists an accelerated regimen of 1.5 million IU IV over 2 hours, or 250,000 IU over 30 minutes followed by 100,000 IU per hour for 12–24 hours) but causes more allergic reactions and hypotension, and must not be repeated within months of a previous course because of antibodies.
7. Monitor platelet counts in patients on UFH where HIT testing is unavailable, and act on the clinical 4Ts score.`,
        },
      ],
    },
  ],
  keyPoints: [
    "VTE (DVT and PE) is a common, often silent and largely preventable cause of death after surgery; assume it is as common in Nigerian patients as anywhere else.",
    "Virchow's triad of stasis, endothelial injury and hypercoagulability explains surgical VTE, and surgery produces all three at once.",
    "Every surgical patient needs a documented VTE and bleeding risk assessment on admission and after surgery; the Caprini score is the best validated tool in general surgery.",
    "Prophylaxis combines early mobilisation and hydration, mechanical methods, and LMWH or low-dose UFH, with extended 28-day prophylaxis after major abdominopelvic cancer surgery.",
    "Enoxaparin 40 mg SC once daily is the standard prophylactic dose; reduce in severe renal impairment and respect neuraxial anaesthesia intervals.",
    "Clinical diagnosis of DVT and PE is unreliable; use Wells probability, then D-dimer only if probability is low, then imaging.",
    "A raised D-dimer never diagnoses VTE and is almost always raised after surgery, so postoperative patients with suspected VTE usually need imaging directly.",
    "Compression ultrasound (non-compressible vein) is first-line for DVT; CTPA is the standard test for PE, with V/Q scanning when contrast is contraindicated.",
    "PE is stratified by haemodynamic status, sPESI, right ventricular dysfunction and troponin; only high-risk (massive) PE routinely needs thrombolysis or embolectomy.",
    "Postoperative VTE is provoked and is usually treated for 3 months; cancer-associated VTE for at least 6 months and while cancer is active.",
    "HIT is prothrombotic: stop all heparin and start a non-heparin anticoagulant; do not transfuse platelets routinely or start warfarin early.",
    "Know the reversal agents: protamine for heparin, vitamin K with PCC for warfarin, idarucizumab for dabigatran, and andexanet or PCC for Xa inhibitors.",
  ],
  examTips: [
    "When asked about prevention of VTE, always structure your answer as risk assessment, general measures, mechanical methods, pharmacological methods and duration; examiners reward the structure.",
    "Be ready to draw and explain the two-level Wells score for DVT and the diagnostic algorithm, including why D-dimer is useless in the early postoperative patient.",
    "In the short case or OSCE on a swollen leg, measure calf circumference 10 cm below the tibial tuberosity on both sides and say so; avoid demonstrating Homans' sign.",
    "For the collapsed postoperative patient, state the ABC approach, immediate UFH, bedside echocardiography if CTPA is unavailable, noradrenaline, and alteplase 100 mg over 2 hours, then discuss recent major surgery: listed by the ESC as an absolute contraindication, but relative when PE is immediately life-threatening, with surgical or catheter embolectomy as the alternative.",
    "Quote doses precisely with route and frequency: enoxaparin 40 mg SC daily for prophylaxis and 1 mg/kg SC twice daily for treatment; warfarin target INR 2–3.",
    "Know the classic ECG and chest X-ray signs of PE (S1Q3T3, right heart strain, Westermark sign, Hampton's hump) but state clearly that sinus tachycardia and a normal film are the commonest findings.",
    "Questions on pregnancy often test that warfarin is teratogenic and DOACs contraindicated, so LMWH is used, and that leg compression ultrasound is the first test for suspected PE in pregnancy.",
  ],
  clinicalPearls: [
    "Unexplained tachycardia, a low-grade fever or new atrial fibrillation on the fourth to seventh postoperative day is PE or an anastomotic leak until proven otherwise.",
    "Do not give a large fluid bolus to a hypotensive patient with massive PE; the distended right ventricle squeezes the left, and noradrenaline is usually the better choice.",
    "Intubating a patient with massive PE can precipitate cardiac arrest; prepare vasopressors and an experienced operator before induction.",
    "If a proximal scan is negative but suspicion remains, repeat it in a week; a calf thrombus may have propagated in the meantime.",
    "A falling platelet count 5–10 days after starting heparin, with new thrombosis, should make you stop every source of heparin, including flushes.",
    "Write the time of the first postoperative LMWH dose on the prescription and in the operation note, and tell the anaesthetist if an epidural catheter is in place.",
    "A leg that is massively swollen, blue and painful after pelvic surgery is phlegmasia cerulea dolens and can lose the limb; call vascular help and consider thrombolysis or thrombectomy.",
    "Ask every woman of reproductive age about combined oral contraceptives before elective surgery; it is a modifiable risk factor that is often missed.",
  ],
  commonMistakes: [
    "Omitting a documented VTE risk assessment, or prescribing prophylaxis by habit rather than by risk, so that high-risk patients receive nothing and low-risk patients are exposed to bleeding.",
    "Requesting D-dimer in a postoperative or high-probability patient and either being falsely reassured by a borderline result or alarmed by an inevitably raised one.",
    "Stopping prophylaxis on discharge after major cancer surgery when 28 days of extended prophylaxis are indicated.",
    "Delaying anticoagulation while waiting days for imaging in a patient with high clinical probability and acceptable bleeding risk.",
    "Bridging every patient on warfarin with therapeutic LMWH, which increases bleeding without benefit in most patients with atrial fibrillation.",
    "Continuing heparin or transfusing platelets in suspected heparin-induced thrombocytopenia, and starting warfarin before the platelet count recovers.",
    "Inserting an IVC filter in a patient who can be anticoagulated, or leaving a retrievable filter in place indefinitely.",
    "Giving full-dose enoxaparin to a patient with creatinine clearance under 30 mL/min without dose reduction, leading to accumulation and bleeding.",
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Gould MK, Garcia DA, Wren SM, et al. Prevention of VTE in nonorthopedic surgical patients: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines. Chest. 2012;141(2 Suppl):e227S–e277S.",
    "Kearon C, Akl EA, Ornelas J, et al. Antithrombotic therapy for VTE disease: CHEST guideline and expert panel report. Chest. 2016;149(2):315–352.",
    "Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society. Eur Heart J. 2020;41(4):543–603.",
    "National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018, updated 2019.",
    "National Institute for Health and Care Excellence. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158). London: NICE; 2020.",
    "Caprini JA. Thrombosis risk assessment as a guide to quality patient care. Dis Mon. 2005;51(2–3):70–78.",
    "Wells PS, Anderson DR, Rodger M, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227–1235.",
    "Stein PD, Fowler SE, Goodman LR, et al. Multidetector computed tomography for acute pulmonary embolism (PIOPED II). N Engl J Med. 2006;354(22):2317–2327.",
    "Cohen AT, Tapson VF, Bergmann JF, et al. Venous thromboembolism risk and prophylaxis in the acute hospital care setting (ENDORSE study): a multinational cross-sectional study. Lancet. 2008;371(9610):387–394.",
    "Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation (BRIDGE). N Engl J Med. 2015;373(9):823–833.",
    "Meyer G, Vicaut E, Danays T, et al. Fibrinolysis for patients with intermediate-risk pulmonary embolism (PEITHO). N Engl J Med. 2014;370(15):1402–1411.",
    "Royal College of Obstetricians and Gynaecologists. Reducing the risk of venous thromboembolism during pregnancy and the puerperium. Green-top Guideline No. 37a. London: RCOG; 2015.",
    "Royal College of Obstetricians and Gynaecologists. Thromboembolic disease in pregnancy and the puerperium: acute management. Green-top Guideline No. 37b. London: RCOG; 2015.",
    "Horlocker TT, Vandermeuelen E, Kopp SL, et al. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine evidence-based guidelines (fourth edition). Reg Anesth Pain Med. 2018;43(3):263–309.",
    "Mismetti P, Laporte S, Pellerin O, et al. Effect of a retrievable inferior vena cava filter plus anticoagulation vs anticoagulation alone on risk of recurrent pulmonary embolism: a randomized clinical trial (PREPIC2). JAMA. 2015;313(16):1627–1635.",
    "Cuker A, Arepally GM, Chong BH, et al. American Society of Hematology 2018 guidelines for management of venous thromboembolism: heparin-induced thrombocytopenia. Blood Adv. 2018;2(22):3360–3392.",
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 58-year-old woman is admitted for open right hemicolectomy for caecal adenocarcinoma. She has a BMI of 32 kg/m², no previous VTE, normal renal function and no bleeding disorder. The operation is expected to last 3 hours. Which thromboprophylaxis plan is most appropriate?",
      options: [
        "Early mobilisation and graduated compression stockings only",
        "Enoxaparin 40 mg SC daily with mechanical prophylaxis, continued for 28 days after surgery",
        "Enoxaparin 40 mg SC daily until discharge, then stop",
        "Aspirin 75 mg orally daily for 6 weeks",
        "Therapeutic enoxaparin 1 mg/kg SC twice daily for 7 days",
      ],
      correctAnswer: 1,
      explanation: "Her Caprini score is high (age, malignancy, major surgery over 45 minutes, obesity), so she needs pharmacological plus mechanical prophylaxis, and after major abdominal cancer surgery extended prophylaxis for 28 days is recommended. Stopping at discharge leaves her unprotected during weeks of persisting risk. Mechanical methods alone are reserved for low risk or high bleeding risk. Aspirin is not adequate prophylaxis for high-risk general surgery, and therapeutic doses add bleeding risk without indication.",
    },
    {
      id: "q2",
      question: "On the sixth day after an open prostatectomy, a 67-year-old man develops a painful swollen left calf. Wells score is 3. The nearest duplex ultrasound will not be available for 36 hours. His wound is dry and haemoglobin is stable. What is the most appropriate next step?",
      options: [
        "Request D-dimer and anticoagulate only if it is raised",
        "Observe and wait for the ultrasound before any treatment",
        "Insert an inferior vena cava filter",
        "Start therapeutic LMWH now and arrange ultrasound as soon as possible",
        "Apply a graduated compression stocking and mobilise",
      ],
      correctAnswer: 3,
      explanation: "With DVT likely (Wells 2 or more) and imaging delayed beyond 4 hours, guidelines advise interim therapeutic anticoagulation if bleeding risk is acceptable, with imaging within 24 hours or as soon as possible. A D-dimer adds nothing in a likely patient after surgery, because it will almost certainly be raised. Waiting untreated risks PE. An IVC filter is only for patients who cannot be anticoagulated. A stocking alone does not treat DVT.",
    },
    {
      id: "q3",
      question: "A 42-year-old man presents to the emergency room with a 2-day history of mild left calf discomfort after a long bus journey. He has no previous VTE, no cancer and no recent surgery. Examination shows slight tenderness without swelling, and a muscle strain seems at least as likely. His two-level Wells score is 1 or less. What is the most appropriate next test?",
      options: [
        "High-sensitivity D-dimer",
        "Proximal compression ultrasound within 4 hours",
        "Ascending contrast venography",
        "CT pulmonary angiography",
        "Thrombophilia screen",
      ],
      correctAnswer: 0,
      explanation: "With DVT unlikely, a high-sensitivity D-dimer is the correct first test; a negative result safely excludes DVT and avoids imaging. Ultrasound is needed only if the D-dimer is positive. Venography is invasive and largely obsolete. CTPA tests for PE, not DVT, and he has no respiratory features. Thrombophilia testing does not diagnose an acute thrombosis and is not indicated at this stage.",
    },
    {
      id: "q4",
      question: "A 49-year-old woman is breathless on the fifth day after abdominal hysterectomy. Pulse is 112/min, BP 128/76 mmHg, SpO2 91% on air, and she has no leg signs. Chest X-ray is clear. Creatinine is normal. Which investigation is most appropriate to confirm the diagnosis?",
      options: [
        "D-dimer",
        "Ventilation–perfusion scan as first choice",
        "12-lead ECG looking for S1Q3T3",
        "Arterial blood gas",
        "CT pulmonary angiography",
      ],
      correctAnswer: 4,
      explanation: "She is haemodynamically stable with a high clinical probability of PE after recent surgery, so she should go directly to CTPA, the standard confirmatory test, with anticoagulation started meanwhile. D-dimer is unhelpful after surgery and in a likely patient. ECG and blood gas support the diagnosis and exclude alternatives, but neither can confirm or exclude PE. V/Q scanning is reserved for contrast contraindication, renal impairment or pregnancy.",
    },
    {
      id: "q5",
      question: "A 71-year-old man collapses on the ward 4 days after a hip hemiarthroplasty. BP is 70/40 mmHg, JVP is raised and SpO2 is 82% on high-flow oxygen. Bedside echocardiography shows a dilated, hypokinetic right ventricle with a D-shaped left ventricle. CT is not immediately available, and the hospital has no cardiothoracic surgery or interventional radiology service. Which is the most appropriate definitive treatment?",
      options: [
        "Therapeutic enoxaparin 1 mg/kg SC and observe",
        "Rapid infusion of 2 litres of crystalloid",
        "Unfractionated heparin bolus followed by systemic thrombolysis with alteplase",
        "Insertion of an IVC filter",
        "Rivaroxaban 15 mg orally twice daily",
      ],
      correctAnswer: 2,
      explanation: "This is high-risk (massive) PE: shock with right ventricular dysfunction on echocardiography is sufficient to justify reperfusion when CT is unavailable. Surgery 4 days ago is listed as an absolute contraindication, but in peri-arrest PE with no embolectomy available it becomes relative, so UFH plus systemic thrombolysis is indicated. LMWH and oral agents are for haemodynamically stable patients. A large fluid bolus overdistends the failing right ventricle and can worsen shock. An IVC filter does nothing for the clot already in the lungs.",
    },
    {
      id: "q6",
      question: "A 38-year-old woman develops a fall in platelet count from 310 to 95 × 10⁹/L on the seventh day of subcutaneous unfractionated heparin after a laparotomy, together with a new right femoral DVT. There is no other cause. What is the most appropriate immediate action?",
      options: [
        "Stop all heparin and start a non-heparin anticoagulant such as argatroban or fondaparinux",
        "Switch from unfractionated heparin to enoxaparin",
        "Transfuse platelets and continue heparin",
        "Stop heparin and start warfarin immediately",
        "Stop heparin and give no anticoagulant until the platelet count recovers",
      ],
      correctAnswer: 0,
      explanation: "A 4Ts score this high indicates probable heparin-induced thrombocytopenia, a prothrombotic condition, so all heparin must stop and a non-heparin anticoagulant be started at treatment dose. LMWH cross-reacts with the antibodies. Platelet transfusion may fuel thrombosis and is reserved for bleeding. Starting warfarin early risks venous limb gangrene because of protein C depletion. Leaving her unanticoagulated with active thrombosis exposes her to new thromboses.",
    },
    {
      id: "q7",
      question: "A 64-year-old man with non-valvular atrial fibrillation (CHA2DS2-VASc 2, no previous stroke) takes warfarin with INR 2.4. He is listed for elective open inguinal hernia repair under general anaesthesia. Which perioperative plan is most appropriate?",
      options: [
        "Continue warfarin and operate at the current INR",
        "Stop warfarin 2 days before and bridge with therapeutic enoxaparin",
        "Stop warfarin 5 days before, check INR the day before surgery, without bridging",
        "Stop warfarin 5 days before and bridge with therapeutic enoxaparin until the morning of surgery",
        "Give IV vitamin K 10 mg the night before surgery",
      ],
      correctAnswer: 2,
      explanation: "Stopping warfarin 5 days before surgery and checking the INR is the standard plan. The BRIDGE trial showed that bridging patients with atrial fibrillation increases major bleeding without preventing stroke, so this moderate-risk patient needs no bridging. Operating at a therapeutic INR is appropriate for minor dental or skin procedures, not open hernia repair. Two days is too short for warfarin to wear off. High-dose IV vitamin K is for urgent reversal and complicates restarting.",
    },
    {
      id: "q8",
      question: "A 29-year-old woman, 32 weeks pregnant, presents with sudden pleuritic chest pain and breathlessness. Pulse is 108/min and SpO2 94%. She has no leg symptoms. Chest X-ray is normal. Which is the most appropriate anticoagulant while further imaging is arranged?",
      options: [
        "Warfarin with a target INR of 2–3",
        "Rivaroxaban 15 mg orally twice daily",
        "Aspirin 150 mg orally daily",
        "Apixaban 10 mg orally twice daily",
        "Therapeutic-dose low molecular weight heparin",
      ],
      correctAnswer: 4,
      explanation: "LMWH is the anticoagulant of choice in pregnancy because it does not cross the placenta and is effective and predictable. It should be started without waiting for imaging when suspicion is high. Warfarin crosses the placenta and causes embryopathy and fetal bleeding. DOACs such as rivaroxaban and apixaban are contraindicated in pregnancy because of inadequate safety data. Aspirin is not treatment for suspected PE.",
    },
    {
      id: "q9",
      question: "A 55-year-old man had an epidural catheter placed for a laparotomy. He received enoxaparin 40 mg SC at 20:00. The anaesthetist plans to remove the epidural catheter the next day. What is the earliest appropriate time for catheter removal?",
      options: [
        "02:00 the next morning",
        "08:00 the next morning",
        "Any time, because prophylactic doses do not matter",
        "Only after 48 hours without enoxaparin",
        "After giving protamine to reverse the enoxaparin",
      ],
      correctAnswer: 1,
      explanation: "After a prophylactic LMWH dose, at least 12 hours should elapse before neuraxial needle insertion or catheter removal, so 08:00 is the earliest safe time; the next dose should be at least 4 hours after removal. Removal at 02:00 is only 6 hours after the dose. Prophylactic doses do still raise the risk of spinal haematoma. A 48-hour wait is unnecessary and leaves him unprotected. Protamine is not used routinely for this purpose.",
    },
    {
      id: "q10",
      question: "A 46-year-old woman with a large PE diagnosed on CTPA after cholecystectomy has BP 124/78 mmHg, pulse 104/min, sPESI 1, right ventricle to left ventricle ratio 1.2 on CT and a raised troponin. What is the most appropriate management?",
      options: [
        "Immediate systemic thrombolysis with alteplase 100 mg",
        "Outpatient treatment with apixaban",
        "Surgical pulmonary embolectomy",
        "Anticoagulation with close monitoring, with rescue thrombolysis if she deteriorates",
        "IVC filter and no anticoagulation",
      ],
      correctAnswer: 3,
      explanation: "She is normotensive with right ventricular dysfunction and raised troponin, which is intermediate–high-risk PE. The standard is parenteral anticoagulation with monitoring and rescue reperfusion if she decompensates. PEITHO showed routine thrombolysis in this group reduced decompensation but increased major and intracranial bleeding without a clear survival benefit. Outpatient care is for low-risk PE. Embolectomy is for high-risk PE when thrombolysis fails or is contraindicated. A filter is only for patients who cannot be anticoagulated.",
    },
    {
      id: "q11",
      question: "A 34-year-old man developed a proximal DVT 2 weeks after open reduction and internal fixation of a tibial fracture. He has no other risk factors. He is now on rivaroxaban. How long should anticoagulation continue?",
      options: [
        "6 weeks",
        "Indefinitely",
        "3 months",
        "6 months, then review the need annually",
        "Until the fracture has united radiologically",
      ],
      correctAnswer: 2,
      explanation: "This DVT was provoked by a major transient risk factor (surgery and fracture immobilisation), which carries a low recurrence risk once 3 months of treatment are complete; guidelines therefore recommend 3 months. Six weeks has a higher recurrence rate in trials. Indefinite or extended therapy is for unprovoked or recurrent VTE with low bleeding risk. Six months or longer is typical for cancer-associated VTE. Fracture union is not a validated stopping rule.",
    },
    {
      id: "q12",
      question: "A 72-year-old man on apixaban for a recent PE presents with a large upper gastrointestinal bleed. He is hypotensive despite initial resuscitation. Andexanet alfa is not available. Which is the most appropriate agent to help reverse the anticoagulant?",
      options: [
        "Four-factor prothrombin complex concentrate",
        "Protamine sulphate",
        "Vitamin K 10 mg IV alone",
        "Idarucizumab",
        "Desmopressin",
      ],
      correctAnswer: 0,
      explanation: "For life-threatening bleeding on a factor Xa inhibitor such as apixaban, andexanet alfa is the specific reversal agent; where it is unavailable, four-factor prothrombin complex concentrate is recommended, together with general resuscitation and endoscopic control. Protamine reverses heparin. Vitamin K reverses warfarin and has no effect on apixaban. Idarucizumab is specific to dabigatran. Desmopressin is used mainly for uraemic or antiplatelet-related platelet dysfunction and von Willebrand disease.",
    },
    {
      id: "q13",
      question: "A 61-year-old woman with creatinine clearance of 22 mL/min is admitted for an above-knee amputation for diabetic foot sepsis. She needs pharmacological thromboprophylaxis. Which regimen is most appropriate?",
      options: [
        "Enoxaparin 40 mg SC twice daily",
        "Fondaparinux 2.5 mg SC daily",
        "Rivaroxaban 10 mg orally daily",
        "Dabigatran 220 mg orally daily",
        "Unfractionated heparin 5,000 units SC every 8–12 hours",
      ],
      correctAnswer: 4,
      explanation: "Unfractionated heparin is cleared largely by non-renal mechanisms and is the preferred prophylactic agent in severe renal impairment. Enoxaparin accumulates when clearance is under 30 mL/min, so the dose should be reduced to 20 mg daily, never increased. Fondaparinux accumulates, and at this clearance the 2.5 mg dose is too high. Rivaroxaban and dabigatran are licensed for arthroplasty prophylaxis and are renally cleared, dabigatran heavily so, making them unsuitable here.",
    },
    {
      id: "q14",
      question: "A 50-year-old man is 2 days after a craniotomy for meningioma. On day 2 he develops an acute proximal femoral DVT confirmed on ultrasound. The neurosurgeons say anticoagulation is absolutely contraindicated for at least a week. What is the most appropriate management?",
      options: [
        "Therapeutic enoxaparin with close neurological observation",
        "Insertion of a retrievable IVC filter, removed once anticoagulation can start",
        "Catheter-directed thrombolysis",
        "Aspirin 300 mg daily",
        "Graduated compression stocking on the affected leg only",
      ],
      correctAnswer: 1,
      explanation: "The accepted indication for an IVC filter is acute proximal DVT or PE when anticoagulation is contraindicated, as after recent neurosurgery. A retrievable filter should be used and removed once anticoagulation is possible. Therapeutic enoxaparin and thrombolysis both defy the absolute contraindication and risk intracranial haemorrhage, thrombolysis especially. Aspirin does not adequately treat proximal DVT. A stocking provides no protection against embolism from a proximal thrombus.",
    },
    {
      id: "q15",
      question: "A 66-year-old man on day 3 after anterior resection has a pulse of 118/min, temperature 37.9°C, SpO2 93% on air and new abdominal tenderness. Which statement best guides your initial approach?",
      options: [
        "Tachycardia on day 3 is due to pain and needs only analgesia",
        "A normal D-dimer is expected and will exclude PE",
        "PE can be excluded because he is receiving enoxaparin prophylaxis",
        "Both anastomotic leak and PE should be considered and investigated",
        "A normal chest X-ray excludes a pulmonary cause",
      ],
      correctAnswer: 3,
      explanation: "Postoperative tachycardia, fever and hypoxia after bowel surgery may be due to anastomotic leak, PE or both, and neither should be dismissed; abdominal tenderness raises concern for leak while hypoxia needs PE considered. Attributing tachycardia to pain is a classic error. D-dimer is almost always raised after surgery and cannot exclude PE here. Prophylaxis reduces but does not abolish VTE. A normal chest film is common in PE.",
    },
    {
      id: "q16",
      question: "Which mechanism best explains death from massive pulmonary embolism?",
      options: [
        "Left ventricular systolic failure due to coronary embolism",
        "Acute right ventricular failure with septal shift reducing left ventricular filling",
        "Hypoxic respiratory arrest from loss of alveolar ventilation",
        "Pulmonary infarction causing massive haemoptysis",
        "Anaphylactic vasodilatation triggered by thrombus products",
      ],
      correctAnswer: 1,
      explanation: "Sudden obstruction of the pulmonary bed raises pulmonary vascular resistance; the right ventricle dilates, becomes ischaemic and pushes the septum leftward, reducing left ventricular filling and cardiac output. This right ventricular failure spiral is the cause of death. Coronary embolism is not part of venous PE. Hypoxaemia occurs from ventilation–perfusion mismatch, but ventilation itself is preserved. Infarction and haemoptysis occur with small peripheral emboli. Anaphylaxis is not the mechanism.",
    },
    {
      id: "q17",
      question: "A 74-year-old woman with atrial fibrillation not on anticoagulation presents with a 3-hour history of a cold, pale, pulseless right leg with reduced sensation in the foot and weak toe dorsiflexion. The left leg pulses are normal and she has no claudication history. What is the most appropriate management?",
      options: [
        "Start warfarin and review in the vascular clinic",
        "Elevate the leg and give analgesia only",
        "Immediate below-knee amputation",
        "Compression duplex scan of the deep veins",
        "IV heparin and urgent femoral embolectomy",
      ],
      correctAnswer: 4,
      explanation: "Sudden limb ischaemia in atrial fibrillation with normal contralateral pulses and no claudication suggests embolism. Sensory loss and weakness mean a threatened limb that needs revascularisation within hours: IV heparin to limit propagation, then urgent Fogarty embolectomy. Warfarin and clinic review are far too slow. Elevation reduces arterial inflow and worsens ischaemia. Amputation is for an irreversibly ischaemic limb, which this is not. A venous duplex scan assesses the wrong system.",
    },
    {
      id: "q18",
      question: "A 25-year-old man who sustained a closed femoral shaft fracture in a road traffic crash 36 hours ago, awaiting fixation on skin traction, becomes confused and breathless. SpO2 is 86% and there are petechiae in the axillae and conjunctivae. What is the most likely diagnosis?",
      options: [
        "Fat embolism syndrome",
        "Massive pulmonary thromboembolism",
        "Hospital-acquired pneumonia",
        "Venous air embolism",
        "Haemorrhagic shock",
      ],
      correctAnswer: 0,
      explanation: "The triad of hypoxaemia, neurological dysfunction and petechial rash 24–72 hours after a long bone fracture is fat embolism syndrome. Early fracture stabilisation reduces the risk, and treatment is supportive. PE causes hypoxia and may cause confusion, but not a petechial rash in this distribution. Pneumonia would have fever and consolidation, and this timing is early. Air embolism needs an entry route such as a central line. Haemorrhagic shock causes hypotension and pallor rather than petechiae.",
    },
    {
      id: "q19",
      question: "A 59-year-old woman with metastatic pancreatic cancer develops a proximal DVT. Her renal and liver function are normal and she has no gastrointestinal tumour invasion. Which statement about her treatment is most accurate?",
      options: [
        "Warfarin is the preferred agent for cancer-associated VTE",
        "She should be anticoagulated for exactly 3 months",
        "LMWH or a suitable DOAC should continue for at least 6 months and while cancer is active",
        "An IVC filter is preferred to anticoagulation in metastatic cancer",
        "Prophylactic-dose enoxaparin is adequate treatment",
      ],
      correctAnswer: 2,
      explanation: "Cancer-associated VTE carries a high recurrence risk and is treated with LMWH or a suitable DOAC (edoxaban, rivaroxaban, apixaban) for at least 6 months and while the cancer remains active. Warfarin is less effective in cancer and difficult to control alongside chemotherapy. Three months is the duration for provoked VTE with a transient risk factor. Filters are only for those who cannot be anticoagulated. Prophylactic doses do not treat established thrombosis.",
    },
    {
      id: "q20",
      question: "A 48-year-old man with a mechanical mitral valve on warfarin (INR 3.1) is scheduled for elective laparoscopic cholecystectomy. Which plan is most appropriate?",
      options: [
        "Stop warfarin 5 days before and give no bridging",
        "Continue warfarin and operate at INR 3.1",
        "Switch warfarin to apixaban 1 week before surgery",
        "Stop warfarin 5 days before and bridge with therapeutic LMWH, last dose 24 hours before surgery",
        "Stop warfarin 1 day before and give fresh frozen plasma in theatre",
      ],
      correctAnswer: 3,
      explanation: "A mechanical mitral valve carries a high thromboembolic risk, so warfarin interruption should be covered by bridging with therapeutic LMWH, giving the last dose 24 hours before surgery and restarting once haemostasis allows. No bridging is reasonable for most atrial fibrillation patients but not mechanical mitral valves. Operating at INR 3.1 risks major bleeding. DOACs are contraindicated with mechanical valves. Last-minute FFP reversal is for emergencies, not elective planning.",
    },
    {
      id: "q21",
      question: "A 31-year-old woman is listed for elective abdominoplasty under general anaesthesia expected to last 4 hours. She takes a combined oral contraceptive pill and has a BMI of 34 kg/m². Which pre-operative measure most effectively reduces her modifiable VTE risk?",
      options: [
        "Starting aspirin 75 mg daily a week before surgery",
        "Checking a D-dimer before surgery",
        "Performing a thrombophilia screen",
        "Inserting a prophylactic IVC filter",
        "Stopping the combined pill about 4 weeks before surgery with alternative contraception",
      ],
      correctAnswer: 4,
      explanation: "Oestrogen-containing contraceptives are a modifiable VTE risk factor, and stopping them about 4 weeks before major elective surgery, with alternative contraception advised, reduces risk; she will still need postoperative LMWH and mechanical prophylaxis. Aspirin is not adequate prophylaxis in this setting. D-dimer before surgery predicts nothing useful. Routine thrombophilia screening is not recommended without a personal or strong family history. Prophylactic filters are not indicated in elective surgery.",
    },
    {
      id: "q22",
      question: "A 40-year-old man on an unfractionated heparin infusion for PE is bleeding from his laparotomy wound and needs urgent re-exploration. He has received 1,500 units per hour for the last 4 hours. Which dose of protamine is most appropriate?",
      options: [
        "5 mg",
        "100 mg",
        "About 30–40 mg, given slowly IV",
        "1 mg/kg",
        "Protamine is ineffective against unfractionated heparin",
      ],
      correctAnswer: 2,
      explanation: "Protamine neutralises about 100 units of unfractionated heparin per 1 mg. Because heparin has a short half-life, only the heparin given in the last 2–3 hours is counted, here about 3,000–4,500 units, so roughly 30–40 mg given slowly IV, never exceeding 50 mg at once. Five milligrams is too little. One hundred milligrams exceeds the maximum single dose and protamine itself is anticoagulant in excess. Weight-based dosing is not used. Protamine is most effective against UFH.",
    },
    {
      id: "q23",
      question: "A 36-year-old woman had a caesarean section for obstructed labour 2 days ago. She is para 4 with a BMI of 31 kg/m², and had a postpartum haemorrhage of 1.5 litres treated with transfusion. Bleeding is now controlled. What is the most appropriate thromboprophylaxis?",
      options: [
        "LMWH at weight-based prophylactic dose for 6 weeks postpartum",
        "Early mobilisation alone because she is young",
        "LMWH for 3 days then stop",
        "Warfarin for 6 weeks, avoiding breastfeeding",
        "Aspirin 75 mg daily until her 6-week check",
      ],
      correctAnswer: 0,
      explanation: "Emergency caesarean section in labour, high parity, obesity and postpartum haemorrhage with transfusion place her at high postpartum VTE risk, for which RCOG guidance recommends LMWH for 6 weeks once bleeding is controlled. Mobilisation alone is inadequate. Three days is too short, as the puerperal risk persists for weeks. Warfarin can be used and is compatible with breastfeeding, so avoiding breastfeeding is wrong, and LMWH is simpler. Aspirin is not adequate VTE prophylaxis here.",
    },
    {
      id: "q24",
      question: "A 52-year-old man had proximal DVT 2 years ago after a femur fracture and was treated for 3 months. He now has persistent leg heaviness, swelling at the end of the day, brown pigmentation and a shallow ulcer over the medial malleolus. What is the most likely diagnosis?",
      options: [
        "Recurrent acute DVT",
        "Lymphoedema",
        "Arterial ulceration from peripheral arterial disease",
        "Post-thrombotic syndrome",
        "Chronic thromboembolic pulmonary hypertension",
      ],
      correctAnswer: 3,
      explanation: "Chronic heaviness, swelling, hyperpigmentation and a gaiter-area ulcer after previous proximal DVT are classic post-thrombotic syndrome, caused by valve destruction and venous hypertension. Recurrent acute DVT presents with acute pain and swelling and should be excluded by ultrasound, but the chronic picture fits PTS. Lymphoedema is non-pitting, involves the foot and does not pigment. Arterial ulcers are painful, punched out and distal. CTEPH causes breathlessness, not leg ulcers.",
    },
    {
      id: "q25",
      question: "In a district hospital without CT, a 45-year-old woman 6 days after a mastectomy develops sudden breathlessness, pulse 120/min and SpO2 88%, with BP 118/70 mmHg. Bedside compression ultrasound shows a non-compressible left popliteal vein. What is the most appropriate next step?",
      options: [
        "Refer to a centre with CT before starting any treatment",
        "Start therapeutic anticoagulation for presumed PE",
        "Give alteplase 100 mg over 2 hours",
        "Insert an IVC filter",
        "Request a D-dimer to confirm the diagnosis",
      ],
      correctAnswer: 1,
      explanation: "In a patient with suspected PE, finding a proximal DVT on compression ultrasound confirms VTE and justifies treatment without CTPA, because management is the same anticoagulation. She is normotensive, so she does not meet the criteria for thrombolysis, which carries extra bleeding risk after recent surgery. Delaying treatment for transfer is dangerous. A filter is for patients who cannot be anticoagulated. D-dimer adds nothing after surgery and when diagnosis is already established.",
    },
  ],
};

export default article;
