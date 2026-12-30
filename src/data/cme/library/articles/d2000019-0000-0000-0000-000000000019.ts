import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Burns: Assessment and Management`,

  overview: `A burn is one of the most destructive injuries a human body can survive. Within minutes a flame, a pot of boiling water, a jet of petrol vapour or an electric current can destroy the organ that keeps water in, heat in and bacteria out, and within hours the injury that began on the skin becomes a disease of the whole body: capillaries leak, plasma volume falls, the lungs and kidneys struggle, the gut barrier fails and the metabolic rate climbs to levels seen in no other illness. The patient who survives the first night then faces weeks of wound infection, hypermetabolism and repeated operations, and the patient who survives the hospital stay may face years of contracture, hypertrophic scar and disfigurement.

Burns are also among the most preventable of injuries, and they fall heaviest on the poor. The World Health Organization estimates that burns cause around 180,000 deaths a year worldwide, the great majority in low- and middle-income countries, and that non-fatal burns are a leading cause of disability. In Nigeria, the typical adult burn is a flame burn from petrol or kerosene (fuel stored in the home, fuel adulteration, illegal siphoning, tanker and pipeline explosions), and the typical child burn is a scald from hot water, soup or pap in a crowded household. Mass casualty fires are a recurring national tragedy: the Jesse pipeline fire in Delta State in 1998 killed around a thousand people by contemporary reports, and tanker explosions on our highways continue to fill burn units. Late presentation, the application of traditional remedies to the wound, limited access to blood, theatre time and skin substitutes, and the cost of prolonged admission all shape what we can achieve.

