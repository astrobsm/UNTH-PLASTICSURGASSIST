import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Sutures, Needles and Knots: Technical Essentials`,

  overview: `It is 2 a.m. in the emergency theatre. A house officer has just finished closing the skin of a laparotomy wound for a perforated typhoid ileum, and the scrub nurse asks the senior registrar what should be used for the fascia. On the trolley are chromic catgut, silk, a packet of polyglactin 910 (Vicryl) and one precious packet of looped polydioxanone (PDS). The registrar chooses the PDS and closes with small bites. Ten days later the skin wound is infected and discharging, but the fascia holds. Another patient, closed with interrupted silk a month earlier, returns with a chronic discharging sinus that only heals once the silk knot is removed. A third, whose skin was closed with nylon left in place for three weeks, has a permanent "railway track" scar.

None of these outcomes is about luck. Each follows from the properties of the material, the needle, the technique and the knot. Sutures are the commonest implant in surgery: almost every operation, from the closure of a facial laceration in the emergency room to a coronary anastomosis, depends on a strand of material passed through tissue on a needle and secured by a knot. Yet suture choice is often made by habit, by what the theatre happens to stock, or by copying the last surgeon. The aim of this lecture is to replace habit with reasoning.

A **suture** is any strand of material used to approximate tissues or to ligate (tie off) a vessel or duct until the body's own healing makes the repair self-supporting. A **ligature** is a strand tied around a structure to occlude its lumen; a **stitch** is a single pass of a suture through tissue. A **knot** is the configuration of throws that converts a loop of suture into a secure closure. The principles were set out by William Stewart Halsted more than a century ago: gentle handling of tissue, meticulous haemostasis, preservation of blood supply, strict asepsis, minimum tension, accurate apposition and obliteration of dead space. Sutures and knots are the tools through which those principles are either honoured or violated.

