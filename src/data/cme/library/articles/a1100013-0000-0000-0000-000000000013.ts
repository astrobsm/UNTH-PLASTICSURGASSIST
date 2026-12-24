import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Cardiopulmonary Resuscitation: Evidence-Based Practice from Basic to Advanced Life Support`,

  overview: `Cardiac arrest is the most time-critical emergency in medicine. From the moment the heart stops pumping effectively, the brain begins to die, and every minute that passes without chest compressions or, where appropriate, defibrillation reduces the chance that the patient will walk out of hospital with an intact mind. No other emergency so rewards preparation and so punishes hesitation. A medical student on the first surgery posting may be the first trained person to reach a collapsed patient in the ward corridor; a house officer will often be the first doctor at an in-hospital arrest, and may have to lead it for several minutes before a senior or the anaesthetist arrives.

This lecture builds cardiopulmonary resuscitation (CPR) from first principles. It begins with definitions and the size of the problem, then explains what actually happens to the heart and brain during arrest and why compressions, defibrillation and adrenaline work the way they do. It then walks through recognition and the chain of survival, adult basic life support (BLS), the measurable components of high-quality CPR and how a resuscitation team is organised, rhythm recognition and safe defibrillation, and the advanced life support (ALS) algorithm with the evidence behind each drug and airway choice. Separate sections cover the reversible causes (the 4 Hs and 4 Ts), cardiac arrest in special circumstances that matter to surgeons (trauma, theatre, local anaesthetic toxicity, anaphylaxis, pregnancy, drowning and hypothermia), resuscitation of infants and children, care after return of spontaneous circulation (ROSC), ethics and communication, and the realities of resuscitation in a resource-limited Nigerian hospital.

The recommendations are drawn mainly from the International Liaison Committee on Resuscitation (ILCOR) consensus on science, the 2020 American Heart Association (AHA) guidelines with their 2023 focused update, and the 2021 European Resuscitation Council (ERC) and Resuscitation Council UK guidelines. Both the AHA and the ERC issued further revisions in 2025. The core of the algorithm (compression rate and depth, the 30:2 ratio, early defibrillation, adrenaline 1 mg and amiodarone 300 mg) has been stable across these revisions, but details change, so always check the protocol your hospital has adopted. Where the AHA and ERC differ, this lecture says so.

One idea governs everything that follows. Survival from cardiac arrest depends far more on doing simple things well and early (recognising arrest, pushing hard and fast, minimising pauses, and shocking a shockable rhythm without delay) than on any drug or device. The drugs are supporting actors; the compressions and the shock are the main event.`,

  learningObjectives: [
    `Define cardiac arrest, ROSC, the shockable and non-shockable rhythms, and distinguish in-hospital from out-of-hospital arrest`,
    `Explain the physiology of blood flow during CPR, coronary perfusion pressure and the three-phase model of ventricular fibrillation`,
    `Recognise cardiac arrest promptly, including agonal breathing, and activate help using the chain of survival`,
    `Perform adult basic life support with high-quality compressions, effective ventilation and safe use of an AED`,
    `Apply the adult ALS algorithm for shockable and non-shockable rhythms, including correct drug doses, timing and the evidence behind them`,
    `Identify and treat the 4 Hs and 4 Ts, with particular attention to causes common on surgical wards and in theatre`,
    `Modify resuscitation for trauma, pregnancy, local anaesthetic toxicity, anaphylaxis, drowning, hypothermia and children`,
    `Outline structured post-resuscitation care and the principles of neurological prognostication`,
    `Discuss DNACPR decisions, termination of resuscitation, family communication and documentation in the Nigerian context`,
    `Adapt resuscitation practice to settings with limited equipment, drugs and personnel`,
  ],

  sections: [
    {
      title: `Definitions and Key Terms`,
      content: `Precise language matters in resuscitation because each term triggers a specific action. A team that cannot agree on whether a patient has a pulse, or whether a rhythm is shockable, will hesitate, and hesitation kills.`,
      subsections: [
        {
          title: `Cardiac arrest and related states`,
          content: `**Cardiac arrest** is the cessation of effective mechanical activity of the heart, so that there is no circulation capable of sustaining life. Clinically the patient is unresponsive, is not breathing normally and has no palpable central pulse. The electrical activity of the heart may be chaotic (ventricular fibrillation), organised but ineffective (pulseless ventricular tachycardia or pulseless electrical activity) or absent (asystole).

**Sudden cardiac death** is an unexpected death from a cardiac cause, usually within an hour of symptom onset, in a person without a known immediately fatal condition. Most sudden cardiac deaths in adults are caused by ventricular arrhythmias complicating coronary artery disease or cardiomyopathy.

**Respiratory arrest** is the absence of breathing with a preserved pulse. If untreated, hypoxia causes cardiac arrest within minutes. Respiratory arrest is the commonest prelude to cardiac arrest in children, in drowning, in opioid or snakebite toxicity and in airway obstruction.

**Return of spontaneous circulation (ROSC)** is the restoration of a sustained, perfusing heart rhythm with a palpable pulse or measurable blood pressure. ROSC is not survival: many patients who achieve ROSC die in the following days from brain injury or multi-organ failure.

**Peri-arrest** describes the unstable period immediately before an arrest or after ROSC, when life-threatening arrhythmias, hypotension or hypoxia are present and arrest may occur at any moment.`,
        },
        {
          title: `In-hospital versus out-of-hospital arrest`,
          content: `**Out-of-hospital cardiac arrest (OHCA)** is usually sudden, often caused by a primary cardiac arrhythmia, and often witnessed by lay bystanders. Survival depends almost entirely on bystander CPR and early defibrillation.

**In-hospital cardiac arrest (IHCA)** is different. Most in-hospital arrests are not sudden. They are the end point of progressive physiological deterioration (rising respiratory rate, falling blood pressure, falling oxygen saturation, declining consciousness) that was often recorded on the observation chart hours before the arrest. The commonest initial rhythms are non-shockable. The key intervention for IHCA is therefore prevention: recognising and treating the deteriorating patient before the heart stops.

| Feature | Out-of-hospital arrest | In-hospital arrest |
|---|---|---|
| Typical cause | Primary arrhythmia, coronary disease | Progressive hypoxia, shock, sepsis, bleeding |
| Initial rhythm | VF/pVT more often than in hospital | Mostly PEA or asystole |
| Warning signs | Often none | Usually present hours before |
| First responder | Lay bystander | Nurse or junior doctor |
| Key link in chain | Bystander CPR and public AED | Early warning and rapid response |`,
        },
        {
          title: `Rhythm vocabulary`,
          content: `The four cardiac arrest rhythms are divided into two treatment groups.

- **Shockable rhythms:** ventricular fibrillation (VF) and pulseless ventricular tachycardia (pVT). These are treated with defibrillation.
- **Non-shockable rhythms:** asystole and pulseless electrical activity (PEA). Defibrillation does not help and wastes compression time; treatment is CPR, adrenaline and correction of the cause.

**PEA** means organised electrical activity on the monitor that would normally produce a pulse, but no pulse is palpable. It is not a single rhythm but a clinical state, and it almost always has a cause (hypovolaemia, hypoxia, tension pneumothorax, tamponade, massive pulmonary embolism) that must be sought. **Pseudo-PEA** describes a heart that is contracting weakly, visible on ultrasound, but producing too little pressure for a palpable pulse; it carries a better prognosis than true electromechanical dissociation.`,
        },
      ],
    },
    {
      title: `Epidemiology and Outcomes`,
      content: `Cardiac arrest is common, and its outcome is poor in every health system. The figures below are approximate and vary widely with how arrests are counted, which is itself a lesson: survival statistics depend heavily on registries, and most low-income countries have none.`,
      subsections: [
        {
          title: `The global picture`,
          content: `A widely cited systematic review of OHCA (Berdowski and colleagues, 2010) found that emergency medical services attempted resuscitation in roughly 40–60 people per 100,000 population each year, varying by continent, with survival to discharge averaging under 10%. In high-income systems with strong bystander CPR, public access defibrillation and organised emergency medical services, survival from OHCA reaches about 10–12% overall and much higher, sometimes above 30%, for witnessed VF arrests. Registries of IHCA in high-income countries report survival to discharge of roughly 20–25%, but survival from in-hospital PEA and asystole is much lower than from VF.

The determinants of survival are consistent everywhere:

