import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Plastic and Reconstructive Surgery: Essential Principles of Wound Cover, Grafts and Flaps',

  overview: `Plastic surgery takes its name from the Greek "plastikos", to mould or shape. It is not a regional specialty defined by an organ, but a specialty of principles: how tissue heals, how its blood supply can be preserved and moved, and how a missing part can be replaced with "like for like" so that function and form are restored together. Every surgeon closes wounds, and every surgeon will at some point face a defect that cannot be closed directly: the degloved leg after a motorcycle crash, the exposed tibia of an open fracture, the post-burn contracture that holds a child's elbow at ninety degrees, the facial defect after excision of a skin cancer, the sacral pressure sore in a young man with a spinal cord injury, or the destroyed cheek of a child who survived noma. The principles in this lecture determine whether such patients regain a useful limb and an acceptable appearance, or whether they are left with chronic wounds, contractures and amputations.

The lecture is built around one question that should be asked at every bedside: **what is missing, and what is the simplest reliable way to replace it?** To answer it you need to understand the anatomy of the skin and its blood supply, the biology of wound healing and scarring, the assessment of a wound and of the patient who carries it, and the full set of reconstructive options, from healing by secondary intention through skin grafts, local, regional and distant flaps, to microvascular free tissue transfer. Each option has a physiology that explains when it will succeed and why it fails.

We shall cover the definitions and scope of reconstructive surgery and its burden in Nigeria and West Africa; skin anatomy, angiosomes and the vascular plexuses on which flaps depend; wound healing and abnormal scarring; assessment of the defect and the reconstructive ladder, elevator and toolbox; wound bed preparation, debridement and negative pressure wound therapy; principles of wound closure and suture technique; skin grafts in detail; the classification and physiology of flaps; local flaps and Z-plasty geometry; regional and pedicled flaps by anatomical region; free tissue transfer and flap monitoring; other reconstructive tools such as tissue expansion and composite grafts; reconstruction in trauma, cancer, pressure injury and the hand; complications; special groups; and practice in resource-limited settings. Questions at the end test the application of these principles to the patients you will see on our wards and in the emergency room.`,

  learningObjectives: [
    `Define reconstructive surgery and explain the reconstructive ladder, the reconstructive elevator and the reconstructive toolbox, and apply them to choose cover for a given defect.`,
    `Describe the vascular anatomy of the skin (dermal and subdermal plexuses, perforators and angiosomes) and relate it to the survival of grafts and flaps.`,
    `Compare split-thickness and full-thickness skin grafts, explain the phases of graft take, and list the causes of graft failure and how to prevent them.`,
    `Classify flaps by blood supply, composition, contiguity and method of movement, including the Mathes–Nahai and Cormack–Lamberty classifications.`,
    `Design and explain the geometry of common local flaps (advancement, rotation, rhomboid, bilobed and Z-plasty) and state the gain in length from different Z-plasty angles.`,
    `Choose appropriate regional or free flaps for common defects of the head and neck, trunk, lower limb and hand, including cover of open tibial fractures by thirds.`,
    `Describe the principles of free tissue transfer, postoperative flap monitoring, and the recognition and salvage of arterial and venous compromise.`,
    `Recognise and manage the complications of reconstruction and adapt reconstructive principles to children, the elderly and practice in resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions, scope and burden',
      content: `**Plastic surgery** is the branch of surgery concerned with the restoration, reconstruction or alteration of the human body. It has two broad arms: **reconstructive surgery**, which restores form and function after congenital anomalies, trauma, burns, infection, tumour excision or disease, and **aesthetic surgery**, which alters normal structures to improve appearance. This lecture is about reconstruction, which is the bulk of plastic surgical work in Nigeria.

The core vocabulary is worth learning precisely, because examiners use it precisely.

| Term | Meaning |
|---|---|
| Defect | The tissue that is missing, described by site, size, depth and the structures exposed |
| Graft | Tissue transferred without its own blood supply; it must acquire a new one from the recipient bed |
| Flap | Tissue transferred with its own blood supply, through a pedicle or by microvascular anastomosis |
| Pedicle | The attached base or vascular bundle that carries blood to a flap |
| Pedicled flap | A flap that remains attached to its donor site by its pedicle |
| Free flap | A flap whose vessels are divided and re-anastomosed to vessels at the recipient site |
| Donor site | Where tissue is taken from; its morbidity is part of the cost of every reconstruction |
| Recipient site | The defect that is being reconstructed |
| Like with like | The principle that a defect is best replaced by tissue of similar colour, texture, thickness and function |

Plastic surgeons think in **tissue components**: skin, subcutaneous fat, fascia, muscle, bone, cartilage, nerve and tendon. A defect is defined by which components are missing and which vital structures (bone without periosteum, tendon without paratenon, nerve, vessels, joints, implants, brain or viscera) are exposed. A good reconstruction replaces each missing component with the closest available substitute.`,
      subsections: [
        {
          title: 'Burden in Nigeria and West Africa',
          content: `Reliable national figures for the overall burden of reconstructive surgical disease in Nigeria do not exist, and you should be wary of quoted numbers that have no source. What is well documented is the pattern of conditions that fill our wards:

- **Trauma**: road traffic crashes, including motorcycle crashes, cause open fractures, degloving injuries and soft-tissue loss of the lower limb, together with hand and facial injuries.
- **Burns**: the World Health Organization estimates that burns cause about 180,000 deaths a year worldwide, the majority in low- and middle-income countries. Flame burns from kerosene and petrol, scalds in children and electrical injuries are common, and late post-burn contractures are a major source of disability.
- **Infection**: necrotising soft-tissue infections, Fournier's gangrene, diabetic foot sepsis, Buruli ulcer (endemic in parts of West Africa) and pyomyositis leave large wounds.
- **Noma (cancrum oris)**: a gangrenous orofacial disease of malnourished young children, with very high mortality when untreated, concentrated in the Sahel belt including northern Nigeria. WHO added noma to its list of neglected tropical diseases in December 2023. Survivors need staged facial reconstruction.
- **Tumours**: skin cancers in people with albinism and in chronic scars (Marjolin's ulcer), soft-tissue sarcomas and advanced head and neck cancers create large defects after excision.
- **Congenital conditions**: cleft lip and palate, hand anomalies and vascular anomalies.
- **Chronic wounds**: pressure injuries in spinal cord injury, venous and diabetic ulcers.

The Lancet Commission on Global Surgery (2015) estimated that about five billion people lack access to safe, affordable surgical and anaesthesia care when needed, and the shortage of specialist surgeons, including plastic surgeons, is most severe in sub-Saharan Africa. In practice this means that general surgeons, orthopaedic surgeons and residents in all surgical specialties must be able to perform basic reconstruction: debridement, skin grafting and simple local and pedicled flaps.`,
        },
      ],
    },
    {
      title: 'Applied anatomy of the skin and its blood supply',
      content: `The skin is the largest organ, about 1.5–2 m2 in an adult. Its thickness varies with site, age and sex: it is thinnest on the eyelids and thickest on the back, palms and soles. It is thinner in infants and in the elderly, which matters when harvesting grafts.

| Layer | Structure | Reconstructive relevance |
|---|---|---|
| Epidermis | Keratinised stratified squamous epithelium; basal layer contains stem cells and melanocytes | Regenerates from skin appendages after partial-thickness injury |
| Papillary dermis | Thin, loose connective tissue with the dermal (papillary) capillary plexus | Thin split grafts include only this layer |
| Reticular dermis | Thick dense collagen and elastin; gives strength and elasticity | Determines contraction: more dermis means less secondary contraction |
| Skin appendages | Hair follicles, sebaceous and sweat glands extend into the deep dermis and fat | Source of re-epithelialisation of split graft donor sites and superficial burns |
| Subcutaneous fat | Adipose tissue with the subdermal plexus at its junction with the dermis | Random flaps depend on the subdermal plexus |
| Deep fascia | Investing layer with the fascial plexus | Basis of fasciocutaneous flaps |`,
      subsections: [
        {
          title: 'Vascular plexuses and perforators',
          content: `Blood reaches the skin from deep **source arteries** through **perforators** that pass to the skin either **directly** (direct cutaneous or septocutaneous vessels running between muscles in intermuscular septa) or **indirectly** (musculocutaneous perforators passing through muscle). These vessels form a series of interconnected horizontal plexuses: the fascial plexus (sub-fascial and supra-fascial), the subcutaneous plexus, the **subdermal plexus** and the dermal and subepidermal plexuses.

The subdermal plexus is the workhorse of local reconstruction. Flaps that carry it but no named vessel are **random pattern flaps**. Flaps designed along a named axial vessel are **axial pattern flaps**. A flap raised on one or more dissected perforators, leaving the muscle behind, is a **perforator flap**.`,
        },
        {
          title: 'Angiosomes and choke vessels',
          content: `Taylor and Palmer (1987) showed by injection studies that the body is a three-dimensional jigsaw of **angiosomes**: composite blocks of tissue (skin, fat, fascia, muscle and bone) supplied by a single source artery and drained by its accompanying veins. Adjacent angiosomes are linked by **choke vessels**, reduced-calibre anastomoses that can dilate when one supply is lost.

The practical consequences:

- A flap based on one angiosome can reliably capture the **adjacent** angiosome through choke vessels, but the third angiosome beyond is at risk of necrosis.
- The **delay phenomenon** exploits this: partially raising a flap, or dividing some of its supply, 10–14 days before transfer causes choke vessels to open, improving survival of the distal flap.
- Incisions and previous scars across angiosome boundaries can devascularise tissue, which is why old scars must be mapped before designing flaps.`,
        },
        {
          title: 'Skin tension lines',
          content: `**Langer's lines** (1861) were described from the shape of puncture holes in cadaver skin. In living patients, **relaxed skin tension lines** (RSTL, described by Borges) are more useful: they run perpendicular to the pull of the underlying muscles and usually lie in natural wrinkle lines. On the face they are perpendicular to the muscles of facial expression, for example horizontal on the forehead.

Incisions placed parallel to RSTL heal with finer scars. Incisions perpendicular to them, or crossing flexion creases of joints, tend to widen or contract into bands. When planning an elliptical excision, orient its long axis along the RSTL, and make it about three times as long as it is wide, with apical angles of about 30 degrees, to avoid "dog ears".`,
        },
      ],
    },
    {
      title: 'Wound healing and scarring',
      content: `Every reconstruction succeeds or fails through the biology of healing. Wound healing proceeds through overlapping phases.

| Phase | Approximate timing | Key events | Dominant cells |
|---|---|---|---|
| Haemostasis | Immediate | Vasoconstriction, platelet plug, fibrin clot, release of growth factors (PDGF, TGF-beta) | Platelets |
| Inflammation | First 1–4 days | Neutrophil influx then macrophages; debris and bacteria cleared; macrophage signals drive repair | Neutrophils, macrophages |
| Proliferation | About day 4 to week 3 | Angiogenesis, fibroplasia, granulation tissue, type III collagen deposition, epithelialisation, wound contraction | Fibroblasts, myofibroblasts, endothelial and epithelial cells |
| Remodelling (maturation) | Week 3 to 1–2 years | Type III replaced by type I collagen, cross-linking, scar flattens and pales | Fibroblasts |

Tensile strength recovers slowly: a wound has only a small fraction of normal strength at one week, reaches roughly 20% at three weeks, and a mature scar regains only about 70–80% of the strength of unwounded skin. This is why scars are protected from tension for weeks and why surgeons tell patients that a scar "matures" over one to two years.`,
      subsections: [
        {
          title: 'Modes of wound closure',
          content: `- **Primary intention**: edges apposed at the time of injury or surgery; minimal granulation tissue; best scar.
- **Delayed primary closure (tertiary intention)**: a contaminated wound is left open for about 3–5 days and then closed once clean, before granulation tissue is established. It is standard for contaminated traumatic wounds and bite wounds where closure is desirable.
- **Secondary intention**: the wound fills with granulation tissue, contracts and epithelialises from the edges. It is slow and produces more scarring and contraction, but it is excellent for concave sites (medial canthus, nasal alar groove) and some infected wounds.
- **Healing by grafting or flap**: when the defect is too large to close or to heal without unacceptable contraction.`,
        },
        {
          title: 'Factors that impair healing',
          content: `| Local factors | Systemic factors |
|---|---|
| Infection and high bacterial load (above about 10 to the power 5 organisms per gram of tissue is a classical threshold for graft failure) | Malnutrition, especially protein, vitamin C and zinc deficiency |
| Ischaemia, poor perfusion, arterial disease | Diabetes mellitus |
| Necrotic tissue and foreign bodies | Anaemia and hypoxaemia |
| Tension, oedema and haematoma | Corticosteroids, cytotoxic drugs, immunosuppression |
| Previous radiotherapy | Smoking |
| Repeated trauma or shear | Advanced age, uraemia, jaundice, HIV, sickle cell disease |

Before any reconstruction, ask which of these can be corrected. A flap on a malnourished, anaemic, uncontrolled diabetic patient with an infected bed is a flap at risk, however well it is designed.`,
        },
        {
          title: 'Hypertrophic scars and keloids',
          content: `Abnormal scarring is especially common in people of African descent, and patients in our clinics often come specifically about keloids.

| Feature | Hypertrophic scar | Keloid |
|---|---|---|
| Boundaries | Confined to the original wound | Extends beyond the original wound into normal skin |
| Onset | Within weeks of injury | May appear months later |
| Course | Often improves over 1–2 years | Rarely regresses; may grow continuously |
| Common sites | Across joints, sites of tension, burns | Earlobes, presternal area, shoulders, upper back, jawline |
| Relation to tension | Strongly related | Less related; genetic predisposition |
| Recurrence after excision alone | Low if the cause (tension) is corrected | High; excision alone is not recommended |

Treatment of keloids is combined: intralesional triamcinolone acetonide (commonly 10–40 mg/mL, injected every 4–6 weeks), silicone gel or sheets, pressure (for example pressure earrings after earlobe keloid excision), and excision only when combined with adjuvant therapy such as steroid or postoperative radiotherapy. Doses and protocols vary between units. Hypertrophic scars across joints often need release with a Z-plasty or a graft rather than injection alone.`,
        },
      ],
    },
    {
      title: 'Assessing the patient and the defect',
      content: `The decision about how to cover a wound is made only after a systematic assessment of the **patient**, the **wound** and the **goals**.

**The patient**
- Age, occupation, hand dominance, lifestyle and expectations.
- Comorbidities that affect healing: diabetes, peripheral arterial disease, smoking, sickle cell disease, HIV, malnutrition, steroid use.
- Fitness for anaesthesia and for prolonged surgery (a free flap may need 4–8 hours).
- Ability to comply with dressings, immobilisation and physiotherapy.

**The wound (defect)**
- Site and size (measure it), depth and the tissue components missing.
- What is exposed: bone with or without periosteum, tendon with or without paratenon, cartilage with or without perichondrium, joints, nerves, vessels, metalwork, dura or viscera.
- State of the bed: clean granulation, slough, necrosis, infection, irradiation, oedema.
- Surrounding tissue: is there lax, healthy skin nearby for a local flap, or is it scarred, burnt or irradiated?
- Aetiology: trauma, burn, tumour (are margins clear?), pressure, vascular or infective.
- Vascular status of the region: pulses, Doppler signals, and imaging where a free flap or major pedicled flap is planned.

**The goals**
- What does the reconstruction need to do: provide durable cover over bone, allow later bone grafting or tendon surgery, restore sensation in a weight-bearing area, restore a functional unit such as the lip or eyelid, or simply heal a wound in a frail patient?`,
      subsections: [
        {
          title: 'Investigations before reconstruction',
          content: `Investigations are chosen to answer specific questions: is the patient fit, will the wound heal, is the bed infected or malignant, and are the vessels adequate?

| Investigation | What it tells you | Interpretation and action |
|---|---|---|
| Full blood count | Anaemia, infection | Correct significant anaemia before major flaps; a raised white cell count with a spreading wound suggests uncontrolled sepsis |
| Serum albumin, weight, MUST or similar screen | Nutritional state | Low albumin and recent weight loss predict poor healing and pressure-injury recurrence; feed before elective flaps |
| Blood glucose and HbA1c | Diabetic control | Poor control impairs healing and raises infection risk; optimise before elective surgery |
| Haemoglobin genotype, HIV and hepatitis screening (with consent) | Sickle cell disease, immunosuppression | Influences transfusion, oxygenation, tourniquet use and healing |
| Wound swab or, better, tissue biopsy for culture | Organisms and sensitivities | Any beta-haemolytic streptococcus delays grafting; quantitative tissue culture is rarely available but tissue is more reliable than a surface swab |
| Biopsy of the edge and base | Malignancy | Mandatory for chronic ulcers in scars, unusual ulcers and any suspicious lesion before reconstruction |
| Plain radiographs | Fracture, foreign body, bone destruction | Required for open fractures; bone changes under a chronic ulcer suggest osteomyelitis |
| MRI, or bone biopsy | Osteomyelitis | Bone biopsy with culture is the most reliable test under pressure injuries and diabetic ulcers |
| Handheld Doppler, ankle-brachial pressure index | Arterial inflow, perforator location | An ABPI below about 0.8 suggests significant arterial disease; calcified vessels in diabetics give falsely high readings |
| CT angiography or duplex ultrasound | Recipient vessels, perforator mapping, vascular injury | Used before free flaps in trauma or vascular disease and to plan perforator flaps |

In resource-limited practice, a full blood count, glucose, haemoglobin genotype, plain radiographs, a tissue culture, a biopsy of suspicious edges and a handheld Doppler answer most of these questions at low cost.`,
        },
        {
          title: 'The reconstructive ladder',
          content: `The classical **reconstructive ladder** lists options from simplest to most complex. The traditional teaching was to climb only as high as needed.

1. Healing by secondary intention.
2. Primary (direct) closure, including delayed primary closure.
3. Split-thickness skin graft.
4. Full-thickness skin graft.
5. Tissue expansion (in some versions of the ladder).
6. Local flap.
7. Regional (pedicled) flap or distant flap.
8. Free tissue transfer (free flap).

Negative pressure wound therapy and dermal substitutes are now often added as an intermediate "rung" that prepares a wound for, or replaces, more complex options.`,
        },
        {
          title: 'The reconstructive elevator and toolbox',
          content: `Gottlieb and Krieger (1994) argued that the simplest option is not always the best, and proposed the **reconstructive elevator**: the surgeon may go directly to the rung that gives the best functional and aesthetic result. A skin graft on a heel will break down; a sensate local flap may be better even though it is "higher" on the ladder. An exposed tibial fracture in a young man may be best served by an early free flap rather than months of failed dressings.

More recent writers describe a **reconstructive toolbox** or matrix: all options are available, and the choice weighs the defect, the patient, the resources and the surgeon's skills. The questions to ask are:

- What is missing, and what must the reconstruction do?
- Which options can achieve that?
- Which is the most reliable in this patient, with these resources?
- What is the donor-site cost, and does it outweigh the benefit?
- What is the backup plan if the first option fails? A good reconstruction leaves a "lifeboat".`,
        },
      ],
    },
    {
      title: 'Wound bed preparation and debridement',
      content: `No reconstruction succeeds on a bad bed. **Wound bed preparation** is the systematic removal of barriers to healing, often summarised by the acronym **TIME**:

| Letter | Problem | Action |
|---|---|---|
| T | Tissue: non-viable or deficient | Debridement |
| I | Infection or inflammation | Cleansing, debridement, topical antiseptics, systemic antibiotics for spreading infection |
| M | Moisture imbalance | Dressings that absorb excess exudate or hydrate a dry wound; NPWT |
| E | Edge of wound: non-advancing or undermined | Reassess cause, biopsy chronic non-healing edges, debride edges, consider advanced therapies |

**Debridement** is the most important step in managing traumatic and chronic wounds. In trauma, it is a surgical procedure performed under anaesthesia with a tourniquet available, in which all dead and contaminated tissue is excised systematically, layer by layer, from the skin edge inwards, until healthy bleeding tissue remains. Muscle viability is judged by the four Cs: **colour, consistency, contractility and capacity to bleed**. Contaminated wounds are re-inspected and re-debrided every 24–72 hours until clean (a "second look").

Methods of debridement include surgical (sharp), mechanical (wet-to-dry dressings, irrigation), autolytic (hydrogels and occlusive dressings), enzymatic and biological (sterile larvae). In our setting, sharp surgical debridement is the most effective and most available.`,
      subsections: [
        {
          title: 'Negative pressure wound therapy',
          content: `**Negative pressure wound therapy (NPWT)**, popularised by Argenta and Morykwas in 1997, applies sub-atmospheric pressure (typically about 125 mmHg, continuous or intermittent) through a foam or gauze interface sealed under an adhesive drape.

Mechanisms:
- **Macrodeformation**: draws wound edges together and reduces wound size.
- **Microdeformation**: mechanical stretch of cells stimulates proliferation and angiogenesis, promoting granulation tissue.
- **Removal of exudate**, oedema and inflammatory mediators.
- A closed, moist environment and fewer dressing changes.

Uses: preparing wounds for grafting, securing skin grafts over irregular beds, open abdomen management, sternal wounds, temporary cover of open fractures while awaiting definitive flap cover, and closed-incision NPWT over high-risk incisions.

Contraindications and cautions: untreated osteomyelitis, malignancy in the wound, necrotic tissue with eschar, exposed blood vessels, anastomoses or organs without a protective layer, and active bleeding. NPWT is **not a substitute for debridement**, and it must not delay definitive flap cover of exposed bone or fracture beyond the recommended window.

In resource-limited settings, improvised NPWT systems using sterile gauze or foam, a nasogastric or suction tube, adhesive drape and wall suction or a portable pump are widely used; they need careful monitoring for loss of seal and for pressure injury from the tubing.`,
        },
      ],
    },
    {
      title: 'Principles of wound closure and suture technique',
      content: `Good closure is the foundation of all plastic surgery. The classical principles, taught since Gillies, include:

- Handle tissues gently: use skin hooks and fine-toothed forceps on the dermis, not crushing forceps on the epidermis.
- Plan incisions along relaxed skin tension lines and at the junctions of aesthetic units.
- Debride ragged or devitalised edges to clean, perpendicular edges.
- Achieve **meticulous haemostasis**; haematoma is a leading cause of graft and flap failure.
- Close in layers, eliminating dead space, with the deep dermal suture taking the tension so that the skin sutures merely appose.
- Evert the edges slightly; inverted edges heal with a depressed scar.
- Avoid tension: undermine in the correct plane (for example, subcutaneous on the face, above the deep fascia on the trunk and limbs) if needed.
- Remove skin sutures at the right time to avoid "railroad track" marks.`,
      subsections: [
        {
          title: 'Suture choice and removal times',
          content: `| Layer or site | Typical suture | Typical removal time |
|---|---|---|
| Face, skin | 5/0 or 6/0 monofilament non-absorbable (polypropylene, nylon) | 4–6 days |
| Scalp | 3/0 or 4/0 non-absorbable or staples | 7–10 days |
| Trunk and upper limb | 4/0 non-absorbable | 10–14 days |
| Lower limb, back, over joints | 3/0 or 4/0 non-absorbable | 14 days or longer |
| Deep dermis | 3/0–5/0 absorbable (polyglactin, poliglecaprone) | Not removed |
| Children | Fine absorbable subcuticular or fast-absorbing sutures avoid removal | Not removed |

These are conventional ranges; adjust for tension, steroids and healing. Subcuticular closure with absorbable monofilament avoids suture marks altogether.`,
        },
        {
          title: 'Local anaesthesia for reconstruction',
          content: `Most minor reconstruction is done under local anaesthesia. Commonly quoted maximum doses are lidocaine 3 mg/kg without adrenaline and 7 mg/kg with adrenaline, and bupivacaine 2 mg/kg; national formularies also give absolute ceilings (for example a maximum of 200 mg of plain lidocaine in an adult in the British National Formulary), so check local guidance and use the lower limit in frail patients.

The old teaching that adrenaline must never be used in the fingers has been challenged by large clinical series of **wide-awake local anaesthesia no tourniquet (WALANT)** hand surgery using dilute lidocaine with adrenaline (1:100,000 or weaker), with phentolamine available to reverse prolonged ischaemia. Many hand surgeons now use it routinely, but practice varies, and it should be avoided in patients with significant digital vascular disease.`,
        },
      ],
    },
    {
      title: 'Skin grafts',
      content: `A **skin graft** is a portion of epidermis with a variable amount of dermis that is completely detached from its donor site and placed on a recipient bed, from which it must obtain a new blood supply.

| Type | Composition | Typical thickness |
|---|---|---|
| Thin split-thickness | Epidermis + thin layer of papillary dermis | About 0.2–0.3 mm (0.008–0.012 inch) |
| Intermediate split-thickness | Epidermis + more dermis | About 0.3–0.45 mm (0.012–0.018 inch) |
| Thick split-thickness | Epidermis + most of the dermis | About 0.45–0.75 mm (0.018–0.030 inch) |
| Full-thickness | Epidermis + entire dermis | Depends on donor site |
| Composite | Skin with another tissue, for example skin and cartilage from the ear | Small; survival needs close contact with the bed |

By source, grafts are **autografts** (from the same person, the only permanent option), **allografts** (from another human, used as temporary biological dressing in major burns), **xenografts** (from another species, for example porcine skin) and synthetic or biosynthetic **dermal substitutes**.`,
      subsections: [
        {
          title: 'Split versus full thickness',
          content: `| Feature | Split-thickness skin graft (STSG) | Full-thickness skin graft (FTSG) |
|---|---|---|
| Reliability of take | Higher; tolerates a less ideal bed | Lower; needs a well-vascularised bed |
| Size available | Large areas; can be meshed and re-harvested | Limited by the donor site, which must be closed directly |
| Primary contraction (immediate recoil on harvest) | Less | More (about 40% of area) |
| Secondary contraction (during healing) | Greater, especially thin grafts | Minimal |
| Durability | Less; fragile on weight-bearing areas | Better |
| Colour and texture match | Poorer; often hyper- or hypopigmented in dark skin | Better |
| Growth in children | Limited | Grows with the child |
| Donor site | Heals spontaneously from appendages in about 10–14 days; can be re-harvested | Closed primarily; leaves a linear scar |
| Typical donor sites | Thigh, buttock, back, scalp (heals fast, hidden by hair) | Postauricular, supraclavicular, upper eyelid, groin, inner arm |
| Typical uses | Burns, large wounds, muscle flaps, lining cavities | Face, especially eyelids and nose; palm and fingers; release of contractures |

The key teaching point is the inverse relationship between dermis and contraction: **the more dermis a graft carries, the less it contracts after healing**. That is why full-thickness grafts are preferred on the face and for contracture release, and why thin STSG on the flexor surface of a joint commonly recontracts.`,
        },
        {
          title: 'How a skin graft takes',
          content: `Graft "take" is the process by which the graft adheres to the bed and is revascularised. It passes through overlapping stages.

| Stage | Timing | What happens |
|---|---|---|
| Adherence | First hours | Fibrin binds graft to bed; graft can still be sheared off |
| Plasmatic imbibition | About the first 24–48 hours | Graft absorbs plasma-like fluid from the bed by capillary action; it swells and appears pale |
| Inosculation | About 48–72 hours | Capillary buds from the bed connect with existing graft vessels ("kissing capillaries"); graft becomes pink |
| Revascularisation | From about the third to fifth day | New vessels grow into the graft; lymphatic drainage re-establishes |
| Maturation | Weeks to months | Fibrous attachment strengthens; reinnervation begins at about 4–6 weeks and is incomplete |

A graft is normally inspected at about the fifth day after application, earlier if infection is suspected. A healthy graft is pink, adherent and blanches. Grafts on the lower limb need elevation and a cautious, graded return to dependency after take, often with compression bandaging, because venous congestion can still damage the new vessels.`,
        },
        {
          title: 'Recipient bed: what accepts a graft',
          content: `A graft survives only if the bed can supply it with plasma and then capillaries.

| Accepts a graft | Does not accept a graft |
|---|---|
| Healthy granulation tissue | Bare cortical bone stripped of periosteum |
| Muscle | Tendon stripped of paratenon |
| Fascia, fat (less reliably) | Cartilage stripped of perichondrium |
| Periosteum, paratenon, perichondrium | Exposed metalwork or implants |
| Dermis (in partial-thickness burns) | Heavily irradiated tissue, infected or sloughy wounds, chronically avascular scar |

When bone, tendon or cartilage is exposed without its covering, the options are a flap, a dermal substitute followed by a graft, or, for small areas of bone, encouraging granulation by burring the outer cortex until punctate bleeding appears and then grafting later.`,
        },
        {
          title: 'Graft failure and its prevention',
          content: `The common causes of graft failure can be remembered as problems of the **bed**, the **graft**, the **interface** and the **patient**.

| Cause | Mechanism | Prevention |
|---|---|---|
| Haematoma | Separates graft from bed, blocks imbibition and inosculation | Meticulous haemostasis, adrenaline-soaked packs, fenestration or meshing, early inspection and evacuation |
| Seroma | As for haematoma | Meshing, quilting sutures, pressure, NPWT |
| Shear | Movement disrupts the delicate new capillaries | Tie-over bolster, splints, NPWT, immobilisation of joints |
| Infection | Especially beta-haemolytic streptococci, which produce fibrinolysin and destroy grafts even at low counts; Pseudomonas | Prepare the bed, swab if in doubt, treat streptococcus before grafting, topical antimicrobials |
| Poor bed | Avascular or irradiated tissue | Choose a flap or prepare the bed |
| Technical | Graft upside down, too thick for the bed | Check dermal side (shiny) faces the bed |
| Patient factors | Malnutrition, smoking, steroids, anaemia, uncontrolled diabetes | Optimise before elective grafting |

Beta-haemolytic streptococcal infection is so destructive to grafts that many units treat any positive swab for Streptococcus pyogenes before grafting, even in a wound that looks clean.`,
        },
        {
          title: 'Harvesting and meshing in practice',
          content: `Split grafts are taken with a hand knife (for example the Humby or Watson knife) or a powered dermatome. The donor site is lubricated with paraffin, kept tense and the blade is drawn with a sawing movement. The bleeding pattern helps judge depth: fine, uniform punctate bleeding suggests a thin graft; larger, sparser bleeding points indicate deeper dermis; visible fat means the harvest is far too deep and the site will heal poorly.

**Meshing** cuts a pattern of slits so that the graft expands, commonly in ratios of 1.5:1 to 3:1, with higher ratios available. Meshing allows exudate and blood to escape and lets the graft conform to irregular beds, and extends a limited donor supply in major burns. The interstices heal by epithelialisation, leaving a permanent mesh pattern, so meshed grafts are avoided on the face and hands when possible. Unmeshed "sheet" grafts give the best appearance but must be "pie-crusted" or rolled to prevent fluid collections.

Donor sites are dressed with a non-adherent or absorbent dressing (for example paraffin gauze or alginate) and left undisturbed for about 10–14 days unless infected. They are often more painful than the grafted area, and in dark skin they frequently heal with pigmentary change, which should be explained to the patient before surgery.`,
        },
      ],
    },
    {
      title: 'Flaps: classification and physiology',
      content: `A **flap** is a unit of tissue transferred from one site to another while maintaining its own blood supply. Because it brings its own circulation, a flap can cover tissues that will not accept a graft, fill dead space, carry bone, muscle, nerve or tendon, tolerate radiotherapy and later surgery, and provide padding and durability.

Flaps are commonly classified by the **five Cs**: circulation, composition, contiguity, contour (the method of movement) and conditioning.

| Basis | Categories | Examples |
|---|---|---|
| Circulation | Random pattern; axial pattern; perforator; venous (rarely) | Rhomboid flap (random); groin flap (axial); anterolateral thigh flap (perforator) |
| Composition | Cutaneous, fasciocutaneous, fascial, muscle, musculocutaneous, osseous, osteocutaneous, composite | Radial forearm fasciocutaneous; latissimus dorsi musculocutaneous; fibula osteocutaneous |
| Contiguity (location) | Local; regional; distant; free | Rotation flap; pectoralis major; cross-leg flap; free ALT |
| Contour (method of movement) | Advancement; rotation; transposition; interpolation; island; turnover | V-Y advancement; forehead flap (interpolation) |
| Conditioning | Delayed; expanded; prefabricated | Delayed deltopectoral flap; expanded scalp flap |`,
      subsections: [
        {
          title: 'Random versus axial pattern flaps',
          content: `A **random pattern flap** has no named vessel; it survives on the subdermal plexus entering at its base. The classical teaching gave safe length to breadth ratios, for example about 1:1 on the lower limb and up to 3:1 or more on the well-vascularised face. These ratios are only guides: perfusion pressure at the tip, not the width of the base, determines survival, so making a random flap wider does not allow it to be longer once the perfusion pressure falls below the critical closing pressure of the arterioles.

An **axial pattern flap** contains a named direct cutaneous artery and vein running along its long axis. It can be much longer, and if the skin bridge at the base is divided, leaving only the vessels, it becomes an **island flap**. Classical axial flaps include the groin flap (superficial circumflex iliac artery), the deltopectoral flap (perforators of the internal thoracic artery), the forehead flap (supratrochlear artery) and the dorsalis pedis flap.`,
        },
        {
          title: 'Muscle flaps: Mathes and Nahai',
          content: `Mathes and Nahai (1981) classified muscles by the pattern of their vascular pedicles. The type predicts how much of the muscle survives on each pedicle and therefore how it can be used.

| Type | Vascular pattern | Examples | Practical note |
|---|---|---|---|
| I | One vascular pedicle | Tensor fasciae latae, gastrocnemius (each head) | Whole muscle survives on its single pedicle |
| II | One dominant pedicle plus minor pedicles | Gracilis, soleus, trapezius, biceps femoris | Most common type; the muscle survives on the dominant pedicle alone |
| III | Two dominant pedicles | Rectus abdominis, gluteus maximus | Either pedicle can support the whole muscle, so it can be split or rotated in two directions |
| IV | Segmental pedicles | Sartorius, tibialis anterior, extensor hallucis longus | Only small segments can be moved; poor flaps |
| V | One dominant pedicle plus secondary segmental pedicles | Latissimus dorsi, pectoralis major | Can be based on the dominant pedicle or turned over on the segmental vessels |

Muscle flaps are robust, fill dead space and bring blood to infected or irradiated beds. Their costs are loss of function at the donor site and bulk. A muscle flap is usually covered with a split skin graft, which takes well on muscle.`,
        },
        {
          title: 'Fasciocutaneous flaps: Cormack and Lamberty',
          content: `Ponten (1981) showed that including the deep fascia allowed longer lower-limb flaps. Cormack and Lamberty (1984) classified fasciocutaneous flaps by the vessels supplying the fascial plexus.

| Type | Blood supply | Example |
|---|---|---|
| A | Multiple non-named fasciocutaneous perforators entering the base, flap oriented along the plexus | Ponten-type lower leg flaps |
| B | A single fasciocutaneous perforator of consistent anatomy | Some perforator-based local flaps, for example based on a single septocutaneous perforator |
| C | Multiple small perforators reaching the fascia along an intermuscular septum from a source artery that is taken with the flap | Radial forearm flap |
| D | As for type C, but including adjacent muscle and bone as an osteomyofasciocutaneous flap | Free fibula with skin paddle |

Fasciocutaneous flaps are thinner and more pliable than muscle flaps, cause less functional loss and are well suited to cover tendons and joints that must glide.`,
        },
        {
          title: 'Perforator flaps and propeller flaps',
          content: `A **perforator flap** consists of skin and subcutaneous fat supplied by one or more perforators that are dissected free from the muscle or septum through which they run, leaving the muscle intact. Examples include the deep inferior epigastric perforator (DIEP) flap, the anterolateral thigh (ALT) flap and the gluteal artery perforator flaps. They reduce donor-site morbidity but need more meticulous dissection.

A **propeller flap** is an island perforator flap rotated up to 180 degrees around its perforator, like a propeller, to cover a nearby defect. Propeller flaps are increasingly used for distal leg defects. Venous congestion from twisting is their main hazard.

A handheld Doppler probe is a cheap and useful tool for locating perforators before raising these flaps; CT angiography gives more precise mapping where available.`,
        },
        {
          title: 'Why flaps fail: physiology',
          content: `Flap survival depends on adequate arterial inflow and venous outflow. Factors that threaten survival include:

- **Arterial insufficiency**: flap too long for its supply, kinking or compression of the pedicle, vasospasm, arterial thrombosis. The flap is pale, cool, with slow or absent capillary refill.
- **Venous insufficiency**: more common than arterial problems in most flaps; caused by tight closure, a twisted or compressed pedicle, dependent position or venous thrombosis. The flap is congested, blue or purple, swollen, with brisk capillary refill and dark bleeding on pinprick.
- **Ischaemia-reperfusion injury** and the **no-reflow phenomenon** after prolonged ischaemia.
- Systemic factors: hypotension, hypovolaemia, hypothermia, vasoconstrictor drugs, anaemia, smoking.

Partial necrosis at the tip is common in random flaps and may be managed conservatively. Total failure means the defect returns, usually larger, and the lifeboat must be launched.`,
        },
      ],
    },
    {
      title: 'Local flaps and Z-plasty',
      content: `Local flaps use adjacent tissue, which gives the best colour and texture match. They are classified by how they move into the defect.

| Movement | Description | Examples |
|---|---|---|
| Advancement | Moves straight forward without rotation or lateral movement | Rectangular (U) advancement, V-Y advancement, bipedicle flap, Atasoy fingertip flap, Moberg flap |
| Rotation | A semicircular flap rotates about a pivot point into an adjacent defect | Scalp rotation flaps, gluteal rotation flap for sacral sores |
| Transposition | A flap moves laterally over an intervening bridge of normal skin | Rhomboid (Limberg) flap, bilobed flap, Z-plasty, nasolabial flap |
| Interpolation | The flap passes over or under intervening skin, and the pedicle is divided later | Forehead flap for the nose, Abbe lip switch flap, cross-finger flap |

Every local flap rotating about a pivot point loses effective length, so the flap must be designed slightly longer than the measured distance. Excess tissue at the base (a "standing cone" or dog ear) can be excised as a **Burow's triangle**.`,
      subsections: [
        {
          title: 'Advancement and rotation flaps',
          content: `- **Rectangular (U) advancement flap**: two parallel incisions; Burow's triangles excised at the base help advancement. Common on the forehead and eyebrow.
- **V-Y advancement**: a V-shaped flap is advanced and closed as a Y; often raised as an island on subcutaneous pedicles. Used for fingertip amputations (Atasoy volar V-Y), sacral and ischial sores, and lengthening the columella.
- **Moberg flap**: volar advancement flap of the thumb based on both neurovascular bundles, for thumb tip defects; it gives sensate pulp.
- **Rotation flap**: a curved flap whose arc is commonly quoted as about four times the width of the defect (larger on the scalp, where skin is inelastic), with the defect forming one corner of an imagined triangle. A back cut at the pivot increases rotation but narrows the base and so reduces blood supply.`,
        },
        {
          title: 'Transposition flaps: rhomboid and bilobed',
          content: `The **rhomboid (Limberg) flap** closes a rhombus-shaped defect with angles of 60 and 120 degrees. A line equal to a side of the rhombus is drawn from the obtuse angle as an extension of the short diagonal, and a second line parallel to the adjacent side completes the flap. Four flaps are possible for any rhombus; the one chosen places the donor-site closure along the line of maximum skin extensibility. The **Dufourmentel** variant allows rhomboids with other angles.

The **bilobed flap** (refined by Zitelli) is a double transposition flap used especially for defects of up to about 1.5 cm on the lower nose. The first lobe is about the size of the defect and the second lobe is smaller; each lobe rotates through about 45–50 degrees so that the total arc is about 90–100 degrees, which reduces dog ears and trapdoor deformity.

The **nasolabial flap** is a transposition or interpolation flap from the cheek used for the alar region, and the **glabellar flap** for medial canthal and upper nasal defects.`,
        },
        {
          title: 'Z-plasty geometry and uses',
          content: `A **Z-plasty** consists of two triangular flaps of equal size that are transposed. The central limb lies along the scar or contracture, and the two lateral limbs are the same length as the central limb, at equal angles to it. When the flaps are transposed, the central limb rotates through 90 degrees, so length is gained along the original line at the expense of width across it.

| Angle of Z-plasty | Theoretical gain in length |
|---|---|
| 30 degrees | 25% |
| 45 degrees | 50% |
| 60 degrees | 75% |
| 75 degrees | 100% |
| 90 degrees | 125% |

In practice the real gain is less than the theoretical gain because skin is not perfectly elastic. A 60 degree Z-plasty is the standard compromise: larger angles gain more length but are hard to transpose and create tension across the original line.

Uses of Z-plasty:
- Lengthening a linear contracture, for example a burn scar band across the neck, axilla, elbow or a finger web.
- Changing the direction of a scar to lie along RSTL.
- Breaking up a long straight scar to make it less conspicuous.
- Realigning displaced landmarks such as the vermilion border or an eyebrow.
- Releasing constriction bands and correcting webbing.

**Multiple Z-plasties** in series gain the same total length with less lateral tension, and the **four-flap** and **five-flap ("jumping man")** variants are used for thumb web and axillary contractures.`,
        },
      ],
    },
    {
      title: 'Regional and pedicled flaps by region',
      content: `Regional flaps bring tissue from beyond the immediate vicinity of the defect while keeping their pedicle. Distant pedicled flaps, such as the groin and cross-leg flaps, require the recipient part to be attached to the donor site until the pedicle is divided, usually after about 2–3 weeks. Although microsurgery has replaced many of them in well-resourced centres, they remain essential in our setting because they need no microscope and no microvascular expertise.`,
      subsections: [
        {
          title: 'Head and neck',
          content: `| Flap | Blood supply | Typical uses |
|---|---|---|
| Paramedian forehead flap | Supratrochlear artery | Total or subtotal nasal reconstruction; interpolation, divided at about 3 weeks |
| Nasolabial flap | Facial and angular artery branches (random or axial) | Alar defects, floor of mouth |
| Abbe and Estlander flaps | Labial artery | Lip switch for up to about one third to one half of the lip |
| Karapandzic flap | Neurovascular rotation-advancement of the remaining lip | Large central lip defects, preserving sensation and movement |
| Temporalis flap | Deep temporal arteries | Orbit, palate, facial reanimation |
| Pectoralis major myocutaneous flap | Pectoral branch of the thoracoacromial artery | Head and neck cancer defects, neck cover; a workhorse where microsurgery is unavailable |
| Deltopectoral flap | Perforators of the internal thoracic artery (second to fourth spaces) | Neck and lower face skin cover |
| Submental island flap | Submental branch of the facial artery | Lower face and intraoral defects |
| Supraclavicular artery island flap | Supraclavicular branch of the transverse cervical artery | Neck, face, post-burn neck contracture release |

Facial reconstruction is guided by **aesthetic units and subunits**: scars placed at unit boundaries are least visible, and when more than about half of a subunit is missing it is often better to replace the whole subunit.`,
        },
        {
          title: 'Trunk and pressure areas',
          content: `- **Latissimus dorsi flap** (thoracodorsal artery, Mathes–Nahai type V): breast reconstruction, chest wall, shoulder and, as a free flap, large limb and scalp defects.
- **Pectoralis major**: sternal wound infection after sternotomy, head and neck.
- **Rectus abdominis** (superior and deep inferior epigastric arteries, type III): sternal, perineal and groin defects; the transverse rectus abdominis myocutaneous (TRAM) flap for breast reconstruction.
- **Gluteal flaps** (superior and inferior gluteal arteries): rotation, advancement or V-Y flaps for sacral pressure sores.
- **Posterior thigh and hamstring V-Y flaps**: ischial pressure sores.
- **Tensor fasciae latae flap** (lateral circumflex femoral artery, type I): trochanteric pressure sores.
- **Gracilis** (medial circumflex femoral artery, type II): perineal and vaginal reconstruction, Fournier's defects, and as a free functional muscle.
- **Groin flap** (superficial circumflex iliac artery): the classical distant pedicled flap for hand and forearm defects, with the hand attached to the groin for about 3 weeks.`,
        },
        {
          title: 'Lower limb: cover by thirds',
          content: `The leg has little spare skin over the subcutaneous border of the tibia, and open tibial fractures with exposed bone are among the commonest reconstructive problems we face. The classical teaching assigns flaps by the level of the defect:

| Level of defect | Classical local option | Alternatives |
|---|---|---|
| Knee and proximal third of tibia | Medial gastrocnemius muscle flap (sural artery, Mathes–Nahai type I) covered with STSG | Lateral gastrocnemius (shorter, risk to common peroneal nerve), propeller flaps, free flap |
| Middle third | Soleus or hemisoleus muscle flap (type II) | Fasciocutaneous and propeller flaps, free flap |
| Distal third, ankle and heel | Free flap is the classical answer | Reverse sural artery fasciocutaneous flap (distally based on peroneal perforators about 5 cm above the lateral malleolus), propeller flaps, medial plantar flap for heel, cross-leg flap |

The **reverse sural artery flap** and the **cross-leg flap** are particularly valuable where microsurgery is not available. A cross-leg flap requires the legs to be immobilised together, usually with an external fixator frame, for about 3 weeks; it is uncomfortable and risky in older patients because of joint stiffness and venous thrombosis, but remains a dependable option in young patients.

For heel and plantar defects, glabrous, sensate tissue such as the **medial plantar artery flap** gives the best durability; skin grafts on weight-bearing heel skin tend to break down.`,
        },
        {
          title: 'Upper limb and hand',
          content: `- **Radial forearm flap** (radial artery, Cormack–Lamberty type C): pedicled reversed flow for hand defects, or free for head and neck. An **Allen test** must confirm ulnar artery supply to the hand before the radial artery is sacrificed.
- **Posterior interosseous artery flap**: reverse-flow flap for dorsal hand and first web defects without sacrificing a major artery.
- **Cross-finger flap**: dorsal skin of an adjacent finger turned over to cover a volar defect of the injured finger; divided at about 2–3 weeks.
- **Thenar flap**: for fingertip defects of the index and middle fingers in young patients (stiffness risk in older patients).
- **First dorsal metacarpal artery (kite) flap**: from the dorsum of the index finger to the thumb.
- **Groin and abdominal flaps**: for degloving and large defects of the hand.`,
        },
      ],
    },
    {
      title: 'Free tissue transfer, replantation and other tools',
      content: `A **free flap** is detached completely, with its artery and vein divided, and transferred to a distant recipient site where its vessels are anastomosed to recipient vessels under the operating microscope, usually with 8/0 to 10/0 sutures or a venous coupler device. Free tissue transfer allows the surgeon to choose the best tissue from anywhere in the body for the defect.

**Indications** include defects with no suitable local or regional option (distal third of the leg, large head and neck cancer defects), the need for composite tissue (vascularised bone for mandible reconstruction, functional muscle for facial reanimation), and breast reconstruction.

**Requirements**: an operating microscope or high-power loupes, microsurgical instruments and sutures, a trained team, prolonged anaesthesia, and nursing staff able to monitor flaps hourly. Success rates of free flaps in experienced centres are generally reported at about 95% or higher.`,
      subsections: [
        {
          title: 'Workhorse free flaps',
          content: `| Flap | Pedicle | Tissue | Common uses |
|---|---|---|---|
| Anterolateral thigh (ALT) | Descending branch of the lateral circumflex femoral artery | Skin and fat, optionally fascia or vastus lateralis | Limb, head and neck, versatile workhorse |
| Radial forearm | Radial artery and venae comitantes or cephalic vein | Thin pliable skin, can include tendon or bone | Intraoral, pharynx, penile reconstruction |
| Latissimus dorsi | Thoracodorsal artery | Large muscle with or without skin | Large scalp, limb and trunk defects |
| Free fibula | Peroneal artery | Up to about 20–25 cm of straight bone, with skin paddle | Mandible, long bone defects |
| Gracilis | Medial circumflex femoral artery | Muscle (functional transfer) | Small defects, facial reanimation |
| DIEP | Deep inferior epigastric perforators | Abdominal skin and fat, muscle spared | Autologous breast reconstruction |
| Scapular and parascapular | Circumflex scapular artery | Skin and fat, lateral scapular bone | Limb and facial contour |
| Rectus abdominis | Deep inferior epigastric artery | Muscle | Leg, skull base, dead space |`,
        },
        {
          title: 'Steps and principles of free flap surgery',
          content: `1. Plan: assess the defect, the recipient vessels (outside the zone of injury in trauma), and the donor site. Consider imaging of recipient vessels in trauma or vascular disease.
2. Prepare the recipient site: radical debridement, fracture stabilisation, and exposure of healthy recipient artery and vein, preferably outside the zone of injury.
3. Raise the flap, often simultaneously with a second team, preserving the pedicle and minimising handling.
4. Divide the pedicle only when the recipient site is ready, to minimise ischaemia time.
5. Inset provisionally and perform the arterial and venous anastomoses (end-to-end or end-to-side) without tension, kinking or twisting; use vein grafts if the pedicle is short.
6. Release clamps, confirm flow and bleeding from the flap edges, complete the inset without tension, and position drains away from the pedicle.
7. Keep the patient warm, well filled (adequate urine output and haemoglobin), pain-free, and avoid vasoconstrictors and tight dressings.

Godina (1986) reported that free flaps performed within 72 hours of injury in open limb trauma had lower rates of flap failure and infection than delayed reconstruction, a finding that underpins modern guidance on early definitive soft-tissue cover.`,
        },
        {
          title: 'Monitoring and salvage',
          content: `Most vascular complications of free flaps occur in the first 24–72 hours, and early detection allows salvage. Monitoring is usually hourly for the first 24 hours and then less often.

| Sign | Healthy flap | Arterial compromise | Venous compromise |
|---|---|---|---|
| Colour | Pink, like the donor site | Pale or white | Blue, purple or mottled |
| Capillary refill | About 2 seconds | Slow or absent | Brisk, under 1 second |
| Turgor | Soft, normal | Flat, shrivelled | Tense, swollen |
| Temperature | Warm | Cool | Initially warm then cool |
| Pinprick or scratch | Bright red bleeding after a short delay | Little or no bleeding | Rapid dark blood |
| Doppler signal | Present | Absent arterial signal | Loss of venous signal, arterial signal may be pulsatile and sharp |

A compromised free flap is a surgical emergency: return to theatre promptly, explore the pedicle, release haematoma, correct kinking, and revise thrombosed anastomoses, with heparin irrigation and thrombectomy as needed. Salvage rates fall sharply with delay.

**Medicinal leeches** (Hirudo medicinalis) can relieve venous congestion in replanted digits and flaps when the vein cannot be revised. Their saliva contains hirudin, an anticoagulant, and the bite continues to ooze after the leech detaches. They carry Aeromonas hydrophila in their gut, so antibiotic prophylaxis (commonly ciprofloxacin or co-trimoxazole) is given for as long as leeches are used; ciprofloxacin-resistant Aeromonas has been reported, so follow local microbiology advice. Haemoglobin is checked daily, and patients may need blood transfusion.`,
        },
        {
          title: 'Other reconstructive tools',
          content: `Beyond grafts and flaps, the reconstructive surgeon has several further tools.

| Tool | Principle | Uses | Problems |
|---|---|---|---|
| Tissue expansion | A silicone balloon placed beneath normal skin is inflated with saline over weeks, generating extra skin of matching colour and texture (Radovan) | Scalp alopecia from burns, large congenital naevi, breast reconstruction, burn scars | Several operations, infection, extrusion, pain, long treatment; poor in irradiated or scarred skin and in the lower limb |
| Dermal substitutes | Acellular collagen-glycosaminoglycan matrices become vascularised to form a "neodermis", later covered with a thin STSG | Exposed tendon or bone with small areas, burns, contracture release | Cost, infection, need for two stages |
| Composite grafts | Skin and cartilage from the ear, survival limited to small size (about 1–1.5 cm) | Nasal alar rim defects | Unreliable if larger or in smokers |
| Cartilage grafts | Septal, conchal or costal cartilage | Nose, ear, eyelid support | Warping, resorption |
| Bone grafts | Non-vascularised (iliac crest, calvarium, rib) or vascularised (fibula, iliac crest) | Small bony defects (non-vascularised); large or irradiated bone defects (vascularised) | Resorption, donor-site pain |
| Nerve grafts and transfers | Sural nerve as donor; nerve transfers re-route a working nerve | Peripheral nerve gaps, brachial plexus injury | Imperfect recovery, slow regeneration of about 1 mm per day |
| Tendon grafts and transfers | Palmaris longus, plantaris; transfer of a working muscle-tendon unit | Tendon gaps, radial nerve palsy, leprosy | Adhesions |
| Fat grafting | Harvested fat injected to restore contour | Contour defects, scar softening | Variable resorption |
| Alloplastic implants | Silicone, porous polyethylene, titanium mesh | Contour, cranial vault, breast | Infection, extrusion |`,
        },
        {
          title: 'Replantation basics',
          content: `Replantation of amputated digits or limbs is the ultimate application of microsurgery. The amputated part should be wrapped in gauze moistened with saline, placed in a sealed plastic bag, and the bag placed on ice and water, never directly on ice. Warm ischaemia tolerance is much shorter for parts containing muscle (major limb) than for digits.

Strong indications include thumb amputation, multiple digit amputations, amputation through the palm or wrist, and most amputations in a child. Relative contraindications include a single finger amputation proximal to the flexor digitorum superficialis insertion in an adult (especially the index finger), severe crush or avulsion, multilevel injuries, and serious associated injuries or illness. The usual order of repair is bone, extensor tendons, flexor tendons, arteries, nerves, veins and then skin, although many surgeons repair veins before arteries in some situations; the principle is to stabilise the skeleton first.`,
        },
      ],
    },
    {
      title: 'Reconstruction in specific clinical settings',
      content: `The principles described so far come together in a small number of common clinical scenarios that every surgical trainee must be able to manage, at least initially.`,
      subsections: [
        {
          title: 'Open fractures: the orthoplastic approach',
          content: `The Gustilo–Anderson classification, with the 1984 modification of type III, remains the most widely used system, although it is assigned properly only after debridement.

| Type | Description |
|---|---|
| I | Wound under 1 cm, clean, low energy |
| II | Wound over 1 cm (often quoted as 1–10 cm), without extensive soft-tissue damage, flaps or avulsion |
| IIIA | Extensive soft-tissue damage but adequate soft-tissue cover of bone, or high-energy injury regardless of wound size |
| IIIB | Extensive soft-tissue loss with periosteal stripping and bone exposure; usually needs flap cover |
| IIIC | Open fracture with arterial injury requiring repair |

UK standards produced jointly by orthopaedic and plastic surgeons (BOA and BAPRAS) emphasise a combined **orthoplastic** approach:

- Intravenous antibiotics as soon as possible, ideally within 1 hour of injury, with tetanus prophylaxis.
- Remove gross contamination, photograph the wound, cover it with a saline-soaked dressing and splint the limb; avoid repeated inspection in the emergency department.
- Formal debridement by senior orthopaedic and plastic surgeons together: immediately for highly contaminated wounds or vascular compromise, within 12 hours for high-energy injuries, and within 24 hours for others.
- Definitive skeletal fixation and soft-tissue cover at the same time or as close together as possible, with definitive cover within 72 hours of injury if it cannot be done at the first debridement. Older UK guidance accepted cover up to 7 days, but infection rates rise as cover is delayed, so 72 hours is the target.

Antibiotic regimens differ between guidelines and units; follow your local policy. In our setting, delays to theatre and to flap cover are common, and every day of delay increases the risk of infection and non-union, so early referral and planning of cover are as important as fixation.`,
        },
        {
          title: 'Cancer resection',
          content: `Oncological clearance always comes first: reconstruction must never compromise margins, and when margins are uncertain, it is often wiser to cover temporarily (for example with a skin graft or dressing) until histology is known before using local flaps that rearrange tissue and could disperse tumour cells. Planned postoperative radiotherapy favours robust, well-vascularised flaps over grafts.

Common examples include skin cancers of the face reconstructed with local flaps or FTSG, squamous cell carcinoma arising in chronic burn scars or ulcers (Marjolin's ulcer, which requires wide excision and often a graft or flap), oral cavity cancers reconstructed with pectoralis major or free flaps, and breast reconstruction with latissimus dorsi, abdominal flaps or implants. Basal and squamous cell carcinomas and melanomas are common in people with albinism in Nigeria, and early excision with simple reconstruction is far better than late resection of large tumours.`,
        },
        {
          title: 'Pressure injuries',
          content: `Pressure injuries are graded by the NPIAP/EPUAP system:

| Stage | Description |
|---|---|
| 1 | Non-blanchable erythema of intact skin; harder to see in dark skin, where warmth, induration and colour change must be sought |
| 2 | Partial-thickness skin loss with exposed dermis |
| 3 | Full-thickness skin loss; fat visible; no exposed bone, tendon or muscle |
| 4 | Full-thickness skin and tissue loss with exposed fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss obscured by slough or eschar |
| Deep tissue pressure injury | Persistent non-blanchable deep red, maroon or purple discolouration |

Surgery is only one part of management. Before a flap is offered, the patient needs pressure relief and repositioning, nutrition, control of spasticity and contractures, bowel and bladder management to prevent soiling, treatment of osteomyelitis, and a realistic plan to prevent recurrence. Surgical principles are excision of the ulcer and bursa, removal of underlying bony prominence and infected bone, obliteration of dead space with well-vascularised tissue, and placement of suture lines away from pressure points using large flaps that can be re-advanced if the ulcer recurs. Recurrence rates after flap closure are high when the underlying causes persist.`,
        },
        {
          title: 'Hand injuries: essential principles',
          content: `Hand surgery is a large subject covered elsewhere, but every trainee must know these principles:

- Examine every tendon and nerve before anaesthesia, and record the findings.
- Position of safe immobilisation: wrist extended about 20–30 degrees, metacarpophalangeal joints flexed about 70–90 degrees, interphalangeal joints extended (the "intrinsic plus" position), which keeps the collateral ligaments at full length.
- **Flexor tendon zones** (Verdan): zone I distal to the FDS insertion; zone II from the A1 pulley to the FDS insertion ("no man's land" of Bunnell), where both tendons lie in a tight fibro-osseous sheath; zone III palm; zone IV carpal tunnel; zone V forearm.
- Modern zone II results are much better with atraumatic multi-strand core sutures, an epitendinous suture, release of part of the A2 or A4 pulley when necessary, and early protected motion under a hand therapist.
- **Fingertip injuries**: small defects without bone exposure often heal well by secondary intention; options for larger ones include V-Y advancement (Atasoy, Kutler), Moberg for the thumb, cross-finger and thenar flaps, or terminalisation.
- Never use a skin graft over exposed tendon without paratenon or over bone; never leave a hand in a position of extension of the MCP joints.`,
        },
        {
          title: 'Burn contractures',
          content: `Post-burn contractures are common in Nigeria because many burns are managed late, without early excision and grafting, splinting or pressure garments. Contractures of the neck, axilla, elbow, hand and knee cause great disability, and in children they distort growth.

Prevention is through early wound closure, splinting in anti-contracture positions (neck extended, shoulder abducted, elbow and knee extended, hand in the safe position), physiotherapy and pressure therapy.

Release involves incising or excising the scar across the line of contracture until full range is restored, then resurfacing the defect. Options include Z-plasties and their variants for narrow bands, full-thickness or thick split skin grafts for larger defects (with splinting to prevent recontraction), and local or regional flaps (for example the supraclavicular flap for the neck) where vital structures are exposed or recurrence is likely. Long-term splinting and follow-up are essential, especially in growing children.`,
        },
      ],
    },
    {
      title: 'Complications and special groups',
      content: `Complications may arise at the recipient site, at the donor site or systemically.

| Complication | Typical causes | Recognition | Management |
|---|---|---|---|
| Haematoma | Poor haemostasis, hypertension, anticoagulants | Swelling, pain, graft lifting, flap congestion | Early evacuation; under grafts, roll out or incise; under flaps, return to theatre |
| Seroma | Dead space, large undermining | Fluctuant swelling | Aspiration, drains, quilting sutures |
| Infection | Contaminated bed, inadequate debridement | Erythema, pus, graft loss | Drainage, debridement, culture-guided antibiotics |
| Partial flap necrosis | Flap too long, tension, venous congestion | Dusky tip, eschar | Demarcation then debridement and secondary closure or graft |
| Total flap failure | Pedicle thrombosis, kinking, compression | Pale or congested flap not responding to measures | Early exploration for free flaps; debridement and a new plan |
| Wound dehiscence | Tension, infection, malnutrition | Separation of edges | Correct cause, resuture or secondary healing |
| Contracture | Thin grafts, scars across joints, poor splinting | Restricted movement | Physiotherapy, splints, release with Z-plasty, graft or flap |
| Hypertrophic scar and keloid | Tension, genetic predisposition | Raised scars | Silicone, pressure, steroid, surgery with adjuvants |
| Pigmentary change | Particularly common in dark skin | Hyper- or hypopigmentation of grafts and donor sites | Counsel preoperatively; sun protection |
| Donor-site morbidity | Muscle loss, pain, scars, hernia | Weakness, bulge | Choose donor carefully; perforator flaps; mesh repair |
| Venous thromboembolism | Long surgery, immobility | Leg swelling, chest symptoms | Risk assessment and prophylaxis |
| Malignant change | Chronic unstable scars and ulcers | Non-healing area, rolled edges, growth | Biopsy any chronic non-healing scar ulcer |

The best "treatment" for complications is a reconstruction plan that has a backup option and a patient who has been told honestly what could go wrong.

Reconstructive principles apply to all ages, but children, the elderly and pregnant women need particular care, as the subsections below describe.`,
      subsections: [
        {
          title: 'Children',
          content: `- Skin is thinner, so split grafts must be taken thinner and from sites such as the scalp or buttock, where scars are hidden and donor sites heal quickly.
- Grafts and scars do not grow in proportion: thin STSG across joints in a growing child leads to contracture and growth disturbance, so full-thickness grafts or flaps are preferred and long follow-up is required.
- Children tolerate immobilisation well but need careful splinting and dressings that will not be pulled off; general anaesthesia is often needed for dressing changes.
- Microvascular surgery is feasible and results are generally good; replantation is attempted for most digital amputations in children because nerve recovery and function are better than in adults.
- Congenital conditions (cleft lip and palate, syndactyly, constriction bands, vascular anomalies) and childhood burns and noma are major reconstructive workloads in our setting.`,
        },
        {
          title: 'The elderly',
          content: `- Thin, fragile skin, slower healing, and comorbidities (diabetes, arterial disease, cardiac disease) increase complication rates.
- The simplest reliable option is often preferred; healing by secondary intention and skin grafts may be wiser than long operations. However, chronological age alone is not a contraindication to free tissue transfer in a fit patient.
- Prolonged immobilisation, such as for cross-leg flaps, risks stiffness, pressure injury and venous thromboembolism.
- Skin cancers on sun-exposed skin are common, and local flaps work well on the lax facial skin of older patients.`,
        },
        {
          title: 'Pregnancy',
          content: `Elective reconstruction is deferred until after delivery. Urgent reconstruction after trauma or burns proceeds with obstetric input, left lateral tilt after mid-pregnancy, avoidance of hypotension and hypoxia, careful choice of drugs, and thromboprophylaxis because pregnancy is a hypercoagulable state. Lidocaine is generally regarded as safe in pregnancy at normal doses.`,
        },
      ],
    },
    {
      title: 'Practice in resource-limited settings',
      content: `Most of the reconstructive problems described in this lecture can be managed well with simple tools, sound judgement and disciplined wound care.

- **Debridement is the most important operation**. It requires only a theatre, a tourniquet, good light and a surgeon who is willing to be radical. Repeat it until the wound is clean.
- **Skin grafting** with a hand knife and a mesher, or with hand-meshing using a scalpel, is within the reach of every surgical department. Graft fixation with sutures, a tie-over bolster and plaster immobilisation achieves good take.
- **Improvised NPWT** with sterile gauze or foam, suction tubing, a transparent drape and wall or portable suction can prepare beds and secure grafts at low cost.
- **Pedicled flaps** (gastrocnemius, soleus, reverse sural, cross-leg, groin, cross-finger, pectoralis major, deltopectoral, forehead) require no microscope and can cover most defects in trauma and cancer surgery.
- **Handheld Doppler** probes are inexpensive and allow perforator-based local flaps to be planned with confidence.
- **Early referral** of patients with exposed bone, joints or tendons to a reconstructive team, rather than months of dressings that end in amputation or chronic osteomyelitis.
- **Rehabilitation** with splints made from locally available plaster or thermoplastic and physiotherapy prevents contractures more cheaply than any operation.
- **Prevention**: burns safety (safe kerosene stoves, child supervision), road safety and helmet use, nutrition to prevent noma, and early excision of suspicious skin lesions in people with albinism.

Teamwork matters. The orthoplastic model, joint clinics with oncologists, and close links with nursing, physiotherapy, nutrition and social work all improve outcomes without expensive technology.`,
      subsections: [
        {
          title: 'A worked example',
          content: `A 28-year-old motorcycle rider presents 8 hours after injury with an open fracture of the distal third of the left tibia. There is a 6 cm wound over the anteromedial leg with exposed bone stripped of periosteum, and the foot is warm with palpable pulses.

1. Resuscitate according to ATLS principles, give intravenous antibiotics and tetanus prophylaxis, photograph the wound, dress and splint it.
2. Classify provisionally as Gustilo IIIB; confirm after debridement.
3. Debride in theatre with orthopaedic and plastic surgeons together, and stabilise the fracture, usually with an external fixator placed to keep the zone needing flap cover accessible.
4. Plan cover: a distal third defect classically needs a free flap; if microsurgery is unavailable, consider a reverse sural flap, a perforator propeller flap or a cross-leg flap in this young patient.
5. Provide definitive cover within 72 hours if at all possible, using NPWT only as a short bridge and never as an excuse for delay.
6. Monitor the flap closely, elevate the leg, and begin physiotherapy; plan definitive fixation and bone grafting as the soft tissues allow.

This sequence illustrates the main message of the lecture: assess what is missing, choose the most reliable reconstruction for the patient and the setting, and do it early.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A graft has no blood supply of its own and depends on the recipient bed; a flap carries its own blood supply and can cover bone, tendon, cartilage, implants and irradiated tissue that will not accept a graft.`,
    `The reconstructive ladder runs from secondary intention to free flap; the reconstructive elevator and toolbox allow the surgeon to choose the option that gives the best function and appearance, not merely the simplest.`,
    `Skin is supplied by direct and indirect perforators feeding interconnected plexuses; random flaps live on the subdermal plexus, axial flaps on a named vessel, and an angiosome can reliably capture its neighbour through choke vessels.`,
    `Split-thickness grafts take more reliably and leave a donor site that re-epithelialises, but contract more; full-thickness grafts contract less, match colour better and grow with children.`,
    `Graft take proceeds through plasmatic imbibition (about 24–48 hours), inosculation (about 48–72 hours) and revascularisation; haematoma, seroma, shear and infection (especially beta-haemolytic streptococcus) are the commonest causes of failure.`,
    `Bone without periosteum, tendon without paratenon and cartilage without perichondrium do not accept grafts and need a flap, a dermal substitute or bed preparation.`,
    `Mathes–Nahai classifies muscle flaps into five vascular types; Cormack–Lamberty classifies fasciocutaneous flaps into types A–D.`,
    `A 60 degree Z-plasty theoretically gains 75% in length along the central limb; Z-plasty lengthens contractures, reorients scars and realigns landmarks.`,
    `For open tibial fractures, the classical teaching is gastrocnemius for the proximal third, soleus for the middle third and a free flap (or reverse sural or cross-leg flap where microsurgery is unavailable) for the distal third.`,
    `Venous congestion is the commonest cause of flap compromise; a free flap that becomes congested or pale is an emergency for return to theatre, ideally within hours.`,
    `Open fractures need early antibiotics, joint orthoplastic debridement and definitive soft-tissue cover ideally within 72 hours.`,
    `Radical debridement, skin grafting, improvised NPWT and pedicled flaps allow most reconstructive problems to be managed well in resource-limited settings.`,
  ],

  examTips: [
    `When asked how you would cover a wound, structure your answer as: assess the patient, assess the defect (site, size, depth, what is exposed, state of bed), state the goals, then go through the ladder, explaining why each simpler option is or is not suitable.`,
    `Be able to draw and label a Z-plasty, a rhomboid flap and a bilobed flap, and to state the Z-plasty angle and length gain table; examiners often ask candidates to draw.`,
    `Know the definitions precisely: graft versus flap, random versus axial, pedicled versus free, perforator flap, island flap, and angiosome.`,
    `Learn the Mathes–Nahai types with two examples each and the Cormack–Lamberty types with one example each; these are frequent Part I and Part II questions.`,
    `For an open tibial fracture viva, state the Gustilo–Anderson grade, the timing of antibiotics, debridement and cover, and the flap options by thirds, mentioning that grading is confirmed after debridement.`,
    `When discussing a failing flap, contrast the signs of arterial and venous compromise in a table and state that the treatment of a compromised free flap is urgent re-exploration, not watchful waiting.`,
    `In clinical cases of post-burn contracture, always discuss prevention, splinting and rehabilitation as well as the operation; examiners mark down candidates who describe only the release.`,
  ],

  clinicalPearls: [
    `If a skin graft is not sticking at the first inspection, look for a haematoma before blaming infection; rolling out a fresh haematoma can still save the graft.`,
    `A single positive swab for Streptococcus pyogenes on an otherwise clean-looking wound is enough to postpone grafting until it is treated.`,
    `The bleeding pattern of the donor site tells you graft thickness: fine dense pinpoints mean a thin graft, sparse larger points mean deep dermis, and visible fat means you are too deep.`,
    `Design every flap with a lifeboat in mind: do not burn bridges, such as a gastrocnemius or a recipient vessel, that you may need if the first reconstruction fails.`,
    `A flap that is blue and tense with brisk capillary refill is congested: loosen sutures and dressings, check the pedicle for kinking and position, and call for help early.`,
    `In dark skin, a split graft may heal darker or lighter than its surroundings and donor sites may become hypertrophic; tell the patient before surgery, and choose hidden donor sites such as the scalp or buttock.`,
    `Never put a full-thickness graft on a bed you would hesitate to put a split graft on; FTSG needs the better bed.`,
    `A chronic ulcer in an old burn scar that bleeds easily or will not heal is a Marjolin's ulcer until biopsy proves otherwise.`,
  ],

  commonMistakes: [
    `Applying a skin graft directly onto bare cortical bone, tendon stripped of paratenon or exposed metalwork, and then blaming the graft when it fails.`,
    `Treating an exposed open tibial fracture with months of dressings instead of early debridement and flap cover, leading to infection, non-union and amputation.`,
    `Equating the reconstructive ladder with an obligation to try the simplest option first, even when it will clearly give a worse result, such as a split graft on a weight-bearing heel.`,
    `Closing wounds under tension or across joints with straight incisions, producing wide scars, dehiscence and contractures.`,
    `Using NPWT on undebrided necrotic or infected wounds, or using it to delay definitive flap cover indefinitely.`,
    `Watching a congested free flap overnight instead of returning to theatre promptly, by which time thrombosis is established and salvage is unlikely.`,
    `Excising a keloid without adjuvant treatment, leading to recurrence that is larger than the original lesion.`,
    `Splinting the injured hand with the metacarpophalangeal joints in extension, which produces collateral ligament shortening and permanent stiffness.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on wounds, tissue repair and scars, and plastic and reconstructive surgery.`,
    `Chung KC, editor. Grabb and Smith's Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.`,
    `Neligan PC, editor. Plastic Surgery. 4th ed. Philadelphia: Elsevier; 2018.`,
    `McGregor AD, McGregor IA. Fundamental Techniques of Plastic Surgery and Their Surgical Applications. 10th ed. Edinburgh: Churchill Livingstone; 2000.`,
    `Mathes SJ, Nahai F. Classification of the vascular anatomy of muscles: experimental and clinical correlation. Plast Reconstr Surg. 1981;67(2):177–187.`,
    `Cormack GC, Lamberty BG. A classification of fascio-cutaneous flaps according to their patterns of vascularisation. Br J Plast Surg. 1984;37(1):80–87.`,
    `Taylor GI, Palmer JH. The vascular territories (angiosomes) of the body: experimental study and clinical applications. Br J Plast Surg. 1987;40(2):113–141.`,
    `Gottlieb LJ, Krieger LM. From the reconstructive ladder to the reconstructive elevator. Plast Reconstr Surg. 1994;93(7):1503–1504.`,
    `Godina M. Early microsurgical reconstruction of complex trauma of the extremities. Plast Reconstr Surg. 1986;78(3):285–292.`,
    `Gustilo RB, Mendoza RW, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.`,
    `British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. Standards for the Management of Open Fractures. Oxford: Oxford University Press; 2020.`,
    `Argenta LC, Morykwas MJ. Vacuum-assisted closure: a new method for wound control and treatment: clinical experience. Ann Plast Surg. 1997;38(6):563–576.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `World Health Organization. Burns: fact sheet. Geneva: WHO; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old man has a 4 x 3 cm defect over the anterior tibia after debridement of a road traffic wound. The base is bare cortical bone stripped of periosteum, and the surrounding skin is healthy. Which statement best explains why a split-thickness skin graft is inappropriate here?`,
      options: [
        `Split grafts cannot be taken in sufficient size for a defect of this area`,
        `The lower limb is too dependent for any graft to survive`,
        `Bare cortical bone cannot supply plasma or capillary ingrowth for imbibition and inosculation`,
        `Split grafts contract too little to close a defect over bone`,
        `Grafts placed on bone always become infected with Pseudomonas`,
      ],
      correctAnswer: 2,
      explanation: `A graft has no blood supply and survives first by plasmatic imbibition and then inosculation from a vascular bed. Cortical bone stripped of periosteum is effectively avascular, so the graft dies. Defect size is not the problem, because split grafts can cover large areas. Dependency affects graft care but does not preclude grafting in the leg. Split grafts actually contract more, not less. Infection is a risk in any wound but is not the fundamental reason; the bed is.`,
    },
    {
      id: 'q2',
      question: `A 6-year-old girl has a scald contracture across the volar aspect of her wrist. After release, the defect is 5 x 4 cm on a healthy bed of fat and fascia. Which cover will best reduce the risk of recurrent contracture as she grows?`,
      options: [
        `Full-thickness skin graft from the groin, with splinting`,
        `Thin meshed split-thickness skin graft from the thigh`,
        `Healing by secondary intention with daily dressings`,
        `Thin unmeshed split-thickness graft from the scalp without splinting`,
        `Allograft as definitive cover`,
      ],
      correctAnswer: 0,
      explanation: `The amount of dermis determines secondary contraction: full-thickness grafts contract least and grow with the child, so an FTSG from the groin with postoperative splinting is the best choice on a healthy bed. Thin meshed split grafts contract considerably and leave a mesh pattern. Secondary intention maximises contraction and would recreate the deformity. Omitting splinting invites recurrence. Allograft is rejected and is only a temporary biological dressing.`,
    },
    {
      id: 'q3',
      question: `A split-thickness skin graft applied to a leg ulcer is inspected on the fifth postoperative day. The graft is lifted off the bed over a large area by a dark, jelly-like collection, but the graft itself still looks pink at the edges. What is the most likely cause of the problem?`,
      options: [
        `Shear from inadequate immobilisation`,
        `Pseudomonas infection`,
        `Graft applied upside down`,
        `Excessive graft thickness`,
        `Haematoma under the graft`,
      ],
      correctAnswer: 4,
      explanation: `A dark, jelly-like collection separating graft from bed is a haematoma, the commonest cause of graft failure; it blocks imbibition and inosculation. Prevention is meticulous haemostasis and meshing or fenestration, and early evacuation can save some graft. Shear produces patchy loss without a collection. Pseudomonas causes green, malodorous exudate. An upside-down graft fails uniformly. An overly thick graft fails from poor revascularisation, not a collection.`,
    },
    {
      id: 'q4',
      question: `A clean, healthy granulating burn wound on the thigh is ready for grafting, but a routine swab grows a heavy growth of Streptococcus pyogenes (group A beta-haemolytic streptococcus). What is the most appropriate next step?`,
      options: [
        `Graft immediately because the wound looks clean`,
        `Postpone grafting and treat the streptococcal infection first`,
        `Apply a full-thickness graft instead because it resists infection`,
        `Graft and cover with an occlusive dressing for 14 days`,
        `Abandon grafting and allow secondary healing`,
      ],
      correctAnswer: 1,
      explanation: `Beta-haemolytic streptococci produce fibrinolysin and proteases that dissolve the fibrin bond between graft and bed, causing complete graft loss even when the wound looks clean, so grafting is postponed until the organism is treated (commonly with penicillin and topical measures). Grafting immediately risks total loss. A full-thickness graft is more vulnerable, not less. Prolonged occlusion encourages infection. Abandoning grafting is unnecessary once the streptococcus is cleared.`,
    },
    {
      id: 'q5',
      question: `A surgeon designs a Z-plasty to release a linear burn scar band across the anterior axilla. Each limb is 3 cm and the angles between the lateral limbs and the central limb are 60 degrees. What is the expected theoretical gain in length along the line of the contracture?`,
      options: [
        `25%`,
        `50%`,
        `100%`,
        `75%`,
        `125%`,
      ],
      correctAnswer: 3,
      explanation: `The theoretical gain in length of a Z-plasty depends on the angle: 30 degrees gives 25%, 45 degrees 50%, 60 degrees 75%, 75 degrees 100% and 90 degrees 125%. A 60 degree Z-plasty is the usual compromise because larger angles are difficult to transpose and create lateral tension. In real tissue the gain is somewhat less than the theoretical figure. Multiple smaller Z-plasties in series gain the same length with less tension.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old man has a 5 x 4 cm defect over the proximal third of the tibia with exposed bone after debridement of a Gustilo IIIB fracture. Microsurgery is not available. Which reconstruction is the classical first choice?`,
      options: [
        `Medial gastrocnemius muscle flap covered with a split skin graft`,
        `Soleus muscle flap`,
        `Reverse sural artery flap`,
        `Medial plantar artery flap`,
        `Split skin graft directly on the bone`,
      ],
      correctAnswer: 0,
      explanation: `The proximal third of the tibia and the knee are classically covered with the medial gastrocnemius muscle flap, based on the medial sural artery (Mathes–Nahai type I), which is larger and longer than the lateral head and avoids the common peroneal nerve; it is then grafted. The soleus is the workhorse for the middle third. The reverse sural flap reaches the distal leg and ankle. The medial plantar flap is for the heel. A graft will not take on bare bone.`,
    },
    {
      id: 'q7',
      question: `A 26-year-old woman has an open fracture of the distal third of the tibia with a 4 cm area of exposed bone just above the ankle. No microsurgical service is available, and the posterior calf skin and lateral leg are uninjured. Which pedicled option is most appropriate?`,
      options: [
        `Medial gastrocnemius muscle flap`,
        `Hemisoleus flap based proximally`,
        `Distally based reverse sural artery fasciocutaneous flap`,
        `Groin flap`,
        `Split skin graft after drilling the cortex`,
      ],
      correctAnswer: 2,
      explanation: `The distal third classically needs a free flap; where this is unavailable, the distally based reverse sural flap, supplied by peroneal perforators about 5 cm above the lateral malleolus, reliably reaches the distal leg and ankle. The gastrocnemius does not reach this far. A proximally based soleus covers the middle third. The groin flap is used for hand and forearm defects. Cortical drilling and grafting may help tiny areas, but not a fracture site that needs robust vascularised cover.`,
    },
    {
      id: 'q8',
      question: `Six hours after a free anterolateral thigh flap to the foot, the nurse reports that the flap is purple and swollen, with capillary refill under 1 second and dark blood on pinprick. What is the most appropriate management?`,
      options: [
        `Apply warm packs and reassess in 12 hours`,
        `Start an infusion of noradrenaline to improve perfusion pressure`,
        `Elevate the limb and review at the morning ward round`,
        `Apply a compression bandage to reduce swelling`,
        `Urgent return to theatre to explore the pedicle and venous anastomosis`,
      ],
      correctAnswer: 4,
      explanation: `A purple, tense flap with brisk capillary refill and dark pinprick bleeding indicates venous compromise, the commonest vascular complication of free flaps. Salvage depends on early exploration: release haematoma, correct kinking or twisting, and revise a thrombosed anastomosis. Waiting for hours or until the next ward round allows thrombosis to propagate and microcirculatory failure to occur. A vasopressor does nothing to relieve a mechanical or thrombotic venous obstruction. Compression would further obstruct venous outflow.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man had a pectoralis major myocutaneous flap for an oral cancer defect. Which artery must be preserved during flap elevation for the flap to survive?`,
      options: [
        `Lateral thoracic artery`,
        `Pectoral branch of the thoracoacromial artery`,
        `Internal thoracic artery`,
        `Thoracodorsal artery`,
        `Superior thyroid artery`,
      ],
      correctAnswer: 1,
      explanation: `The pectoralis major myocutaneous flap is based on the pectoral branch of the thoracoacromial artery, which runs on the deep surface of the muscle; it is a type V muscle with segmental supply from internal thoracic perforators. The internal thoracic perforators supply the deltopectoral flap, which may need preserving for a later operation. The thoracodorsal artery supplies latissimus dorsi. The lateral thoracic artery is a minor supply. The superior thyroid artery is a recipient vessel, not this pedicle.`,
    },
    {
      id: 'q10',
      question: `A plastic surgeon plans to raise the rectus abdominis muscle on its inferior pedicle alone to fill a perineal defect after abdominoperineal resection. Why can the whole muscle survive on this single pedicle?`,
      options: [
        `It is a Mathes–Nahai type I muscle with a single pedicle`,
        `It is a Mathes–Nahai type IV muscle with segmental supply`,
        `It receives its entire supply from intercostal perforators`,
        `It is a Mathes–Nahai type III muscle with two dominant pedicles`,
        `It survives on the subdermal plexus of the overlying skin`,
      ],
      correctAnswer: 3,
      explanation: `Rectus abdominis is Mathes–Nahai type III, with two dominant pedicles (superior and deep inferior epigastric arteries), either of which can support the whole muscle; this allows it to be based superiorly for sternal wounds or inferiorly for groin and perineal defects. Type I muscles have one pedicle (gastrocnemius, TFL). Type IV muscles with segmental supply (sartorius) are poor flaps. The intercostal segmental vessels are minor. A muscle flap does not depend on the skin plexus.`,
    },
    {
      id: 'q11',
      question: `A 55-year-old woman needs a radial forearm free flap for a floor-of-mouth defect. Which preoperative test is essential before the radial artery is harvested?`,
      options: [
        `Phalen test`,
        `Ankle-brachial pressure index`,
        `Allen test to confirm ulnar supply to the hand`,
        `Tinel sign over the radial nerve`,
        `Finkelstein test`,
      ],
      correctAnswer: 2,
      explanation: `Harvesting the radial forearm flap sacrifices the radial artery, so the hand must be adequately supplied by the ulnar artery through the palmar arches. The Allen test (with Doppler if equivocal) confirms this; an incomplete arch is a contraindication to harvest on that side. The Phalen and Tinel tests assess nerve compression. The ankle-brachial index assesses lower limb arterial disease. The Finkelstein test is for de Quervain's tenosynovitis.`,
    },
    {
      id: 'q12',
      question: `A 70-year-old farmer has a 1.2 cm basal cell carcinoma on the lower nasal sidewall, close to the alar groove. After excision with clear margins, which local flap was specifically designed for defects of this size on the lower nose?`,
      options: [
        `Bilobed transposition flap`,
        `Karapandzic flap`,
        `Groin flap`,
        `Deltopectoral flap`,
        `Abbe flap`,
      ],
      correctAnswer: 0,
      explanation: `The bilobed flap, as refined by Zitelli, is a double transposition flap suited to defects of up to about 1.5 cm on the lower nose; its two lobes rotate through a total arc of about 90–100 degrees, borrowing lax skin from the upper nose. The Karapandzic and Abbe flaps reconstruct the lip. The groin flap is a distant flap for the hand. The deltopectoral flap is used for neck and lower face cover, not small nasal defects.`,
    },
    {
      id: 'q13',
      question: `A 30-year-old man with T6 paraplegia has a stage 4 sacral pressure injury with exposed sacrum. He is malnourished, has frequent faecal soiling, and lies on his back most of the day. What is the most important step before flap reconstruction?`,
      options: [
        `Immediate gluteal rotation flap to close the wound quickly`,
        `Split skin graft over the sacrum to provide cover`,
        `Long-term oral antibiotics until the wound closes`,
        `Correct nutrition, pressure relief, bowel management and treat any osteomyelitis`,
        `Negative pressure wound therapy as definitive treatment for life`,
      ],
      correctAnswer: 3,
      explanation: `Flap surgery for pressure injuries fails and the ulcer recurs unless the causes are corrected first: nutrition, pressure relief and turning, control of soiling with bowel management (sometimes a diverting stoma), spasticity control and treatment of osteomyelitis. Only then is excision with a large rotation or advancement flap appropriate. A graft over exposed sacrum will not take and cannot withstand pressure. Antibiotics alone do not heal pressure ulcers, and NPWT is not a lifelong definitive therapy.`,
    },
    {
      id: 'q14',
      question: `A 22-year-old woman has a 3 cm earlobe keloid that recurred after simple excision elsewhere. Which management plan is most appropriate?`,
      options: [
        `Repeat simple excision with primary closure only`,
        `Laser resurfacing alone`,
        `Excision and full-thickness graft from the abdomen`,
        `Reassurance, because keloids regress spontaneously within a year`,
        `Excision combined with adjuvant intralesional steroid and pressure earring therapy`,
      ],
      correctAnswer: 4,
      explanation: `Keloids recur after excision alone at high rates, often larger than before. Excision should be combined with adjuvant therapy such as intralesional triamcinolone, pressure earrings, silicone and in some units postoperative radiotherapy. Repeating simple excision repeats the earlier failure. Laser alone is not effective for a bulky keloid. Grafting creates a new wound at the donor site that may itself form a keloid. Unlike hypertrophic scars, keloids rarely regress spontaneously.`,
    },
    {
      id: 'q15',
      question: `A 25-year-old carpenter has a clean laceration on the volar aspect of the proximal phalanx of his index finger, just proximal to the proximal interphalangeal joint crease, with loss of active flexion at both interphalangeal joints. Which statement about this injury is correct?`,
      options: [
        `It is a zone IV injury within the carpal tunnel`,
        `It is a zone II injury where both flexor tendons lie in a tight fibro-osseous sheath, and early protected motion after repair improves results`,
        `It should be treated with a skin graft and delayed tendon repair after 6 months`,
        `Only the FDP tendon can be injured in this zone`,
        `The hand should be splinted with the MCP joints fully extended after repair`,
      ],
      correctAnswer: 1,
      explanation: `The region from the A1 pulley to the FDS insertion is zone II, Bunnell's "no man's land", where FDS and FDP lie together in a tight sheath; loss of both PIP and DIP flexion implies both are cut. Results are much improved with atraumatic multi-strand repair and early protected motion. Zone IV is the carpal tunnel. Primary repair is preferred to delayed grafting in a clean wound. Splinting with MCP extension causes collateral ligament contracture.`,
    },
    {
      id: 'q16',
      question: `A 19-year-old student has a 2 x 2 cm defect on the volar pad of the middle finger after a machine injury, with the flexor sheath breached and the flexor tendon exposed. The adjacent index finger is uninjured. Which reconstruction is most appropriate?`,
      options: [
        `Cross-finger flap from the dorsum of the index finger`,
        `Split skin graft directly on the defect`,
        `Healing by secondary intention`,
        `Abdominal tube pedicle flap`,
        `Free latissimus dorsi flap`,
      ],
      correctAnswer: 0,
      explanation: `A cross-finger flap raises the dorsal skin of the adjacent finger, turns it over onto the volar defect of the injured finger, and is divided at about 2–3 weeks; it provides vascularised cover over the exposed tendon. A split graft on exposed tendon without paratenon tends to fail and adheres. Secondary intention is slow and results in contracture over a defect this size. Abdominal and free latissimus flaps are excessive and too bulky for a small finger defect.`,
    },
    {
      id: 'q17',
      question: `A 16-year-old boy has a thick post-burn contracture band across the front of the neck that prevents full extension. The surrounding skin of the supraclavicular region is uninjured. Which option gives the most durable result with good colour match after release?`,
      options: [
        `Thin meshed split skin graft from the thigh`,
        `Healing by secondary intention after release`,
        `Composite graft from the ear`,
        `Pressure garments alone`,
        `Release and resurfacing with a supraclavicular artery island flap`,
      ],
      correctAnswer: 4,
      explanation: `After release of a significant neck contracture, a supraclavicular artery island flap (from the transverse cervical artery) provides thin, pliable tissue of similar colour that resists recontraction better than grafts. Thin meshed split grafts contract and recur, particularly in adolescents. Healing by secondary intention recreates the contracture. Composite grafts are limited to tiny nasal defects. Pressure garments help prevent contracture but cannot release an established, mature band.`,
    },
    {
      id: 'q18',
      question: `A 38-year-old man presents 4 hours after a motorcycle crash with an open tibial fracture, a 12 cm wound with extensive periosteal stripping and exposed bone, and a cold pale foot with absent pulses. Arteriography confirms a popliteal trifurcation injury that needs repair. How should this injury be classified by the Gustilo–Anderson system?`,
      options: [
        `Type II`,
        `Type IIIA`,
        `Type IIIC`,
        `Type IIIB`,
        `Type I`,
      ],
      correctAnswer: 2,
      explanation: `Gustilo IIIC is any open fracture with an arterial injury that requires repair, regardless of the size of the soft-tissue injury; the vascular injury takes precedence over the periosteal stripping that would otherwise make this IIIB. Type IIIA has adequate soft-tissue cover despite extensive damage. Type IIIB has periosteal stripping and bone exposure needing a flap, without arterial injury requiring repair. Types I and II are lower-energy injuries with wounds under 1 cm and over 1 cm (often quoted as 1–10 cm) respectively.`,
    },
    {
      id: 'q19',
      question: `A finger replant shows progressive venous congestion on the second postoperative day, and re-exploration finds no suitable vein for revision. The surgeon applies medicinal leeches. Which additional measure is required?`,
      options: [
        `Systemic heparin infusion at therapeutic dose`,
        `Ice packs over the replant to reduce oedema`,
        `Elevation of the hand above the head with a tight bandage`,
        `Antibiotic prophylaxis active against Aeromonas hydrophila`,
        `Topical silver sulfadiazine over the bite sites`,
      ],
      correctAnswer: 3,
      explanation: `Medicinal leeches (Hirudo medicinalis) carry Aeromonas hydrophila in their gut, which can cause serious infection and loss of the replant, so prophylactic antibiotics such as ciprofloxacin or co-trimoxazole are given. Hirudin from leech saliva provides local anticoagulation, so systemic heparin is not routinely required and increases bleeding. Cold causes vasospasm. Tight bandages obstruct venous outflow further. Silver sulfadiazine does not address the gut organism.`,
    },
    {
      id: 'q20',
      question: `A plastic surgeon raises an island flap of skin and fat from the thigh supported by a single vessel that has been dissected through the vastus lateralis muscle, leaving the muscle in place. How is this flap best classified?`,
      options: [
        `Random pattern flap`,
        `Perforator flap`,
        `Musculocutaneous flap`,
        `Composite graft`,
        `Mathes–Nahai type IV flap`,
      ],
      correctAnswer: 1,
      explanation: `A perforator flap consists of skin and fat supplied by a perforator that is dissected free through or around muscle, which is left behind; the anterolateral thigh flap is the classic example. A musculocutaneous flap includes the muscle. A random flap has no defined vessel and relies on the subdermal plexus. A composite graft has no blood supply. Mathes–Nahai types describe muscles, and type IV refers to segmentally supplied muscles such as sartorius.`,
    },
    {
      id: 'q21',
      question: `A 50-year-old man has a non-healing ulcer that appeared 2 years ago in a burn scar he sustained as a child on the posterior knee. The ulcer has raised, rolled edges and bleeds easily. What is the most appropriate next step?`,
      options: [
        `Split skin graft after a course of antibiotics`,
        `Negative pressure wound therapy for 6 weeks`,
        `Z-plasty release of the scar`,
        `Daily silver dressings and review in 3 months`,
        `Biopsy of the ulcer edge and base to exclude malignancy`,
      ],
      correctAnswer: 4,
      explanation: `A chronic non-healing ulcer in an old burn scar with rolled edges and contact bleeding suggests Marjolin's ulcer, usually a squamous cell carcinoma; diagnosis by biopsy of the edge and base must come before any reconstruction, and confirmed tumour needs wide excision and nodal assessment. Grafting, NPWT or Z-plasty would treat a cancer as a benign wound, and NPWT is contraindicated in malignant wounds. Prolonged dressings delay diagnosis while the tumour grows and spreads.`,
    },
    {
      id: 'q22',
      question: `A random pattern transposition flap on the cheek shows a dusky, cool distal 1 cm with no bleeding on pinprick on the third postoperative day; the proximal flap is healthy. Which principle best explains this?`,
      options: [
        `Perfusion pressure at the tip fell below the critical closing pressure of the subdermal plexus`,
        `The flap base was too wide relative to its length`,
        `The flap was based on a named axial vessel`,
        `Graft-type plasmatic imbibition failed`,
        `Choke vessels between three angiosomes opened excessively`,
      ],
      correctAnswer: 0,
      explanation: `Random flaps survive on perfusion through the subdermal plexus entering the base; perfusion pressure falls along the flap, and tissue beyond the point where it drops below the critical closing pressure of the arterioles dies. This is why simply widening the base does not let a random flap be longer. An axial flap would carry a named vessel and survive further. Imbibition applies to grafts. Opening of choke vessels improves survival rather than causing necrosis.`,
    },
    {
      id: 'q23',
      question: `A 33-year-old woman has a heel pad defect of 4 x 3 cm after wide excision of a melanoma with histologically clear margins, leaving a healthy bed of calcaneal periosteum and fat. Which reconstruction gives the most durable, sensate weight-bearing surface?`,
      options: [
        `Meshed split-thickness skin graft`,
        `Full-thickness graft from the groin`,
        `Medial plantar artery flap`,
        `Healing by secondary intention`,
        `Dermal substitute with thin split graft`,
      ],
      correctAnswer: 2,
      explanation: `The heel needs glabrous, sensate, durable tissue to withstand weight-bearing and shear. The medial plantar artery flap provides like-for-like plantar skin with sensation from the medial plantar nerve branches. Split and full-thickness grafts take on this bed but are insensate and tend to ulcerate under repeated load. Secondary intention is slow and gives unstable scar. Dermal substitutes with thin grafts are not durable enough. This is a classic illustration of the reconstructive elevator.`,
    },
    {
      id: 'q24',
      question: `A surgical resident is preparing a 4 x 4 cm defect on the dorsum of the hand with exposed extensor tendons stripped of paratenon. Which statement about the reconstructive elevator applies best here?`,
      options: [
        `Always start with a split graft and move to a flap only after it fails`,
        `Secondary intention is preferred because hand wounds heal quickly`,
        `A free flap is mandatory for all hand defects`,
        `The surgeon may move directly to a flap because a graft is unlikely to provide gliding cover for tendon`,
        `Tissue expansion is the first choice for acute hand defects`,
      ],
      correctAnswer: 3,
      explanation: `The reconstructive elevator allows the surgeon to go straight to the option that best meets the functional need. Tendon without paratenon will not support a graft and needs vascularised, pliable cover such as a posterior interosseous, radial forearm or groin flap. Trying a graft first wastes time and risks tendon desiccation. Secondary intention leaves adherent scar and tendon necrosis. A free flap is one option, not mandatory. Tissue expansion is slow and unsuitable for acute wounds.`,
    },
    {
      id: 'q25',
      question: `A 29-year-old man had an open tibial fracture debrided on the night of injury. The registrar proposes continuing negative pressure wound therapy for 4 weeks over the exposed bone because no flap surgeon is available this week. Which response best reflects current standards?`,
      options: [
        `NPWT is an acceptable definitive treatment for exposed fracture sites`,
        `NPWT may bridge briefly, but definitive soft-tissue cover should be achieved within 72 hours, so early referral is needed`,
        `The wound should be closed directly under tension to avoid any delay`,
        `Flap cover should be delayed until the fracture has united`,
        `A split skin graft should be applied directly onto the bone as soon as possible`,
      ],
      correctAnswer: 1,
      explanation: `Orthoplastic standards (BOA and BAPRAS) recommend definitive soft-tissue cover within 72 hours of injury (older guidance allowed up to 7 days), because delay increases deep infection and non-union, as Godina showed with early free flaps. NPWT is only a short temporary bridge and must not delay cover; early referral is essential. Closure under tension causes necrosis and compartment problems. Waiting for union leaves bone exposed for months. Grafts will not take on bone stripped of periosteum.`,
    },
  ],
};

export default article;
