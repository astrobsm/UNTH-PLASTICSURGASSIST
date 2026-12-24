import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Spinal Injuries: Assessment and Management of Spine and Spinal Cord Trauma`,

  overview: `Few injuries change a life as completely, or as quickly, as an injury to the spinal cord. A young motorcycle rider who is thrown onto the road, a palm wine tapper who falls from the crown of a palm tree, a labourer crushed under a collapsing wall or a passenger ejected from an overturned bus may arrive in our emergency room talking, frightened and unable to move the legs. What happens in the next few hours, and in the next few weeks, decides whether that person survives, whether any neurological function returns, and whether he or she goes home to a productive life or dies of a pressure sore, a urinary infection or a pulmonary embolus months later. Much of the outcome is fixed at the moment of impact, but a great deal is not. Hypotension, hypoxia, careless handling, missed injuries, neglected skin and neglected bladders cause harm that is entirely preventable.

This lecture is written for the student on the Surgery 2 posting, for the house officer who will receive these patients at night, and for the junior resident preparing for the WACS and NPMCN Part I examinations. It begins with definitions and the size of the problem, globally and in Nigeria, and revises the applied anatomy of the vertebral column and spinal cord that underpins every clinical sign. It then explains primary and secondary cord injury, the difference between spinal shock and neurogenic shock, and the concepts of spinal stability and the classification systems used to describe fractures of the cervical and thoracolumbar spine.

