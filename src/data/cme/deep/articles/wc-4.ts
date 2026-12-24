import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Clinical Phases of an Ulcer: Extension, Transition, Repair and Indolence',
  overview: `An ulcer is a break in the continuity of a covering epithelium (skin or mucous membrane) with progressive destruction of the surface tissue. It is never a fixed lesion. At any given dressing an ulcer is either spreading, cleaning itself up, healing, or stuck, and the floor, edge, discharge, base and surrounding skin tell the examining surgeon which of these is happening. The classical clinical teaching, handed down through the British and Indian clinical surgery texts and through the tropical surgery tradition of West Africa, recognises four clinical phases: the **phase of extension** (the spreading ulcer), the **phase of transition** (the ulcer that has stopped spreading and is cleaning), the **phase of repair** (the healing ulcer) and the **indolent phase** (the callous, chronic, non-healing ulcer).

These four phases are far more than examination vocabulary. Each one is the bedside expression of a particular state of the wound healing biology: uncontrolled inflammation with a high bacterial burden, the resolution of inflammation and the start of proliferation, active proliferation with contraction and epithelialisation, and a stalled wound held in chronic inflammation by an untreated cause, biofilm, fibrosis or malignant change. Recognising the phase therefore tells the surgeon whether the present treatment is working, whether to give or stop systemic antibiotics, whether to debride, which dressing to choose, when the bed is ready for a skin graft, and when to stop dressing and take a biopsy.

In Nigerian practice the question matters every day. Wards at the University of Nigeria Teaching Hospital (UNTH) carry traumatic ulcers treated for weeks with traditional applications before presentation, diabetic foot ulcers, sickle cell leg ulcers, pressure injuries in spinal cord injury patients, Buruli ulcers, tropical ulcers and Marjolin's ulcers arising in old burn scars. The same ulcer can pass through all four phases during one admission, and it can slip backwards. Different parts of one large ulcer can be in different phases at the same moment.

This lecture covers the definitions, the epidemiology of chronic ulcers, the anatomy of an ulcer and the physiology of skin repair, the biology that underlies each clinical phase, each of the four phases in detail (features, causes, biological correlate and management), the dynamics of moving between phases, the systematic clinical examination, the classification systems that a resident must know alongside the phases, the investigations and how to interpret them, phase-directed management algorithms and operative principles, complications and prognosis, special patient groups, and the realities of practice where culture, histology and Doppler may be scarce. The guiding principle throughout is that the phase describes the state of the wound, while the cause decides its fate: no ulcer leaves the indolent phase until its cause has been found and dealt with.`,
  learningObjectives: [
    'Define an ulcer, a chronic wound and the four classical clinical phases, and describe the parts of an ulcer (margin, edge, floor, base, discharge, surrounding skin)',
    'Describe the characteristic floor, edge, discharge, base, surrounding skin, size trend and symptoms of the extension, transition, repair and indolent phases, and tabulate them for comparison',
    'Relate each clinical phase to the biological phases of wound healing and to the TIME framework of wound bed preparation',
    'Explain why ulcers become indolent and plan the steps that convert an indolent ulcer back into a healing wound, including biopsy for malignant change',
    'Examine an ulcer systematically, recognise the types of edge and floor and their causes, and measure the healing trajectory objectively',
    'Select and interpret investigations (culture, biopsy, imaging, ankle brachial pressure index, blood tests) appropriate to the phase and the suspected cause',
    'Construct a phase-directed management plan covering debridement, antibiotics, dressings, negative pressure wound therapy, skin grafting and flap cover',
    'Adapt the assessment and management of ulcers to children, the elderly, pregnant women and resource-limited settings',
  ],
  sections: [
    {
      title: 'Definitions and the concept of clinical phases',
      content: `Precise language is the foundation of the topic. Examiners expect a resident to define the terms before describing the phases.`,
      subsections: [
        {
          title: 'Core definitions',
          content: `- **Ulcer:** a break in the continuity of the covering epithelium, skin or mucous membrane, with progressive destruction of the surface tissue. It differs from an erosion, which is loss of epithelium only, without breach of the basement membrane, and which heals without a scar.
- **Wound:** any disruption of the normal anatomical structure and function of tissue. All ulcers are wounds; not all wounds are ulcers.
- **Acute wound:** a wound that proceeds through an orderly and timely sequence of repair to restore anatomical and functional integrity.
- **Chronic (hard to heal) wound:** a wound that has failed to proceed through that orderly sequence, or has not achieved closure in the expected time. Many authorities use failure to heal by 4–6 weeks, or failure to reduce in area by about half over 4 weeks of appropriate care, as a working definition.
- **Sinus:** a blind track lined by granulation tissue leading from an epithelial surface into the tissues.
- **Fistula:** an abnormal communication between two epithelial surfaces.
- **Slough:** soft, moist, yellow or grey devitalised tissue made of fibrin, dead cells, leucocytes and bacteria.
- **Eschar:** dry, black or brown, leathery necrotic tissue.
- **Granulation tissue:** new connective tissue made of capillary loops, fibroblasts, macrophages and a provisional matrix; it gives the floor its red, granular appearance.`,
        },
        {
          title: 'What a clinical phase means',
          content: `A clinical phase is a description of the **current behaviour** of an ulcer, judged from what can be seen and felt. It is not a diagnosis and it does not name the cause. A venous ulcer, a diabetic foot ulcer and a traumatic ulcer can each be in the extension, transition, repair or indolent phase.

The four phases are:

1. The phase of extension: the ulcer is enlarging; destruction exceeds repair.
2. The phase of transition: the ulcer has stopped enlarging; slough is separating and granulation is appearing; destruction and repair are roughly in balance.
3. The phase of repair: the ulcer is healing by granulation, contraction and epithelialisation; repair exceeds destruction.
4. The indolent phase: the ulcer is static over weeks or months, neither spreading nor healing.

Two qualifications must always be added in an examination answer. First, the phases are **not one-way**: infection, trauma, pressure or a failure of compression can push a healing ulcer back into extension. Second, the phases can **coexist**: the proximal half of a large ulcer may be granulating while the distal half is still sloughy, so the description should be zonal for large ulcers.`,
        },
        {
          title: 'Why the phase matters clinically',
          content: `- It tells you whether the current treatment is working, objectively and at each dressing.
- It decides whether systemic antibiotics are needed (extension with spreading infection) or should be stopped (transition and repair).
- It decides the kind of debridement and the dressing (an exudate and slough problem in extension and transition, a moisture and protection problem in repair, an edge and base problem in the indolent phase).
- It tells you when a bed is ready for a skin graft (repair, with healthy bleeding granulation and no beta-haemolytic streptococci).
- It flags the ulcer that must be biopsied (indolent, long-standing, in a scar, or with a raised everted edge).
- It gives a common language for the team: nurses, residents and consultants can record the phase and the size at each dressing and see the trajectory.`,
        },
      ],
    },
    {
      title: 'Epidemiology and burden of chronic ulcers',
      content: `Chronic ulcers are common, costly and under-recorded everywhere. In high-income countries the dominant groups are venous leg ulcers, diabetic foot ulcers, pressure injuries and arterial ulcers, and they mainly affect older people. Large health-economic studies from the United Kingdom and the United States have shown that chronic wounds consume a substantial share of nursing time and health budgets, and that most of that cost is driven by wounds that do not heal, that is, by ulcers stuck in the indolent phase. Ageing populations, obesity and the rising prevalence of diabetes mean the burden is increasing.`,
      subsections: [
        {
          title: 'The pattern in Nigeria and West Africa',
          content: `Reliable population-level prevalence figures for chronic ulcers in Nigeria are not available, and a resident should not quote invented numbers. What is well documented in hospital-based series from Nigerian and other West African centres is the **spectrum**, which is much wider than in temperate countries and much younger:

- **Traumatic ulcers** after road traffic injuries, farm injuries and burns, often presenting late after treatment with herbal pastes, hot fomentation or caustic applications, so that many arrive in the extension phase.
- **Diabetic foot ulcers**, which are a leading cause of diabetes-related admissions and major amputations in Nigerian teaching hospitals, frequently presenting with established infection and gangrene.
- **Sickle cell leg ulcers**. Nigeria has the largest number of people living with sickle cell disease of any country, and malleolar ulcers in these patients are notoriously slow and prone to recur, spending long periods in the indolent phase.
- **Pressure injuries** in patients with spinal cord injury, stroke and prolonged immobility, especially where turning schedules and pressure-redistributing mattresses are limited.
- **Specific tropical ulcers**: Buruli ulcer (Mycobacterium ulcerans, endemic in parts of southern Nigeria and much of West Africa), tropical phagedenic ulcer, leprosy plantar ulcers, cutaneous tuberculosis and the deep mycoses.
- **Malignant ulcers**: Marjolin's ulcer (squamous cell carcinoma in old burn scars and chronic ulcers) is a well-recognised and comparatively frequent presentation in West African series, as is acral lentiginous melanoma of the sole, which may be mistaken for a benign indolent ulcer.
- **HIV-associated ulcers** and Kaposi sarcoma.

The practical lesson is that the indolent phase in a West African patient has a long differential diagnosis, and that late presentation means the extension phase with life-threatening infection is commonly the first phase seen.`,
        },
        {
          title: 'Risk factors that prolong each phase',
          content: `| Factor | Phase it mainly prolongs | Mechanism |
|---|---|---|
| Delay in presentation, traditional applications | Extension | Necrosis, infection and chemical injury |
| Poorly controlled diabetes | Extension and indolent | Impaired neutrophil function, neuropathy, ischaemia |
| Sickle cell disease | Indolent | Vaso-occlusion, haemolysis, venous stasis, low nitric oxide |
| Peripheral arterial disease | Extension and indolent | Hypoxia, poor delivery of cells and antibiotics |
| Venous hypertension untreated | Indolent | Fibrin cuffs, leucocyte trapping, lipodermatosclerosis |
| Malnutrition and hypoalbuminaemia | Transition and repair | Inadequate protein for collagen and immunity |
| Anaemia | Repair | Reduced oxygen delivery |
| Corticosteroids, cytotoxics | Repair | Suppressed inflammation and collagen synthesis |
| Smoking | Repair | Vasoconstriction and carbon monoxide |
| HIV with low CD4 count | Extension | Impaired immunity |
| Repeated trauma, pressure, poor offloading | Indolent and relapse | Repeated tissue injury |`,
        },
      ],
    },
    {
      title: 'Anatomy of an ulcer and the physiology of skin',
      content: `Every ulcer is described by the same six parts. Learning them precisely makes the description of each phase straightforward, because the phases differ part by part.`,
      subsections: [
        {
          title: 'The parts of an ulcer',
          content: `- **Margin:** the line where normal skin ends and the ulcer begins. It can be regular or irregular, and its shape (circular, oval, serpiginous) is noted.
- **Edge:** the zone between the margin and the floor. Its form (sloping, punched out, undermined, rolled, everted, callous) is the single most useful diagnostic sign.
- **Floor:** the exposed surface that you see: slough, granulation, necrotic tissue, exposed tendon or bone.
- **Base:** the tissue on which the ulcer rests, assessed by palpation, not inspection: soft, indurated, mobile or fixed to deep structures such as periosteum.
- **Discharge:** amount, character (serous, purulent, sanguineous, seropurulent) and smell.
- **Surrounding skin:** colour, temperature, oedema, induration, pigmentation, scarring, maceration, sensation and the state of hair and nails.`,
        },
        {
          title: 'Skin layers and why depth matters',
          content: `The skin consists of the epidermis, a stratified squamous keratinised epithelium with no blood vessels, resting on a basement membrane over the dermis. The dermis has a thin superficial papillary layer and a thick reticular layer of dense collagen, and contains the adnexal structures: hair follicles, sebaceous glands and sweat glands. The subcutaneous fat lies beneath, then deep fascia, muscle and bone.

Adnexal structures are lined by epithelium that can regenerate the epidermis. This is why a partial-thickness wound heals by epithelialisation from both the edge and the adnexal remnants within the floor, quickly and with little scarring, while a full-thickness ulcer has no adnexal reservoir and must heal from the edge only. Epithelium migrates only a limited distance across granulation tissue, so a large full-thickness ulcer that relies on edge migration alone may stall, which is a common route into the indolent phase.

The dermal blood supply comes from the subdermal plexus, fed by perforators from the underlying fascia and muscle. Granulation tissue depends on this plexus. Anything that damages it (ischaemia, scarring, radiation, repeated pressure) leaves a pale, poorly vascularised floor.`,
        },
        {
          title: 'Mechanisms of closure of an ulcer',
          content: `An open ulcer closes by three overlapping processes:

1. Granulation: the defect fills with new vascular connective tissue.
2. Contraction: myofibroblasts in the granulation tissue pull the edges centripetally, reducing the area. Contraction can reduce a lax-skinned defect substantially and is maximal where the surrounding skin is mobile, such as the trunk and neck, and limited over the tibia and the scalp.
3. Epithelialisation: keratinocytes at the edge flatten, lose their attachments, migrate over the moist granulation surface, proliferate and stop when they meet (contact inhibition).

Contraction is useful in reducing area but is harmful across joints and on the face, where it produces contractures and ectropion. Uncontrolled contraction and excessive scar are the late price of leaving a large ulcer to heal secondarily rather than grafting it in the repair phase.`,
        },
      ],
    },
    {
      title: 'The biology of healing behind the phases',
      content: `Normal healing proceeds through four overlapping biological phases. The clinical phases of an ulcer map onto them, and the mapping is the explanation for every clinical sign.`,
      subsections: [
        {
          title: 'The four biological phases',
          content: `| Biological phase | Timing in an acute wound | Key cells and events |
|---|---|---|
| Haemostasis | Minutes–hours | Platelets, fibrin clot, release of PDGF and TGF-beta |
| Inflammation | Day 1 to about day 4–6 | Neutrophils clear bacteria; macrophages clear debris and switch to a reparative role |
| Proliferation | About day 4 to week 3 | Fibroblasts, angiogenesis, granulation tissue, myofibroblast contraction, epithelialisation |
| Remodelling | Week 3 to 1–2 years | Type III collagen replaced by type I, cross-linking, scar maturation |

The macrophage is the pivotal cell. It orchestrates the transition from inflammation to proliferation by switching from a pro-inflammatory phenotype, which kills bacteria and breaks down debris, to a reparative phenotype that secretes growth factors for fibroblasts and new vessels. A wound that cannot make this switch is stuck in inflammation.

Scar strength recovers slowly: a mature scar reaches only about 70–80% of the tensile strength of unwounded skin.`,
        },
        {
          title: 'The biology of a chronic wound',
          content: `Chronic wounds share a recognisable biological profile, described in the wound bed preparation literature:

- **Persistent inflammation:** excess neutrophils and pro-inflammatory cytokines (TNF-alpha, IL-1).
- **Excess proteases:** high levels of matrix metalloproteinases and neutrophil elastase degrade the new matrix and the growth factors and their receptors.
- **Senescent cells:** fibroblasts and keratinocytes in the chronic wound edge proliferate poorly and respond weakly to growth factors.
- **Biofilm:** communities of bacteria in a self-produced polymeric matrix, tolerant to antibiotics and antiseptics and to host defences, which sustain low-grade inflammation without florid signs.
- **Hypoxia:** from arterial disease, venous hypertension with fibrin cuffs, oedema or pressure.
- **A non-migratory edge:** keratinocytes at the edge of a chronic wound are hyperproliferative but fail to migrate, producing the heaped, callous rim of the indolent ulcer.

These features explain why an indolent ulcer does not heal under dressings alone, and why excision of its edge and base to fresh bleeding tissue converts it back into an acute wound.`,
        },
        {
          title: 'Mapping clinical to biological phases',
          content: `| Clinical phase | Biological state | TIME problem that dominates |
|---|---|---|
| Extension | Uncontrolled inflammation; spreading infection or ongoing ischaemic necrosis | T (non-viable tissue) and I (infection) |
| Transition | Inflammation resolving; proliferation beginning | T (residual slough) and M (exudate) |
| Repair | Active proliferation, contraction, epithelialisation | M (moisture balance) and protection |
| Indolent | Stalled chronic inflammation, senescence, biofilm, fibrosis | E (non-advancing edge), plus untreated cause |

**TIME** (Schultz and colleagues, 2003) stands for Tissue (non-viable or deficient), Infection or Inflammation, Moisture imbalance and Edge of wound (non-advancing or undermined). Later extensions added R for repair and regeneration and S for social and patient factors (TIMERS). TIME is a framework for wound bed preparation; the clinical phases are a framework for describing behaviour. They are complementary, and in an examination answer it is good practice to use both.`,
        },
      ],
    },
    {
      title: 'Phase 1: the phase of extension',
      content: `In the phase of extension the ulcer is actively enlarging. Tissue destruction outpaces repair. The usual drivers are infection, continuing ischaemia, unrelieved pressure, ongoing trauma or chemical injury, an expanding malignancy or an active specific disease such as Buruli ulcer or pyoderma gangrenosum.`,
      subsections: [
        {
          title: 'Characteristic features of extension',
          content: `- **Floor:** covered by yellow slough, debris and frequently black or grey necrotic tissue; no healthy granulation is visible.
- **Discharge:** copious, purulent, often foul-smelling; it may be blood-stained. A green-blue discharge with a sweetish smell suggests Pseudomonas; a putrid smell suggests anaerobes.
- **Edge:** inflamed, red, oedematous, irregular and ragged; it may be undermined where infection tracks beneath the skin.
- **Base:** indurated by inflammatory oedema.
- **Surrounding skin:** red, hot, swollen and tender (cellulitis); the zone of erythema may be advancing between examinations, sometimes with lymphangitic streaks.
- **Size:** increasing between visits; satellite areas of breakdown may appear.
- **Symptoms and signs:** pain and tenderness; tender enlarged regional lymph nodes; fever, tachycardia and malaise when infection is spreading. Crepitus, rapidly spreading dusky skin, pain out of proportion and bullae signal necrotising soft tissue infection, a surgical emergency.`,
        },
        {
          title: 'Causes and the biology of extension',
          content: `The biological state is a prolonged, uncontrolled inflammatory phase. In infective extension, the bacterial burden has crossed from colonisation to local and then spreading infection on the infection continuum. Neutrophils, bacterial toxins and proteases destroy tissue faster than macrophages and fibroblasts can rebuild.

Non-infective drivers of extension must be recognised, because antibiotics will not stop them:

- Critical limb ischaemia: dry or wet gangrene extends as perfusion fails.
- Pressure: an unrelieved sacral or heel pressure injury deepens and widens.
- Pyoderma gangrenosum: a rapidly enlarging, very painful ulcer with a violaceous undermined edge, worsened by debridement (pathergy).
- Buruli ulcer: extension driven by the toxin mycolactone, often painless and with little systemic upset despite wide undermining. WHO now recommends 8 weeks of oral rifampicin with clarithromycin, which replaced the older rifampicin and streptomycin regimen; surgery is reserved for debridement and cover of large lesions after antimicrobial therapy has started.
- Tropical (phagedenic) ulcer: a rapidly spreading, painful, sloughy ulcer of the lower leg in poorly nourished people, with a mixed infection including fusiform bacilli and anaerobes; it responds to debridement, penicillin or metronidazole and nutritional support, but may become indolent and, years later, undergo malignant change.
- Malignancy: a squamous cell carcinoma or melanoma enlarges steadily.
- Vasculitis and calciphylaxis.
- Self-inflicted injury (dermatitis artefacta).`,
        },
        {
          title: 'Management in the extension phase',
          content: `The aims are to stop the spread, save life and limb, and turn the ulcer into the transition phase.

1. Assess for sepsis and for necrotising infection; resuscitate and take blood cultures where the patient is systemically unwell.
2. Take a deep tissue specimen (or a properly taken swab by the Levine technique after cleansing) for culture before antibiotics, and send tissue for histology if the ulcer is atypical.
3. Start empirical systemic antibiotics when infection is spreading (cellulitis, lymphangitis, systemic features), then narrow them according to culture. Choose by local guidance and the likely organisms; a typical adult regimen for non-severe cellulitis is flucloxacillin 500 mg–1 g orally 6-hourly, with intravenous therapy and broader cover (for example amoxicillin-clavulanate or a cephalosporin plus metronidazole) for severe, diabetic or polymicrobial infection. Guidelines differ, and local antibiograms should decide.
4. Perform surgical (sharp) debridement of necrotic tissue and slough, deroofing undermined areas and draining pus; in necrotising infection this is radical and urgent, with a planned second look.
5. Rest and elevate the limb; offload pressure areas; splint where necessary.
6. Treat the cause: control blood glucose, assess perfusion and refer for revascularisation if ischaemic, stop caustic applications, treat sickle crisis or anaemia.
7. Choose absorbent, antimicrobial dressings changed often enough to control exudate (for example alginate or foam with silver or iodine, or honey); avoid occlusive dressings over uncontrolled infection.
8. Mark the edge of cellulitis and measure the ulcer so spread can be judged objectively at each review.

A pitfall is to treat a non-infective extension (pyoderma gangrenosum, vasculitis, ischaemia, malignancy) with repeated courses of antibiotics and debridement. When extension continues despite adequate antibiotics and drainage, reconsider the diagnosis and take a biopsy.`,
        },
      ],
    },
    {
      title: 'Phase 2: the phase of transition',
      content: `The phase of transition is the turning point. The ulcer has stopped spreading and is beginning to clean itself. Destruction and repair are roughly in balance, and the treatment has started to work. It is a short phase in a well-managed acute ulcer and a long one in an ulcer whose cause has only partly been treated.`,
      subsections: [
        {
          title: 'Characteristic features of transition',
          content: `- **Floor:** slough is separating and lifting off at its margins; islands of red granulation tissue appear between residual patches of slough.
- **Discharge:** decreasing in amount and changing from purulent to seropurulent or serous; the smell diminishes.
- **Edge:** inflammation is subsiding; the edge becomes better defined and less oedematous; undermining begins to adhere.
- **Base:** induration is softening.
- **Surrounding skin:** erythema, warmth and swelling are resolving; tenderness is reduced; the marked line of cellulitis is receding.
- **Size:** static; the ulcer is no longer enlarging, though the area may briefly appear larger once necrotic tissue is removed.
- **Symptoms:** pain is easing, fever has settled, and nodes are less tender.`,
        },
        {
          title: 'Biology of transition',
          content: `Transition corresponds to the end of the inflammatory phase and the beginning of the proliferative phase. Bacterial load has been brought below the level that drives tissue destruction, neutrophil influx falls, and macrophages switch towards their reparative phenotype. Autolytic and enzymatic separation of slough proceeds at the interface between dead and living tissue, which is why slough lifts at its margins first. Capillary buds and fibroblasts appear in the cleaned areas and form the first islands of granulation.

On the TIME framework, transition is the stage of continuing T (residual non-viable tissue) and M (moisture and exudate), with infection largely controlled. The task is wound bed preparation: completing the debridement and creating a clean, moist, granulating bed.`,
        },
        {
          title: 'Management in the transition phase',
          content: `- Continue cleansing with saline or clean potable water and remove remaining slough. Sharp debridement is fastest; autolytic debridement with hydrogels or hydrocolloids, and enzymatic or larval debridement where available, are alternatives for patients unfit for repeated procedures.
- Reassess systemic antibiotics: once cellulitis and systemic signs have resolved, systemic antibiotics can usually be stopped. Colonisation and the presence of organisms on a swab are not indications to continue them.
- Match the dressing to the falling exudate: move from highly absorbent dressings to foam or hydrocolloid as exudate falls.
- Avoid cytotoxic antiseptics on new granulation; if an antiseptic is needed for residual surface bioburden, use it for a defined period and review.
- Correct nutrition: check albumin, haemoglobin and micronutrient intake, and give protein and energy supplements where intake is poor.
- Continue to treat the cause: start compression once arterial disease has been excluded in venous ulcers, continue offloading in diabetic and pressure ulcers.
- Consider negative pressure wound therapy for large, deep or exudative ulcers once necrotic tissue has been removed and there is no untreated osteomyelitis or malignancy in the bed.
- Plan definitive closure: decide whether the ulcer will be grafted, flapped or allowed to heal secondarily, and prepare the patient (consent, blood, donor site) so that surgery happens as soon as the bed enters the repair phase.`,
        },
      ],
    },
    {
      title: 'Phase 3: the phase of repair',
      content: `In the phase of repair the ulcer is actively healing by granulation, contraction and epithelialisation. Repair now exceeds destruction. This is the phase in which a skin graft takes best, and the phase that must be protected from complacency, trauma and infection.`,
      subsections: [
        {
          title: 'Characteristic features of repair',
          content: `- **Floor:** healthy granulation tissue: bright (beefy) red, moist, finely granular like velvet, flat or slightly concave, and bleeding readily on light touch.
- **Discharge:** scanty and serous (or serosanguineous).
- **Edge:** sloping and gently inclined, with three visible coloured zones of advancing epithelium.
- **Base:** soft and mobile, without induration.
- **Surrounding skin:** normal colour and temperature, not tender, not oedematous.
- **Size:** decreasing at each measurement; wound contraction is visible as puckering of the surrounding skin.
- **Symptoms:** little or no pain; the patient is systemically well.`,
        },
        {
          title: 'The three zones of a healing edge',
          content: `| Zone | Position | Colour | What it represents |
|---|---|---|---|
| Outer | Next to normal skin | White | Fibrosis and maturing epithelium, the early scar |
| Middle | Between the two | Blue (bluish-purple) | Thin, translucent new epithelium through which vessels show |
| Inner | Next to the floor | Red | Healthy granulation tissue |

Described from outside in, the order is **white, blue, red**. The blue zone is the clinical proof that keratinocytes are migrating across the floor. Its presence around the whole circumference is the most reassuring sign in wound care; its absence on a static ulcer means the edge has stopped advancing.`,
        },
        {
          title: 'Healthy and unhealthy granulation',
          content: `| Feature | Healthy granulation | Unhealthy granulation |
|---|---|---|
| Colour | Bright red, pink | Pale, dusky, dark red or grey |
| Surface | Fine, granular, moist | Smooth and glassy, or friable and exuberant |
| Bleeding on touch | Bleeds readily | Does not bleed (ischaemic) or bleeds profusely and is friable (infected or malignant) |
| Level | Flush with or below skin | Heaped above skin (hypergranulation) |
| Discharge | Scanty serous | Purulent or copious |
| Smell | None | Offensive |
| Edge | Advancing blue zone | Static, rolled or callous |

Hypergranulation (overgranulation) above the level of the skin prevents epithelium migrating over it. Causes include excess moisture, friction, occlusive dressings and low-grade infection. It is treated by correcting moisture, applying light pressure with a foam dressing, a short course of topical corticosteroid, or silver nitrate cautery, and by excluding malignancy if it persists or bleeds.`,
        },
        {
          title: 'Management in the repair phase',
          content: `- Protect: handle the floor gently, use non-adherent contact layers (paraffin gauze, silicone mesh) under secondary absorbent dressings, and change dressings no more often than needed.
- Keep moist: a moist wound epithelialises faster than a dry one; avoid letting the dressing dry out and avoid cytotoxic agents such as strong hypochlorite, hydrogen peroxide or undiluted povidone-iodine on granulation.
- Stop systemic antibiotics if they are still running without a clear indication.
- Maintain the cause-specific treatment: compression for venous ulcers, offloading for neuropathic and pressure ulcers, glycaemic control, nutritional support.
- Close large ulcers surgically: an ulcer larger than a few centimetres, or one over a joint or on the face, should be grafted once the bed is healthy rather than left to heal over months with contracture. Split-thickness skin graft (often meshed on the limbs) is the workhorse. Flaps are needed where bone without periosteum, tendon without paratenon, cartilage without perichondrium, exposed joints, vessels, nerves or implants are in the floor.
- Before grafting, confirm the bed: healthy bleeding granulation, minimal exudate, and no beta-haemolytic streptococci on culture. A quantitative count above about 10 to the power of 5 organisms per gram of tissue predicts graft failure, while beta-haemolytic streptococci (Streptococcus pyogenes) cause graft loss at any count, because their fibrinolysins and streptokinase dissolve the fibrin that anchors the graft.
- Remodelling begins once closed: protect new epithelium from shear, moisturise, use pressure garments for burns and silicone for hypertrophic tendency, and prevent recurrence.`,
        },
      ],
    },
    {
      title: 'Phase 4: the indolent phase',
      content: `The indolent (callous, chronic) ulcer is stuck. It shows no tendency to heal and no tendency to spread, often for months or years. It is the most important phase in practice, because it is where most of the cost, suffering and missed diagnoses lie, and because no dressing alone will move it.`,
      subsections: [
        {
          title: 'Characteristic features of indolence',
          content: `- **Floor:** pale, flat, smooth and glassy granulation, or no granulation at all; pale pink or white fibrous tissue, sometimes a thin adherent layer of slough; the floor does not bleed when touched.
- **Discharge:** scanty, serous or absent.
- **Edge:** thick, raised, hard (callous) and indurated, a heaped rim of fibrous tissue and hyperkeratotic epithelium that cannot migrate across the floor; there is no blue zone.
- **Base:** indurated and often fixed to underlying structures, for example to the periosteum of the subcutaneous surface of the tibia, which may show periostitis on radiographs.
- **Surrounding skin:** fibrotic, thickened, pigmented and often scaly; in venous disease there is lipodermatosclerosis, haemosiderin staining, atrophie blanche and varicose eczema; in sickle cell disease there is scarring and hyperpigmentation around the malleoli.
- **Size:** static over weeks or months; measurements do not change.
- **Symptoms:** usually painless, although venous and sickle cell ulcers can be persistently painful.`,
        },
        {
          title: 'Why an ulcer becomes indolent',
          content: `- **The cause has not been treated:** venous hypertension without compression, ischaemia without revascularisation, pressure without offloading, neuropathy without protective footwear.
- **Repeated trauma or friction**, including tight bandages and scratching.
- **Persistent infection or biofilm**, including underlying osteomyelitis.
- **A poorly vascularised, fibrotic base**: old scar tissue, previous radiotherapy, chronic lymphoedema.
- **Systemic factors**: malnutrition, anaemia, diabetes, sickle cell disease, renal failure, corticosteroids and immunosuppression, smoking.
- **Inappropriate care**: dressings that are allowed to dry out, repeated use of cytotoxic agents, traditional caustic applications.
- **Specific disease not yet diagnosed**: tuberculosis, Buruli ulcer, leprosy, deep mycosis, leishmaniasis, pyoderma gangrenosum.
- **Malignant change**: Marjolin's ulcer.`,
        },
        {
          title: "Marjolin's ulcer and the indolent ulcer",
          content: `Marjolin's ulcer is a malignant ulcer, most often well-differentiated squamous cell carcinoma, arising in a chronic ulcer, an old burn scar, an osteomyelitis sinus or other chronic scar. It is named after Jean-Nicolas Marjolin, who described ulceration arising in scars in 1828; he did not recognise its malignant nature, which was established later in the nineteenth century, and the eponym itself was popularised by Da Costa in the early twentieth century. Classically the latent period is long, commonly decades in burn scars, and the tumour behaves aggressively with a significant risk of regional nodal spread.

Features that should prompt biopsy of any indolent ulcer:

- Long duration, especially in a scar or over an old osteomyelitis sinus
- Change in behaviour: new pain, bleeding, increase in size or discharge
- Raised, everted or rolled edge
- Exuberant, friable, cauliflower granulation or a floor that bleeds very easily
- Foul blood-stained discharge
- Enlarged, hard regional lymph nodes

Biopsy should be incisional, taken from the edge including adjacent normal skin, and from several sites in a large ulcer because malignant change can be focal. Management of confirmed carcinoma is wide local excision with histologically clear margins (margins of about 2–4 cm are commonly advised, though there is no trial evidence for a single figure), or amputation when bone or joint is invaded or excision is not reconstructable, with assessment and treatment of the regional nodes, and reconstruction by graft or flap.`,
        },
        {
          title: 'Restarting healing: converting chronic to acute',
          content: `1. Re-establish the diagnosis: review the history and the ulcer, and investigate the cause (perfusion, venous system, glucose, haemoglobin genotype, specific infections).
2. Biopsy the ulcer when it is long-standing, in a scar, atypical or behaving differently, and before any major reconstruction.
3. Treat the cause: compression, revascularisation, offloading, glycaemic control, nutrition, transfusion or hydroxyurea in sickle cell disease where indicated, treatment of osteomyelitis.
4. Excise the callous edge and the fibrotic base down to bleeding tissue. This removes senescent cells, biofilm and fibrosis and converts the chronic wound into an acute wound that can progress through the normal phases.
5. Prepare and close: apply a split-thickness skin graft (often meshed) on a healthy bed, use negative pressure wound therapy to prepare the bed or to secure the graft, and use a local or free flap where vital structures are exposed or the base is unsuitable for a graft.
6. Prevent recurrence: lifelong compression hosiery after venous ulcers, protective footwear and foot care in diabetes and leprosy, skin care and pressure-area education, and regular follow-up.

On the TIME framework the indolent ulcer is principally an E problem (the edge does not advance), driven by T (non-viable fibrous tissue) and I (biofilm), on a background of an untreated cause.`,
        },
      ],
    },
    {
      title: 'The four phases compared and their dynamics',
      content: `| Feature | Extension | Transition | Repair | Indolent |
|---|---|---|---|---|
| Floor | Slough, necrosis, no granulation | Slough separating, islands of granulation | Red, moist granulation that bleeds on touch | Pale, glassy or fibrous; does not bleed |
| Discharge | Copious, purulent, foul | Decreasing, seropurulent | Scanty, serous | Scanty or none |
| Edge | Inflamed, oedematous, irregular, may be undermined | Settling, becoming defined | Sloping, white, blue and red zones | Thick, raised, hard, callous |
| Base | Indurated (inflammatory) | Softening | Soft, mobile | Indurated, fibrotic, may be fixed |
| Surrounding skin | Red, hot, swollen, tender | Inflammation resolving | Normal | Fibrotic, pigmented, scaly |
| Size trend | Increasing | Static | Decreasing | Static for weeks or months |
| Pain | Marked | Easing | Minimal | Usually painless |
| Lymph nodes | Tender, enlarged | Settling | Normal | Normal, unless malignant change |
| Biology | Uncontrolled inflammation | Inflammation ending | Proliferation | Stalled chronic inflammation |
| Key action | Antibiotics if spreading, debride, drain | Complete debridement, prepare bed | Protect, then graft | Biopsy, treat cause, excise edge and base |`,
      subsections: [
        {
          title: 'Phases move in both directions',
          content: `- **Forwards:** extension to transition to repair is the expected path with good care, and repair ends in closure and remodelling.
- **Backwards:** a healing ulcer that suddenly becomes painful, wetter, more offensive and larger has slipped back into extension. Look for infection (especially beta-haemolytic streptococci), trauma, renewed pressure, a failure of compression or offloading, or a decline in glycaemic control.
- **Sideways into indolence:** an ulcer that has cleaned (transition) but whose cause has not been treated drifts into the indolent phase instead of repairing.
- **Out of indolence:** surgical excision of the edge and base deliberately converts the ulcer into an acute wound, which then passes through repair.
- **Malignant change** can arise at any time in a chronic ulcer; a previously indolent ulcer that begins to extend without infection must be biopsied.`,
        },
        {
          title: 'Measuring the healing trajectory',
          content: `Size trend is the most objective marker of the phase, so measure at every review.

- Record the longest length and the greatest width perpendicular to it, and the depth with a sterile probe; length multiplied by width overestimates the true area but is reproducible if the same method is used.
- Trace the outline on a sterile transparent film, or photograph the ulcer with a ruler in the field at a fixed distance and angle.
- Record undermining and tracking by the clock-face method.
- Calculate the percentage reduction in area. In diabetic foot ulcers, a reduction in area of about half over the first 4 weeks of good care was shown by Sheehan and colleagues to predict healing at 12 weeks, and similar early area change has been used as a surrogate end point in venous ulcers. An ulcer that has not reduced by this much after 4 weeks of appropriate treatment should be reassessed: is the cause treated, is there infection or osteomyelitis, could it be malignant?
- Structured scoring tools such as the Bates-Jensen Wound Assessment Tool or the PUSH tool for pressure ulcers can make serial documentation consistent.`,
        },
        {
          title: 'Documenting the phase at each dressing',
          content: `A useful dressing-chart entry contains: date, site, dimensions (length, width, depth), undermining, the floor (percentage granulation, slough and necrosis), the edge (including the presence of a blue zone), the discharge (amount, type, smell), the surrounding skin, pain score, the clinical phase, and the plan. When this is done consistently, the phase trend becomes obvious to anyone reading the notes, and stalled healing is spotted within weeks rather than months.`,
        },
      ],
    },
    {
      title: 'Clinical examination of an ulcer',
      content: `The examination follows the traditional sequence of history, inspection, palpation, examination of the regional lymph nodes and of the vascular and nervous supply of the area, and a general examination. The phase is the conclusion drawn from the local examination; the cause comes from the whole examination.`,
      subsections: [
        {
          title: 'History',
          content: `- Duration, mode of onset (trauma, blister, spontaneous, in a scar) and progress (spreading, static, healing, recurrent)
- Pain: severity, rest pain, relief with dependency (arterial) or elevation (venous)
- Discharge, bleeding, smell
- Previous treatment: dressings, antibiotics, traditional applications, previous grafts
- Systemic symptoms: fever, weight loss, cough, night sweats
- Comorbidities: diabetes, sickle cell disease, HIV, renal failure, varicose veins, deep vein thrombosis, peripheral arterial disease, leprosy, spinal cord injury
- Drugs: corticosteroids, cytotoxics, hydroxyurea (which itself is associated with leg ulcers in some patients)
- Occupation, residence near water (Buruli ulcer), smoking, mobility and social circumstances`,
        },
        {
          title: 'Inspection and palpation',
          content: `**Inspection:** number, site, size (measured), shape, margin, edge, floor, discharge and surrounding skin.

**Palpation:**
- Tenderness and temperature of the ulcer and surrounding skin
- The edge: induration (a hard edge suggests callosity or malignancy)
- The base: induration, mobility and fixity to deep structures
- Bleeding on touch: healthy granulation bleeds; pale ischaemic floor does not; malignant tissue is friable
- Depth with a sterile blunt probe: a probe that reaches hard gritty bone (probe to bone test) in a diabetic foot ulcer strongly suggests osteomyelitis
- Surrounding oedema (pitting or non-pitting) and sensation

**Then examine:** regional lymph nodes, arterial pulses and the ankle brachial pressure index, the venous system (varicosities, signs of chronic venous insufficiency), sensation (10 g monofilament, vibration), nearby joints for movement and contracture, and a full general examination.`,
        },
        {
          title: 'Types of edge and their causes',
          content: `| Edge | Appearance | Typical causes |
|---|---|---|
| Sloping | Gently inclined, often with blue-white advancing epithelium | Healing ulcers, venous and traumatic ulcers |
| Punched out | Vertical, sharply cut, as if by a punch | Syphilitic gumma, arterial and neuropathic (trophic) ulcers, leprosy |
| Undermined | Overhangs the floor; a probe passes under the skin | Tuberculous, Buruli and pressure ulcers; pyoderma gangrenosum |
| Raised and rolled (beaded) | Smooth, pearly, rolled, with telangiectasia | Basal cell carcinoma |
| Raised and everted | Heaped up and turned outward | Squamous cell carcinoma, Marjolin's ulcer, other malignant ulcers |
| Thick and callous | Hard, heaped fibrous rim | Indolent ulcers, chronic tropical, sickle cell and neuropathic ulcers |`,
        },
        {
          title: 'Floor and discharge clues',
          content: `| Finding | Suggests |
|---|---|
| Red granulation that bleeds on touch | Repair phase |
| Pale, flat, glassy granulation | Indolent or ischaemic ulcer |
| Yellow slough with pus | Extension or early transition |
| Wash-leather slough | Syphilitic gumma |
| Cotton-wool white necrotic slough with wide undermining | Buruli ulcer |
| Caseous material, thin watery discharge | Tuberculous ulcer |
| Grains in the discharge | Mycetoma |
| Black eschar | Ischaemia or full-thickness necrosis |
| Exposed bone, tendon or joint | Deep ulcer; exclude osteomyelitis and septic arthritis |
| Cauliflower, friable tissue | Malignancy |
| Green-blue discharge, sweet smell | Pseudomonas aeruginosa |
| Blood-stained foul discharge | Malignancy or mixed anaerobic infection |`,
        },
        {
          title: 'Common leg and foot ulcers compared',
          content: `The phase tells you how the ulcer is behaving; this comparison helps name the cause, which decides whether it can leave the indolent phase.

| Feature | Venous | Arterial | Neuropathic | Sickle cell |
|---|---|---|---|---|
| Typical site | Gaiter area, above the medial malleolus | Toes, heel, pressure points, shin | Plantar pressure points, metatarsal heads | Around the malleoli, often lateral |
| Edge | Sloping, irregular | Punched out | Punched out, surrounded by callus | Thick, often callous |
| Floor | Granulation or slough, often moist | Pale, little granulation, may expose tendon | Often healthy granulation once callus removed | Pale or sloughy, slow to granulate |
| Discharge | Moderate to heavy | Scanty | Variable | Variable |
| Pain | Aching, eased by elevation | Severe, rest pain eased by dependency | Painless | Often severe |
| Surrounding skin | Haemosiderin, eczema, lipodermatosclerosis | Shiny, hairless, cold | Warm, dry, sensory loss | Scarred, hyperpigmented |
| Pulses and ABPI | Pulses present, ABPI normal | Pulses absent, ABPI low | Pulses often present; ABPI may be falsely high | Usually normal |
| Key treatment of cause | Compression, superficial venous surgery | Revascularisation | Offloading, glucose control, footwear | Treat anaemia and disease activity, compression if venous component, rest |

Mixed ulcers are common in the elderly, and a diabetic patient may have neuropathy and ischaemia together (neuroischaemic ulcer).`,
        },
      ],
    },
    {
      title: 'Classification systems used alongside the phases',
      content: `The four clinical phases describe behaviour. A complete answer adds the classification relevant to the cause and to infection, because these guide prognosis and treatment. The following systems are those most often tested.`,
      subsections: [
        {
          title: 'The wound infection continuum',
          content: `The International Wound Infection Institute describes a continuum of increasing microbial burden:

| Stage | Description | Usual phase | Action |
|---|---|---|---|
| Contamination | Organisms present but not multiplying | Any | Routine cleansing |
| Colonisation | Multiplying organisms, no host reaction | Any | Routine care; no antibiotics |
| Local (covert) infection | Subtle signs: delayed healing, friable granulation, increased exudate, odour, pocketing | Transition or indolent | Antiseptic dressings, debridement |
| Local (overt) infection | Classical local signs: erythema, warmth, swelling, pain, pus | Extension | Topical antiseptics, often systemic antibiotics |
| Spreading infection | Extending cellulitis, lymphangitis, crepitus | Extension | Systemic antibiotics, debridement |
| Systemic infection | Sepsis, organ dysfunction | Extension | Resuscitation, intravenous antibiotics, urgent surgery |

Biofilm is present across much of this continuum and is particularly relevant in the indolent phase.`,
        },
        {
          title: 'Diabetic foot ulcer classifications',
          content: `**Wagner classification:**

| Grade | Description |
|---|---|
| 0 | Intact skin, foot at risk (deformity, callus) |
| 1 | Superficial ulcer |
| 2 | Deep ulcer to tendon, capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or joint sepsis |
| 4 | Localised gangrene (forefoot or heel) |
| 5 | Gangrene of the whole foot |

The **University of Texas classification** grades depth (0 to III: pre- or post-ulcerative site, superficial, to tendon or capsule, to bone or joint) and stages each grade as clean (A), infected (B), ischaemic (C) or both infected and ischaemic (D); stage and grade together predict amputation risk better than depth alone. The **IWGDF/IDSA infection classification** grades infection as uninfected, mild, moderate or severe, with the addition of osteomyelitis; this drives the decision to admit and to use intravenous antibiotics. The SINBAD and WIfI (wound, ischaemia, foot infection) systems are also widely used, the latter particularly by vascular surgeons.`,
        },
        {
          title: 'Pressure injury and venous classifications',
          content: `**NPIAP/EPUAP pressure injury staging:**

| Stage | Description |
|---|---|
| Stage 1 | Intact skin with non-blanchable erythema (may look different in darkly pigmented skin) |
| Stage 2 | Partial-thickness loss with exposed dermis |
| Stage 3 | Full-thickness skin loss; fat visible; no exposed fascia, muscle, tendon or bone |
| Stage 4 | Full-thickness loss with exposed fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss obscured by slough or eschar |
| Deep tissue injury | Persistent non-blanchable deep red, maroon or purple discolouration |

In darkly pigmented skin, early pressure injury is easily missed by looking for redness; feel for warmth, induration, bogginess and pain, and compare with surrounding skin.

**CEAP clinical classes** for chronic venous disease run from C0 (no visible signs) through C1 (telangiectasia), C2 (varicose veins), C3 (oedema), C4 (skin changes such as pigmentation, eczema and lipodermatosclerosis), C5 (healed venous ulcer) to C6 (active venous ulcer). An active venous ulcer in any of the four clinical phases is C6.`,
        },
      ],
    },
    {
      title: 'Investigations and their interpretation',
      content: `Investigations are directed by the phase and the suspected cause. In the extension phase they are aimed at the infection and the patient's physiology; in the indolent phase they are aimed at finding why healing has stopped, including malignancy.`,
      subsections: [
        {
          title: 'Blood tests',
          content: `| Test | What it shows | Interpretation |
|---|---|---|
| Full blood count | Anaemia, leucocytosis | Leucocytosis supports spreading infection; anaemia impairs repair |
| ESR and CRP | Inflammation | Very high ESR in a diabetic foot ulcer raises suspicion of osteomyelitis; falling CRP tracks control of infection |
| Random glucose, HbA1c | Glycaemic control | Poor control prolongs extension and impairs repair |
| Haemoglobin electrophoresis or genotype | Sickle cell disease | Essential in any young patient with a malleolar ulcer |
| Serum albumin, prealbumin | Nutrition (also falls in inflammation) | Low values are associated with poor healing; interpret with intake and CRP |
| Urea, electrolytes, creatinine | Renal function | Guides antibiotic doses and fluid management |
| HIV serology | Immune status | Atypical or extensive ulcers, Kaposi sarcoma |
| Blood cultures | Bacteraemia | When the patient is febrile or septic |
| Syphilis serology | Gumma | Punched-out ulcer with wash-leather slough |`,
        },
        {
          title: 'Microbiology',
          content: `- **Swabs** should be taken only when there are clinical signs of infection, after cleansing the surface and removing slough. The Levine technique (rotating the swab over a 1 cm square of viable tissue with enough pressure to express fluid) gives a more representative sample than a surface swab of pus.
- **Tissue specimens** taken at debridement from the deep, viable part of the wound are more reliable than swabs, and bone specimens are the reference standard for osteomyelitis.
- **Quantitative culture**, where available, helps decide graft timing: more than about 10 to the power of 5 organisms per gram, or any beta-haemolytic streptococcus, predicts graft loss.
- **Specific tests**: Ziehl-Neelsen stain, mycobacterial culture and GeneXpert for tuberculosis; IS2404 PCR for Buruli ulcer; fungal stains and culture for mycetoma and deep mycoses; slit-skin smear for leprosy.

A positive swab in an ulcer without clinical signs of infection reflects colonisation and is not an indication for systemic antibiotics.`,
        },
        {
          title: 'Biopsy and histology',
          content: `Biopsy is indicated for an indolent ulcer of long duration, an ulcer in a scar, an ulcer with a raised, rolled or everted edge, exuberant or friable granulation, an ulcer that fails to respond to appropriate treatment, an atypical site or appearance, and before major reconstruction.

Take an incisional wedge from the edge, including the margin of adjacent normal skin and the floor, and take several samples from different parts of a large ulcer. Send tissue for histology and, when indicated, for culture. Histology can confirm squamous or basal cell carcinoma, melanoma, Kaposi sarcoma, granulomatous inflammation (tuberculosis, leprosy, deep mycosis), vasculitis and the neutrophilic infiltrate of pyoderma gangrenosum (a diagnosis of exclusion).`,
        },
        {
          title: 'Imaging and vascular assessment',
          content: `- **Plain radiographs:** periosteal reaction, cortical erosion and sequestrum (osteomyelitis), gas in soft tissue (necrotising infection), foreign bodies, Charcot changes, and periostitis beneath indolent tibial ulcers. Early osteomyelitis may not be visible for 2–3 weeks.
- **MRI:** the most accurate widely used imaging for osteomyelitis and deep abscess.
- **Ultrasound:** collections, foreign bodies, and duplex study of the venous system (reflux, deep vein obstruction) and the arteries.
- **Ankle brachial pressure index (ABPI):** the ratio of ankle to brachial systolic pressure measured with a hand-held Doppler.

| ABPI | Interpretation | Implication for compression |
|---|---|---|
| Above 1.3 | Incompressible, calcified vessels (diabetes, renal failure) | Unreliable; use toe pressures or duplex |
| 0.9–1.3 | Normal | Full compression safe if venous |
| 0.8–0.9 | Mild arterial disease | Full compression usually safe |
| 0.5–0.8 | Moderate arterial disease (mixed ulcer) | Reduced compression under specialist supervision |
| Below 0.5 | Severe arterial disease | Compression contraindicated; refer for revascularisation |

Thresholds vary slightly between guidelines; the principle is that arterial disease must be excluded before compression. **Toe pressures and transcutaneous oxygen** measurements help where vessels are calcified, and angiography (CT or catheter) plans revascularisation.`,
        },
      ],
    },
    {
      title: 'Phase-directed management and operative principles',
      content: `Management has three layers that run in parallel: treat the patient (resuscitation, nutrition, comorbidity), treat the cause, and treat the wound according to its phase. The wound layer is where the phases guide every decision.`,
      subsections: [
        {
          title: 'A step-by-step algorithm',
          content: `1. Assess the patient: sepsis, comorbidities, nutrition, pain, mobility and social circumstances.
2. Assess the ulcer fully and record its phase, size and features.
3. Establish the cause: perfusion, venous system, glucose, haemoglobin genotype, sensation, pressure history, specific infections and, when indicated, biopsy.
4. If in extension: treat sepsis, take deep cultures, give systemic antibiotics if infection is spreading, debride and drain urgently, offload and elevate.
5. If in transition: complete debridement, stop unnecessary antibiotics, manage exudate, correct nutrition, start cause-specific treatment such as compression, and plan closure.
6. If in repair: protect the bed, keep it moist, maintain cause-specific treatment, and graft or flap large or functionally important ulcers once the bed is ready.
7. If indolent: re-examine the diagnosis, biopsy, treat the cause, excise the callous edge and fibrotic base, and close with graft or flap.
8. Reassess the trajectory every 2–4 weeks; an ulcer that is not shrinking by about half over 4 weeks of good care goes back to step 3.
9. After closure: remodelling care and prevention of recurrence.`,
        },
        {
          title: 'Dressings by phase',
          content: `| Phase | Wound need | Suitable dressings | Avoid |
|---|---|---|---|
| Extension | Absorb heavy exudate, reduce bioburden, frequent inspection | Alginate, hydrofibre or foam; silver, iodine (cadexomer) or medical-grade honey; saline or dilute antiseptic packs | Occlusive dressings over uncontrolled infection |
| Transition | Debride remaining slough, manage falling exudate | Hydrogel or hydrocolloid for autolysis; foam; NPWT when necrosis removed | Prolonged antiseptics on new granulation |
| Repair | Moist, protected bed | Non-adherent contact layer with foam or gauze; hydrocolloid for small shallow ulcers | Drying out, cytotoxic agents, traumatic dressing removal |
| Indolent | Correct the cause and the edge | Dressings only support; surgery and cause correction move the ulcer | Expecting a dressing alone to heal it |

No single dressing has been shown to be best for all ulcers. In resource-limited settings, saline-moistened gauze changed regularly, honey and simple non-adherent layers are acceptable when used thoughtfully.`,
        },
        {
          title: 'Debridement and negative pressure therapy',
          content: `**Debridement** removes non-viable tissue, biofilm and senescent cells. The methods are:

- Surgical or sharp debridement: fastest and most complete; essential in necrotising infection and extensive necrosis; performed to bleeding tissue except where ischaemia means the limb must be revascularised first.
- Autolytic: the body's own enzymes under a moist dressing (hydrogel, hydrocolloid); slow but selective and painless.
- Enzymatic: topical proteolytic preparations, where available.
- Mechanical: wet-to-dry gauze, irrigation; non-selective and painful.
- Biological: sterile larvae (maggot therapy) selectively digest slough.

Dry, stable eschar on an ischaemic heel or toe should not be debrided before vascular assessment, because the wound created may not heal and may extend.

**Negative pressure wound therapy** applies subatmospheric pressure through a foam or gauze interface under an occlusive film. It removes exudate, reduces oedema, draws the edges together and promotes granulation, and it is useful in the transition phase to prepare a bed and in the repair phase to secure a skin graft. Contraindications include untreated osteomyelitis, malignancy in the wound, untreated necrotic tissue with eschar, exposed vessels or organs and non-enteric unexplored fistulae. Improvised systems using wall suction have been described for low-resource settings but need careful monitoring.`,
        },
        {
          title: 'Operative principles of closure',
          content: `- **Timing:** operate when the ulcer is in the repair phase (healthy bleeding granulation, minimal exudate, no beta-haemolytic streptococci) or immediately after excising an indolent ulcer to bleeding tissue.
- **Excision:** in indolent and chronic ulcers excise the callous edge and the fibrotic base en bloc and send it for histology; in suspected malignancy excise with oncological margins after a biopsy diagnosis.
- **Split-thickness skin graft:** the workhorse for a healthy vascular bed; mesh on the limbs to allow drainage and conformity; secure with a tie-over bolster, a compressive dressing or NPWT; immobilise the part; inspect at about the fifth postoperative day unless signs of infection demand earlier review.
- **Flaps:** required where the bed cannot support a graft: bone without periosteum, tendon without paratenon, joints, vessels, nerves, implants, and pressure sore cavities. Examples include fasciocutaneous and muscle flaps for pressure sores, local flaps on the leg (such as the reverse sural artery flap for the heel and distal leg) and free flaps where local options are absent.
- **Cause-specific surgery:** superficial venous surgery or ablation reduces recurrence of venous ulcers; revascularisation precedes reconstruction in ischaemic limbs; offloading surgery (for example tendon lengthening or exostectomy) may be needed in neuropathic feet.
- **Amputation:** for unsalvageable limbs, life-threatening infection, or extensive malignancy; in Nigerian practice late presentation still makes this a common outcome of diabetic foot sepsis.`,
        },
      ],
    },
    {
      title: 'Complications, prognosis, special groups and low-resource care',
      content: `Complications arise from the ulcer itself, from its cause and from treatment. Prognosis depends more on the cause and on whether it can be corrected than on the phase at presentation. Special patient groups and resource-limited settings change how the phases are assessed and managed, but not the principles.`,
      subsections: [
        {
          title: 'Complications of ulcers',
          content: `| Complication | Phase most associated | Management |
|---|---|---|
| Cellulitis, abscess, necrotising infection | Extension | Antibiotics, drainage, radical debridement |
| Septicaemia | Extension | Resuscitation, intravenous antibiotics, source control |
| Haemorrhage (erosion of a vessel) | Extension, malignancy | Pressure, ligation, investigate cause |
| Osteomyelitis and septic arthritis | Extension, indolent | Bone biopsy and culture, prolonged antibiotics, excision of infected bone |
| Tetanus | Any open ulcer | Immunisation status, toxoid, immunoglobulin when indicated |
| Contracture and deformity | Repair (uncontrolled contraction) | Early grafting, splintage, physiotherapy, release |
| Periostitis and fixation to bone | Indolent | Excision and flap cover |
| Lymphoedema and recurrent erysipelas | Indolent | Compression, skin care, prophylaxis in recurrent cases |
| Malignant change (Marjolin's ulcer) | Indolent | Biopsy, wide excision or amputation, nodal management |
| Amyloidosis (secondary) | Long-standing indolent infection | Treat underlying chronic sepsis |
| Recurrence after healing | After repair | Treat the cause; long-term prevention |`,
        },
        {
          title: 'Prognosis',
          content: `- Acute traumatic ulcers in otherwise healthy patients usually progress quickly from extension to repair once debrided and covered.
- Venous ulcers heal in most patients with good compression, but recurrence is common without lifelong hosiery and correction of superficial reflux.
- Diabetic foot ulcers carry a high risk of recurrence and of amputation, and amputation is associated with substantial mortality over the following years.
- Sickle cell ulcers are slow to heal and frequently recur, so prolonged indolent periods are typical.
- Pressure injuries heal when pressure is relieved and nutrition is restored; deep stage 4 ulcers often need flap reconstruction and recur if the cause is not managed.
- Marjolin's ulcer has a poorer prognosis than primary cutaneous squamous cell carcinoma, worse with nodal spread.
- An early reduction in ulcer area (about half in 4 weeks) is favourable, while a static size despite good care is unfavourable and should trigger reassessment.`,
        },
        {
          title: 'Children',
          content: `- The causes differ: trauma and burns, Buruli ulcer (a large share of cases in endemic African areas are children under 15), sickle cell disease in older children and adolescents, pressure injuries in children with spina bifida or cerebral palsy, and noma in malnourished young children.
- Healing is generally faster, and the extension phase can be dramatic but responds quickly to debridement and antibiotics.
- Antibiotic doses are weight-based; drug and fluid calculations must be checked carefully.
- Contracture is a particular risk across growing joints, so early grafting and splintage are important.
- Anaesthesia for repeated dressings should be planned to minimise distress; play and parental involvement help.
- Safeguarding must be considered when the injury pattern does not fit the history.`,
        },
        {
          title: 'The elderly and pregnancy',
          content: `**The elderly:** thin skin, reduced dermal blood flow, slower epithelialisation and a weaker inflammatory response mean that signs of the extension phase may be muted, and sepsis may present only as confusion or reduced intake. Multiple comorbidities, polypharmacy, malnutrition, immobility and arterial disease are common. Pressure-area care, nutrition and careful assessment of perfusion before compression are central. Surgery should be planned with realistic goals, and limb salvage weighed against function and life expectancy.

**Pregnancy:** ulcers are uncommon but leg oedema and varicose veins worsen in pregnancy, and pregnant women with sickle cell disease or diabetes are at increased risk. Choose antibiotics that are safe in pregnancy (most penicillins and cephalosporins are acceptable; tetracyclines are avoided), use compression for venous disease with obstetric agreement, consider thromboprophylaxis because both pregnancy and immobility raise thrombotic risk, avoid radiation where possible, and time elective reconstruction for after delivery unless the ulcer is threatening.`,
        },
        {
          title: 'Phases in resource-limited practice',
          content: `Most of the clinical phase assessment requires only eyes, hands, a ruler and a probe, which is why the classical phases remain valuable wherever investigations are scarce. The practices in the following subsections keep care safe and effective when culture, histology, Doppler, NPWT and modern dressings are limited.`,
        },
        {
          title: 'Assessment without full investigations',
          content: `- Use the phase description and serial measurement on a transparent film or a photograph with a ruler as the main monitoring tools.
- Use a hand-held Doppler where available; where not, palpate pulses carefully, check capillary refill and the Buerger test, and do not apply high compression without excluding arterial disease clinically.
- Use probe to bone and plain radiographs as practical tests for osteomyelitis.
- Prioritise biopsy for the ulcer that matters: indolent, in a scar, with a raised edge, or atypical. A biopsy that is sent is worth more than many weeks of dressings.
- Check haemoglobin genotype, glucose, HIV status and haemoglobin, which are widely available and change management.`,
        },
        {
          title: 'Treatment with limited resources',
          content: `- Sharp debridement at the bedside or in a minor theatre is cheap and effective.
- Clean potable water or boiled cooled water is acceptable for cleansing; normal saline is not essential.
- Honey, used thoughtfully, provides an antimicrobial, autolytic and moist environment at low cost.
- Paraffin gauze with absorbent cotton gauze serves as a non-adherent dressing for the repair phase.
- Simple elevation, bed rest and plaster or crepe bandaging can offload and compress when commercial systems are unavailable, provided arterial disease has been excluded.
- Split-thickness skin grafting with a hand knife (such as a Humby or Watson knife) is a core skill that shortens admissions dramatically; meshing can be imitated by pie-crusting the graft with a blade.
- Improvised NPWT using wall suction and sterile foam or gauze has been used, but needs close supervision of pressure and seal.
- Educate patients and families to recognise the phases: worsening pain, smell and discharge mean return early.`,
        },
        {
          title: 'Counteracting harmful practices',
          content: `Late presentation after traditional treatment is a major reason for ulcers arriving in the extension phase. Caustic herbal pastes, hot fomentation, tight bandages and the application of substances such as battery fluid or kerosene cause chemical burns and necrosis. Counsel without blame, involve community health workers, and explain that an ulcer that is spreading, painful and smelly needs hospital care promptly. Advocate for primary prevention: foot care education for people with diabetes, early treatment of injuries, pressure-area care in the community, and sickle cell clinics that examine the legs at each visit.`,
        },
      ],
    },
  ],
  keyPoints: [
    'An ulcer is a break in the covering epithelium with progressive destruction of surface tissue; its clinical phase describes its current behaviour, not its cause',
    'The four classical phases are extension, transition, repair and indolence',
    'Extension: sloughy or necrotic floor, copious foul pus, inflamed oedematous edge, surrounding cellulitis, enlarging, painful, tender nodes',
    'Transition: slough separating, islands of granulation, discharge falling and becoming serous, inflammation settling, size static',
    'Repair: bright red granulation that bleeds on touch, scanty serous discharge, sloping edge with white, blue and red zones, shrinking, painless',
    'Indolent: pale glassy or fibrous floor, thick hard callous edge, fixed indurated base, fibrotic pigmented skin, static for months, usually painless',
    'The clinical phases mirror wound biology: uncontrolled inflammation, resolution, proliferation and stalled chronic inflammation',
    'Phases can reverse and coexist; record the phase and the measured size at every dressing',
    'Systemic antibiotics are for spreading infection in the extension phase, not for colonisation in the transition, repair or indolent phases',
    'Graft in the repair phase on healthy bleeding granulation free of beta-haemolytic streptococci',
    'Biopsy long-standing, scar-based, changing or raised-edge indolent ulcers to exclude Marjolin\'s ulcer',
    'An indolent ulcer is moved only by treating its cause and excising the callous edge and fibrotic base, converting it into an acute wound',
  ],
  examTips: [
    'Always open with the definition of an ulcer and list the parts (margin, edge, floor, base, discharge, surrounding skin) before describing the phases',
    'Tabulate the four phases by floor, discharge, edge, base, surrounding skin, size trend and pain; examiners reward a clear comparison table',
    'Describe the three zones of the healing edge from outside in: white, blue, red, and say what each represents',
    'Link each clinical phase to the biological phase of healing and to the TIME framework to show understanding rather than memory',
    'State that phases are not one-way and can coexist in one ulcer; this is a common discriminating point in vivas',
    'In a long case with a chronic ulcer, always say you would biopsy the edge of an indolent ulcer to exclude malignancy',
    'Know the causes of each edge type, especially undermined, punched out, rolled and everted',
  ],
  clinicalPearls: [
    'Granulation that does not bleed when touched is not healthy granulation; suspect ischaemia or indolence',
    'An indolent ulcer will not heal under any dressing until its cause is treated and its callous edge and fibrotic base are excised',
    'A healing ulcer that suddenly becomes painful, wet and offensive has slipped back into extension; look for streptococcal infection, trauma or lost compression',
    'The blue zone at the edge is the best single sign that an ulcer is healing',
    'Measure every time: the size trend is the most objective marker of the phase, and a static size for 4 weeks of good care demands reassessment',
    'Extension that continues despite good antibiotics and drainage is not simple infection; think of ischaemia, pyoderma gangrenosum, Buruli ulcer or malignancy and biopsy',
    'In darkly pigmented skin, the erythema of extension and early pressure injury is hard to see; feel for warmth, induration and tenderness',
    'Do not debride dry, stable eschar on an ischaemic foot before vascular assessment',
  ],
  commonMistakes: [
    'Describing an ulcer as clean or dirty without stating its floor, edge, discharge, base, surrounding skin and phase',
    'Continuing systemic antibiotics in the transition and repair phases because a swab grew organisms',
    'Grafting onto a pale, glassy indolent floor without excising it, or onto a bed carrying beta-haemolytic streptococci',
    'Dressing an indolent ulcer for months without biopsy, and so missing Marjolin\'s ulcer',
    'Applying compression to a leg ulcer without measuring the ABPI or otherwise excluding arterial disease',
    'Treating every extending ulcer as infection, and so worsening pyoderma gangrenosum with debridement or missing critical ischaemia',
    'Relying on a single assessment rather than serial measurement to judge the phase',
  ],
  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, eds. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Das S. A Manual on Clinical Surgery. Kolkata: S. Das (latest edition).',
    'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Accra; 2009.',
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–S28.',
    'Eming SA, Martin P, Tomic-Canic M. Wound repair and regeneration: mechanisms, signaling, and translation. Sci Transl Med. 2014;6(265):265sr6.',
    'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.',
    'Frykberg RG, Banks J. Challenges in the treatment of chronic wounds. Adv Wound Care. 2015;4(9):560–582.',
    'International Wound Infection Institute. Wound Infection in Clinical Practice: Principles of Best Practice. Wounds International; 2022.',
    'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 2019.',
    'International Working Group on the Diabetic Foot. IWGDF Guidelines on the Prevention and Management of Diabetes-Related Foot Disease. 2023.',
    'Leaper DJ, Schultz G, Carville K, et al. Extending the TIME concept: what have we learned in the past 10 years? Int Wound J. 2012;9 Suppl 2:1–19.',
    'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.',
    'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 34-year-old farmer has a leg ulcer after a hoe injury three weeks ago, treated at home with a herbal paste. The ulcer has enlarged since admission, the floor is covered by yellow slough and grey necrotic tissue, there is copious foul pus, the edge is red and oedematous, and erythema extends 6 cm up the leg. He is febrile with tender inguinal nodes. Which phase is the ulcer in?',
      options: ['Indolent phase', 'Phase of repair', 'Phase of extension', 'Phase of transition', 'Phase of remodelling'],
      correctAnswer: 2,
      explanation: 'An enlarging ulcer with slough and necrosis, copious purulent discharge, an inflamed oedematous edge, spreading cellulitis, fever and tender regional nodes is in the phase of extension: destruction is outpacing repair. Transition would show slough separating with islands of granulation and settling inflammation. Repair shows red granulation and a sloping edge. Indolence is static and usually painless. Remodelling is a biological phase after closure, not a clinical phase of an open ulcer.',
    },
    {
      id: 'q2',
      question: 'The ulcer in a 28-year-old woman was debrided and treated with antibiotics for spreading cellulitis. A week later the cellulitis has resolved and she is afebrile. Slough is lifting from the margins with patches of red granulation between, and discharge has become seropurulent. A swab grows Staphylococcus aureus. What is the most appropriate next step?',
      options: [
        'Stop systemic antibiotics and continue debridement with exudate-appropriate dressings',
        'Change to a broader intravenous antibiotic because the swab is positive',
        'Apply a split-thickness skin graft immediately',
        'Take a biopsy of the edge to exclude malignancy',
        'Apply full compression bandaging without further assessment',
      ],
      correctAnswer: 0,
      explanation: 'This is the transition phase: infection is controlled, slough is separating and granulation is appearing. Once spreading infection has resolved, systemic antibiotics can usually stop; a positive swab without clinical signs reflects colonisation. Escalating antibiotics treats the swab, not the patient. Grafting is premature while slough remains. A biopsy is not indicated in a short-history, improving ulcer. Compression needs arterial disease excluded first and is not the key step here.',
    },
    {
      id: 'q3',
      question: 'Which description correctly gives the three zones of a healing ulcer edge, from the normal skin inwards towards the floor?',
      options: [
        'Red granulation, blue epithelium, white fibrosis',
        'Blue epithelium, white fibrosis, red granulation',
        'White fibrosis, red granulation, blue epithelium',
        'Red granulation, white fibrosis, blue epithelium',
        'White fibrosis, blue epithelium, red granulation',
      ],
      correctAnswer: 4,
      explanation: 'From outside inwards the healing edge shows an outer white zone of fibrosis and maturing epithelium, a middle blue zone of thin translucent new epithelium through which vessels show, and an inner red zone of granulation tissue. The reverse order describes the same zones from the floor outwards, which is a common slip. Any order placing granulation next to normal skin, or epithelium next to the floor, misunderstands how keratinocytes migrate from the margin across granulation.',
    },
    {
      id: 'q4',
      question: 'A 52-year-old man has had an ulcer over the medial tibia for four years. The floor is pale and glassy and does not bleed on touch, the edge is thick, hard and heaped, the base is fixed to bone, and the size has not changed in six months. Last month it began to bleed and became painful. What is the most important next step?',
      options: [
        'Silver dressings for a further six weeks',
        'Incisional biopsy from several sites at the edge',
        'Oral antibiotics for two weeks',
        'Split-thickness skin graft onto the existing floor',
        'Four-layer compression bandaging',
      ],
      correctAnswer: 1,
      explanation: 'A long-standing indolent ulcer that has changed behaviour, with new bleeding and pain, must be biopsied to exclude Marjolin\'s ulcer; samples should come from the edge at several sites because malignant change can be focal. Dressings and antibiotics would delay a cancer diagnosis. Grafting onto a pale glassy floor fails and would bury a possible tumour. Compression may help a venous cause but is secondary to excluding malignancy and requires an ABPI first.',
    },
    {
      id: 'q5',
      question: 'Which feature most reliably distinguishes the repair phase from the transition phase of an ulcer?',
      options: [
        'Absence of fever and systemic upset',
        'A change from purulent to serous discharge',
        'A marked reduction in pain',
        'Resolution of the surrounding cellulitis',
        'Measured shrinkage with a blue zone at the edge',
      ],
      correctAnswer: 4,
      explanation: 'Both transition and repair can be afebrile, less painful and free of cellulitis, and serous discharge can occur late in transition. What defines repair is active healing: a measured decrease in size, with epithelium advancing from a sloping edge (the blue zone). In transition the ulcer is static while slough separates. Each distractor reflects resolution of inflammation, which begins in transition, so none separates the two phases as reliably as the size trend and the edge.',
    },
    {
      id: 'q6',
      question: 'A split-thickness skin graft is planned for a granulating leg ulcer in a 40-year-old man. The bed is red and bleeds on touch. Culture of a tissue biopsy grows a beta-haemolytic Streptococcus pyogenes at a low count. What should be done?',
      options: [
        'Postpone grafting and treat the streptococcus before re-culture',
        'Proceed with grafting because the count is low',
        'Proceed with grafting and give a single prophylactic dose at induction',
        'Proceed with a meshed graft so that exudate can drain',
        'Apply NPWT over the graft and proceed',
      ],
      correctAnswer: 0,
      explanation: 'Beta-haemolytic streptococci cause graft loss at any count because their fibrinolysins and streptokinase dissolve the fibrin that anchors the graft. Grafting should be postponed and the streptococcus treated, then the bed re-cultured. The 10 to the power of 5 organisms per gram threshold applies to other bacteria, not this organism. Meshing, NPWT and a single prophylactic dose do not neutralise streptococcal fibrinolysis reliably, so grafting now risks complete failure.',
    },
    {
      id: 'q7',
      question: 'A granulating ulcer on the dorsum of the foot is healing well, but over two weeks its floor has risen above the level of the surrounding skin, appears soft and shiny, and the edge has stopped advancing. It is under an occlusive hydrocolloid. Cultures are unremarkable. What is the most appropriate treatment?',
      options: [
        'Start systemic antibiotics',
        'Excise the ulcer with 2 cm margins',
        'Reduce moisture, apply a pressure foam dressing, and consider silver nitrate cautery',
        'Change to wet-to-dry gauze dressings',
        'Apply a split-thickness skin graft over the raised tissue',
      ],
      correctAnswer: 2,
      explanation: 'This is hypergranulation: granulation heaped above skin level, often from excess moisture and occlusion, which stops epithelium migrating. Treatment is to correct moisture, apply light pressure with foam, and use silver nitrate or a short course of topical steroid; persistent or bleeding tissue should be biopsied. Antibiotics are not indicated without infection. Wide excision is for proven malignancy. Wet-to-dry gauze is non-selective and damages new epithelium. Grafting onto exuberant tissue generally fails.',
    },
    {
      id: 'q8',
      question: 'A 19-year-old with sickle cell anaemia (HbSS) has had a painful ulcer over the lateral malleolus for 14 months. The floor is pale with a thin layer of slough, the edge is thick and raised, the surrounding skin is scarred and pigmented, and the ulcer has not changed in size for three months. Which statement best explains why it has not healed?',
      options: [
        'Extension phase driven by uncontrolled bacterial infection',
        'Transition phase that will heal with more time',
        'Repair phase that simply needs more time',
        'Indolent phase caused by the wrong choice of dressing',
        'Indolent phase sustained by vaso-occlusion, haemolysis and fibrosis',
      ],
      correctAnswer: 4,
      explanation: 'A static ulcer with a pale floor, a thick raised edge and fibrotic surroundings is indolent. In sickle cell disease the underlying causes (vaso-occlusion, haemolysis with reduced nitric oxide, venous stasis and a scarred base) keep it stuck, so changing dressings alone will not heal it. Extension would show spreading inflammation. Transition and repair need active cleaning or shrinkage, which is absent. Attributing indolence to the dressing ignores the cause, which is the classic error.',
    },
    {
      id: 'q9',
      question: 'Which biological finding is most characteristic of an ulcer in the indolent phase?',
      options: [
        'A switch of macrophages to a reparative phenotype',
        'Abundant myofibroblasts actively contracting the wound',
        'Orderly replacement of type III by type I collagen',
        'Excess matrix metalloproteinases, senescent fibroblasts and biofilm',
        'A dense fibrin clot rich in platelets releasing PDGF',
      ],
      correctAnswer: 3,
      explanation: 'Chronic, indolent wounds are characterised by persistent inflammation, excess matrix metalloproteinases that degrade matrix and growth factors, senescent fibroblasts and keratinocytes that respond poorly, and biofilm. The macrophage switch belongs to transition, active myofibroblast contraction to repair, orderly collagen replacement to remodelling after closure, and a platelet-rich fibrin clot to haemostasis. Recognising this profile explains why excising the edge and base converts the ulcer into an acute wound.',
    },
    {
      id: 'q10',
      question: 'A 60-year-old woman with a venous ulcer had been healing steadily with compression: the ulcer was shrinking and the edge had a blue zone. Over three days it has become painful, wetter and offensive, larger, and the surrounding skin is red and hot. What is the best interpretation?',
      options: [
        'The ulcer has entered the indolent phase',
        'The ulcer has slipped back into the phase of extension, probably from infection',
        'This is the expected transition between repair and remodelling',
        'Malignant change has occurred and the ulcer needs amputation',
        'The ulcer is in the transition phase and needs no change in treatment',
      ],
      correctAnswer: 1,
      explanation: 'Phases are not one-way. A healing ulcer that rapidly becomes painful, wet, offensive and larger with surrounding cellulitis has slipped back into extension, most often from infection (beta-haemolytic streptococci are a classic culprit) or from trauma or lost compression. The indolent phase is static and painless. Remodelling occurs after closure. Malignant change develops slowly, and amputation is never the first response. Calling this transition ignores the spreading inflammation that needs active treatment.',
    },
    {
      id: 'q11',
      question: 'A 7-year-old girl from a riverine community has a painless forearm ulcer that has enlarged over six weeks despite two courses of oral antibiotics. The floor has white cotton-wool slough and the edge is undermined widely. She is afebrile. Why has antibiotic therapy failed?',
      options: [
        'The antibiotic dose was too low for her weight',
        'An anaerobic infection that needed metronidazole',
        'An indolent ulcer that needs excision of a callous edge',
        'Pyoderma gangrenosum that needs wide debridement',
        'Mycobacterium ulcerans infection driven by mycolactone toxin',
      ],
      correctAnswer: 4,
      explanation: 'A painless, widely undermined ulcer with cotton-wool slough in a child near water is Buruli ulcer. Its extension is driven by the toxin mycolactone, and it needs specific combination antimycobacterial therapy (WHO recommends rifampicin with clarithromycin), not routine antibiotics. Underdosing or anaerobes would not explain this picture. An indolent ulcer is static, not enlarging. Pyoderma gangrenosum is very painful, and debridement worsens it through pathergy, so wide debridement is wrong.',
    },
    {
      id: 'q12',
      question: 'A 45-year-old woman has a rapidly enlarging, exquisitely painful leg ulcer with a violaceous, undermined edge. She has ulcerative colitis. Each debridement has been followed by further enlargement, and cultures show only skin flora. What is the most likely cause of continuing extension?',
      options: [
        'Pyoderma gangrenosum',
        'Necrotising fasciitis',
        'Venous ulceration',
        'Marjolin\'s ulcer',
        'Tropical phagedenic ulcer',
      ],
      correctAnswer: 0,
      explanation: 'A painful, rapidly enlarging ulcer with a violaceous undermined edge, an association with inflammatory bowel disease, worsening after debridement (pathergy) and non-specific cultures is pyoderma gangrenosum, a diagnosis of exclusion treated with immunosuppression, not further surgery. Necrotising fasciitis causes systemic toxicity and responds to debridement. Venous ulcers have a sloping edge and are not this aggressive. Marjolin\'s ulcer has an everted edge and slow course. Tropical ulcer responds to debridement and antibiotics.',
    },
    {
      id: 'q13',
      question: 'A 65-year-old diabetic man has a forefoot ulcer with dry black eschar over a toe, rest pain and absent foot pulses. There is no cellulitis or fluctuance. The ABPI cannot be measured because the vessels are incompressible. What is the most appropriate next step?',
      options: [
        'Immediate sharp debridement of the eschar to bleeding tissue',
        'Four-layer compression bandaging',
        'Split-thickness skin graft after removing the eschar',
        'Vascular assessment with toe pressures or duplex imaging and referral for revascularisation',
        'Wet-to-dry gauze dressings to soften the eschar',
      ],
      correctAnswer: 3,
      explanation: 'Dry, stable eschar on an ischaemic foot should not be debrided before vascular assessment, because the wound created may not heal and may extend. With incompressible vessels the ABPI is unreliable, so toe pressures or duplex imaging are needed and revascularisation should be considered. Compression is contraindicated in severe arterial disease. Grafting onto an ischaemic bed fails. Wet-to-dry dressings convert dry gangrene into wet gangrene and invite infection.',
    },
    {
      id: 'q14',
      question: 'A 50-year-old man has a 3 cm venous ulcer that has been dressed with good technique and compression for four weeks. Its area has fallen by only 10%. ABPI is 1.0. Which response is most appropriate?',
      options: [
        'Continue the same treatment unchanged for another three months',
        'Change to a different silver dressing and review in three months',
        'Reassess the cause with duplex study, look for infection and consider biopsy',
        'Start long-term oral antibiotics',
        'Stop compression because it is not working',
      ],
      correctAnswer: 2,
      explanation: 'Failure to reduce in area by about half over four weeks of good care predicts non-healing and should trigger reassessment: confirm the cause (duplex for reflux or obstruction), look for infection or a missed specific diagnosis, and biopsy if atypical or persistent. Continuing unchanged or switching dressings delays action. Long-term antibiotics without infection breed resistance. With an ABPI of 1.0, compression is safe and remains the mainstay, so stopping it is wrong.',
    },
    {
      id: 'q15',
      question: 'A 48-year-old man has a burn scar from early childhood in the popliteal fossa in which an ulcer has been present for a year. The ulcer edge is raised and everted, the floor is friable, and there is a hard 2 cm node in the groin. Which edge type and diagnosis fit best?',
      options: [
        'Undermined edge; tuberculous ulcer',
        'Raised everted edge; squamous cell carcinoma in a scar (Marjolin\'s ulcer)',
        'Rolled beaded edge; basal cell carcinoma',
        'Punched-out edge; syphilitic gumma',
        'Sloping edge; healing traumatic ulcer',
      ],
      correctAnswer: 1,
      explanation: 'A raised, everted edge with a friable floor in a long-standing burn scar, with a hard regional node, is typical of squamous cell carcinoma in a scar, Marjolin\'s ulcer. A rolled, pearly edge suggests basal cell carcinoma, which rarely spreads to nodes. Undermined edges are seen in tuberculous, Buruli and pressure ulcers. A punched-out edge suggests gumma, arterial or neuropathic ulcers. A sloping edge belongs to healing ulcers and would not accompany a hard node.',
    },
    {
      id: 'q16',
      question: 'An 8 cm by 6 cm ulcer over the anterior ankle of a 30-year-old woman has a healthy red granulating floor that bleeds on touch, scanty serous discharge, a blue zone at the edge, and no beta-haemolytic streptococci on culture. What is the best plan?',
      options: [
        'Continue dressings until it heals secondarily',
        'Excise the floor and edge to bleeding tissue before any cover',
        'Start systemic antibiotics before closure',
        'Apply a split-thickness skin graft and splint the ankle',
        'Biopsy the edge to exclude malignancy before deciding',
      ],
      correctAnswer: 3,
      explanation: 'This large ulcer is in the repair phase with a bed ready for grafting. Over a joint, months of secondary healing would cause contracture, so a split-thickness skin graft with ankle splintage is the best plan. Excision of edge and base is for the indolent ulcer with a callous rim and pale floor. Antibiotics are not indicated without infection. Biopsy is reserved for indolent, scar-based or atypical ulcers, not a healthy healing one.',
    },
    {
      id: 'q17',
      question: 'Which ulcer edge is classically described as undermined?',
      options: [
        'Tuberculous ulcer of the neck from a caseating lymph node',
        'Basal cell carcinoma of the nose',
        'Healing traumatic ulcer of the shin',
        'Ischaemic ulcer of the toe',
        'Squamous cell carcinoma arising in a burn scar',
      ],
      correctAnswer: 0,
      explanation: 'An undermined edge, where the skin overhangs the floor and a probe passes beneath, is typical of tuberculous ulcers, as well as Buruli and pressure ulcers and pyoderma gangrenosum; the disease spreads in the subcutaneous tissue faster than it destroys the skin. Basal cell carcinoma has a rolled, beaded edge. Healing ulcers have a sloping edge. Ischaemic ulcers are punched out. Squamous cell carcinoma has a raised, everted edge.',
    },
    {
      id: 'q18',
      question: 'A 70-year-old woman has a leg ulcer with an ABPI of 0.45. The floor is pale, the edge punched out, and she has rest pain at night relieved by hanging the leg over the bed. Which management is most appropriate?',
      options: [
        'High compression four-layer bandaging',
        'Reduced compression under specialist supervision',
        'Split-thickness skin graft',
        'Excision of the edge and base with a local flap',
        'Avoid compression and refer for vascular imaging and revascularisation',
      ],
      correctAnswer: 4,
      explanation: 'An ABPI below 0.5 with rest pain relieved by dependency indicates severe arterial disease. Compression is contraindicated and may cause necrosis, so referral for imaging and revascularisation is the priority. Reduced compression is reserved for moderate arterial disease (ABPI about 0.5–0.8). Grafting or flap reconstruction on an ischaemic leg fails until perfusion is restored. The pale floor reflects ischaemia, and no local wound measure will move it before revascularisation.',
    },
    {
      id: 'q19',
      question: 'A 55-year-old diabetic man has a plantar ulcer under the first metatarsal head. A sterile blunt probe passes to hard, gritty bone. ESR is markedly raised. A plain radiograph is normal. How should these findings be interpreted?',
      options: [
        'Osteomyelitis is excluded by the normal radiograph',
        'The ulcer is superficial and can be offloaded alone',
        'Osteomyelitis is likely; obtain MRI and bone specimen for culture',
        'The ulcer is in the repair phase and needs grafting',
        'The raised ESR reflects diabetes and can be ignored',
      ],
      correctAnswer: 2,
      explanation: 'A positive probe to bone test with a markedly raised ESR in a diabetic foot ulcer strongly suggests osteomyelitis. Early osteomyelitis is often invisible on plain radiographs for 2–3 weeks, so a normal film does not exclude it. MRI and bone culture (the reference standard) guide prolonged targeted antibiotics or excision of infected bone. A probe reaching bone means the ulcer is deep, not superficial. Grafting over osteomyelitis fails, and the ESR is not explained by diabetes alone.',
    },
    {
      id: 'q20',
      question: 'Under the TIME framework, which problem dominates an indolent ulcer with a thick callous rim and no advancing epithelium?',
      options: [
        'Tissue deficiency from inadequate granulation alone',
        'Edge of wound non-advancing',
        'Moisture excess from heavy exudate',
        'Infection with spreading cellulitis',
        'Inflammation from an acute allergic reaction to a dressing',
      ],
      correctAnswer: 1,
      explanation: 'TIME stands for Tissue, Infection or Inflammation, Moisture and Edge. The indolent ulcer, with a callous rim and no blue zone, is principally an Edge problem, the edge failing to advance, sustained by non-viable fibrous tissue and biofilm. Heavy exudate fits extension and transition. Spreading cellulitis fits extension. A dressing allergy causes surrounding dermatitis, not a callous edge. Treating the edge by excision, after the cause, is what moves the ulcer.',
    },
    {
      id: 'q21',
      question: 'A 62-year-old bedbound man with a stroke has a sacral lesion. The skin is intact but there is a 5 cm area of firm, warm, tender, boggy tissue that is darker than the surrounding skin and does not blanch. How is this best classified?',
      options: [
        'Deep tissue pressure injury',
        'Stage 2 pressure injury',
        'Stage 4 pressure injury',
        'Unstageable pressure injury',
        'Moisture-associated dermatitis',
      ],
      correctAnswer: 0,
      explanation: 'Intact skin with a persistent non-blanching, deep maroon or darker discolouration and firm, boggy, warm tissue fits a deep tissue pressure injury, which may evolve rapidly into full-thickness loss. Stage 2 has exposed dermis. Stage 4 exposes fascia, muscle, tendon or bone. Unstageable injuries are full-thickness wounds obscured by slough or eschar. In darkly pigmented skin redness is hard to see, so warmth, induration and tenderness must be felt; moisture damage is superficial and not boggy.',
    },
    {
      id: 'q22',
      question: 'Which ulcer has a classical wash-leather slough on its floor?',
      options: ['Buruli ulcer', 'Tuberculous ulcer', 'Basal cell carcinoma', 'Syphilitic gumma', 'Healing venous ulcer'],
      correctAnswer: 3,
      explanation: 'A syphilitic gumma typically has a punched-out edge and a wash-leather slough on its floor, and is confirmed by serology and response to penicillin. Buruli ulcer has cotton-wool necrotic slough with wide undermining. Tuberculous ulcers have caseous material and an undermined edge with thin watery discharge. Basal cell carcinoma has a rolled, pearly edge and usually a crusted centre. A healing venous ulcer has red granulation and a sloping edge with a blue zone.',
    },
    {
      id: 'q23',
      question: 'A 48-year-old man has a 5 by 4 cm indolent ulcer over the subcutaneous surface of the tibia for three years. Biopsy shows chronic inflammation and fibrosis only. Venous reflux has been treated and he wears compression. After excising the callous edge and fibrotic base, bare cortical bone without periosteum is exposed in the centre. What is the best reconstruction?',
      options: [
        'Split-thickness skin graft directly onto the bare cortex',
        'Local or free flap to cover the exposed bone',
        'Leave to heal by secondary intention with dressings',
        'Full-thickness skin graft onto the bare cortex',
        'Primary closure under tension',
      ],
      correctAnswer: 1,
      explanation: 'Bone without periosteum cannot nourish a skin graft, so split- or full-thickness grafts placed directly on bare cortex fail. Flap cover, local where tissue allows or free where it does not, provides its own blood supply. Healing by secondary intention over bare bone is slow, may never complete and risks osteomyelitis. Primary closure under tension on the shin, where skin is tight, leads to dehiscence and necrosis. The cause has been treated and malignancy excluded, so reconstruction can proceed.',
    },
    {
      id: 'q24',
      question: 'A traumatic leg ulcer in a 25-year-old man has been debrided and the slough is separating. He is afebrile with no cellulitis. The ulcer measures 10 by 8 cm and is moderately exudative. NPWT is available. Which situation would be a contraindication to applying NPWT to this ulcer?',
      options: [
        'Moderate serous exudate',
        'Islands of granulation between residual slough',
        'Plan to graft once the bed is ready',
        'Recent sharp debridement',
        'An exposed major artery in the floor of the wound',
      ],
      correctAnswer: 4,
      explanation: 'NPWT is useful in the transition phase to remove exudate, reduce oedema and promote granulation before grafting, so moderate exudate, granulating islands, recent debridement and a plan to graft are indications rather than barriers. Exposed major vessels are a contraindication because suction can cause catastrophic haemorrhage. Other contraindications include untreated osteomyelitis, malignancy in the wound, untreated necrotic tissue with eschar and unexplored non-enteric fistulae.',
    },
    {
      id: 'q25',
      question: 'A 4-year-old malnourished child has an ulcer that is spreading rapidly, with foul discharge and grey necrotic slough, fever and tender nodes. After debridement and antibiotics the ulcer stops spreading and slough begins to lift. The family asks when it can be closed. What is the most appropriate answer?',
      options: [
        'Immediately, because children heal fast',
        'Only after it heals by itself, as children should not have grafts',
        'Once the bed shows healthy bleeding granulation, with nutrition corrected and contracture prevented',
        'After a biopsy, because all childhood ulcers may be malignant',
        'Never, because amputation is safer in a malnourished child',
      ],
      correctAnswer: 2,
      explanation: 'The ulcer has moved from extension to transition. Closure should follow when the bed reaches the repair phase with healthy bleeding granulation, while nutrition is corrected (essential for repair) and contracture over growing joints is prevented by timely grafting and splintage. Grafting immediately, while slough remains, risks failure. Children can and should be grafted when needed. Routine biopsy is not indicated in a short-history, improving ulcer. Amputation is not justified in a responding ulcer.',
    },
  ],
};

export default article;
