import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Burn Wound Management, Excision and Wound Closure',
  overview: `The burn wound is the engine of almost every problem a burned patient faces. While it remains open it loses heat, water, protein and blood; it is colonised and then invaded by bacteria; it drives the hypermetabolic and inflammatory response that wastes muscle and suppresses immunity; and, if it is left to heal slowly by secondary intention, it produces hypertrophic scar and contracture that may cripple a hand, close an eyelid or tether a child's neck for life. Fluid resuscitation keeps the patient alive in the first 48 hours, but it is the closure of the wound that ends the illness. The surgeon's central question in every burn after resuscitation is therefore simple to state and difficult to answer: which parts of this wound will heal on their own within about three weeks, and which must be removed and replaced?

Before the 1970s most deep burns were treated by waiting for the eschar to separate under topical antimicrobials, a process that took weeks, was punctuated by sepsis and left heavy scarring. Janzekovic in Maribor described tangential excision and immediate grafting of deep dermal burns in 1970, and Burke, Tompkins and colleagues in Boston later showed that prompt excision formed part of a system that reduced burn mortality. Today early excision and grafting is the standard of care for deep dermal and full thickness burns wherever the patient can safely tolerate surgery and wherever blood, theatre time and skilled staff allow it. The modern toolkit has grown to include hydrosurgical and enzymatic debridement, dermal substitutes, widely expanded autograft techniques and cultured or sprayed epidermal cells.

In Nigeria and across West Africa the burn wound is usually managed under constraints that textbooks written elsewhere seldom address: late presentation after home remedies such as raw egg, palm oil, toothpaste or herbal pastes have been applied; patients who arrive days after injury with established infection; a limited and sometimes erratic supply of blood; few dedicated burns intensive care beds; and no ready access to allograft or commercial skin substitutes. Mass casualty events from petrol tanker crashes, pipeline fires, illegal fuel storage and domestic kerosene or gas cylinder explosions bring large numbers of severely burned patients to hospital at once. The principles in this lecture remain valid in such settings, but their application must be planned around what is actually available.

This lecture covers the definitions and epidemiology of burn wounds, the anatomy of skin and the pathophysiology of the burn wound, assessment of depth and extent, first aid and initial wound care, topical antimicrobials and dressings, escharotomy and fasciotomy, the timing and planning of excision, the techniques of excision and haemostasis, wound closure with autograft, temporary and permanent skin substitutes, donor site care, postoperative management and special areas, the complications of the burn wound and of its surgery, and the needs of children, older adults and pregnant women. A final section addresses safe practice in resource-limited settings. The Part I examiner expects you to explain why each step is taken, not only to list the steps, and the self-assessment questions are written to test that judgement.`,
  learningObjectives: [
    "Describe the structure of skin and the zones of injury in a burn wound, and explain how the zone of stasis can be saved or lost",
    "Classify burns by depth and estimate total body surface area accurately in adults and children, recognising the common errors",
    "Outline first aid, initial wound care and the choice of topical antimicrobial or dressing for each depth of burn",
    "State the indications for and technique of escharotomy and fasciotomy",
    "Explain the rationale, timing and planning of early excision, and compare tangential, fascial, hydrosurgical and enzymatic debridement",
    "Plan blood loss control and transfusion for burn excision, including the use of tumescent infiltration and tourniquets",
    "Compare split and full thickness grafts, meshing and expansion techniques, and the biology of graft take",
    "Describe the roles of allograft, xenograft, amnion, dermal substitutes and cultured or sprayed epidermal cells",
    "Manage donor sites, recognise graft failure and burn wound infection, and prevent late scar complications",
    "Adapt burn wound management to children, older adults, pregnant women and resource-limited settings"
  ],
  sections: [
    {
      title: 'Definitions and Scope',
      content: `A **burn** is an injury to the skin or other organic tissue caused primarily by heat, or by radiation, radioactivity, electricity, friction or contact with chemicals. The World Health Organization definition is broad on purpose, because the wound behaves in broadly similar ways whatever the agent, although each agent has its own peculiarities. Inhalation injury, though it is a burn of the airway, is managed differently and is considered only where it affects decisions about the skin wound.

The **burn wound** is the area of skin and underlying tissue damaged by the injury. **Eschar** is the dead, coagulated tissue of a deep burn; it is leathery, insensate and adherent, and it becomes the culture medium for bacteria. **Debridement** is the removal of dead or devitalised tissue by any means, while **excision** is its surgical removal with a knife, dermatome or hydrosurgical device. **Wound closure** means restoration of an intact epithelial barrier, whether by spontaneous healing, autograft, or a combination of a dermal replacement and epidermal cover. **Wound coverage** with a temporary material such as allograft is not closure, because the material will be rejected or removed.

### Key terms used in this lecture

| Term | Meaning |
|---|---|
| Early excision | Excision within roughly the first 5 days after injury, often within 72 hours |
| Delayed excision | Excision after spontaneous eschar separation has begun, usually after the second week |
| Tangential excision | Sequential shaving of burned tissue until a viable bleeding bed is reached |
| Fascial excision | Removal of skin and all subcutaneous fat down to the deep fascia |
| Autograft | The patient's own skin, the only permanent epidermal replacement |
| Allograft | Skin from another human (usually a cadaveric donor); temporary cover |
| Xenograft | Skin from another species, usually pig; temporary cover |
| Dermal substitute | A biological or synthetic matrix that becomes a vascularised neodermis |
| Graft take | Adherence and revascularisation of a graft so that it survives |

The scope of burn wound management therefore runs from the first minutes after injury, when correct cooling can reduce the final depth, to the scar clinic many months later. The surgeon must think of the wound as evolving: a burn that looks superficial dermal on the first day may declare itself as deep dermal by the third day, especially if the patient is underresuscitated, hypothermic or infected.`
    },
    {
      title: 'Epidemiology and Burden in West Africa',
      content: `The World Health Organization estimates that burns cause around 180,000 deaths every year, and that the great majority occur in low and middle income countries, with the highest rates in Africa and South East Asia. Non-fatal burns are a leading cause of morbidity, prolonged hospital stay, disfigurement and disability, and they carry stigma that can exclude survivors from school, work and marriage. Women, children and the poor are disproportionately affected because of cooking practices, crowded housing, open flames and the use of unsafe fuels.

In Nigeria, hospital series from teaching hospitals across the country consistently report a similar pattern, although precise national incidence figures are not available because there is no national burn registry. Children under five years are most often injured by scalds from hot water, tea, soup or pap, and by contact with cooking pots. Adults are most often injured by flame, typically from kerosene or petrol, including explosions of adulterated kerosene, petrol stored indoors in containers, cooking gas cylinder explosions and fires during electricity generator refuelling. Petrol tanker crashes and pipeline fires have repeatedly produced mass casualty incidents in Nigeria with very large numbers of deaths, and the survivors often have extensive deep flame burns. Chemical assaults with acid occur, typically targeting the face, and electrical burns from domestic wiring and high tension lines are seen in both adults and children. Epilepsy with falls into open fires remains an important cause of deep burns in rural communities.

### Features that shape wound management locally

- Late presentation is common, and many patients arrive after 24–72 hours with dressings of traditional remedies, established colonisation and sometimes invasive infection.
- Self medication and visits to patent medicine stores or traditional healers before hospital presentation delay cooling, resuscitation and referral.
- Out of pocket payment limits the number of operations, dressings and blood units a family can afford, and patients may discharge themselves before grafting is complete.
- Blood banks are often short of stock, and the family is frequently asked to provide donors.
- Allograft banks, commercial skin substitutes and hydrosurgical or enzymatic debriding agents are rarely available.
- Dedicated burns units exist in a limited number of centres, so many burns are treated on general surgical or paediatric wards.

These realities do not change the biology of the wound, but they explain why burn wound sepsis, late contracture and Marjolin's ulcer are seen more often in our practice than in the textbooks, and why prevention through public education and safe fuel policy is as important as surgical skill.`
    },
    {
      title: 'Skin Anatomy and Burn Wound Pathophysiology',
      content: `Skin is the largest organ of the body. It has a surface area of about 1.8 m² in an average adult and about 0.2–0.3 m² in a newborn. Its functions include a barrier to water loss and infection, thermoregulation, sensation, immune surveillance, vitamin D synthesis and social communication. Its thickness varies with site, age and sex: it is thinnest on the eyelids and thickest on the back, palms and soles, and it is thin in infants and in older adults. The same temperature applied for the same time therefore causes a deeper burn in a child or an elderly patient than in a young adult.`,
      subsections: [
        {
          title: 'Layers of the skin that matter in burns',
          content: `The **epidermis** is a stratified squamous keratinising epithelium with no blood vessels. Its basal layer contains the dividing keratinocytes that regenerate it. The **dermis** beneath is divided into a thin superficial papillary dermis, with a rich capillary network in the dermal papillae, and a thicker deep reticular dermis of dense collagen and elastin. The dermis is the part of the skin that determines strength, elasticity and resistance to contraction.

The key to burn healing is the **skin appendages**: hair follicles, sebaceous glands and sweat glands. These are lined by epithelium and extend deep into the reticular dermis and in places into the subcutaneous fat. When the epidermis is destroyed, keratinocytes migrate out from the surviving appendages and from the wound edges to resurface the wound. A superficial dermal burn has abundant appendages and heals quickly; a deep dermal burn has few surviving appendages, mainly deep sweat glands and follicles, and heals slowly with a poor quality epithelium and heavy scarring; a full thickness burn has none and can heal only by contraction and ingrowth from the edges.`
        },
        {
          title: "Jackson's zones of injury",
          content: `Jackson described three concentric zones in a burn wound in 1953, and the model remains the foundation of burn wound physiology.

| Zone | Location | Tissue state | Fate |
|---|---|---|---|
| Coagulation | Centre, closest to the heat | Irreversible protein coagulation and cell death | Necrotic; must separate or be excised |
| Stasis | Surrounding the zone of coagulation | Reduced perfusion, microthrombosis, oedema; cells still viable | Salvageable, but can progress to necrosis |
| Hyperaemia | Outermost | Increased perfusion from inflammatory vasodilatation | Recovers fully unless severe sepsis or hypoperfusion supervene |

The zone of stasis is the battleground. Hypovolaemia from inadequate resuscitation, hypothermia, infection, oedema, pressure on the wound and desiccation of an undressed wound all push it towards necrosis, so that the burn deepens over the first 48–72 hours, a process called **burn wound conversion**. Adequate resuscitation, warmth, elevation, a moist wound environment and avoiding further trauma all help to preserve it. This is why the depth of a burn is best judged after the first two to three days and why a burn that is underresuscitated in a peripheral hospital may arrive at the referral centre deeper than it started.`
        },
        {
          title: 'Local and systemic effects of the wound',
          content: `Locally, heat injury releases histamine, prostaglandins, leukotrienes, bradykinin, oxygen free radicals and cytokines. These increase capillary permeability, so that protein rich fluid leaks into the interstitium and oedema forms rapidly in burned and, in larger burns, unburned tissue. Thromboxane promotes vasoconstriction and platelet aggregation in the zone of stasis. Eschar is inelastic; when circumferential, the swelling beneath it raises tissue pressure enough to obstruct venous outflow and then arterial inflow, or to restrict chest wall movement.

When a burn exceeds about 20–30% of total body surface area in an adult, the inflammatory response becomes systemic. The patient develops generalised capillary leak, burn shock, myocardial depression, a hypermetabolic state that may double resting energy expenditure, insulin resistance, muscle protein breakdown, and immunosuppression affecting neutrophil function, cell mediated immunity and the gut barrier. The open wound is the principal source of the inflammatory drive and of infection. Removing the eschar and closing the wound early reduces the bacterial load, shortens the hypermetabolic phase and is the most effective single step towards recovery. The burn wound also loses heat by evaporation of water, so the patient with an open burn cannot maintain body temperature without a warm environment.`
        },
        {
          title: 'Healing of burn wounds and scarring',
          content: `Burn wounds heal through the classic overlapping phases of haemostasis, inflammation, proliferation and remodelling. Superficial dermal burns re-epithelialise from appendages within about 10–14 days with little scarring. Deep dermal burns heal slowly from scattered deep appendages over three weeks or more, and the prolonged inflammation drives fibroblasts to lay down excess, disorganised collagen; the result is hypertrophic scar and contracture.

Deitch and colleagues showed in 1983 that the risk of hypertrophic scarring rises sharply when a burn takes longer than about 21 days to heal, and this observation underlies the most important decision rule in burn wound management: **a burn that will not heal within about three weeks should be excised and grafted**, ideally before it has spent most of those three weeks inflaming. Dark skinned patients have a higher propensity to hypertrophic scar and keloid, which strengthens the case for early decision making in our population.`
        }
      ]
    },
    {
      title: 'Assessing Burn Depth',
      content: `Depth determines whether the wound will heal without surgery. The modern terminology describes superficial (epidermal), superficial partial thickness (superficial dermal), deep partial thickness (deep dermal) and full thickness burns, with some classifications adding a fourth degree for burns involving fat, muscle, tendon or bone. The older system of first, second and third degree burns is still used in many Nigerian case notes and examinations, and you should be able to translate between them.

| Depth | Old term | Tissue involved | Appearance | Blanching and capillary refill | Sensation | Usual healing |
|---|---|---|---|---|---|---|
| Epidermal (superficial) | First degree | Epidermis only | Red, dry, no blisters | Blanches, brisk refill | Painful | 5–7 days, no scar |
| Superficial dermal | Superficial second degree | Epidermis and papillary dermis | Pink, moist, blisters | Blanches, brisk refill | Very painful | 10–14 days, minimal scar |
| Mid dermal | Second degree | Into upper reticular dermis | Dark pink, blisters, mottled | Sluggish refill | Painful | 14–21 days, variable scar |
| Deep dermal | Deep second degree | Deep reticular dermis | Blotchy red or white, fixed staining | No blanching | Reduced, pressure sensation only | Over 21 days, hypertrophic scar likely |
| Full thickness | Third degree | Whole dermis | White, waxy, leathery, brown or charred, thrombosed veins | No refill | Insensate | Only by contraction from edges unless grafted |
| Full thickness plus | Fourth degree | Fat, muscle, tendon or bone | Charred, exposed deep structures | None | Insensate | Needs excision and often flaps or amputation |

Note that pigmented skin may make erythema and blanching hard to see. In dark skin the superficial dermal burn often appears as loss of the epidermis with a pink or pale base, and the full thickness burn may look grey, dark brown or black rather than white. Test capillary refill with firm pressure from a gloved finger or a glass slide, test sensation with a sterile needle, and test whether hairs pull out easily (they do in deep burns, because the follicles are dead).`,
      subsections: [
        {
          title: 'Clinical assessment and its limits',
          content: `Clinical assessment by an experienced burn surgeon is accurate in roughly two thirds to three quarters of cases, and least accurate in the indeterminate middle: the mid dermal and deep dermal burn. Mixed depth burns are the rule, especially in scalds, where the centre of a spill is often deeper than the periphery. The appearance also changes: blisters may not have formed in the first hours, and conversion may deepen a burn over 48–72 hours.

A practical approach is to assess the wound fully after cleaning and deroofing, record a depth map on a Lund and Browder chart, and reassess at 48–72 hours and again at about 10 days. Areas that are clearly full thickness can be scheduled for excision early. Areas that are clearly superficial dermal are dressed and expected to heal. Indeterminate areas are dressed and reviewed; if healing is not well advanced by 10–14 days, so that complete healing by three weeks looks unlikely, they are excised and grafted.`
        },
        {
          title: 'Laser Doppler imaging and other adjuncts',
          content: `**Laser Doppler imaging** measures microvascular perfusion of the dermis and produces a colour map that predicts healing time. It is most accurate when performed between about 48 hours and 5 days after injury, once the early inflammatory changes have settled; before 48 hours it tends to overestimate perfusion. It is recommended in several national burn guidelines as an adjunct to clinical judgement for indeterminate burns, but it is expensive and rarely available in West Africa. Other techniques, including thermography, indocyanine green angiography and punch biopsy with histology, are used in research or selectively. Biopsy is accurate but invasive and gives a result only for the area sampled.

In practice, in most Nigerian centres the decision rests on serial clinical assessment by the same experienced surgeon, supplemented by observation of the rate of healing. That is an acceptable standard provided the surgeon is willing to change the plan as the wound declares itself.`
        }
      ]
    },
    {
      title: 'Estimating the Extent of the Burn',
      content: `Total body surface area (TBSA) burned guides fluid resuscitation, referral, prognosis, nutrition and the scale of surgery. Only partial thickness and full thickness burns are counted; simple erythema is excluded because it does not cause significant fluid loss. Overestimation of small burns and underestimation of large burns are both common, and both have consequences: overestimation leads to fluid overload and unnecessary referral, underestimation to underresuscitation and conversion.

### Methods of estimating TBSA

| Method | How it works | Best use | Pitfalls |
|---|---|---|---|
| Palmar method | The patient's palm including the fingers is about 1% TBSA | Small or scattered burns | Palm without fingers is nearer 0.5%; use the patient's hand, not yours |
| Wallace rule of nines | Head 9%, each upper limb 9%, front of trunk 18%, back of trunk 18%, each lower limb 18%, perineum 1% | Rapid estimate in adults over 14 years | Inaccurate in children; tends to overestimate in obese patients |
| Lund and Browder chart | Age specific percentages for each body part | Most accurate; children and formal documentation | Takes longer; needs a chart |
| Digital and smartphone tools | Drawing on a body template that calculates percentage | Documentation and telemedicine | Accuracy depends on the user |

In children the head is proportionally larger and the lower limbs smaller. In an infant under one year the head and neck account for about 18–19% TBSA and each lower limb about 13–14%. With each year after the first, roughly 1% is lost from the head and gained between the two legs, until adult proportions are reached in adolescence. The Lund and Browder chart allows for this and should be used for all children.

For very large burns it is easier and more accurate to estimate the unburned area and subtract it from 100%. Draw the burn on the chart and add the areas rather than guessing a single figure. Record the date and time and the name of the assessor, and reassess after cleaning, because soot and blistered skin can make the extent hard to judge on arrival.`
    },
    {
      title: 'First Aid and Initial Wound Care',
      content: `Good wound care starts at the scene. The aims of first aid are to stop the burning process, cool the wound, relieve pain, prevent contamination and hypothermia, and get the patient to appropriate care. Every junior resident should be able to give clear first aid advice by telephone and to correct harmful practices on arrival.`,
      subsections: [
        {
          title: 'Stop the burning and cool the wound',
          content: `1. Remove the patient from the source and extinguish flames: stop, drop and roll, or smother with a blanket.
2. Remove clothing and jewellery from the burned area unless they are stuck to the skin; rings must come off before the fingers swell.
3. Cool the burn with cool running tap water at about 8–25 °C for **20 minutes**. The ISBI and the Australian and New Zealand Burn Association recommend this, and there is evidence that cooling is still beneficial when started up to about three hours after injury.
4. Keep the rest of the patient warm. Cool the burn, warm the patient; hypothermia is a real danger in children and in large burns.
5. Cover the burn loosely with clean cling film laid in strips (not wrapped circumferentially) or a clean dry cloth.
6. Give analgesia and seek medical care.

Do not use ice or iced water, which causes vasoconstriction and can deepen the burn and cause hypothermia. Do not apply butter, oil, toothpaste, egg, palm oil, kerosene, herbal mixtures or other traditional remedies, which contaminate the wound, may cause chemical injury and obscure assessment. For chemical burns, irrigate copiously with water for at least 20–30 minutes, and much longer for alkali; brush off dry powders first. For electrical injury, isolate the source before touching the patient.`
        },
        {
          title: 'Assessment in the emergency room',
          content: `Every patient with a significant burn is assessed and resuscitated according to ATLS and EMSB principles: airway with cervical spine control, breathing (looking for inhalation injury and circumferential chest burns), circulation with haemorrhage control and intravenous access, disability, exposure with environmental control, and fluid resuscitation calculated from the time of injury. The wound is examined after the primary survey, not before it. Remember that the burn may not be the only injury: a patient who jumped from a burning building or was in a road crash may have fractures or internal injuries.

The secondary survey includes the history of the mechanism (agent, duration of contact, enclosed space, explosion, time of injury, first aid given), past medical history, allergies, tetanus status and, in children and vulnerable adults, assessment for non-accidental injury. Tetanus prophylaxis is given according to immunisation status. Prophylactic systemic antibiotics are not routinely given for burns, because they do not prevent wound infection and select resistant organisms; they may be considered selectively, for example perioperatively, in heavily contaminated wounds, or in some paediatric scald protocols against toxic shock, depending on local policy.`
        },
        {
          title: 'Cleaning the wound and managing blisters',
          content: `Once the patient is stable and given adequate analgesia, the wound is cleaned with warm saline, water or a mild antiseptic such as dilute chlorhexidine. Loose skin, debris and remnants of traditional remedies are removed. Shave hair in and around the burn, including the scalp in head burns, to allow assessment and dressing.

Blister management is debated. Blister fluid contains inflammatory mediators, and intact blister roofs act as a biological dressing but prevent assessment of the underlying depth. A pragmatic and widely used policy is to deroof large, tense or ruptured blisters and those over joints, to leave small intact blisters (less than about 1–2 cm) alone, and to aspirate rather than deroof palmar blisters where the thick epidermis is a good natural dressing. Once deroofed, the wound bed can be assessed and dressed appropriately.

Adequate analgesia is essential. Opioids such as morphine, given intravenously in small titrated increments (for example 0.05–0.1 mg/kg, repeated to effect with monitoring), are standard for large burns, with paracetamol and, where renal function allows, NSAIDs as adjuncts. Dressing changes in large burns often need procedural sedation or anaesthesia, ketamine being widely used in our setting.`
        }
      ]
    },
    {
      title: 'Topical Antimicrobials and Dressings',
      content: `Choice of topical treatment depends on the depth of the burn, the expected time to healing or surgery, the site, the bacterial burden, cost and availability. The goals differ by depth. For superficial and superficial dermal burns the aim is to provide a moist, protected environment that allows rapid epithelialisation with few painful dressing changes. For deep dermal and full thickness burns awaiting excision the aim is to control the bacterial load in the eschar until the operation. A Cochrane review of dressings for superficial and partial thickness burns (Wasiak and colleagues, 2013) found that silver sulfadiazine was consistently associated with slower healing than several alternative dressings in superficial and partial thickness burns, although the quality of evidence was low.`,
      subsections: [
        {
          title: 'Common topical agents compared',
          content: `| Agent | Spectrum and penetration | Advantages | Disadvantages |
|---|---|---|---|
| Silver sulfadiazine 1% cream | Broad; poor eschar penetration | Cheap, painless, soothing, widely available | Pseudoeschar, may delay epithelialisation, transient leucopenia, avoid in sulphonamide allergy, near term pregnancy and neonates |
| Mafenide acetate cream (11.1% as the acetate, 8.5% as base) or 5% solution | Broad including Pseudomonas; penetrates eschar well | Useful on ear cartilage and in established eschar infection | Painful, carbonic anhydrase inhibition causes metabolic acidosis |
| Silver nitrate 0.5% solution | Broad; poor penetration | Inexpensive, nonallergenic | Black staining, leaches sodium and chloride, rare methaemoglobinaemia, needs frequent soaking |
| Cerium nitrate with silver sulfadiazine | Broad | Hardens eschar into a firm crust; used when excision is delayed | Not widely available |
| Povidone iodine | Broad | Cheap and available | Painful, iodine absorption in large burns, can affect thyroid and renal function |
| Honey (medical grade) | Broad, osmotic and anti-inflammatory | Locally available; moderate quality evidence of faster healing in partial thickness burns | Must be sterile medical grade; sticky; less suited to deep burns |
| Nanocrystalline silver dressings | Broad; sustained silver release | Changed every 3–7 days, fewer painful dressings | Expensive, can cause greyish staining |
| Silver hydrofibre dressings | Broad; absorbs exudate | Can stay on until healed on superficial dermal burns | Expensive |

Silver sulfadiazine is still the most used agent in Nigerian practice because of its cost and availability. Use it intelligently: it is a good choice for deep burns awaiting excision or for contaminated wounds, but on clean superficial dermal burns it forms a creamy pseudoeschar that makes depth assessment harder and may slow healing. Remove the old cream completely at each change. In neonates and young infants (under about two months) and in late pregnancy it is avoided because sulphonamides can displace bilirubin and cause kernicterus. Caution is wise in known G6PD deficiency because of the risk of haemolysis.`
        },
        {
          title: 'Dressings for superficial and dermal burns',
          content: `For superficial dermal burns the ideal dressing keeps the wound moist, stays in place, needs few changes and is affordable. Options include:

- Paraffin gauze or other non-adherent contact layers with absorbent gauze, changed every 2–3 days.
- Biosynthetic dressings such as a silicone and nylon membrane bonded with collagen, or polylactic acid membranes. Applied to a clean, fresh superficial dermal burn, they adhere and are left in place until the burn heals beneath them, which reduces pain and dressing changes in children. They must not be used on contaminated or deep wounds.
- Silver containing foam, hydrofibre or nanocrystalline dressings, left for several days.
- Honey dressings, which are well suited to our setting when sterile medical grade honey is available.
- Amniotic membrane obtained from caesarean deliveries of screened mothers, used in some African centres as a cheap biological dressing for superficial and dermal burns.

Facial burns are usually treated open with frequent cleaning and a bland ointment, because dressings are difficult to keep on the face. Hands are dressed in a way that allows movement, for example with a bag or glove technique, and elevated. The perineum is treated open with frequent cleaning.`
        },
        {
          title: 'Dressing deep burns awaiting surgery',
          content: `Deep dermal and full thickness burns awaiting excision are dressed with an antimicrobial agent that controls colonisation, most commonly silver sulfadiazine changed daily, or a silver dressing changed less often. If excision must be delayed, for example because of an unstable patient, unavailable blood or financial constraints, cerium nitrate with silver sulfadiazine can keep the eschar dry and adherent. Mafenide is useful if invasive Pseudomonas infection develops, because it penetrates eschar.

Whatever agent is chosen, the wound should be inspected at each change for signs of infection: change in colour (dark brown, black or violaceous discolouration), rapid separation of eschar, conversion of a partial thickness area to full thickness, green pigment of Pseudomonas, purulent discharge, and cellulitis of the surrounding skin. Wound swabs identify colonising organisms and guide empirical antibiotic choice but cannot distinguish colonisation from invasion.`
        }
      ]
    },
    {
      title: 'Escharotomy and Fasciotomy',
      content: `Eschar does not stretch. When a deep burn encircles a limb, the neck or the trunk, the oedema that accumulates beneath it during resuscitation raises the pressure in the tissues, first obstructing venous return, then capillary flow and finally arterial inflow. On the chest and abdomen, circumferential eschar restricts ventilation and may cause abdominal compartment syndrome. **Escharotomy** is the incision of the eschar to release this constriction. It is an emergency procedure, usually needed within the first 24–48 hours as oedema builds during resuscitation, and the receiving surgeon must not wait for transfer if the limb or the airway is threatened.`,
      subsections: [
        {
          title: 'Indications for escharotomy',
          content: `- Circumferential or near circumferential deep dermal or full thickness burns of a limb with signs of impaired perfusion: increasing pain, paraesthesia, coolness, tense swelling, delayed capillary refill in the unburned distal skin, or loss of Doppler signals in the palmar arch or digital vessels. Loss of the pulse is a late sign.
- Deep burns of the chest wall, especially circumferential, with rising airway pressures, falling tidal volumes, hypercapnia or visible restriction of chest movement.
- Deep circumferential burns of the neck causing venous congestion or threatening the airway.
- Abdominal wall burns with raised intra-abdominal pressure (measured through the bladder catheter), in combination with other measures.

Prophylactic escharotomy before transfer is sometimes indicated when a long journey is expected and a deep circumferential burn is likely to become constricting, but it should be performed by someone who knows the correct lines, preferably after discussion with the burns centre.`
        },
        {
          title: 'Technique of escharotomy',
          content: `Escharotomy is done at the bedside or in theatre under aseptic conditions. Full thickness eschar is insensate, but the incision extends into partially burned and unburned skin, so analgesia or sedation is needed. Electrocautery reduces bleeding.

1. Mark the lines first. On the limbs use the midaxial (midlateral) lines on the medial and lateral aspects, keeping the limb in the anatomical position.
2. Incise through the full depth of the eschar until the subcutaneous fat bulges into the wound and the edges spring apart. Do not go through the deep fascia unless a fasciotomy is intended.
3. Extend the incision along the whole length of the deep burn and about 1 cm onto unburned skin at each end.
4. In the upper limb, avoid the ulnar nerve at the medial epicondyle by passing anterior to it; in the lower limb, avoid the common peroneal nerve at the neck of the fibula.
5. In the hand, use dorsal incisions between the metacarpals over the interosseous spaces, and midaxial incisions on the digits on the side away from the pinch surface.
6. On the chest, incise along both anterior axillary lines and join them with a transverse incision along the costal margin, creating a mobile shield. Add a transverse upper incision below the clavicles if needed.
7. Check perfusion or ventilation immediately after release; incomplete release is common and the incision may need to be extended or deepened.
8. Dress the incisions with an antimicrobial agent and elevate the limb.

Complications include bleeding, infection, damage to nerves and tendons, and an ugly scar, although the escharotomy lines are usually excised later with the burn.`
        },
        {
          title: 'Fasciotomy',
          content: `Fasciotomy is required when the swelling is beneath the deep fascia, which occurs in high voltage electrical injuries, crush injuries, very deep thermal burns involving muscle, and sometimes after massive resuscitation, or when escharotomy fails to restore perfusion. Compartment pressures can be measured if equipment is available, but the diagnosis is clinical. Upper limb fasciotomy includes the volar and dorsal forearm compartments and carpal tunnel release; lower limb fasciotomy uses two incisions to release all four compartments of the leg. Dead muscle found at fasciotomy must be debrided, and serial debridement is the rule after electrical injury because muscle necrosis may progress and is often more extensive than the skin injury suggests.`
        }
      ]
    },
    {
      title: 'Timing and Planning of Excision',
      content: `The decision to excise rests on three questions: is this area deep enough that it will not heal within about three weeks; is the patient fit enough for surgery; and are the resources for safe surgery available? For areas that are clearly full thickness the first question is answered on arrival; for indeterminate areas it is answered by observation over 10–14 days.`,
      subsections: [
        {
          title: 'Evidence for early excision',
          content: `Janzekovic reported tangential excision and immediate grafting of deep dermal burns in 1970, showing faster healing and less scarring. Burke, Tompkins and colleagues in Boston subsequently reported that a system of prompt eschar excision and immediate closure was associated with a fall in burn mortality, particularly in younger patients with large burns. Several randomised trials, mostly small, compared early excision with conservative treatment; a meta-analysis by Ong, Samuel and Song in 2006 concluded that early excision reduced mortality in patients without inhalation injury and shortened hospital stay, at the cost of a greater need for blood transfusion.

The benefits of early excision are believed to come from removal of the source of inflammation and infection before bacterial invasion, shorter duration of hypermetabolism, less pain from fewer dressings, earlier mobilisation and rehabilitation, and better functional and cosmetic results because grafting is done before granulation tissue and fibrosis have developed.`
        },
        {
          title: 'When to excise',
          content: `| Timing | Usual definition | Advantages | Disadvantages |
|---|---|---|---|
| Immediate or ultra early | Within 24 hours | Little bleeding from the hyperaemic phase if done very early; little bacterial colonisation | Patient may be unstable during resuscitation; depth may not have declared |
| Early | Roughly days 2–5 | Standard of care for clear deep burns; patient resuscitated; wound not yet infected | Increased blood loss as hyperaemia develops |
| Delayed early | Roughly days 5–14 | Allows depth of indeterminate areas to declare | Bacterial load rising; more bleeding |
| Late | After eschar separation, often after 2–3 weeks | Less surgery in uncertain areas | Infection, granulation, more scarring, longer stay, higher mortality in large burns |

In large burns, surgery usually begins once resuscitation is complete and the patient is haemodynamically stable, typically within the first 48–72 hours. Excision is staged: the largest flat areas of clear full thickness burn (the back, trunk and thighs) are usually excised first because they provide the greatest reduction in wound load, and each subsequent stage follows every few days. Hands, face and other special areas are given priority for functional reasons but often handled with specific approaches discussed later.

In small burns, the patient may be observed; full thickness areas and deep dermal areas of function critical sites such as the hand are excised early, while indeterminate areas in less critical sites are dressed and reassessed.`
        },
        {
          title: 'Investigations that guide wound surgery',
          content: `Investigations in the burned patient serve resuscitation first, but several directly shape the timing and safety of wound surgery. Interpret each result in the light of the burn, because the inflammatory response alters many of them.

| Investigation | Why it is done | Interpretation for wound management |
|---|---|---|
| Full blood count | Baseline haemoglobin, white cells and platelets | Early haemoconcentration masks anaemia; a falling platelet count after the first few days suggests sepsis; leucopenia may follow silver sulfadiazine |
| Blood group and cross match | Excision is bloody | Request enough units for the planned area before booking theatre |
| Urea, electrolytes and creatinine | Resuscitation, renal function, drug dosing | Hyperkalaemia or rising creatinine delays surgery; hyponatraemia may follow silver nitrate soaks |
| Serum albumin and glucose | Nutrition and stress response | Low albumin is expected after a large burn and is a poor marker of nutrition alone; hyperglycaemia impairs graft take and may be an early sign of sepsis |
| Clotting screen | Before major excision | Correct coagulopathy before and during surgery |
| Wound swabs | Identify colonising organisms | Guide empirical antibiotics; beta haemolytic streptococci mean delay grafting and treat; swabs cannot prove invasion |
| Wound biopsy | Suspected invasive infection | Organisms in viable tissue on histology confirm invasion; quantitative culture above about 100,000 organisms per gram supports it |
| Blood cultures | Suspected sepsis | Taken before new antibiotics; organisms matching the wound point to the wound as the source |
| Creatine kinase, urine myoglobin and ECG | Electrical and crush injury | Rising creatine kinase suggests ongoing muscle necrosis and the need for further debridement or fasciotomy |
| Pregnancy test | Women of reproductive age | Changes topical agent choice and anaesthetic planning |

Carboxyhaemoglobin and arterial blood gases are essential in suspected inhalation injury and help the anaesthetist judge fitness for early surgery, but they do not guide the wound itself.`
        },
        {
          title: 'Preoperative planning and preparation',
          content: `Excision of a large burn is major surgery and requires planning by the surgeon, anaesthetist, nursing staff and blood bank.

- Define the area to be excised and the donor sites to be used, and decide on the method of closure (autograft, meshed autograft, temporary cover or dermal substitute).
- Estimate blood loss and cross match sufficient blood; in our setting, confirm that blood is physically in the hospital before starting.
- Optimise the patient: correct anaemia, coagulopathy, hypothermia, electrolyte disturbance and hypoglycaemia; continue enteral feeding as close to the operation as anaesthetic policy allows.
- Warm the theatre (often to around 28–32 °C), use warm fluids, a warming mattress and forced air warming, and keep unexcised areas covered. Hypothermia worsens coagulopathy and bleeding.
- Plan the duration: many units limit a single session to about 20% TBSA or to a few hours of operating, and much smaller sessions are wise when blood is limited or the patient is fragile.
- Obtain consent that covers excision, grafting, donor sites, transfusion, the likely need for further operations and the possibility of amputation in very deep limb burns.
- Arrange postoperative splints, positioning and a plan for the first dressing change.`
        }
      ]
    },
    {
      title: 'Techniques of Excision and Blood Loss Control',
      content: `The aim of excision is to remove all dead tissue while preserving as much viable dermis and fat as possible, leaving a bed that will accept a graft. The surgeon chooses between tangential and fascial excision, and in some centres has hydrosurgical and enzymatic alternatives. Whatever the method, the end point is a clean, viable, well vascularised bed.`,
      subsections: [
        {
          title: 'Tangential excision',
          content: `Tangential excision removes the burned tissue in thin, sequential layers with a hand knife (Humby, Watson or Braithwaite knife), a Goulian (Weck) knife for small or curved areas, or a powered dermatome, until a viable bed is reached. It is the standard method for deep dermal burns and for most full thickness burns.

The end points of a viable bed are:

- Viable dermis: white, glistening, with brisk, fine punctate bleeding from many points.
- Viable fat: bright yellow, shiny and lobulated, with bleeding vessels.
- Non-viable tissue: grey, brown or dull dermis; fat that is dull, haemorrhagic or contains thrombosed vessels (visible as dark lines or dots).

Excision continues layer by layer until these signs of viability appear. Under a tourniquet, punctate bleeding cannot be used; instead the surgeon relies on the colour and texture of the tissue, and the tourniquet may be briefly released to check. Tangential excision preserves dermis and fat, gives the best cosmetic and functional result and preserves contour, but it is bloody and requires skill to judge the end point. Excising too superficially leaves dead tissue and the graft fails; excising too deeply sacrifices viable dermis and worsens the scar.`
        },
        {
          title: 'Fascial excision',
          content: `Fascial excision removes the skin and all the subcutaneous fat down to the investing fascia, usually with electrocautery. It is used for very deep burns involving the whole thickness of the fat, for burns with invasive infection, for some life threatening massive burns where speed and blood conservation matter more than contour, and after failure of grafts on fat.

| Feature | Tangential excision | Fascial excision |
|---|---|---|
| Tissue removed | Burned tissue only, layer by layer | Skin and all subcutaneous fat to fascia |
| Blood loss | Higher | Lower; vessels seen and coagulated |
| Speed | Slower | Faster |
| Judgement of end point | Requires experience | Easy; fascia is clearly identified |
| Graft bed | Dermis or fat, variable | Fascia, reliable graft take |
| Cosmetic result | Better contour | Contour deformity, step at the margin |
| Other drawbacks | Risk of leaving dead tissue | Distal lymphoedema, loss of sensory nerves, tendon exposure at joints |

In practice the two are often combined in the same patient: tangential excision where the burn is deep dermal and fascial excision where it is full thickness through the fat or infected.`
        },
        {
          title: 'Hydrosurgical and enzymatic debridement',
          content: `**Hydrosurgical debridement** uses a high pressure jet of saline passing across the window of a handpiece to cut and aspirate tissue, allowing precise excision in curved areas such as the face, hands, feet and eyelids. It is good for superficial layers but slower and costly.

**Enzymatic debridement** with a bromelain based concentrate, derived from pineapple stems, removes eschar selectively while sparing viable dermis. Applied for about four hours under an occlusive dressing, it has been shown in a randomised trial (Rosenberg and colleagues, 2014) to reduce the need for surgical excision and the area grafted in deep partial and full thickness burns compared with standard care. It is painful, requires analgesia or regional block, and is expensive and not available in most West African centres. Older enzymatic agents such as collagenase ointment act slowly and are used mainly for small residual areas of slough.

Dermabrasion with a motorised abrader or even a sterile scrubbing pad can debride superficial dermal burns of the face and is used in some centres, followed by a biosynthetic dressing.`
        },
        {
          title: 'Blood loss and haemostasis',
          content: `Blood loss is the main danger of burn excision. Published estimates vary widely with timing, technique, site and infection; as a working figure, expect roughly 100–200 mL for each 1% TBSA excised tangentially in an adult, with more if excision is delayed beyond the second or third day or the wound is infected, and less with tourniquets and tumescence. A 40% TBSA excision done without blood conservation can therefore approach or exceed the patient's whole blood volume.

Techniques to reduce blood loss:

1. Operate early and in stages, avoiding delayed infected wounds where possible.
2. Use limb tourniquets, exsanguinating the limb by elevation rather than with an Esmarch bandage over burned tissue.
3. Infiltrate tumescent solution (saline containing dilute adrenaline, commonly around 1 in 500,000 to 1 in 1,000,000) beneath the burn and donor sites with a spinal needle or pump before excision. Concentrations differ between units; calculate the total adrenaline dose, especially in children.
4. Apply pads soaked in dilute adrenaline solution to excised surfaces immediately, with pressure, and apply topical thrombin or fibrin sealant where available.
5. Use electrocautery for visible bleeding vessels, but avoid excessive diathermy on the graft bed.
6. Elevate limbs and apply compressive dressings after grafting.
7. Keep the patient warm and correct coagulopathy; give tranexamic acid according to local protocol (evidence in burns is still accumulating).
8. Work in teams so that excision and immediate haemostasis or grafting proceed quickly, and stop the operation when blood loss outstrips replacement.

The TRIBE trial (Palmieri and colleagues, 2017) found that a restrictive transfusion threshold of haemoglobin 7 g/dL was as safe as a liberal threshold of 10 g/dL in adults with major burns, and many units now use a restrictive strategy outside the operating theatre. During active excision, however, transfusion is guided by the rate of loss rather than a single haemoglobin value.`
        }
      ]
    },
    {
      title: 'Wound Closure with Autograft',
      content: `Autograft is the gold standard for closing excised burns because it is the only permanent skin replacement that the body does not reject. The surgeon must balance the area to be closed against the area of unburned skin available, the need for durable and cosmetically acceptable cover in special sites, and the speed at which donor sites can be reharvested.`,
      subsections: [
        {
          title: 'Split and full thickness grafts compared',
          content: `A **split thickness skin graft** (STSG) contains the epidermis and part of the dermis. Conventional ranges are thin about 0.125–0.3 mm (0.005–0.012 inch), intermediate about 0.3–0.45 mm (0.012–0.018 inch) and thick about 0.45–0.75 mm (0.018–0.030 inch); most burn wounds are grafted with thin to intermediate grafts, commonly around 0.2–0.3 mm. A **full thickness skin graft** (FTSG) contains the epidermis and the whole dermis.

| Feature | Split thickness graft | Full thickness graft |
|---|---|---|
| Composition | Epidermis and part of dermis | Epidermis and whole dermis |
| Graft take | More reliable; tolerates a less ideal bed | Less reliable; needs a well vascularised bed |
| Primary contraction (on harvest) | Less | More |
| Secondary contraction (during healing) | More, especially thin grafts | Less |
| Colour and texture match | Poorer; may become hyperpigmented in dark skin | Better |
| Donor site | Heals spontaneously from appendages; can be reharvested | Must be closed directly or grafted |
| Area available | Large | Small |
| Typical use in burns | Most large burn wounds, trunk, limbs | Face, eyelids, hands, flexion creases, late contracture release |

Thinner grafts take better and their donor sites heal faster, but they contract more and give a poorer appearance. For the face and hands in acute burns, thick sheet STSG is often a good compromise; FTSG is used more in reconstruction.`
        },
        {
          title: 'Harvesting split thickness grafts',
          content: `Grafts are harvested with a powered (electric or air driven) dermatome, a drum dermatome or a hand knife such as the Humby or Watson knife. The hand knife remains the workhorse in many Nigerian hospitals and the resident must master it.

1. Choose donor sites: the thigh is the most common; the buttocks, back, abdomen, upper arm and scalp are also used. In children and in large burns the scalp is excellent because it is hidden by hair, heals quickly from its dense follicles and can be reharvested repeatedly.
2. Infiltrate the donor site with tumescent solution to provide a firm, flat surface and reduce bleeding.
3. Lubricate the skin and the knife or dermatome with liquid paraffin.
4. Apply counter traction with boards held by an assistant.
5. Set the depth and harvest with smooth, even strokes; with a hand knife, a sawing motion with gentle forward movement gives an even graft.
6. Check the depth by the donor site appearance: fine, closely spaced punctate bleeding means a thin graft; larger, more widely spaced bleeding points and visible fat lobules mean a graft that is too thick.
7. Keep the graft moist in saline soaked gauze until it is applied, and apply it dermal side down to the bed.`
        },
        {
          title: 'Sheet grafts, meshing and expansion',
          content: `A **sheet graft** gives the best appearance and is used on the face, neck, hands and other visible or functional areas. It must be inspected early and any haematoma or seroma beneath it evacuated (by rolling or by incising small holes), because fluid collections separate the graft from its bed.

A **meshed graft** is passed through a mesher that cuts a lattice of slits, allowing it to expand. Meshing increases the area covered, lets blood and exudate drain through the interstices and conforms to irregular surfaces. The interstices heal by epithelialisation from the graft edges, and the final result retains a permanent mesh pattern. Common ratios are 1:1.5 to 1:2 on limbs and trunk where donor skin is adequate, and 1:3 to 1:4 or more in massive burns. Higher expansion ratios leave larger interstices that take longer to close and are vulnerable to desiccation and infection. Meshed grafts are avoided on the face and on the dorsum of the hand where possible, but in a very large burn, life comes before cosmesis and functional areas may need meshed grafts initially.

When donor sites are very limited:

- The **Meek technique** cuts the graft into small squares that are spread on a pleated carrier, giving expansion ratios of up to 1:9, with good take on contaminated beds.
- The **sandwich technique** (described by Alexander) covers widely meshed autograft (1:4 to 1:6) with a 1:2 meshed allograft, which protects the interstices while they epithelialise beneath it.
- **Postage stamp grafts**, small pieces of autograft placed on the bed, are a cheap method of expansion available anywhere.
- **Serial harvesting** of the same donor sites as soon as they heal.`
        },
        {
          title: 'Graft take and securing the graft',
          content: `A graft survives in three overlapping phases:

1. Plasmatic imbibition during roughly the first 24–48 hours, when the graft absorbs nutrients and oxygen from the bed's plasma exudate and is held by fibrin.
2. Inosculation from about 48–72 hours, when capillaries of the bed connect with those of the graft.
3. Revascularisation and organisation, during which new vessels grow in and fibroblasts anchor the graft, so that by about the fifth to seventh day the graft is firmly adherent.

Anything that separates the graft from its bed or impairs the bed's blood supply causes failure. The classic causes are haematoma, seroma, shear, infection, and a poorly vascularised bed such as residual eschar, bare tendon without paratenon, bare bone without periosteum, cartilage without perichondrium or irradiated tissue.

The graft is secured with staples, sutures, fibrin sealant or adhesive strips, and covered with a non-adherent layer, moist gauze and a bulky dressing or a tie over bolster. Negative pressure wound therapy at about 75–125 mmHg is an effective means of securing grafts on irregular or mobile surfaces such as the axilla, perineum and back, and of improving take. Joints crossed by the graft are splinted in the position that will prevent contracture. The first inspection is usually at around 3–5 days, earlier if there is fever, foul smell, increasing pain or concern about haematoma. Graft take is recorded as a percentage of the grafted area.`
        }
      ]
    },
    {
      title: 'Temporary Cover and Skin Substitutes',
      content: `In a large burn there may not be enough unburned skin to close the whole excised wound at once. The excised areas that cannot be autografted must still be covered, because an excised wound left open desiccates, becomes infected and bleeds. Temporary covers protect the bed until autograft is available; permanent dermal substitutes replace the dermis and improve the quality of the final scar.`,
      subsections: [
        {
          title: 'Biological temporary covers',
          content: `- **Allograft** (cadaveric human skin, fresh or glycerol preserved or cryopreserved) is the best temporary cover. It vascularises, adheres, reduces pain and fluid loss and tests the bed: if allograft takes, autograft will also take. It is eventually rejected, typically after about two to four weeks, although burn patients are immunosuppressed and rejection may be delayed. It carries a small risk of disease transmission, and skin banks require donor screening. Allograft banks are scarce in sub-Saharan Africa.
- **Xenograft**, usually porcine skin, adheres but does not truly vascularise and is sloughed or removed after a shorter period. It is used for superficial dermal burns and to cover excised wounds temporarily. Religious and cultural considerations about porcine products must be discussed with the patient.
- **Amniotic membrane** is cheap, available in any obstetric unit, has antibacterial and anti-inflammatory properties and is used for superficial dermal burns and donor sites, and as temporary cover, in several low resource settings. Donors must be screened for HIV, hepatitis B, hepatitis C and syphilis.
- **Fish skin** (tilapia) has been used in Brazil and elsewhere as a biological dressing for superficial dermal burns; evidence is growing but limited.`
        },
        {
          title: 'Dermal substitutes',
          content: `Dermal substitutes provide a scaffold into which the patient's fibroblasts and vessels grow, forming a neodermis. They are covered later, or sometimes at the same time, with a thin autograft. Because the neodermis provides the bulk of the skin, the donor site can be harvested very thin, so it heals fast and can be reharvested sooner, and the final scar is more pliable.

| Product type | Composition | Stages | Notes |
|---|---|---|---|
| Bilayer collagen and glycosaminoglycan matrix | Bovine collagen with shark chondroitin 6 sulphate, under a silicone sheet | Two: matrix, then thin STSG after about 2–3 weeks when vascularised | Burke and Yannas 1981; Heimbach multicentre trial 1988; vulnerable to infection and haematoma |
| Collagen and elastin matrix | Bovine collagen with elastin hydrolysate | Often single stage with STSG on top | Thinner; used on hands and joints |
| Biodegradable synthetic polymer matrix | Polyurethane foam with a sealing membrane | Two stages, interval often several weeks | Synthetic, relatively resistant to infection |
| Acellular dermal matrix | Processed human or animal dermis | Single or two stage | Expensive; used in reconstruction |

All of these are expensive and are rarely available in public hospitals in Nigeria. They should not be placed on a contaminated or poorly excised bed, because infection beneath the matrix leads to loss of the whole product.`
        },
        {
          title: 'Cultured and sprayed epidermal cells',
          content: `**Cultured epithelial autografts** (CEA) are grown from a small skin biopsy of the patient; keratinocytes are expanded in culture over about three weeks into thin sheets. They provide permanent epidermis from a tiny donor site and have been life saving in massive burns, often above about 60–70% TBSA, where donor skin is almost exhausted. Their disadvantages are the delay, high cost, fragility, susceptibility to infection, variable take and the lack of a dermal component, so that healed skin blisters and breaks easily; results improve when CEA is applied over a vascularised allodermis or dermal substitute.

**Autologous skin cell suspensions** are prepared at the operating table by enzymatic disaggregation of a small thin graft into a suspension of keratinocytes, melanocytes and fibroblasts, which is sprayed onto the wound. They can cover superficial dermal and mixed depth burns from a small donor site, or be sprayed over widely meshed autograft to speed closure of the interstices.

For the junior resident the main point is the principle: permanent closure requires both epidermis and dermis, and autograft remains the only readily available source of both.`
        }
      ]
    },
    {
      title: 'Donor Sites, Postoperative Care and Special Areas',
      content: `A donor site is a new partial thickness wound and in a large burn it adds to the total wound area. Poor donor site care converts it into a deep wound, so the patient ends up with two problem wounds instead of one. After grafting, the patient's position, splints and early therapy determine the final function as much as the operation does.`,
      subsections: [
        {
          title: 'Donor site management',
          content: `A thin STSG donor site re-epithelialises from the remaining appendages in about 7–14 days, the scalp often faster. Healing is slower in older adults, in malnutrition, with thicker grafts and with infection.

- Haemostasis with adrenaline soaked pads at harvest.
- Dressing options include calcium alginate, which is haemostatic and is left until it separates; polyurethane film, which keeps the wound moist but leaks; foam and hydrocolloid dressings; and paraffin gauze with absorbent gauze, the cheapest and most widely available. Moist dressings generally heal donor sites faster and with less pain than dry dressings.
- Leave the inner layer undisturbed and change only the outer layers if soaked, unless there are signs of infection.
- A healed donor site can be reharvested, usually after about 10–14 days for a thin graft, but each harvest gives a thinner, slower healing site.
- Watch for infection, which presents with pain, offensive discharge and loss of epithelial islands; infected donor sites can convert to full thickness wounds requiring grafting.
- Donor sites may become hypertrophic or hyperpigmented, especially in dark skin, so choose hidden sites where possible and avoid the anterior thighs in young women when alternatives exist.`
        },
        {
          title: 'Postoperative care after grafting',
          content: `- Immobilise grafted areas for about five days with splints and bulky dressings, while mobilising ungrafted joints.
- Elevate grafted limbs and keep the patient off grafted surfaces; air fluidised or regular turning schedules are used for posterior grafts.
- Position against contracture: neck extended, shoulders abducted to about 90 degrees, elbows extended, wrists extended, metacarpophalangeal joints flexed and interphalangeal joints extended (the safe or intrinsic plus position), hips extended and abducted, knees extended and ankles at 90 degrees.
- Continue analgesia, nutrition (high protein enteral feeding), glucose control and thromboprophylaxis as appropriate.
- Monitor temperature, white cell count and the dressing for fever, offensive smell or new pain, which should prompt early inspection.
- Begin physiotherapy and occupational therapy as soon as the graft is stable, usually after the first week, and start scar management (massage, moisturising, pressure garments and silicone) once the wound is healed and stable.`
        },
        {
          title: 'Nutrition and the healing wound',
          content: `The hypermetabolic burned patient breaks down muscle to supply amino acids for the wound, and grafts and donor sites heal poorly in a malnourished patient. Nutrition is therefore part of wound management, not a separate concern.

- Start enteral feeding early, ideally within about 24 hours of injury, through a nasogastric tube in larger burns if oral intake is inadequate. Early feeding helps preserve the gut barrier and reduces stress ulceration.
- Protein needs are high: commonly about 1.5–2 g/kg/day in adults and more in children; guidelines differ on exact figures.
- Energy needs are best measured by indirect calorimetry where available; otherwise use a burn specific predictive formula and adjust to weight trend, wound healing and tolerance. Overfeeding causes hyperglycaemia and fatty liver.
- Avoid long fasting before each trip to theatre; many units continue or shorten the fast for enteral feeds in intubated patients according to anaesthetic policy.
- Control blood glucose, because hyperglycaemia impairs graft take and increases infection.
- Replace micronutrients such as zinc, copper, selenium and vitamins C and D, which are lost through the wound; regimens vary between units.
- Anabolic and anticatabolic agents such as oxandrolone and propranolol are used in some centres for major burns; they are specialist decisions and practice differs between guidelines.

Weekly weights and monitoring of wound healing and donor site regrowth are simple, cheap measures of whether the nutritional plan is working.`
        },
        {
          title: 'Face, hands and other special areas',
          content: `**Face.** Most facial burns are superficial or mid dermal and heal with conservative care in 10–14 days because the face has abundant appendages. Deep areas that have not healed by about two weeks are excised and grafted with thick sheet grafts placed according to the aesthetic units, so that seams lie at unit borders. Eyelid burns need early protection of the cornea and early release and grafting if ectropion develops. Ear burns are protected from pressure and treated with an agent that penetrates eschar to prevent suppurative chondritis.

**Hands.** The hand is a priority. Deep dermal and full thickness burns of the dorsum are excised early, often within the first week, and grafted with sheet STSG, followed by splinting in the safe position and early therapy. Palmar burns are usually treated conservatively at first because palmar skin is thick and heals well, and unhealed palmar areas are later grafted with thick STSG or FTSG. Exposed extensor tendons over the proximal interphalangeal joint (central slip) are at risk, so the finger is splinted in extension.

**Perineum and genitalia.** Usually treated conservatively, with catheterisation if needed; grafts here are secured with negative pressure or bolsters, and faecal diversion is rarely required.

**Feet and joints.** Joints need sheet grafts or thick grafts and careful splinting. Exposed bone, joint or tendon that cannot accept a graft needs a flap, a dermal substitute, or in some cases amputation, particularly after electrical injury.`
        }
      ]
    },
    {
      title: 'Complications of the Burn Wound and its Surgery',
      content: `Complications may arise from the wound itself, from its infection, from the operation and from healing. Many are preventable, and the resident who can recognise them early saves grafts, limbs and lives.`,
      subsections: [
        {
          title: 'Graft loss',
          content: `| Cause | How it causes failure | Prevention or treatment |
|---|---|---|
| Haematoma | Separates graft from bed | Meticulous haemostasis; early inspection and evacuation of sheet grafts |
| Seroma | Separates graft from bed | Meshing, fenestration, compression |
| Shear | Disrupts fibrin and new vessels | Secure fixation, splinting, careful turning |
| Infection | Proteolytic enzymes digest fibrin and graft | Adequate excision, topical antimicrobials, avoid grafting a heavily colonised bed |
| Poor bed | No vessels for imbibition and inosculation | Excise to viable tissue; cover bare tendon or bone with flaps or substitutes |
| Systemic factors | Anaemia, malnutrition, smoking, steroids, uncontrolled diabetes | Optimise the patient |

Beta haemolytic streptococci (Streptococcus pyogenes) deserve special mention: even in small numbers they produce streptokinase and other enzymes that destroy fibrin, and they can cause rapid loss of a whole graft. A preoperative swab growing beta haemolytic streptococci is an indication to treat with systemic penicillin and to delay grafting until it is cleared. Pseudomonas aeruginosa also causes graft loss, typically with green discolouration and a characteristic sweet smell.`
        },
        {
          title: 'Burn wound infection and sepsis',
          content: `All burn wounds become colonised. Early colonisers are Gram positive organisms, especially Staphylococcus aureus, from the patient's skin; Gram negative organisms such as Pseudomonas aeruginosa, Klebsiella, Acinetobacter baumannii and Enterobacter dominate after the first week, and fungi such as Candida and Aspergillus appear in large burns treated with broad spectrum antibiotics. Multidrug resistant organisms are a serious and growing problem in Nigerian burns units.

The American Burn Association consensus (Greenhalgh and colleagues, 2007) distinguishes wound colonisation, wound infection (cellulitis spreading beyond the wound), and invasive infection (organisms invading viable tissue beneath the eschar). **Clinical signs of invasive burn wound infection** include dark brown, black or violaceous discolouration of the eschar, conversion of partial thickness areas to full thickness, rapid premature eschar separation, haemorrhage into subeschar tissue, oedema or discolouration of surrounding skin, and ecthyma gangrenosum (violaceous necrotic lesions in unburned skin from Pseudomonas). Quantitative culture of a wound biopsy with more than 100,000 organisms per gram of tissue suggests invasive infection, but histological evidence of organisms in viable tissue is the definitive test.

Systemic sepsis in burns is difficult to diagnose because the burned patient already has fever, tachycardia, tachypnoea and leucocytosis from the inflammatory response. Pointers include rising or falling temperature beyond the usual pattern, progressive tachycardia, new thrombocytopenia, hyperglycaemia or insulin resistance, feeding intolerance and altered mentation. Management is excision of infected tissue, systemic antibiotics guided by local sensitivity patterns and cultures, source control elsewhere (lines, catheters, lungs) and organ support.`
        },
        {
          title: 'Operative and general complications',
          content: `- Massive haemorrhage, hypothermia and coagulopathy during excision.
- Transfusion reactions and transfusion related infections.
- Anaesthetic complications, including hyperkalaemia from suxamethonium, which must be avoided from about 24–48 hours after a major burn until the wounds have healed, because of upregulation of extrajunctional acetylcholine receptors.
- Donor site infection and conversion.
- Pressure ulcers from immobility.
- Deep vein thrombosis and pulmonary embolism.
- Curling's ulcer (stress ulceration of the stomach and duodenum) in major burns, prevented by early enteral feeding and acid suppression in high risk patients.`
        },
        {
          title: 'Late wound complications',
          content: `**Hypertrophic scar** is raised, red, itchy and confined to the original wound, usually developing within weeks of healing and maturing over one to two years. Prevention starts with early wound closure. Treatment includes pressure garments (commonly at around 20–30 mmHg, worn for about 23 hours a day for a year or more), silicone gel or sheets, massage, intralesional triamcinolone for focal lesions, laser and, for refractory cases, surgical revision.

**Contractures** occur across flexion creases: neck, axilla, antecubital fossa, wrist, fingers, popliteal fossa and ankle. They are prevented by early closure, correct positioning and splinting, and physiotherapy, and are treated by release and grafting, Z plasties, local or regional flaps, or tissue expansion. Neck contractures in children can distort the growing mandible and lower lip; hand contractures can destroy function.

**Marjolin's ulcer** is a malignant change, usually squamous cell carcinoma, in a chronic burn scar or unhealed wound, typically after many years. It presents as a non-healing ulcer with raised, everted edges, often over a joint or the scalp or lower limb. Any ulcer in an old burn scar that does not heal should be biopsied. Marjolin's ulcer is more aggressive than conventional cutaneous SCC and is a well recognised problem in Nigerian practice, because many burns heal by secondary intention without grafting.

Other late problems include pruritus, pigment change (both hypopigmentation and hyperpigmentation are prominent in dark skin), unstable scars that break down repeatedly, alopecia, heterotopic ossification (especially at the elbow) and the psychological consequences of disfigurement.`
        }
      ]
    },
    {
      title: 'Prognosis, Special Groups and Resource-Limited Practice',
      content: `Mortality after burns is predicted mainly by age, TBSA and inhalation injury. The **Baux score** is age plus percentage TBSA; the **revised Baux score** adds 17 points for inhalation injury. As treatment has improved, the score at which mortality reaches 50% has risen in high income burn centres, but outcomes in low resource settings remain worse for any given burn size. Other predictors include full thickness area, delays in resuscitation, comorbidity and sepsis. Prognostic scores guide discussion with families but must not be used alone to withhold treatment, and decisions about palliative care in very large burns should be made by senior clinicians with the family.`,
      subsections: [
        {
          title: 'Children',
          content: `- Scalds are the commonest cause; contact and flame burns are next. Scalds are often of mixed depth and many heal without surgery, so excision of indeterminate scalds is usually delayed until about 10–14 days to see what heals, while clear full thickness areas are excised early.
- Use the Lund and Browder chart; the head is relatively large and the legs relatively small.
- Children have thin skin, so a given temperature causes a deeper burn, and they lose heat rapidly from a large surface area relative to body mass.
- Toxic shock syndrome may follow even small scalds in young children, presenting at around the second to fourth day with fever, rash, diarrhoea and shock; recognise it early and treat with fluids, antibiotics and wound care.
- Dressing changes are distressing; use adequate analgesia, play specialists and biosynthetic or long lasting dressings where available.
- Calculate tumescent adrenaline and blood loss by body weight; blood volume is about 80 mL/kg in children, so a small excision is a proportionately large blood loss.
- Always consider non-accidental injury: delayed presentation, inconsistent history, immersion pattern with sharp clear margins (glove or stocking distribution), sparing of flexion creases, symmetrical burns, and cigarette burns.
- Scar management and contracture release continue through growth, and children need follow up until skeletal maturity.`
        },
        {
          title: 'Older adults',
          content: `Older adults have thin skin with fewer appendages, so burns are deeper and donor sites heal more slowly. They have more comorbidity, less physiological reserve and a higher mortality for any given burn size. Early excision and closure is still beneficial, but smaller staged operations, thin grafts, careful donor site selection and attention to nutrition, delirium, pressure care and pre-existing medications (anticoagulants, antiplatelets, steroids) are important. Goals of care should be discussed early in very large burns.`
        },
        {
          title: 'Pregnancy',
          content: `In the pregnant burn patient, fetal outcome follows maternal outcome, so the priority is aggressive resuscitation and wound management of the mother. Consider aortocaval compression and nurse in the left lateral tilt after mid pregnancy; involve obstetricians early for fetal monitoring. Avoid silver sulfadiazine near term because of the risk of kernicterus in the newborn, and be cautious with iodine based agents in large burns. Excision and grafting can be performed in pregnancy with appropriate anaesthetic and obstetric support. Very large burns carry high fetal loss, and decisions about delivery in late pregnancy are made jointly with the obstetric team; guidelines differ on the exact TBSA thresholds at which delivery is advised.`
        },
        {
          title: 'Practice in resource-limited settings',
          content: `The principles of early excision and closure apply in every setting, but their safe application depends on resources. Practical adaptations used in many African centres include:

1. Excise in small sessions, for example one limb or a few percent TBSA at a time, so that blood loss stays within what the blood bank can replace.
2. Use limb tourniquets and tumescent adrenaline infiltration routinely; both are cheap and markedly reduce blood loss.
3. Use the hand held skin graft knife skilfully, and hand mesh grafts with a scalpel or use postage stamp grafts if no mesher is available.
4. Use the scalp as a donor site, especially in children, and reharvest healed donor sites.
5. Use affordable dressings: silver sulfadiazine for deep burns awaiting surgery, sterile honey or paraffin gauze for superficial dermal burns, and amniotic membrane where a screening system exists.
6. Prioritise function: excise and graft the hands, face, neck and joints, and use positioning, splints made from plaster of Paris and early physiotherapy to prevent contractures.
7. Organise family blood donation early, before the operation day.
8. Treat malnutrition aggressively with high protein enteral feeds; nutrition is cheap compared with failed grafts.
9. Prevent cross infection with hand hygiene, dedicated dressing rooms and sensible antibiotic stewardship.
10. Educate families from admission about the length of treatment, the need for several operations and scar management, to reduce discharge against medical advice.

The surgeon who understands why each step matters can choose wisely between ideal and achievable care, and the prevention of burns through community education about safe storage of fuel, safe cooking and first aid with water remains the most cost effective intervention of all.`
        }
      ]
    }
  ],
  keyPoints: [
    "The zone of stasis can be saved by adequate resuscitation, warmth, moist wound care and avoiding infection, or lost to conversion over the first 48–72 hours",
    "Depth is best judged after 48–72 hours and on serial review; laser Doppler imaging is most accurate between about 48 hours and 5 days",
    "A burn that will not heal within about three weeks should be excised and grafted, because the risk of hypertrophic scar rises sharply after 21 days",
    "Cool running water for 20 minutes, still useful up to three hours after injury; cool the burn but warm the patient, and never use ice",
    "Only partial and full thickness burns count towards TBSA; use the Lund and Browder chart in children and the patient's whole palm and fingers as 1%",
    "Escharotomy is done along midaxial lines through eschar into fat, avoiding the ulnar and common peroneal nerves, and the chest uses a shield pattern",
    "Early excision reduces mortality in patients without inhalation injury and shortens hospital stay, at the cost of more transfusion",
    "Tangential excision continues until punctate bleeding from white dermis or bright yellow fat; fascial excision is faster and less bloody but deforms contour",
    "Blood loss is controlled with staged excision, tourniquets, tumescent adrenaline, topical adrenaline pads, warmth and correction of coagulopathy",
    "Grafts take by imbibition, inosculation and revascularisation; haematoma, seroma, shear and infection are the main causes of failure",
    "Beta haemolytic streptococci destroy grafts even in small numbers; treat and delay grafting",
    "Dermal substitutes and cultured cells extend coverage in massive burns, but autograft remains the only readily available permanent skin replacement",
    "Any non-healing ulcer in an old burn scar must be biopsied to exclude Marjolin's ulcer"
  ],
  examTips: [
    "Be able to draw and label Jackson's three zones and explain what saves or destroys the zone of stasis",
    "Know the clinical features that distinguish superficial dermal from deep dermal and full thickness burns, including in dark skin",
    "Describe escharotomy lines for the limb, hand and chest and name the nerves at risk",
    "Compare tangential and fascial excision in a table, and list the signs of a viable bed",
    "Know the three phases of graft take with their timing and the causes of graft failure, especially beta haemolytic streptococci",
    "Compare split and full thickness skin grafts, including primary and secondary contraction",
    "Quote the evidence for early excision accurately: Janzekovic 1970 and the 2006 meta-analysis, which found reduced mortality in patients without inhalation injury"
  ],
  clinicalPearls: [
    "If the hairs in a burn pull out easily and painlessly, the follicles are dead and the burn is deep",
    "Cleaning off silver sulfadiazine pseudoeschar completely is essential before judging depth, or a healing wound will look like slough",
    "Under a tourniquet you lose punctate bleeding as an end point; rely on tissue colour and texture and release the tourniquet briefly if uncertain",
    "If allograft takes on an excised bed, autograft will take there too: allograft is a test of the bed",
    "The scalp is a superb donor site in children and in large burns; it heals quickly, can be reharvested and its scar is hidden",
    "Fever, foul smell or new pain under a fresh graft means inspect now, not on the planned day",
    "Escharotomy should make the subcutaneous fat bulge into the wound; if it does not, the release is incomplete",
    "In Nigerian practice, ask early for family blood donors and confirm the blood is in the hospital before starting a large excision"
  ],
  commonMistakes: [
    "Including erythema in the TBSA estimate, or using the rule of nines in a young child",
    "Using ice or iced water, or delaying cooling because the burn is a few hours old",
    "Waiting for eschar to separate on a clear full thickness burn instead of planning early excision",
    "Excising too superficially and grafting onto residual dead dermis or thrombosed fat, so the graft fails",
    "Starting a large excision without warmed theatre, adequate blood and a plan to stop when losses exceed replacement",
    "Grafting over a bed colonised by beta haemolytic streptococci",
    "Neglecting positioning and splinting after grafting, leading to preventable contractures",
    "Using silver sulfadiazine in a neonate or near term pregnancy",
    "Treating a chronic ulcer in an old burn scar with dressings for months without biopsy"
  ],
  references: [
    "Herndon DN, editor. Total Burn Care. 5th edition. Edinburgh: Elsevier; 2018.",
    "ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953–1021.",
    "Janzekovic Z. A new concept in the early excision and immediate grafting of burns. Journal of Trauma. 1970;10(12):1103–1108.",
    "Ong YS, Samuel M, Song C. Meta-analysis of early excision of burns. Burns. 2006;32(2):145–150.",
    "Jackson DM. The diagnosis of the depth of burning. British Journal of Surgery. 1953;40(164):588–596.",
    "Tompkins RG, Burke JF, Schoenfeld DA, et al. Prompt eschar excision: a treatment system contributing to reduced burn mortality. Annals of Surgery. 1986;204(3):272–281.",
    "Heimbach D, Luterman A, Burke J, et al. Artificial dermis for major burns: a multi-center randomized clinical trial. Annals of Surgery. 1988;208(3):313–320.",
    "Deitch EA, Wheelahan TM, Rose MP, Clothier J, Cotter J. Hypertrophic burn scars: analysis of variables. Journal of Trauma. 1983;23(10):895–898.",
    "Greenhalgh DG, Saffle JR, Holmes JH 4th, et al. American Burn Association consensus conference to define sepsis and infection in burns. Journal of Burn Care and Research. 2007;28(6):776–790.",
    "Palmieri TL, Holmes JH 4th, Arnoldo B, et al. Transfusion Requirement in Burn Care Evaluation (TRIBE): a multicenter randomized prospective trial of blood transfusion in major burn injury. Annals of Surgery. 2017;266(4):595–602.",
    "Wasiak J, Cleland H, Campbell F, Spinks A. Dressings for superficial and partial thickness burns. Cochrane Database of Systematic Reviews. 2013;(3):CD002106.",
    "Rosenberg L, Krieger Y, Bogdanov-Berezovski A, et al. A novel rapid and selective enzymatic debridement agent for burn wound management: a multi-center RCT. Burns. 2014;40(3):466–474.",
    "Osler T, Glance LG, Hosmer DW. Simplified estimates of the probability of death after burn injuries: extending and updating the Baux score. Journal of Trauma. 2010;68(3):690–697.",
    "Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023. Chapter on burns.",
    "World Health Organization. Burns fact sheet. Geneva: WHO."
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 28-year-old man is admitted 6 hours after a kerosene explosion with 30% TBSA burns. On the forearm there is an area that is pink and moist with blisters, blanches on pressure and is very painful. Three days later, despite fluid resuscitation that was delayed by 8 hours at a peripheral clinic, the same area is blotchy red, does not blanch and has reduced sensation. Which process best explains this change?',
      options: [
        'Progression of the zone of hyperaemia to coagulation from direct heat',
        'Release of silver from the topical dressing causing dermal staining',
        'Conversion of the zone of stasis to necrosis from hypoperfusion',
        'Rejection of the epidermis by an autoimmune response to burned protein',
        'Development of hypertrophic scar in the healing dermis'
      ],
      correctAnswer: 2,
      explanation: 'The wound has deepened from superficial dermal to deep dermal over 72 hours: burn wound conversion. The zone of stasis around the coagulated centre has reduced perfusion but viable cells, and delayed resuscitation, oedema, hypothermia and infection push it to necrosis. The zone of hyperaemia normally recovers and is not converted directly by the original heat. Silver staining is greyish and does not abolish sensation. There is no autoimmune rejection of native skin, and hypertrophic scar forms weeks after healing, not on day three.'
    },
    {
      id: 'q2',
      question: 'A 3-year-old girl pulled a pot of hot soup onto herself. The burns involve the whole of the anterior trunk, the whole of the anterior surface of both lower limbs and blistered erythema on the face. A house officer used the adult rule of nines. What is the most accurate method to estimate her TBSA?',
      options: [
        'Use a Lund and Browder chart, counting only blistered and deeper areas',
        'Use the rule of nines but subtract 1% for each year of age from the legs',
        'Use the rule of nines and add all erythematous areas',
        'Use the examiner\'s palm without the fingers as 1% for each area',
        'Count each burned body part as 9% regardless of how much of it is involved'
      ],
      correctAnswer: 0,
      explanation: 'In children the head is proportionally larger and the legs smaller, so the adult rule of nines is inaccurate; the Lund and Browder chart uses age specific percentages and is the method of choice. Only partial and full thickness areas are counted; simple erythema is excluded. Adjusting the rule of nines by subtracting from the legs runs the correction in the wrong direction (the child\'s legs are smaller and the head larger). The palmar method uses the patient\'s palm with fingers, not the examiner\'s. Counting whole parts regardless of involvement overestimates.'
    },
    {
      id: 'q3',
      question: 'A 35-year-old man has circumferential full thickness flame burns of both lower limbs. Eight hours into resuscitation the left foot is cool, with paraesthesia and poor capillary refill in the unburned toes, and Doppler signals at the ankle are weakening. Which is the most appropriate next step?',
      options: [
        'Elevate the limb and repeat the assessment in 4 hours',
        'Increase the infusion rate by 50% to improve perfusion',
        'Arrange urgent angiography to exclude arterial thrombosis',
        'Perform four compartment fasciotomy through the burned skin',
        'Perform escharotomy along the medial and lateral midaxial lines'
      ],
      correctAnswer: 4,
      explanation: 'Circumferential full thickness eschar is inelastic, and oedema beneath it obstructs venous and then arterial flow. Signs of distal ischaemia require urgent escharotomy along the midaxial lines, through eschar into fat, avoiding the common peroneal nerve at the fibular neck. Observation risks limb loss, and loss of the pulse is a late sign. Extra fluid worsens oedema without relieving the constriction. Angiography wastes time on an extrinsic problem. Fasciotomy is needed for subfascial swelling, as in electrical or crush injury, or if escharotomy fails.'
    },
    {
      id: 'q4',
      question: 'During tangential excision of a deep dermal burn of the thigh without a tourniquet, which appearance of the bed indicates that excision has reached a suitable depth for grafting?',
      options: [
        'Grey dermis that bleeds only from a few large vessels',
        'White, glistening dermis with brisk, fine punctate bleeding from many points',
        'Fat that is dull and haemorrhagic with dark streaks in its vessels',
        'Brown dermis that is dry and does not bleed after wiping',
        'Exposed deep fascia with no bleeding at all'
      ],
      correctAnswer: 1,
      explanation: 'The end point of tangential excision is viable tissue: white glistening dermis with fine, closely spaced punctate bleeding, or bright yellow shiny fat. Grey or brown dry dermis is still dead and a graft placed on it will fail. Dull, haemorrhagic fat with dark streaks contains thrombosed vessels and is non-viable. Reaching bare fascia means a fascial depth excision, which is unnecessary for a deep dermal burn and sacrifices viable dermis and fat, worsening contour and outcome.'
    },
    {
      id: 'q5',
      question: 'A 40-year-old woman with 45% TBSA mainly full thickness flame burns is resuscitated and stable on day 2. The hospital blood bank has 4 units of compatible blood. What is the most appropriate surgical plan?',
      options: [
        'Excise all 45% at one sitting to remove the source of sepsis',
        'Wait for spontaneous eschar separation at 3 weeks and then graft granulations',
        'Excise only the hands and face first because of their functional importance',
        'Stage excision, starting with a limited area such as the back or a limb, using tourniquets and tumescent adrenaline',
        'Delay all surgery until the haemoglobin rises above 14 g/dL'
      ],
      correctAnswer: 3,
      explanation: 'Early excision improves survival, but blood loss is roughly 100–200 mL per 1% TBSA, so excising 45% at once would far exceed four units. The right plan is staged excision of the large flat areas first, limited by available blood, using tourniquets, tumescence, topical adrenaline and warmth. Waiting for separation increases sepsis and mortality. Hands and face are priorities for function but contribute little to wound load, and facial depth often needs time to declare. A haemoglobin of 14 g/dL is an unrealistic and unnecessary target.'
    },
    {
      id: 'q6',
      question: 'An 8-year-old boy has a split skin graft applied to an excised burn of the forearm. On the second postoperative day he develops fever of 39 °C and the dressing smells offensive. A preoperative wound swab grew beta haemolytic streptococci, and this result was not acted on. What is the best management?',
      options: [
        'Take down the dressing now, inspect the graft and start systemic penicillin',
        'Leave the dressing until the fifth day to avoid disturbing graft take',
        'Give oral paracetamol and observe for 48 hours',
        'Apply silver sulfadiazine over the existing dressing',
        'Return to theatre and regraft immediately without antibiotics'
      ],
      correctAnswer: 0,
      explanation: 'Fever and offensive smell under a fresh graft mandate immediate inspection. Beta haemolytic streptococci, even in small numbers, produce fibrinolytic enzymes that dissolve the fibrin bond and destroy grafts, so systemic penicillin is required and the wound should be dressed with an antimicrobial. Waiting for the routine inspection or treating only the fever risks losing the whole graft. A topical agent over a closed dressing does not reach the wound. Regrafting before clearing the streptococcus will simply fail again.'
    },
    {
      id: 'q7',
      question: 'A 50 kg woman has a 10% TBSA burn of the face, neck and dorsum of both hands that has not healed by day 16. Which method of closure is most appropriate for the dorsum of the hands after excision?',
      options: [
        'Meshed split skin graft expanded 1:4',
        'Leave to heal by secondary intention with daily dressings',
        'Porcine xenograft as definitive cover',
        'Sheet split skin graft followed by splinting in the safe position',
        'Cultured epithelial autograft'
      ],
      correctAnswer: 3,
      explanation: 'The dorsum of the hand is a functional and visible area, and donor skin is plentiful in a 10% burn, so a sheet split graft gives the best result, followed by splinting with the MCP joints flexed and IP joints extended. Widely meshed grafts leave a permanent mesh pattern and more contraction, and are reserved for massive burns. Healing by secondary intention after day 16 guarantees hypertrophic scar and contracture. Xenograft is only temporary. Cultured epithelial autografts are for massive burns with no donor skin.'
    },
    {
      id: 'q8',
      question: 'A split skin graft is placed on a well excised bed. Which statement best describes the events during the first 48 hours after grafting?',
      options: [
        'The graft is perfused by new vessels that have grown from the bed into it',
        'Collagen has bonded the graft firmly so shear cannot dislodge it',
        'The graft survives by plasmatic imbibition and is held by a fibrin layer',
        'Lymphatic channels are fully restored, preventing seroma',
        'The graft undergoes primary contraction as myofibroblasts invade it'
      ],
      correctAnswer: 2,
      explanation: 'During roughly the first 24–48 hours the graft absorbs nutrient rich plasma from the bed by imbibition and is held only by fibrin, which is why haematoma, seroma and shear are so damaging at this stage. Inosculation of capillaries begins at about 48–72 hours and true ingrowth of vessels follows, with firm fibrous adherence by about the fifth to seventh day. Lymphatic restoration takes longer. Primary contraction is the immediate recoil at harvest from elastic fibres, not myofibroblast activity.'
    },
    {
      id: 'q9',
      question: 'A 25-year-old man with 75% TBSA full thickness burns has unburned skin only on the scalp, soles and a strip of the back. After excision of the trunk, which approach makes best use of his limited donor skin?',
      options: [
        'Full thickness grafts from the back to the trunk',
        'Sheet split skin grafts to the trunk in a single session',
        'Leave the excised trunk exposed until donor sites heal',
        'Fascial excision and healing by secondary intention',
        'Widely meshed autograft overlaid with meshed allograft, or Meek micrografts, with serial reharvesting'
      ],
      correctAnswer: 4,
      explanation: 'With very limited donor skin, expansion techniques are needed: the sandwich technique (widely meshed autograft covered with meshed allograft) or the Meek technique, with serial reharvesting of the scalp and back as they heal. Full thickness and sheet grafts cover only the area harvested and waste donor skin. An excised wound left exposed desiccates, bleeds and becomes infected. Healing a fascial bed of this size by secondary intention is not realistic and leads to sepsis and death.'
    },
    {
      id: 'q10',
      question: 'Which feature most clearly distinguishes a full thickness skin graft from a thin split thickness graft?',
      options: [
        'A full thickness graft takes more reliably on a poorly vascularised bed',
        'A full thickness graft undergoes more primary but less secondary contraction',
        'A full thickness graft donor site heals spontaneously from appendages',
        'A full thickness graft can be meshed to cover a large area',
        'A full thickness graft has a poorer colour match on the face'
      ],
      correctAnswer: 1,
      explanation: 'Because a full thickness graft contains the whole dermis with its elastic fibres, it recoils more on harvest (primary contraction) but resists contraction of the wound bed during healing (secondary contraction). Thin split grafts show the reverse. Full thickness grafts need a better vascularised bed and take less reliably. Their donor sites have no remaining appendages and must be closed directly. They are not meshed for area, because donor size is limited, and their colour and texture match is better, not poorer.'
    },
    {
      id: 'q11',
      question: 'A 30-year-old woman has a 4% TBSA superficial dermal scald of the forearm, seen 2 hours after injury with a clean wound. Which management is most likely to give the fastest healing with the fewest painful dressing changes?',
      options: [
        'Daily silver sulfadiazine dressings until healed',
        'A biosynthetic membrane or long lasting silver dressing left in place until healing',
        'Tangential excision and split skin grafting within 72 hours',
        'Mafenide acetate cream twice daily',
        'Exposure treatment with no dressing'
      ],
      correctAnswer: 1,
      explanation: 'A clean superficial dermal burn heals in 10–14 days from its appendages. A biosynthetic membrane or a long lasting silver or honey dressing keeps it moist and protected with few changes. Daily silver sulfadiazine forms a pseudoeschar and has been associated with slower healing in systematic reviews. Excision and grafting is unnecessary for a burn that will heal within three weeks. Mafenide is painful and best reserved for deep eschar or cartilage. Exposure of a limb wound leads to desiccation and possible deepening.'
    },
    {
      id: 'q12',
      question: 'A 30-year-old man with 40% TBSA deep flame burns has had a topical cream chosen because it penetrates eschar well. On the fourth day he is tachypnoeic, and arterial blood gas shows pH 7.29, low bicarbonate and a normal anion gap with raised chloride. Applications are painful. Which agent is most likely responsible?',
      options: [
        'Silver sulfadiazine 1% cream',
        'Silver nitrate 0.5% solution',
        'Povidone iodine ointment',
        'Medical grade honey',
        'Mafenide acetate cream'
      ],
      correctAnswer: 4,
      explanation: 'Mafenide acetate penetrates eschar well and is painful on application. It inhibits carbonic anhydrase, causing bicarbonate loss and a hyperchloraemic, normal anion gap metabolic acidosis, with compensatory tachypnoea, especially when used over large areas. Silver sulfadiazine penetrates eschar poorly and is associated with transient leucopenia rather than acidosis. Silver nitrate leaches sodium and chloride, causing hyponatraemia and hypochloraemia. Povidone iodine can cause iodine absorption and renal impairment. Honey has no such systemic effect.'
    },
    {
      id: 'q13',
      question: 'A 45-year-old man with 50% TBSA deep burns develops, on day 9, a new dark violaceous discolouration of previously pink partial thickness areas, rapid separation of eschar and haemorrhagic spots in the subeschar fat. Which investigation will confirm the diagnosis?',
      options: [
        'Wound biopsy for histology showing organisms in viable tissue',
        'Surface wound swab culture',
        'Blood culture alone',
        'Serum C reactive protein',
        'Laser Doppler imaging of the wound'
      ],
      correctAnswer: 0,
      explanation: 'These are signs of invasive burn wound infection: conversion of partial thickness areas, dark discolouration, premature eschar separation and subeschar haemorrhage. The definitive test is biopsy showing organisms invading viable tissue; quantitative culture above 100,000 organisms per gram supports it. Surface swabs identify colonisers but cannot distinguish colonisation from invasion. Blood cultures may be negative and do not localise the source. CRP is raised by the burn itself. Laser Doppler assesses depth, not infection.'
    },
    {
      id: 'q14',
      question: 'Which statement about the evidence for early excision of burns is most accurate?',
      options: [
        'Large randomised trials show early excision reduces mortality in all patients including those with inhalation injury',
        'Early excision reduces the need for blood transfusion compared with conservative treatment',
        'Janzekovic first described fascial excision for massive burns in 1970',
        'A meta-analysis found reduced mortality in patients without inhalation injury and shorter hospital stay, with more transfusion',
        'Early excision has no effect on hospital stay but improves cosmesis'
      ],
      correctAnswer: 3,
      explanation: 'The 2006 meta-analysis by Ong, Samuel and Song concluded that early excision reduced mortality in patients without inhalation injury and shortened hospital stay, but increased blood transfusion requirements. The trials were mostly small, so claims of large trials showing benefit in all patients overstate the evidence. Early excision increases rather than reduces transfusion. Janzekovic described tangential, not fascial, excision of deep dermal burns with immediate grafting. Hospital stay is shortened.'
    },
    {
      id: 'q15',
      question: 'A 60-year-old man is to undergo excision of 15% TBSA burns of the trunk. The anaesthetist plans rapid sequence induction. The burn occurred 10 days ago. Which drug should be avoided?',
      options: [
        'Ketamine',
        'Propofol',
        'Suxamethonium',
        'Rocuronium',
        'Fentanyl'
      ],
      correctAnswer: 2,
      explanation: 'From about 24–48 hours after a major burn, extrajunctional acetylcholine receptors proliferate in muscle, and suxamethonium can cause a large release of potassium with life threatening hyperkalaemia and cardiac arrest. It should be avoided until the wounds have healed. Rocuronium, a non-depolarising agent, is the usual alternative for rapid sequence induction, though larger doses may be needed. Ketamine, propofol and fentanyl are all used safely in burn anaesthesia with appropriate dosing.'
    },
    {
      id: 'q16',
      question: 'A 22-year-old man sustained a high voltage electrical injury with small entry and exit wounds on the right hand and foot. The forearm is tense and painful on passive finger extension, and the skin over it is largely intact. What is the most appropriate surgical procedure?',
      options: [
        'Midaxial escharotomy of the forearm',
        'Tangential excision of the entry wound and split skin graft',
        'Elevation and observation with serial creatine kinase',
        'Immediate below elbow amputation',
        'Fasciotomy with carpal tunnel release and debridement of dead muscle'
      ],
      correctAnswer: 4,
      explanation: 'High voltage current passes through deep tissues, causing muscle necrosis and subfascial swelling, often with little skin injury. Pain on passive stretch and a tense compartment indicate compartment syndrome needing fasciotomy of the forearm compartments with carpal tunnel release, and debridement of dead muscle, repeated as needed. Escharotomy releases only constricting eschar and will not decompress subfascial swelling. Grafting the small entry wound ignores the deep problem. Observation risks irreversible necrosis. Amputation is premature before assessment of viability.'
    },
    {
      id: 'q17',
      question: 'A 35-year-old woman undergoes harvest of a split skin graft from the thigh with a Humby knife. The donor site shows widely spaced, large bleeding points and visible yellow fat lobules. What does this indicate?',
      options: [
        'The graft is thin and the donor site will heal in 7 days',
        'Tumescent infiltration was inadequate',
        'The graft is too thick and the donor site may heal slowly or scar',
        'The knife blade is blunt and needs changing',
        'The graft should be discarded because it contains fat'
      ],
      correctAnswer: 2,
      explanation: 'Fine, closely spaced punctate bleeding indicates a thin graft in the superficial dermis, where capillary loops are dense. Larger, widely spaced bleeding points and visible fat mean the cut is deep in the reticular dermis or beyond, so few appendages remain and the donor site will heal slowly, scar or even need grafting itself. Tumescence affects bleeding and firmness but does not create this pattern. A blunt blade causes ragged grafts. Fat on a graft is defatted, not discarded.'
    },
    {
      id: 'q18',
      question: 'A dermal substitute composed of a bovine collagen and glycosaminoglycan matrix covered by a silicone layer was applied to an excised burn of the leg three weeks ago. The matrix now appears pale orange and well adherent. What is the next step?',
      options: [
        'Remove the matrix and apply full thickness skin graft',
        'Remove the silicone layer and apply a thin split skin graft',
        'Leave the matrix in place permanently as definitive cover',
        'Apply cultured epithelial autograft directly over the silicone',
        'Replace the matrix with a fresh sheet'
      ],
      correctAnswer: 1,
      explanation: 'In the two stage technique the collagen and glycosaminoglycan matrix vascularises into a neodermis over about two to three weeks, shown by a pale orange or peach colour. The silicone layer, which acted as a temporary epidermis, is then removed and a thin split skin graft is applied, allowing a fast healing donor site. Removing a vascularised matrix wastes it. The silicone is not a permanent epidermis. Cultured cells cannot be applied over silicone. Replacement is needed only for infected or failed matrix.'
    },
    {
      id: 'q19',
      question: 'A 55-year-old farmer presents with a painless, non-healing ulcer with raised everted edges over a scar on his knee from a burn sustained in childhood and allowed to heal without grafting. Which is the most important next step?',
      options: [
        'Incisional or excisional biopsy of the ulcer edge',
        'Daily honey dressings for six weeks',
        'Split skin grafting of the ulcer',
        'Intralesional triamcinolone',
        'Pressure garment therapy'
      ],
      correctAnswer: 0,
      explanation: 'A chronic non-healing ulcer with raised everted edges in an old burn scar is a Marjolin\'s ulcer, usually squamous cell carcinoma, until proven otherwise. Biopsy of the edge is essential before treatment, followed by wide excision and assessment of regional nodes. Prolonged dressings delay diagnosis of an aggressive cancer. Grafting without biopsy leaves tumour behind. Triamcinolone and pressure garments treat hypertrophic scar, not ulceration, and steroids are inappropriate for a possible malignancy.'
    },
    {
      id: 'q20',
      question: 'A 26-year-old woman at 36 weeks of gestation has 20% TBSA deep dermal flame burns. Which aspect of her wound care is most appropriate?',
      options: [
        'Silver sulfadiazine to all wounds because it is the cheapest agent',
        'Defer all excision until after delivery',
        'Nurse supine to reduce pressure on posterior burns',
        'Avoid silver sulfadiazine, involve the obstetric team and proceed with excision when the mother is stable',
        'Apply povidone iodine to all wounds daily'
      ],
      correctAnswer: 3,
      explanation: 'Fetal outcome follows maternal outcome, so the mother should receive full resuscitation and timely excision with obstetric support. Silver sulfadiazine is avoided near term because sulphonamides can cause neonatal kernicterus, and iodine based agents applied over a large area may be absorbed and affect the fetal thyroid. Routinely deferring excision until after delivery increases maternal infection risk. Supine positioning in late pregnancy causes aortocaval compression; left lateral tilt is required.'
    },
    {
      id: 'q21',
      question: 'Six weeks after a deep dermal burn of the neck healed spontaneously, a 12-year-old boy has a raised, red, itchy scar limited to the burn area that is beginning to pull the chin downwards. What is the most appropriate initial management?',
      options: [
        'Radiotherapy to the scar',
        'Immediate excision and full thickness grafting',
        'Reassurance that the scar will flatten without treatment',
        'Pressure garment, silicone, neck extension splinting and physiotherapy',
        'Topical silver sulfadiazine'
      ],
      correctAnswer: 3,
      explanation: 'This is an active hypertrophic scar with early contracture. Initial management is conservative: pressure garments, silicone gel or sheets, massage, a neck extension splint or collar and physiotherapy. Surgical release with grafts or flaps is reserved for established contractures that fail to respond or for functional compromise, usually after maturation. Reassurance alone allows a progressive contracture that can distort the mandible in a growing child. Radiotherapy is not used for burn scars in children. Silver sulfadiazine is for open wounds.'
    },
    {
      id: 'q22',
      question: 'A 2-year-old boy has a 5% TBSA scald. On the third day he develops fever of 39.5 °C, a diffuse erythematous rash, diarrhoea, irritability and tachycardia, although the wound looks clean. What is the most likely diagnosis?',
      options: [
        'Toxic shock syndrome',
        'Invasive Pseudomonas burn wound infection',
        'Allergy to silver sulfadiazine',
        'Viral gastroenteritis unrelated to the burn',
        'Normal inflammatory response to a burn'
      ],
      correctAnswer: 0,
      explanation: 'Toxic shock syndrome, usually from toxin producing Staphylococcus aureus, can follow small scalds in young children, typically around the second to fourth day, with fever, rash, diarrhoea, irritability and shock while the wound may look unremarkable. It requires rapid fluid resuscitation, antistaphylococcal antibiotics and wound care. Invasive Pseudomonas infection causes visible wound changes and occurs later. Sulphonamide allergy rarely causes this systemic picture. Gastroenteritis does not explain the rash and shock. A 5% burn should not produce a systemic response.'
    },
    {
      id: 'q23',
      question: 'In a district hospital with no mesher, no allograft and a limited blood supply, a resident must graft an excised 8% TBSA full thickness burn of the leg in a 40-year-old woman whose donor skin covers only about half the defect. Which technique is most appropriate?',
      options: [
        'Full thickness grafts from the abdomen',
        'Leave half the wound to granulate and graft it later',
        'Apply sheet grafts to half and silver sulfadiazine to the rest permanently',
        'Delay excision until a mesher is obtained',
        'Hand mesh the graft with a scalpel or apply postage stamp grafts'
      ],
      correctAnswer: 4,
      explanation: 'When a mesher is unavailable, a split skin graft can be expanded by making multiple parallel slits with a scalpel, or by cutting it into small postage stamp pieces spaced over the bed; both close larger areas than the donor skin itself. Full thickness grafts cover no more than their own area. Leaving half the excised bed to granulate risks infection, bleeding and contracture. Using silver sulfadiazine as permanent cover is not closure. Delaying excision allows infection.'
    },
    {
      id: 'q24',
      question: 'An adult with 35% TBSA burns is about to undergo tangential excision of both lower limbs. Which measure is most effective at reducing intraoperative blood loss in the limbs?',
      options: [
        'Transfusing to a haemoglobin of 12 g/dL before surgery',
        'Operating on the fourteenth day rather than the second',
        'Using pneumatic tourniquets together with tumescent adrenaline infiltration',
        'Increasing the theatre temperature to 40 °C',
        'Using an Esmarch bandage tightly over the burned skin'
      ],
      correctAnswer: 2,
      explanation: 'Limb tourniquets and tumescent infiltration with dilute adrenaline are the most effective simple measures and are cheap and widely available. Pretransfusion to a high haemoglobin does not reduce loss and wastes blood. Delayed excision increases blood loss because of hyperaemia and infection. A warm theatre, often around 28–32 °C, prevents coagulopathy, but 40 °C is excessive and unsafe for staff and patient. An Esmarch bandage over burned skin shears tissue; exsanguination is done by elevation.'
    },
    {
      id: 'q25',
      question: 'A 7-year-old girl with a deep dermal scald of the lower back has a split skin graft harvested from the thigh. Ten days later the donor site is painful, with offensive discharge and loss of epithelial islands. What is the main risk if this is not treated?',
      options: [
        'Hypertrophic scarring of the grafted back only',
        'Conversion of the donor site to a full thickness wound needing grafting',
        'Rejection of the graft by the immune system',
        'Development of Marjolin\'s ulcer within weeks',
        'Hyperkalaemia from muscle breakdown'
      ],
      correctAnswer: 1,
      explanation: 'A split skin donor site is a partial thickness wound that heals from surviving appendages. Infection destroys these epithelial islands and can convert it into a full thickness wound that will need grafting itself, creating a new problem wound. Treatment includes wound cleaning, appropriate antimicrobial dressings and systemic antibiotics when needed. Autograft is not rejected. Marjolin\'s ulcer takes years to develop. Hyperkalaemia from muscle breakdown is a feature of electrical or crush injury, not donor site infection.'
    }
  ]
};

export default article;
