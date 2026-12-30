import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Burn Assessment and Classification: Mechanism, Depth, Extent, Inhalation Injury and Severity`,

  overview: `A burn is an injury to the skin or other tissue caused by heat, electricity, chemicals, friction, radiation or extreme cold, in which some or all of the cells in the affected tissue are destroyed. Every decision that follows a burn depends on how well it was assessed in the first hour. The volume of intravenous fluid is calculated from the percentage of the body surface that is burned. The need for intubation is decided by the signs of inhalation injury. The need for escharotomy depends on whether a burn is full thickness and circumferential. The choice between dressing a wound and planning early excision and grafting depends on its depth. The decision to refer, the prognosis given to the family and the expected length of stay all rest on the same small set of observations. An error at the front door is multiplied by every hour that follows: a 25% burn recorded as 40% leads to fluid overload, pulmonary oedema and abdominal compartment syndrome, while a 40% burn recorded as 25% leads to under-resuscitation, acute kidney injury and burn wound conversion.

In Nigeria the house officer is very often the first doctor to see a burned patient. Burns arrive at the children's emergency room after a pot of hot water or soup has been pulled off a low stove, at the adult emergency department after a kerosene lamp, a domestic gas cylinder or a generator refuelling accident, and occasionally in large numbers after a petrol tanker crash or a pipeline fire. Many patients come late, after a period at home or with a traditional healer, with the wound covered in palm oil, toothpaste, raw egg, herbal pastes or worse. Some have been transported in the back of a car for hours without fluids. Pulse oximetry may be the only monitoring available, arterial blood gas analysis may not be possible at night, and a specialist burns unit may be a referral away. In that setting the clinical skills of assessment, a careful history, the rule of nines, the Lund and Browder chart, the patient's hand and a systematic look at the face, mouth and voice, are what protect the patient.

