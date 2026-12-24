import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Vascular Access: Techniques, Complications, and Management`,

  overview: `At 2 a.m. the surgical registrar on call is asked to see three patients. The first is a 32-year-old motorcyclist in haemorrhagic shock whose peripheral veins have collapsed after two failed cannulation attempts in the emergency room. The second is a 58-year-old man with end-stage kidney disease, a serum potassium of 7.1 mmol/L and no dialysis access of any kind, referred from a private clinic where he had been "managed conservatively" for a year. The third is a 45-year-old woman on total parenteral nutrition after a high-output enterocutaneous fistula, who has spiked a temperature of 39.2 °C with rigors twenty minutes after her central line was flushed. Each patient needs a different kind of vascular access decision, and each decision, made well or badly, will change the outcome.

**Vascular access** is the placement of a device into the circulation to give fluids, blood, drugs or nutrition, to sample blood, to monitor pressures, or to take blood out and return it, as in haemodialysis and plasmapheresis. It ranges from a 22G peripheral cannula placed by a house officer to a surgically created arteriovenous fistula that must serve a patient three times a week for years. It is one of the most common invasive procedures in hospital medicine: almost every admitted surgical patient has at least a peripheral cannula, and central venous catheters are part of the daily work of intensive care, oncology, nutrition support and nephrology. Because it is so common, its complications – pneumothorax, arterial injury, air embolism, bloodstream infection, thrombosis, central vein stenosis and limb-threatening steal – are also common in absolute numbers, and many are preventable.

The modern era began with three innovations. In 1952 Aubaniac described infraclavicular subclavian vein puncture for resuscitation of war casualties. In 1953 Sven-Ivar Seldinger, a Swedish radiologist, described replacing a needle with a catheter over a flexible guidewire, the technique that bears his name and underlies almost every percutaneous catheter placed today. In 1966 Brescia, Cimino and colleagues described the surgically created radiocephalic arteriovenous fistula, which made long-term haemodialysis practical and remains the reference standard of dialysis access more than half a century later. Since then, ultrasound guidance, chlorhexidine antisepsis, insertion bundles, tunnelled and totally implanted devices, and endovascular salvage of failing dialysis access have changed what is possible and what is expected.

For the surgeon in a Nigerian teaching hospital the subject has special weight. Many patients with kidney failure present late, in uraemic emergency, and start dialysis through a temporary femoral or jugular catheter rather than a planned fistula; cost and out-of-pocket payment shape every decision; ultrasound machines, chlorhexidine-alcohol and dedicated vascular access teams are not always available; and the surgeon is frequently the person called when nobody else can get a line in. This lecture covers the anatomy, the choice of device, the techniques of peripheral, intraosseous, central venous and arterial access, the prevention and management of mechanical, infectious and thrombotic complications, the creation and care of haemodialysis access, special patient groups and practice in resource-limited settings. It is pitched at MBBS final-examination level, with the additional depth needed for the WACS and NPMCN Part I and Part II examinations.`,

  learningObjectives: [
    `Describe the surface and ultrasound anatomy of the internal jugular, subclavian, axillary, femoral and upper-limb veins and relate it to safe catheter insertion and correct tip position.`,
    `Classify vascular access devices by site, duration and design, and choose the right device for a given patient using an appropriateness framework such as MAGIC.`,
    `Perform, or describe step by step, ultrasound-guided Seldinger central venous catheterisation, intraosseous access, venous cutdown and radial artery cannulation, including confirmation of venous placement and tip position.`,
    `Recognise and manage the immediate mechanical complications of central venous access, including pneumothorax, arterial cannulation, air embolism, retained guidewire and cardiac tamponade.`,
    `Define CLABSI and CRBSI, explain their pathogenesis, apply an insertion and maintenance bundle, and manage a suspected catheter infection including the decision to remove or salvage the catheter.`,
    `Plan haemodialysis access for a patient with progressive chronic kidney disease, describe the types of arteriovenous fistula and graft, and explain maturation and its failure.`,
    `Diagnose and manage the complications of dialysis access, including stenosis, thrombosis, aneurysm, infection, venous hypertension and haemodialysis access-induced distal ischaemia.`,
    `Adapt vascular access practice to children, the elderly, pregnant women, patients with coagulopathy and the resource-limited setting.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Burden`,
      content: `Precise terms matter because guidelines, audit and examination questions depend on them.

| Term | Definition |
|---|---|
| Peripheral intravenous catheter (PIVC) | Short catheter, usually under 6 cm, in a peripheral vein of the hand, forearm or (in children) the scalp or foot |
| Midline catheter | 8–20 cm catheter inserted in an upper-arm vein with its tip in the axillary or subclavian vein, below the clavicle; not a central line |
| Central venous catheter (CVC) | Catheter whose tip lies in the superior vena cava, the cavo-atrial junction, the right atrium or the inferior vena cava |
| Non-tunnelled CVC | Inserted directly through the skin into the vein at the puncture site; for days to a few weeks |
| PICC | Peripherally inserted central catheter: inserted in an arm vein, tip central |
| Tunnelled cuffed catheter | Travels in a subcutaneous tunnel to an exit site away from the venotomy; a Dacron cuff in the tunnel provokes fibrosis that anchors it and blocks bacterial migration |
| Totally implanted port | Reservoir in a subcutaneous pocket connected to a central catheter; accessed through intact skin with a non-coring needle |
| Arteriovenous fistula (AVF) | Surgical anastomosis between an artery and a native vein for haemodialysis |
| Arteriovenous graft (AVG) | Synthetic or biological conduit interposed between an artery and a vein for haemodialysis |
| Intraosseous (IO) access | Needle into the medullary cavity of a bone; a non-collapsible route to the central circulation |

**Central** refers to where the tip lies, not where the catheter enters the body. A femoral catheter is a central line because its tip is in the inferior vena cava; a 20 cm midline catheter whose tip stops in the axillary vein is not, and must not be used for vesicant drugs or parenteral nutrition of high osmolarity.

**Burden.** Central venous catheters are among the most frequently used devices in critical care worldwide, and catheter-related bloodstream infection is one of the commonest healthcare-associated infections. It prolongs hospital stay, adds substantial cost and carries an attributable mortality. The Keystone ICU project in Michigan showed that a simple evidence-based insertion bundle with a checklist and a culture of safety reduced catheter-related bloodstream infection rates dramatically and sustained the fall, proving that most of these infections are preventable rather than an inevitable cost of intensive care.

Chronic kidney disease affects roughly one in ten adults worldwide according to Global Burden of Disease estimates, and the number of people receiving kidney replacement therapy continues to rise. In sub-Saharan Africa, including Nigeria, hypertension, chronic glomerulonephritis, diabetes and HIV-associated nephropathy are leading causes, patients are younger than in high-income countries, and presentation is frequently late. Nigerian dialysis series repeatedly report that the large majority of patients start haemodialysis through a non-tunnelled catheter, that arteriovenous fistula use is low, and that many patients stop dialysis within months because of cost. Vascular access is therefore not a minor technical matter in our setting: it is often the factor that decides whether a patient can be dialysed at all.`,
      subsections: [
        {
          title: `Indications for vascular access`,
          content: `- **Resuscitation**: fluids and blood in shock, trauma and burns
