import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Burns: Assessment, Resuscitation and Management`,

  overview: `A burn is injury to the skin or other tissues caused by heat, cold, electricity, chemicals, friction or radiation. It is one of the few injuries in surgery where a single event sets off a cascade that touches every organ system: the skin barrier is lost, capillaries leak throughout the body, the patient becomes hypermetabolic and immunosuppressed, and the wound that remains becomes the gateway for sepsis. The outcome of a major burn is decided in two time windows. The first is the first 24–48 hours, when correct first aid, airway protection and fluid resuscitation prevent burn shock and early death. The second is the following weeks, when early wound closure, nutrition, infection control and rehabilitation decide whether the patient survives and, if so, with what function and appearance.

Burns are a disease of poverty. The World Health Organization estimates that about 180,000 people die from burns every year, and the great majority of these deaths occur in low- and middle-income countries. In Nigeria and across West Africa the typical patients are children scalded by hot water, soup or pap in the home; young adults burnt by flame from kerosene stoves, adulterated kerosene, cooking gas cylinders, stored petrol and illegal fuel scooping; victims of petrol tanker explosions and pipeline fires that may injure dozens at once; people with epilepsy who fall into open fires; and victims of assault with acid or petrol. Many arrive late, after traditional remedies have been applied to the wound, with no prehospital fluid and no record of the time of injury. Burn beds, blood, skin bank tissue and intensive care are scarce.

