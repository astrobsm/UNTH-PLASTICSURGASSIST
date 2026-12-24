import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Phases of Wound Healing and the TIME Principles of Wound Care`,

  overview: `Every wound a house officer sutures, dresses, reviews on a ward round or writes "wound clean and dry" about is passing through the same biological programme. Haemostasis, inflammation, proliferation and remodelling follow one another in a predictable order and on a predictable timetable, and each phase leaves visible signs at the bedside. A doctor who knows what should be happening on the second day, the fifth day, the third week and the third month after injury can tell a normal wound from a failing one, can time suture removal, can explain scars honestly to patients, and can recognise early when a wound has stalled and needs senior attention.

Wound problems are among the commonest reasons for prolonged admission on Nigerian surgical, orthopaedic, obstetric and plastic surgery wards. Patients present late with traumatic wounds from road traffic crashes and farm injuries, burns treated at home, diabetic foot ulcers, pressure injuries, sickle cell leg ulcers, Buruli ulcer in endemic areas and infected surgical sites. Many of these patients are malnourished, anaemic, diabetic or living with HIV, and every one of those conditions acts on a specific phase of healing. Keloids and hypertrophic scars, which are distinctly more common in people with darkly pigmented skin, are a daily concern in our clinics.

This lecture works through the biology of each phase in turn, linking each cellular event to what you see and to what you can do about it. It then covers the modes of healing (primary, secondary and tertiary intention, and healing of partial-thickness wounds), healing in specialised tissues, the local and systemic factors that delay healing, and the biology of chronic wounds. A full section is devoted to wound bed preparation and the **TIME** principles of modern wound care: **T**issue management, **I**nfection (and inflammation) control, **M**oisture balance and **E**pithelial (edge) advancement. TIME is the practical bridge between healing biology and the dressing trolley, and it should structure every wound assessment you write. The lecture closes with measuring and documenting healing, abnormal scarring, special groups and practice where resources are limited.`,

  learningObjectives: [
    `Describe the four overlapping phases of wound healing, with the dominant cells, mediators and approximate timing of each`,
    `Relate the biology of each phase to its bedside appearance, so that a normal wound can be distinguished from an infected or stalled one`,
    `Distinguish healing by primary, secondary and tertiary intention and healing of partial-thickness wounds, and choose the right mode for a given wound`,
    `List the local and systemic factors that impair healing, state which phase each acts on, and correct those that are reversible`,
    `Explain why chronic wounds fail to heal, including persistent inflammation, protease excess, senescent cells and biofilm`,
    `Apply the TIME framework (Tissue management, Infection and inflammation control, Moisture balance, Epithelial edge advancement) to assess and plan the management of any open wound`,
    `Measure and document wound progress objectively and use the percentage area reduction at four weeks to identify wounds that need escalation`,
    `Recognise hypertrophic scars and keloids, counsel patients on scar maturation, and outline first-line prevention and treatment`,
  ],

  sections: [
    {
      title: `Wound Healing: Definitions and Overview`,
      content: `A **wound** is a disruption of the normal anatomical structure and function of a tissue. In clinical practice the word usually means a break in the skin, but the same principles govern healing of fascia, tendon, bowel and bone. **Wound healing** is the dynamic, highly regulated process by which the body restores tissue continuity and, as far as possible, function.

Healing can occur by two fundamentally different mechanisms:

- **Regeneration** replaces lost tissue with tissue of the same type and architecture, leaving no scar. In adult humans true regeneration is limited to the epidermis, the mucosa of the gut, the liver, bone (which remodels to its original structure) and peripheral nerve axons.
- **Repair** replaces lost tissue with fibrous connective tissue, a scar. Almost all healing of the adult dermis, fascia and deep tissues is by repair. A scar restores continuity but never reproduces the strength, elasticity, hair follicles, sweat glands or pigment pattern of normal skin.

The adult human therefore pays for rapid wound closure with a scar. The human fetus in early gestation, by contrast, heals skin wounds without scarring, a phenomenon that has driven much of our understanding of how scarring is controlled.`,
      subsections: [
        {
          title: `Acute and Chronic Wounds`,
          content: `An **acute wound** progresses through the phases of healing in an orderly and timely way to a durable closure. Surgical incisions, clean lacerations and most abrasions are acute wounds.

A **chronic wound** was defined by the Wound Healing Society as one that fails to proceed through an orderly and timely reparative process to produce anatomical and functional integrity. In practice many clinicians call a wound chronic, or "hard to heal", when it has not progressed as expected within about four to six weeks, and some definitions use three months. Definitions differ between guidelines, but the principle is the same: the label describes a wound that has stalled, usually in the inflammatory phase, rather than one that is simply old.

The commonest chronic wounds worldwide are venous leg ulcers, diabetic foot ulcers, pressure injuries and arterial ulcers. In Nigerian practice, chronic traumatic wounds, sickle cell leg ulcers, infected surgical wounds, burns that were never grafted, tropical ulcers, Buruli ulcer and malignant ulcers (including Marjolin ulcer in old burn scars) add substantially to the burden.`,
        },
        {
          title: `The Four Phases at a Glance`,
          content: `Classical teaching divides healing into four phases. They are not separate steps: each overlaps with the next, and different parts of a large wound may be in different phases at the same time.

| Phase | Approximate timing | Dominant cells | Key events |
|---|---|---|---|
| Haemostasis | Seconds to hours | Platelets | Vasoconstriction, platelet plug, fibrin clot, release of growth factors |
| Inflammation | First hours to about day 4–6 | Neutrophils, then macrophages | Vasodilatation, oedema, clearance of bacteria and debris, switch to repair signalling |
| Proliferation | About day 3 to week 3 (longer in open wounds) | Fibroblasts, endothelial cells, keratinocytes | Granulation tissue, angiogenesis, collagen deposition, epithelialisation, contraction |
| Remodelling (maturation) | Week 3 to 12–18 months or longer | Fibroblasts, myofibroblasts | Collagen reorganisation and cross-linking, type III replaced by type I, scar flattens and pales |

The timings are those of a clean, closed incision in a healthy adult. An open wound healing by secondary intention spends far longer in proliferation, and a chronic wound may remain in inflammation indefinitely.`,
        },
      ],
    },
    {
      title: `Skin Structure and the Cells of Repair`,
      content: `Understanding healing begins with the structure of the skin, because the depth of injury determines which cells are available for repair.

The **epidermis** is a stratified squamous keratinising epithelium about 0.05–1.5 mm thick, thinnest on the eyelids and thickest on the palms and soles. Its basal layer contains the keratinocyte stem cells that regenerate the epidermis, together with melanocytes. The epidermis has no blood vessels and depends on diffusion from the dermis.

The **dermis** is the strength layer of the skin. The thin papillary dermis interdigitates with the epidermis, and the thick reticular dermis is made of dense bundles of collagen (mainly type I, with type III in a ratio of roughly four to one), elastin fibres and ground substance of glycosaminoglycans and proteoglycans. Fibroblasts are the resident cells. The dermis carries the blood vessels, lymphatics, nerves and the **skin appendages**: hair follicles, sebaceous glands and sweat glands. The appendages are lined by epithelium that extends deep into the dermis and even into the subcutaneous fat, and this epithelium is the reservoir from which partial-thickness wounds re-epithelialise.

Beneath the dermis lies the **subcutaneous tissue (hypodermis)**, mainly fat with fibrous septa, and then the deep fascia.`,
      subsections: [
        {
          title: `The Cellular Cast`,
          content: `| Cell | Arrives or acts | Main roles in healing |
|---|---|---|
| Platelet | Immediately | Haemostasis; releases PDGF, TGF-β, VEGF and EGF from alpha granules |
| Neutrophil | Peaks at 24–48 hours | Kills bacteria, releases proteases and reactive oxygen species |
| Monocyte and macrophage | Dominant from 48–72 hours | Phagocytosis, clears spent neutrophils, orchestrates repair through growth factors |
| T lymphocyte | Around days 5–7 | Regulates the late inflammatory and proliferative response |
| Fibroblast | From about day 3 | Synthesises collagen, fibronectin and ground substance |
| Myofibroblast | From about the end of the first week | Contains alpha smooth muscle actin and contracts the wound |
| Endothelial cell | From about day 3–4 | Forms new capillaries (angiogenesis) |
| Keratinocyte | Within 24 hours | Migrates across the wound to restore the epidermis |

The macrophage deserves special emphasis. Experimental depletion of macrophages severely impairs healing, whereas wounds can heal in the absence of neutrophils if they are not contaminated. The macrophage is therefore often called the master regulator of repair.`,
        },
        {
          title: `Key Mediators`,
          content: `Healing is controlled by a network of growth factors and cytokines. You do not need to memorise every molecule, but you should know the main players.

| Mediator | Main sources | Main actions |
|---|---|---|
| PDGF (platelet-derived growth factor) | Platelets, macrophages | Chemotactic for neutrophils, macrophages and fibroblasts; stimulates fibroblast proliferation |
| TGF-β (transforming growth factor beta) | Platelets, macrophages, fibroblasts | Stimulates collagen synthesis and myofibroblast differentiation; TGF-β1 is linked to fibrosis and scarring |
| VEGF (vascular endothelial growth factor) | Macrophages, keratinocytes | Drives angiogenesis, especially in response to hypoxia |
| FGF (fibroblast growth factor) | Macrophages, endothelial cells | Angiogenesis, fibroblast and keratinocyte proliferation |
| EGF and KGF | Platelets, fibroblasts | Stimulate keratinocyte migration and proliferation |
| IL-1, IL-6 and TNF-α | Neutrophils, macrophages | Pro-inflammatory signalling, fever, induction of proteases |
| Matrix metalloproteinases (MMPs) | Neutrophils, macrophages, fibroblasts, keratinocytes | Degrade matrix to allow cell migration and remodelling; excess destroys new tissue |

Recombinant PDGF (becaplermin) is the best-known growth factor product for chronic wounds and the only one approved in the United States, for neuropathic diabetic foot ulcers; it has been withdrawn from some other markets, and a few countries license other factors such as recombinant EGF or FGF. This illustrates how the biology has reached the clinic, but also how modest the benefit of any single factor has been.`,
        },
      ],
    },
    {
      title: `Phase 1: Haemostasis`,
      content: `Haemostasis begins at the moment of injury and is largely complete within minutes to hours. Its purpose is to stop bleeding, but it also lays down the provisional matrix on which all later repair is built and releases the first wave of growth factors.

The sequence is:

1. **Vasoconstriction.** Injured vessels constrict within seconds, mediated by thromboxane A2, endothelin, serotonin and catecholamines. This reflex lasts only about 5–10 minutes.
2. **Platelet adhesion and activation.** Exposed subendothelial collagen and von Willebrand factor bind platelet glycoprotein receptors. Platelets change shape, adhere and become activated.
3. **Platelet aggregation and degranulation.** Activated platelets release ADP, serotonin and calcium from their dense granules and growth factors (PDGF, TGF-β, VEGF, EGF) and adhesive proteins (fibrinogen, fibronectin, von Willebrand factor) from their alpha granules. ADP and thromboxane recruit more platelets into a plug.
4. **Coagulation.** Tissue factor exposed at the wound activates the extrinsic pathway, amplified by the intrinsic pathway, generating thrombin. Thrombin converts fibrinogen to fibrin, which is cross-linked by factor XIII into a stable clot.
5. **Provisional matrix.** The fibrin clot, rich in fibronectin and vitronectin, acts as a scaffold for incoming neutrophils, macrophages, fibroblasts and endothelial cells.`,
      subsections: [
        {
          title: `What You See and What It Means`,
          content: `At the bedside, haemostasis is the blood clot in a fresh laceration and the dry scab on an abrasion. A small, firm clot within a sutured wound is normal. A large or expanding clot is a **haematoma**, which matters because:

- Haematoma separates the wound edges and increases tension on sutures.
- Clotted blood is an excellent culture medium; haematoma is one of the main local causes of surgical site infection.
- Under a skin graft or flap, haematoma lifts the tissue off its bed and prevents revascularisation, so the graft fails.

Meticulous surgical haemostasis is therefore the first step of good wound healing, not merely a way of keeping the field dry.`,
        },
        {
          title: `Clinical Relevance of Haemostasis`,
          content: `Several common clinical situations act on this phase:

