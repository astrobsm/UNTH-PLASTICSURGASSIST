import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Principles of Fracture Management for the General Surgeon',
  overview: `A fracture is a break in the structural continuity of bone. That one sentence hides a great deal. Every fracture is also a soft tissue injury: the periosteum is torn, muscle is bruised, vessels bleed into the fracture haematoma and the skin may be stretched, crushed or breached. The bone is usually the easiest part to fix; the soft tissues, the blood supply and the patient as a whole decide the outcome. A closed transverse fracture of the radius in a fit young man and a Gustilo IIIB open tibial fracture in a motorcyclist with a ruptured spleen are both "fractures", but they demand completely different thinking.

This lecture is written for medical students on their first surgical posting and for house officers who will be the first doctor to see an injured patient in the emergency room at night. In Nigeria and much of West Africa the general surgeon and the surgical house officer are very often the first, and sometimes the only, doctors to manage a fracture. Orthopaedic cover may be at another hospital, theatre may be shared with obstetrics and general surgery, and the patient may already have been to a traditional bone setter. Knowing the principles well is therefore not optional.

We build from first principles. We begin with definitions and the scale of the problem, then revise the structure and blood supply of bone and the biology of fracture healing, because every treatment decision is an attempt to help that biology. We then learn to describe and classify fractures so that a telephone call to the orthopaedic registrar is precise. We cover the clinical and radiological assessment of the injured patient within the ATLS framework, the immediate care of the limb (analgesia, splinting, reduction), and the two time-critical limb emergencies a general surgeon must never miss: the open fracture and acute compartment syndrome. We then outline the classical principles of definitive care (reduce, hold, rehabilitate), the methods of holding a fracture from plaster to intramedullary nail, damage control orthopaedics in the polytrauma patient, and the early and late complications of fractures and their management. Special groups (children, older adults with fragility fractures, pregnant women and patients with pathological fractures) and practice in resource-limited settings, including the complications of traditional bone setting, complete the lecture.

Doses and time targets are given where they are standard. Where major guidelines disagree, for example the American EAST guidance and the British BOAST standards on open fracture antibiotics, the difference is stated so that you can follow your local protocol intelligently rather than blindly.`,
  learningObjectives: [
    'Define a fracture and related terms (dislocation, subluxation, open, pathological, stress and fragility fracture) and outline the burden of fractures globally and in Nigeria.',
    'Describe the structure and blood supply of long bones and explain the phases of fracture healing, the difference between primary and secondary healing, and the factors that impair union.',
    'Describe a fracture precisely from a radiograph and apply the AO/OTA, Salter–Harris, Gustilo–Anderson and Tscherne classifications.',
    'Assess an injured patient within the ATLS framework, recognise life-threatening fracture patterns (pelvic and femoral) and perform and document a complete neurovascular examination of the limb.',
    'Provide immediate limb care: analgesia, splinting, traction, closed reduction of common deformities and correct application and checking of a plaster backslab.',
    'Manage an open fracture from the emergency room to the operating theatre, including antibiotic timing and choice, tetanus prophylaxis, wound care and the principles of debridement and stabilisation.',
    'Recognise acute compartment syndrome early, interpret compartment pressure measurements and describe the urgent four-compartment fasciotomy of the leg.',
    'Compare the methods of definitive fracture fixation, explain damage control orthopaedics, and recognise and manage early and late complications including fat embolism, venous thromboembolism, infection, malunion and nonunion.',
    'Adapt fracture care for children, older adults, pregnant women and patients with pathological fractures, and for practice in resource-limited settings, including the complications of traditional bone setting.',
  ],
  sections: [
    {
      title: 'Definitions, Burden and the Surgeon\'s Role',
      content: `Fractures are among the commonest reasons for a surgical admission. Before we can manage them we need a shared vocabulary and a sense of who gets fractures and why.`,
      subsections: [
        {
          title: 'Core definitions',
          content: `- **Fracture**: a break in the continuity of bone, complete or incomplete, with an associated injury to the surrounding soft tissues.
- **Dislocation**: complete loss of contact between the articular surfaces of a joint. **Subluxation** is partial loss of contact.
- **Fracture-dislocation**: a fracture near or into a joint that is also dislocated, for example a posterior wall acetabular fracture with posterior hip dislocation.
- **Closed fracture**: the overlying skin is intact.
- **Open (compound) fracture**: the fracture or its haematoma communicates with the outside through a breach in the skin or a mucous membrane. A fracture of the pelvis communicating with the rectum or vagina is open.
- **Pathological fracture**: a fracture through bone already weakened by disease, such as metastasis, myeloma, osteomyelitis, a bone cyst or osteoporosis, often after trivial force.
- **Fragility fracture**: a fracture from a fall from standing height or less, the hallmark of osteoporosis.
- **Stress (fatigue) fracture**: a fracture produced by repeated submaximal loading of normal bone, as in the metatarsals of military recruits.
- **Union**: the fracture is clinically and radiologically healed. **Delayed union** is healing slower than expected; **nonunion** is failure of healing with no further progress expected; **malunion** is healing in an unacceptable position.`,
        },
        {
          title: 'Epidemiology globally and in Nigeria',
          content: `The Global Burden of Disease 2019 fracture analysis estimated about 178 million new fractures worldwide in that year, and fractures are a leading cause of years lived with disability. The distribution of fractures has two peaks: young adults, mostly men, injured by high-energy trauma, and older adults, mostly women, injured by low-energy falls on osteoporotic bone.

In Nigeria and across sub-Saharan Africa, road traffic crashes are the dominant cause of fractures in hospital series, with commercial motorcycles prominent, followed by falls, assaults, gunshot injuries, industrial and farm accidents and, increasingly, falls in the elderly. Injured patients are predominantly young economically active men, so a disabling fracture often impoverishes a whole household. Long bone fractures of the lower limb, particularly the tibia and femur, are common, and a high proportion of tibial fractures are open because the anteromedial tibia lies just under the skin.

Two features of the Nigerian picture are well documented. First, delayed presentation is common, often days or weeks after injury. Second, many patients first consult a traditional bone setter, and hospital surgeons regularly treat the consequences: limb gangrene from tight splints, infected open fractures, malunion and nonunion. Precise national incidence figures are not available, so be cautious with any single number you hear.`,
        },
        {
          title: 'Goals and the general surgeon\'s role',
          content: `The goals of fracture management can be summarised in a sequence that has not changed in a century:

1. Save life first: resuscitate and treat life-threatening injuries.
2. Relieve pain and protect the limb: analgesia and splintage.
3. Reduce: restore length, alignment and rotation where needed.
4. Hold: maintain the reduction until union, by cast, traction or fixation.
5. Rehabilitate: restore movement, strength and function, and return the patient to work.
6. Prevent and treat complications throughout.

The general surgeon is responsible for the first two steps in every patient, for recognising the limb emergencies (open fracture, vascular injury, compartment syndrome, irreducible dislocation) and acting on them, for stabilising fractures in the polytrauma patient, and for knowing when and how to refer. In many district hospitals the general surgeon also carries out definitive care of common fractures by plaster, traction or external fixation.`,
        },
      ],
    },
    {
      title: 'Bone Structure, Blood Supply and Mechanics',
      content: `Treatment decisions make sense only when you picture what the injury has done to the living bone and its envelope.`,
      subsections: [
        {
          title: 'Structure of a long bone',
          content: `- **Diaphysis**: the shaft, a tube of thick cortical bone around the medullary canal. Strong in compression, weaker in tension and torsion.
- **Metaphysis**: the flared end, thin cortex around abundant cancellous bone. Heals quickly because of its rich blood supply and large surface area.
- **Epiphysis**: the end of the bone carrying the articular cartilage.
- **Physis (growth plate)**: in children, the cartilaginous plate between epiphysis and metaphysis. It is weaker than ligament and bone, so a child's injury that would sprain an adult's ligament often fractures through the physis instead.
- **Periosteum**: a fibrous outer layer and an inner cambium layer rich in osteoprogenitor cells. It is thick and strong in children, which explains greenstick fractures, the stability of many paediatric fractures and their rapid healing.

Cortical bone makes up about four fifths of skeletal mass; cancellous bone, with its far greater surface area, is metabolically more active and is the first to be lost in osteoporosis, which is why vertebrae, the distal radius and the proximal femur are the classical fragility sites.`,
        },
        {
          title: 'Blood supply and its clinical importance',
          content: `A long bone has three overlapping sources of blood:

- The **nutrient artery** enters the diaphysis and supplies roughly the inner two thirds of the cortex from inside.
- **Periosteal vessels** from the attached muscles supply the outer third of the cortex.
- **Metaphyseal and epiphyseal vessels** supply the bone ends.

A displaced shaft fracture ruptures the nutrient artery, so the healing fracture relies on the periosteum and the surrounding muscle. Stripping periosteum and muscle at operation, or crushing them in a high-energy injury, removes the remaining blood supply and is a major cause of nonunion and infection. This is the biological reason behind modern minimally invasive "biological" fixation.

Some bones have a precarious, retrograde supply that enters distally, so a fracture can cut off the proximal fragment and cause avascular necrosis (AVN). The classical examples are the femoral head (intracapsular neck of femur fractures), the proximal pole of the scaphoid and the body of the talus.`,
        },
        {
          title: 'Mechanism and fracture pattern',
          content: `The pattern of the fracture tells you how much energy was absorbed and in what direction it acted.

| Force | Typical pattern | Clinical clue |
|---|---|---|
| Bending (three-point) | Transverse, or short oblique with a butterfly fragment | Butterfly fragment lies on the compression side |
| Torsion | Spiral | Low-energy twisting; in an infant raises concern for abuse |
| Axial compression | Crush, impaction, burst, plateau and pilon fractures | Look for spinal and calcaneal injury together |
| Traction | Avulsion of a bony fragment by tendon or ligament | Fifth metatarsal base, tibial tubercle, ASIS in adolescents |
| Direct high-energy blow | Comminuted or segmental fracture | Severe soft tissue damage; high compartment syndrome risk |
| Repetitive loading | Stress fracture | Normal X-ray early; MRI or repeat film |

Energy absorbed rises with the square of velocity, which is why gunshot and high-speed motorcycle injuries cause extensive comminution and soft tissue destruction far beyond what the skin wound suggests.`,
        },
      ],
    },
    {
      title: 'The Biology of Fracture Healing',
      content: `Fracture treatment does not heal bone; biology does. Our job is to provide the right mechanical environment and protect the blood supply so that healing can proceed.`,
      subsections: [
        {
          title: 'Secondary (indirect) healing',
          content: `Most fractures, including those treated in plaster, by traction, by external fixation or with an intramedullary nail, heal by **callus**, a process that recapitulates embryonic bone formation. The phases overlap:

1. Haematoma and inflammation, over the first week or so. Bleeding forms a haematoma; platelets and inflammatory cells release cytokines and growth factors (PDGF, TGF beta, BMPs); bone ends die back for a few millimetres; new vessels grow in.
2. Soft callus, during roughly the second to the fourth week. Granulation tissue is replaced by fibrous tissue and cartilage that bridge the gap. The fracture becomes "sticky" and less painful.
3. Hard callus, from about the fourth week to the fourth month. Cartilage is replaced by woven bone through endochondral ossification, while bone forms directly under the periosteum. Clinical union occurs when the fracture is no longer tender and does not move on stress.
4. Remodelling, over months to years. Woven bone is replaced by lamellar bone along lines of stress (Wolff's law), excess callus is resorbed and the medullary canal is restored. Children can remodel angular deformity remarkably well near the physis in the plane of joint movement; they do not remodel rotational deformity.`,
        },
        {
          title: 'Primary (direct) healing and strain',
          content: `When a fracture is reduced anatomically and compressed rigidly, as with a lag screw and compression plate, the gap is so small and the movement so slight that bone heals directly. Cutting cones of osteoclasts cross the fracture line followed by osteoblasts laying down new osteons. No visible callus forms, so the radiograph shows the fracture line fading rather than a cuff of new bone. Absence of callus after a compression plate is therefore expected, not a sign of failure.

The concept of **interfragmentary strain** (Perren) unifies these patterns. Strain is the change in gap length divided by the original gap. Bone can only form where strain is low, below about 2%; granulation tissue tolerates very high strain. A single narrow gap with a little motion therefore has very high strain and may fail to heal, whereas a comminuted zone shares the movement over many gaps and heals well with flexible (relative stability) fixation. The practical rule:

- **Absolute stability** (compression plating, lag screws) for simple fractures and articular surfaces, which need anatomical reduction.
- **Relative stability** (nails, bridging plates, external fixators, casts) for comminuted diaphyseal fractures, where length, alignment and rotation matter more than perfect fragment position.`,
        },
        {
          title: 'Factors that affect healing',
          content: `| Category | Favours union | Impairs union |
|---|---|---|
| Patient | Youth, good nutrition, normal endocrine status | Old age, malnutrition, smoking, diabetes, HIV with advanced disease, chronic kidney disease, vitamin D deficiency |
| Drugs | None needed | Corticosteroids, some cytotoxics; NSAIDs debated, avoid prolonged high doses in high-risk fractures |
| Injury | Low energy, closed, cancellous metaphyseal bone | High energy, open, segmental, bone loss, soft tissue stripping, interposed muscle |
| Bone | Good blood supply | Precarious supply (scaphoid, talus, femoral neck, distal third tibia) |
| Treatment | Appropriate stability, gentle surgery | Excessive motion, rigid fixation with a gap, distraction, infection, repeated manipulation |

Approximate times to union in an adult (Perkins' rule of thumb): a spiral fracture of the upper limb unites in about three weeks and consolidates in six; double these for a transverse fracture and double again for the lower limb. Thus a transverse tibial fracture takes about twelve weeks to unite and twenty-four to consolidate. Children heal in roughly half the adult time.`,
        },
      ],
    },
    {
      title: 'Describing and Classifying Fractures',
      content: `A precise description lets a colleague picture the injury without the film, guides treatment and allows outcomes to be compared. Use the same order every time.`,
      subsections: [
        {
          title: 'A systematic description',
          content: `1. Patient and film: name, age, side, date, which views.
2. Bone and segment: for example, the left tibia, distal third of the diaphysis.
3. Open or closed, and any intra-articular extension.
4. Pattern: transverse, oblique, spiral, comminuted, segmental, wedge (butterfly), avulsion, impacted, greenstick or torus.
5. Displacement of the **distal** fragment relative to the proximal: translation (as a percentage of shaft width), angulation (direction of the apex and degrees), rotation, and shortening or distraction in centimetres.
6. Associated features: dislocation of a neighbouring joint, soft tissue gas, foreign bodies, pre-existing disease or implants.

A good example: "Closed, transverse fracture of the right radius and ulna at the junction of the middle and distal thirds, with 100% dorsal translation, 20 degrees of apex volar angulation and 1 cm of shortening; neurovascularly intact."

Angulation can be described either by the direction of the apex or by the direction in which the distal fragment points (varus or valgus). Say which convention you are using; "apex anterior" removes any ambiguity.`,
        },
        {
          title: 'The AO/OTA classification',
          content: `The AO Foundation and Orthopaedic Trauma Association compendium gives every fracture an alphanumeric code used in research and in many hospital records.

| Element | Meaning | Examples |
|---|---|---|
| First digit (bone) | 1 humerus, 2 radius/ulna, 3 femur, 4 tibia/fibula, 6 pelvis, 8 foot | 3 = femur |
| Second digit (segment) | 1 proximal, 2 diaphysis, 3 distal; 4 = malleolar for the tibia | 32 = femoral shaft |
| Letter (type), diaphysis | A simple, B wedge, C multifragmentary | 42A = simple tibial shaft fracture |
| Letter (type), bone ends | A extra-articular, B partial articular, C complete articular | 33C = complete articular distal femur |
| Groups and subgroups | Further numbers describe the pattern | 42A3 = simple transverse tibial shaft fracture |

You do not need to memorise every subgroup. You should be able to decode the bone, segment and type, and understand that the letters rise with severity and with the difficulty of treatment.`,
        },
        {
          title: 'Salter–Harris classification of physeal injury',
          content: `Physeal injuries in children are classified by Salter and Harris. The mnemonic SALTR helps: Slipped, Above, Lower, Through, Rammed.

| Type | Fracture line | Prognosis and treatment |
|---|---|---|
| I | Straight through the physis | Good; often normal X-ray, diagnosed by tenderness over the physis |
| II | Through physis and out through the metaphysis (Thurston Holland fragment) | Commonest; good; usually closed reduction |
| III | Through physis and out through the epiphysis into the joint | Intra-articular; needs anatomical reduction, often open |
| IV | Across metaphysis, physis and epiphysis | Intra-articular; high risk of growth arrest; anatomical reduction |
| V | Crush of the physis | Often diagnosed in retrospect when growth arrest appears |

The higher the type, the greater the risk of growth disturbance, but any physeal injury can cause shortening or angular deformity. Warn parents and arrange follow-up until growth is complete or normal growth is clearly established.`,
        },
        {
          title: 'Classifying the soft tissue injury',
          content: `Because the soft tissues govern outcome, they have their own classifications.

**Gustilo–Anderson (open fractures)**, finalised after debridement, not in the emergency room:

| Type | Wound | Soft tissue and bone | Key point |
|---|---|---|---|
| I | Under 1 cm, clean | Minimal muscle damage; simple fracture | Often an inside-out spike |
| II | 1–10 cm | Moderate damage, no extensive flaps or avulsion | Moderate contamination |
| IIIA | Usually over 10 cm, or high energy | Extensive damage but bone can be covered with local tissue | Segmental, gunshot and farm injuries are type III whatever the wound size |
| IIIB | Extensive | Periosteal stripping and bone exposure; needs flap cover | The plastic surgeon must be involved early |
| IIIC | Any | Arterial injury requiring repair for limb survival | Highest amputation rate |

Infection rates rise steeply from type I to type III; the original series reported rates of a few per cent for type I and II and much higher for type III, especially IIIB and IIIC. The Gustilo system has only moderate inter-observer agreement, so describe the wound as well as grading it.

**Tscherne (closed fractures)** grades the soft tissue of closed injuries from C0 (minimal damage, indirect injury) to C3 (extensive crushing, degloving, muscle destruction, compartment syndrome or vascular injury). A C2 or C3 closed fracture behaves like an open fracture for wound complications and should make you think of compartment syndrome.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment of the Injured Patient',
      content: `Fractures are distracting. A deformed thigh draws every eye in the room while the patient quietly bleeds from a ruptured spleen. Assess every injured patient within the ATLS framework: primary survey and resuscitation first, then the secondary survey, in which the limbs are examined in detail.`,
      subsections: [
        {
          title: 'Fractures in the primary survey',
          content: `Two fracture patterns are part of the primary survey because they kill by haemorrhage (C):

- **Pelvic ring disruption**: an open-book or vertical shear injury can lose the whole circulating volume into the retroperitoneum. Do not "spring" the pelvis repeatedly; one gentle examination at most, and none if the X-ray shows the injury. Apply a pelvic binder (or a folded sheet tied firmly) centred over the greater trochanters, not the iliac crests.
- **Femoral shaft fractures**: each closed femoral fracture can lose 1–1.5 L of blood into the thigh; bilateral fractures can cause class III shock. Traction splintage reduces bleeding and pain.

Other limb problems in the primary survey are catastrophic external haemorrhage (direct pressure, then a tourniquet if pressure fails, with the time written on the patient), traumatic amputation and crush injury, which may cause hyperkalaemia and acute kidney injury after release.

Approximate closed blood loss: tibia 0.5–1 L, femur 1–1.5 L, pelvis 1.5–3 L or more. Open fractures lose more. These figures are guides; resuscitate the patient, not the X-ray.`,
        },
        {
          title: 'History in the secondary survey',
          content: `Use the AMPLE format (Allergies, Medications, Past history, Last meal, Events) and add:

- **Mechanism and energy**: speed, fall height, direction of impact, crush time, gunshot. High energy predicts associated injuries and soft tissue damage.
- **Time of injury**: drives the urgency of antibiotics, debridement and revascularisation.
- **Environment**: farmyard, sewage, river water or road contamination.
- **What has been done already**: tourniquet time, splints, traditional bone setter treatment, herbal applications or scarification.
- **Previous function**: walking, occupation, hand dominance, previous injuries or implants.
- **Comorbidity and medicines**: anticoagulants, steroids, diabetes, sickle cell disease, HIV, malignancy.
- **Tetanus immunisation status**.
- For low-energy fractures: a history of bone pain, weight loss or a known cancer suggests a pathological fracture; a fall needs its own work-up (syncope, stroke, arrhythmia).
- In a child, an account inconsistent with the injury or development stage raises the possibility of non-accidental injury.`,
        },
        {
          title: 'Examining the injured limb',
          content: `Follow Look, Feel, Move, then neurovascular status, and always compare with the other side.

- **Look**: deformity (angulation, rotation, shortening), swelling, bruising, wounds (any wound near a fracture means an open fracture until proven otherwise), skin tenting or blanching over a fragment, fracture blisters, and signs of previous splintage.
- **Feel**: localised bony tenderness, warmth, capillary refill, tense compartments. Do not deliberately elicit crepitus; it hurts and harms soft tissue.
- **Move**: active movement where safe; never force movement of a clearly fractured limb.
- **Joints above and below**: a fracture of one bone of a paired system (radius and ulna, tibia and fibula) or a ring (pelvis) usually means a second injury elsewhere in the system, as in the Monteggia and Galeazzi fracture-dislocations.

Document the full examination before any manipulation and again after it. A nerve deficit found only after reduction is impossible to interpret unless the pre-reduction state was recorded.`,
        },
        {
          title: 'Neurovascular examination',
          content: `Test each named nerve by a specific motor and sensory test, and the distal circulation by pulses, capillary refill, colour and temperature. A hand-held Doppler and the ankle–brachial pressure index (ABPI below 0.9 is abnormal) are invaluable after knee dislocation or high-energy injuries around the knee.

| Injury | Structure at risk | How to test |
|---|---|---|
| Anterior shoulder dislocation, proximal humerus | Axillary nerve | Sensation over the "regimental badge" area; deltoid contraction |
| Humeral shaft fracture | Radial nerve | Wrist and finger extension; sensation over the first dorsal web space |
| Supracondylar humerus (child) | Brachial artery; anterior interosseous, median, radial nerves | Radial pulse and hand perfusion; "OK sign" for anterior interosseous nerve |
| Medial epicondyle, elbow dislocation | Ulnar nerve | Finger abduction; sensation of the little finger |
| Distal radius | Median nerve | Thumb abduction; sensation of the index pulp |
| Posterior hip dislocation | Sciatic nerve (mostly peroneal division) | Ankle dorsiflexion; sensation of the foot |
| Knee dislocation, tibial plateau | Popliteal artery; common peroneal nerve | Pulses, ABPI; dorsiflexion and first web space sensation |
| Fibular neck | Common peroneal nerve | Foot drop; sensation on dorsum of foot |

A pulseless limb after a fracture is first reduced and splinted; if the pulse does not return promptly, this is a vascular emergency. Warm ischaemia beyond about six hours carries a high risk of irreversible muscle damage, so the surgeon must not wait for imaging if the diagnosis is clinically obvious.`,
        },
        {
          title: 'Pelvic ring, spine and crush injury',
          content: `These three injuries are usually met first by the general surgeon in the resuscitation room.

**Pelvic ring injuries** are commonly described by the Young–Burgess system, which follows the direction of force and predicts blood loss:

| Pattern | Mechanism | What it means |
|---|---|---|
| Anteroposterior compression (APC I–III) | Frontal crush, motorcycle straddle | "Open book"; APC II and III widen the pelvic volume and tear the posterior venous plexus, with major bleeding |
| Lateral compression (LC I–III) | Side impact, pedestrian struck | The commonest pattern; the pelvis closes, but bladder, urethral and visceral injury occur |
| Vertical shear | Fall from height onto one leg | Hemipelvis displaced upwards; highly unstable, heavy bleeding |
| Combined mechanism | Mixed forces | Treat as unstable |

Blood at the urethral meatus, a high-riding prostate or a perineal haematoma suggests urethral injury: do not pass a urethral catheter blindly; seek senior or urological advice and consider a suprapubic catheter. Examine the rectum and vagina, because a laceration makes the fracture open. A bleeding patient with an unstable pelvis needs a binder, blood products and haemorrhage control by preperitoneal packing, external fixation or angioembolisation, according to what the hospital can offer.

**Spinal injuries**: restrict spinal movement in any patient with a significant mechanism, neck or back pain, neurological signs or reduced consciousness. Log roll with enough hands to keep the spine in line, examine the whole back, and record a full motor and sensory examination including perianal sensation and anal tone. A spinal fracture is often accompanied by a second, non-contiguous spinal fracture, so image the whole spine when one is found. Neurogenic shock (hypotension with bradycardia and warm peripheries) after a cervical or high thoracic cord injury must not be confused with haemorrhage, but in a trauma patient haemorrhage is assumed until excluded.

**Crush syndrome**: after prolonged compression of a large muscle mass (a building collapse, a patient trapped in a vehicle), release of the limb floods the circulation with potassium, myoglobin and acid. Start intravenous normal saline early, ideally before or at the time of release; aim for a high urine output; monitor potassium, creatinine and the ECG; and treat hyperkalaemia promptly. Look for compartment syndrome in the crushed limb.`,
        },
      ],
    },
    {
      title: 'Imaging and Investigations',
      content: `Good films answer the clinical question; poor films create new ones. Request imaging after the examination, with a clear clinical question, and look at the films yourself.`,
      subsections: [
        {
          title: 'Plain radiographs: the rule of twos',
          content: `- **Two views**: at least an anteroposterior and a lateral at right angles. A fracture or dislocation may be invisible on one view; the posterior shoulder dislocation and the undisplaced scaphoid fracture are classic examples.
- **Two joints**: include the joint above and below a shaft fracture.
- **Two limbs**: in children, comparison views help to distinguish physes and ossification centres from fractures.
- **Two injuries**: look for the second fracture; a calcaneal fracture from a fall should prompt a look at the lumbar spine.
- **Two occasions**: some fractures (scaphoid, stress fractures, undisplaced femoral neck fractures) become visible only after 10–14 days when bone resorption at the fracture line occurs.

Read the film systematically: adequacy (correct patient, side and views), alignment, bone outline and texture (look for lytic lesions that signal a pathological fracture), cartilage and joint spaces, and soft tissues (effusion, fat pad signs, gas). A raised posterior fat pad at the elbow after trauma implies an intra-articular fracture even when no line is seen.`,
        },
        {
          title: 'Further imaging',
          content: `| Modality | Main uses | Notes |
|---|---|---|
| CT | Intra-articular fractures (tibial plateau, pilon, calcaneus, acetabulum), pelvis, spine, planning surgery | Whole-body trauma CT in the haemodynamically stable polytrauma patient where available |
| CT angiography | Suspected arterial injury with an abnormal ABPI or equivocal signs | Hard signs (pulsatile bleeding, expanding haematoma, absent pulses after reduction, bruit) need theatre, not a scan |
| MRI | Occult hip and scaphoid fractures, stress fractures, ligament and cartilage injury, spinal cord, tumour staging | Gold standard for occult femoral neck fracture in the elderly |
| Ultrasound | eFAST in polytrauma; soft tissue foreign bodies; tendon injury | Readily available and cheap |
| Isotope bone scan | Occult or stress fractures, metastatic survey | Largely superseded by MRI where available |

In many Nigerian hospitals CT and MRI are limited, slow or expensive. Good-quality plain films, repeated at 10–14 days when an occult fracture is suspected, and a careful clinical examination remain the mainstay.`,
        },
        {
          title: 'Laboratory tests',
          content: `- **Full blood count and blood group with cross-match**: in any significant long bone, pelvic or multiple fracture. Repeat the haemoglobin after resuscitation; an early value can be falsely reassuring.
- **Urea, electrolytes and creatinine**: baseline, particularly in crush injury, elderly patients and those who will receive gentamicin.
- **Creatine kinase and urine for myoglobin**: in crush injury, prolonged entrapment and suspected compartment syndrome; rising CK suggests ongoing muscle necrosis.
- **Arterial or venous blood gas with lactate and base deficit**: guide resuscitation in polytrauma.
- **Blood glucose**; **HIV and hepatitis screening** with consent before surgery, in line with local policy.
- **Haemoglobin electrophoresis or sickling test** where status is unknown; sickle cell disease changes anaesthetic and tourniquet practice.
- For pathological or fragility fractures: calcium, phosphate, alkaline phosphatase, albumin, vitamin D, protein electrophoresis and prostate-specific antigen in men, as indicated.`,
        },
      ],
    },
    {
      title: 'Immediate Care: Analgesia, Splints, Reduction',
      content: `The first hour of limb care determines comfort, blood loss, soft tissue survival and sometimes the limb itself. Every house officer should be able to do the following competently.`,
      subsections: [
        {
          title: 'Analgesia',
          content: `Pain relief is a clinical priority and does not mask the diagnosis. Use a multimodal approach:

- **Splintage** is the most effective single analgesic for a long bone fracture.
- **Paracetamol** 1 g orally or intravenously every 6 hours in adults (15 mg/kg in children and in adults under 50 kg; maximum 4 g per day in adults).
- **Opioids** titrated intravenously for severe pain: morphine 0.05–0.1 mg/kg IV in small increments (for example 1–2 mg every few minutes in an adult) until comfortable, with naloxone available and respiratory rate and sedation monitored. Avoid the intramuscular route in shocked patients because absorption is unpredictable.
- **Regional anaesthesia**: a fascia iliaca or femoral nerve block gives excellent analgesia for hip and femoral shaft fractures and reduces opioid requirement, which is particularly valuable in the elderly.
- **NSAIDs** are useful for minor fractures, but avoid them in the elderly, the dehydrated, those with renal impairment or bleeding risk, and in high-risk fractures where union is a concern.

Caution: escalating opioid requirement in a splinted limb is a warning sign of compartment syndrome, not simply a "low pain threshold".`,
        },
        {
          title: 'Principles of splintage',
          content: `Splints relieve pain, limit further damage to vessels, nerves and skin, reduce bleeding and fat embolism, and allow safe transport and imaging.

- Immobilise the joint above and below a shaft fracture.
- Correct gross deformity with gentle in-line traction before splinting, especially if the skin is tented or the distal limb is ischaemic.
- Pad bony prominences and leave wounds accessible.
- Check and record neurovascular status before and after application.
- Elevate the limb to reduce swelling.

Common emergency splints:

| Injury | Splint |
|---|---|
| Clavicle, proximal humerus | Broad arm sling |
| Humeral shaft | U-slab (coaptation splint) plus collar and cuff |
| Elbow and forearm | Above-elbow backslab, elbow at 90 degrees, forearm neutral |
| Distal radius | Below-elbow backslab or sugar-tong splint |
| Femoral shaft | Traction splint (Thomas splint or a commercial device) |
| Tibial shaft | Above-knee backslab, knee slightly flexed, ankle at 90 degrees |
| Ankle | Below-knee backslab with stirrup, ankle at 90 degrees |
| Hand | Position of safe immobilisation: wrist extended about 20–30 degrees, MCP joints flexed 70–90 degrees, IP joints straight |

Traction splints are contraindicated when there is an associated pelvic, hip, knee or ankle injury on that side, because the traction pulls through the injured structure. In an open femoral fracture apply traction gently and avoid pulling contaminated bone ends back into the wound before debridement.`,
        },
        {
          title: 'Plaster of Paris backslabs and casts',
          content: `Plaster of Paris remains the workhorse in Nigerian practice because it is cheap, mouldable and widely available.

1. Explain the procedure and give analgesia.
2. Measure the slab on the uninjured limb; for an adult forearm 8–12 layers of plaster width 10–15 cm.
3. Apply stockinette and a thin layer of padding, extra over bony prominences.
4. Dip the slab in cool or tepid water; hot water speeds setting and the exothermic reaction can burn the skin.
5. Apply, smooth and mould with the palms, never the fingertips, which create pressure points.
6. Secure with a crepe bandage, not a circumferential plaster, in the acute phase so that swelling can be accommodated.
7. Elevate the limb and check circulation, sensation and movement of the digits before the patient leaves.

Give written and verbal cast instructions: return immediately with increasing pain, numbness, tingling, swelling, blue or cold digits, or a tight cast. A complete cast applied over a fresh fracture must be split along its length down to the skin, padding included, if there is any concern about swelling. Never leave a patient with a tight plaster overnight because the doctor is busy.`,
        },
        {
          title: 'Closed reduction of a fracture',
          content: `Reduction is needed when displacement threatens skin, nerve or vessel, or when the position would leave an unacceptable functional result.

1. Consent, analgesia and anaesthesia: haematoma block, Bier's block, regional block, procedural sedation or general anaesthesia, depending on the fracture and the setting.
2. Disimpact by traction along the long axis, sometimes first exaggerating the deformity to unlock the periosteal hinge.
3. Restore length, then correct angulation and rotation by reversing the mechanism of injury, using the intact periosteal hinge on the concave side.
4. Hold with a well-moulded plaster using three-point pressure.
5. Check the position radiographically and record neurovascular status.
6. Review with repeat radiographs at about one and two weeks; many fractures slip as swelling subsides.

Indications for urgent reduction even before films in some settings: a pulseless distal limb, skin tented and blanched over a fragment, and an obvious dislocation (hip, knee, ankle) causing distal compromise. Dislocations should be reduced as soon as possible; a hip dislocation left beyond about six hours carries a higher risk of avascular necrosis of the femoral head.`,
        },
      ],
    },
    {
      title: 'Open Fractures',
      content: `An open fracture is a surgical emergency because bacteria have access to dead tissue, haematoma and bone. The aims are to prevent infection, achieve union and restore function, in that order of urgency. The early decisions are usually made by the general surgeon or house officer, and they matter more than anything done later.`,
      subsections: [
        {
          title: 'Emergency room management',
          content: `1. Resuscitate according to ATLS; control bleeding with direct pressure, and a tourniquet only if pressure fails.
2. Give intravenous antibiotics as soon as possible, ideally within one hour of injury or arrival.
3. Assess and document neurovascular status.
4. Remove gross contamination (grass, gravel, clothing) by hand, without probing or exploring the wound in the emergency room.
5. Photograph the wound, then cover it with a sterile saline-moistened dressing and an occlusive layer. The photograph prevents repeated uncovering, which increases infection.
6. Realign the limb gently and splint it.
7. Give tetanus prophylaxis.
8. Arrange theatre for formal debridement, and inform the orthopaedic and plastic surgery teams early for type IIIB and IIIC injuries.

Do not irrigate the wound extensively in the emergency room, do not close it, and do not pack povidone-iodine soaked gauze into it.`,
        },
        {
          title: 'Antibiotics: timing and choice',
          content: `Early antibiotics are the single most effective measure against infection. Delay beyond a few hours is associated with higher infection rates, particularly in type III injuries.

| Situation | EAST (USA) guidance | BOAST (UK) standard |
|---|---|---|
| Type I and II | Cefazolin (first-generation cephalosporin) | Co-amoxiclav 1.2 g IV 8-hourly, or cefuroxime 1.5 g IV 8-hourly (the 2009 BOA/BAPRAS standards) |
| Type III | Cefazolin plus an aminoglycoside (gentamicin) | Same agent until debridement; gentamicin added at the time of debridement |
| Faecal, farm or soil contamination | Add high-dose penicillin for clostridia | Discuss with microbiology; add metronidazole or penicillin per local policy |
| Severe penicillin allergy | Clindamycin, with gentamicin for type III | Clindamycin, with gentamicin per local policy |
| Duration | 24 hours after wound closure (types I–II); for type III, 72 hours after injury or no more than 24 hours after soft tissue cover | Until definitive wound closure, and not beyond about 72 hours |

The 2017 BOAST open fracture standard itself asks for antibiotics within one hour of injury and leaves the choice of agent to local protocol; the specific UK agents above come from the 2009 BOA/BAPRAS standards and are still widely used. Typical adult doses: cefazolin 2 g IV 8-hourly (3 g if over 120 kg); gentamicin 5 mg/kg IV once daily with renal monitoring; clindamycin 600–900 mg IV 8-hourly. In many Nigerian hospitals cefazolin is not stocked, and ceftriaxone 1–2 g IV daily or co-amoxiclav is used, often with metronidazole for contaminated wounds. Follow your hospital's antibiotic policy, but never let the choice of drug delay the first dose.`,
        },
        {
          title: 'Tetanus prophylaxis',
          content: `Every open fracture is a tetanus-prone wound; heavily contaminated or devitalised wounds and those over six hours old are high risk.

- **Fully immunised (a completed primary course with boosters)**: UK guidance gives no further vaccine but adds human tetanus immunoglobulin for high-risk wounds; US (CDC) guidance gives a booster for a contaminated wound if the last dose was more than 5 years ago. Guidelines differ here, so follow your national schedule.
- **Primary course incomplete or status unknown**: give a tetanus toxoid-containing vaccine (for example 0.5 mL IM) and, for tetanus-prone wounds, human tetanus immunoglobulin 250 IU IM (500 IU if the wound is heavily contaminated or more than 24 hours old) at a separate site.
- Arrange completion of the primary course where it is incomplete.

Immunisation coverage among Nigerian adults is variable and records are rarely available, so many patients fall into the "unknown" group. Tetanus remains a real and preventable cause of death after open fractures in our setting. Wound debridement, not the injection alone, is the main protection.`,
        },
        {
          title: 'Debridement and irrigation in theatre',
          content: `Debridement (wound excision) is the cornerstone of treatment. It should be performed by senior surgeons, ideally orthopaedic and plastic together for severe injuries.

- **Timing**: immediately for gross contamination (marine, agricultural, sewage), vascular compromise or compartment syndrome; BOAST recommends within 12 hours for high-energy injuries and 24 hours for others. The old "six-hour rule" has not been supported by evidence, but this does not license unnecessary delay.
- **Extend the wound** along fasciotomy lines to expose the whole zone of injury.
- **Excise** devitalised skin, fat, fascia and muscle. Viable muscle is judged by the four Cs: colour, consistency, contractility and capacity to bleed.
- **Bone fragments** with no soft tissue attachment are removed; small loose fragments are dead bone and a nidus for infection.
- **Irrigate** with large volumes of normal saline at low pressure. The FLOW trial found no benefit for high pressure over low pressure, and plain saline was associated with fewer reoperations than soap solution. Volumes of about 3 L, 6 L and 9 L for types I, II and III are a common convention rather than evidence-based.
- **Take tissue samples** only from the debrided wound if infection is suspected; routine pre-debridement swabs are not useful.
- **Re-look** at 24–72 hours for contaminated or doubtful wounds.`,
        },
        {
          title: 'Stabilisation and soft tissue cover',
          content: `Stability reduces pain, protects the soft tissues, aids wound care and lowers infection.

- **External fixation** is the usual temporary method for severe injuries, unstable patients or when expertise for internal fixation is not available. Pins must be placed outside the zone of injury and the future flap site.
- **Intramedullary nailing** is acceptable early for many open tibial and femoral shaft fractures after thorough debridement.
- **Definitive cover**: wounds are not closed primarily unless they are clean, low energy and closable without tension after debridement. Otherwise the wound is dressed (negative pressure wound therapy is a useful temporising adjunct where available) and closed or covered by delayed primary closure, split-skin grafting over a healthy muscle bed, or a local or free flap. BOAST advises definitive fixation and cover within 72 hours, or simultaneously ("fix and flap"), where resources allow.
- **Bone that cannot be covered dies and becomes infected.** The general surgeon's lesson is to involve the plastic surgeon on the first day, not after the bone has been exposed for weeks.

Amputation is sometimes the best limb-salvage decision, particularly in IIIC injuries with prolonged ischaemia, extensive muscle loss and an insensate foot. Scores such as the Mangled Extremity Severity Score (MESS) help discussion but do not replace the judgement of two senior surgeons, documented and discussed with the patient and family.`,
        },
      ],
    },
    {
      title: 'Acute Compartment Syndrome',
      content: `Acute compartment syndrome is a rise in pressure within a closed osteofascial compartment sufficient to impair the perfusion of its contents. Untreated, it leads to muscle necrosis, nerve death, Volkmann's ischaemic contracture, infection, renal failure and sometimes amputation or death. It is a clinical diagnosis and a surgical emergency, and it is one of the commonest causes of litigation in trauma care because it is so often missed.`,
      subsections: [
        {
          title: 'Causes and pathophysiology',
          content: `Pressure rises when the volume of the compartment's contents increases or when its envelope becomes smaller.

| Increased contents | Restricted envelope |
|---|---|
| Fractures, especially tibial shaft and forearm | Tight casts, bandages and dressings |
| Crush injury and prolonged limb compression (unconscious patient, entrapment) | Circumferential full-thickness burns (eschar) |
| Reperfusion after vascular repair or prolonged tourniquet | Closing fascia over swollen muscle |
| Bleeding (anticoagulants, haemophilia), snakebite | Pneumatic anti-shock garments |
| Extravasation of fluids, intraosseous infusion | |

The mechanism is a vicious circle: tissue pressure rises above venous pressure, venous outflow falls, capillary perfusion falls, ischaemic muscle swells further and pressure rises again. Arterial flow in the main vessel usually continues, so **distal pulses are normally present** until very late. Muscle tolerates about four hours of ischaemia with reversible damage; by about six to eight hours necrosis is likely, and nerves lose function earlier.

Young men with tibial diaphyseal fractures are the highest risk group, probably because of their large muscle bulk within a tight fascia. Compartment syndrome occurs in open fractures too; an open wound does not decompress the compartment.`,
        },
        {
          title: 'Clinical diagnosis',
          content: `- **Pain out of proportion to the injury**, increasing despite splintage and rising analgesic requirement. This is the earliest and most useful symptom.
- **Pain on passive stretch** of the muscles in the compartment: for the anterior leg compartment, passive plantar flexion of the toes; for the deep posterior compartment, passive extension of the toes; for the forearm flexors, passive finger extension.
- **Tense, swollen compartment** on palpation, a subjective and unreliable sign alone.
- **Paraesthesia or hypoaesthesia** in the distribution of nerves crossing the compartment, for example the first web space for the deep peroneal nerve.
- **Weakness, pallor and pulselessness** are late signs; waiting for them guarantees a poor outcome.

Pain is absent or unreliable in the unconscious, sedated or ventilated patient, after regional anaesthesia or epidural analgesia, in small children and in patients with nerve injury. Children express it as the "three As": increasing anxiety, agitation and analgesic requirement. These patients need regular documented examination and a low threshold for pressure measurement.`,
        },
        {
          title: 'Pressure measurement',
          content: `Compartment pressure can be measured with a dedicated device or improvised with an arterial line transducer and a needle, flushed with a small volume of saline and zeroed at the level of the compartment. Measure within 5 cm of the fracture, where pressure is highest, and in each compartment at risk.

The **perfusion pressure (delta P)** is more meaningful than the absolute pressure:

**delta P = diastolic blood pressure minus compartment pressure**

A delta P of 30 mmHg or less (McQueen and Court-Brown) is the commonly used threshold for fasciotomy. Use the patient's own diastolic pressure; intraoperative diastolic pressure under anaesthesia is often lower than the patient's usual value and can mislead. Continuous monitoring is used in some centres for high-risk fractures.

Worked example: a ventilated patient with a tibial fracture has a diastolic pressure of 70 mmHg and an anterior compartment pressure of 48 mmHg. Delta P is 22 mmHg, which is below the threshold, so fasciotomy is indicated.

A normal pressure does not override a convincing clinical picture, and a single borderline reading should be repeated, not ignored.`,
        },
        {
          title: 'Emergency management and fasciotomy',
          content: `When compartment syndrome is suspected:

1. Remove or split all circumferential dressings and plaster down to the skin; this alone can lower pressure considerably.
2. Place the limb at heart level: elevation reduces arterial inflow and worsens perfusion.
3. Correct hypotension and give oxygen; avoid hypotension that further lowers perfusion pressure.
4. Re-examine within 30 minutes. If signs persist, proceed to urgent fasciotomy; do not wait for theatre "in the morning".

**Four-compartment fasciotomy of the leg** uses two long incisions:

- **Anterolateral incision**, about 2 cm anterior to the fibular shaft, opening the anterior and lateral compartments on either side of the intermuscular septum while protecting the superficial peroneal nerve.
- **Posteromedial incision**, about 2 cm posterior to the medial border of the tibia, opening the superficial posterior compartment and then detaching soleus from the tibia to release the deep posterior compartment, while protecting the saphenous vein and nerve.

The incisions must be long, since a short skin incision acts as a tourniquet. All necrotic muscle is excised; the wounds are left open and dressed, with re-look at 48–72 hours and delayed primary closure or split-skin grafting later. Forearm fasciotomy uses a curved volar incision from above the elbow to the carpal tunnel, sometimes with a dorsal incision.

Monitor for myoglobinuria and acute kidney injury: maintain good urine output with intravenous fluids, and check potassium and creatinine. A late presentation (several days, with established necrosis and no viable muscle) is a different problem: fasciotomy then mainly opens dead muscle to infection, and senior advice is essential.`,
        },
      ],
    },
    {
      title: 'Definitive Treatment: Reduce, Hold, Move',
      content: `Definitive care follows the classical triad: reduce if necessary, hold until union, and rehabilitate from the start. The choice of method depends on the fracture, the soft tissues, the patient and the resources available. The best treatment is the one that gives a healed, functional limb with the least risk in that hospital.`,
      subsections: [
        {
          title: 'What is an acceptable position?',
          content: `Not every fracture needs reduction. Whether a position is acceptable depends on the bone, the age of the patient and the functional demands.

- **Articular fractures** need anatomical reduction of the joint surface; a step of more than about 2 mm predisposes to post-traumatic arthritis.
- **Diaphyseal fractures of the lower limb** need correct length, alignment and especially rotation. As a guide in an adult tibia, aim for less than about 5–10 degrees of angulation, less than about 10 degrees of rotational malalignment and less than about 1 cm of shortening.
- **The forearm** behaves like a joint: malunion of the radius or ulna restricts pronation and supination, so adult forearm shaft fractures usually need open reduction and internal fixation.
- **The humeral shaft** tolerates a great deal of angulation and shortening because the shoulder compensates; most heal in a functional brace.
- **Children** remodel angulation in the plane of motion near a growing physis, but not rotation, and less so near the end of growth.`,
        },
        {
          title: 'Methods of holding a fracture',
          content: `| Method | Main indications | Advantages | Disadvantages |
|---|---|---|---|
| Sling or functional brace | Clavicle, proximal and shaft of humerus, many stable fractures | Simple, allows movement | Malunion if unstable |
| Plaster cast | Stable distal radius, paediatric forearm, ankle, tibial shaft in selected cases | Cheap, widely available, no surgery | Joint stiffness, cast sores, compartment syndrome, slip of reduction, disuse osteoporosis |
| Skin traction | Children's femoral fractures (gallows traction under about two years), temporary for adults | No pins | Skin injury; limited weight (about 3–5 kg in adults) |
| Skeletal traction (tibial pin, Perkins traction) | Femoral shaft fractures where fixation is unavailable or unsafe | Controls length; allows knee movement in Perkins traction | Weeks in bed, pin site infection, pressure sores, VTE, cost of hospital stay |
| External fixation | Open and contaminated fractures, damage control, pelvic ring, bone transport | Fast, minimal soft tissue damage, allows wound access | Pin site infection, bulky, malunion if left as definitive |
| Intramedullary nail | Femoral and tibial shaft fractures, some humeral | Load sharing, early weight bearing, small incisions | Requires image intensifier (except SIGN-type systems), fat embolism, anterior knee pain |
| Plate and screws | Articular fractures, forearm shafts, metaphyseal fractures | Anatomical reduction, absolute stability | Soft tissue stripping, infection, load bearing implant may break |
| Kirschner wires | Children's fractures (supracondylar), small bones of hand and foot | Simple, percutaneous | Limited strength; pin tract infection |

The general surgeon should know how to apply skeletal traction and a simple external fixator, and should understand the principles of nailing and plating well enough to explain them to patients and to care for them on the ward.`,
        },
        {
          title: 'Indications for operative fixation',
          content: `Common indications for open reduction and internal fixation (ORIF) or nailing include:

- Displaced intra-articular fractures.
- Fractures that cannot be reduced or held by closed means (for example many adult forearm shaft fractures).
- Fractures known to do badly without fixation: displaced intracapsular femoral neck fractures in the young, adult femoral shaft fractures, displaced fractures of the talar neck.
- Polytrauma, to permit nursing, mobilisation and lung care.
- Pathological fractures, to allow pain relief and mobilisation for the remaining life expectancy.
- Vascular injury requiring repair, where the skeleton must be stabilised to protect the repair.
- Failure of conservative treatment (delayed union, nonunion, malunion).

Contraindications or reasons for delay include active infection, poor soft tissue (fracture blisters, swollen "wrinkle-negative" skin), an unstable physiologically deranged patient and an inadequate operating environment. Implants in an unsterile theatre, without image intensification or experienced hands, can turn a manageable fracture into a chronically infected one.`,
        },
        {
          title: 'Damage control orthopaedics',
          content: `In a severely injured patient, long operations to fix every fracture (early total care) can add a "second hit" of blood loss, inflammation and fat embolism that precipitates acute respiratory distress syndrome and multi-organ failure.

**Damage control orthopaedics** applies the same philosophy as damage control laparotomy:

1. Resuscitate and control haemorrhage, including the pelvis (binder, external fixator, packing or angioembolisation).
2. Debride open wounds and stabilise long bones rapidly with external fixators or traction.
3. Restore physiology in intensive care: correct hypothermia, acidosis and coagulopathy (the lethal triad), and guide resuscitation by lactate and base deficit.
4. Convert to definitive fixation when the patient is physiologically stable, usually after several days.

Patients who are "borderline" (for example with chest injury, multiple fractures, persistent lactate elevation, hypothermia or large transfusion needs) benefit most from a damage control approach; a stable patient with an isolated fracture is best served by early definitive fixation. Tranexamic acid 1 g IV over 10 minutes within three hours of injury, then 1 g over eight hours (CRASH-2), is part of the resuscitation of bleeding trauma patients.`,
        },
        {
          title: 'Rehabilitation and follow-up',
          content: `Rehabilitation starts on the day of injury, not when the plaster comes off.

- Move every joint that does not need to be immobilised: fingers in a forearm cast, toes and hip in a leg cast, shoulder in a sling.
- Isometric exercises of muscles within the cast reduce wasting.
- Weight bearing is prescribed explicitly: non weight bearing, touch, partial, or as tolerated, based on the fracture and the fixation.
- Physiotherapy and occupational therapy address stiffness, gait and return to work.
- Plan follow-up radiographs at sensible intervals; repeated films that will not change management waste money.
- Discuss work, driving and, in Nigeria, the financial cost of treatment frankly. Patients who cannot afford implants may leave against advice for a bone setter unless alternatives such as traction or external fixation are offered honestly.`,
        },
      ],
    },
    {
      title: 'Complications of Fractures',
      content: `Complications are best understood by time (immediate, early, late) and by site (local or systemic). A house officer should recognise each early and know its first-line management.

| Timing | Local | Systemic |
|---|---|---|
| Immediate | Vascular injury, nerve injury, skin and visceral injury, haemarthrosis | Haemorrhagic shock |
| Early (days to weeks) | Compartment syndrome, infection, wound breakdown, fracture blisters, plaster sores, loss of reduction | Fat embolism syndrome, VTE, crush syndrome, ARDS, pneumonia, pressure sores, tetanus |
| Late (weeks to years) | Delayed union, nonunion, malunion, AVN, joint stiffness, post-traumatic arthritis, growth disturbance, CRPS, myositis ossificans, chronic osteomyelitis, Volkmann's contracture | Disuse osteoporosis, chronic pain, loss of livelihood |`,
      subsections: [
        {
          title: 'Fat embolism syndrome',
          content: `Fat globules from the marrow of long bone fractures enter the circulation in most patients, but a minority develop the syndrome, typically 24–72 hours after injury. It is commonest after femoral and tibial shaft and pelvic fractures in young adults, and with multiple fractures.

**Gurd and Wilson criteria** (diagnosis requires at least one major and four minor criteria, with fat macroglobulinaemia in the original description):

| Major | Minor |
|---|---|
| Respiratory insufficiency (hypoxaemia, tachypnoea) | Tachycardia |
| Cerebral involvement (confusion, drowsiness) unrelated to head injury | Pyrexia |
| Petechial rash over the axillae, conjunctivae, chest and neck | Retinal changes (fat or haemorrhage) |
| | Jaundice, renal changes |
| | Falling haemoglobin or platelets, raised ESR |

Treatment is supportive: oxygen, ventilatory support if needed, fluid balance and care of the brain. There is no specific drug therapy proven to help; corticosteroid prophylaxis remains controversial and is not standard. Prevention is by early splintage and early stabilisation of long bone fractures, which is one reason why adult femoral shaft fractures are fixed early when the patient is fit.`,
        },
        {
          title: 'Venous thromboembolism',
          content: `Lower limb and pelvic fractures, immobility, surgery, age, obesity, pregnancy and malignancy all raise the risk of deep vein thrombosis and pulmonary embolism. Pulmonary embolism is a leading preventable cause of death after hip and pelvic fractures.

- Assess every admitted fracture patient for VTE and bleeding risk.
- Mechanical prophylaxis: early mobilisation, leg exercises, hydration and compression devices where available (not on the injured limb).
- Pharmacological prophylaxis for most patients with hip, pelvic and major lower limb fractures, for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function and body weight, started when the bleeding risk allows and usually continued for several weeks after hip fracture surgery.
- For lower limb immobilisation in a cast, guidance differs; NICE (NG89) recommends considering prophylaxis after an individual risk assessment rather than giving it routinely.
- Sudden breathlessness, chest pain, collapse or unexplained tachycardia in a fracture patient is pulmonary embolism until proven otherwise.`,
        },
        {
          title: 'Infection and osteomyelitis',
          content: `Infection after an open fracture or internal fixation is a disaster for the patient: prolonged hospital stay, repeated surgery, nonunion and sometimes amputation.

- **Early superficial infection** (cellulitis, pin site infection) responds to antibiotics, wound care and pin site cleaning.
- **Deep infection with an implant**: requires urgent debridement, deep tissue samples for culture, and targeted antibiotics. If the fracture is stable and the implant secure, it is often retained until union and removed later; a loose implant is removed and the fracture stabilised otherwise.
- **Chronic osteomyelitis** presents with sinuses, sequestra and involucrum on radiographs. It requires excision of dead bone (sequestrectomy), dead space management, stability and soft tissue cover, often in stages.

Staphylococcus aureus is the commonest organism, but Gram-negative organisms and multidrug-resistant bacteria are increasingly common in our hospitals, so send deep samples before antibiotics whenever the patient's condition allows.`,
        },
        {
          title: 'Union problems: delayed, non and malunion',
          content: `| Problem | Features | Common causes | Management principles |
|---|---|---|---|
| Delayed union | Fracture still tender and mobile beyond the expected time; callus present but incomplete | High energy, infection, inadequate immobilisation, poor blood supply, smoking | Address the cause; continue protection; consider dynamisation or bone graft |
| Hypertrophic nonunion | Abundant callus ("elephant foot") but persistent gap and movement | Too much movement; biology adequate | Provide stability (nail, compression plate); graft rarely needed |
| Atrophic nonunion | Little or no callus, rounded sclerotic ends | Poor biology: blood supply, stripping, infection | Improve biology: excise ends, bone graft, stable fixation |
| Infected nonunion | Nonunion with sinus or positive cultures | Open fractures, infected implants | Debride, remove dead bone, stabilise, staged reconstruction (for example Ilizarov) |
| Malunion | Healed in angulation, rotation or shortening | Inadequate reduction or holding; traditional bone setting | Accept if function is good; corrective osteotomy if function is poor |

Autologous bone graft from the iliac crest remains the gold standard graft because it provides cells, growth factors and scaffold. Electrical stimulation, ultrasound and growth factors have limited, debated roles and are rarely available.`,
        },
        {
          title: 'Other late complications',
          content: `- **Avascular necrosis**: femoral head after intracapsular neck fracture or hip dislocation, proximal scaphoid, talar body. Presents months later with pain and stiffness; MRI detects it early.
- **Joint stiffness**: from prolonged immobilisation, intra-articular adhesions and capsular contracture. Commonest at the knee, elbow, shoulder and fingers; prevention by early movement is far more effective than cure.
- **Post-traumatic osteoarthritis**: after articular incongruity or malalignment that overloads a joint.
- **Complex regional pain syndrome**: disproportionate pain, swelling, skin and temperature changes and stiffness, classically after distal radius fractures. Early recognition and physiotherapy are key.
- **Myositis ossificans (heterotopic ossification)**: calcification in muscle after elbow injuries and vigorous passive stretching. Avoid forced passive movement of the injured elbow.
- **Volkmann's ischaemic contracture**: the end result of untreated forearm compartment syndrome, classically after supracondylar fracture in children; flexed wrist and fingers that extend only when the wrist is flexed.
- **Growth disturbance** after physeal injury in children.
- **Tendon rupture**: extensor pollicis longus after an undisplaced distal radius fracture.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `Children, older adults, pregnant women and patients with diseased bone are not simply smaller, frailer or busier versions of the young adult. Their fractures differ in mechanism, pattern, treatment and risk.`,
      subsections: [
        {
          title: 'Children',
          content: `- **Different patterns**: greenstick (one cortex breaks, the other bends), torus or buckle (compression of metaphyseal cortex), plastic deformation without a visible fracture line, and physeal injuries classified by Salter–Harris.
- **Rapid healing and remodelling**: angular deformity near a growing physis in the plane of joint motion remodels; rotational deformity and deformity in the middle of the shaft remodel poorly. Most children's fractures are treated non-operatively.
- **Supracondylar humeral fracture**: the commonest elbow fracture needing surgery in children. Check the radial pulse, hand perfusion and the anterior interosseous, median, radial and ulnar nerves. A pink pulseless hand needs urgent reduction and senior review; a white pulseless hand is an emergency. Never apply a tight flexion cast to a swollen elbow.
- **Femoral shaft**: gallows traction in children under about two years and under about 12–15 kg, hip spica or traction in young children, and flexible nails in older children where available.
- **Non-accidental injury**: suspect it when the history is inconsistent or changing, when there is delay in presentation, with fractures in non-mobile infants, multiple fractures of different ages, posterior rib fractures and metaphyseal corner fractures. Admit for safety, examine fully, document carefully, and follow the hospital's safeguarding pathway. The toddler's fracture (an undisplaced spiral fracture of the distal tibia in a walking child) is the main innocent spiral fracture.
- **Dosing** of all drugs is weight based; record the weight in kilograms.`,
        },
        {
          title: 'Older adults and fragility fractures',
          content: `Fragility fractures of the hip, wrist, proximal humerus and vertebrae are a growing problem in Nigeria as life expectancy rises, and hip fracture carries a high mortality in the year after injury worldwide.

- **Hip fracture** is a medical as well as surgical emergency. Treat pain early with a fascia iliaca block and paracetamol, correct dehydration and electrolytes, look for the cause of the fall, screen for delirium and pressure damage, and aim for surgery on the day of or the day after admission when the patient is fit.
- Displaced intracapsular fractures are usually treated by hemiarthroplasty or total hip replacement because of the risk of AVN and nonunion; extracapsular fractures are fixed with a sliding hip screw or nail. Non-operative "bed rest and traction" leads to pressure sores, pneumonia, VTE and death, and is reserved for those too unwell for any surgery.
- Allow full weight bearing after surgery whenever possible; older people cannot manage partial weight bearing.
- Multidisciplinary orthogeriatric care and falls assessment improve outcomes.
- After every fragility fracture, assess and treat osteoporosis: calcium and vitamin D, and an antiresorptive such as a bisphosphonate where appropriate. A fragility fracture is the strongest predictor of the next one.`,
        },
        {
          title: 'Pregnancy',
          content: `- **Two patients**: the best care for the fetus is resuscitation of the mother. After about 20 weeks, tilt the patient to the left or displace the uterus manually to relieve aortocaval compression.
- **Imaging**: do not withhold necessary radiographs or CT; collimate tightly and use the lowest dose that answers the question. The fetal dose from limb radiographs is negligible. Routine lead shielding of the abdomen is no longer recommended by several radiation protection bodies, so follow your department's current practice.
- **Pelvic fractures** in late pregnancy can injure the fetus and cause placental abruption; involve the obstetric team early and monitor the fetus.
- **Drugs**: paracetamol and opioids in standard doses are acceptable; avoid NSAIDs particularly in the third trimester. Low molecular weight heparin is the anticoagulant of choice for VTE prophylaxis; warfarin is avoided.
- **Rhesus D negative** women with abdominal or pelvic trauma need anti-D immunoglobulin in line with obstetric guidance.
- Operative fixation is not contraindicated by pregnancy when it is indicated; anaesthetic planning is shared with the obstetrician.`,
        },
        {
          title: 'Pathological fractures',
          content: `Suspect a pathological fracture when the force was trivial, the patient had pain in the bone before the fracture, there is a known malignancy, or the radiograph shows a lytic or sclerotic lesion, cortical destruction or periosteal reaction.

| Cause | Examples |
|---|---|
| Generalised bone disease | Osteoporosis, osteomalacia and rickets, hyperparathyroidism, renal osteodystrophy, Paget's disease, osteogenesis imperfecta |
| Metastatic disease | Breast, prostate, lung, kidney and thyroid primaries; myeloma |
| Primary bone tumours | Osteosarcoma, Ewing's sarcoma, giant cell tumour, bone cysts |
| Infection | Chronic osteomyelitis, tuberculosis |
| Haemoglobinopathy | Sickle cell disease with bone infarcts and osteomyelitis |

A solitary lytic lesion in a patient without a known primary must not be fixed with an intramedullary nail until it has been staged and, if necessary, biopsied, because a primary sarcoma treated as a metastasis can lose the patient the chance of limb salvage or cure. Impending pathological fractures of the femur (Mirels' scoring helps) may be fixed prophylactically.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `The principles of fracture care do not change when resources are limited, but the methods do. Excellent results are possible with plaster, traction and external fixation applied carefully, and poor results are common with implants used in unsafe conditions.`,
      subsections: [
        {
          title: 'Traditional bone setters',
          content: `Traditional bone setters are trusted, accessible and affordable, and they treat a large share of fractures in Nigeria. Many patients use them before, after or alongside hospital care. Well-documented complications seen at our hospitals include:

- Limb gangrene and amputation from tight bamboo or wooden splints applied over a swelling limb, effectively an iatrogenic compartment syndrome.
- Infection of open fractures treated with herbal pastes and without debridement, progressing to chronic osteomyelitis.
- Malunion, nonunion and joint stiffness from inadequate reduction and prolonged immobilisation.
- Missed dislocations, particularly of the hip, elbow and shoulder.
- Tetanus.

The surgeon's response should be respectful, not contemptuous. Explain diagnosis, options and costs clearly; offer affordable alternatives such as traction or plaster when implants are not possible; and support community education. Some Nigerian programmes have trained bone setters to recognise danger signs and refer early.`,
        },
        {
          title: 'Doing more with less',
          content: `- **Traction**: skeletal traction through a tibial or calcaneal pin, Perkins or balanced traction, can treat femoral and some tibial fractures to union with acceptable results, at the cost of a long hospital stay. Learn to insert a Steinmann pin safely (tibial pin about 2.5 cm below and behind the tibial tuberosity, inserted from lateral to medial to protect the common peroneal nerve).
- **Plaster** applied and moulded well, checked frequently and wedged when needed, treats many closed tibial and forearm fractures, especially in children.
- **External fixation** with simple frames allows wound care in open fractures without implants inside a contaminated wound.
- **Intramedullary nailing without image intensification** is possible with systems designed for low-resource settings (the SIGN nail is the best known in Africa), but requires training and a sterile theatre.
- **Infection prevention** in theatre (strict asepsis, dedicated clean lists, minimal traffic, even without laminar flow) matters more for implant surgery than any antibiotic.
- **Referral**: know which injuries must be transferred (complex articular, pelvic and acetabular fractures, spinal fractures with neurology, IIIB and IIIC injuries) and how to stabilise the patient for the journey: splinted, catheterised if necessary, with antibiotics given, a written summary, images and a call to the receiving team.`,
        },
        {
          title: 'Late presentation and neglected injuries',
          content: `Patients often arrive days to weeks after injury, sometimes with established complications.

- An **old open fracture** is no longer a fresh wound to be closed; it is an infected wound to be debrided, drained, stabilised and covered, with cultures guiding antibiotics.
- An **unreduced dislocation** of a few weeks may still reduce closed under anaesthesia; older dislocations often need open reduction and carry a poorer prognosis.
- A **malunited fracture** is assessed on function rather than appearance; many are best accepted, while those causing disabling deformity need corrective osteotomy.
- A **gangrenous limb** after tight splintage needs resuscitation, treatment of sepsis and amputation at a viable level, with attention to renal function, tetanus and nutrition.
- **Malnutrition** and anaemia are common in neglected cases and must be corrected to allow healing.`,
        },
      ],
    },
    {
      title: 'Prognosis and Putting It All Together',
      content: `Most closed, low-energy fractures in healthy people heal well with simple treatment. Outcomes worsen with high energy, open injury, soft tissue loss, vascular injury, infection, comorbidity, older age, smoking, delay and inappropriate treatment. Social factors (cost, distance from hospital, occupation and support at home) strongly influence whether a patient completes treatment.

A practical algorithm for the house officer seeing any fracture:

1. Is the patient safe? Primary survey and resuscitation; consider pelvic binder, traction splint and tranexamic acid in the bleeding patient.
2. Is the limb safe? Check and document neurovascular status; reduce gross deformity; treat absent pulses as an emergency.
3. Is the fracture open? Antibiotics within the hour, tetanus cover, photograph, dressing, splint, theatre.
4. Could there be compartment syndrome? Look for pain out of proportion and pain on passive stretch; split dressings; measure if unsure; fasciotomy without delay.
5. Is it a pathological or fragility fracture? Investigate the bone and the fall.
6. Describe the fracture precisely, splint it, give analgesia and elevate.
7. Decide: treat, admit, or refer, and record the plan, including VTE prophylaxis and follow-up.
8. Explain to the patient and family in plain language, including expected recovery time and cost.

**Prognosis by healing time and function** should be discussed honestly: a tibial shaft fracture may take four to six months to unite, and return to heavy manual work may take longer still. Patients who understand this are more likely to stay in care.`,
    },
  ],
  keyPoints: [
    'Every fracture is a soft tissue injury; the soft tissues and the blood supply, not the bone alone, determine the outcome.',
    'Assess fracture patients within ATLS: pelvic and femoral fractures can cause life-threatening haemorrhage and belong in the primary survey.',
    'Describe a fracture systematically: bone, segment, open or closed, articular involvement, pattern, and displacement of the distal fragment (translation, angulation, rotation, length).',
    'Secondary healing through callus follows relative stability; primary healing without callus follows anatomical reduction with absolute stability.',
    'Document a full neurovascular examination before and after every splint or manipulation.',
    'Any wound near a fracture is an open fracture until proven otherwise: antibiotics within one hour, tetanus prophylaxis, photograph, sterile dressing, splint and timely debridement in theatre.',
    'The Gustilo–Anderson grade is assigned after debridement; IIIB needs flap cover and IIIC has an arterial injury requiring repair.',
    'Acute compartment syndrome is a clinical diagnosis: pain out of proportion and pain on passive stretch are early, pulses are usually present, and fasciotomy must not be delayed.',
    'A delta P (diastolic pressure minus compartment pressure) of 30 mmHg or less supports the diagnosis of compartment syndrome.',
    'Damage control orthopaedics (temporary external fixation, then definitive surgery when stable) protects the physiologically borderline polytrauma patient.',
    'Fat embolism syndrome typically appears 24–72 hours after long bone fracture with hypoxaemia, confusion and petechiae; early stabilisation helps prevent it.',
    'In children, think of physeal injury, check the elbow neurovascularly after supracondylar fracture, and consider non-accidental injury when the story does not fit.',
    'After every fragility fracture, assess the fall and treat osteoporosis; hip fracture surgery should be early.',
    'In resource-limited settings, well-applied traction, plaster and external fixation give good results; unsafe implant surgery and tight splintage cause serious harm.',
  ],
  examTips: [
    'When describing an X-ray in the examination, follow a fixed order (patient, views, bone, segment, pattern, displacement of the distal fragment, joint involvement, soft tissues) and finish with whether it is open and the neurovascular status.',
    'Be ready to draw and explain the phases of fracture healing and contrast primary with secondary healing; examiners often ask why a plated fracture shows no callus.',
    'Know the Gustilo–Anderson table cold, including that grading is final only after debridement and that farm, segmental and gunshot injuries are type III regardless of wound size.',
    'Compartment syndrome questions usually test that pulses are present, that passive stretch pain is early, the delta P calculation, and that the first action is to split the cast down to the skin.',
    'For classification questions, remember SALTR for Salter–Harris and that AO/OTA codes read bone, segment, then type A, B or C rising in severity.',
    'In vivas on open fractures, examiners like to hear about antibiotic timing, tetanus, photographs, avoiding wound exploration in the emergency room and early plastic surgery involvement.',
    'Link nerve injuries to fractures: radial nerve with humeral shaft, axillary with shoulder dislocation, common peroneal with fibular neck and knee dislocation, sciatic with posterior hip dislocation.',
  ],
  clinicalPearls: [
    'Pain that keeps rising after a fracture has been splinted is compartment syndrome until proven otherwise; more morphine is not the answer.',
    'A small puncture wound near a tibial fracture is often where a sharp bone end came through and went back; treat it as an open fracture.',
    'Photograph an open fracture wound once and cover it; every uncovering in a busy emergency room adds contamination.',
    'A pulseless limb after a fracture or dislocation often regains its pulse after gentle realignment; if it does not, call the vascular surgeon immediately.',
    'In the elderly patient who "just fell", look for the cause of the fall: syncope, stroke, sepsis and arrhythmia kill more patients than the fracture.',
    'A normal radiograph does not exclude a fracture of the scaphoid or femoral neck when the clinical signs are present; immobilise and re-image or obtain MRI.',
    'When a plaster is tight, split it and the padding down to the skin along its full length; splitting the plaster alone leaves a constricting layer.',
    'Elevating a limb with suspected compartment syndrome above the heart lowers arterial pressure in the compartment and worsens perfusion; keep it at heart level.',
    'A lytic lesion at a fracture site in a patient with no known cancer needs staging and biopsy before any nail is passed.',
  ],
  commonMistakes: [
    'Concentrating on an obvious deformed limb and missing pelvic, abdominal or chest bleeding in the primary survey.',
    'Failing to document the neurovascular status before manipulation, so that a later deficit cannot be attributed.',
    'Delaying antibiotics in an open fracture while waiting for theatre, imaging or a senior review.',
    'Closing an open fracture wound in the emergency room or packing it with antiseptic-soaked gauze.',
    'Waiting for pulselessness or paralysis before diagnosing compartment syndrome, or being reassured by a palpable pulse.',
    'Applying a complete plaster cast over a fresh swollen fracture and sending the patient home without instructions.',
    'Requesting only one radiographic view, or omitting the joint above and below a shaft fracture.',
    'Treating a hip fracture in an older adult with prolonged bed rest and traction instead of early surgery and mobilisation.',
    'Ignoring the bone setter history and failing to examine for skin necrosis, infection or missed dislocation under traditional splints.',
  ],
  references: [
    'Blom A, Warwick D, Whitehouse M, editors. Apley and Solomon\'s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2017.',
    'Tornetta P III, Ricci WM, Ostrum RF, McQueen MM, McKee MD, Court-Brown CM, editors. Rockwood and Green\'s Fractures in Adults. 9th ed. Philadelphia: Wolters Kluwer; 2019.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.',
    'Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.',
    'Meinberg EG, Agel J, Roberts CS, Karam MD, Kellam JF. Fracture and Dislocation Classification Compendium 2018. J Orthop Trauma. 2018;32 Suppl 1:S1–S170.',
    'British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. British Orthopaedic Association; 2017.',
    'British Orthopaedic Association, British Association of Plastic, Reconstructive and Aesthetic Surgeons. Standards for the Management of Open Fractures of the Lower Limb. London: Royal Society of Medicine Press; 2009.',
    'Hoff WS, Bonadies JA, Cachecho R, Dorlac WC. East Practice Management Guidelines Work Group: update to practice management guidelines for prophylactic antibiotic use in open fractures. J Trauma. 2011;70(3):751–754.',
    'Gurd AR, Wilson RI. The fat embolism syndrome. J Bone Joint Surg Br. 1974;56(3):408–416.',
    'GBD 2019 Fracture Collaborators. Global, regional, and national burden of bone fractures in 204 countries and territories, 1990–2019: a systematic analysis from the Global Burden of Disease Study 2019. Lancet Healthy Longev. 2021;2(9):e580–e592.',
    'National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism. NICE guideline NG89. London: NICE; 2018.',
    'National Institute for Health and Care Excellence. Hip fracture: management. Clinical guideline CG124. London: NICE; 2011 (updated).',
    'Hauser CJ, Adams CA Jr, Eachempati SR, et al. Surgical Infection Society guideline: prophylactic antibiotic use in open fractures: an evidence-based guideline. Surg Infect. 2006;7(4):379–405.',
    'FLOW Investigators. A trial of wound irrigation in the initial management of open fracture wounds. N Engl J Med. 2015;373(27):2629–2641.',
    'McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures: the pressure threshold for decompression. J Bone Joint Surg Br. 1996;78(1):99–104.',
    'Salter RB, Harris WR. Injuries involving the epiphyseal plate. J Bone Joint Surg Am. 1963;45(3):587–622.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'National Institute for Health and Care Excellence. Fractures (complex): assessment and management. NICE guideline NG37. London: NICE; 2016.',
    'Onuminya JE. The role of the traditional bonesetter in primary fracture care in Nigeria. S Afr Med J. 2004;94(8):652–658.',
    'Mock C, Lormand JD, Goosen J, Joshipura M, Peden M. Guidelines for Essential Trauma Care. Geneva: World Health Organization; 2004.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 28-year-old motorcyclist has an open fracture of the left tibial shaft. After debridement the wound is 14 cm long, the periosteum is stripped from 6 cm of the tibia, and the bone cannot be covered by local tissue. Distal pulses are normal. What is the Gustilo–Anderson type?',
      options: ['Type I', 'Type II', 'Type IIIA', 'Type IIIB', 'Type IIIC'],
      correctAnswer: 3,
      explanation: 'Type IIIB describes extensive soft tissue injury with periosteal stripping and bone exposure that cannot be covered by local tissue, so flap cover is needed. Type IIIA has a high-energy injury but adequate local tissue to cover bone. Type IIIC requires an arterial injury needing repair, which is excluded here by normal distal pulses. Types I and II have smaller wounds and less soft tissue damage. The grade is assigned after debridement, when the true extent of injury is visible.',
    },
    {
      id: 'q2',
      question: 'A 22-year-old man had a closed tibial shaft fracture placed in an above-knee backslab six hours ago. He now has severe pain despite two doses of intravenous morphine, and passive plantar flexion of his toes is very painful. The dorsalis pedis pulse is palpable. What is the most appropriate immediate action?',
      options: ['Release all bandages and padding to the skin and reassess urgently for fasciotomy', 'Give a further dose of morphine and review in the morning', 'Elevate the limb on three pillows above heart level', 'Request a Doppler ultrasound of the leg arteries', 'Reassure him because the palpable pulse excludes compartment syndrome'],
      correctAnswer: 0,
      explanation: 'Escalating pain and pain on passive stretch after a tibial fracture strongly suggest compartment syndrome. The first step is to release all circumferential dressings down to the skin, keep the limb at heart level, and proceed to fasciotomy if signs persist. A palpable pulse does not exclude the diagnosis because arterial flow continues until very late. Elevation above the heart reduces perfusion pressure. More morphine masks the problem, and arterial Doppler studies are irrelevant to the diagnosis.',
    },
    {
      id: 'q3',
      question: 'A ventilated polytrauma patient has a closed tibial fracture. His blood pressure is 110/66 mmHg, and the anterior compartment pressure, measured close to the fracture, is 40 mmHg. Clinical examination is impossible. Which interpretation is correct?',
      options: ['The absolute pressure is below 45 mmHg, so no action is needed', 'The delta P is 70 mmHg, which is safe', 'The delta P is 26 mmHg, which supports urgent fasciotomy', 'Using the mean arterial pressure, the delta P is about 41 mmHg, which is safe', 'Measurements cannot be interpreted in ventilated patients'],
      correctAnswer: 2,
      explanation: 'Delta P is the diastolic pressure minus the compartment pressure: 66 minus 40 equals 26 mmHg. A delta P of 30 mmHg or less supports the diagnosis of compartment syndrome and, in an unexaminable patient, is an indication for urgent fasciotomy. Using the mean or systolic pressure gives misleadingly reassuring values of about 41 or 70. Relying on an absolute threshold ignores the patient\'s perfusion pressure. Pressure measurement is most valuable exactly when the patient cannot be examined.',
    },
    {
      id: 'q4',
      question: 'A 35-year-old farmer arrives two hours after his leg was crushed by a tractor in a field. He has an open tibial fracture with a 4 cm wound contaminated by soil and manure. He has no drug allergies. Which antibiotic plan is most appropriate under EAST-style guidance?',
      options: ['Oral amoxicillin after debridement', 'Cefazolin alone for 24 hours', 'No antibiotics until wound cultures return', 'Topical antibiotic powder in the wound only', 'Cefazolin with gentamicin, plus high-dose penicillin for clostridial cover'],
      correctAnswer: 4,
      explanation: 'Farmyard contamination makes this a type III injury regardless of wound size, so a first-generation cephalosporin plus an aminoglycoside is recommended under EAST guidance, with penicillin added for clostridial cover against gas gangrene. Cefazolin alone suits types I and II. Waiting for cultures delays the most effective measure against infection. Oral or topical antibiotics alone are inadequate for a contaminated open fracture. Local policy may substitute agents, but the first dose must be given immediately.',
    },
    {
      id: 'q5',
      question: 'A 30-year-old man has a displaced transverse fracture of the midshaft of the humerus after a fall. He cannot extend his wrist or fingers and has reduced sensation over the dorsum of the first web space. Which structure is most likely injured?',
      options: ['Axillary nerve', 'Radial nerve', 'Median nerve', 'Ulnar nerve', 'Musculocutaneous nerve'],
      correctAnswer: 1,
      explanation: 'The radial nerve lies in the spiral groove of the humerus and is the nerve most at risk in shaft fractures, producing wrist drop and sensory loss over the first dorsal web space. Axillary nerve injury follows shoulder dislocation or proximal humeral fracture and affects the deltoid. Median and ulnar nerve injuries affect hand intrinsic function and palmar sensation. The musculocutaneous nerve supplies elbow flexors. Most radial nerve palsies with closed shaft fractures are neurapraxias that recover.',
    },
    {
      id: 'q6',
      question: 'Eight weeks after compression plating of a simple transverse forearm fracture, the radiograph shows the fracture line fading with no visible callus. The patient is pain-free and the plate is intact. What is the best interpretation?',
      options: ['Atrophic nonunion requiring bone grafting', 'Deep infection preventing callus formation', 'Normal primary bone healing under absolute stability', 'Hypertrophic nonunion due to excessive movement', 'Implant failure requiring revision'],
      correctAnswer: 2,
      explanation: 'Anatomical reduction and compression plating provide absolute stability, so bone heals directly by osteonal remodelling across the fracture without external callus. A fading fracture line in a pain-free patient with an intact implant is expected. Atrophic nonunion would show persistent gap, rounded sclerotic ends and symptoms beyond the expected time. Hypertrophic nonunion shows abundant callus with a persistent gap. Infection would cause pain, wound signs or loosening, and implant failure shows a broken or displaced plate.',
    },
    {
      id: 'q7',
      question: 'A 9-year-old boy fell onto his outstretched hand. A radiograph of the distal radius shows a fracture line running through the physis and exiting through a triangular fragment of the metaphysis. The joint surface is intact. How is this classified?',
      options: ['Salter–Harris type II', 'Salter–Harris type I', 'Salter–Harris type III', 'Salter–Harris type IV', 'Salter–Harris type V'],
      correctAnswer: 0,
      explanation: 'A fracture through the physis that exits through the metaphysis, leaving a metaphyseal (Thurston Holland) fragment, is Salter–Harris type II, the commonest type, which usually responds to closed reduction. Type I passes only through the physis. Type III exits through the epiphysis into the joint, and type IV crosses metaphysis, physis and epiphysis; both involve the articular surface. Type V is a crush injury, often recognised only when growth disturbance appears later.',
    },
    {
      id: 'q8',
      question: 'A 25-year-old man with bilateral femoral shaft fractures from a road crash becomes confused and breathless 36 hours after admission. His oxygen saturation is 86% on air, and he has petechiae in the axillae and conjunctivae. A CT scan of his head is normal. What is the most likely diagnosis?',
      options: ['Pulmonary embolism from a deep vein thrombosis', 'Hospital-acquired pneumonia', 'Delayed intracranial haemorrhage', 'Opioid toxicity', 'Fat embolism syndrome'],
      correctAnswer: 4,
      explanation: 'Fat embolism syndrome typically appears 24–72 hours after long bone fractures in young adults, with the triad of hypoxaemia, cerebral dysfunction and a petechial rash over the axillae, chest and conjunctivae. Pulmonary embolism can cause hypoxaemia but not petechiae, and usually occurs later. Pneumonia would usually cause fever and focal chest signs without petechiae. A normal head CT makes haemorrhage unlikely. Opioid toxicity causes a low respiratory rate and pinpoint pupils, not a rash.',
    },
    {
      id: 'q9',
      question: 'A 40-year-old woman has a deformed, swollen right thigh after a car crash. Her pulse is 128 per minute and blood pressure 88/60 mmHg. Chest and pelvic radiographs and eFAST are normal. What is the most appropriate step for the limb during resuscitation?',
      options: ['Immediate open reduction and plating of the femur', 'Apply a traction splint after checking the pelvis, hip and knee on that side', 'Request CT angiography before any intervention', 'Apply a below-knee backslab', 'Leave the limb unsplinted until orthopaedic review'],
      correctAnswer: 1,
      explanation: 'A closed femoral shaft fracture can lose 1–1.5 L of blood. Restoring length with a traction splint reduces bleeding, pain and fat embolism risk, so it is part of circulatory resuscitation, provided there is no associated pelvic, hip or knee injury on that side. Immediate plating in a shocked patient is a damage control error. CT angiography is not required in the absence of signs of arterial injury. A below-knee slab does not control the femur, and leaving it unsplinted increases bleeding.',
    },
    {
      id: 'q10',
      question: 'An 80-year-old woman fell at home and cannot bear weight. Her right leg is shortened and externally rotated. A radiograph shows a displaced intracapsular fracture of the femoral neck. She is otherwise well. What is the most appropriate definitive management?',
      options: ['Bed rest with skin traction for 8 weeks', 'Internal fixation with cannulated screws', 'Hip spica cast', 'Hemiarthroplasty or total hip replacement as soon as she is fit', 'Discharge with crutches and analgesia'],
      correctAnswer: 3,
      explanation: 'A displaced intracapsular femoral neck fracture in an older adult has a high risk of avascular necrosis and nonunion because the retrograde blood supply to the head is disrupted, so replacement arthroplasty is preferred, ideally within a day of admission. Screw fixation is reserved for undisplaced fractures or young patients. Bed rest and traction cause pressure sores, pneumonia, VTE and death. A spica cast is a paediatric method, and discharge without treatment is unsafe.',
    },
    {
      id: 'q11',
      question: 'A house officer applies a below-elbow backslab to a reduced distal radius fracture. Which instruction is most important to give the patient before discharge?',
      options: ['Keep the fingers still to protect the reduction', 'Return immediately if pain increases, fingers become numb, swollen, cold or discoloured', 'Remove the slab at home after one week', 'Wet the plaster daily to keep it from cracking', 'Sleep with the arm hanging down beside the bed'],
      correctAnswer: 1,
      explanation: 'Increasing pain, numbness, swelling or colour change are warning signs of a tight plaster or compartment syndrome and require immediate return, so this is the most important instruction. Fingers should be moved actively, not kept still, to prevent stiffness and reduce swelling. Patients must not remove the slab themselves. Wetting plaster weakens it. The arm should be elevated, not dependent, to limit swelling. Written cast instructions should be given in addition to verbal ones.',
    },
    {
      id: 'q12',
      question: 'A 6-year-old girl has a displaced supracondylar fracture of the humerus. Her hand is pink and warm with capillary refill of 2 seconds, but the radial pulse is not palpable. She cannot make an OK sign with her thumb and index finger. What is the most appropriate management?',
      options: ['Apply a collar and cuff and review in fracture clinic', 'Flex the elbow fully in a cast to stabilise the fracture', 'Arrange elective surgery on the next operating list', 'Urgent closed reduction and pinning with close vascular monitoring and senior review', 'Prescribe a nerve conduction study before treatment'],
      correctAnswer: 3,
      explanation: 'A displaced supracondylar fracture with an absent pulse and anterior interosseous nerve deficit needs urgent reduction and stabilisation, usually with percutaneous wires, followed by close neurovascular monitoring and exploration if perfusion fails. A pink hand indicates collateral flow but does not make the injury safe. Full flexion in a cast on a swollen elbow risks compartment syndrome and Volkmann\'s contracture. Delaying to an elective list or for nerve studies wastes time, and a collar and cuff leaves a displaced fracture unreduced.',
    },
    {
      id: 'q13',
      question: 'A 32-year-old man arrives one hour after an open tibial fracture from a motorcycle crash. He is haemodynamically stable. Which emergency room action is most appropriate?',
      options: ['Photograph the wound, apply a saline-moistened sterile dressing and splint the limb', 'Explore the wound with a finger to assess bone contamination', 'Close the wound primarily to prevent infection', 'Pack the wound with povidone-iodine soaked gauze', 'Irrigate the wound with several litres of saline in the cubicle'],
      correctAnswer: 0,
      explanation: 'In the emergency room, gross contamination is removed by hand, the wound is photographed, covered with a sterile moist dressing and the limb is realigned and splinted, together with antibiotics and tetanus cover. Probing the wound introduces bacteria and causes bleeding. Primary closure before debridement traps contamination. Antiseptic-soaked packs damage tissue and are not recommended. Formal irrigation belongs in theatre with debridement under anaesthesia, not in a cubicle, where it adds little and delays definitive care.',
    },
    {
      id: 'q14',
      question: 'A 45-year-old woman with a known breast cancer treated five years ago presents with pain in the left thigh for six weeks, then a fracture of the femoral shaft while turning in bed. The radiograph shows a lytic lesion at the fracture site. What is the most appropriate next step?',
      options: ['Immediate intramedullary nailing without further tests', 'Above-knee amputation', 'Stage the disease and confirm the diagnosis before definitive fixation', 'Skin traction for 12 weeks', 'Discharge with analgesia and oncology follow-up'],
      correctAnswer: 2,
      explanation: 'Trivial trauma, preceding pain and a lytic lesion indicate a pathological fracture. Even with a history of cancer, staging (blood tests, imaging of the chest, abdomen and other bones) and confirmation of the diagnosis, by biopsy if necessary, should precede definitive fixation, because a primary bone sarcoma treated as a metastasis can lose the chance of cure. Once metastasis is confirmed, stabilisation allows mobilisation. Amputation is not first-line, prolonged traction will not heal it, and discharge is unsafe.',
    },
    {
      id: 'q15',
      question: 'A 26-year-old man has multiple injuries: a femoral shaft fracture, a tibial shaft fracture, bilateral rib fractures with a lung contusion, a temperature of 34.8 °C and a persistently raised lactate despite transfusion of six units. What is the most appropriate strategy for his long bone fractures?',
      options: ['Early total care with reamed nailing of both fractures today', 'Skin traction only, with no surgery for six weeks', 'Open reduction and plating of both fractures in one sitting', 'Immediate above-knee amputation', 'Rapid external fixation, resuscitation in intensive care, then definitive fixation when stable'],
      correctAnswer: 4,
      explanation: 'This physiologically borderline patient with chest injury, hypothermia and ongoing lactic acidosis is at high risk of a second hit, ARDS and multi-organ failure from prolonged surgery. Damage control orthopaedics stabilises the fractures quickly with external fixators, allows physiological correction in intensive care, and converts to definitive fixation later. Early total care suits stable patients. Plating both fractures prolongs surgery and blood loss. Skin traction cannot control adult long bones, and amputation is not indicated.',
    },
    {
      id: 'q16',
      question: 'A 20-year-old man had a closed tibial fracture treated with a plaster cast. At 7 months, the fracture is still mobile and tender. Radiographs show abundant callus flaring around the bone ends but a persistent fracture line. What is the most appropriate treatment?',
      options: ['Rigid stabilisation, for example intramedullary nailing', 'Excision of the bone ends and bone grafting alone', 'A further 3 months in a cast', 'Long-term oral antibiotics', 'Below-knee amputation'],
      correctAnswer: 0,
      explanation: 'Abundant callus with a persistent gap is a hypertrophic nonunion: the biology is good but the fracture has moved too much. The treatment is to provide stability, for example by reamed intramedullary nailing or compression plating; bone grafting is usually unnecessary. Excision and grafting are needed for atrophic nonunion with poor biology. A further period in plaster has already failed. Antibiotics are indicated only if infection is proven, and amputation is not appropriate for a treatable nonunion.',
    },
    {
      id: 'q17',
      question: 'A 38-year-old woman has an open forearm fracture. Her only known tetanus vaccine dose was 15 years ago and she cannot say whether she ever completed a primary course. The wound is heavily contaminated with soil. What is the most appropriate tetanus prophylaxis?',
      options: ['No prophylaxis is needed', 'Tetanus immunoglobulin alone', 'Oral metronidazole alone', 'Tetanus toxoid vaccine alone, to be given at the fracture clinic', 'Tetanus toxoid-containing vaccine now plus human tetanus immunoglobulin at a separate site'],
      correctAnswer: 4,
      explanation: 'An uncertain primary course and a last dose 15 years ago, combined with a heavily contaminated tetanus-prone wound, call for immediate tetanus toxoid-containing vaccine and human tetanus immunoglobulin at a different site, followed by thorough debridement. Immunoglobulin alone gives only short-term passive protection without stimulating immunity. Delaying the vaccine to a clinic visit leaves her unprotected. Metronidazole may help eradicate Clostridium tetani but does not replace immunisation. No prophylaxis is unsafe given her history and wound.',
    },
    {
      id: 'q18',
      question: 'A 9-month-old child who is not yet walking is brought with a swollen thigh. The parents say he rolled off a sofa. Radiographs show a spiral femoral fracture and healing fractures of two posterior ribs. What is the most appropriate course of action?',
      options: ['Apply gallows traction and discharge when comfortable', 'Admit the child, treat the fracture, examine fully and start the safeguarding process', 'Reassure the parents that toddlers often break bones', 'Discharge with analgesia and outpatient follow-up', 'Request a vitamin D level before any further action'],
      correctAnswer: 1,
      explanation: 'A femoral fracture in a child who is not yet walking, a history inconsistent with the injury and posterior rib fractures of a different age strongly suggest non-accidental injury. The child should be admitted for safety, the fracture treated, a full examination and documentation performed, and the hospital safeguarding pathway activated. Discharging the child or reassuring the parents risks further harm. Metabolic bone disease may be considered in the work-up, but it must not delay protection of the child.',
    },
    {
      id: 'q19',
      question: 'A 27-year-old man was treated by a traditional bone setter for a closed forearm fracture four days ago. Tight wooden splints were tied around the forearm. He now has a cold, dusky, insensate hand with blistered, foul-smelling skin. What is the most important first step?',
      options: ['Reapply the splints more loosely and observe', 'Immediate open reduction and plating of the fracture', 'Apply a new above-elbow plaster cast', 'Remove the splints, resuscitate and assess limb viability urgently', 'Oral antibiotics and outpatient review'],
      correctAnswer: 3,
      explanation: 'Tight circumferential splints have produced ischaemia and probable gangrene, effectively an iatrogenic compartment syndrome. The first step is to remove all splints, resuscitate the patient, give analgesia and antibiotics, check renal function, and urgently assess the viability of the limb; amputation at a viable level may be needed. Internal fixation in a dead or infected limb is inappropriate. Reapplying splints or applying a plaster ignores the ischaemia, and outpatient care is unsafe.',
    },
    {
      id: 'q20',
      question: 'A 50-year-old man has a closed, displaced fracture of the tibial plateau with a 6 mm step in the articular surface. Which management principle is most appropriate?',
      options: ['Accept the position because the knee tolerates incongruity', 'Treat in a long-leg cast for 12 weeks', 'Anatomical reduction of the joint surface with stable fixation after CT planning', 'Skeletal traction through the calcaneus until union', 'Early arthroscopic washout only'],
      correctAnswer: 2,
      explanation: 'Displaced intra-articular fractures need anatomical restoration of the joint surface and stable fixation to allow early movement; a step of more than about 2 mm predisposes to post-traumatic osteoarthritis. CT clarifies the fragments for planning. Accepting a 6 mm step will lead to arthritis and instability. Prolonged casting causes stiffness and does not reduce depressed fragments. Traction may serve as a temporising measure but cannot reduce an impacted articular depression. Washout alone does not address the fracture.',
    },
    {
      id: 'q21',
      question: 'Thirty minutes after applying a long-leg cast for a tibial fracture, a house officer is called because the patient\'s pain is worsening. The toes are swollen and passive extension of the toes is painful. What should be done first?',
      options: ['Split the plaster only, leaving the padding intact', 'Raise the leg as high as possible on pillows', 'Give intramuscular pethidine and reassess in four hours', 'Order a repeat radiograph before touching the cast', 'Split the plaster and all padding down to the skin along its full length'],
      correctAnswer: 4,
      explanation: 'Worsening pain and pain on passive stretch in a fresh cast suggest a tight cast or early compartment syndrome. The plaster and all underlying padding must be split down to the skin along their entire length, because padding alone can constrict. The limb is kept at heart level, and if symptoms persist the patient needs urgent assessment for fasciotomy. Splitting the plaster alone may leave constriction. High elevation worsens perfusion. Delaying for analgesia or radiographs risks irreversible muscle damage.',
    },
    {
      id: 'q22',
      question: 'A 24-year-old man has a closed femoral shaft fracture in a district hospital in Nigeria where there is no image intensifier and implants are unaffordable for the family. He is otherwise well. What is the most appropriate definitive treatment?',
      options: ['Discharge to a traditional bone setter at the family\'s request', 'Hip spica cast', 'Skeletal traction through a tibial pin, with knee mobilisation and VTE prevention', 'Skin traction with 15 kg weights', 'Above-knee cylinder cast'],
      correctAnswer: 2,
      explanation: 'Where nailing is not possible, skeletal traction through a proximal tibial pin (for example Perkins traction) can treat an adult femoral shaft fracture to union with acceptable results, allowing knee movement, while pressure area care, VTE prevention and physiotherapy are provided. Skin traction cannot hold an adult femur and tolerates only about 3–5 kg before skin damage. Spica casts are used in young children. A cylinder cast does not control the femur, and discharge to a bone setter exposes him to malunion and complications.',
    },
    {
      id: 'q23',
      question: 'A 30-year-old woman who is 32 weeks pregnant has a closed displaced ankle fracture after a fall. She is haemodynamically stable. Which statement about her care is most appropriate?',
      options: ['Obtain the necessary radiographs and involve the obstetric team', 'Radiographs are contraindicated until delivery', 'Give ibuprofen regularly as the first-line analgesic', 'Operative fixation is absolutely contraindicated during pregnancy', 'Warfarin is the preferred agent for thromboprophylaxis'],
      correctAnswer: 0,
      explanation: 'Necessary imaging should never be withheld in pregnancy; ankle radiographs deliver a negligible fetal dose when tightly collimated. The obstetric team should be involved, and the fetus monitored. NSAIDs such as ibuprofen are avoided particularly in the third trimester because of effects on the ductus arteriosus and renal function. Indicated fracture surgery is not contraindicated, with appropriate anaesthetic planning. Low molecular weight heparin, not warfarin, is the anticoagulant of choice for VTE prophylaxis in pregnancy.',
    },
    {
      id: 'q24',
      question: 'A 62-year-old woman sustained a displaced distal radius fracture after tripping on a step at home. The fracture has been reduced and splinted. What else should be arranged as part of her care?',
      options: ['No further action, as wrist fractures are minor injuries', 'Assessment for osteoporosis and falls risk, with treatment as indicated', 'Routine MRI of the wrist to exclude ligament injury', 'Prophylactic fixation of the opposite wrist', 'A two-week course of oral antibiotics'],
      correctAnswer: 1,
      explanation: 'A distal radius fracture from a fall from standing height is a fragility fracture and the strongest predictor of future fractures, including hip fracture. She should be assessed for osteoporosis and falls risk and offered calcium, vitamin D and antiresorptive treatment where indicated. Routine MRI adds cost without changing management in most cases. Prophylactic fixation of the other wrist has no role, and antibiotics are not indicated for a closed fracture.',
    },
    {
      id: 'q25',
      question: 'A 35-year-old man has a posterior knee dislocation from a motorcycle crash, reduced in the emergency room. His foot is warm and pink with palpable but weaker pedal pulses than the other side. The ankle–brachial pressure index on the injured side is 0.7. What is the most appropriate next step?',
      options: ['Discharge in a knee brace with outpatient review', 'Repeat the pulse check in 24 hours', 'Apply a long-leg cast and elevate the limb', 'Urgent vascular imaging or exploration because popliteal artery injury is likely', 'Arrange elective ligament reconstruction in six weeks'],
      correctAnswer: 3,
      explanation: 'Knee dislocation carries a high risk of popliteal artery injury, and palpable pulses can be present despite an intimal tear. An ABPI below 0.9 is abnormal and mandates urgent CT angiography or surgical exploration with the vascular team, because warm ischaemia beyond about six hours threatens the limb. Waiting 24 hours or discharging the patient risks thrombosis and amputation. A circumferential cast hides the limb and may cause compartment syndrome. Ligament reconstruction follows only after limb survival is secured.',
    },
  ],
};

export default article;
