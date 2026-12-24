import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Sutures and Surgical Instruments: A Comprehensive Guide to Selection, Handling and Technique`,

  overview: `Every operation, from the toilet and suture of a scalp laceration in the emergency room to a bowel anastomosis in theatre, depends on two practical skills: dividing and handling tissue without needless injury, and bringing tissue back together so that it heals. Sutures and surgical instruments are the tools of those two skills. They are so familiar that juniors often stop thinking about them, and that is exactly when mistakes happen: a braided suture left in a contaminated wound becomes a chronic sinus, a cutting needle tears friable bowel, a toothed forceps crushes the skin edge of a child's face, and a scalpel passed carelessly across the table ends in a needlestick injury and a blood-borne virus scare.

This lecture builds the subject from first principles. We begin with the biology of wound healing, because the purpose of a suture is simply to hold tissue together until the tissue's own collagen can take over, and the time that takes differs between skin, fascia, bowel, tendon and blood vessel. We then describe the physical properties that make one suture behave differently from another, the classification of suture materials, the commonly available materials in detail, suture sizing and the anatomy of the surgical needle. We cover the alternatives to sutures (staples, tissue adhesives and adhesive strips), the principles of knot tying, and the standard suturing techniques with step-by-step instructions. A section on choosing suture and needle for each tissue, and on when to remove skin sutures, brings these together.

The second half of the lecture deals with surgical instruments: the families of instruments, how to recognise and hold the common ones, how to pass them safely, and how they are counted, cleaned and sterilised. We close with the complications of sutures and instruments, special groups (children, older patients, pregnant women and people prone to keloids), and practice in resource-limited settings such as many hospitals in Nigeria and West Africa, where the ideal suture may not be on the shelf and the instrument set may have been in service for decades.

