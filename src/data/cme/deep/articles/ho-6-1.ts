import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Hand Injury Assessment: Systematic Examination, Emergency Recognition and First Management`,

  overview: `The hand is the instrument through which most people earn their living, feed themselves, care for their children and communicate. It is also one of the most frequently injured parts of the body. A hand injury is any wound, fracture, dislocation, burn, crush, bite, amputation or closed soft tissue injury distal to the wrist crease, and in practice the forearm flexor and extensor compartments are assessed with it because the tendons and nerves that serve the hand run through them. The defining feature of hand trauma is that small wounds hide large injuries. A 1 cm laceration in the palm can divide both flexor tendons and both digital nerves of a finger; a tiny puncture over a knuckle after a fist fight can carry mouth flora into the metacarpophalangeal joint; a pinhole from a paint gun can conceal a tract of solvent spreading along the flexor sheath into the palm. The patient often feels well, the bleeding has stopped and the waiting room is full. That is exactly the situation in which injuries are missed.

Hand injuries are among the commonest presentations to emergency departments worldwide, and they fall most heavily on young working men. Domestic knife injuries, glass, industrial and agricultural machinery, road traffic crashes, assault, falls and burns account for most of them. In Nigeria and across West Africa, published hospital series describe the same broad pattern with some local emphases: machete injuries from assault and farming, injuries from grinding machines, mills and sawmills, motorcycle and tricycle crashes, firearm injuries, and late presentation after treatment by traditional bone setters, which can end in stiffness, malunion or gangrene. Many patients are artisans, farmers, drivers, traders and craftspeople whose income depends on grip and fine pinch. Late presentation, the cost of surgery and splints, and limited access to hand therapy all make the first assessment more important, because a missed tendon or nerve injury that could have been repaired primarily may become a complex secondary reconstruction, or may never be repaired at all.

The house officer is usually the first doctor to examine the injured hand properly. You will not normally repair flexor tendons or replant fingers, but you are expected to make an accurate, documented diagnosis of every structure that is injured, to recognise the injuries that are emergencies, to give the correct first aid, antibiotics and tetanus prophylaxis, to splint the hand in a safe position and to refer to the right team at the right time. This lecture follows that sequence. It begins with the language and functional anatomy of the hand, then works through history and a systematic examination of skin, tendons, nerves, vessels, bones and joints. It describes the investigations that help and their limitations, then the specific injuries that must never be missed: fight bites and other bites, high-pressure injection, amputations, crush and compartment syndrome, fingertip and nail bed injuries, closed tendon ruptures and infection. It ends with a practical management algorithm, complications and prognosis, special groups, and practice where resources are limited. The guiding principle throughout is simple: examine every structure in every wound, write down what you found, and assume that a wound over a structure has injured it until you have proved otherwise.`,

  learningObjectives: [
    `Describe the hand and its injuries using precise, unambiguous terminology for digits, surfaces, joints and anatomical zones`,
    `Take a hand injury history that captures mechanism, time, hand dominance, occupation, contamination and factors affecting healing`,
    `Perform and document a systematic examination of skin, each flexor and extensor tendon, the median, ulnar and radial nerves, digital nerves, perfusion, bones and joints, before any local anaesthetic is given`,
    `Classify flexor and extensor tendon injuries by zone, nerve injuries by the Seddon and Sunderland systems, and open fractures by the Gustilo–Anderson system`,
    `Recognise the hand emergencies that need same-day specialist care: fight bites, high-pressure injection, devascularised digits, amputations suitable for replantation, compartment syndrome and flexor sheath infection`,
    `Request and interpret appropriate radiographs, including true lateral views of individual digits, and know when ultrasound or other imaging adds value`,
    `Provide correct initial management: haemostasis, wound toilet, digital block, tetanus and antibiotic prophylaxis, splintage in the safe position, elevation and referral`,
    `Adapt assessment and management for children, older adults, pregnant women and resource-limited settings, and counsel patients about the expected course and complications`
  ],

  sections: [
    {
      title: `Why Hand Injuries Matter: Definitions and Burden`,
      content: `Hand injuries are common, usually not life-threatening, and therefore easy to underestimate. The consequences of a missed injury are rarely death but very often permanent disability: a stiff finger that gets in the way of every grip, a numb thumb and index finger that cannot feel a needle or a coin, a clawed hand after an unrecognised ulnar nerve injury, or an amputation after an untreated infection. For a farmer, tailor, mechanic, hairdresser, surgeon or keyboard worker, these outcomes can end a livelihood.

The hand works as a unit. Grip depends on intact flexor tendons, a balanced extensor apparatus, the intrinsic muscles supplied mainly by the ulnar nerve, sensation supplied mainly by the median nerve, stable joints, supple skin and an adequate blood supply. Injury to any one link degrades the whole chain. That is why the assessment must be complete rather than focused only on the most obvious wound.`,
      subsections: [
        {
          title: `Scope of the term hand injury`,
          content: `For practical purposes, hand trauma includes:

- **Open injuries**: lacerations, punctures, bites, degloving, crush wounds, gunshot and machete wounds, with or without injury to deep structures.
- **Closed soft tissue injuries**: closed tendon ruptures (mallet finger, boutonnière deformity, avulsion of flexor digitorum profundus), ligament injuries (ulnar collateral ligament of the thumb, volar plate injuries) and closed nerve contusion.
- **Fractures and dislocations** of the phalanges, metacarpals and carpus, including open fractures.
- **Amputations**: complete or incomplete, of fingertips, digits, the thumb, or the hand at any level.
- **Special mechanisms**: high-pressure injection, crush with compartment syndrome, ring avulsion, burns (thermal, chemical, electrical) and frostbite.
- **Infection after injury**: cellulitis, abscess, septic arthritis, osteomyelitis and pyogenic flexor tenosynovitis.

Burns and established hand infections are taught in their own modules; here they are considered only as they affect the first assessment.`
        },
        {
          title: `Epidemiology and local patterns`,
          content: `Internationally, hand and wrist injuries make up a large share of all emergency department attendances for injury, and men in their second to fourth decades predominate. Common mechanisms are sharp lacerations from knives and glass, crush and machinery injuries at work, falls onto the outstretched hand, sports injuries and assaults. Children sustain crush injuries in doors and fingertip injuries; older adults sustain falls and fractures.

In Nigerian and wider West African practice, published hospital series consistently report machinery and industrial injuries (grinding mills, sawmills, metal workshops), road traffic injuries, assault including machete and broken-bottle wounds, firearm injuries, domestic burns, and complications of traditional bone setting. Patients may present late because of distance, cost, or a first visit to a patent medicine store, a chemist or a traditional practitioner. Exact rates vary between centres and should not be quoted as national figures, but the practical implications are consistent:

- Wounds are frequently contaminated and old by the time they are seen.
- Many patients are manual workers for whom loss of grip has immediate economic consequences.
- Splints, theatre time, implants and hand therapy may need to be paid for by the family, so prompt and clear counselling matters.
- Delayed presentation turns primary repairs into secondary reconstructions, so the first doctor must recognise what needs early surgery.`
        }
      ]
    },
    {
      title: `Language and Functional Anatomy of the Hand`,
      content: `You do not need to know every anatomical detail of the hand to assess it safely, but you do need a clear working map of the structures that lie under each wound and what each one does. The structures that matter most at the first assessment are the flexor tendons and their sheath, the extensor apparatus, the three major nerves and the digital nerves, the arterial supply, and the joints with their ligaments.

Ambiguous notes are a common source of error in hand surgery. Wrong-digit surgery, mistaken referral and medicolegal disputes often start with phrases such as "laceration of the fourth finger, inner side". Learn and use a standard vocabulary, and always draw a diagram.

| Term | Use | Avoid |
|---|---|---|
| Thumb, index, middle, ring, little | Name each digit | Numbering fingers 1–5 or 2nd, 3rd, 4th |
| Palmar (volar) and dorsal | Front and back surfaces | Anterior and posterior |
| Radial and ulnar | Sides of the hand and each digit | Medial and lateral, inner and outer |
| DIP, PIP, MCP joints | Finger joints, distal to proximal | Knuckle, without qualification |
| IP and MCP joints of the thumb | The thumb has only one interphalangeal joint | PIP of the thumb |
| CMC joint | Carpometacarpal joint, especially of the thumb | Base of thumb, without qualification |
| Hand dominance | Right, left or ambidextrous | Not recording it |

Medial and lateral are confusing in the hand because the forearm may be pronated or supinated; radial and ulnar never change. Each digit has a radial and an ulnar border, so the ulnar digital nerve of the index finger is the one nearer the middle finger.`,
      subsections: [
        {
          title: `Surface landmarks you should know`,
          content: `- **Skin creases**: the distal palmar crease lies roughly over the MCP joints of the ulnar three fingers; the proximal palmar crease over the MCP of the index; the finger creases lie close to the PIP and DIP joints; the distal wrist crease marks the proximal edge of the flexor retinaculum.
