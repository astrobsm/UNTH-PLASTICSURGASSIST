import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Burn Resuscitation and Initial Management: The First 48 Hours`,

  overview: `A burn is an injury to the skin or other tissues caused by heat, electricity, chemicals, friction or radiation. Most burns seen in hospital are thermal: flame, scald or contact with a hot object. A major burn is not simply a skin wound. Within minutes of injury the burned tissue releases mediators that make capillaries leak throughout the body, plasma pours into the interstitial space, and the patient slides into a distinctive form of hypovolaemic and distributive shock called burn shock. At the same time the airway may be swelling, carbon monoxide may be poisoning the haemoglobin, a circumferential eschar may be strangling a limb or the chest, and the patient is in severe pain. The house officer is often the first doctor at the bedside, and the decisions made in the first few hours largely determine whether the patient survives the resuscitation phase and whether the wounds can later be closed.

The burden of burns falls overwhelmingly on low- and middle-income countries. The World Health Organization estimates that burns cause about 180,000 deaths each year, the great majority in low- and middle-income countries, with far more people left disabled and disfigured. In Nigeria and across West Africa, published hospital series consistently describe the same pattern: scalds from hot water, pap, soup and cooking oil in young children; flame burns in adults from kerosene and petrol (adulterated kerosene explosions, illegal fuel storage in homes, generator refuelling and fuel scooping at tanker accidents); and recurrent mass casualty events after petrol tanker explosions and pipeline fires. Epileptic patients falling into open fires, assault with acid and hot liquids, and electrical injuries from illegal connections add to the load. Presentation is frequently delayed, first aid is often absent or harmful (raw egg, palm oil, toothpaste, cow dung and herbal pastes are commonly applied), and many patients reach a burns unit only after the window for effective resuscitation has narrowed.

This lecture covers the first 48 hours of burn care from the point of view of the doctor in the emergency department and on the surgical ward. It begins with the structure of the skin and the pathophysiology of the local and systemic response to burning. It then follows the patient through first aid, the primary survey with its burn-specific threats, assessment of burn size and depth, calculation and titration of fluid resuscitation, escharotomy, analgesia, wound care and the other early measures. Electrical and chemical burns, children, older adults and pregnant women are considered separately, and the final sections deal with referral, transfer, prognosis and practice where resources are limited. Throughout, the emphasis is on what you must do, in what order, and how to recognise when the plan is failing.`,

  learningObjectives: [
    `Describe the local (Jackson zones) and systemic pathophysiology of a major burn, including the mechanism and time course of burn shock`,
    `Perform a primary and secondary survey on a burned patient, recognising inhalation injury, carbon monoxide and cyanide poisoning, and the indications for early intubation`,
    `Estimate burn size accurately using the rule of nines, the Lund and Browder chart and the palm method, and classify burn depth clinically`,
    `Calculate a starting fluid resuscitation regimen for adults and children using the ATLS 10th edition rates (the unit protocol: 2 mL/kg/%TBSA adults, 3 mL children, 4 mL high-voltage electrical), timed from the moment of injury, knowing that Parkland 4 mL is the historical formula they replaced, including paediatric maintenance fluid`,
    `Titrate resuscitation against urine output and other end points, recognise under- and over-resuscitation (fluid creep), and know when to involve seniors about colloid rescue`,
    `Recognise the indications for escharotomy of limbs, chest and neck and assist with or perform the procedure safely`,
    `Provide adequate background and procedural analgesia, appropriate first wound care, tetanus prophylaxis and early enteral feeding, and avoid prophylactic systemic antibiotics`,
    `Manage the specific early problems of electrical and chemical burns, and of burns in children (including non-accidental injury), older adults and pregnant women`,
    `Apply referral criteria for a burns unit and prepare a patient safely for transfer in a resource-limited setting`
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `Precise language makes communication and calculation safer. Burn size is expressed as the percentage of total body surface area (TBSA) that is burned at partial or full thickness. Simple erythema, as in sunburn, is not counted. A **major burn** is usually taken as one large enough to need formal intravenous resuscitation and specialist care: in most guidance this means more than 15% TBSA in adults or more than 10% TBSA in children, although the American Burn Association (ABA) uses 20% TBSA as the usual threshold for formal resuscitation in adults. A **minor burn** is a small, superficial burn in a fit patient that does not involve a special area and can be managed as an outpatient.

The **resuscitation phase** covers roughly the first 24–48 hours, during which capillary leak is maximal and the main threats are shock, airway compromise, compartment syndromes and the consequences of the fluid given. It is followed by the **acute or wound closure phase**, dominated by infection, hypermetabolism and surgery, and then the **rehabilitation phase**, dominated by scarring, contracture and psychological recovery. What happens in the first phase determines much of what follows: a patient who is under-resuscitated develops acute kidney injury and deeper burns; a patient who is over-resuscitated develops oedema, compartment syndromes and respiratory failure.`,
      subsections: [
        {
          title: `Mechanisms of burn injury`,
          content: `| Mechanism | Typical setting | Usual depth | Specific concerns |
|---|---|---|---|
| Scald (water, pap, soup, tea) | Toddlers in the kitchen, older adults in the bath | Superficial to deep dermal | Immersion patterns may indicate abuse |
| Hot oil or fat | Cooking accidents, assault | Deep dermal to full thickness | Oil is hotter than boiling water and clings |
| Flame | Kerosene, petrol, gas, house fires | Deep dermal to full thickness | Inhalation injury, carbon monoxide, associated trauma |
| Flash (explosion) | Gas cylinders, fuel vapour | Often superficial but widespread | Blast injury, inhalation, eye injury |
| Contact | Exhaust pipes, hot irons, epileptic falls into fire | Often full thickness, small area | Prolonged contact in unconscious patients |
| Electrical | Domestic supply, high-voltage lines, lightning | Full thickness at contact points, deep tissue damage | Arrhythmia, rhabdomyolysis, compartment syndrome |
| Chemical | Acid assault, industrial alkali, cement | Progressive while chemical is present | Ongoing injury until removed, systemic toxicity |
| Friction | Motorcycle road rash | Partial to full thickness | Embedded dirt, associated fractures |

Flame burns produce most deaths because they are larger, deeper and associated with inhalation injury. Scalds produce most admissions in children. Contact burns in patients with epilepsy, diabetic neuropathy or intoxication are often deeper than they look because contact was prolonged.`
        },
        {
          title: `Burns in the Nigerian setting`,
          content: `Several features of local practice shape what the house officer will see. Fuel is often stored in homes and sold in unlabelled containers, so explosions during refuelling of generators and lamps are common. Petrol tanker crashes and pipeline vandalism produce mass casualty events in which dozens of victims with large flame burns arrive at once. Kerosene stoves, open wood fires and boiling pots on the floor are the classic sources of childhood scalds. Acid attacks occur in domestic disputes. Many patients first attend a patent medicine store, a traditional healer or a private clinic, and arrive hours or days later with wounds covered in substances that increase infection and obscure depth.

These realities mean that the formulas in this lecture often have to be applied to a patient who presents late, has received no fluid, and already shows signs of shock or kidney injury. The principles do not change, but the calculation must account for the lost hours, and the threshold for senior review should be low. Burns are also largely preventable, and every admission is an opportunity for health education of the family.`
        }
      ]
    },
    {
      title: `The Skin and the Local Response to Burning`,
      content: `The skin is the largest organ of the body. Its **epidermis** is a stratified squamous epithelium that provides the barrier to water loss and infection. The **dermis** beneath it carries the blood supply, nerve endings, and the skin appendages (hair follicles, sweat glands and sebaceous glands). The appendages are lined by epithelial cells that extend deep into the dermis, and they are the source of re-epithelialisation when the surface is destroyed. This single anatomical fact explains burn healing: a burn that leaves many appendages alive (superficial dermal) heals from those islands within about two weeks; a burn that destroys most of them (deep dermal) heals slowly with heavy scarring; a burn that destroys all of them (full thickness) can only heal from the wound edges, so anything other than a very small area needs grafting.