- **Drugs**: vasopressors and inotropes, vesicant chemotherapy, concentrated potassium, hypertonic saline, amiodarone, long courses of intravenous antibiotics
- **Nutrition**: parenteral nutrition, especially of high osmolarity (generally above about 850–900 mOsm/L), which needs a central vein
- **Monitoring**: central venous pressure and central venous oxygen saturation, invasive arterial pressure, pulmonary artery catheterisation, cardiac output monitoring
- **Extracorporeal therapy**: haemodialysis, continuous renal replacement therapy, plasmapheresis, extracorporeal membrane oxygenation
- **Poor peripheral access**: repeated sampling or treatment in a patient with no usable peripheral veins
- **Procedures**: transvenous pacing, inferior vena cava filter placement, interventional radiology`,
        },
        {
          title: `A brief history`,
          content: `Aubaniac reported infraclavicular subclavian puncture in 1952 and Seldinger his guidewire technique in 1953. Wilson and colleagues popularised central venous pressure monitoring in surgery in the early 1960s. Quinton and Scribner introduced the external Teflon–silastic arteriovenous shunt in 1960, which allowed repeated dialysis for the first time but clotted and became infected frequently. The Brescia–Cimino fistula of 1966 replaced the external shunt. Broviac (1973) and Hickman (1979) described tunnelled cuffed silicone catheters for parenteral nutrition and bone marrow transplantation, and totally implantable ports followed in the early 1980s. Real-time ultrasound guidance became the recommended standard for internal jugular cannulation in the early 2000s, and the Pronovost bundle of 2006 changed infection prevention.`,
        },
      ],
    },
    {
      title: `Applied Anatomy for Safe Access`,
      content: `Most mechanical complications are failures of anatomy. Every surgeon placing a central line should be able to draw the great veins of the neck and thorax and their relations from memory, and should then confirm the individual patient's anatomy with ultrasound, because variation is common.`,
      subsections: [
        {
          title: `Internal jugular vein`,
          content: `The internal jugular vein (IJV) begins at the jugular foramen as the continuation of the sigmoid sinus and descends in the carotid sheath with the common or internal carotid artery medially and the vagus nerve posteriorly between them. In the lower neck it lies beneath the triangle formed by the two heads of sternocleidomastoid and the clavicle, which is the classic landmark for the central approach. It joins the subclavian vein behind the sternal end of the clavicle to form the brachiocephalic vein.

- The IJV usually lies lateral and slightly anterior to the carotid artery, but in a meaningful minority it overlaps the artery, especially with the head rotated far to the opposite side; keep rotation modest (about 30 degrees).
- The right IJV runs an almost straight course through the right brachiocephalic vein into the superior vena cava (SVC); this is why the right side gives the highest rate of correct tip position and is preferred for temporary dialysis catheters.
- On the left the thoracic duct enters the junction of the left IJV and subclavian vein, and the left brachiocephalic vein crosses the mediastinum almost horizontally, so left-sided catheters must be longer and their tips more often abut the SVC wall.
- The pleural dome rises above the medial third of the clavicle, which is why low punctures risk pneumothorax.
- The vein distends with the Trendelenburg position and a Valsalva manoeuvre, and collapses in hypovolaemia and with probe pressure.`,
        },
        {
          title: `Subclavian and axillary veins`,
          content: `The axillary vein becomes the subclavian vein at the lateral border of the first rib. The subclavian vein arches over the first rib, behind the medial third of the clavicle, and in front of the subclavian artery, from which it is separated by scalenus anterior. It joins the IJV behind the sternoclavicular joint.

- The vein is held open by its fascial attachments even in hypovolaemia, which is why the subclavian route was historically favoured for resuscitation.
- Because it lies behind the clavicle, bleeding from an inadvertent arterial puncture cannot be controlled by direct pressure; avoid this site in significant coagulopathy.
- The infraclavicular landmark approach aims from a point just below the junction of the medial and middle thirds of the clavicle towards the suprasternal notch, keeping the needle flat.
- The ultrasound-guided approach usually targets the axillary vein lateral to the first rib, where it is visible and compressible; this is sometimes still called a "subclavian" line.
- A catheter entering too medially between the clavicle and first rib can be compressed between them (pinch-off syndrome) and may eventually fracture.`,
        },
        {
          title: `Femoral vein and upper-limb veins`,
          content: `The femoral vein lies medial to the femoral artery within the femoral sheath, below the inguinal ligament. The mnemonic NAVY (nerve, artery, vein, Y-fronts, from lateral to medial) is useful. Puncture should be 1–2 cm below the inguinal ligament: above it, a punctured vessel or artery can bleed into the retroperitoneum without visible swelling. In shock with no pulse, the vein lies about 1 cm medial to the midpoint between the anterior superior iliac spine and the pubic symphysis.

In the upper limb, the **cephalic vein** runs on the radial side of the forearm, in the deltopectoral groove and through the clavipectoral fascia into the axillary vein; it is the vein of the radiocephalic and brachiocephalic fistulas and of surgical cutdown for ports. The **basilic vein** runs on the ulnar side, pierces the deep fascia in the mid-arm and joins the brachial veins to form the axillary vein; being deep and large, it is the preferred vein for PICCs and the vein used in transposed brachiobasilic fistulas. The **long saphenous vein** lies about 2 cm anterior and 2 cm superior to the medial malleolus, a constant site for emergency cutdown.`,
        },
        {
          title: `Where the catheter tip should lie`,
          content: `For most central venous catheters the tip should lie in the lower third of the SVC or at the cavo-atrial junction, parallel to the vessel wall. A tip abutting the wall at an angle, particularly with a left-sided catheter, risks erosion and perforation; a tip too high in the SVC or in a brachiocephalic vein increases thrombosis; a tip deep in the right atrium risks arrhythmia and, rarely, tamponade.

On a chest radiograph the **carina** is a reliable landmark: it lies above the pericardial reflection, so a tip at or slightly below the carina (roughly within the length of one to two vertebral bodies) is generally in the lower SVC. Tunnelled haemodialysis catheters are an exception: their tips are deliberately placed in the upper right atrium to achieve the high flows dialysis needs.

| Site | Typical insertion depth in an adult |
|---|---|
| Right internal jugular | About 13–16 cm |
| Left internal jugular | About 16–20 cm |
| Right subclavian | About 15–17 cm |
| Left subclavian | About 17–20 cm |
| Femoral | Longer catheters, tip in the inferior vena cava |

These are approximate; body height, the exact puncture point and the catheter design change them, and the final position must be confirmed by imaging, ECG guidance or both.`,
        },
      ],
    },
    {
      title: `Choosing the Right Device`,
      content: `The commonest error in vascular access is not technical: it is choosing the wrong device. A triple-lumen non-tunnelled jugular catheter placed for a six-week antibiotic course, a PICC placed in a patient with stage 4 chronic kidney disease, or a femoral catheter left for two weeks are all errors of choice. The principle is to match the device to the **purpose**, the **expected duration**, the **chemical nature of the infusate**, the **patient's veins and future needs** and the **care available**.

| Device | Usual duration | Main uses | Main drawbacks |
|---|---|---|---|
| Peripheral cannula | Up to several days; replace when clinically indicated | Most fluids and drugs, resuscitation with large bore | Phlebitis, extravasation, unsuitable for vesicants |
| Midline catheter | 1–4 weeks | Peripherally compatible therapy expected to last 1–2 weeks or more | Not central; thrombosis; not for vesicants or TPN |
| Non-tunnelled CVC | Days to about 2 weeks | ICU, vasopressors, TPN in hospital, CVP | Mechanical complications at insertion, infection rises with time |
| PICC | Weeks to months | Prolonged antibiotics, TPN, chemotherapy | Upper-limb DVT, occlusion; destroys veins needed for future fistulas |
| Tunnelled cuffed catheter | Months to years | Home TPN, chemotherapy, bridging dialysis | Requires a procedure to insert and remove; infection, thrombosis |
| Implanted port | Months to years, intermittent use | Cyclical chemotherapy, intermittent long-term access | Surgical placement; pocket infection; needs non-coring needle |
| Non-tunnelled dialysis catheter | Days to about 1–2 weeks (shorter for femoral) | Urgent haemodialysis, CRRT | High infection and dysfunction; central vein stenosis |
| Tunnelled dialysis catheter | Weeks to months as a bridge | Dialysis while an AVF matures or when no AVF is possible | Infection, thrombosis, fibrin sheath, central stenosis |
| AVF or AVG | Years | Long-term haemodialysis | Needs planning, maturation time, surgical skill |
| Intraosseous needle | Hours (ideally under 24 h) | Cardiac arrest and shock when IV access fails | Extravasation, compartment syndrome, osteomyelitis |`,
      subsections: [
        {
          title: `The MAGIC appropriateness framework`,
          content: `The Michigan Appropriateness Guide for Intravenous Catheters (MAGIC, 2015) used a structured expert panel to rate hundreds of clinical scenarios. Its main messages are useful in any hospital:

- A peripheral cannula is appropriate for peripherally compatible infusions expected to last up to about 5 days; ultrasound-guided peripheral cannulae extend this in patients with difficult access.
- A midline catheter is preferred to a PICC for peripherally compatible therapy of roughly 6–14 days.
- PICCs are inappropriate for infusions expected to last 5 days or less.
- In patients with chronic kidney disease stage 3b or worse, or on dialysis, PICCs should be avoided; consult nephrology, and prefer a small-bore tunnelled jugular catheter if central access is unavoidable, to protect arm veins for future fistulas.
- Continuous vesicant infusions and parenteral nutrition require a central tip, not a peripheral cannula or midline.
- For cyclical chemotherapy lasting months, a port is usually preferred to a PICC.`,
        },
        {
          title: `Number of lumens and catheter material`,
          content: `Each additional lumen adds an entry point for organisms and raises the risk of infection and thrombosis, so use the **minimum number of lumens** that the treatment needs. Dedicate one lumen to parenteral nutrition and do not sample blood or give other drugs through it. Polyurethane catheters are stiffer and easier to insert percutaneously, and soften at body temperature; silicone is softer and more biocompatible, preferred for long-term tunnelled catheters. Catheters impregnated with chlorhexidine–silver sulfadiazine or minocycline–rifampicin reduce infection in high-risk settings where rates remain high despite a bundle, but cost more and are not a substitute for good practice.

Flow through a catheter follows Poiseuille's law: it is proportional to the fourth power of the radius and inversely proportional to the length. A short wide peripheral cannula (14G or 16G) therefore delivers fluid faster than a long narrow lumen of a triple-lumen CVC, which is why two large-bore peripheral cannulae, not a standard CVC, are the first resuscitation access in trauma. Rapid-infusion catheters and large-bore introducer sheaths (8.5 Fr) are the exception.`,
        },
      ],
    },
    {
      title: `Peripheral, Intraosseous and Emergency Access`,
      content: `In an emergency the aim is to get a reliable line in quickly, not to get a central line in. The Advanced Trauma Life Support sequence is two large-bore peripheral cannulae in the antecubital fossae; if that fails, intraosseous access or venous cutdown; central venous access is reserved for when these fail or when the operator is expert with ultrasound and it will not delay resuscitation.

| Cannula gauge | Approximate maximum flow of crystalloid by gravity |
|---|---|
| 14G (orange) | About 250–300 mL/min |
| 16G (grey) | About 150–200 mL/min |
| 18G (green) | About 80–100 mL/min |
| 20G (pink) | About 50–60 mL/min |
| 22G (blue) | About 30–35 mL/min |

Manufacturers quote slightly different figures, but the point to remember is that each step up in cannula size gives a large rise in flow (roughly 1.5 to 2 times), and that flow through any cannula is far higher than through the long lumens of a standard central catheter.`,
      subsections: [
        {
          title: `Difficult peripheral access`,
          content: `Patients with obesity, oedema, intravenous drug use, chemotherapy, sickle cell disease or long hospital stays often have difficult veins. Useful measures include warming the limb, a tourniquet applied for long enough, gravity dependence, gentle tapping, and transillumination devices in small children. Ultrasound-guided peripheral cannulation of deeper forearm and upper-arm veins (often the basilic or brachial veins) is highly successful in trained hands; use a longer cannula so that at least two thirds of its length lies within the vein, otherwise it dislodges early. The external jugular vein is a useful peripheral site in adults with the head tilted down; it is superficial and visible, but kinks easily.`,
        },
        {
          title: `Phlebitis, infiltration and extravasation`,
          content: `Peripheral cannulae cause a large share of day-to-day device harm simply because there are so many of them. **Phlebitis** (inflammation of the vein wall) may be mechanical (a large cannula in a small vein, movement across a joint), chemical (acidic, hyperosmolar or irritant infusions such as potassium, amiodarone, some antibiotics and dextrose above about 10%) or bacterial. Inspect every cannula at least once per shift and score it; the Visual Infusion Phlebitis (VIP) score is a simple and widely used tool.

| VIP score | Findings | Action |
|---|---|---|
| 0 | Site healthy | Observe |
| 1 | Slight pain or redness near the site | Observe; possible first sign of phlebitis |
| 2 | Two of: pain, erythema, swelling at the site | Early phlebitis; resite the cannula |
| 3 | Pain along the cannula path, erythema, induration | Medium phlebitis; resite, consider treatment |
| 4 | As 3, plus a palpable venous cord | Advanced phlebitis or early thrombophlebitis; resite, treat |
| 5 | As 4, plus fever | Advanced thrombophlebitis; resite and treat, consider culture |

**Infiltration** is leakage of a non-irritant fluid into the tissues; **extravasation** is leakage of a **vesicant** that can cause blistering and tissue necrosis. Vesicants include anthracyclines (doxorubicin), vinca alkaloids, calcium salts, concentrated potassium, hypertonic dextrose and sodium bicarbonate, parenteral nutrition, radiological contrast in large volume, and vasopressors such as noradrenaline. The back of the hand and the front of the wrist, where tendons lie just under thin skin, are the most dangerous places for these injuries, and neonates and sedated patients cannot complain.

**Management of extravasation**
1. Stop the infusion at once, but leave the cannula in place for the moment.
2. Aspirate as much of the drug as possible through the cannula, then remove it.
3. Mark the affected area, photograph it, elevate the limb and give analgesia.
4. Give a specific antidote where one exists, following local or pharmacy protocol: for example dexrazoxane for anthracyclines, hyaluronidase with warm compresses for vinca alkaloids and hyperosmolar solutions, and phentolamine infiltration for vasopressor extravasation. Cold compresses are used for anthracyclines; warm compresses for vinca alkaloids.
5. Refer early to plastic surgery for large-volume or vesicant injuries. Subcutaneous **saline washout** through small stab incisions, often with hyaluronidase (the Gault technique), is most effective within the first few hours.
6. Review the site regularly; established full-thickness necrosis is treated by debridement and skin grafting or flap cover once demarcated.

Document every extravasation and report it as a clinical incident; most are preventable by choosing an appropriate vein and device, avoiding joints, and checking the site before and during every vesicant infusion.`,
        },
        {
          title: `Intraosseous access`,
          content: `The marrow cavity drains into the central venous circulation and does not collapse in shock, so any drug, fluid or blood product that can be given intravenously can be given intraosseously, with similar onset. It is the recommended route in paediatric and adult resuscitation guidelines when venous access cannot be obtained quickly.

- **Sites**: the proximal tibia (flat anteromedial surface 1–2 cm below and medial to the tibial tuberosity) in children and adults; the distal tibia above the medial malleolus; the proximal humerus (greater tubercle) in adults, which gives faster flow; the distal femur in infants.
- **Technique**: aseptic preparation, needle perpendicular to the bone (or angled slightly away from the growth plate), a loss of resistance on entering the marrow, aspiration of marrow (not always obtained), and a free flush without swelling. Powered drivers make insertion fast and reliable.
- **Analgesia**: infusion into the marrow is painful in a conscious patient; lidocaine without preservative is commonly given slowly into the needle before flushing.
- **Infusion**: flow is limited by marrow resistance, so use a pressure bag or a syringe push.
- **Contraindications**: fracture of that bone, previous attempt in the same bone, infection over the site, osteogenesis imperfecta, and an unidentifiable landmark.
- **Complications**: extravasation and compartment syndrome (check the limb often), osteomyelitis (rare if removed within 24 hours), growth plate injury and fat embolism (theoretical). Replace with venous access as soon as the patient is resuscitated.`,
        },
        {
          title: `Venous cutdown`,
          content: `Cutdown remains a valuable surgical skill where intraosseous devices are not available. The long saphenous vein at the ankle is the classic site; the basilic vein at the elbow and the long saphenous vein at the groin are alternatives.

1. Prepare the skin and infiltrate local anaesthetic if the patient is conscious.
2. Make a transverse incision about 2–2.5 cm long, 2 cm anterior and 2 cm superior to the medial malleolus.
3. Dissect bluntly with a curved artery forceps, lift the vein out and free about 2 cm of it, separating the saphenous nerve.
4. Pass two ligatures under the vein; tie the distal one and use it for traction, leaving the proximal one loose.
5. Make a small transverse venotomy, dilate it gently, and insert a large-bore cannula or a sterile infusion tube cut obliquely.
6. Tie the proximal ligature around the vein and cannula, connect the drip, close the skin and secure the device.

Complications include infection, phlebitis, haematoma, nerve injury and transection of the vein. Cutdown lines should be removed within about 48 hours or as soon as other access is established.`,
        },
      ],
    },
    {
      title: `Central Venous Catheterisation: Technique`,
      content: `Central venous catheterisation should be treated as an operation: there is an indication, a consent discussion, a plan for the site and device, a checklist, asepsis, a skilled operator or a supervised trainee, and a written record.

**Relative contraindications** include infection or burns at the site, thrombosis of the target vein, uncorrected coagulopathy at non-compressible sites, a contralateral pneumothorax or pneumonectomy for subclavian access (a bilateral pneumothorax would be catastrophic), and an uncooperative patient. Very few are absolute when the line is needed to save life.

**Site choice in brief**: in a cooperative adult with normal coagulation and an operator skilled in ultrasound, the right internal jugular vein is the usual first choice because it is easily seen, compressible and gives a straight course. The subclavian route has the lowest infection and symptomatic thrombosis rates and is most comfortable for the patient, but carries more pneumothorax risk and cannot be compressed; the 3SITES randomised trial (Parienti and colleagues, 2015) confirmed this trade-off, with fewer bloodstream infections and thromboses but more pneumothoraces in the subclavian group. The femoral route is fast and avoids the chest, which suits cardiac arrest and the patient who cannot lie flat, but in 3SITES and many earlier studies it carried the highest combined rate of infection and thrombosis. In patients who have or may need haemodialysis, avoid the subclavian veins altogether because subclavian stenosis destroys the ipsilateral arm for a fistula.`,
      subsections: [
        {
          title: `Preparation and the insertion checklist`,
          content: `- Confirm the indication, the device and the number of lumens; review platelets, INR and imaging if relevant; check for previous lines and thromboses.
- Obtain consent: explain the purpose and the main risks (bleeding, pneumothorax, infection, thrombosis, malposition).
- Position: head-down tilt of about 10–15 degrees for jugular and subclavian approaches to distend the vein and reduce the risk of air embolism; supine for femoral. Put monitoring on (ECG and pulse oximetry).
- Hand hygiene, then **maximal sterile barrier precautions**: cap, mask, sterile gown, sterile gloves and a full-body sterile drape.
- Skin antisepsis with **chlorhexidine above 0.5% in alcohol** (2% chlorhexidine in 70% alcohol is the standard preparation), allowed to dry fully. Povidone-iodine in alcohol is an alternative when chlorhexidine is contraindicated.
- Sterile ultrasound probe cover and sterile gel.
- Flush every lumen of the catheter with saline and clamp all ports except the distal one (brown in many kits, but colour coding varies by manufacturer), through which the guidewire will exit.
- Local anaesthetic: lidocaine 1% to the skin and track, keeping within the maximum dose (about 3 mg/kg without adrenaline).`,
        },
        {
          title: `The Seldinger technique step by step`,
          content: `1. Identify the vein with ultrasound: compressible, non-pulsatile, enlarges with Valsalva; the artery is round, pulsatile and does not compress.
2. Puncture the vein under real-time ultrasound with the needle attached to a syringe, aspirating as you advance; watch the needle tip, not just the shaft.
3. When dark, non-pulsatile blood flows freely, steady the needle and detach the syringe, occluding the hub with a thumb to prevent air entry.
4. Pass the J-tipped guidewire through the needle; it should advance without resistance. Watch the ECG: ectopic beats mean the wire is in the heart and must be pulled back.
5. Remove the needle, always keeping hold of the wire. Never let go of the guidewire at any stage.
6. Confirm that the wire is in the vein (ultrasound view of the wire in the vein in both short and long axis, before dilation).
7. Make a small skin nick alongside the wire and pass the dilator only as deep as needed to dilate the subcutaneous track, not the full length, to avoid perforating a central vein.
8. Thread the catheter over the wire, keeping the wire visible at the proximal end before the catheter enters the skin, and advance to the planned depth.
9. Withdraw the wire and immediately check that the operator has it in hand and it is intact. Count it out like a swab.
10. Aspirate and flush every lumen; dark blood that aspirates freely from all lumens is reassuring.
11. Secure the catheter with a sutureless device or sutures, apply a sterile transparent or chlorhexidine-impregnated dressing, and document.
12. Confirm tip position and exclude pneumothorax by chest radiograph (or by ultrasound and ECG methods) before using the line for anything other than emergency drugs.`,
        },
        {
          title: `Ultrasound guidance`,
          content: `Real-time ultrasound guidance for internal jugular cannulation reduces failed attempts, the number of passes, arterial puncture and pneumothorax compared with the landmark technique, and is recommended by national and international guidelines (including the UK NICE guidance, the American Society of Anesthesiologists and European guidance). Evidence for subclavian and femoral sites points the same way. Using ultrasound only to mark the skin before a blind puncture loses much of the benefit.

| Approach | Description | Advantages | Disadvantages |
|---|---|---|---|
| Short axis (out of plane) | Vessel seen in cross-section; needle seen as a bright dot | Easy to learn; shows artery and vein side by side | Shaft can be mistaken for the tip; risk of posterior wall puncture |
| Long axis (in plane) | Vessel seen along its length; whole needle visible | Tip seen throughout | Harder to keep needle in the narrow beam; artery out of view |
| Oblique axis | Probe at about 45 degrees | Compromise of the two | Needs practice |

Ultrasound can also confirm the wire in the vein, exclude pneumothorax by showing lung sliding, and estimate tip position by injecting agitated saline while viewing the right atrium (the "bubble test"). ECG-guided tip location, using the catheter as an intracavitary electrode and watching the P wave peak and then fall, is increasingly used for PICCs and reduces the need for radiographs.`,
        },
        {
          title: `Confirming venous rather than arterial placement`,
          content: `Blood colour and pulsatility are unreliable in hypoxic, hypotensive or ventilated patients. Before dilating, confirm venous placement by at least one objective method:

- ultrasound visualisation of the wire within the vein in long axis;
- manometry: connect sterile tubing to the needle or a short cannula and hold it upright; venous blood rises only a few centimetres and moves with respiration, arterial blood rises and pulsates;
- pressure transduction of the cannula;
- comparison of a blood gas from the line with an arterial sample (least practical, and misleading in severe hypoxia).

The reason for this emphasis is simple: a guidewire or needle in the carotid artery can be withdrawn and compressed, but a 7 Fr or 12 Fr dilator in the carotid artery is a major vascular injury.`,
        },
      ],
    },
    {
      title: `Arterial Cannulation`,
      content: `Arterial lines give beat-to-beat blood pressure and allow repeated arterial blood gas sampling. Indications include shock and vasopressor therapy, major surgery with expected large fluid shifts or haemodynamic instability, severe respiratory failure and the need for frequent sampling.

The **radial artery** is the usual site because it is superficial, easily compressed, and the hand has a dual blood supply through the palmar arches. The **femoral artery** gives a more central pressure trace and is easier to find in profound shock; the **brachial artery** is an end artery to the forearm in many people and is avoided where possible; the **dorsalis pedis** and **ulnar** arteries are occasional alternatives.

The modified **Allen test** (occlude both radial and ulnar arteries, have the patient clench the hand, release the ulnar artery and time the return of colour) is traditional, but it predicts ischaemic complications poorly and many centres no longer rely on it. Ultrasound assessment of the ulnar artery and palmar arch is more informative where available. The real protective measures are a small (20G) cannula, short duration and prompt removal if the hand becomes pale.

Technique uses a direct cannula-over-needle approach or a catheter-over-wire kit, ideally under ultrasound, with the wrist slightly extended over a roll. The transducer is levelled at the phlebostatic axis (fourth intercostal space, mid-axillary line), zeroed to atmosphere, and the trace checked for damping with a square-wave (fast-flush) test.`,
      subsections: [
        {
          title: `Complications of arterial lines`,
          content: `- **Thrombosis and distal ischaemia**: pale, cold fingers or loss of capillary return; remove the cannula at once, warm the hand, consider heparin and a vascular surgical opinion.
- **Accidental intra-arterial injection**: thiopental, promethazine and some other drugs cause intense vasospasm, thrombosis and digital gangrene. Label arterial lines clearly, use colour-coded (red) connectors, and never inject drugs into them. If it happens, leave the cannula in place, flush with saline, give heparin, and seek urgent advice; regional sympathetic block and vasodilators are used.
- **Haemorrhage** from disconnection: a disconnected arterial line can exsanguinate a patient quickly; use luer-lock connections and keep the site visible.
- **Pseudoaneurysm and arteriovenous fistula**, especially after femoral puncture; diagnosed by duplex ultrasound.
- **Infection**: lower than CVCs but not negligible, particularly at femoral sites.
- **Retroperitoneal haematoma** after high femoral puncture above the inguinal ligament.`,
        },
      ],
    },
    {
      title: `Immediate Mechanical Complications`,
      content: `Mechanical complications occur at or soon after insertion. Their frequency depends on the site, the number of passes, the use of ultrasound, operator experience, body habitus, coagulation and whether the procedure was done in an emergency. The single strongest predictor of a mechanical complication is the **number of needle passes**: after three unsuccessful passes, stop and call a more experienced colleague or change site.

| Complication | Highest-risk site | Prevention | Recognition |
|---|---|---|---|
| Pneumothorax | Subclavian, low jugular approaches | Ultrasound, fewer passes, avoid bilateral attempts | Dyspnoea, hypoxia, falling saturation, absent lung sliding, chest radiograph |
| Arterial puncture | Jugular (carotid), femoral | Ultrasound, confirm vein before dilating | Pulsatile bright blood, expanding haematoma |
| Arterial cannulation with dilator or catheter | Any | Confirm venous placement before dilation | Arterial waveform from catheter, blood gas |
| Haemothorax | Subclavian | Avoid in coagulopathy, limit passes | Hypotension, opacity on radiograph |
| Air embolism | Jugular and subclavian, during insertion or removal | Head-down for insertion, occlude hubs, supine for removal | Sudden dyspnoea, hypotension, mill-wheel murmur, collapse |
| Arrhythmia | Any, from wire or catheter in the heart | Watch ECG, limit wire depth | Ectopics, tachyarrhythmia |
| Malposition | Left-sided and subclavian lines | Ultrasound check of opposite IJV, ECG guidance | Radiograph, abnormal waveform, failure to aspirate |
| Lost or retained guidewire | Any | Never let go of the wire | Wire seen on radiograph |
| Cardiac tamponade | Tip in the atrium or against wall | Correct depth and tip position | Hypotension, raised JVP, effusion on echo |
| Nerve injury | Jugular (brachial plexus, phrenic, recurrent laryngeal), femoral | Ultrasound, avoid deep blind passes | Paraesthesia, hoarseness, diaphragm palsy |
| Thoracic duct injury | Left jugular or subclavian | Prefer right side | Chylothorax |`,
      subsections: [
        {
          title: `Pneumothorax and haemothorax`,
          content: `A pneumothorax may be obvious at once or may only appear hours later, especially in a ventilated patient, so a check radiograph after a jugular or subclavian line and clinical vigilance afterwards are both needed. A small pneumothorax in a stable, spontaneously breathing patient can be observed with repeat imaging. A large or symptomatic pneumothorax, any pneumothorax in a ventilated patient and any tension physiology need a chest drain; tension pneumothorax needs immediate decompression in the fourth or fifth intercostal space just anterior to the mid-axillary line, as recommended in current ATLS teaching, followed by a drain. Haemothorax from subclavian artery injury may need a chest drain, blood transfusion and, if bleeding continues, thoracotomy or endovascular repair.`,
        },
        {
          title: `Inadvertent arterial cannulation`,
          content: `If only the needle or the guidewire has entered the artery, withdraw it and compress for at least 5–10 minutes (longer in coagulopathy). If a **dilator or catheter** has been placed in the carotid, subclavian or femoral artery, **do not pull it out**. Leave it in place, secure it, connect a pressurised saline flush if appropriate, and call vascular surgery or interventional radiology. Removal of a large-bore device from a non-compressible or partly compressible artery can cause uncontrollable haemorrhage, airway compression from a neck haematoma, false aneurysm, arteriovenous fistula, arterial dissection or stroke. Definitive removal is done with open repair or an endovascular closure device or covered stent, and a CT angiogram is often obtained first.`,
        },
        {
          title: `Venous air embolism`,
          content: `Air enters when the venous pressure at the open needle or catheter is below atmospheric, as happens in an upright or spontaneously breathing patient with an open hub, a disconnected line or during removal of a catheter with the patient sitting up. Large volumes entering rapidly obstruct the right ventricular outflow ("air lock"), causing hypoxia, hypotension, cardiovascular collapse and sometimes a churning "mill-wheel" murmur; air can also cross a patent foramen ovale into the systemic circulation and cause stroke.

**Management**
1. Stop further entry at once: clamp or occlude the line, close the hub, cover the insertion site with an occlusive dressing.
2. Give 100% oxygen, which speeds absorption of the nitrogen bubble.
3. Place the patient head-down and in the left lateral decubitus position (the Durant manoeuvre) to trap air in the right atrium away from the outflow tract.
4. If the catheter tip is in the right atrium or SVC, attempt to aspirate air through it.
5. Support the circulation and start cardiopulmonary resuscitation if needed; chest compressions may break up the air lock.
6. Consider hyperbaric oxygen for arterial (paradoxical) air embolism with neurological deficit where it is available.

**Prevention**: head-down positioning for jugular and subclavian insertion, a thumb over the needle hub, luer-lock connections, all ports clamped, and removal of central lines with the patient supine or head-down, during expiration or a Valsalva manoeuvre, followed by an occlusive dressing for at least 24 hours.`,
        },
        {
          title: `Retained guidewire and malposition`,
          content: `A guidewire that disappears into the patient is a never event. If it is noticed while the wire is still visible at the skin, it can be grasped; if not, it is located on a radiograph and retrieved by interventional radiology with a snare, not by blind surgical exploration. The prevention is simple: one hand on the wire at all times, and a count of the wire at the end.

**Malposition** includes a jugular catheter passing up the opposite IJV or into the subclavian vein, a subclavian catheter passing up the ipsilateral IJV, tips in small tributaries (azygos, internal mammary, pericardiophrenic) and arterial placement. Malpositioned catheters cause thrombosis, perforation, extravasation into the mediastinum or pleura, and erroneous pressure readings. Most can be repositioned over a wire under imaging or replaced; a catheter in the azygos vein should always be repositioned because of the risk of perforation. A left-sided catheter whose tip abuts the lateral SVC wall at a steep angle should be withdrawn or advanced so that it lies parallel.`,
        },
      ],
    },
    {
      title: `Catheter-Related Infection`,
      content: `Infection is the most important late complication of central venous catheters. Two definitions are used and should not be confused.

| Term | Purpose | Definition in outline |
|---|---|---|
| CLABSI (central line-associated bloodstream infection) | Surveillance and benchmarking | Laboratory-confirmed bloodstream infection in a patient with a central line in place for more than 2 days, not related to an infection at another site |
| CRBSI (catheter-related bloodstream infection) | Clinical diagnosis | Bacteraemia or fungaemia in a patient with an intravascular device, clinical infection, and microbiological evidence that the catheter is the source |
| Exit-site infection | Clinical | Erythema, tenderness, induration or purulence within 2 cm of the exit site |
| Tunnel infection | Clinical | Tenderness, erythema or induration more than 2 cm from the exit site along the subcutaneous tunnel |
| Pocket infection | Clinical | Infected fluid in the subcutaneous pocket of a port, often with overlying necrosis or spontaneous rupture |

CLABSI overestimates true catheter infection because it counts any bloodstream infection without another obvious source; CRBSI is stricter and needs laboratory proof.`,
      subsections: [
        {
          title: `Pathogenesis`,
          content: `Organisms reach the catheter by four routes:

- **Extraluminal**: skin organisms migrate from the insertion site along the outside of the catheter. This dominates in the first one to two weeks and in short-term catheters, which is why skin antisepsis, insertion asepsis and dressings matter so much.
- **Intraluminal**: organisms enter through contaminated hubs, connectors and infusates and spread along the lumen. This dominates in long-term catheters and is prevented by hub disinfection and limiting manipulation.
- **Haematogenous** seeding from a distant focus such as a urinary or abdominal infection.
- **Contaminated infusate** (rare, but outbreaks occur with improperly prepared fluids or reused multidose vials).

Within hours, the catheter is coated by host proteins (fibrin, fibronectin) to which bacteria adhere, forming a **biofilm**: a structured community embedded in extracellular polymer that shields organisms from antibiotics and host defences. This is why many catheter infections cannot be cured without removing the catheter, and why organisms that are good biofilm formers, such as coagulase-negative staphylococci, Staphylococcus aureus and Candida, dominate. Gram-negative bacilli (Klebsiella, Enterobacter, Pseudomonas, Acinetobacter) are common in many Nigerian and other African ICUs and are often multidrug resistant.

**Risk factors** include femoral site in adults, prolonged catheterisation, multiple lumens, parenteral nutrition, frequent manipulation, insertion in an emergency without full asepsis, a high patient-to-nurse ratio, and immunosuppression.`,
        },
        {
          title: `Prevention: insertion and maintenance bundles`,
          content: `A bundle is a small set of evidence-based practices which, when applied together and every time, produce better results than when applied individually. The original insertion bundle tested by Pronovost and colleagues comprised:

1. Hand hygiene before the procedure.
2. Maximal sterile barrier precautions.
3. Chlorhexidine skin antisepsis.
4. Avoiding the femoral site in adults where possible.
5. Daily review of the need for the line and prompt removal of unnecessary catheters.

It was combined with a checklist, empowerment of nurses to stop a procedure when asepsis was broken, a dedicated line cart with all equipment, and feedback of infection rates.

**Maintenance measures** are equally important:
- "Scrub the hub" with chlorhexidine-alcohol or 70% alcohol before every access, for several seconds, and allow it to dry.
- Transparent semipermeable dressings changed every 7 days, or gauze dressings every 2 days, and sooner if soiled, damp or loose; chlorhexidine-impregnated sponge or gel dressings for short-term catheters in high-risk patients.
- Replace administration sets used for blood, blood products or lipid emulsions within 24 hours of starting the infusion (propofol sets every 6–12 hours); replace other continuous sets no more often than every 96 hours but at least every 7 days.
- Do not routinely replace central catheters at fixed intervals, and do not routinely exchange them over a guidewire to prevent infection; this does not reduce infection and adds mechanical risk.
- Do not use systemic antibiotic prophylaxis at insertion or during catheterisation.
- Do not apply antibiotic ointment to insertion sites (except some dialysis catheters), as it promotes fungal infection and resistance.
- Educate staff, audit compliance and publish CLABSI rates per 1,000 catheter-days.`,
        },
        {
          title: `Diagnosis of catheter infection`,
          content: `Fever with no other source in a patient with a central line is CRBSI until proven otherwise; rigors after flushing a line are particularly suggestive. Local signs are often absent.

- Take **paired blood cultures** before antibiotics: one from a peripheral vein and one through the catheter (from each lumen where possible), labelled carefully, with equal volumes.
- **Differential time to positivity (DTP)**: if the catheter culture becomes positive at least 2 hours earlier than the peripheral culture with the same organism, the catheter is the likely source.
- **Quantitative blood cultures**: a colony count from the catheter at least three times that of the peripheral sample supports CRBSI.
- If the catheter is removed, send the **tip** (the distal 5 cm) for semiquantitative culture; growth of more than 15 colony-forming units by the roll-plate (Maki) method with the same organism in blood confirms CRBSI. Do not culture tips routinely when infection is not suspected.
- Look for complications: persistent bacteraemia beyond 72 hours of appropriate therapy, new murmur, septic emboli, a swollen limb (septic thrombophlebitis), or metastatic infection. Echocardiography is needed in S. aureus bacteraemia, preferably transoesophageal where available.`,
        },
        {
          title: `Management of suspected CRBSI`,
          content: `The decisions are whether to remove the catheter, which antibiotics to give and for how long. The IDSA 2009 guideline remains the reference framework, interpreted with local antibiograms.

**Remove the catheter** (do not salvage) in:
- severe sepsis or septic shock, haemodynamic instability;
- tunnel infection, port pocket infection, or purulence at the exit site;
- endocarditis, suppurative thrombophlebitis or osteomyelitis;
- bacteraemia persisting after 72 hours of appropriate antibiotics;
- infection with S. aureus, Pseudomonas aeruginosa, Candida or other fungi, or mycobacteria;
- any short-term catheter with confirmed CRBSI, which is easy to replace at a new site.

**Empirical therapy** should cover Gram-positive organisms including methicillin-resistant S. aureus where it is prevalent (vancomycin, with dosing guided by weight, renal function and levels), plus Gram-negative cover chosen from the local antibiogram in neutropenic, septic or femoral-line patients, and an echinocandin when candidaemia is likely (parenteral nutrition, broad-spectrum antibiotics, femoral catheter, haematological malignancy). Narrow therapy once sensitivities are known.

| Organism | Catheter | Usual duration after first negative culture or removal |
|---|---|---|
| Coagulase-negative staphylococci | Remove, or salvage with lock therapy | About 5–7 days if removed; 10–14 days with antibiotic lock if retained |
| S. aureus, uncomplicated | Remove | At least 14 days, if endocarditis excluded, fever and bacteraemia resolve within 72 hours, no prosthesis |
| S. aureus, complicated | Remove | 4–6 weeks |
| Enterococci | Remove for short-term; salvage possible | 7–14 days |
| Gram-negative bacilli | Remove for short-term; salvage possible for long-term in selected cases | 7–14 days |
| Candida species | Remove | 14 days after first negative blood culture, with ophthalmological examination |

**Salvage** of a long-term catheter (tunnelled or port) may be attempted in uncomplicated infection with less virulent organisms, especially when access options are limited, using systemic antibiotics plus an **antibiotic lock**: a high concentration of antibiotic instilled into the lumen and left to dwell between uses. If fever or bacteraemia persists, the catheter must come out. Guidewire exchange is acceptable only in selected patients with limited access and no tunnel or exit-site infection.`,
        },
        {
          title: `Fever in a patient with a central line`,
          content: `1. Assess for sepsis and shock; examine the exit site, tunnel and port pocket, and search for other sources.
2. Take paired peripheral and catheter blood cultures before antibiotics.
3. Start empirical antibiotics covering Gram-positive organisms (including MRSA where prevalent) and Gram-negative organisms in the septic, neutropenic or femoral-line patient; add antifungal cover if candidaemia is likely.
4. Remove the catheter if the patient is in shock, has tunnel or pocket infection, purulence, a short-term catheter that is easily replaced, or once S. aureus, Pseudomonas or Candida is grown.
5. If the line must be kept and the organism allows, attempt salvage with systemic therapy plus antibiotic lock; repeat cultures at 72 hours.
6. Look for complications (endocarditis, septic thrombosis, metastatic abscess) if bacteraemia persists; obtain echocardiography in all S. aureus bacteraemia.
7. Set the duration by organism and complications; replace access only when needed, preferably at a new site once cultures are negative.`,
        },
      ],
    },
    {
      title: `Thrombosis, Occlusion and Late Mechanical Problems`,
      content: `Every central catheter becomes coated with a fibrin sleeve within days, and many cause some mural thrombus. Most of this is silent; the clinical problems are symptomatic deep vein thrombosis, catheter occlusion, central venous stenosis and catheter damage.`,
      subsections: [
        {
          title: `Catheter-related deep vein thrombosis`,
          content: `Risk is higher with PICCs (particularly large-bore and multi-lumen PICCs in small arm veins), femoral catheters, left-sided catheters, tips positioned too high, cancer, previous thrombosis, thrombophilia and infection. Symptoms include arm or neck swelling, pain, dilated superficial chest wall veins and catheter dysfunction; the diagnosis is made with compression duplex ultrasound.

Management, following CHEST guidance (the 2012 recommendations on catheter-related thrombosis, which the 2016 update left in place) and broadly similar ASH guidance:
- Anticoagulate for at least 3 months, usually with low-molecular-weight heparin or a direct oral anticoagulant according to the clinical setting (LMWH is often preferred in cancer and in pregnancy).
- The catheter does **not** have to be removed if it is functional, correctly placed, uninfected and still needed; continue anticoagulation while it remains in place.
- Remove the catheter if it is no longer needed, malfunctions, is infected, or if anticoagulation is contraindicated; many clinicians anticoagulate for a few days before removal to reduce embolisation, though evidence is limited.
- Catheter-directed thrombolysis is reserved for severe symptoms, limb threat or SVC syndrome in selected patients.
- Routine pharmacological prophylaxis to prevent catheter thrombosis is not recommended for most patients.`,
        },
        {
          title: `Catheter occlusion`,
          content: `A catheter that will not flush or aspirate is occluded; one that flushes but will not aspirate ("withdrawal occlusion") usually has a fibrin tail or flap acting as a one-way valve, or its tip against the vessel wall.

1. Exclude mechanical causes first: closed clamp, kinked tubing, tight sutures, a catheter pinched between clavicle and first rib (occlusion that changes with arm position), or migration of the tip.
2. Ask the patient to change position, raise the arm, cough or breathe deeply.
3. Obtain a chest radiograph and a contrast study (linogram) if needed to identify malposition, fracture or a fibrin sheath.
4. For thrombotic occlusion, instil **alteplase 2 mg in 2 mL** into the affected lumen (a smaller volume equal to the lumen's fill volume in children under 30 kg) and leave it for 30–120 minutes before aspirating; a second dose may be given if the first fails.
5. Precipitates of drugs or calcium-phosphate are cleared with dilute hydrochloric acid, and lipid residues with ethanol or sodium hydroxide, under pharmacy guidance; never force a flush with a small syringe, which generates pressures high enough to rupture a catheter.

Prevent occlusion by flushing with saline before and after each use, using a push-pause (pulsatile) technique, and positive-pressure clamping. Heparin locks are used for ports and some tunnelled catheters according to local protocol; concentrations vary widely, and 0.9% saline is equivalent to heparin for many devices.`,
        },
        {
          title: `Fibrin sheath, stenosis and catheter damage`,
          content: `A **fibrin sheath** surrounds most long-term catheters and causes withdrawal occlusion and poor dialysis flows. It may be disrupted by balloon angioplasty during catheter exchange over a wire. **Central venous stenosis** follows trauma to the venous endothelium from catheters, especially subclavian and dialysis catheters, and may stay silent until an arteriovenous fistula is created in the same arm, when the high flow produces gross arm swelling (venous hypertension). It is treated by angioplasty, sometimes with stenting, and prevented by avoiding subclavian lines and PICCs in patients with kidney disease.

**Pinch-off syndrome** occurs when a subclavian catheter inserted too medially is compressed between the clavicle and the first rib. It presents with positional occlusion and can progress to catheter fracture and embolisation of the fragment to the right heart or pulmonary artery. The catheter fragment is retrieved by interventional radiology with a snare. Other late problems include catheter migration, cuff extrusion, and erosion of the catheter tip through the SVC causing hydrothorax or mediastinal extravasation of fluids or TPN.`,
        },
      ],
    },
    {
      title: `Long-Term Venous Access Devices`,
      content: `Patients needing months of chemotherapy, parenteral nutrition at home, repeated transfusion or long antibiotic courses need devices that are durable, safe at home and comfortable. The three options are the PICC, the tunnelled cuffed catheter and the totally implanted port.

| Feature | PICC | Tunnelled cuffed catheter | Implanted port |
|---|---|---|---|
| Insertion | Bedside or radiology, ultrasound-guided, arm vein | Theatre or radiology; venotomy in the neck, tunnel to the chest wall | Theatre or radiology; catheter plus subcutaneous pocket |
| Typical use | Weeks to a few months of continuous or daily therapy | Months to years, frequent access, home TPN, stem-cell transplant | Months to years, intermittent access (cyclical chemotherapy) |
| Care between uses | Weekly dressing and flush | Dressing until cuff heals, regular flushes | Flush every 4–12 weeks by protocol; no dressing when not accessed |
| Body image | External line on arm | External line on chest | Nothing visible; swimming possible |
| Infection | Intermediate | Intermediate | Lowest of the long-term devices |
| Thrombosis | Highest of the three | Intermediate | Lower |
| Removal | Simple pull | Dissection to free the cuff | Minor operation |
| Kidney disease | Avoid | Acceptable (prefer jugular) | Acceptable with care |`,
      subsections: [
        {
          title: `Insertion principles`,
          content: `**Tunnelled catheters** are usually placed through the right IJV under ultrasound and fluoroscopic guidance. A guidewire is passed into the vein; the catheter is tunnelled subcutaneously from an exit site on the upper anterior chest wall to the venotomy; a peel-away sheath is introduced over the wire, the catheter is passed through it and the sheath is peeled away, with care to prevent air entry. The cuff is placed about 2–3 cm inside the exit site so that it heals in the tunnel. Open cephalic vein cutdown in the deltopectoral groove is an alternative that avoids pneumothorax.

**Ports** are placed through the same venous access, with the reservoir in a subcutaneous pocket on the upper chest over a firm bony base (the second rib or pectoral fascia), deep enough to cover it with healthy tissue but shallow enough to palpate and access easily. Accessing a port requires a **non-coring (Huber) needle**, which has a deflected tip that slices rather than cores the silicone septum, allowing many punctures.

**Removal of a tunnelled cuffed catheter** cannot be done by simple traction once the cuff has healed in, because the catheter may break. Under local anaesthesia, the cuff is dissected free through a small incision over it, and the venous segment is then withdrawn with the patient supine.`,
        },
        {
          title: `Care at home and in the ward`,
          content: `Patients and carers should be taught to recognise the warning signs: fever or rigors (especially after a flush), redness or discharge at the exit site or along the tunnel, arm or neck swelling, a line that will not flush, a cracked or leaking catheter, and breathlessness. A damaged external catheter should be clamped above the damage at once. Written guidance, a contact number and a record of flushes and dressing changes are part of good care. Hub care and hand hygiene by carers are as important at home as in the ICU.`,
        },
      ],
    },
    {
      title: `Haemodialysis Access: Planning and Creation`,
      content: `Adequate haemodialysis requires blood flows of about 300–500 mL/min through the dialysis circuit, three times a week, for years. Only three kinds of access can do this: an arteriovenous fistula, an arteriovenous graft or a large-bore central venous dialysis catheter.

For many years the "Fistula First" policy promoted the AVF for nearly everyone. The KDOQI 2019 update replaced this with a patient-centred approach: an **ESKD Life-Plan** for each patient, choosing the "right access, in the right patient, at the right time, for the right reasons". A fistula remains the preferred access for most patients who will live long enough to use it, but an AVG, a catheter or peritoneal dialysis may be better for some older patients, those with very limited life expectancy or those with poor vessels.

| Access | Advantages | Disadvantages |
|---|---|---|
| AVF | Longest patency once mature, lowest infection and intervention rates, lowest mortality in observational studies | Weeks to months to mature; a substantial proportion never mature; steal; aneurysm |
| AVG | Usable within about 2–4 weeks (some early-cannulation grafts within 24–72 hours); higher maturation success | More stenosis (at the venous anastomosis), thrombosis and infection; shorter patency |
| Tunnelled dialysis catheter | Immediate use; no needling; useful bridge | Highest infection, dysfunction, central stenosis and mortality |
| Non-tunnelled dialysis catheter | Immediate use; bedside insertion | Only for days; high infection; femoral lines limit mobility |`,
      subsections: [
        {
          title: `Planning and vein preservation`,
          content: `Planning should begin well before dialysis is needed: guidelines suggest referral for access when the estimated GFR is falling towards about 15–20 mL/min/1.73 m², or when dialysis is anticipated within roughly 6–12 months, to allow time for creation, maturation and any salvage procedure.

**Vein preservation** is everyone's responsibility in patients with chronic kidney disease:
- Avoid venepuncture and cannulation in the non-dominant arm; use the dorsum of the hand of the dominant arm where possible.
- Avoid PICCs and subclavian catheters altogether.
- If a temporary dialysis catheter is needed, use the right internal jugular vein first.
- Educate the patient to protect the "fistula arm" and to refuse needles in it.

**Pre-operative assessment** includes the history (dominant hand, previous lines, pacemaker, previous access surgery, diabetes, peripheral arterial disease, heart failure), examination (blood pressure in both arms, pulses, Allen test, veins with a tourniquet) and, ideally, duplex ultrasound mapping. Commonly used thresholds are a vein of at least about 2–2.5 mm internal diameter, continuous with the deep system and free of stenosis, and an artery of at least about 2 mm without significant calcification. Arm-to-arm systolic pressure difference above about 20 mmHg suggests proximal arterial stenosis.`,
        },
        {
          title: `Types of autogenous fistula`,
          content: `The general rule is **distal before proximal** and **non-dominant before dominant**, preserving more proximal options for later.

| Fistula | Anastomosis | Notes |
|---|---|---|
| Snuffbox | Distal radial artery to cephalic vein in the anatomical snuffbox | Most distal; small vessels; preserves the whole forearm |
| Radiocephalic (Brescia–Cimino) | Radial artery to cephalic vein at the wrist | First choice; low steal risk; higher primary failure in diabetics, women and the elderly |
| Brachiocephalic | Brachial artery to cephalic vein at the elbow | Better maturation; more steal and higher flows |
| Brachiobasilic (transposed) | Brachial artery to basilic vein, which is mobilised and moved superficially | One- or two-stage; for when the cephalic vein is unusable; longer operation |
| Forearm or thigh loops and other transpositions | Various | Used when standard options are exhausted |

The usual configuration is an **end-of-vein to side-of-artery** anastomosis, which reduces venous hypertension in the hand. The anastomosis is typically 5–7 mm long at the wrist and kept short at the elbow to limit flow and steal. Fine non-absorbable monofilament sutures (6/0 or 7/0 polypropylene) are used under magnification, with careful avoidance of twisting the vein. A thrill should be palpable at the end of the operation.

Regional anaesthesia (brachial plexus block) is advantageous: it produces sympathetic blockade and vasodilatation, and a multicentre randomised trial published in 2021 (the ACCess trial) found better primary patency at 3 months after brachial plexus block than after local infiltration.`,
        },
        {
          title: `Maturation`,
          content: `After creation, high-flow arterial blood dilates the vein and thickens its wall ("arterialisation"), making it large, superficial and robust enough for repeated needling with two large needles. A fistula is mature when it can be cannulated reliably and deliver adequate flows.

The traditional **rule of 6s** describes a mature fistula: flow above about 600 mL/min, diameter at least about 6 mm, depth no more than about 6 mm below the skin, and assessed about 6 weeks after creation. A fistula that has not matured by 6 weeks should be evaluated, usually with duplex ultrasound, rather than simply watched for months.

Causes of **failure to mature** include juxta-anastomotic stenosis (the commonest), inflow arterial disease, a small or diseased vein, accessory or side-branch veins diverting flow, a vein too deep to needle, and central venous stenosis. Treatment includes balloon angioplasty, ligation of side branches, superficialisation of a deep vein, or revision with a more proximal new anastomosis. Exercises such as squeezing a soft ball are commonly advised, although evidence is limited.

**Arteriovenous grafts**, usually expanded polytetrafluoroethylene (ePTFE) 6 mm conduits in a forearm loop or upper-arm configuration, are used when no suitable vein exists. They can be needled after about 2–4 weeks, or earlier with purpose-designed grafts, but they develop intimal hyperplasia at the venous anastomosis that leads to stenosis and thrombosis, and they need more interventions to stay open.`,
        },
        {
          title: `Dialysis catheters`,
          content: `Non-tunnelled dialysis catheters (typically 11.5–13.5 Fr double-lumen) are placed for urgent dialysis. The **right internal jugular vein** is preferred, then the femoral vein, then the left internal jugular; the subclavian veins should be avoided because of stenosis. Femoral catheters must be long enough (usually 20–25 cm in adults) for the tip to reach the IVC, otherwise recirculation is high. Non-tunnelled catheters should be converted to tunnelled catheters or permanent access as soon as possible; guidelines differ, but generally suggest limiting jugular non-tunnelled catheters to about 1–2 weeks and femoral ones to about 5 days or less in ambulant patients.

Tunnelled dialysis catheters have the tip in the upper right atrium. Their lumens are locked between sessions with heparin or citrate solutions at a volume equal to the lumen's fill volume, and these locks must be aspirated, not flushed into the patient, before use.

**Peritoneal dialysis access** deserves mention because it avoids vascular access altogether. A Tenckhoff catheter, placed by open surgery, laparoscopy or a percutaneous Seldinger technique, allows home dialysis without needles, preserves residual kidney function and arm veins, and needs no dialysis machine. Acute peritoneal dialysis, including with improvised catheters where commercial ones are unavailable, has been used successfully for acute kidney injury in children and adults in sub-Saharan Africa. Surgeons should consider it in the access plan rather than defaulting to a catheter.`,
        },
        {
          title: `The patient approaching dialysis`,
          content: `1. Identify progressive CKD early; start vein preservation and education.
2. Agree an ESKD life-plan: haemodialysis, peritoneal dialysis, pre-emptive transplantation or conservative care.
3. Refer for access surgery in time for maturation (as eGFR falls towards 15–20 mL/min/1.73 m² or dialysis is expected within months).
4. Map vessels clinically and with duplex where available; create the most distal feasible fistula in the non-dominant arm.
5. Review at 4–6 weeks; investigate any fistula that is not maturing and salvage early.
6. If urgent dialysis is required before maturation, use a right jugular catheter (tunnelled if dialysis will last more than about 2 weeks), never a subclavian.
7. Once dialysis starts, monitor the access by examination at every session and treat significant stenoses before thrombosis.`,
        },
      ],
    },
    {
      title: `Complications of Dialysis Access`,
      content: `Access dysfunction is a leading cause of hospital admission in haemodialysis patients. The surgeon should know how to examine an access, recognise the complications early and choose between surgical and endovascular treatment.

**Clinical examination of a fistula** is cheap and highly informative:
- A normal fistula has a soft, easily compressible outflow vein, a continuous (systolic and diastolic) thrill at the anastomosis and a continuous low-pitched bruit.
- A **pulsatile, hard outflow with a thrill only in systole** suggests outflow stenosis.
- A **flat, poorly filling vein** that does not augment when the outflow is occluded suggests inflow stenosis.
- **Arm elevation test**: an outflow vein that collapses on elevating the arm is normal; one that stays distended suggests outflow stenosis.
- Prolonged bleeding after needle removal, high venous pressures on dialysis, recirculation and falling dialysis adequacy (Kt/V or urea reduction ratio) are dialysis clues.`,
      subsections: [
        {
          title: `Stenosis and thrombosis`,
          content: `Neointimal hyperplasia is the underlying lesion in most access stenoses: at the juxta-anastomotic segment in radiocephalic fistulas, at the cephalic arch in brachiocephalic fistulas, at the venous anastomosis in grafts, and in central veins after catheters. Clinically significant stenoses should be treated before the access thromboses, usually by **percutaneous balloon angioplasty**, with surgical revision for resistant or recurrent lesions.

A thrombosed access is an urgent problem: the sooner it is treated, ideally within 24–48 hours, the better the chance of salvage and of avoiding a catheter. Options are surgical thrombectomy with revision of the underlying stenosis, or endovascular thrombectomy and angioplasty. A thrombosed graft has a better chance of salvage than a long-thrombosed fistula. The underlying cause must always be sought and corrected, otherwise rethrombosis is almost certain.`,
        },
        {
          title: `Aneurysm, pseudoaneurysm and bleeding`,
          content: `**True aneurysms** of fistulas result from dilatation of the arterialised vein, often at repeated needling sites ("one-site-itis") or proximal to a stenosis. **Pseudoaneurysms** are contained leaks at needle sites, more common in grafts. Most are harmless, but the following are **danger signs** that mean risk of rupture and fatal haemorrhage, and need urgent surgical attention:
- thin, shiny, atrophic or depigmented skin over the aneurysm;
- ulceration, eschar or scab;
- spontaneous bleeding or prolonged bleeding after needling;
- rapid enlargement or signs of infection.

Treatment is aneurysmorrhaphy (plication and excision), interposition grafting, covered stent placement, or ligation. Haemorrhage from a ruptured access is controlled first by firm direct pressure, then by a tourniquet if needed while the patient is moved to theatre; patients and family should be taught this first aid. Rotating cannulation sites (rope-ladder technique) prevents aneurysm formation.`,
        },
        {
          title: `Infection`,
          content: `Fistula infection is uncommon and usually responds to antibiotics, though an infected anastomosis can rupture. Graft infection is more common and serious. Localised infection of a small part of a graft may be treated by excision of the infected segment and bypass through clean tissue; extensive infection, infection of the anastomosis or bacteraemia needs removal of the entire graft. Catheter-related infections in dialysis patients are managed on the principles above, with frequent use of antibiotic locks to salvage tunnelled catheters when access options are scarce, and removal for S. aureus, Pseudomonas, Candida, tunnel infection or persistent bacteraemia. S. aureus, including MRSA, is the leading cause of dialysis catheter bacteraemia and can cause endocarditis, spinal epidural abscess and septic arthritis.`,
        },
        {
          title: `Steal and access-induced distal ischaemia`,
          content: `Some reversal of flow in the artery distal to the anastomosis (physiological "steal") occurs in most fistulas and is harmless. **Haemodialysis access-induced distal ischaemia (HAIDI)**, also called dialysis access steal syndrome, occurs when hand perfusion becomes inadequate. Risk factors include brachial-based access, diabetes, peripheral arterial disease, female sex, advanced age and previous access surgery on the same arm.

| Grade | Clinical features | Usual approach |
|---|---|---|
| 1 | Pale, cool hand without pain | Observe; usually improves |
| 2 | Pain on exertion or during dialysis | Consider intervention if disabling |
| 3 | Rest pain | Intervention needed |
| 4 | Ulceration, necrosis or gangrene | Urgent intervention |

The assessment includes digital pressures and pulse oximetry with and without fistula compression, duplex ultrasound and arteriography to look for an inflow stenosis that can be dilated. Treatment options:
- **Treat inflow arterial stenosis** with angioplasty.
- **Banding or flow reduction** (narrowing the outflow vein near the anastomosis, often guided by flow measurement) for high-flow accesses.
- **DRIL** (distal revascularisation and interval ligation): ligation of the artery just distal to the anastomosis with a bypass from above the fistula to below the ligature; preserves the access and restores hand perfusion in normal- or low-flow accesses.
- **RUDI** (revision using distal inflow) and **PAI** (proximalisation of arterial inflow) as alternatives.
- **Ligation of the access** when the hand is threatened and other options fail or are unavailable; saving the hand comes first.

**Ischaemic monomelic neuropathy** is a distinct emergency: acute pain, weakness and sensory loss in the distribution of several forearm nerves immediately after creation of a brachial-based access, often in diabetic patients, with a warm hand and a palpable radial pulse. It results from ischaemia of the nerves rather than of the hand, and requires immediate ligation of the access to prevent permanent deficit.`,
        },
        {
          title: `Venous hypertension and high-output failure`,
          content: `**Venous hypertension** presents as a swollen, discoloured, sometimes ulcerated arm or hand after access creation. It usually reflects a central venous stenosis or occlusion (from previous catheters) with arterialised flow forced through collaterals, or a side-to-side anastomosis sending flow retrogradely into the hand. Treatment is angioplasty or stenting of the central lesion, ligation of retrograde branches, or, failing those, ligation of the access.

**High-output cardiac failure** may occur with very high-flow accesses (commonly brachial-based, with flows above about 1.5–2 L/min) in patients with limited cardiac reserve. A positive **Nicoladoni–Branham sign** (a fall in heart rate on compressing the fistula) supports the diagnosis. Treatment is flow reduction by banding or revision, or ligation. After successful kidney transplantation, ligation of a high-flow fistula may be considered for cardiac reasons or symptoms.`,
        },
      ],
    },
    {
      title: `Special Patient Groups`,
      content: `General principles apply to all patients, but children, older people, pregnant women and patients with coagulopathy, obesity or renal failure need particular adjustments.`,
      subsections: [
        {
          title: `Neonates and children`,
          content: `- Peripheral access in infants uses scalp, hand, foot and antecubital veins; transillumination and ultrasound help.
- **Intraosseous access** is the default emergency route if venous access is not obtained quickly in a seriously ill child; the proximal tibia is preferred.
- **Umbilical venous catheters** are used in neonates in the first days of life for resuscitation and nutrition; the tip should lie at the junction of the IVC and right atrium, not in the liver, where infusions can cause hepatic necrosis. **Umbilical arterial catheters** are used for monitoring and sampling, with risks of limb and mesenteric ischaemia.
- Central lines in children are commonly femoral (no pneumothorax risk, easy compression) or jugular under general anaesthesia or sedation with ultrasound.
- Catheter sizes are smaller, and the risk of thrombosis relative to vein size is higher; use the smallest catheter that will do the job.
- Long-term access in children (for oncology, intestinal failure or sickle cell disease requiring exchange transfusion) uses Broviac-type tunnelled catheters or ports.
- Paediatric dialysis access usually starts with tunnelled catheters or peritoneal dialysis; fistulas are feasible in older children with adequate vessels.`,
        },
        {
          title: `Older adults`,
          content: `Veins are fragile and skin is thin, so cannulation and securement must be gentle; dementia and delirium increase accidental removal. Central venous catheters carry similar risks to younger adults, but comorbidity makes complications less well tolerated. For dialysis, older patients have more primary fistula failure and shorter survival; the KDOQI life-plan approach may favour a forearm AVF created early, an AVG, a catheter, peritoneal dialysis or conservative kidney management after honest discussion of goals and prognosis.`,
        },
        {
          title: `Pregnancy`,
          content: `Central access in pregnancy is needed for severe sepsis, haemorrhage, cardiac disease, hyperemesis needing nutrition and pre-eclampsia with complications. In late pregnancy, use left lateral tilt to avoid aortocaval compression during insertion; jugular access under ultrasound is generally preferred to femoral because of venous congestion and thrombosis risk in the pelvis and legs, and to subclavian because of pneumothorax. Pregnancy is a prothrombotic state, so catheter-related thrombosis is more likely; LMWH is the anticoagulant of choice and direct oral anticoagulants and warfarin (in the first trimester and near term) are avoided. Chest radiographs for tip confirmation involve trivial fetal dose with shielding, though ultrasound and ECG methods can reduce their need.`,
        },
        {
          title: `Coagulopathy, obesity and other situations`,
          content: `**Coagulopathy**: choose a compressible site (internal jugular or femoral) and ultrasound guidance, and avoid the subclavian route. With real-time ultrasound and an experienced operator, central lines are often placed safely despite moderate derangement of INR or platelets; thresholds for correction vary between guidelines, and routine correction of mildly abnormal tests before ultrasound-guided insertion is often unnecessary. Severe thrombocytopenia may warrant platelet transfusion; discuss with haematology.

**Obesity**: landmarks are lost, veins are deep, and femoral sites are prone to infection; ultrasound guidance and longer needles help.

**SVC obstruction**: upper-body access may be impossible and infusions may not reach the heart; use the femoral route.

**Burns**: lines may need to pass through burned skin early on, but should be resited through unburned skin as soon as possible because of high infection risk.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Vascular access practice in Nigeria and much of West Africa is shaped by late presentation of kidney failure, financial constraints, limited equipment and staff shortages. The principles do not change, but the means of achieving them must adapt.`,
      subsections: [
        {
          title: `Common realities`,
          content: `- Many patients present with acute kidney injury or uraemic end-stage kidney disease and are dialysed first through a non-tunnelled femoral or jugular catheter, sometimes for weeks because tunnelled catheters are expensive and fistula surgery slots are limited.
- Patients often pay for catheters, dialysis sessions and consumables out of pocket, so a catheter infection or a failed fistula has catastrophic financial as well as clinical consequences.
- Ultrasound machines may be shared with radiology or absent at the bedside, so landmark techniques remain necessary skills, while ultrasound training and access should be expanded.
- Chlorhexidine-alcohol, transparent dressings and sutureless securement devices may be intermittently unavailable.
- Reuse of single-use devices and multidose vials, high patient-to-nurse ratios and frequent line manipulation increase infection risk.
- Interventional radiology for angioplasty, thrombectomy and fibrin sheath disruption is limited to a few centres, so surgical revision is the main salvage tool.`,
        },
        {
          title: `Practical adaptations`,
          content: `1. Teach and protect the non-dominant arm of every patient with known chronic kidney disease, in clinics and on the wards.
2. Create fistulas early in patients known to have progressive CKD; a fistula created under local or regional anaesthesia as a day case costs less than weeks of catheter dialysis and its infections.
3. Prefer the right internal jugular to the femoral vein for temporary dialysis catheters in ambulant patients, and move to permanent access promptly.
4. Use landmark techniques carefully when ultrasound is not available: the right internal jugular central approach has a better safety record than blind subclavian puncture for inexperienced operators.
5. Apply a written insertion checklist and maintenance bundle on every ward and ICU, using whichever antiseptic is available (chlorhexidine-alcohol first choice, povidone-iodine in alcohol next).
6. Keep a line register: date and site of insertion, operator, indication, daily review of need, and date and reason for removal. Audit CLABSI per 1,000 catheter-days.
7. Develop a vascular access nurse role and train ward nurses in hub care, flushing, dressings and early recognition of infection.
8. Use intraosseous needles (including manual needles or, in extremis, bone marrow aspiration needles) and venous cutdown in emergencies rather than repeated blind central punctures.
9. Involve patients and families in care and in recognising danger signs of fistula aneurysm, line infection and bleeding.`,
        },
      ],
    },
  ],

  keyPoints: [
    `"Central" describes the position of the catheter tip (SVC, cavo-atrial junction, right atrium or IVC), not the point of entry; a femoral line is central and a midline is not.`,
    `Choose the device to fit the purpose, expected duration, infusate, veins and future needs; frameworks such as MAGIC prevent common errors such as short-term PICCs and PICCs in kidney disease.`,
    `Flow depends on the fourth power of the radius and inversely on length: two large-bore peripheral cannulae resuscitate faster than a standard triple-lumen CVC.`,
    `Intraosseous access is the recommended rescue route in cardiac arrest and shock when venous access fails, in children and adults.`,
    `Real-time ultrasound guidance reduces failed attempts, arterial puncture and pneumothorax and is the standard for internal jugular cannulation.`,
    `Confirm venous placement objectively (ultrasound of the wire, manometry or transduction) before dilating; never let go of the guidewire.`,
    `If a dilator or catheter has entered a major artery, leave it in place and call vascular surgery or interventional radiology; do not pull it out.`,
    `Venous air embolism is treated by occluding the entry point, 100% oxygen, head-down left lateral positioning and aspiration through the catheter; central lines are removed with the patient supine or head-down.`,
    `CLABSI is a surveillance definition; CRBSI is a clinical diagnosis proven by paired cultures (differential time to positivity of at least 2 hours, quantitative cultures or tip culture).`,
    `Insertion bundles (hand hygiene, maximal barriers, chlorhexidine, site choice, daily review of need) prevent most catheter infections; routine line changes and prophylactic antibiotics do not.`,
    `Remove the catheter for shock, tunnel or pocket infection, complicated infection, and S. aureus, Pseudomonas or Candida; salvage with antibiotic locks is an option for selected long-term catheters.`,
    `A catheter-related DVT is anticoagulated for at least 3 months; the catheter can stay if it is working, uninfected and needed.`,
    `For dialysis, an AVF is preferred for most patients, created early, distally and in the non-dominant arm; protect arm veins and avoid PICCs and subclavian lines in CKD.`,
    `Danger signs over a fistula aneurysm (thin shiny skin, ulceration, scab, bleeding) mean risk of fatal rupture and need urgent surgery; ischaemic monomelic neuropathy needs immediate access ligation.`,
  ],

  examTips: [
    `When asked for complications of central venous catheterisation, classify them as immediate (mechanical), early and late (infective, thrombotic, mechanical) and give prevention for each; examiners reward structure.`,
    `Be ready to describe the Seldinger technique step by step and to say how you would confirm venous placement and tip position; "I would get a chest X-ray" alone is not enough.`,
    `Know the difference between CLABSI and CRBSI, the diagnostic criteria for CRBSI, and the organisms that mandate catheter removal.`,
    `In a dialysis access viva, state the order of fistula preference (distal to proximal, non-dominant arm first), the rule of 6s, and the treatment options for steal, including DRIL and banding.`,
    `Distinguish steal syndrome (cold, painful hand) from ischaemic monomelic neuropathy (warm hand with radial pulse, but acute multiple nerve deficit) because their urgency differs.`,
    `Remember the emergency access hierarchy from ATLS: two large-bore peripheral cannulae, then intraosseous or cutdown; and be able to describe a saphenous cutdown at the ankle.`,
    `For Part II, be prepared to discuss how you would set up a CLABSI prevention programme or a vascular access service in a Nigerian hospital, including audit measures.`,
  ],

  clinicalPearls: [
    `Rigors within minutes of flushing a central line strongly suggest an infected catheter; take cultures and plan removal rather than blaming the infusion.`,
    `Positional occlusion of a subclavian catheter that clears when the arm is raised is pinch-off syndrome until proved otherwise; it can progress to fracture and embolisation.`,
    `A left-sided catheter whose tip is angled against the SVC wall on the chest radiograph is at risk of perforation; reposition it so it lies parallel to the wall.`,
    `In haemorrhagic shock the subclavian vein stays open because of its fascial attachments, but the safest quick route for most surgeons is still peripheral, intraosseous or a femoral line.`,
    `A hard, pulsatile fistula with a systolic-only thrill means outflow stenosis; a soft, flat fistula that does not augment means inflow trouble.`,
    `Always aspirate the heparin or citrate lock from a dialysis catheter before using it; flushing it into a patient can cause bleeding or arrhythmia.`,
    `The best way to protect a future fistula is a simple notice: "No needles in this arm", taught to the patient and the nurses.`,
    `When a catheter will flush but not aspirate, think fibrin tail or tip against the wall before you think thrombosis; change position first, then consider alteplase.`,
  ],

  commonMistakes: [
    `Dilating the track before confirming that the guidewire is in the vein, turning a needle puncture of the carotid artery into a major arterial injury.`,
    `Pulling out a large catheter that has been placed in the carotid or subclavian artery instead of leaving it in place and calling for vascular or endovascular help.`,
    `Placing PICCs or subclavian catheters in patients with chronic kidney disease, destroying the veins needed for future fistulas and causing central venous stenosis.`,
    `Changing central lines routinely at fixed intervals or over a guidewire to "prevent infection", which adds mechanical risk without benefit.`,
    `Keeping an infected catheter in a patient with S. aureus or Candida bloodstream infection, or treating S. aureus bacteraemia for less than 14 days without echocardiography.`,
    `Removing a central line with the patient sitting up, risking venous air embolism.`,
    `Watching a non-maturing fistula for months instead of investigating it at about 6 weeks, leaving the patient dependent on a catheter.`,
    `Treating a fistula aneurysm with thin, shiny or scabbed overlying skin as a routine outpatient matter when it is at risk of fatal rupture.`,
    `Pulling out a cannula as soon as a vesicant extravasation is noticed, instead of first aspirating through it, and referring a large extravasation to plastic surgery only after necrosis has declared itself.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Seldinger SI. Catheter replacement of the needle in percutaneous arteriography: a new technique. Acta Radiologica. 1953;39(5):368–376.`,
    `Brescia MJ, Cimino JE, Appel K, Hurwich BJ. Chronic hemodialysis using venipuncture and a surgically created arteriovenous fistula. New England Journal of Medicine. 1966;275(20):1089–1092.`,
    `Pronovost P, Needham D, Berenholtz S, et al. An intervention to decrease catheter-related bloodstream infections in the ICU. New England Journal of Medicine. 2006;355(26):2725–2732.`,
    `Mermel LA, Allon M, Bouza E, et al. Clinical practice guidelines for the diagnosis and management of intravascular catheter-related infection: 2009 update by the Infectious Diseases Society of America. Clinical Infectious Diseases. 2009;49(1):1–45.`,
    `O'Grady NP, Alexander M, Burns LA, et al. Guidelines for the prevention of intravascular catheter-related infections. Clinical Infectious Diseases. 2011;52(9):e162–e193.`,
    `Parienti JJ, Mongardon N, Mégarbane B, et al. Intravascular complications of central venous catheterization by insertion site. New England Journal of Medicine. 2015;373(13):1220–1229.`,
    `Chopra V, Flanders SA, Saint S, et al. The Michigan Appropriateness Guide for Intravenous Catheters (MAGIC): results from a multispecialty panel using the RAND/UCLA appropriateness method. Annals of Internal Medicine. 2015;163(6 Suppl):S1–S40.`,
    `American Society of Anesthesiologists Task Force on Central Venous Access. Practice guidelines for central venous access 2020. Anesthesiology. 2020;132(1):8–43.`,
    `Lok CE, Huber TS, Lee T, et al. KDOQI clinical practice guideline for vascular access: 2019 update. American Journal of Kidney Diseases. 2020;75(4 Suppl 2):S1–S164.`,
    `Schmidli J, Widmer MK, Basile C, et al. Vascular access: 2018 clinical practice guidelines of the European Society for Vascular Surgery (ESVS). European Journal of Vascular and Endovascular Surgery. 2018;55(6):757–818.`,
    `National Institute for Clinical Excellence. Guidance on the use of ultrasound locating devices for placing central venous catheters. Technology Appraisal Guidance TA49. London: NICE; 2002.`,
    `Kearon C, Akl EA, Ornelas J, et al. Antithrombotic therapy for VTE disease: CHEST guideline and expert panel report. Chest. 2016;149(2):315–352.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist arrives with a pulse of 140/min, blood pressure 70/40 mmHg and an unstable pelvic fracture. Two attempts at antecubital cannulation have failed. The resident has a central line kit and an intraosseous driver available. What is the most appropriate next step for vascular access?`,
      options: [
        `Insert a triple-lumen catheter into the right subclavian vein by landmark technique`,
        `Insert an intraosseous needle into the proximal humerus or tibia`,
        `Perform a cutdown on the brachial artery`,
        `Insert a right femoral venous triple-lumen catheter`,
        `Make a third attempt at peripheral cannulation with a 22G cannula`,
      ],
      correctAnswer: 1,
      explanation: `When peripheral access fails in shock, ATLS and resuscitation guidance recommend intraosseous access or venous cutdown as the rapid rescue routes. The humerus is a good site in adults, and with a pelvic fracture an upper-limb site avoids infusing below possible venous injury. A triple-lumen catheter has long narrow lumens with poor flow, and a blind subclavian puncture in a shocked patient is slow and risky. A femoral line drains below a pelvic injury. A 22G cannula cannot deliver resuscitation volumes. Cutdown is onto a vein, never an artery.`,
    },
    {
      id: 'q2',
      question: `During an ultrasound-guided right internal jugular catheterisation in a ventilated, hypoxic patient, dark blood is aspirated and the guidewire passes easily. Before passing the dilator, what is the best way to confirm that the wire is in the vein?`,
      options: [
        `Judge the colour of the aspirated blood`,
        `Observe whether the blood flows in a pulsatile manner from the needle hub`,
        `Obtain a chest radiograph with the wire in place`,
        `Visualise the wire within the internal jugular vein on ultrasound in long axis`,
        `Check the oxygen saturation on the pulse oximeter`,
      ],
      correctAnswer: 3,
      explanation: `Seeing the guidewire lying within the internal jugular vein in long axis on ultrasound, away from the carotid, is a quick and reliable objective confirmation before dilation. In hypoxic and hypotensive patients arterial blood may look dark and flow without pulsation, so colour and pulsatility are unreliable. A radiograph delays the procedure and cannot distinguish an artery from a vein adjacent to it. Pulse oximetry says nothing about where the wire lies. Confirmation matters because dilating an artery turns a small puncture into a major injury.`,
    },
    {
      id: 'q3',
      question: `While inserting a left subclavian line, a 12 Fr dialysis catheter is advanced fully. Bright red pulsatile blood fills the lumens and the transduced trace shows an arterial waveform. The patient is stable. What should be done next?`,
      options: [
        `Leave the catheter in place, secure it and call vascular surgery or interventional radiology`,
        `Remove the catheter and apply firm pressure above the clavicle for 10 minutes`,
        `Remove the catheter and insert a chest drain prophylactically`,
        `Use the catheter for dialysis because flows will be good`,
        `Withdraw the catheter by 5 cm and observe for bleeding`,
      ],
      correctAnswer: 0,
      explanation: `A large-bore catheter in the subclavian artery must not be pulled out: the artery lies behind the clavicle and cannot be compressed, so removal risks massive haemothorax, false aneurysm or arteriovenous fistula. The catheter should stay in place as a plug while vascular surgery or interventional radiology plan open repair, a closure device or a covered stent, usually after CT angiography. Compression above the clavicle is ineffective. Partial withdrawal still opens the arteriotomy. Using it for dialysis is dangerous and inappropriate. A prophylactic drain does not address the arterial injury.`,
    },
    {
      id: 'q4',
      question: `A 60-year-old man has a right internal jugular catheter removed while he sits upright in a chair. Seconds later he becomes acutely breathless, hypotensive and confused, and a churning murmur is heard over the precordium. Which immediate measure is most appropriate?`,
      options: [
        `Give intravenous furosemide for acute pulmonary oedema`,
        `Start thrombolysis for massive pulmonary embolism`,
        `Sit him further upright and give nebulised salbutamol`,
        `Arrange an urgent CT pulmonary angiogram`,
        `Occlude the insertion site, give 100% oxygen and place him head-down in the left lateral position`,
      ],
      correctAnswer: 4,
      explanation: `Sudden collapse with a mill-wheel murmur during removal of a central line in an upright patient is venous air embolism. The immediate steps are to stop further entry by covering the site with an occlusive dressing, give 100% oxygen, and position the patient head-down and left lateral to trap air in the right atrium, with aspiration if a catheter remains and CPR if needed. Thrombolysis treats thrombus, not air. Diuretics and bronchodilators are irrelevant. CT delays treatment. Removal should have been done supine or head-down.`,
    },
    {
      id: 'q5',
      question: `A 47-year-old woman receiving home parenteral nutrition through a tunnelled cuffed catheter develops rigors soon after a flush. Paired blood cultures grow Candida albicans from both samples, the catheter culture becoming positive 3 hours earlier. She is haemodynamically stable. What is the most appropriate management of the catheter?`,
      options: [
        `Keep the catheter and treat with an antifungal lock alone`,
        `Exchange the catheter over a guidewire and give oral fluconazole`,
        `Remove the catheter, give systemic antifungal therapy and arrange an eye examination`,
        `Keep the catheter and give systemic antifungal therapy for 7 days`,
        `Remove the catheter only if a second set of cultures is positive`,
      ],
      correctAnswer: 2,
      explanation: `The differential time to positivity of over 2 hours strongly supports catheter-related candidaemia. Candida forms resistant biofilm, so guidelines mandate catheter removal plus systemic antifungal therapy (often an echinocandin initially) continued for 14 days after the first negative blood culture, with dilated fundoscopy to exclude endophthalmitis. Salvage with a lock or guidewire exchange leaves the biofilm in place and fails. Seven days is too short, and waiting for further positive cultures delays source control in an infection with high mortality.`,
    },
    {
      id: 'q6',
      question: `An ICU audit at a Nigerian teaching hospital shows a high CLABSI rate. Which intervention is most strongly supported by evidence to reduce it?`,
      options: [
        `An insertion bundle with hand hygiene, maximal barriers, chlorhexidine antisepsis, site selection and daily review of need`,
        `Routine replacement of all central lines every 7 days`,
        `Prophylactic intravenous vancomycin at the time of insertion`,
        `Routine guidewire exchange of catheters every 72 hours`,
        `Application of antibiotic ointment to all insertion sites`,
      ],
      correctAnswer: 0,
      explanation: `The Keystone ICU project showed that a bundle of hand hygiene, full barrier precautions, chlorhexidine antisepsis, avoiding the femoral site and daily review of need, supported by a checklist and feedback, produces large and sustained reductions in catheter infections. Routine replacement and scheduled guidewire exchanges do not reduce infection and add mechanical risk. Prophylactic systemic antibiotics are not recommended and drive resistance. Antibiotic ointment at insertion sites promotes fungal colonisation and resistance and is not recommended for standard CVCs.`,
    },
    {
      id: 'q7',
      question: `A 54-year-old man with diabetic kidney disease, eGFR 22 mL/min/1.73 m², needs a 6-week course of intravenous antibiotics for osteomyelitis of the foot. Peripheral access is difficult. Which device is most appropriate?`,
      options: [
        `A PICC in the non-dominant arm`,
        `A left subclavian non-tunnelled triple-lumen catheter`,
        `A small-bore tunnelled right internal jugular catheter`,
        `A midline catheter in the basilic vein`,
        `A femoral non-tunnelled catheter`,
      ],
      correctAnswer: 2,
      explanation: `He has advanced CKD and will probably need dialysis, so his arm veins and central veins must be preserved for a future fistula. Guidance such as MAGIC and KDOQI advises avoiding PICCs and subclavian catheters in such patients and using a small-bore tunnelled jugular catheter when central access is needed for weeks. A PICC or midline damages the arm veins needed for access. A subclavian catheter risks central venous stenosis. A femoral non-tunnelled catheter is unsuitable for six weeks because of infection and thrombosis.`,
    },
    {
      id: 'q8',
      question: `A 39-year-old woman's right subclavian port has become difficult to flush. Occlusion is worse when her arm is by her side and improves when she raises it above her head. The chest radiograph shows narrowing of the catheter between the clavicle and first rib. What is the most likely diagnosis?`,
      options: [
        `Fibrin sheath around the catheter tip`,
        `Catheter-related thrombosis of the subclavian vein`,
        `Drug precipitate in the catheter lumen`,
        `Migration of the catheter tip into the internal jugular vein`,
        `Pinch-off syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Positional occlusion that changes with arm movement and radiographic narrowing of the catheter in the costoclavicular space indicate pinch-off syndrome, caused by a subclavian catheter inserted too medially. It can progress to catheter fracture and embolisation, so the catheter should be removed or replaced, often through a more lateral or jugular route. A fibrin sheath causes withdrawal occlusion but is not positional. Thrombosis and precipitates do not vary with arm position. Tip migration would be visible on the radiograph.`,
    },
    {
      id: 'q9',
      question: `A 62-year-old man with known chronic kidney disease is referred for haemodialysis access. He is right-handed, his eGFR is 16 mL/min/1.73 m², and duplex mapping shows a 2.8 mm cephalic vein at the left wrist and a healthy radial artery. What is the most appropriate first access?`,
      options: [
        `Left brachiocephalic fistula`,
        `Left radiocephalic fistula`,
        `Left forearm loop PTFE graft`,
        `Tunnelled right internal jugular dialysis catheter`,
        `Right radiocephalic fistula`,
      ],
      correctAnswer: 1,
      explanation: `Access planning follows distal before proximal and non-dominant before dominant. With a suitable vein over 2–2.5 mm and a healthy artery at the left (non-dominant) wrist, a radiocephalic fistula is the first choice: it preserves proximal options, has low steal risk and good long-term patency once mature. A brachiocephalic fistula sacrifices the forearm unnecessarily. A graft is reserved for when no suitable vein exists. A catheter carries high infection risk. The right arm is dominant and should be kept for later.`,
    },
    {
      id: 'q10',
      question: `Six weeks after a left radiocephalic fistula, the dialysis nurse cannot needle the vein. On examination the fistula is soft and barely palpable; the thrill is weak at the wrist. What is the most appropriate next step?`,
      options: [
        `Continue observing for another 3 months`,
        `Ligate the fistula and create a graft`,
        `Start dialysis using the fistula with smaller needles`,
        `Request duplex ultrasound to look for juxta-anastomotic stenosis or side branches`,
        `Create a contralateral fistula immediately`,
      ],
      correctAnswer: 3,
      explanation: `A fistula that is not mature at about 6 weeks should be evaluated rather than watched. Duplex ultrasound identifies treatable causes, most often juxta-anastomotic stenosis, inflow disease, or accessory veins diverting flow, which can be corrected by angioplasty, branch ligation or proximal revision. Prolonged observation leaves the patient dependent on a catheter. Needling an immature vein causes haematoma and thrombosis. Abandoning the fistula for a graft or new fistula is premature before salvage is considered.`,
    },
    {
      id: 'q11',
      question: `Two days after creation of a left brachiocephalic fistula, a 64-year-old diabetic woman develops severe forearm and hand pain, weakness of finger flexion and extension and numbness in the median, ulnar and radial territories. The hand is warm and the radial pulse is palpable. What is the most appropriate management?`,
      options: [
        `Banding of the fistula outflow under duplex control`,
        `Distal revascularisation and interval ligation (DRIL)`,
        `Analgesia and observation for spontaneous recovery`,
        `Immediate ligation of the fistula`,
        `Nerve conduction studies and review in 6 weeks`,
      ],
      correctAnswer: 3,
      explanation: `Acute multiple forearm nerve deficits immediately after a brachial-based access in a diabetic patient, with a warm hand and a palpable pulse, is ischaemic monomelic neuropathy. The nerves, not the hand, are ischaemic, and the deficit becomes permanent unless the access is ligated at once. Banding and DRIL are treatments for classical steal with a cold, painful hand and are too slow or uncertain here. Observation or delayed nerve studies risk irreversible paralysis and sensory loss.`,
    },
    {
      id: 'q12',
      question: `A 58-year-old man has a left brachiocephalic fistula with normal flow. He reports a cold, pale left hand with pain at rest; digital pressures improve markedly when the fistula is compressed. Angiography shows no inflow stenosis. He depends on this access. Which operation best preserves both hand and access?`,
      options: [
        `Distal revascularisation and interval ligation (DRIL)`,
        `Ligation of the fistula`,
        `Balloon angioplasty of the brachial artery`,
        `Thrombectomy of the fistula`,
        `Conversion to a forearm loop graft`,
      ],
      correctAnswer: 0,
      explanation: `Grade 3 access-induced ischaemia (rest pain) needs intervention. With normal rather than high flow and no inflow stenosis, DRIL restores hand perfusion by bypassing from above the anastomosis to below a ligature on the distal artery, while keeping the access. Banding suits high-flow accesses. Ligation saves the hand but sacrifices the fistula and is a last resort. Angioplasty has no stenosis to treat. Thrombectomy is irrelevant to a patent fistula, and a new graft does not address the steal.`,
    },
    {
      id: 'q13',
      question: `A 50-year-old man on haemodialysis has a large aneurysm in his forearm fistula. The overlying skin is thin, shiny and has a small dark scab. He is otherwise well. What is the most appropriate management?`,
      options: [
        `Reassure him and review in the clinic in 3 months`,
        `Apply a compression bandage and continue needling the aneurysm`,
        `Prescribe topical antibiotic to the scab`,
        `Needle the aneurysm only with smaller needles`,
        `Arrange urgent surgical repair of the aneurysm`,
      ],
      correctAnswer: 4,
      explanation: `Thin, shiny skin and a scab or eschar over a fistula aneurysm are danger signs of impending rupture, which can cause fatal haemorrhage within minutes. He needs urgent surgical repair, such as aneurysmorrhaphy, excision with interposition or ligation, and needling over the aneurysm must stop. Reassurance and routine review ignore the risk. Compression and continued needling worsen skin breakdown. Topical antibiotics do not address the threatened skin. He and his family should also be taught first aid for bleeding.`,
    },
    {
      id: 'q14',
      question: `A 35-year-old man with acute kidney injury needs urgent haemodialysis for hyperkalaemia and pulmonary oedema. He is expected to recover renal function. Which site is preferred for a non-tunnelled dialysis catheter?`,
      options: [
        `Left subclavian vein`,
        `Right internal jugular vein`,
        `Left internal jugular vein`,
        `Right subclavian vein`,
        `Cephalic vein at the elbow`,
      ],
      correctAnswer: 1,
      explanation: `The right internal jugular vein offers a straight path to the SVC and right atrium, good flows, low malposition and dysfunction rates, and compressibility; it is the preferred site for temporary dialysis catheters. The left internal jugular has a tortuous course with more dysfunction. Subclavian sites cause central venous stenosis, which may jeopardise future arm access even if recovery is expected, and are avoided. A peripheral arm vein cannot support dialysis flows. The femoral vein is an acceptable alternative in a patient in pulmonary oedema who cannot lie flat.`,
    },
    {
      id: 'q15',
      question: `A 44-year-old woman has a functioning PICC for chemotherapy. She develops arm swelling and duplex ultrasound confirms axillary vein thrombosis. The catheter flushes and aspirates normally, is not infected, and she needs 3 more months of chemotherapy. What is the best management?`,
      options: [
        `Remove the PICC immediately and give no anticoagulation`,
        `Remove the PICC and start thrombolysis`,
        `Keep the PICC and anticoagulate for at least 3 months and while it remains`,
        `Keep the PICC and observe without anticoagulation`,
        `Exchange the PICC over a guidewire for a larger catheter`,
      ],
      correctAnswer: 2,
      explanation: `Guidelines advise anticoagulation for at least 3 months for catheter-related upper-limb DVT, and the catheter may remain if it is functional, correctly placed, uninfected and still needed, as here; anticoagulation continues while it stays in. Removing it without anticoagulation leaves the thrombosis untreated and costs her access. Thrombolysis is reserved for severe or limb-threatening cases. Observation without treatment risks propagation and embolism. A larger catheter would worsen the problem. LMWH is often chosen in cancer.`,
    },
    {
      id: 'q16',
      question: `A triple-lumen subclavian catheter flushes easily but no blood can be aspirated from the distal lumen. The chest radiograph shows a correct tip position. Changing the patient's position does not help. What is the most appropriate next step to restore function?`,
      options: [
        `Force a flush with a 2 mL syringe to dislodge the obstruction`,
        `Remove the catheter and insert a new one at the same site`,
        `Instil alteplase 2 mg in 2 mL into the lumen and leave it to dwell`,
        `Exchange the catheter over a guidewire immediately`,
        `Start systemic heparin infusion`,
      ],
      correctAnswer: 2,
      explanation: `Withdrawal occlusion with correct tip position and no positional change suggests a fibrin tail or thrombus at the tip. Instilling alteplase 2 mg in 2 mL into the affected lumen and leaving it for 30–120 minutes, repeated once if needed, restores patency in most cases. A small syringe generates very high pressure and can rupture the catheter. Removal or guidewire exchange are unnecessary as first steps when thrombolytic clearance is simple. Systemic heparin does not clear an occluded lumen and adds bleeding risk.`,
    },
    {
      id: 'q17',
      question: `A 3-year-old child in septic shock has no venous access after two minutes of attempts. Which is the most appropriate site for intraosseous access?`,
      options: [
        `The anterior iliac crest`,
        `The sternum`,
        `The distal radius`,
        `The proximal tibia, on the flat anteromedial surface below the tibial tuberosity`,
        `The calcaneus`,
      ],
      correctAnswer: 3,
      explanation: `In children the proximal tibia is the preferred intraosseous site: its anteromedial surface 1–2 cm below and medial to the tibial tuberosity is flat, superficial, easy to identify and away from the growth plate and resuscitation activity. The sternum is avoided in young children because of thin bone and risk to mediastinal structures. The iliac crest is thick and difficult to enter. The distal radius and calcaneus are not standard sites. Intraosseous access should be used early when venous access fails.`,
    },
    {
      id: 'q18',
      question: `A ventilated patient has a right internal jugular catheter inserted after three needle passes. An hour later his peak airway pressures rise and his saturation falls to 85%. Breath sounds are reduced on the right and he becomes hypotensive. What is the most appropriate immediate action?`,
      options: [
        `Arrange a CT scan of the chest`,
        `Remove the central venous catheter`,
        `Increase the ventilator PEEP`,
        `Decompress the right chest and insert a chest drain`,
        `Start a noradrenaline infusion`,
      ],
      correctAnswer: 3,
      explanation: `Rising airway pressures, hypoxia, reduced breath sounds and hypotension after a jugular line with multiple passes indicate a tension pneumothorax, which positive-pressure ventilation enlarges quickly. Immediate decompression followed by a chest drain is needed; ultrasound can confirm absent lung sliding without delay. CT wastes time in an unstable patient. Removing the catheter does not treat the pneumothorax. Increasing PEEP worsens tension. Vasopressors mask, but do not reverse, obstructive shock.`,
    },
    {
      id: 'q19',
      question: `A haemodialysis patient has a brachiocephalic fistula. On examination the outflow vein is firm and pulsatile, the thrill is present only in systole, and it stays distended when the arm is elevated. Venous pressures during dialysis are high. What is the most likely problem?`,
      options: [
        `Inflow arterial stenosis`,
        `Normal mature fistula`,
        `Steal syndrome`,
        `Infection of the fistula`,
        `Outflow venous stenosis, such as at the cephalic arch`,
      ],
      correctAnswer: 4,
      explanation: `A hard pulsatile outflow, a thrill confined to systole, failure of the vein to collapse on arm elevation and high dialysis venous pressures all point to outflow stenosis; in brachiocephalic fistulas the cephalic arch is a classic site. A normal fistula is soft with a continuous thrill. Inflow stenosis gives a flat, poorly augmenting vein. Steal produces hand ischaemia, not these signs. Infection presents with erythema, pain and fever. The lesion should be confirmed and treated, usually by angioplasty, before the fistula thromboses.`,
    },
    {
      id: 'q20',
      question: `A post-insertion chest radiograph after a left internal jugular catheter shows the tip lying in the SVC and abutting its right lateral wall at a steep angle. The patient is well. What is the main concern and appropriate response?`,
      options: [
        `Arrhythmia; withdraw the catheter into the brachiocephalic vein`,
        `Risk of vessel wall erosion and perforation; reposition so the tip lies parallel to the wall`,
        `Pneumothorax; insert a chest drain`,
        `Arterial placement; leave in place and call vascular surgery`,
        `No concern; use the catheter as placed`,
      ],
      correctAnswer: 1,
      explanation: `Left-sided catheters traverse the horizontal left brachiocephalic vein and their tips may abut the SVC wall at a steep angle, which risks erosion, perforation, hydrothorax and mediastinal extravasation. The tip should be adjusted so it lies parallel to the wall in the lower SVC. A tip in the SVC is not a cause of arrhythmia, and withdrawing it into the brachiocephalic vein would increase thrombosis risk. Nothing suggests pneumothorax or arterial placement. Ignoring the angle risks a serious late complication.`,
    },
    {
      id: 'q21',
      question: `A patient with a short-term non-tunnelled jugular catheter has fever. Paired blood cultures grow Staphylococcus aureus; the catheter is removed and transoesophageal echocardiography is normal. Fever and bacteraemia resolve within 48 hours. He has no prosthetic material. What is the minimum duration of antibiotic therapy?`,
      options: [
        `3 days`,
        `5 days`,
        `7 days`,
        `4–6 weeks`,
        `14 days`,
      ],
      correctAnswer: 4,
      explanation: `Uncomplicated S. aureus catheter-related bacteraemia, defined by catheter removal, endocarditis excluded, no implanted prosthesis, and fever and bacteraemia resolving within 72 hours, needs at least 14 days of intravenous therapy. Three to seven days is adequate for some coagulase-negative staphylococcal infections but carries high relapse and metastatic infection rates with S. aureus. Four to six weeks is for complicated infection, such as endocarditis, septic thrombosis or persistent bacteraemia. Echocardiography is mandatory in all S. aureus bacteraemia.`,
    },
    {
      id: 'q22',
      question: `A house officer is about to insert a radial arterial line for an ICU patient on vasopressors. Which measure most reduces the risk of hand ischaemia?`,
      options: [
        `Using a 16G cannula to reduce kinking`,
        `Using a 20G cannula and limiting the duration of cannulation`,
        `Relying on a normal modified Allen test`,
        `Choosing the brachial artery instead of the radial`,
        `Flushing the line with heparin by bolus every hour`,
      ],
      correctAnswer: 1,
      explanation: `Ischaemic complications of radial cannulation are reduced by using a small cannula relative to the artery, limiting duration and monitoring the hand, removing the line promptly if perfusion falls. The modified Allen test predicts ischaemia poorly and cannot be relied on alone. A 16G cannula occupies more of the lumen and increases thrombosis. The brachial artery is often an end artery to the forearm and is riskier. Hourly heparin boluses are not standard and add bleeding risk without proven benefit.`,
    },
    {
      id: 'q23',
      question: `A 4-day-old preterm neonate has an umbilical venous catheter for parenteral nutrition. The radiograph shows the tip within the liver shadow below the diaphragm. What is the correct action?`,
      options: [
        `Reposition or replace it so the tip lies at the junction of the IVC and right atrium, avoiding hepatic infusion`,
        `Use the catheter as placed because umbilical lines are central`,
        `Advance the catheter blindly by 3 cm without further imaging`,
        `Convert it to an arterial line`,
        `Leave it in place but infuse only dextrose 50%`,
      ],
      correctAnswer: 0,
      explanation: `An umbilical venous catheter tip within the liver, typically in the portal system or ductus venosus region, risks hepatic necrosis, portal vein thrombosis and extravasation of hypertonic nutrition. The tip should lie at the junction of the IVC and right atrium; if it cannot be repositioned safely it should be withdrawn to a low position for short-term use or replaced. Using it as placed is unsafe. Blind advancement without imaging risks malposition, and a vein cannot become an arterial line. Concentrated dextrose increases hepatic injury.`,
    },
    {
      id: 'q24',
      question: `A 26-year-old woman at 34 weeks' gestation with severe sepsis needs a central venous catheter for vasopressors. Which approach is most appropriate?`,
      options: [
        `Femoral vein with the patient flat on her back`,
        `Left subclavian vein by landmark technique`,
        `Ultrasound-guided right internal jugular vein with left lateral tilt`,
        `External jugular vein with a peripheral cannula`,
        `Defer central access until after delivery`,
      ],
      correctAnswer: 2,
      explanation: `In late pregnancy the ultrasound-guided right internal jugular vein is preferred: it is compressible, visible and avoids pelvic venous congestion. Left lateral tilt prevents aortocaval compression, which would worsen hypotension when lying flat. The femoral route has higher thrombosis risk in this prothrombotic state and is awkward with a gravid uterus. A blind subclavian puncture adds pneumothorax risk. An external jugular cannula is not central and is unsuitable for vasopressors. Deferring access delays treatment of septic shock.`,
    },
    {
      id: 'q25',
      question: `A haemodialysis patient with a tunnelled right internal jugular catheter presents with fever and redness, tenderness and pus along the subcutaneous tunnel 4 cm from the exit site. Blood cultures are pending. He has no other usable access at present. What is the most appropriate management of the catheter?`,
      options: [
        `Keep the catheter and treat with an antibiotic lock alone`,
        `Exchange the catheter over a guidewire through the same tunnel`,
        `Keep the catheter and give oral antibiotics`,
        `Remove the catheter, give systemic antibiotics and place new access at a different site once bacteraemia clears`,
        `Apply topical antiseptic to the exit site and review in a week`,
      ],
      correctAnswer: 3,
      explanation: `Tunnel infection, with erythema, tenderness or pus more than 2 cm from the exit site, cannot be cured with the catheter in place, and guidelines mandate removal with systemic antibiotics. New access should be placed at a different site, ideally after blood cultures clear, with temporary access if dialysis is urgent. Antibiotic locks treat intraluminal infection only and do not reach the tunnel. Guidewire exchange through an infected tunnel reintroduces the organism. Oral antibiotics and topical antiseptic are inadequate for a deep infection with fever.`,
    },
  ],
};

export default article;
