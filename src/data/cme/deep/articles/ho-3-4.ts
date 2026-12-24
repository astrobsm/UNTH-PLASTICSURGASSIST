import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Dressings and Wound Care Products: Principles, Selection and Practice',
  overview: `A dressing is not a treatment in itself. It is a tool that controls the local environment of a wound while the body does the healing, and while the clinician corrects whatever is stopping the body from healing. The house officer is usually the person who writes "change dressing" on the ward round, who is called when a dressing is soaked at 2 a.m., and who decides what goes on a fresh laceration in the emergency room. Those small decisions, repeated across a whole ward, decide how many wounds heal, how many become infected, how much pain patients suffer, and how much money families in a self-paying health system spend on gauze, antiseptics and repeated dressings.

Modern wound care rests on two foundations. The first is the discovery by George Winter in 1962 that superficial wounds kept moist under an occlusive film re-epithelialise roughly twice as fast as wounds left to form a dry scab, a finding confirmed in human volunteers by Hinman and Maibach the following year. The second is the concept of **wound bed preparation**, which holds that a wound will only respond to any dressing once its barriers to healing have been removed. Wound bed preparation is organised around the **TIME** framework: **T** for **Tissue management** (removal of non-viable tissue), **I** for **Infection and inflammation control**, **M** for **Moisture balance**, and **E** for **Epithelial (edge) advancement**. TIME is the core set of principles of modern wound care, and every section of this lecture returns to it. Choosing a dressing without first working through TIME is choosing blindly.

This lecture covers the history and definitions of dressings, the physiology that explains why the wound environment matters, a detailed account of the TIME framework and its later extensions, systematic wound assessment, the classification of dressings, every major dressing family with its mechanism, indications, contraindications and pitfalls, antimicrobial products and antiseptics, debridement, negative pressure wound therapy and other advanced therapies, the practical technique of a dressing change, special wounds and special patient groups, complications of dressings, and how to practise good wound care in a resource-limited Nigerian hospital where the patient often buys every item on the dressing trolley. The guiding rule is simple: treat the patient and the cause first, prepare the wound bed with TIME, and then choose the simplest, cheapest dressing that achieves the local goal.`,
  learningObjectives: [
    'Explain the physiological basis of moist wound healing and list the properties of an ideal dressing',
    'Describe each element of the TIME framework (Tissue management, Infection/inflammation control, Moisture balance, Epithelial edge advancement) and apply it to a real wound at the bedside',
    'Assess a wound systematically, recording tissue type, exudate, periwound skin, signs of infection and size, and use this assessment to set a goal for the dressing',
    'Classify dressings into primary, secondary and fixation layers and into passive, interactive and bioactive groups, and state the mechanism, indications and contraindications of films, hydrocolloids, hydrogels, alginates, hydrofibres, foams and contact layers',
    'Use antimicrobial dressings and topical antiseptics rationally, including the two-week challenge, and recognise the toxicity of silver, iodine and hypochlorite products',
    'Select an appropriate method of debridement, and state the indications, settings and contraindications of negative pressure wound therapy',
    'Perform a safe dressing change using aseptic non-touch technique, minimising pain and trauma and protecting the periwound skin',
    'Recognise and manage complications of dressings, including maceration, adhesive skin injury, contact dermatitis and retained dressing material',
    'Adapt dressing choice to children, older adults, pregnant women, burns, skin grafts and donor sites, and to a resource-limited setting',
  ],
  sections: [
    {
      title: 'History, definitions and the ideal dressing',
      content: `Wounds have been dressed for as long as there have been healers. Ancient Egyptian papyri describe honey, grease and lint; Hippocratic physicians used wine and vinegar; Lister introduced carbolic acid antisepsis in the 1860s; and the twentieth century brought cotton gauze, paraffin gauze, and then, after Winter's work, the synthetic moisture-retentive dressings that fill modern catalogues. Many of the old remedies survive in Nigerian practice, sometimes usefully (honey, sugar) and sometimes harmfully (raw herbal pastes, palm oil and ash on burns), so a house officer must know both the history and the evidence.`,
      subsections: [
        {
          title: 'Key definitions',
          content: `- **Dressing:** any material applied to a wound to protect it, absorb exudate, control the wound environment or deliver an active agent.
- **Primary dressing:** the layer in direct contact with the wound bed; it determines the local environment.
- **Secondary dressing:** the layer placed over the primary dressing to absorb, cover, pad or retain it.
- **Fixation or tertiary layer:** tape, bandage, tubular retention garment or film that holds the system in place; compression bandaging is a specialised tertiary layer.
- **Occlusive dressing:** impermeable to water vapour, gases and bacteria (for example a hydrocolloid).
- **Semi-occlusive (semi-permeable) dressing:** permits passage of water vapour and gases but not liquid water or bacteria (for example a polyurethane film).
- **Moisture vapour transmission rate (MVTR):** the amount of water vapour that passes through a dressing over a set time; low MVTR retains moisture, high MVTR lets the wound dry.
- **Strike-through:** exudate that has passed through to the outer surface of the dressing; it opens a pathway for bacteria and is an indication to change the dressing.
- **Exudate:** fluid that leaks from the capillaries into the wound; it is not the same as pus, which is exudate containing many dead neutrophils and bacteria.`,
        },
        {
          title: 'The ideal dressing',
          content: `Turner, in 1979, listed the properties of an ideal dressing, and later authors expanded the list. No single product has all of them, which is why there are so many products.

| Property | Why it matters |
|---|---|
| Maintains a moist wound–dressing interface | Allows epidermal cells to migrate across the surface instead of burrowing under a scab |
| Removes excess exudate and toxic components | Prevents maceration and limits protease damage to tissue and growth factors |
| Allows gaseous exchange | Oxygen tension and carbon dioxide balance influence cell function |
| Provides thermal insulation | Wound cell division slows when the bed cools; each dressing change cools the wound for some time |
| Impermeable to micro-organisms | Prevents contamination from outside and cross-infection to others |
| Free of particles and toxic contaminants | Fibres left in the wound act as foreign bodies and prolong inflammation |
| Removable without trauma | Adherent dressings tear new epithelium and granulation tissue and cause pain |
| Conformable, comfortable and acceptable | Patients keep dressings in place and attend for review when they are comfortable |
| Cost-effective and available | In a self-paying system the best dressing is useless if the family cannot buy it |
| Requires infrequent changes | Fewer changes mean less pain, less cooling, less disturbance and less cost |`,
        },
      ],
    },
    {
      title: 'Wound physiology that dressings act upon',
      content: `Dressings work by modifying the local environment in which the four overlapping phases of healing take place: haemostasis (minutes), inflammation (roughly the first 2–5 days in an acute wound), proliferation (from about the third day to three weeks, with granulation, wound contraction and epithelialisation) and remodelling (from three weeks to two years). A chronic wound is one that has stalled, most often in a prolonged inflammatory state. The dressing cannot restart a stalled wound on its own, but a poor dressing can easily stall a healing one.`,
      subsections: [
        {
          title: 'Why moisture speeds healing',
          content: `In a dry wound the surface dehydrates and forms a scab of dried exudate and dead tissue. Keratinocytes at the wound edge must then migrate beneath the scab through the deeper, viable dermis, which is a longer and slower path, and each tissue layer that dries is a layer lost. In a moist wound the keratinocytes slide directly across the surface of the wound bed in a thin film of fluid. Moisture also keeps growth factors, cytokines and enzymes in contact with the cells that need them, allows the body's own proteases and phagocytes to liquefy and remove dead tissue (autolytic debridement), reduces pain by keeping nerve endings bathed rather than exposed, and leaves a flatter, less conspicuous scar. Moist wound healing does not increase the infection rate; occlusive dressings have repeatedly been shown to have infection rates equal to or lower than conventional gauze, because they act as a barrier to outside bacteria.`,
        },
        {
          title: 'Exudate: friend and foe',
          content: `Acute wound exudate is rich in nutrients, growth factors, white cells and enzymes and promotes healing. Chronic wound exudate is different: it contains high concentrations of matrix metalloproteinases (MMPs) and neutrophil elastase, which degrade growth factors, fibronectin and newly formed matrix, and which digest the periwound skin when they spill onto it. This is why excessive exudate causes maceration and enlargement of a chronic wound, and why a dressing must absorb or remove excess fluid while keeping the surface moist. Exudate volume itself is a clinical signal: a sudden increase suggests infection, uncontrolled oedema, heart failure or a fistula, while a wound that is suddenly dry may be ischaemic or dehydrated.`,
        },
        {
          title: 'Temperature, pH and oxygen',
          content: `- **Temperature:** wound healing proceeds best at normal core temperature. Removing a dressing and cleaning with cold solution lowers the temperature of the wound bed, and recovery of normal cellular activity may take some hours. This is one reason to avoid unnecessary dressing changes and to warm cleansing solutions to body temperature.
- **pH:** intact skin is acidic (about pH 4–6). Chronic and infected wounds tend to be neutral or alkaline, which favours bacterial growth and protease activity. Some products (honey, acetic acid, certain hydrogels) lower wound pH, which may contribute to their effect.
- **Oxygen:** fibroblast collagen synthesis, angiogenesis and neutrophil killing all depend on oxygen. A dressing does not oxygenate an ischaemic wound; perfusion does. Correction of anaemia, hypovolaemia, smoking, oedema and arterial insufficiency matters far more than any dressing.`,
        },
      ],
    },
    {
      title: 'The TIME framework: principles of modern wound care',
      content: `The concept of wound bed preparation was described by Falanga and by Sibbald and colleagues around the turn of the millennium and formalised as the TIME framework by the International Wound Bed Preparation Advisory Board, published by Schultz and colleagues in 2003, and it was reviewed and extended by Leaper and colleagues in 2012. TIME identifies the four local barriers that stop a wound from healing and links each barrier to a clinical action. It is used across the world as the structure for wound assessment charts, dressing formularies and teaching, and it should be the structure of every wound review a house officer performs.

TIME is applied after the patient has been assessed as a whole. A wound will not heal if the patient is malnourished, anaemic, uncontrolled diabetic, oedematous, ischaemic or immunosuppressed, or if the cause (pressure, venous hypertension, a foreign body, a tumour) is still present. Treat the patient, treat the cause, then prepare the wound bed with TIME.

| Letter | Clinical problem | Underlying abnormality | Clinical actions | Desired outcome |
|---|---|---|---|---|
| T: Tissue management | Non-viable or deficient tissue: necrosis, slough, eschar, debris | Dead tissue and matrix block cell migration and feed bacteria | Debridement: sharp or surgical, autolytic, enzymatic, mechanical, larval | A viable, well-vascularised wound base |
| I: Infection and inflammation control | High bioburden, biofilm, local or spreading infection, prolonged inflammation | Bacteria and inflammatory cells raise cytokines and proteases and consume growth factors | Cleanse, debride, topical antiseptics or antimicrobial dressings, systemic antibiotics for spreading infection, treat inflammatory disease | Low bacterial burden and a controlled inflammatory response |
| M: Moisture balance | Desiccation or excess exudate and maceration | Dry beds slow migration; excess exudate digests matrix and periwound skin | Choose dressings that donate, retain or absorb moisture; compression, elevation, NPWT; treat the cause of excess fluid | Optimal moisture: moist but not wet, intact periwound skin |
| E: Epithelial (edge) advancement | Non-advancing or undermined edge, rolled edge (epibole), callus | Senescent cells, non-migrating keratinocytes, persisting protease activity, unaddressed cause | Reassess T, I and M and the cause; debride or refresh the edge; consider biopsy; advanced therapies, grafting or flap | Advancing edge with epithelial migration and reduction in wound size |`,
      subsections: [
        {
          title: 'T: Tissue management',
          content: `Non-viable tissue appears as black or brown **necrosis** and **eschar** (dry, leathery, firmly adherent), or yellow, cream or grey **slough** (moist, stringy or adherent fibrin, dead cells and debris). Non-viable tissue is a physical barrier to epithelial migration, a reservoir of bacteria and biofilm, a source of odour and an obstacle to accurate assessment, because you cannot measure the depth of a wound or see exposed bone beneath a cap of eschar. The principle is that non-viable tissue should be removed unless there is a specific reason to leave it.

The commonest specific reason is **stable dry eschar on an ischaemic limb**, especially the heel. Dry, intact, non-fluctuant eschar on a poorly perfused foot acts as a natural biological cover. Rehydrating it with a hydrogel or debriding it without first restoring blood flow converts a dry, stable wound into a wet, infected and enlarging one, and may cost the patient the limb. Assess perfusion (pulses, ankle–brachial pressure index, Doppler) before debriding any lower limb wound; if the limb is ischaemic, keep the eschar dry with a simple dry dressing or povidone-iodine paint and refer for vascular assessment.

The methods of debridement are described in detail later in this lecture. At the bedside the choice is driven by the amount of dead tissue, the urgency (spreading infection demands surgical debridement now), perfusion, pain, anticoagulation and the skills and facilities available.`,
        },
        {
          title: 'I: Infection and inflammation control',
          content: `All open wounds contain bacteria. The question is not whether bacteria are present but whether the host is controlling them. The International Wound Infection Institute describes a **wound infection continuum**:

1. **Contamination**, in which bacteria are present on the surface but not multiplying.
2. **Colonisation**, in which bacteria multiply without a host response or delay in healing.
3. **Local infection**, with covert (subtle) signs such as delayed healing, friable bleeding granulation, pocketing, increasing pain or new odour, or overt (classical) signs such as erythema, warmth, swelling, purulent discharge and wound breakdown.
4. **Spreading infection**, with cellulitis extending beyond the wound edge, lymphangitis, crepitus or spreading necrosis.
5. **Systemic infection**, with fever, sepsis or septic shock.

Sibbald's mnemonics are useful at the bedside. **NERDS** points to superficial critical colonisation or local infection (Non-healing, Exudate increased, Red friable granulation, Debris, Smell), which is usually managed topically. **STONEES** points to deeper or surrounding infection (Size increasing, Temperature raised, Os: probes to or exposed bone, New areas of breakdown, Erythema or oedema, Exudate, Smell), which usually needs systemic antibiotics as well. **Biofilm**, a community of bacteria embedded in a self-produced matrix that resists antibiotics and host defences, is thought to be present in most chronic wounds; it is disrupted by repeated cleansing, debridement and topical antiseptics (the "wound hygiene" approach), not by systemic antibiotics alone.

The I also stands for **inflammation**. Some wounds fail to heal because of non-infective inflammation: pyoderma gangrenosum, vasculitis, rheumatoid ulcers and contact dermatitis from a dressing product. Antimicrobials do nothing for these; the diagnosis must be made and the inflammation treated.`,
        },
        {
          title: 'M: Moisture balance',
          content: `The goal is a wound bed that is moist but not wet, with healthy, intact periwound skin. Too little moisture slows epithelial migration, causes pain and leaves dead tissue that will not separate. Too much moisture macerates the edge (white, soggy, wrinkled skin), enlarges the wound, damages periwound skin and soaks dressings, leading to strike-through and contamination.

The dressing is only one tool for moisture balance. The fluid comes from somewhere, and the source must be addressed: venous hypertension (compression and elevation), lymphoedema, heart failure, hypoalbuminaemia, infection, or a fistula or seroma. Dressings then **donate** moisture (hydrogels), **retain** it (films, hydrocolloids), or **absorb** it (alginates, hydrofibres, foams, superabsorbent pads), and negative pressure wound therapy actively removes it. The periwound skin is protected with a barrier film or zinc-based cream. A practical check: at each change, look at how much of the dressing is saturated. A dressing that is saturated and leaking well before its intended change interval is under-absorbent; one that is dry and stuck to the wound after several days is over-absorbent or the wrong type.`,
        },
        {
          title: 'E: Epithelial (edge) advancement',
          content: `A healthy healing edge is flat, pink and attached to the base, with a visible rim of new, shiny epithelium advancing inwards. A non-advancing edge may be:

- **Undermined:** the edge overhangs a cavity, typical of pressure injuries and infection; probe and measure it.
- **Rolled or thickened (epibole):** the epidermis has curled over the edge and stopped migrating; it must be refreshed by sharp debridement or silver nitrate.
- **Callused:** typical of the neuropathic diabetic foot; the callus is pared away and the cause (pressure) offloaded.
- **Macerated:** too wet; correct the moisture balance.
- **Raised, everted, nodular or bleeding:** suspicious of malignancy (for example Marjolin's ulcer); biopsy.
- **Held back by overgranulation (hypergranulation):** soft, shiny, raised granulation standing above the skin level stops the epithelium from crossing; exclude infection and excess moisture, then flatten it with a foam dressing applied with light pressure, a short course of a topical corticosteroid, or silver nitrate cautery.

Measurement makes the E objective. Record length, width and depth (or tracing or photograph with a scale) at baseline and every 2–4 weeks. A wound that has not reduced in area by about 40–50% after four weeks of correct care is unlikely to heal by twelve weeks and should be fully reassessed. The E step therefore forces a loop back: re-examine T, I and M, re-examine the patient and the cause, biopsy any doubtful edge, and consider advanced therapies, skin grafting or flap closure.`,
        },
        {
          title: 'Extensions: TIMERS and wound hygiene',
          content: `TIME has been extended in two widely cited ways. The **TIMERS** consensus (Atkin and colleagues, 2019) added **R** for **Repair and regeneration** of tissue (the advanced therapies, skin substitutes, grafts and flaps used when a well-prepared wound still does not close) and **S** for **Social and patient-related factors** (understanding, adherence, pain, finances, family support, mobility, nutrition, occupation and the patient's own goals). In Nigeria the S is often the decisive factor: a patient who cannot afford weekly dressings, who lives far from the hospital, or who prefers a traditional healer will not follow a plan that ignores these realities.

The **wound hygiene** consensus (2020) translated the biofilm research into four routine actions at every dressing change: **cleanse** the wound and periwound skin, **debride** the bed, **refashion** the wound edge, and **dress** the wound, usually with an antimicrobial if biofilm is suspected. These are simply the T, I and E of TIME performed at every visit rather than occasionally.`,
        },
        {
          title: 'Applying TIME at the bedside: a worked example',
          content: `A 58-year-old woman with type 2 diabetes has a 4 × 3 cm ulcer over the first metatarsal head for six weeks. Pedal pulses are palpable. The base is 60% yellow slough and 40% pale granulation, with a ring of thick callus. Exudate is moderate and the dressing smells. There is 1 cm of erythema but no fever, and the probe does not reach bone.

- **Patient and cause:** check glucose control, haemoglobin and albumin; the cause is pressure on a neuropathic foot, so arrange offloading (a total contact cast, removable walker or improvised felt pad and rest).
- **T:** sharp debridement of slough and callus at the bedside, since the foot is perfused.
- **I:** NERDS features with local erythema of less than 2 cm suggest local infection; cleanse, debride, apply an antimicrobial dressing, take a deep tissue specimen after debridement, and consider a short course of oral antibiotics according to local guidance; X-ray the foot for osteomyelitis.
- **M:** moderate exudate, so an alginate or hydrofibre (silver-containing if infection is the concern) under a foam or gauze pad; protect the periwound skin.
- **E:** the callused edge has been pared; measure and photograph, and review the area reduction at four weeks.`,
        },
      ],
    },
    {
      title: 'Systematic wound assessment before choosing a dressing',
      content: `A dressing can only be chosen after the wound has been described, and the description must be recorded so that the next doctor can tell whether the wound is improving. A complete assessment covers the patient, the cause, the wound itself and the patient's goals.

- **History:** cause and duration of the wound, previous treatment and dressings used (including traditional applications), pain, allergies (iodine, adhesives, latex, sulphonamides), diabetes, vascular disease, smoking, steroids, chemotherapy, HIV, sickle cell disease, nutrition, mobility, continence and social circumstances.
- **Site:** location influences dressing choice (joints need conformable products; the sacrum is exposed to faeces and urine; the face and hands need function preserved).
- **Size and depth:** length (head to toe) × width (side to side) × depth in centimetres; tunnels and undermining recorded by clock position; tracing or photograph with a scale and the date.
- **Wound bed:** percentages of each tissue type.
- **Exudate:** amount and type.
- **Edge and periwound skin:** maceration, excoriation, erythema, dermatitis, callus, induration, oedema.
- **Signs of infection:** NERDS and STONEES; systemic features.
- **Odour and pain:** before, during and after dressing change, on a 0–10 scale.`,
      subsections: [
        {
          title: 'Tissue type and its dressing goal',
          content: `| Wound bed appearance | Tissue | Goal | Typical dressing approach |
|---|---|---|---|
| Black or brown, dry, hard | Necrosis or eschar | Remove (if perfused) or keep dry (if ischaemic) | Sharp debridement; or hydrogel under a film to soften; dry dressing if ischaemic |
| Yellow, cream or grey, moist | Slough | Remove slough, manage exudate | Sharp or autolytic debridement; hydrofibre, alginate or hydrogel by exudate level |
| Red, granular, moist | Healthy granulation | Protect, maintain moisture | Foam, hydrocolloid, silicone contact layer, paraffin gauze |
| Dark red, friable, bleeds easily | Unhealthy granulation | Reduce bioburden | Antimicrobial dressing; look for infection or biofilm |
| Pink or pearly, at edges or islands | Epithelium | Protect fragile new tissue | Film, thin hydrocolloid, silicone, low-adherent dressing |
| Green or with purulent discharge | Infected | Treat infection | Cleanse, debride, antimicrobial dressing, systemic antibiotics if spreading |
| White bone, tendon or hardware visible | Exposed deep structure | Keep moist, cover early | Moist dressing or NPWT; refer for flap cover |`,
        },
        {
          title: 'Exudate amount and type',
          content: `| Exudate level | Description | Typical product |
|---|---|---|
| None (dry) | Wound bed dry, dressing dry at change | Hydrogel, film, thin hydrocolloid |
| Low | Bed moist, primary dressing lightly marked | Hydrocolloid, film, thin foam, contact layer |
| Moderate | Bed wet, primary dressing substantially marked | Foam, alginate, hydrofibre |
| High | Bed saturated, dressing soaked, may leak | Hydrofibre or alginate with foam or superabsorbent pad; consider NPWT; treat the source |

| Exudate type | Appearance | Usual meaning |
|---|---|---|
| Serous | Clear, straw-coloured, thin | Normal in inflammatory and proliferative phases; lymph leak or oedema if copious |
| Serosanguineous | Pink, thin | Common in early postoperative and granulating wounds |
| Sanguineous | Red, bloody | Trauma to granulation tissue, new vessel injury, malignancy |
| Seropurulent | Cloudy, yellow or tan | Developing infection |
| Purulent | Thick, yellow, green or brown, often offensive | Established infection; green with a sweet smell suggests Pseudomonas |`,
        },
        {
          title: 'A stepwise dressing selection algorithm',
          content: `1. Assess and correct the patient factors and the cause (perfusion, glucose, nutrition, oedema, pressure, infection).
2. Decide whether the limb is perfused; if not, keep dry necrosis dry and refer for vascular assessment before any debridement.
3. Deal with non-viable tissue (T) by the safest effective method of debridement.
4. Decide where the wound lies on the infection continuum (I); add an antimicrobial dressing for local infection and systemic antibiotics for spreading or systemic infection.
5. Match the primary dressing to the exudate (M): donate moisture to a dry bed, retain it on a low-exudate bed, absorb it from a wet bed.
6. Fill any cavity loosely, protect the periwound skin and choose a secondary and fixation layer suited to the site.
7. Write the goal, the products and the planned change date in the notes.
8. Measure the wound and review the edge (E) every 2–4 weeks; if the area is not falling as expected, return to the first step and reconsider the diagnosis.`,
        },
        {
          title: 'Setting the goal before the product',
          content: `Write the goal in the notes before naming a product, for example "debride slough and manage moderate exudate" or "protect epithelialising graft". The same wound may need different goals over time, and the dressing must change as the goal changes. Typical goals are: debride, absorb, hydrate, protect, reduce bioburden, control odour, control bleeding, reduce pain, prepare for grafting or keep the patient comfortable in palliative care. In palliative wounds (for example a fungating breast cancer) healing is not the goal; comfort, odour control, exudate control and dignity are.`,
        },
      ],
    },
    {
      title: 'Classification of dressings',
      content: `Dressings can be classified in several complementary ways. Examiners often ask for one classification with examples, so learn at least two.`,
      subsections: [
        {
          title: 'By function and layer',
          content: `- **Primary dressings** (wound contact): contact layers, alginates, hydrofibres, hydrogels, antimicrobials.
- **Secondary dressings** (absorbent or protective covers): gauze pads, foams, superabsorbent pads, films.
- **Combined or island dressings:** an absorbent pad with an adhesive border acting as both layers, typical of post-operative dressings.
- **Fixation layers:** tape, crepe or cotton bandage, tubular net, film.`,
        },
        {
          title: 'By interaction with the wound',
          content: `| Class | Definition | Examples |
|---|---|---|
| Passive (traditional) | Cover and absorb without actively modifying the wound environment | Cotton gauze, lint, cotton wool pads, simple non-adherent pads |
| Interactive (moisture-retentive) | Modify the environment, usually by managing moisture | Films, hydrocolloids, hydrogels, alginates, hydrofibres, foams, contact layers |
| Antimicrobial | Deliver an agent that reduces bacterial burden | Silver, iodine, honey, PHMB, DACC-coated dressings |
| Bioactive | Contain or stimulate biological components of healing | Collagen, protease-modulating matrices, hyaluronic acid, growth factors |
| Tissue-engineered and skin substitutes | Living or acellular biological constructs | Acellular dermal matrices, cultured epidermal autografts, cellular skin equivalents |
| Devices | Apply a physical therapy to the wound | Negative pressure wound therapy, compression systems, offloading devices |`,
        },
        {
          title: 'By material and form',
          content: `Dressings are also grouped by physical form: sheets, pads, ribbons and ropes (for cavities), gels, pastes, powders, beads, sprays and impregnated gauzes. The form matters as much as the material: a cavity must be loosely filled with a ribbon or rope so that the deep part heals first, whereas a flat sheet laid over a cavity leaves a dead space that fills with exudate and bridges over at the skin, creating an abscess. Never pack a cavity tightly; tight packing causes pain, ischaemia of the wound bed and delayed healing.`,
        },
      ],
    },
    {
      title: 'Traditional dressings and topical solutions',
      content: `Traditional dressings remain the most used products in Nigerian hospitals because they are cheap and familiar. They are not wrong in themselves; they are wrong when used without thought.`,
      subsections: [
        {
          title: 'Cotton gauze',
          content: `Gauze is absorbent, cheap and versatile. Its disadvantages are that it dries out and adheres to the wound, sheds fibres, is permeable to bacteria when wet (strike-through), offers poor thermal insulation, and needs frequent changes. Removal of dried gauze rips away new granulation and epithelium and is painful. Gauze is reasonable as a secondary dressing over a primary contact layer, for short-term packing after incision and drainage, and under NPWT. **Wet-to-dry gauze**, in which moist gauze is allowed to dry and then pulled off, is a form of non-selective mechanical debridement; it removes healthy tissue with dead tissue, is painful, and is no longer recommended as routine care. If gauze adheres, soak it off with warm saline rather than tearing it.`,
        },
        {
          title: 'Paraffin gauze and other low-adherent layers',
          content: `Paraffin-impregnated tulle (tulle gras) is an open-weave gauze impregnated with soft paraffin. It is cheap and widely available and is used on burns, skin grafts, donor sites and superficial wounds. Granulation tissue grows into the mesh if left too long, so a single layer is used, covered with an absorbent pad, and it is changed or moistened before it dries. Chlorhexidine-impregnated tulle adds a mild antiseptic. Knitted viscose and perforated film-faced pads are low-adherent alternatives for clean, low-exudate wounds.`,
        },
        {
          title: 'Cleansing solutions and antiseptics',
          content: `| Solution | Notes |
|---|---|
| Normal saline 0.9% or clean drinking-quality water | First-line cleanser for most wounds; tap water of drinking quality is as safe as saline for cleansing lacerations and chronic wounds in published trials; warm it to body temperature |
| Povidone-iodine 10% | Broad-spectrum antiseptic; useful for skin preparation, contaminated wounds and painting dry ischaemic eschar; systemic absorption on large wounds; avoid in thyroid disease, pregnancy, lactation and neonates |
| Chlorhexidine 0.05% (aqueous for wounds) | Antiseptic with residual activity; alcoholic preparations are for intact skin only; rare anaphylaxis; avoid contact with eyes, middle ear and meninges |
| Hydrogen peroxide 3% | Foams and lifts debris but is cytotoxic and has caused gas embolism when used under pressure in closed cavities; avoid in deep or closed spaces |
| Sodium hypochlorite (Dakin's solution, Eusol) | Effective against bacteria but cytotoxic at traditional strengths; Eusol (chlorinated lime and boric acid) is still common in Nigeria but is widely discouraged in modern guidelines; if used at all, use briefly for heavily contaminated wounds and stop once clean |
| Hypochlorous acid and super-oxidised solutions | Lower-toxicity modern alternatives; also used for wound irrigation |
| Acetic acid 1–5% | Lowers pH; traditionally used against Pseudomonas; can irritate |
| Polyhexanide (PHMB) and betaine solutions | Low-toxicity antiseptic cleansers that also disrupt biofilm; used in wound hygiene protocols |
| Gentian violet 0.5% | Historical antiseptic; stains, and is best confined to intact skin or very limited use |

The principle is that a clean granulating wound needs only saline or water. Antiseptics are reserved for wounds that are contaminated, infected or at high risk, and are used for a defined period. Cytotoxic agents poured daily onto healthy granulation tissue for weeks delay healing.`,
        },
      ],
    },
    {
      title: 'Modern moisture-retentive dressings',
      content: `The interactive dressings developed since the 1970s each manage moisture in a different way. The house officer should know the mechanism of each family, because the mechanism predicts the indication and the contraindication. Brand names vary between hospitals and pharmacies; learn the generic family and recognise the local brands.

| Family | Composition and mechanism | Best for | Avoid or caution |
|---|---|---|---|
| Films | Thin transparent polyurethane with adhesive; semi-permeable | Superficial, epithelialising or closed wounds; IV sites; secondary cover; prevention of friction | Moderate to heavy exudate; fragile skin (stripping); infected wounds |
| Hydrocolloids | Carboxymethylcellulose, pectin, gelatin in an adhesive matrix on a film or foam backing; occlusive; form a gel with exudate | Low to moderate exudate, granulating or sloughy wounds, autolytic debridement, minor burns, pressure injuries | Infected wounds; heavy exudate; ischaemic or diabetic foot ulcers; fragile skin |
| Hydrogels | Water-rich cross-linked polymer gels or sheets; donate moisture | Dry wounds, softening eschar and slough (if perfused), painful superficial wounds, radiation skin reactions | Heavily exuding wounds (maceration); dry ischaemic eschar |
| Alginates | Calcium (or calcium-sodium) alginate fibres from brown seaweed; ion exchange with sodium in exudate forms a gel; haemostatic | Moderate to heavy exudate, cavities (rope), bleeding wounds, donor sites | Dry wounds (adhere and dehydrate); need a secondary dressing |
| Hydrofibres (gelling fibres) | Sodium carboxymethylcellulose fibres; absorb vertically into a cohesive gel, little lateral spread | Moderate to heavy exudate, cavities, periwound maceration risk, partial-thickness burns | Dry wounds; need a secondary dressing |
| Foams | Polyurethane or silicone foam, often with a film backing and silicone or adhesive border; absorb and insulate | Moderate to high exudate, granulating wounds, under compression, pressure injury prevention over bony prominences | Dry wounds; very heavy exudate unless a superabsorbent is added |
| Silicone and other contact layers | Perforated soft silicone or polyamide mesh; non-adherent | Fragile skin, skin tears, grafts, painful wounds, epidermolysis bullosa | Need a secondary absorbent dressing |
| Superabsorbent pads | Polyacrylate polymers that lock fluid as a gel | Very heavy exudate as a secondary dressing | Can dry low-exudate wounds; bulk under compression |`,
      subsections: [
        {
          title: 'Films',
          content: `Polyurethane films are transparent, waterproof but breathable, and impermeable to bacteria. They allow inspection of the wound without removal, protect against friction and shear, and are excellent over clean sutured wounds, superficial abrasions, donor sites with low exudate, cannula sites and as a waterproof cover over a primary dressing. Because they cannot absorb, fluid collects under them on exuding wounds and macerates the skin. On fragile or elderly skin they must be removed by stretching the film parallel to the skin surface rather than peeling upwards, to avoid skin stripping.`,
        },
        {
          title: 'Hydrocolloids',
          content: `When a hydrocolloid absorbs exudate it forms a soft, yellowish gel that keeps the wound moist and promotes autolytic debridement. The gel often has an unpleasant smell and looks like pus when the dressing is removed; this is normal and must not be confused with infection (cleanse and reassess the wound). Hydrocolloids are occlusive and waterproof, can stay on for 3–7 days, and the thin versions protect epithelialising wounds and areas at risk of friction. Because they are occlusive and reduce oxygen at the surface, they are avoided on clinically infected wounds and on ischaemic or diabetic foot ulcers where anaerobic infection may develop unseen. Their strong adhesive can tear fragile skin.`,
        },
        {
          title: 'Hydrogels',
          content: `Hydrogels are mostly water held in a polymer network (for example starch, carboxymethylcellulose or polyethylene glycol based). They donate moisture to dry tissue and soften eschar and slough for autolytic debridement, and they cool and soothe painful superficial wounds and radiation skin reactions. Amorphous gel is applied in a layer of about 3–5 mm and covered with a film or non-adherent secondary dressing; sheet hydrogels are used on flat superficial wounds. Applied to a wet wound, a hydrogel causes maceration. Applied to stable eschar on an ischaemic foot, it can trigger wet gangrene.`,
        },
        {
          title: 'Alginates and hydrofibres',
          content: `Both are fibrous dressings that turn into a gel as they absorb exudate. Calcium alginate exchanges calcium ions for sodium ions in the exudate; the released calcium aids haemostasis, which is why alginates are used on bleeding donor sites and after sharp debridement. Alginates should be placed within the wound margin and need a moist wound to gel; on a dry wound they stick and dehydrate it. Hydrofibre dressings absorb more fluid per unit weight and retain it in a cohesive sheet that wicks vertically, so exudate does not spread sideways onto the periwound skin. They are removed in one piece, which makes them useful as cavity ribbons. Both are available with silver for infected wounds.`,
        },
        {
          title: 'Foams',
          content: `Foams absorb moderate to heavy exudate, insulate the wound, cushion it against pressure and are comfortable under compression bandages. Silicone-bordered foams are atraumatic on removal and can be lifted to inspect the wound and reapplied. Prophylactic multilayer silicone foam dressings applied to the sacrum and heels of high-risk patients (for example in intensive care) reduce the incidence of pressure injuries, and are now part of international pressure injury prevention guidelines, though they never replace repositioning. Cavity foams are available but foam must never be cut into small pieces and left in a cavity without counting, because fragments are easily retained.`,
        },
        {
          title: 'Odour control and bioactive dressings',
          content: `- **Activated charcoal dressings** adsorb odour molecules and are useful for fungating, necrotic or infected wounds; they lose effect when wet, so they are placed behind an absorbent layer.
- **Topical metronidazole gel (0.75–0.8%)** applied to malignant or anaerobically infected wounds reduces odour; oral metronidazole is an alternative.
- **Collagen and protease-modulating dressings** (for example oxidised regenerated cellulose with collagen) bind excess MMPs in chronic wounds; evidence is modest, and they are used only after the wound has been prepared with TIME.
- **Hyaluronic acid and other bioactive products** are expensive and have limited evidence for routine use.`,
        },
      ],
    },
    {
      title: 'Antimicrobial dressings and stewardship',
      content: `Antimicrobial dressings reduce the bacterial load in the wound and in the dressing itself. They are indicated for wounds with local infection, wounds at high risk of infection (for example burns or a diabetic foot ulcer in a patient with poor immunity), wounds with suspected biofilm, and as an adjunct to systemic antibiotics in spreading infection. They are not indicated for clean, healing wounds, and they are not a substitute for debridement, drainage or systemic antibiotics when those are needed.

The **two-week challenge** is the accepted principle of stewardship for antimicrobial dressings: use the product for about two weeks, then reassess. If the signs of infection have resolved, stop the antimicrobial and change to a non-antimicrobial dressing. If the wound has improved but signs of infection persist, continue with regular review. If there is no improvement, reconsider the diagnosis (ischaemia, osteomyelitis, malignancy, non-adherence), take specimens and consider a different antimicrobial or systemic treatment.`,
      subsections: [
        {
          title: 'Silver',
          content: `Ionic silver binds bacterial cell membranes, enzymes and DNA and is active against a broad range of organisms, including MRSA and Pseudomonas. It is delivered in alginates, hydrofibres, foams, nanocrystalline meshes, contact layers and creams. **Silver sulfadiazine 1% cream** has been used for decades on burns; it forms a pseudo-eschar that complicates depth assessment, can cause a transient leucopenia, and is avoided in sulphonamide allergy, in neonates and premature infants (risk of kernicterus), near term in pregnancy and in G6PD deficiency (risk of haemolysis), which is relevant in Nigerian practice. Modern silver dressings release silver slowly and are changed every 3–7 days according to the product. Silver can stain tissue grey (argyria is rare with dressings), and silver dressings are removed before MRI scanning and before radiotherapy to the area. Evidence that silver improves healing of chronic wounds is weak; its role is in managing bioburden over a defined period.`,
        },
        {
          title: 'Iodine',
          content: `Povidone-iodine and cadexomer iodine release iodine slowly into the wound. Cadexomer iodine (as ointment, paste or powder) also absorbs exudate and debrides slough, changing colour from brown to grey or white as the iodine is used up, which signals that a change is due. The British National Formulary limits cadexomer iodine to a maximum of 50 g in a single application, 150 g in a week, and a course of no more than three months. Iodine is avoided in thyroid disease, in pregnancy and breastfeeding, in neonates and young infants, in severe renal impairment, with lithium therapy and on large wound areas such as extensive burns, because of the risk of systemic iodine absorption and thyroid dysfunction.`,
        },
        {
          title: 'Honey and sugar',
          content: `Medical-grade honey (sterilised by gamma irradiation, often of Manuka origin) is antibacterial through its high osmolarity, low pH, hydrogen peroxide production by glucose oxidase, and, in Manuka honey, methylglyoxal. It deodorises, promotes autolytic debridement and reduces inflammation. A Cochrane review found that honey probably heals partial-thickness burns faster than conventional dressings, while evidence for chronic wounds is less certain. Honey draws fluid into the wound, so exudate often increases at first and the secondary dressing must be absorbent. Unprocessed table honey may contain Clostridium spores and other contaminants and is not sterile; it is not used in infants or on deep wounds. Granulated sugar has a similar osmotic action and has been used in Nigerian and other African practice for infected and sloughy wounds; evidence comes mostly from case series, but it is cheap and safe in experienced hands when applied to a clean bed and changed at least daily.`,
        },
        {
          title: 'Other antimicrobial technologies',
          content: `- **Polyhexamethylene biguanide (PHMB):** in gauzes, foams and solutions; low cytotoxicity and low reported resistance.
- **Dialkylcarbamoyl chloride (DACC):** a hydrophobic coating that binds bacteria to the dressing so they are removed at each change; no chemical is released.
- **Chlorhexidine-impregnated tulle and gels:** mild antiseptic activity for low-risk wounds.
- **Topical antibiotics** (fusidic acid, mupirocin, neomycin, gentamicin creams) are generally discouraged on wounds because they select for resistance and cause contact sensitisation; mupirocin is reserved for decolonisation protocols, and topical metronidazole for odour.`,
        },
        {
          title: 'When systemic antibiotics are needed',
          content: `Systemic antibiotics are indicated for spreading or systemic infection: cellulitis extending more than about 2 cm beyond the wound edge, lymphangitis, crepitus, osteomyelitis, deep abscess, necrotising infection or sepsis. Take tissue specimens (deep tissue or bone after cleansing and debridement, not a superficial swab of slough) before starting antibiotics where possible, start empirical therapy according to local guidance, and narrow according to culture. Necrotising soft tissue infection is a surgical emergency: no dressing or antibiotic replaces urgent radical debridement.`,
        },
      ],
    },
    {
      title: 'Debridement methods and products',
      content: `Debridement is the T of TIME and the I of wound hygiene. It removes dead tissue, foreign material, biofilm and senescent cells, converts a chronic wound into an acute one, and allows accurate assessment. The method depends on the wound, the patient and the resources.

| Method | How it works | Advantages | Disadvantages and cautions |
|---|---|---|---|
| Surgical (in theatre) | Excision of all non-viable tissue back to bleeding tissue under anaesthesia | Fastest and most complete; essential for necrotising infection, extensive necrosis and abscess | Needs anaesthesia and theatre; removes some viable tissue; bleeding |
| Conservative sharp (bedside) | Scalpel, curette, scissors and forceps remove loose slough and necrosis above viable tissue | Quick, cheap, can be done on the ward by trained staff | Needs perfusion, skill and good light; caution with anticoagulation; stop at viable tissue or pain |
| Autolytic | Moisture-retentive dressings allow the body's enzymes and phagocytes to liquefy dead tissue | Selective, painless, simple, cheap | Slow (days to weeks); risk of maceration; not for infected or ischaemic wounds |
| Enzymatic | Applied proteolytic enzymes (for example collagenase; bromelain-based products for burns) | Selective; useful when sharp debridement is not possible | Costly, limited availability, may irritate surrounding skin |
| Mechanical | Wet-to-dry gauze, irrigation under pressure, monofilament debridement pads | Wet-to-dry is cheap; monofilament pads are fast and relatively painless | Wet-to-dry is non-selective and painful; pressure irrigation can drive bacteria into tissue |
| Biological (larval) | Sterile Lucilia sericata larvae secrete enzymes, ingest debris and are antibacterial | Highly selective, effective on sloughy wounds | Availability, patient acceptance, need for specialist supply |
| Hydrosurgical and ultrasonic | High-velocity water jet or low-frequency ultrasound removes tissue | Precise, used in burns and complex wounds | Expensive equipment; aerosolisation of bacteria |`,
      subsections: [
        {
          title: 'Choosing a method',
          content: `1. Spreading infection, gas, abscess or extensive necrosis: urgent surgical debridement in theatre.
2. Perfused wound with loose slough: bedside sharp debridement, then a moisture-appropriate dressing.
3. Perfused wound, patient unsuitable for sharp debridement: autolytic debridement with hydrogel (dry slough) or hydrocolloid or hydrofibre (moist slough), reviewed every few days.
4. Ischaemic limb with dry stable eschar: do not debride; keep dry, assess and revascularise first.
5. Fungating malignant wound: avoid aggressive debridement because of bleeding; gentle cleansing and odour control.`,
        },
        {
          title: 'Bedside sharp debridement safely',
          content: `Obtain consent, give analgesia (topical lidocaine gel or local infiltration where appropriate) and good light. Confirm adequate perfusion and check the clotting status of patients on anticoagulants. Use sterile instruments; lift slough with forceps and cut at the junction of dead and living tissue, removing only what is clearly non-viable. Stop at bleeding, pain or uncertainty, and never cut blindly near tendons, vessels, nerves or joint capsules. Control bleeding with pressure, an alginate or silver nitrate. Document what was removed and the appearance of the bed afterwards, and send tissue for culture or histology if indicated.`,
        },
      ],
    },
    {
      title: 'Negative pressure wound therapy and advanced therapies',
      content: `Negative pressure wound therapy (NPWT) applies controlled sub-atmospheric pressure to the wound through an open-cell foam or gauze filler sealed under an adhesive film and connected by tubing to a pump and canister. It was popularised by Argenta and Morykwas in 1997 and is now standard in plastic, orthopaedic, trauma and general surgical practice.

Its mechanisms are macrodeformation (the foam contracts, drawing the wound edges together), microdeformation (cell stretch at the foam–wound interface stimulates proliferation and angiogenesis), removal of exudate and the proteases it contains, reduction of oedema, maintenance of a closed, moist, warm environment, and fewer dressing changes. The classic setting is continuous negative pressure of 125 mmHg, with a working range of about 50–150 mmHg; lower pressures are used over skin grafts, in children, near vessels and in patients with pain or bleeding risk. Dressings are typically changed every 48–72 hours (about three times a week), or more often in infected wounds.`,
      subsections: [
        {
          title: 'Indications and contraindications of NPWT',
          content: `| Indications | Contraindications | Cautions |
|---|---|---|
| Large acute or traumatic wounds and open fractures awaiting cover | Malignancy in the wound (except palliative use by specialists) | Active bleeding, anticoagulation, difficult haemostasis |
| Dehisced surgical wounds, including sternal and abdominal | Untreated osteomyelitis | Infected wounds (debride first, change more often) |
| Diabetic foot wounds after debridement or amputation | Unexplored or non-enteric fistulae | Proximity to vessels, anastomoses, nerves or organs (use a protective layer) |
| Pressure injuries and chronic wounds after preparation | Necrotic tissue with eschar left in the wound | Poor nutrition and ischaemia (will not heal regardless) |
| Securing split-skin grafts and dermal substitutes | Exposed blood vessels, nerves, anastomotic sites or organs without protection | Patients who cannot understand or manage the device alarms |
| Closed incisions at high risk of infection (prophylactic incisional NPWT) | | Children (lower pressures) |`,
        },
        {
          title: 'Safety rules for NPWT',
          content: `- Debride the wound thoroughly before applying NPWT; it is not a substitute for debridement.
- Count every piece of foam or gauze placed in the wound and record the number on the dressing and in the notes; retained foam causes chronic infection and sinus formation.
- Protect exposed vessels, tendons and bowel with a non-adherent contact layer, or do not use NPWT.
- If the canister fills rapidly with fresh blood, stop the therapy, apply pressure and call a senior; exsanguination from vessels eroded by NPWT has been reported.
- If the seal fails or the pump is off for more than about two hours, remove the dressing and replace it or change to a conventional dressing, because a sealed wound without suction becomes a closed collection.
- Protect the periwound skin with a barrier film and avoid stretching the drape, which causes tension blisters.`,
        },
        {
          title: 'Other advanced therapies',
          content: `- **Skin substitutes and dermal matrices:** acellular dermal matrices (bovine collagen with glycosaminoglycan, or processed human or porcine dermis) form a neodermis that is later grafted; cultured keratinocytes are used in major burns. They are costly and need specialist care.
- **Growth factors:** recombinant platelet-derived growth factor (becaplermin) gel has been licensed in some countries for neuropathic diabetic foot ulcers; it is not widely available and is reserved for specialists. Autologous platelet-rich plasma is used in some centres with variable evidence.
- **Hyperbaric oxygen therapy:** may reduce major amputation in selected ischaemic diabetic foot ulcers, but evidence is mixed and access in Nigeria is very limited.
- **Compression therapy and offloading:** not dressings, but essential partners. Venous leg ulcers will not heal without compression (after the ankle–brachial pressure index excludes significant arterial disease), and neuropathic plantar ulcers will not heal without offloading. A dressing used without the right partner therapy is wasted.`,
        },
      ],
    },
    {
      title: 'The dressing change: technique and frequency',
      content: `A dressing change is a clinical procedure. Done well it is safe, quick and nearly painless; done poorly it introduces infection, damages tissue and teaches patients to dread the dressing trolley.`,
      subsections: [
        {
          title: 'Step-by-step procedure',
          content: `1. Check the plan: what dressing, why, and when the last change was done.
2. Explain the procedure, obtain consent and give analgesia beforehand where needed (oral analgesia 30–60 minutes before, or topical lidocaine for painful ulcers).
3. Position the patient comfortably, ensure privacy and good light, and protect the bedding.
4. Perform hand hygiene and put on gloves and an apron; use **aseptic non-touch technique** (ANTT): identify key parts and key sites (the sterile surfaces of dressings and instruments, and the wound) and never touch them with anything non-sterile.
5. Remove the old dressing gently, soaking adherent material with warm saline; stretch films parallel to the skin; use an adhesive remover on fragile skin. Inspect the old dressing for amount, colour and odour of exudate.
6. Change gloves, assess the wound (size, bed, edge, periwound, infection) and photograph or trace it at agreed intervals.
7. Cleanse with warm saline or water (irrigation with a syringe for cavities and debris), cleanse the periwound skin, and debride if indicated.
8. Protect the periwound skin with a barrier film or cream.
9. Apply the primary dressing (cut to the wound size for alginates and hydrofibres, overlapping by about 2–3 cm onto intact skin for adhesive dressings), then the secondary and fixation layers. Fill cavities loosely.
10. Document the assessment, the products used, the number of packing pieces, pain, and the date of the next change; dispose of waste safely.`,
        },
        {
          title: 'How often to change',
          content: `There is no single interval; the dressing is changed when it has done its job, not by habit. Factors are the exudate level, the product's capacity and wear time, signs of infection, and the need to inspect.

| Situation | Typical change interval |
|---|---|
| Closed clean surgical incision | Leave the original dressing for about 48 hours unless soaked, leaking or infection is suspected; thereafter showering is usually permitted and a simple dressing or none is needed |
| Clean granulating wound with foam or hydrocolloid | Every 3–7 days |
| Moderately exuding wound with alginate or hydrofibre | Every 1–3 days, guided by saturation |
| Infected or heavily exuding wound | Daily, or more often if strike-through occurs |
| NPWT | Every 48–72 hours |
| Skin graft under a tie-over or NPWT | First inspection usually at about 3–7 days according to surgeon preference |
| Donor site under alginate, film or foam | Often left until healing at about 10–14 days unless infected or soaked |

Every unnecessary change cools the wound, disturbs new tissue, risks contamination, causes pain and costs money. Change early if the dressing is soaked, leaking, displaced, malodorous, or if the patient has new pain, fever or spreading redness.`,
        },
        {
          title: 'Pain at dressing change',
          content: `Pain is a common reason for patients to avoid treatment and is often under-recognised. Ask about pain before, during and after each change. Reduce it by giving analgesia in advance, using atraumatic dressings (silicone contact layers, hydrofibres, hydrogels) instead of adherent gauze, soaking dressings off, warming solutions, allowing the patient to call a pause, and avoiding unnecessary changes. Increasing pain in a previously comfortable wound is a warning sign of infection or ischaemia. Major burn or large wound dressings in children may need ketamine or general anaesthesia.`,
        },
        {
          title: 'Dressing the acute surgical and traumatic wound',
          content: `For a closed surgical incision, guidelines from WHO and NICE recommend a simple sterile dressing; advanced dressings have not been shown to reduce surgical site infection compared with standard dressings. Prophylactic incisional NPWT may be considered in high-risk primary closed wounds (for example obese patients or contaminated procedures), weighed against cost. For lacerations, cleanse with drinking-quality water or saline, close if appropriate, and cover with a simple non-adherent dressing or adhesive strips; facial wounds may be left open with a thin layer of ointment. For abrasions, remove embedded gravel and dirt thoroughly within the first day to prevent traumatic tattooing, then use a moisture-retentive dressing. Tetanus prophylaxis is checked for every open wound.`,
        },
      ],
    },
    {
      title: 'Special wounds and special patient groups',
      content: `Some wounds and some patients need specific dressing strategies. These are the situations the house officer meets most often.`,
      subsections: [
        {
          title: 'Burns',
          content: `After first aid (cooling with cool running water for about 20 minutes within the first three hours; never ice) and resuscitation, superficial burns need only moisturiser. Superficial partial-thickness burns heal with moisture-retentive or low-adherent dressings (paraffin gauze, silicone contact layers, hydrofibre with or without silver, foams, or medical honey), changed infrequently. Deep partial- and full-thickness burns are covered with antimicrobial dressings (silver sulfadiazine or silver dressings) while planning early excision and grafting. Facial burns are often managed open with a bland ointment. Cling film is an excellent temporary dressing for transfer because it is clean, transparent and non-adherent. Avoid traditional applications such as raw eggs, toothpaste, palm oil and herbal pastes, which contaminate the wound and obscure assessment.`,
        },
        {
          title: 'Skin grafts and donor sites',
          content: `A split-skin graft needs immobilisation, contact with the bed and freedom from shear, haematoma, seroma and infection. It is covered with a non-adherent layer (paraffin gauze or silicone), a bolster or tie-over of moist cotton wool or foam, and an immobilising bandage or splint; NPWT at low pressure is an effective alternative on irregular or mobile beds. Donor sites are partial-thickness wounds that heal by epithelialisation from adnexal structures; moist dressings (alginate, hydrofibre, film or foam) reduce pain and speed healing compared with dry gauze. Leave the donor dressing undisturbed unless soaked or infected, and reinforce rather than remove an adherent but clean dressing.`,
        },
        {
          title: 'Chronic wounds by cause',
          content: `| Wound | Essential partner therapy | Dressing notes |
|---|---|---|
| Venous leg ulcer | Compression after ABPI (usually 0.8–1.3 for full compression), elevation, exercise | Simple low-adherent or foam dressing under compression; emollient and steroid for venous eczema |
| Arterial ulcer | Vascular assessment and revascularisation | Keep dry ischaemic tissue dry; avoid occlusive and debriding dressings until perfusion restored |
| Diabetic foot ulcer | Offloading, glucose control, vascular and infection assessment, debridement | Avoid occlusive hydrocolloids; inspect frequently; antimicrobial dressing if infected |
| Pressure injury | Repositioning, support surface, nutrition, continence care | Foams over bony prominences; manage moisture from incontinence |
| Sickle cell leg ulcer | Treat the haematological disease, compression where tolerated, rest | Painful; atraumatic dressings and good analgesia |
| Malignant fungating wound | Oncology treatment where possible; palliative care | Odour (charcoal, metronidazole), bleeding (alginate, topical tranexamic acid), exudate, dignity |`,
        },
        {
          title: 'Children',
          content: `Children's skin is thin and absorbs topical agents readily, so iodine and large-area silver are used cautiously, and silver sulfadiazine is avoided in neonates. Silicone and other atraumatic dressings, secure but gentle fixation (tubular bandages rather than tape), distraction and adequate analgesia or sedation make dressing changes tolerable. Long-wear dressings reduce the number of distressing changes. Unprocessed honey is not used in infants. Always consider non-accidental injury in a child with an unexplained wound or burn pattern.`,
        },
        {
          title: 'Older adults',
          content: `Ageing skin has a thinner epidermis, flatter dermo-epidermal junction and less collagen, so it tears easily (skin tears) and is injured by adhesives. Use silicone dressings, avoid strong adhesive tapes, remove dressings with adhesive removers, and mark the direction of removal on skin-tear dressings so that the flap is not lifted. Older patients often have several causes of poor healing at once (malnutrition, anaemia, diabetes, vascular disease, immobility, polypharmacy and cognitive impairment), so the patient-level assessment before TIME is especially important.`,
        },
        {
          title: 'Pregnancy and breastfeeding',
          content: `Most moisture-retentive dressings are safe in pregnancy. The main concerns are systemic absorption of iodine (which can cause fetal and neonatal hypothyroidism, so iodine-based products are avoided on wounds, especially large ones, during pregnancy and breastfeeding), silver sulfadiazine near term, and the safety of any systemic antibiotic chosen. Caesarean section wounds are dressed as any closed surgical incision; obese women with high-risk wounds are among those in whom prophylactic incisional NPWT has been studied.`,
        },
      ],
    },
    {
      title: 'Complications of dressings and their management',
      content: `Dressings themselves can harm. The commonest complications are preventable with correct selection and technique.

| Complication | Cause | Prevention and management |
|---|---|---|
| Maceration of the edge and periwound skin | Dressing under-absorbent or changed too infrequently, or hydrogel or hydrocolloid on a wet wound | Increase absorbency, shorten the interval, treat oedema, protect skin with barrier film |
| Desiccation and adherence | Gauze or alginate on a dry wound; dressing left too long | Use a moisture-donating or low-adherent dressing; soak off adherent dressings |
| Medical adhesive-related skin injury (MARSI) | Skin stripping, tension blisters, irritant and allergic dermatitis from tapes and adhesive borders | Silicone adhesives, barrier films, no stretching of tape, adhesive removers, remove low and slow |
| Allergic contact dermatitis | Sensitisation to lanolin, topical antibiotics, fragrances, rubber, colophony in adhesives, iodine | Stop the product, topical steroid to surrounding skin, record the allergy, patch testing if recurrent |
| Infection under occlusion | Occlusive dressing over unrecognised infection, especially in ischaemic or diabetic feet | Assess before occluding; inspect frequently; remove at any sign of infection |
| Retained dressing material | Uncounted gauze or foam in cavities | Use single long pieces where possible; count in and out; document numbers |
| Systemic toxicity | Iodine on large wounds (thyroid dysfunction, metabolic acidosis), silver sulfadiazine (leucopenia, haemolysis in G6PD deficiency), excessive hypochlorite | Respect dose and area limits; avoid in at-risk groups |
| Bleeding | Removal of adherent dressing, NPWT near vessels, fungating tumours | Atraumatic dressings, alginate or pressure, stop NPWT and escalate if brisk |
| Constriction and pressure injury | Tight circumferential bandages, especially over swelling or under casts | Check distal circulation, apply bandages from distal to proximal with even tension, elevate |
| Toxic shock syndrome | Rare, mostly with packing or burns in children | Suspect with fever, rash and shock after a minor wound; remove packing and treat urgently |`,
      subsections: [
        {
          title: 'When to escalate to a senior or specialist',
          content: `- Spreading cellulitis, crepitus, rapidly progressive pain or necrosis, or systemic sepsis.
- Exposed bone, tendon, joint, hardware, vessel or bowel.
- A wound that has not improved after 2–4 weeks of correct care, or has not healed in 12 weeks.
- Suspicion of malignancy (raised, rolled or everted edge; exuberant granulation; bleeding; a long-standing ulcer or scar that changes).
- An ischaemic limb or an absent pulse.
- Large burns, burns of special areas (face, hands, feet, perineum, flexures), and circumferential burns.
- Any wound in a patient who is deteriorating, or a family unable to continue care at home.`,
        },
      ],
    },
    {
      title: 'Wound care in resource-limited settings',
      content: `In most Nigerian public hospitals patients or their families buy dressing materials, antiseptics and analgesics before each change, and modern dressings may be unavailable or unaffordable. Good wound care is still possible because its core is not the product but the principles: treat the patient, treat the cause, apply TIME, and choose the simplest effective dressing. Many of the most important interventions cost little: sharp debridement, saline or clean water, elevation, a simple compression bandage, offloading, nutrition and patient education.`,
      subsections: [
        {
          title: 'Practical choices on a limited budget',
          content: `| Goal | Affordable approach | Notes |
|---|---|---|
| Cleansing | Boiled and cooled water or normal saline, warmed | Equivalent to commercial cleansers for most wounds |
| Debridement | Bedside sharp debridement by trained staff | Fastest and cheapest; avoid prolonged Eusol use as a "debrider" |
| Bioburden | Short courses of povidone-iodine, sugar or honey dressings; hypochlorite briefly for heavily contaminated wounds | Stop once the wound is clean; the two-week rule applies |
| Moisture | Paraffin gauze with gauze pad; petroleum jelly on gauze; cling film over superficial wounds | Change before the gauze dries |
| Exudate | Layered gauze and cotton wool pads, changed according to saturation | Treat oedema with elevation and compression |
| NPWT | Improvised systems using sterile gauze or foam, a drain, an occlusive film and wall or portable suction | Described in West African practice; requires the same safety rules on pressure, counting and monitoring |
| Graft fixation | Tie-over bolster with paraffin gauze and moist cotton wool | Cheap and effective |

Talk to the family about cost openly. A plan that requires daily expensive dressings for six weeks will fail; a plan that uses one sharp debridement, a few days of an antimicrobial and then simple, infrequent dressings may succeed. Where possible, consolidate supplies into a standard ward dressing pack and teach families to perform clean dressing changes at home, with clear instructions on warning signs.`,
        },
        {
          title: 'Traditional remedies and patient beliefs',
          content: `Many patients arrive having applied herbal preparations, ash, palm oil, kerosene, toothpaste, raw egg or animal dung to wounds and burns, or after scarification by traditional healers. These applications contaminate wounds, cause chemical injury and delay presentation, and they are a recognised route to tetanus and to severe infection. Ask about them without judgement, remove the material gently, and explain clearly what to use instead. Some traditional practices (honey, sugar, keeping a wound clean and covered) are consistent with modern principles and can be endorsed, which builds trust.`,
        },
        {
          title: 'Systems that improve outcomes',
          content: `- A standard ward wound chart structured by TIME, with size and photographs at agreed intervals.
- A short hospital dressing formulary listing one or two products in each family, with clear indications, so that choices are consistent and stock is predictable.
- Daily review of every wound on the ward round, with a stated goal and planned change date.
- Nurse-led wound clinics with doctor support, and early referral of non-healing wounds to plastic surgery.
- Infection prevention: hand hygiene, dedicated dressing trolleys, sterile packs, and avoidance of multi-use antiseptic bottles that become contaminated.`,
        },
      ],
    },
  ],
  keyPoints: [
    'A dressing controls the wound environment; it does not replace treatment of the patient and the cause of the wound',
    'Moist wound healing (Winter 1962) roughly doubles the speed of epithelialisation compared with a dry scab and does not increase infection',
    'TIME is the core framework of modern wound care: T = Tissue management (debride non-viable tissue), I = Infection and inflammation control, M = Moisture balance, E = Epithelial (edge) advancement',
    'TIMERS adds R (repair and regeneration) and S (social and patient factors); wound hygiene adds cleanse, debride, refashion the edge and dress at every change',
    'Do not debride or rehydrate dry, stable eschar on an ischaemic limb until perfusion has been assessed and, where possible, restored',
    'Choose the dressing by the wound bed and exudate: hydrogel for dry, hydrocolloid or film for low exudate, foam, alginate or hydrofibre for moderate to high exudate',
    'Alginates are haemostatic and need moisture to gel; hydrofibres wick vertically and protect the periwound skin',
    'Antimicrobial dressings are for infected or high-risk wounds and are reviewed after a two-week challenge, then stopped when infection has resolved',
    'Spreading infection needs systemic antibiotics and often surgical debridement; topical products alone are inadequate',
    'NPWT runs typically at 125 mmHg continuous, is changed every 48–72 hours, and is contraindicated over malignancy, untreated osteomyelitis, unexplored fistulae, necrotic eschar and unprotected vessels or organs',
    'Change dressings when they have done their job, not by habit: each change cools, disturbs and contaminates the wound',
    'A wound that has reduced by less than about 40–50% in area after four weeks of correct care needs full reassessment, including biopsy of any suspicious edge',
  ],
  examTips: [
    'When asked to manage any wound, structure the answer: patient factors, cause, then TIME (with a clinical action for each letter), then the dressing, then review',
    'Be able to expand TIME precisely: Tissue management, Infection or inflammation control, Moisture balance, Epithelial or edge advancement, and give the extensions R and S',
    'Learn one dressing per family with its mechanism, indication and contraindication; examiners ask why an alginate gels and why hydrocolloids are avoided on the diabetic foot',
    "List Turner's properties of the ideal dressing; it is a classic short-answer question",
    'Know the contraindications of NPWT and the standard pressure setting',
    'Know the NERDS and STONEES mnemonics and the wound infection continuum from contamination to systemic infection',
    'Remember the toxicity limits: cadexomer iodine 50 g per application, 150 g per week, three months maximum; silver sulfadiazine avoided in neonates, sulphonamide allergy, near term and G6PD deficiency',
  ],
  clinicalPearls: [
    'The smelly yellow gel under a hydrocolloid is not pus; cleanse the wound and then decide whether it is infected',
    'If a wound is improving, do not change the dressing type simply because a new product is available',
    'Look at the old dressing before you throw it away; the amount, colour and smell of exudate tell you as much as the wound',
    'Fill cavities loosely with a single long ribbon and record the number of pieces; a tight pack is painful and a lost pack causes a chronic sinus',
    'Increasing pain in a previously comfortable wound is infection or ischaemia until proven otherwise',
    'Warm the cleansing saline in the hand or a bowl of warm water; a cold wound bed heals more slowly and hurts more',
    'Stretch transparent films parallel to the skin to remove them; peeling straight up strips fragile skin',
    'A heavily exuding leg ulcer usually needs compression and elevation more than it needs a more absorbent dressing',
  ],
  commonMistakes: [
    'Choosing a dressing before assessing the patient, the cause and the wound with TIME',
    'Using wet-to-dry gauze on healthy granulation tissue, tearing away new tissue and causing pain at every change',
    'Applying hydrogel or debriding dry eschar on an ischaemic foot, converting dry gangrene into wet gangrene',
    'Continuing silver or iodine dressings indefinitely without reassessment, or using them on clean healing wounds',
    'Pouring Eusol, hydrogen peroxide or strong antiseptics daily onto granulating wounds for weeks',
    'Taking a superficial swab of slough and treating the result with antibiotics instead of assessing the wound clinically and sending deep tissue',
    'Changing dressings daily by habit, cooling and disturbing the wound and wasting the family\'s money',
    'Applying NPWT without debriding first, without counting foam pieces, or over exposed vessels',
  ],
  references: [
    'Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.',
    'Hinman CD, Maibach H. Effect of air exposure and occlusion on experimental human skin wounds. Nature. 1963;200:377–378.',
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair and Regeneration. 2003;11(Suppl 1):S1–S28.',
    'Leaper DJ, Schultz G, Carville K, et al. Extending the TIME concept: what have we learned in the past 10 years? International Wound Journal. 2012;9(Suppl 2):1–19.',
    'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. Journal of Wound Care. 2019;28(Suppl 3a):S1–S50.',
    'International Wound Infection Institute (IWII). Wound Infection in Clinical Practice: Principles of Best Practice. Wounds International; 2022.',
    'Murphy C, Atkin L, Swanson T, et al. Defying hard-to-heal wounds with an early antibiofilm intervention strategy: wound hygiene. Journal of Wound Care. 2020;29(Suppl 3b):S1–S28.',
    'Argenta LC, Morykwas MJ. Vacuum-assisted closure: a new method for wound control and treatment: clinical experience. Annals of Plastic Surgery. 1997;38(6):563–576.',
    'World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.',
    'National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment (NG125). London: NICE; 2019.',
    'World Union of Wound Healing Societies (WUWHS). Consensus Document: Wound exudate, effective assessment and management. Wounds International; 2019.',
    'Jull AB, Cullum N, Dumville JC, et al. Honey as a topical treatment for wounds. Cochrane Database of Systematic Reviews. 2015.',
    'O\'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Joint Formulary Committee. British National Formulary (current edition): wound management products and elasticated garments.',
  ],
  selfAssessment: [
    {
      id: `q1`,
      question: `A 45-year-old man has a 5 × 4 cm traumatic leg wound one week after injury. The bed is covered with adherent yellow slough, exudate is moderate, pulses are bounding and there are no signs of infection. Within the TIME framework, which problem must be addressed first and how?`,
      options: [
        `Moisture balance, by changing to a superabsorbent pad`,
        `Epithelial edge, by applying a growth factor gel`,
        `Tissue management, by sharp or autolytic debridement of the slough`,
        `Infection, by starting oral ciprofloxacin`,
        `Moisture balance, by applying a hydrogel under a film`,
      ],
      correctAnswer: 2,
      explanation: `T stands for tissue management: non-viable tissue such as slough blocks epithelial migration and harbours bacteria, so it is removed first, and this perfused limb is safe to debride. There are no infection signs, so antibiotics are not indicated. Moisture is important, but a superabsorbent pad does not remove slough, and hydrogel on a moderately exuding wound risks maceration. Growth factors are an expensive late option for a prepared wound that still fails to advance, not a first step.`,
    },
    {
      id: `q2`,
      question: `In the TIME framework of modern wound care, what does the letter E stand for, and which clinical finding most directly prompts action under it?`,
      options: [
        `Epithelial (edge) advancement; a rolled, non-migrating wound edge after four weeks of correct care`,
        `Exudate management; a saturated secondary dressing`,
        `Eschar removal; a black necrotic cap on the heel`,
        `Erythema control; cellulitis extending 3 cm from the edge`,
        `Evaluation of the environment; poor housing conditions`,
      ],
      correctAnswer: 0,
      explanation: `E stands for epithelial or edge advancement. A non-advancing, rolled (epibole) or undermined edge is the classic trigger to refresh the edge and reassess the cause, the other TIME elements and the need for biopsy. Exudate belongs to M, moisture balance. Eschar is managed under T, tissue management. Erythema and cellulitis belong to I, infection and inflammation. Social and environmental factors were added later as S in the TIMERS extension, not as E.`,
    },
    {
      id: `q3`,
      question: `A 72-year-old smoker has a dry, black, firmly adherent eschar over the heel. The foot is cold, pedal pulses are absent and the ankle–brachial pressure index is 0.4, and there is no fluctuance, discharge or surrounding cellulitis. What is the most appropriate immediate wound management?`,
      options: [
        `Bedside sharp debridement of the eschar`,
        `Hydrogel under a film to soften the eschar for autolytic debridement`,
        `Hydrocolloid dressing changed weekly`,
        `Negative pressure wound therapy at 125 mmHg`,
        `Keep the eschar dry with a simple dry dressing or povidone-iodine paint and refer urgently for vascular assessment`,
      ],
      correctAnswer: 4,
      explanation: `Dry, stable eschar on an ischaemic limb acts as a natural cover. Debriding it or rehydrating it before revascularisation creates a wet, infected wound that cannot heal and may lead to amputation, so it is kept dry while perfusion is investigated. Sharp debridement and hydrogel are both forms of debridement, which is wrong here. Occlusive hydrocolloids risk hidden infection in an ischaemic foot. NPWT is contraindicated over necrotic eschar and will not heal an unperfused wound.`,
    },
    {
      id: `q4`,
      question: `A post-operative abdominal wound has dehisced superficially, leaving a 6 cm cavity, 3 cm deep, with healthy granulation and heavy serous exudate that soaks gauze within hours. Which primary dressing is most appropriate?`,
      options: [
        `A sheet hydrogel laid across the skin surface`,
        `Hydrofibre or alginate ribbon placed loosely in the cavity, under an absorbent foam or pad`,
        `Transparent polyurethane film alone`,
        `Tightly packed dry gauze changed twice daily`,
        `Thin hydrocolloid sheet`,
      ],
      correctAnswer: 1,
      explanation: `A cavity with heavy exudate needs a highly absorbent filler placed loosely so the wound heals from the base, and hydrofibre or alginate ribbons gel as they absorb and come out in one piece. Hydrogel donates moisture and would macerate a wet wound, and a sheet over a cavity leaves dead space. A film cannot absorb. Tight dry gauze is painful, adheres, damages granulation and impairs perfusion of the bed. A thin hydrocolloid suits low exudate on flat wounds.`,
    },
    {
      id: `q5`,
      question: `A nurse removes a hydrocolloid dressing after five days from a pressure injury and reports thick, yellowish, malodorous material that looks like pus. The patient is afebrile and the periwound skin is not red. What is the best next step?`,
      options: [
        `Start intravenous antibiotics for wound infection`,
        `Send a swab of the material for culture and treat the result`,
        `Change to a silver dressing for two weeks`,
        `Cleanse the wound and reassess it, explaining that the gel is the expected product of the hydrocolloid`,
        `Stop all moisture-retentive dressings and use dry gauze`,
      ],
      correctAnswer: 3,
      explanation: `Hydrocolloids absorb exudate into a yellowish gel that often smells unpleasant and is easily mistaken for pus. The correct response is to cleanse and then assess the wound for real signs of infection. Without clinical infection, antibiotics are not indicated, and a swab of the gel would only grow colonising organisms and lead to inappropriate treatment. A silver dressing is not needed without infection signs. Changing to dry gauze abandons moist healing for no reason.`,
    },
    {
      id: `q6`,
      question: `A split-skin graft donor site on the thigh is oozing blood steadily ten minutes after harvest despite adrenaline-soaked gauze. Which dressing has a property that makes it particularly useful here?`,
      options: [
        `Calcium alginate, because calcium released by ion exchange promotes haemostasis`,
        `Hydrogel sheet, because it cools the wound`,
        `Transparent film, because it allows inspection`,
        `Activated charcoal, because it adsorbs exudate`,
        `Hydrocolloid, because it is waterproof`,
      ],
      correctAnswer: 0,
      explanation: `Calcium alginate exchanges calcium ions for sodium in wound fluid to form a gel; the released calcium assists clotting, so alginates are useful haemostatic primary dressings on donor sites and after sharp debridement. A hydrogel adds fluid and does not stop bleeding. A film would let blood pool beneath it and lift off. Charcoal controls odour, not bleeding. A hydrocolloid would not adhere over a bleeding surface and has no haemostatic action.`,
    },
    {
      id: `q7`,
      question: `A diabetic patient's foot ulcer has been treated with a silver-containing hydrofibre for two weeks for local infection. Erythema, odour and friable granulation have now resolved and the ulcer is smaller. What should be done with the antimicrobial dressing?`,
      options: [
        `Continue it until the ulcer has fully healed`,
        `Switch to a cadexomer iodine dressing for a further two weeks`,
        `Stop the antimicrobial and change to a non-antimicrobial dressing suited to the exudate`,
        `Add a topical fusidic acid cream`,
        `Continue it and add oral antibiotics to prevent relapse`,
      ],
      correctAnswer: 2,
      explanation: `The two-week challenge principle is to review an antimicrobial dressing after about two weeks: when signs of infection have resolved, it is stopped and a standard dressing is used, which supports stewardship and saves cost. Continuing to full healing gives no extra benefit and adds expense and toxicity. Switching to iodine is only reasonable if infection persists. Topical antibiotics encourage resistance and sensitisation. Prophylactic systemic antibiotics after resolved local infection are not indicated.`,
    },
    {
      id: `q8`,
      question: `A 35-year-old woman who is 20 weeks pregnant has a 3 × 2 cm infected laceration on the forearm. Which topical antimicrobial product is best avoided?`,
      options: [
        `Medical-grade honey`,
        `Silver-containing foam`,
        `Polyhexanide (PHMB) wound cleanser`,
        `DACC-coated dressing`,
        `Cadexomer iodine paste`,
      ],
      correctAnswer: 4,
      explanation: `Iodine absorbed from wounds can affect maternal and fetal thyroid function, so iodine products are avoided in pregnancy and breastfeeding, in neonates and in thyroid disease. Medical honey, PHMB and DACC have no particular pregnancy concerns. Silver dressings on a small wound are acceptable; the pregnancy concern with silver applies mainly to silver sulfadiazine cream near term. Systemic antibiotics, if needed, should also be chosen for pregnancy safety.`,
    },
    {
      id: `q9`,
      question: `An obese man has a deep sacral pressure injury after debridement, measuring 8 × 6 × 4 cm, with heavy exudate. NPWT is planned. Which is the standard initial setting?`,
      options: [
        `Intermittent negative pressure of 300 mmHg`,
        `Continuous negative pressure of about 125 mmHg, with dressing changes every 48–72 hours`,
        `Continuous negative pressure of 25 mmHg, changed weekly`,
        `Continuous negative pressure of 200 mmHg, changed daily`,
        `Positive pressure of 125 mmHg to compress the cavity`,
      ],
      correctAnswer: 1,
      explanation: `The classic NPWT setting from the work of Argenta and Morykwas is continuous negative pressure of about 125 mmHg, with changes about three times a week. Lower pressures of about 50–80 mmHg are used over grafts, in children and when there is pain or bleeding risk, but 25 mmHg gives little effect. Pressures of 200–300 mmHg are above the usual working range and risk ischaemia and bleeding. Positive pressure is not NPWT.`,
    },
    {
      id: `q10`,
      question: `A house officer plans NPWT for a chronic leg wound. Which finding is an absolute contraindication to starting it?`,
      options: [
        `Heavy serous exudate`,
        `A wound depth of 3 cm`,
        `Recent split-skin grafting of an adjacent wound`,
        `Biopsy-proven squamous cell carcinoma in the ulcer bed`,
        `Diabetes mellitus with good glycaemic control`,
      ],
      correctAnswer: 3,
      explanation: `Malignancy in the wound is a contraindication to NPWT outside specialist palliative use, because the stimulation of proliferation and the delay in definitive treatment are unacceptable. Heavy exudate and deep wounds are indications for NPWT, not contraindications. NPWT is commonly used to secure skin grafts. Diabetes is a common indication, for example after debridement of a diabetic foot. Other contraindications include untreated osteomyelitis, unexplored fistulae, necrotic eschar and unprotected vessels or organs.`,
    },
    {
      id: `q11`,
      question: `A man has a granulating 4 × 3 cm wound on the shin, low exudate and healthy edges. The ward has been applying wet-to-dry gauze twice daily and he screams at each change. What is the best change in management?`,
      options: [
        `Continue the same gauze but give stronger analgesia`,
        `Change to a silicone contact layer or foam dressing changed every few days`,
        `Change to Eusol-soaked gauze twice daily`,
        `Apply a sheet of dry cotton wool directly to the wound`,
        `Leave the wound exposed to dry and form a scab`,
      ],
      correctAnswer: 1,
      explanation: `Wet-to-dry gauze is non-selective mechanical debridement that tears away healthy granulation and new epithelium; on a healthy granulating wound it is harmful and painful. An atraumatic, moisture-retentive dressing such as a silicone contact layer or foam protects the tissue and needs changes only every few days. Analgesia alone ignores the cause of pain. Eusol is cytotoxic. Dry cotton wool sheds fibres and adheres. Leaving the wound to scab slows epithelialisation, as Winter showed.`,
    },
    {
      id: `q12`,
      question: `A 60-year-old man has a venous leg ulcer with heavy exudate that soaks through a foam dressing daily. The ABPI is 1.0 and there is no infection. What will most effectively reduce the exudate?`,
      options: [
        `Changing to an alginate dressing`,
        `Adding a silver dressing`,
        `Starting oral flucloxacillin`,
        `Changing the dressing three times daily`,
        `Applying graduated compression bandaging with leg elevation`,
      ],
      correctAnswer: 4,
      explanation: `The exudate comes from venous hypertension and oedema, so the source must be treated: with an ABPI of 1.0, compression is safe and is the cornerstone of venous ulcer healing, and elevation further reduces oedema. A more absorbent dressing only manages the symptom. Silver and antibiotics are not indicated without infection. Very frequent changes cool and disturb the wound, increase cost and do not reduce fluid production. Moisture balance includes treating the cause of excess fluid.`,
    },
    {
      id: `q13`,
      question: `A clinically infected wound is being assessed. The patient has new pain, the wound has enlarged, there is warmth and erythema 4 cm beyond the edge, and a probe reaches bone. According to Sibbald's mnemonics, what does this picture indicate and require?`,
      options: [
        `Deep and surrounding infection (STONEES), requiring systemic antibiotics and assessment for osteomyelitis`,
        `Superficial critical colonisation (NERDS), managed with topical antimicrobials alone`,
        `Contamination only, requiring saline cleansing`,
        `Normal inflammatory phase, requiring no change`,
        `Contact dermatitis from the dressing, requiring topical steroid`,
      ],
      correctAnswer: 0,
      explanation: `STONEES (size increasing, temperature raised, os probing to bone, new breakdown, erythema or oedema, exudate, smell) indicates deep or surrounding infection that needs systemic antibiotics, and probing to bone strongly suggests osteomyelitis needing imaging and bone sampling. NERDS describes superficial critical colonisation treatable topically, which does not explain spreading erythema or bone involvement. Contamination and normal inflammation do not cause spreading cellulitis. Dermatitis causes itchy eczematous change, not bone exposure.`,
    },
    {
      id: `q14`,
      question: `A frail 88-year-old woman sustains a skin tear on the forearm with a viable flap that is replaced in position. Which dressing approach is most appropriate?`,
      options: [
        `Adhesive strips pulled tightly across the flap and covered with tape`,
        `A hydrocolloid sheet with a strong adhesive border`,
        `Dry gauze held with zinc oxide tape`,
        `A silicone contact layer or foam with an arrow marking the direction of removal, secured with a tubular bandage`,
        `A transparent film removed by peeling straight upwards at the next change`,
      ],
      correctAnswer: 3,
      explanation: `Older skin tears easily, so atraumatic silicone dressings secured with a tubular bandage avoid adhesive injury, and an arrow shows the direction of removal so the flap is not lifted. Tight strips and tape cause tension and stripping. Strong hydrocolloid adhesive tears fragile skin on removal. Dry gauze adheres to the flap. A film can be used, but peeling it upwards strips the skin; films must be stretched parallel to the skin to remove them.`,
    },
    {
      id: `q15`,
      question: `A six-week-old infant sustains a 12% total body surface area partial-thickness scald. The parents ask why the team will not apply the silver sulfadiazine cream used for their older child. What is the main reason it is avoided?`,
      options: [
        `It is ineffective against Gram-negative organisms`,
        `It causes argyria within days`,
        `Neonates and young infants are at risk of kernicterus from the sulphonamide component`,
        `It is too expensive for routine use`,
        `It must be changed every hour`,
      ],
      correctAnswer: 2,
      explanation: `Silver sulfadiazine contains a sulphonamide, which can displace bilirubin from albumin and cause kernicterus in neonates and young infants, so it is avoided in this group; it is also avoided in sulphonamide allergy, near term in pregnancy and in G6PD deficiency. It is active against many Gram-negative organisms, including Pseudomonas. Argyria is rare. It is cheap and is usually applied once or twice daily, not hourly.`,
    },
    {
      id: `q16`,
      question: `A 50-year-old man had an uncomplicated open inguinal hernia repair this morning. The wound is closed with an absorbable subcuticular suture and covered with a simple adhesive island dressing. What is the best advice for the dressing?`,
      options: [
        `Replace it with a silver dressing on the first evening`,
        `Change it daily and clean the wound with povidone-iodine`,
        `Remove it immediately and leave the wound exposed`,
        `Apply prophylactic NPWT for seven days`,
        `Leave it undisturbed for about 48 hours unless it is soaked or infection is suspected, after which he may shower`,
      ],
      correctAnswer: 4,
      explanation: `A closed clean incision seals within about 48 hours. Guidelines advise leaving the original dressing undisturbed for that period unless it leaks or infection is suspected, after which showering is safe. Advanced or silver dressings do not reduce surgical site infection compared with simple dressings. Daily changes and antiseptic cleaning disturb the wound without benefit. Prophylactic incisional NPWT is reserved for high-risk wounds, not uncomplicated hernia repair, and immediate exposure gives no advantage.`,
    },
    {
      id: `q17`,
      question: `A patient's dressing over a sacral pressure injury has been leaking every day, and the surrounding skin is white, soggy and wrinkled, extending 2 cm from the wound edge. Which TIME element is mainly at fault, and what should be done?`,
      options: [
        `Tissue; debride the white skin surgically`,
        `Moisture balance; increase absorbency, shorten the change interval, control incontinence and protect the periwound skin with a barrier film`,
        `Infection; start systemic antibiotics`,
        `Edge; apply silver nitrate to the white skin`,
        `Moisture balance; apply a hydrogel to soothe the skin`,
      ],
      correctAnswer: 1,
      explanation: `White, soggy, wrinkled periwound skin is maceration from excess moisture, the M of TIME. Management is to increase dressing absorbency, change it before strike-through, treat the source of fluid (here possibly incontinence) and protect the skin with a barrier film. Macerated skin is viable and must not be debrided. Maceration alone is not infection. Silver nitrate is used to treat epibole or overgranulation, not maceration. A hydrogel adds moisture and would worsen the problem.`,
    },
    {
      id: `q18`,
      question: `A man returns three weeks after NPWT for a perineal wound has been discontinued. He has a persistent purulent sinus at the wound base. On exploration under anaesthesia, what is the most likely finding?`,
      options: [
        `A retained piece of NPWT foam`,
        `A healed wound with a stitch abscess`,
        `Fournier's gangrene`,
        `A squamous cell carcinoma`,
        `Pyoderma gangrenosum`,
      ],
      correctAnswer: 0,
      explanation: `Retained foam or gauze from NPWT is a recognised cause of a persistent sinus and chronic infection, especially in deep or irregular wounds where small pieces are easily left behind. It is prevented by counting and recording every piece placed and removed. A stitch abscess would not explain a deep sinus at the base. Fournier's gangrene presents acutely with spreading necrosis and sepsis. A new malignancy would not explain a sinus within weeks, and pyoderma gangrenosum produces an enlarging ulcer with a violaceous undermined edge rather than a discrete purulent sinus.`,
    },
    {
      id: `q19`,
      question: `A woman with a 10-year history of a non-healing ulcer over a healed burn scar on the leg notes that the ulcer has become larger, with a raised, everted edge and contact bleeding, despite correct dressings. Which TIME-guided action is most important now?`,
      options: [
        `Change to a more absorbent foam dressing`,
        `Start a silver dressing for two weeks`,
        `Biopsy the edge of the ulcer`,
        `Apply hydrogel to promote autolytic debridement`,
        `Begin NPWT to stimulate granulation`,
      ],
      correctAnswer: 2,
      explanation: `A long-standing ulcer in a burn scar with a raised, everted edge and contact bleeding suggests Marjolin's ulcer, a squamous cell carcinoma. The E step of TIME, when the edge fails to advance, requires reassessment of the diagnosis and biopsy of any suspicious edge. Changing dressings or adding silver delays diagnosis. Hydrogel does not address the underlying problem. NPWT is contraindicated over malignancy and could hasten tumour growth.`,
    },
    {
      id: `q20`,
      question: `A 30-year-old man with sickle cell anaemia has a painful medial malleolar ulcer. The family cannot afford commercial dressings. The ulcer has a clean, granulating bed with moderate exudate. Which plan best fits a limited budget?`,
      options: [
        `Daily Eusol-soaked gauze to keep the wound clean`,
        `Daily hydrogen peroxide irrigation followed by dry gauze`,
        `Silver alginate dressings changed daily for eight weeks`,
        `Warm saline cleansing, paraffin gauze with an absorbent pad, elevation and compression where tolerated, changed every 2–3 days`,
        `Topical gentamicin cream applied twice daily`,
      ],
      correctAnswer: 3,
      explanation: `A clean granulating wound needs only saline cleansing, a cheap low-adherent layer such as paraffin gauze, an absorbent pad, and treatment of oedema with elevation and compression, with infrequent changes to save cost and limit pain. Eusol and hydrogen peroxide are cytotoxic to granulation tissue. Prolonged daily silver is expensive and unnecessary without infection. Topical antibiotics encourage resistance and sensitisation and have no role on a clean wound.`,
    },
    {
      id: `q21`,
      question: `A medical student asks why chronic wound exudate is harmful to the surrounding skin, while acute wound exudate helps healing. Which statement best explains the difference?`,
      options: [
        `Chronic exudate contains no water`,
        `Chronic exudate has a lower protein content than serum`,
        `Chronic exudate is always infected with Pseudomonas`,
        `Chronic exudate contains high levels of matrix metalloproteinases and elastase that degrade growth factors, matrix and periwound skin`,
        `Chronic exudate is more acidic than intact skin`,
      ],
      correctAnswer: 3,
      explanation: `Exudate from chronic wounds contains high concentrations of matrix metalloproteinases and neutrophil elastase, which break down growth factors, fibronectin and new matrix in the wound and digest periwound skin, causing maceration and enlargement. It is mainly water, and its protein content is not the reason for harm. Not every chronic wound is infected with Pseudomonas. Chronic wounds tend to be neutral or alkaline, whereas intact skin is acidic.`,
    },
    {
      id: `q22`,
      question: `A patient on NPWT for an open fasciotomy wound suddenly fills the canister with 200 mL of bright red blood within 15 minutes. What is the immediate action?`,
      options: [
        `Stop the NPWT, apply direct pressure and call a senior surgeon urgently`,
        `Increase the pressure to 200 mmHg to tamponade bleeding`,
        `Change the canister and continue therapy`,
        `Switch to intermittent mode and review the next day`,
        `Add a second foam layer and continue`,
      ],
      correctAnswer: 0,
      explanation: `Brisk fresh bleeding into the canister suggests vessel injury; continued suction can cause exsanguination, so the device is stopped, pressure is applied, the patient is resuscitated and a senior is called. Raising the pressure increases the suction on a bleeding vessel. Changing the canister or switching to intermittent mode ignores a potentially fatal haemorrhage. Adding foam does not control the bleeding. Exposed vessels must be protected, or NPWT not used.`,
    },
    {
      id: `q23`,
      question: `A woman with an abrasion on the forearm after a motorcycle accident has embedded road gravel and dirt. She presents within six hours. Which step is most important to prevent a long-term cosmetic problem?`,
      options: [
        `Apply a hydrocolloid dressing and review in a week`,
        `Thoroughly remove embedded particles under local anaesthesia with scrubbing and irrigation now`,
        `Paint the wound with gentian violet`,
        `Leave the particles to extrude spontaneously under a moist dressing`,
        `Apply silver sulfadiazine cream daily`,
      ],
      correctAnswer: 1,
      explanation: `Gravel and dirt left in an abrasion become permanently incorporated as the wound epithelialises, producing traumatic tattooing that is difficult to correct later. Thorough cleansing with scrubbing and irrigation, usually under local anaesthesia, within the first day is essential, followed by a moisture-retentive dressing and tetanus prophylaxis. Dressing over the dirt, waiting for extrusion or painting with dye leaves the particles behind. Silver sulfadiazine is a burn antimicrobial and does not remove debris.`,
    },
    {
      id: `q24`,
      question: `A diabetic patient has a 2 × 2 cm plantar ulcer that has been treated for six weeks with correct dressings and appropriate antibiotics for local infection, yet its area has not reduced at all. Pulses are palpable. What is the most likely reason for failure?`,
      options: [
        `The dressing brand is inferior`,
        `The ulcer needs a hydrocolloid dressing instead`,
        `The antibiotics were given for too short a time`,
        `The wound needs a hydrogel to stimulate the edge`,
        `The ulcer has not been offloaded, so pressure on the neuropathic foot continues`,
      ],
      correctAnswer: 4,
      explanation: `A neuropathic plantar ulcer is caused by repeated pressure on an insensate foot, and it will not heal while the patient continues to walk on it, whatever dressing is used. Offloading with a total contact cast, walker or improvised device is essential, and the E step of TIME requires reassessing the cause when a wound stalls. Changing dressing brand or type does not address pressure, and hydrocolloids are avoided on diabetic foot ulcers. Prolonged antibiotics without clear infection are not indicated.`,
    },
    {
      id: `q25`,
      question: `A palliative-care patient has a fungating breast carcinoma that is malodorous, oozes blood with light touch, and causes her to avoid her family. Which dressing plan best addresses her needs?`,
      options: [
        `Aggressive sharp debridement of the tumour surface at each change`,
        `NPWT to control exudate and odour`,
        `Topical metronidazole gel, a haemostatic alginate contact layer, an activated charcoal secondary dressing and gentle infrequent changes`,
        `Hydrocolloid sheets changed weekly`,
        `Daily hydrogen peroxide irrigation and dry gauze`,
      ],
      correctAnswer: 2,
      explanation: `In malignant fungating wounds the goals are comfort, odour control, bleeding control and dignity, not healing. Topical metronidazole reduces anaerobic odour, alginate controls minor bleeding, charcoal adsorbs smell, and gentle infrequent changes reduce trauma. Aggressive debridement causes bleeding. NPWT is contraindicated over malignancy outside specialist palliative use. Occlusive hydrocolloids trap odour and adhere to friable tissue. Hydrogen peroxide is cytotoxic, and dry gauze adheres and causes bleeding at each change.`,
    },
  ],
};

export default article;
