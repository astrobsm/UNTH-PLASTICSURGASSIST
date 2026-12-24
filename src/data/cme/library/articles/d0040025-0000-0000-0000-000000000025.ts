import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Spinal Cord Injuries: Assessment, Classification and Management`,

  overview: `Traumatic spinal cord injury (SCI) is one of the most devastating conditions in surgery. In a fraction of a second a young, productive adult can lose the use of the limbs, control of the bladder and bowel, sexual function and, with high cervical lesions, the ability to breathe unaided. The injury itself cannot yet be reversed, but much of what follows can be shaped by the people who first handle the patient: whether the spine is protected during extrication and transport, whether hypoxia and hypotension are prevented in the first hours, whether a compressed cord is decompressed and an unstable spine stabilised, and whether the predictable complications of paralysis (pressure injuries, urinary sepsis, venous thromboembolism, pneumonia and autonomic dysreflexia) are prevented rather than treated.

The World Health Organization estimates that between 250 000 and 500 000 people sustain a spinal cord injury every year, most of them from preventable causes such as road traffic crashes, falls and violence. In Nigeria and across West Africa, hospital series consistently describe a pattern of young men injured in road traffic crashes (including motorcycle crashes), falls from height (from trees, buildings under construction and roofs) and assaults, with late presentation, inadequate prehospital immobilisation, limited access to magnetic resonance imaging (MRI) and spinal implants, and high rates of pressure injuries, urinary tract infection and early death. Because survivors are often the main earners in their families, the social and economic consequences are severe.