For the medical student on a first surgical posting, the goal is to understand why each choice is made so that the names on the suture packet start to mean something. For the house officer, the goal is to close a wound competently, choose sensibly when the preferred material is unavailable, recognise suture-related complications on the ward, and keep yourself and your team safe from sharps.`,

  learningObjectives: [
    `Explain how the phases of wound healing and the gain in wound tensile strength determine how long a suture must hold each type of tissue.`,
    `Describe the physical properties of suture materials (tensile strength, knot security, memory, capillarity, tissue reactivity and absorption profile) and their clinical consequences.`,
    `Classify sutures by origin, absorbability and structure, and compare the commonly available absorbable and non-absorbable materials.`,
    `Describe the parts of a surgical needle, the shapes and point types available, and match needle type to tissue.`,
    `Perform and explain the indications for simple interrupted, continuous, mattress, subcuticular and deep dermal sutures, and tie secure square and surgeon's knots.`,
    `Select an appropriate suture material, size and needle for skin, fascia, bowel, vessels and tendon, and state the usual timing of skin suture removal by body region.`,
    `Identify the common cutting, grasping, clamping, holding and retracting instruments, hold them correctly and pass sharps safely.`,
    `Recognise and manage suture-related complications, including stitch abscess, suture sinus, wound dehiscence, suture marks, hypertrophic scars and keloids.`,
    `Adapt suture and instrument choices to children, older patients, pregnant women and resource-limited settings without compromising safety.`,
  ],

  sections: [
    {
      title: `Introduction and Historical Background`,
      content: `A suture is any strand of material used to ligate a blood vessel or to approximate tissue. A ligature is a suture tied around a structure (usually a vessel or duct) to occlude it; a stitch is a single passage of a suture through tissue. The term surgical instrument covers the hand-held tools used to cut, dissect, grasp, hold, clamp, retract and suture tissue, together with suction devices and energy instruments such as diathermy.

The house officer meets sutures every day: closing lacerations in the emergency department, securing drains and central lines, closing skin at the end of operations, and removing sutures on the ward. Instruments are equally ubiquitous: the dressing pack, the suture pack, the minor operations set and the major laparotomy set. Competence in both is assessed in every surgical examination, often with the instrument or packet in the candidate's hand.`,
      subsections: [
        {
          title: `A brief history`,
          content: `Closure of wounds is one of the oldest surgical acts. Ancient Egyptian and Indian surgeons used linen, plant fibres and animal sinew, and Sushruta described suturing with a variety of materials. Galen, in the second century, is usually credited with describing ligatures of silk and gut. The modern era began with Joseph Lister, who in the late nineteenth century treated catgut with carbolic acid and later chromic acid in pursuit of a sterile, absorbable ligature. William Halsted championed fine silk, gentle tissue handling and meticulous haemostasis, principles that still define good technique.

The most important change of the twentieth century was the arrival of synthetic materials. Nylon and polyester were followed by polypropylene, and in the 1970s by the synthetic absorbable polymers polyglycolic acid and polyglactin 910, then polydioxanone and poliglecaprone. Synthetic sutures are absorbed predictably by hydrolysis rather than unpredictably by enzymes, and provoke far less inflammation than natural materials. The attachment of the needle directly to the suture (the swaged or atraumatic needle) removed the double strand and bulky eye that tore tissue with older eyed needles.

Catgut has been withdrawn in Europe and several other regions since around 2001 because of theoretical concern about transmission of bovine spongiform encephalopathy, but it remains available and widely used in parts of Africa and Asia because it is cheap.`
        },
        {
          title: `Why the choice matters`,
          content: `The wrong suture, needle or technique can produce the following problems, each of which is preventable:

- Wound dehiscence or incisional hernia when the suture loses strength before the tissue has healed, or cuts through tissue
- Surgical site infection, chronic sinus or stitch abscess when a braided non-absorbable suture is left in a contaminated field
- Anastomotic leak or stricture when bowel is handled roughly or closed under tension with an inappropriate material
- Ugly cross-hatched suture marks, hypertrophic scars or keloids when skin sutures are tied too tightly or left in too long
- Needlestick and sharps injuries to the operator, assistant and scrub nurse

Good closure is not mainly about the material. Tissue that is well perfused, clean, accurately apposed and free of tension heals well with almost any reasonable suture; tissue that is ischaemic, infected or under tension will fail whatever suture is used.`
        },
      ],
    },
    {
      title: `Wound Healing: What the Suture Must Support`,
      content: `A suture is a temporary scaffold. Its job is to hold the wound edges together, without strangling them, until the wound has gained enough strength of its own. To choose wisely, you need to know how healing progresses and how strong each tissue becomes over time.`,
      subsections: [
        {
          title: `The phases of healing`,
          content: `Healing proceeds through overlapping phases:

| Phase | Approximate timing | Main events | Relevance to sutures |
|---|---|---|---|
| Haemostasis | Minutes | Platelet plug, fibrin clot | Clot gives almost no strength; the suture holds everything |
| Inflammation | Days 1–4 | Neutrophils then macrophages clear debris and bacteria | Every suture provokes some inflammation; natural materials provoke most |
| Proliferation | Day 4 to about week 3 | Fibroblasts lay down collagen, angiogenesis, epithelialisation | Wound gains strength rapidly; skin is sealed within about 48 hours of accurate apposition |
| Remodelling | Week 3 to 12–18 months | Collagen cross-linking and reorganisation | Strength rises slowly to a plateau; scar matures and softens |

A wound has very little intrinsic strength in the first week: roughly 5–10% of normal at one week. By about three weeks it reaches around 20%, and by three months about 50–80%. A healed wound never fully regains the strength of unwounded tissue; the maximum is usually quoted as about 80%.`
        },
        {
          title: `Different tissues, different timetables`,
          content: `Tissues gain strength at different rates, and this is the single most important principle in suture selection:

| Tissue | Healing characteristics | Suture requirement |
|---|---|---|
| Skin of face and scalp | Excellent blood supply, heals quickly | Short support; sutures out early |
| Skin of trunk and limbs | Slower; under more tension | Longer support |
| Linea alba and fascia | Slow, regains strength over months | Slowly absorbable or non-absorbable, held for at least six weeks |
| Gastrointestinal tract | Submucosa is the strength layer; heals fast in well perfused bowel | Absorbable suture holding for 2–3 weeks is enough |
| Tendon | Very slow; weakest around days 7–10 after repair | Strong, long-lasting or permanent suture |
| Blood vessels | Intima heals rapidly, but a prosthetic graft never incorporates fully | Permanent monofilament (polypropylene) |
| Urinary and biliary tract | Urine and bile promote stone formation on permanent material | Absorbable only |

Two consequences follow. First, a suture that loses its strength faster than the tissue gains it will fail, and the classic example is rapid-absorbing material used in the abdominal wall. Second, a permanent suture in a tissue that heals quickly gives no benefit and adds a lifelong foreign body that can harbour infection or form stones.`
        },
        {
          title: `Factors that impair healing`,
          content: `Local factors include infection, ischaemia (sutures tied too tightly, devitalised tissue), tension, haematoma, foreign bodies, previous radiotherapy and movement. Systemic factors include malnutrition and hypoalbuminaemia, diabetes mellitus, anaemia, jaundice, uraemia, advanced malignancy, corticosteroids and other immunosuppressants, smoking, HIV infection with low CD4 counts, and old age. In these patients the surgeon should expect slower healing, choose a suture that holds longer, and delay removal of skin sutures.

Sutures themselves damage tissue. Each stitch causes ischaemia of the tissue it encircles, and tissue within the loop that is strangled will die. The commonest technical error is tying sutures too tightly: the edges should be apposed, not blanched. Wound oedema in the first 24–48 hours tightens any suture further, so a stitch that looks snug at closure can be cutting through by the next day.`
        },
        {
          title: `Intention of healing and wound classes`,
          content: `Whether a wound should be sutured at all is decided before any suture is chosen.

| Mode of healing | What happens | Typical examples |
|---|---|---|
| Primary intention | Edges apposed at the time of injury or surgery; minimal granulation, narrow scar | Clean surgical incisions, clean lacerations seen early |
| Secondary intention | Wound left open; fills with granulation tissue, contracts and epithelialises from the edges | Abscess cavities, pilonidal wounds, heavily contaminated or infected wounds |
| Tertiary intention (delayed primary closure) | Wound left open and dressed, then closed after about 3–5 days once clean | Contaminated trauma, many bites, gunshot and late-presenting wounds |

The surgical wound classification (originating in the United States National Research Council study of the 1960s and adopted by the CDC) predicts the risk of surgical site infection and guides both antibiotic prophylaxis and suture choice:

| Class | Definition | Example | Suture implication |
|---|---|---|---|
| Clean | Non-traumatic, no inflammation, respiratory, alimentary and genitourinary tracts not entered | Hernia repair, thyroidectomy | Any appropriate material; permanent implants and mesh acceptable |
| Clean-contaminated | A hollow tract entered under controlled conditions without unusual spillage | Elective cholecystectomy, elective colectomy | Prefer synthetic absorbables and monofilaments |
| Contaminated | Fresh traumatic wounds, major break in asepsis, gross spillage from the gut | Open fracture seen early, enterotomy with spillage | Monofilament only; avoid braided non-absorbables; consider delayed skin closure |
| Dirty | Old traumatic wounds, devitalised tissue, established infection or perforated viscus | Faecal peritonitis, abscess, typhoid perforation | Monofilament only; skin often left open or closed late |

In Nigerian practice, emergency laparotomy for typhoid perforation or peritonitis is a dirty operation in which the skin is frequently left open, or closed loosely with widely spaced interrupted sutures, because primary skin closure carries a high infection rate.`
        },
      ],
    },
    {
      title: `Physical Properties of Suture Materials`,
      content: `No single suture is ideal for every purpose. The ideal suture would be sterile, strong for its size, easy to handle, knot securely, provoke minimal tissue reaction, resist infection, be absorbed once its job is done, be non-allergenic, non-carcinogenic and cheap. Real materials trade these properties against each other, and understanding the trade-offs lets you choose rationally.`,
      subsections: [
        {
          title: `Strength and its loss over time`,
          content: `**Tensile strength** is the force a suture can withstand before breaking, and depends on material and diameter. Knot tensile strength, the strength measured with a knot in place, is lower, because the knot is always the weakest point. **Breaking strength retention** describes how much strength remains in the tissue over time; for absorbable sutures it is quoted as a percentage at a given number of days. Strength retention and absorption are different things: polyglactin 910 keeps only about half its strength at three weeks and has little useful strength left by about four to five weeks, but the material is not fully absorbed until about two months.

Infection, fever, raised pH (as in urine infected with urea-splitting organisms) and exposure to pancreatic or gastric secretions all speed the loss of strength of absorbable sutures, especially natural ones.`
        },
        {
          title: `Handling, memory and knot security`,
          content: `**Handling** describes how pliable the suture is and how easily it runs through tissue and ties. Silk is the benchmark for handling. **Memory** is the tendency of a suture to return to its packaged shape; monofilament nylon and polypropylene have high memory, so knots tend to loosen and more throws are needed. **Knot security** is the force needed to make a knot slip; braided sutures have high knot security, smooth monofilaments low. **Plasticity** is the ability to stretch and stay stretched (polypropylene does this, so it accommodates wound swelling), and **elasticity** is the ability to stretch and return (useful in skin where oedema develops).

**Tissue drag** (friction as the suture passes through tissue) is higher with braided materials, which "saw" through delicate tissue. Coating of braided sutures (for example the coating on polyglactin 910 or polyester) reduces drag but also reduces knot security.`
        },
        {
          title: `Capillarity and infection`,
          content: `**Capillarity** is the ability of a suture to wick fluid along its length, and braided multifilament sutures do this through the interstices between their fibres. Bacteria lodged in these spaces are protected from neutrophils and antibiotics, so a braided non-absorbable suture in a contaminated wound may become a persistent focus of infection that does not resolve until the suture is removed. This is the mechanism of the chronic suture sinus. Monofilament sutures have no interstices and are preferred in contaminated and dirty fields.

**Tissue reactivity** is the inflammatory response provoked by the material. Natural materials (gut, silk, cotton, linen) provoke the most reaction; synthetic absorbables provoke a moderate reaction during hydrolysis; polypropylene and stainless steel provoke the least. Reaction increases with the amount of material, so use the finest suture that will do the job and cut ends short where appropriate.`
        },
        {
          title: `Antibacterial coated sutures`,
          content: `Sutures coated or impregnated with the antiseptic triclosan are available in absorbable braided and monofilament forms. Meta-analyses of randomised trials suggest they reduce surgical site infection, and the World Health Organization global guidelines on prevention of surgical site infection (2016, updated 2018) make a conditional recommendation for their use regardless of the type of surgery. The UK NICE guideline also advises considering them. They cost more than plain sutures, and they are no substitute for good technique, antisepsis and appropriate antibiotic prophylaxis.`
        },
      ],
    },
    {
      title: `Classification of Sutures`,
      content: `Sutures are classified in three independent ways: by origin, by fate in tissue and by physical structure. Any given suture is described by all three; for example, polyglactin 910 is synthetic, absorbable and braided, while polypropylene is synthetic, non-absorbable and monofilament.

| Basis | Categories | Examples |
|---|---|---|
| Origin | Natural | Catgut (plain, chromic), silk, linen, cotton |
| Origin | Synthetic | Polyglactin 910, polyglycolic acid, polydioxanone, poliglecaprone 25, nylon, polypropylene, polyester |
| Origin | Metallic | Stainless steel wire |
| Fate | Absorbable | Catgut, polyglactin 910, polyglycolic acid, poliglecaprone 25, polydioxanone, polyglyconate |
| Fate | Non-absorbable | Silk, nylon, polypropylene, polyester, steel |
| Structure | Monofilament | Nylon, polypropylene, polydioxanone, poliglecaprone 25, steel wire |
| Structure | Multifilament (braided or twisted) | Silk, polyglactin 910, polyglycolic acid, polyester, braided nylon |`,
      subsections: [
        {
          title: `Absorbable versus non-absorbable`,
          content: `An absorbable suture loses most of its tensile strength within about 60 days of placement and is eventually removed by the body. Natural absorbables (catgut) are digested by proteolytic enzymes of inflammatory cells, a process that is variable and speeded by infection, so catgut may disappear early in an infected wound. Synthetic absorbables are broken down by hydrolysis, which is more predictable and less inflammatory.

A non-absorbable suture resists degradation and either stays in the tissue permanently (encapsulated by fibrous tissue) or is removed, as with skin sutures. Silk is classified as non-absorbable by the United States Pharmacopeia even though it slowly degrades over a year or more, so it should not be relied on for permanent strength.`
        },
        {
          title: `Monofilament versus multifilament`,
          content: `| Property | Monofilament | Multifilament (braided) |
|---|---|---|
| Tissue drag | Low; glides through tissue | Higher, unless coated |
| Capillarity and infection risk | Low | Higher; can harbour bacteria |
| Handling | Stiffer, springier | Supple, easy to tie |
| Memory | High | Low |
| Knot security | Lower; needs more throws | Higher |
| Susceptibility to damage | Weakened by crushing with instruments | More tolerant of handling |
| Typical use | Skin, vessels, contaminated fields, mass closure | Ligatures, bowel, general soft tissue |

A practical rule: never grasp a monofilament suture with an instrument except at its free end, because crushing creates a weak point that may break later.`
        },
      ],
    },
    {
      title: `Suture Materials, Sizes and Packaging`,
      content: `This section describes the materials you are likely to find in a Nigerian teaching hospital theatre or emergency room. Brand names are given because they are what is written on packets and in operation notes, not as endorsement. Strength-retention figures are approximate and vary with suture size and manufacturer; consult the packet insert for exact values.`,
      subsections: [
        {
          title: `Absorbable sutures`,
          content: `| Material (common brand) | Structure | Strength retention | Mass absorption | Typical uses |
|---|---|---|---|---|
| Plain catgut | Twisted natural | About 7–10 days | About 70 days | Ligating superficial vessels, mucosa; largely obsolete |
| Chromic catgut | Twisted natural, chromium-treated | About 14–21 days | About 90 days | Mucosa, perineal repair, ligatures where synthetics unavailable |
| Polyglactin 910 (Vicryl) | Braided, coated | About 75% at 2 weeks, about 50% at 3 weeks | 56–70 days | Bowel, ligatures, subcutaneous tissue, muscle |
| Rapid polyglactin 910 (Vicryl Rapide) | Braided | About 50% at 5 days, lost by 10–14 days | About 42 days | Skin of children, oral mucosa, perineal skin |
| Polyglycolic acid (Dexon) | Braided | Similar to polyglactin 910 | 60–90 days | As polyglactin 910 |
| Poliglecaprone 25 (Monocryl) | Monofilament | About 50–60% at 1 week, 20–30% at 2 weeks | 90–120 days | Subcuticular skin closure, soft tissue |
| Polydioxanone (PDS) | Monofilament | Useful strength for about 6 weeks | About 6 months | Abdominal wall mass closure, paediatric bowel, tendon sheath |
| Polyglyconate (Maxon) | Monofilament | Similar to polydioxanone | About 6 months | Fascia, mass closure |

Key points to remember. Polyglactin 910 is the workhorse for soft tissue, bowel and ligatures. Poliglecaprone is the usual material for absorbable subcuticular skin closure because it is smooth and provokes little reaction. Polydioxanone (and polyglyconate) are the slowly absorbable sutures for tissues that heal slowly, especially the abdominal wall. Catgut is cheap and still used in some centres, but its absorption is erratic and its inflammatory reaction is marked.`
        },
        {
          title: `Non-absorbable sutures`,
          content: `| Material (common brand) | Structure | Key properties | Typical uses |
|---|---|---|---|
| Silk (Mersilk) | Braided natural | Best handling and knot security; high reactivity; slowly loses strength | Securing drains and lines, ligatures where cost matters, traction stitches |
| Nylon (Ethilon) | Monofilament | Low reactivity, high memory, loses some strength slowly over years | Skin closure, especially face and hands |
| Polypropylene (Prolene) | Monofilament | Very inert, no loss of strength, plastic, slippery, low knot security | Vascular anastomosis, hernia repair, mass closure, subcuticular closure for later removal |
| Polyester (Ethibond, Mersilene) | Braided, often coated | Very strong, little stretch, durable | Cardiac valves, tendon repair, orthopaedic and ligament work |
| Stainless steel wire | Mono or multifilament | Strongest, least reactive, difficult to handle, kinks | Sternotomy closure, bone fixation (cerclage, tension band) |

Polypropylene deserves special mention. Because it is essentially inert and does not degrade, it is the standard material for vascular anastomoses and for repair of hernias with or without mesh. Its slipperiness means knots must be laid carefully with many throws, and it is easily weakened if crushed by forceps or needle holders.`
        },
        {
          title: `Barbed and specialised sutures`,
          content: `Barbed sutures have small barbs cut into the strand so that they hold tissue without knots; they are available in absorbable and non-absorbable forms and are used in laparoscopic closure, myomectomy and some plastic surgery. Pledgeted sutures carry a small felt pad to spread load in fragile tissue such as the aorta. Sutures with loops at the end (looped polydioxanone or nylon) are used for continuous mass closure of the abdomen. Most of these are expensive and not routinely available in Nigerian public hospitals, but you should recognise them.`
        },
        {
          title: `The sizing systems`,
          content: `Suture size is expressed by the United States Pharmacopeia (USP) system and, in Europe, by the metric (EP) system. In the USP system, sizes from 0 upward (1, 2, 3 and so on) become progressively thicker, and sizes with more zeros become progressively finer: 2/0 is thicker than 3/0, which is thicker than 6/0. Sizes are written either as 3/0 or as 3-0; both mean the same. The metric number is the diameter in tenths of a millimetre, so metric 2 is 0.2 mm in diameter (roughly USP 3/0).

The principle is to use the finest suture that will adequately hold the tissue. Thicker sutures provoke more reaction and leave larger tracks; thinner sutures give better cosmesis but can cut through tissue under tension.`
        },
        {
          title: `Choosing a size`,
          content: `| Size (USP) | Approximate diameter | Typical use |
|---|---|---|
| 1 or 2 | 0.4–0.5 mm | Abdominal wall mass closure, heavy ligatures |
| 0 | 0.35 mm | Fascia, large pedicle ligatures |
| 2/0 | 0.3 mm | Ligatures, deep soft tissue, securing drains |
| 3/0 | 0.2 mm | Bowel, subcutaneous tissue, scalp skin, trunk skin |
| 4/0 | 0.15 mm | Skin of limbs and hands, subcuticular closure, small bowel in children |
| 5/0 | 0.1 mm | Facial skin, fine vascular work, tendon epitenon |
| 6/0 | 0.07 mm | Facial skin especially eyelids and children, small vessels |
| 8/0 to 10/0 | Under 0.05 mm | Microvascular, nerve and ophthalmic surgery |

Exact diameters vary slightly between absorbable and non-absorbable materials of the same USP size, which is why the metric gauge is often printed alongside.`
        },
        {
          title: `Reading a suture packet`,
          content: `Every packet carries the information you need, and examiners often hand a packet to a candidate and ask them to read it:

- Material and brand, with a colour code (for example violet for polyglactin 910 in many ranges, blue for polypropylene)
- Whether the suture is dyed or undyed (undyed is preferred for skin, where dye may tattoo)
- USP and metric size
- Length of the strand, usually 45–90 cm, and whether it is a single strand or a loop
- Needle details: a life-size silhouette, the curvature (for example 3/8 or 1/2 circle), the chord length in millimetres and the point type, often shown by a symbol
- Sterility method, lot number and expiry date

Always check the expiry date and integrity of the packet before opening it onto the sterile field. A damp or torn packet is not sterile.`
        },
      ],
    },
    {
      title: `Surgical Needles`,
      content: `The needle carries the suture through tissue, and a poorly chosen needle causes as much harm as a poorly chosen suture. The ideal needle is made of high quality stainless steel, is as slim as possible without bending, stable in the needle holder, sharp enough to penetrate with minimal force, and causes the smallest possible hole.`,
      subsections: [
        {
          title: `Anatomy of a needle`,
          content: `A needle has three parts:

- **The swage (or eye)**: where the suture is attached. Modern sutures are swaged (crimped into a channel in the needle), giving a single strand of roughly needle diameter and an "atraumatic" passage. Eyed needles must be threaded, carry a double strand and leave a larger hole; they are still used in some low-resource settings and are reusable. Control-release ("pop-off") needles detach with a sharp tug and are useful for interrupted sutures.
- **The body**: the part grasped by the needle holder. It may be round, oval, flattened or triangular in cross section. Flattened bodies sit more stably in the jaws.
- **The point**: from the tip to the widest part of the body, determining how the needle penetrates tissue.

Needles are described by their chord length (the straight line from point to swage), their curvature and their point. The needle should be grasped about one-third to one-half of the way along from the swage, never at the swage (which is weak and bends) and never near the point (which blunts it).`
        },
        {
          title: `Needle shapes`,
          content: `| Shape | Characteristics | Typical uses |
|---|---|---|
| Straight (Keith) | Handled with fingers, no holder needed | Skin, securing drains; increases needlestick risk |
| 1/4 circle | Shallow curve | Ophthalmic and microsurgery |
| 3/8 circle | Moderate curve, needs a fairly large wrist movement | Skin closure, superficial tissues |
| 1/2 circle | Commonest for deep work; works in a smaller space | Bowel, fascia, muscle, deep tissues |
| 5/8 circle | Tight curve | Deep pelvic and oral cavity work, urology |
| J-shaped | Straight shaft with curved tip | Laparoscopic port site fascia closure |
| Compound curve | Two curvatures | Ophthalmic surgery |

The deeper and narrower the space, the more curved the needle should be, because a more curved needle can be rotated through tissue without the wrist needing to move far.`
        },
        {
          title: `Needle points`,
          content: `| Point type | Cross section | Behaviour | Use for |
|---|---|---|---|
| Round-bodied taper point | Round, tapering to a point | Spreads tissue without cutting; smallest hole | Bowel, vessels, peritoneum, muscle, fat, nerves: soft tissue that is easily penetrated |
| Conventional cutting | Triangular, cutting edge on the inner (concave) curve | Cuts towards the wound edge, risk of cut-out | Skin (largely replaced by reverse cutting) |
| Reverse cutting | Triangular, cutting edge on the outer (convex) curve | Flat inner surface faces the wound edge, less cut-out | Skin, tough fascia, tendon sheath, oral mucosa |
| Taper-cut | Cutting tip, round body | Penetrates tough tissue then dilates without further cutting | Calcified vessels, tendon, dense fascia, fibrotic tissue |
| Blunt point | Rounded tip | Pushes through soft tissue, rarely penetrates gloves or skin | Liver and kidney parenchyma, abdominal fascia closure, reducing needlestick risk |
| Spatula | Flat, side-cutting | Splits tissue planes | Ophthalmic surgery |

The rule of thumb: round-bodied needles for anything that tears easily (bowel, vessels), cutting needles for anything tough (skin, scar, fascia, tendon), blunt needles for friable solid organs. A cutting needle on bowel or a vessel leaves a slit that leaks; a round-bodied needle on skin requires so much force that it bends and the skin is crushed.`
        },
      ],
    },
    {
      title: `Alternatives to Sutures`,
      content: `Several devices can close skin and other tissues faster than sutures. Each has a place, and none is universally better.

| Method | Advantages | Disadvantages | Best uses |
|---|---|---|---|
| Skin staples | Fast, low tissue reaction, good for long incisions and scalp | Need a remover, can leave marks, less precise eversion, cost | Long trunk and limb incisions, scalp lacerations, emergency closure |
| Tissue adhesive (cyanoacrylate) | Painless, no removal, good cosmesis on low-tension wounds, ideal for children | Weak under tension, cannot be used on mucosa or wet wounds, difficult in hair-bearing skin (except the scalp hair apposition technique), cost | Small, clean, low-tension lacerations of face and limbs |
| Adhesive skin strips | Cheap, painless, no needle | Poor adhesion on moist or hairy skin, can blister, cannot evert edges | Small superficial lacerations, support after early suture removal, thin skin in older patients |
| Ligating clips | Fast haemostasis, useful laparoscopically | Can dislodge, cost | Cystic artery and duct, small vessels |
| Mechanical staplers (linear, circular) | Fast, reproducible bowel anastomoses | Expensive, need training, not universally available | Bowel resection and anastomosis, lung and gastric resection |`,
      subsections: [
        {
          title: `Using tissue adhesive correctly`,
          content: `Tissue adhesive should be used only on clean wounds with edges that come together easily without tension. Achieve haemostasis first, hold the edges together with fingers or forceps, and apply the adhesive in thin layers on the surface of the apposed skin, never into the wound, because adhesive inside the wound acts as a foreign body and prevents healing. Protect the eyes when working near them. The adhesive sloughs off on its own in about 5–10 days. Advise the patient or parents not to pick at it or apply ointments, which dissolve it.`
        },
        {
          title: `Staples and their removal`,
          content: `Skin staples should evert the skin edges, which requires an assistant to hold the edges everted with toothed forceps as the stapler fires. They are removed with a dedicated remover that bends the staple open in the middle. At caesarean section and in some orthopaedic surgery, trials and meta-analyses suggest staples are associated with more wound separation or infection than sutures, so local practice varies. Never leave a patient discharged with staples without arranging both a remover and a removal date.`
        },
      ],
    },
    {
      title: `Principles of Knot Tying`,
      content: `A knot must hold without slipping, without breaking, and with the smallest possible amount of material. The knot is the weakest point of any suture line, and most suture failures in practice are knot failures. Knots may be tied by hand (one-handed or two-handed) or with instruments; instrument ties use less suture and are standard for skin closure, while hand ties are preferred for deep ligatures where the surgeon must feel tension.`,
      subsections: [
        {
          title: `Types of knot`,
          content: `| Knot | Construction | Security | Comment |
|---|---|---|---|
| Square (reef) knot | Two single throws in opposite directions | Secure when laid flat | The basic surgical knot; extra throws added for security |
| Granny knot | Two single throws in the same direction | Slips | An error; avoid |
| Surgeon's knot | Double first throw, then single throws in opposite directions | First throw holds under tension | Useful where tissue is under tension; bulkier |
| Slip knot (half-hitch) | Throws pulled along one strand | Can be slid down then locked | Used deliberately to adjust tension, then locked with square throws |
| Aberdeen knot | Loop technique for ending a continuous suture | Secure | Used to finish continuous lines |

To tie a square knot, each throw must be laid flat and the hands must cross over after each throw so that tension is applied in opposite directions. If the hands do not cross, a granny or slip knot results.`
        },
        {
          title: `How many throws?`,
          content: `The number of throws needed depends on the material. Braided materials such as silk and polyglactin 910 are secure with three throws in most situations. Monofilament nylon and polypropylene, with high memory and smooth surfaces, generally need four to six or more throws, and many surgeons use at least five or six with polypropylene in vascular work. Larger sutures and wet tissue need more throws.

Tails should be long enough to prevent the knot unravelling: about 3 mm for buried absorbable sutures, and 5–10 mm for skin sutures so that the stitch can be grasped for removal. Excessively long tails on buried sutures add foreign material and can poke through thin skin.`
        },
        {
          title: `Technical rules for safe knots`,
          content: `1. Lay each throw down flat with even tension on both ends.
2. Do not saw one strand against the other, which frays and weakens the suture.
3. Do not pull the tissue up towards you while tying; push the knot down to the tissue with the index finger, so that a deep ligature does not avulse the vessel.
4. Tie only tight enough to appose tissue, except when ligating a vessel, which must be tied firmly.
5. Avoid grasping the working part of the suture with instruments, especially monofilaments.
6. Keep knots out of the line of the wound, placing them to one side, so that they do not sit in the scar.
7. When ligating a large pedicle or artery, use a transfixion suture (passed through the pedicle before tying) so that the ligature cannot slip off.`
        },
      ],
    },
    {
      title: `Suturing Techniques`,
      content: `The aims of skin closure are accurate apposition of each layer, slight eversion of the edges (because a scar contracts and flattens, an inverted edge heals into a depressed groove), elimination of dead space, haemostasis and minimal tension. The dermis is the strength layer of skin, and most of the tension of a wound should be taken by buried dermal sutures, leaving the surface sutures only to fine-tune apposition.`,
      subsections: [
        {
          title: `Simple interrupted sutures`,
          content: `The simple interrupted suture is the basic stitch every house officer must master. Step by step:

1. Load the needle in the holder about one-third of the way from the swage, at right angles to the jaws.
2. Evert the near edge gently with toothed forceps or a skin hook, holding the dermis rather than crushing the epidermis.
3. Enter the skin at 90 degrees, about 2–5 mm from the edge depending on skin thickness, and follow the curve of the needle by rotating the wrist.
4. Take a bite that is wider at the base than at the surface (a flask-shaped bite), which everts the edges.
5. Cross the wound and exit at the same depth and the same distance from the opposite edge.
6. Tie an instrument knot so that the edges are just apposed, and place the knot to one side of the wound.
7. Space sutures about as far apart as the bite is from the edge, so that the edges lie together without gaping.

Interrupted sutures are versatile, allow drainage between stitches, and if one fails the others still hold. A single infected stitch can be removed without opening the whole wound.`
        },
        {
          title: `Continuous sutures`,
          content: `A continuous (running) suture is faster and distributes tension along the wound, but if the suture breaks the whole line may open, and tension is harder to adjust for each part of the wound. A locked continuous (blanket) stitch improves haemostasis at the expense of more strangulation and is used for the scalp and for haemostatic mucosal closure. Continuous suturing is the standard for mass closure of the abdominal wall and for most vascular anastomoses.`
        },
        {
          title: `Mattress sutures`,
          content: `The **vertical mattress** suture has a far bite (deep and wide) and a near bite (superficial and close to the edge) on each side, both in the same vertical plane. It everts the edges powerfully and closes dead space, and is useful where skin tends to invert, such as the neck, palms and soles. It leaves more suture marks if left in too long.

The **horizontal mattress** suture passes across the wound, then advances along the same side and crosses back, forming a rectangle. It spreads tension, everts the edges and is useful in fragile or thin skin, in wounds under tension and for haemostasis of bleeding wound edges such as the scalp. It carries a risk of edge ischaemia if tied tightly.

The **half-buried horizontal mattress** (corner stitch) passes through dermis only on the flap side, protecting the blood supply of the tip of a flap or the corner of a stellate laceration.`
        },
        {
          title: `Subcuticular and deep dermal sutures`,
          content: `A **subcuticular** (intradermal) suture runs within the dermis, taking horizontal bites alternately on each side, parallel to the skin surface, so that no suture crosses the epidermis. It avoids cross-hatched suture marks and, if absorbable (poliglecaprone or polyglactin), needs no removal. Non-absorbable polypropylene can be used and pulled out later. It is ideal for clean surgical incisions, the face, children and patients prone to keloids.

A **deep dermal buried** suture is placed with the knot at the bottom of the wound (start deep, come up into the dermis on one side, enter the dermis on the other side and exit deep, then tie). This takes tension off the surface closure. Use an absorbable material such as polyglactin 910 or poliglecaprone, sized 3/0 to 5/0 depending on the site.`
        },
        {
          title: `Abdominal wall closure`,
          content: `For midline laparotomy, the evidence favours a continuous mass closure of the linea alba with a slowly absorbable monofilament (such as polydioxanone) or a non-absorbable monofilament, using a suture length to wound length ratio of at least four to one. Jenkins described the 4 to 1 principle from the mechanics of the burst abdomen, and Israelsson showed that lower ratios were associated with more wound complications and hernia.

The STITCH trial (Deerenberg and colleagues, Lancet 2015) compared small bites (about 5 mm from the wound edge and 5 mm apart, with a 2/0 polydioxanone suture on a small needle) with conventional large bites (about 1 cm and 1 cm), and found a lower rate of incisional hernia at one year with small bites (about 13% versus 21%). The European Hernia Society guidelines (2015), published just before STITCH and based mainly on earlier small-bite data, suggest the small-bite technique with a slowly absorbable monofilament for elective midline incisions. Bites should include the aponeurosis only, not muscle or fat, and the suture should be pulled just tight enough to appose, not strangle.

Rapidly absorbable sutures (catgut, rapid polyglactin) are never appropriate for the abdominal wall because they lose strength long before the fascia heals.`
        },
        {
          title: `Bowel anastomosis`,
          content: `Bowel anastomoses may be hand-sewn or stapled. In hand-sewn work the submucosa is the strength layer and must be included in every stitch. Common techniques are a single-layer extramucosal interrupted or continuous suture (usually 3/0 polyglactin 910 or polydioxanone on a round-bodied needle) or a two-layer closure with an inner continuous all-layer suture and outer seromuscular Lembert sutures. Single-layer and two-layer techniques have similar leak rates in trials; the important factors are blood supply, absence of tension, accurate apposition of healthy bowel and the patient's general condition. A cutting needle should never be used on bowel.`
        },
      ],
    },
    {
      title: `Choosing Suture and Needle for Each Tissue`,
      content: `Bringing the principles together, the table below gives typical first choices. Local preferences vary between surgeons and units, and availability often dictates the final decision; the principles matter more than the brand.

| Tissue or procedure | Typical suture | Size | Needle |
|---|---|---|---|
| Facial skin | Nylon or polypropylene interrupted, or poliglecaprone subcuticular | 5/0–6/0 | Reverse cutting, small 3/8 circle |
| Scalp | Nylon interrupted, staples, or polyglactin 910 in children | 3/0 | Reverse cutting |
| Trunk and limb skin | Nylon interrupted or poliglecaprone subcuticular | 3/0–4/0 | Reverse cutting |
| Hand skin | Nylon interrupted | 4/0–5/0 | Reverse cutting |
| Subcutaneous tissue and dermis | Polyglactin 910 or poliglecaprone buried | 3/0–4/0 | Round-bodied or reverse cutting |
| Abdominal fascia (midline) | Polydioxanone continuous, small bites | 2/0 small bites, or 1 for large bites | Round-bodied or blunt, 1/2 circle |
| Bowel anastomosis | Polyglactin 910 or polydioxanone | 3/0 (4/0 in children) | Round-bodied, 1/2 circle |
| Ligature of vessels and pedicles | Polyglactin 910 or silk | 2/0–0 | Tie on a reel, or transfixion on round-bodied needle |
| Arterial anastomosis | Polypropylene continuous | 5/0–7/0 | Round-bodied, double-armed |
| Tendon repair | Braided polyester or polypropylene core suture, fine epitendinous running suture | 3/0–4/0 core, 5/0–6/0 epitendinous | Round-bodied or taper-cut |
| Securing drains and lines | Silk or nylon | 2/0 | Cutting |
| Biliary and urinary tract | Polyglactin 910 or polydioxanone (absorbable only) | 4/0–5/0 | Round-bodied |
| Oral and perineal mucosa | Rapid polyglactin 910 or polyglactin 910 | 3/0–4/0 | Round-bodied or taper-cut |`,
      subsections: [
        {
          title: `Removal of skin sutures`,
          content: `Skin sutures should stay long enough for the wound to hold, but not so long that the epithelium grows down the suture tracks and leaves permanent cross-hatched marks (sometimes called railroad or tram-track marks). Timing depends on blood supply, skin tension and the patient's healing ability. Published ranges differ, and the table gives commonly used values:

| Region | Usual timing of removal |
|---|---|
| Face and eyelids | 3–5 days |
| Scalp | 7–10 days |
| Neck | 5–7 days |
| Chest, abdomen and back | 10–14 days |
| Upper limb | 7–14 days |
| Lower limb | 10–14 days |
| Over joints, palm and sole | 14–21 days |

Delay removal in patients who are malnourished, diabetic, on steroids or with wounds under tension. When removing facial sutures early, support the wound with adhesive strips. To remove a suture, clean it, lift the knot with forceps, cut the suture close to the skin on one side below the knot, and pull it out towards the wound, so that no external (contaminated) portion is dragged through the tissue and the pull does not open the wound.`
        },
        {
          title: `Closing a traumatic laceration`,
          content: `Most sutures a house officer places are in the emergency department. A safe sequence:

1. Assess the patient first, then the wound: mechanism, time since injury, contamination, and function of nerves, tendons and vessels distal to the wound.
2. Check tetanus immunisation status and give tetanus toxoid with or without human tetanus immunoglobulin according to national guidance.
3. Infiltrate local anaesthetic. Lidocaine maximum doses for infiltration are commonly quoted as 3 mg/kg plain and 7 mg/kg with adrenaline (some sources allow up to 4.5 mg/kg plain), and in adults the BNF caps a single dose at 200 mg plain or 500 mg with adrenaline; remember that 1% lidocaine contains 10 mg/mL, and check calculations carefully in children. Traditional teaching avoids adrenaline in digits and other end-artery sites; more recent evidence suggests dilute adrenaline is safe in the fingers of healthy patients, but guidance differs, so follow local policy.
4. Irrigate copiously with saline or clean potable water under pressure, and remove foreign bodies and devitalised tissue.
5. Decide on closure: primary closure for clean wounds seen early; delayed primary closure (after 3–5 days of dressing) for heavily contaminated wounds, bites (other than many facial bites) and wounds seen late.
6. Close in layers, deep to superficial, with absorbable buried sutures for dermis and fine non-absorbable sutures or adhesive for skin.
7. Dress the wound, give clear instructions on wound care, warning signs and the date for suture removal.`
        },
        {
          title: `A practical decision framework`,
          content: `When you are asked to close any wound or tissue, work through the same questions in order. This turns the lists in this lecture into a habit of thought.

1. What tissue am I closing, and how long will it take to regain strength? This decides absorbable versus non-absorbable and the absorption profile.
2. Is the field clean, contaminated or dirty? Contamination favours monofilament material and may call for delayed closure.
3. How much tension is there? Tension calls for buried dermal sutures, stronger material, mattress techniques or a different closure (flap, graft or delayed closure), not tighter knots.
4. What does the patient bring? Age, nutrition, diabetes, steroids, smoking and keloid tendency change healing and cosmetic risk.
5. Which needle suits the tissue? Round-bodied for soft and easily torn tissue, reverse cutting for skin and tough tissue, blunt for friable organs and fascia where sharps risk is high.
6. What size? The finest that will hold.
7. Which technique? Interrupted, continuous, mattress or subcuticular, chosen for the wound's shape, tension and cosmetic importance.
8. What aftercare? Dressing, analgesia, warning signs, and a documented date for suture removal or review.

Record in the operation or procedure note the material, size, technique and planned removal date, so that whoever sees the patient next knows what is in the wound and when it should come out.`
        },
      ],
    },
    {
      title: `Surgical Instruments: Families and Recognition`,
      content: `Instruments are grouped by function: cutting, grasping and dissecting, clamping, holding (needle holders), retracting, suction, and specialised instruments for particular regions. Examiners usually ask three things about any instrument: its name, how it is recognised, and what it is used for. Learn to describe the features that distinguish one instrument from its relatives, rather than memorising names alone.`,
      subsections: [
        {
          title: `Cutting instruments`,
          content: `**Scalpels.** The Bard-Parker handle number 3 takes small blades (numbers 10, 11, 12 and 15), and handle number 4 takes large blades (numbers 20–24).

| Blade | Shape | Typical use |
|---|---|---|
| Number 10 | Curved cutting edge | Skin incisions, the general-purpose blade |
| Number 11 | Pointed, straight edge | Stab incisions, draining abscesses, arteriotomy, drain insertion |
| Number 12 | Hooked, cutting on the inner curve | Suture removal, opening ducts, ENT and dental use |
| Number 15 | Small curved edge | Fine incisions, face, hand, children, excision of skin lesions |
| Number 20–24 | Large curved | Long skin incisions in large adults |

Hold the scalpel like a table knife (with the index finger on the back of the handle) for long incisions, and like a pen for fine work. Cut perpendicular to the skin in a single confident stroke, with the skin stretched by the other hand. Always attach and remove blades with an instrument, never with fingers.

**Scissors.** Mayo scissors are heavy; straight Mayo scissors cut sutures and curved Mayo scissors cut tough tissue such as fascia. Metzenbaum (and McIndoe) scissors are longer and finer with a long shaft and short blades, used for dissecting delicate tissue. Iris scissors are small and sharp, used for fine skin work. Potts scissors have angled blades for opening vessels. Suture scissors should never be used for tissue, and dissecting scissors should never be used for sutures or dressings, which blunt them.`
        },
        {
          title: `Grasping and dissecting forceps`,
          content: `Dissecting forceps are held like a pen, not in the palm, between thumb and index and middle fingers.

| Forceps | Recognition | Use |
|---|---|---|
| Non-toothed (plain) dissecting | Fine serrations at tips | Delicate tissue such as bowel, vessels, peritoneum |
| Toothed dissecting | Interlocking teeth at the tips (one tooth into two) | Skin, fascia, tough tissue; holds firmly with less pressure |
| Adson | Short, fine tips, broad handle | Skin closure, fine work |
| Gillies | Fine, toothed, slightly longer | Plastic surgery skin handling |
| DeBakey | Long, atraumatic longitudinal serrations | Vascular and delicate tissue |

A common misconception is that toothed forceps are more traumatic. For skin, toothed forceps actually cause less damage, because a plain forceps must be squeezed hard to hold skin and crushes it. For bowel and vessels, however, the teeth would puncture the wall, so non-toothed atraumatic forceps are used. Better still, handle skin edges with a skin hook or grasp only the dermis.`
        },
        {
          title: `Clamps and tissue-holding forceps`,
          content: `Ring-handled instruments with a ratchet lock are held with the thumb and ring finger in the rings and the index finger along the shaft for control.

| Instrument | Recognition | Use |
|---|---|---|
| Mosquito (Halsted) artery forceps | Small, fine, fully serrated jaws | Small vessels, children, fine work |
| Spencer Wells artery forceps | Straight or curved, transverse serrations along the jaws | Clamping vessels, holding sutures |
| Kocher's forceps | Artery forceps with a tooth at the tip | Holding tough tissue such as fascia; too traumatic for vessels or bowel |
| Roberts or Lahey forceps | Long, curved | Deep vessels and pedicles |
| Allis tissue forceps | Short interlocking teeth at the tip of the jaws | Holding tissue to be removed, fascia, edges of bowel to be resected |
| Babcock forceps | Rounded, fenestrated, atraumatic jaws without teeth | Holding bowel, appendix, fallopian tube atraumatically |
| Lane's tissue forceps | Single large interlocking tooth | Holding tough tissue or the edge of a viscus to be excised |
| Littlewood forceps | Several fine teeth at the tip | Holding skin edges and towels |
| Doyen intestinal clamp | Long, flexible jaws with longitudinal grooves, non-crushing | Occluding bowel to prevent spillage |
| Payr clamp | Heavy, crushing, double-hinged | Crushing bowel that will be resected |
| Rampley's sponge holder | Long, oval fenestrated jaws | Skin preparation, holding swabs for deep blunt dissection |
| Backhaus towel clip | Sharp curved pointed jaws | Securing drapes (perforates drapes, so many now use non-penetrating clips) |

Remember the Allis versus Babcock distinction: Allis has teeth and damages tissue it grasps; Babcock is atraumatic and is used for structures that will be preserved.`
        },
        {
          title: `Needle holders`,
          content: `Needle holders resemble artery forceps but have short, stout jaws with a criss-cross pattern of serrations (often with a tungsten carbide insert marked by gold handles) and a central groove that holds the needle firmly. The Mayo-Hegar is the general-purpose holder; the Kilner and Crile-Wood are finer; the Gillies holder has scissor blades combined with the jaws and no ratchet, used in plastic surgery by surgeons who suture and cut alone. Castroviejo holders are spring-handled for microsurgery.

Choose the holder to suit the needle: a fine needle in heavy jaws will be flattened or bent, and a heavy needle in fine jaws will rotate. Never use a needle holder to grasp tissue or to clamp a vessel; the serrations crush tissue and the instrument is damaged.`
        },
        {
          title: `Retractors`,
          content: `Retractors hold tissues apart to give exposure. They are either hand-held (requiring an assistant) or self-retaining.

| Type | Examples | Use |
|---|---|---|
| Small hand-held | Cat's paw, Senn, skin hooks, Kilner (double hook) | Skin and superficial tissues, minor surgery |
| Medium hand-held | Langenbeck, Czerny | Retracting wound edges in moderate incisions such as appendicectomy or hernia repair |
| Large hand-held | Morris, Deaver, Doyen | Retracting abdominal wall and viscera in laparotomy |
| Malleable | Ribbon retractor | Bent to shape to protect viscera during closure or deep work |
| Self-retaining, small | Weitlaner, West, Travers, Joll's (thyroid) | Superficial wounds, thyroidectomy |
| Self-retaining, large | Balfour, Gosset, Finochietto (rib spreader) | Laparotomy, thoracotomy |

Retractors cause injury when they are left in place too long or levered against organs: pressure on the liver or spleen causes lacerations, and a self-retaining retractor blade compressing the femoral nerve in the psoas groove can cause postoperative weakness. Pad retractor blades with moist packs and release them periodically during long procedures.`
        },
        {
          title: `Suction, diathermy and other instruments`,
          content: `The **Yankauer sucker** is a rigid curved tube with a bulbous perforated tip, used for oropharyngeal suction and the surgical field. The **Poole sucker** has a perforated outer sheath that allows suction of large volumes of fluid from the peritoneal cavity without blocking with omentum.

**Diathermy** uses high-frequency alternating current to cut or coagulate. In **monopolar** diathermy current passes from the active electrode through the patient to a return plate, so the plate must have good contact on dry, hairless skin over muscle, away from metal implants; poor contact causes burns at the plate site. In **bipolar** diathermy current passes only between the two tips of the forceps, so it is safer near nerves, in digits and the penis, in patients with pacemakers, and in children. Never use alcohol-based skin preparation and diathermy together until the preparation has completely dried, because of the risk of fire.

Other instruments you will meet include probes and grooved directors for exploring sinuses and fistulae, sinus forceps for exploring and draining abscesses, proctoscopes and rigid sigmoidoscopes, urinary catheters and dilators, and bone instruments (rongeurs, osteotomes, bone-holding forceps and curettes) in orthopaedic sets.`
        },
      ],
    },
    {
      title: `Instrument Handling, Safety and Reprocessing`,
      content: `Good instrument handling protects both tissues and people. Healthcare workers in sub-Saharan Africa face a high burden of blood-borne viruses among their patients, and sharps injuries in theatre are common and under-reported. Safe practice must therefore become a habit rather than an occasional precaution.`,
      subsections: [
        {
          title: `Holding and passing instruments`,
          content: `Ring-handled instruments are held with the thumb and ring finger in the rings (the tripod grip) and the index finger along the shaft for stability, not with the thumb and index finger. This gives precise control of the tip. The instrument should be opened and closed with the fingertips only partly through the rings, so that it can be released quickly.

When passing an instrument, the scrub nurse places the handle firmly into the surgeon's palm in the position in which it will be used, with curved instruments curving in the direction the surgeon will need. Sharps should not be passed hand to hand: use a neutral zone (a kidney dish or magnetic tray) in which the scalpel or loaded needle holder is placed and from which it is picked up. Announce sharps as you put them down. Never recap needles, never leave a needle on the patient's drapes, and always remove blades with an instrument or a blade remover.`
        },
        {
          title: `Counts and the surgical safety checklist`,
          content: `Instruments, swabs and needles are counted before the start of surgery, before closure of a cavity and at the end of the procedure, and the counts are recorded. A discrepancy must be resolved before the patient leaves theatre, if necessary with an intraoperative radiograph (most swabs contain a radio-opaque marker, and most needles are radio-opaque). The WHO Surgical Safety Checklist incorporates the count into the sign-out phase, and its introduction was associated with reductions in complications and deaths in a multinational study that included low- and middle-income settings (Haynes and colleagues, New England Journal of Medicine 2009). A retained swab or instrument is a "never event" and a source of considerable harm and litigation.`
        },
        {
          title: `Cleaning, disinfection and sterilisation`,
          content: `The Spaulding classification guides how instruments are reprocessed:

| Category | Contact | Example | Required processing |
|---|---|---|---|
| Critical | Enters sterile tissue or the vascular system | Surgical instruments, needles, implants | Sterilisation |
| Semi-critical | Contacts mucous membranes or non-intact skin | Endoscopes, laryngoscope blades, vaginal specula | High-level disinfection at minimum; sterilise where possible |
| Non-critical | Contacts intact skin only | Blood pressure cuffs, stethoscopes | Low-level disinfection or cleaning |

Reprocessing follows a fixed sequence: decontamination and cleaning (manual scrubbing and, where available, ultrasonic washers) to remove all organic material, inspection, packing, sterilisation, storage and traceability. Sterilisation cannot work through dried blood or tissue, so cleaning is the most important step. Steam under pressure (autoclaving) is the standard method for heat-tolerant instruments; commonly used cycles are around 121 °C for at least 15 minutes, or 134 °C for at least 3 minutes, with times depending on the steriliser type and the load. Heat-sensitive devices need low-temperature methods such as ethylene oxide or hydrogen peroxide plasma, or high-level disinfection with agents such as glutaraldehyde where sterilisation is not possible. Chemical and biological indicators confirm that a cycle has worked. Boiling is not sterilisation, because it does not reliably kill bacterial spores, and soaking instruments in antiseptic solutions such as chlorhexidine or "Savlon" does not sterilise them either.`
        },
        {
          title: `Care of instruments`,
          content: `Instruments last for decades if cared for. Avoid using an instrument for anything other than its purpose (scissors to cut wire, artery forceps as pliers, needle holders on tissue), which misaligns jaws and blunts blades. Open ratchets and hinges before cleaning and sterilising, inspect for cracks at box joints, test scissors on gauze or a latex test sheet, and send blunt scissors and worn needle holder inserts for sharpening or repair. Rust and stains usually indicate poor water quality, residual saline or blood, or inadequate drying.`
        },
      ],
    },
    {
      title: `Complications of Sutures and Their Management`,
      content: `Complications may arise from the material, the technique or the patient. Most are avoidable, and the house officer is often the first to see them on the ward or in the clinic.

| Complication | Typical cause | Recognition | Management and prevention |
|---|---|---|---|
| Stitch abscess | Infection around a single suture, often braided or tied too tight | Localised redness, tenderness and pus at a stitch | Remove the stitch, drain, dress; antibiotics only if spreading cellulitis |
| Surgical site infection | Contamination, poor technique, host factors | Redness, swelling, discharge, fever, typically days 3–10 | Open the wound, drain, culture, treat cellulitis; prevent with asepsis, prophylaxis, monofilament in dirty fields |
| Chronic suture sinus | Infected braided non-absorbable suture (silk, braided polyester or nylon) | Persistent discharging sinus weeks to years later | Explore and remove the offending suture; the sinus will not heal otherwise |
| Suture granuloma | Foreign-body reaction | Firm nodule along a scar | Excise if troublesome |
| Wound dehiscence | Suture breaks, knot slips, suture cuts through tissue, poor healing | Serosanguinous discharge then gaping wound, often days 5–10 | Abdominal dehiscence (burst abdomen) is an emergency: cover with moist sterile packs, resuscitate, return to theatre |
| Incisional hernia | Inadequate fascial closure, infection, obesity | Bulge in the scar, often months later | Elective repair; prevent with 4 to 1 small-bite closure using slowly absorbable monofilament |
| Suture marks | Sutures too tight or left too long | Cross-hatched tracks | Prevent by early removal, correct tension, subcuticular closure |
| Hypertrophic scar and keloid | Tension, infection, genetic predisposition | Raised scar confined to the wound (hypertrophic) or extending beyond it (keloid) | Prevent by tension-free closure; treat with pressure, silicone, intralesional steroid, specialist care |
| Suture extrusion (spitting) | Buried suture close to the surface | Suture end protruding through the scar | Trim or remove; bury knots deeper |
| Stone formation | Permanent suture in the urinary or biliary tract | Recurrent infection, stones | Use absorbable material only in these tracts |
| Allergy | Chromic salts in catgut, rarely other materials | Unusual local reaction | Remove and use an alternative |`,
      subsections: [
        {
          title: `The burst abdomen`,
          content: `Complete abdominal wound dehiscence typically presents around the fifth to tenth postoperative day, often heralded by a sudden discharge of serosanguinous ("pink") fluid from the wound, after which bowel may be seen. Risk factors include malnutrition, anaemia, jaundice, uraemia, malignancy, steroid use, obesity, infection, raised intra-abdominal pressure (coughing, ileus, ascites) and poor closure technique. The house officer must reassure the patient, cover the bowel with sterile saline-soaked packs, give analgesia, start intravenous fluids, keep the patient nil by mouth, inform the senior surgeon and prepare for theatre. Recurrence is reduced by correcting the underlying causes and by sound closure technique.`
        },
        {
          title: `Needlestick and sharps injuries`,
          content: `If you sustain a needlestick or sharps injury, encourage bleeding gently, wash with soap and running water (do not scrub or suck the wound), and report immediately to the designated officer so that the source patient's risk can be assessed and post-exposure prophylaxis for HIV started as soon as possible, ideally within hours and certainly within 72 hours. Hepatitis B vaccination status and antibody level should be checked and acted on, and baseline serology taken. Every surgical trainee should be fully vaccinated against hepatitis B before starting a surgical posting. Prevention through neutral zones, blunt needles for fascia, double gloving in high-risk cases and never recapping is far better than treatment.`
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `General principles apply to everyone, but some patients need adjustments, and practice in many Nigerian and West African hospitals requires adaptation to what is actually available.`,
      subsections: [
        {
          title: `Children`,
          content: `Children heal quickly, so sutures can usually be removed earlier, and removal itself can be distressing. Absorbable skin sutures (rapid polyglactin 910 or fine plain gut where available) and subcuticular absorbable closure avoid the need for removal. Tissue adhesive is excellent for small clean lacerations of the face and scalp. Use the finest suitable suture (5/0 or 6/0 on the face), and plan adequate analgesia, local anaesthetic within weight-based limits, distraction and, where needed, sedation or general anaesthesia for complex facial wounds. Paediatric bowel anastomosis uses finer absorbable sutures, commonly 4/0 or 5/0, on round-bodied needles.`
        },
        {
          title: `Older patients`,
          content: `Older skin is thin, with less dermis, and sutures easily tear through. Pretibial lacerations and skin tears are best managed with adhesive strips, light dressings and elevation rather than tight sutures, which cause necrosis. Healing is slower, so delay removal, and consider the effects of malnutrition, diabetes, steroids and anticoagulants on both healing and haemostasis.`
        },
        {
          title: `Pregnancy`,
          content: `Suture materials themselves pose no particular risk in pregnancy, but local anaesthetic doses should be calculated carefully and lidocaine remains appropriate. At caesarean section, subcuticular suture closure of skin is widely used and has been associated with fewer wound separations than staples in trials and systematic reviews. For episiotomy and perineal tears, rapidly absorbable synthetic sutures (rapid polyglactin 910) cause less pain and need less removal than catgut, and a continuous technique for the vaginal wall, muscle and skin is associated with less short-term pain than interrupted techniques.`
        },
        {
          title: `Keloid-prone patients`,
          content: `Keloids are considerably more common in people of African ancestry, and they are a frequent concern in Nigerian practice. Prevention begins at closure: place incisions along relaxed skin tension lines where possible, avoid incisions over the sternum, deltoid and ear lobes unless necessary, close in layers with buried dermal sutures to take tension off the surface, use subcuticular closure, avoid infection, and remove any percutaneous sutures early. Ask about previous keloids when consenting a patient for elective surgery and record your discussion. Established keloids need specialist management, as excision alone frequently leads to recurrence.`
        },
        {
          title: `When the preferred suture is not available`,
          content: `In many public hospitals the shelves may hold only chromic catgut, polyglactin 910, silk and nylon, and patients sometimes buy their own sutures before surgery. The principles still allow safe choices:

- For skin, nylon remains excellent and inexpensive; silk can be used on skin when nothing else is available, accepting more reaction and the need for timely removal.
- For abdominal fascia, use nylon or polypropylene loop or strand continuous closure if polydioxanone is unavailable; never use catgut for fascia.
- For bowel, polyglactin 910 is the preferred absorbable; chromic catgut works but is less predictable, especially in the presence of infection.
- Avoid silk and other braided non-absorbables in contaminated wounds and in the abdominal wall, where they are a common cause of chronic sinuses.
- Do not reuse single-use sutures or needles, and never use a suture from an open or expired packet.

Low-cost alternatives have been studied rigorously in some settings. A randomised trial in Uganda (Löfgren and colleagues, New England Journal of Medicine 2016) found that sterilised mosquito-net mesh gave results similar to commercial mesh for groin hernia repair in adult men, showing that cost-saving innovation can be evidence-based. Such adaptations should follow local protocols and proper sterilisation.`
        },
        {
          title: `Instrument sets in limited-resource theatres`,
          content: `Ageing instrument sets with blunt scissors, misaligned needle holders and loose ratchets are common. Make a habit of checking instruments before starting, reporting faulty items for repair rather than tolerating them, and keeping a well-maintained minor set in the emergency department for suturing lacerations. Where central sterile services are limited, insist on proper cleaning and autoclaving with indicator tape or strips, and avoid shortcuts such as "sterilising" by soaking. Reliable power for autoclaves and diathermy is an important practical constraint; a manual pressure-cooker type autoclave correctly used can be an effective backup.`
        },
      ],
    },
  ],

  keyPoints: [
    `A suture is a temporary scaffold: it must hold until the tissue regains enough strength of its own, which takes days for facial skin and months for fascia.`,
    `Wounds have only about 5–10% of their eventual strength at one week and never regain more than about 80% of the strength of unwounded tissue.`,
    `Sutures are classified by origin (natural, synthetic, metallic), fate (absorbable, non-absorbable) and structure (monofilament, multifilament).`,
    `Braided sutures handle and knot well but wick bacteria; monofilaments resist infection but have memory and need more throws.`,
    `Polyglactin 910 is the workhorse absorbable for soft tissue and bowel; poliglecaprone suits subcuticular skin closure; polydioxanone holds slow-healing fascia.`,
    `Polypropylene is inert and permanent, the standard for vascular anastomosis and hernia repair; nylon is the standard non-absorbable for skin.`,
    `Use the finest suture that will hold the tissue: more zeros means a finer suture.`,
    `Round-bodied needles for bowel and vessels, reverse cutting needles for skin and tough tissue, blunt needles for friable organs and fascia.`,
    `Midline laparotomy is best closed with a continuous slowly absorbable monofilament, small bites and a suture length to wound length ratio of at least 4 to 1.`,
    `Tie sutures to appose, not strangle: wound oedema will tighten them further and cause ischaemia and suture marks.`,
    `Remove facial sutures in 3–5 days, upper limb sutures in about 7–14 days and trunk and lower limb sutures in 10–14 days, adjusting for tension and healing ability.`,
    `Pass sharps through a neutral zone, never recap needles, and report every sharps injury immediately for post-exposure assessment.`,
    `Boiling and antiseptic soaks do not sterilise instruments; clean thoroughly, then autoclave with indicators.`,
    `Keloid risk is high in people of African ancestry; tension-free layered and subcuticular closure is the main preventive measure.`,
  ],

  examTips: [
    `When handed an instrument, name it, describe the distinguishing feature (teeth, serrations, ratchet, shape of jaws) and give two uses; then mention one misuse to avoid.`,
    `Be able to contrast Allis with Babcock forceps, toothed with non-toothed dissecting forceps, and Mayo with Metzenbaum scissors: these comparisons are examined repeatedly.`,
    `Know the three ways of classifying sutures and be able to place any common suture (Vicryl, PDS, Monocryl, Prolene, nylon, silk, catgut) in all three categories.`,
    `Know the 4 to 1 suture length to wound length rule and the small-bites technique for abdominal closure, and be able to explain why rapidly absorbable sutures are wrong for fascia.`,
    `For a suture packet in the viva, read out material, size, length, needle curvature, needle point and expiry, and say what you would use it for.`,
    `In clinical questions, connect the complication to its mechanism: a chronic discharging sinus in an old scar should make you think of an infected braided non-absorbable suture.`,
  ],

  clinicalPearls: [
    `If the wound edges blanch as you tie, the stitch is too tight; tomorrow's oedema will make it worse.`,
    `An infected wound closed with silk will often keep discharging until the silk is found and removed; antibiotics alone will not cure it.`,
    `Toothed forceps are kinder to skin than plain forceps, because they hold without crushing; plain forceps are for bowel and vessels.`,
    `Hold the needle one-third to one-half of the way from the swage and follow its curve with wrist rotation; pushing straight bends the needle and tears tissue.`,
    `Pink serosanguinous discharge from a laparotomy wound around the fifth to tenth day is a burst abdomen until proven otherwise.`,
    `Bury knots at the bottom of deep dermal sutures, or they will spit through the scar weeks later.`,
    `For pretibial skin tears in older patients, adhesive strips and elevation beat sutures, which cut out and cause necrosis.`,
    `Write the suture material and removal date in the notes; the nurse who removes sutures a week later depends on it.`,
  ],

  commonMistakes: [
    `Tying skin sutures too tightly, causing ischaemia, cut-through and cross-hatched suture marks.`,
    `Using catgut or rapidly absorbable suture for abdominal fascia, leading to dehiscence and incisional hernia.`,
    `Using a cutting needle on bowel or vessels, leaving slits that leak or bleed.`,
    `Closing contaminated wounds with braided non-absorbable sutures such as silk, which leads to chronic sinuses.`,
    `Grasping monofilament suture or the needle point with instruments, creating weak points or blunting the needle.`,
    `Using needle holders or artery forceps to grasp tissue they were not designed for, and using fine dissecting scissors on sutures.`,
    `Leaving facial sutures in for 10 days, producing permanent suture marks on the face.`,
    `Passing sharps hand to hand or recapping needles, causing avoidable needlestick injuries.`,
    `Assuming that boiling or soaking instruments in antiseptic sterilises them.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Kirk RM. Basic Surgical Techniques. 6th ed. Edinburgh: Churchill Livingstone Elsevier; 2010.`,
    `Farquharson M, Hollingshead J, Moran B, eds. Farquharson's Textbook of Operative General Surgery. 10th ed. Boca Raton: CRC Press; 2015.`,
    `Jenkins TPN. The burst abdominal wound: a mechanical approach. Br J Surg. 1976;63(11):873–876.`,
    `Israelsson LA, Jonsson T. Suture length to wound length ratio and healing of midline laparotomy incisions. Br J Surg. 1993;80(10):1284–1286.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.`,
    `World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.`,
    `National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment (NICE guideline NG125). London: NICE; 2019.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Löfgren J, Nordin P, Ibingira C, et al. A randomized trial of low-cost mesh in groin hernia repair. N Engl J Med. 2016;374(2):146–153.`,
    `Rutala WA, Weber DJ, and the Healthcare Infection Control Practices Advisory Committee. Guideline for disinfection and sterilization in healthcare facilities. Atlanta: Centers for Disease Control and Prevention; 2008.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old man has a 3 cm clean laceration of the cheek sustained 2 hours ago. After irrigation and buried dermal sutures, which material is most appropriate for the skin?`,
      options: [
        `3/0 silk on a cutting needle`,
        `6/0 nylon on a small reverse cutting needle`,
        `3/0 chromic catgut on a round-bodied needle`,
        `2/0 polypropylene on a round-bodied needle`,
        `4/0 polyglactin 910 on a taper-cut needle`,
      ],
      correctAnswer: 1,
      explanation: `Facial skin needs a fine, minimally reactive monofilament on a small reverse cutting needle, removed at 3–5 days, so 6/0 nylon is best. Silk is braided and reactive and 3/0 is far too thick for the face, leaving marks. Chromic catgut provokes marked inflammation and a round-bodied needle penetrates skin poorly. 2/0 polypropylene is too coarse. Braided polyglactin 910 is reactive on the skin surface and a 4/0 strand is thicker than needed; it belongs in the dermis, not the epidermis.`,
    },
    {
      id: 'q2',
      question: `A house officer closes a midline laparotomy in a malnourished 60-year-old woman. Which closure is most likely to minimise the risk of dehiscence and incisional hernia?`,
      options: [
        `Interrupted chromic catgut through all layers`,
        `Continuous rapid polyglactin 910 to the linea alba`,
        `Interrupted silk to the linea alba with 1 cm bites`,
        `Continuous slowly absorbable monofilament with small bites and a 4 to 1 suture to wound length ratio`,
        `Continuous polyglactin 910 to peritoneum alone, then skin staples`,
      ],
      correctAnswer: 3,
      explanation: `The linea alba regains strength slowly, so it needs a suture that holds for at least six weeks; small-bite continuous closure with slowly absorbable monofilament (polydioxanone) and a ratio of at least 4 to 1 reduced incisional hernia in the STITCH trial. Catgut and rapid polyglactin lose strength within days to two weeks. Silk is braided, can cause chronic sinuses and is not preferred for fascia. Closing peritoneum alone leaves the strength layer unsutured and invites a burst abdomen.`,
    },
    {
      id: 'q3',
      question: `During a small bowel anastomosis the scrub nurse offers several needles. Which needle is most appropriate?`,
      options: [
        `Round-bodied taper point, 1/2 circle`,
        `Conventional cutting, 3/8 circle`,
        `Reverse cutting, 3/8 circle`,
        `Straight Keith cutting needle`,
        `Spatula needle, 1/4 circle`,
      ],
      correctAnswer: 0,
      explanation: `Bowel is soft and tears easily, so a round-bodied taper-point needle that spreads rather than cuts tissue is used, and a 1/2 circle works well in the confined space of an abdomen. Conventional and reverse cutting needles slice the bowel wall and create holes that may leak. A straight needle is awkward in a deep space and increases sharps risk. Spatula needles are designed for splitting ophthalmic tissue planes and are not used on bowel.`,
    },
    {
      id: 'q4',
      question: `A 45-year-old man presents with a discharging sinus in the scar of a hernia repair performed four years ago in another hospital. Repeated courses of antibiotics have failed. What is the most likely cause?`,
      options: [
        `Recurrent inguinal hernia`,
        `Tuberculous lymphadenitis`,
        `Retained polydioxanone suture`,
        `Keloid formation`,
        `Infected braided non-absorbable suture`,
      ],
      correctAnswer: 4,
      explanation: `A persistent sinus that recurs despite antibiotics years after surgery is classic for an infected braided non-absorbable suture such as silk or braided polyester; bacteria in its interstices are shielded from neutrophils and antibiotics, and it must be explored and removed. Polydioxanone is a monofilament absorbed within about six months and rarely causes late sinuses. A recurrent hernia causes a bulge, not discharge. Keloid is a raised scar without pus. Tuberculosis is possible but much less likely in a surgical scar.`,
    },
    {
      id: 'q5',
      question: `A medical student asks why polyglactin 910 is described as having little useful strength left by about five weeks yet is still seen in tissue at six weeks. Which explanation is correct?`,
      options: [
        `The suture is non-absorbable but slowly weakens`,
        `Absorption is by proteolytic enzymes and is unpredictable`,
        `Loss of tensile strength precedes complete mass absorption`,
        `The coating persists after the core has dissolved`,
        `The suture has become encapsulated and will never be absorbed`,
      ],
      correctAnswer: 2,
      explanation: `Strength retention and mass absorption are separate properties: polyglactin 910 retains about half its strength at three weeks and little by five weeks, but is not fully absorbed until about 56–70 days, so material remains after its useful strength has gone. It is absorbable, not permanent. It is broken down by hydrolysis, not enzymes, which is why its course is predictable. The coating is a minor component that does not explain persistence, and encapsulation without absorption describes non-absorbable materials such as nylon or polypropylene.`,
    },
    {
      id: 'q6',
      question: `In the minor theatre a house officer needs to grasp the skin edges while placing interrupted sutures in a forearm laceration. Which instrument is most appropriate?`,
      options: [
        `Fine toothed dissecting forceps such as Adson forceps`,
        `Plain non-toothed dissecting forceps squeezed firmly`,
        `Babcock forceps`,
        `Spencer Wells artery forceps`,
        `Lane's tissue forceps`,
      ],
      correctAnswer: 0,
      explanation: `Fine toothed forceps hold skin securely with little pressure, gripping the dermis without crushing; this is less traumatic than plain forceps, which must be squeezed hard and crush the edge. Babcock forceps are atraumatic bowel-holding instruments and are too bulky for skin. Spencer Wells forceps are artery forceps with a ratchet that would crush the edge. Lane's forceps have a large tooth for holding tough tissue that will be excised, and would damage skin being preserved.`,
    },
    {
      id: 'q7',
      question: `During an appendicectomy, the surgeon wants to hold the appendix atraumatically while dividing the mesoappendix. Which instrument should the scrub nurse provide?`,
      options: [
        `Allis tissue forceps`,
        `Kocher's forceps`,
        `Babcock forceps`,
        `Backhaus towel clip`,
        `Payr crushing clamp`,
      ],
      correctAnswer: 2,
      explanation: `Babcock forceps have rounded, fenestrated jaws without teeth, designed to encircle tubular structures such as the appendix, bowel and fallopian tube without piercing them. Allis forceps have interlocking teeth and damage what they grasp. Kocher's forceps have a terminal tooth for tough tissue such as fascia. A towel clip has sharp pointed jaws for drapes and would perforate the appendix. A Payr clamp is a heavy crushing clamp for bowel that is being resected, not for holding the appendix during dissection.`,
    },
    {
      id: 'q8',
      question: `A 35-year-old woman had a laparotomy for perforated typhoid ileitis seven days ago. The nurse reports a sudden gush of pink fluid soaking her dressing. What should the house officer do first?`,
      options: [
        `Reapply a dry dressing and review in the morning`,
        `Remove alternate skin sutures to allow drainage`,
        `Start oral antibiotics and send a wound swab`,
        `Insert a corrugated drain through the wound at the bedside`,
        `Examine the wound, cover any exposed bowel with saline-soaked sterile packs and inform the senior surgeon`,
      ],
      correctAnswer: 4,
      explanation: `Serosanguinous discharge around the fifth to tenth postoperative day is the classic warning of abdominal wound dehiscence, for which a patient operated on for typhoid perforation with peritonitis is at high risk. The wound must be examined, exposed bowel covered with moist sterile packs, the patient resuscitated and the senior surgeon informed for return to theatre. A dry dressing and delayed review risks evisceration. Removing sutures or inserting a bedside drain may worsen the dehiscence. Antibiotics and swabs do not address the mechanical failure.`,
    },
    {
      id: 'q9',
      question: `A surgeon is about to perform a femoral artery anastomosis. Which suture is most appropriate?`,
      options: [
        `3/0 silk interrupted on a cutting needle`,
        `5/0 polypropylene continuous on a round-bodied double-armed needle`,
        `4/0 polyglactin 910 continuous on a round-bodied needle`,
        `3/0 chromic catgut interrupted`,
        `5/0 nylon on a reverse cutting needle`,
      ],
      correctAnswer: 1,
      explanation: `Vascular anastomoses need a permanent, inert, smooth monofilament that slides through the vessel wall and never loses strength; polypropylene on a round-bodied double-armed needle is standard. Silk is braided, reactive and degrades over time, and a cutting needle slices the vessel wall. Polyglactin 910 and catgut are absorbable, and losing strength before the anastomosis is fully mature risks false aneurysm. Nylon slowly loses strength and a reverse cutting needle would cut the artery wall.`,
    },
    {
      id: 'q10',
      question: `A 22-year-old woman with a history of keloids after ear piercing needs excision of a benign lump on the upper arm. Which closure strategy best reduces the risk of a keloid?`,
      options: [
        `Interrupted silk sutures left for 14 days`,
        `Skin staples removed at 10 days`,
        `Tight interrupted nylon sutures to prevent gaping`,
        `Layered closure with buried dermal sutures and an absorbable subcuticular suture`,
        `Leaving the wound open to heal by secondary intention`,
      ],
      correctAnswer: 3,
      explanation: `Keloid formation is promoted by tension, inflammation and infection, so a tension-free layered closure with buried dermal sutures and an absorbable subcuticular skin suture is the best preventive strategy, alongside counselling and early follow-up. Silk is reactive and prolonged retention adds inflammation and marks. Staples and tight interrupted sutures add surface trauma and tension. Secondary intention healing produces prolonged inflammation and a wider scar, which increases rather than reduces the risk.`,
    },
    {
      id: 'q11',
      question: `A 70-year-old woman on long-term prednisolone has a 4 cm pretibial skin flap laceration after knocking her leg on a bed frame. The skin is thin and friable. What is the most appropriate management?`,
      options: [
        `Tight interrupted 3/0 nylon sutures`,
        `Vertical mattress sutures with 2/0 silk`,
        `Reposition the flap with adhesive skin strips, apply a non-adherent dressing and elevate`,
        `Excise the flap and close primarily under tension`,
        `Skin staples and review in 14 days`,
      ],
      correctAnswer: 2,
      explanation: `Thin, steroid-damaged skin tears when sutured, and sutures in a pretibial flap cause tension, cut-out and necrosis. Repositioning the flap with adhesive strips, a non-adherent dressing and elevation is the preferred approach. Tight nylon sutures and silk mattress sutures will cut through the fragile skin. Excising viable tissue and closing under tension risks wound breakdown. Staples carry similar risks and cannot be placed accurately in friable skin.`,
    },
    {
      id: 'q12',
      question: `A 6-year-old boy has a 2 cm clean, straight forehead laceration with edges that come together easily. His mother is anxious about further needles. What is the best method of closure?`,
      options: [
        `Tissue adhesive applied to the surface of the apposed edges`,
        `Interrupted 3/0 nylon sutures under local anaesthetic`,
        `Skin staples`,
        `Vertical mattress sutures with 4/0 silk`,
        `Leave open and dress daily`,
      ],
      correctAnswer: 0,
      explanation: `Small, clean, low-tension lacerations in children are ideally closed with tissue adhesive, which is painless, needs no removal and gives good cosmetic results, applied on the surface of apposed skin, never into the wound. 3/0 nylon is too coarse for a child's face and needs removal. Staples are inappropriate for the face. Silk mattress sutures are reactive and leave marks. Leaving a clean, fresh facial wound open gives a worse scar than primary closure.`,
    },
    {
      id: 'q13',
      question: `A house officer is securing a chest drain and closes the skin with monofilament nylon. After three square throws the knot keeps loosening. What is the best explanation and correction?`,
      options: [
        `Nylon is braided and needs fewer throws; use two throws`,
        `The suture is too fine; change to a heavier silk`,
        `The knot is too tight; loosen it`,
        `The suture is absorbable and is dissolving`,
        `Monofilament nylon has high memory and low knot security; add more throws, laid flat`,
      ],
      correctAnswer: 4,
      explanation: `Nylon is a monofilament with high memory and a smooth surface, so it has low knot security; it typically needs four to six or more flat square throws. Nylon is not braided, so the first option misstates its structure. Changing to a heavier suture does not address knot technique, although silk is acceptable for drains. Tightness does not cause loosening. Nylon is non-absorbable and does not dissolve in hours.`,
    },
    {
      id: 'q14',
      question: `A ward nurse asks when to remove interrupted nylon sutures from a clean, healing abdominal incision in a well-nourished 40-year-old man. What is the most appropriate timing?`,
      options: [
        `2–3 days`,
        `3–5 days`,
        `5–7 days`,
        `10–14 days`,
        `21–28 days`,
      ],
      correctAnswer: 3,
      explanation: `Trunk and abdominal skin is under more tension and heals more slowly than the face, so interrupted sutures are usually removed at 10–14 days. Removal at 2–5 days is appropriate for the face and risks separation of the abdominal wound. Five to seven days suits the neck. Leaving sutures for three to four weeks allows epithelium to grow down the tracks and leaves cross-hatched marks, and increases stitch infection, unless the patient has specific risk factors for poor healing.`,
    },
    {
      id: 'q15',
      question: `A scrub nurse is asked for monopolar diathermy for a circumcision in an adult. What is the most appropriate response?`,
      options: [
        `Supply monopolar diathermy with the plate on the thigh`,
        `Advise bipolar diathermy, because monopolar current through the penis risks thrombosis and burns`,
        `Supply monopolar diathermy on cutting mode only`,
        `Advise that no diathermy should be used in men`,
        `Supply monopolar diathermy with alcohol skin preparation`,
      ],
      correctAnswer: 1,
      explanation: `In monopolar diathermy current passes through the patient to the return plate, concentrating in narrow structures such as the penis and digits, which can cause thrombosis, necrosis and burns. Bipolar diathermy confines current between the forceps tips and is the safe choice. Plate position and cutting mode do not remove the end-organ risk. Diathermy is not forbidden in men. Alcohol skin preparation with diathermy risks fire if it has not dried, and does not address the underlying problem.`,
    },
    {
      id: 'q16',
      question: `In a rural hospital the only absorbable sutures available are chromic catgut and polyglactin 910. A surgeon must close the ureter after removal of a stone. Which choice is best, and why?`,
      options: [
        `Silk, because it is permanent and strong`,
        `Polypropylene, because it is inert`,
        `Chromic catgut, because it is absorbed fastest in urine`,
        `Nylon, because it does not absorb`,
        `Polyglactin 910, because absorbable synthetic suture avoids stone formation and is predictably hydrolysed`,
      ],
      correctAnswer: 4,
      explanation: `Permanent sutures exposed to urine act as a nidus for stone formation, so only absorbable sutures should be used in the urinary tract. Polyglactin 910 is absorbed by predictable hydrolysis and provokes less inflammation than catgut. Silk, polypropylene and nylon are all non-absorbable and risk encrustation and stones. Chromic catgut is absorbable, but its enzymatic breakdown is unpredictable, particularly with infected urine, and it causes more tissue reaction, so it is the second choice.`,
    },
    {
      id: 'q17',
      question: `While closing the fascia, a house officer sustains a needlestick injury from a needle that has just passed through the tissues of a patient of unknown HIV status. What should be done first?`,
      options: [
        `Encourage gentle bleeding, wash with soap and water, and report immediately for risk assessment and post-exposure prophylaxis`,
        `Squeeze the wound hard and apply alcohol, then complete the operation and report the next day`,
        `Suck the wound and continue the operation`,
        `Wait for the patient's HIV test result before taking any action`,
        `Take baseline blood tests in two weeks and decide then`,
      ],
      correctAnswer: 0,
      explanation: `Immediate first aid is gentle bleeding and washing with soap and running water, followed by urgent reporting so the source risk can be assessed and HIV post-exposure prophylaxis started as early as possible, ideally within hours. Squeezing hard, scrubbing or sucking may increase tissue injury and is not recommended, and delaying reporting until the next day loses valuable time. Waiting for the source result or for two weeks delays prophylaxis beyond its window of greatest effectiveness.`,
    },
    {
      id: 'q18',
      question: `A trainee places a subcuticular skin closure for a clean thyroidectomy incision and wants to avoid suture removal. Which suture is most appropriate?`,
      options: [
        `3/0 silk`,
        `2/0 polydioxanone`,
        `4/0 poliglecaprone 25`,
        `3/0 chromic catgut`,
        `2/0 polypropylene`,
      ],
      correctAnswer: 2,
      explanation: `Poliglecaprone 25 is a smooth absorbable monofilament with low tissue reaction that loses strength over about two weeks, suiting subcuticular closure in a well vascularised site, and 4/0 is the right size for the neck. Silk is braided, reactive and non-absorbable. Polydioxanone 2/0 is thick and persists for months, so it may spit through thin neck skin. Chromic catgut is reactive and gives a worse scar. Polypropylene would need to be pulled out, which is what the trainee wants to avoid.`,
    },
    {
      id: 'q19',
      question: `A theatre technician proposes "sterilising" a minor operations set by boiling it for 20 minutes because the autoclave is broken. What is the most accurate response?`,
      options: [
        `Boiling is equivalent to autoclaving if continued for 20 minutes`,
        `Boiling does not reliably kill bacterial spores and is not sterilisation`,
        `Boiling is acceptable if followed by soaking in chlorhexidine`,
        `Boiling is preferred to autoclaving for metal instruments`,
        `Boiling sterilises instruments if salt is added to the water`,
      ],
      correctAnswer: 1,
      explanation: `Boiling at 100 °C at atmospheric pressure does not reliably kill bacterial spores, so it is not sterilisation, whatever the duration. Autoclaving works because steam under pressure reaches higher temperatures. Soaking in chlorhexidine or other antiseptics does not sterilise either. Metal instruments are ideal candidates for autoclaving, not boiling. Adding salt raises the boiling point only trivially. The correct response is to obtain properly sterilised instruments from another source or repair the autoclave.`,
    },
    {
      id: 'q20',
      question: `During a laparotomy the surgeon needs to occlude a loop of small bowel that will be preserved, to prevent spillage while an enterotomy is closed. Which instrument is most appropriate?`,
      options: [
        `Payr crushing clamp`,
        `Kocher's forceps`,
        `Lane's tissue forceps`,
        `Doyen non-crushing intestinal clamp`,
        `Spencer Wells artery forceps`,
      ],
      correctAnswer: 3,
      explanation: `A Doyen clamp has long, flexible jaws with longitudinal grooves that gently occlude the bowel lumen without crushing the wall, so it is used on bowel that will be preserved. A Payr clamp crushes bowel and is applied only to segments being resected. Kocher's and Lane's forceps have teeth that would damage the bowel. Spencer Wells artery forceps have transverse serrations and a ratchet designed to crush vessels, and would injure the bowel wall.`,
    },
    {
      id: 'q21',
      question: `A 30-year-old man has a 5 cm laceration on the sole of his foot from broken glass sustained 3 hours ago. The wound is clean after irrigation and there is no tendon injury. What is the most appropriate skin closure and removal plan?`,
      options: [
        `Interrupted 3/0 nylon sutures removed at about 14–21 days`,
        `Tissue adhesive alone`,
        `Interrupted 6/0 nylon removed at 5 days`,
        `Continuous rapid polyglactin 910 left to dissolve`,
        `Adhesive strips alone`,
      ],
      correctAnswer: 0,
      explanation: `Plantar skin is thick, under high mechanical stress and heals slowly, so strong interrupted non-absorbable sutures such as 3/0 nylon, left for about 14–21 days, are appropriate. Tissue adhesive and adhesive strips fail on weight-bearing, moist skin under tension. 6/0 nylon is far too fine for the sole and five days is too short. Rapid polyglactin 910 loses strength within about ten days, before the plantar wound has healed enough to bear weight.`,
    },
    {
      id: 'q22',
      question: `A surgeon dissecting around the inferior thyroid artery asks for scissors. The scrub nurse hands over straight Mayo scissors. Why is this the wrong instrument?`,
      options: [
        `Straight Mayo scissors are for cutting bone`,
        `Straight Mayo scissors have a cutting edge that is too fine for vessels`,
        `Mayo scissors are only used in orthopaedics`,
        `Straight Mayo scissors are designed for cutting wire`,
        `Straight Mayo scissors are heavy suture scissors; delicate dissection needs Metzenbaum or McIndoe scissors`,
      ],
      correctAnswer: 4,
      explanation: `Straight Mayo scissors are heavy and used to cut sutures; curved Mayo scissors cut tough tissue such as fascia. Delicate dissection near vessels and nerves needs fine, long-handled, short-bladed scissors such as Metzenbaum or McIndoe scissors. Mayo scissors are not for bone, which needs bone cutters, nor wire, which needs wire cutters. Their blades are heavy, not fine, and they are general surgical scissors used in all specialties, not only orthopaedics.`,
    },
    {
      id: 'q23',
      question: `A house officer inserting a Keith straight needle to secure a drain is told by the consultant to use a curved needle on a holder instead. What is the main reason?`,
      options: [
        `Straight needles cannot carry nylon`,
        `Straight needles are always round-bodied`,
        `Hand-held straight needles increase the risk of needlestick injury`,
        `Curved needles produce a smaller hole in all tissues`,
        `Straight needles are absorbable`,
      ],
      correctAnswer: 2,
      explanation: `Straight needles are held in the fingers, which brings the point close to the operator's hand and increases needlestick risk, so most units prefer curved needles mounted on a holder. Straight needles can carry nylon or silk. They are commonly cutting, not only round-bodied. Hole size depends on needle diameter and point type rather than curvature alone. Needles are steel and never absorbable; only sutures can be absorbable.`,
    },
    {
      id: 'q24',
      question: `On the fifth postoperative day after a groin incision, a single interrupted skin suture is surrounded by a small area of redness and a bead of pus. The rest of the wound is healthy and the patient is afebrile. What is the most appropriate management?`,
      options: [
        `Start intravenous antibiotics and leave the suture`,
        `Remove that suture, express and clean the pus, and dress the wound`,
        `Remove all sutures and pack the wound open`,
        `Return to theatre for wound exploration`,
        `Apply a topical steroid cream`,
      ],
      correctAnswer: 1,
      explanation: `A localised stitch abscess around a single suture in an otherwise healthy wound is managed by removing the offending suture, allowing drainage and dressing the wound; systemic antibiotics are needed only if there is spreading cellulitis or systemic upset. Intravenous antibiotics with the suture left in place leave the focus of infection. Removing all sutures and opening the whole wound is excessive. Theatre exploration is unnecessary for a superficial stitch abscess, and steroid cream would worsen infection.`,
    },
    {
      id: 'q25',
      question: `A trainee loading a needle holder grasps the needle at the swage to "get more length". What is the main problem with this?`,
      options: [
        `The needle cannot pass through skin at the swage`,
        `The suture will detach from the needle immediately`,
        `The needle point will be blunted`,
        `The swage is the weakest part, so the needle bends or breaks and is unstable in the jaws`,
        `It makes the needle round-bodied`,
      ],
      correctAnswer: 3,
      explanation: `The swage is the weakest part of the needle, and grasping it causes the needle to bend, break or rotate in the jaws; the needle should be held about one-third to one-half of the way from the swage. Grasping near the point, not the swage, blunts the tip. The suture does not necessarily detach instantly, though the swage can be damaged. Holding position does not change the needle's ability to pass through skin in principle, nor its cross-sectional shape.`,
    },
  ],
};

export default article;
