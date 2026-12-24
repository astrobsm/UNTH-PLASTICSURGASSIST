import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'The TIME Framework: Principles of Modern Wound Care',
  overview: `TIME is the organising principle of modern wound care. It is an acronym for the four barriers that stop a wound from healing and the four corresponding actions that remove them: **T – Tissue management**, **I – Infection (and inflammation) control**, **M – Moisture balance** and **E – Epithelial (edge) advancement**. The framework was set out by an international advisory board led by Gregory Schultz in 2003 as a practical, bedside way of applying the concept of **wound bed preparation**, and it was reviewed and extended by Leaper and colleagues in 2012, about a decade after its introduction. It has since been built upon by the TIME clinical decision support tool, by TIMERS (which adds Regeneration and Social factors), by the DIME approach and by the wound hygiene protocol, but the four core principles have not changed.

The power of TIME lies in its simplicity. A chronic wound looks complicated: it may be sloughy, smelly, wet, painful and static all at once. TIME breaks that complexity into four questions that any doctor or nurse can ask at every dressing change. Is the tissue in the wound bed alive? Is bacterial burden or inflammation stopping healing? Is the wound too wet or too dry? Is the edge moving? Each letter names a clinical problem, the cellular and molecular biology behind it, the interventions that correct it, and the clinical outcome that proves it has been corrected. When all four barriers have been removed, the wound either heals by itself or is ready for definitive closure with a skin graft or flap.

TIME is never applied in isolation. It sits inside holistic assessment: the cause of the wound (venous hypertension, ischaemia, neuropathy, pressure, sickle cell disease, malignancy, infection) and the patient (nutrition, glycaemic control, anaemia, smoking, drugs, social circumstances) must be identified and treated first, or no dressing will succeed. TIME is also a cycle rather than a checklist completed once: the wound is reassessed at each review, and the dominant barrier at one visit may be different from the dominant barrier at the next.

This lecture covers the history and definitions of wound bed preparation, the biology of the stalled chronic wound, the assessment that must come before TIME, each of the four letters in depth (problem, biology, clinical assessment, every intervention with its indications and contraindications, and the expected outcome), the TIME clinical decision support tool, the extensions of TIME, the application of TIME to the common chronic wounds seen at UNTH, worked case examples, special patient groups, and the practice of TIME with the materials that are actually available in a Nigerian teaching hospital and its satellite clinics.`,
  learningObjectives: [
    "Define wound bed preparation and state what each letter of TIME stands for, with the clinical problem that each letter addresses",
    "Explain the cellular and molecular biology of the stalled chronic wound: persistent inflammation, protease imbalance, biofilm, senescent cells and the non-migratory edge",
    "Assess a wound systematically using TIME, recording tissue type, signs of local and spreading infection, exudate level and type, and edge characteristics",
    "Select an appropriate debridement method, topical antimicrobial, dressing class and edge therapy for a given wound, stating the indications and contraindications of each",
    "Describe the history of TIME (Schultz 2003, Leaper 2012) and its extensions: the TIME clinical decision support tool, TIMERS, DIME and wound hygiene",
    "Use percentage area reduction at four weeks to decide when a management plan is failing and needs to change",
    "Apply TIME to venous leg ulcers, diabetic foot ulcers, pressure injuries, sickle cell ulcers and other chronic wounds, adapting it to children, older adults and pregnant women",
    "Practise TIME safely with locally available materials, recognising which traditional and improvised applications are harmful",
  ],
  sections: [
    {
      title: 'Wound bed preparation and the origins of TIME',
      content: `**Wound bed preparation** is the management of a wound to accelerate endogenous healing or to facilitate the effectiveness of other therapeutic measures such as skin grafts, flaps, skin substitutes and advanced therapies. The idea grew from the recognition that a chronic wound is not simply an acute wound that is taking longer: it is biologically different, and the differences are the reasons it does not heal.

The concept was described in the late 1990s and around 2000 by several groups, notably Vincent Falanga and Gary Sibbald and their colleagues, who argued that the wound bed must be prepared by removing necrotic tissue, achieving bacterial balance and controlling exudate before healing or closure can succeed. In 2003 an international advisory board on wound bed preparation, with Schultz as first author, published a systematic approach in a supplement of Wound Repair and Regeneration. That paper introduced the **TIME** acronym as a practical summary that linked the molecular abnormalities of chronic wounds to clinical observations and clinical actions.`,
      subsections: [
        {
          title: 'The four letters at a glance',
          content: `| Letter | Principle | Clinical problem | Main action | Outcome sought |
|---|---|---|---|---|
| T | Tissue management | Non-viable or deficient tissue | Debridement, tissue replacement | Viable, vascular wound bed |
| I | Infection and inflammation control | High bacterial burden, biofilm, prolonged inflammation | Cleansing, debridement, antimicrobials, anti-inflammatory therapy | Bacterial balance, reduced inflammation |
| M | Moisture balance | Desiccation or excess exudate | Hydrating or absorbent dressings, NPWT, treat cause of exudate | Moist, not wet, wound bed; intact periwound skin |
| E | Epithelial (edge) advancement | Non-advancing or undermined edge | Reassess, refashion edge, advanced therapies | Advancing edge, shrinking wound |

The original 2003 paper presented each letter as a row of a table whose columns ran from clinical observation, through proposed pathophysiology and wound bed preparation actions, to the effect of those actions and the clinical outcome. That structure is the best way to answer an examination question on TIME: for each letter give the problem, the biology, the action and the outcome.`,
        },
        {
          title: 'History and evolution of the framework',
          content: `| Year | Development | Contribution |
|---|---|---|
| 1962 | Winter, Nature | Moist wounds in pigs epithelialised faster than air-dried wounds under a scab: the basis of M |
| 2000 | Falanga; Sibbald and colleagues | Wound bed preparation described as a concept |
| 2003 | Schultz and the international advisory board | TIME acronym linking molecular abnormalities to bedside actions |
| 2011 | Sibbald and colleagues | Healability assessment and DIME (Debridement, Infection/inflammation, Moisture, Edge) |
| 2012 | Leaper and colleagues | Ten-year review; stronger evidence on biofilm, proteases and the edge; TIME reaffirmed |
| 2019 | Moore and colleagues | TIME clinical decision support tool (ABCDE structure) |
| 2019 | Atkin and colleagues | TIMERS: adds Regeneration/repair and Social factors |
| 2020 | Murphy and colleagues | Wound hygiene: cleanse, debride, refashion edges, dress, at every change |

The 2012 review by Leaper and colleagues, titled "Extending the TIME concept: what have we learned in the past 10 years?", concluded that the framework remained valid, that the evidence for biofilm as a cause of chronicity had grown, and that TIME should be used within a holistic assessment rather than as a dressing selection tool alone.`,
        },
        {
          title: 'Acute versus chronic wounds',
          content: `An **acute wound** progresses through haemostasis, inflammation, proliferation and remodelling in an orderly and timely way. A **chronic** or **hard-to-heal wound** fails to progress through these phases; most guidelines use a pragmatic threshold of about 4–6 weeks without significant progress, and many authors now prefer the term hard-to-heal because chronicity is a biological state, not merely a duration.

Chronic wounds are common. In high-income countries they are estimated to affect about 1–2% of the population during their lifetime, and they consume a large share of nursing time. Reliable population figures for Nigeria and West Africa do not exist; published Nigerian data are mostly single-centre hospital series. In teaching hospital practice, including UNTH, the commonest hard-to-heal wounds are diabetic foot ulcers, post-traumatic wounds and open fractures, burns, pressure injuries in spinal cord injury and in the bedridden, sickle cell leg ulcers, venous ulcers, Buruli ulcer, chronic osteomyelitis sinuses and malignant ulcers. Every one of them can be managed with TIME once its cause has been addressed.`,
        },
      ],
    },
    {
      title: 'The biology of the stalled chronic wound',
      content: `TIME is not an arbitrary list; each letter targets a specific biological abnormality. Understanding the biology lets the clinician predict which intervention will help and explain why a wound has stopped healing.

In an acute wound, inflammation is short-lived. Neutrophils arrive within hours and clear bacteria and debris; macrophages follow and switch from a pro-inflammatory (M1) to a reparative (M2) phenotype, releasing growth factors such as platelet-derived growth factor (PDGF), transforming growth factor beta (TGF-β), vascular endothelial growth factor (VEGF) and fibroblast growth factors. Fibroblasts lay down matrix, angiogenesis produces granulation tissue, and keratinocytes migrate across the moist, provisional matrix from the edges and from adnexal remnants. In a chronic wound this sequence stalls in a self-perpetuating inflammatory phase.`,
      subsections: [
        {
          title: 'Molecular differences between acute and chronic',
          content: `| Feature | Acute healing wound | Chronic wound |
|---|---|---|
| Inflammation | Brief, resolves in days | Prolonged, self-perpetuating |
| Pro-inflammatory cytokines (TNF-α, IL-1β, IL-6) | Rise then fall | Persistently raised |
| Proteases (MMP-2, MMP-8, MMP-9, neutrophil elastase) | Balanced by inhibitors | Excessive |
| Tissue inhibitors of metalloproteinases (TIMPs) | Adequate | Reduced |
| Growth factors | Available and active | Degraded by proteases, trapped or reduced |
| Extracellular matrix | Built and remodelled | Degraded faster than it is made |
| Fibroblasts and keratinocytes | Proliferative, responsive | Many senescent, poorly responsive to growth factors |
| Bacteria | Planktonic, cleared | Biofilm communities, tolerant of antibiotics and host defences |
| Wound surface pH | Becomes acidic as it heals | Often neutral to alkaline |
| Oxygen | Adequate after angiogenesis | Often hypoxic because of the underlying disease |

The central abnormality is **protease imbalance**. Neutrophils and macrophages, kept active by bacteria, biofilm and dead tissue, release matrix metalloproteinases and elastase. These enzymes destroy new matrix, fibronectin and growth factors and their receptors. The fluid of a chronic wound therefore inhibits cell proliferation in the laboratory, whereas acute wound fluid stimulates it. This is why chronic exudate must be managed, and why dead tissue and biofilm, which drive the inflammation, must be removed.`,
        },
        {
          title: 'Biofilm and chronicity',
          content: `A **biofilm** is a structured community of microorganisms attached to a surface and to each other, embedded in a self-produced matrix of extracellular polymeric substance (polysaccharides, proteins and extracellular DNA). Bacteria in biofilm communicate by quorum sensing, grow slowly, exchange resistance genes and are far more tolerant of antibiotics, antiseptics and phagocytes than free-floating (planktonic) bacteria.

Biofilm is found in most chronic wounds and in few acute wounds; a meta-analysis published in 2017 estimated its prevalence in chronic wounds at about 78%. It cannot be reliably seen with the naked eye, although a shiny, gelatinous film that reforms quickly after cleansing, and a wound that fails to respond to antibiotics, should raise suspicion. Biofilm keeps the wound in the inflammatory phase and explains much of the protease excess.

Laboratory and clinical studies of biofilm maturity, notably by Wolcott and colleagues in 2010, showed that sharp debridement disrupts biofilm and opens a short window, of the order of one to three days, during which the reforming community is more susceptible to antimicrobials before it matures again. This is the biological basis of repeated, maintenance debridement and of the wound hygiene protocol.`,
        },
        {
          title: 'Senescent cells and the non-migratory edge',
          content: `Fibroblasts from chronic venous and diabetic ulcers show features of **cellular senescence**: reduced proliferation, altered morphology and a diminished response to PDGF and TGF-β. The proportion of senescent fibroblasts correlates with failure to heal.

At the edge of a non-healing ulcer the keratinocytes are often hyperproliferative but **non-migratory**: they pile up to form a thick, hyperkeratotic rim instead of moving across the wound. Studies of non-healing venous ulcer edges have shown abnormal activation of signalling pathways such as nuclear β-catenin and c-myc, which inhibit migration. Where the edge has stopped advancing, the epidermis may roll over the dermal edge to form **epibole**, and the wound bed effectively becomes walled off.

These observations explain the E of TIME: an edge that is senescent, rolled or callused will not advance until it is surgically refreshed, and it may need an external stimulus (a graft, a skin substitute, a growth factor or negative pressure) to restart healing. They also explain why every chronic wound must be biopsied if it fails to progress: a malignant edge also fails to advance.`,
        },
      ],
    },
    {
      title: 'Before TIME: the patient and the cause',
      content: `The single commonest error in wound care is to treat the wound and ignore the patient. TIME prepares the wound bed, but it cannot overcome uncorrected venous hypertension, critical ischaemia, unrelieved pressure, uncontrolled diabetes or malnutrition. Every assessment starts with three questions: what caused this wound, what in this patient is stopping it from healing, and can it heal at all?`,
      subsections: [
        {
          title: 'Identify and treat the cause',
          content: `| Cause | Key assessment | Treatment that must accompany TIME |
|---|---|---|
| Venous hypertension | Clinical signs, ABPI, duplex ultrasound | Compression, elevation, superficial venous surgery or ablation |
| Arterial insufficiency | Pulses, ABPI, toe pressures, duplex or angiography | Revascularisation; no compression if ABPI below 0.5 |
| Neuropathy (diabetes, leprosy) | Monofilament, vibration, foot deformity | Offloading: total contact cast, removable walker, footwear |
| Pressure | Site, position, mobility, support surface | Repositioning, pressure-redistributing mattress, seating |
| Sickle cell disease | Haemoglobin genotype, haemoglobin level | Compression where perfusion allows, treat anaemia, hydroxyurea under haematology |
| Infection (osteomyelitis, Buruli, TB) | Probe to bone, X-ray, culture, PCR | Antimicrobial therapy, sequestrectomy, excision |
| Malignancy | Biopsy of edge and base | Wide excision, staging, oncology |
| Vasculitis, pyoderma gangrenosum | History, autoimmune screen, biopsy | Immunosuppression; avoid aggressive debridement |

The **ankle–brachial pressure index** (ABPI) must be measured before compression is applied to a leg ulcer. A value of 0.8–1.3 generally allows full compression of about 40 mmHg at the ankle; a value of about 0.5–0.8 suggests mixed disease and calls for reduced compression (commonly about 20–30 mmHg) under specialist supervision, although guidelines differ slightly on the lower cut-off (some use 0.6); a value below 0.5 indicates severe ischaemia, prohibits compression and requires urgent vascular referral. A value above 1.3 suggests calcified, incompressible vessels (common in diabetes and renal failure) and is unreliable; toe pressures or duplex are then needed.`,
        },
        {
          title: 'Patient factors that impair healing',
          content: `- **Nutrition:** protein–energy malnutrition, low albumin as a marker of illness, deficiencies of vitamin C, zinc and iron. Screen with a validated tool (for example MUST) and involve a dietitian. Protein needs in a patient with a large chronic wound are commonly estimated at about 1.25–1.5 g/kg/day.
- **Glycaemic control:** hyperglycaemia impairs neutrophil function, collagen synthesis and angiogenesis; check HbA1c and capillary glucose and optimise treatment.
- **Anaemia and hypoxia:** correct anaemia, treat heart and lung disease, stop smoking (nicotine and carbon monoxide reduce tissue oxygen delivery).
- **Drugs:** systemic corticosteroids, cytotoxic chemotherapy, other immunosuppressants and some biologic agents delay healing.
- **Renal and liver failure, HIV infection and other immunosuppression.**
- **Oedema:** of any cause; it lengthens the diffusion distance for oxygen and nutrients.
- **Pain:** poorly controlled pain raises catecholamines, causes vasoconstriction and reduces adherence to dressings and compression.
- **Psychosocial factors:** poverty, cost of dressings and transport, distance from the clinic, cultural beliefs about wounds, depression, and use of traditional remedies.`,
        },
        {
          title: 'Healability: setting the goal',
          content: `Sibbald and colleagues, in their 2011 update of wound bed preparation, divided wounds into three groups. This classification decides how TIME is applied.

| Category | Definition | Example | Aim of TIME |
|---|---|---|---|
| Healable | Cause can be corrected and the patient can heal | Venous ulcer with good arterial supply and adherence to compression | Full TIME, including aggressive debridement and edge stimulation |
| Maintenance (non-healing) | Could heal, but the cause cannot currently be corrected (patient or system factors) | Venous ulcer in a patient who cannot tolerate compression | Prevent deterioration, control infection and exudate, conservative debridement |
| Non-healable | Cause cannot be corrected | Ulcer in unreconstructable ischaemia, fungating malignancy, terminal illness | Comfort: control pain, odour, exudate and bleeding; avoid aggressive sharp debridement |

The goal must be agreed with the patient and family and documented. A non-healable wound managed as though it were healable exposes the patient to painful procedures that cannot succeed; a healable wound managed as maintenance condemns the patient to years of dressings.`,
        },
      ],
    },
    {
      title: 'T – Tissue management',
      content: `**The problem.** The wound bed contains non-viable tissue (necrotic tissue, eschar, slough, devitalised fat, tendon or bone, foreign material) or deficient tissue (a wound bed that is pale, poorly vascularised or lacking granulation).

**The biology.** Non-viable tissue is a physical barrier to granulation and to keratinocyte migration. It is a culture medium and an attachment surface for bacteria and biofilm, and it releases damage-associated molecular patterns and endotoxin that keep neutrophils and macrophages active, so it perpetuates inflammation and protease excess. Necrotic tissue also hides the true size and depth of the wound and any underlying abscess, sinus, bone or joint, so the wound cannot be accurately assessed until it is debrided. Necrotic tissue at the wound edge mechanically prevents the edge from moving.

**The action.** Debridement, the removal of devitalised, contaminated or foreign material from the wound, and, where tissue is deficient, tissue replacement (grafts, flaps, skin substitutes).

**The outcome.** A viable, well-vascularised wound bed of healthy red granulation tissue, with the full extent of the wound visible.`,
      subsections: [
        {
          title: 'Assessing the tissue in the wound bed',
          content: `Describe the wound bed by tissue type and estimate the percentage of the surface covered by each. The total should add up to 100%.

| Tissue | Appearance | Significance |
|---|---|---|
| Necrotic eschar | Black or brown, dry, hard, leathery | Dead dermis and subcutis; hides depth |
| Slough | Yellow, cream or grey, stringy or adherent, moist | Fibrin, dead cells, bacteria and exudate proteins |
| Healthy granulation | Bright or beefy red, moist, granular, bleeds a little on touch | Viable bed; ready for epithelialisation or graft |
| Unhealthy granulation | Dark red, dusky, friable, bleeds easily, or pale and flat | Suggests infection, biofilm, ischaemia or anaemia |
| Hypergranulation | Raised above the skin surface, soft, shiny | Excess moisture, friction or local infection; blocks the edge; treat the cause, then a foam with light pressure, a topical corticosteroid or silver nitrate cautery |
| Epithelial tissue | Pink or pearly, at edges or as islands | Healing |
| Exposed structures | Tendon, bone, joint capsule, hardware | Needs specialist plan; usually flap cover |

Probe the wound gently with a sterile blunt probe to detect undermining, tunnelling and bone. A positive **probe-to-bone test** in a diabetic foot ulcer strongly suggests osteomyelitis, particularly in a high-prevalence setting, and should prompt plain radiography and, where needed, bone biopsy or MRI.

Distinguish slough from tendon and fascia: slough wipes or lifts away and is amorphous; tendon is white, glistening and fibrous with a longitudinal grain and must be preserved. Distinguish dry eschar on an ischaemic foot (leave it until perfusion is known) from wet, boggy necrosis with infection (an emergency).`,
        },
        {
          title: 'Methods of debridement',
          content: `| Method | How it works | Main indications | Contraindications and cautions |
|---|---|---|---|
| Surgical (in theatre) | Excision to bleeding viable tissue under anaesthesia | Extensive necrosis, wet gangrene, necrotising infection, abscess, osteomyelitis | Unreconstructed critical ischaemia (debride after or with revascularisation); patient unfit for anaesthesia |
| Conservative sharp | Scalpel, scissors, curette at the bedside, above viable tissue | Adherent slough or necrosis in a perfused wound; maintenance debridement | Bleeding disorders, anticoagulation, ischaemia, pyoderma gangrenosum, untrained operator |
| Autolytic | Moist dressings let endogenous enzymes and macrophages liquefy dead tissue | Small amounts of slough, painful wounds, patients unfit for sharp debridement | Infected wounds; heavily exuding wounds; slow (days to weeks); maceration risk |
| Enzymatic | Topical collagenase or other proteolytic agents | Adherent slough when sharp debridement is unavailable | Cost and availability; some agents inactivated by silver and iodine |
| Mechanical | Irrigation, monofilament debridement pads, wet-to-dry gauze | Loose slough and debris; irrigation for all wounds | Wet-to-dry gauze is non-selective, painful and removes new tissue; no longer recommended routinely |
| Biological (larval) | Sterile Lucilia sericata larvae secrete proteolytic enzymes and ingest dead tissue | Sloughy wounds, including some with poor perfusion | Availability, patient acceptance, wounds near major vessels or body cavities |
| Hydrosurgical | High-pressure saline jet cuts and aspirates tissue | Burns, large sloughy wounds | Cost, aerosol, need for theatre or trained staff |
| Ultrasonic | Low-frequency ultrasound fragments slough and disrupts biofilm | Painful sloughy wounds | Availability, cost |

**Selection** depends on the amount and type of non-viable tissue, the perfusion of the limb, pain, bleeding risk, the skills available, the setting and the goal of care. In practice methods are often combined: surgical debridement first, then maintenance sharp or mechanical debridement at each dressing change, with autolytic dressings between.`,
        },
        {
          title: 'Principles of surgical and sharp debridement',
          content: `1. Confirm perfusion first. In a leg or foot wound, palpate pulses and measure ABPI or toe pressures; if critical ischaemia is present, involve vascular surgery before excising dry eschar.
2. Obtain consent, including the possibility that the wound will look larger afterwards, and explain why.
3. Provide analgesia: systemic analgesia, local infiltration, regional block or general anaesthesia. For bedside debridement a topical anaesthetic such as lidocaine–prilocaine 5% cream applied under occlusion for about 30–60 minutes is commonly used.
4. Debride from the centre towards the edges, removing all non-viable tissue to punctate bleeding, while preserving tendon, nerve, vessels and viable skin.
5. Take deep tissue specimens for culture after cleansing, and bone for culture and histology when osteomyelitis is suspected.
6. Achieve haemostasis with pressure, adrenaline-soaked gauze, diathermy or ligation, and a haemostatic alginate.
7. Remove foreign material such as gravel, sutures, sequestra and traditional applications.
8. Plan the next step: maintenance debridement, NPWT, or closure. A wound debrided to healthy tissue in theatre may need a second look within 48 hours, especially after necrotising infection or a heavily contaminated open fracture.

Debridement is not a single event. Chronic wounds produce slough and biofilm continuously, so maintenance debridement at every dressing change, within the competence of the person doing it, is part of T.`,
        },
        {
          title: 'When not to debride, and deficient tissue',
          content: `Debridement can do harm. The main situations in which aggressive debridement should be withheld or modified are:

- **Dry, stable eschar on an ischaemic limb:** it acts as a natural biological dressing; debriding it without revascularisation creates a larger, non-healing, infected wound. Keep it dry and clean with an antiseptic paint until perfusion has been assessed and improved. If it becomes wet, fluctuant or surrounded by spreading erythema, it must be debrided urgently.
- **Pyoderma gangrenosum and other inflammatory ulcers:** pathergy means that sharp debridement enlarges the ulcer. Gentle autolytic debridement and systemic immunosuppression are used instead.
- **Suspected malignancy:** biopsy first; do not simply debride and dress a malignant ulcer.
- **Bleeding risk:** coagulopathy, thrombocytopenia, anticoagulation; debride in theatre with haemostatic support or use non-surgical methods.
- **Non-healable or palliative wounds:** debride only to control odour, infection or bleeding.
- **Heel eschar in a patient with poor perfusion:** heel pressure ulcers with dry stable eschar are generally left intact and offloaded.

**Deficient tissue** (a pale, flat, poorly vascular bed, or exposed tendon or bone) needs tissue to be brought in rather than removed: negative pressure wound therapy to stimulate granulation, dermal substitutes, local or free flaps for exposed bone, tendon, joints and hardware, and correction of the cause of poor perfusion.`,
        },
      ],
    },
    {
      title: 'I – Infection and inflammation control',
      content: `**The problem.** A high bacterial burden, biofilm, local or spreading infection, or prolonged inflammation from a non-infective cause.

**The biology.** Bacteria and their products (endotoxin, exotoxins, proteases) and biofilm keep the wound in the inflammatory phase. Neutrophils and macrophages release reactive oxygen species and proteases that degrade matrix and growth factors; bacteria compete with host cells for oxygen and nutrients; endotoxin impairs fibroblast function and collagen deposition. The wound stalls, enlarges or breaks down, and infection may spread to cause cellulitis, abscess, osteomyelitis, sepsis or limb loss. Non-infective inflammation, as in vasculitis and pyoderma gangrenosum, produces the same final common pathway of tissue destruction.

**The action.** Cleansing and debridement to reduce bioburden and disrupt biofilm, topical antiseptics or antimicrobial dressings for local infection, systemic antibiotics for spreading or systemic infection and osteomyelitis, and specific therapy for non-infective inflammation.

**The outcome.** Bacterial balance (a bioburden the host can manage), resolution of the signs of infection, and a reduced inflammatory state allowing granulation and epithelialisation.`,
      subsections: [
        {
          title: 'The infection continuum',
          content: `All chronic wounds contain microorganisms. The question is not whether bacteria are present but whether they are harming the host. The International Wound Infection Institute (IWII) describes a continuum.

| Stage | Definition | Clinical picture | Management |
|---|---|---|---|
| Contamination | Non-replicating organisms on the surface | No host reaction | Cleansing |
| Colonisation | Replicating organisms without host injury | Healing proceeds normally | Cleansing, debridement as needed; no antimicrobials |
| Local infection (covert) | Organisms invade and harm the host locally; subtle signs | Delayed healing, friable bleeding granulation, pocketing, odour, increased pain or exudate | Antiseptic cleansing, debridement, topical antimicrobials |
| Local infection (overt) | Classical signs within the wound and immediate periwound | Erythema, warmth, swelling, purulence, new breakdown | As above; consider systemic antibiotics |
| Spreading infection | Infection beyond the wound margin | Spreading erythema (cellulitis), lymphangitis, crepitus, extension into deep tissues | Systemic antibiotics, debridement, topical antiseptics |
| Systemic infection | Infection with a systemic response | Fever, tachycardia, hypotension, confusion, sepsis | Resuscitation, IV antibiotics, urgent surgical source control |

**Biofilm** spans the continuum; it may be present in a wound that shows only covert signs, and it is suspected in any wound that fails to heal despite optimal care or responds to antibiotics only transiently.

The old quantitative threshold of more than 10⁵ colony-forming units per gram of tissue, derived from studies of wound closure and graft take, is still quoted in examinations; it is a useful reminder that graft failure follows heavy bacterial burden, particularly with beta-haemolytic streptococci, which can destroy a graft at much lower counts. In practice infection is a clinical diagnosis.`,
        },
        {
          title: 'Recognising infection: NERDS and STONEES',
          content: `Sibbald and colleagues proposed two mnemonics that separate superficial critical colonisation or local infection from deep and surrounding infection.

| NERDS (superficial; treat topically) | STONEES (deep or surrounding; treat systemically) |
|---|---|
| Non-healing wound | Size bigger |
| Exudate increased | Temperature raised (periwound, measured or felt) |
| Red, friable granulation that bleeds easily | Os: probes to or exposes bone |
| Debris (yellow or black necrotic tissue) | New areas of breakdown or satellite lesions |
| Smell (unpleasant odour) | Exudate increased |
| | Erythema and/or oedema extending beyond the wound edge (cellulitis) |
| | Smell |

Three or more NERDS signs suggest superficial bacterial damage, managed with cleansing, debridement and topical antimicrobials. Three or more STONEES signs suggest deep or surrounding infection that needs systemic antibiotics as well. Signs may be blunted in the immunosuppressed, the diabetic, the malnourished, the elderly and the ischaemic, in whom pain, increased exudate or simple failure to heal may be the only clue.

**Diabetic foot infection** is classified by the IWGDF/IDSA system as uninfected, mild (skin and subcutaneous tissue, erythema up to 2 cm), moderate (erythema over 2 cm or deeper structures, no systemic signs), or severe (with systemic inflammatory response); osteomyelitis is recorded separately. The grade decides the route of antibiotics and the need for admission and surgery.`,
        },
        {
          title: 'Wound sampling and its interpretation',
          content: `Swabbing every wound is wasteful and misleading, because every chronic wound grows bacteria. Take a sample only when there are clinical signs of infection or the wound is deteriorating, and treat the patient, not the swab result.

- **Deep tissue biopsy** (after cleansing and debridement) is the most reliable sample.
- **Bone biopsy** (percutaneous or at surgery) for suspected osteomyelitis, sent for culture and histology.
- **Swab by the Levine technique** if tissue cannot be obtained: cleanse the wound with saline, remove slough, then rotate the swab over a 1 cm² area of viable tissue with enough pressure to express fluid. Do not swab pus, slough or dry eschar.
- **Blood cultures** if there are systemic signs.
- **Special tests** when a specific infection is suspected: IS2404 PCR for Buruli ulcer, GeneXpert and mycobacterial culture for tuberculosis, fungal culture and histology for mycetoma or deep mycoses.

Interpretation: a heavy growth of Staphylococcus aureus or beta-haemolytic streptococci in a clinically infected wound is significant; a mixed growth of skin flora or coliforms from a superficial swab of a clean-looking wound usually is not. Pseudomonas aeruginosa causes green exudate and a characteristic sweet odour and often signals biofilm; it is common in moist, long-standing wounds and in burns.`,
        },
        {
          title: 'Cleansing, antiseptics and antimicrobial dressings',
          content: `**Cleansing** at every dressing change removes loose debris, exudate and planktonic bacteria. Normal saline or potable (drinkable) tap water are acceptable for most chronic wounds; Cochrane reviews have found no evidence that tap water increases infection compared with saline. Antiseptic cleansing solutions containing surfactants (for example PHMB with betaine, or hypochlorous acid and super-oxidised solutions) are used when biofilm or infection is suspected. Clean the periwound skin as well, out to about 10–20 cm, removing scale and dead skin.

| Agent | Forms | Mode of action and uses | Cautions |
|---|---|---|---|
| Iodine (povidone-iodine, cadexomer iodine) | Solution, ointment, cadexomer paste or powder | Broad spectrum, active against biofilm; cadexomer absorbs exudate and releases iodine slowly | Thyroid disease, pregnancy and lactation, neonates, iodine allergy, large wounds (absorption) |
| Silver | Alginates, foams, hydrofibres, silver sulfadiazine 1% cream | Silver ions bind bacterial membranes, enzymes and DNA; broad spectrum | Cost; avoid prolonged use without review; silver sulfadiazine forms a pseudoeschar |
| Medical-grade honey | Gels, impregnated dressings | Osmotic, low pH, hydrogen peroxide (and methylglyoxal in Leptospermum honey); antibacterial and desloughing | Use sterile medical-grade products; may sting; monitor glucose in diabetes in very large wounds |
| PHMB (polyhexanide) | Solutions, gels, impregnated gauze and foam | Disrupts bacterial membranes; low toxicity; often combined with betaine | Rare hypersensitivity |
| Hypochlorous acid and sodium hypochlorite | Super-oxidised solutions; dilute hypochlorite (Dakin's) | Rapid broad-spectrum killing | Dilute hypochlorite is cytotoxic at higher strengths; use only short-term |
| Acetic acid | 1–5% solution | Lowers pH; effective against Pseudomonas | Stinging; short courses |
| Octenidine | Solutions, gels | Broad spectrum, low toxicity | Avoid instillation into deep cavities under pressure |
| Dialkylcarbamoyl chloride (DACC) | Coated dressings | Binds bacteria hydrophobically; no active agent released | Do not combine with creams that coat the surface |

**The two-week challenge.** International consensus on the use of antimicrobial dressings (notably for silver, 2012) recommends a trial of about two weeks. If the wound improves and the signs of infection resolve, stop the antimicrobial and return to a standard dressing. If there is improvement but signs persist, continue with review. If there is no improvement, reassess the patient and the cause, and consider a different antimicrobial or systemic therapy. Antimicrobial dressings are not intended for indefinite use.`,
        },
        {
          title: 'Systemic antibiotics and non-infective inflammation',
          content: `Systemic antibiotics are indicated for **spreading infection, systemic infection, osteomyelitis**, infection in an immunocompromised host or around an exposed prosthesis, and for **moderate or severe diabetic foot infection**. They are not indicated for colonisation or for a positive swab from a clinically uninfected wound; inappropriate use drives resistance, causes adverse effects and does nothing to biofilm.

Principles:

- Start empirically according to the likely organism, severity and the local antibiogram, then narrow the spectrum according to tissue culture results.
- Gram-positive cocci (Staphylococcus aureus, streptococci) dominate acute and mild infections; chronic, previously treated and diabetic wounds are often polymicrobial with Gram-negative bacilli and anaerobes.
- For uncomplicated cellulitis around a wound, flucloxacillin (for example 500 mg–1 g orally every 6 hours) is a standard choice where MRSA is not suspected; clindamycin or a macrolide in penicillin allergy. Antibiotic choices and doses for severe and diabetic foot infection differ between guidelines and must follow local protocol.
- Duration: about 1–2 weeks for most soft tissue infections; longer (often about 6 weeks) for osteomyelitis treated without complete resection of infected bone.
- **Source control is surgical.** Antibiotics cannot sterilise an abscess, wet gangrene or necrotising infection; these need urgent debridement.

**Non-infective inflammation** is part of the I of TIME, which is why the letter is often written as infection and inflammation. Pyoderma gangrenosum, vasculitic ulcers, rheumatoid ulcers and some ulcers of connective tissue disease need systemic corticosteroids or other immunosuppression under specialist care, and wound management that avoids trauma. Topical corticosteroids are used on the hypergranulation tissue and inflamed edge of some wounds, and on venous eczema around an ulcer.`,
        },
      ],
    },
    {
      title: 'M – Moisture balance',
      content: `**The problem.** A wound that is too dry (desiccation) or too wet (excess exudate with maceration of the edge and periwound skin).

**The biology.** Keratinocytes migrate across a moist, viable surface. In a dry wound a scab forms and the epithelium must burrow beneath it through the deeper, viable dermis, which is slower; desiccation also kills superficial cells and deepens the wound. Winter demonstrated in 1962, in partial-thickness wounds in domestic pigs, that wounds kept moist under a polythene film epithelialised about twice as fast as wounds left exposed to the air. A moist environment also retains growth factors and cytokines at the wound surface, supports autolytic debridement and reduces pain.

Too much moisture is equally harmful. Exudate from a chronic wound is rich in proteases (MMPs and elastase) and inflammatory cytokines. When it pools in the wound or leaks onto the skin, it degrades new matrix and growth factors, macerates the edge so that it turns white, soft and wrinkled, erodes the periwound skin (moisture-associated skin damage), and spreads the wound. Excess exudate also leaks through dressings, soils clothing, smells and damages quality of life, and frequent dressing changes cool the wound and disturb healing.

**The action.** Hydrate the dry wound, absorb or remove fluid from the wet wound, protect the periwound skin, and above all treat the cause of excess exudate.

**The outcome.** A moist, but not wet, wound bed with healthy, intact periwound skin, and dressings that need changing no more often than their design intends.`,
      subsections: [
        {
          title: 'Assessing exudate and periwound skin',
          content: `Record the amount, type, colour, consistency and odour of exudate, the state of the periwound skin, and how often the dressing is saturated.

| Exudate type | Appearance | Usual meaning |
|---|---|---|
| Serous | Clear, amber, thin | Normal in inflammation; high volume in venous and lymphatic oedema |
| Serosanguinous | Pink, thin | Small capillary damage; common after debridement |
| Sanguinous (haemoserous) | Red | Trauma to granulation tissue; friable infected granulation; malignancy |
| Fibrinous | Cloudy, with strands | Inflammation, fibrin |
| Purulent | Thick, yellow, grey or green, often malodorous | Infection; green with sweet odour suggests Pseudomonas |
| Seropurulent | Cloudy, yellow or tan | Impending or early infection |

A practical grading of amount is **none, scant (low), moderate or copious (high)**, judged by how much of the dressing is wet at change and how often it must be changed. A sudden increase in exudate is a sign of infection or of an untreated cause such as worsening oedema.

**Periwound skin:** maceration (white, soggy, wrinkled skin at the edge) indicates excess moisture; excoriation and erythema of the surrounding skin suggest irritant dermatitis from exudate or adhesive trauma; scaling, itching and eczema around a venous ulcer suggest venous (stasis) dermatitis or contact allergy to a dressing or topical agent. Dryness and fissuring of the surrounding skin are common in neuropathic feet.`,
        },
        {
          title: 'Dressing classes and their uses',
          content: `| Dressing class | Moisture action | Best for | Avoid or caution |
|---|---|---|---|
| Hydrogels | Donate moisture | Dry wounds, dry slough and eschar (autolysis), painful dry wounds | Heavily exuding wounds; maceration |
| Hydrocolloids | Retain moisture, mild absorption, occlusive | Low-exudate wounds, autolysis, pressure injury on low-risk sites | Infected wounds, heavy exudate, fragile skin, ischaemic wounds |
| Films (semipermeable) | Retain moisture; allow vapour exchange | Superficial wounds, secondary dressing, donor sites | Exuding wounds, fragile skin |
| Alginates | Absorb exudate, form a gel; haemostatic | Moderate to heavy exudate, cavities, after sharp debridement | Dry wounds (adhere and dry the bed) |
| Hydrofibres (carboxymethylcellulose) | Absorb and lock exudate vertically, limit lateral spread | Moderate to heavy exudate, protect edges from maceration | Dry wounds |
| Foams | Absorb, insulate, cushion | Moderate to heavy exudate, under compression, over prominences | Dry wounds |
| Superabsorbent polymers | Absorb and retain large volumes | Copious exudate, lymphorrhoea | Dry wounds |
| Non-adherent contact layers (silicone, paraffin gauze) | Protect bed; let exudate pass to secondary dressing | Fragile granulation, skin grafts, donor sites, painful wounds | Paraffin gauze may dry and adhere if not changed |
| Negative pressure wound therapy | Removes exudate, reduces oedema, contracts wound | Large exuding wounds, cavity wounds, graft fixation | See NPWT subsection |

No single dressing class has been proven superior for healing chronic wounds; dressings are chosen for the moisture state, the depth, the bioburden, the periwound skin, pain, the frequency of change that is practical, and cost. The dressing must be changed as the wound changes: a hydrogel used on a dry sloughy wound becomes inappropriate once the wound starts to exude.`,
        },
        {
          title: 'Treating the cause of excess exudate',
          content: `Dressings manage exudate; they do not stop it. Persistent copious exudate usually has a cause that must be treated:

- **Venous hypertension and oedema:** compression therapy (multilayer bandage systems or two-layer kits, inelastic short-stretch bandages, or compression hosiery once healed) after ABPI confirms adequate perfusion, together with leg elevation and calf muscle exercise. Compression is the single most effective treatment for venous ulcer exudate and for healing.
- **Lymphoedema:** compression, manual lymphatic drainage, skin care.
- **Infection or biofilm:** I of TIME.
- **Systemic causes:** heart failure, hypoalbuminaemia, renal failure and liver disease all increase oedema and exudate.
- **Dependency:** patients who sit with legs down all day, or who sleep in a chair because of breathlessness or habit; advise elevation above the level of the heart for periods during the day.
- **Malignancy:** fungating wounds produce heavy, malodorous exudate; palliative management with absorbent dressings, charcoal layers and topical metronidazole for odour.`,
        },
        {
          title: 'Negative pressure wound therapy',
          content: `**Negative pressure wound therapy** (NPWT) applies sub-atmospheric pressure to the wound through a foam or gauze filler under an occlusive film connected to a suction source and canister. A commonly used setting is about −125 mmHg continuous, with lower pressures (about −80 mmHg) or intermittent modes used for painful, ischaemic or fragile wounds.

**Mechanisms:** removal of exudate and proteases, reduction of interstitial oedema, macrodeformation (drawing the wound edges together), microdeformation of cells that stimulates proliferation and angiogenesis, increased local blood flow at the margins, and a closed, moist environment.

**Indications:** large or deep exuding wounds, open abdomen (with specialised systems), traumatic wounds and open fractures awaiting cover, diabetic foot wounds after debridement and amputation, pressure injuries after debridement, sternal and other dehisced surgical wounds, fixation of skin grafts, and closed incision management in high-risk surgery.

**Contraindications:** untreated osteomyelitis, malignancy in the wound, necrotic tissue with eschar not debrided, exposed blood vessels, anastomoses, organs or nerves without a protective layer, non-enteric unexplored fistulae. **Cautions:** active bleeding or anticoagulation, difficult haemostasis, wounds near major vessels, and ischaemic limbs.

Improvised NPWT systems built from sterile foam or gauze, a perforated drain tube, adhesive film and wall or portable suction have been reported from several Nigerian and other low-resource centres where commercial devices are unaffordable. They need meticulous seal checks and a regulated, monitored pressure source, because an unmonitored leak means no therapy and an uncontrolled high-pressure source can cause bleeding and tissue injury.`,
        },
      ],
    },
    {
      title: 'E – Epithelial (edge) advancement',
      content: `**The problem.** The wound edge is not advancing: it is static, thickened, callused, rolled under (epibole), undermined, macerated, or the wound has stopped shrinking despite correction of T, I and M.

**The biology.** Healing ends with re-epithelialisation: keratinocytes at the edge and in adnexal remnants loosen their attachments, migrate across the provisional matrix, proliferate behind the migrating front and re-establish the basement membrane. Migration needs a moist, viable, matrix-rich surface, intact signalling, and cells that are capable of responding. In chronic wounds the edge keratinocytes may be non-migratory and hyperproliferative, the fibroblasts senescent and unresponsive to growth factors, and the matrix degraded by proteases. The edge may roll over so that the epidermis covers the cut dermal margin, after which migration effectively stops. Undermining means that the visible edge is unsupported by underlying tissue.

**The action.** Reassess the whole cycle and the cause; refashion the edge; biopsy a static or abnormal edge; consider adjunctive and advanced therapies; and consider surgical closure.

**The outcome.** An advancing, flat, pink epithelial edge, a measurably shrinking wound, and eventually complete epithelialisation or successful closure.`,
      subsections: [
        {
          title: 'Assessing the edge',
          content: `| Edge feature | Description | Usual meaning and action |
|---|---|---|
| Flat, attached, pink, advancing | Edge merges with wound bed; epithelial rim visible | Healing; continue current plan |
| Rolled (epibole) | Epidermis curled over the dermal edge, smooth and rounded | Stalled; excise or curette the rolled edge |
| Hyperkeratotic or callused | Thick, white or yellow rim, especially on the plantar foot | Neuropathic pressure; pare callus, offload |
| Macerated | White, soft, wrinkled | Excess moisture; improve absorption, protect skin |
| Undermined | Edge overhangs a cavity; probe passes beneath | Shear, infection or tunnelling; debride or deroof, fill cavity |
| Punched out | Sharp, vertical edge | Arterial ulcer or vasculitis; check perfusion |
| Sloping | Shelving, bluish edge | Healing venous or traumatic ulcer |
| Raised, everted, pearly or nodular | Edge rolled outward or beaded | Suspect malignancy (squamous cell carcinoma, basal cell carcinoma); biopsy |
| Violaceous, undermined, rapidly enlarging, very painful | Purple overhanging edge | Pyoderma gangrenosum; biopsy and avoid sharp debridement |

Any ulcer edge that is raised, everted, nodular, bleeding easily or rolled outwards, and any wound that fails to progress after about 12 weeks of correct treatment, should be biopsied to exclude malignancy. In Nigerian practice, Marjolin's ulcer (squamous cell carcinoma arising in a chronic ulcer or burn scar) is a well-recognised and often late-presenting cause of a non-healing wound.`,
        },
        {
          title: 'Measuring progress: the 4-week rule',
          content: `The E of TIME depends on measurement. Without measurement the clinician cannot tell whether the edge is advancing.

**Methods:**
- **Length by width** of the greatest dimensions at right angles: simple, but overestimates area by about a quarter to a half because wounds are not rectangular.
- **Tracing** on sterile acetate film and counting squares or calculating area: more accurate; the tracings form a record.
- **Standardised photography** with a ruler and the patient identifier in the frame, at the same distance and angle at each visit.
- **Digital planimetry** and smartphone applications where available.
- **Depth** with a sterile probe at the deepest point, and the extent of undermining and tunnelling using the clock face (12 o'clock towards the head).

**Percentage area reduction (PAR)** = (initial area minus current area) divided by initial area, multiplied by 100.

Prospective studies of diabetic foot ulcers (Sheehan and colleagues, 2003) and of venous ulcers showed that the percentage reduction in area over the first four weeks of good care is a strong predictor of healing by twelve weeks. A reduction of less than about **40–50% over four weeks** identifies a wound that is unlikely to heal with the current plan. At that point the clinician should reassess the diagnosis, the cause, adherence (compression, offloading), the patient factors and each letter of TIME, and consider biopsy and advanced or surgical therapies, rather than continuing the same dressing for months.`,
        },
        {
          title: 'Edge refashioning and surgical closure',
          content: `**Refashioning the edge** is the simplest edge therapy. Using a scalpel or curette, the clinician excises rolled, callused, devitalised or macerated edge tissue back to a bleeding, healthy margin, deroofs undermining, and removes hyperkeratosis from the surrounding skin. This converts a stalled chronic edge into a fresh acute edge and is one of the four steps of the wound hygiene protocol. Callus around a neuropathic ulcer must be pared regularly, because callus raises plantar pressure and hides undermining and haematoma.

**Surgical closure** should be considered as soon as the wound bed is prepared, instead of waiting for slow secondary healing:

| Technique | Indication | Requirement |
|---|---|---|
| Delayed primary closure | Clean wounds after contamination is controlled | Tension-free approximation |
| Split-thickness skin graft | Large granulating wounds with healthy bed | Vascular bed, low bacterial burden, no exposed bare bone or tendon without paratenon |
| Pinch or punch grafts | Small chronic ulcers (for example venous) | Simple, can be done under local anaesthesia |
| Meshed graft | Exuding wounds; large areas | Allows drainage and expansion |
| Local flap | Exposed bone, tendon, joint; pressure injuries | Healthy local tissue, control of cause (pressure) |
| Regional or free flap | Large defects with exposed structures | Specialist plastic surgery, adequate recipient vessels |

Skin graft take requires a well-vascularised bed, absence of beta-haemolytic streptococci and heavy bacterial load, haemostasis, immobilisation (a tie-over bolster or NPWT), and correction of oedema. A graft placed on a wound that has not been prepared by TIME will fail.`,
        },
        {
          title: 'Adjunctive and advanced therapies',
          content: `When a well-prepared wound with a corrected cause still fails to progress, adjunctive therapies may restart healing. Their evidence varies and most are expensive and scarcely available in Nigeria, so they are reserved for selected cases.

| Therapy | Rationale | Evidence and use |
|---|---|---|
| Topical growth factors | Replace degraded factors; recombinant PDGF-BB (becaplermin) gel | Evidence for neuropathic diabetic foot ulcers; cost and availability limit use |
| Platelet-rich plasma and autologous platelet gels | Concentrated autologous growth factors | Mixed evidence; feasible locally with a centrifuge |
| Skin substitutes and dermal matrices | Acellular or cellular scaffolds and living cells | Evidence in diabetic and venous ulcers; expensive |
| Cultured epidermal autografts | Keratinocyte sheets | Burns; specialist centres |
| NPWT | Macro- and microdeformation, granulation | Diabetic foot and complex wounds |
| Electrical stimulation | Mimics endogenous wound currents, galvanotaxis of cells | Some evidence in pressure and venous ulcers |
| Hyperbaric oxygen therapy | Raises tissue oxygen, supports angiogenesis and leucocyte killing | Selected ischaemic diabetic foot ulcers; trial results conflict; limited availability |
| Topical oxygen | Local oxygen delivery | Emerging evidence in diabetic foot ulcers |
| Protease-modulating matrices | Bind and inactivate excess MMPs | Used in stalled wounds; evidence modest |
| Low-frequency ultrasound | Debridement, biofilm disruption, stimulation | Adjunct in venous and diabetic wounds |

Advanced therapies should never be used to bypass T, I and M or treatment of the cause: a growth factor applied to a sloughy, infected, wet wound under uncorrected venous hypertension will simply be degraded.`,
        },
      ],
    },
    {
      title: 'The TIME clinical decision support tool',
      content: `TIME was originally a framework for thinking about the wound bed. Over time it became clear that clinicians, particularly non-specialists, were using TIME mainly to choose dressings and were neglecting the patient, the cause and the evaluation of outcome. In 2019 Moore and colleagues, on behalf of an international group, published an updated **TIME clinical decision support tool** (TIME CDST) in the Journal of Wound Care, designed to embed TIME in a holistic, structured pathway that generalists can follow. The tool is built on five steps, remembered as **ABCDE**.`,
      subsections: [
        {
          title: 'The ABCDE steps of the TIME CDST',
          content: `| Step | Meaning | What it includes |
|---|---|---|
| A | Assess the patient, their wellbeing and their wound | History, comorbidities, medication, nutrition, pain, psychosocial factors, cause and duration of the wound, wound measurements |
| B | Bring in a multidisciplinary team and informal carers | Referral to vascular, diabetic, plastic surgery, tissue viability, dietetic and podiatry services; involve the patient and family to promote holistic patient care |
| C | Control and treat the underlying barriers | Compression, offloading, revascularisation, glycaemic control, nutrition, management of comorbidities |
| D | Decide on appropriate treatment | Apply TIME to the wound bed and periwound skin: T, I, M and E, choosing interventions and dressings |
| E | Evaluate and reassess the treatment and goals | Set a date for review, measure progress, and change the plan if the wound is not improving |

The A, B and C steps all come before D. In other words, the TIME letters themselves are only the fourth of five steps; the CDST makes the point that assessment of the patient, team working and treatment of the cause are as important as the dressing.`,
        },
        {
          title: 'Using the tool at the bedside',
          content: `A practical sequence derived from the CDST, suitable for a ward round or a dressing clinic, is:

1. Confirm the diagnosis and cause of the wound, and ask whether it is healable, maintenance or non-healable.
2. Record patient factors that need correcting today: blood glucose, haemoglobin, nutrition, pain, oedema, smoking, drugs.
3. Decide who else must be involved and refer.
4. Treat the cause: compression, offloading, revascularisation, pressure relief.
5. Work through T, I, M and E, and record the dominant barrier at this visit.
6. Choose one intervention for each barrier present and record the expected outcome.
7. Protect the periwound skin.
8. Measure the wound and set the review date, usually about two weeks for a change of dressing strategy and four weeks for the percentage area reduction check.
9. At review, evaluate against the goal and either continue, step down (for example stop an antimicrobial), or step up (biopsy, refer, advanced therapy, surgery).

The CDST is deliberately simple, so that it can be laminated on a dressing trolley or built into an electronic record. At UNTH it maps directly onto the wound assessment chart: tissue types and percentages (T), infection signs (I), exudate and periwound skin (M), edge and measurements (E), and the plan and review date (Evaluate).`,
        },
      ],
    },
    {
      title: 'Extensions of TIME: TIMERS, DIME and wound hygiene',
      content: `Since 2003 several groups have extended or adapted TIME. Examiners expect a candidate to name them and to state what each adds. None replaces the four core principles; each reinforces a part of the framework that was being neglected in practice.`,
      subsections: [
        {
          title: 'TIMERS',
          content: `**TIMERS** was proposed by Atkin and colleagues in 2019, in a Journal of Wound Care supplement titled "Implementing TIMERS: the race against hard-to-heal wounds". It keeps the four TIME letters and adds two:

- **R: Regeneration and repair of tissue.** When a wound is not progressing after the TIME barriers have been addressed (commonly judged at about four weeks), consider therapies that actively stimulate repair: skin substitutes, growth factors, platelet-rich plasma, NPWT, electrical stimulation, oxygen therapies, and surgical closure.
- **S: Social and patient-related factors.** Patient understanding, adherence, pain, quality of life, psychological wellbeing, social support, finances and access to care. These determine whether any plan is actually carried out.

In Nigeria the S of TIMERS often decides the outcome: a patient who cannot afford dressings or transport to the clinic, or who has been told that a wound is spiritual in origin, will not adhere to compression or offloading however good the plan. Discussing cost, involving the family and teaching home care are therefore clinical interventions in their own right.`,
        },
        {
          title: 'DIME and healability',
          content: `**DIME** was described by Sibbald and colleagues in their 2011 update of wound bed preparation. It replaces T with **D for Debridement**, keeping Infection or inflammation, Moisture and Edge. Its principal contribution was not the change of letter but the explicit link to **healability**: before applying DIME, the clinician decides whether the wound is healable, maintenance or non-healable, and the intensity of each letter is adjusted.

| DIME letter | Healable wound | Maintenance or non-healable wound |
|---|---|---|
| D | Active sharp or surgical debridement to bleeding tissue | Conservative removal of slough only; avoid sharp debridement in ischaemia |
| I | Topical and systemic treatment as needed | Topical antiseptics to reduce bacterial burden and odour; povidone-iodine paint for dry stable eschar |
| M | Moist interactive dressings | Moisture reduction and odour control are often preferred |
| E | Edge stimulation, advanced therapies, grafts | Not a priority; aim is comfort and stability |`,
        },
        {
          title: 'Wound hygiene',
          content: `The **wound hygiene** consensus (Murphy and colleagues, 2020) is an anti-biofilm strategy built on the observation that biofilm reforms quickly after it is disrupted. It recommends four actions at every dressing change, for every hard-to-heal wound, from the first presentation:

1. **Cleanse** the wound bed and the periwound skin, using an antiseptic surfactant solution where biofilm or infection is suspected.
2. **Debride** the wound bed, removing slough, debris and suspected biofilm by whatever method is safely available.
3. **Refashion the edges**, removing dead, callused or rolled skin so that the edge can advance.
4. **Dress** the wound with an appropriate dressing, often an antimicrobial dressing where infection or biofilm is suspected.

Wound hygiene is in effect T, I and E carried out in a routine, repeated way at every change, rather than reserved for a specialist. A later consensus (2022) extended it with a step-up and step-down approach to antimicrobials and guidance on when to escalate.`,
        },
        {
          title: 'Comparison of the frameworks',
          content: `| Framework | Year | Focus | Distinctive feature |
|---|---|---|---|
| TIME | 2003 | Wound bed barriers | Links molecular abnormalities to bedside actions |
| Extended TIME (Leaper) | 2012 | Ten-year evidence review | Biofilm, holistic assessment, TIME reaffirmed |
| DIME | 2011 | Wound bed in context of healability | Debridement intensity adjusted to whether the wound can heal |
| TIME CDST | 2019 | Whole patient pathway | ABCDE: assess, bring in team, control cause, decide, evaluate |
| TIMERS | 2019 | Hard-to-heal wounds | Adds Regeneration/repair and Social factors |
| Wound hygiene | 2020 | Biofilm | Cleanse, debride, refashion edges, dress at every change |

In an examination answer, describe TIME fully, then state that it has been extended by TIMERS and incorporated into the TIME CDST, that DIME emphasises healability, and that wound hygiene operationalises the anti-biofilm parts of T, I and E.`,
        },
      ],
    },
    {
      title: 'TIME applied to common chronic wounds',
      content: `TIME is universal, but its emphasis changes with the cause of the wound. The table below summarises how each letter is applied to the wounds most often seen on the plastic surgery, general surgery and medical wards at UNTH.`,
      subsections: [
        {
          title: 'Emphasis of TIME by wound type',
          content: `| Wound | Treat the cause | T | I | M | E |
|---|---|---|---|---|---|
| Venous leg ulcer | Compression after ABPI; venous surgery | Sharp or autolytic removal of slough | Treat cellulitis; topical antimicrobial for local infection | Often heavy exudate; absorbent dressings under compression | Refashion edge; pinch or split-skin graft; compression hosiery after healing |
| Diabetic foot ulcer | Offloading, glycaemic control, revascularisation | Aggressive sharp debridement of callus and necrosis if perfused | IWGDF/IDSA grading; probe to bone; tissue or bone culture | Moist, avoid maceration between toes | Pare callus every 1–2 weeks; PAR at 4 weeks; NPWT; grafts and flaps |
| Arterial ulcer | Revascularisation first | Leave dry stable eschar until revascularised | Low threshold for systemic antibiotics | Keep dry eschar dry; avoid occlusion | Healing depends on perfusion |
| Pressure injury | Repositioning, support surface, nutrition | Surgical debridement of necrosis except stable heel eschar | Osteomyelitis under sacral and ischial ulcers | Absorbent dressings; NPWT for cavities | Flap reconstruction for deep ulcers in suitable patients |
| Sickle cell ulcer | Treat anaemia; haematology; compression if perfused | Gentle debridement; very painful | Topical antiseptics | Moist dressings | Grafts often fail; recurrence common |
| Burn wound | Resuscitation, nutrition | Early excision of deep burns | Topical antimicrobials (silver sulfadiazine, honey) | Moist environment for partial-thickness | Grafting of deep burns; scar management |
| Malignant or fungating wound | Oncological treatment | Minimal; avoid bleeding | Topical metronidazole for odour | Absorbent, odour-controlling dressings | Not the goal; palliative |`,
        },
        {
          title: 'Wounds where TIME must be modified',
          content: `- **Pyoderma gangrenosum:** sharp debridement causes pathergy. Control inflammation (I) with systemic corticosteroids or other immunosuppression; use gentle autolytic debridement and non-adherent dressings.
- **Ischaemic wounds:** T is postponed until perfusion is restored; M means keeping dry eschar dry; I is aggressive because infection in an ischaemic limb progresses rapidly.
- **Buruli ulcer:** the cause is Mycobacterium ulcerans; WHO-recommended combination antibiotic therapy for eight weeks is the primary treatment, with surgical debridement and grafting reserved for selected lesions; TIME then guides wound care alongside physiotherapy to prevent contractures.
- **Marjolin's ulcer and other malignant ulcers:** biopsy, then wide excision with appropriate margins and reconstruction; TIME is not a substitute.
- **Radiation ulcers:** poorly vascularised bed (deficient tissue); excision of irradiated tissue and vascularised flap cover are often needed.
- **Wounds over exposed hardware or bone:** T includes removal of infected hardware or sequestra; E usually requires flap cover rather than secondary healing.`,
        },
      ],
    },
    {
      title: 'Worked case examples',
      content: `The following cases show how to work through TIME at the bedside. In each, the cause and the patient come first, then each letter is assessed, the dominant barrier identified and a plan made with an expected outcome and a review date.`,
      subsections: [
        {
          title: 'Case 1: sloughy venous leg ulcer',
          content: `A 58-year-old market trader has had an ulcer above the medial malleolus for five months. There is haemosiderin staining and lipodermatosclerosis. The ulcer measures 6 by 4 cm, is 70% yellow slough and 30% red granulation, and has heavy serous exudate with macerated edges. The ankle–brachial pressure index is 0.95. There is no cellulitis.

- **Cause:** venous hypertension. Plan compression after confirming ABPI; arrange duplex ultrasound for possible superficial venous intervention.
- **T:** slough is the dominant barrier. Conservative sharp debridement under topical anaesthetic, then a monofilament pad or autolytic action between visits.
- **I:** no NERDS or STONEES signs beyond debris; cleanse with saline or tap water; no antibiotics.
- **M:** heavy exudate; a superabsorbent or foam dressing under compression, with a barrier film to the macerated edge. The exudate should fall within one to two weeks of compression.
- **E:** refashion edge once slough is cleared; measure by tracing; expect at least 40% area reduction at four weeks; consider pinch or split-skin graft once the bed is red.

**Expected outcome:** a clean granulating ulcer within about two weeks, exudate reduced, and progressive shrinkage. Compression hosiery for life after healing to prevent recurrence.`,
        },
        {
          title: 'Case 2: infected neuropathic diabetic foot ulcer',
          content: `A 62-year-old man with type 2 diabetes (HbA1c 11%) presents with an ulcer under the first metatarsal head. It is surrounded by thick callus, has purulent discharge, and erythema extends 4 cm onto the dorsum. The probe touches bone. Foot pulses are palpable; he is afebrile with a normal heart rate.

- **Cause:** neuropathy with plantar pressure, poor glycaemic control. Admit, optimise glucose with insulin, plan offloading.
- **I:** this is a moderate diabetic foot infection (erythema more than 2 cm, deep tissue involvement, no systemic signs) with probable osteomyelitis. Take deep tissue and bone specimens, start empirical systemic antibiotics per local protocol, X-ray the foot and consider MRI where available.
- **T:** surgical debridement in theatre of callus, necrotic tissue, and infected bone, with specimens for culture and histology.
- **M:** after debridement, moderate exudate; alginate or foam, or NPWT once infection is controlled.
- **E:** pare callus every 1–2 weeks; offloading with a total contact cast or removable walker once infection is controlled; measure area; if under about 50% reduction at four weeks despite offloading, reassess perfusion and consider advanced therapies or surgical closure.

**Expected outcome:** control of infection within days to a week, a clean bed, then steady shrinkage with offloading. Without offloading the ulcer will not heal, however good the dressing.`,
        },
        {
          title: 'Case 3: static ulcer with a rolled edge',
          content: `A 45-year-old woman has a 3 cm post-traumatic ulcer on the shin that has been dressed for 14 weeks. The bed is red and granulating, exudate is low and there are no signs of infection, but the area has not changed in the last six weeks. The edge is smooth, rounded and slightly raised.

- **Cause:** trauma; check ABPI (normal), haemoglobin and nutrition.
- **T, I, M:** apparently corrected. The dominant barrier is **E**.
- **Assessment of the edge:** rolled edge (epibole). Because the wound has been static for more than 12 weeks and the edge is raised, take a punch or incisional biopsy from the edge to exclude squamous cell carcinoma.
- **Action:** if benign, excise the rolled edge back to bleeding tissue and either allow the refreshed edge to advance or close with a split-thickness skin graft. Consider occult biofilm (wound hygiene with an antiseptic cleanser for two weeks).

**Teaching point:** a red, clean wound that is not shrinking is not a dressing problem; it is an edge problem or a diagnosis problem.`,
        },
        {
          title: 'Case 4: dry heel eschar in an ischaemic leg',
          content: `An 80-year-old woman with long-standing hypertension and diabetes has a dry black eschar on the heel after a hospital admission. Foot pulses are absent and the ABPI cannot be measured reliably because the vessels are incompressible. There is no erythema, fluctuance or discharge.

- **Cause:** pressure on an ischaemic limb. Offload the heel completely with a pillow under the calf or a heel offloading device; refer to vascular surgery for arterial imaging.
- **T:** do **not** debride a dry, stable eschar in an ischaemic limb. It acts as a natural cover.
- **I:** paint the eschar with povidone-iodine to keep it dry and reduce bacterial load; inspect daily for signs of infection.
- **M:** keep dry; avoid occlusive hydrocolloid or hydrogel, which would soften the eschar and invite infection.
- **E:** not the goal until perfusion is improved.

**Escalation:** if the eschar becomes boggy or fluctuant, or cellulitis develops, the wound has become an emergency and needs urgent debridement and antibiotics, with vascular input. If revascularisation is possible, debridement follows it.`,
        },
        {
          title: 'Case 5: dry sloughy pressure injury',
          content: `A 30-year-old man with a spinal cord injury has a sacral pressure injury with dry, adherent yellow-brown slough, minimal exudate and no surrounding erythema. He is on a pressure-relieving mattress and two-hourly turns, and his nutrition has been reviewed.

- **Cause:** pressure and shear; continue repositioning, check the support surface and seating, manage continence to avoid faecal contamination.
- **T:** the slough is dry and adherent. Options are sharp debridement in theatre or at the bedside (sensation is absent, but bleeding must be controlled), or autolytic debridement with a hydrogel under a secondary dressing.
- **M:** the wound is too dry: hydrogel adds moisture.
- **I:** watch for deep infection and osteomyelitis of the sacrum, particularly if the base becomes hard or the wound fails to progress.
- **E:** once clean, a deep pressure injury in a young, motivated patient is a candidate for flap reconstruction (for example a gluteal rotation or perforator flap), after which pressure-care education prevents recurrence.

**Teaching point:** the same tissue type (slough) can need moisture added (dry wound) or removed (wet wound); T and M are always assessed together.`,
        },
      ],
    },
    {
      title: 'Special patient groups',
      content: `TIME applies to every age group, but the biology of healing, the risks of particular agents and the practicalities of care differ.`,
      subsections: [
        {
          title: 'Children',
          content: `Children usually heal quickly because they have good perfusion and few comorbidities; when a child's wound becomes chronic, look for an unusual cause such as Buruli ulcer, sickle cell disease, osteomyelitis, malnutrition, non-accidental injury, immunodeficiency, or a traditional application.

- **T:** debridement under general anaesthesia or procedural sedation is often kinder than repeated bedside procedures; minimise painful dressing changes.
- **I:** avoid large-area povidone-iodine in neonates and infants because of iodine absorption and thyroid suppression; avoid silver sulfadiazine in neonates under two months (kernicterus risk) and in late pregnancy. Do not use raw, unsterilised honey in infants under one year because of the risk of botulism; only sterile medical-grade honey products should be used.
- **M:** non-adherent silicone contact layers and atraumatic dressings reduce pain and fear.
- **E:** children's skin grafts take well; consider early grafting to reduce hospital stay. Plan for growth: contractures across joints need splinting and later release.
- **S:** involve the parents, address school absence and the cost of prolonged care.`,
        },
        {
          title: 'Older adults',
          content: `Older adults heal more slowly. Ageing skin has a thinner epidermis, flattened dermo-epidermal junction, reduced collagen and fewer fibroblasts, and slower inflammatory and proliferative responses. Comorbidities (diabetes, peripheral arterial disease, heart failure, chronic kidney disease) and polypharmacy are common.

- **Assess perfusion** in every leg wound; arterial and mixed disease are common.
- **Fragile skin:** avoid strong adhesives; use silicone dressings and tubular retention; skin tears are a risk at every dressing change.
- **Nutrition and hydration:** frequently impaired; screen and supplement.
- **Cognition and mobility:** affect adherence to offloading, compression and repositioning; involve carers.
- **Goals:** many older patients have maintenance or non-healable wounds; comfort, odour and exudate control may be the appropriate aims.`,
        },
        {
          title: 'Pregnancy and lactation',
          content: `Chronic wounds are uncommon in pregnancy, but caesarean wound infection and dehiscence, perineal wound breakdown, burns and diabetic foot ulcers in women with pre-existing diabetes are seen.

- **Iodine:** avoid prolonged or large-area povidone-iodine and cadexomer iodine in pregnancy and lactation because of fetal and neonatal thyroid effects.
- **Silver sulfadiazine:** avoid near term because of the theoretical risk of neonatal kernicterus.
- **Systemic antibiotics:** choose agents safe in pregnancy (penicillins and cephalosporins are generally preferred); avoid tetracyclines and, as a rule, fluoroquinolones.
- **NPWT:** widely used for complex caesarean wounds.
- **Positioning:** avoid prolonged supine positioning in late pregnancy for procedures; aortocaval compression.
- **Glycaemic control:** tight control in gestational and pre-existing diabetes benefits both the wound and the pregnancy.`,
        },
      ],
    },
    {
      title: 'TIME with locally available materials',
      content: `Most Nigerian patients pay for their own dressings, and many wounds are managed in general hospitals, primary health centres and at home. TIME does not require expensive products; it requires correct principles. The most important interventions (treating the cause, debridement, cleansing, compression, offloading, nutrition and surgical closure) are cheap or free compared with prolonged dressing.`,
      subsections: [
        {
          title: 'Low-cost options for each letter',
          content: `| Letter | Low-cost or locally available options | Notes |
|---|---|---|
| T | Sharp debridement with scalpel and forceps; theatre debridement; autolysis under moist saline or paraffin gauze; honey | Sharp debridement by a trained doctor or nurse is the most effective and cheapest method |
| I | Saline or boiled and cooled water for cleansing; povidone-iodine 10%; dilute hypochlorite (Dakin's) solution prepared by pharmacy; acetic acid 1–5% for Pseudomonas; honey; topical metronidazole for odour | Use antiseptics for limited periods, then review; avoid routine antibiotics |
| M | Paraffin gauze, gauze and cotton wool pads as secondary dressings; improvised NPWT with foam, drain and wall suction; crepe or locally made compression bandages | Change frequency adjusted to exudate; protect skin with petroleum jelly or zinc oxide paste |
| E | Edge refashioning with a scalpel; split-skin grafts with a hand-held knife; pinch grafts under local anaesthesia; local flaps | Grafting early shortens admission and is cheaper than months of dressing |

**Sugar and honey:** granulated sugar and honey have long been used in Nigerian hospitals for sloughy and infected wounds. Their osmotic and antibacterial effects are real; medical-grade honey has the best evidence. Food-grade honey is not sterile and may contain spores, and must never be used in infants.

**Dilute hypochlorite:** Dakin's solution and its diluted forms (commonly around 0.025% for chronic wound use, up to about 0.5% in the original preparation) are effective against a broad range of organisms; stronger solutions are cytotoxic. Any locally prepared solution should be made by pharmacy to a defined concentration, labelled, and used only for short courses.

**Eusol and hydrogen peroxide:** traditional in many units, but cytotoxic to granulation tissue and fibroblasts; most guidelines no longer recommend their routine use, and hydrogen peroxide should never be irrigated into closed cavities under pressure because of the risk of gas embolism.`,
        },
        {
          title: 'Harmful practices to recognise and stop',
          content: `Patients often arrive after weeks of treatment elsewhere. Ask specifically about what has been applied.

- **Traditional applications:** herbal pastes, leaves, cow dung, palm kernel oil mixtures, hot fomentation and caustic powders can cause chemical burns, tetanus, infection and malignant change in the long term. Remove all foreign material and debride.
- **Crushed antibiotic tablets and capsule powder** sprinkled on wounds: ineffective against biofilm, irritant, and drives resistance.
- **Repeated courses of oral antibiotics** for a colonised wound without debridement or treatment of the cause.
- **Tight, non-graduated bandages** on an ischaemic or untested leg, which can cause pressure necrosis.
- **Gentian violet on open wounds** for long periods: it stains, may be cytotoxic and obscures assessment.
- **Leaving the wound exposed to dry under the sun or a fan:** desiccation slows epithelialisation.

Tetanus immunisation status must be checked for every chronic wound; tetanus remains a real risk in Nigeria, particularly after traditional treatment.`,
        },
        {
          title: 'Organising a wound service',
          content: `- **A standard wound assessment chart** based on TIME, with tissue percentages, infection signs, exudate, edge, measurements and a review date.
- **Standardised photography** with consent, stored with the patient record, so that progress is visible to the whole team.
- **A limited formulary** of a few well-understood products (saline, povidone-iodine, a hydrogel, an alginate, a foam, paraffin gauze, a silver or honey dressing, compression bandages) is better than many products used without a plan.
- **Training** of nurses and junior doctors in conservative sharp debridement, ABPI measurement, compression bandaging, callus paring and improvised NPWT.
- **Multidisciplinary links** with diabetology, vascular surgery, haematology, dermatology, dietetics, physiotherapy, social work and community health workers, which together form the B of the TIME CDST.
- **Audit** of healing rates, time to healing, amputation rates and recurrence, which allows a unit to show improvement and argue for resources.`,
        },
      ],
    },
    {
      title: 'Complications, pitfalls and prognosis',
      content: `Applying TIME well prevents most of the complications of chronic wounds, but the framework can be misapplied. Recognising the failure modes is as important as knowing the letters.`,
      subsections: [
        {
          title: 'Complications of chronic wounds and their care',
          content: `| Complication | Cause | Prevention and management |
|---|---|---|
| Spreading infection, sepsis | Uncontrolled bioburden, missed abscess | Regular assessment for STONEES signs; early debridement; systemic antibiotics |
| Osteomyelitis | Exposed or probing bone | Probe to bone, imaging, bone biopsy, resection, prolonged antibiotics |
| Haemorrhage | Sharp debridement, fragile granulation, malignancy, NPWT over vessels | Haemostatic technique, alginates, protect vessels, correct coagulopathy |
| Pain | Debridement, adherent dressings, infection, ischaemia | Analgesia before procedures, atraumatic dressings, treat cause |
| Periwound dermatitis and maceration | Exudate, adhesive trauma, allergy | Barrier films, correct dressing absorbency, avoid sensitisers |
| Contact allergy | Lanolin, topical antibiotics (neomycin), fragrances, some adhesives | Patch testing when suspected; avoid sensitising topicals |
| Contractures | Wounds across joints, prolonged healing | Splinting, physiotherapy, early grafting |
| Marjolin's ulcer | Malignant change in long-standing ulcers and scars | Biopsy any non-healing or changing ulcer; excise |
| Amputation | Diabetic foot infection, ischaemia | Early multidisciplinary care, offloading, revascularisation |
| Recurrence | Persistent cause | Compression hosiery, footwear, pressure care, education |`,
        },
        {
          title: 'Common pitfalls in applying TIME',
          content: `- **Dressing-led care:** choosing a dressing without diagnosing the cause; the cause, not the dressing, decides healing.
- **Changing products every few days:** no plan is given a fair trial; set a goal and review at about two weeks.
- **Never changing products:** the same dressing for months on a static wound, ignoring the four-week rule.
- **Debriding dry eschar on an ischaemic foot:** turns a stable lesion into a wet, infected, enlarging wound.
- **Swabbing and treating colonisation with antibiotics:** promotes resistance and misses the real barrier.
- **Using antimicrobial dressings indefinitely:** apply the two-week challenge.
- **Ignoring the periwound skin:** maceration and dermatitis enlarge the wound.
- **Failing to biopsy:** a static, rolled or abnormal edge after about 12 weeks needs histology.
- **Ignoring the patient's priorities and costs:** the S of TIMERS; a plan the patient cannot afford will not be followed.

**Prognosis.** Most healable chronic wounds heal when the cause is corrected and TIME is applied systematically: venous ulcers under good compression, neuropathic diabetic foot ulcers with effective offloading, and pressure injuries with pressure relief and nutrition. Recurrence is common unless the cause is controlled for life. Poor prognostic factors include large area and long duration at presentation, failure of early area reduction, ischaemia, deep infection or osteomyelitis, poor nutrition and adherence, and unaddressed social barriers.`,
        },
      ],
    },
  ],
  keyPoints: [
    "TIME stands for Tissue management, Infection and inflammation control, Moisture balance and Epithelial (edge) advancement: the four barriers to healing and their remedies",
    "TIME was introduced by Schultz and an international advisory board in 2003 as a practical form of wound bed preparation and reviewed by Leaper and colleagues in 2012",
    "The chronic wound is stuck in inflammation: excess proteases, reduced TIMPs, degraded growth factors, senescent cells and biofilm",
    "Treat the cause and the patient first: compression, offloading, revascularisation, pressure relief, glucose control and nutrition",
    "Decide whether the wound is healable, maintenance or non-healable, because this sets the intensity of each letter",
    "T: debride non-viable tissue to a viable bed, but leave dry stable eschar on an ischaemic limb until perfusion is restored",
    "I: three or more NERDS signs suggest superficial infection (topical therapy); three or more STONEES signs suggest deep infection (add systemic antibiotics)",
    "Antimicrobial dressings get a two-week challenge, then stop, continue or change according to response",
    "M: hydrate the dry wound, absorb the wet one, protect the periwound skin and treat the cause of exudate",
    "E: refashion rolled or callused edges, biopsy a static or abnormal edge, and consider grafts, flaps and advanced therapies",
    "Less than about 40–50% area reduction after four weeks of good care predicts failure and demands a change of plan",
    "The TIME CDST (ABCDE) places TIME inside a holistic pathway; TIMERS adds Regeneration and Social factors; wound hygiene is cleanse, debride, refashion, dress",
  ],
  examTips: [
    "For each letter of TIME, structure the answer as clinical problem, pathophysiology, action and outcome; this mirrors the original 2003 table",
    "Always start by saying that the cause of the wound and patient factors must be treated before TIME is applied",
    "Name the extensions and what each adds: TIMERS (R and S), DIME (debridement and healability), TIME CDST (ABCDE), wound hygiene (four steps)",
    "Be able to list the methods of debridement with one indication and one contraindication for each",
    "Know the NERDS and STONEES mnemonics and the IWGDF/IDSA grades of diabetic foot infection",
    "Quote the ABPI thresholds for compression and the four-week area reduction rule as evidence-based decision points",
    "Mention biofilm and protease imbalance when asked why chronic wounds fail to heal",
  ],
  clinicalPearls: [
    "If a wound is not improving, go back to T: there is usually dead tissue or biofilm left behind",
    "A clean red wound that is not shrinking has an edge problem or a diagnosis problem, not a dressing problem",
    "A rolled edge will not advance until it is cut back to a bleeding margin",
    "Moist, not wet: a white, wrinkled edge means the dressing is not coping with the exudate",
    "Dry black eschar on a pulseless foot is a dressing; wet black eschar is an emergency",
    "Compression is the most effective dressing for a venous ulcer, and offloading the most effective dressing for a neuropathic ulcer",
    "Measure and photograph every wound at every review; memory is not a measurement",
    "Ask every patient what has been applied to the wound before they came to you",
  ],
  commonMistakes: [
    "Treating the letters of TIME and ignoring the cause, such as compression, offloading or revascularisation",
    "Changing dressing products every few days without giving one plan a fair trial of about two weeks",
    "Prescribing systemic antibiotics for colonisation or a positive swab from a clinically uninfected wound",
    "Sharply debriding a dry, stable eschar on an ischaemic limb before perfusion has been assessed",
    "Continuing antimicrobial dressings indefinitely instead of applying the two-week challenge",
    "Applying compression to a leg ulcer without first measuring the ankle–brachial pressure index",
    "Dressing a static ulcer for months without a biopsy to exclude malignancy",
  ],
  references: [
    "Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–S28.",
    "Leaper DJ, Schultz G, Carville K, Fletcher J, Swanson T, Drake R. Extending the TIME concept: what have we learned in the past 10 years? Int Wound J. 2012;9 Suppl 2:1–19.",
    "Falanga V. Classifications for wound bed preparation and stimulation of chronic wounds. Wound Repair Regen. 2000;8(5):347–352.",
    "Sibbald RG, Goodman L, Woo KY, et al. Special considerations in wound bed preparation 2011: an update. Adv Skin Wound Care. 2011;24(9):415–436.",
    "Moore Z, Dowsett C, Smith G, et al. TIME CDST: an updated tool to address the current challenges in wound care. J Wound Care. 2019;28(3):154–161.",
    "Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.",
    "Murphy C, Atkin L, Swanson T, et al. Defying hard-to-heal wounds with an early antibiofilm intervention strategy: wound hygiene. J Wound Care. 2020;29(Suppl 3b).",
    "Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.",
    "International Wound Infection Institute (IWII). Wound infection in clinical practice: principles of best practice. Wounds International; 2022.",
    "Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.",
    "Senneville É, Albalawi Z, van Asten SA, et al. IWGDF/IDSA guidelines on the diagnosis and treatment of diabetes-related foot infections (IWGDF/IDSA 2023). Clin Infect Dis. 2023.",
    "Fernandez R, Griffiths R. Water for wound cleansing. Cochrane Database Syst Rev. 2012;(2):CD003861.",
    "O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Wolcott RD, Rumbaugh KP, James G, et al. Biofilm maturity studies indicate sharp debridement opens a time-dependent therapeutic window. J Wound Care. 2010;19(8):320–328.",
    "Malone M, Bjarnsholt T, McBain AJ, et al. The prevalence of biofilms in chronic wounds: a systematic review and meta-analysis of published data. J Wound Care. 2017;26(1):20–25.",
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: "A 60-year-old woman has a venous leg ulcer covered with 80% adherent yellow slough. Exudate is moderate, there is no cellulitis and the ankle–brachial pressure index is 1.0. According to the TIME framework, which barrier should be addressed first at the wound bed?",
      options: [
        "Moisture balance, with a superabsorbent dressing",
        "Tissue management, by debridement of the slough",
        "Infection control, with oral flucloxacillin",
        "Edge advancement, with a split-thickness skin graft",
        "Regeneration, with a topical growth factor",
      ],
      correctAnswer: 1,
      explanation: "Slough is non-viable tissue and the dominant barrier, so T comes first: debridement removes a physical barrier, a reservoir for biofilm and a driver of inflammation. Compression treats the cause alongside. Moisture management is needed but does not remove the slough. There are no signs of spreading infection, so systemic antibiotics are not indicated. Grafting or growth factors on a sloughy bed will fail because the bed is not prepared.",
    },
    {
      id: 'q2',
      question: "Which molecular abnormality best explains why fluid from a chronic venous ulcer inhibits fibroblast proliferation in the laboratory, whereas fluid from an acute surgical wound stimulates it?",
      options: [
        "Low concentration of glucose",
        "Excess of tissue inhibitors of metalloproteinases",
        "Acidic pH below 5",
        "Excess matrix metalloproteinases and elastase with reduced TIMPs",
        "Absence of neutrophils",
      ],
      correctAnswer: 3,
      explanation: "Chronic wound fluid contains excessive matrix metalloproteinases (MMP-2, MMP-8, MMP-9) and neutrophil elastase, with reduced TIMPs, so it degrades matrix, growth factors and their receptors. TIMPs are reduced, not excessive. Chronic wounds tend to be neutral or alkaline, not strongly acidic; acidification actually favours healing. Chronic wounds are rich in neutrophils, which are the main source of these proteases. Glucose concentration is not the explanation.",
    },
    {
      id: 'q3',
      question: "An 82-year-old man with absent foot pulses has a dry, black, firmly adherent eschar on the heel. There is no erythema, fluctuance, discharge or odour. Vascular assessment is pending. What is the most appropriate management of the eschar now?",
      options: [
        "Keep it dry, paint it with povidone-iodine and offload the heel",
        "Sharp debridement at the bedside to bleeding tissue",
        "Apply hydrogel under a hydrocolloid to soften the eschar",
        "Apply negative pressure wound therapy",
        "Start intravenous antibiotics and debride in theatre",
      ],
      correctAnswer: 0,
      explanation: "A dry, stable eschar on an ischaemic limb acts as a natural cover; debriding it before revascularisation creates a larger wound that cannot heal. It is kept dry with an antiseptic paint, offloaded and watched daily. Hydrogel and hydrocolloid would soften it and invite infection. NPWT is contraindicated over undebrided eschar. Urgent antibiotics and theatre are needed only if it becomes wet, fluctuant or infected.",
    },
    {
      id: 'q4',
      question: "A diabetic foot ulcer is reviewed weekly. Its area falls from 8 cm² to 6 cm² over four weeks despite apparently good care and a removable offloading boot. Infection is controlled. What is the most appropriate next step?",
      options: [
        "Continue the same plan for a further eight weeks",
        "Switch to a silver dressing for two weeks",
        "Start a second course of oral antibiotics",
        "Apply hydrogel to increase moisture",
        "Reassess the cause, adherence and perfusion and consider changing to advanced or surgical therapy",
      ],
      correctAnswer: 4,
      explanation: "The area reduction is 25% at four weeks, well below the 40–50% threshold that predicts healing at twelve weeks (Sheehan and colleagues). The plan is failing, so the clinician should reassess the diagnosis, perfusion and adherence to offloading (removable boots are often not worn), biopsy if indicated, and step up to advanced therapy or surgery. Continuing unchanged wastes time. Switching dressings or adding antibiotics without a reason ignores the real barriers.",
    },
    {
      id: 'q5',
      question: "A chronic leg ulcer shows increased exudate, a foul smell, bright red granulation that bleeds on light contact, and a little yellow debris. The surrounding skin is normal and the ulcer does not probe to bone. The patient is afebrile. Which management is most appropriate?",
      options: [
        "Oral ciprofloxacin for six weeks",
        "Admission for intravenous antibiotics",
        "Cleansing, debridement and a topical antimicrobial with review at two weeks",
        "No change; these features are normal colonisation",
        "Skin grafting to close the wound quickly",
      ],
      correctAnswer: 2,
      explanation: "These are NERDS signs (non-healing, exudate, red friable granulation, debris, smell), indicating superficial critical colonisation or local infection without deep or spreading features. Management is cleansing, debridement and a topical antimicrobial with a two-week challenge. Systemic antibiotics are reserved for STONEES signs, spreading infection or osteomyelitis. Doing nothing allows deterioration, and grafting onto an infected bed will fail.",
    },
    {
      id: 'q6',
      question: "In 1962 Winter showed that partial-thickness wounds in domestic pigs epithelialised faster when covered with a polythene film than when left exposed. Which principle of TIME is most directly based on this observation?",
      options: [
        "Moisture balance",
        "Tissue management",
        "Infection control",
        "Edge refashioning",
        "Social factors",
      ],
      correctAnswer: 0,
      explanation: "Winter showed that wounds kept moist re-epithelialised about twice as fast as wounds that dried under a scab, because keratinocytes migrate across a moist viable surface instead of burrowing beneath a scab. This underpins M, moisture balance. Tissue management concerns non-viable tissue. Infection control concerns bioburden. Edge refashioning is the surgical refreshing of a stalled margin. Social factors were added in TIMERS, decades later.",
    },
    {
      id: 'q7',
      question: "A 50-year-old woman has a rapidly enlarging, extremely painful leg ulcer with a violaceous, undermined edge. She has ulcerative colitis. A previous sharp debridement made the ulcer larger. Which TIME action is most appropriate?",
      options: [
        "Wide surgical debridement in theatre",
        "Maggot debridement therapy",
        "Dakin's solution packs twice daily",
        "Systemic immunosuppression with gentle wound care and no sharp debridement",
        "Split-thickness skin grafting after debridement",
      ],
      correctAnswer: 3,
      explanation: "This is pyoderma gangrenosum, a neutrophilic dermatosis associated with inflammatory bowel disease. It shows pathergy, so sharp or surgical debridement enlarges the ulcer. The I of TIME here means controlling inflammation with systemic corticosteroids or other immunosuppression, together with atraumatic dressings. Maggots and strong hypochlorite are traumatic and inappropriate. Grafting during active disease is likely to fail and trigger further ulceration.",
    },
    {
      id: 'q8',
      question: "A venous ulcer has been clean and granulating for six weeks with low exudate, but its area has not changed. The edge is smooth, rounded and raised. It has been present for 16 weeks. What should be done next?",
      options: [
        "Change to an alginate dressing",
        "Biopsy the edge and refashion it if benign",
        "Increase the compression pressure",
        "Start oral antibiotics for biofilm",
        "Apply hydrogel to the edge",
      ],
      correctAnswer: 1,
      explanation: "With T, I and M apparently corrected, the dominant barrier is E. A rolled or raised edge in an ulcer static for more than 12 weeks must be biopsied to exclude squamous cell carcinoma, and a benign rolled edge (epibole) must be excised back to bleeding tissue so that it can advance. An alginate or hydrogel addresses moisture, which is already balanced. Oral antibiotics do not eradicate biofilm and are not indicated.",
    },
    {
      id: 'q9',
      question: "Which pair correctly describes the two letters that TIMERS (Atkin and colleagues, 2019) added to TIME?",
      options: [
        "Revascularisation and Surgery",
        "Rest and Splinting",
        "Re-evaluation and Sampling",
        "Recurrence and Stockings",
        "Regeneration or repair of tissue, and Social and patient-related factors",
      ],
      correctAnswer: 4,
      explanation: "TIMERS adds R for regeneration and repair of tissue (advanced therapies, skin substitutes, surgical closure for wounds that do not progress after TIME barriers are corrected) and S for social and patient-related factors (understanding, adherence, pain, finances, support). The other pairs describe useful activities in wound care but are not the letters added by TIMERS. Revascularisation and re-evaluation fall under treating the cause and evaluation in the TIME CDST.",
    },
    {
      id: 'q10',
      question: "A heavily exuding venous ulcer has a white, soft, wrinkled edge and red, excoriated skin extending 2 cm around it. The ankle–brachial pressure index is 1.0 and the patient is not yet in compression. Which intervention will most reduce the exudate?",
      options: [
        "Hydrocolloid dressing changed weekly",
        "Hydrogel to soothe the skin",
        "Multilayer compression bandaging with an absorbent dressing",
        "Oral furosemide",
        "Leaving the wound exposed to dry",
      ],
      correctAnswer: 2,
      explanation: "The macerated edge and excoriated skin show excess exudate (an M problem) caused by venous hypertension and oedema. With an ABPI of 1.0, full compression is safe and treats the cause, reducing exudate dramatically, while an absorbent dressing and barrier film protect the skin. Hydrocolloids and hydrogels add or retain moisture and worsen maceration. Diuretics do not treat venous oedema. Exposure dries and slows epithelialisation.",
    },
    {
      id: 'q11',
      question: "A 64-year-old diabetic man has a plantar ulcer with purulent discharge and erythema extending 4 cm from the wound edge. The probe reaches bone. He is afebrile with a normal pulse, respiratory rate and white cell count. How is this infection classified by IWGDF/IDSA?",
      options: [
        "Uninfected",
        "Moderate infection with probable osteomyelitis",
        "Mild infection",
        "Severe infection",
        "Colonisation only",
      ],
      correctAnswer: 1,
      explanation: "Erythema more than 2 cm from the wound edge, or involvement of deeper structures, without systemic inflammatory signs is a moderate infection; a positive probe-to-bone test adds probable osteomyelitis, recorded separately. Mild infection is limited to skin and subcutaneous tissue with erythema of 2 cm or less. Severe infection requires systemic signs such as fever, tachycardia or leucocytosis. Purulence excludes uninfected and colonised categories.",
    },
    {
      id: 'q12',
      question: "A resident wants to start negative pressure wound therapy on a sacral pressure injury. Which finding is a contraindication to NPWT at this stage?",
      options: [
        "A cavity 6 cm deep",
        "Heavy serous exudate",
        "The patient has a spinal cord injury",
        "Granulation tissue in the base",
        "Untreated osteomyelitis of the sacrum with undebrided necrotic tissue",
      ],
      correctAnswer: 4,
      explanation: "NPWT is contraindicated over untreated osteomyelitis, undebrided necrotic tissue with eschar, malignancy, exposed vessels or organs, and unexplored fistulae. The wound must first be debrided and the bone infection treated. Deep cavities and heavy exudate are indications for NPWT, not contraindications. Spinal cord injury is a common setting for pressure injuries managed with NPWT. Granulation in the base is the response NPWT aims to promote.",
    },
    {
      id: 'q13',
      question: "A wound has been treated with a silver alginate dressing for two weeks for local infection. The signs of infection have resolved and the wound is granulating and shrinking. What does the two-week challenge recommend?",
      options: [
        "Stop the antimicrobial dressing and change to a non-antimicrobial dressing",
        "Continue the silver dressing until the wound has healed",
        "Change to a different antimicrobial agent",
        "Add oral antibiotics to prevent relapse",
        "Take a swab to confirm eradication before any change",
      ],
      correctAnswer: 0,
      explanation: "Consensus guidance on antimicrobial dressings recommends a trial of about two weeks. If the wound improves and signs of infection resolve, the antimicrobial is stopped and a standard dressing used; continued use adds cost and possible toxicity without benefit. Changing agents is the response to failure, not success. Oral antibiotics are not indicated for a resolved local infection. A swab will grow organisms from any chronic wound and does not guide this decision.",
    },
    {
      id: 'q14',
      question: "A 70-year-old woman with a leg ulcer has an ankle–brachial pressure index of 0.45. Rest pain is present at night. Which statement about compression and T is correct?",
      options: [
        "Full compression of 40 mmHg is safe because the ulcer is venous in appearance",
        "Reduced compression of 20 mmHg can be applied by any nurse",
        "Compression is safe if the bandage is applied loosely",
        "Compression is contraindicated and she needs urgent vascular referral before sharp debridement",
        "The ABPI is falsely low and should be ignored",
      ],
      correctAnswer: 3,
      explanation: "An ABPI below 0.5 with rest pain indicates severe, possibly critical ischaemia. Compression is contraindicated because it may cause pressure necrosis and limb loss, and sharp debridement before revascularisation can create a non-healing wound. Urgent vascular referral is required. Reduced compression is considered only for ABPI 0.5–0.8 under specialist supervision. A loosely applied bandage is still unsafe. A falsely high, not low, ABPI is the problem with calcified vessels.",
    },
    {
      id: 'q15',
      question: "The TIME clinical decision support tool (Moore and colleagues, 2019) structures care in five steps. In which step is the TIME acronym itself applied to the wound bed?",
      options: [
        "Assess the patient, their wellbeing and their wound",
        "Bring in a multidisciplinary team and informal carers",
        "Decide on appropriate treatment",
        "Control and treat the underlying barriers",
        "Evaluate and reassess the treatment",
      ],
      correctAnswer: 2,
      explanation: "In the TIME CDST, the ABCDE steps are Assess, Bring in the team, Control the underlying barriers, Decide on appropriate treatment and Evaluate. TIME is applied at step D, after patient assessment, team involvement and treatment of the cause. This ordering makes the point that dressing selection comes fourth. Step C treats causes such as venous hypertension; step E measures progress and changes the plan when needed.",
    },
    {
      id: 'q16',
      question: "Which observation best supports regular maintenance debridement of a chronic wound rather than a single debridement?",
      options: [
        "Debrided wounds always become sterile",
        "Slough is formed only once at the start of the chronic phase",
        "Debridement permanently increases growth factor production",
        "Sharp debridement eliminates the need for treating the cause",
        "Biofilm reforms within days after disruption, giving only a short window of increased susceptibility",
      ],
      correctAnswer: 4,
      explanation: "Studies of biofilm maturity showed that debridement disrupts biofilm but the community reforms within about one to three days, during which it is more susceptible to antimicrobials. This supports repeated debridement at each dressing change, as in the wound hygiene protocol. Debridement never sterilises a chronic wound, slough is formed continuously, and debridement does not permanently change growth factor production or replace treatment of the cause.",
    },
    {
      id: 'q17',
      question: "A house officer proposes wet-to-dry saline gauze for a granulating wound with scattered slough. Which is the strongest argument against this method?",
      options: [
        "It is too expensive for routine use",
        "It is non-selective and painful, removing viable granulation with the slough",
        "Saline is toxic to fibroblasts",
        "It always causes maceration",
        "It is contraindicated in diabetes",
      ],
      correctAnswer: 1,
      explanation: "Wet-to-dry gauze is a mechanical method that adheres to everything as it dries, so removal strips both slough and new granulation and epithelium, causes pain, cools the wound and may spread bacteria. It is cheap, which is why it persists. Saline is not cytotoxic. The method dries rather than macerates the wound. It is not specifically contraindicated in diabetes, but better selective methods exist.",
    },
    {
      id: 'q18',
      question: "A 7-month-old infant has a scald wound with some slough. A relative suggests applying honey bought from the market. What is the most important reason to refuse this?",
      options: [
        "Unsterilised honey may contain Clostridium botulinum spores, a risk in infants",
        "Honey has no antibacterial activity",
        "Honey is contraindicated in all burns",
        "Honey raises the blood glucose of all patients",
        "Honey causes keloids",
      ],
      correctAnswer: 0,
      explanation: "Food-grade honey is not sterile and can contain Clostridium botulinum spores; infants under one year are at risk of botulism. Only sterile, medical-grade honey products should be used in wounds, and many units avoid honey altogether in infants. Honey does have osmotic, low pH and peroxide-mediated antibacterial activity and is used in burns in adults. Significant hyperglycaemia is unusual. There is no evidence that honey causes keloids.",
    },
    {
      id: 'q19',
      question: "Which feature distinguishes the DIME approach (Sibbald and colleagues, 2011) most clearly from the original TIME framework?",
      options: [
        "It omits moisture balance",
        "It recommends systemic antibiotics for every chronic wound",
        "It adjusts each letter according to whether the wound is healable, maintenance or non-healable",
        "It was designed only for burns",
        "It replaces edge advancement with electrical stimulation",
      ],
      correctAnswer: 2,
      explanation: "DIME replaces T with D for debridement, but its main contribution is linking wound bed preparation to healability: aggressive debridement and edge stimulation for healable wounds, conservative measures and comfort for maintenance and non-healable wounds. DIME keeps moisture and edge letters. It does not recommend routine antibiotics, and it was designed for chronic wounds generally, not burns. Electrical stimulation is one adjunctive edge therapy, not a replacement letter.",
    },
    {
      id: 'q20',
      question: "A wound is to be sampled because it shows spreading cellulitis. No tissue can be obtained. Which swab technique gives the most meaningful result?",
      options: [
        "Swab the pus and slough in the centre of the wound before cleansing",
        "Swab the dry eschar at the edge",
        "Swab the dressing on removal",
        "Cleanse, remove slough, then rotate the swab with pressure over 1 cm² of viable tissue",
        "Swab the intact skin 5 cm from the wound",
      ],
      correctAnswer: 3,
      explanation: "The Levine technique (cleanse with saline, debride slough, then rotate the swab over 1 cm² of viable tissue with enough pressure to express fluid) samples organisms within tissue rather than surface contaminants. Swabbing pus, slough, eschar or the old dressing grows surface colonisers that may not be causing the infection. Intact distant skin does not sample the wound. A deep tissue biopsy remains preferable when it can be taken.",
    },
    {
      id: 'q21',
      question: "A deep, clean sacral pressure injury in a 28-year-old paraplegic man has granulated after debridement and NPWT. He is well nourished and adheres to repositioning. Exposed bone has been covered by granulation but the cavity is still 5 cm deep. What is the most appropriate step to achieve E?",
      options: [
        "Flap reconstruction, such as a gluteal rotation or perforator flap",
        "Continue dressings until healing by secondary intention over many months",
        "Apply a split-thickness skin graft to the cavity",
        "Begin hyperbaric oxygen therapy",
        "Apply a topical growth factor",
      ],
      correctAnswer: 0,
      explanation: "A deep pressure injury in a young, motivated, well-nourished patient whose cause is controlled is best closed with durable, well-vascularised tissue, usually a local flap. Healing by secondary intention takes months and leaves unstable scar over a pressure point. A skin graft over a deep cavity and bony prominence is unlikely to take or to withstand pressure. Hyperbaric oxygen and growth factors are not indicated for a well-perfused prepared wound.",
    },
    {
      id: 'q22',
      question: "Which agent is most appropriate for a short course of topical treatment of a chronic wound colonised with Pseudomonas aeruginosa that has a green exudate and a sweet odour?",
      options: [
        "Silver sulfadiazine in a neonate",
        "Topical gentamicin powder",
        "Crushed ciprofloxacin tablets",
        "Hydrogen peroxide irrigated into the cavity under pressure",
        "Acetic acid 1–5% solution",
      ],
      correctAnswer: 4,
      explanation: "Dilute acetic acid (1–5%) lowers wound pH and is effective against Pseudomonas, and is cheap and widely available; it is used for short courses because it stings. Topical antibiotics and crushed tablets promote resistance and contact sensitisation and do not disrupt biofilm. Silver sulfadiazine is avoided in neonates under two months. Hydrogen peroxide irrigated into closed cavities under pressure risks gas embolism and is cytotoxic.",
    },
    {
      id: 'q23',
      question: "Which list correctly gives the four steps of the wound hygiene protocol (Murphy and colleagues, 2020) to be performed at every dressing change?",
      options: [
        "Assess, bring in team, control, evaluate",
        "Cleanse, debride, refashion the edges, dress",
        "Swab, antibiotic, dress, review",
        "Irrigate, compress, elevate, graft",
        "Measure, photograph, document, refer",
      ],
      correctAnswer: 1,
      explanation: "Wound hygiene is an anti-biofilm strategy: cleanse the wound and periwound skin, debride the bed, refashion the edges, and dress the wound, at every change from the first presentation. Assess, bring in the team, control and evaluate are steps of the TIME CDST. Swabbing and antibiotics are not routine. Compression and grafting treat specific causes and closure. Measurement and documentation are essential but are not the wound hygiene steps.",
    },
    {
      id: 'q24',
      question: "Why are senescent fibroblasts relevant to the E of TIME in a chronic venous ulcer?",
      options: [
        "They produce excess collagen and cause keloids",
        "They make the wound too dry",
        "They are the main source of matrix metalloproteinases",
        "They respond poorly to growth factors, so the wound may need edge stimulation or advanced therapy",
        "They prevent bacterial colonisation",
      ],
      correctAnswer: 3,
      explanation: "Fibroblasts from chronic venous and diabetic ulcers show senescence: reduced proliferation and a diminished response to PDGF and TGF-β. This helps explain why a well-prepared wound may still stall, and why refreshing the edge and adjunctive or advanced therapies are part of E and of the R in TIMERS. Neutrophils and macrophages are the main sources of proteases. Senescent fibroblasts do not cause keloids, dryness or protection from bacteria.",
    },
    {
      id: 'q25',
      question: "A 40-year-old farmer presents with a leg ulcer that has been treated at home for two months with herbal pastes and crushed antibiotic tablets. It is sloughy and has fragments of leaf material in it. He has not had a tetanus booster for over ten years. Besides debridement, what else must be addressed at the first visit?",
      options: [
        "Immediate split-thickness skin grafting",
        "Topical gentamicin to replace the crushed tablets",
        "Tetanus prophylaxis according to immunisation status, with removal of all foreign material",
        "Hydrocolloid dressing left for one week",
        "Compression bandaging without ABPI",
      ],
      correctAnswer: 2,
      explanation: "Traditional applications introduce foreign material and spores, so tetanus immunisation must be checked and prophylaxis given according to status, and all foreign material removed during debridement. Grafting a contaminated sloughy bed will fail. Topical antibiotics, like crushed tablets, promote resistance and sensitisation. A hydrocolloid on a contaminated sloughy wound risks infection. Compression without ABPI is unsafe because arterial disease has not been excluded.",
    },
  ],
};

export default article;
