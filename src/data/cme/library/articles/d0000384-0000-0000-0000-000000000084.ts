import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Burns: Assessment, Resuscitation, and Surgical Management`,

  overview: `A burn is one of the most severe injuries the human body can survive. Within minutes it destroys the largest organ of the body, the skin, and within hours it sets off a systemic inflammatory response that affects every other organ: the circulation leaks, the lungs stiffen, the gut loses its barrier, the immune system fails and the metabolic rate climbs to levels seen in no other illness. A patient with a large burn who is well resuscitated in the first 24 hours can still die weeks later of sepsis, malnutrition or multiple organ failure, and a patient who survives can be left with contractures, hypertrophic scars and disfigurement that end his schooling, his work or his marriage. Burn care is therefore a long journey, and the surgeon must think from the first minute about the last.

In Nigeria and across West Africa burns are common and the burden falls mostly on children and on the poor. Hot water and hot pap scald toddlers at home, kerosene stoves and lanterns explode, adulterated fuel and gas cylinders ignite, and petroleum tanker and pipeline explosions have produced mass casualty burn disasters. Patients often reach a hospital late, after first aid with palm oil, raw egg, toothpaste or herbal pastes, already dehydrated and with infected wounds. Many hospitals have no burn unit, little blood, few dressings and too few trained nurses. A surgeon in this setting must be able to do the basics perfectly: estimate the burn size honestly, resuscitate by the hour against urine output, recognise and secure a threatened airway, release a constricting eschar, keep the wound clean, feed the patient, and remove dead tissue and close the wound before infection wins.

