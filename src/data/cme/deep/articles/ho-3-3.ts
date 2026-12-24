import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Wound Closure Techniques: Principles, Materials and Practice`,

  overview: `Closing a wound is one of the first procedures a house officer is trusted to perform alone, and one of the most frequently performed procedures in any accident and emergency department. On a busy night at a Nigerian teaching hospital the intern will repair scalp lacerations after road traffic crashes, facial wounds from assaults and falls, hand wounds from machetes and broken glass, dog bites, and the skin of laparotomy incisions at the end of an emergency list. Each of these closures determines whether the patient heals quickly with a fine scar, or returns with infection, dehiscence, a stiff hand, a notched lip, a hypertrophic scar or a keloid that will trouble them for life.

Good closure is not a matter of manual dexterity alone. Most poor results come from decisions made before the first stitch: closing a wound that should have been left open, failing to clean or debride it, missing a divided tendon, nerve or duct, closing under tension, choosing the wrong suture, or removing sutures at the wrong time. This lecture therefore treats wound closure as a sequence of clinical judgements followed by a technical act. It begins with the goals of closure and the biology that underlies them: skin anatomy, tension lines and the time course of wound strength. It then covers assessment and classification of the wound, the timing of closure (primary, delayed primary, secondary and tertiary intention), and the reconstructive ladder. Because a wound that cannot be closed today must be prepared for closure tomorrow, the TIME framework of wound bed preparation (Tissue management, Infection control, Moisture balance, Epithelial or Edge advancement) is explained as the bridge between the open wound and its eventual closure.

The technical half covers local anaesthesia and safe doses, cleansing and debridement, instruments and needles, suture materials and sizes, and each of the standard suture techniques with its indications. It then describes the alternatives to sutures (staples, tissue adhesive, adhesive strips and negative pressure wound therapy), the closure of special areas such as the lip, eyelid, ear, scalp and hand, and the management of bites and contaminated wounds, including tetanus and rabies prophylaxis. The lecture ends with aftercare, suture removal, complications such as infection, dehiscence and keloid formation, special groups, and practice where instruments, sutures and electricity are limited.

By the end, a house officer should be able to look at any acute wound and decide whether it should be closed now, later or never; choose the anaesthetic, the suture and the technique; perform a layered, tension-free, everted closure; and know which wounds must be referred to a plastic, hand or maxillofacial surgeon.`,

  learningObjectives: [
    `State the goals of wound closure and relate them to skin anatomy, relaxed skin tension lines and the time course of wound tensile strength`,
    `Assess and classify an acute wound by mechanism, contamination (CDC classes I–IV), tissue loss and injury to deep structures, and decide between primary, delayed primary and secondary closure`,
    `Apply the TIME framework (Tissue management, Infection control, Moisture balance, Epithelial or Edge advancement) to prepare an open wound for delayed closure or grafting`,
    `Calculate safe maximum doses of lidocaine and bupivacaine, with and without adrenaline, and perform infiltration and digital nerve blocks safely`,
    `Select suture material, size and needle for skin, subcutaneous tissue, fascia, mucosa and special sites, explaining absorbable versus non-absorbable and monofilament versus braided choices`,
    `Perform and justify simple interrupted, running, vertical and horizontal mattress, half-buried corner, deep dermal and subcuticular sutures, and manage dog ears`,
    `Choose appropriately between sutures, staples, tissue adhesive, adhesive strips and negative pressure wound therapy`,
    `Manage bites and contaminated wounds, including antibiotic, tetanus and rabies prophylaxis, and recognise wounds that require specialist referral`,
    `Plan suture removal by body region, give scar advice, and recognise and treat infection, dehiscence, hypertrophic scars and keloids`,
  ],

  sections: [
    {
      title: `Goals and principles of wound closure`,
      content: `The purpose of closing a wound is to restore the barrier function of the skin as quickly as possible, with the least risk of infection and the best functional and aesthetic result. Closure converts an open wound, which must heal by granulation, contraction and epithelialisation over weeks, into an apposed wound that heals by primary intention in days.

The classical principles of wound closure, which apply to every technique, are the following:

- **Clean, viable tissue:** close only wounds that are free of gross contamination, foreign bodies and dead tissue. A beautifully sutured wound over retained gravel or necrotic muscle will become infected.
- **Haemostasis:** a haematoma separates the edges, provides a culture medium for bacteria and raises the tension in the closure.
- **Obliteration of dead space:** potential spaces fill with serum and blood. Close deep layers accurately, and use a drain when dead space cannot be closed.
- **Tension-free apposition:** tension compresses the capillaries of the dermis, causing ischaemia of the wound edge, necrosis, dehiscence and widened scars.
- **Eversion of the skin edges:** a slightly everted closure flattens as the scar contracts; an inverted closure heals as a depressed, shadowed line.
- **Layer-by-layer repair:** each tissue is closed to its counterpart (fascia to fascia, dermis to dermis, mucosa to mucosa), and landmarks such as the vermilion border, eyelid margin and hairline are aligned first.
- **Atraumatic technique:** handle the skin with skin hooks or fine toothed forceps on the dermis, never by crushing the epidermis, and use the finest suture that will hold the tissue.
- **Appropriate timing and aftercare:** remove sutures before they leave permanent marks, but not before the wound has enough strength to hold.

These principles were described by Halsted in the late nineteenth century and remain the foundation of modern surgical technique. They are easy to state and frequently broken, usually because the operator is in a hurry.`,
      subsections: [
        {
          title: `Primary intention versus open healing`,
          content: `A wound closed by primary intention heals with minimal granulation tissue, little contraction and a narrow scar, usually within 1–2 weeks. A wound left open heals by secondary intention: the defect fills with granulation tissue, myofibroblasts contract the wound, and epithelium migrates from the edges and from any surviving skin appendages. Secondary healing takes weeks to months, produces a wider scar, and causes contracture when it occurs across joints, around the eyelids or mouth, or in the hand.

Closure is therefore preferred whenever it is safe. It is not safe when the wound is heavily contaminated, when it has been open too long in a high-risk site, when it contains dead tissue that cannot be excised, when the patient has a high-risk bite, or when closure would require tension that the tissues cannot tolerate. In those cases the wound is left open, prepared, and closed later or allowed to heal secondarily.`,
        },
        {
          title: `Tension and how to relieve it`,
          content: `Tension in a closure arises from tissue loss, from swelling, and from closure across the natural tension lines of the skin. Signs that a closure is too tight include blanching of the edges after the sutures are tied, sutures cutting through the skin, and a wound that gapes as soon as the sutures are cut.

Tension is relieved in a stepwise way:

1. Close the deep dermis with buried absorbable sutures so that the skin sutures carry little load.
2. Undermine the wound edges in the correct plane (subdermal fat on the face and limbs, above the galea or below it on the scalp, above the deep fascia on the trunk), usually for a distance roughly equal to the width of the gap.
3. Use half-buried or mattress sutures to spread the load.
4. If the wound still cannot be closed without blanching, do not force it: apply a skin graft, use a local flap, or leave it open for delayed closure. These options are the rungs of the reconstructive ladder.`,
        },
      ],
    },
    {
      title: `Skin anatomy, tension lines and wound strength`,
      content: `The skin has two layers. The **epidermis** is a stratified squamous epithelium, 0.05–1.5 mm thick, with no blood vessels; it is the barrier layer and regenerates from basal cells and from the epithelium of hair follicles and sweat glands. The **dermis** is a dense collagen and elastin layer containing blood vessels, lymphatics, nerves and skin appendages. The dermis is the strength layer of the skin and the layer that holds sutures. Beneath it, the **subcutaneous fat** holds sutures poorly, and stitches placed in fat alone serve only to close dead space.

Skin thickness varies greatly: it is thinnest on the eyelids and thickest on the back, palms and soles. Fine sutures (6-0) suit thin facial skin; thick back skin needs stronger buried sutures and longer support because it is under constant tension.

The dermal blood supply comes from the subdermal plexus, which is why undermining is done below this plexus, in the fat, and why sutures tied too tightly strangle the wound edge.`,
      subsections: [
        {
          title: `Relaxed skin tension lines`,
          content: `Langer described lines of cleavage in cadaver skin in 1861. In living patients the more useful lines are the **relaxed skin tension lines** (RSTLs), described by Borges, which run perpendicular to the direction of pull of the underlying muscles and correspond to the natural wrinkles of the face and the creases over joints.

