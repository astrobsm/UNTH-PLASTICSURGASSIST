import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Hand Surgery: Assessment and Management of the Injured and Diseased Hand`,

  overview: `The hand is the organ through which most people earn their living. A farmer in Nsukka, a trader in Onitsha main market, a tailor, a mechanic, a surgeon and a pianist all depend on a hand that can feel, grip, pinch and move precisely. Loss of hand function is therefore not a cosmetic or minor matter: it is frequently a loss of livelihood, independence and dignity. Hand surgery is the discipline that restores this function after injury, infection, degenerative and inflammatory disease, tumours and congenital difference. It sits at the junction of plastic surgery, orthopaedics and microsurgery, and in many Nigerian hospitals, including ours, it is practised mainly by plastic surgeons with close orthopaedic collaboration.

Hand injuries are among the commonest injuries seen in any emergency department in the world, and many are treated by the most junior doctor on duty. That is precisely why so many end badly. A clean laceration over the palm that is simply sutured in the emergency room may hide a divided flexor tendon or digital nerve; a "minor" fight bite over a knuckle may be a septic metacarpophalangeal joint; a finger splinted straight at every joint will become stiff within weeks. The outcome of most hand injuries is decided in the first hour by whether the first doctor examined properly, recognised what was damaged and made the right referral.

In Nigerian and wider West African practice the pattern of hand pathology has its own features. Machete (cutlass) wounds from assault and farm work, grinding-machine and other industrial or domestic machine injuries, road traffic injuries, firearm and firework injuries around festive seasons, and burns in children are common. Many patients present late, after initial treatment by patent medicine vendors or traditional bone setters, with infection, stiffness, malunion, contracture or even gangrene from tight splints. Hand therapy services are scarce outside teaching hospitals, and the cost of implants and microsurgical equipment limits what can be offered. The principles in this lecture are those of international hand surgery, but they are presented with these realities in mind.

The lecture begins with functional anatomy, because every examination finding and every operation is anatomy applied. It then sets out a systematic clinical assessment, the role of investigations, and the emergency management of the injured hand. Flexor and extensor tendon injuries, peripheral nerve injuries, fractures and dislocations, fingertip injuries and amputations are covered in turn. Hand infections, compressive neuropathies, stenosing tenosynovitis, Dupuytren disease and common swellings are then discussed, followed by burns and contractures, special patient groups, complications, rehabilitation and practice in resource-limited settings. Hand infections have a dedicated lecture in this library, so they are summarised here only in outline.`,

  learningObjectives: [
    `Describe the functional anatomy of the hand, including the flexor sheath and pulley system, the extensor mechanism, the intrinsic muscles and the sensory and motor territories of the median, ulnar and radial nerves.`,
    `Take a focused hand history and perform a systematic examination that tests every tendon, nerve and vessel at risk in a given wound, and document it accurately.`,
    `Classify flexor and extensor tendon injuries by zone and outline the principles of primary repair and early protected mobilisation.`,
    `Classify peripheral nerve injuries using the Seddon and Sunderland systems and plan their repair and follow-up.`,
    `Recognise and manage common hand fractures and dislocations, including scaphoid, metacarpal, phalangeal and thumb base injuries, and know which are unstable.`,
    `Manage fingertip injuries and traumatic amputations, including the indications for replantation and the correct transport of an amputated part.`,
    `Diagnose and treat carpal tunnel syndrome, trigger digits, de Quervain tenosynovitis, Dupuytren disease and ganglia.`,
    `Apply the position of safe immobilisation and principles of hand rehabilitation, and adapt hand care to resource-limited settings.`,
  ],

  sections: [
    {
      title: `Scope, Epidemiology and Principles of Hand Surgery`,
      content: `Hand surgery covers trauma (skin, tendon, nerve, vessel, bone and joint injury, and amputation), infection, compressive neuropathies, tendinopathies, Dupuytren disease, arthritis, tumours and swellings, burns and contractures, congenital differences, spasticity and tetraplegia reconstruction. In the examination hall and on the ward, trauma, infection and the common elective conditions dominate.

Worldwide, hand and wrist injuries make up a large share of all emergency department injury attendances and are a leading cause of occupational injury and lost working days. Young working-age men are most affected. In Nigerian series, the usual causes are sharp injuries (glass, knives and machetes), machine injuries (including grinding machines used to mill grain and pepper, and industrial presses), road traffic crashes, falls, gunshot and blast injuries, and bites. Late presentation and initial treatment outside the formal health system are repeatedly described. Precise local incidence figures are not available for most injury types, and you should not quote figures you cannot reference.`,
      subsections: [
        {
          title: `Why hand injuries go wrong`,
          content: `Most poor results in hand surgery come from a small number of avoidable errors:

- **Missed injury**: a divided tendon or nerve under a small wound that was never tested.
- **Wrong primary treatment**: suturing skin over a divided structure, or exploring a wound without a tourniquet, good light and magnification.
- **Infection**: inadequate debridement of a contaminated wound, failure to recognise a human bite, or delay in draining pus.
- **Stiffness**: immobilising joints in the wrong position or for too long, and failing to start movement early.
- **Neglect of rehabilitation**: a perfect repair without supervised therapy can end with a useless finger.