This lecture is written for house officers in their first postgraduate year. It begins with the definition and epidemiology of burns, then reviews the anatomy and physiology of skin and the pathophysiology of the local and systemic burn response, because depth assessment and fluid needs make sense only when the biology is understood. It then covers classification by mechanism, the structured primary and secondary survey of a burned patient, the classification of burn depth and the methods for estimating total body surface area (TBSA), with the common errors in each. Inhalation injury, carbon monoxide and cyanide poisoning are covered in their own section. The lecture then describes how the assessment is turned into a severity grade, a referral decision and an initial management plan, including fluid calculation and escharotomy, before covering investigations, special groups (children, older adults and pregnant women), prognostic scores and practice in resource-limited settings. The aim is that, at the end, you can stand at the bedside of any burned patient, assess them completely in a few minutes, document your findings on a chart, and explain your reasoning to a senior on the telephone.`,

  learningObjectives: [
    `Describe the anatomy of the skin and the local (Jackson's zones) and systemic pathophysiology of a burn, and relate them to depth assessment and fluid needs`,
    `Classify burns by mechanism (thermal, electrical, chemical, radiation, friction and cold) and explain how each mechanism changes assessment and early management`,
    `Assess burn depth using appearance, blistering, capillary refill and sensation, and predict healing time and the need for surgery for each depth category`,
    `Estimate total body surface area burned using the rule of nines, the Lund and Browder chart and the patient's hand, choosing the correct method for adults and children and avoiding the common errors`,
    `Recognise inhalation injury, carbon monoxide and cyanide poisoning, and identify the patient who needs early airway protection`,
    `Grade burn severity, apply referral criteria for specialist burn care, and calculate the initial fluid resuscitation volume and urine output target`,
    `Identify circumferential full thickness burns that need escharotomy and recognise the patterns that suggest non-accidental injury in children`,
    `Use prognostic scores (revised Baux and ABSI) appropriately and adapt burn assessment to a resource-limited setting`
  ],

  sections: [
    {
      title: `Definitions, Purpose and Epidemiology of Burns`,
      content: `Burn assessment is the structured process of establishing what caused the burn, when it happened, how deep it is, how much of the body it covers, which special areas are involved, whether the airway or lungs are injured, whether there are associated injuries, and what pre-existing conditions the patient brings. Each of these elements answers a specific management question, and none of them can be skipped.

The terms used in burn care need to be precise because they drive treatment:

- **Total body surface area (TBSA):** the percentage of the whole skin surface that is burned. Only partial thickness and full thickness burns are counted. Simple erythema (epidermal burn) is never included.
- **Burn depth:** the deepest layer of tissue damaged, described as epidermal (superficial), superficial partial thickness, deep partial thickness, full thickness, or full thickness with involvement of deeper structures.
- **Eschar:** the coagulated, dead dermis of a deep burn. It is inelastic, and when it encircles a limb, the neck or the chest it acts like a tourniquet as oedema develops beneath it.
- **Inhalation injury:** damage to the airway or lung parenchyma from heat, smoke particles and toxic chemicals, with or without systemic poisoning by carbon monoxide or cyanide.
- **Major burn:** a burn large or complex enough to need specialist burn unit care. Different guidelines use different thresholds, but in general adults with more than 20% TBSA and children with more than 10% TBSA partial or full thickness burns fall into this group.
- **Burn shock:** the combination of hypovolaemia from capillary leak and fluid shift, and cardiac depression, that develops over the first 24–48 hours after a significant burn.

The purposes of assessment can be summarised as five questions. Does this patient need airway protection now? How much fluid does this patient need in the first 24 hours? Does any burn need escharotomy? Where should this patient be treated, here, in a ward, or in a specialist centre? And what is the likely outcome, so that the family can be counselled honestly? A good first assessment answers all five and records the answers on a burn chart that the next team can read.`,
      subsections: [
        {
          title: `Burn Assessment Is Repeated, Not Done Once`,
          content: `Burns evolve. A wound that looks superficial partial thickness at the second hour may look deep partial thickness on the third day, because the zone of stasis around the dead tissue can either recover or die depending on perfusion, oedema, infection and the quality of resuscitation. Oedema of the airway also evolves, peaking at about 24–36 hours. Circumferential burns become tight only as oedema accumulates over the first 6–12 hours. Assessment is therefore repeated: depth at 48–72 hours and again around the tenth day, airway and breathing hourly in the first day for anyone at risk, and limb perfusion hourly for any circumferential burn. The first assessment is a starting point, and it should be documented with the time it was made so that changes can be recognised.`
        },
        {
          title: `Epidemiology: Global, Nigerian and West African`,
      content: `The World Health Organization estimates that burns cause around 180,000 deaths every year, and that the large majority of these occur in low- and middle-income countries, with the African and South-East Asia regions carrying a disproportionate share. Non-fatal burns are a leading cause of morbidity, with prolonged hospital stays, disfigurement and disability, and the resulting stigma and lost income. In high-income countries burn incidence and mortality have fallen steadily over decades through building regulations, smoke detectors, hot water temperature limits and organised burn care; that fall has not been matched in most of sub-Saharan Africa.

Nigerian and West African hospital series describe a consistent pattern, even though precise national incidence figures are not available:

- **Children under five:** the largest group in most paediatric series. Scalds from hot water, tea, soup, pap and cooking oil predominate, usually in the home, often when a child pulls a pot from a low stove or falls into a basin of hot bathing water.
- **Young adults:** flame burns predominate, from kerosene stoves and lamps (adulterated kerosene has caused explosions), petrol stored in the home, refuelling of generators while running, domestic gas cylinder leaks and explosions, and road traffic crashes involving fuel.
- **Mass casualty fires:** petrol tanker crashes and pipeline fires, sometimes when people gather to scoop spilled fuel, have produced large numbers of burned patients at once and have overwhelmed local hospitals.
- **Electrical burns:** from contact with high-voltage lines, illegal connections, and work on poles without isolation.
- **Chemical burns:** from industrial and laboratory accidents and, importantly, from assault with acid, which produces disfiguring facial burns.
- **Epilepsy:** patients with poorly controlled epilepsy fall into cooking fires, producing deep burns of the face, hands and feet.
- **Self-immolation and assault:** a smaller but important group, often with large deep burns and high mortality.

Several features of local practice affect assessment. Late presentation is common, so the fluid calculation must be made from the time of the burn, not the time of arrival, and the patient may already be shocked. First aid is often wrong: cold water cooling is frequently missed, while substances such as palm oil, toothpaste, egg, cow dung or herbal mixtures are commonly applied. These obscure depth assessment, increase infection risk and must be gently washed off before the wound is assessed. Many families pay out of pocket, which influences decisions about referral and surgery and makes accurate early prognosis even more important.`
        },
        {
          title: `Prevention Is Part of the Assessment`,
          content: `The history taken for assessment also identifies the preventable cause. A child scalded from a low cooking stove, a man burned refuelling a running generator, a woman burned by an exploding kerosene stove and an epileptic who fell into a fire all represent problems with known solutions: raised cooking surfaces, never refuelling a running engine, buying fuel from regulated sources, and seizure control. Recording the mechanism clearly allows the team to counsel the family before discharge and contributes to the local data that is needed to argue for prevention programmes.`
        }
      ]
    },
    {
      title: `Applied Anatomy and Physiology of the Skin`,
      content: `The skin is the largest organ of the body, about 1.5–2 square metres in an adult. It is the barrier against water loss and infection, it regulates temperature, it carries the sensory receptors for touch, pain and temperature, and it is a major part of personal appearance and identity. Burn depth is described in terms of its layers, so the anatomy must be clear.

| Layer | Structure | Relevance to burns |
|---|---|---|
| Epidermis | Stratified squamous epithelium, 0.05–1 mm thick; basal layer contains the dividing keratinocytes | Injury confined here heals in about a week from basal cells, without scarring |
| Papillary dermis | Thin superficial dermis, rich capillary loops, fine nerve endings | Damage here gives blisters with a pink, moist, blanching, very painful base |
| Reticular dermis | Thick deep dermis, dense collagen, larger vessels, deeper parts of hair follicles and sweat glands | Damage here gives a pale or mottled base, slow capillary refill and reduced sensation; healing is slow and scarring is likely |
| Subcutaneous fat | Fat, larger vessels and nerves | Full thickness burns reach here; no epithelial elements remain for healing |
| Deeper tissues | Fascia, muscle, tendon, bone | Involved in very deep flame, contact and high-voltage electrical burns |

The key to healing lies in the **skin appendages**: hair follicles, sweat glands and sebaceous glands. They are lined by epithelium and extend down into the dermis, the deepest reaching the subcutaneous fat. When a burn destroys the epidermis but leaves the deeper parts of these appendages alive, epithelial cells migrate up from them and from the wound edges to resurface the wound. The deeper the burn, the fewer the surviving appendages, and the longer resurfacing takes. When healing takes longer than about three weeks, the risk of hypertrophic scarring rises steeply. This single biological fact is the basis for the clinical rule that a burn that is not going to heal within about three weeks should be considered for excision and grafting.

Skin thickness varies with site, age and sex. It is thin on the eyelids, the inner arms, the dorsum of the hand and the genitalia, and thick on the back, the palms and the soles. It is thin in infants and in older adults. The same heat for the same duration produces a deeper burn in thin skin, so a scald that is superficial on the back of an adult may be full thickness on the inner arm of an infant or the shin of an 80-year-old.`,
      subsections: [
        {
          title: `Functions Lost When Skin Is Burned`,
          content: `The consequences of a major burn follow directly from the functions of normal skin:

- **Barrier to water loss:** evaporative water loss from burned skin is many times normal, adding to the fluid requirement and causing heat loss.
- **Barrier to infection:** the dead tissue is avascular, so systemic antibiotics do not reach it, and it is rapidly colonised; burn wound infection and sepsis are the leading causes of late death.
- **Temperature regulation:** burned patients become hypothermic quickly, especially children and patients being cooled, undressed and examined in a cold resuscitation room.
- **Sensation:** loss of sensation in deep burns is used in depth assessment, but also exposes the patient to further injury.
- **Appearance and function:** scars over joints contract, and facial and hand burns carry lasting functional and psychological consequences.`
        }
      ]
    },
    {
      title: `Pathophysiology: The Local and Systemic Burn Response`,
      content: `Tissue damage from heat depends on both temperature and duration of contact. Skin begins to be damaged at sustained temperatures above about 44 °C, and the time needed to cause a full thickness burn falls dramatically as temperature rises. In the classic experiments of Moritz and Henriques, exposure at 44 °C needed several hours to destroy the epidermis, while at about 70 °C the epidermis was destroyed in around a second; in the thin skin of a child, hot liquids can produce a deep dermal burn within seconds. This is why boiling water, hot oil and molten material cause deep burns so quickly, why thick or viscous liquids such as soup, pap and oil (which stay in contact longer and hold more heat) burn more deeply than water, and why prompt removal of hot clothing and cooling matter.`,
      subsections: [
        {
          title: `Jackson's Three Zones of a Burn`,
          content: `In 1953 Douglas Jackson described three concentric zones in a burn wound, a model that remains central to understanding why burns deepen:

| Zone | Location | Tissue state | Fate |
|---|---|---|---|
| Zone of coagulation | Centre, point of maximum heat | Protein coagulation and cell death | Irreversibly dead |
| Zone of stasis | Surrounds the coagulation zone | Reduced perfusion, microthrombi, oedema; tissue is viable at first | Can recover or die over 24–72 hours |
| Zone of hyperaemia | Outermost | Increased perfusion from inflammatory vasodilatation | Usually recovers fully |

The zone of stasis is the target of early management. Under-resuscitation, hypotension, infection, excessive oedema, prolonged pressure, cooling with ice and vasoconstriction all push it towards necrosis, a process called **burn wound conversion** or progression. Adequate fluid resuscitation, prevention of infection, elevation and avoidance of further injury help it survive. In a large burn, the zone of hyperaemia effectively extends to the whole body, which is the systemic response.`
        },
        {
          title: `The Systemic Response and Burn Shock`,
          content: `When the burn exceeds about 20–30% TBSA in an adult, or a smaller area in a child, the local inflammatory mediators spill into the circulation and the response becomes systemic.

- **Cardiovascular:** histamine, prostaglandins, bradykinin, cytokines and oxygen free radicals increase capillary permeability throughout the body. Plasma, protein and electrolytes leak into the interstitium, causing hypovolaemia and generalised oedema, including in unburned tissue. Myocardial contractility is depressed in the early phase and systemic vascular resistance rises. The leak is greatest in the first 8–12 hours and gradually settles over 24–48 hours, which is why burn resuscitation formulas give half of the first day's fluid in the first 8 hours.
- **Respiratory:** bronchoconstriction from mediators, and, even without inhalation injury, acute respiratory distress syndrome may develop in very large burns.
- **Metabolic:** after resuscitation the patient enters a hypermetabolic, catabolic state that can last many months, with raised resting energy expenditure, muscle wasting, insulin resistance and hyperglycaemia.
- **Immunological:** both innate and adaptive immunity are suppressed, increasing the risk of infection.
- **Renal:** hypovolaemia, myoglobin and haemoglobin (from muscle and red cell destruction) can cause acute kidney injury.
- **Gastrointestinal:** splanchnic hypoperfusion causes mucosal ischaemia, ileus and stress ulceration (the classical Curling's ulcer), and increased gut permeability may allow bacterial translocation.
- **Haematological:** haemoconcentration in the first hours (a high haematocrit is a sign of under-resuscitation), followed by anaemia from red cell destruction, blood loss and marrow suppression.

For the house officer, the practical message is that a major burn is a whole-body disease. A patient with a 40% burn who is talking and has a normal blood pressure at the first hour is not stable: the leak has only started, and without fluid he will be shocked within hours.`
        }
      ]
    },
    {
      title: `Classification by Mechanism`,
      content: `The mechanism determines the likely depth, the associated injuries, the specific first aid and some of the complications. It must be established in every case.

| Mechanism | Typical causes | Key assessment points |
|---|---|---|
| Scald (wet heat) | Hot water, tea, soup, pap, oil, steam | Depth depends on temperature, viscosity and contact time; oils and thick foods burn deeper; commonest in children |
| Flame | Kerosene, petrol, gas, house fire, clothing ignition | Usually deep; high risk of inhalation injury if in an enclosed space; look for associated trauma from explosions or jumping |
| Contact | Hot metal, exhaust pipes, irons, hot coals | Small area but often deep; motorcycle exhaust burns of the leg are common; in an unconscious or epileptic patient may be very deep |
| Flash | Gas or fuel vapour ignition | Often superficial but widespread on exposed skin of face and hands; check for inhalation injury |
| Electrical | Domestic supply, high-voltage lines, lightning | Small skin wounds may hide deep muscle damage; cardiac arrhythmia, rhabdomyolysis, compartment syndrome, fractures from muscle spasm or falls |
| Chemical | Acids, alkalis, cement, industrial agents, assault | Burning continues until the chemical is removed or diluted; alkalis penetrate deeper; eye involvement is an emergency |
| Radiation | Radiotherapy, sun, industrial sources | Usually superficial in acute sunburn; radiotherapy changes are chronic |
| Friction | Road rash, treadmills, ropes | Combination of abrasion and heat; often deep partial thickness |
| Cold injury | Frostbite (rare in Nigeria), cold chemical exposure | Classified similarly by depth; rewarming is the key treatment |

The commonest error is to treat an electrical or chemical burn as if it were a simple thermal burn. The skin area in electrical burns grossly underestimates the injury, so fluid formulas based on TBSA are unreliable, and in chemical burns the injury continues for as long as the agent is in contact with the skin.`,
      subsections: [
        {
          title: `Electrical Burns`,
          content: `Electrical injuries are classified by voltage. Low-voltage injuries (below 1,000 volts, including domestic supply) usually cause localised contact burns at the entry and exit points, but alternating current can cause tetanic muscle contraction that prevents the victim letting go, and can cause ventricular fibrillation. High-voltage injuries (1,000 volts or more) pass large currents through deep tissues. Bone has high resistance and generates heat, so muscle next to bone is cooked from the inside, while the skin may show only small entry and exit wounds. This produces the characteristic picture of deep muscle necrosis, myoglobinuria, compartment syndrome and limb loss. An arc or flash can also ignite clothing and cause a conventional flame burn.

Assessment of an electrical burn includes a 12-lead ECG, cardiac monitoring if the ECG is abnormal, the patient lost consciousness, the injury was high-voltage, or there is a history of arrhythmia; creatine kinase and urine examination for myoglobin (dark red or brown urine that is positive for blood on dipstick without red cells on microscopy); a full trauma survey because many victims fall from poles or are thrown; and serial examination of the compartments of affected limbs. Patients with low-voltage injuries, a normal ECG, no loss of consciousness and no other indication can usually be discharged after assessment, but this decision should be made with a senior. Lightning causes a different pattern, with cardiac and respiratory arrest, superficial feathered skin marks, tympanic membrane rupture and neurological effects.`
        },
        {
          title: `Chemical Burns`,
          content: `Acids cause coagulation necrosis, which limits penetration to some extent. Alkalis (cement, caustic soda, drain cleaners, some hair relaxers) cause liquefaction necrosis and saponification of fat, so they penetrate deeper and continue to damage tissue for longer. Wet cement is a classic cause of deep burns of the knees and shins of labourers who kneel in it.

Assessment and first aid go together. Personal protection first, then remove contaminated clothing and brush off dry powder, then irrigate with large volumes of running water for a prolonged period, often 30 minutes to an hour or more, and longer for alkalis. Checking the pH of the wound with litmus paper can help judge when irrigation is enough. Do not try to neutralise acids with alkalis or the reverse, because the reaction generates heat. The eyes must be irrigated immediately and continuously and an ophthalmologist called. Hydrofluoric acid is a special case because the fluoride ion binds calcium and magnesium, causing severe pain out of proportion to the visible burn and potentially fatal hypocalcaemia and arrhythmias even from small burns; it is treated with topical calcium gluconate gel and specialist advice. Depth of chemical burns is often underestimated at first, so they should be reassessed and referred readily.`
        }
      ]
    },
    {
      title: `The Initial Assessment: Primary and Secondary Survey`,
      content: `A burned patient is a trauma patient and is assessed with the same structure used in ATLS and the Emergency Management of Severe Burns (EMSB) course. The dramatic appearance of the burn must not distract from the airway, breathing and circulation, or from associated injuries.

1. Stop the burning process. Remove the patient from the source, remove burned and wet clothing and jewellery (rings become tourniquets as fingers swell), brush off chemicals and start irrigation. Cool the burn with cool running water for about 20 minutes; this is useful up to about three hours after the injury. Do not use ice, and avoid cooling large areas in small children because of hypothermia.
2. Airway with cervical spine protection. Look for signs of inhalation injury and airway burns: facial burns, singed nasal hair, soot in the nose or mouth, swelling of the lips or tongue, hoarse voice, stridor. Protect the cervical spine if there was an explosion, fall or road crash.
3. Breathing. Give high-flow oxygen (15 L/min through a non-rebreathing mask) to every patient with a significant burn or suspected smoke exposure. Look for circumferential chest burns restricting ventilation, and for associated chest injury.
4. Circulation. Pulse, blood pressure, capillary refill (in unburned skin) and peripheral perfusion. Insert two large-bore cannulae, through unburned skin if possible, and take blood. Check the perfusion of any limb with circumferential burns.
5. Disability. Level of consciousness (AVPU or GCS) and pupils. A confused or drowsy burned patient has carbon monoxide or cyanide poisoning, hypoxia, a head injury, intoxication or hypovolaemia until proven otherwise; burns alone do not cause altered consciousness early.
6. Exposure with environmental control. Expose the whole patient to assess the burn, including the back, perineum and scalp, then cover with clean cling film or clean dry sheets and keep the patient warm. Estimate the TBSA and depth.
7. Fluids. Calculate the fluid requirement from the time of injury, start resuscitation, insert a urinary catheter for burns needing formal resuscitation, and begin hourly urine output monitoring.
8. Analgesia. Give intravenous opioid titrated to effect; intramuscular injections are absorbed unpredictably in shocked patients.

After the primary survey and resuscitation, the secondary survey is a full head-to-toe examination looking for other injuries, followed by a detailed history.`,
      subsections: [
        {
          title: `The Burn History`,
          content: `The history establishes mechanism, risk and timing, and every element changes management:

- **Time of injury:** fluid calculations start from this time, not from arrival.
- **Mechanism:** scald, flame, contact, electrical or chemical; temperature and nature of the liquid; voltage; name of the chemical.
- **Enclosed space:** a fire in a room, a vehicle or a shop greatly increases the risk of inhalation injury and carbon monoxide poisoning.
- **Duration of exposure and loss of consciousness:** prolonged exposure, being trapped or unconscious suggests deep burns and smoke inhalation.
- **Explosion, fall, jump or road crash:** associated injuries, including blast injury and spinal injury.
- **First aid given:** whether the burn was cooled, and what was applied to it.
- **Past history:** epilepsy, diabetes, heart, lung, kidney or liver disease, sickle cell disease, HIV, pregnancy, mental illness, alcohol or drug use.
- **Medicines, allergies and tetanus immunisation status.**
- **Social circumstances:** who was supervising a child, whether the account is consistent, and who will care for the patient after discharge.

The AMPLE mnemonic (allergies, medications, past illness, last meal, events) is a useful framework. In children the history must always be compared with the burn pattern and the child's developmental stage.`
        }
      ]
    },
    {
      title: `Assessing Burn Depth`,
      content: `Burn depth determines how the wound will heal, whether surgery is needed, and the long-term scar. It also determines which areas are counted in the TBSA. Depth is assessed clinically by four features: appearance (colour and moisture), blistering, capillary refill and sensation. The older first, second and third degree terminology is still widely used, but the descriptive terms below are more precise and are preferred.

| Depth | Older term | Appearance | Blisters | Capillary refill | Sensation | Usual healing |
|---|---|---|---|---|---|---|
| Epidermal (superficial) | First degree | Red, dry, like sunburn | None | Brisk | Painful | 5–7 days, no scar |
| Superficial partial thickness | Superficial second degree | Pink, moist, weeping | Present, often large | Brisk, blanches | Very painful | 10–14 days, minimal scar, possible colour change |
| Deep partial thickness | Deep second degree | Dark pink, mottled red, or blotchy white; drier | May be present or deroofed | Sluggish or absent, fixed staining | Reduced, may feel pressure only | Over 3 weeks if left; high scar risk; often grafted |
| Full thickness | Third degree | White, waxy, leathery, brown or charred; thrombosed vessels may be visible | Absent | Absent | Insensate | Cannot heal except from edges; needs excision and grafting unless very small |
| Full thickness with deep structures | Fourth degree | Charred, exposed muscle, tendon or bone | Absent | Absent | Insensate | Needs excision, often flaps or amputation |

Two practical points help at the bedside. First, a burn that blanches with pressure and refills briskly when released has surviving superficial dermal capillaries and will usually heal within two weeks. A burn with fixed, non-blanching red staining has thrombosed capillaries and is deep. Second, a burn is rarely uniform: most large burns have a mosaic of depths, typically deeper in the centre and shallower at the edges. The chart should record the depth of each area, not a single description for the whole patient.`,
      subsections: [
        {
          title: `Bedside Tests of Depth`,
          content: `- **Inspection:** after cleaning off debris and applied substances, look at colour, moisture and blisters. Deroof large blisters (with senior agreement and local policy) so that the base can be seen, because the blister base tells the depth.
- **Capillary refill:** press firmly with a gloved finger or the blunt end of a swab stick and watch for return of colour. Brisk refill suggests superficial dermis; sluggish refill suggests deep dermis; no refill suggests full thickness or fixed staining.
- **Sensation:** test with a sterile needle tip or the wooden end of a swab stick. Sharp pain suggests superficial; dull pressure only suggests deep dermal; no sensation suggests full thickness. Remember that sensation testing is unreliable in children, intoxicated or confused patients and those already given strong analgesia.
- **Hair pull:** hair that pulls out easily and painlessly suggests that the follicles are dead and the burn is deep.
- **Bleeding on needle prick:** brisk bright bleeding suggests a superficial burn; dark, slow or no bleeding suggests a deep one.

None of these tests is perfect, and studies suggest that even experienced burn surgeons judge the depth of indeterminate burns correctly in only roughly 60–75% of cases on initial clinical assessment. The accuracy improves considerably if the burn is reassessed at 48–72 hours, once the zone of stasis has declared itself.`
        },
        {
          title: `Adjuncts to Clinical Assessment`,
          content: `In specialist centres, **laser Doppler imaging** measures dermal blood flow and predicts healing time with high accuracy when performed at around 48–72 hours after injury, before which the inflammatory hyperaemia makes readings unreliable. Its prediction is expressed as healing within 14 days, between 14 and 21 days, or beyond 21 days, which maps directly onto management (conservative dressing, observation, or excision and grafting). Thermography, indocyanine green angiography and biopsy have research or limited roles. In most Nigerian hospitals these technologies are not available, and the combination of careful clinical assessment, reassessment at 48–72 hours and again around the tenth day, and the three-week rule remains the standard.`
        },
        {
          title: `The Three-Week Rule`,
          content: `The single most useful principle in deciding the treatment of a burn by depth is the expected time to heal. Burns that heal within about 14 days rarely scar significantly. Burns that take longer than about 21 days to heal have a high rate of hypertrophic scarring and contracture, particularly in young people and in individuals with darker skin, who are also prone to keloid formation. A burn that is predicted not to heal within three weeks should therefore be considered for tangential excision and split-thickness skin grafting, preferably within the first one to two weeks, rather than being dressed for many weeks while infection, scarring and contracture develop. Deciding which burns fall into this group is one of the main reasons for repeating depth assessment.`
        },
        {
          title: `Factors That Make Burns Deeper`,
          content: `- Thin skin: infants, older adults, eyelids, inner arms, dorsum of hands and feet, genitalia.
- High temperature or long contact: boiling oil, molten tar, hot metal, an unconscious patient lying against a heat source.
- Viscous scalds: soup, pap, palm oil, porridge.
- Chemicals left on the skin, especially alkalis.
- Delayed or absent cooling, and harmful applied substances.
- Under-resuscitation, hypotension and vasoconstrictors.
- Infection of the wound and prolonged pressure on burned areas.
- Patient factors: diabetes, peripheral vascular disease, malnutrition, steroid use and smoking.`
        }
      ]
    },
    {
      title: `Estimating the Extent: Total Body Surface Area`,
      content: `The total body surface area burned is the single most important number in early burn care. It determines fluid resuscitation, referral, nutrition and prognosis. Only partial thickness and full thickness burns are counted; erythema alone (epidermal burns) is excluded, because it does not cause significant fluid loss. Including erythema is the commonest cause of overestimating TBSA, and overestimation is common in referral practice. Three methods are used, and they complement each other.`,
      subsections: [
        {
          title: `The Rule of Nines`,
          content: `Introduced by Pulaski and Tennison in the 1940s and popularised by Wallace in 1951, the rule of nines divides the adult body surface into areas of 9% or multiples of 9%.

| Region | Adult percentage |
|---|---|
| Head and neck | 9% |
| Each upper limb | 9% |
| Anterior trunk (chest and abdomen) | 18% |
| Posterior trunk (back and buttocks) | 18% |
| Each lower limb | 18% |
| Perineum and genitalia | 1% |
| Total | 100% |

The rule of nines is quick and easy to remember and is accurate enough in adults for moderate and large burns. It is inaccurate in children, whose heads are proportionally larger and legs proportionally smaller, and it is less accurate in obese adults, whose trunks form a larger share of the body surface. It also requires that areas be either fully burned or not; patchy burns within a region need to be estimated with a fraction of the regional value.`
        },
        {
          title: `The Lund and Browder Chart`,
          content: `The Lund and Browder chart (1944) is a body diagram that assigns percentages to smaller regions and adjusts the head, thigh and lower leg values for age. It is the most accurate of the standard methods and should be used for all children and, wherever possible, for adults too. The age-dependent areas are shown below; the figures are the value for one half of the head (front or back), one thigh and one lower leg (front or back).

| Area | Birth | 1 year | 5 years | 10 years | 15 years | Adult |
|---|---|---|---|---|---|---|
| A: half of head | 9.5 | 8.5 | 6.5 | 5.5 | 4.5 | 3.5 |
| B: half of one thigh | 2.75 | 3.25 | 4 | 4.25 | 4.5 | 4.75 |
| C: half of one lower leg | 2.5 | 2.5 | 2.75 | 3 | 3.25 | 3.5 |

The whole head (front and back, not counting the neck, which the chart scores separately at about 2%) is therefore about 19% of the body at birth, falling to about 7% in the adult, while each whole lower limb (thigh, lower leg and foot) rises from about 14% at birth to about 19–20% in the adult. A practical shortcut for children is that the head and neck is roughly 18% in an infant under one year and falls by about 1% for each further year of age, while each leg gains about 0.5% a year, until adult proportions are approached at around ten years. The shortcut is for quick estimates only; the chart should still be completed. On the chart, the burned areas are shaded, ideally in different colours for partial and full thickness, and the totals are added. The chart becomes part of the medical record and allows later comparison.`
        },
        {
          title: `The Patient's Hand`,
          content: `The surface area of the patient's own hand, palm plus fingers held together, is close to 1% of their TBSA. Careful measurements suggest it is nearer 0.8% in adults, and the palm alone without the fingers is about 0.5%, but 1% for the whole hand is the conventional working figure. It is the patient's hand that matters, not the examiner's, which is particularly important when the patient is a small child.

The hand method is best for small burns (up to about 15%) and for scattered or patchy burns that do not fill a whole region. For very large burns it is often easier to estimate the unburned skin with the hand method and subtract it from 100%. The hand method becomes inaccurate for burns of intermediate size, roughly 15–85%, where the Lund and Browder chart should be used.`
        },
        {
          title: `Common Errors in Estimating TBSA`,
          content: `- **Including erythema:** the most common cause of overestimation, and a cause of fluid overload.
- **Not turning the patient:** the back, buttocks, posterior legs and scalp are easily missed.
- **Using adult proportions in children:** underestimates head burns and overestimates leg burns.
- **Using the examiner's hand instead of the patient's.**
- **Estimating before cleaning:** soot, blood, dried exudate and applied substances hide or mimic burns.
- **Rounding up for "safety":** this is not safe, because over-resuscitation causes oedema, compartment syndromes and pulmonary complications.
- **Never re-estimating:** a quick estimate at the door must be replaced by a careful chart estimate after cleaning, and both should be recorded.

Studies of referrals to burn centres have repeatedly shown that referring doctors misjudge burn size, more often by overestimating than underestimating, particularly for small burns. Digital apps that let the clinician shade a three-dimensional body model are increasingly used and appear to improve accuracy, but a correctly completed paper Lund and Browder chart remains a reliable standard.`
        }
      ]
    },
    {
      title: `Inhalation Injury, Carbon Monoxide and Cyanide`,
      content: `Inhalation injury is one of the most important determinants of mortality in burns, increasing the risk of death substantially at any given burn size and age. It can occur without any skin burn at all. It has three components, which may occur together:

| Component | Mechanism | Clinical consequence | Timing |
|---|---|---|---|
| Upper airway injury (above the vocal cords) | Direct heat; the upper airway absorbs heat efficiently, protecting the lower airway | Oedema of the lips, tongue, pharynx and larynx; airway obstruction | Develops over hours, peaks around 24–36 hours |
| Lower airway and parenchymal injury | Chemical irritants in smoke (aldehydes, acrolein, ammonia, sulphur compounds) and soot particles; steam can carry heat lower | Bronchospasm, mucosal sloughing, casts, atelectasis, pneumonia, ARDS | Usually 12–72 hours and later |
| Systemic poisoning | Carbon monoxide and hydrogen cyanide absorbed through the lungs | Tissue hypoxia, altered consciousness, metabolic acidosis, cardiac arrest | Immediate |

**Suspect inhalation injury** with any of the following: fire in an enclosed space, a period of unconsciousness, burns to the face or neck, singed nasal hairs or eyebrows, soot in the nostrils, mouth or sputum (carbonaceous sputum), swelling or burns inside the mouth, hoarse voice, brassy cough, stridor, wheeze, respiratory distress, or altered consciousness.`,
      subsections: [
        {
          title: `Who Needs Early Airway Protection`,
          content: `The decision to intubate early is one of the hardest in burn care and should be made by the most experienced person available, usually an anaesthetist. Airway oedema progresses with resuscitation fluid, and an airway that is easy to secure at the second hour may be impossible to secure at the eighth. Conversely, unnecessary intubation carries its own risks. Indications for early intubation generally include:

- Stridor, or progressive hoarseness, or visible swelling of the airway.
- Deep burns of the face and neck, or full thickness burns around the mouth.
- Reduced level of consciousness with inability to protect the airway.
- Respiratory failure or severe hypoxia despite oxygen.
- Major burns (often above about 40–50% TBSA) that will need large fluid volumes, especially if the patient must be transferred a long distance.

When intubation is done, use an uncut endotracheal tube of adequate size (large enough for later bronchoscopy), because facial swelling will make a cut tube disappear into the mouth, and secure it with tape or ties, not adhesive on burned skin. If an inhalation injury is suspected but intubation is not yet needed, the patient must be kept upright where possible, given humidified oxygen, and examined by a competent person at frequent intervals, never left in a corner of the ward.`
        },
        {
          title: `Carbon Monoxide Poisoning`,
          content: `Carbon monoxide binds haemoglobin with an affinity about 200–250 times that of oxygen, forming carboxyhaemoglobin (COHb). It reduces the oxygen-carrying capacity of blood, shifts the oxygen dissociation curve to the left so that tissues receive less oxygen, and binds intracellular cytochromes. Symptoms correlate loosely with COHb levels: headache, nausea and dizziness at moderate levels, confusion and collapse at higher levels, and coma, seizures and death at the highest levels. The classical cherry-red colour is a late and unreliable sign.

**Pulse oximetry is falsely normal** in carbon monoxide poisoning because standard oximeters cannot distinguish COHb from oxyhaemoglobin. A patient may be profoundly hypoxic at the tissue level while showing a saturation of 98–100%. Diagnosis requires co-oximetry on an arterial or venous blood gas analyser. The elimination half-life of carboxyhaemoglobin is roughly four to five hours breathing room air and falls to about one to one and a half hours on 100% oxygen (figures vary between studies). The treatment is therefore high-flow oxygen through a non-rebreathing mask, or 100% oxygen through an endotracheal tube, continued until COHb is low and symptoms have resolved. Hyperbaric oxygen has been used for severe poisoning, but evidence is mixed, and it is rarely practical for a burned patient who needs resuscitation. Because levels fall with time and oxygen, a "normal" COHb measured several hours after the fire, after oxygen on the way to hospital, does not exclude significant earlier poisoning.`
        },
        {
          title: `Cyanide Poisoning`,
          content: `Hydrogen cyanide is released when synthetic materials such as plastics, foam furniture, carpets and some fabrics burn. It blocks cytochrome oxidase and stops aerobic cellular respiration. It should be suspected in a patient from an enclosed-space fire with altered consciousness, seizures, cardiovascular collapse or a persistent severe lactic acidosis that does not correct with adequate oxygenation and fluid (in smoke inhalation victims, a plasma lactate above about 8 mmol/L, and particularly above 10 mmol/L, has been associated with toxic cyanide levels, although lactate is also raised by shock and carbon monoxide). Measured blood cyanide levels are rarely available in time, so treatment is a clinical decision made with a senior. Where available, hydroxocobalamin 5 g intravenously over about 15 minutes in adults (70 mg/kg in children, maximum 5 g), with a second dose possible in severe cases, is the antidote favoured in many burn guidelines; it turns the skin and urine red and interferes with some laboratory colour assays. Supportive care with 100% oxygen is essential in all cases.`
        }
      ]
    },
    {
      title: `Severity Grading and Referral to Specialist Care`,
      content: `Once mechanism, depth, extent and inhalation injury have been assessed, the burn is graded for severity. Severity combines extent, depth, site, mechanism, associated injury and patient factors. The American Burn Association (ABA) classification of minor, moderate and major burns is widely taught:

| Severity | Adults | Children and older adults | Other features |
|---|---|---|---|
| Minor | Under 10% TBSA partial thickness | Under 5% TBSA | Under 2% full thickness; no special areas, no inhalation injury, no other risk |
| Moderate | 10–20% TBSA | 5–10% TBSA | 2–5% full thickness; no special areas; may include high-voltage injury without other features, suspected inhalation injury, circumferential burns or significant comorbidity in some versions |
| Major | Over 20% TBSA | Over 10% TBSA | Over 5% full thickness; significant burns of face, eyes, ears, hands, feet, genitalia, perineum or major joints; known inhalation injury; high-voltage electrical; associated major trauma; high-risk patients; many units add significant chemical burns |

Minor burns can usually be managed as outpatients, moderate burns need admission to a hospital with experience in burns, and major burns need a specialist burn unit. Different guidelines use slightly different cut-offs; the UK National Burn Care Referral Guidance, for example, sets lower thresholds for discussion with a burn service. The principle is the same: small, superficial burns in healthy adults in non-critical areas are managed locally, and everything else is discussed.`,
      subsections: [
        {
          title: `Criteria for Referral to a Burn Unit`,
          content: `The ABA burn centre referral criteria, endorsed in its 2022 update as indications for consultation and consideration of transfer, and similar national guidelines, include:

- Partial thickness burns of more than 10% TBSA in adults, and smaller burns in children and older adults.
- Any full thickness burn.
- Burns of the face, hands, feet, genitalia, perineum or major joints (deep partial or full thickness).
- Circumferential burns of the limbs, neck or chest.
- Electrical burns, including lightning injury.
- Chemical burns.
- Inhalation injury.
- Burns with associated trauma, where the burn poses the greatest risk; if the trauma is the greater threat, stabilise in a trauma centre first.
- Burns in patients with pre-existing medical conditions that complicate management or increase mortality.
- Children with burns in hospitals without staff or equipment for paediatric care, and any child where non-accidental injury is suspected.
- Burned patients who will need special social, emotional or rehabilitative support.

In Nigeria, the phrase "burn unit" may mean a dedicated ward in a teaching hospital such as UNTH, or simply the plastic surgery team. The house officer's responsibility is to recognise when a patient meets these criteria, inform the senior and the plastic surgery team early, and start correct resuscitation without waiting.`
        },
        {
          title: `Special Areas and Why They Matter`,
          content: `Some sites carry a risk out of proportion to their surface area, which is why they appear in every referral list:

| Site | Main risk | What the house officer should do |
|---|---|---|
| Face | Airway oedema, eye injury, disfigurement | Assess the airway; nurse sitting up; examine the eyes before the lids swell shut |
| Eyes and eyelids | Corneal burns, exposure keratitis, later lid contracture | Irrigate chemical eye injuries at once; fluorescein staining if available; early ophthalmology review |
| Ears | Chondritis of the exposed cartilage | Avoid pillows pressing on the ear; keep clean; report swelling or pain |
| Hands | Loss of fine function, contracture, circumferential compromise of fingers | Remove rings; elevate; splint in the safe position; early specialist and therapy input |
| Feet | Difficulty walking, infection, contracture | Elevate; avoid weight bearing on deep burns; refer |
| Perineum and genitalia | Contamination, urinary retention, swelling | Catheterise early if swelling is expected; meticulous hygiene |
| Major joints | Contracture across flexor surfaces | Position in extension from the first day; refer for therapy |
| Neck, chest and limbs (circumferential) | Airway, ventilation or limb compromise from eschar | Hourly checks; senior review for escharotomy |

A small burn in one of these sites can still cause lifelong disability, so the decision to refer is based on the site and depth as much as on the TBSA.`
        },
        {
          title: `Safe Transfer`,
          content: `Before any transfer, the patient should be assessed and stabilised: airway secured if at risk (because the ambulance is the worst place to discover airway obstruction), high-flow oxygen, two secure intravenous lines with fluids running at the calculated rate, a urinary catheter, adequate intravenous analgesia, the burn covered with cling film or clean sheets, the patient kept warm, and a nasogastric tube for large burns or long journeys. Send a completed Lund and Browder chart, a fluid chart showing what has been given and when, the time of injury, the drug chart and a referral letter. Telephone the receiving team before departure. A transfer that saves a few minutes by leaving without these steps often costs the patient far more.`
        }
      ]
    },
    {
      title: `From Assessment to Initial Management`,
      content: `Assessment is not an end in itself. The figures obtained translate directly into the first hours of treatment, and the house officer must be able to make these calculations accurately.`,
      subsections: [
        {
          title: `Who Needs Formal Fluid Resuscitation`,
          content: `Formal intravenous resuscitation is generally indicated in adults with burns above about 15–20% TBSA and in children above about 10% TBSA. The exact threshold differs between guidelines: ATLS uses 20% for adults, while many burn services use 15% for adults and 10% for children. Smaller burns can usually be managed with oral fluids and maintenance fluids where needed. Electrical burns and patients with inhalation injury often need more fluid than the formula predicts.`
        },
        {
          title: `The ATLS Formula (Unit Protocol) and the Historical Parkland Formula`,
          content: `Our unit uses the ATLS 10th edition starting rate:

- **Total crystalloid in the first 24 hours:** rate × body weight in kg × %TBSA, of Ringer's lactate (Hartmann's solution), with a rate of **2 mL** in adults with thermal burns, **3 mL** in children under 14 (or 30 kg or less when the age is unknown) and **4 mL** in high-voltage electrical injury.
- **Timing:** half in the first 8 hours from the time of the burn, and the other half over the next 16 hours.
- **Example:** a 70 kg man with a 30% partial and full thickness burn needs 2 × 70 × 30 = 4,200 mL in the first day: 2,100 mL in the first 8 hours (about 263 mL/hour) and 2,100 mL over the next 16 hours (about 131 mL/hour).
- **Late presentation:** if he arrives 3 hours after injury having received nothing, the 2,100 mL must be given in the remaining 5 hours, 420 mL/hour.

The historical Parkland (Baxter) formula used 4 mL/kg/%TBSA for every thermal burn (8,400 mL for the same man). ATLS has replaced it with 2 mL for adult thermal burns, recognising that the traditional 4 mL figure frequently led to over-resuscitation, a problem called fluid creep. Some Nigerian units still teach the classic Parkland figure, but it is no longer the unit protocol. Whatever formula is used, the result is only a starting estimate. The rate is adjusted hourly according to the response, mainly the urine output.

Children also need maintenance fluid containing glucose in addition to the resuscitation volume, because they have small glycogen stores and become hypoglycaemic, and blood glucose should be monitored.`
        },
        {
          title: `Monitoring the Response`,
          content: `The target urine output is 0.5–1 mL/kg/hour in adults and 1–1.5 mL/kg/hour in children (under 14, or 30 kg or less when the age is unknown). In electrical injury or rhabdomyolysis with pigmented urine, ATLS recommends a higher target of about 1–1.5 mL/kg/hour (around 75–100 mL/hour in an average adult) until the urine clears; some units aim higher. If the urine output is below target for two consecutive hours, the infusion rate is increased, typically by about a quarter to a third; if it is well above target, the rate is reduced. Do not give fluid boluses for low urine output in an otherwise stable patient unless shock is present, and do not use diuretics to "make urine" during burn resuscitation except in specific situations such as myoglobinuria under senior direction. Other markers include mental state, heart rate, blood pressure, capillary refill in unburned skin, lactate and base deficit, and haematocrit. A falling urine output with rising haematocrit means under-resuscitation; increasing oedema, rising airway pressures and a tense abdomen in a patient receiving large volumes suggest over-resuscitation.`
        },
        {
          title: `Circumferential Burns and Escharotomy`,
          content: `Full thickness eschar is inelastic. When it encircles a limb, oedema developing beneath it raises tissue pressure and compromises perfusion; when it encircles the chest or the abdomen, it restricts ventilation. Every circumferential or near-circumferential deep burn needs hourly assessment. Signs of limb compromise include increasing pain, pain on passive movement, paraesthesia, a cold, pale limb, prolonged capillary refill in distal unburned skin and, late, loss of pulses (which should be checked with Doppler if available). Signs of chest compromise include rising airway pressure in a ventilated patient, falling tidal volumes and worsening blood gases.

Escharotomy is incision through the full thickness of the eschar, down to bleeding viable tissue but not through fascia, along the mid-medial and mid-lateral lines of the limb or, for the chest, along the anterior axillary lines joined across the upper abdomen and below the clavicles. It is a senior procedure, usually done by the plastic surgery or burns team, often with diathermy because the cuts bleed. The house officer's role is to elevate the affected limbs, assess and document perfusion hourly, recognise compromise early and call for help. Deep electrical injuries may also need fasciotomy, because the damage is beneath the fascia.`
        },
        {
          title: `Wound Care, Analgesia and Other Early Steps`,
          content: `- **Analgesia:** intravenous morphine titrated to effect, for example 0.05–0.1 mg/kg in small increments, with monitoring; simple analgesics for small burns. Covering the wound and cooling reduce pain greatly.
- **First dressing:** after cleaning and assessment, cover with cling film (not wrapped circumferentially tight) for transfer, or with an appropriate dressing such as paraffin gauze, silver sulfadiazine or other unit-approved products for definitive care; do not apply creams before a specialist has seen the wound if transfer is planned, because they obscure assessment.
- **Blisters:** small intact blisters may be left; large or tense blisters, and those over joints, are generally deroofed according to local policy.
- **Tetanus:** give tetanus prophylaxis according to the immunisation history, as all burns are tetanus-prone wounds.
- **Antibiotics:** prophylactic systemic antibiotics are not routinely recommended for burns and promote resistance; give them for established infection or specific indications.
- **Nutrition and stress ulcer prophylaxis:** early enteral feeding, through a nasogastric tube in large burns, reduces gut complications; acid suppression is commonly given in major burns.
- **Elevation and positioning:** elevate burned limbs and the head of the bed; position joints to prevent contractures from the start.`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations support, but do not replace, clinical assessment. The extent of investigation depends on the size and mechanism of the burn.

| Investigation | Indication | Interpretation |
|---|---|---|
| Full blood count and haematocrit | All significant burns | High haematocrit early indicates haemoconcentration and under-resuscitation; later anaemia is common |
| Urea, electrolytes and creatinine | All significant burns | Baseline renal function; hyperkalaemia from tissue destruction; rising creatinine suggests acute kidney injury |
| Blood glucose | All, especially children and diabetics | Stress hyperglycaemia is common; children may become hypoglycaemic |
| Arterial or venous blood gas with co-oximetry | Suspected inhalation injury, major burns | Carboxyhaemoglobin level; metabolic acidosis; lactate and base deficit as markers of perfusion |
| Lactate | Major burns, suspected cyanide | Persistently high lactate despite oxygen and fluids suggests cyanide poisoning or under-resuscitation |
| Group and save or crossmatch | Major burns likely to need surgery | Excision of large burns causes heavy blood loss |
| Creatine kinase and urine for myoglobin | Electrical, crush, deep flame burns | High CK and dark urine indicate rhabdomyolysis; higher urine targets needed |
| 12-lead ECG | Electrical injury, older patients, suspected CO poisoning | Arrhythmia, ischaemia; abnormal ECG indicates monitoring |
| Chest radiograph | Suspected inhalation injury, intubated patients, trauma | Often normal at first in inhalation injury; useful as a baseline and to confirm tube position |
| Bronchoscopy | Specialist confirmation and grading of inhalation injury | Soot, erythema, oedema, ulceration and mucosal necrosis in the airways |
| Pregnancy test | Women of reproductive age | Changes fluid, drug and imaging decisions and obstetric involvement |
| Trauma imaging | Explosion, fall, road crash | According to ATLS principles |
| Wound swabs | Not needed at admission routinely; for later suspected infection | Guides antibiotic choice if infection develops |

Two investigations deserve emphasis. First, **pulse oximetry** is misleading in carbon monoxide poisoning, so an apparently normal saturation must not reassure you in a smoke-exposed patient. Second, a **normal chest radiograph** at admission does not exclude inhalation injury; the clinical history and examination are more important in the first hours.`,
      subsections: [
        {
          title: `When Laboratory Support Is Limited`,
          content: `In many settings at night only a packed cell volume, a urine dipstick and a glucometer are available. These are still useful: a rising packed cell volume during resuscitation is a sign of under-resuscitation; a dipstick strongly positive for blood in dark urine of an electrical burn victim suggests myoglobinuria; and bedside glucose prevents hypoglycaemia in children. Clinical signs, careful hourly urine measurement through a catheter and repeated examination remain the most valuable tools.`
        }
      ]
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `Burn assessment must be adapted to the patient. The same burn carries very different risks in an infant, a pregnant woman and an 80-year-old.`,
      subsections: [
        {
          title: `Children`,
          content: `Children differ from adults in ways that change every part of assessment:

- **Body proportions:** larger head and smaller legs; always use the Lund and Browder chart.
- **Thin skin:** burns are deeper for the same exposure.
- **Larger surface area relative to weight:** greater fluid and heat loss; formal resuscitation from about 10% TBSA.
- **Glycogen stores:** small, so maintenance fluid containing glucose is needed alongside resuscitation fluid, and blood glucose should be monitored.
- **Airway:** narrow, so a small amount of oedema produces obstruction earlier.
- **Hypothermia:** develops quickly during cooling and examination.
- **Sensation testing:** unreliable, because children cannot describe what they feel.
- **Toxic shock syndrome:** even small burns in young children can be complicated by toxic shock syndrome a few days after injury, presenting with fever, rash, diarrhoea, vomiting and irritability, and it can be fatal if missed.

Every burned child must also be assessed for the possibility of **non-accidental injury** (child abuse) or neglect. Features that should raise concern include a delay in seeking care, an inconsistent or changing history, a history incompatible with the child's developmental stage, a pattern inconsistent with the stated mechanism, and other injuries or signs of neglect.

| Pattern | Suggests |
|---|---|
| Irregular splash marks, deeper at the point of first contact, arrow-shaped flow pattern | Accidental spill or pull of hot liquid |
| Sharply demarcated "glove and stocking" burns of hands or feet, uniform depth, no splash marks | Forced immersion |
| Burns of buttocks and perineum with sparing of the centre of the buttocks (pressed against the cold bottom of the bath) | Forced immersion |
| Sparing of skin creases (popliteal fossa, groin) | Child held in flexed position during immersion |
| Multiple round burns about 0.5–1 cm across, of uniform depth | Deliberate cigarette burns |
| Clear outline of an object such as an iron, spoon or heated metal, on hidden areas | Deliberate contact burn |

When non-accidental injury is suspected, document carefully, photograph with consent, admit the child for safety, and inform the senior paediatrician and the hospital's child protection or social welfare service. The task of the house officer is to recognise and report the concern, not to investigate or accuse.`
        },
        {
          title: `Older Adults`,
          content: `Older adults have thin skin, so burns are deeper; reduced physiological reserve, so they tolerate both under- and over-resuscitation poorly; frequent comorbidities such as heart failure, diabetes, chronic lung disease and dementia; and impaired wound healing. Mortality rises steeply with age at any given TBSA, which is why age is the first term in the Baux score. Reduced mobility, slowed reactions, sensory impairment and living alone contribute to the cause, and an older person who falls and lies against a heater or fire may have a deep contact burn and an underlying cause for the fall (stroke, arrhythmia, hypoglycaemia) that needs investigation. Resuscitation should be closely monitored, and early, honest discussion of goals of care with the patient and family is essential for very large burns.`
        },
        {
          title: `Pregnancy`,
          content: `In pregnancy, the outcome for the fetus depends mainly on the outcome for the mother, and fetal loss increases with maternal TBSA and with maternal hypoxia and hypotension. Management priorities are therefore those for the mother, with a few additions:

- Involve the obstetric team early; assess gestation and fetal viability, and monitor the fetus where appropriate.
- After about 20 weeks, nurse the patient with a left lateral tilt or manual uterine displacement to prevent aortocaval compression.
- Pregnancy increases plasma volume and cardiac output, so fluid requirements may be higher; monitor carefully.
- Carbon monoxide crosses the placenta and binds fetal haemoglobin even more avidly than adult haemoglobin, so fetal levels rise higher and fall more slowly; oxygen therapy should be continued longer than for a non-pregnant patient.
- Give anti-D immunoglobulin to rhesus-negative women where indicated, and tetanus prophylaxis as usual.
- Decisions about delivery in very large burns late in pregnancy are made jointly by senior obstetric and burn teams.`
        }
      ]
    },
    {
      title: `Prognosis and Prognostic Scores`,
      content: `Prognosis after a burn depends mainly on three factors: the age of the patient, the TBSA burned, and the presence of inhalation injury. Other factors include the depth (full thickness burns carry higher mortality), comorbidities, associated injuries, delay in resuscitation, and the quality of care available. Prognostic scores combine these factors and are used to describe populations, to compare outcomes between units, and to support, but never replace, clinical judgement and discussions with families.`,
      subsections: [
        {
          title: `The Baux and Revised Baux Scores`,
          content: `The original **Baux score** is simply the patient's age in years plus the %TBSA burned. Historically, a score above about 100 was considered almost uniformly fatal. With modern burn care, survival at higher scores has improved, and the point of predicted 50% mortality has moved upwards in high-income burn centres.

The **revised Baux score** adds 17 points for inhalation injury, reflecting its large independent effect: revised Baux = age + %TBSA + 17 (if inhalation injury is present). For example, a 45-year-old with a 40% burn and inhalation injury has a revised Baux score of 45 + 40 + 17 = 102.

These scores were derived in well-resourced burn centres, and survival at a given score in a hospital with limited intensive care, blood products and surgical capacity is likely to be lower. They should be used with care and in consultation with seniors.`
        },
        {
          title: `The Abbreviated Burn Severity Index`,
          content: `The Abbreviated Burn Severity Index (ABSI), described by Tobiasen and colleagues in 1982, adds points for five variables.

| Variable | Category | Points |
|---|---|---|
| Sex | Female | 1 |
| Sex | Male | 0 |
| Age (years) | 0–20 | 1 |
| Age (years) | 21–40 | 2 |
| Age (years) | 41–60 | 3 |
| Age (years) | 61–80 | 4 |
| Age (years) | 81–100 | 5 |
| Inhalation injury | Present | 1 |
| Full thickness burn | Present | 1 |
| TBSA | 1–10% | 1 |
| TBSA | 11–20% | 2 |
| TBSA | 21–30% | 3 |
| TBSA | 31–40% | 4 |
| TBSA | 41–50% | 5 |
| TBSA | 51–60% | 6 |
| TBSA | 61–70% | 7 |
| TBSA | 71–80% | 8 |
| TBSA | 81–90% | 9 |
| TBSA | 91–100% | 10 |

The total score is grouped into threat-to-life categories. The bands below are those of the original 1982 paper; survival in modern centres is often better, and in under-resourced units may be worse.

| Total ABSI | Threat to life | Original estimated survival |
|---|---|---|
| 2–3 | Very low | 99% or more |
| 4–5 | Moderate | About 98% |
| 6–7 | Moderately severe | About 80–90% |
| 8–9 | Serious | About 50–70% |
| 10–11 | Severe | About 20–40% |
| 12–13 | Maximum | 10% or less |

ABSI has been applied in several African hospital series, but, as with Baux, results depend heavily on local resources, and the bands describe groups of patients rather than predicting the outcome for an individual.`
        },
        {
          title: `Using Prognosis Honestly`,
          content: `Prognostic scores are aids to communication and planning, not a substitute for clinical judgement. A high score is not, on its own, a reason to withhold resuscitation, and the decision to provide comfort care only in a very large burn is a senior decision made with the patient (if competent) and family. When counselling families, explain the size and depth of the burn, the expected course over the first days and weeks, the main dangers (airway, shock, infection, organ failure), and the long road of dressings, surgery, rehabilitation and scar management that survivors face. Families who are told the truth early are better able to make decisions, including financial ones, and to support the patient.`
        }
      ]
    },
    {
      title: `Burn Assessment in Resource-Limited Settings`,
      content: `Most of the burden of burns falls in places with the fewest resources, and good assessment is the most cost-effective intervention available. The principles do not change, but their application must be practical.

- **Use a printed Lund and Browder chart** in every emergency room and burns ward; it costs almost nothing and improves accuracy and documentation. The patient's hand method is always available.
- **Clean before you assess:** remove traditional applications and debris gently with water or saline and analgesia, then reassess the depth and extent.
- **Count only partial and full thickness burns,** and record the time of injury, because both errors are common and both change the fluid plan.
- **Do not rely on pulse oximetry** in smoke-exposed patients; if co-oximetry is unavailable, treat the history and symptoms with high-flow oxygen.
- **A urinary catheter and an hourly urine chart** are the most valuable monitoring tools for burn resuscitation and need no technology beyond a measuring jug and a nurse who has been taught why the numbers matter.
- **Ringer's lactate** is the standard resuscitation fluid; normal saline is an acceptable alternative when it is all that is available, but large volumes cause hyperchloraemic acidosis.
- **Oral resuscitation:** international practice guidelines, including those of the International Society for Burn Injuries, describe oral resuscitation with oral rehydration solution as an option for selected patients with moderate burns when intravenous resuscitation is not possible, with close monitoring of urine output. This should be done under senior direction.
- **Early referral and communication:** a telephone call to the plastic surgery team, a photograph of the burn sent with consent through a secure channel, and a completed chart allow seniors to advise even when they are not on site.
- **Mass casualty incidents:** in a tanker or pipeline fire, many patients arrive at once. Triage depends on the same assessment: airway compromise and inhalation injury first, then burn size and age, with early recognition of patients unlikely to survive in the available circumstances, by senior decision. Each patient needs a label with name, time of injury and estimated TBSA.

Cost is a real barrier. Families may delay because of the expense of admission, dressings and surgery. Clear, early explanation of the likely course, and early surgery for deep burns where possible, reduce the total cost of care by shortening stay and preventing contractures that need later reconstruction.`,
      subsections: [
        {
          title: `A Bedside Assessment Checklist`,
          content: `Use this checklist for every burned patient and record each item with the time:

1. Time of injury and mechanism, including enclosed space and associated trauma.
2. Airway signs and need for senior airway review; oxygen given.
3. Breathing, circumferential chest burns and saturation (remembering its limits).
4. Circulation, intravenous access, bloods taken.
5. Level of consciousness and possible carbon monoxide or cyanide poisoning.
6. Full exposure, warmth, cleaning of applied substances.
7. Depth of each area on the chart.
8. TBSA on a Lund and Browder chart, excluding erythema.
9. Special areas: face, hands, feet, genitalia, perineum, major joints, circumferential burns.
10. Fluid calculation from the time of burn, urinary catheter, urine output target.
11. Analgesia, tetanus prophylaxis, wound cover.
12. Severity grade, referral decision and senior informed.
13. In children: consistency of history and burn pattern, and safeguarding concerns.`
        }
      ]
    }
  ],

  keyPoints: [
    `A burned patient is a trauma patient: stop the burning, then assess airway, breathing and circulation before the burn itself, and look for associated injuries`,
    `Only partial thickness and full thickness burns are counted in TBSA; erythema is excluded, and including it is the commonest cause of overestimation`,
    `Use the Lund and Browder chart for children and wherever possible for adults; the rule of nines is a quick adult estimate and the patient's whole hand is about 1% TBSA`,
    `Burn depth is assessed by appearance, blistering, capillary refill and sensation, and it evolves, so reassess at 48–72 hours`,
    `Burns predicted to take longer than about three weeks to heal have a high risk of hypertrophic scarring and should be considered for excision and grafting`,
    `Suspect inhalation injury after an enclosed-space fire, facial burns, soot in the mouth or nose, hoarse voice or stridor, and call an experienced airway doctor early`,
    `Pulse oximetry is falsely normal in carbon monoxide poisoning; give high-flow oxygen and measure carboxyhaemoglobin by co-oximetry`,
    `Fluid formulas are calculated from the time of injury, not the time of arrival, and are only a starting point; start at the ATLS rate (2 mL/kg/%TBSA adults, 3 mL children, 4 mL high-voltage electrical) and titrate to urine output of 0.5–1 mL/kg/hour in adults and 1–1.5 mL/kg/hour in children`,
    `Electrical burns hide deep muscle damage beneath small skin wounds; check the ECG, CK and urine for myoglobin, and watch for compartment syndrome`,
    `Chemical burns continue to damage tissue until the agent is removed; irrigate with copious water for a prolonged period, especially alkalis and eye injuries`,
    `Circumferential full thickness burns need hourly perfusion checks and early senior review for escharotomy`,
    `Every burned child must be assessed for non-accidental injury by comparing the history, the child's development and the burn pattern`,
    `Age, TBSA and inhalation injury are the main predictors of mortality; the revised Baux score adds 17 points for inhalation injury`
  ],

  examTips: [
    `Be able to draw and fill in a Lund and Browder chart and state the age-dependent head and leg values; examiners often ask how a child's proportions differ from an adult's`,
    `Know the clinical features that distinguish superficial partial thickness from deep partial thickness and full thickness burns, especially capillary refill and sensation`,
    `Practise ATLS burn fluid calculations including late presentation: the first half is given in the first 8 hours from the burn, so a delayed patient needs a faster rate`,
    `State the indications for burn unit referral as a list; include special areas, circumferential, electrical, chemical, inhalation, associated trauma, comorbidity and suspected abuse`,
    `When asked about inhalation injury, cover the three components (upper airway thermal, lower airway chemical and systemic CO or cyanide poisoning) and explain why pulse oximetry misleads`,
    `Explain Jackson's zones and link the zone of stasis to the importance of adequate resuscitation and prevention of burn wound conversion`,
    `Quote the revised Baux formula correctly and acknowledge its limits in a resource-limited setting`
  ],

  clinicalPearls: [
    `The patient's hand, not yours, is about 1% of their body surface; in a small child your hand may be three times larger than theirs`,
    `A burn that blanches and refills briskly will usually heal within two weeks; fixed, non-blanching red staining means the capillaries are thrombosed and the burn is deep`,
    `Clean off palm oil, toothpaste and herbal pastes before you judge depth; they can make a superficial burn look deep and a deep burn look superficial`,
    `Hoarseness in a burned patient is an early warning; the airway is easiest to secure before oedema peaks, and oedema worsens with resuscitation fluid`,
    `A confused burned patient is hypoxic, poisoned, head-injured or shocked; the burn itself does not cause early confusion`,
    `Small entry and exit wounds after a high-voltage injury may hide a dead forearm compartment; dark urine and a rising CK are the clues`,
    `Remove rings and bangles from burned limbs immediately; once the fingers swell they become tourniquets`,
    `A normal carboxyhaemoglobin several hours after the fire, after oxygen in the ambulance, does not mean there was no carbon monoxide poisoning`
  ],

  commonMistakes: [
    `Including simple erythema in the TBSA, leading to overestimation and fluid overload`,
    `Calculating the fluid timetable from the time of arrival instead of the time of the burn, so a delayed patient is under-resuscitated`,
    `Using adult rule of nines proportions in a child, underestimating head burns and overestimating leg burns`,
    `Being reassured by a normal pulse oximeter reading in a patient from an enclosed-space fire`,
    `Failing to turn the patient and missing burns of the back, buttocks and posterior legs`,
    `Treating an electrical burn by its skin area alone and missing rhabdomyolysis, arrhythmia or compartment syndrome`,
    `Using ice or prolonged cold water on large burns, especially in children, causing hypothermia and deepening the burn`,
    `Accepting an inconsistent history in a burned child without considering non-accidental injury`,
    `Recording a single depth for the whole burn and never reassessing it, so deep areas are dressed for weeks instead of being grafted`
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018. Chapter on Thermal Injuries.`,
    `Herndon DN, editor. Total Burn Care. 5th ed. Edinburgh: Elsevier; 2018.`,
    `ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953–1021.`,
    `American Burn Association. Guidelines for Burn Patient Referral: Advice on Transfer and Consultation. Chicago: American Burn Association; 2022.`,
    `Australian and New Zealand Burn Association. Emergency Management of Severe Burns (EMSB) Course Manual. Latest edition. Albany Creek: ANZBA.`,
    `Hettiaratchy S, Papini R. Initial management of a major burn: II, assessment and resuscitation. BMJ. 2004;329(7457):101–103.`,
    `Lund CC, Browder NC. The estimation of areas of burns. Surgery, Gynecology and Obstetrics. 1944;79:352–358.`,
    `Jackson DM. The diagnosis of the depth of burning. British Journal of Surgery. 1953;40(164):588–596.`,
    `Tobiasen J, Hiebert JM, Edlich RF. The abbreviated burn severity index. Annals of Emergency Medicine. 1982;11(5):260–262.`,
    `Osler T, Glance LG, Hosmer DW. Simplified estimates of the probability of death after burn injuries: extending and updating the Baux score. Journal of Trauma. 2010;68(3):690–697.`,
    `World Health Organization. Burns: fact sheet. Geneva: WHO.`,
    `National Network for Burn Care (England and Wales). National Burn Care Referral Guidance. 2012.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 30-year-old man was burned when a kerosene stove exploded in his kitchen. On his anterior chest there is a 10 cm area of red, dry, painful skin without blisters. His right forearm has large blisters with a pink, moist base that blanches briskly and is exquisitely painful. How should these two areas be handled when calculating his TBSA?`,
      options: [
        `Include both areas, because all burned skin loses fluid`,
        `Include only the chest, because blistered skin will heal quickly`,
        `Include only the forearm, because erythema without blisters is excluded from TBSA`,
        `Exclude both areas, because neither is full thickness`,
        `Include the chest at half its area and the forearm at its full area`
      ],
      correctAnswer: 2,
      explanation: `The red, dry, painful chest skin without blisters is an epidermal (first degree) burn, which does not cause significant fluid loss and is never counted in TBSA. The blistered, moist, blanching forearm is a superficial partial thickness burn, which is counted. Including erythema is the commonest cause of TBSA overestimation and over-resuscitation. Partial thickness burns are counted even though they heal, so excluding both is wrong, and there is no half-weighting rule.`
    },
    {
      id: 'q2',
      question: `A 2-year-old girl pulled a pot of hot water off a low stove. Her whole head and neck and her anterior trunk are burned with blistered, moist, blanching skin. Which method of estimating her TBSA is most appropriate?`,
      options: [
        `A Lund and Browder chart, which adjusts head and leg values for age`,
        `The adult rule of nines, which is accurate in children over one year`,
        `The examiner's palm, counting each palm as 1%`,
        `Doubling the adult rule of nines values for the head`,
        `Estimating by eye and rounding up to allow for error`
      ],
      correctAnswer: 0,
      explanation: `Children have proportionally larger heads and smaller legs, so the adult rule of nines underestimates head burns and overestimates leg burns. The Lund and Browder chart adjusts the head, thigh and lower leg values for age and is the most accurate standard method in children. The hand method uses the patient's hand, not the examiner's, which would greatly overestimate in a small child. Doubling the head value is not a recognised method, and rounding up causes over-resuscitation.`
    },
    {
      id: 'q3',
      question: `A 70 kg man has a 30% TBSA partial and full thickness flame burn sustained at 08:00. He arrives at your emergency department at 11:00, having received no fluids. Your unit uses the ATLS 10th edition rate of 2 mL/kg/%TBSA for adult thermal burns. What rate of Ringer's lactate should be given until 16:00?`,
      options: [
        `263 mL/hour`,
        `175 mL/hour`,
        `131 mL/hour`,
        `420 mL/hour`,
        `840 mL/hour`
      ],
      correctAnswer: 3,
      explanation: `The 24-hour total is 2 × 70 × 30 = 4,200 mL, of which half (2,100 mL) is due in the first 8 hours from the burn, that is by 16:00. He arrived 3 hours late with nothing given, so 2,100 mL must be given in 5 hours, 420 mL/hour. The figure of 263 mL/hour assumes the clock starts on arrival, the commonest error. 131 mL/hour is the second-period rate, 175 mL/hour simply divides the total by 24 hours, and 840 mL/hour is the historical Parkland 4 mL figure, now replaced for adult thermal burns.`
    },
    {
      id: 'q4',
      question: `A 35-year-old woman was rescued from a burning room in her house after about ten minutes. She has burns of the face, soot in the nostrils and a hoarse voice. Her oxygen saturation on air is 99% and she is talking in full sentences. What is the most appropriate next step?`,
      options: [
        `Reassure her because her saturation is normal, and admit to the general ward`,
        `Give high-flow oxygen by non-rebreathing mask and arrange urgent senior anaesthetic assessment of her airway`,
        `Request a chest radiograph and decide on airway management according to the result`,
        `Give nebulised salbutamol and review in four hours`,
        `Give intravenous dexamethasone to prevent airway oedema and observe on the ward`
      ],
      correctAnswer: 1,
      explanation: `Enclosed-space fire, facial burns, soot and hoarseness indicate inhalation injury, and hoarseness is an early warning of upper airway oedema that will worsen with resuscitation fluid. She needs high-flow oxygen (which also treats possible carbon monoxide poisoning) and early review by an experienced airway doctor while intubation is still easy. Saturation is unreliable with carboxyhaemoglobin, and the chest radiograph is often normal early. Steroids are not recommended for burn airway oedema, and waiting four hours risks losing the airway.`
    },
    {
      id: 'q5',
      question: `A 40-year-old man is brought from a burning shop. He is confused and drowsy. His pulse oximeter reads 98% on air. He has 15% TBSA superficial partial thickness burns. What is the most likely explanation for his saturation reading?`,
      options: [
        `He has no significant hypoxia, so his confusion must be due to alcohol`,
        `Burn shock has caused peripheral vasodilatation and a falsely high reading`,
        `Cyanide poisoning raises the oxygen saturation measured by pulse oximetry`,
        `The burn has increased his haemoglobin concentration, improving oxygen delivery`,
        `Standard pulse oximeters read carboxyhaemoglobin as oxyhaemoglobin, so the reading is falsely reassuring`
      ],
      correctAnswer: 4,
      explanation: `Carbon monoxide binds haemoglobin to form carboxyhaemoglobin, which conventional pulse oximeters cannot distinguish from oxyhaemoglobin, so saturation appears normal while tissue oxygen delivery is severely impaired. Confusion after an enclosed-space fire should be treated as carbon monoxide or cyanide poisoning, with 100% oxygen and co-oximetry. Attributing confusion to alcohol is dangerous. Cyanide does not falsely raise saturation readings, burn shock causes vasoconstriction rather than vasodilatation, and haemoconcentration does not explain confusion.`
    },
    {
      id: 'q6',
      question: `On day three after a scald, a 25-year-old woman's thigh burn shows a mottled red base that does not blanch on pressure, dull sensation to pinprick and absent hair follicle resistance to pulling. What is the best description and management plan?`,
      options: [
        `Deep partial thickness burn, unlikely to heal within three weeks; plan early excision and grafting`,
        `Superficial partial thickness burn; dress and expect healing within two weeks`,
        `Epidermal burn; apply moisturiser and discharge`,
        `Full thickness burn that will heal by contraction with dressings alone`,
        `Infected superficial burn needing systemic antibiotics only`
      ],
      correctAnswer: 0,
      explanation: `Fixed, non-blanching mottled staining indicates thrombosed dermal capillaries; reduced sensation and loose hairs show that deep dermal nerves and follicles are damaged. This is a deep partial thickness burn, which is unlikely to heal within three weeks and carries a high risk of hypertrophic scarring, so early excision and grafting is preferred. Superficial partial thickness burns blanch briskly and are very painful. Full thickness burns are insensate and do not heal satisfactorily by contraction, and nothing suggests infection.`
    },
    {
      id: 'q7',
      question: `A 28-year-old electrician touched an 11,000-volt line. He has a small charred wound on the right palm and another on the left foot. His TBSA is less than 2%. His urine is dark brown and positive for blood on dipstick. Which statement best describes his assessment?`,
      options: [
        `His small TBSA means he can be discharged after dressing the wounds`,
        `Fluid should be calculated strictly by the adult thermal rate of 2 mL/kg using 2% TBSA`,
        `He probably has deep muscle injury with rhabdomyolysis, needs ECG monitoring, CK, a higher urine output target and compartment checks`,
        `The dark urine is due to dehydration and will clear with oral fluids`,
        `Low-voltage protocols apply because the skin wounds are small`
      ],
      correctAnswer: 2,
      explanation: `High-voltage current heats deep tissues next to bone, so small entry and exit wounds can hide extensive muscle necrosis. Dark urine positive for blood suggests myoglobinuria. He needs cardiac monitoring, ECG, creatine kinase, fluid titrated to a higher urine output of about 1–1.5 mL/kg/hour, and serial compartment examination. TBSA-based formulas underestimate requirements, discharge is unsafe, and the voltage, not the skin area, defines this as a high-voltage injury.`
    },
    {
      id: 'q8',
      question: `A 45-year-old labourer spilled caustic soda solution on both forearms 10 minutes ago at a factory. He is in severe pain. What is the most appropriate first step?`,
      options: [
        `Apply a dilute acid such as vinegar to neutralise the alkali`,
        `Cover the area with dry dressings and transfer to the burn unit`,
        `Apply silver sulfadiazine cream immediately`,
        `Wait for a toxicology opinion before treatment`,
        `Remove contaminated clothing and irrigate with copious running water for a prolonged period`
      ],
      correctAnswer: 4,
      explanation: `Chemical burns continue to damage tissue for as long as the agent remains in contact, and alkalis cause liquefaction necrosis and penetrate deeply. The first priority after personal protection is removing contaminated clothing and prolonged copious irrigation, often for an hour or more, checking pH if possible. Neutralising with an acid generates heat and worsens injury. Dry dressings and creams trap the chemical, and waiting for expert advice delays the single most effective treatment.`
    },
    {
      id: 'q9',
      question: `A 60 kg woman has deep circumferential burns of the whole left upper limb. Six hours after admission she complains of increasing pain and numbness in the hand. The fingers are cool and capillary refill in the unburned nail beds is delayed. What is the most appropriate action?`,
      options: [
        `Increase her morphine and reassess in the morning`,
        `Elevate the limb, document the findings and call the senior surgical team urgently for escharotomy`,
        `Apply a tighter compression bandage to reduce the swelling`,
        `Reduce the intravenous fluid rate to limit oedema`,
        `Request a duplex scan the next day before deciding`
      ],
      correctAnswer: 1,
      explanation: `Inelastic circumferential eschar acts as a tourniquet as oedema develops beneath it, typically over the first 6–12 hours. Increasing pain, numbness, cool fingers and delayed distal refill indicate compromised perfusion, which needs urgent escharotomy by an experienced surgeon, with elevation in the meantime. Analgesia alone masks progression. Compression worsens ischaemia. Cutting fluids risks under-resuscitation and does not relieve the constriction, and waiting until the next day risks irreversible muscle and nerve damage.`
    },
    {
      id: 'q10',
      question: `A 3-year-old boy is brought with burns to both feet and ankles. The burns are of uniform depth with a sharp horizontal line of demarcation at mid-shin and no splash marks. The mother says he stepped into a bucket of hot water. Which feature is most concerning for non-accidental injury?`,
      options: [
        `The burns are partial thickness rather than full thickness`,
        `The child is younger than five years`,
        `The burns involve the lower limbs`,
        `The symmetrical, sharply demarcated stocking pattern without splash marks`,
        `Hot water was the reported cause`
      ],
      correctAnswer: 3,
      explanation: `Forced immersion produces symmetrical glove or stocking burns with a sharp, uniform line of demarcation and no splash marks, because the limb is held still in the liquid. A child who steps in accidentally withdraws at once and usually has asymmetrical burns with splash marks. Age under five, lower limb involvement and hot water scalds are all common in accidental burns. Depth alone does not distinguish accident from abuse; the pattern and history do.`
    },
    {
      id: 'q11',
      question: `A 50-year-old man has flame burns to the entire right lower limb and the entire anterior trunk, all partial or full thickness. Using the adult rule of nines, what is his TBSA?`,
      options: [
        `27%`,
        `36%`,
        `45%`,
        `18%`,
        `54%`
      ],
      correctAnswer: 1,
      explanation: `In the adult rule of nines each lower limb is 18% and the anterior trunk is 18%, giving 36% in total. A figure of 27% results from wrongly counting the lower limb as 9%, which is the value for an upper limb. 45% would add an extra 9% that is not burned. 18% counts only one of the two regions, and 54% double-counts the trunk by adding the posterior trunk as well.`
    },
    {
      id: 'q12',
      question: `A 22-year-old woman has scattered small partial thickness scalds over her trunk and arms that do not fill any region of the rule of nines. What is the most practical way to estimate her TBSA?`,
      options: [
        `Use the examiner's palm, each palm counting as 1%`,
        `Assign each affected region its full rule of nines value`,
        `Measure each burn with a ruler and add the areas`,
        `Assume 10% TBSA for any patchy burn`,
        `Use the patient's own hand, palm and fingers together being about 1% of her body surface`
      ],
      correctAnswer: 4,
      explanation: `For small or scattered burns, the patient's own hand including fingers approximates 1% TBSA (strictly about 0.8% in adults) and is the most practical method. The examiner's hand may be a different size and introduces error. Assigning full regional values to patchy burns grossly overestimates the area. Measuring with a ruler is impractical without a conversion to body surface area, and assuming a fixed figure is not a valid estimate.`
    },
    {
      id: 'q13',
      question: `A 65-year-old man with a 30% TBSA burn is receiving ATLS-formula resuscitation. Over the past two hours his urine output has been 15 mL/hour (weight 75 kg). He is alert, with a pulse of 110/min and blood pressure 118/72 mmHg. What is the most appropriate action?`,
      options: [
        `Increase the crystalloid infusion rate by about a third and reassess urine output hourly`,
        `Give intravenous furosemide to increase the urine output`,
        `Continue the current rate because the formula volume is already being given`,
        `Stop the infusion and switch to oral fluids`,
        `Give a 2 litre bolus of normal saline over 15 minutes`
      ],
      correctAnswer: 0,
      explanation: `The target urine output in an adult is about 0.5 mL/kg/hour, about 37 mL/hour for 75 kg. Two hours below target with tachycardia indicate under-resuscitation, so the infusion rate should be increased, commonly by about a third, and urine reassessed hourly. The formula is only a starting estimate, so continuing unchanged is wrong. Diuretics mask hypovolaemia, stopping intravenous fluid is unsafe, and large rapid boluses are reserved for shock and contribute to fluid creep.`
    },
    {
      id: 'q14',
      question: `A 45-year-old man has a 40% TBSA flame burn and smoke inhalation injury. According to the revised Baux score, which value is correct?`,
      options: [
        `85`,
        `45`,
        `125`,
        `102`,
        `57`
      ],
      correctAnswer: 3,
      explanation: `The revised Baux score is age plus %TBSA plus 17 if inhalation injury is present: 45 + 40 + 17 = 102. The value of 85 is the original Baux score, which omits inhalation injury. 57 wrongly adds 17 to the age only, 45 is the age alone, and 125 adds an incorrect weighting. The score supports discussion of prognosis but was derived in well-resourced centres and must be interpreted with local outcomes and senior input.`
    },
    {
      id: 'q15',
      question: `A 10-month-old infant has a 12% TBSA scald. He is receiving resuscitation fluid with Ringer's lactate. Four hours later he is irritable and sweaty, with a capillary blood glucose of 2.4 mmol/L. What was the most likely omission in his fluid plan?`,
      options: [
        `He should have received colloid instead of crystalloid`,
        `His TBSA should have been calculated with the rule of nines`,
        `He needed maintenance fluid containing glucose in addition to resuscitation fluid`,
        `He needed a higher urine output target of 3 mL/kg/hour`,
        `Resuscitation should not have started below 20% TBSA`
      ],
      correctAnswer: 2,
      explanation: `Infants have small glycogen stores and become hypoglycaemic during burn resuscitation unless they also receive maintenance fluid containing glucose alongside the resuscitation crystalloid, with glucose monitoring. Colloid would not prevent hypoglycaemia. The rule of nines is inaccurate in infants and the Lund and Browder chart should be used. The target urine output for children under 30 kg is about 1 mL/kg/hour, and children need formal resuscitation from about 10% TBSA, not 20%.`
    },
    {
      id: 'q16',
      question: `A 4-year-old girl had a 6% TBSA superficial partial thickness scald three days ago and was managed as an outpatient. She now has fever of 39.5 °C, a diffuse red rash, vomiting, diarrhoea and is lethargic. The burn itself looks clean. What is the most likely diagnosis?`,
      options: [
        `Normal post-burn inflammatory response`,
        `Allergic reaction to the dressing`,
        `Viral gastroenteritis unrelated to the burn`,
        `Toxic shock syndrome`,
        `Conversion of the burn to full thickness`
      ],
      correctAnswer: 3,
      explanation: `Toxic shock syndrome can follow even small burns in young children, typically a few days after injury, with high fever, rash, diarrhoea, vomiting and lethargy, often while the wound looks unremarkable. It progresses rapidly to shock and needs urgent resuscitation, antibiotics and senior input. A normal inflammatory response does not cause this systemic picture, dressing allergy causes local changes, gastroenteritis would be a dangerous assumption, and depth conversion does not cause rash and shock.`
    },
    {
      id: 'q17',
      question: `A house officer is asked why burn depth in the first 48 hours may be underestimated. Which explanation is most accurate?`,
      options: [
        `Tissue in the zone of stasis may die over 24–72 hours, especially with under-resuscitation or infection`,
        `The zone of coagulation recovers and then becomes necrotic again`,
        `The zone of hyperaemia always becomes full thickness`,
        `Burns become deeper because oedema fluid is acidic`,
        `Capillary refill always improves as the burn heals`
      ],
      correctAnswer: 0,
      explanation: `Jackson's zone of stasis surrounds the dead zone of coagulation and contains initially viable tissue with poor perfusion. It may recover or progress to necrosis over 24–72 hours, influenced by resuscitation, infection, oedema and pressure, which is why depth should be reassessed at 48–72 hours. The coagulation zone is irreversibly dead from the start, the hyperaemia zone usually recovers, and acidity of oedema fluid is not the mechanism. Capillary refill may deteriorate, not always improve.`
    },
    {
      id: 'q18',
      question: `A 32-year-old woman at 30 weeks' gestation has a 25% TBSA flame burn after a domestic gas cylinder fire. She is talking and her blood pressure is 110/70 mmHg. In addition to standard burn resuscitation, which measure is most important?`,
      options: [
        `Nurse her flat on her back to make fetal monitoring easier`,
        `Restrict fluids to avoid fetal pulmonary oedema`,
        `Nurse her with a left lateral tilt and involve the obstetric team early`,
        `Give oxygen only if her saturation falls below 92%`,
        `Arrange immediate caesarean section`
      ],
      correctAnswer: 2,
      explanation: `After about 20 weeks the gravid uterus compresses the inferior vena cava and aorta in the supine position, reducing cardiac output, so left lateral tilt or uterine displacement is essential, with early obstetric involvement. Fetal outcome depends on maternal oxygenation and perfusion, so fluids should not be restricted. Oxygen should be given generously because carbon monoxide affects fetal haemoglobin strongly and saturation is unreliable. Immediate caesarean section is not indicated in a stable mother.`
    },
    {
      id: 'q19',
      question: `A 35-year-old man is brought to a general hospital with a 10% TBSA burn involving full thickness burns of the dorsum of both hands. He is otherwise well. What is the most appropriate disposition?`,
      options: [
        `Discharge with dressings because the TBSA is only 10%`,
        `Admit to the general surgical ward with no specialist input`,
        `Treat as a minor burn with weekly outpatient review`,
        `Start formal intravenous resuscitation and discharge after 24 hours`,
        `Refer to a burn or plastic surgery service because hand burns and full thickness burns meet referral criteria`
      ],
      correctAnswer: 4,
      explanation: `Burns of the hands, face, feet, genitalia, perineum and major joints, and any full thickness burn, meet referral criteria regardless of TBSA, because they need specialist surgery and therapy to preserve function. Deep dorsal hand burns usually need early excision and grafting with hand therapy to prevent contractures. Discharge or weekly outpatient review risks permanent disability. Ward admission without specialist input misses the main issue, and a 10% adult burn does not usually need formal intravenous resuscitation.`
    },
    {
      id: 'q20',
      question: `A 50-year-old man is rescued from a burning bus. He has 20% TBSA burns, is drowsy with a GCS of 11, and has a lactate of 11 mmol/L that does not fall after an hour of 100% oxygen and adequate fluids. His blood pressure is 85/50 mmHg. What additional diagnosis should be considered most urgently?`,
      options: [
        `Simple burn shock requiring a larger fluid bolus only`,
        `Cyanide poisoning, for which hydroxocobalamin should be considered`,
        `Diabetic ketoacidosis`,
        `Opioid overdose from prehospital analgesia`,
        `Alcohol intoxication`
      ],
      correctAnswer: 1,
      explanation: `Burning plastics and foam in vehicles release hydrogen cyanide, which blocks cellular respiration. Altered consciousness, hypotension and a severe lactic acidosis that persists despite adequate oxygen and fluids strongly suggest cyanide poisoning, and hydroxocobalamin is the antidote favoured in many guidelines. Burn shock at this size usually responds to resuscitation, and a lactate this high this early is out of proportion. Opioid overdose and alcohol do not explain the acidosis, and ketoacidosis needs supporting evidence.`
    },
    {
      id: 'q21',
      question: `A 26-year-old woman arrives two hours after a scald to her legs. Her family applied palm oil and a herbal paste. The wounds are covered with a dark brown layer, making the skin colour impossible to judge. What should you do before recording burn depth?`,
      options: [
        `Record all the covered areas as full thickness to be safe`,
        `Leave the applications in place, as removing them is painful`,
        `Record the depth as indeterminate and never reassess`,
        `Apply silver sulfadiazine over the paste and assess at the next dressing change`,
        `Give analgesia and gently clean off the applied substances with water or saline, then assess depth and extent`
      ],
      correctAnswer: 4,
      explanation: `Traditional applications obscure colour, capillary refill and blistering, increase infection risk and may cause further injury, so they should be gently removed with water or saline after adequate analgesia before depth and extent are assessed. Recording all areas as full thickness leads to errors in TBSA, fluid calculation and surgical planning. Leaving the substances or covering them with cream prevents accurate assessment, and depth should always be reassessed as the burn evolves.`
    },
    {
      id: 'q22',
      question: `A 5-year-old boy has partial thickness burns covering the whole of his head, front and back, with the neck spared. Using the Lund and Browder chart, approximately what percentage of his body surface does this represent?`,
      options: [
        `7%`,
        `9%`,
        `13%`,
        `19%`,
        `4.5%`
      ],
      correctAnswer: 2,
      explanation: `In the Lund and Browder chart, each half of the head at 5 years is 6.5%, so the whole head is about 13%. The figure of 9% is the adult rule of nines value and underestimates a child's head. 7% is the adult Lund and Browder value. 19% applies at birth, and 4.5% is the half-head value at fifteen years. The child's head proportion falls with age while the legs increase.`
    },
    {
      id: 'q23',
      question: `A 38-year-old man fell into a cooking fire during a seizure. He has a deep burn of the left forearm. Which clinical finding most strongly suggests the burn is full thickness?`,
      options: [
        `Large, fluid-filled blisters with a pink base`,
        `A white, leathery, insensate surface with visible thrombosed vessels`,
        `Brisk capillary refill after pressure`,
        `Severe pain to light touch`,
        `Bright red, moist, weeping surface`
      ],
      correctAnswer: 1,
      explanation: `Full thickness burns destroy the whole dermis including nerve endings and capillaries, producing a white, waxy or leathery surface that is insensate and may show thrombosed vessels. Blisters with a pink base, brisk capillary refill, severe pain to touch and a red, moist, weeping surface all indicate surviving dermal capillaries and nerves, which are features of superficial partial thickness burns. Burns in patients who fall into fires during seizures are often deep because of prolonged contact.`
    },
    {
      id: 'q24',
      question: `A 30-year-old man with a 50% TBSA flame burn and suspected inhalation injury needs transfer by road for four hours to a specialist burn unit. He is currently talking but has a hoarse voice and increasing facial swelling. What is the most important step before transfer?`,
      options: [
        `Secure the airway by intubation before departure, performed by an experienced clinician`,
        `Transfer immediately to save time and intubate on arrival`,
        `Give intravenous steroids and transfer without intubation`,
        `Withhold intravenous fluids during transfer to reduce airway swelling`,
        `Send the patient with a nurse and an oxygen cylinder only`
      ],
      correctAnswer: 0,
      explanation: `A large burn with signs of inhalation injury and progressive facial swelling will develop worsening airway oedema during resuscitation, and a moving ambulance is the worst place to manage an obstructed airway. Securing the airway with an uncut tube before departure is safest. Transferring first risks losing the airway en route. Steroids do not prevent burn airway oedema. Withholding fluid causes burn shock, and sending him without airway protection and a prepared team is unsafe.`
    },
    {
      id: 'q25',
      question: `A 20-year-old woman has a 12% TBSA scald of the back. On day ten, about one third of the area remains raw with a pale base and few islands of epithelium. The rest has healed. What is the most appropriate plan for the unhealed area?`,
      options: [
        `Continue dressings for as long as it takes, since all partial thickness burns heal eventually`,
        `Start systemic antibiotics and continue dressings`,
        `Apply pressure garments now to prevent scarring`,
        `Arrange excision and split-thickness skin grafting, because it is unlikely to heal within three weeks`,
        `Discharge and review in six weeks`
      ],
      correctAnswer: 3,
      explanation: `A burn with a pale base and few epithelial islands at day ten is deep dermal and is unlikely to heal within three weeks, which carries a high risk of hypertrophic scarring. Excision and grafting gives a better result than prolonged dressings. Many deep partial thickness burns heal only very slowly, with poor scars. Antibiotics are not indicated without signs of infection, pressure garments are used after healing, and delaying review for six weeks invites infection and contracture.`
    }
  ]
};

export default article;
