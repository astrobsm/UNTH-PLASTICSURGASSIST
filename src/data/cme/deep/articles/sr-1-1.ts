import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Flap Classification and Physiology',
  overview: `A flap is a unit of tissue that is moved from a donor site to a recipient site while keeping its own blood supply. That single feature separates a flap from a graft, which is detached completely and must acquire a new blood supply from the bed it is placed on. Because a flap brings its circulation with it, it can cover bare bone without periosteum, tendon without paratenon, cartilage without perichondrium, exposed hardware, irradiated beds and joint spaces, and it can carry bone, muscle, nerve, fascia and mucosa as well as skin. Flaps are therefore the central tool of reconstructive surgery.

For the senior resident preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, flap surgery is examined at three levels. The first is vocabulary: you must describe any flap precisely by its circulation, its constituents and the way it moves, and you must know the major classification systems (McGregor and Morgan, Cormack and Lamberty, Mathes and Nahai, the Gent and Tokyo consensus statements) with examples. The second is physiology: why flaps survive or die, what the angiosome and perforasome concepts mean, how choke vessels and the delay phenomenon work, what ischaemia–reperfusion injury does, and why venous congestion is so dangerous. The third is judgement: choosing the right flap for a given defect, planning it safely, monitoring it, and recognising and rescuing a failing flap before it is lost.

This lecture moves from definitions and history through cutaneous vascular anatomy, the classification systems, the geometry of local flaps and the physiology of flap perfusion, to monitoring, salvage, special patient groups and practice where resources are limited. Throughout, the emphasis is on what you would actually do on the ward and in theatre at a Nigerian teaching hospital, where pedicled flaps remain the workhorses of reconstruction, handheld Doppler may be the only monitoring device, and patients often present late with contaminated, high-energy wounds.`,
  learningObjectives: [
    'Define a flap, distinguish it from a graft, and outline the historical milestones that shaped modern flap surgery',
    'Describe the cutaneous vascular plexuses, direct and indirect cutaneous vessels, and the angiosome and perforasome concepts, including the role of choke vessels',
    'Classify any flap by circulation, constituents, contiguity and method of movement, and apply the Cormack–Lamberty and Mathes–Nahai systems with correct examples',
    'Explain the physiology of a raised flap: adrenergic denervation, perfusion pressure gradients, neovascularisation from the bed, ischaemia–reperfusion injury and the no-reflow phenomenon',
    'Explain the delay phenomenon, its proposed mechanisms and its practical methods',
    'Plan common local flaps (advancement, rotation, transposition, Z-plasty, rhomboid, bilobed, V–Y and keystone) with correct geometry',
    'Monitor flaps clinically and with adjuncts, distinguish arterial from venous compromise, and apply a structured salvage algorithm',
    'Adapt flap selection and perioperative care to children, the elderly, smokers, diabetics, patients with sickle cell disease and to resource-limited settings'
  ],
  sections: [
    {
      title: 'Definitions and Historical Development',
      content: `A precise vocabulary is the starting point. Examiners expect you to use these terms correctly and consistently.

| Term | Definition |
| --- | --- |
| Flap | Tissue transferred with an intact or surgically restored blood supply |
| Graft | Tissue detached completely and revascularised from the recipient bed |
| Pedicle | The attachment that carries the flap's blood supply (skin bridge, vessels, or both) |
| Island flap | A flap whose pedicle consists only of vessels (with or without a nerve), with no skin bridge |
| Free flap | A flap detached completely and revascularised by microvascular anastomosis |
| Composite flap | A flap containing more than one tissue type |
| Donor site | The area from which the flap is raised |
| Recipient site | The defect into which the flap is inset |
| Pivot point | The point about which a pedicled flap rotates; it determines the arc of rotation |
| Arc of rotation | The area a pedicled flap can reach while rotating about its pivot point |

**Why a flap rather than a graft?** A graft needs a vascularised bed. It will not take on bare cortical bone, bare tendon, bare cartilage, exposed metal, a heavily irradiated bed or a cavity. A flap is also indicated when bulk is needed (to fill dead space or obliterate a cavity), when padding is needed over a weight-bearing or pressure area, when a later operation will pass through the reconstruction (a tendon transfer or bone graft under a flap), when durable cover is needed over a joint, and when function must be restored (a functional muscle transfer or a sensate flap).

**Historical milestones.** The Sushruta Samhita of ancient India describes the use of cheek tissue to rebuild the nose, and the Indian forehead rhinoplasty came to European attention through a report in the Gentleman's Magazine of October 1794. Two centuries earlier, in 1597, Gaspare Tagliacozzi had published his staged nasal reconstruction using a pedicled flap from the upper arm, an early distant flap. The First World War produced the tubed pedicle, described independently by Gillies and by Filatov in 1917 (Ganzer described a similar technique in Germany at about the same time), which allowed skin to be "walked" in stages to distant sites; Esser described island flaps in the same era.

Modern understanding began with the recognition that flap survival depends on the vascular pattern rather than on geometry. Milton (1970) showed in pigs that increasing the width of a random flap did not increase the length that survived, overturning the idea of a fixed length to width ratio. McGregor and Jackson described the groin flap in 1972, and McGregor and Morgan (1973) formally separated random from axial pattern flaps. Daniel and Taylor (1973) reported a free groin flap transferred by microvascular anastomosis, one of the first clinical free skin flaps. Pontén (1981) introduced fasciocutaneous "superflaps" of the lower leg, and in the same year Mathes and Nahai published their classification of the vascular anatomy of muscles. Cormack and Lamberty (1984) classified fasciocutaneous flaps, and Taylor and Palmer (1987) described the angiosomes of the body. Koshima and Soeda (1989) described an inferior epigastric skin flap without rectus abdominis muscle, opening the perforator flap era, which was standardised by the Gent consensus (2003) and refined by the Tokyo consensus on propeller flaps (2011) and the perforasome concept (2009).`,
      subsections: [
        {
          title: 'Principles that outlive the techniques',
          content: `Several principles attributed to Gillies and Millard remain the backbone of flap planning and are favourite viva material.

- Replace like with like: match colour, texture, thickness and hair-bearing quality wherever possible.
- Think of the defect, not the wound: restore the missing anatomical layers (lining, support and cover) rather than simply closing a hole.
- Return normal tissue to normal position before deciding what is truly missing; scar contracture often distorts the apparent defect.
- Plan in reverse: design the flap backwards from the defect, using a template (a piece of glove paper or swab packet) to test reach and size.
- Always have a lifeboat: know the next option before you start, because the first flap may fail or prove inadequate.
- Never throw anything away until the operation is finished; discarded tissue may be needed as a graft or a second flap.
- Respect the donor site: the reconstruction should not create a worse problem than the one it solves.`
        },
        {
          title: 'Indications for flap cover',
          content: `In practice, the indications for a flap rather than a graft cluster into a small number of situations that you should be able to list quickly.

| Situation | Reason a flap is preferred |
| --- | --- |
| Bone without periosteum, tendon without paratenon, cartilage without perichondrium | Avascular beds will not support a graft |
| Exposed implants, plates or joint prostheses | Need vascularised cover to control or prevent infection |
| Open fractures with soft-tissue loss (Gustilo IIIB) | Muscle or fasciocutaneous flaps improve fracture healing and infection control |
| Irradiated or chronically infected beds | Imported well-vascularised tissue improves healing and antibiotic delivery |
| Pressure sores and weight-bearing areas | Bulk and durable padding are required |
| Dead space and cavities (osteomyelitis, empyema) | Muscle fills and sterilises the cavity |
| Planned secondary surgery beneath the cover | Grafts adhere; flaps allow later re-elevation |
| Functional restoration | Sensate flaps, innervated muscle transfer, vascularised bone or nerve |`
        }
      ]
    },
    {
      title: 'Cutaneous Vascular Anatomy',
      content: `Every flap classification is ultimately a statement about vascular anatomy. The skin receives its blood supply from source (segmental) arteries that run deep to the deep fascia. Branches leave these source vessels, pierce the deep fascia and spread out in a series of interconnected horizontal plexuses.

| Plexus (deep to superficial) | Features and relevance |
| --- | --- |
| Subfascial plexus | Small, on the deep surface of the deep fascia; minor contribution |
| Prefascial (suprafascial) plexus | Well developed in the limbs; the basis of fasciocutaneous flaps |
| Subcutaneous plexus | Within the fat; carries vessels and veins running with cutaneous nerves |
| Subdermal plexus | At the junction of dermis and fat; the main supply of random pattern flaps; seen as bleeding at the edge of a raised flap |
| Dermal plexus | Within the dermis; thermoregulatory function with arteriovenous shunts |
| Subepidermal plexus | Capillary loops in the papillary dermis; nutritive to the epidermis |

**Direct and indirect cutaneous vessels.** Direct cutaneous vessels pass from the source artery to the skin with the primary purpose of supplying skin; they run in the intermuscular septa or between muscles and reach the skin with little branching on the way. The superficial circumflex iliac artery (groin flap) and the superficial inferior epigastric artery are examples. Indirect cutaneous vessels are "spill-over" vessels that mainly supply deep structures such as muscle and only secondarily emerge to supply the skin; most musculocutaneous perforators are indirect.

**Septocutaneous and musculocutaneous perforators.** A septocutaneous perforator reaches the skin by travelling through an intermuscular septum without passing through muscle; the perforators of the radial artery in the forearm and of the peroneal artery in the leg are examples. A musculocutaneous perforator travels through a muscle on its way to the skin, as the deep inferior epigastric perforators do through rectus abdominis. The distinction matters surgically: septocutaneous perforators are quicker and safer to dissect, whereas intramuscular dissection of a musculocutaneous perforator is slower and risks injury to the vessel and the muscle's motor nerves.

**Taylor's observations on vessel behaviour.** Taylor's injection studies led to a set of anatomical generalisations that are useful when planning flaps in unfamiliar territory. Vessels follow the connective tissue framework and travel with nerves. They radiate from fixed points (where deep fascia is attached to bone or septa) towards mobile areas. Vessels hug the deep fascia before entering the subcutaneous tissue. They follow a law of equilibrium: if one vessel in an area is small, a neighbour is large, so the total supply to a territory is constant. Their size and orientation reflect tissue growth and differentiation.`,
      subsections: [
        {
          title: 'The angiosome concept',
          content: `Taylor and Palmer (1987) injected fresh cadavers and showed that the body is a three-dimensional jigsaw of composite blocks of tissue, each supplied by a named source artery and its accompanying veins. They called each block an angiosome and identified about 40 in the original study. Each angiosome includes skin, fat, fascia, muscle and bone, and its boundaries are usually within muscles rather than between them.

Adjacent angiosomes are linked by two types of connection.

- True anastomoses: vessels of unchanged calibre that connect neighbouring territories freely, with no reduction in diameter. Blood crosses them easily.
- Choke anastomoses (choke vessels): vessels of reduced calibre that link adjacent territories. At rest they limit flow across the boundary; under the stimulus of ischaemia, as when a flap is raised or delayed, they dilate and become true anastomoses over a period of days.

The practical rule derived from this work is that a flap based on one source vessel can reliably capture the adjacent angiosome across one set of choke vessels. Extending the flap across a second set of choke vessels into the next territory again is unreliable unless the flap is delayed, supercharged or turbocharged. This explains why the contralateral extension of a pedicled transverse rectus abdominis flap (across the midline into the opposite side's zone) is the least reliable part of the flap.`
        },
        {
          title: 'Perforasomes and linking vessels',
          content: `Saint-Cyr and colleagues (2009) extended the angiosome concept to individual perforators, describing the perforasome: the vascular territory supplied by a single perforator. Each perforasome is linked to its neighbours by direct and indirect linking vessels. Direct linking vessels run within the suprafascial and subdermal plexuses and connect adjacent perforators; indirect linking vessels connect through the subdermal plexus.

Saint-Cyr's principles are often examined and have direct design consequences.

- Each perforasome is linked to its neighbours by direct and indirect linking vessels, so a single perforator can perfuse several adjacent perforasomes.
- Flaps should be designed with their long axis in the direction of the linking vessels. In the limbs these run longitudinally, parallel to the limb axis; in the trunk they are orientated perpendicular to the midline.
- Filling occurs first into adjacent perforasomes of the same source artery, and only then into perforasomes of a neighbouring source artery.
- Perforators close to a joint are directional, filling away from the joint towards the middle of the limb segment; perforators in the middle of a segment fill in several directions. This influences which perforator is chosen for a propeller flap.
- Mass vascular filling of a perforasome increases with the size of the perforator and with hyperperfusion, which explains why a large perforator can carry a flap well beyond the territory predicted by the angiosome alone.`
        },
        {
          title: 'Venous anatomy and drainage',
          content: `Venous drainage is as important as arterial inflow, and many flap losses are venous. Skin drains through two systems. The superficial system consists of large valved subcutaneous veins (for example the cephalic, basilic, long and short saphenous and superficial inferior epigastric veins) that run independently of the arteries. The deep system consists of venae comitantes that accompany the arteries, usually as a pair, joined by ladder-like communications.

Valves direct flow towards the heart and from superficial to deep. Reversed-flow flaps (such as the distally based radial forearm or reverse sural flap) work because venous blood can bypass valves through the cross-communications between paired venae comitantes and through small collateral veins, a mechanism sometimes described as a bypass or crossover. When this bypass is inadequate the result is venous congestion, which is the most common problem with distally based flaps.

In some flaps the superficial system dominates. The deep inferior epigastric perforator flap, for example, can become congested if its superficial venous drainage is dominant and the superficial inferior epigastric vein has been divided; keeping a length of that vein for supercharging is a standard safeguard.`
        }
      ]
    },
    {
      title: 'Principles of Flap Classification',
      content: `No single classification describes every flap, so a flap is described by several independent attributes. Cormack and Lamberty's approach is usually taught as the "Cs" of flap description: circulation, constituents (composition), contiguity, contour (shape and inset, such as tubed or island) and conditioning (whether it has been delayed, expanded or otherwise prepared). Texts differ on whether three or five Cs are listed; what matters is that each attribute is described independently. A complete description might read: "a pedicled, axial pattern, fasciocutaneous transposition flap based on the superficial circumflex iliac artery", which tells the listener everything needed to understand its reliability and reach.

| Attribute | Categories | Examples |
| --- | --- | --- |
| Circulation | Random, axial, fasciocutaneous, musculocutaneous, perforator, venous, reverse-flow | Rhomboid flap (random); groin flap (axial) |
| Constituents | Cutaneous, fasciocutaneous, fascial, adipofascial, muscle, musculocutaneous, osseous, osteocutaneous, visceral | Fibula osteocutaneous flap; jejunal flap |
| Contiguity | Local, regional, distant (direct or tubed), free | Nasolabial (local); pectoralis major (regional); groin to hand (distant) |
| Method of movement | Advancement, rotation, transposition, interpolation, free transfer | V–Y advancement; bilobed transposition |
| Contour | Peninsular, island, tubed, propeller, turnover | Island radial forearm flap; tubed pedicle |
| Conditioning | Delayed, expanded, prefabricated, prelaminated | Delayed TRAM flap; expanded forehead flap |

This framework is useful in the viva because it lets you classify a flap you have never seen before. If asked to "classify flaps", begin with the framework, then give the named systems for each attribute, then examples.`,
      subsections: [
        {
          title: 'Peninsular, island and free flaps',
          content: `Contour and pedicle form overlap. A peninsular flap keeps a skin bridge at its base, so its blood supply travels through both the skin and any underlying vessels. An island flap is attached only by its vascular pedicle, with the skin bridge divided; this increases its arc of rotation and allows a one-stage transfer through a tunnel. A free flap is an island flap whose pedicle has been divided and reconnected to recipient vessels with microvascular anastomoses.

Moving from peninsular to island to free flap progressively increases freedom of movement but also progressively reduces the margin for error, because the blood supply now depends entirely on one or two small vessels and on their anastomoses. A kink or twist in an island pedicle, or compression in a tight tunnel, can be as lethal to the flap as anastomotic thrombosis.`
        }
      ]
    },
    {
      title: 'Classification by Circulation',
      content: `The vascular basis of a flap determines how long it can be, how far it can move, and how safely it can be raised.

**Random pattern flaps** have no named vessel running along their axis. They depend on the subdermal and dermal plexuses fed by small musculocutaneous perforators near their base. Their survival length is limited by perfusion pressure within the plexus. Traditional guidance gives safe length to width ratios of about 1:1 on the lower limb, about 2:1 to 3:1 on the trunk and upper limb, and up to about 4:1 to 5:1 on the face and scalp, where the dermal plexus is exceptionally rich. Milton's work showed that these ratios are empirical guides, not laws: widening the base does not lengthen the surviving part unless the wider base includes a new vessel. Most local flaps on the face (rhomboid, bilobed, rotation) are random flaps.

**Axial pattern flaps** contain a named direct cutaneous artery and its venae comitantes running along the long axis of the flap. McGregor and Morgan (1973) described the concept using the groin, deltopectoral and forehead flaps. Such a flap can be much longer than a random flap because its perfusion pressure is maintained along the axis of the vessel; beyond the end of the axial vessel, the distal part of the flap behaves as a random extension. An axial flap can be raised as a peninsular flap or as an island flap.

**Fasciocutaneous flaps** include the deep fascia, which carries the prefascial plexus fed by septocutaneous perforators. Pontén's "superflaps" of the lower leg (1981) survived with length to width ratios far greater than those of random flaps in the same area, because including the fascia captures the dominant longitudinal plexus of the limb.

**Musculocutaneous flaps** carry skin on an underlying muscle, the skin surviving on the perforators that leave the muscle. They are reliable, bulky and resistant to infection, but sacrifice the muscle's function.

**Perforator flaps** consist of skin and subcutaneous fat (sometimes fascia) supplied by an isolated perforator dissected free of the muscle or septum through which it passes. They spare muscle and allow thinning but demand meticulous dissection.

**Venous flaps** are perfused by veins alone, either flow-through (arterialised, with an artery connected to the afferent vein) or unipedicled. They are used mainly for small defects of the hand and fingers, have less predictable survival, and are a specialist option.

**Reverse-flow (distally based) flaps** receive arterial blood retrogradely through an arterial arcade or anastomosis distal to the point where the main vessel has been divided. Examples are the reverse radial forearm flap (fed retrogradely through the palmar arches) and the distally based sural flap (fed by peroneal perforators above the lateral malleolus). Their weakness is venous drainage.`,
      subsections: [
        {
          title: 'Cormack and Lamberty fasciocutaneous types',
          content: `Cormack and Lamberty (1984) classified fasciocutaneous flaps by the pattern of the perforators entering the fascial plexus. Learn the four types with an example of each.

| Type | Vascular pattern | Example |
| --- | --- | --- |
| A | Multiple fasciocutaneous perforators at the base, with the flap orientated along the dominant direction of the plexus | Pontén lower-leg superflaps |
| B | A single fasciocutaneous perforator of moderate size feeding a plexus at fascial level | Medial arm flap; scapular flap when raised on the circumflex scapular vessel |
| C | Multiple small perforators reaching the fascia along its length from a deep artery running in an intermuscular septum; the flap is raised with the source artery | Radial forearm flap |
| D | As type C, but raised as a composite with adjacent muscle and bone | Radial forearm osteocutaneous flap; fibula osteoseptocutaneous flap |

Type C and D flaps sacrifice a major limb artery (the radial or peroneal artery). Before raising a radial forearm flap you must confirm that the hand is adequately supplied by the ulnar artery, by the Allen test or by Doppler or duplex assessment.`
        },
        {
          title: 'Mathes and Nahai fasciocutaneous types',
          content: `Mathes and Nahai (1997) offered a simpler three-type classification of fasciocutaneous flaps based on the route of the perforator to the skin.

| Type | Route of the vessel | Examples |
| --- | --- | --- |
| A | Direct cutaneous: the vessel travels in the subcutaneous tissue to the skin | Groin flap (superficial circumflex iliac); superficial inferior epigastric artery flap |
| B | Septocutaneous: the vessel travels through an intermuscular septum | Radial forearm, lateral arm, scapular and parascapular flaps |
| C | Musculocutaneous: the vessel perforates muscle on its way to the skin | Deep inferior epigastric perforator flap, many thigh flaps |

The two systems are complementary: Cormack and Lamberty describe the pattern within the flap, while Mathes and Nahai describe the route the perforator takes, which tells you how difficult the dissection will be.`
        },
        {
          title: 'Nakajima and Hallock: routes to the skin',
          content: `Nakajima and colleagues (1986) described six routes by which vessels reach the skin: direct cutaneous, direct septocutaneous, direct cutaneous branch of a muscular vessel, perforating cutaneous branch of a muscular vessel, septocutaneous perforator and musculocutaneous perforator. Hallock later simplified the concept into direct perforators, which pierce only the deep fascia after leaving the source vessel, and indirect perforators, which first traverse another deep structure, most often muscle. Authors differ on exactly where septocutaneous vessels fall in this scheme, so in an examination define your terms before using them. You do not need to memorise all six of Nakajima's routes for most examinations, but you should understand the direct versus indirect distinction and why it predicts ease of dissection.`
        }
      ]
    },
    {
      title: 'Muscle and Musculocutaneous Flaps',
      content: `Muscle flaps are among the most reliable flaps in reconstructive surgery. Muscle is highly vascular, fills dead space, conforms to irregular cavities, and has well-documented benefits in contaminated wounds and osteomyelitis, where it improves local oxygen tension, leukocyte function and antibiotic delivery. Its disadvantages are loss of function at the donor site, bulk that may atrophy unpredictably after denervation, and the need to cover it with a split skin graft unless a skin paddle is carried.

Mathes and Nahai (1981) classified muscles by the number and relative size of the vascular pedicles entering them. This classification predicts which muscles can be raised safely on which pedicle and how far they can rotate, and it is one of the most frequently examined lists in plastic surgery.

| Type | Vascular pattern | Examples | Practical consequence |
| --- | --- | --- | --- |
| I | One vascular pedicle | Gastrocnemius (medial and lateral heads), tensor fasciae latae, anconeus | Whole muscle survives on the single pedicle; excellent pedicled or free flaps |
| II | One dominant pedicle and one or more minor pedicles | Gracilis, soleus, trapezius, vastus lateralis | Survives on the dominant pedicle; minor pedicles alone usually do not supply the whole muscle |
| III | Two dominant pedicles | Gluteus maximus, rectus abdominis, serratus anterior, temporalis | Either pedicle can support the muscle; the muscle can be split into two flaps |
| IV | Multiple segmental pedicles of similar size | Sartorius, tibialis anterior, extensor digitorum longus, extensor hallucis longus | Each pedicle supplies only a segment; limited arc and limited usable length |
| V | One dominant pedicle and secondary segmental pedicles | Latissimus dorsi, pectoralis major | Survives on either the dominant or the segmental supply; allows turnover (reversed) flaps |

**Clinical applications of the classification.** The medial gastrocnemius (type I) rotates on its single sural pedicle to cover the knee and proximal third of the tibia. The soleus (type II) covers the middle third of the tibia; a distally based hemisoleus relies on minor posterior tibial perforators and is less reliable. The gracilis (type II) is a workhorse free functional muscle transfer because its dominant pedicle and obturator nerve allow innervated transfer. The rectus abdominis (type III) can be pedicled superiorly on the superior epigastric vessels for sternal and chest defects, or inferiorly on the deep inferior epigastric vessels for groin, perineal and thigh defects. The latissimus dorsi (type V) can be raised on the thoracodorsal vessels as a pedicled or free flap, or turned over on its paraspinal segmental perforators to cover midline back defects such as those after myelomeningocele repair. The pectoralis major (type V) can be raised on the thoracoacromial vessels for head and neck reconstruction, or turned over on the internal mammary perforators for sternal wounds.`,
      subsections: [
        {
          title: 'Muscle flap planning points',
          content: `Several practical points flow from muscle anatomy.

- Identify the dominant pedicle and its entry point, since this is the pivot point of a pedicled muscle flap; the arc of rotation is measured from it.
- Know the motor nerve. Denervating a muscle flap (for example dividing the thoracodorsal nerve) reduces unwanted contraction and leads to atrophy, which is desirable for contour but not for functional transfer.
- Before using a muscle that is part of a functional group, consider the donor deficit. Gastrocnemius harvest is well tolerated because soleus continues plantarflexion, but harvesting both heads weakens push-off.
- Use the muscle's origin and insertion: releasing the origin or insertion increases reach, and scoring the fascia (epimysium) at right angles to its fibres allows a muscle to spread over a wider defect.
- In trauma, muscle in the zone of injury may be damaged or its pedicle thrombosed. A local muscle flap raised from within the zone of injury is less reliable, which is one argument for a free flap in high-energy lower-limb trauma.`
        },
        {
          title: 'Musculocutaneous flaps and skin paddles',
          content: `A musculocutaneous flap carries a paddle of skin over the muscle, supplied by perforators passing through it. The skin paddle must sit over the part of the muscle where the perforators are densest. For the latissimus dorsi this is the proximal and lateral muscle; for the pedicled transverse rectus abdominis flap it is the periumbilical region, where the largest deep inferior epigastric perforators cluster.

Hartrampf and colleagues described perfusion zones of the transverse lower abdominal flap, later revised by Holm and colleagues using indocyanine green angiography. The revised sequence places the ipsilateral lateral zone second and the contralateral medial zone third, with the contralateral lateral zone the least well perfused and usually discarded. Examiners may ask about both versions; the key teaching point is that tissue across the midline and furthest from the pedicle is the least reliable.`
        }
      ]
    },
    {
      title: 'Perforator, Propeller and Special Flaps',
      content: `Perforator flaps carry skin and fat supplied by a perforator that has been dissected free from the muscle or septum it traverses. Their advantages are preservation of muscle function, reduced donor site morbidity, freedom to thin the flap and to design it wherever a suitable perforator exists, and a long pedicle when the dissection is continued back to the source vessel. Their disadvantages are a learning curve, longer operating times for intramuscular dissection, anatomical variability and vulnerability of a single small perforator to twisting, kinking and spasm.

**Naming: the Gent consensus.** The Gent consensus (Blondeel and colleagues, 2003) recommended that a perforator flap be named after its nutrient artery or vessels, not after the underlying muscle, and defined a perforator flap as a flap consisting of skin and/or subcutaneous fat supplied by vessels that pierce the deep fascia. If there is a potential to harvest several perforator flaps from one vessel, the name of the anatomical region or muscle is added. Hence the deep inferior epigastric artery perforator (DIEAP) flap, superior and inferior gluteal artery perforator flaps (SGAP, IGAP), the thoracodorsal artery perforator (TAP) flap and the anterolateral thigh (ALT) flap, which is supplied by perforators of the descending branch of the lateral circumflex femoral artery.

**Free-style flaps.** Wei and Mardini (2004) described free-style flaps raised on any perforator located with a handheld Doppler, without dependence on a named, pre-mapped flap. The concept extends to free-style pedicled perforator flaps for local defects.`,
      subsections: [
        {
          title: 'Propeller flaps and the Tokyo consensus',
          content: `The Tokyo consensus (Pignatti and colleagues, 2011) defined a propeller flap as an island flap that reaches the recipient site through axial rotation. The flap has two "blades" either side of its pedicle; rotating it brings the larger blade into the defect while the smaller blade closes part of the donor site. The consensus classified propeller flaps by their pedicle.

| Type | Pedicle |
| --- | --- |
| Subcutaneous pedicled propeller flap | A subcutaneous pedicle of fat without an identified vessel |
| Perforator pedicled propeller flap | A skeletonised perforator; the most common form |
| Supercharged perforator pedicled propeller flap | As above, with an additional venous or arterial anastomosis |

Rotations of 90° to 180° are described. Rotation twists the perforator; venous outflow is more vulnerable to torsion than arterial inflow, so meticulous release of fibrous bands around the perforator (to give a long, freely mobile pedicle) and avoidance of tension are essential. In the lower leg, propeller flaps based on posterior tibial or peroneal perforators are useful for small to moderate defects of the distal third, an area that is notoriously difficult to cover.`
        },
        {
          title: 'Keystone and V–Y perforator islands',
          content: `Behan (2003) described the keystone design perforator island flap: a curvilinear trapezoid (shaped like the keystone of a Roman arch) designed alongside an elliptical defect, with its width roughly equal to that of the defect, islanded on its underlying perforators and advanced with V–Y closure at each end. Four types were described, ranging from a simple flap without division of the deep fascia to variants with fascial division, a split-thickness skin graft to the secondary defect, and a double opposing design for larger defects. The flap is attractive in resource-limited settings because it needs no microsurgery, no preoperative imaging and little special equipment, and it is widely used after excision of skin cancers on the limbs and trunk.

V–Y advancement flaps can also be islanded on perforators; the Atasoy (volar) and Kutler (lateral) V–Y flaps for fingertip amputation are classic small examples.`
        },
        {
          title: 'Composite and engineered flaps',
          content: `A number of specialised flap concepts may be examined by definition.

| Concept | Definition | Example |
| --- | --- | --- |
| Chimeric flap | Several independent flaps, each with its own vascular branch, all arising from one source vessel | Subscapular system: scapular skin, latissimus dorsi and serratus anterior on one pedicle |
| Conjoined flap | Several flap territories that remain physically attached but have independent vascular supplies | Bipedicled DIEAP flap |
| Flow-through flap | A flap whose pedicle is anastomosed at both ends, bridging a vascular gap while perfusing the flap | Radial forearm flap restoring a segmental arterial defect |
| Supercharged flap | An additional flap vessel anastomosed to a recipient vessel outside the flap's own pedicle, to augment inflow or drainage | Superficial inferior epigastric vein anastomosis in a DIEAP flap |
| Turbocharged flap | Additional anastomosis to a branch of the flap's own pedicle within the flap | Second DIEAP pedicle joined to a branch of the first |
| Prefabricated flap | A new vascular pedicle is implanted into tissue, which is transferred later once it has been vascularised | Vascular carrier placed beneath expanded skin |
| Prelaminated flap | Additional tissue layers (grafts, cartilage, mucosa) are added to an existing flap before transfer | Forearm flap prelaminated with cartilage for nasal lining |
| Sensate flap | Carries a cutaneous nerve for coaptation to a recipient nerve | Sensate radial forearm or ALT flap |
| Functional muscle transfer | Innervated muscle with nerve coaptation to restore movement | Free gracilis for facial reanimation |`
        }
      ]
    },
    {
      title: 'Classification by Contiguity and Movement',
      content: `How a flap reaches the defect is the third classical axis of description.

| Category | Definition | Examples |
| --- | --- | --- |
| Local flap | Raised from tissue immediately adjacent to the defect | Rhomboid, bilobed, rotation, V–Y |
| Regional flap | Raised from the same anatomical region but not adjacent, often on a named pedicle | Pectoralis major for the neck; gastrocnemius for the knee |
| Distant direct flap | Raised from a distant part of the body; the recipient part is brought to the donor and immobilised until the pedicle is divided | Groin flap for the hand; cross-leg flap; cross-finger flap |
| Distant tubed flap | Skin tubed and transferred in stages ("walked") to a distant site | Historical tubed pedicles; still occasionally used |
| Free flap | Detached and revascularised by microvascular anastomosis | ALT, latissimus dorsi, fibula, radial forearm |

**Local flaps by method of movement.** Local flaps move in one of three ways, or a combination of them.

- Advancement flaps slide forward in a straight line into the defect without rotation or lateral movement. Examples include the simple rectangular (U-shaped) advancement, the bipedicle advancement, the V–Y and Y–V advancement, and the island advancement.
- Rotation flaps are semicircular flaps that rotate about a pivot point into an adjacent defect, which is usually triangular. Large scalp and cheek rotation flaps are typical.
- Transposition flaps are rectangular or rhomboid flaps that lift over an intervening area of intact skin to reach the defect, leaving a secondary defect that is closed directly or grafted. The rhomboid (Limberg), Dufourmentel, bilobed, nasolabial and Z-plasty flaps are examples.

**Interpolation flaps** are a special form of transposition in which the flap passes over or under intervening tissue and its pedicle must be divided at a second stage. The paramedian forehead flap for nasal reconstruction, the interpolated nasolabial flap and the Abbe (cross-lip) flap are classic examples. The pedicle is usually divided at about three weeks, once neovascularisation from the bed is sufficient.`,
      subsections: [
        {
          title: 'Effective length and pivot points',
          content: `Any flap that rotates or transposes loses effective length as it moves, because the line from the pivot point to the furthest point of the flap is shorter than the line from the pivot point to the furthest point of the defect once the flap is rotated. This is the most common reason a flap that looked adequate on the drawing "falls short" in theatre.

The safeguards are simple.

- Measure from the pivot point (not from the base) to the furthest point of the defect, and make the flap at least that long.
- Test the plan with a template before cutting, rotating the template about the pivot point.
- Remember that the more a flap is rotated, the greater the loss of length and the larger the standing cone (dog-ear) at the pivot.
- A back-cut at the base of a rotation flap increases reach, but it narrows the pedicle and may cut across the blood supply; use it sparingly.
- Excising a Burow's triangle at the base of an advancement or rotation flap removes the standing cone and helps the flap move.`
        }
      ]
    },
    {
      title: 'Geometry of Common Local Flaps',
      content: `Local flaps are examined both in the viva and in the clinical where you may be asked to draw a flap for a given defect. Precise geometry wins marks.

**Z-plasty.** A Z-plasty consists of a central limb along the line of the contracture or scar and two lateral limbs of equal length at equal angles to it, creating two triangular transposition flaps. Transposing the flaps lengthens the central axis and rotates it through 90°. The theoretical gain in length depends on the angle.

| Angle of lateral limbs | Theoretical gain in length of central limb |
| --- | --- |
| 30° | 25% |
| 45° | 50% |
| 60° | 75% |
| 75° | 100% |
| 90° | 120% |

The actual gain is usually less than the theoretical gain because of skin elasticity and tension. Angles of 60° are a common compromise: larger angles give more length but are harder to transpose and produce bigger standing cones. Multiple Z-plasties in series give the same total lengthening as one large Z-plasty with less lateral tension, which is why they are preferred along long linear contractures. The four-flap and five-flap (jumping man) variants are used for web contractures such as the first web space.

**Rhomboid (Limberg) flap.** The defect is converted into a rhombus with angles of 60° and 120°. The short diagonal is extended beyond the defect by its own length, and a second line of the same length is drawn parallel to one side of the rhombus, at 60°. Four Limberg flaps can be designed for any rhombus, and the best one is chosen so that the donor site closes along the line of maximum extensibility and the scars fall in relaxed skin tension lines.

**Dufourmentel flap.** A modification for rhomboid defects with angles other than 60° and 120°. The flap's first limb bisects the angle between the extended short diagonal and the extension of one side of the rhombus; its second limb runs parallel to the long diagonal. It requires less rotation and leaves a smaller standing cone.

**Bilobed flap.** Two transposition lobes share a single base. The first lobe fills the defect and the second, smaller lobe fills the donor site of the first, with the second lobe's donor site closed directly. Zitelli's modification limits the total arc of rotation to about 90° to 100° (about 45° to 50° for each lobe) and excises a triangle of skin at the pivot, which reduces standing cones and pincushioning. It is particularly useful for defects of the lower third of the nose up to about 1.5 cm.

**Rotation flap.** A semicircular flap is designed so that its curved border continues from the edge of a triangular defect. The arc must be long (several times the width of the defect) so that the tension is spread out. A back-cut or a Burow's triangle on the outer edge of the arc helps rotation. Rotation flaps work well on the scalp, cheek and buttock, where there is laxity at a distance from the defect.

**V–Y advancement.** A V-shaped flap is incised, advanced on its subcutaneous or perforator pedicle and closed as a Y, which lengthens tissue along the axis of the V. It is used for fingertip amputations, upper lip and columella lengthening, and small to moderate defects on the trunk and limbs. The reverse manoeuvre, Y–V, shortens tissue along that axis and is used for releasing contracted webs.`,
      subsections: [
        {
          title: 'Choosing a local flap for a defect',
          content: `A systematic approach to local flap selection reduces errors.

1. Define the defect: size, depth, layers missing, and its position relative to free margins (eyelid, lip, nasal ala) that could be distorted.
2. Identify where the tissue reservoir is: palpate and pinch to find loose skin, and identify relaxed skin tension lines and aesthetic subunit boundaries.
3. Choose a flap whose donor site closes along the line of greatest laxity and whose scars lie in relaxed skin tension lines or subunit junctions.
4. Avoid placing tension vectors perpendicular to a free margin; tension should run parallel to it to avoid ectropion or lip eversion.
5. Check effective length with a template, and plan management of standing cones before incising.
6. Always know the alternative: a skin graft, a different local flap, or a regional flap.`
        }
      ]
    },
    {
      title: 'Physiology of the Raised Flap',
      content: `When a flap is raised, three things happen at once: part of its arterial inflow is divided, part of its venous and lymphatic drainage is divided, and its sympathetic nerve supply is cut. Its survival depends on how the remaining circulation adapts over the next few days and on how quickly new vessels grow in from the recipient bed.

**Normal skin microcirculation.** Blood flow to skin far exceeds its nutritional needs because skin is a thermoregulatory organ. Flow is regulated at the level of arterioles and precapillary sphincters and through arteriovenous anastomoses that shunt blood away from capillaries. Control is both systemic (sympathetic adrenergic vasoconstriction and circulating catecholamines) and local (metabolic factors such as hypoxia, carbon dioxide, acidosis and adenosine, and endothelial factors such as nitric oxide, prostacyclin and endothelin).

**Adrenergic denervation.** Cutting the sympathetic nerves causes a release of noradrenaline from the divided nerve terminals, producing intense vasoconstriction in the first hours after elevation. Over roughly the next one to two days the noradrenaline stores are exhausted and the vessels lose sympathetic tone; flow then becomes governed by local factors. This early hyperadrenergic period is when the distal part of a flap is most vulnerable.

**Perfusion pressure gradient.** Perfusion pressure falls progressively along a flap as distance from the pedicle increases. At some point it falls below the critical closing pressure of the arterioles, and flow ceases; tissue beyond that point dies. This is why necrosis begins at the tip of a flap and why a wider base does not help unless it contains an additional vessel.

**Neovascularisation.** New vessels grow into the flap from the recipient bed and margins. Ingrowth begins within the first days, and by about three weeks most pedicled flaps have enough new supply for the pedicle to be divided safely. This is the basis for dividing the pedicles of groin, cross-leg, forehead and cross-finger flaps at about three weeks. Neovascularisation is slower in irradiated, scarred or infected beds and in smokers and diabetics, and some surgeons test the flap by clamping the pedicle before dividing it.

**Venous and lymphatic changes.** Elevation divides lymphatics, so every raised flap becomes oedematous; interstitial oedema increases the distance for oxygen diffusion and raises tissue pressure, which compresses capillaries and venules. Venous outflow is lower-pressure and more easily obstructed than arterial inflow, which is why congestion is common in pedicled, reverse-flow and propeller flaps.`,
      subsections: [
        {
          title: 'Why venous congestion kills flaps',
          content: `Arterial insufficiency starves a flap, but venous obstruction actively harms it. When outflow is obstructed while inflow continues, blood pools in the capillaries and venules, intravascular pressure rises, fluid is forced into the interstitium, and red cells sludge. Capillary flow stops, oxygen delivery falls, the endothelium is damaged, and thrombosis spreads through the microcirculation from the venous side. Experimental work suggests that total venous occlusion causes more extensive damage than arterial occlusion of the same duration, and that the microcirculation may then fail to reperfuse even after the venous obstruction is relieved.

The clinical lesson is that venous congestion must be recognised and treated early: within a few hours, not the following morning.`
        },
        {
          title: 'Ischaemia–reperfusion and no-reflow',
          content: `During ischaemia, cells switch to anaerobic metabolism. ATP falls, membrane pumps fail, calcium and sodium accumulate inside the cells, and the cells swell. Xanthine dehydrogenase is converted to xanthine oxidase, and hypoxanthine accumulates from the breakdown of ATP.

When blood flow is restored, oxygen arrives and xanthine oxidase converts hypoxanthine to uric acid while generating superoxide radicals. These reactive oxygen species, together with activated neutrophils, cause the reperfusion injury: lipid peroxidation of membranes, endothelial injury, increased permeability and oedema. Neutrophils adhere to the endothelium through selectins and integrins binding to intercellular adhesion molecules, migrate into the tissue and release further oxidants and proteases. Complement activation and platelet aggregation add to the damage.

If ischaemia is prolonged, the microcirculation may fail to reperfuse even though the arterial anastomosis is patent. This is the **no-reflow phenomenon**, caused by endothelial swelling, interstitial oedema compressing capillaries, intravascular platelet and leukocyte plugging and microthrombosis. A flap with no reflow will not recover by revising its anastomosis.

**Ischaemia tolerance.** Tissues differ in how long they tolerate warm ischaemia. As approximate guides from experimental and clinical experience, jejunum tolerates the least (about 1–2 hours), muscle about 2–3 hours, and skin and fat about 4–6 hours, with bone in between. Cooling reduces metabolic demand and prolongs tolerance. In practice, the ischaemia time of a free flap should be kept as short as reasonably possible and a muscle or bowel flap should be revascularised promptly.

**Primary and secondary ischaemia.** Primary ischaemia is the planned interval between dividing the pedicle and completing the anastomoses. Secondary ischaemia is any further ischaemic episode after reperfusion, typically from postoperative thrombosis of the anastomosis. Experimental work consistently shows that flaps tolerate secondary ischaemia less well than primary ischaemia of the same length, because the reperfused tissue is already primed with activated endothelium and leukocytes. This is a further reason why a thrombosed free flap must be re-explored within hours rather than at the next convenient list.`
        },
        {
          title: 'Rheology and systemic factors',
          content: `Flow through small vessels obeys the principles of the Hagen–Poiseuille relationship: flow is proportional to the fourth power of the radius and inversely proportional to viscosity and length. Small changes in vessel radius (from vasospasm, kinking or external compression) therefore produce large changes in flow, while viscosity depends mainly on haematocrit and temperature.

Practical consequences:

- A moderate haematocrit (often quoted at about 30–35%) is a reasonable compromise between oxygen-carrying capacity and viscosity; there is no evidence for deliberate haemodilution below this.
- Hypothermia increases viscosity and causes vasoconstriction; keep the patient and the flap warm.
- Hypovolaemia triggers sympathetic vasoconstriction; maintain adequate circulating volume and urine output, avoiding both underfilling and fluid overload, which worsens flap oedema.
- Pain and anxiety raise catecholamines; good analgesia is part of flap care.
- Vasopressors are no longer regarded as absolutely forbidden after free flap surgery; judicious use to maintain blood pressure in a well-filled patient is acceptable in many units, but practice and evidence vary.`
        },
        {
          title: 'The delay phenomenon',
          content: `Delay is a surgical preconditioning manoeuvre in which part of a flap's blood supply is divided some days before the flap is fully raised and transferred. A delayed flap survives to a greater length than a flap of the same design raised in one stage. The delay phenomenon has been used since the era of the tubed pedicle and remains useful for long random or axial flaps and for extending a flap across a second set of choke vessels.

**Proposed mechanisms.** No single mechanism explains delay; several operate together.

| Mechanism | Explanation |
| --- | --- |
| Sympathectomy (hyperadrenergic) theory | The vasoconstrictor surge after division of sympathetic nerves occurs at the first (delay) operation; by the time of transfer the noradrenaline stores are exhausted, so the flap is not exposed to a second surge |
| Ischaemic conditioning | Mild ischaemia induced by the delay stimulates angiogenic factors (such as vascular endothelial growth factor) and metabolic adaptation, making the tissue more tolerant of ischaemia |
| Choke vessel dilatation | Choke vessels between adjacent angiosomes dilate and reorganise into true anastomoses over days, allowing the flap to capture the adjacent territory reliably |
| Reorientation of vessels | Vessels within the flap become aligned with the long axis of the flap |

Taylor's experimental work showed that choke vessels begin to enlarge within days of delay and that the change is substantial by the end of the first week. Clinically, most surgeons transfer a delayed flap at an interval of about 10–14 days.

**Methods of delay.**

- Surgical delay by incision: incising the margins of the flap (often a bipedicle design first) without fully raising it.
- Surgical delay by partial elevation: raising the flap and returning it to its bed.
- Vascular delay: ligating a selected vessel in advance, such as ligating the deep inferior epigastric vessels before a pedicled superiorly based transverse rectus abdominis flap, so that the superior epigastric system is augmented.
- Tissue expansion: expansion itself produces a delay effect, with increased vascularity of the expanded capsule and tissue.

Pharmacological delay has been studied extensively in experimental models, but no drug has an established role in routine clinical practice.`
        },
        {
          title: 'Ischaemic preconditioning',
          content: `Remote and local ischaemic preconditioning (brief cycles of ischaemia and reperfusion, for example by cycling a tourniquet on a limb before flap harvest) has been shown experimentally to increase tolerance to subsequent ischaemia. Clinical evidence in flap surgery is limited and inconsistent, and it is not standard practice. It is reasonable to mention it in an examination as an area of research, but not to recommend it as an established technique.`
        }
      ]
    },
    {
      title: 'Patient and Wound Factors in Flap Survival',
      content: `Flap survival depends as much on the patient and the wound as on the design. Assessing these factors is part of flap planning and is a common focus in the long case.

| Factor | Effect | Practical response |
| --- | --- | --- |
| Smoking | Nicotine causes vasoconstriction; carbon monoxide reduces oxygen delivery; increased platelet aggregation; impaired healing | Stop smoking at least four weeks before elective surgery and during healing; avoid long random flaps and extensive undermining in smokers |
| Diabetes mellitus | Microvascular disease, impaired neutrophil function and healing, infection | Optimise glycaemic control; assess for peripheral arterial disease |
| Peripheral arterial disease | Reduced inflow; recipient vessel disease | Clinical vascular examination, ankle–brachial pressure index, duplex or angiography; consider revascularisation first |
| Sickle cell disease | Vaso-occlusion, sickling in hypoxia, acidosis, cold and dehydration | Perioperative haematology input; keep warm, well hydrated and oxygenated; plan transfusion where indicated |
| Previous radiotherapy | Fibrosis, endarteritis, poor vessels and poor healing | Bring in well-vascularised tissue; choose recipient vessels outside the field |
| Malnutrition and hypoalbuminaemia | Impaired healing, oedema, infection | Nutritional assessment and support before elective reconstruction |
| Obesity | Wound complications, fat necrosis, venous thrombosis | Careful design, thromboprophylaxis |
| Infection in the wound | Thrombosis of pedicle and recipient vessels; wound breakdown | Thorough debridement before definitive cover |
| Tension, kinking, compression | Obstruct inflow and especially outflow | Tension-free inset, generous tunnels, avoid circumferential dressings |
| Haematoma | Compression and toxic effect of free haemoglobin and iron | Meticulous haemostasis; drains; evacuate promptly |
| Dependency of a limb | Venous congestion | Elevation; staged dangling regimens for lower-limb flaps |

**Investigations before flap surgery.** These are tailored to the patient and the flap.

- Full blood count and haemoglobin, so that anaemia can be corrected.
- Haemoglobin genotype in Nigerian patients of unknown genotype, because sickle cell disease and trait influence perioperative care.
- Blood glucose and glycated haemoglobin in diabetics or suspected diabetics.
- Serum albumin and nutritional assessment in chronically ill or malnourished patients.
- Coagulation screen where indicated, and a thrombophilia screen only for those with a history suggesting a prothrombotic state.
- Handheld Doppler mapping of perforators and pedicles; computed tomographic angiography for perforator mapping in abdominal flaps, and for assessing run-off vessels in lower-limb trauma when pulses are abnormal or when a free flap is planned.
- Allen test or duplex assessment of palmar arch continuity before a radial forearm flap.

**Interpreting handheld Doppler.** A strong, pulsatile signal at a consistent point suggests a perforator, but the handheld Doppler also detects axial vessels running beneath the skin and cannot measure perforator size reliably, so false positives are common. Computed tomographic angiography shows the calibre, intramuscular course and connections of perforators and is the standard for preoperative mapping of abdominal perforator flaps where it is available.`,
      subsections: [
        {
          title: 'Optimising the patient preoperatively',
          content: `Elective flap surgery is an opportunity to modify risk.

- Stop smoking (including other nicotine products) for at least four weeks before and after surgery; explain clearly that smoking increases flap necrosis and wound complications.
- Correct anaemia and hypovolaemia, improve nutrition and treat infection.
- Control blood glucose.
- Plan thromboprophylaxis according to the patient's venous thromboembolism risk and the surgeon's protocol; balance this against bleeding risk.
- In sickle cell disease, plan with the haematologist, considering preoperative transfusion when the procedure is major; avoid hypothermia, hypoxia, acidosis and dehydration throughout.
- Discuss the plan, the alternatives, the risk of partial or total flap loss and the possible need for further surgery during consent.`
        }
      ]
    },
    {
      title: 'Flap Monitoring',
      content: `Early detection of compromise is the most important determinant of salvage. In experienced centres, free flap success rates are commonly reported above 95%, and in most published series venous thrombosis is a more frequent cause of compromise than arterial thrombosis. Most free flap failures declare themselves within the first 24–48 hours, and salvage is far more successful when compromise is detected and treated early. Monitoring must therefore be most intense in the first two days.

**Clinical monitoring** remains the gold standard against which all devices are judged, and in many Nigerian centres it is the only method available.

| Parameter | Healthy flap | Arterial insufficiency | Venous congestion |
| --- | --- | --- | --- |
| Colour | Pink, similar to donor site | Pale, white or mottled | Purple, blue or dusky |
| Capillary refill | About 2–3 seconds | Slow or absent | Brisk, less than about 1 second, then darkens |
| Turgor | Soft, normal fullness | Flat, soft, may be shrunken | Tense, swollen |
| Temperature | Warm | Cool | May be warm initially, then cool |
| Pin-prick (needle) bleeding | Bright red blood after a short delay | No bleeding or a little serum | Rapid, dark blood |
| Doppler signal | Clear arterial signal | Signal lost or reduced | Arterial signal may persist; venous signal lost |

**A practical monitoring schedule.** Many units monitor free flaps every 30–60 minutes for the first 24 hours, every two hours for the next 24 hours and every four hours thereafter until about the fifth postoperative day. Pedicled flaps at risk (distally based, propeller or long random flaps) deserve similar vigilance in the first 24–48 hours. Whatever the schedule, the nurse must know what to look for, how to document it and whom to call, and must have permission to call immediately.

**Monitoring adjuncts.**

- Handheld Doppler: cheap and widely available; mark the site of the signal with a stitch. Detects arterial flow but may persist in venous congestion, and may pick up recipient vessels rather than the pedicle.
- Implantable Doppler: a probe on a cuff around the vein (or artery) beyond the anastomosis gives continuous monitoring and is useful for buried flaps; false alarms occur from probe displacement.
- Near-infrared spectroscopy: measures tissue oxygen saturation continuously and detects falls before clinical signs appear; requires a skin paddle and costly equipment.
- Indocyanine green angiography: intraoperative assessment of perfusion zones, useful to decide how much of a flap to discard.
- Other methods include surface temperature measurement, laser Doppler flowmetry, tissue oxygen tension and microdialysis.

**Buried flaps** without a skin paddle (for example in pharyngeal or deep reconstruction) are difficult to monitor clinically. Options include exteriorising a small monitoring segment or skin paddle, implantable Doppler, or close observation of drain output and the wound.`,
      subsections: [
        {
          title: 'Distinguishing true compromise from mimics',
          content: `Several situations mimic compromise and must be distinguished, but none should lead to delay in examining the flap.

- Dark-skinned patients: colour changes are less obvious in pigmented skin. Rely on capillary refill (pressing on the flap edge or on a non-pigmented paddle), turgor, temperature and pin-prick bleeding. In Nigerian practice this is the rule rather than the exception, and nurses should be trained accordingly.
- Flap oedema: mild swelling is expected; increasing tense swelling with purple discolouration is not.
- Epidermolysis: superficial blistering with healthy bleeding underneath is a partial-thickness injury that usually heals.
- Dressings and positioning: tight dressings, a tracheostomy tie around the neck or a cast edge can compress the pedicle. Always remove or loosen these when examining a worrying flap.
- Muscle flaps covered with skin graft: monitor the colour of the muscle through the graft and its bleeding on pin-prick.`
        }
      ]
    },
    {
      title: 'Management of the Failing Flap',
      content: `A flap that shows signs of compromise needs urgent assessment by a senior surgeon. The guiding principle is that the sooner a correctable cause is treated, the more likely salvage becomes; in free flaps, an early return to theatre is almost always better than watchful waiting.

**Step-by-step algorithm for a compromised flap.**

1. Confirm the findings at the bedside yourself: colour, refill, turgor, temperature, pin-prick and Doppler.
2. Decide whether the problem is arterial or venous, and whether it affects the whole flap or a distal part.
3. Correct simple external causes immediately: loosen or remove dressings, release ties and casts, reposition the patient to relieve pressure or kinking, and elevate a congested limb.
4. Check the patient: blood pressure, volume status, temperature, pain control, haemoglobin and oxygenation; correct hypovolaemia and hypothermia.
5. Look for a haematoma under the flap and evacuate it; release selected sutures if the inset is tight.
6. For a free flap, or a pedicled island flap with suspected pedicle problems, return to theatre without delay.
7. In theatre, explore the pedicle: release kinks and twists, evacuate haematoma, inspect the anastomoses, perform thrombectomy and revise the anastomosis, using a vein graft if needed. Consider thrombolysis for extensive microvascular thrombosis.
8. If salvage fails, debride the dead flap promptly, control infection and plan the next reconstruction.

**Venous congestion.** First release sutures and relieve tension, evacuate haematoma and elevate. In a free flap, return to theatre to explore the venous anastomosis. If the venous outflow cannot be restored (for example in a replanted digit or a congested pedicled flap without an option for venous anastomosis), medicinal leeches (Hirudo medicinalis) can decompress the flap until neovascularisation restores venous outflow. The leech removes blood directly and secretes hirudin, a potent thrombin inhibitor, together with vasodilator and anaesthetic substances, so the bite oozes for hours after the leech detaches. Leeches carry Aeromonas species in their gut (classically reported as Aeromonas hydrophila; the main symbiont is now often identified as Aeromonas veronii), so antibiotic prophylaxis active against Aeromonas (commonly a fluoroquinolone such as ciprofloxacin, or co-trimoxazole, according to local policy and sensitivities) is given throughout leech therapy. Ciprofloxacin-resistant isolates have been reported, so follow microbiology advice. Aeromonas is resistant to penicillin, ampicillin and first-generation cephalosporins. Monitor haemoglobin, because repeated leeching causes significant blood loss and may require transfusion. Leeches are ineffective when there is no arterial inflow.

Where leeches are unavailable, "chemical leeching" is used: small incisions or de-epithelialised areas on the flap are kept bleeding by regular application of heparin-soaked gauze, sometimes combined with systemic heparin. This also causes significant blood loss and needs the same monitoring.

**Arterial insufficiency.** Arterial problems rarely improve with conservative measures. In a free flap, return to theatre immediately. In a pedicled flap, check for pedicle twisting, kinking, compression in a tunnel or excessive tension, and correct it surgically.

**Partial necrosis.** Distal necrosis of a pedicled flap is managed by allowing demarcation, then debriding and closing the residual defect by advancement of the surviving flap, a skin graft or a secondary flap. Infected necrosis must be debrided promptly.`,
      subsections: [
        {
          title: 'Pharmacological adjuncts',
          content: `The evidence for pharmacological thromboprophylaxis specific to flap survival is weaker than many trainees assume, and unit protocols differ.

- Aspirin, low-molecular-weight heparin and unfractionated heparin are used in many units, but trials and systematic reviews have not shown a clear improvement in flap survival from routine antithrombotic regimens, and they increase the risk of haematoma. Venous thromboembolism prophylaxis for the patient is a separate indication and should follow standard risk assessment.
- Dextran 40 was historically popular, but Disa and colleagues (2003) found that it was associated with more systemic complications (such as pulmonary oedema and cardiac events) without improving flap survival, and it is now rarely used routinely.
- Topical vasodilators (papaverine, lidocaine, verapamil) are used intraoperatively to relieve vasospasm of the pedicle.
- Thrombolytic agents (such as alteplase or urokinase) are infused into the flap artery during salvage of extensive microvascular thrombosis, with the venous effluent vented to avoid systemic effects.

In an examination, state that the most important factors are technical (good anastomoses, a well-designed pedicle and tension-free inset), haemodynamic (warm, well-filled, comfortable patient) and early detection, rather than drugs.`
        },
        {
          title: 'Defining and recording outcomes',
          content: `Outcomes should be recorded consistently so that a unit can audit its practice.

| Outcome | Definition |
| --- | --- |
| Total flap loss | Death of the entire flap requiring removal |
| Partial flap loss | Necrosis of part of the flap, usually distal; may need debridement and secondary procedures |
| Epidermolysis | Superficial loss of epidermis with healthy dermis beneath; heals spontaneously |
| Fat necrosis | Firm areas from ischaemic fat, often in poorly perfused zones of a large flap |
| Salvage | A compromised flap that survives after an intervention |

An audit of take-backs, salvage and loss, with the time from first sign to intervention, is a powerful quality tool in any unit developing a microsurgical service.`
        }
      ]
    },
    {
      title: 'Reconstructive Strategy: Ladder, Elevator and Beyond',
      content: `**The reconstructive ladder** arranges options from simplest to most complex: healing by secondary intention, direct closure, delayed primary closure, split- and full-thickness skin grafts, tissue expansion, local flaps, regional (pedicled) flaps and free flaps. It encourages the surgeon to use the simplest option that will work, and it remains useful when resources are limited.

**The reconstructive elevator.** Gottlieb and Krieger (1994) argued that the surgeon should step directly onto the rung that gives the best functional and aesthetic result, even if it is more complex, rather than climbing step by step. A free anterolateral thigh flap for an exposed distal third tibia may give a better result than a marginal local flap that is likely to fail. The elevator concept reflects the reliability of modern microsurgery.

**Other refinements.** Negative pressure wound therapy has added a "rung" that can downsize a defect or prepare a bed for grafting, and the concept of the reconstructive matrix or triangle emphasises that the choice depends on the surgeon's skill, the available technology and the patient's needs together. The best reconstruction is the one that restores function and form with acceptable donor morbidity and risk for that patient in that setting.

**Selecting a flap.** A structured approach suits both theatre and the viva.

1. Analyse the defect: site, size, depth, missing layers, exposed structures, contamination, zone of injury and functional needs.
2. Analyse the patient: age, comorbidities, smoking, occupation, expectations and compliance with immobilisation.
3. List the options from simple to complex, then choose the most reliable option that meets the reconstructive goals.
4. Consider the donor site: functional and aesthetic cost.
5. Plan the pedicle: arc of rotation, pivot point, recipient vessels outside the zone of injury for free flaps.
6. Plan a lifeboat in case the first option fails.`,
      subsections: [
        {
          title: 'Regional workhorse flaps',
          content: `A table of commonly used flaps by region helps organise revision. It is not exhaustive.

| Region | Common pedicled options | Common free options |
| --- | --- | --- |
| Scalp | Rotation, transposition, expanded flaps | Latissimus dorsi, ALT |
| Nose | Bilobed, nasolabial, paramedian forehead | Radial forearm for lining |
| Lip | Abbe, Estlander, Karapandzic | Radial forearm with palmaris longus |
| Head and neck | Pectoralis major, deltopectoral, submental, supraclavicular | Radial forearm, ALT, fibula, jejunum |
| Chest wall and sternum | Pectoralis major, rectus abdominis, latissimus dorsi, omentum | ALT, latissimus dorsi |
| Breast | Latissimus dorsi, pedicled TRAM | DIEAP, TRAM, gracilis variants |
| Hand | Cross-finger, reverse radial forearm, posterior interosseous, groin | Radial forearm, ALT, lateral arm |
| Knee and proximal tibia | Medial gastrocnemius, saphenous fasciocutaneous | Latissimus dorsi, ALT |
| Middle third of tibia | Soleus, fasciocutaneous, propeller | Latissimus dorsi, ALT, gracilis |
| Distal third, ankle and foot | Reverse sural, propeller, medial plantar, cross-leg | ALT, gracilis, radial forearm |
| Pressure sores | Gluteal rotation, gluteus maximus, tensor fasciae latae, V–Y hamstring | Rarely needed |`
        }
      ]
    },
    {
      title: 'Special Groups and Resource-Limited Settings',
      content: `**Children.** Children heal well and have excellent tissue perfusion, but their vessels are small and prone to spasm. Free tissue transfer is reliable in experienced hands. Plan for growth: scars and flaps may need revision as the child grows, and donor sites should avoid growth plates and future functional demands. Immobilisation for distant pedicled flaps (such as cross-leg or groin flaps) is generally tolerated well by older children, but plaster or external fixator immobilisation must be carefully supervised.

**The elderly.** Age alone is not a contraindication to flap surgery, including free flaps. Comorbidities, frailty and the ability to tolerate long anaesthesia matter more than chronological age. Simpler, shorter operations are often preferred, but a single reliable reconstruction may be safer than multiple stages.

**Pregnancy.** Elective flap surgery is deferred. Urgent reconstruction (for example after trauma) proceeds with obstetric and anaesthetic input; physiological changes in pregnancy (increased blood volume, hypercoagulability, aortocaval compression in later pregnancy) must be considered, and thromboprophylaxis planned carefully.

**Sickle cell disease.** Nigeria carries the largest burden of sickle cell disease in the world. Chronic leg ulcers in sickle cell disease are notoriously difficult to close; flaps may be needed, but recurrence is common. Avoid hypothermia, hypoxia, dehydration and acidosis; involve the haematologist; and be cautious with tourniquets, whose use in sickle cell disease is debated. Some surgeons transfuse before major reconstruction.

**Resource-limited practice.** In many West African centres, microsurgical capacity is concentrated in a few teaching hospitals, operating microscopes and microsurgical instruments are limited, and intensive monitoring is not always available. Patients frequently present late after road traffic injuries (including motorcycle injuries), burns, pressure sores, tumour excision and, in parts of northern Nigeria, noma. In this context:

- Master the pedicled workhorses: forehead, nasolabial, deltopectoral, pectoralis major, latissimus dorsi, groin, cross-finger, gastrocnemius, soleus, reverse sural, cross-leg, gluteal and fasciocutaneous flaps.
- Use the handheld Doppler (where available) for planning; perforator-based keystone and propeller flaps need only a Doppler and good technique.
- Train ward nurses in clinical monitoring, especially in dark skin, and make it easy for them to call a doctor at any hour.
- Debride thoroughly before cover, because infection is the commonest enemy of flaps in late-presenting wounds.
- Consider cost: a reliable single-stage pedicled flap may be preferable to a free flap when the patient cannot afford prolonged admission or when theatre access for an urgent return is uncertain.
- Be cautious with medicinal leeches, which are not widely available; plan chemical leeching and blood transfusion as alternatives.`,
      subsections: [
        {
          title: 'Teaching and audit in a developing unit',
          content: `A unit developing flap surgery should keep a prospective register of flaps with indication, type, complications, take-backs and outcome. Regular morbidity and mortality review identifies technical and systems problems (such as delays in theatre access or nurses not calling). Cadaveric dissection courses and microsurgical skills laboratories (using chicken thigh or rat models) build skills before clinical microsurgery. Collaboration between centres, including visiting teams and regional training, has helped expand reconstructive capacity, but sustainable services depend on local trainees, equipment maintenance and institutional support.`
        }
      ]
    }
  ],
  keyPoints: [
    'A flap carries its own blood supply; a graft depends on the recipient bed. Flaps cover avascular structures, implants and irradiated or infected beds',
    'Describe every flap by circulation, constituents, contiguity, method of movement, contour and conditioning',
    'Random flaps depend on the subdermal plexus; Milton showed that widening the base does not lengthen the surviving part unless a new vessel is included',
    'Axial flaps contain a named direct cutaneous vessel along their axis; McGregor and Morgan formalised the random versus axial distinction in 1973',
    'Taylor and Palmer described about 40 angiosomes linked by true and choke anastomoses; a flap reliably captures one adjacent angiosome, but a second needs delay or supercharging',
    'Cormack and Lamberty classified fasciocutaneous flaps A–D; Mathes and Nahai classified fasciocutaneous flaps as direct, septocutaneous or musculocutaneous (A–C)',
    'Mathes–Nahai muscle types: I one pedicle (gastrocnemius, TFL); II dominant plus minor (gracilis, soleus); III two dominant (gluteus maximus, rectus abdominis); IV segmental (sartorius, tibialis anterior); V dominant plus segmental (latissimus dorsi, pectoralis major)',
    'Perforator flaps are named after the nutrient vessel (Gent consensus); propeller flaps are island flaps that reach the defect by axial rotation (Tokyo consensus)',
    'Delay works through sympathectomy, ischaemic conditioning and choke vessel dilatation; transfer is usually 10–14 days after delay',
    'Venous congestion is purple, tense, with brisk refill and dark bleeding; arterial insufficiency is pale, cool, flat, with absent refill and no bleeding',
    'Most free flap compromise occurs in the first 24–48 hours; early return to theatre gives the best chance of salvage',
    'Leeches need arterial inflow, cause significant blood loss and require prophylaxis against Aeromonas hydrophila'
  ],
  examTips: [
    'When asked to classify flaps, start with the framework (circulation, constituents, contiguity, movement), then name the systems and give an example for every category',
    'Learn two examples for each Mathes–Nahai muscle type and one clinical application of the classification, such as turnover latissimus dorsi or pectoralis major flaps for type V muscles',
    'Be ready to draw a Limberg flap, a bilobed flap with Zitelli\'s angles, and a Z-plasty with the gain in length for each angle',
    'Explain the angiosome concept with the TRAM zones as an example, and distinguish true from choke anastomoses',
    'In the flap monitoring question, present a table of arterial versus venous signs and a stepwise salvage algorithm that ends with early return to theatre',
    'Quote landmark papers by first author and year (Milton 1970, McGregor and Morgan 1973, Mathes and Nahai 1981, Cormack and Lamberty 1984, Taylor and Palmer 1987, Gottlieb and Krieger 1994)',
    'Relate your answer to local practice: dark skin and clinical monitoring, late presentation, pedicled workhorses and sickle cell disease'
  ],
  clinicalPearls: [
    'Design every flap with a template and measure from the pivot point; most flaps that "fall short" lost length on rotation',
    'If a flap looks congested, first remove dressings and release tight sutures at the bedside; tension and haematoma are common, reversible causes',
    'In dark skin, rely on capillary refill, turgor, temperature and pin-prick bleeding rather than colour alone',
    'Distally based and propeller flaps usually fail on the venous side; preserve a superficial vein for possible supercharging and avoid tension on the pedicle',
    'A muscle flap from the zone of injury in high-energy trauma may be damaged; consider a free flap with recipient vessels outside the zone',
    'Keep the patient warm, well filled and pain-free after flap surgery; hypothermia, hypovolaemia and catecholamine surges are enemies of perfusion',
    'Before dividing a pedicle at three weeks, clamp it for a few minutes and check flap perfusion if there is any doubt about neovascularisation',
    'Stop smoking for at least four weeks before elective flap surgery; in a smoker, prefer flaps with a robust axial or muscular supply'
  ],
  commonMistakes: [
    'Believing that a wider base lengthens the surviving part of a random flap; only a new vessel in the base helps',
    'Measuring flap length from the base rather than from the pivot point, so that the flap falls short after rotation',
    'Waiting until morning to review a congested or pale free flap instead of returning to theatre early',
    'Relying on colour alone to monitor flaps in dark-skinned patients, missing congestion or ischaemia',
    'Applying leeches to a flap without arterial inflow, or forgetting antibiotic prophylaxis and haemoglobin monitoring',
    'Using a local muscle flap from within the zone of injury in high-energy trauma without assessing its viability',
    'Mixing up Mathes–Nahai types, for example calling the latissimus dorsi type III or gracilis type I',
    'Failing to plan a lifeboat before starting a complex reconstruction'
  ],
  references: [
    'Neligan PC, editor-in-chief; Gurtner GC, volume editor. Plastic Surgery. 4th ed. Volume 1: Principles. Elsevier; 2018',
    'Chung KC, editor. Grabb and Smith\'s Plastic Surgery. 8th ed. Wolters Kluwer; 2019',
    'Mathes SJ, Nahai F. Reconstructive Surgery: Principles, Anatomy and Technique. Churchill Livingstone; 1997',
    'Cormack GC, Lamberty BGH. The Arterial Anatomy of Skin Flaps. 2nd ed. Churchill Livingstone; 1994',
    'Wei FC, Mardini S, editors. Flaps and Reconstructive Surgery. 2nd ed. Elsevier; 2017',
    'Milton SH. Pedicled skin-flaps: the fallacy of the length:width ratio. Br J Surg. 1970;57:502–508',
    'McGregor IA, Morgan G. Axial and random pattern flaps. Br J Plast Surg. 1973;26:202–213',
    'Mathes SJ, Nahai F. Classification of the vascular anatomy of muscles: experimental and clinical correlation. Plast Reconstr Surg. 1981;67:177–187',
    'Cormack GC, Lamberty BGH. A classification of fascio-cutaneous flaps according to their patterns of vascularisation. Br J Plast Surg. 1984;37:80–87',
    'Taylor GI, Palmer JH. The vascular territories (angiosomes) of the body: experimental study and clinical applications. Br J Plast Surg. 1987;40:113–141',
    'Pontén B. The fasciocutaneous flap: its use in soft tissue defects of the lower leg. Br J Plast Surg. 1981;34:215–220',
    'Koshima I, Soeda S. Inferior epigastric artery skin flaps without rectus abdominis muscle. Br J Plast Surg. 1989;42:645–648',
    'Holm C, Mayr M, Höfter E, Ninkovic M. Perfusion zones of the DIEP flap revisited: a clinical study. Plast Reconstr Surg. 2006;117:37–43',
    'Wei FC, Mardini S. Free-style free flaps. Plast Reconstr Surg. 2004;114:910–916',
    'Gottlieb LJ, Krieger LM. From the reconstructive ladder to the reconstructive elevator. Plast Reconstr Surg. 1994;93:1503–1504',
    'Blondeel PN, Van Landuyt KH, Monstrey SJ, et al. The "Gent" consensus on perforator flap terminology: preliminary definitions. Plast Reconstr Surg. 2003;112:1378–1383',
    'Pignatti M, Ogawa R, Hallock GG, et al. The "Tokyo" consensus on propeller flaps. Plast Reconstr Surg. 2011;127:716–722',
    'Saint-Cyr M, Wong C, Schaverien M, Mojallal A, Rohrich RJ. The perforasome theory: vascular anatomy and clinical implications. Plast Reconstr Surg. 2009;124:1529–1544',
    'Behan FC. The keystone design perforator island flap in reconstructive surgery. ANZ J Surg. 2003;73:112–120',
    'Disa JJ, Polvora VP, Pusic AL, Singh B, Cordeiro PG. Dextran-related complications in head and neck microsurgery: do the benefits outweigh the risks? Plast Reconstr Surg. 2003;112:1534–1539'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 34-year-old man has a 3 cm defect over the anterior tibia with exposed bone stripped of periosteum after a motorcycle injury. The wound has been debrided and is clean. Why is a split-thickness skin graft unsuitable as definitive cover?',
      options: [
        'Grafts cannot be used on the lower limb because of dependency',
        'The defect is too large for any skin graft',
        'Bare cortical bone without periosteum cannot vascularise a graft',
        'Grafts on the tibia always become infected',
        'Skin grafts take only on muscle'
      ],
      correctAnswer: 2,
      explanation: 'A graft depends on the recipient bed for revascularisation, first by plasmatic imbibition and then by inosculation and capillary ingrowth. Cortical bone stripped of periosteum, bare tendon and bare cartilage have too little vascularity to support this, so a flap carrying its own circulation is needed. Grafts are used on the lower limb routinely with care for dependency, and defect size alone does not exclude grafting. Grafts take on any well-vascularised bed (periosteum, paratenon, fascia, muscle or healthy granulation tissue), not only muscle.'
    },
    {
      id: 'q2',
      question: 'A resident plans a random pattern flap on the lower leg and proposes doubling the width of the base so that a longer flap will survive. Based on experimental work on flap survival, what is the most accurate response?',
      options: [
        'Widening the base does not increase the surviving length unless the base captures an additional vessel',
        'Doubling the width doubles the length that will survive',
        'Width is irrelevant; only flap thickness affects survival',
        'A wider base increases survival only on the face',
        'The length to width ratio is a fixed law of 3:1 throughout the body'
      ],
      correctAnswer: 0,
      explanation: 'Milton (1970) showed in pigs that the surviving length of a random flap depends on perfusion pressure within the plexus, not on width. A wider base adds more vessels of the same pressure, so the length surviving stays constant unless the extra width includes a significant new vessel. Survival length therefore varies by region, being greater on the face because of its rich dermal plexus, but this is not because of width. The traditional ratios are empirical guides, not fixed laws.'
    },
    {
      id: 'q3',
      question: 'A pedicled transverse rectus abdominis musculocutaneous flap is raised on the right superior epigastric vessels. Which part of the skin paddle is most likely to undergo necrosis?',
      options: [
        'The skin directly over the right rectus muscle',
        'The periumbilical skin on the right',
        'The skin just lateral to the right rectus sheath',
        'The skin over the left rectus muscle near the midline',
        'The far lateral skin on the left side'
      ],
      correctAnswer: 4,
      explanation: 'Perfusion falls with each set of choke vessels crossed. Skin over the pedicled (right) rectus is best perfused, followed by adjacent territories. The far lateral contralateral zone lies across both the midline and a further choke boundary from the source vessel, so it is the least reliable and is usually discarded, whichever version of the zones is used. The periumbilical skin over the ipsilateral muscle carries the main perforators and is well perfused. The contralateral medial zone is better perfused than the far lateral zone.'
    },
    {
      id: 'q4',
      question: 'Which statement best describes choke vessels as described in the angiosome concept?',
      options: [
        'Large-calibre vessels that connect adjacent angiosomes without any reduction in diameter',
        'Reduced-calibre vessels linking adjacent angiosomes that can dilate after ischaemic stimulation',
        'Arteriovenous shunts in the dermis used mainly for thermoregulation',
        'Valved veins that prevent backflow in reverse-flow flaps',
        'Perforators that pass through an intermuscular septum'
      ],
      correctAnswer: 1,
      explanation: 'Taylor described two types of connection between angiosomes: true anastomoses, which have unchanged calibre (option A), and choke vessels of reduced calibre that limit flow across the boundary at rest. After a flap is raised or delayed, choke vessels dilate over days and come to behave like true anastomoses, which underlies the delay phenomenon. Dermal arteriovenous shunts are thermoregulatory structures. Septocutaneous perforators are a route by which vessels reach skin, not inter-angiosome connections.'
    },
    {
      id: 'q5',
      question: 'A 9-year-old boy with a myelomeningocele repair breakdown has a large midline lumbar soft-tissue defect. The thoracodorsal pedicle cannot reach. Which property of the latissimus dorsi allows it to be used here?',
      options: [
        'It has a single vascular pedicle that tolerates long rotation',
        'It has two dominant pedicles of equal size',
        'It has multiple equal segmental pedicles only',
        'It has a dominant pedicle and secondary segmental pedicles that can each sustain the muscle',
        'It is a direct cutaneous flap with no muscular supply'
      ],
      correctAnswer: 3,
      explanation: 'The latissimus dorsi is a Mathes–Nahai type V muscle: a dominant thoracodorsal pedicle plus secondary segmental perforators from the posterior intercostal and lumbar vessels near the midline. The muscle can survive on the segmental supply alone, allowing a turnover (reversed) flap to cover midline back defects. Type I muscles have a single pedicle, type III have two dominant pedicles (rectus abdominis, gluteus maximus), and type IV muscles have segmental supply only, with each pedicle supplying a limited segment.'
    },
    {
      id: 'q6',
      question: 'A motorcyclist has a Gustilo IIIB open fracture with a 5 × 4 cm defect over the knee and proximal third of the tibia. The calf is uninjured. Which pedicled flap is the most appropriate first choice?',
      options: [
        'Medial gastrocnemius muscle flap',
        'Soleus muscle flap',
        'Reverse sural fasciocutaneous flap',
        'Cross-leg flap',
        'Tibialis anterior muscle flap'
      ],
      correctAnswer: 0,
      explanation: 'The medial gastrocnemius is a type I muscle on the medial sural vessels, with a pivot point in the popliteal fossa that allows reliable cover of the knee and proximal third of the tibia. The soleus is better suited to the middle third. The reverse sural flap is used for the distal third, ankle and heel. A cross-leg flap requires prolonged immobilisation and is a fallback. The tibialis anterior is a type IV segmental muscle with a limited arc, so it cannot cover this defect reliably.'
    },
    {
      id: 'q7',
      question: 'Under the Gent consensus, what is the preferred way to name a flap consisting of skin and fat supplied by a perforator of the deep inferior epigastric artery passing through rectus abdominis?',
      options: [
        'Rectus abdominis perforator flap',
        'Transverse rectus abdominis musculocutaneous flap',
        'Abdominal fasciocutaneous flap',
        'Deep inferior epigastric artery perforator flap',
        'Free-style abdominal flap'
      ],
      correctAnswer: 3,
      explanation: 'The Gent consensus (2003) recommended naming perforator flaps after their nutrient artery or vessels rather than the muscle through which the perforator passes, hence the deep inferior epigastric artery perforator (DIEAP or DIEP) flap. Naming it after rectus abdominis is discouraged because the muscle is not part of the flap. The TRAM flap includes muscle, so it is a different flap. Free-style describes Doppler-guided flaps raised without reference to a named system, which is not this case.'
    },
    {
      id: 'q8',
      question: 'Six hours after a free anterolateral thigh flap to the ankle, the flap is tense and purple, capillary refill is under one second and pin-prick produces dark blood immediately. What is the most likely cause?',
      options: [
        'Arterial thrombosis at the anastomosis',
        'Venous outflow obstruction',
        'Normal postoperative appearance',
        'Reactive hyperaemia after ischaemia',
        'Epidermolysis'
      ],
      correctAnswer: 1,
      explanation: 'A purple, tense flap with brisk capillary refill and immediate dark bleeding is classic venous congestion: inflow continues while outflow is obstructed by venous thrombosis, kinking, compression or haematoma. Arterial thrombosis produces a pale, cool, flat flap with absent refill and no bleeding. Reactive hyperaemia is pink rather than purple and settles. Epidermolysis is superficial blistering over a healthy flap. This flap needs urgent senior review and early return to theatre for exploration of the venous anastomosis.'
    },
    {
      id: 'q9',
      question: 'A free flap shows venous congestion at 3 a.m. after a reconstruction completed at 6 p.m. Dressings have been loosened, and there is no haematoma at the bedside. What is the next best step?',
      options: [
        'Apply warm compresses and review at the morning ward round',
        'Start dextran 40 infusion and observe for 12 hours',
        'Apply leeches and continue observation',
        'Give a bolus of intravenous fluid and observe',
        'Return to theatre urgently to explore the anastomosis'
      ],
      correctAnswer: 4,
      explanation: 'Most free flap thromboses occur within the first 24–48 hours, and salvage rates are highest when the anastomosis is explored early. When a free flap remains congested after simple bedside measures, the correct action is urgent exploration, thrombectomy and revision. Waiting until morning risks no-reflow and irreversible loss. Dextran has not been shown to rescue flaps and carries systemic risks. Leeches are a bridge when venous anastomosis cannot be restored, not a substitute for exploring a correctable free flap problem.'
    },
    {
      id: 'q10',
      question: 'A digit replant is congested and no suitable vein can be found at re-exploration. Medicinal leeches are applied. Which antibiotic consideration is most important?',
      options: [
        'Prophylaxis against Staphylococcus aureus with flucloxacillin alone',
        'Prophylaxis against anaerobes with metronidazole',
        'Prophylaxis against Aeromonas hydrophila, for example with ciprofloxacin',
        'Prophylaxis against Streptococcus pyogenes with penicillin',
        'No antibiotic, because leeches are sterile'
      ],
      correctAnswer: 2,
      explanation: 'Medicinal leeches harbour Aeromonas species (classically A. hydrophila) in their gut as symbionts, and infection is a recognised complication of leech therapy. Prophylaxis active against Aeromonas, commonly a fluoroquinolone such as ciprofloxacin or co-trimoxazole according to local sensitivities, is given throughout treatment. Flucloxacillin, penicillin and metronidazole do not reliably cover Aeromonas. Leeches are not sterile. Haemoglobin must also be monitored because the hirudin they secrete causes prolonged bleeding and cumulative blood loss.'
    },
    {
      id: 'q11',
      question: 'A paramedian forehead flap was used for nasal reconstruction. When is pedicle division usually performed, and why?',
      options: [
        'After 3 days, once oedema settles',
        'At about 3 weeks, once neovascularisation from the recipient bed is adequate',
        'At 6 months, once the scar has matured',
        'Immediately, because the flap is axial',
        'Never; the pedicle is permanently retained'
      ],
      correctAnswer: 1,
      explanation: 'Interpolated flaps such as the paramedian forehead flap pass over intact skin and must be divided at a second stage. By about three weeks, ingrowth of vessels from the recipient bed and margins usually supports the flap independently, so the pedicle can be divided and returned. Three days is far too early; neovascularisation is insufficient. Waiting six months adds unnecessary morbidity. An axial supply does not remove the need for a bridging pedicle, which must be divided for a satisfactory result.'
    },
    {
      id: 'q12',
      question: 'A long random flap is needed and the surgeon plans a delay procedure. What interval between delay and transfer is most commonly used?',
      options: [
        '6–12 hours',
        '24–48 hours',
        '3–4 days',
        '6–8 weeks',
        '10–14 days'
      ],
      correctAnswer: 4,
      explanation: 'Delay works through exhaustion of the hyperadrenergic response, ischaemic conditioning and progressive dilatation of choke vessels. Choke vessels enlarge over days, with substantial change by the end of the first week, so transfer at about 10–14 days is standard clinical practice. Transfer within hours or within two days would coincide with the period of maximum vasoconstriction. Three to four days is too early for full choke vessel dilatation. Waiting six to eight weeks offers no extra benefit and delays reconstruction.'
    },
    {
      id: 'q13',
      question: 'What is the main reason vascular compromise is more common in a distally based (reverse) sural flap than in a proximally based fasciocutaneous flap?',
      options: [
        'Venous drainage must flow against valves through collateral and crossover channels',
        'The sural nerve is divided, causing loss of sympathetic tone',
        'The arterial supply depends on the posterior tibial artery',
        'The flap is a random flap without a defined vascular supply',
        'Reverse flaps cannot include fascia'
      ],
      correctAnswer: 0,
      explanation: 'In a distally based flap, arterial inflow comes retrogradely from peroneal perforators above the lateral malleolus, but venous blood must drain against valves via crossover communications between venae comitantes and small collaterals. This bypass is often inadequate, and venous congestion is the commonest complication. The flap is supplied by peroneal, not posterior tibial, perforators. Nerve division affects sensation but is not the main cause. The flap is fasciocutaneous with a defined neurocutaneous axis, not random.'
    },
    {
      id: 'q14',
      question: 'Which muscle is correctly matched with its Mathes–Nahai type?',
      options: [
        'Gracilis: type I',
        'Gluteus maximus: type V',
        'Rectus abdominis: type III',
        'Latissimus dorsi: type II',
        'Sartorius: type I'
      ],
      correctAnswer: 2,
      explanation: 'The rectus abdominis is type III, with two dominant pedicles (superior epigastric and deep inferior epigastric), so it can be raised on either. The gracilis is type II, with a dominant branch from the medial circumflex femoral or profunda system and minor pedicles. The gluteus maximus is type III (superior and inferior gluteal). The latissimus dorsi is type V, with a dominant thoracodorsal pedicle and secondary segmental perforators. The sartorius is type IV with segmental supply only.'
    },
    {
      id: 'q15',
      question: 'You plan a Z-plasty to release a linear burn contracture across the antecubital fossa. Using lateral limbs at 60°, what is the theoretical gain in length of the central limb?',
      options: [
        '25%',
        '50%',
        '100%',
        '75%',
        '120%'
      ],
      correctAnswer: 3,
      explanation: 'The theoretical gain in length of a Z-plasty depends on the angle of the lateral limbs: 30° gives 25%, 45° gives 50%, 60° gives 75%, 75° gives 100% and 90° gives 120%. The 60° Z-plasty is a common compromise between gain and ease of transposition. The real gain is usually less because of tissue elasticity and tension. For long linear contractures, multiple Z-plasties in series give the same total lengthening with less lateral tension than one large Z-plasty.'
    },
    {
      id: 'q16',
      question: 'A 1.2 cm defect after excision of a basal cell carcinoma lies on the lower third of the nose. Which statement about the bilobed flap described by Zitelli is correct?',
      options: [
        'The total arc of rotation should be about 180°',
        'The second lobe should be larger than the first',
        'The flap is axial and based on the dorsal nasal artery',
        'The donor site of the first lobe is closed directly',
        'The total arc is limited to about 90°–100°, with a triangle excised at the pivot'
      ],
      correctAnswer: 4,
      explanation: 'Zitelli\'s modification reduces the total rotation to about 90°–100° (about 45°–50° per lobe) and excises a triangle of skin at the pivot point, which reduces standing cones and trapdoor deformity. A 180° design gives large dog-ears and distortion. The first lobe fills the defect, and the second, smaller lobe fills the first lobe\'s donor site; only the second donor site is closed directly. The bilobed flap is a random transposition flap relying on the rich dermal plexus of the nose.'
    },
    {
      id: 'q17',
      question: 'Which statement best describes the Tokyo consensus definition of a propeller flap?',
      options: [
        'A peninsular flap that advances in a straight line into the defect',
        'Any flap supplied by a perforator',
        'An island flap that reaches the recipient site through axial rotation',
        'A flap whose pedicle is anastomosed at both ends',
        'A muscle flap turned over on its segmental supply'
      ],
      correctAnswer: 2,
      explanation: 'The Tokyo consensus (2011) defined a propeller flap as an island flap that reaches the recipient site through axial rotation, with subcutaneous, perforator and supercharged perforator pedicled subtypes. Advancement in a straight line describes advancement flaps. Many perforator flaps are not propeller flaps because they are not rotated about their pedicle. A flap anastomosed at both ends is a flow-through flap. Turnover muscle flaps rely on secondary segmental pedicles, as with type V muscles.'
    },
    {
      id: 'q18',
      question: 'A radial forearm free flap is planned. Which preoperative assessment is essential to avoid a serious donor complication?',
      options: [
        'Confirming adequate ulnar supply to the hand with an Allen test or duplex scanning',
        'Nerve conduction studies of the median nerve',
        'Measuring the circumference of the forearm',
        'A plain radiograph of the radius',
        'Computed tomography of the elbow'
      ],
      correctAnswer: 0,
      explanation: 'The radial forearm flap is a Cormack–Lamberty type C flap that sacrifices the radial artery. If the palmar arches are incomplete and the ulnar artery cannot perfuse the whole hand, harvest may cause digital ischaemia. The Allen test, supplemented by Doppler or duplex where doubt exists, confirms adequate collateral supply. Nerve conduction studies, limb measurement and radiographs do not assess hand perfusion. A radiograph is relevant only if an osteocutaneous flap is planned, and even then the vascular assessment remains essential.'
    },
    {
      id: 'q19',
      question: 'A free jejunal flap for pharyngeal reconstruction has a long ischaemia time because of difficulty with recipient vessels. Why is this especially concerning compared with a fasciocutaneous flap?',
      options: [
        'Jejunum produces more nitric oxide during ischaemia',
        'Jejunum has no venous drainage',
        'Jejunum lacks choke vessels',
        'Jejunal mucosa has the lowest tolerance to warm ischaemia',
        'Fasciocutaneous flaps cannot develop reperfusion injury'
      ],
      correctAnswer: 3,
      explanation: 'Tissues differ in their tolerance of warm ischaemia. Bowel mucosa is highly metabolically active and tolerates warm ischaemia for only about 1–2 hours. Muscle tolerates about 2–3 hours, and skin and fat several hours. Prolonged ischaemia increases reperfusion injury and the risk of no-reflow. All flaps can develop reperfusion injury, so option E is wrong. The jejunal flap has a defined vein, and the presence or absence of choke vessels is not the issue.'
    },
    {
      id: 'q20',
      question: 'Several hours after reperfusion of a free muscle flap with a prolonged ischaemia time, the arterial and venous anastomoses are patent at re-exploration but the flap remains unperfused. What is the most likely explanation?',
      options: [
        'Venous thrombosis at the anastomosis',
        'The no-reflow phenomenon',
        'Inadequate delay before transfer',
        'Arterial vasospasm at the anastomosis only',
        'Normal adrenergic denervation response'
      ],
      correctAnswer: 1,
      explanation: 'The no-reflow phenomenon follows prolonged ischaemia: endothelial swelling, interstitial oedema, platelet and leukocyte plugging and microthrombosis obstruct the microcirculation, so flow fails despite patent anastomoses. It is therefore usually irreversible and is prevented by keeping ischaemia time short. Venous thrombosis would be seen at the anastomosis. Delay is not part of free muscle transfer. Spasm limited to the anastomosis would be visible and relieved by vasodilators. Adrenergic denervation does not stop all flow in a well-vascularised muscle.'
    },
    {
      id: 'q21',
      question: 'A senior resident is monitoring a free flap on a dark-skinned Nigerian patient. Which parameter is least reliable on its own for detecting compromise?',
      options: [
        'Colour of the skin paddle',
        'Capillary refill time',
        'Flap turgor',
        'Bleeding on pin-prick',
        'Handheld Doppler signal from the pedicle'
      ],
      correctAnswer: 0,
      explanation: 'In darkly pigmented skin, colour changes of arterial insufficiency or venous congestion are hard to detect and easily missed, so colour alone is unreliable. Capillary refill, turgor, temperature and pin-prick bleeding (bright red versus dark or absent blood) are more useful, together with a Doppler signal from the marked pedicle. Nursing staff in Nigerian units should be trained to use these signs rather than relying on colour, whose classic descriptions are drawn from lightly pigmented skin.'
    },
    {
      id: 'q22',
      question: 'A heavy smoker requires elective reconstruction with a large random pattern flap. Which preoperative advice is most appropriate?',
      options: [
        'Stop smoking on the morning of surgery',
        'Reduce to five cigarettes a day for one week before surgery',
        'Stop smoking at least four weeks before surgery and continue abstinence during healing',
        'Switch to nicotine patches, which are free of vascular effects',
        'No advice is needed because smoking affects only lung function'
      ],
      correctAnswer: 2,
      explanation: 'Smoking impairs flap survival through nicotine-induced vasoconstriction, carbon monoxide reducing oxygen delivery and increased platelet aggregation. At least four weeks of abstinence before elective surgery reduces wound complications, and abstinence should continue during healing. Stopping on the morning of surgery or merely cutting down is insufficient. Nicotine replacement still causes vasoconstriction, so it is not free of vascular effects, although it avoids carbon monoxide. Smoking clearly affects wound healing, not just the lungs.'
    },
    {
      id: 'q23',
      question: 'A 3 cm defect lies over the Achilles tendon with exposed tendon without paratenon. A suitable perforator is found on Doppler proximal to the defect. Which option is a single-stage local solution not requiring microsurgery?',
      options: [
        'Split-thickness skin graft directly on the tendon',
        'Medial gastrocnemius muscle flap',
        'Free latissimus dorsi flap',
        'Cross-leg flap',
        'Perforator-based propeller flap'
      ],
      correctAnswer: 4,
      explanation: 'A perforator-based propeller flap, rotated on a Doppler-located posterior tibial or peroneal perforator, provides thin, pliable, vascularised cover in one stage without microsurgery and is well suited to small to moderate distal leg defects. A skin graft will not take on bare tendon. The medial gastrocnemius cannot reach the distal third. A free latissimus flap requires microsurgery and is bulky. A cross-leg flap needs two stages and prolonged immobilisation, so it is a fallback rather than first choice.'
    },
    {
      id: 'q24',
      question: 'Regarding pharmacological agents to improve free flap survival, which statement is most accurate?',
      options: [
        'Dextran 40 is the agent of choice because it reliably prevents thrombosis without complications',
        'Routine full-dose heparinisation is mandatory after every free flap',
        'Vasopressors are absolutely contraindicated in every patient with a free flap',
        'No antithrombotic regimen has clearly been shown to improve flap survival, and technical factors matter most',
        'Aspirin guarantees anastomotic patency'
      ],
      correctAnswer: 3,
      explanation: 'Studies and reviews have not shown a clear improvement in flap survival from routine antithrombotic regimens, while bleeding and haematoma increase. Technical factors, haemodynamic optimisation and early detection of compromise matter most. Dextran 40 has been associated with systemic complications without improved flap survival (Disa 2003). Routine full heparinisation increases haematoma. Judicious vasopressor use in a well-filled patient is accepted in many units, so absolute contraindication is outdated. Aspirin guarantees nothing.'
    },
    {
      id: 'q25',
      question: 'A 25-year-old with HbSS sickle cell disease needs flap cover for a chronic medial malleolar ulcer. Which perioperative measure is most important to reduce the risk of flap failure and crisis?',
      options: [
        'Routine use of a tourniquet throughout the procedure',
        'Maintaining normothermia, hydration and oxygenation with haematology input',
        'Avoiding all blood products under every circumstance',
        'Deliberately inducing mild hypothermia to reduce metabolic demand',
        'Restricting fluids to reduce flap oedema'
      ],
      correctAnswer: 1,
      explanation: 'Sickling is precipitated by hypoxia, acidosis, cold and dehydration, all of which also impair flap perfusion. The priorities are to keep the patient warm, well hydrated and oxygenated, with haematology input on transfusion where needed. Tourniquet use in sickle cell disease is debated and not recommended routinely. Transfusion may be indicated before major surgery, so blanket refusal is inappropriate unless the patient declines. Hypothermia and fluid restriction both promote sickling and impair flap perfusion.'
    }
  ]
};

export default article;
