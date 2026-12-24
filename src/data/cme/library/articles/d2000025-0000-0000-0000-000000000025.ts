import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Central Venous Lines: Insertion, Care and Complications`,

  overview: `A central venous catheter (CVC) is one of the most useful and one of the most dangerous devices a surgical trainee will handle. It allows drugs that would destroy a peripheral vein to be given safely, it delivers parenteral nutrition, it measures central venous pressure, it provides access when the peripheral veins have been exhausted, and in its tunnelled and implanted forms it keeps a patient on chemotherapy, haemodialysis or long-term nutrition alive for months or years. Yet every line is also an open channel from the skin to the heart. Inserted badly it can puncture the carotid or subclavian artery, collapse a lung, admit air into the right ventricle or leave a guidewire coiled in the heart. Left in place carelessly it becomes the commonest source of hospital-acquired bloodstream infection in critically ill patients and a nidus for venous thrombosis.

On the surgical wards and in the intensive care unit (ICU) of a Nigerian teaching hospital the central line has particular importance. Our patients often present late, hypovolaemic and septic, with collapsed peripheral veins; many need parenteral nutrition after intestinal failure, enterocutaneous fistula or major abdominal surgery; burns patients may have little intact skin for peripheral access; and patients with end-stage kidney disease frequently start haemodialysis through a temporary catheter because an arteriovenous fistula was never created. At the same time, ultrasound machines are not always free, catheter kits are paid for by families, chlorhexidine and sterile drapes may be short, and the house officer may be the only doctor available at night. Good central venous practice in this setting depends less on equipment than on judgement: inserting a line only when it is truly needed, choosing the safest site and device, using sterile technique without compromise, confirming the position before use, caring for the line every day, and removing it as soon as it is no longer required.

This lecture is written for students on the Surgery 2 posting, house officers and junior residents. It covers the definitions and types of central venous access devices, the indications and contraindications for insertion, the applied anatomy of the internal jugular, subclavian, axillary, femoral and arm veins, the physics that governs flow through catheters, preparation and asepsis, ultrasound-guided insertion and the Seldinger technique step by step, confirmation of tip position, central venous pressure monitoring, the immediate, infective, thrombotic and late complications and their management, special groups including children, pregnant women, the elderly and patients with coagulopathy, and the practical adaptations needed in a resource-limited hospital. It is pitched at final MBBS level, with the depth needed for the WACS and NPMCN Part I examinations, where central venous access appears in viva voce questions on anatomy, in critical care stations and in the management of the septic or bleeding surgical patient.

Three principles run through the lecture. First, the safest central line is the one that is not inserted: always ask whether a peripheral cannula, a midline or an intraosseous needle will do. Second, every complication of insertion is made less likely by real-time ultrasound, a deliberate technique and a supervised learning curve. Third, infection and thrombosis are complications of the days after insertion, and they are prevented by daily care and timely removal far more than by anything done in the procedure room.`,

  learningObjectives: [
    `Define a central venous catheter, classify central venous access devices by insertion route, duration and design, and choose the appropriate device for common surgical indications.`,
    `Describe the applied anatomy of the internal jugular, subclavian, axillary, femoral and basilic veins, including their surface markings and relations, and the target position of the catheter tip.`,
    `Explain the indications and contraindications for central venous catheterisation, and the advantages and risks of each insertion site.`,
    `Outline the steps of ultrasound-guided insertion using the Seldinger technique with full aseptic precautions, and the methods used to confirm venous placement and tip position.`,
    `Interpret the central venous pressure and its waveform in the context of the whole patient, recognising its limitations as a guide to fluid therapy.`,
    `Recognise and manage the immediate mechanical complications of insertion, including arterial cannulation, pneumothorax, air embolism, arrhythmia and guidewire loss.`,
    `Define catheter-related bloodstream infection, apply a prevention bundle, and outline the diagnosis and management of a suspected line infection, including when the catheter must be removed.`,
    `Adapt central venous practice to children, pregnant women, the elderly, patients with coagulopathy or kidney disease, and to a resource-limited hospital.`,
  ],

  sections: [
    {
      title: `Definitions, History and Scope`,
      content: `A **central venous catheter** is a catheter whose tip lies in a great vein of the thorax or abdomen: the superior vena cava (SVC), the cavoatrial junction, the right atrium, the brachiocephalic veins or the inferior vena cava (IVC). The definition depends on where the tip lies, not on where the catheter enters the skin. A peripherally inserted central catheter (PICC) entering the basilic vein at the elbow is a central line; a short catheter in the internal jugular vein whose tip lies in the neck is not, and should not be used for drugs that require central administration.

The technique familiar today was made possible in 1953, when the Swedish radiologist Sven-Ivar Seldinger described passing a catheter over a flexible guidewire introduced through a needle. Before that, central access required venous cutdown or rigid cannulae. Subclavian and internal jugular approaches based on surface landmarks were described in the 1950s and 1960s, Broviac and Hickman introduced tunnelled cuffed silicone catheters in the 1970s for long-term nutrition and chemotherapy, and fully implanted ports followed in the 1980s. Since the 2000s, real-time ultrasound guidance has become the standard of care in most international guidelines, and bundled infection-prevention programmes have shown that catheter-related bloodstream infection is largely preventable.

Central venous catheterisation is among the commonest invasive procedures in hospital practice. Large proportions of ICU patients have a central line at some point in their stay, and many more lines are placed on surgical, oncology and renal wards. Mechanical complications at insertion are reported in a few per cent of procedures in most series, with higher rates for landmark techniques, inexperienced operators, multiple needle passes and emergency insertion. Infective and thrombotic complications depend heavily on site, duration and quality of care. Published Nigerian experience is mostly single-centre, from ICUs, renal units and oncology services, and consistently identifies the same problems seen elsewhere: limited ultrasound availability, infection, and the cost of catheters. Precise national rates are not known, and you should not quote figures you cannot source.

### Terms you must use correctly

- **Central venous access device (CVAD)**: the umbrella term for any device whose tip is central, including non-tunnelled CVCs, PICCs, tunnelled catheters and implanted ports.
- **Non-tunnelled catheter**: enters the vein close to the skin puncture; used for days to a few weeks.
- **Tunnelled catheter**: travels in a subcutaneous tunnel before entering the vein, usually with a Dacron cuff that becomes fixed by fibrosis; used for weeks to months or longer.
- **Totally implanted port**: a reservoir under the skin of the chest or arm connected to a central catheter, accessed through the skin with a non-coring needle.
- **Midline catheter**: a peripheral catheter 8–20 cm long inserted in an arm vein with its tip below the axilla; it is not a central line.
- **Catheter-related bloodstream infection (CRBSI)** and **central line-associated bloodstream infection (CLABSI)**: discussed later; the first is a clinical diagnosis proving the catheter is the source, the second is a surveillance definition.`,
    },
    {
      title: `Indications, Contraindications and Device Choice`,
      content: `Every central line should have a stated indication, written in the notes, and that indication should be reviewed every day. "The patient is sick" is not an indication.`,
      subsections: [
        {
          title: `Indications for central venous access`,
          content: `- **Drugs that damage peripheral veins or need central delivery**: vasopressors and inotropes (noradrenaline, adrenaline, dobutamine), concentrated potassium, hypertonic saline, amiodarone by infusion, many cytotoxic drugs, and calcium chloride.
- **Parenteral nutrition**: solutions with high osmolarity (generally above about 850–900 mOsm/L) must be given centrally; most standard compounded and multichamber PN bags therefore need a central line or PICC.
- **Haemodynamic monitoring**: central venous pressure (CVP) and central venous oxygen saturation (ScvO2), and access for pulmonary artery catheters and transvenous pacing wires.
- **Extracorporeal therapy**: haemodialysis, continuous renal replacement therapy, plasmapheresis and, in specialised centres, extracorporeal membrane oxygenation.
- **Difficult peripheral access**: when repeated peripheral cannulation has failed and an alternative such as ultrasound-guided peripheral access or a midline is not suitable.
- **Long-term intravenous therapy**: chemotherapy, prolonged antibiotics (for example osteomyelitis or endocarditis), home PN.
- **Rapid large-volume resuscitation**: through a large-bore introducer sheath (8.5 Fr), not through the narrow lumens of a standard multilumen catheter.

A CVC is a poor first-choice route for resuscitation of the bleeding patient. Two large-bore peripheral cannulae are faster to insert and, as the physics section explains, deliver fluid faster than a standard triple-lumen catheter. In cardiac arrest and in shocked children, intraosseous access is quicker and safer than emergency central cannulation.`,
        },
        {
          title: `Contraindications`,
          content: `Most contraindications are relative and site-specific; the question is usually which site, not whether.

| Contraindication | Comment |
|---|---|
| Infection, burn or tumour at the insertion site | Choose another site |
| Thrombosis of the target vein | Scan before puncture; choose another vein |
| Severe coagulopathy or thrombocytopenia | Prefer a compressible site (internal jugular, femoral) under ultrasound; avoid subclavian |
| Contralateral pneumothorax or single lung | Avoid subclavian and low jugular puncture on the good side; use the side of the existing chest drain or the femoral vein |
| Ipsilateral arteriovenous fistula or planned fistula | Protect the veins of the arm and avoid subclavian lines in kidney patients |
| Distorted anatomy (neck surgery, radiotherapy, cervical collar) | Use ultrasound or another site |
| Uncooperative patient who cannot be sedated safely | Defer if possible |
| Superior vena cava obstruction | Upper body lines will not reach the heart; use the femoral route |

There is no international consensus on laboratory thresholds. With real-time ultrasound and a compressible site, an INR up to about 1.5–2 and platelets above about 50 × 10⁹/L are commonly accepted, and many guidelines advise against routine prophylactic plasma for an isolated raised INR before ultrasound-guided jugular cannulation. Follow local haematology advice, and correct severe abnormalities when time allows.`,
        },
        {
          title: `Classification of central venous access devices`,
          content: `| Device | Typical duration | Insertion | Main uses | Key points |
|---|---|---|---|---|
| Non-tunnelled CVC (1–5 lumens) | Days to about 2–3 weeks | Bedside, IJV, SCV or FV | ICU drugs, short PN, CVP | Highest infection risk per day; most common in surgery |
| Temporary dialysis catheter | Days to 2 weeks (FV shorter) | Bedside, right IJV preferred | Acute haemodialysis, CRRT | Large bore (11–14 Fr); avoid subclavian |
| PICC | Weeks to months | Arm vein under ultrasound | PN, antibiotics, chemotherapy | Fewer insertion complications; higher DVT risk; avoid in CKD |
| Tunnelled cuffed catheter (Hickman, tunnelled dialysis) | Months | Theatre or radiology | Long PN, chemotherapy, chronic dialysis bridge | Cuff anchors and reduces infection |
| Totally implanted port | Months to years | Theatre or radiology | Intermittent chemotherapy | Lowest infection rate; needs non-coring needle |
| Midline (not central) | Up to about 4 weeks | Arm vein | Peripheral-compatible drugs | Not for vesicants or PN |