This lecture follows the patient's course. It starts with definitions, epidemiology and the mechanisms of injury, then the skin anatomy and pathophysiology that explain burn depth, burn shock and hypermetabolism. It covers assessment of depth and size with the classifications and charts examiners expect, the primary survey and referral criteria, inhalation injury and carbon monoxide and cyanide poisoning, fluid resuscitation with the ATLS 10th edition rates (and why the historical Parkland formula was replaced), escharotomy, wound care and topical agents, and the operative principles of early excision and grafting. Electrical and chemical burns, the metabolic, nutritional and infective complications, rehabilitation, reconstruction and prognosis follow. The lecture ends with special groups (children, the elderly, pregnant women) and with practical burn care where resources are limited. Medical students should master the assessment and resuscitation sections for the final MBBS examination; residents preparing for the WACS and NPMCN Part I and Part II examinations need the whole lecture, including the operative detail and the evidence behind current practice.`,

  learningObjectives: [
    `Define a burn, describe the mechanisms of thermal, electrical, chemical and radiation injury, and outline the global and Nigerian epidemiology of burns`,
    `Explain the pathophysiology of the burn wound (Jackson's zones) and of the systemic response, including burn shock, the hypermetabolic response and immune dysfunction`,
    `Classify burn depth clinically, estimate burn size with the rule of nines, the palm method and the Lund and Browder chart, and identify which burns need referral to a burn unit`,
    `Conduct the primary and secondary survey of a burned patient, recognise inhalation injury, and manage the airway, carbon monoxide and cyanide poisoning`,
    `Calculate and titrate fluid resuscitation using the ATLS 10th edition rates (2 mL/kg/% TBSA adults, 3 mL children, 4 mL high-voltage electrical), explain the targets and dangers of under-resuscitation and fluid creep, and adapt resuscitation for children`,
    `State the indications for and perform escharotomy of the limbs, chest and neck, and distinguish escharotomy from fasciotomy`,
    `Choose appropriate dressings and topical antimicrobials for burn wounds of different depths and sites`,
    `Describe the principles of early tangential excision and grafting, the types of skin graft and skin substitute, and methods to limit blood loss in burn surgery`,
    `Recognise and manage the complications of burns, including sepsis, Curling's ulcer, hypertrophic scarring, contracture and Marjolin's ulcer, and estimate prognosis with the revised Baux score`,
    `Adapt burn care for children, the elderly and pregnant women, and for hospitals with limited blood, dressings, monitoring and staff`,
  ],

  sections: [
    {
      title: `Definitions, Epidemiology and Mechanisms`,
      content: `A **burn** is an injury to the skin or other tissue caused by heat, electricity, chemicals, friction or radiation. Most burns are thermal, from hot liquids, flames or hot objects. A burn becomes a **major burn** when its size, depth, site, mechanism or the patient's age and comorbidity threaten life or function; in practice this means a burn needing formal fluid resuscitation, an inhalation injury, or a burn that will need surgery in a burn unit.

Three terms recur throughout burn care. **Total body surface area (TBSA) burned** is the percentage of the body surface that has partial thickness or full thickness injury; simple erythema is never counted. **Burn depth** is the deepest layer of skin destroyed, which determines whether the wound heals by itself. **Burn shock** is the hypovolaemic and distributive circulatory failure that follows a large burn, caused by massive capillary leak.`,
      subsections: [
        {
          title: `Global and Nigerian burden`,
          content: `The World Health Organization estimates that burns cause about 180,000 deaths each year worldwide, and that the great majority occur in low and middle income countries, mostly in the African and South East Asian regions. Non-fatal burns are a leading cause of disability, prolonged hospital stay, disfigurement and social exclusion. Children under five years and women in the home are at particular risk, and the risk is concentrated in poor households that cook on open fires or kerosene stoves and live in crowded rooms.

Hospital series from Nigeria consistently describe a similar pattern. Scalds predominate in young children, usually from hot water, hot soups, pap or tea in the kitchen. Flame burns predominate in adults, often from kerosene or petrol, adulterated fuel, gas cylinder explosions, illegal fuel storage at home, and road tanker or pipeline explosions that produce many casualties at once. Electrical burns occur in electricians, in people stealing cables and in children. Chemical burns include assault with acid, a form of violence that deliberately targets the face. Delayed presentation, harmful traditional first aid, inability to pay for care and shortage of burn units contribute to high mortality in large burns. Exact figures vary between centres and studies, and the student should quote local data only from published series.`,
        },
        {
          title: `Mechanisms of burn injury`,
          content: `The mechanism predicts the depth, the associated injuries and the hidden dangers.

| Mechanism | Typical scenario | Usual depth | Hidden dangers |
| --- | --- | --- | --- |
| Scald (hot liquid) | Toddler pulls a pot of hot water or pap | Superficial to deep dermal; deeper with oils, soups and immersion | Non-accidental injury in children |
| Flame | Kerosene stove explosion, petrol fire, clothing ignites | Deep dermal or full thickness | Inhalation injury, carbon monoxide, trauma from blast or jumping |
| Flash | Gas cylinder or fuel vapour ignition | Often superficial, exposed areas | Airway and eye injury |
| Contact | Exhaust pipe, iron, hot metal, coal | Deep, localised | Epilepsy, intoxication or neuropathy explaining prolonged contact |
| Electrical | High voltage cable, domestic current | Small skin wounds, deep tissue destruction | Arrhythmia, myoglobinuria, compartment syndrome, fractures |
| Chemical | Acid assault, industrial alkali, cement | Progressive while agent remains | Systemic toxicity (hydrofluoric acid, phenol), eye injury |
| Radiation | Sunburn, radiotherapy | Usually superficial, late fibrosis | Chronic ulceration, malignancy |
| Friction | Road traffic road rash | Abrasion plus thermal injury | Embedded debris, tattooing |

The severity of a thermal burn depends on the temperature and the duration of contact. Human skin tolerates 44 °C for several hours, but at 60 °C full thickness necrosis can occur within seconds, and hot oil and molten material exceed 100 °C. Thin skin (children, the elderly, the inner arm, the eyelids) burns more deeply than thick skin (palms, soles, back) for the same exposure.`,
        },
      ],
    },
    {
      title: `Skin Anatomy and Burn Pathophysiology`,
      content: `Understanding burn depth depends on knowing what lies at each level of the skin. The epidermis is a stratified keratinised epithelium with no blood vessels, renewed from its basal layer. The dermis beneath contains the papillary dermis with its capillary loops and the reticular dermis with thick collagen. Hair follicles, sebaceous glands and sweat glands are epidermal structures that dip deep into the reticular dermis and even into fat. These **adnexal structures** are lined by epithelial cells, and they are the reason a partial thickness burn can heal: epithelium grows out from each surviving follicle and gland and spreads across the wound. The deeper the burn, the fewer adnexa survive, and the slower and more scarred the healing. When the whole dermis is destroyed, epithelium can come only from the wound edges, and any wound larger than a few centimetres will not heal without grafting.

The skin performs functions that are lost after a burn: a barrier to microbes, a barrier to water loss (evaporative loss through burned skin can exceed several litres per day in a large burn), thermoregulation, sensation, immune surveillance, vitamin D synthesis, and appearance and social identity.`,
      subsections: [
        {
          title: `Jackson's three zones of the burn wound`,
          content: `Douglas Jackson of Birmingham described three concentric zones in the burn wound (his classic paper on burn depth appeared in 1953), and the concept still guides treatment.

| Zone | Location | Pathology | Fate |
| --- | --- | --- | --- |
| Coagulation | Centre, point of maximum heat | Irreversible protein coagulation and cell death | Necrotic; must be removed |
| Stasis (ischaemia) | Surrounding the centre | Reduced perfusion, microthrombi, vasoconstriction | Salvageable, or converts to necrosis |
| Hyperaemia | Outermost | Vasodilatation from inflammation | Recovers fully unless sepsis or prolonged hypoperfusion |

The **zone of stasis** is the target of early care. Hypovolaemia, infection, oedema, desiccation, hypothermia and pressure on the wound all push it to necrosis, so that a burn that looked deep dermal on the first day appears full thickness by the third. This is called **burn wound conversion**. Adequate resuscitation, keeping the wound moist and clean, elevation and avoiding vasoconstriction protect it. This is why a burn should be reassessed for depth at 48–72 hours, and why poor resuscitation makes burns deeper as well as killing patients.`,
        },
        {
          title: `Burn shock and the systemic response`,
          content: `Once a burn exceeds roughly 20–30% TBSA in an adult, inflammatory mediators released from the wound (histamine, prostaglandins, bradykinin, leukotrienes, oxygen free radicals, cytokines such as interleukin 6 and tumour necrosis factor) cause a generalised increase in capillary permeability, not only in the burned tissue but throughout the body. Plasma, electrolytes and protein leak into the interstitium. The patient becomes hypovolaemic even though the total body water is increased, and oedema is massive. Myocardial contractility falls in the first hours, and systemic vascular resistance rises from catecholamines and vasopressin.

The leak is maximal in the first 8–12 hours and gradually closes over 18–24 hours, which is why resuscitation formulas give half the fluid in the first 8 hours and why colloid is more effective after the first 8–24 hours. Without resuscitation the patient develops hypovolaemic shock, acute kidney injury, gut ischaemia and death; with excessive resuscitation the oedema spreads to the lungs, abdomen, limbs and orbits.

Other early systemic effects include haemoconcentration (rising haematocrit) followed later by anaemia from red cell destruction, bleeding during surgery and suppressed marrow; hyperkalaemia from cell lysis early and hypokalaemia later; and haemoglobinuria or myoglobinuria in deep and electrical burns.`,
        },
        {
          title: `Hypermetabolism and immune dysfunction`,
          content: `After resuscitation, the **ebb phase** of low metabolic rate gives way within days to the **flow phase**, a prolonged hypermetabolic and catabolic state driven by catecholamines, cortisol and glucagon. In burns over 40% TBSA the resting energy expenditure can be about one and a half to twice normal. The patient has tachycardia, fever without infection (the hypothalamic set point rises), insulin resistance with hyperglycaemia, lipolysis, and severe muscle protein breakdown. Untreated, this leads to loss of lean body mass, poor wound and donor site healing, immune suppression and death. The response can persist for a year or more after a major burn, and in children it impairs growth.

Immunity is impaired at every level: loss of the skin barrier, a large mass of dead tissue as a culture medium, depressed neutrophil and lymphocyte function, and bacterial translocation from an ischaemic gut. Infection is the commonest cause of death after the first few days in a major burn.`,
        },
      ],
    },
    {
      title: `Assessment of Burn Depth`,
      content: `Depth determines whether a burn heals spontaneously, how long it takes, how badly it scars and whether it needs surgery. Older terms (first, second, third and fourth degree) persist in examinations and in older texts, but modern burn practice uses descriptive terms based on the layer destroyed.

| Depth | Old term | Layer injured | Appearance | Capillary refill | Sensation | Healing |
| --- | --- | --- | --- | --- | --- | --- |
| Epidermal (superficial) | First degree | Epidermis only | Red, dry, no blisters | Brisk | Painful | 5–7 days, no scar; not counted in TBSA |
| Superficial partial thickness (superficial dermal) | Second degree | Epidermis and papillary dermis | Pink, moist, blisters, glistening base | Brisk, blanches | Very painful | 10–14 days, minimal scar |
| Deep partial thickness (deep dermal) | Second degree | Into reticular dermis | Blotchy red or white, may have blisters, drier | Sluggish or absent | Reduced; pressure felt | Over 3 weeks, hypertrophic scar likely; usually grafted |
| Full thickness | Third degree | Whole dermis | White, waxy, brown or leathery; thrombosed veins visible | Absent | Insensate | Only from edges; needs excision and grafting |
| Full thickness with deeper injury | Fourth degree | Fat, muscle, tendon or bone | Charred, exposed deep structures | Absent | Insensate | Excision, flaps or amputation |

The key practical division is between burns expected to heal within about **2–3 weeks** (epidermal and superficial dermal), which can be treated with dressings, and burns that will not (deep dermal and full thickness). A wound that takes more than three weeks to heal has a high risk of hypertrophic scarring, and this is the main argument for excising and grafting deep dermal burns early.`,
      subsections: [
        {
          title: `Bedside tests of depth`,
          content: `Assessment is clinical and is best done after the wound is cleaned and blisters are deroofed, because an intact blister hides the colour of the base.

- **Colour and moisture**: pink and moist suggests superficial; white, cherry red with fixed staining, brown or black suggests deep.
- **Capillary refill**: press with a gloved finger or a glass slide. Blanching with brisk return indicates a living dermal plexus. Fixed staining that does not blanch means extravasated haemoglobin in a deep dermal or full thickness burn.
- **Sensation**: test pinprick with a sterile needle. A painful pinprick suggests superficial; dull pressure only suggests deep dermal; absent sensation suggests full thickness.
- **Hair pull**: hairs that pull out easily and painlessly indicate destruction of the follicles and therefore a deep burn.
- **Bleeding on needle prick**: brisk bright bleeding suggests a living dermis; no bleeding suggests full thickness.

Even experienced burn surgeons estimate intermediate depth correctly only about two thirds of the time on the first day. Laser Doppler imaging measures dermal perfusion between 48 hours and 5 days after injury and predicts healing time accurately, but it is rarely available in our setting. In practice the most reliable test is **serial clinical review**: reassess at 48–72 hours and again around the tenth day, and plan surgery for any area that is clearly not going to heal by three weeks.`,
        },
        {
          title: `Pitfalls in depth assessment`,
          content: `- Dark skin makes colour change harder to read; rely more on capillary refill, sensation and texture. A full thickness burn in a dark-skinned patient may look pale grey or brown rather than white.
- Early scald wounds in children often look superficial on day one and declare themselves deeper later.
- Hot oil, molten plastic, tar and prolonged contact burns are deeper than they look.
- Electrical and chemical burns have more tissue damage beneath the skin than the surface suggests.
- Infection, desiccation and poor resuscitation convert a burn to a deeper one; a depth estimate is a prediction, not a final verdict.`,
        },
      ],
    },
    {
      title: `Estimating Burn Size`,
      content: `Burn size drives the decision to give formal fluid resuscitation, the volume of fluid, the need for referral and the prognosis. It is therefore one of the most important numbers in burn care, and it is frequently wrong. Studies of referrals to burn units show that small burns are commonly overestimated and large burns sometimes underestimated, and that erythema is often counted wrongly. Overestimation leads to over-resuscitation, and underestimation to shock.

Only **partial thickness and full thickness** burns are included. Erythema alone (epidermal burns) is excluded. The estimate should be done after the patient is fully undressed and cleaned, and log rolled to inspect the back, and it should be repeated after the first wound cleaning.`,
      subsections: [
        {
          title: `Rule of nines and the palm method`,
          content: `The **Wallace rule of nines** divides the adult body into areas of 9% or multiples of 9%.

| Region | Adult % TBSA |
| --- | --- |
| Head and neck | 9 |
| Each upper limb | 9 |
| Anterior trunk | 18 |
| Posterior trunk | 18 |
| Each lower limb | 18 |
| Perineum and genitalia | 1 |

The rule of nines is quick and adequate for adults with medium and large burns. It is inaccurate in children, whose head is proportionately much larger and legs smaller, and in obese adults.

The **palm method** uses the patient's own palm with the fingers adducted, which represents about 1% of the patient's TBSA (the palm without the fingers is about 0.5%). It is useful for small or scattered burns. For very large burns it is easier to estimate the unburned area with the palm and subtract it from 100.`,
        },
        {
          title: `Lund and Browder chart`,
          content: `The **Lund and Browder chart**, published in 1944, is the most accurate clinical method and should be used for every child and for documented assessment in adults. It assigns a percentage to each body region and adjusts the head, thighs and legs for age.

| Area | Birth | 1 year | 5 years | 10 years | 15 years | Adult |
| --- | --- | --- | --- | --- | --- | --- |
| Half of head (A) | 9.5 | 8.5 | 6.5 | 5.5 | 4.5 | 3.5 |
| Half of one thigh (B) | 2.75 | 3.25 | 4 | 4.5 | 4.5 | 4.75 |
| Half of one lower leg (C) | 2.5 | 2.5 | 2.75 | 3 | 3.25 | 3.5 |

The letters refer to the anterior or posterior half of each region; so at birth the whole head (front and back) is about 19% of TBSA, compared with about 7% in an adult. A practical rule for children: in an infant the head and neck is about 18% and each lower limb about 14%; for each year of age above one, take about 1% from the head and add about 0.5% to each leg, reaching adult proportions at around ten years of age.

Mobile phone and computer applications based on the Lund and Browder chart improve accuracy and are now widely used; whichever method is used, the chart should be drawn and filed in the notes.`,
        },
      ],
    },
    {
      title: `Initial Assessment and Emergency Care`,
      content: `The first hour of burn care decides much of what follows. The burned patient is a trauma patient: the burn is obvious, but the airway injury, the head injury from a fall, the pneumothorax from a blast or the cervical spine fracture from jumping out of a window may not be. Follow the ATLS sequence and do not be distracted by the burn.`,
      subsections: [
        {
          title: `First aid`,
          content: `- **Stop the burning process.** Remove the patient from the source, smother flames (stop, drop and roll), and remove clothing and jewellery, which hold heat and later act as tourniquets. Molten material stuck to skin is cooled, not peeled.
- **Cool the burn** with cool running tap water (about 8–25 °C) for **20 minutes**. Cooling is effective up to about three hours after injury, reduces pain, and limits the depth of the burn. Ice and iced water are harmful: they cause vasoconstriction and deepen the injury.
- **Keep the patient warm.** Cool the burn, not the patient. Children and patients with large burns become hypothermic quickly; stop cooling if the patient shivers or the core temperature falls.
- **Cover** the burn with clean cling film laid in strips (not wrapped round a limb) or a clean dry sheet. Cling film is transparent, non-adherent and reduces pain.
- **Do not apply** palm oil, raw egg, toothpaste, kerosene, herbal pastes, cow dung or sand. These traditional applications, common in our communities, delay assessment, introduce infection and can deepen the burn. Ask about them and clean them off gently.
- Chemical burns are irrigated with copious water; electrical injuries require the current to be switched off before anyone touches the victim.`,
        },
        {
          title: `Primary survey in the burned patient`,
          content: `1. **Airway with cervical spine control.** Look for facial burns, singed nasal hairs, soot in the mouth, hoarseness, stridor and oedema of the lips and tongue. If the airway is threatened, intubate early with an uncut tube (see the inhalation injury section).
2. **Breathing.** Give high-flow oxygen (15 L/min via a non-rebreathing mask) to every patient with a major burn or suspected smoke inhalation. Look for circumferential chest burns restricting ventilation, which need escharotomy, and for blast injuries.
3. **Circulation.** Insert two large-bore cannulae, through burned skin if necessary; intraosseous access is acceptable in children and adults when veins cannot be found. Take blood for full blood count, urea and electrolytes, glucose, group and save, and carboxyhaemoglobin and arterial gases if available. Check the circulation of circumferentially burned limbs. Early shock (within the first hour) is rarely due to the burn alone: look for bleeding from other injuries.
4. **Disability.** Assess conscious level with the AVPU or Glasgow Coma Scale and the pupils. Confusion suggests hypoxia, carbon monoxide or cyanide poisoning, head injury or intoxication, not the burn itself.
5. **Exposure with environmental control.** Undress fully, log roll, estimate TBSA and depth, then cover and warm the patient.

The **secondary survey** follows: a full head to toe examination and an AMPLE history, including the time of injury (fluid is calculated from this, not from arrival), mechanism, enclosed space, duration of exposure, loss of consciousness, first aid applied, tetanus status and weight. Insert a urinary catheter in every patient needing formal resuscitation and a nasogastric tube in burns over about 20% TBSA, intubated patients and those who are vomiting. Give tetanus prophylaxis according to the immunisation history. Give adequate intravenous opioid analgesia titrated in small doses; intramuscular injections are absorbed unpredictably in burn shock.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `Investigations support clinical assessment; they never replace an hourly urine chart or a careful look at the airway.

| Investigation | When | What it tells you |
| --- | --- | --- |
| Full blood count, packed cell volume | All major burns, repeated daily in the first days | Early rise in haematocrit means haemoconcentration from capillary leak; later anaemia from red cell loss and surgery |
| Urea, creatinine and electrolytes | Baseline and at least daily during resuscitation | Rising creatinine suggests under-resuscitation or myoglobin injury; early hyperkalaemia from cell lysis; hyponatraemia with hypotonic fluids |
| Blood glucose | All patients, frequently in children | Stress hyperglycaemia is common; hypoglycaemia in small children without dextrose maintenance |
| Arterial blood gas with lactate | Major burns, suspected inhalation | Base deficit and lactate track perfusion; a high lactate despite resuscitation suggests cyanide or a missed injury |
| Carboxyhaemoglobin by co-oximetry | Any enclosed space fire | Confirms CO exposure; the level falls with time and oxygen, so a low value hours later does not exclude earlier poisoning |
| Creatine kinase and urine for myoglobin | Electrical, crush and deep extensive burns | Rising CK and dark urine mean rhabdomyolysis; raise the urine output target |
| 12-lead ECG | Electrical injury, elderly, hyperkalaemia, CO poisoning | Arrhythmia, ischaemia or conduction changes need cardiac monitoring |
| Chest radiograph | Inhalation injury, intubated patients, blast | Often normal early; baseline for later pneumonia or ARDS |
| Group and cross-match | Major burns, before excision | Excision of large burns needs blood ready before starting |
| Wound swabs | On admission and regularly thereafter | Surveillance of colonising organisms and resistance; a positive swab alone is not infection |
| Pregnancy test | Women of reproductive age | Changes drug choice, oxygen therapy and the need for obstetric input |

A useful bedside rule: a patient who is passing adequate urine, is mentally clear, has warm unburned peripheries and a falling lactate is adequately resuscitated, whatever the formula said.`,
        },
        {
          title: `Minor burns managed as outpatients`,
          content: `Most burns are small and are managed without admission. A burn is suitable for outpatient care when it is superficial, small (under about 10% TBSA in adults and 5% in children), does not involve a special area, is not circumferential, is not electrical or chemical, and the patient can return for review and has adequate support at home.

1. Cool the burn if within three hours, give oral analgesia, and check tetanus status.
2. Clean the wound, deroof large or tense blisters, and remove debris and traditional applications.
3. Apply a simple non-adherent dressing (paraffin gauze, silicone, foam or silver dressing) or honey, and elevate a burned limb.
4. Review at 48–72 hours to reassess depth and look for infection, then every few days.
5. Refer any burn that has not healed by about two weeks for assessment for grafting.
6. Teach the patient to recognise infection (spreading redness, fever, increasing pain, offensive discharge) and, in a young child, the signs of toxic shock syndrome.`,
        },
        {
          title: `Who needs admission or a burn unit`,
          content: `Criteria for referral to a specialist burn service vary between national guidelines; the American Burn Association, the Australian and New Zealand Burn Association and the National Burn Care Referral Guidance in the United Kingdom use similar principles. The following summarises them.

| Category | Indications for referral or admission |
| --- | --- |
| Size | Partial thickness over 10% TBSA in adults (some use 15–20%), over 5–10% in children, or any full thickness burn of significant size |
| Site | Face, hands, feet, genitalia, perineum, or across major joints |
| Mechanism | Electrical (especially high voltage), chemical, inhalation injury, high pressure steam |
| Circumferential | Any circumferential burn of a limb, the chest or the neck |
| Patient | Extremes of age, significant comorbidity (diabetes, heart, renal or lung disease), pregnancy, associated trauma |
| Social | Suspected non-accidental injury, self-harm, assault, inability to care at home |

Formal intravenous resuscitation is generally needed in burns over **15% TBSA in adults and 10% in children** in British practice, and the ATLS course uses 20% in adults; burns below these sizes can usually be managed with oral fluids if the patient is drinking. Before transfer to another centre, secure the airway if it may deteriorate during the journey, start fluids, insert a catheter, give analgesia, cover the wounds with cling film or clean sheets (no creams, which obscure assessment), keep the patient warm, and send a written record of the times, fluids given, urine output and the burn chart.`,
        },
      ],
    },
    {
      title: `Inhalation Injury and Airway Management`,
      content: `Inhalation injury is present in a substantial proportion of patients admitted with major flame burns and is one of the strongest predictors of death; it adds roughly the same mortality as a burn of about 17% TBSA in the revised Baux score. It also increases the fluid requirement. Three distinct problems are grouped under the term, and they need different treatment.

| Component | Mechanism | Onset | Key features | Treatment |
| --- | --- | --- | --- | --- |
| Upper airway (supraglottic) injury | Direct heat to pharynx and larynx | Oedema develops over hours, peaks at 24–48 h | Hoarseness, stridor, drooling, swelling of tongue and lips | Early intubation before obstruction |
| Lower airway and parenchymal injury | Chemical injury from smoke particles and toxic gases | Hours to days | Bronchorrhoea, wheeze, casts, hypoxia, pneumonia, ARDS | Ventilatory support, bronchial toilet, nebulised heparin in some units |
| Systemic toxicity | Carbon monoxide and hydrogen cyanide | Immediate | Confusion, coma, lactic acidosis, cardiac arrest | 100% oxygen; hydroxocobalamin for cyanide |

Heat is rarely transmitted below the vocal cords because the upper airway is a very efficient heat exchanger, except with steam or explosion of hot gases. Injury below the cords is chemical.`,
      subsections: [
        {
          title: `Recognising the threatened airway`,
          content: `Suspect inhalation injury with any of the following:

- Burn sustained in an enclosed space (a room, a car, a bus), or with loss of consciousness
- Deep burns of the face and neck, singed nasal hairs and eyebrows
- Soot in the nose, mouth or sputum (carbonaceous sputum)
- Hoarseness, change in voice, stridor, brassy cough
- Swelling of the lips, tongue or oropharynx
- Respiratory distress, wheeze, or altered consciousness

A normal chest radiograph and normal oxygen saturation do not exclude inhalation injury: the radiograph is usually normal for the first day or two, and pulse oximetry reads carboxyhaemoglobin as oxyhaemoglobin. Fibreoptic bronchoscopy is the standard for diagnosis and grading where available, showing soot, erythema, oedema, ulceration and mucosal sloughing.`,
        },
        {
          title: `Indications and technique for intubation`,
          content: `The upper airway swells progressively for 24–48 hours, and resuscitation fluid makes it worse. A patient who is talking with a slightly hoarse voice at the first hour may be impossible to intubate at the sixth hour. The decision must be made early and by the most experienced person available.

Indications for early intubation include stridor or signs of airway obstruction; deep burns of the face and neck or circumferential neck burns; extensive burns (often quoted as over 40% TBSA) where massive oedema is expected; oedema of the oropharynx; reduced consciousness or inability to protect the airway; respiratory failure; and the need for safe transfer over long distances when the airway may deteriorate.

Use an **uncut endotracheal tube** of adequate size (at least 7.5–8.0 mm internal diameter in adults, to allow bronchoscopy and clearance of secretions), because facial swelling will pull a cut tube out of the larynx. Secure it with ties rather than tape on burned skin. Suxamethonium is safe in the first 24 hours but must be avoided from about 48 hours after the burn until the wounds are healed, because the proliferation of extrajunctional acetylcholine receptors causes life-threatening hyperkalaemia. Prophylactic intubation should not be done casually: unnecessary intubation has its own complications, and many patients with only facial flash burns can be observed closely in a high dependency area.`,
        },
        {
          title: `Carbon monoxide and cyanide poisoning`,
          content: `**Carbon monoxide (CO)** binds haemoglobin with about 200–250 times the affinity of oxygen, shifts the oxygen dissociation curve to the left and inhibits cytochrome oxidase. The patient may have headache, nausea, confusion, seizures, coma and myocardial ischaemia. The classical cherry red colour is a late and unreliable sign. Pulse oximetry is falsely normal; diagnosis needs co-oximetry of arterial or venous blood. Levels over about 10% indicate significant exposure, and over 20–30% are usually symptomatic. Treatment is **100% oxygen**, which shortens the half-life of carboxyhaemoglobin from about 4–5 hours breathing room air to around 60–90 minutes. Continue until levels are below about 5–10% and symptoms resolve. Hyperbaric oxygen is used in some countries for severe poisoning, but the evidence is conflicting, and it is impractical in a burned patient needing resuscitation.

**Hydrogen cyanide** is released by burning plastics, foam, wool and silk in house and vehicle fires. It blocks cytochrome oxidase and cellular oxygen use. Suspect it in a patient from an enclosed space fire with coma, cardiovascular collapse and a **persistent high lactate (over about 8–10 mmol/L) despite resuscitation and oxygen**. The preferred antidote is **hydroxocobalamin 5 g intravenously in adults (70 mg/kg in children)**, which binds cyanide to form cyanocobalamin; it turns the skin and urine red and interferes with some laboratory tests. Older regimens with sodium nitrite and sodium thiosulfate cause methaemoglobinaemia, which worsens oxygen delivery in a patient already poisoned with CO, and are less suitable.`,
        },
      ],
    },
    {
      title: `Fluid Resuscitation`,
      content: `The goal of burn resuscitation is to maintain organ perfusion through the period of capillary leak with the **least fluid necessary**. Both extremes kill. Under-resuscitation causes shock, acute kidney injury, burn wound conversion and multiple organ failure; over-resuscitation causes pulmonary oedema, abdominal compartment syndrome, limb and orbital compartment syndromes, airway swelling and deepening of the burn from oedema. Formulas provide a starting rate only; the patient's response decides what happens next.`,
      subsections: [
        {
          title: `ATLS fluid rates and the historical Parkland formula`,
          content: `The unit protocol is **ATLS (10th edition)**:

**Volume of crystalloid in the first 24 hours = rate × body weight (kg) × % TBSA burned**, with a rate of **2 mL in adults with thermal burns**, 3 mL in children under 14 (or 30 kg or less when the age is unknown) and 4 mL in high-voltage electrical injury

- Use **Hartmann's solution (compound sodium lactate) or Ringer's lactate**. Large volumes of 0.9% saline cause hyperchloraemic metabolic acidosis.
- Give **half in the first 8 hours from the time of injury**, and the second half over the next 16 hours.
- If the patient arrives late, the first half is given over the remaining time to the eighth hour after injury, not over eight hours from arrival; this means a higher hourly rate, which must then be titrated carefully to response.
- Count only partial and full thickness burns, and use the patient's measured or best estimated weight.

A worked example: a 70 kg man with 30% TBSA flame burns sustained at 08:00. Total = 2 × 70 × 30 = 4,200 mL. Half (2,100 mL) is due by 16:00, at about 262 mL/h if started at the time of injury. If he arrives at 10:00 having received nothing, the 2,100 mL must be given over the six hours to 16:00, at 350 mL/h. The remaining 2,100 mL runs from 16:00 to 08:00 the next day at about 131 mL/h.

The **Parkland formula**, developed by Baxter and Shires at Parkland Hospital, Dallas, used 4 mL/kg/% TBSA for every thermal burn. It is the historical formula, now replaced by ATLS 2 mL for adult thermal burns, because most patients actually received more than the Parkland calculation and fluid creep became a greater threat than under-resuscitation. Whatever the starting figure, the infusion rate must be adjusted every hour.`,
        },
        {
          title: `Comparison of resuscitation formulas`,
          content: `| Formula | First 24 hours | Second 24 hours | Comment |
| --- | --- | --- | --- |
| Parkland (historical) | Ringer's lactate 4 mL/kg/% TBSA | Colloid and dextrose to maintain output | Historical; replaced by ATLS 2 mL for adult thermal burns because it overestimates need |
| Modified Brooke | Ringer's lactate 2 mL/kg/% TBSA | Colloid 0.3–0.5 mL/kg/% TBSA plus dextrose | Lower volume; used in US military practice |
| ATLS (10th edition) / ABA: **unit protocol** | 2 mL/kg/% TBSA adults, 3 mL/kg/% TBSA children under 14, 4 mL/kg/% TBSA high voltage electrical | Titrated | Starting rate only; titrate to urine output |
| Muir and Barclay | Plasma (colloid) 0.5 mL × kg × % TBSA per period, in six periods over 36 hours | Part of the 36 hour regimen | Historical UK colloid formula; examination favourite |
| Galveston (paediatric) | 5,000 mL/m² burned plus 2,000 mL/m² total body surface area | Adjusted | Based on body surface area; for children |

Colloid in the first 8–12 hours leaks out with the crystalloid and offers no advantage. From about 8–24 hours onwards, **albumin** (for example 5% albumin) can be used as a **rescue** when crystalloid requirements are rising far above the predicted values, and it reduces total volume. Hypertonic saline has been used to reduce volume but carries a risk of hypernatraemia and is not standard. In the second 24 hours, the leak has largely closed, fluids are reduced, and maintenance requirements plus evaporative losses are given, with dextrose-containing fluid and enteral feeding.`,
        },
        {
          title: `Monitoring and titration`,
          content: `**Urine output is the main guide** to resuscitation, measured hourly through a urinary catheter and charted.

| Patient | Target urine output |
| --- | --- |
| Adult | 0.5–1 mL/kg/h (about 35–70 mL/h for a 70 kg adult) |
| Child under 14 (or 30 kg or less when the age is unknown) | 1–1.5 mL/kg/h |
| Myoglobinuria, haemoglobinuria or high-voltage electrical injury | 1–1.5 mL/kg/h (about 75–100 mL/h in adults) until the urine clears |

If urine output falls below target for two consecutive hours, increase the infusion rate by about one third; if it exceeds the target substantially (more than about 1 mL/kg/h in adults) for two to three hours, reduce the rate by about one third. Do not give diuretics to achieve a urine output in the early resuscitation phase: they produce urine at the expense of the circulation and mask hypovolaemia (the exception is mannitol in myoglobinuria under specialist direction). Do not give fluid boluses for a single low hourly reading unless the patient is hypotensive.

Other monitoring includes heart rate (a tachycardia of 100–120 beats per minute is usual and is not itself a target), blood pressure (non-invasive cuffs are unreliable over oedematous burned limbs, and arterial lines are used in major burns), mental state, capillary refill of unburned skin, core temperature, haematocrit, serum sodium and potassium, blood glucose, base deficit and lactate. Central venous pressure is a poor guide in burns. A rising base deficit or lactate with adequate urine output should prompt a search for CO or cyanide poisoning, missed injuries, compartment syndrome or inadequate resuscitation.`,
        },
        {
          title: `Fluid creep and its consequences`,
          content: `**Fluid creep**, a term popularised by Pruitt in 2000, describes the tendency of modern resuscitation to give far more than the Parkland prediction, often 6 mL/kg/% TBSA or more. Causes include overestimation of TBSA, liberal opioid use causing vasodilatation, boluses for every low hourly urine output, failure to turn the rate down when urine output is high, and inhalation injury.

Consequences include airway oedema, pulmonary oedema and ARDS, compartment syndromes of unburned limbs and the orbit, and **abdominal compartment syndrome** (intra-abdominal hypertension with organ dysfunction). Measure bladder pressure through the urinary catheter in large burns when the volume given exceeds about 250 mL/kg in the first 24 hours (the Ivy index), or when the abdomen becomes tense, ventilation pressures rise or urine output falls despite fluid. Sustained bladder pressure over 20 mmHg with new organ dysfunction defines abdominal compartment syndrome. Treat with sedation and paralysis, escharotomy of the trunk, drainage of ascites, reducing fluid, and decompressive laparotomy as a last resort, which carries a very high mortality.`,
        },
        {
          title: `Resuscitation in children`,
          content: `Children have a larger surface area relative to their weight, smaller glycogen stores and less physiological reserve.

- Start formal resuscitation at about **10% TBSA**.
- Calculate the resuscitation volume at the ATLS child rate of 3 mL/kg/% TBSA (children under 14), and in addition give **maintenance fluid containing dextrose** (for example 0.45% sodium chloride with 5% dextrose, or a balanced isotonic solution with 5% dextrose, depending on local policy), calculated by the Holliday and Segar formula: 4 mL/kg/h for the first 10 kg, 2 mL/kg/h for the next 10 kg, and 1 mL/kg/h for each kilogram above 20 kg.
- Monitor blood glucose at least every four hours; hypoglycaemia is common in young children.
- Target urine output 1–1.5 mL/kg/h in children.
- Watch for hyponatraemia and cerebral oedema with hypotonic fluids.`,
        },
        {
          title: `Oral resuscitation where intravenous care is limited`,
          content: `Where intravenous fluids, cannulae or monitoring are scarce, or in mass casualty incidents, oral and enteral resuscitation with oral rehydration solution has been used successfully for moderate burns in alert patients without vomiting or ileus. Practice guidelines from the International Society for Burn Injuries support enteral resuscitation for patients with modest burns (roughly 15–20% TBSA or less in adults, smaller in children) when intravenous treatment is not possible, using sodium-containing solutions such as WHO oral rehydration solution, and monitoring urine output and thirst. Plain water must not be used for large volumes because it causes hyponatraemia. Oral resuscitation does not replace intravenous fluids in larger burns or shocked patients.`,
        },
      ],
    },
    {
      title: `Escharotomy and Compartment Syndromes`,
      content: `A full thickness burn produces **eschar**, a rigid, inelastic layer of dead dermis. When eschar encircles a limb, the chest or the neck, the oedema that forms beneath it during resuscitation cannot expand outwards. Pressure rises, first obstructing venous return and then arterial inflow in a limb, or restricting chest wall movement and ventilation. Release is by **escharotomy**: a longitudinal incision through the full thickness of the eschar down to subcutaneous fat, allowing the edges to spring apart.`,
      subsections: [
        {
          title: `Indications`,
          content: `- **Limbs**: circumferential or near circumferential deep burns with signs of impaired circulation: increasing pain (if any sensation remains), paraesthesia, cold, pale or cyanosed extremity, delayed capillary refill in unburned digits, falling or absent Doppler signals. Loss of pulses is a late sign; do not wait for it. Increasing compartment pressure, if measured, supports the decision.
- **Chest and abdomen**: circumferential or near circumferential deep burns of the trunk with rising airway pressures, falling tidal volumes, hypoxia or hypercapnia, or in children with diaphragmatic breathing who are tiring. Trunk escharotomy also helps intra-abdominal hypertension.
- **Neck**: circumferential deep burns contributing to venous congestion of the head or airway compromise.
- **Digits**: deep circumferential finger burns with impaired circulation, usually in a burn unit.

Most escharotomies are needed within the first 6–24 hours, as oedema develops. Prophylactic escharotomy at the referring hospital before a long transfer is reasonable for a deep circumferential burn that is likely to need it on the way.`,
        },
        {
          title: `Technique`,
          content: `1. Explain to the patient or family, and give analgesia and sedation; full thickness eschar is insensate, but the incision will reach living tissue at the ends and edges. It is a bedside or theatre procedure with diathermy or a scalpel.
2. Prepare the skin with antiseptic and use sterile technique.
3. **Limbs**: incise along the **mid-medial and mid-lateral lines**, through the eschar only, until fat bulges into the wound and the edges separate. Extend the incision over the full length of the deep burn, onto 1 cm of unburned skin at each end, and across joints. In the upper limb keep the arm in the anatomical position (palm forward). At the elbow the medial incision passes **anterior** to the medial epicondyle, because the ulnar nerve lies behind it. At the knee the lateral incision must not be carried across the neck of the fibula, where the common peroneal nerve winds superficially around the bone.
4. **Hand**: dorsal incisions over the second and fourth intermetacarpal spaces, and mid-lateral incisions on the digits avoiding the contact surfaces and the neurovascular bundles; usually done by a hand or burn surgeon.
5. **Chest**: bilateral incisions in the anterior axillary lines, joined by a transverse incision along the costal margin or upper abdomen, forming a shield (chevron) shape that allows the anterior chest to move as a plate.
6. **Neck**: lateral incisions avoiding the external jugular veins and anterior structures.
7. Achieve haemostasis with diathermy, compression or haemostatic agents; escharotomies can bleed briskly. Dress with a topical antimicrobial. Reassess circulation and ventilation immediately and hourly afterwards.

If circulation does not return after an adequate escharotomy, suspect **compartment syndrome beneath the fascia**, which needs **fasciotomy**: typical after high voltage electrical injury, crush, delayed presentation or massive resuscitation. Escharotomy divides only the eschar; fasciotomy divides the deep fascia of the muscle compartments and is done in theatre.`,
        },
      ],
    },
    {
      title: `Burn Wound Care: Dressings and Topical Agents`,
      content: `The aims of wound care are to prevent infection, keep the wound moist and protect the zone of stasis, relieve pain, promote epithelialisation in superficial burns, and prepare deep burns for surgery. The first wound care should take place once the patient is stable, under analgesia, and should include gentle washing with clean water or saline and mild soap or chlorhexidine, removal of loose skin and traditional applications, and assessment of depth and size.

Blisters are debated. Small intact blisters on the palm and sole can be left. Larger blisters, tense blisters, blisters over joints and blisters with cloudy fluid should be deroofed or aspirated, because blister fluid contains inflammatory mediators and the wound base cannot be assessed beneath them.`,
      subsections: [
        {
          title: `Choosing a dressing`,
          content: `| Wound | Suitable options | Change frequency |
| --- | --- | --- |
| Epidermal (erythema) | Moisturiser or simple emollient; no dressing needed | As needed |
| Superficial partial thickness | Paraffin gauze, silicone or foam dressings, silver-impregnated dressings, honey; leave for several days | Every 3–5 days or when strike-through |
| Deep partial and full thickness awaiting surgery | Topical antimicrobial (silver sulfadiazine, silver dressing, mafenide) | Daily for creams |
| Face | Exposure with frequent application of paraffin or antibiotic ointment; no occlusive bandages | Several times daily |
| Hands | Silver sulfadiazine in a loose bag or glove to allow movement, elevation and splinting | Daily |
| Perineum | Exposure, frequent cleaning, catheter | Several times daily |

Systemic antibiotic prophylaxis is not indicated for burns in general; it selects resistant organisms. Antibiotics are given for proven infection, and in some units around excision of large burns.`,
        },
        {
          title: `Topical antimicrobial agents`,
          content: `| Agent | Spectrum and action | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Silver sulfadiazine 1% cream | Broad antibacterial and anti-yeast | Painless, cheap, widely available | Poor eschar penetration, transient leucopenia, pseudoeschar that confuses depth assessment; avoid in late pregnancy, neonates under 2 months and sulphonamide allergy |
| Mafenide acetate | Gram-negative including Pseudomonas; penetrates eschar | Useful for ears and infected deep burns | Painful; carbonic anhydrase inhibition causes metabolic acidosis |
| Silver nitrate 0.5% solution | Broad | No resistance | Stains everything black, hyponatraemia and hypochloraemia from leaching, poor penetration |
| Silver-impregnated dressings (nanocrystalline silver and others) | Broad, sustained silver release | Changed every 3–7 days, less pain and labour | Expensive |
| Honey (medical grade) | Antibacterial by osmolarity, low pH and hydrogen peroxide | Cheap, faster healing of partial thickness burns in trials | Must be medical grade or properly sterilised |
| Povidone iodine | Broad | Cheap | Painful, systemic iodine absorption in large burns, may impair healing |
| Chlorhexidine-impregnated gauze | Broad | Cheap, non-adherent | Limited penetration |
| Cerium nitrate with silver sulfadiazine | Binds lipid-protein complexes in eschar | Hardens eschar, used when excision is delayed | Not widely available |

The Cochrane review of honey as a topical treatment for wounds found that honey probably heals partial thickness burns faster than conventional dressings, and it is a reasonable choice where silver products are unaffordable.`,
        },
        {
          title: `Biological dressings`,
          content: `Temporary biological covers reduce pain, fluid loss and infection, and promote healing of superficial burns or protect excised wounds until autograft is available.

- **Allograft (cadaveric skin)** is the gold standard temporary cover for excised wounds in large burns; it vascularises and is eventually rejected. Skin banks are scarce in West Africa.
- **Xenograft** (porcine skin) does not vascularise but adheres and protects.
- **Human amniotic membrane**, obtained from screened donors after caesarean section, is cheap and has been used in several Nigerian and other African centres as a dressing for superficial burns and donor sites.
- **Synthetic biosynthetic dressings** (for example silicone and nylon bilaminate membranes) are used for clean superficial scalds in children and are left until healing.`,
        },
      ],
    },
    {
      title: `Surgical Management: Excision and Grafting`,
      content: `The single most important advance in burn surgery since the Second World War is **early excision and grafting**. Janzekovic in Slovenia described tangential excision of deep dermal burns and immediate grafting in 1970, and subsequent studies showed that early excision of burns reduces infection, length of stay and, in large burns, mortality, while improving scars. The principle is simple: dead tissue that will not heal is a culture medium and a driver of inflammation and hypermetabolism, so remove it and close the wound before the patient becomes septic.`,
      subsections: [
        {
          title: `Timing of surgery`,
          content: `- **Early excision**: within about the first 3–7 days, once the patient is resuscitated and stable. This is standard for full thickness and clearly deep dermal burns.
- **Delayed excision**: after the second week, for indeterminate burns, in patients who presented late or are unfit, or when resources are limited. Eschar separates by bacterial action, leaving granulation tissue to be grafted; this approach carries a higher risk of infection and worse scarring.
- **Indeterminate depth burns** are often treated with dressings for 10–14 days, and any area not healing by about the third week is grafted, accepting a small delay to avoid excising tissue that would have healed.

In very large burns, surgery is **staged**: the patient returns to theatre every 2–3 days, excising and covering a further 15–20% of TBSA at each sitting (larger in experienced, well resourced centres). Priority goes to large flat areas such as the trunk and thighs, which give the greatest reduction in burn wound size, and to functional areas such as the hands. The face is usually treated conservatively for 10–14 days before deciding on excision.`,
        },
        {
          title: `Methods of excision`,
          content: `| Method | Technique | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Tangential (sequential) excision | Thin layers shaved with a hand knife (Humby, Watson) or Goulian knife until punctate bleeding from viable dermis or fat | Preserves living dermis, better contour and function | Large blood loss; judgement needed to know when to stop |
| Fascial excision | Burn and subcutaneous fat excised down to deep fascia with diathermy | Less blood loss, reliable graft bed, quicker | Permanent contour defect, lymphoedema, sensory loss; reserved for very deep or infected burns or life-threatening large burns |
| Enzymatic debridement (bromelain-based) | Topical enzyme selectively removes eschar | Preserves dermis, non-surgical | Expensive, limited availability |
| Hydrosurgery | High-pressure water jet | Precise in contours (face, hands) | Equipment cost |

The end point of tangential excision is a bed of healthy, shiny white dermis with fine punctate bleeding, or yellow glistening fat without thrombosed vessels. Dull grey dermis, fat with thrombosed veins or non-bleeding tissue means excision is incomplete and graft take will fail.`,
        },
        {
          title: `Limiting blood loss`,
          content: `Burn excision can lose a large volume of blood quickly, and in our setting blood is often the factor that limits how much can be excised. Measures include:

- Excise early (bleeding is less in the first days than once the wound is inflamed and hyperaemic)
- Limit the area excised per operation according to the blood available and the patient's condition
- Use a tourniquet for limb excision (the end point is then judged by the appearance of the dermis rather than bleeding)
- Infiltrate tumescent solution of dilute adrenaline (for example 1 in 500,000 to 1 in 1,000,000 in saline) beneath the eschar and the donor site before cutting
- Apply adrenaline-soaked pads to the excised bed and donor sites, with elevation and compression (concentrations vary between units, commonly in the range of 1 in 100,000 to 1 in 500,000; follow the local protocol and inform the anaesthetist)
- Topical thrombin or fibrin sealant where available, and tranexamic acid in some protocols
- Keep the patient warm and correct coagulopathy; hypothermia increases bleeding
- Have blood cross-matched before starting, and stop if the patient is unstable`,
        },
        {
          title: `Skin grafts and wound closure`,
          content: `The excised wound must be covered at the same operation, with autograft where possible.

**Split thickness skin grafts (STSG)** contain the epidermis and part of the dermis, typically about 0.2–0.4 mm (8–15 thousandths of an inch) thick, harvested with a dermatome or Humby knife from the thigh, buttock, back or scalp. The donor site heals by epithelialisation from adnexa in about 10–14 days and can be reharvested. Thinner grafts take more reliably but contract more and look poorer; thicker grafts are better for function and appearance. The **scalp** is an excellent donor site in children: it heals fast and the scar is hidden by hair.

- **Sheet grafts** (unmeshed) give the best appearance and are used for the face, neck and hands.
- **Meshed grafts** (1.5:1 to 4:1) cover larger areas and allow drainage of blood and exudate, but heal with a permanent mesh pattern. Wide mesh (3:1 or 4:1) is often covered with allograft (the sandwich technique) to protect the interstices.
- **Meek micrografting** cuts skin into small squares expanded on pleated gauze, achieving high expansion ratios with more reliable take than wide mesh in large burns.
- **Cultured epidermal autografts** (keratinocytes grown from a biopsy) and **spray-on autologous cell suspensions** are used in massive burns in well resourced units.
- **Dermal substitutes** (bilaminate collagen and silicone matrices) are placed on the excised bed to generate a neodermis, later covered with thin autograft; they improve function in deep burns but are expensive and prone to infection.

**Full thickness skin grafts** (epidermis and all the dermis) contract least and are used in reconstruction of the face, eyelids and hands rather than in acute burns. **Flaps** are required where tendons, bone, joints or vital structures are exposed, for example in electrical burns of the scalp or wrist.

Graft take depends on a well vascularised bed, close contact between graft and bed (no haematoma, seroma or shear), and absence of infection. Beta-haemolytic streptococci (Streptococcus pyogenes) at a count of any significance destroy grafts by fibrinolysis, so grafting is deferred if they are cultured. Grafts are secured with sutures, staples, glue or negative pressure dressings, and immobilised for about five days before the first inspection.`,
        },
        {
          title: `Special areas in acute burn surgery`,
          content: `- **Face**: managed conservatively for 10–14 days; deep areas are excised along aesthetic units and covered with thick sheet grafts. Protect the eyes: corneal exposure from eyelid oedema and contracture needs lubrication and, if necessary, tarsorrhaphy or early release.
- **Hands**: elevate, splint in the position of safe immobilisation (wrist extended about 20–30 degrees, metacarpophalangeal joints flexed 70–90 degrees, interphalangeal joints extended, thumb abducted), start early movement, and excise and graft deep dorsal burns early with sheet grafts. Palmar skin is thick and often heals with dressings.
- **Ears**: avoid pressure (no pillow), use mafenide to prevent suppurative chondritis.
- **Perineum and genitalia**: usually treated conservatively.
- **Joints**: graft and splint in the anti-contracture position.`,
        },
      ],
    },
    {
      title: `Electrical and Chemical Burns`,
      content: `Electrical and chemical burns behave differently from thermal burns. The skin wound underestimates the injury, systemic complications dominate, and the first aid is different.`,
      subsections: [
        {
          title: `Electrical injury`,
          content: `Electrical injury is classified by voltage. **Low voltage** (under 1,000 V, including domestic supply) causes small deep contact wounds and the risk of arrhythmia, especially ventricular fibrillation with alternating current. **High voltage** (1,000 V or more, overhead lines and transformers) causes extensive deep tissue destruction along the path of current, with entry and exit wounds, often on the hands and feet. **Lightning** is a massive direct current of extremely short duration that causes asystole, respiratory arrest and the fern-like Lichtenberg figures on the skin; it usually causes little deep burning. **Arc and flash** injuries are thermal burns from the heat of an electric arc without current passing through the body.

Tissue resistance determines heating: bone has the highest resistance and generates the most heat, so muscle next to bone is cooked from inside while the overlying skin may look almost normal. The consequences include:

- **Cardiac**: arrhythmias and myocardial injury. Perform an ECG in all patients. Cardiac monitoring for 24 hours is indicated after high voltage injury, loss of consciousness, an abnormal ECG or arrhythmia at any time, or chest pain; patients with low voltage injury, normal ECG and no other features can be discharged.
- **Rhabdomyolysis and myoglobinuria**: dark red or brown urine. Resuscitate to a urine output of 1–1.5 mL/kg/h (about 75–100 mL/h in adults) until the urine clears. Formulas based on TBSA underestimate needs; ATLS suggests starting at 4 mL/kg/% TBSA. Alkalinisation with sodium bicarbonate and mannitol is used in some units but evidence is limited. Monitor potassium and creatine kinase.
- **Compartment syndrome**: common in limbs after high voltage injury; fasciotomy, often with carpal tunnel release, is frequently needed. Serial debridement of dead muscle follows, and amputation rates are high.
- **Associated trauma**: falls from poles, fractures of the spine and long bones, and fractures or dislocations from tetanic muscle contraction (the shoulder).
- **Late effects**: cataracts, peripheral neuropathy, spinal cord injury and psychological sequelae.`,
        },
        {
          title: `Chemical burns`,
          content: `Chemicals continue to injure tissue until they are removed or neutralised. **Alkalis** (cement, lime, caustic soda, drain cleaners) cause liquefactive necrosis and penetrate deeply, so they are usually worse than **acids**, which cause coagulative necrosis that limits penetration (the important exceptions are hydrofluoric acid and very strong concentrated acids).

First aid is the same for nearly all agents: brush off any dry powder, remove contaminated clothing (the rescuer wears gloves), and **irrigate with copious running water for at least 30 minutes** for acids and often longer (an hour or more) for alkalis, checking the pH of the wound surface with litmus paper until it returns to neutral. Neutralising agents are not used, because the reaction generates heat and wastes time. Eye injuries are irrigated continuously and referred urgently to an ophthalmologist.

Specific agents:

- **Hydrofluoric acid** (glass etching, rust removal): the fluoride ion penetrates and chelates calcium and magnesium, causing severe pain out of proportion to the visible burn, and systemic hypocalcaemia, hypomagnesaemia and fatal arrhythmias even with small burns. After irrigation, apply **2.5% calcium gluconate gel**; subcutaneous or intra-arterial calcium gluconate are used for severe pain. Monitor serum calcium and the ECG.
- **Phenol**: poorly soluble in water; wipe with polyethylene glycol if available, then irrigate. Systemic toxicity includes arrhythmias and renal failure.
- **Cement**: wet cement is alkaline and causes deep burns in workers who kneel in it for hours; the burn is often painless at first.
- **Acid assault**: deliberate attack, usually on the face, causing deep burns, blindness and severe disfigurement; immediate copious irrigation at the scene is the key to limiting damage, and these patients need long-term multidisciplinary and legal support.`,
        },
      ],
    },
    {
      title: `Metabolic, Nutritional and Infective Care`,
      content: `Once resuscitation is complete, the patient with a major burn enters a long phase of hypermetabolism, wound closure and infection risk. Survival now depends on nutrition, infection control, organ support and timely surgery.`,
      subsections: [
        {
          title: `Nutrition`,
          content: `- **Start enteral feeding early**, within 12–24 hours of injury in major burns, through a nasogastric or nasojejunal tube if the patient cannot eat enough. Early enteral feeding maintains gut integrity, reduces bacterial translocation, blunts the hypermetabolic response and reduces the risk of stress ulceration. Parenteral nutrition is reserved for patients who cannot be fed enterally, because it is associated with more infection.
- **Energy needs** are best measured by indirect calorimetry where available. The classic **Curreri formula** (25 kcal/kg plus 40 kcal per % TBSA per day in adults) overestimates requirements in large burns; many units use simpler estimates or the Toronto equation and adjust to weight and nitrogen balance.
- **Protein** of about 1.5–2 g/kg/day in adults and up to 2.5–3 g/kg/day in children.
- Supplement trace elements and vitamins (zinc, copper, selenium, vitamins A, C and E), which are lost in exudate.
- Monitor weight twice weekly, prealbumin if available, blood glucose, and electrolytes including phosphate, magnesium and potassium (refeeding syndrome is a risk in malnourished patients).
- Control blood glucose, avoiding both hyperglycaemia and hypoglycaemia; units differ in their target ranges.`,
        },
        {
          title: `Modulating hypermetabolism`,
          content: `- **Propranolol**: the randomised trial by Herndon and colleagues in 2001 showed that propranolol in severely burned children, titrated to reduce the heart rate by about 20% from baseline, reduced resting energy expenditure and muscle protein catabolism. It is now used in many burn units for children and adults with major burns.
- **Oxandrolone**, a synthetic anabolic steroid (for example 0.1 mg/kg twice daily in adults), improves lean body mass and donor site healing in some studies; monitor liver function. It is not available in many countries (its marketing approval in the United States was withdrawn in 2023), so check local availability before planning to use it.
- **Environmental temperature**: nursing in a warm room (about 28–32 °C) reduces energy spent on thermoregulation.
- **Early wound closure** is the most powerful way to reduce the hypermetabolic drive.`,
        },
        {
          title: `Burn wound infection and sepsis`,
          content: `Burn wounds are colonised within days: Gram-positive organisms (Staphylococcus aureus, including MRSA) early, Gram-negative organisms (Pseudomonas aeruginosa, Acinetobacter, Klebsiella) from the second week, and fungi (Candida, Aspergillus) later, especially after broad-spectrum antibiotics. Colonisation is not infection.

**Signs of invasive burn wound infection** include conversion of a partial thickness burn to full thickness, rapid separation of eschar, dark brown, black or violaceous discolouration, haemorrhage beneath the eschar, green pigment of Pseudomonas, spreading cellulitis at the wound edge, and graft loss. Diagnosis is confirmed by quantitative tissue biopsy (more than 100,000 organisms per gram of tissue, with histological invasion of viable tissue) where available.

Diagnosing sepsis is difficult because every major burn patient has fever, tachycardia, tachypnoea and a raised white cell count as part of the baseline hypermetabolic state. The American Burn Association sepsis criteria (Greenhalgh and colleagues, 2007) use features such as temperature over 39 °C or under 36.5 °C, progressive tachycardia and tachypnoea, thrombocytopenia (applied only after the first few days, once resuscitation is over), hyperglycaemia or insulin resistance, and feeding intolerance, together with a documented infection. **New thrombocytopenia, rising insulin requirement and sudden feeding intolerance** in a patient who was previously stable are particularly useful warning signs.

Management includes cultures from blood, wound, urine, sputum and line tips; empirical broad-spectrum antibiotics guided by the unit's antibiogram and then narrowed; removal of infected lines; excision of infected burn tissue; and organ support. Infection control (hand hygiene, isolation, dedicated equipment, regular wound surveillance swabs) is the most cost-effective intervention in any burn unit.`,
        },
        {
          title: `Other systemic complications`,
          content: `| Complication | Features | Prevention or treatment |
| --- | --- | --- |
| Acute kidney injury | Early from under-resuscitation or myoglobin; late from sepsis and nephrotoxic drugs | Adequate resuscitation, avoid nephrotoxins, dose antibiotics by levels |
| Curling's ulcer | Acute stress ulceration of the stomach and duodenum in major burns, with bleeding or perforation | Early enteral feeding; proton pump inhibitor or H2 antagonist prophylaxis |
| Venous thromboembolism | Immobility, central lines, hypercoagulability | Pharmacological prophylaxis once bleeding risk allows |
| Pneumonia and ARDS | Inhalation injury, ventilation, aspiration | Lung protective ventilation, head up, physiotherapy |
| Paralytic ileus and acalculous cholecystitis | Large burns, sepsis | Nasogastric decompression, imaging |
| Anaemia | Red cell destruction, surgical loss, marrow suppression | Restrictive transfusion strategy except during active bleeding |
| Toxic shock syndrome | Children with small burns, fever, rash, diarrhoea, shock in the first days | Recognise early, fluids, antibiotics, immunoglobulin in some units |
| Heterotopic ossification | Around elbows in large burns | Early mobilisation, surgical excision later |`,
        },
      ],
    },
    {
      title: `Rehabilitation, Reconstruction and Prognosis`,
      content: `Rehabilitation starts on the day of admission, not after discharge. Splinting, positioning, early active movement and pressure therapy prevent many of the contractures that would otherwise need years of reconstructive surgery. The burn team includes surgeons, anaesthetists, nurses, physiotherapists, occupational therapists, dietitians, psychologists and social workers.`,
      subsections: [
        {
          title: `Hypertrophic scars and contractures`,
          content: `**Hypertrophic scars** are raised, red, itchy scars confined to the original wound, most common in wounds that take more than three weeks to heal, in children and in dark-skinned people. They usually mature and flatten over 12–18 months. **Keloids** extend beyond the original wound and rarely regress. **Contractures** occur when scar tissue shortens across a flexion surface: the neck, axilla, elbow, hand, groin, knee and the mouth (microstomia) and eyelids (ectropion).

Prevention and treatment:

- Early wound closure and grafting of deep burns
- Positioning in the anti-contracture position (neck extended, shoulders abducted to about 90 degrees, elbows and knees extended, hands in the safe position, ankles at 90 degrees), splinting and exercise
- **Pressure garments** worn about 23 hours a day for 12 months or more, with pressures of roughly 20–30 mmHg; they must be refitted as they lose elasticity and the child grows
- Silicone gel sheets, massage and moisturising
- Intralesional triamcinolone for small thick scars
- Laser therapy where available

**Reconstruction** of established contractures uses release and full thickness or split thickness grafting, Z-plasties and their variants, local and regional flaps, tissue expansion and free flaps. The usual rule is to wait until scars mature before elective aesthetic reconstruction, but contractures that threaten function, growth or vision (for example eyelid ectropion with corneal exposure, microstomia, severe neck contracture preventing intubation) are released early.`,
        },
        {
          title: `Marjolin's ulcer`,
          content: `**Marjolin's ulcer** is a malignant change, usually squamous cell carcinoma, in a chronic burn scar or an unhealed burn wound, typically decades after the injury. It is still seen in our setting because many burns heal without grafting by long secondary intention and are left as unstable scars. Suspect it in any burn scar that ulcerates, fails to heal, develops raised everted edges, bleeds, or becomes painful. Diagnosis is by incisional or excisional biopsy from the edge. Marjolin's ulcers behave more aggressively than ordinary cutaneous squamous cell carcinoma, with a higher rate of nodal metastasis. Treatment is wide excision with a margin of normal tissue, assessment of regional nodes, and reconstruction, with amputation for advanced limb lesions invading bone. Prevention is by grafting deep burns and treating unstable scars before malignancy develops.`,
        },
        {
          title: `Psychological and social care`,
          content: `Burn survivors have high rates of depression, anxiety, post-traumatic stress disorder and body image distress, and children may miss years of schooling. Some burns are caused by self-harm or assault, and in children by neglect or abuse. Psychological support, adequate pain control during dressings, school and vocational rehabilitation, and survivor support groups are part of burn care. In Nigeria the cost of prolonged treatment falls on families, and the social worker's role in sourcing support is often critical to completion of treatment.`,
        },
        {
          title: `Prognosis and mortality scores`,
          content: `The main determinants of death after a burn are **age, burn size and inhalation injury**. The **Baux score** (age plus % TBSA) was described in 1961; the **revised Baux score** (Osler and colleagues, 2010) adds **17 points for inhalation injury**. Historically a Baux score over about 100 was regarded as close to uniformly fatal, but in modern well resourced units the point of futility is now around 130–140 or higher. In settings without intensive care, blood bank and early excision, survival for any given score is considerably lower.

The **Ryan model** (Ryan and colleagues, 1998) uses three risk factors: age over 60 years, burn over 40% TBSA and inhalation injury. Predicted mortality was about 0.3% with none, 3% with one, 33% with two and about 90% with all three risk factors.

Other adverse factors include comorbidity, delayed resuscitation, full thickness extent, and pre-existing malnutrition. For patients with injuries that are clearly unsurvivable, a decision for comfort care, made by senior clinicians with the family and documented clearly, is part of compassionate burn care, especially in mass casualty incidents where resources must be triaged.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Children, the elderly and pregnant women respond differently to a burn, and the hospital's resources determine which interventions are possible. A good burn surgeon adapts the principles rather than abandoning them.`,
      subsections: [
        {
          title: `Children`,
          content: `- Scalds dominate, and toddlers between one and four years are most at risk. Children have thinner skin, a proportionately larger head, a greater surface area to weight ratio, and a higher fluid requirement per kilogram. Use the Lund and Browder chart, resuscitate from 10% TBSA, add dextrose-containing maintenance fluid and check blood glucose.
- Children compensate for hypovolaemia until late, then deteriorate abruptly; hypotension is a pre-terminal sign.
- Airway: the narrow airway obstructs quickly with small amounts of oedema.
- **Non-accidental injury** must be considered in every burned child. Warning features include a history that does not match the injury or the child's developmental stage, delay in seeking care, inconsistent accounts between carers, **immersion scalds with clear-cut glove or stocking distribution and sparing of flexural creases or the buttocks** (the doughnut pattern from contact with the bottom of the bath), symmetrical burns, multiple cigarette burns, contact burns with the shape of an object, and other injuries or previous attendances. Document carefully and involve the paediatric and social welfare team according to local safeguarding procedures.
- **Toxic shock syndrome** can follow even small burns in young children: fever, rash, diarrhoea, irritability and shock in the first few days.
- Growth: contractures and scars tighten as the child grows, and reconstruction may be needed repeatedly until adulthood.`,
        },
        {
          title: `The elderly`,
          content: `Elderly patients have thin skin with fewer adnexa, so burns are deeper and donor sites heal slowly. Comorbidity (heart failure, diabetes, renal disease), polypharmacy, frailty and dementia increase the risk of both under-resuscitation and fluid overload. Burns are often caused by a fall, a stroke, a seizure or confusion while cooking, so look for the underlying cause. Mortality for a given burn size is much higher, as the Baux and Ryan scores show. Early excision and grafting is still beneficial in selected patients, but discussion of goals of care with the patient and family should take place early.`,
        },
        {
          title: `Pregnancy`,
          content: `Burns in pregnancy affect two patients, and **the best resuscitation for the fetus is resuscitation of the mother**. Physiological changes of pregnancy (increased blood volume, reduced functional residual capacity, aortocaval compression) alter assessment. Nurse in the left lateral position or with left uterine displacement after about 20 weeks. Give oxygen liberally: the fetus is very vulnerable to carbon monoxide, because fetal haemoglobin binds CO even more avidly, so 100% oxygen is continued for longer than in a non-pregnant adult. Resuscitate with the standard formulas, maintaining urine output, and monitor the fetus once viable. Avoid silver sulfadiazine in late pregnancy because of the theoretical risk of kernicterus. Fetal and maternal mortality rise steeply with burn size; obstetric input is needed early, and in large burns in the third trimester early delivery is often considered because the maternal condition is likely to deteriorate. Decisions are individual and multidisciplinary.`,
        },
        {
          title: `Burn care with limited resources`,
          content: `Most burned patients in Nigeria are treated in hospitals without a dedicated burn intensive care unit. The essentials still save lives:

- **Accurate assessment**: a drawn Lund and Browder chart and honest TBSA estimate, avoiding the habit of counting erythema.
- **Resuscitation by the hour**: a urinary catheter, an hourly urine chart kept by the nurse or a relative trained to do so, and a written plan of the infusion rate for each hour. Oral resuscitation with ORS for moderate burns when intravenous fluids are short.
- **Airway vigilance**: early intubation by an anaesthetist before transfer when the airway is threatened.
- **Clean wound care**: washing with clean water and soap, deroofing blisters, silver sulfadiazine or honey, exposure method for the face and perineum, and strict hand hygiene. Daily dressing of large burns is painful and needs adequate analgesia (ketamine is widely used and safe for dressings when given by trained staff).
- **Nutrition**: early high-protein, high-energy oral feeds or nasogastric feeding with locally prepared blends, with multivitamins and zinc.
- **Staged excision within the limits of blood supply**, using tourniquets, adrenaline infiltration and adrenaline-soaked packs, and meshed grafts to cover more area. Scalp and thigh donor sites can be reharvested.
- **Splinting and early physiotherapy**, using locally made splints and positioning, to prevent contractures that would otherwise cripple the patient.
- **Prevention**: community education on safe cooking, kerosene and gas storage, supervision of children in the kitchen, keeping hot liquids out of reach, first aid with cool water rather than traditional remedies, and safe fuel transport and storage policies.
- **Mass casualty planning**: tanker and pipeline explosions overwhelm local hospitals. Triage by burn size and age, early referral of patients likely to benefit, and comfort care for unsurvivable injuries are part of a hospital's major incident plan.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A burned patient is a trauma patient: follow ABCDE, give high-flow oxygen, and look for associated injuries; early shock is rarely due to the burn alone`,
    `First aid is cool running water for 20 minutes within the first three hours; ice, palm oil, raw egg, toothpaste and herbal pastes are harmful`,
    `Count only partial and full thickness burns in TBSA; erythema is never included`,
    `Use the Lund and Browder chart in children; the head is about 18–19% of TBSA in infants against about 7% in adults`,
    `ATLS 10th edition (unit protocol): 2 mL × kg × % TBSA of Hartmann's or Ringer's lactate in 24 hours for adult thermal burns (3 mL children under 14, 4 mL high-voltage electrical), half in the first 8 hours from the time of injury; Parkland 4 mL is the historical formula it replaced`,
    `Titrate fluid hourly to urine output: 0.5–1 mL/kg/h in adults, 1–1.5 mL/kg/h in children, and 1–1.5 mL/kg/h with myoglobinuria or high-voltage injury`,
    `Fluid creep causes abdominal and limb compartment syndromes, pulmonary oedema and airway swelling; turn the infusion down when urine output is high`,
    `Suspect inhalation injury after an enclosed space fire; normal oxygen saturation and chest radiograph do not exclude it, and the airway should be secured early with an uncut tube`,
    `Carbon monoxide is treated with 100% oxygen; persistent severe lactic acidosis after a house fire suggests cyanide poisoning, treated with hydroxocobalamin`,
    `Escharotomy divides eschar along mid-medial and mid-lateral lines for circumferential deep burns threatening circulation or ventilation; fasciotomy is needed for true compartment syndrome`,
    `Burns that will not heal within about three weeks should be excised and grafted, early where possible, to reduce infection, hypermetabolism and hypertrophic scarring`,
    `Mortality rises with age, burn size and inhalation injury (revised Baux score = age + % TBSA + 17 for inhalation injury)`,
  ],

  examTips: [
    `When asked to calculate fluid, write the formula, the weight, the TBSA (excluding erythema), the total, the volume due in the first 8 hours, and the hourly rate adjusted for the time since injury; then state the urine output target`,
    `Distinguish escharotomy (through eschar, at the bedside, for circumferential deep burns) from fasciotomy (through deep fascia, in theatre, for compartment syndrome), and describe the incision lines and the nerves at risk`,
    `In viva questions on inhalation injury, separate the three components: upper airway thermal injury, lower airway chemical injury and systemic toxicity (CO and cyanide), each with its own treatment`,
    `Describe Jackson's zones and link them to management: resuscitation, wound care and avoiding vasoconstriction protect the zone of stasis from conversion`,
    `Know the burn depth table with the tests (capillary refill, pinprick, hair pull) and the expected healing times; examiners will ask what you will do with a burn that has not healed by three weeks`,
    `For long cases of post-burn contracture, discuss the cause (unexcised deep burn, poor splinting), the deformity, function, the reconstruction plan (release, grafts, Z-plasty, flaps) and rehabilitation, and examine the scar for Marjolin's change`,
    `Mention non-accidental injury whenever a burned child appears in an examination question, and describe the features that suggest it`,
  ],

  clinicalPearls: [
    `Calculate fluids from the time of the burn, not the time of arrival; a patient who arrives three hours late needs a faster initial rate, then careful titration`,
    `A hoarse voice in a patient burned in a closed room is an airway emergency; intubate while it is still easy`,
    `Suxamethonium is safe in the first day but dangerous from about 48 hours after a burn until the wounds heal, because of hyperkalaemia`,
    `Deroof blisters before assessing depth; the colour and capillary refill of the base are what matter`,
    `Fixed staining that does not blanch indicates a deep burn, whatever its colour`,
    `High voltage electrical injury: the small skin wound hides cooked muscle; watch the urine colour, the potassium, the ECG and the compartments`,
    `Hydrofluoric acid pain out of proportion to the burn needs calcium gluconate gel and monitoring of serum calcium and the ECG`,
    `New thrombocytopenia, rising insulin requirement and feeding intolerance are early warnings of sepsis in a major burn`,
    `Splint the burned hand in the safe position from the first day: wrist extended, metacarpophalangeal joints flexed, interphalangeal joints straight, thumb abducted`,
  ],

  commonMistakes: [
    `Counting erythema in the TBSA, which inflates fluid requirements and leads to over-resuscitation`,
    `Using the adult rule of nines for a child, which underestimates head burns and overestimates leg burns`,
    `Giving fluid boluses or diuretics for each low hourly urine output instead of adjusting the infusion rate and looking for the cause`,
    `Failing to reduce the infusion when urine output is consistently high, producing fluid creep and compartment syndromes`,
    `Relying on pulse oximetry or a normal chest radiograph to exclude inhalation injury or carbon monoxide poisoning`,
    `Cutting the endotracheal tube to length in a patient with facial burns, so that facial swelling later pulls it out of the larynx`,
    `Cooling a large burn with ice or for so long that the patient becomes hypothermic`,
    `Prescribing routine prophylactic systemic antibiotics for burns, which selects resistant organisms without reducing infection`,
    `Leaving deep burns to heal slowly by secondary intention over months, producing contractures, unstable scars and later Marjolin's ulcer`,
    `Accepting an implausible history in a burned child without considering non-accidental injury`,
  ],

  references: [
    `Herndon DN, ed. Total Burn Care. 5th ed. Edinburgh: Elsevier; 2018.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on burns.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018. Chapter on thermal injuries.`,
    `ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953–1021.`,
    `Jeschke MG, van Baar ME, Choudhry MA, Chung KK, Gibran NS, Logsetty S. Burn injury. Nature Reviews Disease Primers. 2020;6:11.`,
    `Baxter CR, Shires T. Physiological response to crystalloid resuscitation of severe burns. Annals of the New York Academy of Sciences. 1968;150:874–894.`,
    `Jackson DM. The diagnosis of the depth of burning. British Journal of Surgery. 1953;40:588–596.`,
    `Lund CC, Browder NC. The estimation of areas of burns. Surgery, Gynecology and Obstetrics. 1944;79:352–358.`,
    `Janzekovic Z. A new concept in the early excision and immediate grafting of burns. Journal of Trauma. 1970;10:1103–1108.`,
    `Pruitt BA Jr. Protection from excessive resuscitation: "pushing the pendulum back". Journal of Trauma. 2000;49:567–568.`,
    `Herndon DN, Hart DW, Wolf SE, Chinkes DL, Wolfe RR. Reversal of catabolism by beta-blockade after severe burns. New England Journal of Medicine. 2001;345:1223–1229.`,
    `Ryan CM, Schoenfeld DA, Thorpe WP, Sheridan RL, Cassem EH, Tompkins RG. Objective estimates of the probability of death from burn injuries. New England Journal of Medicine. 1998;338:362–366.`,
    `Osler T, Glance LG, Hosmer DW. Simplified estimates of the probability of death after burn injuries: extending and updating the Baux score. Journal of Trauma. 2010;68:690–697.`,
    `Greenhalgh DG, Saffle JR, Holmes JH, et al. American Burn Association consensus conference to define sepsis and infection in burns. Journal of Burn Care and Research. 2007;28:776–790.`,
    `Jull AB, Cullum N, Dumville JC, Westby MJ, Deshpande S, Walker N. Honey as a topical treatment for wounds. Cochrane Database of Systematic Reviews. 2015;(3):CD005083.`,
    `World Health Organization. Burns: fact sheet. Geneva: WHO; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 35-year-old trader is brought in after a kerosene stove exploded in her kitchen. She has blistered, pink, moist burns over the whole anterior trunk and the whole of the right upper limb, and erythema without blisters over the face. Using the rule of nines, what is the TBSA to use for fluid calculation?`,
      options: [`18%`, `22.5%`, `27%`, `31.5%`, `36%`],
      correctAnswer: 2,
      explanation: `The anterior trunk is 18% and one upper limb is 9% in an adult, giving 27%. The face has only erythema, an epidermal burn, which is never counted in the TBSA because it does not cause significant capillary leak. Adding 4.5% for the face (31.5%) or the whole head (36%) is the common mistake that inflates resuscitation volume and leads to fluid creep. Counting the trunk alone (18%) omits the limb.`,
    },
    {
      id: 'q2',
      question: `A 70 kg man sustained 30% TBSA deep flame burns at 08:00. He reaches your emergency room at 10:00 having received no fluid. Using the ATLS 10th edition rate, at what rate should Hartmann's solution run initially?`,
      options: [`700 mL/h`, `525 mL/h`, `350 mL/h`, `262 mL/h`, `1,050 mL/h`],
      correctAnswer: 2,
      explanation: `The 24 hour volume for an adult thermal burn is 2 × 70 × 30 = 4,200 mL, half (2,100 mL) due within 8 hours of injury, that is by 16:00. Two hours have passed, so 2,100 mL must run over six hours: 350 mL/h. 262 mL/h would be correct only if fluids had started at the time of injury (or wrongly spreads the first half over 8 hours from arrival). 700 mL/h and 525 mL/h are the same calculations with the historical Parkland 4 mL formula, now replaced by ATLS 2 mL for adult thermal burns. The rate is a starting point, titrated hourly to urine output.`,
    },
    {
      id: 'q3',
      question: `A 40-year-old man with 45% TBSA flame burns is 10 hours into resuscitation. His urine output has been 120–150 mL/h for the last three hours, his abdomen is becoming tense and peak airway pressures are rising. He weighs 70 kg. What is the most appropriate immediate change?`,
      options: [`Give furosemide 40 mg intravenously`, `Increase the infusion rate by one third`, `Switch from Hartmann's to 0.9% sodium chloride`, `Reduce the infusion rate and measure bladder pressure`, `Give a 500 mL crystalloid bolus`],
      correctAnswer: 3,
      explanation: `Urine output of about 2 mL/kg/h is well above the adult target of 0.5–1 mL/kg/h, and a tense abdomen with rising airway pressures suggests intra-abdominal hypertension from fluid creep. The infusion should be reduced (by about a third) and bladder pressure measured. Increasing the rate or giving boluses worsens oedema and compartment syndrome. Furosemide is inappropriate during resuscitation and does not treat the cause. Saline offers no benefit and adds hyperchloraemic acidosis.`,
    },
    {
      id: 'q4',
      question: `A 28-year-old man was rescued from a burning room after 15 minutes. He has facial burns, soot in the mouth and a hoarse voice, but is talking. Oxygen saturation is 98% on air and the chest radiograph is normal. What is the most appropriate airway management?`,
      options: [`Observe on the ward with hourly saturation monitoring`, `Early endotracheal intubation with an uncut tube by an experienced anaesthetist`, `Nebulised adrenaline and review in four hours`, `Discharge if saturation remains normal after two hours`, `Emergency surgical cricothyroidotomy now`],
      correctAnswer: 1,
      explanation: `Enclosed space fire, facial burns, soot and hoarseness indicate inhalation injury with laryngeal involvement. Upper airway oedema increases for 24–48 hours, especially with resuscitation, so the airway should be secured early, with an uncut tube, while intubation is still straightforward. Saturation is falsely reassuring because pulse oximetry reads carboxyhaemoglobin as oxyhaemoglobin, and the radiograph is usually normal early. Cricothyroidotomy is reserved for failed intubation with complete obstruction.`,
    },
    {
      id: 'q5',
      question: `A 50-year-old woman is brought from a house fire confused. Oxygen saturation by pulse oximetry is 99%. Co-oximetry shows carboxyhaemoglobin of 28%. What is the mainstay of treatment for her carbon monoxide poisoning?`,
      options: [`Observation, as saturation is normal`, `Intravenous sodium bicarbonate`, `Intravenous methylene blue`, `Oxygen at 2 L/min by nasal cannula`, `100% oxygen via a tight-fitting non-rebreathing mask or endotracheal tube`],
      correctAnswer: 4,
      explanation: `Carbon monoxide is displaced from haemoglobin by high concentrations of oxygen; 100% oxygen shortens its half-life from about 4–5 hours on air to about 60–90 minutes. Normal pulse oximetry is misleading because oximeters cannot distinguish carboxyhaemoglobin. Low-flow nasal oxygen is inadequate. Methylene blue treats methaemoglobinaemia, not CO poisoning, and bicarbonate does not address the cause. Hyperbaric oxygen is available in some countries but its benefit is debated.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old man rescued from a burning bus has 25% TBSA burns. Despite intubation, 100% oxygen and adequate fluids, he remains hypotensive with a serum lactate of 12 mmol/L after two hours. Carboxyhaemoglobin is 8%. What is the most appropriate additional treatment?`,
      options: [`Intravenous hydroxocobalamin 5 g`, `Intravenous sodium nitrite`, `Hyperbaric oxygen therapy`, `Further 2 litres of crystalloid`, `Intravenous hydrocortisone`],
      correctAnswer: 0,
      explanation: `Burning plastics and upholstery in a vehicle release hydrogen cyanide. Persistent severe lactic acidosis and shock despite oxygen and resuscitation, with only modestly raised carboxyhaemoglobin, suggests cyanide poisoning. Hydroxocobalamin 5 g intravenously is the preferred antidote. Sodium nitrite induces methaemoglobinaemia, reducing oxygen-carrying capacity further in a patient who may also have CO poisoning. More crystalloid risks fluid creep without treating the cause. Hyperbaric oxygen and steroids do not treat cyanide toxicity.`,
    },
    {
      id: 'q7',
      question: `A 3-year-old child weighing 14 kg has 20% TBSA scalds. In addition to resuscitation fluid calculated by formula, what else should be given?`,
      options: [`Albumin 5% from the first hour`, `Prophylactic intravenous antibiotics`, `Maintenance fluid containing dextrose, with regular blood glucose checks`, `Furosemide to keep urine output above 2 mL/kg/h`, `No additional fluid, as the formula includes maintenance needs`],
      correctAnswer: 2,
      explanation: `Children have limited glycogen stores and a high maintenance requirement relative to weight, so dextrose-containing maintenance fluid (Holliday and Segar: 4 mL/kg/h for the first 10 kg, then 2 mL/kg/h) is added to the resuscitation volume, with blood glucose monitoring for hypoglycaemia. Resuscitation formulas do not include maintenance. Colloid in the first hours leaks out and is not indicated. Prophylactic antibiotics select resistance, and diuretics mask hypovolaemia.`,
    },
    {
      id: 'q8',
      question: `A 35-year-old man has circumferential full thickness burns of the left forearm. Six hours into resuscitation, his fingers are cool with sluggish capillary refill and the radial Doppler signal is weakening. What is the most appropriate management?`,
      options: [`Elevate the limb and review in six hours`, `Increase intravenous fluids and give a vasodilator`, `Fasciotomy of all forearm compartments in theatre as the first step`, `Early tangential excision and grafting today`, `Escharotomy along the mid-medial and mid-lateral lines of the limb`],
      correctAnswer: 4,
      explanation: `Circumferential full thickness eschar is inelastic, and oedema beneath it compromises circulation; the signs here demand release. Escharotomy through eschar to fat along the mid-medial and mid-lateral lines restores perfusion and can be done at the bedside. Waiting risks ischaemic loss. Fasciotomy is needed only if circulation fails to return after adequate escharotomy or in electrical or crush injury. Excision and grafting is planned after stabilisation and does not address the immediate ischaemia.`,
    },
    {
      id: 'q9',
      question: `A burn on a woman's thigh is examined after deroofing blisters on day 2. The base is blotchy red with patches that do not blanch, capillary refill is sluggish, and pinprick is felt as pressure but not pain. What is the most likely depth and expected course?`,
      options: [`Superficial partial thickness; heals in 10–14 days with minimal scarring`, `Deep partial thickness; unlikely to heal within three weeks and likely to need excision and grafting`, `Epidermal burn; heals within a week`, `Full thickness; insensate and will heal only from the edges`, `Fourth degree; requires flap reconstruction`],
      correctAnswer: 1,
      explanation: `Fixed, non-blanching staining, sluggish refill and reduced sensation (pressure felt, pinprick not painful) indicate a deep dermal (deep partial thickness) burn. Such burns usually take more than three weeks to heal and scar badly, so early excision and grafting is preferred. A superficial dermal burn is moist, pink, blanches briskly and is very painful. A full thickness burn is insensate and does not bleed or refill. A fourth degree burn involves fat, muscle or bone.`,
    },
    {
      id: 'q10',
      question: `A 2-year-old boy has burns of the whole head and neck, front and back. A house officer uses the adult rule of nines and records 9% TBSA. Which statement about this assessment is correct?`,
      options: [`It is accurate, because the rule of nines applies at all ages`, `It overestimates the burn, because the head is smaller in children`, `It is acceptable, because head burns are excluded from fluid calculations`, `It underestimates the burn, because the head and neck is about 16–17% of TBSA at this age`, `It is irrelevant, because children are resuscitated by weight alone`],
      correctAnswer: 3,
      explanation: `In infants the head and neck account for about 18–19% of TBSA, decreasing by about 1% each year until adult proportions at around ten years. At two years the head and neck is still about 16–17%, so the adult rule of nines substantially underestimates the burn. The Lund and Browder chart should be used for all children. Head burns are counted like any other, and paediatric resuscitation depends on TBSA as well as weight.`,
    },
    {
      id: 'q11',
      question: `A 25-year-old electrician touched an 11,000 V line. He has a small charred wound on the right palm and an exit wound on the left foot. Two hours later his urine is dark brown. Which of the following is most appropriate?`,
      options: [`Calculate fluid strictly by visible TBSA using 2 mL/kg/% TBSA`, `Increase fluids to achieve a urine output of about 1–1.5 mL/kg/h and monitor potassium, creatine kinase and the ECG`, `Give furosemide to clear the pigment`, `Discharge after six hours if the ECG is normal`, `Restrict fluid to avoid pulmonary oedema`],
      correctAnswer: 1,
      explanation: `High voltage injury destroys muscle along the current path while the skin wounds look small, so TBSA-based formulas underestimate fluid needs. Dark brown urine indicates myoglobinuria, which can cause acute kidney injury; fluids are titrated to a urine output of about 1–1.5 mL/kg/h (around 75–100 mL/h) until it clears, starting at the ATLS rate of 4 mL/kg/% TBSA for high-voltage injury, with monitoring of potassium, creatine kinase, ECG and compartments. Fluid restriction and early discharge are dangerous. Diuretics before adequate volume replacement worsen hypovolaemia.`,
    },
    {
      id: 'q12',
      question: `A 30-year-old glassworker spilled hydrofluoric acid on his fingers. After irrigation the skin looks only mildly red, but he is in severe pain. What is the most appropriate next step?`,
      options: [`Reassure him, as the burn is superficial`, `Apply silver sulfadiazine and discharge`, `Neutralise with sodium bicarbonate solution`, `Give intramuscular pethidine and review next week`, `Apply 2.5% calcium gluconate gel and monitor serum calcium and the ECG`],
      correctAnswer: 4,
      explanation: `Hydrofluoric acid penetrates deeply; fluoride ions chelate calcium and magnesium, causing pain out of proportion to the visible injury and potentially fatal hypocalcaemia and arrhythmias. After copious irrigation, 2.5% calcium gluconate gel is applied, with monitoring of calcium, magnesium and the ECG; infiltration or intra-arterial calcium is used for persistent pain. Reassurance and discharge miss the systemic danger. Neutralising agents generate heat and are not used.`,
    },
    {
      id: 'q13',
      question: `A construction worker knelt in wet cement for several hours and now has painless, grey, leathery areas over both knees. What is the most appropriate first step in management?`,
      options: [`Copious irrigation with water, checking skin pH until it is neutral`, `Apply dilute vinegar to neutralise the alkali`, `Apply dry dressings and review in two weeks`, `Immediate split thickness skin grafting without irrigation`, `Topical steroid cream`],
      correctAnswer: 0,
      explanation: `Wet cement is strongly alkaline and causes liquefactive necrosis that continues while the chemical remains. The first step is removal of residue and prolonged irrigation with water, checking the wound pH with litmus paper until neutral. Neutralising with acid generates heat and delays irrigation. Dry dressings leave the chemical in place. These burns are often deep and may later need excision and grafting, but only after decontamination. Steroids have no role.`,
    },
    {
      id: 'q14',
      question: `A 4-year-old boy is brought with scalds to both feet and lower legs in a sharp sock-like distribution, with sparing of the soles. The mother says he pulled a kettle off the table. What is the most important additional step?`,
      options: [`Discharge with silver sulfadiazine dressings`, `Prescribe oral antibiotics`, `Document carefully and involve the paediatric and safeguarding team for possible non-accidental injury`, `Treat with honey dressings only`, `Arrange immediate skin grafting`],
      correctAnswer: 2,
      explanation: `Symmetrical stocking burns with sharp margins and sparing of the soles (in contact with the cooler bottom of the bath) suggest forced immersion, and the history of a kettle pulled from a table, which would produce a splash pattern on the head and upper body, does not fit. Careful documentation and safeguarding referral are essential while the burns are treated. Discharging the child home risks further abuse. Antibiotics and grafting do not address the central concern.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old man with 35% TBSA burns is on day 10 in hospital. He was stable, but now has a new fall in platelet count, rising insulin requirement and is not tolerating nasogastric feeds. A previously deep dermal area on the back has turned black. What is the most likely diagnosis?`,
      options: [`Normal hypermetabolic response`, `Refeeding syndrome`, `Curling's ulcer`, `Burn wound sepsis`, `Heparin-induced thrombocytopenia`],
      correctAnswer: 3,
      explanation: `Fever and tachycardia are part of the baseline hypermetabolic state, but new thrombocytopenia, rising insulin requirement and feeding intolerance are recognised warning signs of sepsis in burns, and conversion of a partial thickness area to black necrosis indicates invasive wound infection. Cultures, antibiotics guided by the antibiogram and excision of infected tissue are needed. The hypermetabolic response does not cause new platelet falls or wound conversion. Refeeding syndrome causes hypophosphataemia, not wound changes.`,
    },
    {
      id: 'q16',
      question: `A patient with 40% TBSA burns is planned for staged excision. Which statement about tangential excision compared with fascial excision is correct?`,
      options: [`Tangential excision loses less blood than fascial excision`, `Fascial excision gives a better cosmetic contour`, `Tangential excision removes all subcutaneous fat down to deep fascia`, `Tangential excision preserves viable dermis and gives better function but with greater blood loss`, `Fascial excision is the preferred method for facial burns`],
      correctAnswer: 3,
      explanation: `Tangential excision shaves thin layers until punctate bleeding from viable dermis or fat is reached, preserving living tissue and giving better contour and function, but blood loss is high. Fascial excision removes skin and fat to deep fascia with diathermy; it loses less blood and gives a reliable graft bed but leaves a permanent contour defect and lymphoedema, so it is reserved for very deep, infected or life-threatening burns. It is never preferred on the face.`,
    },
    {
      id: 'q17',
      question: `A 24-year-old man with 20% TBSA burns needs a rapid sequence intubation for excision on the fifth day after injury. Which drug should be avoided?`,
      options: [`Suxamethonium`, `Rocuronium`, `Ketamine`, `Propofol`, `Fentanyl`],
      correctAnswer: 0,
      explanation: `From about 48 hours after a burn until the wounds heal, extrajunctional acetylcholine receptors proliferate, and suxamethonium can cause a massive potassium efflux with fatal hyperkalaemic arrest. It is safe only in the first 24 hours. Rocuronium, often in higher doses because of resistance to non-depolarising agents, is used for rapid sequence induction. Ketamine, propofol and fentanyl are not contraindicated, and ketamine is widely used in burn anaesthesia.`,
    },
    {
      id: 'q18',
      question: `A 70-year-old man has 50% TBSA flame burns with confirmed inhalation injury. Using the revised Baux score, what is his score?`,
      options: [`70`, `103`, `120`, `130`, `137`],
      correctAnswer: 4,
      explanation: `The revised Baux score is age plus % TBSA plus 17 if inhalation injury is present: 70 + 50 + 17 = 137. The original Baux score (age plus TBSA) would be 120, ignoring the major contribution of inhalation injury. A score of this size is near the point of futility even in well resourced units, and the Ryan model also predicts high mortality with all three risk factors (age over 60, burn over 40% and inhalation injury).`,
    },
    {
      id: 'q19',
      question: `A 22-year-old woman has mixed-depth scalds of the thigh that are still unhealed with granulation tissue at three weeks. What is the principal reason to graft these areas now rather than continue dressings?`,
      options: [`Grafting eliminates the need for physiotherapy`, `Dressings are more expensive than surgery in all settings`, `Wounds healing after more than three weeks have a high risk of hypertrophic scarring`, `Granulation tissue always contains malignant cells`, `Grafted wounds never contract`],
      correctAnswer: 2,
      explanation: `Burns that take longer than about three weeks to heal have a high rate of hypertrophic scarring and contracture, so wounds not healed by then should be grafted. Grafted wounds still contract, especially with thin or meshed grafts, and rehabilitation including splinting and pressure garments remains necessary. Granulation tissue is not malignant, although chronic unhealed wounds can develop Marjolin's ulcer decades later. Cost comparisons vary between settings and are not the principal reason.`,
    },
    {
      id: 'q20',
      question: `Seven days after split thickness grafting of an excised back burn, most of the graft has dissolved. Wound swabs from before surgery grew a Gram-positive coccus in chains. Which organism is most likely responsible?`,
      options: [`Staphylococcus epidermidis`, `Streptococcus pyogenes`, `Enterococcus faecalis`, `Candida albicans`, `Escherichia coli`],
      correctAnswer: 1,
      explanation: `Beta-haemolytic group A streptococci (Streptococcus pyogenes) produce streptokinase and other fibrinolytic enzymes that dissolve the fibrin bond between graft and bed, causing rapid graft loss even at low counts; grafting should be deferred until they are cleared. Enterococci are also chains of Gram-positive cocci but are not characteristically graft-destroying. Staphylococcus epidermidis is usually a contaminant, Candida is a yeast and Escherichia coli is a Gram-negative rod.`,
    },
    {
      id: 'q21',
      question: `A 55-year-old farmer presents with a non-healing, everted, bleeding ulcer arising in a contracted burn scar on his leg that he sustained in childhood. Inguinal nodes are palpable. What is the most likely diagnosis?`,
      options: [`Hypertrophic scar`, `Keloid`, `Basal cell carcinoma`, `Pyogenic granuloma`, `Marjolin's ulcer (squamous cell carcinoma)`],
      correctAnswer: 4,
      explanation: `Malignant change, usually squamous cell carcinoma, in a chronic burn scar decades after injury is Marjolin's ulcer. An everted, bleeding ulcer that fails to heal with palpable regional nodes is typical, and these tumours metastasise more often than ordinary cutaneous squamous carcinoma. Biopsy from the edge confirms the diagnosis; wide excision and node assessment follow. Basal cell carcinoma is less common in burn scars and rarely spreads to nodes. Hypertrophic scars and keloids do not ulcerate this way.`,
    },
    {
      id: 'q22',
      question: `A 30-year-old woman at 32 weeks' gestation has 25% TBSA flame burns from a house fire. Which is the most appropriate principle of initial management?`,
      options: [`Restrict fluids to protect the fetus from oedema`, `Resuscitate the mother fully with left uterine displacement and 100% oxygen`, `Perform immediate caesarean section before resuscitation`, `Use silver sulfadiazine liberally on all burns`, `Delay analgesia until the obstetrician arrives`],
      correctAnswer: 1,
      explanation: `The best resuscitation for the fetus is full resuscitation of the mother: standard fluid formulas titrated to urine output, left uterine displacement to relieve aortocaval compression, and 100% oxygen because fetal haemoglobin binds carbon monoxide avidly. Fluid restriction harms both. Delivery decisions are made after stabilisation with obstetric input. Silver sulfadiazine is avoided in late pregnancy because of the theoretical risk of kernicterus, and analgesia should not be withheld.`,
    },
    {
      id: 'q23',
      question: `A 38-year-old man has 15% TBSA partial thickness burns in a district hospital with no intravenous fluids in stock for several hours. He is alert, not vomiting and is passing urine. What is the most appropriate interim resuscitation?`,
      options: [`Oral rehydration solution in measured volumes with urine output monitoring`, `Plain water in large volumes`, `Withhold all fluids until intravenous fluids arrive`, `Carbonated soft drinks only`, `Rectal saline enemas`],
      correctAnswer: 0,
      explanation: `For moderate burns in alert patients without ileus, enteral resuscitation with sodium-containing oral rehydration solution is supported by ISBI practice guidelines where intravenous fluid is unavailable, with urine output monitoring. Large volumes of plain water cause dangerous hyponatraemia. Withholding fluid risks shock and burn conversion. Soft drinks lack sodium and their sugar load can worsen diarrhoea. Oral resuscitation does not replace intravenous fluids in larger burns or shocked patients.`,
    },
    {
      id: 'q24',
      question: `A 26-year-old man with 40% TBSA burns is on day 6. The team wants to reduce his catabolism. Which intervention has randomised trial evidence for reducing resting energy expenditure and muscle protein breakdown in severe burns?`,
      options: [`High-dose intravenous hydrocortisone`, `Routine total parenteral nutrition instead of enteral feeds`, `Nursing in a cool room at 18 °C`, `Propranolol titrated to reduce heart rate by about 20%`, `Prophylactic broad-spectrum antibiotics`],
      correctAnswer: 3,
      explanation: `Herndon and colleagues showed in a randomised trial in burned children (2001) that propranolol, titrated to reduce heart rate by about 20%, reduced resting energy expenditure and muscle protein catabolism. Steroids increase catabolism and infection. Parenteral nutrition is associated with more infection than enteral feeding. A cool environment increases energy spent on thermoregulation; burn patients are nursed warm. Prophylactic antibiotics select resistant organisms without reducing catabolism.`,
    },
    {
      id: 'q25',
      question: `A 4-year-old girl has 8% TBSA scalds dressed as an outpatient. Two days later she returns with a temperature of 39.5 °C, a diffuse erythematous rash, diarrhoea, irritability and cool peripheries. The burn looks clean. What is the most likely diagnosis?`,
      options: [`Viral exanthem`, `Allergy to the dressing`, `Toxic shock syndrome`, `Normal post-burn inflammatory response`, `Gastroenteritis`],
      correctAnswer: 2,
      explanation: `Toxic shock syndrome, usually caused by toxin-producing Staphylococcus aureus, can follow small burns in young children, typically in the first few days, with fever, rash, diarrhoea, irritability and shock even when the wound looks clean. It needs urgent fluid resuscitation, antibiotics and sometimes immunoglobulin. A viral exanthem, gastroenteritis or a dressing allergy would not explain shock. A small burn does not produce a systemic inflammatory response of this severity.`,
    },
  ],
};

export default article;