This lecture takes the student and junior resident from the scene of injury to rehabilitation. It begins with the structure and functions of the skin and the local and systemic pathophysiology of the burn. It then sets out how to classify a burn by cause and depth, how to measure its extent, and how to decide whether it is minor or major. The heart of the lecture is the emergency phase: first aid, the primary survey with particular attention to inhalation injury and carbon monoxide poisoning, and fluid resuscitation, including the formulas, their limits and the danger of giving too much. We then deal with wound care and dressings, escharotomy, early excision and skin grafting, the special problems of electrical, chemical and cold injury, systemic complications (sepsis, hypermetabolism, renal failure, stress ulceration), and the special needs of children, older adults and pregnant women. The lecture closes with prognosis, scar management and the realities of practising burn care with limited resources. The burn is managed by a team; every doctor in an emergency room must be able to start that management correctly in the first hour, because what is done then determines much of what follows.`,

  learningObjectives: [
    `Describe the layers and functions of the skin and explain the local (Jackson zones) and systemic pathophysiology of a major burn, including burn shock and hypermetabolism.`,
    `Classify burns by cause and by depth, and recognise the clinical features of each depth at the bedside.`,
    `Estimate the extent of a burn using the rule of nines, the palm method and the Lund and Browder chart, and decide when a burn is major and needs referral to a burn centre.`,
    `Carry out first aid and a structured primary survey of a burned patient, recognising inhalation injury, carbon monoxide and cyanide poisoning and the indications for early intubation.`,
    `Calculate and adjust fluid resuscitation using the ATLS 10th edition rates (the unit protocol), knowing the historical Parkland and modified Brooke approaches, monitor its adequacy, and avoid both under-resuscitation and fluid creep.`,
    `Choose appropriate dressings and topical agents for each depth of burn and describe the indications and technique of escharotomy, tangential excision and split-thickness skin grafting.`,
    `Outline the management of electrical, chemical and inhalation injuries and of burns in children, older adults and pregnant women.`,
    `Recognise and manage the major complications of burns, including sepsis, acute kidney injury, Curling ulcer, hypertrophic scarring, contracture and Marjolin ulcer.`,
    `Adapt the principles of burn care to a resource-limited Nigerian setting without abandoning the core standards of safe practice.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `A **burn** is an injury to the skin or other tissues caused by thermal energy, electricity, chemicals, friction or radiation. A **scald** is a burn caused by a hot liquid or steam, a **contact burn** follows contact with a hot solid object, and a **flame burn** follows direct exposure to fire. **Inhalation injury** is damage to the airway or lung parenchyma from heat, smoke or toxic gases, and it may occur with or without a skin burn.

A **major burn** is one large or complex enough to cause systemic physiological disturbance or to need specialist care. In practice this means a burn of more than about 15% of the total body surface area (TBSA) in an adult or 10% in a child, any significant full-thickness burn, any burn with inhalation injury, and burns of special sites. A **minor burn** is a small, superficial burn in a healthy person that can be managed as an outpatient.

**Total body surface area burned (%TBSA)** counts only partial-thickness and full-thickness areas. Simple erythema (superficial or epidermal burn, such as sunburn) is never included in the calculation, because it does not cause fluid loss.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Most burn deaths occur in low- and middle-income countries in Africa and South-East Asia. Women and children are disproportionately affected in many of these settings because of cooking on open fires or unstable kerosene stoves, loose clothing, and crowded living spaces. Among children, scalds dominate in the under-fives, and flame burns become more common with age. In high-income countries burn incidence and mortality have fallen substantially over the last fifty years through smoke alarms, flame-retardant clothing, regulation of hot water temperatures, and organised burn centres. That fall is the strongest evidence that burns are preventable.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Published series from Nigerian burn units (including Enugu, Ibadan, Lagos, Ile-Ife, Zaria and Port Harcourt) report a consistent pattern, although exact proportions vary by centre and period:

- **Flame burns** predominate in adults, frequently from petrol or kerosene: storage of fuel in the home during scarcity, decanting fuel near a naked flame, adulterated kerosene, and tanker or pipeline explosions.
- **Scalds** predominate in young children, often from hot water for bathing, hot soup or hot pap, usually in the home.
- **Electrical burns** occur in electricians, in people tapping illegal connections, and in children who touch exposed wires.
- **Chemical burns**, including criminal **acid attacks**, are less frequent but cause devastating facial injury and blindness.
- **Late presentation** and the prior application of traditional or household remedies (raw egg, palm oil, toothpaste, herbal pastes and others) are common and increase infection and conversion to deeper burns.
- **Mortality** in major burns is higher than in high-income countries, driven by large TBSA, inhalation injury, delayed resuscitation, sepsis and the limited availability of early excision and grafting.

Epilepsy, alcohol, mental illness and extremes of age are recognised risk factors for both injury and poor outcome. Mass casualty events stretch any unit; a hospital must have a disaster plan that includes triage of burned patients.`,
        },
      ],
    },
    {
      title: `Skin Anatomy and Burn Pathophysiology`,
      content: `The skin is the largest organ of the body, about 1.5–2 m² in an adult, and its thickness varies with site, age and sex. It is thinnest on the eyelids and genitalia and thickest on the back, palms and soles. It is thinner at the extremes of age, which is why the same exposure causes a deeper burn in an infant or an elderly person.

| Layer | Contents | Relevance to burns |
|---|---|---|
| Epidermis | Stratified keratinising squamous epithelium, basal layer of dividing keratinocytes, melanocytes | Injury confined here heals in days without scarring |
| Papillary dermis | Loose connective tissue, capillary loops, nerve endings | Preserved capillaries give blanching and moist pink colour |
| Reticular dermis | Dense collagen, deep vascular plexus, hair follicles and sweat glands | Healing depends on surviving adnexal epithelium |
| Subcutaneous fat | Adipose tissue, larger vessels and nerves | Injury here is full thickness and beyond |

**Skin appendages** (hair follicles, sweat glands and sebaceous glands) are lined by epithelium that extends deep into the dermis. When the surface epidermis is destroyed, keratinocytes migrate out of these surviving appendages and across the wound. This is the reason a partial-thickness burn can heal on its own and a full-thickness burn cannot, except by slow contraction and ingrowth from the edges.`,
      subsections: [
        {
          title: `Functions lost in a burn`,
          content: `- **Barrier to water loss**: evaporative loss from a burn wound may be many times that of intact skin, a major cause of fluid and heat loss.
- **Barrier to infection**: burned skin is quickly colonised, and dead tissue is an ideal culture medium.
- **Thermoregulation**: patients with large burns lose heat rapidly and become hypothermic, especially children and in cold theatres.
- **Sensation**: loss of nerve endings explains the painless full-thickness burn.
- **Immune and metabolic roles**: Langerhans cells, vitamin D synthesis.
- **Appearance and communication**: the psychological and social consequences of facial and hand burns are often the most lasting.`,
        },
        {
          title: `Heat, time and tissue damage`,
          content: `The degree of tissue damage depends on the **temperature** of the source, the **duration** of contact and the **thickness** of the skin. Cells tolerate temperatures up to about 44 °C (the threshold identified in the experiments of Moritz and Henriques); above this, protein denaturation begins, and the time needed to cause full-thickness injury falls dramatically as the temperature rises. Water at 70 °C can cause a full-thickness burn of adult skin within about a second, whereas water at 50 °C takes several minutes. Oil, fat and molten materials reach far higher temperatures than water and stick to the skin, so they cause deeper burns. Heat continues to penetrate after the source is removed, which is why early cooling limits depth.`,
        },
        {
          title: `Local response: Jackson's three zones`,
          content: `Douglas Jackson described three concentric zones in a burn wound in his classic 1953 paper:

| Zone | Position | Pathology | Fate |
|---|---|---|---|
| Coagulation | Centre, nearest the heat | Protein coagulation, irreversible cell death | Necrosis; must be excised or separate |
| Stasis | Surrounding the coagulation zone | Reduced perfusion, microthrombi, oedema; cells viable but at risk | Salvageable or may progress to necrosis |
| Hyperaemia | Outermost | Vasodilatation from inflammatory mediators | Recovers fully within days |

The **zone of stasis** is the target of early management. Hypovolaemia, hypotension, infection, oedema, desiccation, pressure and hypothermia all convert it to necrosis, so that a burn assessed as partial thickness on the first day may look full thickness on the third. Good resuscitation, cooling, moist wound care, elevation and prevention of infection keep this zone alive. In a large burn, the three zones of each wound together produce the systemic response.`,
        },
        {
          title: `Systemic response and burn shock`,
          content: `When the burn exceeds about 20–30% TBSA in adults, inflammatory mediators released from the wound (histamine, prostaglandins, bradykinin, leukotrienes, serotonin, cytokines such as interleukin 1 and 6 and tumour necrosis factor, and oxygen free radicals) act on capillaries throughout the body, not only in the burn.

- **Increased capillary permeability**: protein and fluid leak into the interstitium. The leak is greatest in the first 8–12 hours and settles over about 24 hours, which is the basis of front-loading fluid in resuscitation formulas.
- **Burn shock**: a combination of hypovolaemic shock (plasma loss, falling cardiac output) and distributive shock, with reduced myocardial contractility in the early hours. Haematocrit rises as plasma is lost.
- **Generalised oedema**: affects unburned tissue, the airway, the gut and the lungs.
- **Haematological changes**: red cells are destroyed directly by heat and have a shortened lifespan, causing anaemia over subsequent days; platelets fall and then rise; coagulation may be deranged.
- **Renal**: reduced perfusion, and in deep or electrical burns haemoglobin and myoglobin pigment, cause acute kidney injury.
- **Gastrointestinal**: splanchnic hypoperfusion causes mucosal ischaemia, stress ulceration (Curling ulcer), ileus and bacterial translocation.
- **Immune**: both innate and adaptive immunity are suppressed, which, with the open wound, explains the high risk of infection.`,
        },
        {
          title: `The hypermetabolic phase`,
          content: `After the first 48–72 hours (the **ebb phase** of low metabolic rate), the patient enters the **flow phase**. Driven by catecholamines, cortisol and glucagon, the resting energy expenditure may rise to between one and a half and twice normal in burns over about 40% TBSA, and the response persists for months, in children for up to two years. Features include tachycardia, raised core temperature (the hypothalamic set point is reset, so fever does not always mean infection), insulin resistance and hyperglycaemia, proteolysis with muscle wasting, lipolysis, and impaired wound healing. Unless energy and protein are supplied generously and early, the patient consumes muscle, loses weight, heals poorly and becomes susceptible to infection.`,
        },
      ],
    },
    {
      title: `Classification by Cause and Depth`,
      content: `Every burn should be described by its **cause**, its **depth**, its **extent** (%TBSA), its **site**, and the presence of **associated injuries** (inhalation, trauma, poisoning). Together these determine severity and management.

| Cause | Typical setting | Particular features |
|---|---|---|
| Scald | Children at home, hot water, soup, tea, pap | Usually partial thickness; deeper with oil or prolonged immersion |
| Flame | Petrol and kerosene fires, clothing alight, house fires | Often deep; associated inhalation injury and trauma |
| Flash | Gas or vapour ignition, explosions | Brief exposure; face and hands; often partial thickness |
| Contact | Hot metal, exhaust pipes, irons, during seizures or unconsciousness | Small but deep, shaped like the object |
| Electrical | Low voltage domestic, high voltage lines, lightning | Deep tissue damage beyond the skin wound; cardiac and renal risk |
| Chemical | Acids, alkalis, industrial agents, assault | Damage continues until the chemical is removed |
| Radiation | Sunburn, radiotherapy, radiation accidents | Usually superficial; delayed onset in radiation injury |
| Cold (frostbite) | Rare in Nigeria; freezer and liquid nitrogen injuries | Ice crystal formation and microvascular thrombosis |
| Friction | Road traffic accidents, treadmills | Combines abrasion and heat; often deep |`,
      subsections: [
        {
          title: `Classification of burn depth`,
          content: `The older terms first-, second- and third-degree are still used but are less precise than the terms based on anatomy. The modern classification divides burns into superficial (epidermal), partial thickness (superficial dermal and deep dermal), and full thickness, with some authors adding a fourth-degree category for injury to muscle, tendon or bone.

| Depth | Old term | Tissue involved | Appearance | Capillary refill | Sensation | Healing |
|---|---|---|---|---|---|---|
| Superficial (epidermal) | First degree | Epidermis only | Red, dry, no blisters | Brisk blanching | Painful | 3–7 days, no scar |
| Superficial partial thickness | Superficial second degree | Epidermis and papillary dermis | Blisters, moist, pink, weeping | Blanches, refills briskly | Very painful | 10–14 days, minimal scar, pigment change |
| Deep partial thickness | Deep second degree | Into reticular dermis | Mottled red or white, drier, blisters may be absent | Sluggish or absent | Reduced, pressure sensed | Over 3 weeks; hypertrophic scar likely; usually grafted |
| Full thickness | Third degree | Whole dermis | White, waxy, leathery, brown or black, thrombosed veins visible | Absent | Absent (insensate) | Will not heal except from edges; needs excision and graft |
| Fourth degree | Fourth degree | Beyond skin to fat, muscle, tendon, bone | Charred, exposed deep structures | Absent | Absent | Needs excision, flaps or amputation |`,
        },
        {
          title: `Assessing depth at the bedside`,
          content: `Depth is assessed by a combination of appearance, capillary refill, sensation and the history (mechanism, temperature, duration, first aid).

- **Capillary refill**: press with a gloved finger or the blunt end of a pen. Brisk return of colour means the superficial dermal plexus is intact.
- **Sensation**: test with a sterile needle. Sharp pain means a superficial partial-thickness burn; feeling only pressure suggests deep dermal; no sensation suggests full thickness.
- **Bleeding on pin-prick**: brisk bright bleeding is reassuring; dark, slow or absent bleeding suggests deep injury.
- **Hair pluck test**: hairs that pull out without pain indicate follicle destruction and deep injury.
- **Pigmented skin**: erythema is hard to see in dark skin. Rely more on texture, moisture, blanching, sensation and the colour contrast with adjacent normal skin. Full-thickness burns in dark skin may appear paler than surrounding skin, or dark brown to black.

Depth assessment is notoriously inaccurate on the first day, even for experienced surgeons, because the zone of stasis may progress. Burns should be **reassessed at 48–72 hours**. Laser Doppler imaging is used in some centres to predict healing potential, but clinical reassessment remains the standard in most of the world. A burn that has not healed by about 14–21 days should be considered deep and generally needs grafting.`,
        },
      ],
    },
    {
      title: `Estimating Burn Extent and Severity`,
      content: `The extent of a burn is the single most important determinant of fluid needs and mortality. Overestimation leads to over-resuscitation, and underestimation to shock; both are common, especially among inexperienced staff. Only partial-thickness and full-thickness burns are included; erythema is excluded. Estimates are made after the patient has been fully exposed, cleaned of soot and debris, and rolled to examine the back, which is the area most often missed.`,
      subsections: [
        {
          title: `The rule of nines`,
          content: `Described by Wallace and Pulaski, the rule of nines divides the adult body into areas of 9% or multiples of 9%. It is quick and reasonably accurate for medium and large burns in adults.

| Region | Adult | Infant (approximate) |
|---|---|---|
| Head and neck | 9% | 18% |
| Each upper limb | 9% | 9% |
| Anterior trunk | 18% | 18% |
| Posterior trunk | 18% | 18% |
| Each lower limb | 18% | 14% |
| Perineum and genitalia | 1% | Included in the figures above |

The rule is inaccurate in children because the head is proportionally larger and the legs smaller. For a child the Lund and Browder chart should be used. In obese adults the trunk accounts for a larger proportion and the rule tends to underestimate truncal burns.`,
        },
        {
          title: `The palm method and the Lund and Browder chart`,
          content: `**Palm method**: the patient's palm with the fingers adducted (not the examiner's) represents about 1% of the patient's TBSA, and the palm alone about 0.5%. It is useful for small or scattered burns, and for very large burns by estimating the unburned area and subtracting it from 100.

**Lund and Browder chart** (1944): a body diagram in which the percentage for the head, thighs and legs is adjusted for age. In an infant the head accounts for about 19% and each thigh for about 5.5%; with each year of growth the head share falls and the leg share rises, until adult proportions are reached in adolescence. It is the most accurate of the bedside methods and should be used for all children and whenever precision matters. Drawing the burn on the chart also documents depth and site for later comparison.

Digital apps and three-dimensional tools that calculate TBSA from a drawing are available and reduce error, but a paper Lund and Browder chart filled in carefully remains entirely adequate.`,
        },
        {
          title: `Deciding the severity of a burn`,
          content: `Severity combines extent, depth, site, age, mechanism and comorbidity. The following features make a burn **major** or **complex**, and the American Burn Association and national guidelines recommend discussion with or transfer to a burn centre:

- Partial-thickness burns over 10% TBSA (lower thresholds in children and the elderly in many guidelines)
- Any full-thickness burn, especially in children
- Burns of the face, hands, feet, genitalia, perineum or major joints
- Circumferential burns of the limbs, chest or neck
- Electrical burns, including lightning injury
- Chemical burns
- Inhalation injury
- Burns in patients with significant pre-existing disease (diabetes, cardiac, renal or lung disease, immunosuppression, pregnancy)
- Burns with concomitant trauma, where the burn poses the greater risk
- Children in a hospital without staff and equipment for paediatric burn care
- Suspected non-accidental injury, or patients needing special social, emotional or rehabilitative support

Guidelines differ slightly in the exact thresholds; the 2018 American Burn Association guidance moved towards consultation rather than automatic transfer for some categories. In Nigeria, where burn centres are few, the decision is often whether to refer, to manage locally with telephone advice, or to keep the patient because transfer is unsafe.`,
        },
      ],
    },
    {
      title: `First Aid and Prehospital Care`,
      content: `Correct first aid reduces burn depth, pain and the need for surgery. Incorrect first aid (no cooling, ice, or the application of oil, egg, toothpaste or herbal preparations) increases depth and infection. Every health worker should be able to teach the steps to families.

1. Stop the burning process: remove the patient from the source, "stop, drop and roll" for burning clothing, smother flames with a blanket, and switch off electrical current before touching an electrocuted patient.
2. Remove clothing and jewellery from the burned area, unless clothing is stuck to the skin; rings and bangles must come off before the fingers and wrists swell.
3. Cool the burn with cool running tap water (about 15 °C, roughly 8–25 °C) for 20 minutes. Cooling is effective within the first 3 hours after injury and should still be given if the patient presents within that window.
4. Keep the patient warm while cooling the burn. Cool the wound, warm the patient; hypothermia is a real danger in children and in large burns.
5. Cover the burn loosely with clean cling film (laid on, not wrapped tightly) or a clean dry cloth. Cling film protects, reduces pain, and allows inspection.
6. Give analgesia and elevate burned limbs.
7. For chemical burns, irrigate with large volumes of water immediately and continuously; brush off dry powders first.

**Do not** apply ice or iced water (vasoconstriction deepens the burn and causes hypothermia), butter, oils, eggs, toothpaste or traditional pastes, and do not wrap a limb circumferentially with tight dressings. Very large burns (for example over 20% TBSA in adults) should be cooled with caution and for shorter periods because of hypothermia.`,
      subsections: [
        {
          title: `Prehospital triage and transfer`,
          content: `At the scene and on arrival, look first for threats to life: airway compromise, smoke inhalation, associated trauma (falls, jumps from burning buildings, explosions, road traffic crashes) and carbon monoxide poisoning. Give high-flow oxygen to anyone exposed to smoke in an enclosed space. Establish intravenous access if transfer will be prolonged, but do not delay transfer for long attempts at cannulation. Record the time of injury, because fluid calculations are timed from the burn, not from arrival. For transfer, the patient must be stable, the airway secure, fluids running, a urinary catheter in place for major burns, analgesia given, and a written summary including the TBSA chart, fluids given and urine output must accompany the patient.`,
        },
      ],
    },
    {
      title: `Emergency Assessment: The Primary Survey`,
      content: `The burned patient is a trauma patient. The primary survey follows the ATLS sequence, modified for burns as taught in the Emergency Management of Severe Burns (EMSB) and Advanced Burn Life Support (ABLS) courses. Life-threatening problems are treated as they are found. Health workers must protect themselves (gloves, gowns, eye protection for chemical burns, and isolation of electrical sources).

| Step | Burn-specific concerns |
|---|---|
| A: Airway with cervical spine control | Thermal oedema of the upper airway, stridor, hoarseness; cervical spine injury after explosions or falls |
| B: Breathing | Smoke inhalation, carbon monoxide and cyanide; restrictive circumferential chest eschar needing escharotomy |
| C: Circulation | Two large-bore cannulae (through burned skin if necessary); intraosseous access in children; start fluids; check perfusion of circumferential limb burns |
| D: Disability | Level of consciousness (hypoxia, carbon monoxide, head injury, intoxication), pupils, blood glucose |
| E: Exposure with environmental control | Remove clothing and jewellery, estimate %TBSA and depth, prevent hypothermia |
| F: Fluids | Calculate resuscitation fluid from %TBSA and weight, timed from injury |

After the primary survey, insert a urinary catheter in major burns, a nasogastric tube in burns over about 20% TBSA (ileus and early feeding), and give analgesia. The secondary survey is a full head-to-toe examination for associated injuries, followed by an AMPLE history (allergies, medications, past history, last meal, events and environment). Tetanus immunisation is given according to the patient's status.`,
      subsections: [
        {
          title: `Inhalation injury`,
          content: `Inhalation injury is the most important single factor adding to mortality for a given TBSA and age. It has three components, which may occur together:

1. Upper airway thermal injury above the vocal cords. Dry heat is efficiently absorbed by the pharynx, so true thermal injury below the cords is rare except with steam, which carries far more heat. The result is progressive oedema that can obstruct the airway within hours, especially as resuscitation fluid is given.
2. Lower airway and parenchymal chemical injury from the products of combustion (aldehydes, acrolein, sulphur and nitrogen oxides, ammonia, chlorine). These cause bronchospasm, mucosal sloughing, cast formation, loss of surfactant, atelectasis, pneumonia and acute respiratory distress syndrome over the following days.
3. Systemic toxicity from carbon monoxide and hydrogen cyanide, which cause tissue hypoxia.

**Clinical features that suggest inhalation injury**
- History of a fire in an enclosed space, explosion, or a period of unconsciousness
- Burns to the face, neck or mouth; singed nasal hair, eyebrows or eyelashes
- Soot in the mouth, nose or pharynx; carbonaceous sputum
- Hoarseness, change in voice, stridor, brassy cough
- Dyspnoea, wheeze, tachypnoea, hypoxia
- Oropharyngeal oedema or blistering
- Confusion or reduced consciousness

Singed facial hair alone is not an indication for intubation, but it should prompt careful assessment and repeated observation. The gold standard for diagnosing lower airway injury is fibreoptic bronchoscopy (soot, erythema, oedema, ulceration). A normal initial chest radiograph does not exclude inhalation injury, because changes appear later.`,
        },
        {
          title: `When to intubate early`,
          content: `Airway oedema worsens progressively over the first 24–48 hours. A tube that is easy to pass at the first hour may be impossible to pass at the sixth. Indications for early intubation include:

- Stridor, or signs of airway obstruction
- Extensive deep facial burns, or burns inside the mouth
- Full-thickness circumferential neck burns
- Progressive hoarseness or difficulty in swallowing secretions
- Reduced consciousness with inability to protect the airway (Glasgow Coma Scale of 8 or less)
- Respiratory failure or severe hypoxaemia
- Very large burns (commonly quoted as over 40–50% TBSA), where massive oedema is expected
- The need for long transfer when the airway may deteriorate on the way

Intubation should be done by the most experienced operator available, with an **uncut** endotracheal tube (the face will swell and a cut tube may be pulled back into the pharynx), of adequate size (ideally 7.5 mm or larger in adults to allow bronchoscopy and toilet), secured with ties rather than adhesive tape on burned skin. Suxamethonium is generally regarded as safe in the first 24 hours after injury; after that (the risk is well established from about 48 hours) it can cause life-threatening hyperkalaemia because of the up-regulation of acetylcholine receptors, and it should be avoided for many months after a major burn. A surgical airway kit must be ready.`,
        },
        {
          title: `Carbon monoxide and cyanide poisoning`,
          content: `**Carbon monoxide (CO)** binds haemoglobin with an affinity about 200–250 times that of oxygen, forming carboxyhaemoglobin (COHb). It reduces oxygen-carrying capacity, shifts the oxygen dissociation curve to the left, and also binds cytochrome oxidase and myoglobin. Symptoms correlate loosely with COHb level: headache and nausea at low levels, confusion and collapse at higher levels, and coma, seizures and death at the highest.

- **Pulse oximetry is falsely normal**, because the standard oximeter cannot distinguish COHb from oxyhaemoglobin. The arterial PaO2 is also normal. Measure COHb by co-oximetry on an arterial or venous blood gas.
- The "cherry red" colour is a late and unreliable sign.
- **Treatment** is high-flow 100% oxygen through a tight-fitting non-rebreathing mask with a reservoir, or via the endotracheal tube. The half-life of COHb is about 4–5 hours breathing room air, falling to roughly 1 hour on 100% oxygen and less still under hyperbaric conditions.
- **Hyperbaric oxygen** is considered for severe poisoning (loss of consciousness, neurological signs, pregnancy, very high COHb) where it is available without endangering the patient; its benefit in preventing delayed neurological sequelae is debated, and very few facilities offer it in Nigeria.

**Hydrogen cyanide** comes from burning plastics, foam, wool and silk. It blocks cytochrome oxidase and halts aerobic metabolism. Suspect it in smoke inhalation with persistent **lactic acidosis**, cardiovascular instability or reduced consciousness despite adequate oxygenation and resuscitation. Treatment is supportive with 100% oxygen, and where available **hydroxocobalamin** 5 g intravenously over 15 minutes in adults (70 mg/kg in children), which binds cyanide to form cyanocobalamin that is excreted in urine.`,
        },
        {
          title: `Initial investigations`,
          content: `| Investigation | Purpose and interpretation |
|---|---|
| Full blood count, packed cell volume | Haemoconcentration early (rising PCV indicates under-resuscitation); baseline for later anaemia |
| Urea, creatinine, electrolytes | Baseline renal function; hyperkalaemia from tissue destruction; later sodium disturbances |
| Blood glucose | Hypoglycaemia in children, stress hyperglycaemia in adults |
| Arterial blood gas with COHb and lactate | Hypoxaemia, carbon monoxide level, metabolic acidosis, cyanide suspicion |
| Group and crossmatch | Excision and grafting needs blood |
| Creatine kinase, urine for myoglobin | Electrical and crush injury, deep muscle damage |
| ECG | Electrical injury, older patients, hyperkalaemia |
| Chest radiograph | Baseline; associated trauma; later infection and ARDS |
| Pregnancy test | All women of reproductive age |
| Other imaging | As indicated by mechanism (cervical spine, pelvis, CT head) |
| Wound swabs | Baseline flora; not routine on arrival in a fresh burn, but useful in late presenters |`,
        },
      ],
    },
    {
      title: `Fluid Resuscitation`,
      content: `The aim of fluid resuscitation is to maintain organ perfusion through the period of capillary leak while giving the least fluid needed to do so. Formal intravenous resuscitation is generally indicated for burns over 15% TBSA in adults and over 10% in children; guidelines vary, with the American Burn Association using 20% for formula-based resuscitation. Smaller burns in patients who can drink can usually be managed orally, with additional intravenous fluid if they cannot.

Fluid is timed **from the time of injury**, not from arrival. A patient who arrives four hours after the burn having received no fluid must receive the first-8-hour volume in the remaining four hours, under careful monitoring.`,
      subsections: [
        {
          title: `ATLS fluid rates (the unit protocol)`,
          content: `The unit protocol is ATLS (10th edition). The Parkland formula, described by Baxter and Shires at Parkland Hospital in Dallas, used 4 mL for every thermal burn; it is the historical formula, now replaced by ATLS 2 mL for adult thermal burns because it led to fluid creep.

**Volume of crystalloid in the first 24 hours = rate × body weight (kg) × %TBSA**, with a rate of 2 mL in adults with thermal burns, 3 mL in children under 14 (or 30 kg or less when the age is unknown) and 4 mL in high-voltage electrical injury

- Half is given in the first 8 hours from injury, and the remaining half over the next 16 hours.
- The fluid is a balanced crystalloid, usually **Ringer's lactate** (Hartmann's solution). Large volumes of 0.9% sodium chloride cause hyperchloraemic acidosis.
- Maintenance fluid is not added for adults in the first 24 hours, but it **is** added for children (see below).

**Worked example**: a 70 kg man with 40% TBSA partial- and full-thickness burns, injured at 08:00 and arriving at 10:00.

- Total = 2 × 70 × 40 = 5,600 mL in the first 24 hours (the historical Parkland formula would have given 11,200 mL).
- First 8 hours (08:00–16:00): 2,800 mL. Two hours have already passed, so 2,800 mL is given over the 6 hours to 16:00, at about 467 mL per hour.
- Next 16 hours (16:00–08:00): 2,800 mL at 175 mL per hour.

The formula provides a **starting rate**, not a prescription to follow blindly. The rate is adjusted hourly to the urine output and clinical state.`,
        },
        {
          title: `Other formulas and why they differ`,
          content: `| Formula | Fluid in first 24 hours | Notes |
|---|---|---|
| Parkland (Baxter), historical | Ringer's lactate 4 mL/kg/%TBSA | Half in first 8 hours; replaced by ATLS 2 mL for adult thermal burns |
| Modified Brooke | Ringer's lactate 2 mL/kg/%TBSA | Lower volume; aims to reduce fluid creep |
| ATLS 10th edition and ABA consensus (ABLS 2018): **unit protocol** | Ringer's lactate 2 mL/kg/%TBSA in adults, 3 mL/kg/%TBSA in children under 14 | High-voltage electrical injury 4 mL/kg/%TBSA; half in first 8 hours |
| Muir and Barclay | Colloid (plasma) 0.5 mL/kg/%TBSA per period | Six periods of 4, 4, 4, 6, 6 and 12 hours; historical UK use |
| Evans and original Brooke | Mixed crystalloid and colloid | Historical |

Each formula estimates the same physiological need, and all require titration. This unit follows ATLS: start at 2 mL/kg/%TBSA in adults with thermal burns and increase if the urine output is low, because patients resuscitated with Parkland volumes or more are at risk of complications from excess fluid. Know the historical Parkland and modified Brooke formulas for examinations, but prescribe by the ATLS rates.`,
        },
        {
          title: `Monitoring the adequacy of resuscitation`,
          content: `The urinary catheter is the most useful monitor. Hourly urine output targets:

| Patient | Target urine output |
|---|---|
| Adult | 0.5–1 mL/kg/hour (about 35–70 mL/hour for a 70 kg adult) |
| Child under 14 (or 30 kg or less when the age is unknown) | 1–1.5 mL/kg/hour |
| Electrical injury or pigmenturia (dark red or brown urine) | 1–1.5 mL/kg/hour in adults (often quoted as 75–100 mL/hour) until the urine clears |

Other markers include heart rate, capillary refill and peripheral warmth, mental state, blood pressure (unreliable on burned limbs and late to fall), haematocrit, base deficit and lactate. If the urine output falls below target, increase the infusion rate by about a third and reassess in an hour; if it is well above target, reduce the rate by about a third. Do not give boluses of fluid for low urine output in a stable patient; boluses worsen oedema without lasting benefit. Do not use diuretics to "push" the urine, except in specific circumstances such as myoglobinuria not clearing despite adequate volume, on senior advice.

Under-resuscitation causes burn shock, acute kidney injury, extension of the zone of stasis and multi-organ failure. Over-resuscitation causes the complications listed in the next subsection. Both are dangerous, and the art is to steer between them hour by hour.`,
        },
        {
          title: `Fluid creep and its complications`,
          content: `**Fluid creep**, a term popularised by Pruitt, describes the tendency of modern resuscitation to exceed the Parkland estimate, often greatly. Contributors include opioid use (vasodilatation), the reflex of increasing fluid for any low reading, late adjustment, overestimation of TBSA and failure to reduce the rate when the urine output is high. The consequences are serious:

- **Abdominal compartment syndrome**: intra-abdominal pressure sustained above about 20 mmHg with new organ dysfunction (falling urine output, rising airway pressures, hypotension). Measure bladder pressure in burns over about 30% TBSA receiving large volumes; treat with sedation, escharotomy of the trunk, drainage of ascites and, if necessary, decompressive laparotomy.
- **Extremity compartment syndrome** in unburned as well as burned limbs.
- **Pulmonary oedema** and prolonged ventilation.
- **Orbital compartment syndrome** with raised intraocular pressure.
- **Conversion of burn depth** through tissue oedema.

Volumes approaching 6 mL/kg/%TBSA (the "Ivy index" of about 250 mL/kg in the first 24 hours is quoted as a threshold for abdominal compartment syndrome) should prompt senior review and consideration of colloid rescue.`,
        },
        {
          title: `Colloid, the second day and oral resuscitation`,
          content: `**Colloid**: albumin (usually 5%) is used in many centres after about 8–12 hours, once capillary integrity begins to recover, or earlier as "rescue" when crystalloid requirements are escalating. It reduces total volume and may reduce the incidence of abdominal compartment syndrome, although a mortality benefit has not been clearly shown. Synthetic starches are avoided because of renal harm. Fresh frozen plasma has been used in some units.

**The second 24 hours**: fluid needs fall as the capillary leak closes. Maintenance fluid is given according to losses (including evaporative loss from the wound), with colloid if albumin is low, and enteral feeding is increased. Watch sodium closely; hyponatraemia and hypernatraemia are both common.

**Oral resuscitation**: in alert patients with moderate burns (commonly under 20% TBSA) and in mass casualty or resource-poor settings, oral rehydration solution taken in measured volumes is a recognised alternative, endorsed in the International Society for Burn Injuries (ISBI) practice guidelines. Plain water alone should not be used, because large volumes cause hyponatraemia.`,
        },
        {
          title: `Fluid resuscitation in children`,
          content: `Children have a larger surface area relative to weight, smaller glycogen stores and less physiological reserve. They need:

- Resuscitation fluid from 10% TBSA (lower threshold than adults).
- Ringer's lactate at the ATLS child rate of 3 mL/kg/%TBSA (the unit protocol; the historical Parkland formula used 4 mL), half in the first 8 hours from the burn.
- **Plus maintenance fluid containing dextrose**, calculated by the Holliday and Segar method (4 mL/kg/hour for the first 10 kg, 2 mL/kg/hour for the next 10 kg, and 1 mL/kg/hour for each kilogram above 20 kg), commonly as 0.9% sodium chloride or Ringer's lactate with 5% dextrose, according to local protocol.
- Regular blood glucose checks to detect hypoglycaemia.
- Urine output target of 1–1.5 mL/kg/hour.
- Accurate weight; if the child cannot be weighed, use a length-based tape or age-based estimate, and record what was used.

Intraosseous access is acceptable and often life-saving in a shocked child when veins cannot be found.`,
        },
      ],
    },
    {
      title: `Wound Care, Pain Relief and Dressings`,
      content: `The goals of wound care are to prevent infection, limit progression of depth, promote healing of partial-thickness burns, prepare deep burns for grafting, and keep the patient comfortable. Once the airway, breathing and circulation are secured, the wound is cleaned with water, saline or a mild antiseptic such as chlorhexidine solution, loose debris and dead skin are removed, and the depth and extent are reassessed and drawn on the chart.`,
      subsections: [
        {
          title: `Analgesia`,
          content: `Burns are among the most painful injuries, and procedural pain during dressing changes is often worse than background pain.

- **Major burns**: intravenous morphine, titrated in small increments (for example 0.05–0.1 mg/kg in adults and children, repeated to effect), never intramuscularly, because absorption from poorly perfused muscle is unpredictable and a delayed bolus may cause respiratory depression once perfusion improves.
- **Minor burns**: paracetamol and a non-steroidal anti-inflammatory drug (if renal function and volume status allow), with oral opioids if needed.
- **Procedural pain**: give analgesia before dressing changes; ketamine in sub-anaesthetic doses is valuable for children and for large dressings in theatre or the ward with appropriate monitoring; inhaled nitrous oxide and oxygen where available.
- **Non-drug measures**: covering the wound (exposure of nerve endings to air is painful), reassurance, distraction, play therapy for children.
- **Neuropathic pain and itch** appear later and need gabapentinoids, antihistamines and moisturisers.`,
        },
        {
          title: `Blisters and the exposure method`,
          content: `**Blisters**: management varies between units. Small intact blisters may be left as a biological dressing. Large or tense blisters, those over joints that restrict movement, and those that are already broken, are generally deroofed (or aspirated) to allow assessment of the base and to remove the inflammatory fluid; this is the current practice in many burn centres.

**Exposure method**: the burn is left open to dry and form a crust, typically used for the face and perineum. It is cheap and allows observation, but it requires a warm, clean environment, and it allows desiccation (which can deepen the burn) and heat loss. **Closed (occlusive) dressings** maintain a moist environment that promotes epithelialisation, protect the wound and reduce pain, but need regular changes and skilled staff. Most burns in modern practice are managed with closed dressings, with the face often treated open with regular cleaning and a bland ointment.`,
        },
        {
          title: `Topical agents and dressings`,
          content: `| Agent | Spectrum and features | Disadvantages |
|---|---|---|
| Silver sulfadiazine 1% cream | Broad spectrum including Pseudomonas; soothing; cheap and widely available in Nigeria | Forms a pseudo-eschar that complicates depth assessment; transient leucopenia; avoid in sulphonamide allergy, late pregnancy and neonates under about 2 months (kernicterus); may delay healing of superficial burns |
| Mafenide acetate | Penetrates eschar well; useful on ears (cartilage) and infected deep burns | Painful; carbonic anhydrase inhibition causes metabolic acidosis |
| Silver nitrate 0.5% solution | Broad spectrum | Stains black; leaches sodium, potassium and chloride; poor eschar penetration |
| Nanocrystalline silver dressings | Sustained silver release; changed every few days, reducing dressing pain | Cost |
| Povidone-iodine | Broad spectrum, cheap | Painful; iodine absorption in large burns; may impair healing |
| Honey (medical grade) | Antibacterial, hyperosmolar, moist healing; supported by systematic reviews for partial-thickness burns | Quality of honey varies; must be sterilised medical grade |
| Paraffin gauze, petrolatum | Non-adherent contact layer for superficial burns | No antimicrobial action |
| Hydrocolloids, foams, silicone dressings | Moist healing for small superficial partial-thickness burns | Cost; exudate management |
| Biological dressings (allograft, xenograft, amniotic membrane) | Temporary cover for clean partial-thickness burns or excised wounds | Availability, disease transmission risk, cost |

Superficial partial-thickness burns heal best in a moist, non-adherent dressing changed every few days. Deep burns awaiting excision need an antimicrobial agent such as silver sulfadiazine to delay colonisation. Prophylactic systemic antibiotics are **not** given routinely; they select resistant organisms without reducing wound infection. The exception in many units is perioperative cover for excision and grafting, and penicillin prophylaxis against streptococci in small children in some protocols.`,
        },
        {
          title: `Minor burns as outpatients`,
          content: `A small superficial or superficial partial-thickness burn in a healthy adult or older child, not at a special site, with no suspicion of abuse and with reliable follow-up, can be managed as an outpatient. Clean the wound, deroof large blisters, apply a non-adherent dressing, give oral analgesia, check tetanus status and review in 2–3 days. Advise elevation and return for fever, spreading redness, increasing pain or offensive discharge. A burn that has not healed by two weeks must be reassessed by a burn surgeon, because it is probably deep and may need grafting.`,
        },
      ],
    },
    {
      title: `Surgical Management: Escharotomy, Excision and Grafting`,
      content: `Surgery in burns has three broad aims: to relieve constriction (escharotomy), to remove dead tissue before it becomes infected (excision), and to close the wound (grafting and flaps). Later surgery deals with scars and contractures.`,
      subsections: [
        {
          title: `Escharotomy`,
          content: `Full-thickness burn eschar is inelastic. As oedema accumulates beneath a **circumferential** full-thickness burn, pressure rises and can obstruct venous return and then arterial inflow in a limb, or restrict chest wall movement and ventilation.

**Indications**
- Circumferential deep burn of a limb with signs of compromised perfusion: pain on passive stretch, paraesthesia, coolness, delayed capillary refill, loss of Doppler signals (pulses are a late sign)
- Circumferential or near-circumferential chest or abdominal burn with rising airway pressures, poor chest expansion, hypoxia or hypercapnia
- Circumferential neck burns compromising venous drainage and the airway

**Technique**
- Done under sterile conditions with diathermy available; often at the bedside under sedation or local anaesthetic infiltration at the margins, because full-thickness eschar itself is insensate.
- Incise through the full thickness of the eschar into the subcutaneous fat, until the edges spring apart; do not cut the deep fascia (that is a fasciotomy).
- **Limbs**: medial and lateral midaxial lines, extending the full length of the burn and onto a little unburned skin. Protect the ulnar nerve at the elbow and the common peroneal nerve at the fibular neck.
- **Hands**: incisions on the dorsum between the metacarpals and along the midaxial lines of the fingers, ideally by an experienced hand surgeon.
- **Chest**: bilateral anterior axillary line incisions joined by a transverse incision along the costal margin, creating a mobile "shield"; extend onto the abdomen if needed.

Bleeding is controlled with diathermy and pressure. Perfusion is reassessed afterwards; if it does not improve, consider fasciotomy (particularly after electrical injury, where muscle swells beneath intact fascia).`,
        },
        {
          title: `Early excision and grafting`,
          content: `The landmark work of Janžekovič in the 1970s showed that **early tangential excision** of deep burns and immediate grafting reduced infection, hospital stay and scarring. Early excision, generally within the first week and ideally within 3–5 days once the patient is stable, is now standard for deep partial-thickness and full-thickness burns. It removes the dead tissue that drives infection and hypermetabolism, and it has been associated with lower mortality in large burns.

| Technique | Description | Advantages | Disadvantages |
|---|---|---|---|
| Tangential (sequential) excision | Thin layers shaved with a Watson or Humby knife until punctate bleeding from viable dermis or fat | Preserves viable dermis; better cosmetic and functional result | Heavy blood loss; requires judgement |
| Fascial excision | Excision of burn and subcutaneous fat down to deep fascia | Rapid; less blood loss; reliable graft bed | Contour deformity; lymphoedema; poor cosmesis |

**Blood loss** is the main limitation. Measures to reduce it include tourniquets on limbs, subcutaneous infiltration of dilute adrenaline solution, topical adrenaline-soaked pads, thrombin or haemostatic agents, staging the excision (no more than about 20% TBSA at one sitting in many units with limited blood), and good temperature control. Excision must be planned with the anaesthetist and the blood bank.`,
        },
        {
          title: `Skin grafts and wound cover`,
          content: `**Split-thickness skin grafts (STSG)** contain epidermis and part of the dermis, usually 0.2–0.4 mm (about 8–15 thousandths of an inch) thick, harvested with a dermatome or a Humby knife from the thigh, buttock, back or scalp. The donor site heals from its remaining adnexal structures in about 10–14 days and can be re-harvested.

- **Sheet grafts** give the best cosmetic result and are used on the face, hands and joints.
- **Meshed grafts** (1.5:1, 2:1, 3:1 or wider) expand cover, allow exudate to escape and conform to irregular beds, but leave a permanent mesh pattern and contract more.
- The **Meek technique** and **widely meshed autograft with allograft overlay** extend scarce donor skin in very large burns.
- **Full-thickness skin grafts** (epidermis and whole dermis) contract less and are used for small areas such as eyelids and the release of contractures.

**Graft take** proceeds through three stages: plasmatic imbibition (first 24–48 hours, nourished by wound exudate), inosculation (connection of graft and bed capillaries, from about 48–72 hours), and revascularisation with ingrowth of new vessels over the following days. Grafts fail because of **haematoma or seroma** beneath them (the most common cause), **shear** forces, **infection** (beta-haemolytic Streptococcus pyogenes destroys grafts even in small numbers, and Pseudomonas is common), or a poorly vascularised bed (bare tendon, bone without periosteum, cartilage without perichondrium).

When donor sites are insufficient, temporary cover with allograft, xenograft, amniotic membrane or synthetic dermal substitutes (for example bilayer collagen matrices) protects the excised wound until autograft is available. Cultured epidermal autografts are used in a few high-income centres. **Flaps** are needed for exposed bone, tendon, joints and vital structures, particularly after electrical burns.`,
        },
      ],
    },
    {
      title: `Electrical, Chemical and Other Special Burns`,
      content: `Some burns behave so differently from ordinary thermal burns that they need separate rules. In all of them the visible skin wound underestimates the injury.`,
      subsections: [
        {
          title: `Electrical injury`,
          content: `Damage depends on the voltage, current, type of current (alternating current causes tetanic muscle contraction and "no let go"), tissue resistance, duration of contact and the path of current through the body. Bone has high resistance and becomes very hot, so the deep muscle next to bone is cooked while the superficial muscle may look normal.

| Feature | Low voltage (under 1,000 V) | High voltage (1,000 V or more) | Lightning |
|---|---|---|---|
| Typical source | Domestic wiring, appliances | Power lines, transformers, industrial | Direct strike, side flash, ground current |
| Skin wounds | Small, deep contact wounds; oral commissure burns in children biting cables | Entry and exit wounds, often on hands and feet; flash and flame burns from clothing | Feathering (Lichtenberg figures), punctate burns |
| Deep tissue injury | Usually limited | Extensive muscle necrosis, compartment syndrome, amputation common | Usually little deep burn |
| Cardiac effects | Ventricular fibrillation possible at the time | Arrhythmias, myocardial injury | Asystole from massive direct current depolarisation |
| Other | | Myoglobinuria and AKI, fractures and dislocations from tetany or falls, cataracts later, neurological deficits | Tympanic membrane rupture, keraunoparalysis, cataracts |

**Management**
- Switch off the current before approaching.
- Full primary survey, cervical spine protection (falls are common), cardiopulmonary resuscitation if needed. In mass lightning strikes, treat the apparently dead first ("reverse triage"), because cardiac arrest from lightning is often reversible.
- **ECG** in all patients. Patients with low voltage injury, a normal ECG, no loss of consciousness and no other indication may be discharged; cardiac monitoring for 24 hours is indicated after high voltage injury, loss of consciousness, an abnormal ECG or arrhythmia.
- Formula fluid underestimates needs; resuscitate to a **higher urine output** (1–1.5 mL/kg/hour) while the urine is pigmented. Check CK and urine myoglobin. Sodium bicarbonate to alkalinise the urine and mannitol are used in some protocols for persistent pigmenturia; evidence for them is limited.
- Monitor limbs for compartment syndrome and perform **fasciotomy** when indicated. Early exploration and serial debridement of dead muscle are often needed, and amputation rates after high voltage injury are high.`,
        },
        {
          title: `Chemical burns`,
          content: `Chemicals continue to damage tissue until they are removed or neutralised by the tissue itself. Severity depends on the agent, concentration, volume and duration of contact.

- **Acids** cause coagulative necrosis, which tends to limit penetration.
- **Alkalis** (cement, caustic soda, drain cleaners, some hair relaxers) cause **liquefactive necrosis** and saponification of fat, penetrating deeper and continuing to do damage. Alkali burns are generally worse than acid burns, and alkali injury to the eye is an emergency.

**Management**
- Protect staff with gloves, gowns and eye protection.
- Remove contaminated clothing; brush off dry powders (such as lime or cement) before irrigation.
- **Copious irrigation with water** immediately, for at least 30–60 minutes for acids and often longer for alkalis, until the pain settles and the skin pH (checked with litmus paper) returns towards normal. Irrigate eyes with saline or water for at least 30 minutes, retracting the lids, and refer to ophthalmology.
- **Do not attempt neutralisation** with an acid or alkali; the reaction is exothermic and adds a thermal burn, and it delays irrigation.
- Then assess and treat as a thermal burn; chemical burns are often deeper than they first appear.

**Specific agents**
- **Hydrofluoric acid** (glass etching, rust removal, industrial cleaning): fluoride ions penetrate deeply and bind calcium and magnesium, causing intense pain out of proportion to the visible burn, and systemic hypocalcaemia that can trigger fatal arrhythmias even from small burns. After irrigation apply **calcium gluconate gel (2.5%)** to the skin; subcutaneous or intra-arterial calcium gluconate is used for severe burns of the digits; monitor serum calcium and the ECG, and give intravenous calcium as needed.
- **Phenol**: poorly soluble in water; wipe with polyethylene glycol if available, then irrigate.
- **Elemental phosphorus**: keep the wound wet (it ignites in air), remove particles, and avoid oily dressings.
- **Bitumen and tar**: cool with water; do not peel off; soften with petroleum-based or paraffin ointment over the following days.

**Acid assault** is a criminal injury that usually targets the face, eyes and hands. Besides immediate irrigation and specialist eye care, these patients need meticulous documentation for legal purposes, psychological support and long-term reconstructive care.`,
        },
        {
          title: `Burns of special sites`,
          content: `- **Face**: rapid swelling; check for inhalation injury; examine the eyes early with fluorescein before lid swelling closes them; keep corneas moist and protected; nurse sitting up. Ears are at risk of chondritis; avoid pressure from pillows and dressings.
- **Hands**: elevate, splint in the position of safe immobilisation (wrist extended, metacarpophalangeal joints flexed about 70–90°, interphalangeal joints straight, thumb abducted), and start early movement. Deep dorsal hand burns are excised and grafted early with sheet graft.
- **Perineum and genitalia**: high infection risk; catheterise early; suspect abuse in children.
- **Feet**: poor healing and infection; elevation is essential.
- **Joints**: contracture develops along the flexor surfaces; splinting and positioning from day one.`,
        },
      ],
    },
    {
      title: `Systemic Care and Complications`,
      content: `Once resuscitation is complete, the burned patient enters a long period in which infection, metabolic demands and organ dysfunction dominate. This phase is where most deaths in hospital now occur, and it is where nursing, nutrition, physiotherapy and infection control matter as much as surgery.`,
      subsections: [
        {
          title: `Nutrition and hypermetabolism`,
          content: `- **Start enteral feeding early**, ideally within 24 hours of injury, through a nasogastric or nasojejunal tube in large burns. Early feeding maintains gut mucosal integrity, reduces bacterial translocation and stress ulceration, and blunts the hypermetabolic response.
- **Energy**: estimated by formulas such as the Curreri formula (25 kcal/kg + 40 kcal per %TBSA per day in adults), which tends to overestimate in large burns, or the Toronto formula; indirect calorimetry is the most accurate where available. Avoid overfeeding, which causes hyperglycaemia, fatty liver and carbon dioxide retention.
- **Protein**: 1.5–2 g/kg/day in adults, and more (up to about 3 g/kg/day) in children.
- **Micronutrients**: vitamin C, zinc, selenium and copper supplements are commonly given; trace elements are lost in wound exudate.
- **Glycaemic control**: treat hyperglycaemia with insulin, avoiding hypoglycaemia.
- **Pharmacological modulation**: propranolol (titrated to reduce heart rate by about a fifth) reduces muscle catabolism, as shown in children by Herndon and colleagues; oxandrolone, an anabolic steroid, improves lean body mass and healing. These are used in specialist centres.
- **Environmental**: warm the room (around 28–32 °C for large burns) to reduce the energy cost of heat loss.

Weigh the patient regularly and monitor albumin and prealbumin trends as rough guides, remembering that they are affected by inflammation and fluid shifts.`,
        },
        {
          title: `Burn wound infection and sepsis`,
          content: `Infection, particularly pneumonia and burn wound sepsis, is the leading cause of death in patients who survive the first few days. The wound is sterile initially but is colonised by Gram-positive skin flora (Staphylococcus aureus, including MRSA, and streptococci) within 48 hours, and by Gram-negative organisms (Pseudomonas aeruginosa, Klebsiella, Acinetobacter, Escherichia coli) from the gut and the hospital environment within the first week. Fungi (Candida, Aspergillus) appear later in patients on broad-spectrum antibiotics.

**Distinguish colonisation from invasive infection**. Colonisation is the presence of bacteria on the surface without invasion. Invasive burn wound infection is shown by quantitative tissue culture over 10⁵ organisms per gram of tissue, or by histological invasion of viable tissue, and clinically by:
- Conversion of partial-thickness to full-thickness injury
- Black, dark brown or violaceous discoloration, focal haemorrhage in the eschar
- Rapid separation of eschar, loss of grafts
- Spreading cellulitis at the wound edge
- Green discoloration and a sweet odour (Pseudomonas)
- Systemic deterioration

**Sepsis in burns** is difficult to diagnose because every major burn already causes fever, tachycardia, tachypnoea and leucocytosis. The American Burn Association consensus (2007) proposed burn-specific triggers: temperature above 39 °C or below 36.5 °C, progressive tachycardia, progressive tachypnoea, thrombocytopenia (after the first 3 days), hyperglycaemia without diabetes, and intolerance of enteral feeds. At least three of these, together with a documented infection (positive culture, a tissue source identified, or a clinical response to antibiotics), define sepsis in that consensus. New confusion, rising fluid requirements and new ileus are also important warning signs.

**Management**: cultures of blood, wound biopsy or swab, urine, sputum or bronchial lavage, and catheter tips; empirical broad-spectrum antibiotics guided by the unit's antibiogram, then narrowed; **source control** by excision of infected eschar, removal of infected lines and drainage of collections; and organ support. Prevention depends on early excision, hand hygiene, cohorting, careful line care with regular changes, and antimicrobial stewardship.`,
        },
        {
          title: `Other early and late complications`,
          content: `| Timing | Complication | Notes |
|---|---|---|
| Early | Burn shock, AKI | Under-resuscitation, pigmenturia; prevent with adequate fluid and urine output |
| Early | Airway obstruction, respiratory failure, ARDS | Inhalation injury, fluid overload, sepsis |
| Early | Compartment syndrome (limb, abdomen, orbit) | Circumferential eschar, electrical injury, fluid creep |
| Early | Hypothermia | Large burns, prolonged cooling, cold theatres |
| Early or intermediate | Curling ulcer | Stress ulceration of stomach and duodenum; prevented by early enteral feeding and acid suppression (proton pump inhibitor or H2 receptor antagonist) in major burns |
| Intermediate | Sepsis and pneumonia | Leading cause of late death |
| Intermediate | Venous thromboembolism | Immobility and hypercoagulability; give prophylaxis when bleeding risk allows |
| Intermediate | Anaemia | Red cell destruction, blood loss at surgery; restrictive transfusion strategy in stable patients |
| Intermediate | Toxic shock syndrome | Children with small burns, toxin-producing Staphylococcus aureus; fever, rash, diarrhoea, shock in the first days |
| Intermediate | Acalculous cholecystitis, pancreatitis | Critical illness |
| Late | Hypertrophic scar and keloid | Common in deep burns and in dark skin |
| Late | Contractures | Flexor surfaces, neck, axilla, elbow, hand, knee |
| Late | Heterotopic ossification | Elbow most commonly |
| Late | Marjolin ulcer | Squamous cell carcinoma arising in a chronic unstable burn scar |
| Late | Pruritus, chronic pain, psychological disorders | Post-traumatic stress, depression, body image problems |`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `Age and physiological state change the risk of injury, the response to it and the outcome. The principles are the same, but the thresholds and details differ.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Anatomy and physiology**: thinner skin (deeper burns from the same exposure), larger head and smaller legs (use Lund and Browder), larger surface area relative to weight (greater fluid and heat loss), smaller airway (small amounts of oedema cause obstruction), limited glycogen stores (hypoglycaemia).
- **Thresholds**: formal resuscitation from 10% TBSA; maintenance fluids with dextrose added; urine output 1–1.5 mL/kg/hour.
- **Access**: intraosseous needles when veins fail.
- **Toxic shock syndrome**: even a small scald may be followed within a few days by fever, rash, diarrhoea and vomiting, irritability and shock; it is a medical emergency needing fluids, antibiotics active against toxin-producing staphylococci and streptococci (often with clindamycin to suppress toxin), and in some protocols fresh frozen plasma or immunoglobulin.
- **Non-accidental injury** must be considered in every child with a burn. Suspicious features include delay in presentation, a history inconsistent with the injury or the child's developmental stage, changing histories, immersion scalds with clear **glove and stocking** margins and sparing of the flexures, **sparing of the buttocks** where they were pressed against the bottom of a bath ("doughnut" pattern), symmetrical burns, cigarette burns (round, uniform, about 5–10 mm across), contact burns with the shape of an object, and other injuries of different ages. Document carefully, admit for safety, and involve the paediatric and social welfare teams according to child protection procedures.
- **Growth**: scars do not grow with the child; contracture releases are often needed through childhood.`,
        },
        {
          title: `Older adults`,
          content: `Older people have thin skin with fewer adnexal structures (burns are deeper and heal slowly), reduced cardiac, respiratory and renal reserve, and frequent comorbidity and medication (beta-blockers that mask tachycardia, anticoagulants, diuretics). Burns may follow a fall, a stroke, a seizure, dementia or alcohol use, and the cause of the fall must be sought. Fluid resuscitation is more hazardous, so monitoring must be closer. Mortality for a given TBSA is much higher than in younger adults, and frank discussion of prognosis and goals of care with the family is part of good care. Early excision is still beneficial in carefully selected patients.`,
        },
        {
          title: `Pregnancy`,
          content: `Burns in pregnancy threaten two lives, and the outcome for the fetus is closely linked to the maternal burn size and maternal hypoxia or hypotension. Principles:

- Resuscitate the mother; fetal well-being depends on maternal oxygenation and perfusion. Use left lateral tilt or manual displacement of the uterus after about 20 weeks to avoid aortocaval compression.
- The physiological increase in blood volume means that a pregnant woman can lose a lot before showing signs of shock; fluid needs may be greater than the formula suggests.
- **Carbon monoxide** crosses the placenta, fetal haemoglobin binds it avidly and fetal elimination is slow; give 100% oxygen for longer, and consider hyperbaric oxygen where available for significant exposure.
- Avoid drugs harmful to the fetus; silver sulfadiazine near term carries a theoretical risk of kernicterus in the neonate, and iodine-based agents in large burns carry a theoretical risk to the fetal thyroid.
- Obstetric team involvement, fetal monitoring when the fetus is viable, and anti-D for rhesus-negative women if indicated.
- In very large burns (often quoted as over 50% TBSA) with a viable fetus, maternal deterioration and fetal loss are common, and early delivery is often considered to improve the chance of fetal survival and to ease maternal management; this is a senior multidisciplinary decision.`,
        },
      ],
    },
    {
      title: `Prognosis, Rehabilitation and Long-Term Care`,
      content: `Mortality after burns is predicted mainly by three factors: **age**, **%TBSA** and the presence of **inhalation injury**. The classical **Baux score** is age plus %TBSA. In the era when it was described, a score of 100 was close to uniformly fatal; with modern care the point of futility has moved much higher. The **revised Baux score** (Osler and colleagues, 2010) adds 17 points for inhalation injury. Other prognostic tools include the Abbreviated Burn Severity Index (ABSI), which also includes sex and full-thickness burn. These scores guide discussion and comparison of outcomes; they are not a substitute for individual clinical judgement, and in our setting, where early excision, ventilation and blood may be limited, survival at a given score is often lower than published figures from high-income centres.`,
      subsections: [
        {
          title: `Scar management and contracture prevention`,
          content: `Rehabilitation starts on the day of admission, not at discharge.

- **Positioning and splinting**: the position of comfort is the position of contracture. Burned necks are extended (no pillow), axillae abducted to about 90°, elbows and knees extended, ankles at 90°, and hands in the safe position.
- **Early mobilisation and exercise**: active and passive range of motion several times a day, including between operations.
- **Pressure garments**: custom-made garments exerting about 20–30 mmHg, worn for about 23 hours a day for 12 months or longer until the scar matures, reduce hypertrophic scarring; compliance in a hot climate is difficult and must be supported.
- **Silicone gel or sheets**, massage and moisturisers (healed burns lack sebaceous secretion, and the skin is dry and itchy).
- **Intralesional triamcinolone** for hypertrophic scars and keloids, and laser treatments where available.
- **Reconstructive surgery**: release of contractures with Z-plasties, full-thickness grafts, local flaps and tissue expansion, usually once scars have matured, unless function (eyelid closure, mouth opening, hand use) demands earlier surgery.

Hypertrophic scars are confined to the original wound, appear within weeks, and tend to improve with time; keloids extend beyond the wound, may appear later, and do not regress. Both are more common in people with dark skin and in wounds that took over 3 weeks to heal, which is another argument for early excision and grafting of deep burns.`,
        },
        {
          title: `Marjolin ulcer`,
          content: `A **Marjolin ulcer** is a malignant change, usually squamous cell carcinoma, arising in a chronic unstable scar or non-healing wound, classically an old burn scar that has repeatedly broken down for many years (latent periods of decades are typical). It is a well-recognised presentation in Nigerian surgical practice, because many deep burns heal by secondary intention without grafting. Any chronic ulcer in a burn scar with everted or rolled edges, an exophytic growth, bleeding, an offensive discharge, or enlarging inguinal or axillary nodes must be biopsied (edge biopsy, or several biopsies of a large lesion). Management is wide local excision with a margin of at least 2 cm (amputation for extensive limb lesions involving bone or joints), reconstruction, and assessment and treatment of regional nodes. Marjolin ulcers tend to behave more aggressively than ordinary cutaneous squamous cell carcinoma. Prevention is by grafting deep burns and treating unstable scars early.`,
        },
        {
          title: `Psychological and social care`,
          content: `Burn survivors suffer high rates of post-traumatic stress, depression, anxiety, sleep disturbance and body image distress. Many burns occur in people with pre-existing psychiatric illness, epilepsy or substance misuse, and some are self-inflicted, which must be addressed directly and compassionately. Children may develop behavioural problems and miss school, and families bear the financial burden of long admission. A good burn service includes psychological support, social work, school liaison, peer support and return-to-work planning, and should involve the family from the start.`,
        },
      ],
    },
    {
      title: `Burn Care in Resource-Limited Settings`,
      content: `Most of the world's burn patients are treated in hospitals without a specialist burn unit, and much of Nigeria fits that description. The principles do not change, but the methods must be adapted with thought, so that scarce resources are spent where they save most lives and function.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Prevention first**: community education about safe fuel storage, never decanting fuel near a flame, keeping children away from cooking areas and hot liquids, and first aid with cool water. Prevention is cheaper than any treatment.
- **Triage**: in mass casualty events, use TBSA, age and inhalation injury to decide who receives scarce resources; patients with unsurvivable burns deserve good analgesia, comfort and dignity.
- **Fluids**: Ringer's lactate is usually available and inexpensive; where it is not, 0.9% sodium chloride can be used with attention to acid-base balance. Oral rehydration solution is a valid option for moderate burns in alert patients. A urinary catheter and an hourly chart cost little and are the most valuable monitoring tools.
- **Weight and TBSA**: weigh every patient; use a Lund and Browder chart, not a guess.
- **Dressings**: silver sulfadiazine, honey and paraffin gauze are affordable and effective; the frequency of dressing changes can be adjusted to the supply of staff and materials. Avoid wasteful daily dressings of clean superficial burns.
- **Early excision**: limited blood and theatre time may force staged excision in smaller areas, use of tourniquets and adrenaline infiltration, and careful patient selection; even a delayed excision is better than waiting months for eschar to separate spontaneously.
- **Skin cover**: meshed autograft and, where available, amniotic membrane or preserved allograft for temporary cover.
- **Nutrition**: locally available high-calorie, high-protein feeds (blended diets through a nasogastric tube, eggs, milk, legumes) can meet needs where commercial feeds are unaffordable.
- **Infection control**: hand hygiene, clean water, cohorting of patients, limiting visitors to the wound areas, and antibiotic stewardship are achievable everywhere and reduce mortality.
- **Rehabilitation**: splints can be made from local materials (plaster, thermoplastic offcuts, padded boards), and families can be taught exercises and positioning.
- **Communication**: telephone and photographic consultation with a burn centre (with consent) supports decisions on referral and treatment.`,
        },
        {
          title: `A practical first-hour algorithm`,
          content: `1. Ensure safety; stop the burning; cool the burn for 20 minutes if within 3 hours of injury; keep the patient warm.
2. Primary survey: airway (inhalation injury, early intubation if indicated), breathing (100% oxygen, check COHb, chest escharotomy if needed), circulation (two large-bore cannulae, bloods including group and crossmatch).
3. Expose fully, roll the patient, and estimate %TBSA with the correct chart; exclude erythema.
4. Weigh the patient and record the time of injury.
5. Calculate resuscitation fluid and start Ringer's lactate; add maintenance with dextrose in children.
6. Insert a urinary catheter and start an hourly fluid chart; nasogastric tube for large burns.
7. Give intravenous morphine titrated to effect.
8. Check circumferential burns for limb and chest perfusion.
9. Secondary survey for associated injuries; AMPLE history; tetanus prophylaxis.
10. Clean and cover the wounds, document depth and extent on a chart, and decide on admission, referral or transfer.
11. Consider non-accidental injury in children and vulnerable adults, and self-harm in adults.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The zone of stasis is salvageable; hypovolaemia, infection, oedema, desiccation and hypothermia convert it to necrosis, so a burn can deepen over 48–72 hours.`,
    `Only partial-thickness and full-thickness burns are counted in %TBSA; simple erythema is excluded.`,
    `Use the Lund and Browder chart in children; the adult rule of nines overestimates the legs and underestimates the head in a child.`,
    `First aid is cool running water for 20 minutes, effective up to 3 hours after injury; never ice, and keep the patient warm.`,
    `Inhalation injury is the major added cause of death; intubate early with an uncut tube when stridor, deep facial or intraoral burns, or progressive hoarseness are present.`,
    `Pulse oximetry is falsely normal in carbon monoxide poisoning; measure carboxyhaemoglobin and give 100% oxygen.`,
    `ATLS 10th edition (unit protocol): 2 mL × kg × %TBSA of Ringer's lactate in 24 hours for adult thermal burns, 3 mL in children under 14, 4 mL in high-voltage electrical injury, half in the first 8 hours from injury; Parkland 4 mL is the historical formula it replaced.`,
    `Titrate fluid hourly to urine output: 0.5–1 mL/kg/hour in adults, 1–1.5 mL/kg/hour in children, 1–1.5 mL/kg/hour with pigmenturia or high-voltage injury.`,
    `Children need maintenance fluid with dextrose in addition to resuscitation fluid, and resuscitation from 10% TBSA.`,
    `Circumferential full-thickness burns need escharotomy when perfusion or ventilation is compromised; pulses are a late sign.`,
    `Early tangential excision and grafting of deep burns reduces infection, hypermetabolism, hospital stay and scarring.`,
    `Electrical burns: the skin wound underestimates deep muscle damage; ECG, CK, higher urine output and vigilance for compartment syndrome.`,
    `Chemical burns: copious water irrigation for prolonged periods; never neutralise; hydrofluoric acid needs calcium gluconate.`,
    `Infection is the leading cause of late death; prophylactic systemic antibiotics are not used routinely.`,
    `Any chronic ulcer in an old burn scar is a Marjolin ulcer until a biopsy proves otherwise.`,
  ],

  examTips: [
    `In a fluid calculation question, check three traps: time from injury (not arrival), exclusion of erythema from %TBSA, and maintenance fluid for children.`,
    `Examiners like the three Jackson zones; state which is salvageable and list what converts it to necrosis.`,
    `Know the clinical signs of each burn depth in a table: appearance, blanching, sensation and healing time; and state that depth is reassessed at 48–72 hours.`,
    `For inhalation injury, separate the three components (upper airway thermal, lower airway chemical, systemic CO and cyanide) and give the indications for early intubation.`,
    `When asked about escharotomy, distinguish it from fasciotomy and describe the incision lines for limbs and chest.`,
    `In the vivas, a child with a burn should always prompt a statement about non-accidental injury and toxic shock syndrome.`,
    `Know the ATLS rates the unit uses, and the historical Parkland and modified Brooke formulas they replaced; examiners reward awareness of fluid creep and abdominal compartment syndrome.`,
    `Marjolin ulcer is a favourite short case in Nigerian examinations: describe the edge, check the regional nodes, and say that the diagnosis needs a biopsy.`,
  ],

  clinicalPearls: [
    `A tube that is easy to pass in the first hour may be impossible after six hours of resuscitation; when in doubt about the airway of a facial burn, secure it early with the most experienced person available.`,
    `Roll every burned patient: the back is the most commonly missed area in TBSA estimation, and missing it leads to under-resuscitation.`,
    `A rising packed cell volume in the first 24 hours means the patient is under-resuscitated; a rising bladder pressure means you may be giving too much.`,
    `Fever and tachycardia are part of the hypermetabolic response; look for new feed intolerance, thrombocytopenia, confusion and rising fluid needs before diagnosing sepsis.`,
    `Never give intramuscular morphine to a burned patient in shock; give small intravenous doses and titrate.`,
    `In dark skin, erythema is hard to see; rely on blanching, sensation and texture to judge depth.`,
    `Suxamethonium is safe on the first day but should be avoided after that, and is clearly dangerous from about 48 hours to many months after a major burn, because of hyperkalaemia.`,
    `Haematoma under the graft is the commonest cause of graft loss; meticulous haemostasis and secure fixation matter more than the dressing chosen.`,
    `Pain far beyond the visible burn after an industrial cleaning accident suggests hydrofluoric acid; check calcium and the ECG.`,
  ],

  commonMistakes: [
    `Including areas of simple erythema in the %TBSA, which leads to over-resuscitation.`,
    `Timing the fluid calculation from arrival in hospital rather than from the time of injury.`,
    `Giving fluid boluses for every low hourly urine output, producing fluid creep, oedema and compartment syndromes.`,
    `Relying on a normal pulse oximeter reading in a patient rescued from a house fire.`,
    `Using the adult rule of nines for an infant, and forgetting dextrose-containing maintenance fluid in children.`,
    `Applying ice, or allowing traditional remedies, and failing to keep the patient warm while the burn is cooled.`,
    `Prescribing prophylactic systemic antibiotics for every burn, which selects resistant organisms without preventing wound infection.`,
    `Attempting to neutralise a chemical burn instead of irrigating with large volumes of water.`,
    `Waiting for eschar to separate on its own instead of planning early excision and grafting of deep burns.`,
    `Failing to splint and position from the first day, so that contractures develop while the wound heals.`,
  ],

  references: [
    `Herndon DN, ed. Total Burn Care. 5th ed. Edinburgh: Elsevier; 2018.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on burns.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `American Burn Association. Advanced Burn Life Support (ABLS) Provider Manual, 2018 update. Chicago: American Burn Association; 2018.`,
    `ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953–1021.`,
    `ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care, Part 2. Burns. 2018;44(7):1617–1706.`,
    `Jackson DM. The diagnosis of the depth of burning. British Journal of Surgery. 1953;40(164):588–596.`,
    `Lund CC, Browder NC. The estimation of areas of burns. Surgery, Gynecology and Obstetrics. 1944;79:352–358.`,
    `Baxter CR, Shires T. Physiological response to crystalloid resuscitation of severe burns. Annals of the New York Academy of Sciences. 1968;150(3):874–894.`,
    `Janzekovic Z. A new concept in the early excision and immediate grafting of burns. Journal of Trauma. 1970;10(12):1103–1108.`,
    `Pruitt BA Jr. Protection from excessive resuscitation: "pushing the pendulum back". Journal of Trauma. 2000;49(3):567–568.`,
    `Greenhalgh DG, Saffle JR, Holmes JH, et al. American Burn Association consensus conference to define sepsis and infection in burns. Journal of Burn Care and Research. 2007;28(6):776–790.`,
    `Osler T, Glance LG, Hosmer DW. Simplified estimates of the probability of death after burn injuries: extending and updating the Baux score. Journal of Trauma. 2010;68(3):690–697.`,
    `Herndon DN, Hart DW, Wolf SE, et al. Reversal of catabolism by beta-blockade after severe burns. New England Journal of Medicine. 2001;345(17):1223–1229.`,
    `Jeschke MG, van Baar ME, Choudhry MA, et al. Burn injury. Nature Reviews Disease Primers. 2020;6(1):11.`,
    `World Health Organization. Burns: fact sheet. Geneva: WHO; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 25-year-old man weighing 60 kg sustained flame burns from a petrol explosion at 06:00, and he arrives at 08:00 having received no fluid. He has blistered burns of the whole anterior trunk and both entire upper limbs, plus erythema of the face. Using the ATLS 10th edition rate, what hourly rate of Ringer's lactate should he receive until 14:00?`,
      options: [
        `360 mL per hour`,
        `270 mL per hour`,
        `450 mL per hour`,
        `540 mL per hour`,
        `720 mL per hour`,
      ],
      correctAnswer: 0,
      explanation: `The burned area is anterior trunk 18% plus two upper limbs 18%, giving 36%; facial erythema is excluded. ATLS gives 2 × 60 × 36 = 4,320 mL for an adult thermal burn, half (2,160 mL) in the first 8 hours from injury. Two hours have passed, so 2,160 mL is given over the remaining 6 hours, at 360 mL per hour. 270 mL per hour spreads the volume over 8 hours from arrival. 450 mL per hour wrongly counts the face as 9% (45%), 540 mL per hour uses the child rate of 3 mL, and 720 mL per hour is the historical Parkland 4 mL figure, now replaced by ATLS 2 mL for adult thermal burns.`,
    },
    {
      id: 'q2',
      question: `A 3-year-old girl pulls a pot of hot soup onto herself. On examination, her burns are moist, pink, blistered and exquisitely tender, and blanch briskly on pressure. Which description best predicts the outcome of these wounds with good dressings?`,
      options: [
        `Healing within about 10–14 days with minimal scarring`,
        `Healing within 3–5 days with no change in pigment`,
        `Healing over 3–6 weeks with a high risk of hypertrophic scar`,
        `No healing without excision and grafting`,
        `Healing only by contraction from the wound edges`,
      ],
      correctAnswer: 0,
      explanation: `Moist, blistered, painful skin with brisk capillary refill indicates a superficial partial-thickness burn: the papillary dermis and its capillary plexus survive, and the wound re-epithelialises from adnexal structures in about two weeks with little scar, although pigment change is common. Healing in 3–5 days describes an epidermal burn, which does not blister. A slow, scarring course suggests a deep dermal burn with sluggish refill and reduced sensation. Full-thickness burns, which are insensate and do not blanch, need grafting or heal by contraction.`,
    },
    {
      id: 'q3',
      question: `A 40-year-old man is rescued unconscious from a burning room. His oxygen saturation by pulse oximetry is 99% on room air, his face is mildly burned and he is confused. Which is the most appropriate next step in management?`,
      options: [
        `Reassure, as his oxygen saturation is normal, and observe`,
        `Arrange a chest radiograph to look for inhalation injury before giving oxygen`,
        `Give 28% oxygen through a Venturi mask and recheck the saturation`,
        `Give intravenous naloxone for his reduced consciousness`,
        `Give 100% oxygen by non-rebreathing mask and measure carboxyhaemoglobin`,
      ],
      correctAnswer: 4,
      explanation: `After enclosed-space smoke exposure with confusion, carbon monoxide poisoning is likely. Standard pulse oximeters read carboxyhaemoglobin as oxyhaemoglobin, so the 99% is falsely reassuring. High-flow 100% oxygen shortens the COHb half-life from about 4–5 hours to roughly 1 hour, and co-oximetry confirms the level. A normal early chest film does not exclude inhalation injury and must never delay oxygen. Low-concentration oxygen is inadequate, and naloxone does not address the probable cause of his confusion.`,
    },
    {
      id: 'q4',
      question: `A 30-year-old woman is admitted with 45% TBSA flame burns, including deep burns of the face and lips and blistering inside the mouth. Two hours after arrival her voice is becoming hoarse but she has no stridor and her saturations are normal on oxygen. What is the most appropriate airway management?`,
      options: [
        `Continue observation and intubate only if stridor develops`,
        `Early elective intubation with an uncut endotracheal tube by an experienced operator`,
        `Nebulised adrenaline and intravenous dexamethasone, then observe`,
        `Insertion of a nasopharyngeal airway and humidified oxygen`,
        `Elective tracheostomy through the burned neck under local anaesthesia`,
      ],
      correctAnswer: 1,
      explanation: `Deep facial and intraoral burns, progressive hoarseness and a large TBSA requiring heavy fluid resuscitation predict worsening upper airway oedema over the next 24–48 hours. Intubation becomes progressively harder, so the airway should be secured early, with an uncut tube because the face will swell. Waiting for stridor risks a failed airway in a grossly oedematous patient. Steroids and nebulised adrenaline do not prevent burn oedema. A nasopharyngeal airway does not protect the larynx, and tracheostomy through burned tissue is not first-line.`,
    },
    {
      id: 'q5',
      question: `A 4-year-old boy weighing 16 kg has 20% TBSA scalds. He is to receive ATLS resuscitation fluid at the child rate of 3 mL/kg/%TBSA. Which additional fluid is most important to prescribe in the first 24 hours?`,
      options: [
        `Albumin 5% from the time of admission`,
        `Additional Ringer's lactate at 1 mL/kg/%TBSA`,
        `Fresh frozen plasma 10 mL/kg`,
        `Maintenance fluid containing dextrose, about 1,250 mL over 24 hours`,
        `Oral water ad libitum to replace insensible losses`,
      ],
      correctAnswer: 3,
      explanation: `Children have small glycogen reserves and need maintenance fluid with dextrose in addition to the resuscitation formula. By Holliday and Segar, 16 kg gives 40 mL plus 12 mL, that is 52 mL per hour, about 1,250 mL per day, usually with 5% dextrose, and glucose must be monitored. Extra crystalloid adds to the oedema without preventing hypoglycaemia. Colloid and plasma are not routine in the first hours. Free water risks dangerous hyponatraemia in a small child.`,
    },
    {
      id: 'q6',
      question: `A 35-year-old man with 50% TBSA burns is being resuscitated. At the sixth hour his urine output is 15 mL per hour (weight 80 kg), his pulse is 125 per minute and his packed cell volume has risen from 42% to 52%. What is the most appropriate response?`,
      options: [
        `Increase the crystalloid infusion rate by about a third and reassess in one hour`,
        `Give furosemide 40 mg intravenously`,
        `Give a 2 L bolus of 0.9% sodium chloride over 30 minutes`,
        `Continue the current rate, because the formula volume has been calculated`,
        `Start a noradrenaline infusion`,
      ],
      correctAnswer: 0,
      explanation: `The target urine output for an 80 kg adult is about 40–80 mL per hour (0.5–1 mL/kg/hour). Low urine output, tachycardia and haemoconcentration indicate under-resuscitation, so the infusion rate is increased by roughly a third and reassessed hourly. The formula is a starting estimate, not a fixed prescription. Diuretics worsen hypovolaemia. Large boluses cause oedema and fluid creep without lasting benefit. Vasopressors are not used to correct hypovolaemia; they are considered only after adequate volume, usually with senior input.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old man has circumferential full-thickness burns of the left forearm. Eight hours after admission the hand is cool, capillary refill is slow and he complains of tingling in the fingers, though the radial pulse is still palpable. What is the most appropriate procedure?`,
      options: [
        `Elevation and repeat assessment in four hours, because the pulse is present`,
        `Fasciotomy of the forearm flexor compartment`,
        `Escharotomy along the medial and lateral midaxial lines`,
        `Immediate tangential excision and grafting of the forearm`,
        `Doppler ultrasound of the brachial artery before any intervention`,
      ],
      correctAnswer: 2,
      explanation: `Constricting circumferential eschar beneath which oedema accumulates threatens limb perfusion; paraesthesia, coolness and slow refill indicate compromise, and a palpable pulse is a late and unreliable reassurance. Escharotomy through the full thickness of eschar along the midaxial lines releases the constriction. Fasciotomy is reserved for true compartment syndrome beneath the fascia, as after electrical injury, or failure of escharotomy. Excision is not an emergency decompression. Delaying for imaging or observation risks ischaemic loss of muscle and nerve.`,
    },
    {
      id: 'q8',
      question: `A 32-year-old electrician touched an 11,000 V line. He has a small charred wound on the right palm and another on the left heel. His urine is dark brown. Which statement best guides fluid management?`,
      options: [
        `Fluid should be calculated strictly from the small skin burn area`,
        `Fluids should be restricted to prevent cerebral oedema`,
        `Urine output should be kept at 0.5 mL/kg/hour as for thermal burns`,
        `Oral fluids are sufficient because the skin burns are small`,
        `Fluid should be titrated to a higher urine output of about 1–1.5 mL/kg/hour until the urine clears`,
      ],
      correctAnswer: 4,
      explanation: `High-voltage injury causes extensive deep muscle necrosis that the small entry and exit wounds do not reflect. Dark urine indicates myoglobinuria, which risks acute kidney injury, so fluid is given above the formula estimate and titrated to a higher urine output until the pigment clears, with CK monitoring. A TBSA-based estimate underestimates needs. The standard 0.5 mL/kg/hour target is insufficient with pigmenturia. Restriction and oral fluids alone would endanger the kidneys.`,
    },
    {
      id: 'q9',
      question: `A factory worker splashed a concentrated alkaline drain cleaner on his forearm and face ten minutes ago. He arrives at the emergency department in pain. What is the most important immediate treatment?`,
      options: [
        `Application of dilute acetic acid to neutralise the alkali`,
        `Application of silver sulfadiazine cream and a dressing`,
        `Immediate excision of the burned skin in theatre`,
        `Copious irrigation with water for a prolonged period, including the eyes`,
        `Application of calcium gluconate gel`,
      ],
      correctAnswer: 3,
      explanation: `Alkalis cause liquefactive necrosis and keep penetrating until removed, so immediate, prolonged irrigation with large volumes of water (often longer than for acids, checking skin pH) is the key step, with urgent eye irrigation and ophthalmology review. Neutralisation is contraindicated because the reaction generates heat and delays irrigation. Topical antimicrobials come after decontamination. Excision is not an emergency decontamination method. Calcium gluconate is specific to hydrofluoric acid.`,
    },
    {
      id: 'q10',
      question: `A 45-year-old man has a small burn on two fingers from a rust-removing liquid used in a workshop. The skin looks only mildly reddened, but his pain is severe and out of proportion. Thirty minutes later he develops an irregular heart rhythm. Which agent is the most likely cause?`,
      options: [
        `Sulphuric acid`,
        `Hydrofluoric acid`,
        `Sodium hydroxide`,
        `White phosphorus`,
        `Phenol`,
      ],
      correctAnswer: 1,
      explanation: `Hydrofluoric acid, used in rust removal and glass etching, releases fluoride ions that penetrate deeply and bind calcium and magnesium, causing severe pain disproportionate to the visible burn and systemic hypocalcaemia and hypomagnesaemia that can provoke fatal arrhythmias even from small burns. Treatment includes irrigation, topical calcium gluconate gel and intravenous calcium. Sulphuric acid and sodium hydroxide cause visible, painful burns without this systemic effect. Phosphorus ignites in air, and phenol causes painless burns with systemic toxicity.`,
    },
    {
      id: 'q11',
      question: `A 2-year-old child is brought with scalds of both feet and lower legs. The burns have sharp, symmetrical upper margins like socks, with sparing of the skin creases at the front of both ankles. The mother says the child walked into a bowl of hot water. What is the most appropriate next step?`,
      options: [
        `Discharge home with dressings, as the burn is less than 10% TBSA`,
        `Admit the child, document findings carefully and involve the child protection team`,
        `Confront the mother and ask her to admit the injury was deliberate`,
        `Refer to the outpatient dressing clinic and review in a week`,
        `Arrange a skeletal survey only if the mother consents`,
      ],
      correctAnswer: 1,
      explanation: `Symmetrical stocking-distribution scalds with sharp tide lines and flexural sparing suggest forced immersion, a classic pattern of non-accidental injury; accidental splashes have irregular margins. The child should be admitted for safety, the burn documented and drawn, and paediatric and social welfare services involved following child protection procedures, which may include a skeletal survey. Discharge risks further harm. Confrontation is unhelpful and may lead the family to take the child away before safeguarding is complete. Investigations needed for child protection should not depend solely on parental consent.`,
    },
    {
      id: 'q12',
      question: `A 22-year-old man has 30% TBSA deep partial-thickness and full-thickness flame burns. He is resuscitated successfully and is stable on the third day. Which surgical strategy is most likely to reduce infection, length of stay and scarring?`,
      options: [
        `Daily silver sulfadiazine dressings until the eschar separates, then grafting`,
        `Delay all surgery for at least three weeks to allow demarcation`,
        `Fascial excision of all burns at one sitting regardless of blood availability`,
        `Planned early tangential excision and split-thickness grafting, staged according to blood loss`,
        `Allowing all wounds to heal by secondary intention with physiotherapy`,
      ],
      correctAnswer: 3,
      explanation: `Early tangential excision of deep burns within the first week, followed by autografting, removes the necrotic tissue that drives infection and hypermetabolism and reduces hospital stay and scarring, as shown by Janžekovič and later work. Staging excision limits blood loss in settings with scarce blood. Waiting for spontaneous eschar separation means weeks of colonised eschar, sepsis risk and hypertrophic scar. Fascial excision of everything at once risks massive haemorrhage and contour deformity. Secondary intention healing of full-thickness burns produces contractures and unstable scars.`,
    },
    {
      id: 'q13',
      question: `Five days after a split-thickness skin graft to an excised thigh burn, the dressing is taken down and most of the graft has lifted off a layer of clotted blood. What is the most likely cause of the graft loss?`,
      options: [
        `Haematoma beneath the graft`,
        `Excessive graft thickness`,
        `Use of a meshed rather than a sheet graft`,
        `Inadequate immobilisation of the donor site`,
        `Rejection of the autograft`,
      ],
      correctAnswer: 0,
      explanation: `In the first 48 hours a graft survives by plasmatic imbibition and then by inosculation with bed capillaries; anything that separates graft from bed prevents this. Haematoma or seroma beneath the graft is the commonest cause of failure, and clot under the lifted graft confirms it here. Meshing actually reduces this risk by letting fluid escape. Graft thickness and donor site care do not explain clot under the graft, and an autograft is not rejected immunologically.`,
    },
    {
      id: 'q14',
      question: `A 35-year-old woman has 40% TBSA burns and is on day 10 of admission. Her temperature has been 38.5 °C since the third day. Today her platelet count has fallen from 300 to 85 × 10⁹/L, she is newly intolerant of nasogastric feeds, and her blood glucose has risen despite stable feeding. Which conclusion is most appropriate?`,
      options: [
        `These are expected features of the hypermetabolic response and need no action`,
        `The fall in platelets is due to silver sulfadiazine and the cream should be stopped`,
        `She has heparin-induced thrombocytopenia and needs no infection screen`,
        `She should be started on parenteral nutrition and observed`,
        `She probably has sepsis and needs a full infection screen, empirical antibiotics and source control`,
      ],
      correctAnswer: 4,
      explanation: `Low-grade fever and tachycardia are expected in hypermetabolism, but new thrombocytopenia after the first days, new feed intolerance and unexplained hyperglycaemia are the burn-specific sepsis triggers in the American Burn Association consensus. She needs cultures (blood, wound, urine, sputum, line tips), empirical antibiotics guided by the local antibiogram, and source control such as excision of infected eschar. Silver sulfadiazine causes transient leucopenia rather than this picture. Heparin-induced thrombocytopenia does not explain the whole picture or remove the need to look for infection.`,
    },
    {
      id: 'q15',
      question: `A 60-year-old farmer presents with a painless, foul-smelling ulcer with raised, everted edges on the back of his knee. He had a burn at this site in childhood that healed without grafting and has repeatedly broken down. There is a firm inguinal lymph node. What is the most appropriate next step?`,
      options: [
        `Daily dressings with honey and review in a month`,
        `Split-thickness skin grafting of the ulcer`,
        `Biopsy of the ulcer edge for histology`,
        `Above-knee amputation`,
        `A course of oral antibiotics followed by review`,
      ],
      correctAnswer: 2,
      explanation: `A chronic ulcer with everted edges arising in an old unstable burn scar is a Marjolin ulcer, usually squamous cell carcinoma, until proven otherwise; the inguinal node raises the possibility of spread. Diagnosis requires tissue, so an edge biopsy (multiple if the lesion is large) comes first, followed by staging and wide excision. Dressings and antibiotics delay diagnosis. Grafting over a malignancy is inappropriate. Amputation may eventually be needed for bone or joint involvement, but not before histology.`,
    },
    {
      id: 'q16',
      question: `A 26-year-old woman who is 30 weeks pregnant is rescued from a house fire with 25% TBSA burns. She is conscious, and her carboxyhaemoglobin is 18%. Which statement best describes her management?`,
      options: [
        `Fluids should be restricted below the formula estimate to protect the fetus`,
        `Immediate caesarean section is indicated because the burn exceeds 20% TBSA`,
        `Oxygen should be stopped once maternal carboxyhaemoglobin is below 10%`,
        `She should be nursed flat on her back to allow full burn assessment`,
        `Resuscitate with left lateral uterine displacement and give 100% oxygen for longer than in a non-pregnant patient`,
      ],
      correctAnswer: 4,
      explanation: `Fetal well-being depends on maternal oxygenation and perfusion. Uterine displacement prevents aortocaval compression, and because fetal haemoglobin binds carbon monoxide avidly and fetal elimination is slow, oxygen is continued for longer, with hyperbaric oxygen considered if available. Pregnant women may need more fluid, not less. Early delivery is considered in very large burns, often over 50% TBSA, as a multidisciplinary decision, not automatically at 20%. A supine position worsens maternal hypotension.`,
    },
    {
      id: 'q17',
      question: `A 5-year-old boy with a 6% TBSA scald, managed as an outpatient, returns on the third day with fever of 39.5 °C, a diffuse red rash, diarrhoea, vomiting and cool peripheries. The wound itself looks clean. What is the most likely diagnosis?`,
      options: [
        `Viral gastroenteritis unrelated to the burn`,
        `Allergic reaction to the dressing`,
        `Toxic shock syndrome`,
        `Invasive Pseudomonas burn wound infection`,
        `Expected hypermetabolic response to the burn`,
      ],
      correctAnswer: 2,
      explanation: `Toxic shock syndrome is a recognised complication of small burns in young children, caused by toxin-producing Staphylococcus aureus or streptococci; the wound often looks unremarkable. Fever, erythematous rash, diarrhoea and vomiting and signs of shock in the first days are typical. It needs urgent fluid resuscitation and antibiotics, often including clindamycin to suppress toxin production. Gastroenteritis and dressing allergy do not explain shock. Pseudomonas infection causes visible wound changes, and a 6% burn does not produce a hypermetabolic shock state.`,
    },
    {
      id: 'q18',
      question: `A 70-kg man has 35% TBSA burns. On day 2 his resuscitation has totalled 6 mL/kg/%TBSA. His bladder pressure is 28 mmHg, his urine output has fallen, and his ventilator peak pressures are rising. What is the most likely diagnosis?`,
      options: [
        `Abdominal compartment syndrome due to fluid creep`,
        `Acute tubular necrosis from under-resuscitation`,
        `Curling ulcer with perforation`,
        `Tension pneumothorax`,
        `Acalculous cholecystitis`,
      ],
      correctAnswer: 0,
      explanation: `Large-volume resuscitation well above the calculated estimate, sustained intra-abdominal pressure over 20 mmHg, oliguria and rising airway pressures define abdominal compartment syndrome, a classic consequence of fluid creep. Management includes reducing fluids, sedation, trunk escharotomy if indicated, drainage of ascites and, if necessary, decompressive laparotomy. Acute tubular necrosis does not raise bladder pressure or airway pressures. Perforation and pneumothorax have other signs, and acalculous cholecystitis would not explain the pressures.`,
    },
    {
      id: 'q19',
      question: `On the fourth day after a 40% TBSA burn, a ventilated patient needs reintubation after accidental extubation. The anaesthetic trainee plans a rapid sequence induction. Which drug should be avoided?`,
      options: [
        `Ketamine`,
        `Suxamethonium`,
        `Rocuronium`,
        `Fentanyl`,
        `Propofol in reduced dose`,
      ],
      correctAnswer: 1,
      explanation: `After a major burn, acetylcholine receptors proliferate across the muscle membrane, and suxamethonium can cause a massive potassium efflux and cardiac arrest. It is considered safe only within the first 24 hours or so, and should be avoided from about 48 hours until many months after injury. Rocuronium in high dose is a suitable alternative for rapid sequence induction. Ketamine is useful in burns for its haemodynamic stability. Fentanyl and cautious propofol are acceptable with attention to blood pressure.`,
    },
    {
      id: 'q20',
      question: `A 30-year-old woman presents 18 hours after a kerosene burn of 25% TBSA. Her relatives have applied raw egg and palm oil to the wounds. Which statement best reflects appropriate management?`,
      options: [
        `Cooling with running water for 20 minutes should still be given`,
        `Fluid resuscitation is no longer needed because she has survived the first day`,
        `Prophylactic broad-spectrum intravenous antibiotics are mandatory`,
        `Wash off the applied substances, resuscitate according to time since injury, and reassess depth`,
        `Apply ice packs to limit progression of the zone of stasis`,
      ],
      correctAnswer: 3,
      explanation: `Traditional applications increase contamination and must be gently washed off. Resuscitation is still needed: fluid is calculated from the time of injury, giving the volume for the remainder of the first 24 hours and then second-day fluids, titrated to urine output. Depth should be reassessed because late presentation and contamination often convert burns. Cooling is beneficial only within about 3 hours of injury, and ice is always harmful. Routine prophylactic systemic antibiotics are not recommended; cultures guide treatment if infection appears.`,
    },
    {
      id: 'q21',
      question: `A 65-year-old man has 40% TBSA burns and a proven inhalation injury. According to the revised Baux score, what is his score?`,
      options: [
        `40`,
        `65`,
        `105`,
        `122`,
        `145`,
      ],
      correctAnswer: 3,
      explanation: `The classical Baux score is age plus %TBSA: 65 + 40 = 105. The revised Baux score of Osler and colleagues adds 17 points for inhalation injury, giving 122. The score helps to estimate mortality risk and to compare outcomes; it is not a decision rule by itself. 105 omits the inhalation injury. 40 and 65 are only single components. 145 adds an arbitrary 40 points instead of the correct 17.`,
    },
    {
      id: 'q22',
      question: `A 50-year-old man with 30% TBSA burns develops haematemesis and melaena on day 8 of admission. He had been kept nil by mouth for several days because of an ileus. Which measure would most likely have prevented this complication?`,
      options: [
        `Routine prophylactic systemic antibiotics`,
        `Early enteral feeding together with acid suppression`,
        `Routine high-dose intravenous corticosteroids`,
        `Avoiding a nasogastric tube`,
        `Restricting resuscitation fluid to 2 mL/kg/%TBSA`,
      ],
      correctAnswer: 1,
      explanation: `Upper gastrointestinal bleeding after a major burn suggests Curling ulcer, stress ulceration of the stomach or duodenum from splanchnic hypoperfusion and mucosal ischaemia. Early enteral feeding protects the mucosa, and acid suppression with a proton pump inhibitor or H2 antagonist is commonly given in major burns; prolonged starvation increases the risk. Antibiotics do not prevent stress ulceration. Corticosteroids increase ulcer risk. A nasogastric tube facilitates feeding. Restrictive fluids risk the hypoperfusion that causes the ulcer.`,
    },
    {
      id: 'q23',
      question: `A 24-year-old woman sustained a deep burn of the dorsum of the right hand. Which splinting position best prevents later contracture?`,
      options: [
        `Wrist flexed, fingers flexed into a fist`,
        `Wrist neutral, metacarpophalangeal joints extended, fingers straight`,
        `Wrist flexed, metacarpophalangeal joints extended, interphalangeal joints flexed`,
        `Position of comfort as chosen by the patient`,
        `Wrist extended, metacarpophalangeal joints flexed about 70–90°, interphalangeal joints extended, thumb abducted`,
      ],
      correctAnswer: 4,
      explanation: `The position of safe immobilisation keeps the collateral ligaments of the metacarpophalangeal joints at full length (flexion) and the volar plates of the interphalangeal joints stretched (extension), with the thumb web open; this prevents the claw deformity that follows dorsal hand burns. The position of comfort is the position of contracture, typically wrist and finger flexion. Extended metacarpophalangeal joints allow the collaterals to shorten and stiffen. Flexing the wrist and interphalangeal joints promotes contracture.`,
    },
    {
      id: 'q24',
      question: `A 38-year-old man has 50% TBSA flame burns. Which approach to nutrition is most appropriate in the first days of admission?`,
      options: [
        `Withhold feeding for 72 hours until resuscitation is complete`,
        `Start total parenteral nutrition on the first day as the preferred route`,
        `Begin enteral feeding by nasogastric tube within about 24 hours, with protein of 1.5–2 g/kg/day`,
        `Provide intravenous dextrose 5% alone until the burn wounds are closed`,
        `Give oral fluids only, because a high-calorie diet increases wound infection`,
      ],
      correctAnswer: 2,
      explanation: `Major burns cause a prolonged hypermetabolic and catabolic state. Early enteral feeding, ideally within 24 hours, maintains gut integrity, reduces stress ulceration and bacterial translocation, and blunts catabolism, with generous protein of about 1.5–2 g/kg/day in adults. Delaying feeds worsens muscle loss and ileus. Parenteral nutrition is reserved for patients who cannot be fed enterally because of its infective and metabolic complications. Dextrose alone supplies no protein, and undernutrition increases, rather than reduces, infection.`,
    },
    {
      id: 'q25',
      question: `A 2-year-old child has scald burns to the face, the front of the chest and abdomen, and the front of both arms. Which method is most accurate for estimating the burn size in this child?`,
      options: [
        `The Lund and Browder chart`,
        `The adult rule of nines`,
        `The examiner's palm as 1% of the child's body surface`,
        `Visual estimation by the most senior doctor present`,
        `Counting erythematous areas as half their surface area`,
      ],
      correctAnswer: 0,
      explanation: `The Lund and Browder chart adjusts the proportions of the head, thighs and legs for age and is the most accurate bedside method in children, whose heads are proportionally larger and legs smaller than adults'. The adult rule of nines is inaccurate in young children. The palm method uses the patient's palm, not the examiner's, and is best for small or scattered burns. Unstructured visual estimates are often wrong, even by experienced staff, and erythema is excluded from the TBSA entirely.`,
    },
  ],
};

export default article;
