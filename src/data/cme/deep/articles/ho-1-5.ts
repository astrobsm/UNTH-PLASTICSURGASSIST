import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Operating Theatre Etiquette, Asepsis and Sterile Technique`,

  overview: `Every house officer will spend part of the internship year in the operating theatre, usually as the second or third pair of hands, sometimes as the only assistant at an emergency laparotomy at two in the morning, and increasingly as the operator for minor procedures under local anaesthesia. The theatre is the one place in the hospital where a single careless movement by the most junior person present can harm a patient who is asleep and cannot protect himself. A bare hand that brushes a drape, a mask worn below the nose, a gown that touches the back wall, an uncounted swab or a needle passed hand to hand can each translate into a surgical site infection, a retained foreign body, a burn or a blood-borne virus infection in a colleague.

Surgical site infection (SSI) is the commonest healthcare-associated infection in low- and middle-income countries, and its consequences in our setting are heavy: longer admission, repeated dressings and debridements, failed repairs, exposed implants and flaps, out-of-pocket costs that fall on families, and deaths from sepsis. Most of the measures that prevent it are not expensive. They are habits: how you dress, how you wash, how you put on a gown and gloves, how you prepare the skin, how you behave around a sterile field, and whether you have the courage to say "I think that is contaminated" to a senior colleague.

This lecture starts with why asepsis matters and how wounds become infected, then works through theatre design and traffic, attire, surgical hand antisepsis, gowning and gloving, patient skin preparation and draping, the rules of the sterile field and how to manage a breach, sterilisation and decontamination, the WHO Surgical Safety Checklist and counts, the practical craft of assisting, occupational hazards including sharps injuries and diathermy, special patient groups, aseptic technique outside theatre, and practice when water, power, linen or gloves are in short supply. It ends with the professional behaviour that makes a junior doctor welcome in any theatre.

By the end of your theatre rotation you should be able to walk into any operating suite in Nigeria, dress and scrub correctly without supervision, gown and glove by the closed technique, prepare and drape a simple field, recognise and correct a break in asepsis, take part in the checklist, assist safely and usefully, and know exactly what to do in the first hour after a needlestick injury.`,

  learningObjectives: [
    `Define surgical site infection using the CDC criteria, classify operative wounds into clean, clean-contaminated, contaminated and dirty, and list the patient, procedural and environmental factors that raise SSI risk`,
    `Describe the zones, ventilation and traffic rules of an operating suite and explain how people and doors, rather than walls and floors, are the main source of airborne contamination`,
    `Perform surgical hand antisepsis by either the antiseptic soap or the alcohol-based handrub method, and gown and glove by the closed technique, including a safe glove change during an operation`,
    `Prepare and drape the operative site correctly, choosing an appropriate antiseptic for skin, mucosa, the face and the neonate, and explain the fire risk of alcohol-based preparations`,
    `Apply the rules of the sterile field, recognise breaches of asepsis, and correct them promptly and without blame`,
    `Explain the Spaulding classification, the main methods of sterilisation and how sterility is verified, and recognise when an instrument set must not be used`,
    `Take an active part in the WHO Surgical Safety Checklist, swab and instrument counts and specimen handling`,
    `Assist effectively at operations (retraction, suction, cutting, diathermy and instrument handling) while practising sharps safety`,
    `Manage an occupational blood or body fluid exposure in the first hour, including the indications for HIV and hepatitis B post-exposure prophylaxis`,
    `Adapt aseptic practice safely to resource-limited conditions and to procedures performed outside theatre, using aseptic non-touch technique`,
  ],

  sections: [
    {
      title: `Why Asepsis Matters: Surgical Site Infection`,
      content: `**Asepsis** is the state of being free from pathogenic micro-organisms; **aseptic technique** is the set of practices that keeps micro-organisms out of a wound, a sterile body cavity or a sterile device. It is different from **antisepsis**, which means killing or inhibiting organisms on living tissue (for example skin preparation with chlorhexidine), and from **sterilisation**, which means destroying all micro-organisms, including bacterial spores, on an inanimate object. **Disinfection** removes most pathogens but not necessarily spores. The history is short: Semmelweis showed in the 1840s that handwashing reduced puerperal fever, and Lister introduced carbolic acid antisepsis in the 1860s. Modern aseptic surgery, with steam-sterilised instruments, gowns, gloves and masks, is barely more than a century old.

Theatre discipline exists mainly to prevent surgical site infection, but it also prevents retained items, wrong-site surgery, burns and injury to staff. These are covered later; this section deals with infection.`,
      subsections: [
        {
          title: `CDC definitions of surgical site infection`,
          content: `The United States Centers for Disease Control and Prevention (CDC) definitions are used worldwide for surveillance. An SSI occurs within 30 days of the operation, or within 90 days for certain specified procedures (many of them implant operations such as joint replacement and breast prostheses; the current surveillance manual lists which), and is classified by depth.

| Type | Tissue involved | Typical findings |
| --- | --- | --- |
| Superficial incisional | Skin and subcutaneous tissue of the incision | Pus from the incision, redness, swelling, tenderness, wound deliberately opened |
| Deep incisional | Fascia and muscle layers | Pus from the deep layers, dehiscence with fever or pain, abscess on examination or imaging |
| Organ/space | Any part of the anatomy opened or manipulated other than the incision | Intra-abdominal or pelvic abscess, empyema, anastomotic leak with collection, infected joint |

A stitch abscess confined to the suture points and simple cellulitis without other features are not counted as SSI under these definitions. In practice, most SSIs present after discharge, so a ward team that only looks at wounds during admission will underestimate its own infection rate.`,
        },
        {
          title: `The burden, globally and in Nigeria`,
          content: `The World Health Organization reports that SSI is the most frequently surveyed and most frequent healthcare-associated infection in low- and middle-income countries, and that the proportion of surgical patients who acquire an SSI is considerably higher there than in high-income countries. The international GlobalSurg cohort study of gastrointestinal surgery (Lancet Infectious Diseases, 2018) found that 30-day SSI rates rose steeply as the national Human Development Index fell: roughly 9% in high, 14% in middle and 23% in low HDI countries, and the organisms isolated in low HDI countries were more often resistant to the prophylactic antibiotics used.

Nigerian hospital-based studies consistently report SSI rates well above those of high-income settings, with wide variation between centres, specialties and wound classes, and with a large share caused by Staphylococcus aureus and Gram-negative bacilli, many of them multidrug resistant. Precise national figures do not exist because surveillance after discharge is limited. What matters for you is that the burden in our setting is high, that most of the drivers are modifiable, and that the cheapest interventions are behavioural.`,
        },
        {
          title: `How wounds become infected`,
          content: `Whether a wound becomes infected depends on three things: the **dose** of contaminating organisms, their **virulence**, and the **resistance of the host and the wound bed**. Classic experimental work showed that about 100,000 (10 to the power 5) organisms per gram of tissue are usually needed to cause infection in healthy tissue, but far fewer are needed when a foreign body (a suture, mesh, plate or implant) or dead tissue is present. This is why haematoma, devitalised fat, excessive diathermy char and mass ligatures raise the infection rate, and why sterile technique matters most in implant surgery.

The sources of contaminating organisms are:

- **Endogenous**: the patient's own skin flora (staphylococci, streptococci, diphtheroids), and flora of any viscus opened (coliforms and anaerobes from the bowel, mixed flora from the mouth and vagina). This is the commonest source.
- **Exogenous**: the surgical team (hands, nose, scalp and shed skin), instruments and implants that were inadequately sterilised, the theatre air, and contaminated solutions.
- **Haematogenous**: seeding from a distant infection, for example an untreated urinary tract infection or an infected leg ulcer at the time of surgery.

Aseptic technique attacks the exogenous route almost completely and the endogenous route partly (through skin preparation, careful bowel handling and prophylactic antibiotics). Good surgical technique, normothermia, oxygenation and glucose control protect the host side of the balance.`,
        },
        {
          title: `Wound classification`,
          content: `Wounds are classified at the end of the operation by the degree of contamination encountered. The class guides antibiotic prophylaxis, predicts infection risk and is part of the operation note. The infection rates in the table are the traditional approximate figures from older surveillance; modern rates in well-run units are lower, but the gradient between the classes persists.

| Class | Definition | Examples | Approximate SSI risk without prophylaxis |
| --- | --- | --- | --- |
| I Clean | No inflammation; respiratory, alimentary, genital and urinary tracts not entered | Hernia repair, thyroidectomy, breast surgery, elective skin graft | Under 2% |
| II Clean-contaminated | Controlled entry into those tracts without unusual contamination | Elective cholecystectomy, elective bowel resection with prepared bowel, caesarean section | Up to about 10% |
| III Contaminated | Open fresh accidental wounds; major break in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Fresh compound fracture, enterotomy with gross spillage, acute non-purulent cholecystitis; an inflamed but non-perforated appendix is placed here by strict CDC wording, although many surgeons class it as II | About 15–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection; perforated viscus | Perforated appendix with pus, faecal peritonitis, debridement of a necrotising infection | Up to about 40% |

Note that a **major break in sterile technique** moves a clean operation into class III. That single fact should make every member of the team take a contamination seriously.`,
        },
        {
          title: `Patient, procedural and environmental factors`,
          content: `| Group | Factors that increase SSI risk |
| --- | --- |
| Patient | Diabetes and perioperative hyperglycaemia, obesity, malnutrition and hypoalbuminaemia, smoking, immunosuppression (steroids, chemotherapy, uncontrolled HIV), remote active infection, colonisation with Staphylococcus aureus, extremes of age, prolonged preoperative stay |
| Procedure | Higher wound class, long operation, emergency surgery, hypothermia, hypoxia, blood transfusion, poor haemostasis and haematoma, dead tissue, foreign material, excessive diathermy, drains left longer than needed, razor shaving |
| Environment and team | Breaks in asepsis, high numbers of people and frequent door opening, faulty ventilation, inadequately reprocessed instruments, glove perforation, poor hand hygiene, wrongly timed or omitted antibiotic prophylaxis |

