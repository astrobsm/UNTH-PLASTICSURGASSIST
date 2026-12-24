import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Emergencies: Recognition and Management of Time-Critical Conditions`,

  overview: `A surgical emergency is any condition in which delay in recognition or treatment converts a recoverable situation into death, the loss of a limb or organ, or permanent disability. What unites conditions as different as a ruptured abdominal aortic aneurysm, a torted testis, a necrotising infection of the perineum and a tight compartment in the leg is not their anatomy but their **clock**. Each has a window, sometimes minutes and sometimes a few hours, within which correct action saves tissue and life, and after which the best surgery in the world can only salvage what is left.

This lecture is about the clock. It does not attempt to replace the dedicated library articles on the acute abdomen, trauma, burns or individual organ systems. Instead it gives the house officer, the final-year student and the registrar on call a single framework for the patient who is about to deteriorate: how to recognise that a patient is sick, how to resuscitate while diagnosing, how to decide what must happen in the next ten minutes, the next hour and the next six hours, and how to deliver definitive source control. The framework is then applied to the classic time-critical conditions that every surgeon must know: the failing airway, haemorrhagic and septic shock, ruptured aortic aneurysm, acute limb ischaemia, acute mesenteric ischaemia, acute compartment syndrome, necrotising soft tissue infection, testicular torsion and other urological emergencies, oesophageal perforation, toxic megacolon and the gastrointestinal catastrophes that dominate emergency theatre lists in Nigeria.

Three themes run through the whole lecture. The first is that **physiology comes before anatomy**: the patient dies of hypoxia, hypovolaemia and sepsis long before the precise diagnosis is known, so the ABCDE approach starts at the door. The second is that **source control is part of resuscitation** and not something that follows it: you cannot resuscitate a patient out of a bleeding aorta or a perforated ileum, and attempting to do so only wastes the window. The third is that in our setting the greatest killer is **delay**: delay in deciding to seek care, delay in reaching a hospital that can operate, and delay inside the hospital waiting for blood, investigations, a theatre slot or a decision. A surgeon who understands where delay occurs can shorten it, and that is often worth more than any refinement of operative technique.

By the end of this lecture the reader should be able to pick out the sick patient from the crowd in a busy emergency room, classify the urgency of the intervention needed, start the correct first-hour treatment for each of the major conditions, and know when to operate, when to transfer and when to use a damage control strategy.`,

  learningObjectives: [
    `Define a surgical emergency, classify the urgency of surgical intervention using the NCEPOD categories, and state the time windows that govern outcome in the major time-critical conditions.`,
    `Recognise the deteriorating surgical patient using a structured ABCDE assessment, early warning scores, shock classification and markers of hypoperfusion such as lactate and base deficit.`,
    `Outline first-hour management of sepsis and septic shock in a surgical patient, including the timing of antibiotics, fluid resuscitation and source control.`,
    `Describe the recognition and emergency management of the failing airway, including the cannot intubate, cannot oxygenate scenario and front-of-neck access.`,
    `Diagnose and plan management for ruptured abdominal aortic aneurysm, acute limb ischaemia, acute mesenteric ischaemia and acute compartment syndrome, including the use of the Rutherford classification and compartment pressure thresholds.`,
    `Recognise necrotising soft tissue infection and testicular torsion early, apply the LRINEC and TWIST scores appropriately, and explain why neither score should delay surgery when clinical suspicion is high.`,
    `Explain the principles of damage control surgery and damage control resuscitation, including the lethal triad and the indications for an abbreviated laparotomy.`,
    `Adapt the recognition and management of surgical emergencies to children, older adults and pregnant women, and to practice in a resource-limited Nigerian setting.`,
  ],

  sections: [
    {
      title: `Definitions, Urgency and the Burden of Disease`,
      content: `A surgical emergency exists when the natural history of a condition, untreated, leads within hours to death or irreversible loss of function, and when that course can be altered by timely operative or procedural intervention. The definition has two halves and both matter. A massive stroke is time-critical but not usually surgical; a large inguinal hernia is surgical but not time-critical until it strangulates.

It is useful to think of every emergency as having three linked clocks:

- **The physiological clock**: how long the patient can survive the current derangement (minutes in exsanguination or an obstructed airway, hours in septic shock).
- **The tissue clock**: how long an ischaemic organ survives (roughly 4–6 hours for skeletal muscle and the testis, and less for small bowel and brain).
- **The contamination clock**: how quickly infection spreads and toxins accumulate (hours in necrotising fasciitis and faecal peritonitis).

