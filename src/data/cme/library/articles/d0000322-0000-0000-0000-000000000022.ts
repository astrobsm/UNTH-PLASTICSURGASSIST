import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Orthopaedic Surgery: Fracture Principles and Common Conditions',

  overview: `Fractures are among the commonest reasons for admission to a surgical ward in Nigeria, and the care given in the first hours often decides whether a young breadwinner walks normally again or lives with a stiff, short, infected or amputated limb. The okada rider with an open tibial fracture, the market woman with a fractured neck of femur after a fall at home, the child with a swollen elbow who was taken to a traditional bone setter and now has a clawed, wasted hand: each of these outcomes is shaped by principles that every doctor, not only the orthopaedic surgeon, must understand and apply.

A fracture is not simply a broken bone. It is a soft tissue injury in which the bone happens to be broken. The skin, muscle, periosteum, vessels and nerves around the fracture determine how it will heal, whether it will become infected, and whether the limb will function. This single idea explains why the management of an open fracture is a soft tissue operation, why compartment syndrome can follow an apparently simple closed fracture, and why a perfectly reduced fracture on X-ray can still give a poor result.

This lecture covers the definition and description of fractures; their epidemiology and mechanisms, with attention to the Nigerian pattern of road traffic injury; the structure and blood supply of bone; the biology of fracture healing and the factors that impair it; the major classification systems; clinical assessment and imaging; the principles of reduction, immobilisation and rehabilitation, including the choice between conservative and operative care; open fractures; compartment syndrome and the other orthopaedic emergencies; the early and late complications of fractures; the commonest fractures of the upper limb, lower limb and pelvis; fractures in children, the elderly, pregnant women and patients with pathological bone; and practice where implants, image intensifiers and theatre time are scarce. Spinal injuries, hand injuries and bone and joint infection are covered in detail in other library articles and are mentioned here only where they bear on the general principles.`,

  learningObjectives: [
    `Describe a fracture completely and systematically, and apply the AO/OTA, Gustilo–Anderson, Salter–Harris, Garden and Weber classifications correctly.`,
    `Explain the biology of primary and secondary bone healing, the stages of callus formation, the strain theory, and the local and systemic factors that delay healing.`,
    `Assess an injured patient using ATLS principles, examine the injured limb for neurovascular compromise and compartment syndrome, and request and interpret appropriate radiographs.`,
    `Apply the principles of reduction, holding and rehabilitation, and justify the choice between casting, traction, external fixation, plating and intramedullary nailing in a given fracture.`,
    `Manage an open fracture from the emergency department to soft tissue cover, including antibiotic prophylaxis, tetanus protection, debridement and stabilisation.`,
    `Recognise and treat orthopaedic emergencies, especially compartment syndrome, vascular injury, unstable pelvic fractures and irreducible dislocations.`,
    `List the early and late complications of fractures, including fat embolism, venous thromboembolism, malunion, nonunion, avascular necrosis and Volkmann's ischaemic contracture, and describe their prevention and management.`,
    `Outline the management of the common fractures of the upper limb, lower limb and pelvis, and of fractures in children, the elderly and in resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions and How to Describe a Fracture',
      content: `A **fracture** is a break in the structural continuity of bone, cortex, growth plate or articular surface. It may be a complete break, a crack, a buckle of the cortex or a split through cartilage. A **dislocation** is complete loss of contact between two articular surfaces; a **subluxation** is partial loss of contact. A **fracture dislocation** combines both, and is usually more unstable than either alone.

The value of a precise description is practical. A registrar phoning the consultant at night, a referral letter to a teaching hospital and a medicolegal report all depend on a shared language that conveys the injury without the X-ray in hand.`,
      subsections: [
        {
          title: 'A systematic fracture description',
          content: `Describe every fracture in the same order:

1. Patient details and the date of the radiograph, and confirm the side.
2. Whether the fracture is open or closed, and whether there is a neurovascular deficit.
3. The bone and the part of the bone: proximal, middle or distal third of the shaft, metaphysis, epiphysis, or intra-articular extension.
4. The fracture pattern: transverse, oblique, spiral, comminuted (more than two fragments), segmental, avulsion, impacted, compression, greenstick or buckle.
5. Displacement of the distal fragment relative to the proximal: translation (as a percentage of the shaft width), angulation (named by the direction the apex points or by the direction of the distal fragment, stated clearly), rotation, and shortening or distraction.
6. Associated injuries: dislocation of the joint above or below, other fractures, and soft tissue gas or foreign bodies.

A useful model sentence is: "a closed, displaced, spiral fracture of the distal third of the right tibial shaft with 50% lateral translation, 15 degrees of varus angulation and 1 cm of shortening, with an intact fibula and a neurovascularly intact limb."`,
        },
        {
          title: 'Mechanism and the fracture pattern',
          content: `The pattern of the fracture tells the story of the force that caused it, and the story predicts the soft tissue injury.

| Pattern | Typical force | Implication |
|---|---|---|
| Transverse | Direct blow or three-point bending | Stable once reduced if the ends interlock |
| Spiral | Twisting (torsion), often low energy | Periosteal hinge usually intact; shortens and rotates |
| Short oblique | Bending with axial compression | Tends to slip; often unstable |
| Comminuted | High energy, crushing | Severe soft tissue damage; unstable |
| Segmental | High energy, often direct | Middle segment may lose its blood supply |
| Butterfly fragment | Bending; fragment on the concave side | Moderate energy |
| Avulsion | Tendon or ligament pull | Look for the ligament injury |
| Compression or crush | Axial load on cancellous bone | Vertebrae, calcaneus, tibial plateau |

A **stress (fatigue) fracture** results from repetitive loading of normal bone, as in military recruits and athletes. An **insufficiency fracture** occurs under normal loads in weakened bone, as in osteoporosis. A **pathological fracture** occurs through bone weakened by a local lesion such as a metastasis, myeloma, a bone cyst or chronic osteomyelitis.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Mechanisms of Injury',
      content: `Globally, fractures follow two peaks. The first is in young adults, mostly men, injured by high-energy trauma: road traffic crashes, falls from height, assault, gunshot wounds and industrial accidents. The second is in older adults, mostly women, who sustain low-energy fragility fractures from falls from standing height, typically of the distal radius, proximal humerus, vertebrae and proximal femur. As populations age, the second peak grows. The World Health Organization reports that road traffic injuries kill well over a million people a year worldwide, with low- and middle-income countries bearing a disproportionate share of deaths and disability.

In Nigeria and much of West Africa the young adult peak dominates hospital practice. Road traffic crashes are the leading cause of fractures seen in teaching hospitals, and commercial motorcycles, poorly maintained vehicles, mixed traffic and low helmet use contribute heavily. Pedestrians are frequently injured. Gunshot injuries, falls from trees and buildings, and farm and industrial injuries add to the burden. The tibia and femur are the bones most often fractured in these series, and open tibial fractures are common.`,
      subsections: [
        {
          title: 'Delayed presentation and bone setters',
          content: `A distinctive feature of practice in Nigeria is late presentation after treatment by a **traditional bone setter (TBS)**. Studies from several Nigerian centres have documented that many patients with fractures consult a bone setter first, for reasons of cost, cultural belief, distrust of hospitals, fear of amputation and accessibility. Bone setters treat some simple fractures acceptably, but the recognised complications are serious:

- Gangrene and amputation from tight splints made of sticks and cloth applied to swollen limbs.
- Volkmann's ischaemic contracture after supracondylar fractures in children.
- Malunion, nonunion and limb shortening.
- Chronic osteomyelitis after untreated open fractures.
- Joint stiffness and neglected dislocations.

The response of the hospital doctor should not be contempt. Patients return to bone setters when the hospital is expensive, slow or frightening. Clear explanation, early treatment, cost awareness and, in some programmes, training of bone setters to recognise danger signs and refer, all reduce harm.`,
        },
        {
          title: 'Energy of injury and the soft tissues',
          content: `The energy absorbed by the limb at injury is the single most important predictor of complications. Energy is proportional to mass multiplied by the square of velocity, which is why a motorcycle crash at speed or a high-velocity gunshot wound causes so much more damage than a fall. High-energy fractures are associated with comminution, periosteal stripping, devitalised muscle, contamination, compartment syndrome, vascular injury and nonunion. Always ask how the injury happened, and treat a high-energy mechanism with suspicion even when the skin is intact.`,
        },
      ],
    },
    {
      title: 'Applied Structure and Blood Supply of Bone',
      content: `Bone is a composite of an organic matrix, mainly type I collagen, and an inorganic phase of hydroxyapatite. Collagen gives bone its tensile strength and flexibility; mineral gives it compressive strength and stiffness. Bone is a living tissue continuously remodelled by **osteoclasts**, which resorb bone, and **osteoblasts**, which form it, under the control of mechanical load, parathyroid hormone, vitamin D, calcitonin, oestrogen and local signalling through the RANK–RANKL–osteoprotegerin system.

**Cortical (compact) bone** forms the shafts of long bones and is organised into osteons (Haversian systems). **Cancellous (trabecular) bone** fills the metaphyses and vertebral bodies; it has a much larger surface area and heals faster, but is the bone most affected by osteoporosis.`,
      subsections: [
        {
          title: 'The three sources of blood supply',
          content: `A long bone receives blood from three sources, and fracture treatment can destroy any of them:

| Source | Supplies | Damaged by |
|---|---|---|
| Nutrient (endosteal) artery | Inner two-thirds of the cortex | The fracture itself; reaming for an intramedullary nail |
| Periosteal vessels | Outer third of the cortex | Soft tissue stripping by the injury or by the surgeon |
| Metaphyseal and epiphyseal vessels | Ends of the bone | Intra-articular and metaphyseal fractures |

After an intramedullary nail is inserted, the periosteal supply becomes dominant, so the surgeon must preserve the soft tissue envelope. Conversely, wide exposure for plating strips the periosteum. This is the biological basis for minimally invasive techniques and indirect reduction.`,
        },
        {
          title: 'Bones at risk of avascular necrosis',
          content: `Some bones have a precarious, retrograde blood supply that enters distally and runs proximally, so a fracture can cut off a fragment:

- The **femoral head**, supplied mainly by retinacular branches of the medial circumflex femoral artery running up the femoral neck; displaced intracapsular fractures tear them.
- The **scaphoid**, supplied from the dorsal ridge distally; proximal pole fractures are at highest risk.
- The **talus**, mostly covered by cartilage; displaced talar neck fractures carry a high risk.
- The **humeral head** in four-part fractures, and the **lunate**.

Recognise these fractures early, because the urgency of reduction and the choice between fixation and replacement depend on the risk to the blood supply.`,
        },
      ],
    },
    {
      title: 'The Biology of Fracture Healing',
      content: `Fracture healing is a regenerative process: unlike most tissues, bone heals by forming bone rather than scar. Two patterns occur, and which one happens depends on the mechanical environment created by the injury and by treatment.

**Secondary (indirect) healing** occurs when there is some movement at the fracture, as in a cast, traction, an intramedullary nail, an external fixator or a bridging plate. It proceeds through callus and is the commonest form of healing. **Primary (direct) healing** occurs when the fracture is anatomically reduced and rigidly compressed, as with a lag screw and compression plate. There is no callus: cutting cones of osteoclasts cross the fracture line directly and are followed by osteoblasts laying down new osteons. Primary healing is slower, and the absence of callus on X-ray is expected, not a sign of failure.`,
      subsections: [
        {
          title: 'Stages of secondary healing',
          content: `The stages overlap, and the timings below are approximate for a healthy adult long bone:

| Stage | Approximate timing | Main events |
|---|---|---|
| Haematoma and inflammation | First week | Haematoma forms; platelets, macrophages and neutrophils release cytokines and growth factors; dead bone ends; angiogenesis begins |
| Soft callus | Second to third week onward | Mesenchymal cells form fibrocartilage and granulation tissue; fragments become "sticky" |
| Hard callus | Roughly 3–12 weeks | Endochondral ossification turns cartilage into woven bone; clinical union |
| Remodelling | Months to years | Woven bone replaced by lamellar bone; medullary canal restored; shape refined by load (Wolff's law) |

**Clinical union** is present when the fracture is no longer tender and does not move when stressed, and the patient can use the limb. **Radiological union** is bridging of the fracture by bone on at least three of four cortices on two views. Clinical union precedes full radiological remodelling.

A traditional rule of thumb for adult healing times (the Perkins timetable) is that a spiral fracture in the upper limb unites in about 3 weeks and consolidates in about 6, with transverse fractures and lower limb fractures taking roughly twice as long. Children heal faster, roughly twice as fast as adults. The rule is crude but useful for planning.`,
        },
        {
          title: 'Strain theory and the mechanical environment',
          content: `Perren's strain theory explains why both too much and too little movement can prevent healing. Interfragmentary strain is the change in the length of the fracture gap divided by its original length:

- Strain below about 2% allows primary bone formation; this is the environment of absolute stability.
- Strain of roughly 2–10% allows cartilage and callus formation; this is relative stability.
- Strain above about 10% allows only granulation and fibrous tissue, leading to hypertrophic nonunion.

A small gap with moderate movement generates high strain, which is why a simple transverse fracture fixed with a plate that leaves a small gap and some movement may fail to heal, while a comminuted fracture with the same movement spread across many fragments heals with callus.`,
        },
        {
          title: 'Factors that impair healing',
          content: `| Category | Factors |
|---|---|
| Injury | High energy, open fracture, soft tissue stripping, bone loss, segmental fracture, interposed soft tissue, infection |
| Site | Bones with poor blood supply: scaphoid, talus, femoral neck, distal third of tibia |
| Treatment | Excessive stripping, distraction, inadequate or excessive stability, poor reduction |
| Patient | Smoking, diabetes, malnutrition, HIV with low CD4 count, sickle cell disease, advanced age, anaemia |
| Drugs | Corticosteroids, cytotoxic agents; the clinical effect of NSAIDs is debated, so many surgeons avoid prolonged use in high-risk fractures |

Smoking is the most important modifiable patient factor: it delays union and increases infection and nonunion rates. Advise every patient to stop.`,
        },
      ],
    },
    {
      title: 'Classification Systems You Must Know',
      content: `A classification is useful only if it is reproducible, guides treatment and predicts outcome. No system does all three perfectly. Learn the common ones accurately, and use them alongside, not instead of, a clear description.`,
      subsections: [
        {
          title: 'The AO/OTA system',
          content: `The AO/OTA classification (revised in the 2018 compendium) gives every fracture an alphanumeric code. The first digit is the bone (1 humerus, 2 radius and ulna, 3 femur, 4 tibia and fibula), the second the segment (1 proximal, 2 diaphysis, 3 distal), then a letter for type and further digits for group and subgroup.

| Segment | Type A | Type B | Type C |
|---|---|---|---|
| Diaphysis | Simple (one fracture line) | Wedge (butterfly) | Multifragmentary |
| End segment | Extra-articular | Partial articular | Complete articular |

For example, 42-A is a simple tibial shaft fracture and 33-C a complete articular distal femoral fracture. The system is used for research, audit and implant planning, and is expected knowledge for Part II.`,
        },
        {
          title: 'Gustilo–Anderson classification of open fractures',
          content: `| Type | Wound | Soft tissue and bone | Notes |
|---|---|---|---|
| I | Less than 1 cm, clean | Minimal damage; simple fracture | Usually inside-out |
| II | 1–10 cm | Moderate damage, no extensive flaps or avulsion | Moderate contamination |
| IIIA | Usually over 10 cm, or high energy regardless of size | Extensive damage but adequate soft tissue cover of bone | Includes segmental, farmyard and gunshot (high velocity) fractures |
| IIIB | Extensive | Periosteal stripping and bone exposure; needs flap cover | Massive contamination common |
| IIIC | Any | Arterial injury requiring repair | Amputation rates are high |

Two cautions matter. First, the true grade can only be assigned after debridement in theatre, not by looking at the wound in the emergency room. Second, interobserver agreement is only moderate. Despite this, the grade correlates with infection, nonunion and amputation rates, and it guides antibiotics and plastic surgical involvement.`,
        },
        {
          title: 'Other classifications in daily use',
          content: `| Classification | Applies to | Key point |
|---|---|---|
| Salter–Harris I–V | Physeal fractures in children | Types III and IV are intra-articular and need anatomical reduction; type V is often diagnosed late by growth arrest |
| Garden I–IV | Intracapsular femoral neck | Practically grouped as undisplaced (I–II) and displaced (III–IV) |
| Weber A, B, C | Lateral malleolus | Level of fibular fracture relative to the syndesmosis |
| Gartland I–III (modified, with type IV) | Paediatric supracondylar humerus | I undisplaced, II posterior cortex intact, III completely displaced; IV is unstable in both flexion and extension |
| Schatzker I–VI | Tibial plateau | Higher types are higher energy and more often bicondylar |
| Tscherne grades 0–3 | Soft tissue in closed fractures | Grade 3 includes compartment syndrome and degloving |
| Young–Burgess | Pelvic ring | Mechanism-based: lateral compression, anteroposterior compression, vertical shear |
| Neer | Proximal humerus | Number of displaced "parts" |`,
        },
      ],
    },
    {
      title: 'Clinical Assessment and Imaging',
      content: `Every patient with a fracture after significant trauma is first a trauma patient. Follow ATLS principles: the primary survey with airway and cervical spine control, breathing, circulation with haemorrhage control, disability and exposure, before attention turns to the limb. In the primary survey, the musculoskeletal system matters for one reason: bleeding. A closed femoral shaft fracture can lose 1–1.5 litres of blood into the thigh, a tibial fracture up to about 750 mL, and an unstable pelvic ring fracture several litres. Splinting long bones and binding the pelvis are resuscitative manoeuvres.

Life-threatening limb injuries are dealt with in the primary survey: catastrophic external haemorrhage (direct pressure or a tourniquet), crushed limbs with rhabdomyolysis, and the unstable pelvis. Limb-threatening injuries, including vascular injury, compartment syndrome, open fractures and dislocations of major joints, are found in the secondary survey and treated urgently.`,
      subsections: [
        {
          title: 'History and examination of the limb',
          content: `Take an AMPLE history (allergies, medications, past history, last meal, events) and the details of mechanism, time of injury and any prior treatment, including by a bone setter. Ask about hand dominance, occupation and previous function.

Examine the limb by **look, feel, move**, then the neurovascular status, and always the joint above and the joint below:

- Look: swelling, bruising, deformity, wounds (any wound near a fracture is an open fracture until proved otherwise), skin tenting, blistering.
- Feel: tenderness, temperature, capillary refill, distal pulses, compartment tension.
- Move: active movement is often impossible; do not force a fractured limb to test crepitus.
- Neurology: test and record the motor and sensory function of each named nerve at risk before and after any manipulation.

Document the neurovascular examination with time. A nerve palsy found after manipulation but not documented before it becomes a medicolegal problem and a clinical dilemma.`,
        },
        {
          title: 'Radiographs: the rule of twos',
          content: `Plain radiographs remain the main investigation. Follow the **rule of twos**:

| Rule | Meaning |
|---|---|
| Two views | Anteroposterior and lateral at right angles; one view can hide a fracture or dislocation |
| Two joints | The joint above and below a long-bone fracture |
| Two limbs | Comparison views in children when the physis confuses interpretation |
| Two injuries | Look for a second injury (calcaneus with spine; femur with hip) |
| Two occasions | Repeat at 10–14 days when an occult fracture (scaphoid, stress) is suspected |

Special views are used for specific sites: scaphoid series, mortise view of the ankle, axial view of the shoulder, Judet views of the acetabulum, and inlet and outlet views of the pelvis.`,
        },
        {
          title: 'CT, MRI and other investigations',
          content: `**CT** defines intra-articular and complex fractures (tibial plateau, pilon, calcaneus, acetabulum, pelvis, spine) and is essential for planning their fixation. It is part of the trauma CT in the polytrauma patient. **MRI** detects occult fractures of the hip and scaphoid, stress fractures, ligament and cartilage injuries, and spinal cord compression. **CT angiography** confirms arterial injury when hard signs are absent but the ankle–brachial index is below 0.9. **Ultrasound** identifies effusions in children and soft tissue collections.

Blood tests include a full blood count, group and crossmatch, urea, electrolytes and creatinine, and creatine kinase after crush injury. In older patients with fragility fractures add calcium, albumin, vitamin D and, where myeloma or metastasis is possible, protein electrophoresis and relevant tumour markers.`,
        },
      ],
    },
    {
      title: 'Principles of Fracture Management',
      content: `The classical principles are **reduce, hold, and rehabilitate** (Apley), all applied to a patient who has first been resuscitated. Many fractures do not need reduction, and some do not need immobilisation. The aim is not a perfect X-ray but a limb that functions: aligned, of correct length and rotation, with mobile joints and healed bone, achieved with the fewest complications.

First aid matters. Splint the limb in a position of comfort, realign grossly deformed limbs with gentle traction to restore perfusion, give adequate analgesia (titrated intravenous opioid, or a regional block such as a fascia iliaca block for hip and femoral fractures), elevate, and remove rings and tight clothing before swelling develops.`,
      subsections: [
        {
          title: 'Reduction',
          content: `Reduction is unnecessary when displacement is minimal or when it will not affect function, as in most clavicle fractures and many fractures in children who will remodel. It is required when displacement would cause deformity, instability, joint incongruity or neurovascular compromise.

**Closed reduction** uses traction in the line of the limb, disimpaction, and reversal of the mechanism of injury, using the intact periosteal hinge on the concave side. It requires adequate analgesia or anaesthesia: haematoma block, Bier's block, sedation, regional or general anaesthesia. **Open reduction** is indicated when closed reduction fails, when soft tissue is interposed, for displaced intra-articular fractures that need anatomical restoration, and when the fracture will be fixed internally.

Acceptable reduction depends on the site. Intra-articular fractures need near-anatomical reduction, generally with less than about 2 mm of step. Shaft fractures tolerate some angulation and translation, but **rotational malalignment is never acceptable** because it does not remodel and is poorly tolerated.`,
        },
        {
          title: 'Holding: methods of immobilisation',
          content: `| Method | Stability | Best used for | Drawbacks |
|---|---|---|---|
| Sling or splint | Minimal | Clavicle, stable proximal humerus, minor fractures | Little control of displacement |
| Plaster or fibreglass cast | Relative | Stable distal radius, ankle, paediatric forearm and tibia | Swelling, pressure sores, stiffness, compartment syndrome |
| Functional brace | Relative | Humeral shaft (Sarmiento), some tibial shafts | Needs compliance and early follow-up |
| Traction (skin or skeletal) | Relative | Femoral shaft where nailing is unavailable; temporary hip and pelvic splintage | Long bed rest, pressure sores, VTE, cost of stay |
| External fixator | Relative | Open fractures, damage control, bone transport | Pin-site infection, bulk |
| Intramedullary nail | Relative | Femoral and tibial shaft, some humeral shafts | Requires imaging; fat embolism risk with reaming |
| Plate and screws | Absolute or relative | Forearm shaft, articular and periarticular fractures | Soft tissue stripping, infection |
| Kirschner wires and screws | Variable | Paediatric fractures, small fragments, hand | Wires loosen and migrate |

A cast should include the joint above and below for shaft fractures, be well padded, and be split or applied as a backslab when swelling is expected. Check every cast at 24 hours, and give written advice to return with increasing pain, numbness or discoloured fingers or toes.`,
        },
        {
          title: 'Absolute versus relative stability',
          content: `The AO principles describe two strategies for internal fixation:

- **Absolute stability** means no movement at the fracture under load. It is achieved by anatomical reduction and interfragmentary compression with lag screws and compression or neutralisation plates. Healing is primary. It is the goal for articular fractures and simple forearm shaft fractures.
- **Relative stability** means controlled movement. It is achieved with intramedullary nails, bridging plates and external fixators. Alignment, length and rotation are restored, but the fragments are not individually reduced. Healing is by callus. It suits comminuted shaft fractures.

The four AO principles are anatomical reduction where needed (always for joints), stable fixation appropriate to the fracture and the patient, preservation of blood supply through gentle handling, and early active mobilisation.`,
        },
        {
          title: 'Indications for operative fixation',
          content: `Operative treatment is not automatically better: it trades the problems of prolonged immobilisation for the risks of anaesthesia, infection and implant failure. Accepted indications include:

- Failure of conservative treatment to achieve or hold an acceptable reduction.
- Displaced intra-articular fractures.
- Fractures known to do badly without fixation: displaced femoral neck fractures in the young, both-bone forearm fractures in adults, femoral shaft fractures in adults, Galeazzi and Monteggia injuries.
- Fractures with associated arterial injury, and many open fractures.
- The polytraumatised patient, to allow nursing, ventilation and mobilisation.
- Pathological fractures, and fractures in the elderly where early mobilisation saves lives.
- Avulsion fractures that disrupt a muscle or ligament insertion, such as olecranon and patella fractures with loss of extension.`,
        },
        {
          title: 'Timing of fixation in the polytrauma patient',
          content: `In the multiply injured patient the timing of fracture fixation is part of resuscitation. Two strategies are described:

| Strategy | What is done | Suited to |
|---|---|---|
| Early total care | Definitive fixation of long-bone fractures, usually nailing, within about 24 hours | The physiologically stable patient who has responded to resuscitation |
| Damage control orthopaedics | Rapid temporary stabilisation, usually spanning external fixators, then definitive fixation once physiology has recovered, often after several days | The unstable or "in extremis" patient: persistent shock, hypothermia, coagulopathy, acidosis, severe chest or head injury |

The reasoning is the "second hit": a long operation with reaming and blood loss, performed while the patient is already mounting a systemic inflammatory response, can tip him into acute respiratory distress syndrome and multiorgan failure. Many centres now speak of **early appropriate care**, in which definitive fixation proceeds early once resuscitation targets (for example lactate below about 4 mmol/L, a base deficit better than about −5 mmol/L and a pH of at least 7.25) have been met. These figures are guides from published protocols, not absolute rules, and the decision belongs to the senior surgeon and anaesthetist together.`,
        },
        {
          title: 'Rehabilitation',
          content: `Rehabilitation begins on the day of injury. Its aims are to reduce swelling, maintain movement in joints that need not be immobilised, keep muscles strong and return the patient to function. Elevation and active exercise of the fingers or toes reduce oedema. Isometric exercises preserve muscle. Weight bearing is prescribed by the surgeon according to the fixation: many nailed femoral and tibial fractures and most fixed hip fractures in the elderly are allowed to bear weight as tolerated, while periarticular fractures usually need protected weight bearing. Physiotherapists and occupational therapists are part of fracture care, not an afterthought.`,
        },
        {
          title: 'Prognosis and return to function',
          content: `Most closed, low-energy fractures in healthy adults heal and return to good function. Prognosis worsens with high energy, open injury (in proportion to the Gustilo grade), intra-articular involvement, vascular injury, infection, smoking, diabetes and advanced age. Elderly hip fracture patients have a high one-year mortality and frequently lose independence.

Function, not radiographic union, is the outcome that matters to patients: return to work, walking without aids, freedom from pain and the ability to care for a family. Patient-reported outcome measures are increasingly used in research and audit. Rehabilitation, psychological support after major trauma, and vocational support influence these outcomes as much as the operation.`,
        },
        {
          title: 'Follow-up and removal of implants',
          content: `Plan follow-up according to the fracture: early review at one to two weeks for fractures at risk of slipping, then clinical and radiological review until union. Explain to the patient the expected time to union, weight-bearing instructions and warning signs of complications. Routine removal of implants is not required in most adults; removal is considered for symptomatic implants, infection, and in some children. Removal carries its own risks, including refracture after removal of forearm plates, and must be justified.`,
        },
      ],
    },
    {
      title: 'Open Fractures',
      content: `An open (compound) fracture is one in which the fracture or its haematoma communicates with the outside through a break in the skin or mucosa. A wound of any size near a fracture must be assumed to communicate until proved otherwise in theatre. Fractures communicating with the rectum or vagina in pelvic injuries are also open. The danger is infection, which turns a bone injury into chronic osteomyelitis, nonunion and sometimes amputation. Contamination is universal; the aim of treatment is to prevent contamination from becoming infection.`,
      subsections: [
        {
          title: 'Emergency department management',
          content: `1. Resuscitate according to ATLS and assess the neurovascular status of the limb.
2. Photograph the wound if possible, so that it need not be repeatedly exposed.
3. Remove gross contamination, but do not explore or irrigate deeply in the emergency room; cover with a saline-moistened sterile dressing.
4. Realign and splint the limb, and recheck pulses.
5. Give intravenous antibiotics as soon as possible, ideally within one hour of injury.
6. Give tetanus protection according to immunisation history.
7. Arrange radiographs and plan early debridement with combined orthopaedic and plastic surgical input where available.

Delay in antibiotic administration is associated with higher infection rates, and this step must not wait for the surgeon to see the patient.`,
        },
        {
          title: 'Antibiotic prophylaxis',
          content: `Guidelines differ in detail, so follow the local protocol, but the principles are consistent: start early, cover Gram-positive organisms for all types, add Gram-negative cover for severe injuries, and do not continue for weeks.

| Guideline | Recommendation (adult) |
|---|---|
| UK practice (BOA/BAPRAS guidance; the 2017 BOAST defers the exact drugs to local protocol) | Widely used regimen: co-amoxiclav 1.2 g IV 8-hourly, or cefuroxime 1.5 g IV 8-hourly, from presentation; a single dose of gentamicin added at debridement; continued until definitive soft tissue closure or for no longer than 72 hours |
| North American practice (EAST 2011 and others) | Cefazolin 2 g IV (3 g in patients of 120 kg or more) for types I and II; add Gram-negative cover, such as an aminoglycoside or ceftriaxone, for type III; continue 24 hours after wound closure for I–II, and for III up to 72 hours after injury or 24 hours after soft tissue cover |
| Farmyard or faecal contamination | Add anaerobic cover, such as penicillin or metronidazole, according to local protocol |

For penicillin allergy, clindamycin (600 mg IV) is a common alternative. Tetanus protection follows the national schedule, and the rules differ between countries: a tetanus toxoid-containing vaccine is given to patients who are not fully immunised or whose immunisation status is unknown, and North American guidance also boosts fully immunised patients with a contaminated wound if the last dose was more than five years ago. Human tetanus immunoglobulin (250 IU intramuscularly, 500 IU for heavily contaminated or late-presenting wounds in UK guidance) is added for tetanus-prone wounds in the inadequately or uncertainly immunised. In Nigeria, where adult immunisation records are rarely available, most open fractures meet these criteria.`,
        },
        {
          title: 'Debridement and stabilisation',
          content: `**Debridement** is the most important operation in open fracture care. Under tourniquet control, extend the wound along fasciotomy lines, excise contaminated and devitalised skin, fat, fascia and muscle (assessing muscle by colour, consistency, contractility and capacity to bleed), remove loose bone fragments without soft tissue attachment, and irrigate with large volumes of normal saline at low pressure. The FLOW trial showed that low-pressure irrigation is as good as high pressure, and that plain saline is better than soap solution.

The BOAST standard recommends immediate debridement for highly contaminated wounds and those with vascular compromise, within 12 hours for other high-energy injuries, and within 24 hours for low-energy open fractures. The old "six-hour rule" is not supported by evidence, but this is not an excuse for delay: the operation should be done on a planned list by senior surgeons.

**Stabilisation** follows debridement. An external fixator is the safe choice when contamination is heavy, soft tissue cover is uncertain or the patient is unstable. Immediate intramedullary nailing is acceptable for many type I, II and IIIA tibial and femoral fractures after thorough debridement. Fixation and definitive soft tissue cover ("fix and flap") should ideally be achieved together, and BOAST recommends cover within 72 hours of injury. Wounds that cannot be closed are covered with dressings or negative pressure wound therapy as a bridge, and second-look debridement is planned at 48–72 hours.`,
        },
        {
          title: 'Limb salvage or amputation',
          content: `The mangled extremity, typically a type IIIC tibial fracture with a crushed foot, poses the hardest decision in fracture surgery. Scores such as the Mangled Extremity Severity Score (MESS) combine skeletal and soft tissue injury, limb ischaemia, shock and age, but no score reliably predicts the outcome in an individual patient and none should be used alone. The decision is made by two senior surgeons, ideally orthopaedic and plastic, documented carefully, and discussed with the patient and family. In resource-limited settings, a long and costly attempt at salvage that ends in a septic, painful limb and late amputation can impoverish a family, and early amputation with a good prosthesis may give a better life. Where prosthetic services are poor, this balance shifts again. These are judgements, not formulas.`,
        },
      ],
    },
    {
      title: 'Compartment Syndrome and Other Orthopaedic Emergencies',
      content: `Acute compartment syndrome is a rise in pressure within a closed osteofascial compartment that reduces capillary perfusion below the level needed for tissue viability. The cycle is self-perpetuating: ischaemia causes capillary leak, swelling raises pressure, and pressure worsens ischaemia. Muscle and nerve begin to suffer irreversible damage after roughly 4–6 hours of ischaemia. The end result, if untreated, is necrotic muscle replaced by fibrous tissue: **Volkmann's ischaemic contracture** in the forearm and claw toes or foot drop in the leg, with the risk of rhabdomyolysis, renal failure, infection and amputation.

The commonest cause is a tibial shaft fracture, and young men are at highest risk because of their large muscle mass. Other causes include forearm and supracondylar fractures, crush injuries, tight casts and dressings, reperfusion after arterial repair, burns, prolonged limb compression in the unconscious patient, snake bite envenomation and intravenous infiltration. An open fracture does not protect against compartment syndrome.`,
      subsections: [
        {
          title: 'Diagnosis',
          content: `Compartment syndrome is a clinical diagnosis. The earliest and most reliable sign is **pain out of proportion to the injury**, increasing despite analgesia and splitting of the cast, and especially **pain on passive stretch** of the muscles in the compartment (passive flexion of the toes and plantarflexion of the ankle stretch the anterior compartment; passive extension of the toes and dorsiflexion of the ankle stretch the deep posterior compartment; passive finger extension stretches the forearm flexor compartment).

Paraesthesia in the distribution of nerves running through the compartment comes next. Paralysis, pallor and pulselessness are late signs: distal pulses are usually present in compartment syndrome because the pressure that kills muscle is well below arterial pressure. Waiting for the pulse to disappear means waiting for the muscle to die.

In unconscious, sedated or regionally anaesthetised patients, and in young children who cannot describe pain, measure the compartment pressure. The accepted threshold for fasciotomy is a **differential pressure (diastolic pressure minus compartment pressure) of less than 30 mmHg** (McQueen and Court-Brown), measured in the compartment and close to the fracture, and sustained or rising. An absolute pressure threshold is less reliable because perfusion depends on blood pressure.`,
        },
        {
          title: 'Management',
          content: `1. Remove all circumferential dressings and split the cast down to skin along its whole length; this alone can lower pressure substantially.
2. Place the limb at heart level, not elevated, because elevation lowers arterial inflow.
3. Correct hypotension and give oxygen.
4. If symptoms do not resolve promptly, perform urgent **fasciotomy** of all compartments, without waiting for imaging.

In the leg, the standard is a two-incision, four-compartment fasciotomy: an anterolateral incision about 2 cm in front of the fibula releases the anterior and lateral compartments, taking care of the superficial peroneal nerve, and a posteromedial incision about 2 cm behind the medial border of the tibia releases the superficial and deep posterior compartments. In the forearm, a volar curvilinear incision releases the flexor compartment and carpal tunnel, with a dorsal incision if needed. Wounds are left open, the fracture is stabilised, and the patient returns to theatre at 48–72 hours for debridement and delayed closure or skin grafting. Monitor urine output and creatine kinase for rhabdomyolysis.

A compartment syndrome that has been established for many hours, with a dead, insensate compartment, is a different problem: late fasciotomy opens dead muscle to infection, and some surgeons manage such limbs without fasciotomy or proceed to amputation. This decision is for senior surgeons.`,
        },
        {
          title: 'Other limb-threatening emergencies',
          content: `| Emergency | Key action |
|---|---|
| Arterial injury (hard signs: pulsatile bleeding, expanding haematoma, absent pulses, bruit or thrill, ischaemia) | Restore flow within about 6 hours; temporary shunt, skeletal stabilisation, then vascular repair; consider fasciotomy |
| Knee dislocation | Assume popliteal artery injury even if pulses are present (it may have reduced spontaneously); serial examination and ankle–brachial index, with CT angiography if the index is below 0.9 or examination is abnormal |
| Supracondylar humerus fracture with a pink pulseless or white hand | Urgent reduction and pinning; explore if the hand stays white |
| Major joint dislocation (hip, shoulder, elbow, ankle) | Reduce urgently under adequate anaesthesia; check nerves before and after |
| Unstable pelvic ring fracture with shock | Pelvic binder at the level of the greater trochanters, haemorrhage control, angioembolisation or packing |
| Open fracture | Antibiotics, splintage, urgent debridement |
| Cauda equina syndrome and spinal cord compression | Urgent MRI and decompression |
| Septic arthritis | Aspiration, antibiotics and washout; covered in the bone and joint infection article |`,
        },
      ],
    },
    {
      title: 'Complications of Fractures',
      content: `Complications are classified by time (immediate, early and late) and by site (local and systemic). They are a favourite examination topic, and recognising them early is the main way to limit disability.

| Timing | Local | Systemic |
|---|---|---|
| Immediate | Vascular injury, nerve injury, skin and visceral injury, haemarthrosis | Haemorrhagic shock |
| Early (days to weeks) | Compartment syndrome, infection, wound breakdown, fracture blisters, loss of reduction | Fat embolism syndrome, VTE, rhabdomyolysis and acute kidney injury, ARDS, pneumonia, pressure sores, tetanus, gas gangrene |
| Late (weeks to years) | Delayed union, nonunion, malunion, avascular necrosis, joint stiffness, post-traumatic arthritis, growth disturbance, CRPS, Volkmann's contracture, myositis ossificans, chronic osteomyelitis, implant failure | Disability, loss of employment, chronic pain |`,
      subsections: [
        {
          title: 'Fat embolism syndrome',
          content: `Fat embolism syndrome follows long-bone (especially femoral) and pelvic fractures, usually 24–72 hours after injury. Marrow fat enters the circulation, lodges in pulmonary and systemic capillaries, and free fatty acids cause endothelial injury. The classic triad is **respiratory distress (hypoxaemia), neurological changes (confusion, drowsiness) and a petechial rash** over the upper trunk, axillae, conjunctivae and oral mucosa. Gurd's criteria are often used, with major criteria of respiratory insufficiency, cerebral involvement and petechial rash, and minor criteria including tachycardia, fever, retinal changes, jaundice, renal changes, anaemia, thrombocytopenia, raised ESR and fat macroglobulinaemia.

Treatment is supportive: oxygen, ventilation if needed, fluid balance and stabilisation of the fracture. Early fixation of long-bone fractures reduces its incidence. Corticosteroids are not routinely recommended.`,
        },
        {
          title: 'Venous thromboembolism',
          content: `Lower limb and pelvic fractures, immobility and surgery make venous thromboembolism common, and pulmonary embolism remains a cause of sudden death on orthopaedic wards. Assess every admitted patient. Hip fracture, pelvic and major lower limb fractures, and patients in traction are high risk. Prophylaxis combines early mobilisation, hydration and mechanical methods with pharmacological agents such as enoxaparin 40 mg subcutaneously once daily (adjusted for renal function and weight) or fondaparinux, timed around surgery according to local and anaesthetic guidance. For patients in below-knee casts who cannot bear weight, guidelines differ; many recommend an individual risk assessment rather than routine prophylaxis.`,
        },
        {
          title: 'Delayed union, nonunion and malunion',
          content: `**Delayed union** is healing that takes longer than expected for the site and type. **Nonunion** is failure of healing such that the fracture will not unite without intervention; in practice it is often declared when there has been no radiological progress for three consecutive months, commonly after six to nine months. **Malunion** is union in an unacceptable position.

| Type of nonunion | Radiograph | Cause | Treatment |
|---|---|---|---|
| Hypertrophic ("elephant foot") | Abundant callus, persistent gap | Too much movement; biology is good | Improve stability, for example exchange nailing or compression plating |
| Atrophic | No callus, rounded or pencilled ends | Poor biology (blood supply) | Excise fibrous tissue, bone graft and stable fixation |
| Oligotrophic | Little callus | Poor apposition or distraction | Improve reduction and contact; often graft |
| Infected | Sequestra, lucency around implants | Infection | Debridement, removal of dead bone, staged reconstruction, antibiotics |

Autologous iliac crest bone graft remains the standard graft: it is osteogenic, osteoinductive and osteoconductive. Large defects may need bone transport with an Ilizarov frame or the induced membrane (Masquelet) technique.`,
        },
        {
          title: 'Avascular necrosis, stiffness and CRPS',
          content: `**Avascular necrosis** affects the femoral head, scaphoid, talus and humeral head. Pain recurs months after injury, and sclerosis and collapse appear on radiographs; MRI detects it earlier. Treatment depends on the joint and stage, ranging from protected weight bearing to arthroplasty or arthrodesis.

**Joint stiffness** follows prolonged immobilisation, intra-articular injury and adhesions, and is most troublesome at the knee, elbow, shoulder and fingers. Prevention through early movement is far easier than treatment.

**Complex regional pain syndrome** (previously algodystrophy, Sudeck's atrophy) presents with disproportionate pain, swelling, skin colour and temperature changes, sweating, stiffness and patchy osteoporosis, most often after distal radius and ankle fractures. The Budapest criteria are used for diagnosis. Treatment is early, multidisciplinary physiotherapy with analgesia; vitamin C has been suggested for prevention after wrist fractures, but the evidence is inconsistent.

**Myositis ossificans** (heterotopic ossification) follows muscle injury, especially around the elbow after repeated forceful manipulation, and after head injury. Avoid passive forced stretching of an injured elbow.`,
        },
      ],
    },
    {
      title: 'Common Fractures of the Upper Limb',
      content: `The upper limb tolerates shortening and some angulation better than the lower limb, because it does not bear weight, but it demands mobility and precise hand function. Nerve injuries are frequent, and each fracture has its characteristic nerve at risk.

| Fracture | Nerve or vessel at risk |
|---|---|
| Proximal humerus and shoulder dislocation | Axillary nerve |
| Humeral shaft (especially distal third) | Radial nerve |
| Supracondylar humerus (children) | Anterior interosseous, median, radial and ulnar nerves; brachial artery |
| Medial epicondyle | Ulnar nerve |
| Monteggia fracture dislocation | Posterior interosseous nerve |
| Distal radius | Median nerve (acute carpal tunnel syndrome) |`,
      subsections: [
        {
          title: 'Clavicle and proximal humerus',
          content: `**Clavicle fractures** usually involve the middle third and follow a fall on the shoulder. Most are treated in a broad arm sling with early movement. Fixation is considered for open fractures, skin tenting, neurovascular injury, floating shoulder, and in active adults with marked shortening or complete displacement, in whom nonunion rates are higher and plating gives faster functional recovery. A figure-of-eight bandage offers no advantage over a sling.

**Proximal humerus fractures** are typical fragility fractures in older women. Minimally displaced fractures, which are the majority, are treated in a collar and cuff or sling with early pendular exercises. The PROFHER trial found no significant difference in outcome between surgery and non-operative care for displaced fractures of the surgical neck in adults, which has made non-operative care the default for many. Four-part fractures and fracture dislocations in the elderly may need arthroplasty. Always check the axillary nerve (regimental badge sensation and deltoid contraction).`,
        },
        {
          title: 'Shoulder dislocation',
          content: `The glenohumeral joint is the most commonly dislocated major joint. **Anterior dislocation** accounts for the great majority and follows a fall onto an abducted, externally rotated arm. The shoulder loses its rounded contour, the acromion is prominent and the patient supports the arm. Test and record axillary nerve function (sensation over the regimental badge area and deltoid contraction) before and after reduction, and obtain anteroposterior and axillary or scapular Y views to confirm the direction and to exclude an associated fracture of the greater tuberosity or humeral neck.

Reduction is performed with adequate analgesia and sedation, using gentle techniques such as slow external rotation of the adducted arm or scapular manipulation; forceful levering risks fracture of the humeral neck. After reduction the arm is rested in a sling for comfort and mobilised early. Associated lesions include a **Bankart lesion** (avulsion of the anteroinferior labrum) and a **Hill–Sachs lesion** (impaction of the posterolateral humeral head). Recurrence is very common in patients under about 25 years, and early stabilisation is discussed with young, active patients.

**Posterior dislocation** is uncommon and classically follows an epileptic seizure or electric shock. It is easily missed because the anteroposterior film may look nearly normal apart from the "light bulb" appearance of the internally rotated head; the arm is held in internal rotation and cannot be externally rotated. An axillary view or CT confirms it. In the elderly, a dislocation may be accompanied by a rotator cuff tear, so review shoulder function after reduction.`,
        },
        {
          title: 'Humeral shaft',
          content: `Humeral shaft fractures generally heal well without surgery. The arm tolerates up to about 20 degrees of anterior angulation, 30 degrees of varus and 3 cm of shortening without functional loss. Initial treatment in a U-slab or hanging cast is followed by a functional (Sarmiento) brace. Operative fixation is indicated for open fractures, vascular injury, floating elbow, polytrauma, pathological fractures and failure of bracing.

**Radial nerve palsy** occurs in about one in ten humeral shaft fractures, typically with wrist drop. Most are neurapraxias in closed fractures and recover spontaneously, so the usual approach is observation with a wrist splint and physiotherapy, and exploration if there are no signs of recovery by about 3–6 months (the earlier figure in the range if nerve conduction studies show no recovery). A palsy in an open fracture, or one appearing after manipulation, is commonly explored early.`,
        },
        {
          title: 'Forearm shaft fractures',
          content: `In adults, displaced fractures of both forearm bones are treated by open reduction and plate fixation, because the forearm is a joint: the radius must rotate around the ulna, and small malunions cause loss of pronation and supination. Conservative treatment of displaced adult forearm fractures gives poor function.

Two eponymous injuries must never be missed:

| Injury | Fracture | Dislocation | Remember |
|---|---|---|---|
| Monteggia | Proximal ulna | Radial head | Posterior interosseous nerve at risk |
| Galeazzi | Distal radial shaft | Distal radioulnar joint | Needs anatomical plating of the radius |

The rule is simple: when one forearm bone is fractured and displaced, look for a fracture or dislocation of the other bone or of the joints above or below. On every lateral elbow film, a line through the radial neck and head should point to the capitellum.`,
        },
        {
          title: 'Distal radius fractures',
          content: `Distal radius fractures are among the commonest fractures in adults, occurring in young people after high-energy injury and in older women after a fall on the outstretched hand.

| Eponym | Description |
|---|---|
| Colles | Extra-articular fracture within about 2.5 cm of the wrist with dorsal angulation, dorsal displacement, radial shortening; "dinner fork" deformity |
| Smith | Volar (palmar) angulation and displacement; "reverse Colles"; usually unstable |
| Barton | Intra-articular fracture of the dorsal or volar rim with carpal subluxation |
| Chauffeur's | Radial styloid fracture |

Normal radiographic parameters are radial inclination of about 22 degrees, volar tilt of about 11 degrees and radial height of about 11 mm. Signs of instability include dorsal comminution, marked initial dorsal angulation, intra-articular extension, associated ulnar fracture and age over about 60 years.

Undisplaced fractures are treated in a cast or splint. Displaced fractures are reduced under haematoma or Bier's block and held in a well-moulded cast, with a radiograph at about one week to detect slip. Unstable or intra-articular fractures may need K-wiring, external fixation or volar locking plates. In low-demand older patients, functional results correlate weakly with radiographic appearance. In the UK DRAFFT trial of adults with dorsally displaced fractures, volar locking plates gave no clear functional advantage over K-wires at one year, and the later DRAFFT2 trial found that routine K-wiring after manipulation gave no better function than a well-moulded cast, although some patients treated in a cast later needed surgery for loss of position. Watch for acute carpal tunnel syndrome, late rupture of extensor pollicis longus, malunion and CRPS.`,
        },
        {
          title: 'Scaphoid fractures',
          content: `The scaphoid is the commonest carpal bone to fracture, typically in young men after a fall on the outstretched hand. Tenderness in the anatomical snuffbox, over the scaphoid tubercle or on axial compression of the thumb should be treated as a fracture until proved otherwise, because initial radiographs can be normal. Immobilise in a splint or cast and arrange MRI (or CT where MRI is unavailable), or repeat radiographs at 10–14 days.

Undisplaced waist fractures are treated in a below-elbow cast for around 6–8 weeks; the SWIFFT trial found no overall benefit of routine early screw fixation over casting with fixation of those that fail to unite. Displaced and proximal pole fractures are fixed. Missed fractures can progress to nonunion, avascular necrosis of the proximal pole and scaphoid nonunion advanced collapse arthritis.`,
        },
      ],
    },
    {
      title: 'Common Fractures of the Lower Limb and Pelvis',
      content: `Lower limb fractures threaten the ability to walk and work, and in our setting the femur and tibia carry most of the burden. The lower limb must be the correct length, aligned and rotationally correct, with stable, mobile joints.`,
      subsections: [
        {
          title: 'Hip fractures in the elderly',
          content: `Hip fracture is the defining fragility fracture. The patient, typically an older woman, falls from standing and cannot bear weight; the leg is shortened and externally rotated. Mortality at one year is substantial, and many survivors lose independence. Outcomes depend on prompt surgery and good medical care.

| Type | Blood supply to head | Usual treatment |
|---|---|---|
| Intracapsular undisplaced (Garden I–II) | Usually preserved | Internal fixation with cannulated screws or a sliding hip screw |
| Intracapsular displaced (Garden III–IV) | Disrupted; high risk of AVN and nonunion | Arthroplasty: cemented hemiarthroplasty, or total hip replacement in fit, independently mobile, cognitively intact patients |
| Intertrochanteric (extracapsular) | Preserved | Sliding hip screw for stable patterns; intramedullary nail for unstable and reverse oblique patterns |
| Subtrochanteric | Preserved | Intramedullary nail |

In younger patients with displaced intracapsular fractures, the head is preserved by urgent anatomical reduction and fixation, because arthroplasty in the young fails over time.

The NICE hip fracture guideline (CG124) recommends surgery on the day of admission or the next day, orthogeriatric co-management, analgesia including nerve blocks, cemented implants for arthroplasty, and immediate full weight bearing after surgery. Assess bone health and falls risk before discharge.`,
        },
        {
          title: 'Traumatic hip dislocation',
          content: `Traumatic dislocation of the hip in the young adult is a high-energy injury, typically from a dashboard striking the flexed knee in a car crash. **Posterior dislocation** is far commoner: the leg is shortened, flexed, adducted and internally rotated, in contrast to the shortened, externally rotated leg of a hip fracture. The sciatic nerve, especially its common peroneal division, is at risk, and there may be an associated fracture of the posterior acetabular wall, the femoral head or the femoral shaft, or a knee ligament injury from the same blow. **Anterior dislocation** holds the leg abducted and externally rotated.

A dislocated hip is an emergency. The risk of avascular necrosis of the femoral head rises with the time the head stays out, so reduce it as soon as possible, ideally within about 6 hours, under general anaesthesia or deep sedation with muscle relaxation. After reduction, test stability, re-examine the sciatic nerve, and obtain a CT to look for intra-articular fragments and acetabular or head fractures, which may need fixation. Late complications are avascular necrosis, post-traumatic arthritis, heterotopic ossification and sciatic nerve dysfunction. Neglected hip dislocations, sometimes seen in Nigeria after bone setter treatment, usually need open reduction or reconstruction, and the results are poor.`,
        },
        {
          title: 'Femoral shaft fractures',
          content: `Femoral shaft fractures in adults are high-energy injuries with significant blood loss and a risk of fat embolism. Initial management is resuscitation, analgesia (a femoral or fascia iliaca block is very effective) and splintage with a Thomas splint or skin traction. Look for associated injuries, especially ipsilateral femoral neck fracture (obtain hip views) and knee ligament injuries.

The standard definitive treatment is **locked intramedullary nailing**, which gives union in the large majority and allows early mobilisation. Early stabilisation, within about 24 hours, reduces pulmonary complications in the polytraumatised patient; in the physiologically unstable patient, a temporary external fixator ("damage control orthopaedics") is used, with conversion to a nail when the patient is stable. Where nailing is not available, skeletal traction (for example Perkins traction with a proximal tibial pin) gives acceptable union rates at the cost of a long hospital stay.`,
        },
        {
          title: 'Tibial plateau and tibial shaft',
          content: `**Tibial plateau fractures** are intra-articular. Lateral plateau fractures follow valgus force (the "bumper fracture"); medial plateau fractures are higher energy and often associated with ligament and neurovascular injury. CT is essential. Undisplaced fractures can be treated in a hinged brace with protected weight bearing; depressed or displaced fractures need elevation, grafting and buttress plating. High-energy bicondylar fractures with soft tissue swelling are staged with a spanning external fixator until the skin settles.

**Tibial shaft fractures** are the commonest long-bone fracture and the commonest open fracture, because the anteromedial surface is subcutaneous. They are the commonest cause of compartment syndrome. Undisplaced closed, stable fractures can be treated in a long leg cast followed by a patellar tendon bearing cast or functional brace, accepting limited angulation (generally under about 5 degrees of varus or valgus, under 10 degrees in the sagittal plane, and minimal shortening). Displaced and unstable fractures are treated by intramedullary nailing, which gives faster union and earlier return to work. Open fractures follow the principles above, and the distal third heals slowly.`,
        },
        {
          title: 'Ankle fractures',
          content: `Ankle fractures follow twisting injuries. The Ottawa ankle rules reduce unnecessary radiographs: imaging is needed if there is malleolar zone pain and bone tenderness at the posterior edge or tip of either malleolus, or inability to bear weight for four steps both immediately and in the emergency department.

| Weber type | Fibular fracture level | Syndesmosis | Usual treatment |
|---|---|---|---|
| A | Below the syndesmosis | Intact | Stable; functional treatment in a boot or support |
| B | At the syndesmosis | May be injured | Stable if the mortise is congruent and no medial injury; unstable if medial clear space widens |
| C | Above the syndesmosis | Torn | Unstable; open reduction and fixation with syndesmotic stabilisation |

Stability is the key question, determined mainly by the medial side: a bimalleolar fracture, or a lateral malleolar fracture with deltoid ligament rupture (medial tenderness and widened medial clear space), allows the talus to shift. A 1 mm lateral shift of the talus substantially reduces tibiotalar contact area. Dislocated ankles should be reduced immediately in the emergency department to protect the skin, before radiographs if the skin is blanching. Unstable fractures are fixed; in older patients with poor skin, a close-contact cast is an accepted alternative.`,
        },
        {
          title: 'Pelvic ring fractures',
          content: `The pelvis is a ring, and a ring rarely breaks in only one place. High-energy pelvic fractures in young adults are associated with massive haemorrhage, mostly venous from the presacral plexus and bleeding bone surfaces, and with injuries to the bladder, urethra, rectum, vagina and lumbosacral plexus. Low-energy pubic rami fractures in the elderly are common and usually managed with analgesia and mobilisation.

In the shocked patient with a suspected pelvic fracture, do not "spring" the pelvis repeatedly. Apply a pelvic binder centred over the greater trochanters, not the iliac crests, and proceed with haemorrhage control by angioembolisation, preperitoneal packing or external fixation depending on resources. Blood at the urethral meatus, a high-riding prostate or perineal bruising suggest urethral injury: do not pass a urethral catheter blindly, and obtain a urethrogram or suprapubic access. A fracture communicating with the rectum or vagina is an open pelvic fracture with a high mortality and usually needs a defunctioning colostomy.`,
        },
      ],
    },
    {
      title: 'Fractures in Special Groups',
      content: `Children, older adults, pregnant women and patients with diseased bone are not small or frail versions of the healthy adult. Each group has its own fracture patterns, priorities and pitfalls.`,
      subsections: [
        {
          title: 'Children',
          content: `Children's bones are more elastic and have a thick, strong periosteum, so they suffer **greenstick** and **buckle (torus)** fractures and plastic deformation. They heal fast and remodel well, especially near a growing physis and in the plane of movement of the adjacent joint, so more angulation is acceptable than in adults. Rotational deformity and displaced intra-articular fractures do not remodel. Non-union is rare.

**Physeal injuries** are described by the Salter–Harris classification. Types I and II have a good prognosis; types III and IV cross the articular surface and growth plate and need anatomical reduction, often open; type V (crush) is usually recognised only when growth arrest appears. Growth disturbance can produce shortening or angular deformity.

The **supracondylar fracture of the humerus** is the commonest elbow fracture in children and the classic cause of Volkmann's ischaemic contracture. Gartland type III fractures are treated by closed reduction and percutaneous pinning; the hand must be assessed for perfusion and for anterior interosseous nerve function (the "OK" sign) before and after reduction. Never flex a swollen elbow tightly in a cast, and never send a child home with escalating pain.

**Non-accidental injury** must be considered in any fracture in a non-ambulant infant, multiple fractures of different ages, posterior rib fractures, metaphyseal corner fractures, and when the history is inconsistent with the injury or development. Follow local safeguarding procedures. Also consider osteogenesis imperfecta and rickets, which can cause multiple fractures.`,
        },
        {
          title: 'The elderly and fragility fractures',
          content: `A fragility fracture is a fracture from a fall from standing height or less. Distal radius, proximal humerus, vertebral and hip fractures are the classic sites. The principles are early surgery when surgery is needed, early mobilisation, orthogeriatric care to manage delirium, nutrition, pain, comorbidities and medicines, and secondary prevention: falls assessment, vitamin D and calcium, and bone protection with bisphosphonates or other agents after assessment. A wrist fracture in a 60-year-old woman is an opportunity to prevent her hip fracture fifteen years later.

Elderly patients tolerate bed rest badly. Pressure sores, pneumonia, urinary tract infection, VTE, delirium and loss of independence follow prolonged immobilisation, so treatments that allow early weight bearing are preferred even when fracture healing might be achieved by traction.`,
        },
        {
          title: 'Pregnancy',
          content: `In the injured pregnant woman, the best treatment for the fetus is resuscitation of the mother. After about 20 weeks, tilt her to the left or manually displace the uterus to relieve aortocaval compression, and involve the obstetric team early. Necessary radiographs must not be withheld; shield the abdomen where possible and keep the dose as low as practicable, but remember that the radiation from limb radiographs is very small. Pelvic fractures carry a risk of placental abruption and fetal injury. Pregnancy is a hypercoagulable state, so thromboprophylaxis with low molecular weight heparin is important; warfarin is avoided. Positioning, anaesthesia and fluoroscopy are planned with the obstetric and anaesthetic teams.`,
        },
        {
          title: 'Pathological fractures',
          content: `Suspect a pathological fracture when the injury was trivial, there was pain before the fracture, the patient is known to have cancer, or the radiograph shows a lytic or sclerotic lesion. In adults over 40 the commonest cause is metastasis, most often from breast, prostate, lung, kidney or thyroid cancer, and myeloma. In younger patients consider primary bone tumours and benign lesions such as unicameral bone cysts. In Nigeria, sickle cell disease and chronic osteomyelitis are also important causes of weakened bone.

Never fix a solitary lytic lesion in a patient without a known primary before staging and, where indicated, biopsy, because fixing an unrecognised primary sarcoma contaminates the whole bone and may cost the patient a limb. Mirels' score helps predict the risk of fracture through a metastatic deposit and guides prophylactic fixation. Fixation of metastatic fractures aims for immediate stability for life, usually with long intramedullary nails or cemented arthroplasty, followed by radiotherapy.`,
        },
      ],
    },
    {
      title: 'Fracture Care in Resource-Limited Settings',
      content: `Much of the world, including many Nigerian general hospitals, treats fractures without reliable access to image intensifiers, implants, sterile theatre time, blood or physiotherapy. The principles are the same; the methods must fit the setting. Good non-operative fracture care is not a second-class option, and a badly performed operation in an unsuitable theatre can turn a closed fracture into chronic osteomyelitis.`,
      subsections: [
        {
          title: 'Conservative methods done well',
          content: `- **Plaster of Paris** remains cheap and versatile. Good technique matters: adequate padding over bony prominences, three-point moulding, a split or backslab for fresh fractures, and a check radiograph and clinical review.
- **Skeletal traction** for femoral shaft fractures (Perkins traction, or a Thomas splint with balanced traction) gives good union rates. Perkins traction encourages knee movement during treatment. The cost is several weeks in hospital, with risks of pin-site infection, pressure sores and VTE.
- **Functional bracing** of tibial and humeral shaft fractures allows early return home once pain and swelling settle.
- **Serial clinical examination** and written warnings prevent cast-related compartment syndrome.`,
        },
        {
          title: 'Appropriate operative options',
          content: `- **External fixators**, including locally made frames, are invaluable for open fractures and damage control.
- The **SIGN intramedullary nail**, a solid nail designed for use without fluoroscopy (with a targeting system for interlocking screws), has been distributed to hospitals in many low- and middle-income countries, including Nigeria, and allows nailing of femoral and tibial fractures where image intensifiers are absent.
- Strict theatre discipline matters more than equipment: clean theatres, limited traffic, correct antibiotic timing and careful soft tissue handling.
- Implant cost is often borne by the family. Discuss costs openly and plan treatment the family can complete, because an incomplete treatment (for example an external fixator never converted, or an implant never paid for) may be worse than a well-done conservative one.`,
        },
        {
          title: 'Systems that improve outcome',
          content: `Outcomes depend on systems as much as on surgeons: prehospital care and transport, emergency funding so that treatment does not wait for payment, availability of blood, protocols for open fractures and compartment syndrome, trauma registries for audit, and road safety measures such as helmet enforcement and speed control. Engagement with communities and bone setters, including referral pathways for danger signs such as wounds, swelling under splints and numbness, reduces the burden of neglected injuries. Every surgical trainee should be able to apply a well-padded cast, insert a traction pin, perform a fasciotomy and debride an open fracture safely, because in many district hospitals no one else will.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A fracture is a soft tissue injury in which the bone happens to be broken; the soft tissue envelope determines healing, infection and function.`,
    `Describe every fracture systematically: open or closed, bone, site, pattern, displacement (translation, angulation, rotation, length) and neurovascular status.`,
    `Secondary healing through callus occurs with relative stability; primary healing without callus occurs only with anatomical reduction and absolute stability.`,
    `Perren's strain theory explains nonunion: strain under 2% allows primary bone, 2–10% callus, and over 10% only fibrous tissue.`,
    `Rotational malalignment never remodels and is never acceptable; intra-articular fractures need near-anatomical reduction.`,
    `Open fractures need antibiotics within one hour, tetanus protection, a saline dressing, splintage and planned senior debridement; the Gustilo grade is assigned after debridement.`,
    `Compartment syndrome is diagnosed by pain out of proportion and pain on passive stretch; pulses are usually present, and a differential pressure under 30 mmHg indicates fasciotomy.`,
    `In the leg, fasciotomy must release all four compartments through two incisions; split casts to skin and keep the limb at heart level while deciding.`,
    `Fat embolism syndrome presents 24–72 hours after long-bone fracture with hypoxaemia, confusion and petechiae; early fixation reduces it.`,
    `Displaced intracapsular hip fractures in the elderly are treated with arthroplasty, extracapsular fractures with fixation, and surgery should occur on the day of or after admission.`,
    `Hypertrophic nonunion needs more stability; atrophic nonunion needs better biology, usually bone graft plus fixation.`,
    `Traditional bone setter care contributes to gangrene, Volkmann's contracture and malunion in Nigeria; early, affordable, well-explained hospital care is the remedy.`,
  ],

  examTips: [
    `In a clinical examination, begin a trauma case with ATLS principles, then describe the fracture systematically, then state the neurovascular status and whether the fracture is open; examiners penalise candidates who jump to fixation.`,
    `Learn the classic tables word for word: Gustilo–Anderson, Salter–Harris, Garden, Weber and the timing table of fracture complications; they appear repeatedly in short-answer papers.`,
    `For Part I, be ready to draw the stages of fracture healing, explain the three sources of blood supply to a long bone, and explain strain theory with a diagram.`,
    `In the compartment syndrome question, list the clinical features in order of appearance, emphasise that pulses are usually present, give the differential pressure threshold, and describe the two-incision four-compartment fasciotomy with its landmarks.`,
    `When asked about open fractures, give the sequence in the emergency room, the antibiotic regimen with doses, the timing of debridement and soft tissue cover, and mention that guidelines differ.`,
    `Match each common fracture with its nerve at risk (axillary, radial, posterior interosseous, anterior interosseous, median, common peroneal); this is a frequent viva question.`,
    `For Part II, be prepared to justify conservative versus operative care in a Nigerian district hospital, including traction, SIGN nailing and cost to the family.`,
  ],

  clinicalPearls: [
    `Any wound near a fracture is an open fracture until proved otherwise; a small puncture over a tibial fracture is usually an inside-out wound.`,
    `Increasing analgesic requirement in a patient with a fracture is compartment syndrome until proved otherwise; split the cast and examine.`,
    `Check and document nerve and vascular function before and after every manipulation; the record protects the patient and the doctor.`,
    `If one forearm bone is broken and displaced, look for a dislocation at the elbow or wrist (Monteggia or Galeazzi).`,
    `In a femoral shaft fracture, always X-ray the hip; an ipsilateral femoral neck fracture is easily missed.`,
    `A trivial injury causing a fracture should prompt a search for pathology; never fix a solitary lytic lesion without staging.`,
    `Apply a pelvic binder over the greater trochanters, not the iliac crests; the wrong position does not close the pelvis.`,
    `Snuffbox tenderness with a normal X-ray is treated as a scaphoid fracture until imaging excludes it.`,
  ],

  commonMistakes: [
    `Waiting for absent pulses or paralysis before diagnosing compartment syndrome; these are late signs of irreversible damage.`,
    `Elevating a limb with suspected compartment syndrome, which reduces arterial inflow and worsens ischaemia.`,
    `Delaying antibiotics in open fractures until the surgeon arrives, or repeatedly exposing the wound in the emergency room.`,
    `Accepting rotational malalignment in shaft fractures or a step in an articular surface because the AP view looks acceptable.`,
    `Requesting only one view or failing to include the joints above and below a long-bone fracture.`,
    `Applying a complete, unpadded cast to a fresh, swelling fracture and discharging the patient without warning advice or review.`,
    `Fixing a pathological fracture through an unexplained lytic lesion without staging or biopsy.`,
    `Treating a displaced adult both-bone forearm fracture in a cast, leading to malunion and loss of rotation.`,
  ],

  references: [
    `Blom A, Warwick D, Whitehouse MR, editors. Apley and Solomon's System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on principles of fractures and orthopaedic trauma.`,
    `Tornetta P III, Ricci WM, Ostrum RF, McQueen MM, McKee MD, Court-Brown CM, editors. Rockwood and Green's Fractures in Adults. 9th ed. Philadelphia: Wolters Kluwer; 2019.`,
    `Buckley RE, Moran CG, Apivatthakakul T, editors. AO Principles of Fracture Management. 3rd ed. Stuttgart: Thieme; 2017.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–8.`,
    `Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–6.`,
    `British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. London: British Orthopaedic Association; 2017.`,
    `McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures: the pressure threshold for decompression. J Bone Joint Surg Br. 1996;78(1):99–104.`,
    `FLOW Investigators. A trial of wound irrigation in the initial management of open fracture wounds. N Engl J Med. 2015;373(27):2629–41.`,
    `National Institute for Health and Care Excellence. Hip fracture: management. Clinical guideline CG124. London: NICE; 2011 (updated).`,
    `Meinberg EG, Agel J, Roberts CS, Karam MD, Kellam JF. Fracture and Dislocation Classification Compendium 2018. J Orthop Trauma. 2018;32 Suppl 1:S1–S170.`,
    `Salter RB, Harris WR. Injuries involving the epiphyseal plate. J Bone Joint Surg Am. 1963;45(3):587–622.`,
    `Onuminya JE. The role of the traditional bonesetter in primary fracture care in Nigeria. S Afr Med J. 2004;94(8):652–8.`,
    `Stiell IG, Greenberg GH, McKnight RD, et al. A study to develop clinical decision rules for the use of radiography in acute ankle injuries. Ann Emerg Med. 1992;21(4):384–90.`,
    `Rangan A, Handoll H, Brealey S, et al. Surgical vs nonsurgical treatment of adults with displaced fractures of the proximal humerus: the PROFHER randomized clinical trial. JAMA. 2015;313(10):1037–47.`,
    `Costa ML, Achten J, Parsons NR, et al. Percutaneous fixation with Kirschner wires versus volar locking plate fixation in adults with dorsally displaced fracture of distal radius (DRAFFT): randomised controlled trial. BMJ. 2014;349:g4807.`,
    `Dias JJ, Brealey SD, Fairhurst C, et al. Surgery versus cast immobilisation for adults with a bicortical fracture of the scaphoid waist (SWIFFT): a pragmatic, multicentre, open-label, randomised superiority trial. Lancet. 2020;396(10248):390–401.`,
    `Hoff WS, Bonadies JA, Cachecho R, Dorlac WC. East Practice Management Guidelines Work Group: update to practice management guidelines for prophylactic antibiotic use in open fractures. J Trauma. 2011;70(3):751–4.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old commercial motorcyclist is brought in after a collision. His right leg is deformed mid-shin with a 0.5 cm puncture wound over the anteromedial tibia that oozes blood with fat globules. Pulses are present. Which is the most appropriate immediate step in the emergency department?`,
      options: [
        `Probe the wound to see whether it reaches the bone before deciding on antibiotics`,
        `Give intravenous antibiotics, tetanus protection, apply a saline-soaked dressing and splint the limb`,
        `Suture the wound to convert it into a closed fracture and apply a cast`,
        `Irrigate the wound with several litres of saline under pressure in the emergency room`,
        `Arrange MRI to determine the extent of soft tissue injury before treatment`,
      ],
      correctAnswer: 1,
      explanation: `A wound near a fracture with fat globules is an open fracture until proved otherwise. Early intravenous antibiotics, ideally within an hour, tetanus protection, a sterile saline dressing and splintage are the immediate steps, followed by planned debridement in theatre. Probing the wound adds contamination and wastes time. Primary closure in the emergency room traps contamination and causes deep infection. High-pressure irrigation in the emergency room is not recommended and may drive debris deeper. MRI has no role in the acute assessment.`,
    },
    {
      id: 'q2',
      question: `Six hours after intramedullary nailing of a closed tibial shaft fracture, a 22-year-old man needs repeated morphine. His toes are pink with a palpable dorsalis pedis pulse, but passive extension of his toes causes severe pain in the calf. His blood pressure is 120/70 mmHg and his deep posterior compartment pressure is 52 mmHg. What is the most appropriate management?`,
      options: [
        `Elevate the limb above heart level and review in four hours`,
        `Increase the opioid dose and add a regional nerve block`,
        `Arrange Doppler ultrasound to exclude deep vein thrombosis`,
        `Urgent two-incision, four-compartment fasciotomy of the leg`,
        `Remove the intramedullary nail and apply an external fixator`,
      ],
      correctAnswer: 3,
      explanation: `The differential pressure is 70 minus 52, which is 18 mmHg, well below the 30 mmHg threshold, and the clinical features (pain out of proportion, pain on passive stretch) confirm acute compartment syndrome. Urgent fasciotomy of all four compartments is required. A palpable pulse is expected and does not exclude the diagnosis. Elevation reduces arterial inflow and worsens ischaemia. More analgesia, particularly a nerve block, masks progression. DVT does not explain the findings, and removing the nail does not decompress the compartments.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old man has a transverse mid-shaft femoral fracture fixed with a plate. At nine months the radiograph shows abundant callus flaring around the fracture ("elephant foot") but a persistent lucent line. He is well, with normal inflammatory markers. What is the most appropriate treatment?`,
      options: [
        `Improve mechanical stability, for example by exchange to a reamed locked intramedullary nail`,
        `Excise the fracture ends and pack the gap with iliac crest bone graft alone, leaving the plate`,
        `Prolonged non-weight bearing for a further six months`,
        `Long-term oral antibiotics for presumed infection`,
        `Low-intensity pulsed ultrasound as the sole treatment`,
      ],
      correctAnswer: 0,
      explanation: `Abundant callus without bridging indicates hypertrophic nonunion: the biology is good, but too much movement (high strain) prevents bone formation. The treatment is greater stability, such as exchange nailing or compression plating; bone graft is usually unnecessary. Grafting with unchanged, inadequate fixation addresses the wrong problem; grafting is the core treatment for atrophic nonunion. Further non-weight bearing will not create stability. There is no evidence of infection. Ultrasound stimulation alone does not correct a mechanical problem.`,
    },
    {
      id: 'q4',
      question: `A 78-year-old woman who walks independently with a stick in her community and is cognitively intact falls at home. Radiographs show a completely displaced subcapital fracture of the left femoral neck (Garden IV). She has no major medical problems. Which treatment is most appropriate?`,
      options: [
        `Skin traction for six weeks followed by mobilisation`,
        `Closed reduction and cannulated screw fixation`,
        `Sliding hip screw fixation`,
        `Cephalomedullary nail fixation`,
        `Total hip replacement`,
      ],
      correctAnswer: 4,
      explanation: `In an older patient, a displaced intracapsular fracture has disrupted the retinacular blood supply, so fixation carries high risks of nonunion and avascular necrosis; arthroplasty is preferred. NICE recommends total hip replacement for patients who could walk independently outdoors with no more than a stick, are cognitively intact and medically fit, as she is. Screws and a sliding hip screw are fixation options for undisplaced intracapsular or extracapsular fractures. A cephalomedullary nail is for unstable trochanteric and subtrochanteric fractures. Traction causes the complications of bed rest.`,
    },
    {
      id: 'q5',
      question: `A 7-year-old boy fell from a mango tree onto his outstretched hand. His elbow is swollen and an X-ray shows a completely displaced extension-type supracondylar humeral fracture. He cannot flex the interphalangeal joint of his thumb or the distal joint of his index finger, but sensation is normal. Which nerve is injured?`,
      options: [
        `Radial nerve`,
        `Ulnar nerve`,
        `Anterior interosseous nerve`,
        `Posterior interosseous nerve`,
        `Musculocutaneous nerve`,
      ],
      correctAnswer: 2,
      explanation: `The anterior interosseous nerve, a purely motor branch of the median nerve, supplies flexor pollicis longus and the lateral part of flexor digitorum profundus. Loss of the "OK" sign with normal sensation is its signature, and it is the nerve most often injured in extension-type supracondylar fractures. The radial nerve would cause wrist and finger extension weakness with dorsal sensory loss. The ulnar nerve affects intrinsic muscles and little finger sensation. The posterior interosseous nerve causes finger drop. The musculocutaneous nerve is rarely involved.`,
    },
    {
      id: 'q6',
      question: `A 32-year-old man is brought in after a fall from a building with a closed femoral shaft fracture and a pelvic fracture. Two days later he becomes confused and breathless, with oxygen saturation of 86% on air, a temperature of 38.2 °C and petechiae over his axillae and conjunctivae. What is the most likely diagnosis?`,
      options: [
        `Fat embolism syndrome`,
        `Massive pulmonary thromboembolism`,
        `Hospital-acquired pneumonia`,
        `Sepsis from an occult bowel injury`,
        `Delayed extradural haematoma`,
      ],
      correctAnswer: 0,
      explanation: `The triad of hypoxaemia, neurological change and petechiae over the upper body and conjunctivae, appearing 24–72 hours after long-bone and pelvic fractures, is fat embolism syndrome. Treatment is supportive with oxygen and ventilation as needed, and early fracture stabilisation reduces its incidence. Pulmonary embolism causes hypoxaemia but not petechiae. Pneumonia does not produce a petechial rash. Bowel injury would usually cause abdominal signs. An extradural haematoma causes neurological deterioration but not hypoxaemia with petechiae.`,
    },
    {
      id: 'q7',
      question: `At the end of debridement of an open tibial fracture sustained in a motorcycle crash, there is a 6 cm wound, extensive periosteal stripping and exposed bone that cannot be covered by local tissue. The foot is well perfused. What is the Gustilo–Anderson type?`,
      options: [
        `Type II`,
        `Type IIIA`,
        `Type IIIB`,
        `Type IIIC`,
        `Type I`,
      ],
      correctAnswer: 2,
      explanation: `Type IIIB is defined by extensive soft tissue loss with periosteal stripping and exposed bone requiring flap cover, regardless of the wound size. The grade is assigned after debridement, which is why the 6 cm skin wound does not make this type II. Type IIIA has adequate soft tissue cover despite high energy. Type IIIC requires an arterial injury needing repair, and the foot here is perfused. Type I wounds are under 1 cm and low energy.`,
    },
    {
      id: 'q8',
      question: `A 40-year-old man sustains a closed humeral shaft fracture at the junction of the middle and distal thirds after a fall. He has a wrist drop and loss of sensation on the dorsum of the first web space. The fracture is in acceptable alignment in a U-slab. What is the most appropriate management of the nerve injury?`,
      options: [
        `Immediate open exploration of the radial nerve and plate fixation`,
        `Tendon transfers within the first two weeks`,
        `Nerve conduction studies within 48 hours to decide on exploration`,
        `Electromyography-guided neurolysis at one week`,
        `Observation with a wrist splint and physiotherapy, with exploration if there is no recovery after several months`,
      ],
      correctAnswer: 4,
      explanation: `Radial nerve palsy with a closed humeral shaft fracture is usually a neurapraxia that recovers spontaneously, so observation with a wrist extension splint and physiotherapy is standard, exploring if there are no signs of recovery by roughly 3–6 months. Early exploration is reserved for open fractures, palsy after manipulation, or when the fracture itself needs fixation. Tendon transfers are a late salvage procedure. Nerve conduction studies are not informative within 48 hours because Wallerian degeneration has not yet occurred.`,
    },
    {
      id: 'q9',
      question: `A 26-year-old man falls on his outstretched hand. Radiographs show a displaced fracture of the distal third of the radial shaft. On examination the ulnar head is prominent and the distal radioulnar joint is unstable. What is this injury and how should it be treated?`,
      options: [
        `Monteggia fracture dislocation, treated with ulnar plating`,
        `Galeazzi fracture dislocation, treated with open reduction and plating of the radius and assessment of the distal radioulnar joint`,
        `Smith fracture, treated with closed reduction and above-elbow cast`,
        `Colles fracture, treated with closed reduction and below-elbow cast`,
        `Essex-Lopresti injury, treated with radial head excision`,
      ],
      correctAnswer: 1,
      explanation: `A distal radial shaft fracture with disruption of the distal radioulnar joint is a Galeazzi fracture dislocation. In adults it requires anatomical open reduction and plate fixation of the radius, after which the distal radioulnar joint is assessed and stabilised if necessary; conservative treatment gives poor results. A Monteggia injury is a proximal ulnar fracture with radial head dislocation. Smith and Colles fractures are distal metaphyseal fractures. The Essex-Lopresti injury involves a radial head fracture, and radial head excision worsens it.`,
    },
    {
      id: 'q10',
      question: `A 23-year-old student falls during football and has tenderness in the anatomical snuffbox. Four radiographic views of the scaphoid are normal. What is the most appropriate next step?`,
      options: [
        `Reassure and discharge with analgesia, as the radiographs are normal`,
        `Immediate percutaneous screw fixation`,
        `Crepe bandage and review only if pain persists beyond six weeks`,
        `Immobilise the wrist and arrange MRI, or repeat radiographs at 10–14 days if MRI is unavailable`,
        `Above-elbow cast for twelve weeks without further imaging`,
      ],
      correctAnswer: 3,
      explanation: `Scaphoid fractures may not be visible on initial radiographs, and a missed fracture risks nonunion and avascular necrosis of the proximal pole. Clinically suspected fractures are immobilised and investigated with early MRI (or CT), or with repeat radiographs at 10–14 days. Discharging without follow-up or using only a crepe bandage risks a missed fracture. Screw fixation is not indicated for an unconfirmed fracture. Twelve weeks in an above-elbow cast without a diagnosis causes needless stiffness and disability.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old woman has a twisting ankle injury. Radiographs show an oblique fibular fracture at the level of the syndesmosis (Weber B). She is tender over the deltoid ligament, and a weight-bearing (or stress) view shows widening of the medial clear space. What is the best management?`,
      options: [
        `Functional treatment in a walking boot with early weight bearing`,
        `Elastic bandage and crutches`,
        `Below-knee walking cast for six weeks without further review`,
        `Open reduction and internal fixation of the fibula to restore the mortise`,
        `Arthroscopic deltoid ligament repair alone`,
      ],
      correctAnswer: 3,
      explanation: `A Weber B fracture is stable only if the medial structures are intact. Medial tenderness and widening of the medial clear space indicate deltoid rupture, so the injury is functionally bimalleolar and the talus can shift laterally; even a millimetre of shift substantially reduces joint contact. Open reduction and fixation restores the mortise. Functional treatment, bandaging or a cast without review suit only stable fractures with a congruent mortise. Isolated deltoid repair does not address the fibular fracture.`,
    },
    {
      id: 'q12',
      question: `A 30-year-old man is brought in after a motor vehicle crash with a blood pressure of 80/50 mmHg and a pulse of 130 beats/min. FAST is negative, the chest X-ray is clear, and pelvic X-ray shows widening of the pubic symphysis with sacroiliac disruption. After airway and breathing are secured, what is the most appropriate immediate measure?`,
      options: [
        `Apply a pelvic binder centred over the greater trochanters and continue resuscitation with blood products`,
        `Perform a laparotomy to control bleeding`,
        `Insert a urethral catheter to monitor urine output`,
        `Repeatedly compress the iliac crests to assess pelvic stability`,
        `Send him for CT of the pelvis before any intervention`,
      ],
      correctAnswer: 0,
      explanation: `An open-book pelvic injury with haemodynamic instability and a negative FAST means the pelvis is the likely source of bleeding. A binder over the greater trochanters reduces pelvic volume and tamponades venous bleeding while resuscitation with blood continues, followed by angioembolisation, packing or external fixation. Laparotomy is not indicated with a negative FAST. A blind urethral catheter risks worsening a urethral injury. Repeated springing dislodges clots. An unstable patient should not go to CT before haemorrhage control measures.`,
    },
    {
      id: 'q13',
      question: `A 9-year-old boy has a fracture through the distal tibial physis that extends vertically through the epiphysis into the ankle joint, without metaphyseal involvement. Which Salter–Harris type is this, and what is the key principle of treatment?`,
      options: [
        `Type II; closed reduction and cast, as remodelling will correct deformity`,
        `Type III; anatomical reduction of the articular surface and physis, often open`,
        `Type I; immobilisation only, with a good prognosis`,
        `Type IV; observation, as it involves the metaphysis`,
        `Type V; immediate excision of the growth plate`,
      ],
      correctAnswer: 1,
      explanation: `A Salter–Harris type III injury passes along the physis and then through the epiphysis into the joint. Because it involves both the articular surface and the growth plate, it needs anatomical reduction, often open, to restore joint congruity and reduce the risk of growth arrest. Type II involves the metaphysis and usually does well with closed treatment. Type I is through the physis alone. Type IV crosses metaphysis, physis and epiphysis and also needs anatomical reduction. Type V is a crush injury, not treated by excision.`,
    },
    {
      id: 'q14',
      question: `A 9-year-old girl presents three weeks after a supracondylar fracture was treated by a traditional bone setter with tightly bound sticks. Her forearm is wasted and hard, her fingers are flexed, and they straighten only when the wrist is flexed. What is the underlying pathological process?`,
      options: [
        `Myositis ossificans of the brachialis muscle`,
        `Ulnar nerve palsy causing claw hand`,
        `Malunion causing cubitus varus`,
        `Complex regional pain syndrome type 1`,
        `Ischaemic necrosis and fibrosis of the forearm flexor muscles from compartment syndrome`,
      ],
      correctAnswer: 4,
      explanation: `This is Volkmann's ischaemic contracture: untreated compartment syndrome, here from a tight splint over a supracondylar fracture, causes necrosis of the deep forearm flexors, which are replaced by fibrous tissue. The shortened muscles hold the fingers flexed, which can straighten only when the wrist is flexed (the Volkmann sign). Ulnar palsy causes clawing without this tenodesis effect. Myositis ossificans produces a bony mass with loss of elbow movement. Cubitus varus is a cosmetic deformity. CRPS causes pain and vasomotor changes, not fixed contracture.`,
    },
    {
      id: 'q15',
      question: `A 25-year-old man has a closed, displaced mid-shaft femoral fracture. He is haemodynamically stable after resuscitation, with no other injuries. The hospital has an image intensifier and locking nails. What is the definitive treatment of choice?`,
      options: [
        `Hip spica cast for twelve weeks`,
        `Skeletal traction for ten to twelve weeks`,
        `Locked intramedullary nailing`,
        `External fixation as definitive treatment`,
        `Plate fixation through a lateral approach with wide stripping`,
      ],
      correctAnswer: 2,
      explanation: `Locked intramedullary nailing is the standard definitive treatment for adult femoral shaft fractures. It achieves union in most patients, preserves the periosteal blood supply, and allows early mobilisation with fewer complications of bed rest. A hip spica is used in young children, not adults. Skeletal traction is a valid alternative only where nailing is unavailable. External fixation is reserved for damage control or contaminated open fractures. Plating with wide stripping damages the blood supply and has higher failure and infection rates.`,
    },
    {
      id: 'q16',
      question: `A 34-year-old woman with a closed, displaced tibial shaft fracture is treated in an above-knee cast. Two weeks later a radiograph shows acceptable angulation, but clinically the foot points 25 degrees more externally than the uninjured side. What is the most appropriate interpretation?`,
      options: [
        `Acceptable, because rotational deformity remodels in adults`,
        `Acceptable, because only angulation in the coronal plane matters`,
        `Unacceptable, because rotational malalignment does not remodel and should be corrected`,
        `Unacceptable only if the patient is an athlete`,
        `Irrelevant, because rotation cannot be assessed until union`,
      ],
      correctAnswer: 2,
      explanation: `Rotational malalignment does not remodel in adults or children and is poorly tolerated, causing gait disturbance and abnormal joint loading. A 25-degree external rotation is unacceptable and should be corrected, usually by intramedullary nailing. Remodelling corrects angulation near growing physes in children, not rotation. Sagittal and rotational alignment matter as well as coronal angulation. Function, not occupation, determines acceptability. Rotation is assessed clinically by comparing foot progression and patellar orientation with the other side, and must be checked before union.`,
    },
    {
      id: 'q17',
      question: `A 60-year-old woman falls on her outstretched hand. Radiographs show an extra-articular distal radius fracture with 25 degrees of dorsal angulation, dorsal comminution and radial shortening. What is the eponymous name and the clinical deformity?`,
      options: [
        `Smith fracture with a "garden spade" deformity`,
        `Barton fracture with carpal subluxation`,
        `Chauffeur's fracture with radial deviation`,
        `Bennett fracture with thumb shortening`,
        `Colles fracture with a "dinner fork" deformity`,
      ],
      correctAnswer: 4,
      explanation: `A Colles fracture is an extra-articular distal radius fracture with dorsal angulation, dorsal displacement and radial shortening, producing the "dinner fork" deformity. Dorsal comminution and her age make it potentially unstable, so after reduction she needs close radiographic follow-up. A Smith fracture has volar displacement. A Barton fracture is an intra-articular rim fracture with carpal subluxation. A chauffeur's fracture involves the radial styloid. A Bennett fracture is an intra-articular fracture of the base of the first metacarpal.`,
    },
    {
      id: 'q18',
      question: `A 55-year-old man presents with a femoral shaft fracture after stepping off a bus. He describes thigh pain for two months before the fall. The radiograph shows a transverse fracture through a lytic lesion. There is no known history of cancer. What is the most appropriate next step?`,
      options: [
        `Stage the disease and obtain a biopsy if needed before definitive fixation`,
        `Immediate intramedullary nailing to allow early mobilisation`,
        `Plate fixation through the lesion with curettage of the cavity`,
        `Above-knee amputation`,
        `Skin traction and discharge when pain settles`,
      ],
      correctAnswer: 0,
      explanation: `Prodromal pain and a fracture through a lytic lesion after trivial trauma indicate a pathological fracture. Without a known primary, the lesion could be a primary sarcoma. Nailing or plating before staging and biopsy would contaminate the whole bone and compromise future limb salvage. The correct step is to splint and stage with imaging, blood tests and protein electrophoresis, then biopsy if needed. Once metastasis or myeloma is confirmed, a long nail is appropriate. Amputation is premature. Traction with discharge ignores the underlying disease.`,
    },
    {
      id: 'q19',
      question: `Which statement about fracture healing after open reduction, interfragmentary lag screw compression and a neutralisation plate in a simple forearm shaft fracture is correct?`,
      options: [
        `Abundant external callus is expected by six weeks`,
        `Healing proceeds through a cartilaginous soft callus stage`,
        `Interfragmentary strain above 10% is required for healing`,
        `Healing occurs by direct osteonal remodelling across the fracture without visible callus`,
        `Absence of callus at three months indicates nonunion`,
      ],
      correctAnswer: 3,
      explanation: `Anatomical reduction with interfragmentary compression provides absolute stability, with strain below about 2%. Healing is primary: cutting cones of osteoclasts cross the fracture and osteoblasts lay down new osteons, without external callus. Callus after such fixation suggests instability. Soft callus with cartilage is a feature of secondary healing under relative stability. Strain above 10% allows only fibrous tissue. Lack of callus after compression plating is expected and does not indicate nonunion; the fracture line simply fades gradually.`,
    },
    {
      id: 'q20',
      question: `A 6-year-old boy has a displaced Gartland type III supracondylar humeral fracture after a fall from a swing. His hand is warm and pink with a capillary refill of 2 seconds, but the radial pulse is not palpable. After closed reduction and percutaneous pinning, the hand remains pink and warm without a pulse. What is the most appropriate next step?`,
      options: [
        `Immediate brachial artery exploration in every case`,
        `Close observation of perfusion and neurovascular status, with exploration if perfusion deteriorates`,
        `Apply a tight above-elbow cast in full flexion to hold reduction`,
        `Discharge with outpatient review in one week`,
        `Heparin infusion and repeat angiography at one week`,
      ],
      correctAnswer: 1,
      explanation: `A pink, warm, well-perfused hand without a palpable pulse after reduction usually has adequate collateral flow, and many such patients are safely observed in hospital with frequent neurovascular checks; exploration is indicated if the hand becomes white or cold, or if signs of compartment syndrome develop. A white, poorly perfused hand after reduction needs urgent exploration, but routine exploration of every pink pulseless hand is debated. A tight cast in full flexion risks compartment syndrome. Discharge is unsafe. Heparin and delayed angiography are not standard.`,
    },
    {
      id: 'q21',
      question: `A rural general hospital without an image intensifier admits a 30-year-old farmer with a closed mid-shaft femoral fracture. Referral is not possible for financial reasons. Which treatment is most likely to achieve union with acceptable function?`,
      options: [
        `Wide open plating through a lateral approach in a general theatre`,
        `Skeletal traction through a proximal tibial pin, such as Perkins traction, with knee exercises`,
        `Skin traction with adhesive strapping for twelve weeks`,
        `Hip spica cast as for a child`,
        `Bed rest without traction until pain settles`,
      ],
      correctAnswer: 1,
      explanation: `Where nailing is not possible, skeletal traction is a proven method for adult femoral shaft fractures; Perkins traction through a proximal tibial pin allows knee movement during treatment and gives good union rates, at the cost of a long stay. Open plating in a suboptimal theatre with wide stripping risks infection and nonunion. Skin traction cannot sustain the force required in an adult for many weeks and causes skin damage. A hip spica is unsuitable for adults. Bed rest without traction leads to shortening and malunion.`,
    },
    {
      id: 'q22',
      question: `A 65-year-old woman is admitted with an intertrochanteric fracture of the femur. She takes aspirin and has controlled hypertension. Which aspect of her care is most likely to reduce mortality and complications?`,
      options: [
        `Delay surgery for one week to allow aspirin to wear off`,
        `Skin traction for six weeks before deciding on surgery`,
        `Plaster hip spica to avoid an anaesthetic`,
        `Surgery on the day of admission or the next day, with orthogeriatric co-management`,
        `Bed rest for three weeks after surgery to protect the fixation`,
      ],
      correctAnswer: 3,
      explanation: `Hip fracture guidance recommends surgery on the day of or day after admission, with orthogeriatric care, adequate analgesia including nerve blocks, and immediate mobilisation. Delay increases complications, and aspirin alone is not a reason to postpone surgery. Prolonged traction or bed rest causes pressure sores, pneumonia, VTE, delirium and loss of independence. Hip spica casts are unsuitable for elderly adults. Surgical fixation, typically with a sliding hip screw for a stable pattern, should allow full weight bearing at once.`,
    },
    {
      id: 'q23',
      question: `A 32-year-old man has a fracture of the proximal third of the ulna. The radiograph of the forearm is reported as showing an isolated ulnar fracture. On the lateral elbow view, a line through the radial shaft and head passes well anterior to the capitellum. Which nerve is most at risk with this injury?`,
      options: [
        `Ulnar nerve`,
        `Median nerve`,
        `Posterior interosseous nerve`,
        `Anterior interosseous nerve`,
        `Axillary nerve`,
      ],
      correctAnswer: 2,
      explanation: `A proximal ulnar fracture with an anterior radial head dislocation is a Monteggia fracture dislocation; the radiocapitellar line normally passes through the capitellum on every view. The posterior interosseous nerve, winding around the radial neck, is the nerve at risk, producing finger and thumb extension weakness. The ulnar nerve is at risk with medial epicondyle fractures, the anterior interosseous with supracondylar fractures and the axillary nerve with shoulder injuries. The median nerve is not characteristically injured in Monteggia lesions.`,
    },
    {
      id: 'q24',
      question: `In the initial management of a Gustilo–Anderson type III open tibial fracture in a 35-year-old man with no allergies, which antibiotic strategy best reflects current guidance?`,
      options: [
        `Start broad intravenous Gram-positive and Gram-negative cover within one hour of injury and limit duration to about 72 hours or until wound closure`,
        `Oral amoxicillin for six weeks, started after debridement`,
        `Intravenous vancomycin alone for fourteen days`,
        `Withhold antibiotics until wound swabs are cultured`,
        `Topical antibiotic powder in the wound without systemic antibiotics`,
      ],
      correctAnswer: 0,
      explanation: `For severe open fractures, guidelines recommend early intravenous antibiotics, ideally within an hour, with Gram-positive and Gram-negative cover (for example co-amoxiclav or cefuroxime with gentamicin at debridement in UK practice, or cefazolin plus Gram-negative cover in North American guidance), continued for no longer than about 72 hours or until soft tissue closure. Prolonged oral courses do not reduce infection and encourage resistance. Vancomycin alone misses Gram-negative organisms. Waiting for culture delays treatment. Local antibiotics are an adjunct, not a substitute.`,
    },
    {
      id: 'q25',
      question: `A 50-year-old woman has a closed, displaced fracture of the lateral tibial plateau with 8 mm of articular depression after a pedestrian collision. The soft tissues are not swollen or blistered. What is the most appropriate definitive management?`,
      options: [
        `Long leg cast for eight weeks`,
        `Hinged knee brace with early full weight bearing`,
        `Above-knee amputation`,
        `Arthroscopic washout alone`,
        `Elevation of the depressed fragment, bone grafting and buttress plate fixation`,
      ],
      correctAnswer: 4,
      explanation: `An intra-articular fracture with 8 mm of depression requires restoration of the joint surface to reduce the risk of instability and post-traumatic arthritis. The standard treatment is elevation of the depressed segment, support with bone graft or substitute, and buttress plating, once the soft tissues allow. A cast or brace is used for undisplaced plateau fractures and would leave the step. Early full weight bearing would worsen depression. Amputation is not indicated. Arthroscopy may assist reduction but washout alone does not correct the fracture.`,
    },
  ],
};

export default article;
