import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Burns Assessment and Resuscitation',
  overview: `A major burn is one of the most severe forms of trauma a human being can survive. Within minutes of injury the patient has lost the organ that keeps water in, heat in and bacteria out, and within hours the inflammatory response triggered by the wound causes capillaries throughout the body to leak plasma into the tissues. Without treatment the result is burn shock, renal failure and death within the first two days; with careless treatment the result can be just as lethal, because too much fluid produces oedema of the airway, lungs, limbs and abdomen. The first 24–48 hours of care, delivered by the first doctor who sees the patient, therefore determine much of the eventual outcome, long before any burns surgeon picks up a knife.

The junior resident is usually that first doctor. In Nigerian teaching hospitals the burn patient commonly arrives late, after hours of travel, sometimes covered in raw egg, toothpaste, palm oil or herbal pastes, often without prehospital fluids, and frequently as one of several victims of the same kerosene explosion, gas cylinder fire, petrol tanker accident or domestic scald. The resident must secure the airway, recognise inhalation injury and carbon monoxide poisoning, estimate the burn size and depth accurately, calculate and start a resuscitation regimen, monitor its effect hour by hour, relieve constricting eschar, prevent hypothermia, control pain and decide who needs the burns unit or the operating theatre.

This lecture covers the definitions and epidemiology of burns, the anatomy of the skin and the local and systemic pathophysiology of the burn wound, the mechanisms of injury and their peculiarities, prehospital care and the burn-specific primary survey, inhalation injury and toxic gases, estimation of burn size and depth, fluid resuscitation with its formulas, endpoints and pitfalls, the secondary survey and investigations, escharotomy and early operative principles, complications of the resuscitation phase, special groups, referral and prognosis, and practical burn care in resource-limited settings. It is written for the WACS and NPMCN Part I candidate, who is expected not only to quote the ATLS burn resuscitation formula (and why it replaced the historical Parkland formula) but to apply it correctly to a real patient and to know when it is misleading.`,
  learningObjectives: [
    `Describe the structure and functions of the skin and explain the local (Jackson's zones) and systemic pathophysiology of a major burn, including burn shock and the hypermetabolic response.`,
    `Perform a burn-specific primary and secondary survey, recognising airway compromise, inhalation injury, carbon monoxide and cyanide poisoning and the need for early intubation.`,
    `Estimate the total body surface area burned accurately in adults and children using the rule of nines, the Lund and Browder chart and the palm method, and avoid the common errors of estimation.`,
    `Classify burn depth clinically, predict healing time and the need for surgery, and explain why depth must be reassessed at 48–72 hours.`,
    `Calculate a resuscitation regimen with the ATLS 10th edition rates used by this unit (2 mL/kg/%TBSA adults, 3 mL children, 4 mL high-voltage electrical), explain why the historical Parkland 4 mL formula was replaced, add maintenance fluid in children, titrate to urine output and other endpoints, and recognise under-resuscitation and fluid creep.`,
    `State the indications for and technique of escharotomy and fasciotomy, and recognise and manage abdominal and limb compartment syndromes.`,
    `Apply the referral criteria for a burns centre, prepare a patient for safe transfer, and estimate prognosis with the Baux and revised Baux scores.`,
    `Adapt assessment and resuscitation to children, older adults, pregnant women, electrical and chemical injuries, mass casualty incidents and resource-limited settings.`
  ],
  sections: [
    {
      title: 'Definitions, Scope and Epidemiology',
      content: `A burn is an injury to the skin or other organic tissue caused primarily by heat, or by radiation, radioactivity, electricity, friction or contact with chemicals. Thermal burns follow contact with hot liquids (scalds), hot solids (contact burns) or flames. Inhalation injury is damage to the airway or lung parenchyma from heat, smoke or toxic products of combustion. Burns are therefore a form of trauma, and the burn patient is a trauma patient first: the principles of the Advanced Trauma Life Support (ATLS) primary survey apply before attention turns to the wound.

A useful working classification divides burns by severity. A minor burn in an otherwise healthy adult is a partial thickness burn of less than about 10% total body surface area (TBSA), or a full thickness burn of less than 2%, sparing special areas, without inhalation injury. A major burn is large enough to provoke a systemic inflammatory response requiring formal intravenous resuscitation, which in most guidelines means more than 15% TBSA in adults and more than 10% in children, or any burn complicated by inhalation injury, high-voltage electrical injury, significant comorbidity or concomitant trauma.`,
      subsections: [
        {
          title: 'The Global Burden',
          content: `The World Health Organization estimates that burns cause around 180,000 deaths every year, and the great majority occur in low- and middle-income countries, particularly in the African and South-East Asian regions. Non-fatal burns are a leading cause of morbidity, prolonged hospital stay, disfigurement, contracture and disability, with stigma, loss of schooling and loss of livelihood that persist long after the wound has healed. In high-income countries the incidence and mortality of burns have fallen steadily over decades through safer housing, smoke detectors, hot water temperature regulation, flame-retardant fabrics, regionalised burn care and early excision. That fall has not been matched in sub-Saharan Africa.

Burn risk follows poverty. Open fires and unprotected cooking stoves at floor level, kerosene lamps and stoves, candles, overcrowded housing, lack of piped water for first aid, unsupervised children, epilepsy and alcohol misuse are recurring risk factors in published series from low-income settings. Women, who do most of the cooking, and children under five, who are curious and slow to escape, carry a disproportionate share of the burden.`
        },
        {
          title: 'The Nigerian and West African Picture',
          content: `Published hospital series from Nigeria and neighbouring countries show a consistent pattern, although reliable national population figures do not exist. Scalds from hot water, tea, soup or pap predominate in young children. Flame burns predominate in adults and are commonly caused by kerosene or petrol, including explosions of stoves and lamps filled with adulterated kerosene, petrol stored in homes and shops during fuel scarcity, gas cylinder explosions, and petrol tanker and pipeline fires. Pipeline and tanker disasters, such as the 1998 Jesse pipeline fire in Delta State, have killed hundreds of people at a time and produce mass casualty burns that overwhelm local services. Burns during epileptic seizures, assault with acid or hot oil, and electrical injuries from illegal connections and high-voltage lines are also seen.

Delayed presentation is common. Patients may arrive many hours or days after injury, having been treated first at home, by a traditional healer or at a peripheral facility without intravenous access. Dressings of raw egg, palm oil, toothpaste, cow dung or herbal mixtures are frequently applied, and these contaminate the wound and hide its depth. Cost is a major barrier: in a fee-for-service system the family may be unable to buy fluids, dressings and blood promptly. These realities shape every recommendation in this lecture.`
        },
        {
          title: 'Prevention',
          content: `Most burns are preventable, and the surgeon has a role in prevention as well as treatment. Effective measures include raised and enclosed cooking stoves, safer lamps and stoves, regulation of fuel quality, safe storage of petrol and gas, keeping children out of the kitchen, control of epilepsy, legislation and enforcement against acid assault, and community first aid education emphasising cool running water rather than traditional applications. Data collection matters too: burns registries and accurate hospital records are the basis on which national burden estimates and prevention programmes are built, and residents should contribute to them rather than leave case notes incomplete.`
        }
      ]
    },
    {
      title: 'The Skin and the Local Burn Wound',
      content: `The skin is the largest organ of the body, about 1.5–2 m² in the average adult, and its thickness varies from less than 1 mm on the eyelids to several millimetres on the back, palms and soles. It is thinner in infants and older adults, which is why the same exposure produces a deeper burn at the extremes of age. Understanding its structure explains both the clinical appearance of burns of different depth and the way they heal.`,
      subsections: [
        {
          title: 'Structure and Function of the Skin',
          content: `The epidermis is a stratified squamous keratinised epithelium without blood vessels, renewed from its basal layer about every four weeks. The dermis beneath it consists of a thin papillary dermis with a rich capillary network and a thicker reticular dermis of collagen and elastin. Epidermal appendages, namely hair follicles, sebaceous glands and sweat glands, are lined by epithelium and extend down into the deep dermis and subcutaneous fat. These appendages are the key to burn healing: when the surface epithelium is destroyed, keratinocytes migrate up from surviving appendages and across the wound. The deeper the burn, the fewer appendages survive and the slower and more scarred the healing.

The functions lost in a burn are those the resuscitation and wound care must replace: a barrier to water loss (evaporative losses from a burn wound may be many times normal), thermoregulation, a barrier to infection, sensation, synthesis of vitamin D, and the social and psychological functions of appearance and touch.`
        },
        {
          title: "Jackson's Three Zones",
          content: `In 1953 Douglas Jackson described three concentric zones in a burn wound, and the model remains the best way to understand why burns deepen after injury and why good early care can save tissue.

| Zone | Location | State of tissue | Clinical significance |
|---|---|---|---|
| Coagulation | Centre, nearest the heat source | Irreversible coagulative necrosis of proteins | Dead tissue; will need to separate or be excised |
| Stasis | Surrounding the zone of coagulation | Reduced perfusion, microthrombi, potentially salvageable | Can recover or progress to necrosis over 24–72 hours |
| Hyperaemia | Outermost | Increased perfusion from vasodilatation, viable | Recovers fully within about 7 days unless sepsis or hypoperfusion intervene |

The zone of stasis is the battleground. Hypoperfusion from under-resuscitation, oedema from over-resuscitation, infection, desiccation, prolonged pressure and hypothermia all push it towards necrosis, a process called burn wound conversion. Adequate resuscitation, prompt cooling, moist wound care and elevation help it survive. In a major burn the zone of hyperaemia effectively extends to the whole body, because the inflammatory mediators released from the wound act systemically.`
        },
        {
          title: 'What Determines the Depth of a Burn',
          content: `The depth of a thermal burn depends on the temperature of the agent, the duration of contact and the thickness of the skin. Skin tolerates 44 °C for several hours, but the time needed to cause full thickness injury falls steeply as temperature rises: water at about 60 °C produces a full thickness burn in adult skin within a few seconds, and boiling water or hot oil almost instantaneously. Viscous liquids such as soup, pap, oil and molten tar stay in contact longer and burn more deeply than water at the same temperature. Clothing soaked in hot liquid prolongs contact, which is why removing it promptly is part of first aid. Flame burns are usually deep, and contact burns from hot metal, exhausts and irons are deep but small. Electrical and chemical injuries follow their own rules, considered later. The thin skin of infants and the elderly, and the skin of the inner arm, perineum and dorsum of the hand, burn more deeply for the same exposure.`
        }
      ]
    },
    {
      title: 'Systemic Pathophysiology: Burn Shock',
      content: `Once a burn exceeds roughly 20–30% TBSA, mediators released from the wound produce a systemic inflammatory response. Histamine, prostaglandins, thromboxane, bradykinin, serotonin, leukotrienes, oxygen free radicals and cytokines such as interleukin-1, interleukin-6 and tumour necrosis factor increase microvascular permeability, both in the burn and in unburned tissue. Plasma water, electrolytes and protein leak into the interstitium, and the negative interstitial pressure generated in burned tissue by denatured collagen draws fluid in further. The result is burn shock: a combination of hypovolaemic shock from loss of plasma volume, distributive shock from vasodilatation, and early cardiogenic shock from myocardial depression.`,
      subsections: [
        {
          title: 'The Time Course of the Capillary Leak',
          content: `The leak is greatest in the first few hours and continues, diminishing, for about 18–24 hours, after which capillary integrity begins to recover. This is the physiological basis for front-loading resuscitation: half of the calculated volume is given in the first 8 hours after the burn, when losses are greatest, and the other half over the following 16 hours. Oedema in burned tissue peaks at about 12–24 hours. Because albumin leaks as readily as crystalloid early on, colloid given in the first hours largely ends up in the interstitium; once the leak begins to seal, typically after 8–24 hours depending on the protocol, colloid becomes more effective at holding fluid in the circulation.

Haemoconcentration is the laboratory signature of early burn shock: the haematocrit rises as plasma is lost while red cells remain. Later, red cell destruction by heat, shortened red cell survival, haemodilution from resuscitation, blood sampling and bone marrow suppression cause anaemia.`
        },
        {
          title: 'Effects on the Organ Systems',
          content: `- **Cardiovascular:** reduced plasma volume and venous return, raised systemic vascular resistance from catecholamines, and direct myocardial depression mediated by tumour necrosis factor and other factors in the first 24 hours. Cardiac output falls before plasma volume is fully lost.
- **Renal:** hypovolaemia, vasoconstriction and, in deep or electrical burns, myoglobin and haemoglobin in the urine cause acute kidney injury. Early acute kidney injury is largely preventable by adequate resuscitation.
- **Respiratory:** inhalation injury, chest wall restriction from circumferential eschar, pulmonary oedema, and later acute respiratory distress syndrome and pneumonia.
- **Gastrointestinal:** splanchnic vasoconstriction causes ileus, mucosal ischaemia, bacterial translocation and stress ulceration (Curling's ulcer). Early enteral feeding protects the gut.
- **Immune:** both innate and adaptive immunity are suppressed, and together with loss of the skin barrier this makes infection the leading cause of death after the resuscitation phase.
- **Haematological:** early haemoconcentration, later anaemia, thrombocytopenia then thrombocytosis, and a hypercoagulable state with risk of venous thromboembolism.
- **Metabolic:** hyperglycaemia, hyperkalaemia from cell lysis in deep burns, hyponatraemia or hypernatraemia depending on fluids and evaporative loss, and hypoalbuminaemia.`
        },
        {
          title: 'The Ebb and Flow Phases',
          content: `Cuthbertson's classical description of the metabolic response to injury applies strongly to burns. The ebb phase of the first 24–72 hours is characterised by reduced cardiac output, reduced oxygen consumption and a low metabolic rate. It is followed by the flow phase, a prolonged hypermetabolic and catabolic state in which metabolic rate may rise to one and a half to two times normal in large burns. Catecholamines, cortisol and glucagon drive tachycardia, fever, insulin resistance, proteolysis with muscle wasting, lipolysis and impaired wound healing, and in large paediatric burns elements of this response have been shown to persist for a year or more. This matters to the junior resident because early enteral nutrition, warmth, pain control, early wound closure and control of infection all blunt the response, and because a burn patient who is tachycardic and febrile on the fifth day is not necessarily septic.`
        }
      ]
    },
    {
      title: 'Mechanisms of Injury',
      content: `The mechanism of injury predicts the likely depth, the associated injuries and the specific hazards that must be anticipated. A careful history of exactly what happened is therefore part of the assessment, not a formality.

| Mechanism | Typical scenario | Usual depth | Special considerations |
|---|---|---|---|
| Scald (water) | Child pulls pot or kettle off a stove | Superficial to deep partial thickness | Most common in under-fives; check pattern for non-accidental injury |
| Scald (oil, soup, pap) | Cooking accident, assault with hot oil | Deep partial to full thickness | Viscous, retains heat, adheres to skin |
| Flame | Kerosene or petrol explosion, clothes on fire | Deep partial to full thickness | Inhalation injury, carbon monoxide, associated trauma from blast or jump |
| Contact | Hot iron, exhaust pipe, seizure against stove | Deep, often full thickness | Epileptic and unconscious patients; consider other causes of collapse |
| Flash | Gas cylinder ignition | Often superficial partial thickness | Face and hands; may be accompanied by airway injury |
| Electrical | Power lines, illegal connections, lightning | Deep with hidden muscle injury | Cardiac arrhythmia, compartment syndrome, myoglobinuria, fractures |
| Chemical | Acid assault, industrial alkali, cement | Progressive until neutralised or diluted | Prolonged irrigation; specific antidotes for some agents |
| Friction | Road traffic accident, treadmill | Variable abrasion with heat | Contamination and associated injuries |
| Radiation | Radiotherapy, industrial exposure | Variable, delayed | Systemic radiation sickness in rare large exposures |`,
      subsections: [
        {
          title: 'Electrical Injury',
          content: `Electrical injuries are classified as low voltage (below 1,000 V, including domestic supply) or high voltage (1,000 V and above), with lightning a special category. Current follows the path of least resistance through nerves, vessels and muscle, generating heat in proportion to the resistance of the tissue; bone, with high resistance, heats up and cooks the muscle around it. The surface wounds at the entry and exit points therefore greatly underestimate the volume of damaged tissue, and burn size formulas underestimate fluid needs.

The specific hazards are cardiac arrhythmia (ventricular fibrillation with alternating current, asystole with lightning and direct current), deep muscle necrosis with compartment syndrome, rhabdomyolysis with myoglobinuria and acute kidney injury, fractures and dislocations from tetanic contraction or falls, and later cataracts and neurological deficits. Every electrical injury needs an electrocardiogram. A low-voltage injury with a normal electrocardiogram, no loss of consciousness and no other indication can usually be managed without cardiac monitoring; a high-voltage injury, an abnormal electrocardiogram, loss of consciousness or a documented arrhythmia warrants continuous cardiac monitoring, commonly for 24 hours. A flash burn from an arc without current passing through the body behaves like a thermal flash burn.`
        },
        {
          title: 'Chemical Injury',
          content: `Chemicals continue to damage tissue until they are removed or diluted. Acids cause coagulative necrosis, which tends to limit their penetration; alkalis cause liquefactive necrosis and saponification of fats, which allows them to penetrate more deeply, and they are generally more dangerous. The first and most important treatment for almost all chemical burns is immediate and prolonged irrigation with large volumes of water, after brushing off any dry powder (such as dry lime or cement) and removing contaminated clothing, with the staff protected from contact. Irrigation should continue for at least 20–30 minutes for acids and considerably longer for alkalis, and in the eye it should continue until the conjunctival pH has returned to normal, with ophthalmology involved early.

Attempts to neutralise acid with alkali or the reverse are not recommended, because the neutralisation reaction itself generates heat and delays irrigation. Some agents have specific treatments: hydrofluoric acid binds calcium and causes severe pain and potentially fatal hypocalcaemia, and is treated with topical calcium gluconate gel and, in severe cases, local or systemic calcium with electrocardiographic monitoring; phenol is poorly soluble in water and is better removed with polyethylene glycol where available. Acid assault, which is a recognised problem in parts of West Africa, typically involves the face, eyes and upper trunk and demands early irrigation, eye protection and careful forensic documentation.`
        }
      ]
    },
    {
      title: 'Prehospital Care and the Primary Survey',
      content: `The burn patient is assessed and resuscitated using the ATLS sequence, modified to reflect the particular threats of a burn. The burn wound itself is dramatic but rarely kills in the first hour; airway obstruction, carbon monoxide poisoning, associated injuries and hypothermia can. Priorities are therefore to stop the burning process, assess the airway and breathing, establish access and begin fluids, and only then examine the wound in detail.`,
      subsections: [
        {
          title: 'First Aid: Stop, Cool, Cover',
          content: `1. Stop the burning process: remove the patient from the source, extinguish flames (stop, drop and roll, or smother with a blanket), turn off the electrical supply before touching an electrocuted victim, and remove smouldering, hot or chemical-soaked clothing and jewellery, which also constricts swelling fingers.
2. Cool the burn with cool running tap water for 20 minutes. Cooling relieves pain and reduces the depth of injury, and current Australian and New Zealand and British guidance recommends it up to 3 hours after injury. Ice and iced water must not be used, because they cause vasoconstriction and deepen the burn.
3. Keep the patient warm while cooling the burn. Cool the wound, not the patient; large burns and small children become hypothermic quickly, particularly if cooled for too long or transported wet.
4. Cover the wound with cling film laid in strips rather than wrapped circumferentially, or with a clean dry sheet. Cling film is clean, does not stick, reduces pain from air currents and allows the wound to be inspected.
5. Avoid traditional and household applications such as raw egg, palm oil, toothpaste, cow dung and herbal pastes, which contaminate the wound, obscure its depth and must later be washed off painfully.
6. Give analgesia and arrange transfer to an appropriate facility, recording the time of injury, which is the starting point for all fluid calculations.`
        },
        {
          title: 'Airway With Cervical Spine Control',
          content: `The airway is assessed first and repeatedly, because airway oedema develops progressively over the first 12–24 hours and is worsened by resuscitation fluid. A patient who is talking comfortably on arrival may become impossible to intubate several hours later. Features that suggest a threatened airway include stridor, hoarseness or a change in voice, deep burns of the face, lips or mouth, soot in the mouth or nostrils, carbonaceous sputum, singed nasal hair together with other features, swelling of the tongue and oropharynx, circumferential burns of the neck, respiratory distress and reduced consciousness. The cervical spine must be protected when there is a history of explosion, a fall, a jump from a burning building, a road traffic accident or high-voltage electrical injury.

Early intubation by the most experienced available operator is indicated for impending obstruction, reduced consciousness or anticipated deterioration during a long transfer. An uncut endotracheal tube should be used, because facial swelling will draw a cut tube back into the pharynx, and it must be secured without a tight tie around a burned neck. Suxamethonium is safe in the first 24 hours after a burn, but beyond about 24–48 hours it can provoke life-threatening hyperkalaemia because of upregulation of extrajunctional acetylcholine receptors, and should be avoided until the wounds have healed.`
        },
        {
          title: 'Breathing',
          content: `All patients with a major burn or suspected smoke inhalation receive high-flow oxygen at 15 L/min through a non-rebreathing mask with a reservoir, regardless of the pulse oximetry reading. Breathing may be impaired by inhalation injury, carbon monoxide or cyanide poisoning, associated chest trauma such as pneumothorax from a blast, or a circumferential full thickness burn of the chest or abdomen that restricts chest wall excursion. In the last case ventilation improves dramatically after a chest escharotomy, and in a ventilated patient rising airway pressures are often the first sign.`
        },
        {
          title: 'Circulation',
          content: `Two large-bore peripheral cannulae are inserted, through unburned skin if possible, though cannulation through burned skin is acceptable when there is no alternative. Intraosseous access is a reliable fallback in children and in adults with extensive limb burns. Blood is taken at the same time for baseline investigations. In the first hour after injury a burned patient should not be in hypovolaemic shock from the burn alone, because capillary leak takes time to produce it. Early hypotension should therefore prompt a search for another cause: haemorrhage from associated trauma, a tension pneumothorax, a cardiac arrhythmia from electrical injury, spinal injury or severe poisoning.

Peripheral perfusion is assessed in every limb, and a circumferential deep burn is looked for, because rising tissue pressure beneath inelastic eschar can cut off the circulation of a limb as oedema develops. A urinary catheter is inserted in any patient needing formal resuscitation so that hourly urine output can be measured accurately.`
        },
        {
          title: 'Disability and Exposure',
          content: `Reduced consciousness in a burn patient is not caused by the burn itself in the early hours. It suggests hypoxia, carbon monoxide or cyanide poisoning, head injury, alcohol or drug intoxication, hypoglycaemia, a postictal state in an epileptic, or excessive opioid. The pupils, Glasgow Coma Scale and blood glucose are recorded.

Exposure is required to assess the extent of the burn and any associated injury, but the patient must be kept warm: the room should be heated, warmed fluids used, wet dressings removed, and the exposed areas kept to the minimum needed at any one moment. Core temperature should be monitored. Hypothermia worsens coagulopathy and acidosis, increases oxygen demand and is associated with increased mortality in major burns.`
        }
      ]
    },
    {
      title: 'Inhalation Injury and Toxic Gases',
      content: `Inhalation injury is present in a substantial proportion of patients admitted with major flame burns, particularly those burned in an enclosed space, and it is one of the strongest independent predictors of death after a burn. It increases fluid requirements, causes respiratory failure, and predisposes to pneumonia. It may occur without any cutaneous burn at all. The term covers three distinct processes, which may coexist and which require different treatment.`,
      subsections: [
        {
          title: 'The Three Components',
          content: `| Component | Mechanism | Onset | Clinical picture | Key treatment |
|---|---|---|---|---|
| Upper airway injury | Direct thermal injury above the vocal cords | Progressive over 12–24 hours | Stridor, hoarseness, oropharyngeal oedema | Early intubation before obstruction |
| Lower airway and parenchymal injury | Chemical injury from smoke particles and toxic products | Hours to days | Bronchorrhoea, bronchospasm, atelectasis, pneumonia, acute respiratory distress syndrome | Oxygen, airway clearance, lung-protective ventilation |
| Systemic toxicity | Carbon monoxide and hydrogen cyanide absorption | Immediate | Confusion, coma, metabolic acidosis, cardiac arrest | 100% oxygen; antidote for cyanide |

Heat is dissipated efficiently by the upper airway, so true thermal injury below the vocal cords is uncommon except with steam, which carries far more heat. Damage to the lower airway is mainly chemical, caused by aldehydes, acrolein, oxides of nitrogen and sulphur and other products of the combustion of plastics, furnishings and fuels. These cause mucosal sloughing, loss of ciliary function, plugging of small airways with casts, increased shunt and pneumonia.`
        },
        {
          title: 'Recognising Inhalation Injury',
          content: `The diagnosis is clinical in the first instance and must be suspected from the history: a fire in an enclosed space, a period of unconsciousness, an explosion, prolonged entrapment or burning plastics. Examination findings include facial burns, singed nasal hair and eyebrows, soot in the mouth and nose, carbonaceous sputum, hoarseness, stridor, wheeze and respiratory distress. No single sign is diagnostic, and singed hair alone is a weak sign. The initial chest radiograph is usually normal even in severe injury and should not be used to exclude it.

Fibreoptic bronchoscopy is the standard method of diagnosis and grading, showing soot, mucosal oedema, erythema, ulceration and sloughing, and it also allows lavage of secretions and casts. Where bronchoscopy is unavailable, as in many Nigerian centres, diagnosis rests on the history, examination, arterial blood gases and carboxyhaemoglobin level, and the clinician must lean towards caution.`
        },
        {
          title: 'Carbon Monoxide Poisoning',
          content: `Carbon monoxide binds haemoglobin with an affinity about 200–250 times that of oxygen, forming carboxyhaemoglobin, which reduces oxygen-carrying capacity and shifts the oxygen dissociation curve to the left so that the remaining oxygen is released less readily to the tissues. It also binds cytochrome oxidase and myoglobin and causes delayed neurological injury. Symptoms range from headache, nausea and confusion at lower levels to coma, seizures, myocardial ischaemia and death at higher levels, but carboxyhaemoglobin levels correlate imperfectly with symptoms, particularly after oxygen has been given in transit.

Standard pulse oximetry cannot distinguish carboxyhaemoglobin from oxyhaemoglobin and therefore gives a falsely normal saturation. The classical cherry-red skin colour is unreliable and usually a late or post-mortem sign. Diagnosis requires co-oximetry on an arterial or venous blood gas sample. Treatment is 100% oxygen through a tight-fitting non-rebreathing mask or endotracheal tube. The elimination half-life of carboxyhaemoglobin is about 4–5 hours breathing air and falls to roughly 40–80 minutes on 100% oxygen, and oxygen should continue until the level is normal and symptoms have resolved. Hyperbaric oxygen shortens the half-life further, but its benefit in burn patients is debated, transfer to a chamber is hazardous in an unstable patient, and it is not available in most West African centres.`
        },
        {
          title: 'Cyanide Poisoning',
          content: `Hydrogen cyanide is released by burning plastics, polyurethane foam, wool and silk. It inhibits cytochrome oxidase, blocking aerobic metabolism, and causes a severe lactic acidosis with a high venous oxygen content, together with confusion, seizures, coma and cardiovascular collapse. Cyanide poisoning should be suspected in a smoke inhalation victim with reduced consciousness and a persistent, unexplained lactic acidosis, particularly a lactate above about 8–10 mmol/L, that does not correct with oxygen and fluid. Blood cyanide levels take too long to be useful in the emergency.

Treatment is 100% oxygen and supportive care, and in severe cases an antidote. Hydroxocobalamin is the preferred antidote in smoke inhalation in many guidelines because it is relatively safe: it binds cyanide to form cyanocobalamin, which is excreted in the urine. The adult dose is 5 g intravenously over about 15 minutes, repeated once if necessary, and the paediatric dose is 70 mg/kg. It turns the skin and urine red and can interfere with laboratory colorimetric tests. Sodium nitrite produces methaemoglobinaemia, which further reduces oxygen-carrying capacity in a patient who may already have carbon monoxide poisoning, and is therefore less suitable in fire victims.`
        },
        {
          title: 'Management of Inhalation Injury',
          content: `- **Airway:** secure early when there is any doubt, especially before a long transfer; an uncut tube of adequate size allows bronchoscopy and suctioning of casts.
- **Oxygen:** 100% until carbon monoxide is excluded or cleared.
- **Ventilation:** lung-protective strategy with low tidal volumes and limited plateau pressure, as for acute respiratory distress syndrome.
- **Airway clearance:** humidification, chest physiotherapy, frequent suctioning, early mobilisation and therapeutic bronchoscopy where available.
- **Bronchodilators:** for bronchospasm.
- **Nebulised heparin and N-acetylcysteine:** used in some centres to reduce cast formation; the evidence is mixed and practice varies, so follow local protocol.
- **Avoid:** prophylactic systemic corticosteroids and prophylactic antibiotics, which have not been shown to help and may harm.
- **Fluids:** do not restrict fluids because of the lung injury; inhalation injury increases fluid requirements, and under-resuscitation worsens the outcome.`
        }
      ]
    },
    {
      title: 'Estimating Burn Size',
      content: `The total body surface area burned is the single most important number in burn care. It determines whether formal resuscitation is needed, the volume of fluid, the need for referral and the prognosis. Only partial thickness and full thickness burns are counted. Simple erythema, such as sunburn or the red margin around a scald, is excluded, and including it is the most common cause of overestimation. Burn size is estimated after the wound has been cleaned of soot, blisters and applied substances, with the patient fully exposed front and back but kept warm, and it is drawn on a chart.`,
      subsections: [
        {
          title: 'The Rule of Nines',
          content: `Wallace's rule of nines divides the adult body surface into areas of 9% or multiples of 9%. It is quick and reasonably accurate for medium and large burns in adults, but it is inaccurate in children, whose heads are proportionately larger and legs smaller.

| Region | Adult | Infant (under 1 year) |
|---|---|---|
| Head and neck | 9% | 18% |
| Each upper limb | 9% | 9% |
| Anterior trunk | 18% | 18% |
| Posterior trunk | 18% | 18% |
| Each lower limb | 18% | 14% |
| Perineum and genitalia | 1% | Included in trunk and limbs |

For children between infancy and about 10 years, a practical adjustment is to subtract 1% from the head and add 0.5% to each leg for every year of age over one, reaching adult proportions at about 10 years. In obese adults the trunk represents a larger and the limbs a smaller proportion than the rule assumes.`
        },
        {
          title: 'The Lund and Browder Chart',
          content: `The Lund and Browder chart, published in 1944, assigns percentages to smaller body regions and corrects the head, thighs and lower legs for age. It is the most accurate of the manual methods and should be used for definitive assessment in all ages and always in children. The fixed regions are the same at all ages (for example each upper arm 2% front and 2% back, each forearm 1.5% each side, each hand 1.25% each side, each buttock 2.5%, genitalia 1%, each foot 1.75% each side). The variable regions are shown below as the percentage for one aspect (front or back) of the part named.

| Age | A: half of head | B: half of one thigh | C: half of one lower leg |
|---|---|---|---|
| 0 years | 9.5% | 2.75% | 2.5% |
| 1 year | 8.5% | 3.25% | 2.5% |
| 5 years | 6.5% | 4% | 2.75% |
| 10 years | 5.5% | 4.25% | 3% |
| 15 years | 4.5% | 4.5% | 3.25% |
| Adult | 3.5% | 4.75% | 3.5% |

Thus the whole head is 19% of body surface at birth and 7% in an adult, and both lower limbs together increase their share as the child grows. Shade each burned region and record the proportion burned, distinguishing partial from full thickness, and add up the burned areas only.`
        },
        {
          title: 'The Palm Method and Digital Tools',
          content: `The surface area of the patient's own palm including the fingers is about 1% of body surface area at all ages, and the palm without the fingers is closer to 0.5%. The palm method is useful for small or scattered burns and, for very large burns, for estimating the unburned area and subtracting it from 100%. The patient's hand, not the examiner's, must be used; an adult examiner's hand on an infant grossly underestimates the burn.

Smartphone and tablet applications that allow the burn to be drawn on a body model and calculate the percentage and fluid requirements are increasingly used and can improve accuracy and communication with the burns centre, particularly when photographs are shared with consent. They depend entirely on the accuracy of the drawing and do not replace clinical assessment.`
        },
        {
          title: 'Common Errors in Estimation',
          content: `Studies of referrals to burns centres have repeatedly shown that referring clinicians overestimate small and medium burns, sometimes by a factor of two, and underestimate some very large burns, with corresponding over- or under-resuscitation. The usual errors are:

- including erythema or superficial epidermal burns;
- using the adult rule of nines in a child;
- using the examiner's palm rather than the patient's;
- failing to turn the patient and examine the back, buttocks and perineum;
- estimating before soot, blisters and traditional applications are cleaned off;
- double counting overlapping regions or rounding every region upwards;
- not repeating the assessment once the patient reaches the burns unit.

The estimate is checked by a second clinician, recorded on a chart with the time of assessment, and repeated after cleaning and at the first dressing change.`
        }
      ]
    },
    {
      title: 'Assessing Burn Depth',
      content: `Burn depth determines how a burn will heal, whether it will need surgery and how much it will scar. The terms first, second and third degree are still widely used but are less precise than the descriptive classification by the layer of skin involved, which should be preferred in clinical notes and examinations. Assessment relies on appearance, blistering, capillary refill and sensation, and it is often wrong on the first day.

| Depth | Layers involved | Appearance | Capillary refill | Sensation | Expected healing |
|---|---|---|---|---|---|
| Superficial (epidermal) | Epidermis only | Red, dry, no blisters | Brisk, blanches | Painful | 5–7 days without scarring; not counted in TBSA |
| Superficial partial thickness | Epidermis and papillary dermis | Pink, moist, blistered | Brisk | Very painful | Within 14 days; minimal scarring, possible pigment change |
| Deep partial thickness | Into the reticular dermis | Mottled red or blotchy white, may be dry, blisters may be absent | Sluggish or absent | Reduced | Over 3 weeks if left; hypertrophic scarring likely; usually excised and grafted |
| Full thickness | Whole dermis, may extend deeper | White, waxy, leathery, brown or charred; thrombosed veins | Absent | Absent (insensate) | Only by contraction and from the edges; needs excision and grafting unless very small |
| Subdermal (fourth degree) | Fat, muscle, tendon or bone | Charred, exposed deep structures | Absent | Absent | Requires debridement, flaps or amputation |

The practical dividing line is whether a burn will heal within about 2–3 weeks. Burns that heal within this time generally do so with acceptable scarring; burns that take longer carry a high risk of hypertrophic scarring and contracture, and are better excised and grafted.`,
      subsections: [
        {
          title: 'Bedside Tests',
          content: `- **Capillary refill:** press on the burn with a finger or the blunt end of a pen and watch the colour return. Brisk return implies preserved dermal circulation; sluggish return suggests a deep dermal burn; no blanching and fixed staining indicate full thickness injury or deep dermal injury with stasis.
- **Sensation:** a pin-prick test (with a sterile needle) distinguishes painful, sensate superficial burns from insensate deep burns, although deep partial thickness burns may retain pressure sensation.
- **Bleeding on needle prick:** brisk bleeding suggests viable dermis; dull or absent bleeding suggests a deep burn.
- **Hair:** hairs that pull out easily and painlessly suggest a deep burn that has destroyed the follicles.
- **Texture:** leathery, inelastic skin that does not indent is full thickness eschar.

In darkly pigmented skin, erythema is harder to see and colour changes are less obvious, so capillary refill, texture, sensation and the presence of blisters carry more weight. Once the pigmented epidermis is lost, a superficial partial thickness burn in dark skin often looks pink or paler than the surrounding skin, which can be mistaken for a deeper burn, while full thickness burns may appear white, dark brown or black.`
        },
        {
          title: 'Why Depth Changes Over 72 Hours',
          content: `A burn is dynamic. The zone of stasis may recover or progress to necrosis over the first 48–72 hours, and most burns contain a mixture of depths. A scald assessed on arrival as superficial partial thickness may declare itself as deep dermal by the third day, especially if resuscitation was inadequate, the wound became infected or the patient lay on it. Experienced burns surgeons are commonly quoted as accurate in only about 60–75% of indeterminate burns on clinical grounds alone on the first day. Depth should therefore be recorded provisionally at presentation and formally reassessed at 48–72 hours, when decisions about surgery are made.

Laser Doppler imaging measures dermal perfusion and predicts healing potential more accurately than clinical assessment when performed between about 48 hours and 5 days after injury. It is available in few centres, and none of the adjuncts replaces repeated clinical examination by an experienced eye. Biopsy with histology is the reference standard in research but is not a routine clinical test.`
        }
      ]
    },
    {
      title: 'Fluid Resuscitation',
      content: `The aim of burn resuscitation is to maintain organ perfusion through the period of capillary leak with the smallest volume of fluid that achieves it. All formulas are only starting points. They estimate the volume likely to be needed; the volume actually given is then titrated hour by hour against the patient's response, principally the urine output. Time is counted from the moment of injury, not from arrival in hospital, and any fluid already given before arrival is subtracted from the calculated volume.`,
      subsections: [
        {
          title: 'Who Needs Formal Resuscitation',
          content: `Guidelines differ in their thresholds. The British Burn Association and most UK and Australasian services recommend formal intravenous resuscitation for burns over 15% TBSA in adults and over 10% in children. The ATLS course has used a threshold of 20% TBSA for formal resuscitation in adults. Lower thresholds apply in the elderly, in those with comorbidity, in inhalation injury and in electrical injury. Adults with burns of 10–15% and older children with burns under 10% can often be managed with oral fluids supplemented intravenously if they cannot drink, with careful monitoring. Any patient with burns of this size who is vomiting, unable to drink, or shows signs of poor perfusion needs intravenous fluid regardless of the threshold.`
        },
        {
          title: 'The Formulas',
          content: `| Formula | Fluid | Volume in first 24 hours | Notes |
|---|---|---|---|
| **ATLS (10th edition), unit protocol** | Isotonic crystalloid, preferably Ringer's lactate | 2 mL/kg/%TBSA in adults, 3 mL/kg/%TBSA in children under 14 (or 30 kg or less if age unknown), 4 mL/kg/%TBSA in high-voltage electrical injury | Half in first 8 hours from injury, half over next 16; titrated to urine output |
| Modified Brooke | Ringer's lactate or Hartmann's | 2 mL/kg/%TBSA | Same adult starting volume as ATLS |
| Parkland (Baxter), historical | Ringer's lactate or Hartmann's | 4 mL/kg/%TBSA | Same split; the historical formula, now replaced by ATLS 2 mL for adult thermal burns because it led to fluid creep |
| Muir and Barclay | Colloid (plasma or albumin) | 0.5 mL/kg/%TBSA per period, over six successive periods of 4, 4, 4, 6, 6 and 12 hours | Historical UK colloid formula |
| American Burn Association consensus (older) | Ringer's lactate | 2–4 mL/kg/%TBSA | Acknowledged the range; the current ABLS course uses the ATLS starting rates |
| Galveston (Shriners, children) | Ringer's lactate | 5,000 mL/m² burned plus 2,000 mL/m² total body surface | Based on surface area; needs height and weight to calculate m² |

Ringer's lactate (Hartmann's solution) is preferred because it is nearly isotonic, contains a buffer and causes less hyperchloraemic acidosis than 0.9% saline. Saline is an acceptable alternative when it is all that is available, but large volumes produce a hyperchloraemic metabolic acidosis that should not be mistaken for under-resuscitation. Glucose-containing fluids are not used for resuscitation in adults, because they cause hyperglycaemia and osmotic diuresis that falsely reassures by producing urine.

A quick way to set the starting rate in adults, useful in the emergency department and in mass casualties, is the US Army Institute of Surgical Research **rule of ten**: the %TBSA, rounded to the nearest 10, multiplied by 10 gives the initial hourly rate in mL/h for adults of 40–80 kg, with 100 mL/h added for every 10 kg above 80 kg. A 40% burn in a 70 kg adult therefore starts at 400 mL/h. It approximates the lower end of the formula range and, like every formula, is then titrated to urine output.`
        },
        {
          title: 'A Worked Example',
          content: `A 70 kg man sustains 40% TBSA partial and full thickness flame burns at 08:00. He arrives at the emergency department at 10:00 having received 1,000 mL of Hartmann's solution on the way.

1. ATLS volume for the first 24 hours (adult thermal burn, 2 mL): 2 × 70 × 40 = 5,600 mL.
2. Half of this, 2,800 mL, is due in the first 8 hours after injury, that is by 16:00.
3. He has already had 1,000 mL, so 1,800 mL remains to be given in the 6 hours left until 16:00, 300 mL per hour.
4. The second half, 2,800 mL, is given over the next 16 hours, from 16:00 to 08:00 the next morning, at 175 mL per hour.
5. The target urine output is 0.5–1 mL/kg/h, about 35–70 mL per hour for this man, and the rate is adjusted every hour accordingly.

The historical Parkland formula (4 mL) would have given twice as much, 11,200 mL in 24 hours; it has been replaced by ATLS 2 mL for adult thermal burns, and the rate is increased only if the urine output demands it. The examiner expects the candidate to calculate from the time of injury, to subtract fluid already given, and to say that the rate will be changed according to the response.`
        },
        {
          title: 'Monitoring and Endpoints',
          content: `Hourly urine output measured through a urinary catheter is the most practical and widely used endpoint.

| Patient group | Target urine output |
|---|---|
| Adults | 0.5–1 mL/kg/h (roughly 35–70 mL/h) |
| Children under 14 (or 30 kg or less if age unknown) | 1–1.5 mL/kg/h |
| High-voltage electrical injury or pigmented urine (myoglobin or haemoglobin) | About 1–1.5 mL/kg/h in adults (often quoted as 75–100 mL/h) until the urine clears |

If the urine output falls below target for two consecutive hours, the infusion rate is increased by about 20–30%; if it is consistently well above target, the rate is reduced by a similar proportion. Boluses are generally avoided unless the patient is hypotensive, because they cause transient increases in capillary leak and oedema. Diuretics are not given to produce a urine output during resuscitation, with the possible exception of mannitol in persistent pigmenturia once the circulation is restored.

Other useful signs include mental state, heart rate (often elevated in burns from pain and catecholamines, so tachycardia alone is a poor guide), blood pressure (non-invasive cuffs may be unreliable over burned or oedematous limbs, and an arterial line may be needed), capillary refill in unburned skin, core-peripheral temperature gap, lactate and base deficit, and haematocrit. A falling lactate and base deficit are reassuring, but a persisting high lactate with good urine output should prompt consideration of cyanide poisoning, associated injury, or hidden ischaemic tissue.`
        },
        {
          title: 'Under-Resuscitation and Fluid Creep',
          content: `Under-resuscitation causes hypovolaemic shock, acute kidney injury, conversion of the zone of stasis with deepening of burns, gut ischaemia and multiple organ failure. It is common in patients who present late, who arrive from facilities without intravenous fluids, and in whom the time of injury is ignored. In Nigerian practice, patients presenting many hours after injury in established shock need rapid catch-up resuscitation, with close monitoring of response.

Over-resuscitation has become recognised as an equally important problem in well-resourced centres. Pruitt called it fluid creep in 2000, describing the tendency of resuscitation volumes to rise well above Parkland estimates, driven by liberal opioid use, reluctance to reduce rates when urine output is high, boluses for transient hypotension and overestimation of burn size. Its consequences are generalised oedema, airway oedema, pulmonary oedema, conversion of burns, limb compartment syndrome requiring escharotomy and fasciotomy in unburned limbs, orbital compartment syndrome, and abdominal compartment syndrome. Total crystalloid volumes above about 250 mL/kg in the first 24 hours (the Ivy index) have been associated with intra-abdominal hypertension. The resident must therefore reduce the infusion rate when the urine output is consistently above target, as actively as increasing it when the output is low.`
        },
        {
          title: 'Colloids and Albumin Rescue',
          content: `Colloids are not normally given in the first 8–12 hours, when capillary leak is maximal. After this, many units add 5% human albumin, typically when crystalloid requirements are running well ahead of the predicted rate (for example projected to exceed about 6 mL/kg/%TBSA) or the serum albumin falls very low, in order to reduce the total crystalloid volume. The timing and triggers vary between units and the evidence is moderate rather than definitive. Fresh frozen plasma has also been used to reduce volume requirements. Hydroxyethyl starch solutions should not be used, because of evidence of kidney injury and increased mortality in critically ill patients. Hypertonic saline reduces volumes but risks hypernatraemia and is not recommended outside specialist protocols. Blood is not part of initial resuscitation unless there is associated haemorrhage; transfusion is usually needed later, around excision surgery.`
        },
        {
          title: 'The Second 24 Hours and Beyond',
          content: `Resuscitation does not stop abruptly at 24 hours. As capillary integrity recovers, the crystalloid rate is weaned progressively, usually in steps of about 10–20% while the urine output stays on target, rather than being switched off. The original Parkland protocol gave colloid in the second 24 hours with glucose-containing water to replace evaporative loss; modern units vary, but the principles are the same: less crystalloid, colloid where the albumin is very low or requirements remain high, and enteral feed providing an increasing share of the water and sodium.

Evaporative water loss from the open wound continues until it is closed and is roughly estimated in adults as (25 + %TBSA) × total body surface area in m², in mL/h. This loss is free water, so serum sodium is checked at least daily: hypernatraemia suggests inadequate free water, and hyponatraemia excessive hypotonic fluid. Potassium, phosphate, magnesium and calcium fall as feeding and anabolism begin and need replacement. Mobilisation of oedema fluid, with a spontaneous diuresis, usually begins on the second or third day, and the patient's weight and fluid balance should trend back towards the admission values over the following week.`
        },
        {
          title: 'Resuscitation in Children',
          content: `Children have a larger surface area relative to body weight, smaller physiological reserve, limited glycogen stores and a greater tendency to hypothermia and hypoglycaemia. They therefore receive formal resuscitation at a lower threshold (over 10% TBSA in most guidelines) and need maintenance fluid in addition to resuscitation fluid. Resuscitation fluid is calculated with the ATLS child rate of 3 mL/kg/%TBSA (the unit protocol for children under 14, or 30 kg or less when the age is unknown; the historical Parkland 4 mL is no longer used) using Ringer's lactate or Hartmann's. Maintenance fluid is calculated by the Holliday and Segar method: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg and 20 mL/kg/day for each kilogram above 20 kg (the hourly equivalent is the 4–2–1 rule), given as an isotonic glucose-containing solution such as 0.9% saline with 5% glucose, or as enteral feeds once tolerated.

The target urine output in children is 1–1.5 mL/kg/h. Blood glucose is checked regularly. The child must be weighed, or the weight estimated with a recognised method, because errors in weight multiply through the formula. Intraosseous access is used without hesitation when venous access fails.`
        }
      ]
    },
    {
      title: 'Secondary Survey, Investigations and Early Care',
      content: `Once the primary survey is complete and resuscitation has started, a full head-to-toe secondary survey is performed to identify associated injuries, followed by a detailed history, investigations and the early adjuncts of burn care that prevent later complications.`,
      subsections: [
        {
          title: 'History',
          content: `The AMPLE history is extended with burn-specific questions:

- the exact time of injury, which anchors all fluid calculations;
- the mechanism: agent, temperature, duration of contact, enclosed space, explosion, fall or jump, voltage, chemical identity;
- first aid given and its duration, and any traditional or household applications;
- fluids already received, and urine passed;
- loss of consciousness and its likely cause;
- past medical history including epilepsy, diabetes, cardiac and renal disease, sickle cell disease, HIV and pregnancy;
- medications, allergies and tetanus immunisation status;
- social circumstances, including the safety of the home and, in children, who was supervising.

In children and dependent adults the story is checked for consistency with the pattern of injury and the developmental stage of the child, because burns are a recognised form of abuse.`
        },
        {
          title: 'Investigations and Their Interpretation',
          content: `| Investigation | Why it is done | What to look for |
|---|---|---|
| Full blood count | Baseline and haemoconcentration | Raised haematocrit in early burn shock; later anaemia |
| Urea, creatinine and electrolytes | Renal function and potassium | Rising creatinine in under-resuscitation; hyperkalaemia in deep and electrical burns |
| Blood glucose | Stress response, children, diabetics | Hyperglycaemia in large burns; hypoglycaemia in small children |
| Arterial or venous blood gas with lactate | Perfusion and acid–base status | Metabolic acidosis, high lactate; trend guides resuscitation |
| Carboxyhaemoglobin by co-oximetry | Smoke exposure | Raised level confirms carbon monoxide exposure; interpret with time since oxygen started |
| Creatine kinase and urine myoglobin | Electrical and deep muscle injury | Rhabdomyolysis; dark urine needs a higher urine output target |
| Electrocardiogram | Electrical injury, older patients, hyperkalaemia | Arrhythmia, ischaemia, peaked T waves |
| Chest radiograph | Baseline, line and tube position, trauma | Often normal early in inhalation injury; pneumothorax, rib fractures |
| Group and save or crossmatch | Anticipated surgery | Blood for excision and grafting |
| Pregnancy test | Women of reproductive age | Changes monitoring and drug choices |
| Coagulation profile, albumin | Large burns | Coagulopathy; falling albumin |
| Wound swabs | Baseline flora, later surveillance | Not a reason to start antibiotics without clinical infection |

Trauma imaging (cervical spine, pelvis, long bones, focused ultrasound) is performed according to the mechanism. Results are interpreted in the light of time since injury: a normal creatinine at two hours does not exclude under-resuscitation, and a modestly raised carboxyhaemoglobin after an hour of oxygen may reflect a much higher initial level.`
        },
        {
          title: 'Analgesia and Comfort',
          content: `Burns are among the most painful injuries, and pain worsens the stress response, the hypermetabolic state and the psychological outcome. In the emergency phase, analgesia is given intravenously, because absorption from oedematous or poorly perfused muscle after intramuscular injection is unpredictable and may be followed by delayed overdose once perfusion improves. Morphine is titrated in small intravenous increments (for example 0.05–0.1 mg/kg, repeated to effect) with monitoring of sedation and respiration. Intranasal fentanyl is useful in children before intravenous access is obtained. Paracetamol is a regular background analgesic. Ketamine provides excellent analgesia for dressing changes and procedures. Covering the wound with cling film or dressings itself reduces pain. Excessive opioid administration contributes to fluid creep and should be avoided by using multimodal analgesia.`
        },
        {
          title: 'Tetanus, Antibiotics, Gut and Nutrition',
          content: `- **Tetanus prophylaxis:** a burn is a tetanus-prone wound; give tetanus toxoid and, if immunisation is incomplete or unknown and the wound is contaminated, human tetanus immunoglobulin, according to national schedules.
- **Antibiotics:** routine systemic prophylactic antibiotics are not recommended, because they do not reduce infection and select resistant organisms. Antibiotics are given for established infection, and some units give perioperative cover for excision of large burns. Streptococcal infection in children with small burns can cause toxic shock syndrome, which must be recognised promptly.
- **Stress ulcer prophylaxis:** a proton pump inhibitor or histamine-2 antagonist in major burns until enteral feeding is established.
- **Nutrition:** early enteral feeding, ideally within 24 hours of injury, through a nasogastric tube in burns over about 20% TBSA, reduces gut mucosal atrophy, stress ulceration and infection and helps meet the large energy and protein requirements. Formulas such as the Curreri formula overestimate needs in modern practice; indirect calorimetry is the reference where available, and protein intake is high (around 1.5–2 g/kg/day in adults and more in children).
- **Venous thromboembolism:** pharmacological prophylaxis is started once bleeding risk allows, and mobilisation is encouraged.
- **Glucose control:** moderate glycaemic control avoids both hyperglycaemia and hypoglycaemia.`
        },
        {
          title: 'Initial Wound Care',
          content: `The wound is gently cleaned with water or saline and mild soap or chlorhexidine, loose skin and traditional applications are removed, and the area and depth are documented, ideally with consented photographs. Small intact blisters may be left, while large, tense or ruptured blisters, and those over joints, are usually deroofed to allow assessment and dressing, although practice varies. If the patient is to be transferred within a few hours, simple cling film or a clean dry dressing is preferred, because the burns centre will need to see the wound and creams obscure it. Otherwise, an antimicrobial dressing such as silver sulfadiazine, a silver-impregnated dressing, mafenide, or honey where locally used is applied. Silver sulfadiazine forms a pseudo-eschar that can confuse later depth assessment, and it is avoided on the face, in pregnancy near term, in neonates, in those with sulphonamide allergy and, with caution, in G6PD deficiency. Limbs are elevated to reduce oedema, the hands are elevated and splinted in the position of safe immobilisation where needed, and the eyes are examined with fluorescein when the face is burned.`
        }
      ]
    },
    {
      title: 'Escharotomy, Early Surgery and Early Complications',
      content: `Full thickness burn eschar is inelastic. When a deep burn encircles a limb, digit, the chest or the neck, the oedema developing beneath it during resuscitation raises tissue pressure until it obstructs venous return, then arterial flow, or restricts breathing. Escharotomy, incision through the eschar to release this constriction, is one of the few operative procedures in burns that may be needed in the first hours, and the junior resident must recognise the indications and know the technique.`,
      subsections: [
        {
          title: 'Indications for Escharotomy',
          content: `- **Limb:** a circumferential or near-circumferential deep burn with signs of impaired perfusion, such as cold peripheries, prolonged capillary refill in unburned digits, progressive loss of Doppler signal in the palmar arch or digital vessels, or increasing pain and paraesthesia. The classic signs of compartment syndrome are difficult to elicit under burned skin, and pulse oximetry on a digit and Doppler monitoring are useful adjuncts.
- **Chest and abdomen:** a circumferential or anterior deep burn of the trunk with difficulty in ventilation, rising airway pressures in a ventilated patient, falling oxygen saturation or rising carbon dioxide.
- **Neck:** a circumferential deep burn compressing the airway or venous drainage.

Escharotomy is decided clinically. It should not be delayed until pulses are lost, because absent pulses are a late sign of compartment ischaemia. Most escharotomies are needed in the first 6–48 hours, as oedema peaks.`
        },
        {
          title: 'Technique of Escharotomy',
          content: `Escharotomy is performed under strict asepsis, ideally in theatre, though at the bedside when necessary, with electrocautery or a scalpel. Full thickness eschar is insensate, but the margins and deeper tissues are not, so analgesia or sedation and local anaesthetic at the edges are used. The incision is carried through the eschar into the subcutaneous fat until the tissues visibly separate and the constriction is released; it is not taken into the deep fascia unless fasciotomy is intended. It extends the full length of the circumferential deep burn and slightly into unburned skin at each end.

- **Limbs:** incisions in the mid-medial and mid-lateral lines, avoiding the ulnar nerve at the medial elbow and the common peroneal nerve at the neck of the fibula.
- **Hands:** incisions on the dorsum between the metacarpals and along the mid-lateral lines of the digits, placed away from the pinch and contact surfaces where possible (conventionally the ulnar side of the fingers and the radial side of the thumb, though units differ), ideally by an experienced surgeon because of the risk to neurovascular bundles and tendons.
- **Chest:** bilateral incisions along the anterior axillary lines, joined by a transverse incision along the costal margins (and, if needed, across the upper chest) to create a mobile shield that allows the chest wall to expand.
- **Neck:** lateral incisions avoiding the major vessels.

Bleeding is controlled with diathermy and the wounds are dressed with an antimicrobial dressing. Perfusion and ventilation are reassessed immediately afterwards and repeatedly thereafter.`
        },
        {
          title: 'Fasciotomy and Compartment Syndromes',
          content: `Fasciotomy, division of the deep fascia, is required when compartment pressure remains high after escharotomy, typically in high-voltage electrical injury with deep muscle necrosis, crush injury, delayed escharotomy or massive fluid resuscitation. Compartment pressure can be measured with a needle manometer where available; persistent signs of ischaemia after escharotomy are an indication regardless. In electrical injury, early exploration, fasciotomy and debridement of non-viable muscle, with repeated look operations, are frequently needed.

Abdominal compartment syndrome is defined as a sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction. It presents with a tense abdomen, falling urine output despite rising fluid input, rising airway pressures and hypotension. Intra-abdominal pressure is measured through the bladder catheter in patients receiving large volumes. Management includes reducing the fluid rate where possible, sedation and neuromuscular blockade, nasogastric and rectal decompression, escharotomy of the abdominal wall if burned, percutaneous drainage of ascites, and, as a last resort, decompressive laparotomy, which carries a high mortality in this setting. Prevention by avoiding excessive fluid is far better than treatment.`
        },
        {
          title: 'Principles of Early Excision and Grafting',
          content: `Although definitive surgery belongs to the burns unit, the junior resident should understand its rationale. Early excision of deep burns within the first few days, followed by autografting or temporary cover with allograft, xenograft or dermal substitutes, reduces infection, blood loss per procedure if done before the wound becomes hyperaemic and infected, hospital stay and mortality in large burns, and improves function. Tangential excision removes thin layers of dead tissue until punctate bleeding from viable dermis is seen; fascial excision removes all tissue down to the deep fascia in very deep or infected burns, with less blood loss but a poorer cosmetic result. Excision of large areas causes major blood loss, so it is staged, the operating room is warmed, and blood, topical adrenaline and tourniquets are used. Resuscitation must be complete and the patient stable before major excision.`
        },
        {
          title: 'Complications of the Early Phase',
          content: `The complications of the first days after a major burn arise from the burn itself, from the resuscitation and from the patient's comorbidities. Most are preventable, and the resident who anticipates them will see fewer of them.

| Complication | Main causes | Prevention | Management |
|---|---|---|---|
| Acute kidney injury | Under-resuscitation, myoglobinuria, nephrotoxic drugs | Timely adequate fluids, higher urine target for pigmenturia | Optimise volume, avoid nephrotoxins, renal replacement if needed |
| Airway obstruction | Upper airway oedema worsened by fluid | Early assessment and intubation when indicated | Emergency intubation or surgical airway |
| Pulmonary oedema, acute respiratory distress syndrome | Inhalation injury, fluid overload, sepsis | Avoid fluid creep | Lung-protective ventilation, conservative fluids once resuscitated |
| Limb compartment syndrome | Circumferential eschar, electrical injury, massive fluids | Elevation, monitoring of perfusion, avoid over-resuscitation | Escharotomy, fasciotomy |
| Abdominal compartment syndrome | Massive crystalloid volumes | Avoid fluid creep, colloid rescue, bladder pressure monitoring | Decompression measures, laparotomy as last resort |
| Hypothermia | Exposure, wet dressings, cold fluids | Warm room, warmed fluids, minimal exposure | Active rewarming |
| Hyperkalaemia | Deep burns, rhabdomyolysis, suxamethonium after 24–48 hours | Avoid suxamethonium after the first day | Calcium, insulin and glucose, treat cause |
| Stress ulceration (Curling's ulcer) | Splanchnic ischaemia | Early enteral feeding, acid suppression | Acid suppression, endoscopic therapy |
| Infection and sepsis | Loss of skin barrier, immunosuppression, invasive lines | Early excision, wound care, line care, hand hygiene | Cultures, targeted antibiotics, source control |
| Burn wound conversion | Hypoperfusion, infection, desiccation, pressure | Adequate resuscitation, moist wound care | Reassessment and excision |
| Venous thromboembolism | Immobility, hypercoagulability, central lines | Prophylaxis and mobilisation | Anticoagulation |
| Delirium and psychological distress | Pain, hypoxia, drugs, alcohol withdrawal, trauma | Analgesia, sleep, orientation | Treat causes; psychological support |

Sepsis in burns is difficult to diagnose, because the hypermetabolic response itself produces fever, tachycardia, tachypnoea and leucocytosis. Features that suggest true infection include rising or new glucose intolerance, thrombocytopenia, increasing fluid requirement, feed intolerance, mental change and changes in the wound such as discoloration, rapid separation of eschar, conversion of partial thickness areas or loss of grafts. Toxic shock syndrome in a child with a small burn, presenting with fever, rash, diarrhoea and shock a few days after injury, is a specific hazard that must be treated urgently.`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `The principles of assessment and resuscitation are the same at all ages and in all circumstances, but the thresholds, risks and details change. The examiner frequently tests these differences.`,
      subsections: [
        {
          title: 'Children',
          content: `Children differ from adults in body proportions (larger head, smaller legs), thinner skin, greater surface area relative to weight, greater insensible losses, smaller glycogen reserve, a narrower airway that is easily obstructed by oedema, and a tendency to compensate well and then deteriorate abruptly. The Lund and Browder chart is used for size, the threshold for formal resuscitation is lower, maintenance fluid with glucose is added, the urine output target is 1–1.5 mL/kg/h, and glucose and temperature are monitored closely. Paediatric airway equipment and expertise are needed early in facial burns.

Non-accidental injury must be considered in every burned child. Warning features include a delay in seeking help, a history inconsistent with the injury or with the child's developmental stage, a changing story, immersion scalds with sharply demarcated glove or stocking distribution and sparing of flexural creases, scalds of the buttocks and perineum with sparing of the soles where the child was held against a cold bath floor, cigarette burns of uniform size, contact burns with the shape of an object, other injuries of different ages, and a carer who is unconcerned. Suspicion is documented carefully and escalated according to local child protection procedures; it is not the role of the junior resident to accuse, but it is a duty to report.`
        },
        {
          title: 'Older Adults',
          content: `Older adults have thin skin with fewer appendages, so the same exposure causes deeper burns that heal more slowly; they have reduced cardiac, renal and respiratory reserve, multiple comorbidities and medications (including beta blockers that mask tachycardia and diuretics that confuse urine output), and a higher incidence of falls, cognitive impairment and self-neglect leading to the burn. Mortality for a given burn size rises steeply with age, as reflected in the Baux score. Resuscitation must be carefully titrated: both under- and over-resuscitation are poorly tolerated, and invasive monitoring may be needed. Early discussion of goals of care with the patient and family is appropriate in very large burns, without nihilism in burns that are survivable.`
        },
        {
          title: 'Pregnancy',
          content: `In pregnancy the priority is maternal resuscitation, because fetal survival depends on it. Physiological changes alter the assessment: increased blood volume, heart rate and cardiac output, reduced functional residual capacity and colloid oncotic pressure, and aortocaval compression in the supine position after about 20 weeks. The woman is nursed with left lateral tilt or manual displacement of the uterus. Fluid requirements are usually at least as high as in non-pregnant patients, and hypotension must be avoided. Carbon monoxide crosses the placenta and binds fetal haemoglobin avidly, and fetal carboxyhaemoglobin is eliminated more slowly, so 100% oxygen is continued for longer than maternal levels alone suggest. Obstetric involvement is early, fetal monitoring is instituted once the fetus is viable, and fetal outcome correlates closely with maternal burn size, with very poor fetal survival in very large burns; decisions about delivery in late pregnancy are made jointly by obstetric, burns and anaesthetic teams. Drug choices must account for pregnancy, and an Rh-negative mother may need anti-D after significant trauma.`
        },
        {
          title: 'Patients With Comorbidity',
          content: `- **Epilepsy:** burns during seizures are typically deep contact burns; control the epilepsy, check anticonvulsant levels where possible, and remember the stigma that may delay presentation.
- **Diabetes:** expect hyperglycaemia, poor healing and infection; monitor glucose closely.
- **Sickle cell disease:** hypoxia, hypothermia, dehydration and pain may precipitate crises; keep warm, oxygenated and well hydrated, and involve haematology.
- **G6PD deficiency:** common in Nigeria; silver sulfadiazine can provoke haemolysis, and oxidant drugs should be avoided, so ask about it and watch the haemoglobin and urine colour.
- **HIV:** wound healing and infection risk are affected by immune status; continue antiretroviral therapy and check interactions.
- **Cardiac and renal disease:** titrate fluids with invasive monitoring where available.
- **Alcohol and substance misuse:** anticipate withdrawal and delirium.`
        }
      ]
    },
    {
      title: 'Referral, Transfer and Prognosis',
      content: `Major burns are best managed in a dedicated burns unit with a multidisciplinary team: surgeons, anaesthetists and intensivists, nurses, physiotherapists, occupational therapists, dietitians, psychologists and social workers. Early discussion with that team, even when transfer is not possible, improves care.`,
      subsections: [
        {
          title: 'Criteria for Referral to a Burns Unit',
          content: `Referral criteria are broadly similar across the American Burn Association, the British Burn Association and the Australian and New Zealand Burn Association, with differences in detail. A burns service should be consulted for:

- partial thickness burns over 10% TBSA in adults (over 5% in children in the Australian and New Zealand criteria, and lower thresholds still in the UK national referral guidance) and any full thickness burn of significant size;
- burns of the face, hands, feet, genitalia, perineum and major joints;
- circumferential burns of the limbs or chest;
- electrical injuries, including lightning;
- chemical burns;
- inhalation injury;
- burns at the extremes of age;
- burns in patients with significant comorbidity that complicates management or affects recovery;
- burns with associated trauma, where the burn poses the greater risk (otherwise the patient goes first to a trauma centre);
- suspected non-accidental injury;
- burns that are not healing within about 2 weeks;
- patients needing special social, emotional or rehabilitative support.`
        },
        {
          title: 'Preparing for Safe Transfer',
          content: `1. Secure the airway before transfer if there is any doubt, because intubation in a moving vehicle or after hours of fluid is far harder.
2. Give high-flow oxygen and ensure adequate ventilation; perform escharotomy before transfer if it is needed.
3. Establish secure venous access and start resuscitation, with the fluid chart, the calculation and the time of injury written down.
4. Insert a urinary catheter and a nasogastric tube in large burns, because ileus and vomiting are common during transport.
5. Give analgesia and tetanus prophylaxis, and record all drugs given.
6. Cover the wounds with cling film or clean dry dressings, not creams, and keep the patient warm.
7. Communicate directly with the receiving team, using a structured handover, and send the burn chart, investigation results, observations and fluid balance with the patient.
8. Arrange an escort able to manage the airway and the infusion throughout the journey.`
        },
        {
          title: 'Prognosis and Scoring',
          content: `The main determinants of mortality after a burn are age, TBSA burned and the presence of inhalation injury. The Baux score, the sum of age in years and percentage TBSA burned, has been used since 1961 as a simple estimate of mortality risk. The revised Baux score, validated by Osler and colleagues, adds 17 points for inhalation injury. Baux originally proposed that the sum roughly equalled the percentage mortality, so that a score near 100 was regarded as almost uniformly fatal. With modern care the score at which half of patients die has risen to around 110 in contemporary high-income series, and survival at revised scores above about 140 is uncommon, though the exact figures vary between datasets. These thresholds come from high-income settings and cannot be transferred directly to Nigerian units, where mortality for a given burn size is generally higher because of late presentation, limited intensive care and restricted access to early excision and blood. Other scoring systems, such as the Abbreviated Burn Severity Index, add sex and full thickness burn. Scores inform discussion with families and audit; they do not decide treatment for an individual patient.

Survivors of major burns face hypertrophic scarring, contractures, pruritus, chronic pain, heat intolerance, psychological sequelae including post-traumatic stress disorder and depression, and social and economic hardship. Rehabilitation, beginning with positioning and splinting on the first day, is part of acute burn care.`
        },
        {
          title: 'Mass Casualty Burn Incidents',
          content: `Tanker explosions, market and building fires and pipeline fires can produce dozens of burned victims at once. The hospital major incident plan is activated, a senior clinician performs triage, and patients are sorted by survivability and need. Burns triage tables based on age and TBSA, such as those developed by the American Burn Association, classify patients into groups ranging from outpatient care to expectant management, the latter reserved for those whose injuries are unsurvivable with the resources available. Simple, standardised resuscitation (for example a fixed starting rate by weight band and burn size), oral resuscitation for moderate burns, cling film dressings and early regional and national coordination of transfers allow limited staff to treat many patients. Clear documentation, including the time of injury written on each patient, prevents dangerous errors.`
        }
      ]
    },
    {
      title: 'Burn Care in Resource-Limited Settings',
      content: `The principles described in this lecture were developed largely in well-resourced centres, but most of the world's burns are treated where intensive care, bronchoscopy, co-oximetry, albumin and theatre time are scarce. Good outcomes in these settings depend on doing the basic things well, consistently and early. The International Society for Burn Injuries (ISBI) practice guidelines were written specifically to cover care in both resource-abundant and resource-limited environments.`,
      subsections: [
        {
          title: 'Practical Adaptations',
          content: `- **Fluids:** Ringer's lactate is preferred, but 0.9% saline is acceptable when it is the only fluid available. Start from the lower end of the formula range, give it through a gravity set with an hourly target volume marked on the bag, and adjust it to urine output measured hourly in a graduated container.
- **Oral resuscitation:** in moderate burns, in patients able to drink, oral rehydration solution taken in measured hourly volumes, with salt-containing drinks, can supplement or partly replace intravenous fluids, and the ISBI guidelines regard it as an option where intravenous resuscitation is not feasible. Vomiting, ileus, inhalation injury, reduced consciousness and very large burns are contraindications.
- **Monitoring:** without arterial lines, laboratory support or co-oximetry, careful clinical observation becomes everything: hourly urine output, pulse, blood pressure, capillary refill, mental state and temperature, recorded on a simple chart by a nurse who knows what to report.
- **Burn size:** use the patient's palm and a printed Lund and Browder chart; avoid the adult rule of nines in children.
- **Airway:** decide early about intubation if the patient must be transferred or intensive care is unavailable, and in hopeless cases discuss palliative care honestly with the family.
- **Wound care:** clean water, mild soap or dilute chlorhexidine, silver sulfadiazine or honey dressings, and an exposure method for the face and perineum, combined with good nursing hygiene. Locally sourced boiled gauze is acceptable where commercial dressings are unaffordable.
- **Nutrition:** high-protein, high-energy local foods given orally or by nasogastric tube, with family involvement.
- **Surgery:** early excision of small and moderate deep burns, staged for larger ones, with blood conservation measures, and split skin grafting with meshing to extend cover.`
        },
        {
          title: 'Systems, Cost and Advocacy',
          content: `Burn mortality in low-income settings is driven as much by systems as by clinical knowledge. Delays in reaching hospital, families having to buy fluids and dressings before treatment can begin, a lack of dedicated burns beds and nursing staff, interrupted supplies and the absence of rehabilitation services all cost lives and limbs. Hospitals can reduce these delays with burns emergency packs that allow treatment to start before payment, clear protocols displayed in the emergency department, training of nurses in fluid monitoring, and links with burns units for advice. Residents should record outcomes accurately, contribute to audit and research, and support community education on prevention and first aid. The goal is not to replicate a high-income burns centre but to make sure that every burned patient receives safe airway management, correctly calculated and monitored fluids, clean wound care, early surgery where possible and rehabilitation.`
        }
      ]
    }
  ],
  keyPoints: [
    `The burn patient is a trauma patient: perform the ATLS primary survey first and look for associated injuries, especially after explosions, falls and electrical injury.`,
    `Stop the burning process and cool the burn with cool running water for 20 minutes, useful up to 3 hours after injury, while keeping the patient warm; never use ice.`,
    `The airway can deteriorate over 12–24 hours; intubate early with an uncut tube when there is stridor, deep facial or oral burns, reduced consciousness or a long transfer ahead.`,
    `Pulse oximetry is falsely normal in carbon monoxide poisoning; give 100% oxygen and measure carboxyhaemoglobin by co-oximetry; suspect cyanide when lactic acidosis persists.`,
    `Only partial and full thickness burns count towards TBSA; erythema is excluded, and the Lund and Browder chart should be used in children.`,
    `Burn depth evolves over 48–72 hours as the zone of stasis recovers or dies, so depth assessed on arrival is provisional and must be reassessed.`,
    `The Parkland formula gives 4 mL/kg/%TBSA of Ringer's lactate in 24 hours, half in the first 8 hours from the time of injury; the modified Brooke and ATLS approaches start at 2 mL/kg/%TBSA.`,
    `Start at the ATLS rate (2 mL/kg/%TBSA adults, 3 mL children under 14, 4 mL high-voltage electrical; Parkland 4 mL for all burns is historical) and titrate hourly to a urine output of 0.5–1 mL/kg/h in adults, 1–1.5 mL/kg/h in children and 1–1.5 mL/kg/h in pigmenturia.`,
    `Fluid creep from over-resuscitation causes airway, pulmonary, limb and abdominal compartment complications; reduce the rate as actively as you increase it.`,
    `Children need maintenance fluid with glucose in addition to resuscitation fluid, close glucose and temperature monitoring, and consideration of non-accidental injury.`,
    `Circumferential deep burns of limbs, chest or neck may need escharotomy in the first 48 hours; do not wait for pulses to disappear.`,
    `Age, burn size and inhalation injury determine mortality, summarised by the Baux and revised Baux scores, but outcomes in resource-limited settings differ from published thresholds.`
  ],
  examTips: [
    `In fluid calculations always state the time of injury, subtract prehospital fluid, give the hourly rates for both periods and say that you will titrate to urine output; examiners penalise "4 × weight × TBSA" without these steps.`,
    `When asked to classify burn depth, use the descriptive terms (superficial, superficial partial, deep partial, full thickness) and support each with appearance, capillary refill, sensation and expected healing time.`,
    `Know the Lund and Browder age variations for head, thigh and lower leg, and the infant rule of nines (head 18%, each leg 14%); questions on paediatric TBSA are common.`,
    `In vignettes of a fire in an enclosed space with confusion and normal oxygen saturation, the answer is carbon monoxide poisoning and 100% oxygen, not reassurance.`,
    `Remember the numbers that guide decisions: resuscitation thresholds (over 15% adults, over 10% children, ATLS 20%), urine output targets, and that suxamethonium is unsafe after the first 24–48 hours.`,
    `Describe Jackson's zones with the clinical implication of the zone of stasis; a description without its significance earns half marks.`,
    `For escharotomy, give the indications, the anatomical lines and the structures at risk (ulnar nerve at the elbow, common peroneal nerve at the fibular neck).`
  ],
  clinicalPearls: [
    `A burn patient who is hypotensive within the first hour is bleeding or has another cause of shock until proved otherwise; burn shock takes hours to develop.`,
    `Write the time of injury in large letters on the fluid chart and the patient's dressing; every subsequent calculation depends on it.`,
    `Hoarseness is an early warning; stridor is a late one. Secure the airway before the voice goes, not after.`,
    `High urine output from glucose-containing fluids or hyperglycaemia is osmotic diuresis, not adequate resuscitation; check the blood glucose before reducing fluids.`,
    `A persistent high lactate with good urine output in a smoke victim suggests cyanide poisoning, hidden muscle necrosis or an unrecognised injury.`,
    `Use the patient's palm to measure the burn; in a child your own hand will make the burn look half its size.`,
    `Dark, cola-coloured urine after electrical injury means myoglobin: raise the urine output target and look hard for compartment syndrome.`,
    `In dark skin, judge depth by capillary refill, texture, blistering and sensation, not by colour alone.`
  ],
  commonMistakes: [
    `Calculating fluid from the time of arrival rather than the time of injury, and forgetting to subtract fluid given before arrival.`,
    `Including erythema in the TBSA estimate, leading to overestimation and over-resuscitation.`,
    `Using the adult rule of nines for a young child, underestimating head burns and overestimating leg burns.`,
    `Trusting a normal pulse oximetry reading in a patient exposed to smoke.`,
    `Giving fluid boluses in response to every low hourly urine output and failing to reduce the infusion rate when output is high, producing fluid creep.`,
    `Giving intramuscular opioids to a shocked burn patient, with poor initial effect and delayed overdose as perfusion recovers.`,
    `Applying silver sulfadiazine before transfer, so that the receiving unit cannot assess the wound.`,
    `Forgetting maintenance fluid and glucose monitoring in children receiving resuscitation fluid.`,
    `Waiting for absent pulses before performing escharotomy on a circumferential deep limb burn.`,
    `Giving routine prophylactic systemic antibiotics, which select resistant organisms without reducing infection.`
  ],
  references: [
    `Herndon DN, editor. Total Burn Care. 5th ed. Edinburgh: Elsevier; 2018.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018. Chapter 9: Thermal Injuries.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on burns.`,
    `ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953–1021.`,
    `Pham TN, Cancio LC, Gibran NS. American Burn Association practice guidelines burn shock resuscitation. J Burn Care Res. 2008;29(1):257–266.`,
    `Jackson DM. The diagnosis of the depth of burning. Br J Surg. 1953;40(164):588–596.`,
    `Lund CC, Browder NC. The estimation of areas of burns. Surg Gynecol Obstet. 1944;79:352–358.`,
    `Pruitt BA Jr. Protection from excessive resuscitation: pushing the pendulum back. J Trauma. 2000;49(3):567–568.`,
    `Saffle JR. The phenomenon of fluid creep in acute burn resuscitation. J Burn Care Res. 2007;28(3):382–395.`,
    `Osler T, Glance LG, Hosmer DW. Simplified estimates of the probability of death after burn injuries: extending and updating the Baux score. J Trauma. 2010;68(3):690–697.`,
    `Hettiaratchy S, Papini R. Initial management of a major burn: II, assessment and resuscitation. BMJ. 2004;329(7457):101–103.`,
    `World Health Organization. Burns: fact sheet. Geneva: WHO; 2023.`
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 30-year-old, 60 kg woman sustains 30% TBSA partial and full thickness flame burns at 06:00 when a kerosene stove explodes. She arrives at 08:00 having received no fluid. Using the ATLS 10th edition rate, what infusion rate of Ringer's lactate should she receive until 14:00?`,
      options: [
        `225 mL per hour`,
        `150 mL per hour`,
        `300 mL per hour`,
        `113 mL per hour`,
        `600 mL per hour`
      ],
      correctAnswer: 2,
      explanation: `ATLS gives 2 × 60 × 30 = 3,600 mL in 24 hours for an adult thermal burn. Half, 1,800 mL, is due in the first 8 hours from the time of injury, that is by 14:00. She arrived 2 hours late with nothing given, so 1,800 mL must go in over the remaining 6 hours: 300 mL per hour. 225 mL per hour wrongly spreads it over 8 hours from arrival. 113 mL per hour is the second-period rate, and 150 mL per hour divides the whole 24-hour volume over 24 hours. 600 mL per hour is the historical Parkland 4 mL figure, now replaced for adult thermal burns.`
    },
    {
      id: 'q2',
      question: `A 2-year-old child pulls a pot of hot pap onto herself. On examination there are blistered burns over the whole anterior trunk and the front of both thighs. The surgical resident uses the adult rule of nines and calculates 36% TBSA. Which statement about her burn size estimate is most accurate?`,
      options: [
        `The estimate is too high because the front of a toddler's thighs and trunk covers far less surface than the adult rule assigns`,
        `The estimate is correct because the anterior trunk is 18% at all ages`,
        `The estimate is too low because a child's trunk is proportionately larger than an adult's`,
        `The estimate is too high because blistered burns should not be counted in TBSA`,
        `The estimate cannot be made without laser Doppler imaging`
      ],
      correctAnswer: 0,
      explanation: `Under the adult rule of nines the front of each lower limb counts 9%, but that covers the whole limb including the lower leg and foot. On the Lund and Browder chart the front of one thigh at about age 2 is only 3.25–4%, and the anterior trunk is 13%, so her true burn is nearer 20% than 36%. Blistered burns are partial thickness and are counted; only erythema is excluded. The child's trunk is not proportionately larger, and laser Doppler assesses depth, not area.`
    },
    {
      id: 'q3',
      question: `A 45-year-old man is rescued from a burning room after 15 minutes. He has 10% TBSA burns of the arms, is confused, and has soot around his nostrils. Pulse oximetry on air shows 98% saturation. Which is the most appropriate immediate step?`,
      options: [
        `Reassure the team that he is well oxygenated and continue observation on air`,
        `Arrange an urgent chest radiograph to look for inhalation injury before giving oxygen`,
        `Give 2 L/min oxygen through nasal cannulae to avoid oxygen toxicity`,
        `Start intravenous sodium nitrite for presumed cyanide poisoning`,
        `Give 100% oxygen through a non-rebreathing mask and send blood for carboxyhaemoglobin by co-oximetry`
      ],
      correctAnswer: 4,
      explanation: `Confusion after enclosed-space smoke exposure suggests carbon monoxide poisoning, and standard pulse oximetry reads carboxyhaemoglobin as oxyhaemoglobin, giving a falsely normal saturation. High-flow 100% oxygen shortens carboxyhaemoglobin half-life from about 4–5 hours to roughly an hour and co-oximetry confirms the diagnosis. The chest radiograph is usually normal early and must not delay oxygen. Low-flow oxygen is inadequate. Sodium nitrite worsens oxygen delivery by producing methaemoglobin; hydroxocobalamin is preferred if cyanide is suspected.`
    },
    {
      id: 'q4',
      question: `A 35-year-old man with 45% TBSA flame burns sustained in an enclosed space is speaking with a hoarse voice 2 hours after injury. He has deep burns of the face and lips and carbonaceous sputum. Oxygen saturation is 96% on high-flow oxygen. He needs transfer by road to a burns unit 4 hours away. What is the best airway management?`,
      options: [
        `Observe en route and intubate if stridor develops`,
        `Intubate before transfer with an uncut endotracheal tube`,
        `Give nebulised adrenaline and transfer without intubation`,
        `Perform an elective tracheostomy before transfer`,
        `Insert a nasopharyngeal airway and transfer with oxygen`
      ],
      correctAnswer: 1,
      explanation: `Hoarseness, deep facial and oral burns, carbonaceous sputum and a large burn needing heavy resuscitation predict progressive airway oedema over the next 12–24 hours. Intubation in a moving vehicle after hours of fluid is dangerous, so the airway is secured before transfer, using an uncut tube because facial swelling will pull a cut tube back. Waiting for stridor is waiting for a late sign. Nebulised adrenaline is temporary. Tracheostomy through burned skin is not the first-line airway, and a nasopharyngeal airway does not protect against laryngeal oedema.`
    },
    {
      id: 'q5',
      question: `A 25-year-old man with 50% TBSA burns is being resuscitated with Ringer's lactate. On day two he requires reintubation for a procedure. The anaesthetist plans a rapid sequence induction. Which neuromuscular blocker is the main concern and why?`,
      options: [
        `Rocuronium, because it causes histamine release in burned skin`,
        `Atracurium, because burns slow Hofmann degradation`,
        `Vecuronium, because burns increase sensitivity to non-depolarising agents`,
        `Suxamethonium, because upregulated extrajunctional acetylcholine receptors after 24–48 hours can cause dangerous hyperkalaemia`,
        `Suxamethonium, because burns reduce plasma cholinesterase so paralysis lasts many hours`
      ],
      correctAnswer: 3,
      explanation: `After about 24–48 hours, burn injury causes proliferation of extrajunctional acetylcholine receptors, and suxamethonium can then provoke a massive potassium efflux with cardiac arrest; it is avoided until the wounds have healed. In fact burned patients become resistant, not sensitive, to non-depolarising agents, so larger doses of rocuronium are needed. Atracurium's Hofmann degradation is not significantly affected. Plasma cholinesterase changes are not the main concern; hyperkalaemia is the life-threatening risk.`
    },
    {
      id: 'q6',
      question: `A 40-year-old man sustains 35% TBSA burns. Twenty minutes after injury, in the emergency department, his blood pressure is 70/40 mmHg and pulse 140 per minute. He fell 4 metres while escaping the fire. What is the most likely cause of his hypotension?`,
      options: [
        `Haemorrhage from an associated injury`,
        `Burn shock from capillary leak`,
        `Carbon monoxide-induced myocardial depression`,
        `Inadequate prehospital cooling`,
        `Vasovagal reaction to pain`
      ],
      correctAnswer: 0,
      explanation: `Burn shock from capillary leak takes hours to develop, so marked hypotension within the first hour of a burn should be attributed to another cause until proved otherwise. A fall from 4 metres makes haemorrhage into the chest, abdomen, pelvis or long bones the most likely explanation, and a full trauma survey with focused ultrasound is needed. Carbon monoxide can depress the myocardium but would not usually cause this picture so early without other features. Cooling and pain do not explain profound shock.`
    },
    {
      id: 'q7',
      question: `A 70 kg man with 40% TBSA burns is receiving Ringer's lactate at 350 mL/h as calculated by the ATLS formula (2 × 70 × 40 = 5,600 mL, half over the first 8 hours). Over the last 2 hours his urine output has been 120 mL/h and 130 mL/h, and his blood glucose is 7 mmol/L. What is the most appropriate action?`,
      options: [
        `Continue the infusion unchanged because the formula rate must be completed`,
        `Give furosemide to protect the kidneys`,
        `Switch to 5% dextrose to reduce the sodium load`,
        `Reduce the infusion rate by about 20–30% and continue hourly monitoring`,
        `Stop all intravenous fluids and start oral rehydration`
      ],
      correctAnswer: 3,
      explanation: `The target urine output is 0.5 mL/kg/h, about 35 mL/h. An output consistently around three times that, with normal glucose excluding osmotic diuresis, indicates more fluid than needed, and continuing at the formula rate contributes to fluid creep with oedema and compartment syndromes. The rate is reduced stepwise and monitoring continues. Formulas are starting points, not orders. Furosemide is not used to manipulate output during resuscitation. Dextrose is inappropriate for resuscitation, and abruptly stopping fluids risks under-resuscitation.`
    },
    {
      id: 'q8',
      question: `A burn on the forearm of a 30-year-old woman appears blotchy red and white, is dry with no blisters, has sluggish capillary refill and reduced pin-prick sensation 6 hours after a hot oil scald. What is the most likely depth and expected course?`,
      options: [
        `Superficial epidermal burn healing within a week without scarring`,
        `Superficial partial thickness burn healing within 14 days`,
        `Deep partial thickness burn unlikely to heal within 3 weeks and likely to need excision and grafting`,
        `Full thickness burn that will heal by contraction alone without surgery`,
        `Subdermal burn requiring amputation`
      ],
      correctAnswer: 2,
      explanation: `Blotchy red and white appearance, absence of blisters, sluggish capillary refill and reduced sensation are typical of deep partial thickness (deep dermal) injury, which is common with viscous hot oil. Such burns take over 3 weeks to heal and scar badly, so excision and grafting is usually preferred. Superficial partial thickness burns are moist, blistered, very painful and blanch briskly. Full thickness burns are insensate, leathery and do not blanch, and only very small ones heal by contraction. There is no evidence of deeper structures being involved.`
    },
    {
      id: 'q9',
      question: `A child's scald is assessed on admission as superficial partial thickness. On the third day the wound looks deeper, with patches of white, non-blanching dermis. Which process best explains this change?`,
      options: [
        `Incorrect initial measurement of TBSA`,
        `Allergic reaction to silver sulfadiazine`,
        `Normal re-epithelialisation from hair follicles`,
        `Development of hypertrophic scarring`,
        `Progression of the zone of stasis to necrosis (burn wound conversion)`
      ],
      correctAnswer: 4,
      explanation: `Jackson's zone of stasis has reduced perfusion and may recover or progress to necrosis over 48–72 hours, especially with under-resuscitation, infection, desiccation or pressure. This conversion makes a burn deeper than first assessed, which is why depth is reassessed at 48–72 hours. TBSA errors concern area, not depth. Re-epithelialisation produces pink new epithelium, not white non-blanching dermis. Hypertrophic scarring develops weeks to months later. Silver sulfadiazine can form a pseudo-eschar but does not cause true deepening.`
    },
    {
      id: 'q10',
      question: `A 20 kg, 5-year-old boy has 20% TBSA scalds. Which fluid plan is most appropriate for the first 24 hours?`,
      options: [
        `ATLS child-rate resuscitation fluid (3 mL/kg/%TBSA) alone, as Ringer's lactate, titrated to 0.5 mL/kg/h urine output`,
        `ATLS child-rate resuscitation fluid (3 mL/kg/%TBSA) as Ringer's lactate plus maintenance fluid containing glucose, titrated to 1–1.5 mL/kg/h urine output`,
        `Maintenance fluid alone as 5% dextrose, because his burn is under 25%`,
        `Oral fluids only, because children tolerate burns better than adults`,
        `Colloid alone by the Muir and Barclay formula from the first hour`
      ],
      correctAnswer: 1,
      explanation: `A child with a burn over 10% needs formal resuscitation. Children have limited glycogen stores and need maintenance fluid with glucose in addition to resuscitation fluid, here about 1,500 mL/day by Holliday and Segar for 20 kg. The resuscitation volume is 3 × 20 × 20 = 1,200 mL in 24 hours, half in the first 8 hours from injury. The urine output target in children is 1–1.5 mL/kg/h, not the adult 0.5 mL/kg/h. Dextrose alone is hypotonic and would not resuscitate. A 20% burn is too large for oral fluids alone, and colloid in the first hours leaks into the tissues.`
    },
    {
      id: 'q11',
      question: `A 28-year-old electrician touched an 11,000 V line. He has small entry and exit wounds on the right hand and left foot, totalling 3% TBSA. His urine is dark brown. Which management is most appropriate?`,
      options: [
        `Fluids by the adult thermal formula (2 mL/kg/%TBSA) for 3% TBSA and discharge if the ECG is normal`,
        `Generous isotonic fluids to achieve a urine output of about 1–1.5 mL/kg/h until the urine clears, cardiac monitoring and assessment for compartment syndrome`,
        `Fluid restriction to protect against pulmonary oedema`,
        `Oral fluids and dressing of the small wounds as an outpatient`,
        `Immediate amputation of the right hand`
      ],
      correctAnswer: 1,
      explanation: `High-voltage injury causes deep muscle damage far exceeding the surface wounds, so TBSA-based formulas underestimate requirements. Dark urine indicates myoglobinuria, and a higher urine output target of about 1–1.5 mL/kg/h (roughly 75–100 mL/h) is maintained until it clears, to protect the kidneys. High-voltage injury warrants cardiac monitoring and repeated assessment for compartment syndrome, with fasciotomy if needed. Discharge or outpatient care is unsafe, fluid restriction risks renal failure, and amputation is decided only after assessment and debridement.`
    },
    {
      id: 'q12',
      question: `A worker is splashed with a concentrated alkaline cleaning solution over the forearm and one eye. Which is the most appropriate first management?`,
      options: [
        `Neutralise the skin with dilute vinegar and the eye with weak acid drops`,
        `Apply silver sulfadiazine and pad the eye`,
        `Wait for the chemical identity to be confirmed by the manufacturer before treatment`,
        `Irrigate the skin for 5 minutes only, as longer irrigation causes maceration`,
        `Remove contaminated clothing and irrigate copiously with water, continuing for the eye until conjunctival pH normalises`
      ],
      correctAnswer: 4,
      explanation: `Alkalis cause liquefactive necrosis and penetrate deeply, so immediate, prolonged irrigation with large volumes of water is the key treatment, considerably longer than for acids, and in the eye until the conjunctival pH has returned to normal with early ophthalmology input. Neutralisation is avoided because the reaction generates heat and delays irrigation. Creams and padding trap the chemical. Treatment must not await identification, and 5 minutes of irrigation is far too short.`
    },
    {
      id: 'q13',
      question: `A 50-year-old man has 60% TBSA burns including a circumferential full thickness burn of the chest and abdomen. Six hours after intubation his peak airway pressures are rising, and his carbon dioxide level is climbing despite increased ventilator settings. Chest radiograph shows no pneumothorax. What is the next step?`,
      options: [
        `Chest escharotomy along the anterior axillary lines joined across the costal margins`,
        `Increase sedation and continue to observe`,
        `Insert bilateral chest drains`,
        `Give intravenous furosemide for pulmonary oedema`,
        `Bronchoscopy and lavage as the definitive treatment`
      ],
      correctAnswer: 0,
      explanation: `A circumferential full thickness trunk burn forms an inelastic shell, and as oedema develops it restricts chest wall excursion, raising airway pressures and carbon dioxide. Chest escharotomy along the anterior axillary lines joined by a transverse costal margin incision creates a mobile shield and usually improves ventilation immediately. Chest drains are not indicated without a pneumothorax. Sedation alone does not relieve mechanical restriction. Diuretics are not appropriate during resuscitation, and bronchoscopy addresses secretions rather than chest wall constriction.`
    },
    {
      id: 'q14',
      question: `A 35-year-old man with a circumferential full thickness burn of the left forearm and hand is 8 hours into resuscitation. His fingers are cold and the Doppler signal in the palmar arch is weakening, although the radial pulse remains palpable. What should be done?`,
      options: [
        `Wait until the radial pulse is lost before intervening`,
        `Apply a firm compression bandage to reduce swelling`,
        `Perform escharotomy along the mid-lateral and mid-medial lines of the forearm and the dorsum of the hand`,
        `Immediately amputate the hand to prevent sepsis`,
        `Lower the limb below heart level to improve arterial inflow`
      ],
      correctAnswer: 2,
      explanation: `Circumferential deep eschar plus rising tissue oedema is compromising distal perfusion, shown by cold digits and a weakening palmar Doppler signal. Escharotomy through the eschar along the mid-medial and mid-lateral lines, extended onto the hand, should be done now; loss of the radial pulse is a late sign and waiting risks irreversible ischaemia. Compression worsens the constriction. Limbs are elevated, not lowered, to reduce oedema. Amputation is not indicated in a limb that can be salvaged by release.`
    },
    {
      id: 'q15',
      question: `A 45-year-old woman with 55% TBSA burns has received about 300 mL/kg of crystalloid in 20 hours. Her abdomen is tense, urine output has fallen to 10 mL/h despite rising infusion rates, and peak airway pressures have increased. Bladder pressure is 28 mmHg. What is the most likely diagnosis?`,
      options: [
        `Acute tubular necrosis from under-resuscitation`,
        `Perforated Curling's ulcer`,
        `Tension pneumothorax`,
        `Abdominal compartment syndrome from over-resuscitation`,
        `Acute pancreatitis`
      ],
      correctAnswer: 3,
      explanation: `Sustained intra-abdominal pressure over 20 mmHg with new organ dysfunction defines abdominal compartment syndrome. Crystalloid well above 250 mL/kg in the first 24 hours (the Ivy index) predisposes to it, and falling urine output despite increasing fluid, rising airway pressures and a tense abdomen are typical. Increasing fluid further worsens it. Acute tubular necrosis would not explain the tense abdomen and high bladder pressure. A perforated ulcer gives peritonitis and free gas, and tension pneumothorax causes unilateral signs with hypotension.`
    },
    {
      id: 'q16',
      question: `A 22-year-old woman, 30 weeks pregnant, sustains 25% TBSA flame burns in a house fire. She is alert. Which aspect of her initial management is most appropriate?`,
      options: [
        `Restrict fluids to half the ATLS formula volume to avoid fetal pulmonary oedema`,
        `Delay oxygen until fetal monitoring is established`,
        `Nurse her flat and supine to optimise venous access`,
        `Resuscitate the mother fully with left lateral tilt, give 100% oxygen and involve obstetrics early with fetal monitoring`,
        `Perform immediate caesarean section before any resuscitation`
      ],
      correctAnswer: 3,
      explanation: `Fetal survival depends on maternal resuscitation, so she receives full formula-guided fluids titrated to response; restriction would harm both. After about 20 weeks the supine position causes aortocaval compression, so left lateral tilt is used. Carbon monoxide crosses the placenta and is cleared slowly from fetal haemoglobin, so 100% oxygen is given promptly and continued. Obstetric involvement and fetal monitoring are early once viable. Immediate caesarean section before resuscitation is not appropriate; delivery decisions are made jointly.`
    },
    {
      id: 'q17',
      question: `A 3-year-old boy presents with scalds of both feet and lower legs in a sharply demarcated stocking distribution with clear tidemarks, sparing the soles and the backs of the knees. His mother says he spilled tea on himself. What is the most appropriate interpretation and action?`,
      options: [
        `A typical accidental spill injury; treat and discharge`,
        `A contact burn from a hot surface; treat as outpatient`,
        `Features suggesting immersion and possible non-accidental injury; document carefully, admit and follow child protection procedures`,
        `A chemical burn from bath additives; irrigate and discharge`,
        `An allergic dermatitis mimicking a burn; give antihistamine`
      ],
      correctAnswer: 2,
      explanation: `Spill scalds produce irregular splash or flow patterns with varying depth. Symmetrical, sharply demarcated stocking scalds with tidemarks and sparing of flexural creases and soles suggest forced immersion, and the history of spilled tea is inconsistent with the pattern. The resident documents findings accurately, admits the child for treatment and safety, and refers according to child protection procedures, without accusing the carer. Contact burns have the shape of the object, and chemical or allergic explanations do not fit the pattern.`
    },
    {
      id: 'q18',
      question: `A 60 kg man rescued from a burning warehouse full of foam mattresses is drowsy, with 20% TBSA burns. After 2 hours of 100% oxygen and adequate fluids his urine output is 40 mL/h but his lactate remains 11 mmol/L, and his carboxyhaemoglobin is 6%. What is the most likely additional problem and treatment?`,
      options: [
        `Ongoing carbon monoxide poisoning requiring hyperbaric oxygen`,
        `Cyanide poisoning, treated with intravenous hydroxocobalamin`,
        `Under-resuscitation requiring a fluid bolus of 2 litres`,
        `Hyperchloraemic acidosis from saline requiring bicarbonate`,
        `Sepsis requiring broad-spectrum antibiotics`
      ],
      correctAnswer: 1,
      explanation: `Burning polyurethane foam releases hydrogen cyanide, which blocks cytochrome oxidase and causes severe persistent lactic acidosis despite oxygen and adequate perfusion, as shown here by good urine output. Hydroxocobalamin 5 g intravenously in adults is the preferred antidote in smoke inhalation. A carboxyhaemoglobin of 6% after oxygen does not explain the picture. Adequate urine output argues against under-resuscitation. Hyperchloraemic acidosis does not produce a high lactate, and sepsis is unlikely within hours of injury.`
    },
    {
      id: 'q19',
      question: `A 78-year-old woman has 40% TBSA full thickness burns without inhalation injury. Using the original Baux score, what is her score and how should it be used?`,
      options: [
        `118; it helps estimate mortality risk and guide discussion with the family, but does not by itself decide treatment`,
        `118; it indicates that treatment should be withdrawn immediately`,
        `135; inhalation points must always be added in elderly patients`,
        `40; the Baux score uses only TBSA`,
        `78; the Baux score uses only age`
      ],
      correctAnswer: 0,
      explanation: `The Baux score is age plus percentage TBSA, so 78 + 40 = 118. The revised Baux adds 17 only when inhalation injury is present, which it is not here. Scores estimate mortality risk at population level and inform honest discussion of prognosis and goals of care, but they do not by themselves dictate withdrawal of treatment, particularly as thresholds have shifted with improving care and differ between settings. Neither age nor TBSA alone is the Baux score.`
    },
    {
      id: 'q20',
      question: `A 25-year-old man has a 12% TBSA superficial partial thickness scald of the left arm and anterior chest. He is drinking, not vomiting, and well perfused. Which statement about his fluid management is most accurate?`,
      options: [
        `He requires central venous access and formal formula resuscitation`,
        `He requires colloid resuscitation because his burn involves the chest`,
        `He should receive no fluids at all because erythema-only burns are excluded`,
        `He should be given 5% dextrose intravenously at maintenance rate`,
        `He can usually be managed with encouraged oral fluids and monitoring, with intravenous fluid if he cannot drink or shows poor perfusion`
      ],
      correctAnswer: 4,
      explanation: `Most guidelines start formal intravenous resuscitation above 15% TBSA in adults (20% in ATLS). A healthy adult with a 12% burn who is drinking and well perfused can usually take oral fluids with monitoring, escalating to intravenous fluid if he vomits, cannot drink or shows signs of poor perfusion. Central access is unnecessary. Colloid is not first-line resuscitation, and the chest does not change the formula. His burn is partial thickness, not erythema, so it is counted; 5% dextrose is not resuscitation fluid.`
    },
    {
      id: 'q21',
      question: `A 25 kg girl has 30% TBSA scalds and is receiving ATLS child-rate resuscitation (3 mL/kg/%TBSA) as Ringer's lactate plus maintenance fluid. Eight hours after injury she becomes irritable and sweaty, and her capillary glucose is 2.4 mmol/L. What is the most likely explanation?`,
      options: [
        `Cyanide poisoning from the scald`,
        `Under-resuscitation causing cerebral hypoperfusion`,
        `Hyponatraemia from Ringer's lactate`,
        `Early burn wound sepsis`,
        `Hypoglycaemia from limited glycogen stores, needing glucose and review of the maintenance fluid glucose content`
      ],
      correctAnswer: 4,
      explanation: `Young children have limited glycogen reserves and readily become hypoglycaemic during the catabolic stress of a burn, particularly if maintenance fluid lacks adequate glucose or is under-delivered. A capillary glucose of 2.4 mmol/L with irritability and sweating requires immediate glucose and correction of the maintenance prescription, with regular glucose monitoring. Scalds do not release cyanide. Under-resuscitation would show low urine output and poor perfusion. Ringer's lactate is near isotonic, and sepsis is unlikely at 8 hours.`
    },
    {
      id: 'q22',
      question: `A 40-year-old man arrives 20 hours after sustaining 35% TBSA flame burns at a village fuel depot. He received only oral fluids. He is confused, cold peripherally, pulse 130 per minute, and has passed little urine. What is the best initial approach to his fluid resuscitation?`,
      options: [
        `Start intravenous Ringer's lactate promptly to correct the deficit, titrated closely to urine output and perfusion`,
        `Give the full 24-hour formula volume over the next 4 hours`,
        `Start the ATLS formula from the time of arrival as if newly injured`,
        `Give only maintenance fluids because the capillary leak phase is over`,
        `Transfuse whole blood as the first fluid`
      ],
      correctAnswer: 0,
      explanation: `This man is in established burn shock after delayed presentation. Fluid needs are calculated from the time of injury, and he needs prompt intravenous crystalloid to correct the deficit, titrated closely to urine output, mental state and perfusion. Restarting the formula from arrival ignores 20 hours of losses, while dumping the whole 24-hour volume in 4 hours risks pulmonary oedema. The leak is diminishing but he is clearly hypovolaemic, so maintenance alone is inadequate. Blood is not the first resuscitation fluid without haemorrhage.`
    },
    {
      id: 'q23',
      question: `A 33-year-old woman with 20% TBSA burns will be transferred to a regional burns unit in 3 hours. Which wound management is most appropriate before transfer?`,
      options: [
        `Apply a thick layer of silver sulfadiazine to all burned areas`,
        `Apply raw egg white to promote epithelialisation`,
        `Wrap all limbs circumferentially and tightly with cling film`,
        `Clean gently and cover with cling film laid in strips or a clean dry sheet, keeping the patient warm`,
        `Leave the wounds exposed and cool the patient with wet towels during transfer`
      ],
      correctAnswer: 3,
      explanation: `Before transfer, wounds are cleaned and covered with cling film laid in strips (not wrapped circumferentially, which can constrict swelling limbs) or a clean dry sheet, and the patient is kept warm. This reduces pain and allows the receiving unit to assess depth. Silver sulfadiazine forms a pseudo-eschar that obscures assessment, so creams are avoided when transfer is imminent. Raw egg and other traditional applications contaminate the wound. Wet towels during transport cause hypothermia.`
    },
    {
      id: 'q24',
      question: `A 35-year-old man with 40% TBSA burns has received Ringer's lactate at rates well above his ATLS estimate of 2 mL/kg/%TBSA, and at 14 hours his projected 24-hour volume exceeds 6 mL/kg/%TBSA. Which intervention is most commonly used to reduce further crystalloid requirement?`,
      options: [
        `Hydroxyethyl starch infusion`,
        `Addition of 5% human albumin (colloid rescue)`,
        `Furosemide infusion`,
        `Switching to 5% dextrose`,
        `Switching to 3% saline without monitoring`
      ],
      correctAnswer: 1,
      explanation: `When crystalloid requirements run well ahead of the formula, many units add 5% albumin after the first 8–12 hours, when capillary integrity has started to recover, to reduce total crystalloid and the risk of fluid creep; timing and triggers vary between units. Hydroxyethyl starch is avoided because of kidney injury and increased mortality in critically ill patients. Diuretics do not reduce capillary leak. Dextrose is not resuscitation fluid, and hypertonic saline without close sodium monitoring risks dangerous hypernatraemia.`
    },
    {
      id: 'q25',
      question: `A 26-year-old man has 25% TBSA burns. His fluid regimen is running well and he is comfortable after intravenous morphine. The house officer proposes starting intravenous ceftriaxone to prevent burn wound infection. What is the most appropriate response?`,
      options: [
        `Agree, because all burns over 20% need prophylactic antibiotics`,
        `Agree, but use topical antibiotics on the wound and oral antibiotics together`,
        `Decline routine systemic prophylaxis; use good wound care and hygiene, and give antibiotics for proven or strongly suspected infection`,
        `Decline antibiotics but start systemic corticosteroids to reduce inflammation`,
        `Agree, and continue antibiotics until all wounds have healed`
      ],
      correctAnswer: 2,
      explanation: `Routine systemic prophylactic antibiotics in burns have not been shown to reduce wound infection or sepsis and select resistant organisms, so international guidelines including ISBI advise against them. Antibiotics are reserved for established or strongly suspected infection and some perioperative indications, guided by cultures. Topical antimicrobial dressings form part of wound care, but adding routine oral antibiotics is not recommended. Systemic steroids do not help and impair healing and immunity, and prolonged courses promote resistance.`
    }
  ]
};

export default article;