Many risk scores (such as the NNIS risk index, which combines the ASA grade, wound class and duration of surgery) exist, but at the bedside the message is simpler: optimise what can be optimised before elective surgery, and never add avoidable exogenous contamination. For known nasal carriers of Staphylococcus aureus having cardiothoracic or orthopaedic surgery, WHO recommends decolonisation with intranasal mupirocin, with or without chlorhexidine body wash; follow your unit's policy for other operations.`,
        },
        {
          title: `Antibiotic prophylaxis: the house officer's part`,
          content: `Prophylaxis is not a substitute for asepsis, but timing is often delegated to the junior doctor or anaesthetist. The WHO global guidelines (2016, updated 2018) recommend that, when indicated, prophylactic antibiotics are given **within 120 minutes before incision**, with the half-life of the drug in mind; many units aim for the hour before incision so that tissue levels are high at the moment of incision. A further dose is given if the operation is prolonged beyond about two half-lives of the drug or blood loss is large. WHO recommends **against** continuing surgical prophylaxis after the operation to prevent SSI.

A common regimen for clean-contaminated surgery is a first-generation cephalosporin such as cefazolin 2 g IV (3 g in patients over 120 kg in some guidelines), with metronidazole 500 mg IV added when the large bowel or anaerobic territory is opened. Local formularies vary, and ceftriaxone is widely used in Nigerian hospitals; follow your unit's protocol. Contaminated and dirty wounds need treatment courses, not prophylaxis. Your jobs are to check allergy status, ensure the drug is actually in theatre, and confirm at the Time Out that it has been given.`,
        },
      ],
    },
    {
      title: `Theatre Design, Zones, Traffic and Attire`,
      content: `An operating suite is designed so that cleanliness increases as you move inwards, and so that clean and dirty traffic do not cross. You will meet many layouts, from purpose-built suites with laminar flow to converted rooms in district hospitals, but the principles are the same everywhere.

| Zone | Areas | Dress required | Who may enter |
| --- | --- | --- | --- |
| Unrestricted (outer, black) | Reception, patient transfer bay, offices, changing room entrance | Street clothes | Staff, patients, escorts |
| Semi-restricted (transition, grey) | Corridors, recovery area, sterile store, scrub area approach | Theatre scrubs, cap, dedicated footwear | Theatre staff and authorised visitors |
| Restricted (inner, white) | Operating rooms, scrub sinks, sterile set-up rooms | Scrubs, cap, mask when sterile items are open or an operation is in progress | Members of the operating team only |

Patients are usually transferred from ward trolleys to theatre trolleys at a transfer line, so that ward wheels and ward linen do not enter the restricted area. Used instruments and waste leave by a separate route (a dirty corridor or a designated exit) wherever the building allows.`,
      subsections: [
        {
          title: `Air, ventilation and the human factor`,
          content: `Most bacteria in theatre air are carried on skin squames shed by the people in the room. Each person sheds large numbers of skin scales every minute, and the shedding rate rises with movement. The airborne bacterial count therefore depends far more on how many people are present and how much they move than on the walls or the floor.

Conventional theatre ventilation supplies filtered air at positive pressure, so that air flows out of the operating room towards less clean areas, with many air changes per hour (national standards vary, commonly about 15–25) to dilute contamination. Ultraclean (laminar or unidirectional flow) ventilation is used in some centres for implant surgery such as joint replacement, but the WHO guidelines found no reduction in SSI with it and suggest that it should not be used for that purpose alone.

Practical consequences for you:

- **Keep doors closed.** Every door opening equalises pressure and draws corridor air into the room. Do not use the operating room as a short cut.
- **Keep numbers down.** Students and observers should be few, quiet and still.
- **Keep movement down.** Unnecessary walking, flapping of drapes and shaking out of linen raise particle counts.
- **Do not prop open doors or switch off air handling** to cool the room or to make communication easier.
- **Fans** that blow corridor air across the table, a common improvisation when air conditioning fails, should be pointed away from the sterile field.`,
        },
        {
          title: `Theatre cleaning and the order of cases`,
          content: `Operating rooms are cleaned at the start of the day, between cases (horizontal surfaces, equipment touched, the floor around the table and any spills) and terminally at the end of the day. Clean cases are traditionally listed before dirty cases, although with correct between-case cleaning the evidence that this order alone reduces SSI is limited. Known multidrug-resistant or highly infectious cases are often placed last on the list to allow terminal cleaning afterwards. Blood and body fluid spills are removed promptly using a chlorine-releasing disinfectant according to the local policy. As the junior doctor, do not hurry the cleaners so that the next case can start: a short delay is better than a contaminated room.`,
        },
        {
          title: `Theatre attire`,
          content: `Theatre clothing protects the patient from you and you from the patient. It also signals that you understand the culture of the room. Change into clean theatre clothing in the changing room; never wear ward clothes or a white coat into the restricted zone.

- **Scrubs**: clean, laundered by the hospital, changed when visibly soiled or wet. Tuck the top into the trousers if it is loose. Do not wear theatre scrubs outside the suite (to the canteen, ward rounds or the car park) without a cover gown, and change them on return in accordance with local policy.
- **Cap or hood**: covers all scalp hair and sideburns; a hood is needed for beards. Hair that escapes under a small cap sheds onto the field. Religious head coverings are accommodated with a clean dedicated covering or a hood over it, according to local policy.
- **Mask**: a surgical mask is worn by everyone in an operating room when sterile instruments are open or an operation is in progress. It must cover the nose and mouth completely, with the metal strip moulded to the nose. A mask hanging around the neck is a source of contamination and should be discarded. Change it between cases or when it becomes damp.
- **Eye protection**: goggles or a visor for anyone scrubbed, and for anyone at risk of splash. Ordinary spectacles are not adequate protection from the side.
- **Footwear**: dedicated, closed, cleanable shoes or theatre clogs. Closed shoes protect you from dropped scalpels and needles; open sandals do not.
- **Identification**: name badge, ideally displayed on the cap or a sticker, so everyone in the room can address you by name.`,
        },
        {
          title: `Hands, nails and jewellery`,
          content: `Before you scrub, prepare your hands as a working instrument:

- Nails short (not extending beyond the fingertip), clean, with no nail varnish, gel or artificial nails. Artificial nails harbour Gram-negative organisms and have been linked to outbreaks.
- No rings, including wedding bands, no wristwatch and no bracelets. Rings increase the bacterial count of the skin beneath them and tear gloves.
- Cuts and abrasions covered with a waterproof dressing. If you have an infected lesion, eczema that is weeping, or a paronychia, do not scrub; tell the surgeon and the infection control nurse.
- If you have a febrile illness, diarrhoea or a respiratory infection, discuss with your senior before entering theatre.`,
        },
        {
          title: `Prepare your body for a long case`,
          content: `Fainting at the table is common among new house officers and students. It is usually vasovagal and is provoked by heat, standing still with locked knees, fasting, dehydration and the sight of blood. Eat something and drink before a long list, empty your bladder before scrubbing, and wear comfortable footwear. During the case, flex your knees and calf muscles periodically. If you feel lightheaded, nauseated or hot, say so early ("I need to step out"), step back from the field, and sit down or lie down. Falling onto the field or the patient is far worse than leaving the table. Nobody of good sense will criticise you for this.`,
        },
      ],
    },
    {
      title: `Surgical Hand Antisepsis (the Scrub)`,
      content: `Surgical hand antisepsis aims to remove transient flora and reduce resident flora of the hands and forearms for the length of the operation, because gloves are frequently perforated without the wearer noticing. Two methods are accepted. The WHO SSI guidelines (2016, updated 2018) recommend either an **antimicrobial soap and water scrub** or a **suitable alcohol-based handrub**, having found no clear difference in SSI between them. Many units and the WHO hand hygiene guidelines (2009) favour handrub where it is available, because it acts faster, is less damaging to skin and does not depend on a safe water supply.

| Feature | Antiseptic soap scrub | Alcohol-based handrub |
| --- | --- | --- |
| Agents | Chlorhexidine gluconate 4% or povidone-iodine 7.5% | Ethanol, isopropanol or n-propanol, often with chlorhexidine |
| Duration | Usually 2–5 minutes, by manufacturer's instructions | As specified for the product, keeping hands wet throughout |
| Water | Needs clean running water and sterile or clean towels | Needs water only for the initial wash on visibly soiled hands |
| Speed of kill | Slower | Rapid; greatest immediate reduction in flora |
| Residual effect | Good with chlorhexidine | Good when combined with chlorhexidine |
| Skin tolerance | Repeated scrubbing causes dermatitis | Generally better tolerated, especially with emollients |
| Common error | Scrubbing too long with a brush, which abrades the skin | Applying too little product, or gloving on wet hands |

Brushes are no longer recommended for routine scrubbing because they damage the skin without reducing counts further; a nail cleaner under running water is used for the first scrub of the day. The two methods should not be combined sequentially in a way that leaves hands wet with soap and water when the rub is applied, because water dilutes the alcohol.`,
      subsections: [
        {
          title: `Antiseptic soap scrub: step by step`,
          content: `1. Check that cap, mask and eye protection are on and comfortable, because you cannot adjust them afterwards. Open the gown and glove packs (or confirm the scrub nurse has done so).
2. Remove jewellery, roll up sleeves above the elbows, and turn on the water with elbow or foot controls.
3. Pre-wash hands and forearms; clean under each nail with a disposable nail cleaner under running water (first scrub of the day).
4. Apply antiseptic and wash systematically: each finger treated as four sides, the web spaces, palm, back of hand, wrist and then the forearm to just above the elbow, working from the fingertips proximally.
5. Keep the hands higher than the elbows throughout, so water drains from the cleanest area (fingertips) to the least clean (elbow).
6. Rinse from fingertips to elbows in one direction, never allowing water to run back down to the hands.
7. Repeat the application for the time specified by the product and local policy.
8. Walk into the operating room with hands held up in front of the chest, away from the body, and push the door with your back.
9. Dry with a sterile towel from the gown pack: one end for one hand and forearm, blotting from fingertips to elbow, then the other end for the other arm, never returning to a dried area.`,
        },
        {
          title: `Alcohol handrub: step by step`,
          content: `1. Wash hands and forearms with plain soap and water on arrival in the suite and whenever they are visibly soiled, cleaning the nails, then dry completely.
2. Dispense the handrub into the cupped palm of one hand using the elbow on the dispenser.
3. Dip the fingertips of the other hand into it to decontaminate under the nails, then spread the rub over that hand and the forearm up to the elbow, using a circular motion around the forearm.
4. Repeat for the other hand and forearm with fresh product.
5. Take a final portion and rub both hands up to the wrists using the standard handrub steps (palm to palm, backs of hands, interlaced fingers, backs of fingers, thumbs, fingertips).
6. Repeat the full sequence as needed to keep the skin wet for the duration the manufacturer specifies.
7. Allow the hands to dry completely before gowning; gloving onto wet alcohol traps it against the skin, irritates it and may reduce efficacy.

No towel is needed. Between consecutive clean cases, many units accept a handrub alone without a repeat soap wash, provided the hands are not soiled.`,
        },
        {
          title: `What the scrub does not do`,
          content: `No scrub sterilises the skin. Resident organisms in hair follicles and sweat glands regrow under the glove during a long operation, which is why gloves are treated as the barrier and the scrub as a second line of defence. Any glove puncture must be taken seriously, especially in long cases, orthopaedic and implant surgery. Hand hygiene with soap or handrub is still required after removing gloves at the end of a case, because gloves leak and hands become contaminated during removal.`,
        },
      ],
    },
    {
      title: `Gowning and Gloving`,
      content: `Gowns and gloves form a barrier in both directions. A surgical gown is sterile only on the front, from chest level to the level of the sterile field, and on the sleeves from about 5 cm above the elbow to the cuff. The back, the neckline, the shoulders, the axillae and the area below the table are considered non-sterile even on a wrap-around gown, because you cannot see them. The cuffs, once your hands have passed through them, are also considered non-sterile because they collect moisture and are hard to keep clean.

Gowns may be disposable non-woven or reusable woven; both are acceptable if the fabric is impervious enough for the expected fluid exposure. A cotton gown that becomes soaked allows bacteria to pass through by **strike-through** (wicking of fluid across the fabric). A wet gown is a contaminated gown.`,
      subsections: [
        {
          title: `Donning the gown`,
          content: `1. Pick up the folded gown from the sterile pack by the inside, at the neckline, without touching the outside.
2. Step back into a clear space, hold it away from your body at arm's length, and let it unfold with the inside facing you.
3. Slide both arms into the sleeves simultaneously, keeping your hands inside the cuffs if you will use the closed gloving technique.
4. The circulating nurse, touching only the inside of the neck and back, pulls the gown onto your shoulders and fastens the neck and inner waist ties.
5. Glove before touching anything else.
6. After gloving, fasten the outer wrap-around tie: hand the tab (or the card holding the tie) to a scrubbed colleague or to the circulator holding the card only, turn around away from the field, and take back your tie to fasten it at the side.`,
        },
        {
          title: `Closed gloving technique`,
          content: `Closed gloving keeps the bare hand inside the gown sleeve until it is inside the glove, so skin never touches the outside of the glove or gown. It is the standard method for the initial gloving of every scrubbed person.

1. With hands still inside the sleeves, open the inner glove wrapper on a sterile surface.
2. Through the sleeve, pick up the first glove (for example the right) by its cuff and lay it on the palm of the right hand, palm side down, thumb to thumb, with the fingers of the glove pointing towards your elbow.
3. Grasp the lower rim of the glove cuff through the sleeve with the right hand; with the left hand (still inside its sleeve) take the upper rim and stretch it over the right gown cuff.
4. Pull the glove cuff and the gown sleeve together towards the elbow so the right hand slides into the glove; adjust the fingers.
5. Repeat for the left hand using the now gloved right hand.
6. Check both gloves for tears and adjust the fingers before touching anything.`,
        },
        {
          title: `Open and assisted gloving`,
          content: `**Open gloving** is used for procedures that do not require a gown (for example a central line, a lumbar puncture or a urinary catheter on the ward with a sterile field, or changing gloves outside theatre). The principle is skin to skin and glove to glove: the bare hand touches only the inside of the folded cuff of the first glove; the gloved fingers then slide under the outer surface of the cuff of the second glove.

**Assisted gloving** is when a gowned and gloved colleague (usually the scrub nurse) stretches the glove open with the palm facing you and you push your hand firmly into it. It is quick, and it is **the preferred method for replacing a glove during an operation**. If no gowned and gloved colleague is free, the open technique may be used, taking care that the bare hand does not touch the gown cuff. The closed technique must not be used for a glove change mid-case, because the cuff of your gown, through which you would push your hand, is no longer sterile once your hand has passed through it.`,
        },
        {
          title: `Double gloving and glove changes`,
          content: `Gloves are perforated far more often than surgeons notice, especially during long operations, bone surgery and abdominal wall closure. A Cochrane review (Mischke and colleagues, 2014) found that wearing two pairs of gloves substantially reduced perforations of the innermost glove compared with a single pair, which protects both the surgeon and the patient. Indicator systems (a coloured under-glove) make outer glove punctures visible. Many surgeons double glove routinely for orthopaedic, trauma and implant work and for patients known to have blood-borne viruses.

Change gloves (assisted technique) when:

- A glove is punctured, torn or known to be contaminated.
- After draping, in some units, because draping hands touch the periphery of the field.
- Before handling an implant, mesh or prosthesis.
- After a contaminated phase (for example closure after a bowel anastomosis, when instruments and gloves used on the bowel are discarded).
- In long operations, at intervals set by local policy.`,
        },
      ],
    },
    {
      title: `Patient Skin Preparation and Draping`,
      content: `Endogenous skin flora is the commonest source of SSI organisms in clean surgery, so the patient's skin preparation is as important as the surgeon's scrub. Preparation starts on the ward: the patient should bathe or shower with soap (plain or antimicrobial) before surgery, the operative area should be clean, and any remote infection should be treated.`,
      subsections: [
        {
          title: `Hair removal`,
          content: `Hair should **not** be removed routinely. If it must be removed to allow access, marking or dressing, use **electric clippers** as close to the operation as possible, outside the operating room if possible. **Razors must not be used**: shaving causes microscopic cuts that become colonised, and pre-operative shaving, especially the night before, increases SSI rates. WHO recommends strongly against shaving at any time. In our setting razor shaving on the ward the night before is still seen; your job is to stop it.`,
        },
        {
          title: `Choosing the antiseptic`,
          content: `WHO recommends **alcohol-based** antiseptic solutions, preferably **chlorhexidine gluconate in alcohol**, for surgical site skin preparation on intact skin. A landmark randomised trial in clean-contaminated surgery (Darouiche and colleagues, New England Journal of Medicine, 2010) found significantly fewer SSIs with chlorhexidine 2% in 70% isopropyl alcohol than with aqueous povidone-iodine.

| Situation | Preferred agent | Reason |
| --- | --- | --- |
| Intact skin, adult | Chlorhexidine 2% in 70% isopropyl alcohol, or alcoholic povidone-iodine | Rapid kill plus residual activity |
| Mucous membranes (vagina, mouth), perineum | Aqueous povidone-iodine or aqueous chlorhexidine | Alcohol burns mucosa |
| Near the eye | Aqueous povidone-iodine 5% | Chlorhexidine can damage the cornea |
| Middle ear or opened meninges | Avoid chlorhexidine | Ototoxic and neurotoxic |
| Open wounds, burns, graft donor sites | Aqueous solutions or saline | Alcohol damages tissue and is painful |
| Preterm and very young neonates | Aqueous or low-concentration agents per neonatal policy | Risk of chemical burns and absorption |
| Povidone-iodine allergy (true reaction to the product; seafood or contrast allergy is not a contraindication) | Chlorhexidine | Avoid the allergen |
| Chlorhexidine allergy (rare, can cause anaphylaxis) | Povidone-iodine | Avoid the allergen |`,
        },
        {
          title: `Applying the preparation`,
          content: `1. Wear sterile gloves (or use a sponge holder) and work from a sterile bowl of antiseptic.
2. Start at the planned incision and work outwards in widening strokes or concentric circles, never returning from the periphery to the centre with the same swab.
3. Prepare an area wide enough to allow extension of the incision, placement of drains and any change of plan.
4. Prepare the dirtiest area last: the umbilicus (clean it out first with a cotton bud), a stoma, the perineum or the groin crease.
5. With alcohol-based agents, prepare with friction for the time specified, avoid soaking the drapes, the bed, the umbilicus and skin folds, and **allow the solution to dry completely** (follow the product label: commonly at least three minutes on hairless skin, much longer in hairy areas) before draping or using diathermy.

Pooled alcohol under the patient or in the drapes, and alcohol vapour trapped under drapes, can be ignited by diathermy or a laser, causing severe burns. This is one of the most preventable catastrophes in theatre.`,
        },
        {
          title: `Draping`,
          content: `Drapes create a sterile field around the incision and a sterile working surface. Principles:

- Drape from the operative site outwards; place the drape near the site first and unfold it towards the periphery.
- Hold the drape high until it is over the place it will lie, then lower it; never pass a sterile drape below table level or over a non-sterile area while reaching.
- Protect your gloved hands by cuffing the drape over them.
- Once placed, a drape is **not moved towards** the incision, because that drags non-sterile edges inwards. If it is in the wrong place, it can be moved away from the incision or discarded.
- Towel clips that pierce a drape make the tips non-sterile; do not remove and re-use them in the field.
- Leave the planned incision, any marking and anatomical landmarks visible.

Adhesive plastic incise drapes are widely used, but WHO advises that they need not be used for the purpose of preventing SSI, with or without antimicrobial impregnation, because evidence of benefit is lacking.`,
        },
      ],
    },
    {
      title: `Rules of the Sterile Field and Breaches`,
      content: `The sterile field is the area around the operative site that has been prepared and draped, together with the trolleys and instrument tables set up with sterile items, and the scrubbed people. Its rules are few and absolute. Most perioperative standards, including those of the Association of periOperative Registered Nurses (AORN), express them in similar terms.

1. Only sterile items are used within a sterile field, and every item is checked before use: integrity of the packaging, the expiry or event-related sterility label, and the colour change of the chemical indicator.
2. Scrubbed people touch only sterile items; non-scrubbed people touch only non-sterile items.
3. Gowns are sterile only in front from chest to the level of the sterile field, and on the sleeves from above the elbow to the cuff.
4. Tables and draped patients are sterile only at table level; anything that falls below table level is contaminated.
5. The edges of a sterile wrapper or container (the outer margin, usually about 2.5 cm) are considered non-sterile.
6. The sterile field is set up as close to the time of use as possible and is watched continuously; a field left unattended is regarded as contaminated.
7. Moisture through a sterile barrier (strike-through) contaminates it.
8. Movement around a sterile field must not contaminate it: sterile people pass each other back to back or front to front, and face the field; non-sterile people keep a distance and never walk between two sterile areas.
9. Non-scrubbed people do not reach over a sterile field, and scrubbed people do not lean over a non-sterile area.
10. When in doubt about sterility, an item is considered contaminated.`,
      subsections: [
        {
          title: `Posture and hand position when scrubbed`,
          content: `Keep your gloved hands in sight, in front of you, between chest and waist level: clasped together, resting on the draped patient, or holding an instrument. Never fold your arms with your hands in the axillae (the axillae are non-sterile), never put your hands behind your back or below the table, and never touch your mask, cap, glasses or face. If your glasses slip, ask the circulating nurse to adjust them. If you need to wait, stand facing the field with hands clasped in front. If you sit (for some hand or head and neck surgery) the whole team sits, and the field is at the seated level.`,
        },
        {
          title: `Opening sterile items for the field`,
          content: `When you are not scrubbed and are asked to open an item (a suture, a glove packet, a drain) onto the field:

- Check the packet, the sterility indicator and the expiry before opening.
- Peel the pouch open away from the field, holding the item so that only the inner sterile contents are presented.
- Either let the scrub person take the item with a sterile instrument or glove, or flip it gently onto the trolley without your hand or the outer wrapper crossing the sterile area.
- Pour fluids slowly from a height into a sterile container held at the edge of the trolley, without splashing, and do not recap or re-use a bottle that has been opened and poured.
- Announce what you have opened so it is counted if necessary.`,
        },
        {
          title: `Breaches of asepsis and their correction`,
          content: `Breaches happen in every theatre every day. What distinguishes a safe team is that breaches are noticed, named and corrected immediately without argument. The person who sees the breach has a duty to speak up, whatever their grade; the person whose breach it is has a duty to accept the correction gracefully, even if they doubt it. "If in doubt, it is contaminated" protects the patient and costs only a glove.

| Breach | Correct response |
| --- | --- |
| Gloved hand touches mask, face, cap, glasses or the back of the gown | Change the glove (assisted) |
| Glove punctured by a needle or instrument | Remove the instrument from use, change the glove; manage as a sharps injury if skin is broken |
| Gown sleeve brushes a non-sterile surface | Apply a sterile sleeve cover or change the gown and gloves |
| Gown soaked through with blood or fluid | Change gown and gloves |
| Instrument falls below table level or onto the floor | Discard from the field; reprocess (immediate-use sterilisation only if no alternative and essential) |
| Non-scrubbed person touches a drape or reaches across the field | Cover the area with a fresh sterile drape or towel |
| Drape becomes wet through | Cover with an additional impervious drape |
| Package found torn, wet, past expiry or with an unchanged indicator | Do not use the contents; if already on the field, the scrub nurse decides on removal of items that may have touched it |
| Sterile field left unattended or uncovered for an unknown period | Regard as contaminated and set up again |
| Gross spillage of bowel content into a clean field | Isolate with fresh drapes and swabs, change gloves and instruments for closure, wash out, and reclassify the wound |`,
        },
        {
          title: `How to speak up`,
          content: `Junior doctors in hierarchical cultures often see a breach and stay silent. Use a calm, factual statement aimed at the patient's safety rather than at the person: "Sir, I think your left glove touched the light handle." Addressing the problem quickly matters more than certainty; the surgeon can decide to change the glove in five seconds. If you contaminate yourself, say so at once: "I have touched my mask; I need a glove change." Some teams use an agreed word such as "Stop" or "Pause" for any concern that must be heard. Raising concerns in this way is a professional obligation, not insubordination, and the WHO checklist culture explicitly supports it.`,
        },
        {
          title: `Common breaches by juniors`,
          content: `The breaches most often committed by students and new house officers are predictable:

- Dropping the hands below the waist or folding the arms while waiting.
- Turning around with the back to the field, or passing a colleague face to back.
- Reaching for an instrument on the trolley behind or beside a non-scrubbed person.
- Leaning over the field to see better and brushing the drapes or light handle with the chest of the gown above the sterile area.
- Touching the adjustable light handle when it has not been fitted with a sterile cover.
- Adjusting a mask or spectacles with a gloved hand.
- Picking up an instrument that has slipped below the drape edge.
- Using the closed technique to replace a glove mid-case.

Learn the list, and watch yourself.`,
        },
      ],
    },
    {
      title: `Sterilisation and Decontamination`,
      content: `Every instrument passed to you has been through a decontamination cycle: cleaning, inspection, packaging, sterilisation, storage and transport. Failure at any step can transmit infection, including blood-borne viruses and, rarely, prions. Cleaning is the most important step: organic material left on an instrument shields organisms from steam and chemicals. Instruments should therefore be rinsed or kept moist after use and sent promptly for reprocessing.`,
      subsections: [
        {
          title: `The Spaulding classification`,
          content: `Spaulding's scheme decides the level of reprocessing required by the use of the device.

| Category | Contact | Examples | Required processing |
| --- | --- | --- | --- |
| Critical | Enters sterile tissue or the vascular system | Surgical instruments, implants, needles, urinary catheters, cardiac catheters | Sterilisation |
| Semi-critical | Contacts mucous membranes or non-intact skin | Laryngoscope blades, endoscopes, vaginal specula, anaesthetic breathing circuits | High-level disinfection at minimum; sterilise where possible |
| Non-critical | Contacts intact skin only | Blood pressure cuffs, stethoscopes, bed rails, tourniquets | Low-level disinfection or cleaning |`,
        },
        {
          title: `Methods of sterilisation`,
          content: `| Method | How it works | Typical use | Notes |
| --- | --- | --- | --- |
| Steam under pressure (autoclave) | Moist heat denatures proteins | Most metal instruments, linen packs, heat-tolerant items | The standard; common cycles are 121 °C for at least 15 minutes or 134 °C for at least 3 minutes holding time, depending on machine and load |
| Dry heat (hot air oven) | Oxidation | Glassware, powders, oils | Higher temperatures and much longer times; slower and less reliable for wrapped packs |
| Ethylene oxide | Alkylation | Heat-sensitive devices, plastics | Toxic; long aeration needed; mostly used industrially |
| Low-temperature hydrogen peroxide plasma | Oxidation | Heat- and moisture-sensitive devices | Not for linen or powders |
| Irradiation (gamma) | DNA damage | Single-use items sterilised by manufacturers | Not a hospital method |
| Chemical sterilants (glutaraldehyde, peracetic acid) | Alkylation or oxidation | Endoscopes and heat-sensitive items | Long contact times for sterilisation; irritant; must be rinsed off |

Boiling water disinfects but does **not** sterilise, because bacterial spores survive. It is not an acceptable substitute for an autoclave for critical items.`,
        },
        {
          title: `Verifying sterility`,
          content: `Sterility is not visible. It is inferred from evidence that the process worked:

- **Physical monitoring**: the autoclave's printed or displayed record of time, temperature and pressure for each cycle.
- **Chemical indicators**: tape and internal indicator strips that change colour when exposed to the sterilising conditions. External tape shows only that the pack has been through a cycle; internal integrators show that the conditions reached the inside.
- **Biological indicators**: spores of Geobacillus stearothermophilus (for steam) placed in a test pack and incubated after the cycle; failure to grow confirms a lethal cycle. Used periodically and for every load containing implants, which should be held (quarantined) until the result is known except in documented emergencies.
- **Air removal tests** (the Bowie–Dick test) for pre-vacuum autoclaves, run daily before the first load.

At the point of use, the scrub team checks that the pack is dry, intact and not crushed, the indicator has changed, and the date or event-related label is acceptable. A wet pack is contaminated. A pack dropped on the floor is generally considered contaminated unless it is in impervious double wrapping and local policy permits otherwise. Immediate-use (flash) sterilisation of unwrapped instruments should be reserved for urgent situations when no alternative exists, never for convenience and never for implants.`,
        },
      ],
    },
    {
      title: `The WHO Surgical Safety Checklist, Counts and Specimens`,
      content: `Theatre etiquette is not only about microbes. The commonest serious errors in theatre are failures of communication: the wrong patient, the wrong side, an unexpected airway, an unavailable instrument, an allergy that nobody mentioned, a swab left in the abdomen or a specimen that never reaches the laboratory. The WHO Surgical Safety Checklist, introduced in 2008, addresses these. In an eight-hospital international study that included hospitals in low- and middle-income countries (Haynes and colleagues, New England Journal of Medicine, 2009), introduction of the checklist was associated with a fall in in-hospital deaths from 1.5% to 0.8% and in complications from 11.0% to 7.0%.

| Phase | When | Key items |
| --- | --- | --- |
| Sign In | Before induction of anaesthesia | Identity, site, procedure and consent confirmed with the patient; site marked; anaesthesia machine and drugs checked; pulse oximeter on and working; known allergy; difficult airway or aspiration risk; risk of blood loss over 500 mL (7 mL/kg in children) with access and blood available |
| Time Out | Before skin incision | All team members introduce themselves by name and role; patient, site and procedure confirmed; antibiotic prophylaxis given within the last 60 minutes; anticipated critical events from surgeon, anaesthetist and nurse; sterility confirmed including indicator results; essential imaging displayed |
| Sign Out | Before the patient leaves the operating room | Name of the procedure recorded; instrument, swab and needle counts correct; specimens labelled with the patient's name; equipment problems to address; key concerns for recovery and management |

The checklist only works when it is spoken aloud with everyone paying attention. A Time Out read by a nurse while the surgeon is already cutting is a ritual, not a safety check.`,
      subsections: [
        {
          title: `Your role in the checklist`,
          content: `House officers are often responsible for the paperwork that the checklist depends on. Before the patient comes to theatre, make sure that:

- Consent is complete, signed, and matches the planned procedure and side; the patient understands it.
- The operative site is marked with an indelible arrow by the operating surgeon or a delegated member of the team, where laterality or level matters.
- Results of essential investigations are available: haemoglobin, grouping and cross-matching where indicated, electrolytes, glucose for diabetic patients, and a pregnancy test where appropriate for women of reproductive age, per local policy.
- Imaging is available in theatre.
- Allergy status is documented and an allergy band is in place.
- Fasting status and anticoagulant or antiplatelet management are documented.

At the Time Out, say your name and role clearly. If you know something that has not been said (for example the patient told you on the ward about a previous reaction to a drug), this is the moment to say it.`,
        },
        {
          title: `Swab, sharps and instrument counts`,
          content: `A retained surgical item is a "never event": an error that should not happen if established safeguards are followed. Retained swabs cause abscesses, fistulae and obstruction, and are a common source of litigation. Counts are performed by the scrub nurse and the circulator together, aloud:

- Before the operation starts (the baseline count).
- Before closure of a cavity within a cavity (for example the uterus at caesarean section).
- Before closure of the body cavity or deep layers.
- At skin closure.
- When staff change during the case.

Only X-ray detectable swabs should be used in a body cavity. Do not cut swabs or remove their tapes. Do not take swabs off the field or carry them in your pocket. A packed swab left in deliberately should be recorded and its tape kept outside the wound. If a count is incorrect, closure stops, the field and the floor are searched, and if the item is not found an intraoperative X-ray is obtained before the patient leaves theatre. The surgeon is ultimately responsible, but every scrubbed person shares it.`,
        },
        {
          title: `Specimens`,
          content: `Specimens are irreplaceable. A tumour that is lost or wrongly labelled may mean that a patient never receives a diagnosis, or receives someone else's. Rules:

- Label the container (not only the lid) at the time of collection, in the room, with the patient's full name, hospital number, date, specimen type and site, and side.
- Use an adequate volume of 10% neutral buffered formalin (roughly ten times the specimen volume) for histology; send specimens for culture fresh in a sterile container without formalin.
- Orientate specimens for margin assessment with marking sutures, and record the convention on the form.
- Complete the request form with a clinical history; the pathologist cannot interpret a specimen in isolation.
- Record the specimen in the theatre register and the operation note, and confirm at Sign Out.`,
        },
      ],
    },
    {
      title: `Assisting at Operations`,
      content: `A good assistant makes an operation safer and faster; a poor one makes it dangerous. The skill is not dramatic: it is attention, anticipation and steadiness. Your aim is to give the surgeon a clear, dry, well-lit and well-exposed field, at the right tension, without being asked twice.

Before you scrub, find out what the operation is, read about its steps and anatomy, look at the imaging, and ask where the surgeon wants you to stand. Once scrubbed, watch the operative field, not the surgeon's face, and follow what the operator is trying to do next.`,
      subsections: [
        {
          title: `Retraction and exposure`,
          content: `- Retract steadily, with constant tension, in the direction requested, and hold that position without drifting even when your arm tires. If you need to change hands, say so.
- Protect the tissues under the retractor with a moist swab where appropriate; excessive force on a self-retaining or hand-held retractor injures nerves (for example the femoral nerve in pelvic surgery) and organs (liver and spleen).
- Do not let your retractor slip into the field of view of the operator or obstruct the light.
- Use your free hand to keep tissues under tension for dissection when asked, with a swab or forceps.
- When retracting skin hooks in plastic surgery, lift gently: the purpose is to show the plane, not to stretch the skin.`,
        },
        {
          title: `Suction, swabbing and the light`,
          content: `Keep the field dry. Place the sucker at the source of bleeding, just beside it, rather than on the vessel itself, so that the surgeon can see the bleeding point. Do not suck directly on bowel wall, omentum or delicate vessels. Use swabs to blot, not to wipe, because wiping tears small vessels and spreads blood. Keep the swab count in mind and return used swabs to the scrub nurse rather than letting them disappear under drapes. Adjust the light only if its handle has a sterile cover, and point it into the depth of the wound where the operator is working.`,
        },
        {
          title: `Cutting sutures and handling instruments`,
          content: `When asked to cut, steady the scissors with the index finger along the shaft, slide down the suture with the blades slightly open, and look at the tips before cutting. Typical lengths are about 3–5 mm for most absorbable and braided ligatures, longer for monofilaments that tend to unravel, and longer for skin sutures that will be removed. If in doubt, ask "How long?" Never cut a knot you cannot see.

Hold instruments in the way they are designed to be held (ring finger and thumb in the rings for scissors and needle holders), return them to the scrub nurse rather than leaving them on the patient, and never leave instruments in a position where they can slip into the wound or onto the floor.`,
        },
        {
          title: `Sharps safety in the field`,
          content: `- Use a **neutral zone** (a kidney dish or magnetic pad) for passing scalpels and loaded needle holders, rather than passing them hand to hand.
- Never re-sheath a needle with two hands; use a one-handed scoop technique or a device.
- Load and unload needles and blades with instruments, not fingers.
- Announce sharps as you put them down ("Sharp on the tray").
- Keep your non-dominant hand out of the path of the needle when the surgeon is suturing; retract with instruments rather than fingers when possible.
- Dispose of your own sharps immediately into a sharps container at the point of use when working outside theatre.`,
        },
        {
          title: `Diathermy and fire safety`,
          content: `Monopolar diathermy passes current from the active electrode through the patient to a large return electrode (the patient plate). Burns occur at the plate if it is poorly applied, or at any point where the patient touches metal. The plate should be placed on clean, dry, hair-free skin over a well-vascularised muscle mass (for example the thigh), away from bony prominences, scars and metal implants, as close to the operative site as practical.

Use **bipolar** rather than monopolar diathermy on structures with end arteries, such as fingers, the penis and pedicled flaps, because current density in a narrow pedicle can coagulate the blood supply. Bipolar is also preferred near cardiac pacemakers and implantable defibrillators; discuss these patients with the anaesthetist before surgery.

Always return the diathermy pencil to its insulated holster, never to the drapes or the patient's skin. Fire requires fuel (alcohol skin preparation, drapes, gauze, hair), an oxidiser (oxygen, especially with open masks or nasal cannulae in head and neck surgery) and an ignition source (diathermy, laser, light cables). Remove one of the three. Use smoke evacuation where available, because surgical smoke contains particles and chemicals that are harmful to staff.`,
        },
        {
          title: `Positioning, pressure care and tourniquets`,
          content: `House officers usually help to position the patient, and positioning injuries are preventable complications for which the whole team is responsible. The anaesthetised patient cannot complain of a stretched nerve or a pressure point.

| Position or device | Structure at risk | Prevention |
| --- | --- | --- |
| Arm board (supine) | Brachial plexus | Abduct the arm no more than 90 degrees, palm up or neutral, head not turned away |
| Arm tucked at the side | Ulnar nerve at the elbow | Pad the elbow, avoid pressure on the medial epicondyle |
| Lithotomy | Common peroneal nerve at the fibular neck; compartment syndrome in long cases | Pad the stirrups, lift and lower both legs together, limit time in steep positions |
| Prone | Eyes, face, breasts, genitalia, brachial plexus | Head ring or prone pillow, eyes checked free of pressure, chest and pelvic supports |
| Any long case | Sacrum, heels, occiput | Gel pads, heel protection, record skin checks |

**Pneumatic tourniquets** are common in limb and hand surgery. Use a cuff of the right width over padding that is smooth and dry (antiseptic that runs under the cuff causes chemical burns), exsanguinate the limb unless infection or tumour makes that unwise, and record the inflation time and pressure. Pressures and safe times vary between guidelines; commonly used ranges are about 200–250 mmHg for the upper limb and 250–300 mmHg for the lower limb in adults (or limb occlusion pressure plus a safety margin), with the surgeon informed at about one hour and deflation considered by about two hours. A finger tourniquet must be a counted item that is removed and documented before the dressing goes on, because a forgotten digital tourniquet can cause loss of the finger.`,
        },
      ],
    },
    {
      title: `Occupational Hazards and Sharps Injuries`,
      content: `Theatre staff face blood-borne virus exposure, chemical exposure, ionising radiation, surgical smoke, latex allergy and musculoskeletal strain. Sharps injuries are the most important for house officers, because they are common, under-reported and largely preventable. Hepatitis B, hepatitis C and HIV are all endemic in Nigeria, and the risk of transmission after a single percutaneous exposure to infected blood differs greatly between them.

| Virus | Approximate transmission risk after percutaneous exposure to infected blood | Protection |
| --- | --- | --- |
| Hepatitis B | About 6–30% in a non-immune person, highest when the source is HBeAg positive | Vaccination with documented response; hepatitis B immunoglobulin and vaccine after exposure if non-immune |
| Hepatitis C | Under 2% (the classic figure is about 1.8%; some recent estimates are lower) | No vaccine and no prophylaxis; early follow-up allows early curative treatment |
| HIV | About 0.3% (about 0.09% after mucous membrane exposure) | Post-exposure prophylaxis, ideally within hours |

Every house officer should have completed a hepatitis B vaccination course with documented anti-HBs response before starting surgical work.`,
      subsections: [
        {
          title: `The first hour after a sharps injury`,
          content: `1. Stop, tell the surgeon, and step away from the field; a colleague takes over your role.
2. Remove the glove and encourage the wound to bleed gently; wash it with soap and running water. Do not scrub or suck it, and do not apply strong antiseptics or bleach to the wound.
3. For splashes to the eyes or mouth, irrigate copiously with water or saline; remove contact lenses.
4. Cover the wound and report the injury immediately to the designated person (occupational health, the infection control unit, the emergency department, or the person on call for post-exposure prophylaxis, according to your hospital's policy).
5. The source patient is identified; with consent and pre-test counselling, blood is taken for HIV, hepatitis B surface antigen and hepatitis C antibody. Do not test the source yourself without following the consent process.
6. Your own baseline blood is taken for HIV, hepatitis B (anti-HBs) and hepatitis C.
7. If HIV post-exposure prophylaxis is indicated, start the first dose as soon as possible, **ideally within two hours and not later than 72 hours**, without waiting for the source result when the risk is significant. Nigerian national guidelines currently use a tenofovir-based three-drug regimen (commonly tenofovir, lamivudine and dolutegravir) for 28 days; follow the current national protocol and starter packs.
8. If you are not immune to hepatitis B and the source is positive or unknown, you need hepatitis B immunoglobulin (ideally within 24 hours, and generally not beyond 7 days) and vaccination according to protocol.
9. Arrange follow-up testing, counselling, and safer sex and blood donation advice during follow-up.
10. Complete an incident report. Reporting protects you and improves systems.`,
        },
        {
          title: `Other hazards`,
          content: `- **Radiation**: during fluoroscopy, wear a lead apron and thyroid shield, stay as far from the source as your task allows (dose falls with the square of the distance), keep exposure time short and never put your hands in the beam. Pregnant staff should inform their supervisor so that exposure can be monitored and limited.
- **Latex allergy**: latex gloves can cause contact dermatitis, type I hypersensitivity and anaphylaxis in staff and patients. Use latex-free gloves for allergic individuals and create a latex-safe room for allergic patients.
- **Chemicals**: formalin, glutaraldehyde and methyl methacrylate (bone cement) are irritants; handle in ventilated areas with gloves and eye protection.
- **Surgical smoke**: use evacuation and well-fitted masks.
- **Musculoskeletal strain and fatigue**: adjust table height, take micro-breaks, and know your hospital's policy on working hours.`,
        },
      ],
    },
    {
      title: `Special Patient Groups`,
      content: `Aseptic and safety principles are the same for every patient, but some groups need particular attention.

| Group | Key considerations |
| --- | --- |
| Neonates and infants | Heat loss through a large surface area, so warm the theatre, use warmed fluids and cover non-operative areas; skin preparation agents that are safe in adults may burn or be absorbed through immature skin, so follow neonatal policy and avoid pooling; small fields make contamination of drapes easier |
| Children | Parents often accompany induction and must be escorted out without crossing the restricted area in street clothes; weight-based antibiotic doses; the blood loss trigger in the checklist is 7 mL/kg |
| Elderly | Fragile skin tears with adhesive tapes and drapes; pressure injury during long cases; hypothermia; delirium; correct padding of bony prominences; careful plate placement over atrophic muscle |
| Pregnancy | Left lateral tilt or uterine displacement after about 20 weeks to avoid aortocaval compression; aspiration risk; fetal monitoring planned with obstetricians; avoid unnecessary radiation; at caesarean section, count also before closing the uterus |
| Immunosuppressed and diabetic | Higher SSI risk; perioperative glucose control (many protocols target below about 10 mmol/L), meticulous asepsis and haemostasis |
| Known blood-borne virus carriers | Standard precautions are applied to all patients, so no separate "infected list" is required; double gloving, eye protection and a neutral zone for sharps are particularly important |
| Obesity | Larger skin folds that retain moisture and antiseptic; correct antibiotic dose; equipment rated for weight; pressure areas |`,
      subsections: [
        {
          title: `Standard precautions for every patient`,
          content: `Because many patients with blood-borne infections are undiagnosed, all blood and body fluids are treated as potentially infectious for every patient. Standard precautions include hand hygiene, appropriate personal protective equipment for the expected exposure, safe sharps handling, safe handling of contaminated linen and waste, environmental cleaning and respiratory hygiene. Labelling a list as "HIV positive" or isolating such a patient at the end of a list is not needed for safety and can stigmatise; asking about status only matters in planning post-exposure care.`,
        },
      ],
    },
    {
      title: `Aseptic Technique Outside Theatre`,
      content: `Much of a house officer's invasive work happens on the ward or in the emergency room: urinary catheterisation, peripheral and central venous cannulation, chest drain insertion, lumbar puncture, paracentesis, suturing lacerations and wound dressings. Infections from these procedures (catheter-associated urinary tract infection, line sepsis, empyema after chest drains, meningitis after lumbar puncture) are common and preventable. The same principles apply as in theatre, scaled to the procedure.

**Aseptic non-touch technique (ANTT)** is a widely used framework. It identifies **key parts** (the parts of equipment that, if contaminated, will infect the patient, such as the needle, catheter tip, syringe hub or the inside of a dressing) and **key sites** (the wound, the insertion site, the urethral meatus). The core rule is that key parts touch only other key parts or key sites, and are never touched directly by a hand, even a gloved one, unless the gloves are sterile.

| Approach | When used | Gloves and field | Examples |
| --- | --- | --- | --- |
| Standard ANTT | Short, technically simple procedures with few, small key parts | Non-sterile gloves; a general aseptic field such as a clean tray | Peripheral cannulation, IV drug administration, simple dressing |
| Surgical ANTT | Long or complex procedures, large key sites or many key parts | Sterile gloves, sterile field and drapes, often gown and mask | Central venous catheter, chest drain, lumbar puncture, urinary catheterisation in many policies |`,
      subsections: [
        {
          title: `Central lines and chest drains on the ward`,
          content: `For central venous catheters, maximal sterile barrier precautions (cap, mask, sterile gown, sterile gloves and a full-body sterile drape), skin preparation with chlorhexidine in alcohol allowed to dry, and avoidance of the femoral site where possible are components of the well-known care bundles that have markedly reduced line infections. The same habits (hand hygiene, a cleaned trolley, a sterile field laid out before you start, an assistant to open packs, and a sterile dressing at the end) make ward chest drains and lumbar punctures safe. Plan the procedure, gather everything first, and never leave a sterile field to fetch something you forgot; ask the assistant.`,
        },
        {
          title: `Wound care and dressings`,
          content: `Dress surgical wounds with a sterile dressing at the end of the operation and, unless there is leakage or concern, leave it undisturbed for the first 48 hours. When dressings are changed, use clean or aseptic technique as the wound requires, clean the trolley, wash or rub your hands, and handle only the outer surface of the dressing with your hands. Patients may usually shower after 48 hours. Teach patients and relatives how to recognise infection: increasing pain, redness spreading from the wound, discharge, fever or wound separation.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many Nigerian hospitals face interrupted water and power supply, shortages of gloves, gowns and drapes, ageing autoclaves, inadequate air conditioning, overcrowded theatres and long emergency lists. None of these changes the biology of infection. They change how you achieve asepsis, and they make vigilance more important, not less.`,
      subsections: [
        {
          title: `Water, hand antisepsis and power`,
          content: `- When running water is unreliable, alcohol-based handrub for surgical antisepsis is the logical choice. WHO publishes formulations that hospital pharmacies can produce locally (based on ethanol 80% or isopropyl alcohol 75%, with glycerol and hydrogen peroxide), and Nigerian hospitals have produced them successfully. Hands must still be washed with soap and water when visibly soiled.
- Bucket-and-cup scrubbing with water of unknown quality, or a shared basin of antiseptic, can contaminate the hands; use a tap or a container with a tap, and avoid communal basins.
- Power failure during an autoclave cycle means the cycle has failed. The load must be reprocessed from the start, not used because "it was nearly finished".
- During power cuts, a headlamp or a battery light avoids the temptation for a non-scrubbed person to hold a torch over the field.
- If air conditioning fails, resist propping doors open; position fans so that they do not blow across the field, and keep people still.`,
        },
        {
          title: `Linen, gloves and drapes`,
          content: `- Reusable cotton gowns and drapes are acceptable when they are laundered and steam sterilised correctly, but they become permeable when wet. Use an additional impervious layer (a sterile plastic sheet or a waterproof drape) for operations with heavy fluid exposure, and change a soaked gown promptly.
- Surgical gloves are single-use devices. Washing and re-autoclaving gloves damages them and does not guarantee sterility; it should not be practised for surgery.
- When glove supplies are short, prioritise sterile gloves for surgical procedures and implant work, and use non-sterile examination gloves with a no-touch technique for procedures where key parts can be protected.
- Never compromise on the sterility of instruments to save a cycle. Borrow, wait, or reduce the list.`,
        },
        {
          title: `Systems that work in our setting`,
          content: `- A theatre sterile services unit with a trained staff member, written cycle records and regular indicator testing.
- A Surgical Safety Checklist adapted to local needs and used for every case, including emergencies at night.
- Local SSI surveillance, including follow-up after discharge by telephone, so that units know their own infection rates and can measure improvement.
- Programmes such as the Lifebox Clean Cut programme, first evaluated in Ethiopian hospitals and since extended to other low-resource countries, suggest that structured attention to a short list of practices (skin preparation, gowns and drapes, instrument sterility, antibiotic timing, swab counts and hand hygiene) can reduce infection rates without expensive equipment.
- Antibiotic stewardship: a single preoperative dose rather than five days of postoperative antibiotics "to cover" for weak asepsis. Extended prophylaxis drives resistance and does not replace technique.`,
        },
      ],
    },
    {
      title: `Professional Behaviour and Teamwork in Theatre`,
      content: `Theatre is a team workplace in which the nurse, anaesthetist, surgeon, porter, cleaner and technician all depend on each other. House officers who are respected are not the ones who know the most, but the ones who are reliable, attentive, courteous and honest.

- **Arrive early**, with the patient's notes, investigation results, consent and imaging ready. Help transfer and position the patient; this is part of your job, not the porter's alone.
- **Introduce yourself** to the scrub nurse and the anaesthetist by name. Ask the scrub nurse where to stand and what your gown and glove sizes are if you are unsure.
- **Respect the scrub nurse's domain.** The instrument trolley is the scrub nurse's field; do not take instruments from it without asking.
- **Keep conversation to a minimum** and relevant to the case, especially at critical moments (induction, the dissection of a key structure, the count). Talking increases droplet spread and distraction.
- **Mobile phones**: silent, and not used in the restricted zone except for clinical communication, and never photographing a patient without consent and an approved, secure process.
- **Dignity and confidentiality**: the anaesthetised patient cannot cover themselves or object. Expose only what is needed, keep the patient covered during transfers and positioning, and never make jokes or comments about the patient's body, condition or social situation.
- **Do not leave without telling someone.** If you are needed on the ward, tell the surgeon and arrange cover.
- **After the operation**: help move the patient, write or check the operation note and postoperative instructions as delegated, prescribe analgesia, fluids and thromboprophylaxis, and hand over clearly to the ward and recovery staff.`,
      subsections: [
        {
          title: `Communication tools`,
          content: `- **Closed-loop communication**: the instruction is repeated back and confirmed ("Give 1 g ceftriaxone IV now." "1 g ceftriaxone IV now, given.").
- **Sterile cockpit**: no non-essential conversation during critical phases.
- **SBAR** (Situation, Background, Assessment, Recommendation) for calling a senior from theatre or recovery.
- **Graded assertiveness**: notice, voice the concern, propose an action, and escalate if it is not addressed ("I am concerned that the count is short by one swab; I suggest we stop and search before closing.").
- **Debrief**: a short discussion at the end of a list about what went well and what should change.`,
        },
        {
          title: `Learning in theatre`,
          content: `Theatre is one of the richest learning environments in medicine if you prepare. Read the operation and the relevant anatomy before the list. Ask questions at appropriate moments, never during critical steps. Ask to perform supervised parts of the procedure (skin closure, a drain, local anaesthetic infiltration) and record them in your logbook. After the case, write down one technical point and one non-technical point you learnt. Seek feedback specifically: "How could I have retracted better?" is more useful than "Was I okay?".`,
        },
      ],
    },
  ],

  keyPoints: [
    `Surgical site infection is the commonest healthcare-associated infection in low- and middle-income countries, and SSI rates rise steeply as national income falls; most of the drivers are modifiable behaviours`,
    `The patient's own skin and visceral flora is the commonest source of SSI organisms; foreign bodies, dead tissue and haematoma reduce the inoculum needed to cause infection`,
    `Wounds are classed as clean, clean-contaminated, contaminated or dirty; a major break in sterile technique converts a clean wound into a contaminated one`,
    `People and doors, not walls and floors, determine the bacterial load of theatre air: keep doors shut, numbers small and movement minimal`,
    `Surgical hand antisepsis can be by antiseptic soap scrub or alcohol-based handrub, which are equally acceptable; handrub needs no running water, is often favoured where water is unreliable, and must dry fully before gloving`,
    `A gown is sterile only in front from chest to table level and on the sleeves from above the elbow to the cuff; hands stay in front, in sight, between chest and waist`,
    `Closed gloving is used for the initial gloving; a glove changed during an operation is replaced by the assisted technique (or open technique if no assistant is free), never the closed technique`,
    `Do not shave; clip if hair must be removed. Chlorhexidine in alcohol is the preferred skin preparation on intact skin, and alcohol must be dry before draping or diathermy to prevent fire`,
    `If in doubt, it is contaminated; whoever sees a breach must say so at once, and the correction is accepted without argument`,
    `Boiling does not sterilise; sterility is inferred from physical records, chemical indicators and biological indicators, and a wet, torn or unchanged-indicator pack is not used`,
    `The WHO Surgical Safety Checklist (Sign In, Time Out, Sign Out) reduced deaths and complications in a multinational study, but only works when spoken aloud with full attention`,
    `Swab, sharps and instrument counts are done at set points; an incorrect count stops closure until the item is found or an X-ray excludes it`,
    `After a sharps injury, wash, report immediately, and start HIV prophylaxis within hours when indicated; every surgical house officer should be immune to hepatitis B`,
    `Use bipolar diathermy on end-artery structures such as digits and the penis, and place the return plate over well-vascularised muscle away from metal and bony prominences`,
  ],

  examTips: [
    `Be able to define the three CDC categories of SSI and the 30-day and 90-day time frames, and classify a described operation into the four wound classes with an approximate infection risk`,
    `Know the three phases of the WHO Surgical Safety Checklist, when each is performed and at least three items from each, including the blood loss threshold of 500 mL or 7 mL/kg in children`,
    `Questions on sterile technique usually turn on the sterile areas of a gown, the closed versus assisted glove change, and the "if in doubt, it is contaminated" principle; read the stem for exactly what was touched`,
    `Learn the Spaulding categories with an example of each and the difference between sterilisation and disinfection, including why boiling is not sterilisation`,
    `For sharps injury questions, the first steps (wash, encourage bleeding, report) come before testing; know the approximate transmission risks for HBV, HCV and HIV and the time window for PEP`,
    `Skin preparation questions test the exceptions: no alcohol on mucosa or open wounds, no chlorhexidine in the eye, middle ear or meninges, and the fire risk of wet alcohol under drapes`,
    `Antibiotic prophylaxis questions test timing (within 120 minutes, most units within 60 minutes before incision) and the recommendation against continuing it after surgery`,
  ],

  clinicalPearls: [
    `Adjust your cap, mask, eye protection and theatre shoes before you scrub, and empty your bladder; once you are gloved you cannot fix any of them`,
    `When waiting at the table, clasp your hands in front of your chest or rest them on the draped patient; this single habit prevents most junior-doctor breaches`,
    `The sucker belongs beside the bleeding point, not on it, so that the surgeon can see the vessel to control it`,
    `A soaked cotton gown sleeve is not a barrier; change it, or cover it with a sterile sleeve, before the next delicate step`,
    `If the circulating nurse hands you a pack with an unchanged indicator or a damp patch, do not open it onto the field, however urgent the case`,
    `Pre-operative shaving on the ward the night before increases infection; if you find a razor on your ward, replace it with clippers and explain why`,
    `In plastic and hand surgery, monopolar diathermy on a digit or a narrow flap pedicle can devascularise it; ask for bipolar`,
    `Write the hepatitis B vaccination dates and your anti-HBs level in your phone; when you are injured at midnight nobody else will know your immune status`,
    `When you say "I think that is contaminated", say what and where, calmly; specific, impersonal statements are acted upon, vague ones are argued with`,
  ],

  commonMistakes: [
    `Using the closed gloving technique to replace a contaminated glove mid-operation, pushing the hand through a gown cuff that is no longer sterile`,
    `Gloving onto hands still wet with alcohol handrub, which reduces efficacy and causes skin irritation`,
    `Draping or using diathermy before alcohol-based skin preparation has dried, or allowing it to pool under the patient or in the umbilicus`,
    `Folding the arms or tucking hands into the axillae while waiting, letting hands fall below the waist, or turning the back to the field`,
    `Wearing the mask under the nose, around the neck between cases, or leaving the theatre in scrubs and returning without changing`,
    `Continuing "prophylactic" antibiotics for several days after a clean operation instead of giving a correctly timed single preoperative dose`,
    `Passing a loaded needle holder or scalpel hand to hand rather than via a neutral zone, and recapping needles with two hands`,
    `Squeezing, scrubbing or applying bleach to a needlestick wound, or delaying the report until the end of the list, which loses the window for HIV prophylaxis`,
    `Remaining silent after seeing a senior colleague contaminate a glove, out of deference`,
    `Moving a drape that has been placed back towards the incision, dragging non-sterile edges into the field`,
  ],

  references: [
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `World Health Organization. WHO Guidelines on Hand Hygiene in Health Care. Geneva: WHO; 2009.`,
    `World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med 2009;360:491–499.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis 2018;18:516–525.`,
    `Darouiche RO, Wall MJ, Itani KMF, et al. Chlorhexidine–alcohol versus povidone–iodine for surgical-site antisepsis. N Engl J Med 2010;362:18–26.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surg 2017;152:784–791.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol 1999;20:250–278.`,
    `Mischke C, Verbeek JH, Saarto A, et al. Gloves, extra gloves or special types of gloves for preventing percutaneous exposure injuries in healthcare personnel. Cochrane Database Syst Rev 2014;(3):CD009573.`,
    `Rutala WA, Weber DJ, and the Healthcare Infection Control Practices Advisory Committee. Guideline for Disinfection and Sterilization in Healthcare Facilities, 2008. Atlanta: CDC; 2008 (updated).`,
    `Association of periOperative Registered Nurses. Guidelines for Perioperative Practice. Denver: AORN (current edition).`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Federal Ministry of Health, Nigeria. National Guidelines for HIV Prevention, Treatment and Care. Abuja: National AIDS and STIs Control Programme (current edition).`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A house officer is assisting at an elective inguinal hernia repair with mesh. While waiting for the surgeon to dissect the sac, she folds her arms and tucks her gloved hands into her axillae to keep them "safe". The scrub nurse notices. What is the most appropriate action?`,
      options: [
        `No action is needed, because the axillae are covered by the sterile gown`,
        `Wipe the gloves with an alcohol swab before continuing`,
        `Change both gloves using the assisted technique before she touches the field again`,
        `Change the whole gown and both gloves, and re-scrub for a full five minutes`,
        `Continue, but avoid touching the mesh for the rest of the operation`,
      ],
      correctAnswer: 2,
      explanation: `The axillae are non-sterile areas of the gown because they cannot be seen and are subject to sweat and friction, so the gloves are contaminated, while the front of the gown is not. The correct response is to change both gloves using the assisted technique. Wiping gloves with alcohol does not restore sterility. A complete re-gown and re-scrub is unnecessary unless the gown itself is contaminated. Avoiding the mesh while continuing with contaminated gloves still contaminates the field and is especially unsafe in implant surgery.`,
    },
    {
      id: `q2`,
      question: `During a laparotomy for perforated typhoid ileitis, the surgeon's right outer glove is torn by a needle. The skin is not broken. The scrub nurse is free to help. Which technique is preferred for replacing the glove?`,
      options: [
        `Assisted gloving, with the scrub nurse holding the new glove open`,
        `Closed gloving, pulling the hand back into the gown sleeve first`,
        `Asking the circulating nurse to pull the new glove on by its cuff`,
        `Putting a new glove over the torn one without removing it`,
        `Continuing until the end of the case, because the inner glove is intact`,
      ],
      correctAnswer: 0,
      explanation: `When a scrubbed colleague is free, a glove replaced during an operation is put on by the assisted technique, with the scrub nurse holding it open; open gloving is a fallback only when no help is available. Closed gloving is wrong because the gown cuff has been passed by the hand and is no longer sterile. A non-scrubbed circulating nurse must not touch the outside of a sterile glove. Adding a glove over a torn one leaves the tear in place. Continuing ignores the defect and the risk of inner glove perforation.`,
    },
    {
      id: `q3`,
      question: `A 25-year-old woman undergoes emergency appendicectomy. At operation the appendix is gangrenous and perforated, with a localised collection of pus in the right iliac fossa. How should the wound be classified?`,
      options: [
        `Clean`,
        `Clean-contaminated`,
        `Contaminated`,
        `Dirty-infected`,
        `Clean with implant`,
      ],
      correctAnswer: 3,
      explanation: `A perforated viscus with established pus is a dirty-infected (class IV) wound, with the highest SSI risk, traditionally up to about 40%, and it needs a treatment course of antibiotics rather than prophylaxis. Clean-contaminated describes controlled entry into the gut without unusual contamination, as in elective bowel surgery. Contaminated describes acute non-purulent inflammation, gross spillage or a major break in asepsis, without established pus. Clean is incorrect because the alimentary tract was entered. The implant category is not part of this classification.`,
    },
    {
      id: `q4`,
      question: `A house officer is asked to prepare the skin for an elective thyroidectomy using chlorhexidine 2% in 70% isopropyl alcohol. The anaesthetist is impatient to start. Which step is most important for preventing a fire?`,
      options: [
        `Using a large volume of solution so that the skin is well soaked`,
        `Allowing the solution to dry completely before draping and before diathermy is used`,
        `Preparing from the periphery towards the incision`,
        `Covering the solution immediately with an adhesive incise drape`,
        `Switching the diathermy to a lower power setting`,
      ],
      correctAnswer: 1,
      explanation: `Alcohol-based skin preparation is flammable until it has evaporated; pooled solution or vapour trapped under drapes can be ignited by diathermy. Allowing it to dry fully before draping, avoiding pooling and protecting the drapes are the key preventive steps. Soaking the skin increases pooling and fire risk. Preparation should run from the incision outwards, not inwards, but that concerns contamination rather than fire. An incise drape over wet alcohol traps vapour. Reducing power does not reliably prevent ignition of alcohol vapour.`,
    },
    {
      id: `q5`,
      question: `A house officer sustains a deep needlestick injury with a hollow needle while assisting at a debridement. The source patient's status is unknown. He is unsure of his own hepatitis B immunity. What is the most appropriate immediate action?`,
      options: [
        `Squeeze the wound hard and soak it in hypochlorite for ten minutes`,
        `Finish the debridement, then report the injury at the end of the list`,
        `Take blood from the source patient himself, without discussion, to save time`,
        `Start a five-day course of oral co-amoxiclav and review if he becomes unwell`,
        `Leave the field, let the wound bleed gently and wash it with soap and water, then report at once`,
      ],
      correctAnswer: 4,
      explanation: `First aid is to leave the field, encourage gentle bleeding and wash with soap and running water, then report immediately so that source testing, baseline testing and post-exposure prophylaxis can start within the window, ideally within two hours for HIV. Vigorous squeezing and caustic agents damage tissue without proven benefit. Delaying the report until the end of the list wastes time that matters for prophylaxis. Testing the source requires consent and counselling. Antibiotics have no role in preventing blood-borne virus transmission.`,
    },
    {
      id: `q6`,
      question: `Which statement about the sterile areas of a scrubbed person's gown is correct?`,
      options: [
        `The whole front of the gown from neck to hem is sterile`,
        `The front from chest to the level of the sterile field and the sleeves from above the elbow to the cuff are sterile`,
        `A wrap-around gown is sterile on the back once the tie has been fastened`,
        `The cuffs remain sterile throughout the operation`,
        `The shoulders and axillae are sterile because they are covered by the gown`,
      ],
      correctAnswer: 1,
      explanation: `By convention, a gown is sterile in front from chest level to the level of the sterile field, and on the sleeves from about 5 cm above the elbow to the cuff. The neckline, shoulders and axillae are non-sterile because of friction, sweat and the inability to see them. The back is non-sterile even on wrap-around gowns because it cannot be monitored. The area below table level is non-sterile. Cuffs become non-sterile once the hand has passed through them, which is why closed gloving is not used for glove changes.`,
    },
    {
      id: `q7`,
      question: `A 60-year-old man is scheduled for an elective excision of a sacral pressure ulcer with flap reconstruction. On the morning of surgery the house officer finds that a ward attendant shaved the area with a razor the previous evening. What is the most important implication?`,
      options: [
        `None, because shaving the night before is the recommended practice`,
        `Surgery must be postponed for six weeks`,
        `The skin should now be prepared with aqueous solutions only`,
        `The risk of SSI is increased, and the ward's practice should be changed to clipping only when necessary`,
        `The patient needs five days of postoperative antibiotics to compensate`,
      ],
      correctAnswer: 3,
      explanation: `Razor shaving causes microabrasions that become colonised, and shaving, particularly the night before, increases SSI. WHO recommends against shaving at any time; hair should be removed only if needed, with clippers, close to surgery. The ward practice should be corrected. Shaving is not recommended practice. A six-week postponement is not a standard rule and would usually be disproportionate. The choice of skin antiseptic is not determined by shaving. Extending antibiotic prophylaxis after surgery does not prevent SSI and is advised against.`,
    },
    {
      id: `q8`,
      question: `A general surgical list is running late and the theatre air conditioning has failed. A nurse props open both operating room doors and places a standing fan in the doorway pointing towards the table. What is the main infection-control concern?`,
      options: [
        `Air from the corridor carrying skin squames and bacteria is driven across the sterile field`,
        `The fan's motor will interfere with the pulse oximeter`,
        `The lower temperature will cause the antiseptic to evaporate too slowly`,
        `The fan will dry out the sterile drapes and cause them to tear`,
        `Open doors increase the risk of wrong-site surgery`,
      ],
      correctAnswer: 0,
      explanation: `Theatres are kept at positive pressure with closed doors so that air flows outwards. Open doors and a fan blowing from the corridor reverse this and drive skin squames and bacteria from less clean areas across the field, increasing exogenous contamination. A fan does not interfere with oximetry or tear drapes, and cooling does not meaningfully slow antiseptic evaporation. Open doors are not the mechanism of wrong-site surgery. If cooling is essential, fans should be positioned so that they do not blow across the field, and doors kept shut.`,
    },
    {
      id: `q9`,
      question: `The scrub nurse opens an instrument set for an emergency caesarean section and notices that the internal chemical indicator strip has not changed colour, although the external tape has. What should be done?`,
      options: [
        `Use the set, because the external tape confirms sterilisation`,
        `Use the set but give an extra dose of antibiotic`,
        `Wipe the instruments with povidone-iodine and use them`,
        `Boil the instruments for 20 minutes and then use them`,
        `Do not use the set; obtain another sterile set and report the failure to the sterile services unit`,
      ],
      correctAnswer: 4,
      explanation: `External tape shows only that the pack has been through a cycle; the internal indicator shows whether sterilising conditions reached the contents. An unchanged internal indicator means sterility cannot be assumed, so the set must not be used, an alternative obtained, and the failure reported so that the load and the autoclave can be investigated. Extra antibiotics and antiseptic wiping do not sterilise instruments. Boiling disinfects but does not kill bacterial spores, so it is not sterilisation and is not an acceptable substitute for critical items.`,
    },
    {
      id: `q10`,
      question: `At the Time Out before an elective excision of a lipoma under general anaesthesia, the house officer remembers that on the ward the patient described a severe rash after a previous course of amoxicillin, which is not recorded in the anaesthetic chart. Cefuroxime has been drawn up. What should he do?`,
      options: [
        `Say nothing, because the anaesthetist is responsible for allergies`,
        `Wait until after the operation and then document the allergy in the notes`,
        `State the history clearly during the Time Out so the team can decide on the prophylactic antibiotic`,
        `Quietly remove the cefuroxime from the anaesthetic trolley`,
        `Ask the patient, who is already anaesthetised, to confirm the history`,
      ],
      correctAnswer: 2,
      explanation: `The Time Out exists so that every team member can share critical information before incision, regardless of seniority. An undocumented penicillin allergy is directly relevant to the choice of prophylactic antibiotic, so it should be said aloud for the team to decide. Staying silent or delaying documentation risks a reaction. Removing a drug without telling anyone bypasses communication and may cause other errors. The patient cannot confirm anything under anaesthesia. Also, for a clean lipoma excision without implant, prophylaxis may not be indicated at all.`,
    },
    {
      id: `q11`,
      question: `A circulating nurse is asked to open a suture packet onto the scrub nurse's sterile trolley. Which practice is correct?`,
      options: [
        `Peel the packet away from the field and present the inner packet so the scrub nurse can take it without touching the outer wrapper`,
        `Reach across the trolley and place the suture in the middle of the instruments`,
        `Remove the inner packet with ungloved fingers and drop it onto the trolley`,
        `Tear the packet open with the teeth to save time`,
        `Open the packet below table level so the scrub nurse can reach down for it`,
      ],
      correctAnswer: 0,
      explanation: `Sterile items are presented so that only the sterile inner contents cross onto the field: the outer wrapper is peeled back away from the field and the scrub nurse takes the item or it is gently flipped onto the trolley. Non-scrubbed staff must never reach across a sterile field. Ungloved fingers touching the inner packet contaminate it. Teeth contaminate packaging and are unacceptable. Anything below table level is non-sterile, and a scrubbed person reaching down contaminates their gloves.`,
    },
    {
      id: `q12`,
      question: `A house officer is preparing a 3-week-old term infant for a hernia repair and a 30-year-old woman for an examination under anaesthesia of the vagina. Which skin and mucosal preparation choice is most appropriate?`,
      options: [
        `Chlorhexidine 2% in 70% alcohol generously applied for both patients`,
        `Plain soap and water for both, with no antiseptic`,
        `Follow the neonatal policy for the infant, avoiding pooling, and use aqueous povidone-iodine for the vagina`,
        `Alcoholic povidone-iodine for the vagina and aqueous chlorhexidine for the infant's eyes`,
        `Hydrogen peroxide for both patients`,
      ],
      correctAnswer: 2,
      explanation: `Neonatal skin is thin and absorptive, and alcohol-based chlorhexidine can cause chemical burns, especially in preterm and very young infants when it pools; local neonatal policy should guide the agent and concentration. Mucous membranes such as the vagina are prepared with aqueous agents, commonly aqueous povidone-iodine, because alcohol burns mucosa. Generous alcoholic chlorhexidine is wrong for both patients. Soap alone is inadequate antisepsis. Chlorhexidine should be kept away from the eyes. Hydrogen peroxide is not a recommended skin preparation agent.`,
    },
    {
      id: `q13`,
      question: `During a long caesarean section, the scrub nurse reports that the swab count before closure of the abdominal wall is one short. The surgeon wants to close because the patient is stable. What is the correct course?`,
      options: [
        `Close and arrange an abdominal X-ray on the ward the next day`,
        `Close the skin and document the discrepancy in the operation note`,
        `Close, because swabs are usually found later in the waste bin`,
        `Recount once and close regardless of the result`,
        `Stop closure, search the wound, field and floor, and obtain an intraoperative X-ray if the swab is not found`,
      ],
      correctAnswer: 4,
      explanation: `An incorrect count requires closure to stop while the cavity, drapes, floor and waste are searched; if the item is still missing, an X-ray is obtained before the patient leaves theatre, using X-ray detectable swabs. Closing and imaging the next day exposes the patient to a second anaesthetic and operation if a swab is found. Documentation alone does not address the risk of a retained item, which is a never event. Assuming the swab is in the waste is unsafe, and a single recount followed by closure regardless defeats the purpose of counting.`,
    },
    {
      id: `q14`,
      question: `A plastic surgeon is releasing a digital contracture in a 40-year-old woman's little finger. The house officer is asked to control a small bleeding point on the radial digital neurovascular bundle side. Which haemostatic instrument should be used?`,
      options: [
        `Monopolar diathermy on coagulation setting`,
        `Monopolar diathermy on cutting setting`,
        `Monopolar spray coagulation`,
        `Bipolar diathermy at low power`,
        `A hot cautery from a heated metal rod`,
      ],
      correctAnswer: 3,
      explanation: `Digits have end arteries, so monopolar current concentrated in the narrow base of a finger can coagulate the digital vessels and devascularise it. Bipolar diathermy confines the current to the tissue between the forceps tips, at low power and with precision, and is used for digits, the penis and narrow flap pedicles. All monopolar modes, including cutting and spray, pass current through the digit to the return plate. A heated metal rod causes uncontrolled thermal injury and is inappropriate near a neurovascular bundle.`,
    },
    {
      id: `q15`,
      question: `A theatre manager wants to know which sterilisation method is the standard for reusable stainless steel surgical instruments in a hospital sterile services unit. Which is it?`,
      options: [
        `Boiling water for 30 minutes`,
        `Steam under pressure in an autoclave`,
        `Ethylene oxide gas`,
        `Gamma irradiation`,
        `Soaking in 2% glutaraldehyde for 20 minutes`,
      ],
      correctAnswer: 1,
      explanation: `Steam under pressure is the reference method for heat-tolerant reusable instruments: it is reliable, fast, inexpensive and non-toxic, and can be monitored with physical, chemical and biological indicators. Boiling does not kill spores, so it disinfects rather than sterilises. Ethylene oxide is reserved for heat-sensitive devices because it is toxic and needs long aeration. Gamma irradiation is an industrial method for single-use items. A short soak in glutaraldehyde achieves high-level disinfection only; sterilisation requires much longer contact times.`,
    },
    {
      id: `q16`,
      question: `A house officer has completed an antiseptic soap scrub and walks into the operating room. Which handling of her hands and arms is correct?`,
      options: [
        `Hands held down by the sides so water drips onto the floor`,
        `Hands held behind the back to keep them away from others`,
        `Hands held above the head so that nobody can brush against them`,
        `Hands held up in front of the chest, above the elbows, pushing the door open with her back`,
        `Hands held in front, with the elbows higher than the hands so water runs to the fingertips`,
      ],
      correctAnswer: 3,
      explanation: `After a soap scrub, hands are held up in front of the chest and above the elbows, so water drains from the cleanest area (fingertips) to the least clean (elbows), and the door is pushed with the back. Hands at the sides or behind the back are out of sight and liable to contamination. Hands above the head are uncomfortable and allow water to run down the arms towards the axillae, and they are out of the field of view. Elbows higher than hands lets water run from the elbows back onto the fingertips.`,
    },
    {
      id: `q17`,
      question: `A house officer is asked when the prophylactic antibiotic should be given for an elective open cholecystectomy. Which timing best reflects the WHO recommendation?`,
      options: [
        `The night before surgery on the ward`,
        `Within 120 minutes before the skin incision, with many units aiming for the hour before incision`,
        `At skin closure, so that levels are highest in the recovery room`,
        `Only if the bile is found to be infected at operation`,
        `Starting at induction and continued for five days after surgery`,
      ],
      correctAnswer: 1,
      explanation: `WHO recommends that prophylactic antibiotics be given within 120 minutes before incision, considering the drug's half-life, so that tissue concentrations are adequate when contamination occurs; many units aim for the last hour. Giving it the night before means levels have fallen by the time of incision. Giving it at closure is too late to protect the wound. Waiting for infected bile turns prophylaxis into treatment. WHO recommends against continuing prophylaxis after surgery, since it does not reduce SSI and promotes resistance.`,
    },
    {
      id: `q18`,
      question: `Before applying the diathermy return plate for a laparotomy in a 55-year-old man with a left total hip replacement, which site is best?`,
      options: [
        `Over the left greater trochanter`,
        `Over the left thigh close to the prosthesis`,
        `Over the sacrum`,
        `Over a scar on the left buttock`,
        `Over the right thigh muscle on clean, dry, hair-free skin`,
      ],
      correctAnswer: 4,
      explanation: `The return electrode should be on clean, dry, hair-free skin over well-vascularised muscle, close to the operative site and away from bony prominences, scars and metal implants. The right thigh meets these criteria. The left thigh and trochanter are near the prosthesis, which may concentrate current and cause burns, and the trochanter and sacrum are bony prominences with poor tissue contact. Scar tissue is poorly vascularised and conducts current unevenly, increasing the risk of a plate burn.`,
    },
    {
      id: `q19`,
      question: `The power supply fails ten minutes before the end of an autoclave cycle containing instrument sets for the afternoon list. The orderly suggests that the sets "were nearly done" and can be used. What is correct?`,
      options: [
        `The cycle has failed; the load must be reprocessed from the beginning`,
        `The sets can be used if the external tape has changed colour`,
        `The sets can be used for clean cases only`,
        `The sets can be used after spraying with alcohol`,
        `The sets can be used if they feel hot to the touch`,
      ],
      correctAnswer: 0,
      explanation: `Sterilisation depends on maintaining the specified temperature and pressure for the full holding time; an interrupted cycle cannot be assumed to have achieved sterility, so the load must be reprocessed from the start. External tape may change early and does not confirm that the full cycle was completed. Clean cases need sterile instruments just as much, and implant cases even more. Alcohol spraying does not sterilise. Heat felt on the surface says nothing about the conditions achieved inside the packs for the required time.`,
    },
    {
      id: `q20`,
      question: `A house officer is inserting a central venous catheter on the ward in a patient on parenteral nutrition. Which set of precautions is most appropriate?`,
      options: [
        `Non-sterile gloves and a clean tray, because the procedure is quick`,
        `Sterile gloves only, with povidone-iodine applied and immediately wiped off`,
        `Cap, mask, sterile gown, sterile gloves, full-body sterile drape and chlorhexidine in alcohol allowed to dry`,
        `Sterile gloves and a small fenestrated towel, preferring the femoral site`,
        `No gloves, so that the vein can be palpated more easily`,
      ],
      correctAnswer: 2,
      explanation: `Central venous catheter insertion is a surgical aseptic procedure. Maximal sterile barrier precautions with cap, mask, sterile gown, sterile gloves and a full-body drape, plus chlorhexidine-alcohol skin preparation allowed to dry, are core elements of bundles shown to reduce line infections. Non-sterile gloves are adequate only for standard procedures with small key parts. Antiseptic wiped off before drying loses its effect. Small drapes allow contamination of the long guidewire, and the femoral site carries a higher infection risk. Ungloved insertion is unacceptable.`,
    },
    {
      id: `q21`,
      question: `A 34-year-old house officer, scrubbed for a long orthopaedic case, becomes pale, sweaty and lightheaded while holding a retractor. What should she do?`,
      options: [
        `Hold on until the end of the case to avoid disrupting the operation`,
        `Lean forward on the patient to steady herself`,
        `Quietly lower her head below the level of the table`,
        `Drink water through her mask while staying scrubbed`,
        `Tell the surgeon she needs to step out, hand over the retractor, step back from the field and sit down`,
      ],
      correctAnswer: 4,
      explanation: `These are features of an impending vasovagal faint. The safe response is to tell the team early, hand over the task, step away from the sterile field and sit or lie down, preventing a fall onto the patient or the field. Holding on risks collapse into the wound. Leaning on the patient may injure them and contaminate her gown. Lowering the head below the table breaks asepsis. Drinking through a mask while scrubbed is not possible without contaminating the mask and gloves, and does not address the immediate risk.`,
    },
    {
      id: `q22`,
      question: `A house officer reports that a colleague's watch was visible beneath his gown sleeve while he scrubbed for a skin graft. When raised, the colleague says the watch is under the gown so it does not matter. What is the best response?`,
      options: [
        `Agree, because anything under the gown is protected`,
        `Suggest he applies extra handrub over the watch strap`,
        `Ask him to remove the watch and re-scrub, because jewellery prevents effective hand antisepsis`,
        `Report him to the medical director before saying anything to him`,
        `Allow him to continue but avoid assisting him with the graft`,
      ],
      correctAnswer: 2,
      explanation: `Watches, rings and bracelets prevent effective antisepsis of the skin beneath them, harbour organisms and can tear gloves, so they must be removed before scrubbing; once removed, the scrub must be repeated. Being under the gown does not help, since the scrubbed forearm is part of the area that must be decontaminated and gloves and cuffs are often breached. Extra handrub cannot reach skin beneath a strap. Formal reporting without first raising the concern directly is disproportionate. Ignoring the problem leaves the patient at risk.`,
    },
    {
      id: `q23`,
      question: `A nurse asks why the hospital insists on wearing masks covering both nose and mouth in the operating room when sterile instruments are open. Which explanation is most accurate?`,
      options: [
        `Masks reduce droplets from the nose and mouth of the team reaching the open field and also protect the wearer from splashes`,
        `Masks filter all airborne bacteria from theatre air`,
        `Masks are needed only by the operating surgeon`,
        `Masks prevent the transmission of skin squames from the scalp`,
        `Masks make it unnecessary to keep doors closed`,
      ],
      correctAnswer: 0,
      explanation: `Surgical masks reduce the spread of droplets from the mouth and nose of the team onto open instruments and wounds, and protect the wearer from blood and fluid splashes; they must cover both nose and mouth to work. They do not filter all airborne bacteria, much of which is carried on skin squames from all over the body. All personnel in the room when sterile items are open should be masked, not only the surgeon. Scalp squames are addressed by caps. Masks do not replace ventilation, closed doors and minimal movement.`,
    },
    {
      id: `q24`,
      question: `A 45-year-old woman is having an elective breast lumpectomy. The scrub nurse places a side drape whose edge lies about 5 cm further from the marked incision than the surgeon wants, leaving a wider strip of prepared skin exposed. What should be done?`,
      options: [
        `Slide the placed drape inwards towards the incision to the intended line`,
        `Lay a fresh sterile drape over it at the intended line, or remove it and place a new one correctly`,
        `Cut a new edge in the drape with scissors at the intended line`,
        `Fold the outer edge of the drape inwards with a gloved hand`,
        `Ask the circulating nurse to reach in and adjust the drape`,
      ],
      correctAnswer: 1,
      explanation: `A drape that has been placed is never moved towards the incision, because that drags skin and drape edges from the periphery into the field. The safe corrections are to add a fresh sterile drape at the intended line or to discard the drape and place a new one. Sliding it inwards is the classic error. Cutting the drape leaves an uncontrolled edge and lint. Folding the outer, less clean edge inwards with a glove contaminates both. A non-scrubbed nurse must never reach over or touch the sterile field.`,
    },
    {
      id: `q25`,
      question: `A rural hospital has unreliable running water. The medical officer asks which approach to surgical hand antisepsis is best for the theatre. What should be advised?`,
      options: [
        `Scrub in a shared basin of chlorhexidine solution changed once daily`,
        `Use a brush with soap and stored water for ten minutes`,
        `Wear two pairs of gloves without any hand antisepsis`,
        `Use an alcohol-based handrub, such as a WHO-formulation product made by the pharmacy, after washing visibly soiled hands`,
        `Use plain soap and water only, without antiseptic`,
      ],
      correctAnswer: 3,
      explanation: `WHO accepts either a soap scrub or an alcohol-based handrub; where running water is unreliable, handrub is the logical choice because it acts rapidly, is well tolerated and needs no running water. WHO provides formulations that hospital pharmacies can make locally, and soap washing is needed only for visibly soiled hands. A shared basin becomes contaminated and spreads organisms. Prolonged brushing damages skin without reducing counts further and stored water may be contaminated. Double gloving reduces perforation but does not replace antisepsis because gloves fail. Plain soap removes transient flora but provides inadequate surgical antisepsis.`,
    },
  ],
};

export default article;
