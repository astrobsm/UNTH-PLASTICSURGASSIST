import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Acute Compartment Syndrome: Recognition and Management',

  overview: `A 24-year-old okada rider is admitted at night with a closed fracture of the left tibial shaft after a collision on the Enugu–Port Harcourt road. The fracture is placed in an above-knee backslab and he is given intramuscular pentazocine. By the early hours he is crying for more analgesia, the nurse notes that he will not let anyone move his toes, and his dorsalis pedis pulse is easily felt. The house officer is reassured by the pulse. By the morning ward round the anterior and lateral compartments are hard, he cannot dorsiflex his toes and the first web space is numb. At fasciotomy the tibialis anterior is grey and does not contract. He goes home months later with a foot drop, a clawed foot and a leg covered in skin grafts. Every step of that story was avoidable.

Acute compartment syndrome (ACS) is a rise in pressure within a closed osteofascial compartment to a level that impairs the circulation of the tissues inside it. Untreated, it causes necrosis of muscle and nerve within hours, and it can go on to rhabdomyolysis, hyperkalaemia, acute kidney injury, limb loss and death. It is one of the true time-critical emergencies of surgery: the diagnosis is mainly clinical, the treatment is a simple operation that any surgical trainee must be able to perform, and the outcome depends almost entirely on how quickly the diagnosis is made. A fasciotomy done early leaves an ugly but functioning limb; a fasciotomy done late leaves a scarred limb with dead muscle, and sometimes no limb at all.

The condition is also one of the commonest sources of medicolegal claims in trauma practice, because the failure is nearly always a failure of vigilance rather than of knowledge. The classic teaching of the "Ps" has done harm here, because pulselessness, pallor and paralysis are late or absent features, and junior doctors who wait for them wait too long. The modern approach is to identify patients at risk, examine them repeatedly, recognise pain out of proportion to the injury and pain on passive stretch as the early warning signs, measure compartment pressure where clinical assessment is unreliable, and decompress urgently once the diagnosis is made.

This lecture covers definitions and history, epidemiology, the anatomy of the compartments that matter, the pathophysiology of raised tissue pressure, causes and classification, clinical features compartment by compartment, pressure measurement and its interpretation, differential diagnosis, a step-by-step management algorithm, the technique of fasciotomy in the leg, forearm, hand, foot, thigh and buttock, wound care and closure, systemic complications including rhabdomyolysis, the problem of the late presenter, special groups (children, the elderly, pregnant women, the unconscious and the anticoagulated), chronic exertional compartment syndrome in outline, and practice in a Nigerian setting where traditional bone setters, tight splints, snakebite and delayed presentation are everyday realities. Abdominal compartment syndrome is a related but distinct condition and is mentioned only for contrast; it has its own place in the critical care literature.`,

  learningObjectives: [
    'Define acute compartment syndrome and explain the arteriovenous gradient theory, including why distal pulses are usually present',
    'Describe the compartments of the leg, forearm, hand, foot, thigh and buttock with their muscles and nerves, and the clinical signs each produces when under pressure',
    'Identify patients at high risk of acute compartment syndrome and set up an appropriate observation and documentation plan',
    'Recognise the early clinical features (pain out of proportion and pain on passive stretch) and explain why pallor, pulselessness and paralysis are late or misleading',
    'Measure and interpret intracompartmental pressure using the differential pressure (diastolic pressure minus compartment pressure) threshold of 30 mmHg',
    'Outline the immediate management of suspected compartment syndrome and describe the technique of two-incision four-compartment fasciotomy of the leg and fasciotomy of the forearm',
    'Manage the systemic complications of compartment syndrome, including rhabdomyolysis, hyperkalaemia and acute kidney injury',
    'Discuss the management of late presentation, Volkmann ischaemic contracture, and compartment syndrome in children, burns and snakebite in the Nigerian context'
  ],

  sections: [
    {
      title: 'Definitions and Historical Background',
      content: `**Acute compartment syndrome** is a condition in which increased pressure within a closed, unyielding osteofascial space reduces capillary perfusion below the level needed for tissue viability. The key ideas in that sentence are the closed space (bone and deep fascia that cannot stretch quickly), the rise in pressure (from increased contents or reduced volume), and the failure of perfusion at the microvascular level, not in the large arteries.

Related terms must be used precisely, because examiners test the distinctions:

- **Compartment**: a group of muscles, with their nerves and vessels, enclosed by deep fascia, intermuscular septa and bone. Fascia is relatively non-compliant, so a small increase in volume produces a large increase in pressure.
- **Acute compartment syndrome**: a surgical emergency, usually after trauma, that needs urgent fasciotomy.
- **Chronic exertional compartment syndrome**: reversible, exercise-induced rise in compartment pressure causing recurrent pain in athletes and soldiers; it is not an emergency and is managed electively.
- **Crush syndrome**: the systemic consequences (shock, hyperkalaemia, myoglobinuric renal failure) of prolonged compression and reperfusion of a large muscle mass, classically in earthquake and building collapse victims. It may coexist with compartment syndrome but is not the same thing.
- **Volkmann ischaemic contracture**: the late result of untreated compartment syndrome of the forearm (or, less often, the leg), in which dead muscle is replaced by fibrous tissue that shortens and pulls the joints into a fixed deformity.
- **Abdominal compartment syndrome**: sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction; same principle, different compartment, different management.`,
      subsections: [
        {
          title: 'A short history',
          content: `Richard von Volkmann described in 1881 the paralysis and contracture of the forearm that followed tight bandaging of the injured upper limb, and he attributed it correctly to muscle ischaemia. Through the first half of the twentieth century the condition was most often seen after supracondylar fractures of the humerus in children treated in tight casts or with the elbow in hyperflexion. Jepson showed experimentally in the 1920s that early decompression prevented the contracture.

The modern understanding came in the 1970s. Matsen proposed a unified concept of compartment syndromes, emphasising that all of them share a final pathway of raised tissue pressure and impaired local blood flow. Whitesides and colleagues introduced the idea that what matters is not the absolute compartment pressure but its relationship to the patient's blood pressure, and suggested fasciotomy when the compartment pressure came within 10–30 mmHg of the diastolic pressure. In 1996 McQueen and Court-Brown, from Edinburgh, published the study that underpins today's practice: in continuously monitored tibial fractures, using a differential pressure (diastolic minus compartment pressure) of less than 30 mmHg as the threshold for fasciotomy avoided unnecessary fasciotomies without any missed compartment syndromes.

The British Orthopaedic Association Standard for Trauma (BOAST) on compartment syndrome of the limbs, updated in 2016, translated this evidence into a practical standard: at-risk patients must be identified and observed with documented, regular examinations; pressure monitoring should be used when clinical assessment is unreliable; and once the decision is made, fasciotomy should be performed as soon as possible, with a target of within one hour of the decision.`
        },
        {
          title: 'Why it matters to the junior doctor',
          content: `The junior doctor is the person most likely to be present when compartment syndrome declares itself, because it usually develops in the first 24–48 hours after injury or surgery, often at night, often in a patient who has already been seen and "sorted" by a senior. The house officer who is called by a nurse because a patient with a tibial fracture needs more analgesia than expected is the person who can save the limb.

Three practical messages follow. First, any request for escalating analgesia in a patient with a limb injury is a request to examine the limb, not to write a stronger prescription. Second, a palpable pulse never excludes compartment syndrome. Third, if you suspect it, split the dressings, call your senior immediately and document what you found and when, because the time from first suspicion to decompression is what determines the outcome.`
        }
      ]
    },
    {
      title: 'Epidemiology and Risk Factors',
      content: `Acute compartment syndrome is uncommon in absolute terms but common enough that every trauma unit sees it regularly. The best population data come from the Edinburgh trauma unit (McQueen, Gaston and Court-Brown, 2000), which reported an annual incidence of about 7.3 per 100,000 in men and 0.7 per 100,000 in women. Men were affected roughly ten times as often as women, and the mean age was in the early thirties. About two-thirds of cases followed a fracture, and the tibial diaphyseal fracture was the single commonest cause, accounting for over a third of all cases. Fractures of the distal radius and forearm were the next commonest bony causes, and a substantial minority of cases (around a quarter) followed soft tissue injury without a fracture.

The reported incidence of compartment syndrome after tibial shaft fracture varies widely between series, from about 1% to around 10%, depending on the population, the energy of injury and how actively it is sought with pressure monitoring. Young men are at higher risk than older patients with the same fracture, probably because they have a larger, stiffer muscle mass within the same fascial envelope, and because their injuries tend to be higher energy.

There are no reliable population-based figures for Nigeria or West Africa. What is well documented in Nigerian orthopaedic and plastic surgical practice is the burden of late presentation: patients arriving after days with established Volkmann contracture or limb gangrene after treatment by traditional bone setters with tight splints, and the high proportion of limb injuries caused by motorcycle and road traffic crashes in young men. These are the patients in whom an avoidable compartment syndrome is most often seen.`,
      subsections: [
        {
          title: 'Risk factors to recognise on admission',
          content: `| Category | High-risk features |
|---|---|
| Patient | Young male, muscular build, coagulopathy, anticoagulant or antiplatelet therapy, haemophilia, sickle cell disease with bleeding into muscle |
| Injury | Tibial shaft fracture, tibial plateau fracture (especially high-energy, with fibular involvement), forearm and distal radius fractures, crush injury, high-energy soft tissue injury, gunshot wounds |
| Vascular | Arterial injury and repair, prolonged limb ischaemia with revascularisation (reperfusion), arterial cannulation or arterial puncture complications |
| Iatrogenic | Tight casts and circumferential dressings, extravasation of intravenous fluids or contrast, prolonged lithotomy or lateral positioning in theatre, pneumatic anti-shock garments, intramedullary nailing with traction |
| Altered sensation or consciousness | Head injury, intoxication, sedation and ventilation, regional anaesthesia and epidural infusions, spinal cord injury, children who cannot describe their pain |
| Other | Circumferential full-thickness burns, electrical injury, snakebite envenomation, prolonged immobilisation on a hard surface (drug overdose, stroke, the elderly found on the floor) |

The single most useful clinical habit is to label at-risk patients explicitly on admission ("at risk of compartment syndrome; hourly limb observations") so that the nursing and medical team know what they are watching for.`
        },
        {
          title: 'Fractures and fixation',
          content: `Several points about fractures deserve emphasis because they are often misunderstood:

- An open fracture does not protect against compartment syndrome. The traumatic wound rarely decompresses all compartments, and compartment syndrome is well recognised after open tibial fractures.
- Compartment syndrome can develop after fixation. Reaming and intramedullary nailing, traction on the fracture table and the prolonged surgery of complex plateau fixation all add to the swelling. Monitoring must continue after the operation.
- The risk is not confined to the fracture compartment. A tibial fracture can produce raised pressure in any of the four leg compartments; the anterior and deep posterior compartments are most often involved.
- Low-energy injuries can still cause it, particularly in anticoagulated patients, in whom a simple muscle tear can bleed enough to fill a compartment.`
        }
      ]
    },
    {
      title: 'Surgical Anatomy of the Compartments',
      content: `A surgeon cannot decompress what he or she cannot name. For every compartment, know the muscles it contains, the nerve that runs through it, the movement that stretches its muscles, and the incision that releases it. The leg and forearm are by far the most important, followed by the hand, foot, thigh and buttock. The arm, the shoulder (deltoid) and the paraspinal muscles are rare sites.`,
      subsections: [
        {
          title: 'The leg: four compartments',
          content: `The leg is divided by the tibia, fibula, interosseous membrane and the anterior and posterior intermuscular septa into four compartments, and the transverse intermuscular septum separates the superficial from the deep posterior compartment.

| Compartment | Muscles | Nerve and vessels | Passive stretch that hurts | Sensory loss |
|---|---|---|---|---|
| Anterior | Tibialis anterior, extensor hallucis longus, extensor digitorum longus, peroneus tertius | Deep peroneal nerve, anterior tibial artery | Plantar flexion of ankle and toes | First web space |
| Lateral | Peroneus longus and brevis | Superficial peroneal nerve | Inversion of the foot | Dorsum of foot |
| Superficial posterior | Gastrocnemius, soleus, plantaris | Sural nerve (in the subcutaneous plane) | Dorsiflexion of the ankle | Lateral foot (sural) |
| Deep posterior | Tibialis posterior, flexor digitorum longus, flexor hallucis longus | Tibial nerve, posterior tibial and peroneal arteries | Dorsiflexion of toes and eversion of the foot | Sole of the foot |

The anterior compartment is the most commonly affected and the tightest, because it is bounded by the tibia, interosseous membrane, fibula and a thick anterior fascia. The deep posterior compartment is the one most often incompletely released, because it lies under the soleus and must be entered deliberately.`
        },
        {
          title: 'The forearm and the mobile wad',
          content: `The forearm is usually described as having three compartments, with the volar compartment functionally divided into superficial and deep parts.

| Compartment | Main contents | Nerve at risk | Passive stretch that hurts |
|---|---|---|---|
| Volar superficial | Flexor carpi radialis, palmaris longus, flexor digitorum superficialis, flexor carpi ulnaris, pronator teres | Median and ulnar nerves | Extension of the wrist and fingers |
| Volar deep | Flexor digitorum profundus, flexor pollicis longus, pronator quadratus | Anterior interosseous nerve, median nerve | Extension of the fingers and thumb |
| Dorsal | Finger and thumb extensors, extensor carpi ulnaris, abductor pollicis longus | Posterior interosseous nerve | Flexion of the wrist and fingers |
| Mobile wad | Brachioradialis, extensor carpi radialis longus and brevis | Superficial radial nerve | Wrist flexion with ulnar deviation |

The deep volar compartment, closest to the bone and the anterior interosseous artery, is the most vulnerable; flexor digitorum profundus and flexor pollicis longus are the muscles most often found dead in Volkmann contracture. The lacertus fibrosus (bicipital aponeurosis) crosses the brachial artery and median nerve at the elbow and must be divided during decompression.`
        },
        {
          title: 'The hand',
          content: `The hand contains ten separate osteofascial compartments: four dorsal interossei, three palmar interossei, the thenar, the hypothenar and the adductor pollicis compartments. The carpal tunnel is not a muscle compartment, but it is usually released at the same time because the median nerve is compressed in the same swelling. The fingers are not true compartments but can develop raised pressure within the tight skin and Cleland and Grayson ligaments, particularly after burns.

Compartment syndrome of the hand is easily missed. The typical posture is of the metacarpophalangeal joints held extended and the interphalangeal joints flexed (an intrinsic minus position), with a swollen, tense hand, and pain on passive abduction and adduction of the fingers with the metacarpophalangeal joints held extended.`
        },
        {
          title: 'The foot',
          content: `The number of compartments in the foot is debated; most surgical texts describe nine: medial, lateral, superficial central, deep central (calcaneal), adductor, and four interosseous compartments. The calcaneal compartment contains quadratus plantae and communicates with the deep posterior compartment of the leg, which explains why calcaneal fractures and crush injuries of the hindfoot can cause foot compartment syndrome.

The common causes are crush injuries, Lisfranc fracture-dislocations and calcaneal fractures. Pain on passive dorsiflexion of the toes and a tense, swollen foot are the main signs. Untreated foot compartment syndrome commonly leaves claw toes and chronic pain rather than catastrophe, and surgeons disagree about whether every case should be released; in the acute, clearly established case, release is the usual practice.`
        },
        {
          title: 'The thigh and the buttock',
          content: `The thigh has three large compartments: anterior (quadriceps, sartorius, femoral nerve), medial (adductors, gracilis, obturator nerve) and posterior (hamstrings, sciatic nerve). Because they are large and the fascia is more compliant, thigh compartment syndrome needs a large volume of blood or swelling and is uncommon; it is seen with femoral fractures, severe blunt crush, vascular injury and prolonged compression. The anterior compartment is the most commonly affected.

The gluteal region has three compartments: gluteus maximus, gluteus medius with minimus, and tensor fasciae latae. Gluteal compartment syndrome typically follows prolonged immobilisation on a hard surface (drug or alcohol intoxication, prolonged surgery, the elderly patient found after a fall) and is dangerous because the sciatic nerve can be damaged and because the muscle mass is large enough to cause severe rhabdomyolysis.`
        }
      ]
    },
    {
      title: 'Pathophysiology',
      content: `The common final pathway of every compartment syndrome is that tissue pressure rises until it impairs local blood flow. Normal resting compartment pressure is low, around 0–8 mmHg in adults. As pressure rises, it first impedes venous outflow, then capillary perfusion; arterial inflow in the large vessels continues until very late, which is why the pulse is usually present.`,
      subsections: [
        {
          title: 'The arteriovenous gradient theory',
          content: `Local blood flow (LBF) through a tissue depends on the gradient between arterial pressure (Pa) and venous pressure (Pv), divided by local vascular resistance (R): LBF = (Pa minus Pv) divided by R.

Thin-walled veins within the compartment cannot have a pressure lower than the surrounding tissue pressure, or they collapse. As compartment pressure rises, venous pressure must rise with it to keep the veins open. Arterial pressure does not rise, so the arteriovenous gradient falls. When the gradient falls far enough, capillary flow fails, even though the large arteries remain open and the distal pulse is palpable.

Two consequences follow, and both are examinable:

- The patient's own blood pressure is part of the equation. A hypotensive patient develops tissue ischaemia at a lower compartment pressure, and correcting hypotension is part of treatment. This is why the differential pressure (diastolic blood pressure minus compartment pressure) is more meaningful than an absolute compartment pressure.
- Elevating the limb above the heart lowers the arterial pressure in the limb without lowering the compartment pressure, so it reduces the gradient further. The limb should be kept at the level of the heart, not elevated.`
        },
        {
          title: 'The vicious cycle of ischaemia and swelling',
          content: `Once perfusion falls, a self-perpetuating cycle begins:

1. Raised compartment pressure reduces venous outflow and capillary flow.
2. Tissue hypoxia damages the capillary endothelium, which becomes leaky.
3. Fluid and protein leak into the interstitium, increasing the volume of the compartment contents.
4. The increased volume in a fixed fascial envelope raises the pressure further.
5. Muscle cells swell as their membrane pumps fail, adding to the volume.

Without decompression the cycle ends in necrosis of the compartment contents. Reperfusion after a period of arterial ischaemia (for example after vascular repair) produces a burst of oxygen free radicals, neutrophil activation and further endothelial injury, which is why compartment syndrome so often follows revascularisation.`
        },
        {
          title: 'Ischaemic tolerance of muscle and nerve',
          content: `Muscle and nerve tolerate ischaemia for only a few hours, and the exact thresholds come mainly from animal work and clinical series, so they should be taken as approximate:

| Duration of ischaemia | Muscle | Nerve |
|---|---|---|
| Up to about 2 hours | Usually fully recoverable | Abnormal conduction within about 30 minutes; paraesthesia; recoverable |
| About 4 hours | Reversible damage with some myoglobin release | Neuropraxia; usually recovers |
| About 6 hours | Variable, patchy irreversible necrosis | Recovery increasingly uncertain |
| About 8 hours or more | Irreversible necrosis likely across the compartment | Permanent damage increasingly likely; usually irreversible by about 12–24 hours |

The clinical message is that the window for a good result is roughly the first six hours from the onset of critical ischaemia, and the onset is usually unknown. The clock is therefore always assumed to be running from the moment of suspicion.

Muscle necrosis has local and systemic consequences. Locally, dead muscle is replaced by fibrous tissue that contracts, producing the deformities of Volkmann contracture, and dead muscle is an excellent culture medium. Systemically, myoglobin, potassium, phosphate, urate and intracellular enzymes enter the circulation when the compartment is reperfused, causing rhabdomyolysis, hyperkalaemia, metabolic acidosis and acute kidney injury.`
        }
      ]
    },
    {
      title: 'Aetiology and Classification',
      content: `Compartment syndrome can be classified by cause (increased contents or decreased volume), by timing (acute, subacute or chronic), by site and by mechanism. In practice the most useful classification for a surgical trainee is by cause, because it tells you who is at risk and which contributing factor you can remove.`,
      subsections: [
        {
          title: 'Classification by mechanism',
          content: `| Mechanism | Examples |
|---|---|
| Increased volume of contents: bleeding | Fractures, muscle tears, vascular injury, haemophilia and other coagulopathies, anticoagulants, arterial puncture |
| Increased volume of contents: oedema | Crush injury, reperfusion after ischaemia, burns, electrical injury, snakebite, prolonged immobilisation, intense exercise, infection (necrotising soft tissue infection, pyomyositis) |
| Increased volume of contents: infused fluid | Extravasation of intravenous fluid, blood, contrast or intraosseous infusion, high-pressure injection injury |
| Decreased compartment volume: external | Tight casts, backslabs and circumferential bandages, traditional bone setters' splints, pneumatic garments, circumferential burn eschar, prolonged pressure in an unconscious patient |
| Decreased compartment volume: internal | Closure of fascial defects (for example muscle hernias), tight closure of fascia after surgery |

Many patients have more than one factor; a tibial fracture in a tight backslab with hypotension from other injuries is the typical combination.`
        },
        {
          title: 'Classification by timing and type',
          content: `| Type | Features | Management |
|---|---|---|
| Acute compartment syndrome | Hours after injury or surgery; progressive; threatens limb and life | Urgent fasciotomy |
| Established or missed compartment syndrome | Presentation after prolonged ischaemia with no residual function; muscle already necrotic | Usually non-operative for the compartment; treat systemic effects; later reconstruction |
| Chronic exertional compartment syndrome | Recurrent pain during exercise, relieved by rest; normal between episodes | Activity modification; elective fasciotomy if persistent |
| Crush syndrome | Systemic effects of reperfusion of a large compressed muscle mass | Aggressive fluids, treat hyperkalaemia and renal failure; fasciotomy only for true compartment syndrome |
| Abdominal compartment syndrome | Intra-abdominal pressure above 20 mmHg with organ dysfunction | Medical measures, then decompressive laparotomy |

The distinction between acute and established compartment syndrome is the most important clinical judgement in this table and is discussed in the section on complications and late presentation.`
        }
      ]
    },
    {
      title: 'Clinical Features',
      content: `The diagnosis of acute compartment syndrome is clinical in the alert, cooperative patient. It rests on the history (an at-risk injury), symptoms (pain out of proportion), and signs (pain on passive stretch, a tense compartment, and later, neurological deficit). Repeated examination by the same person, with documentation of findings and times, is far more valuable than any single examination.`,
      subsections: [
        {
          title: 'Symptoms',
          content: `**Pain out of proportion to the injury** is the earliest and most important symptom. The patient complains of severe, deep, constant, poorly localised pain that is worse than expected for the injury, that is not relieved by immobilisation of the fracture, and that requires escalating doses of analgesia. A useful warning sign is a patient who was comfortable after splinting and then becomes increasingly distressed some hours later.

The difficulty is that pain is subjective and the injury itself is painful. Nurses who know the patient are often the first to notice a change; take their concern seriously.

**Paraesthesia** (tingling, burning or numbness) in the distribution of the nerve that runs through the compartment is an early neurological symptom. In anterior compartment syndrome of the leg, the patient notices numbness in the first web space on the dorsum of the foot (deep peroneal nerve).`
        },
        {
          title: 'Signs',
          content: `- **Pain on passive stretch** of the muscles in the affected compartment is the most useful early sign. Gently stretch the muscles by moving the toes or fingers in the direction opposite to their action: plantar flex the toes for the anterior compartment, extend the fingers for the volar forearm. A patient with compartment syndrome reacts sharply. It is not specific, because a fracture also hurts when the limb is moved, so move the digits gently without moving the fracture.
- **A tense, swollen compartment** that feels woody or hard on palpation. Palpation is unreliable for estimating pressure, and the deep posterior compartment of the leg cannot be palpated at all.
- **Sensory deficit** in the distribution of the compartment's nerve: reduced two-point discrimination and light touch are earlier than complete anaesthesia.
- **Motor weakness** of the compartment's muscles is a late sign and usually indicates established muscle or nerve damage.
- **Distal pulses and capillary refill** are usually normal. An absent pulse suggests arterial injury, or compartment pressure so high that the limb has been ischaemic for a long time. Do not use a pulse to exclude compartment syndrome.`
        },
        {
          title: 'The trouble with the Ps',
          content: `The classic mnemonic lists pain, pain on passive stretch (or pressure), paraesthesia, paralysis, pallor and pulselessness. The mnemonic is a list of features, not a list of criteria, and waiting for all of them guarantees a poor outcome.

| Feature | Timing | Comment |
|---|---|---|
| Pain out of proportion | Early | Most sensitive early symptom; absent if the patient is unconscious or has a nerve block |
| Pain on passive stretch | Early | Most useful early sign; confounded by fracture pain |
| Paraesthesia | Early to intermediate | Sensory nerve ischaemia; may be confused with nerve contusion |
| Paralysis | Late | Usually means irreversible damage is already present |
| Pallor | Very late or absent | The skin is usually pink or dusky; pallor suggests arterial occlusion |
| Pulselessness | Very late or absent | Pulses are usually present; absent pulse means look for arterial injury |

Ulmer's 2002 analysis of published series showed that individual clinical findings have poor sensitivity (low teens to around 20%) but high specificity and negative predictive value. In practice this means that the absence of signs is reassuring, a single sign is weak evidence, and the probability of compartment syndrome rises steeply when three or four findings are present together. The clinical picture over time matters more than any single finding.`
        },
        {
          title: 'The patient who cannot tell you',
          content: `Clinical assessment depends on a conscious, cooperative patient who can report pain. It is unreliable or impossible in:

- The unconscious or sedated and ventilated patient, including head injury and polytrauma in the intensive care unit.
- The patient with a regional nerve block or epidural infusion. Dense blocks can mask the pain completely; many surgeons avoid them in high-risk limb injuries, or insist on low-concentration infusions with close observation.
- The intoxicated patient.
- The young child, who expresses pain as distress, agitation and increasing need for analgesia.
- The patient with spinal cord injury or a peripheral nerve injury in the same limb.

In these patients, compartment pressure measurement becomes the main diagnostic tool, and a low threshold for monitoring or decompression is appropriate.`
        }
      ]
    },
    {
      title: 'Investigations and Pressure Monitoring',
      content: `There is no blood test or imaging study that diagnoses acute compartment syndrome. The only direct investigation is measurement of intracompartmental pressure. In a conscious patient with a clear clinical picture, measurement is not needed and must not delay decompression. Pressure measurement is most valuable when the clinical picture is equivocal or the patient cannot be assessed.`,
      subsections: [
        {
          title: 'Indications for pressure measurement',
          content: `- Unconscious, sedated or ventilated patients with an at-risk limb injury.
- Patients with regional anaesthesia, spinal cord injury or nerve injury that masks symptoms.
- Equivocal clinical findings, where the decision to operate is genuinely uncertain.
- Young children who cannot cooperate with examination.
- Continuous monitoring of high-risk injuries (for example high-energy tibial fractures) in units with the equipment and staff to interpret it.

Measurement is not indicated in a conscious patient with a convincing clinical picture; take that patient to theatre.`
        },
        {
          title: 'Techniques of measurement',
          content: `Several devices are available:

| Method | Description | Advantages | Limitations |
|---|---|---|---|
| Hand-held needle device (for example the Stryker monitor) | Side-port needle connected to a self-contained transducer; small volume of saline injected | Portable, quick, accurate in trained hands | Single readings; consumables cost; not universally available |
| Arterial line transducer set-up | Side-port or 18G needle connected via saline-filled tubing to a standard pressure transducer and monitor | Uses equipment available in theatre and intensive care | Needs careful zeroing and levelling; errors are common |
| Slit or wick catheter | Catheter left in the compartment for continuous monitoring | Continuous trend, ideal for at-risk patients | Needs a monitor and trained nursing staff |
| Simple needle manometer (Whitesides technique) | Needle, three-way tap, mercury manometer and syringe | Very cheap | Inaccurate; largely historical |

Practical points for accurate measurement:

1. Zero the transducer at the level of the compartment being measured.
2. Use a side-port or slit needle where possible; a straight needle can be blocked by muscle and over-read.
3. Measure within about 5 cm of the fracture, where pressure is highest, without entering the fracture haematoma.
4. Measure every compartment at risk; in the leg, at least the anterior and deep posterior.
5. Record the patient's diastolic blood pressure at the same time and calculate the differential pressure.
6. Repeat measurements or use continuous monitoring; a single reading is a snapshot of a dynamic process.`
        },
        {
          title: 'Interpreting the pressure',
          content: `The differential pressure, often written as delta P, is the patient's diastolic blood pressure minus the intracompartmental pressure.

| Reading | Interpretation |
|---|---|
| Compartment pressure 0–8 mmHg | Normal at rest |
| Compartment pressure 10–20 mmHg after injury | Raised but usually tolerated; observe |
| Delta P greater than 30 mmHg | Perfusion maintained; continue observation and repeat |
| Delta P less than 30 mmHg | Threshold for fasciotomy in most guidelines, particularly if sustained or falling |
| Absolute pressure above 30 or 45 mmHg | Older thresholds that ignore blood pressure; they overtreat patients who are still well perfused and can miss ischaemia in the hypotensive patient |

Points to remember:

- Use the diastolic pressure measured at the time, not the pre-operative value. During anaesthesia diastolic pressure is often low, and a single intraoperative reading can suggest a falsely low delta P; repeat after the anaesthetic if the clinical picture is not convincing.
- A single reading below the threshold in a patient with no clinical features should prompt repeat measurement, not an automatic fasciotomy. A sustained delta P below 30 mmHg (for example over two hours in continuous monitoring) or a falling trend is more meaningful.
- Some authors use mean arterial pressure minus compartment pressure with a threshold of about 30–40 mmHg; the diastolic method is the one most widely used and taught.
- Pressure readings support but do not replace clinical judgement. A convincing clinical picture with a normal pressure should make you check the measurement.
- In a later Edinburgh analysis of continuously monitored tibial fractures (McQueen and colleagues, 2013), a delta P below 30 mmHg sustained for two hours had an estimated sensitivity of about 94% and specificity of about 98% for compartment syndrome. Continuous monitoring is therefore a reliable tool where it is available, but it is not perfect.`
        },
        {
          title: 'Blood tests and imaging',
          content: `Laboratory tests do not make the diagnosis but are essential for detecting and managing the systemic consequences:

- **Creatine kinase (CK)**: rises with muscle injury; levels above five times the upper limit of normal define rhabdomyolysis, and very high levels (tens of thousands of units per litre) indicate a large mass of injured muscle and a high risk of acute kidney injury. A rising CK after a limb injury is a warning, not a diagnosis.
- **Urea, creatinine and electrolytes**, especially potassium, which can rise to dangerous levels after decompression of a large compartment.
- **Urinalysis**: dark, tea-coloured urine that tests positive for blood on dipstick but shows few red cells on microscopy suggests myoglobinuria.
- **Arterial or venous blood gas** for acidosis and lactate; full blood count; clotting screen if bleeding or anticoagulation is suspected; group and save before theatre.
- **Calcium and phosphate**: hypocalcaemia is common early in rhabdomyolysis.

Imaging has a limited role. Radiographs show the fracture. Doppler ultrasound or angiography (CT angiography or on-table angiography) is needed when an absent pulse suggests arterial injury. Near-infrared spectroscopy, which measures tissue oxygenation non-invasively, and MRI are research or adjunctive tools, not standard diagnostic tests.`
        }
      ]
    },
    {
      title: 'Differential Diagnosis',
      content: `Many conditions cause a painful, swollen limb after injury, and several can coexist with compartment syndrome. The key discriminating features are summarised below.

| Condition | Distinguishing features | Pulses | Pain on passive stretch |
|---|---|---|---|
| Acute compartment syndrome | Pain out of proportion, tense compartment, sensory change in the compartment's nerve distribution | Usually present | Marked |
| Arterial injury or acute limb ischaemia | Pale, cold limb, absent pulses, poor capillary refill; may follow dislocation of knee or supracondylar fracture | Absent | Variable |
| Peripheral nerve injury | Deficit present from the time of injury, not progressive; pain not escalating; compartment soft | Present | Absent or mild |
| Deep vein thrombosis | Diffuse calf swelling, often days after injury; compartment not woody; Doppler confirms | Present | Mild calf pain on dorsiflexion |
| Cellulitis or necrotising soft tissue infection | Fever, erythema, rapid spread; necrotising infection causes pain out of proportion and may cause compartment syndrome | Present | Variable |
| Fracture haematoma and swelling | Pain localised to fracture; relieved by splintage and analgesia; compartments soft | Present | Pain only with fracture movement |
| Ruptured Baker's cyst or muscle tear | Sudden calf pain, bruising at ankle; compartments soft | Present | Mild |
| Snakebite envenomation | Bite marks, rapidly progressive swelling, bleeding or coagulopathy; true compartment syndrome is uncommon | Present | Variable |

Two coexisting conditions deserve particular attention. First, arterial injury and compartment syndrome often occur together: the injury compromises flow, and reperfusion after repair causes compartment syndrome. Prophylactic fasciotomy is often performed at the time of vascular repair after prolonged ischaemia. Second, nerve injury at the time of a fracture can mimic or mask compartment syndrome; document the neurological examination on arrival so that later changes can be recognised.`
    },
    {
      title: 'Immediate Management: A Step-by-Step Approach',
      content: `Once acute compartment syndrome is suspected, management proceeds in a fixed sequence. The first steps take minutes and can be done by the junior doctor on the ward; the definitive step is fasciotomy in theatre.`,
      subsections: [
        {
          title: 'On suspicion: the first fifteen minutes',
          content: `1. Release all external compression. Split the cast or backslab down to skin along its full length, spread it, and cut every layer of padding and bandage; padding soaked in blood dries hard and is often as constricting as the plaster. Removal of a circumferential cast can reduce compartment pressure considerably.
2. Position the limb at the level of the heart. Do not elevate it, because elevation reduces arterial inflow pressure without reducing compartment pressure.
3. Correct hypotension. Give intravenous fluids or blood as appropriate, because a low diastolic pressure reduces perfusion pressure. Stop or reduce any antihypertensives and avoid excessive sedation that lowers blood pressure.
4. Give oxygen to optimise tissue oxygen delivery.
5. Re-examine the limb within 30 minutes of releasing the dressings and document the findings and the time.
6. Inform the senior surgeon and the theatre team immediately; do not wait for the re-examination to make the call.
7. Keep the patient fasted, take blood for CK, renal function, electrolytes, full blood count, clotting and group and save, and obtain consent for fasciotomy with an explanation of the open wounds and the likely need for later closure or grafting.

If symptoms resolve completely after release of the dressing, continued close observation is reasonable. If any clinical features persist, or if pressure measurement shows a delta P below 30 mmHg, proceed to fasciotomy.`
        },
        {
          title: 'Decision algorithm',
          content: `The following algorithm summarises the approach to a patient with an at-risk limb:

| Situation | Action |
|---|---|
| Conscious patient, clinical features of compartment syndrome | Release dressings, inform senior, urgent fasciotomy; pressure measurement not required |
| Conscious patient, equivocal features | Release dressings, re-examine within 30 minutes, measure pressure; fasciotomy if delta P below 30 mmHg or features progress |
| Unconscious, sedated or blocked patient with at-risk limb | Measure pressures, preferably continuously; fasciotomy if delta P below 30 mmHg and sustained or falling |
| Arterial repair after prolonged ischaemia | Consider prophylactic fasciotomy at the time of vascular repair |
| Established compartment syndrome with no residual function after prolonged delay | Senior decision; often non-operative management of the compartment with management of systemic effects; see late presentation |

The BOAST standard asks that the decision to perform fasciotomy be made by a senior surgeon and that fasciotomy take place as soon as possible, ideally within one hour of the decision. In a busy Nigerian emergency theatre this means treating fasciotomy with the same priority as a laparotomy for bleeding, not as an elective case added to the end of the list.`
        },
        {
          title: 'Documentation and observation charts',
          content: `Documentation protects the patient and the doctor. For every at-risk limb, record:

- The time of injury and of any intervention (cast application, fixation, vascular repair).
- Hourly limb observations: pain score and analgesic requirement, pain on passive stretch, sensation and power in each nerve distribution, compartment tension, pulses and capillary refill.
- The time of first suspicion, the time the senior was informed, the time of decision, and the time of skin incision.
- Pressure readings with the simultaneous diastolic blood pressure and the calculated differential pressure.

Many units use a dedicated compartment syndrome observation chart, which nurses complete hourly for the first 24 hours after injury or surgery. Introducing such a chart is one of the simplest quality improvements a department can make.`
        }
      ]
    },
    {
      title: 'Fasciotomy: Principles and Technique',
      content: `Fasciotomy is the definitive treatment. Its aims are to release every affected compartment along its full length, to debride dead tissue, and to leave the wounds open so that the swollen contents can expand freely. The principles apply to every site:

- Use long incisions. The skin itself can act as a constricting envelope, so skin and fascia must both be opened along most of the length of the compartment. Small incisions and subcutaneous fasciotomies are not appropriate in the acute setting.
- Release all compartments at risk. In the leg this means all four compartments in almost every case.
- Inspect every muscle. Muscle colour, consistency, contractility when stimulated, and bleeding when cut (the four Cs) are used to judge viability, though none is perfectly reliable.
- Debride only clearly dead muscle at the first operation; doubtful muscle is left and reassessed at the second look.
- Stabilise any fracture at the same time, usually with an external fixator or intramedullary nail, since unstable fractures cannot be nursed in an open-wound limb.
- Never close the fascia. The skin is left open and covered with a non-adherent dressing or negative-pressure dressing.
- Return to theatre for a second look, typically at 48 hours or sooner if there is concern.`,
      subsections: [
        {
          title: 'The leg: two-incision four-compartment fasciotomy',
          content: `The two-incision technique is the standard taught and recommended in the BOAST guidance, because it is reliable, reproducible and safe in the hands of a non-specialist.

**Anterolateral incision (anterior and lateral compartments)**

1. Mark the tibial crest and the fibular shaft. Make a longitudinal incision about midway between them (roughly 2 cm lateral to the tibial crest), from about the level of the tibial tuberosity to about 5–10 cm above the lateral malleolus, usually 15–20 cm or more in length.
2. Identify the anterior intermuscular septum, which separates anterior from lateral compartments; a small transverse nick in the fascia helps to show it.
3. Open the anterior compartment fascia longitudinally, in front of the septum, along its whole length using scissors directed towards the knee and then towards the ankle.
4. Open the lateral compartment fascia behind the septum in the same way, staying well posterior to the septum in the distal third to avoid the superficial peroneal nerve, which pierces the fascia roughly 10–15 cm above the lateral malleolus (its course varies).

**Posteromedial incision (superficial and deep posterior compartments)**

1. Make a longitudinal incision about 2 cm posterior to the posteromedial border of the tibia, along a similar length. Identify and protect the long saphenous vein and saphenous nerve.
2. Open the fascia over the gastrocnemius and soleus to release the superficial posterior compartment.
3. Release the deep posterior compartment by detaching the soleus from the posterior surface of the tibia in the middle third (the soleal bridge) and opening the fascia over flexor digitorum longus. The tibial neurovascular bundle lies deep to this layer; confirm that the deep muscles are visible and soft.

The skin bridge between the two incisions should be wide enough to remain viable. Leaving the medial wound well posterior to the tibia also keeps it clear of a future plate or flap over the bone.

A single lateral incision with or without fibulectomy can release all four compartments, but it is technically demanding, risks the peroneal nerve and vessels, and is not recommended for the occasional operator. Perifibular fasciotomy through a single incision is used by some experienced surgeons.`
        },
        {
          title: 'The forearm',
          content: `**Volar approach**

1. Begin the incision proximal to the elbow, medial to the biceps tendon, cross the antecubital fossa obliquely (never straight across a flexion crease), and continue in a gently curved line down the ulnar side of the forearm to the wrist.
2. Continue across the wrist crease into the palm in line with the radial border of the ring finger to release the carpal tunnel.
3. Divide the lacertus fibrosus and release the fascia over the superficial flexors along the whole forearm.
4. Retract flexor carpi ulnaris and flexor digitorum superficialis to expose and release the deep compartment (flexor digitorum profundus, flexor pollicis longus and pronator quadratus). The deep compartment is the most often missed and the most important.
5. Release the carpal tunnel and, where indicated, Guyon's canal.

The curved incision allows a flap of skin to cover the median nerve at the wrist and avoids a straight longitudinal scar contracture.

**Dorsal approach**

A straight longitudinal dorsal incision, from the lateral epicondyle towards the midpoint of the wrist, releases the dorsal compartment and the mobile wad. Measure or examine the dorsal compartment after volar release; it is often decompressed indirectly, but should be opened if it remains tense.`
        },
        {
          title: 'The hand, foot, thigh and buttock',
          content: `**Hand.** Two longitudinal dorsal incisions over the second and fourth metacarpals allow access to the dorsal and palmar interosseous compartments on either side of each metacarpal, and to the adductor pollicis. Separate incisions over the radial side of the first metacarpal and the ulnar side of the fifth metacarpal release the thenar and hypothenar compartments. The carpal tunnel is released at the same time. Tense digits are released with a mid-axial incision on the non-contact side (ulnar side of the index, middle and ring fingers, radial side of the little finger and thumb).

**Foot.** Most surgeons use two dorsal incisions over the second and fourth metatarsals for the interosseous and central compartments, combined with a medial incision along the inferior border of the first metatarsal and hindfoot to release the medial, central and calcaneal compartments.

**Thigh.** A long lateral incision from the greater trochanter to the lateral femoral condyle releases the anterior compartment, and the posterior compartment is opened through the lateral intermuscular septum. A separate medial incision is added if the adductor compartment remains tense.

**Buttock.** A posterior curvilinear (Kocher-Langenbeck type) or longitudinal incision is used to release the gluteus maximus, medius and minimus and tensor fasciae latae compartments; the sciatic nerve must be inspected and protected.`
        },
        {
          title: 'Wound care and closure',
          content: `The fasciotomy wound is a significant wound in its own right, and its management is a large part of the patient's recovery.

- **After the first operation**: cover the wounds with a non-adherent dressing or a negative-pressure wound therapy (NPWT) dressing. NPWT helps to control oedema and exudate and may increase the rate of delayed primary closure. Where NPWT is unavailable or unaffordable, saline-moistened gauze changed in theatre or under sedation is acceptable.
- **Second look at about 48 hours**: debride any further dead muscle and reassess. Further looks are planned until all remaining tissue is viable.
- **Closure**: once swelling has settled (often 5–7 days), wounds can be closed by delayed primary closure if the skin edges come together without tension. Gradual closure techniques, such as the shoelace technique with vessel loops or sutures tightened at each dressing change, are cheap and effective. Wounds that cannot be closed without tension are covered with split-thickness skin grafts, most often on the lateral wound of the leg.
- **Never close under tension**, since this can recreate the compartment syndrome.

Long-term problems from the wound include altered sensation, tethered scars, chronic swelling, venous insufficiency, cosmetic concerns and, rarely, muscle herniation. These are the price of saving the limb and must be explained to the patient before surgery.`
        }
      ]
    },
    {
      title: 'Complications and Their Management',
      content: `Complications of compartment syndrome arise from the ischaemia itself, from the systemic release of muscle contents, from delay in diagnosis and from the fasciotomy. They are summarised below and the most important are discussed in detail.

| Group | Complications |
|---|---|
| Systemic | Rhabdomyolysis, hyperkalaemia, metabolic acidosis, myoglobinuric acute kidney injury, disseminated intravascular coagulation, multiorgan failure, death |
| Local, early | Muscle necrosis, infection of necrotic muscle, gas gangrene, bleeding, nerve injury from surgery (superficial peroneal nerve in leg fasciotomy) |
| Local, late | Volkmann ischaemic contracture, claw toes, foot drop, chronic pain, sensory loss, weakness, scar contracture, chronic venous insufficiency, delayed fracture union |
| Limb | Amputation, especially after late diagnosis, infected necrosis or combined vascular injury |`,
      subsections: [
        {
          title: 'Rhabdomyolysis and acute kidney injury',
          content: `When a large mass of necrotic or ischaemic muscle is reperfused, myoglobin, potassium, phosphate and organic acids enter the circulation. Myoglobin damages the kidney by three mechanisms: renal vasoconstriction, tubular obstruction by myoglobin casts (worse in acidic urine), and direct tubular toxicity from the haem iron.

Management principles:

1. Anticipate it: check CK, renal function, potassium and urine colour before and after fasciotomy in any significant compartment syndrome.
2. Give early, generous intravenous crystalloid (normal saline or a balanced solution) to maintain a high urine output; many authorities aim for about 200–300 mL per hour in adults until the CK is clearly falling and the urine is clear. In crush injuries, fluids are started before the limb is released whenever possible.
3. Monitor urine output with a catheter, and watch for fluid overload, particularly in the elderly and those with cardiac disease.
4. The roles of sodium bicarbonate (to alkalinise urine) and mannitol are debated; evidence for benefit over fluids alone is weak, and practice varies between guidelines and units.
5. Refer early for renal replacement therapy if there is refractory hyperkalaemia, acidosis, fluid overload or oliguria despite resuscitation. In Nigeria, where dialysis may be distant or costly, early discussion with the renal team is especially important.`
        },
        {
          title: 'Hyperkalaemia',
          content: `Hyperkalaemia can be sudden and fatal, particularly at the moment of decompression or reperfusion, or after release of a crushed limb. The anaesthetist must be warned. Standard emergency treatment of hyperkalaemia with ECG changes in adults:

| Step | Treatment | Purpose |
|---|---|---|
| Protect the heart | Calcium gluconate 10% intravenously over 5–10 minutes: 10 mL in many older protocols, 30 mL in current UK Kidney Association guidance (or calcium chloride 10%, 10 mL, preferably via a central line); repeat if ECG changes persist | Stabilises the myocardial membrane; does not lower potassium |
| Shift potassium into cells | Soluble insulin 10 units with 25 g glucose (for example 50 mL of 50% glucose) intravenously; monitor glucose | Lowers potassium within about 30 minutes |
| Additional shift | Nebulised salbutamol 10–20 mg | Adjunct to insulin |
| Remove potassium | Dialysis or haemofiltration; potassium binders where available | Definitive removal when renal function is poor |

Local and national guidelines differ slightly on doses and sequencing; follow your hospital protocol. Correct acidosis and avoid potassium-containing fluids in the early phase when potassium is high.`
        },
        {
          title: 'Late presentation and established necrosis',
          content: `Some patients present days after the onset of compartment syndrome, with a hard limb, no muscle function and no sensation in the compartment's nerve. This situation is common in Nigeria, where patients may be treated initially by traditional bone setters or arrive late from distant towns.

Fasciotomy of a compartment that has been dead for a long time does not restore function. It converts closed, sterile necrosis into an open wound containing a large mass of dead muscle, which becomes infected, may need repeated debridement, and can lead to sepsis and amputation. Several series and expert reviews therefore advise against fasciotomy when the compartment syndrome has clearly been established for a prolonged period (often quoted as more than about 24–48 hours) and there is no residual function. Management then focuses on the systemic effects (rhabdomyolysis and renal function), splintage to prevent deformity, physiotherapy and later reconstruction.

This is a senior decision, made after careful examination, and it is not a licence to avoid fasciotomy in a patient who might still be salvaged. If there is doubt about the timing or if some function remains, decompression is usually indicated. Infection, gas gangrene or uncontrolled sepsis in a dead limb may make debridement or amputation necessary.`
        },
        {
          title: 'Volkmann ischaemic contracture',
          content: `Volkmann contracture is the end result of untreated forearm compartment syndrome. Necrotic muscle, principally flexor digitorum profundus and flexor pollicis longus, is replaced by fibrous tissue that shortens over weeks to months. The typical deformity is flexion of the wrist and fingers, with the fingers able to extend when the wrist is flexed (the Volkmann sign, a tenodesis effect), pronation of the forearm, and sensory loss from median and ulnar nerve involvement.

The Tsuge classification is widely used:

| Type | Extent | Typical treatment |
|---|---|---|
| Mild (localised) | Deep flexors of two or three fingers, minimal or no sensory loss | Splinting and therapy; tendon lengthening if needed |
| Moderate (classic) | All or most deep flexors, partial superficial flexors; sensory loss common | Excision of fibrotic muscle, neurolysis, flexor muscle slide, tendon transfers |
| Severe | Flexors and extensors involved, severe sensory loss | Excision of scar, neurolysis, free functioning muscle transfer, tendon transfers, salvage procedures |

Reconstruction is the province of hand and plastic surgeons and is complex, prolonged and imperfect. Prevention through early recognition and fasciotomy is far easier.`
        },
        {
          title: 'Complications of fasciotomy',
          content: `Fasciotomy has its own morbidity, which is one reason surgeons hesitate, but the complications are far less serious than those of a missed compartment syndrome:

- Wound infection, particularly with retained necrotic tissue.
- Injury to the superficial peroneal nerve (leg), saphenous nerve or vein, and the palmar cutaneous branch of the median nerve (forearm).
- Bleeding, especially in coagulopathic patients.
- Need for skin grafting and the associated donor site morbidity.
- Chronic pain, altered sensation, tethered scars, muscle herniation, chronic venous insufficiency and poor cosmetic results.
- Conversion of a closed fracture into an open fracture, with a higher risk of infection and delayed union.

The surgeon should explain all of these before surgery, but should also explain that the alternative is often worse.`
        },
        {
          title: 'Prognosis and outcomes',
          content: `The outcome of acute compartment syndrome depends mainly on the time from onset of critical ischaemia to decompression, the compartments involved, the severity of the underlying injury and the presence of systemic complications.

- When fasciotomy is performed early, most patients recover good function, although they live with large scars, may need skin grafts and may have some residual sensory change or weakness.
- When fasciotomy is delayed beyond about six to eight hours from onset, the rates of permanent nerve deficit, muscle weakness, contracture, infection and amputation rise steeply.
- Missed compartment syndrome in the leg leaves foot drop, claw toes, ankle stiffness and chronic pain; in the forearm it leaves Volkmann contracture and a poorly functioning hand.
- Patients with rhabdomyolysis and acute kidney injury have higher mortality, particularly after crush injury or when renal replacement therapy is unavailable.
- Children generally do better than adults after decompression.

Late fasciotomy is also associated with fracture-related complications: infection, delayed union and non-union are more common after fasciotomy for tibial fractures, partly because of the severity of the injury and partly because the fracture becomes open.

Missed or delayed compartment syndrome is one of the most frequent and costly causes of litigation in orthopaedic and trauma practice, and the legal argument almost always concerns delay. Clear documentation of examinations, times and decisions is the best defence and, more importantly, the best way to make sure that delay does not happen.`
        }
      ]
    },
    {
      title: 'Special Groups and Situations',
      content: `Compartment syndrome behaves differently, or is harder to diagnose, in several groups of patients. Recognising these groups is part of identifying risk.`,
      subsections: [
        {
          title: 'Children',
          content: `Children are at risk after supracondylar fractures of the humerus, forearm fractures (especially combined supracondylar and forearm fractures, the floating elbow), tibial fractures, intravenous infiltration and snakebite. They cannot reliably describe pain, and the classic signs are difficult to elicit.

Bae, Kadiyala and Waters (2001) described the three As as more useful early signs in children:

- **Anxiety**
- **Agitation**
- **Analgesic requirement increasing**

A child with a limb injury whose need for analgesia increases, or who becomes restless and inconsolable, should be examined urgently. Children appear to tolerate compartment syndrome better than adults and often have good outcomes after fasciotomy, even after some delay, though early decompression remains the goal. Normal resting compartment pressures may be slightly higher in children than in adults, so pressure readings must be interpreted with this in mind.

The supracondylar fracture deserves particular care: avoid casting the elbow in hyperflexion, check the radial pulse and the perfusion of the hand, and examine for anterior interosseous nerve function (the ability to make an OK sign) both before and after reduction.`
        },
        {
          title: 'The elderly and the anticoagulated',
          content: `Older patients have lower muscle mass and more compliant fascia, so compartment syndrome after fracture is less common than in young men. When it does occur, the causes are often different: prolonged immobilisation after a fall or stroke (lying on the floor for hours), anticoagulant or antiplatelet therapy, and complications of vascular procedures.

Anticoagulated patients can develop compartment syndrome after minor trauma or spontaneously. Reverse the anticoagulant according to the agent and indication (vitamin K and prothrombin complex concentrate or fresh frozen plasma for warfarin; specific reversal agents for direct oral anticoagulants where available), in discussion with the haematology team.

The elderly tolerate the fluid load of rhabdomyolysis treatment poorly, and hyperkalaemia and renal injury are more dangerous. Careful fluid balance, cardiac monitoring and early renal input are needed.`
        },
        {
          title: 'Pregnancy and prolonged positioning',
          content: `Compartment syndrome in pregnancy is uncommon, but pregnant women are exposed to the same causes as other patients, including trauma and snakebite. Three considerations apply:

- The lower diastolic blood pressure of mid-pregnancy reduces perfusion pressure, so the differential pressure threshold should be applied carefully using the woman's actual diastolic pressure.
- Aortocaval compression in the supine position reduces cardiac output; nurse the woman with left lateral tilt after mid-pregnancy.
- Prolonged lithotomy positioning during obstetric and gynaecological surgery, especially long operations with leg holders supporting the calves, is a recognised cause of well-leg compartment syndrome. The same risk applies in long urological, colorectal and orthopaedic procedures. Limit time in lithotomy, pad and support the legs correctly, lower the legs periodically in very long operations, and examine the calves after surgery.

Fasciotomy is not contraindicated in pregnancy; it should be performed as for any other patient, with obstetric involvement and fetal monitoring as appropriate.`
        },
        {
          title: 'Burns and electrical injury',
          content: `Circumferential full-thickness burns of a limb form a rigid, inelastic eschar. As the tissue underneath swells with burn oedema, the eschar acts like a tight cast, and limb perfusion fails. This is treated by **escharotomy**: incision through the burned skin into the subcutaneous fat, along the mid-medial and mid-lateral lines of the limb, avoiding superficial nerves. Escharotomy releases the skin; it does not release the fascia.

Electrical injury and deep burns that involve muscle can cause true subfascial compartment syndrome, because the current damages deep tissues more than the skin. These patients may need formal fasciotomy as well as escharotomy, and they are at high risk of rhabdomyolysis.

Burn swelling peaks in the first 24–48 hours, so limb perfusion must be checked frequently during that period, especially during large-volume resuscitation.`
        },
        {
          title: 'Snakebite',
          content: `Snakebite is a major cause of limb swelling in Nigeria, particularly in the savanna north where the carpet viper (Echis ocellatus) causes most envenoming, but also in the south. Viper envenoming causes dramatic swelling, blistering and coagulopathy, and the limb may look and feel tense.

True compartment syndrome after snakebite is uncommon, because most of the swelling is in the subcutaneous tissue rather than within the muscle compartments. The World Health Organization guidelines for snakebite in Africa emphasise that:

- Antivenom is the specific treatment; adequate doses of appropriate antivenom correct the coagulopathy and limit local tissue damage.
- Fasciotomy should not be performed unless there is objective evidence of raised compartment pressure, and never before the coagulopathy has been corrected, because operating on an incoagulable patient causes serious bleeding.
- Tight tourniquets, incisions and traditional remedies applied to the bite increase local damage and should be removed.

A tense limb after snakebite therefore calls for antivenom, correction of coagulopathy and careful assessment (ideally with pressure measurement) before any decision about fasciotomy.`
        },
        {
          title: 'Crush injury and prolonged compression',
          content: `Crush injury occurs when a limb is trapped, for example under a collapsed building, a vehicle or a fallen load, or when an unconscious patient lies on a limb for hours. When the pressure is released, reperfusion of the compressed muscle leads to swelling within the compartments and systemic release of potassium and myoglobin.

Management priorities:

1. Start intravenous fluids before release of the trapped limb whenever possible.
2. Monitor for hyperkalaemia and arrhythmia at and after release.
3. Treat rhabdomyolysis aggressively.
4. Assess every compartment for compartment syndrome; fasciotomy is performed for true compartment syndrome, but routine fasciotomy of crushed limbs without raised pressure is not recommended, because it exposes necrotic muscle to infection.

In mass casualty incidents, triage and early renal support decide outcomes for crush syndrome.`
        }
      ]
    },
    {
      title: 'Chronic Exertional Compartment Syndrome',
      content: `Chronic exertional compartment syndrome (CECS) is a reversible, exercise-induced rise in compartment pressure. It is a cause of exercise-related leg pain in runners, footballers and military recruits, and it is managed electively. It is included here so that it is not confused with acute compartment syndrome.

Key features:

- Recurrent, predictable aching, cramping or tightness in a compartment (most often the anterior and lateral compartments of the leg) that begins after a reproducible amount of exercise and resolves within minutes of stopping.
- Often bilateral; examination at rest is usually normal, though fascial hernias may be felt.
- Paraesthesia or weakness may occur during exercise.

Diagnosis is by measurement of compartment pressure before and after exercise. The modified criteria of Pedowitz and colleagues (1990) are the most widely quoted: any one of a resting pressure of 15 mmHg or more, a pressure of 30 mmHg or more one minute after exercise, or a pressure of 20 mmHg or more five minutes after exercise, in a patient with typical symptoms. These criteria have been criticised for overlapping with normal values, so they support rather than replace the history. MRI and other tests help exclude stress fractures and medial tibial stress syndrome.

| Feature | Acute compartment syndrome | Chronic exertional compartment syndrome |
|---|---|---|
| Cause | Trauma, ischaemia, compression | Repetitive exercise |
| Onset | Hours after injury | During exercise, resolving with rest |
| Course | Progressive and irreversible without treatment | Recurrent and reversible |
| Urgency | Surgical emergency | Elective |
| Treatment | Urgent open fasciotomy | Activity modification, physiotherapy; elective fasciotomy if symptoms persist |

Management begins with modification of activity and training, gait retraining and physiotherapy. Elective fasciotomy of the affected compartments is offered when conservative measures fail, with good results in most patients with anterior compartment disease.`
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Most of the principles of managing compartment syndrome need no technology: identify the patient at risk, examine repeatedly, release external compression, and decompress urgently. This makes compartment syndrome an area in which good practice is achievable in every Nigerian hospital, even when equipment is limited.`,
      subsections: [
        {
          title: 'Traditional bone setters and tight splints',
          content: `In Nigeria and across West Africa, many patients with fractures consult traditional bone setters before, or instead of, hospital care. Some use tight bamboo, wooden or cloth splints wrapped firmly around a fresh, swelling fracture, often without padding. This practice is a well-recognised cause of compartment syndrome, Volkmann ischaemic contracture and limb gangrene in Nigerian surgical practice, particularly in children with forearm and supracondylar fractures.

Practical responses:

- Ask every trauma patient whether they have been treated elsewhere, and remove any traditional splint immediately on arrival.
- Examine for established contracture or gangrene and document carefully.
- Educate patients and communities, and work with community leaders on referral of fractures to hospital early. Some programmes have trained traditional bone setters to recognise danger signs and refer early.`
        },
        {
          title: 'Diagnosis without pressure monitors',
          content: `Many hospitals in Nigeria lack hand-held compartment pressure monitors. Several options remain:

- Rely on clinical diagnosis in the conscious patient, which is adequate in most cases.
- Construct a pressure measuring system from an arterial line transducer, pressure tubing, a three-way tap and a needle, using the monitor in theatre or intensive care. This requires care with zeroing and levelling but provides useful readings.
- In the unconscious patient where no measurement is possible, adopt a lower threshold for fasciotomy in high-risk limbs, particularly when the compartment is tense and the injury severe.
- Use repeated examination by the same doctor, and involve nurses in hourly limb observations using a simple chart.`
        },
        {
          title: 'Delay, theatre access and cost',
          content: `Delays in Nigerian hospitals often arise from patients presenting late, from waiting for payment before surgery, from theatre availability and from the time it takes to obtain blood and consent. Departments can reduce these delays:

- Treat fasciotomy as an emergency procedure with the same priority as other limb- and life-threatening conditions.
- Make sure that the junior resident on call is trained and supported to perform a two-incision leg fasciotomy and a forearm fasciotomy, with senior supervision available.
- Establish emergency funding pathways or deferred payment for time-critical surgery where possible.
- Use low-cost wound care: saline-moistened dressings, shoelace closure with sutures or vessel loops, and locally made negative-pressure systems where safe and approved.
- Plan for the systemic consequences early: assess renal function and discuss with the renal team before the patient deteriorates, because dialysis may require transfer.`
        },
        {
          title: 'Teaching and quality improvement',
          content: `Every case of compartment syndrome is a chance to improve the system. Useful departmental measures include:

- A standard admission label and hourly observation chart for at-risk limbs.
- Teaching sessions for nurses and house officers on pain out of proportion, passive stretch and the dangers of relying on pulses.
- Audit of time from suspicion to fasciotomy and of outcomes, discussed at mortality and morbidity meetings.
- Clear guidance on the use of regional anaesthesia in high-risk limb injuries.
- Simulation and cadaveric or model training in fasciotomy technique for residents.`
        }
      ]
    }
  ],

  keyPoints: [
    'Acute compartment syndrome is raised pressure within a closed osteofascial space that compromises tissue perfusion; it is a surgical emergency.',
    'The tibial shaft fracture is the commonest cause, and young men are the group most at risk.',
    'Pain out of proportion to the injury and pain on passive stretch of the compartment muscles are the earliest and most useful clinical features.',
    'Distal pulses are usually present; a palpable pulse never excludes compartment syndrome, and an absent pulse suggests arterial injury.',
    'The differential pressure (diastolic blood pressure minus compartment pressure) of less than 30 mmHg is the accepted threshold for fasciotomy.',
    'Pressure measurement is most valuable in the unconscious, sedated, blocked or uncooperative patient and in equivocal cases; it must not delay surgery when the diagnosis is clinically clear.',
    'Immediate measures are to split the cast and all padding down to skin, keep the limb at heart level, correct hypotension and give oxygen.',
    'Fasciotomy is the definitive treatment and should be performed as soon as possible after the decision, with all compartments released through long incisions.',
    'Two-incision four-compartment fasciotomy is the standard approach in the leg; the deep posterior compartment is the one most often incompletely released.',
    'Fasciotomy wounds are left open, re-examined at about 48 hours, and closed later by delayed primary closure, gradual closure or skin grafting.',
    'Rhabdomyolysis, hyperkalaemia and acute kidney injury are life-threatening systemic complications that must be anticipated and treated.',
    'Late presentation with established necrosis and no function is a senior decision; fasciotomy of long-dead muscle can convert closed necrosis into infected necrosis.',
    'In Nigerian practice, tight traditional splints, late presentation and snakebite are important contributors and must be considered in every case.'
  ],

  examTips: [
    'When asked about the Ps, state clearly that pain out of proportion and pain on passive stretch are early, and that pallor, pulselessness and paralysis are late or absent; examiners want to know that you would not wait for them.',
    'Know the contents, nerve and passive stretch test for each of the four compartments of the leg; the anterior compartment with deep peroneal nerve and first web space sensation is a favourite.',
    'Be able to calculate the differential pressure from given values and state that fasciotomy is indicated when it is below 30 mmHg.',
    'In viva questions on a patient with a tibial fracture in a cast and increasing pain, describe the first actions in order: split the cast and padding to skin, limb at heart level, correct hypotension, inform senior, prepare for fasciotomy.',
    'Describe the two incisions of leg fasciotomy with landmarks and the structures at risk (superficial peroneal nerve laterally, saphenous vein and nerve medially) and how the deep posterior compartment is reached.',
    'For forearm compartment syndrome, mention release of the lacertus fibrosus, the deep volar compartment and the carpal tunnel.',
    'Know the three As in children and the management of supracondylar fractures to prevent Volkmann contracture.'
  ],

  clinicalPearls: [
    'A patient who needs more and more analgesia for a limb injury needs an examination, not a stronger prescription.',
    'Blood-soaked padding dries into a rigid ring; splitting the plaster without cutting the padding down to skin leaves the constriction in place.',
    'Elevating a limb with suspected compartment syndrome makes it worse; keep it at the level of the heart.',
    'An open fracture does not decompress the compartments; compartment syndrome is well recognised in open tibial fractures.',
    'During anaesthesia the diastolic pressure is often low, so an intraoperative differential pressure may be falsely reassuring or alarming; repeat after the anaesthetic if the clinical picture is unclear.',
    'In the deep posterior compartment, you have not released it until you have seen the deep flexor muscles under the soleus.',
    'Tell the anaesthetist before decompressing a large or long-ischaemic compartment, because potassium can surge at reperfusion.',
    'After snakebite, give antivenom and correct coagulopathy before even considering fasciotomy; most tense limbs settle without surgery.'
  ],

  commonMistakes: [
    'Using a palpable distal pulse or good capillary refill to exclude compartment syndrome.',
    'Waiting for paralysis, pallor or pulselessness before acting, by which time irreversible damage has usually occurred.',
    'Splitting the cast but leaving the padding and bandages intact, or elevating the limb high on pillows.',
    'Delaying fasciotomy to obtain pressure measurements in a conscious patient with an obvious clinical picture.',
    'Using small incisions or failing to release all four compartments of the leg, particularly the deep posterior compartment.',
    'Closing the fasciotomy skin or fascia primarily at the first operation, or closing it later under tension.',
    'Forgetting the systemic effects: not checking potassium, CK and renal function or not maintaining a high urine output after decompression.',
    'Using a dense regional block or epidural in a high-risk limb injury without planning how the limb will be monitored.',
    'Performing fasciotomy after snakebite in a patient whose coagulopathy has not been corrected.'
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW (eds). Bailey and Love\'s Short Practice of Surgery, 28th edition. Boca Raton: CRC Press; 2023.',
    'Tornetta P III, Ricci WM, Ostrum RF, McQueen MM, McKee MD, Court-Brown CM (eds). Rockwood and Green\'s Fractures in Adults, 9th edition. Philadelphia: Wolters Kluwer; 2020.',
    'Blom A, Warwick D, Whitehouse M (eds). Apley and Solomon\'s System of Orthopaedics and Trauma, 10th edition. Boca Raton: CRC Press; 2018.',
    'British Orthopaedic Association. BOAST: Diagnosis and Management of Compartment Syndrome of the Limbs. British Orthopaedic Association Standards for Trauma; 2016.',
    'McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures: the pressure threshold for decompression. Journal of Bone and Joint Surgery (British). 1996;78(1):99–104.',
    'McQueen MM, Gaston P, Court-Brown CM. Acute compartment syndrome: who is at risk? Journal of Bone and Joint Surgery (British). 2000;82(2):200–203.',
    'Whitesides TE, Haney TC, Morimoto K, Harada H. Tissue pressure measurements as a determinant for the need of fasciotomy. Clinical Orthopaedics and Related Research. 1975;(113):43–51.',
    'Matsen FA. Compartmental syndrome: an unified concept. Clinical Orthopaedics and Related Research. 1975;(113):8–14.',
    'McQueen MM, Duckworth AD, Aitken SA, Court-Brown CM. The estimated sensitivity and specificity of compartment pressure monitoring for acute compartment syndrome. Journal of Bone and Joint Surgery (American). 2013;95(8):673–677.',
    'Pedowitz RA, Hargens AR, Mubarak SJ, Gershuni DH. Modified criteria for the objective diagnosis of chronic compartment syndrome of the leg. American Journal of Sports Medicine. 1990;18(1):35–40.',
    'Ulmer T. The clinical diagnosis of compartment syndrome of the lower leg: are clinical findings predictive of the disorder? Journal of Orthopaedic Trauma. 2002;16(8):572–577.',
    'Bae DS, Kadiyala RK, Waters PM. Acute compartment syndrome in children: contemporary diagnosis, treatment, and outcome. Journal of Pediatric Orthopaedics. 2001;21(5):680–688.',
    'Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. New England Journal of Medicine. 2009;361(1):62–72.',
    'World Health Organization Regional Office for Africa. Guidelines for the Prevention and Clinical Management of Snakebite in Africa. Brazzaville: WHO; 2010.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual, 10th edition. Chicago: American College of Surgeons; 2018.'
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 26-year-old man has a closed tibial shaft fracture treated in an above-knee backslab. Six hours later he needs repeated doses of opioid analgesia and screams when the nurse moves his toes. The dorsalis pedis pulse is easily palpable and capillary refill is 2 seconds. What is the most appropriate interpretation?',
      options: [
        'Compartment syndrome is excluded because the pulse is present',
        'The findings are explained by fracture pain and need stronger analgesia',
        'Compartment syndrome is likely despite the palpable pulse',
        'An arterial injury is the most likely diagnosis',
        'A deep vein thrombosis should be excluded by Doppler first'
      ],
      correctAnswer: 2,
      explanation: 'Escalating analgesic requirement and pain on passive stretch are the earliest and most useful features of compartment syndrome. Pulses are usually present because the problem is failure of capillary perfusion, not occlusion of large arteries. Attributing the pain to the fracture and increasing analgesia is the classic error that leads to a missed diagnosis. An arterial injury would usually cause an absent pulse and a pale cold foot. Deep vein thrombosis is unlikely so soon and does not cause severe pain on passive toe movement.'
    },
    {
      id: 'q2',
      question: 'A house officer is called to see a 30-year-old woman with a forearm fracture in a full plaster cast who has severe, worsening pain and numb fingers. What is the first action?',
      options: [
        'Split the cast and all underlying padding down to skin along its full length',
        'Elevate the arm on two pillows above the level of the heart',
        'Give intravenous morphine and review in one hour',
        'Request a compartment pressure measurement before doing anything else',
        'Arrange a radiograph to check the position of the fracture'
      ],
      correctAnswer: 0,
      explanation: 'The first step in suspected compartment syndrome is to remove all external compression, including the padding, which can be as constricting as the plaster once soaked with blood. Elevation above the heart lowers arterial inflow pressure without reducing compartment pressure and worsens perfusion. Analgesia alone delays diagnosis. Pressure measurement should not delay simple measures, and in a conscious patient with clear features is not necessary. A radiograph does not address the threat to the limb and wastes time.'
    },
    {
      id: 'q3',
      question: 'A ventilated polytrauma patient in intensive care has a tibial fracture. Anterior compartment pressure is 42 mmHg. Blood pressure is 140/80 mmHg. Repeated readings over two hours are similar. What is the differential pressure and the correct action?',
      options: [
        '98 mmHg; no action needed',
        '42 mmHg; observe because it is above 30 mmHg',
        '60 mmHg; continue monitoring',
        '18 mmHg; observe because the absolute pressure is below 45 mmHg',
        '38 mmHg; continue monitoring because the differential pressure is above 30 mmHg'
      ],
      correctAnswer: 4,
      explanation: 'The differential pressure is diastolic pressure minus compartment pressure: 80 minus 42 gives 38 mmHg. As this is above the 30 mmHg threshold, perfusion is maintained and monitoring should continue, with fasciotomy if the gradient falls below 30 mmHg. Using the absolute compartment pressure of 42 mmHg alone would lead to an unnecessary fasciotomy in a patient with good perfusion. The value of 98 mmHg wrongly subtracts from the systolic pressure, 60 mmHg is simply the pulse pressure, and 18 mmHg is arithmetically wrong.'
    },
    {
      id: 'q4',
      question: 'In a patient with anterior compartment syndrome of the leg, which clinical finding is most characteristic?',
      options: [
        'Numbness of the sole of the foot',
        'Numbness of the first web space on the dorsum of the foot',
        'Numbness along the lateral border of the foot',
        'Weakness of plantar flexion of the ankle',
        'Pain on passive dorsiflexion of the ankle'
      ],
      correctAnswer: 1,
      explanation: 'The anterior compartment contains the deep peroneal nerve, which supplies sensation to the first web space, so numbness there is characteristic. Pain is produced by passive plantar flexion of the ankle and toes, which stretches the anterior compartment muscles, not passive dorsiflexion, which stretches the posterior muscles. Sole numbness indicates the tibial nerve in the deep posterior compartment. Lateral foot numbness relates to the sural nerve. Weak plantar flexion reflects posterior compartment involvement.'
    },
    {
      id: 'q5',
      question: 'During a two-incision fasciotomy of the leg, which structure is most at risk when releasing the lateral compartment in the distal third of the leg?',
      options: [
        'Common peroneal nerve at the fibular neck',
        'Long saphenous vein',
        'Tibial nerve',
        'Superficial peroneal nerve',
        'Sural nerve'
      ],
      correctAnswer: 3,
      explanation: 'The superficial peroneal nerve runs in the lateral compartment and pierces the deep fascia roughly 10–15 cm above the lateral malleolus, making it vulnerable during distal release of the lateral compartment. The common peroneal nerve is at risk near the fibular neck, but the standard anterolateral incision does not usually extend that far proximally and posteriorly. The long saphenous vein is at risk in the posteromedial incision. The tibial nerve lies deep in the posterior compartment. The sural nerve lies posteriorly.'
    },
    {
      id: 'q6',
      question: 'A 35-year-old man has a two-incision fasciotomy for compartment syndrome after a tibial plateau fracture. Two days later the anterior and lateral muscles are healthy, but he has persistent numbness of the sole and weak toe flexion. What is the most likely explanation?',
      options: [
        'Incomplete release of the deep posterior compartment',
        'Injury to the superficial peroneal nerve during surgery',
        'Incomplete release of the lateral compartment',
        'A missed deep vein thrombosis',
        'Expected postoperative neuropraxia of the deep peroneal nerve'
      ],
      correctAnswer: 0,
      explanation: 'The deep posterior compartment contains the tibial nerve, which supplies sensation to the sole, and the long toe flexors. It is the compartment most often incompletely released because it lies deep to the soleus and must be entered deliberately by detaching the soleus from the tibia. Superficial peroneal nerve injury causes dorsal foot numbness. The lateral compartment does not contain toe flexors. Deep peroneal neuropraxia affects the first web space and dorsiflexion. Deep vein thrombosis does not cause this deficit.'
    },
    {
      id: 'q7',
      question: 'A 7-year-old boy has a displaced supracondylar fracture of the humerus treated by closed reduction and wiring. Overnight he becomes restless and agitated and needs more analgesia than expected. The radial pulse is present. What is the most appropriate next step?',
      options: [
        'Sedate him and review in the morning',
        'Reassure the parents that pain is normal after fracture surgery',
        'Examine the forearm urgently for compartment syndrome',
        'Arrange a radiograph to confirm the wire position',
        'Change his analgesia to a stronger opioid'
      ],
      correctAnswer: 2,
      explanation: 'In children the three As, anxiety, agitation and an increasing analgesic requirement, are early signs of compartment syndrome and are more reliable than asking a child to describe their pain. Supracondylar fractures are a classic cause of forearm compartment syndrome and Volkmann contracture. The radial pulse does not exclude it. Sedation, reassurance and stronger analgesia all mask the diagnosis and delay treatment. A radiograph does not address the most dangerous possibility.'
    },
    {
      id: 'q8',
      question: 'Why should a limb with suspected compartment syndrome not be elevated above the level of the heart?',
      options: [
        'Elevation increases venous outflow and causes fluid overload',
        'Elevation increases compartment pressure directly',
        'Elevation causes deep vein thrombosis',
        'Elevation increases the risk of fracture displacement',
        'Elevation lowers arterial pressure in the limb and reduces the arteriovenous gradient'
      ],
      correctAnswer: 4,
      explanation: 'According to the arteriovenous gradient theory, perfusion depends on the difference between arterial and venous pressure within the compartment. Elevation lowers local arterial pressure while compartment pressure is unchanged, so the gradient falls and perfusion worsens. Elevation does not significantly increase compartment pressure directly. Improved venous outflow does not cause fluid overload. Elevation does not cause thrombosis or fracture displacement in any meaningful way. The limb should be kept at heart level.'
    },
    {
      id: 'q9',
      question: 'A 22-year-old man with a crush injury of both legs undergoes fasciotomy. Shortly after decompression, the monitor shows peaked T waves and broad QRS complexes. Serum potassium is 7.4 mmol/L. What is the first drug to give?',
      options: [
        'Intravenous furosemide',
        'Intravenous calcium gluconate 10%',
        'Intravenous soluble insulin with glucose',
        'Intravenous sodium bicarbonate',
        'Oral potassium binder'
      ],
      correctAnswer: 1,
      explanation: 'Reperfusion after decompression of large muscle masses releases potassium. With ECG changes, the first priority is to stabilise the myocardium with intravenous calcium gluconate or calcium chloride; it does not lower potassium but protects against arrhythmia. Insulin with glucose and nebulised salbutamol shift potassium into cells and follow immediately. Bicarbonate has a limited role. Furosemide and oral binders act too slowly and do not address the immediate risk of cardiac arrest.'
    },
    {
      id: 'q10',
      question: 'A 40-year-old man presents four days after a forearm crush injury that was treated by a traditional bone setter with tight splints. The forearm is hard, there is no active finger movement, and the hand is numb. CK is markedly raised, and renal function is mildly impaired. What is the most appropriate management of the forearm?',
      options: [
        'Immediate volar and dorsal fasciotomy',
        'Fasciotomy after correction of the renal function',
        'Above-elbow amputation',
        'Senior review with non-operative management of the compartment and treatment of the systemic effects',
        'Discharge with physiotherapy'
      ],
      correctAnswer: 3,
      explanation: 'This is established compartment syndrome with prolonged ischaemia and no residual function. Fasciotomy at this stage does not restore function and converts closed necrosis into an open wound with a high risk of infection, sepsis and amputation, so a senior decision is usually for non-operative management of the compartment, treatment of rhabdomyolysis and later reconstruction. Amputation is not indicated without infection or gangrene. Discharge ignores the systemic danger. Delaying fasciotomy for renal correction is still the wrong approach.'
    },
    {
      id: 'q11',
      question: 'Which compartment of the forearm is most often affected in compartment syndrome and Volkmann ischaemic contracture?',
      options: [
        'Dorsal compartment',
        'Deep volar compartment',
        'Mobile wad',
        'Superficial volar compartment',
        'Hypothenar compartment'
      ],
      correctAnswer: 1,
      explanation: 'The deep volar compartment, containing flexor digitorum profundus, flexor pollicis longus and pronator quadratus, lies close to the bone and the anterior interosseous vessels and is the most vulnerable to ischaemia. These are the muscles most often found necrotic in Volkmann contracture. The superficial volar compartment is less often affected. The dorsal compartment and mobile wad are less frequently involved. The hypothenar compartment belongs to the hand.'
    },
    {
      id: 'q12',
      question: 'A 28-year-old woman has a carpet viper bite on the leg. The limb is tense, swollen and blistered, and her blood does not clot in a 20-minute whole blood clotting test. What is the most appropriate next step?',
      options: [
        'Immediate four-compartment fasciotomy',
        'Application of a tourniquet above the swelling',
        'Incision of the bite site to remove venom',
        'Elevation of the leg on several pillows and observation alone',
        'Antivenom and correction of coagulopathy before any decision about fasciotomy'
      ],
      correctAnswer: 4,
      explanation: 'Carpet viper envenoming causes local swelling and coagulopathy. Antivenom is the specific treatment and corrects the coagulopathy and limits local damage. True compartment syndrome is uncommon after snakebite, and fasciotomy should be considered only with objective evidence of raised compartment pressure and after the coagulopathy is corrected, otherwise serious bleeding follows. Tourniquets and incisions increase local damage. Observation without antivenom ignores the coagulopathy, which can be fatal.'
    },
    {
      id: 'q13',
      question: 'A 31-year-old man has an open tibial fracture with a 3 cm wound. The emergency doctor says compartment syndrome is impossible because the wound has decompressed the leg. What is the correct statement?',
      options: [
        'Compartment syndrome can occur in open fractures because the wound rarely decompresses all compartments',
        'Compartment syndrome cannot occur in open fractures',
        'Only the anterior compartment can develop compartment syndrome in open fractures',
        'Open fractures decompress compartments within 24 hours',
        'Antibiotics prevent compartment syndrome in open fractures'
      ],
      correctAnswer: 0,
      explanation: 'An open fracture does not protect against compartment syndrome. The traumatic wound usually opens only a small part of one compartment, leaving others closed, and the high energy of injury increases the risk. Patients with open fractures need the same vigilance as those with closed fractures. The other statements are wrong: any compartment can be affected, there is no time-related decompression, and antibiotics do not influence compartment pressure.'
    },
    {
      id: 'q14',
      question: 'Which feature best distinguishes a peripheral nerve injury from compartment syndrome after a fracture?',
      options: [
        'Presence of paraesthesia',
        'Presence of weakness',
        'Absent distal pulses',
        'A deficit present from the time of injury that does not progress',
        'Swelling around the fracture'
      ],
      correctAnswer: 3,
      explanation: 'A nerve injury at the time of a fracture produces an immediate deficit that does not progress, with a soft compartment and no escalating pain or pain on passive stretch. Compartment syndrome is progressive, with escalating pain and a tense compartment. Paraesthesia and weakness can occur in both. Absent pulses suggest arterial injury rather than either condition. Swelling is present with any fracture. Documenting the neurological examination on arrival allows later changes to be recognised.'
    },
    {
      id: 'q15',
      question: 'A 27-year-old man has intramedullary nailing of a high-energy tibial shaft fracture. The anaesthetist proposes a continuous lumbar epidural infusion of concentrated local anaesthetic for postoperative analgesia. What is the main concern for the leg?',
      options: [
        'The epidural will increase bleeding from the fracture site',
        'The epidural will cause deep vein thrombosis',
        'The epidural may mask the pain of developing compartment syndrome',
        'The epidural will raise compartment pressure',
        'The epidural will make the pulse impalpable'
      ],
      correctAnswer: 2,
      explanation: 'Dense regional anaesthesia, particularly epidural infusions of concentrated local anaesthetic and continuous sciatic blocks, can mask the pain that is the earliest symptom of compartment syndrome and delay diagnosis. In high-risk limb injuries many surgeons avoid dense blocks or insist on low-concentration infusions with close observation, sometimes with pressure monitoring. An epidural does not raise compartment pressure, cause thrombosis or make the pulse impalpable, and it does not meaningfully increase fracture bleeding in a patient with normal clotting.'
    },
    {
      id: 'q16',
      question: 'A fasciotomy of the leg was performed 48 hours ago for compartment syndrome. At the second look, all muscles are viable, but the wounds cannot be closed without tension. What is the most appropriate next step?',
      options: [
        'Primary closure under tension',
        'Closure of the fascia only',
        'Below-knee amputation',
        'Leave the wounds open permanently',
        'Continued dressings with gradual closure or later skin grafting'
      ],
      correctAnswer: 4,
      explanation: 'Fasciotomy wounds are closed only when this can be done without tension, usually after the swelling settles. Gradual closure techniques, such as the shoelace method, or split-thickness skin grafting are used when direct closure is not possible. Closing under tension can recreate compartment syndrome. The fascia is never closed. Amputation is not indicated when the muscle is viable. Leaving wounds open permanently prolongs morbidity and infection risk.'
    },
    {
      id: 'q17',
      question: 'A 68-year-old woman on warfarin presents with severe pain and swelling of the calf after a minor fall. INR is 5.2. The calf is tense, and passive toe movement is very painful. What is the most appropriate management?',
      options: [
        'Reverse anticoagulation and proceed to urgent fasciotomy',
        'Start heparin for presumed deep vein thrombosis',
        'Elevate the leg and give analgesia',
        'Arrange MRI of the calf',
        'Withhold warfarin and observe'
      ],
      correctAnswer: 0,
      explanation: 'Anticoagulated patients can develop compartment syndrome after minor trauma because of bleeding into the muscles. The clinical features here are typical. Management is urgent reversal of anticoagulation, with vitamin K and prothrombin complex concentrate or fresh frozen plasma, followed by fasciotomy. Starting heparin would increase bleeding. Elevation is harmful. MRI delays treatment. Withholding warfarin alone does not address the threat to the limb.'
    },
    {
      id: 'q18',
      question: 'What is the most important prognostic factor in acute compartment syndrome?',
      options: [
        'The patient\'s age',
        'The type of fracture',
        'The time from onset of critical ischaemia to decompression',
        'The absolute compartment pressure at diagnosis',
        'The length of the fasciotomy incisions'
      ],
      correctAnswer: 2,
      explanation: 'Outcome depends mainly on the duration of ischaemia before decompression. Muscle and nerve damage becomes irreversible after roughly six to eight hours, so delay is strongly associated with permanent deficit, contracture, infection and amputation. Age influences risk and outcome but less than delay. Fracture type affects risk but not prognosis after diagnosis as much as timing. The absolute pressure alone is less informative than the differential pressure. Incision length matters for adequate release but is not the main prognostic factor.'
    },
    {
      id: 'q19',
      question: 'Which statement about creatine kinase (CK) in compartment syndrome is correct?',
      options: [
        'A normal CK excludes compartment syndrome',
        'CK reflects muscle injury and helps detect rhabdomyolysis but does not diagnose compartment syndrome',
        'CK is the main diagnostic test for compartment syndrome',
        'CK rises only after fasciotomy',
        'CK should be measured only in children'
      ],
      correctAnswer: 1,
      explanation: 'CK rises with muscle injury from many causes, including the original trauma. It helps detect and monitor rhabdomyolysis and the risk of acute kidney injury, but it neither confirms nor excludes compartment syndrome, which is diagnosed clinically and by pressure measurement. Early compartment syndrome may occur with a modest CK. CK rises before fasciotomy as muscle becomes ischaemic. It is relevant in patients of all ages.'
    },
    {
      id: 'q20',
      question: 'A 50-year-old man has a long colorectal operation in the lithotomy position. Postoperatively he complains of severe pain in both calves, which are tense. What is the most likely diagnosis?',
      options: [
        'Bilateral deep vein thrombosis',
        'Peroneal nerve palsy',
        'Muscle cramps from electrolyte disturbance',
        'Well-leg compartment syndrome from prolonged lithotomy positioning',
        'Pressure sores on the calves'
      ],
      correctAnswer: 3,
      explanation: 'Prolonged lithotomy positioning, especially with calf-supporting leg holders, is a recognised cause of well-leg compartment syndrome. The legs are elevated, reducing perfusion pressure, and direct pressure on the calves adds to the problem; reperfusion after the legs are lowered causes swelling. Deep vein thrombosis is unlikely so soon after surgery and does not cause tense compartments. Peroneal nerve palsy causes foot drop without tense compartments. Cramps and pressure sores do not explain the findings.'
    },
    {
      id: 'q21',
      question: 'A 25-year-old man has had a popliteal artery repair after six hours of ischaemia following a knee dislocation. What is the most appropriate additional step at the time of surgery?',
      options: [
        'Apply a tight compression bandage to reduce swelling',
        'Elevate the leg above the heart postoperatively',
        'Measure the CK and wait for symptoms',
        'Consider prophylactic four-compartment fasciotomy',
        'Give a regional nerve block for postoperative pain'
      ],
      correctAnswer: 3,
      explanation: 'Reperfusion after prolonged ischaemia causes swelling and a high risk of compartment syndrome. Prophylactic four-compartment fasciotomy at the time of vascular repair is often performed in this situation, particularly after several hours of ischaemia. Compression bandages and elevation would worsen perfusion. Waiting for symptoms risks a missed diagnosis, especially in a sedated patient. A regional block would mask the pain of developing compartment syndrome.'
    },
    {
      id: 'q22',
      question: 'Which structure must be divided at the elbow during volar forearm fasciotomy?',
      options: [
        'Biceps tendon',
        'Lacertus fibrosus',
        'Brachialis muscle',
        'Medial intermuscular septum',
        'Pronator teres origin'
      ],
      correctAnswer: 1,
      explanation: 'The lacertus fibrosus, or bicipital aponeurosis, crosses the brachial artery and median nerve at the elbow and can compress them; it must be divided during volar forearm fasciotomy. The biceps tendon is preserved. The brachialis lies deeper and is not routinely divided. The medial intermuscular septum is in the arm. Pronator teres is a superficial flexor and is not detached routinely during fasciotomy.'
    },
    {
      id: 'q23',
      question: 'A 30-year-old man has circumferential full-thickness burns of the forearm. The hand becomes cold and numb six hours after injury during fluid resuscitation. What is the most appropriate procedure?',
      options: [
        'Fasciotomy of all forearm compartments as the first step',
        'Elevation and observation',
        'Excision of the burn and skin grafting immediately',
        'Amputation',
        'Escharotomy along the mid-medial and mid-lateral lines of the limb'
      ],
      correctAnswer: 4,
      explanation: 'Circumferential full-thickness burns form a rigid eschar that constricts the limb as burn oedema develops. Escharotomy, incising the burned skin into the subcutaneous fat along the mid-medial and mid-lateral lines, releases the constriction. Fasciotomy is needed only if there is true subfascial compartment syndrome, as in electrical injury or deep muscle burns. Elevation and observation are inadequate when perfusion is compromised. Immediate excision and grafting is not the emergency measure, and amputation is not indicated.'
    },
    {
      id: 'q24',
      question: 'What is the main reason fasciotomy is not routinely performed on a crushed limb without raised compartment pressure?',
      options: [
        'It exposes necrotic muscle to infection without improving outcome',
        'It increases the risk of hyperkalaemia',
        'It causes acute kidney injury',
        'It is technically impossible in crushed limbs',
        'It delays fluid resuscitation'
      ],
      correctAnswer: 0,
      explanation: 'In crush injury, routine fasciotomy without true compartment syndrome opens necrotic muscle to infection and sepsis without improving muscle survival or systemic outcome. Fasciotomy is performed when there is clinical or pressure evidence of compartment syndrome. Fasciotomy itself does not cause kidney injury; the systemic effects come from the muscle injury and reperfusion. It is technically possible and does not delay fluids, which should start before release of the limb.'
    },
    {
      id: 'q25',
      question: 'A 19-year-old runner has recurrent anterior leg pain that begins after 15 minutes of running and resolves within minutes of stopping. Examination at rest is normal. What is the most likely diagnosis and appropriate investigation?',
      options: [
        'Acute compartment syndrome; urgent fasciotomy',
        'Stress fracture of the tibia; no investigation needed',
        'Chronic exertional compartment syndrome; compartment pressure measurement before and after exercise',
        'Deep vein thrombosis; Doppler ultrasound',
        'Popliteal artery entrapment; no investigation needed'
      ],
      correctAnswer: 2,
      explanation: 'Recurrent, predictable exercise-induced pain that resolves with rest, with a normal examination at rest, is typical of chronic exertional compartment syndrome. Diagnosis is confirmed by compartment pressure measurement before and after exercise. Acute compartment syndrome is progressive and follows injury. A stress fracture usually causes localised bony tenderness and pain that persists with activity, and needs imaging. Deep vein thrombosis does not resolve within minutes of rest. Popliteal artery entrapment can mimic this but requires investigation.'
    }
  ]
};

export default article;