This lecture covers definitions and epidemiology, the applied anatomy of the spine and spinal cord, the pathophysiology of primary and secondary injury, prehospital care and spinal motion restriction, resuscitation including neurogenic shock, the International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI) and the ASIA Impairment Scale (AIS), the incomplete cord syndromes, imaging and spinal clearance, classification of the injured spinal column, medical and surgical management, systemic complications, rehabilitation and prognosis, special groups, and practice in resource-limited settings. Head injury, peripheral nerve injury and the general management of polytrauma are covered in neighbouring library articles. The core is pitched at the final MBBS examination; the subsections on classification scores, haemodynamic targets, steroid controversy, surgical timing and prognostication are aimed at senior residents preparing for the WACS and NPMCN fellowship examinations.`,

  learningObjectives: [
    `Describe the applied anatomy of the vertebral column and spinal cord, including the long tracts, blood supply and the termination of the cord, and relate them to the clinical patterns of injury.`,
    `Explain the difference between primary and secondary spinal cord injury, and list the modifiable causes of secondary injury that the clinician can prevent.`,
    `Apply safe spinal motion restriction and perform a primary survey that recognises and treats respiratory failure and neurogenic shock while excluding haemorrhage.`,
    `Perform and record a full ISNCSCI examination, determine the neurological level and assign the correct ASIA Impairment Scale grade, including the role of sacral sparing.`,
    `Distinguish spinal shock from neurogenic shock, and recognise the central cord, anterior cord, Brown-Séquard, posterior cord, conus medullaris and cauda equina syndromes.`,
    `Select imaging appropriately using the NEXUS criteria and the Canadian C-spine rule, and interpret plain radiographs, CT and MRI of the injured spine.`,
    `Use the Denis, TLICS, SLIC and AO Spine systems to describe spinal column injuries and guide decisions between operative and non-operative treatment.`,
    `Outline the evidence and current guidance on blood pressure targets, methylprednisolone and the timing of surgical decompression.`,
    `Prevent, recognise and manage the systemic complications of SCI, including autonomic dysreflexia, venous thromboembolism, pressure injuries and neurogenic bladder and bowel.`,
    `Adapt the management of SCI to children, older adults, pregnant women and resource-limited settings such as Nigerian teaching and district hospitals.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `Spinal cord injury is damage to the spinal cord, conus medullaris or cauda equina that causes temporary or permanent change in motor, sensory or autonomic function. It may be **traumatic** (the subject of this lecture) or **non-traumatic** (tuberculosis of the spine, metastatic compression, degenerative myelopathy, transverse myelitis, vascular events). Tetraplegia (quadriplegia) is impairment of function in the cervical segments, affecting the arms, trunk, legs and pelvic organs. Paraplegia is impairment in the thoracic, lumbar or sacral segments, sparing the arms.`,
      subsections: [
        {
          title: `Global burden`,
          content: `- WHO and the International Spinal Cord Society (ISCoS) estimate 250 000–500 000 new spinal cord injuries per year worldwide.
- Road traffic crashes, falls and violence account for most traumatic injuries; sport and recreation (diving into shallow water, rugby, horse riding) contribute in some regions.
- Young men are most affected, with a second peak in older adults injured in low-energy falls, often with cervical spondylosis.
- The cervical spine is the commonest level injured, followed by the thoracolumbar junction, reflecting the mobility of these regions and their junction with stiffer segments.
- People with SCI are two to five times more likely to die prematurely than people without, and survival is worst in low- and middle-income countries.
- Associated injuries are common: head injury, chest injury and long bone fractures frequently coexist, and a second non-contiguous spinal fracture is found in a significant minority of patients.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Published Nigerian experience comes mainly from single-centre hospital series rather than population registries, so true incidence is unknown. The consistent themes are:

- Road traffic crashes are the leading cause, with motorcycle crashes and crashes involving commercial buses prominent; falls from trees (palm wine tappers, fruit harvesters) and from buildings are characteristic.
- Most patients are young adult men, often the main earners of their households.
- Many arrive late, after transport by private or commercial vehicle without immobilisation, sometimes after hours or days at another facility.
- Access to MRI, intensive care, spinal implants and specialist rehabilitation is limited and often paid out of pocket, so many patients are managed non-operatively.
- Pressure injuries, urinary tract infection, depression and early mortality are common, and community reintegration is hampered by inaccessible buildings and transport.

These features shape the emphasis of this lecture: prevention of secondary injury and of complications is achievable in every hospital, whatever its equipment.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Spine and Spinal Cord`,
      content: `Sound management of SCI depends on knowing which structures carry which functions, where the cord ends, and how the column is stabilised.`,
      subsections: [
        {
          title: `The vertebral column and its stability`,
          content: `- The column has 7 cervical, 12 thoracic and 5 lumbar vertebrae, the sacrum and the coccyx.
- The upper cervical spine (occiput, atlas and axis) is specialised for rotation and flexion; the transverse ligament holds the dens against the anterior arch of the atlas.
- The thoracic spine is splinted by the rib cage and sternum, so great force is needed to injure it; when it fails, the canal is narrow and cord injury is often complete.
- The thoracolumbar junction (T11–L2) is a transition from the stiff thoracic segment to the mobile lumbar segment, and is the commonest site of thoracolumbar fractures.
- Stability depends on bone, discs, facet joints and the posterior ligamentous complex (supraspinous and interspinous ligaments, ligamentum flavum and facet capsules). Disruption of the posterior ligamentous complex is the key determinant of instability in many classification systems.`,
        },
        {
          title: `The spinal cord and its tracts`,
          content: `The cord begins at the foramen magnum and in adults ends as the conus medullaris at about the L1–L2 disc. Below this the canal contains the cauda equina. Because the cord is shorter than the column, cord segments lie higher than the corresponding vertebrae: in the lower thoracic region a fracture of a given vertebra injures cord segments two or three levels lower in number, and a T12–L1 fracture may injure the conus.

| Tract | Function | Where it crosses | Effect of a unilateral lesion |
|---|---|---|---|
| Lateral corticospinal | Voluntary motor | Medulla (pyramidal decussation) | Ipsilateral weakness below the lesion |
| Dorsal columns (gracile, cuneate) | Fine touch, vibration, proprioception | Medulla | Ipsilateral loss below the lesion |
| Lateral spinothalamic | Pain and temperature | Within one or two segments of entry | Contralateral loss starting one or two levels below |
| Anterior spinothalamic | Crude touch, pressure | Near entry | Contralateral, partly preserved by dorsal columns |
| Descending autonomic fibres | Sympathetic outflow T1–L2; sacral parasympathetic S2–S4 | Not crossed | Loss of vasomotor tone, bladder and bowel control |

Within the corticospinal and spinothalamic tracts the fibres are laminated: cervical (arm) fibres lie medially and sacral (leg) fibres laterally. This explains why central cord lesions weaken the arms more than the legs and spare sacral sensation.`,
        },
        {
          title: `Blood supply of the cord`,
          content: `- One **anterior spinal artery**, formed from both vertebral arteries, supplies the anterior two-thirds of the cord, including the corticospinal and spinothalamic tracts.
- Two **posterior spinal arteries** supply the dorsal columns.
- Segmental radicular arteries reinforce the supply; the largest, the **artery of Adamkiewicz**, usually arises on the left between T9 and L2 and supplies the lower cord.
- The mid-thoracic region (around T4–T8) is a watershed zone vulnerable to hypoperfusion. Anterior spinal artery occlusion or hypotension causes the anterior cord syndrome.`,
        },
        {
          title: `Segmental anatomy that matters clinically`,
          content: `- **C3–C5** form the phrenic nerve: "C3, 4, 5 keeps the diaphragm alive". Injury at or above C3 abolishes spontaneous ventilation; injury at C4–C5 partly preserves it.
- **T1–L2** carry the entire sympathetic outflow. Lesions above T6 remove sympathetic control of the splanchnic bed and heart, so neurogenic shock and autonomic dysreflexia occur mainly in these patients.
- **S2–S4** carry parasympathetic supply to the bladder, rectum and genitalia and the somatic pudendal supply to the external sphincters. Testing these segments (anal sensation and voluntary contraction) is the core of determining completeness.
- Key dermatome landmarks: C6 thumb, C7 middle finger, C8 little finger, T4 nipple line, T10 umbilicus, L1 inguinal region, L4 medial malleolus, S1 lateral heel, S4–S5 perianal skin.`,
        },
      ],
    },
    {
      title: `Pathophysiology: Primary and Secondary Injury`,
      content: `The cord is injured in two phases. Understanding the difference is the foundation of acute management, because only the second phase can be influenced by treatment.`,
      subsections: [
        {
          title: `Primary injury`,
          content: `The primary injury is the mechanical damage inflicted at the moment of trauma by compression (burst fragments, disc, dislocation), contusion, distraction, shear or laceration (penetrating injury, bone fragments). Persistent compression continues the primary insult after the event. The cord is rarely transected in blunt trauma; more often it is contused and compressed, with axons that are injured but not divided, which is why decompression and the prevention of secondary injury matter.`,
        },
        {
          title: `Secondary injury cascade`,
          content: `Over the following minutes to weeks a cascade enlarges the zone of damage:

- **Vascular**: haemorrhage in the grey matter, loss of autoregulation, vasospasm, thrombosis and oedema causing ischaemia that spreads above and below the original level.
- **Biochemical**: glutamate excitotoxicity, calcium influx, free radical production and lipid peroxidation.
- **Inflammatory**: neutrophil and macrophage infiltration and cytokine release.
- **Cellular**: apoptosis of neurons and oligodendrocytes, demyelination and later formation of a glial scar and cystic cavity (post-traumatic syrinx).

Systemic hypotension and hypoxia make ischaemia worse because autoregulation of cord blood flow is lost. This is the rationale for avoiding hypotension, maintaining oxygenation and decompressing the cord early.`,
        },
        {
          title: `Mechanisms of injury`,
          content: `| Mechanism | Typical injury | Example |
|---|---|---|
| Hyperflexion | Anterior wedge compression; bilateral facet dislocation | Head-on collision, fall onto the back of the head |
| Flexion with rotation | Unilateral facet dislocation; fracture-dislocation | Rolled vehicle, fall from a tree |
| Hyperextension | Central cord syndrome in spondylotic necks; hangman's fracture | Elderly fall onto the face; facial impact |
| Axial loading | Jefferson fracture of C1; burst fractures | Diving into shallow water; load falling on the head |
| Flexion-distraction | Chance fracture of the thoracolumbar spine | Lap-belt injury |
| Penetrating | Direct laceration, usually stable column | Gunshot or stab wound |`,
        },
      ],
    },
    {
      title: `Prehospital Care and Spinal Motion Restriction`,
      content: `Every victim of significant blunt trauma, especially with head injury, altered consciousness, intoxication, a dangerous mechanism, neck or back pain, or neurological symptoms, should be assumed to have a spinal injury until proven otherwise. The aim is to prevent further injury while not delaying life-saving treatment.`,
      subsections: [
        {
          title: `Principles of spinal motion restriction`,
          content: `- The modern term "spinal motion restriction" reflects the aim: limit movement of the spine, not immobilise it rigidly at all costs.
- Manual in-line stabilisation of the head is the first step and is used whenever the collar must be removed (airway management, examination).
- A correctly sized semi-rigid cervical collar combined with head blocks and straps, on a scoop stretcher or vacuum mattress, is preferred for transport.
- The long spine board is an extrication and transfer device. Prolonged lying on a hard board causes pressure injury within hours in an insensate patient, impairs breathing and is painful, so patients are transferred off it as soon as possible.
- Collars can raise intracranial pressure and obstruct venous drainage; they should be loosened or replaced by manual stabilisation and blocks in severe head injury when appropriate.
- Penetrating trauma to the neck or torso without neurological deficit rarely causes an unstable spine, and routine collar application may hinder airway care and inspection of the neck; it is not recommended in that situation.`,
        },
        {
          title: `Log-rolling and transfers`,
          content: `1. One person controls the head and gives the commands.
2. Three or more assistants place their hands on the shoulders, pelvis and legs.
3. The patient is rolled as a single unit to inspect and palpate the back, examine the perineum and remove debris.
4. A rectal examination, if indicated, and inspection of the whole spine are performed during the roll.
5. The patient is returned in line, and the roll is recorded with the time.

Log-rolling still moves the thoracolumbar spine slightly; use slide sheets and scoop stretchers for transfers where available, and minimise the number of rolls.`,
        },
        {
          title: `Field realities in Nigeria`,
          content: `Many patients are lifted from the roadside by bystanders and carried in the back seat of a car or on a motorcycle. Training of transport workers, police and community first responders in simple measures (keep the head and trunk in line, lift with several people, lay the patient flat, pad the sides of the head with folded clothes) can prevent conversion of an incomplete injury into a complete one. Hospital staff must assume that any patient who arrives without immobilisation is still at risk.`,
        },
      ],
    },
    {
      title: `Primary Survey and Resuscitation`,
      content: `The ATLS sequence applies unchanged: airway with restriction of cervical spine motion, breathing, circulation with haemorrhage control, disability and exposure. Spinal injury modifies each step.`,
      subsections: [
        {
          title: `Airway and breathing`,
          content: `- Intubate with manual in-line stabilisation, the front of the collar removed; video laryngoscopy, where available, reduces neck movement.
- Lesions at C3 or above cause apnoea; C4–C5 lesions leave weak diaphragmatic breathing with paralysed intercostal and abdominal muscles, a poor cough and rapid fatigue.
- Watch for paradoxical breathing (abdomen rises while the chest falls), rising respiratory rate, falling vital capacity and rising PaCO2. A vital capacity below about 15 mL/kg, or a falling trend, usually indicates the need for ventilatory support.
- Ascending oedema in the first days can cause respiratory deterioration after an initially stable period, so serial vital capacity measurements are needed.
- Suxamethonium is safe in the first 48–72 hours, but from about the third day after injury it can cause dangerous hyperkalaemia because of denervation, so a non-depolarising agent is used later.
- Tracheal suction and laryngoscopy can trigger profound bradycardia or asystole in high cervical lesions; have atropine ready.`,
        },
        {
          title: `Circulation: haemorrhagic versus neurogenic shock`,
          content: `Hypotension in a trauma patient with SCI must be assumed to be haemorrhagic until bleeding in the chest, abdomen, pelvis, long bones and externally has been excluded. Loss of sensation removes the warning signs of peritonitis, so FAST, CT or diagnostic peritoneal lavage are used liberally.

| Feature | Haemorrhagic shock | Neurogenic shock |
|---|---|---|
| Cause | Blood loss | Loss of sympathetic tone (lesion above about T6) |
| Heart rate | Tachycardia | Bradycardia or relative bradycardia |
| Skin | Cold, pale, clammy | Warm, dry, pink below the lesion |
| Urine output | Low | Often preserved early |
| Response to fluids | Transient or sustained | Limited; vasopressors needed |
| Treatment | Haemorrhage control, blood products | Volume to euvolaemia, vasopressor, atropine for bradycardia |

Both can coexist. Large volumes of crystalloid in pure neurogenic shock cause pulmonary oedema, so once euvolaemia is reached a vasopressor is used. Noradrenaline (alpha and beta effects) or dopamine are commonly chosen for cervical and high thoracic lesions because they support heart rate as well as vascular tone; phenylephrine (pure alpha) may worsen bradycardia. Symptomatic bradycardia is treated with atropine 0.5–1 mg IV, repeated as needed, and occasionally with cardiac pacing.`,
        },
        {
          title: `Disability, exposure and secondary survey`,
          content: `- Record the Glasgow Coma Scale and pupils, then a rapid screening motor and sensory examination of all four limbs and the perineum. This is the baseline against which deterioration is measured.
- Paralysed patients become poikilothermic and lose heat quickly; keep them warm.
- Insert a urinary catheter (retention is universal in the acute phase) and a nasogastric tube (paralytic ileus and gastric dilatation are common and can splint the diaphragm or cause aspiration).
- Remove the patient from hard surfaces, pad bony prominences and begin two-hourly turning from the day of admission.
- Examine the whole spine for tenderness, steps and gaps, and remember the high rate of non-contiguous fractures.`,
        },
      ],
    },
    {
      title: `Neurological Assessment and the ASIA Impairment Scale`,
      content: `The International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI), published by the American Spinal Injury Association (ASIA) and ISCoS, provide a common language for describing SCI. The examination is performed supine, ideally within 72 hours and repeated serially. It defines the sensory, motor and neurological levels, the completeness of the injury and the AIS grade.`,
      subsections: [
        {
          title: `Sensory examination`,
          content: `- 28 key dermatomes on each side, from C2 to S4–S5, are tested separately for light touch and pinprick (sharp/dull discrimination).
- Each is scored 0 (absent), 1 (altered) or 2 (normal), compared with the cheek. The maximum is 56 per modality per side, 112 per modality in total.
- The sensory level is the most caudal dermatome with normal light touch and pinprick on that side.
- Deep anal pressure is tested by digital rectal examination and recorded as present or absent.`,
        },
        {
          title: `Motor examination`,
          content: `Ten key muscles are tested on each side and graded 0–5 using the MRC scale, giving a maximum total motor score of 100 (50 upper, 50 lower).

| Root | Key muscle function | Root | Key muscle function |
|---|---|---|---|
| C5 | Elbow flexors | L2 | Hip flexors |
| C6 | Wrist extensors | L3 | Knee extensors |
| C7 | Elbow extensors | L4 | Ankle dorsiflexors |
| C8 | Finger flexors (middle finger, distal phalanx) | L5 | Long toe extensors |
| T1 | Little finger abductors | S1 | Ankle plantar flexors |

Voluntary anal contraction is tested by asking the patient to squeeze the examining finger, and recorded as present or absent. The motor level is the lowest key muscle with a grade of at least 3, provided the key muscles above it have normal (grade 5) strength. In segments with no testable key muscle (C1–C4, T2–L1, S2–S5) the motor level is taken to be the same as the sensory level.`,
        },
        {
          title: `Levels and completeness`,
          content: `- The **neurological level of injury** is the most caudal segment with normal sensory function and antigravity (grade 3 or more) motor function on both sides, with normal function above it.
- An injury is **complete** if there is no sacral sparing, that is, no sensory or motor function in the lowest sacral segments (no light touch or pinprick at S4–S5, no deep anal pressure and no voluntary anal contraction).
- An injury is **incomplete** if any sacral function is preserved. Sacral sparing reflects some continuity of the long tracts through the lesion and carries a much better prognosis.
- The **zone of partial preservation** describes dermatomes and myotomes below the neurological level that keep some function in a complete injury.`,
        },
        {
          title: `ASIA Impairment Scale grades`,
          content: `| Grade | Name | Definition |
|---|---|---|
| A | Complete | No sensory or motor function preserved in the sacral segments S4–S5 |
| B | Sensory incomplete | Sensory but no motor function preserved below the neurological level, including the sacral segments, and no motor function more than three levels below the motor level on either side |
| C | Motor incomplete | Motor function preserved below the neurological level, and more than half of key muscles below the single neurological level have a grade less than 3 |
| D | Motor incomplete | Motor function preserved below the neurological level, and at least half of key muscles below the single neurological level have a grade of 3 or more |
| E | Normal | Sensory and motor function normal in all segments, in a patient who had a prior deficit |

For grades C and D the patient must have either voluntary anal contraction or sensory sacral sparing with motor function more than three levels below the motor level on that side. A patient with no SCI at all is not graded E; grade E applies only to recovery from a documented deficit.`,
        },
        {
          title: `Spinal shock`,
          content: `Spinal shock is the temporary loss or depression of all spinal reflex activity below the level of injury, producing flaccid paralysis, areflexia and an absent bulbocavernosus reflex. It is a neurological phenomenon and must not be confused with neurogenic shock, which is haemodynamic.

- The **bulbocavernosus reflex** (anal sphincter contraction on squeezing the glans penis or clitoris, or tugging an indwelling catheter) is one of the first reflexes to return, usually within 1–3 days; a delayed plantar response may appear even earlier. Its return is traditionally taken to mark the end of spinal shock, although reflex recovery is a gradual process rather than a single event.
- Deep tendon reflexes return over days to weeks, followed by hyperreflexia and spasticity over weeks to months in upper motor neurone lesions.
- While spinal shock persists, an injury cannot be confidently called complete. The absence of all sacral function after the bulbocavernosus reflex has returned is a much stronger sign of a complete injury.
- Lesions of the conus and cauda equina are lower motor neurone lesions and remain flaccid and areflexic.`,
        },
      ],
    },
    {
      title: `Incomplete Cord Syndromes, Conus and Cauda Equina`,
      content: `Incomplete injuries often follow recognisable patterns that reflect the anatomy of the tracts and blood supply. Recognising them helps predict recovery and plan rehabilitation.`,
      subsections: [
        {
          title: `The clinical syndromes compared`,
          content: `| Syndrome | Typical mechanism | Deficit | Prognosis |
|---|---|---|---|
| Central cord | Hyperextension in an older patient with cervical spondylosis | Arms weaker than legs, hands worst; variable sensory loss; sacral sparing; bladder dysfunction | Fair; legs and bladder recover first, hands last and least |
| Anterior cord | Flexion, burst fragment or disc; anterior spinal artery ischaemia | Motor paralysis and loss of pain and temperature below the lesion; proprioception and vibration preserved | Poorest of the incomplete syndromes |
| Brown-Séquard | Penetrating injury (stab), lateral mass fractures | Ipsilateral motor loss and dorsal column loss; contralateral loss of pain and temperature | Best; most patients walk |
| Posterior cord | Hyperextension (rare) | Loss of proprioception and vibration; motor power preserved; sensory ataxia | Good for strength, gait may be ataxic |
| Conus medullaris | T12–L1 fracture | Mixed upper and lower motor neurone signs; early, symmetrical bladder, bowel and sexual dysfunction; saddle anaesthesia | Variable; sacral function often poor |
| Cauda equina | Lumbar fractures, central disc prolapse | Lower motor neurone, often asymmetrical, root pain, saddle anaesthesia, areflexic bladder | Better than conus because roots can regenerate |`,
        },
        {
          title: `Central cord syndrome in detail`,
          content: `Central cord syndrome is the commonest incomplete syndrome. It typically follows a fall onto the face in an older person whose canal is narrowed by osteophytes and a buckled ligamentum flavum; the cord is pinched in hyperextension, often without fracture or dislocation. The damage falls mainly on the central grey matter and the medial (arm) fibres of the corticospinal tracts. The typical patient presents with burning pain and weakness in the hands and arms but is able to move the legs.

Management is traditionally non-operative in the first instance (collar, blood pressure support, early rehabilitation), with surgical decompression for persistent compression, instability, or failure to improve or deterioration. Many surgeons now offer earlier decompression for patients with significant ongoing cord compression, and guidelines suggest that early surgery may be considered; practice varies.`,
        },
        {
          title: `Root injuries at the level of the lesion`,
          content: `At the cervical level a fracture can injure the exiting root as well as the cord, producing a lower motor neurone deficit at the level (for example, wasting and areflexia in the corresponding myotome) with upper motor neurone signs below. Root function often recovers, and gaining one or two root levels in a tetraplegic patient (for example, from C5 to C6 function) can transform independence, because wrist extension permits tenodesis grip. This is one reason why decompression is considered even in complete cervical injuries.`,
        },
      ],
    },
    {
      title: `Imaging and Clearance of the Spine`,
      content: `Imaging aims to identify all fractures, ligamentous injuries and sources of cord compression, while avoiding unnecessary radiation and prolonged immobilisation in patients who do not need it.`,
      subsections: [
        {
          title: `Clinical decision rules for the cervical spine`,
          content: `Two validated rules identify alert, stable adults who need no cervical imaging.

| Rule | Image the cervical spine if any of the following | Notes |
|---|---|---|
| NEXUS low-risk criteria | Posterior midline tenderness; focal neurological deficit; reduced alertness; intoxication; painful distracting injury | If none present, no imaging is needed |
| Canadian C-spine rule | High risk: age 65 or over, dangerous mechanism, or paraesthesia in the limbs. Otherwise, if no low-risk factor permits range of motion testing, or the patient cannot actively rotate the neck 45 degrees left and right | Applies to alert (GCS 15), stable patients; more specific than NEXUS in head-to-head comparison |

Low-risk factors in the Canadian rule include a simple rear-end collision, sitting position in the emergency department, ambulatory at any time, delayed onset of neck pain and absence of midline tenderness. Dangerous mechanisms include falls from 1 metre or five stairs, axial load to the head, high-speed collisions or rollovers, ejection, motorised recreational vehicles and bicycle collisions.`,
        },
        {
          title: `Plain radiographs`,
          content: `Where CT is unavailable, three cervical views are taken: lateral (must show the C7–T1 junction, using a swimmer's view or traction on the arms if necessary), anteroposterior, and open-mouth odontoid. Assess systematically:

- **Alignment**: four smooth lines on the lateral view (anterior vertebral, posterior vertebral, spinolaminar and spinous process tips). A step suggests subluxation or dislocation.
- **Bones**: the outline of each vertebral body, pedicles, laminae and spinous processes; loss of height suggesting a wedge or burst fracture.
- **Cartilage and joint spaces**: disc spaces, facet joints and the atlantodental interval (abnormal if more than 3 mm in adults or 5 mm in children).
- **Soft tissues**: prevertebral swelling (as a rough guide, more than about 7 mm in front of C2 or more than about 22 mm in front of C6 in adults) suggests haematoma.

Anterior translation of less than about half a vertebral body width suggests a unilateral facet dislocation; more than half suggests a bilateral facet dislocation. Plain films miss a substantial proportion of injuries, especially at the craniocervical and cervicothoracic junctions.`,
        },
        {
          title: `CT and MRI`,
          content: `- **CT** is the first-line investigation for suspected spinal injury in adult major trauma. Thin-slice CT with sagittal and coronal reconstructions identifies fractures and malalignment, and the thoracolumbar spine can be reconstructed from chest and abdominal trauma CT.
- **MRI** is the investigation of choice for the cord, discs, ligaments and epidural haematoma. It is indicated for any neurological deficit, for deficits not explained by CT, before reduction of facet dislocations in some protocols, and when ligamentous injury is suspected. Cord findings carry prognostic weight: haemorrhage within the cord predicts a poor outcome, while oedema over a short segment predicts a better one.
- In an obtunded adult, a high-quality normal CT is accepted by many guidelines as sufficient to remove the collar, but practice varies and some centres still add MRI.
- Whole-spine imaging is advisable once one fracture is found, because of non-contiguous injuries.`,
        },
        {
          title: `SCIWORA and its modern meaning`,
          content: `Spinal cord injury without radiographic abnormality (SCIWORA) was described in children with neurological deficits and normal radiographs and CT. It reflects the elasticity of the paediatric spine, which can stretch further than the cord. With MRI, many such patients show cord or ligament injury, so the term "SCIWONA" (no neuroimaging abnormality) is sometimes used. Management includes immobilisation, avoidance of high-risk activity for several months and MRI to look for treatable compression.`,
        },
      ],
    },
    {
      title: `Classification of Spinal Column Injuries`,
      content: `Classification systems describe the injury, predict stability and guide treatment. The older morphological systems are still examined; the newer scores integrate neurology and ligamentous integrity to guide surgery.`,
      subsections: [
        {
          title: `Denis three-column concept`,
          content: `| Column | Structures |
|---|---|
| Anterior | Anterior longitudinal ligament, anterior two-thirds of the vertebral body and annulus |
| Middle | Posterior third of the vertebral body and annulus, posterior longitudinal ligament |
| Posterior | Pedicles, facets, laminae, spinous processes and the posterior ligamentous complex |

Injury to two or more columns, and particularly to the middle column, suggests instability. A wedge compression fracture involves only the anterior column; a burst fracture involves the anterior and middle columns and may retropulse fragments into the canal; a Chance (flexion-distraction) fracture disrupts the posterior and middle columns; fracture-dislocations involve all three.`,
        },
        {
          title: `TLICS for thoracolumbar injuries`,
          content: `The Thoracolumbar Injury Classification and Severity score (TLICS) adds points in three domains.

| Domain | Finding | Points |
|---|---|---|
| Morphology | Compression | 1 |
| Morphology | Burst | 2 |
| Morphology | Translation or rotation | 3 |
| Morphology | Distraction | 4 |
| Posterior ligamentous complex | Intact | 0 |
| Posterior ligamentous complex | Suspected or indeterminate | 2 |
| Posterior ligamentous complex | Injured | 3 |
| Neurology | Intact | 0 |
| Neurology | Nerve root or complete cord injury | 2 |
| Neurology | Incomplete cord or cauda equina injury | 3 |

A total of 3 or less suggests non-operative treatment, 4 is indeterminate, and 5 or more suggests surgery. Incomplete injuries score highest in the neurological domain because they have the most to gain from decompression.`,
        },
        {
          title: `SLIC for subaxial cervical injuries`,
          content: `The Subaxial Cervical Spine Injury Classification (SLIC) for C3–C7 uses the same principle: morphology (no abnormality 0, compression 1, burst 2, distraction 3, rotation or translation 4), the discoligamentous complex (intact 0, indeterminate 1, disrupted 2) and neurology (intact 0, root injury 1, complete cord injury 2, incomplete cord injury 3, with 1 extra point for continuous cord compression in the presence of a neurological deficit). A score of 3 or less suggests non-operative care, 4 is indeterminate and 5 or more suggests surgery.

The **AO Spine** classifications describe subaxial and thoracolumbar injuries as type A (compression), type B (failure of the anterior or posterior tension band) and type C (translation or displacement in any direction), with modifiers for neurology and patient factors. They are increasingly used in research and fellowship examinations.`,
        },
        {
          title: `Specific upper cervical injuries`,
          content: `| Injury | Mechanism | Key features | Usual treatment |
|---|---|---|---|
| Occipitocervical dissociation | High-energy distraction | Often fatal; widened craniocervical interval | Urgent posterior occipitocervical fusion; avoid traction |
| Jefferson fracture of C1 | Axial loading | Ring burst; lateral masses spread; cord usually spared | Collar or halo if transverse ligament intact; fusion if not |
| Odontoid fracture type I | Avulsion of the tip | Usually stable | Collar |
| Odontoid fracture type II | Flexion or extension | Waist of dens; high non-union rate, especially in older adults | Halo or surgery (anterior screw or C1–C2 fusion) depending on age and displacement |
| Odontoid fracture type III | Flexion or extension | Extends into the body of C2 | Usually collar or halo |
| Hangman's fracture | Hyperextension with distraction | Bilateral pars fractures of C2; canal widened so cord often spared | Collar or halo for most; surgery if unstable |

Facet dislocations of the subaxial spine are reduced by skull traction or open reduction and then stabilised, because the ligamentous injury rarely heals reliably.`,
        },
      ],
    },
    {
      title: `Acute Medical Management`,
      content: `After resuscitation, care focuses on protecting the cord from secondary injury and preparing for definitive treatment. Admission to an intensive care or high-dependency unit is advised for acute cervical and high thoracic injuries, where respiratory and cardiovascular instability are common.`,
      subsections: [
        {
          title: `Haemodynamic targets`,
          content: `- Hypotension (systolic below 90 mmHg) is avoided and corrected promptly.
- The 2013 AANS/CNS guidelines recommend maintaining a mean arterial pressure (MAP) of 85–90 mmHg for the first 7 days after acute cervical SCI. This is based on observational studies rather than randomised trials.
- A 2024 AO Spine guideline update suggested augmenting MAP to a lower limit of 75–80 mmHg and an upper limit of 90–95 mmHg for 3–7 days, reflecting uncertainty about the optimal target. Guidelines therefore differ; follow the local protocol.
- MAP augmentation requires arterial monitoring and vasopressors, and carries risks (arrhythmia, ischaemia, fluid overload), which must be balanced in resource-limited wards.
- Avoid hypoxia: maintain oxygen saturations of at least 94% and treat respiratory failure early.`,
        },
        {
          title: `The methylprednisolone controversy`,
          content: `The second National Acute Spinal Cord Injury Study (NASCIS II, 1990) compared methylprednisolone, naloxone and placebo. Its primary analysis was negative; a post hoc subgroup analysis suggested a small motor benefit when methylprednisolone was started within 8 hours of injury (30 mg/kg IV bolus over 15 minutes, then after a 45-minute pause an infusion of 5.4 mg/kg per hour for 23 hours). NASCIS III suggested extending the infusion to 48 hours when started 3–8 hours after injury.

These trials were widely criticised for their reliance on post hoc subgroups, and high-dose steroids increase wound infection, pneumonia, gastrointestinal bleeding and hyperglycaemia.

| Guideline | Position |
|---|---|
| AANS/CNS 2013 | Recommends against methylprednisolone for acute SCI |
| AO Spine 2017 | Suggests a 24-hour infusion may be offered to adults within 8 hours of injury as a treatment option; suggests against use after 8 hours or for 48 hours |

Most trauma centres do not use steroids routinely. If used at all, the decision should follow a local protocol, within 8 hours, with informed consent, and never in penetrating injury or in patients with sepsis or significant comorbidity.

Other neuroprotective strategies, including riluzole, minocycline, systemic hypothermia and cerebrospinal fluid drainage, have been studied in trials but remain investigational and are not part of standard care.`,
        },
        {
          title: `Initial supportive care checklist`,
          content: `- Spinal precautions: flat bed or reverse Trendelenburg tilt, log-rolling and two-hourly turning.
- Pressure care from the first hour: pressure-relieving mattress if available, padding of heels, sacrum and occiput, removal from the spinal board.
- Indwelling urethral catheter initially; strict fluid balance.
- Nasogastric decompression for ileus; early enteral feeding once bowel sounds return.
- Stress ulcer prophylaxis (proton pump inhibitor or H2 antagonist) in the acute phase.
- Venous thromboembolism prophylaxis once haemorrhage is controlled (see the complications section).
- Chest physiotherapy, assisted cough and incentive spirometry.
- Glucose control, avoidance of hyperthermia, and early psychological support for patient and family.`,
        },
      ],
    },
    {
      title: `Reduction, Surgery and Non-operative Treatment`,
      content: `The goals of definitive management are to decompress the neural elements, restore alignment, provide stability that allows early mobilisation, and prevent late deformity and pain. These can be achieved operatively or non-operatively depending on the injury, the patient and the resources available.`,
      subsections: [
        {
          title: `Closed reduction of cervical dislocations`,
          content: `Facet dislocations compress the cord by narrowing the canal, and prompt reduction can produce dramatic neurological recovery in incomplete injuries.

1. Confirm that the patient is awake, cooperative and can report new symptoms.
2. Apply skull tongs (Gardner-Wells or a halo ring) under local anaesthetic, with pins just above the pinnae below the equator of the skull.
3. Start with about 4.5 kg (10 lb) and add weight in increments of about 2–5 kg, with a lateral radiograph and a full neurological check after each increase.
4. A slight flexion vector helps unlock the facets; once they are perched, extension and reduction of the weight lock them in place.
5. Stop and obtain MRI if neurological function worsens or if distraction exceeds about 1 cm at any level.

Whether MRI must be obtained before closed reduction (to look for a disc herniation that could be pushed into the cord) is debated. In an awake, examinable patient, many surgeons proceed with closed reduction first; in an obtunded patient or before open reduction, MRI is generally obtained.`,
        },
        {
          title: `Indications for surgery`,
          content: `- Neurological deficit with ongoing cord or cauda equina compression.
- Progressive neurological deterioration, which is a surgical emergency.
- Unstable injuries, including those with disrupted posterior ligamentous complex (TLICS or SLIC score of 5 or more).
- Irreducible dislocations or failure to maintain reduction.
- Penetrating injuries with cerebrospinal fluid leak, retained fragments in the canal with a progressive deficit, or contamination.
- To permit early mobilisation and rehabilitation, and to prevent complications of prolonged bed rest, especially in polytrauma and older patients.`,
        },
        {
          title: `Timing of decompression`,
          content: `The Surgical Timing in Acute Spinal Cord Injury Study (STASCIS, 2012) was a prospective multicentre cohort of patients with cervical SCI. Patients decompressed within 24 hours were more likely to improve by at least two AIS grades at 6 months than those decompressed later, without an increase in complications. Subsequent pooled analyses support benefit from early surgery. The AO Spine 2017 guideline suggests offering early surgery (within 24 hours) to adults with acute SCI regardless of level, and suggests that early surgery be considered in central cord syndrome. A 2024 AO Spine update reaffirmed decompression within 24 hours as the preferred option where it is feasible. The evidence for "ultra-early" surgery (within about 8 hours) is less consistent.

Early surgery requires an operating theatre, spinal implants, imaging and an experienced team; in many Nigerian hospitals the limiting factor is the patient's ability to pay for implants. The principle that matters most is not to delay decompression unnecessarily in an incomplete injury with persistent compression.`,
        },
        {
          title: `Operative principles`,
          content: `- **Anterior cervical approach**: discectomy or corpectomy with bone graft or cage and anterior plate, used for disc herniation, burst fractures and many facet dislocations after reduction.
- **Posterior cervical approach**: open reduction of locked facets and lateral mass or pedicle screw fixation, used for posterior ligamentous injuries and irreducible dislocations; occipitocervical fusion for craniocervical dissociation.
- **Thoracolumbar injuries**: posterior pedicle screw fixation with indirect decompression by ligamentotaxis, or direct decompression by laminectomy or anterior corpectomy when fragments remain in the canal.
- **Laminectomy alone** without fixation is avoided in trauma because it destabilises the spine further.
- Intraoperative principles: positioning with careful neck control, use of image intensifier, meticulous haemostasis, MAP maintenance throughout anaesthesia and early postoperative mobilisation.`,
        },
        {
          title: `Penetrating spinal injury`,
          content: `Gunshot and stab wounds of the spine are common in settings with high rates of violence and armed robbery, including parts of Nigeria.

- Low-velocity gunshot wounds rarely make the spinal column unstable, and routine cervical collars are not needed in the neurologically intact patient.
- The cord damage is usually caused at the moment of injury by the missile and its shock wave, so decompression seldom improves a complete deficit. Surgery is reserved for a progressive deficit, compression by bone or bullet fragments with an incomplete injury, a persistent cerebrospinal fluid leak, or a fragment within the canal at the level of the cauda equina, where removal may help.
- A missile that has passed through the colon or another hollow viscus before reaching the spine needs broad-spectrum antibiotics, commonly continued for about 7–14 days, to reduce the risk of spinal infection; routine surgical debridement of the spinal track is not required.
- Stab wounds may leave the blade or a fragment in the canal; it is removed in theatre under direct vision, never pulled out in the emergency department.
- Methylprednisolone is not used in penetrating injury.
- Lead toxicity is a rare late complication of retained fragments in contact with cerebrospinal fluid or a joint.`,
        },
        {
          title: `Non-operative management`,
          content: `Non-operative care is appropriate for stable injuries (most compression fractures, many burst fractures without neurological deficit or ligamentous injury, many C1 and C2 fractures) and remains the main option where surgery is unavailable or unaffordable.

- Cervical injuries: rigid collar, halo vest, or skull traction for 6–8 weeks followed by a collar.
- Thoracolumbar injuries: bed rest with postural reduction (pillows or rolled towels under the fracture to restore alignment), followed by mobilisation in a thoracolumbosacral orthosis once pain allows. The Guttmann tradition of postural reduction and meticulous nursing achieved good results in many patients with complete injuries.
- Serial neurological examination and radiographs on mobilisation to detect late collapse or deformity.
- The penalty of non-operative care is prolonged recumbency with its risks of pressure injury, pneumonia, venous thromboembolism and loss of fitness, which must be actively prevented.`,
        },
      ],
    },
    {
      title: `Systemic Complications and Their Management`,
      content: `Most deaths and much of the morbidity after SCI arise not from the cord injury itself but from its systemic consequences. These complications are largely preventable with consistent nursing and medical care.`,
      subsections: [
        {
          title: `Respiratory complications`,
          content: `Pneumonia is a leading cause of death in the acute and chronic phases, especially in cervical injuries. Contributing factors include a weak cough, retained secretions, atelectasis, aspiration from ileus and prolonged supine positioning.

- Assisted cough (manual pressure under the diaphragm synchronised with expiration), chest physiotherapy and regular suctioning.
- Serial vital capacity; early ventilation and, for prolonged support, early tracheostomy.
- Abdominal binders can improve vital capacity in the sitting position for tetraplegic patients.
- Pneumococcal and influenza vaccination for long-term survivors where available.`,
        },
        {
          title: `Autonomic dysreflexia`,
          content: `Autonomic dysreflexia is a medical emergency that occurs in lesions at or above about T6, usually once spinal shock has resolved. A noxious stimulus below the lesion (most often a distended bladder, blocked catheter, constipation, pressure injury, ingrown toenail, tight clothing or labour) triggers a massive sympathetic discharge below the lesion that cannot be inhibited from above. Vasoconstriction causes a sudden rise in blood pressure (by definition a rise in systolic pressure of more than 20 mmHg above baseline in adults, and often far more), while compensatory vagal activity causes bradycardia and flushing, sweating and nasal congestion above the lesion. Untreated, it can cause intracerebral haemorrhage, seizures, myocardial ischaemia and death.

1. Sit the patient upright and lower the legs to reduce blood pressure.
2. Loosen tight clothing, straps and abdominal binders.
3. Check the bladder first: look for a kinked or blocked catheter and flush or replace it; if no catheter, catheterise using lidocaine gel.
4. Check the bowel for faecal loading, using anaesthetic gel before digital examination.
5. Look for other triggers: pressure injuries, ingrown nails, fractures, abdominal pathology.
6. If systolic pressure remains around 150 mmHg or above after these measures, give a fast-acting, short-duration antihypertensive per local protocol, such as topical glyceryl trinitrate (wiped off once pressure settles; contraindicated after recent phosphodiesterase inhibitors) or immediate-release nifedipine (bite and swallow rather than sublingual; use with caution in older patients and those with coronary disease).
7. Monitor blood pressure every few minutes and for at least 2 hours after resolution, and teach the patient and family to recognise and manage episodes.`,
        },
        {
          title: `Venous thromboembolism`,
          content: `Patients with acute SCI are among the highest-risk groups for deep vein thrombosis and pulmonary embolism, because of paralysis, venous stasis and hypercoagulability; leg swelling and pain may be absent.

- Start low-molecular-weight heparin (for example enoxaparin 40 mg subcutaneously daily, or 30 mg twice daily in some protocols) within 72 hours of injury once bleeding is controlled.
- Add mechanical prophylaxis (intermittent pneumatic compression or graduated stockings) where available.
- Continue for at least 8 weeks in uncomplicated injuries and for about 12 weeks in complete motor injuries or those with additional risk factors; guidelines vary.
- Unfractionated heparin alone is less effective; inferior vena cava filters are reserved for those who cannot be anticoagulated.`,
        },
        {
          title: `Pressure injuries`,
          content: `Pressure injuries can develop within hours in an insensate patient lying on a hard surface. They are the dominant complication in many African series and can delay rehabilitation by months, lead to sepsis, osteomyelitis and death, and consume enormous resources.

- Two-hourly turning in bed, with skin inspection at each turn, from the first day.
- Pressure-relieving mattresses and cushions; pillows to off-load heels, sacrum, trochanters and occiput.
- Good nutrition, continence care and avoidance of shear and moisture.
- Teach pressure relief lifts in the wheelchair every 15–30 minutes once mobile.
- Established injuries need debridement, management of infection, nutritional support and, for deep sacral, ischial and trochanteric sores, flap reconstruction by the plastic surgeon once the patient's general condition and the cause are controlled.`,
        },
        {
          title: `Neurogenic bladder and bowel`,
          content: `- In the acute phase the bladder is areflexic and an indwelling catheter is used. Once the patient is stable, clean intermittent catheterisation four to six times daily is the preferred long-term method because it lowers infection and stone rates and protects the upper tracts.
- Suprasacral lesions later produce a reflex (spastic) bladder, often with detrusor sphincter dyssynergia and high pressures that can damage the kidneys; anticholinergic drugs and urodynamic follow-up are needed.
- Conus and cauda equina lesions produce an areflexic bladder managed by intermittent catheterisation.
- Long-term surveillance includes renal ultrasound and renal function; renal failure was historically a leading cause of death.
- Bowel care: a regular programme of timed evacuation (daily or alternate days) with stool softeners, suppositories and digital stimulation in reflex bowels, or manual evacuation in areflexic bowels, prevents constipation, incontinence and dysreflexia.`,
        },
        {
          title: `Other complications`,
          content: `| Complication | Key points |
|---|---|
| Spasticity | Develops after spinal shock in upper motor neurone lesions; treat triggers, physiotherapy, baclofen, botulinum toxin for focal problems |
| Neuropathic pain | Common and disabling; gabapentin or pregabalin first line, with amitriptyline as an alternative |
| Heterotopic ossification | New bone around the hips or knees in the first months; reduced motion, swelling, fever; prevented or treated with NSAIDs or bisphosphonates and range of motion exercises |
| Post-traumatic syringomyelia | Ascending deficit, pain or sweating months to years later; MRI; drainage or untethering |
| Hypercalcaemia of immobilisation | Mainly in young men; nausea, polyuria, confusion; hydration and bisphosphonate |
| Osteoporosis and fractures | Low-energy fractures of the paralysed legs |
| Depression and suicide | Common; screen routinely, provide counselling and peer support |
| Sexual and fertility problems | Erectile and ejaculatory dysfunction; phosphodiesterase inhibitors, vibratory or electroejaculation; female fertility usually preserved |`,
        },
      ],
    },
    {
      title: `Rehabilitation, Functional Outcome and Prognosis`,
      content: `Rehabilitation starts on the day of admission with positioning, pressure care, passive range of motion and the psychological support of patient and family, and continues for life. It is delivered by a multidisciplinary team: surgeons, rehabilitation physicians, nurses, physiotherapists, occupational therapists, psychologists, social workers, orthotists and, increasingly, peer mentors who themselves live with SCI.`,
      subsections: [
        {
          title: `Expected function by level`,
          content: `The following refers to complete injuries in otherwise healthy young adults with good rehabilitation.

| Neurological level | Key preserved function | Expected independence |
|---|---|---|
| C1–C3 | Neck muscles only | Ventilator dependent (or phrenic pacing); power wheelchair with head, chin or breath control; full care |
| C4 | Diaphragm, shoulder shrug | May breathe unaided; power wheelchair with chin control; dependent for most care |
| C5 | Elbow flexion, shoulder abduction | Feeding with adapted aids; power wheelchair with hand control; needs help with transfers |
| C6 | Wrist extension | Tenodesis grip; manual wheelchair with adaptations; may transfer and drive an adapted car |
| C7–C8 | Elbow extension, finger flexion | Independent transfers and self-care; manual wheelchair |
| T1–T9 | Full arm and hand function; variable trunk control | Wheelchair independent; standing in orthoses for exercise |
| T10–L2 | Good trunk control | Wheelchair for community; possible household walking with orthoses |
| L3–S1 | Hip flexion and knee extension preserved | Community walking with ankle-foot orthoses and aids |

Upper limb reconstructive surgery (tendon and nerve transfers) can restore elbow extension, pinch and grip in selected tetraplegic patients.`,
        },
        {
          title: `Predicting neurological recovery`,
          content: `- The most reliable prognosis comes from an ISNCSCI examination performed at about 72 hours, after the effects of acute confounders have settled.
- Most recovery occurs in the first 6–9 months, with smaller gains up to 12–18 months.
- Complete (AIS A) injuries have the poorest outlook; conversion to a functional motor-incomplete grade is uncommon, although root recovery at the level of injury is frequent.
- In AIS B injuries, preserved pinprick sensation in the sacral and lower limb dermatomes predicts a much better chance of walking than preserved light touch alone, because the spinothalamic tracts lie close to the corticospinal tracts.
- AIS C and D injuries have a good chance of walking, particularly in younger patients.
- Poor prognostic features include older age, complete injury, intramedullary haemorrhage on MRI and a long segment of cord oedema.`,
        },
        {
          title: `Survival and long-term follow-up`,
          content: `Life expectancy is reduced, especially in high tetraplegia and ventilator-dependent patients. Leading causes of death are respiratory disease, sepsis (from pressure injuries and urinary infection), cardiovascular disease and suicide. Lifelong follow-up should review the urinary tract, skin, bowel, respiratory function, bone health, pain, spasticity, mood, sexuality and social circumstances, including employment, housing, mobility aids and caregiver strain.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Children, older adults and pregnant women differ in their anatomy, injury patterns and management.`,
      subsections: [
        {
          title: `Children`,
          content: `- Young children have relatively large heads, lax ligaments, horizontally oriented facets and weak neck muscles, so injuries cluster in the upper cervical spine (occiput to C3) in those under about 8 years.
- Pseudosubluxation of C2 on C3 (and C3 on C4) is a normal finding in young children and must not be mistaken for injury; the spinolaminar line helps distinguish it.
- The atlantodental interval may be up to 5 mm in children.
- On a flat board the large occiput flexes the neck; pad under the shoulders or use a board with an occipital recess to keep the neck neutral.
- SCIWORA is more common than in adults; MRI is the key investigation.
- Decision rules developed in adults are less validated in young children; imaging choices weigh the radiation risk of CT, and MRI is preferred where possible.
- Growth after injury can cause progressive scoliosis, which needs surveillance.`,
        },
        {
          title: `Older adults`,
          content: `- Low-energy falls are the commonest cause; cervical spondylosis predisposes to central cord syndrome without fracture.
- Type II odontoid fractures are the commonest cervical fracture in this group; halo vests are poorly tolerated, and many surgeons prefer a collar or surgery depending on fitness.
- **Ankylosing spondylitis and diffuse idiopathic skeletal hyperostosis** produce a rigid, brittle spine that fractures like a long bone after minor trauma. These fractures are highly unstable, often missed on plain films and frequently associated with epidural haematoma. Immobilise in the patient's pre-injury posture (do not force the neck into neutral), image the entire spine with CT and MRI, and usually stabilise surgically.
- Comorbidities, anticoagulants and frailty increase complication rates and mortality; early mobilisation is especially important.`,
        },
        {
          title: `Pregnancy`,
          content: `- The priorities of resuscitation are the same; the best care for the fetus is resuscitation of the mother.
- After about 20 weeks of gestation the gravid uterus compresses the inferior vena cava in the supine position. Tilt the whole spinal board 15–30 degrees to the left, or displace the uterus manually, while maintaining spinal alignment.
- Necessary imaging, including CT, should not be withheld; MRI without gadolinium is preferred for the cord.
- Obstetric review and fetal monitoring are required in viable pregnancies.
- Women with established SCI at or above T6 may have painless labour and are at risk of autonomic dysreflexia, which can be mistaken for pre-eclampsia; early epidural analgesia helps prevent it. Pressure injuries, urinary infection and thromboembolism are additional risks during pregnancy.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many patients with SCI in Nigeria and other low-resource settings are treated in hospitals without MRI, an intensive care bed, spinal implants or a rehabilitation unit. Good outcomes are still possible if attention is focused on the measures that matter most and cost least.`,
      subsections: [
        {
          title: `Priorities when resources are scarce`,
          content: `1. Protect the spine during every transfer and turn, including at radiology and in the ward.
2. Prevent hypoxia and hypotension, and recognise neurogenic shock and respiratory failure early.
3. Perform and document a full ISNCSCI examination, including a rectal examination, on admission and serially.
4. Use plain radiographs well when CT and MRI are unavailable, and refer patients with neurological deficit and suspected compression to a spinal centre when transfer is safe.
5. Begin pressure care, bladder management and venous thromboembolism prophylaxis on the first day.
6. Choose non-operative treatment (traction, postural reduction, collars and braces) for stable injuries and when surgery is not possible, and do it meticulously.
7. Involve the family early: train relatives to turn the patient, check the skin, perform intermittent catheterisation and recognise autonomic dysreflexia.`,
        },
        {
          title: `Improvised and low-cost measures`,
          content: `- Folded blankets or sandbags beside the head with tape across the forehead when collars are unavailable.
- Skull traction using available tongs, with weights from sandbags or water containers, under careful neurological and radiographic monitoring.
- Pillows and rolled cloth for postural reduction of thoracolumbar fractures.
- Water-filled gloves or bags, foam and sheepskins to off-load heels and sacrum where specialist mattresses are lacking.
- Clean (rather than sterile) intermittent catheterisation with reusable catheters, which is safe and affordable for long-term bladder care.
- Locally made wheelchairs and cushions, and community-based rehabilitation programmes.`,
        },
        {
          title: `Systems, prevention and advocacy`,
          content: `- **Prevention**: road safety (speed control, seatbelts, helmet laws for motorcycle riders and passengers), safe-working practices for tree climbers and builders, and public education about diving into shallow water.
- **Prehospital systems**: training of first responders and the establishment of organised emergency medical services.
- **Financing**: health insurance and social support to cover implants, catheters and wheelchairs, without which treatment is often abandoned.
- **Rehabilitation and reintegration**: accessible buildings and transport, vocational training and employment, and peer support networks.
- **Data**: hospital and regional SCI registries to measure the problem and the results of care.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Assume a spinal injury in every victim of significant blunt trauma, especially with head injury, intoxication, a dangerous mechanism, spinal pain or neurological symptoms, until it has been excluded clinically or radiologically.`,
    `Spinal motion restriction protects the cord, but the hard spinal board causes pressure injury within hours; remove patients from it as soon as possible.`,
    `Secondary injury is worsened by hypotension and hypoxia; correcting both is the most important early treatment available everywhere.`,
    `Hypotension in trauma is haemorrhagic until proven otherwise; neurogenic shock (lesion above about T6) gives hypotension with bradycardia and warm skin and needs vasopressors after euvolaemia.`,
    `Spinal shock is the temporary loss of reflexes below the lesion; return of the bulbocavernosus reflex traditionally marks its end, and completeness is judged more reliably afterwards.`,
    `Completeness depends on sacral sparing: any preserved S4–S5 sensation, deep anal pressure or voluntary anal contraction makes an injury incomplete.`,
    `The AIS grades are A complete, B sensory incomplete, C motor incomplete with fewer than half of key muscles below the level at grade 3, D with at least half at grade 3, and E normal after a prior deficit.`,
    `Central cord syndrome (arms worse than legs) is the commonest incomplete syndrome; anterior cord syndrome has the worst prognosis and Brown-Séquard the best.`,
    `CT is the first-line imaging test in adult major trauma; MRI shows the cord, discs and ligaments and is needed for unexplained or ongoing deficits.`,
    `TLICS and SLIC scores of 5 or more suggest surgery, 3 or less non-operative care; the integrity of the posterior ligamentous complex is central to stability.`,
    `Guidelines suggest MAP augmentation (85–90 mmHg in the AANS/CNS guideline) for up to 7 days, early decompression within 24 hours where feasible, and no routine methylprednisolone.`,
    `Autonomic dysreflexia in lesions at or above T6 is an emergency: sit the patient up, find and remove the trigger (usually the bladder), and treat persistent hypertension.`,
    `Prophylaxis against venous thromboembolism, pressure injuries, pneumonia and urinary complications is the main determinant of survival and must start on the day of admission.`,
  ],

  examTips: [
    `Examiners expect you to state the difference between spinal shock and neurogenic shock clearly, with the time course of each and the bulbocavernosus reflex.`,
    `Know the ten ISNCSCI key muscles and their roots and the key dermatome landmarks (C6 thumb, T4 nipple, T10 umbilicus, S4–S5 perianal); you may be asked to assign an AIS grade from a vignette.`,
    `In clinical cases, always describe the rectal examination: perianal sensation, deep anal pressure and voluntary anal contraction decide completeness.`,
    `Draw a cross-section of the cord showing the corticospinal, spinothalamic and dorsal column tracts with their lamination; it explains every incomplete syndrome in one diagram.`,
    `When asked about steroids, show that you know NASCIS II, the criticisms, and that guidelines differ (AANS/CNS against, AO Spine 2017 a time-limited option within 8 hours).`,
    `For fellowship candidates, be ready to score a TLICS or SLIC case and to defend the timing of surgery with reference to STASCIS.`,
    `Address the resource-limited setting in every long answer: prevention, nursing care, non-operative options, family training and referral pathways earn marks.`,
  ],

  clinicalPearls: [
    `A patient with a spinal injury who is hypotensive and tachycardic is bleeding; neurogenic shock rarely causes tachycardia.`,
    `Priapism in an unconscious trauma patient suggests a cord injury.`,
    `The ability to breathe with the diaphragm but not the chest wall (paradoxical breathing) in a trauma patient points to a lower cervical cord injury.`,
    `In a tetraplegic patient with a sudden severe headache and a blood pressure that would be normal in most adults, think autonomic dysreflexia: their baseline systolic pressure is often 90–110 mmHg.`,
    `In ankylosing spondylitis, a new neck pain after a minor fall is a fracture until proven otherwise; never straighten the neck into a "neutral" position it has not held for years.`,
    `Gaining one root level in a cervical injury (C5 to C6) is worth more to the patient than any number of thoracic levels, because wrist extension gives tenodesis grip.`,
    `Check the catheter before reaching for the antihypertensive in autonomic dysreflexia; a kinked tube is the commonest trigger.`,
    `A deteriorating neurological examination after admission demands urgent repeat imaging: think of an epidural haematoma, loss of reduction or an ascending cord lesion.`,
  ],

  commonMistakes: [
    `Attributing hypotension to neurogenic shock without excluding haemorrhage, and missing intra-abdominal bleeding in a patient who cannot feel abdominal pain.`,
    `Giving large volumes of crystalloid to treat pure neurogenic shock, causing pulmonary oedema, instead of adding a vasopressor after euvolaemia.`,
    `Declaring an injury complete without examining sacral function, or while the patient is still in spinal shock.`,
    `Leaving an insensate patient on a hard spinal board or trolley for hours, producing a sacral or heel pressure injury on the first day.`,
    `Using suxamethonium for intubation more than a few days after injury, risking fatal hyperkalaemia.`,
    `Accepting an inadequate lateral cervical radiograph that does not show the C7–T1 junction.`,
    `Performing a laminectomy without stabilisation in an unstable traumatic injury, increasing deformity and neurological risk.`,
    `Delaying venous thromboembolism prophylaxis for no clear reason, or stopping it at discharge from the ward instead of continuing for 8–12 weeks.`,
    `Treating the blood pressure in autonomic dysreflexia without looking for and removing the trigger.`,
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018. Chapter on spine and spinal cord trauma.`,
    `Rupp R, Biering-Sørensen F, Burns SP, et al. International Standards for Neurological Classification of Spinal Cord Injury: revised 2019. Topics in Spinal Cord Injury Rehabilitation. 2021;27(2):1–22.`,
    `Walters BC, Hadley MN, Hurlbert RJ, et al. Guidelines for the management of acute cervical spine and spinal cord injuries: 2013 update. Neurosurgery. 2013;60(Suppl 1):82–91.`,
    `Fehlings MG, Tetreault LA, Wilson JR, et al. A clinical practice guideline for the management of acute spinal cord injury: introduction, rationale, and scope. Global Spine Journal. 2017;7(3 Suppl):84S–94S.`,
    `Fehlings MG, Vaccaro A, Wilson JR, et al. Early versus delayed decompression for traumatic cervical spinal cord injury: results of the Surgical Timing in Acute Spinal Cord Injury Study (STASCIS). PLoS One. 2012;7(2):e32037.`,
    `Bracken MB, Shepard MJ, Collins WF, et al. A randomized, controlled trial of methylprednisolone or naloxone in the treatment of acute spinal-cord injury: results of the Second National Acute Spinal Cord Injury Study. New England Journal of Medicine. 1990;322(20):1405–1411.`,
    `Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. New England Journal of Medicine. 2000;343(2):94–99.`,
    `Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848.`,
    `Vaccaro AR, Lehman RA, Hurlbert RJ, et al. A new classification of thoracolumbar injuries: the importance of injury morphology, the integrity of the posterior ligamentous complex, and neurologic status. Spine. 2005;30(20):2325–2333.`,
    `Vaccaro AR, Hulbert RJ, Patel AA, et al. The subaxial cervical spine injury classification system: a novel approach to recognize the importance of morphology, neurology, and integrity of the disco-ligamentous complex. Spine. 2007;32(21):2365–2374.`,
    `Denis F. The three column spine and its significance in the classification of acute thoracolumbar spinal injuries. Spine. 1983;8(8):817–831.`,
    `World Health Organization and International Spinal Cord Society. International Perspectives on Spinal Cord Injury. Geneva: World Health Organization; 2013.`,
    `Kwon BK, Tetreault LA, Martin AR, et al. A clinical practice guideline for the management of patients with acute spinal cord injury: recommendations on hemodynamic management. Global Spine Journal. 2024;14(3 Suppl).`,
    `Consortium for Spinal Cord Medicine. Evaluation and Management of Autonomic Dysreflexia and Other Autonomic Dysfunctions: Preventing the Highs and Lows. Clinical Practice Guideline. Washington, DC: Paralyzed Veterans of America; 2020.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on spinal injury.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist is brought in after a crash. He is alert. Blood pressure is 78/40 mmHg, pulse 52/min, and his skin is warm and dry. He cannot move his arms or legs below the shoulders. FAST and chest radiograph are negative and pelvic and limb examination is normal. After 1 litre of crystalloid the blood pressure is 82/44 mmHg. What is the most appropriate next step?`,
      options: [
        `Give a further 3 litres of crystalloid rapidly`,
        `Transfuse 2 units of O-negative blood`,
        `Start a vasopressor such as noradrenaline with arterial monitoring`,
        `Give methylprednisolone 30 mg/kg as a bolus`,
        `Proceed to immediate laparotomy`,
      ],
      correctAnswer: 2,
      explanation: `Hypotension with bradycardia and warm skin after a cervical cord injury, with haemorrhage reasonably excluded, is neurogenic shock from loss of sympathetic tone. Once euvolaemia is reached, further fluid is ineffective and risks pulmonary oedema, so a vasopressor with alpha and beta activity such as noradrenaline is indicated. Blood transfusion and laparotomy are for haemorrhage, which the negative FAST and examination make unlikely. Methylprednisolone is not a treatment for shock and is not routinely recommended.`,
    },
    {
      id: 'q2',
      question: `A 35-year-old man fell from a palm tree 3 hours ago. He has no voluntary movement or sensation below the nipple line, absent reflexes in the legs and absent bulbocavernosus reflex. Perianal sensation and anal contraction are absent. What is the most accurate statement about his injury at this stage?`,
      options: [
        `He may be in spinal shock, so completeness cannot yet be confirmed`,
        `The injury is definitely complete and recovery is impossible`,
        `The absent reflexes indicate a cauda equina lesion`,
        `He has neurogenic shock and needs vasopressors`,
        `The findings indicate an anterior cord syndrome`,
      ],
      correctAnswer: 0,
      explanation: `Three hours after injury, flaccid areflexia with an absent bulbocavernosus reflex indicates spinal shock, during which completeness cannot be confidently judged. Return of the bulbocavernosus reflex, usually within 1–3 days, with persisting absence of sacral function would strongly suggest a complete injury. A T4 level is far above the cauda equina. Neurogenic shock is a haemodynamic diagnosis and no blood pressure is given. Anterior cord syndrome spares proprioception and does not abolish all sensation.`,
    },
    {
      id: 'q3',
      question: `On day 4 after a C6 injury a patient has: elbow flexors 5, wrist extensors 4, elbow extensors 2, finger flexors 1, finger abductors 0 and lower limb key muscles all 0. Light touch and pinprick are absent below C6, but he feels pinprick around the anus. Voluntary anal contraction and deep anal pressure are absent. What is his AIS grade?`,
      options: [
        `AIS A`,
        `AIS C`,
        `AIS D`,
        `AIS E`,
        `AIS B`,
      ],
      correctAnswer: 4,
      explanation: `Preserved pinprick at S4–S5 is sacral sparing, so the injury is incomplete and cannot be AIS A. The motor level is C6. His elbow extensor (C7) and finger flexor (C8) activity lies within three levels of it, and he has no voluntary anal contraction, so he does not meet the criteria for motor incompleteness: he is AIS B. AIS C and D need voluntary anal contraction or motor function more than three levels below the motor level. AIS E means normal function after a prior deficit.`,
    },
    {
      id: 'q4',
      question: `A 68-year-old man trips and strikes his forehead on a step. He complains of burning pain in both hands. Power is 2/5 in the hands and 3/5 at the elbows, but 4/5 throughout the legs. Perianal sensation is preserved. CT shows multilevel spondylosis without fracture. Which syndrome is most likely?`,
      options: [
        `Anterior cord syndrome`,
        `Central cord syndrome`,
        `Brown-Séquard syndrome`,
        `Posterior cord syndrome`,
        `Conus medullaris syndrome`,
      ],
      correctAnswer: 1,
      explanation: `Hyperextension in an older spondylotic neck with arm weakness greater than leg weakness, worst in the hands, and sacral sparing is classic central cord syndrome, explained by the medial lamination of arm fibres in the corticospinal tract. Anterior cord syndrome causes bilateral paralysis of arms and legs with loss of pain and temperature. Brown-Séquard is unilateral. Posterior cord syndrome affects proprioception with preserved power. Conus lesions affect the sacral segments, not the hands.`,
    },
    {
      id: 'q5',
      question: `A 22-year-old man was stabbed in the back to the right of the midline at the mid-thoracic level. He has weakness of the right leg with loss of vibration and joint position sense on the right, and loss of pain and temperature sensation in the left leg. What is the expected prognosis?`,
      options: [
        `The worst of all incomplete syndromes, with little chance of walking`,
        `Recovery depends mainly on urgent methylprednisolone`,
        `He will remain wheelchair dependent because of the thoracic level`,
        `The best of the incomplete syndromes; most patients regain walking`,
        `Recovery is limited to the arms`,
      ],
      correctAnswer: 3,
      explanation: `Ipsilateral motor and dorsal column loss with contralateral spinothalamic loss is Brown-Séquard syndrome, a hemisection typical of stab wounds. It carries the best prognosis of the incomplete syndromes, and most patients walk again. Anterior cord syndrome, not Brown-Séquard, has the worst outlook. Steroids are not indicated in penetrating spinal injury. A thoracic level does not condemn an incomplete injury to wheelchair use, and the arms are not affected by a thoracic lesion.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old man with a T12 burst fracture is found to have a posterior ligamentous complex injury on MRI and an incomplete cauda equina injury. Using TLICS, what is the most appropriate recommendation?`,
      options: [
        `Surgical decompression and stabilisation`,
        `Bed rest and postural reduction for 6 weeks`,
        `Thoracolumbar brace and early mobilisation`,
        `Observation with repeat MRI in 2 weeks`,
        `Halo vest immobilisation`,
      ],
      correctAnswer: 0,
      explanation: `TLICS scores burst morphology 2, an injured posterior ligamentous complex 3 and an incomplete cord or cauda equina injury 3, giving a total of eight; a score of 5 or more supports surgery, and an incomplete neurological injury with an unstable column benefits from decompression and stabilisation. Bracing and bed rest are suitable for scores of 3 or less. Delaying for repeat MRI wastes the window for neurological recovery. A halo vest immobilises the cervical spine, not the thoracolumbar junction.`,
    },
    {
      id: 'q7',
      question: `A 30-year-old woman with a complete C6 injury 6 months ago develops a pounding headache, sweating and flushing of the face during a ward round. Her blood pressure is 170/100 mmHg (usual 100/60 mmHg) and pulse 50/min. What is the first action?`,
      options: [
        `Give sublingual nifedipine immediately`,
        `Lay her flat and raise the legs`,
        `Sit her upright and check her bladder catheter for blockage`,
        `Arrange an urgent CT scan of the brain`,
        `Give intravenous labetalol`,
      ],
      correctAnswer: 2,
      explanation: `This is autonomic dysreflexia, a sympathetic surge below a lesion above T6 triggered by a noxious stimulus, most often bladder distension. The first steps are to sit her upright with legs dependent, loosen clothing and look for the trigger, starting with the catheter. Drugs are used only if hypertension persists after these measures. Lying flat with legs raised worsens the hypertension. CT brain may be needed if a haemorrhage is suspected, but not before treating the cause.`,
    },
    {
      id: 'q8',
      question: `A 25-year-old man with a C5 cord injury was intubated on admission. On the sixth day he needs reintubation for sputum retention. Which induction drug combination should be avoided?`,
      options: [
        `Propofol and rocuronium`,
        `Ketamine and rocuronium`,
        `Etomidate and atracurium`,
        `Midazolam, fentanyl and vecuronium`,
        `Thiopentone and suxamethonium`,
      ],
      correctAnswer: 4,
      explanation: `From about the third day after SCI, denervated muscle develops extrajunctional acetylcholine receptors, and suxamethonium can cause a massive potassium release with cardiac arrest. It is safe only in the first 48–72 hours. Non-depolarising relaxants such as rocuronium, atracurium and vecuronium do not cause this effect. The induction agents in the other options are acceptable with appropriate haemodynamic care. Atropine should also be available because airway manipulation can cause severe bradycardia in cervical injuries.`,
    },
    {
      id: 'q9',
      question: `An alert, sober 45-year-old woman was the driver in a low-speed rear-end collision. She walked into the emergency department and now sits in the waiting area. She has mild neck pain, no midline tenderness, no limb symptoms, and can actively rotate her neck 45 degrees to each side. What does the Canadian C-spine rule indicate?`,
      options: [
        `CT of the cervical spine is required`,
        `No cervical imaging is required`,
        `Plain radiographs including an odontoid view are required`,
        `MRI is required to exclude ligament injury`,
        `She should stay in a collar for 2 weeks and then be imaged`,
      ],
      correctAnswer: 1,
      explanation: `She has no high-risk factor (age under 65, no dangerous mechanism, no paraesthesia), she has low-risk factors (simple rear-end collision, ambulatory, sitting, no midline tenderness), and she can rotate her neck 45 degrees each way. Under the Canadian C-spine rule no imaging is required. Imaging with CT, radiographs or MRI would add radiation, cost and delay without benefit. Prolonged collar use is unnecessary and causes stiffness.`,
    },
    {
      id: 'q10',
      question: `A lateral cervical radiograph of a man injured in a rollover crash shows anterior displacement of C5 on C6 by about 60% of the vertebral body width. He has a complete motor deficit below C6. What injury does this suggest?`,
      options: [
        `Unilateral facet dislocation`,
        `Anterior wedge compression fracture`,
        `Hangman's fracture`,
        `Bilateral facet dislocation`,
        `Clay shoveller's fracture`,
      ],
      correctAnswer: 3,
      explanation: `Anterior translation of more than half a vertebral body width suggests bilateral facet dislocation, a highly unstable flexion injury often associated with complete cord injury. A unilateral facet dislocation typically produces translation of about a quarter of the body width, with rotation. A wedge fracture causes loss of anterior height without translation. A hangman's fracture involves the pars of C2. A clay shoveller's fracture is a stable avulsion of a lower cervical or upper thoracic spinous process.`,
    },
    {
      id: 'q11',
      question: `A 32-year-old man has a complete C5 cord injury with bilateral C5–C6 facet dislocation on CT. He is awake, cooperative and haemodynamically stable. The hospital has MRI available within the day. Which statement best reflects current practice regarding closed reduction?`,
      options: [
        `Closed reduction is contraindicated in complete injuries`,
        `Closed reduction with skull tongs and incremental weights, with serial neurological and radiographic checks, is reasonable without delay`,
        `Reduction should be delayed for 2 weeks until cord oedema settles`,
        `Reduction should be performed under general anaesthesia with rapid application of maximum weight`,
        `Reduction is unnecessary because complete injuries never recover`,
      ],
      correctAnswer: 1,
      explanation: `In an awake, examinable patient, many surgeons proceed with early closed reduction using tongs and incremental weights, checking neurology and radiographs after each increase, because the patient can report new symptoms. Debate concerns whether MRI is needed first, mainly in obtunded patients. Reduction is not contraindicated in complete injuries, as root recovery at the level is valuable. Delay prolongs cord compression. Rapid heavy traction under anaesthesia removes the neurological monitoring that makes closed reduction safe.`,
    },
    {
      id: 'q12',
      question: `A resident proposes high-dose methylprednisolone for a 24-year-old man with an incomplete C6 injury seen 12 hours after a fall. What is the most appropriate response?`,
      options: [
        `Agree, because NASCIS II proved a large benefit at any time point`,
        `Agree, but give it for 48 hours because he presented late`,
        `Agree, because steroids reduce pressure injuries`,
        `Disagree, because steroids are contraindicated in cervical injuries`,
        `Disagree, because no guideline supports starting methylprednisolone more than 8 hours after injury`,
      ],
      correctAnswer: 4,
      explanation: `Any possible benefit of methylprednisolone in NASCIS II came from a post hoc subgroup started within 8 hours. Beyond 8 hours, guidelines recommend against it, while the AANS/CNS guideline recommends against it altogether and the AO Spine 2017 guideline suggests against starting it after 8 hours. The NASCIS III 48-hour regimen applied to patients starting at 3–8 hours, not 12. Steroids increase infection and complications rather than preventing pressure injuries. Cervical level itself is not the reason to avoid them.`,
    },
    {
      id: 'q13',
      question: `A 26-year-old man with an incomplete C5 cord injury and persistent disc compression on MRI is admitted at 6 hours. A spinal surgeon and theatre are available today, and implants have been purchased. What does the best available evidence suggest about timing of decompression?`,
      options: [
        `Decompression within 24 hours is associated with better neurological recovery`,
        `Surgery should be delayed at least 5 days to allow cord oedema to settle`,
        `Timing of surgery has no relation to outcome`,
        `Decompression should be avoided in incomplete injuries`,
        `Surgery should be performed only after neurological recovery has plateaued`,
      ],
      correctAnswer: 0,
      explanation: `STASCIS showed that patients with cervical SCI decompressed within 24 hours were more likely to improve by two or more AIS grades than those operated on later, without more complications, and the AO Spine 2017 guideline suggests early surgery. Deliberate delay leaves the cord compressed and has no proven benefit. Incomplete injuries with ongoing compression are the patients who stand to gain the most from decompression, so avoiding or postponing surgery is inappropriate.`,
    },
    {
      id: 'q14',
      question: `A patient with a T12 fracture has saddle anaesthesia, a flaccid bladder with retention, absent anal reflex and also bilateral extensor plantar responses. Leg weakness is mild and symmetrical. Which lesion best explains these findings?`,
      options: [
        `Cauda equina syndrome`,
        `Central cord syndrome`,
        `Anterior cord syndrome`,
        `Conus medullaris syndrome`,
        `Brown-Séquard syndrome`,
      ],
      correctAnswer: 3,
      explanation: `A T12–L1 fracture injures the conus, which produces early symmetrical sacral dysfunction (saddle anaesthesia, areflexic bladder and bowel) with mixed upper motor neurone signs such as extensor plantars. Cauda equina lesions are purely lower motor neurone, usually asymmetrical and accompanied by root pain. Central and anterior cord syndromes arise higher in the cord with prominent motor deficits. Brown-Séquard is asymmetrical, with ipsilateral motor and contralateral pain loss.`,
    },
    {
      id: 'q15',
      question: `A 55-year-old man with long-standing ankylosing spondylitis and a fixed flexed neck falls from a chair and complains of new neck pain. Lateral radiograph is difficult to interpret. He has no neurological deficit. What is the most appropriate management?`,
      options: [
        `Reassure and discharge because the spine is fused`,
        `Apply a collar after straightening the neck into neutral`,
        `Immobilise in his usual flexed posture and image the whole spine with CT and MRI`,
        `Apply cervical traction with 10 kg weights`,
        `Request flexion and extension radiographs`,
      ],
      correctAnswer: 2,
      explanation: `In ankylosing spondylitis the rigid spine fractures like a long bone after minor trauma; these fractures are unstable, often missed on plain films and associated with epidural haematoma. He should be immobilised in his pre-injury posture, using pads, and imaged with CT and MRI of the whole spine. Forcing the neck into neutral can displace the fracture and injure the cord. Traction and flexion-extension views are dangerous, and discharge risks catastrophic delayed injury.`,
    },
    {
      id: 'q16',
      question: `On the second day after a complete T6 paraplegia from a road crash, a 30-year-old man is stable with no bleeding. The ward has no pneumatic compression devices. Which thromboprophylaxis plan is most appropriate?`,
      options: [
        `No prophylaxis until he starts mobilising in a wheelchair`,
        `Aspirin 75 mg daily for 2 weeks`,
        `Prophylactic inferior vena cava filter`,
        `Low-molecular-weight heparin started now and continued for about 12 weeks`,
        `Unfractionated heparin 5000 units once daily for 1 week`,
      ],
      correctAnswer: 3,
      explanation: `SCI carries one of the highest risks of venous thromboembolism. Low-molecular-weight heparin should begin within 72 hours once bleeding is controlled and continue for about 12 weeks in complete motor injuries. Waiting for mobilisation leaves him unprotected during the period of greatest risk. Aspirin alone is inadequate. Once-daily unfractionated heparin for a week is under-dosed and too short. Filters are reserved for patients who cannot be anticoagulated, not used prophylactically.`,
    },
    {
      id: 'q17',
      question: `A 19-year-old man has a complete C4 cord injury. On the second day his respiratory rate rises from 18 to 32/min, his abdomen moves outward while his chest moves in on inspiration, and his vital capacity falls from 1.6 to 0.9 litres. SpO2 is 93% on oxygen. What is the most appropriate step?`,
      options: [
        `Elective intubation and mechanical ventilation`,
        `Increase oxygen and reassess in 6 hours`,
        `Start nebulised salbutamol and observe`,
        `Apply a tight abdominal binder in the supine position`,
        `Give intravenous furosemide`,
      ],
      correctAnswer: 0,
      explanation: `A rapidly falling vital capacity, now below about 15 mL/kg, with tachypnoea and paradoxical breathing indicates impending respiratory failure, often from ascending cord oedema in the first days. Controlled intubation before collapse is safer than an emergency procedure. Extra oxygen masks hypoventilation without treating it. Bronchodilators and diuretics do not address muscle failure. An abdominal binder helps tetraplegic patients when sitting but, applied tightly while supine, it can impair diaphragmatic excursion.`,
    },
    {
      id: 'q18',
      question: `A 6-year-old boy is hit by a car. He has weakness in all four limbs, but CT of the cervical spine is normal. Which statement is most correct?`,
      options: [
        `The weakness must be functional because the CT is normal`,
        `Plain radiographs are more sensitive than CT and should be done`,
        `This may be SCIWORA, and MRI is the key investigation`,
        `Cervical injuries in young children occur mainly at C6–C7`,
        `Pseudosubluxation of C2 on C3 confirms ligamentous injury`,
      ],
      correctAnswer: 2,
      explanation: `The elastic paediatric spine can deform enough to injure the cord without a fracture, giving SCIWORA; MRI often shows cord or ligament injury and guides management. A normal CT does not make the deficit functional. Plain radiographs are less sensitive than CT. In young children injuries cluster in the upper cervical spine because of the large head and lax ligaments. Pseudosubluxation of C2 on C3 is a normal finding in young children, not evidence of injury.`,
    },
    {
      id: 'q19',
      question: `A 33-year-old man with a T10 paraplegia, managed non-operatively in a district hospital, develops a deep sacral pressure injury in the second week. Which factor in his care would most likely have prevented it?`,
      options: [
        `Prophylactic antibiotics`,
        `A urinary catheter changed weekly`,
        `High-dose vitamin C supplements`,
        `Routine topical antiseptic on the sacral skin`,
        `Two-hourly turning with skin inspection from the day of admission`,
      ],
      correctAnswer: 4,
      explanation: `Pressure injuries develop within hours in insensate, immobile patients, and the essential preventive measure is regular repositioning, at least every 2 hours, with skin inspection, off-loading of bony prominences and good nutrition. Antibiotics do not prevent pressure necrosis and promote resistance. Catheter changes affect urinary infection rather than pressure injury, although moisture control matters. Vitamin supplements and topical antiseptics have no proven preventive role when the underlying pressure is not relieved.`,
    },
    {
      id: 'q20',
      question: `A trauma CT shows a fracture of the dens at its base (waist), displaced 6 mm, in a 78-year-old woman with no neurological deficit. What is the classification and its main clinical concern?`,
      options: [
        `Type I, with a high risk of cord injury`,
        `Type II, with a high risk of non-union`,
        `Type III, with a high risk of non-union`,
        `Hangman's fracture, with a high risk of cord compression`,
        `Jefferson fracture, with a high risk of vertebral artery injury`,
      ],
      correctAnswer: 1,
      explanation: `A fracture through the waist or base of the dens is a type II odontoid fracture, the commonest cervical fracture in older adults. Its blood supply is poor, and non-union is common, particularly with displacement and advanced age, so surgery or rigid immobilisation is considered. Type I fractures are tip avulsions and type III fractures extend into the C2 body and usually heal. A hangman's fracture involves the pars of C2, and a Jefferson fracture is a burst of C1.`,
    },
    {
      id: 'q21',
      question: `A 29-year-old man has a complete T4 paraplegia after a fall. Six weeks after injury he still has an indwelling urethral catheter. He is now stable, has good hand function and a cooperative family. What is the preferred long-term bladder management?`,
      options: [
        `Keep the indwelling urethral catheter, changed monthly`,
        `Perform an early suprapubic cystostomy for all patients`,
        `Rely on reflex voiding into a pad without assessment`,
        `Give an alpha-agonist to improve sphincter tone`,
        `Clean intermittent self-catheterisation four to six times daily`,
      ],
      correctAnswer: 4,
      explanation: `Clean intermittent catheterisation is the preferred long-term method in patients with adequate hand function, because it lowers rates of infection, stones and upper tract damage compared with indwelling catheters. A long-term urethral catheter causes urethral injury and recurrent infection. Suprapubic catheters are useful for selected patients, not all. Unassessed reflex voiding risks high bladder pressures from detrusor sphincter dyssynergia. An alpha-agonist would increase outlet resistance and worsen retention.`,
    },
    {
      id: 'q22',
      question: `A 24-year-old man with a complete C6 tetraplegia asks what he can expect to achieve with good rehabilitation. Which outcome is most realistic?`,
      options: [
        `Independent walking with ankle-foot orthoses`,
        `Ventilator dependence and a power wheelchair with chin control`,
        `Tenodesis grip, self-feeding with aids and use of an adapted manual wheelchair`,
        `Full hand function with independent fine motor tasks`,
        `Standing and walking in a reciprocating gait orthosis for community distances`,
      ],
      correctAnswer: 2,
      explanation: `At the C6 level wrist extension is preserved, so passive finger flexion on wrist extension (tenodesis) gives a functional grip. Patients can feed themselves with aids, often propel an adapted manual wheelchair, perform some transfers and may drive an adapted car. Ventilator dependence occurs with lesions at or above C3. Full hand function requires C8 and T1. Walking with orthoses is a realistic goal only for low thoracic and lumbar injuries.`,
    },
    {
      id: 'q23',
      question: `A 26-year-old woman, 32 weeks pregnant, is immobilised on a spinal board after a crash. Her blood pressure falls from 110/70 to 80/50 mmHg when she is laid supine. There is no external bleeding. What is the most appropriate immediate action?`,
      options: [
        `Remove the collar and turn her fully onto her left side`,
        `Tilt the whole spinal board to the left or displace the uterus manually`,
        `Give vasopressors for presumed neurogenic shock`,
        `Arrange urgent caesarean section`,
        `Raise the head of the trolley to 45 degrees`,
      ],
      correctAnswer: 1,
      explanation: `After about 20 weeks the gravid uterus compresses the inferior vena cava in the supine position, reducing venous return. Tilting the entire board 15–30 degrees to the left, or manual uterine displacement, relieves this while keeping the spine aligned. Removing the collar and turning freely abandons spinal precautions. Vasopressors before correcting caval compression and excluding bleeding are inappropriate. Caesarean section is not the first step, and head-up tilt reduces venous return further.`,
    },
    {
      id: 'q24',
      question: `In a district hospital with no CT, a 30-year-old man has neck pain and midline tenderness after a fall but no neurological deficit. A lateral cervical radiograph shows C1 to C6 only. What should be done next?`,
      options: [
        `Obtain further views, such as a swimmer's view, to show the C7–T1 junction`,
        `Remove the collar because no fracture is visible`,
        `Request flexion and extension views immediately`,
        `Perform a lumbar puncture to exclude cord injury`,
        `Start skull traction empirically`,
      ],
      correctAnswer: 0,
      explanation: `A lateral cervical film is inadequate unless it shows the C7–T1 junction, where injuries are often missed. A swimmer's view or gentle downward traction on the arms is used, along with anteroposterior and open-mouth odontoid views. Removing the collar on an incomplete series risks missing an unstable injury. Flexion and extension views are unsafe in the acute painful neck. Lumbar puncture has no role, and traction without a diagnosis is inappropriate.`,
    },
    {
      id: 'q25',
      question: `A 34-year-old man with an incomplete T8 cord injury managed non-operatively was improving. On day 3 of admission his leg power falls from 3/5 to 1/5 and his sensory level rises. What is the most appropriate response?`,
      options: [
        `Reassure him that fluctuations are normal in spinal shock`,
        `Increase his analgesia and reassess the next morning`,
        `Start methylprednisolone and observe`,
        `Arrange urgent MRI and surgical review for possible decompression`,
        `Begin physiotherapy to strengthen the legs`,
      ],
      correctAnswer: 3,
      explanation: `Neurological deterioration after admission is a surgical emergency. Causes include epidural haematoma, loss of alignment, retropulsion of fragments, cord oedema or hypotension, and urgent MRI with surgical review is required, with blood pressure and oxygenation checked at the same time. Spinal shock does not cause late progressive loss after recovery has begun. Waiting overnight risks permanent loss. Steroids are not indicated at this stage, and physiotherapy does not address compression.`,
    },
  ],
};

export default article;