The surgeon's job is to stop the fastest clock first. In a patient with a ruptured spleen and a femoral shaft fracture, bleeding is the fastest clock; in a patient with an ischaemic leg and stable vital signs, the tissue clock dominates.`,
      subsections: [
        {
          title: `Classifying urgency: the NCEPOD categories`,
          content: `The National Confidential Enquiry into Patient Outcome and Death (NCEPOD) classification of intervention, introduced in 2004 and widely used for booking emergency theatre, gives a shared language for urgency. Using it on the theatre booking form avoids arguments about whose case "goes first".

| Category | Definition | Target time | Examples |
|---|---|---|---|
| Immediate (life saving) | Simultaneous resuscitation and surgery | Within minutes | Ruptured aortic aneurysm, exsanguinating trauma, failed airway |
| Immediate (limb or organ saving) | Intervention to save limb or organ | Normally within minutes of the decision | Testicular torsion, acute limb ischaemia, compartment syndrome |
| Urgent | Acute onset or deterioration threatening life, limb or organ | Within hours of decision | Perforated viscus, necrotising fasciitis, strangulated hernia |
| Expedited | Stable patient needing early intervention | Within days | Closed fracture fixation, interval drainage |
| Elective | Planned at a time to suit patient and hospital | Planned | Hernia repair, cholecystectomy |

Necrotising fasciitis is often booked as "urgent" but behaves like an immediate case: the tissue dies while the patient waits. When in doubt, book up a category and explain why.`,
        },
        {
          title: `Time windows that matter`,
          content: `The windows below are approximate and are taught because they focus attention, not because tissue dies to the minute. Collateral circulation, temperature, the degree of occlusion and the patient's physiology all modify them.

| Condition | Critical window | What happens after it |
|---|---|---|
| Complete airway obstruction | 3–5 minutes | Hypoxic cardiac arrest, brain injury |
| Tension pneumothorax | Minutes | Obstructive shock and arrest |
| Free intraperitoneal aortic rupture | Minutes | Exsanguination |
| Testicular torsion | About 6 hours | Salvage falls steeply; very low after 24 hours |
| Acute limb ischaemia with neurological deficit | About 6 hours | Irreversible muscle necrosis, amputation |
| Acute compartment syndrome | About 6 hours of raised pressure | Muscle necrosis, Volkmann contracture |
| Acute mesenteric ischaemia | Hours | Transmural infarction, peritonitis |
| Necrotising soft tissue infection | Hours | Spreading necrosis, septic shock |
| Septic shock | Each hour of delay to antibiotics | Rising mortality |

The single most useful habit for the on-call doctor is to write the time of onset of symptoms in the notes. It turns a vague history into a decision.`,
        },
        {
          title: `The global burden of emergency surgery`,
          content: `Emergency surgical conditions account for a large share of the global burden of disease that is treatable with surgery. The Lancet Commission on Global Surgery (2015) estimated that about five billion people lack access to safe, affordable and timely surgical and anaesthesia care, and that an additional 143 million procedures are needed each year in low- and middle-income countries. The Commission chose three "bellwether" procedures, caesarean section, laparotomy and treatment of open fracture, precisely because a health system that can perform them at any hour can manage most emergencies.

In high-income settings, emergency laparotomy alone carries a 30-day mortality of around one in ten, much higher than elective major surgery, and national audits such as the UK National Emergency Laparotomy Audit have shown that consultant presence, early antibiotics, timely theatre access and postoperative critical care improve survival.`,
        },
        {
          title: `The Nigerian and West African pattern`,
          content: `The case mix in Nigerian teaching hospitals differs from Western textbooks in ways that matter for the examination and for practice:

- **Typhoid intestinal perforation** remains a common cause of generalised peritonitis in children and young adults, with high reported mortality in West African series, largely driven by late presentation and established sepsis.
- **Strangulated external hernias**, especially inguinal hernias neglected for years, are a frequent cause of intestinal obstruction and gangrenous bowel.
- **Sigmoid volvulus** is common across the so-called volvulus belt of Africa, the Middle East and South America, and presents as massive painless distension in adult men.
- **Trauma** from road traffic crashes, particularly motorcycle (okada) crashes, and from interpersonal violence fills emergency rooms; burns from kerosene and petrol add a large share.
- **Necrotising soft tissue infections**, including Fournier gangrene, are frequently seen, often in people with uncontrolled diabetes, HIV infection or neglected perineal sepsis.
- **Volkmann ischaemic contracture** from tight splints applied by traditional bone setters is a distinctively local and preventable consequence of compartment syndrome.
- **Ludwig angina** and deep neck infections from neglected dental sepsis are a recurrent cause of airway emergencies.

Conversely, ruptured abdominal aortic aneurysm and atherosclerotic acute mesenteric ischaemia are reported less often in black African populations than in Western ones, although the burden is probably underestimated because many patients die before reaching hospital and autopsy rates are low. Rising rates of diabetes, hypertension, smoking and longevity mean that vascular emergencies are increasing, and the Nigerian surgeon must not dismiss them.`,
        },
        {
          title: `The three delays`,
          content: `The "three delays" model, first described by Thaddeus and Maine for maternal mortality, maps directly onto surgical emergencies:

| Delay | Description | Typical causes in our setting |
|---|---|---|
| First delay | Deciding to seek care | Cost, belief in spiritual causes, trial of herbal treatment, patent medicine stores, fear of surgery |
| Second delay | Reaching a facility that can treat | Distance, roads, transport cost, referral between facilities without surgical capacity |
| Third delay | Receiving definitive care after arrival | Payment before treatment, no blood, no theatre space, no anaesthetist, investigations sent off-site, indecision |

The surgeon controls the third delay directly. A hospital that can take a patient with peritonitis from the emergency room to theatre within a few hours, with blood on the way and antibiotics already given, has removed the delay that is most within its power.`,
        },
      ],
    },
    {
      title: `Recognising the Sick Surgical Patient`,
      content: `Most patients who die after emergency surgery show signs of deterioration for hours before the event. The commonest failure is not lack of knowledge but **failure to recognise and escalate**. Recognition depends on a systematic assessment, regular observation and the willingness of the junior doctor to call for help.

The primary survey (ABCDE) is not only for trauma. Every acutely unwell surgical patient should be assessed in this order, treating each problem as it is found:

- **A, airway**: Is the patient talking? Listen for stridor, gurgling or snoring; look for swelling of the floor of the mouth or neck.
- **B, breathing**: Respiratory rate (the most sensitive and most neglected vital sign), oxygen saturation, chest expansion, percussion and air entry.
- **C, circulation**: Pulse rate and volume, blood pressure, capillary refill time, skin temperature, urine output, and obvious bleeding.
- **D, disability**: Level of consciousness (AVPU or Glasgow Coma Scale), pupils, blood glucose.
- **E, exposure**: Examine the whole patient, including the back, perineum and limbs, while preventing hypothermia.`,
      subsections: [
        {
          title: `Early warning scores`,
          content: `Aggregate track-and-trigger systems such as the Royal College of Physicians National Early Warning Score 2 (NEWS2) score respiratory rate, oxygen saturation, supplemental oxygen, temperature, systolic blood pressure, heart rate and level of consciousness. A total of 5 or more, or a score of 3 in any single parameter, should prompt urgent review; a total of 7 or more indicates an emergency response by a team with critical care skills.

Scores are tools to make deterioration visible. They are blunted by beta blockers, by the young patient's ability to compensate and by poor observation practice. A nurse who says "I am worried about this patient" is giving a clinical sign of real value even when the score is low.`,
        },
        {
          title: `Classifying haemorrhagic shock`,
          content: `Shock is inadequate tissue perfusion and oxygen delivery. In surgical practice the commonest causes are hypovolaemia (haemorrhage, third-space loss in obstruction and peritonitis, burns) and sepsis, followed by obstructive causes (tension pneumothorax, cardiac tamponade) and cardiogenic causes.

The Advanced Trauma Life Support (ATLS) classes of haemorrhage, in the tenth edition, link estimated blood loss to physiology:

| Feature | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | More than 40% |
| Heart rate | Normal | Normal or slightly raised | Raised | Greatly raised |
| Blood pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Slightly anxious | Anxious | Anxious or confused | Confused or lethargic |
| Base deficit (mmol/L) | 0 to minus 2 | Minus 2 to minus 6 | Minus 6 to minus 10 | Minus 10 or worse |
| Need for blood | Monitor | Possible | Yes | Massive transfusion protocol |

The most important lesson of this table is that **hypotension is a late sign**. A young adult may lose up to 30% of circulating volume with a normal systolic pressure, compensating by vasoconstriction and tachycardia. A narrowed pulse pressure, cool peripheries, tachypnoea and anxiety are the early signs.`,
        },
        {
          title: `Markers of hypoperfusion`,
          content: `Blood lactate and base deficit on a blood gas give an objective measure of tissue hypoperfusion, and point-of-care lactate meters are inexpensive enough for most emergency rooms.

- A lactate above 2 mmol/L in a patient with suspected infection indicates hypoperfusion; above 4 mmol/L carries a markedly higher mortality.
- Septic shock in the Sepsis-3 definition requires vasopressors to maintain a mean arterial pressure of 65 mmHg **and** a lactate above 2 mmol/L despite adequate fluid resuscitation.
- A normal lactate does **not** exclude mesenteric ischaemia or early necrotising infection; a raised lactate has many causes, including metformin, liver failure and seizures.
- Trends matter more than single values: lactate that fails to clear after resuscitation suggests ongoing bleeding or an uncontrolled source.

Urine output is the cheapest perfusion monitor available. A urinary catheter with hourly measurement (target at least 0.5 mL/kg/hour in adults, 1 mL/kg/hour in children and 2 mL/kg/hour in infants) should be placed early in every shocked patient.`,
        },
      ],
    },
    {
      title: `Sepsis, Septic Shock and Source Control`,
      content: `Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection (Sepsis-3, 2016). Organ dysfunction is identified by an acute rise of 2 or more points in the Sequential Organ Failure Assessment (SOFA) score. The quick SOFA (qSOFA) uses three bedside criteria: respiratory rate of 22 or more per minute, altered mentation and systolic blood pressure of 100 mmHg or less. A qSOFA of 2 or more identifies patients at higher risk of death, but the 2021 Surviving Sepsis Campaign guidelines recommend **against** using qSOFA alone as a screening tool, because it misses many patients who are septic; NEWS2 or clinical judgement should be used alongside it.

In surgical practice the source is usually intra-abdominal (perforation, anastomotic leak, abscess, cholangitis), soft tissue (necrotising infection, abscess, infected wound) or urinary (obstructed infected kidney). The defining feature of surgical sepsis is that **antibiotics alone will fail** if a collection, necrotic tissue or an ongoing leak is not dealt with.`,
      subsections: [
        {
          title: `First-hour management`,
          content: `The Surviving Sepsis Campaign guidance can be organised into a first-hour plan:

1. Give oxygen to maintain saturation, and assess the airway.
2. Take blood cultures (two sets) and a lactate, ideally before antibiotics, but never let cultures delay treatment.
3. Give broad-spectrum intravenous antibiotics: within 1 hour for probable sepsis or any shock, and within 3 hours where sepsis is possible but shock is absent and the diagnosis is uncertain.
4. Give balanced crystalloid for hypoperfusion; the guidelines suggest at least 30 mL/kg within the first 3 hours, reassessing after each bolus for response and for fluid overload.
5. Start noradrenaline (norepinephrine) if mean arterial pressure remains below 65 mmHg after fluids; it may be started peripherally through a good cannula while central access is arranged.
6. Catheterise and measure urine output hourly.
7. Identify the source and plan its control.

Empirical antibiotic choice follows local antibiograms. For community-acquired intra-abdominal sepsis a third-generation cephalosporin such as ceftriaxone 2 g intravenously daily plus metronidazole 500 mg intravenously 8 hourly is common practice in Nigeria; for hospital-acquired infection, septic shock or suspected resistant organisms, piperacillin-tazobactam 4.5 g intravenously 6–8 hourly or a carbapenem such as meropenem 1 g intravenously 8 hourly is used. Guidelines differ by region, and rising rates of extended-spectrum beta-lactamase producing Gram-negative organisms in Nigerian hospitals make culture results essential.`,
        },
        {
          title: `Principles of source control`,
          content: `Source control means every physical measure used to eliminate a focus of infection, control ongoing contamination and restore anatomy and function. It has four components:

- **Drainage** of abscesses and infected collections, percutaneously where imaging and expertise exist, or surgically.
- **Debridement** of infected necrotic tissue (necrotising fasciitis, infected pancreatic necrosis when indicated, gangrenous bowel).
- **Device removal** where an infected catheter, mesh or implant is the source.
- **Definitive measures** that stop contamination: closure of a perforation, resection of a gangrenous segment, decompression of an obstructed infected biliary or urinary tract.

The Surviving Sepsis Campaign recommends that a source requiring emergency control is identified or excluded rapidly and that the intervention is carried out as soon as medically and logistically practical. The 2021 guideline sets no fixed deadline; earlier editions and most surgical authorities suggest within about 6–12 hours of diagnosis for most intra-abdominal sources, and sooner for necrotising soft tissue infection and septic shock. The phrase "resuscitate until fit for theatre" is dangerous when the source itself is driving the shock; the correct approach is to resuscitate **towards** theatre, starting surgery as soon as the patient is stable enough to be anaesthetised, and continuing resuscitation on the table.`,
        },
      ],
    },
    {
      title: `The Failing Airway and the Surgical Airway`,
      content: `Airway obstruction kills faster than any other emergency, and the surgeon is often the person called when the airway cannot be secured from above. Causes in surgical practice include facial and neck trauma, burns and inhalation injury, expanding neck haematoma after thyroid or neck surgery, deep neck space infections such as Ludwig angina, laryngeal tumours, foreign bodies and angio-oedema.

Warning signs of impending obstruction are stridor, a hoarse or muffled voice, drooling, inability to lie flat, use of accessory muscles, agitation and, late, cyanosis and falling consciousness. The patient who insists on sitting forward and will not lie down is telling you that the airway is critical. **Do not lay such a patient flat, sedate them or send them for a CT scan without airway control.**`,
      subsections: [
        {
          title: `Difficult Airway Society approach`,
          content: `The Difficult Airway Society (DAS) 2015 guidelines for unanticipated difficult intubation describe a sequence of plans:

| Plan | Aim | Key actions |
|---|---|---|
| Plan A | Tracheal intubation | Optimal position, preoxygenation, maximum three attempts plus one by a more experienced operator, video laryngoscopy |
| Plan B | Maintain oxygenation via supraglottic airway | Second-generation supraglottic device, maximum three attempts |
| Plan C | Final attempt at face-mask ventilation | Two-person technique, consider waking the patient |
| Plan D | Front-of-neck access | Declare "cannot intubate, cannot oxygenate", scalpel cricothyroidotomy |

The cannot intubate, cannot oxygenate (CICO) situation must be **declared out loud** so that the team moves to Plan D without hesitation. The commonest error in CICO is delay while repeated futile attempts at intubation are made.`,
        },
        {
          title: `Scalpel cricothyroidotomy technique`,
          content: `DAS recommends the scalpel-bougie-tube technique for adults:

1. Extend the neck and stand on the patient's left side if right-handed.
2. Perform a laryngeal handshake with the non-dominant hand to identify the thyroid and cricoid cartilages and the cricothyroid membrane between them.
3. If the membrane is palpable, make a transverse stab incision through skin and membrane with a size 10 scalpel blade, cutting edge facing you.
4. Rotate the blade through 90 degrees so the sharp edge points caudally, and pull it towards you to open the incision.
5. Slide a bougie along the blade into the trachea.
6. Railroad a lubricated 6.0 mm cuffed tracheal tube over the bougie, inflate the cuff, ventilate and confirm with capnography.
7. If the membrane is impalpable, make an 8–10 cm vertical midline skin incision, use blunt finger dissection to find the larynx and then proceed as above.

In children below about 10–12 years the cricothyroid membrane is small and the cricoid is the narrowest part of the airway, so needle cricothyroidotomy with jet oxygenation is the usual emergency option, followed by formal tracheostomy. A surgical cricothyroidotomy should be converted to a formal tracheostomy once the patient is stable, generally within a few days.`,
        },
        {
          title: `Ludwig angina and neck haematoma`,
          content: `**Ludwig angina** is a rapidly spreading bilateral cellulitis of the submandibular, sublingual and submental spaces, usually from infected lower molar teeth. The floor of the mouth becomes brawny and the tongue is pushed up and back. Management is airway first: the patient is kept sitting up, given high-flow oxygen, intravenous antibiotics (for example amoxicillin-clavulanate or ceftriaxone with metronidazole) and dexamethasone is often used, although evidence for steroids is limited. If the airway is threatened, the safest options are awake fibreoptic intubation or awake tracheostomy under local anaesthesia in theatre, with the surgeon scrubbed and ready before any induction agent is given. Surgical drainage of the involved spaces and removal of the offending teeth follow.

**Expanding haematoma after thyroid or neck surgery** compresses venous and lymphatic drainage, producing laryngeal oedema. The treatment is to open the wound at the bedside (skin and strap muscle sutures cut, clot evacuated) before attempting intubation; the mnemonic SCOOP (skin exposure, cut sutures, open skin, open muscles, pack) is taught for this. A suture-cutting kit should be at the bedside of every patient after thyroidectomy.`,
        },
      ],
    },
    {
      title: `Ruptured Abdominal Aortic Aneurysm`,
      content: `An abdominal aortic aneurysm (AAA) is a permanent focal dilatation of the abdominal aorta to at least 1.5 times its expected diameter, conventionally 3.0 cm or more. Risk factors are increasing age, male sex, smoking, hypertension, family history and atherosclerosis; diabetes is, paradoxically, protective. Rupture risk rises steeply with diameter, which is why the European Society for Vascular Surgery (ESVS) 2019 guidelines recommend considering elective repair at 5.5 cm in men and 5.0 cm in women.

Rupture usually occurs into the left retroperitoneum, where tamponade by surrounding tissue may allow a period of relative stability, sometimes hours. Free rupture into the peritoneal cavity is usually rapidly fatal. Overall mortality from rupture, including those who die before reaching hospital, is around 80% or more, compared with low single-figure mortality for elective repair.`,
      subsections: [
        {
          title: `Clinical presentation`,
          content: `The classic triad is **abdominal or back pain, hypotension and a pulsatile abdominal mass**, but all three are present in only about half of patients or fewer. Common presentations and pitfalls include:

- Sudden severe central abdominal or back pain radiating to the flank or groin, often labelled "renal colic" in an older man. A first episode of renal colic in a patient over 60 should prompt a check of the aorta.
- Collapse or syncope, transient or with persistent shock.
- A pulsatile, expansile mass, which may be impalpable in obesity or with a tense abdomen.
- Flank bruising (Grey Turner sign) or scrotal bruising from retroperitoneal blood, which are late features.
- Rarely, rupture into the inferior vena cava (aortocaval fistula, with high-output cardiac failure and a machinery murmur) or into the duodenum (aortoenteric fistula, usually after previous graft surgery).

Bedside ultrasound performed by a trained emergency doctor or surgeon can confirm an aneurysm in seconds, although it cannot reliably confirm or exclude rupture.`,
        },
        {
          title: `Management pathway`,
          content: `The management of suspected rupture depends on haemodynamic status:

| Situation | Action |
|---|---|
| Known or suspected AAA, peri-arrest or deteriorating despite resuscitation | Straight to theatre for open repair; no CT |
| Suspected rupture, conscious and holding a permissive pressure | CT angiography (if it can be done without delay) to confirm and assess suitability for endovascular repair; ESVS 2019 recommends CT for most patients who reach hospital |
| Confirmed rupture, anatomy suitable, endovascular service available | Endovascular aneurysm repair (EVAR), ideally under local anaesthesia |
| Confirmed rupture, unsuitable anatomy or no EVAR | Open repair with proximal aortic control and graft |
| Hospital without vascular service | Resuscitate with permissive hypotension and transfer immediately by prior arrangement |

**Permissive (hypotensive) resuscitation** is central: fluids and blood are given only enough to maintain consciousness and a systolic blood pressure of roughly 70–90 mmHg, because restoring normal pressure before the aorta is controlled increases bleeding by dislodging clot and diluting clotting factors. Large-bore intravenous access, cross-matching of at least 6 units of red cells with plasma and platelets, activation of a massive transfusion protocol and early warning of the anaesthetist and theatre are required. Induction of anaesthesia causes loss of sympathetic tone and abdominal wall tamponade, so the patient is prepared and draped, with the surgeon scrubbed, **before** induction.

At open repair, proximal control is obtained at the infrarenal neck or, if necessary, supracoeliac aorta, and the aneurysm is replaced with a tube or bifurcated graft. The IMPROVE randomised trial (2014) found that an endovascular-first strategy did not significantly reduce 30-day mortality compared with open repair, but patients managed endovascularly had shorter hospital stay and more were discharged directly home; women appeared to benefit more.`,
        },
        {
          title: `Complications after repair`,
          content: `Postoperative complications reflect the severity of shock and the duration of aortic clamping:

- Abdominal compartment syndrome from retroperitoneal haematoma, bowel oedema and massive transfusion; measure bladder pressure and decompress the abdomen if intra-abdominal hypertension causes organ dysfunction.
- Colonic ischaemia, particularly of the sigmoid when the inferior mesenteric artery is sacrificed; bloody diarrhoea after repair demands flexible sigmoidoscopy.
- Acute kidney injury, multiorgan failure and coagulopathy.
- Lower limb ischaemia from distal embolism or graft limb thrombosis ("trash foot").
- Myocardial infarction, the major cause of late death.`,
        },
      ],
    },
    {
      title: `Acute Limb Ischaemia`,
      content: `Acute limb ischaemia (ALI) is a sudden decrease in limb perfusion that threatens viability, presenting within 2 weeks of onset. It is distinguished from chronic limb-threatening ischaemia, which develops over months. The ESVS 2020 guidelines on acute limb ischaemia summarise current management.

Causes include **embolism** (most often from the left atrium in atrial fibrillation, or from mural thrombus after myocardial infarction, rheumatic mitral valve disease or prosthetic valves, a pattern still seen in young Nigerians with rheumatic heart disease), **in situ thrombosis** of a diseased artery, graft or stent, popliteal aneurysm thrombosis, trauma (including iatrogenic injury and supracondylar fracture of the humerus in children), aortic dissection and hypercoagulable states including HIV-associated vasculopathy and malignancy.`,
      subsections: [
        {
          title: `Clinical features: the six Ps`,
          content: `The classical features are **pain, pallor, pulselessness, perishing cold (poikilothermia), paraesthesia and paralysis**. Pain and pallor appear first; sensory loss and paralysis indicate that nerves and muscles are ischaemic and that the limb is threatened. Fixed mottling that does not blanch, a tense tender calf and muscle rigor are signs of irreversible ischaemia.

Distinguishing embolism from thrombosis guides treatment:

| Feature | Embolism | Thrombosis |
|---|---|---|
| Onset | Sudden, patient can often state the moment | Gradual or sudden on chronic symptoms |
| Source | Atrial fibrillation, recent MI, valve disease | Pre-existing atherosclerosis, graft, stent |
| Previous claudication | Usually absent | Often present |
| Contralateral pulses | Usually normal | Often reduced or absent |
| Severity | Often severe, no collaterals | Often less severe, collaterals developed |
| Preferred treatment | Embolectomy | Imaging-guided thrombolysis, angioplasty or bypass |`,
        },
        {
          title: `Rutherford classification`,
          content: `The Rutherford (Society for Vascular Surgery) classification grades severity and determines urgency:

| Category | Description | Sensory loss | Muscle weakness | Arterial Doppler | Venous Doppler |
|---|---|---|---|---|---|
| I, viable | Not immediately threatened | None | None | Audible | Audible |
| IIa, marginally threatened | Salvageable if promptly treated | Minimal, toes or none | None | Often inaudible | Audible |
| IIb, immediately threatened | Salvageable with immediate revascularisation | More than toes, rest pain | Mild to moderate | Usually inaudible | Audible |
| III, irreversible | Major tissue loss or permanent nerve damage inevitable | Profound, anaesthetic | Profound paralysis, rigor | Inaudible | Inaudible |

Category I and IIa limbs allow time for imaging (CT angiography or duplex) and consideration of catheter-directed thrombolysis. Category IIb limbs need immediate revascularisation, usually surgical. Category III limbs are usually best served by primary amputation once the patient is resuscitated, because revascularisation of dead muscle releases potassium, myoglobin and acid into the circulation and can kill the patient.`,
        },
        {
          title: `Emergency management and reperfusion injury`,
          content: `Immediate steps for suspected ALI:

1. Give unfractionated heparin intravenously, typically a bolus of 5,000 units (or 80 units/kg) followed by an infusion adjusted to the activated partial thromboplastin time, unless contraindicated.
2. Provide analgesia, oxygen and fluid resuscitation; correct dehydration.
3. Obtain an ECG, troponin, renal function, potassium and creatine kinase.
4. Grade the limb using the Rutherford classification and call the vascular team.

Surgical embolectomy with a Fogarty balloon catheter through a femoral (or brachial) arteriotomy is the mainstay for embolism and can be performed under local anaesthesia. On-table angiography confirms completeness. Thrombosis on diseased arteries is better managed by imaging-guided thrombolysis, angioplasty or bypass.

**Reperfusion injury** follows restoration of flow to ischaemic muscle. Oxygen free radicals and neutrophil activation increase capillary permeability, causing muscle swelling within the closed fascial compartments (reperfusion compartment syndrome), and toxic metabolites enter the circulation causing hyperkalaemia, acidosis, myoglobinuric acute kidney injury and arrhythmias. Prophylactic four-compartment fasciotomy should be considered after revascularisation of a limb that has been ischaemic for more than about 6 hours or that shows motor deficit. Hyperkalaemia with ECG changes is treated with intravenous calcium to stabilise the myocardium (10% calcium gluconate, 10–30 mL over 5–10 minutes; current UK Kidney Association guidance favours 30 mL, and protocols differ), soluble insulin 10 units with glucose 25 g intravenously, and dialysis if needed; myoglobinuria is managed with generous intravenous fluids to maintain high urine output.`,
        },
      ],
    },
    {
      title: `Acute Mesenteric Ischaemia`,
      content: `Acute mesenteric ischaemia (AMI) is a sudden interruption of intestinal blood supply leading to bowel infarction if not treated. It is uncommon but has a mortality frequently quoted at 50–80%, largely because diagnosis is delayed. The ESVS 2017 guidelines on diseases of the mesenteric arteries and veins emphasise that the key to survival is suspicion and early CT angiography.

| Type | Mechanism | Typical patient |
|---|---|---|
| Arterial embolism | Embolus lodges in the superior mesenteric artery, often just beyond the middle colic origin | Atrial fibrillation, recent MI; sudden severe pain |
| Arterial thrombosis | Thrombosis on an atherosclerotic ostial plaque | Elderly with vascular disease, previous "intestinal angina" and weight loss |
| Non-occlusive mesenteric ischaemia | Splanchnic vasoconstriction in low-flow states | Critically ill, cardiac failure, vasopressors, after cardiac surgery or dialysis |
| Mesenteric venous thrombosis | Thrombosis of the superior mesenteric vein | Thrombophilia, portal hypertension, pancreatitis, malignancy, oral contraceptives |

Embolism is the commonest cause, accounting for around half of cases in most series.`,
      subsections: [
        {
          title: `Recognition`,
          content: `The hallmark is **abdominal pain out of proportion to physical findings**: severe pain in a patient whose abdomen is soft and only mildly tender in the early hours. Vomiting and diarrhoea, sometimes bloody, are common. As the bowel becomes transmurally infarcted, peritonitis, distension, fever and shock develop, but by then much of the gut may be dead.

Laboratory tests are non-specific. Leucocytosis, metabolic acidosis, raised lactate, raised amylase and raised D-dimer are all common, and a normal lactate in the early phase does not exclude the diagnosis. Plain radiographs are often normal until late, when pneumatosis intestinalis and portal venous gas may appear.

**Multiphase CT angiography** is the investigation of choice and should be performed without delay in any patient with suspected AMI, even when renal function is impaired, because the risk of contrast nephropathy is far smaller than the risk of a missed diagnosis.`,
        },
        {
          title: `Treatment`,
          content: `The principles are resuscitation, anticoagulation, revascularisation and resection of non-viable bowel:

- Start intravenous unfractionated heparin as soon as the diagnosis is suspected, give broad-spectrum antibiotics and resuscitate.
- In patients with peritonitis, perform laparotomy: revascularise first (superior mesenteric embolectomy, or endovascular stenting or bypass for thrombosis), then assess and resect clearly dead bowel.
- In the absence of peritonitis, endovascular revascularisation may be attempted first, followed by laparotomy if there is any doubt about bowel viability.
- Leave doubtful segments, do not anastomose in a shocked patient, and plan a **second-look laparotomy** at 24–48 hours. This is a classic application of damage control principles.
- Non-occlusive ischaemia is managed by improving cardiac output, reducing vasoconstrictors where possible, and in some centres by intra-arterial vasodilator infusion; surgery is reserved for infarcted bowel.
- Venous thrombosis is treated primarily with anticoagulation, with resection only for infarction.

Survivors of massive resection may be left with short bowel syndrome, requiring long-term nutritional support, which is a major limitation of care in resource-limited settings and should inform discussions with families.`,
        },
      ],
    },
    {
      title: `Acute Compartment Syndrome`,
      content: `Acute compartment syndrome occurs when pressure within a closed osteofascial compartment rises enough to impair capillary perfusion of the muscles and nerves within it. As pressure rises above venous pressure, venous outflow falls, capillary hydrostatic pressure increases, fluid leaks into the interstitium and the cycle accelerates until arteriolar inflow is compromised. Muscle can tolerate about 4 hours of ischaemia with reversible change; after about 6–8 hours, necrosis becomes irreversible, and nerves suffer permanent damage on a similar timescale.

Causes include:

- Fractures, especially of the tibial shaft, forearm and supracondylar humerus in children. The tibial shaft fracture is the commonest single cause.
- Crush injuries, prolonged limb compression in unconscious patients (drug overdose, prolonged surgery in lithotomy).
- Reperfusion after arterial repair or embolectomy.
- Circumferential burns, which form an unyielding eschar and require escharotomy.
- Tight casts, splints and bandages; in Nigeria, tight splints applied by traditional bone setters are an important cause of Volkmann ischaemic contracture of the forearm.
- Bleeding into a compartment in patients on anticoagulants or with haemophilia.
- Snakebite envenoming, intravenous drug extravasation and high-pressure injection injuries.`,
      subsections: [
        {
          title: `Diagnosis`,
          content: `Compartment syndrome is primarily a **clinical diagnosis**. The earliest and most reliable signs are:

- Pain out of proportion to the injury, increasing despite adequate analgesia and immobilisation.
- **Pain on passive stretch** of the muscles in the compartment (for example passive toe extension for the deep posterior and flexor compartments of the leg).
- A tense, swollen compartment on palpation.

Paraesthesia, weakness and paralysis are later signs. **Absent pulses are a very late sign**, because compartment pressures that kill muscle are far below arterial pressure, so a palpable pulse never excludes the diagnosis.

Compartment pressure measurement is useful in patients who cannot report pain: the unconscious, sedated, intubated, those with regional anaesthesia or head injuries, and young children. McQueen and Court-Brown showed that a **differential pressure** (diastolic blood pressure minus compartment pressure) of 30 mmHg or less is a better indication for fasciotomy than an absolute value. An absolute pressure above 30 mmHg is an older threshold that is still quoted. Pressure readings should support, never override, clear clinical signs.

**Beware the epidural**: continuous epidural analgesia and large opioid doses can mask the pain of compartment syndrome; patients at high risk should have regular documented compartment checks.`,
        },
        {
          title: `Management and fasciotomy`,
          content: `When compartment syndrome is suspected:

1. Remove or split all circumferential dressings and casts down to skin, including the padding; this alone can reduce pressure substantially.
2. Keep the limb at the level of the heart, neither elevated (which reduces arterial inflow) nor dependent.
3. Correct hypotension and give oxygen.
4. Reassess within 30–60 minutes; if signs persist, proceed to emergency fasciotomy.

For the leg, the standard is a **two-incision, four-compartment fasciotomy**: an anterolateral incision about 2 cm anterior to the fibular shaft decompresses the anterior and lateral compartments (taking care of the superficial peroneal nerve), and a posteromedial incision about 2 cm posterior to the medial border of the tibia decompresses the superficial and deep posterior compartments (protecting the saphenous vein and nerve). Skin incisions must be long, as skin itself can be constricting. In the forearm, volar decompression (often with carpal tunnel release) and, if necessary, a dorsal incision are used.

All necrotic muscle is excised; wounds are left open and inspected at 48 hours, then closed by delayed primary closure, gradual approximation or split-skin grafting. Fractures should be stabilised at the same sitting. A late fasciotomy, performed after more than about 24–36 hours when muscle is already dead, may convert a closed injury into an infected one, and such cases need individual senior decisions.`,
        },
        {
          title: `Snakebite: a local mimic`,
          content: `In northern and middle-belt Nigeria, bites by the carpet viper (Echis ocellatus) cause marked limb swelling, pain and blistering together with incoagulable blood. The swollen limb can look exactly like compartment syndrome, yet true intracompartmental hypertension is uncommon, and fasciotomy in a patient with venom-induced coagulopathy can cause catastrophic bleeding. The correct first treatment is adequate doses of appropriate antivenom, guided by the 20-minute whole blood clotting test, with limb elevation and analgesia. Fasciotomy is reserved for objectively confirmed raised compartment pressure after coagulopathy has been corrected, in line with World Health Organization guidance on snakebite management.`,
        },
      ],
    },
    {
      title: `Necrotising Soft Tissue Infections`,
      content: `Necrotising soft tissue infections (NSTI) are rapidly progressive infections causing necrosis of the subcutaneous tissue, fascia and sometimes muscle. Necrotising fasciitis is the best known. The infection spreads along the relatively avascular superficial fascia, causing thrombosis of perforating vessels and secondary skin necrosis, so **what is seen on the skin is the tip of the iceberg**. Mortality is substantial and rises with every hour of delay to debridement.

| Type | Organisms | Typical setting |
|---|---|---|
| Type I (polymicrobial) | Mixed aerobes and anaerobes: streptococci, staphylococci, Enterobacterales, Bacteroides | Diabetes, perineum (Fournier gangrene), postoperative wounds, older or immunocompromised patients |
| Type II (monomicrobial) | Group A streptococcus, sometimes with Staphylococcus aureus including MRSA | Healthy young people, minor trauma, limbs; streptococcal toxic shock |
| Type III | Clostridium species (gas gangrene) or marine Vibrio species | Contaminated deep wounds, crush injury, seawater exposure |
| Type IV (fungal) | Candida, zygomycetes | Severely immunocompromised patients |`,
      subsections: [
        {
          title: `Recognition`,
          content: `The early signs overlap with cellulitis, which is why NSTI is missed. Red flags include:

- **Pain out of proportion** to the visible skin changes, and anaesthesia of the skin later as cutaneous nerves die.
- Rapid spread over hours despite antibiotics.
- Oedema and induration extending beyond the erythema; a "woody" feel to subcutaneous tissue.
- Bullae (especially haemorrhagic), dusky or violaceous skin, skin necrosis.
- Crepitus from subcutaneous gas (present in a minority, absent in most streptococcal infections).
- Systemic toxicity: fever or hypothermia, tachycardia, hypotension, confusion, acute kidney injury.

**Fournier gangrene** is necrotising fasciitis of the perineum, scrotum and penis, arising from perianal, urethral or skin sources. It is common in Nigerian practice, especially in men with uncontrolled diabetes, urethral strictures or neglected perianal abscesses. The testes, having their own blood supply from the testicular arteries, are usually spared.`,
        },
        {
          title: `The LRINEC score and imaging`,
          content: `The Laboratory Risk Indicator for Necrotising Fasciitis (LRINEC), described by Wong and colleagues in 2004, combines six routine tests:

| Parameter | Value | Points |
|---|---|---|
| C-reactive protein | 150 mg/L or more | 4 |
| White cell count | 15–25 x 10^9/L | 1 |
| White cell count | More than 25 x 10^9/L | 2 |
| Haemoglobin | 11–13.5 g/dL | 1 |
| Haemoglobin | Less than 11 g/dL | 2 |
| Sodium | Less than 135 mmol/L | 2 |
| Creatinine | More than 141 micromol/L | 2 |
| Glucose | More than 10 mmol/L | 1 |

A score of 6 or more raises suspicion and 8 or more strongly suggests NSTI. Later validation studies have shown that the sensitivity of LRINEC is too low to exclude the disease, so **a low score must never overrule clinical suspicion**.

CT may show gas in fascial planes, fascial thickening and fluid, but absence of gas does not exclude NSTI and imaging must not delay surgery in an unstable patient. The bedside **finger test** under local anaesthesia, a 2 cm incision down to fascia, is diagnostic when the finger sweeps easily along the fascial plane with no bleeding and grey "dishwater" fluid; it can be done in the emergency room or, better, at the start of a formal exploration in theatre.`,
        },
        {
          title: `Management`,
          content: `NSTI is a surgical disease. Management is:

1. Resuscitation following the sepsis pathway.
2. Broad-spectrum intravenous antibiotics, for example piperacillin-tazobactam 4.5 g 6–8 hourly or meropenem 1 g 8 hourly, **plus clindamycin** 600–900 mg 8 hourly to suppress streptococcal and clostridial toxin production; add vancomycin or linezolid where MRSA is likely. Local protocols differ.
3. **Emergency radical debridement** within hours: excise all necrotic skin, fat and fascia until healthy, bleeding tissue is reached, regardless of the size of the resulting wound.
4. Planned re-look in theatre at 24 hours, and repeatedly until no further necrosis is seen.
5. Faecal diversion (colostomy) in Fournier gangrene with extensive perianal involvement, and suprapubic catheterisation where the urethra is involved.
6. Tight glycaemic control, nutrition and early reconstructive planning (skin grafts, flaps, and for scrotal loss, burial of the testes in thigh pouches or scrotal reconstruction).

Hyperbaric oxygen and intravenous immunoglobulin (for streptococcal toxic shock) are adjuncts with debated benefit; neither is widely available in Nigeria, and neither must ever delay debridement.`,
        },
      ],
    },
    {
      title: `Testicular Torsion and Urological Emergencies`,
      content: `Testicular torsion is the twisting of the spermatic cord, causing venous occlusion, oedema and then arterial occlusion of the testis. It has two peaks: the neonatal period (extravaginal torsion, in which the whole tunica vaginalis twists, often before birth) and adolescence (intravaginal torsion). The anatomical predisposition in adolescents is the **bell clapper deformity**, a high investment of the tunica vaginalis that leaves the testis free to rotate; it is frequently bilateral.

Testicular salvage depends on the duration of ischaemia and the number of twists. Salvage rates are high, commonly quoted at around 90% or more, when detorsion occurs within 6 hours, fall to around half by 12 hours, and are very low after 24 hours. The EAU paediatric urology guidelines recommend urgent surgical exploration in all suspected cases.`,
      subsections: [
        {
          title: `Diagnosis`,
          content: `Typical features are sudden severe unilateral scrotal pain, often waking the boy from sleep, with nausea and vomiting. Pain may be referred to the lower abdomen, so every boy with abdominal pain must have his scrotum examined. Examination shows a tender, swollen, high-riding testis with a horizontal lie and an **absent cremasteric reflex**.

| Feature | Torsion of testis | Torsion of appendix testis | Epididymo-orchitis |
|---|---|---|---|
| Age | Neonates and adolescents | Prepubertal boys, 7–12 years | Sexually active men, older men; children with urinary anomalies |
| Onset | Sudden | Gradual or sudden | Gradual |
| Tenderness | Whole testis | Upper pole; "blue dot" sign | Epididymis, later whole testis |
| Cremasteric reflex | Usually absent | Present | Present |
| Urinalysis | Usually normal | Normal | Pyuria often |
| Doppler flow | Reduced or absent | Normal or increased | Increased |

The **TWIST score** (Testicular Workup for Ischaemia and Suspected Torsion) assigns 2 points for testicular swelling, 2 for a hard testis, 1 for an absent cremasteric reflex, 1 for nausea or vomiting and 1 for a high-riding testis. A high score (5 or more) supports immediate exploration without imaging; a low score makes torsion unlikely. Colour Doppler ultrasound is useful only in equivocal cases and when it is immediately available, because a false-negative scan is possible with partial or intermittent torsion. **Never delay exploration for a scan when the clinical picture is clear.**`,
        },
        {
          title: `Surgical management`,
          content: `Scrotal exploration is performed through a midline raphe or transverse scrotal incision. The cord is untwisted, the testis wrapped in warm saline-soaked gauze and its colour observed for several minutes; incision of the tunica albuginea to look for bleeding helps assess viability. A viable testis is fixed with non-absorbable sutures at three points or placed in a dartos pouch. A clearly necrotic testis is removed. Because the bell clapper deformity is usually bilateral, the **contralateral testis is fixed at the same operation**.

Manual detorsion, rotating the testis outward towards the thigh (the "open book" manoeuvre, since most torsions twist medially), may restore blood flow while theatre is arranged. Up to a third of torsions twist laterally, so if pain worsens the testis should be turned the other way. Manual detorsion is not definitive treatment and surgery must still follow.`,
        },
        {
          title: `Other urological emergencies`,
          content: `- **Paraphimosis**: a retracted foreskin that cannot be returned, causing glans oedema. Reduce manually after compression and analgesia (penile block); a dorsal slit is required if this fails.
- **Ischaemic priapism**: a painful rigid erection lasting more than 4 hours, common in sickle cell disease in Nigeria. Corporal aspiration and irrigation, followed by intracavernosal phenylephrine, are the first steps; shunt surgery follows if these fail. Delay leads to corporal fibrosis and permanent erectile dysfunction.
- **Obstructed infected kidney**: fever with an obstructing ureteric stone or other obstruction is a urological emergency requiring urgent decompression by nephrostomy or ureteric stent along with antibiotics.
- **Acute urinary retention**: relieved by urethral catheterisation, or suprapubic catheterisation where urethral stricture or trauma prevents it.
- **Fournier gangrene** (see necrotising soft tissue infections).`,
        },
      ],
    },
    {
      title: `Gastrointestinal Catastrophes`,
      content: `Most gastrointestinal emergencies are covered in the library articles on the acute abdomen, peritonitis and intestinal obstruction. This section concentrates on the time-critical conditions that are frequently examined and that kill when they are missed.`,
      subsections: [
        {
          title: `Oesophageal perforation and Boerhaave syndrome`,
          content: `Oesophageal perforation is the most lethal perforation of the gastrointestinal tract. Most are iatrogenic (endoscopy, dilatation), followed by spontaneous perforation (Boerhaave syndrome), foreign bodies (including fish and chicken bones, a common cause in Nigeria), trauma and malignancy. Boerhaave syndrome is a full-thickness tear, usually of the left posterolateral wall of the distal oesophagus, caused by a sudden rise in intraluminal pressure during forceful vomiting against a closed glottis.

The **Mackler triad** of vomiting, lower chest pain and subcutaneous emphysema is present in only a minority. Patients are often misdiagnosed with myocardial infarction, pancreatitis or perforated peptic ulcer. Chest radiographs may show pneumomediastinum, left pleural effusion or hydropneumothorax. **CT of the chest with water-soluble oral contrast** is the investigation of choice; a water-soluble contrast swallow is an alternative.

Management is based on time from perforation, extent of contamination and the state of the oesophagus:

- Nil by mouth, resuscitation, broad-spectrum antibiotics with antifungal cover, proton pump inhibitor and early nutrition by feeding jejunostomy or parenteral route.
- Early presentation (classically within 24 hours) with a healthy oesophagus: primary repair in two layers through a left thoracotomy, buttressed with pleura, intercostal muscle or fundus, with mediastinal and pleural drainage.
- Late presentation or gross contamination: wide drainage, and in selected patients diversion (cervical oesophagostomy and gastrostomy) or oesophagectomy.
- Selected stable patients with contained leaks may be managed with endoscopic stenting and drainage, where expertise exists.

Mortality remains substantial even with treatment and rises sharply with diagnostic delay.`,
        },
        {
          title: `Toxic megacolon`,
          content: `Toxic megacolon is non-obstructive colonic dilatation, usually of the transverse colon to more than 6 cm, with systemic toxicity, complicating severe colitis. The Jalan criteria (1969) require radiographic colonic distension plus at least three of fever above 38.6 °C, heart rate above 120 per minute, leucocytosis above 10.5 x 10^9/L or anaemia, and at least one of dehydration, altered consciousness, electrolyte disturbance or hypotension.

Causes include ulcerative colitis, Crohn colitis, Clostridioides difficile infection and other infective colitides. In Nigeria, **fulminant amoebic colitis** must always be considered, and it must be distinguished from inflammatory bowel disease before steroids are given, because steroids worsen amoebiasis.

Medical management includes intravenous fluids and electrolyte correction (especially potassium), nasogastric decompression, cessation of opioids, anticholinergics and antidiarrhoeals, broad-spectrum antibiotics, venous thromboembolism prophylaxis, and intravenous hydrocortisone 100 mg 6 hourly where severe ulcerative colitis is confirmed. Metronidazole is added where amoebiasis is possible. Surgery, **subtotal colectomy with end ileostomy**, leaving the rectal stump, is indicated for perforation, uncontrolled bleeding, worsening dilatation or toxicity, or failure to improve within 24–72 hours. A colonic perforation in toxic megacolon carries a very high mortality, so timely surgery before perforation saves lives.`,
        },
        {
          title: `Strangulated hernia and closed-loop obstruction`,
          content: `A strangulated hernia or closed-loop obstruction (volvulus, band adhesion trapping a loop) causes ischaemia of the involved bowel within hours. Features suggesting strangulation are constant rather than colicky pain, tachycardia, fever, localised tenderness and guarding, a tense, tender irreducible hernia with overlying erythema, raised lactate and leucocytosis. No combination of clinical signs reliably excludes strangulation, so the threshold for operating is low.

Management of the strangulated groin hernia is resuscitation, antibiotics, urgent operation, assessment of bowel viability (colour, peristalsis, mesenteric pulsation and bleeding from the cut edge after release and warming) and resection with anastomosis where it is safe, followed by tissue repair. Mesh may be used in clean-contaminated fields in selected cases, but tissue repair is the norm when bowel has been resected.`,
        },
        {
          title: `Sigmoid volvulus and typhoid perforation`,
          content: `**Sigmoid volvulus** presents with massive abdominal distension, absolute constipation and relatively little pain; plain radiographs show the "coffee bean" sign arising from the pelvis. In the absence of peritonitis, decompression by rigid or flexible sigmoidoscopy with placement of a flatus tube is the first step, followed by elective sigmoid colectomy during the same admission because recurrence is common. Peritonitis, blood in the decompressed effluent, a gangrenous mucosa at endoscopy or failure of decompression mandate emergency laparotomy, usually with resection and Hartmann procedure if the bowel is gangrenous.

**Typhoid ileal perforation** occurs typically in the second or third week of enteric fever, on the antimesenteric border of the terminal ileum. The patient with a fortnight of fever who develops sudden generalised abdominal pain, distension and guarding has a perforation until proven otherwise. Treatment is resuscitation, antibiotics effective against Salmonella Typhi (ceftriaxone is commonly used in Nigeria, given increasing resistance to older agents) plus metronidazole, and laparotomy. A single perforation with healthy surrounding bowel is closed after trimming the edges; multiple perforations or friable bowel need segmental resection, and in a very sick patient with gross contamination an ileostomy is safer than an anastomosis. Thorough peritoneal lavage and careful wound management (delayed primary closure where contamination is heavy) reduce the high rate of surgical site infection.`,
        },
        {
          title: `Acute cholangitis: the obstructed infected biliary tree`,
          content: `Acute cholangitis is bacterial infection of an obstructed biliary tree. Pus under pressure in the bile ducts passes rapidly into the bloodstream, so the patient can move from fever to septic shock within hours. Causes include common bile duct stones, benign and malignant strictures (including cholangiocarcinoma and carcinoma of the head of the pancreas), blocked stents and, in parts of Africa and Asia, biliary parasites such as Ascaris.

**Charcot triad** of fever with rigors, jaundice and right upper quadrant pain is specific but present in only a minority; **Reynolds pentad** adds confusion and hypotension and marks severe disease. The Tokyo Guidelines 2018 (TG18) diagnose cholangitis from systemic inflammation, cholestasis (jaundice or abnormal liver tests) and imaging evidence of biliary dilatation or a cause, and grade its severity:

| TG18 grade | Definition | Biliary drainage |
|---|---|---|
| Grade I, mild | Neither moderate nor severe criteria | Antibiotics; drain if no response within about 24 hours |
| Grade II, moderate | Any two of: white cell count above 12 or below 4 x 10^9/L, fever of 39 °C or more, age 75 or more, bilirubin of 5 mg/dL or more, albumin below 0.7 times normal | Early drainage, within about 24 hours |
| Grade III, severe | Any organ dysfunction (cardiovascular, neurological, respiratory, renal, hepatic or haematological) | Urgent drainage as soon as the patient is resuscitated and organ support started |

Management follows the sepsis pathway: cultures, antibiotics covering Gram-negative enteric organisms and anaerobes, fluids and correction of coagulopathy with vitamin K. **Endoscopic retrograde cholangiopancreatography (ERCP)** with sphincterotomy and stone extraction or stent placement is the drainage method of choice; percutaneous transhepatic biliary drainage is the alternative when ERCP fails or is unavailable. In the sickest patient, a short plastic stent or nasobiliary drain is safer than prolonged stone clearance. Where neither service exists, as in many Nigerian hospitals, open exploration of the common bile duct with T-tube drainage remains a life-saving option, but it carries a higher mortality in the septic patient and should be performed by an experienced surgeon. Antibiotics alone do not treat severe cholangitis, because the obstruction is the source.`,
        },
      ],
    },
    {
      title: `Damage Control Surgery and Resuscitation`,
      content: `Damage control surgery is a staged approach in which a physiologically exhausted patient undergoes an abbreviated operation to control haemorrhage and contamination, is resuscitated in intensive care, and returns to theatre for definitive repair once physiology is restored. It was popularised by Rotondo and colleagues in 1993 for exsanguinating penetrating abdominal trauma and is now applied to emergency general surgery, vascular surgery and orthopaedics ("damage control orthopaedics" with external fixation).

The rationale is the **lethal triad** of hypothermia, acidosis and coagulopathy. Each worsens the others: cold slows clotting enzymes and platelet function, acidosis impairs the coagulation cascade, and ongoing bleeding with crystalloid dilution worsens both. A patient who enters this spiral will die on the table, however technically perfect the repair, if a long operation is attempted.`,
      subsections: [
        {
          title: `Indications and the phases`,
          content: `Indicators that damage control should be chosen, ideally at or before the start of surgery, include:

- Core temperature below about 35 °C.
- pH below about 7.2 or a base deficit worse than about minus 8 mmol/L.
- Clinical or laboratory coagulopathy.
- Massive transfusion requirement.
- Inaccessible major venous injury, or complex injuries needing time-consuming reconstruction.
- Generalised faecal peritonitis with septic shock in emergency general surgery.

The phases are:

| Phase | Location | Goals |
|---|---|---|
| Damage control resuscitation | Emergency room and theatre | Permissive hypotension, early blood products, tranexamic acid, warming |
| Abbreviated surgery | Theatre, typically within about 60–90 minutes | Control bleeding (packing, ligation, shunts), control contamination (stapled or tied bowel ends, no anastomosis), temporary abdominal closure |
| Intensive care resuscitation | ICU | Rewarm, correct acidosis and coagulopathy, optimise oxygen delivery, monitor for abdominal compartment syndrome |
| Definitive repair | Theatre, usually at 24–48 hours | Remove packs, restore continuity, stomas where needed, definitive closure |
| Abdominal closure | Theatre | Primary fascial closure where possible; otherwise planned ventral hernia or staged closure |`,
        },
        {
          title: `Damage control resuscitation`,
          content: `Damage control resuscitation is the medical partner of damage control surgery:

- **Permissive hypotension** until haemorrhage is controlled (systolic around 80–90 mmHg in penetrating trauma; higher targets are used in traumatic brain injury, where cerebral perfusion must be preserved).
- **Minimal crystalloid**, because large volumes dilute clotting factors, worsen acidosis and cause tissue oedema.
- **Balanced blood product transfusion**: the PROPPR trial (2015) compared plasma, platelets and red cells in ratios of 1:1:1 and 1:1:2; there was no significant difference in 24-hour or 30-day mortality, but more patients in the 1:1:1 group achieved haemostasis and fewer died from exsanguination in the first 24 hours. Fresh whole blood, often the only practical option in Nigerian hospitals, provides all components together.
- **Tranexamic acid**: the CRASH-2 trial showed that tranexamic acid 1 g intravenously over 10 minutes, followed by 1 g infused over 8 hours, reduced death from bleeding in trauma when given within 3 hours of injury; giving it later was associated with harm.
- **Calcium** replacement, because citrate in stored blood binds ionised calcium.
- **Active warming**: warm fluids, warm theatre, forced-air blankets, covering the head.`,
        },
        {
          title: `Temporary abdominal closure`,
          content: `The abdomen is not closed under tension after damage control, because visceral oedema and packs raise intra-abdominal pressure and cause abdominal compartment syndrome. Options range from a sterile intravenous fluid bag sutured to the skin (the "Bogota bag", cheap and widely used in resource-limited settings) to commercial or improvised negative pressure systems made from a perforated plastic sheet, gauze or foam, drains and wall suction. Intra-abdominal pressure is monitored through the bladder; a sustained pressure above 20 mmHg with new organ dysfunction defines abdominal compartment syndrome and demands decompression.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `The same principles apply to all patients, but physiology, presentation and the spectrum of disease change with age and pregnancy. Failure to adjust for these differences is a frequent cause of missed diagnoses.`,
      subsections: [
        {
          title: `Children`,
          content: `Children compensate for hypovolaemia remarkably well through tachycardia and vasoconstriction, so blood pressure may stay normal until a large proportion of the circulating volume has been lost, after which they decompensate abruptly. Tachycardia, prolonged capillary refill, cool peripheries and altered behaviour are the important signs. Fluid boluses are calculated by weight; ATLS and APLS recommendations differ slightly (APLS favours 10 mL/kg aliquots in trauma with early blood, ATLS suggests 20 mL/kg of warmed crystalloid), and both emphasise reassessment after each bolus.

Time-critical paediatric surgical emergencies include:

- **Malrotation with midgut volvulus**: bilious vomiting in a neonate or infant is a surgical emergency until proven otherwise. An urgent upper gastrointestinal contrast study confirms the diagnosis in a stable child, but a child with shock, peritonitis or blood per rectum needs immediate laparotomy (Ladd procedure) after brief resuscitation, as the entire midgut can be lost within hours.
- **Intussusception**: colicky pain, vomiting, a sausage-shaped mass and "redcurrant jelly" stool in an infant. Late presentation with peritonitis or perforation, which is common in our setting, requires operative reduction or resection rather than radiological reduction.
- **Testicular torsion** and incarcerated inguinal hernia.
- **Airway foreign bodies** and supracondylar humeral fractures with vascular compromise.

Hypothermia and hypoglycaemia develop quickly in small children, and drug doses, tube sizes and fluid volumes must be calculated by weight.`,
        },
        {
          title: `Older adults`,
          content: `Older patients present atypically and late:

- Peritonitis may cause little guarding because of thin abdominal musculature, and fever may be absent.
- Beta blockers and calcium channel blockers suppress tachycardia; a "normal" heart rate of 80 may represent profound shock.
- A systolic pressure of 110 mmHg may be hypotension in a patient whose usual pressure is 170 mmHg.
- Confusion may be the only sign of sepsis.
- Anticoagulant and antiplatelet drugs worsen bleeding and require urgent reversal planning.
- Vascular emergencies (ruptured AAA, mesenteric ischaemia, limb ischaemia) and malignant obstruction are more likely causes of acute abdominal pain.

Frailty, measured by tools such as the Clinical Frailty Scale, predicts outcome after emergency laparotomy better than age alone. Early, honest discussion of the likely outcome with the patient and family, including when surgery would not be in the patient's interest, is part of good emergency care.`,
        },
        {
          title: `Pregnancy`,
          content: `Physiological changes of pregnancy alter both signs and management:

- Blood volume and cardiac output rise, resting heart rate rises and blood pressure falls in the second trimester, so a pregnant woman can lose a large volume of blood before showing signs of shock, while the fetus is already being deprived of perfusion.
- After about 20 weeks the gravid uterus compresses the inferior vena cava when the woman lies supine; resuscitate her in the left lateral tilt or with manual displacement of the uterus to the left.
- White cell count rises normally in pregnancy, limiting its diagnostic value.
- The appendix is displaced upwards and laterally as the uterus enlarges, so appendicitis may cause right flank or upper quadrant pain.

**Acute appendicitis** is the commonest non-obstetric surgical emergency in pregnancy. Ultrasound is the first imaging test; if it is inconclusive, **MRI without gadolinium** is preferred to CT. Delay to operation increases the risk of perforation, and perforation is associated with a much higher rate of fetal loss than appendicectomy itself, so although negative appendicectomy in pregnancy is not free of fetal risk, it is an acceptable price for avoiding perforation. Obstetric emergencies (ruptured ectopic pregnancy, placental abruption, uterine rupture) must always be considered in women of reproductive age, and a pregnancy test is mandatory in every woman of childbearing age with abdominal pain or shock. The principle is that the best treatment for the fetus is optimal resuscitation of the mother.`,
        },
      ],
    },
    {
      title: `Resource-Limited Settings and Systems of Care`,
      content: `The principles of recognition and management do not change in a resource-limited hospital, but the way they are delivered must adapt. Much of the excess mortality from surgical emergencies in Nigeria is preventable with simple, inexpensive measures applied consistently.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Triage at the door**: a simple triage system, such as the South African Triage Scale or locally adapted tools, ensures that the patient with shock is seen before the patient with a minor laceration.
- **Clinical diagnosis**: when CT is unavailable, slow or unaffordable, a careful history and examination, an erect chest radiograph, bedside ultrasound and simple blood tests are enough to decide on laparotomy in most cases. Point-of-care ultrasound in the hands of trained surgeons (including the extended FAST examination for haemoperitoneum and pneumothorax, and aortic diameter) is a powerful, cheap tool.
- **Blood**: walking blood banks of pre-screened donors, fresh whole blood, cell salvage where available and tranexamic acid reduce transfusion needs. Family donors should be mobilised as soon as major bleeding is suspected, not after the patient is in theatre.
- **Emergency funds**: the requirement to pay before treatment is a major cause of in-hospital delay. Emergency treatment funds, the National Health Insurance Authority and hospital policies that guarantee treatment in the first hours save lives.
- **Antibiotic stewardship**: empirical regimens should follow the hospital antibiogram; sending pus and blood cultures allows rational adjustment.
- **Checklists and protocols**: the WHO Surgical Safety Checklist, a written sepsis pathway, a massive transfusion protocol and a fasciotomy kit in the emergency theatre reduce errors at night.
- **Referral and transfer**: early telephone discussion with the receiving surgeon, resuscitation and documentation before transfer, and avoiding transfer of patients who will not survive the journey without first controlling bleeding or airway.`,
        },
        {
          title: `Working with traditional practitioners`,
          content: `Patients often present after treatment by traditional bone setters, herbalists or prayer houses, and families may remove patients against medical advice. Rather than condemning, surgeons should engage communities and, where possible, train traditional practitioners to recognise danger signs: a splinted limb that becomes increasingly painful, cold or numb, or an abdomen that becomes distended and tender. Explaining the time window in plain language (for example, "the testis can only survive a few hours without blood") is often more persuasive than technical detail.`,
        },
        {
          title: `When the operation cannot be done here`,
          content: `A district hospital without a vascular surgeon cannot repair a ruptured aneurysm but can still make a correct diagnosis, give permissive resuscitation, arrange blood and transfer. A hospital without a urologist can still explore a torted testis: general surgeons and medical officers should be trained to do it, because waiting for transfer usually means losing the testis. Similarly, any doctor who works in an emergency theatre should be able to perform a fasciotomy and an emergency cricothyroidotomy. The decision of what to do locally and what to transfer must weigh the time window against the risks of transfer, and the answer for limb- and organ-saving procedures is often to act locally.`,
        },
        {
          title: `Communication, consent and systems of care`,
          content: `Surgical emergencies are team emergencies. Outcomes depend on how well the emergency doctor, surgeon, anaesthetist, theatre nurse, laboratory, blood bank and intensive care unit work together, often at night and with limited staff.

Good emergency practice includes:

- **Early escalation**: the junior doctor who suspects a time-critical condition should call the senior surgeon immediately, not after waiting for all investigations. A structured handover tool such as SBAR (situation, background, assessment, recommendation) makes the call concise and difficult to ignore.
- **Parallel processing**: while one person secures access and takes bloods, another calls theatre and the anaesthetist, and another speaks to the family. The work of the first hour is done simultaneously, not sequentially.
- **Clear documentation** of times: onset of symptoms, arrival, decision to operate, antibiotic administration, start of surgery. These times drive audit and improvement.
- **Consent under pressure**: the patient (or, if the patient lacks capacity, the family or the doctor acting in the patient's best interests in a true emergency) must be told the diagnosis, the urgency, the proposed operation and its realistic risks, including the possibility of stoma, amputation, orchidectomy or death. Life-saving treatment must not be withheld because a relative cannot be found.
- **Morbidity and mortality review**: every death or major complication after emergency surgery should be reviewed without blame to identify delays and system failures.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A surgical emergency is defined by its clock: a window within which timely operative or procedural intervention prevents death or irreversible loss of limb or organ.`,
    `The NCEPOD classification (immediate, urgent, expedited, elective) gives a shared language for booking emergency theatre; limb- and organ-saving procedures such as detorsion and fasciotomy belong in the immediate category.`,
    `Hypotension is a late sign of hypovolaemia; tachypnoea, tachycardia, narrowed pulse pressure, cool peripheries, anxiety and a rising lactate are the earlier warnings.`,
    `In sepsis, give broad-spectrum antibiotics within 1 hour for probable sepsis or shock, resuscitate with crystalloid and vasopressors as needed, and achieve source control as soon as practical: you resuscitate towards theatre, not instead of it.`,
    `In the cannot intubate, cannot oxygenate situation, declare it aloud and perform scalpel-bougie-tube cricothyroidotomy; needle cricothyroidotomy is used in young children.`,
    `Suspected ruptured AAA in an unstable patient goes straight to theatre with permissive hypotension; stable patients have CT angiography to plan EVAR or open repair.`,
    `Acute limb ischaemia is graded by the Rutherford classification; sensory loss beyond the toes or motor weakness (category IIb) demands immediate revascularisation after heparin.`,
    `Acute mesenteric ischaemia presents as pain out of proportion to signs; early CT angiography, heparin, revascularisation before resection and second-look laparotomy are the keys to survival.`,
    `Compartment syndrome is a clinical diagnosis: pain out of proportion and pain on passive stretch are early; pulses remain until very late; a differential pressure of 30 mmHg or less supports fasciotomy.`,
    `Necrotising soft tissue infection needs emergency radical debridement plus broad-spectrum antibiotics with clindamycin; a low LRINEC score never excludes it.`,
    `Testicular torsion is explored without delay for imaging when the clinical picture is clear, and the contralateral testis is fixed at the same operation.`,
    `Damage control surgery stops bleeding and contamination quickly in patients with the lethal triad of hypothermia, acidosis and coagulopathy, with definitive repair after ICU resuscitation.`,
    `In Nigeria, the three delays (deciding to seek care, reaching care, receiving care) cause much of the excess mortality; the surgeon directly controls the third delay.`,
  ],

  examTips: [
    `When an examiner asks how you would manage any emergency, begin with "I would assess and resuscitate following the ABCDE approach while taking a focused history," then move to specific management. Candidates who jump straight to the operation lose marks.`,
    `Know the tables: ATLS haemorrhage classes, Rutherford classification of acute limb ischaemia, LRINEC parameters, TWIST components, NCEPOD categories and the types of acute mesenteric ischaemia are favourite short-answer and viva questions.`,
    `For compartment syndrome, state clearly that it is a clinical diagnosis, that pain on passive stretch is the earliest reliable sign, that pulses are present until very late, and that the differential pressure threshold is 30 mmHg or less.`,
    `In long cases and clinical vivas involving Nigerian patients, mention local factors: late presentation, traditional bone setters, Fournier gangrene with diabetes, typhoid perforation, sigmoid volvulus and the three delays. Examiners value context.`,
    `For the Part II examination, be ready to discuss evidence: IMPROVE for ruptured AAA, CRASH-2 for tranexamic acid, PROPPR for blood product ratios, Surviving Sepsis Campaign 2021 for sepsis timing, and DAS 2015 for the failed airway.`,
    `When asked about testicular torsion, say that you would not delay exploration for ultrasound when suspicion is high, and that you would fix the contralateral testis. Both points are expected.`,
  ],

  clinicalPearls: [
    `A first episode of "renal colic" in a man over 60 is a leaking aortic aneurysm until the aorta has been checked; bedside ultrasound takes less than a minute.`,
    `The patient who will not lie flat is protecting an airway you have not yet secured: never send them supine to the scanner.`,
    `An elderly patient on a beta blocker with a heart rate of 80 and a lactate of 5 mmol/L is in shock, whatever the monitor says.`,
    `Pain that needs more and more opioid after a tibial fracture is compartment syndrome until proven otherwise; split the cast to skin and reassess quickly.`,
    `In necrotising fasciitis, the skin shows the least of the disease; the surgeon should expect to remove far more tissue than the skin markings suggest.`,
    `Every boy with lower abdominal pain must have his scrotum examined; torsion can present as abdominal pain and vomiting alone.`,
    `Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise; this is a surgical emergency, not a feeding problem.`,
    `In a carpet viper bite, the swollen limb needs antivenom first, not a scalpel; fasciotomy in incoagulable blood can be fatal.`,
    `Before inducing a patient with a ruptured aneurysm, have the abdomen prepared and draped and the surgeon scrubbed: the blood pressure often collapses with induction.`,
  ],

  commonMistakes: [
    `Waiting for the blood pressure to fall before recognising shock, rather than acting on tachycardia, tachypnoea, poor perfusion and lactate.`,
    `Delaying antibiotics until cultures, imaging or a surgical review have been completed in a septic patient.`,
    `Trying to "optimise" a patient with an uncontrolled surgical source for many hours before theatre, when source control is the resuscitation the patient needs.`,
    `Sending a haemodynamically unstable patient with a suspected ruptured AAA or penetrating trauma to CT instead of theatre.`,
    `Relying on palpable pulses to exclude compartment syndrome, or on a low LRINEC score to exclude necrotising fasciitis.`,
    `Ordering an ultrasound scan and waiting for it in a boy with a classic history of testicular torsion.`,
    `Attempting a long definitive operation in a cold, acidotic, coagulopathic patient instead of a damage control procedure.`,
    `Giving steroids for presumed ulcerative colitis with toxic dilatation without excluding amoebic colitis, which is common in Nigeria.`,
    `Continuing repeated attempts at intubation in a cannot intubate, cannot oxygenate situation rather than moving to front-of-neck access.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.`,
    `Frerk C, Mitchell VS, McNarry AF, et al. Difficult Airway Society 2015 guidelines for management of unanticipated difficult intubation in adults. Br J Anaesth. 2015;115(6):827–848.`,
    `Wanhainen A, Verzini F, Van Herzeele I, et al. European Society for Vascular Surgery (ESVS) 2019 clinical practice guidelines on the management of abdominal aorto-iliac artery aneurysms. Eur J Vasc Endovasc Surg. 2019;57(1):8–93.`,
    `IMPROVE Trial Investigators. Endovascular or open repair strategy for ruptured abdominal aortic aneurysm: 30 day outcomes from IMPROVE randomised trial. BMJ. 2014;348:f7661.`,
    `Björck M, Earnshaw JJ, Acosta S, et al. European Society for Vascular Surgery (ESVS) 2020 clinical practice guidelines on the management of acute limb ischaemia. Eur J Vasc Endovasc Surg. 2020;59(2):173–218.`,
    `Björck M, Koelemay M, Acosta S, et al. Management of the diseases of mesenteric arteries and veins: clinical practice guidelines of the European Society for Vascular Surgery (ESVS). Eur J Vasc Endovasc Surg. 2017;53(4):460–510.`,
    `McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures: the pressure threshold for decompression. J Bone Joint Surg Br. 1996;78(1):99–104.`,
    `Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535–1541.`,
    `Barbosa JA, Tiseo BC, Barayan GA, et al. Development and initial validation of a scoring system to diagnose testicular torsion in children. J Urol. 2013;189(5):1859–1864.`,
    `Rotondo MF, Schwab CW, McGonigal MD, et al. "Damage control": an approach for improved survival in exsanguinating penetrating abdominal injury. J Trauma. 1993;35(3):375–382.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `Thaddeus S, Maine D. Too far to walk: maternal mortality in context. Soc Sci Med. 1994;38(8):1091–1110.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `National Confidential Enquiry into Patient Outcome and Death. The NCEPOD Classification of Intervention. London: NCEPOD; 2004.`,
    `Jalan KN, Sircus W, Card WI, et al. An experience of ulcerative colitis. I. Toxic dilation in 55 cases. Gastroenterology. 1969;57(1):68–82.`,
    `World Health Organization Regional Office for Africa. Guidelines for the prevention and clinical management of snakebite in Africa. Brazzaville: WHO AFRO; 2010.`,
    `Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):17–30.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 72-year-old man with a known 6 cm abdominal aortic aneurysm under surveillance collapses at home with sudden severe back pain. On arrival he is pale, sweaty and becoming drowsy. Pulse 136/min, blood pressure 62/40 mmHg despite 2 units of uncrossmatched blood. There is a tender pulsatile mass in the epigastrium. Two large-bore cannulas are in place and the vascular surgeon is in the hospital. What is the most appropriate next step?`,
      options: [
        `Arrange urgent CT angiography to plan endovascular repair`,
        `Give 2 litres of crystalloid rapidly to restore a systolic pressure above 120 mmHg`,
        `Transfer directly to theatre for open aortic control, continuing blood under permissive hypotension`,
        `Admit to intensive care for inotropic support and serial ultrasound`,
        `Request a formal departmental abdominal ultrasound to confirm rupture`,
      ],
      correctAnswer: 2,
      explanation: `A known aneurysm with pain, shock and a pulsatile mass is a ruptured AAA until proven otherwise. He is deteriorating despite blood, so he goes straight to theatre for proximal aortic control. Blood continues under permissive hypotension, aiming for a systolic pressure of roughly 70–90 mmHg and preserved consciousness. CT angiography suits patients who are holding a permissive pressure, not one who is peri-arrest. Aggressive crystalloid dislodges clot and dilutes clotting factors. Inotropes and repeated imaging waste the window.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old woman with rheumatic mitral stenosis and atrial fibrillation develops sudden pain in the right leg 4 hours ago. The foot is pale and cold, with no pulses below the femoral. She has numbness extending to the mid-foot and weak toe dorsiflexion. The arterial Doppler signal at the ankle is absent; the venous signal is present. What is the most appropriate management?`,
      options: [
        `Intravenous unfractionated heparin and emergency femoral embolectomy`,
        `Catheter-directed thrombolysis infused over 24–48 hours`,
        `CT angiography the next morning, with heparin overnight`,
        `Primary above-knee amputation after resuscitation`,
        `Oral aspirin, limb elevation and observation`,
      ],
      correctAnswer: 0,
      explanation: `Sudden onset in a patient with atrial fibrillation suggests embolism. Sensory loss beyond the toes and motor weakness with an audible venous signal place the limb in Rutherford category IIb, immediately threatened, which needs heparin and immediate revascularisation, typically Fogarty embolectomy. Thrombolysis takes hours and suits category I or IIa limbs. Delaying imaging until morning risks irreversible necrosis. Amputation is for category III limbs with paralysis and absent venous signals. Aspirin and elevation are inappropriate.`,
    },
    {
      id: 'q3',
      question: `A 24-year-old okada rider has a closed tibial shaft fracture treated in an above-knee backslab. Six hours later he has severe leg pain despite intravenous morphine, and pain on passive flexion of the toes and ankle. Dorsalis pedis pulse is palpable. The backslab and padding have been split to skin with no improvement after 30 minutes. His blood pressure is 120/70 mmHg and anterior compartment pressure is 45 mmHg. What is the correct next step?`,
      options: [
        `Elevate the limb above heart level and repeat pressure in 2 hours`,
        `Increase analgesia with a femoral nerve block and observe`,
        `Request duplex ultrasound to exclude popliteal artery injury`,
        `Apply a new well-padded cast and review in the morning`,
        `Perform an emergency two-incision four-compartment fasciotomy`,
      ],
      correctAnswer: 4,
      explanation: `The differential pressure is diastolic 70 minus 45, which is 25 mmHg, below the 30 mmHg threshold, and clinical signs persist after the cast was split. This is established compartment syndrome needing immediate fasciotomy of all four leg compartments. A palpable pulse does not exclude the diagnosis. Elevation above heart level reduces arterial inflow and worsens perfusion. Nerve blocks mask symptoms. Duplex addresses arterial injury, which is not the problem here, and recasting delays treatment.`,
    },
    {
      id: 'q4',
      question: `A 55-year-old man with poorly controlled type 2 diabetes presents with 3 days of scrotal pain and swelling. The scrotum and perineum are oedematous with dusky patches and crepitus; the pain extends beyond the visible changes. Temperature 39.2 °C, pulse 122/min, blood pressure 92/60 mmHg. What is the most appropriate management?`,
      options: [
        `Oral ciprofloxacin and review in the clinic in 48 hours`,
        `Resuscitation, broad-spectrum antibiotics with clindamycin, and emergency radical debridement`,
        `Intravenous antibiotics alone, with surgery if no improvement in 72 hours`,
        `Ultrasound of the scrotum to exclude testicular torsion before any treatment`,
        `Hyperbaric oxygen therapy as the first definitive measure`,
      ],
      correctAnswer: 1,
      explanation: `Crepitus, dusky skin, pain beyond visible changes and septic physiology in a diabetic man indicate Fournier gangrene, a necrotising soft tissue infection. Survival depends on resuscitation, broad-spectrum antibiotics including clindamycin for toxin suppression, and emergency radical debridement, with planned re-look. Antibiotics alone fail because necrotic tissue is avascular. Oral treatment is grossly inadequate. Ultrasound delays treatment and torsion does not explain these findings. Hyperbaric oxygen is an unproven adjunct and must never delay surgery.`,
    },
    {
      id: 'q5',
      question: `A 14-year-old boy is woken from sleep at 5 a.m. by severe left scrotal pain and vomits twice. He presents 3 hours later. The left testis is swollen, hard, high-riding and exquisitely tender, and lies horizontally; the cremasteric reflex is absent on the left. Urinalysis is normal. The radiology department can perform a Doppler scan in 3 hours. What is the best management?`,
      options: [
        `Wait for the Doppler ultrasound before deciding on surgery`,
        `Start antibiotics for epididymo-orchitis and review after the scan`,
        `Give analgesia and arrange elective exploration on the next list`,
        `Immediate scrotal exploration with detorsion and bilateral fixation`,
        `Manual detorsion in the emergency room and discharge if pain settles`,
      ],
      correctAnswer: 3,
      explanation: `Sudden pain waking him from sleep, vomiting, a high-riding horizontal testis and an absent cremasteric reflex give a high TWIST score; torsion is the diagnosis and exploration should not wait for imaging. Salvage falls steeply after 6 hours, and a 3-hour scan delay is unacceptable. Normal urinalysis and acute onset argue against epididymo-orchitis. Manual detorsion may buy time but is not definitive; exploration and bilateral fixation are still required because the bell clapper deformity is usually bilateral.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old man presents with 18 hours of generalised abdominal pain. He has board-like rigidity, pulse 124/min, blood pressure 86/52 mmHg, respiratory rate 28/min and lactate 4.6 mmol/L. An erect chest radiograph shows free subdiaphragmatic gas. Which plan best reflects first-hour priorities?`,
      options: [
        `Blood cultures, intravenous broad-spectrum antibiotics, crystalloid boluses with reassessment, catheter, and early laparotomy`,
        `CT of the abdomen to confirm the site of perforation before antibiotics are started`,
        `Resuscitate on the ward for 24 hours until lactate normalises, then operate`,
        `Start oral antibiotics and a proton pump inhibitor and observe for 6 hours`,
        `Withhold fluids to avoid abdominal compartment syndrome and start vasopressors alone`,
      ],
      correctAnswer: 0,
      explanation: `This patient has septic shock from a perforated viscus. Antibiotics should be given within 1 hour after cultures, crystalloid given in boluses with reassessment, urine output monitored, and source control achieved as soon as practical. Free gas with peritonitis is enough to operate; CT before antibiotics delays care. Waiting 24 hours for lactate to normalise is futile because the uncontrolled source drives the shock. Oral treatment is inadequate, and vasopressors without fluid resuscitation are inappropriate in hypovolaemic sepsis.`,
    },
    {
      id: 'q7',
      question: `During rapid sequence induction for a laparotomy, the anaesthetist fails three attempts at intubation, including with a video laryngoscope, by a senior colleague. Two supraglottic devices fail to ventilate, and two-person face-mask ventilation fails. Saturation is 72% and falling. What should be done now?`,
      options: [
        `A fourth attempt at intubation with a smaller tube`,
        `Wake the patient by giving a reversal agent and wait`,
        `Declare cannot intubate, cannot oxygenate and perform scalpel-bougie-tube cricothyroidotomy`,
        `Insert a needle cricothyroidotomy and ventilate with a bag-valve device`,
        `Perform a formal tracheostomy through the second and third tracheal rings`,
      ],
      correctAnswer: 2,
      explanation: `All three DAS plans A, B and C have failed with falling saturation: this is a CICO situation requiring immediate front-of-neck access. DAS 2015 recommends scalpel-bougie-tube cricothyroidotomy in adults, which is fast and provides a cuffed tube. Further intubation attempts waste time and worsen oedema. Waking the patient is appropriate only if oxygenation can be maintained. Needle cricothyroidotomy with a bag cannot ventilate adequately in adults. Formal tracheostomy is too slow in an emergency.`,
    },
    {
      id: 'q8',
      question: `A 70-year-old woman with atrial fibrillation not on anticoagulation presents with 5 hours of severe central abdominal pain needing repeated opioid doses. Her abdomen is soft with only mild tenderness and no guarding. Lactate is 3.1 mmol/L; plain abdominal radiograph is normal. Creatinine is mildly raised. What is the most appropriate next investigation?`,
      options: [
        `Repeat plain radiograph in 6 hours`,
        `Upper gastrointestinal endoscopy`,
        `Abdominal ultrasound of the gallbladder`,
        `Serum amylase and admission for observation`,
        `Multiphase CT angiography of the abdomen without delay`,
      ],
      correctAnswer: 4,
      explanation: `Severe pain out of proportion to the signs in a patient with atrial fibrillation is acute mesenteric embolism until proven otherwise. ESVS guidance recommends immediate CT angiography, which should not be withheld because of mildly impaired renal function, since a missed diagnosis is far more dangerous than contrast exposure. Plain radiographs are normal until infarction is advanced. Observation and amylase delay diagnosis; amylase may be raised in mesenteric ischaemia. Endoscopy and gallbladder ultrasound do not address the likely diagnosis.`,
    },
    {
      id: 'q9',
      question: `A 30-year-old man with multiple gunshot wounds to the abdomen undergoes laparotomy. After 50 minutes there are four small bowel perforations, a colonic injury and diffuse liver oozing. Temperature is 34.2 °C, pH 7.08, and the field is oozing from every cut surface. What is the best operative strategy?`,
      options: [
        `Resect and anastomose all bowel injuries and close the abdomen primarily`,
        `Formal hepatic lobectomy and a right hemicolectomy with primary anastomosis`,
        `Close the fascia under tension and transfer to the ward`,
        `Control contamination with stapled bowel ends, pack the liver, temporary abdominal closure, and ICU`,
        `Continue definitive repair while transfusing crystalloid until the pH is normal`,
      ],
      correctAnswer: 3,
      explanation: `Hypothermia, severe acidosis and coagulopathy form the lethal triad, the classic indication for damage control surgery. The operation is abbreviated: control haemorrhage with packing, control contamination by stapling or tying bowel without anastomosis, apply a temporary abdominal closure and rewarm and correct coagulopathy in ICU before planned re-look. Prolonged definitive repair or anastomosis in this state is often fatal. Closing under tension risks abdominal compartment syndrome, and crystalloid worsens coagulopathy and acidosis.`,
    },
    {
      id: 'q10',
      question: `A 46-year-old man develops severe lower chest and epigastric pain after repeated forceful vomiting following a heavy night of drinking. He is tachycardic and has crepitus in the neck. Chest radiograph shows pneumomediastinum and a small left pleural effusion. ECG and troponin are normal. Which investigation best confirms the diagnosis?`,
      options: [
        `Barium swallow`,
        `CT of the chest with water-soluble oral contrast`,
        `Emergency upper gastrointestinal endoscopy with insufflation`,
        `Echocardiography`,
        `Serum amylase`,
      ],
      correctAnswer: 1,
      explanation: `Vomiting, chest pain and subcutaneous emphysema form the Mackler triad of Boerhaave syndrome. CT with water-soluble oral contrast confirms leak and shows mediastinal and pleural contamination, guiding treatment. Barium causes severe mediastinitis if it leaks and is avoided as a first study. Endoscopic insufflation may enlarge the tear and is not first line. Echocardiography addresses cardiac causes already made unlikely. Amylase may be raised from salivary leak and is non-specific.`,
    },
    {
      id: 'q11',
      question: `A 32-year-old woman with known ulcerative colitis has been on intravenous hydrocortisone for 4 days for severe colitis. Stool microscopy for amoebae and C. difficile testing were negative. She now has pulse 128/min, temperature 38.9 °C and a distended tender abdomen. Radiograph shows the transverse colon at 8 cm. What is the most appropriate management?`,
      options: [
        `Increase the steroid dose and add an antidiarrhoeal agent`,
        `Subtotal colectomy with end ileostomy, preserving the rectal stump`,
        `Colonoscopic decompression and continued medical therapy`,
        `Restorative proctocolectomy with ileal pouch-anal anastomosis`,
        `Segmental resection of the transverse colon with primary anastomosis`,
      ],
      correctAnswer: 1,
      explanation: `She meets criteria for toxic megacolon and has failed several days of intensive medical therapy, an indication for surgery before perforation occurs. The emergency operation is subtotal colectomy with end ileostomy, leaving the rectum for later reconstruction. Antidiarrhoeals worsen dilatation and higher steroid doses mask perforation. Colonoscopy risks perforation of the friable colon. Pouch surgery and anastomosis are not performed in a septic, steroid-treated patient, and segmental resection leaves diseased colon behind.`,
    },
    {
      id: 'q12',
      question: `A 40-year-old man with a perforated duodenal ulcer and generalised peritonitis has responded to resuscitation: pulse 100/min, blood pressure 118/74 mmHg, urine output adequate. Antibiotics have been given. Using the NCEPOD classification, how should the operation be booked?`,
      options: [
        `Elective`,
        `Expedited, within the next few days`,
        `Immediate, life saving, with simultaneous resuscitation`,
        `Immediate, limb or organ saving`,
        `Urgent, within hours of the decision to operate`,
      ],
      correctAnswer: 4,
      explanation: `A perforated viscus with peritonitis is an acute condition that threatens life but, once the patient has been resuscitated, is booked as urgent: surgery within hours of the decision. Immediate life-saving surgery with simultaneous resuscitation is reserved for situations like ruptured aneurysm or exsanguinating trauma. The limb or organ saving immediate category fits torsion or limb ischaemia. Expedited surgery within days is for stable conditions such as fracture fixation, and elective surgery is planned.`,
    },
    {
      id: 'q13',
      question: `A 70 kg man is brought in after a motorcycle crash with a pelvic fracture. Pulse 132/min, blood pressure 88/60 mmHg, respiratory rate 32/min, and he is anxious and confused. Capillary refill is 4 seconds. According to ATLS, which class of haemorrhage and response is most appropriate?`,
      options: [
        `Class III, about 31–40% of blood volume lost; needs blood products`,
        `Class I, up to 15% lost; oral fluids and observation`,
        `Class II, 15–30% lost; crystalloid only`,
        `Class IV, more than 40% lost; no transfusion needed if crystalloid restores pressure`,
        `Class II, 15–30% lost; vasopressors as first line`,
      ],
      correctAnswer: 0,
      explanation: `Tachycardia above 120, reduced systolic pressure, tachypnoea and confusion correspond to ATLS class III haemorrhage, a loss of about 31–40% of blood volume, which requires blood transfusion and haemorrhage control, here pelvic binder and angioembolisation or packing. Class II does not usually cause hypotension or confusion. Class I is minimal. Class IV, with greater loss, always needs massive transfusion, not crystalloid alone. Vasopressors are not first-line treatment in haemorrhagic shock.`,
    },
    {
      id: 'q14',
      question: `A 26-year-old woman at 28 weeks of pregnancy presents with 24 hours of right-sided abdominal pain, fever and vomiting. She is tender in the right flank, higher than McBurney's point. White cell count is 16 x 10^9/L. Graded-compression ultrasound does not visualise the appendix. What is the best next step?`,
      options: [
        `Discharge with analgesia, since leucocytosis is normal in pregnancy`,
        `Contrast-enhanced CT of the abdomen and pelvis as first choice`,
        `MRI of the abdomen without gadolinium`,
        `Observe for 48 hours with antibiotics before any imaging`,
        `Induce labour before considering surgery`,
      ],
      correctAnswer: 2,
      explanation: `Appendicitis is the commonest non-obstetric surgical emergency in pregnancy and the appendix is displaced upwards as the uterus enlarges. When ultrasound is inconclusive, MRI without gadolinium is the preferred next test, avoiding ionising radiation. CT may be used if MRI is unavailable but is not the first choice. Leucocytosis in pregnancy should not reassure in the presence of fever and localised tenderness. Delay risks perforation, which greatly increases fetal loss, and inducing labour is not indicated.`,
    },
    {
      id: 'q15',
      question: `A 76-year-old woman on bisoprolol for hypertension is reviewed 2 days after a right hemicolectomy. She is drowsy. Pulse 82/min, blood pressure 112/68 mmHg (her usual is 160/90), respiratory rate 26/min, temperature 37.6 °C. Which finding most strongly indicates that she is in shock?`,
      options: [
        `A heart rate of 82 per minute`,
        `A temperature of 37.6 °C`,
        `Mild abdominal wound tenderness`,
        `Serum lactate of 5 mmol/L with a base deficit of minus 8`,
        `A haemoglobin of 11 g/dL`,
      ],
      correctAnswer: 3,
      explanation: `In older patients on beta blockers, heart rate is unreliable and a systolic pressure of 112 may represent significant hypotension relative to her baseline. A raised lactate with base deficit is an objective marker of tissue hypoperfusion, here suggesting an anastomotic leak with sepsis. Her tachypnoea and drowsiness support this. A heart rate of 82 is falsely reassuring. Low-grade fever, wound tenderness and mild anaemia are common after surgery and do not themselves indicate shock.`,
    },
    {
      id: 'q16',
      question: `A 48-year-old man has a rapidly spreading, painful thigh infection. Results: CRP 180 mg/L, white cell count 18 x 10^9/L, haemoglobin 10.5 g/dL, sodium 132 mmol/L, creatinine 120 micromol/L, glucose 8 mmol/L. What is his LRINEC score?`,
      options: [
        `5`,
        `6`,
        `7`,
        `9`,
        `11`,
      ],
      correctAnswer: 3,
      explanation: `CRP of 150 mg/L or more scores 4; white cell count between 15 and 25 scores 1; haemoglobin below 11 g/dL scores 2; sodium below 135 mmol/L scores 2; creatinine of 141 micromol/L or less scores 0; glucose of 10 mmol/L or less scores 0. The total is 9, which strongly suggests necrotising fasciitis. The other options arise from common errors such as scoring haemoglobin 1 instead of 2, or wrongly scoring the normal creatinine. Remember that a low score never excludes the diagnosis.`,
    },
    {
      id: 'q17',
      question: `A 3-week-old baby has had bilious vomiting for 12 hours. He is now lethargic, with a heart rate of 190/min, capillary refill 4 seconds, a distended tender abdomen and dark blood in the nappy. What is the most appropriate management after brief resuscitation?`,
      options: [
        `Immediate laparotomy for suspected midgut volvulus (Ladd procedure)`,
        `Upper gastrointestinal contrast study the next morning`,
        `Change to a hypoallergenic formula and review`,
        `Air enema reduction for suspected intussusception`,
        `Pyloromyotomy for hypertrophic pyloric stenosis`,
      ],
      correctAnswer: 0,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise. With shock, peritonism and rectal bleeding, bowel ischaemia is under way and the child needs immediate laparotomy after brief resuscitation, without waiting for a contrast study, which is reserved for the stable infant. Delay can mean loss of the entire midgut. Pyloric stenosis causes non-bilious vomiting. Air enema is contraindicated with peritonitis, and a formula change ignores a surgical emergency.`,
    },
    {
      id: 'q18',
      question: `A 64-year-old man undergoes femoral embolectomy for a leg that had been ischaemic for 10 hours with calf weakness. Four hours after surgery the calf is tense and very painful, urine is dark brown, and serum potassium is 6.8 mmol/L with peaked T waves on the ECG. What is the most appropriate immediate management?`,
      options: [
        `Repeat embolectomy for suspected re-occlusion`,
        `Elevate the leg and give oral analgesia`,
        `Furosemide infusion alone to increase urine output`,
        `Restrict intravenous fluids to protect the heart`,
        `Intravenous calcium gluconate, insulin with glucose, generous fluids and four-compartment fasciotomy`,
      ],
      correctAnswer: 4,
      explanation: `This is reperfusion injury: swelling of reperfused muscle has caused compartment syndrome, and toxic metabolites cause hyperkalaemia with ECG changes and myoglobinuria. Calcium gluconate stabilises the myocardium and insulin with glucose shifts potassium; generous fluids protect the kidneys; fasciotomy decompresses the compartments. Re-occlusion would cause a pale pulseless leg, not tense swelling with dark urine. Elevation and oral analgesia are inadequate. Fluid restriction worsens myoglobin injury, and furosemide alone does not treat the cause.`,
    },
    {
      id: 'q19',
      question: `A 22-year-old farmer from Plateau State is bitten on the foot by a snake identified as a carpet viper. Twelve hours later the whole leg is swollen and painful with blisters, and the gums are bleeding. The 20-minute whole blood clotting test shows non-clotting blood. The surgical registrar is asked whether fasciotomy is needed. What is the best response?`,
      options: [
        `Immediate four-compartment fasciotomy because the leg is tense`,
        `Give adequate doses of appropriate antivenom; fasciotomy only for confirmed raised pressure after coagulopathy is corrected`,
        `Apply a tight tourniquet above the knee to limit spread of venom`,
        `Incise and suck the bite site, then give antibiotics`,
        `Give fresh frozen plasma alone and observe`,
      ],
      correctAnswer: 1,
      explanation: `Carpet viper envenoming causes marked swelling that mimics compartment syndrome, together with incoagulable blood. True compartment syndrome is uncommon, and fasciotomy in a coagulopathic patient risks catastrophic haemorrhage. Antivenom treats both the coagulopathy and local effects; fasciotomy is reserved for objectively confirmed raised pressure once clotting is restored. Tourniquets and incision at the bite site are harmful and discouraged by WHO. Plasma alone does not neutralise venom, so coagulopathy recurs.`,
    },
    {
      id: 'q20',
      question: `An 18-year-old student with 2 weeks of fever and headache develops sudden generalised abdominal pain and distension. At laparotomy there is a single 5 mm perforation on the antimesenteric border of the terminal ileum, 30 cm from the ileocaecal valve, with healthy surrounding bowel and moderate contamination. What is the most appropriate operative procedure?`,
      options: [
        `Right hemicolectomy with ileocolic anastomosis`,
        `Exteriorisation of the ileum as a loop ileostomy`,
        `Trimming of the perforation edges, closure, and thorough peritoneal lavage`,
        `Peritoneal drainage alone without closure of the perforation`,
        `Segmental resection of 1 metre of ileum with stapled anastomosis`,
      ],
      correctAnswer: 2,
      explanation: `This is typhoid ileal perforation, classically in the second or third week of illness on the antimesenteric border of the terminal ileum. A single small perforation with healthy surrounding bowel is treated by trimming the edges and closing it, with thorough lavage. Segmental resection is for multiple perforations or friable bowel, and ileostomy is chosen in very sick patients with gross contamination. Right hemicolectomy is unnecessary. Drainage alone leaves an ongoing leak.`,
    },
    {
      id: 'q21',
      question: `A 60-year-old man arrives with a gangrenous strangulated inguinal hernia. He reports that the swelling became irreducible and painful 4 days earlier, and that he took herbal remedies at home because he believed surgery would kill him, before his son brought him to hospital by taxi on the day he arrived. In the three delays model, which delay contributed most?`,
      options: [
        `Delay in reaching a facility that can treat`,
        `Delay in receiving care after arrival at the facility`,
        `Delay caused by lack of blood for transfusion`,
        `Delay in anaesthetic assessment`,
        `Delay in deciding to seek care`,
      ],
      correctAnswer: 4,
      explanation: `The first delay, deciding to seek care, is driven by beliefs, fear of surgery, cost and the use of traditional remedies, all present here. The transport was quick, so the second delay of reaching care was short. No in-hospital delays such as payment, blood or anaesthesia are described, so the third delay is not the main problem. Addressing the first delay requires community education and trust in hospital care, while the surgeon most directly controls the third delay.`,
    },
    {
      id: 'q22',
      question: `A 35-year-old man presents with 3 days of dental pain followed by a brawny, tender swelling under both sides of the jaw. He is drooling, his tongue is pushed upwards, he has a muffled voice and he insists on sitting forward. Saturation is 93% on air. What is the most appropriate airway plan?`,
      options: [
        `Send for an urgent CT of the neck before any airway intervention`,
        `Rapid sequence induction with muscle relaxant in the emergency room`,
        `Awake fibreoptic intubation or awake tracheostomy under local anaesthesia in theatre, sitting up, with a surgeon scrubbed`,
        `Lay him supine and insert an oropharyngeal airway`,
        `Admit to the ward on oral antibiotics and review in the morning`,
      ],
      correctAnswer: 2,
      explanation: `This is Ludwig angina with impending airway obstruction: drooling, a raised tongue, muffled voice and the need to sit forward are danger signs. The airway is secured awake, by fibreoptic intubation or tracheostomy under local anaesthesia, in theatre with a surgeon ready for front-of-neck access. Laying him flat or sending him to CT risks sudden obstruction. Muscle relaxants may abolish the tone holding the airway open and cause a CICO situation. Oral antibiotics alone are inadequate.`,
    },
    {
      id: 'q23',
      question: `A 28-year-old man arrives 1 hour after a stab wound to the abdomen with pulse 128/min and blood pressure 84/56 mmHg. He is being prepared for laparotomy. Which dose of tranexamic acid is supported by the CRASH-2 trial?`,
      options: [
        `1 g intravenously over 10 minutes, then 1 g infused over 8 hours`,
        `500 mg orally three times daily for 5 days`,
        `1 g intravenously only if given more than 3 hours after injury`,
        `10 mg/kg intramuscularly every 6 hours`,
        `2 g intravenously as a single bolus after surgery is complete`,
      ],
      correctAnswer: 0,
      explanation: `CRASH-2 showed that tranexamic acid 1 g intravenously over 10 minutes followed by 1 g over 8 hours reduced death from bleeding in trauma patients with significant haemorrhage, with greatest benefit when given early. Treatment started more than 3 hours after injury was associated with increased risk of death from bleeding, so late administration is not recommended. Oral and intramuscular regimens are inappropriate in acute haemorrhage, and a single postoperative bolus misses the early window.`,
    },
    {
      id: 'q24',
      question: `A 65-year-old man from Enugu presents with 2 days of massive abdominal distension and absolute constipation, with mild pain. He is haemodynamically stable with no peritonism. The abdominal radiograph shows a large inverted U-shaped loop arising from the pelvis. What is the best initial management?`,
      options: [
        `Emergency laparotomy and Hartmann procedure`,
        `Conservative management with laxatives and enemas`,
        `Barium enema to confirm the diagnosis before any treatment`,
        `Endoscopic decompression with a flatus tube, followed by sigmoid colectomy in the same admission`,
        `Colonic stent insertion and discharge`,
      ],
      correctAnswer: 3,
      explanation: `The coffee bean sign arising from the pelvis in a stable man without peritonitis indicates sigmoid volvulus. First-line treatment is endoscopic decompression with a flatus tube, followed by elective sigmoid colectomy during the same admission because recurrence is common. Emergency laparotomy is reserved for peritonitis, gangrene or failed decompression. Laxatives can worsen a closed-loop obstruction. Barium adds risk and delay, and stenting is used for malignant obstruction, not volvulus.`,
    },
    {
      id: 'q25',
      question: `A 15-year-old boy undergoes scrotal exploration for right testicular torsion 5 hours after onset. The cord is twisted 540 degrees. After detorsion and warm packs, the testis turns pink and bleeds briskly when the tunica albuginea is incised. What is the most appropriate completion of the operation?`,
      options: [
        `Right orchidectomy because of the risk of antisperm antibodies`,
        `Fix the right testis and also fix the left testis at the same operation`,
        `Fix the right testis only and observe the left`,
        `Return the right testis to the scrotum without fixation`,
        `Fix the right testis and plan elective left orchidopexy in 6 months`,
      ],
      correctAnswer: 1,
      explanation: `The testis is viable, shown by its colour and bleeding from the tunica, so it is preserved and fixed. The bell clapper deformity that predisposes to intravaginal torsion is usually bilateral, so the contralateral testis is fixed at the same operation. Orchidectomy is for a clearly non-viable testis. Leaving either testis unfixed risks recurrence or torsion of the other side, and delaying contralateral fixation leaves the boy at risk in the meantime and requires a second anaesthetic.`,
    },
  ],
};

export default article;