- **Antiplatelet and anticoagulant drugs** (aspirin, clopidogrel, warfarin, heparins, direct oral anticoagulants) increase bleeding and haematoma risk. Whether to stop them before surgery depends on the indication and the procedure; this is a senior decision taken with the prescribing team, never a unilateral one.
- **Thrombocytopenia and coagulopathy** (liver disease, sepsis, massive transfusion, snake envenomation, which is a real concern in rural Nigeria) produce oozing wounds and haematomas.
- **Platelet-rich plasma and fibrin sealants** exploit the growth factors and scaffold of this phase. Evidence for their benefit in routine wounds remains limited, and they are not a substitute for surgical haemostasis.
- **Excessive diathermy** controls bleeding but leaves a zone of necrotic tissue that must be cleared during inflammation, delaying healing and raising infection risk.`,
        },
      ],
    },
    {
      title: `Phase 2: Inflammation`,
      content: `Inflammation begins within minutes of injury and normally dominates the first four to six days. Its purposes are to remove contaminating bacteria, clear devitalised tissue and debris, and generate the signals that start repair. Inflammation is therefore necessary, but it must be **self-limiting**. A wound that cannot leave inflammation becomes a chronic wound.

**Vascular events.** After the brief vasoconstriction of haemostasis, histamine from mast cells, prostaglandins, kinins and complement fragments cause vasodilatation and increased capillary permeability. Plasma proteins and fluid leak into the tissue, producing oedema. These changes produce the classical cardinal signs: rubor (redness), calor (heat), tumor (swelling) and dolor (pain), with functio laesa (loss of function), usually attributed to Virchow, as the fifth.

**Neutrophils** are attracted by complement fragments (C5a), bacterial peptides, IL-8 and PDGF. They marginate, roll along and then cross the endothelium, and they peak in the wound at about 24–48 hours. They phagocytose bacteria and kill them with reactive oxygen species and proteolytic enzymes such as elastase and collagenase. Neutrophils are short-lived; once their work is done they undergo apoptosis and are cleared by macrophages. Neutrophils are useful against infection but they are not essential for healing a clean wound, and their proteases damage healthy tissue when they persist.

**Macrophages** derive from circulating monocytes and become the dominant inflammatory cell from about 48–72 hours. They continue phagocytosis, digest debris and spent neutrophils, and secrete a wide range of growth factors (PDGF, TGF-β, VEGF, FGF) that recruit fibroblasts and endothelial cells.`,
      subsections: [
        {
          title: `Macrophage Switching: M1 to M2`,
          content: `Macrophages change their behaviour as healing proceeds. Early in the wound they have a pro-inflammatory, microbicidal phenotype (often called **M1**), producing IL-1, TNF-α and reactive oxygen species. After ingesting apoptotic neutrophils, and under the influence of local signals, they shift towards a pro-repair, anti-inflammatory phenotype (often called **M2**) that produces TGF-β, VEGF and IL-10 and drives the proliferative phase.

The M1 and M2 labels are a simplification of a continuous spectrum, but the concept is clinically important. In diabetic and other chronic wounds, macrophages remain locked in the pro-inflammatory state, and the wound fails to switch into repair. Persistent bacterial load, foreign material and necrotic tissue all keep the macrophage in the inflammatory mode.`,
        },
        {
          title: `Normal Inflammation or Infection?`,
          content: `A house officer must be able to tell normal postoperative inflammation from surgical site infection. Both cause redness and swelling, but the pattern and timing differ.

| Feature | Normal inflammation | Wound infection |
|---|---|---|
| Timing | Maximal in the first 48–72 hours, then settling | Typically appears or worsens from about day 3–7 |
| Erythema | Narrow rim along the wound edge, usually under 1–2 cm | Spreading, often beyond 2 cm, with an advancing edge |
| Pain | Improving day by day | Increasing, or new pain after initial improvement |
| Discharge | Small amount of serous or serosanguinous fluid | Purulent discharge, offensive odour |
| Systemic signs | Low-grade fever in the first 48 hours may be normal | Fever, tachycardia, rising white cell count or CRP |
| Wound edges | Apposed | Separating, fluctuant, tender induration |

The rule of thumb is that inflammation that is getting better is healing, and inflammation that is getting worse after the third day is infection until proved otherwise. Inflammation that persists beyond about a week in a clean wound suggests infection, a retained foreign body, a stitch abscess or necrotic tissue.`,
        },
        {
          title: `Drugs and Conditions That Act on Inflammation`,
          content: `- **Systemic corticosteroids** suppress the inflammatory response and macrophage function, and so delay every later phase. Their effect is greatest when given in the first few days after injury.
- **Chemotherapy and immunosuppressants** reduce cell recruitment and proliferation.
- **Diabetes mellitus** impairs neutrophil chemotaxis and killing, and prolongs the inflammatory state through advanced glycation end-products.
- **HIV infection** with low CD4 counts increases infection risk, although well-treated patients generally heal normally.
- **Severe malnutrition** blunts the immune response; kwashiorkor and marasmus in children and protein deficiency in adults are both important in our setting.
- **Non-steroidal anti-inflammatory drugs** in ordinary analgesic doses have little clinically significant effect on skin healing, although there is ongoing debate about their effect on bowel anastomoses and fracture healing.`,
        },
      ],
    },
    {
      title: `Phase 3: Proliferation`,
      content: `The proliferative phase starts around the third day, overlapping with late inflammation, and in a closed incision lasts until about the third week. In an open wound it continues for as long as the wound remains open. It is the constructive phase: the defect is filled with new tissue, supplied with new vessels, covered with new epithelium and pulled smaller by contraction. Four processes run in parallel.

**Fibroplasia.** Fibroblasts migrate into the wound from the surrounding dermis along the fibrin and fibronectin scaffold, attracted by PDGF and TGF-β. They proliferate and synthesise new extracellular matrix: first fibronectin and hyaluronic acid, then collagen, predominantly **type III** at first. Net collagen accumulation is greatest during the second and third weeks.

**Angiogenesis.** Hypoxia at the centre of the wound, together with VEGF and FGF from macrophages and keratinocytes, stimulates endothelial cells in intact vessels at the wound margin to degrade their basement membrane, migrate, proliferate and form capillary buds that join into loops. These loops give granulation tissue its characteristic granular appearance.

**Epithelialisation.** Keratinocytes at the wound edge, and in any surviving skin appendages, begin to migrate within about 24 hours of injury. They flatten, loosen their attachments, and move across the moist, viable surface of the wound beneath any scab, dissecting a path with proteases. Migration stops when cells meet from opposite sides (contact inhibition). The cells then proliferate and stratify to restore a multilayered epidermis.

**Contraction.** From about the end of the first week, fibroblasts differentiate into **myofibroblasts** containing alpha smooth muscle actin. These cells attach to the matrix and to each other and pull the wound edges inwards, reducing the size of an open wound.`,
      subsections: [
        {
          title: `Collagen Synthesis in Detail`,
          content: `Collagen synthesis is worth knowing in detail because each step has a clinical correlate.

1. Fibroblasts synthesise pro-alpha chains containing repeating glycine–X–Y sequences, where X and Y are often proline and lysine.
2. Proline and lysine residues are **hydroxylated** in the endoplasmic reticulum by prolyl and lysyl hydroxylase. These enzymes require **oxygen, ferrous iron, vitamin C (ascorbate) and alpha-ketoglutarate**.
3. Three chains wind into a triple helix (procollagen), which is secreted.
4. Outside the cell the ends are cleaved to form tropocollagen, which assembles into fibrils.
5. **Lysyl oxidase**, a copper-dependent enzyme, cross-links the fibrils, which is the main source of tensile strength.

The clinical consequences are direct. **Scurvy** (vitamin C deficiency) produces weak collagen, poor healing and reopening of old scars. **Hypoxia** halts hydroxylation; fibroblasts need a tissue oxygen tension of roughly 30–40 mmHg to make collagen effectively, which is why ischaemic and anaemic wounds heal poorly. **Penicillamine** and **lathyrism** interfere with cross-linking.`,
        },
        {
          title: `Granulation Tissue: Healthy and Unhealthy`,
          content: `Granulation tissue is the hallmark of the proliferative phase and the tissue you will assess most often on the ward.

| Appearance | Interpretation | Action |
|---|---|---|
| Bright beefy red, moist, granular, bleeds on light touch | Healthy, well-vascularised granulation | Protect it; keep moist; consider grafting or closure once the bed is ready |
| Pale pink, smooth, glassy | Poor perfusion, anaemia or malnutrition | Look for and correct systemic causes; check arterial supply |
| Dark red or dusky, friable, bleeds very easily, offensive | Critical colonisation or infection | Swab or tissue culture, antimicrobial dressing, consider systemic antibiotics |
| Raised above the skin level (overgranulation, hypergranulation) | Excess moisture, friction or bacterial burden; prevents epithelial migration | Reduce moisture, pressure dressing, silver nitrate cautery or topical steroid under senior guidance |
| Covered in yellow slough or black eschar | Non-viable tissue preventing granulation | Debride |

Granulation tissue that is healthy is the signal that the wound bed is ready for a split-thickness skin graft. Grafts fail on pale, infected or overgranulated beds.`,
        },
        {
          title: `Epithelialisation and the Moist Environment`,
          content: `In 1962 George Winter showed in a pig model that superficial wounds kept moist under a polyethylene film epithelialised about twice as fast as wounds left to dry and form a scab. In a dry wound, keratinocytes must burrow beneath the desiccated scab and the dead upper dermis; in a moist wound they glide directly over the surface.

This single observation founded modern moist wound healing. It does not mean that wounds should be wet: excess fluid macerates the surrounding skin and floats away the migrating cells. The goal is moisture **balance**, which is the M of TIME.

Epithelialisation begins at the edge and, in partial-thickness wounds, from islands of epithelium around each surviving hair follicle and sweat gland. Visible signs are a thin, pale pink or pearly rim spreading in from the wound edge and small pale islands within the wound. A rolled, thickened or undermined edge, in contrast, shows that epithelial advance has stopped.`,
        },
        {
          title: `Wound Contraction and Contracture`,
          content: `Contraction is the active centripetal movement of the whole thickness of the surrounding skin towards the centre of an open wound. A commonly quoted rate is about 0.6–0.75 mm per day. It can reduce the area of a wound substantially, especially where the skin is loose, such as the back, buttock and neck, and much less where skin is tight, such as the scalp, the pretibial region and the dorsum of the hand.

Contraction is not the same as **contracture**:

- **Contraction** is a normal biological process during healing that makes open wounds smaller.
- **Contracture** is a pathological shortening of a mature scar that limits movement or distorts anatomy, for example the flexion contracture of a neck, axilla, elbow or finger after a burn left to heal by secondary intention.

Contraction is reduced by skin grafts, more so by full-thickness grafts than by split-thickness grafts, which is why early grafting of burns across joints prevents contractures. Splinting in the position of function and early physiotherapy are equally important.`,
        },
      ],
    },
    {
      title: `Phase 4: Remodelling and Scar Maturation`,
      content: `Remodelling begins around the third week and continues for 12–18 months, and in large scars or in children for even longer. During this phase there is little net gain in collagen, but the collagen that is present is continuously degraded and resynthesised in a more organised form.

The main events are:

- **Collagen type switch.** The type III collagen laid down in granulation tissue is progressively replaced by type I, moving the ratio back towards that of normal dermis.
- **Reorganisation.** Randomly arranged fibres are realigned along lines of stress and packed into thicker bundles.
- **Cross-linking.** Further cross-linking by lysyl oxidase increases strength.
- **Balanced degradation.** Matrix metalloproteinases degrade excess matrix, held in check by tissue inhibitors of metalloproteinases (TIMPs). The balance of synthesis and degradation determines whether the scar becomes flat, hypertrophic or keloid.
- **Regression of cells and vessels.** Fibroblasts, myofibroblasts and capillaries undergo apoptosis. The scar becomes less cellular and less vascular.`,
      subsections: [
        {
          title: `Tensile Strength Over Time`,
          content: `The tensile strength of a healing wound follows a characteristic curve that every surgeon should know, because it governs suture removal, return to lifting and the timing of physical activity.

| Time after injury | Approximate strength relative to unwounded skin |
|---|---|
| End of the first week | Very low, only a few per cent; the sutures hold the wound |
| About three weeks | Around 20–30% |
| About six weeks | Around 50% or more |
| About three months | Around 70–80% |
| Maximum | Never more than about 80% of the original |

The figures vary between sources and tissues, but the message is constant. Removing sutures does not mean that the wound is strong; it means the wound has enough strength to stay apposed with the help of adhesive strips. A healed scar never regains the full strength of normal skin. Advice on heavy lifting after a laparotomy or hernia repair is built on this curve.`,
        },
        {
          title: `Scar Maturation and Counselling`,
          content: `An immature scar is red or purple (in darker skin, often dark brown or hyperpigmented), raised, firm and sometimes itchy. A mature scar is flat, soft, pale or close to the surrounding skin colour, and no longer itchy. Maturation takes 12–18 months in most adults.