A useful guide to device choice is the Michigan Appropriateness Guide for Intravenous Catheters (MAGIC), which matches the device to the drug and the expected duration. In practice: a few days of vasopressors in ICU needs a non-tunnelled CVC; three weeks of PN for a postoperative fistula is well served by a PICC or a non-tunnelled line changed only when indicated; six months of intermittent chemotherapy needs a port; and a patient with chronic kidney disease who may one day need a fistula should not have a PICC or subclavian line if any alternative exists.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Central Veins`,
      content: `Safe cannulation depends on knowing what lies around the vein. Most mechanical complications occur because the needle passes too deep, too medial or too low, into an artery or the pleura. Ultrasound shows the anatomy directly, but you must still know it, because the scan only shows what you understand.`,
      subsections: [
        {
          title: `The internal jugular vein`,
          content: `The internal jugular vein (IJV) begins at the jugular foramen as the continuation of the sigmoid sinus and descends in the carotid sheath, lateral to the internal and then the common carotid artery, with the vagus nerve lying between and behind them. In the lower neck it runs beneath the triangle formed by the sternal and clavicular heads of sternocleidomastoid and the clavicle. Behind the medial end of the clavicle it joins the subclavian vein to form the brachiocephalic vein. The right IJV, right brachiocephalic vein and SVC form an almost straight line into the right atrium, which is why the right IJV is the preferred site for most catheters, especially dialysis catheters.

Relations that matter: the common carotid artery lies medial and slightly deep; the vertebral artery and the stellate ganglion lie deep in the lower neck; the dome of the pleura rises above the medial clavicle on both sides, and a low puncture on either side can reach it; the thoracic duct enters the left venous angle, so a low left-sided puncture may cause chylothorax. The vein is larger on the right in most people, distends with the head-down position and a Valsalva manoeuvre, and collapses with inspiration in a spontaneously breathing hypovolaemic patient. Turning the head far to the opposite side increases the overlap between vein and artery, so keep rotation to about 30 degrees or less.

**Landmark approach (central):** the needle enters at the apex of the triangle between the two heads of sternocleidomastoid, lateral to the palpable carotid pulse, directed towards the ipsilateral nipple at about 30 degrees to the skin. The vein is usually reached within 1–3 cm in adults. Landmark techniques are now a fallback when ultrasound is unavailable.`,
        },
        {
          title: `The subclavian and axillary veins`,
          content: `The axillary vein becomes the subclavian vein at the outer border of the first rib. The subclavian vein arches over the first rib, in front of the scalenus anterior, which separates it from the subclavian artery lying behind and above it; the dome of the pleura lies directly beneath. The vein passes behind the medial third of the clavicle and joins the IJV behind the sternoclavicular joint.

The classic infraclavicular landmark puncture enters about 1 cm below the junction of the medial and middle thirds of the clavicle, with the needle advanced under the clavicle towards the suprasternal notch, kept as flat as possible. Its advantages are a fixed vein held open by its attachments even in hypovolaemia, a comfortable exit site, and the lowest rates of infection and symptomatic thrombosis among the three classic sites. Its disadvantages are the highest risk of pneumothorax, a non-compressible artery, and difficulty seeing the vein with ultrasound behind the clavicle. For this reason, when ultrasound is used, many operators puncture the axillary vein more laterally, in the infraclavicular fossa, where it can be imaged and the pleura is further away.

The subclavian route should be avoided in patients with coagulopathy and in those with kidney disease, because subclavian stenosis after catheterisation can ruin the arm for a future arteriovenous fistula.`,
        },
        {
          title: `The femoral vein`,
          content: `The femoral vein lies in the femoral sheath medial to the femoral artery, immediately below the inguinal ligament; the memory aid NAVY (nerve, artery, vein, Y-fronts) gives the order from lateral to medial. The landmark puncture is about 1–2 cm below the inguinal ligament and about 1 cm medial to the femoral pulse, with the needle directed cephalad at 30–45 degrees. Puncture above the inguinal ligament risks retroperitoneal haemorrhage, which is not compressible and may not be recognised until the patient is shocked.

The femoral route is attractive in emergencies and in cardiac arrest because it is away from the airway and chest compressions, it carries no risk of pneumothorax, and the site is compressible. Its drawbacks are a higher rate of infection in obese adults, higher risk of deep vein thrombosis, restriction of mobility, and unreliable CVP readings. Tip position is in the IVC and is not checked on a chest radiograph.`,
        },
        {
          title: `Arm veins for PICCs and the target tip position`,
          content: `The basilic vein runs along the medial side of the arm, pierces the deep fascia in the mid-arm and joins the brachial veins to form the axillary vein. It is large, straight and away from the brachial artery and median nerve, so it is the first choice for PICC insertion, which is performed under ultrasound above the elbow. The brachial veins are second choice; the cephalic vein joins the axillary vein at an angle and is narrower, so it is third.

The ideal catheter tip for upper body lines lies in the lower third of the SVC or at the cavoatrial junction, roughly parallel to the vessel wall. A tip high in the SVC or in the brachiocephalic vein, particularly a left-sided catheter whose tip abuts the right wall of the SVC at an angle, risks vessel erosion, thrombosis and malfunction. A tip deep in the right atrium can cause arrhythmia and, rarely, cardiac perforation and tamponade. On a chest radiograph the carina is a useful landmark: it lies above the pericardial reflection, and the cavoatrial junction is usually about two vertebral body heights below it.