The surgeon's aim is always the best function, not the best appearance on the operating table. A stiff, insensate finger can be worse than an amputation, because it gets in the way of the rest of the hand.`,
        },
        {
          title: `The core principles`,
          content: `1. Examine before anaesthesia: sensation cannot be tested after a nerve block.
2. Explore wounds in theatre under a bloodless field (tourniquet), with adequate anaesthesia, good light, fine instruments and loupe magnification.
3. Debride thoroughly, restore skeletal stability, then repair tendons, nerves and vessels, then provide skin cover.
4. Never close a wound under tension; healed, supple skin is the foundation of everything else.
5. Immobilise in the position of safe immobilisation, elevate, and begin movement as early as the repair allows.
6. Rehabilitation begins on the day of surgery and is part of the treatment, not an optional extra.`,
        },
      ],
    },
    {
      title: `Functional Anatomy of the Hand`,
      content: `A hand surgeon thinks in layers and in functional units. The skin of the palm is thick, glabrous and anchored to the palmar aponeurosis by vertical fibres, which gives a stable grip but means palmar swelling is poorly tolerated and drains to the dorsum. Dorsal skin is thin and mobile, which allows full flexion; this is why the hand swells mainly on the back, even when the infection or injury is palmar.

The skeleton consists of 8 carpal bones, 5 metacarpals and 14 phalanges. The carpus forms a transverse arch, and the metacarpal heads form a mobile distal transverse arch; the longitudinal arches run through each ray. The index and middle metacarpals are fixed at their bases and form the stable central pillar, while the ring and little metacarpals and the thumb are mobile. This explains why more angulation is tolerated in fractures of the ring and little metacarpal necks than of the index and middle.`,
      subsections: [
        {
          title: `Flexor tendons, sheath and pulleys`,
          content: `Flexor digitorum superficialis (FDS) inserts on the middle phalanx and flexes the proximal interphalangeal (PIP) joint; flexor digitorum profundus (FDP) inserts on the distal phalanx and flexes the distal interphalangeal (DIP) joint. Over the proximal phalanx, FDS splits (Camper chiasma) to let FDP pass through it. Flexor pollicis longus (FPL) flexes the thumb interphalangeal joint.

From the metacarpal neck to the DIP joint, the tendons run in a synovial sheath reinforced by the pulley system: five annular pulleys (A1–A5) and three cruciate pulleys (C1–C3). The odd-numbered annular pulleys lie over joints (A1 at the MCP, A3 at the PIP, A5 at the DIP), and the even-numbered ones over the shafts of the proximal (A2) and middle (A4) phalanges. **A2 and A4 are the most important mechanically**: losing them causes bowstringing, loss of excursion and weak flexion. The thumb has A1, an oblique pulley and A2, of which the oblique pulley matters most.

Tendon nutrition comes from vincular blood supply (vincula longa and brevia) and from synovial fluid diffusion. Within the sheath, diffusion is the dominant source, which is one reason gentle early motion helps healing.`,
        },
        {
          title: `The extensor mechanism`,
          content: `The extrinsic extensors pass under the extensor retinaculum in six dorsal compartments:

| Compartment | Contents | Clinical relevance |
|---|---|---|
| First | Abductor pollicis longus, extensor pollicis brevis | de Quervain tenosynovitis |
| Second | Extensor carpi radialis longus and brevis | Intersection syndrome proximal to it |
| Third | Extensor pollicis longus | Rupture after distal radius fracture; turns around Lister tubercle |
| Fourth | Extensor digitorum, extensor indicis | Common rheumatoid tenosynovitis |
| Fifth | Extensor digiti minimi | Vaughan-Jackson rupture in rheumatoid disease |
| Sixth | Extensor carpi ulnaris | Subluxation and tendinopathy |

Over the finger, the extensor tendon is held centrally on the metacarpal head by the sagittal bands, then divides into a central slip (to the base of the middle phalanx, extending the PIP) and two lateral slips. The lateral slips join the lateral bands from the interossei and lumbricals and form the terminal tendon, which inserts on the distal phalanx and extends the DIP. The triangular ligament holds the lateral bands together dorsally, and the transverse retinacular ligaments stop them drifting dorsally. Disruption at different points of this delicately balanced system produces the classic mallet, boutonnière and swan-neck deformities.`,
        },
        {
          title: `Intrinsic muscles`,
          content: `The thenar muscles (abductor pollicis brevis, opponens pollicis and the superficial head of flexor pollicis brevis) are supplied by the recurrent motor branch of the median nerve. The hypothenar muscles, all seven interossei, the medial two lumbricals, adductor pollicis and the deep head of flexor pollicis brevis are supplied by the deep branch of the ulnar nerve. The lateral two lumbricals are median.

The intrinsics flex the MCP joints and extend the interphalangeal joints, producing the "intrinsic plus" position. Dorsal interossei abduct the fingers and palmar interossei adduct them. Paralysis of the intrinsics, as in a low ulnar nerve palsy, produces clawing: hyperextension at the MCP and flexion at the interphalangeal joints.`,
        },
        {
          title: `Nerves and vessels`,
          content: `| Nerve | Motor in the hand | Sensory territory | Autonomous zone |
|---|---|---|---|
| Median | Thenar muscles (APB, OP, superficial FPB), lateral two lumbricals | Palmar radial three and a half digits; dorsal tips of the same digits | Pulp of the index finger |
| Ulnar | Hypothenar muscles, all interossei, medial two lumbricals, adductor pollicis, deep FPB | Little finger and ulnar half of the ring finger, palmar and dorsal | Pulp of the little finger |
| Radial (superficial branch) | None in the hand | Dorsoradial hand, dorsum of the thumb and radial digits to the PIP | Dorsal first web space |

Each digit has two palmar digital nerves, lying palmar to the digital arteries in the finger. The radial and ulnar arteries form the superficial and deep palmar arches. The superficial arch lies roughly at the level of the distal border of the fully extended (abducted) thumb, and the deep arch about 1 cm more proximally. Kaplan cardinal line, drawn from the apex of the first web space towards the ulnar side of the palm parallel to the proximal palmar crease, is a separate surface marking: where it crosses a line drawn down from the radial border of the middle finger lies the approximate origin of the recurrent motor branch of the median nerve, and where it meets a line from the ulnar border of the ring finger lies the hook of hamate. Most hands are dual supplied, so a single artery injury rarely threatens viability, but this must be confirmed by examination.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of the Hand`,
      content: `Assessment must be systematic so that nothing is missed. Examine both hands, the uninjured one serving as a control, with the patient seated, the forearm supported on a table and all rings and bandages removed. Document findings in writing and with a diagram, because hand injuries generate disputes and medico-legal claims, and because the next doctor needs to know what was found before surgery.`,
      subsections: [
        {
          title: `History`,
          content: `Record:

- Age, hand dominance, occupation and hobbies (a musician's little finger matters).
- Mechanism: sharp or crush, clean or contaminated, the position of the hand at the time of injury (a laceration made with the fingers flexed lies distal to the skin wound when the fingers are extended), high-pressure injection, bite or punch.
- Time of injury and time since the last meal, for theatre planning.
- First aid and any traditional or informal treatment given.
- Symptoms: numbness, weakness, inability to bend or straighten a joint.
- Past history of hand injury or disease, smoking, diabetes, sickle cell disease, HIV and other immunosuppression.
- Tetanus immunisation status and drug allergies.`,
        },
        {
          title: `Inspection and the digital cascade`,
          content: `Look at the wound, its position and contamination, swelling, colour and posture. At rest, the fingers lie in a cascade of increasing flexion from index to little finger. A finger lying straight out of line with this cascade has a divided flexor tendon until proved otherwise. The tenodesis test is especially useful in children and unconscious or uncooperative patients: passive wrist extension normally flexes the fingers and passive wrist flexion extends them; a finger that fails to move with the others has a tendon injury.

Look also for rotational deformity of the fingers: with the fingers flexed, the nails should align and the fingertips should point towards the scaphoid tubercle. Overlapping (scissoring) indicates a malrotated fracture.`,
        },
        {
          title: `Testing tendons`,
          content: `| Structure | Test | Abnormal finding |
|---|---|---|
| FDP | Hold the middle phalanx in extension and ask the patient to bend the fingertip | No active DIP flexion |
| FDS | Hold the other fingers fully extended (blocking FDP) and ask the patient to bend the tested finger | No active PIP flexion |
| FPL | Stabilise the proximal phalanx of the thumb and ask for flexion of the tip | No active thumb IP flexion |
| Extensor digitorum | Extension of the MCP joints with the interphalangeal joints relaxed | Extensor lag at the MCP |
| Central slip | Elson test: PIP flexed to 90 degrees over a table edge, patient tries to extend the middle phalanx against resistance | Weak middle phalanx extension with a rigid DIP |
| EPL | Lift the thumb off the table with the palm flat | Cannot retropulse the thumb |

Pain or weakness on resisted testing in a patient who still has movement suggests a partial tendon laceration, which must be explored. FDS to the little finger is absent or linked to the ring finger in a proportion of normal people, so always compare with the other hand.`,
        },
        {
          title: `Testing nerves and vessels`,
          content: `Test sensation before any anaesthetic. Light touch and pinprick on both sides of each digit are a minimum; two-point discrimination (normal below about 6 mm at the fingertip) is more objective. In children and uncooperative adults, the wrinkle test (denervated skin does not wrinkle after immersion in warm water for several minutes) and the sweat test help, because digital nerves also carry sympathetic fibres.

Motor tests:

- **Median**: thumb palmar abduction against resistance (abductor pollicis brevis); look for thenar wasting.
- **Ulnar**: finger abduction (first dorsal interosseous), the card test for palmar interossei, Froment sign (thumb IP flexion when pinching paper, as FPL substitutes for a weak adductor pollicis), and Wartenberg sign (persistent abduction of the little finger).
- **Radial / posterior interosseous**: wrist and finger MCP extension; the superficial radial nerve has no motor function in the hand.

Vascular assessment includes colour, capillary refill (normally under about 2 seconds), pulp turgor, temperature and bleeding from a pinprick. The Allen test assesses the contribution of the radial and ulnar arteries; the digital Allen test does the same for each digital artery.`,
        },
        {
          title: `Bones and joints`,
          content: `Palpate for tenderness, assess active and passive range of every joint, and test stability of collateral ligaments with gentle stress, comparing with the other side. Specific tests include anatomical snuffbox and scaphoid tubercle tenderness for scaphoid fracture, the Watson scaphoid shift test for scapholunate instability, and stress testing of the thumb MCP ulnar collateral ligament in full extension and in about 30 degrees of flexion. Record range of motion in degrees with a goniometer when possible, because it allows progress to be measured.`,
        },
        {
          title: `Investigations: imaging`,
          content: `The diagnosis in hand surgery is primarily clinical. Investigations confirm, stage or plan, and should answer a specific question.

- **Plain radiographs**: at least two views (posteroanterior and true lateral) of the injured part, with oblique views for the hand. A true lateral of each injured finger is essential, as PIP joint subluxation is missed on an oblique view. Scaphoid series (four views, including the ulnar deviated posteroanterior view) when a scaphoid fracture is suspected. Radiographs also detect glass, metal and gravel, and gas in soft tissue.
- **Ultrasound**: cheap and widely available; useful for tendon continuity, ganglia and other swellings, and many radiolucent foreign bodies such as wood and thorns.
- **CT**: complex intra-articular fractures, carpal fractures and scaphoid non-union planning.
- **MRI**: occult scaphoid fracture, avascular necrosis, ligament injury, soft tissue tumours and osteomyelitis. Limited availability and cost restrict its use in many Nigerian centres.`,
        },
        {
          title: `Investigations: electrodiagnosis and laboratory`,
          content: `Nerve conduction studies and electromyography confirm and grade compressive neuropathies, localise the level of a lesion and help distinguish carpal tunnel syndrome from cervical radiculopathy or polyneuropathy. They are less useful in the first weeks after acute trauma, because Wallerian degeneration takes time to develop; denervation potentials appear on EMG from about two to three weeks after injury.

Laboratory tests are guided by the clinical picture: full blood count, CRP and blood cultures in severe infection; blood glucose or HbA1c in all hand infections and in carpal tunnel syndrome and trigger finger, where diabetes is a common association; thyroid function and rheumatoid serology when indicated; haemoglobin genotype in patients of unknown sickle status before tourniquet surgery or in suspected dactylitis; and HIV screening with consent where infections are unusual or recurrent. Pus is sent for Gram stain, culture and sensitivity before antibiotics whenever possible.`,
        },
      ],
    },
    {
      title: `Emergency Management of the Injured Hand`,
      content: `The first doctor's job is to save life, save the limb and the hand, prevent infection and stiffness, and get the patient to the right surgeon at the right time. Hand injuries rarely threaten life on their own, so follow ATLS principles first in the multiply injured patient.`,
      subsections: [
        {
          title: `First aid and emergency department care`,
          content: `1. Control bleeding with direct pressure and elevation. Never clamp blindly in a wound: digital nerves lie next to the arteries and are easily crushed.
2. Remove rings at once, before swelling makes this impossible; use a ring cutter if necessary.
3. Examine fully and document, then give analgesia.
4. Irrigate the wound with saline, remove gross contamination, and cover with a moist sterile dressing. Photograph the wound if possible to avoid repeated exposure.
5. Splint in the position of safe immobilisation and elevate the hand above the heart.
6. Give tetanus prophylaxis according to immunisation status and wound type, and antibiotics for contaminated wounds, open fractures and bites.
7. Obtain radiographs, keep the patient fasted if surgery is likely, and refer.`,
        },
        {
          title: `The position of safe immobilisation`,
          content: `The collateral ligaments of the MCP joints are slack in extension and tight in flexion, because the metacarpal head is cam-shaped. The interphalangeal collateral ligaments and volar plates are under the most stretch in extension. If a hand is splinted with the MCP joints extended and the interphalangeal joints flexed, the ligaments shorten and the hand stiffens in the useless "claw" position.

The position of safe immobilisation (the Edinburgh or "intrinsic plus" position) is:

| Joint | Position |
|---|---|
| Wrist | 20–30 degrees of extension |
| MCP joints | 70–90 degrees of flexion |
| PIP and DIP joints | Full extension |
| Thumb | Palmar abduction, away from the index finger, to preserve the first web space |

Unless a specific repair requires a different position (for example after flexor tendon repair), this is how every injured hand should be splinted.`,
        },
        {
          title: `Anaesthesia, tourniquet and exploration`,
          content: `Explore any wound that may involve a deep structure, in theatre, never in a corridor. Options include regional block (brachial plexus block), intravenous regional anaesthesia, general anaesthesia, and local infiltration. Commonly quoted maximum doses are lidocaine 3–4.5 mg/kg plain (sources differ) and 7 mg/kg with adrenaline, and bupivacaine about 2 mg/kg; calculate the dose on lean body weight and record it.

**Wide awake local anaesthesia no tourniquet (WALANT)** uses lidocaine with adrenaline (commonly 1% lidocaine with 1:100,000 adrenaline, often buffered with bicarbonate) infiltrated widely to produce anaesthesia and vasoconstriction, so no tourniquet or sedation is needed. The old teaching that adrenaline must never be used in fingers is not supported by modern evidence when standard dilute concentrations are used, and phentolamine can reverse vasoconstriction if a finger remains white. WALANT allows the patient to move the repaired tendon during surgery, avoids general anaesthesia and is valuable in low-resource settings. Caution remains in patients with known peripheral vascular disease and in the crushed or devascularised digit.

A pneumatic arm tourniquet, applied over padding after exsanguination, gives a bloodless field; a common pressure is about 100 mmHg above systolic blood pressure in the upper limb, and time should be recorded and kept within accepted limits (usually under two hours). A digital tourniquet made from a glove finger must be removed and documented at the end of the operation; a forgotten digital tourniquet causes digital gangrene. Patients with sickle cell disease need careful discussion with the anaesthetist, as tourniquet use is controversial and must be weighed against the risk of crisis.`,
        },
        {
          title: `Antibiotics and tetanus`,
          content: `Clean, tidy lacerations explored and closed early do not routinely need antibiotics. Antibiotics are indicated for open fractures, heavily contaminated or crushed wounds, delayed presentation, and all bites. For open fractures, a first-generation cephalosporin such as cefazolin 2 g IV (or cefuroxime) given as soon as possible is standard, with additional Gram-negative cover for heavily contaminated (farmyard, sewage) wounds according to local protocol. For human and animal bites, amoxicillin–clavulanate (co-amoxiclav) is the usual oral choice, as it covers Eikenella corrodens, Pasteurella multocida, streptococci, staphylococci and anaerobes; IV co-amoxiclav is used for established infection. Local resistance patterns and guidelines differ, so follow the hospital antibiogram.

Tetanus remains a real risk in Nigeria. Give tetanus toxoid (or tetanus–diphtheria vaccine) to anyone not fully immunised, and human tetanus immunoglobulin for tetanus-prone wounds in incompletely immunised patients, in line with national immunisation guidance. Consider rabies post-exposure prophylaxis after dog and other mammal bites.`,
        },
        {
          title: `Hand emergencies that cannot wait`,
          content: `Some hand conditions are surgical emergencies:

- **High-pressure injection injury** (paint, grease, diesel): the entry wound looks trivial, but the material tracks widely along sheaths and causes chemical necrosis and ischaemia. These need urgent wide surgical decompression and debridement; amputation rates are high when organic solvents are involved and surgery is delayed.
- **Devascularised digit or hand**, and amputations suitable for replantation.
- **Pyogenic flexor tenosynovitis**, septic joints and fight bites.
- **Compartment syndrome of the hand** after crush or reperfusion: needs urgent fasciotomy of the dorsal and palmar interosseous, adductor pollicis, thenar and hypothenar compartments (usually through two dorsal metacarpal incisions plus thenar and hypothenar incisions), with carpal tunnel release and, if the fingers are tense, midaxial digital release.
- **Necrotising soft tissue infection**.
- **Acute carpal tunnel syndrome** after a distal radius fracture or perilunate dislocation.
- **Snake bite** with severe local envenoming: antivenom is the treatment, and fasciotomy is reserved for proven compartment syndrome.`,
        },
      ],
    },
    {
      title: `Flexor Tendon Injuries`,
      content: `Flexor tendon injuries are common after glass and knife lacerations of the palm and fingers and are a classic source of missed injuries and poor outcomes. The guiding principles are early diagnosis, primary repair by an experienced surgeon with a strong technique, preservation of the important pulleys, and early protected motion under supervised therapy.`,
      subsections: [
        {
          title: `Zones of flexor tendon injury`,
          content: `The zones (Verdan and Kleinert) guide prognosis and technique:

| Zone | Boundaries | Structures | Key points |
|---|---|---|---|
| I | Distal to FDS insertion | FDP only | Includes jersey finger avulsion; repair to bone or tendon stump |
| II | A1 pulley to FDS insertion | FDS and FDP within the fibro-osseous sheath | "No man's land"; highest risk of adhesions |
| III | Distal edge of carpal tunnel to A1 pulley | Tendons, lumbrical origins, digital nerves and arteries, superficial arch | Generally good prognosis |
| IV | Within the carpal tunnel | Nine tendons, median nerve | Often combined with median nerve injury |
| V | Proximal to the carpal tunnel | Tendons, median and ulnar nerves, radial and ulnar arteries | "Spaghetti wrist" when many structures are cut |

The thumb has its own zones (T I–T V). Zone II earned its name "no man's land" from Bunnell's teaching that primary repair there was so unrewarding that it should not be attempted. Kleinert and colleagues showed in the 1960s that primary repair with early controlled motion could give good results, and primary repair in zone II is now the standard.`,
        },
        {
          title: `Timing and indications for repair`,
          content: `Repair is ideally primary (within 24 hours) or delayed primary (within about the first two weeks), once the wound is clean. After about three to four weeks the proximal tendon retracts, the muscle shortens and the sheath collapses, and direct repair often becomes impossible; tendon grafting, often in two stages with a silicone rod (Hunter technique) to recreate the sheath, is then needed.

Partial lacerations of less than about half to 60% of the tendon width can be trimmed (to prevent triggering) and mobilised without core repair; larger partial lacerations should be repaired. Contraindications to primary repair include heavy contamination, major skin loss with no cover, and an unstable skeleton that cannot be fixed. Repair is done in theatre with a tourniquet or WALANT, magnification and fine instruments, by someone trained to do it; an unskilled repair in zone II can be worse than a delayed repair by a hand surgeon.`,
        },
        {
          title: `Operative principles`,
          content: `1. Extend the wound with zigzag (Bruner) or midlateral incisions; never make a straight longitudinal incision across a flexion crease, as it contracts.
2. Retrieve the proximal tendon end atraumatically, by milking the forearm, flexing the wrist, or passing a catheter through the sheath; avoid repeated grasping inside the sheath.
3. Open the sheath through small windows between pulleys where possible. If a pulley blocks the repair from gliding, it may be vented (divided over a short length): Tang and others accept venting of A4 entirely or of part of A2 (up to about half to two-thirds of its length) provided the other annular pulleys are intact, but A2 and A4 must never both be lost.
4. Perform a core suture with at least four strands crossing the repair site, using 3-0 or 4-0 non-absorbable braided or monofilament suture, with a purchase of at least 7–10 mm from the cut end. Repair strength is roughly proportional to the number of strands.
5. Add a running epitendinous (peripheral) suture with 6-0 monofilament to smooth the repair and add strength.
6. Repair both FDP and FDS in zone II if the sheath will accommodate them; if not, repair FDP and one slip of FDS or excise FDS to reduce bulk.
7. Repair divided digital nerves at the same sitting.
8. Close the skin loosely and splint in a dorsal blocking splint.`,
        },
        {
          title: `Rehabilitation after flexor repair`,
          content: `A dorsal blocking splint holds the wrist in neutral to slight flexion (older protocols used 20–30 degrees of flexion; many current active motion protocols use neutral or slight extension, which reduces flexor tension), the MCP joints in about 50–70 degrees of flexion and the interphalangeal joints straight against the splint, so the repair is not stretched by active extension. Within the first few days, therapy begins:

- **Passive motion protocols** (Duran): the therapist or patient passively flexes and extends the joints within the splint.
- **Dynamic traction protocols** (Kleinert): elastic bands pull the fingers into flexion; the patient actively extends against them to the splint.
- **Early active motion protocols**: with strong four-strand or six-strand repairs, gentle active flexion ("place and hold" or true active flexion through part range) within the splint is now widely preferred, and gives better motion with acceptable rupture rates.

Protection lasts about 6 weeks, with gradual strengthening from about 8 weeks and return to heavy use at about 12 weeks. Children under about 10 years and uncooperative patients cannot follow these regimes and are usually immobilised in a cast for 3–4 weeks; children tend to regain motion well.`,
        },
        {
          title: `Complications of flexor tendon repair`,
          content: `| Complication | Cause | Management |
|---|---|---|
| Adhesions | Scarring between tendon and sheath | Therapy; tenolysis after at least 3–6 months when passive motion is full and soft tissues are soft |
| Rupture | Excessive force, weak repair, non-compliance | Urgent re-repair if recognised early; later, grafting |
| Joint contracture | Prolonged flexed posture, volar plate tightening | Splinting, therapy, release |
| Bowstringing | Loss of A2 or A4 pulley | Pulley reconstruction |
| Quadriga effect | Over-advancing FDP of one finger limits the others | Avoid advancing FDP more than about 1 cm |
| Lumbrical plus finger | Lax FDP repair or graft too long; paradoxical IP extension on attempted flexion | Lumbrical release |

Jersey finger (avulsion of FDP from the distal phalanx, typically of the ring finger when grabbing a jersey) is classified by Leddy and Packer according to the level of retraction and any bone fragment. Retraction into the palm disrupts the vincula and should be repaired within about 7–10 days.`,
        },
      ],
    },
    {
      title: `Extensor Tendon Injuries`,
      content: `Extensor tendons are superficial and thin on the dorsum and are injured by lacerations, crush, burns and closed avulsions. They are more easily repaired than flexors but are less forgiving than often believed: a small loss of length causes a lag, and adhesions to the underlying bone limit flexion. They are described in zones, with odd-numbered zones over joints.

| Zone | Level | Typical injury |
|---|---|---|
| I | DIP joint | Mallet finger |
| II | Middle phalanx | Laceration, partial injuries |
| III | PIP joint | Central slip injury, boutonnière deformity |
| IV | Proximal phalanx | Laceration of a broad, thin tendon |
| V | MCP joint | Fight bite; sagittal band rupture |
| VI | Metacarpal | Laceration; juncturae may mask injury |
| VII | Wrist, under the retinaculum | Laceration; adhesions under the retinaculum |
| VIII | Distal forearm | Musculotendinous junction injuries |
| IX | Mid and proximal forearm | Muscle belly injuries |

In the thumb, zones T I–T V are used. Note that in zone VI a divided extensor digitorum may be masked because the juncturae tendinum allow some MCP extension from the neighbouring tendons.`,
      subsections: [
        {
          title: `Mallet finger`,
          content: `Mallet finger is a disruption of the terminal extensor tendon at or near its insertion, usually from forced flexion of the extended fingertip (a ball striking the finger). The DIP joint droops and cannot be actively extended. It may be purely tendinous or associated with an avulsion fracture of the dorsal lip of the distal phalanx (Doyle classification separates closed, open, and fracture types).

Most closed mallet injuries, including small bony mallets, are treated with a splint that holds the DIP in extension (or very slight hyperextension) continuously for 6–8 weeks, followed by night splinting for a further few weeks. The PIP joint is left free. The patient must understand that if the DIP is allowed to flex at any time during the first weeks, the clock restarts; the splint is changed with the finger supported flat on a table. Surgery is considered for open injuries, a large fracture fragment with volar subluxation of the distal phalanx, and failed splintage in selected cases. Untreated mallet finger can progress to a swan-neck deformity, as the extensor force concentrates on the PIP joint.`,
        },
        {
          title: `Central slip injury and boutonnière deformity`,
          content: `Rupture or laceration of the central slip over the PIP joint allows the lateral bands to slip palmar to the axis of the PIP joint. They then flex the PIP and hyperextend the DIP: the boutonnière (buttonhole) deformity. The deformity often develops one to three weeks after the injury, so it is commonly missed at first presentation when the patient can still extend the finger through the intact lateral bands. The Elson test detects a central slip injury early.

Closed injuries are treated by splinting the PIP joint in full extension for about 6 weeks, leaving the DIP free and encouraging active DIP flexion, which pulls the lateral bands dorsally. Open injuries are repaired and then splinted. Established fixed boutonnière deformities are difficult to correct and require prolonged serial splinting before any surgery.`,
        },
        {
          title: `Fight bites and sagittal band injuries`,
          content: `A small wound over the MCP joint from a punch that struck a tooth is a human bite until proved otherwise, whatever the patient says. With the fist clenched, the tooth penetrates skin, extensor tendon and capsule; when the fingers are extended, these layers slide apart and seal off the joint, trapping oral bacteria inside. The result is septic arthritis, which can destroy the metacarpal head.

Management: radiograph (for a tooth fragment or a metacarpal head fracture), formal exploration in theatre with the finger flexed to line up the layers, joint washout, leaving the wound open, IV co-amoxiclav, elevation and early mobilisation. Never close a fight bite primarily.

Sagittal band rupture (often of the radial band of the middle finger) lets the extensor tendon dislocate ulnarward into the valley between metacarpal heads during flexion; acute cases can be splinted with the MCP held in extension, and chronic ones require repair or reconstruction.`,
        },
        {
          title: `Repair and rehabilitation`,
          content: `Over the fingers (zones I–IV) the tendon is thin and flat and is repaired with fine (4-0 or 5-0) running or figure-of-eight sutures; over the hand and wrist (zones V–VIII) core sutures similar to flexor techniques can be used. Retinacular injuries in zone VII are repaired with partial retinacular release to prevent adhesions.

After repair, options are static splinting (wrist in extension, MCP joints in slight flexion), relative motion extension splinting (a yoke that holds the injured finger in slightly more MCP extension than its neighbours, allowing early functional use) or dynamic splinting. Relative motion orthoses are simple, cheap and allow patients to return to light work early, which suits our setting well.`,
        },
      ],
    },
    {
      title: `Peripheral Nerve Injuries in the Hand and Wrist`,
      content: `Nerve injuries determine the long-term function of the hand more than any other injury. An insensate hand is a blind hand: the patient cannot feel what they hold, injures and burns themselves, and does not use the hand naturally even when motor function is preserved.`,
      subsections: [
        {
          title: `Classification of nerve injury`,
          content: `| Seddon | Sunderland | Pathology | Tinel sign advancing | Prognosis without surgery |
|---|---|---|---|---|
| Neurapraxia | First degree | Local conduction block, often demyelination; axons intact | No | Full recovery in days to weeks |
| Axonotmesis | Second degree | Axons divided; endoneurium intact | Yes | Good; regeneration along intact tubes |
| Axonotmesis | Third degree | Axons and endoneurium divided; perineurium intact | Yes | Incomplete, with misdirection |
| Axonotmesis | Fourth degree | Only epineurium intact; neuroma in continuity | No useful advance | Poor; needs excision and repair or grafting |
| Neurotmesis | Fifth degree | Complete transection | No | None without repair |

Mackinnon added a sixth degree for a mixed pattern of different grades within one nerve. After axonal division, the distal segment undergoes Wallerian degeneration. Regenerating axons grow at about 1 mm per day (often quoted as 1–3 mm/day, slower in adults and proximally), so the distance from the injury to the target muscle determines whether motor recovery is possible before the motor end plates degenerate, which happens over roughly 12–18 months.`,
        },
        {
          title: `Clinical pictures of the major nerves`,
          content: `| Lesion | Motor deficit | Sensory loss | Typical sign |
|---|---|---|---|
| Median at the wrist (low) | Thenar paralysis; loss of opposition and palmar abduction | Palmar radial three and a half digits | Ape-hand with thenar wasting |
| Median at the elbow (high) | As above plus FPL, FDP index and middle, FDS, pronators | As above plus palmar cutaneous branch territory | Hand of benediction on attempted fist; cannot make an "OK" circle if the AIN is involved |
| Ulnar at the wrist (low) | Intrinsic paralysis | Little and ulnar ring finger | Marked claw of ring and little fingers |
| Ulnar at the elbow (high) | As above plus FCU and FDP ring and little | As above plus dorsal ulnar hand | Less clawing (ulnar paradox) |
| Radial at the humerus | Wrist drop and finger drop | Dorsal first web space | Wrist drop |
| Posterior interosseous | Finger and thumb drop; wrist extends with radial deviation | None | Finger drop without wrist drop |

The ulnar paradox: a high ulnar lesion paralyses FDP to the ring and little fingers as well as the intrinsics, so the fingers do not flex at the interphalangeal joints and the claw looks less severe than in a low lesion, even though the injury is worse. As the nerve recovers and FDP is reinnervated, the claw can paradoxically become more obvious.`,
        },
        {
          title: `Principles of nerve repair`,
          content: `Sharp nerve transections in a clean wound are repaired primarily, ideally within the first days. Crushed or avulsed nerves may be tagged with a marking suture and repaired later once the zone of injury declares itself, usually within three weeks.

1. Trim back to healthy fascicles under magnification.
2. Align the nerve using the epineurial vessels and the fascicular pattern.
3. Perform a tension-free epineurial repair with 8-0 to 10-0 nylon; a group fascicular repair may be used where motor and sensory groups are distinct (for example the motor branch of the ulnar nerve at the wrist).
4. If the ends cannot be brought together without tension with the joints in a neutral position, bridge the gap with a nerve graft (commonly the sural nerve, or the medial or lateral antebrachial cutaneous nerve for digital nerves) or, for short digital gaps, a conduit or processed allograft where available.
5. Splint for about 3 weeks to protect the repair.

Prognosis is better in children, in distal and pure sensory or pure motor nerves, in sharp injuries and in early repair. In adults, protective sensation is usually regained after digital nerve repair, but normal two-point discrimination is uncommon. For irreparable or late lesions, tendon transfers restore key functions; for example, extensor indicis or FDS of the ring finger can restore opposition, and standard transfers restore wrist, finger and thumb extension after radial nerve palsy.`,
        },
      ],
    },
    {
      title: `Fractures and Dislocations of the Hand and Wrist`,
      content: `Hand fractures are among the commonest fractures in the body. Most can be treated non-operatively, but the guiding aim is not radiographic perfection; it is a stable skeleton that allows early movement. A well-aligned fracture that has been immobilised for eight weeks with the joints in the wrong position may leave a stiffer hand than a slightly imperfect one mobilised at three weeks.

General principles:

- Look for and correct rotation clinically; even a few degrees of malrotation causes scissoring of the fingers in flexion.
- Decide whether the fracture is stable (it stays reduced through a functional range) or unstable (spiral and oblique shaft fractures, comminuted, intra-articular displaced, multiple fractures).
- Stable fractures: buddy strapping or a short period of splinting in the safe position, then early motion.
- Unstable fractures: closed reduction and percutaneous Kirschner wire (K-wire) fixation, or open reduction and internal fixation with lag screws or plates when rigid fixation is required to allow early motion.
- Open fractures: debridement, antibiotics, stabilisation and soft tissue cover.`,
      subsections: [
        {
          title: `Metacarpal fractures`,
          content: `The metacarpal neck fracture of the little finger (boxer's fracture) follows punching and is the commonest metacarpal fracture. Always check for a fight bite. Apex dorsal angulation is well tolerated in the mobile ulnar rays: commonly accepted limits are up to about 10–15 degrees for the index and middle, and roughly 30–40 degrees for the ring and 40–50 degrees for the little finger, although sources differ. Rotational deformity is never accepted. Most boxer's fractures are treated with buddy strapping or a short ulnar gutter splint and early motion.

Metacarpal shaft fractures that are spiral, oblique with shortening or malrotation, or multiple are fixed with K-wires, lag screws or plates. Fracture-dislocations of the ring and little carpometacarpal joints are easily missed on posteroanterior films; a lateral and an oblique view are needed.`,
        },
        {
          title: `Thumb base fractures and ligament injuries`,
          content: `| Injury | Description | Management |
|---|---|---|
| Bennett fracture | Two-part intra-articular fracture of the first metacarpal base; small volar ulnar fragment held by the volar (anterior) oblique ligament; shaft pulled proximally, radially and dorsally by abductor pollicis longus and adducted by adductor pollicis | Closed reduction and percutaneous K-wire fixation, or open reduction |
| Rolando fracture | Comminuted (Y or T-shaped) intra-articular fracture of the base | Fixation if large fragments; otherwise traction or external fixation |
| Extra-articular base fracture | Transverse or oblique, outside the joint | Often managed in a thumb spica if angulation is acceptable |
| Gamekeeper's or skier's thumb | Rupture of the ulnar collateral ligament of the thumb MCP joint | Partial: thumb spica for about 6 weeks; complete or Stener lesion: surgical repair |

In a **Stener lesion**, the torn ulnar collateral ligament comes to lie superficial to the adductor pollicis aponeurosis and cannot heal back to bone, so surgery is required. Stress the joint in both full extension (testing the accessory collateral ligament and volar plate) and about 30 degrees of flexion (testing the proper collateral ligament), after a local anaesthetic block if pain prevents examination, and take radiographs first to exclude an undisplaced avulsion fracture. Laxity greater than about 30–35 degrees, more than about 15 degrees greater than the other side, or the absence of a firm end point suggests a complete rupture; laxity in both positions suggests rupture of both components. Thresholds vary between sources, and ultrasound or MRI can help when the examination is equivocal.`,
        },
        {
          title: `Phalangeal fractures and joint injuries`,
          content: `Proximal phalanx fractures tend to angulate with the apex palmar, because the interossei flex the proximal fragment and the extensor mechanism extends the distal one. Undisplaced stable fractures are buddy-strapped; unstable ones are reduced and pinned.

PIP joint injuries are the most important injuries in the finger, because this joint is unforgiving and stiffens easily:

- **Volar plate avulsion** (hyperextension injury, small fragment): short splintage or buddy strapping and early motion.
- **Dorsal PIP dislocation**: closed reduction under digital block, check a true lateral radiograph, and buddy strap. Irreducible dislocations need open reduction.
- **PIP fracture-dislocation** with a large volar lip fragment: unstable; extension block splinting, dynamic external fixation or open fixation.
- **Pilon fracture** of the middle phalanx base: often treated with a dynamic traction external fixator, which can be made cheaply from K-wires and rubber bands.

Distal phalanx tuft fractures are very common in crush injuries, usually with a nail bed injury, and need nail bed repair rather than bony fixation.`,
        },
        {
          title: `Scaphoid fractures`,
          content: `The scaphoid is the commonest carpal bone fractured, usually after a fall on the outstretched hand in young adults. Tenderness in the anatomical snuffbox, over the scaphoid tubercle and on axial compression of the thumb are typical. The blood supply enters mainly distally and dorsally from branches of the radial artery and flows retrograde to the proximal pole; proximal pole fractures therefore carry the highest risk of avascular necrosis and non-union.

Initial radiographs may be normal. A patient with suspicious clinical signs and normal films is immobilised and re-imaged: repeat radiographs at 10–14 days, or preferably early MRI (CT if MRI is not available) to confirm or exclude a fracture.

Management:

- **Undisplaced waist fractures**: below-elbow cast for about 6–8 weeks; inclusion of the thumb is not essential according to trial evidence. The SWIFFT trial showed that early screw fixation did not improve outcome over casting for minimally displaced waist fractures, provided non-unions found on follow-up were then fixed.
- **Displaced fractures** (more than about 1–2 mm), proximal pole fractures and fractures with carpal instability: internal fixation with a headless compression screw.
- **Non-union**: bone grafting and fixation, with vascularised grafts for avascular proximal poles. Untreated non-union progresses to scaphoid non-union advanced collapse (SNAC) and wrist arthritis.`,
        },
        {
          title: `Perilunate injuries`,
          content: `High-energy hyperextension can produce a progressive ring of ligament injury around the lunate (Mayfield stages), ending in lunate dislocation into the carpal tunnel. These injuries are missed on the posteroanterior film in a busy emergency department; the lateral film shows the lunate tipped volarly ("spilled teacup") and loss of the normal collinear alignment of radius, lunate and capitate. Acute median nerve compression is common. They need urgent reduction and, usually, open repair and fixation. Missed injuries do badly.`,
        },
      ],
    },
    {
      title: `Fingertip Injuries, Amputations and Soft Tissue Cover`,
      content: `Fingertip injuries are the commonest hand injuries in many emergency departments, from doors, machines, knives and crush. The goals are a durable, sensate, painless tip of good length, a nail that grows well where possible, preserved joint motion and early return to work. These goals sometimes conflict, and the patient's occupation and wishes shape the decision.`,
      subsections: [
        {
          title: `Nail bed injuries`,
          content: `A subungual haematoma under an intact nail with intact nail folds can be decompressed by trephining the nail if it is painful; routine nail removal is not needed. When the nail is avulsed or the nail fold disrupted, or when there is a displaced tuft fracture, the nail plate is removed, the nail bed is repaired with fine absorbable sutures (6-0 or 7-0) under magnification, and the nail (or a substitute such as foil) is replaced under the nail fold to splint it and prevent adhesion of the fold (synechia). Crushed fingertips with a nail bed laceration over a distal phalanx fracture are open fractures.

In children, a Seymour fracture is a displaced physeal fracture of the distal phalanx with the nail bed trapped in the fracture; it looks like a mallet finger but is an open fracture that needs washout, removal of the interposed nail bed, reduction and antibiotics.`,
        },
        {
          title: `Classifying and treating tip loss`,
          content: `The Allen classification describes the level of tip amputation:

| Allen type | Level | Usual treatment |
|---|---|---|
| I | Pulp only, distal to the bone | Healing by secondary intention (dressings) or skin graft |
| II | Pulp and nail bed, distal to the bone | Secondary healing or local flap |
| III | Through the distal phalanx, distal to the lunula | Local flap (V–Y advancement), or terminalisation |
| IV | Proximal to the lunula | Terminalisation with shortening, or replantation in selected cases |

Wounds of less than about 1 cm² with no exposed bone heal remarkably well by secondary intention with simple dressings, often with better sensation and contour than a graft, especially in children. With exposed bone, options include:

- **Volar V–Y advancement flap (Atasoy)** for transverse or dorsal-oblique amputations.
- **Lateral V–Y flaps (Kutler)**.
- **Moberg volar advancement flap** for the thumb.
- **Cross-finger flap** from the dorsum of the adjacent finger for volar-oblique defects.
- **Thenar flap** for index and middle fingertips in younger patients (risk of PIP stiffness in older ones).
- **Homodigital or heterodigital island flaps** in specialised hands.
- **Terminalisation (revision amputation)**: shortening the bone to allow closure, with traction neurectomy of digital nerves to reduce painful neuroma, and trimming of the germinal matrix to avoid nail remnants.`,
        },
        {
          title: `Replantation and revascularisation`,
          content: `Replantation reattaches a completely amputated part; revascularisation restores blood flow to an incompletely amputated, devascularised part. Both require microsurgical skills, operating microscope, fine instruments and sutures, and a trained team, which are available in only a few Nigerian centres.

**Relative indications** (strong case for replantation):

- Thumb amputation.
- Multiple digit amputations.
- Amputation through the palm, wrist or forearm (with careful consideration of muscle ischaemia time).
- Almost any part in a child.
- Single digit amputation distal to the FDS insertion (zone I), where good function is expected.

**Relative contraindications**: severe crush or avulsion (the "ribbon sign" in vessels indicates avulsion), multiple levels of injury, severe associated injuries or medical illness, prolonged warm ischaemia, and single digit amputations proximal to the FDS insertion in adults, especially of the index finger, which tends to be bypassed by the rest of the hand if stiff.

**Transport of the amputated part**: clean off gross contamination, wrap in gauze moistened with saline, place in a sealed plastic bag, and put the bag in a container of ice and water. The part must never be in direct contact with ice, which causes freezing injury. Digits, which contain little muscle, tolerate cold ischaemia far better than major limb segments; a commonly quoted guide is up to about 12 hours warm and 24 hours cold for digits, and much less (around 6 hours warm) for parts containing muscle.

The order of replantation is classically: bone shortening and fixation, extensor tendon, flexor tendons, arteries, nerves, veins, then skin, although the sequence is adapted to circumstances.`,
        },
        {
          title: `Skin cover for larger hand defects`,
          content: `The reconstructive ladder applies to the hand, but the aim is supple, durable cover that allows tendon gliding and early movement.

| Defect | Options |
|---|---|
| Superficial defect with a vascular bed | Split-thickness skin graft (dorsum) or full-thickness graft (palm, fingers) |
| Exposed tendon without paratenon, bone or joint, small | Local flaps: cross-finger, rotation, transposition flaps |
| Larger dorsal hand defects | Reverse radial forearm flap, posterior interosseous artery flap |
| Large or degloving defects, especially in resource-limited settings | Pedicled groin flap or abdominal flap, divided at about 3 weeks |
| Complex defects in specialised centres | Free flaps (anterolateral thigh, lateral arm) |

The pedicled groin flap, based on the superficial circumflex iliac artery, remains a workhorse in Nigerian practice for degloving injuries and major dorsal defects: it is reliable, needs no microsurgery and leaves an acceptable donor site, though it requires a second stage and some shoulder and elbow exercises to prevent stiffness while the hand is attached.`,
        },
      ],
    },
    {
      title: `Hand Infections: An Outline`,
      content: `Hand infections are common in Nigeria, often presenting late after self-medication, and they cause a great deal of avoidable stiffness and amputation. The detailed anatomy of the spaces and the operative approaches are covered in the separate library lecture on hand infections; the essentials for this overview are summarised here.

| Infection | Key features | Treatment |
|---|---|---|
| Paronychia | Infection of the nail fold; acute is usually Staphylococcus aureus | Antibiotics if early; drainage by elevating the nail fold, with partial nail removal if pus is under the nail |
| Felon (pulp space infection) | Closed-space infection of the septated pulp; severe throbbing pain | Incision and drainage (midlateral or volar longitudinal), avoiding the tactile pad and neurovascular bundles |
| Pyogenic flexor tenosynovitis | Kanavel signs: fusiform swelling, flexed posture, sheath tenderness, pain on passive extension | Urgent surgical drainage and irrigation of the sheath, IV antibiotics |
| Deep space infection (thenar, midpalmar) | Palmar swelling, loss of palmar concavity, dorsal oedema | Surgical drainage |
| Septic arthritis and fight bite | Wound over a joint, painful swollen joint | Exploration, washout, IV co-amoxiclav |
| Necrotising soft tissue infection | Pain out of proportion, systemic toxicity, skin changes | Emergency radical debridement, resuscitation, broad-spectrum antibiotics |

Remember diabetes, HIV, sickle cell disease and malnutrition as host factors; mycobacterial and fungal infections in chronic, indolent swellings; and herpetic whitlow, which must not be incised.`,
    },
    {
      title: `Compressive Neuropathies, Tendinopathies and Common Elective Conditions`,
      content: `These conditions make up most of the elective hand surgery clinic. They are rarely dangerous, but they cause pain, disability and lost sleep, and they reward accurate diagnosis and simple, well-performed treatment.`,
      subsections: [
        {
          title: `Carpal tunnel syndrome`,
          content: `Carpal tunnel syndrome is compression of the median nerve under the transverse carpal ligament, the commonest compressive neuropathy. It is more common in women and in middle age, and it is associated with pregnancy, diabetes, hypothyroidism, rheumatoid arthritis, obesity, renal failure with dialysis, acromegaly, amyloidosis, wrist fractures and repetitive vibration exposure, though most cases are idiopathic.

**Symptoms**: numbness and tingling in the median nerve distribution (thumb, index, middle and radial ring finger), typically waking the patient at night and relieved by shaking the hand (the flick sign). Clumsiness and dropping objects follow; thenar wasting and weakness of palmar abduction are late signs. The palm is spared because the palmar cutaneous branch passes superficial to the ligament; sensory loss over the thenar eminence points to a more proximal lesion.

**Signs and tests**: Tinel sign over the carpal tunnel, Phalen test (sustained wrist flexion reproduces symptoms within about a minute), and the Durkan carpal compression test, which is among the more sensitive. Nerve conduction studies confirm the diagnosis and grade severity, and are especially useful when the diagnosis is uncertain, before surgery in atypical cases, and when cervical radiculopathy or polyneuropathy coexist.

**Treatment**:

- Mild or intermittent symptoms, or symptoms in pregnancy: a neutral wrist night splint, treating associated conditions, and activity modification. Symptoms in pregnancy usually resolve after delivery.
- Corticosteroid injection into the carpal tunnel (avoiding the median nerve) gives relief in many patients, though symptoms often recur.
- Surgical release (open or endoscopic division of the transverse carpal ligament) is indicated for persistent or severe symptoms, constant numbness, thenar wasting or weakness, and severe electrodiagnostic findings. Open release under local anaesthesia (often WALANT) is effective, cheap and suits our setting. The incision is placed in line with the radial border of the ring finger to avoid the recurrent motor branch and palmar cutaneous branch.

Complications of release include incomplete release (the commonest cause of persistent symptoms), injury to the recurrent motor branch or palmar cutaneous branch, pillar pain and, rarely, complex regional pain syndrome.`,
        },
        {
          title: `Ulnar nerve compression`,
          content: `Cubital tunnel syndrome (compression at the elbow) is the second commonest compressive neuropathy. Patients have numbness of the little and ring fingers, often worse with elbow flexion, and later intrinsic weakness, wasting of the first dorsal interosseous and clawing. Sensation over the dorsal ulnar hand is affected because the dorsal cutaneous branch arises proximal to the wrist; this distinguishes it from compression in Guyon canal at the wrist, where dorsal sensation is spared. Treatment is avoidance of prolonged elbow flexion, night splinting, and surgical decompression (in situ release or anterior transposition) for persistent or motor symptoms. Guyon canal compression is often caused by a ganglion, hook of hamate fracture or ulnar artery thrombosis (hypothenar hammer syndrome).`,
        },
        {
          title: `Trigger finger and trigger thumb`,
          content: `Stenosing tenosynovitis of the flexor sheath at the A1 pulley causes painful catching, clicking or locking of the digit, usually worse in the morning. A tender nodule is palpable at the A1 pulley over the metacarpal head. It is common in middle-aged women and in diabetes, rheumatoid arthritis and gout. The Green grading describes progression from pain and tenderness (grade I), through catching that the patient can actively correct (grade II), to locking that requires passive correction or prevents full flexion (grade III), and finally a fixed flexion contracture (grade IV).

Treatment is a corticosteroid injection into the flexor sheath (for example triamcinolone acetonide 10–20 mg or methylprednisolone 20–40 mg with local anaesthetic), which relieves symptoms in a majority of non-diabetic patients; results are less durable in diabetes. Surgical release of the A1 pulley (open, or percutaneous in experienced hands) is indicated for failure of one or two injections, a locked digit, or patient preference. Never divide the A2 pulley. In the thumb, the radial digital nerve lies just under the skin and is at risk during release.

Paediatric trigger thumb presents as a fixed flexion of the thumb interphalangeal joint in a toddler, often with a palpable nodule (Notta nodule). It is not usually congenital at birth, and some resolve spontaneously; release is offered if it persists.`,
        },
        {
          title: `de Quervain tenosynovitis`,
          content: `This is stenosing tenosynovitis of the first dorsal compartment (abductor pollicis longus and extensor pollicis brevis), causing pain over the radial styloid on thumb and wrist movement. It is common in mothers of infants (from repeated lifting of the baby) and in repetitive work. The Eichhoff test (thumb clasped in the fist, wrist ulnar-deviated) is commonly labelled Finkelstein test; it reproduces sharp pain, though it is also painful in many normal wrists, so compare sides. The differential diagnosis includes thumb base osteoarthritis, scaphoid pathology and intersection syndrome.

Treatment is a thumb spica splint, analgesia and corticosteroid injection into the compartment, which is effective in most patients. Surgical release of the first compartment is reserved for failures; it must release a separate extensor pollicis brevis subcompartment if present and must protect the superficial radial nerve branches, injury to which causes a painful neuroma.`,
        },
        {
          title: `Dupuytren disease`,
          content: `Dupuytren disease is a benign fibroproliferative disorder of the palmar and digital fascia driven by myofibroblasts, forming nodules and then cords that pull the fingers into flexion. It is strongly inherited, most common in men of northern European descent, and increases with age; it is associated with diabetes, smoking, alcohol excess, antiepileptic drugs and manual work. It is uncommon in people of black African descent, though cases are reported, so it is rarely seen in our clinics. Ectopic disease includes Garrod knuckle pads, plantar fibromatosis (Ledderhose disease) and penile fibromatosis (Peyronie disease); together with early onset and a strong family history, these form the "Dupuytren diathesis", predicting aggressive disease and recurrence.

The ring and little fingers are most often affected, with MCP and PIP flexion contractures. Intervention is offered when function is impaired, usually when the patient cannot place the hand flat on a table (positive Hueston tabletop test), with an MCP contracture of about 30 degrees or any significant PIP contracture. MCP contractures correct more reliably than PIP contractures. Options include percutaneous needle fasciotomy (less invasive, higher recurrence), collagenase injection (where available), limited fasciectomy (the commonest open operation) and dermofasciectomy with full-thickness skin graft for recurrent or diathesis disease. Complications include digital nerve and artery injury, haematoma, skin necrosis, complex regional pain syndrome and recurrence.`,
        },
        {
          title: `Ganglia and other swellings`,
          content: `The ganglion is the commonest swelling of the hand and wrist: a mucin-filled cyst arising from a joint capsule or tendon sheath. The dorsal wrist ganglion, arising from the scapholunate region, is the commonest; volar wrist ganglia lie close to the radial artery. Seed ganglia arise from the flexor sheath at the A1 or A2 pulley, and mucous cysts arise from the DIP joint in association with osteoarthritis. They transilluminate and are confirmed by ultrasound when doubt exists.

Many resolve spontaneously, and reassurance is reasonable; aspiration has a high recurrence rate. Excision, including the stalk and a cuff of capsule, is offered for pain, functional impairment or patient preference, with the patient warned about recurrence and, for volar ganglia, radial artery injury. Other common swellings include giant cell tumour of tendon sheath, epidermoid inclusion cysts (after penetrating injury), lipomas, glomus tumours (exquisitely painful subungual lesions with cold sensitivity) and enchondromas, the commonest primary bone tumour of the hand, which often present with a pathological fracture. Any rapidly growing, painful or fixed mass needs imaging and biopsy planned with tumour principles in mind.`,
        },
        {
          title: `Osteoarthritis and rheumatoid arthritis of the hand`,
          content: `**Osteoarthritis** of the hand affects the DIP joints (Heberden nodes), the PIP joints (Bouchard nodes) and, most disablingly, the thumb carpometacarpal (trapeziometacarpal) joint. Thumb base arthritis is commonest in postmenopausal women and causes pain at the base of the thumb on pinch, writing, opening jars and turning keys. The grind test (axial compression and rotation of the thumb metacarpal on the trapezium) reproduces pain and crepitus. In advanced disease the metacarpal adducts and subluxes radially, and the MCP joint hyperextends to compensate, giving a Z-shaped thumb and a narrowed first web space.

| Eaton–Littler stage | Radiographic features |
|---|---|
| I | Normal or slightly widened joint from synovitis; no osteophytes |
| II | Slight joint narrowing; osteophytes or loose bodies smaller than 2 mm |
| III | Marked narrowing; osteophytes or loose bodies of 2 mm or more |
| IV | As stage III, with scaphotrapezial (pantrapezial) arthritis |

Treatment starts with a hand-based thumb splint, activity modification, analgesia (topical or oral NSAIDs where safe) and corticosteroid injection, which helps early disease more than late. Surgery is offered for persistent pain: trapeziectomy, with or without ligament reconstruction and tendon interposition, is the commonest operation; trials have not shown a consistent advantage of the added procedures over simple trapeziectomy. Arthrodesis suits some young manual workers who need a strong, stable pinch, and joint replacement is used in selected centres. The radiograph often looks worse than the symptoms, so treat the patient, not the film.

**Rheumatoid arthritis** begins as synovitis and destroys joints, ligaments and tendons. Typical features are MCP volar subluxation with ulnar drift of the fingers, swan-neck and boutonnière deformities, a Z-shaped (Nalebuff type) thumb, dorsal wrist synovitis and a prominent, unstable distal ulna (caput ulnae). Attrition of the extensor tendons over the distal ulna causes rupture that starts with the little finger and progresses radially (Vaughan-Jackson lesion), and a scaphoid osteophyte can rupture FPL (Mannerfelt–Norman lesion).

When a rheumatoid patient suddenly cannot extend the fingers at the MCP joints, consider four causes: tendon rupture, extensor tendon dislocation into the valley between metacarpal heads, MCP joint subluxation or dislocation, and posterior interosseous nerve compression by elbow synovitis. The tenodesis test separates them: wrist flexion extends the fingers if the tendons are intact (as in nerve palsy), but not after rupture. Modern disease-modifying drugs, prescribed by the rheumatologist, have made severe deformity much less common. Surgery includes tenosynovectomy to prevent rupture, tendon transfer or side-to-side repair after rupture (for example extensor indicis to extensor digiti minimi), excision of the distal ulna, MCP silicone arthroplasty and wrist arthrodesis. Ruptures are best treated early, because each further rupture makes reconstruction harder.`,
        },
      ],
    },
    {
      title: `Burns, Contractures and Special Patient Groups`,
      content: `Burns of the hand, especially in children who fall into domestic fires or kerosene accidents, are common in Nigerian practice and frequently end in disabling contractures when managed without splinting and therapy. Thermal injury of the dorsum tends to produce the claw deformity: MCP hyperextension, interphalangeal flexion and adduction of the thumb, the reverse of the safe position.`,
      subsections: [
        {
          title: `Acute burns and post-burn contractures`,
          content: `In acute hand burns:

1. Elevate and splint in the position of safe immobilisation from the first day.
2. Perform escharotomy for circumferential full-thickness burns of the hand and fingers that threaten perfusion, through midaxial incisions in the fingers (commonly on the ulnar side of the index, middle and ring fingers and the radial side of the thumb and little finger, sparing the contact surfaces) and dorsal incisions over the interosseous spaces on the hand.
3. Excise and graft deep dermal and full-thickness burns early, using sheet split-thickness grafts on the dorsum, and begin movement as soon as the graft has taken.
4. Use pressure garments and scar management for hypertrophic scarring.

Established contractures are released, and the defect is resurfaced with full-thickness grafts, local flaps (Z-plasty, multiple Z-plasty, the five-flap plasty) or distant flaps. Web space contractures, thumb adduction contractures and palmar contractures in children (which also impair hand growth) are common. Release is followed by months of splinting to prevent recurrence. Electrical injuries, often from domestic or industrial high-voltage contact, cause deep muscle necrosis far beyond the visible skin wound and frequently require fasciotomy and serial debridement.`,
        },
        {
          title: `Children`,
          content: `Children are not small adults in hand surgery:

- Examination is difficult; use observation of play, the tenodesis test, the wrinkle test, and examination under anaesthesia when in doubt.
- Fractures often involve the physis (Salter–Harris classification) and remodel well in the plane of joint motion, but rotation does not remodel.
- Seymour fracture is an open fracture and must be recognised.
- Nerve recovery is much better than in adults, and replantation of almost any part is justified.
- Flexor tendon rehabilitation usually uses cast immobilisation for 3–4 weeks rather than complex protocols.
- Burns and fingertip crush injuries (doors, grinding machines) are common.
- Congenital differences (polydactyly, syndactyly, thumb hypoplasia, constriction ring syndrome) are referred to the paediatric hand service; in West Africa, postaxial polydactyly is common and is often ligated in the neonatal period when it is a small pedunculated digit.
- Non-accidental injury must be considered when the story does not fit the injury.`,
        },
        {
          title: `The elderly and pregnant patient`,
          content: `In older patients, joints stiffen more quickly, bone is osteoporotic (so fixation must be planned accordingly), skin is fragile, and comorbidities such as diabetes, cardiovascular disease and anticoagulant use affect anaesthetic and wound choices. Early motion is even more important than in the young, and a stable fracture with slight deformity treated with early movement may give the best function. Degenerative conditions, especially thumb base osteoarthritis, Heberden and Bouchard nodes and mucous cysts, and Dupuytren disease, are common in this group.

In pregnancy, carpal tunnel syndrome and de Quervain tenosynovitis are common because of fluid retention and hormonal changes, and both often settle after delivery; splints are first-line, and surgery is reserved for severe or progressive cases. For trauma in pregnancy, regional and local anaesthesia (including WALANT) avoid many of the risks of general anaesthesia, radiographs are taken with abdominal shielding when indicated, and drug choices must be safe in pregnancy; tetracyclines, for example, are avoided.`,
        },
      ],
    },
    {
      title: `Complications, Rehabilitation and Outcome`,
      content: `Hand surgery is judged by function months after the operation. Rehabilitation, prevention of complications and honest outcome measurement are part of the surgeon's responsibility.`,
      subsections: [
        {
          title: `Common complications`,
          content: `| Complication | Features | Prevention and treatment |
|---|---|---|
| Stiffness | The commonest complication of hand injury | Safe immobilisation, elevation, early motion, oedema control |
| Infection | Pain, swelling, discharge, systemic upset | Thorough debridement, antibiotics when indicated, prompt drainage |
| Tendon adhesions | Active motion much less than passive motion | Early protected motion; tenolysis later |
| Painful neuroma | Tender, burning point over a cut nerve end | Avoid by repair or traction neurectomy; excision and burial or targeted reinnervation |
| Malunion | Rotational or angular deformity, scissoring | Recognise and correct early; corrective osteotomy |
| Non-union | Persistent pain and movement at a fracture | Grafting and fixation |
| Complex regional pain syndrome | Pain out of proportion, swelling, colour and temperature change, stiffness | Early recognition, therapy, analgesia, multidisciplinary pain care |
| Cold intolerance | Common after digital injury and replantation | Usually improves over time |

Complex regional pain syndrome is diagnosed using the Budapest criteria and is treated with early graded movement, desensitisation and pain management. Its early recognition matters more than any single drug.`,
        },
        {
          title: `Principles of hand rehabilitation`,
          content: `Hand therapy is the bridge between a technically successful operation and a functional hand. Its elements are:

- **Oedema control**: elevation, active pumping exercises, compression wraps and retrograde massage.
- **Splinting (orthoses)**: protective splints after repair, and corrective static or dynamic splints for contractures. Thermoplastic is ideal, but plaster of Paris or improvised materials work well when made correctly.
- **Movement**: protected early motion protocols after tendon repair, then progressive active, then resisted movement.
- **Scar management**: massage, silicone and pressure.
- **Sensory re-education and desensitisation** after nerve repair.
- **Functional and work rehabilitation**, including return to work and adaptation of tools.

Outcome is measured using range of motion, grip and pinch strength, sensory testing (two-point discrimination, Semmes–Weinstein monofilaments) and patient-reported scores such as the DASH (Disabilities of the Arm, Shoulder and Hand) and its shorter QuickDASH version. Flexor tendon results are commonly graded by the Strickland or Tang criteria, which express total active motion of the interphalangeal joints as a percentage of normal.`,
        },
      ],
    },
    {
      title: `Hand Surgery in Resource-Limited Settings`,
      content: `Much of the hand surgery in Nigeria is done in hospitals without hand therapists, operating microscopes, implants or MRI, and for patients who pay out of pocket and cannot afford to stay off work. Good results are still possible if the principles are kept.`,
      subsections: [
        {
          title: `Adapting the principles`,
          content: `- **Examine and document every injury.** This costs nothing and prevents most missed injuries.
- **Do not suture skin over a suspected deep injury in the emergency room.** If definitive repair cannot be done within hours, clean, dress, splint and refer; delayed primary tendon and nerve repair within the first one to two weeks gives results close to primary repair.
- **Use WALANT.** Lidocaine with adrenaline, a needle and a syringe allow carpal tunnel release, trigger finger release, tendon repair and many fracture fixations without an anaesthetist, tourniquet or theatre recovery bed, and the patient can go home the same day.
- **Use loupes.** Even simple 2.5x magnification improves tendon and nerve repair.
- **Choose inexpensive fixation.** K-wires, cerclage wires and improvised dynamic external fixators made from K-wires and rubber bands treat most hand fractures.
- **Use reliable pedicled flaps.** Cross-finger, thenar, reverse radial forearm, posterior interosseous artery and groin flaps cover most defects without microsurgery.
- **Teach the patient and family the exercise programme.** Where there is no therapist, the surgeon and nurse must demonstrate exercises, give written or pictorial instructions, and review often.`,
        },
        {
          title: `Traditional bone setters and late presentation`,
          content: `Traditional bone setters are trusted and accessible in many Nigerian communities, and a significant number of patients with hand and forearm injuries consult them before or instead of hospital care. Tight splints of bamboo or wood applied over a swollen limb can cause compartment syndrome, Volkmann ischaemic contracture and gangrene, and long immobilisation causes stiffness and malunion. Open wounds may be treated with herbal preparations and develop infection.

The surgeon's response should be professional rather than dismissive: listen to why the patient chose that route (cost, fear of amputation, trust, accessibility), treat the complication, and use the encounter for health education. Community engagement and training programmes with bone setters have been proposed to reduce harm. Late presentations require staged reconstruction: control infection, restore skin cover, release contractures, then reconstruct tendons, nerves and bones as needed, with honest discussion of realistic goals.`,
        },
        {
          title: `Prevention`,
          content: `Many hand injuries are preventable. Guards on grinding machines and industrial presses, safe operation of machinery (never clearing a jammed machine with the hand while it is running), protective gloves, regulation and safe handling of fireworks, safe storage of kerosene and fuel, protection of children from open fires and hot liquids, road safety, and reduction of interpersonal violence all reduce the burden. Surgeons see the consequences first-hand and can contribute through data collection and advocacy.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Every hand wound must be examined for tendon, nerve and vascular injury before any anaesthetic is given, and the findings documented with a diagram.`,
    `A finger lying out of the normal flexion cascade at rest, or failing to move with the tenodesis test, has a flexor tendon injury until proved otherwise.`,
    `Splint the injured hand in the position of safe immobilisation: wrist 20–30 degrees extended, MCP joints 70–90 degrees flexed, interphalangeal joints straight and thumb abducted.`,
    `Flexor tendon zone II lies between the A1 pulley and the FDS insertion; primary repair with a multi-strand core suture and early protected motion is now standard.`,
    `The A2 and A4 pulleys are the most important; their loss causes bowstringing and weak flexion.`,
    `Closed mallet finger is treated by continuous DIP extension splinting for 6–8 weeks; any flexion during that time restarts the treatment.`,
    `A wound over the knuckle from a punch is a human bite with possible septic arthritis; it is explored, washed out and left open, and co-amoxiclav is given.`,
    `Nerve injuries are classified by Seddon and Sunderland; sharp transections are repaired early, tension-free, with epineurial sutures, and grafted if a gap remains.`,
    `Rotational malalignment of a hand fracture is never acceptable, though considerable angulation of ring and little metacarpal neck fractures is tolerated.`,
    `A clinically suspected scaphoid fracture with normal radiographs is immobilised and re-imaged; MRI is the preferred early test where available.`,
    `An amputated part is wrapped in saline-moistened gauze, sealed in a plastic bag and placed on ice-water, never in direct contact with ice.`,
    `Carpal tunnel syndrome causes nocturnal median paraesthesia sparing the palm; release is indicated for persistent symptoms, constant numbness or thenar wasting.`,
    `Rehabilitation is part of the treatment; in settings without hand therapists, the surgeon must teach the patient and family the exercise programme.`,
  ],

  examTips: [
    `In the clinical examination, always examine both hands, start with inspection at rest (cascade, wasting, scars, deformity), then test each tendon individually, then sensation in each nerve's autonomous zone, then vascularity.`,
    `Be ready to draw and explain the flexor zones, the pulley system and the extensor mechanism; examiners commonly ask why zone II is "no man's land" and why A2 and A4 must be preserved.`,
    `Know the "paradoxes": the ulnar paradox (high lesions claw less than low lesions) and the reason boutonnière deformity is missed at first presentation.`,
    `For short cases with a claw hand, decide whether it is ulnar, combined median and ulnar, or a non-neurological cause (Volkmann contracture, burns contracture, Dupuytren disease), and then localise the level using FCU, FDP to the little finger and dorsal ulnar sensation.`,
    `When asked about replantation, list indications and contraindications and describe the correct transport of the amputated part; candidates frequently forget that the part must not touch ice directly.`,
    `In Part II viva questions on hand trauma, structure your answer as resuscitation, assessment, debridement, skeletal stability, tendon, nerve and vessel repair, cover and rehabilitation.`,
    `Quote named classifications correctly (Seddon, Sunderland, Allen, Leddy and Packer, Green grading for trigger finger) and use them to guide management rather than reciting them alone.`,
  ],

  clinicalPearls: [
    `Test sensation with the patient's eyes closed and compare both sides of each digit; a patient often says a finger "feels normal" when two-point discrimination is clearly abnormal.`,
    `Lacerations made with the fist clenched lie distal to the skin wound when the fingers are extended; flex the finger during exploration to find the tendon injury.`,
    `If a patient can still flex a finger but with pain or weakness against resistance, suspect a partial tendon laceration and explore it; partial tears can rupture or trigger.`,
    `Always take a true lateral radiograph of an injured finger; PIP joint subluxations and fracture-dislocations are invisible on oblique views.`,
    `Remove rings immediately in any hand injury or infection, even if the patient protests; a ring left on a swelling finger becomes a tourniquet.`,
    `With WALANT, ask the patient to flex and extend during the operation: you can see whether a tendon repair glides through the pulleys and whether a trigger finger has been fully released.`,
    `A recurrent "infected cyst" on a fingertip that keeps discharging clear fluid near the DIP joint is often a mucous cyst over an osteophyte; excision of the osteophyte prevents recurrence.`,
    `A cut nerve end that will not be repaired should be cut back cleanly under gentle traction so that it retracts into healthy tissue; an unattended stump forms a painful neuroma in the scar.`,
  ],

  commonMistakes: [
    `Suturing the skin of a palmar or finger laceration in the emergency room without testing FDS, FDP and digital nerve function, leading to delayed diagnosis when the tendon ends have retracted.`,
    `Splinting the hand with the MCP joints straight and the fingers curled, producing a stiff claw hand that may never regain full function.`,
    `Closing a fight bite primarily or treating it with oral antibiotics alone without exploring the MCP joint.`,
    `Accepting a malrotated finger fracture because the radiograph "looks fine"; rotation is a clinical assessment, made with the fingers flexed.`,
    `Discharging a patient with snuffbox tenderness and a normal radiograph without immobilisation or follow-up imaging, missing a scaphoid fracture that later goes on to non-union.`,
    `Placing an amputated finger directly on ice or in water, causing freezing or maceration that makes replantation impossible.`,
    `Forgetting a glove-finger digital tourniquet at the end of an operation, leading to necrosis of the digit.`,
    `Incising a herpetic whitlow, which spreads the infection and delays healing.`,
  ],

  references: [
    `Wolfe SW, Pederson WC, Kozin SH, Cohen MS (eds). Green's Operative Hand Surgery. 8th ed. Philadelphia: Elsevier; 2022.`,
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Chung KC (ed). Grabb and Smith's Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.`,
    `Seddon HJ. Three types of nerve injury. Brain. 1943;66(4):237–288.`,
    `Sunderland S. A classification of peripheral nerve injuries producing loss of function. Brain. 1951;74(4):491–516.`,
    `Kleinert HE, Verdan C. Report of the Committee on Tendon Injuries (International Federation of Societies for Surgery of the Hand). J Hand Surg Am. 1983;8(5 Pt 2):794–798.`,
    `Tang JB. Indications, methods, postoperative motion and outcome evaluation of primary flexor tendon repairs in Zone 2. J Hand Surg Eur Vol. 2007;32(2):118–129.`,
    `Lalonde D. Wide Awake Hand Surgery. New York: Thieme; 2016.`,
    `Dias JJ, Brealey SD, Fairhurst C, et al. Surgery versus cast immobilisation for adults with a bicortical fracture of the scaphoid waist (SWIFFT): a pragmatic, multicentre, open-label, randomised superiority trial. Lancet. 2020;396(10248):390–401.`,
    `Allen MJ. Conservative management of finger tip injuries in adults. Hand. 1980;12(3):257–265.`,
    `American Academy of Orthopaedic Surgeons. Management of Carpal Tunnel Syndrome: Evidence-Based Clinical Practice Guideline. Rosemont, IL: AAOS; 2016.`,
    `American Society for Surgery of the Hand. The Hand: Examination and Diagnosis. 3rd ed. New York: Churchill Livingstone; 1990.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old carpenter cut the palmar aspect of his right middle finger over the proximal phalanx on broken glass two hours ago. At rest the finger lies extended while the others are gently flexed. When the middle phalanx is held, he cannot flex the DIP joint, and with the other fingers held extended he cannot flex the PIP joint. Which structures are most likely divided?`,
      options: [
        `FDP only, in zone I`,
        `FDS and FDP, in zone II`,
        `FDS only, in zone II`,
        `FDS and FDP, in zone III`,
        `The central slip of the extensor mechanism`,
      ],
      correctAnswer: 1,
      explanation: `Loss of both DIP flexion (FDP) and isolated PIP flexion (FDS), with the finger out of the resting cascade, means both tendons are divided. A wound over the proximal phalanx lies between the A1 pulley and the FDS insertion, which is zone II. Zone I injuries lie distal to the FDS insertion and affect FDP only, so PIP flexion would be preserved. Zone III is in the palm proximal to the A1 pulley. A central slip injury affects PIP extension, not flexion.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old woman had a primary zone II flexor tendon repair of the index finger with a four-strand core suture and an epitendinous suture. Which postoperative regime is most appropriate?`,
      options: [
        `A volar plaster slab with the wrist and fingers fully extended for 6 weeks`,
        `No splint, with unrestricted active use from the first day`,
        `A cast with the wrist in full flexion for 3 weeks, then free movement`,
        `A dorsal blocking splint with early protected motion under supervised hand therapy`,
        `Buddy strapping to the middle finger and return to normal work`,
      ],
      correctAnswer: 3,
      explanation: `After a strong multi-strand zone II repair, a dorsal blocking splint (wrist neutral to slight flexion, MCPs flexed, IPs straight) with early protected motion reduces adhesions and improves gliding, with protection for about 6 weeks. A volar slab in full extension stretches the repair and causes stiffness. Unrestricted use or buddy strapping risks rupture. Prolonged full wrist flexion causes stiffness and does not allow tendon gliding; casting is reserved for young children and uncooperative patients.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old man jammed the tip of his extended ring finger while catching a ball yesterday. The DIP joint droops at 40 degrees and cannot be actively extended, though it extends passively. Radiographs show a tiny dorsal avulsion fragment involving less than 10% of the joint surface with no subluxation. What is the best management?`,
      options: [
        `Continuous DIP extension splinting for 6–8 weeks, leaving the PIP joint free`,
        `Open reduction and K-wire fixation of the fragment`,
        `Buddy strapping to the middle finger for 2 weeks`,
        `Splinting of the PIP joint in full extension with the DIP free`,
        `Primary tendon grafting of the terminal extensor`,
      ],
      correctAnswer: 0,
      explanation: `This is a closed bony mallet finger with a small fragment and no volar subluxation. It is treated with a splint holding the DIP in extension continuously for 6–8 weeks, keeping the PIP free; flexing the DIP during treatment restarts the clock. Surgery is reserved for open injuries, large fragments with subluxation, or selected failures. Buddy strapping does not hold the DIP extended. PIP extension splinting with DIP free treats a central slip injury, not a mallet finger.`,
    },
    {
      id: 'q4',
      question: `A 28-year-old man presents three days after a fight with a 5 mm wound over the dorsum of his right ring finger MCP joint. The joint is swollen, red and painful on movement. He says he cut his hand on a door. What is the most appropriate management?`,
      options: [
        `Primary closure of the wound and oral flucloxacillin`,
        `Oral co-amoxiclav and review in one week`,
        `Exploration in theatre, joint washout, leaving the wound open, and IV co-amoxiclav`,
        `Aspiration of the joint in the clinic and a cast for 4 weeks`,
        `Immediate ray amputation of the ring finger`,
      ],
      correctAnswer: 2,
      explanation: `A wound over the MCP joint after a fight is a human bite (fight bite) regardless of the history, and a hot, swollen joint indicates septic arthritis. It needs formal exploration with the finger flexed, washout, leaving the wound open, elevation and IV co-amoxiclav, which covers Eikenella and anaerobes. Primary closure traps bacteria. Oral antibiotics alone are inadequate for established joint sepsis. Casting promotes stiffness, and amputation is not a first-line treatment.`,
    },
    {
      id: 'q5',
      question: `A 35-year-old woman has had numbness of her right thumb, index and middle fingers for a year, waking her at night; she shakes her hand for relief. Recently she drops objects. There is thenar wasting and weak palmar abduction. Sensation over the thenar eminence is normal. Nerve conduction studies show severe median nerve slowing at the wrist. What is the best management?`,
      options: [
        `Night splint alone and review in six months`,
        `Oral vitamin B6 and NSAIDs`,
        `Cervical spine decompression`,
        `Repeated corticosteroid injections every month`,
        `Surgical release of the transverse carpal ligament`,
      ],
      correctAnswer: 4,
      explanation: `This is severe carpal tunnel syndrome: nocturnal median paraesthesia, palm sparing (the palmar cutaneous branch passes superficial to the ligament), thenar wasting and severe conduction slowing. Thenar wasting and weakness are indications for surgical release, as delay risks permanent loss. Splints and injection suit mild or intermittent disease. Vitamin B6 has no established role. Cervical radiculopathy does not explain localised slowing at the wrist with sparing of the palm.`,
    },
    {
      id: 'q6',
      question: `A 22-year-old man fell on his outstretched hand. He has tenderness in the anatomical snuffbox and pain on axial compression of the thumb. Four-view scaphoid radiographs are normal. What is the most appropriate next step?`,
      options: [
        `Immobilise the wrist and arrange early MRI or repeat radiographs at 10–14 days`,
        `Reassure him, give analgesia and discharge with no follow-up`,
        `Perform immediate percutaneous screw fixation of the scaphoid`,
        `Inject corticosteroid into the first dorsal compartment`,
        `Arrange nerve conduction studies of the median nerve`,
      ],
      correctAnswer: 0,
      explanation: `Clinical signs of scaphoid fracture with normal initial films must be treated as a possible occult fracture: immobilise and re-image, ideally with early MRI, or repeat radiographs after 10–14 days if MRI is unavailable. Discharging him risks a missed fracture progressing to non-union and SNAC wrist. Fixation without a confirmed fracture is unjustified. Corticosteroid injection treats de Quervain tenosynovitis, and nerve studies have no role in a suspected fracture.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old machine operator's index finger was amputated cleanly at the level of the proximal phalanx base. He is otherwise well. Which feature most strongly argues against replantation in his case?`,
      options: [
        `The amputation was clean rather than crushed`,
        `He presented within two hours of injury`,
        `It is a single digit amputated proximal to the FDS insertion in an adult`,
        `He is a non-smoker`,
        `The part has been kept cool in a bag on ice-water`,
      ],
      correctAnswer: 2,
      explanation: `Single digit amputations proximal to the FDS insertion in adults, particularly of the index finger, often give a stiff finger that the hand bypasses, so replantation is relatively contraindicated. The other options all favour success: a clean cut, short ischaemia time, non-smoking and correct cold storage of the part. Indications include the thumb, multiple digits, palm or wrist level, any part in a child, and single digits distal to the FDS insertion.`,
    },
    {
      id: 'q8',
      question: `A trader's thumb tip was amputated in a grinding machine. The relatives ask how to bring the part from the market to the hospital. What is the correct advice?`,
      options: [
        `Place it directly in a bag of crushed ice`,
        `Wrap it in saline-moistened gauze, seal it in a plastic bag and place the bag in ice and water`,
        `Immerse it in a container of tap water`,
        `Keep it dry and wrapped in cloth at room temperature`,
        `Place it in methylated spirit to sterilise it`,
      ],
      correctAnswer: 1,
      explanation: `The part should be cleaned of gross dirt, wrapped in saline-moistened gauze, sealed in a plastic bag and the bag placed in ice and water. Cooling slows metabolism and extends ischaemia tolerance. Direct contact with ice freezes tissue, and immersion in water macerates it; both can make replantation impossible. Leaving it warm shortens the tolerable ischaemia time. Spirit destroys the tissue and its vessels.`,
    },
    {
      id: 'q9',
      question: `A 50-year-old man had a machete wound to his right upper limb six months ago. He now has numbness of the little finger and the ulnar half of the ring finger, including the dorsum of the hand, wasting of the first dorsal interosseous, and weak FDP to the little finger. Clawing of the ring and little fingers is mild. Where is the lesion?`,
      options: [
        `Median nerve at the wrist`,
        `Ulnar nerve in Guyon canal`,
        `Deep motor branch of the ulnar nerve in the palm`,
        `Posterior interosseous nerve`,
        `Ulnar nerve at the elbow`,
      ],
      correctAnswer: 4,
      explanation: `Weak FDP to the little finger and loss of dorsal ulnar hand sensation place the lesion proximal to the origin of the FDP branch and the dorsal cutaneous branch, that is, at the elbow. The mild clawing is the ulnar paradox: with FDP paralysed, the fingers claw less. A Guyon canal lesion spares dorsal sensation and FDP and claws more. A deep branch lesion is purely motor. Median and posterior interosseous lesions do not cause ulnar sensory loss.`,
    },
    {
      id: 'q10',
      question: `A clean knife cut at the wrist divided the median nerve in a 25-year-old. At operation the same day, the ends can only be brought together under marked tension with the wrist flexed to 60 degrees. What is the most appropriate surgical step?`,
      options: [
        `Direct epineurial repair with the wrist flexed and cast for 8 weeks`,
        `Leave the nerve unrepaired and plan tendon transfers`,
        `Tag the nerve ends and wait 6 months for spontaneous recovery`,
        `Bridge the gap with a nerve graft and perform a tension-free repair`,
        `Bury the proximal end in muscle to prevent neuroma`,
      ],
      correctAnswer: 3,
      explanation: `A nerve repair must be tension-free with the joints in or near neutral; tension causes scarring and poor regeneration, and extreme joint positioning to close a gap is not acceptable. A gap that cannot be closed without tension is bridged with an autologous nerve graft, commonly the sural nerve. Leaving a sharply divided median nerve unrepaired sacrifices recovery in a young patient. Spontaneous recovery does not occur after transection, and neuroma burial is for nerves that will not be repaired.`,
    },
    {
      id: 'q11',
      question: `A 19-year-old man punched a wall. Radiographs show a little finger metacarpal neck fracture with 30 degrees of apex dorsal angulation. With his fingers flexed, the little finger overlaps the ring finger. What is the best management?`,
      options: [
        `Buddy strapping and early motion, since the angulation is acceptable`,
        `Ulnar gutter splint for 6 weeks without reduction`,
        `Reduction of the rotational deformity and stabilisation, for example with K-wires`,
        `No treatment; this fracture always remodels`,
        `Primary ray amputation`,
      ],
      correctAnswer: 2,
      explanation: `Although 30 degrees of angulation is generally acceptable in the little finger metacarpal neck, the overlap on flexion indicates rotational malalignment, which is never acceptable and does not remodel. The fracture should be reduced and stabilised, commonly with K-wires. Buddy strapping or a splint would leave the scissoring deformity. Remodelling corrects some angulation in the plane of motion in children, but not rotation. Amputation is not indicated.`,
    },
    {
      id: 'q12',
      question: `A 32-year-old footballer fell on his abducted thumb. There is tenderness on the ulnar side of the thumb MCP joint and a palpable lump proximal to the adductor aponeurosis. Stress testing shows 45 degrees of laxity with no end point compared with 10 degrees on the other side. What is the best treatment?`,
      options: [
        `Surgical repair of the ulnar collateral ligament`,
        `Thumb spica cast for 6 weeks`,
        `Buddy strapping of the thumb to the index finger`,
        `Corticosteroid injection into the MCP joint`,
        `Immediate MCP joint arthrodesis`,
      ],
      correctAnswer: 0,
      explanation: `Gross laxity without an end point indicates a complete ulnar collateral ligament rupture, and a palpable lump suggests a Stener lesion, in which the ligament lies superficial to the adductor aponeurosis and cannot heal to bone. Surgical repair is required. A thumb spica suits partial injuries with a firm end point. Buddy strapping offers no stability. Steroid injection has no role, and arthrodesis is a salvage procedure for chronic arthritis or instability.`,
    },
    {
      id: 'q13',
      question: `An unconscious 30-year-old man after a road crash has a deep laceration on the palm. Which bedside test is most useful for detecting a flexor tendon injury?`,
      options: [
        `Two-point discrimination`,
        `Froment sign`,
        `Phalen test`,
        `Elson test`,
        `Passive wrist extension to observe the finger cascade (tenodesis test)`,
      ],
      correctAnswer: 4,
      explanation: `The tenodesis test needs no cooperation: passive wrist extension normally flexes all the fingers, so a finger that stays extended indicates a divided flexor tendon. Two-point discrimination, Froment sign, the Elson test and Phalen test all require an awake, cooperative patient. In addition, Froment sign tests the ulnar nerve, Phalen test carpal tunnel syndrome, and the Elson test the central slip, so none assesses flexor tendon continuity in this situation.`,
    },
    {
      id: 'q14',
      question: `A 26-year-old cook had a deep laceration over the dorsum of the PIP joint of the middle finger 10 days ago, closed in a clinic. He can now no longer fully straighten the PIP joint, and the DIP joint is hyperextended. What has happened?`,
      options: [
        `Rupture of the terminal extensor tendon producing a mallet finger`,
        `Central slip division with palmar migration of the lateral bands, producing a boutonnière deformity`,
        `Rupture of the sagittal band with extensor subluxation`,
        `Volar plate injury producing a swan-neck deformity`,
        `FDS rupture producing PIP extension lag`,
      ],
      correctAnswer: 1,
      explanation: `Central slip division over the PIP joint lets the lateral bands slip palmar to the PIP axis, so they flex the PIP and hyperextend the DIP: the boutonnière deformity. It often appears 1–3 weeks after injury, so it is missed at first presentation. A mallet finger affects the DIP alone. Sagittal band rupture causes MCP extensor subluxation. Swan-neck deformity is the reverse posture, with PIP hyperextension and DIP flexion. FDS rupture causes loss of PIP flexion, not extension.`,
    },
    {
      id: 'q15',
      question: `A 38-year-old painter injected paint into the tip of his index finger with a high-pressure spray gun six hours ago. There is a small entry wound and the finger is mildly swollen and painful. What is the most appropriate management?`,
      options: [
        `Oral antibiotics and review in 48 hours`,
        `Elevation, analgesia and observation overnight`,
        `Digital nerve block and suture of the entry wound`,
        `Urgent surgical decompression and thorough debridement of the injected material`,
        `Steroid injection into the flexor sheath`,
      ],
      correctAnswer: 3,
      explanation: `High-pressure injection injury is a surgical emergency. The small entry wound underestimates the injury: paint and solvents track along the sheath and cause chemical necrosis and ischaemia, with high amputation rates when surgery is delayed. Urgent wide exposure, decompression and debridement are required. Observation or oral antibiotics waste the critical window. Suturing the entry wound worsens pressure, and steroid injection has no place.`,
    },
    {
      id: 'q16',
      question: `A 55-year-old diabetic woman complains that her right ring finger clicks and locks in flexion each morning, and she has to straighten it with her other hand. There is a tender nodule at the level of the distal palmar crease. Which structure is involved?`,
      options: [
        `The A1 pulley of the flexor sheath`,
        `The A2 pulley of the flexor sheath`,
        `The first dorsal extensor compartment`,
        `The transverse carpal ligament`,
        `The palmar aponeurosis`,
      ],
      correctAnswer: 0,
      explanation: `Trigger finger is stenosing tenosynovitis at the A1 pulley over the metacarpal head, at the distal palmar crease, where a tendon nodule catches. Locking needing passive correction is Green grade III. Injection or A1 release is the treatment; the A2 pulley must be preserved, because its loss causes bowstringing. The first dorsal compartment is involved in de Quervain tenosynovitis, the transverse carpal ligament in carpal tunnel syndrome, and the palmar aponeurosis in Dupuytren disease.`,
    },
    {
      id: 'q17',
      question: `A 4-year-old boy has a crush injury to the tip of his middle finger in a door. The nail plate lies on top of the eponychium, the fingertip is flexed at the DIP joint, and there is bleeding from beneath the nail fold. Radiographs show a displaced physeal fracture of the distal phalanx. What is the most appropriate management?`,
      options: [
        `Mallet splint for 6 weeks`,
        `Dressing and review in a week`,
        `Buddy strapping and oral analgesia`,
        `Trephining the nail and discharge`,
        `Treat as an open fracture: washout, removal of interposed nail bed, reduction and antibiotics`,
      ],
      correctAnswer: 4,
      explanation: `This is a Seymour fracture: a displaced physeal fracture of the distal phalanx with the nail bed trapped in the fracture. It mimics a mallet finger but is an open fracture with a high risk of infection and osteomyelitis. It needs washout, extraction of the interposed nail bed, reduction, nail bed repair and antibiotics. Splinting, dressings, buddy strapping and trephining all miss the open fracture and the trapped tissue.`,
    },
    {
      id: 'q18',
      question: `A 34-year-old man has a transverse fingertip amputation of the middle finger through the distal third of the distal phalanx, with a small amount of exposed bone and no amputated part. He is a carpenter keen to return to work early. Which option best preserves length and provides sensate cover?`,
      options: [
        `Split-thickness skin graft directly over the exposed bone`,
        `Leaving the wound to heal with dressings alone`,
        `Volar V–Y advancement flap`,
        `Groin flap`,
        `Ray amputation of the middle finger`,
      ],
      correctAnswer: 2,
      explanation: `A transverse or dorsal-oblique tip amputation with exposed bone is well suited to a volar V–Y advancement (Atasoy) flap, which brings sensate pulp over the bone and preserves length. A skin graft will not take on bare bone. Healing by secondary intention suits small defects without exposed bone. A groin flap is excessive for a fingertip and gives insensate, bulky cover. Ray amputation sacrifices far more than necessary.`,
    },
    {
      id: 'q19',
      question: `A 29-year-old man has a seventh-day review of a forearm laceration. He cannot extend the fingers at the MCP joints or extend the thumb, but he extends the wrist with radial deviation. Sensation is normal. Which nerve is injured?`,
      options: [
        `Radial nerve in the spiral groove`,
        `Posterior interosseous nerve`,
        `Superficial branch of the radial nerve`,
        `Ulnar nerve at the wrist`,
        `Anterior interosseous nerve`,
      ],
      correctAnswer: 1,
      explanation: `The posterior interosseous nerve is a motor branch of the radial nerve given off after the supply to extensor carpi radialis longus. Its injury causes finger and thumb drop with preserved wrist extension, which deviates radially because extensor carpi ulnaris is paralysed, and there is no sensory loss. A spiral groove lesion causes wrist drop and first web space numbness. The superficial radial branch is purely sensory. Ulnar and anterior interosseous lesions do not affect extension.`,
    },
    {
      id: 'q20',
      question: `A 31-year-old woman, 34 weeks pregnant, has tingling of the thumb, index and middle fingers at night in both hands. There is no wasting or weakness. What is the most appropriate first-line management?`,
      options: [
        `Urgent bilateral carpal tunnel release before delivery`,
        `Nerve conduction studies and endoscopic release if confirmed`,
        `Oral corticosteroids for two weeks`,
        `Neutral wrist night splints and reassurance that symptoms usually resolve after delivery`,
        `Cervical spine MRI`,
      ],
      correctAnswer: 3,
      explanation: `Carpal tunnel syndrome is common in late pregnancy because of fluid retention and usually resolves after delivery. Without wasting or weakness, neutral night splints and reassurance are first-line, with review after delivery. Surgery in pregnancy is reserved for severe or progressive cases. Oral steroids are not appropriate first-line. Classic bilateral median symptoms in pregnancy do not need cervical MRI, and nerve studies are not needed before starting splints in mild disease.`,
    },
    {
      id: 'q21',
      question: `A house officer has placed the injured hand of a patient with multiple metacarpal fractures in a plaster slab with the MCP joints straight and the fingers flexed. Why is this position harmful?`,
      options: [
        `The flexor tendons will rupture`,
        `The digital nerves become compressed against the slab`,
        `The interphalangeal joints will fuse`,
        `Fracture healing is slowed by flexion`,
        `The MCP collateral ligaments shorten in extension and the IP volar plates in flexion, producing a stiff claw hand`,
      ],
      correctAnswer: 4,
      explanation: `The MCP collateral ligaments are slack in extension and tight in flexion because of the cam-shaped metacarpal head, while the IP collateral ligaments and volar plates are stretched in extension. Splinting with MCPs extended and IPs flexed lets these ligaments shorten, giving a stiff claw hand. The safe position is wrist extended, MCPs flexed 70–90 degrees and IPs straight. Tendon rupture, nerve compression, joint fusion and delayed fracture healing are not the main concerns.`,
    },
    {
      id: 'q22',
      question: `A 60-year-old British expatriate engineer has a cord in his right palm with a 45 degree flexion contracture of the little finger MCP joint, and he cannot lay his hand flat on the table. There is no PIP contracture. What is the most appropriate management?`,
      options: [
        `Intervention such as needle fasciotomy or limited fasciectomy`,
        `Observation; intervention is never indicated for MCP contractures`,
        `Corticosteroid injection into the cord as definitive treatment`,
        `Night splinting alone to correct the contracture`,
        `Ray amputation of the little finger`,
      ],
      correctAnswer: 0,
      explanation: `A positive Hueston tabletop test with an MCP contracture of about 30 degrees or more is an indication for treatment in Dupuytren disease. MCP contractures respond well to needle fasciotomy, collagenase or limited fasciectomy. Observation suits nodules without contracture. Steroid injection may soften nodules but does not correct an established cord. Splinting alone does not correct contracture, and amputation is reserved for severe recurrent PIP disease after multiple failures.`,
    },
    {
      id: 'q23',
      question: `A 27-year-old woman with a 4-month-old baby has pain over the radial styloid when lifting her baby. Pain is reproduced when the thumb is clasped in the fist and the wrist ulnar-deviated, and there is tenderness over the first dorsal compartment. What is the most effective first-line treatment?`,
      options: [
        `Carpal tunnel release`,
        `Excision of the radial styloid`,
        `Corticosteroid injection into the first dorsal compartment with a thumb spica splint`,
        `Oral antibiotics for two weeks`,
        `Release of the A1 pulley of the thumb`,
      ],
      correctAnswer: 2,
      explanation: `This is de Quervain tenosynovitis of the first dorsal compartment (abductor pollicis longus and extensor pollicis brevis), common in mothers of infants. Corticosteroid injection into the compartment, with a thumb spica splint, is effective first-line treatment; surgical release is for failures. Carpal tunnel release treats median compression. Styloidectomy is not indicated. Antibiotics have no role in this non-infective condition, and A1 pulley release treats trigger thumb.`,
    },
    {
      id: 'q24',
      question: `A 33-year-old man had a flexor tendon repair in zone II six months ago. He completed therapy. Passive flexion of the finger is full, but active flexion is very limited. The skin and soft tissues are supple. What is the most likely cause and the appropriate treatment?`,
      options: [
        `Tendon rupture; immediate re-repair`,
        `Joint contracture; capsulotomy`,
        `Pulley loss; pulley reconstruction`,
        `Tendon adhesions; tenolysis`,
        `Quadriga effect; release of the adjacent FDP`,
      ],
      correctAnswer: 3,
      explanation: `A large gap between full passive and poor active flexion with supple tissues after therapy suggests adhesions tethering the tendon. Tenolysis is considered after at least 3–6 months when passive motion is full and tissues are soft. Rupture six months on is usually managed by grafting, not re-repair. A joint contracture would limit passive motion. Pulley loss causes bowstringing. The quadriga effect limits flexion of neighbouring fingers.`,
    },
    {
      id: 'q25',
      question: `A 48-year-old farmer from a rural community presents two months after a forearm fracture was treated by a traditional bone setter with tight wooden splints. His fingers are fixed in flexion, the forearm flexors feel hard, and passive finger extension is only possible with the wrist flexed. What is the most likely diagnosis?`,
      options: [
        `Dupuytren contracture`,
        `Volkmann ischaemic contracture of the forearm flexors`,
        `Bilateral carpal tunnel syndrome`,
        `Trigger finger of all digits`,
        `Low ulnar nerve palsy`,
      ],
      correctAnswer: 1,
      explanation: `Tight splints over a swollen fractured forearm can cause compartment syndrome, and the resulting muscle necrosis and fibrosis produce Volkmann ischaemic contracture of the forearm flexors. The finger flexion that improves with wrist flexion (the Volkmann sign) confirms shortened extrinsic flexors. Dupuytren disease involves palmar cords and does not change with wrist position. Carpal tunnel syndrome and trigger finger do not cause this pattern, and a low ulnar palsy causes clawing of the ring and little fingers only.`,
    },
  ],
};

export default article;