Incisions and lacerations that run parallel to the RSTLs gape little, close with little tension, and heal with fine scars. Those that cross the lines at right angles gape widely and are more likely to become broad or hypertrophic. On the face, the RSTLs run horizontally across the forehead, radially around the eyes (crow's feet), and along the nasolabial and labiomental folds. On the trunk they run roughly horizontally, and on the limbs they run around the circumference.

You cannot change the direction of a traumatic laceration, but you can align it accurately, avoid extending it across the lines when you debride, and recognise in advance which wounds are likely to scar badly. Planned incisions, such as those for excising a lesion, should be placed in or parallel to the RSTLs with an ellipse about three times as long as it is wide.`,
        },
        {
          title: `The time course of wound strength`,
          content: `Wound healing passes through overlapping phases of haemostasis, inflammation (days 1–4 approximately), proliferation (from about day 3 to week 3) and remodelling (from week 3 to 12–18 months). For closure, the key fact is how little strength a wound has in the first weeks.

| Time after closure | Approximate tensile strength of the wound (percentage of intact skin) |
|---|---|
| First week | Very low; the closure depends almost entirely on the sutures |
| About 3 weeks | About 20% |
| About 3 months | About 50–80%, depending on site and source |
| Maximum | About 80%; a scar never regains the full strength of unwounded skin |

These figures explain several practical rules. Skin sutures removed at a week leave a wound that is held together by fibrin, early collagen and the buried dermal sutures, so wounds under tension need buried support or adhesive strips after removal. Fascial closure of the abdomen must use a slowly absorbed or non-absorbable suture, because fascia needs support for many weeks. And patients should avoid heavy strain on a repaired wound for about six weeks.`,
        },
      ],
    },
    {
      title: `Assessment of the wound before closure`,
      content: `The decision to close begins with a history and examination, not with the suture tray.

**History:** mechanism of injury (sharp, blunt, crush, bite, burn, high-pressure injection, missile), time since injury, place of injury (kitchen, farm, roadside, abattoir, sewage), possible foreign bodies (glass, wood, gravel), and in the case of bites the species and the animal's status. Ask about hand dominance and occupation in hand injuries. Record tetanus immunisation history, allergies (particularly to local anaesthetic, antibiotics and adhesive dressings), drugs (anticoagulants, steroids, immunosuppressants), and conditions that impair healing: diabetes, HIV infection, sickle cell disease, malnutrition, smoking, renal failure and previous radiotherapy. Ask about a personal or family history of keloids, which is common in our population.

**Examination:** describe the site, length, depth, shape and edges of the wound; whether there is tissue loss; contamination; viability of the edges and of any flaps; and the state of the surrounding skin. Before any local anaesthetic is given, examine and record the distal circulation, sensation and movement. Once a digit has been anaesthetised you can no longer test the digital nerves, and medicolegally a deficit found after the repair will be blamed on the repair.

**Explore the wound** under good light, with haemostasis and adequate anaesthesia, through its full range of motion. A tendon cut with the fingers flexed will lie proximal to the skin wound when the fingers are extended.`,
      subsections: [
        {
          title: `Structures you must not miss`,
          content: `| Region | Structures at risk | What to check before closing |
|---|---|---|
| Face | Facial nerve branches, parotid duct, lacrimal canaliculi | Facial movement in all five territories; clear saliva from the duct; medial eyelid wounds probed for canalicular injury |
| Eyelid | Levator, globe, lid margin | Visual acuity, globe integrity, full-thickness lid injury, fat in the wound (orbital septum breached) |
| Neck | Major vessels, airway, oesophagus | Any wound breaching platysma is not closed in the emergency room |
| Hand and wrist | Flexor and extensor tendons, digital nerves and arteries, joints | Each tendon tested separately; two-point discrimination; capillary refill; wound over a knuckle (fight bite) |
| Limbs | Major arteries and nerves, compartments, fractures | Distal pulses, X-ray for fracture and radio-opaque foreign body |
| Scalp | Skull fracture, galea | Palpate the vault through the wound; neurological assessment |
| Trunk | Pleura, peritoneum | Penetrating wounds are explored formally, not sutured blind |

X-ray any wound caused by glass, metal or gravel. Most glass fragments over about 2 mm are visible on plain films; wood and plastic are often not, and ultrasound is more useful for them.`,
        },
        {
          title: `When to refer rather than repair`,
          content: `A house officer should refer, or call a senior, for the following wounds rather than attempt definitive closure:

- Wounds involving tendons, nerves, major vessels, joints or the parotid duct.
- Full-thickness lip wounds crossing the vermilion, eyelid margin wounds, and wounds with tissue loss on the nose or ear.
- Wounds with significant tissue loss that cannot be closed without tension.
- Degloving injuries and wounds with flaps of doubtful viability.
- High-pressure injection injuries of the hand, which look trivial but need urgent surgical decompression.
- Penetrating wounds of the neck, chest, abdomen or perineum.
- Complex facial wounds in children who will not tolerate repair under local anaesthesia.
- Wounds in patients with a history of keloids in a high-risk site, where scar prevention needs to be planned from the start.`,
        },
        {
          title: `Tidy and untidy wounds`,
          content: `Several classifications are used together. None of them alone tells you whether to close, but together they describe the risk of infection and the likely need for debridement.

The **tidy versus untidy** classification, widely used in plastic and hand surgery, is the most practical at the bedside:

| Feature | Tidy wound | Untidy wound |
|---|---|---|
| Mechanism | Sharp object such as a knife or glass | Crush, avulsion, burst, bite, missile, machinery |
| Edges | Clean cut, viable | Ragged, contused, devitalised |
| Contamination | Minimal | Often heavy |
| Tissue loss | Little or none | Frequent |
| Deep structures | Cleanly divided, can be repaired primarily | Crushed or avulsed, often need staged repair |
| Usual management | Primary closure after cleansing | Debridement; closure delayed or achieved by grafts or flaps |`,
        },
        {
          title: `CDC surgical wound classes`,
          content: `The Centers for Disease Control and Prevention (CDC) classification, based on the work of Cruse and Foord and later the Mangram guideline, describes surgical wounds by the degree of contamination. It is used for antibiotic prophylaxis decisions and for comparing surgical site infection rates.

| Class | Name | Definition | Example |
|---|---|---|---|
| I | Clean | Uninfected wound; no inflammation; respiratory, alimentary, genital and urinary tracts not entered | Hernia repair, thyroidectomy |
| II | Clean-contaminated | A hollow viscus entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective bowel resection |
| III | Contaminated | Open, fresh accidental wounds; major breaks in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Fresh traumatic laceration, bowel spill |
| IV | Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Faecal peritonitis, abscess, neglected wound |

Note that under the strict CDC definition an operation in which acute non-purulent inflammation is found (for example an inflamed but unperforated appendix) is class III, and many texts nevertheless list appendicectomy as clean-contaminated; examiners accept either if you state the definition you are using.

The infection risk rises with each class. Classic series quoted rates of roughly 1–2% for clean wounds and up to about 40% for dirty wounds when they were closed primarily, although modern rates depend heavily on technique and prophylaxis. Dirty wounds of the skin and subcutaneous tissue are generally left open for delayed primary closure or secondary healing.`,
        },
        {
          title: `The time since injury`,
          content: `The traditional teaching of a six-hour "golden period" for closure of traumatic wounds is not supported by consistent evidence. The risk of infection increases with time, but it is influenced far more by the site, the mechanism, the contamination and the adequacy of cleansing. Studies in emergency departments have not found a single time cut-off that reliably predicts infection.

A pragmatic approach used by many emergency and plastic surgery texts is:

- **Face and scalp:** because of their excellent blood supply, clean wounds can usually be closed primarily up to about 24 hours after injury, and sometimes later after thorough cleansing.
- **Trunk and limbs:** clean wounds are usually closed primarily within about 12 hours; after that, decide on the individual wound.
- **Hands, feet and bites:** closure decisions are more conservative because infection risk is higher.
- **Any contaminated, crushed or old wound:** clean, debride and consider delayed primary closure at 3–5 days.

Write the time of injury and the time of repair in the notes.`,
        },
      ],
    },
    {
      title: `Timing of closure and the reconstructive ladder`,
      content: `There are four ways a wound can be closed, and choosing between them is the single most important decision in wound closure.

| Method | When done | Indications | Example |
|---|---|---|---|
| Primary closure (first intention) | At the time of presentation or operation | Clean or clean-contaminated wounds without tissue loss or tension | Clean facial laceration, elective incision |
| Delayed primary closure (tertiary intention) | After 3–5 days of open management, before granulation tissue is established | Contaminated wounds, bites, wounds seen late, dirty surgical wounds | Laparotomy skin for faecal peritonitis, debrided machete wound |
| Secondary closure | After granulation tissue has formed, usually beyond about one week; the granulation and edges are trimmed and the wound closed | Wound that was left open and is now clean | Dehisced wound after infection has settled |
| Healing by secondary intention | Never closed; heals by granulation, contraction and epithelialisation | Small wounds, abscess cavities, concave areas, wounds where closure is impossible or unsafe | Drained abscess, pilonidal cavity |

Terms are used inconsistently in textbooks: some call delayed primary closure "tertiary intention" and some use secondary closure and delayed closure interchangeably. In an examination, define what you mean.`,
      subsections: [
        {
          title: `Delayed primary closure in practice`,
          content: `Delayed primary closure is the most underused technique in emergency surgery. The rationale is that a contaminated wound left open for a few days drains freely, resists infection because the wound bed has a rich blood supply and is exposed to oxygen, and can then be closed once the risk of infection has fallen.

The steps are:

1. Thorough irrigation and debridement of all dead and contaminated tissue.
2. Haemostasis, then a moist dressing (saline-soaked gauze or a non-adherent dressing with gauze), or negative pressure wound therapy where available.
3. Inspection at 48–72 hours. If needed, repeat the debridement.
4. Closure at about 3–5 days if the wound is clean, with no cellulitis, no slough and healthy red tissue. Sutures may be placed at the first operation and left untied, then tied at the delayed closure.
5. If the wound is not yet suitable, continue wound bed preparation and close later, graft it, or allow secondary healing.`,
        },
        {
          title: `The reconstructive ladder`,
          content: `When a wound cannot be closed directly, plastic surgeons work through the options in order of increasing complexity, although the modern view is to choose the rung that gives the best result rather than always starting at the bottom (the "reconstructive elevator").

1. Healing by secondary intention.
2. Primary closure, with undermining if needed.
3. Delayed primary closure.
4. Split-thickness skin graft.
5. Full-thickness skin graft.
6. Tissue expansion.
7. Local flaps (advancement, rotation, transposition).
8. Regional and pedicled flaps.
9. Free tissue transfer.

Negative pressure wound therapy is often added as an adjunct at several levels. For the house officer, the message is simple: never force a wound closed. A tight closure that dehisces leaves a larger, infected wound than the one you started with.`,
        },
      ],
    },
    {
      title: `Preparing the open wound: the TIME framework`,
      content: `When a wound cannot be closed at presentation, the work between now and closure is wound bed preparation. The most widely used structure for this is the **TIME framework**, published by Schultz and colleagues for the International Wound Bed Preparation Advisory Board in 2003 and revisited by Leaper and colleagues in 2012. TIME is an acronym for the four principles of modern wound care:

- **T: Tissue management.** Remove non-viable tissue (necrosis, slough, eschar) and foreign material, so that the wound bed is viable and vascular.
- **I: Infection control (and inflammation).** Reduce the bacterial burden and treat infection, so that inflammation can resolve.
- **M: Moisture balance.** Keep the wound moist but not wet: dry wounds stop epithelial migration, and very wet wounds macerate the edges and contain proteases that degrade growth factors.
- **E: Epithelial or Edge advancement.** Ensure that the edges are healthy and that epithelium is migrating; if the edge is not advancing despite correction of T, I and M, reassess the cause or move to a surgical solution.

For acute traumatic and surgical wounds, TIME is the checklist that decides when a wound is ready for delayed closure or grafting. A wound bed is ready when the tissue is viable and granulating, infection is controlled, exudate is manageable, and the edges are healthy. Later versions (TIMERS) add R for regeneration or repair of tissue and S for social and patient-related factors; these are useful additions for chronic wounds.`,
      subsections: [
        {
          title: `TIME applied to an acute wound`,
          content: `| Element | Problem in the wound | Clinical action | Goal before closure |
|---|---|---|---|
| Tissue management | Dead muscle, fat, skin edges, slough, foreign bodies | Surgical (sharp) debridement in theatre or at the bedside; repeat at 48–72 hours if needed | Bleeding, viable tissue throughout |
| Infection control | Cellulitis, pus, odour, contamination | Irrigation, drainage, systemic antibiotics for spreading infection, topical antiseptics such as dilute povidone-iodine where appropriate | No cellulitis, no pus, no odour; clinically low bacterial burden |
| Moisture balance | Desiccation of the bed, or heavy exudate macerating the edges | Moist saline or non-adherent dressings; absorbent dressings or negative pressure for heavy exudate | Moist, not wet; intact surrounding skin |
| Epithelial or Edge advancement | Rolled, undermined or static edges | Freshen the edges, debride undermined margins, treat oedema | Healthy edges suitable for suturing or for a graft to take |

The same framework guides the decision between closure and grafting: a clean, granulating bed with healthy edges that can be approximated without tension is closed; one that cannot be approximated is grafted. A graft on an unprepared bed fails, usually because of infection (particularly beta-haemolytic streptococci) or because of a poorly vascularised or sloughy base.`,
        },
        {
          title: `The biology behind each letter of TIME`,
          content: `Each letter of TIME targets a specific barrier to healing, and knowing the biology explains why the clinical actions work.

- **T, Tissue management:** necrotic tissue and slough are a physical barrier to granulation and epithelial migration, a nutrient source for bacteria and a reservoir of inflammatory debris. Debridement converts a "stuck" wound into an acute wound that can progress. Methods are surgical or sharp (fastest, the standard for acute traumatic wounds), autolytic (moist dressings such as hydrogels that let the body's own enzymes soften slough), enzymatic, mechanical (wet-to-dry gauze, which is non-selective and painful) and larval (maggot) therapy. In acute surgical practice, sharp debridement is the rule.
- **I, Infection control (and inflammation):** bacteria in a wound exist on a spectrum from contamination, through colonisation and local (critical colonisation) infection, to spreading and systemic infection. Bacteria and biofilm prolong the inflammatory phase, and neutrophil proteases degrade new matrix. A traditional quantitative threshold of about 10 to the power 5 organisms per gram of tissue was associated with graft failure and failed closure, but clinical judgement is used in practice. Treat spreading or systemic infection with systemic antibiotics; use topical antiseptics (such as iodine or silver preparations) for local bacterial burden, for a limited period, and repeat debridement to disrupt biofilm.
- **M, Moisture balance:** epithelial cells migrate across a moist surface but must burrow beneath a dry scab, which slows healing; this was shown by Winter in 1962. Too much exudate, however, macerates the surrounding skin, and chronic exudate is rich in matrix metalloproteinases that break down growth factors and new matrix. Choose the dressing by the exudate: hydrogels donate moisture to dry wounds; films and hydrocolloids retain it in lightly exuding wounds; alginates, hydrofibres and foams absorb heavy exudate; negative pressure removes it.
- **E, Epithelial or Edge advancement:** the edge is where healing is visible. Rolled (epibole), undermined, hyperkeratotic or callused edges do not advance. Measure the wound at each review: in chronic wounds, a reduction in area of less than about 40–50% after 4 weeks of good care predicts failure to heal and should prompt reassessment of T, I and M, biopsy of an atypical edge to exclude malignancy (a Marjolin ulcer), and consideration of a surgical solution such as grafting or a flap.

TIME is cyclical, not a one-off checklist: the wound is reassessed at every dressing change, and the letter that is failing is the one that needs attention. In the acute wounds that a house officer manages, the cycle is usually short, and the end point is delayed primary closure, grafting or a referral.`,
        },
        {
          title: `Debridement principles`,
          content: `Debridement is the most important part of tissue management. It is guided by the "four Cs" for muscle viability: colour, consistency, contractility and capacity to bleed. Dead muscle is dark, mushy, does not contract when pinched and does not bleed.

- Excise contused or ragged skin edges economically, back to bleeding dermis, but be conservative on the face, where tissue is precious and survives well.
- Remove all foreign material; pressure irrigation helps dislodge particles.
- Do not trim viable skin flaps on the face or hand; fix them back.
- Embedded grit must be removed within the first day, by scrubbing with a brush under anaesthesia, or it will leave a permanent "traumatic tattoo".
- Record what was removed and what was left, and plan a second look in heavily contaminated wounds.`,
        },
      ],
    },
    {
      title: `Anaesthesia, wound preparation and instruments`,
      content: `Nearly all simple wounds are repaired under local anaesthesia. The house officer must know the drugs, their concentrations and their maximum safe doses, because toxicity is preventable.

| Drug | Onset | Duration | Maximum dose without adrenaline | Maximum dose with adrenaline |
|---|---|---|---|---|
| Lidocaine (lignocaine) | 2–5 minutes | About 1–2 hours | 3 mg/kg (about 200 mg in an adult) | 7 mg/kg (about 500 mg in an adult) |
| Bupivacaine | 5–10 minutes | About 4–8 hours | 2 mg/kg (about 150 mg in an adult) | 2–2.5 mg/kg; adrenaline adds little to the maximum |

Concentrations are converted easily: a 1% solution contains 10 mg/mL and a 2% solution contains 20 mg/mL. A 70 kg adult may therefore receive up to about 21 mL of 1% plain lidocaine, or about 49 mL of 1% lidocaine with adrenaline (capped at 500 mg). In children, always calculate by weight before you draw up the drug. Recommendations vary slightly between formularies, so check the local reference.`,
      subsections: [
        {
          title: `Reducing the pain of infiltration`,
          content: `The injection is often the most painful part of a wound repair. Pain is reduced by the following measures:

- Use the finest needle available (27 or 30 gauge for the face, 25 gauge elsewhere).
- Inject through the wound edge into the dermis or subcutaneous tissue, not through intact skin.
- Inject slowly, and advance the needle into tissue that is already anaesthetised.
- Warm the solution to body temperature.
- Buffer lidocaine with sodium bicarbonate (commonly about 1 mL of 8.4% bicarbonate to 10 mL of lidocaine) where this is local practice; buffered solution should be used fresh.
- Use a regional block (digital, supraorbital, infraorbital, mental) for large wounds, because it needs less drug and does not distort the wound edges.
- In children, topical lidocaine–adrenaline–tetracaine gel applied to the wound for 20–30 minutes can be used where available.`,
        },
        {
          title: `Adrenaline, digits and toxicity`,
          content: `Adrenaline (usually 1:100,000 or 1:200,000) prolongs the anaesthetic, raises the maximum safe dose and reduces bleeding. The old teaching that adrenaline must never be used in fingers is not supported by evidence: large prospective series, notably the Dalhousie Project, found no digital necrosis attributable to low-dose adrenaline in healthy patients. Many surgeons still avoid it in patients with significant peripheral vascular disease, and phentolamine should be available to reverse it. Adrenaline should be avoided in the end arteries of the penis and in tissue flaps of doubtful viability.

Local anaesthetic systemic toxicity begins with perioral tingling, tinnitus, light-headedness and a metallic taste, progressing to agitation, seizures, arrhythmias and cardiac arrest. Bupivacaine is particularly cardiotoxic. Prevent it by calculating the dose, aspirating before injecting and injecting slowly. If it occurs, stop injecting, call for help, manage the airway and seizures, and give intravenous lipid emulsion 20% according to the national or Association of Anaesthetists guideline (an initial bolus of 1.5 mL/kg followed by an infusion).`,
        },
        {
          title: `Cleansing and irrigation`,
          content: `Irrigation is the most effective way of reducing the bacterial count in a wound and the single most important step in preventing infection after closure. Its effectiveness depends on volume and pressure rather than on the solution used.

- **Solution:** sterile normal saline is standard. A Cochrane review found no evidence that cleansing acute wounds with drinkable tap water increases infection compared with sterile saline, which is useful where saline is scarce. Avoid strong antiseptics such as hydrogen peroxide, undiluted povidone-iodine or chlorhexidine inside the wound, because they are toxic to fibroblasts.
- **Pressure:** a 20–60 mL syringe with a 19 gauge needle or an intravenous cannula produces a pressure of roughly 5–8 psi, enough to remove bacteria and particles without driving them into the tissue. Soaking a wound in a bowl does not irrigate it.
- **Volume:** a frequently quoted guide is at least 50–100 mL per centimetre of wound length, more for contaminated wounds.
- **Skin preparation:** clean the surrounding skin with an antiseptic (aqueous povidone-iodine or chlorhexidine), avoiding the eye and the wound itself with alcoholic solutions.
- **Hair:** do not shave; clip if hair interferes with the repair. Never shave or clip the eyebrow, which may not regrow normally and is an essential landmark.`,
        },
        {
          title: `Setting up for the repair`,
          content: `Preparation determines speed and quality:

- Position the patient lying down, with the wound well lit and at a comfortable height for you. Faints during wound repair in a seated patient are common.
- Explain the procedure and obtain consent, including the possibility of scarring and of finding deeper injury.
- Wear sterile gloves; a sterile field reduces contamination of instruments and sutures, though clean non-sterile gloves have been shown to give similar infection rates for simple lacerations in emergency settings.
- Lay out the instruments: needle holder, toothed Adson forceps, fine scissors, suture scissors, skin hooks if available, gauze, and the chosen sutures.
- Achieve haemostasis with pressure, adrenaline, or ligation or bipolar diathermy of named vessels. Do not blindly clamp in the depths of a wound in the hand or face, where nerves run with the vessels.
- For finger wounds, a rubber glove tourniquet or a narrow Penrose drain at the base of the digit gives a bloodless field for no more than about 20–30 minutes; remove it and document its removal before the patient leaves.`,
        },
        {
          title: `Instruments and tissue handling`,
          content: `The quality of a closure depends as much on how the tissues are handled as on the type of suture.

- **Needle holder:** choose a size that matches the needle; fine needles in heavy jaws bend and blunt. Grip the needle about one third to one half of the way from the swaged end, never at the swage, which is its weakest point.
- **Forceps:** toothed forceps (Adson or Gillies) hold dermis or fascia securely with less crushing than non-toothed forceps. Grip the dermis or subcutaneous tissue, not the epidermal surface. Skin hooks are the least traumatic way of handling skin edges.
- **Scissors:** separate suture scissors from fine dissecting scissors; cutting sutures blunts tissue scissors.
- **Needle passage:** pass the needle by rotating the wrist so that the needle follows its own curve. Pushing a curved needle straight tears the tissue and enlarges the hole.`,
        },
        {
          title: `Needle types`,
          content: `| Needle | Cross section | Uses | Comment |
|---|---|---|---|
| Conventional cutting | Triangular, cutting edge on the inner curve | Skin | Can cut out towards the wound edge |
| Reverse cutting | Triangular, cutting edge on the outer curve | Skin, especially fine facial skin; tough tissue | Less likely to cut out; the commonest skin needle |
| Round-bodied (taper point) | Round, sharp tip, no cutting edges | Bowel, vessels, subcutaneous tissue, muscle, fascia in many cases | Spreads rather than cuts tissue, leaving a small hole |
| Tapercut | Cutting tip with a round body | Tough fascia, tendon, calcified vessels | Combines penetration with minimal trauma |
| Blunt-tipped | Round, blunt tip | Friable organs such as liver; abdominal mass closure to reduce needlestick | Lowers the risk of glove puncture |

Needles are also described by their curvature (most skin needles are three-eighths of a circle; deeper or confined spaces use half circles) and by their length. Use a larger needle for thick back skin and a small, fine needle for the eyelid.`,
        },
        {
          title: `Knot tying`,
          content: `A secure knot is the weakest point of any suture line. Instrument ties are used for most skin closures because they save suture and are quick. The basic knot is a square (reef) knot, which is a surgeon's throw (double first throw) followed by single throws laid down square in alternate directions.

- Monofilament sutures such as nylon and polypropylene have memory and slip, so they need more throws: commonly four to six for nylon, compared with three for braided silk.
- Lay each throw down flat, with even tension on both ends; a sliding knot (granny) can loosen.
- Tie so that the edges just meet. Tissue swells after a repair, so a suture that is snug at the time of tying becomes tight a day later and can cut through and leave cross-hatched marks.
- Place the knots to one side of the wound line, not on it, and leave tails long enough (about 5 mm for skin) to grasp at removal.`,
        },
      ],
    },
    {
      title: `Suture materials and sizes`,
      content: `Sutures are classified by whether they are absorbed, by their structure, and by their origin.

- **Absorbable sutures** lose strength and are removed by hydrolysis (synthetic) or by proteolysis (natural catgut). They are used for buried layers and for sites where removal is difficult, such as the mouth or in young children.
- **Non-absorbable sutures** keep their strength and must be removed from the skin, or are left permanently in deep structures such as tendons, vessels or hernia repairs.
- **Monofilament sutures** pass smoothly, cause less tissue reaction and resist infection, because bacteria cannot hide in the interstices. They have more memory and need more throws.
- **Multifilament (braided) sutures** handle easily and hold knots securely, but they wick fluid and bacteria and are avoided in contaminated wounds and on the skin surface where possible.
- **Natural sutures** (silk, catgut) provoke more inflammation than synthetic ones. Catgut is no longer available in some countries but is still widely used in parts of West Africa.`,
      subsections: [
        {
          title: `Common sutures compared`,
          content: `The figures below are approximate manufacturers' values and vary with suture size.

| Suture | Type | Strength retained | Complete absorption | Typical uses |
|---|---|---|---|---|
| Plain catgut | Natural, absorbable | About 7–10 days | About 70–90 days | Mucosa, very superficial layers |
| Chromic catgut | Natural, absorbable, tanned | About 10–14 days | About 90 days | Mucosa, subcutaneous tissue in low-resource settings |
| Polyglactin 910 (Vicryl) | Synthetic braided absorbable | About 50% at 3 weeks | About 56–70 days | Deep dermis, subcutaneous tissue, ligatures, bowel |
| Rapid polyglactin (Vicryl Rapide) | Synthetic braided, fast absorbing | About 50% at 5 days | About 42 days | Skin in children, mouth, perineum, scalp |
| Poliglecaprone 25 (Monocryl) | Synthetic monofilament absorbable | About 50–60% at 1 week | About 90–120 days | Subcuticular skin closure, deep dermis |
| Polydioxanone (PDS) | Synthetic monofilament, slowly absorbed | About 50–70% at 4 weeks | About 6 months | Abdominal fascia, deep dermis under high tension, tendon in children |
| Nylon (Ethilon) | Synthetic monofilament non-absorbable | Permanent, degrades slowly | Not absorbed | Skin |
| Polypropylene (Prolene) | Synthetic monofilament non-absorbable | Permanent | Not absorbed | Skin, subcuticular pull-out, vessels, hernia mesh fixation |
| Silk | Natural braided non-absorbable | Lost over months | Very slow | Securing drains and lines; avoid on skin |
| Braided polyester (Ethibond) | Synthetic braided non-absorbable | Permanent | Not absorbed | Tendon core sutures, cardiac surgery |`,
        },
        {
          title: `Choosing the size`,
          content: `Suture size is described by the United States Pharmacopeia (USP) system: the more zeros, the finer the suture. A 6-0 suture is finer than a 4-0, and size 0 or 1 is thick. Use the finest suture that holds the tissue, because suture marks and tissue reaction increase with size.

| Site or layer | Usual skin suture | Usual deep or buried suture |
|---|---|---|
| Eyelid | 6-0 or 7-0 nylon or fast-absorbing gut | Rarely needed |
| Face, ear, nose | 5-0 or 6-0 nylon or polypropylene | 4-0 or 5-0 Monocryl or Vicryl |
| Lip, vermilion | 6-0 nylon or 5-0 or 6-0 Vicryl Rapide | 4-0 or 5-0 absorbable to muscle |
| Oral mucosa, tongue | 4-0 Vicryl Rapide or chromic catgut | Not applicable |
| Scalp | 3-0 or 4-0 nylon, or staples | 3-0 Vicryl to the galea |
| Hand, fingers | 4-0 or 5-0 nylon | Avoid buried sutures in the fingers where possible |
| Trunk and limbs | 3-0 or 4-0 nylon | 3-0 or 4-0 Vicryl or Monocryl |
| Back, high-tension areas | 3-0 nylon | 2-0 or 3-0 PDS or Vicryl |
| Abdominal fascia | Not applicable | Size 1 looped PDS or nylon, mass closure |`,
        },
        {
          title: `Abdominal wall closure in brief`,
          content: `House officers frequently close laparotomy wounds at the end of emergency lists. The fascia is closed with a continuous, slowly absorbable or non-absorbable monofilament suture (looped size 1 PDS or nylon is common), with a suture length to wound length ratio of at least 4:1 to reduce burst abdomen and incisional hernia. The randomised STITCH trial showed that small bites (about 5 mm from the edge, 5 mm apart) with a 2-0 suture reduced incisional hernia compared with large bites, and many units now follow this technique for elective midline closure.

The skin of a contaminated or dirty laparotomy (perforated typhoid ileum, faecal peritonitis) is often left open for delayed primary closure, or closed loosely with interrupted sutures, because surgical site infection in such wounds is common.`,
        },
      ],
    },
    {
      title: `Suturing techniques`,
      content: `Each technique has a purpose, and the operator should be able to say why they chose it.

**The basic bite.** Enter the skin at 90 degrees, 1–3 mm from the edge on the face and 3–5 mm elsewhere, and follow the curve of the needle so that the bite is wider at its base than at the surface. This "flask-shaped" bite everts the edge. Take the same depth and distance on each side, so that the edges meet level; mismatched bites produce a step. Space the sutures roughly as far apart as each bite is from the edge.`,
      subsections: [
        {
          title: `Simple interrupted sutures`,
          content: `The simple interrupted suture is the most versatile skin suture. Each stitch is independent, so tension can be adjusted along the wound, the alignment of irregular wounds is precise, and if one suture fails or must be removed for infection the rest hold.

- **Uses:** most lacerations, irregular or stellate wounds, wounds at risk of infection (one or two sutures can be removed to drain pus).
- **Technique:** close the landmarks first, then halve the wound repeatedly (the "rule of halves") to avoid a dog ear at one end.
- **Drawbacks:** slower than running sutures, and each knot is a potential site of suture marks.`,
        },
        {
          title: `Running sutures`,
          content: `A simple running (continuous) suture is faster, distributes tension evenly and is watertight, which helps haemostasis on the scalp.

- **Uses:** long, straight, clean wounds with little tension; scalp; closure of grafts.
- **Running locked (blanket) suture:** each pass is locked through the previous loop; it is haemostatic and is used on the scalp or graft edges, but it can strangle tissue.
- **Drawbacks:** a break anywhere loosens the whole line, it is less precise for irregular edges, and it cannot be partly removed to drain an infection.`,
        },
        {
          title: `Vertical mattress sutures`,
          content: `The vertical mattress suture consists of a deep, wide bite (far–far) followed by a superficial, narrow return bite (near–near) on the same side, all in a vertical plane across the wound.

- **Uses:** to evert edges that tend to invert, such as on the back of the neck, the palm, and in lax skin; to close dead space without a buried suture; and in thick skin.
- **Advantages:** excellent eversion and strength.
- **Drawbacks:** more skin ischaemia and more marked "railroad track" scars if left too long. Remove them early or alternate them with simple sutures.`,
        },
        {
          title: `Horizontal mattress sutures`,
          content: `The horizontal mattress suture passes across the wound, then advances parallel to the wound on the far side and returns across the wound, so that the loop lies parallel to the wound edge.

- **Uses:** fragile skin (such as elderly shins), wounds under tension, palm and sole, and temporary haemostasis on the scalp; it spreads the load over a larger area.
- **Drawbacks:** strangulation of the edge if tied tightly, with a risk of necrosis in poorly vascularised skin.`,
        },
        {
          title: `Half-buried corner stitch`,
          content: `The tip of a V-shaped or triangular flap has a precarious blood supply, and a simple suture through the tip often causes necrosis. The half-buried horizontal mattress (corner or tip stitch) enters the skin on the non-flap side, passes horizontally through the dermis of the flap tip without crossing its surface, and exits on the non-flap side again, where it is tied.

This stitch draws the tip into place while leaving its surface undisturbed. It is essential for stellate lacerations, flap lacerations of the shin and forehead, and Z-plasty and other local flaps.`,
        },
        {
          title: `Deep dermal and subcuticular sutures`,
          content: `**Deep dermal (buried) sutures** are placed with an absorbable suture (Vicryl, Monocryl or PDS) with the knot at the bottom, so that it does not extrude through the scar. They take tension off the skin, close dead space and allow the skin sutures to be fine and removed early. Do not place them in heavily contaminated wounds, and use them sparingly in the fingers.

**Subcuticular (intradermal) sutures** run horizontally within the dermis, parallel to the skin surface, taking bites of equal depth on alternating sides. They leave no cross marks and need no removal if absorbable (Monocryl), or can be pulled out if non-absorbable (Prolene with the ends secured by tape or beads).

- **Uses:** elective surgical incisions, linear wounds on the face, neck and trunk, and children who will not tolerate suture removal.
- **Drawbacks:** they do not correct a height mismatch, they need a straight clean wound, and they are slower to learn.`,
        },
        {
          title: `Dog ears and closing ellipses`,
          content: `A dog ear is a cone of redundant skin at the end of a closed wound. It forms when the two sides of the wound are of unequal length, when the ellipse is too short, or when sutures are placed from one end without halving.

Prevent it by halving the wound as you close. Correct it by lifting the dog ear with a skin hook, incising along one side of the cone in the line of the wound or a relaxed skin tension line, drawing the flap of excess skin across, and excising the resulting triangle. This lengthens the scar slightly but leaves it flat.`,
        },
      ],
    },
    {
      title: `Alternatives to sutures`,
      content: `Sutures are not the only way to close the skin, and the alternatives are often faster, less painful and equally effective in the right wound.

| Method | Best for | Avoid in | Advantages | Disadvantages |
|---|---|---|---|---|
| Staples | Scalp, long linear trunk and limb incisions | Face, hand, neck, where precision matters | Fast, low tissue reaction, cheap per wound when time is short | Less precise alignment, need a remover, marks if left long |
| Tissue adhesive (2-octyl or n-butyl cyanoacrylate) | Short, clean, low-tension lacerations, especially in children | Wounds under tension, over joints, mucosa, hairy areas, contaminated or bitten wounds, near the eye unless protected | Painless, fast, no removal, waterproof barrier | Slightly higher dehiscence than sutures; no deep support |
| Adhesive strips (Steri-Strips) | Superficial straight wounds with no tension; support after suture removal; fragile skin | Wet, hairy or mobile areas; contaminated wounds | Cheap, painless, no needle | Fall off, poor eversion |
| Negative pressure wound therapy | Large open wounds, wound bed preparation, securing skin grafts, high-risk closed incisions | Untreated osteomyelitis, exposed vessels or bowel without protection, malignancy in the wound, untreated bleeding | Removes exudate, reduces oedema, promotes granulation | Costly, needs power and dressings, and supervision |`,
      subsections: [
        {
          title: `Using tissue adhesive correctly`,
          content: `Systematic reviews have found that tissue adhesive gives cosmetic results similar to sutures for simple lacerations, with less pain and shorter procedure time, but with a small increase in dehiscence. Results depend entirely on correct selection and technique.

- Achieve haemostasis and bring the edges together with fingers or forceps first; adhesive glues the surface, it does not pull edges together.
- Apply thin layers over the apposed edges, not into the wound, which causes a foreign body reaction and prevents healing.
- Protect the eye with gauze and position the patient so that adhesive runs away from it.
- Tell the patient not to pick the film, not to apply ointments (which dissolve it), and that it will peel off in 5–10 days.
- For wounds with some tension, a buried dermal suture can be combined with adhesive on the surface.`,
        },
        {
          title: `Staples and hair apposition`,
          content: `Staples are the usual choice for scalp lacerations in busy emergency departments, because they are fast and because the scalp hides the marks. They are applied with the edges everted using forceps, and removed with a dedicated remover after about 7–10 days. Evidence suggests that, in some orthopaedic incisions such as hip surgery, staples may carry a higher risk of wound infection than sutures, so their use in surgical incisions should follow local practice.

For short scalp lacerations with hair at least 3 cm long, the hair apposition technique is an alternative: strands of hair on either side are twisted together across the wound and secured with a drop of tissue adhesive. It needs no anaesthetic, shaving or removal, and in trials gave results at least as good as sutures for selected wounds. It cannot be used for bleeding that needs a deep stitch or for wounds through the galea.`,
        },
      ],
    },
    {
      title: `Closure in special areas`,
      content: `Certain anatomical areas have rules of their own. Errors here are permanent and highly visible.

**Face.** Close early, after thorough cleaning, with minimal debridement because tissue survives well. Align landmarks first. Use 5-0 or 6-0 non-absorbable skin sutures, or fast-absorbing sutures in children, with buried absorbable dermal sutures where there is tension. Remove skin sutures at about 5 days.

**Lip.** The vermilion border (white roll) is the single most important landmark; a misalignment of 1 mm is visible at conversational distance. Mark it before injecting local anaesthetic, which distorts it, or use an infraorbital or mental nerve block. Place the first suture exactly at the vermilion border, then repair muscle (orbicularis oris), then mucosa with absorbable sutures, then skin. Through-and-through lip wounds need layered repair.

**Eyelid.** Wounds involving the lid margin, the medial canthus (lacrimal canaliculi) or the levator, and any wound with exposed orbital fat, should be referred to an ophthalmologist or plastic surgeon. Superficial lid skin wounds parallel to the margin can be closed with 6-0 or 7-0 sutures.

**Ear.** Cover exposed cartilage completely with skin. Cartilage itself is approximated with fine absorbable sutures only where needed, and the skin is closed over it. Drain any auricular haematoma and apply a bolster dressing to prevent a "cauliflower ear".

**Scalp.** Bleeding can be heavy; control it with a full-thickness running suture or staples. Close the galea if it is lacerated, to reduce bleeding and dead space, and palpate the skull for fracture before closure.`,
      subsections: [
        {
          title: `The hand`,
          content: `The hand deserves special care because a missed tendon or nerve injury leads to permanent loss of function and is a common cause of litigation.

- Examine each flexor digitorum superficialis and profundus tendon separately, the extensor tendons, and the digital nerves by two-point discrimination, before anaesthesia.
- Explore with a bloodless field and full range of motion.
- Close skin with 4-0 or 5-0 non-absorbable interrupted sutures; avoid buried sutures in the fingers.
- A wound over the metacarpophalangeal joint after a punch (fight bite) is a human bite into the joint until proven otherwise: it needs surgical exploration and washout, antibiotics, and is not closed.
- Elevate the hand after repair and start early movement unless a tendon has been repaired.
- Refer all tendon, nerve and vessel injuries, high-pressure injection injuries, and amputations to the hand or plastic surgery team.`,
        },
        {
          title: `Lower limb and pretibial wounds`,
          content: `Pretibial lacerations in the elderly are often flap lacerations of thin, fragile skin over a poorly vascularised area. Suturing them under tension causes necrosis of the flap.

- Clean and evacuate the haematoma beneath the flap.
- Lay the flap back in place without tension and secure it with adhesive strips rather than sutures, leaving gaps for drainage.
- Apply a non-adherent dressing and light compression, and elevate the leg.
- Refer early for skin grafting if the flap is non-viable or large.

Lower limb wounds generally heal more slowly, and sutures are left in longer (10–14 days, longer over joints and on the foot).`,
        },
        {
          title: `Mucosa and the tongue`,
          content: `Small intraoral and tongue lacerations (under about 1–2 cm, not gaping) heal well without suturing. Larger wounds, those that gape, those through the tongue margin, and those that continue to bleed are closed with absorbable sutures such as 4-0 Vicryl Rapide or chromic catgut, taking generous bites because the tongue is mobile and sutures cut out easily. Children often need sedation or general anaesthesia for tongue repair. Through-and-through cheek wounds are closed in layers: mucosa first with absorbable sutures, then muscle, then skin.`,
        },
      ],
    },
    {
      title: `Bites, contaminated wounds and prophylaxis`,
      content: `Bites and contaminated wounds are common in Nigerian emergency practice, and their management combines the TIME principles with specific prophylaxis.

**Dog bites** are the commonest animal bites. Clean them immediately and thoroughly with soap and running water for about 15 minutes, which is a key step in rabies prevention, then irrigate and debride. Most dog bites of the face can be closed primarily after thorough cleansing because of the excellent blood supply and cosmetic importance. Bites of the hand, puncture wounds, crush injuries, bites more than about 24 hours old, and bites in immunocompromised patients are usually left open or closed loosely, or managed by delayed primary closure.

**Human bites** carry a higher risk of infection, including Eikenella corrodens and anaerobes, and of blood-borne virus transmission. They are generally not closed, except on the face after meticulous cleansing and senior review.

**Cat bites** are puncture wounds with a high infection rate (Pasteurella multocida) and are usually left open.`,
      subsections: [
        {
          title: `Antibiotic prophylaxis`,
          content: `Antibiotics do not replace cleansing and debridement. Prophylactic antibiotics are generally recommended for:

- Bites of the hand, foot, face and genitals; deep puncture bites; bites with crush injury; human and cat bites; bites in immunocompromised, asplenic or diabetic patients; and wounds closed primarily after a bite.
- Wounds contaminated with soil, faeces or farmyard material, open fractures, and wounds with extensive devitalised tissue.

A typical adult choice for bites is amoxicillin–clavulanate 625 mg by mouth three times daily for 3–5 days; in penicillin allergy, local guidance commonly suggests doxycycline with metronidazole, or clindamycin with ciprofloxacin or co-trimoxazole. Simple clean lacerations do not need antibiotics. Open fractures need intravenous antibiotics as early as possible according to orthopaedic protocols.`,
        },
        {
          title: `Tetanus prophylaxis`,
          content: `Tetanus remains a cause of death in Nigeria, including after minor wounds, and every wound requires a tetanus decision.

The table follows the widely used CDC (United States) approach:

| Documented tetanus vaccine doses | Clean minor wound | Tetanus-prone wound |
|---|---|---|
| Three or more, last dose within 5 years | Nothing further | Nothing further |
| Three or more, last dose 5–10 years ago | Nothing further | Tetanus toxoid containing vaccine (booster) |
| Three or more, last dose more than 10 years ago | Tetanus toxoid containing vaccine (booster) | Tetanus toxoid containing vaccine (booster) |
| Fewer than three, unknown or never | Vaccine, then complete the primary course | Vaccine, complete the primary course, plus human tetanus immunoglobulin |

The UK Green Book differs: it counts five doses as full immunisation and reserves immunoglobulin for high-risk tetanus-prone wounds (heavy soil or manure contamination, extensive devitalised tissue) or for patients whose immunity is incomplete or unknown. Whichever scheme you follow, the two questions are always the same: is the wound tetanus-prone, and is the patient reliably immunised?

Tetanus-prone wounds include wounds contaminated with soil or manure, puncture wounds, wounds with devitalised tissue, compound fractures, burns, bites, and wounds needing surgical care that is delayed by more than about 6 hours. Human tetanus immunoglobulin is usually given as 250 IU intramuscularly (500 IU for heavily contaminated wounds, burns or delayed presentation in many guidelines), at a different site from the vaccine. Where only equine antitetanus serum is available, it is given according to the local protocol with precautions for anaphylaxis. Follow the current national schedule.`,
        },
        {
          title: `Rabies post-exposure prophylaxis`,
          content: `Rabies is endemic in Nigeria and almost always fatal once symptoms appear, but it is preventable after exposure. The World Health Organization classifies exposures into three categories:

| WHO category | Exposure | Action |
|---|---|---|
| I | Touching or feeding animals, licks on intact skin | Wash exposed skin; no prophylaxis |
| II | Nibbling of uncovered skin, minor scratches or abrasions without bleeding | Wound washing and immediate vaccination |
| III | Single or multiple transdermal bites or scratches, licks on broken skin, contamination of mucosa with saliva, exposure to bats | Wound washing, immediate vaccination and rabies immunoglobulin infiltrated into and around the wound |

Rabies immunoglobulin is infiltrated into the wound before closure; where suturing is needed, it is commonly advised to delay closure for several hours after infiltration, or to use loose sutures, so the immunoglobulin can diffuse. Vaccination schedules (intramuscular or intradermal) should follow current WHO and national guidance. The availability of rabies immunoglobulin is limited in many Nigerian centres, which makes thorough washing and prompt vaccination even more important.`,
        },
        {
          title: `Machete and road traffic wounds`,
          content: `Machete (cutlass) wounds are sharp but often deep, and may divide tendons, nerves, vessels and bone. They are usually tidy and, after exploration and repair of deep structures, can often be closed primarily if seen early and clean. Road traffic wounds are typically untidy: they are abraded, crushed and contaminated with road grit, and are frequently associated with fractures. They need thorough irrigation, scrubbing of grit, debridement, and often delayed closure, grafting or flaps. Do not close a wound over an open fracture in the emergency room; dress it and refer to the orthopaedic team for formal debridement.`,
        },
      ],
    },
    {
      title: `Aftercare and suture removal`,
      content: `A good repair can be ruined by poor aftercare. Give the patient clear instructions, preferably written:

- Keep the wound clean and dry for about 24–48 hours, after which gentle washing with clean water is permitted for most wounds.
- Elevate injured limbs to reduce swelling and pain.
- Return immediately for increasing pain, redness spreading from the wound, pus, fever, or numbness and weakness.
- Take simple analgesics such as paracetamol.
- Know when and where sutures will be removed.

A simple dressing (non-adherent layer with gauze) for the first 24–48 hours is usual; many facial wounds are left exposed or covered with a thin layer of petrolatum or antibiotic ointment.`,
      subsections: [
        {
          title: `Timing of suture removal`,
          content: `Sutures removed too early lead to dehiscence and widened scars; sutures left too long leave permanent cross-hatched marks and increase the risk of stitch abscess. Timing depends on the blood supply of the area and on the tension it is under.

| Site | Usual removal time |
|---|---|
| Eyelid | 3–5 days |
| Face | 5 days (range 4–7) |
| Neck | 5–7 days |
| Scalp | 7–10 days |
| Upper limb and dorsum of hand | 7–10 days |
| Chest and abdomen | 10–14 days |
| Back | 14 days |
| Lower limb | 10–14 days |
| Over joints, palm and sole | 14–21 days |

Lengthen these times in the elderly, in patients on steroids, the malnourished and the diabetic, and in wounds under tension. Remove alternate sutures first in doubtful wounds and apply adhesive strips; if the wound holds, remove the rest.`,
        },
        {
          title: `Scar care and keloid prevention`,
          content: `The final appearance of a scar is not known until it has matured, which takes 12–18 months. Patients should be told that scars are red and firm for several months before they soften and fade.

- Massage the scar with a bland moisturiser once the wound has healed.
- Protect it from sunlight to reduce hyperpigmentation, which is a common concern in darker skin.
- Silicone gel or sheets applied for several months are the first-line non-invasive measure for preventing and treating hypertrophic scars.
- In patients with a personal or family history of keloids, plan from the start: avoid elective incisions on the sternum, shoulders and earlobes where possible, close without tension, use subcuticular closure, consider pressure (such as pressure earrings after earlobe surgery), and arrange early review so that intralesional triamcinolone (commonly 10–40 mg/mL) can be started at the first sign of a raised scar.`,
        },
      ],
    },
    {
      title: `Complications of wound closure`,
      content: `Complications are best managed by recognising them early.

| Complication | Main causes | Recognition | Management |
|---|---|---|---|
| Wound infection | Inadequate cleansing or debridement, retained foreign body, haematoma, closure of a dirty wound, host factors | Pain, erythema spreading beyond 1–2 cm, warmth, swelling, pus, fever, usually at 3–7 days | Remove some or all sutures to drain pus, swab, wash out, antibiotics for cellulitis or systemic features, leave open for secondary or delayed closure |
| Haematoma | Poor haemostasis, anticoagulants, dead space | Swelling, bruising, pain, separation of edges | Evacuate, secure haemostasis, reclose or leave to drain |
| Dehiscence | Tension, infection, early suture removal, poor nutrition, steroids, coughing or strain | Gaping wound, serosanguinous discharge before abdominal dehiscence | Superficial: clean and allow secondary healing or resuture; abdominal fascial dehiscence is a surgical emergency |
| Necrosis of edges or flaps | Tight sutures, tension, crushing, poor blood supply | Dusky, then black edges | Debride once demarcated; graft or resuture |
| Suture marks | Sutures left too long, tied too tight, thick sutures | Cross-hatched "railroad track" scars | Prevention only; scar revision later |
| Stitch abscess and sinus | Braided or non-absorbable buried sutures, superficial knots | Small pustule or discharging sinus along the scar | Remove the offending suture |
| Hypertrophic scar | Tension, crossing tension lines, infection, delayed healing | Raised scar confined to the wound, appears within weeks, may regress | Silicone, pressure, massage, steroid injection |
| Keloid | Genetic predisposition, often in people of African descent; earlobes, sternum, shoulders | Scar extending beyond the original wound, persistent, itchy | Intralesional steroid, excision combined with steroid or radiotherapy; excision alone recurs frequently |
| Missed deep injury | Inadequate examination or exploration | Loss of function noted later | Early referral for secondary repair |`,
      subsections: [
        {
          title: `Hypertrophic scar versus keloid`,
          content: `The distinction matters because the treatments and prognosis differ.

| Feature | Hypertrophic scar | Keloid |
|---|---|---|
| Extent | Confined to the original wound | Extends beyond the wound margins into normal skin |
| Onset | Within weeks of injury | Weeks to months, sometimes years later |
| Course | Often improves spontaneously over 1–2 years | Rarely regresses; tends to grow |
| Relation to tension | Strongly related to tension and movement, often across joints | Less related to tension; may follow trivial injury such as ear piercing or acne |
| Predilection | Any race | Commoner in people of African and Asian descent; earlobe, presternal area, shoulders, upper back |
| Response to excision | Usually good if the cause is corrected | High recurrence when excised alone |

Histologically, keloids contain thick, glassy, haphazardly arranged collagen bundles, while hypertrophic scars contain finer collagen arranged in nodules oriented parallel to the surface, with myofibroblasts.`,
        },
      ],
    },
    {
      title: `Special groups and resource-limited practice`,
      content: `**Children.** Wound repair in children requires preparation as much as technique. Explain to the child and parent, use topical anaesthetic gel where available, consider intranasal or oral sedation according to local protocols, and use tissue adhesive or absorbable skin sutures (such as fast-absorbing polyglactin) so that removal is avoided. Always calculate local anaesthetic doses by weight. Consider non-accidental injury when the history does not fit the injury, and refer complex facial wounds for repair under general anaesthesia rather than struggling with a frightened child.

**The elderly.** Thin skin, steroid use, anticoagulants and poor vascularity are common. Prefer adhesive strips for skin tears and pretibial flap wounds, use wide horizontal mattress sutures when sutures are needed, avoid tension, and leave sutures in longer.

**Pregnancy.** Lidocaine with adrenaline is considered safe in pregnancy in the usual doses. Position the woman in late pregnancy with a left lateral tilt to avoid aortocaval compression. Give tetanus toxoid containing vaccines as indicated, which also benefits the newborn. Rabies post-exposure prophylaxis is not contraindicated in pregnancy.

**Patients with impaired healing.** In diabetes, HIV infection, sickle cell disease, malnutrition and renal failure, control the underlying condition (blood glucose, anaemia, nutrition), choose closure options cautiously, and extend the time to suture removal.`,
      subsections: [
        {
          title: `Practice in resource-limited settings`,
          content: `Many Nigerian hospitals and most rural health centres work without a constant supply of fine monofilament sutures, tissue adhesive, staples or negative pressure devices. Good results are still achievable:

- **Irrigation:** drinkable tap water or boiled and cooled water is an acceptable alternative to sterile saline for cleansing acute wounds; volume and pressure matter more than the solution.
- **Sutures:** nylon is cheap and widely available for skin; chromic catgut is an acceptable buried and mucosal suture where synthetic absorbable sutures are not stocked. Avoid silk on the skin where any monofilament is available.
- **Instruments:** a basic set (needle holder, toothed forceps, scissors) must be properly sterilised; reuse of single-use blades and sutures between patients is unsafe.
- **Light:** a head torch gives far better illumination of a wound than a distant ceiling bulb during power failures.
- **Negative pressure:** improvised systems using foam or gauze, an occlusive film and wall or portable suction have been described in low-resource settings; they need careful monitoring.
- **Delayed closure:** where theatre time is scarce, a well-dressed open wound with planned delayed primary closure is safer than a hurried primary closure of a contaminated wound.
- **Follow-up:** many patients travel long distances; use absorbable sutures where acceptable, give written instructions, and arrange suture removal at the nearest health centre.
- **Traditional remedies:** ask about application of herbal pastes, ash or animal products to the wound before presentation, which increase contamination and the risk of tetanus.`,
        },
        {
          title: `A step-by-step algorithm`,
          content: `The following sequence can be used for every acute wound:

1. Resuscitate and treat life-threatening injuries first; control bleeding with direct pressure.
2. Take a focused history including mechanism, time, contamination, tetanus status and healing risk factors.
3. Examine and document distal circulation, sensation and movement before anaesthesia.
4. X-ray if there may be a fracture or radio-opaque foreign body.
5. Decide whether the wound needs referral (deep structures, special areas, tissue loss).
6. Anaesthetise within the calculated safe dose.
7. Irrigate generously and explore through the full range of motion.
8. Debride dead tissue and remove foreign bodies.
9. Decide the method: primary closure, delayed primary closure, or secondary healing, using contamination, site, time and tension.
10. If closing, align landmarks, close deep layers, and close skin with an everting, tension-free technique using the appropriate suture.
11. If leaving open, dress the wound and plan reassessment using the TIME framework.
12. Give tetanus prophylaxis, rabies prophylaxis and antibiotics where indicated.
13. Give written aftercare advice, arrange suture removal, and document everything.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The goals of wound closure are clean viable tissue, haemostasis, obliteration of dead space, tension-free apposition, edge eversion and layer-by-layer repair with atraumatic technique.`,
    `Examine and document distal circulation, sensation and movement before giving local anaesthetic, and explore wounds through the full range of motion.`,
    `Irrigation volume and pressure matter more than the solution; drinkable tap water is as effective as sterile saline for cleansing acute wounds.`,
    `The six-hour golden period is not supported by consistent evidence; site, mechanism and contamination determine the decision, and face and scalp wounds can usually be closed later than limb wounds.`,
    `Contaminated, crushed, late and high-risk bite wounds are cleaned, debrided and managed by delayed primary closure at about 3–5 days.`,
    `TIME (Tissue management, Infection control, Moisture balance, Epithelial or Edge advancement) is the framework for preparing an open wound for delayed closure or grafting.`,
    `Maximum lidocaine doses are 3 mg/kg plain and 7 mg/kg with adrenaline; 1% lidocaine contains 10 mg/mL. Low-dose adrenaline is safe in the digits of healthy patients.`,
    `Use monofilament sutures for skin and contaminated wounds, buried absorbable sutures for the dermis, and slowly absorbed or non-absorbable monofilament for fascia.`,
    `Vertical mattress sutures evert edges; horizontal mattress sutures spread tension in fragile skin; the half-buried corner stitch protects the tip of a flap.`,
    `Tissue adhesive, staples and adhesive strips each have defined indications and contraindications; adhesive is never placed inside the wound.`,
    `Every wound needs a tetanus decision, and every animal bite in Nigeria needs a rabies risk assessment with immediate wound washing.`,
    `Remove facial sutures at about 5 days, scalp at 7–10, trunk at 10–14, and lower limb and over joints later; keloid-prone patients need scar prevention planned from the start.`,
  ],

  examTips: [
    `Define primary, delayed primary, secondary closure and healing by secondary intention precisely; examiners notice when these terms are used loosely.`,
    `Be able to draw and explain the vertical mattress, horizontal mattress, half-buried corner and subcuticular sutures, with one indication for each.`,
    `Learn the CDC wound classes with an example of each, and how the class affects whether you close the skin.`,
    `Calculate local anaesthetic volumes from mg/kg and percentage concentration; this calculation is a favourite in OSCEs and viva examinations.`,
    `Know the tetanus prophylaxis table and the WHO rabies exposure categories; both are frequently examined in Nigerian postgraduate and licensing examinations.`,
    `Distinguish hypertrophic scars from keloids by extent, course and response to excision.`,
    `When asked about TIME, expand the acronym exactly (Tissue management, Infection control, Moisture balance, Epithelial or Edge advancement) and give a clinical action for each letter.`,
  ],

  clinicalPearls: [
    `Mark the vermilion border with a pen or a needle scratch before injecting local anaesthetic into a lip wound; once the lip swells, the white roll is impossible to see.`,
    `A small wound over a knuckle after a fight is a human bite into the joint until proved otherwise; explore it and do not close it.`,
    `Tie skin sutures so the edges just touch: the wound will swell by the next day, and a snug suture becomes a strangulating one.`,
    `If a closure blanches when you tie it, it is too tight; undermine, add buried sutures, or choose a graft, flap or delayed closure instead of forcing it.`,
    `Scrub road grit out of abrasions on the day of injury; once the wound epithelialises the particles become a permanent traumatic tattoo.`,
    `For a pretibial flap laceration in an elderly patient, adhesive strips and elevation usually outperform sutures, which tear through thin skin.`,
    `When in doubt about a contaminated wound, leaving it open for 72 hours and closing it later is almost never wrong; closing it tightly often is.`,
    `Never shave an eyebrow; it is a landmark for alignment and may not regrow normally.`,
  ],

  commonMistakes: [
    `Testing nerve function after the local anaesthetic has been given, so that a digital nerve injury is missed or wrongly blamed on the repair.`,
    `Closing a contaminated, crushed or late wound primarily because it looks tidy after a quick wash, leading to infection and dehiscence.`,
    `Exceeding the safe dose of local anaesthetic in a child or small adult by not calculating it in mg/kg before drawing up.`,
    `Using braided silk on the skin or in contaminated wounds, causing stitch abscesses and suture marks.`,
    `Tying sutures too tightly or leaving them too long, producing ischaemic edges and permanent railroad track scars.`,
    `Placing tissue adhesive inside the wound or using it over joints and under tension.`,
    `Forgetting tetanus prophylaxis, or failing to give rabies vaccine and immunoglobulin after a category III dog bite.`,
    `Closing the skin over an open fracture, a fight bite or a deep hand wound without exploration and referral.`,
  ],

  references: [
    `Trott AT. Wounds and Lacerations: Emergency Care and Closure. 4th ed. Philadelphia: Elsevier Saunders; 2012.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Thorne CH, Chung KC, Gosain AK, et al., eds. Grabb and Smith's Plastic Surgery. 7th ed. Philadelphia: Lippincott Williams and Wilkins; 2014.`,
    `Singer AJ, Hollander JE, Quinn JV. Evaluation and management of traumatic lacerations. N Engl J Med. 1997;337(16):1142–1148.`,
    `Forsch RT. Essentials of skin laceration repair. Am Fam Physician. 2008;78(8):945–951.`,
    `Hochberg J, Meyer KM, Marion MD. Suture choice and other methods of skin closure. Surg Clin North Am. 2009;89(3):627–641.`,
    `Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11(Suppl 1):S1–S28.`,
    `Farion K, Osmond MH, Hartling L, et al. Tissue adhesives for traumatic lacerations in children and adults. Cochrane Database Syst Rev. 2002;(3):CD003326.`,
    `Fernandez R, Griffiths R. Water for wound cleansing. Cochrane Database Syst Rev. 2012;(2):CD003861.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.`,
    `Leaper DJ, Schultz G, Carville K, et al. Extending the TIME concept: what have we learned in the past 10 years? Int Wound J. 2012;9(Suppl 2):1–19.`,
    `Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.`,
    `Lalonde D, Bell M, Benoit P, et al. A multicenter prospective study of 3,110 consecutive cases of elective epinephrine use in the fingers and hand: the Dalhousie Project clinical phase. J Hand Surg Am. 2005;30(5):1061–1067.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `World Health Organization. WHO Expert Consultation on Rabies: third report. WHO Technical Report Series 1012. Geneva: WHO; 2018.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 25-year-old man presents 3 hours after cutting the palmar aspect of his left index finger on broken glass. The wound is 2 cm long over the proximal phalanx. You plan to explore and repair it under a digital block. What should you do immediately before giving the local anaesthetic?`,
      options: [
        `Apply a finger tourniquet to obtain a bloodless field`,
        `Test and document two-point discrimination on both sides of the finger and flexor tendon function`,
        `Irrigate the wound with 500 mL of normal saline`,
        `Give intravenous co-amoxiclav`,
        `Request a plain X-ray of the hand`,
      ],
      correctAnswer: 1,
      explanation: `Sensation and tendon function must be tested and recorded before anaesthesia, because a digital block abolishes sensation and makes a nerve injury impossible to detect; a deficit found afterwards is blamed on the repair. An X-ray is reasonable for glass but can follow the examination. Irrigation and the tourniquet come after anaesthesia, since both are painful or require a numb finger. Antibiotics are not routinely needed for a clean, recent glass laceration.`,
    },
    {
      id: `q2`,
      question: `A 60 kg woman needs repair of a long forearm laceration. You have 1% lidocaine with adrenaline 1:200,000. What is the maximum volume you may safely infiltrate?`,
      options: [
        `6 mL`,
        `18 mL`,
        `21 mL`,
        `42 mL`,
        `70 mL`,
      ],
      correctAnswer: 3,
      explanation: `With adrenaline, the maximum lidocaine dose is 7 mg/kg, which is 420 mg for 60 kg. A 1% solution contains 10 mg/mL, so 42 mL is the maximum. Eighteen millilitres is the plain lidocaine limit (3 mg/kg, 180 mg) for this weight. Twenty-one millilitres would be the plain limit for a 70 kg adult. Seventy millilitres exceeds the 500 mg absolute ceiling and would risk systemic toxicity. Six millilitres is unnecessarily restrictive.`,
    },
    {
      id: `q3`,
      question: `A farmer presents 30 hours after a machete injury to his calf sustained in a cattle pen. The 8 cm wound has ragged edges, soil in its depths and a little devitalised muscle, but no cellulitis. Distal neurovascular status is normal. What is the most appropriate wound management?`,
      options: [
        `Irrigation and debridement, dressing, and delayed primary closure at about 3–5 days`,
        `Thorough irrigation and immediate primary closure with nylon`,
        `Immediate primary closure with a drain and oral antibiotics`,
        `Application of tissue adhesive after irrigation`,
        `Immediate split-thickness skin grafting`,
      ],
      correctAnswer: 0,
      explanation: `This is a late, heavily contaminated wound with devitalised tissue, so it should be irrigated and debrided, dressed and reassessed, then closed at 3–5 days once it is clean (delayed primary closure). Primary closure, with or without a drain or antibiotics, traps contamination and risks infection, dehiscence and even gas gangrene. Tissue adhesive is contraindicated in contaminated and deep wounds. Grafting needs a clean, prepared bed, which this wound does not yet have.`,
    },
    {
      id: `q4`,
      question: `A 35-year-old woman's open leg wound has been left open after debridement. On day 4 you are deciding whether to close it. Which finding best indicates that the wound bed is ready for delayed primary closure according to the TIME framework?`,
      options: [
        `A yellow sloughy base that is beginning to separate`,
        `Erythema extending 3 cm beyond the wound edge`,
        `Dry, pale tissue under a gauze dressing that adheres to the base`,
        `Heavy exudate soaking through the dressing twice daily with macerated edges`,
        `Healthy red bleeding tissue, no cellulitis, moderate exudate and healthy edges that can be approximated without tension`,
      ],
      correctAnswer: 4,
      explanation: `A wound is ready for closure when each TIME element is satisfied: viable tissue (Tissue management), no clinical infection (Infection control), manageable exudate (Moisture balance) and healthy, approximable edges (Epithelial or Edge advancement). Slough means tissue management is incomplete. Spreading erythema indicates uncontrolled infection. A dry adherent base reflects poor moisture balance. Heavy exudate with maceration means moisture is not balanced and the edges are unhealthy; closure now would likely fail.`,
    },
    {
      id: `q5`,
      question: `A 22-year-old man has a 4 cm laceration on the back of his neck, where the skin edges keep turning inwards as you try to close them. Which skin suture technique is most appropriate to obtain eversion?`,
      options: [
        `Simple running suture`,
        `Running locked (blanket) suture`,
        `Vertical mattress sutures`,
        `Subcuticular absorbable suture`,
        `Adhesive strips alone`,
      ],
      correctAnswer: 2,
      explanation: `Vertical mattress sutures, with a deep far bite and a superficial near bite, are the standard technique for everting edges that tend to invert, as in the posterior neck and lax skin. A simple running suture gives less control of eversion. A locked suture is haemostatic but does not evert and can strangle the edge. A subcuticular suture does not correct inversion or height mismatch. Adhesive strips provide no eversion and do not hold in mobile, hairy neck skin.`,
    },
    {
      id: `q6`,
      question: `A 40-year-old man has a stellate forehead laceration after a windscreen injury. One component is a triangular flap whose tip appears pale. Which technique best secures the tip of the flap?`,
      options: [
        `A half-buried horizontal mattress (corner) stitch`,
        `A simple interrupted suture through the tip of the flap`,
        `A vertical mattress suture through the tip`,
        `Excision of the flap and primary closure of the defect`,
        `A figure-of-eight suture through the tip`,
      ],
      correctAnswer: 0,
      explanation: `The half-buried corner stitch passes through the dermis of the flap tip without crossing its surface, drawing it into place while preserving the tenuous blood supply. A simple, vertical mattress or figure-of-eight suture through the tip compresses its vessels and frequently causes necrosis. Excising a viable facial flap sacrifices precious tissue, and on the forehead may make closure tight; facial tissue survives well and should be preserved wherever possible.`,
    },
    {
      id: `q7`,
      question: `A 6-year-old girl has a 2 cm straight, clean, superficial laceration on her chin with no tension when the edges are pushed together. She is very frightened of needles. What is the most suitable closure method?`,
      options: [
        `Staples`,
        `5-0 nylon interrupted sutures under local infiltration`,
        `Tissue adhesive applied over the apposed edges`,
        `Healing by secondary intention`,
        `Delayed primary closure after 3 days`,
      ],
      correctAnswer: 2,
      explanation: `Tissue adhesive suits short, clean, low-tension lacerations, especially in children; it is painless, quick, needs no removal and gives cosmetic results similar to sutures. Nylon sutures would work but require injection and removal in a frightened child. Staples are inappropriate on the face. Secondary intention would leave a wider scar. Delayed closure is for contaminated or high-risk wounds, not a clean fresh laceration.`,
    },
    {
      id: `q8`,
      question: `A 28-year-old man presents with a 1 cm wound over the third metacarpophalangeal joint of his right hand. He says he hit a wall, but later admits he punched someone in the mouth 18 hours ago. What is the most appropriate management?`,
      options: [
        `Irrigate and close with 4-0 nylon, then review in 48 hours`,
        `Apply adhesive strips and prescribe oral flucloxacillin`,
        `Close with tissue adhesive and give tetanus toxoid`,
        `Irrigate and close loosely with a single suture`,
        `Refer for surgical exploration and washout, give antibiotics such as co-amoxiclav, and leave the wound open`,
      ],
      correctAnswer: 4,
      explanation: `This is a fight bite: a human tooth wound that has probably entered the joint or tendon sheath, carrying mixed oral flora including Eikenella corrodens and anaerobes. It needs surgical exploration and washout, antibiotics covering oral organisms such as co-amoxiclav, elevation, and the wound must be left open. Any form of closure, whether sutures, adhesive or strips, traps bacteria and leads to septic arthritis. Flucloxacillin alone does not cover Eikenella or anaerobes.`,
    },
    {
      id: `q9`,
      question: `A 45-year-old woman has a full-thickness laceration of her upper lip that crosses the vermilion border. You are about to repair it under local anaesthetic. What is the most important first step to ensure a good cosmetic result?`,
      options: [
        `Debride 2 mm from each skin edge before closure`,
        `Mark the vermilion border before infiltrating local anaesthetic`,
        `Close the mucosa first with chromic catgut`,
        `Use 3-0 nylon to close the skin for strength`,
        `Apply tissue adhesive to the vermilion`,
      ],
      correctAnswer: 1,
      explanation: `The vermilion border is the critical landmark of the lip; even 1 mm misalignment is visible. Infiltration swells and blanches the lip and obscures the border, so it must be marked first (or a regional nerve block used). Layered repair is needed, but the order of mucosa, muscle and skin matters less than precise alignment of the border. Debridement of facial wounds should be minimal. Three-0 nylon is too coarse for the face. Adhesive is unsuitable for a full-thickness lip wound.`,
    },
    {
      id: `q10`,
      question: `A clean laceration of the cheek in a healthy 30-year-old was closed with 6-0 nylon. When should the sutures normally be removed?`,
      options: [
        `At 1–2 days`,
        `At 10 days`,
        `At 14 days`,
        `At about 5 days`,
        `They should be left until they fall out`,
      ],
      correctAnswer: 3,
      explanation: `Facial sutures are usually removed at about 5 days (range 4–7) because the rich blood supply allows rapid healing and longer retention leaves permanent suture marks. One to two days is too early and risks dehiscence. Ten or fourteen days suits the trunk or limbs and would leave cross-hatched marks on the face. Nylon is non-absorbable and does not fall out; retained sutures cause stitch abscesses and marks.`,
    },
    {
      id: `q11`,
      question: `A 23-year-old woman is bitten on the calf by a stray dog in her village. There are two puncture wounds that bled. She has never received rabies vaccine. According to the WHO classification, what is the correct post-exposure management?`,
      options: [
        `Wound washing only, because the bite is on a covered area`,
        `Vaccination only, starting if the dog becomes ill within 10 days`,
        `Rabies immunoglobulin only, without vaccine`,
        `Immediate wound washing with soap and water, rabies vaccination and rabies immunoglobulin infiltrated into the wounds`,
        `Primary closure of the wounds followed by oral antibiotics`,
      ],
      correctAnswer: 3,
      explanation: `Transdermal bites that bleed are WHO category III exposures, requiring thorough washing for about 15 minutes, immediate vaccination and rabies immunoglobulin infiltrated into and around the wounds. Washing alone is for category I. Delaying vaccine while observing a stray dog is unsafe because the animal often cannot be traced and rabies is almost always fatal once symptomatic. Immunoglobulin without vaccine gives only temporary protection. Puncture wounds on a limb are not closed primarily.`,
    },
    {
      id: `q12`,
      question: `A 50-year-old trader steps on a nail in a muddy market. She does not know whether she has ever received a tetanus vaccine and has no vaccination card. The puncture wound is soiled with mud. What is the appropriate tetanus prophylaxis?`,
      options: [
        `A tetanus toxoid containing vaccine and human tetanus immunoglobulin`,
        `No prophylaxis because the wound is small`,
        `Human tetanus immunoglobulin only`,
        `A tetanus toxoid containing vaccine only`,
        `Oral metronidazole only`,
      ],
      correctAnswer: 0,
      explanation: `A soiled puncture wound is tetanus-prone, and her immunisation status is unknown, so she needs a tetanus toxoid containing vaccine (then completion of a primary course) and human tetanus immunoglobulin at a separate site. Small puncture wounds are a classic source of tetanus, so size is no reassurance. Immunoglobulin alone gives only temporary passive cover. Vaccine alone takes weeks to produce immunity and is inadequate for a tetanus-prone wound in an unimmunised patient. Metronidazole is used in established tetanus but does not replace immunisation.`,
    },
    {
      id: `q13`,
      question: `An 80-year-old woman on long-term prednisolone has a 6 cm distally based flap laceration over her shin after knocking it on a bed frame. The skin is thin like tissue paper. What is the most appropriate treatment?`,
      options: [
        `Excise the flap and allow healing by secondary intention`,
        `Close with 3-0 nylon vertical mattress sutures`,
        `Undermine widely and close with interrupted sutures under tension`,
        `Apply tissue adhesive along the edges`,
        `Evacuate the haematoma, lay the flap back with adhesive strips, apply a non-adherent dressing and elevate`,
      ],
      correctAnswer: 4,
      explanation: `Pretibial flap lacerations in elderly, steroid-treated skin are best managed by clearing the haematoma, laying the flap back without tension and securing it with adhesive strips, then dressing and elevating. Sutures, especially mattress sutures, tear through fragile skin and strangle a flap with a poor blood supply. Wide undermining further devascularises it. Excising a viable flap enlarges the defect. Tissue adhesive does not hold this length of fragile skin reliably.`,
    },
    {
      id: `q14`,
      question: `You are closing the skin of a laparotomy for perforated typhoid ileitis with peritoneal contamination. Which skin management is most appropriate?`,
      options: [
        `Continuous subcuticular closure with Monocryl`,
        `Tissue adhesive applied over the skin edges`,
        `Leave the skin open with a moist dressing for delayed primary closure, or close loosely with interrupted sutures`,
        `Tight continuous nylon skin closure to seal the wound`,
        `Close the skin with braided silk`,
      ],
      correctAnswer: 2,
      explanation: `This is a dirty (CDC class IV) wound with a high risk of surgical site infection. Leaving the skin open for delayed primary closure, or loose interrupted sutures that can be removed individually, reduces infection and allows drainage. A continuous subcuticular or tight running closure traps pus, and if infected the whole line must be opened. Tissue adhesive is inappropriate in contaminated wounds. Braided silk harbours bacteria and promotes stitch sinuses.`,
    },
    {
      id: `q15`,
      question: `Which suture is most appropriate for closing the skin of a traumatic forearm laceration that is at moderate risk of infection?`,
      options: [
        `2-0 braided silk`,
        `4-0 nylon monofilament`,
        `4-0 braided polyglactin (Vicryl)`,
        `0 chromic catgut`,
        `2-0 braided polyester`,
      ],
      correctAnswer: 1,
      explanation: `Monofilament non-absorbable sutures such as 4-0 nylon cause little tissue reaction and do not harbour bacteria, making them the standard skin suture in limbs and the preferred choice where infection risk exists. Braided silk, polyester and polyglactin wick bacteria into the wound and increase infection and stitch abscesses. Chromic catgut provokes more inflammation, is far too thick in size 0 for skin, and loses strength unpredictably. Two-0 braided sutures are also too coarse.`,
    },
    {
      id: `q16`,
      question: `A 19-year-old woman with a strong family history of keloids needs excision of a benign lesion on her upper back. Which plan best reduces her risk of a keloid?`,
      options: [
        `Close with vertical mattress sutures left for 21 days`,
        `Leave the wound to heal by secondary intention`,
        `Close the skin under tension to minimise the width of the scar`,
        `Use braided silk skin sutures and remove them at 7 days`,
        `Tension-free layered closure with a subcuticular suture, then silicone and early review for intralesional steroid if the scar rises`,
      ],
      correctAnswer: 4,
      explanation: `Keloid risk is reduced by minimising tension and inflammation: layered tension-free closure, a subcuticular suture without cross marks, early silicone, and prompt intralesional triamcinolone at the first sign of a raised scar. Tension increases scar hypertrophy rather than narrowing the scar. Prolonged mattress sutures and braided silk add trauma and inflammation. Secondary intention prolongs inflammation and healing, which promotes abnormal scarring.`,
    },
    {
      id: `q17`,
      question: `A 10-year-old boy has a 4 cm scalp laceration that is bleeding briskly. His hair is short. The galea is intact and the skull feels normal. What is the most efficient and appropriate closure?`,
      options: [
        `Subcuticular Monocryl closure`,
        `Skin staples or a full-thickness running suture`,
        `Tissue adhesive alone`,
        `Hair apposition with adhesive`,
        `Healing by secondary intention with a pressure dressing`,
      ],
      correctAnswer: 1,
      explanation: `Scalp wounds bleed heavily, and staples or a full-thickness running suture are fast, haemostatic and hidden by hair; they are standard for scalp lacerations. Subcuticular closure is slow and does not control scalp bleeding. Tissue adhesive does not work well in hair-bearing skin and gives no haemostasis. Hair apposition needs hair at least 3 cm long and a wound without significant bleeding. Secondary healing of a scalp wound is unnecessary and leaves alopecia.`,
    },
    {
      id: `q18`,
      question: `Four days after you sutured a leg laceration, the patient returns with throbbing pain, erythema spreading 4 cm from the wound, and a little pus between two sutures. He is febrile. What is the most appropriate management?`,
      options: [
        `Reassure him and apply a new dressing`,
        `Apply topical antibiotic cream and review in a week`,
        `Remove all sutures and reclose immediately with new sutures`,
        `Remove some or all sutures to drain the pus, irrigate, send a swab and start systemic antibiotics`,
        `Leave the sutures and start oral antibiotics alone`,
      ],
      correctAnswer: 3,
      explanation: `Pus within a sutured wound must be drained: remove enough sutures to open the infected part, irrigate, send a swab, and give systemic antibiotics because of spreading cellulitis and fever. The wound is then left open for secondary or delayed closure. Antibiotics without drainage fail to treat a collection. Topical cream and reassurance ignore a systemic infection. Immediate reclosure of an infected wound traps bacteria and leads to dehiscence.`,
    },
    {
      id: `q19`,
      question: `A 30-year-old motorcyclist has extensive abrasions of the cheek and forehead with black road grit embedded in the dermis. He presents within 2 hours. What is the most important step to prevent a permanent cosmetic deformity?`,
      options: [
        `Thorough scrubbing and removal of the embedded grit under anaesthesia on the day of injury`,
        `Application of a hydrocolloid dressing and review in a week`,
        `Oral antibiotics for 7 days`,
        `Early dermabrasion at 6 months`,
        `Application of silicone gel once healed`,
      ],
      correctAnswer: 0,
      explanation: `Embedded grit left in the dermis is sealed in by epithelium and produces a permanent traumatic tattoo. It must be removed within the first day by scrubbing with a brush or picking out particles under local or general anaesthesia. A dressing alone allows tattooing to occur. Antibiotics do not remove pigment. Later dermabrasion or laser can improve an established tattoo but is less effective than early removal. Silicone treats raised scars, not pigment.`,
    },
    {
      id: `q20`,
      question: `A 35-year-old man is to have a midline laparotomy closed after an elective bowel resection. Which fascial closure technique has the best evidence for reducing incisional hernia?`,
      options: [
        `Interrupted figure-of-eight braided silk sutures`,
        `Continuous rapidly absorbed braided suture with large bites`,
        `Continuous slowly absorbable monofilament with small bites about 5 mm from the edge and 5 mm apart, and a suture to wound length ratio of at least 4:1`,
        `Layered closure of peritoneum and fascia with chromic catgut`,
        `Tension sutures through all layers left for 3 weeks`,
      ],
      correctAnswer: 2,
      explanation: `Continuous closure with a slowly absorbable monofilament, a suture length to wound length ratio of at least 4:1, and the small bites technique tested in the STITCH trial reduces incisional hernia. Silk is braided, non-absorbable and associated with sinus formation. Rapidly absorbed sutures lose strength before the fascia heals. Catgut loses strength within about 2 weeks. Routine tension sutures cause pain and skin damage and are not recommended for elective closure.`,
    },
    {
      id: `q21`,
      question: `After a 30 mL infiltration of 0.5% bupivacaine for a large thigh wound in a 50 kg woman, she complains of a metallic taste and perioral tingling, then becomes agitated and has a brief seizure. What is the most appropriate specific treatment once airway support and seizure control are under way?`,
      options: [
        `Intravenous naloxone`,
        `Intravenous flumazenil`,
        `Intravenous 20% lipid emulsion, about 1.5 mL/kg bolus followed by an infusion`,
        `Intramuscular adrenaline 0.5 mg`,
        `Intravenous calcium gluconate`,
      ],
      correctAnswer: 2,
      explanation: `These are features of local anaesthetic systemic toxicity, and bupivacaine is especially cardiotoxic. She received 150 mg (3 mg/kg), exceeding the 2 mg/kg limit of 100 mg for 50 kg. After stopping the injection, securing the airway and controlling seizures, give 20% lipid emulsion according to guidelines. Naloxone reverses opioids and flumazenil reverses benzodiazepines, neither of which is involved. Intramuscular adrenaline is for anaphylaxis. Calcium has no role here.`,
    },
    {
      id: `q22`,
      question: `A 38-year-old Nigerian woman is concerned about a raised, itchy scar on her earlobe that appeared a year after piercing and has spread beyond the original puncture. What is the most likely diagnosis and first-line treatment?`,
      options: [
        `Hypertrophic scar; reassurance because it will regress`,
        `Hypertrophic scar; simple excision alone`,
        `Pyogenic granuloma; curettage and cautery`,
        `Epidermoid cyst; excision of the cyst wall`,
        `Keloid; intralesional triamcinolone, with or without excision combined with steroid and pressure`,
      ],
      correctAnswer: 4,
      explanation: `A scar spreading beyond the original wound, appearing months after a trivial injury on the earlobe in a patient of African descent, is a keloid. First-line treatment is intralesional triamcinolone; excision, if done, must be combined with steroid, pressure earrings or radiotherapy because excision alone recurs frequently. Hypertrophic scars stay within the wound and often regress. A pyogenic granuloma is a friable, bleeding vascular lesion. An epidermoid cyst has a punctum and contents, not spreading scar.`,
    },
    {
      id: `q23`,
      question: `In a small rural hospital without sterile saline, you must clean a fresh 5 cm laceration of the forearm before closure. Which is the most appropriate cleansing method?`,
      options: [
        `Pressure irrigation with a generous volume of drinkable tap water using a syringe`,
        `Soaking the arm in a bowl of chlorhexidine solution for 10 minutes`,
        `Pouring hydrogen peroxide into the wound`,
        `Wiping the wound with undiluted alcohol-based povidone-iodine`,
        `Covering the wound with antibiotic powder and closing it`,
      ],
      correctAnswer: 0,
      explanation: `Evidence shows drinkable tap water is as effective as sterile saline for cleansing acute wounds, and pressure irrigation with an adequate volume removes bacteria and debris. Soaking does not irrigate. Hydrogen peroxide, undiluted povidone-iodine and alcoholic solutions are toxic to fibroblasts and should not be used inside the wound; they cleanse surrounding skin only. Antibiotic powder does not replace mechanical cleansing and adds foreign material.`,
    },
    {
      id: `q24`,
      question: `During closure of an elliptical excision on the forearm, a cone of puckered skin forms at one end. What is the best way to correct it?`,
      options: [
        `Place a tight horizontal mattress suture across the pucker`,
        `Lift it with a skin hook, incise along one side in line with the wound, draw the excess across and excise the triangle`,
        `Leave it, because all dog ears settle within a month`,
        `Close the remaining wound with a running locked suture to flatten it`,
        `Apply tissue adhesive over the pucker`,
      ],
      correctAnswer: 1,
      explanation: `A dog ear is corrected by lifting it with a skin hook, incising along one side in the line of the wound or a tension line, drawing the excess skin across and excising the resulting triangle, which slightly lengthens but flattens the scar. A tight mattress suture or locked suture compresses tissue without removing the excess and risks ischaemia. Small dog ears may settle, but obvious ones often persist. Adhesive does not remove redundant skin.`,
    },
    {
      id: `q25`,
      question: `A 27-year-old man has a clean 3 cm laceration on the volar forearm from a kitchen knife, seen 2 hours after injury. Examination shows normal hand function. Which closure plan is most appropriate?`,
      options: [
        `Leave open for delayed primary closure at 5 days`,
        `Close with 2-0 braided silk interrupted sutures and remove at 21 days`,
        `Apply tissue adhesive inside the wound to seal it`,
        `Irrigate, close with 4-0 nylon interrupted sutures with slight eversion, and remove at about 7–10 days`,
        `Close with staples and remove at 3 days`,
      ],
      correctAnswer: 3,
      explanation: `A clean, fresh, tidy laceration with normal function is suitable for primary closure after irrigation: 4-0 nylon interrupted sutures with slight eversion, removed at about 7–10 days on the upper limb. Delayed closure is for contaminated or late wounds. Two-0 silk is too coarse, braided and left too long, leaving marks. Adhesive must never be placed inside the wound. Removing staples at 3 days would risk dehiscence before the wound has gained strength.`,
    },
  ],
};

export default article;
