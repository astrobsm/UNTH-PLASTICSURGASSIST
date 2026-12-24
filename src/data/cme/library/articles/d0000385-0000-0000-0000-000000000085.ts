import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Reconstructive Surgery: Flaps, Grafts, and Wound Coverage',

  overview: `Every surgeon creates wounds, and every surgeon inherits wounds created by trauma, burns, infection, tumour excision and pressure. Most close easily. A minority cannot be closed directly because tissue is missing, because the bed is unfit to receive a graft, or because a vital structure (bone, tendon, nerve, a blood vessel, an implant, the dura or a joint) lies exposed and will die or become infected unless it is covered with living, vascularised tissue. Deciding how to cover such a wound, and carrying the plan through safely, is the core of reconstructive surgery.

The tools are few in principle. A wound may be closed directly, left to heal by secondary intention, covered with a skin graft (tissue detached completely from its blood supply that must acquire a new one from the bed), or covered with a flap (tissue moved with its own blood supply intact or reconnected). Around these sit adjuncts that change what is possible: negative pressure wound therapy, dermal substitutes, tissue expansion and microsurgery. The skill lies in matching the tool to the defect and the patient, and in respecting the physiology on which each tool depends. A graft placed on bare cortical bone fails because it has nothing to drink from; a flap designed without regard to its blood supply necroses at its tip; a free flap whose vein thromboses dies within hours unless someone notices and acts.

In Nigeria and across West Africa the need is large and the pattern is distinctive. Neglected open fractures of the tibia after road traffic crashes, post-burn contractures, chronic leg ulcers, Marjolin's ulcers arising in old burn scars and chronic ulcers, pressure injuries after spinal cord trauma, Buruli ulcer, noma, keloids, and defects after excision of advanced skin and soft-tissue cancers all reach the plastic surgery unit, frequently late and frequently infected. Microsurgical services exist in a few centres but are not universally available, so a sound command of skin grafting and of pedicled local and regional flaps remains the backbone of practice, and every general surgeon, orthopaedic surgeon and resident must master it.

This lecture builds from first principles. It begins with definitions and the reconstructive ladder, elevator and triangle; reviews the anatomy of the skin and its blood supply, including angiosomes and perforators; teaches assessment of the wound and the patient; and then works through healing by secondary intention and wound bed preparation, skin grafts (physiology, types, harvest, aftercare and failure), flap classification and physiology, local flap geometry including the Z-plasty, regional pedicled flaps by body region, free tissue transfer and flap monitoring, tissue expansion and other adjuncts, common clinical scenarios, complications, special groups and practice in a resource-limited hospital such as ours. Neighbouring subjects such as burns, hand surgery and wound healing have their own articles in this library and are touched here only where they bear on coverage.

A final-year student should finish able to explain the ladder, describe how a skin graft takes and why it fails, classify flaps and name the common ones for each region. A resident should finish able to analyse a defect, choose and justify a method of coverage, plan it, monitor it and rescue it when it goes wrong.`,

  learningObjectives: [
    'Define skin graft, flap, composite graft and free tissue transfer, and explain the reconstructive ladder, the reconstructive elevator and the reconstructive triangle',
    'Describe the anatomy of the cutaneous circulation, the angiosome concept and the types of perforator, and relate them to flap design',
    'Explain the phases of skin graft take, the requirements for take, the causes of graft failure and the differences between split-thickness and full-thickness grafts',
    'Classify flaps by blood supply, tissue composition, method of movement and destination, including the Mathes–Nahai and Cormack–Lamberty classifications',
    'Design and explain the geometry of common local flaps (advancement, rotation, transposition, rhomboid, bilobed, V–Y and Z-plasty) and state the length gained by Z-plasties of different angles',
    'Select appropriate coverage for defects in common regions, including the leg by thirds after open fracture, pressure ulcers, the scalp, the face and the hand',
    'Describe the principles of free tissue transfer, the clinical monitoring of a flap, and the recognition and salvage of arterial and venous compromise',
    'Recognise and manage the complications of grafts, flaps, donor sites and tissue expanders, and adapt reconstructive practice to children, the elderly and resource-limited settings',
  ],

  sections: [
    {
      title: 'Definitions and the Reconstructive Paradigm',
      content: `Reconstructive surgery restores form and function to tissues lost or deformed by trauma, disease, tumour excision or congenital anomaly. Its everyday task is wound coverage: providing a stable, durable, preferably sensate and acceptable-looking covering for a defect, and protecting the structures beneath it.

| Term | Definition |
|---|---|
| Skin graft | Epidermis with some or all of the dermis, detached completely from its blood supply and transferred to a recipient bed, from which it must acquire a new circulation |
| Split-thickness skin graft (STSG) | Epidermis plus part of the dermis |
| Full-thickness skin graft (FTSG) | Epidermis plus the entire dermis |
| Composite graft | A graft of two or more tissues (for example skin and cartilage from the ear) without its own blood supply |
| Flap | A unit of tissue transferred from a donor to a recipient site while keeping its own blood supply through a pedicle, or having it restored by microvascular anastomosis |
| Pedicle | The attachment carrying the blood supply of a flap: a skin bridge, a vascular bundle, or both |
| Free flap | A flap whose pedicle is divided and reconnected to recipient vessels with microsurgical anastomoses |
| Perforator | A vessel that passes from a deep source artery through deep fascia (through muscle or a septum) to supply the skin |
| Angiosome | A three-dimensional block of tissue supplied by a single source artery and its accompanying veins |

The essential difference between a graft and a flap must be clear in the mind of every examinee. A graft depends on the bed; a flap brings its own blood supply and can therefore cover a bed that cannot support a graft, such as bone stripped of periosteum, tendon stripped of paratenon, cartilage without perichondrium, exposed metalwork or irradiated tissue.`,
      subsections: [
        {
          title: 'The reconstructive ladder',
          content: `The classical reconstructive ladder lists the options from simplest to most complex. The surgeon traditionally climbs only as high as necessary.

1. Healing by secondary intention
2. Direct (primary) closure, including delayed primary closure
3. Skin graft, split or full thickness
4. Tissue expansion followed by local advancement
5. Local flap
6. Regional (pedicled) flap
7. Distant pedicled flap
8. Free tissue transfer

Different textbooks order the lower rungs slightly differently, and some place negative pressure wound therapy and dermal substitutes as rungs of their own. The principle matters more than the exact order: simple methods carry less risk and less donor morbidity, so they are preferred when they achieve the goal.`,
        },
        {
          title: 'The reconstructive elevator and triangle',
          content: `In 1994 Gottlieb and Krieger argued that the ladder should be replaced by an elevator: the surgeon should go directly to the rung that gives the best result, not the lowest one that merely closes the wound. A degloved anterior tibia over a fracture could be closed eventually with granulation and a graft over many weeks, but a muscle or fasciocutaneous flap within days gives a better chance of fracture union and a durable cover. Similarly, a full-thickness facial defect may be better reconstructed with a local flap than a graft, despite the graft being lower on the ladder, because the flap matches colour and texture and does not contract.

Several later models (described variously as a reconstructive triangle, matrix or clockwork, and the "new reconstructive ladder" that adds NPWT and dermal substitutes as rungs) make the same point in different ways: modern techniques such as perforator and free flaps, tissue expansion, NPWT and dermal substitutes offer several routes to the same goal, and the choice depends on the defect, the patient, the resources available and the expertise of the surgeon. The names and diagrams vary between authors; the idea behind them does not.

In practice, both ideas can be held together. Ask first: what does this wound need? Then: what is the simplest method that will provide it reliably in this patient, in this hospital?`,
        },
        {
          title: 'Burden of disease in West Africa',
          content: `Wounds needing coverage arise from every surgical specialty. Globally, the Lancet Commission on Global Surgery estimated in 2015 that about five billion people lack access to safe, affordable surgical and anaesthesia care when needed, and the gap is widest in sub-Saharan Africa. Injury, burns and their sequelae make up a large share of the unmet need, and many of these conditions end in a wound or a contracture that requires reconstruction.

In Nigerian and wider West African practice, published series and daily experience point to a recurring set of problems:

- Open fractures of the tibia from motorcycle and road traffic crashes, often presenting late after treatment by traditional bone setters, with infected exposed bone
- Burns, particularly from kerosene and petrol fires, domestic scalds in children and flame burns in epileptic patients, leading to raw areas and later to contractures of the neck, axilla, elbow, hand, knee and eyelids
- Chronic leg ulcers (venous, sickle cell, diabetic and traumatic) and Marjolin's ulcer, a squamous cell carcinoma arising in a chronic scar or ulcer, which presents late and often needs wide excision and coverage
- Pressure injuries in patients with spinal cord injury, many of whom lack pressure-relieving mattresses at home
- Necrotising soft-tissue infections, including Fournier's gangrene, that leave large raw areas after debridement
- Buruli ulcer (Mycobacterium ulcerans infection), endemic in parts of West Africa, and noma (cancrum oris), which destroys the face of malnourished children
- Defects after excision of advanced skin cancers, soft-tissue sarcomas, dermatofibrosarcoma protuberans and fungating breast cancers
- Keloids and hypertrophic scars, which are more frequent in people with darkly pigmented skin and which influence the choice of incision, donor site and method of closure

Precise national incidence figures for most of these conditions are not available, and you should not quote invented ones. What can be said with confidence is that they present late, are frequently infected, occur in patients who often cannot afford prolonged admission, and are managed in hospitals with limited access to microsurgery, NPWT machines and dermal substitutes. The reconstructive surgeon in our setting therefore relies heavily on thorough debridement, skin grafting and well-designed pedicled flaps, and adapts technology (for example improvised negative pressure dressings) to local resources.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy: Skin and Its Blood Supply',
      content: `Coverage is an exercise in applied vascular anatomy. A surgeon who understands where the blood comes from can design flaps that survive and predict which grafts will take.`,
      subsections: [
        {
          title: 'The layers of the skin',
          content: `The epidermis is a keratinised stratified squamous epithelium, avascular and nourished by diffusion from the dermis. Its basal layer contains the dividing keratinocytes and the melanocytes. The dermis is divided into a thin papillary dermis and a thicker reticular dermis rich in collagen and elastin; it contains the vascular plexuses, nerves and the skin appendages (hair follicles, sebaceous and sweat glands). The appendages extend into the deep dermis and subcutaneous fat, and their epithelial lining is the source of re-epithelialisation of a split-thickness donor site or a partial-thickness burn.

Skin thickness varies with site, age and sex. It is thinnest on the eyelids, postauricular region and inner arm, and thickest on the back, palms and soles. It is thinner in infants and in the elderly, a point that matters when setting a dermatome. The elastic fibres of the dermis explain primary contraction of a graft: the more dermis a graft contains, the more it recoils immediately after harvest.`,
        },
        {
          title: 'Cutaneous circulation and perforators',
          content: `The skin is supplied by a series of interconnected plexuses: the subepidermal, dermal, subdermal, subcutaneous and fascial (prefascial and subfascial) plexuses. The subdermal plexus is the dominant supply of a random-pattern flap, which is why such a flap must be raised with a layer of fat beneath the dermis and not thinned recklessly.

These plexuses are fed by vessels from deep source arteries that reach the skin by one of three routes:

| Type of supply | Course | Example |
|---|---|---|
| Direct cutaneous | Runs in the subcutaneous fat parallel to the skin for a distance | Superficial circumflex iliac artery (groin flap), superficial inferior epigastric artery |
| Septocutaneous perforator | Passes between muscles along an intermuscular septum to the skin | Perforators of the radial artery, descending branch of lateral circumflex femoral artery in some thighs |
| Musculocutaneous perforator | Passes through a muscle before piercing the deep fascia | Deep inferior epigastric perforators through rectus abdominis |

Veins generally accompany the arteries (venae comitantes), and the skin also has a superficial venous system independent of the arteries. Venous drainage is often the weak link of a flap: venous congestion is a frequent cause of partial loss of pedicled flaps, and in free flaps venous thrombosis is generally reported to be more common than arterial thrombosis.`,
        },
        {
          title: 'Angiosomes and choke vessels',
          content: `Taylor and Palmer (1987) injected cadavers and showed that the body is a three-dimensional jigsaw of vascular territories, each supplied by a source artery and its veins, which they called angiosomes. Adjacent angiosomes are linked either by true anastomoses of unchanged calibre or by reduced-calibre choke vessels.

The clinical consequences are important:

- A flap based on one source vessel will reliably carry its own angiosome and usually the adjacent one, across one set of choke vessels; tissue beyond the second set of choke vessels is likely to necrose
- The delay phenomenon is explained by dilatation of choke vessels: partially raising a flap and returning it to its bed for one to two weeks makes the choke vessels open, so the flap can later be transferred with a longer reliable length
- Perforator flaps are designed around a single perforator, and their safe size depends on the perforasome (the territory of that perforator) and its linking vessels
- The pattern of ischaemic necrosis in vascular disease follows angiosome boundaries, which is relevant when planning foot reconstruction in diabetic and atherosclerotic patients`,
        },
      ],
    },
    {
      title: 'Assessment of the Wound and the Patient',
      content: `Before choosing a method of coverage, analyse the defect, the patient and the resources. A disciplined assessment prevents the two commonest failures: covering a wound that is not ready, and choosing a method the bed or the patient cannot support.`,
      subsections: [
        {
          title: 'Defect analysis',
          content: `Describe every defect systematically:

- **Site:** functional and aesthetic importance, weight-bearing or not, over a joint or not, special units (eyelid, lip, nose, ear, hand, sole)
- **Size and depth:** measure in centimetres; note which layers are missing (skin, fat, fascia, muscle, bone, mucosa, lining)
- **Exposed structures:** bone with or without periosteum, tendon with or without paratenon, nerve, major vessels, joint, metalwork, dura, cartilage
- **The bed:** clean granulation, slough, necrosis, pus, contamination, previous radiotherapy, scar
- **Surroundings:** quality and laxity of adjacent skin, scars, zone of injury in trauma, availability of local flaps and recipient vessels
- **Missing components to replace:** cover only, or cover plus bulk, bone, motor function, sensation or lining

Then ask what the reconstruction must achieve: closure only, durable cover for a weight-bearing surface, cover that will tolerate later bone grafting or tendon transfer, sensation, or a good aesthetic result in a visible area. The answer determines whether a graft is adequate or a flap is required.`,
        },
        {
          title: 'Patient factors',
          content: `Patient factors affect both healing and the safety of a long operation.

| Factor | Effect on reconstruction |
|---|---|
| Diabetes mellitus | Impaired neutrophil function and microvascular disease; poor graft take and wound healing when glucose is uncontrolled |
| Smoking | Nicotine vasoconstriction and carbon monoxide impair flap and graft survival; stop at least four weeks before elective reconstruction where possible |
| Malnutrition and hypoalbuminaemia | Impaired collagen synthesis and immunity; correct before elective surgery |
| Anaemia and sickle cell disease | Reduced oxygen delivery; sickle cell patients have chronic leg ulcers and are sensitive to hypoxia, cold and dehydration |
| Peripheral arterial disease | Poor bed and poor flap inflow; may need revascularisation first |
| Previous radiotherapy | Fibrotic, poorly vascularised bed that grafts poorly; usually needs a flap from outside the field |
| Corticosteroids and immunosuppression | Delayed healing and infection; vitamin A is sometimes used to counter steroid effects, but evidence is limited |
| HIV infection | Healing is usually adequate when viral load is controlled and CD4 count acceptable; nutrition matters |
| Age and comorbidity | Determine fitness for long operations such as free tissue transfer |
| Adherence and social circumstances | Determine whether a patient can rest a graft, keep pressure off a flap, attend follow-up or afford a prolonged admission |`,
        },
        {
          title: 'Investigations and their interpretation',
          content: `Investigations are guided by the patient and the defect:

- **Full blood count and haemoglobin:** correct significant anaemia before major reconstruction; many units aim for a haemoglobin of at least 10 g/dL before elective grafting, although evidence for a precise threshold is weak
- **Haemoglobin electrophoresis:** in patients of African descent with unexplained leg ulcers or before tourniquet use if the genotype is unknown
- **Blood glucose and HbA1c:** detect and control diabetes
- **Serum albumin, electrolytes, urea and creatinine:** nutritional and renal status
- **HIV and hepatitis screening:** with consent, as per local policy
- **Wound swab or, better, tissue biopsy for culture:** guides antibiotics; a quantitative count above about 100,000 organisms per gram of tissue, or the presence of beta-haemolytic streptococci in any number, predicts graft failure
- **Wound edge biopsy:** mandatory for a chronic ulcer with rolled or everted edges, exuberant granulation, bleeding or a change in behaviour, to exclude Marjolin's ulcer before coverage
- **Plain radiographs:** fracture, sequestrum, foreign body, osteomyelitis; MRI where available for osteomyelitis and soft-tissue extent
- **Ankle–brachial pressure index and Doppler studies:** before leg reconstruction in patients with absent pulses, diabetes or suspected venous disease
- **CT angiography or angiography:** before free flaps to the lower limb after major trauma, to confirm recipient vessels; also to map perforators before some perforator flaps
- **Handheld Doppler:** cheap and widely used to mark perforators and to monitor flaps`,
        },
        {
          title: 'A step-by-step algorithm for choosing coverage',
          content: `The following sequence turns the assessment into a decision and is a useful structure for a viva answer.

1. Resuscitate and treat life-threatening problems first; in trauma, follow the primary survey before looking at the wound
2. Stabilise the skeleton and restore circulation where bone or vessels are injured, in joint orthoplastic planning
3. Debride radically and repeat until the wound is clean; obtain tissue for culture and, in any chronic ulcer of uncertain nature, for histology
4. Ask whether the wound can be closed directly without tension or distortion; if so, close it
5. Ask whether it will heal acceptably by secondary intention without harmful contraction; if so, and the bed is safe, allow it to
6. Ask whether the bed is vascular (granulation, muscle, fascia, periosteum, paratenon, perichondrium); if it is, and no special quality of cover is needed, use a split-thickness graft, or a full-thickness graft where colour, texture or resistance to contraction matter
7. If vital structures lie bare (bone without periosteum, tendon without paratenon, joint, metalwork, vessels, dura), or the bed is irradiated, or durable or sensate cover is needed, a flap is required
8. Choose the flap: local if adjacent tissue is healthy and sufficient; regional or distant pedicled if not; free if no pedicled option is adequate and the skills, equipment and nursing exist, otherwise refer
9. Consider adjuncts at any step: NPWT to bridge, dermal substitutes for small areas of bare tendon or bone, tissue expansion for like-with-like tissue when time allows
10. Plan the donor site, the aftercare (immobilisation, monitoring, elevation) and rehabilitation before the operation, not after it

Throughout, check the answer against the patient: fitness for a long anaesthetic, ability to cooperate with immobilisation, and cost.`,
        },
      ],
    },
    {
      title: 'Preparing the Wound for Coverage',
      content: `No method of coverage succeeds on a poorly prepared bed. The aim is a clean, well-vascularised bed free of dead tissue, with bacterial load low enough to allow take, and with a patient who is fit for the planned procedure.`,
      subsections: [
        {
          title: 'Debridement and wound bed preparation',
          content: `Debridement is the single most important step in managing a contaminated or chronic wound. It removes dead and devitalised tissue, foreign material and biofilm, converting a chronic wound into an acute one. Surgical (sharp) debridement is the standard; it should be radical and repeated every 24–72 hours in severe trauma or infection until the wound is clean. Other forms (autolytic, enzymatic, mechanical with wet-to-dry gauze, and biological with larvae) are slower and have a place in selected chronic wounds.

The TIME framework summarises wound bed preparation:

| Letter | Problem | Action |
|---|---|---|
| T | Tissue non-viable or deficient | Debride to bleeding, viable tissue |
| I | Infection or inflammation | Treat infection, remove biofilm, appropriate antibiotics for cellulitis or deep infection |
| M | Moisture imbalance | Choose dressings to absorb excess exudate or hydrate a dry wound |
| E | Edge of wound not advancing | Re-evaluate; consider biopsy, debride the edge, or change strategy |

Healthy granulation tissue is red, granular, firm and bleeds easily; it does not have a grey or yellow surface. Over-granulation (hypergranulation) raised above the skin surface should be shaved before grafting.`,
        },
        {
          title: 'Healing by secondary intention',
          content: `Secondary intention is reasonable for small defects in concave areas of the face (the medial canthus, nasal alar groove, temple), for superficial wounds, for contaminated wounds where closure would trap infection, and in patients who cannot undergo surgery. It involves granulation, contraction by myofibroblasts and epithelialisation from the edges.

Its drawbacks are time, cost of dressings and contraction. Contraction is welcome in a sacral wound, but over a joint, around the eyelid, lip or neck it causes contracture and distortion. As a rule, leave to heal by secondary intention only where contraction will not cause functional or aesthetic harm.

Delayed primary closure is used for contaminated wounds, such as bite wounds and war wounds: the wound is debrided and left open, then closed after a few days once it is clean. Secondary closure refers to suturing a granulating wound later.`,
        },
        {
          title: 'Negative pressure wound therapy',
          content: `Negative pressure wound therapy (NPWT) applies subatmospheric pressure, commonly about minus 125 mmHg continuous, through an open-cell foam or gauze sealed under an adhesive drape and connected to a pump. It was popularised by Argenta and Morykwas in 1997.

Its proposed mechanisms are macrodeformation (drawing the wound edges together), microdeformation of the wound surface stimulating cell proliferation, removal of exudate and oedema, and stimulation of granulation tissue. Its uses include bridging complex wounds to definitive cover, temporary cover of open fractures awaiting a flap, securing a skin graft on an irregular or mobile bed, open abdomen management, sternal wounds and diabetic foot wounds after debridement.

NPWT should not be applied over untreated osteomyelitis, untreated necrotic tissue, malignancy within the wound, exposed blood vessels or anastomoses without protection, or unexplored fistulae. It is a bridge, not a substitute for a flap: an open fracture with exposed bone should not be left under NPWT for weeks in the hope that it will granulate, because delay increases infection and nonunion.

In resource-limited settings, improvised NPWT systems using sterile foam or gauze, a nasogastric or suction tube, an adhesive film and wall or portable suction have been described and are widely used. They require careful monitoring for leaks and blockage, and the pressure delivered by wall suction must be checked and limited.`,
        },
        {
          title: 'Dermal substitutes and biological dressings',
          content: `Dermal regeneration templates are acellular matrices that are populated by the patient's own fibroblasts and blood vessels and become a neodermis. The best known is a bilayer of bovine collagen and chondroitin-6-sulphate covered by a temporary silicone layer. After about two to three weeks the matrix is vascularised, the silicone is removed and a thin STSG is applied. Such templates can cover small areas of bare tendon or bone and give a more pliable result than a graft alone, but they are expensive, need a clean wound and are vulnerable to infection.

Temporary biological covers include allograft (cadaveric skin), xenograft (porcine skin), amnion and, in some units, fish skin; they protect the wound and reduce pain and fluid loss until autograft is possible, which is particularly important in extensive burns. Their availability in Nigeria is limited and variable.`,
        },
      ],
    },
    {
      title: 'Skin Grafts: Physiology and Classification',
      content: `A skin graft is a free transfer of skin that has lost all connection to its blood supply. It must survive on the bed until new vessels connect it, so the physiology of take dictates every technical step.`,
      subsections: [
        {
          title: 'The phases of graft take',
          content: `| Phase | Approximate timing | What happens |
|---|---|---|
| Adherence | First hours | Fibrin binds the graft to the bed; this bond is weak and easily broken by shear or by fluid beneath |
| Plasmatic imbibition | First 24–48 hours | The graft absorbs a plasma-like fluid from the bed by capillary action and survives on diffusion; it becomes oedematous and pale |
| Inosculation | About 48–72 hours | Cut ends of graft vessels connect with vessels of the bed, and blood flow begins |
| Revascularisation (neovascularisation) | From day 3 onward, largely complete within about a week | Capillaries from the bed grow into the graft; the graft turns pink |
| Lymphatic restoration | Around the end of the first week | Oedema resolves |
| Reinnervation | From several weeks to months | Nerves grow in from the bed and edges; sensation is usually incomplete, and the earliest to return is pain |

Both inosculation and ingrowth of new vessels contribute, and their relative importance is still debated. The practical lesson is the same: the graft needs close contact with a vascular bed for several days without movement.`,
        },
        {
          title: 'Requirements for take and causes of failure',
          content: `A graft takes when four conditions are met:

1. A vascularised bed: granulation tissue, muscle, fascia, fat, periosteum, perichondrium, paratenon or dermis
2. Intimate contact between graft and bed, without haematoma or seroma
3. Immobility, with no shear between graft and bed, for about five days
4. Control of infection, particularly beta-haemolytic streptococci and heavy loads of Pseudomonas

Beds that do not support a graft include cortical bone stripped of periosteum, tendon stripped of paratenon, cartilage stripped of perichondrium, exposed metalwork, heavily irradiated tissue and avascular scar. Small areas of bare bone or tendon may be bridged by a graft from the surrounding vascular bed (the bridging phenomenon), or the outer cortex may be burred down to bleeding cancellous bone to allow granulation, but larger exposed areas need a flap.

The causes of graft failure, in rough order of frequency, are:

| Cause | Mechanism | Prevention |
|---|---|---|
| Haematoma | Separates graft from bed | Meticulous haemostasis; meshing or fenestrating; delayed grafting |
| Seroma | Separates graft from bed | Meshing, bolster or NPWT; correct hypoproteinaemia |
| Shear | Breaks fibrin bond and new capillaries | Tie-over bolster, splints, NPWT, bed rest for leg grafts |
| Infection | Bacterial enzymes (streptokinase activating plasminogen, and proteases) dissolve fibrin; exudate lifts graft | Debridement, culture, treat streptococci before grafting |
| Poor bed | No vessels to connect | Proper bed selection; flap instead of graft |
| Technical | Graft placed upside down, too thick for the bed, or under tension | Care with orientation; thinner graft on a marginal bed |
| Systemic | Malnutrition, anaemia, smoking, steroids, uncontrolled diabetes | Optimise before surgery |`,
        },
        {
          title: 'Types of skin graft',
          content: `Grafts are classified by thickness, by origin and by form.

By origin: autograft (from the same patient), isograft (from an identical twin), allograft (from another human, such as cadaver skin) and xenograft (from another species, such as porcine skin). Only autografts and isografts survive permanently; allografts and xenografts are temporary biological dressings.

By thickness, measured traditionally in thousandths of an inch:

| Type | Approximate thickness | Notes |
|---|---|---|
| Thin STSG | 0.008–0.012 inch (about 0.2–0.3 mm) | Takes best on marginal beds; most secondary contraction; donor heals fastest |
| Intermediate STSG | 0.012–0.018 inch (about 0.3–0.45 mm) | The common working thickness |
| Thick STSG | 0.018–0.030 inch (about 0.45–0.75 mm) | Less contraction, better durability; donor heals more slowly |
| FTSG | Whole dermis, thickness varies with site | Least secondary contraction, best colour and texture; needs a good bed; donor must be closed |

By form: sheet grafts (unmeshed), meshed grafts (expanded through a mesher at ratios such as 1:1.5, 1:3 or 1:6), fenestrated grafts (pie-crusted with small cuts to let fluid escape), and micrografts such as the Meek technique, which divides skin into small squares spread on a carrier to achieve large expansion ratios in major burns. Composite grafts, such as a wedge of ear helix to reconstruct the nasal alar rim, are a special form.`,
        },
        {
          title: 'Split-thickness versus full-thickness grafts',
          content: `| Feature | STSG | FTSG |
|---|---|---|
| Layers | Epidermis plus part of dermis | Epidermis plus entire dermis |
| Harvest | Dermatome (electric, air-driven or hand knife such as Humby or Watson) | Scalpel, then defat |
| Donor site | Heals by epithelialisation from appendages in about 10–14 days; can be reharvested | Must be closed directly or grafted |
| Take | More reliable, tolerates poorer beds | Needs a well-vascularised bed |
| Primary contraction | Less (more with thicker grafts) | More, roughly 40% of area |
| Secondary contraction | More, greatest with thin grafts | Least |
| Colour and texture | Often shiny, may hyperpigment or hypopigment | Better match, especially from the head and neck |
| Durability | Less; may break down on weight-bearing areas | More |
| Growth in children | Grows poorly with the child | Grows with the child |
| Typical uses | Large defects, burns, granulating wounds, temporary cover, cavities after tumour excision | Face, eyelids, fingers and palm, contracture release in joints, small defects needing quality skin |

Primary contraction is the immediate recoil of the graft after harvest, caused by elastic fibres in the dermis; the more dermis, the greater the recoil. Secondary contraction is the later shrinking of the healed graft and wound bed by myofibroblasts; dermis inhibits it, so the thicker the graft, the less it contracts secondarily. Examiners love this apparent paradox.`,
        },
      ],
    },
    {
      title: 'Skin Grafts: Technique, Aftercare and Donor Sites',
      content: `Good grafting is a craft. Many grafts that fail in our wards fail through avoidable technical and nursing errors, not through bad luck.`,
      subsections: [
        {
          title: 'Harvesting and applying a split-thickness graft',
          content: `1. Choose the donor site: the anterolateral thigh is the usual site; the buttock and back hide the scar; the scalp is valuable in children and in burns because it heals quickly and the scar is hidden by hair; the inner arm gives thin skin
2. Prepare the donor site, infiltrate with dilute adrenaline solution if desired (tumescent infiltration also helps on the scalp and over bony areas), and lubricate with paraffin
3. Set the dermatome thickness and width, check the gap with a scalpel blade, and harvest with steady forward pressure while an assistant flattens the skin
4. Assess depth during harvest: a thin graft leaves a donor surface with fine, numerous bleeding points; a deeper cut gives larger, sparser bleeding points and visible fat if too deep
5. Mesh or fenestrate the graft as required, keeping the dermal (shiny) side down on the bed
6. Prepare the bed: debride, shave granulation if exuberant, achieve haemostasis with pressure, adrenaline-soaked gauze or diathermy
7. Apply the graft with slight overlap on the wound edges, and fix it with sutures, staples or tissue glue
8. Immobilise with a tie-over bolster, a pressure dressing, NPWT or a splint depending on site

Meshing allows exudate to escape and expands the graft, so it is useful on irregular, oozing or slightly contaminated beds and when donor skin is scarce. Its drawbacks are a permanent mesh pattern and more contraction, so sheet grafts are preferred on the face and hands.`,
        },
        {
          title: 'Full-thickness graft technique and donor sites',
          content: `An FTSG is cut to a template of the defect, excised with a scalpel, and defatted carefully because fat on the undersurface prevents revascularisation. It is sutured under slight tension, with a tie-over bolster for five to seven days.

Common donor sites are chosen to match colour and to allow direct closure:

| Donor site | Typical use |
|---|---|
| Postauricular and preauricular skin | Eyelids, nose, small facial defects |
| Upper eyelid | Opposite eyelid defects |
| Supraclavicular fossa | Larger facial defects; good colour match |
| Groin and lower abdomen | Hand and finger contracture release; larger areas |
| Medial arm | Hand and forearm |
| Hypothenar eminence | Glabrous skin for palmar and fingertip defects |

In the groin, harvest lateral to the hair-bearing pubic skin in children to avoid transferring hair that will appear at puberty.`,
        },
        {
          title: 'Postoperative care of grafts',
          content: `The first dressing of a recipient site is usually left for about five days unless there are signs of infection (fever, offensive smell, discharge through the dressing) or the graft was placed on a heavily contaminated wound, in which case an earlier inspection at 48–72 hours lets the surgeon drain haematoma or seroma and save the graft. At the first inspection, a graft that has taken is pink, adherent and blanches on pressure; a graft that is white, dark, mobile or floating on fluid is in trouble.

Haematoma and seroma discovered early can be evacuated by snipping the graft and rolling the fluid out, after which the graft is re-applied. Areas of loss may be regrafted once the bed is clean, often under local anaesthesia, or left to epithelialise if small.

Leg grafts need elevation and bed rest for the first several days, then graduated mobilisation with compression bandaging, because standing raises venous pressure and causes bleeding beneath the graft. Hand grafts are splinted in the safe position. Healed grafts need moisturising, protection from sun, and, for burns and contracture releases, pressure garments, splinting and physiotherapy to limit contracture.`,
        },
        {
          title: 'The split-thickness donor site',
          content: `The donor site is a partial-thickness wound that heals by epithelialisation from the hair follicles and sweat glands left behind, usually in 10–14 days depending on depth and age. It is often more painful than the recipient site.

Good practice:

- Use a moist wound healing dressing (such as calcium alginate, polyurethane film, hydrocolloid or paraffin gauze with an absorbent layer); leave it undisturbed unless infected
- Give adequate analgesia, including local anaesthetic infiltration or topical application at the end of surgery
- Watch for infection, which can convert the donor site into a full-thickness wound
- Advise moisturising and sun protection, and warn that the donor site may become hypertrophic or hyperpigmented, especially in dark-skinned patients and in those prone to keloids

A donor site can be reharvested once healed, which is valuable in major burns where the scalp and thighs may be cropped repeatedly.`,
        },
      ],
    },
    {
      title: 'Flaps: Classification and Physiology',
      content: `A flap carries its own blood supply, so it can cover structures that a graft cannot, bring bulk to fill dead space, carry bone, muscle, nerve or hair, and resist infection better than avascular tissue. The price is a more complex operation, a donor defect and the risk of ischaemia.`,
      subsections: [
        {
          title: 'The five ways of classifying flaps',
          content: `Flaps are classified in at least five ways, and a full description uses all of them, for example "a pedicled, axial, fasciocutaneous, transposition flap" or "a free musculocutaneous flap".

| Basis | Categories |
|---|---|
| Blood supply | Random pattern (subdermal plexus, no named vessel); axial pattern (a named vessel running along the flap); perforator flap; reverse-flow flap |
| Tissue composition | Cutaneous, fasciocutaneous, fascial, muscle, musculocutaneous, osseous, osteocutaneous, osteomyocutaneous, visceral (jejunum, omentum), innervated (sensate) |
| Method of movement | Advancement, rotation, transposition, interpolation, island, free |
| Destination | Local (adjacent to the defect), regional (from the same region), distant (from elsewhere, pedicled such as cross-leg or groin flap), free |
| Conditioning | Delayed or expanded flaps |

A random-pattern flap relies on the subdermal plexus, so its safe length is limited by the length-to-width ratio. A commonly quoted safe ratio is about 1:1 to 2:1 on the trunk and limbs, with more latitude on the face, where blood supply is rich; but increasing width does not proportionally increase the safe length, because perfusion pressure, not width, determines how far blood reaches. An axial flap contains a named vessel and can be much longer, provided it stays within the territory of that vessel and its adjacent angiosome.`,
        },
        {
          title: 'Muscle flaps: Mathes–Nahai classification',
          content: `Mathes and Nahai (1981) classified muscles by their vascular pedicles. The pattern determines whether a muscle can be raised on a single pedicle, rotated, split or transferred free.

| Type | Pattern | Examples |
|---|---|---|
| I | One vascular pedicle | Tensor fasciae latae, gastrocnemius (each head), rectus femoris |
| II | One dominant pedicle and minor pedicles | Gracilis, soleus, trapezius, abductor digiti minimi |
| III | Two dominant pedicles | Rectus abdominis (superior and deep inferior epigastric), gluteus maximus, serratus anterior |
| IV | Segmental pedicles | Sartorius, tibialis anterior, extensor hallucis longus |
| V | One dominant pedicle with secondary segmental pedicles | Latissimus dorsi (thoracodorsal and lumbar perforators), pectoralis major (thoracoacromial and internal mammary perforators) |

Types I, III and V are generally the most reliable for transfer, and type II muscles are reliable when raised on the dominant pedicle (the distal part supplied only by minor pedicles may not survive); type IV muscles are rarely useful as flaps because each segment supplies only a small part. Type V muscles can be raised on either system, which is why pectoralis major can be turned over on its internal mammary perforators to cover a sternal wound.`,
        },
        {
          title: 'Fasciocutaneous flaps: Cormack–Lamberty',
          content: `Ponten's description of lower leg fasciocutaneous flaps in 1981 showed that including the deep fascia allows flaps much longer than random-pattern flaps. Cormack and Lamberty (1984) classified fasciocutaneous flaps by their vascular pattern:

| Type | Supply | Example |
|---|---|---|
| A | Multiple fasciocutaneous perforators entering the base, oriented along the long axis | Ponten-type lower leg flaps |
| B | A single fasciocutaneous perforator of moderate size | Many perforator-based island flaps |
| C | Multiple small perforators from a source artery running along an intermuscular septum | Radial forearm flap |
| D | As type C but carrying adjacent muscle and bone (osteomusculofasciocutaneous) | Free fibula flap with skin paddle |

Perforator flaps, which developed from these concepts, are raised on one or more perforators dissected through or around the muscle, leaving the muscle behind to reduce donor morbidity. The anterolateral thigh flap and the deep inferior epigastric perforator (DIEP) flap are the best known.`,
        },
        {
          title: 'Muscle versus fasciocutaneous cover',
          content: `For many years muscle flaps were preferred over exposed bone and infected wounds because experimental work showed better oxygen tension, better clearance of bacteria and better delivery of antibiotics. Muscle also fills dead space after debridement of osteomyelitis. Fasciocutaneous and perforator flaps have since been shown to give comparable results in most open fractures and are easier to re-elevate for later bone grafting, with less functional loss and a thinner contour.

| Feature | Muscle flap with skin graft | Fasciocutaneous or perforator flap |
|---|---|---|
| Dead space filling | Excellent; muscle is bulky and malleable | Limited |
| Contour | Atrophies to a thin cover over months | Often bulky initially; may need thinning |
| Re-elevation for bone grafting | Harder | Easier |
| Donor morbidity | Loss of muscle function (often well compensated) | Skin donor defect; muscle preserved |
| Sensation | None | Possible if innervated |

Choose by the needs of the wound: muscle for large dead space and chronic osteomyelitis; fasciocutaneous or perforator flaps for broad, flat defects and where later surgery through the flap is expected.`,
        },
        {
          title: 'Why flaps fail',
          content: `Flap necrosis results from inadequate arterial inflow, inadequate venous outflow, or both. Causes fall into three groups:

- **Design errors:** flap too long for its blood supply, base too narrow for a random flap, pedicle outside the territory, flap raised in the zone of injury or through scars, or poor estimation of the pivot point so that the flap cannot reach without tension
- **Technical and mechanical problems:** tension, kinking, twisting or compression of the pedicle (tight dressings, a tunnel that is too narrow, haematoma, oedema, patient lying on the flap), and in free flaps, thrombosis at the anastomosis
- **Patient factors:** hypotension, hypovolaemia, hypothermia, anaemia, smoking, vasoconstrictors, infection, diabetes and vascular disease

Necrosis of a random flap typically begins at the tip, the furthest point from the pedicle. A flap that is congested (purple, swollen, with rapid capillary refill) is venous; a flap that is pale and cold with slow refill is arterial. Early recognition and removal of the cause (releasing sutures, removing a haematoma, repositioning the patient, correcting volume) can save it.`,
        },
      ],
    },
    {
      title: 'Local Flaps and Their Geometry',
      content: `Local flaps borrow adjacent skin, which matches the defect in colour, texture, thickness and hair. They are the workhorses of facial reconstruction and of small defects elsewhere. Their design rests on a few principles: recruit tissue from areas of laxity, place the final scars in relaxed skin tension lines or at the junction of aesthetic units, avoid distorting free margins (eyelid, lip, nasal ala), and close the secondary defect without tension.`,
      subsections: [
        {
          title: 'Skin tension lines and facial aesthetic units',
          content: `Relaxed skin tension lines (RSTL) are the lines of tension in skin at rest; on the face they run perpendicular to the action of the underlying muscles of facial expression and usually coincide with wrinkle lines (for example horizontal on the forehead and radial around the eyes and mouth). Scars that lie along them are narrower and less conspicuous. Langer's lines, described from cadaver skin, do not always coincide with RSTL and are a less reliable guide for planning incisions in the living.

Elliptical excision should be about three times as long as it is wide, with the long axis along the RSTL, to avoid standing cones at the ends.

The face is divided into aesthetic units (forehead, eyelids, nose, cheeks, upper lip, lower lip, chin and ears), and the nose and lips are further divided into subunits (for the nose: dorsum, sidewalls, tip, alae and soft triangles, and columella). Scars at the junctions of units are camouflaged by natural shadows. Burget and Menick taught that when a defect occupies more than about half of a convex nasal subunit, the whole subunit should be replaced, so that the scar lies at the subunit border. The principle is a guide rather than a rule, and it should be applied with judgement, but it explains why surgeons sometimes enlarge a defect before reconstructing it.`,
        },
        {
          title: 'Advancement flaps',
          content: `An advancement flap moves forward in a straight line without rotation or lateral movement.

- **Simple (unipedicled) advancement:** a rectangular flap advanced into the defect; Burow's triangles are excised at the base to remove the standing cones (dog ears) and allow advancement
- **Bipedicled advancement:** a flap with two bases, used for example to close a midline defect over the tibia or scalp, with the secondary defect grafted
- **V–Y advancement:** a V-shaped flap is advanced and the donor defect closed as a Y; used for fingertip amputations (Atasoy volar V–Y), for pressure sores (hamstring V–Y) and for lengthening a short columella or lip
- **Island advancement (keystone and perforator island flaps):** the skin is cut all around and the flap advances on underlying perforators and subcutaneous tissue

The H-plasty uses two opposing advancement flaps for forehead and brow defects. Advancement is limited by the elasticity of the skin, which is greater in the elderly.`,
        },
        {
          title: 'Rotation flaps',
          content: `A rotation flap is a semicircular flap that rotates about a pivot point into an adjacent, usually triangular, defect. The arc of the flap should be several times the width of the defect (a circumference of about four times the defect width is often quoted), so that the flap rotates without tension. A back cut at the base increases reach but narrows the pedicle, and a Burow's triangle may be needed on the outer edge.

Rotation flaps are useful on the scalp, where several large rotation flaps can close a sizeable defect; on the cheek (cervicofacial rotation flap for large cheek defects); and in the sacral region for pressure sores (gluteal rotation flap). Remember that the scalp galea is inelastic, so scoring the galea perpendicular to the desired direction of stretch, with care to protect the vessels above it, adds length.`,
        },
        {
          title: 'Transposition and interpolation flaps',
          content: `A transposition flap is a rectangular or rhomboid flap that is lifted and moved laterally over intervening skin into an adjacent defect. The donor defect is closed directly or grafted.

- **Rhomboid (Limberg) flap:** designed for a rhomboid defect with angles of 60 and 120 degrees; the flap is drawn by extending the short diagonal by its own length and then drawing a line parallel to an adjacent side; four possible flaps exist for each defect, and the surgeon chooses the one whose donor site lies along the line of maximum extensibility; the Dufourmentel modification allows defects with other angles
- **Bilobed flap:** two lobes transposed in sequence, the first about equal to the defect and the second smaller (commonly quoted as one-half to two-thirds of the first), rotating through a total of about 90–100 degrees as refined by Zitelli; useful on the lower third of the nose
- **Nasolabial flap:** a transposition or interpolation flap from the cheek for nasal ala and upper lip defects
- **Interpolation flap:** the pedicle passes over or under intervening skin, so a second stage is needed to divide it, typically after about three weeks; the paramedian forehead flap based on the supratrochlear vessels is the classic example for nasal reconstruction`,
        },
        {
          title: 'Z-plasty and related techniques',
          content: `A Z-plasty is two triangular flaps transposed across each other. The central limb lies along the contracture or scar; the two lateral limbs are the same length as the central limb and diverge at equal angles. After transposition, the central limb rotates by 90 degrees and the length along the original line increases.

| Angle of Z-plasty | Theoretical gain in length |
|---|---|
| 30 degrees | About 25% |
| 45 degrees | About 50% |
| 60 degrees | About 75% |
| 75 degrees | About 100% |
| 90 degrees | About 120% |

The 60 degree Z-plasty is the standard compromise between gain in length and ease of closure; larger angles gain more length but are hard to transpose. Real gains are usually less than the theoretical ones because skin is not infinitely elastic.

Indications include release of linear contractures (web contractures of fingers, axilla, neck, eyelid), lengthening a scar, re-orienting a scar into relaxed skin tension lines, breaking a straight-line scar to improve appearance, and correcting step deformities across a lip or eyelid margin. Multiple Z-plasties in series give the same gain in length with less lateral tension than one large Z. The four-flap and five-flap (jumping man) Z-plasties are used for first web space and other web contractures.

The W-plasty and geometric broken line closure break up a straight scar without lengthening it, and are used for scars on the face.`,
        },
      ],
    },
    {
      title: 'Regional and Distant Pedicled Flaps',
      content: `Where local tissue is insufficient, flaps from the same region or from a distant site are used on their pedicle. In centres without microsurgery these flaps remain the mainstay of complex reconstruction. The table lists the flaps every resident should know by region; the details of each belong in operative texts.`,
      subsections: [
        {
          title: 'Head and neck',
          content: `| Flap | Blood supply | Main uses |
|---|---|---|
| Paramedian forehead flap | Supratrochlear artery | Nasal reconstruction, especially the tip and ala; two or three stages |
| Nasolabial flap | Facial and angular artery branches (random or axial) | Alar, columellar, upper lip and floor of mouth defects |
| Abbe and Estlander flaps | Labial artery | Lip reconstruction (lip switch) |
| Temporoparietal fascia flap | Superficial temporal artery | Ear reconstruction, thin cover in the head and neck |
| Submental flap | Submental branch of facial artery | Lower face and intraoral defects |
| Deltopectoral flap | Upper perforators of the internal mammary artery (mainly the second and third intercostal spaces) | Neck and lower face; classic historical flap |
| Pectoralis major myocutaneous flap | Thoracoacromial artery (pectoral branch) | Head and neck cancer defects, intraoral lining, neck cover |
| Latissimus dorsi flap | Thoracodorsal artery | Neck and scalp (pedicled), larger defects (free) |

Scalp defects can be managed by direct closure (small), rotation flaps (medium) or grafting on pericranium. Where pericranium has been lost, the outer table can be burred to bleeding diploe to allow granulation and later grafting, although a flap gives a more durable result.`,
        },
        {
          title: 'Trunk, breast and perineum',
          content: `- **Latissimus dorsi:** pedicled on the thoracodorsal artery for breast reconstruction, chest wall and shoulder defects
- **Transverse rectus abdominis myocutaneous (TRAM) flap:** pedicled on the superior epigastric vessels for breast reconstruction; free versions and DIEP flaps reduce abdominal wall morbidity
- **Vertical rectus abdominis myocutaneous (VRAM) flap:** for perineal, groin and pelvic defects after abdominoperineal excision
- **Pectoralis major turnover or advancement:** for sternal wound dehiscence after cardiac surgery
- **Omentum:** on the gastroepiploic vessels, for chest wall and mediastinal infections
- **Gluteal rotation, gluteus maximus and V–Y advancement flaps:** for sacral pressure sores
- **Tensor fasciae latae and anterolateral thigh flaps:** for trochanteric pressure sores and groin defects
- **Gracilis and V–Y hamstring flaps:** for ischial pressure sores and perineal reconstruction
- **Groin flap (McGregor):** axial flap on the superficial circumflex iliac artery, used as a distant pedicled flap to cover the hand and forearm, with division of the pedicle at about three weeks`,
        },
        {
          title: 'Upper limb and hand',
          content: `- **Cross-finger flap:** dorsal skin of an adjacent finger turned over to cover a volar defect of the injured finger; divided at about two to three weeks
- **Thenar flap:** for fingertip pulp loss in index and middle fingers; risk of stiffness in older patients
- **Homodigital and heterodigital island flaps:** based on digital arteries
- **Reverse radial forearm flap:** based on retrograde flow through the palmar arch; requires a normal Allen test; covers the dorsum of the hand and first web
- **Posterior interosseous artery flap:** for dorsal hand and first web defects, sparing the main arteries
- **Groin and abdominal flaps:** distant pedicled flaps for degloving injuries of the hand when microsurgery is not available

Finger and fingertip reconstruction is covered in more detail in the hand surgery article of this library.`,
        },
        {
          title: 'Lower limb: the leg in thirds',
          content: `The lower leg is the most common site of difficult coverage in our practice, because the anteromedial tibia lies just beneath the skin with no muscle cover. The traditional guide to pedicled muscle flaps divides the leg into thirds:

| Level of defect | Pedicled options | Alternatives |
|---|---|---|
| Knee and proximal third | Medial (or lateral) gastrocnemius muscle flap, skin grafted | Saphenous or genicular perforator flaps; free flap |
| Middle third | Soleus muscle flap (hemisoleus or full); medial gastrocnemius for the upper middle third | Perforator flaps from posterior tibial artery; free flap |
| Distal third, ankle and heel | Few reliable muscle flaps; reverse sural artery fasciocutaneous flap; perforator propeller flaps; medial plantar flap for the heel | Free flap (often the standard) |

The medial head of gastrocnemius is preferred because it is longer and its arc reaches the knee and upper tibia; its pedicle is the medial sural artery, a type I pattern. The soleus is a type II muscle supplied proximally by branches of the popliteal and posterior tibial arteries and distally by minor segmental pedicles. The reverse sural artery flap is based on the vascular network accompanying the sural nerve, fed by peroneal perforators above the lateral malleolus; it is a reliable option for distal third, ankle and heel defects in centres without microsurgery, although venous congestion is a common problem and its reliability falls in older patients with vascular disease and diabetes.

The cross-leg flap, a distant pedicled fasciocutaneous flap from the other leg, held with external fixators between the legs for about three weeks before division, remains a valuable salvage option where free flaps are unavailable, especially in young patients who tolerate the enforced position.`,
        },
      ],
    },
    {
      title: 'Free Tissue Transfer and Flap Monitoring',
      content: `Free tissue transfer has transformed reconstruction since the 1970s. In experienced units, success rates for free flaps generally exceed 95%. Its advantages are freedom from the constraints of a pedicle, the ability to choose exactly the tissue required (thin skin, bulk, bone, muscle, nerve) from a site where the donor defect matters little, and, in trauma, single-stage reconstruction of defects that local tissue could not cover.`,
      subsections: [
        {
          title: 'Principles and common free flaps',
          content: `A free flap requires an operating microscope or high-power loupes, microsurgical instruments, fine sutures (typically 8-0 to 10-0 nylon), recipient vessels outside the zone of injury, a well-trained team and reliable postoperative nursing. Arterial anastomosis is usually end-to-end or end-to-side; venous anastomosis may be handsewn or performed with a mechanical coupler.

| Free flap | Pedicle | Typical uses |
|---|---|---|
| Anterolateral thigh (ALT) | Descending branch of lateral circumflex femoral artery | Workhorse soft-tissue flap: head and neck, limbs, trunk |
| Radial forearm | Radial artery | Thin, pliable cover; intraoral lining; phalloplasty |
| Latissimus dorsi | Thoracodorsal artery | Large defects, scalp, lower limb |
| Gracilis | Medial circumflex femoral artery branch | Small to medium defects; functional muscle transfer for facial reanimation |
| Fibula | Peroneal artery | Mandible and long-bone reconstruction |
| Deep inferior epigastric perforator (DIEP) | Deep inferior epigastric artery perforators | Breast reconstruction |
| Scapular and parascapular | Circumflex scapular artery | Skin flaps; bone from scapular border |
| Jejunum | Branch of superior mesenteric artery | Pharyngo-oesophageal reconstruction |

Ischaemia time should be kept as short as practicable. Prolonged ischaemia can cause the no-reflow phenomenon, in which the flap fails to perfuse despite patent anastomoses because of endothelial swelling, platelet plugging and leucocyte adhesion in the microcirculation.`,
        },
        {
          title: 'Timing of cover in open fractures',
          content: `Godina (1986) reported that free flap reconstruction of complex limb trauma within 72 hours of injury was associated with lower rates of flap failure and infection, and shorter healing and hospital stay, than reconstruction in the subacute period. Current British orthopaedic and plastic surgery standards for open fractures (BOAST and the 2020 Standards for the Management of Open Fractures) recommend joint orthoplastic management in a specialist centre, prompt antibiotics, debridement by senior orthopaedic and plastic surgeons together (immediately for gross contamination or vascular injury, and otherwise within about 12 hours for high-energy injuries and 24 hours for others), and definitive soft-tissue cover at the time of debridement or within 72 hours of injury. Earlier British guidance allowed up to seven days, and many units still regard cover beyond a week as late; check the current version of your local or national standard, because the exact time limits have been revised more than once.

The Gustilo–Anderson classification (1976, with the subdivision of type III added by Gustilo, Mendoza and Williams in 1984) is used alongside these principles:

| Type | Description | Coverage implication |
|---|---|---|
| I | Clean wound under 1 cm | Usually closed directly |
| II | Wound 1–10 cm without extensive soft-tissue damage | Usually closed directly or grafted |
| IIIA | Extensive soft-tissue injury or high-energy trauma (whatever the wound size), but adequate cover of bone is possible | Local measures, delayed closure or grafting |
| IIIB | Extensive soft-tissue loss with periosteal stripping and bone exposure | Requires a flap |
| IIIC | Open fracture with arterial injury requiring repair | Vascular repair plus cover; amputation may be considered |

The final grade is assigned after debridement, not in the emergency room. A IIIB fracture of the distal third of the tibia is the classical indication for a free flap. Where microsurgery is unavailable, these patients should be considered for early referral to a unit that offers it; otherwise, local fasciocutaneous, perforator, reverse sural or cross-leg flaps are used, after adequate debridement and skeletal stabilisation.`,
        },
        {
          title: 'Monitoring a flap',
          content: `Most free flap thromboses occur within the first 24–72 hours, and the chance of salvage falls the longer the problem goes unrecognised. Flaps are therefore checked frequently: commonly hourly for the first day, and then at longer intervals, according to unit protocol. The same signs apply to pedicled flaps.

| Sign | Normal | Arterial insufficiency | Venous congestion |
|---|---|---|---|
| Colour | Pink, like the donor site | Pale, white or mottled | Purple, blue or dusky |
| Capillary refill | About 2–3 seconds | Slow or absent | Very brisk, under about 1 second, then lost as congestion worsens |
| Temperature | Warm | Cool | Initially warm, later cool |
| Turgor | Soft, normal | Flat, prune-like, reduced | Tense, swollen |
| Pinprick bleeding | Bright red after a short delay | None or very slow | Rapid, dark blood |
| Doppler signal | Arterial signal present | Absent | Arterial signal may persist; venous signal lost |

Handheld Doppler is the most widely used adjunct; implantable Doppler probes, near-infrared spectroscopy and laser Doppler are used in better-resourced units. Buried flaps without a skin paddle are difficult to monitor clinically, and an external monitoring paddle or implantable device helps.

Nursing staff should be trained to recognise these signs, and there must be a clear pathway to call the surgeon at any hour.`,
        },
        {
          title: 'Salvage of a failing flap',
          content: `1. Check the simple causes at the bedside: remove tight dressings, release tight sutures, reposition the patient and the limb, check for haematoma, correct hypotension, hypovolaemia, hypothermia and pain
2. Ensure the flap is not dependent; elevate a congested limb flap
3. If a free flap shows arterial or venous compromise not explained by a reversible cause, return to theatre urgently for exploration of the anastomoses, evacuation of haematoma, thrombectomy and revision of the anastomosis
4. Thrombolysis and heparin may be used intraoperatively per unit protocol; there is no consensus on routine postoperative anticoagulation regimens, and practice varies
5. If the venous outflow cannot be restored, medicinal leeches (Hirudo medicinalis) can relieve congestion; they secrete hirudin, an anticoagulant, and patients need antibiotic prophylaxis against Aeromonas hydrophila, which lives in the leech gut (follow local microbiology advice, because fluoroquinolone-resistant strains have been reported), and monitoring of haemoglobin because of blood loss
6. If salvage fails, debride the dead flap and plan a second reconstruction, often with a different flap

The success of re-exploration is greatest when it is early. A rule worth teaching every house officer: when in doubt about a free flap, call, and the surgeon should explore rather than watch.`,
        },
      ],
    },
    {
      title: 'Tissue Expansion and Other Adjuncts',
      content: `Tissue expansion creates new skin with the same colour, texture, sensation and hair as the tissue around a defect. It was introduced by Radovan for breast reconstruction in the 1970s and 1980s, building on Neumann's earlier report.`,
      subsections: [
        {
          title: 'Biology of expansion',
          content: `A silicone expander is placed beneath the skin (subcutaneously, or beneath the galea on the scalp, or beneath muscle in the breast) adjacent to the defect. After a period of healing, it is inflated with saline through a remote or integrated port, usually weekly, over several weeks to months, until enough tissue has been gained. The expander is then removed, and the expanded tissue is advanced, rotated or transposed into the defect.

The tissue changes are:

| Layer | Change |
|---|---|
| Epidermis | Thickens; increased mitotic activity |
| Dermis | Thins; collagen realigns |
| Subcutaneous fat | Atrophies, sometimes permanently |
| Muscle | Thins with little loss of function |
| Vessels | Increase in number; the expanded skin behaves like a delayed flap |
| Capsule | Fibrous capsule forms around the expander and is vascular |

The gain is partly true new tissue (from cell proliferation) and partly recruitment of adjacent skin by creep and stretching.`,
        },
        {
          title: 'Uses, contraindications and complications',
          content: `Typical uses include scalp reconstruction after burns, trauma or excision of a giant naevus (hair-bearing tissue is irreplaceable by any other means), excision of large congenital naevi and burn scars elsewhere, breast reconstruction, and preparation of skin for ear reconstruction. Expansion is less reliable in the lower limb and in irradiated tissue.

Contraindications include active infection, an unstable or malignant wound that should be excised immediately, irradiated or heavily scarred tissue (relative), and patients who cannot attend for regular inflation.

Complications include haematoma, infection, exposure or extrusion of the expander through thin skin, flap ischaemia during inflation, pain, port failure or rupture, widening of scars, and temporary deformation of underlying bone in children (such as calvarial moulding). Complication rates are higher in the lower limb, in burns scars and in children; careful patient selection and slow, gentle inflation reduce them.`,
        },
        {
          title: 'Other adjuncts',
          content: `- **Fat grafting:** autologous fat injected to restore contour deficits and to improve the quality of scarred or irradiated skin
- **Acellular dermal matrices:** biological meshes used in breast reconstruction and abdominal wall repair
- **Hyperbaric oxygen therapy:** used for selected compromised grafts and flaps, radiation injury and diabetic foot wounds where available; evidence varies by indication
- **External tissue expansion and skin-stretching devices:** gradual closure of fasciotomy wounds and other defects
- **Prefabrication and prelamination:** advanced techniques in which a vascular pedicle is implanted into tissue, or tissues are layered, before transfer`,
        },
      ],
    },
    {
      title: 'Common Clinical Scenarios',
      content: `Applying principles to typical problems is the best preparation for the wards and for clinical examinations.`,
      subsections: [
        {
          title: 'Pressure injuries',
          content: `Pressure injuries arise over bony prominences (sacrum, ischium, greater trochanter, heels) in immobile patients, particularly those with spinal cord injury, the elderly and the critically ill. Surgical reconstruction is considered for deep (stage 3 and 4) injuries in patients whose underlying cause can be controlled.

Principles of surgical treatment:

1. Correct nutrition, anaemia, spasticity, contractures, incontinence and infection
2. Excise the ulcer, bursa, scar and heterotopic calcification completely
3. Remove the underlying bony prominence (partial ostectomy) and any osteomyelitic bone, sending bone for culture and histology
4. Obliterate dead space and cover with a large, well-padded flap, usually musculocutaneous or fasciocutaneous, designed so that the suture line lies away from the pressure point and the flap can be re-advanced if the ulcer recurs
5. Arrange postoperative pressure relief, turning, a suitable mattress and education; without these, recurrence is common

Typical flaps are the gluteal rotation or V–Y advancement flap for the sacrum, the tensor fasciae latae or anterolateral thigh flap for the trochanter, and the posterior thigh (hamstring V–Y) or gracilis flap for the ischium. Never sacrifice future options: in a young paraplegic patient who may develop further ulcers, choose flaps that can be re-used.`,
        },
        {
          title: 'Burns and post-burn contractures',
          content: `In acute deep burns, early excision and grafting reduces infection and hospital stay. Meshed STSG, often widely expanded, and in extensive burns temporary cover with allograft or xenograft where available, are the mainstays. Sheet grafts are preferred on the face and hands. Detailed burns management is covered in the burns articles of this library.

Post-burn contractures are a major part of reconstructive work in our setting. Linear contracture bands respond to Z-plasties or multiple Z-plasties. Broad contractures need incisional release with full-thickness or thick split grafts to the resulting defect, or flaps where joints, tendons or vessels are exposed after release. Neck contractures are released and covered with thick grafts or flaps (supraclavicular or expanded flaps), followed by long-term splinting and pressure therapy. After release, a raw area much larger than expected appears; plan the donor skin accordingly.`,
        },
        {
          title: 'Malignant wounds and Marjolin ulcer',
          content: `Defects after cancer excision must not be covered until the margins are known to be clear or the surgeon is confident of the excision. Where margins are uncertain, a temporary dressing or STSG (which allows surveillance) is preferable to a complex flap that would obscure recurrence. Once clearance is confirmed, definitive reconstruction can be undertaken.

Marjolin's ulcer is an aggressive squamous cell carcinoma arising in a chronic wound, classically an old burn scar. It presents late in our setting, often with regional lymph node involvement. Treatment is wide local excision with a margin of normal tissue (commonly 2 cm, guided by depth and site), management of regional nodes, and coverage, often with an STSG on a well-vascularised bed or a flap if bone or joint is exposed. Amputation is sometimes required for extensive limb disease with bone invasion. Every chronic ulcer that changes in character should be biopsied before coverage.`,
        },
        {
          title: 'Necrotising infections and degloving injuries',
          content: `After radical debridement of necrotising fasciitis or Fournier's gangrene, the wound is managed with dressings or NPWT until clean and granulating, then covered with STSG. Scrotal defects often heal by secondary intention or can be closed directly, because the scrotal skin is remarkably elastic; testes left exposed can be placed in thigh pockets temporarily or covered with grafts or local flaps.

In degloving injuries, the avulsed skin is often non-viable even if it appears attached. Assess viability at the first operation (bleeding from the dermis); non-viable degloved skin can be defatted and reapplied as a full-thickness or split-thickness graft, avoiding the need for a separate donor site.`,
        },
      ],
    },
    {
      title: 'Complications of Reconstruction',
      content: `Complications may arise at the recipient site, the donor site or systemically. Prevention lies in careful selection, sound design, technical precision and attentive aftercare.

| Site | Complication | Management |
|---|---|---|
| Graft | Partial or total loss | Identify cause (haematoma, seroma, shear, infection); evacuate early; dress and regraft when the bed is clean |
| Graft | Contracture | Splinting, pressure garments, physiotherapy; release with Z-plasty, FTSG or flap later |
| Graft | Hyperpigmentation or hypopigmentation | Sun protection; choose donor sites with colour match; warn dark-skinned patients |
| Graft | Instability and breakdown (especially on weight-bearing areas) | Flap cover where durability is required |
| Graft | Hypertrophic scarring at edges or mesh pattern | Pressure, silicone, steroid injection |
| Donor site (STSG) | Pain, infection, delayed healing, hypertrophic scar, keloid | Analgesia, moist dressings, treat infection, scar care |
| Flap | Total or partial necrosis | Early recognition and salvage; debridement and secondary reconstruction |
| Flap | Venous congestion | Elevation, release sutures, leeches, re-exploration |
| Flap | Haematoma and seroma | Evacuation; drains |
| Flap | Wound dehiscence and infection | Debridement, antibiotics, resuturing |
| Flap | Bulk and poor contour | Later debulking or liposuction |
| Flap donor site | Functional loss, hernia (abdominal), contour deformity | Careful repair; choose donor sites with little functional cost |
| Tissue expander | Exposure, infection, extrusion, deflation | Antibiotics, removal and later re-expansion |
| Systemic | Deep vein thrombosis, chest infection, pressure injury after prolonged immobility | Thromboprophylaxis, physiotherapy, pressure care |

Keloids and hypertrophic scars deserve special attention in our population. Patients with a personal or family history of keloids should be warned that donor sites and suture lines may form keloids, and incisions should be planned to minimise tension, avoiding the presternal and deltoid regions where possible.`,
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Reconstruction must be adapted to the patient and the hospital. The same wound in a child, an old man with diabetes and a pregnant woman may need three different plans.`,
      subsections: [
        {
          title: 'Children',
          content: `- Skin is thinner, so set the dermatome thinner for the same graft type; the scalp is a good donor site in children because it heals fast and the scar is hidden
- Full-thickness grafts grow with the child, whereas split grafts and scars do not; contractures across joints recur during growth spurts, so follow-up until skeletal maturity is required
- Children tolerate immobilisation poorly; use bulky dressings, splints and sometimes plaster casts to protect grafts
- Pedicled flaps that require prolonged awkward positions (cross-leg, groin) may be difficult, although young patients are often more flexible than adults
- Tissue expansion is effective but has higher complication rates
- Noma, burns and congenital naevi are common indications in our setting; noma reconstruction requires multidisciplinary care and is often staged`,
        },
        {
          title: 'The elderly',
          content: `- Lax skin allows larger local flaps (advancement, rotation) and direct closure of larger defects, particularly in the face
- Skin is thinner and more fragile, so dermatome depth is reduced and dressings must avoid shear and tearing
- Comorbidities (diabetes, vascular disease, cardiac disease) increase anaesthetic risk; a simpler method may be preferred even if it is less ideal, which is the ladder rather than the elevator in action
- Healing is slower, and donor sites take longer to epithelialise
- Pressure injuries are common, and prevention is better than reconstruction`,
        },
        {
          title: 'Pregnancy and other groups',
          content: `Elective reconstruction is usually deferred until after pregnancy. Urgent coverage (for example after trauma or burns) proceeds with attention to positioning (left lateral tilt after mid-pregnancy), thromboprophylaxis, fetal monitoring when appropriate, and avoidance of teratogenic drugs. Pregnancy increases venous thromboembolism risk, and the changes in blood volume and skin vascularity may affect bleeding.

Patients with sickle cell disease need attention to hydration, warmth, oxygenation and analgesia; tourniquet use is controversial and should be avoided or used only with care and after discussion with the haematology and anaesthesia teams. Their chronic leg ulcers often recur even after successful grafting.

Patients with spinal cord injury are at risk of autonomic dysreflexia, spasticity and recurrent pressure injury; reconstruction is only one part of a lifelong rehabilitation plan.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `In many Nigerian hospitals, microsurgery, NPWT machines, dermal substitutes and allograft banks are unavailable or unaffordable. The principles remain the same; the methods adapt.

- **Debridement is free:** thorough, repeated surgical debridement is the most important intervention and needs only a theatre and a scalpel
- **Graft well:** a hand knife (Humby or Watson) produces excellent grafts; meshing can be done by hand with a blade if no mesher is available, and careful bolster dressings achieve good take
- **Know the pedicled flaps:** gastrocnemius, soleus, reverse sural, cross-leg, groin, abdominal, forehead, nasolabial and pectoralis major flaps achieve most of what free flaps achieve in many situations
- **Improvise safely:** improvised negative pressure dressings using wall suction and readily available materials are widely used; check the pressure and seal regularly
- **Train the nurses:** flap monitoring and graft protection depend on nursing; simple charts with colour, refill, temperature and turgor work well
- **Refer early:** IIIB open fractures of the distal tibia, complex facial and head and neck defects, and noma are best referred early to centres with appropriate expertise, rather than after weeks of dressings
- **Prevent:** burn prevention (safe stoves, kerosene safety), road safety, early presentation of injuries instead of treatment by traditional bone setters, and good pressure-care education reduce the burden at its source
- **Cost:** shorter admissions, single-stage procedures where safe, and outpatient grafting under local anaesthesia reduce the financial burden on patients who often pay out of pocket`,
        },
      ],
    },
  ],

  keyPoints: [
    "A graft is detached from its blood supply and depends on the bed; a flap carries its own blood supply and can cover beds that cannot support a graft.",
    "The reconstructive ladder ranks options from simple to complex, but the reconstructive elevator chooses the method that gives the best result for the defect, not the simplest that will close it.",
    "Skin graft take proceeds through adherence, plasmatic imbibition in the first 24–48 hours, inosculation and revascularisation over the first week.",
    "Grafts need a vascularised bed, close contact, immobility and control of infection; haematoma is the commonest cause of failure, followed by seroma, shear and infection.",
    "Bare cortical bone, bare tendon, bare cartilage, metalwork and heavily irradiated tissue do not support a graft and usually require a flap.",
    "Thicker grafts show more primary contraction and less secondary contraction; full-thickness grafts give the best colour, texture and durability and grow with a child.",
    "Flaps are classified by blood supply, composition, method of movement, destination and conditioning; Mathes–Nahai classifies muscle flaps and Cormack–Lamberty classifies fasciocutaneous flaps.",
    "Angiosomes are linked by choke vessels; a flap reliably carries its own and the adjacent angiosome, and delay works by dilating choke vessels.",
    "The 60 degree Z-plasty lengthens along the central limb by about 75% and reorients the scar by 90 degrees.",
    "In the leg, gastrocnemius covers the knee and proximal third, soleus the middle third, and the distal third usually needs a free, reverse sural, perforator or cross-leg flap.",
    "Gustilo IIIB open fractures require flap cover, ideally within 72 hours of injury and as part of combined orthoplastic care.",
    "Venous congestion (purple, swollen, brisk refill, dark bleeding) is commoner than arterial failure (pale, cool, slow refill, no bleeding); both demand prompt action and, for free flaps, early re-exploration.",
    "A chronic ulcer that changes in character must be biopsied to exclude Marjolin's ulcer before coverage.",
  ],

  examTips: [
    "When asked to manage a wound, always start with resuscitation and assessment, then debridement and bed preparation, before naming a method of coverage; examiners penalise candidates who graft an unprepared wound.",
    "Be able to draw and label the reconstructive ladder, a Z-plasty with its angles, a rhomboid flap and a bilobed flap; a clear diagram earns marks in both written and viva examinations.",
    "Learn the Z-plasty table (30, 45, 60, 75 and 90 degrees giving roughly 25, 50, 75, 100 and 120% gain) and the Mathes–Nahai types with one example each.",
    "Explain primary and secondary contraction precisely: the thicker the graft, the more primary and the less secondary contraction.",
    "For leg coverage, give the thirds rule but add that perforator flaps and free flaps have widened options, and that the reverse sural and cross-leg flaps are important where microsurgery is unavailable.",
    "In a flap monitoring question, compare arterial and venous compromise sign by sign, and end with the action: correct reversible causes and return to theatre without delay.",
    "Mention Marjolin's ulcer, sickle cell leg ulcers, keloids and burn contractures when asked about reconstruction in a Nigerian setting; they show local awareness.",
  ],

  clinicalPearls: [
    "If you would not be happy to leave a bare tendon or bone exposed for a week, it needs a flap, not a graft.",
    "A graft that looks white at the first dressing may still take if it is adherent; a graft floating on fluid will not, so release the fluid early.",
    "Shave over-granulation and use a thinner graft on a marginal bed; graft take is better than graft thickness on poor beds.",
    "Most flap problems are venous; elevate the limb, loosen the dressing and release the tightest sutures before assuming the anastomosis has failed.",
    "Design local flaps on the line of maximum extensibility so the secondary defect closes easily, and draw the flap with a piece of gauze or a template before cutting.",
    "In paraplegic patients with pressure sores, choose a flap that can be re-advanced; the first flap is rarely the last.",
    "Use the scalp as a donor site in children and in extensive burns: it heals in days, can be reharvested and its scar is hidden by hair.",
    "Biopsy any chronic ulcer with rolled edges, exophytic growth or contact bleeding before you cover it; a graft over an unrecognised carcinoma delays diagnosis.",
  ],

  commonMistakes: [
    "Grafting a wound that has not been adequately debrided or is infected with beta-haemolytic streptococci, leading to complete graft loss.",
    "Placing a graft directly on bone stripped of periosteum or tendon stripped of paratenon and expecting it to take.",
    "Applying a dressing that allows shear or inspecting too late when haematoma or seroma was suspected, so that a salvageable graft is lost.",
    "Leaving an open tibial fracture with exposed bone under dressings or NPWT for weeks instead of arranging early flap cover.",
    "Designing a random-pattern flap with an excessive length-to-width ratio, or raising a flap within the zone of injury, leading to tip necrosis.",
    "Failing to monitor a flap closely in the first 48–72 hours, or watching a congested free flap instead of returning it to theatre.",
    "Covering a malignant defect with a complex flap before histological margins are known, obscuring recurrence.",
    "Forgetting the donor site: inadequate analgesia, wrong dressing, or harvesting from a keloid-prone area in a susceptible patient.",
  ],

  references: [
    "Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Neligan PC, editor. Plastic Surgery. 4th ed. Philadelphia: Elsevier; 2018.",
    "Chung KC, editor. Grabb and Smith's Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.",
    "Gottlieb LJ, Krieger LM. From the reconstructive ladder to the reconstructive elevator. Plast Reconstr Surg. 1994;93(7):1503–1504.",
    "Taylor GI, Palmer JH. The vascular territories (angiosomes) of the body: experimental study and clinical applications. Br J Plast Surg. 1987;40(2):113–141.",
    "Mathes SJ, Nahai F. Classification of the vascular anatomy of muscles: experimental and clinical correlation. Plast Reconstr Surg. 1981;67(2):177–187.",
    "Cormack GC, Lamberty BG. A classification of fascio-cutaneous flaps according to their patterns of vascularisation. Br J Plast Surg. 1984;37(1):80–87.",
    "Godina M. Early microsurgical reconstruction of complex trauma of the extremities. Plast Reconstr Surg. 1986;78(3):285–292.",
    "Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.",
    "Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.",
    "Argenta LC, Morykwas MJ. Vacuum-assisted closure: a new method for wound control and treatment: clinical experience. Ann Plast Surg. 1997;38(6):563–576.",
    "Eccles S, Handley B, Khan U, McFadyen I, Nanchahal J, Nayagam S, editors. Standards for the Management of Open Fractures. Oxford: Oxford University Press; 2020.",
    "Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.",
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: "A 28-year-old motorcyclist has a Gustilo IIIB open fracture of the distal third of the tibia. After two debridements and external fixation, there is a 6 by 4 cm defect with exposed tibia devoid of periosteum. The wound is clean. Which statement best reflects the reconstructive elevator concept in this patient?",
      options: [
        "Apply NPWT until the bone granulates over and then apply a split-thickness graft",
        "Apply a split-thickness skin graft directly to the bone because it is the lowest suitable rung",
        "Proceed directly to flap cover, such as a free flap or reverse sural flap, because it best meets the needs of the wound",
        "Leave the wound to heal by secondary intention with daily dressings",
        "Perform a below-knee amputation because the defect is in the distal third",
      ],
      correctAnswer: 2,
      explanation: "The elevator concept means going directly to the method that gives the best result, not climbing rung by rung. Bare cortical bone without periosteum will not support a graft, and prolonged NPWT or dressings delay cover, raising the risk of infection and nonunion. Distal third tibial defects usually need a free flap, or where unavailable a reverse sural, perforator or cross-leg flap. Amputation is not indicated for a clean, reconstructable defect with an intact limb.",
    },
    {
      id: 'q2',
      question: "A 40-year-old woman has a split-thickness skin graft applied to a granulating leg wound. At the first dressing on the fifth day, part of the graft is pale and lifted off the bed by a collection of dark clotted blood. What is the most likely cause of the graft loss in this area?",
      options: [
        "Haematoma separating the graft from its bed",
        "Infection with beta-haemolytic streptococci",
        "The graft was applied with the dermal side upward",
        "The graft was too thin for the bed",
        "Arterial insufficiency in the limb",
      ],
      correctAnswer: 0,
      explanation: "Haematoma is the commonest cause of graft failure: blood beneath the graft prevents contact with the bed, so imbibition and inosculation cannot occur. The description of dark clot under a lifted, pale graft is typical. Streptococcal infection causes widespread melting of the graft with exudate rather than a localised clot. An inverted graft fails uniformly. Thin grafts take more easily, not less, and arterial insufficiency would affect the bed globally.",
    },
    {
      id: 'q3',
      question: "A 6-year-old girl needs release of a flexion contracture of the palmar surface of the index finger after a burn. The resulting defect has a well-vascularised bed. Which graft is the best choice for this defect?",
      options: [
        "Thin split-thickness graft from the thigh, meshed 1:3",
        "Intermediate split-thickness graft from the scalp",
        "Allograft as definitive cover",
        "Xenograft followed by healing by secondary intention",
        "Full-thickness skin graft from the groin, lateral to the hair-bearing area",
      ],
      correctAnswer: 4,
      explanation: "Over a flexion surface of the hand in a growing child, the graft should contract as little as possible and grow with the child, which is the strength of a full-thickness graft. Taking it lateral to the hair-bearing pubic area avoids hair growth at puberty. Thin and meshed split grafts contract most and would cause recurrent contracture. Allograft and xenograft are temporary biological dressings, not definitive cover.",
    },
    {
      id: 'q4',
      question: "Which statement best explains why a full-thickness skin graft shows more primary contraction but less secondary contraction than a thin split-thickness graft?",
      options: [
        "Full-thickness grafts contain more melanocytes, which contract after harvest",
        "Elastic fibres in the dermis cause immediate recoil, while dermis inhibits later myofibroblast contraction of the bed",
        "Thin grafts revascularise more slowly and so shrink as they heal",
        "Full-thickness grafts are always meshed, which reduces secondary contraction",
        "Secondary contraction depends only on the size of the defect, not on the graft",
      ],
      correctAnswer: 1,
      explanation: "Primary contraction is the immediate recoil after harvest caused by elastic fibres in the dermis, so the more dermis, the greater the recoil. Secondary contraction is later myofibroblast-mediated shrinkage of the healing graft and bed, which is inhibited by the presence of a full dermis. Thin grafts actually revascularise faster. Melanocytes do not contract, full-thickness grafts are usually not meshed, and graft type strongly influences secondary contraction.",
    },
    {
      id: 'q5',
      question: "A 35-year-old man has a linear burn scar contracture band across the front of the axilla limiting abduction. The surrounding skin is supple. Which procedure would most appropriately lengthen this contracture?",
      options: [
        "Excision of the band and direct closure under tension",
        "W-plasty along the band",
        "Rotation flap from the back",
        "Serial Z-plasties along the band, each with 60 degree limbs",
        "Excision and a thin meshed split-thickness graft",
      ],
      correctAnswer: 3,
      explanation: "A linear contracture band with supple surrounding skin is the ideal indication for Z-plasty, which lengthens along the central limb. Multiple Z-plasties in series lengthen with less lateral tension than a single large Z. A 60 degree Z gives about 75% theoretical gain. Direct closure under tension worsens contracture. A W-plasty breaks up a scar without lengthening it. A thin meshed graft contracts and would invite recurrence.",
    },
    {
      id: 'q6',
      question: "A 60-year-old man has an infected sternal wound after cardiac surgery. After debridement, the sternum is unstable and there is a deep anterior mediastinal cavity. Which flap is the most commonly used first-line reconstruction for this wound?",
      options: [
        "Pectoralis major muscle flap, advanced or turned over",
        "Deltopectoral fasciocutaneous flap",
        "Split-thickness skin graft on the sternum",
        "Groin flap",
        "Forehead flap",
      ],
      correctAnswer: 0,
      explanation: "Pectoralis major is a Mathes–Nahai type V muscle supplied by the thoracoacromial artery and segmental internal mammary perforators, so it can be advanced on its dominant pedicle or turned over on the perforators to fill the sternal cavity with well-vascularised muscle. A graft cannot cover infected bone with dead space. The deltopectoral flap lacks bulk. Groin and forehead flaps cannot reach the sternum.",
    },
    {
      id: 'q7',
      question: "Six hours after a free anterolateral thigh flap to the leg, the nurse reports that the flap is purple, tense and swollen, with capillary refill under one second and dark blood on pinprick. Pulse is 88 beats per minute and blood pressure 120/76 mmHg. Dressings are loose. What is the most appropriate next step?",
      options: [
        "Observe and recheck the flap in four hours",
        "Apply topical vasodilator ointment and warm the room",
        "Return the patient urgently to theatre to explore the venous anastomosis",
        "Lower the leg below the level of the heart to improve flow",
        "Start oral aspirin and review in the morning",
      ],
      correctAnswer: 2,
      explanation: "The signs are classic venous congestion: purple colour, tense swelling, brisk refill and dark bleeding. With simple causes excluded (dressings loose, normal haemodynamics), the likeliest cause is venous thrombosis, and salvage success falls rapidly with delay, so urgent re-exploration is required. Observation wastes time. Dependency worsens congestion. Topical agents and aspirin do not treat an occluded anastomosis.",
    },
    {
      id: 'q8',
      question: "A 25-year-old man has a 5 cm defect over the proximal third of the tibia with exposed bone after debridement of an open fracture. Microsurgical services are not available. Which pedicled flap is most suitable?",
      options: [
        "Soleus muscle flap",
        "Reverse sural artery flap",
        "Cross-finger flap",
        "Groin flap",
        "Medial gastrocnemius muscle flap with skin graft",
      ],
      correctAnswer: 4,
      explanation: "The medial head of gastrocnemius, a type I muscle supplied by the medial sural artery, is the workhorse for defects of the knee and proximal third of the tibia; it is covered with a split-thickness graft. Soleus suits the middle third. The reverse sural flap is used for distal third, ankle and heel defects. A groin flap cannot reach the leg, and a cross-finger flap is for digits.",
    },
    {
      id: 'q9',
      question: "A surgeon raises a random-pattern skin flap on the forearm and the distal 2 cm becomes dark and necrotic over the next three days. The base is healthy. Which explanation is most likely?",
      options: [
        "The flap was raised too thick",
        "The length of the flap exceeded the perfusion pressure provided by the subdermal plexus at its base",
        "The flap contained an axial vessel",
        "The patient had too high a haemoglobin",
        "The flap was transposed instead of advanced",
      ],
      correctAnswer: 1,
      explanation: "Random-pattern flaps rely on the subdermal plexus without a named vessel; their survival is limited by how far perfusion pressure carries blood from the base, which is why necrosis starts at the tip. Increasing width does not proportionally increase safe length. A thicker flap usually protects the subdermal plexus. An axial vessel would improve survival. Method of movement does not itself cause tip necrosis if tension is avoided.",
    },
    {
      id: 'q10',
      question: "A 55-year-old man presents with a 20-year-old burn scar on the leg that recently developed an ulcer with raised, everted edges and contact bleeding. The ulcer is 4 cm across and there is a palpable inguinal node. What is the most appropriate next step before any coverage procedure?",
      options: [
        "Apply a split-thickness skin graft to the ulcer",
        "Start NPWT to prepare the bed",
        "Excise and cover immediately with a gastrocnemius flap",
        "Take a wedge biopsy of the ulcer edge for histology",
        "Prescribe oral antibiotics for 6 weeks and review",
      ],
      correctAnswer: 3,
      explanation: "A chronic ulcer in an old burn scar with everted edges, bleeding and a palpable node strongly suggests Marjolin's ulcer, an aggressive squamous cell carcinoma. Histological confirmation by edge biopsy must come first, because it determines the extent of excision, nodal management and timing of reconstruction. Grafting or NPWT on an unrecognised malignancy delays treatment, and NPWT is contraindicated over malignancy. Prolonged antibiotics are inappropriate.",
    },
    {
      id: 'q11',
      question: "According to the Mathes–Nahai classification, which muscle is a type V muscle with one dominant pedicle and secondary segmental pedicles?",
      options: [
        "Gracilis",
        "Latissimus dorsi",
        "Gastrocnemius",
        "Rectus abdominis",
        "Sartorius",
      ],
      correctAnswer: 1,
      explanation: "Latissimus dorsi has a dominant thoracodorsal pedicle and secondary segmental perforators from the lumbar and posterior intercostal vessels, making it type V, as is pectoralis major. Gastrocnemius is type I (single pedicle). Gracilis is type II (dominant plus minor pedicles). Rectus abdominis is type III with two dominant pedicles, the superior and deep inferior epigastric arteries. Sartorius is type IV, segmental, and rarely useful as a flap.",
    },
    {
      id: 'q12',
      question: "A 30-year-old woman has a scar running vertically across the lateral canthal region, perpendicular to the relaxed skin tension lines. She wants it to lie in the natural crease lines. The scar is not contracted. Which technique best achieves this aim?",
      options: [
        "Serial excision",
        "Tissue expansion",
        "Full-thickness skin graft",
        "Dermabrasion",
        "Single Z-plasty with the central limb along the scar",
      ],
      correctAnswer: 4,
      explanation: "A Z-plasty rotates the central limb by 90 degrees after transposition, so a scar lying perpendicular to the relaxed skin tension lines can be reoriented to lie within them, improving appearance. Serial excision and tissue expansion are for larger lesions or scars needing tissue. A full-thickness graft would replace rather than reorient and would leave a patch. Dermabrasion only smooths the surface.",
    },
    {
      id: 'q13',
      question: "A 45-year-old diabetic man with a granulating wound on the dorsum of the foot is listed for skin grafting. A tissue culture from the wound bed grows Streptococcus pyogenes. What is the most appropriate action?",
      options: [
        "Postpone grafting and treat the streptococcal infection first",
        "Proceed with grafting and add a bulky bolster dressing",
        "Proceed with grafting using a thick split-thickness graft",
        "Proceed with grafting because the count is not stated",
        "Abandon grafting and plan healing by secondary intention",
      ],
      correctAnswer: 0,
      explanation: "Beta-haemolytic streptococci in any number cause graft loss because streptokinase (which activates plasminogen) and their other enzymes dissolve the fibrin that binds the graft to the bed. Unlike other organisms, no quantitative threshold applies. Grafting should be postponed and the infection treated, usually with penicillin, then the bed re-cultured. A bolster does not prevent enzymatic lysis, and thicker grafts take less well. Grafting is still the right eventual goal.",
    },
    {
      id: 'q14',
      question: "On the first postoperative dressing on the fifth day, a sheet split-thickness graft on the back of the hand is pink, adherent and blanches on pressure. Which phase of graft take best explains its pink colour?",
      options: [
        "Adherence by fibrin",
        "Plasmatic imbibition",
        "Primary contraction",
        "Revascularisation with established blood flow from the bed",
        "Lymphatic drainage",
      ],
      correctAnswer: 3,
      explanation: "A graft turns pink when blood flows through it after inosculation and capillary ingrowth, which together restore circulation within roughly 3–7 days. During imbibition in the first 24–48 hours the graft is pale and oedematous. Fibrin adherence gives attachment but not colour. Primary contraction is immediate recoil at harvest. Lymphatic restoration helps resolve oedema but does not make the graft pink.",
    },
    {
      id: 'q15',
      question: "A 50-year-old woman needs reconstruction of a full-thickness defect of the nasal tip after excision of a basal cell carcinoma with confirmed clear margins. The defect is 2.5 cm across. Which flap is the classic choice?",
      options: [
        "Deltopectoral flap",
        "Nasolabial flap alone",
        "Paramedian forehead flap based on the supratrochlear artery",
        "Pectoralis major myocutaneous flap",
        "Submental flap",
      ],
      correctAnswer: 2,
      explanation: "The paramedian forehead flap, an axial interpolation flap on the supratrochlear artery, is the classic reconstruction for larger nasal tip and full-thickness nasal defects, with pedicle division at about three weeks. A nasolabial flap suits alar and smaller defects but rarely covers a 2.5 cm tip defect well. Deltopectoral, pectoralis major and submental flaps cannot reach the nasal tip reliably or match its skin.",
    },
    {
      id: 'q16',
      question: "A 7-year-old boy has a scalp defect left after excision of a giant congenital naevus. The surgeon wants to restore hair-bearing skin. Which method is most appropriate?",
      options: [
        "Thick split-thickness graft from the thigh",
        "Full-thickness graft from the groin",
        "Free latissimus dorsi muscle flap with skin graft",
        "Healing by secondary intention",
        "Tissue expansion of the adjacent hair-bearing scalp followed by advancement",
      ],
      correctAnswer: 4,
      explanation: "Only scalp can replace scalp: tissue expansion of adjacent hair-bearing scalp beneath the galea, followed by advancement or rotation, restores hair, colour and texture. Grafts from the thigh or groin are hairless and leave visible alopecia. A free muscle flap with graft gives durable but hairless cover. Secondary intention is slow and leaves an unstable bald scar. Expansion in children has higher complication rates but remains the best option here.",
    },
    {
      id: 'q17',
      question: "A 33-year-old man with T6 paraplegia has a stage 4 sacral pressure injury with exposed bone. He is nourished, continent with a catheter and has a pressure-relieving mattress. Which principle of surgical management is most important?",
      options: [
        "Cover the ulcer with a split-thickness graft to minimise operative time",
        "Excise the ulcer and bursa, reduce the bony prominence, and cover with a large flap that can be re-advanced later",
        "Close the ulcer directly with tension sutures",
        "Use a small local transposition flap with its suture line over the sacrum",
        "Defer surgery indefinitely and rely on dressings",
      ],
      correctAnswer: 1,
      explanation: "Surgery for pressure injuries requires complete excision of the ulcer, bursa and scar, removal of the underlying bony prominence and affected bone, and cover with a large well-vascularised flap (such as a gluteal rotation or V–Y advancement) whose suture lines lie away from pressure points and which can be re-advanced if the ulcer recurs. Grafts break down over bone and pressure. Tension closure dehisces. Indefinite dressings are inappropriate when conditions are optimised.",
    },
    {
      id: 'q18',
      question: "A rhomboid (Limberg) flap is planned for a cheek defect. Which design feature is correct?",
      options: [
        "The defect is drawn as a rhombus with angles of 60 and 120 degrees, and the flap is drawn by extending the short diagonal by its own length",
        "The flap is drawn as a semicircle four times the width of the defect",
        "Two lobes are drawn, the second twice the size of the first",
        "The flap is advanced in a straight line without lateral movement",
        "The flap must be based on a named artery",
      ],
      correctAnswer: 0,
      explanation: "The Limberg flap is a transposition flap for a rhomboid defect with 60 and 120 degree angles. The short diagonal is extended by its own length, then a line parallel to the adjacent side is drawn. Four flaps are possible; choose the one in the line of maximum extensibility. A semicircular design describes a rotation flap, straight-line movement describes advancement, and in a bilobed flap the second lobe is smaller, not larger. It is random pattern.",
    },
    {
      id: 'q19',
      question: "A 26-year-old woman is admitted 24 hours after a crash with a Gustilo IIIB open tibial fracture. She has had initial debridement and external fixation. According to current orthoplastic standards, when should definitive soft-tissue cover ideally be achieved?",
      options: [
        "After the fracture has united",
        "After 6 weeks of dressings once granulation covers the bone",
        "Only after the wound is culture-negative on three occasions",
        "At the time of debridement or within 72 hours of injury",
        "Within 24 hours of injury only, otherwise amputation is indicated",
      ],
      correctAnswer: 3,
      explanation: "Godina showed lower infection and flap failure rates with early microsurgical reconstruction, and the current UK standards recommend definitive soft-tissue cover at the time of debridement or within 72 hours of injury, as part of joint orthoplastic care. Waiting for union or granulation increases infection and nonunion. Serial negative cultures are not required. Missing an early window does not mandate amputation.",
    },
    {
      id: 'q20',
      question: "A patient has a free radial forearm flap for an intraoral defect. Two hours after surgery the skin paddle is pale and cool, with capillary refill over four seconds and no bleeding on pinprick. The Doppler signal is absent. Which is the most likely problem?",
      options: [
        "Venous thrombosis",
        "Haematoma compressing the vein only",
        "Arterial insufficiency at the anastomosis",
        "Normal post-ischaemic appearance",
        "Infection of the flap",
      ],
      correctAnswer: 2,
      explanation: "Pallor, coolness, slow or absent capillary refill, no bleeding on pinprick and loss of the arterial Doppler signal indicate arterial insufficiency, most often from thrombosis or kinking at the arterial anastomosis; urgent re-exploration is needed. Venous thrombosis, or a haematoma compressing the vein, produces a purple, swollen flap with brisk refill and dark bleeding. A healthy flap is pink. Infection does not present this early.",
    },
    {
      id: 'q21',
      question: "A congested pedicled flap is treated with medicinal leeches after surgical options are exhausted. Which additional measure is essential?",
      options: [
        "Antibiotic prophylaxis against Aeromonas hydrophila",
        "Anticoagulation with warfarin",
        "Cooling the flap with ice packs",
        "Applying a tight compressive dressing",
        "Stopping all intravenous fluids",
      ],
      correctAnswer: 0,
      explanation: "Medicinal leeches carry Aeromonas hydrophila in their gut, and infection can destroy the flap, so prophylactic antibiotics active against it (commonly a fluoroquinolone or co-trimoxazole, depending on local policy) are given. Haemoglobin should be monitored because bleeding continues after detachment. Warfarin adds risk without benefit. Cooling causes vasoconstriction, compression worsens congestion, and stopping fluids risks hypovolaemia and poor flap perfusion.",
    },
    {
      id: 'q22',
      question: "A 65-year-old woman has a 3 cm by 3 cm full-thickness skin defect on the upper scalp after excision of a squamous cell carcinoma. Pericranium is intact and margins are clear. She has severe cardiac disease and wishes to avoid a long procedure. Which option is most appropriate?",
      options: [
        "Free latissimus dorsi flap",
        "Tissue expansion followed by advancement",
        "Split-thickness skin graft on the intact pericranium under local anaesthesia",
        "Pectoralis major flap",
        "Leave the bone exposed and apply dressings",
      ],
      correctAnswer: 2,
      explanation: "Intact pericranium is a vascularised bed that accepts a split-thickness graft, and grafting can be performed quickly under local anaesthesia, which suits a frail patient. This is the reconstructive ladder used wisely: the simplest reliable option for the patient. A free flap involves a long anaesthetic. Tissue expansion requires two operations and weeks of inflation. Pectoralis major cannot reach the upper scalp. The bone is not exposed.",
    },
    {
      id: 'q23',
      question: "A man has a split-thickness graft donor site on the thigh. On the fourth day it is painful, red at the margins and the dressing is soaked with purulent discharge. What is the main risk if this is not treated?",
      options: [
        "Keloid formation in the recipient site",
        "Failure of the recipient graft",
        "Hyperpigmentation only",
        "Deep vein thrombosis of the leg",
        "Conversion of the partial-thickness donor site into a full-thickness wound",
      ],
      correctAnswer: 4,
      explanation: "A split-thickness donor site heals by epithelialisation from the remaining dermal appendages. Infection destroys these appendages, converting it into a full-thickness wound that may then need grafting itself and heals with more scarring. The recipient graft is a separate wound, and donor infection does not directly cause its failure. Keloid and pigment change are later concerns. Infection does not typically cause deep vein thrombosis.",
    },
    {
      id: 'q24',
      question: "The angiosome concept explains the delay phenomenon in flap surgery. What is the mechanism by which surgical delay improves the survival of a long flap?",
      options: [
        "It stimulates growth of a new source artery into the flap",
        "It dilates choke vessels between adjacent angiosomes, increasing the reliable territory",
        "It reduces the metabolic demand of the flap permanently",
        "It converts a musculocutaneous flap into a random flap",
        "It causes thrombosis of the veins so that the flap relies on the arteries",
      ],
      correctAnswer: 1,
      explanation: "Taylor and Palmer showed that adjacent angiosomes are connected by reduced-calibre choke vessels. Partially raising a flap and leaving it in place for one to two weeks makes these vessels dilate, so a subsequently raised flap can reliably carry tissue beyond the first set of choke vessels. Delay does not create a new source artery or reduce metabolic needs permanently, and it does not deliberately thrombose veins or change flap type.",
    },
    {
      id: 'q25',
      question: "A surgeon in a district hospital without microsurgery must cover a 5 by 4 cm defect over the lateral malleolus with exposed bone after debridement of an open ankle fracture. The patient is 30 years old and has no vascular disease. Which pedicled flap is the most appropriate?",
      options: [
        "Medial gastrocnemius flap",
        "Soleus flap",
        "Groin flap",
        "Reverse sural artery fasciocutaneous flap",
        "Pectoralis major flap",
      ],
      correctAnswer: 3,
      explanation: "The reverse sural artery flap, based on peroneal perforators above the lateral malleolus and the vascular network around the sural nerve, reliably reaches the distal leg, ankle and heel without microsurgery, especially in young patients without vascular disease. Gastrocnemius covers the knee and proximal third, and soleus the middle third. Groin and pectoralis major flaps cannot reach the ankle as pedicled flaps.",
    },
  ],
};

export default article;