This lecture follows the burnt patient from the scene to rehabilitation. It begins with definitions, epidemiology and the applied anatomy and physiology of the skin, then explains the local and systemic pathophysiology of burn injury. It covers the assessment of burn size and depth with the classification systems used in examinations, first aid, the primary survey with special attention to inhalation injury and carbon monoxide poisoning, and fluid resuscitation in detail, including the formulae, monitoring, fluid creep and the failing resuscitation. Later sections deal with criteria for referral, the burn wound and its dressings, escharotomy, excision and grafting, electrical and chemical burns, nutrition and the hypermetabolic response, infection and sepsis, complications, rehabilitation and scar management, special groups, prognosis and practice in resource-limited settings. The core is pitched at the final MBBS examination; the advanced material, marked as such, is what a senior registrar is expected to discuss in the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Describe the anatomy and functions of the skin and explain the local (Jackson's zones) and systemic pathophysiology of burn injury, including burn shock and the hypermetabolic response.`,
    `Estimate the total body surface area burnt using the rule of nines, the palm method and the Lund and Browder chart, adjusting correctly for children.`,
    `Classify burns by depth using clinical signs, and predict healing time and the need for surgery for each depth.`,
    `Carry out first aid and a structured primary survey in a burnt patient, recognising inhalation injury, carbon monoxide and cyanide poisoning, and the indications for early intubation and escharotomy.`,
    `Calculate, prescribe and titrate fluid resuscitation using the ATLS 10th edition rates (the unit protocol), knowing the historical Parkland and modified Brooke formulae, including paediatric maintenance fluid, and recognise under-resuscitation and fluid creep.`,
    `State the criteria for referral to a burns centre and the principles of burn wound care, topical antimicrobials, early excision and skin grafting.`,
    `Outline the specific management of electrical, chemical (including hydrofluoric acid) and inhalation injuries.`,
    `Recognise and manage the early and late complications of burns, including sepsis, compartment syndromes, hypertrophic scarring, contractures and Marjolin's ulcer.`,
    `Adapt burn care to children, the elderly and pregnant women, and to practice in resource-limited settings in Nigeria.`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `A **burn** is coagulative destruction of the skin and underlying tissues by an external agent. The agents are thermal (flame, scald, contact, flash), electrical (low voltage, high voltage, lightning), chemical (acids, alkalis, organic compounds), radiation (ultraviolet, ionising) and cold (frostbite). Friction injuries, such as road rash after a motorcycle crash, behave like burns and are managed in the same way.

A **major burn** is one that provokes a systemic response large enough to need intravenous fluid resuscitation and specialist care. In adults this is classically above 15–20% total body surface area (TBSA) of partial or full thickness burn, and in children above 10%. Burns of any size become serious when they involve the airway, the face, hands, feet, perineum or major joints, when they are circumferential, or when they occur in the very young, the elderly or patients with significant comorbidity.`,
      subsections: [
        {
          title: `The global burden`,
          content: `- Burns cause an estimated 180,000 deaths a year worldwide (WHO), most of them in low- and middle-income countries in Africa and South-East Asia.
- Non-fatal burns are a leading cause of morbidity: prolonged hospital stay, disfigurement, disability, stigma and lost schooling or income.
- Mortality from burns of a given size has fallen steeply in high-income countries over the last five decades, largely because of better resuscitation, early excision and grafting, and critical care. Patients with burns that were uniformly fatal in the 1950s now survive in specialist centres.
- The same improvement has not reached most of sub-Saharan Africa, where a burn of 40% TBSA in an adult still carries a very high mortality in many units.`,
        },
        {
          title: `Burns in Nigeria and West Africa`,
          content: `Nigerian hospital series consistently describe the same pattern, although figures vary between centres:

- **Children** (especially under five) are mostly **scalded** in the kitchen or bathroom, often by hot water, soup, pap or tea pulled down from a low stove or spilt during bathing.
- **Adults** are mostly burnt by **flame**: kerosene stove explosions (adulterated kerosene was a notorious cause), cooking gas cylinder leaks, petrol stored in the home during fuel scarcity, fuel scooping from leaking pipelines and overturned tankers, and road traffic crashes with fire.
- **Mass casualty incidents** are a recurring feature: petrol tanker explosions and pipeline fires have injured and killed hundreds at a time, overwhelming local hospitals.
- **Epilepsy** is an important risk factor; patients fall into open cooking fires during a seizure and sustain deep burns of the face and hands.
- **Assault** with acid or petrol, often in domestic or relationship disputes, causes deep burns of the face, eyes and upper body.
- **Electrical** burns occur in electricians, people who tamper with power lines and children who touch exposed wiring.
- Late presentation, prior application of traditional remedies (palm oil, raw egg, toothpaste, herbal mixtures, cow dung), cost of care paid out of pocket, and limited access to blood and intensive care all worsen outcomes.`,
        },
        {
          title: `Aetiology and its clinical significance`,
          content: `| Agent | Typical patient | Usual depth | Special concerns |
|---|---|---|---|
| Scald (water, soup, tea) | Child, elderly | Superficial to deep dermal | Non-accidental injury in children |
| Flame | Adult, epileptic, mass casualty | Deep dermal to full thickness | Inhalation injury, other trauma |
| Flash (gas, petrol vapour) | Adult | Superficial, face and hands | Airway oedema, corneal injury |
| Contact (hot metal, exhaust pipe) | Motorcyclist, child | Deep, small area | Often underestimated |
| Electrical | Electrician, child | Deep, hidden muscle injury | Arrhythmia, rhabdomyolysis, compartment syndrome |
| Chemical | Industrial worker, assault | Progressive until removed | Systemic toxicity, eye injury |
| Radiation | Radiotherapy patient | Variable, delayed | Poor healing of irradiated tissue |`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology of the Skin`,
      content: `The skin is the largest organ of the body, about 1.5–2.0 square metres in an adult. Its thickness varies from under 1 mm on the eyelids to several millimetres on the back, palms and soles. Skin is thin in infants and the elderly, so a given heat exposure produces a deeper burn at the extremes of age.`,
      subsections: [
        {
          title: `Layers of the skin`,
          content: `- **Epidermis:** a stratified squamous keratinised epithelium with no blood vessels. The basal layer contains the dividing keratinocytes, melanocytes and Langerhans cells. It provides the barrier to water loss and infection.
- **Dermis:** the papillary dermis (thin, loose, highly vascular) and the reticular dermis (thick, dense collagen and elastin) give skin its strength and elasticity. The dermis contains the blood vessels, sensory nerve endings and the **epidermal appendages**: hair follicles, sweat glands and sebaceous glands.
- **Subcutaneous fat** lies beneath the dermis and contains the deepest parts of the hair follicles.

The epidermal appendages are lined by epithelium that extends deep into the dermis. When the surface epidermis is destroyed, keratinocytes migrate out of surviving appendages and resurface the wound. This is why burn depth determines healing: the deeper the burn, the fewer appendages survive and the slower and poorer the healing.`,
        },
        {
          title: `Functions lost in a burn`,
          content: `| Function | Consequence of loss |
|---|---|
| Barrier to water and heat loss | Large evaporative water loss, hypothermia |
| Barrier to microorganisms | Wound colonisation, invasive infection, sepsis |
| Thermoregulation | Hypothermia early, raised resting temperature later |
| Sensation | Painless full thickness wounds, risk of further injury |
| Immunological surveillance | Local and systemic immunosuppression |
| Vitamin D synthesis | Deficiency in long-stay patients |
| Appearance and communication | Disfigurement, psychological morbidity, stigma |`,
        },
      ],
    },
    {
      title: `Pathophysiology of Burn Injury`,
      content: `The damage done by heat depends on temperature and duration of contact. Skin tolerates temperatures up to about 44°C for long periods; above this, the time needed to cause injury falls steeply: at about 60°C a few seconds of contact can cause a deep burn, and at about 70°C epidermal necrosis is almost instantaneous. Hot liquids that are thick (soup, oil, pap) stay in contact longer and burn deeper than water. Tissue continues to heat after the source is removed, which is the basis for cooling as first aid.`,
      subsections: [
        {
          title: `Local response: Jackson's zones`,
          content: `Jackson (1953) described three concentric zones in a burn wound:

| Zone | Pathology | Fate |
|---|---|---|
| Coagulation (centre) | Irreversible protein coagulation and cell death | Necrosis; must be excised or separates as eschar |
| Stasis (ischaemia) | Reduced perfusion, microthrombi, oedema; cells viable | Salvageable; may progress to necrosis over 48–72 hours |
| Hyperaemia (outermost) | Vasodilatation from inflammation; little cell injury | Recovers unless severe sepsis or hypoperfusion |

The zone of stasis is the target of early management. Hypotension, inadequate resuscitation, oedema, infection, desiccation and pressure all convert it to necrosis, so a burn can become deeper over the first two to three days. Cooling, adequate (not excessive) fluid, elevation and appropriate dressings help preserve it. This is why burn depth assessed on admission must be re-assessed at 48–72 hours.`,
        },
        {
          title: `Systemic response and burn shock`,
          content: `When the burn exceeds about 20–30% TBSA, inflammatory mediators (histamine, prostaglandins, thromboxane, bradykinin, leukotrienes, cytokines, oxygen free radicals) released from the wound cause **generalised capillary leak**, including in unburnt tissue. Plasma water, electrolytes and protein move into the interstitium. Burn shock is therefore a mixed picture:

- **Hypovolaemia** from loss of intravascular volume into the tissues and from evaporation through the wound. The leak is greatest in the first 8–12 hours and largely resolves by 18–24 hours.
- **Myocardial depression** from circulating mediators, reducing cardiac output early.
- **Raised systemic vascular resistance** from catecholamines, angiotensin and vasopressin, then later a hyperdynamic vasodilated state.
- **Haemoconcentration** with a rising haematocrit if resuscitation is inadequate; red cells are also destroyed directly by heat, so anaemia appears later.
- **Oedema** in burnt and unburnt tissue, causing airway swelling, raised compartment pressures and, with excessive fluid, abdominal compartment syndrome.`,
        },
        {
          title: `Hypermetabolism and immune effects`,
          content: `After the resuscitation phase, major burns produce the most intense hypermetabolic state seen in medicine (advanced):

- Resting energy expenditure may rise to well above normal, driven by catecholamines, cortisol, glucagon and inflammatory cytokines. The response can persist for a year or more after a large burn.
- Features: tachycardia, raised core temperature (a resetting of the hypothalamic set point, not necessarily infection), muscle protein breakdown, lipolysis, insulin resistance with hyperglycaemia, and loss of lean body mass that delays healing and impairs immunity.
- **Immunosuppression:** loss of the skin barrier, impaired neutrophil chemotaxis and killing, reduced cell-mediated immunity and gut barrier failure with bacterial translocation predispose to infection.
- Other organ effects: stress (Curling's) ulceration of the stomach and duodenum, acute kidney injury from hypovolaemia, myoglobin or haemoglobin, acute respiratory distress syndrome, hepatic dysfunction, and a hypercoagulable state with venous thromboembolism.`,
        },
      ],
    },
    {
      title: `Assessing Burn Size and Depth`,
      content: `Burn size is expressed as the percentage of total body surface area with **partial or full thickness** burn. **Simple erythema (superficial epidermal burn) is not counted**, because it causes no significant fluid shift; including it is a common cause of over-resuscitation. Size drives the fluid formula, the decision to refer, nutritional needs and prognosis, so it must be measured, not guessed. Errors are common in both directions: inexperienced assessors tend to overestimate small burns and underestimate large ones.`,
      subsections: [
        {
          title: `The rule of nines (Wallace)`,
          content: `| Region | Adult % | Infant % (approximate) |
|---|---|---|
| Head and neck | 9 | 18 |
| Each upper limb | 9 | 9 |
| Anterior trunk | 18 | 18 |
| Posterior trunk | 18 | 18 |
| Each lower limb | 18 | 14 |
| Perineum and genitalia | 1 | 1 |
| Total | 100 | 100 (approximately) |

The rule of nines is quick and reasonable for adults with large burns. It is **inaccurate in children**, whose heads are proportionately larger and lower limbs smaller. For each year of age after infancy, the head loses about 1% and the legs gain about 0.5% each, reaching adult proportions at around ten years of age.`,
        },
        {
          title: `The palm method`,
          content: `The area of the patient's palm **including the fingers** is approximately 1% of that patient's TBSA (the palm alone is closer to 0.5%). It is useful for small or scattered burns, and for very large burns it is easier to measure the unburnt skin and subtract from 100. Always use the patient's hand, not the examiner's.`,
        },
        {
          title: `The Lund and Browder chart`,
          content: `The Lund and Browder chart (1944) divides the body into smaller regions and adjusts the percentage for the head, thighs and lower legs according to age. It is the most accurate clinical method and **should be used for all children and for any burn where precision matters**. The burns are drawn on the chart with partial and full thickness areas shaded differently, and the totals are added up. Serial charts document progression. Digital and smartphone applications based on the same principle are increasingly used and improve consistency.

| Area | Birth | 1 year | 5 years | 10 years | Adult |
|---|---|---|---|---|---|
| Half of head | 9.5 | 8.5 | 6.5 | 5.5 | 3.5 |
| Half of one thigh | 2.75 | 3.25 | 4 | 4.5 | 4.75 |
| Half of one lower leg | 2.5 | 2.5 | 2.75 | 3 | 3.5 |

The "half" values refer to the anterior or posterior surface of the region, which is how the chart is laid out.`,
        },
        {
          title: `Burn depth and why it matters`,
          content: `Depth determines whether a burn will heal by itself, how long it will take and whether it will scar. The older "degree" terminology is still used in examinations and by many clinicians, but the descriptive terms below are preferred because they predict management.`,
        },
        {
          title: `Classification of burn depth`,
          content: `| Depth (older term) | Layers involved | Appearance | Blisters | Capillary refill | Sensation | Healing |
|---|---|---|---|---|---|---|
| Epidermal (first degree) | Epidermis only | Red, dry | No | Brisk | Painful | 5–7 days, no scar |
| Superficial dermal (superficial second degree) | Epidermis and papillary dermis | Pale pink, moist | Yes | Present, brisk | Very painful | 10–14 days, minimal scar |
| Mid dermal | Into the reticular dermis | Dark pink | Often | Sluggish | Reduced | 2–3 weeks, variable scar |
| Deep dermal (deep second degree) | Deep reticular dermis | Blotchy red or white, fixed staining | Sometimes | Absent or very slow | Dull or absent | Over 3 weeks, hypertrophic scar likely; usually graft |
| Full thickness (third degree) | Whole dermis | White, waxy, brown or black leathery eschar; thrombosed veins | No | Absent | Absent (painless) | Only from edges; needs excision and graft |
| Fourth degree | Fat, muscle, tendon, bone | Charred, exposed deep structures | No | Absent | Absent | Needs debridement, flaps or amputation |`,
        },
        {
          title: `Clinical tests and their limitations`,
          content: `- **Appearance and blisters:** blisters indicate at least a partial thickness burn. Deroof blisters to assess the base.
- **Capillary refill:** press the wound with a gloved finger or the blunt end of a pen. Brisk refill suggests superficial injury; **fixed staining** (red that does not blanch) indicates destroyed dermal capillaries and a deep burn.
- **Sensation:** pinprick sensation is preserved in superficial burns and lost in full thickness burns, but this test is unreliable in the confused or intubated patient.
- **Hair pull:** hairs that pull out easily and painlessly suggest destruction of follicles and a deep burn.
- Clinical assessment by an experienced surgeon is about two-thirds to three-quarters accurate for intermediate depth burns. Many burns are mixed, and most change over the first 48–72 hours as the zone of stasis declares itself.
- **Laser Doppler imaging** (advanced) measures dermal perfusion between 48 hours and 5 days after injury and predicts healing time more accurately than clinical judgement; it is used in specialist centres but is not widely available in Nigeria.
- The practical rule: **a burn that has not healed by about 2–3 weeks should be grafted**, because healing beyond that time is associated with a high rate of hypertrophic scarring, especially in dark skin.`,
        },
      ],
    },
    {
      title: `First Aid and Prehospital Care`,
      content: `Good first aid reduces burn depth, pain and the need for surgery. Poor first aid (ice, butter, palm oil, toothpaste, herbal pastes) delays assessment, contaminates the wound and may deepen it. Public education on first aid is one of the most cost-effective burn interventions in Nigeria.`,
      subsections: [
        {
          title: `The sequence at the scene`,
          content: `1. Ensure the rescuer's safety: switch off electricity at the source, ventilate gas, use gloves for chemicals.
2. Stop the burning process: "stop, drop and roll" for burning clothing, or smother with a blanket; remove smouldering clothing and jewellery (rings, bangles, watches) before swelling makes this impossible.
3. Cool the burn with **cool running tap water (about 15°C, range 8–25°C) for 20 minutes**. Cooling is beneficial if started within about 3 hours of injury. Do not use ice or iced water, which cause vasoconstriction and deepen the burn.
4. Keep the patient warm while cooling the wound: cool the burn, warm the patient. Large burns, especially in children, can cause hypothermia during prolonged cooling; limit cooling to the burnt area and stop if the patient shivers.
5. Cover the burn loosely with clean cling film (laid on, not wrapped circumferentially) or a clean dry sheet. Cling film is cheap, non-adherent and lets the wound be seen.
6. For chemical burns, brush off dry powder and irrigate copiously with water.
7. Give oral or intravenous analgesia, elevate burnt limbs, and transfer with a note of the time of injury, first aid given and any fluid already received.`,
        },
      ],
    },
    {
      title: `Primary Survey and Inhalation Injury`,
      content: `A burn patient is a trauma patient. The burn is obvious and distracting, but the patient may also have fallen, jumped from a building, been in a vehicle crash or been caught in an explosion. Follow the ABCDE approach of Advanced Trauma Life Support (ATLS), and treat life-threatening injuries before the burn itself. Burn shock takes hours to develop; **a patient who is hypotensive within the first hour of a burn is bleeding from another injury until proven otherwise**.`,
      subsections: [
        {
          title: `ABCDE in the burnt patient`,
          content: `- **Airway with cervical spine protection:** look for the features of inhalation injury below. Give 100% oxygen through a non-rebreathing mask to all patients with significant burns or smoke exposure.
- **Breathing:** circumferential full thickness burns of the chest or abdomen can restrict chest wall movement and require escharotomy. Consider carbon monoxide poisoning, cyanide poisoning and blast lung.
- **Circulation:** insert two large-bore cannulae, through unburnt skin if possible (through burnt skin if necessary; use intraosseous access in children if venous access fails). Take blood for full blood count, urea and electrolytes, glucose, group and cross-match, carboxyhaemoglobin, arterial blood gas and lactate. Check circulation in circumferentially burnt limbs.
- **Disability:** assess consciousness; confusion suggests hypoxia, carbon monoxide or cyanide poisoning, or head injury, not the burn itself. Check pupils and blood glucose.
- **Exposure with environmental control:** remove all clothing and jewellery, log-roll to examine the back, estimate TBSA and depth, then keep the patient warm.`,
        },
        {
          title: `Recognising inhalation injury`,
          content: `Inhalation injury is a major determinant of mortality and markedly increases fluid requirements. It has three components that often coexist:

1. Thermal injury above the vocal cords, causing rapidly progressive oedema of the supraglottic airway (heat is largely dissipated before it reaches the lower airway, except with steam).
2. Chemical injury below the cords from products of combustion (aldehydes, sulphur and nitrogen oxides, ammonia, hydrogen chloride), causing tracheobronchitis, mucosal sloughing, cast formation, small-airway obstruction and pneumonia.
3. Systemic toxicity from carbon monoxide and hydrogen cyanide.

Suspect inhalation injury with any of the following:

- Burn in an enclosed space, or a history of decreased consciousness at the scene
- Deep burns of the face, neck or upper chest; singed nasal hair or eyebrows
- Soot in the mouth or nose, or carbonaceous sputum
- Hoarse voice, stridor, brassy cough, drooling or difficulty swallowing
- Swelling of the lips, tongue or oropharynx
- Wheeze, tachypnoea or hypoxia

Fibreoptic bronchoscopy confirms and grades lower airway injury (advanced). A normal initial chest radiograph does not exclude it.`,
        },
        {
          title: `Indications for early intubation`,
          content: `Oedema increases over the first 24–48 hours, especially as fluid is given, so an airway that is merely threatened on arrival may become impossible to secure later. Intubate early, with an uncut endotracheal tube (facial swelling will make a cut tube too short) of adequate size (ideally 7.5–8.0 mm internal diameter in an adult to allow bronchoscopy and toilet):

- Stridor, hoarseness with respiratory distress, or signs of airway obstruction
- Extensive deep burns of the face and neck, or swelling of the oropharynx
- Reduced consciousness with inability to protect the airway (GCS 8 or less)
- Respiratory failure or severe hypoxia
- Large burns (commonly above about 40% TBSA) where massive resuscitation will cause generalised oedema
- Need for a long transfer to a burns centre when the airway is at risk

Suxamethonium may be used for intubation in the first 24 hours; after about 48 hours it is avoided because of the risk of severe hyperkalaemia from proliferation of extrajunctional acetylcholine receptors, a risk that persists for many months.`,
        },
        {
          title: `Carbon monoxide and cyanide poisoning`,
          content: `**Carbon monoxide (CO)** binds haemoglobin with about 200–250 times the affinity of oxygen, shifts the oxygen dissociation curve to the left and inhibits cytochrome oxidase.

- Pulse oximetry reads **falsely normal**, because it cannot distinguish carboxyhaemoglobin from oxyhaemoglobin; measure carboxyhaemoglobin by co-oximetry on a blood gas sample.
- The "cherry red" skin is a late and unreliable sign.
- Symptoms correlate loosely with level: headache and nausea at lower levels, confusion and collapse at higher levels, coma, seizures and death at the highest.
- Treatment is **100% oxygen** by tight-fitting mask or endotracheal tube, which shortens the half-life of carboxyhaemoglobin from about 4–5 hours on room air to roughly 40–80 minutes. Hyperbaric oxygen shortens it further, but its role in burn patients is controversial and transfer to a chamber is rarely practical or safe.
- The carboxyhaemoglobin measured in hospital underestimates the peak level if the patient received oxygen in transit.

**Hydrogen cyanide** is released when plastics, foam, wool and silk burn. It blocks cytochrome oxidase and causes cellular hypoxia despite adequate oxygen delivery. Suspect it in a patient from an enclosed-space fire with unexplained severe lactic acidosis (lactate persistently above about 8 mmol/L), reduced consciousness and cardiovascular instability. The preferred antidote is **hydroxocobalamin 5 g intravenously over 15 minutes in adults (70 mg/kg in children)**, which may be repeated once; it turns urine and skin red and interferes with some laboratory tests. Older antidotes (sodium nitrite and sodium thiosulphate) are alternatives where hydroxocobalamin is not available, but nitrites worsen oxygen delivery in a patient who also has carbon monoxide poisoning.`,
        },
      ],
    },
    {
      title: `Fluid Resuscitation`,
      content: `Fluid resuscitation aims to maintain tissue perfusion through the period of capillary leak while giving the least fluid needed, so that the zone of stasis is preserved and organs are protected without causing oedema-related complications. Formal intravenous resuscitation is indicated for burns above about **15% TBSA in adults and 10% in children** in UK practice (ATLS uses 20% for adults); smaller burns can usually be managed with oral fluids. All formulae calculate from **the time of injury, not the time of arrival**, and all give only a starting estimate that must be titrated to the patient's response.`,
      subsections: [
        {
          title: `The formulae`,
          content: `| Formula | First 24 hours | Fluid | Notes |
|---|---|---|---|
| Parkland (Baxter), historical | 4 mL × kg × %TBSA | Crystalloid (Hartmann's or Ringer's lactate) | Half in first 8 hours from injury, half in next 16 hours; replaced by ATLS 2 mL for adult thermal burns |
| Modified Brooke | 2 mL × kg × %TBSA | Ringer's lactate | Adopted by many US centres to limit over-resuscitation |
| ATLS (10th edition): **unit protocol** | 2 mL × kg × %TBSA adults; 3 mL × kg × %TBSA children under 14 (or 30 kg or less when the age is unknown) | Ringer's lactate | 4 mL × kg × %TBSA for high-voltage electrical injury; half in first 8 hours from injury |
| Muir and Barclay | 0.5 mL × kg × %TBSA per period | Colloid (plasma) | Six periods (4, 4, 4, 6, 6, 12 hours); historical UK formula |

The unit protocol is **ATLS 10th edition**. The **Parkland formula** (4 mL for every thermal burn) is the historical formula, now replaced by ATLS 2 mL for adult thermal burns because it led to over-resuscitation (fluid creep); know it, but do not use it to prescribe. In the second 24 hours capillary integrity returns; crystalloid is reduced, maintenance fluid is given, and colloid (albumin or plasma) may be added to restore oncotic pressure.

A worked example: a 70 kg man with a 40% TBSA thermal burn presents 2 hours after injury. ATLS gives 2 × 70 × 40 = 5,600 mL in the first 24 hours. Half (2,800 mL) is due in the first 8 hours from injury, but 2 hours have passed, so 2,800 mL is given over the remaining 6 hours (about 467 mL/hour), less any fluid already received. The remaining 2,800 mL is given over the following 16 hours (175 mL/hour). (The historical Parkland formula would have given 11,200 mL.) These rates are then adjusted hourly to urine output.`,
        },
        {
          title: `Children need maintenance fluid as well`,
          content: `Children have a larger surface area relative to weight, smaller glycogen reserves and a greater risk of hypoglycaemia. In addition to the resuscitation volume (ATLS 3 mL × kg × %TBSA for children under 14, the unit protocol), give **maintenance fluid containing glucose**, calculated by the Holliday–Segar method:

| Body weight | Maintenance rate |
|---|---|
| First 10 kg | 4 mL/kg/hour |
| Second 10 kg | Add 2 mL/kg/hour |
| Each kg above 20 kg | Add 1 mL/kg/hour |

For example, a 20 kg child needs 40 + 20 = 60 mL/hour of maintenance (for instance 0.9% saline with 5% glucose, or a balanced solution with glucose, according to local protocol) in addition to the resuscitation volume. Monitor blood glucose and sodium regularly; hyponatraemia from hypotonic fluid is dangerous in children.`,
        },
        {
          title: `Monitoring and titration`,
          content: `**Urine output is the primary end point.** Insert a urinary catheter and measure output hourly.

| Patient | Target urine output |
|---|---|
| Adult | 0.5–1 mL/kg/hour (about 35–70 mL/hour for a 70 kg adult) |
| Child under 14 (or 30 kg or less when the age is unknown) | 1–1.5 mL/kg/hour |
| Myoglobinuria or haemoglobinuria (dark urine), or high-voltage electrical injury | 1–1.5 mL/kg/hour in adults until urine clears |

- If urine output falls below target for two consecutive hours, increase the infusion rate by about a third; if it is well above target, reduce by about a third. Avoid boluses unless the patient is hypotensive.
- Other signs: heart rate (tachycardia is expected from pain and catecholamines, so it is a poor guide alone), blood pressure, capillary refill in unburnt skin, mental state, lactate and base deficit, and haematocrit.
- In the large burn, invasive arterial monitoring and, in intensive care, cardiac output monitoring may help, although targeting "normal" preload values tends to produce over-resuscitation.
- **Diuretics are not used** to increase urine output during resuscitation (except mannitol in selected cases of pigment nephropathy), because they make urine output an unreliable guide to perfusion.
- Patients who need more fluid than predicted include those with inhalation injury, high-voltage electrical injury, delayed resuscitation, very large or deep burns, alcohol or drug intoxication, and children.`,
        },
        {
          title: `Fluid creep and over-resuscitation`,
          content: `Over the last three decades many burn units have found that patients receive far more fluid than the Parkland formula predicts, a phenomenon Pruitt called **fluid creep**. Causes include generous opioid use (which causes vasodilatation), failure to turn infusions down when urine output is high, targeting excessive urine output and the practice of giving boluses.

Consequences of over-resuscitation:

- Worsening airway and facial oedema, pulmonary oedema and prolonged ventilation
- **Abdominal compartment syndrome:** sustained intra-abdominal pressure above 20 mmHg (measured through the bladder catheter) with new organ dysfunction, presenting as falling urine output, rising airway pressures and hypotension. Risk rises steeply when resuscitation volume in the first 24 hours exceeds about 250 mL/kg (the "Ivy index").
- **Extremity compartment syndrome** in burnt and even unburnt limbs
- Orbital compartment syndrome with raised intraocular pressure
- Conversion of partial thickness burns to full thickness, and graft failure

Strategies to limit fluid creep include nurse-driven protocols that reduce as well as increase infusion rates, **albumin "rescue"** (introducing 5% albumin when the projected 24-hour volume exceeds about 6 mL/kg/%TBSA, a practice supported by observational data though trials are limited), opioid-sparing analgesia and close monitoring of bladder pressure. Remember that under-resuscitation (acute kidney injury, burn wound conversion, multiple organ failure) remains the commoner problem in many Nigerian hospitals, where patients present late with no fluid given in the first hours.`,
        },
      ],
    },
    {
      title: `Secondary Survey, Investigations and Referral`,
      content: `After the primary survey and the start of resuscitation, take a full history and examine the patient from head to toe. The history should cover the time and mechanism of injury, enclosed space, explosion or fall, duration of exposure, first aid given, tetanus status, comorbidities (epilepsy, diabetes, cardiac and renal disease), medication, allergies and, in children, whether the story is consistent with the injury.`,
      subsections: [
        {
          title: `Baseline investigations and interpretation`,
          content: `| Investigation | Reason | Interpretation |
|---|---|---|
| Full blood count | Baseline; haemoconcentration | Rising haematocrit early suggests under-resuscitation |
| Urea, creatinine, electrolytes | Renal function; sodium and potassium | Hyperkalaemia with tissue necrosis or rhabdomyolysis |
| Blood glucose | Stress hyperglycaemia; hypoglycaemia in children | Check repeatedly in children |
| Arterial blood gas with lactate | Perfusion, ventilation | Persistent lactic acidosis: under-resuscitation or cyanide |
| Carboxyhaemoglobin | CO poisoning | Underestimates peak if oxygen given in transit |
| Group and cross-match | Excision surgery causes major blood loss | Reserve blood early |
| Creatine kinase, urine myoglobin | Electrical and crush injury | Dark urine with positive dipstick for blood but no red cells |
| ECG | Electrical injury, older patients | Arrhythmia, ischaemia |
| Chest radiograph | Baseline, tube position, other trauma | Often normal early in inhalation injury |
| Pregnancy test | Women of reproductive age | Alters fluid targets and monitoring |
| Wound swabs | Baseline flora and surveillance | Colonisation is not infection |`,
        },
        {
          title: `Criteria for referral to a burns centre`,
          content: `Referral criteria differ slightly between guidelines (the American Burn Association, the British National Burn Care Referral Guidance and the ISBI guidelines), but share the same principles. Refer or discuss:

- Size thresholds differ most between guidelines. The American Burn Association advises referral for partial thickness burns of 10% TBSA or more and for any full thickness burn; the UK National Burn Care Referral Guidance uses much lower thresholds for discussion with a burn service (roughly 2% TBSA in children and 3% in adults, and all full thickness burns). Know the guidance used in your own region.
- Burns of the face, hands, feet, genitalia, perineum or major joints
- Circumferential burns of the limbs, chest or neck
- Inhalation injury, whatever the size of the skin burn
- Electrical burns (including lightning) and chemical burns
- Burns in the very young or elderly, in pregnancy, or with significant comorbidity
- Burns with concomitant trauma
- Suspected non-accidental injury
- Any burn that has not healed by about 2 weeks

In practice in many Nigerian states, the "burns centre" is the plastic surgery unit of the nearest teaching or federal medical centre. Stabilise before transfer: secure the airway if it is at risk, start fluids, insert a urinary catheter, give analgesia, perform escharotomy if needed, cover the wound with cling film and send full documentation including fluid charts and a Lund and Browder chart.`,
        },
      ],
    },
    {
      title: `Burn Wound Management`,
      content: `The goals of wound management are to prevent infection, preserve the zone of stasis, promote healing of burns that will heal and achieve early closure of those that will not, while controlling pain and preserving function.`,
      subsections: [
        {
          title: `Initial wound care`,
          content: `- Give adequate analgesia before any dressing: intravenous morphine titrated to effect in the acute phase, then regular paracetamol and oral opioids, with ketamine or nitrous oxide for painful dressing changes, especially in children.
- Clean the wound with saline, water or dilute chlorhexidine, removing loose debris, traditional remedies and devitalised epidermis.
- **Blisters:** small blisters that do not limit movement may be left intact; large or tense blisters, those over joints and those that have ruptured are deroofed, both to allow depth assessment and because blister fluid contains inflammatory mediators. Practice varies between units.
- Give **tetanus prophylaxis** according to immunisation status; all burns are tetanus-prone wounds.
- **Systemic prophylactic antibiotics are not recommended** in acute burns. They do not reduce wound infection and select resistant organisms. The exceptions are perioperative cover for excision and, in some units, children with signs of toxic shock syndrome.
- Elevate burnt limbs, splint hands in the safe position and start physiotherapy from the first day.`,
        },
        {
          title: `Dressings by burn depth`,
          content: `| Burn | Aim | Suitable dressings |
|---|---|---|
| Epidermal | Comfort | Moisturiser (emollient), no dressing needed |
| Superficial dermal | Moist healing, protect | Paraffin gauze, silicone mesh, hydrocolloid, biological or synthetic membranes; change every 3–5 days |
| Mid and deep dermal | Prevent infection, reassess at 48–72 hours | Silver dressings or topical antimicrobial; plan excision if not healing by 2–3 weeks |
| Full thickness | Control eschar colonisation until excision | Silver sulfadiazine, silver dressings, mafenide or silver nitrate |
| Face | Moist, open care | Paraffin or antibiotic ointment, open (exposure) method |

The **exposure method** (leaving the burn uncovered to form a dry crust, used for the face and perineum, and historically for large burns where dressings are scarce) is cheap but painful, encourages desiccation of the zone of stasis and makes hypothermia more likely.`,
        },
        {
          title: `Topical antimicrobial agents`,
          content: `| Agent | Advantages | Disadvantages |
|---|---|---|
| Silver sulfadiazine 1% cream | Broad spectrum, painless, cheap, widely available | Forms a pseudo-eschar that hampers depth assessment; transient leucopenia; avoid in sulphonamide allergy, near-term pregnancy and neonates (kernicterus); may delay epithelialisation of superficial burns |
| Mafenide acetate (11.1% cream or 5% solution) | Penetrates eschar; active against Pseudomonas; useful on ear cartilage | Painful; carbonic anhydrase inhibitor causing hyperchloraemic metabolic acidosis |
| Silver nitrate 0.5% solution | Broad spectrum, no resistance | Does not penetrate eschar; stains black; leaches sodium and chloride (hyponatraemia, hypochloraemia); rarely methaemoglobinaemia |
| Nanocrystalline silver dressings | Sustained silver release, changed every 3–7 days, less pain | Expensive; may stain skin grey |
| Povidone iodine | Cheap, broad spectrum | Painful; iodine absorption and thyroid and renal effects in large burns |
| Honey (medical grade) | Antibacterial, cheap, evidence in partial thickness burns | Quality varies; sticky; avoid unsterilised honey |
| Cerium nitrate with silver sulfadiazine | Produces a firm, leathery eschar that delays separation | Used in some centres for large burns awaiting staged excision |
| Bacitracin or antibiotic ointment | Face and small burns | Limited spectrum; sensitisation |`,
        },
        {
          title: `Burns of special areas`,
          content: `- **Face:** swells dramatically in the first 48 hours; nurse sitting up at about 30°, clean twice daily and apply a bland or antibiotic ointment. Most facial burns are superficial and heal; deep areas are excised and covered with sheet grafts placed in aesthetic units once it is clear they will not heal.
- **Eyes:** examine early with fluorescein, before lid swelling closes the eye. Corneal injury needs lubricants and ophthalmology review. Lid burns may later cause ectropion and exposure keratitis, which need early release and grafting; temporary tarsorrhaphy is rarely enough on its own.
- **Ears:** avoid pressure from pillows and tube ties; suppurative chondritis is a feared complication, and mafenide penetrates cartilage well.
- **Hands:** elevate, splint in the safe position and move actively from the start. Deep dorsal hand burns are grafted early (usually with sheet grafts) to protect the extensor mechanism and allow early movement.
- **Perineum and genitalia:** catheterise early, keep the area clean with the open method, and watch for faecal contamination; a faecal management system or, rarely, a defunctioning stoma may be needed in very large burns.
- **Feet:** elevation and early mobilisation once grafted areas are stable; deep plantar burns may need thicker grafts or flaps.`,
        },
        {
          title: `Escharotomy and fasciotomy`,
          content: `Full thickness burn produces an inelastic eschar. When it is **circumferential**, the swelling beneath it (which increases as fluid is given) raises tissue pressure and compromises the circulation of a limb or the movement of the chest wall.

Indications:

- Limb: circumferential deep burn with signs of compromised circulation (pain on passive stretch, paraesthesia, cool pale digits, slow capillary refill, loss of Doppler signals), ideally before pulses are lost; pulses are a late sign.
- Chest and abdomen: circumferential or near-circumferential deep burn with rising ventilatory pressures, falling tidal volumes, hypercarbia or reduced chest movement.
- Neck: circumferential deep burns compressing venous return and the airway (less common).

Technique: escharotomy is performed at the bedside or in theatre with diathermy available, under sterile conditions. The eschar is incised along the **mid-medial and mid-lateral lines** of the limb, through the full thickness of the eschar into the subcutaneous fat until the edges spring apart, extending across the full length of the burnt area including across joints. Avoid named structures: the ulnar nerve at the medial elbow, the common peroneal nerve at the fibular neck and the superficial veins. Hand escharotomy uses dorsal longitudinal incisions over the interosseous spaces and, where needed, mid-axial digital incisions placed away from the pinch surfaces (commonly the ulnar side of the fingers and the radial side of the thumb); digital escharotomy is debated and is best done by an experienced surgeon. The chest escharotomy follows the anterior axillary lines bilaterally, joined by transverse incisions across the upper chest and the upper abdomen to create a mobile "breastplate". Bleeding is controlled with diathermy and the wounds are dressed with a topical antimicrobial.

**Fasciotomy** is needed when the compartment pressure is raised beneath the fascia, most often after high-voltage electrical injury, crush or delayed escharotomy, or in massive resuscitation. Escharotomy alone will not decompress the muscle compartments in these cases.`,
        },
      ],
    },
    {
      title: `Surgical Management: Excision and Grafting`,
      content: `The single most important advance in burn surgery since the 1970s has been **early excision and grafting**, introduced by Janzekovic as tangential excision in 1970 and since shown to reduce infection, length of stay, hypertrophic scarring and, in large burns, mortality. Removal of the dead eschar removes the source of inflammation and the culture medium for infection, and closure of the wound turns off the hypermetabolic drive.`,
      subsections: [
        {
          title: `Timing and planning`,
          content: `- Deep dermal and full thickness burns should be excised once the patient is resuscitated and stable, usually within the **first 3–7 days**. Excision before the eschar becomes heavily colonised (from about the end of the first week) is associated with better graft take.
- Indeterminate depth burns may be observed for 10–14 days with dressings; those not healing by then are excised and grafted.
- Large burns are excised in stages, commonly 15–20% TBSA per session or less, depending on the patient's physiology, blood availability and the team's experience. Priorities are usually the largest areas of deep burn first (to reduce the physiological load), with hands, face and joints given priority for function.
- Blood loss can be large. Measures to limit it include tourniquets on limbs, subcutaneous infiltration of dilute adrenaline solution (for example 1 in 500,000 to 1 in 1,000,000), topical adrenaline-soaked pads, thrombin or fibrin sealant, and limiting operating time and area. Keep the patient warm throughout; hypothermia worsens bleeding and mortality.`,
        },
        {
          title: `Types of excision`,
          content: `| Technique | Method | Advantages | Disadvantages |
|---|---|---|---|
| Tangential excision | Sequential thin slices with a hand dermatome (Watson or Humby knife) until a bed of punctate bleeding dermis or healthy fat is reached | Preserves viable dermis; better function and appearance | Greater blood loss; judging the endpoint needs experience |
| Fascial excision | Burn and subcutaneous fat removed down to deep fascia, often with diathermy | Less blood loss; reliable bed for graft take | Permanent contour deformity, lymphoedema, damage to superficial nerves |
| Enzymatic debridement (advanced) | Bromelain-based agent applied to the wound | Selective, preserves dermis, can be done early at the bedside | Expensive, painful, not widely available |
| Hydrosurgical debridement | High-pressure water jet | Precise in concave areas such as the face and hands | Expensive equipment |`,
        },
        {
          title: `Wound closure and skin grafts`,
          content: `- **Split thickness skin graft (STSG):** epidermis with part of the dermis, harvested with a powered or hand dermatome, typically about 0.2–0.4 mm (0.008–0.015 inch) thick. Thighs, buttocks, back and scalp are common donor sites; the scalp heals quickly and its scar is hidden in hair, and in children it is especially useful. Donor sites heal by epithelialisation from appendages in about 10–14 days and can be re-harvested.
- **Sheet grafts** give the best appearance and are used on the face, hands and neck. **Meshed grafts** (expanded 1.5:1 to 3:1 or more) cover larger areas, allow drainage of blood and serum and conform to irregular surfaces, but leave a permanent mesh pattern. The **Meek technique** cuts skin into small squares that are expanded on pleated gauze and gives reliable expansion of up to about 1:9 when donor sites are scarce.
- **Full thickness skin grafts** (whole dermis) contract less and are used for small areas such as eyelids and release of contractures in reconstruction, not usually for acute burns.
- Graft take depends on a well-vascularised bed free of necrotic tissue and heavy infection, close contact without haematoma or seroma, and immobilisation. Streptococcus pyogenes (beta-haemolytic streptococcus) destroys grafts even at low counts and must be treated before grafting.
- When autograft is insufficient in large burns, temporary cover with **allograft** (cadaveric skin, from a skin bank), **xenograft** (pig skin) or synthetic membranes protects the excised wound until donor sites can be re-harvested. **Dermal substitutes** such as dermal regeneration templates (bovine collagen with a silicone outer layer) and biodegradable polyurethane matrices are applied to excised wounds, vascularise over about 2–3 weeks and are then covered with a very thin autograft; **cultured epithelial autografts** are grown from a small biopsy. These are expensive and largely unavailable in most Nigerian centres, which is why staged excision, widely meshed autograft and repeated harvesting of donor sites remain the mainstay.
- **Flaps** are needed for fourth degree burns with exposed bone, tendon, joints or vessels, and for electrical burns.`,
        },
      ],
    },
    {
      title: `Electrical, Chemical and Other Special Burns`,
      content: `These injuries are frequently underestimated because the skin wound may look small while the underlying tissue damage is extensive or still progressing.`,
      subsections: [
        {
          title: `Electrical injury`,
          content: `Electrical current generates heat in proportion to the resistance of the tissue it crosses. Bone has high resistance and heats most, so **muscle adjacent to bone is damaged deep to apparently normal skin**. Damage is greatest where the cross-sectional area is smallest, such as the wrist and forearm.

| Type | Features |
|---|---|
| Low voltage (below 1,000 V, domestic supply) | Small deep contact burns at entry and exit; cardiac arrhythmia (ventricular fibrillation with alternating current); tetanic contraction causing "no let go" |
| High voltage (1,000 V and above, power lines) | Extensive deep muscle necrosis, rhabdomyolysis, compartment syndrome, limb loss, falls from height, spinal fractures; arc and flash burns |
| Lightning | Very high voltage, very short duration; cardiac and respiratory arrest (asystole), fern-like Lichtenberg figures, transient limb paralysis (keraunoparalysis), tympanic rupture, cataracts |

Management:

- Treat as trauma: immobilise the spine if there was a fall or a high-voltage injury.
- Obtain an ECG on all patients. Cardiac monitoring for 24 hours is advised if there was loss of consciousness, an abnormal ECG or arrhythmia, chest pain or high-voltage injury; asymptomatic patients with low-voltage injury and a normal ECG can usually be discharged.
- Start at the ATLS high-voltage rate of 4 mL × kg × %TBSA (the unit protocol) but expect the TBSA to underestimate the injury; titrate to urine output.
- If the urine is dark (myoglobinuria), target urine output of 1–1.5 mL/kg/hour in adults (about 75–100 mL/hour) until it clears; some centres add sodium bicarbonate or mannitol, although evidence is limited.
- Check creatine kinase and potassium; monitor compartments and perform fasciotomy early when indicated. Serial debridement of dead muscle is usually required, and amputation rates are high after high-voltage injury.
- Late complications include cataracts, peripheral neuropathy, spinal cord injury and psychological sequelae.`,
        },
        {
          title: `Chemical burns`,
          content: `Chemical burns continue as long as the chemical remains in contact with tissue. Severity depends on the agent, concentration, volume and duration of contact.

- **Alkalis** (sodium hydroxide, lime, cement, drain cleaners) cause liquefactive necrosis, saponify fat and penetrate deeply; they are generally worse than acids.
- **Acids** (sulphuric, nitric, hydrochloric acid, battery acid used in assaults) cause coagulative necrosis, which limits penetration somewhat.

Management:

1. Protect staff with gloves and gowns, remove contaminated clothing and brush off dry powder (such as lime) before wetting.
2. Irrigate copiously with water for at least 30 minutes and much longer for alkalis; check skin pH with litmus paper and continue until it is neutral.
3. Do not attempt neutralisation with an acid or alkali: the reaction generates heat and delays irrigation.
4. Irrigate the eyes continuously and refer urgently to ophthalmology; alkali eye injuries can cause blindness.
5. Assess for systemic toxicity, which depends on the agent.

Specific agents (advanced):

- **Hydrofluoric acid** (glass etching, rust removers): fluoride ions penetrate deeply, chelate calcium and magnesium, and cause severe pain out of proportion to the visible burn, bone destruction and potentially fatal **hypocalcaemia and hypomagnesaemia** with arrhythmia. Treat with **topical 2.5% calcium gluconate gel**, and for larger or more painful burns subcutaneous, intra-arterial or regional intravenous (Bier block) calcium gluconate; monitor serum calcium and ECG and give intravenous calcium as needed.
- **Phenol:** poorly soluble in water; wipe with polyethylene glycol, then irrigate. Systemic toxicity includes arrhythmia and renal failure.
- **Bitumen and tar:** cool with water, then dissolve with a petroleum-based or lipophilic ointment rather than peeling the adherent tar off.
- **White phosphorus** (military and fireworks): keep the wound wet to prevent re-ignition and remove particles.`,
        },
        {
          title: `Burns with suspected abuse`,
          content: `Non-accidental burns occur in children, the elderly and dependent adults. Suspect abuse when:

- The history is inconsistent with the injury or the child's developmental stage, changes with retelling, or presentation is delayed without explanation
- There are **immersion scalds** with sharp "tide-mark" margins, glove or stocking distribution, symmetry, or sparing of the flexures and the soles or buttocks in contact with the bath
- There are contact burns with the pattern of an object (iron, cigarette burns of about 0.5–1 cm diameter)
- There are other injuries of different ages, or features of neglect

Admit the child for safety, document carefully with photographs and body charts, and involve the paediatric team and social welfare services according to local child protection procedures.`,
        },
      ],
    },
    {
      title: `Nutrition, Metabolism, Infection and Analgesia`,
      content: `Once resuscitation is complete, survival depends on supporting the patient through the hypermetabolic phase, preventing and treating infection, and achieving wound closure.`,
      subsections: [
        {
          title: `Nutritional support`,
          content: `- **Start enteral feeding early**, ideally within the first 24 hours (often within 6–12 hours) by nasogastric tube in burns above about 20% TBSA. Early feeding maintains gut mucosal integrity, reduces bacterial translocation, blunts the hypermetabolic response and reduces stress ulceration.
- Energy requirements may be estimated with formulae such as the **Curreri formula** (25 kcal/kg + 40 kcal per %TBSA per day in adults), which tends to overestimate needs in large burns, or more accurately with indirect calorimetry where available. Overfeeding causes hyperglycaemia, fatty liver and increased carbon dioxide production.
- Protein: about 1.5–2 g/kg/day in adults and more in children.
- Give micronutrients (zinc, selenium, copper, vitamins C and E) according to unit protocol; requirements rise in large burns.
- Control blood glucose with insulin, avoiding hypoglycaemia.
- Parenteral nutrition is reserved for patients who cannot be fed enterally; it carries higher infection risk.
- Enteral glutamine, once widely recommended, did not reduce mortality or time to discharge in the large RE-ENERGIZE randomised trial (Heyland and colleagues, 2022), and is no longer routinely advised.`,
        },
        {
          title: `Modulating hypermetabolism (advanced)`,
          content: `| Intervention | Effect | Evidence and notes |
|---|---|---|
| Early excision and closure | Removes the main driver of hypermetabolism | The most effective single measure |
| Warm environment (ambient around 28–33°C) | Reduces heat loss and energy expenditure | Simple and cheap |
| Propranolol | Reduces heart rate, energy expenditure and muscle catabolism | Randomised trial in burnt children (Herndon and colleagues, 2001); dose titrated to reduce heart rate by about 20% |
| Oxandrolone | Anabolic steroid; improves lean body mass and healing | Used in some centres; monitor liver function |
| Recombinant growth hormone | Anabolic | Increased mortality in critically ill adults; not used routinely |
| Insulin and glucose control | Anabolic, reduces infection | Avoid hypoglycaemia |`,
        },
        {
          title: `Infection and burn sepsis`,
          content: `Infection is the commonest cause of death in patients who survive the resuscitation phase. The burn wound is sterile at first, is colonised by gram-positive organisms from the patient's skin within 48 hours and then by gram-negative organisms (Pseudomonas aeruginosa, Acinetobacter baumannii, Klebsiella, Escherichia coli) from the gut and the environment, and later by fungi (Candida, Aspergillus) after prolonged antibiotics.

Distinguish:

- **Colonisation:** organisms present on the wound surface without invasion; swabs will always grow something.
- **Wound infection:** cellulitis spreading beyond the wound, conversion of partial to full thickness, graft loss, purulence, dark discolouration or haemorrhage in the eschar, early eschar separation.
- **Invasive wound infection:** organisms invading viable tissue on biopsy histology; quantitative counts above about 100,000 (10 to the fifth power) organisms per gram of tissue are suggestive.
- **Burn sepsis:** systemic response with organ dysfunction. Standard SIRS criteria are unhelpful because almost every major burn patient has tachycardia, fever and leucocytosis from the hypermetabolic response. The American Burn Association consensus (2007) proposed burn-specific triggers: temperature above 39°C or below 36.5°C, progressive tachycardia and tachypnoea, thrombocytopenia (after the first 3 days), hyperglycaemia or new insulin resistance, and intolerance of enteral feeds. In that consensus, sepsis is suspected when three or more triggers are present together with documented infection (a positive culture, a clear tissue source or a response to antibiotics).

Other sources of infection must be sought: pneumonia (especially after inhalation injury), central and peripheral line infection (change sites regularly, avoid cannulae through burns where possible), urinary tract infection, suppurative thrombophlebitis and acalculous cholecystitis. Treat suspected sepsis with blood cultures and empirical broad-spectrum antibiotics guided by the unit's antibiogram, narrowing when culture results return, and excise infected eschar. Infection control (hand hygiene, single rooms or cohorting, dedicated equipment) is essential, as burns units are reservoirs of multi-resistant organisms.`,
        },
        {
          title: `Analgesia and other supportive care`,
          content: `- Pain is constant (background), episodic (procedural, during dressings and physiotherapy) and later neuropathic and itch-related. Use a multimodal approach: regular paracetamol, titrated opioids, ketamine or nitrous oxide for procedures, and gabapentinoids for neuropathic pain and itch.
- Non-steroidal anti-inflammatory drugs are used cautiously in the acute phase because of the risk of renal injury and bleeding.
- **Stress ulcer prophylaxis** with a proton pump inhibitor or H2 antagonist, plus early enteral feeding, prevents Curling's ulcer.
- **Venous thromboembolism prophylaxis** with low molecular weight heparin, adjusted around surgery.
- **Blood transfusion:** anaemia is expected from red cell destruction, repeated excision and phlebotomy. A restrictive strategy (transfusing at a haemoglobin of about 7 g/dL in a stable patient) appeared as safe as a liberal one in a multicentre burn trial (TRIBE), conserves scarce blood and is appropriate in most patients; individualise for active bleeding, cardiac disease and theatre planning.
- Psychological support from admission: acute stress disorder, depression, post-traumatic stress disorder and sleep disturbance are common, and self-inflicted burns require psychiatric care.`,
        },
      ],
    },
    {
      title: `Complications, Rehabilitation and Scar Care`,
      content: `Complications can be grouped by time and system. Many are preventable with careful resuscitation, early wound closure and good nursing.`,
      subsections: [
        {
          title: `Early and intermediate complications`,
          content: `| System | Complication | Prevention and management |
|---|---|---|
| Airway and lung | Upper airway obstruction, pneumonia, ARDS | Early intubation when indicated, pulmonary toilet, lung-protective ventilation |
| Cardiovascular | Burn shock, arrhythmia (electrical), myocardial depression | Timely resuscitation, ECG monitoring |
| Renal | Acute kidney injury (pre-renal, pigment, sepsis, nephrotoxic drugs) | Adequate fluid, treat myoglobinuria, avoid nephrotoxins |
| Gastrointestinal | Curling's ulcer, ileus, abdominal compartment syndrome, acalculous cholecystitis | Early feeding, acid suppression, bladder pressure monitoring |
| Limbs | Compartment syndrome, ischaemia | Escharotomy and fasciotomy |
| Eyes | Corneal ulceration, ectropion with exposure keratitis | Lubrication, early eyelid release and grafting |
| Infection | Wound infection, burn sepsis, line sepsis, toxic shock syndrome | Infection control, early excision, targeted antibiotics |
| Metabolic | Hypermetabolism, hyperglycaemia, electrolyte disturbance | Nutrition, insulin, monitoring |
| Haematological | Anaemia, coagulopathy, venous thromboembolism | Transfusion strategy, prophylaxis |

**Toxic shock syndrome** (advanced) deserves special mention in children: a toxin-producing Staphylococcus aureus colonising even a small scald can cause fever, rash, diarrhoea, vomiting and shock within the first few days, often with an unimpressive wound. Early recognition, fluid resuscitation, anti-staphylococcal antibiotics and, in severe cases, fresh frozen plasma or intravenous immunoglobulin save lives.`,
        },
        {
          title: `Late complications`,
          content: `- **Hypertrophic scarring:** raised, red, itchy scars confined to the boundary of the original wound, appearing within weeks to months and tending to improve over 1–2 years. Risk is high in burns taking more than 2–3 weeks to heal, in children and in pigmented skin.
- **Keloids:** extend beyond the original wound, rarely regress and recur after excision. People of African descent are particularly prone.
- **Contractures:** shortening of scar across a joint or a free margin (eyelid, lip, neck, axilla, elbow, hand, knee). Neck contractures can pull the lower lip and face, and burns of the hand produce claw deformities. Contractures in growing children can cause skeletal deformity.
- **Marjolin's ulcer:** a malignant change (usually **squamous cell carcinoma**, occasionally basal cell carcinoma or melanoma) in a chronic, unstable burn scar or chronic ulcer, typically after a latent interval of many years. It presents as a non-healing ulcer with rolled or everted edges in an old scar, and is aggressive with a higher rate of nodal spread than ordinary cutaneous SCC. Biopsy any chronic ulcer in a burn scar.
- Other: chronic pain and itch, heat intolerance from loss of sweat glands, hair loss, pigmentary change, unstable scars, heterotopic ossification (especially at the elbow), psychological disorders and difficulty returning to school and work.`,
        },
        {
          title: `Hypertrophic scar compared with keloid`,
          content: `| Feature | Hypertrophic scar | Keloid |
|---|---|---|
| Boundary | Within the original wound | Extends beyond the wound into normal skin |
| Onset | Within weeks of injury | May appear months later |
| Natural history | Often improves over 1–2 years | Rarely regresses |
| Sites | Any, especially across joints | Earlobe, presternal area, shoulders, jawline |
| Contracture | Common | Uncommon |
| Response to excision | Improves with excision and grafting or release | High recurrence without adjuvant therapy |
| Histology | Fine collagen in nodules, parallel to surface, myofibroblasts | Thick hyalinised collagen bundles, disorganised |`,
        },
        {
          title: `Rehabilitation starts on admission`,
          content: `Rehabilitation starts on the day of admission, not after discharge. Its aims are to preserve range of movement, prevent contractures, control scarring and return the patient to independent life.`,
        },
        {
          title: `Positioning, splinting and therapy`,
          content: `- **Position against the contracture:** the position of comfort is the position of contracture. Keep the neck extended (no pillow, or a roll under the shoulders), shoulders abducted to about 90°, elbows and knees extended, ankles at 90° and hips extended and slightly abducted.
- **Hand:** splint in the safe ("intrinsic plus") position, with the wrist extended about 20–30°, metacarpophalangeal joints flexed 70–90°, interphalangeal joints fully extended and the thumb abducted.
- Active and passive exercises at least twice a day, including during periods of intubation, and early mobilisation.
- Occupational therapy, schooling for children and vocational rehabilitation.`,
        },
        {
          title: `Scar management`,
          content: `| Modality | Use |
|---|---|
| Pressure garments | Custom-made, worn about 23 hours a day for 12–18 months or until the scar matures; pressure of about 20–30 mmHg; effect on scar height is modest but widely used |
| Silicone gel or sheets | First-line for established and preventive management of hypertrophic scars |
| Massage and moisturisers | Soften scar, relieve itch and dryness |
| Intralesional triamcinolone | Hypertrophic scars and keloids; risks atrophy and hypopigmentation |
| Laser therapy | Pulsed dye laser for redness, fractional ablative laser for thick scars (specialist) |
| Surgical release | Contractures: Z-plasties, release with full or split thickness grafts, local and regional flaps, tissue expansion |

Reconstructive surgery is generally deferred until scars mature, except for urgent releases: ectropion threatening the cornea, microstomia preventing feeding, and contractures causing skeletal deformity in growing children.`,
        },
      ],
    },
    {
      title: `Special Groups, Prognosis and Resource-Limited Practice`,
      content: `The principles above apply to everyone, but certain groups need specific adjustments, and in many Nigerian hospitals the principles must be applied with the resources available.`,
      subsections: [
        {
          title: `Children`,
          content: `- Thinner skin burns deeper at lower temperatures; scalds are the commonest mechanism.
- Use the Lund and Browder chart; the rule of nines overestimates leg and underestimates head involvement.
- Resuscitate burns above 10% TBSA; add glucose-containing maintenance fluid and target urine output of 1–1.5 mL/kg/hour.
- Monitor glucose and sodium; watch for hypothermia, toxic shock syndrome and febrile convulsions.
- Smaller airways obstruct with less oedema; intubation requires experience.
- Consider non-accidental injury in every child.
- Growth and scar maturation mean long follow-up, repeated contracture releases and psychological support for child and family.`,
        },
        {
          title: `The elderly`,
          content: `- Thin skin, reduced dermal appendages and poor microcirculation mean burns are deeper and heal slowly; donor sites also heal slowly.
- Comorbidity (cardiac, renal, diabetes, dementia) narrows the margin between under- and over-resuscitation; invasive monitoring is often needed.
- A fall, stroke, seizure or syncope may have caused the burn; look for the underlying cause.
- Mortality is high for a given burn size, and the revised Baux score reflects this. Discuss goals of care early and honestly with the patient and family, including palliative care when survival is unprecedented.`,
        },
        {
          title: `Pregnancy`,
          content: `- Treat the mother first: maternal survival determines fetal survival. Maternal hypoxia and hypovolaemia are the main causes of fetal death.
- Physiological changes increase fluid requirements (larger blood volume) and make hypotension a late sign.
- Place the woman in left lateral tilt after 20 weeks to relieve aortocaval compression; give high-flow oxygen (fetal haemoglobin binds carbon monoxide even more avidly, so treat CO poisoning aggressively).
- Involve obstetricians early, with fetal monitoring when the fetus is viable.
- Fetal loss rises sharply with increasing maternal burn size; in very large burns in the third trimester many authorities advise early delivery, but this is an individual multidisciplinary decision.
- Avoid silver sulfadiazine near term, and choose drugs with known safety in pregnancy.`,
        },
        {
          title: `Prognosis and scoring systems`,
          content: `The main determinants of mortality are **age, burn size (especially full thickness) and inhalation injury**.

| Score | Calculation | Comment |
|---|---|---|
| Baux score | Age in years + %TBSA | Classic bedside estimate; higher scores mean higher mortality |
| Revised Baux score | Age + %TBSA + 17 if inhalation injury present | Osler and colleagues (2010); older teaching held that a Baux score of 100 or more was rarely survivable, but modern high-income centres report survivors well above this, and scores above about 140 are commonly cited as near the limit of survival |
| Abbreviated Burn Severity Index | Points for sex, age, inhalation injury, full thickness burn and TBSA | Gives a predicted survival band |

Survival figures from high-income centres overestimate the chance of survival in under-resourced units. Many Nigerian series report much higher mortality for a given burn size, especially above 40% TBSA, with sepsis and late presentation as leading contributors. Scores help counselling and audit; they must not be used alone to withhold treatment from an individual.`,
        },
        {
          title: `Burn care in resource-limited settings`,
          content: `The ISBI Practice Guidelines for Burn Care (2016) were written partly for settings like ours. Practical adaptations include:

- **Prevention and first aid education:** safer stoves and lamps, storage of petrol away from homes, raised cooking surfaces away from toddlers, epilepsy treatment, and public campaigns on cooling with water instead of traditional remedies.
- **Oral resuscitation:** for burns up to about 20% TBSA in adults (smaller in children), and when intravenous access or fluids are unavailable, oral rehydration solution (or a home-made salt and sugar solution) taken in measured volumes can achieve resuscitation when the patient can drink and is not vomiting. This is supported by the ISBI and WHO guidance for austere settings, though it is less well studied than intravenous resuscitation.
- **Simple monitoring:** hourly urine output by catheter is the essential monitor and costs little; a clinical chart with hourly fluid in and out is more valuable than any device.
- **Wound care:** silver sulfadiazine, honey, paraffin gauze and saline remain effective. The exposure method is acceptable for the face and perineum.
- **Surgery:** staged excision of smaller areas, use of tourniquets and adrenaline to conserve blood, widely meshed autografts, re-harvesting of donor sites (the scalp is invaluable), and early grafting of functional areas (hands, joints, eyelids) take priority.
- **Infection control** by hand hygiene, cohorting and avoiding unnecessary antibiotics protects the whole ward.
- **Mass casualty planning:** tanker explosions and pipeline fires require triage that accepts some patients will receive comfort care so that resources go to those likely to survive, and pre-agreed transfer arrangements between hospitals.
- **Financial barriers:** health insurance coverage for burns is limited; social work input and early discussion with families reduce abscondment and discharge against medical advice.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A burn is a systemic disease: above about 20–30% TBSA, mediators cause generalised capillary leak, burn shock and a prolonged hypermetabolic, immunosuppressed state.`,
    `The zone of stasis can be saved or lost: cooling, adequate (not excessive) resuscitation and good wound care prevent the burn from deepening over the first 48–72 hours.`,
    `First aid is cool running water for 20 minutes, effective within about 3 hours of injury; never ice, and keep the patient warm.`,
    `Burn size counts only partial and full thickness burn; erythema is excluded. Use the Lund and Browder chart in children and the patient's palm with fingers (about 1%) for small burns.`,
    `Depth predicts healing: superficial dermal burns heal in about 2 weeks; burns that have not healed by 2–3 weeks should be excised and grafted to limit hypertrophic scarring.`,
    `A burn patient is a trauma patient; hypotension in the first hour means bleeding from another injury.`,
    `Suspect inhalation injury after an enclosed-space fire; intubate early with an uncut tube when the airway is threatened, and remember that pulse oximetry is falsely normal in carbon monoxide poisoning.`,
    `ATLS 10th edition (unit protocol) gives 2 mL × kg × %TBSA of crystalloid in 24 hours for adult thermal burns, 3 mL in children under 14 and 4 mL in high-voltage electrical injury, half in the first 8 hours from the time of injury; Parkland 4 mL is the historical formula it replaced.`,
    `Urine output is the key end point: 0.5–1 mL/kg/hour in adults, 1–1.5 mL/kg/hour in children, 1–1.5 mL/kg/hour with myoglobinuria or high-voltage injury; children also need glucose-containing maintenance fluid.`,
    `Fluid creep causes abdominal, limb and orbital compartment syndromes; reduce infusions when urine output is high and consider albumin rescue.`,
    `Circumferential full thickness burns of limbs or chest need escharotomy along mid-medial and mid-lateral lines; electrical injury often needs fasciotomy.`,
    `Early excision and grafting within the first week reduces infection, scarring, length of stay and mortality in large burns.`,
    `Systemic prophylactic antibiotics are not indicated; sepsis is diagnosed with burn-specific criteria and treated with cultures, targeted antibiotics and excision of infected tissue.`,
    `Mortality rises with age, burn size and inhalation injury; the revised Baux score is age + %TBSA + 17 for inhalation injury.`,
  ],

  examTips: [
    `In fluid calculations, always calculate from the time of injury: if the patient arrives 3 hours late, the first half of the ATLS volume must be given over the remaining 5 hours, minus any fluid already given.`,
    `State that erythema is excluded from TBSA, and name the Lund and Browder chart when asked how to assess a child; examiners specifically look for both.`,
    `When describing escharotomy in a viva, give the indications, the incision lines (mid-medial and mid-lateral; chest "breastplate"), the depth (through eschar to fat) and the structures at risk (ulnar nerve, common peroneal nerve).`,
    `Know the side effects of topical agents as a table: silver sulfadiazine (leucopenia, pseudo-eschar, kernicterus), mafenide (metabolic acidosis, pain), silver nitrate (hyponatraemia, staining).`,
    `For a burn with dark urine after an electrical injury, mention ECG monitoring, the higher urine output target, creatine kinase, potassium and compartment monitoring with fasciotomy.`,
    `In the fellowship long case or viva, show that you can adapt: describe oral resuscitation, staged excision with blood conservation and mass casualty triage, citing the ISBI guidelines.`,
    `Differentiate hypertrophic scar from keloid clearly, and describe Marjolin's ulcer as squamous cell carcinoma in a chronic burn scar after a long latent period.`,
  ],

  clinicalPearls: [
    `Ask the time of injury first and write it on the fluid chart; every formula and every decision on excision timing is counted from that moment.`,
    `A patient with burns who is confused is hypoxic, poisoned by carbon monoxide or cyanide, or head-injured until proven otherwise; the burn itself does not cause confusion.`,
    `A burnt patient's saturation of 100% on the monitor does not exclude severe carbon monoxide poisoning; send a co-oximetry blood gas.`,
    `Treat the urine output, not the formula: if the catheter produces 150 mL/hour in a 70 kg adult, turn the drip down, and do not give furosemide to "improve" a low output.`,
    `A rising bladder pressure with falling urine output during large-volume resuscitation is abdominal compartment syndrome, not under-resuscitation; more fluid makes it worse.`,
    `Electrical burns are icebergs: a small entry wound on the hand may sit over a forearm full of dead muscle.`,
    `In a scalded child who becomes suddenly unwell with fever, rash and diarrhoea on the second or third day, think of toxic shock syndrome even when the burn is small.`,
    `Splint the burnt hand in the safe position from day one: the commonest avoidable disability after hand burns is a stiff claw hand.`,
  ],

  commonMistakes: [
    `Including simple erythema in the TBSA estimate, leading to over-resuscitation and unnecessary referral.`,
    `Calculating fluid from the time of arrival instead of the time of injury, so that a late-presenting patient is under-resuscitated in the crucial first hours.`,
    `Using ice or prolonged cold soaks for first aid, deepening the burn and causing hypothermia, especially in children.`,
    `Delaying intubation in a patient with facial burns and a hoarse voice until stridor develops, when oedema has made intubation impossible.`,
    `Giving boluses and failing to reduce infusion rates when urine output is high, producing fluid creep and compartment syndromes.`,
    `Prescribing systemic prophylactic antibiotics to every burn patient, which selects resistant organisms without reducing infection.`,
    `Forgetting maintenance fluid with glucose in burnt children, leading to hypoglycaemia.`,
    `Leaving a deep dermal burn on dressings for many weeks in the hope that it will heal, resulting in hypertrophic scarring and contractures that grafting would have prevented.`,
    `Missing associated injuries, such as a fall from height in an electrical injury or a closed head injury in an explosion.`,
  ],

  references: [
    `Herndon DN, editor. Total Burn Care. 5th ed. Edinburgh: Elsevier; 2018.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953–1021.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on burns.`,
    `World Health Organization. Burns: fact sheet. Geneva: WHO; 2023.`,
    `Jackson DM. The diagnosis of the depth of burning. British Journal of Surgery. 1953;40:588–596.`,
    `Lund CC, Browder NC. The estimation of areas of burns. Surgery, Gynecology and Obstetrics. 1944;79:352–358.`,
    `Baxter CR, Shires T. Physiological response to crystalloid resuscitation of severe burns. Annals of the New York Academy of Sciences. 1968;150:874–894.`,
    `Saffle JR. The phenomenon of "fluid creep" in acute burn resuscitation. Journal of Burn Care and Research. 2007;28(3):382–395.`,
    `Janzekovic Z. A new concept in the early excision and immediate grafting of burns. Journal of Trauma. 1970;10(12):1103–1108.`,
    `Greenhalgh DG, Saffle JR, Holmes JH, et al. American Burn Association consensus conference to define sepsis and infection in burns. Journal of Burn Care and Research. 2007;28(6):776–790.`,
    `Herndon DN, Hart DW, Wolf SE, Chinkes DL, Wolfe RR. Reversal of catabolism by beta-blockade after severe burns. New England Journal of Medicine. 2001;345(17):1223–1229.`,
    `Osler T, Glance LG, Hosmer DW. Simplified estimates of the probability of death after burn injuries: extending and updating the Baux score. Journal of Trauma. 2010;68(3):690–697.`,
    `Heyland DK, Wibbenmeyer L, Pollack JA, et al. A randomized trial of enteral glutamine for treatment of burn injuries. New England Journal of Medicine. 2022;387(11):1001–1010.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 70 kg man sustained 40% TBSA partial and full thickness flame burns at 08:00 when a jerrycan of petrol ignited in his shop. He arrives at 10:00 having received no fluid. Using the ATLS 10th edition rate, at what rate should Hartmann's solution be started?`,
      options: [
        `350 mL/hour`,
        `175 mL/hour`,
        `About 930 mL/hour`,
        `About 233 mL/hour`,
        `About 470 mL/hour`,
      ],
      correctAnswer: 4,
      explanation: `ATLS gives 2 × 70 × 40 = 5,600 mL in 24 hours for an adult thermal burn; half (2,800 mL) is due in the first 8 hours counted from the time of injury. Two hours have passed, so 2,800 mL must run over 6 hours, about 470 mL/hour. 350 mL/hour wrongly counts 8 hours from arrival. 175 mL/hour is the rate for the second 16 hours. 233 mL/hour is the 24-hour average, and 930 mL/hour is the same calculation with the historical Parkland 4 mL formula, now replaced by ATLS 2 mL for adult thermal burns.`,
    },
    {
      id: 'q2',
      question: `A 3-year-old girl weighing 14 kg pulled a pot of hot soup onto herself. The burns cover the face, the front of the chest and abdomen and both forearms, partial thickness, with surrounding erythema on the neck. Which is the most appropriate method of estimating her burn size?`,
      options: [
        `A Lund and Browder chart, excluding the areas of simple erythema`,
        `The adult rule of nines, including the erythematous neck`,
        `The palm of the examining doctor's hand counted as 1%`,
        `The adult rule of nines with an extra 9% added for the head`,
        `Visual estimate by the most senior nurse, rounding up to the nearest 10%`,
      ],
      correctAnswer: 0,
      explanation: `The Lund and Browder chart adjusts the head and lower-limb percentages for age, making it the most accurate method for children, and simple erythema is never counted because it causes no fluid shift. The adult rule of nines underestimates the head and overestimates the legs in a toddler, and adding 9% is a crude, unvalidated fudge. The palm method uses the patient's own palm with fingers, not the examiner's. Rounded visual guesses are a recognised source of error.`,
    },
    {
      id: 'q3',
      question: `A 28-year-old woman was rescued from a burning room in a building where foam mattresses caught fire. She has 15% TBSA burns of the trunk, is drowsy (GCS 12), and has soot in her nostrils. Pulse oximetry on air reads 99%. Which is the most important next investigation?`,
      options: [
        `Chest radiograph to exclude inhalation injury`,
        `Serum creatine kinase`,
        `CT scan of the brain`,
        `Peak expiratory flow rate`,
        `Arterial or venous blood gas with co-oximetry for carboxyhaemoglobin and lactate`,
      ],
      correctAnswer: 4,
      explanation: `Pulse oximetry cannot distinguish carboxyhaemoglobin from oxyhaemoglobin, so it reads falsely normal in carbon monoxide poisoning. Co-oximetry measures carboxyhaemoglobin, and a high lactate raises suspicion of cyanide poisoning from burning foam. Her drowsiness is best explained by these toxins. A chest radiograph is often normal early in inhalation injury and does not exclude it. CT of the brain is reasonable only if there is a history of head injury or the confusion persists after oxygen. Creatine kinase and peak flow do not address the immediate threat.`,
    },
    {
      id: 'q4',
      question: `A 35-year-old man has deep burns of the face and neck after a gas cylinder explosion in a kitchen 90 minutes ago. His voice is hoarse, the lips are swollen and there is soot in the oropharynx, but he is talking and saturating 96% on oxygen. He needs transfer to a burns unit 3 hours away. What is the most appropriate airway management?`,
      options: [
        `Nebulised adrenaline and transfer with a nasopharyngeal airway`,
        `Early endotracheal intubation with an uncut tube before transfer`,
        `Intravenous dexamethasone and observation for stridor`,
        `Humidified oxygen and transfer sitting up, intubating only if stridor develops`,
        `Emergency surgical tracheostomy`,
      ],
      correctAnswer: 1,
      explanation: `Hoarseness, oropharyngeal soot and lip swelling indicate thermal upper airway injury, and oedema will worsen over the next 24 hours as fluid is given. With a long transfer ahead, the airway must be secured early, using an uncut tube because facial swelling will make a cut tube too short. Waiting for stridor risks an impossible intubation in transit. Steroids and nebulised adrenaline do not reliably prevent burn oedema. Surgical tracheostomy through burnt neck skin is not first-line when intubation is feasible.`,
    },
    {
      id: 'q5',
      question: `A 60 kg woman with 45% TBSA burns is 14 hours into resuscitation. She has received fluid well above the calculated ATLS estimate. Urine output has fallen from 40 to 10 mL/hour over 3 hours, peak airway pressures are rising and the abdomen is tense. Bladder pressure is 28 mmHg. What is the most appropriate management?`,
      options: [
        `A 1 litre bolus of Hartmann's solution`,
        `Intravenous furosemide 40 mg`,
        `Increase the infusion rate by one third`,
        `Lower the intra-abdominal pressure (truncal escharotomy, sedation, gastric drainage), proceeding to decompressive laparotomy if it stays high`,
        `Start a noradrenaline infusion and continue current fluids`,
      ],
      correctAnswer: 3,
      explanation: `Intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria, rising airway pressures) is abdominal compartment syndrome, a complication of over-resuscitation (fluid creep). It needs decompression: truncal escharotomy, sedation and paralysis, nasogastric drainage and, if pressure stays high, decompressive laparotomy. Further fluid boluses or increased rates worsen the oedema causing the syndrome. Furosemide makes urine output meaningless and does not relieve pressure. Vasopressors without decompression fail to restore renal perfusion.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old electrician touched an 11,000 V line. He has a small charred wound on the right palm and another on the left foot. His urine is dark brown, dipstick strongly positive for blood, and microscopy shows no red cells. Which statement about his management is correct?`,
      options: [
        `Target urine output of about 1–1.5 mL/kg/hour until the urine clears, with compartment monitoring`,
        `Fluid requirement can be calculated reliably from the visible burn area`,
        `Cardiac monitoring is unnecessary because the ECG is normal on arrival`,
        `Furosemide should be given to maintain urine output at 0.5 mL/kg/hour`,
        `The small skin wounds can be dressed and he can be discharged`,
      ],
      correctAnswer: 0,
      explanation: `Dark urine with a positive dipstick but no red cells indicates myoglobinuria from muscle necrosis. Higher urine output (about 1–1.5 mL/kg/hour, roughly 75–100 mL/hour in adults) reduces pigment nephropathy, and compartments must be watched for fasciotomy. Visible skin burns grossly underestimate deep muscle injury in high-voltage injury, so the formula underestimates needs. High-voltage injury warrants 24-hour cardiac monitoring regardless of the initial ECG. Furosemide invalidates urine output as a guide, and discharge would be dangerous.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old man has circumferential full thickness burns of the right forearm and arm sustained 6 hours ago. He complains of increasing pain and tingling of the fingers, which are cool with slow capillary refill; the radial pulse is still palpable on Doppler. What is the most appropriate management?`,
      options: [
        `Elevation and repeat assessment in 4 hours`,
        `Fasciotomy of all forearm compartments`,
        `Escharotomy along the mid-medial and mid-lateral lines through the eschar into fat`,
        `Wait until the Doppler signal is lost before intervening`,
        `Apply silver sulfadiazine and a compressive bandage`,
      ],
      correctAnswer: 2,
      explanation: `Pain, paraesthesia, cool digits and slow refill under a circumferential eschar indicate compromised circulation; escharotomy along the mid-medial and mid-lateral lines releases the constriction. Loss of pulses is a late sign, so waiting for it risks ischaemic damage. Elevation alone does not overcome an inelastic eschar. Fasciotomy is reserved for compartment syndrome beneath the fascia, typically after electrical or crush injury, or when escharotomy fails. A compressive bandage would worsen the constriction.`,
    },
    {
      id: 'q8',
      question: `A 25-year-old woman was splashed with a rust-removing solution at work. She has a small burn on two fingers that looks minor but she is in severe pain out of proportion to the wound. Which is the most specific treatment?`,
      options: [
        `Irrigation with sodium bicarbonate solution to neutralise the acid`,
        `Silver sulfadiazine dressing and oral analgesia`,
        `Immediate excision and full thickness skin grafting`,
        `Wiping the skin with polyethylene glycol`,
        `Irrigation, then topical 2.5% calcium gluconate gel, with calcium and ECG monitoring`,
      ],
      correctAnswer: 4,
      explanation: `Some rust removers contain hydrofluoric acid. Fluoride ions penetrate deeply and bind calcium and magnesium, causing pain out of proportion to the visible injury and risking systemic hypocalcaemia with arrhythmia. Calcium gluconate gel binds fluoride; injection or regional infusion is used for severe cases. Neutralising with alkali generates heat and delays irrigation. Polyethylene glycol is for phenol. Silver sulfadiazine does not address fluoride toxicity, and immediate excision is premature.`,
    },
    {
      id: 'q9',
      question: `A 20 kg 6-year-old boy has a 20% TBSA scald. Using the ATLS 10th edition child rate for resuscitation, which is the most appropriate fluid prescription for the first 24 hours?`,
      options: [
        `1,200 mL of Hartmann's solution only`,
        `1,200 mL of Hartmann's solution plus glucose-containing maintenance fluid at 60 mL/hour`,
        `1,200 mL of 5% dextrose`,
        `600 mL of Hartmann's solution plus maintenance at 40 mL/hour`,
        `1,600 mL of Hartmann's solution and no maintenance fluid`,
      ],
      correctAnswer: 1,
      explanation: `ATLS gives 3 × 20 × 20 = 1,200 mL of crystalloid for a child under 14. Children also need maintenance fluid containing glucose because of limited glycogen reserves; by Holliday–Segar, 20 kg needs 40 + 20 = 60 mL/hour. Omitting maintenance risks hypoglycaemia. Using 5% dextrose for resuscitation causes hyponatraemia and fails to expand the circulation. 600 mL halves the formula and 40 mL/hour is the maintenance for a 10 kg child. 1,600 mL is the historical Parkland 4 mL figure, and leaving out maintenance is both outdated and incomplete.`,
    },
    {
      id: 'q10',
      question: `A 70 kg adult with 35% TBSA burns is 10 hours into resuscitation. Urine output for the last 3 hours has been 150, 160 and 140 mL/hour. Blood pressure and mental state are normal. What is the most appropriate action?`,
      options: [
        `Continue the current rate because the formula volume has not been reached`,
        `Give a colloid bolus to keep up with the output`,
        `Add furosemide to maintain the diuresis`,
        `Reduce the infusion rate by about a third and reassess hourly`,
        `Stop all intravenous fluid and start oral intake`,
      ],
      correctAnswer: 3,
      explanation: `The target is 0.5–1 mL/kg/hour (35–70 mL/hour for this man). Output of about 150 mL/hour shows over-resuscitation, and the infusion should be reduced stepwise with hourly reassessment, which prevents fluid creep and its compartment syndromes. Continuing blindly to meet the formula is the classic cause of creep. A colloid bolus or furosemide is irrational when output is already excessive. Stopping all fluid abruptly in the leak phase risks sudden under-resuscitation in a 35% burn.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old woman has mixed-depth flame burns of both thighs. On the third day, areas appear blotchy red with fixed staining that does not blanch on pressure, and pinprick sensation is dull. What is the most likely depth and appropriate plan?`,
      options: [
        `Superficial dermal burn; paraffin gauze dressings, expect healing in 10–14 days`,
        `Deep dermal burn; plan tangential excision and split thickness skin grafting`,
        `Epidermal burn; emollient only`,
        `Full thickness burn; leave the eschar to separate spontaneously`,
        `Mid dermal burn; continue dressings for 6 weeks before deciding`,
      ],
      correctAnswer: 1,
      explanation: `Fixed staining that does not blanch indicates destroyed dermal capillaries, and dull sensation suggests a deep dermal burn. Such burns take more than 3 weeks to heal and scar badly, so early tangential excision and grafting is indicated. Superficial dermal burns blanch with brisk refill and are very painful. Epidermal burns are red without blisters or staining. Waiting for eschar separation or six weeks of dressings invites infection, hypertrophic scars and contractures.`,
    },
    {
      id: 'q12',
      question: `A 2-year-old boy is brought with scalds of both feet and lower legs in a symmetrical "stocking" distribution with a sharp, straight upper margin; the soles are spared. The mother says he stepped into a bucket of hot water. Which is the most appropriate next step?`,
      options: [
        `Dress the burns and review in the outpatient clinic in 3 days`,
        `Discharge with silver sulfadiazine and advice on safety in the home`,
        `Refer to the dermatology clinic for a skin biopsy`,
        `Confront the mother and inform the police immediately from the emergency room`,
        `Admit the child, document carefully and involve the paediatric team and child protection services`,
      ],
      correctAnswer: 4,
      explanation: `Symmetrical stocking-distribution scalds with sharp tide-marks and sparing of soles pressed against the container suggest forced immersion; a child stepping in accidentally would splash and withdraw, producing irregular burns. The child should be admitted for treatment and safety, with careful documentation and referral through child protection procedures. Outpatient care or discharge could return him to harm. Biopsy is irrelevant. Confrontation in the emergency room is unhelpful; concerns are raised through the proper multidisciplinary process.`,
    },
    {
      id: 'q13',
      question: `A 4-year-old girl with a 6% TBSA scald treated as an outpatient returns on the third day with fever of 39.5°C, a diffuse erythematous rash, diarrhoea, vomiting and a capillary refill of 4 seconds. The burn looks clean. What is the most likely diagnosis?`,
      options: [
        `Toxic shock syndrome`,
        `Invasive Pseudomonas wound infection`,
        `Allergic reaction to silver sulfadiazine`,
        `Viral gastroenteritis unrelated to the burn`,
        `Measles`,
      ],
      correctAnswer: 0,
      explanation: `Toxic shock syndrome from toxin-producing Staphylococcus aureus colonising a burn typically affects young children with small scalds within the first few days, producing fever, rash, diarrhoea, vomiting and shock with an unimpressive wound. It needs urgent fluid resuscitation and anti-staphylococcal antibiotics. Invasive Pseudomonas infection usually shows wound changes and appears later. Drug allergy does not explain shock with diarrhoea. Gastroenteritis and measles should not be assumed in a burnt child with shock.`,
    },
    {
      id: 'q14',
      question: `A 38-year-old man with 50% TBSA burns is on day 4 in the burns unit and is planned for excision. Which agent should be avoided at induction of anaesthesia on this day and for many months after?`,
      options: [
        `Ketamine`,
        `Propofol`,
        `Rocuronium`,
        `Suxamethonium`,
        `Fentanyl`,
      ],
      correctAnswer: 3,
      explanation: `After about 48 hours from a major burn, extrajunctional acetylcholine receptors proliferate, and suxamethonium can cause life-threatening hyperkalaemia and cardiac arrest; the risk persists for many months. It may be used in the first 24 hours. Non-depolarising relaxants such as rocuronium are safe, though larger doses may be needed. Ketamine is valuable in burns for analgesia and haemodynamic stability. Propofol and fentanyl are routinely used with appropriate dosing.`,
    },
    {
      id: 'q15',
      question: `A 50-year-old man with 40% TBSA burns is on day 9. He has a temperature of 38.6°C, heart rate 115/min and white cell count 14 × 10^9/L, unchanged for several days, and is tolerating feeds. Wound swabs grow Pseudomonas. The wound looks unchanged. What is the best interpretation?`,
      options: [
        `Burn sepsis; start meropenem immediately`,
        `Invasive Pseudomonas wound infection; return to theatre urgently`,
        `Likely hypermetabolic response with wound colonisation; continue surveillance and wound care`,
        `Line sepsis; remove all cannulae and start vancomycin`,
        `Pneumonia; start empirical antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `Persistent mild fever, tachycardia and leucocytosis are expected in the hypermetabolic phase of a major burn, and swabs always grow organisms. Without new features (feed intolerance, new hyperglycaemia, thrombocytopenia, worsening wound, temperature above 39°C), this is colonisation rather than infection. Starting broad-spectrum antibiotics on these grounds selects resistance. Invasive infection needs wound changes or histology. Line sepsis and pneumonia require specific evidence, which is absent here.`,
    },
    {
      id: 'q16',
      question: `A 65-year-old man has an ulcer that has failed to heal for 8 months in a scar on his leg from a burn he sustained as a child. The ulcer has raised, everted edges and a palpable inguinal node. What is the most likely diagnosis?`,
      options: [
        `Venous ulcer`,
        `Basal cell carcinoma`,
        `Squamous cell carcinoma (Marjolin's ulcer)`,
        `Hypertrophic scar breakdown`,
        `Pyoderma gangrenosum`,
      ],
      correctAnswer: 2,
      explanation: `A chronic non-healing ulcer with everted edges arising in an old burn scar after a long latent period is Marjolin's ulcer, most commonly squamous cell carcinoma, which has a higher rate of nodal metastasis than ordinary cutaneous SCC. Biopsy and staging are essential. Basal cell carcinoma can occur but is less common and rarely metastasises to nodes. Venous ulcers have different sites and features. Scar breakdown and pyoderma do not explain everted edges and nodal spread.`,
    },
    {
      id: 'q17',
      question: `A 32-year-old builder has wet cement soaked through his trousers onto both knees for 4 hours. The skin is grey and leathery. What is the most appropriate initial management?`,
      options: [
        `Remove contaminated clothing, brush off residue and irrigate with copious water for a prolonged period, checking skin pH`,
        `Apply dilute vinegar to neutralise the alkali`,
        `Apply silver sulfadiazine immediately without irrigation`,
        `Irrigate with water for 5 minutes and discharge`,
        `Immediate fascial excision in the emergency room`,
      ],
      correctAnswer: 0,
      explanation: `Cement is a strong alkali causing liquefactive necrosis that continues while it remains in contact. Remove clothing, brush off residue and irrigate copiously and for a long period, using pH paper to confirm neutrality. Neutralisation with acid generates heat and delays definitive irrigation. Applying cream over residual alkali traps it. Five minutes is far too short for an alkali. Excision is a later decision once the depth is known.`,
    },
    {
      id: 'q18',
      question: `In planning excision and grafting for a 30-year-old woman with 35% TBSA deep dermal and full thickness burns, which statement reflects best practice?`,
      options: [
        `Wait for spontaneous eschar separation before grafting`,
        `Excise all the burns in a single session to minimise anaesthetics`,
        `Delay all surgery until the wounds are culture-negative`,
        `Begin staged excision once she is resuscitated, usually within the first week, with measures to limit blood loss`,
        `Use full thickness skin grafts to cover the excised areas`,
      ],
      correctAnswer: 3,
      explanation: `Early excision and grafting once resuscitation is complete, generally in the first week, reduces infection, hypermetabolism, scarring and length of stay. Large burns are excised in stages with tourniquets, dilute adrenaline and warming to limit blood loss and physiological stress. Waiting for separation invites sepsis. Excising 35% in one session risks massive haemorrhage and hypothermia. Burn wounds are never sterile, so waiting for negative cultures is futile. Full thickness grafts are impractical for large areas.`,
    },
    {
      id: 'q19',
      question: `Which topical burn agent is correctly matched with its characteristic adverse effect?`,
      options: [
        `Silver nitrate 0.5% solution: metabolic acidosis`,
        `Mafenide acetate: hyponatraemia and black staining`,
        `Silver sulfadiazine: hyperchloraemic metabolic acidosis`,
        `Povidone iodine: kernicterus in neonates`,
        `Silver sulfadiazine: transient leucopenia and pseudo-eschar formation`,
      ],
      correctAnswer: 4,
      explanation: `Silver sulfadiazine causes a transient leucopenia and forms a pseudo-eschar that hampers depth assessment; it is avoided near term and in neonates because of kernicterus. Mafenide is a carbonic anhydrase inhibitor causing hyperchloraemic metabolic acidosis and is painful. Silver nitrate leaches sodium and chloride, causing hyponatraemia, and stains black. Povidone iodine can cause iodine absorption with thyroid and renal effects, not kernicterus. The other options mismatch these well-known effects.`,
    },
    {
      id: 'q20',
      question: `A 26-year-old man arrives 40 minutes after jumping from a first-floor window to escape a house fire. He has 20% TBSA burns. Pulse is 130/min and blood pressure 80/50 mmHg. What is the most likely cause of his hypotension?`,
      options: [
        `Burn shock from capillary leak`,
        `Haemorrhage from an associated injury`,
        `Carbon monoxide poisoning`,
        `Neurogenic shock from the burn pain`,
        `Myocardial depression from burn mediators`,
      ],
      correctAnswer: 1,
      explanation: `Burn shock develops over hours as the capillary leak progresses; hypotension within the first hour of a 20% burn is unusual and should be assumed to be haemorrhage from another injury, here a fall from height. He needs a full ATLS primary survey with FAST, pelvic and chest imaging. Carbon monoxide causes neurological and cardiac effects but rarely early profound hypotension alone. Pain causes tachycardia and hypertension, not shock. Myocardial depression contributes later.`,
    },
    {
      id: 'q21',
      question: `An 80-year-old woman with 25% TBSA full thickness burns and inhalation injury is admitted. Using the revised Baux score, what is her score?`,
      options: [
        `105`,
        `80`,
        `25`,
        `112`,
        `122`,
      ],
      correctAnswer: 4,
      explanation: `The revised Baux score is age plus %TBSA plus 17 if inhalation injury is present: 80 + 25 + 17 = 122. The original Baux score without the inhalation term gives 105. 80 and 25 are simply age or burn size. 112 uses a wrong inhalation weighting. The score helps counselling and audit and indicates a high predicted mortality, but it should not be used alone to withhold treatment; goals of care should be discussed with the patient and family.`,
    },
    {
      id: 'q22',
      question: `A rural general hospital receives a 25-year-old man with 15% TBSA partial thickness burns. He is alert, swallowing normally and not vomiting, but intravenous fluids have run out and transfer is delayed by 12 hours. What is the most appropriate fluid strategy?`,
      options: [
        `Withhold all fluid until transfer`,
        `Free water by mouth as much as he wishes`,
        `Subcutaneous infusion of 5% dextrose`,
        `Measured oral rehydration solution with urine output monitoring`,
        `Rectal tap water enemas only`,
      ],
      correctAnswer: 3,
      explanation: `For moderate burns in an alert patient who can drink and is not vomiting, oral resuscitation with oral rehydration solution in measured volumes, guided by urine output, is endorsed by ISBI and WHO guidance for resource-limited settings. Withholding fluid risks burn shock and renal injury. Free water causes hyponatraemia. Subcutaneous dextrose is ineffective for volume replacement. Rectal fluid has a historical role in some settings but is less reliable than measured oral solution.`,
    },
    {
      id: 'q23',
      question: `A 34-year-old woman at 32 weeks' gestation has 30% TBSA flame burns. Which is the most important principle in her early management?`,
      options: [
        `Restrict fluid to half the calculated ATLS volume to avoid pulmonary oedema`,
        `Optimise maternal oxygenation and circulation with left lateral tilt and early obstetric involvement`,
        `Immediate caesarean section on arrival`,
        `Avoid oxygen because it harms the fetus`,
        `Apply silver sulfadiazine to all burns`,
      ],
      correctAnswer: 1,
      explanation: `Fetal survival depends on maternal oxygenation and perfusion, so resuscitate the mother fully with high-flow oxygen, left lateral tilt to relieve aortocaval compression and early obstetric involvement with fetal monitoring. Pregnant women may need more fluid, not less. Immediate delivery on arrival is not routine; timing is a multidisciplinary decision. Oxygen is essential, especially as fetal haemoglobin binds carbon monoxide avidly. Silver sulfadiazine is avoided near term because of the kernicterus risk.`,
    },
    {
      id: 'q24',
      question: `A 22-year-old man has a raised, red, itchy scar on the volar forearm 4 months after a deep dermal burn that took 5 weeks to heal. The scar stays within the original burn margins and is limiting elbow extension. What is the most appropriate first-line management?`,
      options: [
        `Pressure garment and silicone therapy with physiotherapy and splinting`,
        `Immediate surgical excision and primary closure`,
        `Radiotherapy to the scar`,
        `Reassurance that the scar will resolve completely without treatment`,
        `Wide excision with a 2 cm margin of normal skin`,
      ],
      correctAnswer: 0,
      explanation: `A raised scar confined to the original wound is hypertrophic, expected after a burn that took over 3 weeks to heal. First-line management is pressure garments, silicone, massage and physiotherapy with splinting to maintain extension; contracture release is considered if function fails to improve or after maturation. Early excision of an immature scar tends to recur. Radiotherapy is reserved for resistant keloids. Reassurance alone ignores the contracture. Wide excision is for malignancy.`,
    },
    {
      id: 'q25',
      question: `A 55 kg woman with 50% TBSA burns is on day 5. She is intubated, receiving enteral feeds, and her energy expenditure is very high. Which drug, first shown in a randomised trial in severely burnt children to reduce muscle catabolism, is used to modulate this hypermetabolic response?`,
      options: [
        `Enteral glutamine supplementation`,
        `Recombinant human growth hormone`,
        `Propranolol titrated to reduce heart rate by about 20%`,
        `High-dose intravenous hydrocortisone`,
        `Parenteral nutrition in place of enteral feeding`,
      ],
      correctAnswer: 2,
      explanation: `Propranolol reduced resting energy expenditure and muscle protein breakdown in burnt children in the randomised trial by Herndon and colleagues (2001), and is used to blunt hypermetabolism. Enteral glutamine did not improve outcomes in the large RE-ENERGIZE trial. Growth hormone increased mortality in critically ill adults. Hydrocortisone is not an anti-catabolic strategy and increases infection risk. Parenteral nutrition carries higher infection risk and is reserved for those who cannot be fed enterally.`,
    },
  ],
};

export default article;
