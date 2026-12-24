import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `The Glasgow Coma Scale: Assessment, Interpretation and Use in Acute Care`,

  overview: `The Glasgow Coma Scale (GCS) is the most widely used clinical tool in the world for describing the level of consciousness. It was published in 1974 by Graham Teasdale and Bryan Jennett, two neurosurgeons at the Institute of Neurological Sciences in Glasgow, as "a practical scale" that nurses and doctors of any grade could use at the bedside to assess and record impaired consciousness, mainly after head injury. Half a century later it sits at the centre of the primary survey in trauma (the "D" of ABCDE), the triage of head injury, decisions on airway protection and CT scanning, neurosurgical referral, the severity classification of traumatic brain injury (TBI), prognostic models, sepsis scores and countless research protocols.

For the surgeon in Nigeria and the rest of West Africa the GCS is not an abstract scoring exercise. Road traffic crashes, especially those involving commercial motorcycles, assault, falls and gunshot injuries bring a steady stream of head-injured patients to every emergency department. Many arrive late, without prehospital care, sometimes after transfer from a peripheral hospital. CT scanning may be unavailable, unaffordable or delayed, and the neurosurgical team may be in another city. In that setting a carefully performed, well-documented, repeated GCS is often the most important single piece of information the team has. It tells you how ill the patient is now, whether the patient is getting better or worse, and when you must act.

The scale looks simple: three components (eye opening, verbal response and motor response) scored 1–4, 1–5 and 1–6, giving a total of 3–15, but errors in its use are common and consequential. Students apply the wrong stimulus, score the worst rather than the best response, mistake a flexion withdrawal for localisation, give an intubated patient a verbal score of 1 and call the total "meaningful", or report "GCS 10" without saying how it was made up. Each of these errors can lead to a wrong decision about intubation, scanning, transfer or surgery.

This lecture covers the history and philosophy of the scale; the anatomy and physiology of consciousness and the pathophysiology of coma, including brain herniation; each component of the scale in detail, using the standardised terminology issued by the Glasgow team in 2014; the structured method of assessment (check, observe, stimulate, rate); how to record and communicate the result; the GCS-Pupils score; the use of the GCS in head injury triage, imaging and airway decisions; its use outside trauma; its limitations and confounders; paediatric versions and the Blantyre Coma Scale; special groups such as the elderly and pregnant women; alternative scales such as AVPU and the FOUR score; prognosis; and practical use in resource-limited settings.

Throughout, remember the three principles the authors themselves emphasised: describe each component separately, record the best response, and watch the trend over time. A single number is a snapshot; a series of carefully recorded component scores is a story.`,

  learningObjectives: [
    `Describe the anatomical and physiological basis of consciousness and the mechanisms by which structural, metabolic and toxic disorders produce coma.`,
    `State the three components of the Glasgow Coma Scale with each response level and its score, using the 2014 standardised terminology.`,
    `Perform a GCS assessment correctly using the structured approach (check, observe, stimulate, rate), including the correct peripheral and central stimuli.`,
    `Record and communicate the GCS as component scores, handle non-testable components correctly, and calculate the GCS-Pupils score.`,
    `Apply the GCS to the classification of traumatic brain injury, to decisions on airway protection, CT imaging, observation frequency and neurosurgical referral, and recognise significant deterioration.`,
    `Identify the confounders and limitations of the GCS, and choose and apply appropriate alternatives in infants and children (paediatric GCS, Blantyre Coma Scale) and in other settings (AVPU, FOUR score).`,
    `Explain the prognostic value of the GCS, particularly the motor score, and its proper use in resource-limited settings without routine CT.`,
  ],

  sections: [
    {
      title: `History and Purpose of the Scale`,
      content: `Before 1974 the level of consciousness was described with words such as "drowsy", "obtunded", "stuporose", "semicomatose" and "comatose". These terms meant different things to different observers, could not be compared between hospitals, and made it hard to tell whether a patient was changing. Teasdale and Jennett set out to replace them with a description of what the patient actually does in response to defined stimuli.`,
      subsections: [
        {
          title: `The original scale and its revisions`,
          content: `The 1974 Lancet paper described three independent aspects of behaviour: eye opening, verbal performance and motor responsiveness. The original motor scale had five levels and did not separate normal from abnormal flexion. In 1976 a sixth motor level was added by splitting flexion into normal flexion (withdrawal) and abnormal flexion, which produced the 15-point total familiar today.

The authors originally intended the scale to be used as a profile of three responses rather than as a single sum. The total score was introduced later, mainly for research and for grouping patients, and it remains useful, but it discards information. Two patients with a total of 8 may be very different: one may open the eyes to sound, make no sound at all and withdraw from pressure (E3 V1 M4), while another has eyes closed, only moans, but localises (E1 V2 M5). The motor score in particular carries far more prognostic weight than the others.

In 2014, to mark the fortieth anniversary of the scale, Teasdale and colleagues published a review in Lancet Neurology together with a standardised structured approach to assessment. This introduced clearer terminology (for example "to pressure" instead of "to pain" and "abnormal flexion" in place of "decorticate"), recommended specific stimuli, and introduced the practice of recording non-testable components as NT rather than as a score of 1.`,
        },
        {
          title: `Why the scale succeeded`,
          content: `The GCS spread across the world because it has several practical virtues:

- It needs no equipment, only a voice and a hand.
- It can be taught to nurses, paramedics, students and doctors in a short session.
- It has good inter-observer agreement when observers are trained and use the standard approach, and poor agreement when they are not.
- It is sensitive to change, so repeated measurements reveal deterioration early.
- It is a common language between the emergency department, the ward, the theatre, the intensive care unit and the neurosurgeon on the telephone.

Its weaknesses, discussed later, are that it does not assess brainstem reflexes (other than indirectly), is hard to apply in intubated, aphasic, very young or sedated patients, and is easily distorted by drugs, alcohol, hypoxia and hypotension.`,
        },
      ],
    },
    {
      title: `Consciousness: Anatomy, Physiology and Coma`,
      content: `To interpret the GCS sensibly you must understand what it is measuring. Consciousness has two components. **Arousal** (wakefulness) is the state of being awake, with eyes open and sleep–wake cycles; it depends on the brainstem and diencephalon. **Awareness** (content of consciousness) is the capacity to perceive oneself and the environment, think, speak and act purposefully; it depends on the cerebral cortex and its connections. The eye-opening score mostly reflects arousal, while the verbal and motor scores reflect awareness and the integrity of the motor pathways.`,
      subsections: [
        {
          title: `The ascending reticular activating system`,
          content: `Arousal is maintained by the ascending reticular activating system (ARAS), a network of neurones in the tegmentum of the upper pons and midbrain. Its projections pass through the thalamus (especially the intralaminar nuclei) and the hypothalamus to the whole cerebral cortex. Cholinergic, noradrenergic (locus coeruleus), serotonergic (raphe nuclei), dopaminergic and histaminergic pathways all contribute.

Coma results from one of two kinds of lesion:

- Damage to or compression of the ARAS in the upper brainstem or diencephalon, even if small. A brainstem haemorrhage the size of a fingertip can produce deep coma.
- Diffuse, bilateral dysfunction of the cerebral hemispheres. A unilateral hemispheric lesion does not cause coma unless it is large enough to compress the opposite hemisphere or the brainstem.

This explains why a large extradural haematoma causes a fall in GCS: as it enlarges it shifts the brain, compresses the diencephalon and midbrain, and finally herniates the medial temporal lobe through the tentorial hiatus.`,
        },
        {
          title: `Causes of reduced consciousness`,
          content: `A practical classification divides causes into structural, metabolic or toxic, and others.

| Category | Examples | Clues |
|---|---|---|
| Structural, supratentorial | Extradural, subdural or intracerebral haematoma, contusion, tumour, abscess, large infarct | Lateralising signs, unequal pupils, history of trauma |
| Structural, infratentorial | Brainstem or cerebellar haemorrhage or infarct, posterior fossa tumour | Cranial nerve palsies, abnormal eye movements, early respiratory change |
| Diffuse injury | Diffuse axonal injury, hypoxic–ischaemic injury after cardiac arrest | High-energy mechanism, coma from the moment of injury |
| Metabolic | Hypoglycaemia, hyperglycaemic states, uraemia, hepatic encephalopathy, hyponatraemia, hypercapnia | Symmetrical signs, flap, abnormal blood tests |
| Toxic | Alcohol, opioids, benzodiazepines, organophosphates, carbon monoxide | History, pinpoint pupils, smell, response to antidote |
| Infective | Meningitis, encephalitis, cerebral malaria, sepsis | Fever, neck stiffness, parasitaemia |
| Others | Postictal state, non-convulsive status epilepticus, hypothermia, hypertensive encephalopathy, eclampsia | Witnessed seizure, very high blood pressure, pregnancy |

In a trauma patient never assume that a low GCS is due to the head injury alone. Hypoxia, shock, hypoglycaemia and alcohol commonly coexist and are correctable; the "D" of the primary survey always follows A, B and C for this reason.`,
        },
        {
          title: `Intracranial pressure and the Monro–Kellie doctrine`,
          content: `The skull is a rigid box containing brain (about 80% of the volume), blood (about 10%) and cerebrospinal fluid (about 10%). The Monro–Kellie doctrine states that the total volume is fixed, so an increase in one component, or a new mass such as a haematoma, must be balanced by a decrease in another. Early on, CSF is displaced into the spinal theca and venous blood is squeezed out, and intracranial pressure (ICP) stays near normal. When these compensatory reserves are exhausted, ICP rises steeply with small further increases in volume.

Cerebral perfusion pressure (CPP) equals mean arterial pressure minus ICP. As ICP rises, CPP falls, the brain becomes ischaemic, swelling worsens, and a vicious circle follows. This is why hypotension is so damaging in head injury: a single episode of systolic pressure below 90 mmHg in a patient with severe TBI is associated with markedly worse outcome, and hypoxia has a similar effect. These secondary insults are what the trauma team can prevent.`,
        },
        {
          title: `Herniation syndromes and the GCS`,
          content: `The fall in consciousness that accompanies raised ICP follows recognisable patterns.

- **Uncal (transtentorial) herniation.** The medial temporal lobe (uncus) is pushed through the tentorial hiatus, compressing the ipsilateral oculomotor nerve and the midbrain. The pupil on the side of the mass dilates and becomes sluggish then fixed, consciousness falls, and contralateral hemiparesis develops (sometimes ipsilateral, the false localising sign of Kernohan's notch). The motor score falls from localising to flexion, then to extension.
- **Central herniation.** Diffuse or bilateral swelling pushes the diencephalon and midbrain downward. Small reactive pupils become mid-position and fixed, and breathing changes from Cheyne–Stokes pattern to central hyperventilation and then irregular breathing.
- **Tonsillar herniation.** The cerebellar tonsils are forced through the foramen magnum, compressing the medulla. Respiratory arrest follows, often suddenly.
- **Subfalcine herniation.** The cingulate gyrus is pushed under the falx; it may compress the anterior cerebral artery.

The **Cushing response** (hypertension, bradycardia and irregular respiration) is a late sign of brainstem compression. Do not wait for it. A falling GCS with a dilating pupil is already an emergency.`,
        },
      ],
    },
    {
      title: `The Three Components of the Scale`,
      content: `Each component is assessed separately and the best response is recorded. The table below uses the standardised terms recommended by the Glasgow team in 2014, with the older terms in brackets where they differ.`,
      subsections: [
        {
          title: `Eye opening (E), scored 1–4`,
          content: `| Score | Response | Criterion |
|---|---|---|
| 4 | Spontaneous | Eyes open before any stimulus |
| 3 | To sound (to speech) | Eyes open after spoken or shouted request |
| 2 | To pressure (to pain) | Eyes open after fingertip pressure |
| 1 | None | No eye opening despite adequate stimulus, with no interfering factor |
| NT | Non-testable | Eyes closed by a local factor such as severe periorbital swelling |

Eye opening tests arousal. Note three subtleties. First, "spontaneous" means the eyes are already open when you arrive, not that the patient opens them when you speak. Second, a patient with eyes open does not necessarily understand anything; patients in a vegetative state open their eyes spontaneously. Third, if the eyes are swollen shut by facial trauma, the score is NT, not 1, because the patient may be fully awake behind the swelling.`,
        },
        {
          title: `Verbal response (V), scored 1–5`,
          content: `| Score | Response | Criterion |
|---|---|---|
| 5 | Oriented | Correctly gives name, place and month (or year) |
| 4 | Confused | Not oriented but converses in sentences |
| 3 | Words (inappropriate words) | Intelligible single words, no conversational exchange |
| 2 | Sounds (incomprehensible sounds) | Moans or groans only |
| 1 | None | No audible response, with no interfering factor |
| NT | Non-testable | Intubated, tracheostomy, severe facial injury or other barrier |

Orientation is tested with three questions: who the patient is, where the patient is, and the month. Asking the year is acceptable if the month is uncertain. The patient must answer all correctly to score 5. "Confused" means the patient talks in sentences but gets one or more answers wrong. "Words" means isolated words or phrases, often shouted or profane, without conversation. "Sounds" are moans and groans without recognisable words.

In a Nigerian emergency department, ask the questions in a language the patient speaks. A patient who speaks only Igbo, Hausa, Yoruba or Pidgin and is questioned in English may be scored as confused or as making no words while fully oriented. Use a relative or a staff member as an interpreter, and record it.`,
        },
        {
          title: `Motor response (M), scored 1–6`,
          content: `| Score | Response | Criterion |
|---|---|---|
| 6 | Obeys commands | Performs a two-part request, such as squeezing and then releasing the hand |
| 5 | Localising | Brings a hand above the clavicle towards a head or neck stimulus |
| 4 | Normal flexion (withdrawal) | Bends the arm at the elbow rapidly; features not predominantly abnormal |
| 3 | Abnormal flexion (decorticate) | Bends the arm at the elbow slowly, with stereotyped posture: wrist and fingers flexed, thumb adducted |
| 2 | Extension (decerebrate) | Extends the arm at the elbow, often with internal rotation and pronation |
| 1 | None | No movement in arms or legs, with no interfering factor |
| NT | Non-testable | Paralysed (spinal cord injury, neuromuscular block) or other barrier |

The motor score is the most important single component. It is the most reliable in the sickest patients, it is still testable when the eyes are swollen and the patient is intubated, and it has the strongest relationship with outcome. Record the best response of any limb, usually the arms, because leg responses may be spinal reflexes.`,
        },
        {
          title: `Distinguishing the motor levels in practice`,
          content: `The commonest motor errors are made between levels 5, 4 and 3.

- **Obeying commands** must be genuine. Grasping is a primitive reflex; a patient who grips your fingers has not obeyed. Ask the patient to squeeze and then let go, or to show two fingers, or to stick out the tongue or open and close the eyes.
- **Localising** means the hand moves to the site of a stimulus applied to the head or neck and crosses the clavicle (or midline) to try to remove it. A patient who pulls at the endotracheal tube or nasogastric tube, or reaches for the oxygen mask, is localising.
- **Normal flexion** is a quick withdrawal of the arm away from fingernail pressure, with the shoulder abducting away from the body. It is variable from one attempt to the next.
- **Abnormal flexion** is slow, stereotyped and the same each time: the arm flexes across the chest, the shoulder adducts, the forearm pronates, and the wrist and fingers flex with the thumb tucked in. It indicates a lesion above the red nucleus, roughly at or above the upper midbrain.
- **Extension** is straightening of the elbow, adduction and internal rotation of the shoulder and pronation of the forearm, usually with leg extension and plantar flexion. It indicates dysfunction at the level of the midbrain or upper pons and carries a grave prognosis.

When the response is difficult to classify between normal and abnormal flexion, the Glasgow guidance is to record normal flexion (4) if the features are not predominantly abnormal, and to rely on the trend and other signs.`,
        },
      ],
    },
    {
      title: `Performing the Assessment: the Structured Approach`,
      content: `The 2014 structured approach is summarised in four words: **check, observe, stimulate, rate**. Following it every time makes your scores reproducible and comparable with those of the nurse who assessed the patient an hour ago.`,
      subsections: [
        {
          title: `Check, observe, stimulate, rate`,
          content: `1. Check for factors that interfere with communication, ability to respond or other injuries: intubation, sedation, facial or eye swelling, hearing loss, language barrier, dysphasia, spinal cord injury, limb fractures and splints.
2. Observe the patient before you touch or speak. Are the eyes open? Is the patient talking? Are the limbs moving spontaneously, and which ones?
3. Stimulate in sequence if there is no spontaneous response. First use sound: speak in a normal voice, then a loud voice, saying the patient's name and asking the patient to open the eyes. Then use physical stimulation with fingertip pressure, trapezius pinch or supraorbital pressure.
4. Rate each component against the defined criteria, recording the best response, and record NT where a component cannot be tested.

Assess and record the pupils at the same time: size in millimetres and reaction to light on each side. Note limb power and any asymmetry, since lateralising signs are as important as the score.`,
        },
        {
          title: `Choosing and applying the stimulus`,
          content: `The stimulus must be standardised, adequate and safe. The Glasgow guidance recommends:

| Stimulus | How to apply | Used for |
|---|---|---|
| Fingertip pressure | Press the side of the distal phalanx with a pen or pencil, increasing pressure over up to 10 seconds | Eye opening, flexion responses (peripheral) |
| Trapezius pinch | Grip about 5 cm of the trapezius between thumb and two fingers and twist, for up to 10 seconds | Localising (central) |
| Supraorbital notch pressure | Apply pressure with the thumb on the notch at the medial supraorbital margin, for up to 10 seconds | Localising (central); avoid if facial fracture is suspected |

Peripheral stimuli (fingertip pressure) are used to assess eye opening and to distinguish flexion responses, but they cannot assess localisation because a peripheral stimulus naturally provokes withdrawal of that limb. Central stimuli (trapezius or supraorbital) are used to test localisation, since a localising hand must move up to the head or neck.

The sternal rub is widely taught in Nigeria and elsewhere but is discouraged by the Glasgow team: it is poorly standardised, can cause bruising, and the hand may move to the chest because it is near rather than because the patient is localising. Nail-bed pressure applied directly over the nail is also discouraged because it may injure the nail bed. Never use repeated or excessive force. Prolong the stimulus for up to 10 seconds rather than increasing it to injurious levels.`,
        },
        {
          title: `Best response, best side, and limbs to test`,
          content: `Record the **best** response obtained, not the worst and not the average. If the right arm localises and the left arm flexes abnormally, the motor score is 5 (localising), and the asymmetry is documented separately as a lateralising sign. This rule exists because the best response reflects the overall functional state of the brain, while asymmetry is reported in its own column of the neurological observation chart.

Test the upper limbs. Lower limb movements may be spinal reflexes, and a patient with a brain-dead cortex can still show spinal withdrawal of the legs. Equally, a patient with a cervical cord injury may have no arm movement at all; in that case look at facial grimace to a central stimulus, eye opening and speech, and record the limb motor score as NT with a note.`,
        },
      ],
    },
    {
      title: `Recording the Score and the GCS-Pupils Index`,
      content: `The way the GCS is written down and spoken matters as much as the bedside assessment. The rule is simple: always give the components first.`,
      subsections: [
        {
          title: `Component scores and the total`,
          content: `Write the score as E, V and M with their values and then the total, for example "E3 V4 M6, total 13" or "GCS 13 (E3V4M6)". On the telephone to the neurosurgeon say "eyes open to sound, confused, obeying commands", which conveys even more than the numbers.

The total ranges from 3 to 15, and note that the lowest possible total is 3, not 0: a patient with no response at all scores 1 in each component. A total is misleading when any component is NT. If a patient is intubated with E1 and M5, writing "GCS 7" by assigning V1 understates the patient's state and wrongly mixes intubated and genuinely unresponsive patients in audits and prognostic models. Record "E1 VT M5" (or E1 V NT M5) and do not sum, or explicitly state that the verbal component is not testable.`,
        },
        {
          title: `The neurological observation chart`,
          content: `Most hospitals use a neurological observation chart that plots eye, verbal and motor responses as dots on a graph over time, together with pupil size and reaction, limb power for each limb, and vital signs (pulse, blood pressure, respiratory rate, temperature and oxygen saturation). The chart is designed so that a downward trend is visible at a glance.

Good practice on the chart:

- Fill in every column at every observation, including pupils and limb power.
- Use "C" for eyes closed by swelling and "T" for intubation where the chart provides for it, rather than entering 1.
- Record the time precisely and initial each entry.
- Note sedation or analgesia given since the last observation.
- Escalate a fall immediately and record whom you informed and when.

A chart that is beautifully drawn but never acted upon is worse than useless, because it gives false reassurance.`,
        },
        {
          title: `Handover and referral`,
          content: `When you refer a head-injured patient, give a structured summary: age, mechanism and time of injury, the GCS at the scene (if known) and on arrival in components, the current GCS in components, pupils, lateralising signs, airway status and oxygenation, blood pressure, other injuries, anticoagulant use, glucose and alcohol, and CT findings if available. A frequently used structure is SBAR (situation, background, assessment, recommendation).

The **trend** is often more useful to the neurosurgeon than any single value. "He was E4V5M6 at 08:00 and is now E2V3M5 with a dilating left pupil" demands immediate action; "GCS 10" by itself does not tell the listener whether the patient is improving or deteriorating.`,
        },
        {
          title: `The GCS-Pupils score: why add the pupils`,
          content: `The GCS does not include brainstem signs. Pupil reactivity, however, carries independent prognostic information in TBI. In 2018 Brennan, Murray and Teasdale proposed combining the two in a simple index, the GCS-Pupils score (GCS-P), derived from data on over 15,000 patients in the CRASH and IMPACT databases.`,
        },
        {
          title: `Calculating the GCS-P`,
          content: `First calculate the **pupil reactivity score** (PRS):

| Pupils unreactive to light | Pupil reactivity score |
|---|---|
| Neither pupil | 0 |
| One pupil | 1 |
| Both pupils | 2 |

Then subtract it from the GCS total: GCS-P = GCS − PRS. The GCS-P therefore ranges from 1 to 15; a patient with GCS 3 and two fixed pupils has a GCS-P of 1, the worst possible value.

The authors showed that mortality and unfavourable outcome rise progressively as the GCS-P falls, and that the extra low values (1 and 2) identify a group with particularly grave prognosis that the GCS alone could not distinguish. The GCS-P provides nearly the same prognostic information as more complex models that combine the GCS and pupils separately, and it is easy to calculate at the bedside.`,
        },
        {
          title: `Pupil assessment in practice`,
          content: `Assess each pupil for size (in millimetres, using the scale on the chart) and reaction to a bright light, and compare the two sides. Record pupils as reacting briskly, sluggish or fixed. A difference of more than 1 mm is usually regarded as significant inequality in the context of head injury.

Before attributing a dilated pupil to brain herniation, consider local causes: direct trauma to the eye (traumatic mydriasis), previous eye surgery or disease, mydriatic eye drops, and drugs such as atropine given during resuscitation. Opioids and organophosphate poisoning cause small pupils. A unilateral fixed dilated pupil in a patient with a falling GCS should be assumed to indicate ipsilateral uncal herniation from an expanding mass until proven otherwise.`,
        },
      ],
    },
    {
      title: `The GCS in Head Injury: Severity, Triage and Imaging`,
      content: `Traumatic brain injury is a major global health problem. A widely cited estimate by Dewan and colleagues suggested that around 69 million people sustain a TBI each year worldwide, with the greatest burden in low- and middle-income countries, where road traffic injury is the leading cause. Nigerian hospital series consistently report road traffic crashes, including motorcycle crashes, as the leading cause of head injury, with young men most affected, followed by falls and assault. Precise national incidence figures for Nigeria are not available.`,
      subsections: [
        {
          title: `Classification of TBI by GCS`,
          content: `The GCS after resuscitation is the standard basis for classifying the severity of TBI.

| Severity | GCS | Typical features |
|---|---|---|
| Mild (minor) | 13–15 | Most common; usually recover, but a minority have intracranial lesions |
| Moderate | 9–12 | Significant risk of intracranial haematoma and deterioration |
| Severe | 3–8 | Coma; high mortality; airway protection required |

Some authors classify a GCS of 13 as moderate, because patients with 13 have a higher rate of CT abnormality than those with 14 or 15, and ATLS distinguishes minor head injury with GCS 13–15; the classification should be made after correction of hypoxia and hypotension, since these depress the score. Record the timing: scene, arrival and post-resuscitation scores may differ widely.

"Coma" in the strict sense is defined as no eye opening, no comprehensible words and not obeying commands. Most patients with a total of 8 or less meet this definition, but not all, which is another reason to give the components.`,
        },
        {
          title: `The GCS in the primary survey`,
          content: `In the ATLS primary survey, disability (D) is assessed after the airway, breathing and circulation have been addressed. The rapid neurological assessment consists of the GCS, pupil size and reaction, and lateralising signs, together with a bedside glucose check. The AVPU scale may be used for a quick first look, but the GCS should follow promptly.

Key decisions linked to the GCS in the primary survey:

- **GCS 8 or less**: the airway is at risk from loss of protective reflexes, aspiration and hypoventilation, and a definitive airway (endotracheal intubation with in-line cervical spine stabilisation) is usually indicated.
- **Falling GCS**: reassess A, B and C, check glucose, and look for an expanding intracranial lesion.
- **Any GCS below 15**: protect the cervical spine and assume a significant brain injury until proven otherwise.

The GCS should be recorded before giving sedatives or neuromuscular blocking drugs for intubation, because afterwards it cannot be assessed. The anaesthetist should document the pre-intubation GCS and pupils.`,
        },
        {
          title: `CT indications based on the GCS`,
          content: `Several validated rules guide CT imaging in head injury, and the GCS is central to each. The Canadian CT Head Rule (Stiell and colleagues, 2001) applies to patients with minor head injury (GCS 13–15) who had loss of consciousness, amnesia or disorientation; its high-risk factors include a GCS below 15 at 2 hours after injury, suspected open or depressed skull fracture, signs of basal skull fracture, two or more episodes of vomiting and age 65 or more.

The UK NICE guideline on head injury (NG232, 2023) recommends CT of the head within 1 hour for adults with any of the following:

- GCS below 13 on initial assessment in the emergency department.
- GCS below 15 at 2 hours after the injury.
- Suspected open or depressed skull fracture.
- Any sign of basal skull fracture (haemotympanum, "panda" eyes, CSF leak from ear or nose, Battle's sign).
- Post-traumatic seizure.
- Focal neurological deficit.
- More than one episode of vomiting.

For adults who have lost consciousness or have amnesia since the injury, NICE advises CT within 8 hours if they are aged 65 or over, have a bleeding or clotting disorder, sustained a dangerous mechanism of injury or have more than 30 minutes of retrograde amnesia. For people taking anticoagulants with no other indication, the 2023 edition advises that CT within 8 hours of the injury be considered; earlier editions made this a firmer recommendation, so check the current text. Antiplatelet drugs alone are not an indication in the 2023 edition. Guidelines differ in detail between countries, but the principle is consistent: a GCS below 15 that persists is a reason to scan.`,
        },
        {
          title: `Observation frequency and recognising deterioration`,
          content: `NICE recommends that patients admitted after head injury have neurological observations (GCS, pupils, limb movements, respiratory rate, heart rate, blood pressure, temperature and oxygen saturation) at a minimum frequency of half-hourly until GCS 15 is reached. For patients with GCS 15 the schedule is half-hourly for 2 hours, then hourly for 4 hours, then 2-hourly thereafter. If the GCS falls below 15 after the initial 2-hour period, the half-hourly schedule restarts.

The same guideline lists findings that should prompt urgent reappraisal by the supervising doctor:

- Development of agitation or abnormal behaviour.
- A sustained drop of 1 point in the total GCS (lasting at least 30 minutes), giving greater weight to a drop of 1 point in the motor score.
- Any drop of 3 or more points in the eye or verbal score, or of 2 or more points in the motor score.
- Severe or increasing headache, or persistent vomiting.
- New or evolving neurological symptoms or signs, such as pupil inequality or asymmetry of limb or facial movement.

If deterioration is confirmed, an immediate CT scan should be considered. Remember that a drop in GCS may also reflect hypoxia, hypotension, hypoglycaemia, seizures or sedative drugs, so reassess the whole patient.`,
        },
        {
          title: `The lucid interval`,
          content: `The classic history of an extradural haematoma, usually from a tear of the middle meningeal artery under a temporal bone fracture, is a brief loss of consciousness at the time of injury, a lucid interval of minutes to hours during which the patient appears well, and then rapid deterioration with headache, vomiting, a falling GCS, ipsilateral pupillary dilatation and contralateral hemiparesis. Only a minority of patients with extradural haematoma show this classic sequence, but it illustrates why a single normal GCS at arrival does not exclude a surgical lesion.

Serial GCS recording is what catches the end of the lucid interval. Prompt evacuation of an extradural haematoma in a patient who has only just begun to deteriorate gives an excellent outcome; delay until bilateral fixed pupils have developed often results in death or severe disability.`,
        },
      ],
    },
    {
      title: `Management Linked to the GCS`,
      content: `The GCS does not treat anyone. Its value lies in the actions it triggers. The following algorithm summarises the immediate management of a head-injured adult arriving at the emergency department, organised by the GCS after the primary survey.`,
      subsections: [
        {
          title: `Step-by-step algorithm`,
          content: `1. Primary survey with cervical spine protection: secure the airway, give oxygen, ventilate if needed, control haemorrhage and restore circulation, aiming, in severe TBI, for a systolic blood pressure of at least 100 mmHg in patients aged 50–69 years and at least 110 mmHg in those aged 15–49 or 70 and over (Brain Trauma Foundation, fourth edition, adopted in ATLS).
2. Assess disability: GCS in components, pupils, lateralising signs, and capillary glucose.
3. Treat correctable causes of a low score: hypoxia, hypotension, hypoglycaemia (give glucose intravenously, for example 10% glucose 150–200 mL in an adult; 50% glucose is effective but irritant to veins), opioid excess (naloxone), seizures.
4. If the GCS is 8 or less, or the airway is threatened, or ventilation is inadequate, perform rapid sequence induction and intubation, with a documented pre-intubation GCS and pupils. Ventilate to normocapnia (PaCO2 about 4.5–5.0 kPa) and avoid hypoxia.
5. Obtain CT of the head (and cervical spine where indicated) as soon as the patient is stable, according to the rules described above.
6. Refer to neurosurgery any patient with a surgical lesion on CT, persistent GCS of 8 or less, unexplained confusion beyond 4 hours, deterioration, a progressive focal deficit, seizure without full recovery, a definite or suspected penetrating injury or a CSF leak.
7. If there are signs of herniation (falling GCS with unilateral pupillary dilatation or extensor posturing), give a hyperosmolar agent while arranging urgent surgery: mannitol 20% 0.25–1 g/kg intravenously over about 15–20 minutes, or hypertonic saline according to local protocol. Brief hyperventilation may be used only as a temporising bridge to surgery.
8. Nurse 30° head-up with the neck neutral and the collar not too tight, maintain normothermia, normoglycaemia and normonatraemia, and continue neurological observations at the recommended frequency.
9. Consider tranexamic acid in adults with TBI within 3 hours of injury and GCS of 12 or less or intracranial bleeding on CT, based on the CRASH-3 trial (1 g intravenously over 10 minutes followed by 1 g over 8 hours). Interpret the trial honestly: the reduction in head injury death across all patients did not reach statistical significance, a benefit was seen in mild to moderate injury and in those treated early, and no benefit was seen in severe injury, including patients with bilateral unreactive pupils or a GCS of 3, and guidelines differ in how strongly they recommend it, so follow local protocol.`,
        },
        {
          title: `Management by severity group`,
          content: `| GCS group | Main risk | Key actions |
|---|---|---|
| 15 with no risk factors | Small risk of missed lesion | Clinical assessment, discharge with written head injury advice and a responsible adult |
| 13–15 with risk factors | Intracranial haematoma | CT according to rules, admission for observation if abnormal or not fully recovered |
| 9–12 | Deterioration, haematoma | CT, close observation, early neurosurgical discussion, low threshold for intubation if deteriorating or agitated before transfer |
| 3–8 | Secondary brain injury, death | Definitive airway, avoid hypoxia and hypotension, CT, neurosurgical care and ICU, ICP management |

Agitated patients with moderate head injury are a particular challenge. Agitation may itself reflect hypoxia, pain from other injuries, a full bladder or an expanding haematoma, and sedating such a patient without a secured airway or a plan is dangerous. If sedation is needed for CT or transfer, intubate rather than give large doses of sedatives to a spontaneously breathing patient with a falling GCS.`,
        },
        {
          title: `Transfer of the head-injured patient`,
          content: `Many patients in Nigeria reach a neurosurgical centre such as UNTH only after transfer. The GCS before and during transfer guides the level of escort and airway management required. NICE lists the indications for intubation and ventilation before transfer: GCS of 8 or less; loss of protective laryngeal reflexes; ventilatory failure (PaO2 below 13 kPa on oxygen or PaCO2 above 6 kPa); spontaneous hyperventilation (PaCO2 below 4 kPa); irregular breathing; a significantly deteriorating conscious level (a fall of 1 or more points in the motor score), even if the patient is not in coma; unstable facial fractures; copious bleeding into the mouth; and seizures. Such patients should travel with an escort competent in airway management, oxygen supply for the journey, monitoring and a means of communication.

Documentation sent with the patient should include serial GCS scores in components with times, pupils, vital signs, drugs given (including sedatives and mannitol), and a copy of any imaging. A transfer letter that says only "unconscious" is of little help to the receiving team.`,
        },
      ],
    },
    {
      title: `Confounders, Limitations and Pitfalls`,
      content: `The GCS is only as good as the conditions under which it is measured. A low score may be caused by things other than brain injury, and a component may be impossible to test.`,
      subsections: [
        {
          title: `Factors that depress the score`,
          content: `| Factor | Effect | What to do |
|---|---|---|
| Hypoxia and hypercapnia | Global depression | Correct, then reassess |
| Hypotension and shock | Reduced cerebral perfusion | Resuscitate, then reassess |
| Hypoglycaemia | Confusion, coma, focal signs | Check glucose in every patient with reduced GCS |
| Alcohol intoxication | Depressed or confused response | Never attribute a low GCS to alcohol alone; scan if in doubt |
| Sedatives, opioids, anaesthetic agents | Depression proportional to dose | Record drugs and timing; consider naloxone |
| Postictal state | Transiently low GCS | Reassess after recovery; persistent depression needs CT |
| Hypothermia | Depressed responses | Rewarm and reassess |
| Pain or distress from other injuries | Confusion, poor cooperation | Analgesia, then reassess |

Alcohol is a particular hazard. Intoxicated patients are more likely to be injured, more difficult to assess and more likely to have their deterioration dismissed. A widely taught rule is that a reduced GCS should not be attributed to alcohol unless the blood alcohol level is high and the patient improves as it falls; in practice, in an intoxicated patient with a head injury and a GCS below 15, image the head.`,
        },
        {
          title: `Factors that prevent a component being tested`,
          content: `- **Eye opening**: severe periorbital swelling, facial fractures, ptosis from third nerve palsy, eye injury. Record NT or C.
- **Verbal response**: endotracheal tube or tracheostomy, severe facial or laryngeal injury, deafness, dysphasia from a dominant hemisphere lesion, language barrier, pre-existing cognitive impairment, young age. Record NT or T.
- **Motor response**: spinal cord injury, peripheral nerve injury, limb fractures and splints, neuromuscular blocking drugs, pre-existing paralysis. Record NT and describe.

A patient with an expressive dysphasia from a left middle cerebral artery stroke may be fully alert, follow commands and still score only 1 or 2 on the verbal scale. A patient with locked-in syndrome, from a ventral pontine lesion, is fully aware and may score E1 V1 M1 on a naive assessment, yet can blink or move the eyes vertically on command. Always try vertical eye movements in a patient who appears to have no response, and never discuss prognosis at the bedside of an apparently unresponsive patient.`,
        },
        {
          title: `Beyond the GCS: brainstem signs in coma`,
          content: `The GCS says how deep the coma is but not where the problem lies. In any patient with a total of 8 or less, examine the brainstem as well, because the pattern localises the lesion and tracks herniation.

| Sign | How to test | What an abnormal result suggests |
|---|---|---|
| Pupils | Size and light reaction, each side | Unilateral fixed dilated: third nerve compression (uncal herniation); pinpoint: pontine lesion or opioids; mid-position fixed: midbrain damage |
| Oculocephalic reflex | Turn the head briskly (only once the cervical spine is cleared) | Eyes moving with the head (absent "doll's eyes") indicates brainstem dysfunction |
| Oculovestibular reflex | Cold water irrigation of an intact ear drum | No eye deviation indicates severe brainstem dysfunction |
| Corneal reflex | Touch the cornea with sterile gauze | Absent bilaterally in deep coma or pontine damage |
| Gag and cough | Pharyngeal or tracheal stimulation | Absent with medullary dysfunction; airway unprotected |
| Breathing pattern | Observe rate and rhythm | Cheyne–Stokes (diencephalic), central hyperventilation (midbrain), ataxic (medullary) |

Metabolic and toxic coma usually leaves the pupillary light reflex intact even when other brainstem reflexes are depressed, whereas structural coma often produces asymmetric or fixed pupils early. This single observation is one of the most useful in separating the two. Note that brainstem death testing is a separate, formal procedure performed by senior clinicians under national criteria, after reversible causes have been excluded; it is never inferred from a GCS of 3.`,
        },
        {
          title: `Reliability and inter-observer variation`,
          content: `Studies of GCS reliability have shown good agreement among trained observers and considerably worse agreement among untrained ones, with the greatest disagreement in the middle range of scores and in the motor component between flexion and localisation. Errors are more common in the emergency department and in junior staff, which is why the structured approach, standard stimuli and regular training matter.

Other limitations to keep in mind:

- The total score treats a one-point change in any component as equivalent, which it is not.
- The scale contains no brainstem assessment apart from what can be inferred from motor posturing, so it is weak at the deep end of coma; the GCS-P and the FOUR score address this.
- In mild head injury, the scale is insensitive to subtle cognitive problems; a patient with GCS 15 can still have post-traumatic amnesia and significant concussion.
- Prehospital scores are often estimated rather than measured.`,
        },
      ],
    },
    {
      title: `Children and the Blantyre Coma Scale`,
      content: `The adult verbal scale cannot be applied to infants and young children, who cannot be oriented to place and time, and the motor scale needs modification because a young child cannot obey commands in the adult sense. Several paediatric versions exist; the one below is widely used, for example in ATLS and paediatric life support courses, and is generally applied to children under about 5 years. Older children are usually assessed with the adult scale.`,
      subsections: [
        {
          title: `The paediatric GCS`,
          content: `| Component | Score | Response in a young child |
|---|---|---|
| Eyes | 4 | Open spontaneously |
| Eyes | 3 | Open to speech or sound |
| Eyes | 2 | Open to pressure |
| Eyes | 1 | No response |
| Verbal | 5 | Alert, babbles, coos or uses words to usual ability |
| Verbal | 4 | Less than usual ability, irritable cry |
| Verbal | 3 | Cries to pressure |
| Verbal | 2 | Moans to pressure |
| Verbal | 1 | No response to pressure |
| Motor | 6 | Normal spontaneous movements or obeys commands |
| Motor | 5 | Localises to pressure or withdraws to touch |
| Motor | 4 | Withdraws from pressure |
| Motor | 3 | Abnormal flexion |
| Motor | 2 | Abnormal extension |
| Motor | 1 | No response |

Versions differ in wording, and some use a grimace score for intubated children. The essential point is to compare the child's responses with what is normal for that child's age and developmental level, which the parent or carer can usually tell you. A toddler who is crying and inconsolable but recognises the mother scores differently from one who cannot be comforted at all.`,
        },
        {
          title: `The Blantyre Coma Scale`,
          content: `The Blantyre Coma Scale was developed by Molyneux and colleagues in Malawi in 1989 for children with cerebral malaria, a major cause of coma in African children including those in Nigeria. It is designed for children too young to speak and is used in malaria research and in WHO severe malaria criteria.

| Component | Response | Score |
|---|---|---|
| Best motor response | Localises painful stimulus | 2 |
| Best motor response | Withdraws limb from pain | 1 |
| Best motor response | Non-specific or absent response | 0 |
| Verbal response | Appropriate cry | 2 |
| Verbal response | Moan or inappropriate cry | 1 |
| Verbal response | None | 0 |
| Eye movements | Directed, for example follows the mother's face | 1 |
| Eye movements | Not directed | 0 |

The total ranges from 0 to 5; a score of 2 or less is generally taken to indicate coma (unrousable coma) for the purpose of defining cerebral malaria. Note that the Blantyre scale is scored from zero and has a maximum of 5, so it must never be confused with the GCS on a chart. When a child in a Nigerian emergency room has fever and reduced consciousness, check the blood glucose, look for malaria parasites, consider meningitis, and record the Blantyre score or paediatric GCS consistently.`,
        },
        {
          title: `Head injury in children`,
          content: `Children have a large head relative to the body, thin skull bones and a high water content of the brain, and are prone to diffuse swelling. Infants may lose a significant proportion of their circulating volume into a subgaleal or intracranial haematoma, so hypotension from a head injury alone is possible in an infant, unlike in an adult. Non-accidental injury must be considered when the history does not fit the injury, especially in infants.

Paediatric CT decision rules, such as the PECARN rules and the NICE criteria for children, use an age-adjusted GCS threshold. Under NICE, the indications for CT within 1 hour in children include suspected non-accidental injury, a post-traumatic seizure without a history of epilepsy, a GCS below 14 on initial assessment (or, for children under 1 year, a paediatric GCS below 15), a GCS below 15 at 2 hours after the injury, a suspected open or depressed skull fracture or tense fontanelle, any sign of basal skull fracture, a focal neurological deficit, and, in a child under 1 year, a bruise, swelling or laceration of more than 5 cm on the head. The principles of airway protection at a GCS of 8 or less and close observation for deterioration apply equally to children.`,
        },
      ],
    },
    {
      title: `The Elderly, Pregnancy and Other Special Groups`,
      content: `Some groups are at particular risk of being misjudged by the GCS, either because a normal-looking score hides serious injury or because pre-existing conditions distort the score.`,
      subsections: [
        {
          title: `Older adults`,
          content: `Older adults often sustain head injuries from low-energy falls at home. Brain atrophy stretches the bridging veins, which tear easily, producing subdural haematomas that may enlarge slowly. Atrophy also leaves more space for a haematoma to expand before the GCS falls, so older patients may have a large intracranial bleed with a GCS of 14 or 15, and anticoagulant and antiplatelet drugs increase the risk of bleeding.

Pre-existing dementia or delirium makes the verbal score difficult to interpret. Ask the family or carers what the patient's usual level of function is: "Is this how she normally is?" A confused older patient whose relatives say she was fully oriented yesterday has a reduced GCS until proven otherwise. Several decision rules lower the threshold for CT in patients aged 65 and over for these reasons.`,
        },
        {
          title: `Pregnancy`,
          content: `In a pregnant woman with reduced consciousness the differential diagnosis widens to include eclampsia, intracranial haemorrhage from severe hypertension, cerebral venous sinus thrombosis, amniotic fluid embolism, hypoglycaemia and sepsis, in addition to trauma. Eclampsia is a common cause of maternal coma and death in Nigeria. Check the blood pressure, urine for protein and the blood glucose in every pregnant woman with a reduced GCS.

The GCS is applied in the same way as in other adults. Management priorities follow the maternal resuscitation principles: airway with early intubation where the GCS is 8 or less (remembering that the pregnant airway is more difficult and aspiration more likely), left lateral tilt or manual uterine displacement after about 20 weeks of gestation to relieve aortocaval compression, and treatment of the cause. In eclampsia magnesium sulphate is given according to the Pritchard or Zuspan regimen to prevent further fits; a persistently low GCS after a fit, or focal signs, should prompt imaging for haemorrhage.`,
        },
        {
          title: `Patients with communication barriers`,
          content: `The GCS assumes that the patient can hear, understand the examiner's language and speak. In a multilingual country these assumptions often fail. Patients who are deaf, those who speak a different language and those with pre-existing learning disability may all be under-scored on the verbal component and may appear not to obey commands.

Use gestures for commands (demonstrate squeezing a hand), ask relatives about usual function, use interpreters, and document clearly when a component reflects a communication barrier rather than brain dysfunction. Comparing the patient with his or her own earlier scores, measured the same way, is more informative than comparing with a population norm.`,
        },
      ],
    },
    {
      title: `The GCS Outside Head Injury`,
      content: `Although designed for head injury, the GCS is now used in many other settings. Its meaning, and the decisions it supports, may differ from those in trauma.`,
      subsections: [
        {
          title: `Medical coma, stroke and sepsis`,
          content: `- **Non-traumatic coma**: the GCS describes depth and change in coma from metabolic, infective, toxic and vascular causes, and is used in many prognostic studies of non-traumatic coma.
- **Stroke**: the GCS is used to describe consciousness on admission, but stroke-specific scales such as the National Institutes of Health Stroke Scale (NIHSS) are far better at describing deficits; a patient with a large dominant hemisphere stroke may have a misleadingly low verbal score.
- **Subarachnoid haemorrhage**: the World Federation of Neurosurgical Societies (WFNS) grading scale for subarachnoid haemorrhage is based on the GCS together with the presence or absence of a motor deficit.
- **Sepsis**: the central nervous system component of the Sequential Organ Failure Assessment (SOFA) score is the GCS, and altered mentation (GCS below 15) is one of the three quick SOFA (qSOFA) criteria, although the 2021 Surviving Sepsis Campaign guideline advises against using qSOFA alone as a screening tool.
- **Early warning scores**: NEWS2 uses new confusion or the ACVPU scale as the consciousness parameter, which correlates with GCS.`,
        },
        {
          title: `Poisoning and the "GCS 8, intubate" rule`,
          content: `The aphorism "GCS 8, intubate" comes from head injury, where a low GCS is associated with loss of airway reflexes, aspiration and secondary brain injury from hypoxia and hypercapnia. In acute poisoning the relationship is less reliable. Many patients with drug or alcohol intoxication and a low GCS maintain their airway and recover within hours with supportive care, while some with a higher GCS may aspirate. In poisoning, decisions should be based on the airway itself (gag and cough, ability to protect against aspiration, vomiting), the adequacy of ventilation, the expected course of the poison and the availability of close observation, not on the number alone.

In organophosphate poisoning, which is common in rural Nigeria, a falling GCS may accompany bronchorrhoea and respiratory failure; airway protection and atropine are the priorities.`,
        },
        {
          title: `Seizures, the postictal state and non-convulsive status`,
          content: `A patient who has just had a generalised seizure will usually have a reduced GCS that improves over minutes to an hour. Failure to improve, or a focal deficit that persists (Todd's paresis is usually short-lived), should prompt a search for a structural cause, for continuing non-convulsive status epilepticus, or for hypoglycaemia. In head injury, a post-traumatic seizure is in itself an indication for CT. Serial GCS recording distinguishes the patient who is recovering from one who is not.`,
        },
      ],
    },
    {
      title: `Alternative and Complementary Scales`,
      content: `No single scale suits every situation. Junior doctors should know the strengths and limitations of the main alternatives.`,
      subsections: [
        {
          title: `AVPU and ACVPU`,
          content: `AVPU is a simple four-point scale: **A**lert, responds to **V**oice, responds to **P**ain, **U**nresponsive. ACVPU adds **C** for new confusion and is used in NEWS2; it is quick and suitable for initial triage and early warning scores, but it is crude and insensitive to change. As a rough guide, a patient who responds only to pain has a GCS of about 8 or below, and a patient responding to voice usually scores somewhere in the low teens, but the correspondence is imprecise. AVPU should be followed by a full GCS in any patient who is not alert.`,
        },
        {
          title: `The FOUR score`,
          content: `The Full Outline of UnResponsiveness (FOUR) score was described by Wijdicks and colleagues at the Mayo Clinic in 2005; it has four components, each scored 0–4: eye response, motor response, brainstem reflexes (pupil, corneal and cough reflexes) and respiration (pattern and whether the patient breathes over the ventilator). The total ranges from 0 to 16.

| Feature | GCS | FOUR score |
|---|---|---|
| Components | Eyes, verbal, motor | Eyes, motor, brainstem, respiration |
| Range | 3–15 | 0–16 |
| Verbal component | Yes, not testable when intubated | None, usable in intubated patients |
| Brainstem reflexes | Not assessed | Assessed |
| Locked-in syndrome | Easily missed | Detected through eye tracking and blinking |
| Familiarity and use | Universal | Mainly neurocritical care |

The FOUR score is useful in intensive care, where many patients are intubated, and in distinguishing deep coma from brain death. It has not replaced the GCS in trauma.`,
        },
        {
          title: `Other scores worth knowing`,
          content: `- **Simplified Motor Score**: a three-point scale (obeys commands 2, localises 1, withdraws or less 0) proposed for prehospital use; it performs nearly as well as the full GCS in predicting outcomes such as need for intubation, neurosurgical intervention and death.
- **Reaction Level Scale (RLS85)**: an eight-point scale used in some Scandinavian countries.
- **Glasgow Outcome Scale (GOS) and its extended form (GOSE)**: not measures of consciousness but of outcome after brain injury, ranging from death to good recovery. They are often confused with the GCS by examinees.
- **Richmond Agitation–Sedation Scale (RASS)**: a sedation scale used in intensive care, not a substitute for the GCS.`,
        },
      ],
    },
    {
      title: `Prognosis and the GCS`,
      content: `The GCS, particularly the motor score, is one of the strongest predictors of outcome after TBI. Together with age, pupil reactivity, CT findings and secondary insults, it forms the core of the main prognostic models.`,
      subsections: [
        {
          title: `Prognostic models`,
          content: `Two models are widely used in research and increasingly in clinical communication:

- **CRASH model**: developed from the MRC CRASH trial of corticosteroids in over 10,000 patients with TBI, many in low- and middle-income countries. Its basic version uses country income level, age, GCS, pupil reactivity and the presence of major extracranial injury; the extended version adds CT findings. It predicts 14-day mortality and 6-month unfavourable outcome.
- **IMPACT model**: developed from data on over 8,000 patients from clinical trials and observational studies. The core model uses age, motor score and pupil reactivity; extended versions add CT characteristics, hypoxia, hypotension, glucose and haemoglobin.

The CRASH trial itself, published in 2004 and 2005, showed that corticosteroids increased mortality after significant head injury, and steroids are no longer used for TBI. Both models are freely available as online calculators.`,
        },
        {
          title: `Using prognosis wisely`,
          content: `Prognostic models describe groups of patients, not individuals. They are useful for audit, for comparing the performance of hospitals and for research, and they can inform discussions with families. They should not be used alone to make decisions to withdraw treatment, particularly early after injury.

The following principles help:

- Use the post-resuscitation GCS. A patient scored before correction of hypoxia, hypotension or intoxication will be wrongly assigned a poor prognosis.
- Remember the self-fulfilling prophecy: if the team expects a patient to die and withholds treatment, the patient will die, and the prediction will seem confirmed.
- Motor score and pupils carry most of the weight. Bilateral fixed pupils with extensor or no motor response after resuscitation predict very poor outcome, but there are survivors, especially among young patients with an evacuable haematoma.
- Mild head injury is not necessarily benign: a proportion of patients with GCS 13–15 have persisting symptoms such as headache, poor concentration, fatigue and mood change, and should be told how to seek help.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `In much of Nigeria and West Africa, the conditions assumed by international guidelines do not exist. Ambulance services are limited, CT scanners are few and expensive, neurosurgeons are concentrated in teaching hospitals, and intensive care beds are scarce. Patients may pay out of pocket for each investigation. In these circumstances the GCS becomes even more important, because it may be the main tool for triage and for deciding who needs scarce resources.`,
      subsections: [
        {
          title: `Making the GCS work in a busy emergency room`,
          content: `- **Train everyone.** Nurses perform most neurological observations; regular teaching on the structured approach, standard stimuli and charting improves reliability. Short bedside teaching sessions for students and house officers at UNTH and similar hospitals are an efficient way to do this.
- **Use the chart.** A simple printed neurological observation chart, used every time, makes deterioration visible.
- **Agree escalation triggers.** Every unit should have a written rule for when a nurse must call a doctor (for example, any fall of 2 points in total or 1 point in the motor score, or a new pupil difference) and when the doctor must call the neurosurgeon.
- **Prioritise CT by GCS and risk.** Where CT is limited or costly, the GCS-based criteria help identify those who need imaging most urgently, and those with GCS 15 and no risk factors who can be observed or discharged safely with advice.
- **Treat secondary insults.** Oxygen, airway positioning, fluid resuscitation and glucose checks cost little and prevent much secondary brain injury.`,
        },
        {
          title: `When CT is not available`,
          content: `Before CT was widely available, neurosurgeons relied entirely on the clinical examination, and in some peripheral hospitals this is still the situation. A patient with a deteriorating GCS, a unilateral fixed dilated pupil and contralateral weakness most likely has an expanding mass lesion on the side of the dilated pupil, usually an extradural or acute subdural haematoma.

If transfer to a neurosurgical centre is possible quickly and safely, it is preferred. If the patient is deteriorating rapidly and transfer is impossible, exploratory burr holes on the side of the dilated pupil (or, if no lateralising sign, the side of a skull fracture or scalp injury) by a surgeon trained in the technique may be life-saving. Telephone advice from a neurosurgeon before and during such a procedure is strongly recommended. This is an emergency measure, not a substitute for imaging and definitive neurosurgical care.

Serial GCS recordings in components, with times, are the basis for these decisions and for the referral that should follow.`,
        },
        {
          title: `Prehospital care and late presentation`,
          content: `Most injured Nigerians reach hospital by private or commercial vehicle, often transported by bystanders without spinal precautions or airway management. The first GCS is therefore often measured late, and the scene score is unknown or estimated. Asking the people who brought the patient whether the patient spoke at the scene, or became drowsy on the way, provides a rough history of the trajectory.

Late presentation also means that some patients arrive with established secondary brain injury from hours of hypoxia or hypotension. These patients may have a low GCS that does not improve with resuscitation, and the prognosis is worse than the CT appearances might suggest. Community education, first-aid training for commercial drivers and motorcyclists, helmet use and improvement of prehospital services are part of the solution to head injury in our setting.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The GCS assesses three responses: eye opening (1–4), verbal response (1–5) and motor response (1–6), giving a total of 3–15.`,
    `Always report the components (for example E3 V4 M6) as well as or instead of the total; the same total can describe very different patients.`,
    `Record the best response obtained, and document asymmetry of limb responses and pupils separately as lateralising signs.`,
    `Use the structured approach: check for interfering factors, observe, stimulate (sound, then physical pressure), and rate against defined criteria.`,
    `Use peripheral fingertip pressure for eye opening and flexion responses, and a central stimulus (trapezius pinch or supraorbital pressure) to test localisation; avoid the sternal rub.`,
    `Components that cannot be tested, such as the verbal score in an intubated patient, are recorded as NT (or T), not as 1.`,
    `The motor score is the most reliable and prognostically powerful component; abnormal flexion and extension indicate serious brain dysfunction.`,
    `TBI severity by post-resuscitation GCS: mild 13–15, moderate 9–12, severe 3–8; a GCS of 8 or less usually requires a definitive airway.`,
    `A sustained fall of 1 point (especially in the motor score), a fall of 2 or more in the motor score, or a new pupil inequality demands urgent reassessment and usually CT.`,
    `Correct hypoxia, hypotension and hypoglycaemia before interpreting a low GCS, and never attribute a reduced GCS to alcohol alone.`,
    `The GCS-Pupils score (GCS minus the number of unreactive pupils) ranges from 1 to 15 and improves prognostic information.`,
    `Young children need the paediatric GCS; the Blantyre Coma Scale (0–5, coma at 2 or less) is used for cerebral malaria in African children.`,
  ],

  examTips: [
    `Examiners expect you to state all three components with every level and score from memory, in the correct order, and to know that the minimum total is 3, not 0.`,
    `When presenting a head injury case, give the GCS in components with the time, pupils and lateralising signs, and say whether the patient is improving or deteriorating.`,
    `Know the definitions of localising, normal flexion and abnormal flexion precisely; questions frequently test the difference between M5 and M4.`,
    `Be ready to explain why a GCS of 8 or less is an indication for intubation in head injury, and why this rule is less reliable in poisoning.`,
    `Know the NICE indications for CT within 1 hour and the triggers for urgent reappraisal, as well as the observation frequency after admission.`,
    `In the clinical examination, demonstrate the correct stimuli and explain why you are not using the sternal rub; this distinguishes candidates who have read the current guidance.`,
    `Do not confuse the Glasgow Coma Scale with the Glasgow Outcome Scale, and do not confuse the Blantyre Coma Scale (0–5) with the GCS.`,
  ],

  clinicalPearls: [
    `A patient who pulls at the oxygen mask, nasogastric tube or endotracheal tube is localising (M5), even if he cannot obey commands.`,
    `Grasping your fingers is a primitive reflex, not obeying; always ask the patient to let go as well.`,
    `The trend is more important than any single value: a patient who moves from E4V5M6 to E3V4M6 over an hour needs reassessment now, even though 13 sounds "mild".`,
    `A unilateral fixed dilated pupil with a falling GCS means an expanding mass on that side until proven otherwise; check that the pupil has not been dilated by drops or direct eye trauma.`,
    `Before scoring "no response", try vertical eye movements and blinking to command; locked-in syndrome can be missed by a careless GCS.`,
    `Ask relatives about usual function in older patients and those with learning disability or dementia; a "baseline confusion" that the family say is new is a reduced GCS.`,
    `Record the GCS and pupils before giving sedatives or paralysing drugs for intubation; afterwards they cannot be assessed and the baseline is lost.`,
    `In a multilingual population, ask the orientation questions in the patient's own language before scoring the verbal response.`,
  ],

  commonMistakes: [
    `Reporting only the total ("GCS 10") without the components, so that the receiving doctor cannot tell what the patient is doing.`,
    `Recording the worst rather than the best motor response, or averaging responses from the two sides.`,
    `Assigning a verbal score of 1 to an intubated patient and summing the total as if the patient were mute from brain injury.`,
    `Using a peripheral stimulus to test localisation, so that a normal withdrawal is mistaken for a localising response, or vice versa.`,
    `Attributing a low GCS to alcohol or to "the drugs he was given" without excluding hypoxia, hypotension, hypoglycaemia and an intracranial haematoma.`,
    `Scoring the GCS before resuscitation and using that score to classify severity or predict outcome.`,
    `Charting a fall in the GCS without escalating it, or sedating an agitated head-injured patient with a falling GCS without securing the airway.`,
    `Using the adult verbal scale in an infant, or recording a Blantyre score where a GCS was expected and vice versa.`,
  ],

  references: [
    `Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.`,
    `Teasdale G, Maas A, Lecky F, Manley G, Stocchetti N, Murray G. The Glasgow Coma Scale at 40 years: standing the test of time. Lancet Neurol. 2014;13(8):844–854.`,
    `Brennan PM, Murray GD, Teasdale GM. Simplifying the use of prognostic information in traumatic brain injury. Part 1: The GCS-Pupils score: an extended index of clinical severity. J Neurosurg. 2018;128(6):1612–1620.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `National Institute for Health and Care Excellence. Head injury: assessment and early management. NICE guideline NG232. London: NICE; 2023.`,
    `Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.`,
    `Wijdicks EF, Bamlet WR, Maramattom BV, Manno EM, McClelland RL. Validation of a new coma scale: the FOUR score. Ann Neurol. 2005;58(4):585–593.`,
    `Molyneux ME, Taylor TE, Wirima JJ, Borgstein A. Clinical features and prognostic indicators in paediatric cerebral malaria: a study of 131 comatose Malawian children. Q J Med. 1989;71(265):441–459.`,
    `MRC CRASH Trial Collaborators. Predicting outcome after traumatic brain injury: practical prognostic models based on large cohort of international patients. BMJ. 2008;336(7641):425–429.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.`,
    `Carney N, Totten AM, O'Reilly C, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6–15.`,
    `Dewan MC, Rattani A, Gupta S, et al. Estimating the global incidence of traumatic brain injury. J Neurosurg. 2019;130(4):1080–1097.`,
    `Posner JB, Saper CB, Schiff ND, Plum F. Plum and Posner's Diagnosis of Stupor and Coma. 4th ed. New York: Oxford University Press; 2007.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey & Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old motorcyclist is brought in after a crash. His eyes are closed but open when you call his name loudly. He answers questions in sentences but says he is at home and that it is March (it is December). With trapezius pinch he reaches up and pushes your hand away, but he does not follow commands. What is his GCS?`,
      options: [
        `E3 V4 M6, total 13`,
        `E3 V4 M5, total 12`,
        `E2 V4 M5, total 11`,
        `E3 V3 M5, total 11`,
        `E4 V4 M5, total 13`,
      ],
      correctAnswer: 1,
      explanation: `Eyes opening to a spoken request score E3 (spontaneous would mean already open). Conversing in sentences while disoriented is confused speech, V4; inappropriate words would be single words without conversation. Reaching to remove a central stimulus without obeying commands is localising, M5, not M6, so the total is 12. E2 would require pressure for eye opening, and E4 requires the eyes to be open before any stimulus is applied.`,
    },
    {
      id: 'q2',
      question: `A nurse reports that a head-injured patient's "GCS has improved from 6 to 9" after the arms began moving to fingertip pressure. Which method of testing is most appropriate to decide whether the patient is now localising?`,
      options: [
        `Repeat fingertip pressure on each hand and watch for elbow flexion`,
        `Apply firm pressure to the nail bed of the great toe`,
        `Perform a vigorous sternal rub with the knuckles`,
        `Apply trapezius pinch and see whether a hand crosses the clavicle towards the stimulus`,
        `Ask the patient to squeeze your fingers and record a grip as localising`,
      ],
      correctAnswer: 3,
      explanation: `Localisation is tested with a central stimulus, such as trapezius pinch or supraorbital pressure, and is present when a hand moves above the clavicle towards the stimulus. Fingertip pressure is a peripheral stimulus that naturally provokes withdrawal, so it cannot distinguish localisation from flexion. Toe stimuli may produce spinal reflexes. The sternal rub is discouraged as poorly standardised and injurious. Gripping is a primitive reflex and is neither obeying nor localising.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old woman with a severe head injury is intubated and ventilated. Without sedation her eyes open to fingertip pressure and she brings her right hand up towards a supraorbital stimulus. How should her GCS be recorded?`,
      options: [
        `E2 VT M5, with the verbal component recorded as not testable and no total stated`,
        `E2 V1 M5, total 8`,
        `E2 V3 M5, total 10, estimating the verbal score`,
        `E2 V5 M5, total 12, assuming she would be oriented`,
        `E1 VT M5, total 6`,
      ],
      correctAnswer: 0,
      explanation: `Eye opening to pressure is E2 and localising to a supraorbital stimulus is M5; the verbal response cannot be tested because of the endotracheal tube, so it is recorded as VT or NT and a total should not be summed as if she were mute from brain injury. Assigning V1 underestimates her state and distorts audits and prognosis. Assuming V3 or V5 is guessing. E1 is wrong because she does open her eyes to pressure.`,
    },
    {
      id: 'q4',
      question: `A 19-year-old man has a GCS of E1 V2 M4 an hour after a fall from a mango tree. Oxygen saturation is 91% on air, blood pressure 128/74 mmHg and glucose 6.2 mmol/L. After oxygen by face mask his score is unchanged. What is the most appropriate next step?`,
      options: [
        `Arrange CT of the head before any airway intervention`,
        `Insert an oropharyngeal airway and observe half-hourly`,
        `Give mannitol 1 g/kg and reassess the airway in 30 minutes`,
        `Insert a nasopharyngeal airway because the GCS is above 6`,
        `Perform rapid sequence intubation with in-line cervical stabilisation after recording pupils and GCS`,
      ],
      correctAnswer: 4,
      explanation: `His GCS is 7 (E1 V2 M4), a severe TBI with an airway at risk and hypoxia. A definitive airway with in-line cervical spine stabilisation is indicated, with pre-intubation GCS and pupils recorded. Scanning before securing the airway risks hypoxia and aspiration. An oropharyngeal airway does not protect against aspiration. Mannitol is for signs of herniation and does not address the airway. A nasopharyngeal airway is contraindicated if basal skull fracture is possible and is not definitive.`,
    },
    {
      id: 'q5',
      question: `In response to fingertip pressure a comatose patient slowly bends the arm at the elbow, adducts the shoulder, pronates the forearm and flexes the wrist with the thumb tucked into the palm, the same way each time. What motor score is this?`,
      options: [
        `M5`,
        `M4`,
        `M3`,
        `M2`,
        `M1`,
      ],
      correctAnswer: 2,
      explanation: `Slow, stereotyped flexion with shoulder adduction, forearm pronation and wrist and finger flexion is abnormal flexion (formerly decorticate posturing), scored M3. By contrast, normal flexion (M4) is a rapid, variable withdrawal with the shoulder moving away from the body. Localising (M5) requires the hand to move towards a central stimulus. Extension (M2) involves straightening of the elbow with internal rotation. M1 means no movement despite an adequate stimulus.`,
    },
    {
      id: 'q6',
      question: `A 42-year-old man was E4 V5 M6 on admission after an assault with a stick to the left temple. Two hours later the nurse records E3 V4 M5, the left pupil is 5 mm and sluggish, the right 3 mm and brisk, and there is right-sided weakness. What is the most likely diagnosis?`,
      options: [
        `Left extradural haematoma with early uncal herniation`,
        `Right acute subdural haematoma`,
        `Diffuse axonal injury`,
        `Alcohol intoxication wearing off`,
        `Traumatic mydriasis of the left eye`,
      ],
      correctAnswer: 0,
      explanation: `A lucid patient after a temporal blow who deteriorates, with an ipsilateral dilating pupil and contralateral weakness, has the classic picture of an expanding left extradural haematoma causing uncal herniation. A right-sided lesion would usually dilate the right pupil and weaken the left side. Diffuse axonal injury causes coma from the moment of injury, not a lucid interval. Alcohol wearing off would improve the GCS. Traumatic mydriasis does not explain falling consciousness or hemiparesis.`,
    },
    {
      id: 'q7',
      question: `A 30-year-old woman is admitted for observation after a head injury with a full GCS of 15 points. According to the NICE head injury guideline, which change on her observation chart most clearly requires urgent reappraisal by the supervising doctor?`,
      options: [
        `A transient fall of the verbal score from 5 to 4 that recovers within 5 minutes`,
        `A respiratory rate rising from 14 to 18 breaths per minute`,
        `A mild headache unchanged since admission`,
        `A single episode of vomiting before admission`,
        `A fall in the motor score from 6 to 4`,
      ],
      correctAnswer: 4,
      explanation: `NICE lists a drop of 2 or more points in the motor score as a trigger for urgent reappraisal, and motor changes carry the greatest weight. A transient one-point verbal drop that recovers quickly does not meet the sustained 30-minute criterion. A slight rise in respiratory rate within normal limits, a stable mild headache and one episode of vomiting before admission do not by themselves meet the reappraisal criteria, though all should be monitored.`,
    },
    {
      id: 'q8',
      question: `A 68-year-old woman on warfarin fell at home and struck her head. She is E4 V5 M6 in the emergency department two hours later with no other symptoms. What is the most appropriate management regarding imaging?`,
      options: [
        `Discharge with head injury advice because her GCS is 15`,
        `Arrange CT of the head because of anticoagulant use, even with a GCS of 15`,
        `Observe for 24 hours and scan only if the GCS falls`,
        `Obtain skull radiographs and scan only if a fracture is seen`,
        `Stop warfarin and review in clinic in one week`,
      ],
      correctAnswer: 1,
      explanation: `Older patients and those taking anticoagulants may harbour a significant intracranial haemorrhage despite a normal GCS, because atrophy allows a haematoma to expand before consciousness falls. Guidelines advise CT for patients on anticoagulants after head injury even without other risk factors (NICE 2023: consider CT within 8 hours). Discharge on the basis of GCS alone is unsafe. Waiting for the GCS to fall loses time. Skull radiographs are insensitive and no longer recommended. Stopping warfarin without imaging misses the diagnosis.`,
    },
    {
      id: 'q9',
      question: `A 3-year-old child with fever is brought in at night. She does not localise but withdraws her arm from pressure, moans, and her eyes do not follow her mother's face. Malaria parasites are seen on the film. What is her Blantyre Coma Scale score?`,
      options: [
        `0`,
        `1`,
        `3`,
        `2`,
        `4`,
      ],
      correctAnswer: 3,
      explanation: `In the Blantyre scale, withdrawal of a limb scores 1 for motor (localising would be 2), a moan or inappropriate cry scores 1 for verbal (an appropriate cry would be 2), and undirected eye movements score 0, giving a total of 2; a score of 2 or less indicates coma, consistent with cerebral malaria. A score of 3 would require one more point, for example directed eye movements. The scale ranges from 0 to 5 and must not be confused with the GCS.`,
    },
    {
      id: 'q10',
      question: `A 26-year-old man is brought in very drunk after a road crash, smelling strongly of alcohol, with a scalp laceration. His GCS is E3 V4 M6, and his friends insist he "is always like this when he drinks". What is the most appropriate approach?`,
      options: [
        `Allow him to sleep it off and discharge when sober`,
        `Give intravenous thiamine and discharge in the morning`,
        `Check glucose and oxygenation, and arrange CT of the head because the reduced GCS cannot be attributed to alcohol alone`,
        `Repeat the GCS in 12 hours`,
        `Sedate him to allow suturing and observe overnight`,
      ],
      correctAnswer: 2,
      explanation: `A reduced GCS in an intoxicated patient with a head injury must not be attributed to alcohol alone; intoxicated patients are at higher risk of injury and of missed deterioration. Glucose and oxygenation must be checked and, with a GCS persistently below 15, the head imaged. Letting him sleep it off or waiting 12 hours risks missing an expanding haematoma. Thiamine has a role but does not address the head injury. Sedation further masks the neurological state.`,
    },
    {
      id: 'q11',
      question: `A 55-year-old man has a GCS of 6 after a road crash. The left pupil is fixed and dilated and the right reacts normally. What is his GCS-Pupils (GCS-P) score?`,
      options: [
        `7`,
        `4`,
        `6`,
        `3`,
        `5`,
      ],
      correctAnswer: 4,
      explanation: `The GCS-P is calculated by subtracting the pupil reactivity score (number of pupils unreactive to light: 0, 1 or 2) from the GCS total. With one unreactive pupil the PRS is 1, so GCS-P equals 6 minus 1, which is 5, the keyed answer. Adding rather than subtracting gives 7, and subtracting 2 would be correct only if both pupils were unreactive, giving 4. Leaving the score at 6 ignores the pupil information that the index was designed to include.`,
    },
    {
      id: 'q12',
      question: `A patient's right arm localises to trapezius pinch, while the left arm shows abnormal flexion to fingertip pressure. Eyes open to pressure and she makes incomprehensible sounds. How should her score be recorded?`,
      options: [
        `E2 V2 M5, total 9, with left-sided abnormal flexion documented as a lateralising sign`,
        `E2 V2 M3, total 7, because the worst response is recorded`,
        `E2 V2 M4, total 8, averaging the two sides`,
        `E2 V3 M5, total 10`,
        `E3 V2 M5, total 10`,
      ],
      correctAnswer: 0,
      explanation: `The GCS records the best motor response, which is localising (M5). Asymmetry between the limbs is documented separately as a lateralising sign, here suggesting a right hemisphere lesion. Recording the worst response or averaging the sides is incorrect practice. Incomprehensible sounds score V2, not V3, which requires recognisable words. Eye opening to pressure is E2; E3 would be eye opening to sound.`,
    },
    {
      id: 'q13',
      question: `A 60-year-old woman has a left middle cerebral artery stroke. She is alert with eyes open spontaneously, moves her left arm to command by gesture, but produces only a few garbled sounds. Which statement best describes the interpretation of her GCS?`,
      options: [
        `Her total of 12 indicates moderate depression of consciousness`,
        `She should be intubated because her verbal score is 2`,
        `Her low verbal score reflects dysphasia and should be documented as such, rather than as reduced consciousness`,
        `The GCS cannot be used in stroke and should not be recorded`,
        `She is in locked-in syndrome`,
      ],
      correctAnswer: 2,
      explanation: `Dysphasia from a dominant hemisphere lesion lowers the verbal score in a fully alert patient, so the total misrepresents her consciousness. The reason should be documented, and stroke scales such as the NIHSS describe deficits better. Reading the total as moderate depression of consciousness is the error the question tests. Intubation is not indicated by a verbal score alone. The GCS can still be recorded to track change. Locked-in patients cannot move limbs to command.`,
    },
    {
      id: 'q14',
      question: `Which statement about the Glasgow Coma Scale is correct?`,
      options: [
        `The lowest possible total score is 0`,
        `The motor component is the most strongly associated with outcome after traumatic brain injury`,
        `The eye-opening component mainly tests cortical awareness`,
        `The scale includes assessment of pupil reactivity`,
        `It was developed in 1974 to classify outcome after head injury`,
      ],
      correctAnswer: 1,
      explanation: `The motor score is the most reliable component and has the strongest relationship with outcome; it forms the core of the IMPACT model. The minimum total is 3, as each component scores at least 1; eye opening mainly reflects arousal from the brainstem reticular activating system, not cortical awareness. Pupils are not part of the GCS but are combined in the GCS-P. The 1974 scale assessed consciousness; outcome is measured by the Glasgow Outcome Scale.`,
    },
    {
      id: 'q15',
      question: `A 32-year-old man fell from a roof. He opens his eyes spontaneously and is oriented, but cannot move his arms or legs. He has a sensory level at the clavicles. How should his motor score be handled?`,
      options: [
        `M1, total 10`,
        `M6, because he is oriented`,
        `M2, because extension may be hidden by paralysis`,
        `Record the limb motor score as NT, note the spinal cord injury, and assess facial responses and speech`,
        `Use leg reflex withdrawal as the motor response`,
      ],
      correctAnswer: 3,
      explanation: `A cervical spinal cord injury prevents limb movement, so the motor component cannot be tested and is recorded as NT with a clear note. Scoring M1 would suggest deep coma and grossly misrepresent this alert patient. Assigning M6 because he is oriented is guessing. M2 has no basis. Leg withdrawals may be spinal reflexes and do not reflect brain function. His eye and verbal scores remain valid and reassuring.`,
    },
    {
      id: 'q16',
      question: `In an adult with a minor head injury and initial GCS of 14, which finding is an indication for CT of the head within 1 hour according to the NICE guideline?`,
      options: [
        `A scalp laceration over the occiput`,
        `GCS still below 15 at 2 hours after the injury`,
        `Headache that resolved with paracetamol`,
        `Age of 45 years`,
        `Brief dizziness after the injury`,
      ],
      correctAnswer: 1,
      explanation: `A GCS below 15 at 2 hours after injury is a NICE indication for CT within 1 hour, as is a GCS below 13 on initial assessment. A scalp laceration alone, a resolved headache, an age of 45 and transient dizziness are not themselves listed indications, although age 65 or more is a risk factor for CT in the presence of loss of consciousness or amnesia. The persistence of a reduced GCS is the key point in this vignette.`,
    },
    {
      id: 'q17',
      question: `A 22-year-old woman ingested an unknown quantity of a benzodiazepine. Her GCS is E1 V2 M5, she has a gag reflex, saturation is 97% on room air, respiratory rate 14, and she has not vomited. She can be watched closely in a high-dependency area. What is the most appropriate airway management?`,
      options: [
        `Immediate intubation because the GCS is 8`,
        `Insertion of a nasopharyngeal airway and discharge when awake`,
        `Give flumazenil routinely to reverse the GCS`,
        `Intubate only after a CT of the head`,
        `Close observation in the recovery position with airway reassessment, intubating if protective reflexes or ventilation fail`,
      ],
      correctAnswer: 4,
      explanation: `In poisoning, the "GCS 8, intubate" rule is unreliable; many patients with low scores maintain their airway and recover. With intact reflexes, adequate ventilation and close observation, careful monitoring with readiness to intubate is appropriate. Routine intubation on the number alone exposes her to unnecessary risk. Discharge before full recovery is unsafe. Routine flumazenil can precipitate seizures, particularly in mixed overdoses. CT is not a prerequisite for airway decisions in this context.`,
    },
    {
      id: 'q18',
      question: `A 2-year-old child with a head injury cries but cannot be consoled, opens the eyes to her mother's voice and withdraws to fingertip pressure but not to touch. Using the paediatric GCS, what is her score?`,
      options: [
        `E3 V4 M4, total 11`,
        `E3 V5 M4, total 12`,
        `E4 V4 M4, total 12`,
        `E3 V4 M5, total 12`,
        `E2 V3 M4, total 9`,
      ],
      correctAnswer: 0,
      explanation: `Eye opening to voice scores E3, and an irritable or inconsolable cry, less than her usual ability, is V4; V5 would require usual babbling or words. Withdrawal from pressure (not touch) is M4, whereas withdrawal to touch or localising would be M5, so the total is 11. E4 would need spontaneous eye opening, and E2 V3 would describe eye opening to pressure and crying only to pressure.`,
    },
    {
      id: 'q19',
      question: `A head-injured man has been intubated in a peripheral hospital and is being transferred to UNTH. The transfer letter says only "unconscious, GCS 3". What is the most important deficiency in this documentation?`,
      options: [
        `It does not state the patient's blood group`,
        `It uses the GCS instead of the AVPU scale`,
        `It does not include the FOUR score`,
        `It omits the pre-intubation GCS in components with timing, pupils and the drugs given`,
        `It should have stated the Glasgow Outcome Scale`,
      ],
      correctAnswer: 3,
      explanation: `After sedation and paralysis the GCS cannot be assessed, so a score of 3 in an intubated patient is uninterpretable. The receiving team needs the pre-intubation GCS in components with times, the pupils, lateralising signs and the drugs given, including sedatives and mannitol. Blood group is useful but less critical to neurological decisions. AVPU is cruder than the GCS. The FOUR score is optional. The Glasgow Outcome Scale measures recovery, not acute state.`,
    },
    {
      id: 'q20',
      question: `A 40-year-old man with a GCS of 7 has a right fixed dilated pupil and left extensor posturing after a fall. He is intubated and normotensive, and the neurosurgical team will take him to theatre in 30 minutes after CT. Which drug intervention is most appropriate while awaiting surgery?`,
      options: [
        `Dexamethasone 8 mg intravenously`,
        `Furosemide 40 mg intravenously alone`,
        `Mannitol 20% 0.25–1 g/kg intravenously over about 15–20 minutes`,
        `Hypotonic 0.45% saline infusion`,
        `Nimodipine 60 mg orally`,
      ],
      correctAnswer: 2,
      explanation: `Signs of herniation in a normotensive patient awaiting surgery justify a hyperosmolar agent such as mannitol 0.25–1 g/kg (or hypertonic saline per protocol) as a temporising measure. Corticosteroids increased mortality in the CRASH trial and are not used for TBI. Furosemide alone is not an effective first-line treatment for herniation. Hypotonic fluids worsen cerebral oedema. Nimodipine is used in aneurysmal subarachnoid haemorrhage, not for herniation in trauma.`,
    },
    {
      id: 'q21',
      question: `A patient with severe facial trauma has massively swollen eyelids. He answers questions correctly and squeezes and releases your hand on request. How should the eye-opening component be recorded?`,
      options: [
        `As NT (or C for closed by swelling), with the reason documented`,
        `As E1, giving a total of 12`,
        `As E4, because he is clearly awake`,
        `As E3, because he responds to voice`,
        `As E2, because pressure is needed to open the lids`,
      ],
      correctAnswer: 0,
      explanation: `When eye opening is prevented by a local factor such as periorbital swelling, it cannot be tested and should be recorded as NT (or C), with the reason documented. Scoring E1 would wrongly imply absent arousal and make the patient look more seriously impaired. Assigning E4 or E3 is guessing about a response that cannot be observed. Forcing the lids open with pressure is not a valid test and may harm an injured eye.`,
    },
    {
      id: 'q22',
      question: `A 29-year-old man with a GCS of 11 after a road crash had a CT scan showing a small contusion. He arrived 90 minutes after injury and is normotensive. Which treatment is supported by the CRASH-3 trial?`,
      options: [
        `Methylprednisolone infusion over 48 hours`,
        `Prophylactic hypothermia to 33 °C`,
        `Tranexamic acid 1 g intravenously over 10 minutes followed by 1 g over 8 hours`,
        `Routine hyperventilation to a PaCO2 of 3.5 kPa`,
        `Phenytoin infusion for 6 months`,
      ],
      correctAnswer: 2,
      explanation: `CRASH-3 showed that tranexamic acid given within 3 hours to adults with TBI and a GCS of 12 or less or intracranial bleeding on CT reduced head injury deaths, mainly in mild to moderate injury. Steroids increased mortality in the CRASH trial. Prophylactic hypothermia has not improved outcomes. Routine hyperventilation causes cerebral vasoconstriction and ischaemia. Short-term seizure prophylaxis may be used, but a 6-month course is not indicated.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old man appears unresponsive after a basilar artery thrombosis: eyes closed, no speech and no limb movement to central stimulation. A nurse notices him blinking when spoken to. Which is the most important next step in assessment?`,
      options: [
        `Score E1 V1 M1 and discuss withdrawal of treatment at the bedside`,
        `Apply a harder sternal rub to elicit a motor response`,
        `Record a GCS of 3 and repeat in 4 hours`,
        `Test plantar responses to determine the motor score`,
        `Ask him to look up and down and to blink on command, considering locked-in syndrome`,
      ],
      correctAnswer: 4,
      explanation: `A ventral pontine lesion from basilar thrombosis can produce locked-in syndrome: the patient is fully aware but can only move the eyes vertically and blink. Testing vertical eye movement and blinking to command identifies this. Recording a GCS of 3 or discussing prognosis at the bedside would be a serious error. Harder painful stimuli add nothing and may harm. Plantar responses are not part of the GCS motor score.`,
    },
    {
      id: 'q24',
      question: `Which change in a head-injured patient's GCS is most worrying for an evolving intracranial lesion?`,
      options: [
        `E4 V5 M6 to E4 V4 M6 after the patient wakes from sleep at 03:00`,
        `E3 V4 M6 to E4 V5 M6 over 6 hours`,
        `E4 V4 M6 to E3 V4 M6 just after intravenous morphine`,
        `E4 V5 M6 to E3 V4 M4 over one hour, with no drugs given`,
        `E2 VT M5 to E2 VT M5 at the next hourly check`,
      ],
      correctAnswer: 3,
      explanation: `A fall of 4 points, including a two-point fall in the motor score, over an hour without any drug explanation is a NICE trigger for urgent reappraisal and suggests an expanding lesion. Brief disorientation on waking may be transient but still needs rechecking. Improvement over 6 hours is reassuring. A one-point fall after morphine may be drug-related, though it must still be monitored. An unchanged score in an intubated patient shows stability.`,
    },
    {
      id: 'q25',
      question: `In a district hospital with no CT and no neurosurgeon, a 28-year-old man deteriorates from E3 V4 M6 to E1 V2 M4 over 40 minutes with a dilated right pupil and left hemiparesis after a blow to the right temple. Transfer would take 6 hours. The surgeon has been trained in the technique and has telephoned the neurosurgeon. What is the most appropriate action?`,
      options: [
        `Continue half-hourly observations and transfer in the morning`,
        `Exploratory burr hole on the right side after securing the airway and giving mannitol`,
        `Exploratory burr hole on the left side, contralateral to the pupil`,
        `Lumbar puncture to measure the pressure`,
        `Give dexamethasone and transfer by road`,
      ],
      correctAnswer: 1,
      explanation: `Rapid deterioration with a right dilated pupil, left hemiparesis and a right temporal blow indicates a right-sided expanding haematoma. When transfer would be too slow and a trained surgeon has neurosurgical advice, an emergency burr hole on the side of the dilated pupil can save life. Waiting means likely death. The contralateral side is wrong. Lumbar puncture with raised intracranial pressure risks tonsillar herniation. Steroids are harmful in TBI and the delay remains.`,
    },
  ],
};

export default article;
