import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Facial Trauma: Assessment and Initial Management of Facial Fractures and Soft Tissue Injuries`,

  overview: `The face is where people meet the world. It carries the airway, the eyes, the organs of smell and taste, the teeth that let us eat, the muscles that let us speak and show emotion, and the features by which every other person recognises us. An injury to the face is therefore never only a cosmetic problem, and it is never only a functional one. A fractured mandible can obstruct the airway within minutes, a retrobulbar haemorrhage can blind an eye within two hours, a missed facial nerve transection can leave a young person with a permanently drooping face, and a poorly aligned lip repair can be seen across a room for the rest of a patient's life.

House officers meet facial trauma constantly. In the emergency department at a Nigerian teaching hospital the commonest story is a young man thrown from a commercial motorcycle without a helmet, followed by assault, falls, sports injuries, animal and human bites, machete wounds and, increasingly, gunshot injuries. Children fall from heights and are bitten by dogs; older adults fall at home; women present with injuries from intimate partner violence that they may not disclose unless asked kindly and privately. Many patients have other injuries too: the force that breaks a face is often enough to injure the brain and the cervical spine, and patients with facial injuries can be drunk, combative and covered in blood, which hides the injuries that matter most.

The intern is rarely the person who performs the definitive repair of a facial fracture, but is very often the person who decides what happens in the first hours. That means keeping the airway open, stopping bleeding, recognising the injuries that are emergencies (airway obstruction, uncontrolled haemorrhage, retrobulbar haemorrhage, globe rupture, septal haematoma, the trapdoor orbital fracture in a child), examining the face systematically so that nothing is missed, ordering the right imaging, repairing simple lacerations well and referring complex ones promptly, and documenting findings carefully before anaesthetic, swelling or surgery changes them.

This lecture works through the subject in the order you will use it. It begins with definitions, epidemiology and the applied anatomy that explains the patterns of injury. It then covers the primary survey with its specific facial airway and bleeding problems, the secondary survey and a systematic facial examination, investigations and their interpretation, and the classification of facial fractures. The management sections deal with each fracture pattern in turn, the ophthalmic emergencies, soft tissue injuries and their repair, bites, tetanus and rabies prophylaxis, and referral and disposition. The final sections cover operative principles you should understand when you assist or prepare a patient for theatre, complications and prognosis, special groups including children, older adults and pregnant women, and the realities of managing facial trauma well in a resource-limited setting.`,

  learningObjectives: [
    `Recognise and manage the immediate threats to life in facial trauma, especially airway obstruction from mandibular and midface fractures and haemorrhage from the nose and mouth`,
    `Perform and document a systematic facial examination, including vision, eye movements, facial nerve branches, sensation in each trigeminal division, dental occlusion and intraoral inspection`,
    `Select and interpret appropriate imaging for facial injuries, including CT with reconstructions and the plain radiograph views used when CT is unavailable`,
    `Describe and classify the common facial fractures, including Le Fort, mandibular, zygomatic, orbital, naso-orbito-ethmoidal and frontal sinus fractures`,
    `Identify and act on the facial emergencies: retrobulbar haemorrhage, globe rupture, nasal septal and auricular haematoma, and the paediatric trapdoor orbital floor fracture`,
    `Repair simple facial lacerations using appropriate anaesthesia, debridement, landmark alignment and suture choice, and recognise injuries that need specialist repair`,
    `Manage bites and contaminated facial wounds correctly, including antibiotic, tetanus and rabies prophylaxis`,
    `Make safe referral and disposition decisions, and adapt assessment and management to children, older adults, pregnant women and a resource-limited setting`
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `**Facial trauma** means any injury to the soft tissues or skeleton of the face, which extends from the hairline above to the inferior border of the mandible below and back to the external ears. The **maxillofacial skeleton** comprises the frontal bone and frontal sinus, the orbits, the nasal bones and naso-orbito-ethmoidal complex, the zygomas, the maxillae and palate, and the mandible with its teeth. Facial soft tissue injuries include abrasions, contusions, lacerations, avulsions, burns and bites, and the specialised structures within them: the eyelids and lacrimal system, the facial nerve, the parotid gland and duct, the lips, the nose and the ears.

For practical purposes the face is divided into thirds. The **upper third** is the frontal bone and frontal sinus. The **middle third**, or midface, runs from the supraorbital rims to the maxillary teeth and contains the orbits, nose, zygomas and maxillae. The **lower third** is the mandible. Injuries are described as **isolated** when confined to one part, and as **panfacial** when the upper, middle and lower thirds are all fractured.`,
      subsections: [
        {
          title: `Global epidemiology`,
          content: `Facial injuries are common in every trauma service in the world. Young men predominate in almost every published series. In high-income countries the commonest causes are assault, falls and sports injuries, and the nasal bones are the most frequently fractured facial bones, followed by the mandible and the zygoma. The introduction of seat belt laws, airbags and drink-driving enforcement has reduced the proportion caused by road traffic crashes in those countries. Alcohol is involved in a large share of assaults and falls. In older adults ground-level falls have become an important cause, and these patients are more likely to be anticoagulated and to have associated head injuries.

Facial fractures are markers of high energy. A meaningful proportion of patients with facial fractures have an associated traumatic brain injury, and cervical spine injury occurs more often in patients with facial fractures than in those without, particularly after high-energy road traffic crashes. Ocular injury accompanies many orbital and zygomatic fractures and can range from a minor corneal abrasion to globe rupture.`
        },
        {
          title: `Nigeria and West Africa`,
          content: `Hospital-based series from Nigerian teaching hospitals have consistently reported a different pattern from that seen in Western emergency departments. Road traffic crashes are the leading cause, with commercial motorcycle crashes prominent since motorcycles became a common form of public transport. Assault, falls, gunshot injuries and animal-related injuries follow. Young men in their twenties and thirties are most affected. In many Nigerian series the mandible, rather than the nose, is the most commonly fractured facial bone, which partly reflects the high-energy mechanisms and partly the fact that simple nasal fractures are often never brought to hospital.

Several local features shape practice. Patients frequently present late, sometimes days after injury, because of distance, cost, initial care elsewhere or attempts at traditional treatment. Helmet use among motorcycle riders and passengers remains inconsistent. Gunshot and machete injuries produce extensive soft tissue loss and comminution. CT scanning may be unavailable out of hours or unaffordable, and plain radiographs, clinical examination and dental impressions remain important. Rabies remains endemic, so dog bites to the face are a true emergency. These realities do not change the principles of care, but they change how you apply them.`
        }
      ]
    },
    {
      title: `Applied Anatomy and Mechanisms of Injury`,
      content: `A working knowledge of facial anatomy explains why certain injuries produce certain signs, why some structures must be repaired and others need not be, and why particular fractures threaten the airway or vision.`,
      subsections: [
        {
          title: `The facial skeleton and its buttresses`,
          content: `The midface is a light framework of thin bone, the walls of the sinuses and orbits, held together by thicker vertical and horizontal pillars called **buttresses**. The vertical buttresses transmit the forces of chewing up to the skull base: the **nasomaxillary** (medial) buttress beside the nose, the **zygomaticomaxillary** (lateral) buttress through the zygoma, and the **pterygomaxillary** (posterior) buttress behind the maxilla. The horizontal buttresses are the frontal bar, the infraorbital rims and zygomatic arches, and the palate and maxillary alveolus.

Because the midface is built to resist vertical forces, it collapses relatively easily under frontal and lateral impact. This crumple-zone design absorbs energy and may protect the brain, but it means the midface fractures in characteristic patterns. Surgical repair aims to restore the buttresses, because restoring them restores facial width, height and projection. The mandible is different: it is a strong U-shaped bone, but it is weaker at the **condylar neck**, the **angle** (especially when a third molar is present), and the **parasymphysis** beside the long canine root. A blow on one side frequently fractures the mandible in two places, classically the body or angle on the side of impact and the condyle on the opposite side.`
        },
        {
          title: `Nerves of the face`,
          content: `The **facial nerve** (cranial nerve VII) supplies the muscles of facial expression. It leaves the skull through the stylomastoid foramen, enters the parotid gland and divides into five main branches: temporal (frontal), zygomatic, buccal, marginal mandibular and cervical. The temporal and marginal mandibular branches have few cross-connections, so injury to them causes a lasting deficit. The zygomatic and buccal branches form a rich network, so a single small branch injury often recovers. As a working rule, facial nerve branches cut medial to a vertical line dropped from the lateral canthus are usually too fine to repair and often recover through arborisation, whereas injuries lateral to that line should be explored and repaired.