Skin thickness varies with site, age and sex. It is thin in young children, in older adults and on the eyelids, inner arms and genitalia, and thick on the back, palms and soles. The same heat exposure therefore produces a deeper burn in an infant or an elderly person than in a young adult. Tissue damage depends on temperature and duration of contact: at about 44 °C injury takes hours, while at about 70 °C the epidermis is destroyed in around one second, which is why water from a boiling kettle, hot oil and flame produce such severe injuries in seconds.`,
      subsections: [
        {
          title: `Jackson's three zones`,
          content: `Jackson described three concentric zones in a burn wound, and the concept guides first aid and resuscitation.

| Zone | Position | What happens | Clinical relevance |
|---|---|---|---|
| Coagulation | Centre, point of maximum heat | Irreversible protein coagulation and cell death | Cannot be saved; will need excision if deep |
| Stasis | Surrounding the centre | Reduced perfusion, microthrombosis, potentially salvageable | Can be saved by cooling and adequate resuscitation, or lost by hypoperfusion, infection, oedema |
| Hyperaemia | Outermost | Vasodilatation from inflammatory mediators, viable | Usually recovers fully within about a week |

The zone of stasis is the reason first aid and resuscitation matter. A burn that is cooled promptly, kept warm as a whole patient, adequately perfused and protected from infection may be shallower on the third day than one that was neglected. Conversely, under-resuscitation, hypothermia, vasoconstrictors and infection allow the zone of stasis to die, so the burn "converts" to a deeper and larger injury over 48–72 hours.`
        },
        {
          title: `Why burn depth evolves`,
          content: `A burn that looks superficial dermal on admission can look deep dermal three days later. This is partly progression in the zone of stasis and partly because early assessment is genuinely difficult. For this reason the depth assessment made in the emergency department is provisional, and the wound should be reassessed at 48–72 hours, usually at the first dressing change, by someone experienced. Laser Doppler imaging can predict healing potential between about 48 hours and 5 days after injury, but it is unavailable in most Nigerian units, so clinical reassessment remains the standard.`
        }
      ]
    },
    {
      title: `Systemic Pathophysiology and Burn Shock`,
      content: `When burns exceed roughly 20–30% TBSA in adults, the local inflammatory response becomes systemic. Histamine, prostaglandins, thromboxane, bradykinin, serotonin, oxygen free radicals and cytokines released from the wound increase capillary permeability not only in the burn but throughout the body. Plasma proteins leak into the interstitium, the oncotic gradient that normally holds water in the vessels is lost, and fluid accumulates in burned and unburned tissues alike. Cell membrane function is also impaired, with sodium and water moving into cells. The result is a rapid loss of circulating plasma volume while the haematocrit rises.

**Burn shock** is therefore a combined hypovolaemic and distributive shock with a component of myocardial depression. Cardiac output falls early, partly from reduced preload and partly from circulating myocardial depressant factors, and systemic vascular resistance rises. The capillary leak is greatest in the first 8–12 hours and gradually resolves over 18–24 hours in most patients, although in very large burns, inhalation injury or delayed resuscitation it may persist longer. This time course is the logic behind burn resuscitation formulas giving half the calculated volume in the first eight hours after injury.`,
      subsections: [
        {
          title: `Effects on organ systems`,
          content: `- **Cardiovascular:** hypovolaemia, tachycardia, myocardial depression in the first day; later a hyperdynamic circulation as hypermetabolism develops.
- **Renal:** reduced renal blood flow causes pre-renal failure that progresses to acute tubular necrosis if resuscitation is late or inadequate; myoglobin and haemoglobin add a pigment nephropathy in deep flame and electrical burns.
- **Respiratory:** inhalation injury, chest wall restriction from circumferential eschar, and pulmonary oedema from fluid overload; acute respiratory distress syndrome may develop later.
- **Gastrointestinal:** splanchnic hypoperfusion causes ileus, stress ulceration (Curling's ulcer) and loss of gut barrier function with bacterial translocation; early enteral feeding protects the gut.
- **Haematological:** haemoconcentration early, then anaemia from red cell destruction, blood loss at surgery and marrow suppression; a hypercoagulable state increases venous thromboembolism risk.
- **Immune:** both innate and adaptive immunity are suppressed, and the open wound is a portal for infection, which becomes the leading cause of death after the resuscitation phase.
- **Metabolic:** a prolonged hypermetabolic, catabolic state with raised catecholamines, cortisol and glucagon, hyperglycaemia, muscle wasting and raised energy requirements, beginning within days and lasting months.
- **Thermoregulation:** loss of skin causes heat and evaporative water loss, so burned patients become hypothermic easily, which worsens coagulopathy and perfusion.`
        },
        {
          title: `The time course in practice`,
          content: `| Time after injury | Dominant process | Clinical priorities |
|---|---|---|
| 0–8 hours | Maximal capillary leak, rapid oedema formation | Airway, cooling, venous access, start calculated fluid, analgesia |
| 8–24 hours | Leak continues but slows | Titrate fluid to urine output, watch for compartment syndromes, escharotomy |
| 24–48 hours | Leak resolving, fluid begins to be reabsorbed | Reduce fluid, consider colloid, start full enteral feeding, reassess depth |
| 48–72 hours onwards | Diuresis, hypermetabolism, wound colonisation | Plan excision and grafting, infection surveillance, nutrition, rehabilitation |

Because the clock starts at the moment of injury, not at the moment of arrival, the first question to ask the patient or relatives is always the exact time the burn happened.`
        }
      ]
    },
    {
      title: `First Aid and Pre-hospital Care`,
      content: `First aid has three aims: stop the burning process, cool the burn, and cover it. It is cheap, effective, and too often omitted.

1. **Stop the burning:** remove the patient from the source. For flame, "stop, drop and roll", or smother with a blanket. Remove smouldering clothing, jewellery, rings, watches and anything constricting before swelling begins. Brush off dry chemicals and remove chemically contaminated clothing, taking care not to contaminate yourself.
2. **Cool the burn:** apply cool running tap water to the burned area for 20 minutes. Cooling reduces pain, limits progression in the zone of stasis and reduces the final depth. Evidence from laboratory and clinical studies suggests benefit even when cooling is started up to about three hours after injury, so a patient who arrives late without first aid should still be cooled if the burn is recent.
3. **Warm the patient:** cool the burn, not the whole patient. Large burns, children and older adults become hypothermic quickly. Keep unburned areas covered and the room warm, and stop cooling if the core temperature falls.
4. **Cover the burn:** after cooling, cover with a clean, non-adherent material. Cling film (polyvinyl chloride food wrap) laid in strips, not wrapped circumferentially, is ideal because it is essentially clean once the outer layer of the roll is discarded, transparent, non-adherent and reduces pain. A clean sheet is acceptable. Do not apply creams before the burn has been assessed by the receiving team.
5. **Elevate and transport:** sit the patient up if the face or airway is involved, elevate burned limbs, give analgesia, and transfer.

Ice and iced water must never be used: they cause vasoconstriction and further injury and induce hypothermia. Traditional and household remedies (raw egg, palm oil, toothpaste, honey of unknown source, cow dung, herbal pastes, kerosene) should be gently washed off with water or saline on arrival; they obscure depth and introduce infection. Simply asking about these remedies and explaining why they are harmful is part of the consultation.`,
      subsections: [
        {
          title: `What to record at first contact`,
          content: `A brief, structured history at the door saves time later. Record the exact time of injury, the mechanism (scald, flame, contact, electrical with voltage, chemical with the agent), whether the patient was in an enclosed space, any loss of consciousness, any explosion or fall, first aid given and for how long, fluids already given and urine passed, past medical history (epilepsy, diabetes, heart, renal and psychiatric disease), medications, allergies, tetanus status and weight. In children, record who was present and whether the story is consistent with the injury. The AMPLE format (allergies, medications, past history, last meal, events) from trauma training covers most of this.`
        }
      ]
    },
    {
      title: `Primary Survey: Airway and Inhalation Injury`,
      content: `The burned patient is a trauma patient. Use the ABCDE approach of Advanced Trauma Life Support (ATLS) and the Emergency Management of Severe Burns (EMSB) course, remembering that the burn itself is rarely the cause of death in the first hour. Airway obstruction, carbon monoxide poisoning, and missed associated injuries kill early; burn shock kills over hours. Look specifically for injuries from explosions, falls, jumping from buildings and road crashes.

**Airway with cervical spine control.** Give high-flow oxygen (15 L/min through a non-rebreathing mask with reservoir) to every patient with a major burn or suspected smoke exposure. Immobilise the cervical spine if the mechanism suggests it. Assess the airway now and repeatedly, because airway oedema develops progressively over the first 24 hours and is worsened by fluid resuscitation. A patient talking normally at arrival may be unintubatable four hours later.`,
      subsections: [
        {
          title: `Recognising inhalation injury`,
          content: `Inhalation injury includes three different processes: thermal injury above the vocal cords, chemical injury to the lower airways and lung parenchyma from smoke, and systemic poisoning by carbon monoxide and cyanide. Suspect it when there is:

- a history of burning in an enclosed space, or of being trapped in smoke
- burns to the face, singed nasal hair or eyebrows, swollen lips
- carbonaceous (soot-stained) sputum or soot in the mouth and nose
- hoarseness, change in voice, brassy cough, stridor
- dyspnoea, wheeze, tachypnoea or hypoxia
- reduced level of consciousness, confusion or agitation
- full-thickness or deep circumferential burns of the neck

Singed nasal hair alone is a marker of exposure, not proof of injury. Stridor, hoarseness and a changing voice indicate supraglottic oedema and are urgent warning signs. Fibreoptic bronchoscopy confirms lower airway injury but is a specialist investigation and should never delay securing the airway.`
        },
        {
          title: `Indications for early intubation`,
          content: `Early intubation by the most experienced airway operator available is indicated for:

- stridor, hoarseness with progressive symptoms, or other signs of airway obstruction
- deep burns of the face or neck, or circumferential neck burns
- extensive burns (commonly quoted above about 40% TBSA) where massive oedema is expected
- reduced consciousness with inability to protect the airway
- respiratory failure or severe hypoxia despite oxygen
- the need for long-distance transfer of a patient with a threatened airway

Use an uncut endotracheal tube, because facial oedema will advance the lips away from a cut tube and can lead to accidental extubation. Secure the tube with tape or ties that will not cut into the swelling face, and recheck the security often. Suxamethonium can be used safely in the first 24 hours; from about 24–48 hours onwards it must be avoided for many months (until the wounds have healed, and often for a year or more) because upregulated acetylcholine receptors cause dangerous hyperkalaemia. Over-intubation also carries risk, so the decision should be made by a senior, but when in doubt with a deteriorating airway, the safest course is early intubation rather than a crash airway later.`
        },
        {
          title: `Carbon monoxide poisoning`,
          content: `Carbon monoxide (CO) binds haemoglobin about 200–250 times more avidly than oxygen and shifts the oxygen dissociation curve to the left, so oxygen delivery falls dramatically while the arterial oxygen tension can be normal. Pulse oximeters cannot distinguish carboxyhaemoglobin from oxyhaemoglobin, so **SpO2 is falsely normal**. The "cherry red" colour is a late and unreliable sign.

| Carboxyhaemoglobin (COHb) | Typical features |
|---|---|
| Under 10% | Often none; levels up to this may be seen in heavy smokers |
| 10–20% | Headache, nausea, dizziness |
| 20–40% | Confusion, vomiting, visual disturbance, weakness |
| 40–60% | Convulsions, coma, cardiovascular instability |
| Above 60% | Usually fatal |

Symptoms correlate imperfectly with levels, especially if oxygen has been given before sampling. Measure COHb on a blood gas sample with co-oximetry where available. Treatment is 100% oxygen, through a non-rebreathing mask or via the endotracheal tube. Breathing air, the elimination half-life of COHb is about four to five hours; on 100% oxygen it falls to roughly an hour (published values range from about 40 to 90 minutes). Hyperbaric oxygen is controversial, is not available in most of Nigeria, and should never delay resuscitation or transfer. Continue high-flow oxygen until COHb is below about 5–10% and symptoms have resolved.`
        },
        {
          title: `Cyanide poisoning`,
          content: `Burning plastics, foam, wool, silk and other nitrogen-containing materials release hydrogen cyanide, which blocks cellular oxygen use. Suspect it in a patient from an enclosed-space fire with reduced consciousness, seizures, cardiovascular collapse or a severe lactic acidosis that does not respond to oxygen and fluid; a plasma lactate above about 8–10 mmol/L in this setting is suggestive, although no single cut-off is diagnostic. Treatment is supportive with 100% oxygen, and where available, hydroxocobalamin 5 g IV over 15 minutes in adults (70 mg/kg in children), repeated once if needed. Hydroxocobalamin turns the skin and urine red and can interfere with some laboratory colorimetric tests, so take blood samples before giving it if possible. Other antidotes, such as sodium thiosulfate, are used in some protocols; follow local toxicology advice.`
        }
      ]
    },
    {
      title: `Primary Survey: Breathing to Exposure`,
      content: `**Breathing.** Expose the chest and look for adequate, symmetrical chest movement. Deep circumferential burns of the chest and upper abdomen form a rigid eschar that limits chest wall excursion, causing rising airway pressures in a ventilated patient or shallow, rapid breathing with hypercapnia in a spontaneously breathing one. This is an indication for chest escharotomy, described later. Also look for injuries from blast or falls: pneumothorax, haemothorax and rib fractures. Monitor respiratory rate and oxygen saturation (remembering the CO limitation), and obtain an arterial blood gas in major burns.

**Circulation with haemorrhage control.** Control external bleeding. Insert two large-bore intravenous cannulae (14–16 gauge in adults), preferably through unburned skin, but through burned skin if that is all that is available; a fresh burn is relatively clean in the first hours, and a secure line matters more than the site. If peripheral access fails, intraosseous access is quick and safe in children and adults, and central or venous cutdown access are alternatives in skilled hands. Take blood at cannulation for full blood count, urea, electrolytes and creatinine, glucose, group and save or crossmatch, blood gas with lactate and COHb, and creatine kinase in deep or electrical burns. Assess capillary refill in unburned skin, heart rate and blood pressure. Blood pressure is a poor guide to early burn shock because vasoconstriction maintains it, and cuffs on oedematous limbs are inaccurate.

Burn shock develops over hours. **Early hypotension in a burned patient usually means another cause**: haemorrhage from associated trauma, spinal cord injury, tension pneumothorax, cardiac contusion or poisoning. Look for it rather than attributing shock to the burn.`,
      subsections: [
        {
          title: `Disability and exposure`,
          content: `**Disability.** Assess the level of consciousness with the AVPU scale or the Glasgow Coma Scale, and check pupils and blood glucose. A burned patient should be alert. Confusion or drowsiness suggests hypoxia, carbon monoxide, cyanide, head injury, intoxication, hypoglycaemia (especially in children) or hypovolaemia, and must be explained rather than assumed to be due to pain or distress.

**Exposure with environmental control.** Remove all clothing and jewellery, log-roll to examine the back, and estimate the burn size and depth. Expose in sections and keep the room warm (ideally around 28–32 °C for large burns), because hypothermia develops quickly and worsens outcome. Cover examined areas with cling film or clean sheets. Record the core temperature.

**Fluid.** Once the size is known and the weight measured or estimated, begin the calculated fluid regimen. Until the calculation is done, many guidelines suggest an initial rate based on age for patients with a major burn, for example about 500 mL/h in adults, 250 mL/h in children aged 6–13 years, and 125 mL/h in children 5 years and younger (ABA Advanced Burn Life Support), adjusted as soon as the size is known.`
        },
        {
          title: `The secondary survey`,
          content: `After the primary survey and initiation of resuscitation, perform a full head-to-toe examination for associated injuries, eye injuries (corneal burns are common with flash and chemical burns, so stain with fluorescein early before eyelid oedema closes the eyes), and the circulation of every burned limb. Complete the history. Weigh the patient, or estimate weight from a recent record or relatives; in children, use a measured weight or a length-based tape rather than an age formula when possible. Draw the burn on a Lund and Browder chart, calculate the TBSA, and record the depth. Document the time of each intervention.`
        },
        {
          title: `The first hour: a step-by-step summary`,
          content: `For a major burn arriving in the emergency department, the following sequence keeps the priorities in order. Several steps happen at once when a team is available.

1. Ensure your own safety, stop the burning, and remove clothing and jewellery.
2. Give high-flow oxygen, assess the airway, and call for senior anaesthetic help early if there are signs of inhalation injury.
3. Check breathing and chest wall movement, and look for injuries from blast, falls or road crashes.
4. Insert two large-bore cannulae, take blood (including COHb and lactate), and start crystalloid at the initial age-based rate.
5. Check consciousness, pupils and blood glucose, and explain any confusion.
6. Expose the patient in sections, keep the room warm, and cool any recent burn for 20 minutes without chilling the patient.
7. Weigh the patient, draw the burn on a Lund and Browder chart, and calculate TBSA, counting only partial- and full-thickness areas.
8. Calculate the formula volume from the time of injury, subtract fluid already given, and write the hourly rate on the chart.
9. Insert a urinary catheter with an hourly meter, and a nasogastric tube in major burns.
10. Give IV analgesia titrated to effect, cover the burns with cling film, and elevate burned limbs.
11. Check the circulation of every circumferentially burned limb and the movement of the chest, and record the findings.
12. Give tetanus prophylaxis, complete the secondary survey, and contact the burns unit.`
        },
        {
          title: `Minor burns suitable for outpatient care`,
          content: `Not every burn needs admission. A small, superficial burn in a fit adult or child, typically under about 10% TBSA in adults and about 5% in children, not involving the face, hands, feet, genitalia, perineum or major joints, not circumferential, and without inhalation, electrical or chemical injury, can usually be managed as an outpatient if pain can be controlled at home and there are no safeguarding concerns. Clean the wound, deal with blisters, apply a simple non-adherent dressing, give oral analgesia and tetanus prophylaxis, and review within about 48 hours, when depth is clearer. Any burn that has not healed by about two weeks should be referred, because delayed healing predicts scarring. Thresholds vary between guidelines, so follow your local referral pathway.`
        }
      ]
    },
    {
      title: `Assessing Burn Size`,
      content: `Accurate burn size drives the fluid calculation, the decision to transfer, and the prognosis. Studies of referrals consistently show that non-specialist estimates are often wrong, with small burns usually overestimated and large burns sometimes underestimated. The two most common errors are including simple erythema, and guessing rather than drawing. Only partial-thickness and full-thickness burns are counted. The patient should be fully exposed, washed of soot and debris, and assessed front and back.`,
      subsections: [
        {
          title: `The rule of nines in adults`,
          content: `The rule of nines (described by Pulaski and Tennison and popularised by Wallace) divides the adult body into areas of about 9% or multiples of 9%. It is quick and reasonably accurate in adults of normal build but becomes inaccurate in children and in obese patients.

| Region | Percentage of TBSA |
|---|---|
| Head and neck | 9% |
| Each upper limb | 9% |
| Anterior trunk | 18% |
| Posterior trunk | 18% |
| Each lower limb | 18% |
| Perineum and genitalia | 1% |

The total is 100%. Half of each region can be estimated for burns confined to the front or back of a limb.`
        },
        {
          title: `The Lund and Browder chart`,
          content: `The Lund and Browder chart is the most accurate clinical method and the one to use whenever time allows, and it is essential in children. It divides the body into smaller regions and adjusts the percentages for age, because a child's head is proportionally much larger and the legs smaller than an adult's.

| Age | Whole head | Each whole lower limb (approximately) |
|---|---|---|
| Birth | 19% | about 14% |
| 1 year | 17% | about 15% |
| 5 years | 13% | about 17% |
| 10 years | 11% | about 18.5% |
| 15 years | 9% | about 19% |
| Adult | 7% | about 20% |

A simple bedside approximation for children over one year: start with a head of about 18–19% and legs of about 14% each in infancy, then for each year of age subtract about 1% from the head and add about 0.5% to each leg, until adult rule of nines proportions are approached at around 10–15 years. Draw the burn on the chart, colour superficial dermal and deeper areas differently, and add up the regions.`
        },
        {
          title: `The palm method and other tips`,
          content: `The patient's palm, including the fingers, is roughly 1% of their TBSA (the palm alone is closer to 0.5%). This is useful for small or scattered burns and for estimating unburned areas in very large burns: if most of the body is burned, estimate the unburned area and subtract it from 100%. Use the patient's hand, not yours.

In obese patients the rule of nines underestimates the trunk and overestimates the limbs and head; the Lund and Browder chart or a mobile application with body-shape adjustment is better. Reassess the size at the first dressing change, when blisters have been deroofed and soot removed, because the true extent is often clearer then. Smartphone applications that calculate TBSA from a drawing are widely used in burns units and are acceptable aids, but the clinician remains responsible for the drawing.`
        }
      ]
    },
    {
      title: `Assessing Burn Depth`,
      content: `Depth determines whether a burn will heal on its own and how long it will take, and therefore whether surgery will be needed. Depth is assessed by appearance, blistering, capillary refill and sensation. The terminology used in the United Kingdom and Australia (epidermal, superficial dermal, deep dermal and full thickness) maps onto the North American "degree" system.

| Depth | Older term | Appearance | Blisters | Capillary refill | Sensation | Expected healing |
|---|---|---|---|---|---|---|
| Epidermal | First degree | Red, dry | None | Brisk | Painful | 5–7 days, no scar |
| Superficial dermal (superficial partial thickness) | Second degree | Pink, moist, weeping | Present | Brisk, blanches | Very painful | 10–14 days, minimal scar |
| Mid dermal | Second degree | Darker pink | Present | Sluggish | Reduced pain | 2–3 weeks, may scar |
| Deep dermal (deep partial thickness) | Second degree | Blotchy red or white, fixed staining | Sometimes, or deroofed | Absent or very sluggish | Reduced, pressure sensed | Over 3 weeks; usually grafted |
| Full thickness | Third degree | White, waxy, leathery, brown or charred; thrombosed veins | None | Absent | Insensate | Does not heal except from edges; graft |
| Involving deeper tissue | Fourth degree | Charred, exposing fat, muscle, tendon or bone | None | Absent | Insensate | Needs debridement, flaps or amputation |

Epidermal burns are excluded from TBSA. A single burn usually contains a mixture of depths, typically deepest in the centre. In dark skin the colour changes are different: superficial burns may look grey or darker rather than red, depigmented areas may be mistaken for deep burns, and capillary refill and the texture of the wound are often more useful than colour. Run a sterile needle or cotton bud across the wound to test sensation and press with a gloved finger to test refill.`,
      subsections: [
        {
          title: `Why depth matters clinically`,
          content: `A burn that heals within about two weeks usually leaves little scarring. A burn that takes more than three weeks to heal has a high risk of hypertrophic scarring and contracture, especially in children and in dark skin, where keloid and hypertrophic scars are common. This is the clinical basis for early excision and grafting of deep dermal and full-thickness burns, usually within the first week once the patient is stable. Circumferential full-thickness burns also matter immediately because they may need escharotomy. Do not label a burn definitively at the first visit; write "provisional depth" and plan review at 48–72 hours.`
        }
      ]
    },
    {
      title: `Fluid Resuscitation: Who and How Much`,
      content: `Formal intravenous resuscitation is indicated for burns of more than 15% TBSA in adults and more than 10% TBSA in children (British and Australasian guidance), or 20% TBSA in adults in ABA practice. Smaller burns can usually be managed with oral fluids, provided the patient can drink and there is no vomiting, but older adults, patients with inhalation injury, electrical injury or delayed presentation may need IV fluid at lower TBSA. Formulas give a **starting estimate** only; the actual volume is determined by the patient's response.

The preferred fluid is a warmed isotonic crystalloid, usually **Hartmann's solution (compound sodium lactate) or Ringer's lactate**. Normal saline in large volumes causes hyperchloraemic metabolic acidosis and is a second choice; it is acceptable when it is all that is available. Dextrose-only solutions (5% dextrose) must never be used for resuscitation, because the water distributes throughout total body water and causes hyponatraemia and oedema without restoring plasma volume.`,
      subsections: [
        {
          title: `Formulas compared`,
          content: `| Formula | Volume in first 24 hours | Distribution | Notes |
|---|---|---|---|
| **ATLS 10th edition (unit protocol)** | 2 mL × weight (kg) × %TBSA adults; 3 mL children under 14 (or 30 kg or less if age unknown); 4 mL high-voltage electrical | Half in first 8 hours from injury, half over next 16 hours | The rate this unit uses; the current ABLS course uses the same starting rates |
| Modified Brooke | 2 mL × weight × %TBSA of crystalloid | Same split | Same adult starting volume as ATLS |
| Parkland (Baxter), historical | 4 mL × weight × %TBSA of crystalloid | Same split | The historical formula, now replaced by ATLS 2 mL for adult thermal burns because it led to over-resuscitation (fluid creep) |
| Paediatric addition | Resuscitation volume plus maintenance | Maintenance given hourly throughout | Maintenance contains glucose |

Older guidelines differed on the starting coefficient, but all agree on the principles: calculate from the time of injury, give a balanced crystalloid, and titrate hourly to urine output. Use the unit's ATLS rate and document the calculation, the start time, and the hourly rate on the chart so that the next doctor can follow it.`
        },
        {
          title: `Worked example in an adult`,
          content: `A 70 kg man has 30% TBSA flame burns. He was burned at 08:00 and arrives at 11:00 having received no fluid.

- ATLS (2 mL for an adult thermal burn): 2 × 70 × 30 = 4,200 mL of Hartmann's in the first 24 hours after injury.
- Half, 2,100 mL, is due in the first 8 hours, that is by 16:00.
- Because 3 hours have passed, the 2,100 mL must be given over the remaining 5 hours: 2,100 ÷ 5 = 420 mL/h from 11:00 to 16:00.
- The remaining 2,100 mL is given over the next 16 hours, from 16:00 to 08:00 the following day: about 130 mL/h.

The historical Parkland formula (4 mL) would have given 8,400 mL, twice as much (840 mL/h until 16:00); it is no longer used for adult thermal burns. In every case, the rate is then adjusted every hour according to urine output; the calculated rate is the starting point, not a prescription to be followed regardless of response.

Do not give a large "catch-up" bolus to make up for missed hours unless the patient is clinically shocked; spread the deficit over the remaining part of the first 8 hours, as above. Any fluid given before arrival or by a referring hospital is subtracted from the total.`
        },
        {
          title: `Worked example in a child`,
          content: `A 20 kg 4-year-old girl has 20% TBSA scalds. Children need resuscitation fluid plus maintenance fluid, because they have smaller glycogen reserves and higher maintenance needs per kilogram.

- Resuscitation (ATLS child rate, 3 mL): 3 × 20 × 20 = 1,200 mL in 24 hours; 600 mL in the first 8 hours (75 mL/h) and 600 mL over the next 16 hours (37.5 mL/h). The historical Parkland 4 mL would have given 1,600 mL.
- Maintenance (Holliday–Segar "4-2-1" rule): 4 mL/kg/h for the first 10 kg plus 2 mL/kg/h for the next 10 kg = 40 + 20 = 60 mL/h, given throughout the 24 hours.
- Total starting rate in the first 8 hours: 75 + 60 = 135 mL/h.

The resuscitation fluid is Hartmann's or Ringer's lactate. Maintenance fluid should contain glucose; current practice favours an isotonic solution with glucose, such as 0.9% sodium chloride with 5% glucose, rather than hypotonic solutions, because hospitalised children are at risk of hyponatraemia. Check blood glucose regularly, and monitor sodium at least daily. Children (under 14, or 30 kg or less when the age is unknown) should have a urine output target of 1–1.5 mL/kg/h.`
        },
        {
          title: `Oral resuscitation for smaller burns`,
          content: `For burns below the IV threshold, or when IV fluid is unavailable in a mass casualty or remote setting, oral resuscitation with an oral rehydration solution can be effective in burns up to about 20% TBSA in patients who are alert and not vomiting. WHO oral rehydration salts, or a home-made salt and sugar solution, are suitable; plain water in large volumes risks hyponatraemia, particularly in children. Monitor urine output and clinical state as for IV resuscitation and convert to IV fluid if the patient vomits, develops ileus, or fails to meet targets.`
        }
      ]
    },
    {
      title: `Monitoring and Adjusting Resuscitation`,
      content: `Resuscitation is a titration, not a calculation. Every major burn should have a urinary catheter with an hourly urine meter, an hourly fluid balance chart and regular observations. The single most useful end point is urine output.

| Patient | Urine output target |
|---|---|
| Adults | 0.5–1 mL/kg/h (about 30–70 mL/h) |
| Children under 14 (or 30 kg or less if age unknown) | 1–1.5 mL/kg/h |
| High-voltage electrical injury or pigmented urine | 1–1.5 mL/kg/h (often around 75–100 mL/h in adults) until the urine clears |

If urine output is below target for two consecutive hours, increase the infusion rate by about a third (or as your unit protocol states). If it is persistently above target, reduce the rate by a similar amount. Do not give boluses for a single low hourly reading in a patient who is otherwise well perfused; boluses add volume without benefit and accelerate oedema. Do not give diuretics to "improve" urine output during resuscitation: they produce urine at the expense of the circulation and make urine output useless as a guide. The exceptions, pigment nephropathy and specific senior-directed indications, are discussed under electrical injury.`,
      subsections: [
        {
          title: `Other end points and investigations`,
          content: `Urine output is supported by other markers of perfusion:

- **Clinical:** warm peripheries, capillary refill under 2 seconds in unburned skin, normal mental state, heart rate trending down (tachycardia from pain and catecholamines is common, so trends matter more than single values).
- **Blood gas:** base deficit and lactate should improve over the first 12–24 hours; a worsening acidosis despite adequate urine output suggests inadequate perfusion, missed injury, cyanide or ischaemic tissue.
- **Haematocrit:** a rising haematocrit indicates continuing plasma loss.
- **Electrolytes and creatinine:** check at least every 6–12 hours in major burns. Sodium may fall with large crystalloid volumes or hypotonic fluids, and potassium rises with tissue necrosis or renal failure.
- **Glucose:** stress hyperglycaemia is common in adults; hypoglycaemia is a risk in children.
- **Creatine kinase and urine myoglobin:** in deep flame, electrical and crush injuries.
- **Chest radiograph and ECG:** as a baseline in major burns, inhalation and electrical injury.

Invasive monitoring with arterial lines, central venous pressure or cardiac output monitors is reserved for intensive care, for elderly patients with cardiac disease, and for those not responding to escalating fluid.`
        },
        {
          title: `Under-resuscitation`,
          content: `Under-resuscitation is the classic error of delayed presentation and poor monitoring. It produces persistent oliguria, rising creatinine, metabolic acidosis, tachycardia, cool peripheries, confusion and eventually hypotension. The zone of stasis dies, burns deepen, the gut becomes ischaemic, and acute kidney injury may become established. In a late presenter, give the calculated fluid with the time already lost taken into account, titrate aggressively to urine output, and seek senior help early. A patient who has passed little urine for many hours may already have acute tubular necrosis; failure to respond to adequate filling should prompt renal assessment rather than limitless fluid.`
        },
        {
          title: `Over-resuscitation and fluid creep`,
          content: `Over-resuscitation is now recognised as at least as common as under-resuscitation in centres with good access to fluids. Pruitt named the trend "fluid creep" in 2000, and Saffle later reviewed the evidence that patients routinely receive far more than the Parkland estimate. Contributing factors include the use of opioids at high doses (which cause vasodilatation), boluses for single low readings, overestimation of burn size, failure to turn infusions down when urine output is high, and the culture of "more is safer".

Consequences of excessive fluid include:

- worsening airway oedema and failed extubation
- pulmonary oedema and acute respiratory distress syndrome
- limb compartment syndrome in unburned as well as burned limbs
- **abdominal compartment syndrome**, with rising bladder pressure, tense abdomen, falling urine output, rising airway pressures and haemodynamic deterioration
- orbital compartment syndrome threatening vision
- conversion of burns to greater depth from tissue oedema, and graft failure

A useful warning sign is a resuscitation that is heading well above about 6 mL/kg/%TBSA in 24 hours (sometimes described as exceeding the Ivy index of 250 mL/kg). This should prompt senior review, a search for causes such as missed injury or under-estimated inhalation injury, measurement of bladder pressure, and consideration of colloid.`
        },
        {
          title: `Colloids and albumin rescue`,
          content: `Because capillaries leak protein in the first hours, colloids given early simply leak into the tissues, and the traditional teaching was to avoid them in the first 12–24 hours. Many units now give 5% human albumin after about 8–24 hours, or earlier as "rescue" when the crystalloid requirement is escalating well beyond the formula, and there is evidence that albumin reduces total fluid volume and the incidence of abdominal compartment syndrome. Synthetic starches (hydroxyethyl starch) are associated with kidney injury in critically ill patients and should not be used. Fresh frozen plasma is used in some centres as a colloid. These decisions belong to the senior burns or intensive care team; the house officer's role is to recognise and escalate the escalating requirement. Blood is not part of routine early resuscitation, except for associated haemorrhage.`
        },
        {
          title: `Measuring bladder pressure`,
          content: `Intra-abdominal pressure is measured through the urinary catheter. With the patient supine, the transducer is zeroed at the mid-axillary line at the level of the iliac crest, up to 25 mL of sterile saline is instilled into the bladder, and the pressure is read at end expiration. Normal is about 5–7 mmHg in critically ill adults. Intra-abdominal hypertension is a sustained pressure of 12 mmHg or more, and abdominal compartment syndrome is a sustained pressure above 20 mmHg with new organ dysfunction (World Society of the Abdominal Compartment Syndrome definitions). Measure every 4–6 hours in burns over about 30% TBSA receiving large volumes. Management includes reducing fluid, sedation, abdominal wall escharotomy if the trunk is burned, drainage of ascites, and in refractory cases decompressive laparotomy.`
        }
      ]
    },
    {
      title: `Escharotomy and Compartment Syndromes`,
      content: `Full-thickness burned skin coagulates into an inelastic eschar. When it is circumferential, the oedema that develops beneath it during resuscitation cannot expand outward, so tissue pressure rises until it obstructs venous return, then capillary flow, then arterial inflow. On the chest it restricts ventilation; on the neck it can compromise venous drainage and the airway; on the limbs it causes ischaemia. Deep dermal circumferential burns can behave in the same way.

**Signs of limb compromise** develop over the first 6–24 hours: increasing pain (although full-thickness burns are themselves insensate, so pain is less reliable than in other compartment syndromes), coldness and pallor or cyanosis of the distal unburned skin, slow capillary refill, paraesthesia, progressive loss of Doppler signals in the palmar arch or digital vessels, and a tense limb. Pulses are lost late. **Signs of chest compromise** are rising peak airway pressures and hypercapnia in a ventilated patient, or rapid shallow breathing and falling saturation in a spontaneously breathing patient with a rigid chest wall.

Prevention and monitoring: elevate burned limbs above heart level, remove all rings and constricting items, and check the circulation of every circumferentially burned limb hourly, ideally with a hand-held Doppler, during the first 24–48 hours. Record the findings on a chart.`,
      subsections: [
        {
          title: `Escharotomy technique`,
          content: `Escharotomy is a release incision through the full thickness of the eschar into the subcutaneous fat, not into fascia. It is a procedure for experienced hands, usually performed by the burns or plastic surgery team, but in remote settings or during transfer delays a trained doctor may need to do it. The patient needs analgesia or sedation, because the unburned skin at the ends of the incisions and the deep tissues are sensitive. Use diathermy where available to limit bleeding.

- **Limbs:** incisions along the mid-medial and mid-lateral lines (mid-axial lines), extending the full length of the circumferential burn and a little onto unburned skin. In the upper limb the arm is placed in the anatomical position. Avoid the ulnar nerve at the medial elbow and the common peroneal nerve at the fibular neck.
- **Hand:** dorsal incisions between the metacarpals, and mid-lateral finger incisions on the non-contact surfaces (usually the ulnar side of the index, middle and ring fingers and the radial side of the little finger and thumb), are performed by specialists; poor technique damages the neurovascular bundles and extensor mechanism.
- **Chest:** bilateral incisions along the anterior axillary lines from the clavicle to the costal margin, joined by a transverse incision along the costal margin, creating a "breastplate" that moves with respiration. Extend onto the abdomen if the abdomen is burned.
- **Neck:** lateral incisions avoiding the external jugular veins, rarely needed.

The incision is adequate when the edges spring apart and fat bulges into the wound, and the distal circulation or ventilation improves. Afterwards, apply haemostatic and antimicrobial dressings, and monitor the circulation again, because a second incision may be needed. If perfusion does not improve after adequate escharotomy, especially in electrical injury or associated fractures, a **fasciotomy** for true muscle compartment syndrome may be required.`
        },
        {
          title: `Common escharotomy pitfalls`,
          content: `| Pitfall | Consequence | How to avoid |
|---|---|---|
| Incision too shallow | Constriction persists | Divide eschar until fat bulges and edges separate |
| Incision too short | Constriction at the unreleased ends | Extend the full length of the circumferential burn |
| Incision too deep | Bleeding, nerve and tendon injury | Stop in subcutaneous fat; use diathermy |
| Wrong line | Neurovascular injury, exposed tendons | Use mid-axial lines with limb in anatomical position |
| Done prophylactically too early | Unnecessary wound and bleeding | Base on clinical and Doppler signs |
| Done too late | Muscle necrosis, limb loss | Hourly checks with documented observations |

Escharotomy is an emergency but rarely needed within the first hour. If a patient is to be transferred and transfer will take many hours, discuss with the receiving burns unit before departure whether escharotomy should be done first.`
        }
      ]
    },
    {
      title: `Analgesia, Wound Care and Other Early Measures`,
      content: `Burns are among the most painful injuries. Pain is constant at rest (background pain), worse with movement and dressings (procedural pain), and sudden in spikes (breakthrough pain). Inadequate analgesia increases catecholamine release, distress, and later post-traumatic stress, and it is unacceptable. Assess and record pain with an age-appropriate scale at every set of observations.

In the resuscitation phase, give analgesics **intravenously**, titrated to effect. Intramuscular and subcutaneous injections are absorbed unpredictably from vasoconstricted tissue and may be absorbed all at once when perfusion is restored, causing delayed respiratory depression. Cooling and covering the burn with cling film are themselves powerful analgesics.`,
      subsections: [
        {
          title: `Analgesic options`,
          content: `| Agent | Typical dose | Role and cautions |
|---|---|---|
| Morphine | 0.05–0.1 mg/kg IV, titrated in small increments every few minutes | First-line for moderate to severe pain; monitor sedation and respiratory rate; reduce in renal failure and elderly |
| Fentanyl | 1–1.5 microgram/kg intranasal (children), or IV titrated | Fast onset; intranasal route useful before IV access in children |
| Paracetamol | 15 mg/kg IV or oral, 6 hourly (adults usually 1 g 6 hourly, maximum 4 g/day) | Regular background analgesia; opioid sparing |
| Ketamine | 0.1–0.3 mg/kg IV for analgesia; 1–2 mg/kg IV for procedural dissociative sedation | Maintains airway reflexes and blood pressure; emergence reactions; give only with monitoring and trained staff |
| Entonox (50% nitrous oxide in oxygen) | Self-administered by inhalation | Short dressing changes in cooperative patients; avoid with pneumothorax |
| NSAIDs | Standard doses | Avoid during resuscitation (renal hypoperfusion, bleeding); may be used later in stable patients |

Doses are typical starting points; follow your hospital and burns unit protocols, and adjust for age, weight, renal function and response. Anxiolysis, explanation, distraction (especially with children and their mothers present), and a calm environment reduce the drug requirement. Later in the admission, neuropathic pain and itch are common and need specific treatment.`
        },
        {
          title: `First wound care`,
          content: `After assessment, the burn is cleaned gently with water or saline, loose debris removed, and remedies washed off. Large tense blisters or those over joints are usually deroofed or aspirated in specialist practice, because the blister fluid is pro-inflammatory and hides the wound bed; small intact blisters may be left. Practices vary, so follow the receiving unit's preference if transfer is planned, and do not apply creams to a patient about to be transferred, because they obscure depth for the receiving team (cling film is preferred for transfer).

For definitive dressings in patients staying in your unit, options include:

- **Silver sulfadiazine 1% cream**, the traditional topical antimicrobial for deep burns, applied daily; it can form a pseudo-eschar that confuses depth assessment, may cause transient leucopenia, and should be avoided in pregnancy near term, in neonates, and in patients with sulfonamide allergy or G6PD deficiency.
- **Silver-impregnated and other modern dressings**, which can be left for several days and reduce painful dressing changes.
- **Paraffin gauze with absorbent gauze** for superficial burns, changed every 2–3 days.
- **Honey** of medical grade has evidence for superficial burns and is used in some Nigerian units; unprocessed honey is not sterile.
- **Facial burns** are usually managed open with a bland ointment such as liquid paraffin or petroleum jelly, and regular cleaning.

Systemic antibiotics are **not** given prophylactically. They do not prevent burn wound infection, they select resistant organisms, and they may cause harm. Antibiotics are reserved for documented infection: cellulitis spreading from the wound, systemic sepsis, or specific indications such as toxic shock syndrome in children. Swabs taken on admission provide a baseline.`
        },
        {
          title: `Other early measures checklist`,
          content: `- **Tetanus:** a burn is a tetanus-prone wound. Give tetanus toxoid if the patient is not fully immunised or the last booster was more than 10 years ago, and tetanus immunoglobulin for heavily contaminated wounds in those with incomplete or unknown immunisation, according to national schedules.
- **Nasogastric tube:** insert in major burns (often above about 20% TBSA in adults and smaller in children), intubated patients and those with ileus or vomiting. Ileus is common in the first day.
- **Early enteral nutrition:** begin feeding through the nasogastric tube, or orally if the patient can eat, within the first 24 hours (ideally within 6–12 hours). Early feeding preserves gut integrity, reduces stress ulceration and blunts hypermetabolism. Calorie and protein requirements are high and are calculated by the dietitian; protein around 1.5–2 g/kg/day is commonly targeted in adults.
- **Stress ulcer prophylaxis:** a proton pump inhibitor or H2 antagonist is commonly given in major burns, especially when enteral feeding is delayed.
- **Urinary catheter:** in all burns needing IV resuscitation and in perineal burns.
- **Venous thromboembolism prophylaxis:** low molecular weight heparin once bleeding risk is acceptable, as major burns are hypercoagulable and patients are immobile.
- **Temperature:** keep the patient warm with blankets, warm room and warmed fluids; aim for normothermia.
- **Elevation and positioning:** elevate burned limbs and the head of the bed; position joints to counter future contractures (necks extended, shoulders abducted, elbows and knees extended), with early physiotherapy.
- **Eyes:** fluorescein staining, lubricants, and ophthalmology review for any corneal injury.
- **Documentation and photographs:** date- and time-stamped notes, Lund and Browder chart, fluid chart, and consented clinical photographs.
- **Psychological care:** explain to the patient and family, screen for self-harm in suspicious circumstances, and involve social workers early.`
        }
      ]
    },
    {
      title: `Electrical and Chemical Burns`,
      content: `Electrical and chemical injuries behave differently from thermal burns and are easy to underestimate because the visible skin injury may be small.

**Electrical injury.** Damage depends on voltage, current, resistance of the tissue and duration of contact. Low-voltage injuries (below 1,000 V, including domestic supply) usually cause small, deep contact burns at entry and exit points, and the main risk is a cardiac arrhythmia at the time of injury. High-voltage injuries (1,000 V or more, such as power lines and transformers) cause massive deep tissue destruction along the current path, particularly in muscle around bone, while the skin may look deceptively limited. Lightning causes a brief, enormous current that often produces respiratory and cardiac arrest, transient paralysis (keraunoparalysis), tympanic membrane rupture and the characteristic fern-like Lichtenberg figures, but relatively little deep tissue burn. Arc and flash burns caused by the heat of an arc without current passing through the body behave like thermal flash burns.`,
      subsections: [
        {
          title: `Early management of electrical injury`,
          content: `- Ensure the power source is switched off before approaching; high-voltage current can arc to rescuers several metres away.
- Primary survey with full spinal precautions, because tetanic muscle contraction and falls cause fractures and spinal injury.
- **12-lead ECG** in every electrical injury. Patients with low-voltage injury, no loss of consciousness and a normal ECG can usually be discharged after assessment. Those with high-voltage injury, loss of consciousness, abnormal ECG or documented arrhythmia need cardiac monitoring, commonly for 24 hours.
- Measure creatine kinase and look at the urine. Dark red or brown urine that tests positive for blood on a dipstick without red cells on microscopy indicates myoglobin.
- Burn size formulas underestimate fluid requirement because deep injury is invisible. Use the higher ATLS starting rate for high-voltage injury (4 mL/kg/%TBSA) and titrate to a higher urine output of 1–1.5 mL/kg/h until pigment clears.
- Some units add sodium bicarbonate to alkalinise the urine and mannitol after adequate filling for persistent pigmenturia; the evidence is limited and these are senior decisions.
- Monitor compartments closely; fasciotomy, rather than escharotomy alone, is often needed in high-voltage limb injuries, and early surgical exploration and debridement is the rule.
- Look for associated injuries: cataracts and hearing loss may appear later and should be documented as baseline findings.`
        },
        {
          title: `Chemical burns`,
          content: `Chemicals continue to injure tissue until they are removed or neutralised. **Alkalis** (cement, lime, oven cleaners, caustic soda) cause liquefactive necrosis and penetrate deeply, so they are usually more severe than acids. **Acids** (battery acid, sulfuric acid used in assaults) cause coagulative necrosis, which limits penetration somewhat. Some chemicals cause systemic toxicity.

Management principles:

1. Protect yourself with gloves, apron and eye protection.
2. Remove contaminated clothing, and brush off dry powders (such as dry lime) before irrigation.
3. Irrigate with copious running water for a long time: at least 30–60 minutes for acids and often longer for alkalis, guided by testing the wound or eye with litmus or pH paper until it is close to neutral. Do not attempt to neutralise with an opposite chemical, because the reaction generates heat.
4. Irrigate eyes immediately and continuously with saline or water, holding the lids open, and refer to ophthalmology urgently; alkali eye injury is a sight-threatening emergency.
5. Then assess and manage as a thermal burn; chemical burns are often deeper than they first appear.

Specific agents: **hydrofluoric acid** penetrates deeply and binds calcium, causing severe pain out of proportion to the visible burn and potentially fatal hypocalcaemia and arrhythmia; after irrigation, apply 2.5% calcium gluconate gel, monitor calcium and the ECG, and seek specialist advice about injected calcium. **Phenol** is poorly water-soluble and is removed with polyethylene glycol where available. **Bitumen and tar** should be cooled with water, not peeled off; they are later dissolved with paraffin or vegetable oils. Contact a poisons information service for unfamiliar agents, and remember that petrol immersion can cause systemic toxicity and chemical pneumonitis.`
        }
      ]
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `Children are not small adults in burn care. They have a larger surface area relative to weight, thinner skin, smaller physiological reserve and limited glycogen stores. They lose heat quickly and become hypoglycaemic, and their proportions require the Lund and Browder chart. Fluid resuscitation starts at a lower TBSA threshold (10%), uses a weight measured or estimated by length, includes glucose-containing maintenance, and targets a higher urine output (1–1.5 mL/kg/h under 14 years, or 30 kg or less when the age is unknown). Their airway is narrow, so a small amount of oedema causes a large proportional reduction in diameter, and early senior airway involvement is essential. Children with even small burns can develop **toxic shock syndrome**, typically 2–4 days after a scald, with fever, rash, diarrhoea, irritability and shock out of proportion to the burn; this needs urgent fluid resuscitation, antibiotics and senior input.`,
      subsections: [
        {
          title: `Non-accidental injury`,
          content: `A proportion of childhood burns are caused by abuse or neglect, and the house officer is often the first to notice. Warning features include:

- delay in seeking treatment without good explanation
- a history that is vague, changes between tellings, or is inconsistent with the injury or the child's developmental stage
- immersion patterns: symmetrical "glove and stocking" scalds of hands or feet with sharp upper margins, or burns of the buttocks and perineum sparing the flexural creases (from forced sitting in hot water)
- absence of splash marks in a supposed accident
- contact burns with a recognisable shape (iron, round cigarette burns of roughly 5–10 mm, heated metal)
- other injuries of different ages, or previous presentations
- an unrelated adult bringing the child, or a carer who is hostile or indifferent

Neglect, through lack of supervision, is far more common than deliberate injury, but both require action. Document carefully, photograph with consent, admit the child for safety if there is concern, and follow the hospital child protection process through the paediatric team and social work. Do not confront the family accusingly; your role is to raise and record the concern.`
        },
        {
          title: `Older adults`,
          content: `Older patients have thin skin, so burns are deeper for the same exposure; they have reduced cardiac and renal reserve, so both under- and over-resuscitation are poorly tolerated; and comorbidities, medications (beta-blockers mask tachycardia, diuretics and anticoagulants complicate management) and frailty worsen outcomes. Burns often result from falls, collapse, dementia, epilepsy or stroke, and the cause of the event must be investigated. Mortality rises steeply with age for the same burn size. Consider resuscitation at a lower TBSA, use closer and sometimes invasive monitoring, and involve seniors early. In very large burns in frail patients, frank discussion of prognosis and goals of care with the family may be appropriate, led by senior clinicians, but age alone should never lead to withholding standard resuscitation without that discussion.`
        },
        {
          title: `Pregnancy`,
          content: `Burns in pregnancy involve two patients, and the best treatment for the fetus is optimal resuscitation of the mother. Physiological changes of pregnancy include a 40–50% increase in plasma volume, a relative anaemia, reduced functional residual capacity and higher oxygen demand, and aortocaval compression in the supine position after about 20 weeks.

- Involve the obstetric team immediately.
- Give high-flow oxygen; the fetus is extremely sensitive to maternal hypoxia and carbon monoxide, because fetal haemoglobin binds CO even more avidly and fetal COHb clears more slowly, so oxygen therapy is continued for longer than in a non-pregnant patient.
- Nurse in the left lateral tilt (or with manual displacement of the uterus) after about 20 weeks.
- Fluid requirements are often higher; titrate to the same urine output targets.
- Monitor the fetal heart rate and uterine activity in viable pregnancies.
- Avoid silver sulfadiazine near term because of the theoretical risk of kernicterus in the newborn.
- Give tetanus prophylaxis as usual; tetanus toxoid is safe in pregnancy.

Maternal and fetal mortality rise sharply with burn size, and in very large burns in the third trimester early delivery may be considered by the obstetric team. These are senior multidisciplinary decisions.`
        }
      ]
    },
    {
      title: `Referral, Transfer, Prognosis and Resource-limited Practice`,
      content: `Many burns are best managed in a specialist burns unit. The ABA referral criteria, widely used internationally and adapted by national guidelines, include:

- partial-thickness burns greater than 10% TBSA
- burns of the face, hands, feet, genitalia, perineum or major joints
- full-thickness burns in any age group
- electrical burns, including lightning
- chemical burns
- inhalation injury
- burns in patients with pre-existing disorders that could complicate management or recovery
- burns with concomitant trauma in which the burn poses the greatest risk (otherwise stabilise in a trauma centre first)
- burns in children in hospitals without qualified staff or equipment for children
- burns in patients who will need special social, emotional or rehabilitative support, including suspected non-accidental injury

In Nigeria, transfer between hospitals is often by private vehicle or poorly equipped ambulance over long distances. A patient should never be transferred until the airway is safe for the journey, venous access and calculated fluid are running, analgesia is given, and the burn is covered. Phone the receiving unit, agree the plan, and send written documentation.`,
      subsections: [
        {
          title: `Transfer checklist`,
          content: `| Item | Detail |
|---|---|
| Airway | Assessed by senior; intubated if any doubt and journey is long; uncut tube secured |
| Breathing | Oxygen for the journey; chest escharotomy considered if restricted |
| Circulation | Two secure cannulae; fluid running at calculated rate; enough fluid for the journey |
| Monitoring | Catheter with urine bag; observations recorded during transfer |
| Analgesia | IV opioid given and supply for journey |
| Wound | Covered with cling film or clean sheet; no creams |
| Warmth | Blankets, covered head in children |
| Gastric | Nasogastric tube in major burns, especially if intubated or vomiting |
| Documents | Time of injury, mechanism, TBSA chart, fluids given, urine output, drugs, tetanus status, investigations |
| Escort | Clinician able to manage airway and fluids for major burns |`
        },
        {
          title: `Prognosis`,
          content: `The main determinants of death after burns are age, burn size and inhalation injury. The **Baux score** (age plus %TBSA) was proposed as a simple predictor, with a score near 100 historically associated with very high mortality; modern burns care has shifted survival substantially. The **revised Baux score** (age + %TBSA + 17 if inhalation injury is present), described by Osler and colleagues, gives better estimates and remains a useful planning tool. These scores describe populations and are derived largely from well-resourced centres; outcomes in resource-limited settings are often worse for the same score, because of delayed presentation, infection, limited intensive care, and shortage of blood and theatre time. A score is never a reason by itself to withhold resuscitation from an individual patient; decisions about comfort care are made by senior clinicians with the family.

Beyond survival, the outcomes that matter to patients are function, appearance, return to work or school, and psychological recovery. These depend heavily on early decisions: good resuscitation preserves the zone of stasis, early excision and grafting reduces scarring, and early splinting and physiotherapy prevent contracture.`
        },
        {
          title: `Working where resources are limited`,
          content: `Burns care in many Nigerian hospitals takes place with intermittent electricity, few intensive care beds, limited blood, unaffordable dressings and patients who pay out of pocket. Good care is still possible by focusing on the essentials:

- **Fluids:** Ringer's lactate or Hartmann's is cheap and available; if not, normal saline is acceptable. Oral rehydration solution can resuscitate smaller burns and supplement IV fluid in mass casualty events.
- **Monitoring:** a urinary catheter and a calibrated jug or urine bag read hourly by a trained nurse or relative, a written fluid chart, and a simple chart of pulse, respiratory rate, capillary refill and mental state are more important than any machine.
- **Burn size:** drawing on a Lund and Browder chart costs nothing and avoids the most common source of error.
- **Wound care:** simple, clean techniques, saline cleaning, paraffin gauze, silver sulfadiazine or medical honey; avoid unnecessary daily dressings of superficial burns, which add pain and cost.
- **Analgesia:** IV morphine and paracetamol are on the essential medicines list; ketamine is an excellent, safe agent in trained hands for dressing changes.
- **Nutrition:** high-protein local foods by mouth or blended through a nasogastric tube are effective; early feeding costs little and saves lives.
- **Infection control:** hand hygiene, dedicated equipment, avoiding prophylactic antibiotics, and clean water for bathing.
- **Mass casualties:** after tanker explosions, triage is essential; patients with unsurvivable burns receive comfort care so that resources go to those likely to survive, using a senior-led, documented process.
- **Prevention:** education about safe fuel storage, supervision of children near cooking, raised cooking surfaces, and first aid with cool water saves more lives than any treatment.`
        }
      ]
    }
  ],

  keyPoints: [
    `A burn patient is a trauma patient: use ABCDE, give high-flow oxygen, and look for associated injuries before focusing on the burn.`,
    `Early hypotension is rarely due to the burn itself; burn shock develops over hours, so search for haemorrhage, spinal injury or another cause.`,
    `First aid is cool running water for 20 minutes, useful up to about three hours after injury; never ice, and cool the burn while warming the patient.`,
    `Inhalation injury is suggested by an enclosed-space fire, facial burns, soot, hoarseness and stridor; airway oedema worsens over 24 hours, so intubate early if the airway is threatened.`,
    `SpO2 is falsely normal in carbon monoxide poisoning; measure COHb and give 100% oxygen.`,
    `Only partial- and full-thickness burns count towards TBSA; use the Lund and Browder chart, especially in children, and never include erythema.`,
    `Formal IV resuscitation is needed above 15% TBSA in adults and 10% in children (ABA: 20% in adults); give Hartmann's or Ringer's lactate.`,
    `Unit protocol (ATLS 10th): 2 mL × kg × %TBSA in 24 hours for adult thermal burns, 3 mL for children under 14, 4 mL for high-voltage electrical injury, half in the first 8 hours from the time of injury; Parkland 4 mL is the historical formula, now replaced by ATLS 2 mL for adult thermal burns.`,
    `Children need maintenance fluid with glucose in addition to resuscitation fluid, and a urine output of 1–1.5 mL/kg/h.`,
    `Titrate fluids hourly to urine output (0.5–1 mL/kg/h in adults); avoid boluses for single low readings and avoid diuretics.`,
    `Fluid creep causes airway, abdominal, limb and orbital compartment syndromes; escalating requirements need senior review and consideration of albumin.`,
    `Circumferential full-thickness burns of limbs or chest may need escharotomy along mid-axial lines or a chest breastplate pattern; check limb perfusion hourly.`,
    `Give IV opioid analgesia titrated to effect, regular paracetamol and ketamine for procedures; avoid IM injections during resuscitation.`,
    `Do not give prophylactic systemic antibiotics; give tetanus prophylaxis, start enteral feeding within 24 hours, and keep the patient warm.`,
    `Electrical injuries need an ECG, CK and a higher urine output target if pigmenturia is present; chemical burns need prolonged irrigation before anything else.`
  ],

  examTips: [
    `In fluid calculation questions, always check when the burn happened: the first half of the 24-hour volume is due within 8 hours of injury, not of arrival, so late presenters need a higher hourly rate.`,
    `Remember that erythema is excluded from TBSA; examiners often include a sunburn-like area to see whether you add it.`,
    `Know the rule of nines (head 9, each arm 9, front and back of trunk 18 each, each leg 18, perineum 1) and that a child's head is 19% at birth.`,
    `For a child, the answer must include maintenance fluid with glucose and a target urine output of 1–1.5 mL/kg/h; a resuscitation formula alone is an incomplete answer.`,
    `In vivas, describe the management of a major burn in ABCDE order and say "high-flow oxygen" and "assess the airway for inhalation injury" in your first sentence.`,
    `If asked about the zones of a burn, name Jackson's three zones and explain that the zone of stasis can be saved or lost by first aid and resuscitation.`,
    `Suxamethonium is safe in the first 24 hours after a burn but contraindicated after about 48 hours because of hyperkalaemia; this is a favourite examination point.`,
    `When a question describes a pulseless burned limb, the answer is escharotomy (or fasciotomy for high-voltage electrical injury), not more fluid or elevation alone.`
  ],

  clinicalPearls: [
    `Ask "what time exactly did this happen?" before anything else in your calculation; the clock started then, not when the patient reached you.`,
    `A hoarse voice in a burned patient is a ticking clock; call the anaesthetist while the patient can still talk to you.`,
    `Cling film laid in strips, not wrapped round a limb, is the cheapest, most effective first dressing: it reduces pain, protects the wound and lets the receiving team see the burn.`,
    `When urine output is low, look at the catheter and the bladder before increasing fluid; a blocked or kinked catheter is a common cause of apparent oliguria.`,
    `A patient with a large burn who is confused is hypoxic, poisoned, hypoglycaemic, head-injured or hypovolaemic until proven otherwise; do not blame distress.`,
    `In dark skin, test capillary refill and sensation rather than relying on colour; depigmentation can make a superficial burn look deep.`,
    `If you are writing for a third increase in fluid rate in a few hours, stop and call a senior: think missed injury, inhalation injury, wrong burn size, or the start of fluid creep.`,
    `Glove-and-stocking scalds with sharp margins and no splash marks should make you think of forced immersion; document carefully and involve the paediatric team.`
  ],

  commonMistakes: [
    `Calculating fluid from the time of arrival instead of the time of injury, so a late presenter is under-resuscitated in the critical first hours.`,
    `Including simple erythema in the TBSA, which overestimates burn size and leads to excessive fluid and unnecessary referral.`,
    `Giving fluid boluses for every hour of low urine output, or chasing a high-normal output, which drives fluid creep and compartment syndromes.`,
    `Relying on pulse oximetry in a smoke-exposed patient and missing carbon monoxide poisoning.`,
    `Using 5% dextrose or other hypotonic fluids for resuscitation, causing hyponatraemia and oedema; or forgetting maintenance glucose in children.`,
    `Giving prophylactic systemic antibiotics to every burned patient, which does not prevent infection and breeds resistance.`,
    `Using ice or iced water to cool a burn, or cooling a large burn so long that the patient becomes hypothermic.`,
    `Giving intramuscular analgesia during the resuscitation phase, with poor effect followed by delayed absorption and respiratory depression.`,
    `Cutting the endotracheal tube to normal length in a patient with facial burns, so that swelling later displaces it.`,
    `Applying creams before transfer, making depth assessment impossible for the burns unit.`
  ],

  references: [
    `Herndon DN, editor. Total Burn Care. 5th ed. Edinburgh: Elsevier; 2018.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Australian and New Zealand Burn Association. Emergency Management of Severe Burns (EMSB) Course Manual. Albany Creek: ANZBA; current edition.`,
    `American Burn Association. Advanced Burn Life Support (ABLS) Provider Manual. Chicago: American Burn Association; current edition.`,
    `ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953–1021.`,
    `Pham TN, Cancio LC, Gibran NS. American Burn Association practice guidelines: burn shock resuscitation. J Burn Care Res. 2008;29(1):257–266.`,
    `Baxter CR, Shires T. Physiological response to crystalloid resuscitation of severe burns. Ann N Y Acad Sci. 1968;150(3):874–894.`,
    `Jackson DM. The diagnosis of the depth of burning. Br J Surg. 1953;40(164):588–596.`,
    `Lund CC, Browder NC. The estimation of areas of burns. Surg Gynecol Obstet. 1944;79:352–358.`,
    `Pruitt BA Jr. Protection from excessive resuscitation: "pushing the pendulum back". J Trauma. 2000;49(3):567–568.`,
    `Saffle JR. The phenomenon of "fluid creep" in acute burn resuscitation. J Burn Care Res. 2007;28(3):382–395.`,
    `Osler T, Glance LG, Hosmer DW. Simplified estimates of the probability of death after burn injuries: extending and updating the Baux score. J Trauma. 2010;68(3):690–697.`,
    `Hettiaratchy S, Dziewulski P. ABC of burns: pathophysiology and types of burns. BMJ. 2004;328(7453):1427–1429.`,
    `World Health Organization. Burns: fact sheet. Geneva: WHO; 2023.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 35-year-old man (weight 80 kg) sustained flame burns at 06:00 when a generator he was refuelling exploded. He arrives at 10:00 with 25% TBSA partial- and full-thickness burns and has received no fluid. Using the ATLS 10th edition rate for an adult thermal burn, what hourly rate of Hartmann's solution should run until 14:00?`,
      options: [
        `250 mL/h`,
        `333 mL/h`,
        `500 mL/h`,
        `125 mL/h`,
        `1,000 mL/h`
      ],
      correctAnswer: 2,
      explanation: `ATLS gives 2 × 80 × 25 = 4,000 mL in 24 hours, half (2,000 mL) due within 8 hours of injury, that is by 14:00. Four hours have already passed with no fluid, so 2,000 mL must be given over the remaining 4 hours, which is 500 mL/h. 250 mL/h wrongly spreads it over 8 hours from arrival. 125 mL/h is the second-period rate. 333 mL/h spreads the first half over 6 hours, and 1,000 mL/h is the historical Parkland 4 mL figure, now replaced for adult thermal burns.`
    },
    {
      id: 'q2',
      question: `A 28-year-old woman was rescued from a burning room in which she had been trapped for about ten minutes. She has facial burns, singed eyebrows and soot in her nostrils, and her voice has become increasingly hoarse over the last 30 minutes. Saturation is 98% on oxygen. What is the most appropriate next step?`,
      options: [
        `Call the most experienced airway operator now for early intubation with an uncut endotracheal tube`,
        `Observe on high-flow oxygen and reassess the airway in four hours`,
        `Give nebulised adrenaline and discharge to the ward if the voice improves`,
        `Arrange fibreoptic bronchoscopy the next morning to confirm inhalation injury`,
        `Start intravenous dexamethasone and continue observation`
      ],
      correctAnswer: 0,
      explanation: `Progressive hoarseness after an enclosed-space fire with facial burns indicates supraglottic oedema, which worsens over hours and with fluid resuscitation. Early intubation by an experienced operator, using an uncut tube, is safest. Observation for four hours risks an impossible airway later. Nebulised adrenaline and steroids do not reliably reverse burn oedema and only delay definitive care. Bronchoscopy confirms lower airway injury but must never delay securing a threatened upper airway, and normal saturation does not exclude danger.`
    },
    {
      id: 'q3',
      question: `A 40-year-old man is brought from a house fire. He is confused and has a headache. SpO2 on the pulse oximeter is 99% on room air and he has 10% TBSA burns. What is the most important immediate investigation and management?`,
      options: [
        `Reassure him that saturation is normal and give oral analgesia`,
        `Arrange an urgent CT scan of the brain before any other treatment`,
        `Measure lactate only and give a fluid bolus`,
        `Give 100% oxygen by non-rebreathing mask and measure carboxyhaemoglobin by co-oximetry`,
        `Start intravenous naloxone for suspected opioid ingestion`
      ],
      correctAnswer: 3,
      explanation: `Confusion and headache after smoke exposure suggest carbon monoxide poisoning. Pulse oximeters read carboxyhaemoglobin as oxyhaemoglobin, so SpO2 is falsely normal. The priority is 100% oxygen, which shortens COHb half-life to about an hour, with co-oximetry to measure the level. Reassurance based on SpO2 is dangerous. CT may be needed later if confusion persists but should not precede oxygen. Lactate is useful for cyanide but is not the key test, and naloxone has no basis here.`
    },
    {
      id: 'q4',
      question: `An adult man has burns to the whole of the front of his trunk, the whole of his right arm, and the front of his left leg. There is also a large area of red, dry, painful skin without blisters over his back. Using the rule of nines, what is the TBSA to use for fluid calculation?`,
      options: [
        `27%`,
        `36%`,
        `54%`,
        `45%`,
        `18%`
      ],
      correctAnswer: 1,
      explanation: `Anterior trunk is 18%, the whole right arm 9%, and the front of the left leg half of 18%, which is 9%, totalling 36%. The red, dry, painful area without blisters is an epidermal (erythema) burn and is excluded from TBSA. 54% wrongly adds the back as posterior trunk. 45% adds the whole left leg. 27% omits the leg, and 18% counts only the trunk. Including erythema is a common cause of overestimation and over-resuscitation.`
    },
    {
      id: 'q5',
      question: `A 20 kg 4-year-old girl has 20% TBSA scalds from a pot of boiling water, sustained 1 hour ago. Which of the following is the most appropriate fluid plan for her first 8 hours, using the ATLS 10th edition child rate?`,
      options: [
        `Hartmann's 86 mL/h only, with a urine output target of 0.5 mL/kg/h`,
        `5% dextrose 146 mL/h, with a urine output target of 1–1.5 mL/kg/h`,
        `0.9% saline 200 mL/h, with no maintenance fluid`,
        `Oral water only, with encouragement to drink`,
        `Hartmann's resuscitation fluid plus glucose-containing maintenance at 60 mL/h, with a urine output target of 1–1.5 mL/kg/h`
      ],
      correctAnswer: 4,
      explanation: `The ATLS child rate gives 3 × 20 × 20 = 1,200 mL, with 600 mL in the first 8 hours from injury, so about 86 mL/h over the remaining 7 hours, plus maintenance by the 4-2-1 rule (40 + 20 = 60 mL/h) with glucose, targeting 1–1.5 mL/kg/h. Resuscitation fluid alone omits maintenance and uses the adult urine target. Dextrose 5% is hypotonic and must not be used for resuscitation. Saline without maintenance risks hypoglycaemia, and plain water causes hyponatraemia in children.`
    },
    {
      id: 'q6',
      question: `A 70 kg woman with 40% TBSA burns is 6 hours into resuscitation. Her urine output for the last two hours has been 15 mL and 20 mL. She is warm, alert, and the catheter is draining freely. What is the most appropriate adjustment?`,
      options: [
        `Give furosemide 40 mg IV to stimulate urine output`,
        `Increase the crystalloid infusion rate by about one third and reassess hourly`,
        `Give a 2 L bolus of Hartmann's over 30 minutes`,
        `Continue the same rate because the formula volume is correct`,
        `Change the fluid to 5% dextrose`
      ],
      correctAnswer: 1,
      explanation: `Her target is 0.5 mL/kg/h, about 35 mL/h. Two consecutive hours below target in a patient without signs of profound shock call for a stepwise increase of about a third in the infusion rate, with hourly reassessment, after checking the catheter. Diuretics produce urine at the expense of circulating volume and make urine output meaningless. A large bolus drives fluid creep without being indicated. Continuing the formula rate ignores the response, and dextrose is not a resuscitation fluid.`
    },
    {
      id: 'q7',
      question: `A 45-year-old man with 50% TBSA flame burns, including circumferential full-thickness burns of the chest and abdomen, is intubated. Over several hours his peak airway pressures have risen and his PaCO2 is climbing despite increased ventilator settings. What is the most appropriate intervention?`,
      options: [
        `Increase the fluid infusion rate`,
        `Change to a larger endotracheal tube`,
        `Insert bilateral chest drains`,
        `Perform chest escharotomy along the anterior axillary lines joined across the costal margin`,
        `Give intravenous salbutamol for bronchospasm`
      ],
      correctAnswer: 3,
      explanation: `Circumferential full-thickness trunk burns form a rigid eschar that restricts chest expansion as oedema develops, causing rising airway pressures and hypercapnia. Chest escharotomy, with bilateral anterior axillary incisions joined along the costal margin, releases the chest wall. Increasing fluid worsens oedema. A larger tube does not address chest wall compliance. Chest drains are for pneumothorax or haemothorax, which should be considered but are not suggested here, and bronchospasm would not explain progressive restriction.`
    },
    {
      id: 'q8',
      question: `A burn on a man's forearm is pink and moist with blisters. It blanches on pressure with brisk capillary refill and is exquisitely painful to a light touch with a cotton bud. What is the most likely depth and expected course?`,
      options: [
        `Superficial dermal (superficial partial thickness), expected to heal within about two weeks with minimal scarring`,
        `Epidermal, expected to heal within a week and excluded from TBSA`,
        `Deep dermal, likely to need excision and grafting`,
        `Full thickness, which will heal only from the wound edges`,
        `Mid dermal, expected to take more than six weeks to heal`
      ],
      correctAnswer: 0,
      explanation: `A pink, moist, blistered burn with brisk blanching and marked pain is superficial dermal; surviving appendages allow healing in about 10–14 days with minimal scarring. Epidermal burns are red and dry without blisters. Deep dermal burns show fixed staining, sluggish or absent refill and reduced sensation. Full-thickness burns are white or leathery, insensate and do not blanch. Mid-dermal burns have darker colour and slower refill, and healing in more than six weeks is not their expected course.`
    },
    {
      id: 'q9',
      question: `A 30-year-old man with 35% TBSA burns is anaesthetised 4 days after injury for excision and grafting. The anaesthetic plan should avoid which drug because of a specific risk in burned patients?`,
      options: [
        `Propofol, because of anaphylaxis`,
        `Fentanyl, because of chest wall rigidity`,
        `Ketamine, because of hypotension`,
        `Rocuronium, because of malignant hyperthermia`,
        `Suxamethonium, because of life-threatening hyperkalaemia`
      ],
      correctAnswer: 4,
      explanation: `After about 48 hours, burns cause upregulation of extrajunctional acetylcholine receptors, and suxamethonium can produce a massive potassium release with cardiac arrest; the risk persists for many months. It is safe in the first 24 hours. Ketamine generally maintains blood pressure and is useful in burns. Rocuronium does not trigger malignant hyperthermia, although resistance to non-depolarising agents occurs. Propofol anaphylaxis and fentanyl rigidity are not specific burn contraindications.`
    },
    {
      id: 'q10',
      question: `A 60 kg woman with 30% TBSA burns arrives 30 minutes after injury. Her blood pressure is 75/40 mmHg, heart rate 140 beats per minute, and she was thrown from a tricycle after a fuel can ignited. What is the most likely explanation for her hypotension?`,
      options: [
        `Burn shock from capillary leak`,
        `Carbon monoxide poisoning`,
        `Haemorrhage from an associated injury`,
        `Pain-induced vasovagal syncope`,
        `Hypoglycaemia`
      ],
      correctAnswer: 2,
      explanation: `Burn shock develops over hours as plasma leaks; profound hypotension within 30 minutes of a burn is unlikely to be due to the burn itself. With a mechanism involving a fall from a moving vehicle, haemorrhage from chest, abdominal, pelvic or long bone injury is most likely and must be sought and treated. Carbon monoxide causes neurological effects before hypotension. Vasovagal syncope causes bradycardia, not tachycardia, and hypoglycaemia does not explain this haemodynamic picture.`
    },
    {
      id: 'q11',
      question: `A 25-year-old electrician touched an 11,000 V line. He has small full-thickness wounds on his right hand and left foot, totalling 3% TBSA. His urine is dark brown and dipstick positive for blood. What is the most appropriate fluid target?`,
      options: [
        `IV crystalloid titrated to a urine output of about 1–1.5 mL/kg/h until the urine clears`,
        `Oral fluids only, because the TBSA is under 10%`,
        `The adult thermal rate (2 mL/kg/%TBSA) for 3% TBSA with a target of 0.5 mL/kg/h`,
        `Fluid restriction to avoid compartment syndrome`,
        `Furosemide before any fluid to flush the kidneys`
      ],
      correctAnswer: 0,
      explanation: `High-voltage injury causes deep muscle destruction that the skin surface does not reflect, and dark urine positive for blood indicates myoglobinuria. IV crystalloid (ATLS starts high-voltage injury at 4 mL/kg/%TBSA) titrated to a higher urine output, about 1–1.5 mL/kg/h, until pigment clears protects the kidneys. Oral fluids and a formula based on 3% TBSA underestimate the need. Fluid restriction risks pigment nephropathy. Diuretics before adequate filling worsen hypovolaemia; mannitol is only considered by seniors after volume is restored.`
    },
    {
      id: 'q12',
      question: `A cement worker presents with painful burns on both shins from wet cement that soaked through his trousers several hours ago. What is the most appropriate first step after protecting yourself?`,
      options: [
        `Apply silver sulfadiazine cream and dress the wounds`,
        `Neutralise the burns with dilute vinegar`,
        `Assess depth and calculate fluids before any irrigation`,
        `Cover with cling film and arrange outpatient review`,
        `Remove contaminated clothing and irrigate copiously with water, checking the skin pH until it is near neutral`
      ],
      correctAnswer: 4,
      explanation: `Wet cement is strongly alkaline and continues to cause liquefactive necrosis until removed. The first priority is removing contaminated clothing and prolonged irrigation with water, guided by pH testing. Neutralising with acid generates heat and is contraindicated. Creams and cling film trap the chemical against the skin. Depth assessment and fluid calculation come after decontamination, because the burn will keep deepening while the chemical remains.`
    },
    {
      id: 'q13',
      question: `An 18-month-old boy is brought with scalds of both feet and ankles. Each burn has a sharp, straight upper border at the same level, with no splash marks. The mother says he pulled a cup of tea onto himself. What is the most appropriate action?`,
      options: [
        `Treat the burns and discharge, as scalds are common at this age`,
        `Document the findings, admit the child, and refer through the hospital child protection process with the paediatric team`,
        `Confront the mother and call the police from the emergency department`,
        `Refuse treatment until the father attends`,
        `Treat as an outpatient and review in one week`
      ],
      correctAnswer: 1,
      explanation: `Symmetrical stocking-distribution scalds with sharp margins and no splash marks suggest forced immersion and are inconsistent with a cup of tea pulled from above, which produces a splash pattern on the face, chest and arms. The correct response is careful documentation, admission for safety and treatment, and referral through the child protection process. Discharging ignores a safeguarding concern. Confrontation is not the clinician's role, and treatment must never be withheld.`
    },
    {
      id: 'q14',
      question: `A 35-year-old woman with 55% TBSA burns has received 18 L of crystalloid in the first 18 hours (her weight is 60 kg). Her abdomen is tense, urine output has fallen, and peak airway pressures are rising. Bladder pressure is 28 mmHg. What is the most likely diagnosis?`,
      options: [
        `Under-resuscitation with prerenal failure`,
        `Tension pneumothorax`,
        `Paralytic ileus alone`,
        `Abdominal compartment syndrome from over-resuscitation`,
        `Acute tubular necrosis from myoglobin`
      ],
      correctAnswer: 3,
      explanation: `In 18 hours she has received more than twice the whole 24-hour ATLS estimate of 6.6 L (2 × 60 × 55), more even than the historical Parkland figure of 13.2 L, and 300 mL/kg exceeds the Ivy index. A tense abdomen, falling urine output, rising airway pressures and sustained bladder pressure above 20 mmHg with organ dysfunction define abdominal compartment syndrome, a consequence of fluid creep. Under-resuscitation would not give these pressures. Tension pneumothorax causes unilateral signs and haemodynamic collapse without abdominal hypertension. Ileus does not explain oliguria, and myoglobinuria does not raise bladder pressure.`
    },
    {
      id: 'q15',
      question: `A woman scalded her arm with boiling water five minutes ago in the hospital kitchen. What is the best first aid?`,
      options: [
        `Apply ice packs for 10 minutes to stop the burning`,
        `Apply toothpaste or raw egg to soothe the burn`,
        `Hold the burn under cool running tap water for 20 minutes, remove jewellery, and keep her warm`,
        `Cover immediately with a dry dressing and avoid water to prevent infection`,
        `Burst all blisters and apply honey`
      ],
      correctAnswer: 2,
      explanation: `Cool running water for 20 minutes reduces pain and limits progression of the zone of stasis; it remains useful up to about three hours after injury. Jewellery should be removed before swelling, and the patient kept warm. Ice causes vasoconstriction, further injury and hypothermia. Household remedies obscure depth and introduce infection. Covering without cooling loses the main benefit of first aid, and deroofing blisters is a later decision rather than first aid.`
    },
    {
      id: 'q16',
      question: `A 4-year-old with an 8% TBSA scald two days ago is brought back with fever of 39.5 °C, a widespread red rash, diarrhoea, irritability and a heart rate of 170 beats per minute. The burn looks clean. What is the most likely diagnosis?`,
      options: [
        `Viral gastroenteritis unrelated to the burn`,
        `Burn wound conversion to full thickness`,
        `Allergy to silver sulfadiazine`,
        `Measles`,
        `Toxic shock syndrome`
      ],
      correctAnswer: 4,
      explanation: `Toxic shock syndrome typically follows small scalds in young children 2–4 days after injury, with fever, rash, diarrhoea, irritability and shock out of proportion to the burn, which often looks unremarkable. It needs urgent fluids, antistaphylococcal and antitoxin antibiotics, and senior care. Gastroenteritis does not explain the rash and shock together. Wound conversion and silver sulfadiazine allergy cause local changes, and measles has a prodrome with coryza and conjunctivitis.`
    },
    {
      id: 'q17',
      question: `A 50-year-old man has circumferential full-thickness burns of his right forearm. Six hours into resuscitation, his fingers are cool and the Doppler signal in the palmar arch has become faint. What is the most appropriate management?`,
      options: [
        `Escharotomy along the mid-medial and mid-lateral lines of the forearm, with analgesia`,
        `Increase IV fluid and observe for another six hours`,
        `Lower the arm below heart level to increase arterial flow`,
        `Apply a tighter compression bandage to reduce swelling`,
        `Arrange an angiogram before any intervention`
      ],
      correctAnswer: 0,
      explanation: `Progressive loss of distal perfusion under a circumferential full-thickness eschar indicates constriction from oedema beneath an inelastic eschar. Escharotomy along mid-axial lines, through eschar into fat, with analgesia, releases it. More fluid increases oedema. Lowering the limb increases swelling. Compression worsens the constriction. Angiography wastes time when the cause is clinically evident; if perfusion does not improve after adequate escharotomy, fasciotomy should be considered.`
    },
    {
      id: 'q18',
      question: `A 65 kg man has 20% TBSA burns. On the second day his family asks why he is not receiving antibiotics. The wounds are clean, he is afebrile and his white count is mildly raised. What is the best explanation?`,
      options: [
        `Antibiotics are reserved for burns over 50% TBSA`,
        `Antibiotics will be started on day 5 routinely`,
        `Prophylactic systemic antibiotics do not prevent burn wound infection and encourage resistant organisms; they are given when infection is diagnosed`,
        `Antibiotics are contraindicated in all burn patients`,
        `Antibiotics are only needed if he has an inhalation injury`
      ],
      correctAnswer: 2,
      explanation: `Evidence does not support prophylactic systemic antibiotics in burns: they do not reduce wound infection and they select resistant organisms. A mild leucocytosis is expected in the inflammatory response. Antibiotics are given for diagnosed infection such as spreading cellulitis or sepsis, or specific situations like toxic shock. There is no TBSA threshold for prophylaxis, no routine fifth-day start, and they are not contraindicated. Inhalation injury alone is not an indication for antibiotics.`
    },
    {
      id: 'q19',
      question: `During a dressing change, a 30-year-old man with 15% TBSA burns is in severe pain despite oral paracetamol. He has IV access, monitoring is available, and an experienced doctor is present. Which is the most appropriate analgesic strategy for the procedure?`,
      options: [
        `Intramuscular pethidine 30 minutes before the dressing`,
        `Intravenous ketamine with monitoring, alongside titrated IV opioid as needed`,
        `Oral ibuprofen 400 mg immediately before the dressing`,
        `No additional analgesia, because burns become less painful after 24 hours`,
        `Topical lidocaine applied to the whole wound`
      ],
      correctAnswer: 1,
      explanation: `Burn dressings cause severe procedural pain. IV ketamine, in sub-dissociative or dissociative doses with monitoring and trained staff, gives excellent analgesia while preserving airway reflexes and blood pressure, and combines well with titrated IV opioid. Intramuscular injections are absorbed unpredictably. Oral ibuprofen is inadequate and NSAIDs are avoided early. Burns remain very painful, especially superficial ones, and topical lidocaine over large raw areas risks systemic toxicity.`
    },
    {
      id: 'q20',
      question: `A 7-month-old infant has scalds of the face, scalp and front of the chest. Which method is most accurate for estimating TBSA in this child?`,
      options: [
        `The adult rule of nines`,
        `Counting the number of dressings used`,
        `Estimating by eye from the doorway`,
        `The Lund and Browder chart with age-adjusted proportions`,
        `Measuring the burn with a tape and comparing with body weight`
      ],
      correctAnswer: 3,
      explanation: `An infant's head is about 18–19% of TBSA and the legs proportionally smaller than in adults, so the adult rule of nines underestimates head and face burns. The Lund and Browder chart adjusts for age and is the most accurate clinical method. Estimating by eye is a recognised source of large errors. Dressing counts and tape measurements against body weight are not validated methods. The palm method may supplement the chart for scattered small burns.`
    },
    {
      id: 'q21',
      question: `A 40-year-old woman is resuscitated for 45% TBSA burns. At 10 hours her urine output has been 120–150 mL/h for three hours on a rate of 900 mL/h. She is otherwise stable. What is the most appropriate action?`,
      options: [
        `Continue at the same rate because high urine output is safe`,
        `Stop all IV fluids immediately`,
        `Give furosemide to prevent oedema`,
        `Reduce the infusion rate by about a third and continue hourly monitoring`,
        `Switch to 5% albumin at the same rate`
      ],
      correctAnswer: 3,
      explanation: `Her urine output is well above the target of about 0.5 mL/kg/h, signalling more fluid than needed. The rate should be reduced stepwise, about a third, with hourly monitoring. Continuing a high rate drives fluid creep and compartment syndromes. Stopping fluid abruptly in the leak phase risks shock. Diuretics are not used to manage oedema during resuscitation. Albumin is considered for escalating requirements, not when the patient already has excess output.`
    },
    {
      id: 'q22',
      question: `A 42-year-old man from an enclosed-space fire in a furniture store is comatose and hypotensive despite intubation with 100% oxygen and adequate fluid. His lactate is 12 mmol/L and COHb is 18%. Which treatment should be considered?`,
      options: [
        `Hyperbaric oxygen before stabilisation`,
        `Intravenous hydroxocobalamin`,
        `Intravenous sodium bicarbonate alone`,
        `Intravenous naloxone`,
        `Intravenous methylene blue`
      ],
      correctAnswer: 1,
      explanation: `Burning foam and furnishings release hydrogen cyanide. Coma, hypotension and a severe lactic acidosis out of proportion to the moderate COHb, despite oxygen and fluid, suggest cyanide poisoning. Hydroxocobalamin 5 g IV over 15 minutes in adults binds cyanide. Hyperbaric oxygen is controversial and must not delay resuscitation. Bicarbonate treats the number, not the cause. Naloxone has no role, and methylene blue treats methaemoglobinaemia, not cyanide.`
    },
    {
      id: 'q23',
      question: `A woman at 32 weeks of gestation has 25% TBSA flame burns. Which element of her early management is specific to pregnancy?`,
      options: [
        `Withholding tetanus toxoid until after delivery`,
        `Using a lower fluid coefficient because plasma volume is already increased`,
        `Nursing her flat on her back to monitor the fetus`,
        `Applying silver sulfadiazine liberally to all burns`,
        `Left lateral tilt, prolonged high-flow oxygen, early obstetric involvement and fetal monitoring`
      ],
      correctAnswer: 4,
      explanation: `In late pregnancy, aortocaval compression reduces venous return in the supine position, so left lateral tilt is required. Fetal haemoglobin binds carbon monoxide avidly, so oxygen is continued longer. Early obstetric involvement and fetal monitoring are essential. Tetanus toxoid is safe in pregnancy. Fluid requirements are usually higher, not lower. Lying flat worsens caval compression, and silver sulfadiazine is avoided near term because of the risk of neonatal kernicterus.`
    },
    {
      id: 'q24',
      question: `A 75-year-old man with 30% TBSA burns and no inhalation injury is admitted. His family asks about his chances. Using the revised Baux score, what is his score?`,
      options: [
        `105`,
        `122`,
        `75`,
        `88`,
        `30`
      ],
      correctAnswer: 0,
      explanation: `The revised Baux score is age plus %TBSA, plus 17 if inhalation injury is present: 75 + 30 = 105. Adding 17 would give 122, which is wrong because there is no inhalation injury. 75 and 30 use only one component. A score of this level predicts high mortality in population studies, but scores describe groups, not individuals; prognosis discussions with the family should be led by a senior, and the score alone is not a reason to withhold resuscitation.`
    },
    {
      id: 'q25',
      question: `A house officer in a district hospital has to transfer a 70 kg man with 40% TBSA burns to a burns unit 5 hours away by road. Which is the most important step before departure?`,
      options: [
        `Apply silver sulfadiazine to all burns so the wounds are protected`,
        `Delay all fluids until arrival so the burns unit can calculate them`,
        `Ensure a safe airway, running calculated fluids with a catheter, IV analgesia, cling film cover, warmth and written handover after discussing with the receiving unit`,
        `Give intramuscular morphine for the journey and remove the catheter for comfort`,
        `Send him by private car with relatives to save time`
      ],
      correctAnswer: 2,
      explanation: `Safe transfer requires a secured airway (intubating beforehand if there is doubt and the journey is long), two cannulae with calculated fluid running, a urinary catheter, IV analgesia, cling film cover, warmth and written documentation, after agreeing the plan with the receiving unit. Creams obscure depth for the burns team. Delaying fluid for five hours is a dangerous error. Intramuscular morphine is unreliable, and removing the catheter loses monitoring. An unaccompanied private car provides no care en route.`
    }
  ]
};

export default article;