Approximate insertion depths in adults from the skin to the lower SVC are about 13–17 cm for the right IJV, 16–20 cm for the left IJV, 15–17 cm for the right subclavian vein and 17–20 cm for the left subclavian. Peres's formula (height in centimetres divided by 10 for the right IJV, minus 2 for the right subclavian, plus 4 and plus 2 for the left IJV and subclavian respectively) gives a rough start, but it tends to place the tip at or a little below the cavoatrial junction; always confirm position.`,
        },
      ],
    },
    {
      title: `Physics of Flow and Catheter Design`,
      content: `Understanding a little physics prevents two common errors: choosing a CVC to resuscitate a bleeding patient, and expecting all lumens to behave alike.`,
      subsections: [
        {
          title: `Poiseuille's law and catheter size`,
          content: `For laminar flow, the flow rate through a tube is proportional to the fourth power of the radius and to the pressure difference, and inversely proportional to the length of the tube and the viscosity of the fluid. Halving the radius reduces flow sixteen-fold; doubling the length halves it. A short, wide 14 G peripheral cannula (about 45 mm long) therefore delivers fluid several times faster than the 16 G distal lumen of a 20 cm triple-lumen CVC. Blood is more viscous than crystalloid and flows more slowly through any lumen.

Catheter sizes are expressed in two systems. **French (Fr)** size describes the external diameter: the French size is three times the outer diameter in millimetres (so the diameter is the French size divided by 3), so a 7 Fr catheter is about 2.3 mm across. **Gauge (G)** for needles and lumens runs the opposite way: a larger number means a smaller lumen. A typical adult triple-lumen CVC is 7 Fr and 15–20 cm long, with one 16 G and two 18 G lumens. A large-bore introducer sheath (8.5–9 Fr), designed for pulmonary artery catheters, is the central route of choice when rapid transfusion is needed.`,
        },
        {
          title: `Lumens, materials and coatings`,
          content: `Each additional lumen increases the external diameter and, in most studies, the risk of infection and thrombosis, so use the fewest lumens the patient needs. Multilumen catheters are nevertheless useful when incompatible drugs, PN and vasopressors must run at once. A good convention is to dedicate one lumen to PN and never break it for sampling or other drugs, and to run vasopressors through a separate lumen that is not used for boluses, so that a flush does not deliver a sudden dose of noradrenaline.

Catheters are made from polyurethane, which is stiff at room temperature and softens at body temperature, or silicone, which is softer and used for long-term tunnelled lines. Antimicrobial-impregnated catheters (for example chlorhexidine–silver sulfadiazine or minocycline–rifampicin) reduce colonisation and bloodstream infection in some settings and are recommended by some guidelines when infection rates remain high despite a full prevention bundle; they cost more and are rarely available locally. Dialysis catheters have two large lumens, with the arterial (withdrawal) port opening proximal to the venous (return) port to reduce recirculation.`,
        },
      ],
    },
    {
      title: `Preparation, Consent and Asepsis`,
      content: `Most errors in central line insertion begin before the needle touches the skin: the wrong patient, the wrong site, the wrong device, an unprepared trolley, or an operator working alone at night without supervision.`,
      subsections: [
        {
          title: `Before you start`,
          content: `- **Confirm the indication** and that no less invasive route will do.
- **Review the patient**: previous lines and their complications, imaging of the neck and chest, coagulation profile, platelet count, renal function, allergies (chlorhexidine, lidocaine, latex) and whether the patient has, or may need, an arteriovenous fistula.
- **Choose the site** using the table in the complications section and the patient's anatomy; scan the vein with ultrasound before preparing to confirm it is patent, compressible and of adequate size.
- **Consent**: explain the purpose, the procedure, the main risks (bleeding, arterial puncture, pneumothorax, infection, thrombosis, malposition) and alternatives. In the unconscious ICU patient the procedure proceeds in the patient's best interest, with explanation to the family. Document the discussion.
- **Position the patient**: head-down 10–20 degrees for jugular and subclavian lines to distend the vein and reduce the risk of air embolism; flat or slight head-up for femoral lines. A breathless patient who cannot lie flat may need the femoral route.
- **Monitoring**: ECG, pulse oximetry and blood pressure; an assistant who knows what to watch for.
- **Equipment**: the correct kit with the catheter flushed and clamped, ultrasound with a sterile probe cover and sterile gel, chlorhexidine skin preparation, full-body drape, sterile gown and gloves, cap and mask, local anaesthetic, sutures or a sutureless securement device, and a transparent semipermeable dressing.`,
        },
        {
          title: `Maximal sterile barrier precautions`,
          content: `The insertion bundle, popularised by the Keystone project in Michigan ICUs (Pronovost and colleagues, 2006), comprises five elements whose combined use produced a large and sustained fall in catheter-related bloodstream infection:

1. Hand hygiene before the procedure.
2. Maximal sterile barrier precautions: cap, mask, sterile gown, sterile gloves and a large sterile drape covering the whole patient.
3. Skin antisepsis with chlorhexidine 2% in 70% alcohol, applied with friction for about 30 seconds and allowed to dry completely.
4. Choosing the best site, avoiding the femoral vein in adults where a suitable alternative exists.
5. Daily review of the need for the line and prompt removal of unnecessary catheters.

If chlorhexidine is unavailable, povidone-iodine (preferably in alcohol) or 70% alcohol is acceptable, but iodine must be allowed to dry for its effect. Alcoholic chlorhexidine is preferred to aqueous solutions; in preterm and very young infants, use chlorhexidine sparingly and follow neonatal unit policy because of the risk of skin burns. Avoid topical antibiotic ointments at the site, which encourage fungal infection and resistance. A checklist completed by the assistant, who has authority to stop the procedure if sterility is breached, is one of the most effective safety tools available and costs nothing.`,
        },
        {
          title: `Supervision and the learning curve`,
          content: `Complication rates fall with experience, and the number of attempts is one of the strongest predictors of mechanical complications. A widely taught rule is that an operator who has not succeeded after three needle passes should stop and call a more experienced colleague, rather than continue to probe. Trainees should first learn on simulators and ultrasound phantoms, then perform supervised insertions on elective ICU or theatre patients, and only later insert lines alone and in emergencies. In theatre, inserting a line after induction of anaesthesia, with the patient still and the airway secured, is an ideal learning opportunity.`,
        },
      ],
    },
    {
      title: `Ultrasound Guidance`,
      content: `Real-time ultrasound guidance for internal jugular cannulation is recommended by the UK National Institute for Health and Care Excellence (NICE) since 2002, by the American Society of Anesthesiologists, and by international evidence-based recommendations on ultrasound-guided vascular access. Compared with landmark techniques it increases first-pass success, reduces the number of attempts and reduces arterial puncture and other mechanical complications. Evidence is strongest for the IJV, good for the femoral vein, and more limited for the subclavian vein, where the axillary approach is preferred when ultrasound is used.`,
      subsections: [
        {
          title: `Identifying the vein`,
          content: `A high-frequency linear probe (roughly 7–15 MHz) is used. On a transverse view, the vein and artery appear as black (anechoic) circles. Distinguish them by:

| Feature | Vein | Artery |
|---|---|---|
| Compression with the probe | Collapses easily | Does not collapse |
| Shape | Oval, variable | Round |
| Wall | Thin | Thicker, bright |
| Pulsation | Absent or transmitted | Pulsatile |
| Valsalva or head-down tilt | Distends | No change |
| Colour Doppler | Low-velocity continuous flow | Pulsatile high-velocity flow |

Also look for thrombus (echogenic material in the lumen, or a vein that does not compress fully), measure the depth and diameter, and note the relationship of the artery; where the artery lies directly beneath the vein, an in-plane approach or a different level reduces the risk of transfixing both. A static pre-procedure scan to mark the skin is better than nothing, but real-time guidance throughout puncture is the standard.`,
        },
        {
          title: `Short-axis and long-axis techniques`,
          content: `In the **short-axis (out-of-plane)** approach the probe lies across the vessel and the needle crosses the beam as a bright dot. It is easy to learn and shows the artery and vein together, but the dot may be the shaft rather than the tip, so the operator must "walk" the tip down by tilting the probe forward as the needle advances, keeping the tip in view until it indents and enters the vein.

In the **long-axis (in-plane)** approach the probe lies along the vessel and the whole needle is seen entering the vein. It shows the tip clearly and helps prevent puncture of the posterior wall, but it is harder to keep the needle in the narrow beam, and the artery is out of view. Many experienced operators use an oblique view combining the advantages of both. Whichever you use, confirm the guidewire in the vein in long axis before dilating, and follow it down the vein; this single step prevents most cases of arterial dilatation.`,
        },
      ],
    },
    {
      title: `The Seldinger Technique Step by Step`,
      content: `The modified Seldinger technique is the same in principle at every site. The steps below assume an ultrasound-guided right internal jugular line in an adult.`,
      subsections: [
        {
          title: `Insertion sequence`,
          content: `1. Position the patient head-down with the head turned slightly to the left; scan to confirm a patent vein and choose the puncture point.
2. Perform hand hygiene, put on cap and mask, scrub, gown and glove.
3. Prepare the skin widely with chlorhexidine–alcohol, let it dry, and apply a full-body drape.
4. Cover the probe with a sterile sheath containing gel.
5. Flush every lumen of the catheter with saline and clamp all but the distal (brown) lumen through which the guidewire will exit.
6. Infiltrate local anaesthetic (for example lidocaine 1%, keeping within the maximum safe dose of 3 mg/kg without adrenaline) under ultrasound view.
7. Advance the introducer needle on a syringe under real-time guidance, aspirating gently, until dark, non-pulsatile blood flows freely.
8. Fix the needle with one hand, remove the syringe, and occlude the hub with a thumb to prevent air entry.
9. Advance the J-tipped guidewire through the needle; it should pass without resistance. Never force a wire.
10. Watch the ECG: ectopic beats mean the wire is in the right heart and should be withdrawn a few centimetres.
11. Remove the needle over the wire, keeping hold of the wire at all times.
12. Confirm the wire lies in the vein with ultrasound in long axis, following it towards the chest.
13. Make a small skin nick with the scalpel along the wire, blade facing away from the wire.
14. Pass the dilator over the wire just through the skin and subcutaneous tissue to the depth of the vein, not further, then remove it while holding the wire.
15. Thread the catheter over the wire until the wire emerges from the distal hub, grasp the wire there, then advance the catheter to the planned depth.
16. Remove the wire, and count it back onto the tray: the wire must be seen, held and accounted for.
17. Aspirate blood from every lumen, flush and clamp; confirm venous placement (dark, non-pulsatile flow, and transduction or a blood gas if in doubt).
18. Secure the catheter with sutures or a sutureless device and apply a sterile transparent dressing.
19. Document the procedure and request a chest radiograph before use, unless position has been confirmed by another validated method.`,
        },
        {
          title: `Site-specific points`,
          content: `For the **subclavian or axillary vein**, the arm is placed by the side (some operators abduct it slightly for the axillary approach), and the needle is kept flat to avoid the pleura. Ask the assistant to turn the patient's head towards the side of insertion while the wire is passed, which helps prevent the wire from turning up into the IJV.

For the **femoral vein**, the leg is slightly abducted and externally rotated; the puncture is below the inguinal ligament. A longer catheter (about 20–25 cm) places the tip in the IVC. Femoral dialysis catheters in adults should be at least 20 cm long to reduce recirculation.

For a **PICC**, a tourniquet is placed high on the arm, the basilic vein is punctured under ultrasound with a micro-introducer, the catheter is measured from the puncture site to the right sternoclavicular joint and down to the third intercostal space, and the tip position is confirmed by ECG guidance or radiograph.

For **tunnelled lines and ports**, the vein is punctured as above, a subcutaneous tunnel is created to an exit site on the anterior chest (or a pocket for a port), and the catheter is cut to length and passed through a peel-away sheath under fluoroscopic or ECG control. This is normally done in theatre or radiology by surgeons, anaesthetists or interventional radiologists.`,
        },
        {
          title: `The landmark technique when ultrasound is absent`,
          content: `When no ultrasound is available and central access is essential, a landmark technique by an experienced operator is acceptable. Choose the site with the lowest consequence of a mistake: the femoral vein (compressible, no pneumothorax) or the IJV by the central approach (compressible artery), rather than the subclavian. Use a smaller "seeker" needle (for example 22 G) to locate the vein before passing the larger introducer, limit needle passes, never redirect the needle while it is deep (withdraw to the subcutaneous tissue first), and never puncture the opposite side after a failed attempt in the neck without a chest radiograph, because bilateral pneumothorax can be fatal.`,
        },
      ],
    },
    {
      title: `Confirming Venous Placement and Tip Position`,
      content: `Two separate questions must be answered: is the catheter in a vein rather than an artery, and is the tip in the right place? The colour and pulsatility of blood are unreliable in a hypoxic or hypotensive patient: arterial blood can be dark and non-pulsatile in shock, and venous blood can be bright red in a patient on high-flow oxygen.`,
      subsections: [
        {
          title: `Confirming venous placement`,
          content: `- **Ultrasound** of the wire in the vein before dilatation is the most useful single check.
- **Pressure transduction** of the needle, a short cannula or the catheter: a venous waveform of a few mmHg rather than an arterial trace. Even a simple column of fluid in sterile tubing held vertically will rise and pulse to arterial pressure but fall to a low level with respiratory swing in a vein.
- **Blood gas comparison** with an arterial sample: venous blood has a lower PO2 and saturation, though the difference is narrow in shock or on high oxygen.
- **Contrast-enhanced ultrasound (bubble test)**: agitated saline injected through the catheter appears in the right atrium within about 2 seconds on a subcostal cardiac view, confirming venous placement and a central tip.

If arterial placement is suspected after the dilator or catheter has entered the vessel, **do not remove it**. This is discussed under complications.`,
        },
        {
          title: `The post-insertion chest radiograph`,
          content: `For jugular and subclavian lines, a chest radiograph is the traditional check. Read it systematically:

1. Identify the catheter from skin entry to tip, and confirm it follows a venous course (down the right of the mediastinum into the SVC for right-sided lines; across the mediastinum from the left).
2. Locate the tip relative to the carina and the right heart border; the target is the lower SVC or cavoatrial junction.
3. Check for pneumothorax on both sides, including an apical lucency, a visible pleural line and, on a supine film, a deep sulcus sign.
4. Look for haemothorax or widening of the mediastinum.
5. Look for a retained guidewire, kinking, or a catheter passing up into the neck or across into the opposite brachiocephalic vein.

Malposition is commoner with left-sided and subclavian lines. A catheter that has turned up into the IJV, across into the opposite subclavian vein, or into the azygos vein (seen end-on as a small curl over the right main bronchus) should be repositioned or replaced. A catheter tip that lies outside the expected course of the veins, especially one projecting over the aortic knuckle, suggests arterial placement and needs investigation before use.

Increasingly, ECG tip confirmation (using the catheter as an intracavitary electrode, where the P wave becomes maximal at the cavoatrial junction) and ultrasound bubble tests replace the routine radiograph, particularly for PICCs. A chest radiograph is still needed to exclude pneumothorax after a difficult or multiple-pass insertion, or if the patient becomes breathless.`,
        },
      ],
    },
    {
      title: `Central Venous Pressure and Other Uses`,
      content: `The CVP is the pressure in the great veins at the entrance to the right atrium. It reflects the interaction of venous return, right ventricular function, intrathoracic pressure and venous tone. It is a pressure, not a volume, and on its own it is a poor predictor of whether a patient will respond to fluid.`,
      subsections: [
        {
          title: `Measuring the CVP`,
          content: `Measurement requires a catheter tip in the SVC or right atrium, a pressure transducer zeroed to atmosphere and levelled to the phlebostatic axis (fourth intercostal space in the mid-axillary line, approximating the right atrium), and reading at end-expiration, when intrathoracic pressure is closest to atmospheric in both spontaneously breathing and ventilated patients. A normal CVP in a spontaneously breathing supine patient is about 2–8 mmHg (roughly 3–10 cmH2O; 1 mmHg is about 1.36 cmH2O). A water manometer, still used in many Nigerian wards, gives a reading in cmH2O; level its zero to the same axis.

**Causes of a raised CVP** include fluid overload, right ventricular failure, pulmonary embolism, pulmonary hypertension, tricuspid regurgitation, cardiac tamponade, tension pneumothorax, positive pressure ventilation with high PEEP, and SVC obstruction. **A low CVP** suggests hypovolaemia or vasodilatation.`,
        },
        {
          title: `The CVP waveform`,
          content: `| Component | Cardiac event | Abnormality |
|---|---|---|
| a wave | Atrial contraction | Absent in atrial fibrillation; large in tricuspid stenosis or pulmonary hypertension; cannon a waves when the atrium contracts against a closed tricuspid valve (complete heart block, junctional rhythm) |
| c wave | Bulging of tricuspid valve in early systole | Usually small |
| x descent | Atrial relaxation | Lost in tricuspid regurgitation |
| v wave | Atrial filling against the closed tricuspid valve | Large in tricuspid regurgitation |
| y descent | Tricuspid valve opens, atrium empties | Steep in constrictive pericarditis; blunted in tamponade |`,
        },
        {
          title: `Using the CVP sensibly`,
          content: `Trends matter more than single values. A rise in CVP of more than a few mmHg after a modest fluid challenge, without improvement in blood pressure, urine output or perfusion, suggests the patient is not fluid-responsive. Dynamic measures, such as the response of stroke volume or blood pressure to passive leg raising or a fluid bolus, predict fluid responsiveness better than a static CVP, and modern sepsis guidelines no longer target a specific CVP value. In a surgical patient, interpret the CVP alongside the clinical picture: capillary refill, mental state, urine output, lactate, heart rate and blood pressure.

**Central venous oxygen saturation (ScvO2)** sampled from the SVC reflects the balance of oxygen delivery and consumption; a low value (below about 70%) suggests inadequate delivery, as in hypovolaemia, anaemia or low cardiac output. Other uses of the central line include passage of transvenous pacing wires and pulmonary artery catheters through an introducer sheath, and aspiration of air from the right heart in neurosurgical patients at risk of venous air embolism.`,
        },
      ],
    },
    {
      title: `Mechanical Complications of Insertion`,
      content: `Immediate complications are mainly mechanical. They are reduced by ultrasound, a limited number of passes, correct positioning, and an operator who stops when things are not going well. The site influences the profile of risk.

| Complication | IJV | Subclavian | Femoral |
|---|---|---|---|
| Arterial puncture | Carotid; compressible | Subclavian; non-compressible | Femoral; compressible |
| Pneumothorax | Low (higher with low puncture) | Highest | None |
| Infection | Intermediate | Lowest | Highest in obese adults |
| Thrombosis | Intermediate | Lowest symptomatic | Highest |
| Ease in coagulopathy | Good with ultrasound | Avoid | Good |
| Patient comfort | Fair | Best | Poor; limits mobility |

These comparisons are supported by trials such as Parienti and colleagues (2015), which found fewer bloodstream infections and symptomatic deep vein thromboses with subclavian lines but more pneumothoraces, a trade-off the operator must weigh for each patient.`,
      subsections: [
        {
          title: `Arterial puncture and arterial cannulation`,
          content: `Puncture of an artery with the seeker or introducer needle is usually harmless if recognised: withdraw the needle and apply firm pressure for at least 5 minutes (longer in coagulopathy), then try again at another site or after checking the anatomy. Avoid compressing both carotids.

Cannulation of an artery with the dilator or catheter is a different matter and can cause haemorrhage, haemothorax, false aneurysm, arteriovenous fistula, arterial dissection and, in the neck, stroke. **Leave the dilator or catheter in place**, do not use it, transduce it to confirm arterial pressure, and call the vascular surgeon or interventional radiologist. Removal and pressure is generally acceptable only for small-bore devices in compressible arteries; larger devices, particularly at the subclavian artery or carotid, are removed under controlled conditions with endovascular closure, stent graft or open repair available. Neurological examination is required after carotid injury.`,
        },
        {
          title: `Pneumothorax and haemothorax`,
          content: `Pneumothorax is most frequent after subclavian puncture and after low or multiple jugular passes. It may be immediate or develop over hours, and positive pressure ventilation can convert a small pneumothorax into a tension pneumothorax. Suspect it if the patient becomes breathless, hypoxic or hypotensive, if airway pressures rise in a ventilated patient, or if air is aspirated into the syringe during puncture. Lung ultrasound (loss of lung sliding, presence of a lung point) is rapid and sensitive.

Management follows standard principles: a small stable pneumothorax in a spontaneously breathing patient may be observed or aspirated; a ventilated patient, a large or symptomatic pneumothorax, or any tension pneumothorax needs immediate decompression followed by a chest drain. Haemothorax after injury to the subclavian vessels or erosion of the vein wall by a catheter needs a chest drain and, if bleeding continues, surgical or endovascular control.

A catheter tip that has perforated or eroded through the vein wall, usually a stiff or left-sided catheter abutting the SVC wall, can deliver the infusion into the pleura or mediastinum (infusothorax or hydromediastinum). Suspect it when a new pleural effusion or widened mediastinum appears in a patient receiving infusions, or when blood can no longer be aspirated from the line. Stop the infusions at once, do not use the catheter, aspirate or drain the pleural fluid (whose glucose or lipid content may match the infusate), and remove the catheter under controlled conditions.`,
        },
        {
          title: `Venous air embolism`,
          content: `Air enters the venous system whenever venous pressure is below atmospheric pressure and the circuit is open, for example when a hub is left uncapped during inspiration with the patient sitting up, during insertion, or during removal of a line. Around 100–300 mL of air entering rapidly can be fatal in adults; much smaller volumes can cause stroke if the patient has a patent foramen ovale (paradoxical embolism).

Clinical features are sudden breathlessness, cough, chest pain, hypotension, a fall in end-tidal CO2 in a ventilated patient, cardiac arrest, and sometimes a "mill-wheel" murmur over the precordium; neurological deficits suggest arterial embolism.

**Management**:
- Stop further air entry: clamp or occlude the catheter, cover an open site with an occlusive dressing.
- Place the patient in the left lateral decubitus and head-down position (Durant's manoeuvre), which traps air in the right atrium away from the right ventricular outflow tract.
- Give 100% oxygen, which hastens absorption of nitrogen from the bubble.
- Aspirate air through the CVC if its tip lies in the right atrium.
- Support the circulation; start cardiopulmonary resuscitation if needed (supine for effective compressions).
- Consider hyperbaric oxygen for cerebral arterial air embolism, where available.

Prevention is simple: head-down position for insertion and removal of upper body lines, occlusion of the needle hub, closed connectors, and Luer-lock fittings that cannot disconnect.`,
        },
        {
          title: `Arrhythmia, guidewire problems and other injuries`,
          content: `A guidewire or catheter in the right atrium or ventricle commonly causes ectopic beats and occasionally sustained tachyarrhythmia; withdraw the wire and the rhythm usually settles. Complete heart block can be precipitated in a patient with pre-existing left bundle branch block.

A **lost or retained guidewire** is a "never event" in many health systems and results from letting go of the wire while the catheter is advanced. The rule is simple: one hand always holds the wire, and the wire is counted back at the end. If a wire is lost into the circulation, do not attempt to retrieve it blindly; get a chest radiograph and refer to interventional radiology for snare retrieval. Kinked or knotted wires and catheters should never be pulled against resistance.

**Other injuries** include thoracic duct injury and chylothorax (left-sided lines), brachial plexus, phrenic, vagus and recurrent laryngeal nerve injury, Horner's syndrome from stellate ganglion injury, tracheal puncture, and cardiac perforation with tamponade, which presents with hypotension, raised CVP and a pericardial effusion on ultrasound and requires pericardiocentesis and surgical help.`,
        },
      ],
    },
    {
      title: `Infection: Prevention, Diagnosis and Treatment`,
      content: `Infection is the most important late complication of central lines. Organisms reach the catheter by two main routes: extraluminal migration of skin flora along the outside of the catheter from the insertion site, which predominates in the first week or two, and intraluminal contamination of the hub and connectors by staff hands, which predominates in long-term lines. Less commonly, the catheter is seeded from a distant focus or by contaminated infusate. The organisms are, in order of frequency in most series, coagulase-negative staphylococci, Staphylococcus aureus, enterococci, Gram-negative bacilli (Klebsiella, Pseudomonas, Acinetobacter, Escherichia coli) and Candida. In many Nigerian and West African ICUs, Gram-negative and multidrug-resistant organisms are prominent, and local antibiograms should guide empirical therapy.`,
      subsections: [
        {
          title: `Definitions`,
          content: `| Term | Definition |
|---|---|
| Colonisation | Significant growth from the catheter tip or segment without bloodstream infection |
| Exit-site infection | Erythema, tenderness or pus within about 2 cm of the exit site |
| Tunnel infection | Tenderness, erythema or induration more than 2 cm from the exit site along the tunnel of a tunnelled line |
| Pocket infection | Infected fluid in the subcutaneous pocket of a port |
| CLABSI | Surveillance definition: laboratory-confirmed bloodstream infection in a patient with a central line in place for more than 2 days, not related to infection at another site |
| CRBSI | Clinical definition: bacteraemia or fungaemia with microbiological evidence that the catheter is the source |

The microbiological confirmation of CRBSI (IDSA 2009) requires the same organism from a peripheral blood culture and either the catheter tip (semi-quantitative roll-plate culture of at least 15 colony-forming units), or paired blood cultures in which the catheter sample grows the organism at least 2 hours before the peripheral sample (differential time to positivity), or a quantitative catheter culture at least three times the peripheral count.`,
        },
        {
          title: `Prevention after insertion`,
          content: `The insertion bundle has already been described. The maintenance bundle is equally important:

- Hand hygiene and clean gloves before touching any part of the line.
- **Scrub the hub**: clean needle-free connectors and hubs with chlorhexidine–alcohol or 70% alcohol for about 15 seconds and let them dry before every access.
- Use a transparent semipermeable dressing and change it every 7 days, or a gauze dressing every 2 days, and sooner if it is damp, loose or soiled. Chlorhexidine-impregnated dressings or sponges reduce infection in ICU patients and are recommended in several guidelines.
- Inspect the site at least daily and record it.
- Change administration sets for most continuous infusions no more often than every 4 days but at least every 7 days; within 24 hours for lipid-containing PN; every 6–12 hours for propofol (follow the manufacturer); and blood giving sets at least every 12 hours in UK practice (within 24 hours in CDC guidance), according to local transfusion policy.
- Minimise the number of accesses, sample blood through the line only when necessary, and keep the PN lumen dedicated.
- Do not replace catheters routinely at fixed intervals; replace them only on clinical indication.
- Review the need for the line every day on the ward round and remove it as soon as it is not needed.
- Educate staff, audit infection rates and feed them back to the team.`,
        },
        {
          title: `Diagnosis of suspected line infection`,
          content: `Suspect a line infection in any patient with a central line who develops fever, rigors (especially when the line is flushed), unexplained hypotension, a new rise in inflammatory markers, glucose instability, or inflammation or pus at the exit site, when no other source is evident. Note that many patients with CRBSI have a normal-looking exit site.

Take blood cultures before starting antibiotics: one set from a peripheral vein and one from the catheter (from each lumen if possible), labelled and sent at the same time so that the differential time to positivity can be used. If the catheter is removed, send the distal 5 cm of the tip for semi-quantitative culture, cut with sterile scissors after cleaning the skin. Do not send tips routinely from catheters removed without suspicion of infection. Swab any exit-site pus. Echocardiography is needed in S. aureus bacteraemia and in persistent bacteraemia despite removal, to exclude endocarditis; transoesophageal echocardiography is more sensitive where available.`,
        },
        {
          title: `Management of line infection`,
          content: `Start empirical intravenous antibiotics after cultures in a septic patient, covering Gram-positive organisms (vancomycin where methicillin-resistant S. aureus is prevalent) plus Gram-negative cover chosen from local resistance data in severely ill, neutropenic or femoral-line patients; add antifungal therapy if Candida is suspected (for example in patients on PN or broad-spectrum antibiotics, or with femoral lines). Narrow the regimen when cultures return.

**Remove the catheter** when there is:
- severe sepsis or septic shock;
- S. aureus, Pseudomonas aeruginosa, Candida or other fungi, or multidrug-resistant organisms;
- tunnel infection or port pocket infection;
- suppurative thrombophlebitis, endocarditis or osteomyelitis;
- bacteraemia persisting more than 72 hours despite appropriate antibiotics;
- any short-term non-tunnelled catheter with confirmed CRBSI, which in practice should almost always be removed.

Do not exchange an infected catheter over a guidewire; insert a new catheter at a new site once blood cultures are negative if possible. Salvage of a tunnelled line or port may be attempted for uncomplicated infection with coagulase-negative staphylococci or some Gram-negative organisms, using systemic antibiotics with antibiotic lock therapy, because these devices are hard to replace.

Typical durations from the IDSA guidance are about 5–7 days for coagulase-negative staphylococci after removal, at least 14 days for uncomplicated S. aureus bacteraemia after removal with negative repeat cultures and no endocarditis, 4–6 weeks for complicated S. aureus infection or endocarditis, 7–14 days for Gram-negative bacilli, and 14 days after the first negative blood culture for candidaemia. Guidelines differ in detail and are updated; follow local microbiology advice.`,
        },
      ],
    },
    {
      title: `Thrombosis, Occlusion and Daily Line Care`,
      content: `Every catheter is coated within hours by a sleeve of fibrin. In some patients this progresses to occlusion of the catheter or to mural thrombosis of the vein. Catheter-related thrombosis is commoner with large catheters relative to vein size, many lumens, malpositioned tips, femoral and PICC lines, cancer, infection, and repeated insertion.`,
      subsections: [
        {
          title: `Catheter-related venous thrombosis`,
          content: `Many thromboses are asymptomatic. Symptomatic upper limb thrombosis presents with arm or neck swelling, pain, dilated superficial veins over the chest wall, and catheter dysfunction; femoral line thrombosis presents as a swollen leg. Duplex ultrasound confirms the diagnosis. Pulmonary embolism can occur.

Management is anticoagulation for at least 3 months, and for as long as the catheter remains, in the absence of contraindications. A catheter that is still needed, correctly positioned and working may be left in place under anticoagulation; one that is no longer needed, infected or malfunctioning should be removed, usually after a few days of anticoagulation to reduce the risk of embolism. Routine pharmacological prophylaxis specifically for line thrombosis is not recommended for most patients, although general venous thromboembolism prophylaxis for surgical patients should continue.

**Septic thrombophlebitis** combines thrombosis and persistent bacteraemia; it needs catheter removal, prolonged antibiotics and anticoagulation, and rarely surgical excision of the vein.`,
        },
        {
          title: `Occlusion and malfunction`,
          content: `A line that will not flush or aspirate may be occluded by thrombus, drug precipitate or lipid, or malfunction mechanically from kinking, a tight suture, a clamp, a malpositioned tip or "pinch-off" of a subclavian catheter between the clavicle and the first rib.

Approach it systematically: check the clamps, the dressing and the sutures; ask the patient to change position, raise the arm or cough; obtain a chest radiograph to check tip position and look for pinch-off. Never force a flush with a small syringe, which generates high pressure and can rupture the catheter; use a 10 mL syringe or larger. Thrombotic occlusion of a long-term line can be treated by instilling a thrombolytic such as alteplase according to the manufacturer's dosing and local protocol, left to dwell before aspiration. Precipitates may respond to specific agents (for example dilute hydrochloric acid for drug precipitates or ethanol for lipid) under specialist guidance. Pinch-off requires removal because the catheter can fracture and embolise.`,
        },
        {
          title: `Flushing and locking`,
          content: `Flush every lumen with 0.9% saline using a pulsatile (push–pause) technique before and after each drug, after blood sampling, and at regular intervals for lumens not in use; 10 mL is the usual adult volume, and a 10 mL or larger syringe keeps the pressure low. Clamp the lumen at the end of the flush, following the connector manufacturer's instructions, to limit reflux of blood into the tip.

For most short-term CVCs and PICCs, saline locking is as effective as heparin and avoids the risks of heparin. Where heparin locks are used for long-term lines, low concentrations are typical (often 10–100 units/mL, by local protocol). Dialysis catheters are different: they are commonly locked with concentrated heparin (for example 1,000–5,000 units/mL) or citrate, filled to the exact volume printed on each lumen, and the lock must always be aspirated and discarded before the line is used. Flushing a dialysis lock into the patient can cause dangerous anticoagulation. Label dialysis catheters clearly, and do not use them for routine infusions or sampling except in an emergency and by staff who know how to handle the lock.`,
        },
        {
          title: `Daily review on the surgical ward`,
          content: `Make the central line part of every ward round:

- Is the line still needed today, and for what?
- Is the exit site clean, dry and free from erythema, tenderness and pus?
- Is the dressing intact and dated? When was it last changed?
- Is every lumen working, and is the PN lumen dedicated?
- How many days has it been in, and is that documented?
- Is the patient febrile or are the inflammatory markers rising without another explanation?
- Are the connectors capped, and are the giving sets in date?

A daily line-care chart at the bedside, completed by nurses and checked by doctors, is inexpensive and effective. In many hospitals, including ours, lines are inserted in theatre or ICU and then "forgotten" on the ward, where the infection risk rises. The house officer is the person best placed to prevent this.`,
        },
        {
          title: `Removal of a central line`,
          content: `1. Check the indication for removal, the coagulation status and whether a tip culture is required.
2. Position the patient flat or head-down for upper body lines (supine for femoral lines).
3. Stop infusions, remove the dressing and sutures with aseptic technique.
4. Ask the patient to perform a Valsalva manoeuvre, or to breathe out steadily or hum, while the catheter is withdrawn, so that intrathoracic pressure is not negative; in a ventilated patient remove during the inspiratory phase, when intrathoracic pressure is positive.
5. Withdraw the catheter smoothly, never against resistance, and check that it is intact.
6. Apply firm pressure for at least 5 minutes, then an occlusive airtight dressing left for about 24 hours, because the subcutaneous track can admit air.
7. Keep the patient lying down for about 30 minutes, then document the removal and the condition of the catheter.

Tunnelled cuffed catheters cannot simply be pulled: the cuff must be freed by dissection under local anaesthesia, and ports are removed surgically.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Children, pregnant women, the elderly and patients with coagulopathy, obesity or kidney disease each change the choice of site, device and technique.`,
      subsections: [
        {
          title: `Neonates and children`,
          content: `Children have small, mobile, superficial veins, a proportionally shorter neck and a higher pleural dome, and they need sedation or general anaesthesia for most insertions. Ultrasound guidance is strongly recommended. The femoral and internal jugular veins are the commonest sites in infants; the brachiocephalic vein approached from above the clavicle under ultrasound is used in specialised centres. Catheters are smaller (roughly 3–5 Fr for infants and young children) and shorter, and depth must be calculated or confirmed carefully; formulae based on height or weight exist but tip position should always be confirmed.

In **neonates**, the umbilical vein can be cannulated in the first days of life; the tip of an umbilical venous catheter should lie at the junction of the IVC and right atrium, above the liver, because a tip in the portal system can cause hepatic necrosis or portal vein thrombosis when hypertonic fluids are given. PICCs inserted through peripheral veins are widely used for neonatal parenteral nutrition.

In emergencies, the **intraosseous route** (proximal tibia, distal femur or, in older children, the humeral head) is faster and safer than central access, and any drug or fluid can be given through it. Fluid volumes, drug doses and line flushes must be calculated by weight, and the volume of heparinised or saline flushes counted in the fluid balance of small infants.`,
        },
        {
          title: `Pregnancy`,
          content: `Central access in pregnancy is most often needed for severe pre-eclampsia with pulmonary oedema, major obstetric haemorrhage, sepsis or cardiac disease. The physiological increase in blood volume, the risk of aortocaval compression and the hypercoagulable state matter. Avoid the fully supine position after about 20 weeks' gestation: use a left lateral tilt or a wedge under the right hip. A head-down tilt may be poorly tolerated because of the gravid uterus pressing on the diaphragm. The right IJV under ultrasound is usually preferred; femoral access is technically harder in late pregnancy and carries higher thrombosis risk in a hypercoagulable patient. In major obstetric haemorrhage, large-bore peripheral access and early blood products remain more important than a central line. The fetal radiation dose from a single chest radiograph is negligible, and the film should not be withheld if it is needed.`,
        },
        {
          title: `The elderly and frail`,
          content: `Older patients have thin, fragile veins, lax tissues that make veins roll, more atherosclerosis (which increases the consequences of carotid injury), more frequent anticoagulant and antiplatelet therapy, and less physiological reserve to survive a pneumothorax or haemorrhage. Kyphosis and cervical spondylosis limit positioning. Confusion may lead to accidental dislodgement, so secure lines carefully and choose sites the patient is less likely to pull. Always consider whether a peripheral or midline catheter would meet the need, and be clear about the goals of care before invasive procedures in the very frail.`,
        },
        {
          title: `Coagulopathy, obesity and kidney disease`,
          content: `In **coagulopathy**, choose a compressible site under ultrasound (IJV or femoral), use a single pass by an experienced operator, and avoid the subclavian vein. Correct severe abnormalities where time allows, according to local haematology thresholds, but do not delay an essential line in a stable patient with an isolated mild INR elevation.

In **obesity**, landmarks are lost and the femoral site becomes moist, bacterially heavily colonised and difficult to dress, with higher infection rates; ultrasound-guided IJV or axillary access is preferred. Longer needles may be needed.

In **chronic kidney disease**, vein preservation is a principle that surgeons must respect: every subclavian line or PICC risks a central venous stenosis that may make a future arteriovenous fistula impossible. Use the right IJV for temporary dialysis catheters, avoid the subclavian route, avoid PICCs and cannulation of the forearm veins of the non-dominant arm where possible, and refer early for permanent access so that patients are not dialysed through temporary catheters for months.`,
        },
      ],
    },
    {
      title: `Practice in a Resource-Limited Setting`,
      content: `The principles do not change when resources are short, but the way they are applied must. The aim is the same outcome with fewer resources: fewer lines inserted, lines inserted more safely, and lines cared for better.`,
      subsections: [
        {
          title: `Reducing the number of lines`,
          content: `The cheapest and safest line is the one avoided. Before every insertion ask whether:

- the drug can be given peripherally (many antibiotics, dilute potassium, and short courses of low-dose vasopressors through a large, well-observed peripheral cannula in a proximal vein while central access is arranged);
- a peripheral parenteral nutrition formulation of lower osmolarity would bridge a short gap;
- an ultrasound-guided peripheral cannula or midline would solve difficult access;
- an intraosseous needle would serve in an emergency;
- the patient could be fed enterally instead, which is cheaper, safer and physiologically better than PN in most surgical patients with a working gut.`,
        },
        {
          title: `Making insertion safer without ideal equipment`,
          content: `- Train every resident in point-of-care ultrasound; a portable machine shared between ICU, theatre and the emergency department pays for itself in avoided complications.
- When ultrasound is unavailable, use the femoral vein or central IJV approach with a seeker needle, and avoid the subclavian vein unless the operator is experienced.
- Insist on full barrier precautions even if this means waiting for a sterile gown pack; a line inserted in haste on an open ward with a small drape is a line that will become infected.
- Use povidone-iodine or alcohol if chlorhexidine is unavailable, and allow it to dry.
- Use single-lumen or double-lumen catheters when that is all the patient needs; they are often cheaper as well as safer.
- Where no transducer is available, use a water manometer for CVP and a sterile column of fluid to distinguish venous from arterial placement.
- Where radiography is delayed, use lung ultrasound to exclude pneumothorax and a bubble test to confirm a central venous tip.`,
        },
        {
          title: `Venous cutdown and other alternatives`,
          content: `**Venous cutdown** remains a valuable skill in hospitals without ultrasound, in children and in profound shock. The long saphenous vein at the ankle lies about 1–2 cm anterior and superior to the medial malleolus; through a small transverse incision it is mobilised, tied distally, opened and cannulated with a large cannula or a fine feeding tube, which is then secured. Cutdown at the antecubital fossa (basilic or median cubital vein) can be used to thread a long catheter centrally. Cutdown lines are associated with higher infection and phlebitis rates and should be replaced as soon as practical.

For long-term access in patients with cancer or intestinal failure, the cost of a port or tunnelled catheter must be weighed against repeated short-term lines, each with its own insertion risk and infection risk. A surgically inserted tunnelled line placed through the cephalic vein by cutdown in the deltopectoral groove, or through the IJV, is a practical option where interventional radiology is unavailable.`,
        },
        {
          title: `Documentation, audit and teamwork`,
          content: `Record every insertion in the notes and on a bedside line chart: indication, operator and supervisor, date and time, site and side, device and lumens, length at the skin, use of ultrasound, number of passes, complications, method of tip confirmation and the plan for review. Count every guidewire. Audit infection and complication rates by unit and feed them back; a regular, simple audit run by residents and nurses together can change practice more than any lecture.

Families in our setting often pay directly for catheters, dressings and antibiotics. Explain why each item is needed and why the line will be removed as soon as possible. A line removed early saves money, prevents infection, and frees the patient to mobilise and go home.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A central venous catheter is defined by the position of its tip in a great vein of the thorax or abdomen, not by where it enters the skin.`,
    `Every line needs a written indication, reviewed daily; the safest central line is the one that is not inserted.`,
    `Choose the device by drug and duration: non-tunnelled CVC for days, PICC or tunnelled line for weeks to months, port for intermittent long-term therapy.`,
    `Real-time ultrasound guidance increases first-pass success and reduces arterial puncture and other mechanical complications, especially for the internal jugular vein.`,
    `Confirm that the guidewire lies in the vein before dilating; never let go of the guidewire, and count it back at the end.`,
    `If the dilator or catheter has entered an artery, leave it in place, transduce it, and call vascular surgery or interventional radiology.`,
    `The target tip position for upper body lines is the lower SVC or cavoatrial junction; the carina is a useful radiological landmark.`,
    `Subclavian lines have the lowest infection and symptomatic thrombosis rates but the highest pneumothorax risk and a non-compressible artery; avoid them in coagulopathy and kidney disease.`,
    `Venous air embolism is prevented by head-down positioning and hub occlusion and is treated by occlusion, left lateral head-down positioning, 100% oxygen and aspiration.`,
    `Insertion and maintenance bundles (hand hygiene, maximal barriers, chlorhexidine–alcohol, site choice, hub scrubbing, daily review and prompt removal) prevent most line infections.`,
    `Remove the catheter in CRBSI with severe sepsis, S. aureus, Pseudomonas, Candida, tunnel or pocket infection, or persistent bacteraemia; never exchange an infected line over a guidewire.`,
    `The CVP is a pressure, not a volume, and is a poor predictor of fluid responsiveness; interpret trends with the whole clinical picture.`,
    `Remove upper body lines with the patient flat or head-down and apply an occlusive dressing to the site to prevent air embolism.`,
  ],

  examTips: [
    `In anatomy vivas on the internal jugular vein, describe its course in the carotid sheath, its relations to the carotid artery and vagus, the triangle between the heads of sternocleidomastoid, and why the right side is preferred.`,
    `When asked to compare insertion sites, structure the answer around arterial puncture, pneumothorax, infection, thrombosis, compressibility and comfort; a table drawn quickly scores well.`,
    `For the management of air embolism, examiners expect the sequence: stop entry, left lateral head-down position, 100% oxygen, aspirate through the catheter, support the circulation.`,
    `Know the IDSA definition of CRBSI, including differential time to positivity of at least 2 hours and a tip culture of at least 15 colony-forming units, and the indications for catheter removal.`,
    `If shown a chest radiograph after line insertion, state the side and route of the catheter, the tip position relative to the carina, and then actively look for pneumothorax before discussing anything else.`,
    `Be ready to explain why a triple-lumen CVC is a poor resuscitation line using Poiseuille's law.`,
  ],

  clinicalPearls: [
    `Scan the vein before you open the pack: a thrombosed or tiny vein found after scrubbing wastes a kit the family has paid for.`,
    `Dark, non-pulsatile blood does not prove venous placement in a shocked, hypoxic patient; transduce or follow the wire with ultrasound.`,
    `If a jugular attempt fails, get a chest radiograph before trying the other side; bilateral pneumothorax kills.`,
    `A patient who becomes acutely breathless and hypotensive while a line is being removed sitting up has air embolism until proved otherwise.`,
    `Rigors immediately after a line is flushed strongly suggest catheter infection, even when the exit site looks clean.`,
    `In a patient with kidney disease, every subclavian line or PICC may cost a future fistula; protect the veins.`,
    `Run vasopressors through a dedicated lumen and never flush it; a bolus of noradrenaline can cause a hypertensive crisis and arrhythmia.`,
    `A catheter curl seen end-on over the right main bronchus suggests the tip has entered the azygos vein.`,
  ],

  commonMistakes: [
    `Inserting a central line to resuscitate a bleeding patient when two large-bore peripheral cannulae would be faster and deliver fluid more quickly.`,
    `Letting go of the guidewire while threading the catheter, or failing to count the wire back at the end.`,
    `Removing a dilator or large catheter from the carotid or subclavian artery at the bedside and attempting to compress it.`,
    `Using a line before the tip position and the absence of pneumothorax have been confirmed.`,
    `Exchanging an infected catheter over a guidewire, or leaving a non-tunnelled line in place in confirmed S. aureus or Candida bacteraemia.`,
    `Removing a jugular or subclavian line with the patient sitting up and covering the site with a simple gauze dressing.`,
    `Forgetting the line on the ward: no daily review, no dated dressing, and a catheter left in long after its indication has gone.`,
    `Treating a single CVP value as a measure of volume status and giving or withholding fluid on that basis alone.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `American Society of Anesthesiologists Task Force on Central Venous Access. Practice guidelines for central venous access 2020: an updated report. Anesthesiology. 2020;132(1):8–43.`,
    `Bodenham A, Babu S, Bennett J, et al. Association of Anaesthetists of Great Britain and Ireland: Safe vascular access 2016. Anaesthesia. 2016;71(5):573–585.`,
    `Lamperti M, Bodenham AR, Pittiruti M, et al. International evidence-based recommendations on ultrasound-guided vascular access. Intensive Care Med. 2012;38(7):1105–1117.`,
    `National Institute for Clinical Excellence. Guidance on the use of ultrasound locating devices for placing central venous catheters. Technology Appraisal Guidance 49. London: NICE; 2002.`,
    `O'Grady NP, Alexander M, Burns LA, et al. Guidelines for the prevention of intravascular catheter-related infections. Clin Infect Dis. 2011;52(9):e162–e193.`,
    `Mermel LA, Allon M, Bouza E, et al. Clinical practice guidelines for the diagnosis and management of intravascular catheter-related infection: 2009 update by the Infectious Diseases Society of America. Clin Infect Dis. 2009;49(1):1–45.`,
    `Pronovost P, Needham D, Berenholtz S, et al. An intervention to decrease catheter-related bloodstream infections in the ICU. N Engl J Med. 2006;355(26):2725–2732.`,
    `Parienti JJ, Mongardon N, Mégarbane B, et al. Intravascular complications of central venous catheterization by insertion site. N Engl J Med. 2015;373(13):1220–1229.`,
    `Chopra V, Flanders SA, Saint S, et al. The Michigan Appropriateness Guide for Intravenous Catheters (MAGIC): results from a multispecialty panel using the RAND/UCLA appropriateness method. Ann Intern Med. 2015;163(6 Suppl):S1–S40.`,
    `McGee DC, Gould MK. Preventing complications of central venous catheterization. N Engl J Med. 2003;348(12):1123–1133.`,
    `Standring S, editor. Gray's Anatomy: The Anatomical Basis of Clinical Practice. 42nd ed. Elsevier; 2020.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old man is brought in after a road traffic crash with a pulse of 130/min, blood pressure 78/40 mmHg and a distended abdomen. The house officer proposes inserting a triple-lumen central venous catheter to "give fluids fast". What is the most appropriate immediate vascular access?`,
      options: [
        `A 7 Fr triple-lumen catheter in the right internal jugular vein`,
        `A single 22 G cannula in the dorsum of the hand`,
        `Two 14 G or 16 G peripheral cannulae in the antecubital fossae`,
        `A PICC in the basilic vein under ultrasound`,
        `A tunnelled cuffed catheter placed in theatre`,
      ],
      correctAnswer: 2,
      explanation: `By Poiseuille's law, flow depends on the fourth power of the radius and inversely on length, so short, wide peripheral cannulae deliver fluid far faster than the long, narrow lumens of a triple-lumen CVC, and they are quicker and safer to insert in a shocked patient. A 22 G cannula is far too small. A PICC is long and narrow and is not an emergency device. A tunnelled line is for long-term use. If central access is needed for transfusion, a large-bore introducer sheath is the device of choice.`,
    },
    {
      id: 'q2',
      question: `During ultrasound-guided right internal jugular cannulation, the needle returns blood and the guidewire passes easily. Before dilating, which single step most reliably prevents dilatation of the carotid artery?`,
      options: [
        `Viewing the guidewire within the vein in long axis on ultrasound`,
        `Checking that the aspirated blood is dark red`,
        `Confirming that the blood does not spurt from the needle hub`,
        `Asking the patient whether the puncture was painful`,
        `Feeling for the carotid pulse medial to the needle`,
      ],
      correctAnswer: 0,
      explanation: `Seeing the wire inside the vein, followed along its length in long axis, is the most reliable bedside check before the dilator is passed and is recommended by vascular access guidelines. Blood colour and the absence of pulsatile flow are unreliable in shocked or hypoxic patients, or when the needle tip lies partly in a vessel wall. Pain tells you nothing about the vessel entered. Palpating the carotid confirms the landmark but not where the wire lies.`,
    },
    {
      id: 'q3',
      question: `After an ultrasound-guided left subclavian line in a ventilated ICU patient, the chest radiograph shows the catheter crossing the mediastinum with its tip projected over the aortic knuckle, and the transduced waveform from the catheter shows a pressure of 110/60 mmHg. What is the most appropriate next step?`,
      options: [
        `Remove the catheter and press firmly above the clavicle for 10 minutes`,
        `Use the catheter for noradrenaline since it is already secured`,
        `Withdraw the catheter 5 cm and repeat the chest radiograph`,
        `Leave the catheter in place, do not use it, and call vascular surgery or interventional radiology`,
        `Insert a chest drain on the left side prophylactically`,
      ],
      correctAnswer: 3,
      explanation: `The position and arterial waveform confirm cannulation of the subclavian artery with a large device. The subclavian artery is not compressible, so pulling the catheter risks major haemorrhage and haemothorax; it should be left in place and removed under controlled conditions with endovascular or open repair available. Withdrawing it partially or pressing above the clavicle has the same problem. Infusing vasoactive drugs into an artery can cause ischaemia. A prophylactic chest drain does not address the injury.`,
    },
    {
      id: 'q4',
      question: `A 60-year-old woman with chronic kidney disease stage 4 needs two weeks of intravenous antibiotics for a diabetic foot infection after debridement. Her peripheral veins are poor. Which access device is most appropriate?`,
      options: [
        `A PICC in the right basilic vein`,
        `A non-tunnelled catheter in the right internal jugular vein`,
        `A non-tunnelled catheter in the left subclavian vein`,
        `Repeated cannulation of the forearm veins of the non-dominant arm`,
        `A totally implanted port in the right chest`,
      ],
      correctAnswer: 1,
      explanation: `In chronic kidney disease the arm and subclavian veins must be preserved for a future arteriovenous fistula. PICCs and subclavian lines carry a risk of central venous stenosis and thrombosis that may make fistula creation impossible, and repeated forearm cannulation destroys the veins needed. A right internal jugular line avoids the arm veins and is suitable for a two-week course. A port is excessive for this duration and is still an upper body device placed through central veins.`,
    },
    {
      id: 'q5',
      question: `A 35-year-old woman is having her right internal jugular catheter removed on the ward while sitting up in bed. Immediately after the catheter is pulled she becomes breathless, coughs, and her blood pressure falls to 70/40 mmHg. Which position should she be placed in at once?`,
      options: [
        `Sitting upright to ease breathing`,
        `Supine with the legs elevated`,
        `Right lateral decubitus with the head up`,
        `Prone with the head turned to the left`,
        `Left lateral decubitus with the head down`,
      ],
      correctAnswer: 4,
      explanation: `The timing and features suggest venous air embolism, which is favoured by removing an upper body line with the patient sitting up. After occluding the site, the left lateral head-down position (Durant's manoeuvre) keeps air in the right atrium away from the right ventricular outflow tract. She should also receive 100% oxygen. Sitting upright worsens air entry and cerebral embolism risk. Right lateral positioning directs air towards the outflow tract. Supine leg elevation and prone positions do not trap the air.`,
    },
    {
      id: 'q6',
      question: `A 52-year-old man on parenteral nutrition through a non-tunnelled right internal jugular catheter for 12 days develops fever and rigors that begin within minutes of the catheter being flushed. The exit site looks clean. Paired blood cultures are taken. The catheter sample becomes positive 3 hours before the peripheral sample, both growing Staphylococcus aureus. What is the most appropriate management?`,
      options: [
        `Keep the catheter and give vancomycin lock therapy alone`,
        `Remove the catheter, give at least 14 days of intravenous antibiotics, and arrange echocardiography`,
        `Exchange the catheter over a guidewire at the same site`,
        `Give 5 days of oral antibiotics and continue PN through the same line`,
        `Remove the catheter and stop antibiotics if the tip culture is negative`,
      ],
      correctAnswer: 1,
      explanation: `A differential time to positivity of at least 2 hours with the same organism confirms catheter-related bloodstream infection. S. aureus infection requires removal of a short-term catheter, at least 14 days of intravenous therapy for uncomplicated cases, and echocardiography to exclude endocarditis. Lock therapy is a salvage option for some organisms in long-term lines, not for S. aureus in a non-tunnelled line. Guidewire exchange leaves infected tissue in the track. Oral therapy is inadequate, and a negative tip culture does not cancel proven bacteraemia.`,
    },
    {
      id: 'q7',
      question: `A post-insertion chest radiograph after a right internal jugular line shows the catheter descending to the right of the mediastinum, with the tip about one vertebral body height below the carina, and no pneumothorax. What is the most appropriate interpretation?`,
      options: [
        `The tip is in the right ventricle and must be withdrawn`,
        `The tip is in the azygos vein and the line must be replaced`,
        `The tip is in the right subclavian vein`,
        `The tip is in the lower superior vena cava and the line can be used`,
        `The tip is too low and must be withdrawn until it is level with the clavicle`,
      ],
      correctAnswer: 3,
      explanation: `The carina lies above the pericardial reflection, and the cavoatrial junction is usually about two vertebral bodies below it, so a tip one vertebral body below the carina on a right-sided venous course lies in the lower superior vena cava, which is the target. The right ventricle is much lower and to the left. An azygos tip curls posteriorly and is seen end-on over the right main bronchus. A tip at the clavicle would be in the brachiocephalic vein, too high.`,
    },
    {
      id: 'q8',
      question: `A 68-year-old man with septic shock from faecal peritonitis has an INR of 2.1 and platelets of 45 × 10⁹/L. He needs central access for noradrenaline. Ultrasound is available. Which site is most appropriate?`,
      options: [
        `The right internal jugular vein under real-time ultrasound`,
        `The left subclavian vein by landmark technique`,
        `The right subclavian vein by the infraclavicular landmark approach`,
        `The left external jugular vein with a short cannula`,
        `The right femoral vein by landmark technique above the inguinal ligament`,
      ],
      correctAnswer: 0,
      explanation: `In coagulopathy a compressible site under real-time ultrasound by an experienced operator is preferred; the internal jugular vein is compressible and well seen on ultrasound. The subclavian route has a non-compressible artery and is best avoided whichever approach is used. A short external jugular cannula is not a central line. Puncture above the inguinal ligament risks retroperitoneal haemorrhage, which cannot be compressed, especially dangerous with a raised INR and low platelets.`,
    },
    {
      id: 'q9',
      question: `A ventilated patient has a right subclavian line inserted after three needle passes. Thirty minutes later the peak airway pressure rises, the oxygen saturation falls to 84%, the blood pressure falls to 75/40 mmHg and breath sounds are absent on the right. What is the most appropriate immediate action?`,
      options: [
        `Request an urgent chest radiograph and await the result`,
        `Remove the subclavian catheter immediately`,
        `Increase the PEEP to improve oxygenation`,
        `Give a fluid bolus of 1 litre and reassess`,
        `Perform immediate needle or finger decompression of the right chest, followed by a chest drain`,
      ],
      correctAnswer: 4,
      explanation: `Rising airway pressures, hypoxia, hypotension and absent breath sounds after subclavian puncture in a ventilated patient indicate tension pneumothorax, which is a clinical diagnosis needing immediate decompression and a chest drain. Waiting for a radiograph delays life-saving treatment. Removing the catheter does not relieve the tension. Increasing PEEP worsens a tension pneumothorax. A fluid bolus may transiently help venous return but does not treat the cause.`,
    },
    {
      id: 'q10',
      question: `During insertion of a right internal jugular guidewire, the monitor shows runs of ventricular ectopic beats. The patient's blood pressure is stable. What is the most appropriate response?`,
      options: [
        `Give intravenous amiodarone 300 mg immediately`,
        `Abandon the procedure and remove the wire completely`,
        `Withdraw the guidewire by a few centimetres and observe the rhythm`,
        `Advance the guidewire further into the inferior vena cava`,
        `Defibrillate the patient`,
      ],
      correctAnswer: 2,
      explanation: `Ectopic beats during wire insertion usually mean the wire tip is irritating the right atrium or ventricle. Withdrawing it a few centimetres almost always stops them, and the procedure can continue. Antiarrhythmic drugs and defibrillation are not indicated for benign ectopy in a stable patient. Removing the wire entirely wastes a successful puncture. Advancing the wire further increases the irritation and risk of arrhythmia; it does not reliably pass into the inferior vena cava.`,
    },
    {
      id: 'q11',
      question: `A house officer is threading a catheter over the guidewire during a femoral line insertion and realises the wire is no longer visible at either end. The patient is stable. What is the most appropriate next step?`,
      options: [
        `Obtain an urgent radiograph to locate the wire and refer to interventional radiology for retrieval`,
        `Make an incision over the femoral vein and search for the wire`,
        `Leave the wire in place as it is inert`,
        `Pull the catheter out quickly in the hope that the wire comes with it`,
        `Insert a second wire through the catheter to push the first wire out`,
      ],
      correctAnswer: 0,
      explanation: `A lost guidewire must be located by imaging and is usually retrieved by an interventional radiologist with a snare. Blind surgical exploration rarely finds a wire that may have migrated into the heart. Leaving it risks thrombosis, arrhythmia and perforation. Removing the catheter or passing another wire may displace the lost wire further. The prevention is simple: one hand always holds the wire, and the wire is counted at the end.`,
    },
    {
      id: 'q12',
      question: `A 40-year-old woman who needs six months of intermittent chemotherapy every three weeks for breast cancer has poor peripheral veins. Which device is most appropriate?`,
      options: [
        `A non-tunnelled triple-lumen catheter in the right internal jugular vein`,
        `A femoral venous catheter changed every month`,
        `A midline catheter in the basilic vein`,
        `A totally implanted port`,
        `Repeated peripheral cannulation in the dorsum of the hand`,
      ],
      correctAnswer: 3,
      explanation: `For intermittent long-term therapy over months, a totally implanted port has the lowest infection rate, needs no dressing between cycles, and allows normal activity. A non-tunnelled CVC is designed for days to a few weeks and has a high infection risk if left for months. Femoral lines are unsuitable for long-term use. A midline is not central and should not be used for vesicant chemotherapy. Repeated peripheral cannulation with vesicant drugs risks extravasation injury.`,
    },
    {
      id: 'q13',
      question: `In a spontaneously breathing patient lying supine, a central venous pressure is read from a correctly positioned internal jugular line. Which method gives the most accurate reading?`,
      options: [
        `Transducer at the level of the sternal notch, read at peak inspiration`,
        `Transducer at the phlebostatic axis, read at end-expiration`,
        `Transducer at the level of the catheter hub on the neck, read at any point`,
        `Transducer at the level of the umbilicus, read at end-inspiration`,
        `Transducer at the phlebostatic axis, read as the average over a full minute`,
      ],
      correctAnswer: 1,
      explanation: `The transducer must be zeroed and levelled to the phlebostatic axis (fourth intercostal space, mid-axillary line), which approximates the right atrium, and the CVP should be read at end-expiration, when intrathoracic pressure is nearest atmospheric. The sternal notch and catheter hub are higher and produce falsely low readings; the umbilicus is irrelevant. Averaging over the respiratory cycle introduces the swings of intrathoracic pressure and is less accurate than an end-expiratory reading.`,
    },
    {
      id: 'q14',
      question: `A patient's central venous pressure waveform shows prominent large v waves with loss of the x descent, and the CVP is 18 mmHg. Which condition best explains this pattern?`,
      options: [
        `Atrial fibrillation`,
        `Complete heart block`,
        `Hypovolaemia`,
        `Tricuspid stenosis`,
        `Tricuspid regurgitation`,
      ],
      correctAnswer: 4,
      explanation: `In tricuspid regurgitation, blood is driven back into the atrium during ventricular systole, producing a large v wave and obliterating the x descent. Atrial fibrillation abolishes the a wave rather than enlarging the v wave. Complete heart block produces cannon a waves when the atrium contracts against a closed valve. Hypovolaemia gives a low CVP. Tricuspid stenosis causes a large a wave and a slow y descent.`,
    },
    {
      id: 'q15',
      question: `A ward nurse asks how often the transparent semipermeable dressing over a non-tunnelled central line should be changed if it remains clean, dry and intact. What is the most appropriate answer?`,
      options: [
        `Every 12 hours`,
        `Every 24 hours`,
        `Every 7 days`,
        `Every 14 days`,
        `Only when the catheter is removed`,
      ],
      correctAnswer: 2,
      explanation: `International infection-prevention guidelines recommend changing transparent semipermeable dressings about every 7 days, or earlier if they are damp, loose or soiled, and gauze dressings every 2 days. Changing them every 12 or 24 hours increases handling and disruption of the site without benefit. Leaving a dressing for 14 days or until removal allows lifting, contamination and an unobserved site. The site should still be inspected through the transparent dressing every day.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old man has a right internal jugular catheter that has been in place for 9 days. He has a fever of 38.6 °C but is haemodynamically stable. Before antibiotics are started, which set of investigations is most appropriate to diagnose catheter-related infection?`,
      options: [
        `A catheter tip culture after routine removal, without blood cultures`,
        `A single blood culture drawn through the catheter`,
        `A swab of the exit site alone`,
        `Paired blood cultures drawn at the same time from the catheter and a peripheral vein`,
        `C-reactive protein and a full blood count`,
      ],
      correctAnswer: 3,
      explanation: `Paired cultures, taken simultaneously from the catheter and from a peripheral vein, allow the differential time to positivity to be measured; growth from the catheter sample at least 2 hours earlier implicates the line without removing it. A tip culture alone cannot prove bloodstream infection. A single catheter culture cannot distinguish colonisation of the hub from true bacteraemia. An exit-site swab and inflammatory markers do not identify the source of bacteraemia.`,
    },
    {
      id: 'q17',
      question: `A patient's long-term tunnelled subclavian catheter flushes easily when he raises his arm but becomes impossible to flush when his arm is by his side. The chest radiograph shows narrowing of the catheter between the clavicle and the first rib. What is the most appropriate management?`,
      options: [
        `Remove the catheter`,
        `Instil alteplase into the lumen`,
        `Flush forcefully with a 2 mL syringe`,
        `Instil dilute hydrochloric acid`,
        `Continue to use the catheter with the arm elevated`,
      ],
      correctAnswer: 0,
      explanation: `Positional occlusion with radiological narrowing between the clavicle and first rib is pinch-off syndrome. The catheter is being compressed and can fracture and embolise, so it should be removed. Alteplase treats thrombotic occlusion and hydrochloric acid treats drug precipitate, neither of which is the cause. Forceful flushing with a small syringe generates high pressures and can rupture the catheter. Continuing to use it with the arm raised leaves the risk of fracture.`,
    },
    {
      id: 'q18',
      question: `A 4-year-old child in hypovolaemic shock from gastroenteritis has had two failed attempts at peripheral cannulation. No ultrasound is available. What is the most appropriate next route of access?`,
      options: [
        `Landmark subclavian central venous catheter`,
        `Internal jugular cannulation by landmark technique without sedation`,
        `Intraosseous needle in the proximal tibia`,
        `Umbilical venous catheter`,
        `Wait for a PICC to be inserted in radiology`,
      ],
      correctAnswer: 2,
      explanation: `In a shocked child after failed peripheral access, intraosseous access is fast, safe and allows any fluid or drug to be given; paediatric resuscitation guidelines place it before central venous cannulation. Landmark subclavian and jugular cannulation in a small, moving, shocked child carry high complication rates. The umbilical vein is only available in the first days of life. Waiting for a PICC wastes time in a shocked child.`,
    },
    {
      id: 'q19',
      question: `A neonate has an umbilical venous catheter inserted for parenteral nutrition. A radiograph shows the tip projecting over the liver shadow below the diaphragm, in the region of the portal vein. What is the main risk of using the catheter in this position?`,
      options: [
        `Tension pneumothorax`,
        `Cardiac tamponade`,
        `Carotid artery injury`,
        `Chylothorax`,
        `Hepatic injury or portal vein thrombosis`,
      ],
      correctAnswer: 4,
      explanation: `The tip of an umbilical venous catheter should lie at the junction of the inferior vena cava and right atrium. A tip in the portal system exposes the liver to hypertonic fluids such as PN, causing hepatic necrosis and portal vein thrombosis, with later portal hypertension. Tamponade is a risk of a tip too deep in the heart, not too low. Pneumothorax, carotid injury and chylothorax are complications of neck and chest cannulation, not of the umbilical route.`,
    },
    {
      id: 'q20',
      question: `A 28-year-old woman at 34 weeks' gestation with severe pre-eclampsia and pulmonary oedema needs central venous access in the high-dependency unit. How should she be positioned for an ultrasound-guided right internal jugular line?`,
      options: [
        `Fully supine and flat with a steep head-down tilt`,
        `Supine with a left lateral tilt or a wedge under the right hip, and only modest head-down tilt as tolerated`,
        `Prone with the head turned to the left`,
        `Sitting fully upright at 90 degrees`,
        `Right lateral decubitus`,
      ],
      correctAnswer: 1,
      explanation: `After about 20 weeks, the supine position compresses the inferior vena cava and aorta, reducing venous return and cardiac output, so a left lateral tilt or a right hip wedge is used. A steep head-down tilt may be poorly tolerated because the uterus pushes the diaphragm up in a woman who is already breathless. Sitting fully upright increases the risk of air embolism and collapses the jugular vein. Prone and right lateral positions are impractical for jugular cannulation.`,
    },
    {
      id: 'q21',
      question: `An ICU audit at your hospital shows a high rate of central line-associated bloodstream infection. Which intervention is most likely to produce a sustained reduction?`,
      options: [
        `Routine replacement of every central line every 7 days`,
        `A bundle of hand hygiene, maximal barriers, chlorhexidine–alcohol skin antisepsis, site choice and daily review of the need for the line`,
        `Topical antibiotic ointment applied to the exit site at each dressing change`,
        `Routine guidewire exchange of catheters every 72 hours`,
        `Prophylactic systemic antibiotics for all patients with central lines`,
      ],
      correctAnswer: 1,
      explanation: `The insertion and maintenance bundle, as shown by the Keystone project, produced large and sustained falls in line infection rates. Routine scheduled replacement and routine guidewire exchange do not reduce infection and add insertion risk. Topical antibiotic ointments encourage fungal infection and resistance. Prophylactic systemic antibiotics promote resistance and are not recommended. Bundles are cheap and depend on discipline more than equipment, which suits resource-limited units.`,
    },
    {
      id: 'q22',
      question: `A 55-year-old man in the surgical ICU has a femoral venous catheter inserted in the emergency department without full sterile precautions. He is now stable on the third day. What is the most appropriate plan for this line?`,
      options: [
        `Leave it in place for as long as he is in ICU`,
        `Exchange it over a guidewire at the same site`,
        `Send a tip culture and blood cultures daily`,
        `Start prophylactic vancomycin`,
        `Replace it with a line at a new site under full aseptic precautions, or remove it if no longer needed`,
      ],
      correctAnswer: 4,
      explanation: `Lines inserted in an emergency without full aseptic precautions should be replaced as soon as practical, ideally within 48 hours, at a new site with maximal barrier precautions, or removed if no longer needed. Leaving it carries a high infection risk, particularly at the femoral site. Guidewire exchange retains the potentially contaminated track. Routine daily cultures and prophylactic antibiotics are not recommended and promote resistance without preventing infection.`,
    },
    {
      id: 'q23',
      question: `A 62-year-old woman with a PICC in the right arm for PN after an enterocutaneous fistula develops a swollen, painful right arm with dilated veins over the shoulder. Duplex ultrasound confirms axillary and subclavian vein thrombosis. The PICC works well and PN is still needed. What is the most appropriate management?`,
      options: [
        `Keep the catheter and give anticoagulation for at least 3 months and while the catheter remains`,
        `Remove the catheter immediately and give no anticoagulation`,
        `Give systemic thrombolysis`,
        `Flush the catheter forcefully with heparin to dislodge the thrombus`,
        `Refer for superior vena cava filter insertion`,
      ],
      correctAnswer: 0,
      explanation: `A catheter-related thrombosis in a functioning, correctly placed and still-needed catheter can be managed with anticoagulation for at least 3 months and for as long as the catheter remains, without removal. Removal without anticoagulation leaves a symptomatic thrombosis untreated. Systemic thrombolysis carries a bleeding risk that is unjustified here, particularly after recent surgery. Forceful flushing risks catheter rupture and embolism. SVC filters are not routine treatment.`,
    },
    {
      id: 'q24',
      question: `A 70-year-old man in a hospital with no ultrasound machine needs central venous access for vasopressors. He is obese and has chronic obstructive pulmonary disease with bullae on his chest radiograph. Which approach carries the least risk in this situation?`,
      options: [
        `Left subclavian vein by the infraclavicular landmark approach`,
        `Right subclavian vein by the supraclavicular approach`,
        `Right internal jugular vein by the central landmark approach with a seeker needle`,
        `Bilateral internal jugular attempts until one succeeds`,
        `External jugular vein cut-down with the tip left in the neck`,
      ],
      correctAnswer: 2,
      explanation: `With bullous lung disease, any subclavian approach carries a high risk of pneumothorax, which could be catastrophic. Without ultrasound, the central approach to the internal jugular vein with a fine seeker needle by an experienced operator keeps the artery compressible and the pleura relatively distant. Bilateral attempts risk bilateral pneumothorax and should never be made without an intervening chest radiograph. A catheter with its tip in the neck is not central and is unsuitable for vasopressors. The femoral vein is a reasonable alternative despite obesity.`,
    },
    {
      id: 'q25',
      question: `On a ward round you find a patient three days after a laparotomy for perforated typhoid who still has a triple-lumen jugular line. He is eating, his antibiotics have been switched to oral, and he has good peripheral veins. The dressing is undated. What is the most appropriate action?`,
      options: [
        `Change the dressing and leave the line in case it is needed later`,
        `Send a catheter tip culture after replacing the line over a guidewire`,
        `Start prophylactic antibiotics to protect the line`,
        `Remove the line now, with the patient head-down, and apply an occlusive dressing`,
        `Leave the line until discharge so that blood samples can be taken from it`,
      ],
      correctAnswer: 3,
      explanation: `The line no longer has an indication, so it should be removed; every extra day increases the risk of infection and thrombosis. Removal is done with the patient flat or head-down to prevent air embolism, followed by pressure and an occlusive dressing. Keeping it "just in case" or for blood sampling is a classic error. Guidewire exchange and tip cultures are not indicated without suspected infection. Prophylactic antibiotics do not prevent line infection and promote resistance.`,
    },
  ],
};

export default article;