The **trigeminal nerve** (cranial nerve V) provides sensation. The **supraorbital and supratrochlear nerves** (V1) supply the forehead and scalp; the **infraorbital nerve** (V2) exits the infraorbital foramen about 1 cm below the infraorbital rim and supplies the lower eyelid, cheek, side of the nose and upper lip; the **inferior alveolar nerve** (V3) runs in the mandibular canal and exits as the **mental nerve** below the premolars to supply the lower lip and chin. Numbness in these territories is a valuable sign of fracture: infraorbital numbness suggests a zygomatic or orbital floor fracture, and lower lip numbness suggests a mandibular body or angle fracture with injury to the inferior alveolar nerve.`
        },
        {
          title: `Parotid duct, lacrimal system and vessels`,
          content: `The **parotid (Stensen's) duct** runs along the middle third of a line from the tragus to the midpoint of the upper lip, crosses the masseter, pierces the buccinator and opens into the mouth opposite the upper second molar. Any deep cheek laceration crossing this line must raise suspicion of duct injury, and buccal branch injury often accompanies it.

The **lacrimal drainage system** starts at the upper and lower puncta on the medial eyelid margins. The canaliculi run medially to the lacrimal sac, which drains through the nasolacrimal duct into the inferior meatus of the nose. Any laceration of the medial eyelid, medial to the puncta, may divide a canaliculus. The **medial canthal tendon** attaches the eyelids to the medial orbital wall, and its disruption in naso-orbito-ethmoidal fractures produces telecanthus.

The face has a superb blood supply from branches of the external carotid artery, chiefly the facial, superficial temporal, maxillary and transverse facial arteries, with contributions from the ophthalmic branches of the internal carotid. This is why facial wounds bleed briskly, why tissue survives on very narrow pedicles, why wounds can be closed later than elsewhere in the body, and why infection after facial repair is relatively uncommon. Severe midface bleeding usually comes from branches of the maxillary artery and the ethmoidal arteries, which are hard to reach directly.`
        },
        {
          title: `Mechanisms of injury`,
          content: `The pattern of injury depends on the energy, direction and area of the impact. Low-energy blows to a small area, such as a punch, produce isolated nasal, zygomatic, orbital floor or mandibular fractures. High-energy blunt impacts across a wide area, such as striking a dashboard or the road, produce Le Fort, naso-orbito-ethmoidal and panfacial fractures. The nasal bones need relatively little force to fracture, while the frontal bone and supraorbital rims need much greater force, so a frontal bone fracture implies a high-energy injury and should prompt a careful search for brain injury.

Penetrating injuries from gunshots, blasts and machetes cause tissue loss, comminution and contamination. Low-velocity handgun injuries cause damage mainly along the track, while high-velocity and shotgun injuries at close range cause extensive avulsion of soft tissue and bone. Bites combine crushing, tearing and heavy bacterial contamination.`
        },
        {
          title: `How injuries threaten the patient`,
          content: `Facial injuries cause harm through several mechanisms that you must anticipate.

- **Airway obstruction**: blood, vomit, broken teeth and dentures in the pharynx; loss of tongue support after bilateral mandibular fractures; posterior and downward displacement of the maxilla after Le Fort fractures; and progressive swelling of the tongue, floor of mouth and pharynx, especially after gunshot wounds and burns.
- **Haemorrhage**: brisk bleeding from scalp and facial lacerations, and less often torrential bleeding from the nose and nasopharynx in midface fractures.
- **Loss of vision**: direct globe injury, raised orbital pressure from retrobulbar haemorrhage, and optic nerve injury in the optic canal.
- **Intracranial complications**: associated brain injury, and cerebrospinal fluid leak through fractures of the anterior skull base with the risk of meningitis.
- **Infection**: open fractures through the teeth-bearing mandible and maxilla are contaminated by oral flora, and bites and contaminated wounds can progress to cellulitis or abscess.
- **Long-term deformity and dysfunction**: malocclusion, diplopia, enophthalmos, facial asymmetry, nasal obstruction, facial paralysis, numbness and disfiguring scars, many of which are much harder to correct late than to prevent early.`
        }
      ]
    },
    {
      title: `Primary Survey: The Facial Airway and Bleeding`,
      content: `Assess every patient with facial trauma using the ATLS approach: airway with cervical spine protection, breathing, circulation with haemorrhage control, disability and exposure. A dramatic facial injury distracts everybody in the room, so deliberately look past it for the injuries that kill: tension pneumothorax, haemothorax, intra-abdominal bleeding, pelvic fracture and expanding intracranial haematoma. Facial injuries alone rarely cause hypovolaemic shock; if the patient is shocked, look for bleeding elsewhere before blaming the face, unless there is obvious torrential nasal or oral haemorrhage.`,
      subsections: [
        {
          title: `Recognising the threatened airway`,
          content: `Look, listen and feel. A patient who is talking clearly in a normal voice has, for the moment, a patent airway. Warning signs include stridor, gurgling, hoarseness, drooling or inability to swallow saliva, agitation, insistence on sitting up and leaning forward, and falling oxygen saturation.

Specific facial patterns threaten the airway:

- **Bilateral parasymphyseal or comminuted anterior mandibular fractures** release the anterior attachment of the tongue (genioglossus), so the tongue falls back against the posterior pharyngeal wall when the patient lies supine.
- **Le Fort fractures** allow the maxilla to slide backwards and downwards along the inclined skull base, so the soft palate is pushed against the posterior pharyngeal wall.
- **Gunshot and blast injuries** cause progressive swelling over hours, so a patient who is talking on arrival can obstruct later.
- **Expanding haematoma** of the floor of mouth or neck, and burns of the face with inhalation injury.

A patient with facial injuries who is conscious and protecting the airway by sitting forward should be allowed to stay that way while help is summoned. Forcing such a patient to lie flat on a spinal board can precipitate obstruction. Spinal precautions must be balanced against the airway, and the airway takes priority.`
        },
        {
          title: `Simple airway manoeuvres in facial trauma`,
          content: `Start with the simple measures and call senior anaesthetic help early.

1. Suction the mouth and pharynx with a rigid wide-bore sucker under direct vision, and remove loose teeth, dentures and debris. Account for every missing tooth, because an unaccounted tooth may have been inhaled and needs a chest radiograph.
2. Use a jaw thrust rather than a head tilt, to protect the cervical spine.
3. If the tongue is falling back after a bilateral mandibular fracture, pull the tongue forward with a large traction suture (for example a silk suture placed through the dorsum of the tongue) or by grasping the anterior mandibular segment and pulling it forward.
4. If the maxilla has fallen back in a Le Fort fracture, it can be disimpacted by placing two fingers behind the hard palate and pulling it gently forwards and upwards. This can open the airway and also reduce bleeding.
5. An oropharyngeal airway can help in an obtunded patient. Avoid nasopharyngeal airways and nasogastric tubes when a midface or skull base fracture is suspected, because they can pass through a fractured cribriform plate into the cranial cavity.`
        },
        {
          title: `The definitive airway`,
          content: `A definitive airway is a cuffed tube in the trachea. Indications include an airway that cannot be maintained by simple measures, a GCS of 8 or less, severe facial injuries with expected progressive swelling, aspiration risk with heavy oral bleeding, and the need for transfer with an uncertain airway. Orotracheal intubation with manual in-line stabilisation of the neck is the usual first choice, performed by the most experienced operator available, with suction ready and a plan for failure.

Facial trauma is a classic difficult airway. Blood obscures the view, the anatomy is distorted, and bag-mask ventilation may be impossible if the face is unstable. When intubation fails and the patient cannot be oxygenated, a **surgical airway** is needed. Surgical cricothyroidotomy is the emergency procedure of choice in adults. In children under about 12 years the cricothyroid membrane is small and needle cricothyroidotomy is preferred in the emergency, followed by formal tracheostomy. Where intubation is possible but the patient will need intermaxillary fixation and surgery, the maxillofacial and anaesthetic teams may later choose submental intubation or tracheostomy, but that is a planned decision, not an emergency one.`
        },
        {
          title: `Controlling facial haemorrhage`,
          content: `Most facial bleeding comes from lacerations and stops with firm direct pressure. Scalp and facial lacerations can bleed enough to cause shock in children and over long transfers, so do not dismiss them. Apply pressure with gauze, close bleeding scalp wounds rapidly with a few large sutures or staples as a temporary measure, and clamp only vessels that are clearly visible, because blind clamping in the cheek can crush the facial nerve.

Severe nasal and nasopharyngeal bleeding in midface fractures needs a stepwise approach:

1. Sit the patient up if the spine allows, suction, and apply pressure.
2. Pack the nose anteriorly with nasal tampons or ribbon gauze.
3. Place posterior tamponade, for example a Foley catheter passed through each nostril into the nasopharynx, inflated with water or saline and pulled forward, followed by anterior packing. Protect the columella and nasal alar skin from pressure necrosis. Avoid this in suspected skull base fracture unless an experienced clinician judges the bleeding life-threatening.
4. Manual reduction of the displaced maxilla, and temporary stabilisation with a bite block or intermaxillary wiring, can tamponade bleeding from the fracture.
5. Give tranexamic acid in significant bleeding if within three hours of injury, as for other trauma: 1 g intravenously over 10 minutes followed by 1 g over 8 hours in adults.
6. Persistent bleeding needs blood products and may need angiographic embolisation or surgical ligation of the external carotid artery, which are senior decisions.`
        },
        {
          title: `Cervical spine and brain`,
          content: `Assume a cervical spine injury in any patient with a facial fracture from a high-energy mechanism, a reduced level of consciousness, neck pain or tenderness, or neurological signs, until it is cleared clinically using a validated rule or by imaging. In practice most patients with significant facial fractures need CT of the cervical spine performed with the head and face scan.

Record the GCS and pupils early, before sedation or intubation. Swelling can close the eyelids and make pupil assessment difficult, so gently open the lids and look. A dilated pupil may reflect brain herniation, a direct globe or optic nerve injury, or traumatic mydriasis, and you need to know which. Indications for CT of the head follow national guidance such as NICE or the Canadian CT Head Rule, and most patients with significant facial fractures meet them.`
        }
      ]
    },
    {
      title: `Secondary Survey: History and Systematic Examination`,
      content: `Once life-threatening problems are controlled, examine the face systematically. Use the same sequence every time so that nothing is forgotten, and document positive and important negative findings. The face swells rapidly, so findings such as step deformities, asymmetry and eye movements are easiest to assess early.`,
      subsections: [
        {
          title: `History`,
          content: `Take an AMPLE history (allergies, medications, past history, last meal, events) plus questions specific to the face:

- **Mechanism**: what struck what, from which direction and with what force. A punch to the left side of the face suggests a left zygomatic, orbital or mandibular angle fracture, with a possible right condylar fracture; a fall onto the chin suggests a symphyseal fracture with bilateral condylar fractures.
- **Loss of consciousness**, amnesia, headache, vomiting and seizures.
- **Visual symptoms**: blurred vision, double vision, loss of vision, pain on eye movement.
- **Bite**: "Do your teeth meet the way they normally do?" Patients are very sensitive to small changes in occlusion.
- **Numbness** of the cheek, upper lip, lower lip or chin.
- **Nasal symptoms**: obstruction, bleeding, clear fluid from the nose (possible CSF rhinorrhoea).
- **Hearing loss**, ear bleeding or clear fluid from the ear.
- **Tetanus immunisation status** and, for bites, the animal involved and its vaccination status.
- **Anticoagulant and antiplatelet use**, which is increasingly common in older patients.
- **Pre-injury appearance**: an old photograph on the patient's phone helps greatly in judging nasal deviation and facial asymmetry.
- In assaults, ask privately and sensitively about the circumstances, particularly in women, children and older adults, because the injury may be part of ongoing violence.`
        },
        {
          title: `Inspection and palpation`,
          content: `Look at the face from the front, from the side, from above (standing at the head of the trolley and looking down over the forehead) and from below. Look for lacerations, abrasions, swelling, bruising, asymmetry, flattening of the cheek, lengthening of the face, widening of the distance between the eyes, and deviation of the nose. **Periorbital ecchymosis** with subconjunctival haemorrhage that has no visible posterior limit suggests an orbital or zygomatic fracture. Bilateral periorbital bruising (raccoon eyes) and bruising behind the ear over the mastoid (Battle's sign) suggest skull base fracture.

Palpate systematically from top to bottom, comparing both sides with the fingertips: the frontal bone and supraorbital rims, the lateral and infraorbital rims, the nasal bones, the zygomatic bodies and arches, the mandible from the condyles in front of the ears along the angles and lower borders to the symphysis. Feel for tenderness, steps, crepitus and abnormal mobility. Place a finger in each external auditory canal and ask the patient to open and close; failure to feel condylar movement on one side suggests a condylar fracture.

To test for midface mobility, steady the forehead with one hand and grasp the upper anterior teeth and alveolus between the thumb and index finger of the other, then gently rock the maxilla backwards and forwards. Movement of the maxilla alone suggests a Le Fort I fracture; movement at the nasal bridge suggests Le Fort II; movement at the lateral orbital rims and zygomas suggests Le Fort III.`
        },
        {
          title: `Examining the eye`,
          content: `Examine the eyes in every patient with midface or upper face injury, and do it before swelling closes the lids. Record:

- **Visual acuity** in each eye separately, using a Snellen chart, a near chart or, if nothing else, the ability to read text on a phone, count fingers or perceive light.
- **Pupils**: size, shape and reaction, and a swinging light test for a **relative afferent pupillary defect**, the most sensitive bedside sign of optic nerve dysfunction. A teardrop or irregular pupil suggests globe rupture.
- **Eye movements** in all directions, asking about diplopia. Restricted upgaze with diplopia suggests entrapment of the inferior rectus in an orbital floor fracture.
- **Globe position**: enophthalmos (sunken eye) or hypoglobus suggests an orbital wall fracture with volume increase; proptosis with a tense orbit suggests retrobulbar haemorrhage.
- **Conjunctiva, cornea and anterior chamber**: chemosis, hyphaema (blood in the anterior chamber), foreign bodies and corneal abrasion (fluorescein).
- **Eyelids**: lacerations involving the margin, the medial canthus or the levator, and ptosis.
- **Intercanthal distance**, which is normally roughly half the interpupillary distance (about 30–35 mm in adults, with population variation); widening, especially beyond about 40 mm, suggests naso-orbito-ethmoidal fracture.

Do not press on an eye that may be ruptured. If globe rupture is suspected, stop the examination, protect the eye with a rigid shield, and call ophthalmology.`
        },
        {
          title: `Nerves, mouth, nose and ears`,
          content: `**Facial nerve**: test each branch before giving local anaesthetic. Ask the patient to raise the eyebrows (temporal), close the eyes tightly (zygomatic), smile and puff out the cheeks (buccal), show the lower teeth or pout the lower lip (marginal mandibular) and tense the neck (cervical). Document the result for each branch. In an unconscious patient, observe for spontaneous movement or grimacing to a painful stimulus, and record that examination was limited.

**Sensation**: test light touch in the supraorbital, infraorbital and mental nerve territories on both sides.

**Mouth**: measure mouth opening (normal is roughly three finger breadths, or about 35–50 mm between the incisors in adults). Trismus suggests a zygomatic arch or mandibular fracture. Look for malocclusion, an anterior open bite (premature contact of the back teeth with a gap at the front, typical of bilateral condylar or Le Fort fractures), steps in the dental arch, missing, loose or fractured teeth, sublingual haematoma (strongly suggestive of mandibular fracture), lacerations of the gingiva and palate, and a split palate.

**Nose**: inspect from the front and below, look inside with a light and speculum, and specifically look for a **septal haematoma**, a smooth, bluish, boggy swelling of the septum that narrows the airway.

**Ears**: look for auricular haematoma, lacerations of the pinna, blood or CSF in the canal, tympanic membrane perforation and haemotympanum.`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Imaging is guided by the clinical examination. Its purposes are to confirm the presence and pattern of fractures, to identify injuries that need urgent action, and to plan definitive treatment. Never send an unstable patient or one with an uncontrolled airway to the scanner.`,
      subsections: [
        {
          title: `Computed tomography`,
          content: `**Fine-cut non-contrast CT of the facial bones** with axial, coronal and sagittal reconstructions is the investigation of choice for suspected midface, orbital, naso-orbito-ethmoidal, frontal sinus and complex mandibular fractures. Three-dimensional reconstructions help the surgeon visualise the pattern. In a multiply injured patient the face can be scanned in the same session as the head and cervical spine, which saves time and avoids a second transfer.

Coronal and sagittal images are essential for the orbital floor, where the classic finding is herniation of orbital fat and inferior rectus into the maxillary sinus. CT also shows retrobulbar haematoma, intraorbital air, optic canal fractures, intraocular foreign bodies, frontal sinus posterior wall fractures and pneumocephalus. CT angiography is indicated when there is a penetrating injury near major vessels or a suspected arterial injury.

When you read the report or the images, look specifically at the buttresses, the orbital walls, the optic canals, the posterior wall of the frontal sinus, the nasofrontal outflow tract, the condyles and the teeth.`
        },
        {
          title: `Plain radiographs when CT is unavailable`,
          content: `Plain films remain useful, especially for the mandible and where CT is not available. Always obtain at least two views at right angles.

| Suspected injury | Plain film views | What to look for |
|---|---|---|
| Mandible | Orthopantomogram (OPG) and posteroanterior (PA) mandible | Fracture lines, displacement, teeth in the fracture line, condylar fractures |
| Condyle | OPG, PA mandible and reverse Towne's view | Condylar neck fracture and dislocation |
| Zygoma and orbit | Occipitomental views at 15 and 30 degrees | Step in the infraorbital rim, widened zygomaticofrontal suture, opaque maxillary sinus |
| Zygomatic arch | Submentovertex view | Depressed arch fracture |
| Nasal bones | Usually not needed | Management is clinical; films rarely change it |

An opaque or fluid-filled maxillary sinus on an occipitomental view after trauma usually means blood in the sinus and is a strong indirect sign of a fracture of its walls. The **teardrop sign**, a soft tissue density hanging from the orbital floor into the roof of the maxillary sinus, suggests an orbital floor fracture with herniated contents. On an OPG, compare the two sides and follow the outline of the mandible continuously from one condyle to the other.`
        },
        {
          title: `Other investigations`,
          content: `- **Chest radiograph** when a tooth or dental fragment is unaccounted for, to exclude inhalation.
- **Full blood count, group and save or crossmatch** in significant bleeding or before surgery; clotting studies if the patient is anticoagulated or bleeding heavily.
- **Beta-2 transferrin** (or beta-trace protein) testing of clear nasal or ear fluid confirms CSF leak where available. The traditional halo or ring sign on gauze is unreliable, and glucose testing is not specific.
- **Clinical photographs**, with consent, before and after repair. These are valuable for medicolegal documentation, for planning, and for comparison with later appearance.
- **Dental assessment** and, where available, dental impressions for planning occlusal reconstruction in complex fractures.
- **Pregnancy test** in women of childbearing age before CT and anaesthesia, where this does not delay urgent care.`
        }
      ]
    },
    {
      title: `Classification of Facial Fractures`,
      content: `Classification gives a shared language for describing injuries, guides imaging and treatment, and lets you communicate clearly with the maxillofacial or plastic surgery registrar on the telephone. The systems below are the ones you are expected to know.`,
      subsections: [
        {
          title: `Le Fort fractures of the midface`,
          content: `René Le Fort described three patterns of midface fracture in 1901, from experiments on cadaver skulls. Real injuries are often asymmetrical or combined, and a patient may have a Le Fort II on one side and a Le Fort III on the other, but the classification remains the basic vocabulary.

| Type | Fracture line | Mobile segment | Key clinical features |
|---|---|---|---|
| Le Fort I (horizontal) | Above the teeth, through the lower nasal aperture, maxillary walls and pterygoid plates | Tooth-bearing maxilla and palate ("floating palate") | Malocclusion, anterior open bite, mobile upper teeth and palate, buccal sulcus bruising |
| Le Fort II (pyramidal) | Through the nasal bridge, medial orbit, infraorbital rim and floor, zygomaticomaxillary buttress and pterygoid plates | Maxilla and nose as a pyramid | Mobility at the nasal bridge, infraorbital numbness, periorbital bruising, malocclusion, possible CSF rhinorrhoea |
| Le Fort III (craniofacial disjunction) | Through the nasofrontal junction, medial and lateral orbital walls, zygomaticofrontal sutures and zygomatic arches | Entire midface separated from the skull base | Elongated flat "dish face", mobility at the lateral orbital rims, bilateral periorbital bruising, CSF leak, airway compromise |

All three Le Fort fractures pass through the pterygoid plates. Without a pterygoid plate fracture, the injury is not strictly a Le Fort fracture.`
        },
        {
          title: `Mandibular fractures`,
          content: `Mandibular fractures are described by anatomical site, the number of fractures, whether they are open (any fracture through the tooth-bearing part communicating with the mouth through the periodontal ligament or a mucosal tear is open), displacement, and the presence of teeth in the fracture line.

| Site | Typical mechanism and features |
|---|---|
| Condyle and condylar neck | Indirect force from a blow to the chin or opposite side; pain in front of the ear, deviation of the jaw towards the fractured side on opening, open bite on the opposite side if unilateral, anterior open bite if bilateral |
| Coronoid process | Rare; usually with zygomatic arch fractures; trismus |
| Ramus | Uncommon; often undisplaced because of the surrounding muscle sling |
| Angle | Common in assault; weak point with an impacted third molar; trismus, swelling |
| Body | Step in the occlusion, lower lip numbness, sublingual haematoma |
| Parasymphysis and symphysis | Fall onto the chin; bilateral fractures risk airway loss as the tongue falls back |
| Dentoalveolar | Fracture of the tooth-bearing alveolar bone with a block of teeth |

Fractures are also described as **favourable or unfavourable**. Muscles of mastication pull the fragments; a fracture line oriented so that muscle pull holds the fragments together is favourable, and one oriented so that the pull separates them is unfavourable and more likely to need fixation. At the angle, a line running from the alveolar crest downwards and backwards to the lower border lets the masseter, temporalis and medial pterygoid lift the ramus fragment freely upwards (horizontally unfavourable), whereas a line running downwards and forwards locks the ramus fragment under the body fragment (horizontally favourable).`
        },
        {
          title: `Other fracture classifications`,
          content: `| Region | Classification | Main categories and significance |
|---|---|---|
| Zygoma | By displacement and stability (Knight and North described a widely used scheme) | Undisplaced; isolated arch; displaced tripod (zygomaticomaxillary complex) fracture with rotation; comminuted |
| Orbit | By wall and mechanism | Pure blowout (floor or medial wall, rim intact); impure (with rim fracture); trapdoor (paediatric, linear hinged floor with entrapment) |
| Naso-orbito-ethmoidal | Markowitz and Manson types I–III, based on the central fragment bearing the medial canthal tendon | Type I single large central fragment; type II comminuted with the tendon attached to a fragment; type III tendon avulsed or attached to tiny fragments |
| Frontal sinus | By wall and outflow tract involvement | Anterior table only; posterior table involved; nasofrontal outflow tract injured; CSF leak |
| Nose | Stranc and Robertson, by direction of impact | Frontal impact planes 1–3 with increasing depth; lateral impact with deviation |
| Teeth | Ellis classification and its successors | Enamel only; enamel and dentine; pulp exposure; avulsion and luxation |

You do not need to memorise every subtype as a house officer, but you should be able to describe a fracture precisely enough that the senior on the phone can picture it: which bone, which side, open or closed, displaced or not, and which functions are affected.`
        }
      ]
    },
    {
      title: `Specific Fractures: Recognition and Initial Care`,
      content: `This section describes the common fractures in turn, with the findings that suggest them and what you should do before the specialist takes over. Definitive repair is usually not an emergency; the aim of initial care is to protect the airway and vision, control pain and infection, and refer at the right speed.`,
      subsections: [
        {
          title: `Nasal fractures and septal haematoma`,
          content: `Nasal fractures present with pain, swelling, deformity, epistaxis and nasal obstruction. Diagnosis is clinical, and radiographs are not needed for an isolated nasal injury. The critical step is to look inside the nose for a **septal haematoma**. Blood collecting between the septal cartilage and its perichondrium cuts off the cartilage's blood supply; within days the cartilage can necrose or become infected, producing a septal abscess, perforation and a **saddle nose** deformity. In children a septal abscess can also spread to cause cavernous sinus thrombosis.

A septal haematoma must be drained the same day: under local anaesthesia, incise the mucoperichondrium over the most fluctuant part, evacuate the clot, and pack both nostrils to prevent reaccumulation, with antibiotic cover and review within 24 hours. In children, or if you are inexperienced, call ENT or plastic surgery immediately.

If there is no septal haematoma and no other injury, the patient can go home with analgesia and instructions not to blow the nose, and should be reviewed in a clinic at roughly 5–7 days, once swelling has settled, to judge deformity. Closed reduction of a displaced nasal fracture is best done either within the first few hours, before swelling, or at about 5–10 days after injury, and before the bones begin to set firmly at around two weeks in adults (sooner in children).`
        },
        {
          title: `Zygomatic fractures`,
          content: `The zygoma forms the prominence of the cheek and part of the lateral wall and floor of the orbit. A blow to the cheek usually fractures it at its four attachments to the surrounding skeleton (the zygomaticofrontal suture, the zygomatic arch, the infraorbital rim and orbital floor, and the zygomaticomaxillary buttress), so the whole body rotates and is displaced. This is called a zygomaticomaxillary complex or "tripod" fracture.

Signs include flattening of the cheek (best seen from above, but often hidden by swelling), a palpable step at the infraorbital rim, tenderness at the zygomaticofrontal suture, numbness in the infraorbital nerve territory, periorbital bruising and subconjunctival haemorrhage, lateral canthal displacement, diplopia, and trismus if the depressed arch impinges on the coronoid process. Unilateral epistaxis arises from blood in the maxillary sinus.

Initial management is analgesia, advice not to blow the nose (to avoid orbital emphysema), and referral. Undisplaced fractures without functional problems may be treated conservatively. Displaced fractures causing cosmetic deformity, trismus or orbital problems are reduced, usually within 1–2 weeks once swelling allows assessment. An isolated depressed arch is often elevated through a temporal (Gillies) approach.`
        },
        {
          title: `Orbital floor (blowout) fractures`,
          content: `A blow to the eye from an object larger than the orbital opening, such as a fist or ball, raises intraorbital pressure and the thin floor or medial wall gives way, while the rim stays intact. Orbital contents, including fat and the inferior rectus muscle, can herniate into the maxillary sinus.

Features include periorbital bruising, diplopia (especially on upward gaze), restricted eye movement, infraorbital numbness, enophthalmos (often masked by swelling early), and orbital emphysema after nose blowing. Every patient needs a full eye examination, because a significant proportion have an associated globe injury, and should be seen by ophthalmology.

Initial care is analgesia, no nose blowing, consideration of antibiotics where there is sinus involvement (practice varies), and referral. Indications for surgery include persistent diplopia from entrapment, early enophthalmos, and a large floor defect predicted to cause late enophthalmos; surgery is usually done within about two weeks. The one true emergency is entrapment with the oculocardiac reflex, described in the section on ophthalmic emergencies.`
        },
        {
          title: `Mandibular fractures`,
          content: `Mandibular fractures are among the commonest facial fractures seen in Nigerian practice. The patient reports pain, difficulty chewing and a bite that "does not meet". Look for malocclusion, a step in the teeth, mobility of segments, sublingual haematoma, gingival tears, trismus, deviation of the jaw on opening, and lower lip numbness. Remember that two fractures are common, so after finding one, look for another, especially at the opposite condyle.

Initial management:

1. Protect the airway, especially with bilateral anterior fractures.
2. Give analgesia and, for open fractures (most fractures through the tooth-bearing segment), start antibiotics active against oral flora, such as intravenous co-amoxiclav or benzylpenicillin with metronidazole according to local policy. The evidence supports antibiotics before and around the time of surgery; prolonged courses after surgery have not been shown to add benefit.
3. Provide chlorhexidine mouthwash and a soft or liquid diet.
4. A barrel bandage (a crepe bandage passed under the chin and over the head) gives temporary support and comfort, but never use it if there is any airway risk or vomiting, and it must be removed quickly if the patient vomits.
5. Refer to maxillofacial or plastic surgery. Definitive treatment is usually within days rather than weeks, and earlier treatment of open fractures reduces infection.

Condylar fractures are often treated without open surgery, with analgesia, soft diet, and sometimes a short period of intermaxillary fixation or elastics, followed by early mobilisation to prevent ankylosis, particularly in children.`
        },
        {
          title: `Le Fort and naso-orbito-ethmoidal fractures`,
          content: `Le Fort fractures are high-energy injuries and the patient often has other serious injuries. The priorities are airway, bleeding and the search for brain and cervical spine injury. Look for elongation and flattening of the face, malocclusion with anterior open bite, mobility of the maxilla, CSF rhinorrhoea and periorbital bruising. Avoid nasal tubes. Definitive repair with open reduction and internal fixation is usually performed when the patient is stable and swelling has settled, typically within 1–2 weeks.

**Naso-orbito-ethmoidal (NOE) fractures** result from a heavy blow to the bridge of the nose. The nasal bridge is flattened and pushed back, the intercanthal distance widens (traumatic telecanthus), the medial canthal angle becomes rounded, and there may be epiphora from lacrimal injury and CSF leak through the cribriform plate. The **bowstring test**, pulling the lower eyelid laterally while palpating the medial canthus, detects instability of the medial canthal tendon. These fractures are easy to underestimate as "just a broken nose", and if they are missed the resulting telecanthus and flat nasal bridge are very difficult to correct later. Refer every suspected NOE fracture.`
        },
        {
          title: `Frontal sinus and dentoalveolar injuries`,
          content: `**Frontal sinus fractures** follow severe blows to the forehead. Look for a depressed forehead, a laceration over the brow (feel through it with a gloved finger), CSF leak and associated brain injury. Anterior table fractures carry a cosmetic risk; posterior table fractures and injuries to the nasofrontal outflow tract carry the risk of CSF leak, meningitis and late mucocoele. All need CT and neurosurgical or craniofacial referral.

**Dental and dentoalveolar injuries** are common and often overlooked in the busy emergency department. Count the teeth. A completely avulsed permanent tooth has the best chance of survival if it is replanted within the first hour: hold it by the crown, never the root, rinse briefly with saline if dirty, and replant it into the socket or store it in milk or saline until a dentist can see the patient. Never replant a primary (milk) tooth in a child, because it can damage the developing permanent tooth. Fractured teeth with exposed pulp need dental review the same or next day. A segment of alveolar bone carrying several teeth needs repositioning and splinting.`
        }
      ]
    },
    {
      title: `Ophthalmic Emergencies in Facial Trauma`,
      content: `Several injuries threaten sight within hours and must be recognised in the emergency department, often by the junior doctor. Vision lost through delay is rarely recovered, so act on suspicion and call for help early.`,
      subsections: [
        {
          title: `Retrobulbar haemorrhage`,
          content: `Bleeding behind the eye in the closed orbital compartment raises intraorbital pressure until it exceeds the perfusion pressure of the optic nerve and retina. This is an **orbital compartment syndrome**, and irreversible visual loss is commonly said to occur after roughly 90–120 minutes of ischaemia.

Features are increasing eye pain, falling visual acuity, proptosis, a tense orbit that resists gentle retropulsion, tense eyelids that are hard to open, restricted eye movements, a relative afferent pupillary defect and raised intraocular pressure. It can occur after trauma, after facial fracture surgery and after retrobulbar injections.

Management is a clinical diagnosis followed by immediate decompression. Do not wait for CT if the diagnosis is clear and vision is threatened. **Lateral canthotomy and inferior cantholysis** is performed at the bedside under local anaesthesia: the lateral canthus is crushed with a haemostat, incised to the orbital rim, and the inferior limb of the lateral canthal tendon is divided until the lower lid is freely mobile. Call ophthalmology and senior help immediately, and if trained, do not delay the procedure waiting for them. Medical adjuncts used in some guidelines include intravenous acetazolamide, mannitol and corticosteroids, but they must not delay decompression and practice varies.`
        },
        {
          title: `Globe rupture and penetrating eye injury`,
          content: `Suspect globe rupture after high-energy blunt trauma or any sharp injury near the eye. Signs include markedly reduced vision, a teardrop-shaped or peaked pupil pointing towards the wound, a shallow or deep anterior chamber, hyphaema, extensive haemorrhagic chemosis, prolapse of dark uveal tissue, and a positive Seidel test (fluorescein streaming from a leaking wound).

Once suspected, stop examining. Do not press on the eye, do not attempt to measure intraocular pressure, and do not remove a protruding foreign body. Cover the eye with a rigid shield that rests on the bony orbital rim (not a pressure pad), keep the patient nil by mouth, give antiemetics and analgesia to prevent vomiting and straining, give tetanus prophylaxis and intravenous antibiotics according to local policy, request CT of the orbits to look for foreign bodies (never MRI if a metallic foreign body is possible), and refer to ophthalmology as an emergency.`
        },
        {
          title: `Traumatic optic neuropathy and the trapdoor fracture`,
          content: `**Traumatic optic neuropathy** is damage to the optic nerve from indirect force transmitted to the optic canal, or from a bone fragment. The patient has reduced vision with a relative afferent pupillary defect but an apparently normal eye. High-dose corticosteroids were once widely used, but the evidence has not shown clear benefit, and the CRASH trial showed that high-dose steroids increase mortality in head injury. Steroids are therefore not routinely recommended, and decisions belong to ophthalmology and neurosurgery.

Fractures extending to the back of the orbit can also injure the structures passing through the **superior orbital fissure** (cranial nerves III, IV, VI and the ophthalmic division of V). **Superior orbital fissure syndrome** produces ptosis, ophthalmoplegia, a fixed dilated pupil and forehead numbness; when visual loss from optic nerve involvement is added, it is called **orbital apex syndrome**. Both need urgent CT and senior ophthalmic and maxillofacial review, and a dilated pupil in this setting should not automatically be attributed to brain herniation.

The **trapdoor (white-eyed) blowout fracture** occurs mainly in children and adolescents, whose orbital floor is elastic. The floor cracks, opens like a trapdoor, traps the inferior rectus or surrounding tissue, and snaps shut. The eye may look almost normal, with little bruising (hence "white-eyed"), but upgaze is severely restricted and painful, and traction on the muscle triggers the **oculocardiac reflex**: bradycardia, nausea, vomiting and sometimes syncope. A child with a minor eye injury who keeps vomiting can be misdiagnosed as having a head injury. CT may show only a subtle fracture with a trapped muscle. This is a surgical emergency, because the trapped muscle becomes ischaemic; release is recommended as soon as possible, ideally within 24–48 hours, to give the best chance of full recovery of eye movement.`
        }
      ]
    },
    {
      title: `Soft Tissue Injuries, Bites and Prophylaxis`,
      content: `Facial lacerations are among the commonest injuries a house officer repairs. A good repair, done early and carefully, gives a scar that can become nearly invisible; a poor repair can leave a lifelong mark that a later revision may never fully correct. The face's rich blood supply gives you a great deal of latitude, but it does not excuse careless technique.`,
      subsections: [
        {
          title: `Principles of facial wound care`,
          content: `- **Assess first**: before local anaesthetic, test the facial nerve and sensation and look for parotid duct, lacrimal and eyelid margin involvement.
- **Timing**: because of the excellent blood supply, clean facial wounds can be closed primarily much later than wounds elsewhere, commonly up to 24 hours and sometimes beyond after careful cleaning. Contaminated wounds and bites are not excluded from primary closure on the face, provided they are thoroughly irrigated and debrided.
- **Clean**: irrigate generously with saline or clean drinking-quality water under some pressure, for example from a syringe with a cannula. Remove all embedded dirt and grit with a scrub brush or the tip of a needle; dirt left in the dermis produces **traumatic tattooing**, which is very difficult to treat later.
- **Debride conservatively**: remove only clearly dead tissue and make ragged edges clean. Preserve tissue that looks doubtful; facial tissue on a narrow pedicle often survives.
- **Align landmarks first**: place the first sutures at the key landmarks (vermilion border, eyebrow margins, eyelid margin, nasal alar rim, hairline, helical rim), then close the rest.
- **Close in layers**: repair muscle (especially orbicularis oris), place absorbable deep dermal sutures to remove tension, and close skin with fine sutures and slight eversion of the edges.
- **Do not shave eyebrows**: they may regrow irregularly or not at all, and you lose the landmark for alignment.
- **Aftercare**: keep the wound clean with gentle washing after 24–48 hours, apply a thin layer of petroleum jelly or antibiotic ointment, protect the healing scar from sunlight for several months, and remove sutures early.`
        },
        {
          title: `Anaesthesia for facial repair`,
          content: `Lidocaine 1% or 2%, with or without adrenaline, is the standard local anaesthetic. The commonly quoted maximum safe doses for adults are about 3 mg/kg of plain lidocaine and 7 mg/kg with adrenaline; 1% lidocaine contains 10 mg/mL. Adrenaline-containing solutions are safe on the face, including the nose and ears, in usual concentrations, and they reduce bleeding. Warming the solution, buffering it, injecting slowly through a fine needle and injecting through the wound edge rather than intact skin all reduce pain.

Infiltrating a wound distorts the tissues and can make alignment harder. **Regional nerve blocks** avoid this and anaesthetise a large area with a small volume:

| Block | Where to inject | Area anaesthetised |
|---|---|---|
| Supraorbital and supratrochlear | Along the supraorbital rim at the notch, in line with the pupil, and medially | Forehead and anterior scalp |
| Infraorbital | Through the upper buccal sulcus above the canine, towards the foramen about 1 cm below the rim in line with the pupil | Lower eyelid, cheek, side of nose, upper lip |
| Mental | Through the lower buccal sulcus below the second premolar | Lower lip and chin on that side |
| Great auricular and auriculotemporal ring block | Around the base of the ear | Most of the pinna |

Children who cannot tolerate a careful repair, and complex or extensive injuries, should be repaired under sedation or general anaesthesia rather than forced through a distressing procedure that produces a poor result.`
        },
        {
          title: `Suture choice and timing of removal`,
          content: `Use the finest suture that will hold the wound. Monofilament non-absorbable sutures such as nylon or polypropylene give the least reaction in skin; fast-absorbing gut is useful in children and in sites where removal is difficult; absorbable braided or monofilament sutures are used for deep layers and mucosa. Tissue adhesive and adhesive strips suit small, clean, low-tension wounds, particularly in children, but not wounds over mobile areas or eyelid margins.

| Site | Skin suture | Typical removal time |
|---|---|---|
| Eyelids | 6/0 or 7/0 monofilament or fast-absorbing gut | 3–5 days |
| Face, nose, lips (skin) | 6/0 monofilament | About 5 days (3–5 in children) |
| Ear | 6/0 monofilament | 5–7 days |
| Scalp | 3/0 or 4/0 monofilament or staples | 7–10 days |
| Oral mucosa and tongue | 4/0 or 5/0 absorbable | Not removed |
| Deep dermis and muscle | 4/0 or 5/0 absorbable | Not removed |

Removing facial sutures early prevents "railroad track" cross-hatched marks. Adhesive strips can support the wound for a few more days after removal.`
        },
        {
          title: `Lips, eyelids, ears and nose`,
          content: `**Lips**: the white roll at the junction of the vermilion and skin must be aligned exactly, because a step of even 1 mm is visible at conversational distance. Mark the vermilion border with ink before infiltration, which blanches and obscures it. Place the first suture precisely at the vermilion border, then repair orbicularis oris, then the skin, then the vermilion and mucosa. Through-and-through lip lacerations need layered closure of mucosa, muscle and skin.

**Eyelids**: simple lacerations of the skin of the lid can be closed by the house officer. Refer to ophthalmology or oculoplastic surgery any laceration that involves the lid margin, the medial canthus or canaliculi, the levator (ptosis or fat visible in the wound of the upper lid, because orbital fat in a wound means the orbital septum has been breached), or tissue loss. Canalicular injuries are best repaired within about 48 hours over a silicone stent.

**Ears**: the cartilage depends on the overlying perichondrium and skin for its blood supply. Cover exposed cartilage, trim only obviously dead cartilage, align the helical rim carefully, and dress the ear to prevent haematoma. An **auricular haematoma** must be drained promptly by incision or aspiration and followed by a bolster or compressive dressing; untreated, it organises into fibrocartilage and produces a "cauliflower ear".

**Nose**: align the alar rim and nostril sill carefully, close the lining, cartilage and skin as separate layers in through-and-through injuries, and always check the septum. Small amputated segments can occasionally survive as composite grafts if replaced within hours, which is a specialist decision.`
        },
        {
          title: `Cheek: facial nerve and parotid duct`,
          content: `Any deep laceration of the cheek behind the anterior border of the masseter, or crossing the line from the tragus to the midpoint of the upper lip, must be assumed to involve the facial nerve or parotid duct until proven otherwise. Test each branch of the facial nerve before infiltrating anaesthetic. Look for clear saliva leaking from the wound.

Parotid duct injury can be confirmed by passing a fine cannula or lacrimal probe into the duct orifice opposite the upper second molar and injecting saline or a dilute dye; leakage into the wound confirms division. The duct is repaired over a stent, usually under general anaesthesia. An unrecognised duct injury leads to a sialocoele or salivary fistula.

Facial nerve injuries lateral to the lateral canthal line should be explored and repaired, ideally within about 72 hours, while the distal branches can still be identified with a nerve stimulator because distal nerve segments continue to conduct for a few days after division. If the patient cannot be taken to theatre immediately, clean and close the skin loosely or dress the wound, document the deficit and arrange urgent specialist repair. Do not blindly clamp bleeding vessels in the cheek. A patient who cannot close the eye needs eye protection: lubricating drops by day, ointment and taping at night.`
        },
        {
          title: `Intraoral wounds, abrasions and avulsions`,
          content: `Small intraoral lacerations under about 1–2 cm that are not gaping heal well without sutures. Larger tongue and mucosal lacerations, those with flaps, and those that bleed persistently are closed with absorbable sutures. A penetrating injury to the soft palate or posterior pharynx in a child who fell with a stick or pen in the mouth can injure the internal carotid artery; refer such injuries and observe for neurological signs.

Abrasions should be cleaned meticulously to remove all grit, and kept moist with ointment. Avulsion injuries with partially detached tissue should be replaced and sutured loosely; the face's blood supply means flaps that look dusky often survive. Wounds with genuine tissue loss need referral for reconstruction with grafts or flaps, and should not be closed under tension.`
        },
        {
          title: `Facial bites: general principles`,
          content: `Bites to the face are common, particularly dog bites in children and human bites in assaults. They combine crushing and tearing with heavy bacterial contamination. Unlike bites of the hand, most facial bites can and should be closed primarily after thorough cleaning, because the cosmetic benefit is large and the infection risk on the face is relatively low.`
        },
        {
          title: `Dog and human bites`,
          content: `Management of a facial bite follows a clear sequence:

1. Treat life-threatening injuries first; severe dog attacks on children can injure the neck and skull.
2. Irrigate copiously and debride devitalised tissue.
3. Close facial wounds primarily in most cases, after cleaning, unless they are very old, already infected or involve major tissue loss.
4. Give prophylactic antibiotics for facial bites, because the face is a high-risk site under most guidelines. Co-amoxiclav (amoxicillin with clavulanic acid) is the usual first choice, for example 625 mg orally three times daily for adults for a short course, or intravenously when the wound is severe or the patient is admitted. For penicillin allergy, guidelines differ; doxycycline with metronidazole is one common adult alternative.
5. Assess tetanus immunisation.
6. For any mammal bite in Nigeria, assess rabies risk and give post-exposure prophylaxis according to WHO guidance.
7. Arrange review within 24–48 hours for signs of infection.

Human bites carry oral organisms including streptococci, staphylococci and Eikenella corrodens, and also a small risk of blood-borne viruses, so consider hepatitis B, hepatitis C and HIV risk assessment.`
        },
        {
          title: `Rabies post-exposure prophylaxis`,
          content: `Rabies is almost always fatal once symptoms appear, and dog bites to the head and neck are among the highest-risk exposures because the face and scalp are richly innervated and close to the brain. WHO classifies exposures into three categories:

| Category | Type of exposure | Recommended action |
|---|---|---|
| I | Touching or feeding animals, licks on intact skin | No prophylaxis |
| II | Nibbling of uncovered skin, minor scratches or abrasions without bleeding | Wound washing and immediate vaccination |
| III | Single or multiple transdermal bites or scratches, licks on broken skin, mucosal contamination with saliva, or bat exposure | Wound washing, immediate vaccination and rabies immunoglobulin |

Every facial bite that breaks the skin is category III. Wash the wound immediately and thoroughly with soap and water for about 15 minutes. Infiltrate rabies immunoglobulin into and around the wound as fully as is anatomically feasible; for human immunoglobulin the dose is 20 IU/kg. Begin the vaccine course at once using a WHO-recommended intramuscular or intradermal schedule. Do not delay prophylaxis while waiting to observe the animal. Primary wound closure may still be performed on the face after immunoglobulin has been infiltrated.`
        },
        {
          title: `Tetanus prophylaxis`,
          content: `Tetanus remains a real risk in Nigeria, and many adults do not have complete immunisation records. Assess every facial wound:

- **Clean minor wounds**: give a tetanus-containing vaccine booster if the patient's primary course is incomplete or unknown, or if the last dose was more than 10 years ago.
- **Tetanus-prone wounds** (contamination with soil or manure, bites, puncture wounds, devitalised tissue, wounds over 6 hours old, compound fractures, gunshot wounds): give a booster if not fully up to date, and give **human tetanus immunoglobulin** if immunisation is incomplete or unknown. A common adult dose is 250 IU intramuscularly, increased to 500 IU for heavily contaminated wounds or delayed presentation. Where human immunoglobulin is unavailable, equine antitoxin is used with precautions for hypersensitivity.

Give the vaccine and immunoglobulin at different sites, and arrange completion of a primary course in those never immunised. National schedules and product availability differ, so follow local guidance.`
        }
      ]
    },
    {
      title: `Initial Management, Referral and Disposition`,
      content: `Most facial fractures do not need surgery in the middle of the night. They do need early recognition, protection of airway and vision, good analgesia, infection prevention, clear documentation, and referral at the right speed. The table below is a practical guide to urgency.

| Urgency | Injury | Action |
|---|---|---|
| Immediate (minutes) | Airway obstruction, uncontrolled haemorrhage, retrobulbar haemorrhage, globe rupture | Resuscitate, call senior, anaesthetics, ophthalmology; lateral canthotomy if trained |
| Same day (hours) | Septal haematoma, auricular haematoma, trapdoor orbital fracture with oculocardiac reflex, open mandibular fracture, facial nerve or parotid duct injury, eyelid margin or canalicular injury, frontal sinus with CSF leak, dental avulsion | Drain haematomas; antibiotics; refer the same day to the relevant team |
| Urgent (days) | Displaced mandibular, zygomatic, orbital, Le Fort and NOE fractures | Admit or arrange early clinic; analgesia; definitive surgery when swelling allows |
| Routine (about one week) | Simple nasal fracture without septal haematoma, undisplaced zygomatic fractures | Discharge with advice; clinic review at about 5–7 days |`,
      subsections: [
        {
          title: `Supportive care while awaiting definitive treatment`,
          content: `- **Analgesia**: regular paracetamol, with a non-steroidal anti-inflammatory drug if there is no contraindication, and opioids for severe pain, with antiemetics. Be cautious with opioids in patients with head injury or a fragile airway.
- **Position**: nurse the patient head up at about 30 degrees, if the spine allows, to reduce swelling.
- **Swelling**: cold compresses in the first 48 hours.
- **Antibiotics**: for open fractures of the tooth-bearing jaws, for fractures involving the sinuses with significant contamination according to local policy, and for bites. Routine antibiotics for closed facial fractures and for CSF leak are not generally recommended, and guidelines differ.
- **Nose blowing**: advise against it in any midface or orbital fracture, because it forces air into the orbit and soft tissues.
- **Nutrition**: soft or liquid diet for jaw fractures; patients in intermaxillary fixation need high-calorie liquid feeds and dietetic support.
- **Oral hygiene**: chlorhexidine mouthwash and gentle brushing.
- **Nil by mouth** before planned surgery, but do not starve patients unnecessarily while waiting for theatre lists.
- **Head injury observations** where indicated, because facial fractures and brain injury commonly coexist.`
        },
        {
          title: `Documentation and making a good referral`,
          content: `Facial injuries are frequently the subject of legal proceedings after assault and road traffic crashes, so contemporaneous documentation matters. Record the time, mechanism, examination findings including negative findings, a diagram of wounds with their lengths and sites, photographs with consent, nerve function before anaesthesia, and what was done.

When you refer, give a concise structured account, for example using the SBAR format: who the patient is, the mechanism, the airway and other injuries, the specific facial findings (occlusion, eye movements, vision, nerve function, mobility), the imaging done, and what you have already given (antibiotics, tetanus, analgesia). The specialist registrar can then decide on timing without needing to ask again.

Patients discharged home should receive written advice: warning signs (increasing swelling, difficulty breathing or swallowing, worsening vision, fever, clear nasal discharge, severe pain), wound care, diet, avoiding nose blowing, when sutures come out, and a follow-up appointment.`
        }
      ]
    },
    {
      title: `Operative Principles You Should Understand`,
      content: `As a house officer you will assist at, consent for and prepare patients for facial fracture surgery. Understanding the principles helps you explain the procedure, recognise complications and care for patients afterwards.

The goals of fracture treatment are to restore **occlusion**, restore the **facial buttresses** and with them facial width, height and projection, restore **orbital volume** and eye position, and restore function with minimal scarring. In the jaws, occlusion is the guide: if the teeth are brought into their pre-injury bite, the jaw fragments are, by definition, in the right place.`,
      subsections: [
        {
          title: `Intermaxillary fixation and internal fixation`,
          content: `**Intermaxillary fixation (IMF)**, also called maxillomandibular fixation, means wiring or elasticating the upper and lower teeth together to hold the bite. Methods include arch bars wired to the teeth, eyelet (Ivy loop) wiring, and IMF screws placed into the bone. IMF can be the definitive treatment for some mandibular fractures, maintained for several weeks, or a temporary step to establish occlusion during internal fixation.

**Open reduction and internal fixation (ORIF)** with titanium miniplates and screws, usually placed through intraoral incisions, has largely replaced long periods of IMF where implants are available. The plates are placed along lines of tension in the mandible (Champy's ideal lines of osteosynthesis) and across the buttresses in the midface. Rigid fixation allows the patient to open the mouth and eat a soft diet within days, which improves nutrition, oral hygiene and airway safety.

A patient in IMF has a potentially dangerous airway if they vomit. **Wire cutters or scissors must be kept at the bedside at all times** (labelled and taped to the bed), and nurses and doctors must know which wires or elastics to cut in an emergency. Give antiemetics after surgery and avoid sedatives that depress airway reflexes.`
        },
        {
          title: `Approaches and principles of soft tissue reconstruction`,
          content: `The midface and orbit are approached through hidden incisions wherever possible: the upper buccal sulcus for the maxilla, transconjunctival or subciliary incisions for the orbital floor, the upper eyelid crease or lateral brow for the zygomaticofrontal suture, the temporal hairline for the Gillies elevation of the zygoma, and the coronal (ear-to-ear) scalp incision for complex upper facial and NOE fractures. Orbital floor defects are reconstructed with titanium mesh, resorbable sheets or autologous bone.

For soft tissue loss, reconstruction follows the reconstructive ladder (direct closure, skin grafts, local flaps, regional flaps, free tissue transfer), and the face is ideally reconstructed in aesthetic units, replacing like with like in colour and texture. Local flaps from adjacent facial skin usually give better results than skin grafts. In gunshot injuries the modern approach favours early debridement, early fixation of bone and early soft tissue cover rather than prolonged delay, which leads to contracture.`
        }
      ]
    },
    {
      title: `Complications and Prognosis`,
      content: `Complications are divided into early and late. Many late problems, such as malocclusion, enophthalmos, telecanthus and saddle nose, arise from injuries missed or under-treated at the first assessment.

| Complication | Cause | Prevention and management |
|---|---|---|
| Airway obstruction | Tongue fallback, maxillary displacement, swelling, vomiting in IMF | Early recognition, definitive airway, wire cutters at bedside |
| Blindness | Retrobulbar haemorrhage, optic nerve injury, globe rupture | Eye examination in every midface injury; urgent canthotomy |
| Infection and osteomyelitis | Open mandibular fractures, teeth in the fracture line, delay | Early antibiotics, early fixation, oral hygiene, removal of non-viable teeth |
| Non-union and malunion | Infection, poor fixation, delayed treatment | Early accurate reduction and stable fixation |
| Malocclusion | Inadequate reduction of jaw fractures | Restore occlusion during fixation; may need osteotomy later |
| Diplopia and enophthalmos | Orbital wall fractures with entrapment or volume increase | Timely orbital floor repair |
| CSF leak and meningitis | Anterior skull base and frontal sinus fractures | Neurosurgical review; most leaks settle; surgery for persistent leak |
| Temporomandibular ankylosis | Condylar fractures, especially in children, with prolonged immobilisation | Early mobilisation and jaw exercises |
| Facial paralysis | Facial nerve transection | Early exploration and repair, eye protection |
| Sialocoele and salivary fistula | Unrecognised parotid duct injury | Recognise and repair; pressure dressings and aspiration |
| Saddle nose, septal perforation | Missed septal haematoma | Examine and drain the septum |
| Cauliflower ear | Undrained auricular haematoma | Prompt drainage and bolster |
| Numbness | Infraorbital or inferior alveolar nerve injury | Often recovers over months; warn the patient |
| Poor scarring and traumatic tattoo | Retained dirt, poor alignment, tension, late suture removal | Meticulous cleaning and repair; later scar revision |`,
      subsections: [
        {
          title: `Prognosis`,
          content: `Most isolated facial fractures and lacerations, treated promptly, heal well with good function and appearance. Mandibular fractures usually unite within about 4–6 weeks in adults, faster in children. Sensory loss in the infraorbital and mental nerve territories frequently improves over months, though some patients have permanent altered sensation. Facial nerve repairs recover slowly, over many months, and incompletely; the earlier and cleaner the repair, the better the outcome.

Facial scars mature over 12–18 months. They are red and raised for the first few months and then soften and fade, so scar revision should not usually be considered before about a year unless there is a specific functional problem. Patients with dark skin, which includes most of our patients, are more prone to hypertrophic scars, keloids and pigment change, and should be warned and followed up. Psychological consequences are common and underrecognised; facial disfigurement after violence can lead to anxiety, depression and post-traumatic stress, and patients benefit from being asked about this and supported.`
        }
      ]
    },
    {
      title: `Special Groups`,
      content: `Children, older adults and pregnant women differ from the average adult patient in anatomy, physiology, injury patterns and management priorities.`,
      subsections: [
        {
          title: `Children`,
          content: `Facial fractures are less common in children, because their faces are smaller relative to the skull, their bones are more elastic, the sinuses are undeveloped and the developing teeth support the jaws. When fractures occur they are often greenstick or minimally displaced. The forehead and skull are relatively large, so young children more often injure the cranium and frontal region.

Important points in children:

- Consider **non-accidental injury** in every child with facial injury, particularly infants, injuries inconsistent with the history or developmental stage, torn frenulum in an infant, multiple bruises of different ages and delayed presentation. Follow safeguarding procedures.
- The **trapdoor orbital fracture** is mainly a paediatric injury and an emergency.
- **Condylar fractures** are relatively common and are usually treated without open surgery; early mobilisation is vital to prevent ankylosis and growth disturbance.
- **Developing tooth buds** occupy much of the mandible and maxilla, which limits where plates and screws can be placed; resorbable fixation is sometimes used.
- **Growth** can be affected by fractures and by surgery, so long-term follow-up is needed.
- Bones heal quickly, so displaced fractures need treatment sooner, often within days.
- Repair of lacerations often needs sedation or general anaesthesia, and absorbable sutures or tissue adhesive avoid painful suture removal.
- **Dog bites** to the face are common in young children; examine the scalp and neck, and give rabies prophylaxis.`
        },
        {
          title: `Older adults`,
          content: `In older adults the commonest mechanism is a ground-level fall. Ask why they fell: syncope, arrhythmia, stroke, hypoglycaemia and medication side effects are common causes and may be more dangerous than the facial injury. Many older patients take anticoagulants or antiplatelet drugs, which increases the risk of intracranial haemorrhage and of bleeding from facial wounds; check clotting, consider reversal in significant bleeding, and have a low threshold for head CT.

The edentulous atrophic mandible is thin and has a poor blood supply, so fractures heal slowly and may need larger fixation plates. Dentures can serve as splints for fixation. Skin is fragile, and skin tears need gentle handling and adhesive strips rather than tight sutures. Consider elder abuse when the story does not fit the injury.`
        },
        {
          title: `Pregnancy`,
          content: `Facial trauma in pregnancy is often a marker of intimate partner violence, which frequently begins or escalates in pregnancy. Ask about safety privately, without the partner present, and know how to refer to support services.

Resuscitating the mother is the best way to protect the fetus. After about 20 weeks, tilt the patient to the left or manually displace the uterus to relieve aortocaval compression. Pregnant women have a higher risk of aspiration, airway oedema and rapid desaturation, so the airway is more difficult. Necessary imaging, including CT of the head and face, should not be withheld; the uterus can be shielded and the fetal dose from head and face CT is very low. Local anaesthetics such as lidocaine are safe in usual doses. Penicillins, including co-amoxiclav, are generally used in pregnancy, while tetracyclines such as doxycycline should be avoided. Tetanus vaccine and rabies prophylaxis are not contraindicated in pregnancy. Involve the obstetric team early, and arrange fetal monitoring when the pregnancy is viable.`
        }
      ]
    },
    {
      title: `Facial Trauma in a Resource-Limited Setting`,
      content: `Good facial trauma care depends far more on careful clinical assessment and sound principles than on expensive technology. Many of the best outcomes in Nigerian teaching hospitals come from disciplined examination, early antibiotics, simple fixation and meticulous soft tissue repair. Nevertheless, the constraints of our setting must be recognised and planned for.`,
      subsections: [
        {
          title: `Common constraints and practical solutions`,
          content: `- **Limited or unaffordable CT**: rely on careful clinical examination and plain films (OPG, PA mandible, occipitomental views). Reserve CT for patients with head injury, suspected orbital or skull base injury, or complex midface fractures, and request the face to be included when the head is scanned.
- **Implant costs**: titanium plates may need to be bought by the family before surgery, which delays treatment. Closed reduction with IMF using arch bars or eyelet wires is a well-established, inexpensive and effective technique for many mandibular and some maxillary fractures, and should not be regarded as second-rate.
- **Late presentation**: patients often present days after injury, sometimes with infected open fractures. Start antibiotics, clean the mouth, drain abscesses and remove non-viable teeth. Old lacerations on the face can still often be cleaned, freshened and closed.
- **Gunshot and machete injuries**: expect heavy contamination and tissue loss. Prioritise the airway, which may need tracheostomy, then debridement, early stabilisation and staged reconstruction.
- **Tetanus and rabies**: check vaccine and immunoglobulin stock in your hospital pharmacy before you need them, and know the nearest centre that holds rabies immunoglobulin.
- **Limited ophthalmic services out of hours**: every emergency doctor should be able to measure acuity, test for a relative afferent pupillary defect, recognise retrobulbar haemorrhage and, after training, perform a lateral canthotomy.
- **Nutrition**: patients in IMF need liquid feeds; blended local foods such as pap (akamu), soups and blended beans, taken through a syringe or cup, are acceptable when commercial feeds are unaffordable.`
        },
        {
          title: `Prevention and the wider role of the doctor`,
          content: `Facial trauma is largely preventable. Motorcycle helmets reduce head and facial injury among riders and passengers, seat belts and child restraints reduce facial injuries in cars, and controlling drink-driving reduces road traffic injury. Doctors can support enforcement of helmet and seat belt laws, record injury mechanisms accurately so that local data exist, and counsel patients and families. Violence prevention, including recognition of intimate partner violence and child abuse, is part of the job. Every well-documented case in a hospital register adds to the local evidence that drives policy.

Finally, remember that patients with facial injuries are often frightened about how they will look. A calm explanation of what has happened, what will be done, how long healing takes and how the scar will change over a year relieves a great deal of distress, and costs nothing.`
        }
      ]
    }
  ],

  keyPoints: [
    `Facial trauma is a marker of high-energy injury: always complete a full ATLS primary survey and look past the face for brain, cervical spine, chest and abdominal injuries`,
    `The airway is threatened by bilateral anterior mandibular fractures (tongue falls back), Le Fort fractures (maxilla slides back), blood, teeth and progressive swelling; let a conscious patient sit forward`,
    `Avoid nasopharyngeal airways and nasogastric tubes in suspected midface or skull base fractures; use the oral route`,
    `Account for every missing tooth, and obtain a chest radiograph if a tooth cannot be found`,
    `Examine the eye in every midface injury before swelling closes the lids: acuity, pupils with a swinging light test, movements, globe position`,
    `Retrobulbar haemorrhage is a clinical diagnosis needing immediate lateral canthotomy and cantholysis; do not wait for CT`,
    `Test and document every branch of the facial nerve and sensation in V1, V2 and V3 before giving local anaesthetic`,
    `Always look for a septal haematoma and drain it the same day to prevent septal necrosis and saddle nose; drain auricular haematomas to prevent cauliflower ear`,
    `Fine-cut CT with coronal and sagittal reconstructions is the imaging of choice for midface and orbital fractures; OPG plus PA mandible is the plain film pair for the mandible`,
    `Most fractures through the tooth-bearing mandible are open and need early antibiotics and early fixation`,
    `Face wounds tolerate delayed primary closure well: irrigate, remove all dirt, debride conservatively, align landmarks first and remove sutures early`,
    `Every facial dog bite that breaks the skin is a WHO category III exposure needing wound washing, rabies immunoglobulin and vaccine`,
    `A child with restricted upgaze, bradycardia and vomiting after minor eye trauma may have a trapdoor orbital fracture, a surgical emergency`,
    `Patients in intermaxillary fixation must always have wire cutters at the bedside`
  ],

  examTips: [
    `Know the three Le Fort fracture lines, which structures each crosses, and that all three involve the pterygoid plates`,
    `Be able to list the five facial nerve branches with a test for each, and know why injuries medial to the lateral canthus are usually not repaired`,
    `Know the surface marking of the parotid duct and where it opens, and how to test for duct injury`,
    `Examiners often ask about septal haematoma, retrobulbar haemorrhage and the trapdoor fracture: know the signs, the consequence of missing each and the immediate treatment`,
    `For mandibular fractures, remember the common pattern of two fractures, typically the body or angle on one side with the opposite condyle, and the meaning of favourable and unfavourable fractures`,
    `Know which plain film views show which fractures (OPG and PA mandible, occipitomental 15 and 30 degree, submentovertex)`,
    `Be ready to describe the WHO rabies exposure categories and tetanus-prone wounds, and when immunoglobulin is required`
  ],

  clinicalPearls: [
    `A patient sitting up and leaning forward with blood dripping from the mouth is protecting their airway; do not force them flat onto a spinal board`,
    `Sublingual haematoma is almost diagnostic of a mandibular fracture`,
    `Subconjunctival haemorrhage with no visible posterior limit after trauma suggests an orbital wall fracture`,
    `Ink the vermilion border before infiltrating local anaesthetic, because the adrenaline blanches the landmark`,
    `Asking "Do your teeth meet normally?" is one of the most sensitive tests for a jaw fracture`,
    `A clear fluid dripping from the nose after midface trauma is CSF until proven otherwise; avoid nasal instrumentation and refer`,
    `Orbital fat seen in an upper eyelid laceration means the orbital septum is breached and the levator may be injured: refer`,
    `Look at the patient's old photographs on their phone to judge whether a nasal deviation or asymmetry is new`,
    `Vomiting and bradycardia in a child with a "minor" eye injury suggest entrapment with the oculocardiac reflex, not necessarily a head injury`
  ],

  commonMistakes: [
    `Being distracted by a bloody face and missing a life-threatening chest, abdominal, cervical spine or brain injury`,
    `Infiltrating local anaesthetic before testing and documenting facial nerve function`,
    `Failing to look inside the nose for a septal haematoma, or inside the mouth for malocclusion, dental injury and sublingual haematoma`,
    `Delaying lateral canthotomy in retrobulbar haemorrhage while waiting for CT or for the ophthalmologist`,
    `Passing a nasogastric tube or nasal airway in a patient with a suspected midface or anterior skull base fracture`,
    `Leaving grit in facial abrasions and lacerations, causing permanent traumatic tattooing`,
    `Shaving the eyebrow or failing to align the vermilion border, eyebrow or eyelid margin precisely`,
    `Treating a deep cheek laceration as a simple wound without checking for parotid duct and facial nerve injury`,
    `Omitting rabies post-exposure prophylaxis or tetanus prophylaxis after a facial bite`,
    `Diagnosing "just a broken nose" in a naso-orbito-ethmoidal fracture with telecanthus`
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Fonseca RJ, Walker RV, Barber HD, Powers MP, Frost DE, editors. Oral and Maxillofacial Trauma. 4th ed. St Louis: Elsevier Saunders; 2013.`,
    `Ward Booth P, Eppley BL, Schmelzeisen R, editors. Maxillofacial Trauma and Esthetic Facial Reconstruction. 2nd ed. St Louis: Elsevier Saunders; 2012.`,
    `Neligan PC, editor. Plastic Surgery. 4th ed. Volume 3: Craniofacial, Head and Neck Surgery and Pediatric Plastic Surgery. London: Elsevier; 2018.`,
    `Thorne CH, editor. Grabb and Smith's Plastic Surgery. 7th ed. Philadelphia: Lippincott Williams and Wilkins; 2014.`,
    `Markowitz BL, Manson PN, Sargent L, et al. Management of the medial canthal tendon in nasoethmoid orbital fractures: the importance of the central fragment in classification and treatment. Plast Reconstr Surg. 1991;87(5):843–853.`,
    `Le Fort R. Étude expérimentale sur les fractures de la mâchoire supérieure. Revue de Chirurgie (Paris). 1901.`,
    `Adebayo ET, Ajike OS, Adekeye EO. Analysis of the pattern of maxillofacial fractures in Kaduna, Nigeria. Br J Oral Maxillofac Surg. 2003;41(6):396–400.`,
    `Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.`,
    `National Institute for Health and Care Excellence. Head injury: assessment and early management (NG232). London: NICE; 2023.`,
    `CRASH trial collaborators. Effect of intravenous corticosteroids on death within 14 days in 10008 adults with clinically significant head injury (MRC CRASH trial): randomised placebo-controlled trial. Lancet. 2004;364(9442):1321–1328.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `World Health Organization. Rabies vaccines: WHO position paper, April 2018. Weekly Epidemiological Record. 2018;93(16):201–220.`,
    `World Health Organization. Tetanus vaccines: WHO position paper, February 2017. Weekly Epidemiological Record. 2017;92(6):53–76.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 26-year-old motorcycle passenger arrives after striking his chin on the road. He is alert, sitting upright and leaning forward, drooling blood, and becomes distressed and noisy when the team tries to lay him flat on a spinal board. There is mobility of the whole anterior mandible between both canine regions. What is the most appropriate immediate action?`,
      options: [
        `Insist that he lies supine with full spinal immobilisation before any further assessment`,
        `Insert a nasopharyngeal airway and lay him flat`,
        `Allow him to stay sitting forward, suction the mouth, manually support the neck and call senior anaesthetic help`,
        `Apply a tight barrel bandage to stabilise the mandible and then lie him flat`,
        `Send him immediately for CT of the face and cervical spine`
      ],
      correctAnswer: 2,
      explanation: `Bilateral parasymphyseal fractures release the genioglossus attachment, so the tongue falls back when the patient lies supine. A conscious patient sitting forward is protecting his airway, and the airway takes priority over spinal immobilisation, which can be maintained manually. Forcing him flat risks obstruction. A barrel bandage pushes the fragment and tongue backwards and is dangerous with airway risk. Transfer to CT with an unsecured, threatened airway is unsafe.`
    },
    {
      id: 'q2',
      question: `A 30-year-old man was punched in the right eye two hours ago. He now has severe eye pain, a tense proptotic right eye, tense eyelids, visual acuity of counting fingers and a right relative afferent pupillary defect. CT is available in about an hour. What should be done first?`,
      options: [
        `Lateral canthotomy and inferior cantholysis at the bedside`,
        `Urgent CT of the orbits before any intervention`,
        `Intravenous mannitol and reassessment in two hours`,
        `Topical antibiotic ointment and a pressure patch`,
        `Admission for overnight observation of visual acuity`
      ],
      correctAnswer: 0,
      explanation: `This is retrobulbar haemorrhage causing orbital compartment syndrome, a clinical diagnosis. Retinal and optic nerve ischaemia becomes irreversible within roughly 90–120 minutes, so immediate lateral canthotomy and cantholysis is the treatment and must not wait for imaging. Medical adjuncts such as mannitol may be given but never instead of, or delaying, decompression. A pressure patch raises orbital pressure further, and observation simply allows permanent blindness.`
    },
    {
      id: 'q3',
      question: `A 19-year-old man has a swollen, deviated nose after a fight last night. He has no other injuries. On anterior rhinoscopy there is a smooth, bluish, fluctuant swelling on both sides of the septum almost occluding the airway. What is the most appropriate management?`,
      options: [
        `Discharge with analgesia and arrange nasal fracture reduction in 7 days`,
        `Request plain nasal radiographs to confirm a fracture`,
        `Start oral antibiotics and review in clinic in one week`,
        `Apply ice and advise him not to blow his nose`,
        `Drain the haematoma the same day, pack the nose and review within 24 hours`
      ],
      correctAnswer: 4,
      explanation: `A septal haematoma separates the cartilage from its perichondrial blood supply; without drainage the cartilage necroses or becomes infected, causing septal abscess, perforation and saddle nose. Same-day incision and drainage with packing and early review is required. Delayed reduction alone ignores the emergency. Nasal radiographs do not change management. Antibiotics or ice without drainage leave the blood collection in place and do not prevent cartilage loss.`
    },
    {
      id: 'q4',
      question: `A 12-year-old boy was struck in the left eye by a football. His eye looks almost normal with minimal bruising, but upward gaze is markedly restricted and painful, he has vomited four times, and his pulse is 52 per minute. GCS is 15. What is the most likely diagnosis?`,
      options: [
        `Concussion with raised intracranial pressure`,
        `Trapdoor orbital floor fracture with entrapment and the oculocardiac reflex`,
        `Retrobulbar haemorrhage`,
        `Traumatic optic neuropathy`,
        `Isolated left zygomatic arch fracture`
      ],
      correctAnswer: 1,
      explanation: `In children the elastic orbital floor can crack and snap shut, trapping the inferior rectus. The eye looks "white", but upgaze is restricted and traction on the muscle triggers the oculocardiac reflex with bradycardia and vomiting. Urgent release, ideally within 24–48 hours, prevents ischaemic muscle damage. Raised intracranial pressure would be unlikely with GCS 15 and no other signs. Retrobulbar haemorrhage causes proptosis and visual loss, and optic neuropathy does not restrict eye movement.`
    },
    {
      id: 'q5',
      question: `A 35-year-old woman has a deep laceration over the left cheek, crossing a line from the tragus to the midpoint of the upper lip, overlying the masseter. She cannot puff out her left cheek properly and clear fluid is seeping from the wound. What is the best next step?`,
      options: [
        `Infiltrate local anaesthetic and close the wound in layers in the emergency department`,
        `Clamp the bleeding points deep in the wound and close`,
        `Apply a pressure dressing and review in clinic in two weeks`,
        `Document the facial nerve deficit, cannulate the parotid duct orifice to test for leakage, and refer for exploration and repair`,
        `Start oral antibiotics and allow the wound to heal by secondary intention`
      ],
      correctAnswer: 3,
      explanation: `The wound lies over the course of the parotid duct, there is buccal branch weakness, and clear fluid suggests saliva. Both the duct and nerve need exploration and repair, ideally early, the nerve within about 72 hours while distal branches still respond to stimulation. Simple closure in the department misses both injuries and leads to sialocoele and permanent weakness. Blind clamping risks crushing nerve branches. Delay or secondary healing worsens outcome.`
    },
    {
      id: 'q6',
      question: `A 40-year-old man has midface trauma after a car crash. When you hold his forehead steady and rock the upper incisors, the maxilla moves together with the nasal bridge, but the lateral orbital rims do not move. He has bilateral infraorbital numbness. Which fracture is most likely?`,
      options: [
        `Le Fort II fracture`,
        `Le Fort I fracture`,
        `Le Fort III fracture`,
        `Bilateral zygomatic complex fractures`,
        `Isolated nasal bone fracture`
      ],
      correctAnswer: 0,
      explanation: `In a Le Fort II (pyramidal) fracture the line runs through the nasal bridge, medial orbit, infraorbital rims and pterygoid plates, so the maxilla and nose move together and infraorbital nerves are often injured. In Le Fort I only the tooth-bearing maxilla moves. In Le Fort III the entire midface, including the zygomas and lateral orbital rims, moves. Zygomatic complex fractures do not cause maxillary mobility with the teeth, and an isolated nasal fracture does not cause malocclusion.`
    },
    {
      id: 'q7',
      question: `A 24-year-old man was punched on the left side of his jaw. He has a step in the lower teeth in the left premolar region, a sublingual haematoma and numbness of the left lower lip. Which further finding should you specifically look for, given the common pattern of mandibular fractures?`,
      options: [
        `A right orbital floor fracture`,
        `A fracture of the left zygomatic arch`,
        `A Le Fort I fracture`,
        `A fracture of the right mandibular condyle`,
        `A frontal sinus fracture`
      ],
      correctAnswer: 3,
      explanation: `The mandible is a ring-like bone and frequently breaks in two places. A blow to one body or angle commonly fractures the condyle on the opposite side through transmitted force. Look for pain in front of the right ear, reduced condylar movement on palpation and deviation on opening. Orbital, zygomatic arch, Le Fort and frontal sinus fractures are not part of this mechanism and would need a different force pattern.`
    },
    {
      id: 'q8',
      question: `A 45-year-old man with a Le Fort II fracture and a clear watery nasal discharge is to be admitted. He is vomiting blood-stained fluid and the nurse asks whether to pass a nasogastric tube. What is the best response?`,
      options: [
        `Pass a nasogastric tube to decompress the stomach`,
        `Avoid the nasal route; if gastric decompression is needed, pass an orogastric tube`,
        `Pass the tube nasally but under sedation`,
        `Pass the tube nasally after nasal packing`,
        `Give a high-dose corticosteroid to stop the CSF leak before passing the tube`
      ],
      correctAnswer: 1,
      explanation: `A midface fracture with probable CSF rhinorrhoea implies an anterior skull base fracture, and a nasal tube may pass through the cribriform plate into the cranial cavity. The oral route is safe. Sedation or packing do not remove that risk; packing may also worsen leakage. Corticosteroids have no role in stopping CSF leaks and high-dose steroids increased mortality in head injury in the CRASH trial.`
    },
    {
      id: 'q9',
      question: `A 6-year-old girl in Enugu was bitten on the cheek by a neighbour's dog an hour ago. The wound is a 3 cm laceration through skin with bleeding. The dog's vaccination status is unknown. What is the correct approach to rabies prevention?`,
      options: [
        `No prophylaxis, but observe the dog for 10 days before deciding`,
        `Vaccine only, because the wound is small`,
        `Rabies immunoglobulin only, without vaccine, because she is young`,
        `Oral antibiotics alone, because rabies is rare in children`,
        `Wash the wound thoroughly, infiltrate rabies immunoglobulin into the wound, and start the vaccine course immediately`
      ],
      correctAnswer: 4,
      explanation: `A transdermal bite is a WHO category III exposure, and bites on the face are particularly high risk because of rich innervation and proximity to the brain. Thorough washing, rabies immunoglobulin infiltrated into and around the wound, and immediate vaccination are required. Observing the dog may continue but must not delay prophylaxis. Vaccine alone is for category II exposures, and immunoglobulin without vaccine gives no lasting protection.`
    },
    {
      id: 'q10',
      question: `A 28-year-old man has a 3 cm laceration through the upper lip crossing the vermilion border. You are about to repair it in the emergency department. Which step is most important to achieve a good cosmetic result?`,
      options: [
        `Use tissue adhesive alone to avoid suture marks`,
        `Close the skin first, then repair muscle and mucosa`,
        `Mark the vermilion border with ink before infiltration and place the first suture exactly at the border`,
        `Trim the wound edges generously to create straight edges`,
        `Use 3/0 non-absorbable sutures for strength and remove them at 14 days`
      ],
      correctAnswer: 2,
      explanation: `Even a 1 mm step at the vermilion border is visible. Adrenaline in local anaesthetic blanches the landmark, so it should be marked first, and the first key suture placed precisely at the white roll. Tissue adhesive cannot hold a through-lip injury. The orbicularis oris must be repaired before skin, not after. Generous trimming loses tissue, and coarse sutures left for two weeks leave track marks.`
    },
    {
      id: 'q11',
      question: `A 32-year-old woman has a left zygomatic complex fracture. Which combination of findings is most typical of this injury?`,
      options: [
        `Anterior open bite, mobile palate and bilateral periorbital bruising`,
        `Flattened cheek, infraorbital rim step, left infraorbital numbness and subconjunctival haemorrhage`,
        `Telecanthus, flattened nasal bridge and epiphora`,
        `Lower lip numbness, sublingual haematoma and a step in the lower teeth`,
        `Depressed forehead and clear nasal discharge`
      ],
      correctAnswer: 1,
      explanation: `The zygomatic complex fracture disrupts the zygoma at its sutures and the infraorbital rim and floor, producing cheek flattening, a palpable rim step, numbness in the infraorbital nerve territory and subconjunctival haemorrhage, sometimes with trismus. Open bite and palatal mobility suggest a Le Fort fracture. Telecanthus and epiphora indicate a naso-orbito-ethmoidal fracture. Lower lip numbness and sublingual haematoma indicate mandibular fracture, and a depressed forehead suggests frontal sinus injury.`
    },
    {
      id: 'q12',
      question: `A 22-year-old man has a deep cheek laceration and cannot raise his left eyebrow. The cut nerve branch lies lateral to the lateral canthus. Theatre is fully booked for the next two days. Which management is best?`,
      options: [
        `Close the skin and observe, because facial nerve branches usually recover`,
        `Wait three months for spontaneous recovery before considering repair`,
        `Start high-dose oral prednisolone to promote nerve recovery`,
        `Repair the nerve under local anaesthetic in the emergency department`,
        `Clean and dress or loosely close the wound, protect the eye if needed, document the deficit and arrange exploration within about 72 hours`
      ],
      correctAnswer: 4,
      explanation: `Temporal branch injuries lateral to the lateral canthus rarely recover spontaneously because of few cross-connections, so they should be repaired. Exploration within about 72 hours is ideal while distal branches can still be stimulated. Closing and observing, or waiting three months, makes the distal ends hard to find. Steroids do not repair a transected nerve. Microsurgical nerve repair needs magnification and a proper theatre setting, not the emergency department.`
    },
    {
      id: 'q13',
      question: `A 25-year-old man had an open right mandibular body fracture fixed with intermaxillary fixation using arch bars and wires. On the ward that night he becomes nauseated and begins to vomit. What is the immediate priority?`,
      options: [
        `Cut the intermaxillary wires with the bedside wire cutters, turn him on his side and suction the airway`,
        `Give intravenous antiemetic and wait for it to work`,
        `Call the theatre team to remove the arch bars the next morning`,
        `Sit him upright and encourage him to swallow`,
        `Insert a nasogastric tube through the nose`
      ],
      correctAnswer: 0,
      explanation: `A patient whose teeth are wired together cannot clear vomit through the mouth, so vomiting threatens aspiration and asphyxia. Wire cutters must be kept at the bedside and the fixation cut immediately when vomiting occurs, followed by positioning and suction. Antiemetics help prevent vomiting but are too slow once it has started. Waiting until morning or simply swallowing is dangerous. A nasogastric tube does not clear the oropharynx.`
    },
    {
      id: 'q14',
      question: `A 34-year-old man was struck across the nasal bridge with a plank. His nose is flattened and pushed back, the distance between his medial canthi is widened, the medial canthal angles are rounded, and he has a watering left eye. What is the most likely injury?`,
      options: [
        `Simple displaced nasal bone fracture`,
        `Isolated orbital floor blowout fracture`,
        `Le Fort I fracture`,
        `Naso-orbito-ethmoidal fracture`,
        `Zygomatic arch fracture`
      ],
      correctAnswer: 3,
      explanation: `Flattening of the nasal bridge with traumatic telecanthus, rounded medial canthi and epiphora indicates a naso-orbito-ethmoidal fracture, with disruption of the medial canthal tendon attachment and possible lacrimal injury. It is often misdiagnosed as a simple nasal fracture, and missed telecanthus is very difficult to correct later. Orbital floor fractures cause diplopia and enophthalmos, Le Fort I affects the tooth-bearing maxilla, and arch fractures cause cheek depression and trismus.`
    },
    {
      id: 'q15',
      question: `In a district hospital without CT, you suspect a left zygomatic complex fracture. Which plain radiographic views are most useful?`,
      options: [
        `Orthopantomogram and lateral cervical spine`,
        `Reverse Towne's view only`,
        `Occipitomental views at 15 and 30 degrees, with a submentovertex view for the arch`,
        `Lateral skull and chest radiograph`,
        `Posteroanterior mandible and lateral oblique mandible`
      ],
      correctAnswer: 2,
      explanation: `Occipitomental views at 15 and 30 degrees show the infraorbital rims, zygomaticofrontal sutures, zygomatic bodies and maxillary sinuses, where an opaque sinus is an indirect sign of fracture. The submentovertex view shows the zygomatic arches. The orthopantomogram and posteroanterior mandible are the views for mandibular fractures, the reverse Towne's view is used for the condyles, and a lateral skull film adds little for the zygoma.`
    },
    {
      id: 'q16',
      question: `A 29-year-old man has a 4 cm laceration of the upper eyelid from broken glass. Yellow fatty tissue is visible in the depth of the wound, and the upper lid droops. The lid margin is intact. What is the most appropriate management?`,
      options: [
        `Close the skin with 6/0 sutures in the emergency department and review in 5 days`,
        `Apply adhesive strips and discharge`,
        `Excise the protruding fat and close the skin`,
        `Leave the wound open to heal by secondary intention`,
        `Protect the eye, examine the globe, and refer to ophthalmology or oculoplastics for exploration and levator repair`
      ],
      correctAnswer: 4,
      explanation: `Orbital fat in an upper lid laceration means the orbital septum is breached, and ptosis suggests levator aponeurosis injury. The globe may also be injured. These need specialist exploration and layered repair. Simple skin closure or adhesive strips leave the levator divided and risk permanent ptosis. Excising orbital fat is inappropriate in this setting, and healing by secondary intention causes lid contracture and exposure.`
    },
    {
      id: 'q17',
      question: `A 20-year-old man presents three days after a motorcycle crash with a fracture through the right mandibular angle, with a third molar in the fracture line and an intraoral mucosal tear. He has not received any antibiotics. What is the most important immediate step besides analgesia?`,
      options: [
        `Delay antibiotics until surgery to avoid resistance`,
        `Apply a barrel bandage and discharge with review in two weeks`,
        `Start antibiotics active against oral flora, give chlorhexidine mouthwash, check tetanus status and refer for early fixation`,
        `Order MRI of the mandible`,
        `Extract all teeth near the fracture in the emergency department`
      ],
      correctAnswer: 2,
      explanation: `A mandibular fracture communicating with the mouth is an open fracture contaminated by oral flora, and delay increases the risk of infection, osteomyelitis and non-union. Antibiotics, oral hygiene, tetanus prophylaxis and early referral for fixation are appropriate. Withholding antibiotics or discharging for two weeks invites infection. MRI adds nothing. Decisions about teeth in the fracture line are made by the operating surgeon, not in the emergency department.`
    },
    {
      id: 'q18',
      question: `A 15-year-old boy's upper central incisor was knocked out completely in a fall 20 minutes ago. His friend has brought the tooth, which is dirty. He has no other injuries. What is the best advice?`,
      options: [
        `Hold the tooth by the crown, rinse it briefly in saline and replant it into the socket, then arrange urgent dental review`,
        `Scrub the root clean with a brush before replantation`,
        `Wrap the tooth in dry gauze and arrange dental review next week`,
        `Discard the tooth, because replanted teeth always fail`,
        `Store the tooth in tap water for several hours until a dentist is available`
      ],
      correctAnswer: 0,
      explanation: `An avulsed permanent tooth has the best prognosis when replanted within the first hour, because the periodontal ligament cells on the root survive briefly. Hold it by the crown, rinse gently and replant, or store it in milk or saline if replantation is impossible. Scrubbing the root destroys ligament cells. Dry storage and prolonged storage in water kill those cells. Replantation is worthwhile in a permanent tooth.`
    },
    {
      id: 'q19',
      question: `A 4-year-old has a 2 cm forehead laceration that is clean, straight and under no tension. The child is distressed but cooperative with a parent. Which method of closure is most suitable?`,
      options: [
        `3/0 nylon sutures under local infiltration, removed at 10 days`,
        `Tissue adhesive or adhesive strips, with careful edge apposition`,
        `General anaesthesia and layered closure with non-absorbable sutures`,
        `Leave open to heal by secondary intention`,
        `Skin staples`
      ],
      correctAnswer: 1,
      explanation: `Small, clean, low-tension facial wounds in children close well with tissue adhesive or adhesive strips, avoiding injection and suture removal, with comparable cosmetic results. Coarse nylon left ten days produces track marks. General anaesthesia is reserved for complex injuries or children who cannot tolerate repair. Secondary intention gives a wider scar, and staples are suitable for the scalp, not the forehead skin.`
    },
    {
      id: 'q20',
      question: `A 70-year-old woman on warfarin tripped at home and has a swollen bruised cheek and a small facial laceration. She is alert with GCS 15. Which action is most important?`,
      options: [
        `Close the laceration and discharge if the INR is normal`,
        `Request facial radiographs only`,
        `Stop warfarin permanently`,
        `Arrange CT of the head, check the INR, ask why she fell and look for associated injuries`,
        `Admit for intravenous antibiotics`
      ],
      correctAnswer: 3,
      explanation: `Anticoagulated patients with head injury have a high risk of intracranial haemorrhage even with normal consciousness, and national head injury guidance recommends CT in this group. In older adults the cause of the fall, such as syncope, arrhythmia or stroke, may be more dangerous than the injury and must be sought. Facial films alone miss brain injury. Permanently stopping warfarin is not an emergency department decision, and antibiotics are not indicated.`
    },
    {
      id: 'q21',
      question: `A 30-year-old woman at 28 weeks of gestation presents with bruising around both eyes and a nasal fracture. She says she "walked into a door". Her partner insists on staying in the room and answers questions for her. What is the most appropriate step besides treating her injuries?`,
      options: [
        `Accept the history and discharge her with her partner`,
        `Confront the partner about suspected abuse in front of her`,
        `Avoid facial imaging because of the pregnancy`,
        `Find an opportunity to speak to her alone, ask directly and sensitively about violence, and arrange obstetric review`,
        `Advise her to report the matter to the police herself after discharge`
      ],
      correctAnswer: 3,
      explanation: `Facial injuries in pregnancy, an implausible history and a controlling partner are warning signs of intimate partner violence, which often escalates in pregnancy. She should be asked privately and sensitively, offered support and safety planning, and the obstetric team involved. Accepting the story misses the danger, confronting the partner may escalate risk, and necessary imaging should not be withheld. Leaving it to her alone abandons her.`
    },
    {
      id: 'q22',
      question: `A 23-year-old man has a 5 cm cheek abrasion and laceration from sliding along a tarred road. The wound contains embedded black grit. Which management most reduces the risk of permanent disfigurement?`,
      options: [
        `Close the laceration and leave the abrasion to heal under a dry dressing`,
        `Under adequate anaesthesia, remove all embedded grit with irrigation and scrubbing before repair`,
        `Apply antibiotic ointment and review in two weeks`,
        `Excise the entire abrasion and apply a skin graft`,
        `Delay all cleaning until the abrasion has healed`
      ],
      correctAnswer: 1,
      explanation: `Grit left in the dermis heals in permanently, producing traumatic tattooing, which is very difficult to correct later. Thorough irrigation and scrubbing under local anaesthesia or general anaesthesia, as needed, before closure is essential. Dressing or ointment alone leaves the particles in place, and delaying cleaning allows them to be sealed in. Excision and grafting removes healthy tissue and gives a worse appearance than meticulous cleaning.`
    },
    {
      id: 'q23',
      question: `A 33-year-old farmer has a dirty facial laceration from a fall onto a hoe. He thinks he had "some injections" as a child but has no record. What tetanus prophylaxis is most appropriate?`,
      options: [
        `No action, because facial wounds are low risk for tetanus`,
        `Tetanus immunoglobulin only`,
        `Oral metronidazole alone`,
        `Vaccine booster only if the wound becomes infected`,
        `A tetanus-containing vaccine and human tetanus immunoglobulin at different sites, with completion of a primary course`
      ],
      correctAnswer: 4,
      explanation: `A soil-contaminated wound is tetanus-prone, and his immunisation history is unknown, so he needs both a tetanus-containing vaccine and tetanus immunoglobulin, given at separate sites, followed by completion of a primary course. Immunoglobulin alone provides only temporary passive immunity. Antibiotics do not replace immunisation. Facial wounds are not exempt, and waiting for infection to appear is wrong, because tetanus develops from toxin, not visible infection.`
    },
    {
      id: 'q24',
      question: `A 27-year-old man has diplopia on upgaze and numbness of the left cheek after being punched in the left eye. He blew his nose and his lower eyelid suddenly swelled with crackling under the skin. Vision is normal and the orbit is soft. What is the most likely explanation of the sudden swelling?`,
      options: [
        `Orbital emphysema from an orbital wall fracture communicating with the maxillary sinus`,
        `Retrobulbar haemorrhage requiring canthotomy`,
        `Allergic reaction to analgesia`,
        `Orbital cellulitis`,
        `Globe rupture`
      ],
      correctAnswer: 0,
      explanation: `Crepitus after nose blowing indicates air forced from the sinus through an orbital floor or medial wall fracture into the orbit and eyelid. This is why nose blowing is forbidden in these injuries. Normal vision and a soft orbit argue against retrobulbar haemorrhage or tension. Allergy does not cause crepitus, cellulitis develops over days with fever, and globe rupture causes profound loss of vision.`
    },
    {
      id: 'q25',
      question: `A 31-year-old woman has a laceration of the medial lower eyelid between the punctum and the medial canthus, with epiphora. What structure is most likely injured and what should be done?`,
      options: [
        `Infraorbital nerve; close the skin and review`,
        `Levator aponeurosis; refer to orthopaedics`,
        `Lower canaliculus; refer for repair over a silicone stent, ideally within about 48 hours`,
        `Parotid duct; cannulate the duct in the mouth`,
        `Lateral canthal tendon; perform cantholysis`
      ],
      correctAnswer: 2,
      explanation: `A laceration medial to the punctum is likely to divide the lower canaliculus of the lacrimal drainage system, and epiphora supports this. Repair over a silicone stent, ideally within about 48 hours, gives the best chance of restoring tear drainage. The infraorbital nerve lies below the rim, the levator is in the upper lid, the parotid duct is in the cheek, and cantholysis concerns the lateral canthus in retrobulbar haemorrhage.`
    }
  ]
};

export default article;