This has practical consequences:

- Tell patients at the outset that the scar will look worst at about six to twelve weeks and will then improve for a year or more. Many patients who fear their scar at the six-week clinic are reassured by this alone.
- Do not offer scar revision until the scar is mature, usually after at least 12 months, unless there is a functional problem such as a contracture.
- Protect immature scars from sunlight, which can cause permanent hyperpigmentation, especially in darker skin.
- Firm massage with a simple moisturiser, silicone gel or sheets and pressure garments (for burns) are used during this phase to influence the final scar.`,
        },
      ],
    },
    {
      title: `Modes of Healing: Primary, Secondary, Tertiary`,
      content: `The biology of healing is the same in every wound, but the way the wound is managed determines how long each phase lasts and how much scar results. Three classical modes are described, with a fourth for partial-thickness wounds.

| Mode | Description | Typical examples | Characteristics |
|---|---|---|---|
| Primary intention | Edges approximated soon after injury by sutures, staples, tape or glue | Clean surgical incisions, clean lacerations | Minimal granulation, rapid epithelial seal, narrow scar |
| Secondary intention | Wound left open to heal by granulation, contraction and epithelialisation | Abscess cavities, pressure injuries, wounds with tissue loss, heavily contaminated wounds | Slow, more scarring and contraction, needs dressings |
| Tertiary intention (delayed primary closure) | Wound left open for several days, then closed once clean | Contaminated traumatic wounds, dirty abdominal wounds, war and gunshot wounds | Lower infection rate than immediate closure of a dirty wound, better scar than secondary intention |
| Partial-thickness healing | Epidermis regenerates from wound edges and surviving appendages | Abrasions, superficial burns, split-thickness skin graft donor sites | Heals by regeneration, little or no scar if superficial |`,
      subsections: [
        {
          title: `Primary Intention`,
          content: `In a clean, closed incision, the gap between the apposed edges fills with fibrin within hours. Epithelial cells bridge the narrow gap and the incision is sealed against bacteria within about 24–48 hours. Fibroblasts and new capillaries bridge the dermal gap during the first week, and the scar then matures.

Because the epithelial seal forms so quickly, a clean sutured wound can usually be allowed to get wet in a shower after about 48 hours, although local practice and dressing type vary.

Primary closure is appropriate when the wound is clean or can be made clean by thorough debridement and irrigation, when there is no significant tissue loss, when the edges can be brought together without excessive tension, and when the wound is seen early. Classic teaching gives a "golden period" of about 6–8 hours after injury for primary closure of most lacerations, extended to 12–24 hours for clean wounds of the face and scalp because of their excellent blood supply. Modern evidence suggests that the age of the wound matters less than its contamination, the mechanism and the blood supply, and guidelines differ, so treat the golden period as a guide rather than a law.`,
        },
        {
          title: `Secondary Intention`,
          content: `An open wound fills from the base with granulation tissue, shrinks by contraction, and is finally covered by epithelium migrating from the edges. Healing is slow, the scar is broader and weaker, and contraction can distort anatomy and cause contractures.

Secondary intention is the right choice when closure would trap infection or when there is too little tissue to close. Typical indications are:

- Drained abscesses and infected wounds.
- Bite wounds of the limbs, which carry a high infection risk (facial bites are usually closed after thorough irrigation because of the cosmetic stakes and good blood supply).
- Wounds with significant tissue loss in areas where contraction gives an acceptable result, such as the concave areas of the face or the perineum.
- Pressure injuries and many chronic ulcers.

The price of secondary intention is time. Large open wounds on the trunk or limbs are better closed by skin grafts or flaps once the bed is clean and granulating, rather than left for months to heal alone.`,
        },
        {
          title: `Tertiary Intention`,
          content: `In delayed primary closure, a contaminated wound is debrided and irrigated, left open and dressed, and inspected at about 3–5 days. If it is clean, with healthy tissue and no infection, it is closed with sutures or covered with a graft. By that stage the wound is in the proliferative phase, with an established blood supply and local defences, and closure carries a lower infection rate than immediate closure of the original dirty wound.

Tertiary intention is standard for war wounds and gunshot wounds (the principle of "never close a war wound primarily"), heavily contaminated traumatic wounds such as farm injuries, and contaminated laparotomy wounds after faecal peritonitis, which are common after typhoid perforation in our setting.`,
        },
        {
          title: `First Care of the Acute Traumatic Wound`,
          content: `Whichever mode of healing is chosen, the first hours decide how well the phases proceed. A safe sequence for the house officer in the emergency room is:

1. **Resuscitate first.** Follow ABCDE; control bleeding with direct pressure and elevation, not blind clamping in the wound.
2. **History.** Mechanism, time since injury, contamination (soil, manure, bites, water), hand dominance and occupation, tetanus immunisation status, diabetes, steroids and other healing risks.
3. **Examine** distal circulation, sensation and movement before any local anaesthetic, and record the findings. Explore for tendon, nerve, vessel, joint or bone involvement.
4. **Anaesthetise and irrigate.** Infiltrate local anaesthetic, then irrigate generously with potable water or saline; volume matters more than the solution used.
5. **Debride** dead tissue and remove foreign material. Embedded road grit left in an abrasion produces permanent traumatic tattooing.
6. **Decide the mode of closure** (primary, delayed primary or secondary) using contamination, tissue loss, blood supply and mechanism, not the clock alone.
7. **Tetanus prophylaxis** for every open wound, according to immunisation history and wound risk.
8. **Antibiotics** for heavily contaminated wounds, bites, open fractures and wounds in high-risk patients, following local guidance; they do not replace debridement.
9. **Document and arrange review**, including the date of suture removal and warning signs of infection.

**Tetanus prophylaxis** remains essential in Nigeria, where neonatal and adult tetanus still occur and many adults have incomplete immunisation. A tetanus-containing vaccine (for example 0.5 mL intramuscularly) is given when the patient is not fully immunised or the last booster is out of date. Human tetanus immunoglobulin, commonly 250 IU intramuscularly (some guidelines advise 500 IU for heavily contaminated or late wounds), is added for tetanus-prone wounds in patients who are not fully immunised. Give the vaccine and immunoglobulin at different sites. National and international schedules differ in detail, so follow the current local protocol. Animal bites, especially dog bites, also require assessment of rabies risk under the national post-exposure protocol, and human bites need assessment for blood-borne virus exposure.`,
        },
        {
          title: `Partial-Thickness Wounds and Skin Grafts`,
          content: `When injury is confined to the epidermis and part of the dermis, such as an abrasion, a superficial partial-thickness burn or a split-thickness skin graft donor site, the epidermis regenerates from the wound edges and from epithelial cells lining the surviving hair follicles and sweat glands. Superficial wounds heal within about 10–14 days with little scarring. Deeper partial-thickness wounds have fewer surviving appendages, heal more slowly (often beyond three weeks) and scar badly, which is why deep dermal burns are excised and grafted.

**Skin graft take** follows its own timetable that mirrors the phases of healing:

1. **Adherence** by fibrin in the first hours.
2. **Plasmatic imbibition** during the first 24–48 hours, when the graft absorbs nutrients from the bed by diffusion.
3. **Inosculation**, from about 48–72 hours, when graft and bed capillaries link up.
4. **Revascularisation** and ingrowth of new vessels by about day 4–7, when the graft becomes pink and adherent.

Anything that separates graft from bed in the first few days (haematoma, seroma, infection, or shear from movement) causes graft loss.`,
        },
      ],
    },
    {
      title: `Healing in Specialised Tissues`,
      content: `The four phases apply to all tissues, but several tissues have particular features that house officers meet often.

| Tissue | Particular features | Clinical relevance |
|---|---|---|
| Bowel | Strength lies in the submucosa; collagenolysis in the first 3–5 days weakens the anastomosis before new collagen is laid down | Anastomotic leaks typically present around days 5–7; hypotension, hypoalbuminaemia and tension are risk factors |
| Bone | Heals by regeneration through haematoma, soft callus, hard callus and remodelling; can restore original structure | Needs stability and blood supply; smoking, diabetes and infection delay union |
| Tendon | Poorly vascular; heals through inflammatory, fibroblastic and remodelling stages; weakest around days 5–21 | Early protected mobilisation after flexor tendon repair reduces adhesions without rupture |
| Peripheral nerve | Axons regenerate at roughly 1 mm per day after Wallerian degeneration | Explains slow recovery after repair; advancing Tinel sign marks regeneration |
| Fascia | Regains strength slowly; strength depends on suture technique | Mass closure with a suture length to wound length ratio of at least 4 to 1 reduces incisional hernia |
| Cornea and mucosa | Rapid epithelial regeneration | Mouth and corneal abrasions heal within days |`,
      subsections: [
        {
          title: `Fetal and Scarless Healing`,
          content: `Fetal skin wounds in early gestation heal by regeneration without scarring. Compared with adult wounds they show a minimal inflammatory response, fewer neutrophils and macrophages, a higher ratio of type III to type I collagen, more hyaluronic acid, a different TGF-β profile (relatively more TGF-β3 and less TGF-β1 and TGF-β2) and fibroblasts that lay down collagen in a normal, reticular pattern. The capacity is lost in later gestation; in humans the transition is generally placed in the late second trimester.

