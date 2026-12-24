import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Fracture Recognition and Initial Management: Assessment, Description, Splinting and the Fracture Emergencies`,

  overview: `A fracture is a break in the structural continuity of bone. That simple definition hides a great deal, because a fracture is never only a bone injury. The same force that broke the bone has injured the periosteum, the muscle, the vessels and nerves that run beside it, the skin over it and, in high-energy trauma, other organs far away from it. The house officer who sees the patient first is rarely the person who fixes the fracture, but is very often the person who decides whether the limb, and sometimes the patient, survives the first few hours. A missed pulseless limb, an open fracture left without antibiotics overnight, a tight cast on a swelling forearm, a hip fracture in an old woman left on a trolley for two days: these are the classic avoidable disasters of fracture care, and every one of them happens at the front door.

In Nigeria and across West Africa the burden of fractures is large and is dominated by road traffic injury. Commercial motorcycles and tricycles, overloaded buses, poorly lit roads and limited prehospital care mean that young, economically productive adults arrive with high-energy long bone and open fractures, often hours after injury and sometimes after a detour to a traditional bone setter. Falls from height, assault, machete injuries, gunshot wounds and industrial accidents add to the load, while an ageing urban population is slowly increasing the number of fragility fractures of the hip, wrist and spine. Imaging may be limited out of hours, implants may have to be bought by the family before surgery, and theatre time is shared with every other emergency. In that environment good initial management is not a formality; it determines whether definitive treatment is still possible when it finally happens.

This lecture is written for the house officer working in the emergency department, on the surgical and orthopaedic wards and on call. It begins with the biology of bone and fracture healing, the epidemiology and mechanisms of injury, and the applied anatomy that explains why particular fractures injure particular nerves and vessels. It then covers clinical assessment in a trauma setting, a systematic neurovascular examination, the requesting and interpretation of radiographs, and the standard vocabulary for describing and classifying fractures, including the Gustilo–Anderson and Salter–Harris systems. The management sections deal with analgesia, splinting, reduction, traction and cast care, the specific management of open fractures, and the true fracture emergencies: compartment syndrome, vascular injury, dislocations, unstable pelvic fractures and spinal injury. The final sections cover the fractures every intern must know, early and late complications, children, older adults and pregnant women, and the realities of practice in a resource-limited hospital. The aim is that by the end you can assess any injured limb safely, describe the fracture to a senior over the phone in a way they can act on, start the right treatment immediately, and recognise without hesitation the situations that cannot wait until morning.`,

  learningObjectives: [
    `Explain the biology of fracture healing and the local and systemic factors that delay it`,
    `Take a focused history of the mechanism of injury and perform a complete examination of an injured limb, including a documented neurovascular assessment`,
    `Request appropriate radiographs using the rule of twos, interpret them systematically, and recognise when further imaging is required`,
    `Describe a fracture accurately using standard terminology and apply the Gustilo–Anderson and Salter–Harris classifications`,
    `Provide safe initial management: analgesia, splinting, elevation, reduction of gross deformity, and cast and traction care`,
    `Manage an open fracture according to current standards, including antibiotics, tetanus prophylaxis, wound photography and dressing`,
    `Recognise and initiate management of fracture emergencies: compartment syndrome, vascular injury, dislocations, unstable pelvic fractures and spinal injury`,
    `Identify the key features and early management of common high-risk fractures, including hip, supracondylar humeral, scaphoid and ankle fractures`,
    `Anticipate early and late complications and adapt assessment and management for children, older adults, pregnant women and resource-limited settings`
  ],

  sections: [
    {
      title: `Definitions and the Biology of Fracture Healing`,
      content: `A fracture occurs when the load applied to a bone exceeds its strength. The load may be a single large force (a traumatic fracture), a repeated small force that the bone cannot repair quickly enough (a stress or fatigue fracture), or a normal force acting on bone already weakened by disease (a pathological fracture). Recognising which of the three you are dealing with changes the investigation and the treatment, so it should always be part of your assessment.

Bone is a living, vascular organ. Its outer cortex is dense lamellar bone; its inner cancellous bone is a lattice that carries marrow. The periosteum covering the outside is a thick, vascular, osteogenic membrane, particularly in children, and the endosteum lines the medullary cavity. Long bones receive blood through a nutrient artery entering the diaphysis, through metaphyseal and epiphyseal vessels, and through periosteal vessels from the surrounding muscle. Any injury that strips periosteum or muscle off the bone damages its blood supply, which is why high-energy and open fractures heal slowly and become infected easily.`,
      subsections: [
        {
          title: `Stages of indirect (secondary) healing`,
          content: `Most fractures treated in a cast, splint, traction or with a nail heal by callus formation. The process is continuous but is usually described in overlapping stages.

| Stage | Approximate timing | What happens |
|---|---|---|
| Haematoma and inflammation | First few days | Bleeding from bone ends, marrow and soft tissue forms a haematoma; platelets and inflammatory cells release cytokines and growth factors; bone ends die back for a few millimetres |
| Soft callus | Second to third week onwards | Granulation tissue is invaded by mesenchymal cells; cartilage and woven bone bridge the gap; the fracture becomes sticky but not strong |
| Hard callus | Weeks to a few months | Woven bone replaces cartilage by endochondral ossification; the fracture becomes clinically united and callus is visible on X-ray |
| Remodelling | Months to years | Woven bone is replaced by lamellar bone along lines of stress; the medullary canal is restored; children can remodel angulation near a growing physis |

Callus formation needs a little movement at the fracture site, an intact blood supply and a stable mechanical environment. Too much movement produces fibrous tissue instead of bone; too little blood produces nothing at all.`
        },
        {
          title: `Direct (primary) healing`,
          content: `When fragments are anatomically reduced and compressed with absolute stability, for example with a lag screw and compression plate, bone heals directly by cutting cones of osteoclasts and osteoblasts crossing the fracture line, with no visible callus. This is the goal of open reduction and internal fixation of articular fractures. For the intern the practical point is that the absence of callus on a plated fracture is expected, whereas the absence of callus on a nailed or casted fracture after several months is a warning of delayed union.`
        },
        {
          title: `Union, delayed union and non-union`,
          content: `Clinical union means the fracture is no longer tender and does not move when stressed. Radiological union means bridging bone is seen across the fracture on at least three of four cortices on two views. Union times vary widely with age, bone and soft tissue injury: an upper limb fracture in a child may unite in a few weeks, while a tibial shaft fracture in an adult commonly takes several months.

Delayed union is healing that is taking longer than expected for that fracture. Non-union is a failure of healing such that union will not occur without intervention. Non-unions are classified as hypertrophic (plenty of callus but too much movement; needs stability) or atrophic (little callus and poor biology; needs biological stimulation such as bone graft), with infected non-union a separate and difficult problem.

Factors that delay healing include:
- **Injury factors:** high energy, open fracture, soft tissue stripping, bone loss, segmental fractures, interposition of soft tissue between fragments
- **Bone factors:** poor blood supply (scaphoid waist, femoral neck, talar neck), pathological bone, infection
- **Patient factors:** smoking, diabetes, malnutrition, advanced age, HIV with poor control, sickle cell disease, steroids and some other drugs
- **Treatment factors:** inadequate immobilisation, excessive distraction, poor surgical technique, repeated manipulations`
        }
      ]
    },
    {
      title: `Epidemiology and Mechanisms of Injury`,
      content: `Fractures are among the commonest reasons for emergency attendance worldwide. In high-income countries the pattern is bimodal: high-energy fractures in young men from road traffic and sport, and low-energy fragility fractures in older people, particularly women, from simple falls. Hip, distal radius and vertebral fractures dominate the older group, and hip fracture carries a substantial mortality within the first year.

In Nigeria and much of sub-Saharan Africa, published hospital series consistently show road traffic crashes to be the leading cause of fractures, with motorcycle and tricycle crashes and pedestrian injuries prominent, and young adult men most affected. Femoral and tibial shaft fractures, many of them open, are common. Late presentation is frequent, and a well-documented proportion of patients first consult traditional bone setters, whose tight splints are a recognised cause of limb gangrene, Volkmann ischaemic contracture, malunion and non-union. Precise national incidence figures are not reliably available, so be cautious with any single number you hear quoted. What is clear is that the burden falls on people of working age, that disability from poorly managed fractures has serious economic consequences for families, and that good early care is one of the most cost-effective interventions available.`,
      subsections: [
        {
          title: `Mechanism predicts pattern and associated injury`,
          content: `A careful account of the mechanism helps you predict both the fracture pattern and the injuries you have not yet found.

| Mechanism | Typical fracture pattern | Associated injuries to look for |
|---|---|---|
| Direct blow (bumper, baton, machete) | Transverse or comminuted at point of impact | Overlying skin and soft tissue damage; open wound |
| Bending force | Transverse or short oblique, often with a butterfly fragment | Soft tissue injury on the tension side |
| Twisting force | Spiral fracture | Often low energy; consider non-accidental injury in a non-walking child |
| Axial loading (fall from height, dashboard) | Compression, burst, tibial plateau, calcaneal, pilon fractures | Spinal fracture with calcaneal fracture; hip dislocation and acetabular fracture with knee impact |
| Avulsion (sudden muscle or ligament pull) | Small fragment pulled from an apophysis or ligament insertion | Ligament instability; tendon dysfunction |
| Repetitive load (marching, running) | Stress fracture (metatarsal, tibia, femoral neck) | Underlying low energy availability or osteoporosis |
| Low energy in abnormal bone | Pathological fracture, often transverse through a lesion | Metastasis, myeloma, infection, metabolic bone disease |

