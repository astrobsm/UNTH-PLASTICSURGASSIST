import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Time Concepts in Wound Healing: The Clock Behind Every Decision',
  overview: `Almost every decision in wound care has a clock attached to it. How long can a contaminated laceration wait before it is closed? When should facial sutures come out, and why must palm sutures stay twice as long? On which day is a skin graft first inspected, and why does a haematoma found on that day matter so much? When does a burn that has not healed stop being a dressing problem and become an operation? At what point is a leg ulcer called chronic, at what point must its management change, and at what point must it be biopsied? When is a scar mature enough to judge, and when is it too early to revise it? The answers to all of these questions come from the same source: the biological timetable of tissue repair.

This lecture is about those timelines. It starts with the definitions that put wounds on a time axis (acute and chronic, primary, delayed primary and secondary closure), then follows the normal healing sequence hour by hour and week by week, with the cells, mediators and structural changes that dominate each period. It then translates that biology into the practical time rules that a surgical trainee uses every day: the gain in tensile strength, the golden period and its modern reinterpretation, the timing of closure of traumatic and open-fracture wounds, suture removal by site, skin graft take and donor site healing, the critical periods of flaps, the burn three-week rule and the timing of excision, the chronic wound thresholds that predict healing, and scar maturation with the timing of every scar intervention. It ends with the factors that slow or speed the clock, the special clocks of children, the elderly and pregnancy, and the realities of time in Nigerian practice, where late presentation and prior traditional treatment are common and the time rules must be applied with judgement.

The TIME acronym (Tissue, Infection or inflammation, Moisture, Edge), which organises wound bed preparation, is a different concept despite the similar name and is covered in its own article (wc-6). Here "time" means the clock: when things happen, how long they take, and when the surgeon must act. Examiners at the WACS and NPMCN Part I examinations test these figures constantly, but they reward candidates who can explain the biology behind each number rather than recite it. The aim of this lecture is that you know not only what to do but when, and why.`,
  learningObjectives: [
    'Define acute and chronic wounds and the time-based types of wound closure (primary, delayed primary, secondary and tertiary intention)',
    'Describe the timing of each phase of normal healing, the dominant cell at each stage and the key mediators and structural events',
    'State the gain in wound tensile strength over time, explain the collagen kinetics behind it and apply it to suture choice and return to activity',
    'Apply the golden period and its modern reinterpretation to the timing of closure of traumatic wounds, bites and open fractures',
    'State the usual times for suture removal by body site and the factors that should prolong them',
    'Describe the timeline of skin graft take, graft inspection, donor site healing and the critical periods of flap monitoring and pedicle division',
    'Apply the burn three-week rule, the evolution of burn depth and the timing of excision and grafting',
    'Use time thresholds to define chronicity, predict healing at four weeks, choose when to biopsy and recognise late malignant change',
    'Describe the timeline of scar maturation and the correct timing of silicone, pressure therapy, steroid injection, radiotherapy and scar revision',
    'Adjust these time rules for children, the elderly, pregnancy, systemic disease and the late presentations common in Nigerian practice',
  ],
  sections: [
    {
      title: 'Why time matters: definitions and the time axis',
      content: `A wound is a disruption of the normal anatomical structure and function of a tissue. Repair is the process that restores continuity; in adult human skin it is almost always repair by scar rather than true regeneration. The process follows a predictable sequence that can be placed on a time axis, and most of the classifications used in wound care are, at heart, statements about time.

The first and most important time-based distinction is between acute and chronic wounds. An **acute wound** progresses through the normal phases of healing in an orderly and timely way and reaches a durable result within the expected period for its size and site. A **chronic wound** (the preferred modern term is hard-to-heal wound) fails to progress through that orderly sequence and has not healed in the expected time. There is no single universal cut-off, but the definitions in common use are summarised below.

| Definition | Time threshold | Where used |
|---|---|---|
| Hard-to-heal (clinical) | Not healed after 4–6 weeks of appropriate care | Most clinical guidance and wound care services |
| Chronic wound (research) | Present for more than 3 months | Many trials and epidemiological studies |
| Venous leg ulcer | Open skin lesion of the leg not healed within 2 weeks (some definitions) | Venous ulcer guidance (definitions differ) |
| Non-healing on 4-week test | Less than 40–50% area reduction at 4 weeks | Prognostic rule for venous and diabetic ulcers |

The point to grasp is that chronicity is defined by failure against an expected timeline, not by the cause of the wound. A pressure injury can be acute in its first days, and a surgical wound can become chronic if it dehisces and stalls.`,
      subsections: [
        {
          title: 'Closure by intention: a time-based classification',
          content: `| Type | Timing | Typical use |
|---|---|---|
| Primary intention | Closed at the time of presentation or operation | Clean incisions and clean, fresh lacerations |
| Delayed primary closure | Left open, closed at about 3–5 days before granulation is established | Contaminated or heavily soiled wounds, many bites, war wounds |
| Secondary intention | Left open to heal by granulation, contraction and epithelialisation | Infected wounds, abscess cavities, some pressure injuries and small concave defects |
| Tertiary intention (secondary suture) | Closed after granulation has formed, usually after more than about 7–10 days | Dehisced or infected wounds that have been cleaned up |

The reason delayed primary closure is done at about the third to fifth day is biological. By then the inflammatory phase has cleared bacteria and debris, the wound's local defences have peaked, and the edges have not yet become rigid with granulation tissue and early fibrosis. A wound closed in this window behaves much like a primarily closed wound. A wound closed later, once it is full of granulation tissue, usually needs that tissue trimmed or excised and the edges freshened before closure.`,
        },
        {
          title: 'The burden of wounds and the cost of delay',
          content: `Chronic wounds are common everywhere and are a large and growing burden on health systems as populations age and diabetes becomes more prevalent. In high-income countries most chronic wounds are venous leg ulcers, diabetic foot ulcers and pressure injuries in older people. In Nigeria and much of West Africa the mix is different: traumatic wounds (road traffic injuries, machete and gunshot wounds), burns (including kerosene, flame and petrol scavenging injuries), infective ulcers, sickle cell leg ulcers, diabetic foot disease (increasingly common and often presenting late), Buruli ulcer in endemic areas, and malignancy arising in chronic wounds and scars. Reliable national figures for wound prevalence are not available, so be cautious with any number you hear quoted.

What is well documented in Nigerian surgical practice is the problem of **time to presentation**. Patients frequently arrive days or weeks after injury, often after treatment at home, by a patent medicine vendor, a traditional healer or a traditional bone setter. The time rules in this lecture were mostly derived from patients seen early. Applying them to a patient seen late requires the surgeon to estimate where on the biological timeline the wound now sits, rather than counting days on the calendar alone. A wound seen on the tenth day after injury that has been dressed with herbs is not a day-ten wound in the textbook sense; it is usually a contaminated wound that must be managed as such.`,
        },
      ],
    },
    {
      title: 'The biological clock: phases of normal healing',
      content: `Normal healing is classically divided into four overlapping phases. The overlap is the rule rather than the exception: a wound may be epithelialising at its edges while still inflamed at its centre, and remodelling begins in the oldest parts of the granulation tissue while the newest parts are still proliferating.

| Phase | Approximate timing | Dominant cells | Main events |
|---|---|---|---|
| Haemostasis | Seconds to hours | Platelets | Vasoconstriction, platelet plug, coagulation cascade, fibrin clot; release of PDGF, TGF-beta and other mediators |
| Inflammation | Day 0 to about day 4–6 | Neutrophils, then macrophages | Vasodilatation and increased permeability; neutrophils clear bacteria; macrophages clear debris and orchestrate repair |
| Proliferation | About day 3 to week 3 | Fibroblasts, endothelial cells, keratinocytes, myofibroblasts | Granulation tissue, collagen synthesis (mostly type III at first), angiogenesis, epithelialisation, contraction |
| Remodelling (maturation) | About week 3 to 1–2 years | Fibroblasts, myofibroblasts (declining) | Collagen reorganisation and cross-linking, type III replaced by type I, fall in vascularity and cellularity, scar flattens and pales |

The timings in this table are those of a clean incisional wound in a healthy adult. Larger, contaminated or open wounds stay longer in each phase, and in a chronic wound the sequence stalls, usually in a persistent inflammatory state.`,
      subsections: [
        {
          title: 'Haemostasis: the first minutes',
          content: `Injury exposes subendothelial collagen and tissue factor. Within seconds there is reflex vasoconstriction mediated by catecholamines, thromboxane A2 and endothelin, lasting roughly 5–10 minutes. Platelets adhere to exposed collagen through von Willebrand factor and the glycoprotein Ib receptor, become activated, change shape, release the contents of their alpha granules and dense granules, and aggregate. The coagulation cascade converts fibrinogen to fibrin, which binds the platelet plug into a stable clot.

The clot is not only a seal. It is a provisional matrix of fibrin and fibronectin along which inflammatory cells, fibroblasts and keratinocytes will migrate, and it is a store of growth factors. Platelet-derived growth factor (PDGF) and transforming growth factor beta (TGF-beta) released in these first minutes recruit neutrophils, macrophages and fibroblasts and so start the entire repair cascade. This is why a wound that never forms a clot (for example in a patient with severe thrombocytopenia) can heal poorly, and why topical platelet-rich preparations were developed. After the initial vasoconstriction, vasodilatation follows, mediated by histamine, prostaglandins, kinins and nitric oxide, and the inflammatory phase begins.`,
        },
        {
          title: 'Inflammation: hours to the fifth day',
          content: `- **Neutrophils** arrive within hours, attracted by complement fragments (C5a), bacterial products, interleukin-8 and platelet factors. Their numbers **peak at about 24–48 hours**. They phagocytose bacteria and release proteases and reactive oxygen species. In a clean wound they are not essential: experimental neutropenia does not stop a sterile wound from healing.
- **Monocytes and macrophages** enter from about 48 hours and are the dominant cell from about **48–72 hours** onwards. The macrophage is the **essential cell of healing**: it removes debris and spent neutrophils, and it secretes PDGF, TGF-beta, vascular endothelial growth factor (VEGF), fibroblast growth factor and interleukins that drive fibroblast proliferation, collagen synthesis and angiogenesis. Depletion of macrophages produces markedly impaired healing.
- **Lymphocytes** appear later, from about day 5–7, and probably modulate the transition from inflammation to repair.
- **Mast cells** contribute histamine and other mediators and are implicated in itch and in abnormal scarring.

Clinically, the inflammatory phase is the period of redness, warmth, swelling and pain around a fresh wound. It normally settles within about five days. Inflammation that worsens rather than settles after the third or fourth postoperative day suggests infection, haematoma or another complication rather than normal healing, and the timing helps to distinguish them (see the section on postoperative timelines).`,
        },
        {
          title: 'Proliferation: day three to week three',
          content: `From about the third day, **fibroblasts** migrate into the wound along the fibrin scaffold, proliferate under the influence of PDGF and TGF-beta, and begin to synthesise collagen, fibronectin, glycosaminoglycans and proteoglycans. Collagen synthesis rises steeply in the first week and **peaks at about 2–3 weeks**. The early collagen is predominantly type III, which is finer and weaker than the type I collagen of normal dermis.

**Angiogenesis** is driven by hypoxia in the wound centre, VEGF, fibroblast growth factor and angiopoietins. New capillary loops grow into the wound from about the third day, giving granulation tissue its characteristic red, granular, easily bleeding surface. Healthy granulation tissue is therefore a sign that the wound has entered the proliferative phase; its appearance in an open wound typically takes several days to a week or more depending on the bed.

**Epithelialisation** starts within 24 hours: keratinocytes at the wound edge and in surviving hair follicles and sweat glands loosen their attachments, migrate across the provisional matrix, and then proliferate. **Contraction** begins at about day 4–5 as fibroblasts differentiate into **myofibroblasts** containing alpha-smooth muscle actin; contraction is most active in the second and third weeks.`,
        },
        {
          title: 'Remodelling: week three to two years',
          content: `Remodelling begins at about three weeks, when the rate of collagen synthesis falls to balance the rate of collagen breakdown by matrix metalloproteinases. Net collagen content of the wound plateaus, but the collagen is continuously degraded and replaced. Type III collagen is progressively replaced by type I, fibres become thicker and better aligned along lines of stress, and intermolecular and intramolecular cross-links form through the action of lysyl oxidase. This cross-linking, not the amount of collagen, accounts for most of the late gain in strength.

At the same time the wound becomes less cellular and less vascular. Myofibroblasts undergo apoptosis, capillaries regress, and the scar changes from red, raised and firm to pale, flat and supple. In adults this takes about 12–18 months and sometimes longer; in children and in pigmented skin the immature phase is often longer and more vigorous. Failure of myofibroblast apoptosis and persistent collagen synthesis are features of hypertrophic scars and keloids. The practical lesson is that the final appearance of a scar cannot be judged until remodelling is complete, which is the basis of the rule to defer elective scar revision.`,
        },
      ],
    },
    {
      title: 'Epithelialisation, contraction and rates of healing',
      content: `Two processes close an open wound: epithelialisation, which covers it, and contraction, which shrinks it. Their timing explains many everyday rules, from when a patient may shower to why a wound over a joint left to heal by secondary intention becomes a contracture.`,
      subsections: [
        {
          title: 'Sealing of a sutured incision',
          content: `In a well-apposed incision the gap between the edges is tiny, and migrating keratinocytes bridge it within **24–48 hours**. After this the wound is sealed against bacterial entry from the surface, although it remains mechanically very weak. This is the biological basis for these common practices:
- A clean, closed surgical wound needs only a simple protective dressing, which is usually left undisturbed for about 48 hours unless it is soaked or infection is suspected.
- Most patients may shower gently from about 48 hours after a clean closure; current guidance permits showering at this point, while soaking in a bath or swimming is generally deferred until the wound is fully healed.
- Epithelium also grows down suture tracks. Sutures left in too long allow epithelialised tracks to form, which later fibrose into the cross-hatched "railroad track" marks, hence the importance of timely removal.`,
        },
        {
          title: 'Epithelialisation of open wounds',
          content: `An open wound epithelialises from two sources: the wound edges and the surviving epidermal appendages (hair follicles, sweat and sebaceous glands) in its base. Migration from the edges is slow, commonly quoted at roughly 1 mm a day under good conditions and only once a healthy, moist granulating bed exists. This simple figure has large practical consequences. A wound 4 cm wide relying on edge migration alone needs at least three weeks even under ideal conditions, and in reality much longer.

This is why **partial-thickness wounds** heal so much faster than full-thickness ones of the same area. A superficial partial-thickness burn or a split-thickness skin graft donor site has thousands of appendages in its base, each a source of keratinocytes, so it resurfaces from many islands at once in about 7–14 days. A full-thickness wound has lost all its appendages and can only heal from its edges or by contraction. Thin skin with few appendages (elderly skin, previously grafted or irradiated skin) resurfaces more slowly.

Moist wound healing, established by Winter's experiments in the 1960s, roughly doubles the rate of epithelialisation compared with a dry scab, because cells migrate across a moist surface rather than burrowing beneath a dry eschar.`,
        },
        {
          title: 'Wound contraction and contracture',
          content: `**Contraction** is the active, centripetal movement of the full-thickness wound edges, produced by myofibroblasts. It begins at about day 4–5, is most active in the second and third weeks, and can reduce the area of an open wound considerably, particularly where the surrounding skin is loose (trunk, neck, buttock). Contraction is beneficial: it reduces the area that must be epithelialised.

**Contracture** is the pathological end result when contraction or scar shortening across a mobile area limits movement or distorts a structure: a flexion contracture of the neck, axilla, elbow, hand or popliteal fossa after a burn, or ectropion of the eyelid. Contracture develops over weeks to months, during the proliferative and remodelling phases.

Timing matters at every step:
- Splinting in the position of function and early movement must start while contraction is active (the first weeks), not after the contracture has formed.
- Early skin grafting of a burn across a joint reduces contracture, because a graft inhibits contraction of the bed. Full-thickness grafts and flaps inhibit contraction more than thin split-thickness grafts.
- Contraction is inhibited by a graft only when it is applied early. A wound allowed to contract for several weeks before grafting will already have shortened.`,
        },
        {
          title: 'Measuring the rate of healing',
          content: `Because time to healing depends on wound size, a raw change in area is a poor comparator between wounds. Clinicians use:
- **Percentage area reduction** from baseline, the basis of the four-week rules for venous and diabetic ulcers (see the chronic wound section).
- **Linear healing rate** (Gilman's parameter), the change in area divided by the mean perimeter, which approximates the average distance the edge advances per unit time and allows comparison of wounds of different sizes.
- **Serial tracings and photographs** dated at each review. In a resource-limited clinic, a ruler measurement of the longest length and the widest width perpendicular to it, a tracing on clean transparent film, and a dated phone photograph with a ruler in frame are cheap and reliable.

Whatever method is used, it must be the same at each visit and the date must be recorded, because the time rules only work if progress is measured against time.`,
        },
      ],
    },
    {
      title: 'Tensile strength over time',
      content: `Tensile strength is the load per unit cross-sectional area that a wound can withstand before it breaks. Breaking strength is the total load the wound can withstand regardless of its thickness. In clinical writing the two are often used loosely together. The classical animal and human studies (notably Levenson and colleagues in rat skin in the 1960s) give a consistent pattern, summarised below.

| Time after injury | Approximate strength (% of unwounded skin) | Biological explanation |
|---|---|---|
| First 3–5 days (lag phase) | Very low; strength depends on sutures and fibrin | Inflammatory phase, little new collagen |
| 1 week | About 3–5% | Early collagen deposition, mostly type III |
| 2 weeks | About 10% | Rapid collagen synthesis |
| 3 weeks | About 20% | Collagen content approaching plateau; remodelling begins |
| 6 weeks | About 50% | Cross-linking and reorientation |
| 3 months | About 80% | Mature cross-linked type I collagen |
| Maximum | About 70–80%; never 100% | Scar collagen is never as organised as normal dermis |

Two features deserve emphasis. First, the curve is sigmoid: very little strength is gained in the first few days (the **lag phase**), the steepest rise is during the second to sixth weeks, and the curve then flattens. Second, the plateau is permanent. A scar never regains the full strength of unwounded skin or fascia.`,
      subsections: [
        {
          title: 'Collagen kinetics behind the curve',
          content: `The amount of collagen in the wound rises quickly to a plateau at about three weeks, yet strength continues to rise for months afterwards. The explanation is that strength depends on the quality of collagen rather than its quantity. During remodelling, collagen fibres become thicker, type I replaces type III, fibres align along lines of tension, and covalent cross-links are formed by lysyl oxidase. Agents that interfere with cross-linking, such as lathyrogens in experimental work and the copper deficiency that impairs lysyl oxidase, produce wounds with normal collagen content but low strength.

Vitamin C (ascorbic acid) is a cofactor for prolyl and lysyl hydroxylase. Without it, collagen cannot form a stable triple helix, which is why scurvy causes both failure of new wounds to heal and the breakdown of old scars. Corticosteroids suppress inflammation and fibroblast activity and so reduce the slope of the curve, particularly when given in the first few days after injury.`,
        },
        {
          title: 'Practical consequences for the surgeon',
          content: `- **The sutures carry the load in the first week.** Removing skin sutures early from a wound under tension (lower limb, back, over joints) invites dehiscence. Skin tapes applied after removal transfer some of the load during the vulnerable weeks that follow.
- **Fascial closure must last far longer than skin closure.** Abdominal fascia at six weeks has only about half the strength of unwounded fascia. This is why the abdominal wall is closed with slowly absorbable monofilament (such as polydioxanone, which retains strength for several weeks) or non-absorbable suture, using a suture length to wound length ratio of at least 4:1 and small bites.
- **Absorbable sutures must outlast the lag phase.** A rapidly absorbed braided suture (such as rapid polyglactin) loses most of its strength in about 10–14 days, which is acceptable in the mouth or for skin of the face and children's skin but not for fascia or tendon.
- **Return to activity.** Patients are commonly advised to avoid heavy lifting and strenuous exercise for about 6 weeks after a major abdominal closure, a figure that reflects the strength curve; advice varies between units and should be individualised.
- **Tendon repair.** Repaired tendons are weakest at about the first to third week, when softening at the repair site coincides with early collagen deposition. Protected early active motion programmes aim to promote gliding without exceeding this low strength; full loading is usually deferred until about 10–12 weeks.
- **Incisional hernia** is in part a disease of time: most develop within the first one to three years after laparotomy, often from fascial separation that began in the first postoperative weeks.`,
        },
      ],
    },
    {
      title: 'The golden period and the timing of closure',
      content: `Every traumatic wound is contaminated. Whether contamination becomes infection depends on the number and virulence of the organisms, the presence of dead tissue and foreign material, the blood supply, and the host. Classical quantitative bacteriology suggested that infection becomes likely once the bacterial count exceeds about 10^5 organisms per gram of tissue, a threshold associated with Robson and colleagues. Beta-haemolytic streptococci are an important exception and can cause infection and graft loss at much lower counts.

Bacteria multiply with time, and so the idea of a **golden period** arose: a window after injury in which a wound can be closed primarily with an acceptable risk of infection. The classical figure was about **6 hours**. The modern view is more nuanced.

| Factor | Effect on the safe time to primary closure |
|---|---|
| Site with excellent blood supply (face, scalp) | Can often be closed safely well beyond 12–24 hours after thorough cleaning |
| Clean, sharp laceration of trunk or limb | Commonly closed up to about 12–24 hours after thorough irrigation and debridement |
| Crush, devitalised or heavily contaminated wound | No safe period; debride and leave open |
| Bite wound (human or animal) | Most limb and hand bites are left open; facial bites are usually closed primarily after thorough irrigation |
| Diabetic, immunosuppressed or poorly perfused patient | Shorter safe period; lower threshold to leave open |
| Foreign body or soil that cannot be fully removed | Leave open regardless of time |

Systematic reviews of laceration closure have not identified a single time cut-off that reliably predicts infection. What matters more than the clock is the quality of the wound toilet, the amount of dead tissue, the contamination and the blood supply. Time remains a useful warning sign: the longer the delay, the more carefully the wound should be judged and the lower the threshold for leaving it open.`,
      subsections: [
        {
          title: 'Delayed primary and secondary closure',
          content: `When primary closure is unsafe, the wound is debrided, irrigated, packed or dressed and reviewed. **Delayed primary closure at about 3–5 days** is the standard for contaminated war and civilian trauma wounds and many bites. At the planned return to theatre or the dressing clinic, the wound is inspected: if it is clean, without slough, purulence or spreading cellulitis, it is closed directly or with a skin graft; if not, it is debrided again and the cycle repeated.

**Secondary closure** (tertiary intention) is closure after granulation has formed, usually beyond about 7–10 days. The granulation tissue is excised or trimmed back, the edges are undermined and freshened, and the wound is closed or grafted. Healthy granulation tissue is an excellent bed for a split-thickness graft, so grafting is often the simplest secondary closure of a large open wound.

Leaving a wound to heal entirely by secondary intention is reasonable for small, concave wounds in areas where contraction does no harm, but it is a poor choice across joints, on the face near free margins (eyelid, lip, nasal ala) and on the hand, where contraction causes contracture or distortion.`,
        },
        {
          title: 'Open fractures: the critical time points',
          content: `Open fractures are the clearest example of time-critical wound management, and the time points are widely agreed, although exact figures differ between guidelines:
- **Antibiotics as soon as possible**, ideally within 1 hour of injury. Delay in antibiotic administration is one of the strongest modifiable predictors of deep infection.
- **Tetanus prophylaxis** according to immunisation status.
- **Debridement** by senior orthopaedic and plastic surgeons together. UK guidance (BOAST and NICE) recommends immediate debridement for highly contaminated wounds (agricultural, aquatic, sewage) and those with vascular compromise, within 12 hours for other high-energy injuries and within 24 hours for other open fractures.
- **Definitive soft tissue cover** within about 72 hours of injury if it is not achieved at the first debridement, and ideally at the same sitting as definitive fixation.

The 72-hour figure owes much to Godina's landmark series of free flaps for lower limb trauma (1986), in which flaps performed within 72 hours had lower rates of flap failure and infection, and shorter hospital stay and fewer operations, than those done in the subacute period (72 hours to 3 months) or later. Later series have shown that the principle is "early, thorough debridement followed by early cover", rather than a rigid number. In Nigerian practice, access to theatre and to microsurgery often delays cover; local and pedicled flaps (such as gastrocnemius, soleus, reverse sural and fasciocutaneous flaps) still allow early cover, and the time spent waiting for a free flap must be weighed against the rising risk of infection.`,
        },
        {
          title: 'Bites, hands and special wounds',
          content: `- **Human bites**, including the "fight bite" over the metacarpophalangeal joint, are high risk regardless of time. They are explored, irrigated, left open and treated with antibiotics (co-amoxiclav is the usual first choice). A patient presenting after 24 hours with a red, swollen knuckle needs exploration in theatre for septic arthritis.
- **Dog bites** of the face are usually closed primarily after thorough irrigation because the blood supply is excellent and the cosmetic cost of leaving them open is high. Limb and hand bites, especially puncture wounds and those presenting late, are usually left open.
- **Rabies** post-exposure prophylaxis is time-sensitive and should start as soon as possible after exposure; WHO schedules give vaccine on days 0, 3, 7 and a further dose, with rabies immunoglobulin infiltrated into the wound for category III exposures. Follow the current national or WHO schedule, which has been shortened in recent revisions.
- **Hand wounds** have little tolerance for delay because of the closed compartments and tendon sheaths. Flexor sheath infection (Kanavel signs) and deep space infection are surgical emergencies.
- **Gunshot wounds:** low-energy wounds may be treated with local wound care; high-energy wounds need debridement and delayed closure, often with a second look at 24–72 hours because the extent of dead muscle declares itself over the first days.`,
        },
      ],
    },
    {
      title: 'The postoperative wound timeline and suture removal',
      content: `A clean surgical wound follows a predictable course, and knowing what is normal on each day allows the surgeon to recognise what is not.

| Time after operation | Normal findings | Worrying findings |
|---|---|---|
| 0–48 hours | Mild pain, slight serous ooze, mild erythema at suture holes | Expanding swelling or tense bruising (haematoma); rapidly spreading erythema, severe pain or systemic toxicity (streptococcal or clostridial infection, necrotising infection) |
| 48 hours to day 5 | Wound sealed; dressing can be removed; inflammation settling | Increasing erythema, heat and tenderness; discharge; fever (commonly staphylococcal surgical site infection, typically around days 4–7) |
| Days 5–10 | Healing ridge palpable under the incision by about the end of the first week | Absent healing ridge with serosanguinous discharge from an abdominal wound: impending fascial dehiscence (classically around days 5–8) |
| Weeks 2–6 | Scar red and firm; strength increasing | Persistent sinus (suture or foreign body), late abscess, implant infection |
| Up to 30 or 90 days | Scar maturing | Surgical site infection by definition: within 30 days, or 90 days for selected procedures with an implant |

The **healing ridge** is a palpable induration under the incision, a sign of normal collagen deposition, that appears towards the end of the first week. Its absence on about the fifth to ninth day after laparotomy is a sign that the fascia may be separating.`,
      subsections: [
        {
          title: 'Suture removal times by site',
          content: `The time for removal of non-absorbable skin sutures balances two opposing risks. Removing them too early, before the wound has enough strength, causes dehiscence and a stretched scar. Leaving them too long causes epithelialised suture tracks, cross-hatching and infection of the suture holes. The figures below are those in standard use; individual units vary slightly.

| Site | Usual time to removal |
|---|---|
| Eyelids | 3–5 days |
| Face | 4–5 days |
| Neck | 5–7 days |
| Scalp | 7–10 days |
| Chest, abdomen and back | 10–14 days |
| Upper limb | 10–14 days |
| Lower limb | 14 days |
| Over joints (extensor surfaces), palms and soles | 14–21 days |

Sites with an excellent blood supply and little tension (face, eyelids) heal fastest and show suture marks earliest, so sutures come out first there. Sites with a poorer blood supply, thick skin or high tension (back, lower limb, sole) need the longest support. A common compromise on the face is to remove sutures at about the fourth or fifth day and apply adhesive skin tapes for a further week.`,
        },
        {
          title: 'When to leave sutures longer',
          content: `Extend the suture removal time, often by several days, or remove alternate sutures first and the rest a few days later, in these situations:
- Systemic corticosteroids, immunosuppression or chemotherapy
- Diabetes, particularly when poorly controlled
- Malnutrition, hypoalbuminaemia and advanced age
- Smoking
- Previously irradiated tissue
- Wounds under tension, over mobile joints or in oedematous limbs
- Obesity, for trunk wounds
- Infection or haematoma that has been treated during the healing period

Absorbable subcuticular sutures avoid the removal question entirely and are widely used for clean incisions and in children, in whom suture removal is distressing. Staples are generally removed on the same schedule as sutures. Deep dermal absorbable sutures, placed to take tension off the skin, are particularly useful on the trunk and limbs, where early removal of skin sutures would otherwise risk a stretched scar.`,
        },
      ],
    },
    {
      title: 'Skin grafts: the timeline of take',
      content: `A skin graft is tissue detached completely from its blood supply and moved to a recipient bed, on which it depends entirely for survival until new vessels connect. "Take" is the process by which this happens. It follows a reliable timetable, and almost every rule of graft care follows from it.

| Phase | Approximate timing | What happens |
|---|---|---|
| Adherence | Immediately; fibrin fixation over the first 72 hours | Fibrin glues the graft to the bed; it is later replaced by fibrous tissue, which anchors the graft firmly by about the end of the first week or so |
| Plasmatic imbibition | 0–48 hours | The graft absorbs a fibrinogen-free plasma-like fluid from the bed by capillary action; it swells, may gain weight, and its cells survive by diffusion |
| Inosculation | About 48–72 hours | Cut ends of graft and bed capillaries align and connect, and a sluggish circulation begins |
| Revascularisation (neovascularisation) | From about day 3–5 onwards | New vessels grow from the bed into the graft, and preexisting graft vessels are used as conduits; normal circulation is established |
| Lymphatic reconnection | From about day 5 | Oedema of the graft resolves |
| Reinnervation | Begins at about 2–4 weeks; continues for months to 1–2 years | Nerves grow in from the bed and edges; sensation returns slowly and often incompletely, pain first, then touch and temperature |

The critical period is therefore the first 3–5 days. During this time anything that separates the graft from its bed, even by a thin layer, prevents imbibition and inosculation and the graft dies.`,
      subsections: [
        {
          title: 'Why grafts fail, and when',
          content: `| Cause | Timing and mechanism | Prevention |
|---|---|---|
| Haematoma | First 24–48 hours; blood lifts the graft off the bed | Meticulous haemostasis, meshing or fenestration, early inspection in high-risk sites |
| Seroma | First days; fluid under the graft | Meshing or pie-crusting, tie-over or negative pressure dressing |
| Shear | Any movement in the first 5–7 days disrupts the fragile vascular connections | Immobilisation, splints, tie-over bolster, negative pressure dressing |
| Infection | Classically day 3–5; streptococci (beta-haemolytic) destroy fibrin and can dissolve a graft even at low counts; Pseudomonas common | Prepare the bed, treat streptococcal colonisation before grafting, early inspection if smell or discharge |
| Poor bed | Exposed bone without periosteum, tendon without paratenon, cartilage without perichondrium, irradiated or ischaemic tissue | Choose a flap rather than a graft |
| Technical | Graft placed upside down, too thick for the bed | Check the shiny dermal side faces the bed |

The pattern of loss on inspection hints at the cause: localised loss over a raised area suggests haematoma or seroma; patchy, sloughy loss with smell suggests infection; loss at the edges or over a moving joint suggests shear.`,
        },
        {
          title: 'When to inspect a graft',
          content: `- In most clean sites, the graft is **first inspected at about day 3–5**. By this time inosculation has occurred, and a haematoma or seroma found then can still be evacuated (by incising or rolling the graft) with salvage of the overlying graft.
- Inspect **earlier (at 24–48 hours)** where the risk of haematoma or infection is high: grafts on a bed that bled at operation, on a burn wound with known heavy colonisation, or when the patient develops fever, pain, smell or strike-through discharge.
- Some surgeons leave a tie-over bolster or negative pressure dressing undisturbed for 5–7 days when the bed is clean and immobilisation is critical (for example on the scalp or over a joint).
- At inspection, a graft that has taken is pink, adherent and blanches with capillary refill. A graft that is white, dusky, mobile or lifted by fluid is at risk. A graft that is pink and adherent at the fifth day will usually take.

Most units then dress the graft at intervals, start gentle mobilisation over about the second week, and begin moisturising and massage once it is stable, usually from about 2–3 weeks.`,
        },
        {
          title: 'Donor sites, contraction and late changes',
          content: `**Split-thickness donor sites** heal by epithelialisation from the remaining appendages, usually in **about 7–14 days** for a standard-thickness graft; thicker grafts, elderly skin and infected donor sites take longer. A donor site can usually be reharvested once it has healed and matured enough, commonly after about 2–3 weeks, a key resource in major burns where donor sites are scarce. Thin skin over the scalp heals fast and is a valuable reharvest site, including in children.

**Full-thickness donor sites** have no appendages left and must be closed directly.

**Graft contraction** has two components:
- **Primary contraction** is the immediate elastic recoil of the graft when it is cut, due to elastin in the dermis. It is greatest in **full-thickness grafts** (roughly 40% in area) and least in thin split-thickness grafts.
- **Secondary contraction** is the shrinkage of the healed graft and bed over the following weeks and months. It is greatest in **thin split-thickness grafts** and least in full-thickness grafts, which is why full-thickness grafts are preferred on the face, eyelids, fingers and flexor creases.

**Pigmentation:** split-thickness grafts often become hyperpigmented, particularly in dark skin and with sun exposure in the first months; full-thickness grafts from above the clavicle match the face best. Sun protection for at least the first year is advised. **Hair growth** depends on transfer of intact follicles, which mainly occurs with full-thickness grafts.`,
        },
      ],
    },
    {
      title: 'Flaps: critical periods and ischaemia times',
      content: `Unlike a graft, a flap carries its own blood supply. Its time-critical risks are therefore different: failure of the pedicle (arterial or venous) rather than failure of the bed. Most vascular failures of free flaps declare themselves within the **first 48–72 hours**, and the majority within the first 24 hours, which is the basis of intensive early monitoring.

| Period | Monitoring practice (typical, varies between units) |
|---|---|
| First 24 hours | Hourly clinical checks: colour, capillary refill, temperature, turgor, and Doppler signal where available |
| 24–72 hours | Every 2–4 hours |
| After 72 hours | Less frequent checks; late failures are uncommon and usually due to infection, pressure or haematoma |

Clinical signs of compromise and their timing are shown below.

| Feature | Arterial insufficiency | Venous congestion |
|---|---|---|
| Colour | Pale, white or mottled | Purple, blue or dusky |
| Capillary refill | Slow or absent | Brisk, then lost as congestion worsens |
| Temperature | Cool | Initially warm, then cool |
| Turgor | Flat, soft | Tense, swollen |
| Pinprick | Little or no bleeding | Rapid dark blood |

Salvage depends on speed. Return to theatre for re-exploration should be immediate once compromise is suspected, because salvage rates fall with every hour of delay and the no-reflow phenomenon develops after prolonged ischaemia.`,
      subsections: [
        {
          title: 'Tissue tolerance to ischaemia',
          content: `Different tissues tolerate ischaemia for different lengths of time, which governs replantation, free tissue transfer and the management of limb ischaemia and compartment syndrome. The figures below are those commonly quoted; they are approximate and depend on temperature.

| Tissue or part | Approximate tolerance |
|---|---|
| Skeletal muscle (warm) | About 4–6 hours before irreversible damage begins |
| Skin and fat (warm) | Several hours longer than muscle |
| Major limb part containing muscle (for replantation) | Warm about 6 hours; cooled about 12 hours |
| Digit, which contains little muscle | Warm about 12 hours; cooled about 24 hours, sometimes longer |
| Peripheral nerve | Several hours; degeneration then begins and recovery is poorer |

The practical lessons: an amputated part should be wrapped in moist gauze, placed in a sealed bag and the bag placed on ice (never in direct contact with ice); a limb with acute compartment syndrome needs fasciotomy without delay because muscle dies within hours; and a tourniquet on a limb is generally released or let down after about 2 hours in the upper limb (guidance varies, often 2–2.5 hours in the lower limb).`,
        },
        {
          title: 'Pedicle division, delay and expansion',
          content: `- **Pedicled flaps that need division**, such as cross-finger, groin, cross-leg, forehead and abdominal flaps, are usually divided at about **2–3 weeks**, once the flap has developed enough blood supply from its new bed. A clamp test (occluding the pedicle and checking flap perfusion) can confirm readiness. Division is delayed when the bed is poor, the patient has had radiotherapy or infection, or the flap is large.
- **The delay phenomenon:** partially raising a flap and returning it to its bed increases its reliable length when it is finally transferred. The benefit is usually maximal at about 10–14 days after the delay procedure, as choke vessels dilate and vessels reorient.
- **Tissue expansion:** after expander insertion the wound is allowed to heal for about 2–3 weeks before inflation begins; inflation is then performed at intervals (commonly weekly), and expansion often takes 6–12 weeks or longer before the expanded flap is transferred.
- **Venous congestion managed with leeches** typically needs leech therapy over several days until the flap develops venous outflow, with antibiotic prophylaxis against Aeromonas.`,
        },
      ],
    },
    {
      title: 'Burns: healing time, depth and the three-week rule',
      content: `Burn wound healing time is determined mainly by depth, because depth determines how many epidermal appendages survive. Healing time in turn predicts scarring. This relationship is the single most important time concept in burn surgery.

| Depth | Clinical features | Usual healing time | Scar outcome |
|---|---|---|---|
| Superficial (epidermal) | Red, painful, no blisters, blanches | 3–7 days | No scar |
| Superficial partial thickness (superficial dermal) | Blisters, pink moist base, brisk refill, very painful | Within about 14 days | Minimal; pigment change common, especially in dark skin |
| Deep partial thickness (deep dermal) | Mottled or cherry red, sluggish or absent refill, reduced sensation | More than 21 days if left; often much longer | Hypertrophic scarring and contracture likely |
| Full thickness | White, waxy, brown or charred, leathery, insensate, no refill | Does not heal except slowly from the edges | Requires excision and grafting |

**The three-week rule:** a burn that is not expected to heal within about 2–3 weeks should be excised and grafted. The evidence comes from the strong association between healing time and hypertrophic scarring. In Deitch and colleagues' classic study, hypertrophic scars were uncommon in burns that healed within 10–14 days, occurred in about one-third of sites healing in 14–21 days and in about three-quarters of those healing in more than 21 days. Cubison and colleagues later reported a similar relationship in children, with the risk of hypertrophic scarring rising steeply in burns that took longer than about three weeks to heal.`,
      subsections: [
        {
          title: 'Burn depth evolves: the 48–72 hour reassessment',
          content: `Burn depth is dynamic in the first days. Jackson's three zones describe the wound: a central **zone of coagulation** (irreversibly dead), a surrounding **zone of stasis** (injured, poorly perfused, potentially salvageable) and an outer **zone of hyperaemia** (which recovers). Over the first 48–72 hours, the zone of stasis may recover or progress to necrosis depending on resuscitation, infection, oedema, pressure and desiccation.

The time consequences are:
- The first assessment of depth is an estimate. Depth should be **reassessed at about 48–72 hours**, when the true extent of injury has declared itself. Clinical assessment by an experienced surgeon is correct in only about two-thirds of indeterminate burns; laser Doppler imaging, where available, is most accurate between about 48 hours and 5 days after injury.
- Under-resuscitation, infection and tight dressings convert salvageable zones of stasis into full thickness loss. Good early care saves depth.
- A burn that is clearly healing by about 10–14 days can be left; one that is not, or is clearly deep, should be listed for excision.`,
        },
        {
          title: 'Timing of excision and grafting',
          content: `Early tangential excision, introduced by Janzekovic in 1970, transformed burn care. Instead of waiting weeks for the eschar to separate spontaneously, the dead tissue is shaved off in layers down to bleeding viable tissue and grafted. Definitions of "early" vary, but most units aim to excise deep burns within the **first 5 days** (often days 2–5, once the patient is resuscitated and stable), and many begin within 48–72 hours in large burns.

Compared with delayed excision, early excision and grafting reduces infection and sepsis, length of stay and, in many studies, mortality in large burns in adults, and it reduces hypertrophic scarring and contracture. Blood loss per percentage excised is lower when excision is done in the first days than after about the first week, when the wound becomes hyperaemic and colonised.

Other time points in burns:
- **Fluid resuscitation is timed from the moment of burning, not from arrival.** The unit protocol (ATLS 10th edition) gives 2 mL of crystalloid (Hartmann's or Ringer's lactate) per kg per % total body surface area over 24 hours in adults with thermal burns, 3 mL in children under 14 (or 30 kg or less when the age is unknown) and 4 mL in high-voltage electrical injury, with half in the first 8 hours from the time of injury and half over the next 16 hours. A patient who arrives 4 hours after injury therefore has only 4 hours left in which to receive the first half. The historical Parkland formula (4 mL for every thermal burn) has been replaced by ATLS 2 mL for adult thermal burns to limit fluid creep; titrate to urine output (0.5–1 mL/kg/hour in adults, 1–1.5 mL/kg/hour in children and with pigmenturia or high-voltage injury).
- **Escharotomy** of circumferential full-thickness burns of the limbs or chest is needed early, usually within the first hours, as oedema develops.
- **Spontaneous eschar separation** in an unexcised full-thickness burn takes about 2–3 weeks, accompanied by colonisation and infection; this is the "conservative" timeline that early excision avoids.
- **Pressure garments and splints** begin once the grafts or healed areas are stable (usually 2–3 weeks), and continue until the scar matures.`,
        },
        {
          title: 'Burns in Nigerian practice',
          content: `Burns are a major cause of injury in Nigeria, with flame burns from kerosene and petrol, scalds in children, and mass-casualty fuel tanker and petrol scavenging disasters well reported in the literature. Several time-related problems are common:
- **Late presentation** after home remedies (eggs, toothpaste, palm oil, herbal pastes) or treatment at a private clinic, so the wound arrives infected and its depth has progressed.
- **Delayed excision** because of limited theatre time, blood, donor site or anaesthetic capacity. Where early excision is not possible, the three-week rule still applies: prepare the wound and graft the granulating bed as soon as it is ready, rather than waiting for months.
- **Contracture** developing in patients discharged before healing or lost to follow-up, particularly of the neck, axilla, hand and popliteal fossa. Splinting and physiotherapy from the first week, not after discharge, prevents much of this.
- **Marjolin's ulcer:** squamous cell carcinoma arising in chronic burn scars and unhealed burn wounds is well documented in Nigerian series and often presents late. Every unhealed area within an old burn scar should be biopsied rather than dressed indefinitely.`,
        },
      ],
    },
    {
      title: 'Chronic wounds: time as a decision tool',
      content: `In chronic wound care, time is not only a description of the wound but a tool for making decisions. A small number of evidence-based time thresholds tell the clinician when a treatment is working, when to change course and when to look for an alternative diagnosis. These sit alongside the TIME framework for wound bed preparation (covered in wc-6): TIME tells you what barrier to treat, and the clock tells you whether your treatment of it is succeeding.

| Time point | Rule | Action if missed |
|---|---|---|
| 2 weeks | Any wound that has not changed at all in about 2 weeks needs its plan reviewed | Reassess cause, bed, infection, adherence and dressing choice |
| 2 weeks (antimicrobial) | The "two-week challenge": give a topical antimicrobial dressing for about 2 weeks, then review | Stop the antimicrobial if infection has resolved or if there is no response; change strategy |
| 4 weeks | Venous leg ulcer: less than about 40% area reduction predicts failure to heal by 24 weeks | Reassess diagnosis, compression, infection, arterial supply |
| 4 weeks | Diabetic foot ulcer: less than about 50% area reduction predicts failure to heal by 12 weeks | Reassess offloading, infection, osteomyelitis, perfusion; consider advanced therapies |
| 4–6 weeks | Not healed after appropriate care: hard-to-heal by definition | Full holistic reassessment, specialist referral |
| 12 weeks | Ulcer not healed after 12 weeks of appropriate treatment | Biopsy to exclude malignancy or an atypical cause |
| Any time | Atypical features (rolled or raised edge, exophytic tissue, unusual site, bleeding, pain out of proportion) | Biopsy immediately; do not wait for 12 weeks |`,
      subsections: [
        {
          title: 'The four-week rules and their evidence',
          content: `The four-week rules come from two influential cohort studies. **Kantor and Margolis (2000)** studied venous leg ulcers treated with compression and showed that the percentage change in ulcer area over the first 4 weeks was a strong prognostic index of healing at 24 weeks; ulcers that reduced by less than about 40% were unlikely to heal in that time. **Sheehan and colleagues (2003)**, using data from a diabetic foot ulcer trial, showed that a reduction of about 50% or more in area at 4 weeks predicted healing by 12 weeks, whereas ulcers that failed to reach this were unlikely to heal in that period despite good standard care.

These are prognostic, not therapeutic, rules. Failing the four-week test does not mean the wound will never heal; it means the current plan is unlikely to heal it in a reasonable time and should change. The test only works if the wound is accurately measured at baseline and at 4 weeks, with the same method each time.`,
        },
        {
          title: 'The twelve-week biopsy rule and malignancy',
          content: `Malignancy can both cause an ulcer (basal cell carcinoma, squamous cell carcinoma, melanoma, including acral lentiginous melanoma of the sole, which is the commonest pattern in black Africans, and Kaposi sarcoma) and arise in a long-standing ulcer or scar (Marjolin's ulcer). For this reason, most guidance recommends **biopsy of any ulcer that has not healed after about 12 weeks** of appropriate treatment, and immediate biopsy whenever the appearance is atypical.

**Marjolin's ulcer** is the term for malignant change, usually squamous cell carcinoma, in a chronic wound or scar. The latency is long: the commonly quoted average is around 30 years after the original injury, although an acute form arising within a year is described. The clinical lesson is that a burn scar, chronic osteomyelitis sinus, venous ulcer or chronic tropical ulcer that has been present for years must be watched for life, and any change (new ulceration in a stable scar, rolled edges, exophytic growth, bleeding, smell, new pain or regional lymphadenopathy) is an indication for biopsy. Biopsy should be taken from the edge and the base, and multiple sites may be needed because malignant change can be patchy.`,
        },
        {
          title: 'Disease-specific clocks',
          content: `- **Diabetic foot:** diabetic foot infection, especially with abscess, gas or necrotising features, is an emergency needing surgery within hours. Osteomyelitis is commonly treated with about 6 weeks of antibiotics if bone is not resected, and for a much shorter course (often days to about 3 weeks, depending on margins and guidance) after complete resection. Total contact casting or offloading must be continuous, because a single day of unprotected walking can undo weeks of healing.
- **Venous leg ulcers:** with good compression, many venous ulcers heal within about 12–24 weeks. Early endovenous ablation of superficial reflux, compared with deferred ablation, has been shown to shorten healing time (the EVRA trial). Recurrence is common, so compression is continued after healing.
- **Pressure injuries:** tissue damage can begin within hours of unrelieved pressure in vulnerable patients. Repositioning schedules (traditionally every 2 hours) should be individualised to the patient, the support surface and skin inspection, as current international guidance advises. A deep tissue pressure injury may take days to declare its full depth.
- **Buruli ulcer** (Mycobacterium ulcerans), endemic in parts of West Africa including southern Nigeria, is treated by WHO recommendation with **8 weeks** of combination antibiotics (rifampicin 10 mg/kg orally once daily with clarithromycin 7.5 mg/kg orally twice daily is the current regimen). Lesions may initially enlarge or new lesions appear during treatment (a paradoxical reaction), which does not mean treatment failure; surgery is generally deferred until the antibiotic course has had time to work.
- **Sickle cell leg ulcers** are notoriously slow, often taking months to heal, and recurrence is common; healing times should not be judged against the same clock as venous ulcers.`,
        },
      ],
    },
    {
      title: 'Scars: maturation and the timing of interventions',
      content: `Every full-thickness wound heals with a scar, and the scar keeps changing for many months. Understanding its timeline lets the surgeon counsel the patient realistically, start scar treatments at the right moment and avoid revising a scar that would have improved by itself.

| Time after healing | Typical scar appearance |
|---|---|
| 0–3 months | Red or dark, raised, firm, often itchy; contracting |
| 3–6 months | Peak of redness and firmness in many scars; hypertrophy becomes apparent if it is going to develop |
| 6–12 months | Gradual softening, flattening and fading |
| 12–18 months or more | Mature: pale (or pigmented in dark skin), flat, soft and supple; longer in children and in burns |

**Hypertrophic scars** usually appear within 1–3 months of healing, remain within the borders of the original wound and tend to regress, at least partly, over 1–2 years. **Keloids** may appear months or even years after the injury, extend beyond the borders of the original wound, do not regress spontaneously and recur frequently after excision alone. Both are more common in people of African descent, in children and young adults, and at sites of tension such as the presternal area, shoulders, upper back and earlobes.`,
      subsections: [
        {
          title: 'Timing of scar treatments',
          content: `| Intervention | When to start | Duration |
|---|---|---|
| Massage and moisturising | Once the wound is fully epithelialised and stable | Throughout maturation |
| Silicone gel or sheet | Once fully epithelialised (usually 2–3 weeks after closure) | At least 12 hours a day, ideally longer, for at least 2–3 months; longer for high-risk scars |
| Pressure garments (burns) | Once grafts and healed areas tolerate pressure, about 2–3 weeks | About 23 hours a day at roughly 20–30 mmHg until the scar matures, often 6–12 months or more; refitted as they lose tension |
| Splinting across joints | From the first days after injury or grafting | Until the scar is mature and contracture risk has passed |
| Sun protection | From healing | At least the first 12 months |
| Intralesional triamcinolone | For established hypertrophic scars and keloids | Repeated at about 4–6 week intervals; concentration typically 10–40 mg/mL depending on site and thickness |
| Postoperative radiotherapy after keloid excision | Usually within the first 24–72 hours after excision | Short fractionated course, specialist protocol |
| Elective scar revision | After maturation, usually at least 12 months | Single procedure or staged |

These times reflect the evidence and expert consensus summarised in the international scar management guidelines (Mustoe and colleagues, 2002, and subsequent updates). Prevention measures (silicone, pressure, tape) work best when started early, during the proliferative and early remodelling phases; treatments for established scars can be started at any time.`,
        },
        {
          title: 'When to revise, and when not to wait',
          content: `The general rule is to **defer elective scar revision until the scar is mature**, usually at least 12 months and longer in children and burns. Many scars that look poor at 3 months improve greatly by 12 months, and operating on an immature, inflamed scar risks a worse result. Patients should be told before their first operation that a scar takes a year or more to settle and should not be judged earlier.

The important exceptions, where early intervention is right, are:
- **Functional contractures** that are limiting movement or threatening a structure: ectropion with corneal exposure, neck contracture preventing intubation or causing deformity, microstomia, hand and joint contractures, and contractures that would distort a growing child's skeleton. These are released early, without waiting for maturity.
- **Unstable scars** that repeatedly break down, and any scar with features suggestive of malignant change.
- **Grossly malpositioned closures** where an early revision clearly helps, for example a mismatched vermilion border.

In children with burn contractures, surgery is often staged and repeated through growth because the scar does not grow at the same rate as the skeleton; the clock here includes the timing of growth spurts.`,
        },
      ],
    },
    {
      title: 'Other clinical clocks in wound care',
      content: `A number of other time points recur in surgical wound care and in examinations. They are grouped here for convenience.

| Topic | Key time point |
|---|---|
| Surgical antibiotic prophylaxis | Within 60 minutes before incision (120 minutes for vancomycin and fluoroquinolones) |
| Redosing cefazolin | About every 4 hours during long operations, or after major blood loss |
| Duration of prophylaxis | Single dose or no longer than 24 hours for most clean and clean-contaminated operations |
| Surgical site infection definition | Within 30 days of surgery, or 90 days for selected procedures with an implant |
| Wound dressing after clean surgery | Leave undisturbed about 48 hours unless soaked or infection suspected |
| Showering after clean surgery | Usually permitted from about 48 hours |
| Negative pressure wound therapy | Dressing changes every 48–72 hours (more often if infected) |
| Tourniquet | Usually let down after about 2 hours in the upper limb, about 2–2.5 hours in the lower limb (guidance varies) |
| Tetanus-prone wound | Includes wounds needing surgical care that is delayed beyond about 6 hours |
| Necrotising soft tissue infection | Debridement within hours of diagnosis; return for a second look within about 24 hours |
| Compartment syndrome | Fasciotomy as soon as the diagnosis is made; muscle damage becomes irreversible within hours |
| Peripheral nerve regeneration | About 1 mm a day after an initial delay, so recovery is measured in months |`,
      subsections: [
        {
          title: 'Surgical site infection and prophylaxis timing',
          content: `The timing of antibiotic prophylaxis follows from the biology of contamination. The antibiotic must be in the tissues at the moment bacteria are introduced, which is at incision, and must remain above the minimum inhibitory concentration until closure. Hence the standard recommendation to give the first dose **within 60 minutes before incision**, and within 120 minutes for agents that are infused slowly (vancomycin, fluoroquinolones). A dose given after the incision, or more than 2 hours before it, is associated with higher infection rates.

For cefazolin, the usual adult dose is 2 g intravenously (3 g in patients weighing 120 kg or more, according to the American guidelines), redosed about every 4 hours in long operations or after major blood loss. Prolonging prophylaxis beyond 24 hours does not reduce infection and promotes resistance and Clostridioides difficile infection.

The timing of surgical site infection itself is a diagnostic clue. Infection within the first 24–48 hours with rapidly spreading erythema, severe pain, bullae or systemic toxicity suggests beta-haemolytic streptococci or clostridia and needs urgent review for necrotising infection. Most staphylococcal and mixed infections appear around the fourth to seventh day.`,
        },
        {
          title: 'Tetanus and the time from injury',
          content: `Tetanus remains a real risk in Nigeria, where immunisation coverage in adults is incomplete and wounds are often contaminated with soil. A wound is regarded as tetanus-prone if, among other things, it needs surgical intervention that is delayed for more than about 6 hours, has a large amount of devitalised tissue, is a puncture or bite, is contaminated with soil or manure, contains a foreign body, is associated with a compound fracture, or occurs in a patient with systemic sepsis.

Management depends on the immunisation history and the wound category: tetanus toxoid-containing vaccine for incompletely immunised or uncertainly immunised patients, and human tetanus immunoglobulin (commonly 250 IU intramuscularly, increased to 500 IU when more than 24 hours have passed or the wound is heavily contaminated, according to UK guidance) for tetanus-prone wounds in patients who are not fully immunised. Thorough wound debridement is as important as either. National schedules differ, so follow local guidance. The incubation period of tetanus is commonly 3–21 days, which is why a patient with a neglected wound may develop it after the wound has apparently healed.`,
        },
        {
          title: 'Nerve injury: a slower clock',
          content: `Nerves associated with wounds run on their own, much slower timetable, and examiners often ask about it alongside skin healing.
- **Wallerian degeneration** of the axon distal to a division begins within hours to days. Distal muscle stimulation remains possible for only a few days, which is useful when identifying motor branches (for example of the facial nerve) at early exploration.
- **Regeneration** proceeds at roughly 1 mm a day (often remembered as about an inch a month) once axons have crossed the repair, after an initial delay of some weeks. Advancing Tinel's sign is used to follow it, and the expected time to reach a muscle can be estimated from the distance.
- **Timing of repair:** a cleanly divided nerve in a clean wound is best repaired primarily. A nerve in a contaminated or crushed wound is tagged and repaired, or grafted, once the wound is clean, usually within the first few weeks.
- **Motor end plates** degenerate progressively after denervation, and useful motor recovery becomes unlikely if reinnervation has not occurred within about 12–18 months. This is why proximal injuries do worse and why nerve or tendon transfers are considered early when the distance is long.`,
        },
      ],
    },
    {
      title: 'Factors that change the clock',
      content: `All the time points above apply to healthy adults with clean wounds. Many local and systemic factors slow healing, and the surgeon must adjust expectations and time rules accordingly. Knowing which phase each factor affects helps predict which time point will be delayed.

| Factor | Phase mainly affected | Practical effect on timing |
|---|---|---|
| Infection and high bacterial burden | Prolonged inflammation | Delayed closure; graft loss in the first week; chronicity |
| Ischaemia and hypoxia | Proliferation (fibroblast, collagen, angiogenesis) | Slow granulation; poor graft take; delayed suture removal |
| Diabetes mellitus | Inflammation and proliferation | Slower healing, higher infection risk; extend suture times |
| Corticosteroids | Inflammation and proliferation | Lower strength curve; extend suture times; vitamin A is often used to counter the effect (doses vary) |
| Malnutrition, hypoalbuminaemia | Proliferation and remodelling | Slow healing, dehiscence |
| Vitamin C or zinc deficiency | Collagen synthesis | Failure to heal, breakdown of old scars (vitamin C) |
| Smoking | Vasoconstriction and hypoxia | Flap and wound necrosis; advise stopping at least 4 weeks before elective surgery |
| Previous radiotherapy | All phases; progressive endarteritis | Poor healing for years; prefer well-vascularised flaps |
| Chemotherapy | Proliferation | Delay elective surgery; timing of wound healing before restarting agents |
| Anaemia and sickle cell disease | Oxygen delivery | Slow healing, chronic ulcers |
| HIV infection, advanced | Inflammation | Slower healing in advanced disease with low CD4 counts |
| Oedema | Diffusion and perfusion | Slow healing; elevation and compression shorten healing time |
| Advanced age | All phases, slower | Longer times to epithelialisation and strength |

Anti-angiogenic agents such as bevacizumab are a specific example of a drug with a time rule: elective surgery is generally deferred for several weeks after the last dose, and the drug is not restarted until the wound has healed, because of the risk of dehiscence.`,
      subsections: [
        {
          title: 'Children',
          content: `Children heal faster and more vigorously than adults. Epithelialisation is quicker, donor sites heal sooner, and sutures on the face can often be removed slightly earlier. However:
- Scars in children are more active and take longer to mature, often 18–24 months or more, and hypertrophic scarring after burns is common.
- Contractures in children interfere with growth and may recur as the child grows, so long-term follow-up is essential.
- Absorbable sutures and tissue adhesive avoid painful suture removal.
- The burn three-week rule applies; there is good evidence linking healing time and hypertrophic scarring in children.
- In Nigeria, scalds and flame burns are common in young children; time to presentation and early excision of deep areas are major determinants of outcome.`,
        },
        {
          title: 'The elderly',
          content: `In older people every phase of healing is slower. Epithelialisation is delayed because the epidermis is thinner and has fewer appendages, the dermis is thinner, collagen synthesis is slower and the inflammatory response is blunted. Comorbidity (diabetes, arterial disease, heart failure), polypharmacy (steroids, anticoagulants), malnutrition and immobility are common. In practice:
- Expect donor sites, partial thickness burns and ulcers to take longer to heal.
- Extend suture removal times, particularly on the lower limb.
- Elderly skin tears and pretibial lacerations heal slowly and are best managed with careful apposition using adhesive strips rather than tight sutures, with expected healing over weeks.
- Paradoxically, elderly scars usually mature faster and become less hypertrophic than those of younger people.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy does not, by itself, prevent normal healing, but several time-related issues arise. Elective scar revisions and aesthetic procedures are deferred until after delivery and breastfeeding. Keloids and hypertrophic scars may become more active during pregnancy. Caesarean section wounds follow the usual timeline; obesity, diabetes, prolonged labour and emergency surgery increase the risk of infection, which usually appears in the first week. Intralesional steroids and radiotherapy for keloids are generally avoided in pregnancy, and the safety of each drug used on a wound should be checked. Burns in pregnancy follow the same depth and timing rules, with additional obstetric considerations for resuscitation and fetal monitoring.`,
        },
      ],
    },
    {
      title: 'Applying time rules in a resource-limited setting',
      content: `The time rules in this lecture are robust, but applying them in a busy Nigerian teaching hospital, a general hospital or a rural clinic requires adaptation. The aim is not to abandon the rules because resources are limited, but to use them to prioritise.

**Estimate biological time, not calendar time.** A patient may present days or weeks after injury. Ask when and how the injury occurred, what has been applied, and whether the wound has been sutured elsewhere. Then examine the wound and decide where it sits on the healing timeline: is it contaminated and inflamed, granulating, epithelialising, or chronic and stalled? Manage the wound you see, not the one the calendar predicts.

**Use time rules to triage.** Open fractures, hand injuries, necrotising infections, compartment syndrome, compromised flaps and major burns need action measured in hours. Clean lacerations can wait a little for a properly equipped closure. Chronic ulcers need regular, measured review rather than urgent surgery.

**Document time.** Record the date and time of injury, the time of presentation, the time antibiotics were given, the time of debridement, and the date of every wound measurement. Without dates, no time rule can be applied, and progress cannot be audited.`,
      subsections: [
        {
          title: 'Practical tools when equipment is scarce',
          content: `- **Measurement:** a paper ruler, a sterile transparent film tracing and a dated phone photograph with a ruler in frame are enough to apply the four-week and twelve-week rules. Keep tracings in the case notes.
- **Wound charts:** a simple chart with columns for date, size, bed tissue, exudate, edge and plan makes it obvious when a wound has stalled for two weeks.
- **Graft inspection:** where negative pressure devices are unavailable, a tie-over bolster or simple foam and crepe dressing with immobilisation achieves good take; inspect on time and evacuate any haematoma.
- **Improvised negative pressure:** improvised systems using sterile gauze or foam, transparent film and wall or portable suction have been widely described in low-resource settings; change on the same 48–72 hour schedule and stop if the seal or suction cannot be maintained.
- **Scar care:** where silicone and custom pressure garments are unaffordable, massage with plain emollient, early splinting, locally tailored pressure garments and clear advice to wait a year before judging the scar still help.
- **Follow-up:** many patients cannot afford frequent visits. Agree specific dates tied to the biology (graft inspection at about the fifth day, suture removal by site, four-week ulcer measurement, three-month scar review) rather than open-ended "come back if there is a problem".`,
        },
        {
          title: 'Common sources of delay and how to reduce them',
          content: `| Source of delay | Consequence | Mitigation |
|---|---|---|
| Presentation after traditional or home treatment | Infected, deeper wounds; tetanus risk | Public education; treat as contaminated; check tetanus status |
| Waiting for theatre space | Missed golden period for open fractures; late burn excision | Prioritise time-critical cases; local anaesthetic procedures where safe; early debridement in the emergency theatre |
| Cost of dressings and antibiotics | Interrupted treatment; chronicity | Use cheap effective options (saline, honey where appropriate, simple dressings); avoid prolonged costly antimicrobials without review |
| Loss to follow-up | Contractures, missed malignancy, unhealed ulcers | Fixed review dates, phone contact, teaching the family wound care |
| Delay in histology results | Missed malignancy in chronic ulcers | Biopsy early; track results actively |

The common thread is that time lost early cannot be recovered later. A day of delay in an open fracture, a compromised flap or a deep burn can cost weeks of treatment and a worse final result.`,
        },
      ],
    },
  ],
  keyPoints: [
    'A chronic (hard-to-heal) wound is defined by failure against an expected timeline: not healed after 4–6 weeks of appropriate care, or more than 3 months in many research definitions',
    'Healing phases overlap: haemostasis in minutes, inflammation day 0 to about day 4–6, proliferation day 3 to week 3, remodelling week 3 to 1–2 years',
    'Neutrophils peak at 24–48 hours; macrophages dominate from 48–72 hours and are the essential cell of healing; collagen synthesis peaks at 2–3 weeks',
    'A sutured incision is sealed by epithelium in 24–48 hours, but its strength is only about 3–5% at 1 week, 20% at 3 weeks and 80% at 3 months, never 100%',
    'Late gain in strength comes from collagen cross-linking and reorganisation, not from more collagen',
    'The golden period is a warning, not a rule: contamination, dead tissue, blood supply and debridement quality matter more than the number of hours',
    'Contaminated wounds are debrided and left open, with delayed primary closure at about 3–5 days',
    'Open fractures: antibiotics within about 1 hour, debridement within 12–24 hours (immediately if heavily contaminated), definitive cover within about 72 hours',
    'Suture removal: eyelids and face 3–5 days, neck 5–7, scalp 7–10, trunk and upper limb 10–14, lower limb 14, joints, palms and soles 14–21 days',
    'Graft take: imbibition 0–48 hours, inosculation 48–72 hours, revascularisation from day 3–5; inspect at about day 3–5, earlier if haematoma or infection is suspected',
    'Most free flap failures occur in the first 48–72 hours; pedicled flaps are usually divided at 2–3 weeks',
    'Burns not expected to heal in 2–3 weeks should be excised and grafted; reassess depth at 48–72 hours and aim to excise deep burns within about 5 days',
    'Chronic wounds: less than 40% (venous) or 50% (diabetic) area reduction at 4 weeks means change the plan; biopsy any ulcer unhealed at 12 weeks, or earlier if atypical',
    'Scars mature over 12–18 months or longer; defer elective revision until maturity, but release functional contractures early',
  ],
  examTips: [
    'Draw the healing timeline as overlapping curves with the dominant cell in each phase; examiners like to see that the phases overlap',
    'Quote the strength figures at 1 week, 3 weeks and 3 months, then explain that late strength comes from cross-linking, not collagen quantity',
    'When asked about the golden period, state the classical 6 hours and then explain why modern practice judges the wound rather than the clock',
    'Describe graft take as a timetable (adherence, imbibition, inosculation, revascularisation) and link each cause of graft failure to the period it disrupts',
    'Explain the three-week rule for burns with Deitch\'s data on healing time and hypertrophic scarring',
    'For chronic ulcers, name the four-week area reduction thresholds and the twelve-week biopsy rule, and mention Marjolin\'s ulcer with its long latency',
    'Distinguish primary from secondary graft contraction: primary is greatest in full-thickness grafts, secondary in thin split-thickness grafts',
    'In a viva on open fractures, give the sequence of time points (antibiotics, debridement, cover) and cite Godina for early cover',
  ],
  clinicalPearls: [
    'If a wound has not changed in two weeks, the plan has not worked: change the plan, not just the dressing',
    'A graft that is pink and adherent at the fifth day will usually take; a haematoma found under it needs evacuating that same day',
    'Face sutures out at four to five days with tapes afterwards; palm and sole sutures not before two weeks',
    'Tell every patient before surgery that a scar takes a year or more to settle, so nobody judges the result at six weeks',
    'Burn resuscitation starts at the time of burning; a patient who arrives four hours late has only four hours left for the first half of the fluid',
    'A red, swollen knuckle a day after a fight is a human bite into the joint until proven otherwise, regardless of what the patient says',
    'Rapidly spreading erythema and severe pain within 24–48 hours of surgery is not a routine wound infection; think of streptococci, clostridia and necrotising infection',
    'In a chronic ulcer with a rolled or heaped edge, biopsy today; the twelve-week rule is the latest point, not the earliest',
  ],
  commonMistakes: [
    'Closing a heavily contaminated, crushed or bitten wound primarily because the patient arrived "within 6 hours"',
    'Removing lower-limb or back sutures at day five and getting a dehiscence or a stretched scar',
    'Leaving facial sutures for ten days and producing railroad track marks',
    'Waiting six weeks for a deep partial-thickness burn to heal by itself instead of grafting it by about three weeks',
    'Judging burn depth once on admission and never reassessing it at 48–72 hours',
    'Leaving a graft dressing undisturbed for a week despite fever, smell or strike-through discharge',
    'Continuing the same chronic wound treatment for months without measuring the wound against time',
    'Dressing an unhealed area in an old burn scar for years without a biopsy',
    'Revising an immature scar at three months when it would have improved with time',
    'Delaying release of a functional contracture (ectropion, neck, hand) to wait for scar maturity',
  ],
  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, eds. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Chung KC, ed. Grabb and Smith\'s Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.',
    'Gurtner GC, Werner S, Barrandon Y, Longaker MT. Wound repair and regeneration. Nature. 2008;453(7193):314–321.',
    'Levenson SM, Geever EF, Crowley LV, Oates JF, Berard CW, Rosen H. The healing of rat skin wounds. Ann Surg. 1965;161:293–308.',
    'Godina M. Early microsurgical reconstruction of complex trauma of the extremities. Plast Reconstr Surg. 1986;78(3):285–292.',
    'Deitch EA, Wheelahan TM, Rose MP, Clothier J, Cotter J. Hypertrophic burn scars: analysis of variables. J Trauma. 1983;23(10):895–898.',
    'Cubison TCS, Pape SA, Parkhouse N. Evidence for the link between healing time and the development of hypertrophic scars (HTS) in paediatric burns due to scald injury. Burns. 2006;32(8):992–999.',
    'Janzekovic Z. A new concept in the early excision and immediate grafting of burns. J Trauma. 1970;10(12):1103–1108.',
    'Kantor J, Margolis DJ. A multicentre study of percentage change in venous leg ulcer area as a prognostic index of healing at 24 weeks. Br J Dermatol. 2000;142(5):960–964.',
    'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.',
    'Mustoe TA, Cooter RD, Gold MH, et al. International clinical recommendations on scar management. Plast Reconstr Surg. 2002;110(2):560–571.',
    'Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.',
    'British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open fractures. British Orthopaedic Association; 2017.',
    'National Institute for Health and Care Excellence. Fractures (complex): assessment and management (NG37). London: NICE; 2016.',
    'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.',
    'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.',
    'Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration (EVRA). N Engl J Med. 2018;378(22):2105–2114.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 25-year-old man has a clean, sharp 4 cm laceration of the forearm closed in the emergency room. On the third day he asks why he still has to keep the wound protected when "the skin has already sealed". Which statement best describes the wound at this point?',
      options: [
        'The wound is sealed by epithelium but has very little tensile strength, and the sutures are carrying the load',
        'The wound has about 20% of the strength of normal skin, so the sutures can safely be removed',
        'Collagen synthesis has peaked and the wound is entering the remodelling phase',
        'Neutrophils have disappeared and fibroblasts are the only cells present',
        'The wound has reached its maximum strength and only cosmetic maturation remains',
      ],
      correctAnswer: 0,
      explanation: 'A sutured incision is sealed by migrating keratinocytes within 24–48 hours, but on the third day it is still in the lag phase with almost no tensile strength; the sutures hold it together. About 20% strength is reached only at about three weeks. Collagen synthesis peaks at 2–3 weeks, not on the third day. Inflammatory cells, especially macrophages, are still abundant. A scar never reaches more than about 80% of normal strength, and that takes months.',
    },
    {
      id: 'q2',
      question: 'In an experimental model, a clean incised skin wound is studied after selective depletion of one cell type. Healing is markedly impaired, with poor fibroblast proliferation and little angiogenesis. Which cell type was most probably depleted?',
      options: [
        'Neutrophils',
        'Lymphocytes',
        'Mast cells',
        'Macrophages',
        'Eosinophils',
      ],
      correctAnswer: 3,
      explanation: 'The macrophage, dominant from about 48–72 hours, is the essential cell of healing. It removes debris and secretes PDGF, TGF-beta, VEGF and fibroblast growth factors that drive fibroblast proliferation, collagen synthesis and angiogenesis, so its loss impairs repair. Neutrophil depletion does not stop a clean wound from healing because their main role is clearing bacteria. Lymphocytes and mast cells modulate healing but are not essential. Eosinophils have no central role in normal skin repair.',
    },
    {
      id: 'q3',
      question: 'A 45-year-old woman is planning to return to work as a market trader carrying heavy loads after an elective midline laparotomy. At six weeks, approximately what proportion of the strength of unwounded fascia does her wound have, and what is the main determinant of later gain?',
      options: [
        'About 10%; gain comes from further collagen deposition',
        'About 50%; gain comes mainly from collagen cross-linking and reorganisation',
        'About 80%; no further gain occurs after this point',
        'About 100%; the fascia is fully healed',
        'About 20%; gain comes from fibrin deposition',
      ],
      correctAnswer: 1,
      explanation: 'Wounds have roughly 50% of the strength of unwounded tissue at about six weeks and approach 80% by three months. Collagen content plateaus at about three weeks, so the later gain comes from cross-linking, type III to type I replacement and alignment of fibres rather than more collagen. Ten to twenty percent corresponds to the second and third weeks. Eighty percent is reached at about three months, and full strength is never regained. Fibrin contributes only in the first days.',
    },
    {
      id: 'q4',
      question: 'A 30-year-old farmer presents 5 hours after a hoe injury to the leg. The wound is 8 cm long, contaminated with soil and manure, with crushed, dusky muscle at its base. What is the most appropriate management of the wound?',
      options: [
        'Primary closure because he presented within the golden period of 6 hours',
        'Primary closure over a drain with prolonged antibiotics',
        'Thorough debridement, leave open, and plan delayed primary closure at about 3–5 days',
        'Immediate split-thickness skin grafting after washout',
        'Dressings alone, allowing healing by secondary intention over the following months',
      ],
      correctAnswer: 2,
      explanation: 'A crushed, soil-contaminated wound with devitalised muscle is unsafe to close at any time, so the golden period is irrelevant. It should be debrided, irrigated, left open and reassessed, with delayed primary closure at about 3–5 days once clean. Primary closure, with or without a drain, traps bacteria and dead tissue. A graft on an unprepared, contaminated bed will fail. Secondary intention across a leg wound of this size is slow and leaves a poor scar when closure is achievable.',
    },
    {
      id: 'q5',
      question: 'A 7-year-old girl had a dog bite laceration of the cheek 14 hours ago. The wound is clean-edged after irrigation, with no tissue loss. Her immunisations are up to date and rabies post-exposure prophylaxis has been arranged. What is the most appropriate wound management?',
      options: [
        'Leave open for delayed primary closure at five days',
        'Allow healing by secondary intention',
        'Debride and apply a full-thickness skin graft',
        'Leave open and close at three weeks after scar maturation',
        'Thorough irrigation and debridement, then primary closure',
      ],
      correctAnswer: 4,
      explanation: 'Facial dog bites are usually closed primarily after thorough irrigation and minimal debridement, even many hours after injury, because the rich facial blood supply lowers the infection risk and leaving the wound open gives a poor cosmetic result. Delayed primary closure suits contaminated limb bites and late hand bites. Secondary intention on the cheek causes contraction and distortion. A graft is unnecessary without tissue loss. Waiting three weeks makes no biological sense and is not a recognised strategy.',
    },
    {
      id: 'q6',
      question: 'A 28-year-old motorcyclist arrives with a Gustilo type IIIB open tibial fracture. Theatre access is limited and the team asks which time point is most strongly associated with the risk of deep infection and should be achieved first. What is the most appropriate answer?',
      options: [
        'Definitive soft tissue cover within 7 days',
        'Intravenous antibiotics as soon as possible, ideally within 1 hour of injury',
        'Internal fixation within 24 hours',
        'Wound swab culture before any antibiotic is given',
        'Free flap cover within 6 hours',
      ],
      correctAnswer: 1,
      explanation: 'Early antibiotic administration, ideally within an hour of injury, is the first and one of the most important time-critical steps in open fracture care; delay is strongly associated with deep infection. Debridement then follows within 12–24 hours, and definitive cover within about 72 hours, not seven days. Free flap cover within six hours is neither realistic nor required. Fixation timing matters but follows debridement. Swabbing before antibiotics adds nothing useful and delays treatment.',
    },
    {
      id: 'q7',
      question: 'A 40-year-old man is to have free flap reconstruction of an open lower leg fracture after debridement. Based on the landmark work of Godina, within what time from injury should definitive cover ideally be achieved?',
      options: [
        'Within 6 hours',
        'Within 24 hours',
        'Within 72 hours',
        'Between 2 and 6 weeks',
        'After 3 months, once the fracture has united',
      ],
      correctAnswer: 2,
      explanation: 'Godina (1986) showed that free flaps done within 72 hours of injury had lower failure and infection rates and shorter hospital stays than those in the subacute period, and current guidance aims for definitive cover within about 72 hours. Six or 24 hours is not required and may precede adequate debridement. Cover in the subacute period of Godina (72 hours to 3 months), which includes two to six weeks, was associated with more flap failure and infection. Waiting for union leaves bone and metalwork exposed and is unacceptable.',
    },
    {
      id: 'q8',
      question: 'A 35-year-old woman had excision of a naevus from the upper eyelid with fine non-absorbable sutures. On which day are the sutures most appropriately removed?',
      options: [
        'Days 3–5',
        'Days 7–10',
        'Days 10–14',
        'Day 14',
        'Days 14–21',
      ],
      correctAnswer: 0,
      explanation: 'Eyelid skin is thin, well vascularised and under little tension, so it heals fast and shows suture marks early; sutures are removed at about 3–5 days. Seven to ten days is the scalp figure, ten to fourteen days the trunk and upper limb, fourteen days the lower limb, and fourteen to twenty-one days the palms, soles and joints. Leaving eyelid sutures for a week or more risks epithelialised tracks and railroad scars.',
    },
    {
      id: 'q9',
      question: 'A 60-year-old diabetic woman on long-term prednisolone had a 10 cm laceration on the shin sutured. When should her sutures be removed?',
      options: [
        'At day 5, to reduce suture marks',
        'At day 7, as for most limb wounds',
        'At day 10, the standard time for the upper limb',
        'At 14 days or later, with removal of alternate sutures first and taping afterwards',
        'Never; non-absorbable sutures should be left to extrude',
      ],
      correctAnswer: 3,
      explanation: 'Lower-limb sutures are normally removed at about 14 days, and diabetes, steroids and age slow the gain in strength, so removal should be at least this late, often staged with alternate sutures first and supported by tapes. Removal at five, seven or ten days risks dehiscence in a slow-healing, tension-bearing wound. Leaving non-absorbable sutures indefinitely causes infection of the suture tracks and railroad scarring.',
    },
    {
      id: 'q10',
      question: 'A 50-year-old man has a split-thickness skin graft to a leg wound. At what period after grafting does the graft survive mainly by absorbing plasma-like fluid from the bed?',
      options: [
        'Days 3–5',
        'Days 5–7',
        'Weeks 2–4',
        'Months 3–6',
        'The first 48 hours',
      ],
      correctAnswer: 4,
      explanation: 'Plasmatic imbibition sustains the graft by diffusion of fluid from the bed during the first 48 hours. Inosculation, the end-to-end linking of graft and bed capillaries, follows at about 48–72 hours, and revascularisation by new vessel ingrowth is established from about day 3–5. Weeks two to four mark the start of reinnervation. By three to six months the graft is mature, and imbibition plays no role.',
    },
    {
      id: 'q11',
      question: 'A 22-year-old man has a split-thickness skin graft to a forearm defect. On the second postoperative day he has a fever, the dressing smells and there is green strike-through. What is the most appropriate next step?',
      options: [
        'Leave the dressing undisturbed until the planned inspection at day 7',
        'Take down the dressing now, inspect the graft and treat any infection or collection',
        'Start oral antibiotics and review at day 5 without disturbing the graft',
        'Return to theatre to remove the graft and regraft immediately',
        'Apply a further layer of dressing over the existing one',
      ],
      correctAnswer: 1,
      explanation: 'Fever, smell and strike-through on the second day suggest infection or a collection under the graft, which destroys it within the critical first 3–5 days. The dressing must be taken down early, the graft inspected, collections evacuated and infection treated, often with topical and systemic agents guided by culture. Waiting until day five or seven risks complete graft loss. Antibiotics alone without inspection miss collections. Immediate regrafting onto an infected bed would fail.',
    },
    {
      id: 'q12',
      question: 'A 9-year-old boy with a burn of the dorsum of the hand is to have reconstruction. The surgeon chooses a full-thickness graft rather than a thin split-thickness graft over the hand. What is the main time-related reason?',
      options: [
        'Full-thickness grafts take faster because they are thicker',
        'Full-thickness grafts show less primary contraction',
        'Full-thickness grafts show less secondary contraction during the following months',
        'Full-thickness grafts do not need inspection in the first week',
        'Full-thickness donor sites heal by epithelialisation within 7 days',
      ],
      correctAnswer: 2,
      explanation: 'Secondary contraction, the shrinkage of a healed graft and its bed over the following weeks and months, is greatest in thin split-thickness grafts and least in full-thickness grafts, which matters over mobile areas such as the hand. Primary contraction, immediate recoil from elastin, is actually greatest in full-thickness grafts. Thicker grafts revascularise less readily, not faster. All grafts need timely inspection. Full-thickness donor sites must be closed directly because no appendages remain.',
    },
    {
      id: 'q13',
      question: 'A free anterolateral thigh flap was used to reconstruct a scalp defect. Twenty hours after surgery the nurse reports that the flap is purple, swollen and tense, with very brisk capillary refill, and pinprick produces dark blood. What is the most appropriate next step?',
      options: [
        'Immediate return to theatre for exploration of the anastomosis',
        'Observation with hourly monitoring until 72 hours',
        'Elevate the head and review in the morning',
        'Start an oral anticoagulant and recheck in 24 hours',
        'Wait for demarcation and debride the flap after 2 weeks',
      ],
      correctAnswer: 0,
      explanation: 'A purple, tense flap with brisk refill and dark bleeding indicates venous congestion, the commonest cause of early free flap failure. Most failures occur in the first 48–72 hours and salvage rates fall with every hour, so immediate re-exploration is needed. Observation, elevation or overnight review waste time. Oral anticoagulation does not correct a thrombosed vein. Waiting for demarcation accepts flap loss that could have been salvaged.',
    },
    {
      id: 'q14',
      question: 'A 26-year-old man had a groin flap to cover a dorsal hand defect. On what timescale is division of the pedicle usually planned?',
      options: [
        'At 48–72 hours, once inosculation has occurred',
        'At 5–7 days, once the skin has sealed',
        'At 6 months, once the scar is mature',
        'At 2–3 weeks, once the flap has gained blood supply from its new bed',
        'At 12 weeks, once the wound has 80% of its strength',
      ],
      correctAnswer: 3,
      explanation: 'Pedicled flaps such as groin, cross-finger and cross-leg flaps are usually divided at about 2–3 weeks, when the flap has developed enough blood supply from the recipient bed; a clamp test can confirm readiness. Forty-eight to seventy-two hours describes graft inosculation, not flap independence. Five to seven days is too early. Waiting six months or twelve weeks keeps the hand tethered to the groin, causing stiffness, with no benefit.',
    },
    {
      id: 'q15',
      question: 'A 32-year-old woman sustains a flame burn of the forearm. On admission the depth appears mixed. When is the depth best reassessed to decide on surgery?',
      options: [
        'Within the first 6 hours, before oedema develops',
        'At about 48–72 hours, when the zone of stasis has declared itself',
        'At 3 weeks, when the burn has healed or not',
        'At 6 weeks, when granulation is established',
        'Depth never changes, so a single assessment is sufficient',
      ],
      correctAnswer: 1,
      explanation: 'Burn depth evolves over the first 48–72 hours as the zone of stasis either recovers or progresses to necrosis depending on resuscitation, infection and oedema, so depth should be reassessed then. Assessment in the first hours is only an estimate. Waiting three or six weeks to decide misses the window for early excision and increases hypertrophic scarring. The statement that depth never changes is wrong and leads to under-treatment.',
    },
    {
      id: 'q16',
      question: 'A 14-year-old girl has a scald of the chest treated with dressings. At day 18 it is still only partly healed with a mottled base and sluggish capillary refill. What is the most appropriate management?',
      options: [
        'Continue dressings until healed, however long it takes',
        'Apply pressure garments now over the unhealed areas',
        'Start intralesional triamcinolone to prevent hypertrophic scarring',
        'Defer surgery until the scar matures at 12 months',
        'Excision of the unhealed deep areas and split-thickness skin grafting',
      ],
      correctAnswer: 4,
      explanation: 'This is a deep partial-thickness burn that will not heal within about three weeks, and the risk of hypertrophic scarring rises sharply beyond this point (about three-quarters of sites healing after 21 days scar). Excision and grafting shortens healing and reduces scarring. Continuing dressings indefinitely accepts a high risk of hypertrophic scars and contracture. Pressure garments and steroid injections are used after healing, not on open wounds. Waiting a year is for scar revision, not unhealed burns.',
    },
    {
      id: 'q17',
      question: 'A 70 kg man with a 40% total body surface area flame burn arrives 4 hours after injury, having received no fluid. Using the ATLS 10th edition rate of 2 mL/kg/% TBSA for an adult thermal burn, how should the first half of the 24-hour volume be given?',
      options: [
        '2,800 mL over the next 8 hours',
        '2,800 mL over the next 4 hours',
        '5,600 mL over the next 24 hours at a constant rate',
        '5,600 mL over the next 4 hours',
        '2,800 mL over the next 16 hours',
      ],
      correctAnswer: 1,
      explanation: 'The 24-hour volume is 2 x 70 x 40, which is 5,600 mL; half (2,800 mL) is due in the first 8 hours timed from the burn, not from arrival. Four hours have already passed, so the 2,800 mL must be given over the remaining 4 hours, then titrated to urine output. Giving it over 8 or 16 hours ignores the time already lost. A constant 24-hour rate under-resuscitates early. 5,600 mL over 4 hours is the historical Parkland 4 mL figure, now replaced for adult thermal burns.',
    },
    {
      id: 'q18',
      question: 'A 55-year-old woman with a venous leg ulcer has had good compression for 4 weeks. The ulcer area has fallen from 20 cm² to 17 cm². Her ankle–brachial pressure index is 1.0. What is the best interpretation and action?',
      options: [
        'Healing is on track; continue the same treatment for another 3 months',
        'The ulcer has failed to heal; amputate',
        'Compression has failed; stop it permanently',
        'Healing by 24 weeks is unlikely; reassess the diagnosis, adherence, infection and reflux, and change the plan',
        'Immediate wide excision for presumed malignancy',
      ],
      correctAnswer: 3,
      explanation: 'A 15% area reduction at four weeks is well below the roughly 40% threshold that predicts healing of a venous ulcer by 24 weeks (Kantor and Margolis). The plan should change: confirm the diagnosis, check adherence and bandaging, treat infection and consider superficial venous ablation. Continuing unchanged wastes months. Stopping compression removes the treatment of the cause. Amputation and wide excision are not indicated without other features; biopsy is reserved for atypical or 12-week non-healing ulcers.',
    },
    {
      id: 'q19',
      question: 'A 58-year-old man with diabetes has a plantar forefoot ulcer offloaded in a total contact cast. Over 4 weeks the area has reduced by 25%. There is no clinical infection. According to Sheehan and colleagues, what does this predict?',
      options: [
        'Healing is unlikely within 12 weeks on the current plan',
        'Healing is certain within 12 weeks',
        'The ulcer is malignant and needs biopsy today',
        'Osteomyelitis is confirmed',
        'Offloading can now be stopped',
      ],
      correctAnswer: 0,
      explanation: 'Sheehan and colleagues showed that diabetic foot ulcers with less than about 50% area reduction at four weeks are unlikely to heal by 12 weeks despite good care, so the plan should be reviewed: perfusion, occult infection or osteomyelitis, adherence to offloading and adjunctive therapies. Slow healing does not confirm osteomyelitis or malignancy, though both should be considered. Healing cannot be called certain. Stopping offloading would make healing even less likely.',
    },
    {
      id: 'q20',
      question: 'A 62-year-old man has had an ulcer within an old childhood flame burn scar on his leg for 8 months, dressed by a nurse at a health centre. The edge has become raised and everted and it bleeds easily. What is the most appropriate next step?',
      options: [
        'Change to a silver dressing for two weeks',
        'Wait until 12 weeks of specialist treatment before biopsy',
        'Biopsy of the edge and base now',
        'Apply a split-thickness skin graft',
        'Start intralesional triamcinolone injections',
      ],
      correctAnswer: 2,
      explanation: 'A chronic ulcer in an old burn scar with a raised, everted, bleeding edge suggests Marjolin\'s ulcer, squamous cell carcinoma arising after a long latency. Atypical features call for immediate biopsy of the edge and base; the twelve-week rule is the latest point for biopsy, not the earliest. An antimicrobial dressing treats bacterial burden, not cancer. Grafting over an undiagnosed malignancy is dangerous. Steroid injection is for hypertrophic scars and keloids.',
    },
    {
      id: 'q21',
      question: 'A 24-year-old woman with a healed caesarean section wound four months ago complains that the scar is red, raised and itchy but confined to the incision. She asks for surgical revision now. What is the most appropriate advice?',
      options: [
        'Immediate excision and resuturing, because early revision gives the best result',
        'Excision followed by radiotherapy',
        'No treatment is possible; the scar is permanent',
        'Laser resurfacing now as definitive treatment',
        'Silicone and massage, with review; elective revision only after maturation at about 12 months or more',
      ],
      correctAnswer: 4,
      explanation: 'A red, raised, itchy scar within the incision at four months is an immature or hypertrophic scar, which often improves with time, silicone and massage, and intralesional steroid if needed. Elective revision is deferred until maturity, at least 12 months. Early excision of an immature scar risks a worse result. Radiotherapy after excision is a keloid strategy. Saying nothing can be done is wrong. Laser may have a role but is not the definitive first step.',
    },
    {
      id: 'q22',
      question: 'A 6-year-old boy has a burn scar contracture of the lower eyelid, 3 months after healing, with ectropion and corneal exposure. The parents were told to wait a year for the scar to mature. What is the most appropriate management?',
      options: [
        'Wait 12–18 months for the scar to mature, with lubricants',
        'Pressure garment to the face for six months before deciding',
        'Intralesional triamcinolone injections at 4–6 week intervals',
        'Early release of the contracture with a full-thickness graft',
        'Silicone gel alone until maturation',
      ],
      correctAnswer: 3,
      explanation: 'The rule to defer revision until scar maturity does not apply to functional contractures. Ectropion with corneal exposure threatens the eye and needs early release, usually with a full-thickness graft, which resists secondary contraction. Waiting a year risks exposure keratopathy and corneal ulceration. Pressure garments, steroid injections and silicone may help scar quality but cannot correct an established contracture threatening the cornea.',
    },
    {
      id: 'q23',
      question: 'A 30-year-old woman has an earlobe keloid excised. The surgeon plans adjuvant treatment to reduce recurrence. Which timing is most appropriate?',
      options: [
        'Radiotherapy started within about 24–72 hours of excision',
        'Radiotherapy started at 6 months if the keloid recurs',
        'Intralesional steroid only after the keloid has fully recurred',
        'No adjuvant treatment until 12 months have passed',
        'Pressure therapy started only at 6 months',
      ],
      correctAnswer: 0,
      explanation: 'Keloids recur frequently after excision alone. Adjuvant radiotherapy is most effective when given early, usually within the first 24–72 hours after excision, while fibroblasts are proliferating; postoperative steroid injections or earlobe pressure clips are alternatives started early. Waiting for recurrence or for twelve months allows the keloid to re-form. Pressure started at six months is too late to influence the early fibroblast response. Specialist radiotherapy protocols vary.',
    },
    {
      id: 'q24',
      question: 'A 40-year-old man undergoes a 5-hour elective reconstruction with cefazolin prophylaxis. According to standard guidance, which of the following is the most appropriate prophylaxis schedule?',
      options: [
        'First dose at the end of surgery and continued for 5 days',
        'First dose 3 hours before incision, with no redosing',
        'First dose within 60 minutes before incision, redosed at about 4 hours, stopped within 24 hours',
        'First dose 30 minutes after incision and continued until drains are removed',
        'First dose on the ward the night before, then oral antibiotics for a week',
      ],
      correctAnswer: 2,
      explanation: 'Prophylactic antibiotics must be in the tissues at incision and maintained until closure, so cefazolin is given within 60 minutes before incision and redosed at about four hours in long cases or after major blood loss. Prophylaxis beyond 24 hours does not reduce infection and promotes resistance. A dose after incision, at the end of surgery or more than two hours before incision is associated with higher infection rates, and the night-before dose is far too early.',
    },
    {
      id: 'q25',
      question: 'A 38-year-old farmer from southern Nigeria has a painless, undermined ulcer on the forearm confirmed as Buruli ulcer by PCR. After 4 weeks of rifampicin and clarithromycin the ulcer is slightly larger. What is the most appropriate action?',
      options: [
        'Stop antibiotics and perform wide excision immediately',
        'Continue the full 8-week antibiotic course, recognising a possible paradoxical reaction, and reassess before surgery',
        'Switch to topical antibiotics only',
        'Stop treatment as the organism is resistant',
        'Amputate the limb to prevent spread',
      ],
      correctAnswer: 1,
      explanation: 'WHO recommends eight weeks of rifampicin with clarithromycin for Buruli ulcer. Lesions can enlarge or new lesions appear during or after treatment as a paradoxical immune reaction, which does not indicate failure. The course should be completed and the wound reassessed; surgery such as debridement or grafting is planned once the antibiotics have had time to act. Stopping early, assuming resistance, or switching to topical agents risks relapse. Amputation is never the response to a slowly responding ulcer.',
    },
  ],
};

export default article;
