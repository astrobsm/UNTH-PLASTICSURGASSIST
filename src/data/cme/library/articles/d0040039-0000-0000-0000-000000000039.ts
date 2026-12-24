import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Acute Limb Ischaemia: Recognition, Classification and Emergency Revascularisation`,

  overview: `Acute limb ischaemia (ALI) is one of the true emergencies of surgery. A limb that was warm and pink this morning may be cold, white and paralysed by the evening, and the decisions taken in the first few hours determine whether the patient walks out of hospital on two legs, on one, or does not leave at all. Muscle and nerve tolerate complete ischaemia for only a few hours; after that the damage becomes irreversible and revascularisation itself becomes dangerous, because restoring blood flow to dead muscle releases potassium, myoglobin and acid into the circulation.

The condition sits at the meeting point of several specialties. The embolus usually comes from the heart, so the cardiologist matters. The thrombosis usually sits on atherosclerotic disease, so the vascular surgeon and interventional radiologist matter. The reperfusion injury damages the kidney and the heart, so the physician and the intensivist matter. The limb may need a fasciotomy, a skin graft or an amputation, so the plastic and orthopaedic surgeons matter. In a Nigerian teaching hospital the first doctor to see the patient is usually a house officer or junior resident in the emergency room, and the single most important contribution that doctor can make is to recognise the problem, start heparin, and call for help early.

This lecture is written for final-year students on the advanced surgery posting and for senior residents preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It covers the definition and epidemiology of ALI, the applied anatomy of the limb arteries, the pathophysiology of ischaemia and reperfusion, the causes and how to tell embolism from thrombosis, the clinical assessment and the Rutherford (Society for Vascular Surgery) classification, investigation, the initial resuscitation and anticoagulation, surgical and endovascular revascularisation, compartment syndrome and fasciotomy, the metabolic consequences of reperfusion, amputation and outcomes, special groups, and the realities of practice where duplex scanners, CT angiography and catheter laboratories are not always available. Throughout, the emphasis is on the bedside judgement that the examinations test and the patients need: is this limb viable, threatened or dead, and what must be done, by whom, and how fast?`,

  learningObjectives: [
    `Define acute limb ischaemia and distinguish it from chronic limb-threatening ischaemia and acute-on-chronic ischaemia.`,
    `Describe the pathophysiology of skeletal muscle and nerve ischaemia, reperfusion injury and the myonephropathic metabolic syndrome.`,
    `List the causes of acute limb ischaemia and differentiate arterial embolism from thrombosis in situ on history, examination and imaging.`,
    `Assess limb viability at the bedside using sensation, motor function and hand-held Doppler, and assign the Rutherford (SVS) category.`,
    `Plan the initial management, including resuscitation, analgesia and weight-based unfractionated heparin, and choose the investigation appropriate to each category.`,
    `Compare surgical embolectomy, thrombectomy and bypass with catheter-directed thrombolysis and percutaneous mechanical thrombectomy, and state the contraindications to thrombolysis.`,
    `Recognise and treat compartment syndrome, perform the principles of a four-compartment two-incision fasciotomy, and manage hyperkalaemia, acidosis and myoglobinuria after reperfusion.`,
    `Identify when primary amputation or palliation is the right decision, and plan secondary prevention after revascularisation.`,
    `Adapt the management of acute limb ischaemia to a resource-limited setting with limited imaging and endovascular access.`,
  ],

  sections: [
    {
      title: `Definitions, Epidemiology and Risk Factors`,
      content: `Acute limb ischaemia is a sudden decrease in limb perfusion that threatens the viability of the limb. By convention, and in both the European Society for Vascular Surgery (ESVS) 2020 guideline and the American guidelines, the term is used when the symptoms have been present for **less than 14 days**. Ischaemia that has developed over a longer period is described as chronic, and when it causes rest pain, ulceration or gangrene it is called chronic limb-threatening ischaemia (CLTI), previously critical limb ischaemia.`,
      subsections: [
        {
          title: `Acute, acute-on-chronic and chronic ischaemia`,
          content: `Three clinical pictures must be separated because they behave differently and are treated differently.

| Feature | Acute limb ischaemia | Acute-on-chronic ischaemia | Chronic limb-threatening ischaemia |
|---|---|---|---|
| Duration | Under 14 days, often hours | Sudden worsening of long-standing disease | Weeks to months |
| Usual cause | Embolism or thrombosis of a normal artery | Thrombosis on a pre-existing stenosis | Progressive atherosclerosis |
| Collaterals | Absent or poor | Well developed | Well developed |
| Severity at onset | Often profound | Usually less profound | Rest pain, ulcer or gangrene |
| Opposite limb | Usually normal pulses | Often reduced pulses | Often reduced pulses |
| Typical first treatment | Urgent revascularisation | Imaging then planned revascularisation | Elective work-up and revascularisation |

The distinction matters most at the bedside. A sudden occlusion of a previously normal artery, as with an embolus from the heart, produces severe ischaemia because no collateral circulation has developed. A thrombosis on top of a long-standing stenosis usually produces less severe ischaemia, because the limb has already built collateral channels around the narrowed segment, and there is more time for imaging and planning.`,
        },
        {
          title: `Why time is the critical variable`,
          content: `The traditional teaching of a "six-hour window" reflects the observation that skeletal muscle subjected to complete warm ischaemia begins to undergo irreversible necrosis after roughly four to six hours. This is a useful rule of thumb, not a hard boundary. A patient with good collaterals may tolerate partial ischaemia for days, while a patient with a saddle embolus of the aortic bifurcation may lose both legs in a few hours. The clinical findings, especially loss of sensation and loss of movement, are a better guide to the urgency than the clock alone, and every hour of delay increases the risk of amputation and death.