Energy matters more than anything. A fall from standing in an old woman and a motorcyclist hitting a lorry at speed may both produce a femoral fracture, but the motorcyclist must be treated as a major trauma patient until the primary survey proves otherwise.`
        },
        {
          title: `Fractures as part of major trauma`,
          content: `A fractured femur can lose a litre or more of blood into the thigh; a pelvic fracture can lose several litres into the retroperitoneum. Several long bone fractures together can produce haemorrhagic shock without any visible external bleeding. Fractures are also distracting injuries: the obvious deformed limb pulls the team's attention away from the quiet airway problem, the tension pneumothorax or the ruptured spleen. In any high-energy mechanism, therefore, fracture assessment belongs in the secondary survey, after the primary survey (catastrophic haemorrhage, airway with cervical spine protection, breathing, circulation, disability and exposure) has been completed and life-threatening problems addressed. The exceptions are limb injuries that are themselves life-threatening, such as massive external haemorrhage, which is controlled first, and the unstable pelvis, which is managed as part of circulation.`
        }
      ]
    },
    {
      title: `Applied Anatomy: Where Fractures Hurt Nerves and Vessels`,
      content: `Nerves and arteries are tethered at certain points close to bone, and fractures or dislocations at those points injure them in predictable ways. Knowing these relationships tells you exactly what to test and what to document before and after any manipulation.

| Injury | Structure at risk | How to test it |
|---|---|---|
| Anterior shoulder dislocation; proximal humerus fracture | Axillary nerve | Sensation over the regimental badge area of the lateral upper arm; deltoid contraction if pain allows |
| Humeral shaft fracture | Radial nerve | Wrist and finger extension (wrist drop); sensation of the first dorsal web space |
| Supracondylar humerus fracture (child) | Brachial artery; anterior interosseous, median, radial and ulnar nerves | Radial pulse and hand perfusion; OK sign (anterior interosseous); thumb opposition; finger abduction; sensation in each territory |
| Medial epicondyle fracture; elbow dislocation | Ulnar nerve | Finger abduction and adduction; sensation of the little finger |
| Distal radius fracture | Median nerve (acute carpal tunnel) | Sensation of the index fingertip; thumb abduction |
| Posterior hip dislocation; acetabular fracture | Sciatic nerve, especially its common peroneal division | Ankle dorsiflexion and plantarflexion; foot sensation |
| Knee dislocation; tibial plateau fracture | Popliteal artery; common peroneal nerve | Foot pulses and ankle–brachial pressure index; ankle and toe dorsiflexion; first web space sensation |
| Fibular neck fracture | Common peroneal nerve | Foot drop; first dorsal web space sensation |
| Pelvic fracture | Internal iliac vessels and presacral venous plexus; bladder and urethra; lumbosacral plexus | Haemodynamics; blood at the urethral meatus; perineal haematoma; lower limb neurology |
| Vertebral fracture | Spinal cord, conus, cauda equina | Full neurological examination including perianal sensation and anal tone |

Muscles live in fascial compartments with fixed volumes. The forearm (volar, dorsal and mobile wad), the leg (anterior, lateral, superficial and deep posterior), the thigh and the hand and foot are the compartments most often affected by compartment syndrome. The leg is the classic site, particularly after tibial shaft fractures.`,
      subsections: [
        {
          title: `Blood supply and avascular necrosis`,
          content: `Some bones have a precarious blood supply that runs in a retrograde direction, from distal to proximal. A fracture across that supply leaves the proximal fragment without blood, and it may die even if the fracture is perfectly treated.

- **Femoral head:** supplied mainly by retinacular branches of the medial circumflex femoral artery running up the femoral neck; displaced intracapsular neck fractures commonly cause avascular necrosis
- **Scaphoid:** supplied from distal to proximal through dorsal ridge vessels; waist and proximal pole fractures risk non-union and necrosis of the proximal pole
- **Talus:** neck fractures, particularly with dislocation, risk necrosis of the body
- **Humeral head:** complex fracture patterns that separate the head from the tuberosities and medial calcar risk head necrosis

This anatomy is why a suspected scaphoid fracture is immobilised even when the first X-ray is normal, and why displaced intracapsular hip fractures in older patients are usually treated by replacing the head rather than fixing it.`
        }
      ]
    },
    {
      title: `Clinical Assessment of the Injured Limb`,
      content: `Every fracture assessment should be structured so that nothing is missed and the findings can be compared over time. In major trauma it sits within the ATLS framework; in isolated limb injuries it can begin directly with history and examination, but you must still think about the whole patient.`,
      subsections: [
        {
          title: `History`,
          content: `The history should establish:
- **Mechanism and energy:** what happened, the speed, the height of any fall, the position of the limb, whether there was a crush or entrapment and for how long
- **Time of injury:** essential for open fractures, ischaemia and compartment syndrome, all of which are time-critical
- **Symptoms:** pain, inability to bear weight or use the limb, numbness, tingling, weakness, a cold or pale limb
- **Prior treatment:** first aid, splints, traditional bone setter treatment, herbal applications to wounds, analgesia already given
- **Why did the bone break?** A trivial mechanism suggests osteoporosis or a pathological lesion; ask about previous fractures, known cancer, weight loss, bone pain before the injury, steroids, renal disease
- **Past medical and drug history:** anticoagulants, antiplatelets, diabetes, sickle cell disease, HIV, cardiac and respiratory disease relevant to anaesthesia
- **Social history and function:** occupation, hand dominance, mobility before injury, home circumstances, smoking, alcohol
- **Tetanus immunisation status and allergies**
- **Last oral intake**, because many of these patients will need sedation or anaesthesia

In children, record who was present and whether the account is consistent with the injury and the developmental stage of the child.`
        },
        {
          title: `Examination: look, feel, move`,
          content: `Expose the whole limb and compare it with the other side. Remove rings and bangles from an injured hand or arm early, before swelling makes this impossible.

**Look** for deformity (angulation, rotation, shortening), swelling, bruising, blistering, skin tenting over a displaced fragment, wounds (any wound near a fracture is assumed to communicate with it until proven otherwise), pallor or cyanosis of the distal limb, and the posture of the limb. The classic posture of a displaced hip fracture is a shortened, externally rotated leg; a posterior hip dislocation produces a shortened, flexed, adducted and internally rotated leg.

**Feel** for point tenderness along the bone, crepitus (do not deliberately elicit it; it hurts and adds injury), temperature, capillary refill, pulses, and the tension of the muscle compartments. Palpate the joint above and the joint below, and specific landmarks such as the anatomical snuffbox, the base of the fifth metatarsal and the fibular head.

**Move** only when safe. Ask the patient to move actively first; passive movement of an obviously fractured bone is unnecessary and cruel. Test the joints above and below. Inability to bear weight is a useful finding and part of several clinical decision rules.

Always examine the rest of the skeleton, particularly in high-energy injury: a calcaneal fracture should prompt examination of the spine, and a patella or knee injury from a dashboard should prompt examination of the hip.`
        },
        {
          title: `The neurovascular examination`,
          content: `The distal neurovascular examination must be performed and documented before any splint, manipulation or traction, and repeated after it. A deficit found after manipulation that was never looked for before it cannot be interpreted and creates both clinical and medicolegal difficulty.

A complete assessment records:
- **Arterial supply:** palpable pulses distal to the injury, compared with the opposite side; capillary refill; colour; temperature. A Doppler probe is useful when pulses are hard to feel, and the ankle–brachial pressure index (ABPI) is a simple, valuable screen after knee dislocation or high-energy lower limb injury
- **Sensation:** in each named nerve territory, not as a vague "sensation intact"
- **Motor function:** a specific muscle or movement for each nerve at risk
- **Compartments:** soft or tense, and pain on passive stretch

Write it down with the time, for example: "Right leg 14:30: dorsalis pedis and posterior tibial pulses palpable, CRT under 2 seconds, sensation intact to light touch in sural, saphenous, superficial and deep peroneal and plantar territories, active ankle and toe dorsiflexion and plantarflexion present, compartments soft, no pain on passive toe stretch."

A palpable pulse does not exclude arterial injury, because an intimal tear can initially preserve flow and thrombose later. Asymmetry of pulses or an ABPI below 0.9 after a knee dislocation or other high-risk injury needs urgent vascular assessment.`
        },
        {
          title: `Clinical decision rules`,
          content: `Validated decision rules help decide who needs an X-ray. The best known are the Ottawa ankle and foot rules, which have very high sensitivity for clinically significant fractures in adults.

An ankle X-ray series is required if there is pain in the malleolar zone and any of: bone tenderness along the posterior edge (distal 6 cm) or tip of the lateral malleolus; bone tenderness along the posterior edge (distal 6 cm) or tip of the medial malleolus; or inability to bear weight for four steps both immediately after injury and in the emergency department.

A foot X-ray series is required if there is pain in the midfoot zone and any of: bone tenderness at the base of the fifth metatarsal; bone tenderness at the navicular; or inability to bear weight for four steps both immediately and in the department.

The Ottawa knee rule and the Canadian C-spine rule work on the same principle. Decision rules are aids to judgement, not substitutes for it: they were derived in alert adults without distracting injuries, intoxication or altered sensation, and should be applied cautiously outside that group.`
        }
      ]
    },
    {
      title: `Imaging: Requesting and Interpreting Radiographs`,
      content: `Plain radiography remains the first investigation for almost every suspected fracture and is available in nearly every Nigerian hospital, even when CT is not. Good requests and systematic interpretation prevent most missed fractures.`,
      subsections: [
        {
          title: `The rule of twos`,
          content: `A single view can completely hide a fracture or dislocation. The rule of twos is a reliable safeguard:
- **Two views:** at least two views at right angles, usually anteroposterior and lateral
- **Two joints:** the joint above and the joint below a long bone fracture, because forces are transmitted (the Maisonneuve fracture of the proximal fibula with an ankle injury, or the Monteggia and Galeazzi forearm fracture–dislocations)
- **Two limbs:** comparison views of the uninjured side in children when growth plates and ossification centres are confusing
- **Two injuries:** look for a second injury once you have found the first (calcaneus and spine, hip and knee)
- **Two occasions:** repeat imaging after an interval when a fracture is suspected but not seen, as with the scaphoid, the femoral neck and stress fractures

Specific views are needed for certain injuries: scaphoid views of the wrist, a true lateral of the elbow and shoulder (with an axillary or Y view to exclude posterior dislocation), a mortise view of the ankle, and an open-mouth peg view for the odontoid.`
        },
        {
          title: `A systematic approach to the X-ray`,
          content: `Use the same routine every time:
1. Confirm the patient's name, the date, the side marker and the views
2. Check adequacy: is the whole bone and both joints included, and is the exposure good enough?
3. Trace the cortex of every bone all the way round, looking for breaks, steps and buckles
4. Look at the trabecular pattern for lines of increased density (impaction) or lucency
5. Check alignment of joints and the standard radiographic lines for that region
6. Look at the soft tissues: effusions and fat pads at the elbow, a lipohaemarthrosis at the knee, soft tissue swelling, gas in the tissues, foreign bodies
7. Look at the bone itself: is it osteopenic, or is there a lytic or sclerotic lesion suggesting a pathological fracture?

Soft tissue signs often reveal fractures that cannot be seen directly. A raised posterior fat pad at the elbow implies an effusion and, in the context of trauma, an occult fracture (radial head in adults, supracondylar in children). A fat–fluid level on a horizontal-beam lateral knee film indicates an intra-articular fracture.`
        },
        {
          title: `Beyond plain films`,
          content: `| Modality | Main uses in fracture care | Practical notes |
|---|---|---|
| CT | Complex articular fractures (tibial plateau, pilon, calcaneus, acetabulum), pelvic ring injuries, spinal fractures, occult hip fractures when MRI is not available, trauma series in major trauma | Often the definitive test in major trauma; cost and availability may limit use; CT angiography for suspected arterial injury |
| MRI | Occult scaphoid and femoral neck fractures, stress fractures, spinal cord and ligament injury, pathological lesions | Most sensitive test for occult fracture; limited availability and cost in many centres |
| Ultrasound | Effusions, tendon ruptures, some paediatric fractures, FAST in trauma | Operator dependent; useful at the bedside and in pregnancy |
| Isotope bone scan | Occult or stress fractures, metastatic survey | Largely replaced by MRI where available |
| Arterial Doppler and angiography | Suspected vascular injury | Must not delay surgery in a clearly ischaemic limb |

If an X-ray appears normal but the clinical suspicion remains high, treat the patient as if a fracture is present (immobilise, protect from weight bearing, arrange review), and escalate for further imaging or senior opinion. The radiograph is a test with a false-negative rate, not a verdict.`
        }
      ]
    },
    {
      title: `Describing and Classifying Fractures`,
      content: `A clear description lets a senior surgeon picture the fracture without seeing the film, and lets you compare findings over time. Describe fractures in a fixed order:
1. Patient, side, bone and the views available
2. Open or closed, and the soft tissue state
3. Site: which bone and which part (diaphysis, metaphysis, epiphysis; proximal, middle or distal third) and whether it is intra-articular
4. Pattern of the fracture line
5. Displacement: translation, angulation, rotation and shortening, using the position of the distal fragment relative to the proximal
6. Associated features: dislocation, involvement of the physis, pathological bone, neurovascular status

An example: "A closed, displaced, transverse fracture of the junction of the middle and distal thirds of the right tibial shaft, with an associated fibular fracture at the same level, 50 percent lateral translation and 15 degrees of varus angulation, no shortening, neurovascularly intact, compartments soft."`,
      subsections: [
        {
          title: `Fracture patterns`,
          content: `| Pattern | Description | Usual mechanism or significance |
|---|---|---|
| Transverse | Line roughly perpendicular to the long axis | Direct blow or bending; stable once reduced but may be slow to heal |
| Oblique | Line at an angle to the axis | Bending with compression; tends to shorten |
| Spiral | Line winds around the shaft | Twisting; long fracture surface heals well; in a non-walking child think of non-accidental injury |
| Comminuted (multifragmentary) | More than two fragments | High energy; unstable; greater soft tissue damage |
| Segmental | Two separate fractures isolating a segment of shaft | High energy; the middle segment's blood supply is at risk |
| Butterfly fragment | Wedge-shaped fragment on the compression side | Bending force |
| Impacted | Fragments driven into each other | Axial load; may be stable (some femoral neck and proximal humerus fractures) |
| Compression or crush | Collapse of cancellous bone | Vertebral bodies, calcaneus, tibial plateau |
| Avulsion | Fragment pulled off by tendon or ligament | Sudden traction (fifth metatarsal base, tibial tuberosity, anterior inferior iliac spine) |
| Greenstick | Incomplete fracture, one cortex broken and the other bent | Children only; soft, elastic bone |
| Torus (buckle) | Buckling of the cortex without a complete break | Children; distal radius metaphysis; very stable |
| Plastic deformation | Bowing without a visible fracture line | Children; forearm and fibula |
| Stress | Fine line or periosteal reaction after repetitive load | May be invisible on early X-ray |
| Pathological | Fracture through abnormal bone | Malignancy, infection, cysts, metabolic disease |`
        },
        {
          title: `Displacement in four dimensions`,
          content: `By convention, displacement describes where the distal fragment has gone in relation to the proximal one.
- **Translation:** sideways shift, expressed as a percentage of the bone's width (for example 50 percent posterior translation); complete translation with overlap produces shortening
- **Angulation:** tilt between the fragments in degrees; described either by the direction the apex points (apex anterior) or by the direction the distal fragment tilts (dorsal angulation in a Colles fracture). Varus means the distal part points towards the midline; valgus means it points away
- **Rotation:** the distal fragment twisted around the long axis; often missed on X-ray and best detected clinically, for example by scissoring of the fingers when a hand is made into a fist
- **Shortening or distraction:** overlap or separation of the fragments, measured in millimetres or centimetres

Remodelling can correct some angulation in young children, particularly near the physis and in the plane of joint movement, but rotation and angulation away from that plane do not remodel well, and adults remodel very little.`
        },
        {
          title: `Gustilo–Anderson classification of open fractures`,
          content: `Gustilo and Anderson described open fractures of long bones in 1976, and Gustilo, Mendoza and Williams subdivided the severe group in 1984. The final grade should be assigned in theatre after debridement, because the true extent of soft tissue injury is often not visible in the emergency department.

| Type | Wound and soft tissue | Contamination and energy | Notes |
|---|---|---|---|
| I | Wound under 1 cm, clean, usually inside-out | Low energy, minimal contamination | Simple fracture pattern |
| II | Wound 1–10 cm without extensive soft tissue damage, flaps or avulsion | Moderate | Moderate comminution |
| IIIA | Extensive soft tissue injury but adequate soft tissue coverage of bone remains | High energy | Includes segmental or severely comminuted fractures and some heavily contaminated wounds regardless of size |
| IIIB | Extensive soft tissue loss with periosteal stripping and exposed bone | High energy, usually massive contamination | Needs flap coverage; the plastic surgeon must be involved early |
| IIIC | Any open fracture with an arterial injury requiring repair | High energy | Highest rates of amputation and infection |

Some injuries are automatically regarded as type III whatever the wound size: farmyard and soil contamination, gunshot wounds from high-velocity weapons, segmental fractures, traumatic amputation and, in some versions of Gustilo's original scheme, open fractures presenting more than about eight hours after injury. Inter-observer agreement on Gustilo grades is only moderate, so describe the wound in words and photograph it as well as grading it.`
        },
        {
          title: `Other classifications you will hear`,
          content: `- **AO/OTA classification:** an alphanumeric system covering every bone, coding the bone, segment and fracture type (A simple, B wedge or partial articular, C complex or complete articular) with further subgroups; widely used in research and by orthopaedic surgeons
- **Salter–Harris classification** of physeal injuries in children, discussed in the paediatric section
- **Garden classification** of intracapsular femoral neck fractures, now usually simplified in practice to undisplaced versus displaced
- **Weber classification** of lateral malleolar fractures by the level of the fibular fracture relative to the syndesmosis: A below, B at, C above
- **Gartland classification** of paediatric supracondylar humeral fractures: I undisplaced, II angulated with an intact posterior cortex, III completely displaced
- **Tscherne classification** of soft tissue injury in closed fractures, a useful reminder that a closed fracture can have devastating soft tissue damage
- **Young and Burgess classification** of pelvic ring injuries by mechanism: lateral compression, anteroposterior compression, vertical shear and combined

You do not need to memorise every subtype as an intern, but you should be able to use the Gustilo, Salter–Harris, Weber and Gartland systems when describing an injury on the phone.`
        }
      ]
    },
    {
      title: `Initial Management Principles`,
      content: `The traditional teaching of fracture treatment is reduce, hold and rehabilitate. In the emergency department your job is to make the patient safe and comfortable and to protect the limb so that definitive treatment is possible. A practical sequence for an isolated limb injury is:
1. Assess and treat any threat to life first (primary survey if the mechanism warrants it)
2. Give adequate analgesia early
3. Assess and document the neurovascular status and the skin
4. Correct gross deformity and restore perfusion if the limb is ischaemic, or if skin is tented and threatened
5. Splint the limb, immobilising the joint above and the joint below
6. Elevate the limb and remove constricting items
7. Manage any wound as an open fracture
8. Reassess and document neurovascular status after every intervention
9. Image the limb
10. Refer, with a clear description, to the orthopaedic team; keep the patient nil by mouth if surgery or sedation is likely
11. Start thromboprophylaxis assessment, fluid balance and other ward care as appropriate`,
      subsections: [
        {
          title: `Analgesia`,
          content: `Fracture pain is severe and is badly undertreated in many emergency departments, particularly in older patients and children. Splinting is itself one of the most effective analgesics, but most patients also need drugs.

- **Paracetamol:** 1 g orally or intravenously every 6 hours in adults (maximum 4 g per day; reduce to 15 mg/kg per dose in adults under 50 kg, the frail and those with liver disease or malnutrition)
- **Opioids:** for severe pain, intravenous morphine titrated in small increments, commonly 1–2 mg (about 0.05–0.1 mg/kg in total initially) every few minutes to effect, with monitoring of sedation and respiratory rate and naloxone available; use smaller doses in older and frail patients and in renal impairment
- **NSAIDs:** ibuprofen or similar can help in uncomplicated injuries in younger adults, but avoid in older patients, renal impairment, peptic ulcer disease, asthma with NSAID sensitivity, hypovolaemia and pregnancy; guidance on whether NSAIDs impair fracture healing is mixed, and many orthopaedic surgeons avoid prolonged use in high-risk fractures
- **Regional anaesthesia:** a femoral nerve or fascia iliaca compartment block is recommended for hip and femoral shaft fractures and greatly reduces opioid requirements and delirium in older people; use your unit's protocol for the local anaesthetic and dose, respecting maximum safe doses by body weight
- **Entonox (nitrous oxide and oxygen)** where available, for short procedures such as splint application
- **Children:** intranasal fentanyl (commonly 1.5 micrograms/kg) or intranasal diamorphine is used in some systems for rapid relief before intravenous access; otherwise oral or intravenous analgesia dosed by weight, following the paediatric formulary

Before strong analgesia, document a baseline neurological examination where possible; it should never be withheld for this reason, but a brief record avoids later confusion.`
        },
        {
          title: `Reduction in the emergency setting`,
          content: `Reduction restores alignment. Some reductions are urgent and should be done in the emergency department by, or under the direction of, a competent clinician:
- A limb that is pulseless or poorly perfused because of deformity (gentle traction and realignment often restores flow)
- Skin tented over a displaced fragment or dislocated joint, which will necrose and convert a closed injury to an open one, classically the medial skin over a displaced ankle fracture–dislocation
- Dislocations of major joints, where delay increases the risk of avascular necrosis and nerve injury and makes reduction harder

Gross deformity of a long bone is corrected by gentle in-line traction to restore length and approximate alignment before splinting. Definitive closed reduction of specific fractures (distal radius, ankle) requires adequate analgesia or anaesthesia: a haematoma block, a Bier block (intravenous regional anaesthesia, only by trained staff with a reliable double-cuff tourniquet), procedural sedation or general anaesthesia. Always check and document the neurovascular status and obtain check X-rays after reduction. If a reduction fails after one or two competent attempts, stop and refer; repeated manipulations damage soft tissue.`
        },
        {
          title: `Elevation, ice and early care`,
          content: `Elevate the injured limb above the level of the heart to reduce swelling, but do not elevate excessively a limb at risk of compartment syndrome or arterial insufficiency, because elevation lowers arterial perfusion pressure; keep it at heart level once compartment syndrome is suspected. Remove rings, watches and bangles. Cold packs wrapped in cloth help in the first day for minor injuries. Encourage movement of uninvolved joints, especially the fingers and toes.

Keep the patient nil by mouth if they are likely to go to theatre or need sedation, start intravenous fluids if fasting is prolonged, and make sure the drug chart, the thromboprophylaxis assessment and the fluid chart are completed. Hip fracture patients need a full medical review, a pressure area assessment, a delirium screen and early communication with the family.`
        }
      ]
    },
    {
      title: `Splints, Casts and Traction`,
      content: `Splintage reduces pain, limits further damage to soft tissue, vessels and nerves, reduces bleeding, and makes transfer and imaging easier. The basic principles are the same whatever material is used: immobilise the joint above and the joint below, pad bony prominences, maintain the position of function unless a specific position is required to hold a reduction, avoid circumferential constriction in fresh injuries, and check and document the neurovascular status before and after application.`,
      subsections: [
        {
          title: `Common immobilisation methods`,
          content: `| Method | Typical indications | Key points |
|---|---|---|
| Broad arm sling | Clavicle, proximal humerus, forearm injuries in a backslab | Comfort only; does not immobilise |
| Collar and cuff | Proximal humerus and humeral shaft fractures, some elbow injuries | Allows gravity to help align the humerus |
| Plaster of Paris backslab | Most acute forearm, wrist, ankle and lower leg injuries | Non-circumferential; allows swelling; the workhorse in Nigerian practice |
| Full cast (plaster or fibreglass) | After swelling has settled, or for stable injuries | Must be split (bivalved) if swelling increases |
| Thomas splint | Femoral shaft fractures, for first aid and transfer and as definitive traction | Ring must sit against the ischial tuberosity; check pressure areas |
| Traction splints (prehospital) | Femoral shaft fractures | Contraindicated in pelvic fracture, hip injury, knee injury, ankle injury on the same side |
| Pelvic binder | Suspected unstable pelvic ring injury with shock | Centre over the greater trochanters, not the iliac crests |
| Vacuum splints | Prehospital and emergency immobilisation of any limb | Mould to deformity without traction |
| Buddy strapping | Stable finger and toe fractures | Pad between the digits |
| Cervical collar, blocks and tape | Suspected cervical spine injury | Do not leave on longer than needed; pressure sores and raised intracranial pressure |`
        },
        {
          title: `Applying a backslab safely`,
          content: `1. Explain the procedure and give analgesia
2. Document neurovascular status
3. Measure the slab on the uninjured limb and cut it to length, typically eight to twelve layers of plaster for an adult forearm and more for a leg
4. Apply stockinette and padding (two layers of undercast wool with 50 percent overlap), with extra padding over the malleoli, heel, ulnar styloid and other prominences
5. Wet the plaster in cool to lukewarm water; hot water speeds setting and increases the heat produced, which can burn
6. Apply the slab and mould it with the flat of the palms, never the fingertips, which leave pressure points
7. Hold the limb in the required position until the plaster sets; do not rest a setting plaster on a hard edge
8. Secure with a crepe bandage, not tightly
9. Recheck neurovascular status, obtain check X-rays if the slab is holding a reduction, and document
10. Give written and verbal cast care advice

A below-knee backslab for an ankle injury holds the ankle at a right angle; a forearm backslab for a distal radius fracture usually extends from below the elbow to the metacarpal heads, leaving the metacarpophalangeal joints free so the fingers can move.`
        },
        {
          title: `Cast care and warning signs`,
          content: `Every patient discharged in a splint or cast must be told, ideally in writing and in a language they understand, to return immediately if:
- Pain is increasing, or is not controlled by the prescribed analgesia
- The fingers or toes become numb, tingling, pale, blue or cold
- The fingers or toes cannot be moved
- The cast feels too tight, or there is a burning sensation or a sore spot under it
- The cast becomes wet, soft, cracked or loose, or smells

Patients should elevate the limb, keep moving the uninvolved joints, keep the cast dry, and never push objects inside it to scratch. A patient who returns with increasing pain under a cast must have the cast split down to skin through all layers of padding along its whole length; if this does not relieve the pain promptly, assume compartment syndrome until proven otherwise and call your senior.`
        },
        {
          title: `Traction`,
          content: `Traction uses a pulling force to restore length and alignment and to control pain. It remains an important definitive treatment in many Nigerian hospitals when theatre access or implants are delayed.
- **Skin traction** (for example Buck's traction) uses adhesive or non-adhesive strapping applied to the skin, with modest weights, typically no more than a few kilograms in adults; it is a temporary measure for pain relief in hip and femoral fractures and for some children's injuries. Excessive weight or prolonged use causes skin blistering and pressure sores
- **Skeletal traction** passes a pin (a Steinmann pin or Denham pin) through bone, usually the proximal tibia or distal femur for femoral fractures, or the calcaneus for some tibial injuries, allowing larger weights. Insertion is a sterile procedure under local anaesthesia; know the anatomy to avoid the common peroneal nerve at the proximal tibia
- **Gallows traction** is used for femoral shaft fractures in infants and toddlers (generally under about two years of age and below roughly 12–15 kg), with both legs suspended vertically; it must be monitored carefully for vascular compromise and is avoided in older or heavier children

Patients on traction need pin site care, regular checks of the weights and cords, pressure area care, chest physiotherapy, thromboprophylaxis where indicated, and regular neurovascular observations.`
        }
      ]
    },
    {
      title: `Open Fractures`,
      content: `An open fracture is one in which the fracture or its haematoma communicates with the outside environment through a break in the skin or mucosa. Any wound on the same segment as a fracture is assumed to be an open fracture until proven otherwise; a small puncture wound with a fat-containing ooze from a tibial shaft fracture is the commonest presentation that interns underestimate. The wound may be inside-out (a bone spike pierces the skin) or outside-in (an external object strikes the limb), and the latter usually carries more contamination and soft tissue injury.

The three dangers of an open fracture are infection (including deep infection, osteomyelitis and gas gangrene), non-union, and loss of soft tissue cover. Infection risk rises with the Gustilo grade, the degree of contamination and the delay to antibiotics and debridement. Modern standards, including the British Orthopaedic Association Standard for Trauma (BOAST) on open fractures and NICE guidance, emphasise early antibiotics, minimal handling of the wound in the emergency department, combined orthopaedic and plastic surgical care, and timely debridement in theatre.`,
      subsections: [
        {
          title: `Emergency department management`,
          content: `1. Complete the primary survey; open fractures often accompany other injuries
2. Control bleeding with direct pressure; a tourniquet if pressure fails in catastrophic haemorrhage
3. Give intravenous antibiotics as soon as possible, ideally within one hour of injury
4. Give tetanus prophylaxis according to immunisation status
5. Document the neurovascular status
6. Remove gross contamination only (large debris, leaves, clothing) and photograph the wound
7. Cover the wound with a sterile dressing moistened with saline and an occlusive layer; do not repeatedly inspect it
8. Realign and splint the limb
9. Image, then refer urgently to the orthopaedic team and, for anything beyond a small wound, the plastic surgery team
10. Keep the patient nil by mouth and prepare for theatre

Photographing the wound before covering it means the senior team can assess it without removing the dressing again, which exposes the wound to hospital organisms. Formal irrigation and probing in the emergency department are not recommended; washout belongs in theatre with anaesthesia, good light and the ability to debride.`
        },
        {
          title: `Antibiotics and tetanus`,
          content: `Antibiotic timing matters more than the exact choice of drug. Each hospital should have a protocol; regimens differ between guidelines, so follow yours. Commonly used regimens include:
- **BOAST (UK):** intravenous co-amoxiclav 1.2 g every 8 hours, or cefuroxime 1.5 g every 8 hours, as soon as possible and within one hour, continued until the first debridement; at debridement gentamicin and vancomycin or teicoplanin are often added, according to local policy, and antibiotics are not usually continued beyond 72 hours or definitive soft tissue closure
- **North American guidance (for example the Eastern Association for the Surgery of Trauma):** a first-generation cephalosporin such as cefazolin 2 g intravenously (higher doses in heavier patients) for types I and II, with additional gram-negative cover such as an aminoglycoside for type III injuries; penicillin is often added for farmyard or soil contamination to cover clostridia
- **Penicillin allergy:** clindamycin is a frequent substitute, following local protocol

Tetanus prophylaxis depends on the wound and the patient's immunisation history. Open fractures are tetanus-prone wounds. Patients who are not fully immunised, or whose status is unknown, should receive a tetanus toxoid-containing vaccine, and those with heavily contaminated or high-risk wounds should also receive human tetanus immunoglobulin (commonly 250 IU intramuscularly, more for very heavy contamination or delay), given at a different site. In Nigeria many adults cannot confirm their immunisation history, so assume they are not protected.`
        },
        {
          title: `Timing of surgery and soft tissue cover`,
          content: `Open fractures are surgical emergencies, but the emphasis has moved from a rigid six-hour rule to getting the right team in theatre in daylight. BOAST recommends:
- Immediate surgery for open fractures with gross contamination (marine, agricultural or sewage), vascular compromise, or compartment syndrome
- Debridement within 12 hours of injury for high-energy open fractures that are not grossly contaminated
- Debridement within 24 hours for other low-energy open fractures
- Definitive soft tissue cover, ideally within 72 hours and preferably at the same time as definitive fixation, by a combined orthoplastic team

Debridement means excision of all dead and contaminated tissue, including devitalised bone fragments without soft tissue attachment, extension of the wound along the limb's axis, and copious low-pressure irrigation. Temporary stability may be provided with an external fixator. Wounds that are dirty or of doubtful viability are not closed primarily. Negative pressure wound therapy can be used as a temporary dressing between operations but does not replace early definitive cover. For the plastic surgical team, the questions that matter most are the size and location of soft tissue loss, the status of the vessels that could feed a flap, and whether bone, tendon or metalwork is exposed.`
        }
      ]
    },
    {
      title: `Fracture Emergencies That Cannot Wait`,
      content: `Some fracture situations threaten limb or life within hours. The house officer must recognise them, start treatment and call a senior immediately, whatever the time of day.

| Emergency | Key features | Immediate actions |
|---|---|---|
| Acute compartment syndrome | Pain out of proportion, pain on passive stretch, tense compartment, increasing analgesic requirement | Split cast and dressings to skin, limb at heart level, maintain blood pressure, urgent senior review for fasciotomy |
| Arterial injury | Absent or asymmetrical pulses, pale cold limb, expanding haematoma, pulsatile bleeding, ABPI below 0.9 | Realign the limb, control bleeding, urgent vascular and orthopaedic review; time to revascularisation is critical |
| Open fracture | Wound on the fractured segment | Antibiotics, tetanus, photograph, dressing, splint, urgent referral |
| Major joint dislocation | Hip, knee, elbow, shoulder, ankle; neurovascular deficit | Urgent reduction under adequate analgesia or anaesthesia; knee dislocation needs vascular assessment even after reduction |
| Unstable pelvic ring injury | Shock, pelvic pain, leg length discrepancy, perineal bruising | Pelvic binder, blood transfusion, tranexamic acid per trauma protocol, urgent trauma and orthopaedic involvement |
| Spinal fracture with neurological deficit | Weakness, sensory level, sphincter disturbance, priapism | Spinal precautions, maintain perfusion, urgent spinal review and imaging |
| Displaced femoral neck fracture in a young adult | High-energy injury in an adult under about 60 years | Urgent reduction and fixation to preserve the femoral head |
| Fracture with tented skin | Skin blanched over a bone or joint | Immediate realignment |
| Fractures in a polytrauma patient with shock | Multiple long bones, pelvis | Damage control resuscitation; splint to reduce blood loss |`,
      subsections: [
        {
          title: `Acute compartment syndrome`,
          content: `Compartment syndrome occurs when pressure within a closed osteofascial compartment rises high enough to impair capillary perfusion. Muscle and nerve become ischaemic; muscle may die within a few hours, and irreversible damage follows if the pressure is not relieved. Causes include fractures (tibial shaft above all, also forearm and others), crush injury, tight casts and bandages, reperfusion after vascular repair, burns, prolonged limb compression in unconscious patients, snake bite in some cases, and intravenous infiltration. Remember that an open fracture does not protect against compartment syndrome.

**Clinical features.** The earliest and most reliable symptom in an awake patient is pain out of proportion to the injury, often described as increasing despite immobilisation and requiring escalating analgesia. Pain on passive stretch of the muscles in the affected compartment (for example passive toe flexion or extension in the leg, or passive finger extension in the forearm) is the most widely taught sign, although no single clinical sign is very sensitive on its own, so the trend over serial examinations matters most. The compartment feels tense. Paraesthesia appears later. Pallor, pulselessness and paralysis are late signs; distal pulses are usually present until very late, because the compartment pressure rarely exceeds systolic arterial pressure.

**Measurement.** Compartment pressure can be measured with a needle manometer system. A difference between diastolic blood pressure and compartment pressure (the delta pressure) of less than 30 mmHg is widely used as a threshold for decompression, following the work of McQueen and Court-Brown. Measurement is most useful when the patient cannot give a reliable history, such as the unconscious, sedated, intoxicated, very young or regionally anaesthetised patient. In an awake patient with convincing clinical features, do not delay fasciotomy for pressure measurement.

**Management.** Immediately split any cast through all layers to the skin and release all circumferential dressings, keep the limb at the level of the heart, correct hypotension, give oxygen, and call your senior. If symptoms do not resolve promptly, the definitive treatment is emergency fasciotomy of all affected compartments, which for the leg usually means two incisions to release all four compartments. The wounds are left open and closed or grafted later. Delayed fasciotomy beyond the point of muscle death is associated with infection, myoglobinuria and renal failure, so monitor urine output and creatine kinase in late or crush cases.`
        },
        {
          title: `Vascular injury`,
          content: `Arterial injury occurs with penetrating trauma, supracondylar fractures of the humerus in children, knee dislocations, tibial plateau fractures, and high-energy fractures around the knee and elbow. Hard signs (pulsatile bleeding, an expanding or pulsatile haematoma, a palpable thrill or audible bruit, absent distal pulses with an ischaemic limb) mandate urgent surgical exploration. Soft signs (diminished pulses, a small stable haematoma, an adjacent nerve deficit, proximity of the wound to a major vessel) warrant measurement of the ABPI and further imaging such as Doppler or CT angiography.

First realign the fracture or reduce the dislocation, which may restore flow, then reassess. Warm ischaemia time for limb muscle is limited, and outcomes deteriorate markedly the longer a limb remains ischaemic, so contact the vascular and orthopaedic teams together. In a combined injury the usual sequence is a temporary vascular shunt to restore flow, skeletal stabilisation, then definitive vascular repair, with prophylactic fasciotomy often needed after revascularisation.`
        },
        {
          title: `Pelvic fractures and haemorrhage`,
          content: `High-energy pelvic ring disruption can cause life-threatening bleeding, mostly venous from the presacral plexus and fracture surfaces, with arterial bleeding in a minority. Suspect it in any shocked trauma patient after a high-energy mechanism, and do not spring or rock the pelvis to test stability, because it can dislodge clot. A pelvic binder should be applied around the greater trochanters, not around the iliac crests, with the legs internally rotated and the knees and ankles bound together. A folded sheet tied firmly works when a commercial binder is not available.

Resuscitate according to trauma protocols, with early blood and blood products and tranexamic acid within three hours of injury (the CRASH-2 adult regimen is 1 g intravenously over 10 minutes, then 1 g infused over 8 hours), following your protocol. Look for urethral injury (blood at the meatus, perineal or scrotal haematoma, a high-riding prostate) before passing a urinary catheter; if present, do not catheterise blindly and call the urology team. Definitive haemorrhage control may need external fixation, preperitoneal packing or angioembolisation.`
        },
        {
          title: `Dislocations`,
          content: `Dislocations should be reduced as soon as safely possible, after imaging when that does not cause harmful delay. Key points for the intern:
- **Shoulder:** anterior dislocation is the commonest; check axillary nerve function before and after reduction; exclude a posterior dislocation, which is easy to miss on a single AP view, in patients after seizures or electric shock
- **Elbow:** check the brachial artery and the median and ulnar nerves; look for associated fractures of the radial head, coronoid and medial epicondyle
- **Hip:** usually posterior, from a dashboard impact; reduction within about six hours reduces the risk of avascular necrosis; check the sciatic nerve
- **Knee:** a true knee dislocation is a limb-threatening injury because of the high rate of popliteal artery injury; it may have spontaneously reduced by the time the patient arrives; any knee with multiple ligament instability after high-energy trauma should be treated as a reduced dislocation and have serial pulse checks and an ABPI
- **Ankle fracture–dislocation:** reduce immediately if the skin is tented or the foot is ischaemic, then splint`
        },
        {
          title: `Spinal fractures and cord injury`,
          content: `Spinal injury should be assumed in any patient with a high-energy mechanism, a fall from height, a calcaneal fracture, a head injury with reduced consciousness, or neck or back pain after trauma. The aim of the initial phase is to prevent secondary injury to the cord while the primary survey proceeds.

- **Spinal motion restriction:** manual in-line stabilisation, then a collar with blocks and tape or a vacuum mattress; log roll with enough staff to keep the spine aligned, and move the patient off any hard spinal board as early as possible because pressure sores begin within hours
- **Clinical decision rules:** the Canadian C-spine rule and the NEXUS criteria identify alert, stable adults who can be cleared clinically; everyone else needs imaging
- **Imaging:** CT is the first-line test in adults with suspected cervical spine injury in major trauma; MRI is used when there is a neurological deficit or a suspected ligamentous or disc injury
- **Neurological examination:** record power in each myotome, sensation in each dermatome, perianal sensation, voluntary anal contraction and the bulbocavernosus reflex, using the ASIA chart where available; preserved perianal sensation (sacral sparing) means the injury is incomplete and carries a better prognosis
- **Neurogenic shock:** hypotension with a relatively slow heart rate and warm peripheries after a cervical or high thoracic cord injury, caused by loss of sympathetic tone; it is a diagnosis of exclusion, so look for haemorrhage first, then treat with fluids, vasopressors and atropine for symptomatic bradycardia under senior direction
- **Spinal shock** is different: a temporary loss of all reflexes below the injury, which means the final severity cannot be judged until it resolves
- **Steroids:** high-dose methylprednisolone is no longer recommended as routine treatment for acute spinal cord injury

Insert a urinary catheter for retention (unless a urethral injury is suspected), protect pressure areas, start thromboprophylaxis assessment and refer early to the spinal team. A patient with a new deficit and an unstable fracture needs urgent decompression and stabilisation in a centre that can provide it.`
        },
        {
          title: `Crush injury and rhabdomyolysis`,
          content: `Prolonged entrapment under rubble, a vehicle or machinery, or a long lie after a fall, damages muscle directly and through ischaemia and reperfusion. When the limb is released, potassium, myoglobin, phosphate and acids enter the circulation. The results are hyperkalaemia with arrhythmia and sudden cardiac arrest, hypovolaemia from fluid sequestered in swollen muscle, and acute kidney injury from myoglobin in the renal tubules. This is crush syndrome, and it kills patients who looked stable at the scene.

Start generous intravenous isotonic fluid early, ideally before or during extrication, and aim for a high urine output (often quoted as about 200–300 mL per hour in adults) with a urinary catheter and an hourly chart. Check potassium, creatinine, creatine kinase, calcium and a blood gas, and attach a cardiac monitor. Treat hyperkalaemia promptly with intravenous calcium, insulin with glucose and other measures from your protocol, and involve the renal team early, because dialysis may be needed. Watch every crushed limb for compartment syndrome, and recognise that dark, cola-coloured urine with a dipstick strongly positive for blood but few red cells on microscopy suggests myoglobinuria.`
        }
      ]
    },
    {
      title: `Fractures Every House Officer Must Know`,
      content: `Certain fractures are common, carry particular risks, or are frequently missed. You should be able to recognise them, start treatment and know their urgency.`,
      subsections: [
        {
          title: `Hip (proximal femoral) fractures`,
          content: `Hip fractures occur mainly in older people after a fall from standing height and are a marker of frailty. The patient presents with hip or groin pain, inability to bear weight, and often a shortened, externally rotated leg, although undisplaced fractures may allow walking.

| Type | Blood supply to the head | Usual treatment in older adults |
|---|---|---|
| Undisplaced intracapsular | Usually preserved | Internal fixation with screws, or arthroplasty in some cases |
| Displaced intracapsular | Usually disrupted | Hemiarthroplasty, or total hip replacement in selected patients |
| Trochanteric (extracapsular) above and including the lesser trochanter | Preserved | Sliding hip screw in most cases; intramedullary nail for reverse oblique and some unstable patterns |
| Subtrochanteric | Preserved | Intramedullary nail |

For displaced intracapsular fractures, NICE suggests total hip replacement rather than hemiarthroplasty for patients who could walk independently outdoors with no more than a stick, are not cognitively impaired and are medically fit for the operation. NICE guidance also recommends surgery on the day of or the day after admission, and early surgery is associated with better outcomes; correctable medical problems should be addressed quickly rather than used as reasons for prolonged delay. Initial care includes analgesia with a femoral nerve or fascia iliaca block, assessment for the cause of the fall (syncope, arrhythmia, stroke, infection, medication), blood tests, an ECG, chest X-ray, group and save, pressure area care, delirium screening, fluid management, and early orthogeriatric input. If the X-ray is normal but the patient cannot bear weight, arrange MRI or, if not available, CT, because occult hip fractures are common. In young adults a femoral neck fracture is a high-energy injury and a surgical emergency to preserve the femoral head.`
        },
        {
          title: `Supracondylar fracture of the humerus in children`,
          content: `This is the commonest elbow fracture in children, usually after a fall on the outstretched hand with the elbow extended. Most are extension type with posterior displacement of the distal fragment. The brachial artery and the median nerve, especially its anterior interosseous branch, lie anteriorly and are stretched over the proximal fragment, and the radial nerve is also at risk.

Assess and document the radial pulse, hand perfusion (colour, warmth, capillary refill) and the function of the anterior interosseous (OK sign with flexion of the thumb interphalangeal joint and index distal interphalangeal joint), median, radial and ulnar nerves. A pink, warm, well-perfused hand without a palpable pulse needs urgent orthopaedic review and close monitoring; a pale, cold, pulseless hand is an emergency requiring immediate reduction. Splint the elbow in a position of comfort, usually 20–40 degrees of flexion, and never in tight flexion when the arm is swollen. Watch closely for forearm compartment syndrome, which leads to Volkmann ischaemic contracture: increasing pain, anxiety and rising analgesic requirement in a child are warning signs. Gartland type III fractures usually need closed reduction and percutaneous wiring.`
        },
        {
          title: `Distal radius and scaphoid fractures`,
          content: `Distal radius fractures are very common at both ends of life. The Colles fracture is a dorsally displaced and angulated extra-articular fracture after a fall on the outstretched hand, producing the dinner fork deformity; the Smith fracture is volarly displaced. Check median nerve function, because acute carpal tunnel syndrome is an indication for urgent decompression or reduction. Displaced fractures are reduced under a haematoma block or Bier block and held in a backslab; unstable or intra-articular fractures may need fixation. In older patients a wrist fracture is a sentinel fragility fracture, and they should be considered for osteoporosis assessment.

Scaphoid fractures follow a fall on the outstretched hand in young adults and are frequently missed. Look for tenderness in the anatomical snuffbox, over the scaphoid tubercle and on axial compression of the thumb. Request dedicated scaphoid views. If the X-rays are normal but the clinical suspicion is high, immobilise and arrange repeat imaging, ideally MRI, rather than discharging with a diagnosis of sprain. Missed scaphoid fractures can progress to non-union, proximal pole avascular necrosis and wrist arthritis.`
        },
        {
          title: `Ankle and tibial shaft fractures`,
          content: `Ankle fractures commonly follow twisting injuries. Use the Ottawa rules to decide whether an X-ray is needed. Stability depends on the integrity of the ankle ring formed by the medial malleolus and deltoid ligament, the lateral malleolus and lateral ligaments, and the syndesmosis. A Weber A fracture below the syndesmosis is usually stable; Weber C fractures above the syndesmosis are usually unstable; bimalleolar and trimalleolar fractures and those with talar shift are unstable. Medial tenderness with a lateral malleolar fracture raises suspicion of deltoid ligament injury and instability. Always palpate the proximal fibula to avoid missing a Maisonneuve injury. A fracture–dislocation with tented skin must be reduced at once.

Tibial shaft fractures are the commonest long bone fractures in many series and are frequently open because the anteromedial tibia lies directly beneath the skin. They are the commonest cause of compartment syndrome. Splint in an above-knee backslab, elevate moderately, and keep the patient under regular compartment observation, particularly in the first 48 hours.`
        },
        {
          title: `Femoral shaft and other high-energy fractures`,
          content: `Femoral shaft fractures usually result from high-energy trauma in adults and are associated with significant blood loss, other injuries (including ipsilateral femoral neck fractures and knee ligament injuries), fat embolism syndrome and pulmonary complications. Resuscitate, give analgesia including a femoral nerve block, and apply a traction splint or Thomas splint, which reduces pain and bleeding. Definitive treatment is usually intramedullary nailing; in many Nigerian hospitals skeletal traction remains a bridge or an alternative when surgery is delayed. In a toddler who is not yet walking, a femoral fracture should raise concern about non-accidental injury.

Other injuries that are easily missed include posterior shoulder dislocation, Lisfranc injury of the midfoot (look for plantar bruising and widening between the first and second metatarsal bases), fractures of the base of the fifth metatarsal, calcaneal fractures with associated spinal fractures, and radial head fractures with a positive fat pad sign.`
        }
      ]
    },
    {
      title: `Complications of Fractures`,
      content: `Complications are conveniently grouped by time and by whether they are local or systemic. Many are preventable, and the house officer is often the first to see the early warning signs.

| Timing | Local | Systemic |
|---|---|---|
| Immediate (at injury) | Vascular injury, nerve injury, skin and muscle damage, visceral injury (pelvis, ribs) | Haemorrhagic shock |
| Early (hours to weeks) | Compartment syndrome, infection, wound breakdown, fracture blisters, pressure sores, loss of reduction, plaster complications | Fat embolism syndrome, venous thromboembolism, rhabdomyolysis and acute kidney injury, pneumonia, delirium, tetanus, gas gangrene |
| Late (weeks to years) | Delayed union, non-union, malunion, avascular necrosis, joint stiffness, post-traumatic arthritis, growth disturbance, complex regional pain syndrome, myositis ossificans, chronic osteomyelitis, Volkmann contracture | Disability, loss of employment, chronic pain, depression |`,
      subsections: [
        {
          title: `Fat embolism syndrome`,
          content: `Fat embolism syndrome follows long bone and pelvic fractures, typically in young adults with femoral fractures, usually 24–72 hours after injury. Fat globules enter the circulation and cause a systemic inflammatory response affecting the lungs, brain and skin.

The classic triad is respiratory distress with hypoxaemia, neurological abnormality (confusion, agitation, reduced consciousness, seizures) and a petechial rash over the upper body, axillae, conjunctivae and oral mucosa. Gurd and Wilson described major and minor criteria; other findings include fever, tachycardia, retinal changes, anaemia, thrombocytopenia and fat in the urine. Treatment is supportive: oxygen, ventilatory support when needed, fluids and early skeletal stabilisation, which also reduces the risk. Hypoxaemia in a young patient with a femoral fracture on the ward should prompt this diagnosis alongside pulmonary embolism and pneumonia.`
        },
        {
          title: `Venous thromboembolism`,
          content: `Fractures of the pelvis, hip and lower limb carry a high risk of deep vein thrombosis and pulmonary embolism, increased by immobility, surgery, age, obesity, malignancy and pregnancy. Every admitted fracture patient should have a documented VTE risk assessment and appropriate mechanical and pharmacological prophylaxis, usually low molecular weight heparin according to local protocol, balanced against bleeding risk. Patients discharged in a lower limb cast should also be assessed, because guidelines suggest prophylaxis for selected patients with significant additional risk factors. Teach patients the symptoms of DVT and PE and to return if they occur.`
        },
        {
          title: `Infection, malunion and late problems`,
          content: `- **Infection** after open fractures or fixation presents with increasing pain, fever, wound discharge and raised inflammatory markers; it requires senior review, cultures and often surgical debridement. Chronic osteomyelitis with sinus formation remains a common burden in Nigerian orthopaedic practice, often linked to delayed or inadequate initial care of open fractures
- **Malunion** is union in an abnormal position, with angulation, rotation or shortening that affects function or appearance; it is a common late consequence of unsupervised traditional treatment
- **Non-union** is discussed in the healing section; it presents with continued pain and movement at the fracture site months after injury
- **Avascular necrosis** affects the femoral head, scaphoid proximal pole and talus, often presenting months later with pain and collapse on X-ray
- **Joint stiffness** follows prolonged immobilisation, particularly of the shoulder, elbow, fingers and knee; early mobilisation of joints that do not need immobilising prevents much of it
- **Complex regional pain syndrome** presents with disproportionate pain, swelling, temperature and colour changes and stiffness after an injury such as a distal radius fracture; early recognition and physiotherapy matter
- **Growth disturbance** after physeal injury in children can cause limb length discrepancy or angular deformity`
        }
      ]
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `The principles of assessment and initial management apply to everybody, but children, older adults and pregnant women have particular injury patterns, risks and needs.`,
      subsections: [
        {
          title: `Children`,
          content: `Children's bones are more elastic, have a thick and strong periosteum, and contain growth plates (physes). They therefore produce greenstick, torus and plastic deformation fractures that do not occur in adults, they heal faster, and they can remodel some deformity. Ligaments are stronger than the physis, so an injury that would sprain an adult's ligament may fracture a child's growth plate.

The Salter–Harris classification describes physeal fractures:

| Type | Fracture line | Prognosis for growth |
|---|---|---|
| I | Straight through the physis, separating epiphysis from metaphysis | Usually good; X-ray may look normal |
| II | Through the physis and out through the metaphysis (the commonest) | Usually good |
| III | Through the physis and out through the epiphysis into the joint | Guarded; intra-articular, often needs accurate reduction |
| IV | Through the metaphysis, physis and epiphysis | Guarded; risk of growth arrest and joint incongruity |
| V | Crush injury of the physis | Poor; often diagnosed in retrospect when growth arrest appears |

Non-accidental injury must be considered in every child with a fracture. Warning features include a delay in presentation, an inconsistent or changing history, a mechanism incompatible with the child's developmental stage, fractures in non-mobile infants, multiple fractures of different ages, metaphyseal corner fractures, posterior rib fractures, and other signs of abuse such as bruising in unusual places or burns. Follow your hospital's safeguarding procedure and involve the senior paediatric team; your duty is to the child's safety. Pain assessment and analgesia should use age-appropriate tools and weight-based dosing, and a parent should stay with the child wherever possible.`
        },
        {
          title: `Older adults`,
          content: `Fractures in older adults are usually fragility fractures from low-energy falls, and they are often the presenting feature of frailty, osteoporosis or acute illness. Always ask why the patient fell: syncope, arrhythmia, stroke, hypoglycaemia, infection, dehydration, postural hypotension and polypharmacy are common causes and must be treated alongside the fracture.

Older patients are at high risk of delirium, pressure sores, hospital-acquired pneumonia, urinary retention, constipation, dehydration, malnutrition and loss of independence. Use regional anaesthesia, avoid sedating drugs where possible, screen for delirium, keep fasting times short, mobilise early after surgery, and involve the orthogeriatric, physiotherapy and social teams. A long lie on the floor before discovery should prompt assessment for rhabdomyolysis, hypothermia and pressure injury. After a fragility fracture, assess for osteoporosis and falls risk to prevent the next fracture.`
        },
        {
          title: `Pregnancy`,
          content: `Trauma in pregnancy involves two patients, but the best care for the fetus is resuscitation of the mother. After about 20 weeks' gestation, manually displace the uterus to the left or tilt the patient to relieve aortocaval compression when she is supine. Pelvic fractures can cause major maternal haemorrhage because of the engorged pelvic vessels, and may injure the fetus directly; involve the obstetric team early for fetal assessment.

Necessary imaging should not be withheld because of pregnancy; the radiation dose from plain limb radiographs is very small, and the uterus can be shielded where it does not obscure the region of interest. Use ultrasound where it answers the question. Choose drugs with established safety in pregnancy: paracetamol and opioids are commonly used for acute pain, while NSAIDs are avoided, particularly in the third trimester. Pregnancy and the postpartum period sharply increase the risk of venous thromboembolism, so thromboprophylaxis decisions need particular care. Rhesus-negative women with abdominal or pelvic trauma should be considered for anti-D immunoglobulin.`
        },
        {
          title: `Pathological fractures`,
          content: `A fracture after trivial trauma, a fracture through an abnormal-looking area of bone, or a history of preceding bone pain should raise suspicion of a pathological fracture. Common causes include metastases (from breast, prostate, lung, kidney and thyroid primaries), multiple myeloma, primary bone tumours, osteomyelitis, bone cysts in children, and metabolic bone disease including osteoporosis and renal osteodystrophy. In sickle cell disease, bone infarction and osteomyelitis weaken bone and complicate healing. Before any fixation is planned, the team must know the diagnosis: a solitary lytic lesion could be a primary sarcoma, and fixing it without a biopsy can contaminate the whole bone and compromise limb salvage. Note the possibility on your referral, check calcium, renal function and a full blood count, and let the senior plan investigations.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many of the standards in international guidelines assume immediate access to CT, theatre, implants, blood and specialist teams. In much of Nigeria some or all of these may be delayed. The principles still apply, and good basic care prevents most of the disasters.`,
      subsections: [
        {
          title: `Doing the basics excellently`,
          content: `- **Examine and document** the neurovascular status before and after every intervention; this costs nothing
- **Use plaster of Paris backslabs** rather than complete casts in fresh injuries, and teach patients and relatives the warning signs
- **Give antibiotics and tetanus prophylaxis** for open fractures at the first contact, even if theatre is many hours away; an antibiotic given in the emergency department within the hour matters more than the brand chosen
- **Photograph wounds** with a phone, following your hospital's policy on consent and storage, so that seniors do not need to repeatedly undress the wound
- **Splint femoral fractures** with a Thomas splint or skeletal traction; this controls pain and bleeding and can achieve union when surgery is not possible
- **Use simple pelvic binding** with a sheet when a commercial binder is not available
- **Monitor compartments** clinically, with a clear plan for who checks, how often and what triggers escalation
- **Plan early** for the cost of implants and theatre with the family and social welfare services, so that financial delay does not quietly become clinical harm`
        },
        {
          title: `Traditional bone setters`,
          content: `Traditional bone setters are trusted in many communities, are often more accessible and cheaper than hospital care, and treat a large number of fractures in Nigeria. Their methods vary, and some achieve acceptable results in simple closed injuries. However, their tight splints applied over fresh swelling, without monitoring, are a recognised cause of limb ischaemia and gangrene, compartment syndrome and Volkmann contracture, and their management of open fractures commonly leads to chronic osteomyelitis, malunion and non-union. Patients often present late with established complications.

Treat these patients without judgement or blame: they made a reasonable choice in their circumstances, and hostility discourages them from returning. Take a careful history of what was done, remove any splints and inspect the skin and circulation at once, and document the findings clearly. Advocacy and community education, and in some places training programmes for bone setters on recognising danger signs and referring early, are part of the wider solution.`
        },
        {
          title: `Referral and transfer`,
          content: `If your hospital cannot provide definitive care, arrange transfer early. Before transfer:
- Complete the primary survey and stabilise the patient
- Splint all fractures and dress all wounds
- Give analgesia, antibiotics and tetanus prophylaxis as indicated
- Secure intravenous access and, if needed, start blood transfusion
- Document the neurovascular status, the time of each finding and all treatment given
- Send copies of X-rays or images, the referral letter and the drug chart with the patient
- Speak directly to the receiving team, using a structured format such as SBAR

Patients with ischaemic limbs, open fractures needing soft tissue reconstruction, spinal injuries with deficit and unstable pelvic injuries should be moved to a centre that can manage them as early as safely possible.`
        },
        {
          title: `Communication and the phone call to your senior`,
          content: `A good referral is concise and complete. A practical format is:
1. Who you are and why you are calling (a sentence)
2. The patient: name, age, relevant comorbidities and the mechanism of injury
3. The findings: primary survey status, then the fracture described in standard terms, the skin and wound, and the neurovascular status with times
4. What you have done: analgesia, splint, antibiotics, tetanus, fluids, imaging
5. What you are worried about and what you want from the senior

For example: "I am calling about a 32-year-old motorcyclist with an open fracture of the right tibial shaft, a 4 cm anteromedial wound with soil contamination, foot pulses present, compartments soft, sensation and movement intact. He had co-amoxiclav and tetanus toxoid and immunoglobulin within the hour, the wound is photographed and dressed, he is in an above-knee backslab, and the X-ray shows a comminuted mid-shaft fracture. I think he needs debridement tonight because of the contamination; can you review him?"`
        }
      ]
    }
  ],

  keyPoints: [
    `A fracture is always a soft tissue injury too; the skin, muscle, vessels and nerves determine much of the outcome`,
    `In high-energy injury, complete the primary survey before focusing on the fracture; control catastrophic bleeding and stabilise the unstable pelvis as part of resuscitation`,
    `Assess and document the distal neurovascular status in named nerve territories before and after every splint, reduction or manipulation`,
    `Use the rule of twos for imaging: two views, two joints, and repeat imaging when suspicion persists despite a normal film`,
    `Describe fractures systematically: open or closed, bone and site, pattern, displacement (translation, angulation, rotation, shortening) and neurovascular status`,
    `Any wound on a fractured segment is an open fracture until proven otherwise: give IV antibiotics within the hour, tetanus prophylaxis, photograph, dress with saline gauze and splint`,
    `Compartment syndrome is a clinical diagnosis: pain out of proportion and pain on passive stretch are early; absent pulses are late; split casts to skin and call for fasciotomy`,
    `A palpable pulse does not exclude arterial injury; use the ABPI after knee dislocation and high-risk lower limb injuries`,
    `Reduce dislocations and realign fractures that threaten skin or perfusion urgently, then recheck and document`,
    `Hip fractures in older people need early analgesia with a nerve block, a medical assessment of the cause of the fall and surgery on the day of or after admission`,
    `In children, consider physeal injury (Salter–Harris) and non-accidental injury; in older adults, consider frailty, delirium and osteoporosis`,
    `Good basic care (backslabs, traction, early antibiotics, careful monitoring and early referral) prevents most fracture disasters in resource-limited settings`
  ],

  examTips: [
    `Know the Gustilo–Anderson classification in detail, including the IIIA, IIIB and IIIC subtypes and the injuries automatically graded type III`,
    `Be able to list the early and late signs of compartment syndrome and state the delta pressure threshold of 30 mmHg`,
    `Learn the nerve and vessel at risk for each classic fracture and dislocation, and the exact clinical test for each nerve`,
    `Know the Salter–Harris types and their prognosis, and the warning features of non-accidental injury`,
    `Be able to recite the Ottawa ankle and foot rules exactly`,
    `Know the blood supply of the femoral head and scaphoid and why fractures there risk avascular necrosis`,
    `Understand the difference between delayed union, non-union and malunion, and between hypertrophic and atrophic non-union`,
    `Be prepared to describe an X-ray aloud using a systematic order; examiners reward structure`
  ],

  clinicalPearls: [
    `The patient who needs more and more morphine for a tibial fracture has compartment syndrome until proven otherwise`,
    `A small puncture wound oozing fat-stained blood over a tibial fracture is an open fracture`,
    `Photograph the open fracture wound once, then keep it covered; every look exposes it to hospital organisms`,
    `If the first X-ray of a suspected scaphoid or hip fracture is normal, believe the patient and arrange further imaging`,
    `Bind the pelvis over the greater trochanters, not the iliac crests, and never spring an unstable pelvis`,
    `A knee that is grossly unstable after high-energy trauma is a reduced knee dislocation; check and recheck the foot pulses`,
    `Remove rings from an injured hand in the first few minutes; later it may mean cutting them off`,
    `When splitting a cast for pain, cut through every layer of padding down to skin along the whole length`,
    `In a non-walking infant, a long bone fracture without a convincing explanation needs a safeguarding assessment`
  ],

  commonMistakes: [
    `Not documenting neurovascular status before splinting or manipulation, so later deficits cannot be interpreted`,
    `Relying on a palpable distal pulse to exclude compartment syndrome or arterial injury`,
    `Delaying antibiotics for an open fracture until the patient reaches theatre or the orthopaedic team arrives`,
    `Applying a complete circumferential cast over a fresh, swelling injury`,
    `Requesting a single view or failing to include the joint above and below, missing Monteggia, Galeazzi and Maisonneuve injuries`,
    `Discharging a patient with a suspected scaphoid fracture as a sprain because the X-ray is normal`,
    `Being distracted by an obvious limb deformity and missing a life-threatening chest, abdominal or pelvic injury`,
    `Undertreating pain, especially in older adults and children, or withholding analgesia until after imaging`,
    `Repeatedly removing the dressing of an open fracture for each new examiner`,
    `Passing a urethral catheter in a pelvic fracture with blood at the meatus`
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Blom A, Warwick D, Whitehouse M, editors. Apley and Solomon's System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2017.`,
    `McRae R, Esser M. Practical Fracture Treatment. 5th ed. Edinburgh: Churchill Livingstone Elsevier; 2008.`,
    `British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. London: British Orthopaedic Association; 2017.`,
    `British Orthopaedic Association. BOAST: Diagnosis and Management of Compartment Syndrome of the Limbs. London: British Orthopaedic Association.`,
    `National Institute for Health and Care Excellence. Fractures (complex): assessment and management (NG37). London: NICE; 2016.`,
    `National Institute for Health and Care Excellence. Fractures (non-complex): assessment and management (NG38). London: NICE; 2016.`,
    `National Institute for Health and Care Excellence. Hip fracture: management (CG124). London: NICE; 2011, updated 2023.`,
    `Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.`,
    `Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.`,
    `Salter RB, Harris WR. Injuries involving the epiphyseal plate. J Bone Joint Surg Am. 1963;45(3):587–622.`,
    `McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures: the pressure threshold for decompression. J Bone Joint Surg Br. 1996;78(1):99–104.`,
    `Stiell IG, Greenberg GH, McKnight RD, et al. A study to develop clinical decision rules for the use of radiography in acute ankle injuries. Ann Emerg Med. 1992;21(4):384–390.`,
    `Gurd AR, Wilson RI. The fat embolism syndrome. J Bone Joint Surg Br. 1974;56(3):408–416.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old man has a closed tibial shaft fracture, placed in an above-knee backslab six hours ago. He now needs repeated morphine doses, says the pain is worse than at admission, and cries out when the nurse passively extends his toes. Dorsalis pedis pulse is palpable and capillary refill is normal. What is the most appropriate immediate action?`,
      options: [
        `Reassure him, because a palpable pulse excludes compartment syndrome`,
        `Increase the morphine dose and reassess in four hours`,
        `Release the bandage and split the backslab padding to skin, keep the leg at heart level and call the senior urgently for fasciotomy assessment`,
        `Elevate the leg as high as possible on pillows to reduce swelling`,
        `Arrange an MRI of the leg the next morning`
      ],
      correctAnswer: 2,
      explanation: `Escalating analgesic requirement and pain on passive stretch are the early, reliable features of acute compartment syndrome, while pulses are usually preserved until very late. Releasing all circumferential dressings to skin, keeping the limb at heart level and urgent senior review for fasciotomy is correct. More morphine masks progression. Marked elevation lowers arterial perfusion pressure and worsens compartment ischaemia. MRI has no role and delay risks muscle necrosis within hours.`
    },
    {
      id: 'q2',
      question: `A motorcyclist has a deformed right leg with a 3 cm wound over the tibial shaft, soiled with roadside earth. The orthopaedic team is in theatre and will see him in about three hours. Which action is most important to take now in the emergency department?`,
      options: [
        `Give intravenous antibiotics and tetanus prophylaxis, photograph the wound and cover it with saline-moistened sterile gauze`,
        `Irrigate the wound thoroughly with several litres of saline at the bedside`,
        `Probe the wound with a sterile instrument to confirm that it reaches the bone`,
        `Close the wound with sutures to reduce contamination`,
        `Withhold antibiotics until wound swabs have been taken in theatre`
      ],
      correctAnswer: 0,
      explanation: `Early intravenous antibiotics, ideally within one hour of injury, are the single most important intervention to reduce deep infection in open fractures, together with tetanus prophylaxis, wound photography and a sterile saline dressing. Formal irrigation and probing belong in theatre where debridement can be performed and add contamination in the department. Primary closure of a contaminated wound invites infection. Delaying antibiotics for cultures is wrong, because cultures taken before debridement do not guide treatment and delay increases infection.`
    },
    {
      id: 'q3',
      question: `At debridement, a tibial fracture has a 6 cm wound with extensive periosteal stripping and exposed bone that cannot be covered with local tissue. Foot perfusion is normal and no arterial repair is needed. What is the Gustilo–Anderson grade?`,
      options: [
        `Type I`,
        `Type II`,
        `Type IIIA`,
        `Type IIIC`,
        `Type IIIB`
      ],
      correctAnswer: 4,
      explanation: `Type IIIB injuries have extensive soft tissue loss with periosteal stripping and exposed bone that requires flap coverage, regardless of the skin wound length. Type II is a 1–10 cm wound without extensive soft tissue damage, and the grade is upgraded once stripping and exposed bone are found. Type IIIA has extensive damage but adequate soft tissue coverage of bone. Type IIIC requires an arterial injury needing repair, which is absent here. Type I wounds are under 1 cm.`
    },
    {
      id: 'q4',
      question: `A 7-year-old boy fell from a mango tree onto his outstretched hand. His elbow is swollen, X-ray shows a completely displaced extension-type supracondylar fracture, the hand is pink and warm, but he cannot flex the tip of his thumb or index finger. Which nerve is most likely injured?`,
      options: [
        `Radial nerve`,
        `Anterior interosseous branch of the median nerve`,
        `Ulnar nerve`,
        `Musculocutaneous nerve`,
        `Posterior interosseous nerve`
      ],
      correctAnswer: 1,
      explanation: `Inability to flex the thumb interphalangeal joint and the index distal interphalangeal joint (a failed OK sign) indicates anterior interosseous nerve palsy, the commonest nerve injury with extension-type supracondylar fractures, because the nerve is tented over the proximal fragment. The radial and posterior interosseous nerves control extension, not flexion. The ulnar nerve controls finger abduction and is more often injured in flexion-type fractures or by medial pinning. The musculocutaneous nerve is rarely involved.`
    },
    {
      id: 'q5',
      question: `A 78-year-old woman fell at home and cannot bear weight. Her left leg is shortened and externally rotated, and X-ray shows a displaced intracapsular femoral neck fracture. She is in severe pain. Which is the most appropriate initial analgesic strategy?`,
      options: [
        `Oral ibuprofen 400 mg three times daily`,
        `Intramuscular pethidine every four hours`,
        `Skin traction alone without drugs`,
        `Fascia iliaca or femoral nerve block, with paracetamol and carefully titrated opioid if needed`,
        `Withhold analgesia until the orthopaedic team has examined her`
      ],
      correctAnswer: 3,
      explanation: `For hip fractures, regional anaesthesia with a fascia iliaca or femoral nerve block, combined with regular paracetamol and cautiously titrated opioid, gives effective analgesia and reduces opioid use and delirium in older people. NSAIDs are best avoided in older patients because of renal, gastrointestinal and cardiac risk. Intramuscular pethidine has unpredictable absorption and toxic metabolites. Skin traction does not reliably relieve pain. Withholding analgesia for examination is never justified and causes harm.`
    },
    {
      id: 'q6',
      question: `A 30-year-old was the driver in a head-on collision. He has a grossly unstable right knee with multiple ligament laxity; the X-ray shows no fracture and the joint is in place. Foot pulses are faint compared with the left. What is the most appropriate next step?`,
      options: [
        `Measure the ankle–brachial pressure index and request urgent vascular and orthopaedic review`,
        `Apply a knee brace and arrange outpatient MRI`,
        `Discharge with crutches because the joint is reduced`,
        `Aspirate the knee to relieve pain`,
        `Recheck pulses at the next routine ward round`
      ],
      correctAnswer: 0,
      explanation: `Multiligament instability after high-energy trauma indicates a knee dislocation that has spontaneously reduced, which carries a high risk of popliteal artery injury. Asymmetrical pulses demand ABPI measurement and urgent vascular and orthopaedic assessment, because intimal injury can thrombose and ischaemia time is critical. A brace with outpatient MRI or discharge ignores a limb-threatening vascular risk. Aspiration does not address the danger, and waiting for a routine round risks irreversible ischaemia.`
    },
    {
      id: 'q7',
      question: `A 22-year-old man fell on his outstretched hand while playing football. He has tenderness in the anatomical snuffbox. Dedicated scaphoid X-rays show no fracture. What is the most appropriate management?`,
      options: [
        `Diagnose a wrist sprain and discharge with analgesia only`,
        `Apply a full above-elbow cast for twelve weeks`,
        `Immobilise the wrist and arrange further imaging, ideally MRI, or clinical and radiological review within about two weeks`,
        `Inject local anaesthetic and steroid into the snuffbox`,
        `Refer for immediate internal fixation of the scaphoid`
      ],
      correctAnswer: 2,
      explanation: `Scaphoid fractures are often invisible on initial radiographs, and the retrograde blood supply means a missed fracture can progress to non-union and proximal pole necrosis. A clinically suspected fracture is immobilised and further imaging is arranged, with MRI the most sensitive option, or repeat review if MRI is unavailable. Discharge as a sprain is the classic mistake. Prolonged above-elbow casting and fixation are not justified without a confirmed fracture, and steroid injection has no role.`
    },
    {
      id: 'q8',
      question: `A 40-year-old pedestrian struck by a bus has BP 80/50 mmHg and pulse 130/min. The chest X-ray and FAST are negative, and there is pelvic pain with perineal bruising. How should a pelvic binder be applied?`,
      options: [
        `Around the iliac crests, tightened after springing the pelvis to confirm instability`,
        `Around the lower abdomen at the level of the umbilicus`,
        `Around the thighs above the knees only`,
        `Loosely, so that a urinary catheter can be inserted first`,
        `Centred over the greater trochanters, with the legs internally rotated and the knees and ankles bound together`
      ],
      correctAnswer: 4,
      explanation: `A pelvic binder reduces pelvic volume and stabilises the ring when placed over the greater trochanters, with internal rotation and binding of the lower limbs. Placement over the iliac crests or abdomen is ineffective and can widen the injury. Springing the pelvis can dislodge clot and worsen bleeding. Binding the thighs alone does not close the ring. Perineal bruising raises suspicion of urethral injury, so catheterisation should not take priority over haemorrhage control.`
    },
    {
      id: 'q9',
      question: `A 26-year-old man has a femoral shaft fracture from a motorcycle crash. On the second day in skeletal traction he becomes confused, with SpO2 86% on air and petechiae across his axillae and conjunctivae. What is the most likely diagnosis?`,
      options: [
        `Hospital-acquired pneumonia`,
        `Fat embolism syndrome`,
        `Alcohol withdrawal`,
        `Opioid toxicity`,
        `Acute compartment syndrome of the thigh`
      ],
      correctAnswer: 1,
      explanation: `Fat embolism syndrome typically appears 24–72 hours after long bone fractures in young adults, with the triad of hypoxaemia, neurological disturbance and a petechial rash over the upper body, axillae and conjunctivae. Pneumonia does not cause the petechial rash. Alcohol withdrawal and opioid toxicity can cause confusion but not petechiae, and opioid toxicity produces miosis and hypoventilation. Compartment syndrome causes local pain and tension rather than systemic hypoxaemia.`
    },
    {
      id: 'q10',
      question: `A patient has a fracture of the distal third of the tibia and a painful ankle. Which additional radiograph is most important to request according to the rule of twos?`,
      options: [
        `A chest X-ray`,
        `Oblique views of the foot only`,
        `A pelvic X-ray`,
        `AP and lateral views of the whole tibia including the knee and ankle joints`,
        `A comparison view of the opposite ankle`
      ],
      correctAnswer: 3,
      explanation: `For a long bone fracture, the rule of twos requires two views at right angles that include the joint above and the joint below, because forces transmitted along the limb can cause a second injury such as a proximal fibular (Maisonneuve) fracture or a knee injury. Comparison views of the opposite side are mainly useful in children with physeal anatomy. Foot views, pelvic and chest films may be needed for other reasons but do not satisfy this principle.`
    },
    {
      id: 'q11',
      question: `A 35-year-old woman is brought six days after a forearm fracture was treated by a traditional bone setter with tight bamboo splints. Her fingers are swollen, dusky and cool, and she has severe pain on passive finger extension. What should be done first?`,
      options: [
        `Arrange an outpatient orthopaedic appointment`,
        `Remove all splints and bindings immediately, assess perfusion and compartments, and call the senior urgently`,
        `Apply a complete plaster cast over the bone setter's splints`,
        `Give oral antibiotics and review in a week`,
        `Counsel her about the dangers of traditional treatment before examining the limb`
      ],
      correctAnswer: 1,
      explanation: `Tight circumferential splints over a swollen forearm can cause ischaemia and compartment syndrome leading to Volkmann contracture or gangrene. The immediate step is to remove all constricting material, assess perfusion and compartments, and escalate urgently for possible fasciotomy. Outpatient review or antibiotics delay limb-saving treatment. A cast over the splints worsens constriction. Counselling is appropriate later and should be non-judgemental, but it must never delay assessment of a threatened limb.`
    },
    {
      id: 'q12',
      question: `A 9-year-old girl has a wrist injury. X-ray shows a fracture line passing through the distal radial physis and exiting through the metaphysis, with a small metaphyseal fragment. What is the Salter–Harris type?`,
      options: [
        `Type I`,
        `Type III`,
        `Type IV`,
        `Type V`,
        `Type II`
      ],
      correctAnswer: 4,
      explanation: `A Salter–Harris type II injury passes through the physis and exits through the metaphysis, leaving a metaphyseal fragment (the Thurston–Holland fragment); it is the commonest type and has a good prognosis for growth. Type I passes only through the physis. Type III passes through the physis and exits through the epiphysis into the joint. Type IV crosses metaphysis, physis and epiphysis. Type V is a crush injury of the physis, often recognised only later.`
    },
    {
      id: 'q13',
      question: `An 8-month-old infant who is not yet crawling is brought with a swollen thigh. X-ray shows a spiral femoral shaft fracture. The parents say the baby rolled off a sofa yesterday, but the injury was first noticed this morning. What is the most appropriate approach?`,
      options: [
        `Treat the fracture and initiate the hospital safeguarding procedure with senior paediatric involvement`,
        `Treat the fracture and discharge, since a fall from a sofa explains it`,
        `Confront the parents and accuse them of abuse`,
        `Delay all treatment until social services have attended`,
        `Order a bone density scan to exclude osteoporosis before any other step`
      ],
      correctAnswer: 0,
      explanation: `A long bone fracture in a non-mobile infant, with delayed presentation and a mechanism that may not explain the injury, requires assessment for non-accidental injury. The correct response is to treat the injury and its pain and follow the safeguarding procedure with senior paediatric input, which usually includes a skeletal survey. Discharging without assessment may return the child to danger. Accusation damages the process, and delaying treatment harms the child. Bone fragility is considered within the full workup, not as a first step.`
    },
    {
      id: 'q14',
      question: `A 45-year-old man injured his ankle stepping off a bus. He can walk four steps with a limp in the department. He has tenderness at the anterior aspect of the lateral ankle ligaments only, without tenderness of the posterior edge or tip of either malleolus, the navicular or the base of the fifth metatarsal. What does the Ottawa ankle rule indicate?`,
      options: [
        `Ankle X-ray is required because there is pain in the malleolar zone`,
        `Foot X-ray is required because he walks with a limp`,
        `CT of the ankle is required`,
        `No X-ray is required on the basis of the rule`,
        `MRI is required to exclude ligament injury before discharge`
      ],
      correctAnswer: 3,
      explanation: `The Ottawa ankle rule requires radiography only with malleolar pain plus bony tenderness at the posterior edge or tip of either malleolus, or inability to bear weight for four steps immediately and in the department. This patient can take four steps despite limping and has no bony tenderness at the specified sites, so the rule does not require an X-ray. Pain in the zone alone is insufficient. Limping still counts as bearing weight. CT and MRI are not indicated.`
    },
    {
      id: 'q15',
      question: `A 60-year-old man has a displaced ankle fracture–dislocation. The skin over the medial malleolus is tight, white and blanched, and the foot is cool with sluggish capillary refill. The X-ray has been taken. What is the most appropriate next step?`,
      options: [
        `Book open reduction and internal fixation for the next elective list`,
        `Apply a complete below-knee cast in the current position`,
        `Perform urgent closed reduction with adequate analgesia, apply a backslab and recheck neurovascular status and skin`,
        `Elevate the foot and recheck in the morning`,
        `Arrange CT before any manipulation`
      ],
      correctAnswer: 2,
      explanation: `Tented, blanched skin and compromised perfusion are indications for immediate reduction, because skin necrosis will convert a closed injury to an open one and ischaemia threatens the foot. Gentle realignment under adequate analgesia, a backslab and repeat neurovascular and skin assessment are required. Waiting for an elective list or the morning risks skin loss and limb compromise. A full cast in the displaced position does not correct the problem. CT is useful for planning fixation later, not before an urgent reduction.`
    },
    {
      id: 'q16',
      question: `A 33-year-old with an open tibial fracture says he had a tetanus injection as a child but nothing since, and the wound contains farm soil. Which tetanus prophylaxis is most appropriate?`,
      options: [
        `No prophylaxis because he was immunised in childhood`,
        `Tetanus immunoglobulin only`,
        `Oral metronidazole instead of vaccination`,
        `A tetanus toxoid-containing vaccine plus human tetanus immunoglobulin at a different site`,
        `A tetanus toxoid booster in six weeks`
      ],
      correctAnswer: 3,
      explanation: `An open fracture contaminated with soil is a high-risk tetanus-prone wound. A patient whose immunisation is incomplete or uncertain should receive a toxoid-containing vaccine and human tetanus immunoglobulin, injected at different sites, giving both immediate passive and longer-term active protection. A remote childhood dose does not guarantee protection. Immunoglobulin alone omits active immunisation. Antibiotics do not replace tetanus prophylaxis, and delaying the vaccine for six weeks leaves him unprotected during the period of greatest risk.`
    },
    {
      id: 'q17',
      question: `A 68-year-old woman presents with a femoral shaft fracture after stepping off a kerb. She describes thigh pain at night for two months beforehand and has lost weight. X-ray shows a transverse fracture through a lytic area. Before any fixation, what is the most important consideration?`,
      options: [
        `Establishing the diagnosis of the lesion, including whether it could be a primary bone tumour, before definitive surgery`,
        `Immediate intramedullary nailing to allow mobilisation, with histology unnecessary`,
        `Treating it as an ordinary osteoporotic fracture`,
        `Discharging in skin traction to await spontaneous union`,
        `Starting bisphosphonates and avoiding any investigation`
      ],
      correctAnswer: 0,
      explanation: `A fracture through a lytic lesion after trivial trauma with prodromal pain is pathological. Most such lesions in older adults are metastases or myeloma, but a solitary lesion may be a primary sarcoma, and nailing it without diagnosis can spread tumour through the canal and prevent limb salvage. Staging and biopsy, planned by seniors, come first. Treating it as simple osteoporosis or expecting union in traction ignores the underlying disease, and bisphosphonates do not replace diagnosis.`
    },
    {
      id: 'q18',
      question: `A 29-year-old woman, 32 weeks pregnant, has a closed displaced distal radius fracture after a fall. She is anxious about radiation. Which statement best guides your management?`,
      options: [
        `Avoid all X-rays until after delivery and treat clinically`,
        `Give ibuprofen as first-line analgesia`,
        `Obtain the necessary wrist radiographs, which deliver a very small dose, use paracetamol and opioid as needed, and position her with left lateral tilt or uterine displacement when supine`,
        `Perform a CT of the abdomen to check the fetus before treating the wrist`,
        `Manipulate the fracture without imaging to avoid any radiation`
      ],
      correctAnswer: 2,
      explanation: `Necessary imaging should not be withheld in pregnancy; plain limb radiographs carry a negligible fetal dose, especially with shielding. Paracetamol and opioids are standard analgesics, whereas NSAIDs are avoided, particularly in the third trimester because of effects on the fetal ductus arteriosus and kidneys. Left lateral tilt or uterine displacement relieves aortocaval compression. Withholding X-rays or manipulating blind risks malunion. Abdominal CT is not indicated for an isolated wrist injury from a simple fall.`
    },
    {
      id: 'q19',
      question: `A 55-year-old man with a pelvic ring fracture after a crash has blood at the urethral meatus and a perineal haematoma. The nurse asks to pass a urinary catheter to monitor urine output. What is the best response?`,
      options: [
        `Pass a standard catheter gently and use lubricant`,
        `Pass a smaller catheter with more force`,
        `Insert a suprapubic catheter blind at the bedside without imaging`,
        `Wait for spontaneous voiding and measure each volume passed`,
        `Do not pass a urethral catheter; request urgent urology review and imaging of the urethra`
      ],
      correctAnswer: 4,
      explanation: `Blood at the meatus and perineal haematoma with a pelvic fracture suggest urethral injury. Blind urethral catheterisation can convert a partial tear into a complete one and introduce infection, so it is withheld until the urethra has been assessed, typically by retrograde urethrography, with urology involvement. Forcing a catheter of any size is dangerous. A suprapubic catheter may be needed but should be placed by an experienced operator with imaging guidance where possible. Waiting for voiding gives no reliable hourly output in a shocked patient.`
    },
    {
      id: 'q20',
      question: `A 70-year-old man has a hip fracture confirmed at 10 pm. His blood pressure is 150/90 mmHg, he takes aspirin, and his sodium is mildly low but stable. The theatre has space the next afternoon. When should surgery ideally take place?`,
      options: [
        `After a two-week period to normalise all blood tests`,
        `On the day of or the day after admission, while correcting treatable medical problems promptly`,
        `Only after aspirin has been stopped for ten days`,
        `After a delay of at least one week to allow swelling to settle`,
        `Surgery is unnecessary; manage in skin traction for eight weeks`
      ],
      correctAnswer: 1,
      explanation: `NICE recommends hip fracture surgery on the day of or the day after admission, and delay beyond this is associated with worse outcomes. Correctable problems such as anaemia, fluid and electrolyte disturbances and uncontrolled heart failure should be addressed quickly rather than used as reasons for prolonged postponement. Aspirin alone is not a reason to delay. Waiting a week or two increases complications such as pressure sores, pneumonia and delirium, and conservative traction is reserved for rare cases unfit for any surgery.`
    },
    {
      id: 'q21',
      question: `A 19-year-old was struck on the forearm with a stick. X-ray of the forearm shows a displaced fracture of the proximal third of the ulna. The radial head appears to point away from the capitellum on the lateral view. What injury has been identified?`,
      options: [
        `Galeazzi fracture–dislocation`,
        `Colles fracture`,
        `Smith fracture`,
        `Isolated nightstick fracture of the ulna`,
        `Monteggia fracture–dislocation`
      ],
      correctAnswer: 4,
      explanation: `A Monteggia injury is a proximal ulnar fracture with dislocation of the radial head, recognised when a line along the radial neck fails to pass through the capitellum on every view. It is often missed if the elbow is not imaged. Galeazzi is a distal radial shaft fracture with distal radioulnar joint dislocation. Colles and Smith fractures are distal radius fractures. Calling this an isolated nightstick fracture misses the radial head dislocation, which then becomes difficult to treat.`
    },
    {
      id: 'q22',
      question: `A 50-year-old woman had a distal radius fracture reduced and placed in a backslab yesterday. She returns with increasing tingling in the thumb, index and middle fingers and reduced sensation at the index fingertip, which was normal after reduction. What is the most likely problem and response?`,
      options: [
        `Ulnar nerve injury; reassure and review in clinic`,
        `Acute carpal tunnel syndrome from median nerve compression; loosen the dressings and seek urgent orthopaedic review`,
        `Radial nerve palsy; apply a wrist drop splint`,
        `Normal post-reduction swelling; no action needed`,
        `Complex regional pain syndrome; start physiotherapy`
      ],
      correctAnswer: 1,
      explanation: `New median nerve symptoms after a distal radius fracture suggest acute carpal tunnel syndrome from swelling, haematoma, fracture position or a tight or flexed splint. Release constricting dressings, check wrist position and arrange urgent orthopaedic review, because persistent symptoms may need reduction or carpal tunnel decompression. The ulnar nerve supplies the little finger and the radial nerve the dorsal first web space, so neither fits. Dismissing new deficits as swelling is dangerous, and complex regional pain syndrome develops later.`
    },
    {
      id: 'q23',
      question: `Six months after a closed tibial shaft fracture treated in a cast, a 38-year-old smoker still has pain on weight bearing and movement at the fracture site. X-rays show abundant callus around a persisting fracture gap with flared bone ends. Which description best fits?`,
      options: [
        `Malunion`,
        `Normal healing`,
        `Atrophic non-union`,
        `Hypertrophic non-union`,
        `Avascular necrosis`
      ],
      correctAnswer: 3,
      explanation: `Persistent movement and pain months after injury with abundant callus that fails to bridge the gap indicate hypertrophic non-union. The biology is adequate but there is too much movement, so treatment centres on improving stability, for example with intramedullary nailing or compression fixation. Atrophic non-union shows little or no callus and needs biological stimulation such as grafting. Malunion is union in a poor position. Six months of motion is not normal healing, and avascular necrosis affects particular bones such as the femoral head.`
    },
    {
      id: 'q24',
      question: `A 42-year-old has a crushed leg after being trapped under a lorry for several hours. Pulses are present but the leg is tense, he is now drowsy from sedation and cannot report pain reliably. What is the most useful next step to decide on fasciotomy?`,
      options: [
        `Measure compartment pressure and calculate the difference from diastolic pressure`,
        `Wait until he wakes up to ask about pain`,
        `Rely on the presence of distal pulses to exclude the diagnosis`,
        `Obtain an X-ray of the leg`,
        `Check the erythrocyte sedimentation rate`
      ],
      correctAnswer: 0,
      explanation: `In a patient who cannot give a reliable history, compartment pressure measurement is most useful; a difference between diastolic blood pressure and compartment pressure below 30 mmHg is widely used to indicate decompression. Waiting for him to wake risks irreversible muscle necrosis. Distal pulses are usually present until very late. An X-ray shows bone, not compartment pressure, and the ESR is irrelevant. In crush injury, also monitor creatine kinase and urine output for rhabdomyolysis.`
    },
    {
      id: 'q25',
      question: `A house officer is applying a plaster of Paris backslab to a freshly reduced distal radius fracture. Which practice is most appropriate?`,
      options: [
        `Use hot water to make the plaster set faster`,
        `Mould the plaster with the fingertips to create a firm three-point fit`,
        `Pad bony prominences, mould with the palms, leave the metacarpophalangeal joints free, and check neurovascular status before and after`,
        `Apply a complete circumferential cast immediately to hold the reduction`,
        `Wrap the crepe bandage tightly to stop the slab moving`
      ],
      correctAnswer: 2,
      explanation: `Safe backslab application requires padding over bony prominences, moulding with the flat of the palms to avoid pressure points, leaving the metacarpophalangeal joints free so the fingers can move, and documented neurovascular checks before and after. Hot water speeds setting and increases heat, risking burns. Fingertip moulding creates indentations that cause pressure sores. A complete cast over a fresh, swelling injury, or a tight bandage, risks compartment syndrome and nerve compression.`
    }
  ]
};

export default article;