The lecture follows the logic a surgeon uses at the operating table. We begin with how wounds heal and why the strength of a repair depends on the race between suture loss and tissue gain. We then classify suture materials, describe each in turn, and explain sizing and physical properties. Needles, instruments and handling come next, followed by the common stitch patterns and the science of the knot. We then match materials and techniques to tissues, discuss staples, adhesives and tapes, describe the complications of sutures (including the surgeon's own needlestick injury) and finish with special patient groups and practice when resources are limited, as they often are in Nigerian hospitals. Throughout, the emphasis is on the judgement that examiners in the MBBS finals and in the WACS and NPMCN Part I and Part II examinations expect: why one material and not another, and what happens when the wrong choice is made.`,

  learningObjectives: [
    `Explain the relationship between the healing curve of a tissue and the tensile strength profile of a suture, and use it to choose between absorbable and non-absorbable materials.`,
    `Classify suture materials by origin, absorbability and physical structure, and state the absorption profile, uses and limitations of catgut, polyglactin 910, polyglycolic acid, poliglecaprone 25, polydioxanone, silk, nylon, polypropylene, polyester and steel.`,
    `Interpret USP and metric suture sizes, describe the physical properties of a suture (tensile strength, knot security, memory, pliability, capillarity, tissue drag and tissue reactivity) and relate them to clinical behaviour.`,
    `Describe the anatomy of a surgical needle and select the appropriate curvature and point (taper, cutting, reverse cutting, taper-cut, blunt, spatula) for a given tissue.`,
    `Perform and teach the common suture patterns (simple interrupted, continuous, vertical and horizontal mattress, subcuticular, figure-of-eight, purse-string, Lembert and Connell) and state the indications for each.`,
    `Tie a secure square knot and surgeon's knot by two-handed, one-handed and instrument techniques, explain why granny and sliding knots fail, and state the number of throws required for different materials.`,
    `Apply evidence-based principles to abdominal wall closure, including the 4:1 suture length to wound length ratio and the small-bites technique.`,
    `Recognise and manage suture-related complications (infection, sinus, spitting sutures, suture marks, dehiscence and calculus formation) and apply sharps safety to prevent needlestick injury.`,
    `Adapt suture and knot practice to children, the elderly, pregnancy and resource-limited settings without compromising patient safety.`,
  ],

  sections: [
    {
      title: `Definitions, History and the Ideal Suture`,
      content: `Sutures are among the oldest surgical tools. The Edwin Smith papyrus describes the closure of wounds with linen strips, and the Indian surgeon Sushruta described sutures of cotton, hemp, horsehair and tendon, with curved and straight needles. Galen used silk and catgut. Ambroise Paré in the sixteenth century replaced the hot cautery with ligatures for controlling bleeding during amputation, a revolution in haemorrhage control. Joseph Lister, having introduced antisepsis, also introduced carbolised and later chromicised catgut in the nineteenth century, recognising that a buried suture that is sterile and absorbable is safer than one that is septic and permanent. Halsted promoted fine silk and gentle technique. The twentieth century brought synthetic polymers: nylon after the Second World War, then polypropylene, and from the 1970s the synthetic absorbables (polyglycolic acid, polyglactin 910, polydioxanone), which largely displaced catgut in high-income countries. Modern developments include antibacterial (triclosan) coatings and barbed sutures that need no knot.

**Key definitions**

- **Suture:** a strand of natural or synthetic material used to approximate tissue or to ligate a structure.
- **Ligature (tie):** a suture tied around a vessel or duct to occlude it; a **free tie** is passed around the structure, a **transfixion (suture) ligature** is first passed through the pedicle on a needle so that it cannot slip off.
- **Swaged (atraumatic) needle:** a needle manufactured with the suture already attached inside its hollow end, so that only a single strand passes through tissue.
- **Tensile strength:** the force a strand can withstand before breaking, usually reported as knot-pull tensile strength because the knot is the weakest point.
- **Breaking strength retention (BSR):** the percentage of the original tensile strength remaining at a given time after implantation; this, not the absorption time, determines how long an absorbable suture actually supports the wound.
- **Absorption (mass absorption):** the time taken for the material to disappear from the tissue. Absorption always lags far behind the loss of strength.`,
      subsections: [
        {
          title: `Properties of the ideal suture`,
          content: `No single suture is ideal for every tissue, which is why so many exist. The ideal suture would:

- Be sterile, non-allergenic, non-carcinogenic and non-electrolytic.
- Have high tensile strength for its diameter, so that the finest possible strand can be used.
- Retain strength until the tissue has healed enough to need no support, then be absorbed completely.
- Provoke minimal tissue reaction and not encourage infection.
- Handle well: pliable, with little memory, and pass smoothly through tissue.
- Hold a knot securely with few throws and not fray or cut through tissue.
- Not shrink or swell in tissue, and not act as a nidus for stone formation in the urinary or biliary tract.
- Be cheap and widely available.

When you choose a suture, you are deciding which of these properties matters most for the tissue in front of you and which compromise you will accept.`,
        },
        {
          title: `Halsted's principles applied to suturing`,
          content: `Halsted's principles remain the foundation of technique, and each has a direct suturing correlate.

| Principle | Suturing application |
|---|---|
| Gentle handling of tissue | Use toothed forceps on skin edges lightly, never crush; follow the needle curve |
| Meticulous haemostasis | Ligate or coagulate bleeding points before closure; a haematoma is the best culture medium |
| Preserve blood supply | Tie to approximate, never strangulate; avoid too many or too tight stitches |
| Strict asepsis | Minimise braided buried material in contaminated wounds |
| Minimum tension | Undermine or use flaps rather than pull edges together under tension |
| Accurate apposition | Evert skin edges; align landmarks such as the vermilion border first |
| Obliterate dead space | Use layered closure or drains, not tight sutures, to close cavities |`,
        },
      ],
    },
    {
      title: `Wound Healing and the Biology of a Suture`,
      content: `A suture is a temporary splint. It holds tissue edges together until the wound has gained enough strength of its own. To choose a suture logically, you need two curves in your head: the curve of **wound strength gain** for the tissue, and the curve of **suture strength loss** for the material.

Wound healing passes through the familiar overlapping phases of haemostasis and inflammation (the first few days), proliferation (roughly the first to third weeks, with fibroblast proliferation, collagen deposition, angiogenesis and epithelialisation) and remodelling (from about the third week for a year or more, when type III collagen is replaced by type I and cross-linked). During the first days the wound has almost no intrinsic strength: it is held together by fibrin and by the suture. Skin and fascia regain only about 20% of their original strength by three weeks, and at best about 70–80% by three months or so; a healed wound never regains the full strength of unwounded tissue.

Tissues heal at very different rates. Mucosa and well-vascularised tissues such as the bowel wall, tongue and face heal fast; the stomach and small bowel regain much of their strength within two to three weeks. Fascia, tendon and ligament heal slowly and remain weak for months. Skin lies in between, but because skin sutures are removed early, early strength is supplemented by the deeper layers and by adhesive strips.

The surgeon's rule is therefore simple: **the suture must retain adequate strength for as long as the tissue needs support**. Fast-healing tissue (bowel, subcutaneous tissue, mucosa) can be closed with a suture that loses strength in two to three weeks; slow-healing tissue under continuous load (abdominal fascia, tendon) needs a slowly absorbable or non-absorbable suture; tissues that never become self-supporting, such as a vascular anastomosis to a prosthetic graft or a heart valve sewn to its annulus, need permanent material.`,
      subsections: [
        {
          title: `The suture as a foreign body`,
          content: `Every suture is a foreign body that provokes an inflammatory response. Natural materials (catgut, silk) provoke the most reaction; catgut is broken down by proteolytic enzymes released by inflammatory cells, which produces intense inflammation. Synthetic absorbables are broken down by **hydrolysis**, a more predictable process with less inflammation. Inert synthetics such as polypropylene provoke very little reaction.

The foreign body also changes infection risk. In the classic human inoculation experiments of Elek and Conen, the number of Staphylococcus aureus organisms needed to produce a pus-forming infection fell from about a million to about one hundred when a silk suture was present in the inoculated site. This is the scientific basis for three rules: use the smallest amount of suture compatible with security, avoid braided buried sutures in contaminated wounds, and cut the ends short on buried knots.`,
        },
        {
          title: `Why sutures cut out and wounds burst`,
          content: `A suture does not usually fail by breaking; it fails by **cutting through tissue**. For the first days after operation the strength of a repair depends on the holding power of the tissue around each stitch, not on the strength of the strand. Tissue around a stitch softens because of the inflammatory zone of collagenolysis that extends for several millimetres from the wound edge. Stitches placed too close to the edge, or tied too tight, lie within this soft zone and pull through.

Tight sutures also strangulate tissue. Oedema develops in the first 24–48 hours; a stitch tied snugly at operation becomes tighter as the tissue swells, causes ischaemia and necrosis, and the suture then cuts out. This is the origin of the maxim **"approximate, do not strangulate."** Jenkins showed that a continuous abdominal wall closure must contain enough suture length to accommodate the elongation of the wound that occurs with distension and oedema; this is the origin of the 4:1 ratio discussed later.`,
        },
      ],
    },
    {
      title: `Classification of Suture Materials`,
      content: `Sutures are classified in three independent ways: by **absorbability**, by **origin** (natural or synthetic) and by **physical structure** (monofilament or multifilament). Learn the classification as a 2 × 2 × 2 grid; almost every examination question on sutures can be answered from it.

| Material (common trade name) | Absorbable? | Origin | Structure |
|---|---|---|---|
| Plain catgut | Yes (fast) | Natural (animal collagen) | Twisted, behaves as monofilament |
| Chromic catgut | Yes (slower than plain) | Natural | Twisted |
| Polyglactin 910 (Vicryl) | Yes | Synthetic | Braided (coated) |
| Polyglycolic acid (Dexon) | Yes | Synthetic | Braided |
| Poliglecaprone 25 (Monocryl) | Yes | Synthetic | Monofilament |
| Polydioxanone (PDS) | Yes (slow) | Synthetic | Monofilament |
| Polyglyconate (Maxon) | Yes (slow) | Synthetic | Monofilament |
| Silk | Non-absorbable by USP definition, but degrades slowly | Natural | Braided |
| Polyamide/nylon (Ethilon, Dermalon) | Non-absorbable (slow hydrolysis) | Synthetic | Monofilament (braided forms exist) |
| Polypropylene (Prolene) | Non-absorbable | Synthetic | Monofilament |
| Polyester (Ethibond, Mersilene) | Non-absorbable | Synthetic | Braided |
| PTFE (Gore-Tex suture) | Non-absorbable | Synthetic | Monofilament (expanded) |
| Stainless steel | Non-absorbable | Metal | Monofilament or multifilament |

A widely used working definition, based on United States Pharmacopeia (USP) usage and manufacturers' literature, is that an absorbable suture loses most of its tensile strength within 60 days of implantation. By that definition silk is non-absorbable, even though it is slowly degraded and largely gone after about two years.`,
      subsections: [
        {
          title: `Monofilament versus multifilament`,
          content: `The structure of the strand is as important as its chemistry.

| Feature | Monofilament | Braided (multifilament) |
|---|---|---|
| Passage through tissue | Smooth, low drag | Higher drag, "sawing" effect unless coated |
| Bacterial harbourage | Low: no interstices | Interstices shelter bacteria from phagocytes |
| Capillarity (wicking) | None | Present, can wick fluid and bacteria along the track |
| Handling and pliability | Stiffer, has memory | Supple, easy to handle |
| Knot security | Lower: needs more throws | High: knots bed down with few throws |
| Damage by instruments | Easily crimped or weakened by clamping | More tolerant |
| Typical uses | Skin, vascular, contaminated wounds, fascia | Ligatures, bowel, situations needing secure knots |

Coating (with polyglactin 370 and calcium stearate on Vicryl, or silicone and wax on silk) reduces drag and improves handling of braided sutures but also makes knots slide more easily, so an extra throw is wise.`,
        },
        {
          title: `Natural versus synthetic`,
          content: `Natural materials (catgut, silk, linen, cotton) are absorbed or degraded by proteolysis and phagocytosis, provoke more inflammation, and have less predictable strength loss. Their absorption is faster in infected tissue, in the presence of enzymes (such as pancreatic juice) and in patients with fever or protein deficiency. Synthetic materials are degraded by hydrolysis (absorbables) or remain intact (non-absorbables); their behaviour is predictable and they cause less reaction. In most modern practice the synthetic equivalents are preferred, and natural materials survive mainly because they are cheap.`,
        },
      ],
    },
    {
      title: `Absorbable Sutures in Detail`,
      content: `The single most important fact about an absorbable suture is its **breaking strength retention profile**, because that defines how long it supports the wound. Absorption time matters mainly for how long the material remains as a foreign body. The figures below are typical manufacturer data for the larger sizes; finer sizes lose strength somewhat faster, and all figures vary with the tissue, infection and the patient.

| Material | Approximate strength retained | Mass absorption | Mechanism |
|---|---|---|---|
| Plain catgut | Holds about 7–10 days | About 70 days | Proteolysis |
| Chromic catgut | Holds about 10–21 days | About 90 days | Proteolysis (slowed by chromium salts) |
| Polyglactin 910, rapid (Vicryl Rapide) | About 50% at 5 days; none by 10–14 days | About 42 days | Hydrolysis |
| Polyglactin 910 (Vicryl) | About 75% at 2 weeks, about 50% at 3 weeks | 56–70 days | Hydrolysis |
| Polyglycolic acid (Dexon) | Similar to polyglactin | About 60–90 days | Hydrolysis |
| Poliglecaprone 25 (Monocryl) | About 50–60% at 1 week, 20–30% at 2 weeks | 90–120 days | Hydrolysis |
| Polydioxanone (PDS II) | About 70–80% at 2 weeks, 50–70% at 4 weeks, 25–60% at 6 weeks (current formulations retain more than the original PDS) | About 180–240 days | Hydrolysis |
| Polyglyconate (Maxon) | Comparable to or slightly longer than PDS | About 180 days | Hydrolysis |

A useful way to remember this is to group the synthetics into **short-term** (Vicryl Rapide, Monocryl), **medium-term** (Vicryl, Dexon) and **long-term** (PDS, Maxon) absorbables.`,
      subsections: [
        {
          title: `Catgut, plain and chromic`,
          content: `Catgut is not made from cats. It is prepared from the submucosa of sheep intestine or the serosa of cattle intestine, which is purified collagen twisted into strands. Plain catgut is absorbed quickly and causes marked inflammation; chromic catgut is treated with chromium salts, which cross-link the collagen, delay absorption and reduce reaction somewhat.

Catgut has several disadvantages: unpredictable strength loss (faster in infection, in pancreatic or gastric juice and in malnourished patients), considerable tissue reaction, stiffness when dry and fraying, and the theoretical risk of transmitting prion disease. Because of concerns about bovine spongiform encephalopathy, catgut was withdrawn from use in the European Union and in Japan in the early 2000s. It remains widely used in many West African hospitals because it is cheap, and it is acceptable for mucosal closure, ligation of small subcutaneous vessels, episiotomy repair where no alternative exists, and closure of fast-healing tissue. It should not be used for fascia or any repair needing support beyond two weeks. Rapidly absorbed synthetic sutures have been shown to cause less perineal pain than catgut after perineal repair and are preferred where available.`,
        },
        {
          title: `Polyglactin 910 and polyglycolic acid`,
          content: `Polyglactin 910 (Vicryl) is a copolymer of glycolide and lactide, braided and coated. It is the workhorse absorbable suture of general surgery: reliable, easy to handle, with secure knots. It is used for bowel anastomosis, subcutaneous and dermal sutures, ligatures, closure of the peritoneum and muscle, and for subcuticular closure in some practices. Its braided structure makes it less suitable in heavily contaminated wounds, and its strength profile (about three weeks of useful support) makes it unsuitable as the sole closure of abdominal fascia in high-risk patients, although interrupted polyglactin closures are still used in some centres.

**Vicryl Rapide** is a lower molecular weight, partially hydrolysed version that loses strength within about two weeks and falls off the skin surface in roughly 7–10 days, which makes it useful for skin closure in children and on the face or scalp where suture removal is difficult, and in mucosa. **Triclosan-coated** versions (Vicryl Plus) are discussed under infection.

Polyglycolic acid (Dexon) is a homopolymer of glycolic acid, braided, with a profile close to polyglactin.`,
        },
        {
          title: `Poliglecaprone, PDS and polyglyconate`,
          content: `**Poliglecaprone 25 (Monocryl)** is a monofilament copolymer of glycolide and caprolactone. It is supple for a monofilament, causes little reaction and loses strength quickly. It is the favourite suture for **subcuticular skin closure**, for which its smooth passage and short strength life are ideal, and is also used for subcutaneous and some ureteric and bowel closures.

**Polydioxanone (PDS II)** is a monofilament polyester with the longest strength retention of the common absorbables, around four to six weeks of useful support, and complete absorption by about six to seven months. It is the preferred material for **closure of the abdominal wall fascia** (often as a looped strand of size 1 for mass closure, or size 2-0 for small-bites closure), for paediatric bowel anastomosis where a monofilament is preferred, for biliary and urinary tract repair where permanent material would form a stone, and for tendon repairs in children. It is stiffer than polyglactin, has memory, and needs extra throws.

**Polyglyconate (Maxon)** is a monofilament copolymer of glycolic acid and trimethylene carbonate with similar long-term behaviour to PDS and slightly better handling. Both are excellent where infection risk is high and prolonged support is needed.`,
        },
        {
          title: `Barbed absorbable sutures`,
          content: `Barbed sutures have small barbs cut into the surface of a monofilament (absorbable polydioxanone or polyglyconate, or non-absorbable polypropylene), angled so that the strand passes freely in one direction and grips tissue in the other. They distribute tension along the wound, need no knots, and speed closure in procedures where knot tying is difficult, such as laparoscopic suturing of the vaginal cuff, myomectomy beds, bariatric anastomoses and some plastic surgery (subcutaneous closure, abdominoplasty). Their disadvantages are cost, the barbs' tendency to snag tissue and gauze, and reports of small bowel obstruction when an exposed barbed tail has caught the mesentery. The tail should be cut flush with the tissue.`,
        },
      ],
    },
    {
      title: `Non-absorbable Sutures in Detail`,
      content: `Non-absorbable sutures are used where permanent strength is needed (vascular anastomoses, prosthetic attachment, hernia repair with mesh, tendon core sutures in adults), for skin closure where the suture is removed, and for ligation of large vessels.

| Material | Key properties | Typical uses | Main drawbacks |
|---|---|---|---|
| Silk | Braided, supple, superb handling and knot security; degrades slowly | Ligatures, securing drains, traction sutures, some gastrointestinal seromuscular layers | High tissue reaction; sinus and abscess formation; avoid in contaminated wounds and skin of the face |
| Nylon (polyamide) | Monofilament, strong, low reaction, high memory; loses roughly 15–20% strength per year by hydrolysis | Skin closure, microsurgery (8-0 to 10-0), nerve repair, tendon (looped) | Knots slip: needs 4–6 throws; stiff ends prick |
| Polypropylene | Monofilament, very inert, retains strength indefinitely, very smooth, plastic deformation helps knots bed down | Vascular anastomosis, subcuticular removable closure, mesh fixation, hernia repair, epitendinous sutures | Memory; easily damaged by instruments; needs many throws |
| Polyester (braided, coated) | Very strong braided, permanent, good knot security | Cardiac valve sutures, ligament and tendon repair, orthopaedic fixation | Braided: harbours infection; drag unless coated |
| Expanded PTFE | Monofilament, soft, low memory, needle and suture of similar diameter (reduces needle-hole bleeding) | Prosthetic vascular grafts, cardiac surgery | Cost |
| Stainless steel wire | Highest tensile strength, inert, no knot slip when twisted | Sternotomy closure, cerclage, orthopaedic wiring, some tendon repairs | Difficult to handle, kinks, cuts gloves and tissue, image artefact |`,
      subsections: [
        {
          title: `Silk: still useful, often misused`,
          content: `Silk is spun by the silkworm, degummed, braided and usually coated with wax or silicone. It handles beautifully and the knot holds with three throws, which is why surgeons love it for ligatures and for securing drains and lines. But silk is a natural protein: it provokes a brisk inflammatory reaction, it harbours bacteria in its braid, and it slowly fragments over months to years. In a contaminated or infected wound a buried silk suture becomes a permanent nidus: the classic presentation is a chronic discharging sinus at a laparotomy or hernia scar that heals only when the knot is removed.

**Rules for silk:** use it for ligatures in clean fields, traction stitches, and for securing drains to the skin (removed later). Do not use it for skin closure on the face, for subcuticular closure, for closure of contaminated wounds, in the urinary or biliary tract (stone formation), or as the primary repair in hernia surgery where a monofilament is far safer.`,
        },
        {
          title: `Nylon and polypropylene for skin and vessels`,
          content: `Nylon is the standard material for interrupted skin closure in adults: it is strong, inert and leaves a small track. Because nylon is stiff and has memory, knots must be squared carefully and given extra throws, and the cut ends left a few millimetres long so that they can be grasped at removal.

Polypropylene is the material of choice for vascular anastomosis: it slides smoothly through the vessel wall, is not thrombogenic, never loses strength and allows a continuous suture to be "parachuted" and tightened after several bites have been placed. It is also excellent for removable subcuticular skin closure because it slides out easily. Its weakness is that crushing it with an instrument creates a weak point where it may later break, so it should be handled only at the ends, never clamped along its working length.`,
        },
      ],
    },
    {
      title: `Suture Size and Physical Properties`,
      content: `Suture diameter is expressed in two systems. The **USP (United States Pharmacopeia)** system uses whole numbers for thick sutures and "zero" numbers for fine ones: the more zeros, the finer the suture. Size 2 is thicker than size 1, which is thicker than 0 ("one-ought" or "zero"), which is thicker than 2-0, 3-0 and so on down to 11-0, used in ophthalmic and microsurgery. The **metric (European Pharmacopoeia)** system gives the minimum diameter in tenths of a millimetre, so metric 2 means a diameter of at least 0.2 mm.

| USP size (synthetic) | Metric gauge | Approximate diameter (mm) | Typical uses |
|---|---|---|---|
| 2 | 5 | 0.50–0.59 | Heavy fascial closure, retention sutures |
| 1 | 4 | 0.40–0.49 | Mass closure of abdominal fascia, orthopaedics |
| 0 | 3.5 | 0.35–0.39 | Fascia, large pedicle ligatures |
| 2-0 | 3 | 0.30–0.34 | Small-bites fascial closure, ligatures, subcutaneous, drains |
| 3-0 | 2 | 0.20–0.24 | Bowel, skin of trunk and limbs, subcutaneous tissue |
| 4-0 | 1.5 | 0.15–0.19 | Skin of hands and limbs, subcuticular, bowel in children |
| 5-0 | 1 | 0.10–0.14 | Facial skin, small vessels, paediatric skin |
| 6-0 | 0.7 | 0.070–0.099 | Facial skin, vascular anastomosis, epitendinous suture |
| 8-0 to 10-0 | 0.2–0.4 | 0.020–0.049 | Microvascular and nerve repair, ophthalmic surgery |

Collagen (catgut) sutures of the same USP number are thicker than synthetic sutures, because catgut is weaker for its diameter. The principle when choosing a size is to use **the finest suture whose strength matches the strength of the tissue**. A suture stronger than the tissue adds only foreign material; a suture weaker than the tissue will break.`,
      subsections: [
        {
          title: `Physical properties that govern behaviour`,
          content: `| Property | Meaning | Clinical consequence |
|---|---|---|
| Tensile strength | Force needed to break the strand (knot-pull strength) | Determines size needed; knots reduce it by up to about half |
| Knot security | Force needed to make a knot slip | Monofilaments and coated braids need more throws |
| Memory | Tendency to return to the packaged shape | High memory (nylon, PDS, polypropylene) makes handling harder and knots loosen |
| Pliability | Ease of bending | Braids are pliable; monofilaments stiffer |
| Elasticity and plasticity | Ability to stretch and recover, or to stretch and stay stretched | Elastic sutures accommodate oedema; polypropylene deforms plastically and stays tight |
| Coefficient of friction | Smoothness | Smooth sutures pass easily but knots slide; coated braids behave more like monofilaments |
| Capillarity | Ability to wick fluid along the strand | Braided materials can carry bacteria across the skin; never use for percutaneous drains in infected fields without care |
| Fluid absorption | Uptake of tissue fluid | Natural fibres swell, increasing reaction |
| Tissue reactivity | Degree of inflammation | Catgut and silk highest; polypropylene and steel lowest |`,
        },
        {
          title: `Reading a suture packet`,
          content: `Every sterile suture packet carries the same core information, and reading it carefully prevents errors at the scrub trolley:

- **Material and trade name**, with the colour code (undyed sutures are preferred for skin and subcuticular use; dyed violet or blue sutures are easier to see in deep tissue).
- **USP and metric size.**
- **Length of the strand** (for example 45 cm for skin, 70–90 cm for continuous closures, 150 cm loops for mass closure).
- **Needle code and diagram:** a full-size silhouette showing curvature, chord length and point type, plus symbols for taper or cutting point.
- **Sterility method, batch and expiry date.**

Teach junior staff to read the silhouette rather than rely on the code: the same number can mean different needles from different manufacturers.`,
        },
      ],
    },
    {
      title: `Surgical Needles: Anatomy, Shape and Points`,
      content: `The needle is as important as the suture. A wrong needle tears tissue, bends, or cannot reach the depth of the wound.

**Anatomy of the needle.** A needle has three parts. The **point** extends from the tip to the maximum cross-section of the body. The **body** is the portion grasped by the needle holder; it may be round, oval, flattened or triangular in cross-section. The **swage** is the hollow end into which the suture is crimped. Almost all modern needles are **swaged (atraumatic)**, so that only one strand passes through tissue and the hole is the smallest possible. Older **eyed (closed-eye or French-eye) needles** must be threaded, pull a double strand through tissue and cause more trauma; they persist where cost dictates. **Controlled-release ("pop-off")** needles detach with a gentle tug, which speeds interrupted suturing.

**Dimensions.** The **chord length** is the straight-line distance from point to swage; the **needle length** is the distance along the curve; the **radius** is that of the circle of which the curve is a part. A larger radius takes a bigger bite.`,
      subsections: [
        {
          title: `Needle curvature`,
          content: `| Curvature | Description | Typical uses |
|---|---|---|
| Straight (Keith) | No curve; handheld | Skin of easily accessible areas, securing drains; increases needlestick risk |
| Half-curved (ski) | Straight with a curved tip | Laparoscopic suturing, some skin |
| 1/4 circle | Shallow curve | Ophthalmic and microsurgery |
| 3/8 circle | The commonest skin needle | Skin closure, superficial tissue; needs room for wrist rotation |
| 1/2 circle | Deeper curve | Deep, confined spaces: bowel, fascia, pelvis, oral cavity |
| 5/8 circle | Very tight curve | Deep pelvis, urological and anorectal surgery, cleft palate |
| J-shaped | Half circle with a straight shank | Laparoscopic port-site fascia closure |
| Compound curve | Two radii | Anterior segment ophthalmic surgery |

The general rule: the deeper and more confined the field, the greater the curvature you need.`,
        },
        {
          title: `Needle points and their tissues`,
          content: `| Point type | Cross-section | Behaviour | Uses |
|---|---|---|---|
| Taper (round-bodied) | Round, tapering to a sharp point | Spreads tissue fibres without cutting; smallest hole; leak-resistant | Bowel, vessels, peritoneum, fat, muscle, nerve |
| Taper-cut (tapercut) | Short cutting tip on a round body | Penetrates tough tissue, then dilates | Calcified or atheromatous vessels, tendon, fascia, sternum |
| Blunt taper | Rounded, blunt tip | Pushes through soft tissue, will not readily pierce gloves | Liver, kidney, spleen, and fascial closure to reduce needlesticks |
| Conventional cutting | Triangular, apex on the inner (concave) curve | Cuts towards the wound edge; may cut out | Skin (less favoured now) |
| Reverse cutting | Triangular, apex on the outer (convex) curve | Cuts away from the wound edge; the flat inner surface resists cut-out | Skin, tough fascia, tendon sheath, oral mucosa |
| Spatula (side-cutting) | Flat, cutting on both sides | Splits between tissue layers | Ophthalmic and microsurgery |
| Trocar point | Strong cutting tip on a round body | Pierces very dense tissue | Sternum, cartilage, dense scar |

**Rule:** cutting needles for tissue that resists penetration (skin, fascia, tendon); taper needles for tissue that tears easily or must not leak (bowel, vessels); blunt needles for friable parenchyma and to reduce sharps injury. Using a cutting needle on bowel or vessel leaves a slit that leaks; using a taper needle on skin bends the needle and crushes the edges.`,
        },
      ],
    },
    {
      title: `Instruments and Handling of the Needle`,
      content: `Good suturing begins with how the instruments are held. Clumsy handling is the commonest reason that junior doctors' wounds look poor.

**The needle holder.** Hold the needle holder with the thumb and ring finger in the rings and the index finger extended along the shaft for control (the **thenar** or **palm grip**, with the rings in the palm, gives speed and rotation for experienced surgeons). The tips should be fine for fine needles and heavier for large needles; fine needles in heavy jaws are crushed, and large needles in fine jaws twist and damage the holder.

**Loading the needle.** Grasp the needle at the tip of the jaws, perpendicular to the holder, about one-third to one-half of the distance from the swage to the point. Never grasp the swage (it is the weakest point and the suture may detach) and never grasp near the point (it blunts the needle and reduces control). Close the holder only to the first ratchet for fine needles.

**Forceps.** Use toothed (Adson) forceps for skin, holding the dermis or subcutaneous tissue rather than crushing the epidermis; a skin hook is gentler still. Use non-toothed (DeBakey) forceps for bowel and vessels. Never grasp the needle with the fingers: retrieve it with forceps or the needle holder.`,
      subsections: [
        {
          title: `Placing the stitch correctly`,
          content: `1. Position yourself so that you sew from right to left (for a right-handed surgeon) or towards yourself, with the forearm in a comfortable line with the wound.
2. Enter the tissue with the needle at 90 degrees to the surface.
3. Drive the needle by **pronating and supinating the wrist** to follow the curve of the needle, never pushing straight; pushing tears tissue and bends the needle.
4. Take equal bites on both sides: equal distance from the edge and equal depth, so that the edges meet at the same level.
5. For skin, take a bite that is wider at the base than at the surface (a "flask" or "bottle" shape) so that the edges evert.
6. Release the needle once enough of it protrudes, regrasp it beyond the point (never on the point itself) and complete the arc by rotation.
7. Pull the suture through in the line of the stitch, without sawing.

In general, for skin, the bite is about as far from the edge as the skin is thick (commonly 3–5 mm on the trunk and limbs, 1–2 mm on the face), and stitches are placed as far apart as they are from the edge.`,
        },
        {
          title: `Wound eversion and tension`,
          content: `Healed skin contracts and the scar flattens with time. An edge that is slightly everted at closure heals flat; an inverted edge heals as a depressed, visible groove. Eversion is achieved by a deeper, wider bite at the base than at the surface, by vertical mattress sutures in lax skin, and by a buried dermal layer that takes the tension off the skin sutures.

Tension is the enemy. If the edges cannot be brought together without blanching, do not simply tie harder. Undermine in the correct plane (subcutaneous fat on the trunk and limbs, just below the superficial fascia elsewhere), use a deep dermal layer, or plan a flap or graft. Skin sutures should hold the edges in contact, not carry the load.`,
        },
      ],
    },
    {
      title: `Suturing Techniques and Stitch Patterns`,
      content: `Each stitch pattern has a mechanical purpose. Choose the pattern for the job, not out of habit.

| Technique | Description | Advantages | Disadvantages | Typical uses |
|---|---|---|---|---|
| Simple interrupted | Single stitch tied separately | Precise; failure of one stitch does not open the wound; allows drainage | Slow; more knots (foreign material) | Skin, contaminated wounds, irregular wounds |
| Simple continuous (running) | One strand, knotted at each end | Fast; distributes tension; haemostatic | One break opens the whole line; can purse-string | Fascia, peritoneum, vascular anastomosis, bowel |
| Continuous locking (blanket) | Each loop locked through the previous | Haemostatic, prevents purse-stringing | Can strangulate edges | Vaginal cuff, scalp, haemostatic closures |
| Vertical mattress | Far-far, near-near in the same vertical plane | Excellent eversion; closes dead space | Cross-hatch marks; slower | Lax or thin skin, palms, soles, back of the hand |
| Horizontal mattress | Two bites side by side on each edge | Spreads tension, everts, haemostatic | Can compromise blood supply of the skin edge | High-tension wounds, fascia, scalp |
| Half-buried (corner) stitch | Intradermal on the flap tip only | Preserves blood supply to flap tips | Technically demanding | Corners of flaps and V-shaped lacerations |
| Subcuticular (intradermal) | Continuous horizontal bites in the dermis, parallel to the surface | No suture marks; best cosmesis | Slower; requires good apposition and low tension | Clean wounds: thyroid, hernia, caesarean section, facial |
| Buried dermal | Interrupted, knot buried deep | Relieves skin tension; reduces scar widening | Foreign material; may "spit" | Deep layer under any cosmetic closure |
| Figure-of-eight | Two bites crossing in a figure-of-eight | Haemostatic; strong | Can strangulate | Bleeding points in muscle or bone, closing port sites, fascia |
| Purse-string | Continuous around a circular opening | Closes or invaginates a lumen | Can tear friable tissue | Appendix stump burial, circular stapler anvil, gastrostomy tube fixation |
| Lembert | Seromuscular interrupted or continuous, inverting | Inverts serosa | Narrows lumen if overdone | Outer layer of two-layer bowel anastomosis |
| Connell | Full-thickness continuous, inverting, loops on the mucosal side | Inverts mucosa | Less haemostatic than over-and-over | Inner layer of two-layer anastomosis (anterior wall) |`,
      subsections: [
        {
          title: `Interrupted or continuous closure?`,
          content: `Continuous closure is faster and spreads tension evenly; the strand slides through the tissue and equalises tension between bites. For abdominal fascia, meta-analyses and guidelines favour continuous closure with a slowly absorbable monofilament, which reduces incisional hernia compared with fast-absorbing material and is at least as good as interrupted closure.

Interrupted closure is preferred where precise alignment is needed (irregular lacerations, the face), where infection is likely (a single stitch can be removed to drain pus without opening the whole wound), in children's growing tissue for some anastomoses, and where a continuous suture would purse-string a small lumen (small vessels in children, small ducts, the ureter).`,
        },
        {
          title: `Bowel anastomosis techniques`,
          content: `Bowel anastomosis principles: good blood supply, no tension, no distal obstruction, accurate apposition of submucosa (the strongest layer of the bowel wall), and inversion rather than eversion of the mucosa.

- **Single-layer extramucosal (seromuscular-submucosal) interrupted or continuous** anastomosis with a 3-0 or 4-0 absorbable suture (polyglactin, PDS) is now widely used. It takes in the submucosa, avoids the mucosa, uses less suture and narrows the lumen least.
- **Two-layer anastomosis** uses an inner full-thickness absorbable layer (often continuous over-and-over on the posterior wall and Connell on the anterior wall) with an outer seromuscular Lembert layer, traditionally of silk or another non-absorbable. It is slower, narrows the lumen more and adds a permanent foreign body, but many surgeons trained on it achieve excellent results.

Trials comparing the two have not shown a consistent difference in leak rate; single-layer closure is quicker and cheaper. Use whichever technique you perform reliably, and do not use non-absorbable sutures in the inner layer or chromic catgut in a slowly healing anastomosis such as the oesophagus.`,
        },
        {
          title: `Skin suture removal times`,
          content: `Timing balances wound strength against suture marks. Epithelium grows down along the suture tracks from about the end of the first week, and sutures left longer than this produce permanent cross-hatch ("railroad" or "railway track") marks. Adhesive strips applied after removal support the wound.

| Site | Approximate time to removal (adult) |
|---|---|
| Face, eyelids | 3–5 days |
| Neck | 5–7 days |
| Scalp | 7–10 days |
| Chest, abdomen, upper limb | 7–14 days |
| Back, lower limb | 10–14 days |
| Over joints, palms and soles | 14–21 days |

Children heal faster and sutures can be removed slightly earlier. Removal is delayed in malnourished patients, those on steroids, those with diabetes, and wounds under tension or over joints.`,
        },
      ],
    },
    {
      title: `Knot Tying: Principles and Science`,
      content: `A knot is only as good as its weakest throw. Knot failure, by slipping or untying, is a common and preventable cause of haemorrhage from a ligated vessel, anastomotic leak, and wound dehiscence. Knots also reduce the tensile strength of a suture by up to about half, because the strand is bent and compressed at the knot.

**Terminology.**

- A **throw** is one wrapping of one strand around the other.
- A **flat (square) throw** lies flat; a **double throw** has two wraps (more friction).
- A **knot** is two or more throws; the knot is designated by numbers and signs, so a square knot is 1=1 (two single throws in opposite directions, parallel), a granny knot is 1×1 (two throws in the same direction, crossed), and a surgeon's knot is 2=1.
- The **ears** are the cut ends.

**The square (reef) knot** is the basic secure knot. The second throw is made in the opposite direction to the first, the two loops lie flat, and the strands exit parallel on each side. The **granny knot** is made when both throws go in the same direction; it lies crossed and slips under load. The **surgeon's knot** begins with a double throw, which holds the first throw by friction while the second is placed; it is used when tissue is under tension. It is bulkier, so it is avoided in fine work.

**The slip (sliding) knot** occurs when one strand is held under tension while the other is wrapped around it. Each throw becomes a half-hitch that can slide down the strand. Sliding knots are useful (they allow a knot to be run down into a deep cavity and tightened), but a sliding knot must be converted to a square knot (by reversing the tension and laying the throws flat) and secured with extra throws, or it will loosen.`,
      subsections: [
        {
          title: `How many throws?`,
          content: `The number of throws depends on the friction of the material, its memory and whether the knot is under tension. Manufacturers' laboratory data and surgical teaching broadly agree on the following.

| Material | Recommended knot (minimum) |
|---|---|
| Silk, braided polyester, braided polyglactin | Square knot plus one throw (3 throws) |
| Catgut | 3 throws |
| Nylon | Surgeon's knot plus 3–4 throws (5–6 throws) |
| Polypropylene | 5–6 throws |
| PDS and polyglyconate | 5–6 throws |
| Steel wire | Twist rather than knot |

More throws than necessary add only foreign material: in a deep contaminated field, a bulky knot is a nidus for infection. Fewer throws than necessary risk catastrophic failure. When in doubt with a monofilament, add a throw.`,
        },
        {
          title: `Rules of secure knot tying`,
          content: `1. Each throw must be laid flat, in the opposite direction to the preceding one.
2. Keep the strands under **equal tension** and pull them in opposite directions along the line of the stitch; unequal tension creates a slip knot.
3. Advance the knot to the tissue with the **index finger**, pushing the knot down rather than pulling the tissue up; this is essential when tying in deep cavities and on friable tissue.
4. Tighten the first throw only enough to approximate tissue; then lock it with the second.
5. Avoid sawing one strand against the other, which frays braided sutures.
6. Do not crush the working length of the suture with instruments; grasp only the free end.
7. Cut the ears at the right length: about 3 mm for braided sutures; longer (about 5 mm or more) for monofilaments, which may untwist; long enough to grasp on skin sutures that will be removed.
8. Place knots to the side of the wound, not on the incision line, for skin sutures.`,
        },
        {
          title: `Hand ties and instrument ties`,
          content: `**Two-handed tie.** Both hands participate; it is the most secure, allows each throw to be squared precisely, and is the best method for learning and for deep ligatures. It is slower and uses more suture.

**One-handed tie.** Faster and economical, with the other hand holding the strand; it allows tying with the dominant hand while the other holds an instrument. The risk is creating slip knots because the strands tend to be crossed incorrectly; each throw must be consciously laid flat.

**Instrument tie.** The suture is wrapped around the needle holder, which grasps the short end and pulls it through. It is economical with suture (ideal for expensive fine material), is the standard for skin closure and microsurgery, and is easy in shallow wounds. It is unsuitable for deep cavities and for ligation of large vessels under tension, where hand ties are more secure. To produce a square knot with instruments, alternate the direction of wrapping (over then under) and swap the hands' positions across the wound after each throw.

**Laparoscopic knots.** Intracorporeal knots are instrument ties performed inside the body with two needle holders. Extracorporeal knots (such as the **Roeder knot**, a sliding knot used for pretied endoloops, or the **Meltzer and Tayside knots**) are tied outside and pushed down with a knot pusher; they are sliding knots and must be secured.`,
        },
        {
          title: `Ligation of vessels and pedicles`,
          content: `- Small vessels can be coagulated; larger ones are clipped or ligated.
- Ligate a vessel **before dividing it** where possible; place two ligatures on the retained side of a large vessel (for example the inferior mesenteric artery or the ovarian pedicle).
- For a large or short pedicle, or one that may retract (the renal or splenic pedicle, the uterine pedicle), use a **transfixion ligature** passed through the pedicle on a taper needle and tied around it, so that it cannot slip off.
- Leave an adequate cuff of tissue beyond the ligature: a ligature placed at the very tip of a clamp slips.
- When removing a haemostat as the ligature is tied, release it slowly ("flash" the clamp) as the first throw is tightened.
- Never tie under tension on a vessel without first securing control proximally; if a ligature slips from a major vessel, apply direct pressure and get help rather than blind clamping.`,
        },
      ],
    },
    {
      title: `Choosing Sutures for Specific Tissues`,
      content: `Bringing the principles together, suture choice follows the tissue. The table below gives common, defensible choices for an adult; every unit has its own preferences, and these are not the only acceptable options.

| Tissue | Common choice | Rationale |
|---|---|---|
| Skin, face | 5-0 or 6-0 nylon or polypropylene, removed at 3–5 days; or subcuticular 5-0 poliglecaprone; or tissue adhesive | Fine material, early removal, best cosmesis |
| Skin, trunk and limbs | 3-0 or 4-0 nylon interrupted; or subcuticular 3-0 or 4-0 poliglecaprone or polypropylene; or staples | Strong enough for tension; cosmetic subcuticular option |
| Dermis and subcutaneous layer | 3-0 or 4-0 polyglactin or poliglecaprone, buried knots | Relieves tension; absorbed |
| Abdominal fascia (midline) | Continuous slowly absorbable monofilament: 2-0 PDS small bites, or looped 1 PDS mass closure | Long support for a slowly healing, heavily loaded tissue |
| Inguinal hernia repair (Lichtenstein) | 2-0 or 3-0 polypropylene to fix mesh | Permanent, inert |
| Bowel anastomosis | 3-0 or 4-0 polyglactin or PDS | Fast-healing tissue; absorbable |
| Biliary tract and ureter | 4-0 to 6-0 absorbable (PDS, polyglactin) | Non-absorbable material forms stones |
| Bladder | 2-0 or 3-0 absorbable | Avoid calculus formation |
| Vascular anastomosis | 5-0 to 7-0 polypropylene (larger for aorta, finer for distal vessels) | Permanent, non-thrombogenic, smooth |
| Microvascular and nerve repair | 8-0 to 10-0 nylon | Ultra-fine, inert |
| Flexor tendon | 3-0 or 4-0 core suture (braided polyester, looped nylon or similar) plus 5-0 or 6-0 polypropylene epitendinous | Strength for early mobilisation |
| Sternum | Stainless steel wires | High strength, no slip |
| Securing drains | 2-0 or 3-0 silk or nylon | Removed later, so reaction matters little |`,
      subsections: [
        {
          title: `Closing the abdominal wall`,
          content: `Abdominal closure is the commonest examination topic in suture practice, because incisional hernia and burst abdomen are common and largely technique-dependent.

- **Jenkins' rule (1976):** to allow for wound elongation with distension, a continuous closure should use a suture length at least **four times the length of the wound** (SL:WL ratio of at least 4:1). Ratios below 4:1 are associated with more incisional hernias.
- **Small bites:** Israelsson and colleagues showed that much of the benefit of a high ratio comes from taking many small bites rather than a few large ones. The Dutch **STITCH trial** (Deerenberg and colleagues, Lancet 2015) randomised patients undergoing elective midline laparotomy to small bites (about 5 mm from the edge and 5 mm apart, with 2-0 PDS on a small needle) or large bites (about 1 cm and 1 cm apart, with looped PDS size 1). Small bites significantly reduced incisional hernia at one year, without increasing wound complications.
- **The European Hernia Society guidelines (2015)** recommend a continuous technique with a slowly absorbable monofilament suture, a small-bites technique and an SL:WL ratio of at least 4:1 for elective midline laparotomy, and advise against rapidly absorbable sutures for fascial closure.
- Bites should include only the aponeurosis (linea alba), not muscle or fat, and the suture should be tightened only enough to approximate, not to strangulate.

In emergency laparotomy for peritonitis in malnourished patients, the same principles apply, but the evidence is weaker and many surgeons use mass closure with looped size 1 PDS or nylon. Retention (tension) sutures are still used by some surgeons in high-risk wounds; their benefit in preventing dehiscence is uncertain and they can cause pain and skin necrosis.`,
        },
        {
          title: `Facial and cosmetic closure`,
          content: `On the face, closure is layered: deep dermal buried absorbable sutures to take the tension, then fine skin sutures or a subcuticular stitch. Key landmarks are aligned first: the vermilion border of the lip (a 1 mm step is visible at conversational distance), the eyebrow (never shave it), the nostril sill and the helical rim. Use 5-0 or 6-0 monofilament on a reverse-cutting or precision cosmetic needle, take small bites close to the edge, and remove early (3–5 days), supporting the wound with adhesive strips. Facial wounds, with their rich blood supply, can be closed primarily much later than wounds elsewhere, after thorough cleaning and debridement.`,
        },
        {
          title: `Preparing a laceration for closure`,
          content: `The best suture fails in a badly prepared wound. Before any stitch is placed:

1. Assess the patient first (airway, bleeding, associated injuries), then the wound: mechanism, age of the wound, contamination, and the function of nerves and tendons distal to it, tested before anaesthetic is given.
2. Give local anaesthesia. Lidocaine (lignocaine) 1% is standard; the commonly quoted maximum doses are about 3 mg/kg without adrenaline and about 7 mg/kg with adrenaline (sources differ slightly, and many cap the plain dose at 200 mg in adults). Bupivacaine is limited to about 2 mg/kg. Inject slowly through the wound edge with a fine needle; buffering and warming reduce pain. Adrenaline-containing solutions are now considered safe in healthy digits by most authorities, but avoid them where the circulation is already doubtful.
3. Irrigate generously with clean water or saline under moderate pressure; volume matters more than the solution used.
4. Explore under good light, remove foreign bodies and debride devitalised tissue conservatively, especially on the face.
5. Decide between primary closure and leaving the wound open. Clean wounds seen early are closed primarily. Heavily contaminated wounds, bites (other than most facial bites) and wounds with extensive dead tissue are better left open, dressed, and closed by **delayed primary closure** after about 3–5 days once clean.
6. Give tetanus prophylaxis according to immunisation status, and antibiotics only where indicated (bites, open fractures, heavy contamination).

The old teaching of a fixed "golden period" of six hours is now regarded as too rigid; the decision rests on contamination, site, blood supply and the patient rather than the clock alone.`,
        },
      ],
    },
    {
      title: `Alternatives to Sutures: Staples, Adhesives, Tapes`,
      content: `Sutures are not the only way to approximate tissue.

| Method | Advantages | Disadvantages | Best uses |
|---|---|---|---|
| Skin staples (stainless steel) | Fast; low tissue reaction; easy to remove | Less precise; cosmetically inferior on face; cost; need staple remover | Scalp, long trunk and limb incisions, emergency scalp lacerations |
| Tissue adhesive (octyl or butyl cyanoacrylate) | No needles; painless (good for children); waterproof barrier; no removal | Only for low-tension, clean, dry wounds; cannot be used on mucosa or across joints; cost | Short facial lacerations in children; skin layer over a subcuticular closure |
| Adhesive skin closure strips | Cheap; painless; no suture marks | Do not hold under tension; fall off in moist areas; poor on hairy skin | Small superficial lacerations; support after suture removal; pretibial flap lacerations in the elderly |
| Mechanical staplers (linear, circular) | Fast, reproducible anastomoses | Cost; staple-line bleeding; need appropriate tissue thickness | Gastrointestinal anastomosis, lung resection |
| Clips and vessel-sealing devices | Rapid haemostasis | Cost; clips can dislodge | Laparoscopic ligation of cystic artery and duct; large vessel sealing |

Meta-analyses comparing staples and sutures for skin closure have shown broadly similar results in many operations, but some trials (notably after orthopaedic surgery and caesarean section) have reported more wound complications or separation with staples. The choice should be guided by the site, cosmesis, cost and the surgeon's experience.`,
      subsections: [
        {
          title: `Using tissue adhesive correctly`,
          content: `1. Achieve haemostasis and clean the wound; adhesive is not a substitute for debridement.
2. Approximate the edges with fingers or forceps; for wounds with tension, place buried dermal sutures first.
3. Apply the adhesive in thin layers **on top of** the apposed edges, never into the wound (adhesive within the wound acts as a foreign body and prevents healing).
4. Protect the eye with gauze and position the patient so that adhesive cannot run into it when used near the eyelid.
5. Avoid ointments over the adhesive, which dissolve it; the film peels off in 5–10 days.`,
        },
      ],
    },
    {
      title: `Complications of Sutures and Their Management`,
      content: `Suture-related complications are common, frequently preventable, and a favourite topic of viva examiners.

| Complication | Cause | Prevention | Management |
|---|---|---|---|
| Surgical site infection | Braided material in contaminated wounds; excess suture; tight stitches; haematoma | Monofilament or triclosan-coated sutures in contaminated fields; minimal foreign material | Remove sutures over the abscess, drain, culture, antibiotics if cellulitis or systemic signs |
| Suture sinus | Non-absorbable braided knot (especially silk) acting as a persistent nidus | Avoid silk and braided non-absorbables in fascia and contaminated fields | Explore the sinus and remove the offending suture; sinus heals afterwards |
| Suture granuloma | Foreign body reaction to suture | Fine, inert, absorbable material; short ears | Excision of granuloma with the suture |
| "Spitting" sutures | Superficial buried absorbable sutures extruding | Bury knots deeply; use monofilament | Remove the extruding suture; reassure |
| Suture marks (cross-hatching) | Sutures left too long; tight sutures; large bites | Early removal; subcuticular or adhesive closure on the face | Scar revision if severe |
| Wound dehiscence | Sutures cutting through; knot failure; rapid absorption; infection; malnutrition | Correct material and technique; SL:WL at least 4:1; small bites | Burst abdomen: cover with moist sterile towels, resuscitate, return to theatre for closure |
| Incisional hernia | Poor fascial closure; infection; obesity; rapidly absorbable suture | Slowly absorbable monofilament, small bites | Elective repair, usually with mesh |
| Stone formation | Non-absorbable sutures in biliary or urinary tract | Absorbable material only | Endoscopic or surgical removal |
| Anastomotic leak | Ischaemia, tension, poor technique, knot failure | Correct principles of anastomosis | Resuscitation, source control, reoperation |
| Suture breakage or knot slippage | Crushing by instruments; inadequate throws; wrong size | Proper handling; adequate throws | Immediate repair; for ligature slippage, control bleeding |
| Allergy | Chromium salts, rarely others | Avoid chromic catgut in known chromate allergy | Remove and replace with synthetic |`,
      subsections: [
        {
          title: `Triclosan-coated sutures and infection`,
          content: `Triclosan is a broad-spectrum antiseptic incorporated into the coating of some absorbable sutures (polyglactin, poliglecaprone and polydioxanone). The World Health Organization global guidelines for the prevention of surgical site infection (2016, updated 2018) make a **conditional recommendation** to use triclosan-coated sutures to reduce surgical site infection, regardless of the type of surgery, based on moderate-quality evidence. NICE in the United Kingdom (NG125, 2019) advises considering them, especially in paediatric surgery. Later trials and meta-analyses have been mixed, so the size of the benefit in any given operation remains debated. Their extra cost must be weighed against the local infection rate; they do not replace basic measures such as asepsis, antibiotic prophylaxis given at the correct time, haemostasis and gentle technique.`,
        },
        {
          title: `Burst abdomen: an emergency suture failure`,
          content: `Classically the patient, around the fifth to eighth postoperative day, notices a sudden **serosanguinous ("pink fluid") discharge** from the abdominal wound, followed by evisceration of bowel. The serosanguinous discharge is a warning sign of fascial separation and should prompt examination of the wound.

1. Reassure the patient, lie him or her flat with knees flexed.
2. Cover the bowel with sterile towels soaked in warm saline; do not try to push it back on the ward.
3. Resuscitate with intravenous fluids, give analgesia and antibiotics, and correct electrolytes.
4. Return to theatre: clean, inspect for an intra-abdominal cause (abscess, leak), and close with mass closure using a slowly absorbable or non-absorbable monofilament, with or without retention sutures. If the abdomen cannot be closed without tension, use a temporary abdominal closure (vacuum dressing, mesh) rather than force it.
5. Address risk factors: malnutrition, anaemia, cough, distension, infection.

Dehiscence is associated with considerable mortality, largely reflecting the underlying illness, and a high incidence of later incisional hernia.`,
        },
        {
          title: `Needlestick injury and sharps safety`,
          content: `The surgeon is also at risk from sutures. Suture needles cause the majority of percutaneous injuries in theatre, most often during fascial closure and when the needle is held in the fingers. The risk of transmission after a needlestick from an infected source is approximately 0.3% for HIV, roughly 0.5–2% for hepatitis C (more recent estimates are at the lower end) and up to about 30% for hepatitis B from an e-antigen-positive source in a non-immune worker. These blood-borne viruses are prevalent in Nigeria, which makes prevention critical.

**Prevention:**

- Hepatitis B vaccination of all theatre staff, with documented antibody response.
- **Double gloving**, which reduces the number of inner glove perforations; change gloves regularly in long cases.
- **Hands-free (neutral zone) technique**: sharps are placed in a dish or magnetic mat, not handed directly.
- Never hold the needle in the fingers; use forceps to retrieve it and to hold tissue.
- Use **blunt-tip needles** for fascial closure where available; they reduce glove perforations.
- Do not recap or disassemble needles; dispose of them immediately into a sharps container; count needles.

**After injury:** encourage bleeding, wash with soap and water, report immediately, assess the source, and start HIV post-exposure prophylaxis according to national guidelines as soon as possible (ideally within hours and not beyond 72 hours). Give hepatitis B vaccine and, if indicated, immunoglobulin, and arrange follow-up testing.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Elderly and Pregnancy`,
      content: `**Children.** Suture removal is frightening and painful for a child, so wherever possible use methods that need no removal: absorbable subcuticular sutures, rapidly absorbable skin sutures (such as polyglactin rapide or fast-absorbing catgut) on the face and scalp, tissue adhesive, or adhesive strips. Use finer sutures (5-0 or 6-0 on the face) because children's skin is thin. Many simple lacerations can be closed under topical anaesthesia or brief sedation; for the uncooperative child with a complex facial wound, general anaesthesia is kinder and produces a better result. In paediatric bowel and vascular surgery, interrupted sutures are preferred for small vessels and ducts to allow growth, and absorbable monofilaments are favoured. Hypospadias and cleft lip surgery commonly use fine absorbable sutures (5-0 to 7-0) to avoid removal under a second anaesthetic.

**The elderly.** Skin is thin and fragile, with poor dermal collagen and poor blood supply, especially in patients on steroids. Pretibial lacerations and skin tears are common. Sutures tear through; tight closure causes necrosis of the flap. Prefer adhesive strips and gentle repositioning of the flap, supportive dressings and elevation, and suture only with very fine material and no tension. Healing is slower, so non-absorbable sutures may need to stay longer.

**Pregnancy.** Caesarean section is the commonest major operation in many Nigerian hospitals. The uterus is usually closed with absorbable polyglactin (or chromic catgut where that is all that is available) in one or two layers. Skin can be closed with absorbable subcuticular suture, interrupted sutures or staples; some trials have suggested fewer wound separations with sutures than with staples after caesarean section. Perineal and episiotomy repair should use rapidly absorbed synthetic material in a continuous technique where available, which reduces pain compared with catgut and interrupted repair. Avoid non-absorbable material in the vagina and perineum because of discomfort and the need for removal.

**Cervical cerclage** is the main exception: a McDonald (purse-string) or Shirodkar suture uses a strong non-absorbable material, commonly polyester tape (such as Mersilene) or a heavy monofilament, because it must hold for months. An elective transvaginal cerclage is usually removed at about 36–37 weeks, or earlier if labour starts or the membranes rupture, to avoid cervical laceration. The knot is left accessible with long ends so that it can be found and cut.`,
      subsections: [
        {
          title: `Patients with poor healing`,
          content: `Malnutrition, hypoalbuminaemia, anaemia, uncontrolled diabetes, jaundice, uraemia, chronic steroid use, HIV with low CD4 count, cancer, radiotherapy and smoking all delay healing. In these patients:

- Choose sutures with longer strength retention (PDS rather than polyglactin for fascia; nylon left a few days longer for skin).
- Avoid catgut, whose absorption is faster in malnourished and febrile patients.
- Correct the correctable before elective surgery: nutrition, glucose control, anaemia.
- Expect slower healing and plan suture removal accordingly, with adhesive strips afterwards.`,
        },
        {
          title: `Keloid-prone and darker skin`,
          content: `Keloids and hypertrophic scars are common in people of African descent and are a major concern in Nigerian practice. Sutures do not cause keloids, but tension, infection and inflammation worsen scarring. In keloid-prone patients:

- Place incisions along relaxed skin tension lines where possible.
- Close in layers with buried absorbable dermal sutures to take all tension off the skin.
- Use monofilament subcuticular closure and avoid cross-hatch marks; avoid reactive materials such as silk in the skin.
- Avoid unnecessary procedures on keloid-prone sites (presternal area, shoulders, earlobes).
- Consider early pressure therapy, silicone gel, or intralesional steroid for those with a strong history.`,
        },
      ],
    },
    {
      title: `Resource-Limited Practice and Skills Training`,
      content: `Many Nigerian hospitals work with incomplete suture stocks, patients who must buy their own sutures before surgery, and occasional shortages of the ideal material. Good judgement can still achieve safe results.

- **Know your substitutes.** If PDS is not available for fascial closure, looped nylon or polypropylene, used continuously with small bites and a 4:1 ratio, are acceptable non-absorbable alternatives (at the cost of occasional palpable knots or sinus). If polyglactin is unavailable for bowel, chromic catgut can be used for the inner layer in fast-healing tissue, but not for fascia. Silk remains acceptable for ligatures in clean fields.
- **Economise safely.** One packet can often close more than one layer; plan the suture length before opening; use instrument ties for expensive fine sutures. Never reuse a suture or a needle that was opened for another patient, and never resterilise single-use sutures: their strength, sterility and packaging integrity cannot be guaranteed.
- **Patient-purchased sutures.** When relatives buy sutures from outside vendors, check the packet integrity, the material, the size and the expiry date before use; counterfeit and expired products have been reported in many markets. Insist on recognised brands and suppliers.
- **Eyed needles and reels.** Where only eyed needles and reel catgut are available, use the finest possible needle, thread a short tail and remember that a double strand passes through tissue, so bites must be gentle.
- **Avoid improvisation that harms.** Ordinary sewing thread, fishing line and unsterile materials must never be used in tissue. Clean, approximated wounds can be closed with adhesive strips; contaminated wounds can be left open for delayed primary closure.`,
      subsections: [
        {
          title: `Teaching suturing and knot tying`,
          content: `Suturing is a motor skill learned by deliberate practice, not by watching. Simulation is cheap and effective:

- Knot-tying boards (a frame with a loop of elastic or a hook) teach square and surgeon's knots with both hands, one hand and instruments; aim for speed only after accuracy.
- Animal tissue (pig's trotters, chicken skin, bowel from the abattoir) allows practice of interrupted, mattress and subcuticular sutures, and of bowel anastomosis.
- Short, repeated sessions are better than single long ones. Juniors should be observed and corrected by a senior; poor habits (pushing the needle straight, grasping the swage, crossing hands to make granny knots) are hard to unlearn.
- Structured courses, such as basic surgical skills courses run by surgical colleges, standardise technique; assessment tools such as the Objective Structured Assessment of Technical Skills (OSATS) allow objective feedback.

Every registrar should be able to tie a secure square knot in a deep cavity with either hand, without looking, before being allowed to ligate a major pedicle unsupervised.`,
        },
        {
          title: `A practical decision algorithm`,
          content: `When choosing a suture at the table, ask five questions in order:

1. **How long does this tissue need support?** Days (mucosa, subcutaneous tissue): fast or medium absorbable. Weeks to months (fascia, tendon): slowly absorbable or non-absorbable. Permanent (vascular prosthesis, mesh): non-absorbable.
2. **Is the field contaminated or infected?** If yes, choose a monofilament, consider triclosan coating, and avoid braided non-absorbables such as silk.
3. **How strong is the tissue?** Choose the finest size that matches the tissue strength.
4. **Which needle?** Cutting or reverse cutting for skin and dense tissue; taper for bowel, vessels and soft tissue; blunt for parenchyma; curvature by depth.
5. **Will the suture be removed, and does cosmesis matter?** Subcuticular, absorbable or adhesive closure where removal is difficult or appearance matters.

Then tie the knot appropriate for that material, with the right number of throws, the right ear length and the knot placed away from the incision.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A suture must keep its strength until the tissue it supports can hold itself together; match the suture's breaking strength retention profile to the healing rate of the tissue.`,
    `Absorption time is not support time: polyglactin 910 supports a wound for about three weeks but takes 56–70 days to disappear; PDS gives useful support for about six weeks and is absorbed by about six to eight months.`,
    `Classify sutures by absorbability, origin and structure; monofilaments resist infection and pass smoothly, braids handle well and hold knots securely.`,
    `In USP sizing, more zeros means a finer suture; use the finest suture that matches the strength of the tissue.`,
    `Cutting (preferably reverse cutting) needles for skin, fascia and tendon; taper needles for bowel and vessels; blunt needles for friable parenchyma and to reduce needlestick injury.`,
    `Grasp the needle one-third to one-half of the way from the swage, enter tissue at 90 degrees and follow the needle's curve by rotating the wrist.`,
    `Approximate, do not strangulate: oedema tightens sutures, and tight sutures cause ischaemia, cut-out and wider scars.`,
    `A square knot is two flat throws in opposite directions under equal tension; granny and sliding knots slip unless squared and secured.`,
    `Monofilaments (nylon, polypropylene, PDS) need 5–6 throws; silk and braided polyglactin need about 3 throws.`,
    `Close the midline abdominal fascia with a continuous slowly absorbable monofilament, small bites and a suture length to wound length ratio of at least 4:1.`,
    `Avoid non-absorbable sutures in the biliary and urinary tracts (stone formation) and silk in contaminated wounds or fascia (chronic sinus).`,
    `Remove facial sutures early (3–5 days) to avoid cross-hatching; use absorbable, subcuticular or adhesive closure in children.`,
    `Double gloving, hands-free passing, never holding needles with fingers and blunt-tip needles for fascia reduce sharps injuries.`,
  ],

  examTips: [
    `When asked to "choose a suture", always justify it by the four axes: absorbability (healing time of tissue), structure (infection risk and handling), size (tissue strength) and needle (tissue resistance and depth).`,
    `Learn a small table of absorption profiles: catgut plain and chromic, Vicryl Rapide, Vicryl, Monocryl, PDS. Examiners frequently ask which suture retains strength longest; the answer among common absorbables is PDS (or polyglyconate).`,
    `Know Jenkins' 4:1 rule and the STITCH trial (small bites, 5 mm by 5 mm); in a viva on burst abdomen or incisional hernia, quote both.`,
    `Be able to demonstrate a two-handed square knot, a one-handed knot and an instrument tie at the OSCE station, and to explain the difference between a square, a granny and a surgeon's knot.`,
    `For anastomosis questions, state the principles first (blood supply, no tension, no distal obstruction, submucosal apposition), then the material (absorbable for bowel and ducts, polypropylene for vessels).`,
    `In questions on suture sinus or chronic discharge from an old scar, think of a non-absorbable braided suture (classically silk) as the nidus.`,
    `Remember the Elek and Conen experiment: a silk suture reduces the infecting dose of Staphylococcus aureus from about a million to about a hundred organisms.`,
  ],

  clinicalPearls: [
    `A serosanguinous "pink" discharge from a laparotomy wound around the first week is a burst abdomen until proved otherwise: look at the fascia, not just the skin.`,
    `If a monofilament knot keeps slipping, the throws are not laid flat. Reverse the tension on the strands to square the knot before adding throws.`,
    `On the face, align the vermilion border first with a single key stitch before closing the rest of the lip laceration; a 1 mm mismatch is visible.`,
    `A chronic discharging sinus in an old hernia or laparotomy scar usually ends when the infected non-absorbable knot is removed; antibiotics alone will not cure it.`,
    `Use undyed absorbable suture for subcuticular closure in thin or light skin, because a dyed strand can show through as a blue line.`,
    `When the scrub nurse hands you a monofilament, run it gently between gloved fingers to straighten its memory before starting a continuous closure.`,
    `For a deep pelvic ligature, push the knot down with the index finger to the tissue; pulling the strands upward lifts the pedicle and tears it.`,
    `If you cannot close skin without blanching, stop: undermine, add a deep layer, or plan a flap. Tighter sutures only produce necrosis and a wide scar.`,
  ],

  commonMistakes: [
    `Using rapidly absorbable suture (catgut or fast polyglactin) for abdominal fascia, leading to dehiscence and incisional hernia.`,
    `Closing a contaminated wound with braided silk, which harbours bacteria and leads to a chronic sinus.`,
    `Tying sutures too tightly, so that postoperative oedema strangulates the tissue and the sutures cut out.`,
    `Grasping the needle at the swage or near the point, which bends the needle, detaches the suture or blunts the tip.`,
    `Using a cutting needle on bowel or vessels, which leaves slits that leak, or a taper needle on skin, which bends and crushes the edges.`,
    `Crossing the hands in the same direction for both throws, producing a granny knot that slips.`,
    `Leaving facial skin sutures for 10–14 days, producing permanent cross-hatch marks.`,
    `Using non-absorbable sutures in the biliary tree or bladder, forming a nidus for stones.`,
    `Holding the needle with the fingers or passing it hand to hand, causing needlestick injury.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on basic surgical skills, wound healing and abdominal wall closure.`,
    `Kirk RM. Basic Surgical Techniques. 6th ed. Edinburgh: Churchill Livingstone Elsevier; 2010.`,
    `Trott AT. Wounds and Lacerations: Emergency Care and Closure. 4th ed. Philadelphia: Elsevier Saunders; 2012.`,
    `Ethicon. Wound Closure Manual. Somerville, NJ: Ethicon Inc. (manufacturer's technical manual on suture materials, needles and knot security).`,
    `Jenkins TPN. The burst abdominal wound: a mechanical approach. Br J Surg. 1976;63(11):873–876.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.`,
    `Elek SD, Conen PE. The virulence of Staphylococcus pyogenes for man; a study of the problems of wound infection. Br J Exp Pathol. 1957;38(6):573–586.`,
    `World Health Organization. Global guidelines for the prevention of surgical site infection. Geneva: WHO; 2016 (second edition 2018).`,
    `Hochberg J, Meyer KM, Marion MD. Suture choice and other methods of skin closure. Surg Clin North Am. 2009;89(3):627–641.`,
    `Kettle C, Dowswell T, Ismail KM. Absorbable suture materials for primary repair of episiotomy and second degree tears. Cochrane Database Syst Rev. 2010;(6):CD000006.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old man is undergoing elective midline laparotomy for a colonic tumour. The consultant asks which suture best combines a monofilament structure with the longest strength retention among the commonly used absorbable sutures for fascial closure. Which suture should be chosen?`,
      options: [
        `Polyglactin 910`,
        `Polydioxanone`,
        `Poliglecaprone 25`,
        `Chromic catgut`,
        `Polyglycolic acid`,
      ],
      correctAnswer: 1,
      explanation: `Polydioxanone (PDS) is an absorbable monofilament that retains at least half of its strength at four weeks and is absorbed by around six to seven months, which suits slowly healing fascia. Polyglactin 910 and polyglycolic acid are braided and give only about three weeks of useful support. Poliglecaprone 25 is a monofilament but loses most of its strength within two weeks, making it ideal for subcuticular closure rather than fascia. Chromic catgut is natural, unpredictable and loses strength quickly.`,
    },
    {
      id: 'q2',
      question: `A 38-year-old woman presents with a chronic discharging sinus at the site of an open inguinal hernia repair performed 18 months earlier in a private clinic. Ultrasound shows a small collection around a knot deep to the external oblique. Which suture was most likely used for the repair?`,
      options: [
        `Polypropylene`,
        `Polydioxanone`,
        `Nylon monofilament`,
        `Braided silk`,
        `Poliglecaprone 25`,
      ],
      correctAnswer: 3,
      explanation: `A chronic sinus at an old repair is classically caused by a braided non-absorbable suture, especially silk, whose interstices shelter bacteria from phagocytes and which provokes marked inflammation, forming a persistent nidus. Polypropylene and nylon are monofilaments with low reactivity and rarely cause sinuses, although knots can occasionally become infected. Polydioxanone and poliglecaprone are absorbable and would have disappeared long before 18 months. Treatment is exploration and removal of the offending knot.`,
    },
    {
      id: 'q3',
      question: `A house officer repairing a forearm laceration repeatedly bends the needle and complains that it will not pass through the skin. The needle has a round body tapering to a sharp point. What is the best change?`,
      options: [
        `Replace it with a reverse cutting needle`,
        `Replace it with a blunt taper needle`,
        `Use a larger-gauge suture on the same needle`,
        `Grasp the needle at the swage for more control`,
        `Push the needle straight through rather than rotating the wrist`,
      ],
      correctAnswer: 0,
      explanation: `Skin resists penetration, so a cutting needle is needed; a reverse cutting needle has its cutting edge on the outer curve, so it cuts away from the wound edge and is less likely to tear out. A taper needle is designed for soft tissue such as bowel and vessels and bends in skin. A blunt needle would be even worse. Changing suture size does not alter penetration. Grasping the swage weakens the needle, and pushing straight instead of following the curve tears tissue and bends the needle.`,
    },
    {
      id: 'q4',
      question: `During a cholecystectomy with exploration of the common bile duct, the registrar is about to close the choledochotomy. Which suture is most appropriate?`,
      options: [
        `3-0 braided silk interrupted`,
        `3-0 polypropylene continuous`,
        `2-0 nylon interrupted`,
        `3-0 braided polyester interrupted`,
        `4-0 or 5-0 absorbable monofilament such as PDS`,
      ],
      correctAnswer: 4,
      explanation: `Non-absorbable material in the biliary or urinary tract acts as a nidus for stone formation, so a fine absorbable suture is used; a monofilament such as PDS causes little reaction and retains strength long enough for the duct to heal. Silk and braided polyester are both non-absorbable and braided, combining stone formation with infection risk. Polypropylene and nylon are non-absorbable monofilaments: inert, but still permanent within the duct lumen. Size 2-0 is also too heavy for a bile duct.`,
    },
    {
      id: 'q5',
      question: `A scrub nurse hands you three suture packets labelled 2-0, 4-0 and 1, all of the same material. Which statement about their sizes is correct?`,
      options: [
        `4-0 is the thickest and 1 the finest`,
        `2-0 is thicker than 1`,
        `1 is the thickest and 4-0 the finest`,
        `All three have the same diameter, differing only in length`,
        `2-0 is the finest because it has the smallest number`,
      ],
      correctAnswer: 2,
      explanation: `In the USP system whole numbers above zero denote thick sutures, and the more zeros a size carries, the finer the suture. So size 1 is thicker than 0, which is thicker than 2-0, which is thicker than 4-0. Saying 4-0 is thickest reverses the logic. Size 2-0 is finer than 1, not thicker, and is not the finest of the three. USP numbers describe diameter, not length; strand length is stated separately on the packet.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old man undergoes laparotomy for a perforated typhoid ileum with gross faecal contamination. Which closure strategy for the fascia is most appropriate?`,
      options: [
        `Continuous mass closure with a looped slowly absorbable or non-absorbable monofilament`,
        `Interrupted braided silk sutures at 2 cm intervals`,
        `Continuous plain catgut in a single layer`,
        `Continuous braided polyglactin 910 rapide`,
        `Interrupted chromic catgut sutures tied tightly`,
      ],
      correctAnswer: 0,
      explanation: `In a contaminated abdomen, a monofilament minimises bacterial harbourage, and a slowly absorbable (PDS) or non-absorbable (nylon, polypropylene) material provides prolonged support for slowly healing fascia in a patient at high risk of dehiscence. Braided silk is likely to cause sinuses in a contaminated field. Plain and chromic catgut lose strength rapidly, especially in infection, and tight sutures strangulate tissue and cut out. Rapidly absorbable polyglactin gives too little support time for fascia.`,
    },
    {
      id: 'q7',
      question: `In the STITCH trial of elective midline laparotomy closure, which technique was associated with fewer incisional hernias at one year?`,
      options: [
        `Interrupted closure with braided polyglactin and 1 cm bites`,
        `Large bites (1 cm from the edge, 1 cm apart) with looped size 1 PDS`,
        `Small bites (about 5 mm from the edge, 5 mm apart) with 2-0 PDS`,
        `Layered closure of peritoneum and fascia separately with catgut`,
        `Retention sutures combined with continuous nylon`,
      ],
      correctAnswer: 2,
      explanation: `STITCH randomised patients to small bites, about 5 mm from the edge and 5 mm apart with 2-0 PDS on a small needle, or large bites with looped size 1 PDS; small bites significantly reduced incisional hernia at one year without more wound complications. The large-bite arm was the comparator that performed worse. Interrupted braided closure, separate catgut layers and retention sutures were not tested in that trial and are not recommended as routine practice by the European Hernia Society.`,
    },
    {
      id: 'q8',
      question: `A 25 cm midline laparotomy wound is closed with a continuous suture. To meet Jenkins' rule, what is the minimum length of suture that should be used within the wound?`,
      options: [
        `25 cm`,
        `50 cm`,
        `60 cm`,
        `75 cm`,
        `100 cm`,
      ],
      correctAnswer: 4,
      explanation: `Jenkins showed that a continuous closure must allow for wound elongation with distension, requiring a suture length to wound length ratio of at least 4:1; for a 25 cm wound that means at least 100 cm of suture in the closure. Ratios of 1:1, 2:1 or 3:1 (25, 50 or 75 cm) are associated with tight closure, sutures cutting through and more incisional hernias. A ratio of 2.4:1 (60 cm) is also inadequate. Small bites naturally raise the ratio.`,
    },
    {
      id: 'q9',
      question: `A registrar ligating the ovarian pedicle during an oophorectomy wants to ensure the ligature cannot slip off the short, broad pedicle. What is the best technique?`,
      options: [
        `A single free tie with a granny knot`,
        `A transfixion ligature passed through the pedicle and tied around it`,
        `Coagulation with monopolar diathermy only`,
        `A sliding half-hitch knot without squaring`,
        `A single free tie of fine 4-0 polypropylene`,
      ],
      correctAnswer: 1,
      explanation: `A transfixion (suture) ligature is passed through the pedicle on a needle before being tied around it, anchoring it so it cannot slip off a short or broad pedicle. A granny knot is crossed and slips under load. Monopolar diathermy alone is unreliable for a vascular pedicle of this size. Unsquared sliding half-hitches can loosen. A fine 4-0 polypropylene free tie is both too weak for a large pedicle and, as a monofilament, prone to knot slippage without many throws.`,
    },
    {
      id: 'q10',
      question: `A 6-year-old girl has a clean 2 cm laceration on the forehead with well-apposed edges and minimal tension. The family is anxious about suture removal. What is the best method of closure?`,
      options: [
        `Interrupted 3-0 nylon, removed at 10 days`,
        `Interrupted 4-0 silk, removed at 7 days`,
        `Skin staples, removed at 7 days`,
        `Tissue adhesive applied over the apposed edges`,
        `Vertical mattress 3-0 polypropylene`,
      ],
      correctAnswer: 3,
      explanation: `For a short, clean, low-tension facial laceration in a child, tissue adhesive applied on top of apposed edges gives a good cosmetic result, avoids needles and avoids suture removal. Nylon 3-0 is too thick for the face, and removal at 10 days risks cross-hatching. Silk is reactive and should not be used on facial skin. Staples give poor cosmesis on the face. Vertical mattress sutures of 3-0 polypropylene are unnecessary for a low-tension wound and leave marks.`,
    },
    {
      id: 'q11',
      question: `A trainee ties a polypropylene suture on a vascular anastomosis with two flat throws in opposite directions. The consultant asks him to add more throws. Why?`,
      options: [
        `Polypropylene is braided and frays`,
        `Two opposite throws always form a granny knot`,
        `Polypropylene loses strength within two weeks`,
        `Polypropylene is a smooth monofilament with memory and low knot security`,
        `Extra throws reduce the thrombogenicity of the suture line`,
      ],
      correctAnswer: 3,
      explanation: `Polypropylene is a smooth monofilament with memory and a low coefficient of friction, so a square knot of two throws can loosen; five to six throws are recommended. It is not braided, so fraying is not the issue. Two flat throws in opposite directions form a square, not a granny, knot. Polypropylene retains its strength indefinitely, which is why it is used for vessels. Additional throws add foreign material and do not reduce thrombogenicity.`,
    },
    {
      id: 'q12',
      question: `A 78-year-old woman on long-term prednisolone sustains a pretibial skin-flap laceration after a fall. The flap is thin and viable. What is the most appropriate management?`,
      options: [
        `Trim the flap and close the defect with tight interrupted 3-0 nylon`,
        `Reposition the flap with adhesive strips, supportive dressing and elevation`,
        `Close with vertical mattress 2-0 silk to evert the edges`,
        `Excise the flap and apply staples to the defect`,
        `Close with continuous locking chromic catgut`,
      ],
      correctAnswer: 1,
      explanation: `Elderly, steroid-treated skin is thin with poor collagen; sutures tear through and tight closure causes flap necrosis. The best approach is to lay the flap back, hold it with adhesive strips, dress it supportively and elevate the leg. Tight nylon sutures cut through and strangulate the flap. Silk mattress sutures are reactive and too tight for fragile skin. Excising a viable flap wastes tissue, and staples cannot hold fragile skin. Locking catgut strangulates the flap edge.`,
    },
    {
      id: 'q13',
      question: `A 40-year-old woman has a facial laceration closed with 5-0 nylon. When should the sutures be removed to minimise suture marks?`,
      options: [
        `At 10–14 days`,
        `At 14–21 days`,
        `At 7–10 days`,
        `Not removed; nylon will absorb`,
        `At 3–5 days, with adhesive strip support`,
      ],
      correctAnswer: 4,
      explanation: `Facial skin heals fast because of its rich blood supply, and epithelium grows along suture tracks from about the end of the first week, producing permanent cross-hatch marks. Sutures are therefore removed at 3–5 days with adhesive strips for support. Removal at 7–10 days suits the scalp; 10–14 days suits the trunk and lower limb, and 14–21 days the palms, soles and over joints. Nylon is classified as non-absorbable and must be removed.`,
    },
    {
      id: 'q14',
      question: `On the fifth day after an emergency laparotomy, a malnourished 55-year-old man notices a large amount of pink serous fluid soaking his dressing. The skin sutures are intact. What is the most likely diagnosis?`,
      options: [
        `Impending fascial dehiscence (burst abdomen)`,
        `Superficial wound seroma only`,
        `Anastomotic leak with an enterocutaneous fistula`,
        `Spitting of buried absorbable sutures`,
        `Suture allergy to chromium salts`,
      ],
      correctAnswer: 0,
      explanation: `A serosanguinous ("pink fluid") discharge around the fifth to eighth day is the classic warning sign of fascial separation, even when the skin sutures are intact, particularly in malnourished emergency patients. A seroma is usually straw-coloured and less sudden. An enterocutaneous fistula discharges enteric content, not pink serous fluid. Spitting sutures produce a small extruding strand later, and chromate allergy causes local inflammation, not copious fluid. The wound must be examined and the patient prepared for theatre.`,
    },
    {
      id: 'q15',
      question: `A medical student practising knot tying keeps one strand taut and wraps the other around it for each throw. The knot runs easily along the strand but loosens. What has she created?`,
      options: [
        `A surgeon's knot`,
        `A square knot`,
        `A sliding knot made of half-hitches`,
        `A granny knot`,
        `A Roeder knot`,
      ],
      correctAnswer: 2,
      explanation: `Holding one strand under tension while wrapping the other converts each throw into a half-hitch that slides along the taut strand: a sliding knot. It can be useful in deep cavities but must be squared by reversing tension and secured with extra throws. A surgeon's knot has a double first throw. A square knot needs equal, opposite tension with flat throws. A granny knot is crossed but not sliding. A Roeder knot is a specific pretied extracorporeal laparoscopic knot.`,
    },
    {
      id: 'q16',
      question: `A surgeon closing a clean thyroidectomy incision wants the best cosmetic result without suture marks or the need for removal. Which closure is most appropriate?`,
      options: [
        `Interrupted 3-0 silk`,
        `Skin staples`,
        `Subcuticular 4-0 or 5-0 poliglecaprone 25`,
        `Vertical mattress 4-0 nylon`,
        `Continuous locking 3-0 chromic catgut`,
      ],
      correctAnswer: 2,
      explanation: `A subcuticular (intradermal) closure with a fine, low-reactivity absorbable monofilament such as poliglecaprone 25 leaves no cross-hatching, does not need removal and suits a clean neck wound. Silk is reactive, braided and leaves marks. Staples are fast but cosmetically inferior in the neck. Vertical mattress sutures give eversion but leave additional marks and are unnecessary in a low-tension incision. Locking chromic catgut causes inflammation and strangulates the skin edges.`,
    },
    {
      id: 'q17',
      question: `A vascular surgeon is performing a femoral artery to prosthetic graft anastomosis. Which suture is most appropriate?`,
      options: [
        `5-0 polypropylene on a taper needle`,
        `5-0 polyglactin 910 on a taper needle`,
        `5-0 braided silk on a cutting needle`,
        `5-0 chromic catgut on a taper needle`,
        `5-0 poliglecaprone on a reverse cutting needle`,
      ],
      correctAnswer: 0,
      explanation: `An anastomosis to a prosthetic graft never becomes self-supporting, so permanent, inert, non-thrombogenic monofilament polypropylene on a taper needle (which leaves a round, leak-resistant hole) is standard. Polyglactin, chromic catgut and poliglecaprone are absorbable; when absorbed, the anastomosis may disrupt and form a false aneurysm. Braided silk is thrombogenic and harbours bacteria, and a cutting needle would slit the vessel wall, causing bleeding from the needle holes.`,
    },
    {
      id: 'q18',
      question: `A theatre in a district hospital has no PDS. A surgeon must close the midline fascia of a high-risk emergency laparotomy. Which is the most acceptable alternative?`,
      options: [
        `Continuous plain catgut`,
        `Interrupted braided silk`,
        `Continuous polyglactin 910 rapide`,
        `Continuous looped nylon with small bites and a suture to wound length ratio of at least 4:1`,
        `Interrupted chromic catgut with large bites`,
      ],
      correctAnswer: 3,
      explanation: `Where slowly absorbable monofilaments are unavailable, a continuous non-absorbable monofilament such as looped nylon (or polypropylene) gives prolonged support with low infection risk; the cost is occasional palpable knots or sinus. Plain and chromic catgut lose strength within days to weeks, faster in infection. Braided silk in a contaminated abdomen predisposes to chronic sinus. Rapidly absorbable polyglactin loses strength within two weeks. Large bites with catgut combine both rapid absorption and tissue cut-out.`,
    },
    {
      id: 'q19',
      question: `During a ward procedure a resident sustains a deep needlestick injury from a suture needle used on a patient with unknown HIV and hepatitis B status. The resident has a documented protective anti-HBs level. What is the most appropriate immediate action?`,
      options: [
        `Squeeze the wound hard and apply bleach to the skin`,
        `Wash with soap and water, report immediately, assess the source and start HIV post-exposure prophylaxis promptly if indicated`,
        `Wait for the source patient's results before any action`,
        `Give hepatitis B immunoglobulin and a full vaccine course`,
        `Take no action because suture needles are solid and cannot transmit infection`,
      ],
      correctAnswer: 1,
      explanation: `First aid is gentle bleeding and washing with soap and water, followed by immediate reporting, risk assessment of the source and prompt initiation of HIV post-exposure prophylaxis where indicated, ideally within hours and not beyond 72 hours. Caustic agents such as bleach damage skin and are not recommended. Waiting for results delays effective prophylaxis. A vaccinated responder does not need hepatitis B immunoglobulin. Solid needles carry lower risk than hollow ones but can transmit blood-borne viruses.`,
    },
    {
      id: 'q20',
      question: `A surgeon performing a single-layer extramucosal small bowel anastomosis wants the layer that provides the greatest holding strength. Which layer must each bite include?`,
      options: [
        `Mucosa only`,
        `Serosa only`,
        `Muscularis propria only`,
        `Mesentery`,
        `Submucosa`,
      ],
      correctAnswer: 4,
      explanation: `The submucosa, rich in collagen, is the strongest layer of the bowel wall and provides the holding power of an intestinal suture; extramucosal bites include serosa, muscularis and submucosa but exclude the mucosa. Mucosa alone has little holding strength, and extramucosal technique deliberately leaves it out to limit eversion and narrowing. Serosa alone tears easily. Muscularis propria provides less holding strength than submucosa. Including mesentery risks compromising blood supply to the anastomosis.`,
    },
    {
      id: 'q21',
      question: `A surgeon tying a deep ligature in the pelvis pulls both strands upwards towards himself to tighten the knot. The pedicle tears. What should he have done?`,
      options: [
        `Used a granny knot to reduce tension`,
        `Used an instrument tie for deep ligatures`,
        `Tied with a fine monofilament instead`,
        `Made a single throw only`,
        `Pushed the knot down to the tissue with the index finger, applying opposite tension at the tissue level`,
      ],
      correctAnswer: 4,
      explanation: `In deep cavities the knot must be advanced to the tissue with the index finger, applying tension in opposite directions at the level of the pedicle; pulling upward lifts and tears the tissue. A granny knot slips and does not reduce tension. Instrument ties are less secure and difficult in deep spaces. A fine monofilament is less secure and may cut through. A single throw is never secure for a vascular pedicle and would unravel.`,
    },
    {
      id: 'q22',
      question: `A 28-year-old woman has a second-degree perineal tear after vaginal delivery in a well-equipped unit. Which repair is supported by evidence to reduce short-term perineal pain?`,
      options: [
        `Interrupted chromic catgut throughout`,
        `Interrupted nylon to skin, removed at 7 days`,
        `Continuous repair with a rapidly absorbable synthetic suture`,
        `Interrupted braided silk throughout`,
        `Leaving the tear unsutured in all cases`,
      ],
      correctAnswer: 2,
      explanation: `Systematic reviews have shown that synthetic absorbable sutures, especially rapidly absorbed polyglactin, cause less short-term pain and analgesic use than catgut, and a continuous technique reduces pain compared with interrupted repair. Chromic catgut causes more inflammation and pain. Nylon in the perineum needs removal and causes discomfort. Silk is reactive, non-absorbable and inappropriate. While some small tears heal unsutured, leaving a second-degree tear unrepaired as a rule is not supported.`,
    },
    {
      id: 'q23',
      question: `A registrar closing a long laparotomy wound sustains a glove puncture while tying the fascia. Which single intervention most reliably reduces sharps injuries during fascial closure?`,
      options: [
        `Using blunt-tip suture needles for fascial closure`,
        `Using a straight hand-held needle`,
        `Holding the needle with the fingers for better control`,
        `Passing loaded needle holders hand to hand`,
        `Using a cutting needle to penetrate fascia faster`,
      ],
      correctAnswer: 0,
      explanation: `Blunt-tip needles penetrate fascia and muscle but rarely puncture gloves, and their use for fascial closure reduces surgeons' glove perforations and needlestick injuries. Straight hand-held needles increase finger injuries. Holding the needle with the fingers is a classic cause of needlestick. Passing sharps hand to hand rather than through a neutral zone increases injuries. Cutting needles are sharper and increase, not reduce, injury risk.`,
    },
    {
      id: 'q24',
      question: `A trainee is using an instrument tie to close skin with 4-0 nylon. The knots keep untying. Which error is most likely?`,
      options: [
        `Using nylon, which cannot be tied with instruments`,
        `Cutting the ears too long`,
        `Using a reverse cutting needle`,
        `Wrapping the suture around the needle holder in the same direction for each throw`,
        `Placing the knot to one side of the incision`,
      ],
      correctAnswer: 3,
      explanation: `To produce a square knot with an instrument tie, the direction of wrapping must alternate and the hands must change position across the wound after each throw; wrapping in the same direction produces a granny knot that slips, especially with a smooth monofilament like nylon. Nylon can be tied perfectly well with instruments. Long ears do not cause untying; with nylon they should be left longer. The needle type does not affect knot security. Placing the knot to one side is recommended practice.`,
    },
    {
      id: 'q25',
      question: `A surgeon chooses a braided absorbable suture for closure of the subcutaneous layer in a clean elective hernia repair. Which property of braided sutures makes them easier to use than monofilaments?`,
      options: [
        `Lower bacterial adherence`,
        `Better handling and knot security with fewer throws`,
        `Less tissue drag`,
        `Absence of capillarity`,
        `Greater memory`,
      ],
      correctAnswer: 1,
      explanation: `Braided sutures are pliable and their surface friction lets knots bed down securely with few throws, which makes them easier to handle and tie. Lower bacterial adherence, less tissue drag and absence of capillarity are advantages of monofilaments, not braids; braided interstices harbour bacteria and wick fluid. Memory is a disadvantage, typical of monofilaments such as nylon and PDS, and makes handling harder rather than easier.`,
    },
  ],
};

export default article;