The clinical half of the lecture follows the patient's journey: pre-hospital spinal motion restriction, the ATLS primary survey with its spinal modifications, the systematic neurological examination using the International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI) and the ASIA Impairment Scale, imaging and the clinical decision rules that tell us who needs it, and the definitive management of the cord and the column. Specific injuries that examiners love (Jefferson, odontoid, hangman, facet dislocation, burst and Chance fractures, and fractures in the ankylosed spine) are described with their management. The lecture then covers the complications that kill and disable spinal patients, the special problems of children, the elderly and pregnant women, rehabilitation and prognosis, and the realities of looking after spinal injuries where CT, MRI, implants and rehabilitation beds are scarce.`,

  learningObjectives: [
    `Define spinal injury, spinal cord injury, spinal shock, neurogenic shock, complete and incomplete injury, and describe the global and Nigerian epidemiology and mechanisms of injury`,
    `Apply the anatomy of the vertebral column, spinal cord tracts and blood supply to explain the clinical syndromes of cord injury, including central, anterior, Brown-Séquard, posterior cord, conus and cauda equina syndromes`,
    `Classify spinal column injuries using the concept of stability, the Denis three-column model, TLICS, the AOSpine system and SLIC, and describe the common named cervical and thoracolumbar fractures`,
    `Carry out pre-hospital and emergency department care with spinal motion restriction, recognise and treat neurogenic shock, and perform and document a complete ISNCSCI examination with an ASIA Impairment Scale grade`,
    `Select and interpret imaging using the NEXUS criteria and the Canadian C-spine Rule, and know the place of plain radiographs, CT and MRI, including in the obtunded patient`,
    `Outline the definitive management of spinal cord injury: blood pressure targets, the controversy over methylprednisolone, the timing of decompression, closed reduction, operative and non-operative treatment`,
    `Prevent, recognise and manage the complications of spinal cord injury, including respiratory failure, venous thromboembolism, pressure injury, neurogenic bladder and bowel, and autonomic dysreflexia`,
    `Describe the special considerations in children, the elderly and pregnancy, the expected functional outcome by level of injury, and the adaptation of care to resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, Epidemiology and Mechanisms`,
      content: `The term **spinal injury** covers injury to any part of the vertebral column (bones, discs, ligaments and joints) with or without injury to the neural elements. **Spinal cord injury (SCI)** means damage to the spinal cord or cauda equina that produces a temporary or permanent change in motor, sensory or autonomic function. The two do not always go together: many vertebral fractures leave the cord untouched, and some cord injuries, particularly in children and in the elderly with spondylotic canals, occur without any fracture at all.

The distinction matters because the priorities differ. In a patient with a column injury and an intact cord the overriding aim is to protect neurological function until the spine is stabilised. In a patient with a cord injury the aims widen: protect what remains, prevent secondary injury, support failing systems and start rehabilitation from the first day.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `- **Complete injury**: absence of all motor and sensory function in the lowest sacral segments (S4–S5), that is no sacral sparing. This is ASIA Impairment Scale grade A.
- **Incomplete injury**: preservation of any sensory or motor function in the lowest sacral segments (sacral sparing), including deep anal pressure or voluntary anal contraction.
- **Neurological level of injury (NLI)**: the most caudal segment of the cord with normal sensory function and antigravity muscle strength on both sides, provided all segments above are normal.
- **Tetraplegia**: impairment of function in the cervical segments, affecting the arms, trunk, legs and pelvic organs. The older term quadriplegia means the same.
- **Paraplegia**: impairment in the thoracic, lumbar or sacral segments, sparing the arms.
- **Spinal shock**: a temporary loss or depression of all spinal reflex activity below the level of injury, producing flaccid paralysis and areflexia.
- **Neurogenic shock**: a haemodynamic state of hypotension and often bradycardia caused by loss of sympathetic outflow after cord injury, usually at or above the sixth thoracic segment.
- **SCIWORA**: spinal cord injury without radiographic abnormality on plain films and CT, classically in children.`,
        },
        {
          title: `Global epidemiology`,
          content: `The Global Burden of Disease studies estimate that there are close to a million new spinal cord injuries each year worldwide and roughly 20 million or more people living with their consequences. The burden falls disproportionately on low and middle income countries, where road traffic injury rates are high, pre-hospital care is limited and mortality after injury is far higher. The typical patient is a young man between 15 and 35 years old, although a second peak is now recognised in the elderly, in whom low-energy falls cause cervical injuries in stiff, spondylotic spines.

The common causes worldwide are road traffic crashes, falls, violence (including gunshot wounds), sport and recreation (diving into shallow water, rugby, horse riding) and industrial accidents. The cervical spine is involved in roughly half of cord injuries; the commonest levels are the lower cervical spine (C5–C7) and the thoracolumbar junction (T11–L2), the two regions where a mobile segment meets a relatively rigid one.

Roughly one in ten to one in five patients with a spinal fracture at one level has another fracture elsewhere in the spine, often non-contiguous (series vary widely with the imaging used). This is why, once one spinal injury is found, the whole spine must be imaged.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Published series from Nigerian teaching hospitals, including Enugu, Ibadan, Lagos and the northern centres, consistently describe the same pattern: a predominantly young male population, road traffic crashes as the leading cause (with commercial motorcycles prominent), followed by falls from height. In the South-East and South-South, falls from palm and other tall trees by palm wine tappers and fruit harvesters form a distinctive and important group, often producing thoracolumbar injuries. Assault, gunshot injury and building collapse contribute in some regions.

These series also describe the features of our system that worsen outcome: transport by untrained bystanders or in commercial vehicles without immobilisation, delays of hours or days before arrival, first contact with traditional bone setters, limited availability of CT and especially MRI, the cost of implants paid out of pocket, few rehabilitation beds, and a heavy burden of pressure injuries and urinary sepsis. Exact local incidence figures are not known because there is no national spinal cord injury registry, and the published hospital series should not be quoted as population rates.`,
        },
        {
          title: `Mechanisms of injury`,
          content: `The pattern of injury follows the force applied, and recognising the mechanism helps predict both the bony injury and the neurological picture.

| Mechanism | Typical cause | Typical injury |
|---|---|---|
| Flexion | Head-on collision, fall onto the back of the head | Anterior wedge compression; posterior ligament disruption with distraction |
| Flexion–rotation | Rollover crash, fall with twisting | Unilateral or bilateral facet dislocation; very unstable |
| Extension | Fall onto the face, rear-end collision, elderly fall | Central cord syndrome, hangman fracture, avulsion of anterior longitudinal ligament |
| Axial compression | Diving into shallow water, fall onto the feet or head | Jefferson fracture of C1, burst fracture with retropulsion |
| Flexion–distraction | Lap belt in a crash | Chance fracture at the thoracolumbar junction with abdominal visceral injury |
| Lateral flexion | Side impact | Lateral wedge fracture, transverse process fractures |
| Penetrating | Gunshot, stab | Direct cord injury, often with little column instability |`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Spine and Spinal Cord`,
      content: `The vertebral column has 33 vertebrae: 7 cervical, 12 thoracic, 5 lumbar, the fused sacrum and the coccyx. The cervical spine is the most mobile and the least protected, the thoracic spine is splinted by the ribs and sternum, and the lumbar spine carries the greatest load. The transitions between these regions, at the cervicothoracic and thoracolumbar junctions, concentrate stress and are common sites of injury.`,
      subsections: [
        {
          title: `The vertebral column and its ligaments`,
          content: `A typical vertebra has a body anteriorly and a neural arch posteriorly (pedicles, laminae, spinous and transverse processes and the paired facet joints). The bodies are linked by the intervertebral discs and by the anterior and posterior longitudinal ligaments. The posterior elements are held together by the facet capsules, the ligamentum flavum, and the interspinous and supraspinous ligaments; together these form the **posterior ligamentous complex (PLC)**, the posterior tension band whose integrity is central to modern stability assessment.

The upper cervical spine is specialised. The atlas (C1) is a ring with no body; it carries the skull on its lateral masses. The axis (C2) carries the odontoid process (dens), held against the anterior arch of C1 by the **transverse atlantal ligament**. Rupture of this ligament allows C1 to slide forward on C2 and threatens the cord. The space available for the cord is greatest at C1, which is one reason why some patients survive upper cervical fractures with little deficit.`,
        },
        {
          title: `The spinal cord and its tracts`,
          content: `The cord runs from the foramen magnum to end as the conus medullaris at about the level of the L1–L2 disc in adults (lower in neonates). Below that the canal contains the cauda equina, a bundle of lumbar and sacral nerve roots. Injuries above the conus damage upper motor neurones; injuries of the cauda equina are lower motor neurone injuries with a better potential for recovery.

Three long tracts explain nearly every cord syndrome:

| Tract | Function | Where it crosses | Effect of a one-sided lesion |
|---|---|---|---|
| Lateral corticospinal | Voluntary motor | Medulla (pyramidal decussation) | Ipsilateral weakness below the lesion |
| Dorsal columns | Proprioception, vibration, fine touch | Medulla | Ipsilateral loss below the lesion |
| Lateral spinothalamic | Pain and temperature | Within one or two segments of entry | Contralateral loss starting a segment or two below |

Within the corticospinal tract the fibres are laminated, with cervical (arm) fibres medial and sacral (leg) fibres lateral. This lamination explains why a central lesion affects the arms more than the legs. The sympathetic outflow leaves the cord between T1 and L2, and the parasympathetic sacral outflow from S2–S4 controls the bladder, bowel and erection.`,
        },
        {
          title: `Blood supply of the cord`,
          content: `A single **anterior spinal artery**, formed from branches of the vertebral arteries, supplies the anterior two-thirds of the cord, including the corticospinal and spinothalamic tracts. Two **posterior spinal arteries** supply the dorsal columns. These longitudinal vessels are reinforced by segmental radicular arteries, the largest of which is the artery of Adamkiewicz, usually arising on the left between T9 and L2. The mid-thoracic cord has the poorest collateral supply and is a watershed zone.

The practical lessons are that hypotension and vascular injury can infarct the cord in a pattern that looks like anterior cord syndrome, and that maintaining spinal cord perfusion pressure is a central part of treatment. Vertebral artery injury accompanies a proportion of cervical fractures, especially those through the transverse foramen and facet dislocations, and can cause posterior circulation stroke.`,
        },
        {
          title: `Vertebral level versus cord segment`,
          content: `Because the cord is shorter than the column, cord segments lie above their numbered vertebrae, increasingly so lower down. In the cervical spine the cord segment is about one level above the vertebra; in the upper thoracic spine about two levels; and the lumbar and sacral segments are packed into the region of the T11 to L1 vertebrae. A fracture of T12 or L1 can therefore injure the conus (sacral segments) and the surrounding roots together, producing a mixed upper and lower motor neurone picture.

The phrenic nerve arises from C3, C4 and C5 ("C3, 4 and 5 keep the diaphragm alive"). Complete injuries at or above the third cervical segment abolish diaphragmatic breathing and are often fatal at the scene unless ventilation is provided; injuries at the fourth segment often weaken the diaphragm and many such patients need ventilatory support at first.`,
        },
      ],
    },
    {
      title: `Pathophysiology: Primary and Secondary Injury`,
      content: `Cord damage occurs in two phases. The **primary injury** is the mechanical damage at impact: contusion, compression by bone or disc, laceration by fragments or a missile, distraction or, rarely, transection. Most cord injuries are contusions and compressions; complete anatomical transection is uncommon outside penetrating trauma and severe fracture-dislocation. The primary injury cannot be reversed by treatment, but persistent compression is a continuing injury and can be relieved.

The **secondary injury** is a cascade that begins within minutes and continues for days, extending the zone of damage beyond the original lesion. Much of emergency spinal care is aimed at limiting it.`,
      subsections: [
        {
          title: `The secondary injury cascade`,
          content: `- **Vascular**: haemorrhage in the central grey matter, loss of autoregulation, vasospasm, thrombosis and oedema cause progressive ischaemia that spreads outward from the centre of the cord.
- **Biochemical**: glutamate excitotoxicity, intracellular calcium influx, free radical production and lipid peroxidation damage cell membranes.
- **Inflammatory**: neutrophils and macrophages invade and release cytokines and proteases.
- **Apoptosis**: delayed programmed death of oligodendrocytes causes demyelination of surviving axons.
- **Chronic phase**: a cystic cavity and a glial scar form, which inhibit axonal regeneration.

Systemic factors magnify every step. Hypotension, hypoxia, anaemia, hyperthermia and hyperglycaemia all worsen secondary injury, and repeated movement of an unstable spine adds further mechanical insults. Oedema spreads up and down the cord in the first days, so the neurological level may rise by one or two segments; in a high cervical injury this can mean the loss of diaphragmatic function in a patient who was breathing adequately on admission.`,
        },
        {
          title: `Spinal shock`,
          content: `Spinal shock is a neurological phenomenon, not a circulatory one. Immediately after a significant cord injury all reflexes below the lesion are lost: the limbs are flaccid, tendon reflexes are absent, the plantar responses are mute and the bladder is atonic. It usually lasts from hours to a few days but can persist for weeks.

The end of spinal shock is traditionally marked by the return of the **bulbocavernosus reflex** (contraction of the anal sphincter on squeezing the glans penis or clitoris, or on tugging the urinary catheter) and of the anal wink. Later, hyperreflexia, clonus, extensor plantar responses and spasticity develop as the upper motor neurone pattern emerges. Complete injury cannot be declared with confidence while spinal shock persists, although the absence of sacral sparing at 72 hours is a strong predictor of a complete lesion.`,
        },
        {
          title: `Neurogenic shock`,
          content: `Neurogenic shock is the circulatory consequence of interrupting the descending sympathetic pathways, usually in cervical and upper thoracic injuries. Loss of vasomotor tone causes vasodilatation and venous pooling; loss of the cardiac accelerator fibres (T1–T4) leaves vagal tone unopposed, causing bradycardia. The patient is hypotensive, often bradycardic, with warm, pink, dry peripheries below the lesion.

Neurogenic shock can coexist with haemorrhage, and the bradycardia and absent abdominal signs can hide internal bleeding. The rule is that hypotension in a trauma patient is due to blood loss until proved otherwise, even in the presence of a cord injury.

| Feature | Neurogenic shock | Hypovolaemic shock |
|---|---|---|
| Cause | Loss of sympathetic tone | Loss of circulating volume |
| Heart rate | Normal or slow | Fast |
| Skin | Warm, dry, flushed below lesion | Cold, pale, clammy |
| Capillary refill | Normal | Prolonged |
| Urine output | Often preserved initially | Low |
| Response to fluid | Limited | Usually good, if bleeding controlled |
| Treatment | Cautious fluids, vasopressors, atropine | Haemorrhage control, blood |`,
        },
      ],
    },
    {
      title: `Spinal Stability and Classification of Injuries`,
      content: `White and Panjabi defined clinical stability as the ability of the spine under physiological loads to maintain the relationship between vertebrae so that there is no initial or subsequent damage to the cord or roots, no incapacitating deformity and no severe pain. An **unstable** injury is one that may displace further, threatening neural structures or progressing to deformity. Stability guides almost every management decision: whether a collar can be removed, whether a patient may sit up, and whether an operation is needed.`,
      subsections: [
        {
          title: `The Denis three-column model`,
          content: `Denis (1983) divided the thoracolumbar spine into three columns:

| Column | Structures |
|---|---|
| Anterior | Anterior longitudinal ligament, anterior half of the body and disc |
| Middle | Posterior half of the body and disc, posterior longitudinal ligament |
| Posterior | Pedicles, facets, laminae, spinous processes and the posterior ligamentous complex |

Injury to one column is usually stable; injury to two or three columns is potentially unstable. Denis described four major injury types: compression (wedge) fractures (anterior column only), burst fractures (anterior and middle columns, with possible retropulsion of bone into the canal), flexion–distraction or seatbelt injuries (middle and posterior columns failing in tension), and fracture-dislocations (all three columns, with translation). The model is simple, still widely taught and examined, but it overemphasises the middle column and has been largely superseded in surgical decision making by systems that score the posterior ligamentous complex and the neurology.`,
        },
        {
          title: `TLICS and the AOSpine thoracolumbar system`,
          content: `The **Thoracolumbar Injury Classification and Severity score (TLICS)**, described by Vaccaro and colleagues, scores three features:

| Feature | Finding | Points |
|---|---|---|
| Morphology | Compression | 1 |
| Morphology | Burst | 2 |
| Morphology | Translation or rotation | 3 |
| Morphology | Distraction | 4 |
| Neurology | Intact | 0 |
| Neurology | Nerve root injury | 2 |
| Neurology | Complete cord or conus injury | 2 |
| Neurology | Incomplete cord or conus, or cauda equina | 3 |
| Posterior ligamentous complex | Intact | 0 |
| Posterior ligamentous complex | Indeterminate | 2 |
| Posterior ligamentous complex | Injured | 3 |

A total of 3 or less suggests non-operative treatment, 5 or more suggests surgery, and 4 is a matter of judgement. Note that an incomplete injury scores more than a complete one, because an incomplete patient has more to gain from decompression.

The **AOSpine thoracolumbar classification** (2013) groups injuries into type A (compression: A0 to A4, from minor process fractures to complete burst), type B (tension band failure: B1 bony Chance, B2 posterior ligamentous disruption, B3 hyperextension) and type C (displacement or translation in any direction), with neurological modifiers (N0 to N4, NX) and case-specific modifiers such as ankylosing spondylitis or indeterminate PLC injury. In general, type A injuries without neurological deficit are usually managed without surgery, while type B and C injuries are unstable and are usually fixed.`,
        },
        {
          title: `Subaxial cervical injuries: SLIC`,
          content: `The **Subaxial Cervical Spine Injury Classification (SLIC)** applies the same logic to C3 to C7. It scores morphology (no abnormality 0, compression 1, burst 2, distraction 3, rotation or translation 4), the disco-ligamentous complex (intact 0, indeterminate 1, disrupted 2) and neurology (intact 0, root injury 1, complete cord injury 2, incomplete cord injury 3, with 1 added for continuing cord compression in the presence of a neurological deficit). Scores of 3 or less favour non-operative care and 5 or more favour surgery. The AOSpine subaxial cervical classification is an alternative with types A, B, C and a separate facet injury category (F).`,
        },
        {
          title: `Stable and unstable patterns at a glance`,
          content: `| Usually stable | Usually unstable |
|---|---|
| Isolated spinous or transverse process fracture | Bilateral facet dislocation |
| Simple anterior wedge fracture with less than about half loss of height and intact PLC | Burst fracture with PLC injury or neurological deficit |
| Clay shoveler fracture (C7 spinous process avulsion) | Chance and other flexion–distraction injuries |
| Stable burst fracture without PLC injury or deficit (often treated non-operatively) | Fracture-dislocation with translation |
| Type I odontoid fracture | Type II odontoid fracture |
| Isolated undisplaced lateral mass fracture | Jefferson fracture with transverse ligament rupture |
| | Any fracture through an ankylosed spine |`,
        },
      ],
    },
    {
      title: `Spinal Cord Syndromes`,
      content: `Incomplete injuries often fall into recognisable patterns determined by the part of the cord that is damaged. Recognising them helps localise the lesion, predict recovery and avoid misdiagnosis, for example labelling a central cord syndrome as a head injury or a hysterical weakness because the legs move.

| Syndrome | Typical mechanism | Motor | Sensory | Prognosis |
|---|---|---|---|---|
| Central cord | Hyperextension in a spondylotic neck, often elderly | Arms weaker than legs, hands worst | Variable, often patchy below lesion | Good for walking; hand function recovers least |
| Anterior cord | Flexion, disc or bone into canal, anterior spinal artery ischaemia | Paralysis below lesion | Pain and temperature lost; proprioception and vibration preserved | Poorest of the incomplete syndromes |
| Brown-Séquard | Penetrating injury, lateral mass fracture | Ipsilateral paralysis | Ipsilateral loss of proprioception; contralateral loss of pain and temperature | Best; most walk again |
| Posterior cord | Hyperextension, rare | Preserved | Proprioception and vibration lost | Good, but sensory ataxia |
| Conus medullaris | T12 to L1 fracture | Mixed upper and lower motor neurone | Saddle anaesthesia | Bladder and bowel often poor |
| Cauda equina | Lumbar fracture or disc below L1 | Lower motor neurone, often asymmetric | Saddle and root distribution | Better potential for root recovery |`,
      subsections: [
        {
          title: `Central cord syndrome`,
          content: `Central cord syndrome is the commonest incomplete syndrome. The classic patient is an older person with cervical spondylosis who falls forward and strikes the forehead or face. The neck is hyperextended and the cord is pinched between osteophytes in front and a buckled ligamentum flavum behind, often with no fracture. The central grey matter and the medial (arm) fibres of the corticospinal tracts bear the brunt, so the patient has weak, painful, burning hands and arms with relatively strong legs, variable sensory loss and often urinary retention.

Most patients regain walking and bladder control, but fine hand function often remains impaired. The timing of decompression in the absence of instability is debated; early surgery is increasingly offered when there is continuing compression and a severe deficit, but many patients do well with careful non-operative care.`,
        },
        {
          title: `Anterior cord and Brown-Séquard syndromes`,
          content: `**Anterior cord syndrome** results from damage to the anterior two-thirds of the cord, either directly from retropulsed bone or disc or from occlusion of the anterior spinal artery. Motor function and pain and temperature sensation are lost below the lesion, while the dorsal columns (light touch, proprioception and vibration) are spared. It carries the worst prognosis of the incomplete syndromes, and urgent imaging is needed to look for a compressing fragment that can be removed.

**Brown-Séquard syndrome** is a functional hemisection, classically from a stab wound but more often seen as a partial pattern in closed injuries. There is ipsilateral motor loss and loss of proprioception and vibration, with contralateral loss of pain and temperature beginning a segment or two below the lesion because spinothalamic fibres cross close to their entry. The prognosis is the best of all the syndromes.`,
        },
        {
          title: `Conus medullaris and cauda equina`,
          content: `Injuries at the thoracolumbar junction may damage the conus (the sacral cord segments), the lumbar roots that surround it, or both. A pure conus lesion causes early, symmetrical bladder, bowel and sexual dysfunction with saddle anaesthesia; the bulbocavernosus and anal reflexes may be lost and the lower limbs can be relatively spared. Cauda equina injury below L1 causes lower motor neurone weakness that is often asymmetrical, with areflexia, radicular pain, saddle anaesthesia and sphincter disturbance.

Because roots are peripheral nerves, cauda equina lesions have a better capacity for recovery than cord lesions, and continuing compression by bone or disc should be relieved urgently.`,
        },
      ],
    },
    {
      title: `Pre-hospital Care and Spinal Motion Restriction`,
      content: `Good spinal care begins at the roadside. Every patient with a significant mechanism of injury, a reduced level of consciousness, neck or back pain, or a neurological deficit should be treated as having an unstable spinal injury until it is excluded. Current ATLS teaching (10th edition) uses the term **spinal motion restriction** rather than "immobilisation" to acknowledge that no device truly immobilises the spine and that the aim is to minimise movement, not to strap every patient to a board.`,
      subsections: [
        {
          title: `Principles at the scene`,
          content: `1. Make the scene safe and call for help.
2. Assess airway, breathing and circulation; a blocked airway kills faster than a spinal injury.
3. Apply **manual in-line stabilisation** of the head and neck by a dedicated person kneeling at the head.
4. Apply an appropriately sized semi-rigid collar, with head blocks and straps, or maintain manual stabilisation if no collar is available.
5. Move the patient as a unit by a **log roll** with at least four people, the person at the head giving commands, or with a scoop stretcher.
6. Use a long spine board only for extrication and transfer, removing the patient from it as soon as possible because boards cause pain, restrict breathing and produce pressure injuries within an hour or two.
7. Record the neurology at the scene; deterioration during transport is important information.
8. Transport to the nearest centre able to resuscitate and image the patient, ideally a trauma centre with spinal services.`,
        },
        {
          title: `When not to use rigid restriction`,
          content: `- **Penetrating neck or torso trauma** without a neurological deficit: routine collar application is not recommended, because unstable spinal injury is rare and collars delay airway care and hide haematomas and tracheal deviation.
- **Combative or agitated patients**: forcing a collar on a struggling patient can generate more movement than it prevents; manual support and calm handling are safer.
- **Ankylosing spondylitis or other fixed kyphosis**: never force the neck into a straight collar; support it in its usual position with padding.
- **Airway emergencies**: the collar front may be opened or removed while an assistant maintains manual in-line stabilisation for intubation.`,
        },
        {
          title: `Improvisation in our setting`,
          content: `In much of Nigeria the first responders are passers-by, commercial drivers or police, and patients are often carried in the back of private cars or tricycles. Community and first-responder training should emphasise a few simple principles: keep the head in line with the body, do not lift by the arms and legs, do not pull the patient to sitting, carry the patient flat on a firm surface such as a door, plank or bench, and use rolled clothes or sandbags on either side of the head. Patients should not be taken to traditional bone setters, whose manipulation and traction of an unstable spine can convert an incomplete injury into a complete one.`,
        },
      ],
    },
    {
      title: `Emergency Department Assessment: the Primary Survey`,
      content: `The spinal injury patient is a trauma patient first. Follow the ATLS sequence and protect the spine throughout, remembering that a large proportion of patients with serious spinal injury have other major injuries, especially to the head, chest and abdomen.`,
      subsections: [
        {
          title: `Airway with cervical spine protection`,
          content: `Maintain manual in-line stabilisation while assessing the airway. Use jaw thrust rather than head tilt. If intubation is needed, the safest technique is the one the operator does best; rapid sequence induction with manual in-line stabilisation, the collar front removed, and a bougie or videolaryngoscope is standard. Suxamethonium is safe in the first 48–72 hours but should be avoided after about the third day because denervated muscle develops extrajunctional receptors and may release dangerous amounts of potassium. Laryngoscopy and suction can provoke severe bradycardia or asystole in high cervical injuries; have atropine drawn up.`,
        },
        {
          title: `Breathing`,
          content: `Look for paradoxical (abdominal) breathing, in which the chest wall sinks while the abdomen rises, a sign that the intercostals are paralysed and the diaphragm alone is working. Measure respiratory rate, oxygen saturation and, if possible, vital capacity. Patients with injuries above C5 frequently need ventilation, and those with injuries from C5 to T6 may tire over hours or days as secretions accumulate and the level rises with oedema. A vital capacity below about 15 mL/kg, or one that is falling, a rising carbon dioxide level and a weak cough are indications for early elective intubation before the patient decompensates.`,
        },
        {
          title: `Circulation`,
          content: `Look for and stop haemorrhage first. Hypotension with tachycardia is haemorrhage; hypotension with a normal or slow pulse and warm peripheries suggests neurogenic shock, but bleeding must still be excluded with FAST, a chest and pelvic radiograph, and clinical reassessment. Abdominal examination is unreliable below a cord lesion, so imaging of the abdomen is usually needed.

Treat neurogenic shock with judicious fluid (excessive crystalloid causes pulmonary oedema because the problem is vasodilatation, not volume loss), then vasopressors if hypotension persists. Noradrenaline or dopamine are commonly used for cervical and high thoracic injuries because they provide both vasoconstriction and chronotropic support; phenylephrine is a pure vasoconstrictor that may worsen bradycardia. Symptomatic bradycardia is treated with atropine 0.5–1 mg intravenously, repeated as needed, and occasionally pacing. Insert a urinary catheter to monitor output and to prevent overdistension of the paralysed bladder.`,
        },
        {
          title: `Disability and exposure`,
          content: `Record the Glasgow Coma Scale and pupils, and perform a brief motor screen of all four limbs. A full neurological examination follows in the secondary survey. Expose the patient fully but prevent hypothermia, because patients with high cord lesions are **poikilothermic**: they cannot vasoconstrict or shiver below the lesion and lose heat rapidly. Warm the room, cover the patient and use warmed fluids.

The log roll during the secondary survey is used to inspect and palpate the whole spine for tenderness, steps, gaps and bruising, to examine the perineum and to perform the rectal examination for anal tone, voluntary contraction and perianal sensation. While the patient is on the side, remove the spine board and any debris to protect the skin.`,
        },
      ],
    },
    {
      title: `Neurological Examination and ISNCSCI Classification`,
      content: `A careful, documented neurological examination at presentation is the baseline against which every later change is measured, and it determines both the treatment plan and the prognosis. The internationally accepted method is the **International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI)**, published by the American Spinal Injury Association (ASIA). It tests 10 key muscle groups and 28 key sensory points on each side, plus the anorectal examination.`,
      subsections: [
        {
          title: `Key muscles (myotomes)`,
          content: `Each key muscle is graded 0–5 on the Medical Research Council scale (0 no contraction, 1 flicker, 2 movement with gravity eliminated, 3 against gravity, 4 against some resistance, 5 normal).

| Segment | Key muscle action |
|---|---|
| C5 | Elbow flexion (biceps, brachialis) |
| C6 | Wrist extension (extensor carpi radialis) |
| C7 | Elbow extension (triceps) |
| C8 | Finger flexion of the middle finger distal phalanx (flexor digitorum profundus) |
| T1 | Little finger abduction (abductor digiti minimi) |
| L2 | Hip flexion (iliopsoas) |
| L3 | Knee extension (quadriceps) |
| L4 | Ankle dorsiflexion (tibialis anterior) |
| L5 | Great toe extension (extensor hallucis longus) |
| S1 | Ankle plantarflexion (gastrocnemius, soleus) |

Voluntary anal contraction is tested on rectal examination and recorded as present or absent. Remember that the hip flexors are tested lying supine without twisting the spine.`,
        },
        {
          title: `Key sensory points (dermatomes)`,
          content: `Light touch and pin prick are each scored at the 28 key points on both sides as 0 (absent), 1 (altered) or 2 (normal), using the face as the reference. Useful landmarks to remember:

| Segment | Landmark |
|---|---|
| C4 | Top of the acromioclavicular joint |
| C5 | Lateral side of the antecubital fossa |
| C6 | Dorsum of the thumb |
| C7 | Dorsum of the middle finger |
| C8 | Dorsum of the little finger |
| T4 | Nipple line |
| T6 | Xiphisternum |
| T10 | Umbilicus |
| L1 | Inguinal region, upper thigh |
| L3 | Medial femoral condyle |
| L4 | Medial malleolus |
| L5 | Dorsum of the foot at the third metatarsophalangeal joint |
| S1 | Lateral heel |
| S4–S5 | Perianal area |

Deep anal pressure is tested with the examining finger and recorded as present or absent. Sacral sparing, however slight, makes the injury incomplete and transforms the prognosis, so the rectal and perianal examination must never be omitted.`,
        },
        {
          title: `The ASIA Impairment Scale`,
          content: `| Grade | Description |
|---|---|
| A, complete | No sensory or motor function preserved in sacral segments S4–S5 |
| B, sensory incomplete | Sensory but no motor function preserved below the neurological level, including S4–S5, and no motor function more than three levels below the motor level on either side |
| C, motor incomplete | Motor function preserved below the level, with less than half the key muscles below the single neurological level graded 3 or more |
| D, motor incomplete | Motor function preserved below the level, with at least half the key muscles below the single neurological level graded 3 or more |
| E, normal | Sensation and motor function normal in a patient who had prior deficits |

To be graded C or D (motor incomplete) the patient must have either voluntary anal contraction, or sacral sensory sparing together with motor function more than three levels below the motor level on that side. Non-key muscles may be used for this decision when separating AIS B from AIS C.

The older **Frankel grading** (A to E) is similar in concept and is still used in many publications and in some Nigerian centres. A grade must be recorded with the neurological level, for example "C6 AIS B".`,
        },
        {
          title: `Practical points in the examination`,
          content: `- Examine on admission, after any manoeuvre (reduction, transfer, surgery) and at regular intervals, documenting time and examiner.
- Record the sensory and motor levels separately for each side; asymmetry is common.
- The **zone of partial preservation** is recorded mainly in complete injuries: the segments below the level that retain some function (since the 2019 revision it is also recorded on a side with no sacral motor or sensory function).
- Look for **priapism** (a sign of significant, often complete, cord injury from unopposed parasympathetic outflow), diaphragmatic breathing, loss of sweating below the lesion and the bulbocavernosus reflex.
- In the unconscious patient a formal examination is impossible; rely on limb movement to pain, tone, reflexes, anal tone, priapism, paradoxical breathing and unexplained hypotension with bradycardia, and image the spine.
- A deteriorating examination is a surgical emergency: re-image urgently to look for a haematoma, loss of reduction or continuing compression.`,
        },
      ],
    },
    {
      title: `Imaging and Clearance of the Spine`,
      content: `Imaging aims to identify and characterise injuries, and equally to allow safe removal of collars and restrictions from the many patients who have no injury. Unnecessary immobilisation is not harmless: it causes pressure injury, aspiration, raised intracranial pressure, difficult airway management and delayed mobilisation.`,
      subsections: [
        {
          title: `Clinical clearance: NEXUS and the Canadian rule`,
          content: `The **NEXUS low-risk criteria** (Hoffman and colleagues, 2000) allow the cervical spine to be cleared without imaging if all five are present:

1. No posterior midline cervical tenderness.
2. No focal neurological deficit.
3. Normal alertness.
4. No intoxication.
5. No painful distracting injury.

The **Canadian C-spine Rule** (Stiell and colleagues, 2001) applies to alert (GCS 15), stable adults and asks three questions in order:

1. Is there a **high-risk factor** that mandates imaging? Age 65 years or more, a dangerous mechanism (fall from 1 metre or five stairs, axial load to the head, high-speed or rollover crash or ejection, motorised recreational vehicle, bicycle collision), or paraesthesia in the limbs.
2. Is there a **low-risk factor** that allows safe assessment of movement? Simple rear-end collision, sitting position in the emergency department, ambulatory at any time, delayed onset of neck pain, or absence of midline tenderness.
3. Can the patient **actively rotate the neck** 45 degrees to the left and right? If so, no imaging is needed.

In a head-to-head comparison the Canadian rule was more sensitive and specific than NEXUS, but both are valid. The Canadian rule excluded patients under 16 years and NEXUS included few young children, so both are used only with caution in children. Neither applies to patients with a reduced level of consciousness or to those with neurological deficits, all of whom need imaging.`,
        },
        {
          title: `CT, plain radiographs and MRI`,
          content: `**Multidetector CT** is now the first-line investigation for suspected cervical spine injury in adults where it is available, and thoracic and lumbar images can be reformatted from a trauma chest and abdomen scan. CT is more sensitive than plain films, particularly at the craniocervical and cervicothoracic junctions.

**Plain radiographs** remain the workhorse where CT is unavailable. The cervical series is a lateral view that must show the top of T1, an anteroposterior view and an open-mouth odontoid view; a swimmer's view or traction on the arms may be needed to see the C7–T1 junction. Thoracolumbar injuries need anteroposterior and lateral views.

**MRI** shows the cord (oedema, haemorrhage, compression), discs, ligaments, the posterior ligamentous complex and epidural haematoma. It is indicated for a neurological deficit, a deficit that does not match the bony injury, suspected ligamentous injury, SCIWORA, and before closed reduction of a facet dislocation in an obtunded patient or one who cannot cooperate. Cord haemorrhage on MRI carries a poor prognosis. **CT angiography** is indicated when vertebral artery injury is suspected (fractures through the transverse foramen, facet dislocations, upper cervical fractures, unexplained neurological findings).`,
        },
        {
          title: `Reading the lateral cervical film`,
          content: `A systematic ABCS approach avoids missed injuries:

- **Adequacy and alignment**: all seven cervical vertebrae and the top of T1 must be seen. Trace four smooth lines: the anterior vertebral line, the posterior vertebral line (anterior wall of the canal), the spinolaminar line and the tips of the spinous processes. A step of more than about 3.5 mm or angulation of more than 11 degrees between adjacent levels suggests instability.
- **Bones**: check each body, pedicle, lamina and spinous process for fractures, loss of height and the "bow tie" sign of unilateral facet dislocation.
- **Cartilage and joint spaces**: disc spaces, facet joints and the atlanto-dens interval, which should be no more than 3 mm in adults (5 mm in children).
- **Soft tissues**: prevertebral soft tissue swelling (more than about 7 mm at C2 or about 22 mm at C6 in adults) suggests haematoma from an underlying injury.

Unilateral facet dislocation typically produces anterior translation of about a quarter of the vertebral body width; bilateral dislocation produces about half or more and is usually associated with severe cord injury.`,
        },
        {
          title: `The obtunded patient`,
          content: `In an intubated or unconscious adult who cannot be examined, a normal high-quality CT of the cervical spine read by an experienced radiologist has a very high negative predictive value for unstable injury. Practice differs: the Eastern Association for the Surgery of Trauma guideline supports removal of the collar on the basis of a normal CT alone, while other units add MRI before clearance. Whatever local policy, collars should not be left on indefinitely "until the patient wakes up", and the decision and its basis must be documented by a senior clinician.`,
        },
      ],
    },
    {
      title: `Definitive Management of Spinal Cord Injury`,
      content: `Once the patient is resuscitated and the injury characterised, management has two linked goals: to give the cord the best chance of recovery and to make the column stable enough to allow early mobilisation and rehabilitation. Patients with cord injury are best managed in a specialised spinal unit with a multidisciplinary team, and early transfer of suitable patients improves outcomes.`,
      subsections: [
        {
          title: `An algorithm for acute spinal cord injury`,
          content: `1. Resuscitate according to ATLS with spinal motion restriction; treat hypoxia and hypotension.
2. Exclude haemorrhage before attributing hypotension to neurogenic shock.
3. Perform and document a full ISNCSCI examination including the rectal examination.
4. Image the whole spine; CT first, MRI for cord and ligament assessment.
5. Maintain mean arterial pressure at about 85–90 mmHg for the first 5–7 days, using fluids and vasopressors, in an HDU or ICU where possible.
6. Insert a urinary catheter, a nasogastric tube if there is ileus, and start pressure care and stress ulcer and thromboprophylaxis plans.
7. Discuss with the spinal surgeon early: reduce dislocations, decompress continuing cord compression and stabilise unstable injuries, ideally within 24 hours.
8. Begin rehabilitation, chest physiotherapy, bladder and bowel programmes and psychological support from the start.`,
        },
        {
          title: `Blood pressure and oxygenation`,
          content: `The injured cord loses autoregulation, so its perfusion depends directly on systemic pressure. The AANS/CNS guidelines (2013) suggest maintaining a mean arterial pressure of 85–90 mmHg for the first seven days after acute cord injury, and avoiding systolic pressures below 90 mmHg. The evidence is observational, and the AO Spine guideline on haemodynamic management (2024) suggests augmenting the MAP to at least 75–80 mmHg as the lower limit, without exceeding about 90–95 mmHg, for 3–7 days, but avoiding hypotension is universally recommended. Oxygen saturation should be kept normal, and hyperthermia and hyperglycaemia avoided.`,
        },
        {
          title: `Methylprednisolone: a controversy`,
          content: `The National Acute Spinal Cord Injury Studies (NASCIS II and III) reported a modest motor improvement in post hoc analyses when high-dose methylprednisolone (30 mg/kg intravenous bolus over 15 minutes, followed after 45 minutes by an infusion of 5.4 mg/kg per hour for 23 hours) was started within 8 hours of injury. The trials were criticised for their analysis, and steroids increase wound infection, pneumonia, sepsis and gastrointestinal bleeding.

Guidelines differ. The AANS/CNS guideline (2013) recommends **against** methylprednisolone for acute SCI. The AOSpine guideline (2017) suggests that a 24-hour infusion **may be offered** as a treatment option to adults within 8 hours of injury, and recommends against starting it after 8 hours or continuing it for 48 hours. Steroids are not used for penetrating injury, in children younger than those studied (NASCIS excluded patients under 13 years), or in isolated root injury. In examinations, describe the regimen, its evidence, its risks and the conflicting guidance, rather than presenting it as standard care.`,
        },
        {
          title: `Timing of surgery`,
          content: `The STASCIS study (Fehlings and colleagues, 2012) found that patients with cervical cord injury who underwent decompression within 24 hours were more likely to improve by at least two AIS grades than those operated on later. The AOSpine guideline (2017) suggests that early surgery, within 24 hours, be offered to adults with acute SCI regardless of level when it is safe to do so.

Urgent decompression is especially important when the neurology is deteriorating, when there is a facet dislocation with an incomplete injury, and in cauda equina compression. In many Nigerian centres surgery within 24 hours is not achievable because of delays in presentation, imaging, implants and theatre access. Closed reduction and traction can then achieve indirect decompression of dislocations while definitive surgery is arranged.`,
        },
      ],
    },
    {
      title: `Reduction, Operative and Non-operative Treatment`,
      content: `The choice between operative and non-operative treatment depends on stability, the neurological state and whether the canal is compromised, together with the patient's general condition and local resources. Both approaches share the same aims: restore alignment, decompress the neural elements, achieve stability and allow early rehabilitation without causing further harm.`,
      subsections: [
        {
          title: `Closed reduction and skeletal traction`,
          content: `Cervical facet dislocations and some burst fractures can be reduced by skull traction. **Gardner–Wells tongs** are applied just above the pinnae, in line with the external auditory meatus, under local anaesthetic; a halo ring is an alternative. Traction begins with about 5 kg and is increased in small increments (often about 2–5 kg) every 10–20 minutes, with a lateral radiograph or fluoroscopy and a neurological check after each increase, until the facets are perched and then reduced. Traction is stopped at once if the neurology worsens or the disc space over-distracts.

Closed reduction should be done in an awake, cooperative patient who can report new symptoms. Whether MRI should precede it, to look for a disc herniation that might be pushed into the canal, is debated: most authorities perform rapid awake reduction without delay in the cooperative patient with a cord injury, and obtain MRI first in the obtunded patient or before open reduction under anaesthesia.`,
        },
        {
          title: `Operative principles`,
          content: `- **Indications**: unstable injuries (most AOSpine type B and C, SLIC or TLICS 5 or more), continuing cord or root compression with a neurological deficit, deteriorating neurology, irreducible dislocation and, increasingly, to allow early mobilisation and nursing in patients with complete injuries.
- **Approaches**: anterior surgery (discectomy or corpectomy with graft or cage and plating) directly removes compressing disc or retropulsed bone; posterior surgery (lateral mass or pedicle screws and rods) restores the tension band and corrects alignment; some injuries need both.
- **Thoracolumbar burst fractures** with deficit and canal compromise are treated by posterior instrumentation with or without direct or indirect decompression, or by anterior corpectomy and reconstruction.
- **Minimally invasive percutaneous fixation** is useful for selected injuries without neurological deficit, including Chance fractures and some fractures in the polytraumatised patient.
- **Laminectomy alone** without fusion for a traumatic injury is a historical error: it removes the posterior tension band and can increase instability and kyphosis.`,
        },
        {
          title: `Non-operative treatment`,
          content: `Many injuries do well without surgery: stable compression fractures, stable burst fractures without deficit or PLC injury, isolated process fractures, most Jefferson fractures with an intact transverse ligament, type I and III odontoid fractures, and most hangman fractures. Options include a cervical collar, a cervicothoracic orthosis, a halo vest, a thoracolumbosacral orthosis (TLSO) or simply early mobilisation as pain allows with serial upright radiographs to check for progressive collapse.

Where operative fixation is not available or affordable, the traditional regimen of **postural reduction and bed rest** developed at Stoke Mandeville by Guttmann (positioning on pillows or turning frames, with two-hourly turns for 6–12 weeks until the fracture unites) can still achieve stability and good outcomes. It demands excellent nursing, and its main hazards are pressure injury, chest infection, venous thromboembolism and the cost of prolonged admission.`,
        },
        {
          title: `Penetrating spinal injury`,
          content: `Gunshot wounds of the spine usually produce a cord injury with a relatively stable column, because the missile disrupts little of the ligamentous structure. Management principles are:

- Treat associated injuries first: the same bullet has often crossed the abdomen, chest or neck.
- Give antibiotics and tetanus prophylaxis; when the missile has traversed the colon before the spine, broad-spectrum cover is given, although the best duration is debated and recent series support shorter courses than the traditional 7–14 days.
- Do not give methylprednisolone.
- Routine removal of bullets is not indicated. Surgery is reserved for a deteriorating deficit, continuing compression of the cauda equina, cerebrospinal fluid leak, instability (rare) or a bullet in the canal at the cauda equina level, where removal may help recovery.
- A bullet lodged in a disc space or joint may cause lead toxicity in the long term.

Stab wounds may produce Brown-Séquard syndrome; the weapon should be removed in theatre, not in the emergency department, after imaging.`,
        },
      ],
    },
    {
      title: `Specific Injuries of the Cervical and Thoracolumbar Spine`,
      content: `A number of named injuries recur in clinical practice and examinations. Each should be recognised by its mechanism, its radiological appearance, its stability and its usual treatment.`,
      subsections: [
        {
          title: `Upper cervical injuries`,
          content: `| Injury | Mechanism | Key features | Usual treatment |
|---|---|---|---|
| Atlanto-occipital dislocation | High-energy distraction | Often fatal; widened occipitocondylar space | Occipitocervical fusion; never apply traction |
| Jefferson fracture of C1 | Axial load | Burst of the ring; combined lateral mass overhang of more than about 7 mm on the open-mouth view (rule of Spence) suggests transverse ligament rupture | Collar or halo if transverse ligament intact; halo or fusion if ruptured |
| Odontoid type I | Avulsion | Tip of dens, alar ligament; exclude atlanto-occipital injury | Collar |
| Odontoid type II | Flexion or extension | Fracture through the base of the dens; high non-union rate | Halo or fixation; posterior C1–C2 fusion or anterior screw; collar in frail elderly |
| Odontoid type III | Flexion or extension | Extends into the body of C2 | Collar or halo; usually unites |
| Hangman fracture | Hyperextension with distraction | Bilateral pars fracture of C2 (traumatic spondylolisthesis) | Most in collar or halo; severe Levine–Edwards types need fixation |

The odontoid classification is that of Anderson and D'Alonzo. Type II fractures are the commonest cervical fracture in the elderly; in frail patients a collar with acceptance of a stable fibrous union is often wiser than surgery or a halo, which is poorly tolerated and associated with falls and pneumonia.`,
        },
        {
          title: `Subaxial cervical injuries`,
          content: `- **Facet dislocation**: flexion–distraction with rotation. **Unilateral** dislocation causes about 25% anterior translation, a rotational deformity and often a root injury or incomplete cord injury. **Bilateral** dislocation causes about 50% translation and usually a severe cord injury. Treatment is urgent reduction (closed or open) followed by fusion.
- **Teardrop fracture (flexion)**: a triangular fragment from the anteroinferior corner of the body with retrolisthesis of the rest of the body into the canal; highly unstable and often associated with anterior cord syndrome. Distinguish it from the small, stable extension teardrop avulsion.
- **Burst fracture**: axial load with retropulsion; anterior decompression and fusion if there is a deficit.
- **Clay shoveler fracture**: avulsion of the C7 or T1 spinous process; stable.
- **Central cord syndrome without fracture**: hyperextension in the spondylotic neck, described above.`,
        },
        {
          title: `Thoracolumbar injuries`,
          content: `- **Wedge compression fracture**: anterior column failure. With less than about half loss of anterior height, little kyphosis and an intact PLC it is stable and treated by early mobilisation, with or without a brace.
- **Burst fracture**: failure of the anterior and middle columns under axial load, with widening of the interpedicular distance on the AP film and retropulsion on CT. Patients without deficit and with an intact PLC can usually be treated non-operatively; a deficit or PLC injury favours surgery.
- **Chance fracture (flexion–distraction)**: a horizontal split through the posterior elements, pedicles and body, classically from a lap seatbelt. It is associated with hollow viscus and mesenteric injuries in a large proportion of patients; a seatbelt sign across the abdomen should prompt a search for both. Bony Chance fractures may heal in a hyperextension brace, but ligamentous injuries require fixation.
- **Fracture-dislocation**: all three columns fail with translation; usually complete cord injury in the thoracic spine. Fixation allows early mobilisation even when no recovery is expected.
- **Thoracic fractures with sternal fracture**: a combination that destabilises the thoracic cage and may require fixation.`,
        },
        {
          title: `The ankylosed spine`,
          content: `In ankylosing spondylitis and diffuse idiopathic skeletal hyperostosis the spine behaves like a long bone. Trivial falls cause transverse fractures, often through the disc space, that are highly unstable, frequently missed on plain radiographs and associated with epidural haematoma and delayed neurological deterioration. CT of the whole spine, and MRI if in doubt, are needed. The neck must be supported in its pre-injury flexed position; straightening it into a standard collar can displace the fracture and cause tetraplegia. Most such fractures require long-segment fixation.`,
        },
      ],
    },
    {
      title: `Complications and System Care after Spinal Cord Injury`,
      content: `Most deaths after spinal cord injury that occur after the first day are due to preventable complications. Spinal cord injury affects every organ system, and meticulous daily care by nurses, physiotherapists and doctors is as important as any operation. A useful approach is to work through the systems on every ward round.`,
      subsections: [
        {
          title: `Respiratory complications`,
          content: `Respiratory failure, atelectasis and pneumonia are the leading causes of death in the acute phase and remain important throughout life. Paralysis of the intercostal and abdominal muscles reduces vital capacity and abolishes an effective cough, and secretions are increased in the early days. Prevention includes regular measurement of vital capacity, chest physiotherapy, assisted coughing (manual abdominal thrusts timed with the patient's effort), incentive spirometry, regular turning, and early tracheostomy for patients who need prolonged ventilation. Patients with tetraplegia often breathe better lying flat than sitting, because the abdominal contents push the diaphragm into a better position; an abdominal binder helps when they sit up.`,
        },
        {
          title: `Venous thromboembolism`,
          content: `The risk of deep vein thrombosis and pulmonary embolism is among the highest of any patient group, because of paralysis, venous stasis and hypercoagulability. Mechanical prophylaxis with compression devices should start on admission, and pharmacological prophylaxis with low molecular weight heparin (for example enoxaparin 40 mg subcutaneously daily, or 30 mg twice daily in some protocols) should start within 72 hours once bleeding risk allows, continuing for at least 8–12 weeks. Inferior vena cava filters are reserved for patients in whom anticoagulation is contraindicated. Unexplained fever or leg swelling should prompt duplex scanning.`,
        },
        {
          title: `Pressure injuries`,
          content: `Pressure injuries can develop within a few hours on a spinal board or an unturned bed and are among the most important causes of morbidity, prolonged admission and death in spinal patients in Nigeria. Insensate skin, immobility, moisture from incontinence, poor nutrition and anaemia all contribute; the sacrum, ischial tuberosities, greater trochanters, heels and occiput are the usual sites.

Prevention is cheap and effective: remove the patient from the board early, turn every two hours (log roll), use pressure-relieving mattresses where available, keep the skin clean and dry, inspect the skin at every turn, pad bony prominences, optimise nutrition and teach the patient and family pressure relief for life. Established deep ulcers need debridement, control of infection and osteomyelitis, nutritional support, and often reconstruction with myocutaneous or fasciocutaneous flaps by the plastic surgeon.`,
        },
        {
          title: `Neurogenic bladder and bowel`,
          content: `In the acute phase the bladder is atonic and must be drained, initially with an indwelling urethral catheter for fluid balance. Once the patient is stable, **clean intermittent catheterisation** (four to six times daily, aiming for volumes below about 400–500 mL) is the preferred long-term method because it lowers the rates of infection, stones and urethral damage. A suprapubic catheter is an alternative for patients who cannot self-catheterise. Later, upper motor neurone lesions produce a reflex, often high-pressure, bladder with detrusor–sphincter dyssynergia that can damage the upper tracts, so long-term urodynamic and renal surveillance is essential. Urinary infection and renal failure were historically major causes of death.

The bowel is usually atonic early, with paralytic ileus requiring nasogastric decompression. A regular bowel programme (fibre, fluids, stool softeners, suppositories and digital stimulation at a fixed time daily) prevents constipation and faecal impaction, both of which can trigger autonomic dysreflexia. Stress ulcer prophylaxis with a proton pump inhibitor is usual in the acute phase.`,
        },
        {
          title: `Autonomic dysreflexia`,
          content: `Autonomic dysreflexia occurs in patients with lesions at or above about the sixth thoracic segment, usually after spinal shock has resolved. A noxious stimulus below the lesion (most often a distended bladder or blocked catheter, then constipation, a pressure ulcer, an ingrown toenail, tight clothing, labour or a procedure) triggers a massive reflex sympathetic discharge that cannot be modulated from above. The result is sudden severe hypertension, a pounding headache, flushing and sweating above the lesion, nasal congestion and a reflex bradycardia. It can cause seizures, intracranial haemorrhage and death.

Management:
1. Sit the patient upright and lower the legs to reduce blood pressure.
2. Loosen tight clothing and binders.
3. Check the bladder: insert or unblock the catheter.
4. Check the bowel for impaction, using lignocaine gel.
5. If systolic pressure remains above about 150 mmHg, give a rapid-acting antihypertensive such as glyceryl trinitrate (sublingual spray or paste, avoiding it if phosphodiesterase inhibitors have been taken) or nifedipine as advised by local protocols.
6. Look for and treat the cause, and educate the patient and carers.`,
        },
        {
          title: `Other complications`,
          content: `- **Spasticity**: develops after spinal shock; managed with stretching, positioning, baclofen, tizanidine and, in focal problems, botulinum toxin.
- **Contractures**: prevented by daily range-of-motion exercises and splints.
- **Heterotopic ossification**: new bone around large joints, especially the hips, presenting with swelling, warmth and reduced range; it can mimic DVT.
- **Neuropathic pain**: burning pain at or below the level, treated with gabapentin, pregabalin or amitriptyline.
- **Hypercalcaemia and osteoporosis**: immobilisation hypercalcaemia in young men; long-term fragility fractures of the paralysed limbs.
- **Post-traumatic syringomyelia**: a cyst extending from the injury site causing ascending loss of function, pain and sweating, sometimes years later; any new deterioration needs MRI.
- **Depression and suicide**: common and under-recognised; psychological support is an essential part of care.
- **Sexual dysfunction and fertility**: erectile and ejaculatory problems in men are treatable, and women remain fertile.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, the Elderly and Pregnancy`,
      content: `The principles of spinal care are the same in every patient, but anatomy, injury patterns and pitfalls differ considerably in children, older people and pregnant women.`,
      subsections: [
        {
          title: `Children`,
          content: `Spinal injury is less common in children than adults. In young children (under about 8 years) the head is relatively large, the neck muscles weak, the ligaments lax and the facets shallow and horizontal, so the fulcrum of movement is high and injuries concentrate in the upper cervical spine (occiput to C3). Older children have adult patterns.

Pitfalls and principles:
- **SCIWORA**: the elastic paediatric column can deform enough to injure the cord and then spring back, leaving normal plain films and CT. MRI is the investigation of choice, and any child with neurological symptoms after trauma needs it, even if the deficit has resolved.
- **Pseudosubluxation** of C2 on C3 (and C3 on C4) is a common normal finding, seen in up to about two-fifths of children under eight years old; the spinolaminar (Swischuk) line helps distinguish it from true injury.
- **Positioning**: a child's large occiput flexes the neck on a flat board, so a pad under the shoulders and torso, or a board with an occipital recess, is needed for neutral alignment.
- **Radiation**: children are more sensitive to radiation, so clinical assessment, plain radiographs and MRI are used more selectively than routine CT; paediatric decision tools such as the PECARN cervical spine rule are now being introduced.
- Children have a better capacity for neurological recovery but may develop progressive scoliosis as they grow after a cord injury.`,
        },
        {
          title: `The elderly`,
          content: `Older people now form a growing proportion of spinal injuries worldwide, and falls from standing height are the commonest cause. Degenerative and osteoporotic spines fracture with minor force: type II odontoid fractures, central cord syndrome without fracture and fractures of the ankylosed spine are typical. Age 65 or over is a high-risk factor in the Canadian C-spine Rule, and a low threshold for CT is appropriate.

Outcomes are poorer because of comorbidity, frailty, pneumonia, delirium and pressure injury. Collars cause pressure sores and dysphagia, and halo vests are poorly tolerated. Treatment decisions must weigh the burden of surgery against the burden of prolonged immobilisation, and early mobilisation, nutrition, delirium prevention and a geriatric review all matter.`,
        },
        {
          title: `Pregnancy`,
          content: `In a pregnant trauma patient the fetus is best protected by resuscitating the mother. From about 20 weeks the gravid uterus compresses the inferior vena cava when she lies supine, so a woman on a spinal board should be tilted 15–30 degrees to the left as a unit (with the board), or the uterus displaced manually to the left, while spinal alignment is maintained. Necessary imaging, including CT, should not be withheld because of pregnancy; the dose to the fetus from cervical spine CT is very small, and abdominal shielding and MRI can be used where appropriate.

Neurogenic shock and fetal distress may coexist, and fetal monitoring should be started in viable pregnancies. Women who become pregnant after spinal cord injury need specialist antenatal care: labour may be painless and unrecognised in high lesions, and autonomic dysreflexia during labour is a dangerous complication best prevented with early epidural anaesthesia. Urinary infection, pressure injury and thromboembolism risks are all increased.`,
        },
      ],
    },
    {
      title: `Rehabilitation, Prognosis and Practice in Resource-Limited Settings`,
      content: `Rehabilitation starts on the day of injury and continues for life. The aim is to help the person achieve the greatest possible independence, return to the community and to work, and avoid the long-term complications that still shorten life expectancy. It requires a team: spinal surgeon, rehabilitation physician, nurses, physiotherapists, occupational therapists, psychologists, social workers, urologists, plastic surgeons, and most of all the patient and family.`,
      subsections: [
        {
          title: `Expected function by level of complete injury`,
          content: `The following are typical goals for a complete injury in a motivated adult with good rehabilitation; incomplete injuries usually do better.

| Level | Key preserved function | Typical functional goal |
|---|---|---|
| C1–C3 | Neck movement only | Ventilator dependence; electric wheelchair with head, chin or breath control |
| C4 | Diaphragm, shoulder shrug | May breathe unaided; electric wheelchair; dependent for care |
| C5 | Shoulder abduction, elbow flexion | Electric wheelchair, feeding with splints; dependent for transfers |
| C6 | Wrist extension (tenodesis grip) | Manual wheelchair on level ground, some self-care, may drive adapted car |
| C7 | Elbow extension | Independent transfers and most self-care from a wheelchair |
| C8–T1 | Hand function | Independent wheelchair life |
| T2–T12 | Trunk control increasing with level | Independent wheelchair; standing with orthoses for exercise |
| L1–L2 | Hip flexion | Limited walking with long-leg orthoses and crutches |
| L3–L5 | Knee extension, ankle dorsiflexion | Community walking with short orthoses and aids |`,
        },
        {
          title: `Prognosis`,
          content: `The most important predictor of neurological recovery is the completeness of the injury on a reliable examination after the first few days. Patients who remain AIS A at 72 hours have only a small chance of converting to a functional motor-incomplete injury, and recovery is usually limited to a segment or two around the level. Patients who are AIS B, particularly those with preserved pin-prick sensation in the sacral segments, have a better chance of recovering useful motor function, and the majority of AIS C and D patients regain the ability to walk. Most recovery occurs in the first 6–12 months.

Other adverse prognostic factors include older age, a high cervical level, cord haemorrhage on MRI and long lesion length. Life expectancy after SCI remains below normal, with respiratory infection, sepsis from pressure injuries and the urinary tract, cardiovascular disease and suicide among the leading causes of death. In low-resource settings, mortality in the first year after discharge is substantially higher than in high-income countries, mostly from preventable complications.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Most of what improves outcome is simple and affordable:

- **Teach first responders and communities** to handle spinal patients as a unit and to avoid traditional bone setters.
- **Treat hypoxia and hypotension**; oxygen, fluids and a vasopressor infusion are widely available.
- **Use plain radiographs well**: adequate lateral views to T1, swimmer's views and open-mouth views, interpreted systematically, will detect most significant injuries when CT is unavailable.
- **Use skull traction** with Gardner–Wells tongs (or improvised tongs) to reduce cervical dislocations when surgery is delayed or unavailable.
- **Choose non-operative treatment wisely** for stable injuries and, where fixation is impossible, use postural reduction with meticulous nursing.
- **Prioritise pressure care**: two-hourly turning, home-made pressure-relieving cushions and family training prevent the commonest cause of late death.
- **Teach clean intermittent catheterisation** to patients and relatives before discharge, with reusable catheters if necessary.
- **Plan discharge early**: home adaptations, wheelchair access, community health workers and follow-up for skin and urinary problems.
- **Refer appropriately**: patients with incomplete injuries and continuing compression, deteriorating neurology or unstable fractures should be discussed promptly with a spinal surgical centre.

Advocacy also matters: national trauma systems, a spinal cord injury registry, insurance cover for implants and rehabilitation, and accessible public buildings would change outcomes more than any single operation.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Every trauma patient with a significant mechanism, altered consciousness, spinal pain or a neurological deficit should be treated with spinal motion restriction until an unstable injury is excluded.`,
    `Spinal shock is the temporary loss of reflexes below a cord lesion; neurogenic shock is hypotension with bradycardia from loss of sympathetic tone. The two are different and may coexist.`,
    `Hypotension in a trauma patient is haemorrhage until proved otherwise, even when a cord injury is present, because neurogenic shock can mask bleeding.`,
    `Secondary cord injury is worsened by hypotension, hypoxia, hyperthermia and repeated movement; a mean arterial pressure of about 85–90 mmHg for the first week is commonly recommended.`,
    `The ISNCSCI examination with an ASIA Impairment Scale grade is the standard neurological assessment; sacral sparing on rectal and perianal examination defines an incomplete injury.`,
    `Central cord syndrome (arms worse than legs) is the commonest incomplete syndrome and typically follows hyperextension in an elderly spondylotic neck; anterior cord syndrome has the worst prognosis and Brown-Séquard the best.`,
    `NEXUS and the Canadian C-spine Rule identify patients who do not need imaging; CT is the first-line imaging in adults, and MRI assesses the cord, discs and ligaments.`,
    `Stability depends on the bony injury, the posterior ligamentous complex and the neurology; TLICS and SLIC scores of 5 or more generally indicate surgery.`,
    `Early decompression (within 24 hours) is associated with better neurological recovery in cervical cord injury; methylprednisolone remains controversial and guidelines disagree.`,
    `Complications, not the injury itself, cause most late deaths: pneumonia, venous thromboembolism, pressure injury, urinary sepsis and autonomic dysreflexia must be actively prevented.`,
    `Roughly one in ten to one in five patients with a spinal fracture has a second, often non-contiguous, spinal fracture, so the whole spine must be imaged once one is found.`,
    `Children are prone to upper cervical injury and SCIWORA, the elderly to odontoid and ankylosed spine fractures, and pregnant women need left lateral tilt on the board.`,
  ],

  examTips: [
    `When asked about the management of acute spinal cord injury, structure the answer as pre-hospital care, primary survey with spinal modifications, neurological assessment, imaging, definitive care of cord and column, prevention of complications and rehabilitation.`,
    `Be ready to draw and explain the cross-section of the cord with the three long tracts and their crossing points, and use it to derive the central, anterior, Brown-Séquard and posterior cord syndromes.`,
    `Always distinguish spinal shock from neurogenic shock clearly, give the bulbocavernosus reflex as the marker of the end of spinal shock, and tabulate neurogenic against hypovolaemic shock.`,
    `When discussing methylprednisolone, give the NASCIS regimen, the criticisms, the complications and the different recommendations of the AANS/CNS (2013) and AOSpine (2017) guidelines; examiners reward balance.`,
    `Know the key muscles for C5 to T1 and L2 to S1 and the key dermatomes (C6 thumb, T4 nipple, T10 umbilicus, S4–S5 perianal), and be able to grade a case using the ASIA Impairment Scale.`,
    `For a short note on autonomic dysreflexia, state the level (T6 and above), the triggers, the features and a step-wise management beginning with sitting the patient up and checking the bladder.`,
    `In viva questions on a lateral cervical radiograph, begin with adequacy (C7–T1 visible) and use a systematic ABCS approach before naming the injury.`,
  ],

  clinicalPearls: [
    `A trauma patient who is hypotensive with a slow pulse and warm feet may have neurogenic shock, but scan the abdomen and chest anyway: the cord injury removes abdominal pain and tenderness.`,
    `Paradoxical abdominal breathing and priapism in an unconscious trauma patient strongly suggest a cervical cord injury.`,
    `Never declare an injury complete without examining perianal sensation, deep anal pressure and voluntary anal contraction; a flicker of sacral sparing changes the prognosis.`,
    `An elderly patient with weak, burning hands after a fall onto the face, but who can walk, has central cord syndrome until proved otherwise, even with a normal radiograph.`,
    `Patients with ankylosing spondylitis must be immobilised in their usual flexed posture; straightening the neck into a standard collar can cause tetraplegia.`,
    `A tetraplegic patient who suddenly complains of a severe headache with a very high blood pressure has autonomic dysreflexia: sit him up and check the catheter before reaching for drugs.`,
    `A rising neurological level in the first days after a cervical injury is usually cord oedema; watch the vital capacity closely and intubate electively before the patient tires.`,
    `A seatbelt bruise across the abdomen with back pain means a Chance fracture and a hollow viscus injury should both be sought.`,
  ],

  commonMistakes: [
    `Attributing hypotension to neurogenic shock without excluding haemorrhage, or giving large volumes of crystalloid to a patient with pure neurogenic shock and causing pulmonary oedema.`,
    `Leaving patients on hard spine boards for hours in the emergency room or during transfer, producing pressure injuries that can take months to heal.`,
    `Omitting the rectal and perianal examination and so misclassifying an incomplete injury as complete.`,
    `Accepting an inadequate lateral cervical radiograph that does not show the C7–T1 junction, and missing a lower cervical fracture-dislocation.`,
    `Imaging only the symptomatic region and missing a second, non-contiguous spinal fracture.`,
    `Performing laminectomy alone for a traumatic injury, which removes the posterior tension band and worsens instability.`,
    `Neglecting the bladder in the acute phase; overdistension damages the detrusor and is a common trigger of autonomic dysreflexia.`,
    `Using suxamethonium for intubation several days after a cord injury, risking life-threatening hyperkalaemia.`,
  ],

  references: [
    `O’Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. (Chapters on trauma to the spine and spinal cord.)`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `American Spinal Injury Association. International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI). Revised 2019. Richmond, VA: ASIA; 2019.`,
    `Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. N Engl J Med. 2000;343(2):94–99.`,
    `Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848.`,
    `Walters BC, Hadley MN, Hurlbert RJ, et al. Guidelines for the management of acute cervical spine and spinal cord injuries: 2013 update. Neurosurgery. 2013;60(Suppl 1):82–91.`,
    `Fehlings MG, Tetreault LA, Wilson JR, et al. A clinical practice guideline for the management of acute spinal cord injury: introduction, rationale, and scope. Global Spine J. 2017;7(3 Suppl):84S–94S.`,
    `Fehlings MG, Vaccaro A, Wilson JR, et al. Early versus delayed decompression for traumatic cervical spinal cord injury: results of the Surgical Timing in Acute Spinal Cord Injury Study (STASCIS). PLoS One. 2012;7(2):e32037.`,
    `Bracken MB, Shepard MJ, Collins WF, et al. A randomized, controlled trial of methylprednisolone or naloxone in the treatment of acute spinal-cord injury. N Engl J Med. 1990;322(20):1405–1411.`,
    `Denis F. The three column spine and its significance in the classification of acute thoracolumbar spinal injuries. Spine. 1983;8(8):817–831.`,
    `Vaccaro AR, Lehman RA, Hurlbert RJ, et al. A new classification of thoracolumbar injuries: the importance of injury morphology, the integrity of the posterior ligamentous complex, and neurologic status. Spine. 2005;30(20):2325–2333.`,
    `Vaccaro AR, Oner C, Kepler CK, et al. AOSpine thoracolumbar spine injury classification system: fracture description, neurological status, and key modifiers. Spine. 2013;38(23):2028–2037.`,
    `Vaccaro AR, Hulbert RJ, Patel AA, et al. The subaxial cervical spine injury classification system: a novel approach to recognize the importance of morphology, neurology, and integrity of the disco-ligamentous complex. Spine. 2007;32(21):2365–2374.`,
    `Anderson LD, D’Alonzo RT. Fractures of the odontoid process of the axis. J Bone Joint Surg Am. 1974;56(8):1663–1674.`,
    `Kwon BK, Tetreault LA, Martin AR, et al. A clinical practice guideline for the management of patients with acute spinal cord injury: recommendations on hemodynamic management. Global Spine J. 2024;14(3 Suppl).`,
    `Solomon L, Warwick D, Nayagam S (eds). Apley and Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2017. (Chapter on injuries of the spine.)`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old commercial motorcyclist is brought in after a collision. He is alert, complains of neck pain and cannot move his legs. Pulse 52/min, blood pressure 80/45 mmHg, warm dry feet, and his abdomen is soft and non-tender. FAST is not yet done. What is the most appropriate immediate step?`,
      options: [
        `Start a noradrenaline infusion and attribute the hypotension to neurogenic shock`,
        `Give a fluid bolus and perform FAST and chest and pelvic radiographs to exclude haemorrhage`,
        `Give methylprednisolone 30 mg/kg intravenously before any other treatment`,
        `Send him for urgent MRI of the cervical spine`,
        `Give atropine 3 mg intravenously and observe the response`,
      ],
      correctAnswer: 1,
      explanation: `The picture suggests neurogenic shock, but hypotension in trauma is haemorrhage until proved otherwise, and a cord injury abolishes abdominal pain and tenderness. A modest fluid bolus with FAST and chest and pelvic films is the correct immediate step. Vasopressors are added once bleeding is excluded or controlled. Methylprednisolone is controversial and never a resuscitation priority. MRI in an unstable patient is unsafe. Atropine is used for symptomatic bradycardia in smaller doses and does not exclude bleeding.`,
    },
    {
      id: 'q2',
      question: `A 72-year-old man trips and strikes his forehead on a step. He walks into the emergency room with burning pain and marked weakness of both hands, while his leg power is nearly normal. Radiographs show cervical spondylosis without fracture. What is the most likely diagnosis?`,
      options: [
        `Anterior cord syndrome`,
        `Brown-Séquard syndrome`,
        `Posterior cord syndrome`,
        `Central cord syndrome`,
        `Bilateral brachial plexus injury`,
      ],
      correctAnswer: 3,
      explanation: `Central cord syndrome follows hyperextension of a spondylotic neck, pinching the cord between osteophytes and buckled ligamentum flavum, often without fracture. Central grey matter and the medial (arm) corticospinal fibres are most affected, so the arms and hands are weaker than the legs. Anterior cord syndrome causes paralysis of all limbs below the lesion with dorsal column sparing. Brown-Séquard is asymmetric. Posterior cord syndrome affects proprioception, not power. Bilateral brachial plexus injury after a minor fall is implausible.`,
    },
    {
      id: 'q3',
      question: `A 25-year-old man is stabbed in the back. He has weakness of the right leg and loss of proprioception in the right foot, with loss of pain and temperature sensation in the left leg. Which part of the cord has been injured?`,
      options: [
        `Right hemicord`,
        `Left hemicord`,
        `Anterior two-thirds of the cord`,
        `Dorsal columns bilaterally`,
        `Central grey matter`,
      ],
      correctAnswer: 0,
      explanation: `This is Brown-Séquard syndrome. Corticospinal and dorsal column fibres have already crossed in the medulla, so a right hemicord lesion causes right-sided weakness and proprioceptive loss. Spinothalamic fibres cross within a segment or two of entry, so pain and temperature are lost on the left. A left hemicord lesion would reverse the sides. Anterior cord injury spares proprioception bilaterally. A dorsal column lesion spares power. A central lesion affects the arms first and is not lateralised in this way.`,
    },
    {
      id: 'q4',
      question: `A 30-year-old woman fell from a palm tree. She has no movement or sensation below the T10 dermatome, but deep anal pressure is felt and pin prick is perceived around the anus. Voluntary anal contraction is absent. What is her ASIA Impairment Scale grade?`,
      options: [
        `AIS A`,
        `AIS C`,
        `AIS D`,
        `AIS E`,
        `AIS B`,
      ],
      correctAnswer: 4,
      explanation: `Sacral sensory sparing (deep anal pressure and perianal pin prick) makes the injury incomplete, so it is not AIS A. With no motor function below the level, including absent voluntary anal contraction, it is sensory incomplete, AIS B. AIS C and D require motor function below the level. AIS E is normal function. Preserved pin-prick sensation in the sacral segments is a favourable sign, as such patients have a better chance of motor recovery than those with light touch alone.`,
    },
    {
      id: 'q5',
      question: `A 19-year-old is admitted with a C5 complete tetraplegia. Twelve hours later he becomes restless; respiratory rate is 32/min, his abdomen moves outwards while his chest sinks on inspiration, and his vital capacity has fallen from 1.8 L to 0.9 L. What is the most appropriate management?`,
      options: [
        `Increase oxygen by face mask and reassess in four hours`,
        `Sit him upright at 90 degrees to improve diaphragmatic excursion`,
        `Perform early controlled intubation and ventilation`,
        `Give intravenous furosemide for presumed pulmonary oedema`,
        `Arrange urgent posterior cervical fixation before addressing breathing`,
      ],
      correctAnswer: 2,
      explanation: `Paradoxical breathing and a vital capacity that has halved to below about 15 mL/kg indicate impending respiratory failure, probably from ascending cord oedema and fatigue. Controlled early intubation, with in-line stabilisation and atropine available, is safer than emergency intubation after collapse. Oxygen alone masks hypoventilation. Tetraplegic patients often breathe worse sitting upright, as the diaphragm loses abdominal support. Furosemide treats a problem not suggested here. Surgery does not take priority over a failing airway and breathing.`,
    },
    {
      id: 'q6',
      question: `An alert 35-year-old woman (GCS 15) was in a low-speed rear-end collision. She walked at the scene, is now sitting up in the emergency room, developed mild neck ache an hour later, has no midline tenderness, no neurological symptoms and can rotate her neck 45 degrees to both sides. What is the best course of action?`,
      options: [
        `Clear the cervical spine clinically without imaging`,
        `Request a three-view cervical spine radiograph series`,
        `Request CT of the cervical spine`,
        `Request MRI of the cervical spine`,
        `Keep her in a collar for two weeks and review in clinic`,
      ],
      correctAnswer: 0,
      explanation: `She has no high-risk factor under the Canadian C-spine Rule (under 65, no dangerous mechanism, no paraesthesia), has low-risk factors (simple rear-end collision, ambulatory, sitting, delayed onset of pain) and can actively rotate 45 degrees each way, so no imaging is needed. She also satisfies all five NEXUS criteria. Radiographs, CT and MRI add radiation, cost and delay with negligible yield. An unnecessary collar causes stiffness and discomfort and is not indicated.`,
    },
    {
      id: 'q7',
      question: `A 45-year-old man with a T4 complete paraplegia of three months' duration develops a pounding headache, sweating and flushing of the face. Blood pressure is 210/110 mmHg and pulse 50/min. What is the first action?`,
      options: [
        `Give intravenous labetalol immediately`,
        `Lay him flat and elevate the legs`,
        `Sit him upright and check his urinary catheter for blockage`,
        `Request urgent CT of the head`,
        `Give sublingual nifedipine and wait for the blood pressure to settle`,
      ],
      correctAnswer: 2,
      explanation: `This is autonomic dysreflexia, which occurs with lesions at or above T6. The first steps are to sit the patient up (lowering blood pressure by postural pooling), loosen clothing and look for the trigger, most often a distended bladder or blocked catheter, then the bowel. Drugs such as nitrates or nifedipine are used only if pressure remains high after the cause is sought. Lying him flat with raised legs worsens hypertension. Head CT delays treatment of a reversible cause.`,
    },
    {
      id: 'q8',
      question: `A 23-year-old car passenger wearing only a lap belt has a transverse bruise across the lower abdomen and back pain. CT shows a horizontal fracture through the spinous process, laminae, pedicles and body of L1. Which associated injury must be actively sought?`,
      options: [
        `Aortic dissection`,
        `Calcaneal fracture`,
        `Bladder rupture`,
        `Splenic laceration`,
        `Small bowel or mesenteric injury`,
      ],
      correctAnswer: 4,
      explanation: `This is a Chance (flexion–distraction) fracture caused by a lap belt acting as the fulcrum. The same mechanism compresses and tears the small bowel and mesentery, which are injured in a large proportion of such patients and are easily missed on early CT. Calcaneal fractures go with axial load injuries from falls, as do burst fractures. Aortic and splenic injuries can occur in any major crash but are not the characteristic association. Bladder rupture is linked to pelvic fractures.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old builder fell 4 metres onto his feet. He has a burst fracture of L1 with 30% canal compromise, an intact posterior ligamentous complex on MRI and a normal neurological examination. What is the most appropriate management?`,
      options: [
        `Urgent posterior decompression and instrumented fusion`,
        `Early mobilisation as pain allows, with or without a brace, and serial upright radiographs`,
        `Strict bed rest for 12 weeks on a turning frame`,
        `Laminectomy alone to decompress the canal`,
        `Anterior corpectomy and cage reconstruction within 24 hours`,
      ],
      correctAnswer: 1,
      explanation: `A burst fracture without neurological deficit and with an intact posterior ligamentous complex scores 2 on TLICS and is usually stable, so non-operative treatment with early mobilisation and follow-up radiographs is appropriate; trials show outcomes comparable to surgery. Canal compromise alone without deficit is not an indication for decompression. Prolonged bed rest invites complications. Laminectomy alone destabilises the spine. Anterior corpectomy is reserved for deficit or severe deformity.`,
    },
    {
      id: 'q10',
      question: `A 34-year-old man sustained a cervical cord injury two hours ago and is assessed in a well-equipped trauma centre. The neurosurgeon mentions methylprednisolone. Which statement best reflects current evidence and guidance?`,
      options: [
        `It is standard care for all spinal injuries and should be given for 48 hours`,
        `It is indicated for gunshot wounds of the spine to reduce cord oedema`,
        `It improves recovery when started at any time within the first week`,
        `Guidelines disagree; it may be considered as a 24-hour infusion if started within 8 hours, but carries infective and bleeding risks`,
        `It is recommended at 30 mg/kg as a single dose only, without an infusion`,
      ],
      correctAnswer: 3,
      explanation: `The NASCIS trials suggested modest benefit when methylprednisolone was started within 8 hours, but the analysis was criticised and steroids increase infection, sepsis and gastrointestinal bleeding. The AANS/CNS guideline (2013) recommends against it; AOSpine (2017) suggests a 24-hour infusion may be offered within 8 hours. It is not standard care, the 48-hour regimen is advised against, it is not used for penetrating injury, and late or single-bolus use has no supporting evidence.`,
    },
    {
      id: 'q11',
      question: `A 26-year-old man has a bilateral C5–C6 facet dislocation with an incomplete cord injury (AIS C). He is awake, cooperative and haemodynamically stable. Surgery cannot be performed for 48 hours because implants must be purchased. What is the best interim management?`,
      options: [
        `Keep him in a hard collar and await surgery`,
        `Apply a halo vest and mobilise him`,
        `Perform awake closed reduction with Gardner–Wells tong traction and serial radiographs and neurological checks`,
        `Manipulate the neck under general anaesthesia without imaging`,
        `Give methylprednisolone for 48 hours and avoid traction`,
      ],
      correctAnswer: 2,
      explanation: `A dislocation with an incomplete cord injury needs prompt realignment to decompress the cord. Awake closed reduction with tong traction, increasing weight gradually with a lateral film and neurological examination after each increment, is effective and allows the cooperative patient to report deterioration. A collar does not reduce the dislocation. A halo vest does not reduce it and mobilisation is unsafe. Manipulation under anaesthesia removes the neurological monitor. Steroids for 48 hours are advised against and do not relieve compression.`,
    },
    {
      id: 'q12',
      question: `A 4-year-old child is brought in after being struck by a car. She has weakness of all four limbs that improves over two hours. Cervical radiographs and CT are normal apart from slight anterior displacement of C2 on C3 with a normal spinolaminar line. What is the most appropriate next investigation?`,
      options: [
        `MRI of the cervical spine`,
        `Flexion–extension radiographs in the emergency room`,
        `Repeat CT in 24 hours`,
        `Nerve conduction studies`,
        `No further investigation as the deficit is resolving`,
      ],
      correctAnswer: 0,
      explanation: `Transient or persisting deficit with normal radiographs and CT in a child is SCIWORA until proved otherwise, and MRI is the investigation of choice to show cord or ligamentous injury. The C2–C3 displacement with a normal spinolaminar line is physiological pseudosubluxation. Flexion–extension views in an acutely injured child with neurology are dangerous and rarely informative. Repeat CT adds radiation without assessing the cord. Nerve conduction studies are irrelevant. Resolving symptoms do not exclude cord injury or recurrence.`,
    },
    {
      id: 'q13',
      question: `A 68-year-old man with long-standing ankylosing spondylitis falls from a chair and complains of neck pain. His neck is held in its usual flexed posture and plain radiographs are difficult to interpret. What is the most appropriate management?`,
      options: [
        `Apply a standard hard collar after gently straightening the neck`,
        `Discharge with analgesia as the fall was low-energy`,
        `Obtain flexion–extension radiographs to assess stability`,
        `Support the neck in its usual flexed position and obtain CT of the whole spine`,
        `Apply skull traction in neutral alignment immediately`,
      ],
      correctAnswer: 3,
      explanation: `The ankylosed spine behaves like a long bone: trivial falls cause unstable, often missed fractures with a risk of epidural haematoma and delayed deterioration. The neck must be supported in its pre-injury flexed posture, and CT of the whole spine, with MRI if doubt remains, is needed. Straightening the neck into a standard collar, or applying traction in neutral, can displace the fracture and cause tetraplegia. A low-energy mechanism is no reassurance here. Flexion–extension views are dangerous.`,
    },
    {
      id: 'q14',
      question: `A trauma patient with an acute C6 cord injury is intubated on the fifth day after injury for pneumonia. The anaesthetist plans rapid sequence induction. Which drug is most likely to cause a dangerous complication?`,
      options: [
        `Rocuronium`,
        `Suxamethonium`,
        `Ketamine`,
        `Fentanyl`,
        `Atropine`,
      ],
      correctAnswer: 1,
      explanation: `From about 72 hours after denervating injury, muscle develops extrajunctional acetylcholine receptors, and suxamethonium can cause a massive potassium release with cardiac arrest. It is safe only in the first 48–72 hours. Rocuronium is a suitable non-depolarising alternative. Ketamine and fentanyl are acceptable induction agents with care to avoid hypotension. Atropine is protective in high cord injuries, preventing the severe bradycardia or asystole that laryngoscopy and suction can provoke.`,
    },
    {
      id: 'q15',
      question: `A 22-year-old has a complete T6 paraplegia from a fall. On the third day, his reflexes are absent in the legs and the bulbocavernosus reflex cannot be elicited. Which statement is most accurate?`,
      options: [
        `The areflexia proves the injury is a cauda equina lesion`,
        `He is in neurogenic shock and needs vasopressors`,
        `The absent reflexes indicate that the injury will recover fully`,
        `Spasticity will never develop because the lesion is complete`,
        `He is still in spinal shock, which ends when the bulbocavernosus reflex returns`,
      ],
      correctAnswer: 4,
      explanation: `Spinal shock is a temporary loss of all reflex activity below a cord lesion. Its end is classically marked by return of the bulbocavernosus reflex, after which the upper motor neurone pattern of hyperreflexia and spasticity emerges. A T6 injury is a cord injury, not a cauda equina lesion. Neurogenic shock is a haemodynamic state, not defined by reflexes. Areflexia does not predict recovery, and spasticity typically develops after complete cord injuries once spinal shock resolves.`,
    },
    {
      id: 'q16',
      question: `A patient's lateral cervical radiograph shows C1 to C6 clearly; the C7–T1 junction is obscured by the shoulders. He has neck tenderness after a fall from a lorry and CT is not available. What is the most appropriate next step?`,
      options: [
        `Accept the film, as most cervical injuries are above C6`,
        `Remove the collar and examine the range of movement`,
        `Request flexion–extension views`,
        `Obtain a swimmer's view or a repeat lateral film with traction on the arms`,
        `Request an MRI of the lumbar spine`,
      ],
      correctAnswer: 3,
      explanation: `A lateral cervical radiograph is inadequate unless it shows the top of T1, because the cervicothoracic junction is a common site of missed fracture-dislocation. A swimmer's view, or a lateral film with gentle downward traction on the arms, usually shows the junction; CT is used if this fails. Accepting the film risks a missed injury. Removing the collar or obtaining flexion–extension views in a tender, unimaged spine is unsafe. Lumbar MRI does not answer the question.`,
    },
    {
      id: 'q17',
      question: `A 30-year-old man with a new T8 complete paraplegia is managed non-operatively in a hospital without a pressure-relieving mattress. Which single measure is most important to prevent the commonest cause of serious complications in this setting?`,
      options: [
        `Two-hourly log-roll turning with regular skin inspection`,
        `Daily prophylactic oral antibiotics`,
        `Keeping him on the spine board until the fracture unites`,
        `Daily urinary catheter changes`,
        `Intravenous albumin infusions`,
      ],
      correctAnswer: 0,
      explanation: `Pressure injuries develop within hours on insensate skin and are a leading cause of morbidity and late death in spinal patients in low-resource settings. Two-hourly turning with skin inspection, padding and moisture control is the cornerstone of prevention and needs no equipment. Prophylactic antibiotics breed resistance and do not prevent ulcers. Spine boards cause pressure injury and must be removed early. Daily catheter changes increase urethral trauma and infection. Albumin does not prevent pressure injury; overall nutrition matters.`,
    },
    {
      id: 'q18',
      question: `A 29-year-old man has a gunshot wound that entered the left flank, perforated the descending colon and lodged in the T12 vertebral body. He has a complete paraplegia. The spine is stable on CT. Which management of the spinal injury is most appropriate?`,
      options: [
        `High-dose methylprednisolone within 8 hours`,
        `Immediate laminectomy to remove the bullet`,
        `Rigid thoracolumbar brace for 12 weeks before any laparotomy`,
        `Routine surgical removal of the bullet to prevent lead toxicity`,
        `Laparotomy for the colon injury, broad-spectrum antibiotics, and non-operative care of the spinal injury`,
      ],
      correctAnswer: 4,
      explanation: `Gunshot injuries usually leave the column stable. The colon injury takes priority, and transcolonic missiles need broad-spectrum antibiotic cover to reduce spinal infection. Spinal surgery is reserved for deteriorating neurology, cauda equina compression, cerebrospinal fluid leak or instability, none of which applies. Steroids are not used in penetrating spinal injury. Laminectomy alone for bullet removal does not improve a complete cord injury and may destabilise the spine. Delaying laparotomy for bracing is wrong.`,
    },
    {
      id: 'q19',
      question: `A 24-year-old woman at 32 weeks' gestation is brought in on a spine board after a car crash. She is alert, complains of neck pain and her blood pressure is 85/50 mmHg while supine. What is the most appropriate immediate measure?`,
      options: [
        `Remove her from the board and sit her upright`,
        `Arrange emergency caesarean section`,
        `Tilt the board 15–30 degrees to the left or displace the uterus manually while maintaining spinal alignment`,
        `Avoid all radiographic imaging until after delivery`,
        `Start a phenylephrine infusion while keeping her supine`,
      ],
      correctAnswer: 2,
      explanation: `After about 20 weeks the gravid uterus compresses the inferior vena cava in the supine position, causing hypotension. Tilting the whole board to the left, or manual displacement of the uterus, restores venous return while protecting the spine. Sitting her up is unsafe before spinal assessment. Caesarean section is not the first resuscitative step in a viable, unarrested mother. Necessary imaging must not be withheld. Vasopressors without relieving caval compression treat the wrong problem.`,
    },
    {
      id: 'q20',
      question: `A 31-year-old man with a T12 fracture-dislocation has saddle anaesthesia, absent bulbocavernosus and anal reflexes, urinary retention and relatively preserved leg power. Which structure is most likely injured?`,
      options: [
        `The central cervical cord`,
        `The conus medullaris`,
        `The anterior spinal artery territory in the mid-thoracic cord`,
        `The lumbar plexus within the psoas`,
        `A single L5 nerve root`,
      ],
      correctAnswer: 1,
      explanation: `The conus medullaris, containing the sacral cord segments, lies at about the T12 to L1 vertebral level. A conus lesion causes early, symmetrical bladder, bowel and sexual dysfunction with saddle anaesthesia and loss of sacral reflexes, while the legs can be relatively spared. Central cord injury affects the arms. Mid-thoracic anterior spinal artery ischaemia causes leg paralysis with dissociated sensory loss. A lumbar plexus lesion spares the sacral segments, and a single L5 root does not cause sphincter failure.`,
    },
    {
      id: 'q21',
      question: `A 60-year-old man has a displaced fracture through the base of the odontoid process after a fall. Which description best fits this injury?`,
      options: [
        `Anderson and D'Alonzo type I; usually treated in a soft collar`,
        `Anderson and D'Alonzo type III; high risk of non-union`,
        `Hangman fracture; bilateral pars fracture of C2`,
        `Jefferson fracture; burst of the atlas ring`,
        `Anderson and D'Alonzo type II; high risk of non-union, often needing fixation in fit patients`,
      ],
      correctAnswer: 4,
      explanation: `A fracture through the base of the dens, at its junction with the body of C2, is type II. Its limited blood supply and small contact area give a high non-union rate, especially when displaced and in older patients, so fixation is often advised in fit patients, while a collar may be accepted in the frail. Type I is a tip avulsion. Type III extends into the C2 body and usually unites. Hangman and Jefferson fractures involve the C2 pars and the C1 ring respectively.`,
    },
    {
      id: 'q22',
      question: `On the sixth day after a C7 complete cord injury, a 33-year-old man has a swollen, warm left calf. Pharmacological thromboprophylaxis has not been started because of a scalp laceration that has now stopped bleeding. What is the most appropriate approach?`,
      options: [
        `Reassure him; leg swelling is expected after paralysis`,
        `Request duplex ultrasound and, if DVT is confirmed, start therapeutic anticoagulation`,
        `Insert an inferior vena cava filter routinely without imaging`,
        `Start aspirin 75 mg daily as sole treatment`,
        `Elevate the leg and begin vigorous passive leg exercises`,
      ],
      correctAnswer: 1,
      explanation: `Spinal cord injury carries among the highest risks of venous thromboembolism, and a swollen warm leg needs duplex imaging. If DVT is confirmed and bleeding risk has settled, therapeutic anticoagulation is indicated; prophylaxis should ideally have started within 72 hours. Leg swelling must not be dismissed, though heterotopic ossification is a differential. IVC filters are reserved for patients who cannot be anticoagulated. Aspirin alone is inadequate treatment. Vigorous passive movement of a limb with suspected DVT is unwise.`,
    },
    {
      id: 'q23',
      question: `A 27-year-old man has a complete injury with the neurological level at C6 bilaterally. With good rehabilitation, which functional outcome is most realistic?`,
      options: [
        `Walking in the community with ankle–foot orthoses`,
        `Permanent ventilator dependence`,
        `Full independent hand function for writing and buttons without aids`,
        `Use of a tenodesis grip and propelling a manual wheelchair on level ground`,
        `No useful arm function and a chin-controlled electric wheelchair`,
      ],
      correctAnswer: 3,
      explanation: `At C6 the wrist extensors are preserved, so active wrist extension produces passive finger flexion (tenodesis grip). With training, many patients can propel a manual wheelchair on level surfaces and perform some self-care. Walking with short orthoses corresponds to low lumbar levels. Ventilator dependence occurs with injuries at C3 and above. Independent hand function requires C8–T1. A chin-controlled wheelchair with no useful arm function is typical of C4 injuries.`,
    },
    {
      id: 'q24',
      question: `A 38-year-old man with a cervical cord injury (AIS B) is in the ICU. Bleeding has been excluded. Despite 2 litres of crystalloid his mean arterial pressure is 62 mmHg and pulse 48/min. Which intervention is most appropriate?`,
      options: [
        `Start a vasopressor with chronotropic action such as noradrenaline, targeting a MAP of about 85–90 mmHg`,
        `Give a further 3 litres of crystalloid rapidly`,
        `Accept the pressure because cord perfusion is not affected by systemic pressure`,
        `Start phenylephrine as the preferred agent for bradycardic patients`,
        `Give intravenous furosemide to reduce cord oedema`,
      ],
      correctAnswer: 0,
      explanation: `Once haemorrhage is excluded, persistent hypotension is neurogenic shock, and the injured cord has lost autoregulation, so its perfusion depends on systemic pressure. A vasopressor with chronotropic as well as vasoconstrictor effect, such as noradrenaline or dopamine, suits cervical injuries with bradycardia, targeting a MAP of about 85–90 mmHg. More crystalloid risks pulmonary oedema. Accepting hypotension worsens secondary injury. Phenylephrine may worsen bradycardia. Diuretics reduce perfusion further.`,
    },
    {
      id: 'q25',
      question: `A 50-year-old woman who fell from a ladder has a fracture of L2. While reviewing her imaging, the resident notes she has only had lumbar radiographs. What is the most important reason to image the rest of her spine?`,
      options: [
        `To exclude spinal tuberculosis`,
        `To measure bone density`,
        `A significant minority of patients with one spinal fracture have another, often non-contiguous, spinal fracture`,
        `Because thoracic fractures always cause neurological deficit`,
        `To plan the length of a thoracolumbar brace`,
      ],
      correctAnswer: 2,
      explanation: `Non-contiguous spinal fractures occur in a substantial minority of spinal injury patients, roughly one in ten to one in five in most series, and are easily missed when attention focuses on the symptomatic level. The whole spine should be imaged once one fracture is found. Tuberculosis is not the concern in an acute fall. Plain films do not measure bone density reliably. Many thoracic fractures cause no deficit. Brace planning is a minor consideration compared with missed injury.`,
    },
  ],
};

export default article;
