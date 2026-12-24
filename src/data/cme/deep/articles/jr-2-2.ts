import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Damage Control Surgery and Damage Control Resuscitation',
  overview: `Haemorrhage is the leading cause of potentially preventable death after injury. Most patients who bleed to death do so within the first few hours, often before they reach an operating theatre, and many of those who reach theatre die not because the surgeon failed to find the bleeding vessel but because their physiology collapsed while a long, technically perfect operation was in progress. Damage control is the answer to that observation. It is a strategy, not an operation: the surgeon deliberately abandons the goal of complete anatomical repair at the first operation and replaces it with the narrower goal of keeping the patient alive, by stopping surgical bleeding, containing contamination and getting out of theatre quickly so that the intensive care team can restore physiology. Definitive repair is deferred until the patient can tolerate it.

Damage control surgery (DCS) is inseparable from damage control resuscitation (DCR). DCR is the resuscitation strategy that begins at the roadside or in the emergency department and continues through theatre and the intensive care unit (ICU). Its components are rapid control of external bleeding, permissive hypotension until haemorrhage is controlled, restriction of crystalloid and colloid, early use of blood and blood products in balanced ratios, early tranexamic acid, correction of hypocalcaemia, prevention and active treatment of hypothermia, and rapid transfer to definitive haemorrhage control. When DCR is done well, fewer patients reach the physiological extremes that force the surgeon into an abbreviated operation; when DCS is done well, the patient leaves theatre before those extremes become irreversible.

For the Nigerian surgical trainee the subject is not theoretical. Road traffic crashes, particularly those involving commercial motorcycles and long-distance vehicles, interpersonal violence, gunshot and blast injuries from armed robbery, communal conflict and insurgency, and falls from height produce a steady stream of exsanguinating patients. They frequently arrive late, without prehospital care, cold and acidotic, in hospitals where blood is scarce, where platelets and cryoprecipitate may be unavailable at night, and where ICU beds are few. These are exactly the circumstances in which the principles of damage control matter most, and in which they must be adapted intelligently rather than copied from protocols written for well-resourced trauma centres.

This lecture covers the definition and history of damage control, the epidemiology of traumatic haemorrhage, the pathophysiology of the lethal triad and of trauma-induced coagulopathy, the selection of patients, the components of damage control resuscitation with their evidence base, monitoring and laboratory guidance, the phases of damage control surgery, operative techniques in the abdomen, chest, pelvis and limbs, temporary abdominal closure and abdominal compartment syndrome, the ICU phase and planned re-operation, complications, special patient groups, and practice in resource-limited settings. The examiner at Part I level expects you to understand the physiology that underpins every decision; the consultant at the bedside expects you to recognise early which patient is heading for damage control and to say so before it is too late.`,
  learningObjectives: [
    'Define damage control surgery and damage control resuscitation, and trace their historical development from abdominal packing to modern haemostatic resuscitation',
    'Explain the pathophysiology of the lethal triad, the place of hypocalcaemia, and the mechanisms of acute traumatic coagulopathy and trauma-induced coagulopathy',
    'Identify anatomical, physiological and logistical indications for choosing a damage control strategy, ideally before or within the first minutes of operation',
    'Describe the components of damage control resuscitation, including permissive hypotension, balanced transfusion, tranexamic acid, calcium replacement and massive transfusion protocols, with their supporting evidence',
    'Outline the phases of damage control surgery and the operative techniques for haemorrhage and contamination control in the abdomen, chest, pelvis and extremities',
    'Recognise and manage abdominal compartment syndrome, choose an appropriate temporary abdominal closure, and plan staged definitive repair and fascial closure',
    'Anticipate and manage the complications of damage control, including re-bleeding, missed injury, enteroatmospheric fistula and transfusion-related problems',
    'Adapt damage control principles to children, older adults, pregnant women and resource-limited Nigerian hospitals'
  ],
  sections: [
    {
      title: 'Definitions and Historical Development',
      content: `Damage control is a term borrowed from the navy, where it describes the measures taken to keep a damaged ship afloat so that it can return to port for repair. Applied to surgery, it means a staged approach to the critically injured patient in which the first operation is abbreviated and limited to what is necessary for survival, followed by physiological restoration in the ICU and later definitive repair.

The key concepts and terms used throughout this lecture are summarised below.

| Term | Meaning |
|---|---|
| Damage control surgery | Abbreviated operation to control bleeding and contamination, followed by ICU resuscitation and planned re-operation |
| Damage control resuscitation | Haemostatic resuscitation strategy aimed at preventing and reversing the lethal triad from the point of injury |
| Lethal triad | Hypothermia, acidosis and coagulopathy, which reinforce one another |
| Lethal diamond | The triad with hypocalcaemia added as a fourth, reversible driver |
| Massive transfusion | Commonly 10 or more units of red cells in 24 hours; dynamic definitions use 3 or more units in 1 hour |
| Ground zero | The prehospital and emergency department phase of damage control |
| Planned re-look | Scheduled return to theatre once physiology is restored, usually within 24–72 hours |`,
      subsections: [
        {
          title: 'From packing to a formal strategy',
          content: `In 1908 Pringle described compression of the hepatoduodenal ligament to arrest bleeding from the injured liver, the manoeuvre that still carries his name, and packing of liver injuries was practised in the early twentieth century; Halsted later advocated placing protective sheets beneath packs so that removal did not restart bleeding. Packing fell out of favour after experience in the Second World War suggested it caused sepsis and re-bleeding, and for several decades the doctrine was complete definitive repair at the first operation.

In 1983 Stone and colleagues in Atlanta described patients who developed a major coagulopathy during laparotomy. They abandoned the operation, packed the abdomen, corrected the coagulopathy and returned later, with better survival than the historical expectation. Through the 1980s further reports of planned re-operation followed. In 1993 Rotondo, Schwab and colleagues in Philadelphia gave the strategy its name and its three-phase structure in their paper on exsanguinating penetrating abdominal injury. In the subgroup of patients with a major vascular injury and two or more visceral injuries, survival with damage control was 77% compared with 11% after definitive laparotomy. Although retrospective and small, this paper changed practice worldwide.`
        },
        {
          title: 'The evolution of damage control resuscitation',
          content: `During the 1990s and early 2000s it became clear that the resuscitation given around the operation was as important as the operation itself. Large volumes of crystalloid, then standard practice, diluted clotting factors, worsened acidosis, caused hypothermia when given cold, produced tissue oedema and drove abdominal compartment syndrome. Military experience in Iraq and Afghanistan, together with civilian observational data, led to the concept of damage control resuscitation: permissive hypotension, early plasma and platelets with red cells, minimal crystalloid and early haemostatic adjuncts.

Two landmark trials anchored this approach. CRASH-2 (2010) showed that tranexamic acid reduced all-cause mortality in bleeding trauma patients when given early. PROPPR (2015) compared plasma, platelet and red cell ratios of 1:1:1 with 1:1:2 and found no difference in overall mortality at 24 hours or 30 days, but fewer deaths from exsanguination at 24 hours and more patients achieving haemostasis in the 1:1:1 group. Modern practice therefore combines early haemostatic resuscitation with selective, rather than reflex, use of abbreviated surgery.`
        },
        {
          title: 'Damage control as a mindset',
          content: `Damage control has since been extended beyond the abdomen to the chest, the pelvis, peripheral vessels, long bone fractures (damage control orthopaedics), the brain (decompressive craniectomy), and to non-trauma emergencies such as ruptured aortic aneurysm, severe intra-abdominal sepsis, mesenteric ischaemia and massive obstetric haemorrhage.

The unifying idea is simple: when the patient's physiology is failing, do the minimum operation necessary to stop the processes that will kill them in the next few hours, restore physiology, then come back. It is a judgement made by a team, and it should be made early. A surgeon who decides on damage control only after two hours of attempted repair, with the patient at 33°C and oozing from every surface, has missed the point of the strategy.`
        }
      ]
    },
    {
      title: 'Epidemiology of Traumatic Haemorrhage',
      content: `Injury causes several million deaths worldwide each year, and the World Health Organization estimates that more than a million of these are due to road traffic crashes alone, with the highest road traffic death rates in low-income countries and in the African region. Road traffic injury is the leading cause of death in children and young adults aged 5–29 years. Haemorrhage accounts for a large share of early trauma deaths, second only to traumatic brain injury overall, and it is the most common cause of death that is considered potentially preventable.

The timing of death after injury has been described as a trimodal distribution: immediate deaths at the scene from unsurvivable injury, early deaths in the first hours mainly from haemorrhage and brain injury, and late deaths days to weeks later from sepsis and multi-organ failure. Modern trauma systems have altered this pattern, but the early peak of haemorrhagic death remains the main target of damage control resuscitation, while the late peak is influenced by how resuscitation and surgery were conducted in the first hours.`,
      subsections: [
        {
          title: 'The Nigerian and West African picture',
          content: `In Nigeria and across West Africa, road traffic crashes are the dominant mechanism of serious injury presenting to teaching hospitals, with commercial motorcycle crashes particularly prominent in urban and peri-urban areas. Gunshot wounds from armed robbery, kidnapping, communal clashes, banditry and insurgency, stab wounds, machete injuries and blast injuries contribute a large proportion of penetrating trauma. Published single-centre series from Nigerian teaching hospitals consistently describe young male patients, delayed presentation, transport by private car or commercial vehicle rather than ambulance, and limited prehospital care.

Several system factors shape outcomes. Formal emergency medical services cover only part of the country; many patients are first taken to private clinics or general hospitals before referral. Blood supply depends heavily on family replacement donors and commercial sources in many centres, and the national blood service does not yet meet estimated needs. Component therapy is unevenly available: packed cells and fresh frozen plasma are obtainable in most tertiary centres, but platelet concentrates and cryoprecipitate are often limited. ICU capacity is small relative to the population, and the cost of care is frequently borne out of pocket, which delays investigations and operation. All of these increase the number of patients who arrive with established physiological exhaustion.`
        },
        {
          title: 'Who needs damage control?',
          content: `Only a minority of trauma laparotomies require a damage control approach. In civilian trauma centres reported rates vary widely, and several centres have reported a fall in the use of abbreviated laparotomy after adopting damage control resuscitation, because fewer patients reach the physiological limits that mandate it. Overuse has its own cost: an open abdomen carries a substantial risk of fistula, infection, prolonged ICU stay and ventral hernia.

The patients most likely to need damage control are those with penetrating truncal injury and shock, high-energy blunt injury with combined solid organ, pelvic and vascular injuries, major hepatic and retrohepatic venous injury, major pelvic fracture with haemodynamic instability, and patients who have already received large transfusions. In resource-limited hospitals the threshold is effectively lower, because the time a patient can survive an operation depends not only on their injuries but on the blood, warming and anaesthetic support available.`
        }
      ]
    },
    {
      title: 'Pathophysiology: Lethal Triad and Coagulopathy',
      content: `The physiological basis of damage control is the lethal triad of hypothermia, acidosis and coagulopathy. Each component impairs the others and each is made worse by prolonged operation and by conventional crystalloid resuscitation. Together they form a vicious cycle that, once established, becomes irreversible. Hypocalcaemia has been added in recent years as a fourth element (the lethal diamond), because ionised calcium falls early after injury and further with transfusion, and low calcium impairs both coagulation and cardiac contractility.

| Component | Main causes in trauma | Key consequences |
|---|---|---|
| Hypothermia | Exposure, cold fluids, open cavities, anaesthesia, reduced heat production in shock | Slowed coagulation enzymes, platelet dysfunction, arrhythmia, left shift of oxyhaemoglobin curve |
| Acidosis | Tissue hypoperfusion and anaerobic metabolism, chloride load from saline, citrate in stored blood | Reduced clotting factor activity, myocardial depression, vasodilatation, poor catecholamine response |
| Coagulopathy | Acute traumatic coagulopathy, dilution, consumption, hypothermia, acidosis, hyperfibrinolysis | Diffuse non-surgical bleeding, need for more transfusion, further dilution |
| Hypocalcaemia | Shock, citrate binding in transfused products, dilution | Impaired clotting (calcium is factor IV), hypotension, reduced contractility |`,
      subsections: [
        {
          title: 'Hypothermia',
          content: `In trauma, hypothermia is defined more conservatively than in accidental cold exposure, because the injured patient tolerates it far worse. A commonly used trauma grading is mild 34–36°C, moderate 32–34°C and severe below 32°C. Older series reported very high mortality in trauma patients whose core temperature fell below 32°C, and even mild hypothermia is associated with increased blood loss and mortality.

Heat is lost by radiation, convection, conduction and evaporation. The injured patient is undressed for examination, lies on a cold trolley, receives fluids from bags stored at room temperature or straight from the blood fridge at about 4°C, and in theatre has an open abdomen or chest from which heat and water evaporate rapidly. At the same time shock reduces heat production and general anaesthesia abolishes shivering and causes vasodilatation. Each unit of cold blood given rapidly lowers core temperature further.

Coagulation proteases are enzymes and their activity falls as temperature falls; platelet adhesion and aggregation are also impaired. Standard laboratory tests are performed at 37°C and therefore underestimate the coagulopathy of the cold patient, a point frequently examined. Hypothermia also causes arrhythmias, reduced cardiac output, impaired oxygen release to tissues and increased infection risk. Prevention is far easier than treatment: warm the room, cover the patient, warm every fluid and blood product, and use forced-air warming from arrival.`
        },
        {
          title: 'Acidosis',
          content: `Haemorrhagic shock reduces oxygen delivery below tissue demand. Cells switch to anaerobic glycolysis and produce lactate; the result is a metabolic acidosis with a raised anion gap. Large volumes of 0.9% sodium chloride add a hyperchloraemic, normal anion gap acidosis on top. Stored red cells are themselves acidic and contain citrate and lactate.

Acidosis reduces the activity of coagulation factor complexes; experimental work shows that the activity of the factor Xa and Va complex falls markedly as pH falls towards 7.2 and below. Acidosis also depresses myocardial contractility, reduces the response to catecholamines, predisposes to arrhythmia and causes vasodilatation. Base deficit and lactate are the most useful markers of the severity of shock and of the adequacy of resuscitation, and the trend over the first hours is more informative than a single value.

Acidosis must be corrected by restoring perfusion: stopping the bleeding and replacing volume with blood. Sodium bicarbonate does not address the cause, generates carbon dioxide that must be ventilated off, can worsen intracellular acidosis and lowers ionised calcium. It is not a routine part of trauma resuscitation, though some clinicians use it for severe acidaemia with haemodynamic compromise, particularly with hyperkalaemia.`
        },
        {
          title: 'Coagulopathy and the vicious cycle',
          content: `Coagulopathy in the bleeding trauma patient has several causes. Some are present at arrival (acute traumatic coagulopathy, discussed in the next section) and others are produced by treatment: dilution of clotting factors and platelets by crystalloid, colloid and red cells alone; consumption at sites of tissue injury; hypothermia; acidosis; hypocalcaemia; and fibrinolysis.

The cycle runs as follows. Bleeding causes shock, shock causes acidosis and reduced heat production, the patient is exposed and given cold fluids, hypothermia and acidosis impair coagulation, coagulopathy causes more bleeding, and more bleeding means more fluid and more cold blood. A long operation adds evaporative heat loss and further transfusion. The practical point is that the surgeon cannot fix diffuse coagulopathic bleeding with sutures. The only way out is to stop the surgical bleeding quickly, close temporarily and correct the physiology, which is precisely the damage control sequence.`
        },
        {
          title: 'Trauma-induced coagulopathy: overview',
          content: `Until the early 2000s, coagulopathy after injury was regarded as iatrogenic, the result of dilution and hypothermia. In 2003 Brohi and colleagues in London showed that about a quarter of severely injured patients already had prolonged clotting times on arrival in the emergency department, before significant fluid administration, and that these patients had a much higher mortality than those with normal coagulation. This endogenous process is called acute traumatic coagulopathy (ATC), also termed acute coagulopathy of trauma shock. The broader term trauma-induced coagulopathy (TIC) includes both the endogenous process and the later contributions of dilution, hypothermia, acidosis and consumption.`
        },
        {
          title: 'Mechanisms of acute traumatic coagulopathy',
          content: `ATC requires the combination of tissue injury and shock; tissue injury alone produces relatively little. The mechanisms are still being clarified, but the main elements are:

- Activation of the protein C pathway: hypoperfusion stimulates thrombomodulin on the endothelium, which binds thrombin and activates protein C. Activated protein C inactivates factors Va and VIIIa (anticoagulation) and inhibits plasminogen activator inhibitor 1 (promoting fibrinolysis).
- Endothelial glycocalyx shedding: shock and catecholamines damage the glycocalyx, releasing heparin-like substances (autoheparinisation) and increasing capillary leak.
- Fibrinogen depletion: fibrinogen is the first factor to fall to critical levels in major haemorrhage; low fibrinogen on arrival predicts transfusion and death.
- Hyperfibrinolysis: release of tissue plasminogen activator after injury and shock leads, in a subset of patients, to rapid clot breakdown with very high mortality. Other patients show fibrinolysis shutdown, which is associated with later thrombosis and organ failure.
- Platelet dysfunction: platelet counts may be normal but platelet function is impaired early after major injury.

Traumatic brain injury adds release of tissue factor and brain phospholipids and is particularly associated with coagulopathy.`
        },
        {
          title: 'Clinical recognition',
          content: `Clinically, coagulopathy is suspected when there is oozing from wound edges, cannula sites and raw surfaces, when packs soak through despite control of named vessels, and when the field looks wet without a single bleeding point. In the laboratory, a prothrombin time ratio or INR above about 1.2–1.5, a low fibrinogen (below 1.5–2 g/L), a falling platelet count, and abnormal viscoelastic test parameters confirm it.

Standard tests have important limitations. They are performed on plasma at 37°C, so they do not reflect hypothermia or platelet function, and results often take 30–60 minutes to return, by which time the patient's state has changed. Viscoelastic tests on whole blood, such as thromboelastography (TEG) and rotational thromboelastometry (ROTEM), give results within 10–15 minutes and distinguish fibrinogen deficiency, factor deficiency, platelet dysfunction and hyperfibrinolysis. Where they are unavailable, which is common in Nigerian hospitals, the clinician relies on the clinical picture, simple bedside tests such as whole blood clotting time in a plain glass tube, and empirical ratio-based transfusion.`
        },
        {
          title: 'Implications for treatment',
          content: `The recognition of ATC changed resuscitation in three ways. First, the coagulopathy is present early, so plasma and fibrinogen must be given early rather than after a fixed number of red cell units. Second, crystalloid and colloid worsen it by dilution and should be minimised. Third, fibrinolysis is an early, treatable component, which is the rationale for giving tranexamic acid as soon as possible after injury. These three changes form the core of haemostatic resuscitation, described in the next sections.`
        }
      ]
    },
    {
      title: 'Selecting Patients for Damage Control',
      content: `The decision to perform damage control should be made as early as possible, ideally before the incision or within the first few minutes of the laparotomy, based on the injury pattern, the physiology and the resources available. Waiting for the lethal triad to become fully established before switching strategy wastes the window in which the patient can still be rescued. The decision is shared between surgeon and anaesthetist, and should be stated aloud to the whole team.`,
      subsections: [
        {
          title: 'Physiological triggers',
          content: `Several physiological thresholds are widely quoted as indications to abbreviate the operation. They are guides, not absolute rules, and the trend matters more than any single value.

| Parameter | Commonly quoted trigger |
|---|---|
| Core temperature | Below 35°C |
| Arterial pH | Below 7.2–7.25 |
| Base deficit | Worse than −8 to −15 mmol/L, or worsening |
| Serum lactate | Above about 5 mmol/L |
| Coagulation | PT or aPTT more than 1.5 times normal, or clinical non-surgical bleeding |
| Transfusion | 10 or more units of red cells, or a rapid ongoing requirement |
| Haemodynamics | Persistent hypotension or need for vasopressors despite resuscitation |
| Operating time | Projected repair time beyond about 60–90 minutes |`
        },
        {
          title: 'Anatomical and injury-pattern triggers',
          content: `Certain injuries predict that definitive repair will take too long or will not be possible at the first operation:

- Major vascular injury combined with two or more visceral injuries, the group in which Rotondo's original series showed the largest benefit.
- Inaccessible major venous injury, such as retrohepatic inferior vena cava or juxtahepatic venous injury, or a deep pelvic venous injury.
- High-grade liver injury requiring packing.
- Combined abdominal and pelvic or thoracic haemorrhage requiring more than one cavity to be addressed.
- Pancreaticoduodenal injury that would otherwise require complex resection.
- Injuries that need a non-operative adjunct such as angioembolisation to complete haemorrhage control.
- Inability to close the abdomen without tension because of visceral oedema, or a raised peak airway pressure on attempted closure.`
        },
        {
          title: 'Logistical and resource triggers',
          content: `Damage control is also indicated when the environment rather than the injury limits what can be done. Examples include a mass casualty event in which theatre time must be shared, exhaustion of blood supply, the absence of specialist expertise (a general surgeon facing a complex vascular or hepatic injury in a district hospital), and the need to transfer the patient to a higher level of care. In these settings an abbreviated operation with packing and temporary closure, followed by transfer once the patient is stable enough to move, may be the best available option. The receiving centre must be contacted early and the operative findings documented clearly.`
        },
        {
          title: 'Predicting massive transfusion',
          content: `Early recognition of the patient who will need massive transfusion allows the massive transfusion protocol to be activated before the blood bank is overwhelmed. The Assessment of Blood Consumption (ABC) score uses four variables, each scoring one point: penetrating mechanism, systolic blood pressure 90 mmHg or less, heart rate 120 beats per minute or more, and a positive FAST scan. A score of two or more predicts the need for massive transfusion and is a common activation trigger. The shock index (heart rate divided by systolic blood pressure) above 1 also identifies patients with significant haemorrhage. Neither tool replaces clinical judgement; an experienced clinician's gestalt that a patient is bleeding heavily is a valid trigger in its own right.`
        }
      ]
    },
    {
      title: 'Damage Control Resuscitation: Principles',
      content: `Damage control resuscitation is a bundle of interventions applied together. Its aim is to keep the patient alive until haemorrhage is controlled, while avoiding the harms of traditional large-volume crystalloid resuscitation. It starts at the point of injury and continues into theatre and the ICU. The elements are listed here and discussed in detail below.

1. Control external bleeding immediately: direct pressure, wound packing, tourniquets for limb haemorrhage and a pelvic binder for suspected pelvic fracture.
2. Permissive hypotension until surgical or radiological haemorrhage control, except in traumatic brain injury.
3. Minimise crystalloid and avoid synthetic colloids.
4. Haemostatic resuscitation with early red cells, plasma and platelets in balanced ratios, or whole blood.
5. Tranexamic acid as early as possible and within 3 hours of injury.
6. Monitor and replace ionised calcium.
7. Prevent and treat hypothermia.
8. Rapid transfer to definitive haemorrhage control: theatre, angiography or both.

In the ATLS framework, the primary survey identifies life-threatening haemorrhage in five places: the chest, the abdomen, the pelvis, long bones and externally ("on the floor and four more"). Chest X-ray, pelvic X-ray and FAST in the resuscitation room locate the source rapidly.`,
      subsections: [
        {
          title: 'Classifying haemorrhagic shock',
          content: `The ATLS classification relates estimated blood loss to clinical signs. It is a teaching framework rather than a precise tool: young fit patients compensate well, and older patients, those on beta-blockers and athletes may not mount a tachycardia. ATLS 10th edition added base deficit to the table.

| Feature | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Normal | Normal | Reduced | Reduced |
| Base deficit (mmol/L) | 0 to −2 | −2 to −6 | −6 to −10 | −10 or worse |
| Blood products | Monitor | Possible | Yes | Massive transfusion protocol |

Adult circulating blood volume is about 70 mL/kg, so a 70 kg adult has roughly 5 litres. Hypotension usually indicates loss of at least 30% of blood volume; a normal blood pressure does not exclude major haemorrhage.`
        },
        {
          title: 'Permissive hypotension',
          content: `Raising the blood pressure before the bleeding vessel is controlled increases bleeding by raising the hydrostatic pressure across the injury, dislodging fragile clot and diluting clotting factors. Bickell and colleagues (1994) randomised hypotensive patients with penetrating torso injury in Houston to immediate or delayed fluid resuscitation and found better survival in the delayed group. Later trials and military experience supported controlled hypotension.

The European guideline on management of major bleeding after trauma recommends a target systolic pressure of 80–90 mmHg (mean arterial pressure 50–60 mmHg) until major bleeding is controlled in patients without brain injury. Many prehospital systems titrate to a palpable radial pulse or normal mentation instead of a number. Permissive hypotension is a bridge to haemorrhage control, not a destination; it should last as short a time as possible, and prolonged hypotension causes organ injury.

The key exception is traumatic brain injury and spinal cord injury, where hypotension is strongly associated with secondary brain injury and death. In severe TBI the European guideline recommends a mean arterial pressure of at least 80 mmHg. In the patient with combined haemorrhage and brain injury, the priority is rapid haemorrhage control so that a higher pressure can be safely achieved.`
        },
        {
          title: 'The case against large-volume crystalloid',
          content: `Crystalloid redistributes rapidly into the interstitium: within an hour only a small fraction of infused saline remains intravascular. Large volumes dilute clotting factors and platelets, cause hyperchloraemic acidosis (saline), lower temperature, and produce visceral and tissue oedema that contributes to abdominal compartment syndrome, impaired wound healing, anastomotic failure and respiratory failure. Synthetic colloids such as hydroxyethyl starch impair coagulation and renal function and are not recommended in bleeding trauma patients.

ATLS 10th edition reduced its initial crystalloid bolus to 1 litre in adults (20 mL/kg in children), with early transition to blood. Where crystalloid is used, a balanced solution such as Hartmann's is preferred to 0.9% saline in most patients, while 0.9% saline is preferred in severe head injury because hypotonic fluids can worsen cerebral oedema. In a Nigerian emergency room, the practical rule is: send blood samples for grouping and crossmatch at the first cannulation, give the minimum crystalloid needed to maintain the agreed target, and get blood running as soon as it is available.`
        }
      ]
    },
    {
      title: 'Haemostatic Resuscitation, Transfusion and Monitoring',
      content: `Haemostatic resuscitation means replacing what the patient is losing, which is whole blood, rather than replacing volume with fluids that carry no oxygen and no clotting factors. In practice, most hospitals give components (red cells, plasma, platelets and cryoprecipitate or fibrinogen concentrate), and the goal is to give them in ratios that approximate whole blood, starting early.`,
      subsections: [
        {
          title: 'Blood product ratios and the evidence',
          content: `Observational studies from military and civilian practice in the 2000s associated higher plasma to red cell ratios with better survival, but they were confounded by survivor bias, because patients who died early never lived long enough to receive plasma. The PROMMTT prospective observational study (2013) found that earlier and higher plasma and platelet ratios were associated with lower early mortality.

The PROPPR randomised trial (Holcomb and colleagues, JAMA 2015) enrolled 680 severely injured patients predicted to need massive transfusion at 12 North American trauma centres and compared plasma, platelets and red cells in a 1:1:1 ratio with 1:1:2. There was no significant difference in mortality at 24 hours or 30 days. However, more patients in the 1:1:1 group achieved haemostasis and fewer died from exsanguination in the first 24 hours, with no increase in complications. On this basis most massive transfusion protocols now aim for a plasma to red cell ratio of at least 1:2 and ideally close to 1:1, with early platelets.

Guidelines differ in detail. The European guideline offers two strategies: plasma to red cells of at least 1:2 initially, or a fibrinogen concentrate and red cell approach guided by viscoelastic testing. Targets during ongoing bleeding include haemoglobin 7–9 g/dL, fibrinogen 1.5–2 g/L or more, platelets above 50 × 10⁹/L (above 100 × 10⁹/L in ongoing bleeding or brain injury), and an INR below 1.5.`
        },
        {
          title: 'Fibrinogen replacement',
          content: `Fibrinogen falls early and is often the first factor to reach critically low levels. Fresh frozen plasma contains about 2–3 g/L of fibrinogen, which is not much more than the patient's own level, so plasma alone cannot raise a low fibrinogen quickly. Cryoprecipitate (typically given as pooled units equivalent to about 10 single donor units in an adult) or fibrinogen concentrate (an initial dose of 3–4 g in adults is commonly quoted, or about 50 mg/kg) is used when fibrinogen is below 1.5–2 g/L or when viscoelastic testing shows a functional deficit. In pregnancy fibrinogen is physiologically higher, and a level below 2 g/L in obstetric haemorrhage is a strong predictor of severe bleeding.

The CRYOSTAT-2 trial (2023) found that adding early empirical high-dose cryoprecipitate to standard major haemorrhage protocols did not improve 28-day survival in bleeding trauma patients, so cryoprecipitate should be given to correct a measured or strongly suspected deficit rather than to every patient.`
        },
        {
          title: 'Whole blood',
          content: `Whole blood contains red cells, plasma and platelets in physiological proportions in a single unit, with less anticoagulant and additive solution than the equivalent components. Low-titre group O whole blood is increasingly used in military and some civilian trauma systems for patients of unknown group, with observational evidence of benefit and randomised trials in progress.

In much of Nigeria, fresh whole blood from family or walking donors is still the most commonly available product and, in the absence of platelets and cryoprecipitate, it may be the best haemostatic product the hospital can provide. Fresh warm whole blood contains functional platelets and clotting factors. It must be ABO and Rh compatible and screened for transfusion-transmissible infections according to national guidelines; the risks of untested blood in an emergency must be weighed explicitly.`
        },
        {
          title: 'The massive transfusion protocol',
          content: `A massive transfusion protocol (MTP) is a pre-agreed hospital procedure that allows the clinical team to obtain large quantities of blood products rapidly without repeated negotiation with the laboratory. Its elements are:

- Clear activation criteria (clinical judgement, ABC score of 2 or more, shock index above 1, or ongoing transfusion requirement) and a single phone call or code word that starts it.
- A named team member who communicates with the blood bank and tracks products given.
- Pre-defined packs, for example 4–6 units of red cells with 4–6 units of plasma, with platelets and cryoprecipitate in alternate packs.
- Emergency group O blood (Rh negative for females of childbearing age where available) until group-specific and then crossmatched blood is ready.
- Baseline and repeated blood samples: full blood count, coagulation screen, fibrinogen, blood gas with lactate and ionised calcium, and viscoelastic testing where available.
- A rapid infuser or pressure bags with in-line warming for all products.
- A clear deactivation step when bleeding is controlled, so that unused products are returned and wastage is minimised.

Hospitals without a written MTP should develop one: the most common cause of delayed blood in an emergency is not lack of blood but lack of a process to release it.`
        },
        {
          title: 'Tranexamic acid',
          content: `Tranexamic acid is a synthetic lysine analogue that blocks the binding of plasminogen to fibrin and so inhibits fibrinolysis. The CRASH-2 trial (Lancet 2010) randomised 20,211 adult trauma patients with, or at risk of, significant bleeding in 274 hospitals across 40 countries to tranexamic acid or placebo. All-cause mortality at 4 weeks fell from 16.0% to 14.5%, and death due to bleeding was also reduced. A subsequent analysis showed the greatest benefit when it was given within 1 hour of injury, benefit up to 3 hours, and an increase in deaths from bleeding when treatment started after 3 hours.

The adult dose is 1 g intravenously over 10 minutes, followed by 1 g infused over 8 hours. Some prehospital and military systems give 2 g as a single bolus. In children a dose of 15 mg/kg (maximum 1 g) followed by 2 mg/kg per hour for 8 hours is widely used in UK guidance. CRASH-3 (2019) showed that tranexamic acid given within 3 hours reduced head injury related death in patients with mild to moderate traumatic brain injury. Tranexamic acid is cheap, stable at room temperature and on the WHO essential medicines list; in a Nigerian emergency department there is no reason for a bleeding trauma patient presenting within 3 hours not to receive it.`
        },
        {
          title: 'Calcium and other adjuncts',
          content: `Each unit of stored blood contains citrate, which binds ionised calcium, and many patients are already hypocalcaemic on arrival. Low ionised calcium on arrival is associated with increased mortality and transfusion requirement. Ionised calcium should be measured on blood gas samples and kept within the normal range (above about 1.1 mmol/L). A common adult approach is 10 mL of 10% calcium chloride (via a large or central vein) or 30 mL of 10% calcium gluconate intravenously, repeated according to levels or empirically during massive transfusion; protocols differ on the trigger and frequency.

Other adjuncts include prothrombin complex concentrate, used mainly for reversal of vitamin K antagonists and sometimes guided by viscoelastic testing, and recombinant activated factor VII, which is not recommended as a first-line agent and is considered only when bleeding persists despite correction of other abnormalities and surgical control. Vasopressors are not a substitute for volume, but a short period of vasopressor support may be needed to maintain target pressure while blood is being given, particularly during induction of anaesthesia.`
        },
        {
          title: 'Monitoring and investigations',
          content: `The bleeding patient's state changes from minute to minute, and monitoring must therefore be continuous and repeated. The goal is to answer three questions: is the patient still bleeding, is perfusion being restored, and is coagulation adequate?

| Investigation | What it tells you | Practical interpretation |
|---|---|---|
| FAST and extended FAST | Free fluid in the abdomen, pericardium and pleural spaces; pneumothorax | Positive FAST plus shock means laparotomy, not CT |
| Chest and pelvic X-ray | Haemothorax, pneumothorax, pelvic fracture pattern | Identifies cavity of bleeding in the resuscitation room |
| Arterial blood gas | pH, base deficit, lactate, ionised calcium, potassium, haemoglobin | Trend every 30–60 minutes during active resuscitation |
| Serum lactate | Global tissue hypoperfusion | Failure to clear lactate within a few hours predicts death |
| Full blood count | Haemoglobin, platelet count | Early haemoglobin may be normal despite major loss |
| Coagulation screen and fibrinogen | PT, INR, aPTT, Clauss fibrinogen | Slow; performed at 37°C; misses hypothermic coagulopathy |
| TEG or ROTEM | Clot formation, strength and lysis on whole blood | Guides targeted fibrinogen, platelets, plasma or antifibrinolytic |
| Core temperature | Hypothermia | Oesophageal, bladder or rectal; peripheral probes underestimate |
| CT with contrast | Detailed injury map | Only in patients who respond to resuscitation |`
        },
        {
          title: 'Base deficit and lactate',
          content: `Base deficit is the amount of base needed to return one litre of blood to a normal pH at normal carbon dioxide tension, and in trauma it is largely a measure of lactic acidosis from shock. ATLS incorporates it into the classification of haemorrhage. Lactate reflects anaerobic metabolism directly. Both correlate with transfusion requirement, organ failure and mortality. Clearance matters: a lactate that normalises within the first several hours is associated with good outcome, while persistent elevation despite apparently adequate blood pressure indicates ongoing bleeding or occult hypoperfusion.

Confounders must be remembered. Alcohol raises lactate; saline causes a hyperchloraemic base deficit unrelated to perfusion; adrenaline infusion raises lactate through beta-2 stimulation; and liver injury reduces lactate clearance.`
        },
        {
          title: 'Viscoelastic testing in practice',
          content: `Thromboelastography and thromboelastometry trace the formation and lysis of a clot in whole blood. The main parameters and their usual responses are:

| Abnormality | TEG signal | ROTEM signal | Usual treatment |
|---|---|---|---|
| Clotting factor deficiency | Prolonged R time | Prolonged clotting time on EXTEM | Plasma or prothrombin complex concentrate |
| Low fibrinogen | Reduced alpha angle or functional fibrinogen | Low FIBTEM amplitude | Cryoprecipitate or fibrinogen concentrate |
| Low platelet contribution | Reduced maximum amplitude with normal fibrinogen | Low EXTEM amplitude with normal FIBTEM | Platelets |
| Hyperfibrinolysis | Raised LY30 | High maximum lysis | Tranexamic acid |

These devices are scarce in Nigerian public hospitals. Where they are absent, a pragmatic approach is ratio-based transfusion, empirical tranexamic acid, early fibrinogen replacement when bleeding is diffuse, and serial whole blood clotting time and platelet count where the laboratory can provide them.`
        },
        {
          title: 'Responders and non-responders',
          content: `ATLS classifies the response to initial fluid or blood into three patterns. Rapid responders improve and remain stable; they have usually lost less than 20% of blood volume and can be fully investigated. Transient responders improve and then deteriorate; they are still bleeding and need blood, surgical consultation and usually an intervention. Non-responders or minimal responders remain shocked despite resuscitation; they have ongoing major haemorrhage and need immediate haemorrhage control in theatre or, for selected injuries, angiography, and they should not go to the CT scanner. It is the transient and non-responders who are the candidates for damage control.`
        }
      ]
    },
    {
      title: 'The Phases of Damage Control Surgery',
      content: `Damage control surgery is classically described in three phases, with a prehospital and emergency department phase (ground zero) added in front and fascial closure or reconstruction sometimes described as a further phase at the end.

| Phase | Location | Goals |
|---|---|---|
| Ground zero (DC0) | Prehospital and emergency department | Recognise the need, control external bleeding, start DCR, give TXA, activate MTP, move fast to theatre |
| DC I: abbreviated operation | Theatre | Control haemorrhage, control contamination, temporary closure; usually within 60–90 minutes |
| DC II: physiological restoration | ICU | Rewarm, correct coagulopathy and acidosis, replace calcium, ventilate, monitor intra-abdominal pressure |
| DC III: definitive repair | Theatre | Remove packs, complete exploration, definitive repair or reconstruction, restore continuity |
| DC IV: closure and reconstruction | Theatre, often weeks to months later | Fascial closure or planned ventral hernia repair |`,
      subsections: [
        {
          title: 'Preparing the theatre and the team',
          content: `Damage control begins before the incision. The theatre should be warmed as high as the team can tolerate, ideally well above normal operating temperature. Forced-air warming blankets, fluid and blood warmers, and a rapid infuser are set up. The patient is prepared from chin to knees and laterally to the table, so that the surgeon can extend into the chest or groins without re-draping. Large-bore intravenous access, an arterial line and a central line are placed, though anaesthesia should not be delayed for central access in a patient who is exsanguinating.

Induction of anaesthesia in the shocked patient causes profound hypotension because sympathetic tone is lost. The surgeon should be scrubbed, the patient prepped and draped, and blood running before induction, so that the abdomen can be opened immediately if the pressure falls. The team should agree in a brief huddle on the likely plan, the blood available, the physiological limits that will prompt abbreviation, and who will keep track of time.`
        },
        {
          title: 'The abbreviated operation (DC I)',
          content: `The steps of the damage control laparotomy are:

1. A full-length midline incision from xiphisternum to pubis, opened rapidly.
2. Evisceration of the small bowel and removal of blood and clot with hands and suction.
3. Packing of all four quadrants with large abdominal packs to tamponade bleeding while the anaesthetist catches up.
4. Systematic removal of packs, starting away from the suspected main source, to identify sources of bleeding.
5. Haemorrhage control by direct pressure, ligation, shunting, packing or resection, as described in the next section.
6. Contamination control by stapling, oversewing or ligating bowel injuries, without anastomosis or stoma.
7. A rapid but complete search for other injuries, including the retroperitoneum where indicated, recognising that some injuries will be found only at the re-look.
8. Definitive packing of raw surfaces if needed.
9. Temporary abdominal closure, without closing the fascia.
10. Transfer to the ICU or, if needed, to angiography for embolisation.

Communication with the anaesthetist is continuous. A useful habit is for the anaesthetist to report temperature, pH, base deficit, lactate, transfusion count and time at regular intervals, and for the surgeon to declare explicitly when the operation is being converted to damage control. The operation note must document every injury found, what was done, what was left, the number of packs placed and the plan for return.`
        },
        {
          title: 'Physiological restoration (DC II)',
          content: `In the ICU the priorities are to rewarm, to correct coagulopathy, acidosis and hypocalcaemia, to optimise oxygen delivery and to monitor for complications. Most patients are ventilated and sedated. This phase is discussed in detail in a later section. The usual expectation is that physiology can be corrected within 24–48 hours; failure to correct it, or evidence of ongoing surgical bleeding, prompts an unplanned early return to theatre.`
        },
        {
          title: 'Planned re-operation (DC III)',
          content: `The patient returns to theatre when physiology has been restored: normal temperature, no significant acidosis, corrected coagulation and stable haemodynamics off or on minimal vasopressor. This is usually 24–48 hours after the first operation. Packs are removed carefully after soaking with warm saline to reduce re-bleeding. The abdomen is fully explored, including any area not examined at the first operation. Definitive repairs are performed: bowel anastomosis or stoma, vascular reconstruction, repair or drainage of pancreatic and duodenal injuries, and urological repairs.

Packs left for longer than about 72 hours are associated with increasing rates of intra-abdominal sepsis, while removal too early risks re-bleeding. If re-bleeding occurs on pack removal, the area is repacked and the cycle repeated. Fascial closure is attempted if it can be achieved without excessive tension; otherwise a temporary closure is continued with serial re-looks every 48–72 hours, aiming for primary fascial closure as early as possible, ideally within about a week.`
        }
      ]
    },
    {
      title: 'Operative Techniques in the Abdomen',
      content: `The techniques of damage control share three principles: control the bleeding with the simplest effective method, control contamination without reconstruction, and leave the definitive work for later. The surgeon chooses the quickest reliable option for each injury rather than the most elegant one.`,
      subsections: [
        {
          title: 'Liver injuries',
          content: `The liver is the commonest solid organ requiring packing. The sequence is:

- Manual compression of the liver, restoring its normal shape, while the anaesthetist resuscitates.
- The Pringle manoeuvre: occlusion of the hepatoduodenal ligament (portal vein, hepatic artery, common bile duct) with fingers or a soft vascular clamp through the foramen of Winslow. If bleeding stops, the source is portal or arterial; if heavy dark bleeding continues, suspect hepatic vein or retrohepatic caval injury.
- Perihepatic packing: packs are placed around the liver, between it and the diaphragm, abdominal wall and retroperitoneum, compressing it back into its anatomical shape. Packs should not be stuffed into the liver laceration, as this separates the edges and worsens bleeding. Over-tight packing compresses the inferior vena cava and reduces venous return.
- For deep lacerations, hepatotomy with finger fracture and direct ligation of bleeding vessels, or for missile tracts, balloon tamponade with a Foley catheter or a Penrose drain tied over a catheter and inflated within the tract.
- Non-anatomical debridement of devitalised tissue; formal anatomical resection is avoided in the damage control phase.
- Postoperative angioembolisation if arterial bleeding is suspected, where interventional radiology is available.

Retrohepatic caval and hepatic venous injuries contained by intact ligaments and liver are best managed by packing and not by exploration, which in the unstable patient is frequently fatal.`
        },
        {
          title: 'Spleen, kidney and pancreas',
          content: `In damage control the injured spleen is removed rather than repaired; splenorrhaphy and partial splenectomy take time and may fail. After splenectomy the patient needs vaccination against pneumococcus, meningococcus and Haemophilus influenzae type b, ideally around 14 days after surgery or before discharge, together with education on lifelong risk of overwhelming infection.

A bleeding, shattered kidney may be removed provided a functioning contralateral kidney is confirmed by palpation, on-table imaging or preoperative CT. Stable, non-expanding perirenal haematomas from blunt trauma are generally left alone. Ureteric injuries are not repaired in the damage control phase; options include ligation with later nephrostomy, or externalisation over a stent or feeding tube brought out through the skin.

Pancreatic injuries are managed by wide drainage. A distal pancreatic transection may be dealt with by rapid stapled distal pancreatectomy, usually with splenectomy. Complex pancreaticoduodenal injuries are never reconstructed at the first operation; bleeding is controlled, the duodenum is oversewn or stapled, and the area widely drained, leaving any resection for the re-look.`
        },
        {
          title: 'Hollow viscus injuries',
          content: `Contamination control aims to stop further soiling quickly. Small perforations can be closed with a rapid single-layer continuous suture or staples. Destructive injuries are resected with a linear stapler or by ligating each end with umbilical tape, and the bowel is left in discontinuity. Anastomoses are avoided because they fail in the oedematous, hypoperfused, coagulopathic patient and take time. Stomas are usually avoided at the first operation as well, because bowel and abdominal wall oedema makes a stoma difficult to form and prone to retraction; they are fashioned at the re-look if needed. The abdomen is washed out with warm saline before temporary closure.

Rectal injuries below the peritoneal reflection may need a diverting colostomy, usually deferred unless the patient is stable enough at the first operation. Bladder injuries are managed with a urinary catheter and, if intraperitoneal, a rapid single-layer closure or, in extremis, catheter drainage with wide local drainage and repair at the re-look.`
        },
        {
          title: 'Major vascular injuries in the abdomen',
          content: `Retroperitoneal haematomas are approached by zone. Central (zone 1) haematomas are always explored after obtaining proximal control. Lateral (zone 2) haematomas from penetrating injury are explored; from blunt injury they are usually left alone unless expanding. Pelvic (zone 3) haematomas from blunt injury are not explored, because opening them releases tamponade from fracture and venous bleeding; they are managed with packing, pelvic fixation and angioembolisation. Penetrating zone 3 haematomas are explored with proximal control of the iliac vessels.

In damage control many vessels can be ligated, while others must be shunted:

| Vessel | Damage control option | Comment |
|---|---|---|
| Infrarenal inferior vena cava | Ligation | Causes leg oedema; elevate legs, compression, fasciotomy may be needed |
| Suprarenal inferior vena cava | Repair or pack | Ligation poorly tolerated |
| Left renal vein near the cava | Ligation | Collateral drainage through adrenal and gonadal veins |
| Superior mesenteric vein | Ligation possible | Massive bowel oedema and fluid sequestration follow |
| Portal vein | Ligation as last resort | Requires large fluid volumes; high mortality |
| Coeliac axis | Ligation | Usually tolerated because of collaterals |
| Superior mesenteric artery | Temporary shunt | Ligation risks extensive bowel infarction |
| Common or external iliac artery | Temporary shunt | Ligation risks limb loss; fasciotomy usually needed |
| Internal iliac artery | Ligation | Well tolerated, even bilaterally in most cases |

Temporary intravascular shunts are placed with tapes or ties at each end and left for 24–48 hours or longer until definitive repair. Commercial shunts exist, but sterile tubing from a nasogastric tube, a paediatric feeding tube or an intravenous giving set can serve in an emergency.`
        }
      ]
    },
    {
      title: 'Damage Control Beyond the Abdomen',
      content: `The same principles are applied in other body regions. In each, the aim is to stop bleeding, control contamination and restore perfusion in the shortest time, accepting non-anatomical solutions until the patient can tolerate definitive repair.`,
      subsections: [
        {
          title: 'Thoracic damage control',
          content: `Most chest injuries are managed with a chest drain alone. ATLS suggests operation when the initial drainage is 1,500 mL or more of blood, or ongoing drainage exceeds about 200 mL per hour for 2–4 hours, or when the patient needs persistent transfusion. Resuscitative thoracotomy in the emergency department has its best results in penetrating cardiac injury with signs of life on arrival and very poor results in blunt trauma without signs of life.

Damage control techniques in the chest include:

- Cardiac wounds: digital occlusion, skin staples or rapid sutures, and temporary occlusion with a Foley catheter balloon.
- Lung: stapled non-anatomical wedge resection, or pulmonary tractotomy, in which a linear stapler is passed along a missile tract and fired to open it, allowing ligation of bleeding vessels and air leaks within the tract. These lung-sparing techniques are preferred to lobectomy or pneumonectomy, which carry very high mortality in trauma.
- Hilar control: hilar clamping or the hilar twist, in which the lung is rotated around its hilum after dividing the inferior pulmonary ligament, as a temporary manoeuvre for massive hilar bleeding.
- Chest wall: packing of bleeding intercostal and chest wall vessels, and rapid en masse closure or temporary closure of the thoracotomy when the patient cannot tolerate formal closure.`
        },
        {
          title: 'Pelvic fractures',
          content: `Bleeding from a pelvic fracture comes mainly from the presacral and paravesical venous plexuses and fracture surfaces, with arterial bleeding in a minority. Management follows a damage control approach:

1. Apply a pelvic binder or tightly wrapped sheet centred on the greater trochanters, not the iliac crests, as early as possible, including before imaging when pelvic injury is suspected.
2. Start DCR with blood products and tranexamic acid.
3. Avoid examining the pelvis repeatedly for stability, which disturbs clot.
4. In the non-responder, choose among preperitoneal pelvic packing, angioembolisation and external fixation depending on local resources and the presence of other injuries needing laparotomy.
5. Convert the binder to external fixation or definitive fixation once stable; leaving a binder on for long periods risks pressure necrosis of skin.

Preperitoneal pelvic packing is performed through a short low midline incision, keeping out of the peritoneum, with packs placed into the preperitoneal (paravesical) space on each side, posteriorly towards the sacroiliac joint and pelvic brim. It works best when the pelvis is stabilised by a binder or external fixator, which provides the counter-pressure against which the packs compress the venous plexuses. It is achievable by general surgeons without interventional radiology and is therefore especially relevant in Nigerian hospitals.`
        },
        {
          title: 'Extremity vascular injury and fractures',
          content: `External limb haemorrhage is controlled first with direct pressure and packing and, if that fails, a tourniquet applied high and tight. Tourniquets are increasingly carried by prehospital responders and their time of application must be recorded. In theatre, proximal and distal control is obtained, and in the unstable patient a temporary shunt restores limb perfusion while fractures are stabilised, often with external fixation.

Damage control orthopaedics applies the same idea to long bone and pelvic fractures in the multiply injured patient: rapid external fixation rather than primary intramedullary nailing in patients with shock, coagulopathy, hypothermia, severe chest injury or brain injury, reducing the second hit of a long operation and fat embolism. Definitive fixation follows once physiology is restored, usually within days.

After a period of ischaemia and reperfusion, compartment syndrome is common. Prophylactic two-incision four-compartment fasciotomy of the leg should be performed generously after vascular repair or shunting in the lower limb when ischaemia has been prolonged or when combined arterial and venous injury is present.`
        },
        {
          title: 'Endovascular adjuncts and REBOA',
          content: `Resuscitative endovascular balloon occlusion of the aorta (REBOA) involves passing a balloon catheter through the common femoral artery and inflating it in the aorta to reduce bleeding below the balloon and support central pressure. Zone I extends from the left subclavian artery to the coeliac axis and is used for abdominal haemorrhage; zone II, between the coeliac axis and the lowest renal artery, is a no-occlusion zone; zone III, from the lowest renal artery to the aortic bifurcation, is used for pelvic and junctional haemorrhage. Occlusion time must be limited because of distal ischaemia and reperfusion injury.

The UK-REBOA randomised trial (2023) found that a strategy including REBOA did not improve and may have worsened survival compared with standard care in trauma patients with suspected exsanguinating torso haemorrhage. REBOA therefore remains a specialist technique within selected systems, and it is not a substitute for rapid surgical control. Angioembolisation is valuable for solid organ and pelvic arterial bleeding in haemodynamically responsive patients and as an adjunct after packing; hybrid theatres combining surgery and angiography are rare in West Africa.`
        }
      ]
    },
    {
      title: 'Temporary Abdominal Closure and Compartment Syndrome',
      content: `After a damage control laparotomy, the fascia is usually left open. Closing it under tension in a patient with oedematous bowel, retroperitoneal haematoma and packs raises intra-abdominal pressure, causes abdominal compartment syndrome and prevents re-exploration. A temporary abdominal closure (TAC) protects the viscera, contains fluid, allows rapid re-entry and, ideally, preserves the fascia for later closure.

| Technique | Description | Advantages | Disadvantages |
|---|---|---|---|
| Towel clip or skin-only closure | Skin closed with clips or continuous suture, fascia open | Very fast | High risk of abdominal compartment syndrome; no fascial preservation |
| Bogota bag | Sterile plastic sheet (often an opened intravenous fluid bag) sutured to skin or fascia | Cheap, widely available, low-pressure | Fluid leak, poor fascial retraction control |
| Vacuum pack (Barker technique) | Perforated plastic sheet over viscera, towels or gauze with drains, occlusive drape, wall suction | Cheap, controls fluid, measurable output, improves fascial closure | Requires reliable suction and dressing changes |
| Commercial negative pressure systems | Purpose-made visceral protective layer, foam and pump | Highest reported primary fascial closure rates, especially with fascial traction | Expensive; limited availability in Nigeria |
| Wittmann patch or mesh-mediated fascial traction | Hook-and-loop sheets or mesh sutured to fascia and tightened serially | Prevents fascial retraction | Requires repeated theatre visits |`,
      subsections: [
        {
          title: 'Intra-abdominal hypertension and ACS',
          content: `Intra-abdominal pressure (IAP) is normally about 5–7 mmHg in critically ill adults. The World Society of the Abdominal Compartment Syndrome (WSACS) 2013 consensus defines intra-abdominal hypertension (IAH) as a sustained or repeated IAP of 12 mmHg or more, and abdominal compartment syndrome (ACS) as a sustained IAP above 20 mmHg (with or without an abdominal perfusion pressure below 60 mmHg) associated with new organ dysfunction or failure.

| IAH grade | Intra-abdominal pressure |
|---|---|
| Grade I | 12–15 mmHg |
| Grade II | 16–20 mmHg |
| Grade III | 21–25 mmHg |
| Grade IV | Above 25 mmHg |

Primary ACS arises from injury or disease in the abdominopelvic region, the classic damage control situation. Secondary ACS arises without primary abdominal pathology, typically from massive resuscitation with capillary leak, as in major burns or sepsis. Recurrent ACS develops after previous treatment.

Raised IAP reduces venous return and cardiac output, raises intrathoracic pressure and peak airway pressure, reduces lung compliance and causes hypercapnia and hypoxaemia, compresses the renal veins and parenchyma causing oliguria, reduces gut perfusion, and raises intracranial pressure. The clinical picture is a tense distended abdomen with rising airway pressures, falling urine output and worsening haemodynamics. Clinical examination alone is unreliable; pressure must be measured.`
        },
        {
          title: 'Measuring bladder pressure',
          content: `IAP is measured through the bladder. The standard WSACS technique is:

1. The patient lies supine with the head of the bed flat if possible, with abdominal muscle contractions absent.
2. The transducer is zeroed at the mid-axillary line at the level of the iliac crest.
3. The urinary catheter is clamped beyond the sampling port and no more than 25 mL of sterile saline is instilled into the bladder.
4. After 30–60 seconds to allow detrusor relaxation, pressure is read at end-expiration and expressed in mmHg.

Where an electronic transducer is unavailable, a simple manometer method using a column of saline in the catheter tubing gives the pressure in centimetres of water, which can be converted to mmHg by dividing by 1.36. In patients at risk, measurements every 4–6 hours are standard. Abdominal perfusion pressure, calculated as mean arterial pressure minus IAP, is a useful additional target.`
        },
        {
          title: 'Managing raised abdominal pressure',
          content: `Non-operative measures should be applied in all patients with IAH: adequate sedation and analgesia, neuromuscular blockade in selected cases, avoiding tight dressings and head-up positions that raise IAP, nasogastric and rectal decompression, drainage of ascites or fluid collections percutaneously, avoiding a positive fluid balance once resuscitation is complete, and consideration of diuretics or renal replacement therapy when the patient is stable.

Established ACS that does not respond rapidly to these measures requires decompressive laparotomy, or in the damage control patient with a temporary closure, release of the closure and replacement with a looser one. Decompression usually produces an immediate improvement in ventilation and haemodynamics. A sudden release of a very high IAP can cause hypotension and reperfusion of ischaemic tissue with acidosis and hyperkalaemia, so the anaesthetist should be ready with volume and vasopressor.`
        },
        {
          title: 'The open abdomen: classification and closure',
          content: `The open abdomen is classified by Björck and colleagues (2009, amended 2016) according to contamination, adherence of bowel to the abdominal wall (fixation) and the presence of a fistula.

| Grade | Description |
|---|---|
| 1A | Clean, no fixation |
| 1B | Contaminated, no fixation |
| 1C | Enteric leak, no fixation |
| 2A | Clean, developing fixation |
| 2B | Contaminated, developing fixation |
| 2C | Enteric leak, developing fixation |
| 3A | Clean, frozen abdomen |
| 3B | Contaminated, frozen abdomen |
| 4 | Established enteroatmospheric fistula with a frozen abdomen |

In a frozen abdomen the viscera are fixed to each other and to the abdominal wall, and fascial closure is no longer possible. The longer the abdomen stays open, the higher the grade tends to become.

Every effort should be made to close the fascia primarily, as early as possible, since rates of fistula, infection and planned hernia rise with time. Strategies include early return to theatre, avoiding positive fluid balance, NPWT with continuous fascial traction, and serial tightening of a mesh or patch. When fascial closure fails, the options are a planned ventral hernia (absorbable mesh or split-skin graft directly onto granulating bowel, with reconstruction 6–12 months later by component separation) or bridging with a biological mesh. Abdominal wall reconstruction is an area in which the plastic and reconstructive surgeon is frequently involved.`
        }
      ]
    },
    {
      title: 'The ICU Phase and Planned Re-operation',
      content: `The ICU phase is not a pause in treatment but the period in which the physiological goals of damage control are achieved. The patient usually arrives ventilated, with packs in the abdomen, a temporary closure, multiple lines, an arterial line and a urinary catheter, and often still cold, acidotic and coagulopathic.

| Goal | Target and measures |
|---|---|
| Temperature | Core above 36°C; forced-air warming, warm fluids and blood, warm ventilator gases, warm room, cover the patient |
| Perfusion | Normal lactate and base deficit; blood products for ongoing loss, judicious fluid, minimal vasopressor |
| Coagulation | INR below 1.5, fibrinogen above 1.5–2 g/L, platelets above 50–100 × 10⁹/L, viscoelastic guidance where available |
| Calcium and electrolytes | Ionised calcium in the normal range; watch potassium, magnesium and phosphate |
| Ventilation | Lung-protective ventilation, avoid hypoxaemia and severe hypercapnia |
| Abdomen | IAP every 4–6 hours, monitor NPWT output and colour, watch for blood in drains |`,
      subsections: [
        {
          title: 'Rewarming strategies',
          content: `Rewarming methods are passive (removal of wet sheets, covering the patient, warm room), active external (forced-air warming blankets, warming mattresses) and active internal (warmed intravenous fluids and blood products at about 40–42°C, warmed humidified ventilator gases, warmed bladder or peritoneal lavage, and in extreme cases extracorporeal rewarming). In the damage control patient, active external and internal methods are combined. Warm fluids do not add much heat by themselves at normal infusion rates but prevent further cooling during massive transfusion, which is crucial. In Nigerian hospitals where forced-air warmers are unavailable, warmed blankets, warm theatre and ICU rooms, warming fluid bags in a water bath at a safe controlled temperature, and wrapping the limbs and head can still make a meaningful difference.`
        },
        {
          title: 'When to return to theatre early',
          content: `Indications for an unplanned early return to theatre are:

- Ongoing bleeding despite correction of coagulopathy: persistent transfusion requirement, falling haemoglobin, large volumes of fresh blood in the vacuum dressing or drains.
- Abdominal compartment syndrome not relieved by loosening the temporary closure at the bedside.
- Signs of bowel ischaemia, such as a rising lactate in a patient whose haemodynamics are otherwise improving.
- Ischaemia of a limb distal to a shunt suggesting shunt thrombosis.

The distinction between surgical bleeding and coagulopathic bleeding is not always clear. If coagulation has been corrected and the patient continues to need blood, the problem is surgical until proven otherwise, and angiography or return to theatre should not be delayed.`
        },
        {
          title: 'Other ICU priorities',
          content: `Once bleeding has stopped, venous thromboembolism prophylaxis should begin. Mechanical prophylaxis with intermittent pneumatic compression is started early, and the European guideline recommends pharmacological prophylaxis within 24 hours after bleeding has been controlled. Trauma patients are hypercoagulable after the first day, and pulmonary embolism is a recognised cause of late death.

Enteral nutrition should start early, even while the abdomen is still open, once the bowel has been restored to continuity and the patient is haemodynamically stable. Stress ulcer prophylaxis, glycaemic control, careful fluid balance aimed at avoiding a large positive balance, and daily review of antibiotics are standard. Prophylactic antibiotics for contaminated injuries are given at the first operation and continued for a short defined course, generally not beyond 24 hours after definitive contamination control unless there is established infection; prolonged prophylaxis increases resistance without reducing infection. A tertiary survey, a full head-to-toe re-examination with review of all imaging once the patient is stable, is essential to detect missed injuries.`
        }
      ]
    },
    {
      title: 'Complications of Damage Control',
      content: `Damage control saves lives that would otherwise be lost, but survivors pay a price in morbidity. Complications arise from the original injury, from the resuscitation, from the open abdomen and from prolonged critical illness.

| Complication | Main causes | Prevention and management |
|---|---|---|
| Recurrent bleeding | Inadequate initial control, coagulopathy, pack removal | Correct coagulopathy, early re-look, angiography, repacking |
| Missed injury | Abbreviated exploration, unstable conditions | Documented checklist at DC I, complete exploration at DC III, tertiary survey |
| Abdominal compartment syndrome | Visceral oedema, packs, fluid excess, tight closure | Leave fascia open, measure IAP, restrict fluid, decompress |
| Intra-abdominal abscess | Contamination, prolonged packing | Timely pack removal, washout, percutaneous drainage |
| Enteroatmospheric fistula | Exposed bowel in open abdomen, desiccation, adhesions to dressing | Early fascial closure, protective layers, avoid direct pressure on bowel |
| Fascial retraction and planned hernia | Prolonged open abdomen | NPWT with fascial traction, early closure |
| Acute kidney injury | Shock, ACS, rhabdomyolysis, contrast | Restore perfusion, relieve ACS, treat hyperkalaemia, dialysis if needed |
| ARDS and pneumonia | Shock, transfusion, ventilation | Lung-protective ventilation, restrictive transfusion once bleeding stops |
| Transfusion complications | Massive transfusion | Calcium, potassium monitoring, warm products, haemovigilance |
| Venous thromboembolism | Hypercoagulable state after trauma | Early mechanical and pharmacological prophylaxis |
| Multi-organ failure | Prolonged shock and inflammatory response | Early haemorrhage control, avoid second hits |`,
      subsections: [
        {
          title: 'Complications of massive transfusion',
          content: `The complications of massive transfusion are frequently examined:

- Hypocalcaemia from citrate binding, causing hypotension and coagulopathy.
- Hyperkalaemia from potassium leakage from stored red cells, particularly older units given rapidly; arrhythmias and cardiac arrest may follow. Hypokalaemia can occur later as cells take up potassium.
- Hypothermia from cold products.
- Metabolic acidosis early and metabolic alkalosis later as citrate is metabolised to bicarbonate.
- Dilutional coagulopathy and thrombocytopenia if components are not balanced.
- Transfusion-related acute lung injury (TRALI) and transfusion-associated circulatory overload (TACO).
- Immunomodulation and increased infection.
- Haemolytic transfusion reactions from ABO incompatibility, usually from identification errors, which are more likely in chaotic emergencies.
- Transfusion-transmitted infection, including hepatitis B, hepatitis C, HIV and syphilis, a particular concern where screening is incomplete.`
        },
        {
          title: 'Enteroatmospheric fistula',
          content: `An enteroatmospheric fistula opens directly onto the surface of an open abdomen and has no tract or overlying tissue; it cannot close spontaneously. It is one of the most feared complications, causing loss of fluid, electrolytes and nutrition, skin damage and sepsis, and it is associated with high mortality.

Management follows the principles of sepsis control, nutrition, fluid and electrolyte replacement, skin protection and effluent control, often summarised as the SNAP approach (sepsis control and skin care, nutrition, definition of the fistula anatomy, and a planned definitive procedure). Effluent may be isolated from the rest of the wound with improvised devices such as a floating stoma made from a plastic sheet sutured around the opening, a fistula isolation ring within a vacuum dressing, or a baby bottle teat, so that the rest of the wound can granulate and later be skin grafted. Definitive repair with resection of the involved bowel and abdominal wall reconstruction is deferred for at least 6–12 months, until the patient is nutritionally replete and the peritoneal cavity has softened.`
        },
        {
          title: 'Outcomes and prognosis',
          content: `Mortality after damage control laparotomy remains substantial, reflecting the severity of injury in patients selected for it. Survival is better when the decision is made early, before profound hypothermia and acidosis develop, when DCR is integrated from the emergency department, and when the time to haemorrhage control is short. Persistent lactic acidosis, profound hypothermia, the need for very large transfusion volumes and the development of multi-organ failure are associated with death.

Survivors often have prolonged ICU and hospital stays, multiple operations, ventral hernias, fistulae, chronic pain, functional disability and psychological sequelae, including post-traumatic stress disorder. In Nigeria the financial cost of prolonged care is frequently catastrophic for families, and this should be discussed honestly and early with relatives, with social work support where available.`
        }
      ]
    },
    {
      title: 'Special Patient Groups',
      content: `The physiology of injury and the response to resuscitation differ in children, older adults and pregnant women. The principles of damage control apply to all of them, but thresholds, doses and priorities must be adjusted.

| Group | Key differences | Practical implications |
|---|---|---|
| Children | Large physiological reserve, hypotension is a late sign, high surface area to mass ratio | Weight-based dosing, vigilant warming, early blood at 10–20 mL/kg, ACS at lower pressures |
| Older adults | Reduced reserve, beta-blockers, anticoagulants, comorbidity | Early lactate and blood gas, reverse anticoagulants, low threshold for monitoring and early haemorrhage control |
| Pregnancy | Physiological hypervolaemia and anaemia, aortocaval compression, two patients | Displace the uterus, treat the mother first, higher normal fibrinogen, anti-D, obstetric involvement |`,
      subsections: [
        {
          title: 'Children',
          content: `Circulating blood volume is about 80 mL/kg in children and higher in neonates. Children compensate for blood loss with tachycardia and vasoconstriction, maintaining blood pressure until up to 30–40% of volume has been lost; hypotension is therefore a late and pre-terminal sign. Tachycardia, prolonged capillary refill, cool peripheries, reduced consciousness and falling urine output are earlier signs.

Children lose heat quickly because of their large surface area relative to body mass, and they must be kept covered and warmed. In the bleeding child, crystalloid boluses are limited (ATLS suggests 20 mL/kg initially) with early transition to blood products at 10–20 mL/kg, and paediatric massive transfusion protocols use weight-based packs with balanced ratios. Tranexamic acid is given at 15 mg/kg (maximum 1 g) followed by 2 mg/kg per hour for 8 hours in UK guidance. Most paediatric solid organ injuries are managed non-operatively, but when operation is required for exsanguination the same damage control principles apply. The WSACS defines ACS in children as a sustained IAP above 10 mmHg with new or worsening organ dysfunction.`
        },
        {
          title: 'Older adults',
          content: `Older patients have reduced cardiac, respiratory and renal reserve, and their response to haemorrhage is blunted. Beta-blockers prevent tachycardia; antihypertensive treatment means that a "normal" blood pressure may represent relative hypotension. Anticoagulant and antiplatelet drugs are common.

The treating team should identify anticoagulant use immediately and reverse it in the bleeding patient. Warfarin is reversed with four-factor prothrombin complex concentrate (dose based on INR and weight, commonly 25–50 units/kg) plus intravenous vitamin K 5–10 mg; fresh frozen plasma is used only if prothrombin complex concentrate is unavailable, which is often the case in Nigerian hospitals. Dabigatran is reversed with idarucizumab 5 g intravenously. Factor Xa inhibitors such as rivaroxaban and apixaban are reversed with andexanet alfa where available, or with prothrombin complex concentrate. Older patients tolerate prolonged shock poorly and benefit from earlier invasive monitoring and earlier decisions about haemorrhage control. Goals of care and frailty should be discussed with families early.`
        },
        {
          title: 'Pregnancy',
          content: `In pregnancy, blood volume increases by around 40–50% by the third trimester, with a smaller increase in red cell mass producing a dilutional anaemia. Heart rate rises and blood pressure falls in the second trimester. A pregnant woman can lose a large volume of blood before showing signs of shock, while uteroplacental perfusion falls early, so the fetus may be compromised while the mother appears stable. Fetal distress can be the first sign of maternal hypovolaemia.

After about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, reducing venous return. Manual displacement of the uterus to the left or a left lateral tilt with spinal precautions should be applied. The best treatment for the fetus is effective resuscitation of the mother. Fibrinogen is physiologically raised in late pregnancy, so a "normal" non-pregnant value indicates relative deficiency. Rh-negative women should receive anti-D immunoglobulin, guided by a Kleihauer test where available. In maternal cardiac arrest from about 20 weeks, perimortem caesarean delivery should begin within 4 minutes if resuscitation is unsuccessful, primarily to improve maternal resuscitation. Damage control laparotomy may be required in pregnancy; the obstetric team must be involved early, and the decision about delivery depends on gestation, fetal viability and whether the uterus impedes haemorrhage control.`
        },
        {
          title: 'Traumatic brain injury and burns',
          content: `In combined haemorrhage and traumatic brain injury, permissive hypotension is not appropriate. The aim is a mean arterial pressure of at least 80 mmHg, oxygen saturation above 94% and normocapnia, achieved by rapid haemorrhage control and blood product resuscitation. A single episode of hypotension or hypoxia substantially worsens outcome after brain injury.

In major burns with associated trauma, the burn resuscitation formula must not be allowed to drive large-volume crystalloid into a patient who is bleeding. Haemorrhage is treated first. Burns patients who receive very large crystalloid volumes are at high risk of secondary abdominal compartment syndrome, and bladder pressure monitoring should be routine in large burns.`
        }
      ]
    },
    {
      title: 'Damage Control in Resource-Limited Settings',
      content: `Many of the trials that underpin damage control were done in high-income trauma systems with immediate access to blood components, viscoelastic testing, interventional radiology and ICU beds. Nigerian hospitals often have none of these at three in the morning. The principles still apply, and in some respects matter more, because the margin for error is narrower. What changes is the means by which each principle is delivered.`,
      subsections: [
        {
          title: 'Adapting each principle',
          content: `| Principle | Well-resourced approach | Adaptation in resource-limited settings |
|---|---|---|
| External haemorrhage control | Commercial tourniquets, haemostatic dressings | Direct pressure, wound packing with gauze, improvised tourniquets with windlass, pelvic sheet binder |
| Permissive hypotension | Invasive arterial monitoring | Palpable radial pulse and mentation as targets; frequent manual BP |
| Haemostatic resuscitation | 1:1:1 components, low-titre O whole blood | Fresh whole blood from screened family or walking donors, plasma when available |
| Coagulation monitoring | TEG or ROTEM | Clinical observation, whole blood clotting time, serial platelet count and fibrinogen where available |
| Antifibrinolysis | Tranexamic acid | Tranexamic acid, which is cheap and widely stocked |
| Warming | Forced-air warmers, rapid infusers with warming | Warm room, blankets, warmed fluids, cover head and limbs |
| Temporary abdominal closure | Commercial NPWT | Bogota bag from an IV fluid bag or Barker vacuum pack with wall or portable suction |
| Vascular shunts | Commercial shunts | Sterile nasogastric or feeding tube, IV giving set tubing |
| Pelvic haemorrhage | Angioembolisation | Binder, preperitoneal packing, external fixation |
| Transfer | Organised trauma system | Early phone referral, abbreviated surgery then transfer with accompanying clinician |`
        },
        {
          title: 'Blood: the rate-limiting resource',
          content: `The single most important limiting factor in Nigerian damage control is blood. Practical steps that make a difference include requesting grouping and crossmatch at the first contact, mobilising family donors immediately while the patient is in the emergency department, maintaining a small emergency stock of group O blood, establishing a written massive transfusion protocol with the laboratory, and avoiding wastage through accurate requesting.

Intraoperative cell salvage, where available, can return the patient's own red cells, although its use in contaminated abdominal injury is controversial and must weigh contamination against the risk of death from haemorrhage; simple autotransfusion of blood from a haemothorax through a filter is a long-established technique in low-resource settings. The surgeon who knows there are only four units of blood available must adopt a damage control approach earlier, not later, and should say so to the team.`
        },
        {
          title: 'Systems and training',
          content: `Damage control is a team activity and depends on systems as much as individual skill. Useful interventions in Nigerian hospitals include trauma team activation criteria and a trauma call system, a designated resuscitation bay with prepared equipment, checklists for the damage control laparotomy, regular simulation of massive haemorrhage scenarios with the laboratory and blood bank, training in ATLS or Primary Trauma Care courses, and an audit of trauma deaths to identify preventable factors such as delayed blood or delayed theatre. Prehospital care by trained lay first responders, including bleeding control, has been promoted in several African cities and is a low-cost intervention with potential impact.

The aim is not to replicate a high-income trauma centre but to ensure that every bleeding patient receives early tranexamic acid, minimal crystalloid, early blood, active warming, a rapid decision for theatre and, when indicated, an abbreviated operation by a surgeon who knows when to stop.`
        }
      ]
    }
  ],
  keyPoints: [
    'Damage control is a staged strategy: abbreviated surgery to control haemorrhage and contamination, ICU restoration of physiology, then planned definitive repair.',
    'The lethal triad of hypothermia, acidosis and coagulopathy is self-perpetuating; hypocalcaemia is a fourth, reversible contributor.',
    'Acute traumatic coagulopathy is present on arrival in about a quarter of severely injured patients and is driven by tissue injury plus shock, not by dilution alone.',
    'Decide on damage control early, ideally before or within minutes of the incision, using injury pattern, physiology and available resources.',
    'Permissive hypotension (systolic 80–90 mmHg) is used until bleeding is controlled, except in traumatic brain injury where a MAP of at least 80 mmHg is targeted.',
    'Minimise crystalloid; give blood products early in balanced ratios close to 1:1:1, or fresh whole blood where components are unavailable.',
    'Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours should be given as early as possible and within 3 hours of injury; later use may be harmful.',
    'Monitor and replace ionised calcium during massive transfusion and keep it in the normal range.',
    'In DC I the surgeon controls bleeding by packing, ligation, shunting or resection, controls contamination by stapling without anastomosis, and closes temporarily without fascial closure.',
    'Perihepatic packs go around the liver to restore its shape, never into the laceration; contained retrohepatic venous injuries are packed, not explored.',
    'Abdominal compartment syndrome is a sustained IAP above 20 mmHg with new organ dysfunction; measure bladder pressure with no more than 25 mL saline at end-expiration.',
    'Return to theatre is planned once physiology is restored, usually at 24–48 hours; persistent bleeding after correction of coagulopathy is surgical until proven otherwise.',
    'In resource-limited settings the principles are unchanged but delivered differently: fresh whole blood, Bogota bags or vacuum packs, improvised shunts and preperitoneal pelvic packing.'
  ],
  examTips: [
    'When asked to define damage control, give all three phases and state that the aim of the first operation is physiological survival, not anatomical repair.',
    'Be able to explain each limb of the lethal triad mechanistically, including why standard coagulation tests underestimate coagulopathy in the hypothermic patient.',
    'Know the landmark papers by name and core result: Stone 1983, Rotondo 1993, Brohi 2003, CRASH-2 2010 and PROPPR 2015.',
    'Memorise the ATLS classes of haemorrhage with base deficit, and the WSACS definitions and grades of intra-abdominal hypertension.',
    'Distinguish primary from secondary abdominal compartment syndrome and describe the bladder pressure technique step by step.',
    'For any question about permissive hypotension, mention the traumatic brain injury exception unprompted.',
    'In viva scenarios, state that you would communicate with the anaesthetist and declare the switch to damage control, and that you would activate the massive transfusion protocol early.'
  ],
  clinicalPearls: [
    'If the patient is cold, assume they are coagulopathic even when the laboratory INR looks acceptable, because the test is run at 37°C.',
    'Have the patient prepped, draped and the surgeon scrubbed before induction of anaesthesia in the shocked patient; induction may precipitate cardiovascular collapse.',
    'Pack all four quadrants first and let the anaesthetist catch up; do not dive straight into the bleeding before you can see.',
    'A pelvic binder belongs over the greater trochanters, not the iliac crests, and should be applied on suspicion, before the X-ray.',
    'If bleeding stops with the Pringle manoeuvre the source is inflow; if dark bleeding continues, think hepatic veins or retrohepatic cava and pack.',
    'An opened, sterile 3-litre irrigation or intravenous fluid bag sutured to the skin makes a perfectly serviceable Bogota bag at almost no cost.',
    'A sterile nasogastric tube cut to length and tied in with silk can act as a temporary arterial shunt when commercial shunts are not available.',
    'Once coagulation has been corrected, ongoing transfusion need means surgical bleeding; return to theatre or angiography rather than giving yet more plasma.'
  ],
  commonMistakes: [
    'Deciding on damage control too late, after prolonged attempts at repair have allowed the patient to become profoundly hypothermic and acidotic.',
    'Giving several litres of crystalloid before blood, diluting clotting factors and driving visceral oedema and abdominal compartment syndrome.',
    'Applying permissive hypotension to a patient with a severe traumatic brain injury.',
    'Forgetting tranexamic acid, or giving it beyond 3 hours after injury when it no longer helps and may harm.',
    'Ignoring ionised calcium during massive transfusion, leaving refractory hypotension and coagulopathy untreated.',
    'Stuffing packs into a liver laceration or packing so tightly that the inferior vena cava is compressed.',
    'Closing the fascia under tension at the end of a damage control laparotomy, precipitating abdominal compartment syndrome.',
    'Forming anastomoses or stomas in the unstable patient at the first operation instead of leaving bowel in discontinuity.',
    'Omitting the tertiary survey and missing injuries that were not examined at the abbreviated operation.'
  ],
  references: [
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'Rotondo MF, Schwab CW, McGonigal MD, et al. "Damage control": an approach for improved survival in exsanguinating penetrating abdominal injury. J Trauma. 1993;35(3):375–382.',
    'Stone HH, Strom PR, Mullins RJ. Management of the major coagulopathy with onset during laparotomy. Ann Surg. 1983;197(5):532–535.',
    'Brohi K, Singh J, Heron M, Coats T. Acute traumatic coagulopathy. J Trauma. 2003;54(6):1127–1130.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.',
    'Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27:80.',
    'Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.',
    'Bickell WH, Wall MJ, Pepe PE, et al. Immediate versus delayed fluid resuscitation for hypotensive patients with penetrating torso injuries. N Engl J Med. 1994;331(17):1105–1109.',
    'CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394:1713–1723.',
    'CRASH-2 collaborators. The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial. Lancet. 2011;377(9771):1096–1101.',
    'Davenport R, Curry N, Fox EE, et al. Early and empirical high-dose cryoprecipitate for hemorrhage after traumatic injury: the CRYOSTAT-2 randomized clinical trial. JAMA. 2023;330(19):1882–1891.',
    'Jansen JO, Hudson J, Cochran C, et al. Emergency department resuscitative endovascular balloon occlusion of the aorta in trauma patients with exsanguinating hemorrhage: the UK-REBOA randomized clinical trial. JAMA. 2023;330(19):1862–1871.',
    'Björck M, Kirkpatrick AW, Cheatham M, et al. Amended classification of the open abdomen. Scand J Surg. 2016;105(1):5–10.',
    'O\'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'World Health Organization. Global status report on road safety 2023. Geneva: WHO; 2023.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 26-year-old man with a gunshot wound to the abdomen undergoes laparotomy. He has a through-and-through injury of the right lobe of the liver, two small bowel perforations and an injury to the infrarenal inferior vena cava. After 50 minutes his core temperature is 34.2°C, pH 7.15 and the field is oozing diffusely. He has received 10 units of red cells. What is the most appropriate next step?`,
      options: [
        'Repair the caval injury definitively, then resect and anastomose the small bowel',
        'Ligate the vena cava, pack the liver, staple off the bowel and close temporarily',
        'Give two further units of fresh frozen plasma and continue with definitive repair',
        'Perform a formal right hepatectomy to control the liver bleeding',
        'Close the fascia primarily and transfer to ICU for rewarming'
      ],
      correctAnswer: 1,
      explanation: `This patient meets several triggers for damage control: hypothermia, acidosis below 7.2, clinical coagulopathy, large transfusion and a combination of major vascular and multiple visceral injuries. The correct approach is to abbreviate: ligate the infrarenal cava (which is tolerated), pack the liver and staple off bowel without anastomosis, then close temporarily. Definitive repair or hepatectomy prolongs operation in a failing patient. More plasma alone will not reverse the triad while the operation continues. Primary fascial closure risks abdominal compartment syndrome.`
    },
    {
      id: 'q2',
      question: `A 30-year-old woman was struck by a commercial motorcycle 40 minutes ago. She is pale, heart rate 130 beats per minute, blood pressure 82/50 mmHg, and FAST shows free fluid in Morison's pouch. She is alert and has no head injury. While the team prepares theatre, which resuscitation target is most appropriate?`,
      options: [
        'Mean arterial pressure of at least 80 mmHg with crystalloid boluses',
        'Systolic pressure above 120 mmHg using vasopressors',
        'Normal heart rate before transfer to theatre',
        'Systolic pressure of about 80–90 mmHg using blood products',
        'Central venous pressure of 12–15 mmHg using colloid'
      ],
      correctAnswer: 3,
      explanation: `In haemorrhagic shock without traumatic brain injury, the European guideline recommends permissive hypotension with a systolic target of 80–90 mmHg until bleeding is controlled, using blood products rather than crystalloid. A MAP of at least 80 mmHg is the target in severe brain injury, not here, and achieving it with crystalloid would dilute clotting factors. Driving the pressure above 120 mmHg with vasopressors increases bleeding. Normalising heart rate before theatre delays haemorrhage control. Colloids impair coagulation and CVP targets are unreliable.`
    },
    {
      id: 'q3',
      question: `In the original description of acute traumatic coagulopathy by Brohi and colleagues, about a quarter of severely injured patients had prolonged clotting times on arrival before significant fluid administration. Which combination is considered necessary to produce this early endogenous coagulopathy?`,
      options: [
        'Tissue injury combined with systemic hypoperfusion',
        'Hypothermia combined with dilution from crystalloid',
        'Acidosis combined with transfusion of stored red cells',
        'Hepatic injury combined with reduced factor synthesis',
        'Hypocalcaemia combined with citrate from plasma'
      ],
      correctAnswer: 0,
      explanation: `Acute traumatic coagulopathy occurs before significant fluid or blood has been given and requires both tissue injury and shock; tissue injury alone produces little coagulopathy. Hypoperfusion activates thrombomodulin and protein C, sheds the glycocalyx and promotes fibrinolysis. Hypothermia, dilution, acidosis and citrate-induced hypocalcaemia are important later contributors to trauma-induced coagulopathy, but they are iatrogenic or secondary and were excluded by the timing in Brohi's study. Reduced hepatic synthesis is too slow to explain coagulopathy within the first hour.`
    },
    {
      id: 'q4',
      question: `A 22-year-old man with a stab wound to the chest arrives 4 hours after injury. He is bleeding from a lacerated intercostal artery and is haemodynamically unstable. A house officer asks whether to give tranexamic acid now. What is the best response?`,
      options: [
        'Give 1 g intravenously over 10 minutes, then 1 g over 8 hours',
        'Give 2 g intravenously as a single bolus',
        'Do not start it, because benefit was not shown after 3 hours and bleeding deaths increased',
        'Give it only if viscoelastic testing shows hyperfibrinolysis',
        'Give 15 mg/kg intravenously followed by an infusion'
      ],
      correctAnswer: 2,
      explanation: `The CRASH-2 trial showed that tranexamic acid reduced death from bleeding when given within 3 hours of injury, with the greatest benefit within 1 hour. Exploratory analysis showed that treatment started after 3 hours was associated with an increase in deaths due to bleeding, so starting it at 4 hours is not recommended. The adult regimens offered would be appropriate only within that window, and 15 mg/kg is the paediatric regimen. Viscoelastic evidence of hyperfibrinolysis is not required to start tranexamic acid early, and is not a reason to start it late.`
    },
    {
      id: 'q5',
      question: `A 35-year-old man is in ICU 18 hours after a damage control laparotomy with perihepatic packing and a vacuum pack closure. He has received large volumes of blood and fluid. His peak airway pressure has risen, urine output is 10 mL per hour, and bladder pressure is 26 mmHg. What is the most appropriate management?`,
      options: [
        'Commence furosemide infusion and repeat bladder pressure in 6 hours',
        'Increase positive end-expiratory pressure to improve oxygenation',
        'Give a fluid bolus of 1 litre to improve renal perfusion',
        'Insert a nasogastric tube and observe',
        'Release the temporary closure and replace it with a looser one'
      ],
      correctAnswer: 4,
      explanation: `A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria and rising airway pressure) is abdominal compartment syndrome, and this pressure is grade IV. It requires urgent decompression; in a patient with a temporary closure, the closure is released and replaced. Diuretics and nasogastric decompression are adjuncts for milder intra-abdominal hypertension and will not reverse established compartment syndrome quickly. More fluid worsens visceral oedema. Raising PEEP addresses the symptom but further raises intrathoracic pressure without treating the cause.`
    },
    {
      id: 'q6',
      question: `During ICU monitoring after a damage control laparotomy, a nurse asks how to measure intra-abdominal pressure correctly using the urinary catheter. Which technique is standard?`,
      options: [
        'Instil 100 mL of saline, read at end-inspiration with the patient semi-recumbent',
        'Instil 50 mL of saline and zero the transducer at the symphysis pubis',
        'Instil no more than 25 mL of saline, zero at the mid-axillary line and read at end-expiration supine',
        'Read pressure through the nasogastric tube with the head raised 45 degrees',
        'Instil 25 mL of saline and read the highest value during a cough'
      ],
      correctAnswer: 2,
      explanation: `The WSACS standard is a maximal instillation volume of 25 mL of sterile saline, zeroing at the mid-axillary line at the level of the iliac crest, with the patient supine and the reading taken at end-expiration in the absence of abdominal muscle contraction. Larger volumes falsely raise the reading. Zeroing at the symphysis and reading at end-inspiration or during a cough also overestimate pressure. Head elevation raises intra-abdominal pressure. Gastric pressure can be measured, but the bladder method is the reference technique.`
    },
    {
      id: 'q7',
      question: `A 40-year-old man has a grade V liver injury after a road traffic crash. At laparotomy the Pringle manoeuvre is applied but brisk dark venous bleeding continues from behind the liver, which is contained by intact ligaments when compressed. He is hypotensive and cold. What is the best next step?`,
      options: [
        'Perihepatic packing to restore liver shape, then temporary closure',
        'Mobilise the right lobe fully to expose the retrohepatic vena cava',
        'Place packs directly into the liver laceration to fill the defect',
        'Perform an atriocaval shunt and repair the cava',
        'Perform formal right hepatectomy through the injury'
      ],
      correctAnswer: 0,
      explanation: `Continued dark bleeding despite the Pringle manoeuvre suggests hepatic vein or retrohepatic caval injury. In an unstable, cold patient, a contained retrohepatic injury should be packed, not explored: mobilising the liver releases tamponade and is frequently fatal. Packs go around the liver to compress it into its normal shape against the diaphragm and abdominal wall, not into the laceration, which separates the edges. Atriocaval shunting and formal hepatectomy are rarely successful in this situation and take far too long.`
    },
    {
      id: 'q8',
      question: `A 28-year-old man is brought in after a gunshot wound to the abdomen. Heart rate is 128 beats per minute, blood pressure 86/60 mmHg and FAST is positive. According to the Assessment of Blood Consumption score, what is his score and its implication?`,
      options: [
        'Score 2; massive transfusion unlikely',
        'Score 3; proceed to CT before deciding',
        'Score 1; observe and repeat FAST',
        'Score 2; activate the protocol only after laboratory results',
        'Score 4; predicts massive transfusion and justifies early protocol activation'
      ],
      correctAnswer: 4,
      explanation: `The ABC score gives one point each for penetrating mechanism, systolic blood pressure 90 mmHg or less, heart rate 120 or more and a positive FAST. This patient scores 4. A score of 2 or more predicts massive transfusion and is a common trigger for activating the massive transfusion protocol without waiting for laboratory results. A shocked patient with a positive FAST after penetrating injury needs laparotomy, not CT, so the option suggesting CT is wrong. The remaining options miscalculate the score.`
    },
    {
      id: 'q9',
      question: `A massive transfusion protocol is running for a 45-year-old woman with pelvic and liver injuries. After 8 units of red cells and 6 units of plasma her blood pressure is persistently low despite volume, and a blood gas shows ionised calcium 0.82 mmol/L. What is the most appropriate immediate treatment?`,
      options: [
        'Sodium bicarbonate 50 mmol intravenously',
        'Calcium chloride 10% 10 mL intravenously via a large vein',
        'Recombinant activated factor VII',
        'Adrenaline infusion titrated to blood pressure',
        'Further crystalloid bolus of 1 litre'
      ],
      correctAnswer: 1,
      explanation: `Citrate in stored blood products binds ionised calcium, and hypocalcaemia causes hypotension, reduced myocardial contractility and coagulopathy. Ionised calcium of 0.82 mmol/L is markedly low and should be corrected immediately with calcium chloride 10% 10 mL or calcium gluconate 10% 30 mL. Bicarbonate further lowers ionised calcium and does not treat the cause. Recombinant factor VIIa is a last resort and is ineffective with uncorrected hypocalcaemia. Vasopressors and crystalloid do not address the underlying deficit.`
    },
    {
      id: 'q10',
      question: `The PROPPR trial compared transfusion of plasma, platelets and red cells in a 1:1:1 ratio with a 1:1:2 ratio in severely injured patients. Which statement best describes its findings?`,
      options: [
        'The 1:1:1 group had significantly lower 30-day mortality',
        'The 1:1:2 group had fewer deaths from exsanguination',
        'The 1:1:1 group had more thromboembolic complications',
        'Overall mortality did not differ, but more 1:1:1 patients achieved haemostasis and fewer died of exsanguination at 24 hours',
        'The trial was stopped early because of harm in the 1:1:1 group'
      ],
      correctAnswer: 3,
      explanation: `PROPPR (JAMA 2015) randomised 680 patients and found no significant difference in mortality at 24 hours or 30 days. However, the 1:1:1 group more often achieved haemostasis and had fewer deaths from exsanguination in the first 24 hours, without an increase in complications such as thromboembolism or organ failure. Claiming lower 30-day mortality overstates the result, the exsanguination finding favoured 1:1:1 not 1:1:2, and the trial was not stopped early for harm. Most protocols now aim for ratios close to 1:1:1.`
    },
    {
      id: 'q11',
      question: `A 24-year-old man has a gunshot wound to the thigh with a transected superficial femoral artery and vein, and a femoral fracture. He also had a damage control laparotomy and remains acidotic and cold. Which is the most appropriate management of the limb at this operation?`,
      options: [
        'Temporary intravascular shunt, external fixation and four-compartment fasciotomy',
        'Ligation of the artery and vein with delayed amputation if needed',
        'Reversed saphenous vein graft and intramedullary nailing of the femur',
        'Primary above-knee amputation',
        'Arterial repair alone without fasciotomy'
      ],
      correctAnswer: 0,
      explanation: `In the physiologically exhausted patient, a temporary shunt restores perfusion quickly, external fixation stabilises the fracture without a long nailing procedure, and prophylactic four-compartment fasciotomy prevents compartment syndrome after ischaemia and combined arterial and venous injury. Definitive vein grafting and nailing take too long at the first operation. Ligation of the superficial femoral artery carries a high risk of limb loss. Primary amputation is reserved for unsalvageable limbs. Omitting fasciotomy after a period of ischaemia invites compartment syndrome.`
    },
    {
      id: 'q12',
      question: `A 50-year-old man on warfarin for atrial fibrillation sustains a splenic injury in a fall and is bleeding. His INR is 3.8. Which is the most appropriate reversal strategy alongside haemorrhage control?`,
      options: [
        'Oral vitamin K 2 mg only',
        'Protamine sulphate 50 mg intravenously',
        'Four-factor prothrombin complex concentrate plus intravenous vitamin K 5–10 mg',
        'Idarucizumab 5 g intravenously',
        'Tranexamic acid alone'
      ],
      correctAnswer: 2,
      explanation: `Major bleeding on warfarin requires rapid reversal with four-factor prothrombin complex concentrate, which replaces factors II, VII, IX and X within minutes, plus intravenous vitamin K to sustain reversal. Fresh frozen plasma is a slower, larger-volume alternative where concentrate is unavailable. Oral low-dose vitamin K is for non-bleeding over-anticoagulation and is too slow. Protamine reverses heparin and idarucizumab reverses dabigatran, not warfarin. Tranexamic acid may be given but does not reverse the anticoagulant effect.`
    },
    {
      id: 'q13',
      question: `A 32-year-old man is brought in after a motorcycle crash with an unstable pelvic fracture. He is hypotensive despite 4 units of blood and a sheet binder over the iliac crests. FAST is negative. The hospital has no interventional radiology service. What is the best next step?`,
      options: [
        'Remove the binder and examine the pelvis for stability',
        'Proceed to CT of the abdomen and pelvis',
        'Laparotomy and opening of the pelvic retroperitoneal haematoma',
        'Bilateral internal iliac artery ligation through a transperitoneal approach as first choice',
        'Reposition the binder over the greater trochanters and perform preperitoneal pelvic packing with external fixation'
      ],
      correctAnswer: 4,
      explanation: `A binder over the iliac crests is incorrectly placed; it should be centred on the greater trochanters. Without angiography, preperitoneal pelvic packing with external fixation is the appropriate damage control option for a non-responder with a negative FAST, since most pelvic bleeding is venous. Repeated examination disturbs clot. A non-responder should not go to CT. Opening a blunt pelvic haematoma releases tamponade. Internal iliac ligation does not control venous bleeding and is not the first choice.`
    },
    {
      id: 'q14',
      question: `A 27-year-old man with a severe traumatic brain injury (GCS 6) and a bleeding splenic injury is being resuscitated before laparotomy. Which haemodynamic strategy is most appropriate?`,
      options: [
        'Permissive hypotension with systolic pressure 80–90 mmHg',
        'Withhold all fluids until the spleen is removed',
        'Target a palpable radial pulse only',
        'Maintain mean arterial pressure of at least 80 mmHg with blood products and rapid haemorrhage control',
        'Hypertonic saline to a systolic pressure above 160 mmHg'
      ],
      correctAnswer: 3,
      explanation: `Hypotension markedly worsens outcome after severe brain injury by reducing cerebral perfusion. Permissive hypotension is therefore contraindicated, and the European guideline recommends a mean arterial pressure of at least 80 mmHg, achieved with blood products while rapid haemorrhage control is obtained. Withholding fluids or targeting only a radial pulse would allow cerebral hypoperfusion. Driving systolic pressure above 160 mmHg is not a recognised target and would worsen splenic bleeding. The solution is fast surgical control so that pressure can be safely supported.`
    },
    {
      id: 'q15',
      question: `At a damage control laparotomy, a 30-year-old man is found to have a destructive injury of the mid-jejunum and a transected sigmoid colon with faecal soiling. His pH is 7.12 and temperature 34.5°C. How should the bowel injuries be managed at this operation?`,
      options: [
        'Resect and perform primary anastomoses of both injuries',
        'Staple off both injured segments and leave the bowel in discontinuity',
        'Resect the jejunum with anastomosis and form an end colostomy',
        'Exteriorise both injuries as stomas',
        'Oversew the perforations and close the fascia'
      ],
      correctAnswer: 1,
      explanation: `In damage control, contamination is controlled by stapling off or ligating injured bowel, leaving it in discontinuity, and washing out the abdomen. Anastomoses are avoided because they take time and fail in the hypoperfused, oedematous, coagulopathic patient. Stomas are usually deferred to the re-look, because oedematous bowel and abdominal wall make stomas difficult and prone to retraction. Simple oversewing is inadequate for destructive injuries, and fascial closure at a damage control operation risks abdominal compartment syndrome.`
    },
    {
      id: 'q16',
      question: `A patient is in ICU 36 hours after damage control laparotomy with perihepatic packs. He is now warm (36.8°C), lactate is 1.6 mmol/L, INR 1.3 and he is off vasopressors. When should the packs ideally be removed?`,
      options: [
        'After 7 days to minimise the risk of re-bleeding',
        'Only when the patient can be extubated',
        'Never; they should be left to be absorbed',
        'Only after a CT scan shows resolution of haematoma',
        'Now, at a planned re-look, since physiology has been restored'
      ],
      correctAnswer: 4,
      explanation: `The planned re-look is undertaken once physiology is restored, typically at 24–48 hours, and this patient meets the criteria. Packs left for more than about 72 hours are associated with increasing intra-abdominal sepsis, so waiting a week is inappropriate, while removal before physiology is corrected risks re-bleeding. Extubation is not required before re-operation. Packs are never left permanently. CT is not needed to time pack removal; the decision is physiological.`
    },
    {
      id: 'q17',
      question: `A 23-year-old man has had a damage control laparotomy at a general hospital. Coagulation has been corrected (INR 1.2, fibrinogen 2.4 g/L, platelets 140 × 10⁹/L) and he is warm, but over 6 hours he has needed 5 further units of blood and fresh blood is collecting in the vacuum dressing. What is the most appropriate action?`,
      options: [
        'Give 4 more units of fresh frozen plasma and observe',
        'Return to theatre for re-exploration of a likely surgical bleeding source',
        'Give recombinant factor VIIa and observe',
        'Increase suction on the vacuum dressing',
        'Start therapeutic heparin to prevent shunt thrombosis'
      ],
      correctAnswer: 1,
      explanation: `When coagulation, temperature and calcium have been corrected and transfusion requirement continues, the bleeding should be regarded as surgical until proven otherwise. The patient needs urgent re-exploration, or angiography where available and appropriate. More plasma will not help when coagulation tests are normal. Recombinant factor VIIa is not a substitute for surgical control. Increasing suction may aggravate bleeding. Therapeutic heparin is contraindicated in a bleeding patient.`
    },
    {
      id: 'q18',
      question: `A 4-year-old child with a liver injury after being hit by a car is bleeding and requires transfusion. Which statement about her resuscitation is correct?`,
      options: [
        'Hypotension is a late sign, and blood should be given early in volumes of about 10–20 mL/kg',
        'Children have a smaller blood volume per kilogram than adults',
        'Tranexamic acid is contraindicated in children',
        'Crystalloid boluses of 60 mL/kg should be given before blood',
        'Abdominal compartment syndrome occurs only above 25 mmHg in children'
      ],
      correctAnswer: 0,
      explanation: `Children compensate well for blood loss and maintain blood pressure until up to 30–40% of volume is lost, so hypotension is late and ominous. Blood is given early in aliquots of 10–20 mL/kg. Children have a larger blood volume per kilogram (about 80 mL/kg) than adults. Tranexamic acid is used at 15 mg/kg followed by an infusion. Large crystalloid boluses dilute clotting factors and worsen oedema. WSACS defines paediatric compartment syndrome as a sustained pressure above 10 mmHg with organ dysfunction.`
    },
    {
      id: 'q19',
      question: `A 29-year-old woman at 32 weeks of gestation is brought in after a road crash with abdominal pain. Her blood pressure is 100/60 mmHg and heart rate 110 beats per minute, and the cardiotocograph shows fetal tachycardia with reduced variability. She is lying supine on a spinal board. What is the first intervention?`,
      options: [
        'Immediate caesarean section for fetal distress',
        'Administer anti-D immunoglobulin',
        'Give a vasopressor to raise maternal blood pressure',
        'Displace the uterus manually to the left and start blood-based resuscitation',
        'Obtain an abdominal CT before any treatment'
      ],
      correctAnswer: 3,
      explanation: `Fetal distress may be the first sign of maternal hypovolaemia, because uteroplacental flow falls before maternal signs become obvious. Aortocaval compression by the supine gravid uterus also reduces venous return. The first steps are manual left uterine displacement while maintaining spinal precautions, and resuscitation of the mother with blood. Treating the mother is the best treatment for the fetus. Immediate caesarean section before maternal resuscitation is inappropriate. Anti-D is given later if indicated. Vasopressors reduce uterine perfusion, and CT before resuscitation is unsafe.`
    },
    {
      id: 'q20',
      question: `At the end of a damage control laparotomy in a teaching hospital without commercial negative pressure systems, the bowel is oedematous and fascial closure would be under tension. Which temporary abdominal closure is most appropriate?`,
      options: [
        'Mass closure of the fascia with a continuous nylon suture',
        'Closure of skin only with towel clips',
        'A vacuum pack with a perforated plastic sheet, gauze, drains and occlusive drape on suction',
        'Leave the abdomen open with dry gauze directly on the bowel',
        'Primary placement of permanent polypropylene mesh'
      ],
      correctAnswer: 2,
      explanation: `A Barker-type vacuum pack uses cheap materials (a perforated non-adherent plastic sheet over the viscera, gauze or towels, drains and an adhesive drape attached to suction) and controls fluid, allows measurement of losses, reduces fascial retraction and permits rapid re-entry. Tight fascial closure risks abdominal compartment syndrome. Skin-only closure is fast but also raises abdominal pressure. Dry gauze on exposed bowel promotes fistulae. Permanent synthetic mesh in a contaminated field risks infection and fistula.`
    },
    {
      id: 'q21',
      question: `A 38-year-old man has a gunshot wound to the abdomen with a large zone 1 central retroperitoneal haematoma and injury to the superior mesenteric artery. He is cold and acidotic. What is the most appropriate management of the arterial injury?`,
      options: [
        'Ligation of the superior mesenteric artery',
        'Leave the haematoma unexplored',
        'Interposition vein graft at the first operation',
        'Insertion of a temporary intravascular shunt with planned later repair',
        'Embolisation of the superior mesenteric artery'
      ],
      correctAnswer: 3,
      explanation: `Central retroperitoneal haematomas must always be explored after obtaining proximal control. Ligation of the superior mesenteric artery risks extensive infarction of the small bowel and right colon, so in damage control the vessel is shunted, with definitive repair at the re-look. An interposition graft takes too long in a patient with established triad physiology. Leaving a central haematoma unexplored after penetrating trauma is wrong. Embolising the main superior mesenteric artery would cause the same ischaemia as ligation.`
    },
    {
      id: 'q22',
      question: `A 31-year-old man had a damage control laparotomy 10 days ago. The abdomen remains open with a vacuum dressing, and the bowel is now adherent to the abdominal wall edges. Small bowel effluent appears in the wound from an opening on the surface of an exposed loop with no overlying tissue. What is the most appropriate approach?`,
      options: [
        'Immediate laparotomy and resection of the fistulous loop',
        'Suture repair of the opening and continue the vacuum dressing',
        'Stop all nutrition until the fistula closes spontaneously',
        'Primary fascial closure over the fistula',
        'Isolate the effluent, control sepsis, optimise nutrition and plan delayed definitive repair'
      ],
      correctAnswer: 4,
      explanation: `This is an enteroatmospheric fistula in an open abdomen with fixed bowel. It cannot close spontaneously because there is no tract. Management is sepsis control, nutrition, fluid replacement, skin protection and isolation of effluent with a floating stoma or fistula isolation device so the rest of the wound can granulate and be grafted. Definitive repair is delayed for 6–12 months. Early laparotomy into a frozen abdomen causes further enterotomies. Suture repair of the bowel usually fails. Starving the patient worsens outcome. Fascial closure is impossible.`
    },
    {
      id: 'q23',
      question: `A 26-year-old man in a Nigerian teaching hospital is bleeding after a gunshot wound to the abdomen. Packed red cells and a few units of fresh frozen plasma are available, but there are no platelets or cryoprecipitate tonight, and several relatives of compatible blood groups are present. Which product strategy is most likely to provide haemostatic support?`,
      options: [
        'Fresh whole blood from screened, compatible donors alongside available plasma',
        'Packed red cells alone with crystalloid boluses',
        'Hydroxyethyl starch to maintain volume',
        'Albumin 20% to raise oncotic pressure',
        'Recombinant factor VIIa before any blood'
      ],
      correctAnswer: 0,
      explanation: `Fresh whole blood contains red cells, functional platelets and clotting factors in physiological proportions and, where components are unavailable, is often the best haemostatic product in low-resource settings, provided it is compatible and screened according to national guidance. Red cells with crystalloid alone cause dilutional coagulopathy. Hydroxyethyl starch impairs coagulation and renal function. Albumin carries no clotting factors. Recombinant factor VIIa is ineffective without adequate fibrinogen and platelets and is not first-line.`
    },
    {
      id: 'q24',
      question: `A 33-year-old man with a penetrating chest injury has a chest drain inserted. The initial drainage is 1,700 mL of blood, and he remains hypotensive despite blood. At thoracotomy, a missile tract passes through the lower lobe of the left lung with bleeding from within the tract. What is the most appropriate procedure?`,
      options: [
        'Left pneumonectomy',
        'Formal left lower lobectomy',
        'Pulmonary tractotomy with a linear stapler and ligation of vessels within the tract',
        'Oversew the entry and exit holes only',
        'Pack the chest and close without addressing the lung'
      ],
      correctAnswer: 2,
      explanation: `An initial drainage of 1,500 mL or more of blood is an indication for thoracotomy. For a bleeding through-and-through lung tract, tractotomy opens the tract with a linear stapler, exposing bleeding vessels and air leaks for direct ligation, and preserves lung tissue. Anatomical resections such as lobectomy and especially pneumonectomy carry very high mortality in trauma and are avoided where possible. Oversewing entry and exit holes leaves bleeding within the tract and risks air embolism or intraparenchymal haematoma. Packing alone does not control parenchymal bleeding.`
    },
    {
      id: 'q25',
      question: `During a damage control laparotomy a patient's oesophageal temperature is 33.8°C. The laboratory coagulation screen returns with an INR of 1.3. Why might this result underestimate his coagulopathy?`,
      options: [
        'The INR is affected only by heparin',
        'Laboratory tests are performed at 37°C and do not reflect the effect of hypothermia on clotting enzymes',
        'Hypothermia shortens the prothrombin time',
        'The INR measures platelet function, which is normal in hypothermia',
        'Hypothermia increases fibrinogen synthesis'
      ],
      correctAnswer: 1,
      explanation: `Coagulation assays are performed on plasma warmed to 37°C, so they do not detect the slowing of temperature-dependent clotting enzymes and platelet function that occurs in the cold patient. A near-normal INR can therefore coexist with severe clinical coagulopathy. Hypothermia prolongs rather than shortens clotting times in vivo. The INR measures the extrinsic and common pathway and does not assess platelets; hypothermia impairs platelet function. Heparin mainly affects aPTT, and hypothermia does not increase fibrinogen synthesis.`
    }
  ]
};

export default article;