This research supports the view that inflammation is a major driver of scarring, and it is the reason why so much effort has gone into anti-TGF-β1 and other anti-scarring therapies, none of which has yet entered routine practice.`,
        },
        {
          title: `The Oral Mucosa`,
          content: `Oral mucosal wounds heal faster and with less scarring than skin wounds, helped by saliva, which contains growth factors and keeps the wound moist, and by a less intense inflammatory response. Lacerations inside the mouth often need no sutures if small, and when closed, absorbable sutures are used. The mouth's tendency to heal well should not lead to neglect of tongue and lip lacerations that cross the vermilion border, where precise alignment is essential for a good cosmetic result.`,
        },
      ],
    },
    {
      title: `Factors That Impair Healing`,
      content: `Most wounds that fail to heal do so because of an identifiable and often correctable factor. A useful habit is to divide these into **local** factors, which act at the wound, and **systemic** factors, which act through the whole patient, and to ask of each one which phase it affects.

| Factor | Phase mainly affected | Mechanism |
|---|---|---|
| Infection and high bacterial load | Inflammation, proliferation | Persistent inflammation, protease release, tissue destruction |
| Necrotic tissue and slough | Inflammation | Physical barrier, bacterial substrate, prolongs inflammation |
| Foreign body (dirt, suture, glass, hardware) | Inflammation | Persistent inflammatory stimulus, harbours biofilm |
| Ischaemia and hypoxia | Proliferation | Collagen hydroxylation and killing by neutrophils both need oxygen |
| Venous hypertension and oedema | Proliferation | Increased diffusion distance, inflammation of the microcirculation |
| Pressure, shear and friction | All | Repeated tissue ischaemia and mechanical damage |
| Haematoma and seroma | Proliferation | Separate tissue planes, culture medium |
| Excess tension on the wound | Proliferation, remodelling | Ischaemia of edges, dehiscence, wide or hypertrophic scars |
| Radiation | All | Endarteritis, fibrosis and depleted, damaged fibroblasts |
| Malignancy in the wound | All | The wound is a tumour, not a failure of healing |`,
      subsections: [
        {
          title: `Systemic Factors`,
          content: `| Factor | Effect on healing |
|---|---|
| Diabetes mellitus | Impaired neutrophil function, microvascular disease, neuropathy, glycation of collagen, persistent inflammation |
| Malnutrition (protein and energy) | Reduced fibroplasia, collagen synthesis and immunity; hypoalbuminaemia is a marker of risk |
| Vitamin C deficiency | Defective collagen hydroxylation |
| Zinc deficiency | Impaired epithelialisation and cell proliferation |
| Anaemia | Reduced oxygen delivery when severe or with hypovolaemia |
| Systemic corticosteroids | Suppressed inflammation and fibroplasia, reduced contraction and epithelialisation |
| Cytotoxic chemotherapy and immunosuppression | Reduced cell proliferation and immunity |
| Smoking | Nicotine vasoconstriction, carbon monoxide reduces oxygen delivery, impaired neutrophil function |
| Advanced age | Slower phases, thinner skin, comorbidities, though final healing is usually achieved |
| Obesity | Poor perfusion of fat, tension, seroma and infection |
| Jaundice, uraemia and liver disease | Impaired fibroplasia and coagulation |
| HIV, tuberculosis and chronic infection | Impaired immunity and catabolism |
| Sickle cell disease | Vaso-occlusion and chronic leg ulcers, especially around the ankle |
| Hypothyroidism and other endocrine disorders | Reduced metabolic activity |

Malnutrition deserves emphasis in our setting. Many patients on surgical wards eat poorly, are kept fasting for repeated theatre lists, and lose protein from large wounds and burns. A practical target in guidelines for pressure injury management is around 1.25–1.5 g of protein per kg per day with adequate energy, unless the patient has renal or hepatic contraindications; refer to the dietitian early.`,
        },
        {
          title: `Correcting What Can Be Corrected`,
          content: `For every slow-healing wound, run through a simple checklist before reaching for a new dressing:

1. Is the blood supply adequate? Feel pulses, check capillary refill, measure the ankle–brachial pressure index for leg wounds, and ask for a vascular opinion if ischaemia is suspected.
2. Is there infection, necrotic tissue or a foreign body? Inspect, probe, debride and obtain an X-ray if a foreign body or osteomyelitis is possible.
3. Is there pressure, shear or oedema? Off-load, reposition, elevate and use compression when arterial supply allows.
4. Is the patient diabetic, and is the glucose controlled? Check it and act on it.
5. Is the patient nourished? Weigh them, record intake, check albumin and haemoglobin as markers, and involve the dietitian.
6. Are there drugs that impair healing? Review steroids, cytotoxics and immunosuppressants with the prescribing team.
7. Does the patient smoke? Advise stopping; ideally stop for at least four weeks before elective surgery.
8. Could this be a malignancy or an unusual cause? Biopsy any chronic wound with an atypical appearance or that fails to respond.`,
        },
      ],
    },
    {
      title: `Chronic Wounds: When Healing Stalls`,
      content: `A chronic wound is not simply a slow acute wound. Its biology is different, and understanding the difference explains why the TIME principles work.

The central feature is that the chronic wound is **stuck in the inflammatory phase**. The features that maintain this state are:

- **Persistent inflammatory cells.** Neutrophils and pro-inflammatory macrophages continue to enter the wound because of repeated injury, necrotic tissue, foreign material, bacterial burden or ischaemia–reperfusion.
- **Protease excess.** Chronic wound fluid contains high levels of matrix metalloproteinases (particularly MMP-8 and MMP-9) and neutrophil elastase, with relatively low levels of their inhibitors. These enzymes degrade newly formed matrix, growth factors and their receptors as fast as they are made.
- **Reactive oxygen species** from inflammatory cells damage cells and matrix.
- **Senescent cells.** Fibroblasts and keratinocytes at the edge of long-standing ulcers become senescent: they divide poorly and respond poorly to growth factors.
- **Biofilm.** Bacteria attach to the wound surface and encase themselves in a self-produced matrix of polysaccharide, protein and DNA. Biofilm is tolerant of antibiotics and host defences, maintains inflammation, and is thought to be present in a large proportion of chronic wounds. It cannot reliably be seen with the naked eye, though a shiny, gelatinous film that reforms quickly after cleansing raises suspicion.
- **Underlying cause not corrected.** Venous hypertension, arterial insufficiency, neuropathy with repeated trauma, pressure and malnutrition continue to injure the tissue.`,
      subsections: [
        {
          title: `Acute and Chronic Wound Environments`,
          content: `| Feature | Acute healing wound | Chronic stalled wound |
|---|---|---|
| Phase progression | Orderly and timely | Stuck in inflammation |
| Inflammatory cells | Rise and then fall | Persistently high |
| Protease activity | Controlled, balanced by inhibitors | Excessive MMPs and elastase |
| Growth factors | Abundant and active | Degraded, receptors reduced |
| Cells at the edge | Responsive, dividing | Senescent, poorly responsive |
| Bacteria | Contamination cleared | Colonisation, biofilm or infection |
| Wound fluid | Promotes cell growth | Inhibits cell growth and degrades matrix |

The therapeutic implication is that a chronic wound must be **converted back into an acute wound**. This is achieved by treating the cause, removing the necrotic and senescent tissue and biofilm by debridement, controlling bacterial burden, and managing exudate. These steps are exactly the components of the TIME framework.`,
        },
        {
          title: `The Wound That Is Not What It Seems`,
          content: `Always consider that a non-healing wound may not be a failure of healing at all.

- **Malignancy.** Squamous cell carcinoma arising in a chronic ulcer or old burn scar (Marjolin ulcer) is well recognised in Nigeria. Suspect it when the edge becomes everted, raised or rolled, when the base becomes exophytic or bleeds easily, when pain or odour change, or when the wound enlarges despite good care. Basal cell carcinoma, melanoma (including acral melanoma on the sole, which is the commonest pattern in black Africans) and Kaposi sarcoma can also present as ulcers.
- **Specific infections.** Buruli ulcer (Mycobacterium ulcerans), tuberculosis, deep fungal infection and leishmaniasis cause chronic ulcers that respond only to specific therapy.
- **Inflammatory causes.** Pyoderma gangrenosum and vasculitis are made worse by aggressive debridement.
- **Self-inflicted or factitious wounds.**

Biopsy the edge of any chronic wound that is atypical in appearance, site or behaviour, or that has not improved after several weeks of correct treatment.`,
        },
      ],
    },
    {
      title: `The TIME Principles of Modern Wound Care`,
      content: `**TIME** is the acronym that organises modern wound care. It grew out of the concept of **wound bed preparation**, defined by Falanga and developed by an international advisory board led by Schultz and colleagues in 2003, as the management of a wound to accelerate endogenous healing or to make other therapies (such as grafts, flaps or advanced dressings) more effective. The framework turns the biology of the stalled wound into four practical targets:

| Letter | Principle | Clinical observation | Biological problem | Aim of treatment |
|---|---|---|---|---|
| T | Tissue management (non-viable or deficient tissue) | Slough, eschar, necrotic tissue, debris | Necrotic tissue, senescent cells and biofilm maintain inflammation | Remove non-viable tissue to expose a viable, bleeding wound bed |
| I | Infection or inflammation control | Erythema, warmth, odour, pain, friable tissue, increasing exudate | High bacterial burden, biofilm, prolonged inflammation, protease excess | Reduce bacterial burden and inflammation |
| M | Moisture balance | Wound too dry (desiccated) or too wet (maceration, leakage) | Desiccation halts cell migration; excess exudate degrades matrix and macerates skin | Maintain a moist, but not wet, wound environment |
| E | Epithelial (edge) advancement | Edge not advancing, rolled, undermined or callused edge | Senescent or non-responsive cells, abnormal matrix, unresolved cause | Stimulate migration of keratinocytes and closure from the edge |

The principles are applied **together and repeatedly**, not one after another. At every dressing change the clinician should walk through all four letters, record findings for each, and adjust the plan. Each letter is considered in detail below.

Two points need emphasis before the details. First, TIME addresses the **wound bed**; it does not replace treatment of the **cause** and of the **patient**. A venous ulcer will not heal without compression, a diabetic foot ulcer without off-loading, or a pressure injury without pressure relief, however good the TIME management. Second, TIME is a framework for **assessment and documentation** as well as treatment. A ward note that reads "T: 30% yellow slough, sharp debridement done; I: no signs of infection; M: moderate exudate, foam dressing; E: 2 mm new epithelium at the medial edge" tells the next doctor exactly where the wound stands.`,
      subsections: [
        {
          title: `T: Tissue Management`,
          content: `Non-viable tissue is the first obstacle to healing. It provides food for bacteria, physically blocks granulation and epithelial migration, maintains inflammation, hides the true depth of the wound and prevents accurate assessment.

**Recognising non-viable tissue:**

- **Eschar** is black or dark brown, dry, leathery dead tissue.
- **Slough** is yellow, cream or grey, stringy or adherent, moist dead tissue made of fibrin, dead cells and debris.
- **Necrotic fascia, tendon or muscle** is grey, dull, does not bleed and, for muscle, does not contract.
- **Debris and foreign material** includes dirt, old dressing fibres and traditional remedies applied before presentation.

**Methods of debridement:**

| Method | How it works | Best used for | Cautions |
|---|---|---|---|
| Surgical (excisional) | Excision to bleeding tissue in theatre | Extensive necrosis, infected wounds, necrotising infections | Needs anaesthesia and skill; removes some viable tissue |
| Sharp (conservative) | Scalpel, scissors or curette at the bedside, removing loose dead tissue | Adherent slough or eschar in a stable patient | Avoid in ischaemic limbs and near vital structures without senior input |
| Autolytic | The body's own enzymes, enhanced by moisture-retaining dressings such as hydrogels and hydrocolloids | Small amounts of slough, patients unfit for sharp debridement | Slow; avoid in infected or ischaemic wounds |
| Enzymatic | Topical enzymes such as collagenase | Where sharp debridement is not possible | Cost and availability |
| Mechanical | Irrigation, wet-to-dry gauze, monofilament pads | Loose debris | Wet-to-dry gauze is painful and non-selective, removing healthy tissue too |
| Biological (larval) | Sterile maggots of Lucilia sericata | Sloughy chronic wounds | Availability and patient acceptance |

**Important exceptions.** Dry, stable eschar on an ischaemic foot or heel should usually **not** be debrided until the arterial supply has been assessed and, if possible, restored, because debridement of an ischaemic wound creates a larger wound that cannot heal. Keep such eschar dry and protected and refer for vascular assessment. Similarly, avoid aggressive debridement where pyoderma gangrenosum is suspected.

**Maintenance debridement.** In chronic wounds, debridement is not a single event. Repeated debridement of the wound bed and edge removes the biofilm and the senescent cells that reform after each procedure, and is one of the most effective ways of converting a chronic wound back to an acute one.`,
        },
        {
          title: `I: Infection and Inflammation Control`,
          content: `All open wounds contain bacteria. The question is not whether bacteria are present but whether they are harming the wound. The relationship is described as a **continuum**:

| Stage | Description | Typical signs | Management |
|---|---|---|---|
| Contamination | Bacteria present but not multiplying | None | Cleansing |
| Colonisation | Bacteria multiplying without host injury | None | Cleansing, good wound care |
| Local (covert) infection, formerly called critical colonisation | Bacteria and biofilm delaying healing | Stalled healing, friable bleeding granulation, increased exudate, new odour, pocketing, new or increasing pain | Debridement, cleansing, topical antimicrobial dressing for about two weeks, then reassess |
| Local (overt) infection | Classic signs confined to the wound | Erythema, warmth, swelling, purulent discharge, pain | As above; consider systemic antibiotics |
| Spreading infection | Extends into surrounding tissues | Cellulitis, lymphangitis, crepitus, wound breakdown | Systemic antibiotics, debridement |
| Systemic infection | Sepsis | Fever, tachycardia, hypotension, confusion | Sepsis bundle, urgent senior and surgical review |

**Practical points for the house officer:**

- Diagnose infection **clinically**. A wound swab without clinical signs of infection is not useful and often leads to unnecessary antibiotics. When culture is needed, take it after cleansing and debridement, from viable tissue, using the Levine technique (rotate the swab over about 1 cm² with enough pressure to express fluid) or, better, a tissue sample.
- **Cleanse** the wound at each dressing change. Potable tap water or normal saline is adequate for most wounds. Antiseptic solutions such as povidone-iodine or polyhexanide (PHMB) may be used for heavily contaminated or locally infected wounds.
- **Topical antimicrobials** (silver, iodine such as cadexomer iodine, PHMB, honey) are used for local infection and suspected biofilm, typically for a defined "two-week challenge" and then reviewed. They are not for indefinite use on clean, healing wounds.
- **Systemic antibiotics** are indicated for spreading or systemic infection, osteomyelitis and high-risk wounds. Choose according to local guidelines and culture results, and stop when the infection has resolved. Topical antibiotic creams are generally avoided on chronic wounds because of resistance and sensitisation.
- **Medical-grade honey** has antibacterial properties and is widely used. Ordinary unprocessed honey from the market is not sterile and may contain spores; do not use it in place of a medical product.
- **Inflammation without infection** is also addressed under I. Persistent inflammation from repeated trauma, pressure or an inflammatory condition must be removed at its source.
- Look for the signs of **osteomyelitis** in deep wounds, especially diabetic foot ulcers: bone visible or palpable on probing, a sausage toe, or a wound that will not heal over a bony prominence. X-ray, and MRI where available, help confirm it.`,
        },
        {
          title: `M: Moisture Balance`,
          content: `Since Winter's experiments, it has been accepted that wounds heal fastest in a **moist but not wet** environment. Moisture allows cells to migrate, keeps growth factors in contact with the wound, supports autolytic debridement and reduces pain. However, too much exudate, especially the protease-rich fluid of chronic wounds, macerates and breaks down the surrounding skin, degrades new tissue and leaks through dressings.

**Assessing moisture:** record the amount of exudate (none, small, moderate, large), its type (serous, serosanguinous, haemopurulent, purulent), its colour and odour, and the condition of the surrounding skin (maceration, excoriation, dryness).

**Matching the dressing to the wound:**

| Wound state | Aim | Dressing options |
|---|---|---|
| Dry, desiccated, or dry eschar to be softened | Donate moisture | Hydrogel with a film or simple secondary dressing; hydrocolloid |
| Low exudate | Maintain moisture | Hydrocolloid, thin foam, film, low-adherent contact layer |
| Moderate exudate | Absorb while keeping moist | Foam, alginate |
| Heavy exudate | Absorb and lock fluid away | Alginate or hydrofibre with a foam secondary layer, superabsorbent pads, negative pressure wound therapy |
| Exudate due to oedema | Treat the cause | Elevation and compression (after arterial assessment) |

**Protect the periwound skin** with barrier films or zinc-based creams, and change dressings before they saturate and leak. **Negative pressure wound therapy** removes exudate, reduces oedema, draws edges together and stimulates granulation; where commercial devices are unavailable, carefully constructed improvised systems using foam or gauze, drainage tubing and a wall suction source are used in many African centres, but they need close supervision.

**Dry is right in a few situations.** Stable dry eschar on an ischaemic limb, and dry gangrene of a toe awaiting a decision, should be kept dry; moisture would encourage wet gangrene and infection.`,
        },
        {
          title: `E: Epithelial (Edge) Advancement`,
          content: `The final letter asks whether the wound edge is moving. A wound with a clean bed, controlled bacteria and balanced moisture should show new epithelium advancing from the edges within a few weeks. If it does not, the edge itself or the cause must be reassessed.

**Assessing the edge:**

- **Advancing edge**: flat, attached, with a pale pink or pearly rim of new epithelium. This is healthy.
- **Rolled (epibole)**: the epidermis has curled down over the edge and stopped migrating.
- **Undermined**: a cavity extends under the apparently intact skin edge.
- **Callused or hyperkeratotic**: common in neuropathic diabetic foot ulcers, where callus raises pressure and hides the true wound.
- **Macerated**: white, soggy skin from excess moisture.
- **Raised, everted, irregular or nodular**: suspect malignancy and biopsy.

**Stimulating edge advancement:**

1. Re-examine T, I and M: most failing edges reflect an unresolved problem earlier in the acronym.
2. Re-examine the cause: compression, off-loading, revascularisation, pressure relief, glucose control and nutrition.
3. Debride the edge: remove callus, rolled edges and the senescent cells at the rim to "freshen" it.
4. Measure regularly: a wound that has not reduced in area by about 40–50% after four weeks of good care is unlikely to heal in the following months with the same treatment and needs escalation.
5. Consider advanced or surgical therapies: split-thickness skin grafts, local flaps, negative pressure therapy, and in specialist centres biological dressings, skin substitutes, growth factors or electrical stimulation.

For many large wounds in our setting the most effective "edge advancement therapy" is a well-timed split-thickness skin graft once the bed is clean and granulating.`,
        },
        {
          title: `How TIME Has Evolved`,
          content: `TIME has been refined since 2003, and examiners like candidates who know its history.

| Year | Development | What changed |
|---|---|---|
| 2000 | Falanga describes wound bed preparation | Chronic wounds need a prepared bed, not just a dressing |
| 2003 | Schultz and the International Wound Bed Preparation Advisory Board publish TIME | Four letters linking clinical signs to biology; E originally stood for the non-advancing or undermined wound edge |
| 2012 | Leaper, Schultz and colleagues review ten years of TIME | Greater emphasis on biofilm and maintenance debridement, on protease and inflammation control, and on treating the whole patient |
| 2019 | Atkin and colleagues publish TIMERS | Adds R (regeneration and repair) and S (social and patient factors) |
| 2016 onward | International Wound Infection Institute consensus | Infection continuum reworded; "critical colonisation" replaced by local (covert) infection |

The letters have stayed the same because the biology has not changed: dead tissue, bacteria, the wrong moisture and a stalled edge remain the four local obstacles to healing.`,
        },
        {
          title: `A TIME Algorithm for the Ward`,
          content: `The following sequence can be used at the bedside for any open wound that is not healing as expected.

1. **Treat the patient and the cause first.** Check glucose, nutrition, anaemia, smoking and drugs; confirm the arterial supply before debridement or compression; off-load, elevate or relieve pressure.
2. **T.** Is more than a small amount of the bed covered by slough, eschar or debris? If yes, and the limb is adequately perfused, debride (sharp at the bedside if limited, surgical in theatre if extensive or infected). If the limb is ischaemic and the eschar is dry and stable, keep it dry and refer.
3. **I.** Are there signs of spreading or systemic infection? If yes, give systemic antibiotics and arrange urgent surgical review. If there are only subtle local signs, debride, cleanse and use a topical antimicrobial for about two weeks. If there are no signs, cleanse only.
4. **M.** Is the wound dry, balanced or wet? Donate moisture to a dry viable wound, maintain a balanced one, absorb from a wet one, and treat oedema as a cause of exudate. Protect the periwound skin.
5. **E.** Is the edge advancing? Measure the area. If it has not reduced by about 40–50% after four weeks of correct care, freshen the edge, biopsy if atypical, and refer for grafting, flap closure or advanced therapy.
6. **Record and repeat.** Document each letter and set the date for the next measurement.

The algorithm is circular rather than linear. A wound that was clean last week may need debridement again today, and a wound that was dry may now be leaking.`,
        },
        {
          title: `Beyond TIME: TIMERS and the Whole Patient`,
          content: `In 2019 an international expert group (Atkin and colleagues) extended TIME to **TIMERS**, adding:

- **R: Regeneration and repair of tissue**, considering advanced therapies such as cell-based products, skin substitutes and negative pressure therapy when standard care has failed.
- **S: Social and patient-related factors**, recognising that the patient's understanding, adherence, pain, mental health, mobility, finances and support at home determine whether any plan can be carried out.

The S component is especially relevant in Nigerian practice. Dressings may be bought out of pocket; patients may travel long distances for dressings; family members often perform home dressings; and traditional or herbal treatments may be used alongside hospital care. Discussing cost, teaching relatives clean dressing technique, choosing affordable and available materials, and planning follow-up the patient can actually attend all form part of good wound care.

**Putting it together: a structured wound note**

1. Patient: cause of wound, comorbidities, nutrition, glucose, medications, smoking, social factors.
2. Wound: site, size (length, width, depth, area), undermining and tracking.
3. T: percentage of granulation, slough, eschar and epithelium; debridement done.
4. I: signs of infection, swab or tissue culture, antimicrobials.
5. M: exudate amount and type, periwound skin, dressing chosen.
6. E: edge description, new epithelium, percentage change in area since the last measurement.
7. Plan: dressing frequency, treatment of cause, investigations, referrals, date of next measurement.`,
        },
      ],
    },
    {
      title: `Assessing and Monitoring Healing`,
      content: `Healing is a measurable process, and wounds that are measured are managed better. Subjective notes such as "wound improving" hide stalled wounds for weeks.

**Measurement.** Record the longest length and the widest width perpendicular to it, using a disposable ruler, at a consistent orientation (head to toe for length). Multiply length by width for an approximate area; this overestimates the true area of irregular wounds but is consistent over time. Tracing on transparent film or calibrated photographs gives more accurate areas. Measure depth with a sterile probe or cotton bud at the deepest point, and record undermining and sinus tracks by their clock-face position and depth.

**Photography.** Serial clinical photographs, taken with consent, at the same distance with a ruler and patient identifier in the frame, are invaluable for tracking progress and for communication with senior colleagues.

**Rate of healing as a prognostic sign.** Studies in venous leg ulcers and diabetic foot ulcers have shown that the percentage reduction in area over the first four weeks of treatment predicts complete healing. Kantor and Margolis found that venous ulcers that reduced in area by about 40% or more at four weeks were much more likely to heal by 24 weeks, and Sheehan and colleagues found that diabetic foot ulcers reducing by about 50% at four weeks were much more likely to heal by 12 weeks. A wound that fails to reach this threshold despite good standard care should prompt reassessment of the diagnosis, the cause and the TIME components, and escalation to a senior or specialist.`,
      subsections: [
        {
          title: `Investigations and Their Interpretation`,
          content: `Investigations are directed at the patient and the cause, not at every wound.

| Investigation | When to request | Interpretation |
|---|---|---|
| Full blood count | Suspected infection, anaemia, poor healing | Anaemia impairs oxygen delivery when severe; leucocytosis suggests infection |
| Blood glucose, HbA1c | All chronic wounds, all diabetic patients | Poor control impairs neutrophil function and healing |
| Serum albumin, total protein | Malnourished or chronically ill patients | Low albumin is a marker of illness and malnutrition, not a direct cause of failure |
| Urea, creatinine, electrolytes | Elderly, diabetic, before surgery or contrast | Uraemia impairs healing and alters drug dosing |
| CRP and ESR | Suspected deep infection or osteomyelitis | Persistently high ESR supports osteomyelitis in diabetic foot |
| Wound swab or tissue culture | Clinical infection only | Guides antibiotic choice; colonisers are not treated |
| Ankle–brachial pressure index | Leg and foot wounds before compression | Below about 0.8 suggests significant arterial disease; very high values suggest calcified, incompressible vessels |
| Plain X-ray | Foreign body, gas, bone involvement | Periosteal reaction and bone destruction suggest osteomyelitis |
| Haemoglobin electrophoresis | Leg ulcers in young patients | Sickle cell disease |
| HIV test (with consent and counselling) | Unusual, recurrent or severe infection | Affects management and prognosis |
| Biopsy | Atypical, long-standing or non-responding wounds | Malignancy, specific infection, vasculitis |`,
        },
        {
          title: `Suture Removal Timing`,
          content: `Suture removal timing applies healing biology directly. Sutures left too long leave cross-hatched "railroad" marks and increase infection; sutures removed too early risk dehiscence. Typical adult timings are:

| Site | Typical removal |
|---|---|
| Face and eyelids | About 3–5 days |
| Scalp | About 7–10 days |
| Neck | About 5–7 days |
| Trunk and abdomen | About 10–14 days |
| Upper limb | About 7–10 days |
| Lower limb | About 10–14 days |
| Over joints, palms and soles | About 14 days or longer |

Remove sutures later in patients who are elderly, diabetic, malnourished, on steroids or with wounds under tension, and consider removing alternate sutures first. Support the wound with adhesive strips after removal. Absorbable subcuticular sutures avoid the problem altogether and are widely used for incisions.`,
        },
      ],
    },
    {
      title: `Complications of Healing and Abnormal Scarring`,
      content: `Healing can fail in two directions: too little (dehiscence, chronic wounds) or too much (hypertrophic scars, keloids and contractures).

**Wound dehiscence** is partial or complete separation of a closed wound. Abdominal wound dehiscence ("burst abdomen") typically occurs around days 5–10 after laparotomy, most often towards the end of the first week, often heralded by a serosanguinous ("pink fluid") discharge from the wound. Risk factors include emergency surgery, sepsis, malnutrition, obesity, anaemia, jaundice, steroid use, raised intra-abdominal pressure (coughing, distension, vomiting) and poor closure technique. Cover the exposed bowel with warm, moist sterile packs, reassure the patient, inform the senior surgeon immediately and prepare for return to theatre.

**Hypertrophic scars and keloids** are both fibroproliferative disorders of the dermis with excess collagen deposition. They are particularly common in people with darker skin, and keloids are frequently seen in Nigerian clinics after ear piercing, tribal or decorative scarification, acne, burns, vaccination and surgery.`,
      subsections: [
        {
          title: `Hypertrophic Scar Versus Keloid`,
          content: `| Feature | Hypertrophic scar | Keloid |
|---|---|---|
| Borders | Confined to the original wound | Extends beyond the original wound into normal skin |
| Onset | Usually within weeks of injury | May appear months after injury, sometimes after a trivial injury |
| Natural course | Often regresses partly over 1–2 years | Rarely regresses; continues to grow |
| Association with tension and joints | Strong; common across flexures and after burns | Tension contributes (sternum, shoulders), but keloids also form at low-tension sites such as the earlobe |
| Sites | Anywhere, especially across joints and after burns | Earlobes, sternum, shoulders, upper back, jawline |
| Ethnic and family predisposition | Some | Strong; more common in darker skin, often familial |
| Contracture | Common | Uncommon |
| Collagen histology | Fine fibres parallel to the surface, nodules with myofibroblasts | Thick, glassy hyalinised collagen bundles in a disorganised pattern |
| Recurrence after excision alone | Low if the cause (tension, infection) is corrected | High; excision alone is generally avoided |`,
        },
        {
          title: `Preventing and Treating Abnormal Scars`,
          content: `**Prevention** begins in theatre and on the ward: place incisions along relaxed skin tension lines, close without tension, avoid infection and haematoma, remove sutures on time, and graft deep burns early, especially across joints.

**Treatment** for the house officer to know:

- **Silicone gel or sheeting** is a first-line, non-invasive option for preventing and treating hypertrophic scars and keloids, worn for many hours a day for several months.
- **Pressure garments** are standard for burn scars, worn for most of the day for up to a year or more while the scar matures.
- **Intralesional corticosteroid**, typically triamcinolone acetonide at 10–40 mg/mL injected into the scar every 4–6 weeks, is the mainstay for keloids and resistant hypertrophic scars. Side effects include skin atrophy, telangiectasia and hypopigmentation, which is very noticeable in darker skin.
- **Surgical excision** of keloids is combined with an adjuvant (intralesional steroid, pressure earrings for earlobe keloids, or radiotherapy in selected adults) because excision alone carries a high recurrence rate.
- **Contracture release** with grafts or flaps, and physiotherapy, for functional scars.

International guidelines on scar management vary in detail; local protocols and specialist advice should guide treatment beyond silicone and pressure.`,
        },
        {
          title: `Contractures and Marjolin Ulcer`,
          content: `**Contractures** follow burns and large wounds healed by secondary intention across mobile areas, causing fixed flexion of the neck, axilla, elbow, wrist, fingers, hip and knee. In children they also distort growth. Prevention by early excision and grafting, splinting in the position of function and physiotherapy is far easier than later release.

**Marjolin ulcer** is malignant change, usually squamous cell carcinoma, in a chronic wound or scar, classically an old burn scar on the lower limb. Latency is typically many years or decades. Warning signs are a non-healing ulcer in an old scar, an everted or rolled edge, exophytic growth, contact bleeding and offensive discharge. Biopsy early; these tumours are aggressive and often present with nodal disease.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Healing biology is universal, but its tempo and risks vary between patient groups and settings.`,
      subsections: [
        {
          title: `Children`,
          content: `Children heal quickly and generally well, with vigorous inflammatory and proliferative responses. However:

- Their scars often become more hypertrophic and take longer to mature than adult scars, and scars across growing joints can become contractures as the child grows.
- Malnutrition, sickle cell disease and burns are major threats to healing in Nigerian children.
- Sutures in children are often absorbable to avoid a distressing removal, and tissue adhesives are very useful for simple lacerations.
- Non-accidental injury must be considered when the pattern or history of a wound or burn does not fit.`,
        },
        {
          title: `The Elderly`,
          content: `Ageing slows every phase of healing: inflammation is blunted, fibroblasts and keratinocytes proliferate more slowly, angiogenesis is reduced, the dermis is thinner and the skin is more easily torn. Healing still usually occurs, but it takes longer and complications are more frequent, largely because of comorbidities such as diabetes, vascular disease, malnutrition and immobility. Skin tears, pressure injuries and leg ulcers are common. Remove sutures later, handle skin gently, avoid strong adhesive dressings on fragile skin, and pay special attention to nutrition and pressure care.`,
        },
        {
          title: `Pregnancy`,
          content: `Healthy pregnant women generally heal normally. Caesarean section wounds are among the commonest surgical wounds in Nigerian hospitals, and their healing is threatened by obesity, anaemia, prolonged labour, chorioamnionitis, diabetes (including gestational diabetes), pre-eclampsia and emergency surgery. Keloid formation after caesarean section is not uncommon in predisposed women. Pregnancy also brings striae gravidarum, a form of dermal stretch injury. Antibiotics and analgesics for wound problems should be chosen with fetal safety and breastfeeding in mind.`,
        },
        {
          title: `Practice Where Resources Are Limited`,
          content: `Good wound care does not depend on expensive products. The principles that matter most are cheap:

- **Clean water and saline** for cleansing; boiled and cooled water is acceptable for many chronic wounds when saline is scarce.
- **Debridement** with a scalpel and forceps under good light, which costs little and achieves more than any dressing.
- **Nutrition**, including affordable protein sources and attention to anaemia.
- **Moisture balance with simple materials**: paraffin gauze, saline-moistened gauze changed before it dries, and simple absorbent pads for wet wounds. Avoid leaving dry gauze to adhere and tear the new tissue on removal.
- **Affordable antiseptics** such as povidone-iodine, and medical-grade honey where available.
- **Improvised negative pressure therapy** under supervision, and **split-thickness skin grafting**, which is the single most effective intervention for closing large clean wounds.
- **Treat the cause**: elevation, home-made off-loading, and pressure-relieving positioning cost nothing.
- **Education** of patients and families in clean dressing technique and recognition of warning signs.

Be alert to harmful traditional practices that present to us as complications: application of herbal pastes, hot compresses, cow dung or engine oil to wounds and burns, and tight traditional bone-setting splints that cause limb ischaemia. Ask about them non-judgementally, because patients will often return to them if they feel criticised.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Wound healing proceeds through four overlapping phases: haemostasis (minutes to hours), inflammation (to about day 4–6), proliferation (about day 3 to week 3) and remodelling (week 3 to 12–18 months)`,
    `Platelets start the process and release PDGF and TGF-β; neutrophils peak at 24–48 hours; macrophages dominate from 48–72 hours and are the master regulators of repair`,
    `Inflammation is necessary but must be self-limiting; inflammation that worsens after the third day suggests infection, and a chronic wound is one stuck in inflammation`,
    `Collagen synthesis needs oxygen, vitamin C, iron and alpha-ketoglutarate for hydroxylation and copper for cross-linking; hypoxia, scurvy and malnutrition directly weaken repair`,
    `Granulation tissue should be red, moist, granular and bleed on touch; pale, friable, overgranulated or sloughy beds signal a problem and will not take a skin graft`,
    `Epithelialisation is roughly twice as fast in a moist environment; the aim is moisture balance, not a wet wound`,
    `Tensile strength is about 20–30% at three weeks and about 70–80% at three months, and never exceeds about 80% of normal skin`,
    `Primary intention suits clean wounds without tissue loss, secondary intention suits infected or tissue-deficient wounds, and tertiary intention (delayed primary closure at 3–5 days) suits contaminated wounds`,
    `TIME is the framework of modern wound care: Tissue management, Infection and inflammation control, Moisture balance and Epithelial edge advancement, applied together at every assessment`,
    `TIME treats the wound bed; the cause (compression, off-loading, revascularisation, pressure relief) and the patient (glucose, nutrition, smoking, drugs, social factors) must be treated as well`,
    `A wound that has not reduced in area by about 40–50% after four weeks of good care is unlikely to heal on the same plan and needs escalation`,
    `Keloids extend beyond the wound, rarely regress and recur after excision alone; hypertrophic scars stay within the wound and often improve over 1–2 years`,
  ],

  examTips: [
    `Be able to draw a timeline of the four phases with the dominant cell in each, because examiners frequently ask which cell predominates at a given time`,
    `Know the steps of collagen synthesis and the cofactors (oxygen, vitamin C, iron, alpha-ketoglutarate, copper), since vitamin C deficiency and hypoxia are classic questions`,
    `Expand the TIME acronym correctly (Tissue, Infection or Inflammation, Moisture, Epithelial or Edge) and give the clinical observation, the biological problem and the intervention for each letter`,
    `Distinguish wound contraction (normal, by myofibroblasts) from contracture (pathological shortening of a mature scar), and state that skin grafts, especially full-thickness grafts, reduce contraction`,
    `Compare hypertrophic scars and keloids in a table, with borders, natural history, sites, histology and recurrence`,
    `Quote the tensile strength curve: about 80% at three months, never 100%`,
    `Know the stages of skin graft take (imbibition, inosculation, revascularisation) and the causes of graft failure (haematoma, seroma, infection, shear)`,
  ],

  clinicalPearls: [
    `Inflammation that is getting better is healing; inflammation that is getting worse after the third postoperative day is infection until proved otherwise`,
    `Pink, serosanguinous fluid from a laparotomy wound around days 5–10 is a warning of impending dehiscence; examine the wound and call your senior`,
    `Do not debride dry, stable eschar on an ischaemic heel or toe until the arterial supply has been assessed; you will create a larger wound that cannot heal`,
    `A shiny film over a wound that reforms quickly after cleansing, with stalled healing and friable granulation, suggests biofilm; regular debridement and a two-week topical antimicrobial challenge are the response, not repeated swabs`,
    `A rolled, everted or nodular edge on a long-standing ulcer or old burn scar is Marjolin ulcer until biopsy says otherwise`,
    `Measure every chronic wound weekly; "improving" written for four weeks often hides a wound that has not changed`,
    `Tell every surgical patient that the scar looks worst at about six to twelve weeks and improves for a year or more; it prevents many anxious return visits`,
    `In diabetic foot ulcers, callus at the edge raises local pressure and hides the true wound; pare it away as part of E`,
  ],

  commonMistakes: [
    `Treating a wound with a new dressing every few days without ever treating its cause (venous hypertension, pressure, ischaemia, neuropathy or poor glucose control)`,
    `Swabbing every open wound and treating colonising bacteria with antibiotics in the absence of clinical infection`,
    `Leaving dry gauze to stick to a granulating wound, then tearing off new tissue and epithelium at each change`,
    `Closing a contaminated traumatic or gunshot wound primarily instead of debriding it and planning delayed primary closure`,
    `Assuming a wound is strong once sutures are out and allowing heavy lifting or strain within the first weeks after laparotomy`,
    `Applying compression to a leg ulcer without first assessing the arterial supply with an ankle–brachial pressure index`,
    `Excising a keloid without adjuvant therapy, which commonly results in a larger recurrence`,
    `Writing "wound clean" without recording size, tissue types, exudate and edge, so that no one can tell whether the wound is progressing`,
  ],

  references: [
    `Thorne CH, Chung KC, Gosain AK, Gurtner GC, Mehrara BJ, Rubin JP, Spear SL (eds). Grabb and Smith's Plastic Surgery. 7th ed. Philadelphia: Wolters Kluwer/Lippincott Williams & Wilkins; 2014. Chapter on wound healing.`,
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey & Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018. Chapter on wounds, healing and tissue repair.`,
    `Singer AJ, Clark RAF. Cutaneous wound healing. N Engl J Med. 1999;341(10):738–746.`,
    `Gurtner GC, Werner S, Barrandon Y, Longaker MT. Wound repair and regeneration. Nature. 2008;453(7193):314–321.`,
    `Werner S, Grose R. Regulation of wound healing by growth factors and cytokines. Physiol Rev. 2003;83(3):835–870.`,
    `Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11(Suppl 1):S1–S28.`,
    `Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.`,
    `Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.`,
    `Lazarus GS, Cooper DM, Knighton DR, et al. Definitions and guidelines for assessment of wounds and evaluation of healing. Arch Dermatol. 1994;130(4):489–493.`,
    `Guo S, DiPietro LA. Factors affecting wound healing. J Dent Res. 2010;89(3):219–229.`,
    `Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.`,
    `Kantor J, Margolis DJ. A multicentre study of percentage change in venous leg ulcer area as a prognostic index of healing at 24 weeks. Br J Dermatol. 2000;142(5):960–964.`,
    `Leaper DJ, Schultz G, Carville K, Fletcher J, Swanson T, Drake R. Extending the TIME concept: what have we learned in the past 10 years? Int Wound J. 2012;9(Suppl 2):1–19.`,
    `International Wound Infection Institute (IWII). Wound Infection in Clinical Practice: Principles of Best Practice. London: Wounds International; 2022.`,
    `European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. 3rd ed. 2019.`,
    `Gold MH, Berman B, Clementoni MT, Gauglitz GG, Nahai F, Murcia C. Updated international clinical recommendations on scar management: part 1. Dermatol Surg. 2014;40(8):817–824.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 25-year-old man has a clean forearm laceration sutured in the emergency department. Biopsy of the wound edge at 36 hours after injury would be expected to show which cell as the predominant inflammatory cell?`,
      options: [
        `Macrophages`,
        `Neutrophils`,
        `Fibroblasts`,
        `T lymphocytes`,
        `Myofibroblasts`,
      ],
      correctAnswer: 1,
      explanation: `Neutrophils are the first leucocytes recruited to a wound, attracted by complement fragments, bacterial peptides, IL-8 and PDGF, and they peak at about 24–48 hours. Macrophages become dominant from about 48–72 hours, so at 36 hours they are increasing but not yet predominant. Fibroblasts arrive from about day 3, T lymphocytes around days 5–7, and myofibroblasts appear from the end of the first week. Knowing this sequence allows you to predict the normal appearance of a wound and to interpret delays.`,
    },
    {
      id: 'q2',
      question: `In experimental studies of wound healing, depletion of which single cell type most severely impairs the repair of a clean, uncontaminated skin wound?`,
      options: [
        `Neutrophil`,
        `Mast cell`,
        `Eosinophil`,
        `Macrophage`,
        `Basophil`,
      ],
      correctAnswer: 3,
      explanation: `The macrophage is the master regulator of repair. It clears debris and apoptotic neutrophils, then switches towards a pro-repair phenotype and secretes PDGF, TGF-β, VEGF and FGF that recruit fibroblasts and drive angiogenesis. Macrophage depletion severely impairs healing. Clean wounds can heal without neutrophils, which matter chiefly for killing bacteria, so neutrophil depletion is the strongest distractor but is wrong. Mast cells contribute histamine to early vascular changes, and eosinophils and basophils have no essential role in skin repair.`,
    },
    {
      id: 'q3',
      question: `A 40-year-old man admitted with an open tibial fracture wound has lived for months on a diet of cassava and rice with no fruit or vegetables. He has bleeding gums, perifollicular haemorrhages and an old scar that has reopened. Which step in wound healing is most directly impaired?`,
      options: [
        `Hydroxylation of proline and lysine residues in procollagen`,
        `Cross-linking of collagen fibrils by lysyl oxidase`,
        `Platelet aggregation in response to ADP`,
        `Migration of keratinocytes across the wound`,
        `Cleavage of fibrinogen to fibrin by thrombin`,
      ],
      correctAnswer: 0,
      explanation: `This is scurvy. Vitamin C (ascorbate) is the cofactor for prolyl and lysyl hydroxylase, which hydroxylate proline and lysine in procollagen chains so that a stable triple helix can form. Without it, collagen is weak, wounds fail and old scars reopen. Lysyl oxidase cross-linking depends on copper, not vitamin C, so that option is the closest distractor but is wrong. Platelet aggregation, thrombin activity and keratinocyte migration are not directly dependent on ascorbate, although bleeding gums reflect weakened vessel collagen.`,
    },
    {
      id: 'q4',
      question: `A 34-year-old woman had an elective laparotomy four days ago. Her wound has a 4 cm rim of spreading erythema, increasing tenderness and a purulent discharge. Her temperature is 38.4 °C. On the second day the wound showed only a narrow rim of redness. What is the most likely explanation?`,
      options: [
        `Normal inflammatory phase of healing`,
        `Hypertrophic scar formation`,
        `Contact dermatitis from the dressing`,
        `Wound haematoma without infection`,
        `Surgical site infection`,
      ],
      correctAnswer: 4,
      explanation: `Normal inflammation is maximal in the first 48–72 hours, with a narrow rim of erythema along the edge, and then settles. Inflammation that worsens after the third day, with spreading erythema beyond about 2 cm, increasing pain, purulent discharge and fever, indicates surgical site infection. Normal inflammation is the main distractor but does not produce pus or worsening after day three. Hypertrophic scarring appears weeks later. Contact dermatitis is itchy and follows the dressing outline, and a sterile haematoma does not produce pus.`,
    },
    {
      id: 'q5',
      question: `A 52-year-old woman with a chronic venous leg ulcer has a wound bed that is bright red, moist and granular and bleeds on light touch, but the granulation stands 3 mm above the surrounding skin and the edge has not advanced for three weeks. Which is the most appropriate next step?`,
      options: [
        `Start oral antibiotics for presumed infection`,
        `Apply a hydrogel to increase moisture`,
        `Reduce the overgranulation, for example with a firm foam dressing or silver nitrate`,
        `Excise the whole ulcer bed in theatre`,
        `Stop compression therapy`,
      ],
      correctAnswer: 2,
      explanation: `This is overgranulation (hypergranulation), which stands proud of the skin and physically blocks keratinocytes from migrating across the wound, so the edge stops advancing. It is often associated with excess moisture, friction or bacterial burden. Reducing it with a firmer pressure dressing, an absorbent foam or silver nitrate cautery, under senior guidance, allows epithelialisation to resume. Adding hydrogel would worsen excess moisture. Antibiotics are not indicated without signs of infection, surgical debridement is excessive, and compression treats the venous cause and must continue.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old man had a laparotomy with mass closure of the abdominal wall three weeks ago. He asks whether his wound is now "as strong as before". What is the best estimate of the tensile strength of his scar relative to normal tissue at this time?`,
      options: [
        `About 20–30%`,
        `About 5%`,
        `About 50–60%`,
        `About 80%`,
        `About 100%`,
      ],
      correctAnswer: 0,
      explanation: `At about three weeks a healing wound has roughly 20–30% of the strength of unwounded tissue. Strength rises to around 50% by six weeks and about 70–80% by three months, and it never exceeds about 80% of normal. A value of 5% fits the end of the first week, when the sutures hold the wound. Choosing 80% or 100% at three weeks would lead to unsafe advice on lifting and strain; patients should avoid heavy lifting until the wound has had several months to remodel.`,
    },
    {
      id: 'q7',
      question: `A 45-year-old farmer presents 14 hours after a deep cutlass laceration to the calf contaminated with soil and manure. After thorough debridement and irrigation in theatre, the wound is clean but there are concerns about residual contamination. Which plan is most appropriate?`,
      options: [
        `Immediate primary closure with interrupted nylon sutures`,
        `Leave open to heal entirely by secondary intention over several months`,
        `Leave open with dressings and plan delayed primary closure at about 3–5 days if clean`,
        `Immediate split-thickness skin graft to the wound`,
        `Primary closure over a drain with prophylactic antibiotics only`,
      ],
      correctAnswer: 2,
      explanation: `Heavily contaminated wounds presenting late are best managed by debridement, irrigation and dressing, then delayed primary (tertiary intention) closure at about 3–5 days once the wound is clean and in the proliferative phase, which carries a lower infection risk than immediate closure. Primary closure, even with a drain and antibiotics, risks trapping infection. Leaving the wound to heal entirely by secondary intention wastes months and leaves a poor scar. An immediate graft on a contaminated bed is likely to fail.`,
    },
    {
      id: 'q8',
      question: `A 7-year-old girl sustained a burn to the anterior neck that was treated at home and healed by secondary intention over three months. She now cannot extend her neck fully and her lower lip is pulled down. Which process is primarily responsible for her deformity?`,
      options: [
        `Keloid formation`,
        `Failure of epithelialisation`,
        `Excessive angiogenesis`,
        `Persistent neutrophilic inflammation`,
        `Myofibroblast-mediated contraction producing a contracture`,
      ],
      correctAnswer: 4,
      explanation: `Open wounds left to heal by secondary intention are reduced in size by myofibroblasts containing alpha smooth muscle actin. Across a mobile area such as the neck this contraction, followed by shortening of the mature scar, produces a contracture that limits movement and distorts structures such as the lip. Keloids extend beyond the wound borders and rarely cause contractures. The wound has epithelialised, so failure of epithelialisation is wrong. Early excision and grafting and splinting in extension would have reduced this risk.`,
    },
    {
      id: 'q9',
      question: `A 60-year-old man with a sacral pressure injury has a wound bed covered with 70% adherent yellow slough and 30% pale granulation. There is no erythema, odour or fever. Using the TIME framework, which element should be addressed first and most urgently?`,
      options: [
        `Epithelial edge advancement with a skin graft`,
        `Tissue management by debridement of the non-viable slough`,
        `Moisture balance with a superabsorbent dressing`,
        `Infection control with intravenous antibiotics`,
        `Regeneration with a cell-based skin substitute`,
      ],
      correctAnswer: 1,
      explanation: `T in TIME stands for tissue management. Slough is non-viable tissue that feeds bacteria, maintains inflammation, blocks granulation and epithelial migration, and hides the true wound depth. Removing it by sharp, autolytic or surgical debridement is the priority here. A skin graft will not take on a sloughy bed. There are no signs of infection, so intravenous antibiotics are not indicated. Moisture management and advanced regenerative products are considered after the bed has been cleaned, and pressure relief must accompany all of these steps.`,
    },
    {
      id: 'q10',
      question: `A 68-year-old diabetic man has a dry, black, firmly adherent eschar on his heel. Foot pulses are absent and the ankle–brachial pressure index cannot be obtained because the vessels are incompressible. There is no erythema, fluctuance or discharge. What is the most appropriate management of the eschar?`,
      options: [
        `Sharp debridement of the eschar at the bedside today`,
        `Apply a hydrogel to soften the eschar for autolytic debridement`,
        `Apply maggot therapy to the eschar`,
        `Keep the eschar dry and protected and arrange urgent vascular assessment`,
        `Apply wet-to-dry saline gauze twice daily`,
      ],
      correctAnswer: 3,
      explanation: `Stable, dry eschar on an ischaemic limb acts as a natural cover and should usually not be debrided or softened until the arterial supply has been assessed and, if possible, revascularised. Debriding an ischaemic wound creates a larger wound that cannot heal and risks infection and limb loss. Hydrogel and maggots promote moist autolytic or biological debridement and may convert dry necrosis into wet infection. Wet-to-dry gauze is non-selective and inappropriate. Incompressible vessels mean that toe pressures or duplex imaging are needed.`,
    },
    {
      id: 'q11',
      question: `A diabetic foot ulcer has been treated with off-loading and good wound care for six weeks. It has stopped improving, the granulation has become dark red and friable and bleeds easily, the exudate has increased and there is a new unpleasant odour. There is no cellulitis or fever. What is the most likely explanation?`,
      options: [
        `Normal proliferative phase`,
        `Spreading infection requiring intravenous antibiotics`,
        `Local (covert) infection or critical colonisation, probably with biofilm`,
        `Overgranulation from excessive moisture`,
        `Simple bacterial contamination`,
      ],
      correctAnswer: 2,
      explanation: `Stalled healing, friable bleeding granulation, increased exudate and new odour, without cellulitis or systemic signs, are the subtle signs of local (covert) infection, formerly called critical colonisation, and suggest biofilm. Management is under the I of TIME: debridement, cleansing and a topical antimicrobial for about two weeks before reassessment, while checking for osteomyelitis. Spreading infection would show cellulitis, lymphangitis or systemic signs. Contamination causes no harm, healthy granulation is not friable or offensive, and overgranulation is raised rather than friable.`,
    },
    {
      id: 'q12',
      question: `A house officer is choosing a dressing for a clean, granulating leg wound that is producing heavy exudate, with white macerated skin around the edges. Which dressing choice best meets the principle of moisture balance?`,
      options: [
        `An alginate or hydrofibre primary dressing with an absorbent foam secondary dressing and a periwound barrier`,
        `A hydrogel covered with a transparent film`,
        `A thin hydrocolloid changed weekly`,
        `Dry gauze left in place until it is soaked through`,
        `Leaving the wound exposed to the air to dry`,
      ],
      correctAnswer: 0,
      explanation: `M in TIME stands for moisture balance: moist but not wet. A heavily exuding wound with periwound maceration needs a highly absorbent primary dressing such as alginate or hydrofibre, an absorbent secondary layer, and protection of the surrounding skin with a barrier film or cream, with changes before saturation. Hydrogel donates moisture and would worsen maceration. A thin hydrocolloid suits low-exudate wounds. Saturated gauze macerates skin and adheres, and leaving the wound to dry slows epithelialisation.`,
    },
    {
      id: 'q13',
      question: `A 50-year-old woman with a venous leg ulcer has had compression, regular debridement and appropriate dressings for four weeks. The ulcer area has fallen from 20 cm² to 18.5 cm². What is the most appropriate interpretation and action?`,
      options: [
        `Healing is on track and the plan should continue unchanged`,
        `The ulcer is likely to heal within the next four weeks`,
        `Compression should be stopped because it is not working`,
        `Systemic antibiotics should be started empirically`,
        `The reduction is inadequate; reassess the diagnosis, cause and TIME elements and escalate`,
      ],
      correctAnswer: 4,
      explanation: `The area has reduced by only about 7.5% in four weeks. Studies of venous leg ulcers show that a reduction of about 40% or more at four weeks predicts healing, while smaller reductions predict failure on the current plan. This should trigger reassessment of the diagnosis (including biopsy if atypical), the arterial supply, adherence to compression, nutrition and each TIME component, with senior or specialist referral. Compression treats the cause and should not simply be stopped, and antibiotics are not indicated without infection.`,
    },
    {
      id: 'q14',
      question: `A 22-year-old woman presents with a firm, shiny, itchy mass on her earlobe that began a year after ear piercing and has grown well beyond the original puncture site. Her mother has similar lesions. What is the most likely diagnosis?`,
      options: [
        `Hypertrophic scar`,
        `Keloid`,
        `Epidermoid cyst`,
        `Pyogenic granuloma`,
        `Dermatofibroma`,
      ],
      correctAnswer: 1,
      explanation: `A keloid extends beyond the borders of the original wound, often appears months after injury, rarely regresses, is common on the earlobe after piercing, and shows a strong familial and ethnic predisposition, being more common in darker skin. A hypertrophic scar remains within the original wound, usually appears within weeks and often regresses partly. An epidermoid cyst is a mobile, fluctuant or firm cyst with a punctum. A pyogenic granuloma is a rapidly growing, friable vascular lesion that bleeds easily.`,
    },
    {
      id: 'q15',
      question: `The keloid in the previous patient is surgically excised. Which approach is most likely to reduce the risk of recurrence?`,
      options: [
        `Excision alone with tension-free closure`,
        `Excision followed by oral antibiotics for two weeks`,
        `Excision followed by daily hot compresses`,
        `Excision combined with adjuvant intralesional triamcinolone and pressure earrings`,
        `Excision and healing by secondary intention`,
      ],
      correctAnswer: 3,
      explanation: `Keloid excision alone carries a high recurrence rate, often producing a larger lesion. Adjuvant therapy is therefore standard: intralesional triamcinolone acetonide (typically 10–40 mg/mL at intervals of a few weeks), pressure earrings for earlobe keloids, silicone, or radiotherapy in selected adults. Tension-free closure helps but is insufficient on its own, making it the strongest distractor. Antibiotics and hot compresses have no role in preventing recurrence, and secondary intention prolongs inflammation, which promotes rather than prevents abnormal scarring.`,
    },
    {
      id: 'q16',
      question: `A 55-year-old man has a 20-year-old burn scar on his lower leg with an ulcer that has failed to heal for eight months despite good care. The edge has recently become raised and everted, the base bleeds easily and there is an offensive discharge. What is the most important next step?`,
      options: [
        `Apply a silver dressing for two weeks and review`,
        `Biopsy the ulcer edge`,
        `Start oral antibiotics for six weeks`,
        `Apply compression bandaging`,
        `Arrange split-thickness skin grafting`,
      ],
      correctAnswer: 1,
      explanation: `A non-healing ulcer in an old burn scar with an everted edge, contact bleeding and offensive discharge suggests Marjolin ulcer, usually squamous cell carcinoma. A biopsy of the edge (and often several sites) is essential before any other treatment, because these tumours are aggressive and frequently spread to regional nodes. A silver dressing or antibiotics would delay diagnosis. Compression is not indicated without venous disease, and grafting over an undiagnosed malignancy would be a serious error.`,
    },
    {
      id: 'q17',
      question: `A house officer notices pink, serosanguinous fluid soaking the dressing of a 65-year-old malnourished man on the sixth day after an emergency laparotomy for typhoid perforation. The skin sutures are intact. What is the most likely diagnosis to exclude urgently?`,
      options: [
        `Normal serous discharge from an inflamed wound`,
        `Superficial stitch abscess`,
        `Seroma of the subcutaneous tissue`,
        `Anastomotic leak presenting through the drain`,
        `Impending fascial dehiscence (burst abdomen)`,
      ],
      correctAnswer: 4,
      explanation: `Serosanguinous "pink fluid" from a laparotomy wound around days 5–10 is the classic warning sign of fascial dehiscence, especially after emergency surgery for peritonitis in a malnourished patient. The skin may remain intact while the fascia beneath has separated. The wound should be examined and the senior surgeon informed; if dehiscence occurs, cover the bowel with warm, moist packs. Seroma and stitch abscess are less dangerous and do not explain the timing and risk profile. An anastomotic leak presents with peritonitis or enteric drain fluid.`,
    },
    {
      id: 'q18',
      question: `A split-thickness skin graft is applied to a clean, granulating leg wound. On inspection at day 5, a large area of the graft is lifted, white and floating on dark, clotted material. What is the most likely cause of the graft failure?`,
      options: [
        `Haematoma beneath the graft preventing revascularisation`,
        `Rejection of the graft by the immune system`,
        `Excessive contraction of the graft`,
        `The graft was applied upside down`,
        `Normal appearance of a graft at day 5`,
      ],
      correctAnswer: 0,
      explanation: `A graft survives the first 24–48 hours by plasmatic imbibition and becomes revascularised by inosculation and vessel ingrowth over the following days. Anything that separates graft from bed, most commonly haematoma, then seroma, infection and shear, prevents this and causes graft loss. Dark clotted material beneath a lifted graft is haematoma. An autograft is not rejected. Contraction is a late phenomenon. An inverted graft is a recognised error but does not produce clot beneath it. A healthy day-5 graft is pink and adherent.`,
    },
    {
      id: 'q19',
      question: `A 38-year-old woman on long-term oral prednisolone for systemic lupus erythematosus has an abdominal wound that is healing very slowly. Which statement best describes the effect of the steroid on her wound healing?`,
      options: [
        `It mainly impairs platelet aggregation during haemostasis`,
        `It accelerates collagen deposition but weakens cross-linking`,
        `It suppresses inflammation and macrophage function, delaying fibroplasia, contraction and epithelialisation`,
        `It has no clinically significant effect on healing at any dose`,
        `It only affects the remodelling phase after three weeks`,
      ],
      correctAnswer: 2,
      explanation: `Systemic corticosteroids suppress the inflammatory phase, particularly macrophage recruitment and function, and so reduce the growth factor signals that drive the proliferative phase. Fibroplasia, collagen synthesis, wound contraction and epithelialisation are all impaired, with the greatest effect when steroids are given around the time of injury. They do not mainly affect platelets and do not accelerate collagen deposition. The effect is clinically significant at therapeutic doses, so sutures should stay in longer and nutrition should be optimised.`,
    },
    {
      id: 'q20',
      question: `In the TIME framework for chronic wounds, a wound with a clean, well-granulated bed and controlled exudate whose edge is rolled under and has not advanced for six weeks is a problem mainly in which element?`,
      options: [
        `T: tissue management`,
        `I: infection and inflammation control`,
        `M: moisture balance`,
        `E: epithelial (edge) advancement`,
        `S: social factors only`,
      ],
      correctAnswer: 3,
      explanation: `E stands for epithelial or edge advancement. A rolled edge (epibole) shows that keratinocytes have stopped migrating, often because of senescent cells at the rim or an unresolved cause. The response is to re-check T, I and M and the underlying cause, then debride or freshen the edge and consider grafting or advanced therapies. The bed is clean, so T is not the issue, and exudate is controlled, so M is satisfactory. Social factors may contribute but do not explain the edge appearance.`,
    },
    {
      id: 'q21',
      question: `A 48-year-old woman with a chronic venous leg ulcer has had the same dressing for three months without improvement. A senior explains that chronic wound fluid differs from acute wound fluid. Which feature is most characteristic of the chronic wound environment?`,
      options: [
        `High matrix metalloproteinase and elastase activity that degrades new matrix and growth factors`,
        `Low numbers of inflammatory cells`,
        `Abundant, active growth factors with increased receptor expression`,
        `Rapidly dividing, highly responsive fibroblasts at the edge`,
        `Absence of bacteria in the wound bed`,
      ],
      correctAnswer: 0,
      explanation: `Chronic wounds are stuck in the inflammatory phase. Their fluid contains excessive matrix metalloproteinases, particularly MMP-8 and MMP-9, and neutrophil elastase, with relatively low levels of inhibitors, so new matrix, growth factors and their receptors are degraded as fast as they form. Inflammatory cells are persistently high rather than low. Edge cells are often senescent and poorly responsive rather than dividing rapidly. Bacteria, frequently organised as biofilm, are almost always present.`,
    },
    {
      id: 'q22',
      question: `A 29-year-old man has a 2 cm wound on the anterior shin with no signs of infection. The nurse asks whether to send a wound swab "to be safe" at each dressing change. What is the best advice?`,
      options: [
        `Send a swab at every dressing change to track the bacteria present`,
        `Send a swab and treat any organism grown with oral antibiotics`,
        `Apply a topical antibiotic cream routinely to prevent infection`,
        `Swab only after applying antiseptic so that the result is not contaminated`,
        `Do not swab; send a culture only if clinical signs of infection develop, after cleansing and debridement`,
      ],
      correctAnswer: 4,
      explanation: `All open wounds contain bacteria, and swabs of clinically uninfected wounds simply grow colonisers, which leads to unnecessary antibiotic use and resistance. Infection is a clinical diagnosis. When culture is needed, it is taken after cleansing and debridement, from viable tissue using the Levine technique, or preferably a tissue sample. Swabbing after antiseptic gives falsely negative results. Routine topical antibiotic creams on chronic wounds are discouraged because of resistance and contact sensitisation.`,
    },
    {
      id: 'q23',
      question: `A 26-year-old man sustains a superficial abrasion over the forearm in a motorcycle crash. The house officer explains to him how the wound will heal. Which statement is most accurate?`,
      options: [
        `It will heal by contraction, pulling the edges together`,
        `It will heal by granulation tissue filling the defect followed by scar formation`,
        `It will heal by epithelial regeneration from the edges and surviving hair follicles and sweat glands, usually with little scarring`,
        `It must be closed with sutures to avoid a scar`,
        `It needs a skin graft to heal`,
      ],
      correctAnswer: 2,
      explanation: `A superficial abrasion is a partial-thickness wound. The epidermis regenerates from keratinocytes at the edges and from the epithelial lining of surviving hair follicles and sweat glands within the dermis. Superficial wounds heal within about 10–14 days with little or no scar, especially when kept moist and clean of embedded dirt, which can tattoo the skin. Granulation and contraction are features of full-thickness wounds. Sutures cannot close an abrasion, and grafting is reserved for deep dermal or full-thickness loss.`,
    },
    {
      id: 'q24',
      question: `A 70-year-old woman with a malnourished appearance has a pressure injury that is slow to heal. Her albumin is low and she eats about half of each meal. Apart from pressure relief and wound care, which intervention is most appropriate?`,
      options: [
        `Prescribe high-dose zinc supplements for three months regardless of zinc status`,
        `Refer to the dietitian and aim for adequate energy with about 1.25–1.5 g/kg/day of protein if no renal or hepatic contraindication`,
        `Give an albumin infusion to correct the low albumin`,
        `Keep the patient nil by mouth to reduce the risk of aspiration`,
        `Start oral corticosteroids to improve her appetite`,
      ],
      correctAnswer: 1,
      explanation: `Malnutrition impairs fibroplasia, collagen synthesis and immunity. Pressure injury guidelines advise nutritional assessment and adequate energy with about 1.25–1.5 g/kg/day of protein unless contraindicated by renal or hepatic disease, with dietitian input. Low albumin is a marker of illness and malnutrition rather than its direct cause, so albumin infusion does not help healing. Zinc supplements are given only when deficiency is suspected. Fasting worsens malnutrition, and corticosteroids impair healing further.`,
    },
    {
      id: 'q25',
      question: `A 33-year-old woman had a facial laceration closed with fine nylon sutures. She also has a sutured laceration over the anterior knee from the same accident. Which suture removal plan is most appropriate?`,
      options: [
        `Remove both sets at 14 days`,
        `Remove both sets at 3–5 days`,
        `Remove the facial sutures at 10–14 days and the knee sutures at 3–5 days`,
        `Remove the facial sutures at about 3–5 days and the knee sutures at about 14 days`,
        `Leave both sets until they fall out spontaneously`,
      ],
      correctAnswer: 3,
      explanation: `The face has an excellent blood supply and heals quickly, and sutures left beyond about 5 days leave cross-hatched marks, so facial sutures are removed at about 3–5 days, supported by adhesive strips. A wound over the knee is under tension and repeated movement, so sutures are left for about 14 days to reduce the risk of dehiscence. Removing both early risks knee wound breakdown, removing both late scars the face, and the reversed plan is wrong for both sites. Nylon sutures do not fall out.`,
    },
  ],
};

export default article;
