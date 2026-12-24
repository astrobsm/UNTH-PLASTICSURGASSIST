import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Wound Classifications: Systems, Uses and Clinical Decisions',
  overview: `A wound is a disruption of the normal anatomical structure and function of the skin and the tissues beneath it. That definition is simple, but the wounds seen on a surgical ward are not: a clean thyroidectomy incision, a motorcycle degloving injury of the leg, a sacral pressure injury in a paraplegic patient, a neuro-ischaemic diabetic foot and a flame burn of the chest are all wounds, and each demands a different decision. Classification is the tool that turns a description into a decision. It allows the surgeon to predict how the wound will behave, to choose between closing it and leaving it open, to decide whether antibiotics, compression, offloading, revascularisation or a flap are needed, to communicate unambiguously with colleagues, and to audit outcomes.

No single classification describes a wound completely, because each system answers a different question. Duration asks how long the wound has been present and whether it is following the normal sequence of repair (acute or chronic). Mechanism asks how it was caused (incised, lacerated, crushed, bitten, burnt, shot). Contamination asks how heavily it is colonised and therefore how likely it is to become infected (the CDC surgical wound classes). Depth asks which tissue layers are lost (superficial, partial thickness, full thickness, complex). Mode of healing asks how it will close (primary, secondary or tertiary intention). The wound bed classification, by colour and by the TIME framework, asks what the surface looks like today and what must be done to it. Finally, aetiology-specific systems grade the severity of a wound of one particular cause: the NPIAP stages for pressure injuries, Wagner, University of Texas, SINBAD and WIfI for the diabetic foot, CEAP for venous disease, Fontaine and Rutherford for limb ischaemia, Gustilo–Anderson and Tscherne for open and closed fractures, the ISTAP types for skin tears, and the depth categories for burns.

This lecture works through each system in turn: its definitions, the biology that underpins it, its strengths and weaknesses, and the clinical decision it supports. It then shows how investigations refine the classification, how the combined classification drives a step-by-step management plan, how the systems behave in children, the elderly and pregnant women, and how they are used in a resource-limited setting such as a Nigerian teaching hospital, where Doppler machines, transcutaneous oximetry and microbiology may be scarce but a careful bedside classification costs nothing. The central message is that a wound is never adequately documented by one word ("dirty", "chronic", "deep"): a complete wound description combines several systems in one sentence, and that sentence tells the next doctor what to do.`,
  learningObjectives: [
    'Define a wound, an acute wound and a chronic (hard-to-heal) wound, and explain the cellular and molecular reasons why some wounds fail to heal',
    'Classify any wound by duration, mechanism, contamination class, depth and intended mode of healing, and state the management decision each classification supports',
    'Apply the CDC surgical wound classes and SSI definitions to choose antibiotic prophylaxis and decide between primary and delayed closure',
    'Describe a wound bed using the colour classification, the TIME/TIMERS framework and the wound infection continuum, and choose a matching dressing or debridement strategy',
    'Stage pressure injuries using the NPIAP 2016 system, including unstageable and deep tissue injury, and recognise early injury in darkly pigmented skin',
    'Grade a diabetic foot ulcer using Wagner, University of Texas, SINBAD, IWGDF/IDSA infection grades and WIfI, and explain what each adds',
    'Use CEAP, the ankle–brachial pressure index, Fontaine and Rutherford to classify leg ulcers and decide when compression is safe',
    'Classify open fractures by Gustilo–Anderson and closed soft tissue injury by Tscherne, and plan the timing of debridement and soft tissue cover',
    'Combine systems into a complete wound description and adapt classification and management to children, older adults, pregnancy and resource-limited practice',
  ],
  sections: [
    {
      title: 'Definitions and why we classify wounds',
      content: `The vocabulary of wounds must be precise, because the same word carries different consequences in different contexts. A "dirty" wound to an anaesthetist may simply mean a wound that has not been cleaned; to a surgeon it is CDC class IV and should not be closed primarily.

- **Wound:** a disruption of the normal anatomical structure and function of the skin or mucosa, with or without loss of underlying tissue.
- **Acute wound:** a wound that proceeds through an orderly and timely sequence of repair (haemostasis, inflammation, proliferation and remodelling) to a sustained restoration of anatomical and functional integrity. Surgical incisions, clean lacerations and most superficial burns behave this way.
- **Chronic (hard-to-heal) wound:** a wound that has failed to proceed through the orderly and timely sequence of repair, or that has proceeded without restoring sustained integrity. In practice a wound that has not healed, or has not reduced substantially in size, after **4–6 weeks** of appropriate care is treated as chronic; many research definitions use 12 weeks. The newer term "hard-to-heal" is used in international consensus documents because it stresses failure to progress rather than mere age.
- **Ulcer:** a break in the continuity of an epithelial surface with progressive loss of surface tissue. The word implies a lesion that has arisen from within (ischaemia, venous hypertension, neuropathy, pressure, infection or tumour) or a wound that is not healing.
- **Erosion:** loss of epidermis only, healing without a scar. **Excoriation** is an erosion caused by scratching.
- **Sinus:** a blind track lined by granulation tissue leading from an epithelial surface into the tissues. **Fistula:** an abnormal communication between two epithelial surfaces.
- **Surgical site infection (SSI):** infection of the incision or of the organ or space operated upon, occurring within 30 days of the operation. For implant surgery the 1999 CDC guideline extended this to one year; current US (NHSN) surveillance instead uses 90 days for a specified list of operations, such as joint replacement, breast surgery and hernia repair.`,
      subsections: [
        {
          title: 'What a good classification must do',
          content: `A classification is only useful if it changes what the clinician does. Good systems share several properties:

- **Clinical relevance:** each category is linked to a decision (close or leave open, compress or not, revascularise or not, graft or flap).
- **Prognostic value:** higher categories predict worse outcomes, such as infection, non-healing, amputation or death. The University of Texas and WIfI systems were validated against amputation; the CDC classes were validated against SSI rates.
- **Reproducibility:** two observers should assign the same category. Systems based on objective features (depth to bone, measured ankle pressure) are more reproducible than those based on judgement (the extent of soft tissue damage in Gustilo type II versus IIIA).
- **Simplicity:** a system that cannot be remembered at 2 a.m. on a busy emergency take will not be used.
- **Comprehensiveness without overlap:** each wound should fit one category only. The Wagner system is criticised because infection and ischaemia appear in some grades but not others, so two very different feet can share a grade.

No single system meets all of these. This is why a complete description uses several, each answering its own question.`,
        },
        {
          title: 'An overview of the major systems',
          content: `| Question asked | System | Main decision supported |
|---|---|---|
| How long and is it progressing? | Acute versus chronic; phases of healing | Search for a cause of chronicity |
| How was it caused? | Mechanism (incised, lacerated, crush, bite, burn, missile) | Exploration, debridement, closure, antibiotics |
| How contaminated is it? | CDC wound class I–IV | Prophylaxis; primary versus delayed closure |
| How deep is it? | Superficial, partial, full thickness, complex | Expected healing route; graft or flap |
| How will it close? | Primary, secondary, tertiary intention | Timing and method of closure |
| What does the bed look like? | Colour; TIME/TIMERS; infection continuum | Debridement and dressing choice |
| Pressure injury | NPIAP 2016 stages | Offloading, debridement, reconstruction |
| Diabetic foot | Wagner, University of Texas, SINBAD, IWGDF/IDSA, WIfI | Antibiotics, revascularisation, amputation risk |
| Venous and arterial disease | CEAP; ABPI; Fontaine; Rutherford | Compression safety; vascular referral |
| Open and closed fractures | Gustilo–Anderson; Tscherne | Timing of debridement and flap cover |
| Skin tears | ISTAP types 1–3 | Flap realignment and dressing |
| Burns | Depth and total body surface area | Fluids, excision and grafting |`,
        },
      ],
    },
    {
      title: 'Epidemiology and burden of wounds',
      content: `Wounds are among the commonest problems in surgical practice, yet good population data are scarce, especially in sub-Saharan Africa. What follows distinguishes what is well established globally from what is reported in West African hospital series. Figures are given only where they are widely published; local numbers that are not in the literature are deliberately not quoted.`,
      subsections: [
        {
          title: 'Global picture',
          content: `- **Surgical site infection:** SSI is one of the commonest healthcare-associated infections worldwide. The World Health Organization, in the evidence reviews behind its 2016 global guidelines for the prevention of SSI, found that SSI was the most frequently surveyed and most frequent healthcare-associated infection in low- and middle-income countries, with rates substantially higher than in high-income countries.
- **Chronic leg ulcers:** in high-income countries the prevalence of active leg ulceration is usually quoted at roughly 0.1–0.3% of adults, rising steeply with age, and venous disease accounts for the majority.
- **Diabetic foot ulcers:** the lifetime risk of a foot ulcer in a person with diabetes has been estimated at 19–34%, and recurrence after healing is common, with about 40% recurring within one year in a frequently cited review (Armstrong, Boulton and Bus, 2017). Diabetic foot disease precedes most non-traumatic lower limb amputations.
- **Pressure injuries:** these remain common in hospitals and long-term care facilities worldwide and are widely regarded as a marker of the quality of nursing and medical care.
- **Trauma and burns:** road traffic injury is a leading cause of death and disability in young adults globally, with the burden concentrated in low- and middle-income countries; WHO estimates that the large majority of burn deaths also occur in low- and middle-income countries.`,
        },
        {
          title: 'Nigerian and West African practice',
          content: `Nigerian data are largely hospital-based case series rather than community surveys, so they describe the patients who reach hospital, not the true prevalence. The consistent themes in these series and in daily practice at UNTH are:

- **Trauma predominates** among acute wounds: road traffic crashes (particularly motorcycle crashes), assaults, gunshot injuries, farm and machine injuries, and falls. Open tibial fractures with soft tissue loss and degloving injuries of the lower limb are frequent referrals to plastic surgery.
- **Burns** are common, especially flame burns from kerosene and petrol (including fuel tanker explosions) and scalds in children. Many patients present late, after traditional remedies, with infected wounds whose depth has progressed.
- **Diabetic foot disease** is a major cause of admission and of major amputation in Nigerian teaching hospitals. Late presentation, footwear practices, walking barefoot, poor glycaemic control and limited access to vascular imaging contribute.
- **Chronic wounds** in the tropics include not only venous, arterial and diabetic ulcers but also sickle cell leg ulcers, tropical ulcers, Buruli ulcer (reported from parts of southern Nigeria), leprosy plantar ulcers, ulcers following snakebite or traditional scarification, and malignant ulcers such as Marjolin's ulcer in chronic burn scars.
- **Surgical site infection** rates reported from Nigerian centres are generally higher than those from high-income countries, reflecting late presentation, emergency surgery, malnutrition, anaemia, prolonged operations and limited resources for infection prevention.

These features matter for classification: a system developed for elderly venous ulcer patients in Europe must be applied with judgement to a young farmer with a tropical ulcer, and a diabetic foot classified without any vascular assessment will be misclassified.`,
        },
      ],
    },
    {
      title: 'The biology behind the classifications',
      content: `Every classification of wounds is ultimately a statement about biology: which tissues are lost, which cells remain to repair them, and what is stopping repair. A surgeon who understands the biology can reason through an unfamiliar wound instead of memorising tables.`,
      subsections: [
        {
          title: 'Skin anatomy relevant to wound depth',
          content: `- **Epidermis:** stratified squamous keratinising epithelium, 0.05–1.5 mm thick depending on site. It is avascular and regenerates from its basal layer. Loss confined to the epidermis heals by regeneration without scarring.
- **Dermis:** the papillary dermis (thin, loosely arranged, rich in capillary loops) and the reticular dermis (thick, dense collagen and elastin). The dermis provides tensile strength. Its thickness varies greatly: thin on the eyelid, thick on the back.
- **Skin appendages:** hair follicles, sebaceous glands and sweat glands are lined by epithelium and extend into the deep dermis and subcutaneous fat. After a partial-thickness injury these surviving epithelial islands migrate outwards and resurface the wound from within, which is why partial-thickness wounds heal quickly.
- **Subcutaneous tissue:** fat and fibrous septa carrying the vessels that supply the skin through the subdermal plexus.
- **Deep fascia, muscle, tendon, bone:** exposure of these structures defines a complex wound and usually changes reconstruction from a graft to a flap, because bare tendon (without paratenon), bare bone (without periosteum) and bare cartilage (without perichondrium) will not support a skin graft.`,
        },
        {
          title: 'The phases of normal healing',
          content: `| Phase | Timing (approximate) | Key cells and events |
|---|---|---|
| Haemostasis | Minutes to hours | Vasoconstriction, platelet plug, fibrin clot; platelets release PDGF and TGF-beta |
| Inflammation | Day 1 to about day 4–6 | Neutrophils clear bacteria; macrophages (from about 48–72 hours) clear debris and orchestrate repair |
| Proliferation | About day 4 to week 3 | Fibroblasts lay down type III collagen; angiogenesis forms granulation tissue; myofibroblasts contract; epithelial migration |
| Remodelling (maturation) | Week 3 to 1–2 years | Type III collagen replaced by type I; cross-linking; tensile strength reaches about 80% of normal skin at most |

The phases overlap. Tensile strength of an incision is only a few per cent of normal in the first week, which is why sutures are left long enough and why patients are told to avoid heavy lifting after laparotomy.`,
        },
        {
          title: 'Why chronic wounds stall',
          content: `A chronic wound is usually locked in a prolonged inflammatory phase. The common features are:

- **Persistent inflammation:** neutrophils and macrophages remain, releasing proteases and reactive oxygen species.
- **Excess matrix metalloproteinases and elastase:** these degrade growth factors, their receptors and newly formed matrix faster than they are produced.
- **Senescent cells:** fibroblasts and keratinocytes in chronic wounds respond poorly to growth factors.
- **Biofilm:** communities of bacteria in a self-produced polymeric matrix, tolerant of antibiotics and host defences, are found in most chronic wounds and perpetuate inflammation.
- **An underlying cause:** ischaemia, venous hypertension, repetitive pressure or shear, neuropathy, oedema, malnutrition, uncontrolled diabetes, immunosuppression, smoking, radiation damage, foreign body or malignancy.

The practical consequence is that the time threshold (4–6 weeks) is a trigger to find the cause, not a diagnosis. Debridement, by removing senescent cells and biofilm, is thought to convert a chronic wound back towards an acute one, which is the biological basis of wound bed preparation.`,
        },
      ],
    },
    {
      title: 'Classification by duration and healing phase',
      content: `The first question about any wound is whether it is acute or chronic, because the approach differs completely. An acute wound is managed by cleaning, debridement and closure; a chronic wound is managed first by diagnosis of the cause.

| Feature | Acute wound | Chronic (hard-to-heal) wound |
|---|---|---|
| Course | Orderly, predictable phases | Stalled, usually in inflammation |
| Cause | External injury or surgery | Underlying disease or persisting insult |
| Exudate | Rich in growth factors, stimulates cell growth | Rich in proteases, inhibits cell growth |
| Bacteria | Planktonic contamination | Biofilm usually present |
| Key action | Clean, debride, close | Diagnose and correct the cause, then prepare the bed |
| Examples | Incision, laceration, fresh burn | Venous, arterial, diabetic, pressure, sickle cell, malignant ulcer |`,
      subsections: [
        {
          title: 'Clinical phases of an ulcer',
          content: `Tropical and classical surgical texts describe the clinical phases of an ulcer, which help decide whether a chronic ulcer is getting better or worse:

- **Spreading (extension) phase:** a floor of slough or necrotic tissue, an inflamed or undermined edge, copious exudate and surrounding cellulitis. Management is control of infection and debridement.
- **Healing (repair) phase:** a red granular floor, scanty serous discharge and a sloping edge with a blue-white rim of advancing epithelium, often with a pink zone of new epithelium. Management is protection, moisture balance and, if large, a skin graft.
- **Callous (indolent) phase:** pale, flat granulations, little discharge and a thickened, fibrotic, raised edge with no advancing epithelium. The base is often fixed. Management is excision of the fibrotic edge and base, correction of the cause and grafting; always consider biopsy to exclude malignancy.

Some writers add a **transition phase** between spreading and healing, in which slough is separating and granulation is appearing.`,
        },
        {
          title: 'Clinico-pathological classification of ulcers',
          content: `Classical surgical teaching, still common in WACS and NPMCN examinations, divides ulcers into three groups by their underlying pathology. The grouping matters because it decides whether the key step is correcting a physiological cause, giving a specific treatment, or obtaining tissue for histology.

| Group | Meaning | Examples | Guiding principle |
|---|---|---|---|
| Non-specific | No single causative organism or pathognomonic histology; caused by a local or systemic disturbance | Traumatic, venous, arterial, neuropathic, pressure, diabetic, sickle cell and other haematological ulcers, tropical ulcer | Identify and correct the underlying cause, prepare the bed, then close |
| Specific | Caused by a particular organism or disease with recognisable features | Tuberculous, syphilitic (gumma), Buruli (Mycobacterium ulcerans), leprosy-related, cutaneous leishmaniasis, actinomycosis | Confirm the diagnosis and give disease-specific treatment, with surgery as an adjunct |
| Malignant (neoplastic) | Ulcerated primary or secondary tumour, or malignant change in a chronic wound | Squamous cell carcinoma, basal cell carcinoma (rodent ulcer), melanoma, Marjolin's ulcer, Kaposi sarcoma | Biopsy before treatment; excision with margins, node assessment and staging |

Classical bedside features point to the group: an undermined edge with a bluish, thin margin suggests tuberculosis or Buruli ulcer; a punched-out edge with a "wash-leather" slough suggests a gumma; a rolled, pearly edge suggests basal cell carcinoma; an everted edge suggests squamous cell carcinoma. **Sickle cell ulcers** sit in the non-specific group: they typically occur around the malleoli in young patients with HbSS, are painful, recur often, and are managed by optimising the haematological disease with a haematologist (transfusion in selected refractory cases), protecting the leg, compression when oedema is present and the ABPI allows, and grafting or flap cover, accepting a high recurrence rate.`,
        },
        {
          title: 'Measuring progress',
          content: `Classification by duration is only meaningful if the wound is measured. Record the greatest length and the greatest width at right angles, the depth with a sterile probe, any undermining or tunnelling by clock face, and the percentage of each tissue type. Tracing on acetate film or a calibrated photograph allows the area to be calculated.

A widely used prognostic rule, from venous and diabetic ulcer studies, is that a wound that has not reduced in area by about 40–50% over the first 4 weeks of good standard care is unlikely to heal within 12 weeks. Such a wound should be reassessed: is the diagnosis right, is the cause corrected, is there infection, ischaemia or malignancy, and is the patient adherent to compression or offloading?`,
        },
      ],
    },
    {
      title: 'Classification by mechanism of injury',
      content: `The mechanism determines the hidden extent of damage, the degree of contamination and the likely injury to deep structures. A small skin wound may conceal extensive deep injury (stab, high-velocity missile, crush), while a large skin wound may have little deep damage (clean incision). The mechanism must therefore be obtained from the history and confirmed by examination and exploration.

| Type | Description | Key management point |
|---|---|---|
| Abrasion | Friction removes epidermis and part of the dermis | Scrub out embedded grit as early as possible, ideally within the first 24 hours, to prevent traumatic tattooing |
| Contusion | Bleeding into tissue without a skin break | Look for haematoma, compartment syndrome and underlying fracture |
| Laceration | Tearing by blunt force; ragged, bruised edges with tissue bridges in the depth | Debride devitalised edges; explore for deep injury |
| Incised wound | Cut by a sharp edge; clean, straight edges, bleeds freely | Primary closure; examine tendons, nerves and vessels |
| Stab or puncture | Depth greater than length | Explore; suspect body cavity or deep structure injury |
| Avulsion or degloving | Skin and fat torn off the deep fascia, or a flap raised by shear | Assess flap viability; non-viable skin may be defatted and replaced as a graft |
| Crush | Compression between two forces | Extensive hidden necrosis; rhabdomyolysis; compartment syndrome |
| Bite | Human or animal teeth | Heavily contaminated; irrigate, debride, usually delay closure (except the face); antibiotics |
| Missile (gunshot) | Low or high energy projectile; blast | Cavitation, contamination; serial debridement; do not close primarily |
| Burn | Thermal, chemical, electrical, radiation, cold | Depth and TBSA guide management |
| Injection and extravasation | Chemical injury from drugs, traditional preparations or high-pressure injection | Early exploration for high-pressure injection; elevation and observation for most extravasations |`,
      subsections: [
        {
          title: 'Tidy and untidy wounds',
          content: `Plastic and hand surgeons classify traumatic wounds as **tidy** or **untidy**, a distinction attributed to Rank and Wakefield. It is one of the most useful bedside decisions in trauma.

| Feature | Tidy wound | Untidy wound |
|---|---|---|
| Mechanism | Sharp (glass, knife, scalpel) | Crush, avulsion, burst, missile, bite |
| Edges | Clean cut | Ragged, contused, devitalised |
| Tissue loss | Usually none | Often present |
| Contamination | Minimal | Often heavy |
| Deep structures | Divided cleanly, suitable for primary repair | Damaged over a length, often needing grafts or delayed reconstruction |
| Management | Primary repair of all structures | Debride, stabilise, delay definitive reconstruction; staged repair |

An untidy wound can be converted into a tidy one by thorough surgical debridement, after which structures may be repaired. Attempting a primary repair of nerves and tendons in an untidy wound that has not been adequately debrided invites infection and failure.`,
        },
        {
          title: 'Bites, missiles and crush injuries',
          content: `- **Human bites:** the "fight bite" over a metacarpophalangeal joint is a penetrating injury of the joint until proven otherwise. Explore in theatre, wash out the joint and leave the skin open. Common organisms include streptococci, Staphylococcus aureus, anaerobes and Eikenella corrodens.
- **Dog and cat bites:** Pasteurella multocida is characteristic; cat bites are deep punctures with a high infection risk. Facial bites are usually closed primarily after thorough irrigation because the blood supply is excellent and the cosmetic stakes are high. Prophylaxis is commonly oral co-amoxiclav (for adults 625 mg 8-hourly for 3–5 days); local guidelines vary. Consider rabies post-exposure prophylaxis for dog and other mammal bites, which is particularly relevant in Nigeria where canine rabies is endemic.
- **Gunshot wounds:** the energy transferred, not the size of the entry wound, determines the damage. High-energy wounds cause temporary cavitation that damages tissue far from the track and sucks in contamination. Such wounds are debrided, left open and re-inspected in 48–72 hours. By contrast, many low-energy handgun wounds confined to soft tissue need only wound toilet, antibiotics and observation rather than formal excision of the track.
- **Crush and degloving injuries:** the skin may look intact while the deep perforators supplying it have been torn. Closed degloving (Morel-Lavallée lesion) presents as a fluctuant collection over the greater trochanter or thigh. Open degloving of the leg after a motorcycle or vehicle wheel injury is a classic plastic surgery emergency: non-viable degloved skin is excised and may be defatted and reapplied as a full-thickness or split graft.`,
        },
        {
          title: 'Tetanus-prone wounds',
          content: `Every traumatic wound must be assessed for tetanus risk, and this is a classification in its own right. A wound is considered **tetanus-prone** if it is a puncture-type or deep wound, contains foreign bodies, has extensive devitalised tissue, is contaminated with soil or manure, is a compound fracture, is a burn requiring surgical intervention that is delayed, or occurs in a patient with systemic sepsis. Wounds needing surgery that is delayed beyond about 6 hours are also included in some schedules.

Management combines thorough debridement (the most important measure), a tetanus toxoid-containing vaccine according to immunisation history, and human tetanus immunoglobulin for tetanus-prone wounds in patients who are not fully immunised or whose status is unknown. The usual intramuscular dose of human tetanus immunoglobulin is 250 IU; the UK schedule recommends 500 IU for heavily contaminated wounds or when more than 24 hours have passed. National schedules differ in detail, so follow the local protocol. In Nigeria, where many adults have uncertain immunisation records, treat the status as unknown unless documented.`,
        },
      ],
    },
    {
      title: 'Contamination: CDC wound classes and SSI',
      content: `The surgical wound classification, introduced by the American National Research Council in the 1960s and incorporated into the CDC guideline for prevention of surgical site infection (Mangram and colleagues, 1999), classifies a wound at the end of the operation according to the degree of microbial contamination. It predicts the risk of SSI and guides prophylaxis and closure.

| Class | Definition | Examples | Traditional SSI risk |
|---|---|---|---|
| I Clean | Uninfected operative wound; no inflammation; respiratory, alimentary, genital and urinary tracts not entered; closed primarily | Inguinal hernia repair, thyroidectomy, breast surgery, elective plastic surgery | Under about 2% |
| II Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, appendicectomy for non-perforated appendicitis, elective colectomy with bowel preparation, caesarean section | About 5–10% |
| III Contaminated | Open, fresh, accidental wounds; major breaks in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Fresh traumatic laceration, enterotomy with spillage, open cardiac massage | About 15–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Drainage of an abscess, faecal peritonitis, perforated appendix with pus, debridement of necrotising infection | About 30–40% |

The SSI percentages are the traditional figures from older series; modern rates are lower because of better prophylaxis, but the gradient between classes persists. The wound class is only one predictor of SSI: the patient's physical status (ASA score) and the duration of surgery also contribute, which is why the US NNIS risk index combined all three.`,
      subsections: [
        {
          title: 'Definitions of surgical site infection',
          content: `The CDC divides SSI by depth, mirroring the anatomical layers:

- **Superficial incisional SSI:** involves only the skin and subcutaneous tissue of the incision, within 30 days. At least one of purulent drainage, organisms isolated from an aseptically obtained culture, the incision being deliberately opened by the surgeon in the presence of pain, swelling, redness or heat, or a diagnosis by the surgeon.
- **Deep incisional SSI:** involves the fascia and muscle layers, within 30 days, or within the longer surveillance window for specified implant operations.
- **Organ or space SSI:** involves any part of the anatomy other than the incision that was opened or manipulated, such as an intra-abdominal abscess or empyema.

A stitch abscess (minimal inflammation confined to the points of suture penetration) is not counted as an SSI.`,
        },
        {
          title: 'Prophylaxis by class',
          content: `- **Class I:** prophylaxis is not routinely needed for clean soft tissue surgery without implants, but is given when an implant or prosthesis is inserted (breast implant, mesh, joint prosthesis) or when infection would be catastrophic.
- **Class II:** prophylaxis is indicated for most operations.
- **Class III:** antibiotics are usually given as a short pre-emptive course (for example for fresh open fractures and bites), not as a single prophylactic dose.
- **Class IV:** the antibiotic is treatment rather than prophylaxis, continued according to the infection found, together with source control.

For most procedures the first-line agent is cefazolin, 2 g intravenously for adults (3 g if the patient weighs 120 kg or more; 30 mg/kg in children), given within 60 minutes before incision and repeated if the operation lasts longer than about 4 hours or blood loss exceeds about 1500 mL. Metronidazole is added when anaerobes are expected (colorectal surgery). Prolonging prophylaxis beyond the operation does not reduce SSI and promotes resistance; WHO (2016) recommends against continuing it after the operation for this purpose. Where cefazolin is unavailable, local protocols substitute other agents such as cefuroxime or ceftriaxone; follow the hospital policy.`,
        },
        {
          title: 'Closure decisions by class',
          content: `- **Class I and II:** primary closure.
- **Class III:** primary closure is acceptable for many fresh traumatic wounds after thorough irrigation and debridement, especially on the face and scalp, where the blood supply is excellent. Wounds with heavy contamination, delayed presentation or devitalised tissue are left open.
- **Class IV:** the skin and subcutaneous tissue are usually left open for delayed primary closure after about 3–5 days, or for healing by secondary intention. Negative pressure wound therapy can bridge the interval.

A traumatic wound that presents late is not automatically dirty, and an early wound is not automatically clean: the decision is based on what is found after debridement, not on the clock alone.`,
        },
      ],
    },
    {
      title: 'Depth, tissue involved and mode of healing',
      content: `Depth determines how a wound will heal and what reconstruction it needs. The key distinction is whether epithelial elements survive in the wound bed.

| Depth | Tissues lost | Healing source | Expected result |
|---|---|---|---|
| Superficial (epidermal) | Epidermis only | Basal layer regeneration | Heals in days without scar |
| Partial thickness, superficial | Epidermis and papillary dermis | Appendages and edges | Heals in about 10–14 days, minimal scar |
| Partial thickness, deep | Epidermis and most of the dermis | Few surviving deep appendages | Slow healing over 3 weeks or more; hypertrophic scarring likely |
| Full thickness | Whole dermis, into fat | Edges only (contraction and epithelialisation) | Small wounds contract; larger ones need a graft or flap |
| Complex (deep) | Fascia, muscle, tendon, bone, joint, viscera | Requires reconstruction | Flap often needed for exposed vital structures |

The surviving appendages explain why a superficial partial-thickness wound heals from many islands at once across the bed and so heals quickly, whereas a full-thickness wound can only heal inwards from its margins. A full-thickness wound more than a few centimetres across will take many weeks to heal by contraction and will leave a contracted scar, which is why these wounds are grafted.`,
      subsections: [
        {
          title: 'Burn depth',
          content: `Burn depth is the clearest clinical application of depth classification.

| Depth (older name) | Appearance | Capillary refill | Sensation | Healing |
|---|---|---|---|---|
| Superficial (epidermal, first degree) | Red, dry, no blisters | Brisk | Painful | About 5–7 days, no scar |
| Superficial partial thickness (superficial second degree) | Pink, moist, blistered | Brisk | Very painful | Within about 2 weeks, minimal scar |
| Deep partial thickness (deep second degree) | Mottled red and white, drier | Sluggish or absent | Reduced | Over 3 weeks; hypertrophic scar; usually excised and grafted |
| Full thickness (third degree) | White, waxy, leathery or charred; thrombosed vessels | Absent | Insensate | Only from edges; excise and graft |
| Fourth degree (some texts) | Involves muscle, tendon or bone | Absent | Insensate | Reconstruction or amputation |

Burns are dynamic: a deep partial-thickness burn may convert to full thickness over 48–72 hours if the zone of stasis is lost to hypovolaemia, infection or oedema. Depth is therefore reassessed at 48–72 hours. A burn that has not healed by about 2–3 weeks is usually excised and grafted, because healing beyond that time carries a high risk of hypertrophic scarring.`,
        },
        {
          title: 'Depth and the reconstructive ladder',
          content: `Depth classification feeds directly into the reconstructive ladder (or elevator):

- Partial-thickness wounds are allowed to heal by secondary intention under a moist dressing.
- Full-thickness wounds with a vascular bed (fat, muscle, paratenon, periosteum, granulation tissue) can be skin grafted.
- Complex wounds with exposed bone without periosteum, tendon without paratenon, cartilage without perichondrium, joints, nerves, vessels or implants need a flap, or occasionally a dermal substitute or negative pressure therapy to build a graftable bed.

In open fractures, a wound that exposes bone after debridement (Gustilo IIIB) is the classic indication for flap cover. Classifying the depth correctly after debridement, not before, is what allows the correct rung to be chosen.`,
        },
        {
          title: 'Classification by mode of healing',
          content: `The mode of healing is a classification of intention: the surgeon decides how the wound will close, based on its contamination, depth, tissue loss and blood supply.

| Mode | Definition | Indications | Characteristics |
|---|---|---|---|
| Primary intention | Edges approximated soon after injury by sutures, staples, tape or glue | Clean or clean-contaminated wounds without tissue loss; most fresh facial wounds | Minimal granulation; fine linear scar; rapid healing |
| Secondary intention | Wound left open to heal by granulation, contraction and epithelialisation | Infected, heavily contaminated or tissue-loss wounds; pressure injuries; some fingertip injuries | Slow; wound contraction by myofibroblasts; wider scar; risk of contracture across joints |
| Tertiary intention (delayed primary closure) | Wound left open for about 3–5 days, then closed if clean | Contaminated and dirty wounds, bites, high-energy missile wounds after debridement | Combines infection control with the cosmetic benefit of closure |
| Closure by graft or flap | Tissue imported to close the defect | Tissue loss too large for direct closure or for acceptable secondary healing | Planned along the reconstructive ladder |

The rationale for waiting 3–5 days before delayed primary closure is that by this time the wound's local defences (neutrophils, macrophages and new capillaries) are well established, and the wound can be inspected to confirm that it is clean before it is closed.

Terminology varies between textbooks. Some use "tertiary intention" and "delayed primary closure" interchangeably, as here; others reserve **delayed primary closure** for closure within the first few days, before granulation tissue forms, and use **secondary closure** for suturing a wound later, after it has granulated, which usually requires excision of the granulation tissue and edges. State the definition you are using in an examination answer.`,
        },
        {
          title: 'Contraction and contracture',
          content: `**Wound contraction** is the active centripetal movement of the wound edges, driven by myofibroblasts, which reduces the size of an open wound. It is beneficial on a loose area such as the back or buttock, where a large wound can shrink dramatically. **Contracture** is the pathological end result when contraction or scar shortening distorts or limits a mobile part, such as a flexion contracture of the elbow, axilla or neck after a burn left to heal by secondary intention.

Contraction is greatest in full-thickness wounds left open, less after split-thickness grafting, and least after full-thickness grafting or flap cover. This is why wounds across flexor surfaces of joints, the face and the hands are grafted or flapped early rather than left to heal by secondary intention.`,
        },
      ],
    },
    {
      title: 'Describing the wound bed',
      content: `The surface of an open wound changes from week to week, and its classification decides today's treatment. Three complementary tools are used: the colour classification, the TIME (and TIMERS) framework, and the wound infection continuum.`,
      subsections: [
        {
          title: 'The colour classification',
          content: `| Colour | Tissue | Meaning | Aim of treatment |
|---|---|---|---|
| Black | Necrosis or dry eschar | Dead tissue | Debride, unless dry and stable on an ischaemic limb awaiting vascular assessment |
| Yellow | Slough: fibrin, dead cells, leucocytes, bacteria | Not ready to heal | Debride; manage exudate |
| Green | Infected tissue, often with pus | Infection; blue-green with a sweet smell suggests Pseudomonas | Treat infection; debride |
| Red | Healthy granulation tissue | Proliferative phase | Protect; keep moist; graft if large |
| Pink | New epithelium | Final stage of healing | Protect; low-adherent dressing |

Record each tissue as a percentage of the wound area, for example 60% red, 30% yellow and 10% black. Most wounds are mixed, and the worst tissue sets the immediate priority. **Hypergranulation** (red tissue raised above the surrounding skin) blocks epithelial migration; it is managed by treating any cause (excess moisture, friction, infection), with foam dressings, topical corticosteroid or silver nitrate cautery. Pale, flat or friable granulation that bleeds easily suggests infection or poor perfusion; heaped or unusual granulation in a long-standing wound must be biopsied to exclude malignancy.`,
        },
        {
          title: 'The TIME and TIMERS framework',
          content: `TIME was introduced as a framework for wound bed preparation (Schultz and colleagues, 2003) and extended to TIMERS by an international consensus (Atkin and colleagues, 2019).

| Letter | Problem | Clinical signs | Action |
|---|---|---|---|
| T Tissue | Non-viable or deficient tissue | Necrosis, slough | Debridement: sharp, surgical, autolytic, enzymatic, mechanical or larval |
| I Infection or inflammation | High bacterial burden, biofilm, inflammation | Pain, odour, friable tissue, delayed healing, cellulitis | Cleansing, debridement, topical antiseptics, systemic antibiotics when spreading |
| M Moisture imbalance | Too wet or too dry | Maceration or desiccation | Absorbent dressings, compression, or hydrating dressings |
| E Edge | Non-advancing or undermined edge | Rolled, callused or undermined edge | Debride edge, correct cause, consider advanced therapies, biopsy |
| R Regeneration or repair | Failure of tissue to regenerate | Static wound despite above | Grafts, flaps, negative pressure, biological therapies |
| S Social and patient factors | Factors outside the wound | Nutrition, adherence, finance, pain, psychological state | Holistic assessment and support |

TIME is not a classification of severity; it is a checklist that ensures every barrier to healing is addressed.`,
        },
        {
          title: 'The wound infection continuum',
          content: `The International Wound Infection Institute describes a continuum of increasing bacterial burden:

- **Contamination:** organisms are present but not multiplying. All open wounds are contaminated.
- **Colonisation:** organisms are multiplying without a host reaction or delay in healing.
- **Local infection:** organisms invade the tissue and cause a host response. Covert (subtle) signs include delayed healing, hypergranulation, friable granulation, pocketing, new pain and increasing malodour. Overt signs are the classic redness, warmth, swelling, purulent discharge and wound breakdown.
- **Spreading infection:** extending induration or erythema, lymphangitis, crepitus, and spread into deeper tissues.
- **Systemic infection:** fever, sepsis, septic shock and organ dysfunction.

Biofilm can exist at any point on the continuum. Swab results must be interpreted against this clinical picture: a positive swab from a clean, granulating wound shows colonisation and does not need systemic antibiotics. If cultures are needed, the Levine technique (rotating a swab over 1 cm² of cleansed viable tissue with enough pressure to express fluid) or a tissue biopsy after debridement is more reliable than a swab of surface pus or slough.`,
        },
        {
          title: 'Exudate, edge and surrounding skin',
          content: `- **Exudate:** record the amount (none, scant, moderate, heavy) and type: serous (clear, straw coloured), serosanguineous, sanguineous, purulent, or haemopurulent. A sudden increase, a change to purulent, or a foul odour suggests infection. Heavy exudate in a leg ulcer suggests oedema and points to compression.
- **Edge:** sloping (healing), punched-out (arterial, syphilitic, neuropathic), undermined (tuberculous, Buruli, pressure), rolled or pearly (basal cell carcinoma), everted (squamous cell carcinoma, Marjolin's ulcer). A callused edge is typical of neuropathic plantar ulcers.
- **Surrounding skin:** maceration, eczema, cellulitis, lipodermatosclerosis, haemosiderin pigmentation, atrophie blanche, satellite lesions or tracks.`,
        },
      ],
    },
    {
      title: 'Pressure injury staging (NPIAP 2016)',
      content: `A pressure injury is localised damage to the skin and underlying soft tissue, usually over a bony prominence or related to a medical device, resulting from intense or prolonged pressure, or pressure combined with shear. The term "pressure injury" replaced "pressure ulcer" in the 2016 revision of the National Pressure Ulcer Advisory Panel (now NPIAP) system (Edsberg and colleagues, 2016), because stage 1 and deep tissue injuries have intact skin. Arabic numerals replaced Roman numerals.

| Stage | Description |
|---|---|
| Stage 1 | Intact skin with a localised area of non-blanchable erythema; changes in sensation, temperature or firmness may precede visible change |
| Stage 2 | Partial-thickness skin loss with exposed dermis; the bed is viable, pink or red and moist; may present as an intact or ruptured serum-filled blister; fat and deeper tissues are not visible; no granulation, slough or eschar |
| Stage 3 | Full-thickness skin loss; fat is visible; granulation tissue and rolled edges (epibole) often present; slough or eschar may be visible; undermining and tunnelling may occur; fascia, muscle, tendon, ligament, cartilage and bone are not exposed |
| Stage 4 | Full-thickness skin and tissue loss with exposed or directly palpable fascia, muscle, tendon, ligament, cartilage or bone; slough, eschar, epibole, undermining and tunnelling are common |
| Unstageable | Full-thickness skin and tissue loss in which the extent of damage cannot be confirmed because it is obscured by slough or eschar; once removed, a stage 3 or 4 injury will be revealed |
| Deep tissue pressure injury | Intact or non-intact skin with persistent non-blanchable deep red, maroon or purple discolouration, or epidermal separation revealing a dark wound bed or blood-filled blister |

Two additional definitions are recognised: **medical device related pressure injury** (staged using the same system, conforming to the shape of the device) and **mucosal membrane pressure injury** (on mucosa from a device such as an endotracheal or nasogastric tube; not staged because the tissue anatomy differs).`,
      subsections: [
        {
          title: 'Pathophysiology and risk assessment',
          content: `Pressure exceeding capillary perfusion pressure for long enough causes ischaemia, and deformation of cells causes direct injury. Muscle is more sensitive to pressure than skin, so damage often starts deep, at the bone–muscle interface, and the visible skin lesion is the tip of a cone of necrosis (the "iceberg" effect). Shear, friction, moisture (incontinence, sweat), immobility, sensory loss, poor nutrition, anaemia and hypotension all increase risk.

Risk assessment tools structure judgement. The **Braden scale** scores six subscales (sensory perception, moisture, activity, mobility, nutrition, and friction and shear), giving a total of 6–23; a lower score means higher risk, and a score of 18 or less is commonly used to identify patients at risk. The Waterlow and Norton scores are alternatives. No tool replaces a skin inspection at admission and at least daily thereafter in at-risk patients.`,
        },
        {
          title: 'Staging rules and pigmented skin',
          content: `- **Never reverse stage.** A stage 4 injury that is healing is described as a healing stage 4, not as a stage 3 or stage 2, because the lost muscle and fat are replaced by scar, not by the original tissue.
- **Unstageable is not a severity grade;** it means the floor cannot yet be seen. Stable, dry, adherent eschar on the heel of an ischaemic limb should not be removed, because it acts as a natural cover.
- **Stage only pressure injuries.** Moisture-associated skin damage (incontinence dermatitis), skin tears, burns and venous ulcers are not staged with this system.
- **Darkly pigmented skin:** non-blanchable erythema may be invisible. Look for localised warmth or coolness, oedema, induration or bogginess, pain, and a change in colour to a darker, purplish or bluish hue compared with surrounding skin. Good natural light and palpation are essential. This is a frequent cause of missed stage 1 injury in Nigerian and other African patients.`,
        },
        {
          title: 'Management by stage',
          content: `- **All stages:** redistribute pressure (repositioning schedule, support surfaces, heel offloading), manage moisture and incontinence, optimise nutrition (energy, protein, micronutrients), treat anaemia and control pain.
- **Stage 1 and deep tissue injury:** remove pressure completely from the area and monitor; deep tissue injury may evolve rapidly into a stage 3 or 4 wound or resolve.
- **Stage 2:** moist wound healing with hydrocolloid, film or foam dressings.
- **Stage 3 and 4:** debridement of necrotic tissue, treatment of infection, management of exudate, and negative pressure wound therapy in selected cases. Investigate for osteomyelitis when bone is exposed or palpable.
- **Surgical reconstruction:** for stage 3 and 4 injuries that fail to heal, particularly in spinal cord injury. The principles are excision of the ulcer, bursa, scar and heterotopic calcification, ostectomy of the underlying bony prominence, obliteration of dead space, and cover with a large, well-vascularised flap (for example gluteal rotation or advancement flaps for sacral injuries, tensor fasciae latae for trochanteric, gluteal or posterior thigh flaps for ischial), with the suture line away from the pressure point. Recurrence is common unless the causes (spasticity, nutrition, seating, social support) are corrected.`,
        },
      ],
    },
    {
      title: 'Diabetic foot ulcer classifications',
      content: `A diabetic foot ulcer is classified by its depth, the presence and severity of infection, and the presence and severity of ischaemia, with neuropathy, site and area adding prognostic information. These are the factors that predict healing and amputation. Classification must be done after the ulcer has been cleaned, debrided and probed, because callus and slough conceal the true depth. The probe-to-bone test, in which a sterile blunt metal probe touches hard gritty bone, makes osteomyelitis likely in a high-risk population; a negative test makes it less likely in a low-risk population.`,
      subsections: [
        {
          title: 'Wagner (Meggitt–Wagner) grades',
          content: `| Grade | Description |
|---|---|
| 0 | Intact skin; a high-risk foot (deformity, callus, previous ulcer) |
| 1 | Superficial ulcer of skin or subcutaneous tissue |
| 2 | Deep ulcer to tendon, capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or septic arthritis |
| 4 | Localised gangrene of the toes or forefoot |
| 5 | Gangrene of the whole foot |

Wagner is simple and universally known, and examiners still expect it. Its weakness is that it mixes depth (grades 1–3), infection (grade 3) and ischaemia (grades 4–5) in one linear scale, so it cannot record a superficial ulcer that is ischaemic or infected, and it does not distinguish gangrene due to infection from gangrene due to ischaemia.`,
        },
        {
          title: 'University of Texas classification',
          content: `The University of Texas system (Armstrong, Lavery and Harkless, 1998) separates depth (grade) from infection and ischaemia (stage) in a matrix of 16 cells.

| Stage | Grade 0: pre- or post-ulcerative, epithelialised | Grade 1: superficial, not to tendon, capsule or bone | Grade 2: penetrates to tendon or capsule | Grade 3: penetrates to bone or joint |
|---|---|---|---|---|
| A Clean | 0A | 1A | 2A | 3A |
| B Infected | 0B | 1B | 2B | 3B |
| C Ischaemic | 0C | 1C | 2C | 3C |
| D Infected and ischaemic | 0D | 1D | 2D | 3D |

The risk of amputation rises with both grade and stage, and the validation study showed that stage (the presence of infection and ischaemia) predicted amputation more strongly than grade. A stage D ulcer of any grade carries the highest risk.`,
        },
        {
          title: 'SINBAD and IWGDF/IDSA infection grades',
          content: `**SINBAD** scores six items, each 0 or 1: Site (forefoot 0; midfoot or hindfoot 1), Ischaemia (pedal blood flow intact 0; clinical evidence of reduced flow 1), Neuropathy (protective sensation intact 0; lost 1), Bacterial infection (none 0; present 1), Area (under 1 cm² 0; 1 cm² or more 1) and Depth (confined to skin and subcutaneous tissue 0; reaching muscle, tendon or deeper 1). The total ranges from 0 to 6; a score of 3 or more is associated with poorer healing. The IWGDF 2023 guidance recommends SINBAD for communication between health professionals and for audit, because it needs no special equipment.

The **IWGDF/IDSA infection classification** grades severity, which guides antibiotic choice and the need for admission:

| Grade | Clinical description |
|---|---|
| 1 Uninfected | No local or systemic signs of infection |
| 2 Mild | At least two of: local swelling or induration, erythema 0.5–2 cm around the wound, local tenderness or pain, local warmth, purulent discharge; skin and subcutaneous tissue only; no systemic signs |
| 3 Moderate | Erythema extending more than 2 cm, or involvement of deeper structures (abscess, osteomyelitis, septic arthritis, fasciitis); no systemic signs |
| 4 Severe | Any foot infection with two or more features of the systemic inflammatory response (temperature over 38 °C or under 36 °C, heart rate over 90, respiratory rate over 20 or PaCO2 under 4.3 kPa, white cell count over 12 or under 4 x 10^9/L or over 10% immature forms) |

The 2019 IWGDF/IDSA update added "(O)" to denote osteomyelitis. Because bone is a deep structure, osteomyelitis is always at least moderate: it is recorded as grade 3(O), or grade 4(O) if two or more systemic inflammatory features are present, even when the soft tissue signs are slight. Mild infection can be treated with oral antibiotics covering Gram-positive cocci; moderate infection with deep involvement and all severe infections need admission, urgent surgical assessment and, for severe infection, intravenous broad-spectrum antibiotics.`,
        },
        {
          title: 'WIfI: the threatened limb',
          content: `The Society for Vascular Surgery WIfI system (Mills and colleagues, 2014) grades three components from 0 to 3, because a threatened limb is defined by all three.

| Grade | Wound | Ischaemia (ABI; ankle systolic; toe pressure or TcPO2) | Foot infection |
|---|---|---|---|
| 0 | No ulcer, no gangrene; ischaemic rest pain only | ABI 0.80 or more; ankle over 100 mmHg; toe pressure 60 mmHg or more | Uninfected |
| 1 | Small shallow ulcer on the distal leg or foot; no exposed bone unless limited to the distal phalanx | ABI 0.60–0.79; ankle 70–100 mmHg; toe pressure 40–59 mmHg | Mild |
| 2 | Deeper ulcer with exposed bone, joint or tendon; or gangrene limited to the digits | ABI 0.40–0.59; ankle 50–70 mmHg; toe pressure 30–39 mmHg | Moderate |
| 3 | Extensive deep ulcer involving the forefoot or midfoot or full-thickness heel; or extensive gangrene | ABI under 0.40; ankle under 50 mmHg; toe pressure under 30 mmHg | Severe (systemic signs) |

The combined score is mapped to clinical stages 1–5 that estimate the one-year risk of major amputation and the likely benefit of revascularisation. Because ankle pressures are often falsely high in diabetes (medial arterial calcification), toe pressures or transcutaneous oxygen are preferred when available. WIfI is recommended in vascular surgery guidelines for patients with peripheral artery disease and a foot ulcer.`,
        },
      ],
    },
    {
      title: 'Leg ulcers: venous and arterial systems',
      content: `Most chronic leg ulcers are venous, arterial, mixed or neuropathic, and the critical decision is whether the arterial supply is adequate for compression. Two systems classify the underlying disease (CEAP for veins; Fontaine and Rutherford for arteries), and the ankle–brachial pressure index links them.`,
      subsections: [
        {
          title: 'CEAP for chronic venous disease',
          content: `CEAP stands for Clinical class, Etiology, Anatomy and Pathophysiology, and was updated in 2020 (Lurie and colleagues).

| Class | Clinical sign |
|---|---|
| C0 | No visible or palpable signs of venous disease |
| C1 | Telangiectasia or reticular veins |
| C2 | Varicose veins (C2r recurrent) |
| C3 | Oedema |
| C4a | Pigmentation or eczema |
| C4b | Lipodermatosclerosis or atrophie blanche |
| C4c | Corona phlebectatica |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer (C6r recurrent) |

The E (primary, secondary, congenital), A (superficial, deep, perforator) and P (reflux, obstruction) components are added after duplex scanning. The clinical class is used at the bedside; the full classification is used for research and planning intervention.`,
        },
        {
          title: 'ABPI: measurement and interpretation',
          content: `The ankle–brachial pressure index is the highest ankle systolic pressure (dorsalis pedis or posterior tibial) divided by the highest brachial systolic pressure, measured with a handheld Doppler with the patient supine.

| ABPI | Interpretation | Compression |
|---|---|---|
| Over 1.3 | Incompressible, calcified arteries (diabetes, renal failure, elderly) | Unreliable; measure toe pressure or use duplex |
| 0.9–1.3 | Normal | Full compression safe |
| 0.8–0.9 | Mild arterial disease | Full compression usually safe |
| 0.5–0.8 | Moderate arterial disease (mixed ulcer) | Reduced compression under specialist supervision; vascular referral |
| Under 0.5 | Severe arterial disease | Compression contraindicated; urgent vascular referral |

Thresholds differ slightly between guidelines (some use 0.8 and others 0.9 as the lower limit for full compression), so follow the local protocol. ABPI must be measured before compression is applied to any leg ulcer, and repeated periodically.`,
        },
        {
          title: 'Fontaine and Rutherford',
          content: `| Fontaine stage | Description | Rutherford category | Description |
|---|---|---|---|
| I | Asymptomatic | 0 | Asymptomatic |
| IIa | Claudication at a distance over 200 m | 1 | Mild claudication |
| IIb | Claudication at a distance under 200 m | 2 | Moderate claudication |
| IIb | (as above) | 3 | Severe claudication |
| III | Ischaemic rest pain | 4 | Ischaemic rest pain |
| IV | Ulceration or gangrene | 5 | Minor tissue loss |
| IV | (as above) | 6 | Major tissue loss above the transmetatarsal level |

Fontaine stages III and IV and Rutherford categories 4–6 constitute **chronic limb-threatening ischaemia**, which demands vascular imaging and consideration of revascularisation before any operation on the wound itself. Debriding or grafting an ischaemic wound without improving inflow usually enlarges it.`,
        },
        {
          title: 'Distinguishing the common leg ulcers',
          content: `| Feature | Venous | Arterial | Neuropathic |
|---|---|---|---|
| Site | Gaiter area, especially above the medial malleolus | Toes, heel, shin, pressure points, lateral malleolus | Plantar metatarsal heads, heel, under callus |
| Edge | Sloping, irregular | Punched out | Punched out with surrounding callus |
| Floor | Granulation or slough, shallow | Pale, necrotic, may expose tendon | Healthy granulation if not ischaemic |
| Pain | Mild, eased by elevation | Severe, worse on elevation and at night | Painless |
| Surrounding skin | Oedema, pigmentation, eczema, lipodermatosclerosis | Pale, shiny, hairless, cool | Dry, cracked; deformity; warm if Charcot |
| Pulses | Present (may be hard to feel through oedema) | Absent or weak | Usually present unless neuro-ischaemic |
| Key test | Duplex for reflux | ABPI, toe pressure, duplex or angiography | Monofilament, vibration sense |
| Core treatment | Compression, then treat superficial reflux | Revascularisation | Offloading |`,
        },
      ],
    },
    {
      title: 'Trauma systems: fractures and skin tears',
      content: `In the injured limb the soft tissue wound is often more important for outcome than the fracture. Two systems are standard: Gustilo–Anderson for open fractures and Tscherne for the soft tissue injury accompanying closed fractures. The ISTAP classification describes the skin tears common in fragile skin.`,
      subsections: [
        {
          title: 'Gustilo–Anderson open fractures',
          content: `The original classification (Gustilo and Anderson, 1976) was subdivided for type III by Gustilo, Mendoza and Williams in 1984.

| Type | Description |
|---|---|
| I | Wound under 1 cm; clean; minimal soft tissue damage; simple fracture pattern |
| II | Wound 1–10 cm; moderate soft tissue damage without extensive flaps or avulsion |
| IIIA | High-energy injury or extensive soft tissue damage, but adequate soft tissue cover of bone after debridement; includes segmental and comminuted fractures regardless of wound size, farmyard injuries and gunshot wounds |
| IIIB | Extensive soft tissue loss with periosteal stripping and bone exposure; requires local or free flap cover; usually massive contamination |
| IIIC | Open fracture with an arterial injury requiring repair, regardless of soft tissue injury |

Important rules: the **final type is assigned in theatre after debridement**, not in the emergency department, because the true extent of damage is not known until then. Infection and amputation rates rise steeply from type I to type IIIC. Interobserver agreement is only moderate, which is a recognised weakness.

The British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons standard (BOAST, updated 2017) and the NICE trauma guidance recommend: intravenous antibiotics as soon as possible, ideally within 1 hour of injury; photographing the wound and covering it with a saline-soaked dressing; splintage; debridement by senior orthopaedic and plastic surgeons together, immediately for gross contamination or vascular compromise, within 12 hours for high-energy injuries, and within 24 hours for other open fractures; and definitive soft tissue cover within 72 hours of injury where it cannot be achieved at the first operation. Type IIIB is the plastic surgeon's fracture.`,
        },
        {
          title: 'Tscherne closed soft tissue injury',
          content: `Oestern and Tscherne graded the soft tissue injury of closed fractures, because a severely crushed closed fracture can behave worse than a simple open one.

| Grade | Description |
|---|---|
| C0 | Little or no soft tissue injury; indirect, simple fracture |
| C1 | Superficial abrasion or contusion from pressure of a fragment from within |
| C2 | Deep contaminated abrasion with localised skin or muscle contusion; impending compartment syndrome |
| C3 | Extensive skin contusion or crush, subcutaneous degloving, severe muscle damage, decompensated compartment syndrome or major vascular injury |

A grade C2 or C3 injury delays definitive internal fixation until the soft tissue settles (the "wrinkle sign"), often with temporary external fixation.`,
        },
        {
          title: 'Skin tears (ISTAP)',
          content: `A skin tear is a traumatic wound caused by shear, friction or blunt force that separates the skin layers. The International Skin Tear Advisory Panel classifies them into three types:

- **Type 1, no skin loss:** a linear or flap tear that can be repositioned to cover the wound bed.
- **Type 2, partial flap loss:** the flap cannot be repositioned to cover the whole bed.
- **Type 3, total flap loss:** the entire wound bed is exposed.

Skin tears are common in the elderly, neonates and patients on long-term corticosteroids. Management is to control bleeding, clean, gently realign the flap (a moistened cotton bud helps) and apply a non-adherent silicone dressing, marking an arrow to show the direction of removal so that the flap is not lifted. Avoid sutures in thin skin; use adhesive strips sparingly or not at all, and never use adhesive tape on fragile skin.`,
        },
      ],
    },
    {
      title: 'Investigations and management algorithms',
      content: `Most wounds are classified at the bedside, but investigations confirm depth, define the cause and detect complications. Each test should answer a question that changes management.

| Investigation | Question answered | Interpretation pearls |
|---|---|---|
| Full blood count | Anaemia, infection | Anaemia impairs healing; leucocytosis supports infection but may be absent in diabetes |
| Blood glucose and HbA1c | Undiagnosed or poorly controlled diabetes | Screen every chronic wound; hyperglycaemia impairs neutrophil function |
| Serum albumin and nutritional screen | Malnutrition | Albumin is an inflammation marker as much as a nutritional one; use a nutrition screening tool |
| Renal function and electrolytes | Renal disease; drug dosing; crush injury | Creatine kinase and urine myoglobin in crush injury |
| Haemoglobin electrophoresis | Sickle cell disease in a young African patient with a malleolar ulcer | HbSS most often; ulcers recur |
| ESR and CRP | Osteomyelitis; monitoring treatment | A raised ESR (often quoted over 70 mm/h) supports osteomyelitis under a diabetic foot ulcer |
| Wound swab (Levine) or tissue culture | Organism in clinically infected wounds | Culture only clinically infected wounds; deep tissue or bone is better than a surface swab |
| Plain X-ray | Foreign body, gas, fracture, osteomyelitis, Charcot changes | Bony changes of osteomyelitis lag by about 2 weeks |
| ABPI, toe pressure, TcPO2 | Arterial supply; compression safety | ABPI over 1.3 is unreliable; TcPO2 under about 30 mmHg predicts poor healing |
| Duplex ultrasound | Venous reflux; arterial stenosis; collections | Defines CEAP E, A and P |
| CT or MR angiography; digital subtraction angiography | Revascularisation planning | DSA allows treatment at the same sitting |
| MRI | Osteomyelitis, abscess, extent of necrotising infection | Most sensitive imaging for osteomyelitis |
| Biopsy (edge and base) | Malignancy, specific infection, vasculitis | Biopsy any ulcer that is atypical or not healing after about 12 weeks of correct care |
| HIV and syphilis serology; specific tests | Immunosuppression; specific ulcers | IS2404 PCR for Buruli ulcer; GeneXpert or histology for tuberculosis |`,
      subsections: [
        {
          title: 'When a classification is wrong',
          content: `Investigations most often change the classification in four situations:

- **The ischaemic "venous" ulcer:** a gaiter ulcer with oedema is assumed to be venous, but the ABPI is 0.5, so it is a mixed ulcer and full compression would be dangerous.
- **The deep "superficial" ulcer:** a small plantar ulcer under callus probes to bone after debridement. It is University of Texas grade 3 with probable osteomyelitis, not grade 1.
- **The malignant "chronic" ulcer:** an ulcer in a burn scar that has been dressed for years develops an everted edge; biopsy shows squamous cell carcinoma (Marjolin's ulcer).
- **The hidden necrotising infection:** a small wound with pain out of proportion, tense oedema, bullae, crepitus or systemic toxicity is necrotising soft tissue infection until proved otherwise. Laboratory scores such as LRINEC have poor sensitivity and must not delay surgical exploration, the only reliable diagnostic test.`,
        },
        {
          title: 'The acute traumatic wound',
          content: `1. Resuscitate according to ATLS principles; control haemorrhage with direct pressure; do not clamp blindly.
2. Take a history of mechanism, time, contamination, tetanus status and comorbidity; examine distal circulation, sensation and movement before anaesthesia.
3. Classify: mechanism (tidy or untidy), contamination class, depth, tissue loss and deep structure injury; photograph the wound.
4. Give tetanus prophylaxis and, for contaminated, bite and open fracture wounds, antibiotics.
5. Under adequate anaesthesia, irrigate with copious saline or clean drinking-quality water and debride all devitalised tissue and foreign material.
6. Reclassify after debridement and choose the mode of closure: primary for clean and most facial wounds, delayed primary for contaminated or dirty wounds, graft or flap for tissue loss.
7. Repair deep structures in tidy wounds; in untidy wounds stabilise, debride and stage reconstruction.
8. Plan dressings, elevation, splintage, review in 48 hours and suture removal.`,
        },
        {
          title: 'The chronic wound',
          content: `1. Confirm chronicity and take a full history: duration, previous treatment, pain, diabetes, smoking, sickle cell disease, trauma, traditional treatments and medications such as corticosteroids.
2. Examine the wound systematically (site, size, shape, edge, floor, base, discharge, surrounding skin, regional nodes) and the whole limb and patient.
3. Assign the aetiology: venous, arterial, mixed, neuropathic, pressure, haematological, infective (specific), inflammatory, malignant or other.
4. Measure the ABPI before any compression and test sensation with a 10 g monofilament.
5. Grade with the aetiology-specific system: CEAP, WIfI, University of Texas or SINBAD, NPIAP stage.
6. Correct the cause: compression for venous ulcers, revascularisation for ischaemia, offloading for neuropathic and pressure ulcers, disease-specific treatment for sickle cell, Buruli and tuberculous ulcers, excision for malignancy.
7. Prepare the wound bed using TIME: debride, treat infection, balance moisture, manage the edge.
8. Address systemic and social factors: glycaemic control, nutrition, anaemia, smoking, adherence and cost.
9. Close when ready: graft, flap or continued secondary healing.
10. Measure regularly; if the area has not reduced by about 40–50% at 4 weeks, reassess and consider biopsy.`,
        },
        {
          title: 'Choosing a dressing by wound class',
          content: `| Wound bed | Exudate | Aim | Suitable dressings |
|---|---|---|---|
| Black, dry necrosis (perfused limb) | Low | Rehydrate and debride | Sharp debridement; hydrogel under a film |
| Black, dry necrosis (ischaemic limb) | Low | Keep dry pending revascularisation | Dry dressing, povidone-iodine painting |
| Yellow slough | Moderate to heavy | Debride and absorb | Alginate, hydrofibre, honey, sharp debridement |
| Green, infected | Heavy | Reduce bacterial burden | Antimicrobial dressing (silver, iodine, honey) plus systemic antibiotics if spreading |
| Red granulation | Moderate | Protect and absorb | Foam, low-adherent dressing; skin graft if large |
| Pink epithelium | Low | Protect | Low-adherent silicone dressing, film |
| Cavity | Variable | Fill dead space | Alginate or hydrofibre rope; negative pressure therapy |

In a resource-limited setting, honey, saline gauze changed often enough to stay moist, and povidone-iodine are inexpensive and effective; the principle (match the dressing to the wound class) matters more than the brand.`,
        },
        {
          title: 'Operative principles',
          content: `- **Debridement:** excise to bleeding, viable tissue. Muscle viability is judged by the four Cs (colour, consistency, contractility and capacity to bleed). Bone fragments without soft tissue attachment are removed in open fractures. Take tissue for culture after initial debridement.
- **Serial debridement:** high-energy, necrotising, missile and heavily contaminated wounds are re-inspected every 24–72 hours until clean.
- **Dead space:** obliterate it with tissue (muscle flaps), drains or negative pressure, because haematoma and seroma become infected.
- **Closure without tension:** tension causes ischaemia of the wound edges, dehiscence and wide scars.
- **Skin grafting:** requires a vascular bed free of slough and with a low bacterial load. Streptococcus pyogenes (beta-haemolytic streptococcus) in the wound is a recognised contraindication because its enzymes cause graft loss.
- **Flap cover:** for exposed bone, tendon, joints, implants, vessels and nerves, and for pressure injuries over bony prominences.`,
        },
      ],
    },
    {
      title: 'Complications, prognosis and special groups',
      content: `The complications of wounds follow from their classification: dirty and untidy wounds become infected, full-thickness wounds contract, chronic wounds recur, and long-standing ulcers and scars may become malignant.

| Complication | Most likely in | Prevention and management |
|---|---|---|
| Wound infection and SSI | Class III and IV wounds; diabetes; malnutrition | Debridement, prophylaxis, delayed closure; drain pus, culture, targeted antibiotics |
| Necrotising soft tissue infection | Diabetes, immunosuppression, contaminated trauma, injections | Early radical debridement, broad-spectrum antibiotics, resuscitation, critical care |
| Dehiscence | Infection, tension, malnutrition, steroids, raised abdominal pressure | Correct cause; resuture or heal by secondary intention |
| Hypertrophic scar and keloid | Deep partial-thickness burns, wounds healing over 3 weeks, dark skin (keloid) | Early grafting of slow-healing burns; pressure garments, silicone, intralesional steroid |
| Contracture | Full-thickness wounds across joints healed by secondary intention | Early grafting; splintage; release and grafting or flaps |
| Osteomyelitis | Stage 4 pressure injuries, diabetic foot grade 3, open fractures | Debridement of bone, prolonged antibiotics guided by bone culture |
| Marjolin's ulcer | Chronic burn scars, chronic osteomyelitis sinuses, chronic ulcers | Biopsy non-healing or changing ulcers; wide excision with margins and node assessment |
| Tetanus | Tetanus-prone wounds in non-immune patients | Debridement, immunisation and immunoglobulin |
| Amputation | Diabetic foot with infection and ischaemia; Gustilo IIIC | Early classification, revascularisation, multidisciplinary foot care |`,
      subsections: [
        {
          title: 'Prognosis',
          content: `Prognosis is built into the better classifications. In the University of Texas system, amputation risk rises with both grade and stage, and stage D ulcers do worst. WIfI clinical stage predicts the one-year risk of major amputation and the benefit of revascularisation. Gustilo type predicts infection, non-union and amputation, with IIIC injuries having the poorest outcomes. Pressure injuries of stage 3 and 4 in spinal cord injury frequently recur after flap reconstruction unless seating, spasticity, nutrition and social support are addressed. For venous ulcers, recurrence is common after healing and is reduced by continued compression and by correction of superficial venous reflux, as shown in the ESCHAR and EVRA trials. For diabetic foot ulcers, about 40% recur within one year of healing, so "remission" rather than "cure" is the appropriate language.`,
        },
        {
          title: 'Children',
          content: `- The commonest wounds are lacerations, scalds and flame burns, bites, and degloving and crush injuries of the limbs.
- Children's skin is thinner, so a burn of the same temperature and duration is deeper; body surface area estimation uses the Lund and Browder chart because the head is proportionally larger and the legs smaller.
- Pressure injuries occur in neonates and critically ill children, often device related (oximeter probes, masks, tubes, casts). Paediatric risk tools such as the Braden Q scale exist.
- Consider non-accidental injury when the mechanism does not fit the wound: immersion scalds with clear tide-lines, cigarette burns, patterned bruises or bites, and delayed presentation.
- Wounds heal faster in children, but hypertrophic scarring and contractures that tether growth are common, and many children need repeated release operations as they grow.
- Antibiotic and immunoglobulin doses are weight-based; check the paediatric formulary.`,
        },
        {
          title: 'The elderly',
          content: `- Thin, fragile skin with a flattened dermo-epidermal junction is prone to skin tears (ISTAP) and pressure injuries.
- Healing is slower, inflammation is blunted, and signs of infection may be subtle; delirium or reduced mobility may be the only signs.
- Comorbidity (diabetes, peripheral arterial disease, heart failure, renal disease, malnutrition, dementia) frequently converts acute wounds into chronic ones.
- Calcified arteries make ABPI unreliable; toe pressures are preferred.
- Polypharmacy matters: corticosteroids, anticoagulants, and cytotoxic drugs impair healing or increase bleeding.`,
        },
        {
          title: 'Pregnancy',
          content: `- The caesarean section wound is classified as clean-contaminated (class II) because the genital tract is entered. Prophylactic antibiotics (for example cefazolin) are given before skin incision rather than after cord clamping, as recommended by WHO and NICE, because this reduces maternal infection without harming the baby.
- Obesity, diabetes (including gestational diabetes), prolonged labour, ruptured membranes, chorioamnionitis and emergency surgery increase SSI risk.
- Tetanus toxoid is safe and recommended in pregnancy; maternal and neonatal tetanus remain important in Nigeria.
- Avoid drugs unsafe in pregnancy (for example tetracyclines and fluoroquinolones in most circumstances) when treating wound infections, and take care with imaging that uses ionising radiation.
- Perineal tears are classified separately (first to fourth degree, with subdivisions of third-degree tears), using the same principle of grading by the tissues involved.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `Classification is cheap; it needs a trained eye, a ruler, a sterile probe and a pen. Many of the most useful decisions require no technology:

- **Bedside tests replace machines:** palpate pulses and assess capillary refill and skin temperature when Doppler is unavailable, but recognise that palpable pulses do not exclude significant disease in diabetes. A handheld Doppler and a sphygmomanometer allow ABPI and are inexpensive investments for any wound clinic.
- **Probe-to-bone and plain radiography** detect most osteomyelitis where MRI is not accessible.
- **Clinical infection grading (IWGDF/IDSA)** guides antibiotic use even when cultures cannot be obtained, and helps prevent antibiotics being given for colonised wounds.
- **Wound measurement and photography** with a mobile phone (with consent) document progress and allow remote review by a consultant.
- **Low-cost wound care:** honey, sugar dressings, saline-moistened gauze, povidone-iodine, locally improvised negative pressure systems and split-thickness skin grafting under local or regional anaesthesia are all used successfully in African practice.
- **Late presentation after traditional treatment** is common; classification must be repeated after debridement, because traditional applications can mask necrosis and deepen burns.
- **Cost and adherence** are part of TIMERS: a compression bandage the patient cannot afford to replace, or offloading footwear that cannot be worn on a farm, will fail. Discuss realistic options and involve the family.
- **Biopsy** of the chronic ulcer must never be omitted merely because histology is slow or costly; a missed Marjolin's ulcer is far more expensive.`,
        },
        {
          title: 'Putting it together: the complete description',
          content: `A complete wound description combines duration, aetiology, site, size, depth, bed, exudate, edge, surrounding skin, infection grade, vascular status and the disease-specific grade. For example:

"A 10-week chronic neuropathic ulcer over the plantar aspect of the right first metatarsal head in a 58-year-old man with type 2 diabetes, 2.5 by 2 cm, probing to bone after debridement of surrounding callus, 70% red and 30% yellow, moderate seropurulent exudate, punched-out callused edge, erythema 1 cm around the wound with local warmth, no systemic signs; dorsalis pedis and posterior tibial pulses present; ABPI 1.4 (incompressible), toe pressure 65 mmHg; monofilament sensation absent. University of Texas 3B; IWGDF/IDSA grade 3 (moderate, because infection reaches bone), recorded as 3(O) once osteomyelitis is confirmed; SINBAD 4; WIfI wound 2, ischaemia 0, foot infection 2."

Note how the systems interlock: the small rim of erythema alone would suggest mild infection, but once the probe reaches bone the infection involves a deep structure, which by definition makes it at least moderate.

That sentence tells the next doctor that the ulcer needs offloading, investigation and treatment of osteomyelitis, culture-guided antibiotics and debridement, but not revascularisation, and it allows the team to audit outcome against established systems.`,
        },
      ],
    },
  ],
  keyPoints: [
    'No single classification is complete: duration, mechanism, contamination, depth, mode of healing, bed and aetiology-specific grade each answer a different question',
    'A chronic (hard-to-heal) wound fails to progress through orderly repair; the 4–6 week threshold is a trigger to find the cause, not a diagnosis',
    'Tidy wounds are repaired primarily; untidy wounds are debrided, converted to tidy wounds and reconstructed in stages',
    'CDC wound classes are clean, clean-contaminated, contaminated and dirty-infected; classes III and IV are usually left open or closed by delayed primary closure',
    'Partial-thickness wounds heal from surviving appendages; full-thickness wounds heal only from the edges and usually need grafting if large',
    'Exposed bone without periosteum, tendon without paratenon and cartilage without perichondrium need a flap rather than a graft',
    'The colour classification and TIME/TIMERS framework guide debridement and dressing choice; swab only clinically infected wounds',
    'NPIAP 2016 stages pressure injuries 1–4, unstageable and deep tissue pressure injury; never reverse stage, and look for warmth, induration and darker hue in pigmented skin',
    'University of Texas separates depth (grades 0–3) from infection and ischaemia (stages A–D); stage predicts amputation more strongly than grade',
    'WIfI grades wound, ischaemia and foot infection 0–3; ABPI over 1.3 is unreliable and toe pressures are preferred in diabetes',
    'Measure the ABPI before compressing any leg ulcer; under 0.5 is a contraindication to compression and requires urgent vascular referral',
    'The Gustilo–Anderson type is assigned after debridement; IIIB needs flap cover, ideally within 72 hours of injury, and IIIC has an arterial injury requiring repair',
  ],
  examTips: [
    'Be able to draw the University of Texas 4 x 4 matrix from memory and explain why it is better than Wagner',
    'Give the four CDC wound classes with a definition, an example and the closure decision for each; caesarean section and elective cholecystectomy are class II',
    'When asked to classify wounds, structure the answer by the question each system answers (duration, mechanism, contamination, depth, healing, bed, aetiology) rather than reciting lists',
    'Explain the biology: why partial-thickness wounds heal faster, why chronic wounds stall (proteases, senescent cells, biofilm), and why delayed primary closure waits 3–5 days',
    'For pressure injuries, know the definitions of unstageable and deep tissue pressure injury, and state the rule against reverse staging',
    'In an open fracture question, always say that the Gustilo type is finalised after debridement and mention joint orthoplastic management and the BOAST timelines',
    'Quote the ABPI bands and their implications for compression, and know that calcified vessels give falsely high values',
  ],
  clinicalPearls: [
    'Classify a diabetic foot ulcer only after debriding the callus and probing; the ulcer under callus is usually deeper than it looks',
    'In dark skin, stage 1 pressure injury and early cellulitis are felt (warmth, induration, tenderness) more than seen; examine in daylight and compare with the other side',
    'A wound that has not shrunk by about 40–50% in 4 weeks of good care will probably not heal in 12 weeks: reassess the diagnosis rather than change the dressing',
    'Stable, dry eschar on an ischaemic heel is a biological dressing; leave it until the circulation has been assessed',
    'Pain out of proportion to a small wound, with tense oedema or bullae, is necrotising infection until surgical exploration proves otherwise',
    'A positive swab from a clean granulating wound means colonisation, not infection; treat the patient, not the culture report',
    'Every chronic ulcer with an everted or rolled edge, exuberant granulation or change in behaviour, especially in an old burn scar, gets a biopsy of the edge',
    'A fight bite over a knuckle is an open joint injury until explored in theatre',
  ],
  commonMistakes: [
    'Writing "chronic ulcer, dressed" without the cause, size, depth, bed description or vascular status',
    'Applying compression to a leg ulcer without first measuring the ABPI, or trusting an ABPI over 1.3 in a diabetic patient',
    'Assigning the Gustilo–Anderson type in the emergency department before debridement',
    'Using the Wagner grade alone and so failing to record ischaemia in a superficial ulcer',
    'Reverse staging a healing pressure injury (calling a healing stage 4 a stage 2)',
    'Closing contaminated or dirty traumatic wounds primarily, especially bites and high-energy missile wounds of the limbs',
    'Prescribing systemic antibiotics on the basis of a surface swab from a colonised, non-infected wound',
    'Grafting onto exposed bone without periosteum or tendon without paratenon, or onto a wound containing beta-haemolytic streptococci',
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    'Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.',
    'World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. Geneva: WHO; 2016 (2nd ed. 2018).',
    'Edsberg LE, Black JM, Goldberg M, McNichol L, Moore L, Sieggreen M. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs. 2016;43(6):585–597.',
    'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd ed. 2019.',
    'Wagner FW Jr. The dysvascular foot: a system for diagnosis and treatment. Foot Ankle. 1981;2(2):64–122.',
    'Armstrong DG, Lavery LA, Harkless LB. Validation of a diabetic wound classification system: the contribution of depth, infection, and ischemia to risk of amputation. Diabetes Care. 1998;21(5):855–859.',
    'Ince P, Abbas ZG, Lutale JK, et al. Use of the SINBAD classification system and score in comparing outcome of foot ulcer management on three continents. Diabetes Care. 2008;31(5):964–967.',
    'Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220–234.',
    'International Working Group on the Diabetic Foot. IWGDF Guidelines on the prevention and management of diabetes-related foot disease. 2023 update. Available at iwgdfguidelines.org.',
    'Armstrong DG, Boulton AJM, Bus SA. Diabetic foot ulcers and their recurrence. N Engl J Med. 2017;376(24):2367–2375.',
    'Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.',
    'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.',
    'Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.',
    'British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. 2017.',
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11(Suppl 1):S1–S28.',
    'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.',
    'LeBlanc K, Baranoski S, et al. International Skin Tear Advisory Panel: a tool kit to aid in the prevention, assessment, and treatment of skin tears using a simplified classification system. Adv Skin Wound Care. 2013;26(10):459–476.',
    'International Wound Infection Institute. Wound Infection in Clinical Practice: Principles of Best Practice. London: Wounds International; 2022.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 34-year-old woman undergoes an elective open cholecystectomy for symptomatic gallstones. The cystic duct is divided and ligated without bile spillage, and there is no acute inflammation. At the end of the operation, how should the wound be classified and closed?',
      options: [
        'Class I clean; primary closure without prophylaxis',
        'Class II clean-contaminated; primary closure',
        'Class III contaminated; delayed primary closure',
        'Class III contaminated; primary closure over a drain',
        'Class IV dirty-infected; leave open for secondary healing',
      ],
      correctAnswer: 1,
      explanation: 'The biliary tract (part of the alimentary tract) has been entered under controlled conditions without unusual contamination, which defines CDC class II, clean-contaminated. Such wounds are closed primarily and prophylaxis is appropriate. Class I requires that no tract be entered. Class III requires gross spillage, a major break in asepsis, acute non-purulent inflammation or a fresh traumatic wound. Class IV implies established infection or a perforated viscus, and only then is the skin left open.',
    },
    {
      id: 'q2',
      question: 'A 70-year-old man, bedbound after a stroke, has a sacral wound. There is full-thickness skin loss and the entire base is covered by adherent yellow-brown slough, so the floor cannot be seen. Fat is visible at one edge. How should this injury be staged under the NPIAP 2016 system?',
      options: [
        'Stage 2 pressure injury',
        'Stage 3 pressure injury',
        'Stage 4 pressure injury',
        'Unstageable pressure injury',
        'Deep tissue pressure injury',
      ],
      correctAnswer: 3,
      explanation: 'When full-thickness loss is present but the base is obscured by slough or eschar, the depth cannot be confirmed and the injury is unstageable until debridement reveals it; it will prove to be a stage 3 or 4 injury. Visible fat alone does not allow stage 3 to be assigned when the floor is hidden, because bone or muscle could lie beneath. Stage 2 has no slough. Deep tissue injury describes persistent maroon or purple discolouration or a blood blister, not a sloughy open wound.',
    },
    {
      id: 'q3',
      question: 'A 55-year-old diabetic farmer has a plantar ulcer under the first metatarsal head. After debridement of callus, a sterile probe reaches the joint capsule but not bone. There is purulent discharge with 1 cm of surrounding erythema and no systemic signs. Both foot pulses are easily palpable and toe pressure is 70 mmHg. What is the University of Texas classification?',
      options: [
        'Grade 2, stage B',
        'Grade 1, stage B',
        'Grade 3, stage B',
        'Grade 2, stage D',
        'Grade 2, stage A',
      ],
      correctAnswer: 0,
      explanation: 'A wound penetrating to tendon or capsule, but not bone or joint, is grade 2; purulence with erythema indicates infection, while normal pulses with a toe pressure of 70 mmHg exclude significant ischaemia, giving stage B. Grade 3 would require penetration to bone or into the joint. Stage D needs both infection and ischaemia, and stage A means clean. Grade 1 is superficial and does not reach the capsule, which is why classification is done only after debridement and probing.',
    },
    {
      id: 'q4',
      question: 'A 28-year-old motorcyclist has an open tibial fracture with a 6 cm wound. In theatre, after debridement of devitalised muscle and contaminated tissue, the tibia is widely exposed with stripped periosteum and cannot be covered by local tissue. Distal pulses are normal. What is the Gustilo–Anderson type, and what is the principal soft tissue requirement?',
      options: [
        'Type II; delayed primary closure',
        'Type IIIA; split-thickness skin graft',
        'Type IIIC; arterial repair before cover',
        'Type IIIA; primary closure',
        'Type IIIB; flap cover, ideally within 72 hours',
      ],
      correctAnswer: 4,
      explanation: 'Extensive soft tissue loss with periosteal stripping and exposed bone needing flap cover defines Gustilo IIIB, regardless of the initial wound length; the type is assigned after debridement. BOAST recommends definitive cover within 72 hours of injury. Type II and IIIA have adequate soft tissue cover of bone, so neither fits. IIIC requires an arterial injury needing repair, but pulses are normal. A skin graft will not take on bone stripped of periosteum, so a flap is required.',
    },
    {
      id: 'q5',
      question: 'Two patients each have a 4 x 4 cm scald on the forearm. In patient X the burn is pink, moist, blistered and very painful with brisk capillary refill; in patient Y it is white, leathery and insensate. Which statement best explains why patient X will heal far faster?',
      options: [
        'Patient X has a lower bacterial load in the wound',
        'Wound contraction is greater in partial-thickness burns',
        'Epithelium regenerates from surviving hair follicles and sweat glands across the bed',
        'Partial-thickness burns produce less exudate',
        'Myofibroblasts appear earlier in superficial wounds',
      ],
      correctAnswer: 2,
      explanation: 'Patient X has a superficial partial-thickness burn: the skin appendages, lined by epithelium, survive in the deeper dermis and resurface the wound from many islands at once, so it heals within about two weeks. Patient Y has a full-thickness burn with no appendages left and can heal only from the edges, so it needs excision and grafting. Contraction is actually greater in full-thickness wounds. Bacterial load, exudate and myofibroblast timing do not explain the difference.',
    },
    {
      id: 'q6',
      question: 'A 62-year-old woman has a 3-month-old ulcer above the medial malleolus with surrounding pigmentation, oedema and lipodermatosclerosis. Foot pulses are difficult to feel because of oedema. The nurse plans four-layer compression. What must be done first?',
      options: [
        'Measure the ankle–brachial pressure index with a handheld Doppler',
        'Send a wound swab for culture and sensitivity',
        'Request duplex ultrasound to map venous reflux',
        'Biopsy the ulcer edge to exclude malignancy',
        'Start oral pentoxifylline to improve healing',
      ],
      correctAnswer: 0,
      explanation: 'Before compression is applied to any leg ulcer, arterial disease must be excluded by measuring the ABPI, because compressing an ischaemic limb can cause necrosis. Impalpable pulses make this essential. Duplex is useful later to plan treatment of superficial reflux but does not determine compression safety at the bedside. A swab is not needed without clinical infection. Biopsy is reserved for atypical or non-healing ulcers. Pentoxifylline is an adjunct, not a prerequisite.',
    },
    {
      id: 'q7',
      question: 'A 66-year-old man with long-standing type 2 diabetes and chronic kidney disease has a shallow ulcer on the dorsum of the foot. Pedal pulses are not palpable, but his ABPI measures 1.5 on both sides. Which is the most appropriate next step to assess the arterial supply?',
      options: [
        'Accept the ABPI as normal and begin compression',
        'Repeat the ABPI with the patient sitting',
        'Measure toe pressures or transcutaneous oxygen',
        'Assess capillary refill time in the toes',
        'Proceed to an exercise treadmill test',
      ],
      correctAnswer: 2,
      explanation: 'An ABPI over 1.3 indicates incompressible, calcified tibial arteries, common in diabetes and renal failure, and is unreliable; it may conceal severe ischaemia. Digital arteries are usually spared, so toe pressures or TcPO2 give a truer picture, and WIfI uses them for this reason. Starting compression on a falsely reassuring ABPI is dangerous. Sitting raises the ankle pressure further. Capillary refill is imprecise, and treadmill testing assesses claudication rather than tissue perfusion for wound healing.',
    },
    {
      id: 'q8',
      question: 'A 25-year-old man is brought in 8 hours after a dog bit his forearm, leaving several deep, ragged lacerations contaminated with soil. He cannot recall any tetanus vaccination, and rabies post-exposure prophylaxis is being arranged separately. After irrigation and debridement, which wound plan is most appropriate?',
      options: [
        'Primary closure, co-amoxiclav and tetanus toxoid alone',
        'Primary closure, no antibiotic, toxoid plus immunoglobulin',
        'Delayed closure, no antibiotic, tetanus toxoid alone',
        'Delayed closure, co-amoxiclav and tetanus toxoid alone',
        'Delayed closure, co-amoxiclav, toxoid plus immunoglobulin',
      ],
      correctAnswer: 4,
      explanation: 'This is a contaminated (class III), untidy, tetanus-prone wound in a patient of unknown immune status. Limb bites are usually left open or closed after a delay, with co-amoxiclav to cover Pasteurella, streptococci, staphylococci and anaerobes. Tetanus-prone wounds in patients not known to be fully immunised need both a toxoid-containing vaccine and human tetanus immunoglobulin, so toxoid alone (the strongest distractor) is inadequate. Primary closure of a contaminated limb bite and withholding antibiotics both increase the risk of infection.',
    },
    {
      id: 'q9',
      question: 'A 9-month-old sacral wound in a paraplegic man has a red granular base with no slough, after earlier debridement exposed the sacrum. It has now filled with granulation tissue and is much shallower. How should the injury be documented?',
      options: [
        'Stage 2 pressure injury, healing',
        'Healing stage 4 pressure injury',
        'Stage 3 pressure injury, healing',
        'Unstageable pressure injury',
        'Resolved deep tissue pressure injury',
      ],
      correctAnswer: 1,
      explanation: 'Pressure injuries are never reverse staged. The wound once exposed bone, so it is a stage 4 injury; as it heals it is documented as a healing stage 4, because the lost muscle and fat are replaced by scar tissue, not by the original layers, and the healed tissue remains vulnerable. Calling it stage 3 or stage 2 misrepresents both its history and its risk. Unstageable applies only when slough or eschar hides the base, and deep tissue injury describes intact discoloured skin.',
    },
    {
      id: 'q10',
      question: 'A 48-year-old man has a laceration of the volar wrist from a broken glass bottle 3 hours ago. The edges are clean, there is no tissue loss and minimal contamination. Examination shows division of flexor carpi radialis and loss of sensation in the median nerve distribution. How should the wound be classified and managed?',
      options: [
        'Untidy wound; debride, dress and repair structures at 3 weeks',
        'Untidy wound; skin closure now, structures repaired electively later',
        'Contaminated wound; leave open for delayed primary closure',
        'Tidy wound; primary repair of tendon and nerve in theatre',
        'Tidy wound; skin closure in the emergency department and outpatient review',
      ],
      correctAnswer: 3,
      explanation: 'A clean cut from glass with no tissue loss and minimal contamination is a tidy wound, and all divided structures should be repaired primarily, with nerve repair under magnification in theatre. Untidy wounds result from crush, avulsion or bites and need debridement and often staged repair. Leaving this wound open would sacrifice the advantage of a clean, early wound. Simply closing the skin in the emergency department ignores the nerve and tendon injury and leads to a much worse result after delayed repair.',
    },
    {
      id: 'q11',
      question: 'A 45-year-old diabetic woman has a forefoot ulcer with cellulitis spreading 4 cm from its edge but no deep abscess. Her temperature is 38.6 °C, pulse 112 per minute, respiratory rate 24 per minute and white cell count 16 x 10^9/L. What is the IWGDF/IDSA infection grade?',
      options: [
        'Grade 1, uninfected',
        'Grade 2, mild',
        'Grade 4, severe',
        'Grade 3, moderate',
        'Grade 3(O), moderate with osteomyelitis',
      ],
      correctAnswer: 2,
      explanation: 'Any diabetic foot infection accompanied by two or more systemic inflammatory response features (here temperature, heart rate, respiratory rate and white cell count) is grade 4, severe, needing admission, intravenous broad-spectrum antibiotics and urgent surgical assessment. Erythema over 2 cm would make the infection moderate if there were no systemic signs, which is why grade 3 is a strong distractor. Mild infection is limited to 0.5–2 cm of erythema. Nothing here suggests osteomyelitis.',
    },
    {
      id: 'q12',
      question: 'A wound on the shin of a 40-year-old man is 4 weeks old. The bed is covered with 80% yellow slough and 20% pale granulation, with moderate exudate and no signs of spreading infection. Pulses and ABPI are normal. Using wound bed principles, what is the immediate priority?',
      options: [
        'Debride the slough and use an absorbent dressing',
        'Apply a split-thickness skin graft',
        'Start systemic antibiotics for six weeks',
        'Apply a hydrocolloid and leave for 7 days',
        'Begin topical corticosteroid to reduce granulation',
      ],
      correctAnswer: 0,
      explanation: 'Yellow slough is non-viable tissue that delays healing and harbours bacteria; the T of TIME (tissue) is addressed first by debridement, and the moderate exudate needs an absorbent dressing such as an alginate. A graft will not take on slough. Systemic antibiotics are not indicated without spreading or systemic infection. An occlusive hydrocolloid suits low-exudate wounds and could cause maceration here. Topical steroid is used for hypergranulation, not for slough.',
    },
    {
      id: 'q13',
      question: 'An 82-year-old woman on long-term prednisolone bumps her shin on a bed rail, raising a flap of skin that covers about half of the wound bed; the rest of the flap has been lost. How is this classified and managed?',
      options: [
        'ISTAP type 1; suture the flap back',
        'Partial-thickness abrasion; leave exposed to dry',
        'ISTAP type 3; split-thickness skin graft',
        'Stage 2 pressure injury; hydrocolloid',
        'ISTAP type 2; realign the flap and apply a silicone dressing',
      ],
      correctAnswer: 4,
      explanation: 'A skin tear with partial flap loss is ISTAP type 2, and management is to clean, gently realign the remaining flap over the bed and apply a non-adherent silicone dressing, marked with an arrow showing the direction of removal. Type 1 has no skin loss and type 3 total flap loss. Sutures tear fragile steroid-thinned skin. This is a traumatic skin tear, not a pressure injury, and exposure to dry air delays healing.',
    },
    {
      id: 'q14',
      question: 'A 30-year-old man had a laparotomy for a perforated appendix with generalised purulent peritonitis. After peritoneal lavage and closure of the fascia, how should the skin and subcutaneous tissue be managed?',
      options: [
        'Primary closure with subcuticular sutures',
        'Primary closure with interrupted sutures and a subcutaneous drain',
        'Skin graft to the subcutaneous fat at the first operation',
        'Leave open for delayed primary closure after about 3–5 days',
        'Primary closure and extend antibiotic prophylaxis to 2 weeks',
      ],
      correctAnswer: 3,
      explanation: 'A perforated viscus with pus is a CDC class IV, dirty-infected wound with a high SSI risk. The skin and fat are usually left open and closed by delayed primary closure after 3–5 days, once local defences are established and the wound is seen to be clean, or allowed to heal by secondary intention. Primary closure, with or without a drain, invites wound abscess. Prolonged antibiotics do not replace sound wound management. Grafting onto contaminated fat is inappropriate.',
    },
    {
      id: 'q15',
      question: 'A diabetic foot ulcer is being graded for an audit comparing outcomes across three hospitals. The ulcer is on the forefoot, measures 2 cm², reaches tendon, is infected, and the patient has lost protective sensation; foot pulses are normal. What is the SINBAD score?',
      options: [
        'Two',
        'Four',
        'Three',
        'Five',
        'Six',
      ],
      correctAnswer: 1,
      explanation: 'SINBAD scores each item 0 or 1: forefoot site scores 0, normal pulses (ischaemia) score 0, lost sensation (neuropathy) scores 1, bacterial infection scores 1, an area of 1 cm² or more scores 1, and depth reaching tendon scores 1, giving a total of four. A score of 3 or more predicts poorer healing. Common errors are scoring the forefoot as 1 (only midfoot and hindfoot score) or forgetting that area and depth score separately, which produces totals of 5 or 3.',
    },
    {
      id: 'q16',
      question: 'A 19-year-old man with homozygous sickle cell disease (HbSS) has a recurrent ulcer above the lateral malleolus. He asks why his ulcer keeps coming back. In the classical clinico-pathological classification, which group does this ulcer belong to, and what is the guiding management principle?',
      options: [
        'Specific ulcer; treat the causative organism',
        'Neoplastic ulcer; wide excision',
        'Specific ulcer; anti-tuberculous therapy',
        'Neoplastic ulcer; biopsy and radiotherapy',
        'Non-specific ulcer; treat the underlying disease and close the wound',
      ],
      correctAnswer: 4,
      explanation: 'Sickle cell leg ulcers have no single causative organism or pathognomonic histology, so they are non-specific ulcers of haematological origin. Management combines optimising the disease with a haematologist (transfusion in selected refractory cases), protection from trauma, compression where oedema exists and the ABPI allows, and grafting or flaps, with a high recurrence rate. Specific ulcers, such as tuberculous or Buruli ulcers, have a defined cause. A neoplastic label is applied only if biopsy shows malignancy.',
    },
    {
      id: 'q17',
      question: 'A 58-year-old man with diabetes has a heel ulcer with exposed calcaneus and extensive surrounding necrosis, cellulitis extending 4 cm from the edge without systemic signs, and a toe pressure of 25 mmHg. Using WIfI, which component most urgently determines the next step?',
      options: [
        'Ischaemia grade 3; urgent vascular imaging and consideration of revascularisation',
        'Wound grade 3; immediate below-knee amputation',
        'Foot infection grade 1; oral antibiotics and review',
        'Wound grade 1; dressings and offloading only',
        'Ischaemia grade 0; proceed to flap reconstruction',
      ],
      correctAnswer: 0,
      explanation: 'A toe pressure under 30 mmHg is WIfI ischaemia grade 3, and combined with a grade 3 wound (full-thickness heel ulcer with exposed bone) and moderate infection, this is a high-stage limb in which revascularisation is likely to benefit, so urgent vascular imaging is needed alongside drainage and antibiotics. Amputation is not automatic before vascular assessment. Erythema over 2 cm without systemic signs is moderate (grade 2) infection, and the wound is not grade 1 either; reconstruction without improved inflow would fail.',
    },
    {
      id: 'q18',
      question: 'A 64-year-old man has had an ulcer in an old flame-burn scar on the posterior knee for 15 years. Recently it has enlarged, developed a raised, everted edge and begun to bleed on contact. What is the most appropriate next step?',
      options: [
        'Change to a silver dressing for 4 weeks',
        'Excise and split-skin graft without histology',
        'Incisional biopsy from the edge and base of the ulcer',
        'Wound swab and a course of oral antibiotics',
        'Negative pressure wound therapy to stimulate healing',
      ],
      correctAnswer: 2,
      explanation: 'A long-standing ulcer in a burn scar that changes behaviour, with an everted edge and contact bleeding, suggests Marjolin\'s ulcer, usually squamous cell carcinoma. Multiple biopsies of the edge and base establish the diagnosis before definitive treatment, which is wide excision with margins and assessment of regional nodes. Excision without histology risks inadequate margins and loses staging information. Antimicrobial dressings, antibiotics or negative pressure therapy only delay diagnosis and may promote tumour growth.',
    },
    {
      id: 'q19',
      question: 'A 40-year-old woman is having an elective abdominoplasty with no implant. At what time should a single dose of intravenous cefazolin be given, if prophylaxis is used?',
      options: [
        'At the end of the operation, after skin closure',
        'Within 60 minutes before skin incision',
        'On the evening before surgery',
        'Twice daily for 5 days after surgery',
        'Only if the wound becomes red on the first day',
      ],
      correctAnswer: 1,
      explanation: 'Prophylactic antibiotics work by achieving adequate tissue concentrations at the moment of contamination, so they are given within 60 minutes before incision and repeated if the operation is prolonged or blood loss is heavy. A dose after closure is too late. A dose the evening before gives inadequate levels during surgery. Continuing for days after surgery does not reduce SSI and promotes resistance, as stated in WHO guidance. Treating redness on the first day is treatment, not prophylaxis.',
    },
    {
      id: 'q20',
      question: 'A 23-year-old man has a closed tibial plateau fracture after a crush injury. The skin over the proximal tibia shows extensive contusion and blistering, the muscle compartments are tense and there are areas of subcutaneous degloving. What is the Tscherne grade, and what does it imply for fixation?',
      options: [
        'C0; immediate internal fixation',
        'C1; early internal fixation',
        'C2; internal fixation within 24 hours',
        'C3; temporary spanning external fixation and delayed definitive fixation',
        'Gustilo IIIA; debridement and primary closure',
      ],
      correctAnswer: 3,
      explanation: 'Extensive skin contusion or crush, subcutaneous degloving and compartment syndrome define Tscherne grade C3, the most severe closed soft tissue injury. Fasciotomy is needed for compartment syndrome, and definitive internal fixation is delayed until the soft tissues recover, typically using temporary spanning external fixation. C1 and C2 describe lesser abrasion and contusion. Gustilo applies only to open fractures, and this fracture is closed. Early plating through damaged skin risks necrosis and deep infection.',
    },
    {
      id: 'q21',
      question: 'A wound clinic nurse sends a swab from a clean, granulating, shrinking leg ulcer. It grows Staphylococcus aureus and Pseudomonas aeruginosa. There is no pain, odour, erythema or change in exudate. What does this result represent, and what is the correct action?',
      options: [
        'Local infection; start oral ciprofloxacin',
        'Spreading infection; admit for intravenous antibiotics',
        'Biofilm infection; surgical debridement to bleeding tissue',
        'Colonisation; continue current management without antibiotics',
        'Systemic infection; take blood cultures',
      ],
      correctAnswer: 3,
      explanation: 'All open wounds carry organisms. A wound that is granulating and shrinking with no local or systemic signs is colonised, not infected, and antibiotics are not indicated; prescribing them selects resistance and causes side effects. Local infection would show covert or overt signs such as new pain, odour, friable granulation or delayed healing. Spreading and systemic infection need cellulitis or systemic features. Surgical debridement is not required for a healthy, healing bed.',
    },
    {
      id: 'q22',
      question: 'A 35-year-old Nigerian woman with dark skin has been bedbound in the intensive care unit for 4 days. Over her sacrum the skin is intact, but the area is warmer, firmer and more painful than the surrounding skin, with a slightly darker purplish hue. Redness is not visible. What is the most likely classification?',
      options: [
        'Moisture-associated skin damage',
        'Stage 1 pressure injury or evolving deep tissue injury',
        'Stage 2 pressure injury',
        'Normal skin; no injury',
        'Unstageable pressure injury',
      ],
      correctAnswer: 1,
      explanation: 'In darkly pigmented skin, non-blanchable erythema is often invisible. Localised warmth, induration, pain and a darker or purplish hue over a bony prominence indicate a stage 1 pressure injury, or, if the discolouration is deep maroon or purple, an evolving deep tissue injury. Stage 2 requires loss of epidermis. Unstageable implies an open wound covered by slough or eschar. Moisture-associated damage is superficial, diffuse and related to incontinence. Dismissing the findings as normal is the classic error.',
    },
    {
      id: 'q23',
      question: 'A 52-year-old woman has a leg ulcer with an ABPI of 0.45, rest pain at night relieved by hanging the leg over the bed, and a pale, punched-out ulcer on the shin. Which Fontaine stage applies, and what is the priority?',
      options: [
        'Stage IIa; supervised exercise therapy',
        'Stage IIb; four-layer compression',
        'Stage I; risk factor modification only',
        'Stage III; sharp debridement and skin graft',
        'Stage IV; urgent vascular assessment before wound surgery',
      ],
      correctAnswer: 4,
      explanation: 'Tissue loss (ulceration or gangrene) defines Fontaine stage IV, and an ABPI under 0.5 confirms severe ischaemia: this is chronic limb-threatening ischaemia. Compression is contraindicated, and debridement or grafting before inflow is improved usually enlarges the wound. Urgent vascular imaging and revascularisation come first. Stage III is rest pain without tissue loss. Stages I and II describe asymptomatic disease and claudication and are managed with exercise and risk factor control.',
    },
    {
      id: 'q24',
      question: 'A surgeon plans to close a 10 x 8 cm defect on the dorsum of the hand after debridement of a degloving injury. Extensor tendons are exposed and their paratenon has been stripped. Which reconstructive choice is most appropriate?',
      options: [
        'Split-thickness skin graft directly onto the tendons',
        'Healing by secondary intention under moist dressings',
        'Flap cover, for example a groin or reverse radial forearm flap',
        'Primary closure under tension',
        'Full-thickness skin graft from the groin',
      ],
      correctAnswer: 2,
      explanation: 'Tendon without paratenon, like bone without periosteum, is avascular and will not support a skin graft of any thickness, so a flap is required: a pedicled groin flap, reverse radial forearm flap or free flap. Secondary intention would leave the tendons exposed to desiccation and infection, and the resulting contraction would stiffen the hand. Primary closure under tension is impossible for a defect of this size and would cause edge necrosis.',
    },
    {
      id: 'q25',
      question: 'A 60-year-old man with diabetes has a neuropathic plantar ulcer that has been treated with weekly dressings for 6 weeks. Its area has not changed. Offloading has been advised, but he continues to walk barefoot on his farm. Pulses are normal. What is the best interpretation and action?',
      options: [
        'The cause is uncorrected; offload and exclude osteomyelitis',
        'The dressing is wrong; switch to a silver dressing',
        'The ulcer is now chronic; refer for amputation',
        'The ulcer is infected; give two weeks of oral antibiotics',
        'The ulcer needs a split-thickness skin graft',
      ],
      correctAnswer: 0,
      explanation: 'A wound that has not shrunk by about 40–50% after 4 weeks of standard care is unlikely to heal, and the commonest reason in a neuropathic ulcer is continued pressure. The cause must be corrected with realistic offloading (a total contact cast or removable walker, or affordable alternatives), and failure to heal should prompt a search for osteomyelitis. Changing the dressing does not address pressure. Antibiotics need clinical infection, amputation is not indicated, and a graft on a weight-bearing ulcer that is not offloaded will fail.',
    },
  ],
};

export default article;