Acute limb ischaemia is therefore a diagnosis made clinically, at the bedside, and acted upon immediately. The purpose of the classification and the investigations discussed later is to decide **how** to revascularise and **how fast**, not whether the problem exists.`,
        },
        {
          title: `Scope of this lecture`,
          content: `The lecture concentrates on the lower limb, which accounts for the great majority of cases, but the upper limb is covered in the section on special situations. Acute ischaemia caused by vascular trauma, including penetrating injuries, gunshot wounds and supracondylar fractures, shares the same physiology and the same urgency; its specific operative management (shunting, repair of arteries and veins, fracture fixation) is covered in the library article on vascular trauma and is referred to here only where it changes the principles. Acute mesenteric ischaemia and acute aortic syndromes are separate topics.`,
        },
        {
          title: `Incidence and outcome`,
          content: `Acute limb ischaemia is uncommon in any one surgeon's practice but common enough that every emergency department sees it regularly. Population studies from Europe report an incidence in the region of 1.5 cases per 10,000 people per year, and the incidence rises steeply with age. Despite advances in surgical and endovascular treatment, the condition still carries a substantial risk of amputation and death: in contemporary series roughly one patient in seven to ten loses the limb within a month, and a broadly similar proportion die within the same period, largely because the patients are elderly and have serious cardiac disease. Reported figures vary widely with case mix, so these should be quoted as approximate ranges rather than exact rates.`,
        },
        {
          title: `The changing balance of embolism and thrombosis`,
          content: `In the mid-twentieth century most cases of ALI in high-income countries were embolic, and the commonest source was the left atrium in patients with rheumatic mitral stenosis and atrial fibrillation. As rheumatic heart disease declined and atherosclerosis and arterial reconstructions became more common, thrombosis in situ, including thrombosis of bypass grafts and stents, overtook embolism in many Western series. Older textbooks quote embolism as the majority cause; modern European and North American series often report the reverse. Both statements are correct for their era and population, and an examiner will accept either if the candidate explains the shift.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Published data from Nigeria and West Africa consist mainly of small single-centre series, and reliable population incidence figures are not available. Several features of local practice are nevertheless well recognised and are consistent with the clinical experience of teaching hospitals such as UNTH:

- **Rheumatic heart disease remains prevalent** in sub-Saharan Africa, so embolism from the left atrium in younger patients with mitral valve disease and atrial fibrillation is seen far more often than in high-income countries.
- **Peripartum cardiomyopathy**, which is relatively common in parts of Nigeria, can cause left ventricular thrombus and embolism in young women.
- **Trauma** from road traffic crashes, gunshot wounds and machete injuries is a major cause of acute ischaemia in young men.
- **Late presentation** is common. Patients may first attend a patent medicine store, a traditional bone setter or a peripheral clinic, and arrive days after the onset with a limb that is already beyond salvage.
- **Iatrogenic causes**, including injection injuries to the brachial or femoral artery and tight casts or traditional splints, still produce ischaemia.
- **Sickle cell disease and HIV infection** are recognised associations with arterial thrombosis in the region, although the evidence is drawn largely from case reports and small series.

These features shape practice. Late presenters more often need amputation, the young rheumatic embolic patient may do well with a simple embolectomy, and trauma demands a different operative approach.`,
        },
        {
          title: `Risk factors`,
          content: `The risk factors follow directly from the causes:

- Atrial fibrillation, especially when not anticoagulated.
- Recent myocardial infarction with left ventricular thrombus, dilated cardiomyopathy and left ventricular aneurysm.
- Rheumatic and prosthetic valve disease, and infective endocarditis.
- Established peripheral arterial disease, previous bypass grafts and stents.
- Smoking, diabetes mellitus, hypertension, dyslipidaemia and chronic kidney disease.
- Popliteal artery aneurysm.
- Hypercoagulable states, including malignancy, antiphospholipid syndrome, heparin-induced thrombocytopenia, myeloproliferative disorders, pregnancy and the puerperium, dehydration and severe infection, including COVID-19.
- Arterial catheterisation and other endovascular procedures.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Limb Arteries`,
      content: `Knowledge of the arterial anatomy tells the clinician where an embolus is likely to lodge, what pulses will be lost, where to make an incision and which collaterals may keep the limb alive.`,
      subsections: [
        {
          title: `The lower limb arterial tree`,
          content: `The abdominal aorta divides at the level of the fourth lumbar vertebra into the common iliac arteries. Each common iliac artery divides into the internal iliac, which supplies the pelvis and buttock, and the external iliac, which becomes the common femoral artery as it passes beneath the inguinal ligament at the mid-inguinal point. The common femoral artery divides about 4 cm below the ligament into the superficial femoral artery, which runs through the adductor (subsartorial) canal to become the popliteal artery at the adductor hiatus, and the profunda femoris artery, which supplies the thigh muscles.

The popliteal artery runs deep in the popliteal fossa and divides below the knee into the anterior tibial artery and the tibioperoneal trunk, which in turn divides into the posterior tibial and peroneal arteries. The anterior tibial continues as the dorsalis pedis artery on the foot; the posterior tibial passes behind the medial malleolus to supply the plantar arch.`,
        },
        {
          title: `Where emboli lodge`,
          content: `Emboli lodge where the artery narrows abruptly, which is usually at a bifurcation. The commonest sites, in approximate order of frequency, are:

| Site | Typical clinical picture | Pulses lost |
|---|---|---|
| Common femoral bifurcation | Commonest site; cold limb from mid-thigh or knee | Femoral pulse may be present or bounding above the clot; popliteal and foot pulses absent |
| Popliteal trifurcation | Cold foot and calf | Femoral present; popliteal often palpable above clot; foot pulses absent |
| Aortic bifurcation (saddle embolus) | Both legs cold and mottled, sometimes paraplegia | Both femoral pulses absent |
| Common or external iliac | Whole limb cold | Femoral absent on one side |
| Brachial bifurcation | Cold hand and forearm | Radial and ulnar absent |

An embolus at the common femoral bifurcation blocks both the superficial femoral and profunda femoris arteries, cutting off the main collateral supply to the thigh, which is why it causes such severe ischaemia.`,
        },
        {
          title: `Collateral pathways`,
          content: `Collateral channels determine how well a limb tolerates occlusion. The profunda femoris and its perforating branches connect with the genicular arteries around the knee and are the principal collateral route when the superficial femoral artery is occluded. The genicular network keeps the leg alive when the popliteal artery is blocked, provided the occlusion does not extend into the tibial vessels. In the upper limb the rich collaterals around the scapula and the elbow explain why brachial embolism rarely causes limb loss.

Collaterals take weeks to months to develop. A patient with long-standing superficial femoral artery disease has well-developed collaterals and may tolerate thrombosis of that segment with only a worsening of claudication; a patient with a normal artery suddenly occluded by an embolus has none.`,
        },
        {
          title: `The fascial compartments of the leg`,
          content: `The leg below the knee contains four fascial compartments bound by unyielding deep fascia, bone and interosseous membrane. Each contains muscles, nerves and vessels that are threatened when the pressure rises after reperfusion.

| Compartment | Main contents | Nerve | Sign of compromise |
|---|---|---|---|
| Anterior | Tibialis anterior, extensor hallucis longus, extensor digitorum longus | Deep peroneal | Numbness of first web space, weak dorsiflexion |
| Lateral | Peroneus longus and brevis | Superficial peroneal | Numbness of dorsum of foot, weak eversion |
| Superficial posterior | Gastrocnemius, soleus | Sural | Numbness of lateral foot |
| Deep posterior | Tibialis posterior, flexor digitorum longus, flexor hallucis longus | Tibial | Numbness of sole, weak toe flexion |

The anterior compartment is the most frequently affected and the most commonly missed, and loss of sensation in the first web space is one of the earliest objective signs.`,
        },
      ],
    },
    {
      title: `Pathophysiology of Ischaemia and Reperfusion`,
      content: `Tissue survival depends on the balance between oxygen supply and demand. When an artery occludes suddenly, the tissues distal to the block depend entirely on whatever collateral flow exists. Different tissues tolerate ischaemia for different lengths of time, and the damage continues, and may worsen, after the circulation is restored.`,
      subsections: [
        {
          title: `Tissue tolerance to ischaemia`,
          content: `Peripheral nerve is the most sensitive tissue in the limb, which is why numbness and paraesthesia appear early and why sensory loss is such an important sign. Skeletal muscle is next: after about four to six hours of complete warm ischaemia, irreversible muscle necrosis begins. Skin and subcutaneous tissue are relatively resistant and may look surprisingly healthy over dead muscle, which is a trap for the unwary. Bone tolerates ischaemia longest.

| Tissue | Approximate tolerance of complete warm ischaemia |
|---|---|
| Peripheral nerve | Functional loss within minutes to an hour; irreversible damage after several hours |
| Skeletal muscle | Irreversible changes begin at about 4–6 hours |
| Skin | Up to 8–12 hours or more |
| Bone | Longest tolerance |

These figures are approximate and are strongly modified by the degree of collateral flow and by temperature.`,
        },
        {
          title: `Cellular events during ischaemia`,
          content: `Within minutes of losing oxygen, cells switch to anaerobic glycolysis, producing lactate and a falling intracellular pH. Adenosine triphosphate (ATP) is depleted, the sodium-potassium pump fails, and sodium and water enter the cell, which swells. Calcium accumulates in the cytoplasm and activates phospholipases and proteases that damage the cell membrane. ATP is broken down to adenosine, inosine and hypoxanthine, and the enzyme xanthine dehydrogenase is converted to xanthine oxidase. This sets the stage for the burst of free radical production that follows reperfusion.

In the blood, stasis below the occlusion leads to propagation of thrombus distally into the small arteries and arterioles and, if prolonged, into the veins. Distal propagated thrombus is one reason why revascularisation becomes progressively less successful with time, and why thrombectomy catheters must be passed down to the tibial vessels.`,
        },
        {
          title: `Reperfusion injury`,
          content: `When blood flow is restored, oxygen meets accumulated hypoxanthine and xanthine oxidase and generates superoxide and other reactive oxygen species. These damage cell membranes and the endothelium. Activated neutrophils adhere to the injured endothelium and release further oxidants and proteases. The capillaries become leaky, and fluid pours into the interstitium of the muscle compartments. Some capillaries remain blocked by swollen endothelium, platelets and neutrophils despite a patent artery; this is the **no-reflow phenomenon**.

The local results are muscle swelling, raised compartment pressure and further ischaemia. The systemic results come from washout of the products of ischaemic muscle.`,
        },
        {
          title: `The myonephropathic metabolic syndrome`,
          content: `When a large mass of ischaemic muscle is reperfused, the venous effluent carries potassium, hydrogen ions, lactate, myoglobin, creatine kinase, inflammatory mediators and microthrombi into the systemic circulation. This combination is called the myonephropathic metabolic syndrome (sometimes the revascularisation syndrome). Its components are:

- **Hyperkalaemia**, which can cause cardiac arrhythmias and cardiac arrest on the operating table, often within minutes of releasing the clamps.
- **Metabolic acidosis**, which depresses myocardial contractility and worsens hyperkalaemia.
- **Myoglobinuria** leading to acute kidney injury, by direct tubular toxicity, tubular cast formation in acid urine, and renal vasoconstriction.
- **Systemic inflammatory response**, with acute lung injury and multi-organ dysfunction.
- **Myocardial depression** from acidosis, potassium and circulating mediators.

The severity is proportional to the mass of muscle and the duration of ischaemia. It is the main reason why revascularising a Rutherford class III limb is dangerous, and why patients die after an apparently successful embolectomy.`,
        },
        {
          title: `Compartment syndrome after reperfusion`,
          content: `Reperfusion oedema inside a closed fascial compartment raises the tissue pressure. When the compartment pressure approaches the capillary perfusion pressure, flow through the capillaries stops even though the large arteries are open and the foot pulses may be palpable. Muscle and nerve then die from a second ischaemic insult. A vicious cycle follows: ischaemia causes swelling, swelling raises pressure, and pressure causes more ischaemia. The only effective treatment is surgical decompression by fasciotomy.`,
        },
      ],
    },
    {
      title: `Causes of Acute Limb Ischaemia`,
      content: `The causes can be grouped into embolism, thrombosis in situ, trauma and a miscellaneous group. Working out the likely cause matters because it changes the best revascularisation strategy: an embolus in a healthy artery is usually removed easily with a balloon catheter, whereas thrombosis on diseased artery usually needs imaging and a bypass or endovascular treatment of the underlying lesion.`,
      subsections: [
        {
          title: `Arterial embolism`,
          content: `About four out of five arterial emboli come from the heart. The sources are:

- **Atrial fibrillation**, the commonest single cause, with thrombus forming in the left atrial appendage.
- **Myocardial infarction**, especially anterior infarction, with mural thrombus in the left ventricle, usually in the first weeks after the infarct.
- **Rheumatic mitral valve disease**, particularly mitral stenosis with atrial fibrillation, which remains important in Africa.
- **Dilated and peripartum cardiomyopathy** with ventricular thrombus.
- **Prosthetic heart valves**, particularly mechanical valves with inadequate anticoagulation.
- **Infective endocarditis**, producing septic emboli that may cause mycotic aneurysms.
- **Atrial myxoma**, rare, in which tumour fragments embolise; histology of the embolus makes the diagnosis.

Non-cardiac sources include thrombus from an aortic or popliteal aneurysm, atheromatous plaque from the aorta, and paradoxical embolism from a venous thrombosis through a patent foramen ovale. Atheroembolism (cholesterol crystal embolism) produces a distinct syndrome of "blue toes" with palpable foot pulses and is not usually treated by embolectomy.`,
        },
        {
          title: `Thrombosis in situ`,
          content: `Thrombosis occurs where blood flow is slow or the vessel wall is abnormal:

- **Atherosclerotic stenosis**, most often in the superficial femoral artery at the adductor canal, in a patient with a history of claudication.
- **Bypass graft or stent thrombosis**, now one of the commonest causes in high-income countries.
- **Popliteal artery aneurysm** thrombosis, a classic cause of severe ALI because the thrombus often extends into and blocks the tibial outflow.
- **Hypercoagulable states**, including malignancy, antiphospholipid syndrome, heparin-induced thrombocytopenia, polycythaemia and essential thrombocythaemia, and severe infection.
- **Low-flow states**, including heart failure, dehydration and shock, especially with inotropes or vasopressors.
- **Arterial dissection**, entrapment syndromes and cystic adventitial disease, uncommon but important in young patients without risk factors.`,
        },
        {
          title: `Trauma and iatrogenic injury`,
          content: `Arterial injury may be penetrating (gunshot, stab or machete wounds, broken glass), blunt (knee dislocation with popliteal artery intimal tear, supracondylar fracture of the humerus in children) or iatrogenic. Iatrogenic causes include femoral or brachial arterial puncture for angiography or cardiac catheterisation, arterial cannulation in intensive care, intra-arterial injection of drugs (accidentally in the clinic, or deliberately in people who inject drugs), and compression by tight casts and traditional splints. Pharmacological causes include ergotamine and high-dose vasopressor infusions.`,
        },
        {
          title: `Distinguishing embolism from thrombosis`,
          content: `The distinction is made on history, examination of both limbs and, where available, imaging. No single feature is reliable, but together they usually point clearly one way.

| Feature | Embolism | Thrombosis in situ |
|---|---|---|
| Onset | Sudden, patient may recall the exact moment | Less abrupt, may be over hours |
| Severity | Often severe (no collaterals) | Often less severe (collaterals present) |
| Embolic source | Atrial fibrillation, recent MI, valve disease | Usually none identified |
| Previous claudication | Absent | Often present |
| Opposite limb | Normal pulses | Reduced or absent pulses |
| Risk factors for atherosclerosis | May be absent | Usually present |
| Angiography | Sharp cut-off (meniscus sign), few collaterals, otherwise normal vessels | Tapered occlusion, extensive collaterals, diffuse disease elsewhere |
| Best initial treatment | Embolectomy | Imaging, then thrombolysis, angioplasty or bypass |

A popliteal aneurysm should always be suspected when ALI affects the leg of an older man with no embolic source; feel the other popliteal fossa, because the condition is bilateral in about half of patients, and examine the abdomen, because an abdominal aortic aneurysm coexists in roughly a third to a half.`,
        },
      ],
    },
    {
      title: `Clinical Features and Bedside Assessment`,
      content: `The diagnosis of ALI is clinical. The aim of the history and examination is to answer four questions: is the limb ischaemic, how severe is the ischaemia, what is the likely cause, and is the patient fit for intervention? A careful assessment can be completed in ten minutes and should never delay starting heparin and calling the vascular team.`,
      subsections: [
        {
          title: `History`,
          content: `Establish the time of onset as precisely as possible, because the duration of ischaemia guides urgency and the risk of reperfusion injury. Ask about:

- The onset: sudden or gradual, and what the patient was doing.
- Pain: site, severity and whether it is now improving (improvement may be ominous, reflecting progressive nerve ischaemia).
- Numbness and weakness: their onset and progression.
- Previous claudication, rest pain, vascular surgery, angioplasty or stents.
- Palpitations, known atrial fibrillation, recent chest pain or myocardial infarction, rheumatic fever and valve disease, recent pregnancy.
- Anticoagulant use and whether doses have been missed.
- Bleeding risks: recent surgery, stroke, peptic ulcer, trauma, which matter if thrombolysis is considered.
- Comorbidity and pre-morbid mobility, which influence the choice between salvage, amputation and palliation.
- Any treatment already given, including traditional remedies, splints or scarification of the limb.`,
        },
        {
          title: `The six Ps and their sequence`,
          content: `The classical features are often taught as the six Ps:

| Feature | Description | Significance |
|---|---|---|
| Pain | Sudden, severe, constant; worse with passive movement when muscle is ischaemic | Early; may diminish as nerves die |
| Pallor | White, later mottled, then fixed blue staining | Fixed mottling that does not blanch indicates irreversibility |
| Pulselessness | Absent pulses below the occlusion | Must be confirmed with hand-held Doppler |
| Paraesthesia | Numbness, pins and needles, loss of light touch and two-point discrimination | Nerve ischaemia; the limb is threatened |
| Paralysis | Weakness, then inability to move toes and ankle | Muscle and motor nerve ischaemia; late and ominous |
| Perishing cold (poikilothermia) | Cold to touch, with a level of temperature change | Indicates level of occlusion, usually one joint below it |

Not every patient has all six. The two that carry most prognostic weight are **sensory loss** and **motor loss**, because together they mark the change from a viable limb to a threatened one. Pain, pallor and pulselessness indicate ischaemia; paraesthesia and paralysis indicate a threatened limb.`,
        },
        {
          title: `Examination of the limb`,
          content: `Examine both limbs fully exposed, in good light, comparing one side with the other.

1. Inspect for colour: pallor, mottling (a reticular pattern that blanches on pressure in the early stage) and fixed staining (which does not blanch and indicates dead tissue). Look at the veins: empty, guttered veins indicate poor inflow.
2. Feel the temperature with the back of the hand, moving from proximal to distal on both sides, and note the level at which it changes.
3. Palpate the aortic, femoral, popliteal, dorsalis pedis and posterior tibial pulses on both sides, and listen for bruits. A bounding pulse just above an embolus is common. Palpate the popliteal fossae for an aneurysm.
4. Test capillary refill, and examine the calf for tenderness and tension; a tender, firm calf suggests established muscle ischaemia.
5. Test sensation, starting with light touch on the dorsum of the foot and the first web space, then the sole, and record the upper level of any sensory loss.
6. Test movement: ask the patient to wiggle the toes and dorsiflex and plantar flex the ankle. Grade the power. Rigor (a hard, fixed muscle with fixed ankle) indicates irreversible ischaemia.
7. Use a hand-held continuous-wave Doppler to listen over the dorsalis pedis and posterior tibial arteries, and then over the accompanying veins. Record whether arterial and venous signals are audible.

Then examine the heart for rhythm, murmurs and signs of failure, and the abdomen for an aortic aneurysm.`,
        },
        {
          title: `The hand-held Doppler`,
          content: `The hand-held Doppler is the most useful single piece of equipment for assessing ALI and it should be available in every emergency room. The key findings are:

- An **audible arterial signal** at the ankle suggests the limb is viable, at least for now.
- An **inaudible arterial signal with an audible venous signal** suggests a threatened but salvageable limb.
- **Inaudible arterial and venous signals** suggest the limb is irreversibly ischaemic, because the venous outflow has thrombosed.

Ankle pressure can be measured with a cuff and the Doppler, but in ALI the ankle-brachial pressure index is often unrecordable and adds little to the categorical assessment. The commonest error is to mistake a venous signal, or the operator's own pulse transmitted through the probe, for an arterial signal. Arterial signals are pulsatile and synchronous with the patient's pulse; venous signals are low-pitched, continuous and vary with respiration and augment when the calf is squeezed.`,
        },
      ],
    },
    {
      title: `Classification of Severity`,
      content: `The Rutherford classification, first published in 1986 in the reporting standards of the Society for Vascular Surgery and the International Society for Cardiovascular Surgery and revised in 1997, is the standard way to describe the severity of ALI. It is endorsed by the ESVS 2020 guideline and the American and European cardiology guidelines, and it is used in most contemporary studies. Each category is defined by clinical findings and Doppler signals, and each carries a recommended treatment pathway.`,
      subsections: [
        {
          title: `The Rutherford (SVS) categories`,
          content: `| Category | Description | Sensory loss | Muscle weakness | Arterial Doppler | Venous Doppler |
|---|---|---|---|---|---|
| I: Viable | Not immediately threatened | None | None | Audible | Audible |
| IIa: Marginally threatened | Salvageable if treated promptly | Minimal (toes) or none | None | Often inaudible | Audible |
| IIb: Immediately threatened | Salvageable with immediate revascularisation | More than toes, may have rest pain | Mild to moderate | Usually inaudible | Audible |
| III: Irreversible | Major tissue loss or permanent nerve damage inevitable | Profound, anaesthetic | Profound, paralysis (rigor) | Inaudible | Inaudible |

The critical boundaries are between IIa and IIb, where **motor weakness** appears and the need changes from urgent to immediate, and between IIb and III, where **paralysis, rigor and loss of venous signal** indicate that the limb cannot be saved.`,
        },
        {
          title: `Applying the classification`,
          content: `The categories translate directly into urgency:

| Category | Time to revascularisation | Usual strategy |
|---|---|---|
| I | Within hours to the next day | Heparin, imaging (duplex or CT angiography), planned treatment |
| IIa | Within hours (urgent) | Heparin, imaging, then endovascular or surgical revascularisation |
| IIb | Immediately (emergency) | Heparin, straight to theatre or hybrid suite; imaging only if it does not delay |
| III | Not for revascularisation | Primary amputation once the patient is stabilised, or palliation |

Two cautions apply. First, the category can change: a IIa limb left for twelve hours on a trolley may become IIb or III, so reassessment every hour or two is mandatory while awaiting treatment. Second, early class III may be difficult to distinguish from late class IIb; when in doubt, and if the patient is fit, an attempt at revascularisation with a low threshold for fasciotomy and amputation is reasonable, but the team must be ready to manage reperfusion syndrome.`,
        },
        {
          title: `Features of an irreversibly ischaemic limb`,
          content: `The following findings, especially in combination, indicate a Rutherford class III limb:

- Fixed, non-blanching mottling or blue-black staining of the skin.
- Complete anaesthesia of the foot and leg.
- Paralysis with rigor: the muscles are hard, the ankle cannot be moved passively, and the calf feels "woody".
- Absent arterial and venous Doppler signals.
- Blistering and early skin necrosis.
- Duration of severe ischaemia that is many hours or days, as with the late presenter.

Revascularising such a limb exposes the patient to massive reperfusion injury for no functional gain, and primary amputation at a level with healthy muscle is the safer course.`,
        },
      ],
    },
    {
      title: `Differential Diagnosis and Investigation`,
      content: `In most patients the diagnosis is obvious at the bedside, and investigations serve to confirm the anatomy, identify the cause, assess fitness and plan treatment. Investigations must never delay treatment of a class IIb limb.`,
      subsections: [
        {
          title: `Differential diagnosis`,
          content: `Several conditions can mimic ALI or coexist with it:

| Condition | Distinguishing features |
|---|---|
| Phlegmasia cerulea dolens (massive DVT) | Swollen, blue, painful limb; arterial pulses may be reduced by swelling; venous signals absent; duplex shows extensive venous thrombosis |
| Acute spinal cord compression or cauda equina | Bilateral weakness and numbness with warm limbs and normal pulses; sphincter disturbance; back pain |
| Acute aortic dissection | Chest or back pain, pulse deficits that may be intermittent, unequal arm pressures; CT angiography diagnostic |
| Low cardiac output or shock | Cold, pale limbs bilaterally with weak pulses; improves with resuscitation |
| Peripheral neuropathy or nerve injury | Sensory and motor loss with normal pulses and warm limb |
| Acute gout or cellulitis | Red, hot, swollen limb with palpable pulses |
| Atheroembolism ("blue toe") | Painful blue toes with palpable foot pulses |
| Vasospasm (ergot, cold, vasopressors) | Bilateral, symmetrical, history of drug exposure; angiography shows smooth narrowing |

Phlegmasia cerulea dolens deserves emphasis because it can produce venous gangrene; the treatment is anticoagulation, elevation and, in severe cases, venous thrombectomy or catheter-directed thrombolysis, not arterial embolectomy.`,
        },
        {
          title: `Blood tests and the ECG`,
          content: `Take blood at the time of cannulation, before heparin:

- Full blood count: anaemia, polycythaemia, thrombocytosis, and a baseline platelet count for monitoring heparin-induced thrombocytopenia.
- Coagulation screen (prothrombin time, INR, activated partial thromboplastin time) as a baseline for heparin and before thrombolysis.
- Urea, creatinine and electrolytes, especially potassium, and venous blood gas with lactate.
- Creatine kinase, which reflects muscle damage and predicts the risk of myoglobinuric renal failure.
- Blood glucose and HbA1c, lipid profile.
- Group and save or crossmatch.
- Sickle cell screen (haemoglobin electrophoresis or solubility test) where relevant, and HIV testing with consent.
- Thrombophilia screen in young patients without an obvious cause, ideally before heparin is started, although results take time and do not change the immediate management.

A 12-lead ECG identifies atrial fibrillation and myocardial infarction. Urinalysis for blood (positive dipstick with no red cells on microscopy suggests myoglobin) provides an early warning of rhabdomyolysis.`,
        },
        {
          title: `Imaging options`,
          content: `| Modality | Advantages | Limitations | Best use |
|---|---|---|---|
| Arterial duplex ultrasound | Non-invasive, portable, no contrast, shows level of occlusion and popliteal aneurysm | Operator dependent; limited for iliac and tibial vessels; time consuming | Class I and IIa when CTA unavailable |
| CT angiography | Fast, widely available, shows inflow and outflow, aorta and aneurysms | Iodinated contrast (renal risk), poor for calcified tibial vessels | First-line for class I and IIa in most guidelines |
| Digital subtraction angiography | Gold standard; can proceed directly to thrombolysis or angioplasty | Invasive, needs a catheter laboratory | When endovascular treatment is planned |
| On-table angiography | Performed at operation, no transfer | Image quality depends on equipment | Class IIb, and completion check after embolectomy |
| Echocardiography | Identifies cardiac source: atrial or ventricular thrombus, valve disease, vegetations, myxoma | Does not image the limb; transoesophageal needed for left atrial appendage | All embolic cases, usually after revascularisation |

The ESVS guideline recommends CT angiography as the first-line imaging investigation where it is available and does not delay treatment. In a class IIb limb, the patient should go straight to theatre, ideally a hybrid theatre, and on-table angiography is used.`,
        },
        {
          title: `Interpreting the angiogram`,
          content: `The angiographic features help distinguish embolism from thrombosis. An embolus typically produces an abrupt, rounded cut-off, sometimes with a concave upper edge outlined by contrast (the **meniscus sign**), in an otherwise smooth and normal-looking artery, with few collaterals. Multiple filling defects elsewhere support embolism. Thrombosis typically produces a tapered or irregular occlusion in a vessel with diffuse atherosclerotic irregularity and calcification, with well-developed collaterals reconstituting the artery distally. A popliteal aneurysm may be missed on angiography if it is filled with thrombus, because only the lumen is shown; duplex or CT reveals it.`,
        },
      ],
    },
    {
      title: `Initial Management`,
      content: `Initial management begins in the emergency room as soon as the diagnosis is suspected. It runs in parallel with the assessment, and its core is simple: resuscitate, relieve pain, anticoagulate, protect the limb, and get the right team.`,
      subsections: [
        {
          title: `Immediate steps`,
          content: `1. Assess and support the airway, breathing and circulation; give oxygen if the patient is hypoxic.
2. Insert a large-bore intravenous cannula and send the blood tests listed above.
3. Give adequate analgesia, usually intravenous morphine titrated to effect, with an antiemetic. ALI is extremely painful, and untreated pain makes assessment and consent harder.
4. Start unfractionated heparin intravenously unless there is a strong contraindication.
5. Start intravenous fluids to correct dehydration and promote urine output, with care in heart failure.
6. Keep the limb dependent or level, never elevated, and protect it from pressure and from heat; do not apply hot water bottles, which burn insensate skin and increase metabolic demand.
7. Insert a urinary catheter in patients with class IIb or III limbs to monitor urine output.
8. Treat atrial fibrillation with rapid ventricular rate and heart failure.
9. Call the vascular surgeon (or the senior surgeon responsible for vascular emergencies) immediately, and inform the anaesthetist and theatre if the limb is class IIb.
10. Record the time of onset, the findings and the Rutherford category, and reassess regularly.`,
        },
        {
          title: `Anticoagulation with heparin`,
          content: `Unfractionated heparin prevents propagation of thrombus into the collaterals and the distal vessels, prevents further embolism, and reduces venous thrombosis in the ischaemic limb. It does not dissolve the existing clot. It is the single most important drug in the initial management, and it should be started as soon as the diagnosis is made, without waiting for imaging.

A commonly used regimen is an intravenous bolus of 5,000 units (or 80 units/kg) followed by an infusion of about 18 units/kg/hour, adjusted to an activated partial thromboplastin time ratio of about 1.5–2.5 times control according to the local protocol. Unfractionated heparin is preferred to low molecular weight heparin because it acts immediately, can be stopped quickly before surgery, and can be reversed with protamine. Local protocols differ in detail, and the hospital's own heparin chart should be used.

Contraindications include active bleeding, recent intracranial haemorrhage and known heparin-induced thrombocytopenia; in the last case, a non-heparin anticoagulant such as argatroban or bivalirudin is used where available, after haematological advice.`,
        },
        {
          title: `The management algorithm`,
          content: `The following algorithm summarises the pathway recommended by the ESVS and by standard texts.

1. Suspect ALI: sudden pain, coldness or numbness of a limb with absent pulses.
2. Start heparin and analgesia, take blood, perform an ECG, and call the vascular team.
3. Assign the Rutherford category from sensation, movement and Doppler signals.
4. If class III and the limb is clearly non-viable: resuscitate, then primary amputation once fit, or palliation if the patient is moribund or the amputation would not change the outcome.
5. If class IIb: proceed to emergency revascularisation, usually surgical (embolectomy, thrombectomy or bypass), with on-table angiography and a low threshold for fasciotomy.
6. If class I or IIa: obtain imaging (CT angiography, or duplex), then choose between endovascular treatment (thrombolysis, mechanical thrombectomy, angioplasty and stenting) and surgery according to the anatomy, cause, duration and local expertise.
7. After revascularisation: monitor the limb, compartments, urine output, potassium, creatine kinase and renal function; continue anticoagulation; look for the embolic source; and plan secondary prevention.`,
        },
        {
          title: `Fitness, consent and the decision to intervene`,
          content: `Patients with ALI are often old and frail, and many have recent myocardial infarction, heart failure or arrhythmia. The decision to operate must weigh the chance of limb salvage against the risk of death. Embolectomy of the femoral artery can be done under local anaesthesia with anaesthetic monitoring, which allows surgery in patients too unwell for a general anaesthetic. Consent should include the possibility of fasciotomy, bypass, further procedures and amputation, and the patient and family should understand that the overall risk of death is significant. For a bedbound patient with advanced dementia or terminal illness and an irreversibly ischaemic limb, palliative care with adequate analgesia may be the kindest and most appropriate course, and this should be discussed honestly with the family.`,
        },
      ],
    },
    {
      title: `Surgical Revascularisation`,
      content: `Surgery remains the treatment of choice for most class IIb limbs, for emboli in a femoral or brachial artery, and in centres without endovascular facilities. The main operations are balloon catheter embolectomy or thrombectomy, bypass grafting, endarterectomy with patch angioplasty, and hybrid procedures that combine open and endovascular techniques.`,
      subsections: [
        {
          title: `Balloon catheter embolectomy: principles`,
          content: `The balloon embolectomy catheter, introduced by Thomas Fogarty in 1963, transformed the treatment of arterial embolism. A thin catheter with an inflatable balloon at its tip is passed through an arteriotomy beyond the clot, the balloon is gently inflated, and the catheter is withdrawn, pulling the clot out of the artery. Before Fogarty, emboli had to be removed by direct arteriotomy at the site of the clot, often with poor results.

Catheters are sized in French gauge. Typical sizes are 5–6 Fr for the iliac arteries, 4–5 Fr for the femoral and popliteal arteries, and 2–3 Fr for the tibial arteries and the brachial artery branches. The balloon should be inflated with saline by the hand that withdraws the catheter, so that the surgeon can feel the resistance of the arterial wall and adjust the pressure continuously; overinflation tears the intima and causes later thrombosis or rupture.`,
        },
        {
          title: `Femoral embolectomy step by step`,
          content: `1. Position the patient supine with both legs prepared from the umbilicus to the toes, so that the opposite groin and the whole limb are accessible and the foot can be inspected.
2. Use local anaesthesia with monitoring in the frail patient, or general or regional anaesthesia.
3. Make a vertical groin incision over the common femoral artery, centred on the mid-inguinal point, and expose the common, superficial and profunda femoris arteries, controlling each with slings.
4. Give systemic heparin if not already therapeutic.
5. Clamp the vessels and make a transverse arteriotomy in the common femoral artery over the bifurcation if the artery is soft and healthy, or a longitudinal arteriotomy if it is diseased and may need a patch or bypass.
6. Pass the catheter proximally to clear the inflow until there is brisk pulsatile backflow.
7. Pass catheters distally down the superficial femoral and profunda femoris arteries, repeating until no further clot is retrieved and there is good backbleeding. Back-bleeding alone does not prove the distal vessels are clear, because it may come from collaterals.
8. Instil heparinised saline distally.
9. Perform on-table completion angiography to confirm patency of the run-off to the foot. If tibial vessels remain occluded, consider selective tibial catheterisation over a guide wire, or intraoperative thrombolysis.
10. Close the arteriotomy with fine non-absorbable monofilament sutures (transverse arteriotomy primarily; longitudinal with a vein or prosthetic patch).
11. Assess the limb: colour, temperature, pulses, Doppler signals, and the tension of the calf compartments. Perform fasciotomy if indicated.
12. Send the retrieved clot for histology (to identify myxoma or infection) and culture where endocarditis is suspected.`,
        },
        {
          title: `Popliteal and below-knee exposure`,
          content: `When femoral embolectomy fails to clear the tibial vessels, or when the occlusion is at the popliteal trifurcation, the below-knee popliteal artery and the origins of the tibial vessels can be exposed through a medial below-knee incision. This allows each tibial artery to be catheterised selectively under direct vision. In expert hands, guide-wire-directed catheters passed under fluoroscopy achieve the same result. Clearing the tibial outflow is essential; a patent femoral artery feeding blocked tibial vessels will not save the foot.`,
        },
        {
          title: `When embolectomy is not enough`,
          content: `Thrombosis on atherosclerotic disease rarely responds to simple thrombectomy, because the underlying stenosis remains and causes early re-thrombosis. If on-table angiography shows an underlying lesion, the options are:

- **Endarterectomy and patch angioplasty** of a localised common femoral stenosis.
- **Bypass grafting**, using autologous great saphenous vein where possible (better long-term patency, particularly below the knee) or a prosthetic graft (PTFE or Dacron) above the knee or when vein is unavailable. Femoropopliteal and femorodistal bypasses are the commonest.
- **Extra-anatomic bypass** (femorofemoral crossover or axillofemoral) for iliac occlusion in high-risk patients.
- **Intraoperative angioplasty and stenting** in a hybrid theatre.
- **Intraoperative thrombolysis** with a small dose of thrombolytic agent infused into the distal vessels to clear residual small-vessel thrombus.

Thrombosed popliteal aneurysms usually require bypass with ligation or exclusion of the aneurysm, often after thrombolysis to restore the tibial outflow.`,
        },
        {
          title: `The saddle embolus`,
          content: `An embolus lodged at the aortic bifurcation produces bilateral ALI, with cold, mottled legs and absent femoral pulses; it may be mistaken for a spinal cord problem if the paralysis is prominent. The treatment is bilateral femoral exposure and simultaneous or sequential retrograde balloon embolectomy through both groins, clearing the aorta and both iliac systems. The mortality is high because of the large muscle mass at risk and the underlying cardiac disease, and both legs must be monitored for compartment syndrome and reperfusion syndrome.`,
        },
      ],
    },
    {
      title: `Endovascular Revascularisation`,
      content: `Endovascular techniques include catheter-directed thrombolysis (CDT), percutaneous mechanical and aspiration thrombectomy, and angioplasty or stenting of the underlying lesion. They are particularly useful in class I and IIa limbs with thrombosis of native arteries, bypass grafts or stents, in thrombosed popliteal aneurysms with occluded outflow, and in patients whose small distal vessels cannot be cleared surgically.`,
      subsections: [
        {
          title: `Catheter-directed thrombolysis`,
          content: `A catheter is introduced percutaneously, usually from the opposite groin over the aortic bifurcation, and positioned with its tip within the thrombus. A thrombolytic agent, now most commonly alteplase (recombinant tissue plasminogen activator), is infused directly into the clot. Typical low-dose regimens infuse alteplase at about 0.5–1.0 mg/hour, with repeat angiography every 12–24 hours to check progress and reposition the catheter; regimens vary between centres and the local protocol should be followed. Heparin is usually given at low dose through the sheath to prevent pericatheter thrombosis.

Once the clot has lysed, the angiogram usually reveals the underlying cause, such as a stenosis in a native artery or a graft anastomosis, which is then treated by angioplasty, stenting or surgical revision. Lysis may take 24–48 hours, so it is suitable only for limbs that can tolerate that delay (class I and IIa), and the patient must be monitored in a high-dependency setting for bleeding.`,
        },
        {
          title: `The trials of thrombolysis versus surgery`,
          content: `Three randomised trials in the 1990s compared thrombolysis with surgery for acute leg ischaemia and still form the evidence base:

| Trial | Main finding |
|---|---|
| Rochester (Ouriel, 1994) | In ischaemia of less than seven days, thrombolysis gave similar limb salvage to surgery with lower one-year mortality, attributed to fewer cardiopulmonary complications |
| STILE (1994) | Surgery was more effective for ischaemia of more than 14 days; thrombolysis was better for ischaemia of less than 14 days, reducing the magnitude of the subsequent operation |
| TOPAS (Ouriel, 1998) | Urokinase gave amputation-free survival similar to surgery, avoided open surgery in many patients, but caused more major bleeding, including intracranial haemorrhage |

A Cochrane review of these and smaller trials found no overall difference in limb salvage or death between initial surgery and initial thrombolysis, but thrombolysis carried a higher risk of stroke and major bleeding. The practical conclusion, reflected in the ESVS 2020 guideline, is that both approaches are valid for class I and IIa limbs and that the choice depends on the anatomy, the duration, the cause, bleeding risk and local expertise.`,
        },
        {
          title: `Contraindications to thrombolysis`,
          content: `Because thrombolysis carries a real risk of major and intracranial bleeding, patients must be screened carefully.

| Contraindication | Strength |
|---|---|
| Established cerebrovascular event, including transient ischaemic attack, within the previous 2 months | Absolute |
| Active bleeding diathesis | Absolute |
| Recent gastrointestinal bleeding (within the previous 10 days) | Absolute |
| Neurosurgery (intracranial or spinal) within the previous 3 months | Absolute |
| Intracranial trauma within the previous 3 months | Absolute |
| Cardiopulmonary resuscitation within the previous 10 days | Relative (major) |
| Major non-vascular surgery or trauma within the previous 10 days | Relative (major) |
| Uncontrolled hypertension (systolic above 180 mmHg or diastolic above 110 mmHg) | Relative (major) |
| Puncture of a non-compressible vessel | Relative (major) |
| Intracranial tumour | Relative (major) |
| Recent eye surgery | Relative (major) |
| Hepatic failure, particularly with coagulopathy | Relative (minor) |
| Bacterial endocarditis | Relative (minor) |
| Pregnancy | Relative (minor) |
| Diabetic haemorrhagic retinopathy | Relative (minor) |

These lists derive from the TASC consensus and are reproduced, with small variations, in later guidelines. Separately from these bleeding contraindications, thrombolysis is unsuitable for a class III limb and usually for a class IIb limb, because the hours it takes to work are not available. The decision in borderline cases is made by the vascular and interventional team together.`,
        },
        {
          title: `Monitoring and complications of thrombolysis`,
          content: `A patient on catheter-directed thrombolysis needs nursing in a high-dependency area by staff who know what to look for. The main points are:

- **Bleeding**, most often at the puncture site, is the commonest complication; it is reduced by a single-wall anterior puncture under ultrasound guidance and by avoiding further arterial or deep venous punctures, intramuscular injections and urinary catheter changes during lysis.
- **Major bleeding** (retroperitoneal, gastrointestinal) and **intracranial haemorrhage**, reported in roughly 1–2% of patients in the trials, require the infusion to be stopped, the coagulation corrected and urgent imaging; any new headache, confusion or focal neurological sign is treated as intracranial bleeding until proven otherwise.
- **Distal embolisation** of partly lysed thrombus may cause a temporary worsening of the foot; it often resolves with continued lysis or aspiration, but a progressive deterioration needs angiography.
- **Compartment syndrome** may develop as the limb reperfuses during lysis, so the calf is checked regularly.
- **Failure of lysis** or worsening ischaemia (progression to class IIb) means a switch to surgery without delay.

Some centres measure the plasma fibrinogen during lysis and reduce or stop the infusion when it falls to very low levels, but the value of fibrinogen as a predictor of bleeding is disputed and practice varies. Streptokinase, once widely used, has been abandoned for peripheral lysis because of higher bleeding and allergic complications.`,
        },
        {
          title: `Mechanical and aspiration thrombectomy`,
          content: `Percutaneous mechanical thrombectomy (PMT) devices fragment and aspirate thrombus using rotating elements, rheolytic saline jets or powered aspiration. They can remove a large clot burden quickly, which makes endovascular treatment possible in some class IIb limbs, and they reduce the dose and duration of thrombolytic drug needed. Simple aspiration thrombectomy through a large-lumen catheter is useful for small emboli in the tibial vessels, including those dislodged during surgery or angioplasty. Evidence for these devices comes mostly from registries rather than randomised trials, and they are not yet widely available in Nigeria.`,
        },
        {
          title: `Choosing between surgery and endovascular treatment`,
          content: `| Situation | Favoured approach |
|---|---|
| Class IIb, need for immediate reperfusion | Surgery (or mechanical thrombectomy in experienced centres) |
| Embolus to femoral bifurcation in a healthy artery | Surgical embolectomy, often under local anaesthesia |
| Thrombosis of a native artery or graft, class I or IIa, under 14 days | Thrombolysis or mechanical thrombectomy, then treat the underlying lesion |
| Thrombosed popliteal aneurysm with occluded tibial run-off | Thrombolysis to open the outflow, then bypass and exclusion |
| Occlusion over 14 days | Surgery (STILE) |
| Contraindication to thrombolysis | Surgery |
| No catheter laboratory or interventional radiologist | Surgery |

In modern practice the hybrid theatre, where open surgery and high-quality fluoroscopy are combined, allows a surgeon to start with embolectomy and continue with angioplasty, stenting or local thrombolysis as the completion angiogram dictates.`,
        },
      ],
    },
    {
      title: `Compartment Syndrome, Fasciotomy and Reperfusion`,
      content: `The period after revascularisation is as dangerous as the period before it. Compartment syndrome, reperfusion syndrome and renal failure can each cost the limb or the life of a patient whose artery has been successfully opened.`,
      subsections: [
        {
          title: `Recognising compartment syndrome`,
          content: `Compartment syndrome should be anticipated in any limb that has been severely ischaemic for more than a few hours, in class IIb limbs, after combined arterial and venous injury, and after prolonged thrombolysis. The clinical features are:

- Pain out of proportion to the clinical findings, and pain on passive stretch of the muscles in the compartment (for example, pain in the anterior compartment on passive plantar flexion of the toes).
- A tense, swollen, tender compartment.
- Paraesthesia or numbness in the distribution of the nerve traversing the compartment, notably the first web space for the anterior compartment.
- Weakness of the muscles in the compartment.
- Palpable pulses do **not** exclude compartment syndrome; pulses are lost only very late.

Compartment pressure can be measured with a needle manometer. A pressure within 30 mmHg of the diastolic blood pressure (a differential pressure, delta P, of 30 mmHg or less) is widely used as the threshold for fasciotomy, though the clinical picture takes precedence, and in the sedated or anaesthetised patient measurement is particularly valuable.`,
        },
        {
          title: `Fasciotomy: indications and timing`,
          content: `Fasciotomy may be done prophylactically at the time of revascularisation, or therapeutically when compartment syndrome develops later. Prophylactic fasciotomy is generally recommended when:

- Ischaemia has been severe (class IIb) or prolonged, typically more than about six hours.
- There is already swelling or tension of the compartments at the end of the operation.
- There has been combined arterial and venous injury or venous ligation.
- Close postoperative monitoring is not possible, as in a busy ward with limited night cover.

The ESVS guideline advises a low threshold for fasciotomy. A fasciotomy that turns out to have been unnecessary costs the patient a scar and perhaps a skin graft; a fasciotomy that is done too late costs the patient the muscle, a foot drop or the limb.`,
        },
        {
          title: `Four-compartment fasciotomy technique`,
          content: `The standard approach for the leg is the two-incision, four-compartment fasciotomy:

1. Make a lateral longitudinal incision about 2 cm anterior to the fibula, running from just below the head of the fibula to just above the lateral malleolus, long enough to decompress the whole compartment.
2. Identify the intermuscular septum between the anterior and lateral compartments, and open the fascia of both compartments longitudinally along their full length, taking care to protect the superficial peroneal nerve as it emerges in the distal third.
3. Make a medial longitudinal incision about 2 cm posterior to the medial border of the tibia, avoiding the great saphenous vein and saphenous nerve.
4. Open the fascia of the superficial posterior compartment over the gastrocnemius along its length.
5. Detach the soleus from the posterior border of the tibia to enter and open the deep posterior compartment, which is the one most often inadequately released.
6. Inspect the muscle for colour, consistency, contractility and bleeding (the "four Cs"); dead muscle is excised, but borderline muscle may be left for re-inspection.
7. Leave the skin open, dress with moist or negative-pressure dressings, and plan delayed primary closure or split-thickness skin grafting after the swelling settles, usually within one to two weeks.

Short skin incisions are a common error; the skin itself can act as a constricting envelope, so the skin incisions must be long. In the forearm, volar and dorsal incisions decompress the flexor and extensor compartments and the carpal tunnel.`,
        },
        {
          title: `Managing the reperfusion syndrome`,
          content: `Anticipation is the key. Before the clamps are released, warn the anaesthetist, ensure adequate fluid loading and have calcium and insulin with glucose ready. After reperfusion:

- Monitor ECG, potassium, arterial blood gases, lactate, creatine kinase, urine output and urine colour closely, initially every few hours.
- Treat hyperkalaemia promptly. Give 10% calcium gluconate intravenously over several minutes to stabilise the myocardium; many protocols give 10 mL and repeat if ECG changes persist, while the 2020 UK Kidney Association guideline recommends 30 mL as the initial dose (10 mL of 10% calcium chloride, preferably through a central line, is an alternative). Follow this with 10 units of soluble insulin with 25 g of glucose intravenously (for example 50 mL of 50% glucose) to shift potassium into cells, with glucose monitoring for hypoglycaemia, and nebulised salbutamol 10–20 mg as an adjunct.
- Correct acidosis by restoring perfusion and fluids; bicarbonate is used selectively in severe acidosis, and practice varies.
- Maintain a high urine output with intravenous crystalloid. In established rhabdomyolysis a urine output of about 200–300 mL/hour in an adult (roughly 3 mL/kg/hour) is often targeted if cardiac function allows; in elderly patients and those with heart failure a lower target, such as at least 1 mL/kg/hour, with close monitoring of fluid balance, is safer. The benefits of urinary alkalinisation and mannitol are unproven and guidelines differ.
- Start renal replacement therapy (haemodialysis or haemofiltration) for refractory hyperkalaemia, acidosis, fluid overload or established renal failure.
- If the patient deteriorates despite these measures because of a large mass of dead muscle, an early amputation may be life-saving.`,
        },
      ],
    },
    {
      title: `Postoperative Care, Complications and Outcomes`,
      content: `After revascularisation the patient needs close monitoring, continued anticoagulation, investigation of the cause and long-term secondary prevention. Complications are common because the patients are often elderly with serious cardiac disease.`,
      subsections: [
        {
          title: `Monitoring after revascularisation`,
          content: `Observations should include hourly limb checks for the first 24 hours: colour, temperature, capillary refill, palpable pulses or Doppler signals, sensation, movement and compartment tension. Re-occlusion is suggested by return of pain, coldness or loss of pulses and requires immediate re-exploration or angiography. Cardiac rhythm, fluid balance, urine output and colour, electrolytes and creatine kinase are monitored as described above. The wounds are inspected for haematoma, which is common on full anticoagulation, and for lymph leak in the groin.`,
        },
        {
          title: `Complications`,
          content: `| Complication | Cause | Management |
|---|---|---|
| Re-thrombosis or re-embolism | Residual clot, unrecognised underlying stenosis, inadequate anticoagulation | Angiography, re-exploration, thrombolysis or bypass |
| Compartment syndrome | Reperfusion oedema | Urgent fasciotomy |
| Hyperkalaemia, acidosis and arrhythmia | Reperfusion washout | Calcium, insulin and glucose, correction of acidosis, dialysis |
| Acute kidney injury | Myoglobin, hypotension, contrast | Fluids, avoid nephrotoxins, renal replacement therapy |
| Wound haematoma and bleeding | Anticoagulation, thrombolysis | Pressure, reversal, surgical evacuation |
| Intracranial haemorrhage | Thrombolysis | Stop lysis, neurosurgical opinion |
| Groin infection and lymphocele | Groin exposure, prosthetic material | Antibiotics, drainage; graft infection needs specialist care |
| Myocardial infarction, heart failure, stroke | Underlying cardiovascular disease | Medical management |
| Chronic pain, neuropathy and foot drop | Nerve ischaemia, missed compartment syndrome | Physiotherapy, orthoses, neuropathic pain medicines |
| Limb loss | Delayed presentation, failed revascularisation | Amputation and rehabilitation |`,
        },
        {
          title: `Finding the embolic source`,
          content: `Once the limb is safe, look for the embolic source. A transthoracic echocardiogram identifies ventricular thrombus, valve disease, vegetations and myxoma; transoesophageal echocardiography is better for the left atrial appendage and for small vegetations. Ambulatory ECG monitoring may reveal paroxysmal atrial fibrillation. Imaging of the aorta and popliteal arteries (duplex or CT) excludes an aneurysmal source. In young patients with unexplained thrombosis, a thrombophilia and antiphospholipid screen is arranged, taking into account that heparin and acute thrombosis can distort the results.`,
        },
        {
          title: `Secondary prevention and long-term anticoagulation`,
          content: `Secondary prevention reduces the high risk of recurrence and of death from cardiovascular disease:

- **Embolic ALI with atrial fibrillation or another cardiac source** is treated with long-term oral anticoagulation, with warfarin (target INR usually 2–3, higher for some mechanical valves) or a direct oral anticoagulant where appropriate. Warfarin (a vitamin K antagonist) remains the anticoagulant for moderate or severe rheumatic mitral stenosis and for mechanical valves. Direct oral anticoagulants are contraindicated with mechanical valves, and in the INVICTUS trial of patients with atrial fibrillation and rheumatic heart disease, many of them African, a vitamin K antagonist was superior to rivaroxaban; this is directly relevant to Nigerian practice. Without anticoagulation, recurrent embolism is common.
- **Thrombotic ALI on atherosclerotic disease** is treated with antiplatelet therapy (aspirin or clopidogrel), high-intensity statin, smoking cessation, and control of diabetes and blood pressure. In the VOYAGER PAD trial, low-dose rivaroxaban 2.5 mg twice daily added to aspirin after lower limb revascularisation reduced a composite that included acute limb ischaemia, amputation, myocardial infarction and stroke, at the cost of more bleeding; the 2024 ESC guideline supports considering this in patients with low bleeding risk. Other anticoagulation after graft or stent procedures is a specialist decision.
- Patients with a bypass graft should enter a graft surveillance programme with clinical review and duplex scanning.
- Treat the cause of any thrombophilia or malignancy identified.`,
        },
        {
          title: `Prognosis`,
          content: `Despite modern treatment, ALI remains a serious condition. Contemporary series report 30-day amputation rates in the region of 10–15% and 30-day mortality commonly in the range of 10–20%, with one-year mortality considerably higher still and with much higher rates in elderly patients, those presenting late, and those with saddle emboli or class IIb and III limbs. The main predictors of poor outcome are delay to treatment, severity of ischaemia at presentation, advanced age, cardiac failure, renal impairment and the need for fasciotomy or amputation. Many deaths are cardiac rather than directly caused by the limb, which is why careful cardiac management is part of treating the leg.`,
        },
      ],
    },
    {
      title: `Special Situations and Special Groups`,
      content: `Several clinical situations call for adaptations of the standard approach.`,
      subsections: [
        {
          title: `Acute upper limb ischaemia`,
          content: `Upper limb ischaemia accounts for a minority of ALI. Most cases are embolic, with the embolus lodging at the brachial bifurcation near the elbow, and the commonest source is atrial fibrillation. Because of the excellent collateral circulation around the shoulder and elbow, the hand is often viable, and the classical presentation is a cold, painful hand with absent radial pulse but preserved sensation and movement. Nevertheless, conservative treatment with heparin alone leaves a significant proportion of patients with forearm claudication and hand dysfunction, so brachial embolectomy through an S-shaped incision across the antecubital fossa, under local anaesthesia, is the usual treatment. Other causes include trauma (supracondylar fractures and penetrating injuries), iatrogenic injury after brachial or radial cannulation and drug injection, thoracic outlet syndrome with subclavian aneurysm, and arteritis. Forearm compartment syndrome must be watched for after revascularisation.`,
        },
        {
          title: `Children`,
          content: `ALI in children is uncommon and is usually iatrogenic or traumatic. Causes include arterial cannulation and cardiac catheterisation (especially femoral access in infants), umbilical arterial catheters in neonates, supracondylar fractures of the humerus, and, in Nigeria, injection injuries and tight traditional splints. The small arteries are prone to spasm, and many catheter-related occlusions in infants are managed with heparin alone, because the collateral circulation is good and surgery on tiny arteries carries a high risk of failure; thrombolysis or surgery is reserved for limb-threatening cases after discussion with a paediatric vascular team. A pulseless but warm, well-perfused hand after a supracondylar fracture is a separate scenario managed by reduction and observation according to orthopaedic protocols, whereas a pulseless, poorly perfused hand needs urgent exploration. Children grow, so limb length discrepancy and claudication may appear years later and follow-up is required.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `Pregnancy is a hypercoagulable state, and arterial thrombosis or embolism, though rare, may occur, particularly in women with rheumatic mitral stenosis, mechanical valves, peripartum cardiomyopathy or antiphospholipid syndrome. Management involves the obstetrician, cardiologist and anaesthetist. Unfractionated or low molecular weight heparin is safe because it does not cross the placenta; warfarin is teratogenic in the first trimester. Thrombolysis is relatively contraindicated because of the risk of placental haemorrhage, so surgical embolectomy under local or regional anaesthesia is generally preferred. Imaging should use duplex ultrasound where possible, and the fetus should be monitored. Peripartum cardiomyopathy should be suspected in a young woman with ALI in late pregnancy or the months after delivery.`,
        },
        {
          title: `The elderly and frail`,
          content: `The elderly bear most of the burden of ALI and most of the mortality. Frailty, cognitive impairment, cardiac failure and poor pre-morbid mobility should all be weighed in deciding the best course. Femoral embolectomy under local anaesthesia is well tolerated and should not be withheld from an elderly patient simply because of age. Conversely, in a bedbound patient with severe comorbidity and an irreversibly ischaemic limb, the honest discussion of palliative care is part of good surgical practice. Shared decision-making with the patient and family is essential, and the decision should be documented clearly.`,
        },
        {
          title: `Other special causes`,
          content: `- **Graft and stent thrombosis**: usually indicates a technical or progressive lesion in the graft, the inflow or the outflow; thrombolysis followed by correction of the lesion is commonly used, with surgical revision or new bypass if lysis fails.
- **Popliteal aneurysm thrombosis**: often presents with severe ischaemia because the tibial outflow is occluded by repeated small emboli; preoperative or intraoperative thrombolysis followed by bypass and exclusion gives the best results.
- **Heparin-induced thrombocytopenia**: suspect when platelets fall by more than half 5–10 days after starting heparin with new thrombosis; stop all heparin and use a non-heparin anticoagulant.
- **COVID-19 and severe sepsis**: arterial thrombosis has been reported in patients with severe infection, with a high risk of re-thrombosis and amputation.
- **Drug injection injuries**: intra-arterial injection of crushed tablets or other substances causes distal small-vessel occlusion and may not be amenable to embolectomy; treatment is anticoagulation, elevation for swelling, and management of tissue loss.
- **Aortic dissection**: limb ischaemia from a dynamic or static dissection flap requires treatment of the dissection itself, often by endovascular means or fenestration, rather than embolectomy.`,
        },
      ],
    },
    {
      title: `Amputation, Rehabilitation and Practice in Resource-Limited Settings`,
      content: `Even with optimal treatment, some limbs cannot be saved, and some patients present too late for salvage. Amputation performed well and at the right time saves lives and allows rehabilitation. In many Nigerian hospitals the realities of late presentation, limited imaging and scarce endovascular services shape both the decisions and the outcomes.`,
      subsections: [
        {
          title: `Primary and secondary amputation`,
          content: `Primary amputation is indicated for a class III limb, for a limb with extensive established gangrene, and in a patient whose life is threatened by sepsis or reperfusion syndrome from a dead limb. Secondary amputation follows failed revascularisation or extensive muscle necrosis found at fasciotomy. Principles include:

- Resuscitate and correct hyperkalaemia and acidosis before amputating; operate promptly once this is achieved, because a dead limb releases toxins continuously.
- Choose the level by the health of the muscle, not the skin, since muscle dies before skin. In ALI the level is often higher than in chronic ischaemia, and through-knee or above-knee amputation may be necessary if the calf muscle is dead.
- In the septic or very unwell patient, a guillotine amputation followed by a formal definitive amputation days later is safer than a single-stage procedure.
- Below-knee amputation preserves the knee joint and gives the best chance of walking with a prosthesis if the calf muscle is viable.
- Plan early rehabilitation, physiotherapy, prosthetic fitting and psychological support.`,
        },
        {
          title: `Challenges in resource-limited settings`,
          content: `The common obstacles in Nigerian and similar settings include:

- Late presentation after initial attendance at patent medicine stores, traditional healers or bone setters.
- Limited availability of duplex ultrasound, CT angiography and catheter laboratories, especially out of hours.
- Few trained vascular surgeons and interventional radiologists, concentrated in a small number of tertiary centres.
- Out-of-pocket payment for investigations, heparin, grafts and dialysis, which delays treatment.
- Limited intensive care and renal replacement capacity for managing reperfusion syndrome.
- Inconsistent supply of balloon embolectomy catheters of all sizes and of prosthetic grafts.
- Poor access to anticoagulation monitoring (INR testing) for long-term warfarin.`,
        },
        {
          title: `Adapting practice to the setting`,
          content: `Good outcomes are still possible by concentrating on the basics:

1. Make the clinical diagnosis and classification at the bedside; a hand-held Doppler costs little and should be in every emergency room.
2. Start heparin at the first point of contact, including at the referring hospital before transfer, and document the time.
3. Do not delay a class IIb limb for imaging that is not immediately available; proceed to femoral or brachial exploration and embolectomy, which can be performed by a well-trained general surgeon under local anaesthesia.
4. Use on-table angiography with a portable image intensifier, or at minimum a single-shot angiogram, to check the run-off.
5. Perform fasciotomy liberally where postoperative monitoring is limited.
6. Keep stocks of embolectomy catheters in sizes 2–6 Fr, vascular sutures, heparin, protamine, calcium gluconate and insulin readily available.
7. Use autologous vein for bypass when prosthetic grafts are unavailable or unaffordable.
8. Refer early and with heparin running when local expertise is not available; a telephone call to the regional vascular centre is part of the treatment.
9. Choose warfarin with achievable INR monitoring, or a direct oral anticoagulant where affordable and appropriate, for long-term embolic prevention, and educate the patient on adherence.
10. Educate the community and primary care workers that a sudden cold, painful limb is an emergency that needs a hospital, not a splint or a poultice.`,
        },
        {
          title: `Audit and quality improvement`,
          content: `Departments can improve outcomes by auditing simple measures: the time from arrival to heparin, the time from arrival to revascularisation for class IIb limbs, the rate of fasciotomy, the rate of missed compartment syndrome, the amputation rate, 30-day mortality and the proportion of embolic patients discharged on anticoagulation. Many of these measures depend on organisation rather than on expensive technology, and a clear local pathway, posted in the emergency room, helps junior doctors act quickly and consistently.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Acute limb ischaemia is a sudden decrease in limb perfusion threatening viability, with symptoms of less than 14 days; it is a clinical diagnosis requiring immediate action.`,
    `Embolism (mostly cardiac, from atrial fibrillation, myocardial infarction and rheumatic valve disease) and thrombosis in situ (on atherosclerosis, grafts, stents and popliteal aneurysms) are the main causes, with trauma important in young patients.`,
    `Embolism produces sudden, severe ischaemia in a limb without collaterals and with a normal opposite leg; thrombosis is usually less abrupt, with previous claudication and contralateral disease.`,
    `Pain, pallor and pulselessness indicate ischaemia; sensory loss and motor weakness indicate a threatened limb, and paralysis with rigor indicates irreversibility.`,
    `The Rutherford (SVS) classification divides limbs into I viable, IIa marginally threatened, IIb immediately threatened and III irreversible, using sensation, motor function and arterial and venous Doppler signals.`,
    `Start intravenous unfractionated heparin as soon as the diagnosis is made; it stops propagation but does not dissolve existing clot.`,
    `Class I and IIa limbs are imaged first (CT angiography or duplex) and treated by endovascular or open means; class IIb limbs go straight to revascularisation, usually surgery with on-table angiography.`,
    `Class III limbs should not be revascularised; primary amputation after resuscitation, or palliation, is appropriate.`,
    `Thrombolysis is suitable for class I and IIa limbs with occlusions of under 14 days and no contraindications; surgery is preferred for older occlusions and when thrombolysis is contraindicated.`,
    `Compartment syndrome may develop with palpable pulses; fasciotomy through two incisions must release all four compartments of the leg, and a low threshold is recommended.`,
    `Reperfusion releases potassium, acid and myoglobin; anticipate hyperkalaemia, arrhythmia and acute kidney injury, and treat with calcium, insulin with glucose, fluids and dialysis when needed.`,
    `Thirty-day amputation and mortality rates remain substantial; long-term anticoagulation for embolic disease and antiplatelet plus statin therapy for atherosclerotic disease reduce recurrence.`,
  ],

  examTips: [
    `In a long case or short case, always state the Rutherford category with the findings that justify it (sensation, motor function, arterial and venous Doppler signals) before discussing treatment.`,
    `When asked to distinguish embolism from thrombosis, present a comparison table covering onset, embolic source, previous claudication, contralateral pulses and angiographic features.`,
    `Remember the numbers examiners ask for: 14 days separates acute from chronic, 4–6 hours for irreversible muscle damage, and a delta pressure of 30 mmHg or less for compartment syndrome.`,
    `Quote the landmark trials by name and conclusion: Rochester, STILE and TOPAS, and the 2020 ESVS guideline that endorses Rutherford classification and CT angiography.`,
    `In viva questions on reperfusion, list the myonephropathic metabolic syndrome components and give the specific treatment of hyperkalaemia with doses.`,
    `Describe a four-compartment fasciotomy with the landmarks of both incisions and the structures at risk (superficial peroneal nerve laterally, great saphenous vein medially).`,
    `For Nigerian examinations, discuss rheumatic heart disease, peripartum cardiomyopathy, trauma, late presentation and adaptations for limited resources; examiners expect locally relevant answers.`,
  ],

  clinicalPearls: [
    `A limb that has stopped hurting is not necessarily improving; the pain may have faded because the nerves are dying. Check sensation and movement again.`,
    `Always feel the opposite popliteal fossa in an older man with acute leg ischaemia: popliteal aneurysms are bilateral in about half of cases.`,
    `Check the first web space: numbness there is often the earliest sign of anterior compartment syndrome after revascularisation.`,
    `Palpable foot pulses after embolectomy do not exclude compartment syndrome; the compartment pressure may stop capillary flow while large arteries remain open.`,
    `Back-bleeding after embolectomy may come from collaterals; only completion angiography confirms that the tibial vessels are clear.`,
    `In the frail patient, femoral embolectomy can be done under local anaesthesia; age alone is not a reason to refuse salvage.`,
    `Send every embolectomy specimen for histology; an atrial myxoma in a young patient is diagnosed this way.`,
    `Never warm an ischaemic limb with hot water bottles or heat lamps: the insensate skin burns easily and the metabolic demand rises.`,
  ],

  commonMistakes: [
    `Waiting for imaging or a senior review before starting heparin, allowing thrombus to propagate into collaterals and distal vessels.`,
    `Sending a class IIb limb for CT angiography or thrombolysis that delays reperfusion by hours, converting a salvageable limb into a dead one.`,
    `Revascularising a class III limb with fixed mottling and rigor, precipitating fatal hyperkalaemia and renal failure without saving the limb.`,
    `Mistaking a venous Doppler signal or the examiner's own pulse for an arterial signal and under-grading the severity.`,
    `Performing a fasciotomy through short skin incisions or failing to open the deep posterior compartment.`,
    `Elevating the ischaemic limb, which further reduces perfusion pressure.`,
    `Treating thrombosis on diseased artery with simple thrombectomy alone and missing the underlying lesion, leading to early re-occlusion.`,
    `Discharging a patient with embolic ALI without long-term anticoagulation or investigation of the source, leading to recurrent embolism or stroke.`,
  ],

  references: [
    `Björck M, Earnshaw JJ, Acosta S, et al. European Society for Vascular Surgery (ESVS) 2020 Clinical Practice Guidelines on the Management of Acute Limb Ischaemia. Eur J Vasc Endovasc Surg. 2020;59(2):173–218.`,
    `Rutherford RB, Baker JD, Ernst C, et al. Recommended standards for reports dealing with lower extremity ischemia: revised version. J Vasc Surg. 1997;26(3):517–538.`,
    `Creager MA, Kaufman JA, Conte MS. Acute limb ischemia. N Engl J Med. 2012;366(23):2198–2206.`,
    `Gerhard-Herman MD, Gornik HL, Barrett C, et al. 2016 AHA/ACC Guideline on the Management of Patients With Lower Extremity Peripheral Artery Disease. Circulation. 2017;135(12):e726–e779.`,
    `Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538–3700.`,
    `Ouriel K, Shortell CK, DeWeese JA, et al. A comparison of thrombolytic therapy with operative revascularization in the initial treatment of acute peripheral arterial ischemia. J Vasc Surg. 1994;19(6):1021–1030.`,
    `The STILE Investigators. Results of a prospective randomized trial evaluating surgery versus thrombolysis for ischemia of the lower extremity: the STILE trial. Ann Surg. 1994;220(3):251–268.`,
    `Ouriel K, Veith FJ, Sasahara AA. A comparison of recombinant urokinase with vascular surgery as initial treatment for acute arterial occlusion of the legs. Thrombolysis or Peripheral Arterial Surgery (TOPAS) Investigators. N Engl J Med. 1998;338(16):1105–1111.`,
    `Fogarty TJ, Cranley JJ, Krause RJ, Strasser ES, Hafner CD. A method for extraction of arterial emboli and thrombi. Surg Gynecol Obstet. 1963;116:241–244.`,
    `Sidawy AN, Perler BA, eds. Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2023.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Connolly SJ, Karthikeyan G, Ntsekhe M, et al. Rivaroxaban in rheumatic heart disease-associated atrial fibrillation (INVICTUS). N Engl J Med. 2022;387(11):978–988.`,
    `Bonaca MP, Bauersachs RM, Anand SS, et al. Rivaroxaban in peripheral artery disease after revascularization (VOYAGER PAD). N Engl J Med. 2020;382(21):1994–2004.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old woman with rheumatic mitral stenosis and atrial fibrillation, not on anticoagulation, develops sudden severe pain in the right leg while cooking. Two hours later the whole leg is cold from the groin, the right femoral pulse is absent, the left leg pulses are normal, sensation and movement are intact, and arterial Doppler at the ankle is faint but audible. What is the most likely site of occlusion?`,
      options: [
        `Right popliteal trifurcation`,
        `Right superficial femoral artery at the adductor canal`,
        `Right common iliac or external iliac artery`,
        `Aortic bifurcation`,
        `Right profunda femoris artery alone`,
      ],
      correctAnswer: 2,
      explanation: `An absent femoral pulse with coldness of the whole limb from the groin indicates occlusion above the common femoral artery, in the common or external iliac artery. An adductor canal (superficial femoral) occlusion would leave the femoral pulse palpable, often bounding. A popliteal embolus causes coldness of the calf and foot only. A saddle embolus at the aortic bifurcation affects both legs, and the normal left leg excludes it. Isolated profunda occlusion rarely causes acute ischaemia because the superficial femoral artery remains open.`,
    },
    {
      id: 'q2',
      question: `A 70-year-old man has had a cold, painful left foot for six hours. There is numbness of the toes and dorsum of the foot, mild weakness of toe dorsiflexion, inaudible ankle arterial Doppler signals and an audible venous signal. What is the Rutherford category?`,
      options: [
        `IIb, immediately threatened`,
        `I, viable`,
        `IIa, marginally threatened`,
        `III, irreversible`,
        `Chronic limb-threatening ischaemia`,
      ],
      correctAnswer: 0,
      explanation: `Sensory loss beyond the toes with mild to moderate muscle weakness, inaudible arterial and audible venous signals defines class IIb, an immediately threatened limb needing immediate revascularisation. Class IIa has minimal or no sensory loss and no weakness. Class I has audible arterial signals and no neurological deficit. Class III requires profound paralysis and inaudible venous signals. Chronic limb-threatening ischaemia is a chronic condition, not a six-hour history.`,
    },
    {
      id: 'q3',
      question: `A 66-year-old man presents three hours after the sudden onset of a cold, painful right leg. He is diagnosed clinically with acute limb ischaemia. The CT scanner is busy and the vascular registrar will arrive in 40 minutes. What is the most important immediate drug treatment?`,
      options: [
        `Oral aspirin 300 mg`,
        `Intravenous alteplase 0.9 mg/kg`,
        `Subcutaneous enoxaparin 40 mg once daily`,
        `Intravenous unfractionated heparin bolus followed by infusion`,
        `Intravenous dextran 40`,
      ],
      correctAnswer: 3,
      explanation: `Intravenous unfractionated heparin should be given as soon as the diagnosis is made, without waiting for imaging or senior review; it prevents propagation of thrombus into collaterals and distal vessels and can be stopped or reversed before surgery. Systemic alteplase is not used for limb ischaemia and carries high bleeding risk. Prophylactic enoxaparin is too low a dose. Aspirin alone does not prevent propagation adequately. Dextran is obsolete for this purpose.`,
    },
    {
      id: 'q4',
      question: `A 64-year-old diabetic smoker with two years of left calf claudication develops worsening pain in the left leg over twelve hours. The foot is cool, the right foot pulses are also absent, and sensation and movement are normal with an audible ankle arterial Doppler signal. Which feature most strongly favours thrombosis in situ rather than embolism?`,
      options: [
        `Coldness of the foot`,
        `Previous claudication and absent pulses in the opposite leg`,
        `Severe pain`,
        `Audible venous Doppler signal`,
        `Age over 60 years`,
      ],
      correctAnswer: 1,
      explanation: `A history of claudication and reduced or absent pulses in the contralateral limb indicate established atherosclerotic disease with collaterals, strongly favouring thrombosis in situ. Coldness and pain occur in both embolism and thrombosis. An audible venous signal is a sign of viability, not of cause. Age over 60 is common to both groups. Embolism typically affects a previously normal leg, with sudden onset and a normal opposite limb.`,
    },
    {
      id: 'q5',
      question: `A 75-year-old man presents four days after the onset of left leg pain. The leg has fixed, non-blanching mottling to the knee, the calf is hard, the ankle cannot be moved passively, the foot is anaesthetic and neither arterial nor venous Doppler signals are audible. Potassium is 5.8 mmol/L. What is the most appropriate management?`,
      options: [
        `Emergency femoral embolectomy and fasciotomy`,
        `Catheter-directed thrombolysis`,
        `CT angiography to plan bypass`,
        `Heparin infusion and review in 24 hours`,
        `Resuscitation, correction of potassium and primary above-knee or through-knee amputation`,
      ],
      correctAnswer: 4,
      explanation: `Fixed mottling, rigor, anaesthesia and absent venous signals define a Rutherford class III, irreversibly ischaemic limb. Revascularisation would release potassium and myoglobin and risk death without saving function, so resuscitation and primary amputation at a level of viable muscle is correct; a hard calf suggests the level must be above it. Embolectomy, thrombolysis and bypass planning all aim at salvage that is impossible. Waiting on heparin allows sepsis and metabolic deterioration.`,
    },
    {
      id: 'q6',
      question: `Six hours after femoral embolectomy for a class IIb leg, a 60-year-old woman complains of severe calf pain. Dorsalis pedis pulse is palpable. She has numbness in the first web space and pain on passive plantar flexion of the toes. What is the most likely diagnosis?`,
      options: [
        `Re-embolism to the popliteal artery`,
        `Anterior compartment syndrome`,
        `Deep vein thrombosis of the calf`,
        `Superficial peroneal nerve injury from the incision`,
        `Reperfusion hyperkalaemia`,
      ],
      correctAnswer: 1,
      explanation: `Severe pain, pain on passive stretch of the anterior compartment muscles and numbness of the first web space (deep peroneal nerve) after reperfusion indicate anterior compartment syndrome; a palpable pulse does not exclude it. Re-embolism would cause loss of the pulse and a cold foot. Calf DVT does not cause web-space numbness. A groin incision cannot injure the superficial peroneal nerve, which supplies the dorsum, not the first web space. Hyperkalaemia causes arrhythmias, not focal limb signs.`,
    },
    {
      id: 'q7',
      question: `A 72-year-old woman has a Rutherford class IIa right leg ischaemia of five days' duration due to thrombosis of a femoropopliteal prosthetic bypass. She had a haemorrhagic stroke three weeks ago. What is the most appropriate revascularisation approach?`,
      options: [
        `Catheter-directed alteplase thrombolysis`,
        `Systemic intravenous thrombolysis`,
        `Heparin alone indefinitely`,
        `Surgical graft thrombectomy with revision or new bypass`,
        `Primary above-knee amputation`,
      ],
      correctAnswer: 3,
      explanation: `A recent cerebrovascular event, particularly haemorrhagic stroke within two months, is an absolute contraindication to thrombolysis, so surgical thrombectomy with correction of the underlying lesion or a new bypass is appropriate for this salvageable class IIa limb. Catheter-directed and systemic thrombolysis are both contraindicated. Heparin alone leaves the graft occluded and the limb threatened. Amputation is inappropriate for a salvageable limb.`,
    },
    {
      id: 'q8',
      question: `During femoral embolectomy, as the clamps are released, the ECG shows peaked T waves and widening QRS complexes. The anaesthetist reports potassium of 7.2 mmol/L. What is the first drug to give?`,
      options: [
        `Intravenous 10% calcium gluconate`,
        `Intravenous soluble insulin 10 units with 50 mL of 50% glucose`,
        `Nebulised salbutamol 10 mg`,
        `Oral calcium resonium 15 g`,
        `Intravenous furosemide 40 mg`,
      ],
      correctAnswer: 0,
      explanation: `With ECG changes of hyperkalaemia, intravenous calcium gluconate is given first to stabilise the myocardial membrane within minutes; it does not lower potassium. Insulin with glucose and salbutamol shift potassium into cells and follow immediately, but they act more slowly. Calcium resonium acts over hours and has no role in the emergency. Furosemide is ineffective in the acute setting and may worsen volume depletion and kidney injury in rhabdomyolysis.`,
    },
    {
      id: 'q9',
      question: `A 45-year-old man presents with a three-day history of an acutely cold right foot. The leg is Rutherford class IIa. CT angiography shows occlusion of the popliteal artery with no run-off in the tibial vessels and a 3 cm thrombosed aneurysm. What is the best initial strategy?`,
      options: [
        `Femoral embolectomy alone`,
        `Heparin alone and observation`,
        `Primary below-knee amputation`,
        `Immediate femorofemoral crossover bypass`,
        `Catheter-directed thrombolysis to restore tibial outflow, followed by bypass and exclusion of the aneurysm`,
      ],
      correctAnswer: 4,
      explanation: `Thrombosed popliteal aneurysms typically occlude the tibial outflow with repeated small emboli, leaving no target for bypass. In a class IIa limb, catheter-directed thrombolysis can restore outflow, after which bypass with exclusion of the aneurysm gives the best results. Embolectomy alone leaves the aneurysm and rarely clears chronic emboli. Heparin alone risks limb loss. Amputation is premature for a salvageable limb. A crossover bypass treats iliac, not popliteal, disease.`,
    },
    {
      id: 'q10',
      question: `A 55-year-old man undergoes four-compartment fasciotomy through two incisions after revascularisation. The next day, the deep posterior compartment is still tense and he has numbness of the sole. Which step was most likely omitted?`,
      options: [
        `Opening the lateral compartment along the fibula`,
        `Opening the anterior compartment fascia`,
        `Detaching soleus from the tibia to open the deep posterior compartment`,
        `Opening the fascia over gastrocnemius`,
        `Excising skin edges to lengthen the lateral incision`,
      ],
      correctAnswer: 2,
      explanation: `The deep posterior compartment lies beneath soleus and is entered through the medial incision by detaching soleus from the posterior border of the tibia; it is the compartment most often incompletely released. Numbness of the sole reflects tibial nerve compromise in this compartment. The anterior and lateral compartments are opened through the lateral incision and do not contain the tibial nerve. Opening the gastrocnemius fascia releases only the superficial posterior compartment.`,
    },
    {
      id: 'q11',
      question: `An 80-year-old woman with heart failure and recent myocardial infarction has a Rutherford class IIb left leg due to a common femoral embolus. She is considered unfit for general anaesthesia. What is the most appropriate management?`,
      options: [
        `Femoral embolectomy under local anaesthesia with anaesthetic monitoring`,
        `Catheter-directed thrombolysis over 48 hours`,
        `Heparin alone, because she is too unwell for surgery`,
        `Primary above-knee amputation under spinal anaesthesia`,
        `Elective CT angiography and bypass in one week`,
      ],
      correctAnswer: 0,
      explanation: `Common femoral embolectomy can be performed under local anaesthesia, making salvage possible in frail patients; a class IIb limb needs immediate revascularisation. Thrombolysis takes 24–48 hours, too long for an immediately threatened limb, and recent MI increases bleeding risks. Heparin alone would likely lead to limb loss. Primary amputation is for irreversible limbs. Delaying a week would convert the limb to class III.`,
    },
    {
      id: 'q12',
      question: `A trainee assesses a cold leg with a hand-held Doppler and reports a "good arterial signal" at the ankle. The senior notes the signal is low-pitched, continuous, varies with breathing and augments on squeezing the calf. What is the signal most likely to represent?`,
      options: [
        `A normal triphasic arterial signal`,
        `A monophasic arterial signal distal to stenosis`,
        `The examiner's own digital pulse`,
        `A venous signal`,
        `Collateral arterial flow`,
      ],
      correctAnswer: 3,
      explanation: `A low-pitched, continuous signal varying with respiration and augmented by calf compression is venous. Mistaking it for arterial flow under-grades the severity of ischaemia. Arterial signals, whether triphasic, biphasic or monophasic, are pulsatile and synchronous with the patient's heartbeat. The examiner's own pulse would be pulsatile and synchronous with the examiner's pulse. Collateral arterial flow is also pulsatile. Correct interpretation is essential for the Rutherford classification.`,
    },
    {
      id: 'q13',
      question: `A 68-year-old woman is admitted with bilateral cold, mottled legs, absent femoral pulses on both sides and weakness of both legs. She is in atrial fibrillation. Her reflexes and sphincters are normal. What is the most likely diagnosis?`,
      options: [
        `Acute cauda equina syndrome`,
        `Bilateral popliteal emboli`,
        `Saddle embolus of the aortic bifurcation`,
        `Phlegmasia cerulea dolens`,
        `Low cardiac output state`,
      ],
      correctAnswer: 2,
      explanation: `Bilateral cold, mottled legs with absent femoral pulses in a patient with atrial fibrillation indicate a saddle embolus at the aortic bifurcation, treated by bilateral femoral embolectomy. Cauda equina causes neurological signs with warm, well-pulsed legs. Popliteal emboli spare the femoral pulses. Phlegmasia causes swollen, blue legs with venous thrombosis. Low cardiac output causes cool limbs with weak, rather than absent, pulses and signs of shock.`,
    },
    {
      id: 'q14',
      question: `A 52-year-old man had embolectomy for an acute embolus 12 hours ago. His urine is dark brown, dipstick shows 3+ blood, but microscopy shows no red cells. Creatine kinase is 48,000 units/L. Which immediate measure is most important?`,
      options: [
        `Intravenous mannitol as first-line treatment`,
        `Restriction of fluids to prevent heart failure`,
        `Urgent renal biopsy`,
        `Oral sodium bicarbonate tablets`,
        `Intravenous crystalloid to achieve a high urine output, with monitoring of potassium and renal function`,
      ],
      correctAnswer: 4,
      explanation: `Dark urine positive for blood without red cells, with a very high creatine kinase, indicates myoglobinuria. Vigorous intravenous crystalloid to maintain a high urine output is the key preventive measure against acute kidney injury, with close monitoring of potassium and renal function. Mannitol and alkalinisation are of unproven benefit and are not first-line. Fluid restriction worsens renal injury unless there is significant heart failure. Renal biopsy has no role.`,
    },
    {
      id: 'q15',
      question: `A 60-year-old man has a 21-day history of worsening right leg rest pain with a Rutherford class I limb. Angiography shows superficial femoral artery occlusion with good collaterals. Based on the STILE trial, which approach is preferred?`,
      options: [
        `Catheter-directed thrombolysis`,
        `Surgical revascularisation`,
        `Primary amputation`,
        `Mechanical thrombectomy alone without treating the underlying lesion`,
        `Systemic thrombolysis`,
      ],
      correctAnswer: 1,
      explanation: `The STILE trial showed that for ischaemia of more than 14 days surgery was more effective than thrombolysis, while thrombolysis was better for shorter histories. A three-week history with chronic features favours surgical revascularisation, such as bypass. Catheter-directed thrombolysis is less effective for older occlusions. Mechanical thrombectomy without treating the lesion will fail. Systemic thrombolysis is not used, and amputation is inappropriate for a viable limb.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old woman develops an acute cold left leg three weeks after delivery. She has breathlessness and an enlarged heart on chest X-ray. Echocardiography shows a dilated, poorly contracting left ventricle with apical thrombus. What is the most likely underlying cause?`,
      options: [
        `Rheumatic mitral stenosis`,
        `Infective endocarditis`,
        `Atrial myxoma`,
        `Peripartum cardiomyopathy`,
        `Antiphospholipid syndrome`,
      ],
      correctAnswer: 3,
      explanation: `Heart failure with a dilated, poorly contracting left ventricle in the weeks after delivery is typical of peripartum cardiomyopathy, which predisposes to ventricular thrombus and arterial embolism and is relatively common in parts of Nigeria. Rheumatic mitral stenosis produces left atrial thrombus with a normal-sized, normally contracting ventricle. Endocarditis shows vegetations. A myxoma is a mass in the atrium. Antiphospholipid syndrome causes thrombosis but does not produce dilated cardiomyopathy.`,
    },
    {
      id: 'q17',
      question: `A 65-year-old man with atrial fibrillation had successful femoral embolectomy for embolic leg ischaemia. Echocardiography shows no valve disease. What is the most appropriate long-term secondary prevention?`,
      options: [
        `Long-term oral anticoagulation, such as warfarin or a direct oral anticoagulant`,
        `Aspirin 75 mg daily alone`,
        `Clopidogrel 75 mg daily alone`,
        `Three months of low molecular weight heparin, then no treatment`,
        `No anticoagulation, because the embolus has been removed`,
      ],
      correctAnswer: 0,
      explanation: `Embolic limb ischaemia from atrial fibrillation needs long-term oral anticoagulation to prevent recurrent limb and cerebral emboli; a direct oral anticoagulant is suitable without mitral stenosis or mechanical valve, otherwise warfarin. Antiplatelet drugs alone are much less effective at preventing cardioembolism. A short course of heparin leaves the source untreated. Removing the embolus does not remove the cause, and recurrence without anticoagulation is common.`,
    },
    {
      id: 'q18',
      question: `A 40-year-old man has acute limb ischaemia. Thrombolysis is being considered. Which of the following is an absolute contraindication?`,
      options: [
        `Age over 75 years`,
        `Diabetic haemorrhagic retinopathy`,
        `Gastrointestinal bleeding within the previous 10 days`,
        `Cardiopulmonary resuscitation 3 weeks ago`,
        `Blood pressure of 170/100 mmHg`,
      ],
      correctAnswer: 2,
      explanation: `Recent gastrointestinal bleeding, within 10 days, is an absolute contraindication to thrombolysis because of the high risk of recurrent major bleeding. Diabetic haemorrhagic retinopathy is a relative contraindication. CPR within 10 days is relative, and three weeks ago is outside that window. Uncontrolled hypertension above 180/110 mmHg is relative, and 170/100 mmHg is below that threshold. Age alone is not an absolute contraindication, though it raises bleeding risk.`,
    },
    {
      id: 'q19',
      question: `A 63-year-old man develops a sudden cold, pale, painful left hand with absent radial and ulnar pulses but full sensation and movement. He is in atrial fibrillation. What is the most appropriate management?`,
      options: [
        `Heparin alone, because the hand is viable and collaterals are good`,
        `Catheter-directed thrombolysis of the subclavian artery`,
        `Axillary artery bypass`,
        `Primary below-elbow amputation`,
        `Heparin followed by brachial embolectomy under local anaesthesia`,
      ],
      correctAnswer: 4,
      explanation: `Upper limb emboli usually lodge at the brachial bifurcation. Although collaterals often keep the hand viable, heparin alone leaves many patients with forearm claudication and hand dysfunction, so heparin followed by brachial embolectomy under local anaesthesia is standard. Thrombolysis of the subclavian is unnecessary for a brachial embolus and carries bleeding risk. Bypass is for occlusive disease, not embolism. Amputation is unjustified in a viable hand.`,
    },
    {
      id: 'q20',
      question: `After femoral embolectomy, there is good back-bleeding from the superficial femoral artery and no further clot is retrieved, but the foot remains cool with no Doppler signals. What is the most appropriate next step?`,
      options: [
        `Close the arteriotomy and observe overnight`,
        `On-table completion angiography to assess the tibial run-off`,
        `Immediate primary below-knee amputation`,
        `Start oral warfarin and transfer to the ward`,
        `Systemic intravenous alteplase`,
      ],
      correctAnswer: 1,
      explanation: `Back-bleeding may come from collaterals, and a cool foot without Doppler signals suggests residual clot in the tibial vessels. On-table completion angiography identifies residual thrombus or an underlying lesion, guiding selective tibial embolectomy, intraoperative thrombolysis or bypass. Closing and observing accepts failure. Amputation is premature. Warfarin does not restore flow. Systemic alteplase is not used; intraoperative thrombolysis, if needed, is given locally.`,
    },
    {
      id: 'q21',
      question: `A 35-year-old man has a swollen, blue, painful left leg two days after a long road journey. Arterial pulses are difficult to feel because of oedema, venous Doppler signals are absent, and duplex shows extensive iliofemoral venous thrombosis with patent arteries. What is the diagnosis?`,
      options: [
        `Acute arterial embolism`,
        `Thrombosed popliteal aneurysm`,
        `Acute compartment syndrome from trauma`,
        `Cellulitis`,
        `Phlegmasia cerulea dolens`,
      ],
      correctAnswer: 4,
      explanation: `A swollen, blue, painful leg with extensive iliofemoral venous thrombosis and patent arteries is phlegmasia cerulea dolens, which can lead to venous gangrene. Treatment is anticoagulation, elevation, and venous thrombectomy or catheter-directed thrombolysis in severe cases. Arterial embolism and popliteal aneurysm thrombosis cause pale, cold, unswollen legs. Compartment syndrome needs trauma or reperfusion. Cellulitis causes red, hot, swollen skin without venous occlusion.`,
    },
    {
      id: 'q22',
      question: `A 59-year-old man has a 12-hour history of Rutherford class IIa left leg ischaemia. He has no contraindication to thrombolysis. CT angiography shows thrombosis of a superficial femoral artery stent with patent tibial run-off. A catheter laboratory is available. What is a suitable first-line option?`,
      options: [
        `Primary above-knee amputation`,
        `Heparin alone for six weeks`,
        `Catheter-directed thrombolysis with treatment of the underlying stenosis`,
        `Systemic intravenous streptokinase`,
        `Lumbar sympathectomy`,
      ],
      correctAnswer: 2,
      explanation: `For a class IIa limb with recent stent thrombosis and no contraindication, catheter-directed thrombolysis or mechanical thrombectomy, followed by treatment of the underlying lesion, is a valid first-line choice supported by the Rochester, STILE and TOPAS trials. Amputation is inappropriate for a salvageable limb. Heparin alone does not restore flow. Systemic streptokinase is ineffective and dangerous. Sympathectomy has no role in acute ischaemia.`,
    },
    {
      id: 'q23',
      question: `A 22-year-old woman has an acute cold right leg with no cardiac history. Femoral embolectomy retrieves a gelatinous, friable material. What should be done with the retrieved material?`,
      options: [
        `Send for histology, as atrial myxoma is possible`,
        `Discard, because emboli are always thrombus`,
        `Send only for bacterial culture`,
        `Send for thrombophilia testing`,
        `Freeze for future genetic analysis`,
      ],
      correctAnswer: 0,
      explanation: `Gelatinous, friable embolic material in a young patient without a cardiac history raises the possibility of atrial myxoma, which is confirmed by histology; every embolectomy specimen should be examined. Discarding it may miss the diagnosis and the chance to remove the tumour before further emboli. Culture alone suits suspected endocarditis but would not identify myxoma. Thrombophilia testing is done on blood, not emboli. Freezing for genetics is not standard.`,
    },
    {
      id: 'q24',
      question: `A 50-year-old man from a rural area presents to a district hospital without CT or a vascular surgeon. He has a four-hour history of a Rutherford class IIb right leg from a femoral embolus. The nearest vascular centre is eight hours away. The general surgeon has trained in embolectomy, and catheters are available. What is the most appropriate management?`,
      options: [
        `Transfer immediately without starting heparin`,
        `Heparin and observation for 24 hours before deciding`,
        `Await duplex ultrasound from the regional centre`,
        `Heparin and immediate femoral embolectomy by the local surgeon, with fasciotomy if indicated`,
        `Primary above-knee amputation`,
      ],
      correctAnswer: 3,
      explanation: `A class IIb limb needs immediate revascularisation, and an eight-hour transfer would likely make it irreversible. A trained general surgeon can perform femoral embolectomy, ideally with on-table angiography, and should consider fasciotomy. Transfer without heparin and delay allows clot propagation. Observing or awaiting imaging wastes the window of salvage. Primary amputation is for irreversible limbs. Heparin should be started at first contact in every case.`,
    },
    {
      id: 'q25',
      question: `Which statement best describes the effect of unfractionated heparin in acute limb ischaemia?`,
      options: [
        `It dissolves the existing embolus within hours`,
        `It prevents propagation of thrombus and further embolism but does not dissolve existing clot`,
        `It should be withheld until after CT angiography`,
        `It is contraindicated before surgery because it cannot be reversed`,
        `It is preferred to low molecular weight heparin mainly because it causes less bleeding`,
      ],
      correctAnswer: 1,
      explanation: `Heparin acts through antithrombin to prevent thrombus propagation into collaterals and distal vessels and to reduce further embolism; it does not lyse existing clot, which requires thrombolysis or removal. It should be started immediately, not after imaging. Unfractionated heparin is preferred because it acts immediately, is short-acting and is reversible with protamine, not because it causes less bleeding. It is not contraindicated before surgery.`,
    },
  ],
};

export default article;
