import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Flexor Tendon Injuries and Repair: Anatomy, Surgery and Rehabilitation',
  overview: `Flexor tendon injury is one of the defining problems of hand surgery. A small, clean laceration across the base of a finger can, if mismanaged, leave a young farmer, artisan, tailor or student with a stiff, useless digit for life; managed well, the same injury usually returns near-normal function. The difference lies less in operative brilliance than in a chain of correct decisions: recognising the injury at the first visit, referring it to someone who can repair it, repairing it within the right time window with a technique strong enough to be moved early, and then supervising a rehabilitation programme that the patient understands and follows.

For many decades the flexor sheath of the finger was called "no man's land", a phrase popularised by Sterling Bunnell, because primary repair inside the sheath so often ended in dense adhesions that it was considered better to leave the tendon and graft it later. Kleinert and colleagues in the 1960s showed that primary repair in the sheath, followed by controlled motion, could give good results, and the work of Verdan, Duran, Strickland, Gelberman, Elliot, Tang and Lalonde over the following half century transformed the field. Modern practice rests on four pillars: an atraumatic multi-strand core suture with a peripheral suture, release or venting of selected pulleys to prevent catching, early active motion beginning within the first week, and intraoperative testing of the repair, increasingly under wide-awake local anaesthesia with no tourniquet (WALANT).

For the senior resident preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, this topic is examined in every format. In the short case you must examine a hand and declare which tendons are cut and which zone is involved. In the long case you must plan the management of a neglected injury presenting months later. In the viva you will be asked to draw the pulleys, name the zones, describe a four-strand repair and justify an early active motion protocol, and to discuss the management of rupture, adhesions and the quadriga effect. In the written paper the biology of tendon healing and the science of repair strength recur.

This lecture covers the anatomy and biomechanics of the flexor system, tendon nutrition and healing, the epidemiology and mechanisms of injury including the patterns seen in our environment, clinical diagnosis, classification by zone and by avulsion type, the principles and techniques of primary repair, zone-specific management, the thumb, children, rehabilitation protocols, outcome measurement, complications, secondary reconstruction by grafting and staged reconstruction, and practical adaptations for resource-limited settings such as those found across Nigeria and West Africa.`,
  learningObjectives: [
    `Describe the anatomy of the extrinsic flexor tendons, the digital flexor sheath, the annular and cruciate pulleys and the vincular blood supply, and relate them to tendon function.`,
    `Classify flexor tendon injuries by the IFSSH zones, the Tang subdivisions of zone II and the Leddy–Packer classification of FDP avulsion, and explain the management implications of each.`,
    `Examine an injured hand systematically to diagnose FDS, FDP and FPL division and associated nerve and vascular injury, including in children and uncooperative patients.`,
    `Explain the biology of intrinsic and extrinsic tendon healing and the biomechanical principles that determine the strength and gliding of a repair.`,
    `Plan and describe a primary flexor tendon repair, including incision design, tendon retrieval, multi-strand core suture technique, peripheral suture and pulley management, with or without WALANT.`,
    `Choose and supervise an appropriate postoperative rehabilitation protocol, and measure outcome using the Strickland, Tang or ASSH total active motion systems.`,
    `Recognise and manage complications including rupture, adhesions, joint contracture, bowstringing, the quadriga effect and the lumbrical plus finger.`,
    `Plan secondary reconstruction by tenolysis, single-stage tendon grafting, two-stage Hunter rod reconstruction or salvage procedures, and adapt management to resource-limited settings.`,
  ],
  sections: [
    {
      title: 'Definitions, History and Epidemiology',
      content: `A **flexor tendon injury** is any complete or partial disruption of the extrinsic flexor tendons of the hand and wrist: flexor digitorum profundus (FDP), flexor digitorum superficialis (FDS) and flexor pollicis longus (FPL), together with the wrist flexors (flexor carpi radialis, flexor carpi ulnaris and palmaris longus) when the injury lies in the forearm. Injury may be open, from a laceration, or closed, from avulsion or attritional rupture.

Repairs are described by timing:

| Term | Timing after injury | Comment |
|---|---|---|
| Primary repair | Within 24 hours | Ideal when wound and patient allow |
| Delayed primary repair | Within about 10–14 days | Results comparable to primary repair if the wound is clean |
| Early secondary repair | About 2–4 weeks | Tendon ends shortened and softened; repair is harder |
| Late secondary repair | Beyond about 4 weeks | Direct repair often impossible in zone II; grafting or staged reconstruction is usually needed |

These boundaries are conventions rather than biological thresholds. A cleanly divided FPL or FDP that has been held near its divided sheath by an intact vinculum may still be repairable at four or five weeks, whereas an FDP that retracted into the palm after avulsion becomes oedematous, shortened and unrepairable within about ten days.`,
      subsections: [
        {
          title: 'From no man\'s land to early active motion',
          content: `Bunnell, writing in the first half of the twentieth century, advised against primary repair within the digital sheath because of the dense adhesions that followed prolonged immobilisation; the recommended course was primary skin closure followed by secondary tendon grafting. In 1967 Kleinert and colleagues reported good results with primary repair in zone II followed by a regime of active extension against rubber-band passive flexion. Duran and Houser described controlled passive motion. Through the 1980s and 1990s laboratory work, much of it by Gelberman, Manske and Strickland, established that controlled motion reduced adhesions and improved tensile strength, and that intrinsic tendon healing was possible.

The next step was the demonstration that repairs could be moved actively. The Belfast group (Small, Brennen and Colville) and the Chelmsford group (Elliot and colleagues, with their controlled active motion regimen) showed that two-strand repairs with a peripheral suture could be moved actively with acceptable rupture rates, and stronger four- and six-strand repairs (Savage, Strickland, Tang and others) made active motion safer still. Finally, Lalonde's wide-awake technique allowed surgeons to watch the patient actively flex the repaired tendon on the table, adjust the repair and pulley venting, and teach the patient in the theatre.`,
        },
        {
          title: 'Epidemiology and mechanisms of injury',
          content: `Flexor tendon injuries are common worldwide, predominantly affecting young working-age men, the dominant hand and the fingers rather than the thumb. In high-income settings the commonest causes are lacerations from glass, knives in the kitchen and at work, and power tools; sports produce closed FDP avulsions. In Nigeria and much of West Africa, hand injuries feature prominently in plastic and orthopaedic surgical workloads, and published hospital series consistently describe machete (cutlass) injuries from assault, farming and domestic work, broken glass (including window glass and bottles in fights), industrial and agricultural machinery, motorcycle and road traffic crashes, and domestic knife injuries. Reliable population-based incidence figures for our region are not available, and the resident should say so rather than quote numbers.

Several features of our environment shape practice. Patients often present late, sometimes weeks after injury, because the wound was sutured at a primary care facility without testing tendon function, because of cost and distance, or because of initial treatment by unorthodox practitioners. Machete and machinery injuries are more often multi-tissue injuries involving tendons, nerves, vessels and bone. Hand therapy services are limited outside teaching hospitals. These factors raise the proportion of patients needing secondary reconstruction and make prevention of a missed diagnosis at the first visit the single most valuable intervention.`,
        },
        {
          title: 'Patterns that predict the injury',
          content: `- **Glass and knife lacerations** of the palm and fingers usually produce clean, sharp division that is ideal for primary repair.
- **Machete injuries** may be deep, crossing several digits or the whole wrist ("spaghetti wrist"), with concomitant digital or median and ulnar nerve and radial or ulnar artery injury.
- **Crush, avulsion and machinery injuries** damage the tendon over a length, injure the sheath and pulleys, and are often contaminated; primary repair may not be possible.
- **Closed avulsion of FDP** ("jersey finger") classically occurs when a flexed finger is forcibly extended, as when grasping a jersey; the ring finger is involved in most cases, probably because its fingertip is the most prominent in full grip and its FDP insertion may be relatively weaker.
- **Attritional rupture** occurs in rheumatoid arthritis (FPL over a scaphoid spur, the Mannerfelt lesion), over a hook of hamate fracture or non-union (little finger FDP), and after volar plating of the distal radius when the plate sits proud of the watershed line.
- **Bite and fight injuries** carry a high infection risk and must be explored and washed out.`,
        },
        {
          title: 'Position of the finger at injury',
          content: `The position of the finger when cut determines where the distal tendon end will be found. If the finger was **flexed** at the moment of laceration (as when gripping a knife blade), the tendon injury lies distal to the skin wound once the finger is extended, and the distal stump must be sought by flexing the interphalangeal joints or extending the incision distally. If the finger was **extended**, the tendon and skin injuries lie at the same level. The proximal end retracts in proportion to the integrity of the vincula and the lumbrical attachment: FDP divided distal to the lumbrical origin is held by the lumbrical and vinculum, whereas a proximal division or an avulsion with vincular rupture allows retraction into the palm.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy of the Flexor System',
      content: `**FDS** arises from the medial epicondyle, coronoid process and radius. In the forearm its tendons lie superficial to FDP, with the middle and ring finger tendons superficial to those of the index and little fingers at the wrist. At the level of the proximal phalanx each FDS tendon flattens and splits at **Camper's chiasma**: the two slips pass around the FDP, partially decussate deep to it, and insert on the sides of the middle phalanx. FDS flexes the proximal interphalangeal (PIP) joint. The little finger FDS is functionally deficient or absent in a proportion of normal people, which matters when testing it.

**FDP** arises from the ulna and interosseous membrane. The index finger profundus usually has an independent muscle belly, whereas the middle, ring and little finger tendons share a common belly, which explains the quadriga effect. FDP passes through the FDS chiasma and inserts into the volar base of the distal phalanx, flexing the distal interphalangeal (DIP) joint. The lumbricals arise from the radial side of the FDP tendons in the palm and insert into the radial lateral bands, flexing the metacarpophalangeal (MCP) joint and extending the interphalangeal joints.

**FPL** arises from the radius and inserts into the distal phalanx of the thumb. It has no lumbrical attachment and its vincula are small and inconstant, so when cut it often retracts into the thenar eminence or as far as the wrist and forearm.

**Innervation**: the median nerve supplies FDS, FPL and the radial half of FDP (via the anterior interosseous nerve for FPL and index and middle FDP); the ulnar nerve supplies the ulnar half of FDP (ring and little fingers).`,
      subsections: [
        {
          title: 'The digital flexor sheath and pulleys',
          content: `The digital flexor sheath is a synovial tube running from the neck of the metacarpal to the DIP joint, reinforced by fibrous condensations, the pulleys, which hold the tendons close to the bones and convert tendon excursion into joint rotation efficiently.

| Pulley | Location | Clinical importance |
|---|---|---|
| A1 | Volar plate of MCP joint | Released in trigger finger release; can be released in repair |
| A2 | Proximal half of proximal phalanx | Critical; prevents bowstringing; may be vented partially |
| C1 | Between A2 and A3 | Collapses with flexion |
| A3 | Volar plate of PIP joint | Small; can be sacrificed |
| C2 | Between A3 and A4 | Collapses with flexion |
| A4 | Middle of middle phalanx | Critical; may be vented in zone II repair if A2 and others intact |
| C3 | Between A4 and A5 | Collapses with flexion |
| A5 | Volar plate of DIP joint | Small; often released for FDP repair |

The odd-numbered annular pulleys arise from the volar plates over joints; the even-numbered A2 and A4 arise from the periosteum of the phalanges. A2 and A4 are traditionally regarded as the most important, but biomechanical and clinical work by Tang and others shows that A4 can be vented entirely, or A2 vented in part, when the remaining pulleys are intact; complete loss of A2, or of A2 and A4 together, is not acceptable. The **palmar aponeurosis pulley** (the transverse fibres of the palmar fascia) contributes to flexion efficiency.

In the **thumb** there are three constant pulleys: A1 over the MCP joint, the **oblique pulley** over the proximal phalanx and A2 over the IP joint. The oblique pulley is the most important for preventing FPL bowstringing; A1 can be released if needed.`,
        },
        {
          title: 'Tendon nutrition and the vincula',
          content: `Flexor tendons inside the sheath receive nutrition by two routes.

1. **Vascular perfusion.** Longitudinal vessels enter at the musculotendinous junction and at the bony insertion, and segmental vessels enter through the vincula. Each digit has a vinculum breve and a vinculum longum for each tendon (VBS, VLS, VBP, VLP), arising from the transverse digital arteries. The vessels run in the dorsal part of the tendon; the volar part, which bears the pulley pressure, is relatively avascular, with relatively avascular watershed segments over the proximal phalanx (both tendons) and, in FDP, over the middle phalanx.
2. **Synovial diffusion.** Synovial fluid, pumped by tendon motion within the sheath, provides much of the nutrition of the relatively avascular segments. Animal studies by Manske, Lesker and colleagues showed diffusion to be a major and rapid pathway.

These facts have practical consequences: core sutures are placed preferably in the volar or central part where possible without strangling dorsal vessels, the vincula should be preserved during retrieval, and early motion is thought to improve synovial nutrition and gliding.`,
        },
        {
          title: 'Biomechanics: excursion and the quadriga',
          content: `In the finger, FDP excursion from full extension to full flexion is roughly 3 cm and FDS excursion slightly less; the wrist adds several centimetres through tenodesis. When pulleys are lost and the tendon bowstrings, its moment arm about the joint increases; each millimetre of excursion then produces less joint rotation, so the finite excursion of the tendon no longer achieves full flexion, and the patient has loss of active range, weak end-range grip and a tendency to PIP flexion contracture.

The **quadriga effect**, described by Verdan, arises because the middle, ring and little FDP tendons share a common muscle belly. If one FDP is advanced too far (more than about 1 cm), tethered by adhesions, or sutured to a neighbour, that tendon reaches its limit of excursion first and prevents the adjacent fingers from flexing fully, producing weak grip and a flexion lag in the uninjured fingers. The index finger, with its independent belly, is less affected.

The **lumbrical plus** finger is the paradox in which attempted flexion causes interphalangeal extension. It occurs when FDP is divided distal to the lumbrical origin, or a graft is too long, so that the pull of FDP is transmitted through the lumbrical to the lateral bands.`,
        },
      ],
    },
    {
      title: 'Tendon Healing and Repair Biomechanics',
      content: `Tendon heals by two concurrent mechanisms. **Extrinsic healing** is driven by cells and vessels from the surrounding sheath, synovium and subcutaneous tissue; it is rapid but produces adhesions that tether the tendon. **Intrinsic healing** is carried out by tenocytes and epitenon cells of the tendon itself, nourished by synovial fluid; it produces fewer adhesions and better gliding. The aim of modern repair and rehabilitation is to favour intrinsic healing by atraumatic handling, preserving the sheath and vincula where possible, a smooth repair, and early controlled motion.

The phases of healing follow the general pattern of wound healing:

| Phase | Approximate timing | Events |
|---|---|---|
| Inflammatory | First 3–7 days | Haematoma, inflammatory cell infiltration, release of growth factors; repair strength depends almost entirely on the suture |
| Proliferative (fibroplastic) | About 1–4 weeks | Fibroblast and epitenon cell proliferation, random type III collagen deposition, vascular ingrowth |
| Remodelling | From about 4 weeks to many months | Collagen reorganised along lines of stress, type I collagen replaces type III, strength rises steadily |

The repaired tendon is **weakest in the first one to three weeks**, when the ends soften and suture purchase diminishes before new collagen gives strength. This is the period of greatest rupture risk and the reason protective splinting continues for several weeks.`,
      subsections: [
        {
          title: 'What makes a repair strong',
          content: `Laboratory and clinical work has produced a set of reasonably agreed principles:

- **Number of core strands.** Repair strength is roughly proportional to the number of suture strands crossing the repair site. Two-strand repairs (modified Kessler) are inadequate for confident active motion; four-strand or six-strand repairs are the modern standard for zone II.
- **Suture calibre and material.** 3-0 or 4-0 core sutures of non-absorbable or slowly absorbable material (braided polyester, polypropylene, nylon, or looped nylon) are typical; a thicker suture increases strength.
- **Purchase.** Core suture purchase of roughly 7–10 mm from the cut end is stronger than short purchase; very short bites pull out.
- **Locking versus grasping loops.** Locking configurations resist pull-out better than simple grasps.
- **Dorsal placement.** Core strands placed more dorsally have been shown in some studies to be stronger, though at the expense of the dorsal vasculature; many surgeons place them centrally.
- **Peripheral (epitendinous) suture.** A running 5-0 or 6-0 peripheral suture tidies the repair, reduces gapping and adds meaningfully to strength; deeper and cross-stitch peripheral patterns are stronger than simple running.
- **Tension across the repair.** A slight shortening (pre-tension) of the repair prevents gapping under load. Tang recommends a repair slightly tighter than a simple apposition.
- **Gap prevention.** Experimental work by Gelberman and colleagues suggests that gaps greater than about 3 mm weaken the repair and do not gain strength as rapidly; gapping is a precursor of rupture and adhesion.
- **Bulk.** Excess bulk at the repair increases gliding resistance and catching on pulleys; trimming frayed ends and burying knots help.`,
        },
        {
          title: 'Loads during rehabilitation',
          content: `The loads placed on a repaired tendon depend on the motion allowed. Passive motion places low loads on the tendon. Unresisted active flexion of a finger with the wrist in a functional position places a moderate load, which rises steeply with resisted flexion, with flexion against a stiff, oedematous finger, and at the extreme of flexion. Oedema, joint stiffness and bulk at the repair increase resistance to gliding (the "work of flexion"). Two practical lessons follow: the repair must be strong enough to tolerate the work of light active flexion with a margin of safety, which in practice means four or more strands; and rehabilitation should emphasise early, gentle, partial-range active flexion rather than forceful full fists in the first weeks.`,
        },
        {
          title: 'Adjuncts to limit adhesions: the evidence',
          content: `Many agents have been tested to reduce adhesions or speed healing, and the examiner may ask about them. The honest summary is that none has established routine clinical use.

| Approach | Examples | Status |
|---|---|---|
| Anti-adhesion barriers and lubricants | Hyaluronic acid, carbodiimide-derivatised hyaluronic acid, synthetic gels | Reduce gliding resistance in animal studies; clinical evidence limited and inconsistent |
| Antiproliferative agents | Topical 5-fluorouracil | Reduced adhesions in experimental work; convincing clinical evidence is lacking |
| Growth factors and gene therapy | Basic fibroblast growth factor, vascular endothelial growth factor, gene transfer | Increase strength in laboratory models; not in clinical use |
| Cell-based therapy | Mesenchymal stem cells, tenocyte seeding | Experimental |
| Surface modification of the repair | Smooth peripheral suture, trimming, pulley venting | The practical, evidence-supported measures in current practice |

In the examination, say that adhesion prevention today depends on atraumatic technique, a strong low-bulk repair, appropriate venting and early active motion, and that biological adjuncts remain investigational.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment',
      content: `Every laceration of the palm, finger or volar wrist must be presumed to involve the flexor tendons and digital nerves until proven otherwise by examination. The first examination is often the only reliable one: once the wound is sutured, swelling and pain mask the deficit and the patient is lost to follow-up.

**History**: mechanism (glass, knife, machete, machinery, bite), time since injury, contamination, the position of the hand at the time, hand dominance, occupation and hobbies, previous hand injury, smoking, diabetes, rheumatoid disease, tetanus status, and the patient's capacity and willingness to comply with a rehabilitation programme.

**Inspection**: look at the resting posture. The normal hand at rest shows a cascade, with progressively more flexion from index to little finger. A finger lying in extension out of the cascade suggests divided flexors; isolated DIP extension with PIP flexion suggests FDP alone.`,
      subsections: [
        {
          title: 'Specific clinical tests',
          content: `| Test | Method | Interpretation |
|---|---|---|
| Resting cascade | Observe the relaxed hand | A finger out of line in extension suggests both tendons divided |
| Tenodesis effect | Passively extend the wrist | Fingers should flex; a finger that stays straight has divided flexors; useful in children and the unconscious |
| Forearm squeeze | Compress the flexor muscle mass | Fingers should flex passively; loss indicates division |
| FDP test | Hold the middle phalanx and PIP extended; ask for DIP flexion | Absent DIP flexion means FDP is divided |
| FDS test | Hold the other fingers in full extension (blocking the common FDP belly); ask for PIP flexion | Absent PIP flexion means FDS is divided |
| FPL test | Hold the thumb proximal phalanx; ask for IP flexion | Absent IP flexion means FPL is divided |
| Pain or weakness on resisted flexion | Test against resistance | Suggests partial laceration |

Remember the pitfalls: the little finger FDS may be absent or linked to the ring finger in normal people, so compare with the other hand and test the little finger together with the ring finger; the index FDP is independent, so the index FDS test is less reliable and should be supplemented by asking the patient to pinch with the DIP extended; a partial laceration may preserve flexion but cause pain and weakness, and may later rupture or trigger.`,
        },
        {
          title: 'Associated structures',
          content: `- **Digital nerves** lie volar and slightly lateral to the tendon sheath and are injured in a large proportion of zone II lacerations. Test two-point discrimination on each side of the pulp (normal about 5–6 mm or less) and look for loss of sweating; in children, the wrinkling test (immersion) and observation of sweating help.
- **Digital arteries** accompany the nerves. Assess capillary refill and colour; if both digital arteries are divided, the finger may be devascularised and need revascularisation.
- **Median and ulnar nerves** in zone V: test thenar abduction and opposition, interossei, and sensation in the respective territories.
- **Radial and ulnar arteries**: perform the Allen test when one is clinically divided.
- **Bones and joints**: check for fracture, joint penetration and volar plate injury.
- **Skin and soft tissue**: note loss of cover, contamination and devitalised tissue.`,
        },
        {
          title: 'Examining the child and the uncooperative',
          content: `Small children cannot follow commands. Observation is key: watch the resting cascade, use the tenodesis effect by gently flexing and extending the wrist, squeeze the forearm flexor mass, and watch how the child grasps a toy. A finger persistently extended while the child plays is highly suspicious. Where doubt persists, exploration under general anaesthesia is justified, because the consequences of a missed tendon injury are greater than those of a negative exploration. The same applies to intoxicated, head-injured or sedated adults.`,
        },
        {
          title: 'Investigations and their interpretation',
          content: `The diagnosis of an open flexor tendon injury is clinical and confirmed at surgery; investigations play a supporting role.

| Investigation | Indication | What it shows |
|---|---|---|
| Plain radiographs (two views) | Glass injuries, crush, machete, suspected fracture, closed FDP avulsion | Retained glass or metal, fractures, bony avulsion fragment and its level (Leddy–Packer III), joint injury |
| High-resolution ultrasound | Closed injuries, delayed presentation, doubt over complete versus partial injury | Continuity of the tendon, location of the retracted proximal end, gap length, pulley rupture, tendon bowstringing |
| Magnetic resonance imaging | Closed injuries, late presentation, planning reconstruction | Tendon end position, pulley integrity, associated soft-tissue injury; expensive and often unavailable |
| Full blood count, glucose | Before surgery, suspected diabetes, infection | Anaemia, diabetes affecting healing and infection risk |
| Wound swab | Contaminated or infected wounds | Guides antibiotic therapy |

Ultrasound is particularly useful in our setting because it is inexpensive, widely available and dynamic. In a closed FDP avulsion it tells the surgeon whether the tendon end lies at the DIP joint, at the PIP joint or in the palm, which defines the Leddy–Packer type and the urgency. In late presentations it helps decide whether direct repair, grafting or staged reconstruction is likely, though the final decision is made at surgery.`,
        },
      ],
    },
    {
      title: 'Classification Systems',
      content: `Flexor tendon injuries are classified by the anatomical zone of injury, which reflects the surrounding structures and influences technique and prognosis. The system in common use is that standardised by the International Federation of Societies for Surgery of the Hand (Kleinert and Verdan, 1983), based on Verdan's earlier work.

| Zone | Boundaries (fingers) | Contents and features |
|---|---|---|
| I | Distal to the FDS insertion on the middle phalanx | FDP only, within the sheath, under A4 and A5; includes avulsion injuries |
| II | From the A1 pulley (distal palmar crease) to the FDS insertion | FDS and FDP together inside the tight fibro-osseous sheath; the historical no man's land |
| III | From the distal edge of the carpal tunnel to the A1 pulley | Palm; lumbrical origins; superficial palmar arch and common digital nerves nearby |
| IV | Within the carpal tunnel | Nine tendons and the median nerve under the transverse carpal ligament |
| V | Proximal to the carpal tunnel, in the forearm | Musculotendinous junctions; often combined with median and ulnar nerve and arterial injury |

| Zone | Boundaries (thumb) | Features |
|---|---|---|
| T I | Distal to the IP joint | FPL insertion area |
| T II | From the A1 pulley to the IP joint | FPL in the sheath under the oblique pulley |
| T III | Thenar eminence | FPL deep within the thenar muscles; recurrent motor branch of the median nerve at risk |
| T IV | Carpal tunnel | As for finger zone IV |
| T V | Forearm | As for finger zone V |

The zone is defined by the site of the **tendon** injury, not the skin wound, which matters when the finger was flexed at the time of injury.`,
      subsections: [
        {
          title: 'Tang subdivision of zone II',
          content: `Tang divided zone II into four subzones to guide technique and pulley management:

| Subzone | Location | Practical point |
|---|---|---|
| 2A | Within the FDS insertion area, near A4 | Usually FDP alone is cut here; A4 often needs venting |
| 2B | From the proximal edge of the FDS insertion to the distal margin of A2 | FDS slips and FDP; repair of both or FDP alone |
| 2C | Under the A2 pulley | Very tight; FDS is often excised or one slip excised; partial A2 venting |
| 2D | From the proximal edge of A2 to the proximal edge of the sheath (A1) | More room; both tendons usually repaired |

Zone I has also been subdivided (Moiemen and Elliot) into 1A, 1B and 1C according to distance from the insertion, which helps decide between direct repair, reinsertion and the risk of catching on A4.`,
        },
        {
          title: 'Leddy–Packer classification of FDP avulsion',
          content: `| Type | Description | Management |
|---|---|---|
| I | Tendon retracts into the palm; both vincula ruptured; blood supply lost | Urgent reinsertion, ideally within 7–10 days, before the tendon contracts and degenerates |
| II | Tendon retracts to the level of the PIP joint, held by the intact vinculum longum | Reinsertion within about 6 weeks may be possible, but earlier is better; may convert to type I |
| III | Large bony fragment caught at the A4 pulley; tendon attached to fragment | Open reduction and internal fixation of the fragment |
| IV | Bony fragment and the tendon also avulsed from the fragment (Smith's addition) | Fix the fragment and reinsert the tendon |
| V | Avulsion with an associated fracture of the distal phalanx (Al-Qattan's addition, subdivided) | Fracture fixation plus tendon reinsertion |

The ring finger is affected in the large majority of cases. A patient with a "jammed finger" that cannot flex at the DIP joint after a rugby, football or grappling injury has an FDP avulsion until proved otherwise.`,
        },
        {
          title: 'Partial lacerations',
          content: `Partial lacerations are described by the percentage of cross-sectional area divided. There is no high-level evidence for a precise threshold, but common practice is to trim or leave lacerations involving less than about 50–60% of the cross section (with early motion), and to repair those involving more than this with a core suture and peripheral suture. Partial lacerations that are left can cause triggering (the frayed flap catches on a pulley), entrapment or late rupture, so the cut edge should be smoothed and the tendon tested through a full range under direct vision.`,
        },
      ],
    },
    {
      title: 'Initial Management and Decision Making',
      content: `The management sequence for an acute flexor tendon injury is as follows.

1. Resuscitate and treat life-threatening injuries first; a hand injury rarely threatens life except through haemorrhage in zone V.
2. Control bleeding with direct pressure and elevation; avoid blind clamping in the wound, which damages nerves.
3. Examine and document the tendon, nerve and vascular status of each digit before any local anaesthetic is given.
4. Obtain radiographs where glass, bone injury or a closed avulsion is suspected.
5. Give tetanus prophylaxis according to immunisation status and wound type; give human tetanus immunoglobulin (250 IU intramuscularly is the usual adult dose) for tetanus-prone wounds in patients who are not fully immunised, as national guidance directs.
6. Clean the wound, irrigate it with saline, close the skin loosely or dress it, and splint the hand in a protective position (wrist slightly flexed or neutral, MCP joints flexed, IP joints straight) if repair cannot be done immediately.
7. Give antibiotics where indicated: they are not routinely required for clean, sharp lacerations repaired promptly, but are appropriate for contaminated, crush, farm and bite wounds. A first-generation cephalosporin such as cefazolin (2 g intravenously in adults at induction) is commonly used; amoxicillin with clavulanic acid is preferred for human and animal bites. Local antibiograms and guidelines vary.
8. Arrange repair by a surgeon trained in hand surgery, in an operating theatre with magnification, good light and appropriate instruments, within the primary or delayed primary window.

A clean laceration seen at night does not need to be repaired at 2 a.m. by an inexperienced surgeon. Washing out, closing the skin and repairing the tendon as a delayed primary procedure on the next suitable list, by an experienced team, gives better results than a hasty night-time repair.`,
      subsections: [
        {
          title: 'When not to repair primarily',
          content: `Primary tendon repair is contraindicated or should be deferred when:

- the wound is grossly contaminated or infected;
- there is significant loss of skin or soft tissue so that the repair cannot be covered by healthy tissue;
- there is extensive crush with segmental tendon loss or destruction of the pulley system;
- the patient's general condition or associated injuries preclude a hand operation;
- appropriate surgical expertise, instruments or theatre time are not available, in which case the wound is closed and the patient transferred.

In complex injuries, priorities are debridement, skeletal stabilisation, revascularisation and soft-tissue cover. Tendon reconstruction can follow once the wound is healed and the joints are supple. A silicone rod can sometimes be placed at the initial or second operation to preserve a tunnel for later grafting.`,
        },
        {
          title: 'Consent and counselling',
          content: `Consent should cover the expected outcome (a good to excellent result in many but not all zone II injuries), the risk of rupture, adhesions and stiffness, the possibility of further surgery (tenolysis, grafting), the need for nerve repair and its prognosis, and above all the patient's role in rehabilitation for about three months. The patient should know that the result depends as much on the weeks after surgery as on the operation itself, and that removing the splint early, lifting or gripping with the hand can rupture the repair.`,
        },
      ],
    },
    {
      title: 'Operative Principles of Primary Repair',
      content: `**Anaesthesia.** Options are general anaesthesia, regional block (axillary or supraclavicular brachial plexus block) with an upper arm tourniquet, or WALANT. Each has a place; WALANT has particular advantages for zone I to III injuries in cooperative adults.

**Magnification and instruments.** Loupe magnification (about 2.5–3.5 times), fine instruments, and a hand table are essential. Tendons are handled only at the cut ends, or with fine skin hooks, never crushed with toothed forceps along the surface that will glide.

**Incisions.** Wounds are extended in a way that avoids crossing flexion creases at right angles. Bruner zigzag incisions and midlateral incisions are the two standard approaches. The traumatic wound is incorporated, and flaps are designed with a broad base and blunted apices.

**Exposure of the sheath.** The sheath is opened through windows between pulleys, typically by a transverse or L-shaped incision through a cruciate area, preserving as much of A2 and A4 as possible. Small sheath flaps can be closed later if they do not constrict the repair, but sheath closure is no longer considered essential.`,
      subsections: [
        {
          title: 'Retrieving the tendon ends',
          content: `- The **distal end** is delivered by passive flexion of the DIP and PIP joints.
- The **proximal end** may be found by proximal-to-distal milking of the forearm and palm with the wrist and MCP joints flexed. If this fails, avoid repeated blind grasping inside the sheath with forceps, which damages the sheath and causes adhesions.
- Retrieval techniques include passing a fine catheter or paediatric feeding tube from the wound proximally through the sheath to a small incision in the palm, suturing it to the tendon, and drawing the tendon back distally (the Sourmelis and McGrouther method); or retrieving through a small palmar incision and passing the tendon under the pulleys.
- Once retrieved, the proximal tendon is held without tension by passing a transverse hypodermic needle through the sheath and tendon proximally, which allows a tension-free repair.
- FDS and FDP must be passed in their correct anatomical relationship through Camper's chiasma; reversing the relationship produces a mechanical block.`,
        },
        {
          title: 'Core suture techniques',
          content: `| Technique | Strands | Key features |
|---|---|---|
| Modified Kessler (Pennington) | 2 | Locking grasp at each end; historically standard; now considered too weak alone for active motion |
| Double modified Kessler | 4 | Two Kessler stitches; simple to learn |
| Strickland | 4 | Kessler plus horizontal mattress-type second suture; two knots within the repair |
| Cruciate (McLarney) | 4 | Cross-shaped configuration with locking loops; strong in laboratory testing |
| Adelaide | 4 | Cross-locked cruciate repair |
| Savage | 6 | Six-strand repair; very strong but technically demanding and bulky |
| Lim–Tsai | 6 | Looped suture technique |
| M-Tang | 6 | Two looped 4-0 nylon sutures giving six strands; widely used with early active motion |
| Yoshizu or other looped repairs | 4–6 | Looped suture material doubles the strands per pass |

The choice matters less than the principles: at least four strands for zone II injuries treated with early active motion, adequate purchase, locking or secure grasps, knots buried or placed outside the gliding surface where possible, and slight tension across the repair to prevent gapping. In the examination, describe one four-strand technique and one six-strand technique in detail.`,
        },
        {
          title: 'Peripheral suture and testing the repair',
          content: `The peripheral (epitendinous) suture is a running 5-0 or 6-0 monofilament stitch around the circumference of the repair. Simple running sutures add useful strength and smoothness; running locked and cross-stitch patterns add more but take longer. Some experienced surgeons using strong six-strand core repairs omit or limit the peripheral suture, but it remains standard teaching.

After repair, the tendon is taken through a full range of motion. In a patient under general anaesthesia this is done by passive flexion and extension of the digit and by a tenodesis manoeuvre. Under WALANT the patient actively flexes and extends the finger fully, allowing the surgeon to see whether there is a gap, whether the repair catches on a pulley edge, and whether the tendon glides freely. Any gap is corrected by a further suture, bulk is trimmed, and pulleys that cause catching are vented.`,
        },
        {
          title: 'Pulley venting and FDS management',
          content: `In zone II repairs, a bulky repair may impinge on the A2 or A4 pulley. Tang and others have shown that:

- the A4 pulley can be vented entirely if the other pulleys are intact, especially in subzone 2A repairs;
- the A2 pulley can be vented in part (traditionally up to about one half to two thirds of its length) if A3, A4 and the remaining pulley system are intact;
- venting a combined length of pulley and sheath of about 2 cm or less does not cause clinically significant bowstringing when the remaining pulleys are preserved.

The FDS may be repaired along with FDP, particularly in zone 2D and zone III injuries. In subzone 2C, where space is limited, excising one slip of FDS or the whole FDS reduces bulk and improves FDP gliding at the expense of some PIP flexion strength. Many surgeons repair both slips when the laceration is proximal to the chiasma and repair FDP alone, excising FDS, when the tendons are crowded under A2 or when FDS is badly damaged.`,
        },
        {
          title: 'Wide-awake local anaesthesia, no tourniquet',
          content: `WALANT, developed and popularised by Lalonde, uses a dilute solution of lidocaine with adrenaline injected into the operative field so that no tourniquet, sedation or general anaesthetic is required.

- A typical solution is 1% lidocaine with 1:100,000 adrenaline, often diluted further for large fields and buffered with 8.4% sodium bicarbonate (about 10 mL of lidocaine to 1 mL of bicarbonate) to reduce the sting.
- A commonly quoted safe maximum is about 7 mg/kg of lidocaine with adrenaline; for large volumes the solution is diluted rather than the dose increased.
- Inject slowly with a fine needle, starting proximally, and wait about 25–30 minutes for maximal vasoconstriction before incising.
- Finger adrenaline is safe in normal digits; the historical fear of finger necrosis derived from procaine solutions and is not supported by modern evidence. If a finger remains white and concern exists, phentolamine can reverse the vasoconstriction.

Advantages include intraoperative active testing of the repair, adjustment of venting and repair tension, patient education on the table, avoidance of general anaesthesia and fasting, lower cost and suitability for day-case surgery. WALANT is less suitable in children, highly anxious patients, extensive zone V or multi-tissue injuries, and those with peripheral vascular disease or known adverse reactions.`,
        },
      ],
    },
    {
      title: 'Zone-Specific Management',
      content: `Although the principles of repair are constant, each zone has particular technical considerations.`,
      subsections: [
        {
          title: 'Zone I injuries and FDP reinsertion',
          content: `In zone I only the FDP is injured. If a distal stump of more than about 1 cm remains, direct tendon-to-tendon repair is possible, although it is technically demanding because the tendon is flat and thin and the A4 pulley is close. If the stump is short or absent, the tendon is reinserted into the distal phalanx.

Reinsertion options include:

- **Pull-out suture over a button** on the nail plate (the traditional Bunnell technique); the suture is passed through drill holes in the distal phalanx and tied over a padded button for about six weeks. It is simple and cheap but risks nail deformity and pin-site or button infection.
- **Suture anchors** placed in the volar base of the distal phalanx; they avoid a button on the nail but cost more.
- **Intraosseous sutures** tied over the dorsal cortex.

The FDP should not be advanced more than about 1 cm, because the quadriga effect and flexion contracture of the DIP joint follow. In late presentations of zone I injury with an intact FDS and good PIP function, many patients do well with no reconstruction, or with DIP arthrodesis or tenodesis if the DIP joint is unstable.`,
        },
        {
          title: 'Zone II injuries',
          content: `Zone II is the most demanding area. The current consensus approach, derived largely from Tang and colleagues and from WALANT practice, includes:

1. Extend the wound with Bruner or midlateral incisions; open the sheath through small windows.
2. Retrieve the tendons atraumatically and secure the proximal end with a transverse needle.
3. Repair FDP with a four- or six-strand core suture of 3-0 or 4-0 material with adequate purchase and slight tension.
4. Repair FDS if space allows and it is in good condition; otherwise excise one or both slips.
5. Add a peripheral suture.
6. Test the repair for gap and catching through full flexion and extension, preferably active under WALANT.
7. Vent the A4 or part of A2 if needed; do not close the sheath tightly.
8. Close the skin and apply a dorsal blocking splint.

The concurrent digital nerves should be repaired with 8-0 or 9-0 nylon epineurial sutures under magnification, and divided digital arteries repaired when the finger is ischaemic or when skill and equipment allow.`,
        },
        {
          title: 'Zone III, IV and V injuries',
          content: `**Zone III**: the tendons lie in the palm and outcomes are generally better than in zone II because there is no tight sheath. Both FDS and FDP are repaired. The common digital nerves and the superficial palmar arch must be examined and repaired as needed. Lumbrical muscles are not usually repaired, because suturing them can tighten the finger and cause a lumbrical plus deformity.

**Zone IV**: exposure requires release of the transverse carpal ligament, which may be repaired or lengthened afterwards to prevent bowstringing at the wrist. The median nerve is frequently injured. Adhesions between the nine tendons are a concern, so tendons are repaired at staggered levels if possible.

**Zone V** (the wrist and forearm): this is where multiple tendons, the median and ulnar nerves and the radial and ulnar arteries are often injured together, the so-called spaghetti wrist. Order of repair is usually skeletal stabilisation if needed, arterial repair if the hand is ischaemic or both arteries are divided, then deep to superficial tendon repair (FDP, FPL, FDS, wrist flexors) and nerve repair. Careful identification of each tendon end is essential: match by size, shape, position and by pulling on the distal ends to see which finger moves. Tendons at the musculotendinous junction may need a horizontal mattress or figure-of-eight repair into the muscle. Outcomes in zone V are often limited more by nerve recovery than by tendon function.`,
        },
        {
          title: 'Flexor pollicis longus injuries',
          content: `FPL injuries are common in lacerations over the thenar eminence and thumb. The tendon often retracts proximally into the thenar eminence or even into the forearm, because it lacks a lumbrical and, often, a significant vinculum.

Key points:

- Retrieval may require an incision at the wrist, proximal to the carpal tunnel, with retrograde passage of the tendon under the pulleys using a catheter.
- The recurrent motor branch of the median nerve lies in the thenar area and must be protected in zone T III exposures.
- The oblique pulley should be preserved; A1 may be released.
- Rupture rates after FPL repair have historically been reported as higher than for finger FDP repair, which is attributed to the high load on the tendon and to its lack of retention structures, so a strong multi-strand repair is used.
- If direct repair is impossible because of retraction and shortening, options include tendon lengthening at the musculotendinous junction (Z-lengthening or step lengthening), tendon grafting, transfer of the ring finger FDS to the FPL insertion, or IP joint arthrodesis for a stable pinch. Many patients function surprisingly well with a stable thumb IP joint even without FPL.

Rehabilitation follows the principles used for the fingers, with a dorsal blocking splint holding the wrist and thumb in slight flexion and controlled active IP flexion beginning early.`,
        },
      ],
    },
    {
      title: 'Postoperative Rehabilitation',
      content: `Rehabilitation is as important as the operation. Its aims are to protect the repair from rupture while promoting tendon gliding to limit adhesions, maintain joint mobility and control oedema.

**The splint.** A dorsal blocking splint, made of thermoplastic or plaster, is applied at the end of surgery. Classic positions held the wrist in about 20–30 degrees of flexion; more recent protocols (including the Saint John protocol) use a neutral or slightly extended wrist, which reduces the work of flexion. The MCP joints are held in about 50–70 degrees of flexion and the IP joints in full extension within the splint. The splint is usually worn for about 4–6 weeks.

**The three broad strategies** are compared below.`,
      subsections: [
        {
          title: 'Comparison of rehabilitation protocols',
          content: `| Protocol | Principle | Advantages | Disadvantages |
|---|---|---|---|
| Immobilisation | Complete splinting for 3–4 weeks | Simple; used in young children and patients who cannot comply | More adhesions and stiffness in adults |
| Kleinert type (passive flexion, active extension) | Rubber band holds finger flexed; patient actively extends | Some tendon gliding; historically important | Encourages PIP flexion contracture; patient effort pulls against band |
| Duran type (controlled passive motion) | Therapist or patient passively flexes and extends the joints in the splint | Low load on repair | Less tendon excursion than active motion; adhesions still common |
| Early active motion (for example Belfast, Chelmsford controlled active motion, Saint John) | Unresisted active flexion within the splint from the first few days | Better gliding and range in many studies; rupture risk low with strong repairs | Requires a strong repair, a cooperative patient and supervision |

Most modern units use early active motion with a four-strand or stronger repair in cooperative adults. Systematic reviews generally support early active motion for better range of motion, with rupture rates broadly similar to passive protocols when the repair is strong, though the evidence base contains heterogeneous trials.`,
        },
        {
          title: 'A practical early active motion schedule',
          content: `The following schedule is representative; individual units have their own protocols.

1. **First 3–5 days**: rest, elevation and oedema control. Begin exercises once the swelling allows.
2. **First to fourth week**: in the splint, passive flexion of the fingers to warm up, followed by gentle unresisted active flexion to about one third to one half of the range, and active extension to the limits of the splint; several repetitions every waking hour or as directed. Avoid forceful full fist and do not exercise with the wrist flexed against resistance.
3. **Fourth to sixth week**: gradually increase active range to full fist; add tenodesis exercises (wrist extension with finger flexion and wrist flexion with finger extension). Many protocols discard the splint at about five or six weeks.
4. **Sixth to eighth week**: light functional use; tendon gliding exercises (hook, straight fist and full fist); blocking exercises for PIP and DIP; manage flexion contractures with night extension splints if needed.
5. **From about 8–12 weeks**: graduated strengthening. Heavy lifting, manual labour and contact sports are usually deferred until about 12 weeks.

Patients should be given a written and, where possible, video demonstration of the exercises. Pain and swelling are monitored, and any sudden loss of active flexion is reported immediately.`,
        },
        {
          title: 'The Saint John protocol and relative motion',
          content: `The Saint John protocol, developed by Higgins and Lalonde in Canada, uses WALANT surgery and a short splint, with the wrist in slight extension, and begins active "half fist" flexion within a few days. The concept is that half-range active flexion moves the tendon enough to prevent adhesion while avoiding the high loads of the last part of flexion. Full fist is added later in the programme. Relative motion splints (yoke splints) are also used in some extensor and flexor protocols. The general direction of travel is toward shorter, less restrictive splints, early active partial-range motion and the patient taking ownership of the programme.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `Several patient groups require adapted management.`,
      subsections: [
        {
          title: 'Children',
          content: `Children's flexor tendon injuries are often missed because examination is difficult. Diagnosis rests on the resting cascade, tenodesis and forearm squeeze. Repair is performed under general anaesthesia using the same principles as in adults, with suture size adapted to the smaller tendon (often 4-0 or 5-0 core sutures). Many surgeons immobilise young children (roughly under 6–10 years) for 3–4 weeks in an above-elbow cast or a well-padded bulky dressing, because they cannot comply with exercise regimes; good results are typical because children regain motion readily. Older children may follow an adult-type early motion protocol. Missed injuries in children may be reconstructed with grafts or a two-stage procedure, and growth must be considered when operating near the physis.`,
        },
        {
          title: 'The elderly and those with comorbidity',
          content: `In older patients, joint stiffness, arthritis, osteoporosis, diabetes, peripheral vascular disease and poor compliance are more common. A strong repair and early motion are still desirable because the elderly finger stiffens quickly. In some low-demand patients with a zone I injury and good FDS function, non-operative management, tenodesis or DIP arthrodesis may be preferable. Diabetes, smoking and rheumatoid arthritis increase the risk of adhesions, rupture and infection, and medical optimisation is part of care.`,
        },
        {
          title: 'Pregnancy',
          content: `Flexor tendon repair can be performed safely in pregnancy. Regional or local anaesthesia, including WALANT with lidocaine and adrenaline in standard doses, avoids general anaesthesia and is often preferred, especially in the second and third trimesters. Positioning to avoid aortocaval compression in late pregnancy, obstetric liaison, thromboprophylaxis assessment and avoidance of unnecessary radiographs are important. Antibiotic choice should follow standard obstetric safety guidance; cephalosporins are generally considered safe.`,
        },
        {
          title: 'Rheumatoid and attritional ruptures',
          content: `In rheumatoid arthritis, FPL rupture (Mannerfelt lesion) and index FDP rupture occur from attrition over bony spurs in the carpal tunnel. Treatment requires removal of the bony prominence, synovectomy and reconstruction by tendon transfer (for example ring finger FDS to FPL) or bridge grafting, because the ruptured ends are frayed and cannot be directly repaired. Rupture of the little finger flexors over a hook of hamate non-union is treated similarly, with excision of the hook.`,
        },
      ],
    },
    {
      title: 'Outcomes, Prognosis and Complications',
      content: `This section covers the complications of flexor tendon repair and their management, followed by how outcome is measured and what determines prognosis. Complications include early problems (infection, haematoma, wound dehiscence and rupture) and late problems (adhesions, joint contracture, bowstringing, triggering, the quadriga effect, the lumbrical plus finger, swan-neck deformity and complex regional pain syndrome).

| Complication | Cause | Management |
|---|---|---|
| Rupture | Weak repair, gap formation, non-compliance, excessive force, infection | Early re-exploration and re-repair if the ends are healthy; otherwise grafting, staged reconstruction or salvage |
| Adhesions | Extrinsic healing, crush, immobilisation, sheath damage | Therapy first; tenolysis after at least 3–6 months if active motion is much less than passive and progress has plateaued |
| Joint contracture | PIP flexion posture, volar plate scarring, splint position | Night extension splints, serial casting, capsulectomy or volar plate release in established cases |
| Bowstringing | Loss of A2 or A4 or excessive venting | Pulley reconstruction with a tendon graft (loop around bone or woven through remnants) |
| Triggering | Bulky repair, partial laceration flap, pulley edge | Trim the flap or vent the offending pulley |
| Quadriga | FDP advanced more than about 1 cm, adhesions, tenodesis to a neighbour, graft too short | Tenolysis if adhesions; release or lengthen the shortened FDP, accepting DIP tenodesis or arthrodesis if needed |
| Lumbrical plus | FDP divided distal to the lumbrical origin, or graft too long | Release (division) of the lumbrical |
| Swan-neck | Loss of FDS with lax volar plate | Splint; FDS tenodesis or volar plate reconstruction |
| Infection | Contamination, bites, poor technique | Washout, antibiotics; repairs may fail |

A ruptured repair presents with a sudden loss of active flexion, often with a click or pain after a minor event. Early recognition is crucial: re-exploration within a few days allows direct re-repair in many cases, with acceptable results.`,
      subsections: [
        {
          title: 'Tenolysis',
          content: `Tenolysis is indicated when passive motion is substantially greater than active motion after a period of therapy, the patient has plateaued, the soft tissues are supple and the wound mature (usually at least 3–6 months after repair), and the patient is motivated for intensive post-tenolysis therapy.

Key points:

- WALANT or local anaesthesia with sedation allows the patient to flex actively during the procedure, confirming complete release.
- All adhesions are divided while preserving the A2 and A4 pulleys; if the tendon is found to be thin or frayed, the surgeon should be prepared to place a silicone rod and convert to staged reconstruction, and the patient must consent to this.
- Postoperative active motion starts immediately, with pain control (sometimes indwelling catheters for local anaesthetic infusion).
- Complications include rupture of the weakened tendon and recurrence of adhesions.`,
        },
        {
          title: 'Outcome assessment and prognosis',
          content: `The outcome after flexor tendon repair is measured by total active motion and grip strength, complemented by patient-reported outcome measures such as the DASH (Disabilities of the Arm, Shoulder and Hand) or Quick DASH and the Michigan Hand Questionnaire.

| System | Calculation | Grading |
|---|---|---|
| Strickland (revised) | Active flexion of PIP plus DIP minus extension deficits, expressed as a percentage of 175 degrees | Excellent 85–100%, good 70–84%, fair 50–69%, poor under 50% |
| ASSH total active motion | Sum of active flexion at MCP, PIP and DIP minus extension deficits, compared with the normal side or about 260 degrees | Excellent equal to normal, good more than 75%, fair 50–75%, poor under 50% |
| Tang criteria | Total active motion of PIP and DIP relative to the contralateral finger, plus attention to flexion quality, contracture and function | Excellent, good, fair, poor, failure |
| Buck-Gramcko | Points for fingertip to palm distance, extension deficit and total flexion | Excellent, good, fair, poor |

Prognosis depends on:

- **Zone**: zones III and V tend to do better than zone II; zone V outcome is often limited by nerve recovery.
- **Mechanism**: clean, sharp lacerations do better than crush and avulsion.
- **Associated injuries**: concomitant nerve, vascular, bony and skin injuries worsen outcome.
- **Timing**: delayed repair beyond the window increases difficulty.
- **Repair technique**: strong, smooth repairs with minimal gap allow early motion.
- **Rehabilitation and compliance**: the single most variable factor.
- **Patient factors**: age, smoking, diabetes and occupation.

Contemporary series from experienced units using multi-strand repairs and early active motion report good or excellent results in the majority of zone II injuries, with rupture rates commonly reported in the range of a few percent; results are, however, consistently worse after complex injuries and in units without dedicated hand therapy.`,
        },
      ],
    },
    {
      title: 'Secondary Reconstruction',
      content: `When a primary repair is not possible or has failed, reconstruction is planned according to the state of the finger. Boyes classified the preoperative condition of the finger, and the grade guides the choice between single-stage grafting and staged reconstruction.

| Boyes grade | Condition of the finger | Implication |
|---|---|---|
| 1 | Good: minimal scar, mobile joints, no trophic changes | Single-stage tendon graft likely to succeed |
| 2 | Scar: heavy cicatrix from injury or previous surgery | Staged reconstruction often preferred |
| 3 | Joint damage: restricted joint motion | Consider capsulotomy or staged approach; guarded prognosis |
| 4 | Nerve damage: trophic changes in the finger | Nerve repair or graft also needed; poor outcome |
| 5 | Multiple digits involved, combination of problems | Complex, staged; prognosis poor |

Prerequisites for reconstruction are a healed wound, full or near-full passive motion of the joints, good skin cover, adequate sensation (or a plan to restore it) and a motivated patient.`,
      subsections: [
        {
          title: 'Single-stage tendon grafting',
          content: `Indicated in Boyes grade 1 fingers with intact or reconstructible pulleys. The graft is usually palmaris longus (present in most but not all people, so test for it preoperatively), plantaris (longer, for palm to fingertip grafts), toe extensors or occasionally an FDS tendon.

The graft is attached distally to the distal phalanx (by pull-out suture or anchor) and proximally to the FDP motor in the palm (zone III) or forearm with a Pulvertaft weave. Tension is set so that the grafted finger rests in slightly more flexion than the adjacent finger in the cascade. Too short a graft causes a flexion contracture and quadriga effect, too long a graft a lumbrical plus finger and weak flexion.`,
        },
        {
          title: 'Two-stage (Hunter rod) reconstruction',
          content: `Used for Boyes grades 2–5, when the sheath is scarred or the pulleys destroyed.

1. **First stage**: excise the scarred tendon and scar tissue, reconstruct the pulleys (for example with a tendon graft looped around the phalanx or woven through pulley remnants), and place a silicone (Hunter) rod in the bed from the distal phalanx to the palm or forearm. The joints are mobilised passively for about three months while a pseudosheath forms around the rod.
2. **Second stage**: replace the rod with a tendon graft, which is pulled through the pseudosheath and attached distally and proximally as in a single-stage graft.

Complications include synovitis around the rod, infection, rod migration and the eventual problems of adhesion and rupture of the graft. The total duration of treatment is long, and the patient must commit to it.`,
        },
        {
          title: 'Pulley reconstruction and other staged options',
          content: `**Pulley reconstruction** is needed when A2, A4 or the thumb oblique pulley has been destroyed, or when bowstringing follows excessive venting. The common methods are:

- **Encircling loop**: a strip of tendon graft (palmaris longus, a slip of FDS, or excised tendon) is passed around the phalanx in two or three loops (the triple loop technique of Okutsu and colleagues is the best known) and sutured to itself.
- **Weaving through the pulley rim**: the graft is woven through the fibrous remnants of the old pulley on each side (the Weilby type of repair); it is simpler but weaker than an encircling loop.
- **Extensor retinaculum or other free tissue** has also been used.

Reconstructed pulleys must be protected (for example with a pulley ring or taping) for some weeks, and are best built at the first stage of a two-stage reconstruction so that they heal around the rod.

**The Paneva-Holevich technique** is an alternative staged reconstruction for zone II: at the first stage the proximal ends of FDS and FDP are sutured together in the palm (forming a loop) and a silicone rod is placed; at the second stage the FDS is divided proximally in the forearm, turned down as a pedicled graft through the pseudosheath and attached to the distal phalanx. It avoids a free graft and a proximal graft junction in the palm, and is favoured by some surgeons when graft donors are limited.

**Tendon lengthening and transfers**: in delayed presentations where the ends can almost be brought together, fractional or Z-lengthening at the musculotendinous junction may allow direct repair, and an FDS of an adjacent finger can serve as a motor when the FDP muscle is unusable.`,
        },
        {
          title: 'Salvage options',
          content: `When reconstruction is unlikely to succeed or the patient's needs are modest:

- **DIP arthrodesis or tenodesis** for an isolated FDP loss with a good FDS;
- **PIP arthrodesis** in a functional position for a destroyed finger with joint damage;
- **amputation** (ray amputation in selected cases) for a stiff, painful, insensate finger that impairs the whole hand; this may give the best function and should be discussed honestly.

In our setting, where many patients present late with scarred fingers and limited access to prolonged therapy, the decision between staged reconstruction and salvage must be made with the patient, taking into account their occupation, their ability to return for two operations and therapy, and the cost.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Flexor tendon surgery can be performed to a high standard in Nigerian and West African hospitals, but it requires adaptation to the realities of limited resources.`,
      subsections: [
        {
          title: 'Preventing the missed injury',
          content: `The most effective intervention is educating emergency, general practice and primary care staff to examine finger flexion before suturing any palm or finger wound, and to refer suspected tendon injuries promptly. Simple teaching aids (a laminated card showing the FDS, FDP and FPL tests) placed in emergency rooms and peripheral clinics, regular teaching of house officers, and a clear referral pathway to the plastic surgery unit reduce late presentations. A sutured wound without documented tendon examination should prompt immediate review.`,
        },
        {
          title: 'Surgical adaptations',
          content: `- **WALANT** reduces reliance on general anaesthesia and the operating theatre schedule, lowers cost and allows repair in a minor theatre with sterile conditions. Lidocaine with adrenaline is widely available and inexpensive.
- **Sutures**: 3-0 or 4-0 polypropylene, nylon or braided polyester for core repairs and 5-0 or 6-0 nylon or polypropylene for the peripheral suture are generally available; looped sutures are useful but not essential.
- **Magnification**: loupes are inexpensive and should be part of every hand surgeon's equipment.
- **Reinsertion**: pull-out suture over a button is inexpensive and effective when anchors are not available.
- **Silicone rods** may be difficult to obtain; in some cases a staged approach can be improvised, but where rods are unavailable, careful selection for single-stage grafting or salvage is needed.`,
        },
        {
          title: 'Rehabilitation with limited therapy',
          content: `Where hand therapists are few, the surgeon and ward nurses must take on more of the rehabilitation role. Practical measures include:

- making a plaster of Paris dorsal blocking slab in theatre when thermoplastic material is unavailable;
- teaching the patient and a family member the exercise programme in theatre (with WALANT) and on the ward, using demonstration and simple diagrams;
- giving written instructions in English and the local language, and using short video recordings on the patient's own mobile phone;
- scheduling follow-up to coincide with key stages (wound check, start of tenodesis, splint removal, strengthening);
- advising on occupation and timing of return to farming, trading or artisan work.

Patients who cannot reliably return for follow-up, or who are likely to use the hand heavily too early, may be better served by a more protective protocol and honest counselling about the risks.`,
        },
        {
          title: 'Audit and data',
          content: `Every unit should keep a register of flexor tendon repairs including zone, mechanism, time to surgery, technique, rehabilitation protocol and outcome (for example Strickland grade and rupture). Such audits reveal local problems (late presentation, missed injuries, high rupture rates) and generate the local data that are currently lacking in the literature from our region. Collaboration among Nigerian and West African centres could build a regional evidence base.`,
        },
      ],
    },
    {
      title: 'Examination Approach and Viva Scenarios',
      content: `In the clinical examination of a hand with a suspected flexor tendon injury, proceed systematically: introduce yourself, seek consent, expose both upper limbs to the elbow, and inspect for scars, posture, cascade, wasting and trophic changes. Demonstrate the tenodesis effect, test FDP and FDS individually in each finger and FPL in the thumb, examine sensation including two-point discrimination on both sides of each digit, test the intrinsic muscles and the median and ulnar nerves, and assess passive range of motion and joint stability. Conclude with a summary that names the tendons divided, the zone, associated injuries and the likely duration since injury.

Typical viva scenarios include:

- a 24-year-old with a glass laceration at the base of the ring finger, absent DIP and PIP flexion and numbness of the ulnar half of the digit (zone II, FDS and FDP plus ulnar digital nerve; describe repair and rehabilitation);
- a rugby player unable to flex the ring finger DIP joint after a tackle (FDP avulsion; Leddy–Packer classification and urgency);
- a carpenter presenting four months after a sutured finger laceration with a stiff, extended finger (secondary reconstruction; Boyes grading and staged surgery);
- a patient whose repair ruptured at three weeks (management of rupture);
- a machete injury to the wrist with multiple divided structures (spaghetti wrist; order of repair).

Draw the pulleys, the zones and one four-strand repair clearly, and support every recommendation with a principle.`,
    },
  ],
  keyPoints: [
    `Every palm, finger and volar wrist laceration must be examined for FDS, FDP, FPL, nerve and vascular injury before local anaesthetic is given or the wound is closed.`,
    `Flexor tendons are classified into five zones; zone II, from the A1 pulley to the FDS insertion, contains both tendons in a tight fibro-osseous sheath and remains the most demanding.`,
    `The A2 and A4 pulleys are the most important finger pulleys and the oblique pulley the most important in the thumb, but partial venting of A2 or complete venting of A4 is acceptable when the remaining pulleys are intact.`,
    `Tendons heal by intrinsic and extrinsic mechanisms; early controlled motion favours intrinsic healing and reduces adhesions.`,
    `Repair strength is roughly proportional to the number of core strands crossing the repair; four- or six-strand core repairs with a peripheral suture are the modern standard for early active motion.`,
    `Adequate core suture purchase, locking loops, slight tension across the repair and avoidance of a gap greater than about 3 mm reduce the risk of rupture.`,
    `Primary or delayed primary repair within about two weeks gives the best results; a clean wound can be closed and repaired by an experienced team the next day.`,
    `Leddy–Packer type I FDP avulsions retract into the palm with loss of vincular blood supply and must be reinserted within about 7–10 days.`,
    `WALANT allows active intraoperative testing of the repair, adjustment of tension and pulley venting, and patient education, without a tourniquet or general anaesthesia.`,
    `Early active motion protocols with a dorsal blocking splint give better range of motion than immobilisation in compliant adults; young children are usually immobilised for 3–4 weeks.`,
    `Outcome is measured by the Strickland, ASSH total active motion or Tang systems, and by patient-reported measures such as the DASH.`,
    `Secondary reconstruction depends on the Boyes grade: single-stage grafting for supple fingers with good pulleys, two-stage Hunter rod reconstruction for scarred fingers, and salvage in selected patients.`,
  ],
  examTips: [
    `Always state the zone of the tendon injury, not just the skin wound, and remember that a finger cut while flexed has its tendon injury distal to the skin laceration.`,
    `Be ready to draw the five annular and three cruciate pulleys and the thumb pulleys, and to explain which can be vented safely and why.`,
    `When asked about repair technique, quote principles first (number of strands, purchase, locking, peripheral suture, tension, gap) before naming a technique.`,
    `For a jersey finger, name the Leddy–Packer type, explain the role of the vincula and state the urgency of reinsertion for type I.`,
    `For late presentation, structure your answer around the Boyes grade, the prerequisites for reconstruction and the choice between single-stage grafting, staged reconstruction and salvage.`,
    `Discuss rehabilitation as an integral part of the treatment plan, naming at least one early active motion protocol and the splint position.`,
    `Mention resource-limited adaptations (WALANT, button pull-out suture, plaster splint, patient education with mobile phone videos) to show awareness of local practice.`,
  ],
  clinicalPearls: [
    `The resting cascade and the tenodesis effect are the most reliable signs in children and uncooperative adults; a finger that stays straight when the wrist is extended has divided flexors.`,
    `When testing FDS of the little finger, test it with the ring finger free and compare with the other hand, because the little finger FDS may be absent or linked in normal people.`,
    `Retrieve a retracted proximal tendon with a catheter passed through the sheath rather than by repeated blind grasping, which destroys the sheath and invites adhesions.`,
    `Under WALANT, ask the patient to make a full fist and extend fully before closing; if the repair gaps or catches, fix it there and then.`,
    `A repair that ruptures in the first few weeks should be re-explored quickly; early re-repair is often possible and gives reasonable results.`,
    `Do not advance FDP more than about 1 cm at reinsertion, or the patient will lose flexion in the adjacent fingers through the quadriga effect.`,
    `Do not repair the lumbrical muscle in palm injuries; suturing it may tighten it and produce a lumbrical plus finger.`,
    `In a scarred finger, a tenolysis may turn into a staged reconstruction; consent the patient for a silicone rod before starting.`,
  ],
  commonMistakes: [
    `Closing a palm or finger laceration in the emergency room without testing tendon and nerve function, leading to late presentation and the need for secondary reconstruction.`,
    `Using a two-strand repair and then prescribing an aggressive active motion protocol, increasing the risk of rupture.`,
    `Grasping and crushing the tendon surface with toothed forceps, causing adhesions.`,
    `Excessive opening or excision of the A2 and A4 pulleys, resulting in bowstringing and loss of flexion power.`,
    `Reversing the relationship of FDS and FDP at Camper's chiasma during retrieval, creating a mechanical block.`,
    `Splinting the IP joints in flexion for prolonged periods, leading to PIP flexion contractures.`,
    `Delaying reinsertion of a Leddy–Packer type I avulsion until the tendon has shortened and degenerated.`,
    `Attempting tenolysis too early, before the wound has matured and the patient has plateaued with therapy.`,
  ],
  references: [
    `Wolfe SW, Pederson WC, Kozin SH, Cohen MS, editors. Green's Operative Hand Surgery. 8th ed. Philadelphia: Elsevier; 2022.`,
    `Neligan PC, Chang J, editors. Plastic Surgery. 4th ed. Volume 6: Hand and Upper Extremity. London: Elsevier; 2018.`,
    `Kleinert HE, Verdan C. Report of the Committee on Tendon Injuries (International Federation of Societies for Surgery of the Hand). J Hand Surg Am. 1983;8(5 Pt 2):794–798.`,
    `Strickland JW. Flexor tendon injuries: I. Foundations of treatment. J Am Acad Orthop Surg. 1995;3(1):44–54.`,
    `Tang JB. Indications, methods, postoperative motion and outcome evaluation of primary flexor tendon repairs in Zone 2. J Hand Surg Eur Vol. 2007;32(2):118–129.`,
    `Leddy JP, Packer JW. Avulsion of the profundus tendon insertion in athletes. J Hand Surg Am. 1977;2(1):66–69.`,
    `Elliot D, Moiemen NS, Flemming AF, Harris SM, Foster AJ. The rupture rate of acute flexor tendon repairs mobilized by the controlled active motion regimen. J Hand Surg Br. 1994;19(5):607–612.`,
    `Lalonde DH. Wide-awake flexor tendon repair. Plast Reconstr Surg. 2009;123(2):623–625.`,
    `Savage R. In vitro studies of a new method of flexor tendon repair. J Hand Surg Br. 1985;10(2):135–141.`,
    `Boyes JH, Stark HH. Flexor-tendon grafts in the fingers and thumb: a study of factors influencing results in 1000 cases. J Bone Joint Surg Am. 1971;53(7):1332–1342.`,
    `Hunter JM, Salisbury RE. Flexor-tendon reconstruction in severely damaged hands: a two-stage procedure using a silicone-dacron reinforced gliding prosthesis prior to tendon grafting. J Bone Joint Surg Am. 1971;53(5):829–858.`,
    `Tang JB, Lalonde D, Harhaus L, Sadek AF, Moriya K, Pan ZJ. Flexor tendon repair: recent changes and current methods. J Hand Surg Eur Vol. 2022;47(1):31–39.`,
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 26-year-old trader cut his right ring finger on a broken bottle while gripping it tightly. The skin wound lies over the middle of the proximal phalanx. He cannot flex the DIP or PIP joint. At exploration with the finger extended, where is the distal tendon end most likely to be found?`,
      options: [
        `Exactly at the level of the skin wound`,
        `Proximal to the skin wound in the palm`,
        `Distal to the skin wound`,
        `Retracted into the forearm`,
        `At the level of the A1 pulley`,
      ],
      correctAnswer: 2,
      explanation: `When a finger is cut while flexed, the tendons have moved distally relative to the skin; when the finger is then extended, the distal tendon end lies distal to the skin wound and the incision must be extended distally or the joints flexed to deliver it. It lies at the wound level only if the finger was extended at injury. Proximal retraction into the palm or forearm describes the proximal, not distal, stump. The A1 pulley is proximal to the wound.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old woman has a glass laceration in the palm. With the index, middle and little fingers held in full extension, she cannot flex the PIP joint of the ring finger, but with the middle phalanx stabilised she can flex the ring finger DIP joint. What is the most likely injury?`,
      options: [
        `Isolated division of ring finger FDS`,
        `Isolated division of ring finger FDP`,
        `Division of both ring finger flexor tendons`,
        `Division of the ring finger lumbrical only`,
        `Ulnar nerve palsy affecting FDP`,
      ],
      correctAnswer: 0,
      explanation: `Holding the adjacent fingers in extension blocks the common FDP belly, isolating FDS; inability to flex the PIP joint indicates FDS division, while preserved DIP flexion confirms FDP is intact. Division of both tendons would abolish DIP flexion too. Isolated FDP injury would preserve PIP flexion in the FDS test. A lumbrical injury does not abolish PIP flexion, and an ulnar nerve palsy would weaken FDP rather than FDS.`,
    },
    {
      id: 'q3',
      question: `A 22-year-old rugby player cannot flex the DIP joint of his ring finger after grabbing an opponent's jersey 3 days ago. Ultrasound shows the FDP tendon end in the palm, and radiographs show no bony fragment. What is the most appropriate management?`,
      options: [
        `Splint and review in 6 weeks`,
        `DIP joint arthrodesis`,
        `Two-stage reconstruction with a silicone rod`,
        `Urgent reinsertion of the FDP into the distal phalanx`,
        `Physiotherapy to strengthen FDS`,
      ],
      correctAnswer: 3,
      explanation: `This is a Leddy–Packer type I avulsion: the tendon has retracted into the palm, both vincula are ruptured and the tendon has lost its blood supply. Reinsertion should be performed urgently, ideally within 7–10 days, before the tendon shortens and degenerates. Delaying for 6 weeks or using physiotherapy alone allows irreversible retraction. Arthrodesis and staged reconstruction are salvage options for late presentations, not first-line treatment in an acute case.`,
    },
    {
      id: 'q4',
      question: `A surgeon plans a zone II FDP repair followed by an early active motion protocol. Which feature of the repair is most important in determining its tensile strength?`,
      options: [
        `The colour of the suture material`,
        `The number of core suture strands crossing the repair`,
        `Closure of the tendon sheath`,
        `The use of absorbable peripheral sutures`,
        `Placing the knots outside the repair site`,
      ],
      correctAnswer: 1,
      explanation: `Repair strength is roughly proportional to the number of core strands crossing the repair, with four- or six-strand repairs being recommended for early active motion. Suture colour has no effect on strength. Sheath closure was historically advocated for nutrition but does not add strength and may constrict the repair. Absorbable peripheral sutures do not increase strength, and knot position affects gliding and bulk more than overall tensile strength.`,
    },
    {
      id: 'q5',
      question: `During zone II repair under WALANT, the patient's FDP repair catches on the distal edge of a pulley over the middle phalanx during active flexion. The A2, A3 and remaining pulleys are intact. What is the most appropriate action?`,
      options: [
        `Close the skin and rely on therapy to free the tendon`,
        `Excise the A2 pulley completely`,
        `Convert to a two-stage reconstruction`,
        `Remove the peripheral suture`,
        `Vent the A4 pulley`,
      ],
      correctAnswer: 4,
      explanation: `A4 venting is acceptable when the other pulleys, particularly A2, are intact, and relieves catching of a bulky repair over the middle phalanx. Ignoring catching risks rupture and adhesions. Excising A2 entirely is unnecessary and would risk bowstringing because A2 is not the source of the problem here. Converting to staged reconstruction is excessive for an acute repair, and removing the peripheral suture weakens the repair and increases gapping.`,
    },
    {
      id: 'q6',
      question: `A 35-year-old farmer had a zone II FDP and FDS repair 3 weeks ago. Yesterday, while lifting a bucket of water, he felt a snap and now cannot flex the DIP or PIP joint of the repaired finger. What is the most appropriate management?`,
      options: [
        `Continue the rehabilitation programme unchanged`,
        `Early surgical exploration and re-repair`,
        `Tenolysis after 3 months`,
        `DIP joint arthrodesis`,
        `Immediate two-stage reconstruction`,
      ],
      correctAnswer: 1,
      explanation: `Sudden loss of active flexion after a minor load during the weak phase of healing indicates rupture of the repair. Early exploration and re-repair often gives acceptable results if performed promptly, before the ends retract and soften. Continuing therapy unchanged ignores the rupture. Tenolysis is for adhesions with an intact tendon. Arthrodesis and staged reconstruction are reserved for situations where direct re-repair is not feasible after exploration.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old carpenter presents 5 months after a sutured ring finger laceration with absent active DIP and PIP flexion, full passive motion, supple skin, normal sensation and intact pulleys on ultrasound. What is the most appropriate reconstruction?`,
      options: [
        `Tenolysis`,
        `Direct repair of the tendon ends`,
        `Two-stage reconstruction with a silicone rod`,
        `Single-stage flexor tendon grafting`,
        `PIP joint arthrodesis`,
      ],
      correctAnswer: 3,
      explanation: `This finger is Boyes grade 1: good passive motion, supple skin, normal sensation and intact pulleys, which are the conditions for single-stage tendon grafting, for example with palmaris longus. Tenolysis is for adhered but intact tendons. Direct repair is usually impossible after 5 months because of retraction and shortening. Two-stage reconstruction is indicated when the bed is scarred or pulleys destroyed. Arthrodesis is a salvage option for a damaged finger.`,
    },
    {
      id: 'q8',
      question: `A 4-year-old child sustained a glass laceration of the palm. He will not cooperate with examination, but his middle finger remains straight when his wrist is passively extended. What is the most appropriate next step?`,
      options: [
        `Exploration of the wound under general anaesthesia`,
        `Suture the skin and review in 2 weeks`,
        `Request MRI before deciding`,
        `Splint the hand and repeat examination next week`,
        `Reassure the parents that young children rarely injure tendons`,
      ],
      correctAnswer: 0,
      explanation: `Loss of the tenodesis effect in an uncooperative child strongly suggests divided flexor tendons, and exploration under general anaesthesia is justified because a missed injury has serious consequences. Suturing the skin and delaying review risks late presentation and secondary reconstruction. MRI is expensive, often needs sedation and delays treatment. Waiting a week loses the primary repair window, and reassurance is inappropriate in the presence of a positive sign.`,
    },
    {
      id: 'q9',
      question: `Which statement about tendon healing after flexor tendon repair is most accurate?`,
      options: [
        `The repair is strongest in the first week because of the inflammatory response`,
        `Intrinsic healing is impossible in flexor tendons`,
        `Extrinsic healing reduces adhesion formation`,
        `Type I collagen predominates in the first week`,
        `Early controlled motion favours intrinsic healing and reduces adhesions`,
      ],
      correctAnswer: 4,
      explanation: `Early controlled motion promotes synovial nutrition and intrinsic healing by tenocytes and epitenon cells, reducing adhesions and improving gliding. The repair is weakest, not strongest, in the first one to three weeks, when the ends soften. Laboratory work by Manske and others demonstrated that intrinsic healing is possible. Extrinsic healing from surrounding tissues causes adhesions. Type III collagen predominates early and is later replaced by type I during remodelling.`,
    },
    {
      id: 'q10',
      question: `A 40-year-old man had an FDP reinsertion in which the tendon was advanced 2 cm. He now complains of weak grip and cannot fully flex his middle and little fingers, although these were uninjured. What is the most likely explanation?`,
      options: [
        `Lumbrical plus finger`,
        `Bowstringing of the repaired tendon`,
        `Quadriga effect`,
        `Swan-neck deformity`,
        `Complex regional pain syndrome`,
      ],
      correctAnswer: 2,
      explanation: `The middle, ring and little finger FDP tendons share a common muscle belly; advancing one FDP by more than about 1 cm means it reaches its excursion limit first, preventing full flexion of the adjacent fingers: the quadriga effect. Lumbrical plus causes paradoxical IP extension in the operated finger. Bowstringing affects the operated finger's flexion power. Swan-neck deformity follows FDS loss. CRPS presents with pain, swelling and vasomotor changes rather than a selective flexion deficit.`,
    },
    {
      id: 'q11',
      question: `A 32-year-old patient underwent a tendon graft for an old FDP injury. When attempting to flex the finger, the interphalangeal joints paradoxically extend. What is the most likely cause?`,
      options: [
        `The graft is too long`,
        `The graft is too short`,
        `The A2 pulley is incompetent`,
        `The FDS was repaired too tightly`,
        `The extensor tendon is adherent`,
      ],
      correctAnswer: 0,
      explanation: `A graft that is too long allows the FDP motor to pull on the lumbrical, which transmits force to the lateral bands and extends the interphalangeal joints: the lumbrical plus finger. A graft that is too short produces a flexion contracture and quadriga effect. Pulley incompetence causes bowstringing and weak flexion, not paradoxical extension. A tight FDS causes a PIP flexion contracture, and extensor adhesion restricts flexion without causing paradoxical extension.`,
    },
    {
      id: 'q12',
      question: `A 25-year-old man presents with a machete wound across the volar wrist. He cannot flex any finger, has numbness in the median and ulnar territories and the hand is pale with absent radial and ulnar pulses. What is the first priority at surgery after debridement?`,
      options: [
        `Repair of FDS tendons`,
        `Repair of the median nerve`,
        `Repair of the FDP tendons`,
        `Repair of the palmaris longus`,
        `Restoration of arterial flow to the hand`,
      ],
      correctAnswer: 4,
      explanation: `In a spaghetti wrist with an ischaemic hand, restoration of arterial flow takes priority after debridement and any skeletal stabilisation, because ischaemia threatens the viability of the hand. Tendon repairs (usually deep to superficial, FDP before FDS) and nerve repairs follow. Repairing tendons or nerves first prolongs ischaemia. The palmaris longus is the least functionally important structure and is often used as a graft rather than repaired first.`,
    },
    {
      id: 'q13',
      question: `In planning WALANT for a zone II flexor tendon repair in a 70 kg adult, which statement is most accurate?`,
      options: [
        `Adrenaline in the finger regularly causes digital necrosis`,
        `A tourniquet is required to obtain a dry field`,
        `Waiting about 25–30 minutes after injection improves vasoconstriction`,
        `Bupivacaine is the only acceptable local anaesthetic`,
        `General anaesthesia must be available as a standby for all cases`,
      ],
      correctAnswer: 2,
      explanation: `Waiting about 25–30 minutes after injecting lidocaine with adrenaline allows maximal vasoconstriction and a near bloodless field without a tourniquet. Modern evidence shows that adrenaline is safe in normal fingers, and phentolamine can reverse vasoconstriction if needed. The absence of a tourniquet is a defining feature of WALANT. Lidocaine with adrenaline is the usual agent, and general anaesthesia is not routinely required as a standby.`,
    },
    {
      id: 'q14',
      question: `A 45-year-old woman with long-standing rheumatoid arthritis suddenly loses active flexion of the thumb IP joint without trauma. Radiographs show a bony spur on the volar scaphoid. What is the most appropriate treatment?`,
      options: [
        `Direct end-to-end repair of FPL`,
        `Splinting and anti-inflammatory medication only`,
        `Carpal tunnel release alone`,
        `Excision of the spur with tendon transfer or bridge grafting`,
        `Immediate IP joint arthrodesis without exploration`,
      ],
      correctAnswer: 3,
      explanation: `This is a Mannerfelt lesion: attritional FPL rupture over a scaphoid spur. The frayed ends cannot be repaired directly, so treatment involves removal of the spur, synovectomy and reconstruction, for example ring finger FDS transfer to FPL or a bridge graft. Direct repair fails because of tendon attrition. Splinting does not restore flexion. Carpal tunnel release alone does not address the rupture, and arthrodesis is a later salvage option.`,
    },
    {
      id: 'q15',
      question: `A 29-year-old man had a zone II flexor repair 4 months ago. He has completed therapy, with passive flexion full but active flexion limited to half the range. The wound is mature and the skin supple. What is the most appropriate intervention?`,
      options: [
        `Single-stage tendon grafting`,
        `Flexor tenolysis`,
        `Amputation of the finger`,
        `Re-repair of the tendon`,
        `Prolonged immobilisation`,
      ],
      correctAnswer: 1,
      explanation: `A large difference between passive and active motion, with full passive range, a mature wound and a plateau after therapy, indicates adhesions limiting tendon gliding. Tenolysis is indicated, ideally under WALANT so active flexion can be confirmed intraoperatively. Grafting and re-repair are for ruptured or absent tendons. Amputation is not justified in a finger with good passive motion, and immobilisation would worsen adhesions.`,
    },
    {
      id: 'q16',
      question: `A 33-year-old woman has a laceration of FDP in zone II at the level of the A2 pulley (subzone 2C). FDS is also divided and the repair would be very bulky under the pulley. What is a widely accepted technique to improve FDP gliding?`,
      options: [
        `Repair FDS and excise FDP`,
        `Close the sheath tightly over both repairs`,
        `Use a two-strand FDP repair to reduce bulk`,
        `Excise one or both slips of FDS and repair FDP`,
        `Excise A2 and A4 completely`,
      ],
      correctAnswer: 3,
      explanation: `In the tight subzone 2C, excising one or both slips of FDS reduces bulk and improves FDP gliding, at the expense of some PIP flexion strength. FDP is more important functionally, so it should not be sacrificed. Tight sheath closure constricts the repair. A two-strand repair is too weak for early active motion. Complete excision of A2 and A4 risks bowstringing; only partial A2 or full A4 venting is accepted when other pulleys remain.`,
    },
    {
      id: 'q17',
      question: `In the thumb, which pulley is most important for preventing bowstringing of the FPL tendon?`,
      options: [
        `The A1 pulley`,
        `The oblique pulley`,
        `The A2 pulley`,
        `The variable annular pulley`,
        `The transverse carpal ligament`,
      ],
      correctAnswer: 1,
      explanation: `The oblique pulley over the proximal phalanx is the most important pulley in the thumb for preventing FPL bowstringing. A1 can be released in trigger thumb or repair without significant bowstringing if the oblique pulley is intact. The A2 pulley over the IP joint and the variable annular pulley contribute less. The transverse carpal ligament prevents bowstringing at the wrist rather than in the thumb itself.`,
    },
    {
      id: 'q18',
      question: `A 6-year-old boy had a zone II FDP and FDS repair. His parents report that he is very active and unable to follow instructions. What is the most appropriate postoperative regimen?`,
      options: [
        `Early active motion protocol starting on day one`,
        `No splint, with free use of the hand`,
        `Kleinert rubber-band traction protocol`,
        `Controlled passive motion by the parents three times daily`,
        `Immobilisation in a protective cast for about 3–4 weeks`,
      ],
      correctAnswer: 4,
      explanation: `Young children cannot comply with exercise protocols, so they are usually immobilised in an above-elbow cast or bulky dressing for about 3–4 weeks; children regain motion readily afterwards. Early active motion and rubber-band protocols require cooperation and risk rupture in a child who cannot follow instructions. Free use without a splint is dangerous. Parental passive motion is unlikely to be performed correctly and does not protect the repair.`,
    },
    {
      id: 'q19',
      question: `Using the revised Strickland formula, a patient achieves active PIP flexion of 90 degrees and active DIP flexion of 60 degrees with extension deficits of 10 degrees at the PIP and 5 degrees at the DIP. What grade is this?`,
      options: [
        `Good`,
        `Excellent`,
        `Fair`,
        `Poor`,
        `Failure`,
      ],
      correctAnswer: 0,
      explanation: `The revised Strickland formula is the sum of PIP and DIP active flexion minus extension deficits divided by 175 degrees: (90 plus 60 minus 15) divided by 175 gives 135 out of 175, or about 77%. This is graded good (70–84%). Excellent requires 85–100%, fair is 50–69% and poor is less than 50%. Failure is not a category in the Strickland system, although Tang's criteria include it.`,
    },
    {
      id: 'q20',
      question: `A 38-year-old man presents 4 months after a crush injury with a scarred finger, absent FDP and FDS function, destroyed pulleys and full passive motion after therapy. What is the most appropriate reconstruction?`,
      options: [
        `Single-stage palmaris longus graft`,
        `Direct tendon repair`,
        `Two-stage reconstruction with pulley reconstruction and a silicone rod`,
        `Tenolysis`,
        `FDP advancement and reinsertion`,
      ],
      correctAnswer: 2,
      explanation: `A scarred tendon bed with destroyed pulleys (Boyes grade 2 or worse) calls for two-stage reconstruction: pulley reconstruction and silicone rod placement, followed about three months later by tendon grafting through the pseudosheath. A single-stage graft placed in scar adheres and lacks pulley support. Direct repair is impossible after this interval. Tenolysis requires an intact tendon, and FDP advancement is only for zone I injuries with a short defect.`,
    },
    {
      id: 'q21',
      question: `Which finding at exploration of a partial flexor tendon laceration most supports repair with a core suture rather than simple trimming?`,
      options: [
        `A laceration involving 20% of the cross-section`,
        `A smooth laceration without triggering`,
        `A laceration in a patient with full active flexion`,
        `A small flap that catches on the pulley`,
        `A laceration involving about 70% of the cross-section`,
      ],
      correctAnswer: 4,
      explanation: `Common practice is to repair partial lacerations involving more than about 50–60% of the cross-section with a core and peripheral suture, as these are at risk of rupture. Lacerations of 20% can usually be trimmed or left. A smooth laceration without triggering and preserved active flexion do not by themselves indicate repair. A small catching flap is managed by trimming, not necessarily core suture repair.`,
    },
    {
      id: 'q22',
      question: `A 27-year-old man has a laceration in the palm (zone III) dividing FDS and FDP of the index finger and the lumbrical muscle. What is the most appropriate approach to the lumbrical?`,
      options: [
        `Repair it tightly to restore MCP flexion`,
        `Leave it unrepaired`,
        `Transfer it to the extensor mechanism`,
        `Excise the entire muscle belly`,
        `Repair it to the FDS tendon`,
      ],
      correctAnswer: 1,
      explanation: `In zone III injuries the lumbrical is usually not repaired, because suturing it may tighten it and produce a lumbrical plus deformity or restrict motion. Tight repair is therefore harmful. Transferring it to the extensor mechanism or to FDS is not standard and may create imbalance. Excision of the whole muscle is unnecessary and removes a functional intrinsic contribution. The FDS and FDP tendons themselves are repaired.`,
    },
    {
      id: 'q23',
      question: `A patient has a dorsal blocking splint after zone II repair. Which splint position is most appropriate in a modern early active motion protocol?`,
      options: [
        `Wrist neutral or slightly extended, MCP joints flexed, IP joints straight`,
        `Wrist fully flexed, MCP joints extended, IP joints flexed`,
        `Wrist extended 60 degrees, MCP joints extended, IP joints straight`,
        `Wrist neutral, MCP joints extended, IP joints flexed`,
        `Wrist fully flexed, MCP joints flexed, IP joints flexed`,
      ],
      correctAnswer: 0,
      explanation: `Modern protocols use a dorsal blocking splint with the wrist neutral or slightly extended (to reduce the work of flexion), the MCP joints flexed (about 50–70 degrees) and the IP joints straight to prevent flexion contracture. Full wrist flexion increases median nerve pressure and the work of flexion. MCP extension tightens the collateral ligaments and does not protect the repair. Holding the IP joints flexed promotes PIP flexion contracture.`,
    },
    {
      id: 'q24',
      question: `A 34-year-old woman has a deep thenar laceration with absent thumb IP flexion. The FPL proximal end cannot be found in the wound. Which structure is at particular risk during exploration of this zone?`,
      options: [
        `The ulnar nerve`,
        `The deep palmar arch`,
        `The anterior interosseous nerve`,
        `The recurrent motor branch of the median nerve`,
        `The superficial radial nerve`,
      ],
      correctAnswer: 3,
      explanation: `In zone T III, exploration over the thenar eminence risks the recurrent motor branch of the median nerve, which supplies the thenar muscles; injury causes loss of opposition. The ulnar nerve lies on the ulnar side of the hand. The deep palmar arch is deeper and more medial. The anterior interosseous nerve lies in the forearm, and the superficial radial nerve is on the dorsoradial wrist.`,
    },
    {
      id: 'q25',
      question: `A district hospital in Nigeria has no hand therapist, limited theatre time and frequent late presentation of flexor tendon injuries. Which single measure is most likely to improve outcomes?`,
      options: [
        `Routinely delaying all tendon repairs for 6 weeks`,
        `Repairing all tendons with two-strand sutures to save time`,
        `Teaching emergency staff to test tendon function before suturing hand wounds`,
        `Immobilising all adult repairs for 8 weeks`,
        `Referring all hand wounds abroad`,
      ],
      correctAnswer: 2,
      explanation: `Preventing missed injuries by teaching emergency and primary care staff to test FDS, FDP and FPL before suturing allows timely primary or delayed primary repair and reduces the need for secondary reconstruction. Routine delay of 6 weeks makes direct repair difficult or impossible. Two-strand repairs are weaker and risk rupture. Prolonged immobilisation causes stiffness and adhesions. Referring all wounds abroad is impractical, expensive and unnecessary for most injuries.`,
    },
  ],
};

export default article;