- **Thenar and hypothenar eminences**: the thenar muscles are supplied mainly by the recurrent motor branch of the median nerve, which arises just distal to the flexor retinaculum and is at risk in lacerations at the base of the thenar eminence.
- **Kaplan's cardinal line** and the line of the radial border of the middle finger help surgeons estimate the position of the superficial palmar arch and the motor branch; you need only know that deep wounds at the base of the thenar eminence and in the mid-palm are dangerous.
- **Anatomical snuffbox**: bounded by extensor pollicis longus on the ulnar side and abductor pollicis longus with extensor pollicis brevis on the radial side; the scaphoid lies in its floor and the radial artery crosses it.
- **Dorsal knuckles**: the extensor tendons lie directly under thin skin over the MCP joints, and the joint capsule is only millimetres deep when the fist is clenched.`
        },
        {
          title: `The normal resting cascade`,
          content: `With the hand relaxed and the palm facing up, the fingers rest in a graduated cascade of flexion that increases from the index to the little finger. This posture is produced by the resting tone of intact flexor tendons. A finger that lies straighter than its neighbours, out of the cascade, strongly suggests division of one or both of its flexor tendons. A finger that lies more flexed may have an extensor injury. Rotational deformity from a fracture shows as a finger that crosses its neighbour when the patient makes a gentle fist, with the nail plates no longer aligned. Look at the cascade before you touch the hand, and photograph it if your hospital allows clinical photography with consent.`
        },
        {
          title: `Flexor tendons and the pulley system`,
          content: `Each finger has two long flexors. **Flexor digitorum superficialis (FDS)** inserts on the middle phalanx and flexes the PIP joint. **Flexor digitorum profundus (FDP)** passes through a split in FDS (Camper's chiasm) to insert on the distal phalanx and is the only tendon that flexes the DIP joint. The thumb has a single long flexor, **flexor pollicis longus (FPL)**, which flexes the thumb IP joint.

Within the fingers the tendons run in a synovial sheath held against the bone by a series of annular (A) and cruciate (C) pulleys. The A2 pulley over the proximal phalanx and the A4 pulley over the middle phalanx are the most important mechanically; loss of them causes bowstringing and weak flexion. The sheath allows the tendons to glide but also provides a closed space in which bacteria multiply rapidly, which is why puncture wounds of the palmar finger can cause pyogenic flexor tenosynovitis.

The FDP tendons of the middle, ring and little fingers share a common muscle belly, which is why these fingers tend to flex together. This anatomical fact is the basis of the FDS test.`
        },
        {
          title: `The extensor apparatus`,
          content: `The finger extensor mechanism is a delicate, balanced system. Extensor digitorum communis, extensor indicis and extensor digiti minimi extend the MCP joints. Over the proximal phalanx the tendon divides into a central slip, which inserts on the base of the middle phalanx and extends the PIP joint, and two lateral bands, which are joined by the tendons of the lumbricals and interossei and reunite as the terminal tendon to extend the DIP joint. The intrinsic muscles flex the MCP joints and extend the IP joints.

Because the extensor tendons are thin, flat and lie just under the dorsal skin, they are injured by superficial-looking dorsal lacerations. Because the extensor apparatus is balanced, an injury at one level produces a deformity at another: division of the central slip allows the lateral bands to slip palmarwards, flexing the PIP and hyperextending the DIP (boutonnière deformity), while loss of the terminal tendon causes a drooping DIP (mallet finger) that can later lead to a swan-neck deformity. Juncturae tendinum link the extensor tendons on the dorsum of the hand, so a finger may still extend at the MCP joint weakly after its own tendon is divided proximal to the juncturae. Weak extension against resistance and pain are clues.`
        },
        {
          title: `Nerves of the hand`,
          content: `| Nerve | Key motor supply in the hand | Autonomous sensory zone | Typical injury site |
|---|---|---|---|
| Median | Thenar muscles (abductor pollicis brevis, opponens pollicis, superficial head of flexor pollicis brevis), radial two lumbricals | Palmar tip of the index finger | Wrist lacerations, carpal tunnel, thenar base |
| Ulnar | Hypothenar muscles, all interossei, ulnar two lumbricals, adductor pollicis, deep head of flexor pollicis brevis | Palmar tip of the little finger | Wrist (Guyon's canal), elbow, palm |
| Radial (superficial branch) | No hand muscles; forearm extensors are supplied proximally by the radial and posterior interosseous nerves | Dorsum of the first web space | Distal forearm radial border, humeral shaft fractures |
| Digital nerves | None; purely sensory | The radial or ulnar half of each digit pulp | Any palmar finger or palm laceration |

The common digital nerves divide in the palm into proper digital nerves that run along each side of the digit, palmar to the digital arteries. Any laceration along the side of a finger should be assumed to have injured the digital nerve and artery until the examination says otherwise.`
        },
        {
          title: `Arterial supply of the hand`,
          content: `The radial and ulnar arteries enter the hand and form two arches. The **superficial palmar arch**, mainly from the ulnar artery, lies at about the level of the distal edge of the fully abducted thumb and gives the common digital arteries. The **deep palmar arch**, mainly from the radial artery, lies more proximally on the bases of the metacarpals. In most people the arches are complete, so either artery alone can perfuse the whole hand, but incomplete arches are common enough that single-artery injuries are not always harmless. Each digit has two proper digital arteries; one is usually enough to keep the digit alive, but loss of both, or a crush that damages the veins, threatens the digit.`
        },
        {
          title: `Joints, ligaments and the safe position`,
          content: `The MCP joints of the fingers have collateral ligaments that are slack in extension and tight in flexion because of the cam shape of the metacarpal head. The PIP joints have a strong palmar plate (volar plate) that contracts if the joint is kept flexed. If a hand is immobilised with the MCP joints extended and the PIP joints flexed, these ligaments shorten and the hand becomes stiff in a useless claw-like position that is very difficult to correct.

The **safe position**, also called the position of safe immobilisation, intrinsic-plus or Edinburgh position, keeps these ligaments at their longest:

- Wrist extended about 20–30 degrees.
- MCP joints flexed 70–90 degrees.
- PIP and DIP joints fully or nearly fully extended.
- Thumb abducted away from the palm, with the first web space held open.

Unless a specialist has given different instructions for a particular repair, every injured hand that is splinted at the first visit should be splinted in this position.`
        }
      ]
    },
    {
      title: `History: What to Ask and Why`,
      content: `A good history tells you what structures are likely to be injured, how contaminated the wound is, how urgent the situation is and what the patient needs the hand for. Take it before you unwrap the dressing, and record it in a structured way.`,
      subsections: [
        {
          title: `The injury itself`,
          content: `- **Mechanism**: sharp (knife, glass, machete), crush (door, press, roller), avulsion (ring caught, rope), bite (human, dog, snake), high-pressure injection (paint, grease, hydraulic fluid), burn, firearm, fall. Mechanism predicts injury pattern far better than wound size.
- **Position of the hand at the time**: a tendon cut with the fingers flexed retracts and the skin wound lies distal or proximal to the tendon ends when the finger is later extended; a wound over a clenched fist is a fight bite until proved otherwise.
- **Time of injury**: affects contamination, the window for replantation and the urgency of exploration.
- **Environment**: farm, soil, sewage, abattoir, fish market, workshop or clean kitchen; this guides antibiotics and wound care.
- **Symptoms**: numbness or tingling in a particular distribution, inability to bend or straighten a finger, a snap or pop, a cold or pale finger, severe pain out of proportion to the wound.
- **First aid and earlier treatment**: tourniquets applied, traditional remedies, herbal or caustic applications, previous suturing, antibiotics already taken.`
        },
        {
          title: `The patient`,
          content: `- **Age and hand dominance.**
- **Occupation and hobbies**: a musician, a tailor and a bricklayer need different things from their hands, and the expected disability shapes the treatment plan and the urgency of rehabilitation.
- **Previous hand injury or deformity**, so that old deficits are not mistaken for new ones.
- **Medical history**: diabetes, peripheral vascular disease, sickle cell disease, HIV, steroid use, smoking, bleeding disorders and anticoagulants all affect healing, infection and anaesthesia.
- **Tetanus immunisation status**: in many adults in Nigeria the status is unknown or incomplete, so assume incomplete unless there is good evidence.
- **Allergies**, particularly to penicillin and local anaesthetics.
- **Fasting time**, if surgery may be needed.
- **Social circumstances**: who can help at home, whether the patient can return for review, and whether the patient can afford splints and therapy.

In children, women and vulnerable adults, consider whether the explanation fits the injury. Non-accidental injury and domestic violence can present as hand burns, bites and fractures.`
        }
      ]
    },
    {
      title: `Systematic Examination: Look, Feel, Move`,
      content: `Examine both hands, fully exposed to above the elbow, with rings and bracelets removed. Rings must come off early, before swelling makes it impossible; if the ring will not slide off with soap or lubricant, use the string (thread) technique or a ring cutter. Ensure good light, a comfortable patient and adequate analgesia. Do not inject local anaesthetic until the sensory and motor examination is complete and documented, because a blocked finger cannot be assessed and the opportunity is lost.

Work through the hand in a fixed order every time: skin and posture, perfusion, tendons, nerves, bones and joints. A fixed order makes omissions less likely when the department is busy.`,
      subsections: [
        {
          title: `Look`,
          content: `- **Wounds**: site, size, shape, direction and depth, using the standard terminology, and draw them on a hand diagram. Note skin loss, flaps, degloving and exposed tendon, bone or joint.
- **Contamination**: soil, grease, paint, glass, foreign bodies.
- **Posture**: the resting cascade, a finger out of line, a drooping fingertip, a flexed PIP joint.
- **Colour**: a pale, white or blue digit compared with its neighbours; bruising; venous congestion.
- **Swelling** and its extent, particularly tense swelling of the whole hand after crush.
- **Deformity**: angulation, shortening, rotation, dislocation.
- **Muscle wasting and old scars**, which may indicate pre-existing nerve injury.
- **Sweating**: a denervated area of skin is dry, because sympathetic fibres travel with the sensory nerves.`
        },
        {
          title: `Feel`,
          content: `- **Temperature** of each digit compared with the others.
- **Capillary refill** at the pulp or nail bed of each digit, compared with the uninjured side.
- **Pulses**: radial and ulnar at the wrist.
- **Tenderness**: localise to bone, joint line, ligament or tendon sheath; tenderness in the anatomical snuffbox, over the scaphoid tubercle or on axial compression of the thumb suggests a scaphoid fracture.
- **Sensation**, tested in detail as described in the nerve section.
- **Crepitus and abnormal mobility**, gently, if a fracture is suspected.`
        },
        {
          title: `Move`,
          content: `Test active movement first, then each tendon individually, then passive movement and joint stability. Pain limits active movement, so give simple analgesia early. Compare with the uninjured hand.

The **tenodesis test** is extremely useful in patients who cannot cooperate, such as children, intoxicated or unconscious patients. When the wrist is passively extended the fingers flex; when the wrist is passively flexed the fingers extend. A finger that fails to flex with the others on passive wrist extension has lost flexor continuity. Gentle squeezing of the forearm flexor muscle bellies also produces finger flexion if the tendons are intact.`
        }
      ]
    },
    {
      title: `Examination of the Tendons`,
      content: `Test each tendon in each digit separately. Do not accept a general instruction such as "make a fist" as evidence that the flexor tendons are intact, because FDS alone can flex the finger into the palm without a functioning FDP, and the intrinsic muscles can flex the MCP joints without either long flexor. Record the result for each tendon of each digit.

| Tendon | How to test | Normal result |
|---|---|---|
| FDP of each finger | Hold the middle phalanx so the PIP joint stays extended; ask the patient to bend the fingertip | Active DIP flexion |
| FDS of each finger | Hold all the other fingers fully extended; ask the patient to bend the tested finger | Active PIP flexion with a floppy DIP |
| FPL | Stabilise the thumb proximal phalanx; ask the patient to bend the thumb tip | Active thumb IP flexion |
| Extensor digitorum to each finger | Hand flat on the table; ask the patient to lift each finger at the MCP joint against light resistance | Active MCP extension |
| Central slip | Elson test: PIP flexed 90 degrees over the table edge; ask the patient to extend the middle phalanx against resistance | Firm PIP extension with a floppy DIP |
| Terminal extensor tendon | Ask the patient to straighten the fingertip | Full active DIP extension |
| EPL | Hand flat on the table; ask the patient to lift the thumb off the table | Thumb rises above the plane of the palm |
| APL and EPB | Ask the patient to abduct and extend the thumb against resistance | Tendons palpable at the snuffbox borders |
| Wrist flexors and extensors | Resisted wrist flexion and extension; palpate FCR, FCU, ECRL, ECRB and ECU | Tendons palpable and movement strong |`,
      subsections: [
        {
          title: `Pitfalls in tendon testing`,
          content: `- **FDS to the little finger** is absent or functionally linked to the ring finger in a proportion of normal people. Test the little finger with the ring finger also allowed to flex, and always compare with the other hand.
- **The index finger FDS test** can be misleading because the index FDP has an independent muscle belly. A useful supplementary test is pulp-to-pulp pinch between the index and thumb: with FDS intact the patient can pinch with the PIP joint flexed and the DIP joint extended or slightly hyperextended; if FDS is divided, the patient can only pinch by flexing the DIP joint strongly with FDP (a tip pinch).
- **Partial tendon division** (for example 50–90 percent of the tendon width) still produces full movement. Clues are pain on resisted movement, weakness compared with the other side, and a catching or triggering sensation. A partial tear can rupture later if left unrecognised, so any wound over a tendon with pain on resisted movement should be explored.
- **Juncturae tendinum** can produce weak MCP extension even when an extensor tendon is divided proximal to them on the dorsum of the hand.
- **Thumb IP extension** can be produced weakly by the thenar intrinsics even when EPL is divided, which is why lifting the thumb off the table (retropulsion) is the specific test.
- **Pain** can mimic tendon loss; if in doubt, repeat the examination after analgesia, and explore if uncertain.`
        },
        {
          title: `Flexor tendon zones`,
          content: `Flexor tendon injuries are described by zones (after Verdan and the Kleinert committee). The zone determines the technical difficulty and prognosis of repair.

| Zone | Anatomical extent | Important features |
|---|---|---|
| I | Distal to the FDS insertion on the middle phalanx | Only FDP present; includes FDP avulsion from bone |
| II | From the A1 pulley at the distal palmar crease to the FDS insertion | Both tendons inside a tight sheath; historically called no man's land; adhesions common |
| III | Palm, from the distal edge of the carpal tunnel to the A1 pulley | Lumbrical origins; associated digital nerve and arch injuries |
| IV | Within the carpal tunnel | Nine tendons and the median nerve together; often multiple injuries |
| V | Forearm, proximal to the carpal tunnel | Spaghetti wrist: multiple tendons, median and ulnar nerves and arteries |
| Thumb TI | Distal to the thumb IP joint | FPL insertion |
| Thumb TII | From the A1 pulley to the thumb IP joint | FPL in its sheath |
| Thumb TIII | Thenar eminence | Close to the recurrent motor branch of the median nerve |

When a tendon is cut with the finger flexed, the distal tendon end moves distally when the finger is extended, so the tendon injury may lie well away from the skin wound. In zone I and II injuries the proximal end of FDP may retract into the palm, where its blood supply is reduced and its sheath collapses, which is one reason flexor tendon injuries are treated as urgent.`
        },
        {
          title: `Extensor tendon zones`,
          content: `Extensor zones are numbered from distal to proximal. Odd numbers lie over joints, even numbers over bones.

| Zone | Level in the finger | Level in the thumb | Typical injury |
|---|---|---|---|
| I | DIP joint | IP joint | Mallet finger, open or closed |
| II | Middle phalanx | Proximal phalanx | Partial lacerations |
| III | PIP joint | MCP joint | Central slip injury, boutonnière deformity |
| IV | Proximal phalanx | Metacarpal | Broad flat tendon; partial lacerations |
| V | MCP joint | CMC joint | Fight bite; sagittal band rupture |
| VI | Metacarpal | Not applicable | Laceration on the dorsum of the hand |
| VII | Wrist, under the extensor retinaculum | Wrist | Tendon adhesions under the retinaculum |
| VIII | Distal forearm | Distal forearm | Musculotendinous junction injuries |

Some systems add a zone IX for the proximal forearm muscle bellies. Simple extensor lacerations in zones VI–VIII are sometimes repaired in the emergency setting by trained staff, but in most teaching hospitals all tendon repairs are done by the plastic or hand surgery team, and you should follow local policy.`
        }
      ]
    },
    {
      title: `Examination of the Nerves`,
      content: `Nerve injuries are among the most frequently missed hand injuries, partly because the patient may not notice numbness in a painful, bleeding finger and partly because the examination is done hurriedly or after local anaesthetic. Examine sensation in the autonomous zone of each major nerve and on the radial and ulnar sides of each digit, then examine the key motor functions. Always compare with the other hand.`,
      subsections: [
        {
          title: `Testing sensation`,
          content: `- **Light touch**: ask the patient whether the radial and ulnar sides of each finger pulp feel the same as the corresponding side of the uninjured finger. Subjective altered sensation (it feels different, dull or tingling) is significant and should be recorded.
- **Two-point discrimination** with a paperclip bent into two points, or a commercial discriminator, applied along the long axis of the digit without blanching the skin. Normal static two-point discrimination at the fingertip is about 6 mm or less; values well above the uninjured side suggest nerve injury. It requires a cooperative patient.
- **Sweating and the plastic pen test**: a smooth plastic pen slides easily over denervated, dry skin but drags on normal, slightly moist skin.
- **Wrinkle test**: immersing the hand in warm water for several minutes makes innervated pulp skin wrinkle; denervated pulp stays smooth. This is useful in young children and uncooperative patients.

Digital nerves lie palmar and slightly lateral to the flexor sheath, so a palmar or side wound that is deep enough to reach the sheath has very probably reached the nerve. If sensation is abnormal in the distribution of a digital nerve after a laceration, assume division and refer for exploration and repair under magnification.`
        },
        {
          title: `Testing motor function`,
          content: `| Nerve | Test | Sign of injury |
|---|---|---|
| Median (motor branch) | Palm up, ask the patient to raise the thumb towards the ceiling against resistance; palpate abductor pollicis brevis | Weak or absent palmar abduction; thenar wasting later |
| Median (anterior interosseous branch, forearm) | Ask the patient to make an OK sign | Pinch with straight thumb IP and index DIP joints |
| Ulnar | Spread the fingers against resistance; palpate the first dorsal interosseous | Weak abduction; Froment's sign; clawing of ring and little fingers later |
| Ulnar (adductor pollicis) | Froment's test: grip paper between thumb and the side of the index finger while the examiner pulls | Thumb IP flexes as FPL compensates for weak adductor |
| Radial and posterior interosseous | Extend the wrist and fingers at the MCP joints | Wrist drop or finger drop; sensory loss in the first dorsal web space with radial nerve injury |

A convenient bedside screen is: thumb up to the ceiling (median), fingers spread (ulnar), wrist and fingers up (radial), with sensation at the index pulp, little finger pulp and first dorsal web space. This screen is never a substitute for examining each digital nerve after a finger laceration.`
        },
        {
          title: `Classification of nerve injury`,
          content: `| Seddon | Sunderland | Pathology | Prognosis |
|---|---|---|---|
| Neurapraxia | First degree | Conduction block; axons intact | Full recovery within days to weeks |
| Axonotmesis | Second degree | Axons divided; endoneurium intact | Good recovery at about 1 mm per day |
| Axonotmesis | Third degree | Axons and endoneurium disrupted; perineurium intact | Incomplete recovery, with mismatched regeneration |
| Axonotmesis | Fourth degree | Only the epineurium intact (neuroma in continuity) | Poor without surgery |
| Neurotmesis | Fifth degree | Complete transection | No recovery without repair |

In an open wound with a sensory or motor deficit in the distribution of a nerve that passes under the wound, the working assumption is neurotmesis, and the nerve should be explored. Closed injuries, such as a nerve deficit after a fracture or contusion, are more often neurapraxia or axonotmesis and are usually observed, with documented serial examinations. Mackinnon later added a sixth degree for mixed injuries, which you only need to recognise.`
        }
      ]
    },
    {
      title: `Vascular Assessment and Control of Bleeding`,
      content: `A devascularised digit or hand is a surgical emergency. Warm ischaemia of muscle-containing parts such as the hand and forearm is tolerated for only a few hours, whereas a digit, which contains no muscle, tolerates ischaemia longer, especially if cooled. Assess perfusion early, before the patient is moved or the hand is bandaged, and reassess after any manipulation or splinting.`,
      subsections: [
        {
          title: `Assessing perfusion`,
          content: `- **Colour**: a perfused digit is pink; a white, pale or waxy digit suggests arterial insufficiency; a blue, purple, congested digit with rapid capillary refill and dark bleeding from a pinprick suggests venous congestion.
- **Capillary refill**: normally about 2 seconds or less at the pulp or nail bed; compare with neighbouring digits. Very brisk refill with a dusky colour also indicates venous congestion.
- **Temperature**: compare with the other digits using the back of your hand.
- **Turgor**: a perfused pulp is plump; an ischaemic pulp is flat and wrinkled.
- **Pinprick bleeding** with a fine needle: bright red bleeding in a few seconds means arterial inflow is present; no bleeding suggests no inflow; dark, rapid bleeding suggests congestion.
- **Handheld Doppler**, if available, over the digital arteries on each side of the digit and over the palmar arch.
- **Pulse oximetry** on the finger provides a useful trend but does not distinguish a partial deficit well.`
        },
        {
          title: `Allen's test and its uses`,
          content: `Allen's test assesses the contribution of the radial and ulnar arteries to the hand. Ask the patient to make a tight fist several times; compress both the radial and ulnar arteries at the wrist; ask the patient to open the now blanched hand; release one artery and watch the time taken for colour to return. Repeat for the other artery. Colour returning within about 5–7 seconds (some authors accept up to 10 seconds) suggests that the released artery can perfuse the hand through the palmar arches. A digital Allen's test can be done in the same way on the two digital arteries of a finger.

In trauma, Allen's test helps decide whether a divided radial or ulnar artery has left the hand dependent on a single vessel. It is also used before radial artery cannulation or harvest. Its interpretation is subjective and it is unreliable in a cold, shocked or uncooperative patient; Doppler assessment is more objective where available.`
        },
        {
          title: `Stopping bleeding safely`,
          content: `Most bleeding from hand wounds stops with firm direct pressure and elevation. The steps are:

1. Elevate the limb above the level of the heart.
2. Apply firm direct pressure with gauze over the wound for at least 10 minutes, timed by the clock, without repeatedly lifting it to look.
3. If bleeding continues, apply a pressure dressing and continue elevation.
4. For severe bleeding that cannot be controlled, a pneumatic tourniquet or blood pressure cuff on the upper arm inflated above systolic pressure is acceptable as a temporary measure, with the time of application recorded; it must be released or the patient taken to theatre promptly, generally well within 2 hours.

Never blindly apply artery forceps or tie bleeding points deep in a hand wound in the emergency department. The digital nerves run immediately beside the digital arteries, and blind clamping crushes them and turns a repairable injury into one that cannot be repaired. Do not apply narrow tourniquets such as rubber bands or string around a finger and leave them, and never leave a finger tourniquet on after a procedure. Brisk arterial bleeding from a wrist or palm wound is an indication for urgent exploration in theatre.`
        }
      ]
    },
    {
      title: `Bones, Joints and Ligaments`,
      content: `Fractures and dislocations of the hand are common and most can be treated without surgery, but a minority need early reduction or fixation, and the cost of missing them is stiffness, deformity and weak grip. Examine for local tenderness, swelling, deformity, rotation and stability, and request appropriate radiographs.`,
      subsections: [
        {
          title: `Clinical signs of significant fractures`,
          content: `- **Rotational malalignment**: ask the patient to flex the fingers gently into the palm. Normally all fingertips point towards the scaphoid tubercle and do not overlap. A finger that crosses over its neighbour (scissoring) indicates rotational malunion risk and usually needs reduction and often fixation. Rotation is easily missed on radiographs, so this is a clinical sign.
- **Shortening and loss of knuckle prominence**, as in a fracture of the neck of the fifth metacarpal (the boxer's fracture).
- **Angulation**: some palmar angulation of the fifth metacarpal neck is tolerated, much less in the index and middle metacarpals because their CMC joints are stiff.
- **Joint deformity and incongruity**: dislocations of the PIP joint are common in ball sports and are often reduced on the field; they still need radiographs to exclude an associated fracture of the base of the middle phalanx.
- **Scaphoid fracture**: tenderness in the anatomical snuffbox, over the scaphoid tubercle and on telescoping the thumb after a fall on the outstretched hand. Initial radiographs may be normal.
- **Thumb ulnar collateral ligament injury** (skier's or gamekeeper's thumb): tenderness and laxity on radial stress of the thumb MCP joint after a fall onto an abducted thumb. A displaced complete rupture (Stener lesion) usually needs surgery.`
        },
        {
          title: `Open fractures of the hand`,
          content: `An open fracture is one in which the fracture communicates with a wound. In the hand this includes fractures of the distal phalanx with a nail bed laceration, the tuft fracture under a crushed fingertip, and fractures beneath machinery and machete wounds. The Gustilo–Anderson classification, developed for long bones, is often applied:

| Type | Description |
|---|---|
| I | Wound under 1 cm, clean, low energy |
| II | Wound 1–10 cm, moderate soft tissue damage, without extensive stripping |
| IIIA | Extensive soft tissue injury, but adequate soft tissue cover of bone |
| IIIB | Extensive soft tissue loss with periosteal stripping; needs flap cover |
| IIIC | Associated arterial injury requiring repair |

The original 1976 paper described types I–III; the subdivision of type III into A, B and C was added by Gustilo, Mendoza and Williams in 1984. High-energy injuries, farmyard or heavily contaminated wounds and segmental fractures are graded as type III whatever the size of the skin wound, and the final grade is assigned after surgical debridement, not in the emergency department. The system was designed for long bones and its use in the hand is an approximation.

Open hand fractures need wound toilet, a photograph and sterile saline-soaked dressing, splintage, tetanus prophylaxis and intravenous antibiotics as early as possible, followed by surgical debridement and stabilisation. Simple distal phalanx fractures with nail bed injury are often managed in a minor procedures setting by the plastic surgery team with good results; the evidence that routine antibiotics add benefit to good wound care in these simple fingertip open fractures is weak, and practice varies.`
        },
        {
          title: `Dislocations`,
          content: `Simple dorsal dislocations of the PIP and DIP joints can often be reduced under digital block by gentle longitudinal traction and pressure on the base of the dislocated phalanx, followed by checking stability through a full range of movement and obtaining post-reduction radiographs. Reduce only if you are trained to do so and local policy allows it. Do not attempt reduction if there is an open wound over the joint, an associated fracture, or if the joint cannot be reduced with one or two gentle attempts; complex MCP dislocations, in which the metacarpal head is trapped by the palmar plate and soft tissues, are classically irreducible by closed means and are made worse by forceful manipulation. Always document neurovascular status before and after any reduction.`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Hand injury assessment is primarily clinical. Investigations confirm fractures, locate foreign bodies, define vascular injury and prepare the patient for surgery. No investigation can rule out a tendon or nerve injury in an open wound; that is done by clinical examination and, when in doubt, by surgical exploration.`,
      subsections: [
        {
          title: `Plain radiographs`,
          content: `Request radiographs for any suspected fracture, dislocation, crush, bite over a joint, foreign body (glass, metal, stone) or gunshot wound. Request the right views:

- **Hand**: posteroanterior and oblique views; add a lateral view for metacarpal and carpal injuries.
- **Individual finger**: posteroanterior and a true lateral view of that finger, with the other fingers out of the way. A lateral of the whole hand superimposes the fingers and hides PIP joint fracture-dislocations.
- **Thumb**: true anteroposterior and lateral views of the thumb.
- **Scaphoid**: dedicated scaphoid series, usually four views.
- **Wrist**: posteroanterior and lateral, looking at the carpal alignment.

Interpret radiographs systematically: alignment, joint congruity, fracture lines, avulsion fragments at tendon or ligament insertions, soft tissue swelling and radio-opaque foreign bodies. Most glass is visible on plain radiographs; wood, thorns and plastic usually are not. A fight bite radiograph may show a tooth fragment, a fracture of the metacarpal head or air in the joint. A small fragment at the base of the distal phalanx dorsally indicates a bony mallet injury; at the palmar base it may indicate FDP avulsion.`
        },
        {
          title: `Other imaging and tests`,
          content: `| Investigation | Main uses in hand trauma | Limitations |
|---|---|---|
| Ultrasound | Radiolucent foreign bodies, closed tendon ruptures, collections, vessel patency with Doppler | Operator dependent; may not be available out of hours |
| Handheld Doppler | Digital and palmar arch flow at the bedside | Detects flow, not its adequacy |
| CT scan | Complex carpal and intra-articular fractures, gunshot wounds | Radiation; rarely needed acutely |
| CT or conventional angiography | Suspected major arterial injury in the forearm or proximal hand, multilevel injury | Should not delay surgery for an obviously ischaemic hand |
| MRI | Occult scaphoid fracture, ligament injuries | Costly; seldom available urgently |
| Full blood count, group and save | Major injuries, amputations, anticipated surgery | Not needed for simple wounds |
| Random blood glucose | Diabetic patients and all infected wounds | Uncontrolled glucose worsens infection |
| Wound swab | Established infection before antibiotics if feasible | Swabbing a fresh, clean wound is of little value |
| HIV and hepatitis B screening, with consent | Human bites, needle injuries to staff, before surgery per local policy | Requires counselling and consent |

A scaphoid fracture not visible on the initial radiographs should be managed clinically as a fracture if the signs are present, with immobilisation and either repeat radiographs at about two weeks or early MRI or CT, depending on local protocol.`
        }
      ]
    },
    {
      title: `Hand Injuries That Must Not Be Missed`,
      content: `Some hand injuries look trivial but carry a high risk of infection, loss of function or loss of the digit. Each of these should trigger same-day senior or specialist review.`,
      subsections: [
        {
          title: `Fight bite (clenched fist injury)`,
          content: `A punch to the mouth drives a tooth through the skin over the MCP joint, usually of the middle, ring or little finger. With the fist clenched, the extensor tendon and joint capsule lie directly under the skin; when the fingers are later straightened, the tendon wound slides proximally and the skin wound lies over intact-looking tendon, sealing bacteria inside the joint. Oral flora, including streptococci, Staphylococcus aureus, anaerobes and Eikenella corrodens, cause rapid septic arthritis, osteomyelitis and tendon destruction.

The patient may deny fighting or delay presentation for a day or two. Any wound over the dorsum of an MCP joint is a fight bite until proved otherwise. Management:

- Examine the extensor tendon with the fist clenched, and look into the wound only if it is safe to do so.
- Radiograph to look for fracture, tooth fragments and air in the joint.
- Give tetanus prophylaxis and antibiotics active against oral flora; co-amoxiclav is widely used, for example 1.2 g intravenously every 8 hours for established infection or oral 625 mg every 8 hours for early prophylaxis in uninfected wounds, subject to local guidance and allergy.
- Refer for surgical exploration and washout of the joint in theatre; most of these patients need admission.
- Do not close the wound primarily.`
        },
        {
          title: `Other bites`,
          content: `Dog bites cause crush and puncture wounds; cat bites, though less common in Nigeria, cause deep punctures that frequently infect, including with Pasteurella. Human bites elsewhere on the hand carry the same flora as fight bites. All bites need thorough irrigation, debridement of devitalised tissue, assessment of underlying structures, tetanus prophylaxis, consideration of antibiotic prophylaxis (generally recommended for hand bites) and assessment of rabies risk for animal bites according to national guidance, which includes immediate thorough washing of the wound with soap and water for about 15 minutes.

Rabies is endemic in Nigeria and dogs are the main source, so every dog bite needs a documented rabies risk assessment. The WHO exposure categories guide post-exposure prophylaxis:

| WHO category | Type of exposure | Post-exposure prophylaxis |
|---|---|---|
| I | Touching or feeding the animal, licks on intact skin | None; wash the area |
| II | Nibbling of uncovered skin, minor scratches or abrasions without bleeding | Wound washing and rabies vaccine |
| III | One or more transdermal bites or scratches, licks on broken skin, saliva on mucous membranes | Wound washing, rabies vaccine and rabies immunoglobulin infiltrated into and around the wound |

Most dog bites to the hand that break the skin are category III. Vaccine schedules and immunoglobulin availability vary, so follow the national protocol and involve the infectious diseases or public health team. Snake bites to the hand cause swelling that can mimic or cause compartment syndrome and are managed under the snakebite protocol, with antivenom where indicated; fasciotomy should be reserved for confirmed compartment syndrome.`
        },
        {
          title: `High-pressure injection injury`,
          content: `Grease guns, paint sprayers, hydraulic lines and fuel injectors can inject material through a tiny entry wound, often in the non-dominant index finger or palm. The material tracks along tendon sheaths and fascial planes. Initially the finger may look almost normal, with a small puncture and modest swelling; within hours it becomes painful, swollen, pale and tense. Paint and solvents cause intense chemical inflammation and necrosis; grease causes a foreign body reaction and fibrosis.

This is a surgical emergency. The outcome depends on the material, the pressure, the site and above all the time to surgical debridement; delayed treatment carries a substantial amputation rate. Management is elevation, analgesia, tetanus prophylaxis, antibiotics, radiographs (some paints are radio-opaque) and immediate referral for urgent surgical decompression and debridement. Avoid a digital block, which adds volume and pressure to an already tense digit, and do not apply ice or send the patient home with review the next day.`
        },
        {
          title: `Amputations and replantation`,
          content: `Replantation is performed in specialist microsurgical centres and depends on equipment, expertise and the condition of the part. Generally favourable indications include amputation of the thumb, multiple digits, the hand at the palm or wrist, any amputation in a child, and single-digit amputations distal to the FDS insertion. Relative contraindications include severe crush or avulsion with segmental damage, single-finger amputations proximal to the FDS insertion in adults (especially through zone II), prolonged warm ischaemia, severe contamination and serious associated injuries or illness. The decision belongs to the specialist, so refer early and do not promise the patient replantation.

Care of the amputated part:

1. Gently rinse off gross contamination with saline; do not scrub.
2. Wrap the part in gauze moistened with saline.
3. Place it in a sealed plastic bag.
4. Place the bag in a container of ice and water.
5. Never put the part directly on ice or in ice water, and never freeze it.
6. Label it with the patient's details and the time of injury.

Care of the stump: control bleeding with pressure and elevation, apply a moist saline dressing, splint, and give analgesia, tetanus prophylaxis and intravenous antibiotics. For an incomplete amputation, do not divide any remaining skin bridge, which may carry veins; splint the part in alignment and keep it cool.`
        },
        {
          title: `Crush injury and compartment syndrome`,
          content: `The hand has several muscle compartments: the thenar, hypothenar, adductor pollicis, and four dorsal and three palmar interosseous compartments. After crush injury, prolonged compression, burns, reperfusion or tight dressings, pressure in these closed spaces can rise until muscle perfusion fails. Features are severe pain out of proportion to the injury, a tense swollen hand, pain on passive stretch of the intrinsic muscles (passively abducting and adducting the fingers with the MCP joints extended and the PIP joints flexed), and a hand that rests with the MCP joints extended and the IP joints slightly flexed. Pulses and capillary refill are often normal until late. Remove all circumferential dressings, keep the hand at heart level rather than high elevation if compartment syndrome is suspected, and call the surgical team at once for decompression. In crush injuries also look for rhabdomyolysis.`
        },
        {
          title: `Fingertip and nail bed injuries`,
          content: `Fingertip injuries are the commonest hand injuries in children and very common in adults. Describe the level and the angle of tissue loss (transverse, palmar oblique or dorsal oblique), whether bone is exposed, and whether the nail bed and germinal matrix are injured. A painful subungual haematoma with an intact nail plate and intact nail folds can usually be treated by trephining alone, whatever its size; the older rule that a haematoma over half the nail demands nail removal and nail bed repair is not supported by more recent studies, although practice still varies. A large haematoma may accompany a distal phalanx fracture, so radiograph the finger. Nail removal and nail bed repair are needed when the nail plate is avulsed or broken or the nail folds are disrupted. Small pulp losses without exposed bone in children and many adults heal remarkably well by secondary intention with simple dressings. Exposed bone, nail bed lacerations, avulsed nails and significant pulp loss should be referred for repair, which may involve nail bed repair, terminalisation or local flap cover.`
        },
        {
          title: `Closed tendon injuries`,
          content: `- **Mallet finger**: a fingertip that droops after a blow to the extended finger. The patient cannot actively extend the DIP joint but it can be passively straightened. Treat with a mallet splint holding the DIP joint in extension (not hyperextension) continuously, typically for about 6–8 weeks, with the PIP joint free, and radiograph to look for a bony fragment or subluxation.
- **Central slip rupture**: a painful, swollen PIP joint after a forced flexion injury, with a weak Elson test. If missed it becomes a fixed boutonnière deformity over the following weeks. Splint the PIP joint in extension with the DIP free and refer.
- **FDP avulsion** (jersey finger): the patient, often a footballer or a person grabbing clothing, cannot flex the DIP joint, most often of the ring finger. The tendon may retract into the palm and lose its blood supply. This needs urgent referral; when the tendon has retracted into the palm, repair is generally advised within about 7–10 days, before the tendon shortens and degenerates.
- **Sagittal band rupture**: the extensor tendon subluxes off the MCP joint into the valley between the metacarpal heads on flexion, causing pain and an extension lag at the MCP joint.`
        },
        {
          title: `Early infection after hand injury`,
          content: `Pyogenic flexor tenosynovitis follows a puncture wound to the palmar finger and is recognised by **Kanavel's four signs**: the finger held in slight flexion, fusiform (sausage-like) swelling of the whole digit, tenderness along the flexor sheath, and pain on passive extension, which is often the most sensitive sign. It is a surgical emergency needing intravenous antibiotics and usually surgical drainage and sheath irrigation; untreated, the tendon necroses and infection spreads to the palm. Septic arthritis, deep palmar space infections and pulp space infections (felon) also need urgent surgical review.`
        }
      ]
    },
    {
      title: `Initial Management in the Emergency Department`,
      content: `Once the assessment is complete and documented, the first management of most hand injuries follows the same sequence. It aims to stop bleeding, prevent infection, protect injured structures from further harm, relieve pain and swelling, and deliver the patient to definitive care in good condition.`,
      subsections: [
        {
          title: `An algorithm for the injured hand`,
          content: `1. Primary survey and resuscitation first in multiply injured patients; a dramatic hand injury must not distract from airway, breathing, circulation and head injury.
2. Control bleeding with elevation and direct pressure; no blind clamping.
3. Remove rings and constrictive jewellery.
4. Give analgesia.
5. Take the history and examine the skin, perfusion, every tendon, every nerve, bones and joints before any local anaesthetic; document with a diagram and, if permitted, a photograph.
6. Request radiographs where indicated.
7. Decide whether this is an emergency needing immediate specialist referral: an ischaemic digit or hand, an amputation, high-pressure injection, compartment syndrome, a fight bite, flexor sheath infection, uncontrolled bleeding or a grossly contaminated open fracture.
8. Give tetanus prophylaxis and antibiotics where indicated.
9. Clean and irrigate the wound, remove obvious foreign material, and cover with a moist saline dressing.
10. Close simple wounds with no deep structure injury if appropriate; leave bites, contaminated and old wounds for delayed closure.
11. Splint in the safe position unless instructed otherwise, and elevate.
12. Refer to the plastic or hand surgery team with a clear, complete summary; arrange admission, theatre or a clinic appointment according to their advice.
13. Give written advice on elevation, wound care, warning signs of infection and when to return.`
        },
        {
          title: `Local anaesthesia for the hand`,
          content: `After the examination is documented, a digital nerve block provides excellent anaesthesia for wound cleaning and simple procedures on the finger. Common techniques are the traditional dorsal two-injection block at the base of the finger, the single subcutaneous palmar injection at the base of the digit, and the transthecal block. Typical volumes are 2–3 mL of 1 percent lidocaine on each side of the digit for a dorsal block, keeping the total within the maximum safe dose.

| Agent | Usual maximum dose | Onset and duration |
|---|---|---|
| Lidocaine plain | 3 mg/kg (commonly capped at 200 mg in adults) | Rapid onset; 1–2 hours |
| Lidocaine with adrenaline | 7 mg/kg (commonly capped at 500 mg in adults) | Rapid onset; longer duration |
| Bupivacaine plain | 2 mg/kg (commonly capped at 150 mg in adults) | Slower onset; several hours |

Quoted maximum doses differ between formularies; some sources give 4.5 mg/kg (up to 300 mg) for plain lidocaine. Use the figure in your hospital formulary and remember that 1 percent lidocaine contains 10 mg per mL, so a 70 kg adult reaches 3 mg/kg of plain lidocaine at 21 mL.

The old teaching that adrenaline must never be used in fingers has been overturned by large prospective series; dilute adrenaline (1:100,000 or weaker) in lidocaine is now widely used in healthy digits and underpins wide-awake local anaesthesia no tourniquet (WALANT) surgery. Phentolamine reverses adrenaline vasoconstriction if a digit remains white. Many hospitals still prefer plain lidocaine for digital blocks in the emergency department, and caution is advised in patients with peripheral vascular disease or vasospastic disorders; follow local guidance. Never inject into an already ischaemic or injected (high-pressure) digit, and never use a finger tourniquet that may be forgotten.`
        },
        {
          title: `Wound care and closure`,
          content: `- Irrigate generously with clean saline or potable tap water; the volume and pressure of irrigation matter more than antiseptic additives. Strong antiseptics such as concentrated hydrogen peroxide or undiluted povidone iodine should not be poured into deep wounds.
- Remove obvious foreign material and devitalised fragments of skin, but do not debride viable tissue or explore deeply in the emergency department.
- Clean, simple lacerations with no deep structure injury, seen early, can be closed with interrupted non-absorbable sutures such as 4/0 or 5/0 nylon, or absorbable sutures in children. Do not close under tension, and avoid closing wounds over a suspected tendon or nerve injury before specialist review.
- Leave bites, crush wounds, heavily contaminated wounds and wounds presenting late open or loosely approximated, dressed and reviewed.
- Apply a non-adherent dressing, light padding and a splint. Avoid circumferential tight bandages around individual fingers.`
        },
        {
          title: `Tetanus and antibiotic prophylaxis`,
          content: `Tetanus remains a real risk in Nigeria, where many adults are not fully immunised. Every open hand wound needs an assessment of tetanus risk:

- Give a tetanus toxoid-containing vaccine to patients whose immunisation is incomplete, unknown or not recently boosted, according to national schedules.
- For tetanus-prone wounds (contaminated with soil or manure, puncture wounds, bites, devitalised tissue, wounds more than about 6 hours old) in patients without a reliable complete immunisation history, also give human tetanus immunoglobulin, commonly 250 IU intramuscularly, increased to 500 IU when the wound is heavily contaminated or more than 24 hours old, at a different site from the vaccine.

A widely used decision scheme, based on United States recommendations, is shown below; WHO and UK schedules differ in detail (for example in how many lifetime doses count as complete), so follow the national guidance.

| Previous toxoid doses | Clean minor wound | Tetanus-prone wound |
|---|---|---|
| Unknown or fewer than three | Vaccine | Vaccine and immunoglobulin |
| Three or more, last within 5 years | Nothing | Nothing |
| Three or more, last 5–10 years ago | Nothing | Vaccine |
| Three or more, last over 10 years ago | Vaccine | Vaccine |
 Equine antitoxin is used where human immunoglobulin is unavailable, with precautions for anaphylaxis.

Antibiotics are not routinely needed for clean, simple, recently sutured lacerations. They are indicated for bites, open fractures, crush and heavily contaminated wounds, injuries in immunocompromised or diabetic patients, and late presentations. Co-amoxiclav is a common first choice for bites; a first-generation cephalosporin such as cefazolin, or co-amoxiclav, is often used for open hand fractures, given intravenously as soon as possible. Guidelines and local antibiograms differ, and penicillin allergy requires alternatives such as clindamycin with or without another agent; follow the hospital policy.`
        },
        {
          title: `Splintage, elevation and referral`,
          content: `A plaster of Paris palmar or dorsal slab, or a thermoplastic splint, applied in the safe position protects repaired or injured structures, relieves pain and prevents contracture. Pad well, leave the uninjured fingers free if they do not need immobilisation, and check perfusion afterwards. Elevate the hand in a high sling or on pillows above heart level to reduce swelling, except where compartment syndrome is suspected. Encourage movement of the shoulder and elbow to prevent stiffness.

A good referral states: age, dominance and occupation; mechanism and time of injury; findings for each tendon, nerve and vessel; radiograph results; tetanus and antibiotic status; what has been done; and what you are asking for. For example: "A 28-year-old right-handed tailor with a glass laceration across the palmar base of the left ring finger 3 hours ago; ring FDP and FDS absent, ulnar digital nerve sensation reduced, finger perfused; X-ray normal; tetanus toxoid given; wound irrigated and dressed, splinted; please review for exploration and repair." Flexor tendon and nerve injuries are typically repaired within days, but devascularised digits, amputations, high-pressure injection and fight bites need same-day care.`
        },
        {
          title: `Operative principles and ward care after repair`,
          content: `You will rarely perform these operations, but you will care for the patients afterwards and should understand what was done and what can go wrong.

- **In theatre**: exploration is done under a tourniquet, with loupe or microscope magnification, through incisions that extend the wound without crossing creases at right angles (Bruner zigzag or midlateral incisions). Every structure is identified, debrided and repaired or marked for later reconstruction. Flexor tendons are repaired with a multistrand core suture and an epitendinous suture so that early protected movement is possible; nerves are repaired epineurially without tension; digital arteries are repaired under the microscope when the digit is ischaemic.
- **After flexor tendon repair**: the hand is held in a dorsal blocking splint with the wrist neutral or slightly flexed, the MCP joints flexed and the IP joints straight, as prescribed by the surgeon. Do not remove or alter it. Therapist-guided early active or passive movement usually starts within the first few days. Sudden loss of finger flexion means rupture and needs same-day review.
- **After replantation or revascularisation**: monitor colour, capillary refill, turgor, temperature and pinprick bleeding hourly at first, as the unit instructs. A pale, cool, flat digit suggests arterial failure; a dusky, swollen digit with brisk dark bleeding suggests venous failure. Either needs the surgeon at once, because a digit can often be saved only within the first hours of failure. Keep the patient warm, well hydrated and pain free, avoid nicotine and caffeine, and do not let anyone tighten dressings.
- **Routine ward care**: elevation, regular analgesia, the antibiotic course prescribed, wound checks for infection and haematoma, and early shoulder and elbow movement. Write clear discharge instructions about splint care, therapy appointments and warning signs.`
        }
      ]
    },
    {
      title: `Complications and Prognosis`,
      content: `Complications after hand injury come from the injury itself, from delayed or inadequate treatment, from the repair, and from poor rehabilitation. The house officer will see many of these patients on the ward and in clinic, and should be able to recognise problems early.

| Complication | Typical cause | Recognition | Prevention and early management |
|---|---|---|---|
| Wound infection | Contamination, bites, delay | Spreading redness, pain, discharge, fever | Irrigation, appropriate antibiotics, delayed closure, review |
| Septic arthritis or osteomyelitis | Fight bites, open fractures | Painful swollen joint, pain on movement, radiographic changes later | Early washout and antibiotics |
| Joint stiffness | Immobilisation in the wrong position, swelling, delay | Loss of range of movement | Safe position, elevation, early guided movement |
| Tendon adhesion | Zone II repairs, prolonged immobilisation | Active movement less than passive | Early protected mobilisation under therapy |
| Tendon repair rupture | Excessive force, poor compliance | Sudden loss of flexion | Patient education; urgent re-referral |
| Painful neuroma | Unrepaired nerve | Tender point with tingling on tapping | Primary nerve repair where possible |
| Cold intolerance and altered sensation | Nerve and vascular injury, amputation | Pain and colour change in cold | Counselling; usually improves over time |
| Complex regional pain syndrome | Any injury, often minor | Disproportionate pain, swelling, colour and temperature change, stiffness | Early recognition, analgesia, therapy, specialist pain input |
| Malunion and non-union | Unrecognised rotation, inadequate immobilisation | Scissoring, deformity, persistent pain | Clinical rotation check, appropriate follow-up radiographs |
| Contracture and scarring | Skin loss, burns, crossing creases | Restricted extension, tight scars | Appropriate wound closure and splinting |`,
      subsections: [
        {
          title: `Prognosis`,
          content: `The outcome of a hand injury depends on the structures injured, the mechanism, the time to definitive treatment, the quality of repair and, very importantly, rehabilitation and patient engagement. Clean sharp injuries repaired early in cooperative patients generally do well. Crush, avulsion and contaminated injuries, those presenting late, and those in smokers, diabetics and older adults do less well.

Nerve repair recovers slowly, as axons regrow at roughly 1 mm per day after a delay, so sensation returns over months and motor recovery of the intrinsic muscles after proximal ulnar nerve injury is often incomplete. Children recover nerve function far better than adults. Flexor tendon repairs need a period of protected, therapist-guided movement and usually take about 12 weeks before unrestricted use. Patients should be told this at the outset so that they can plan their work and income, and so that the expected course is not mistaken for failure.`
        },
        {
          title: `The role of hand therapy`,
          content: `Hand therapy is not an optional extra. Splint fabrication, oedema control, protected mobilisation protocols after tendon repair, scar management, desensitisation and sensory re-education after nerve injury, and return-to-work planning all influence outcome. Where a dedicated hand therapist is not available, physiotherapists and occupational therapists can deliver much of this care, and surgeons and house officers should teach patients simple home exercises and oedema control, with clear written or pictorial instructions in the language the patient understands.`
        }
      ]
    },
    {
      title: `Special Groups`,
      content: `The principles of assessment are the same in every patient, but the methods and priorities change with age, pregnancy and comorbidity.`,
      subsections: [
        {
          title: `Children`,
          content: `Children cannot always cooperate with formal tendon and nerve tests, and they may be frightened and in pain. Useful approaches include:

- Observing the resting cascade and spontaneous movement while the child plays or reaches for a toy.
- The tenodesis test and gentle squeezing of the forearm flexor muscles.
- The wrinkle test or observing sweating for nerve injury.
- Involving the parent or carer, and examining the child on the parent's lap.

Common paediatric injuries include crush injuries to fingertips in doors, fingertip amputations, glass lacerations and burns. Fingertip injuries in young children have a great capacity to heal and regenerate soft tissue with simple dressings. The **Seymour fracture** is an open, displaced physeal fracture of the distal phalanx with the nail bed trapped in the fracture; it looks like a mallet finger with a nail plate lying above the eponychial fold, and it needs surgical debridement, reduction and antibiotics to prevent osteomyelitis and growth disturbance. Growth plates may hide fractures on radiographs; compare with the other side if needed. Children with significant hand injuries usually need examination and repair under general anaesthesia, so keep them fasted until a plan is made. Always consider whether the injury is consistent with the history.`
        },
        {
          title: `Older adults`,
          content: `Older patients have thinner skin that tears easily (skin flaps and skin tears), poorer peripheral circulation, osteoporotic bone, stiffer joints and more comorbidities such as diabetes and arthritis. Pre-existing osteoarthritis, Dupuytren's disease and old injuries must be distinguished from acute damage. Joints stiffen quickly, so immobilise for the shortest possible time and encourage early movement. Check anticoagulant and antiplatelet therapy, which affects bleeding and surgical planning. Be more cautious with adrenaline-containing anaesthesia in those with peripheral vascular disease.`
        },
        {
          title: `Pregnancy`,
          content: `Hand injuries in pregnancy are assessed and treated in the same way, with a few adjustments. Lidocaine is considered safe for local anaesthesia at standard doses. Radiographs of the hand deliver a very small dose, remote from the uterus, and should not be withheld when clinically indicated; current radiation protection guidance no longer recommends routine abdominal shielding for distal limb films, but explain the negligible fetal dose to reassure the patient. Tetanus toxoid is safe and recommended in pregnancy. Choose antibiotics that are safe in pregnancy, such as penicillins and cephalosporins, and avoid tetracyclines. Consider whether a hand injury, particularly a defensive injury, a bite or a burn, may be a sign of domestic violence, which is more common in pregnancy, and ask sensitively and privately.`
        },
        {
          title: `Patients with comorbidities`,
          content: `- **Diabetes**: higher risk of infection and poor healing; check glucose, give antibiotics more readily and review wounds early.
- **Sickle cell disease**: dactylitis in children can mimic injury or infection; avoid dehydration and hypothermia during surgery.
- **HIV and immunosuppression**: higher infection risk; give antibiotics for contaminated wounds and arrange close review.
- **Intoxication and head injury**: delay the definitive hand examination until the patient can cooperate, but document what you can, including perfusion and the tenodesis test, and re-examine.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many hospitals in Nigeria and across sub-Saharan Africa have limited access to hand surgeons, microscopes, ultrasound, MRI, hand therapists and out-of-hours theatre time. A clear assessment and correct first management still prevent most of the worst outcomes, and need little equipment.`,
      subsections: [
        {
          title: `Doing more with less`,
          content: `- **Examination is cheap**: a careful history, the cascade, individual tendon tests, two-point discrimination with a paperclip, the wrinkle test and capillary refill need no technology. Document clearly with a drawn diagram.
- **Irrigation** with clean, potable tap water is an acceptable alternative to sterile saline for wound cleaning.
- **Splints** can be made from plaster of Paris slabs, aluminium splints or improvised materials, provided they hold the safe position and are well padded.
- **Tetanus prophylaxis** is inexpensive and must not be forgotten.
- **Delayed primary repair**: when a surgeon is not available, a wound with a tendon or nerve injury can be irrigated, debrided of obvious debris, loosely closed or dressed, splinted and referred. Flexor tendons and nerves can often still be repaired with good results within the first days to a couple of weeks, so clean wound care and prompt referral are better than a hurried emergency repair by an untrained operator.
- **Telemedicine**: photographs and a structured description sent to a specialist through approved, secure hospital channels, with the patient's consent, can help triage which patients need urgent transfer.`
        },
        {
          title: `Traditional bone setting and late presentation`,
          content: `Patients sometimes present after treatment by traditional bone setters, who may apply tight splints of sticks and cloth or herbal preparations. Tight splintage around a swollen hand or forearm can cause compartment syndrome, Volkmann's ischaemic contracture or gangrene; herbal applications can cause chemical burns and infection; prolonged immobilisation causes stiffness and malunion. Approach these patients without blame, because condemnation drives patients away from hospital care. Remove constricting materials, assess perfusion and compartments urgently, treat infection, and refer. Explain clearly what can and cannot now be achieved.`
        },
        {
          title: `Counselling, consent and cost`,
          content: `Patients and families need to understand which structures are injured, why surgery or therapy is needed, how long recovery will take, what it may cost and what will happen if treatment is delayed or declined. Explain in plain language, use an interpreter or a relative where needed, and record the discussion. Early discussion of costs and simple options, and liaison with social welfare services where available, reduce the number of patients who leave against medical advice. Work-related injuries may also have occupational health or compensation implications, so document mechanism and findings accurately.`
        }
      ]
    }
  ],

  keyPoints: [
    `Small wounds in the hand can hide major injuries; assume every structure under a wound is injured until your examination proves otherwise`,
    `Name digits (thumb, index, middle, ring, little) and use palmar, dorsal, radial and ulnar; never number fingers or use medial and lateral`,
    `Complete and document the sensory and motor examination before giving any local anaesthetic`,
    `Test FDP with the PIP joint held extended, FDS with the other fingers held extended, FPL at the thumb IP joint and EPL by lifting the thumb off the table`,
    `Test sensation on both sides of every injured digit; altered sensation after a laceration means a digital nerve injury until proved otherwise`,
    `Control bleeding with elevation and firm direct pressure; never blindly clamp vessels in the hand because the digital nerves lie beside the arteries`,
    `Check rotation clinically by asking the patient to make a gentle fist; scissoring indicates a fracture needing reduction`,
    `Request true lateral radiographs of individual injured fingers rather than relying on a lateral of the whole hand`,
    `Fight bites, high-pressure injection injuries, devascularised digits, amputations, compartment syndrome and flexor sheath infection need same-day specialist care`,
    `Store an amputated part wrapped in saline-moistened gauze, in a sealed bag, on ice and water, never directly on ice`,
    `Give tetanus prophylaxis to every patient with an open wound whose immunisation is not reliably complete, adding immunoglobulin for tetanus-prone wounds`,
    `Splint in the safe position (wrist extended, MCP joints flexed 70–90 degrees, IP joints straight, thumb abducted) and elevate`
  ],

  examTips: [
    `Be able to describe and demonstrate the FDS and FDP tests and explain the anatomical basis of each, including the little finger FDS variant`,
    `Know the flexor tendon zones, why zone II is difficult, and the extensor zones with their typical injuries (zone I mallet, zone III boutonnière, zone V fight bite)`,
    `Know the motor and autonomous sensory distributions of the median, ulnar and radial nerves, Froment's sign, and the Seddon and Sunderland classifications`,
    `Know how to store an amputated part and the general indications for replantation, including why children and thumbs are favoured`,
    `Be ready to explain the safe position of immobilisation in terms of collateral ligament and palmar plate anatomy`,
    `Recognise Kanavel's signs of flexor sheath infection and the features of high-pressure injection and fight bite injuries in a clinical vignette`,
    `In viva or OSCE stations, always state that you would examine before local anaesthetic, compare with the other hand and document with a diagram`
  ],

  clinicalPearls: [
    `A finger that lies straighter than its neighbours in the resting cascade has a flexor tendon injury until proved otherwise, even before you test it`,
    `Pain on resisted movement with full range suggests a partial tendon laceration; explore it rather than wait for it to rupture`,
    `A dry, smooth pulp that does not drag a plastic pen and does not wrinkle in water has lost its nerve supply; this works in children and uncooperative adults`,
    `Ask anyone with a wound over a knuckle to clench the fist while you look; the tendon wound reappears under the skin wound and the story often changes`,
    `A tiny entry wound from a paint or grease gun with a swollen, painful finger is an emergency even if the finger looks almost normal`,
    `A nail plate lying on top of the eponychial fold in a child after a crush suggests a Seymour fracture, which is an open fracture`,
    `Remove rings at the first visit; once the finger swells, a forgotten ring becomes a tourniquet`,
    `If the examination is unreliable because of pain, intoxication or age, say so in the notes and arrange re-examination or exploration rather than recording "normal"`
  ],

  commonMistakes: [
    `Injecting local anaesthetic before testing and documenting sensation and motor function`,
    `Accepting "makes a full fist" as proof that both flexor tendons are intact`,
    `Testing only the median, ulnar and radial nerve screen and missing an isolated digital nerve injury after a finger laceration`,
    `Suturing a wound over an MCP joint after a fight without exploring the joint, giving antibiotics or referring`,
    `Blindly clamping or tying bleeding vessels in a hand wound, crushing the adjacent digital nerve`,
    `Placing an amputated finger directly on ice or in ice water, causing freezing injury to the part`,
    `Splinting a hand with the MCP joints extended and IP joints flexed, causing a stiff hand`,
    `Relying on a lateral radiograph of the whole hand and missing a PIP fracture-dislocation in one finger`,
    `Discharging a high-pressure injection injury for review the next day because the wound is small`,
    `Using medial and lateral or numbering fingers in the notes, creating confusion about which digit is injured`
  ],

  references: [
    `Wolfe SW, Pederson WC, Kozin SH, Cohen MS, editors. Green's Operative Hand Surgery. 8th ed. Philadelphia: Elsevier; 2022.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `British Society for Surgery of the Hand. Standards of Care in Hand Trauma. London: BSSH.`,
    `British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. London: British Orthopaedic Association; 2017.`,
    `Kleinert HE, Verdan C. Report of the Committee on Tendon Injuries (International Federation of Societies for Surgery of the Hand). J Hand Surg Am. 1983;8(5 Pt 2):794–798.`,
    `Seddon HJ. Three types of nerve injury. Brain. 1943;66(4):237–288.`,
    `Sunderland S. A classification of peripheral nerve injuries producing loss of function. Brain. 1951;74(4):491–516.`,
    `Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.`,
    `Lalonde D, Bell M, Benoit P, Sparkes G, Denkler K, Chang P. A multicenter prospective study of 3,110 consecutive cases of elective epinephrine use in the fingers and hand: the Dalhousie Project clinical phase. J Hand Surg Am. 2005;30(5):1061–1067.`,
    `Allen EV. Thromboangiitis obliterans: methods of diagnosis of chronic occlusive arterial lesions distal to the wrist with illustrative cases. Am J Med Sci. 1929;178:237–244.`,
    `Kanavel AB. Infections of the Hand. Philadelphia: Lea and Febiger; 1912.`,
    `Blom A, Warwick D, Whitehouse M, editors. Apley and Solomon's System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2017.`,
    `World Health Organization. Tetanus vaccines: WHO position paper, February 2017. Wkly Epidemiol Rec. 2017;92(6):53–76.`,
    `Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.`,
    `World Health Organization. Rabies vaccines: WHO position paper, April 2018. Wkly Epidemiol Rec. 2018;93(16):201–220.`,
    `Roser SE, Gellman H. Comparison of nail bed repair versus nail trephination for subungual hematomas in children. J Hand Surg Am. 1999;24(6):1166–1170.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old man cut the palmar aspect of his right ring finger over the middle phalanx on broken glass. With the hand at rest, the ring finger lies slightly straighter than the others. When you hold the PIP joint extended he cannot flex the DIP joint, but he can flex the PIP joint when the other fingers are held straight. Which structure is most likely divided?`,
      options: [
        `Flexor digitorum superficialis to the ring finger`,
        `Both flexor tendons to the ring finger`,
        `Flexor digitorum profundus to the ring finger`,
        `The A2 pulley of the ring finger`,
        `The ulnar digital nerve of the ring finger`
      ],
      correctAnswer: 2,
      explanation: `Loss of DIP flexion with the PIP held extended, with preserved PIP flexion on the FDS test, indicates isolated FDP division. A wound over the middle phalanx lies distal to the FDS insertion (zone I), where only FDP is present, which fits. Isolated FDS loss would leave DIP flexion intact. Division of both tendons would abolish PIP flexion on the FDS test. A pulley injury causes bowstringing, not loss of DIP flexion, and nerve injury causes sensory loss, not loss of movement.`
    },
    {
      id: 'q2',
      question: `A 30-year-old man presents with a 4 mm wound over the dorsum of the right middle finger MCP joint, sustained "on a wall" 18 hours ago. The joint is swollen and painful to move. Which is the most appropriate management?`,
      options: [
        `Radiograph, intravenous co-amoxiclav, tetanus prophylaxis and referral for surgical washout of the joint`,
        `Suture the wound with nylon and give oral co-amoxiclav for 5 days`,
        `Apply adhesive strips and review in the clinic in 48 hours`,
        `Give oral flucloxacillin and a high sling, with general practice follow-up`,
        `Inject local anaesthetic, explore the wound in the emergency department and close it primarily`
      ],
      correctAnswer: 0,
      explanation: `A wound over an MCP joint is a fight bite until proved otherwise, and swelling with painful movement after 18 hours suggests established joint infection. Radiographs look for fracture, tooth fragments and air; intravenous co-amoxiclav covers oral flora including anaerobes and Eikenella; surgical washout is needed. Suturing or taping traps bacteria in the joint. Flucloxacillin alone misses Eikenella and anaerobes. Exploration and primary closure in the emergency department is inadequate for a probable septic joint.`
    },
    {
      id: 'q3',
      question: `A 4-year-old child has a glass laceration on the palmar base of the index finger and will not cooperate with examination. Which method best assesses the integrity of the index finger flexor tendons?`,
      options: [
        `Ask the child to make a fist and observe`,
        `Inject a digital block and then test active flexion`,
        `Request an ultrasound scan before any examination`,
        `Test two-point discrimination on the index pulp`,
        `Observe the resting cascade and the tenodesis effect on passive wrist extension`
      ],
      correctAnswer: 4,
      explanation: `In a young child who cannot follow commands, the resting cascade and the tenodesis test are the most reliable bedside signs of flexor continuity: a finger that stays straight when the wrist is passively extended has lost its flexors. A frightened child will not make a fist on request. A digital block abolishes the information you need. Ultrasound may help later but is not first-line and should not replace examination. Two-point discrimination tests nerves, not tendons, and needs cooperation.`
    },
    {
      id: 'q4',
      question: `A 35-year-old carpenter has a laceration on the ulnar side of the left middle finger at the level of the proximal phalanx. Flexor and extensor tendon tests are normal and the finger is pink. He says the ulnar side of the fingertip "feels different". What is the most appropriate next step?`,
      options: [
        `Reassure him that this is due to swelling and close the wound`,
        `Document a probable ulnar digital nerve injury and refer for exploration and repair`,
        `Arrange nerve conduction studies in six weeks before deciding`,
        `Perform a median, ulnar and radial nerve screen and discharge if normal`,
        `Prescribe gabapentin for neuropathic pain and review in clinic`
      ],
      correctAnswer: 1,
      explanation: `Altered sensation on one side of a digit after a laceration over the course of that digital nerve indicates digital nerve division until proved otherwise, and it should be explored and repaired under magnification. Attributing it to swelling risks a permanent deficit and painful neuroma. Nerve conduction studies are not used to decide on exploring an open wound. The major nerve screen does not test individual digital nerves. Gabapentin treats symptoms, not the injury.`
    },
    {
      id: 'q5',
      question: `A 40-year-old factory worker injected grease into the pulp of his left index finger with a grease gun 3 hours ago. There is a pinhole wound and mild swelling, and he has increasing pain. What is the most appropriate management?`,
      options: [
        `Digital block, irrigation through the wound and discharge with oral antibiotics`,
        `Ice packs, elevation and clinic review the next morning`,
        `Squeeze the grease out through the wound and apply a dressing`,
        `Urgent referral for surgical debridement, with elevation, analgesia, antibiotics and tetanus prophylaxis`,
        `Observe for 24 hours and operate only if the finger becomes pale`
      ],
      correctAnswer: 3,
      explanation: `High-pressure injection is a surgical emergency: the injected material tracks along sheaths and fascial planes, and outcome, including the risk of amputation, depends largely on time to surgical debridement. Supportive measures should accompany urgent referral. A digital block raises tissue pressure and is avoided. Ice and delayed review waste critical time. Squeezing cannot remove material spread deep along tissue planes. Waiting for pallor means waiting for established ischaemia and necrosis.`
    },
    {
      id: 'q6',
      question: `A 22-year-old woman has a complete amputation of the right thumb through the proximal phalanx from a grinding machine 1 hour ago. The specialist unit agrees to see her. How should the amputated thumb be transported?`,
      options: [
        `Wrapped in saline-moistened gauze, in a sealed plastic bag, placed in a container of ice and water`,
        `Placed directly into a bag of crushed ice`,
        `Immersed in a bowl of saline with ice cubes`,
        `Wrapped in dry gauze at room temperature`,
        `Soaked in povidone iodine solution in a sealed container`
      ],
      correctAnswer: 0,
      explanation: `The part should be kept cool but never frozen: saline-moistened gauze, a sealed bag, and the bag placed in ice and water. Cooling slows metabolism and extends ischaemia time. Direct contact with ice causes freezing injury and destroys the small vessels needed for anastomosis. Immersion in saline macerates tissue and makes microvascular repair harder. Room temperature shortens the tolerable ischaemia time. Antiseptic solutions damage tissue and are not used.`
    },
    {
      id: 'q7',
      question: `A 26-year-old man has a laceration across the palmar base of the middle finger, between the distal palmar crease and the PIP joint crease. Both FDS and FDP to the middle finger are absent. In which flexor tendon zone is the injury, and what is its main significance?`,
      options: [
        `Zone I; only FDP is present so repair is simple`,
        `Zone III; associated with lumbrical and palmar arch injury`,
        `Zone II; both tendons within the fibro-osseous sheath, with a high risk of adhesions`,
        `Zone IV; within the carpal tunnel with the median nerve`,
        `Zone V; multiple forearm tendons are typically involved`
      ],
      correctAnswer: 2,
      explanation: `Zone II extends from the A1 pulley at the distal palmar crease to the FDS insertion, where both flexor tendons run in a tight fibro-osseous sheath. Repairs here are technically demanding and prone to adhesions, which is why the zone was once called no man's land. Zone I lies distal to the FDS insertion. Zone III is the palm proximal to the A1 pulley. Zone IV is the carpal tunnel. Zone V is the forearm, proximal to the carpal tunnel.`
    },
    {
      id: 'q8',
      question: `A 19-year-old man was struck on the outstretched tip of his left ring finger by a football. He cannot actively extend the DIP joint, which droops at 40 degrees, but it straightens fully on passive extension. Radiographs show no fracture. What is the most appropriate management?`,
      options: [
        `Buddy strapping to the middle finger for 1 week`,
        `Splint the whole finger in flexion for 3 weeks`,
        `Immediate surgical repair of the terminal extensor tendon`,
        `Range-of-movement exercises without splintage`,
        `Continuous mallet splint holding the DIP joint in extension for about 6–8 weeks, PIP free`
      ],
      correctAnswer: 4,
      explanation: `This is a closed soft tissue mallet finger, a zone I extensor injury. Standard treatment is a continuous mallet splint holding the DIP joint in extension, not hyperextension, for about 6–8 weeks, with the PIP joint left free; any flexion of the DIP during this time restarts the clock. Buddy strapping does not hold the DIP extended. Flexion splinting is wrong. Surgery is reserved for selected bony or subluxed injuries. Exercises without splinting leave a permanent extensor lag.`
    },
    {
      id: 'q9',
      question: `A 32-year-old woman has a deep laceration on the palmar wrist. She cannot oppose or palmarly abduct the thumb and has numbness of the thumb, index and middle finger pulps. Little finger sensation and finger abduction are normal. Which nerve is injured?`,
      options: [
        `Ulnar nerve at the wrist`,
        `Median nerve at the wrist`,
        `Superficial branch of the radial nerve`,
        `Anterior interosseous nerve`,
        `Posterior interosseous nerve`
      ],
      correctAnswer: 1,
      explanation: `Loss of thenar function (palmar abduction and opposition) with sensory loss over the thumb, index and middle fingers, after a palmar wrist laceration, indicates median nerve injury at the wrist. The ulnar nerve would affect little finger sensation and finger abduction, both normal here. The superficial radial nerve is purely sensory on the dorsum. The anterior interosseous nerve is motor only, to FPL, index and middle FDP and pronator quadratus. The posterior interosseous nerve supplies the finger extensors.`
    },
    {
      id: 'q10',
      question: `A 28-year-old man has an ulnar wrist laceration. When asked to grip a sheet of paper between his thumb and the radial side of his index finger while you pull it, his thumb IP joint flexes strongly. What does this sign indicate?`,
      options: [
        `Division of flexor pollicis longus`,
        `Median nerve injury at the wrist`,
        `Rupture of the thumb ulnar collateral ligament`,
        `Weakness of adductor pollicis from ulnar nerve injury`,
        `Radial nerve injury with loss of thumb extension`
      ],
      correctAnswer: 3,
      explanation: `This is Froment's sign. Adductor pollicis, supplied by the ulnar nerve, normally holds the paper; when it is weak the patient compensates by flexing the thumb IP joint with flexor pollicis longus, which is supplied by the median (anterior interosseous) nerve. A divided FPL would make the sign impossible, not positive. Median nerve injury at the wrist spares adductor pollicis. Collateral ligament rupture causes MCP instability. Radial nerve injury affects extension, not pinch.`
    },
    {
      id: 'q11',
      question: `A 45-year-old man has brisk bleeding from a laceration on the radial side of the index finger. The emergency nurse hands you artery forceps. What is the most appropriate first action?`,
      options: [
        `Clamp the bleeding point and tie it with an absorbable suture`,
        `Elevate the hand and apply firm direct pressure for at least 10 minutes`,
        `Apply a rubber band tourniquet at the finger base and leave it until review`,
        `Cauterise the vessel with a silver nitrate stick`,
        `Inject lidocaine with adrenaline into the wound edges and suture`
      ],
      correctAnswer: 1,
      explanation: `Almost all digital bleeding stops with elevation and firm direct pressure for a timed 10 minutes or more. Blind clamping in the finger risks crushing the digital nerve that runs immediately beside the digital artery, turning a repairable injury into an unrepairable one. A finger tourniquet left in place risks ischaemia and may be forgotten. Silver nitrate does not control arterial bleeding. Suturing without examining for tendon and nerve injury, after anaesthetic, loses the assessment.`
    },
    {
      id: 'q12',
      question: `A 23-year-old man punched a door and has a swollen right hand. When he makes a gentle fist, the ring finger crosses over the little finger. Radiographs show a spiral fracture of the ring finger metacarpal shaft with minimal angulation. What is the significance of the clinical finding?`,
      options: [
        `It is caused by swelling and will resolve as swelling settles`,
        `It indicates an associated extensor tendon rupture`,
        `It is acceptable because ring finger metacarpal fractures tolerate deformity`,
        `It suggests a carpal dislocation that has been missed`,
        `It indicates rotational malalignment, which usually needs reduction and often fixation`
      ],
      correctAnswer: 4,
      explanation: `Scissoring, where a finger crosses its neighbour on gentle flexion, indicates rotational malalignment of the fracture. Even a few degrees of metacarpal rotation is magnified at the fingertip and causes overlapping and impaired grip, so it usually needs reduction and often fixation. Rotation is easily missed on radiographs and must be checked clinically. Swelling does not cause scissoring. Tendon rupture causes loss of movement, not crossing. Tolerance of angulation does not apply to rotation.`
    },
    {
      id: 'q13',
      question: `A 50-year-old farmer has a palmar finger puncture from a thorn 3 days ago. The finger is held slightly flexed, is uniformly swollen, tender along the palmar surface into the palm, and extremely painful on passive extension. What is the most likely diagnosis?`,
      options: [
        `Pyogenic flexor tenosynovitis`,
        `Pulp space infection (felon)`,
        `Paronychia`,
        `Septic arthritis of the DIP joint`,
        `Simple cellulitis of the finger`
      ],
      correctAnswer: 0,
      explanation: `These are Kanavel's four signs of pyogenic flexor tenosynovitis: slight flexed posture, fusiform swelling, tenderness along the flexor sheath and pain on passive extension. It is a surgical emergency needing intravenous antibiotics and usually drainage. A felon is localised to the pulp. Paronychia involves the nail fold. DIP septic arthritis causes localised joint swelling and pain on joint movement. Cellulitis does not usually produce sheath tenderness and severe pain on passive extension.`
    },
    {
      id: 'q14',
      question: `A 29-year-old man has a dorsal laceration over the middle finger PIP joint. He can fully straighten the finger with the hand flat. When the PIP joint is flexed 90 degrees over the table edge, he cannot extend the middle phalanx against resistance and the DIP joint becomes rigid. What is the injury?`,
      options: [
        `Terminal extensor tendon division (mallet)`,
        `Sagittal band rupture at the MCP joint`,
        `FDS division`,
        `Central slip division, at risk of boutonnière deformity`,
        `Extensor digitorum division on the dorsum of the hand`
      ],
      correctAnswer: 3,
      explanation: `This is a positive Elson test. With the PIP flexed over the table edge, an intact central slip extends the middle phalanx and the DIP stays floppy; when the central slip is divided, the lateral bands try to extend and the DIP becomes rigid. Untreated, the lateral bands sublux palmarly and a boutonnière deformity develops. Mallet injury affects DIP extension. Sagittal band rupture affects the MCP joint. FDS division affects flexion. A dorsal hand extensor division affects MCP extension.`
    },
    {
      id: 'q15',
      question: `A 33-year-old woman has a laceration on the palmar index finger. You have completed and documented the examination and plan to irrigate and explore the superficial wound under digital block. Which is the most appropriate local anaesthetic practice?`,
      options: [
        `Use 2 percent lidocaine with adrenaline at 10 mg/kg for prolonged effect`,
        `Inject the anaesthetic before examining so the patient is comfortable`,
        `Use 1 percent lidocaine, about 2–3 mL each side of the digit, within the maximum safe dose`,
        `Apply a rubber band tourniquet at the finger base for the rest of the day`,
        `Inject the anaesthetic directly into the wound edges at high volume`
      ],
      correctAnswer: 2,
      explanation: `A digital block with 1 percent lidocaine, 2–3 mL on each side of the digit, is standard and keeps the dose well within the maximum of 3 mg/kg plain or 7 mg/kg with adrenaline. A 10 mg/kg dose exceeds safe limits. Injecting before examination makes sensory and motor testing impossible. A finger tourniquet left in place causes ischaemia. Large-volume injection into wound edges distorts tissue and raises pressure, and a digital block is more effective.`
    },
    {
      id: 'q16',
      question: `A 2-year-old boy caught his fingertip in a door. The nail plate of the middle finger lies above the eponychial fold, there is bleeding from beneath the proximal nail, and the DIP joint rests flexed. Radiographs show a displaced physeal fracture of the distal phalanx. What is the most appropriate management?`,
      options: [
        `Buddy strap to the adjacent finger and review in a week`,
        `Mallet splint alone for 6 weeks`,
        `Remove the nail and leave the wound to heal by secondary intention`,
        `Oral antibiotics and discharge with dressing advice`,
        `Treat as an open fracture: antibiotics, then surgical debridement, removal of trapped nail bed and reduction`
      ],
      correctAnswer: 4,
      explanation: `This is a Seymour fracture: an open, displaced physeal fracture of the distal phalanx with the nail bed trapped in the fracture. It looks like a mallet finger, but splinting alone leaves an open fracture with interposed tissue, risking osteomyelitis, growth disturbance and nail deformity. Management is that of an open fracture: antibiotics, debridement, extraction of the nail bed from the fracture, reduction and nail bed repair. Buddy strapping, splinting alone or simple dressings are inadequate.`
    },
    {
      id: 'q17',
      question: `A 38-year-old trader's right hand was trapped in a press for 2 hours. It is tensely swollen, with pain out of proportion to the injury and severe pain on passive abduction and adduction of the fingers. Capillary refill is 2 seconds and the radial pulse is present. What is the most appropriate next step?`,
      options: [
        `Reassure him, because a normal pulse excludes compartment syndrome`,
        `Remove any circumferential dressings, keep the hand at heart level and call the surgeons for urgent decompression`,
        `Elevate the hand as high as possible and review in 12 hours`,
        `Apply a tight compression bandage to reduce swelling`,
        `Request MRI of the hand before any decision`
      ],
      correctAnswer: 1,
      explanation: `Severe pain, a tense hand and pain on passive stretch of the intrinsics after prolonged crush suggest compartment syndrome of the hand. Pulses and capillary refill are often normal until late, so they cannot exclude it. Constrictions must be removed, the hand kept at heart level (high elevation reduces perfusion pressure), and surgeons called for decompression. Waiting 12 hours risks muscle necrosis. Compression bandaging worsens pressure. MRI delays an urgent clinical decision.`
    },
    {
      id: 'q18',
      question: `A 26-year-old man's right index finger was nearly amputated by a sawmill blade. The finger is attached by a palmar skin bridge, is pale, and does not bleed on pinprick. Which is the most appropriate action while awaiting the specialist team?`,
      options: [
        `Keep the skin bridge intact, splint the finger in alignment, dress with moist saline gauze and keep the hand cool`,
        `Divide the skin bridge and store the finger as a complete amputation`,
        `Apply a tight finger tourniquet to prevent bleeding`,
        `Suture the skin bridge firmly to hold the finger in place`,
        `Elevate the hand and apply warm compresses to the finger`
      ],
      correctAnswer: 0,
      explanation: `In an incomplete amputation, the skin bridge may contain veins or nerve branches useful for revascularisation, so it must not be divided. The finger should be splinted in alignment, covered with moist saline gauze and kept cool, with bleeding controlled by pressure and elevation of the hand. Converting to a complete amputation sacrifices tissue. A finger tourniquet worsens ischaemia. Suturing tightly risks further compromise and delays surgery. Warming increases metabolic demand of the ischaemic tissue.`
    },
    {
      id: 'q19',
      question: `A 31-year-old woman fell onto her outstretched hand. She has tenderness in the anatomical snuffbox and pain on axial compression of the thumb. Scaphoid radiographs show no fracture. What is the most appropriate management?`,
      options: [
        `Discharge with analgesia because the radiographs are normal`,
        `Apply a crepe bandage and allow full use`,
        `Immobilise the wrist and arrange repeat imaging or MRI according to local protocol`,
        `Inject steroid into the snuffbox for presumed tenosynovitis`,
        `Arrange immediate internal fixation`
      ],
      correctAnswer: 2,
      explanation: `Scaphoid fractures may not be visible on initial radiographs. With clinical signs of a scaphoid fracture, the wrist should be immobilised and the patient re-imaged, either with repeat radiographs at about two weeks or with early MRI or CT. Missing the fracture risks non-union and avascular necrosis. Discharge or a crepe bandage leaves a possible fracture unprotected. Steroid injection is inappropriate. Fixation is not indicated without a confirmed fracture.`
    },
    {
      id: 'q20',
      question: `A 37-year-old artisan has a farm machete wound on the dorsum of the hand with soil contamination, sustained 10 hours ago. He believes he had "some injections as a child". Which tetanus prophylaxis is most appropriate?`,
      options: [
        `No tetanus prophylaxis because he was vaccinated as a child`,
        `Tetanus immunoglobulin only`,
        `Oral metronidazole alone as tetanus prophylaxis`,
        `Tetanus toxoid-containing vaccine plus human tetanus immunoglobulin at a separate site`,
        `Tetanus toxoid only, given at the next clinic visit`
      ],
      correctAnswer: 3,
      explanation: `A soil-contaminated wound seen 10 hours after injury is tetanus-prone, and an uncertain childhood history does not count as reliable complete immunisation. He needs a toxoid-containing vaccine to start or complete immunisation and human tetanus immunoglobulin for immediate passive protection, given at different sites. Immunoglobulin alone gives no lasting immunity. Metronidazole is part of treating established tetanus, not prophylaxis. Delaying toxoid to a later visit leaves him unprotected now.`
    },
    {
      id: 'q21',
      question: `A 27-year-old man has a laceration on the dorsum of the hand over the third metacarpal. With the hand flat, he can lift the middle finger weakly at the MCP joint, with pain. Which statement best explains this finding?`,
      options: [
        `The juncturae tendinum can transmit some extension from neighbouring tendons despite division of the tendon`,
        `Weak extension proves the tendon is intact, so no further assessment is needed`,
        `The lumbrical muscles extend the MCP joint`,
        `Extension at the MCP joint is produced by FDS`,
        `The radial nerve must be injured`
      ],
      correctAnswer: 0,
      explanation: `On the dorsum of the hand, the juncturae tendinum link adjacent extensor tendons, so a finger can still extend weakly at the MCP joint when its own tendon is divided proximal to the juncturae. Weakness and pain on resisted extension are clues, and the wound should be explored. Weak movement does not prove continuity. The lumbricals flex the MCP and extend the IP joints. FDS flexes the PIP joint. Radial nerve injury would affect all finger and wrist extension.`
    },
    {
      id: 'q22',
      question: `A house officer splints a hand after a dorsal hand laceration with suspected extensor tendon injury, awaiting review by the plastic surgery team the next day. Which position is most appropriate?`,
      options: [
        `Wrist neutral, MCP joints extended, IP joints flexed to 90 degrees`,
        `Wrist flexed 30 degrees, all finger joints fully extended`,
        `Wrist extended 20–30 degrees, MCP joints flexed 70–90 degrees, IP joints extended, thumb abducted`,
        `Fingers curled into a fist around a bandage roll`,
        `Wrist fully flexed with MCP and IP joints flexed`
      ],
      correctAnswer: 2,
      explanation: `The safe position keeps the MCP collateral ligaments and the PIP palmar plates at their longest, preventing contracture: wrist extended about 20–30 degrees, MCP joints flexed 70–90 degrees, IP joints extended and the thumb abducted. Extending the MCP and flexing the IP joints lets those ligaments shorten, causing a stiff hand. Wrist flexion is not the safe position. Curling the fingers around a bandage roll flexes the IP joints and is a classic cause of stiffness.`
    },
    {
      id: 'q23',
      question: `A 34-year-old man was bitten on the hand by a neighbour's dog 4 hours ago. There are several puncture wounds on the dorsum without tendon, nerve or vascular deficit. Which is the most appropriate management?`,
      options: [
        `Close the punctures tightly with sutures and discharge without antibiotics`,
        `Apply a dressing only, because dog bites rarely become infected`,
        `Give intramuscular steroid to reduce swelling`,
        `Explore all puncture wounds under general anaesthesia immediately`,
        `Wash and irrigate thoroughly, leave punctures open, give co-amoxiclav prophylaxis and tetanus cover, and assess rabies risk`
      ],
      correctAnswer: 4,
      explanation: `Hand bites carry a high risk of infection. Thorough washing with soap and water and irrigation reduce both infection and rabies risk; punctures are left open; antibiotic prophylaxis against Pasteurella, streptococci, staphylococci and anaerobes, typically co-amoxiclav, is generally recommended for hand bites; tetanus status and rabies risk must be assessed under national guidance. Tight closure traps bacteria. Saying dog bites rarely infect underestimates hand bites. Steroids are not indicated. Without deep injury, general anaesthesia is not needed immediately.`
    },
    {
      id: 'q24',
      question: `A 25-year-old man injured his left little finger playing football. A lateral radiograph of the whole hand appears normal, but the PIP joint is swollen and he cannot fully extend it. What is the most appropriate imaging request?`,
      options: [
        `Repeat the lateral view of the whole hand with better exposure`,
        `MRI of the hand as the next investigation`,
        `Chest radiograph to exclude other injury`,
        `Posteroanterior and true lateral radiographs of the little finger alone`,
        `No imaging, as clinical examination is enough`
      ],
      correctAnswer: 3,
      explanation: `A lateral radiograph of the whole hand superimposes all the fingers and can hide fractures and subluxation of an individual PIP joint. A true lateral view of the injured finger, with the others moved out of the way, together with a posteroanterior view, shows PIP joint fracture-dislocations and avulsion fragments. Repeating a whole-hand lateral has the same limitation. MRI is not first-line. A chest radiograph is irrelevant. Imaging is needed when a joint injury is suspected.`
    },
    {
      id: 'q25',
      question: `A 30-year-old right-handed tailor has a glass laceration on the palmar base of the left ring finger. Both flexor tendons are absent, the ulnar digital nerve distribution is numb, and the finger is pink. It is 11 pm and the plastic surgery team advises review in the morning. What is the most appropriate overnight management?`,
      options: [
        `Primary repair of the tendons by the house officer in the emergency department`,
        `Irrigate, dress with moist saline gauze, splint in the safe position, elevate, give tetanus prophylaxis and document clearly`,
        `Suture the skin tightly and discharge to the general outpatient clinic in two weeks`,
        `Leave the wound undressed so it can be inspected easily`,
        `Prescribe oral antibiotics and allow full use of the hand`
      ],
      correctAnswer: 1,
      explanation: `Flexor tendon and digital nerve injuries in a perfused finger are urgent but not usually same-night emergencies, and are repaired by the specialist team within days. Correct interim care is irrigation, moist dressing, splintage in the safe position, elevation, tetanus prophylaxis and clear documentation. Repair by an untrained operator risks a poor outcome. Closing the skin and delaying two weeks lets the tendons retract and worsens results. Undressed wounds become contaminated. Full use risks further injury.`
    }
  ]
};

export default article;