- Witnessed arrest and immediate bystander CPR (which roughly doubles to triples survival)
- A shockable initial rhythm
- Short time to defibrillation (survival in VF falls by roughly 7–10% for each minute without CPR or a shock)
- High-quality compressions with few interruptions
- Organised post-resuscitation care
- A reversible underlying cause`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population data on cardiac arrest in Nigeria and most of sub-Saharan Africa do not exist. There is no national cardiac arrest registry, pre-hospital emergency medical services are limited or absent in most areas, public access defibrillators are rare, and bystander CPR training is uncommon outside health workers. Published reports from Nigerian teaching hospitals are mostly small single-centre audits of in-hospital resuscitation; they consistently describe low survival to discharge, delayed recognition, incomplete resuscitation equipment and limited training of ward staff. You should treat any precise local survival figure with caution unless you can see the source.

What can be said with confidence is that the causes of arrest on our surgical and obstetric wards are dominated by conditions that develop over hours and are often preventable: haemorrhage (trauma, gastrointestinal bleeding, postpartum haemorrhage), sepsis (peritonitis, necrotising soft tissue infection, burns), hypoxia (airway obstruction, aspiration, pneumonia), electrolyte disorders (hyperkalaemia in acute kidney injury and crush injury), anaemia, eclampsia, poisoning and envenomation. This shapes the priority: in our setting, the greatest gains come from recognising and correcting deterioration before arrest, and from training every nurse and doctor to deliver excellent basic life support.`,
        },
      ],
    },
    {
      title: `Physiology of Arrest and of CPR`,
      content: `Understanding why CPR works, and how poorly it works even when done well, explains almost every recommendation in the guidelines.`,
      subsections: [
        {
          title: `What happens when the heart stops`,
          content: `Within seconds of circulatory arrest the brain, which has no oxygen store, loses consciousness (typically within 10–20 seconds). Agonal gasping may continue for a minute or more and is frequently mistaken for breathing. Cerebral high-energy phosphate stores are exhausted within about five minutes, and after roughly 4–6 minutes of no flow, irreversible neuronal injury begins, worst in the hippocampus, cerebral cortex, cerebellar Purkinje cells and basal ganglia. The myocardium also becomes ischaemic: the fibrillating heart consumes oxygen at a high rate, and its energy reserves are depleted progressively, which is why a shock delivered late is less likely to succeed.

At the cellular level, ischaemia causes failure of ATP-dependent ion pumps, intracellular calcium overload, release of excitatory neurotransmitters such as glutamate, and activation of destructive enzymes. When circulation is restored, reperfusion generates oxygen free radicals and a systemic inflammatory response that adds further injury. This reperfusion injury is the reason post-resuscitation care (controlled oxygen, blood pressure and temperature) matters.`,
        },
        {
          title: `How chest compressions generate flow`,
          content: `Two mechanisms contribute, and both explain the technique.

- **Cardiac pump:** the heart is squeezed between the sternum and the vertebral column, ejecting blood forward because the valves prevent backflow.
- **Thoracic pump:** compression raises pressure throughout the chest, pushing blood out of the thorax into the extrathoracic arteries; veins collapse at the thoracic inlet and venous valves limit retrograde flow.

Even excellent compressions generate only about 25–30% of normal cardiac output. Blood flow to the myocardium occurs mainly during the **decompression (relaxation) phase**, when aortic pressure exceeds right atrial pressure. The difference between aortic diastolic pressure and right atrial pressure is the **coronary perfusion pressure (CPP)**. Animal and human studies show that ROSC is unlikely unless CPP exceeds roughly 15–20 mmHg.

CPP builds up slowly over successive compressions and falls almost immediately when compressions stop. After a pause it may take a dozen or more compressions to recover. This is the physiological reason for the obsession with minimising interruptions: every pause for a pulse check, a ventilation or a badly planned shock throws away the pressure the team has worked to build.

Full **chest recoil** matters for the same reason. Recoil creates a slightly negative intrathoracic pressure that draws venous blood back into the heart. Leaning on the chest between compressions reduces venous return, cardiac output and coronary perfusion. **Excessive ventilation** raises intrathoracic pressure, impedes venous return and lowers CPP, so it is harmful during CPR.`,
        },
        {
          title: `The three-phase model of VF`,
          content: `Weisfeldt and Becker (2002) proposed a time-sensitive model of VF arrest that remains a useful teaching framework.

| Phase | Approximate time from collapse | Physiology | Most effective intervention |
|---|---|---|---|
| Electrical | 0–4 minutes | Myocardium still has energy reserves | Immediate defibrillation |
| Circulatory | About 4–10 minutes | Myocardial energy depleted; shock alone often fails | CPR to restore CPP, then shock |
| Metabolic | Beyond about 10 minutes | Global ischaemia and reperfusion injury | Survival poor; post-arrest care and novel therapies |

The practical lessons are that a witnessed, monitored VF arrest (for example in theatre or a coronary care unit) should be shocked immediately, and that in all other arrests compressions should start at once and continue while the defibrillator is being attached and charged.`,
        },
      ],
    },
    {
      title: `Recognition and the Chain of Survival`,
      content: `Survival depends on a sequence of linked actions, each of which must happen promptly. The guidelines describe this as the **chain of survival**; a chain is only as strong as its weakest link.`,
      subsections: [
        {
          title: `The links of the chain`,
          content: `The ERC chain has four links; the AHA 2020 chains have six, because they list advanced resuscitation and recovery as separate links. The ideas overlap closely and can be taught as five steps:

1. Early recognition and call for help (and, in hospital, prevention of arrest by recognising deterioration)
2. Early CPR to buy time
3. Early defibrillation to restart the heart
4. Advanced resuscitation and post-resuscitation care to restore quality of life
5. Recovery and rehabilitation, including support for survivors and families

For IHCA the first link is surveillance: regular observations, an early warning score, a clear trigger for calling a senior, and a team that responds. A patient whose respiratory rate has climbed from 18 to 32 breaths per minute over a night shift is telling you that something is wrong long before the heart stops.`,
        },
        {
          title: `Recognising cardiac arrest`,
          content: `The diagnosis is clinical and must be made in under 10 seconds.

- **Unresponsive:** no response to voice and a firm shoulder shake.
- **Not breathing normally:** look, listen and feel for no more than 10 seconds. Occasional gasps, slow laboured or noisy breaths are **agonal breathing** and must be treated as cardiac arrest. Agonal breathing occurs in a large proportion of arrests and is the commonest reason bystanders fail to start CPR.
- **No pulse:** trained providers may feel for a carotid pulse at the same time as assessing breathing. Pulse palpation is unreliable, even for health workers, so if there is any doubt, start CPR. The harm of compressing a patient who has a weak pulse is far smaller than the harm of withholding compressions from a patient in arrest.

A brief seizure at the onset of arrest is common and can be misinterpreted as epilepsy. Always check breathing once the jerking stops.`,
        },
        {
          title: `Preventing in-hospital arrest`,
          content: `Early warning scores such as the National Early Warning Score 2 (NEWS2) aggregate respiratory rate, oxygen saturation, systolic blood pressure, pulse, level of consciousness and temperature into a single number with escalation thresholds. Their value lies less in the score itself than in a culture where an abnormal score leads to a prompt review and a senior call. The house officer's role in prevention is concrete:

- Read the observation chart at every review, not just the latest set
- Act on abnormal values, especially respiratory rate, which is the most sensitive and most neglected sign
- Use a structured ABCDE assessment and treat as you go
- Escalate using SBAR (situation, background, assessment, recommendation)
- Clarify and document resuscitation status in patients for whom CPR would not be appropriate, before the crisis`,
        },
      ],
    },
    {
      title: `Adult Basic Life Support`,
      content: `Basic life support is the foundation on which all advanced care rests. It requires no equipment and can be delivered by anyone. Every health worker should be able to perform it automatically.`,
      subsections: [
        {
          title: `The BLS sequence`,
          content: `1. **Safety:** check that the environment is safe for you and the patient (traffic, electricity, fire, water). In hospital, put on gloves if they are immediately available but do not delay.
2. **Response:** shake the shoulders and ask loudly, "Are you all right?"
3. **Shout for help** if unresponsive.
4. **Open the airway and assess breathing:** head tilt and chin lift; look, listen and feel for normal breathing for no more than 10 seconds (and check the carotid pulse if trained).
5. **Call:** if not breathing normally, call the emergency number (in hospital the arrest team; in the community the national emergency number 112, although response is not yet reliable in every state, so also know your local ambulance or hospital number) and ask for an AED or defibrillator. Use a mobile phone on speaker so you can start compressions while talking.
6. **Start compressions:** 30 compressions then 2 rescue breaths.
7. **Attach the AED** as soon as it arrives and follow its prompts.
8. **Continue** until the patient shows signs of life, qualified help takes over, or you are exhausted.

The sequence begins with compressions rather than breaths (C-A-B) in adults because most adult arrests are cardiac in origin, the blood is still oxygenated in the first minutes, and starting with airway manoeuvres delays the first compression.`,
        },
        {
          title: `Compression technique`,
          content: `Kneel beside the patient, or in hospital lower the bed and stand on a step if needed. Place the heel of one hand on the **centre of the chest, on the lower half of the sternum**, with the other hand on top and fingers interlocked. Keep the arms straight, the shoulders vertically above the hands, and use body weight rather than arm muscles.

| Component | Adult target |
|---|---|
| Rate | 100–120 per minute |
| Depth | 5–6 cm |
| Recoil | Complete release after each compression |
| Interruptions | Under 10 seconds for any pause |
| Ratio without advanced airway | 30 compressions to 2 breaths |
| Compressor change | About every 2 minutes |

Compress on a firm surface. Most hospital mattresses absorb part of each compression; deflate an air mattress using its CPR release, and use a backboard if one is available, but do not delay starting compressions to find one. Rib fractures are common with adequate compressions, particularly in elderly patients, and are not a reason to compress less hard.`,
        },
        {
          title: `Ventilation in BLS`,
          content: `Each rescue breath should last about one second and produce visible chest rise, no more. Larger or faster breaths inflate the stomach, cause regurgitation and aspiration, and raise intrathoracic pressure. Pause compressions only for the two breaths; aim to resume compressions within 10 seconds.

In hospital, use a pocket mask or a bag-valve-mask with oxygen. Bag-mask ventilation is a two-person skill: one person holds the mask with both hands using a jaw thrust while another squeezes the bag. One-person bag-mask ventilation by an inexperienced operator often fails to ventilate at all. An oropharyngeal (Guedel) airway, sized from the incisors to the angle of the jaw, helps maintain the airway in an unconscious patient without a gag reflex.

If a rescuer is untrained or unwilling to give breaths, **compression-only CPR** is far better than nothing and is what dispatchers instruct untrained callers to do. In children and in asphyxial arrests (drowning, choking), ventilation is more important and should be included whenever possible.`,
        },
        {
          title: `Using an AED`,
          content: `An automated external defibrillator analyses the rhythm and advises a shock only for VF or pVT. It is safe and simple enough for untrained lay people.

1. Switch on the AED and follow the voice prompts.
2. Expose and dry the chest; apply one pad below the right clavicle and the other in the left mid-axillary line over the fifth or sixth intercostal space (the V6 position).
3. Continue compressions while the pads are applied.
4. Stand clear while the AED analyses.
5. If a shock is advised, ensure nobody is touching the patient, then press the shock button.
6. Restart compressions immediately for 2 minutes without checking the pulse.
7. If no shock is advised, restart compressions immediately.

Remove medication patches from the pad sites, keep pads several centimetres away from an implanted pacemaker or defibrillator, shave a very hairy chest quickly if the pads will not stick, and move a patient lying in water to a dry surface. Never delay the shock to complete these refinements if they would take long.`,
        },
        {
          title: `Choking and the recovery position`,
          content: `Foreign body airway obstruction is a preventable cause of arrest. If the patient can cough effectively, encourage coughing. If coughing becomes ineffective but the patient is conscious, give up to **5 back blows** between the shoulder blades, then up to **5 abdominal thrusts**, and alternate. In infants under one year use back blows and chest thrusts, never abdominal thrusts. If the patient becomes unconscious, start CPR; compressions themselves may dislodge the obstruction, and look in the mouth before each breath.

An unconscious patient who is breathing normally should be placed in the **recovery position** to protect the airway from the tongue and from aspiration, with breathing reassessed frequently, because breathing may stop.`,
        },
      ],
    },
    {
      title: `High-Quality CPR and Team Resuscitation`,
      content: `The quality of CPR in real arrests is often poor: compressions are too shallow, too slow or too fast, pauses are long, and patients are over-ventilated. Measuring and leading CPR quality is the job of the team leader.`,
      subsections: [
        {
          title: `Measurable markers of quality`,
          content: `| Marker | Target | Why it matters |
|---|---|---|
| Chest compression fraction | Above 80% of arrest time | Each pause drops coronary perfusion pressure |
| Pre-shock pause | Under 5 seconds | Shock success falls with longer pauses |
| Compression depth | 5–6 cm in adults | Shallow compressions produce little flow |
| Compression rate | 100–120 per minute | Faster rates reduce depth and recoil |
| Ventilation rate with advanced airway | About 10 per minute | Over-ventilation lowers venous return |
| ETCO2 during CPR | Above 10 mmHg, ideally above 20 mmHg | Reflects cardiac output generated |

Compressors tire within one to two minutes, often without realising that their depth has fallen. Change compressors at each 2-minute rhythm check, with the incoming person ready so that the swap takes no more than a couple of seconds. Audiovisual feedback devices, built into many modern defibrillators, improve compression metrics; a metronome or simply counting aloud helps where they are absent.`,
        },
        {
          title: `Capnography during CPR`,
          content: `Waveform capnography measures end-tidal carbon dioxide (ETCO2), which during CPR depends mainly on pulmonary blood flow and therefore on cardiac output.

- **Confirms tracheal tube placement:** a sustained waveform confirms the tube is in the trachea; a flat trace means oesophageal placement until proven otherwise (or a total absence of pulmonary blood flow).
- **Monitors CPR quality:** a falling ETCO2 often means the compressor is tiring.
- **Detects ROSC:** a sudden sustained rise, often to above 35–40 mmHg, suggests ROSC without stopping compressions to check.
- **Contributes to prognosis:** persistently low ETCO2 (below 10 mmHg) after 20 minutes of ALS is associated with very poor outcome, but it should never be used alone to stop resuscitation.`,
        },
        {
          title: `Team roles and leadership`,
          content: `An effective team has a leader who stands back, does not perform tasks, and keeps a view of the whole resuscitation. Typical roles are:

- **Team leader:** allocates roles, interprets rhythms, decides on shocks and drugs, considers causes, keeps time.
- **Compressors:** at least two, alternating every 2 minutes.
- **Airway manager:** bag-mask ventilation, airway adjuncts, supraglottic airway or intubation if skilled.
- **Defibrillator operator:** attaches pads, charges in anticipation, delivers shocks safely.
- **Vascular access and drugs:** cannulation or intraosseous access, drug preparation and administration.
- **Recorder and timekeeper:** times of arrest, shocks, drugs and rhythm checks.

In many of our wards there may be only two or three people at first. The leader then also performs tasks, and the priority order is always compressions first, defibrillation second, airway and drugs after.

Use **closed-loop communication**: the leader gives a clear instruction to a named person ("Ada, give 1 mg of adrenaline IV now"), the person repeats it, does it and confirms ("1 mg adrenaline given"). A brief **pre-briefing** if you know an arrest is likely, and a **debriefing** afterwards, improve both performance and team wellbeing.`,
        },
      ],
    },
    {
      title: `Rhythm Recognition and Defibrillation`,
      content: `Defibrillation is the only treatment that reliably terminates VF and pVT. It works by depolarising a critical mass of myocardium simultaneously, allowing the sinus node to resume control.`,
      subsections: [
        {
          title: `The four arrest rhythms`,
          content: `| Rhythm | Monitor appearance | Treatment group |
|---|---|---|
| Ventricular fibrillation | Chaotic irregular deflections, no identifiable QRS; coarse or fine | Shockable |
| Pulseless VT | Regular broad complexes, usually above 150 per minute, no pulse | Shockable |
| Asystole | Flat or nearly flat line, sometimes with P waves only | Non-shockable |
| PEA | Any organised rhythm that should produce a pulse, but no pulse | Non-shockable |

Before calling asystole, check that the leads are connected, the gain is turned up and the correct lead is selected; fine VF can look like asystole at low gain. If it is genuinely uncertain whether a rhythm is fine VF or asystole, continue compressions rather than shocking; good compressions may coarsen VF and make a later shock more likely to succeed. Asystole with P waves (ventricular standstill) may respond to pacing.`,
        },
        {
          title: `Delivering a shock safely`,
          content: `Most defibrillators in current use are biphasic. Energy levels follow the manufacturer's recommendation:

| Device | First shock | Subsequent shocks |
|---|---|---|
| Biphasic (adult) | At least 150 J (ERC) or 120–200 J (AHA) per manufacturer | Same or higher, up to the device maximum |
| Monophasic (adult) | 360 J | 360 J |
| Any device (child) | 4 J/kg (ERC); 2–4 J/kg (AHA) | 4 J/kg (ERC; up to 8 J/kg for refractory VF); AHA at least 4 J/kg, up to 10 J/kg; never above the adult dose |

Use self-adhesive pads in preference to paddles: they allow hands-off defibrillation and shorter pauses. The safe sequence that minimises the pre-shock pause is:

1. Continue compressions while the operator charges the defibrillator.
2. Remove oxygen at least a metre from the chest unless it is connected to a closed circuit such as a tracheal tube.
3. Announce "Charging, everybody else stand clear" while compressions continue.
4. When charged, the compressor stands clear, the operator visually confirms everyone is clear and delivers the shock.
5. Resume compressions immediately for 2 minutes; do not pause for a pulse or rhythm check.

If VF arrest is witnessed and monitored, for example in theatre or after cardiac surgery, up to three rapid successive shocks may be given before starting compressions (ERC and RCUK). Guidelines differ slightly in how these stacked shocks count towards the timing of adrenaline and amiodarone, so follow the protocol your unit has adopted.`,
        },
        {
          title: `Refractory VF and newer strategies`,
          content: `**Refractory VF** persists after three or more shocks. Check pad position and contact, consider ischaemia or electrolyte causes, and consider changing the pad vector from antero-lateral to antero-posterior. The DOSE-VF trial (Cheskes and colleagues, 2022) found that in adults with refractory OHCA VF, both vector change and double sequential external defibrillation (two defibrillators shocking in rapid sequence) improved survival to hospital discharge compared with standard defibrillation. Guidelines now permit vector change, and some permit double sequential shocks, in experienced hands.

Do not confuse defibrillation with **synchronised cardioversion**, which is used for tachyarrhythmias with a pulse. In cardioversion the shock is timed to the R wave to avoid the vulnerable period of the T wave; in pulseless VF there is no organised R wave to synchronise to, so the shock must be unsynchronised.`,
        },
        {
          title: `Peri-arrest arrhythmias with a pulse`,
          content: `Many arrests are preceded by a bradycardia or tachycardia that could have been treated. The first question is always whether the patient is **unstable**, shown by any of four adverse features: shock (hypotension, pallor, sweating, cold extremities, confusion), syncope, myocardial ischaemia (chest pain, ischaemic ECG changes) or heart failure (pulmonary oedema, raised jugular venous pressure). Give oxygen if hypoxaemic, obtain IV access, record a 12-lead ECG and correct electrolytes while you call for senior help.

| Situation | First-line management |
|---|---|
| Bradycardia with adverse features | Atropine 500 micrograms IV, repeated to a total of 3 mg (ERC); AHA uses 1 mg doses to 3 mg. If ineffective: transcutaneous pacing or an adrenaline or isoprenaline infusion, with expert help |
| Bradycardia with risk of asystole (Mobitz II, complete heart block with broad QRS, recent asystole, pauses over 3 seconds) | Seek expert help early for pacing even if stable |
| Tachycardia with adverse features | Synchronised DC cardioversion under sedation or anaesthesia, up to three attempts; then amiodarone 300 mg IV over 10–20 minutes and repeat cardioversion |
| Stable regular narrow-complex tachycardia | Vagal manoeuvres (modified Valsalva), then adenosine 6 mg rapid IV bolus with a flush, then 12 mg (ERC adds 18 mg) |
| Stable irregular narrow-complex tachycardia (probable AF) | Rate control with a beta-blocker, or digoxin or amiodarone in heart failure; anticoagulation decisions follow |
| Stable broad-complex tachycardia | Treat as VT if in doubt; amiodarone 300 mg IV over 10–60 minutes; magnesium for torsades |

On a surgical ward, look for the precipitant before reaching for a drug: hypovolaemia and pain drive sinus tachycardia, which needs fluids and analgesia, never cardioversion; hypokalaemia and hypomagnesaemia after bowel surgery or diarrhoea provoke arrhythmias; and opioids, hypoxia and raised vagal tone cause bradycardia.`,
        },
      ],
    },
    {
      title: `The Adult Advanced Life Support Algorithm`,
      content: `Advanced life support adds rhythm-guided treatment, drugs, advanced airway management and a systematic search for the cause. Throughout, high-quality compressions continue, and every ALS intervention is performed without interrupting them unnecessarily.`,
      subsections: [
        {
          title: `The universal structure`,
          content: `1. Confirm cardiac arrest and call the resuscitation team.
2. Start CPR at 30:2 and attach the defibrillator or monitor as soon as it arrives.
3. Pause briefly to assess the rhythm.
4. Follow the shockable or non-shockable pathway.
5. Continue CPR in 2-minute cycles, assessing the rhythm at the end of each cycle and checking for a pulse only if an organised rhythm is seen.
6. During CPR: maintain compression quality, give oxygen, obtain vascular access, give drugs at the right time, consider an advanced airway and waveform capnography, and identify and treat reversible causes.`,
        },
        {
          title: `The shockable pathway (VF/pVT)`,
          content: `1. Deliver one shock and immediately resume CPR for 2 minutes.
2. Reassess the rhythm; if still VF/pVT, deliver a second shock and resume CPR.
3. Reassess; if still shockable, deliver a third shock and resume CPR.
4. Give **adrenaline 1 mg IV or IO** and **amiodarone 300 mg IV or IO** after the third shock (ERC). The AHA algorithm gives the first adrenaline after the second shock and amiodarone after the third.
5. Repeat adrenaline 1 mg every 3–5 minutes (every alternate cycle).
6. Give a further **amiodarone 150 mg** after the fifth shock if VF/pVT persists.
7. **Lidocaine** (1–1.5 mg/kg, then 0.5–0.75 mg/kg; ERC suggests 100 mg then 50 mg) is an acceptable alternative where amiodarone is unavailable.

The ALPS trial (Kudenchuk and colleagues, 2016) did not show a significant overall improvement in survival to discharge with amiodarone or lidocaine compared with placebo, but suggested benefit in witnessed arrests where treatment was given early. Antiarrhythmics are therefore recommended but are not a substitute for prompt shocks and good compressions. Give **magnesium 2 g IV** for torsades de pointes or suspected hypomagnesaemia.`,
        },
        {
          title: `The non-shockable pathway (PEA/asystole)`,
          content: `1. Resume CPR immediately.
2. Give **adrenaline 1 mg IV or IO as soon as access is obtained**.
3. Continue 2-minute cycles with rhythm checks; repeat adrenaline every 3–5 minutes.
4. Search actively for reversible causes; in PEA these are present more often than not.
5. If the rhythm changes to VF/pVT, switch to the shockable pathway.

Early adrenaline matters in non-shockable rhythms: observational data associate each minute of delay with lower survival. Atropine is no longer recommended for routine use in asystole or PEA.`,
        },
        {
          title: `Adrenaline: what the evidence shows`,
          content: `Adrenaline (epinephrine) is an alpha-adrenergic vasoconstrictor during CPR: it raises aortic diastolic pressure and therefore coronary perfusion pressure. Its beta effects increase myocardial oxygen demand and may promote arrhythmias, and vasoconstriction can impair cerebral microcirculation.

The PARAMEDIC2 trial (Perkins and colleagues, 2018) randomised over 8,000 OHCA patients to adrenaline or placebo. Adrenaline increased ROSC and 30-day survival (about 3.2% against 2.4%), but the proportion of survivors with a favourable neurological outcome was not significantly different, and more adrenaline survivors had severe neurological impairment. Guidelines continue to recommend adrenaline 1 mg because it saves lives, especially in non-shockable rhythms, but high-dose adrenaline is not recommended, and vasopressin is not recommended as a substitute.

Adrenaline in standard ampoules is 1 mg in 1 mL (1:1,000), which is the concentration for **intramuscular** use in anaphylaxis; for cardiac arrest, 1 mg is given IV, conventionally as 10 mL of a 1 in 10,000 solution followed by a flush. Confusing the two concentrations, especially giving 1 mg of the concentrated form IV to a patient with a pulse, is a recognised and dangerous error.`,
        },
        {
          title: `Vascular access`,
          content: `Peripheral intravenous access is the first choice in adults: a large cannula in the antecubital fossa, with each drug followed by a 20 mL flush of saline and elevation of the limb. If IV access cannot be obtained quickly (two attempts or about two minutes), use **intraosseous (IO)** access: the proximal tibia, distal tibia or proximal humerus. IO flow rates are adequate for resuscitation drugs and fluids. Both the ERC 2021 and AHA 2020 guidelines advise attempting IV access first in adults and using IO when IV access fails or is not feasible. Large randomised trials reported in 2025 comparing IV-first with IO-first strategies in adult OHCA did not show better outcomes with IO first, which supports this order. Central venous cannulation is not advised during CPR because it interrupts compressions. The tracheal route for drugs is no longer recommended.`,
        },
        {
          title: `Airway management during ALS`,
          content: `Airway management should be stepwise, matched to the skill of the rescuer.

| Approach | Advantages | Disadvantages |
|---|---|---|
| Bag-valve-mask with adjuncts | Simple, no interruption to start | Two-person skill; gastric inflation; 30:2 pauses |
| Supraglottic airway (i-gel, LMA) | Quick, easy to learn, allows continuous compressions if seal adequate | Less protection from aspiration |
| Tracheal intubation | Definitive airway, protection from aspiration | Needs a skilled operator; risk of unrecognised oesophageal intubation and long pauses |

Trials in OHCA (AIRWAYS-2 in the UK and PART in the USA, both 2018) found that a supraglottic airway was at least as good as tracheal intubation by paramedics, and in PART associated with better 72-hour survival. The message for junior doctors is that **tracheal intubation should be attempted only by those with high success rates**, with a pause in compressions of under 5 seconds, and placement must be confirmed with waveform capnography. Once an advanced airway is in place, compressions continue without pause at 100–120 per minute and ventilation is given at about 10 breaths per minute.`,
        },
        {
          title: `Ultrasound and other adjuncts`,
          content: `Point-of-care ultrasound in skilled hands can identify tamponade, a dilated right ventricle suggesting pulmonary embolism, absent lung sliding of pneumothorax, hypovolaemia and cardiac motion in apparent PEA. It must be performed during the rhythm check pause and not lengthen it beyond 10 seconds; record a short clip and review it while compressions resume. Mechanical compression devices do not improve survival in routine use but are useful when manual CPR is impractical or dangerous (during transport, in the catheter laboratory, or as a bridge to extracorporeal CPR, which is available only in specialised centres).`,
        },
      ],
    },
    {
      title: `Reversible Causes: The 4 Hs and 4 Ts`,
      content: `During every arrest the team leader must work through the potentially reversible causes. The mnemonic is a checklist, not a lecture topic; use the history, the setting, the examination and simple tests to decide which are likely. In surgical patients, hypovolaemia, hypoxia, hyperkalaemia, tension pneumothorax, tamponade and thromboembolism are the most frequent.`,
      subsections: [
        {
          title: `The checklist with treatment`,
          content: `| Cause | Clues in surgical patients | Action during CPR |
|---|---|---|
| Hypoxia | Airway obstruction, aspiration, displaced tube, opioid excess | Oxygen 100%, secure airway, check tube with capnography |
| Hypovolaemia | Trauma, postoperative bleeding, GI bleed, burns, sepsis | Control bleeding, rapid warmed fluids and blood, surgery |
| Hypo/hyperkalaemia and metabolic | Renal failure, crush injury, rhabdomyolysis, suxamethonium in burns | Calcium, insulin with glucose, bicarbonate; check glucose |
| Hypothermia | Long operations, cold fluids, trauma, drowning | Measure core temperature; active rewarming |
| Thrombosis (coronary) | Chest pain before collapse, ECG changes | Continue ALS; reperfusion after ROSC |
| Thrombosis (pulmonary) | Immobility after surgery, pelvic or long-bone fracture | Consider thrombolysis and prolonged CPR |
| Tension pneumothorax | Chest trauma, central line insertion, ventilated patient | Needle or finger thoracostomy, then chest drain |
| Tamponade | Penetrating chest trauma, after cardiac surgery | Pericardiocentesis or resuscitative thoracotomy |
| Toxins | Local anaesthetic, opioids, organophosphate, magnesium | Specific antidote; prolonged CPR |`,
        },
        {
          title: `Hyperkalaemia in arrest`,
          content: `Hyperkalaemia is common in our surgical wards: acute kidney injury from sepsis or obstruction, crush injury and rhabdomyolysis, massive transfusion of stored blood, and suxamethonium given to patients with burns or denervation. In cardiac arrest with known or suspected hyperkalaemia (ERC 2021):

- **Calcium chloride 10%, 10 mL IV** by rapid bolus (or calcium gluconate 10%, 30 mL) to stabilise the myocardium
- **Soluble insulin 10 units with 25 g glucose IV** to shift potassium into cells, with glucose monitoring afterwards
- **Sodium bicarbonate 50 mmol IV** if there is severe acidosis or renal failure
- Consider dialysis for refractory cases and continue CPR during preparation

Always obtain a blood sample early in the arrest (venous blood gas if available) for potassium, glucose, haemoglobin and acid–base status. Do not give calcium and bicarbonate through the same line without flushing; they precipitate.`,
        },
        {
          title: `Thromboembolism in arrest`,
          content: `Massive pulmonary embolism should be suspected in a postoperative or immobilised patient who becomes acutely breathless and hypotensive before collapsing in PEA. If PE is the suspected cause, guidelines advise considering **thrombolysis during CPR** (for example alteplase 50 mg IV bolus) and, once thrombolysis is given, continuing CPR for 60–90 minutes before stopping, because the drug needs time to work. Surgical or catheter embolectomy and extracorporeal support are options only in specialist centres. Coronary thrombosis causing arrest is treated by reperfusion after ROSC; routine thrombolysis during CPR for presumed myocardial infarction is not recommended.`,
        },
      ],
    },
    {
      title: `Cardiac Arrest in Special Circumstances`,
      content: `Some arrests demand major changes to the standard algorithm. Several are particularly relevant to surgeons because they happen in the emergency room, on the ward after surgery and in theatre.`,
      subsections: [
        {
          title: `Traumatic cardiac arrest`,
          content: `Traumatic arrest is usually caused by hypovolaemia, hypoxia, tension pneumothorax or tamponade, and chest compressions do little for a heart that is empty or squeezed by blood or air. The ERC therefore advises that **treating the reversible causes takes priority over compressions**, which should not delay these steps.

1. Control external haemorrhage with direct pressure, tourniquets and pelvic binders.
2. Secure the airway and oxygenate.
3. Decompress both sides of the chest (finger thoracostomy in the fourth or fifth intercostal space, just anterior to the mid-axillary line, is more reliable than a needle in the ventilated patient).
4. Restore volume with warmed blood products, avoiding large volumes of crystalloid.
5. Consider **resuscitative thoracotomy** for penetrating chest trauma with a short time since loss of vital signs, where an experienced surgeon is present; it allows relief of tamponade, control of cardiac or lung bleeding and aortic cross-clamping.

Adrenaline has a smaller role than in medical arrest. Survival is very poor after blunt traumatic arrest, but better after penetrating chest injury with tamponade, which is why every surgical trainee should know the anatomy of the left anterolateral thoracotomy. Commotio cordis (VF after a blow to the chest) is the exception: it is a shockable arrest and responds to early defibrillation.`,
        },
        {
          title: `Arrest in theatre and the perioperative period`,
          content: `Perioperative arrests are usually witnessed and monitored, causes are often identifiable, and outcomes are better than ward arrests. Common causes include haemorrhage, anaesthetic drug overdose, hypoxia from airway problems, vagal bradycardia during peritoneal or eye traction or insufflation for laparoscopy, anaphylaxis (neuromuscular blockers, antibiotics, chlorhexidine), embolism (air, fat, thrombus, amniotic fluid), high neuraxial block, local anaesthetic toxicity and tension pneumothorax.

Practical points for the surgical team:

- Announce the arrest clearly and stop surgery except to control bleeding
- Pack and compress any bleeding site; tell the anaesthetist about blood loss
- For profound bradycardia from vagal stimulation, stop the stimulus first; give atropine as directed by the anaesthetist
- CPR can be performed in the prone position if turning would be dangerous, with compressions between the scapulae
- In a patient with an open chest or abdomen, internal cardiac massage or aortic compression may be appropriate in experienced hands`,
        },
        {
          title: `Local anaesthetic systemic toxicity`,
          content: `Surgeons give local anaesthetics every day, so must know the maximum doses and the treatment of toxicity. Commonly quoted adult maximum doses are lidocaine 3 mg/kg plain or 7 mg/kg with adrenaline, and bupivacaine 2 mg/kg. Toxicity is more likely with intravascular injection, large volumes for wide infiltration (for example tumescent anaesthesia or large wound repairs) and in children, the elderly and patients with liver or heart disease.

Early features are perioral numbness, metallic taste, tinnitus, light-headedness, agitation and slurred speech, followed by seizures, coma, arrhythmias and cardiovascular collapse. Bupivacaine cardiotoxicity can cause refractory VF.

Management:

- Stop injecting and call for help
- Maintain the airway, give 100% oxygen and treat seizures with a benzodiazepine
- Start CPR if arrested, using the standard algorithm; the ASRA guideline advises small individual adrenaline doses (1 microgram/kg or less) in LAST, while other guidelines use standard doses, so follow local protocol
- Give **20% lipid emulsion**: an initial bolus of 1.5 mL/kg over about one minute followed by an infusion of 15 mL/kg/hour (the same as 0.25 mL/kg/min), with up to two further boluses at 5-minute intervals and doubling of the infusion to 30 mL/kg/hour if instability persists; the maximum cumulative dose is about 12 mL/kg (Association of Anaesthetists). ASRA uses a fixed 100 mL bolus in patients over 70 kg; the principles are the same
- Continue CPR for a prolonged period, because recovery may take more than an hour`,
        },
        {
          title: `Anaphylaxis`,
          content: `Anaphylaxis presents with rapid onset airway, breathing or circulation problems, usually with skin or mucosal changes. Before arrest, the key drug is **intramuscular adrenaline** into the anterolateral thigh: 0.5 mg (0.5 mL of 1 mg/mL) in adults, repeated after 5 minutes if there is no improvement. Lay the patient flat, give high-flow oxygen and a rapid fluid bolus. If arrest occurs, follow the standard ALS algorithm with IV adrenaline 1 mg, give large volumes of fluid, and treat airway oedema early with a skilled anaesthetist. Antihistamines and corticosteroids are not life-saving and must never delay adrenaline.`,
        },
        {
          title: `Cardiac arrest in pregnancy`,
          content: `Arrest in a pregnant woman involves two patients, and the best treatment for the fetus is effective resuscitation of the mother. After about 20 weeks of gestation the gravid uterus compresses the inferior vena cava and aorta when the woman lies supine, reducing venous return and the effectiveness of compressions.

- Call the obstetric, neonatal and anaesthetic teams immediately
- Perform **manual left uterine displacement** (push the uterus up and to the left) while CPR continues on a firm surface; a left lateral tilt is an alternative but makes compressions less effective
- Use standard compressions, defibrillation energies and drug doses
- Secure the airway early with an experienced operator; aspiration and difficult intubation are more likely
- If there is no ROSC within 4 minutes and the uterus is at or above the umbilicus, perform a **resuscitative hysterotomy (perimortem caesarean section)** at the site of the arrest, aiming for delivery within 5 minutes; do not move her to theatre

Causes particularly relevant in our setting include postpartum haemorrhage, eclampsia, sepsis, amniotic fluid embolism, pulmonary embolism, anaesthetic complications and **magnesium sulphate toxicity**, whose antidote is calcium gluconate 10%, 10 mL IV.`,
        },
        {
          title: `Drowning, hypothermia and electrocution`,
          content: `**Drowning** causes hypoxic arrest. The ERC recommends 5 initial rescue breaths, preferably with oxygen, before starting compressions; do not attempt to drain water from the lungs, and immobilise the cervical spine only if there are signs of injury or a high-risk mechanism such as diving.

**Hypothermia** protects the brain and can allow good recovery after prolonged arrest, so a hypothermic patient should not be declared dead until rewarmed, unless there are injuries incompatible with life. Check the pulse for up to a minute because it may be very slow. In ERC guidance, if core temperature is below 30 °C, withhold adrenaline and limit shocks to three until rewarmed above 30 °C; between 30 and 35 °C, double the interval between adrenaline doses. Rewarm actively, ideally with extracorporeal circulation where available.

**Electrocution** may cause VF (low-voltage alternating current) or asystole (high voltage or lightning). Make sure the power is off before touching the patient. Resuscitation should be prolonged because victims are often young and outcomes can be good; look for burns at entry and exit points and associated injuries from falls.`,
        },
        {
          title: `Opioids and other toxins`,
          content: `Opioid toxicity causes respiratory arrest followed by cardiac arrest. In a patient with a pulse who is not breathing adequately, ventilate with a bag-mask and give **naloxone** (for example 400 micrograms IM, or 100–400 micrograms IV titrated, repeated as needed; AHA quotes 0.4–2 mg). Remember that naloxone wears off before many opioids. Once the patient has no pulse, standard CPR and ventilation take priority; naloxone may be given (AHA) but its benefit in established arrest is unproven and it must never delay compressions. For other poisonings, seek the toxidrome and give specific antidotes where they exist (for example atropine for organophosphate poisoning, sodium bicarbonate for tricyclic antidepressants), and consider prolonged resuscitation because the toxin may be cleared.`,
        },
      ],
    },
    {
      title: `Resuscitation of Infants and Children`,
      content: `Children are not small adults. Paediatric arrest is usually the end of a respiratory or circulatory failure, not a primary arrhythmia, and the initial rhythm is usually bradycardia progressing to asystole or PEA. The emphasis is therefore on oxygenation and ventilation.`,
      subsections: [
        {
          title: `Key differences in paediatric BLS`,
          content: `| Element | Infant (under 1 year) | Child (1 year to puberty) |
|---|---|---|
| Pulse check | Brachial or femoral | Carotid or femoral |
| Compression technique | Two fingers (single rescuer) or two-thumb encircling | Heel of one or two hands |
| Depth | At least one third of chest depth, about 4 cm | At least one third of chest depth, about 5 cm |
| Rate | 100–120 per minute | 100–120 per minute |
| Ratio for health workers | 15:2 | 15:2 |
| Start compressions if | No signs of life, or heart rate below 60 with poor perfusion despite ventilation | No signs of life, or heart rate below 60 with poor perfusion despite ventilation |

The ERC sequence for health workers is: open the airway, give **5 initial rescue breaths**, then if there are no signs of life start compressions at 15:2. The AHA uses compressions first, with 30:2 for a single rescuer and 15:2 for two rescuers. For infants, hold the head in the neutral position; over-extension can obstruct the soft airway. Puberty is a practical boundary: from then on use the adult algorithm.`,
        },
        {
          title: `Paediatric ALS doses`,
          content: `Weight-based doses must be calculated quickly. A length-based tape or a pre-printed chart reduces error; age-based weight formulas are approximations.

| Intervention | Dose |
|---|---|
| Adrenaline IV or IO | 10 micrograms/kg (0.1 mL/kg of 1 in 10,000), maximum 1 mg, every 3–5 minutes |
| Defibrillation | 4 J/kg (ERC); AHA starts at 2–4 J/kg |
| Amiodarone (after the third shock) | 5 mg/kg, maximum 300 mg, may repeat after the fifth shock |
| Fluid bolus | 10 mL/kg of isotonic crystalloid (ERC; AHA 10–20 mL/kg), reassessing after each bolus |
| Glucose for hypoglycaemia | 2 mL/kg of 10% glucose (0.2 g/kg) |

IO access is used early in children if IV access is not obtained within about a minute. In children with severe febrile illness or malnutrition, give fluid boluses cautiously and reassess after each one; the FEAST trial in East African children showed that large boluses in febrile children with impaired perfusion but without hypotension increased mortality.`,
        },
        {
          title: `Newborn resuscitation in brief`,
          content: `Newborn life support is a separate algorithm. Most newborns who need help need only drying, warming, stimulation and effective lung inflation. Give inflation breaths with the head neutral; if the heart rate stays below 60 per minute despite effective ventilation, start chest compressions at a ratio of **3 compressions to 1 ventilation**. Programmes such as Helping Babies Breathe teach this approach widely in Nigeria and focus on the "golden minute" for starting ventilation. Medical students attending deliveries should learn this algorithm separately.`,
        },
      ],
    },
    {
      title: `Post-Resuscitation Care`,
      content: `ROSC is the beginning of a second, longer resuscitation. The post-cardiac arrest syndrome comprises brain injury, myocardial dysfunction, the systemic ischaemia–reperfusion response (which resembles sepsis) and the persisting precipitating disease. Most deaths after ROSC result from brain injury, and many of the remainder from cardiovascular failure.`,
      subsections: [
        {
          title: `Immediate ABCDE after ROSC`,
          content: `| System | Target or action |
|---|---|
| Airway | Secure airway; tracheal intubation for comatose patients by a skilled operator |
| Oxygenation | Titrate to SpO2 94–98%; avoid both hypoxaemia and hyperoxaemia |
| Ventilation | Normocapnia: PaCO2 4.5–6.0 kPa (35–45 mmHg) |
| Circulation | 12-lead ECG; mean arterial pressure at least 65 mmHg (ERC also suggests systolic above 100 mmHg) |
| Disability | Glucose check; treat seizures; sedation if ventilated |
| Exposure | Temperature, injuries, source of bleeding or sepsis |

Re-arrest is common in the first minutes. Keep the pads on and the defibrillator connected. Treat hypotension with fluids if the patient is likely to be hypovolaemic and with vasopressors (noradrenaline is usual) or inotropes for myocardial dysfunction. Arrange transfer to an intensive care unit with a full handover.`,
        },
        {
          title: `Coronary angiography`,
          content: `Acute coronary occlusion is a common cause of OHCA. Patients with ST elevation on the post-ROSC ECG should have **emergency coronary angiography** and percutaneous coronary intervention where it is available. The COACT trial (Lemkes and colleagues, 2019) and later trials found no benefit from immediate angiography in patients resuscitated from OHCA without ST elevation, so in these patients it is decided individually. In much of Nigeria, catheter laboratory access is limited, and thrombolysis for confirmed STEMI after ROSC may be the only reperfusion option; prolonged or traumatic CPR is a relative contraindication that must be weighed by a senior.`,
        },
        {
          title: `Temperature control`,
          content: `The concept of targeted temperature management has changed. The first TTM trial (Nielsen and colleagues, 2013) found no difference between 33 °C and 36 °C, and the larger TTM2 trial (Dankiewicz and colleagues, 2021) found no difference in death or poor functional outcome between hypothermia at 33 °C and normothermia with active prevention of fever. The HYPERION trial (2019) suggested benefit from 33 °C after non-shockable arrest, which is why guidelines still differ slightly.

Current practical recommendations:

- ERC/ESICM 2021: actively prevent fever (above 37.7 °C) for at least 72 hours in patients who remain comatose
- AHA 2023 focused update: deliberate temperature control between 32 °C and 37.5 °C for at least 24 hours, then active fever prevention in patients who remain comatose (to at least 72 hours after ROSC)
- Do not give large volumes of cold intravenous fluid in the pre-hospital setting
- Treat shivering, and watch for bradycardia, electrolyte shifts and infection

In wards without cooling equipment, simple measures (antipyretics, exposure, fanning, cool sponging) and regular temperature monitoring achieve the main goal, which is avoiding fever.`,
        },
        {
          title: `Neurological prognostication`,
          content: `Predicting outcome too early is a major cause of avoidable death after cardiac arrest, because sedatives, hypothermia and organ dysfunction depress neurological signs. ERC/ESICM 2021 recommend a multimodal assessment no earlier than **72 hours after ROSC**, after excluding confounders such as residual sedation. A poor outcome is considered likely when two or more of the following are present in a patient who remains comatose with absent or extensor motor response:

- Bilaterally absent pupillary and corneal reflexes at 72 hours or later
- Bilaterally absent N20 waves on somatosensory evoked potentials
- A highly malignant EEG pattern after 24 hours
- Neuron-specific enolase above 60 micrograms/L at 48 and/or 72 hours
- Status myoclonus within 72 hours
- Diffuse and extensive anoxic injury on CT or MRI

No single sign is infallible. Where these tests are unavailable, as in many Nigerian hospitals, the safest approach is to wait longer, repeat the clinical examination off sedation and involve senior colleagues and the family in decisions.`,
        },
        {
          title: `Complications of CPR to look for`,
          content: `Effective compressions injure the chest more often than not, and these injuries can cause deterioration after ROSC. Examine the patient and review the chest radiograph with them in mind.

| Complication | Clue after ROSC | Action |
|---|---|---|
| Rib and sternal fractures | Crepitus, pain on waking, paradoxical segment | Analgesia; rarely fixation for flail chest |
| Pneumothorax | Falling SpO2, rising airway pressures, absent breath sounds | Chest radiograph or ultrasound; decompression and chest drain |
| Liver or spleen laceration | Unexplained hypotension, falling haemoglobin, abdominal distension | Ultrasound (FAST), blood, surgical review |
| Aspiration | New infiltrates, hypoxaemia | Suction, ventilatory support, antibiotics if pneumonia develops |
| Gastric distension from mask ventilation | Distended abdomen, difficult ventilation | Nasogastric or orogastric tube |
| Misplaced tube or line | Unilateral air entry, absent capnography trace | Check position clinically and radiologically |

Thrombolysis given during CPR increases the risk of bleeding from these injuries, so surgical teams should be told when it has been used.`,
        },
        {
          title: `Rehabilitation and survivorship`,
          content: `Survivors frequently have cognitive impairment, fatigue, anxiety, depression and post-traumatic stress, and their families carry a heavy burden. Guidelines now include recovery as part of the chain of survival: assess function before discharge, arrange rehabilitation, treat the underlying cause (for example an implantable defibrillator for some survivors of VF), and give families information and support.`,
        },
      ],
    },
    {
      title: `Ethics, Decisions and Communication`,
      content: `Resuscitation is an invasive treatment with a low chance of success in many patients. Deciding when to attempt it, when to stop it and how to communicate with families is as much a part of competent practice as compression technique.`,
      subsections: [
        {
          title: `When not to start CPR`,
          content: `CPR should be started in every patient in cardiac arrest unless:

- There is a valid decision not to attempt resuscitation (DNACPR or DNAR), made in advance
- There are signs of irreversible death (decapitation, decomposition, rigor mortis, dependent lividity, incineration)
- The injuries are clearly incompatible with life
- Attempting resuscitation would place rescuers in serious danger

A DNACPR decision relates only to CPR; it does not mean withholding other treatment such as antibiotics, analgesia, nutrition or surgery. It should be made by the senior responsible clinician, ideally after discussion with the patient while they have capacity, or with the family, documented clearly in the notes and communicated to the nursing staff. In Nigerian practice, open discussion of death can be culturally difficult and families often expect "everything to be done"; sensitive, early and honest communication, with time and a senior present, is the key. When no decision has been made and the situation is uncertain, start CPR.`,
        },
        {
          title: `When to stop resuscitation`,
          content: `There is no fixed time after which resuscitation should stop. The team leader decides, after discussion with the team, taking into account:

- Duration of CPR without ROSC (outcome after more than 20–30 minutes of ALS without ROSC is poor, unless there is a reversible cause)
- The initial and current rhythm (persistent asystole is the least favourable)
- Whether the arrest was witnessed and whether bystander CPR was given
- Comorbidity and pre-arrest functional status
- Response to treatment, including ETCO2 trends and ultrasound findings
- Special circumstances that justify prolonged CPR: hypothermia, drowning in cold water, poisoning, pregnancy, thrombolysis given, and young patients with a reversible cause

When stopping, the leader should state the reasons, ask whether any team member has concerns, and record the time of death.`,
        },
        {
          title: `Family presence and breaking bad news`,
          content: `Many families wish to be present during resuscitation, and studies suggest that presence, supported by a designated staff member who explains what is happening, does not impair resuscitation and may help bereavement. After the attempt, a senior doctor should speak to the family in a private place, introduce themselves, use clear words ("died", not "passed on" or "we lost him"), allow silence and questions, and arrange support. Junior doctors should be present at such conversations as part of their learning.`,
        },
        {
          title: `Documentation`,
          content: `Contemporaneous notes protect the patient, the team and the institution. Record:

- Time of collapse, time CPR started and who found the patient
- Initial rhythm and every rhythm change
- Times and energies of shocks
- Drugs, doses and times
- Airway interventions and confirmation method
- Suspected causes and treatments
- Time of ROSC or time of death, and who decided to stop
- Family notification and the senior informed

An audit of every arrest, ideally with a structured form, is the basis for improving the resuscitation service.`,
        },
      ],
    },
    {
      title: `Resuscitation in Resource-Limited Settings`,
      content: `Many hospitals in Nigeria lack some of the equipment and staffing assumed by international guidelines. The physiology is the same, and the most important interventions (recognition, compressions, defibrillation and correction of the cause) need little equipment. The aim is to deliver excellent basics reliably and to plan around the gaps.`,
      subsections: [
        {
          title: `Common gaps and practical responses`,
          content: `| Gap | Practical response |
|---|---|
| No AED or defibrillator on the ward | Know where the nearest working one is; high-quality CPR while it is fetched |
| Defibrillator batteries flat from power outages | Daily check log; keep it on charge; test on every shift |
| No waveform capnography | Rely on chest rise, auscultation and clinical signs; supraglottic airway if intubation is uncertain |
| Unreliable oxygen supply | Check cylinders or concentrators daily; bag-mask with air still ventilates |
| Drug shortages | Daily crash trolley check; pre-filled adrenaline or clearly labelled dilutions |
| No intraosseous device | Train in IV cannulation and venous cutdown; IO with an improvised bone marrow needle in children where trained |
| Few trained staff at night | Train nurses and porters in BLS; rehearse simulated ward arrests |
| No ICU bed after ROSC | Structured ward-based post-ROSC care and early referral |`,
        },
        {
          title: `The crash trolley`,
          content: `A crash trolley that is checked daily and restocked after every use saves more lives than any expensive device. It should contain, at minimum, a defibrillator with pads, a bag-valve-mask with masks of several sizes and oxygen tubing, oropharyngeal airways, a supraglottic airway, suction, laryngoscope and tracheal tubes (if staff are trained), cannulae and fluids, adrenaline, amiodarone, atropine, calcium, glucose 50% or 10%, naloxone, a hard backboard and the resuscitation record form. The house officer should know where it is on every ward they cover and should check it before it is needed.`,
        },
        {
          title: `Training and systems`,
          content: `Simulation-based training in BLS and ALS, repeated regularly because skills decay within months, improves performance in real arrests. Institutional measures include an arrest call system that reaches the right people, a standard resuscitation record, regular audit, early warning scores linked to escalation, and early DNACPR discussions where appropriate. Community measures, such as training school children, drivers and market leaders in compression-only CPR and promoting the national emergency number, would improve OHCA outcomes but depend on investment that is still developing. Every graduate leaving medical school should be able to teach BLS to a family member.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Cardiac arrest is diagnosed clinically in under 10 seconds: unresponsive and not breathing normally; agonal gasps are a sign of arrest, not of breathing`,
    `High-quality compressions are 5–6 cm deep at 100–120 per minute, with full recoil and pauses of under 10 seconds; change compressors every 2 minutes`,
    `Coronary perfusion pressure builds slowly during compressions and collapses with every pause, which is why interruptions must be minimised`,
    `VF and pVT are shockable; asystole and PEA are not. Shock early, then resume compressions immediately without a pulse check`,
    `Adult drugs: adrenaline 1 mg IV/IO every 3–5 minutes (immediately in non-shockable rhythms, after the third shock in ERC guidance); amiodarone 300 mg after the third shock and 150 mg after the fifth`,
    `Adrenaline improves ROSC and survival but has not been shown to improve neurologically favourable survival; drugs never replace good CPR and prompt shocks`,
    `Every arrest requires a systematic search for the 4 Hs and 4 Ts; in surgical patients hypovolaemia, hypoxia, hyperkalaemia, tension pneumothorax, tamponade and thromboembolism dominate`,
    `In traumatic arrest, treat reversible causes (bleeding, hypoxia, tension, tamponade) before or alongside compressions`,
    `In pregnancy beyond about 20 weeks, displace the uterus to the left and perform resuscitative hysterotomy if there is no ROSC after 4 minutes`,
    `Paediatric arrest is usually hypoxic: ventilation is central, the ratio is 15:2 for health workers, adrenaline is 10 micrograms/kg and shocks are 4 J/kg`,
    `After ROSC, target SpO2 94–98%, normocapnia, MAP at least 65 mmHg, a 12-lead ECG and active prevention of fever for at least 72 hours`,
    `Prognostication should wait at least 72 hours after ROSC and use more than one modality`,
    `In resource-limited hospitals, daily crash trolley checks, BLS training for all staff and early recognition of deterioration give the greatest gains`,
  ],

  examTips: [
    `Examiners often ask for the "three things that improve survival from VF arrest": early recognition and call for help, early high-quality CPR and early defibrillation`,
    `Know the AHA and ERC differences in adrenaline timing for shockable rhythms (after the second shock versus after the third) and state which guideline you are quoting`,
    `When listing reversible causes, group them as the 4 Hs and 4 Ts and give one treatment for each; candidates who list without treatments score poorly`,
    `In OSCE stations, verbalise safety, response, shout for help, airway, breathing for 10 seconds and calling the team before the first compression; then count compressions aloud`,
    `For paediatric questions, give doses per kilogram and the maximum adult dose (adrenaline 10 micrograms/kg to a maximum of 1 mg; amiodarone 5 mg/kg to a maximum of 300 mg)`,
    `For post-arrest care, structure the answer as ABCDE with numerical targets, then reperfusion, temperature control and prognostication at 72 hours`,
    `Be ready to explain why excessive ventilation and long pre-shock pauses are harmful in terms of intrathoracic pressure and coronary perfusion pressure`,
  ],

  clinicalPearls: [
    `If you are unsure whether a collapsed patient has a pulse, start compressions; the harm of compressing a patient with a weak pulse is small compared with withholding CPR in arrest`,
    `Charge the defibrillator during compressions and only stop compressing when it is ready; this can cut the pre-shock pause to a few seconds`,
    `A sudden rise in ETCO2 during compressions is often the first sign of ROSC, before a pulse is felt`,
    `In PEA, think "empty, squeezed or blocked": empty heart (hypovolaemia), squeezed heart (tension pneumothorax, tamponade) or blocked outflow (massive pulmonary embolism)`,
    `A postoperative patient who arrests after a rising respiratory rate and falling urine output has usually been bleeding or septic for hours; treat the cause, not just the rhythm`,
    `Suspect hyperkalaemia in arrests after crush injury, in burns given suxamethonium, in renal failure and after massive transfusion, and give calcium early`,
    `Always calculate the maximum local anaesthetic dose before large infiltrations, and know where the lipid emulsion is kept in your theatre`,
    `Keep the pads on after ROSC; a patient who has just come out of VF may go straight back into it`,
    `A cold patient is not dead until warm and dead, unless there are injuries incompatible with life`,
  ],

  commonMistakes: [
    `Mistaking agonal gasps or a seizure at collapse for normal breathing and delaying CPR`,
    `Stopping compressions to feel for a pulse immediately after a shock instead of continuing for 2 minutes`,
    `Shallow, fast or leaning compressions on a soft mattress without a backboard or deflating the air mattress`,
    `Hyperventilating the patient with large, rapid bag breaths, especially after intubation`,
    `Repeated, prolonged intubation attempts by inexperienced operators while compressions stop`,
    `Shocking asystole or delaying a shock for VF to secure IV access or an airway first`,
    `Confusing 1 mg/mL (1:1,000) adrenaline for IM use with the IV arrest dilution, or giving IV arrest-dose adrenaline to a patient with a pulse`,
    `Running the algorithm mechanically without searching for the cause, particularly bleeding, tension pneumothorax and hyperkalaemia in surgical patients`,
    `Declaring a hypothermic or drowned patient dead too early, or prognosticating poor outcome within 24 hours of ROSC`,
    `Leaving DNACPR decisions until the arrest happens, so that a futile and undignified resuscitation is performed by default`,
  ],

  references: [
    `Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: Adult basic and advanced life support. 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 Suppl 2):S366–S468.`,
    `Perman SM, Elmer J, Maciel CB, et al. 2023 American Heart Association focused update on adult advanced cardiovascular life support. Circulation. 2024;149:e254–e273.`,
    `Olasveengen TM, Semeraro F, Ristagno G, et al. European Resuscitation Council Guidelines 2021: Basic Life Support. Resuscitation. 2021;161:98–114.`,
    `Soar J, Böttiger BW, Carli P, et al. European Resuscitation Council Guidelines 2021: Adult advanced life support. Resuscitation. 2021;161:115–151.`,
    `Lott C, Truhlář A, Alfonzo A, et al. European Resuscitation Council Guidelines 2021: Cardiac arrest in special circumstances. Resuscitation. 2021;161:152–219.`,
    `Nolan JP, Sandroni C, Böttiger BW, et al. European Resuscitation Council and European Society of Intensive Care Medicine Guidelines 2021: Post-resuscitation care. Resuscitation. 2021;161:220–269.`,
    `Van de Voorde P, Turner NM, Djakow J, et al. European Resuscitation Council Guidelines 2021: Paediatric Life Support. Resuscitation. 2021;161:327–387.`,
    `Resuscitation Council UK. Resuscitation Guidelines 2021. London: Resuscitation Council UK; 2021.`,
    `Perkins GD, Ji C, Deakin CD, et al. A randomized trial of epinephrine in out-of-hospital cardiac arrest (PARAMEDIC2). N Engl J Med. 2018;379:711–721.`,
    `Kudenchuk PJ, Brown SP, Daya M, et al. Amiodarone, lidocaine, or placebo in out-of-hospital cardiac arrest (ALPS). N Engl J Med. 2016;374:1711–1722.`,
    `Dankiewicz J, Cronberg T, Lilja G, et al. Hypothermia versus normothermia after out-of-hospital cardiac arrest (TTM2). N Engl J Med. 2021;384:2283–2294.`,
    `Cheskes S, Verbeek PR, Drennan IR, et al. Defibrillation strategies for refractory ventricular fibrillation (DOSE VF). N Engl J Med. 2022;387:1947–1956.`,
    `Weisfeldt ML, Becker LB. Resuscitation after cardiac arrest: a 3-phase time-sensitive model. JAMA. 2002;288:3035–3038.`,
    `Berdowski J, Berg RA, Tijssen JGP, Koster RW. Global incidences of out-of-hospital cardiac arrest and survival rates: systematic review of 67 prospective studies. Resuscitation. 2010;81:1479–1487.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). N Engl J Med. 2011;364:2483–2495.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 58-year-old man collapses in the outpatient waiting area. He does not respond to a shoulder shake. He is making occasional slow, noisy gasps about every 10 seconds. A nurse says, "He is breathing, let us put him in the recovery position." What is the most appropriate next action?`,
      options: [
        `Place him in the recovery position and recheck in one minute`,
        `Give two rescue breaths and then reassess breathing`,
        `Call for help and the defibrillator and start chest compressions`,
        `Check his blood glucose with a glucometer before acting further`,
        `Feel for a carotid pulse for 30 seconds to be certain`,
      ],
      correctAnswer: 2,
      explanation: `Slow, noisy, occasional gasps are agonal breathing, a sign of cardiac arrest, not normal breathing. An unresponsive patient who is not breathing normally should be treated as in arrest: call for help and a defibrillator and start compressions at once. The recovery position is for unconscious patients who are breathing normally. A glucose check delays CPR. Pulse checks are unreliable and should never take more than 10 seconds; 30 seconds wastes critical time.`,
    },
    {
      id: `q2`,
      question: `During CPR on a ward patient, the team leader notices the compressor's depth is declining and the ETCO2 has fallen from 22 to 12 mmHg over the last minute. The rhythm check is 40 seconds away. What should be done?`,
      options: [
        `Swap to a fresh compressor now with minimal pause and coach depth`,
        `Increase the ventilation rate to raise ETCO2 back above 20 mmHg`,
        `Give an extra dose of adrenaline 1 mg to improve perfusion`,
        `Stop compressions briefly to check for a pulse`,
        `Accept the fall, since ETCO2 always declines during CPR`,
      ],
      correctAnswer: 0,
      explanation: `ETCO2 during CPR reflects cardiac output, so a falling value with visibly shallower compressions indicates compressor fatigue. The correct response is to change compressors promptly with minimal interruption and give feedback on depth. Increasing ventilation would actually lower ETCO2 by washing out carbon dioxide and would raise intrathoracic pressure, reducing venous return. Extra adrenaline outside the schedule is not indicated, and a pulse check interrupts compressions without addressing the problem.`,
    },
    {
      id: `q3`,
      question: `A monitored patient in the recovery room suddenly becomes unresponsive. The monitor shows coarse ventricular fibrillation, and the defibrillator with pads already attached is at the bedside. What is the best first action?`,
      options: [
        `Give adrenaline 1 mg IV through the existing cannula`,
        `Perform 2 minutes of CPR before the first shock`,
        `Give amiodarone 300 mg IV, then shock`,
        `Deliver a precordial thump and check the pulse`,
        `Deliver a shock immediately, up to three in quick succession if needed`,
      ],
      correctAnswer: 4,
      explanation: `In a witnessed, monitored VF arrest with a defibrillator immediately available, the heart is in the electrical phase and immediate defibrillation has the best chance of success. Guidelines allow up to three rapid successive shocks before starting compressions in this setting. CPR before the first shock is appropriate only if the defibrillator is not ready. Drugs are not given before shocks, and a precordial thump is rarely effective and should not delay defibrillation.`,
    },
    {
      id: `q4`,
      question: `A 45-year-old woman in VF has received three shocks with 2 minutes of CPR after each. IV access is in place. Following ERC guidance, what should be given now, during the CPR cycle after the third shock?`,
      options: [
        `Atropine 3 mg IV and amiodarone 150 mg IV`,
        `Adrenaline 1 mg IV and amiodarone 300 mg IV`,
        `Adrenaline 5 mg IV and lidocaine 100 mg IV`,
        `Calcium chloride 10 mL IV and adrenaline 1 mg IV`,
        `Sodium bicarbonate 50 mmol IV and magnesium 2 g IV`,
      ],
      correctAnswer: 1,
      explanation: `In the ERC algorithm for shockable rhythms, adrenaline 1 mg and amiodarone 300 mg are given after the third shock; adrenaline is then repeated every 3–5 minutes and amiodarone 150 mg after the fifth shock. The AHA gives the first adrenaline after the second shock. Atropine is not used in arrest. High-dose adrenaline is not recommended. Calcium and bicarbonate are reserved for specific causes such as hyperkalaemia, and magnesium for torsades or hypomagnesaemia.`,
    },
    {
      id: `q5`,
      question: `A 70-year-old man on the surgical ward is found pulseless. The monitor shows a narrow-complex rhythm at 90 per minute. CPR is started. Which drug management is correct for this rhythm?`,
      options: [
        `Defibrillate at 200 J, then give adrenaline after the second shock`,
        `Give amiodarone 300 mg IV as soon as access is obtained`,
        `Give atropine 3 mg IV for the slow ventricular rate`,
        `Withhold drugs until three cycles of CPR are completed`,
        `Give adrenaline 1 mg IV as soon as access is obtained`,
      ],
      correctAnswer: 4,
      explanation: `An organised rhythm without a pulse is pulseless electrical activity, a non-shockable rhythm. Adrenaline 1 mg should be given as soon as IV or IO access is available, then every 3–5 minutes, with a systematic search for reversible causes. Defibrillation does not help PEA and interrupts compressions. Amiodarone is for shock-refractory VF/pVT. Atropine is no longer recommended in PEA or asystole, and delaying adrenaline in non-shockable rhythms is associated with lower survival.`,
    },
    {
      id: `q6`,
      question: `A 25-year-old man with a stab wound to the left parasternal region loses his pulse in the emergency room. Neck veins are distended and heart sounds were muffled. An experienced surgeon is present, and vital signs were lost two minutes ago. What is the most appropriate intervention?`,
      options: [
        `Resuscitative left anterolateral thoracotomy to relieve tamponade`,
        `Continue standard CPR and give adrenaline every 3–5 minutes`,
        `Insert a left chest drain and await the drainage volume`,
        `Give 2 litres of crystalloid rapidly and reassess`,
        `Arrange an urgent CT scan of the chest`,
      ],
      correctAnswer: 0,
      explanation: `Penetrating chest trauma with distended neck veins, muffled heart sounds and recent loss of vital signs strongly suggests cardiac tamponade. In traumatic arrest, reversible causes take priority over compressions, and a resuscitative thoracotomy by an experienced surgeon allows pericardial decompression and control of the cardiac wound. Compressions alone cannot fill a compressed heart. A chest drain does not relieve tamponade, large crystalloid volumes are not the answer, and CT is inappropriate in arrest.`,
    },
    {
      id: `q7`,
      question: `A 35-year-old woman at 32 weeks of gestation collapses in the antenatal ward and is in cardiac arrest. CPR is started on a firm surface. Which additional measure is most important while compressions continue?`,
      options: [
        `Halve the adrenaline dose to protect the uterine circulation`,
        `Avoid defibrillation until the fetus is delivered`,
        `Displace the uterus manually to the left`,
        `Transfer her immediately to theatre for caesarean section`,
        `Place the hands higher on the sternum and compress less deeply`,
      ],
      correctAnswer: 2,
      explanation: `After about 20 weeks the uterus compresses the inferior vena cava and aorta in the supine position, reducing venous return and the effectiveness of compressions. Manual left uterine displacement relieves this while allowing effective CPR. Standard drug doses and defibrillation energies apply. If there is no ROSC within 4 minutes, a resuscitative hysterotomy should be performed where she lies, not after transfer to theatre. Compression depth is not reduced in pregnancy.`,
    },
    {
      id: `q8`,
      question: `A surgeon infiltrates 40 mL of 0.5% bupivacaine for a large wound repair in a 50 kg woman. Minutes later she complains of perioral tingling, has a seizure and then becomes pulseless in VF. Besides standard ALS, what specific treatment should be given?`,
      options: [
        `Naloxone 400 micrograms IV, repeated every 2 minutes`,
        `Flumazenil 0.5 mg IV`,
        `Calcium gluconate 10% 30 mL IV`,
        `Sodium bicarbonate 8.4% 100 mL IV`,
        `20% lipid emulsion 1.5 mL/kg IV bolus followed by an infusion`,
      ],
      correctAnswer: 4,
      explanation: `She received 200 mg of bupivacaine, double the maximum of about 2 mg/kg (100 mg) for her weight, and has classic local anaesthetic systemic toxicity progressing to cardiac arrest. Treatment is standard ALS (ASRA advises small adrenaline doses), 20% lipid emulsion 1.5 mL/kg as a bolus followed by an infusion, and prolonged CPR. Naloxone treats opioid toxicity and flumazenil benzodiazepine toxicity. Calcium is for hyperkalaemia or magnesium toxicity, and bicarbonate for tricyclic poisoning.`,
    },
    {
      id: `q9`,
      question: `A 40-year-old man with crush injuries to both legs from a collapsed building has been anuric for 24 hours. He arrests, and the monitor shows a broad, sinusoidal complex rhythm without a pulse. Which treatment is most specifically indicated now, alongside CPR?`,
      options: [
        `Magnesium sulphate 2 g IV`,
        `Calcium chloride 10% 10 mL IV`,
        `Amiodarone 300 mg IV`,
        `Atropine 3 mg IV`,
        `Alteplase 50 mg IV`,
      ],
      correctAnswer: 1,
      explanation: `Crush injury with rhabdomyolysis and anuria causes severe hyperkalaemia, and a sinusoidal broad-complex rhythm is typical of extreme potassium levels. Calcium chloride 10 mL of 10% given IV stabilises the myocardial membrane, followed by insulin with glucose, bicarbonate if acidotic, and dialysis. Magnesium is for torsades. Amiodarone treats refractory VF/pVT and does not address the cause. Atropine has no role in arrest, and alteplase is for suspected massive pulmonary embolism.`,
    },
    {
      id: `q10`,
      question: `A 62-year-old woman on the fifth day after a total hip replacement suddenly becomes breathless and hypotensive, then arrests with PEA. There is no bleeding and her potassium was normal this morning. What is the most appropriate specific treatment to consider during CPR?`,
      options: [
        `Needle decompression of both sides of the chest`,
        `Pericardiocentesis under ultrasound guidance`,
        `Amiodarone 300 mg IV after the third cycle`,
        `Thrombolysis, then continue CPR for 60–90 minutes`,
        `Rapid infusion of 2 litres of colloid`,
      ],
      correctAnswer: 3,
      explanation: `Sudden breathlessness and collapse in PEA after major orthopaedic surgery strongly suggests massive pulmonary embolism. Guidelines advise considering thrombolysis during CPR when PE is the suspected cause and, once it is given, continuing CPR for 60–90 minutes to allow it to work. There is nothing to suggest tension pneumothorax or tamponade. Amiodarone is not used in PEA, and a large fluid load may worsen right ventricular failure without addressing the obstruction.`,
    },
    {
      id: `q11`,
      question: `A house officer with limited intubation experience is managing an arrest while waiting for the anaesthetist. Bag-mask ventilation is difficult because of poor seal. What is the most appropriate airway step?`,
      options: [
        `Insert a supraglottic airway and continue CPR`,
        `Attempt tracheal intubation, pausing compressions until the tube is placed`,
        `Abandon ventilation and continue compression-only CPR until the anaesthetist arrives`,
        `Perform an emergency surgical cricothyroidotomy`,
        `Increase the bag-mask ventilation rate to 30 breaths per minute`,
      ],
      correctAnswer: 0,
      explanation: `A supraglottic airway is quick and easy to insert, needs less skill than intubation and, in trials such as AIRWAYS-2 and PART, performed at least as well as tracheal intubation in out-of-hospital arrest. Tracheal intubation should be attempted only by skilled operators with pauses under 5 seconds. Abandoning ventilation is inappropriate in a prolonged hospital arrest when an alternative exists. Cricothyroidotomy is reserved for cannot-intubate, cannot-oxygenate situations, and faster ventilation is harmful.`,
    },
    {
      id: `q12`,
      question: `A tracheal tube has just been placed during CPR. The capnograph shows no waveform despite good compressions. Breath sounds are difficult to hear. What is the most likely explanation and correct action?`,
      options: [
        `ROSC has occurred; stop compressions and check the pulse`,
        `The patient has bronchospasm; give nebulised salbutamol`,
        `The tube is probably in the oesophagus; remove it and ventilate by mask or supraglottic airway`,
        `This is normal during CPR; continue and recheck in 10 minutes`,
        `The capnograph is faulty; ignore it and rely on chest rise`,
      ],
      correctAnswer: 2,
      explanation: `With effective compressions there is some pulmonary blood flow, so a correctly placed tracheal tube shows a capnography waveform. A flat trace should be treated as oesophageal intubation until proven otherwise, and the tube removed and the patient oxygenated by other means. ROSC causes a sudden rise in ETCO2, not its absence. Severe bronchospasm usually still shows a sloping trace. Assuming equipment failure risks fatal unrecognised oesophageal intubation.`,
    },
    {
      id: `q13`,
      question: `A 4-year-old child weighing 16 kg is in cardiac arrest with asystole after drowning. IO access has been obtained. What dose of adrenaline should be given?`,
      options: [
        `1 mg IO, as for an adult`,
        `0.5 mg IO`,
        `16 mg IO`,
        `10 micrograms IO`,
        `160 micrograms IO`,
      ],
      correctAnswer: 4,
      explanation: `The paediatric arrest dose of adrenaline is 10 micrograms/kg IV or IO, to a maximum of 1 mg, repeated every 3–5 minutes. For a 16 kg child this is 160 micrograms, or 1.6 mL of a 1 in 10,000 solution. One milligram is the adult dose and is too large here, as is 0.5 mg. Sixteen milligrams reflects a thousand-fold calculation error, and 10 micrograms in total confuses the per-kilogram dose with the total dose.`,
    },
    {
      id: `q14`,
      question: `Two health workers are resuscitating a 7-month-old infant in cardiac arrest. Following ERC guidance, which sequence and technique is correct?`,
      options: [
        `30 compressions with the heel of one hand then 2 breaths`,
        `5 initial rescue breaths, then 15 compressions to 2 breaths with two-thumb encircling`,
        `3 compressions to 1 breath with two fingers`,
        `Continuous compressions with no breaths, using two hands`,
        `2 breaths, then 30 compressions with two fingers to a depth of 6 cm`,
      ],
      correctAnswer: 1,
      explanation: `Paediatric arrest is usually hypoxic, so ERC guidance for health workers starts with 5 rescue breaths followed by a ratio of 15:2. With two rescuers the two-thumb encircling technique is preferred in infants, to a depth of at least one third of the chest (about 4 cm). The 3:1 ratio is for newborns at birth. Compression-only CPR is inadequate in infants, and 6 cm is far too deep for an infant.`,
    },
    {
      id: `q15`,
      question: `A 55-year-old man achieves ROSC after 15 minutes of CPR for VF. He remains comatose and intubated. His SpO2 is 100% on FiO2 1.0. Which next step in his post-resuscitation care is most appropriate?`,
      options: [
        `Keep FiO2 at 1.0 for 24 hours to maximise brain oxygen delivery`,
        `Hyperventilate to a PaCO2 of 3.0 kPa to reduce intracranial pressure`,
        `Allow the temperature to rise freely, since fever indicates brain recovery`,
        `Obtain a 12-lead ECG, titrate oxygen to SpO2 94–98% and keep MAP at least 65 mmHg`,
        `Discuss withdrawal of treatment today because of the long downtime`,
      ],
      correctAnswer: 3,
      explanation: `After ROSC the priorities are a 12-lead ECG to look for ST elevation, titrating oxygen to SpO2 94–98% to avoid both hypoxaemia and hyperoxaemia, normocapnia, and a MAP of at least 65 mmHg. Prolonged 100% oxygen and hyperventilation may worsen brain injury; hypocapnia causes cerebral vasoconstriction. Fever is harmful and should be prevented for at least 72 hours. Prognostication must not occur this early, and 15 minutes of CPR for VF does not preclude good recovery.`,
    },
    {
      id: `q16`,
      question: `A 60-year-old man resuscitated from VF has ST elevation in leads V1 to V4 on his post-ROSC ECG. He is haemodynamically stable on a low dose of noradrenaline. What is the most appropriate management of the coronary cause?`,
      options: [
        `Emergency coronary angiography with PCI where available`,
        `Delay angiography for 72 hours until neurological prognosis is clear`,
        `Treat with aspirin alone, as reperfusion is contraindicated after CPR`,
        `Perform an exercise stress test before discharge`,
        `Give amiodarone infusion only and avoid any reperfusion therapy`,
      ],
      correctAnswer: 0,
      explanation: `ST elevation after ROSC indicates acute coronary occlusion, and guidelines recommend emergency coronary angiography and PCI where available, without waiting for neurological prognosis. Where catheterisation is not available, thrombolysis may be considered after senior weighing of bleeding risk from CPR. Aspirin alone is inadequate, and CPR is only a relative contraindication to reperfusion. A stress test is irrelevant acutely, and antiarrhythmics do not treat the occluded artery.`,
    },
    {
      id: `q17`,
      question: `A 68-year-old woman remains comatose 36 hours after ROSC following a 25-minute arrest. She is still receiving propofol and fentanyl. Her family asks whether she will recover. What is the most appropriate response?`,
      options: [
        `She will not recover because her pupils were fixed during the arrest`,
        `Withdrawal of treatment is advised because of the long arrest time`,
        `It is too early to tell; assessment should wait at least 72 hours after ROSC and off sedation, using several tests`,
        `A single EEG today will give a definite answer`,
        `Recovery is certain because she survived the arrest`,
      ],
      correctAnswer: 2,
      explanation: `Neurological prognostication should be delayed until at least 72 hours after ROSC, after excluding confounders such as residual sedation, and should use multiple modalities: clinical examination, evoked potentials, EEG, biomarkers and imaging. Fixed pupils during the arrest have no prognostic value. Arrest duration alone does not justify withdrawal at 36 hours. No single test is definitive, and promising certain recovery is dishonest.`,
    },
    {
      id: `q18`,
      question: `A man is pulled from a cold river after 30 minutes of submersion. His core temperature is 27 °C and he is in VF. Three shocks have failed. According to ERC guidance, how should resuscitation proceed?`,
      options: [
        `Stop resuscitation because 30 minutes of submersion is unsurvivable`,
        `Give adrenaline 1 mg every 3–5 minutes and shock after each cycle`,
        `Give amiodarone 300 mg and adrenaline 1 mg immediately`,
        `Stop CPR and rewarm before restarting compressions`,
        `Continue CPR, withhold adrenaline and further shocks, and rewarm actively above 30 °C`,
      ],
      correctAnswer: 4,
      explanation: `Hypothermia protects the brain, so patients should not be declared dead until rewarmed. Below 30 °C the myocardium responds poorly to drugs and shocks; ERC guidance is to withhold adrenaline and limit shocks to three until core temperature exceeds 30 °C, while continuing CPR and actively rewarming, ideally with extracorporeal support. Routine drug and shock schedules are inappropriate at this temperature, and stopping CPR to rewarm would leave the brain unperfused.`,
    },
    {
      id: `q19`,
      question: `A 30-year-old woman develops wheeze, facial swelling and a systolic blood pressure of 70 mmHg minutes after an IV antibiotic before surgery. She still has a pulse. What is the most appropriate first drug?`,
      options: [
        `Adrenaline 1 mg IV push of 1 mg/mL solution`,
        `Adrenaline 0.5 mg IM into the anterolateral thigh`,
        `Hydrocortisone 200 mg IV`,
        `Chlorphenamine 10 mg IV`,
        `Salbutamol 5 mg nebulised`,
      ],
      correctAnswer: 1,
      explanation: `This is anaphylaxis with airway, breathing and circulatory compromise. The first-line drug is intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the anterolateral thigh, repeated after 5 minutes if needed, with oxygen and fluids. A 1 mg IV bolus of concentrated adrenaline in a patient with a pulse may cause fatal arrhythmias or hypertension; IV adrenaline in anaphylaxis is titrated by experienced clinicians. Steroids, antihistamines and salbutamol are adjuncts that must not delay adrenaline.`,
    },
    {
      id: `q20`,
      question: `A 48-year-old man is in VF that persists after five standard shocks with pads in the antero-lateral position. Amiodarone and adrenaline have been given. Pad contact is good. Which change in defibrillation strategy has trial evidence of improved survival?`,
      options: [
        `Reduce the energy to 50 J to avoid myocardial injury`,
        `Switch to synchronised cardioversion`,
        `Stop shocking and continue CPR only`,
        `Change the pads to the antero-posterior position`,
        `Give a precordial thump before each shock`,
      ],
      correctAnswer: 3,
      explanation: `In the DOSE VF trial, changing the defibrillation vector to antero-posterior pads, and double sequential external defibrillation, both improved survival to discharge in refractory VF compared with standard shocks. Lower energies are less effective. Synchronised cardioversion cannot be used in VF because there is no R wave to synchronise to. Stopping shocks abandons the only effective treatment for VF, and a precordial thump has no proven benefit.`,
    },
    {
      id: `q21`,
      question: `During a ward arrest the defibrillator operator wants to shorten the pre-shock pause. Which technique is most appropriate?`,
      options: [
        `Charge during compressions, then pause only to confirm the rhythm and shock`,
        `Stop compressions, confirm the rhythm, then charge`,
        `Check the carotid pulse for 10 seconds before every shock`,
        `Deliver the shock while compressions continue`,
        `Give two breaths before each shock to oxygenate the myocardium`,
      ],
      correctAnswer: 0,
      explanation: `Charging the defibrillator while compressions continue, with a warning to stand clear, allows the compressor to stop only once the device is ready, cutting the pre-shock pause to a few seconds; shorter pauses are associated with higher shock success. Stopping compressions before charging lengthens the pause. A pulse check before shocking a confirmed VF wastes time. Shocking during manual compressions endangers the compressor, and breaths before each shock add unnecessary interruption.`,
    },
    {
      id: `q22`,
      question: `On a night shift, a 72-year-old man two days after a laparotomy for perforated peptic ulcer has a respiratory rate of 30 per minute, pulse 124 per minute, systolic blood pressure 92 mmHg and is newly confused. The nurse asks whether to call you again later. What is the most important action to prevent cardiac arrest?`,
      options: [
        `Ask the nurse to repeat observations in four hours`,
        `Give paracetamol and review in the morning`,
        `Assess him now with ABCDE, start treatment and escalate to a senior`,
        `Request a DNACPR form be signed by the family tonight`,
        `Prescribe night sedation for his confusion`,
      ],
      correctAnswer: 2,
      explanation: `Most in-hospital arrests follow hours of recorded deterioration. Tachypnoea, tachycardia, borderline hypotension and new confusion after emergency laparotomy suggest sepsis, anastomotic or perforation leak, or bleeding. Immediate ABCDE assessment, treatment such as oxygen, fluids, cultures and antibiotics, and senior escalation are what prevent arrest. Delaying review or sedating a confused septic patient is dangerous. A DNACPR decision is a senior responsibility and is not a substitute for treatment.`,
    },
    {
      id: `q23`,
      question: `A 65-year-old man has received 35 minutes of ALS in hospital for an unwitnessed arrest. The rhythm has been asystole throughout, ETCO2 has stayed below 10 mmHg, no reversible cause has been found and he is normothermic. Which action is most appropriate?`,
      options: [
        `Continue CPR for at least another 60 minutes`,
        `Give high-dose adrenaline 5 mg as a final attempt`,
        `Defibrillate in case the rhythm is fine VF, then stop`,
        `Transfer him to ICU with ongoing CPR`,
        `The leader discusses stopping with the team and records the time of death`,
      ],
      correctAnswer: 4,
      explanation: `Prolonged asystole after an unwitnessed arrest, persistently low ETCO2 and no reversible cause after 35 minutes of ALS together indicate a negligible chance of survival. The leader should seek the team's views, stop resuscitation and record the time of death, then speak to the family. Prolonged CPR is justified mainly in hypothermia, poisoning, thrombolysis or pregnancy. High-dose adrenaline is not recommended, shocking asystole is futile, and ICU transfer with CPR serves no purpose.`,
    },
    {
      id: `q24`,
      question: `A 7-year-old child with severe malaria, fever, cold peripheries and prolonged capillary refill, but a normal blood pressure, is admitted to a Nigerian hospital. Which fluid approach is most appropriate in the light of the FEAST trial?`,
      options: [
        `Give 40 mL/kg of saline rapidly over 15 minutes`,
        `Avoid large rapid boluses and give maintenance fluids with careful reassessment`,
        `Give 20 mL/kg of albumin as a rapid bolus`,
        `Give no fluids at all, even if the child becomes hypotensive`,
        `Give 60 mL/kg of crystalloid in the first hour`,
      ],
      correctAnswer: 1,
      explanation: `The FEAST trial in East African children with severe febrile illness and impaired perfusion, but without hypotension, found that fluid boluses of saline or albumin increased mortality compared with no bolus. Such children should receive maintenance fluids and close reassessment rather than large rapid boluses. Hypotensive shock is different and needs cautious boluses of 10 mL/kg with reassessment. Withholding fluids entirely if the child becomes hypotensive would be wrong.`,
    },
    {
      id: `q25`,
      question: `A house officer is asked to plan resuscitation readiness for a busy surgical ward in a hospital with frequent power outages and one shared defibrillator. Which measure will most improve outcomes from ward arrests?`,
      options: [
        `Buying a mechanical chest compression device for the ward`,
        `Training only the doctors in advanced life support`,
        `Stocking vasopressin as an alternative to adrenaline`,
        `Daily crash trolley and defibrillator checks with BLS training for all ward staff`,
        `Relying on the anaesthetist to bring equipment to every arrest`,
      ],
      correctAnswer: 3,
      explanation: `In resource-limited settings, the largest gains come from reliable basics: a crash trolley checked daily, a defibrillator kept charged despite outages, and nurses, doctors and support staff all trained to recognise arrest and give high-quality BLS. Mechanical devices have not improved survival in routine use and are costly. Training doctors only leaves the first responder, usually a nurse, unskilled. Vasopressin offers no advantage, and waiting for the anaesthetist delays care.`,
    },
  ],
};

export default article;
