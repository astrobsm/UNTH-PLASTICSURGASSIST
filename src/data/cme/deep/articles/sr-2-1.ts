import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Lower Limb Reconstruction: Open Fractures, Soft Tissue Cover and Limb Salvage',
  overview: `Lower limb reconstruction is the restoration of a stable, durable, sensate where possible, and functional limb after loss of skin, soft tissue, bone or vessels. In everyday practice in a Nigerian teaching hospital it means, above all, the open fracture of the tibia: a young man thrown from a commercial motorcycle, a bus passenger crushed in a collision, a farmer injured by machinery, or a patient who arrives a fortnight after injury with an infected wound and dead bone after treatment by a traditional bone setter. The same principles also apply to degloving injuries, tumour excision defects, chronic osteomyelitis, unstable scars, pressure and diabetic ulcers, and exposed orthopaedic hardware.

The tibia is the long bone most often fractured open, and its anteromedial surface lies directly beneath skin, with no muscle cover. That single anatomical fact explains why so many tibial fractures need plastic surgical input: once periosteum is stripped and the thin skin is lost, the bone cannot be grafted, it cannot heal reliably, and it becomes infected. Bone and soft tissue are therefore a single problem. The modern answer is the orthoplastic approach: orthopaedic and plastic surgeons plan and operate together from the first debridement, so that skeletal stabilisation and soft tissue cover are designed as one reconstruction rather than as two separate operations performed by teams who do not talk to each other.

For the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, this topic is examined in three ways. The first is classification: you must use the Gustilo–Anderson system correctly, know its weaknesses, and be able to describe newer scores such as the Ganga Hospital Open Injury Score and the Mangled Extremity Severity Score. The second is sequence and timing: what must happen in the emergency room, when debridement and cover should take place, and why Godina's work on early free flaps still shapes practice. The third is judgement: choosing the right flap for each zone of the leg and foot, managing bone defects, recognising when salvage is unwise, and adapting all of this to a setting with limited theatre time, intermittent microsurgical capacity, and patients who present late.

This lecture moves from definitions and epidemiology through applied anatomy, classification, emergency care, debridement and timing, to reconstructive options by zone, free tissue transfer, bone reconstruction, the salvage versus amputation decision, complications, special groups and practice in resource-limited settings.`,
  learningObjectives: [
    'Define the orthoplastic approach and explain why soft tissue and skeletal management of an open fracture must be planned together',
    'Classify open fractures with the Gustilo–Anderson system and describe the strengths and weaknesses of the Ganga Hospital Open Injury Score, the OTA Open Fracture Classification and the MESS',
    'Describe the emergency management of an open lower limb fracture, including antibiotic prophylaxis, tetanus prophylaxis, vascular assessment and recognition of compartment syndrome',
    'Plan and perform a systematic debridement and explain the evidence on timing of debridement, definitive fixation and soft tissue cover',
    'Select appropriate local, regional and free flaps for defects of the thigh, knee, each third of the leg, the ankle and the foot',
    'Outline the principles of free tissue transfer in the traumatised leg, including choice of recipient vessels and the zone of injury',
    'Compare the induced membrane technique, distraction osteogenesis and vascularised fibula transfer for segmental bone loss',
    'Apply the evidence from the LEAP study to the decision between limb salvage and primary amputation',
    'Recognise and manage the major complications: fracture-related infection, flap failure, non-union and chronic osteomyelitis',
    'Adapt lower limb reconstruction to children, the elderly and resource-limited West African practice'
  ],
  sections: [
    {
      title: 'Definitions, Orthoplastic Concept and Burden',
      content: `A shared vocabulary avoids confusion between teams and in the examination hall.

| Term | Meaning |
| --- | --- |
| Open fracture | A fracture that communicates with the outside through a breach in skin or mucosa |
| Zone of injury | The volume of tissue damaged by the injuring energy, which is always larger than the visible wound |
| Debridement | Excision of all dead, devitalised and contaminated tissue, including bone, back to bleeding healthy tissue |
| Definitive cover | The final soft tissue closure: primary closure, skin graft, local flap or free flap |
| Orthoplastic approach | Joint orthopaedic and plastic surgical planning and operating from the first debridement |
| Fix and flap | Definitive internal fixation and flap cover performed at the same operation |
| Limb salvage | Retention of the injured limb through reconstruction rather than amputation |
| Mangled extremity | A limb with severe injury to at least three of the four tissue systems: skin and soft tissue, bone, vessels and nerves |

**The orthoplastic principle.** Bone heals only in a well vascularised, infection free soft tissue envelope, and soft tissue reconstruction is only durable over a stable skeleton. Decisions made by one team constrain the other. A fixation plate placed through a long anteromedial incision may destroy the perforators on which a propeller flap depends. An external fixator pin placed in the wrong place may block the arc of a gastrocnemius flap or the access to the posterior tibial vessels for a free flap. A fracture that is shortened deliberately to close a wound may be reconstructed better than one that is held out to length with a large gap. For these reasons the British Orthopaedic Association and the British Association of Plastic, Reconstructive and Aesthetic Surgeons recommend that severe open fractures be managed in centres where both specialties work together, with a joint plan made at the first debridement.

**Goals of lower limb reconstruction.** The aims, in order of priority, are life before limb; a healed, infection free skeleton; durable soft tissue cover that tolerates shoes, weight bearing and future operations; protective sensation of the sole; a functional range of movement at the knee and ankle; acceptable appearance and a tolerable donor site; and an early return to work. The patient's own goals and circumstances, especially occupation and access to rehabilitation and prostheses, must shape every decision.`,
      subsections: [
        {
          title: 'Indications for plastic surgical input',
          content: `A plastic surgeon should be involved early in the following situations.

- Any Gustilo type III open fracture of the tibia, and any open fracture where the wound cannot be closed primarily without tension after debridement.
- Exposed bone without periosteum, exposed tendon without paratenon, exposed joint or exposed metalwork.
- Degloving injuries, whether open or closed (the Morel-Lavallée lesion is a closed internal degloving).
- Segmental bone loss or a predicted need for vascularised bone.
- Vascular injury requiring repair, especially when flap cover will also be needed.
- Late presentation with infection, skin necrosis or osteomyelitis.
- Chronic wounds over the leg and foot: unstable scars, Marjolin's ulcer, pressure and diabetic ulcers.`
        },
        {
          title: 'The reconstructive ladder and elevator',
          content: `The traditional reconstructive ladder runs from healing by secondary intention, through primary closure, skin grafts and local flaps, to distant and free flaps. In the lower limb a strict ladder can mislead. A defect with exposed tibia without periosteum cannot be grafted, so a surgeon who climbs one rung at a time wastes days and invites infection. The concept of the reconstructive elevator, described by Gottlieb and Krieger, accepts that the surgeon should go directly to the rung that gives the best result, even if it is the most complex. In the leg this frequently means going straight to a free flap for a distal third defect, rather than attempting a doubtful local flap within the zone of injury.

The reconstructive matrix adds further dimensions: patient factors (age, comorbidity, smoking), technical complexity, available skills and resources, and the patient's wishes. In a resource-limited setting the best option is the one that can actually be delivered safely, on time, by the available team, which may be a reliable pedicled flap rather than a free flap that cannot be monitored overnight.`
        },
        {
          title: 'Epidemiology and burden of injury',
          content: `**Global burden.** Road traffic crashes kill about 1.2 million people each year according to the World Health Organization's Global Status Report on Road Safety 2023, and tens of millions more are injured. Low and middle income countries carry the great majority of these deaths despite owning a smaller share of the world's vehicles. Lower limb injuries are among the commonest serious non-fatal injuries, and open tibial fractures are the commonest open long bone fractures in most published series. They affect predominantly young men in their economically productive years, so the social and economic consequences of a poor outcome fall on whole families.

**Nigeria and West Africa.** Nigerian hospital series consistently report road traffic crashes as the leading cause of open fractures, with commercial motorcycles prominent among the mechanisms, and with pedestrians and motorcycle passengers frequently involved. Other important mechanisms include falls, gunshot injuries, machinery and farm injuries, and crush injuries from building collapse. Several features of the local pattern shape reconstructive practice.

- Late presentation is common, because of distance, cost, insecurity and initial treatment elsewhere.
- Traditional bone setters treat a large share of fractures; complications seen in Nigerian practice include limb gangrene from tight splints, chronic osteomyelitis, malunion and non-union, and neglected open wounds.
- Many patients pay out of pocket, which affects the choice between a long salvage pathway and amputation.
- Microsurgical capacity is concentrated in a small number of centres, and theatre and intensive care access are limited, so pedicled flaps remain the workhorses.
- Prosthetic services are limited and often expensive, which weighs in the salvage versus amputation discussion in a way that differs from high income settings.

Accurate national figures for incidence and outcome are not available, and you should not quote invented numbers in an examination. It is better to state the pattern and the reasons, and to cite the specific local study you know if asked.`
        },
        {
          title: 'Why the tibia does badly',
          content: `The tibia combines several adverse features that explain its notorious reputation for infection and non-union.

- The anteromedial surface is subcutaneous for most of its length, so even moderate skin loss exposes bone.
- The distal third is covered mainly by tendons, with little muscle to provide vascularised cover or contribute to fracture healing.
- High energy injuries strip periosteum widely, removing a major source of blood supply to the cortex.
- The nutrient artery, which enters the posterior cortex in the proximal third, is disrupted by many diaphyseal fractures.
- The leg is dependent, oedema is common, and venous return is impaired after injury.
- Compartment syndrome is commonest in the leg.`
        }
      ]
    },
    {
      title: 'Applied Anatomy of the Leg and Foot',
      content: `Reconstruction is planned on anatomy. You should be able to draw the cross section of the mid leg and name the compartments, their muscles, nerves and vessels.

| Compartment | Muscles | Nerve | Artery |
| --- | --- | --- | --- |
| Anterior | Tibialis anterior, extensor hallucis longus, extensor digitorum longus, peroneus tertius | Deep peroneal | Anterior tibial |
| Lateral | Peroneus longus and brevis | Superficial peroneal | Branches of the peroneal and anterior tibial arteries |
| Superficial posterior | Gastrocnemius, soleus, plantaris | Tibial | Sural arteries (from popliteal) and posterior tibial branches |
| Deep posterior | Tibialis posterior, flexor digitorum longus, flexor hallucis longus | Tibial | Posterior tibial and peroneal |

**Vascular anatomy.** The popliteal artery divides at the lower border of popliteus into the anterior tibial artery and the tibioperoneal trunk, which divides into the posterior tibial and peroneal arteries. The anterior tibial artery continues as the dorsalis pedis artery. The posterior tibial artery passes behind the medial malleolus and divides into the medial and lateral plantar arteries. The peroneal artery runs close to the fibula, supplies the fibula through a nutrient branch and periosteal branches, and ends in perforating and lateral calcaneal branches. Each source artery sends septocutaneous and musculocutaneous perforators to the skin, and these form the basis of fasciocutaneous and perforator flaps. The posterior tibial artery perforators emerge along the septum between soleus and flexor digitorum longus, with a reliable cluster in the distal third, roughly 4–9 cm above the medial malleolus. Peroneal artery perforators emerge along the posterior crural septum, and the most distal of them supplies the reverse sural flap.

**Superficial veins and nerves.** The great saphenous vein runs anterior to the medial malleolus with the saphenous nerve. The small saphenous vein runs behind the lateral malleolus with the sural nerve and ascends in the midline of the calf. The sural nerve is accompanied by small arteries (the median superficial sural artery and branches from peroneal perforators) that make neurocutaneous flaps possible.

**Angiosomes of the foot and ankle.** Attinger and colleagues described six angiosomes of the foot and ankle: three from the posterior tibial artery (medial calcaneal, medial plantar and lateral plantar), two from the peroneal artery (lateral calcaneal and anterior perforating), and one from the anterior tibial artery (dorsalis pedis). The concept helps to plan incisions, to predict which flaps will survive after a vessel injury, and to guide revascularisation in the diabetic or ischaemic foot.`,
      subsections: [
        {
          title: 'Muscles used as flaps',
          content: `| Muscle | Mathes–Nahai type | Dominant pedicle | Main use |
| --- | --- | --- | --- |
| Medial gastrocnemius | I | Medial sural artery | Knee and proximal third of tibia |
| Lateral gastrocnemius | I | Lateral sural artery | Lateral knee and proximal lateral leg |
| Soleus | II | Popliteal, posterior tibial and peroneal branches proximally, segmental posterior tibial distally | Middle third of tibia |
| Tibialis anterior | IV | Segmental anterior tibial branches | Small middle third defects by turnover or splitting, rarely used |
| Gracilis | II | Medial circumflex femoral branch | Free flap for small to medium defects |
| Latissimus dorsi | V | Thoracodorsal artery | Free flap for large defects |
| Rectus femoris | I | Descending branch of lateral circumflex femoral | Groin and lower abdomen, sacrifices knee extension power |

The medial head of gastrocnemius is larger and longer than the lateral head, and its arc reaches further, so it is the first choice for most knee and proximal third defects. The lateral head must be raised with care to protect the common peroneal nerve as it winds around the fibular neck.`
        },
        {
          title: 'The foot as a specialised organ',
          content: `The sole is covered by thick glabrous skin anchored to the plantar aponeurosis by vertical fibrous septa that compartmentalise the fat and resist shear. The heel pad and the metatarsal heads bear most of the weight. Ideally, the heel should be reconstructed with similar glabrous, sensate, anchored tissue, which is why the medial plantar (instep) flap is so valued. The dorsum of the foot, in contrast, needs thin pliable cover that allows shoes and extensor tendon gliding.

Protective sensation of the sole depends on the tibial nerve and its medial and lateral plantar branches. Loss of plantar sensation was once considered an absolute indication for amputation, but this view has been revised by evidence discussed later in this lecture.`
        }
      ]
    },
    {
      title: 'Classification of Open Fractures and Limb Injury',
      content: `Classification describes the injury, guides treatment, allows comparison of outcomes and predicts complications. No single system does all of this well.

**Gustilo–Anderson classification.** Gustilo and Anderson (1976) classified open long bone fractures into three types, and Gustilo, Mendoza and Williams (1984) subdivided type III. The classification is assigned at the end of the first debridement, not in the emergency room, because the true extent of soft tissue injury and periosteal stripping is only seen after exploration.

| Type | Wound | Soft tissue injury | Fracture and contamination |
| --- | --- | --- | --- |
| I | Less than 1 cm, clean | Minimal | Simple pattern, low energy |
| II | 1–10 cm | Moderate, no extensive stripping or flaps | Moderate comminution, moderate contamination |
| IIIA | Usually over 10 cm | Extensive laceration or flaps, but adequate soft tissue cover of bone after debridement | High energy, segmental or comminuted |
| IIIB | Usually over 10 cm | Extensive loss with periosteal stripping and exposed bone | Needs a flap for cover; usually heavy contamination |
| IIIC | Any size | Any | Arterial injury requiring repair for limb salvage |

Some injuries are type III regardless of wound size: high velocity gunshot wounds, farmyard and heavily contaminated injuries, segmental fractures with displacement, fractures with diaphyseal bone loss, fractures in a crush injury and, in some early descriptions, fractures with delayed treatment beyond eight hours. Infection and amputation rates rise steeply from type I to type IIIC.

| Type | Deep infection (commonly quoted) | Amputation (Gustilo 1984 series) |
| --- | --- | --- |
| I | About 0–2% | Rare |
| II | About 2–5% | Rare |
| IIIA | About 4% | Close to zero |
| IIIB | About 50% in the 1984 series, much lower with modern orthoplastic care | About 16% |
| IIIC | About 40% | About 40% |

These historical figures predate early flap cover and modern antibiotic protocols, and contemporary orthoplastic units report far lower infection rates for type IIIB injuries. Quote them as the rationale for the classification, not as current expected outcomes.

**Weaknesses of the Gustilo–Anderson system.** Interobserver agreement is only moderate, even among experienced surgeons (Brumback and Jones, 1994). The definition of IIIB depends on whether a flap is needed, which in turn depends on the surgeon's skill and on the debridement. Type IIIC includes very different injuries, from a clean arterial laceration to a crushed limb. The system does not describe the muscle, the nerves, bone loss or the patient. It remains, however, the common language of every examination and every paper.`,
      subsections: [
        {
          title: 'Ganga Hospital Open Injury Score',
          content: `Rajasekaran and colleagues (2006) from Ganga Hospital, Coimbatore, India developed a score for type IIIA and IIIB tibial fractures that scores each tissue separately, which is especially useful in low and middle income settings because it was developed there.

| Component | Scored | Range |
| --- | --- | --- |
| Covering structures: skin and fascia | Wound size, skin loss, location over the fracture | 1–5 |
| Skeletal structures: bone and joint | Fracture pattern, comminution, bone loss | 1–5 |
| Functional tissues: muscles, tendons and nerves | Extent of musculotendinous and nerve injury | 1–5 |
| Comorbid conditions | Two points for each adverse factor | 2 each |

Adverse factors in the original score are a delay of more than twelve hours to debridement; sewage or organic contamination or a farmyard injury; age over 65; drug-dependent diabetes mellitus or cardiorespiratory disease raising the anaesthetic risk; polytrauma involving the chest or abdomen with an injury severity score over 25, or fat embolism; hypotension with systolic pressure below 90 mmHg at presentation; and another major injury in the same limb or compartment syndrome. In the original study, a total of 14 or less was associated with successful salvage, a total of 17 or more favoured amputation, and 15–16 was a grey zone. The score also helps to predict the number of operations and the duration of treatment. Like all scores, it supports rather than replaces clinical judgement.`
        },
        {
          title: 'MESS and other limb salvage scores',
          content: `The Mangled Extremity Severity Score (Johansen and colleagues, 1990) was developed to predict amputation after severe lower limb trauma.

| Component | Points |
| --- | --- |
| Skeletal and soft tissue injury: low, medium, high and very high energy | 1–4 |
| Limb ischaemia: reduced pulse with normal perfusion, pulseless with reduced capillary refill, cool and paralysed | 1–3, doubled if ischaemia exceeds six hours |
| Shock: normotensive, transient hypotension, persistent hypotension | 0–2 |
| Age: under 30, 30–50, over 50 | 0–2 |

A total of seven or more was associated with amputation in the original series. Other scores include the Limb Salvage Index, the Predictive Salvage Index, the Hannover Fracture Scale and the NISSSA score (nerve injury, ischaemia, soft tissue injury, skeletal injury, shock and age). The LEAP investigators (Bosse and colleagues, 2001) examined these scores prospectively and found that none was sufficiently sensitive to be used alone to decide on amputation: a low score supported salvage, but a high score did not reliably predict failure. The scores are therefore aids to discussion and documentation, not decision rules.`
        },
        {
          title: 'OTA Open Fracture Classification',
          content: `The Orthopaedic Trauma Association Open Fracture Classification (2010) grades five domains separately: skin (can be approximated, cannot be approximated, extensive degloving), muscle (none or minimal, loss of function of a unit, dead muscle with loss of a compartment), arterial injury (none, injury without ischaemia, injury with distal ischaemia), contamination (none, superficial, embedded) and bone loss (none, some, segmental). It describes the injury more completely than the Gustilo system and is used in research, but it is less widely used in day to day practice.

Degloving injuries of the lower limb can be described by pattern (Arnez and colleagues, 2010): an abrasion or avulsion with a non-degloving flap, a non-circumferential degloving, a circumferential single plane degloving, and a circumferential multiplane degloving involving muscles. The surgeon must assume that degloved skin is non-viable until proven otherwise, because its perforators have been sheared.`
        }
      ]
    },
    {
      title: 'Emergency Assessment and Initial Management',
      content: `The open fracture is often the most visible injury but rarely the most dangerous. Management begins with the primary survey according to Advanced Trauma Life Support principles: airway with cervical spine control, breathing, circulation with haemorrhage control, disability and exposure. Life-threatening bleeding from a limb is controlled with direct pressure, a pressure dressing or a tourniquet, with the time of application recorded.

**Step-by-step emergency management of an open lower limb fracture**

1. Complete the primary survey and resuscitate; treat shock before attending to the limb.
2. Control haemorrhage and note the time of any tourniquet.
3. Assess and document the neurovascular status: pulses, capillary refill, colour and temperature, and motor and sensory function of the tibial and peroneal nerves.
4. Remove gross contamination only (large debris or vegetation), take clinical photographs, and cover the wound with saline-moistened gauze and an occlusive dressing. Avoid repeated inspection; the photograph allows others to see the wound.
5. Realign the limb and splint it in a padded above-knee back slab; recheck pulses after realignment.
6. Give intravenous antibiotics as soon as possible, ideally within one hour of injury.
7. Give tetanus prophylaxis according to immunisation status.
8. Provide analgesia, establish intravenous access, send blood for group and cross match, full blood count, urea, electrolytes and creatinine.
9. Obtain radiographs of the whole bone including the joints above and below.
10. Plan urgent debridement in theatre with a combined orthopaedic and plastic surgical team.

**Antibiotic prophylaxis.** Early antibiotics are the single most effective measure against infection. Guidelines differ in the agent chosen, and the timing (within one hour of injury) matters more than the exact drug. The earlier British standards (2009) specified co-amoxiclav 1.2 g intravenously eight-hourly, or cefuroxime 1.5 g intravenously eight-hourly, with clindamycin 600 mg intravenously for penicillin allergy, continued until first debridement; a single dose of gentamicin (1.5 mg/kg intravenously) was added at debridement, and gentamicin with vancomycin or teicoplanin at definitive fixation and cover. The 2020 standards keep the principles (antibiotics within one hour, continued until definitive cover or for no longer than 72 hours, whichever is sooner) but defer the choice of agent to local protocols. North American guidance (for example the Eastern Association for the Surgery of Trauma) favours a first generation cephalosporin such as cefazolin for type I and II fractures, with gram-negative cover (an aminoglycoside, or alternatives such as ceftriaxone or piperacillin–tazobactam) added for type III injuries, high-dose penicillin for possible clostridial contamination in farmyard injuries, and shorter durations after wound closure. Local antibiograms matter: in many Nigerian centres resistance to commonly used agents is high, and local protocols should be followed.

**Tetanus prophylaxis.** All open fractures are tetanus-prone wounds. Give a tetanus toxoid-containing vaccine if immunisation is incomplete or uncertain, and add human tetanus immunoglobulin (commonly 250 IU intramuscularly, or 500 IU for heavily contaminated wounds or those more than 24 hours old) for high-risk wounds in patients who are not fully immunised. National schedules differ on whether immunoglobulin is also given to fully immunised patients with high-risk wounds, so follow the local schedule. Equine antitetanus serum is still used in some centres where immunoglobulin is unavailable, with precautions against anaphylaxis.`,
      subsections: [
        {
          title: 'Vascular injury',
          content: `Hard signs of arterial injury include pulsatile bleeding, an expanding haematoma, absent distal pulses with an ischaemic limb, and a palpable thrill or audible bruit. Soft signs include diminished pulses, a small stable haematoma, an associated nerve injury and proximity of the wound to a major artery. The ankle–brachial pressure index, measured with a handheld Doppler, is a useful bedside screen: a value below 0.9 after realignment warrants further imaging or exploration.

An ischaemic limb is a surgical emergency. The aim is reperfusion as soon as possible and certainly within about six hours of warm ischaemia. When skeletal stabilisation will take time, a temporary intraluminal shunt restores flow first, followed by fixation and then definitive vascular repair, usually with a reversed vein graft from the uninjured leg. Prophylactic fasciotomy of all four compartments should be performed after revascularisation of a limb with prolonged ischaemia. In type IIIC injuries, vascular repair, fixation and soft tissue cover must be planned together, because the graft or repair must not be left exposed.`
        },
        {
          title: 'Compartment syndrome',
          content: `An open fracture does not decompress the compartments; compartment syndrome is common after high energy tibial fractures, open or closed. The earliest and most reliable symptom is pain out of proportion to the injury, and pain on passive stretch of the muscles in the affected compartment. Paraesthesia, paralysis and pulselessness are late signs, and the presence of a pulse does not exclude the diagnosis.

When the diagnosis is uncertain, or the patient is unconscious, compartment pressure can be measured. A difference between diastolic blood pressure and compartment pressure (the delta pressure) of less than 30 mmHg is the commonly used threshold for fasciotomy. Treatment is urgent fasciotomy of all four compartments through two incisions: an anterolateral incision for the anterior and lateral compartments, and a posteromedial incision about 2 cm behind the medial border of the tibia for the superficial and deep posterior compartments. Fasciotomy incisions in an open fracture should be placed so that they do not compromise the perforators and flaps needed for later reconstruction, which is a further reason for early orthoplastic planning.`
        }
      ]
    },
    {
      title: 'Debridement and Wound Bed Preparation',
      content: `Debridement is the most important operation in the management of an open fracture. Inadequate debridement cannot be rescued by antibiotics, by a good flap or by stable fixation. It should be performed by senior surgeons, ideally the orthopaedic and plastic surgeons together.

**Timing.** The old six-hour rule is not supported by evidence. Current British standards recommend debridement immediately for highly contaminated wounds (agricultural, aquatic or sewage contamination) and for limbs with vascular compromise or compartment syndrome; within twelve hours of injury for other high energy open fractures; and within twenty-four hours for low energy injuries. Debridement should be done on a planned list by experienced surgeons rather than in the middle of the night by the most junior team.

**Technique of debridement**

1. Prepare the whole limb, from the groin to the toes, with the tourniquet applied but not inflated initially, so that bleeding can be used to judge viability.
2. Extend the wound along fasciotomy lines that preserve perforators and future flaps; never make random new incisions.
3. Excise the wound edge and all non-viable skin, working from superficial to deep.
4. Excise contaminated and dead fat and fascia.
5. Assess muscle by the four Cs: colour, consistency, contractility and capacity to bleed; excise muscle that fails these tests.
6. Deliver the bone ends through the wound, curette the medulla, and remove loose fragments without soft tissue attachment; cortical fragments that are stripped of all soft tissue are generally removed.
7. Irrigate with large volumes of normal saline at low pressure; the FLOW trial (2015) found no benefit of soap solution over saline and no clear benefit of high pressure over low pressure lavage.
8. Re-drape and change gloves and instruments before fixation.
9. Stabilise the skeleton (temporary external fixation, or definitive fixation if cover can be provided at the same time).
10. Document the classification, the defect, the exposed structures and the plan for cover, with photographs.

**Second look.** If debridement is uncertain, as in crush injuries, blast and gunshot wounds, late presentation or heavy contamination, a planned second look at 24–48 hours is wise. Repeated debridement until the wound is clean is better than closure over residual dead tissue.`,
      subsections: [
        {
          title: 'Temporary wound cover',
          content: `Between debridement and definitive cover the wound must be protected. Options include saline-moistened gauze, antiseptic dressings, negative pressure wound therapy and antibiotic-loaded beads under an occlusive film (the bead pouch technique).

Negative pressure wound therapy is popular because it seals the wound, controls exudate and reduces dressing changes. It is not a substitute for definitive cover. The WOLLF randomised trial (Costa and colleagues, JAMA 2018) of severe open lower limb fractures found no difference in disability at twelve months or in deep infection between negative pressure therapy and standard dressings after debridement. Prolonged use of negative pressure therapy to delay a flap is associated with higher infection rates in observational studies. In centres where devices are expensive or unavailable, improvised systems using wall suction, foam or gauze and adhesive film are used, but the same principle applies: definitive cover should not be delayed.`
        },
        {
          title: 'Wound swabs and microbiology',
          content: `Routine pre-debridement or post-debridement swabs do not predict the organism that will cause later infection and are not recommended. Deep tissue samples (several separate samples, taken with clean instruments) are valuable when infection is already established, as in late presentation, at revision surgery or when osteomyelitis is suspected. In Nigerian practice, where late presentation with established infection is common, deep samples taken at the first debridement often guide antibiotic choice usefully.`
        }
      ]
    },
    {
      title: 'Timing of Fixation and Definitive Cover',
      content: `**Godina's work.** Marko Godina (1986) reported 532 patients with complex extremity trauma reconstructed with free flaps and grouped them by timing. Flaps performed within 72 hours of injury had a failure rate of 0.75% and an infection rate of 1.5%. Flaps performed between 72 hours and three months had a failure rate of about 12% and an infection rate of about 17.5%. Late reconstructions, after three months, had a failure rate of about 9.5% and an infection rate of about 6%. Early cover also reduced the time to bone healing and the length of hospital stay. Godina attributed the poor results of the intermediate group to colonisation, oedema and inflammation of the wound and the recipient vessels. These figures are among the most quoted in the examination, and you should know them.

**Current standards.** The British standards recommend that definitive soft tissue cover be performed within 72 hours of injury where it cannot be achieved at the primary debridement, and that definitive internal fixation be carried out only when it can be followed immediately by definitive soft tissue cover. Internal fixation under a wound that is then left open for days invites deep infection of the implant.

**Fix and flap.** When the team and the patient's physiology allow, definitive internal fixation and flap cover can be done at a single operation after debridement, or at the second look. This reduces the number of anaesthetics, the duration of exposure of bone, the risk of pin-site and implant infection, and the length of stay. Where this is not possible, temporary spanning external fixation is applied at debridement, the wound is protected, and conversion to definitive fixation is done at the same operation as cover.

**Damage control orthopaedics.** In the polytraumatised or unstable patient, physiology takes precedence. Rapid debridement, spanning external fixation and temporary cover are performed, and definitive reconstruction is delayed until the patient has been resuscitated and the lethal triad of hypothermia, acidosis and coagulopathy has been corrected. In this situation the 72-hour target is often missed, and that is acceptable; the patient's survival comes first.`,
      subsections: [
        {
          title: 'Choosing fixation with cover in mind',
          content: `| Fixation method | Advantages | Implications for cover |
| --- | --- | --- |
| Spanning external fixator | Quick, preserves soft tissues, ideal for damage control | Pins must avoid flap territories, pedicles and recipient vessels; frame must allow access to the wound and to the posterior tibial vessels |
| Reamed intramedullary nail | Biomechanically strong, load sharing, minimal soft tissue disturbance at the fracture | Requires cover of the fracture within days; infection of a nail involves the whole canal |
| Plate fixation | Useful in metaphyseal and articular fractures | Plates add bulk and need robust vascularised cover; incisions may destroy perforators |
| Circular (Ilizarov type) frame | Allows bone transport, correction of deformity, weight bearing and wound access | Fine wires transfix soft tissues; flap planning must avoid wire paths; frames can complicate free flap access |

Acute shortening of the limb is a valuable option when there is combined bone and soft tissue loss. Shortening of up to about 3–4 cm in the tibia is usually tolerated, may allow direct closure or a smaller flap, and the length can be restored later by lengthening through a corticotomy.`
        }
      ]
    },
    {
      title: 'Reconstructive Options by Region',
      content: `Once the wound is clean and the skeleton is stable, the surgeon chooses a method of cover according to the location, size and depth of the defect, the exposed structures, the zone of injury, the vascular status of the limb, the condition of the patient and the available expertise. The traditional zonal approach divides the leg into thirds, and it remains useful, but perforator-based and free flaps now cover defects in every zone.

| Region | First line options | Alternatives |
| --- | --- | --- |
| Groin and proximal thigh | Sartorius transposition, pedicled rectus femoris, tensor fasciae latae, pedicled ALT | Vertical rectus abdominis myocutaneous flap, gracilis |
| Thigh shaft | Direct closure, skin graft on muscle | Local fasciocutaneous or perforator flaps |
| Knee and proximal third of tibia | Medial or lateral gastrocnemius muscle flap with skin graft | Distally based ALT, reverse vastus lateralis, saphenous artery flap, free flap |
| Middle third of tibia | Soleus or hemisoleus flap with skin graft, fasciocutaneous or propeller flap | Medial gastrocnemius for upper middle third, free flap |
| Distal third, ankle and heel | Free flap, propeller flap on posterior tibial or peroneal perforators, reverse sural flap | Medial plantar flap for heel, distally based hemisoleus for small defects, cross-leg flap |
| Plantar forefoot | Toe fillet flap, V–Y advancement, local flaps | Free flap, ray amputation |
| Dorsum of foot | Skin graft on paratenon | Reverse sural flap, thin free fasciocutaneous flap |

**Skin grafts.** A split thickness skin graft is the simplest cover and is suitable for wounds with a vascularised bed: muscle, fascia, paratenon, periosteum and healthy granulation tissue. It is the usual cover for muscle flaps and fasciotomy wounds. A graft will not take on bare cortex, bare tendon, cartilage or metal, and grafted skin directly on bone over the shin breaks down repeatedly. Grafts on the lower limb need immobilisation, elevation and gradual dependency.`,
      subsections: [
        {
          title: 'The gastrocnemius flap',
          content: `The medial head of gastrocnemius is the workhorse for the knee and proximal third of the tibia. It is a Mathes–Nahai type I muscle supplied by the medial sural artery, which arises from the popliteal artery at about the level of the knee joint.

**Operative steps**

1. Position the patient supine with the hip externally rotated, or prone for posterior access; use a tourniquet.
2. Make a posteromedial incision about 2 cm behind the medial border of the tibia, or extend the existing wound if suitable.
3. Identify and protect the great saphenous vein and saphenous nerve.
4. Find the plane between gastrocnemius and soleus, which is avascular and easy to develop with blunt dissection.
5. Identify the midline raphe between the two heads; the sural nerve and small saphenous vein lie superficial to it and mark the division.
6. Divide the medial head distally at its junction with the Achilles tendon, leaving a cuff of tendon for inset if needed.
7. Elevate the muscle towards its pedicle, scoring the fascia longitudinally or transversely to increase its spread.
8. Transpose the muscle through a subcutaneous tunnel or an opened skin bridge, inset it without tension, and apply a split thickness skin graft.

The arc can be increased by dividing the origin from the medial femoral condyle, keeping the pedicle intact, which turns the muscle into an island flap. Functional loss is small when only one head is taken and soleus is preserved. Donor morbidity includes a contour deficit of the calf and, rarely, weakness of plantar flexion when both heads are harvested. The lateral head is smaller, reaches less far, and the common peroneal nerve must be protected around the fibular neck.`
        },
        {
          title: 'The soleus and hemisoleus flaps',
          content: `Soleus is the main local muscle for the middle third of the tibia. It is a Mathes–Nahai type II muscle with dominant pedicles proximally from the popliteal, posterior tibial and peroneal arteries, and minor segmental pedicles from the posterior tibial artery distally. It is usually raised as a proximally based flap, either whole or as a medial hemisoleus, which preserves the lateral half and some plantar flexion.

The flap is approached through a medial incision, separated from gastrocnemius superficially and from the deep posterior compartment, and divided from the Achilles tendon distally. Its medial and lateral bellies are separated along the intramuscular septum for a hemisoleus. The distally based hemisoleus, relying on distal perforators from the posterior tibial artery, can cover small defects of the lower third, but it is less reliable, and if the posterior tibial artery is injured it is unsafe.

Soleus is often injured in high energy fractures, so its viability must be confirmed at debridement. A muscle that has been crushed, stripped or contused within the zone of injury should not be relied upon; a free flap is safer.`
        },
        {
          title: 'Fasciocutaneous and propeller flaps',
          content: `Fasciocutaneous flaps carry skin, subcutaneous fat and deep fascia on the perforators that run through the fascia. Pontén's description of the lower leg "superflaps" in 1981 showed that much longer flaps survive when the deep fascia is included. Fasciocutaneous flaps of the leg can be proximally or distally based, raised on a broad base or as islands, and their donor sites are usually grafted.

A propeller flap is an island flap that reaches the recipient site through axial rotation around a perforator. The Tokyo consensus (2011) defined the term and classified propeller flaps by the nourishing pedicle: subcutaneous pedicled, perforator pedicled and supercharged. In the leg, perforator propeller flaps are based on posterior tibial or peroneal artery perforators identified preoperatively with a handheld Doppler and confirmed at surgery. The flap is designed with the perforator at the pivot point, the longer blade reaching the defect and the shorter blade closing part of the donor site; rotation is typically up to 180 degrees.

Propeller flaps give like for like tissue without a microsurgical anastomosis, but they are technically demanding. Their main complication is venous congestion and partial necrosis of the tip of the long blade, which is commoner in older patients, smokers, diabetics, patients with venous disease and in flaps raised within the zone of injury. The perforator must be dissected free of fascial bands to prevent kinking during rotation, and the flap must be inset without tension.`
        },
        {
          title: 'The reverse sural flap',
          content: `The distally based sural fasciocutaneous flap (the reverse sural or sural neurocutaneous flap) is a reliable regional option for the distal third of the leg, the ankle and the heel. It is nourished in a retrograde fashion by the vascular plexus accompanying the sural nerve and small saphenous vein, which communicates with the most distal septocutaneous perforators of the peroneal artery, usually about 5 cm above the tip of the lateral malleolus. Masquelet and colleagues described the neurocutaneous concept in 1992, and Hasegawa and colleagues popularised the distally based flap in 1994.

Key design points include a pivot point at least 5 cm above the lateral malleolus; a broad adipofascial pedicle, often 2–3 cm wide, including the nerve, the vein and a strip of fascia; a skin paddle placed over the calf at the junction of the two heads of gastrocnemius; tunnelling avoided, because compression of the pedicle causes venous congestion (open the skin bridge or lay the pedicle in an open groove and graft it); and an intact peroneal artery, which should be confirmed with Doppler.

Venous congestion is the main complication, and partial necrosis rates in published series are significant, particularly in elderly, diabetic and arteriopathic patients. Measures that reduce congestion include a wide pedicle, delay of the flap in high-risk patients, ligation of the small saphenous vein at the proximal end, and occasionally supercharging the vein with an anastomosis. Sacrifice of the sural nerve leaves numbness of the lateral border of the foot, which patients usually tolerate.`
        },
        {
          title: 'Heel and plantar reconstruction',
          content: `The heel is the most demanding area to reconstruct because it must withstand body weight and shear for life. Options include the following.

- The medial plantar artery (instep) flap, raised from the non-weight-bearing instep on the medial plantar artery with sensory branches of the medial plantar nerve, provides glabrous sensate tissue and is the first choice for moderate heel defects when the posterior tibial artery and its medial plantar branch are intact.
- The reverse sural flap covers the posterior heel and the Achilles region well, but it is insensate and less durable on the weight-bearing surface.
- The lateral calcaneal artery flap covers small defects of the posterior heel and the Achilles tendon.
- Free flaps (muscle with skin graft, or fasciocutaneous flaps such as the ALT) are needed for large defects. Muscle flaps with grafts conform well and resist infection; there is no clear consensus that fasciocutaneous flaps are superior for weight bearing, and protective footwear and education are essential for both.

Small plantar forefoot defects can be closed with V–Y advancement or toe fillet flaps. Patient education about daily inspection of the foot, appropriate footwear and gradual loading is part of every heel reconstruction.`
        },
        {
          title: 'Degloving injuries and the Morel-Lavallée lesion',
          content: `Degloving occurs when a shearing or rolling force (classically a wheel passing over the leg) separates skin and subcutaneous fat from the deep fascia, tearing the perforators that supply them. The skin may look intact and even bleed at its edges at first, and the extent of avulsion is usually underestimated in the emergency room.

**Management of open degloving**

1. Explore the full extent of the degloved plane under tourniquet control at the first debridement.
2. Judge viability by dermal bleeding after tourniquet release, not by the colour of the epidermis; where available, intravenous fluorescein or indocyanine green angiography helps to define the line.
3. Excise skin that is non-viable or of doubtful viability; replacing a large avulsed flap in the hope that it survives usually leads to necrosis and infection.
4. Harvest split or full thickness grafts from the excised degloved skin with a dermatome (or by defatting it by hand) and apply them to viable beds, or store them refrigerated in saline-moistened gauze for delayed application within about two weeks.
5. Use a second look at 24–48 hours, and reserve flaps for areas where bone, tendon or joint is exposed.

**Closed degloving (the Morel-Lavallée lesion).** A closed internal degloving creates a cavity filled with blood, lymph and liquefied fat, classically over the greater trochanter and the proximal thigh but also around the knee. It may present days later as a fluctuant swelling, and ultrasound or MRI confirms it. Small acute lesions may respond to compression; larger or chronic lesions with a pseudocapsule usually need drainage, debridement of the capsule and fat, with closure over drains, compression, or sclerotherapy. Infected lesions and those overlying a fracture that needs fixation must be debrided, because operating through an untreated lesion carries a high infection risk.`
        }
      ]
    },
    {
      title: 'Free Tissue Transfer in the Lower Limb',
      content: `Free flaps are the standard option for large defects, defects of the distal third, defects within an extensive zone of injury, and combined bone and soft tissue loss. They bring healthy tissue from outside the zone of injury and can be tailored in size, composition and thickness.

**Indications for a free flap**

- Large defects beyond the reach or size of local options.
- Distal third, ankle and heel defects where local options are absent or unreliable.
- Local muscles injured within the zone of injury.
- Segmental bone loss needing vascularised bone.
- Previous failure of a local flap.
- Chronic osteomyelitis requiring dead space obliteration after radical excision.

**Choice of free flap**

| Flap | Pedicle | Tissue | Typical use |
| --- | --- | --- | --- |
| Anterolateral thigh | Descending branch of lateral circumflex femoral artery | Skin and fat with or without vastus lateralis and fascia lata | Workhorse for most leg and foot defects; can be thinned |
| Latissimus dorsi | Thoracodorsal artery | Muscle with or without skin | Very large defects, dead space, degloving |
| Gracilis | Branch of medial circumflex femoral artery | Muscle with or without skin | Small to medium defects, ankle and heel |
| Rectus abdominis | Deep inferior epigastric artery | Muscle with or without skin | Medium defects, long pedicle |
| Radial forearm | Radial artery | Thin skin and fascia, can include bone | Thin cover of dorsum of foot and ankle |
| Serratus anterior | Branch of thoracodorsal artery | Thin muscle, can include rib | Small defects needing thin muscle |
| Fibula osteocutaneous | Peroneal artery | Bone with or without skin | Segmental tibial bone loss |

**Muscle or fasciocutaneous flap?** Muscle flaps were long favoured for open fractures because experimental work suggested better vascularity and resistance to infection, and they fill dead space well. Clinical studies comparing muscle and fasciocutaneous free flaps for open tibial fractures have generally shown similar rates of union and infection. Fasciocutaneous flaps such as the ALT can be re-elevated easily for later bone grafting, give better contour, and avoid functional muscle loss. Most surgeons now choose according to the defect: muscle for deep cavities and dead space, fasciocutaneous for surface cover and areas that will need re-elevation.`,
      subsections: [
        {
          title: 'Raising the anterolateral thigh flap',
          content: `The anterolateral thigh flap is the most widely used free flap for the leg and foot, because it provides a large skin paddle, a long pedicle of reasonable calibre, and a donor site that can be operated on simultaneously with the leg in the supine position.

1. Draw a line from the anterior superior iliac spine to the superolateral corner of the patella. The main perforators usually lie within a circle of about 3 cm radius centred at the midpoint of this line, most often in its inferolateral quadrant; confirm them with a handheld Doppler.
2. Make the medial incision first, through the deep fascia (or above it for a suprafascial, thinner flap), and dissect laterally over rectus femoris until the perforators are seen entering the fascia.
3. Decide whether each perforator is septocutaneous (through the septum between rectus femoris and vastus lateralis) or musculocutaneous (through vastus lateralis, the more common pattern), and trace it to the descending branch of the lateral circumflex femoral artery between the two muscles.
4. Dissect musculocutaneous perforators intramuscularly, dividing the muscle fibres over them, or include a cuff of vastus lateralis when dead space must be filled.
5. Preserve the motor nerve to vastus lateralis, which runs with the pedicle, and dissect the pedicle proximally to gain length and calibre (often 8–12 cm).
6. Complete the lateral incision, check perfusion of the paddle, and divide the pedicle only when the recipient vessels are ready.
7. Close the donor site directly when the paddle width allows (commonly up to about 8 cm, depending on thigh laxity), or graft it.

The flap can be thinned primarily, raised as a chimeric flap with vastus lateralis or fascia lata on separate branches, or used as a flow-through flap. Perforator anatomy is variable, and in a small proportion of thighs no suitable perforator is found; the surgeon should then be ready to use an anteromedial thigh perforator or change to another flap.`
        },
        {
          title: 'Recipient vessels and the zone of injury',
          content: `Successful microsurgery in the injured leg depends on healthy recipient vessels.

- The anastomoses should be outside the zone of injury, where the vessel wall and its surrounding tissue are soft, pliable and free of inflammation. Vessels within the zone of injury are prone to spasm, intimal damage and thrombosis.
- Preoperative assessment includes clinical pulse examination and handheld Doppler; CT angiography or conventional angiography is advisable when pulses are absent or doubtful, after high energy injuries, and when the vascular anatomy is uncertain.
- The posterior tibial artery is the most commonly used recipient vessel in the leg because of its size, accessibility, deep position and its importance to the foot. The anterior tibial artery is used for anterior and dorsal defects.
- End-to-side anastomosis preserves distal flow and is preferred when the leg depends on a single remaining vessel. End-to-end anastomosis may be used when the vessel is already injured distally or when its distal territory is supplied by other vessels.
- Venous drainage is usually to the venae comitantes of the recipient artery; one or two venous anastomoses are performed, and a superficial vein may be added.
- When no suitable recipient is present nearby, options include vein grafts, arteriovenous loops, a flow-through flap, or anastomosis at a more proximal level, such as the popliteal vessels.`
        },
        {
          title: 'Postoperative care and monitoring',
          content: `Monitoring is most intensive in the first 24–72 hours, when most thromboses occur. Clinical assessment of colour, capillary refill, temperature, turgor and bleeding on pinprick, supplemented by a handheld Doppler over the pedicle or a skin paddle perforator, remains the standard in most centres and requires only trained nurses and doctors.

| Feature | Arterial insufficiency | Venous congestion |
| --- | --- | --- |
| Colour | Pale, white or mottled | Purple, blue or dusky |
| Capillary refill | Absent or slow | Brisk, often under one second |
| Temperature | Cold | Warm at first, later cool |
| Turgor | Flat, reduced | Swollen, tense |
| Pinprick | No bleeding or slow serous ooze | Rapid dark blood |
| Doppler | Absent arterial signal | Arterial signal may persist, venous signal lost |

A compromised free flap must be returned to theatre at once; salvage rates fall sharply with each hour of delay. Keep the patient warm, well hydrated and well analgesed, avoid vasoconstrictors where possible, and avoid tight dressings or circumferential bandages. Dependency of the leg is introduced gradually from about the end of the first week, with the leg wrapped in an elastic bandage and dangled for increasing periods while the flap is observed. Standard thromboprophylaxis for trauma patients is given; routine additional anticoagulation for microvascular anastomoses is not supported by strong evidence, and practice varies between units.`
        }
      ]
    },
    {
      title: 'Reconstruction of Bone Defects',
      content: `Segmental bone loss may result from the injury itself, from debridement of devitalised fragments, or from radical excision of infected bone. The choice of method depends on the size of the defect, the state of the soft tissue envelope, infection, the patient's tolerance of prolonged treatment, and the skills and equipment available.

| Defect | Common options |
| --- | --- |
| Small (under about 2 cm) | Acute shortening; cancellous autograft under a healthy soft tissue envelope |
| Moderate (about 2–6 cm) | Induced membrane technique; bone transport; acute shortening with later lengthening |
| Large (over about 6 cm) | Bone transport; induced membrane technique; vascularised fibula transfer |
| Defect with poor soft tissue | Free flap first, then bone reconstruction; composite osteocutaneous fibula |

**The induced membrane (Masquelet) technique.** In the first stage, after radical debridement and stabilisation, the bone gap is filled with a polymethylmethacrylate cement spacer, often loaded with antibiotic, and the soft tissue is closed or covered with a flap. The spacer induces a vascularised foreign body membrane that secretes growth factors and prevents graft resorption. In the second stage, typically 6–8 weeks later, the membrane is opened carefully, the spacer is removed, and the cavity is packed with cancellous autograft (from the iliac crest or harvested with an intramedullary reamer–irrigator–aspirator system), sometimes expanded with allograft or bone substitute. The membrane is then closed over the graft. The technique is simple, does not need microsurgery, and fits a two-stage orthoplastic plan, but large defects need large amounts of graft, and the flap covering the spacer must be re-elevated at the second stage, which favours fasciocutaneous flaps.

**Distraction osteogenesis and bone transport.** Ilizarov showed that bone and soft tissue regenerate under gradual tension. After a low energy corticotomy, a latency period of about 5–7 days is allowed, and the bone segment is then moved at about 1 mm per day, usually in four increments of 0.25 mm. The transported segment closes the gap, and new bone forms in the distraction gap behind it. At the docking site the ends often need freshening and bone grafting. Bone transport can treat large defects and infected non-unions, allows weight bearing in the frame, and corrects deformity, but it takes many months, demands meticulous pin care and patient commitment, and is complicated by pin-site infection, joint stiffness, delayed consolidation and docking site non-union. The external fixation index (months in the frame per centimetre gained) helps to counsel patients.

**Vascularised fibula transfer.** The free fibula provides up to about 25 cm of straight cortical bone on the peroneal artery, with a skin paddle based on septocutaneous perforators. It can be transferred from the opposite leg, or on the same side as a pedicled transfer to the tibia. It heals like a fracture rather than by creeping substitution, resists infection and irradiation, and hypertrophies with loading over time, though stress fracture is a risk until it has hypertrophied. The donor site should retain at least about 6 cm of distal fibula to protect ankle stability, and in children the distal fibula must be preserved or fixed to the tibia to prevent ankle valgus.`,
      subsections: [
        {
          title: 'Sequencing bone and soft tissue',
          content: `The guiding rule is that bone reconstruction requires a healthy, well vascularised soft tissue envelope. A typical sequence for a type IIIB fracture with segmental loss in a combined unit is as follows.

1. Radical debridement, stabilisation and an antibiotic-loaded spacer or beads at the first operation.
2. Second look within 48 hours if needed.
3. Definitive fixation and flap cover within 72 hours, keeping the spacer in place.
4. Bone grafting into the induced membrane at about 6–8 weeks, through a re-elevation of the flap, or conversion to bone transport if the defect is large.
5. Protected weight bearing and rehabilitation, with serial radiographs to monitor union.

Bone transport can also be started early, under a flap, but the transported segment moves under the flap, so the flap and the frame must be planned so that the skin is not tethered or eroded by the docking segment.`
        }
      ]
    },
    {
      title: 'Limb Salvage Versus Amputation',
      content: `The decision to salvage or amputate a mangled lower limb is among the hardest in trauma surgery. It must be made by senior surgeons from both specialties, with the patient and family wherever possible, and documented carefully.

**Evidence from the LEAP study.** The Lower Extremity Assessment Project was a multicentre prospective study of patients with severe lower limb injuries in the United States. Bosse and colleagues (2002) reported that at two years there was no significant difference in functional outcome, measured by the Sickness Impact Profile, between patients treated with reconstruction and those treated with amputation. Outcomes in both groups were poor: many patients had significant disability, and a large proportion had not returned to work. Reconstruction was associated with more rehospitalisations and complications. Outcomes were strongly influenced by factors other than the treatment chosen, including lower education, poverty, lack of insurance, smoking, poor social support, low self-efficacy and involvement in litigation. Longer follow up (about seven years) did not change the overall conclusion.

**Plantar sensation.** A further LEAP analysis (Bosse and colleagues, 2005) examined patients who had absent plantar sensation at presentation. More than half of those treated with salvage regained plantar sensation by two years, and outcomes did not differ from those who had normal sensation initially. Absent sensation at presentation often reflects neurapraxia or ischaemia rather than nerve transection, so initial insensibility should not by itself be an indication for amputation. A documented complete transection of the tibial nerve in an adult, particularly when combined with other severe injuries, remains a strong relative indication.

**Scores.** As discussed earlier, no limb salvage score is accurate enough to decide on amputation alone.`,
      subsections: [
        {
          title: 'Factors favouring primary amputation',
          content: `| Category | Factors |
| --- | --- |
| Injury | Warm ischaemia beyond about six hours with muscle necrosis; extensive crush with loss of several compartments; segmental bone loss with extensive soft tissue loss; severe foot injury with loss of the heel pad; multilevel injury |
| Nerve | Confirmed complete tibial nerve disruption in an adult |
| Patient | Life-threatening associated injuries or shock in which prolonged salvage surgery endangers life; severe comorbidity; frailty |
| Prognosis | Predicted salvage pathway that exceeds what the patient, the family or the health system can sustain |
| Patient choice | Informed preference for early amputation and rehabilitation |

**Factors favouring salvage.** Younger age, an injury confined to one level, intact or recoverable plantar sensation, a reconstructable foot, good general health, strong motivation and support, and access to the required surgical and rehabilitation services. In low income settings, the poor availability and cost of good prostheses can make salvage the more practical option even when it is prolonged; equally, the cost of repeated surgery may make early amputation the more humane choice. The decision must be individual.`
        },
        {
          title: 'Principles of amputation in trauma',
          content: `When amputation is chosen, it should be planned as a reconstructive operation. Length should be preserved where the soft tissue allows, because a below-knee amputation preserves the knee and requires substantially less energy to walk than an above-knee amputation. Tissue that is viable from the amputated part (spare parts surgery), such as plantar skin or a fillet flap, can be used to preserve length or to cover the stump. In contaminated injuries a guillotine or open amputation with delayed closure is safer than primary closure. Nerves should be divided cleanly under gentle traction so that the cut ends retract away from the scar, and targeted muscle reinnervation or regenerative peripheral nerve interfaces can reduce neuroma and phantom pain in centres that offer them. Early referral for prosthetic fitting and psychological support improves outcomes.`
        }
      ]
    },
    {
      title: 'Complications and Their Management',
      content: `Complications are frequent after severe lower limb trauma, and the plastic surgeon must anticipate and manage them.

**Fracture-related infection.** The international consensus definition (Metsemakers and colleagues, 2018) lists confirmatory criteria: a fistula, sinus or wound breakdown communicating with the bone or implant; purulent drainage or pus found at surgery; phenotypically indistinguishable pathogens identified in at least two separate deep tissue samples; and the presence of microorganisms in deep tissue on histology. Suggestive criteria include clinical signs such as redness, swelling, warmth and pain, raised inflammatory markers, radiological signs and new wound drainage.

Management follows the same orthoplastic principles as the original injury: debridement of all infected and dead tissue, including bone and sequestra; removal or exchange of loose or infected implants; stabilisation; management of dead space with antibiotic carriers; vascularised soft tissue cover; and culture-directed antibiotic therapy. Early infections with a stable implant may be managed with debridement, antibiotics and implant retention; late or chronic infections usually require implant removal and staged reconstruction.

**Chronic osteomyelitis.** Chronic osteomyelitis of the tibia is very common in Nigerian practice, often following neglected open fractures or traditional treatment. The Cierny–Mader classification describes anatomical type (medullary, superficial, localised and diffuse) and host physiology (A normal host; B compromised locally or systemically; C host in whom treatment is worse than the disease). Treatment of the localised and diffuse types requires radical excision of sequestra and infected bone back to bleeding bone (the "paprika sign"), stabilisation, dead space management, and well vascularised soft tissue cover, followed by bone reconstruction as needed. A long-standing sinus or ulcer that changes character should be biopsied to exclude Marjolin's ulcer, a squamous cell carcinoma arising in a chronic wound.`,
      subsections: [
        {
          title: 'Flap failure and salvage',
          content: `Total or partial flap loss requires a clear plan.

1. Recognise compromise early through regular monitoring and an agreed threshold for calling a senior surgeon.
2. Release tight dressings and sutures and check for haematoma, kinking or compression at the bedside.
3. Return a compromised free flap to theatre without delay; explore the anastomoses, remove clot, revise the anastomosis or add a vein graft, and consider thrombolysis or leech therapy for persistent venous congestion if available.
4. For pedicled flaps with venous congestion, release the inset, loosen tunnels, elevate the limb, and consider medicinal leeches or chemical leeching with heparin where available.
5. If the flap is lost, debride dead tissue, protect exposed bone with temporary cover, and plan a second flap, usually a free flap from a fresh donor site with recipient vessels outside the zone of injury.

Partial necrosis at the distal margin of a propeller or reverse sural flap is common and is usually treated by debridement and skin grafting once the underlying structures are covered.`
        },
        {
          title: 'Other complications',
          content: `| Complication | Main causes | Management |
| --- | --- | --- |
| Non-union | Bone loss, devascularisation, infection, smoking, unstable fixation | Exclude infection; improve fixation; bone graft; ensure healthy soft tissue cover |
| Malunion | Inadequate reduction, premature loading | Corrective osteotomy, frame correction |
| Joint stiffness and equinus | Immobilisation, muscle loss, pain | Splintage in neutral, early physiotherapy, Achilles lengthening if established |
| Unstable scar and graft breakdown | Graft on bone, shearing, poor sensation | Flap replacement, footwear and education |
| Chronic pain and neuroma | Nerve injury, scarring | Neuropathic analgesia, neuroma surgery, psychological support |
| Venous thromboembolism | Immobility, trauma, surgery | Risk-based thromboprophylaxis, early mobilisation |
| Donor site morbidity | Muscle loss, graft failure, scarring | Careful choice of donor site, primary closure where possible |
| Psychological sequelae | Trauma, disability, disfigurement | Screening for depression and post-traumatic stress, early support |`
        }
      ]
    },
    {
      title: 'Special Patient Groups',
      content: `**Children.** Children have a thick, vascular periosteum, excellent healing potential and rapid remodelling, so bone defects heal more readily and fracture infection rates are generally lower than in adults with similar injuries. The Gustilo classification is less predictive of outcome in children, especially under about twelve years. Treatment must protect the physes: transphyseal pins and screws are avoided where possible, and growth disturbance must be monitored over years. Children tolerate microsurgery well despite small vessels, and free flaps have high success rates in experienced hands. Lawnmower and motor vehicle injuries are common causes in high income settings; in West Africa, road traffic injuries to child pedestrians and motorcycle passengers predominate. Antibiotic doses are weight based, and psychological support for the child and family is part of care.

**The elderly.** Older patients have thin atrophic skin, fragile vessels, osteoporotic bone and more comorbidity. The pretibial laceration is the classic soft tissue injury of the elderly leg, often a distally based skin flap raised by a trivial injury. Management includes evacuation of haematoma, conservative replacement of viable skin with adhesive strips rather than tight sutures, and early excision and split thickness grafting of non-viable flaps or larger defects, with attention to oedema and mobility. For open fractures, a simpler reconstruction that permits early weight bearing is often better than a prolonged salvage pathway, and primary amputation should be discussed openly where frailty and comorbidity make long reconstruction unrealistic.

**Pregnancy.** The pregnant trauma patient is resuscitated with attention to aortocaval compression (left lateral tilt after mid-pregnancy) and to fetal monitoring with obstetric input. Necessary imaging, including radiographs and CT, should not be withheld, but shielding and dose minimisation are used. Antibiotics should be chosen for safety in pregnancy: penicillins and cephalosporins are generally acceptable, whereas aminoglycosides are used only when clearly needed, and tetracyclines are avoided. Thromboprophylaxis is particularly important. Lengthy elective reconstruction may be staged until after delivery when this is safe.

**Comorbid patients.** Diabetes, peripheral arterial disease, sickle cell disease, HIV infection and smoking all increase the risk of wound breakdown, infection and flap complications. Smoking cessation is strongly advised; it impairs bone healing and increases flap complications. In peripheral arterial disease, revascularisation should precede reconstruction. In sickle cell disease, avoid hypothermia, dehydration, acidosis and hypoxia, consider transfusion in consultation with haematology before major surgery, and use tourniquets cautiously.`,
      subsections: [
        {
          title: 'The diabetic and ischaemic foot',
          content: `Although distinct from trauma, diabetic foot wounds are a large part of lower limb reconstruction in Nigeria. Principles include control of infection by urgent drainage and debridement, revascularisation guided by the angiosome concept where possible, offloading, glycaemic control, and only then reconstruction. Reconstruction ranges from healing by secondary intention and grafting to local flaps (rotation flaps, toe fillet flaps), regional flaps (medial plantar, reverse sural in carefully selected patients) and free flaps in selected patients with good inflow. Recurrence is common, so footwear, education and surveillance are part of the treatment.`
        }
      ]
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `The principles of lower limb reconstruction are universal, but their application must be adapted to the available resources. In much of West Africa, the main constraints are late presentation, limited theatre time, intermittent electricity, limited intensive care and blood, few microsurgeons, scarce negative pressure devices and imaging, and patients who pay out of pocket.

**Practical adaptations**

- Early antibiotics, tetanus prophylaxis, splintage and a photograph of the wound are cheap and save limbs; they should be standard in every emergency department.
- Thorough debridement by a senior surgeon matters more than any expensive technology. Repeated debridement until the wound is clean is better than early closure over dead tissue.
- External fixators are widely available, quick to apply and suitable for damage control; place pins with future flaps and vessels in mind.
- Pedicled flaps are the workhorses. The gastrocnemius, soleus, fasciocutaneous, propeller and reverse sural flaps, together with cross-leg flaps in selected cases, can cover most defects without a microscope. A sound knowledge of perforator anatomy and a handheld Doppler extend these options greatly.
- The cross-leg flap, though old, remains a useful option when the recipient leg has no usable vessels or local tissue and free tissue transfer is unavailable. It requires immobilisation of both legs, usually with external fixators linking the legs, and division of the pedicle at about three weeks; it is uncomfortable and unsuitable for elderly patients or those with stiff joints, but it can save a limb.
- Improvised negative pressure dressings (foam or gauze, a drain and wall suction under adhesive film) are used in many units, but they must not delay definitive cover.
- Free flaps should be performed where a trained team, reliable instruments and an overnight monitoring routine exist. Clinical monitoring by trained nurses with a handheld Doppler is adequate and is the standard in most units.
- Bone transport with locally available or reused ring fixators, and the induced membrane technique with antibiotic cement, are both feasible without microsurgery.
- Counselling about the duration and cost of salvage must be honest from the start, and involvement of social workers and the family is important.

**Working with traditional bone setters.** Many patients first consult a traditional bone setter, and outright condemnation tends to alienate patients. Educating communities about early hospital presentation for open wounds, and recognising the complications of tight splinting (gangrene, compartment syndrome and pressure sores) are part of the role of the reconstructive surgeon.

**Building orthoplastic services.** Joint ward rounds, combined trauma lists, shared protocols for antibiotics and timing, a register of open fractures, regular audit against agreed standards, and training of residents in both specialties are achievable in teaching hospitals and steadily improve outcomes.`,
      subsections: [
        {
          title: 'A practical algorithm for the open tibia',
          content: `The following sequence summarises the approach to a severe open tibial fracture in a teaching hospital.

1. Resuscitate according to ATLS principles; control bleeding.
2. Document neurovascular status; treat ischaemia and compartment syndrome as emergencies.
3. Give intravenous antibiotics within one hour and tetanus prophylaxis.
4. Photograph, dress, splint and image the limb.
5. Make a joint orthoplastic plan and book debridement within twelve hours for high energy injuries, or immediately for gross contamination or vascular injury.
6. Perform systematic debridement, classify the injury, stabilise the skeleton and protect the wound.
7. Perform a second look within 48 hours if needed.
8. Provide definitive fixation and cover within 72 hours where possible, choosing the flap by zone, defect and zone of injury.
9. Reconstruct bone defects once the soft tissue envelope is healthy.
10. Rehabilitate early, monitor for infection and non-union, and follow up long term.`
        }
      ]
    },
    {
      title: 'Rehabilitation, Outcomes and Prognosis',
      content: `Reconstruction does not end with wound healing. The patient's final function depends on the bony union, the joints, the muscles, the nerves, pain control and psychological recovery.

**Rehabilitation principles.** Physiotherapy begins on the first postoperative day with breathing exercises, upper limb and contralateral limb exercises, and isometric work of the injured limb where possible. The ankle is splinted in neutral to prevent equinus contracture, especially when the posterior compartment muscles have been injured or used as flaps. Dangling and dependency of flaps are introduced gradually. Weight bearing is guided by the fixation and the stage of union. Compression garments help to control oedema and scarring once flaps and grafts are stable. Occupational therapy, vocational rehabilitation and psychological support are often overlooked but strongly influence the return to work.

**Prognosis.** Outcomes after severe open tibial fractures improve when debridement is thorough, antibiotics are early, definitive cover is achieved within the first few days, and treatment is delivered by a combined team. Nevertheless, the LEAP study showed that many patients have long-term disability whichever treatment is chosen, and that social and psychological factors predict outcome as strongly as the injury. Patients should be counselled that recovery takes many months, that further operations may be needed, and that a successful salvage may still leave pain, stiffness or reduced capacity for heavy work.

**Measuring outcome.** Useful measures include time to union, infection, number of operations, return to work, patient reported measures (such as the Sickness Impact Profile used in LEAP, the Short Form 36, and limb-specific scores), and for amputees the duration of prosthetic use. Audit against standards for antibiotic timing, debridement timing and time to definitive cover is a practical way to improve a unit's results.`,
      subsections: [
        {
          title: 'Long-term surveillance',
          content: `Long-term follow up should look for late infection (which may appear years after union), stress fractures of grafted or transported bone, breakdown of grafted or insensate skin, Marjolin's ulcer in chronic sinuses, growth disturbance in children, post-traumatic arthritis of the knee and ankle, and chronic pain. Patients with flaps over the shin and heel should be taught daily skin inspection and given advice on footwear, and they should be told to return early if the skin breaks down.`
        }
      ]
    }
  ],
  keyPoints: [
    'Bone and soft tissue form a single problem in open lower limb fractures; orthopaedic and plastic surgeons should plan and operate together from the first debridement',
    'The Gustilo–Anderson type is assigned after debridement, not in the emergency room; IIIB means a flap is needed and IIIC means an arterial injury needing repair for salvage',
    'Intravenous antibiotics within one hour of injury and tetanus prophylaxis are the most effective early measures against infection',
    'Debridement should be performed immediately for gross contamination or vascular compromise, within twelve hours for other high energy injuries and within twenty-four hours for low energy injuries',
    'Low pressure saline irrigation is adequate; the FLOW trial found no benefit of soap solution or high pressure lavage',
    'Godina showed that free flaps within 72 hours had 0.75% failure and 1.5% infection, compared with about 12% failure and 17.5% infection between 72 hours and three months',
    'Definitive internal fixation should only be performed when it can be followed immediately by definitive soft tissue cover',
    'The medial gastrocnemius covers the knee and proximal third, soleus the middle third, and the distal third usually needs a free, propeller or reverse sural flap',
    'Free flap anastomoses must be outside the zone of injury; the posterior tibial artery is the commonest recipient, and end-to-side anastomosis preserves distal flow',
    'Negative pressure wound therapy does not replace early definitive cover; the WOLLF trial showed no advantage over standard dressings',
    'The LEAP study found similar two-year function after salvage and amputation, with outcomes driven strongly by social and psychological factors',
    'Absent plantar sensation at presentation is not an indication for amputation; over half of salvaged insensate limbs regained sensation',
    'No limb salvage score, including MESS, is accurate enough to decide on amputation alone',
    'Segmental bone loss can be managed by the induced membrane technique, bone transport or vascularised fibula, always under a healthy soft tissue envelope'
  ],
  examTips: [
    'When asked to classify an open fracture, state that the Gustilo type is finalised after debridement, and name its limitation of only moderate interobserver agreement',
    'Quote Godina’s timing figures accurately and explain why the intermediate period (72 hours to three months) carried the worst results',
    'In a viva on a distal third tibial defect, discuss the zone of injury before naming a flap, and offer a free flap, a propeller flap and a reverse sural flap with their indications',
    'Describe the step-by-step raising of a medial gastrocnemius flap, including identification of the plane between gastrocnemius and soleus and the sural nerve in the midline',
    'For the salvage versus amputation question, cite LEAP, the plantar sensation analysis and the poor predictive value of scores, then emphasise patient factors and local resources',
    'Know at least one score developed in a low or middle income setting: the Ganga Hospital Open Injury Score and its thresholds',
    'When discussing bone loss, compare the induced membrane technique, bone transport and the free fibula in a table, with timing for each stage',
    'Always begin a clinical scenario with ATLS priorities before the limb; examiners penalise candidates who jump straight to flaps'
  ],
  clinicalPearls: [
    'Photograph the wound in the emergency room and then leave the dressing alone; each inspection adds contamination and the photograph lets the whole team see the injury',
    'Assume degloved skin is dead until it proves otherwise; its perforators have been sheared and it will usually declare itself within 48 hours',
    'A palpable pulse does not exclude compartment syndrome; pain on passive stretch is the earliest reliable sign',
    'Before placing an external fixator, mark the gastrocnemius arc, the perforators and the posterior tibial vessels so that pins avoid them',
    'The midline raphe between the heads of gastrocnemius is marked by the sural nerve and small saphenous vein, which guide the dissection',
    'In the reverse sural flap, never tunnel the pedicle under tight skin; open the bridge or graft over the pedicle to prevent venous congestion',
    'A purple, swollen flap with brisk capillary refill and dark bleeding on pinprick is congested; one that is pale, cold and does not bleed has arterial failure, and both need urgent action',
    'Acute shortening of a few centimetres can turn an impossible defect into a direct closure or a small local flap, and the length can be restored later',
    'Sequestra and infected implants keep osteomyelitis alive; no flap will cure infection if dead bone is left behind'
  ],
  commonMistakes: [
    'Classifying the fracture in the emergency room from the size of the skin wound rather than after debridement',
    'Delaying antibiotics until the patient reaches theatre, or continuing them for weeks without indication',
    'Inadequate debridement because of fear of creating a large defect; leaving dead muscle or devitalised bone invites infection',
    'Placing definitive internal fixation under a wound that is then left open for days awaiting cover',
    'Choosing a local muscle or perforator flap that lies within the zone of injury, leading to partial or complete flap loss',
    'Placing a skin graft directly on bare tibial cortex, which fails or breaks down repeatedly',
    'Using prolonged negative pressure dressing as a substitute for definitive flap cover',
    'Recommending amputation solely on the basis of absent plantar sensation or a high MESS',
    'Performing end-to-end anastomosis to the only remaining artery of the leg, which risks the foot',
    'Starting bone reconstruction before a healthy soft tissue envelope has been established'
  ],
  references: [
    'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458',
    'Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746',
    'Godina M. Early microsurgical reconstruction of complex trauma of the extremities. Plast Reconstr Surg. 1986;78(3):285–292',
    'Bosse MJ, MacKenzie EJ, Kellam JF, et al. An analysis of outcomes of reconstruction or amputation after leg-threatening injuries. N Engl J Med. 2002;347(24):1924–1931',
    'Bosse MJ, McCarthy ML, Jones AL, et al. The insensate foot following severe lower extremity trauma: an indication for amputation? J Bone Joint Surg Am. 2005;87(12):2601–2608',
    'Bosse MJ, MacKenzie EJ, Kellam JF, et al. A prospective evaluation of the clinical utility of the lower-extremity injury-severity scores. J Bone Joint Surg Am. 2001;83(1):3–14',
    'Johansen K, Daines M, Howey T, Helfet D, Hansen ST Jr. Objective criteria accurately predict amputation following lower extremity trauma. J Trauma. 1990;30(5):568–572',
    'Rajasekaran S, Naresh Babu J, Dheenadhayalan J, et al. A score for predicting salvage and outcome in Gustilo type-IIIA and type-IIIB open tibial fractures. J Bone Joint Surg Br. 2006;88(10):1351–1360',
    'Eccles S, Handley B, Khan U, McFadyen I, Nanchahal J, Nayagam S, editors. Standards for the Management of Open Fractures (British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons). Oxford University Press; 2020',
    'Brumback RJ, Jones AL. Interobserver agreement in the classification of open fractures of the tibia: the results of a survey of two hundred and forty-five orthopaedic surgeons. J Bone Joint Surg Am. 1994;76(8):1162–1166',
    'Arnez ZM, Khan U, Tyler MP. Classification of soft-tissue degloving in limb trauma. J Plast Reconstr Aesthet Surg. 2010;63(11)',
    'Costa ML, Achten J, Bruce J, et al. Effect of negative pressure wound therapy vs standard wound management on 12-month disability among adults with severe open fracture of the lower limb: the WOLLF randomized clinical trial. JAMA. 2018;319(22):2280–2288',
    'FLOW Investigators. A trial of wound irrigation in the initial management of open fracture wounds. N Engl J Med. 2015;373(27):2629–2641',
    'Metsemakers WJ, Morgenstern M, McNally MA, et al. Fracture-related infection: a consensus on definition from an international expert group. Injury. 2018;49(3):505–510',
    'Masquelet AC, Begue T. The concept of induced membrane for reconstruction of long bone defects. Orthop Clin North Am. 2010;41(1):27–37',
    'Neligan PC, editor. Plastic Surgery. 4th ed. Volume 4: Lower Extremity, Trunk and Burns. Elsevier; 2018',
    'Chung KC, editor. Grabb and Smith\'s Plastic Surgery. 8th ed. Wolters Kluwer; 2019',
    'World Health Organization. Global Status Report on Road Safety 2023. Geneva: WHO; 2023'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 28-year-old motorcyclist has an open tibial shaft fracture. In the emergency room the wound is 2 cm long. At debridement there is extensive periosteal stripping and a 6 cm area of exposed bare cortex that cannot be covered by local tissue. How should this fracture be classified?',
      options: [
        'Gustilo type I',
        'Gustilo type II',
        'Gustilo type IIIB',
        'Gustilo type IIIA',
        'Gustilo type IIIC'
      ],
      correctAnswer: 2,
      explanation: 'The Gustilo type is assigned after debridement, when the true extent of soft tissue damage is visible. Periosteal stripping with exposed bone that needs a flap defines type IIIB, regardless of the small skin wound seen in the emergency room. Types I and II would be suggested by the initial wound size alone, which is the classic error. Type IIIA implies adequate soft tissue cover of bone after debridement, and IIIC requires an arterial injury needing repair, neither of which is present.'
    },
    {
      id: 'q2',
      question: 'A 35-year-old man arrives one hour after a road crash with a Gustilo type III open tibial fracture. He is haemodynamically stable. Which single early intervention has the strongest evidence for reducing deep infection?',
      options: [
        'Intravenous antibiotics given as soon as possible after injury',
        'Wound swabs for culture before dressing',
        'High pressure pulsatile lavage in the emergency room',
        'Immediate application of negative pressure wound therapy',
        'Primary closure of the wound in the emergency room'
      ],
      correctAnswer: 0,
      explanation: 'Early intravenous antibiotics, ideally within one hour of injury, are the most effective early measure against infection in open fractures. Pre-debridement swabs do not predict the later infecting organism. Lavage belongs in theatre, and the FLOW trial found no advantage of high over low pressure. The WOLLF trial found no reduction in deep infection with negative pressure therapy. Primary closure in the emergency room, before formal debridement, traps contamination and dead tissue and increases infection.'
    },
    {
      id: 'q3',
      question: 'A farmer sustains an open tibial fracture heavily contaminated with soil and animal faeces. The limb is well perfused. According to current British open fracture standards, when should debridement ideally be performed?',
      options: [
        'Within twenty-four hours, as for low energy injuries',
        'Within six hours, according to the traditional rule',
        'Within seventy-two hours, together with definitive cover',
        'Within twelve hours, as for other high energy injuries',
        'Immediately, as soon as the patient is fit for theatre'
      ],
      correctAnswer: 4,
      explanation: 'Highly contaminated agricultural, aquatic or sewage wounds, and limbs with vascular compromise, warrant immediate debridement. Other high energy open fractures should be debrided within twelve hours, and low energy injuries within twenty-four hours, so those options apply to different injuries. The six-hour rule lacks evidence support and has been abandoned. Seventy-two hours is the target for definitive soft tissue cover, not for the first debridement, and waiting that long in a grossly contaminated wound invites serious infection.'
    },
    {
      id: 'q4',
      question: 'In Godina\'s 1986 series of free flaps for extremity trauma, which period of reconstruction was associated with the highest rates of flap failure and infection?',
      options: [
        'Within the first 24 hours',
        'Between 72 hours and three months',
        'Within 72 hours',
        'After three months',
        'After six months'
      ],
      correctAnswer: 1,
      explanation: 'Godina found that free flaps performed between 72 hours and three months had a failure rate of about 12% and an infection rate of about 17.5%, the worst outcomes. Reconstruction within 72 hours had 0.75% failure and 1.5% infection. Late reconstruction after three months had intermediate results, about 9.5% failure and 6% infection. He did not analyse a separate first-24-hour or six-month group. The poor intermediate results were attributed to colonisation, oedema and inflammation of the wound and recipient vessels.'
    },
    {
      id: 'q5',
      question: 'A 40-year-old man has a Gustilo IIIB fracture of the proximal tibia with a 6 by 5 cm defect exposing bone just below the tibial tuberosity. The posterior calf is uninjured. What is the most appropriate first-line reconstruction?',
      options: [
        'Split thickness skin graft directly on the bone',
        'Reverse sural fasciocutaneous flap',
        'Soleus muscle flap with skin graft',
        'Medial gastrocnemius muscle flap with skin graft',
        'Free latissimus dorsi flap'
      ],
      correctAnswer: 3,
      explanation: 'The medial head of gastrocnemius is the workhorse for the knee and proximal third of the tibia, with a reliable medial sural pedicle and a good arc of rotation, and it is uninjured here. A graft will not take on bare cortex. The reverse sural flap is designed for the distal third, ankle and heel and does not reach the proximal tibia reliably. Soleus is best for the middle third. A free flap is unnecessary when a reliable local muscle outside the zone of injury is available.'
    },
    {
      id: 'q6',
      question: 'A 30-year-old woman has a 4 by 3 cm defect over the distal third of the tibia with exposed bone, five days after injury. Doppler identifies a strong posterior tibial artery perforator 7 cm above the medial malleolus, outside the zone of injury. Free flap expertise is not available this week. Which option is most suitable?',
      options: [
        'Perforator-based propeller flap on the posterior tibial perforator',
        'Medial gastrocnemius muscle flap',
        'Split thickness skin graft on the bone after drilling the cortex',
        'Proximally based soleus muscle flap',
        'Continued negative pressure therapy until free flap expertise becomes available'
      ],
      correctAnswer: 0,
      explanation: 'A propeller flap on a reliable posterior tibial perforator outside the zone of injury gives like for like cover of a small to moderate distal third defect without microsurgery. The medial gastrocnemius does not reach the distal third. Drilling cortex to grow granulation tissue for grafting is slow and gives unstable cover. A proximally based soleus rarely reaches the distal third reliably. Prolonged negative pressure therapy delays definitive cover and increases infection risk, so it should not replace a feasible flap.'
    },
    {
      id: 'q7',
      question: 'Two days after a reverse sural flap to the heel, the flap is swollen and purple with brisk capillary refill and dark bleeding on pinprick. The pedicle was passed through a subcutaneous tunnel. What is the most likely cause?',
      options: [
        'Arterial insufficiency from injury to the peroneal artery',
        'Infection of the flap',
        'Venous congestion from compression of the pedicle in the tunnel',
        'Haematoma at the donor site',
        'Reperfusion injury of the skin paddle'
      ],
      correctAnswer: 2,
      explanation: 'A purple, swollen flap with brisk capillary refill and dark bleeding is venously congested, and tunnelling the adipofascial pedicle of a reverse sural flap is a classic cause, because compression obstructs the delicate venous outflow. Arterial insufficiency produces a pale, cold flap without bleeding. Infection causes erythema, pus and fever rather than this picture. A donor site haematoma does not congest the flap. Reperfusion injury does not typically present with this pattern. Treatment is release of the tunnel, elevation and, if available, leeches.'
    },
    {
      id: 'q8',
      question: 'A free anterolateral thigh flap is planned for a large distal third tibial defect. The anterior tibial artery was injured and is occluded on CT angiography; the posterior tibial artery is intact and supplies the foot. How should the arterial anastomosis be performed?',
      options: [
        'End-to-end to the posterior tibial artery at the level of the defect',
        'End-to-end to the occluded anterior tibial artery after thrombectomy',
        'End-to-side to the peroneal artery within the zone of injury',
        'End-to-end to the posterior tibial artery distal to the defect',
        'End-to-side to the posterior tibial artery proximal to the zone of injury'
      ],
      correctAnswer: 4,
      explanation: 'When the leg depends on a single remaining artery, an end-to-side anastomosis preserves distal flow to the foot, and the anastomosis should be outside the zone of injury, usually proximal to it. End-to-end anastomosis to the only patent artery would devascularise the foot, whether performed at or distal to the defect. An occluded, injured anterior tibial artery is not a safe recipient. Anastomosis within the zone of injury risks spasm and thrombosis because the vessel wall and surrounding tissue are damaged.'
    },
    {
      id: 'q9',
      question: 'A 25-year-old man has a crushed leg with absent plantar sensation on presentation. The tibial nerve is in continuity at exploration. The family asks whether absent sensation means the leg should be amputated. What does the best evidence show?',
      options: [
        'Absent plantar sensation at presentation is an absolute indication for amputation',
        'More than half of such salvaged patients regain plantar sensation by two years',
        'Absent sensation predicts failure of salvage in most patients',
        'Sensation never returns unless the nerve is grafted',
        'Absent sensation has no prognostic meaning even if the nerve is transected'
      ],
      correctAnswer: 1,
      explanation: 'The LEAP analysis by Bosse and colleagues (2005) found that more than half of patients with an insensate foot at presentation who underwent salvage regained plantar sensation by two years, with outcomes similar to those with initial sensation. Initial insensibility often reflects neurapraxia or ischaemia. It is therefore not an absolute indication for amputation and does not predict failure. A nerve in continuity does not need grafting. A confirmed complete transection of the tibial nerve in an adult remains significant, so it cannot be dismissed.'
    },
    {
      id: 'q10',
      question: 'Regarding the main finding of the Lower Extremity Assessment Project comparing reconstruction with amputation for limb-threatening injuries, which statement is correct?',
      options: [
        'Amputation gave significantly better function at two years',
        'Reconstruction gave significantly better function at two years',
        'A MESS of seven or more reliably identified limbs that should be amputated',
        'Function at two years was similar, and social factors strongly influenced outcome',
        'Most patients in both groups returned to full pre-injury function'
      ],
      correctAnswer: 3,
      explanation: 'LEAP found no significant difference in Sickness Impact Profile scores at two years between reconstruction and amputation. Outcomes in both groups were poor, and factors such as poverty, lower education, smoking, poor social support, low self-efficacy and litigation predicted worse outcomes. Neither treatment was superior, so the first two options are wrong. LEAP also showed that injury severity scores, including MESS, lacked the sensitivity to decide on amputation. Many patients had persistent disability rather than full recovery.'
    },
    {
      id: 'q11',
      question: 'A 32-year-old has a Gustilo IIIB tibial fracture with a 7 cm segmental bone defect after debridement. A free fasciocutaneous flap is planned and the team intends to use the induced membrane technique. What should be placed in the bone gap at the first stage?',
      options: [
        'Cancellous iliac crest autograft',
        'A polymethylmethacrylate cement spacer, often antibiotic loaded',
        'A vascularised fibula graft',
        'A collagen sponge with growth factor',
        'Nothing; the gap is left to fill with haematoma'
      ],
      correctAnswer: 1,
      explanation: 'In the Masquelet induced membrane technique, the first stage fills the gap with a cement spacer, often loaded with antibiotic, which induces a vascularised membrane. At about 6–8 weeks the spacer is removed and the membrane cavity is filled with cancellous autograft. Placing graft at the first stage, into a freshly debrided contaminated wound, risks infection and resorption. A vascularised fibula is a different strategy. Leaving the gap empty provides no membrane and no dead space control.'
    },
    {
      id: 'q12',
      question: 'During bone transport with a ring fixator after tibial corticotomy, what is the usual rate and rhythm of distraction in an adult?',
      options: [
        '3 mm per day in a single step',
        '0.25 mm per day in one step',
        '2 mm per day in two steps',
        '0.5 mm per week',
        '1 mm per day in four increments of 0.25 mm'
      ],
      correctAnswer: 4,
      explanation: 'Ilizarov established that distraction of about 1 mm per day, divided into four increments of 0.25 mm, after a latency of about 5–7 days, produces good regenerate bone. Faster rates such as 2–3 mm per day risk poor regenerate, nerve stretch and premature failure of bone formation. Very slow rates such as 0.25 mm per day or 0.5 mm per week risk premature consolidation of the corticotomy before the gap is closed. Dividing the daily distance into small steps improves the quality of the regenerate.'
    },
    {
      id: 'q13',
      question: 'Two hours after a free gracilis flap to the ankle, the nurse reports that the skin graft over the muscle is pale and the muscle does not bleed when pricked. Doppler over the pedicle is silent. What is the most appropriate action?',
      options: [
        'Immediate return to theatre to explore the anastomosis',
        'Elevate the leg and review in the morning',
        'Apply medicinal leeches',
        'Start a heparin infusion and observe overnight',
        'Remove some sutures and apply warm packs'
      ],
      correctAnswer: 0,
      explanation: 'A pale flap with no bleeding and an absent Doppler signal indicates arterial failure, and salvage depends on prompt return to theatre to explore and revise the anastomosis. Each hour of delay reduces the chance of rescue. Elevation helps venous congestion but worsens arterial inflow. Leeches treat venous congestion, not arterial thrombosis. Anticoagulation alone will not reopen an occluded anastomosis. Removing sutures and warming may help a congested pedicled flap but are inadequate for arterial thrombosis.'
    },
    {
      id: 'q14',
      question: 'A 22-year-old has a closed tibial fracture after a high energy crash. Six hours later he has severe pain unrelieved by opioids and pain on passive toe flexion. Dorsalis pedis pulse is palpable. What is the most appropriate next step?',
      options: [
        'Reassure, because a palpable pulse excludes compartment syndrome',
        'Elevate the leg high above the heart and repeat examination in four hours',
        'Increase the dose of opioid analgesia',
        'Urgent four-compartment fasciotomy through two incisions',
        'Arrange CT angiography of the leg'
      ],
      correctAnswer: 3,
      explanation: 'Pain out of proportion to the injury and pain on passive stretch are the earliest reliable signs of compartment syndrome, and a palpable pulse does not exclude it. The treatment is urgent fasciotomy of all four compartments through anterolateral and posteromedial incisions. Elevating the leg high above the heart reduces arterial perfusion pressure and may worsen ischaemia. Increasing analgesia masks the progression. CT angiography assesses arterial injury but delays the decisive treatment and does not diagnose compartment syndrome.'
    },
    {
      id: 'q15',
      question: 'Five weeks after nailing of an open tibial fracture covered with a local flap, a 30-year-old man has a sinus discharging pus that probes to the nail. The fracture is not united and the nail is stable. Which statement best reflects the consensus definition of fracture-related infection?',
      options: [
        'Infection is confirmed only if the C-reactive protein is raised',
        'Infection is confirmed only if an organism grows from a superficial swab',
        'A sinus communicating with the implant is a confirmatory criterion',
        'Infection cannot be diagnosed while the implant is in place',
        'Infection is confirmed only if radiographs show sequestra'
      ],
      correctAnswer: 2,
      explanation: 'In the international consensus definition, a fistula, sinus or wound breakdown communicating with the bone or implant is a confirmatory criterion, as are pus at surgery, identical pathogens in at least two deep samples, and organisms on histology. A raised C-reactive protein and radiological changes are only suggestive criteria. Superficial swabs are unreliable because they grow colonising organisms. Infection is frequently diagnosed with implants in place, and the presence of an implant does not prevent the diagnosis.'
    },
    {
      id: 'q16',
      question: 'A 76-year-old woman knocks her shin on a car door and raises a 6 cm distally based pretibial skin flap that is dusky with a haematoma beneath it. What is the most appropriate management?',
      options: [
        'Suture the flap back tightly with interrupted sutures',
        'Raise a medial gastrocnemius flap',
        'Leave the haematoma and apply a compression bandage',
        'Free tissue transfer within 72 hours',
        'Evacuate the haematoma, and excise and graft the non-viable flap'
      ],
      correctAnswer: 4,
      explanation: 'Pretibial lacerations in the elderly often produce thin distally based flaps of doubtful viability, and haematoma beneath them increases necrosis. Evacuation of the haematoma, with excision of non-viable skin and split thickness grafting, gives the most reliable healing. Tight sutures increase tension and necrosis in fragile skin; adhesive strips are preferred for viable flaps. A muscle or free flap is unnecessary because the defect does not expose bone without periosteum. Compression over a haematoma leaves the cause of necrosis in place.'
    },
    {
      id: 'q17',
      question: 'A 45-year-old man has chronic osteomyelitis of the tibia with a discharging sinus for 15 years following treatment by a traditional bone setter. The ulcer has recently become heaped up, painful and bleeds easily. What is the most important next step?',
      options: [
        'A six-week course of intravenous antibiotics',
        'Incisional or wedge biopsy of the ulcer edge',
        'Sequestrectomy and saucerisation without delay',
        'Radiograph of the tibia only',
        'Negative pressure dressing of the ulcer'
      ],
      correctAnswer: 1,
      explanation: 'A change in a long-standing sinus or ulcer, with heaping, pain and bleeding, raises suspicion of Marjolin\'s ulcer, a squamous cell carcinoma arising in chronic wounds. Biopsy of the ulcer edge is the essential next step, because the diagnosis changes management from debridement to oncological resection or amputation. Antibiotics do not treat malignancy. Sequestrectomy without a tissue diagnosis delays the diagnosis and may compromise a later oncological resection. Radiographs alone cannot exclude cancer, and negative pressure therapy over a possible malignancy is inappropriate.'
    },
    {
      id: 'q18',
      question: 'An 8-year-old boy has an open distal tibial fracture with a small area of exposed bone after debridement. Compared with an adult with a similar injury, which feature is most characteristic of the child?',
      options: [
        'A thick vascular periosteum with greater healing potential',
        'A higher rate of non-union',
        'An absolute contraindication to free tissue transfer',
        'A higher predictive value of the Gustilo classification',
        'No need for antibiotic prophylaxis'
      ],
      correctAnswer: 0,
      explanation: 'Children have a thick, vascular periosteum that contributes strongly to bone healing and remodelling, so non-union and infection rates are generally lower than in adults with similar injuries. Non-union is less, not more, common. Free flaps can be performed successfully in children by experienced teams despite smaller vessels. The Gustilo classification is less predictive of outcome in young children. Open fractures in children still require prompt antibiotic prophylaxis, with weight-based dosing.'
    },
    {
      id: 'q19',
      question: 'A 26-year-old has a Gustilo IIIB tibial fracture and a temporary spanning external fixator is to be applied at the first debridement by the orthopaedic team. What is the most important orthoplastic consideration?',
      options: [
        'Pins should be placed as close to the wound as possible for stability',
        'Pins should pass through the posteromedial calf for maximum strength',
        'Pins should avoid future flap territories, pedicles and recipient vessels',
        'Pin placement does not matter if a free flap is planned',
        'A frame should not be used when a flap is planned'
      ],
      correctAnswer: 2,
      explanation: 'Fixation decisions constrain reconstruction, so pins should be placed away from the zone of planned flaps, their pedicles and the recipient vessels, and the frame should allow access to the wound and posterior tibial vessels. Pins close to the wound increase pin-tract contamination and may block cover. Posteromedial pins may injure the posterior tibial vessels and the gastrocnemius or soleus. Placement matters greatly for free flaps because access to recipient vessels is needed. Frames are widely compatible with flap cover.'
    },
    {
      id: 'q20',
      question: 'Using the Ganga Hospital Open Injury Score for a type IIIB tibial fracture, a patient scores a total of 18. What does this score suggest?',
      options: [
        'Salvage is very likely to succeed with a single operation',
        'The fracture is type IIIA',
        'The score is irrelevant because it applies only to IIIC injuries',
        'Primary amputation should be considered seriously',
        'The patient will need no soft tissue reconstruction'
      ],
      correctAnswer: 3,
      explanation: 'In the original Ganga Hospital study, a score of 17 or more favoured amputation, 14 or less was associated with successful salvage, and 15–16 was a grey zone. A score of 18 therefore suggests that amputation should be considered seriously, though the score supports rather than replaces judgement. The score was developed for type IIIA and IIIB injuries, not for IIIC. It does not assign the Gustilo type. A high score predicts more operations and greater complexity, not an absence of reconstruction.'
    },
    {
      id: 'q21',
      question: 'A 38-year-old man has a 12 by 8 cm defect of the distal third of the leg with exposed tibia and fracture, in a long zone of injury that includes the soleus and the perforators of the distal leg. Both posterior tibial and anterior tibial arteries are patent above the zone. What is the best option?',
      options: [
        'Free anterolateral thigh or latissimus dorsi flap anastomosed outside the zone of injury',
        'Distally based hemisoleus flap',
        'Propeller flap on a distal posterior tibial perforator',
        'Split thickness skin graft after a period of negative pressure therapy',
        'Medial gastrocnemius flap with release of its origin'
      ],
      correctAnswer: 0,
      explanation: 'A large distal third defect with injured local muscles and perforators is a classic indication for free tissue transfer with anastomoses outside the zone of injury. The distally based hemisoleus and the propeller flap both depend on tissue and perforators within the zone of injury and would be unreliable. Skin grafting cannot provide durable cover over exposed fractured tibia. The medial gastrocnemius, even with release of its origin, does not reach the distal third and is unsuitable for a defect of this size.'
    },
    {
      id: 'q22',
      question: 'After debridement of a severe open tibial fracture, the team plans to irrigate the wound. Based on the FLOW trial, which irrigation strategy is most appropriate?',
      options: [
        'High pressure pulsatile lavage with castile soap',
        'Low pressure lavage with povidone iodine solution only',
        'Small volume irrigation with hydrogen peroxide',
        'Low pressure irrigation with normal saline',
        'Irrigation with antibiotic solution under high pressure'
      ],
      correctAnswer: 3,
      explanation: 'The FLOW trial found that soap solution did not reduce reoperation compared with saline, and in fact was associated with more reoperations, and it found no clear benefit of high pressure over low or very low pressure irrigation. Low pressure irrigation with large volumes of normal saline is therefore appropriate and inexpensive. Hydrogen peroxide and concentrated antiseptics are toxic to tissues and are not recommended. Antibiotic irrigation under high pressure has no supporting evidence and high pressure may drive contaminants deeper.'
    },
    {
      id: 'q23',
      question: 'A 50-year-old man has a 5 cm heel defect over the weight-bearing area after excision of an ulcer. The posterior tibial artery and its medial plantar branch are intact on Doppler. Which option best restores durable, sensate, like for like cover?',
      options: [
        'Split thickness skin graft',
        'Reverse sural flap',
        'Free latissimus dorsi muscle flap with skin graft',
        'Cross-leg flap',
        'Medial plantar artery (instep) flap'
      ],
      correctAnswer: 4,
      explanation: 'The medial plantar artery flap transfers glabrous, sensate, anchored skin from the non-weight-bearing instep and is the first choice for moderate weight-bearing heel defects when the posterior tibial and medial plantar vessels are intact. A skin graft on the weight-bearing heel breaks down. The reverse sural flap is insensate and less durable on the plantar surface, though useful for the posterior heel. A free muscle flap is reserved for large defects. A cross-leg flap is a salvage option where nothing else is possible.'
    },
    {
      id: 'q24',
      question: 'A 33-year-old man has a Gustilo IIIB tibial fracture. Because of theatre constraints, the team proposes to nail the tibia today and keep the wound under negative pressure for two weeks until a flap list is available. What is the main problem with this plan?',
      options: [
        'Nailing is contraindicated in all open tibial fractures',
        'Negative pressure therapy is absolutely contraindicated over bone',
        'Internal fixation should only be done when definitive cover can follow immediately',
        'A flap should never be performed after nailing',
        'Two weeks is too short for the wound to granulate'
      ],
      correctAnswer: 2,
      explanation: 'Current standards state that definitive internal fixation should be performed only when it can be followed immediately by definitive soft tissue cover, because an exposed internal implant left for days becomes colonised and infected. Prolonged negative pressure therapy does not substitute for cover, and the WOLLF trial showed no advantage over standard dressings. Nailing is widely used for open tibial fractures when cover follows promptly. Negative pressure therapy can be used temporarily over bone. Flaps are routinely performed after nailing.'
    },
    {
      id: 'q25',
      question: 'A 29-year-old woman with a type IIIC injury has a popliteal artery injury and a comminuted tibial fracture. Warm ischaemia time is four hours and fracture fixation will take more than an hour. What is the best sequence?',
      options: [
        'Definitive internal fixation first, then vascular repair',
        'Temporary intraluminal shunt, skeletal stabilisation, then definitive vascular repair and fasciotomy',
        'Vascular repair first without fasciotomy, then fixation',
        'Primary amputation because the ischaemia time exceeds three hours',
        'CT angiography and delayed exploration the next day'
      ],
      correctAnswer: 1,
      explanation: 'A temporary intraluminal shunt restores perfusion quickly, allowing skeletal stabilisation without further ischaemia, and definitive vascular repair is then performed at the correct length, protecting the repair from disruption during fixation. Prophylactic four-compartment fasciotomy is advisable after prolonged ischaemia. Fixation before reperfusion prolongs ischaemia beyond safe limits. Repair before fixation risks disruption, and omitting fasciotomy invites compartment syndrome. Four hours of ischaemia is not an indication for amputation, and delaying until the next day would lose the limb.'
    }
  ]
};

export default article;
