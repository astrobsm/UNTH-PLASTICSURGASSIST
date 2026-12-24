import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Fundamental Concepts and Terminology in General Surgery',

  overview: `Every specialty has a language, and surgery has one of the oldest. When a registrar on call says "the patient has an obstructed, not yet strangulated, right inguinal hernia; she is ASA 2E and NCEPOD urgent, so book her for the next list", that single sentence carries a diagnosis, a judgement about tissue viability, a statement of anaesthetic risk and a decision about timing. A house officer who does not understand every word cannot act on it safely, and a student who cannot use the words cannot present a patient, write a clerking note or follow a ward round.

Surgical terminology is not decoration. It exists because surgeons, anaesthetists, nurses and laboratory staff must transfer precise information quickly, often at night, often across a shift change, and often by telephone. Ambiguous words cause harm: "the wound is infected" may mean a little redness that needs nothing, or a deep organ/space collection that needs a return to theatre. "Urgent" may mean within the hour to one person and within the week to another. Standard classifications (the CDC wound classes, the ASA physical status scale, the NCEPOD urgency categories, the Clavien–Dindo grading of complications, the Sepsis-3 definitions) were created to remove that ambiguity, and they are also the basis of audit, research and medicolegal documentation.

This lecture is the foundation of the first surgery posting (Surgery 1: basic surgical principles and procedures). It builds from first principles. It begins with what surgery is and why it matters to global and Nigerian health, then teaches how surgical words are built from Greek and Latin roots so that you can work out the meaning of a term you have never seen. It then works through the main frameworks a surgeon uses every day: classification of operations by urgency, purpose, magnitude and approach; preoperative risk and consent; the pathological vocabulary of inflammation, ulcers, sinuses, fistulae, cysts, hernias and tumours; infection, sepsis and wound classification; asepsis and sterilisation; healing and haemostasis; the timeline and grading of complications; documentation and handover; special groups; and practice in a resource-limited hospital such as ours.

Two related subjects have their own full articles in this library (surgical wounds and wound management, and sutures and surgical instruments), so here they are covered only as far as their vocabulary is concerned. Throughout, the emphasis is on using words correctly because the correct word leads to the correct action. A medical student should finish able to define and use every term in the tables; a house officer should finish able to apply them at the bedside, in the emergency room and in the operation note.`,

  learningObjectives: [
    'Define surgery and describe the burden of surgical disease and the gap in access to surgical care globally and in Nigeria, using the Lancet Commission on Global Surgery framework.',
    'Construct and interpret surgical terms from their Greek and Latin roots, prefixes and suffixes, and distinguish commonly confused pairs such as -otomy, -ostomy and -ectomy.',
    'Classify an operation by urgency (NCEPOD), purpose, magnitude and approach, and use these categories to make and communicate a timing decision.',
    'Assign an ASA physical status grade with the E modifier and explain the elements of valid informed consent, including capacity, disclosure of material risks and emergency exceptions.',
    'Use the pathological vocabulary of surgery correctly: abscess versus cellulitis, ulcer, sinus, fistula, cyst and pseudocyst, gangrene, hernia states, and benign versus malignant neoplasms.',
    'Apply the Sepsis-3 definitions, the CDC wound classes and the CDC surgical site infection categories to clinical scenarios and state the management consequence of each.',
    'Distinguish sterilisation, disinfection, antisepsis and asepsis, and apply the Spaulding classification to choose how an instrument should be reprocessed.',
    'Describe healing by primary, secondary and tertiary intention, primary, reactionary and secondary haemorrhage, and grade a postoperative complication with the Clavien–Dindo system.',
    'Write a clear clerking summary, operation note and SBAR handover using standard terms and safe abbreviations.',
  ],

  sections: [
    {
      title: 'Surgery as a Discipline',
      content: `The word **surgery** comes from the Greek cheirourgia, from cheir (hand) and ergon (work): "hand work". The modern definition is broader. Surgery is the branch of medicine that treats disease, injury and deformity by operative or manual procedures, including the decision whether to operate, the preparation of the patient, the operation itself and the care that follows. A surgeon is a doctor trained to make those decisions and carry them out, and most of a surgeon's working time is spent outside the operating theatre: in clinics, on wards and in the emergency room. A good surgeon is defined less by the hands than by judgement, which is why a large part of this posting is about language, assessment and decision making rather than technique.

**General surgery** is the specialty concerned with the abdomen and its contents (the alimentary tract, liver, biliary tree, pancreas and spleen), the breast, the endocrine glands of the neck, the skin and soft tissues, hernias of the abdominal wall, and the initial assessment and resuscitation of the injured patient. In many Nigerian and West African hospitals the general surgeon also manages a wide range of urological, paediatric, orthopaedic and plastic surgical problems because subspecialists are few, so the general surgeon here must be genuinely general.`,
      subsections: [
        {
          title: 'The burden of surgical disease',
          content: `Surgical conditions are not a luxury of rich countries. Injuries, obstructed labour, cancers, congenital anomalies, hernias, abdominal emergencies and infections such as abscesses and osteomyelitis all need an operation for cure or control. The **Lancet Commission on Global Surgery** (Meara and colleagues, 2015) estimated that about 5 billion people worldwide lack access to safe, affordable surgical and anaesthesia care when they need it, that about 143 million additional procedures are needed each year in low- and middle-income countries, and that about 33 million people each year face catastrophic health expenditure from paying for surgery and anaesthesia. The Commission described surgery as "an indivisible, indispensable part of health care".

The Commission proposed six core indicators for national surgical systems, now widely used in Africa:

| Indicator | What it measures | Target proposed |
|---|---|---|
| Access to timely essential surgery | Proportion of the population within 2 hours of a facility able to perform caesarean section, laparotomy and treatment of open fracture | At least 80% coverage by 2030 |
| Specialist surgical workforce density | Surgeons, anaesthetists and obstetricians per 100,000 population | At least 20 per 100,000 by 2030 |
| Surgical volume | Procedures done per 100,000 population per year | 5,000 per 100,000 by 2030 |
| Perioperative mortality rate | Deaths in hospital after surgery, reported nationally | 100% of countries tracking it by 2030 |
| Protection against impoverishing expenditure | Proportion protected from impoverishment by out-of-pocket payment | 100% by 2030 |
| Protection against catastrophic expenditure | Proportion protected from catastrophic payment | 100% by 2030 |

Caesarean section, laparotomy and treatment of an open fracture are called the **Bellwether procedures**: a hospital that can safely do all three has the staff, theatre, anaesthesia, blood and sterilisation it needs for most emergency surgery. In 2015 the World Health Assembly passed resolution WHA68.15 on strengthening emergency and essential surgical care and anaesthesia as part of universal health coverage, and Nigeria later developed a National Surgical, Obstetrics, Anaesthesia and Nursing Plan (NSOANP). Nigeria, like most of sub-Saharan Africa, falls well short of the workforce density target, and out-of-pocket payment remains the commonest way patients pay for surgery here. That reality shapes the decisions you will see on every ward round.`,
        },
        {
          title: 'The surgical team and its roles',
          content: `Surgery is a team activity. In a Nigerian teaching hospital the surgical firm is usually led by one or more **consultants**, supported by senior registrars and registrars (residents in training), house officers and medical students. In theatre the team adds the anaesthetist, the scrub nurse (who is gowned and gloved and handles instruments), the circulating or "runner" nurse (who is not scrubbed and fetches items and counts), theatre attendants, and sometimes a perfusionist or radiographer.

Useful role terms:

- **Operating surgeon**: the surgeon who performs the key steps and takes responsibility for the operation.
- **Assistant**: retracts, cuts sutures, uses suction and helps with exposure; the first assistant stands opposite the surgeon.
- **Scrub nurse**: responsible with the surgeon for the swab, needle and instrument count.
- **Anaesthetist**: responsible for anaesthesia, airway, monitoring, fluids and often blood transfusion during the operation.
- **House officer**: the doctor who clerks, prepares, consents (under supervision and only for procedures they understand), writes the drug chart and fluid plan, and follows the patient after operation.

A useful rule for the student: on the ward, know your patients; in theatre, know your place. Ask where to stand, do not touch anything blue or green without being scrubbed, and if in doubt about sterility, assume it has been broken and say so.`,
        },
      ],
    },
    {
      title: 'Building Surgical Words',
      content: `Most surgical terms are built from Greek or Latin parts: a **root** that names the organ or tissue, often a **prefix** that describes position, number or quality, and a **suffix** that describes the procedure or condition. Learning about forty word parts lets you decode several thousand terms. For example, **cholecystectomy** is chole (bile) + cyst (bladder, sac) + ectomy (removal): removal of the gallbladder. **Choledochojejunostomy** is choledocho (common bile duct) + jejuno (jejunum) + ostomy (making an opening): an anastomosis between the common bile duct and the jejunum.

The suffix is the most important part, because confusing two suffixes changes the operation completely.`,
      subsections: [
        {
          title: 'Procedure suffixes',
          content: `| Suffix | Meaning | Example |
|---|---|---|
| -ectomy | Removal of an organ or part | Appendicectomy, mastectomy, thyroidectomy |
| -otomy | Cutting into an organ, usually then closed | Laparotomy, choledochotomy, tracheotomy |
| -ostomy | Making a new opening, to the skin or between two hollow organs | Colostomy, gastrojejunostomy, tracheostomy |
| -orrhaphy | Repair by suturing | Herniorrhaphy, perineorrhaphy |
| -oplasty | Reshaping or reconstruction | Hernioplasty (with mesh), pyloroplasty, rhinoplasty |
| -opexy | Fixing in position | Orchidopexy, rectopexy, gastropexy |
| -oscopy | Looking inside with an instrument | Laparoscopy, gastroscopy, cystoscopy |
| -ography | Imaging, recording a picture | Cholangiography, angiography |
| -centesis | Puncture to withdraw fluid | Paracentesis, thoracocentesis, amniocentesis |
| -lysis | Freeing or dissolving | Adhesiolysis, thrombolysis |
| -desis | Fusing or binding together | Arthrodesis, pleurodesis |
| -tripsy | Crushing | Lithotripsy |

Note the commonly confused triad: a **tracheotomy** is the incision into the trachea; a **tracheostomy** is the resulting opening maintained with a tube; there is no "tracheotectomy" in ordinary practice, but a laryngectomy leaves a permanent tracheostome. A **laparotomy** opens the abdomen; a **laparoscopy** looks into it through ports. **Herniorrhaphy** repairs a hernia by suture; **hernioplasty** reinforces it, usually with mesh; **herniotomy** (used in children) means excising the hernial sac alone.`,
        },
        {
          title: 'Condition suffixes and prefixes',
          content: `| Part | Meaning | Example |
|---|---|---|
| -itis | Inflammation | Appendicitis, cholecystitis, mastitis |
| -oma | Swelling, tumour | Lipoma, fibroma, haematoma (not a tumour) |
| -algia, -dynia | Pain | Mastalgia, coccydynia |
| -rrhoea | Flow, discharge | Otorrhoea, rhinorrhoea |
| -rrhage | Bursting forth of blood | Haemorrhage |
| -ptosis | Downward displacement | Visceroptosis, blepharoptosis |
| -megaly | Enlargement | Hepatomegaly, splenomegaly |
| -iasis | A condition, often with stones | Cholelithiasis, urolithiasis |
| -penia | Deficiency | Thrombocytopenia, sarcopenia |
| -aemia | In the blood | Bacteraemia, uraemia |
| Hyper-, hypo- | Above, below | Hyperplasia, hypoplasia |
| Peri-, para- | Around, beside | Perianal, paraumbilical |
| Sub-, supra-, infra- | Below, above, below | Subphrenic, supraclavicular, infraumbilical |
| Trans-, retro- | Across, behind | Transanal, retroperitoneal |
| Endo-, exo- | Inside, outside | Endoscopy, exophytic |

The suffix -oma does not always mean neoplasm. A haematoma is a collection of blood, a granuloma is a nodular chronic inflammatory lesion, and a seroma is a collection of serous fluid. Conversely, some malignant tumours do not end in -oma (leukaemia).`,
        },
        {
          title: 'Eponyms, positions and abbreviations',
          content: `Many structures, signs and operations carry the names of people: McBurney's point, Murphy's sign, Courvoisier's law, Kocher's incision, Hartmann's procedure, Whipple's operation. Eponyms are part of surgical culture and examiners use them, but always be able to describe what the eponym means in plain anatomical words. Saying "Hartmann's procedure: resection of the sigmoid colon with an end colostomy and closure of the rectal stump" shows understanding; saying only "Hartmann's" does not.

Positional terms come from anatomy (anterior, posterior, medial, lateral, proximal, distal, superficial, deep) and from theatre: **supine** (lying on the back), **prone** (lying face down), **lateral decubitus**, **lithotomy** (legs raised in stirrups), **Trendelenburg** (head down) and **reverse Trendelenburg** (head up). For the abdomen we use nine regions (right and left hypochondrium, epigastrium, right and left lumbar or flank, umbilical, right and left iliac fossa, and suprapubic or hypogastric) or four quadrants.

Abbreviations save time but cause errors. Use only those your hospital recognises, and never abbreviate drug names, doses or the side of an operation. Write "right" and "left" in full on consent forms and theatre lists. Avoid "U" for units and trailing zeros ("5.0 mg" may be read as 50 mg). If a reader could misread it, write it out.`,
        },
      ],
    },
    {
      title: 'Classifying Operations by Urgency',
      content: `The most important classification for a house officer is urgency, because it decides how quickly you must act and whom you must call. Older textbooks use three words (emergency, urgent and elective), but these words mean different things to different people. In the United Kingdom the **National Confidential Enquiry into Patient Outcome and Death (NCEPOD)** published a four-category classification of intervention in 2004 that is now widely used, including in Nigerian teaching hospitals, for booking theatre and for audit.

| NCEPOD category | Description | Target time | Typical examples |
|---|---|---|---|
| Immediate (1) | Life, limb or organ saving intervention; resuscitation simultaneous with surgery | Within minutes | Ruptured abdominal aortic aneurysm, major trauma haemorrhage, ruptured ectopic pregnancy with shock |
| Urgent (2) | Acute onset or deterioration of a condition that threatens life, limb or organ survival | Within hours of the decision | Perforated viscus with peritonitis, strangulated hernia, testicular torsion, necrotising soft tissue infection |
| Expedited (3) | Stable patient needing early intervention for a condition not immediately threatening | Within days | Closed fractures, tumour with impending obstruction, abscess in a stable patient |
| Elective (4) | Intervention planned or booked in advance of routine admission | Planned | Reducible hernia repair, thyroidectomy for euthyroid goitre, cholecystectomy for biliary colic |

Notice that the category is decided by the patient's condition and the consequence of delay, not by the diagnosis alone. Appendicitis in a well young man may be expedited to the next morning's list after antibiotics; perforated appendicitis with generalised peritonitis and septic shock is urgent, with resuscitation started at once.`,
      subsections: [
        {
          title: 'Resuscitation before or during surgery',
          content: `An emergency patient is resuscitated first, then operated on, unless the operation itself is the resuscitation. In a patient with a ruptured spleen and ongoing bleeding, no amount of fluid will restore the circulation until the bleeding is controlled, so the operation and resuscitation proceed together (damage control). In contrast, a patient with perforated peptic ulcer and septic shock benefits from a short period (often a few hours) of oxygen, intravenous fluids, analgesia, a nasogastric tube, a urinary catheter, blood cultures and broad-spectrum antibiotics before induction, because anaesthetising a hypovolaemic, acidotic patient may cause cardiac arrest.

The house officer's job in this window is practical:

1. Assess airway, breathing and circulation, and call for senior help early.
2. Secure two large-bore intravenous cannulae and send blood for full blood count, urea and electrolytes, glucose, group and cross-match, and other tests the case needs.
3. Start fluid resuscitation and monitor response (pulse, blood pressure, capillary refill, mental state and urine output).
4. Give analgesia; adequate analgesia does not mask surgical signs.
5. Keep the patient nil by mouth and record the time of the last meal.
6. Inform the theatre, the anaesthetist and the blood bank, and document the urgency category.`,
        },
        {
          title: 'Elective and day-case surgery',
          content: `**Elective** surgery is surgery whose timing can be chosen. That freedom carries a duty: the patient should arrive in the best possible condition. Anaemia should be corrected, diabetes and hypertension controlled, chest infections treated, smoking stopped (ideally at least four weeks before), drugs such as anticoagulants planned around the operation, and nutrition improved. An elective operation done on an unprepared patient is a preventable risk.

**Day-case** (ambulatory) surgery means the patient is admitted, operated on and discharged on the same day. It suits short, low-blood-loss procedures in fit patients with a responsible adult at home and access to a telephone and transport, for example excision of a lipoma, inguinal hernia repair in a fit adult, circumcision, or herniotomy in a child. Day-case surgery reduces cost and bed occupancy, which matters greatly in a resource-limited hospital, but it needs clear discharge criteria and written advice on what to do if problems develop.`,
        },
      ],
    },
    {
      title: 'Classifying Operations by Purpose and Approach',
      content: `Operations are also described by what they aim to achieve, how big they are and how the surgeon gains access. These descriptions shape consent, preparation and expectations.`,
      subsections: [
        {
          title: 'Purpose of an operation',
          content: `| Purpose | Aim | Examples |
|---|---|---|
| Diagnostic | Obtain tissue or information to establish a diagnosis or stage | Excision biopsy of a lymph node, diagnostic laparoscopy, examination under anaesthesia |
| Curative (radical) | Remove disease completely | Mastectomy with axillary clearance for early breast cancer, appendicectomy |
| Palliative | Relieve symptoms when cure is not possible | Gastrojejunostomy for unresectable gastric outlet obstruction, defunctioning colostomy for obstructing rectal cancer |
| Reconstructive | Restore form and function | Skin grafting, flap cover, cleft lip repair, breast reconstruction |
| Prophylactic | Prevent a disease before it develops | Orchidopexy for undescended testis (reduces some risks), total colectomy in familial adenomatous polyposis |
| Cosmetic (aesthetic) | Change appearance in a patient without disease | Abdominoplasty, aesthetic rhinoplasty |
| Ablative | Destroy or remove tissue without reconstruction | Amputation, debridement |

A **biopsy** is the removal of tissue for examination. An **excision biopsy** removes the whole lesion with a margin and is used for small lesions; an **incision biopsy** removes part of a larger lesion; a **core needle biopsy** uses a cutting needle; **fine-needle aspiration cytology (FNAC)** aspirates cells. FNAC gives cytology (cells), not histology (architecture), so it cannot reliably distinguish follicular adenoma from follicular carcinoma of the thyroid, for example.

The word **radical** means "to the root": removal of the organ with its lymphatic drainage and a margin of normal tissue. **Debulking** (cytoreductive) surgery removes as much tumour as possible when complete removal is not achievable, usually to improve the effect of other treatment. **Resection margins** are described as R0 (no residual tumour, microscopically clear), R1 (microscopic residual tumour at the margin) and R2 (macroscopic residual tumour).`,
        },
        {
          title: 'Magnitude: major and minor',
          content: `"Major" and "minor" are imprecise but useful. A **major operation** usually involves opening a body cavity, significant blood loss, general or regional anaesthesia, physiological stress and a hospital stay; examples are laparotomy, thyroidectomy and amputation. A **minor operation** is short, superficial, with little blood loss, often under local anaesthesia and often as a day case; examples are excision of a sebaceous cyst, incision and drainage of a small abscess, and wound suturing. Many hospitals use a graded system (minor, intermediate, major, major plus or complex) for planning theatre time and blood.

Two cautions. First, there is no such thing as minor surgery on a sick patient: an incision and drainage under general anaesthesia in an elderly patient with heart failure carries real risk. Second, "minor" refers to the procedure, not to the doctor's attention: a "minor" procedure on the wrong side is a major error.`,
        },
        {
          title: 'Approach: open and minimal access',
          content: `**Open surgery** gains access through an incision large enough for the surgeon's hands and instruments. **Minimal access surgery** (minimally invasive surgery) achieves the same internal operation through small incisions using a camera and long instruments; it includes laparoscopy (abdomen), thoracoscopy (chest), arthroscopy (joints) and robotic surgery. **Endoscopic** procedures pass an instrument through a natural orifice (gastroscopy, colonoscopy, cystoscopy, ERCP), and **interventional radiology** uses image-guided needles, wires and catheters (percutaneous drainage of an abscess, angioembolisation).

| Feature | Open surgery | Laparoscopic surgery |
|---|---|---|
| Incision | Larger | Several 5–12 mm ports |
| Postoperative pain | More | Less |
| Return to activity | Slower | Faster |
| Wound infection and incisional hernia | More common | Less common |
| Tactile feedback | Full | Reduced |
| Equipment and cost | Less | Camera, insufflator, energy devices, trained team |
| Specific risks | Wound complications | Port-site injuries, effects of pneumoperitoneum, bile duct injury at cholecystectomy if anatomy is misread |

**Conversion** means changing from laparoscopic to open during the operation. It is a sound judgement, not a failure, when anatomy is unclear, bleeding cannot be controlled or progress stalls. Laparoscopic services are expanding in Nigeria, but equipment cost, maintenance and power supply still limit access in many centres, so open surgery remains the main approach for most emergencies.`,
        },
      ],
    },
    {
      title: 'Preoperative Risk and Consent',
      content: `Before any operation the team must judge whether the expected benefit outweighs the risk, and the patient must understand and agree. Two sets of terms dominate this step: the language of risk and fitness, and the language of consent.`,
      subsections: [
        {
          title: 'ASA physical status classification',
          content: `The **American Society of Anesthesiologists (ASA) physical status classification** describes the patient's overall health before surgery. It is not a measure of the operation's risk, but it correlates strongly with perioperative mortality.

| ASA class | Definition | Examples |
|---|---|---|
| ASA I | A normal healthy patient | Fit non-smoker, minimal alcohol |
| ASA II | Mild systemic disease without functional limitation | Well-controlled hypertension or diabetes, current smoker, pregnancy, obesity with BMI 30–40 |
| ASA III | Severe systemic disease with functional limitation | Poorly controlled diabetes or hypertension, COPD, morbid obesity, end-stage renal disease on regular dialysis |
| ASA IV | Severe systemic disease that is a constant threat to life | Recent myocardial infarction or stroke within about three months, severe valve disease, sepsis with shock |
| ASA V | Moribund, not expected to survive without the operation | Ruptured aortic aneurysm, massive trauma, intracranial bleed with mass effect |
| ASA VI | Brain-dead patient for organ donation | Organ retrieval |

The suffix **E** is added for an emergency operation (for example ASA IIIE), because emergency surgery carries extra risk at every grade. An ASA grade is assigned by the anaesthetist, but the surgical team should be able to predict it and should document comorbidities clearly so it can be assigned accurately.

**Fitness for surgery** is assessed through history (exercise tolerance, such as climbing two flights of stairs without stopping, is a simple and valuable measure), examination, targeted investigations, and the patient's own goals. **Frailty** (reduced physiological reserve, often in older patients) predicts complications independently of age and can be screened with simple tools such as the Clinical Frailty Scale.`,
        },
        {
          title: 'Consent: the essential terms',
          content: `**Consent** is the voluntary agreement of a patient with capacity to a specific intervention after adequate information. It has three elements: **capacity** (the patient can understand, retain and weigh the information and communicate a decision), **information** (the nature and purpose of the procedure, its material risks, the reasonable alternatives including doing nothing, and what happens afterwards) and **voluntariness** (no coercion).

A **material risk** is one that a reasonable person in the patient's position would consider significant, or one the doctor knows or should know this particular patient would consider significant. This is the standard set by the UK Supreme Court in Montgomery v Lanarkshire Health Board (2015), and it reflects the approach taken by the Medical and Dental Council of Nigeria's Code of Medical Ethics, which requires that consent be informed. Nigerian law draws on English common law principles: in general, touching a patient without valid consent may amount to battery (trespass to the person), and inadequate disclosure of risks may found an action in negligence. Seek senior or legal advice whenever the position in a particular case is unclear.

Practical terms:

- **Written consent** is required for operations and most invasive procedures; **implied consent** (for example holding out an arm for venepuncture) covers simple examinations and procedures.
- The person taking consent should be able to perform the procedure or have been trained to consent for it. A house officer should not take consent for an operation they do not understand.
- **Minors**: in Nigeria a parent or legal guardian usually consents for a child; the age of majority under the Child Rights Act is 18 years. Involve the child in the discussion as far as their maturity allows.
- **Emergency exception**: when a patient lacks capacity and delay would cause death or serious harm, the doctor may give treatment that is immediately necessary in the patient's best interests, documenting the reasons. Family members should be informed and involved, but in law they cannot consent for an adult who lacks capacity unless legally appointed.
- **Refusal**: an adult with capacity may refuse treatment, even life-saving treatment (for example a Jehovah's Witness declining blood). Document the discussion carefully.

Consent is a process, not a signature. The form records the discussion; it does not replace it. In a multilingual setting use a trained interpreter, not a relative with an interest in the outcome, wherever possible.`,
        },
      ],
    },
    {
      title: 'The Pathological Vocabulary of Surgery',
      content: `Surgeons describe disease in pathological terms, and the correct term often dictates the treatment. An abscess needs drainage; cellulitis needs antibiotics; a sinus will not heal while its cause remains; a strangulated hernia needs urgent surgery. This section defines the words you will use most often on the ward.`,
      subsections: [
        {
          title: 'Inflammation and its consequences',
          content: `**Inflammation** is the protective vascular and cellular response of living tissue to injury. The classic signs are rubor (redness), calor (heat), tumor (swelling), dolor (pain) and functio laesa (loss of function). **Acute inflammation** is rapid and dominated by neutrophils; **chronic inflammation** is prolonged, with lymphocytes, plasma cells and macrophages, and with simultaneous tissue destruction and repair.

| Term | Definition | Key features | Usual treatment |
|---|---|---|---|
| Cellulitis | Spreading infection of the skin and subcutaneous tissue without a localised pus collection | Diffuse redness, warmth, tenderness, ill-defined edge | Elevation, antibiotics, mark the edge |
| Abscess | Localised collection of pus surrounded by a wall of inflammatory and granulation tissue | Fluctuant, tender swelling; may point | Incision and drainage; antibiotics are adjuncts |
| Phlegmon | Inflamed indurated mass without liquefied pus | Firm, tender; seen in appendix mass | Conservative care, antibiotics, review |
| Empyema | Pus in a pre-existing body cavity | Gallbladder, pleural space, joint | Drainage |
| Necrotising infection | Rapidly spreading infection with tissue death along fascial planes | Pain out of proportion, crepitus, skin necrosis, systemic toxicity | Urgent radical debridement plus antibiotics |
| Granuloma | Focal chronic inflammation with epithelioid macrophages | Tuberculosis, foreign body | Treat the cause |

**Pus** is a fluid of dead neutrophils, bacteria, liquefied tissue and exudate. The surgical maxim "where there is pus, let it out" (ubi pus, ibi evacua) remains true: antibiotics penetrate an abscess cavity poorly, and an undrained abscess will not resolve reliably.`,
        },
        {
          title: 'Ulcer, sinus and fistula',
          content: `These three terms are often confused, yet they have precise meanings.

- An **ulcer** is a break in the continuity of an epithelial surface (skin or mucous membrane) caused by progressive destruction of the surface. An erosion is a superficial loss that does not breach the basement membrane. Ulcers are described by site, size, shape, edge, base, floor, depth, discharge and surrounding tissue. The edge is a strong clue: sloping in a healing ulcer, punched out in an ischaemic or neuropathic ulcer, undermined in tuberculosis, rolled in basal cell carcinoma and everted in squamous cell carcinoma.
- A **sinus** is a blind-ending tract, lined by granulation or epithelial tissue, that opens on to an epithelial surface. Examples are a pilonidal sinus and a sinus over chronic osteomyelitis.
- A **fistula** is an abnormal communication between two epithelial surfaces, for example between two hollow organs (colovesical fistula) or between a hollow organ and the skin (enterocutaneous fistula, fistula in ano). Vesicovaginal fistula after obstructed labour remains an important problem in Nigeria.

A sinus or fistula persists when there is a reason for it to persist. The causes can be remembered by the classic list: a foreign body or retained necrotic tissue (such as a sequestrum or suture), distal obstruction, an epithelialised tract, chronic specific infection (tuberculosis, actinomycosis), malignancy, ongoing irradiation damage, and in enterocutaneous fistula, inflammatory bowel disease and malnutrition. Treatment is aimed at the cause, not at the opening.`,
        },
        {
          title: 'Cysts, pseudocysts and swellings',
          content: `A **cyst** is a collection of fluid or semi-fluid material in a sac lined by epithelium or endothelium. A **pseudocyst** is a collection of fluid without an epithelial lining, walled by granulation or fibrous tissue; the classic example is a pancreatic pseudocyst after acute pancreatitis.

| Type | Mechanism | Examples |
|---|---|---|
| Retention cyst | Blocked duct of a gland | Mucous retention cyst of the lip, Bartholin's cyst |
| Congenital cyst | Remnant of embryological structure | Thyroglossal cyst, branchial cyst, sequestration dermoid |
| Implantation cyst | Epithelium implanted into deeper tissue by trauma | Implantation dermoid of the finger |
| Exudation cyst | Fluid exuded into a closed serous space | Hydrocele (fluid in the tunica vaginalis), bursa |
| Distension cyst | Distension of a closed glandular or follicular space | Colloid nodule of the thyroid, ovarian follicular cyst |
| Parasitic cyst | Larval stage of a parasite | Hydatid cyst |
| Neoplastic cyst | Cystic change in a tumour | Cystadenoma, cystic degeneration in malignancy |

When describing any lump, use the standard sequence: site, size, shape, surface, edge, consistency, fluctuation, transillumination, tenderness, temperature, attachment to skin and deep structures, pulsatility, compressibility and reducibility, regional lymph nodes and the state of the surrounding tissues. A swelling that transilluminates brightly contains clear fluid (hydrocele, cystic hygroma).

The common "sebaceous cyst" of older textbooks is, in most cases, an **epidermoid cyst** (lined by keratinising squamous epithelium and filled with keratin, often with a punctum) or a **pilar (trichilemmal) cyst** of the scalp; neither is truly a blocked sebaceous gland, so use the modern names in your notes.`,
        },
        {
          title: 'Necrosis and gangrene',
          content: `**Necrosis** is the death of cells or tissue in a living body. **Gangrene** is necrosis of a macroscopic portion of tissue, usually with putrefaction.

| Type | Mechanism | Appearance | Danger |
|---|---|---|---|
| Dry gangrene | Gradual arterial occlusion; tissue mummifies | Black, shrivelled, dry, clear line of demarcation | Low infection risk; can await demarcation |
| Wet gangrene | Infection of dead tissue, often with venous obstruction or diabetes | Swollen, discoloured, foul-smelling, no clear line | Spreading infection and sepsis; urgent debridement or amputation |
| Gas gangrene | Clostridial myonecrosis | Crepitus, bronze skin, rapid toxicity | Life-threatening; emergency surgery and antibiotics |

A **line of demarcation** is the zone of inflammation between viable and dead tissue; **slough** is soft, yellow, dead tissue in a wound, and **eschar** is firm, black, dead tissue. **Debridement** is the removal of dead, damaged or infected tissue to leave a healthy wound bed.`,
        },
        {
          title: 'Hernia terminology',
          content: `A **hernia** is the protrusion of a viscus or part of a viscus through an abnormal opening in the walls of its containing cavity. It has a sac (peritoneum), a neck (the narrowest part), contents and coverings. Hernia states describe the fate of the contents, and each state carries a different urgency:

| State | Meaning | Clinical clue | Urgency |
|---|---|---|---|
| Reducible | Contents return to the abdomen spontaneously or with pressure | Cough impulse present | Elective repair |
| Irreducible (incarcerated) | Contents cannot be returned, usually from adhesions or a narrow neck, but are viable | Non-tender or mildly tender lump, no obstruction | Early repair; risk of complications |
| Obstructed | Irreducible hernia containing bowel whose lumen is blocked, blood supply intact | Colicky pain, vomiting, distension, absent flatus | Urgent surgery after resuscitation |
| Strangulated | Blood supply to the contents is compromised | Tense, very tender, red or discoloured lump, fever, tachycardia, signs of sepsis | Urgent surgery; bowel may need resection |

Note that "incarcerated" is used variously in the literature, so describe what you find ("irreducible, tender, no features of obstruction") rather than relying on a single word. A **Richter's hernia** traps only part of the circumference of the bowel wall, so it can strangulate without causing complete obstruction, a dangerous trap for the unwary. A **sliding hernia** is one in which a viscus forms part of the wall of the sac.`,
        },
        {
          title: 'Neoplasia terms',
          content: `A **neoplasm** (tumour in its narrow sense) is an abnormal mass of tissue whose growth exceeds and is uncoordinated with that of normal tissue and persists after the stimulus that caused it has stopped.

| Feature | Benign | Malignant |
|---|---|---|
| Growth | Usually slow, expansile | Often rapid, infiltrative |
| Capsule | Often encapsulated | Not encapsulated |
| Differentiation | Well differentiated | Ranges from well to poorly differentiated or anaplastic |
| Invasion | Does not invade | Invades local tissues |
| Metastasis | Never | May metastasise via lymphatics, blood, transcoelomic spread or implantation |
| Naming | Usually -oma (lipoma, adenoma) | Carcinoma (epithelial), sarcoma (mesenchymal), with exceptions |

Other essential terms: **hyperplasia** (increase in cell number), **hypertrophy** (increase in cell size), **metaplasia** (replacement of one differentiated cell type by another, such as Barrett's oesophagus), **dysplasia** (disordered growth with cellular atypia, a precancerous change), **carcinoma in situ** (full-thickness dysplasia without invasion through the basement membrane), **hamartoma** (a tumour-like malformation of tissues normal to that site, such as a pulmonary hamartoma) and **choristoma** (normal tissue in an abnormal site). **Grade** describes how differentiated a tumour looks under the microscope; **stage** describes how far it has spread, most often by the **TNM system** (tumour, nodes, metastasis). Stage usually predicts outcome better than grade.`,
        },
      ],
    },
    {
      title: 'Infection, Sepsis and Wound Classes',
      content: `Infection is the commonest complication in surgical practice and one of the commonest causes of death after emergency surgery in sub-Saharan Africa. Three classification systems help: definitions of sepsis, the classification of surgical wounds by contamination, and the definitions of surgical site infection.`,
      subsections: [
        {
          title: 'Colonisation, infection and sepsis',
          content: `**Contamination** is the presence of microorganisms on a surface or in a wound without multiplication. **Colonisation** means organisms are multiplying without causing a host response. **Infection** means organisms are invading tissue and provoking a host response. **Bacteraemia** is the presence of viable bacteria in the blood.

The older term **systemic inflammatory response syndrome (SIRS)** described two or more of: temperature above 38°C or below 36°C, heart rate above 90 per minute, respiratory rate above 20 per minute (or PaCO2 below 32 mmHg), and white cell count above 12 or below 4 × 10⁹/L. SIRS is sensitive but not specific; it occurs after any major operation, trauma, burns or pancreatitis.

The **Third International Consensus Definitions (Sepsis-3)**, published in 2016, redefined the terms:

- **Sepsis**: life-threatening organ dysfunction caused by a dysregulated host response to infection. Organ dysfunction is an increase in the SOFA (Sequential Organ Failure Assessment) score of 2 points or more.
- **Septic shock**: sepsis in which, despite adequate fluid resuscitation, vasopressors are needed to keep the mean arterial pressure at 65 mmHg or above and the serum lactate is above 2 mmol/L.
- **qSOFA** (quick SOFA): a bedside prompt outside the intensive care unit; two or more of respiratory rate 22 per minute or more, altered mentation, and systolic blood pressure 100 mmHg or less identify patients with suspected infection at higher risk of a poor outcome.

The term "severe sepsis" was dropped in Sepsis-3. The Surviving Sepsis Campaign guidelines (2021) recommend against using qSOFA alone as a screening tool, preferring tools such as early warning scores, so use qSOFA as a warning sign, not a rule-out test. For the surgeon, the key concept is **source control**: drainage of an abscess, debridement of dead tissue, removal of an infected device, or control of a leaking bowel. Antibiotics without source control usually fail.`,
        },
        {
          title: 'Classification of surgical wounds',
          content: `The **CDC wound classification** (based on the National Research Council work of the 1960s and adopted in the CDC guideline of 1999) groups operative wounds by the degree of contamination at the time of surgery. It predicts the risk of surgical site infection and guides antibiotic use.

| Class | Definition | Examples | Antibiotic approach |
|---|---|---|---|
| I Clean | Uninfected wound, no inflammation, respiratory, alimentary, genital or uninfected urinary tract not entered; primarily closed | Thyroidectomy, mesh inguinal hernia repair, excision of a lipoma | Prophylaxis only if implant or high-risk patient, according to local policy |
| II Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective bowel resection with preparation, non-perforated appendicectomy | Single-dose prophylaxis |
| III Contaminated | Open, fresh accidental wounds; major break in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Fresh traumatic wound, gross spillage at bowel surgery | Prophylaxis; often treatment |
| IV Dirty-infected | Old traumatic wound with devitalised tissue; existing clinical infection or perforated viscus | Perforated appendix with pus, drainage of an abscess, faecal peritonitis | Therapeutic course plus source control |

Reported infection rates for each class vary widely between studies and settings, and rates from Nigerian and other African series are often higher than those quoted from high-income countries. Learn the principle: the risk rises with each class. The wound class is assigned at the end of the operation from what was actually found, and it should be written in the operation note. The detail of wound care is in the separate article on surgical wounds in this library.`,
        },
        {
          title: 'Surgical site infection definitions',
          content: `A **surgical site infection (SSI)** is an infection related to an operation that occurs within 30 days (or within 90 days for some operations with an implant, under current CDC surveillance definitions). The CDC divides SSI into three anatomical types:

| Type | Tissue involved | Typical findings |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue of the incision | Pus from the wound, redness, tenderness, organism cultured, or wound opened by the surgeon |
| Deep incisional | Fascia and muscle layers | Pus from the deep wound, dehiscence with fever or pain, abscess on examination or imaging |
| Organ/space | Any part of the body deeper than the fascia that was opened or handled | Intra-abdominal abscess, anastomotic leak with peritonitis, empyema |

This matters because the management differs: a superficial SSI often needs only opening of the wound and dressing, whereas an organ/space SSI may need image-guided drainage or re-laparotomy. Prevention bundles (WHO Global Guidelines for the Prevention of Surgical Site Infection, 2016, updated 2018) include bathing before surgery, not shaving with a razor (use clippers if hair removal is needed), timely prophylactic antibiotics within 120 minutes before incision, alcohol-based chlorhexidine skin preparation, maintaining normothermia, and glucose control.`,
        },
      ],
    },
    {
      title: 'Asepsis, Antisepsis and Sterilisation',
      content: `Modern surgery became safe through two discoveries: anaesthesia and the control of infection. Joseph Lister introduced carbolic acid antisepsis in 1867, building on Pasteur's germ theory, and the move to aseptic technique (preventing contamination rather than killing organisms after the event) followed in the late nineteenth century. The words are often used loosely, but they mean different things.

| Term | Definition | Example |
|---|---|---|
| Sterilisation | Destruction of all microorganisms including bacterial spores | Autoclaving instruments |
| Disinfection | Destruction of most pathogenic organisms but not necessarily spores, on inanimate objects | Chlorine solution for surfaces, high-level disinfection of endoscopes |
| Antisepsis | Reduction of microorganisms on living tissue | Chlorhexidine or povidone-iodine skin preparation, surgical hand scrub |
| Asepsis | The state of being free of pathogenic organisms, and the techniques used to keep it | Sterile field, gowns, gloves, no-touch technique |
| Decontamination | The overall process of cleaning, disinfecting and sterilising to make an item safe | Reprocessing of a theatre tray |
| Cleaning | Physical removal of soil and organic matter | Washing instruments before autoclaving |

Cleaning comes first: sterilisation fails if blood, pus or tissue remain on an instrument, because organic material shields organisms.`,
      subsections: [
        {
          title: 'The Spaulding classification',
          content: `The **Spaulding classification** (1968) decides how an item should be reprocessed according to the risk it poses.

| Category | Contact | Required processing | Examples |
|---|---|---|---|
| Critical | Enters sterile tissue or the vascular system | Sterilisation | Surgical instruments, implants, urinary catheters, needles |
| Semi-critical | Contacts mucous membranes or non-intact skin | High-level disinfection at minimum; sterilise if possible | Flexible endoscopes, laryngoscope blades |
| Non-critical | Contacts intact skin only | Cleaning and low-level disinfection | Blood pressure cuffs, stethoscopes, bed rails |

A flexible gastroscope is semi-critical, but a biopsy forceps passed through it into tissue is critical and must be sterile.`,
        },
        {
          title: 'Methods of sterilisation',
          content: `| Method | Typical conditions | Uses and notes |
|---|---|---|
| Steam under pressure (autoclave) | 121°C for at least 15 minutes, or 134°C for at least 3 minutes, holding time after the load reaches temperature | Most metal instruments, linen, gowns; the standard method; cheap and reliable |
| Dry heat | 160°C for 2 hours or 170°C for 1 hour | Glassware, powders, oils; slow |
| Ethylene oxide gas | Low temperature, long cycle with aeration | Heat-sensitive items; toxic and carcinogenic, needs aeration |
| Hydrogen peroxide plasma | Low temperature | Heat-sensitive devices; expensive |
| Gamma irradiation | Industrial | Single-use disposables (sutures, syringes, gloves) |
| Glutaraldehyde or peracetic acid | Immersion | High-level disinfection; sterilisation only with prolonged immersion; irritant |

Boiling at 100°C is disinfection, not sterilisation, because some spores survive. In a hospital where the autoclave is unreliable because of power failure, the safe responses are a backup power plan, a non-electric (pressure cooker type) steam steriliser approved for clinical use where appropriate, and honest postponement of elective surgery, not boiling instruments for an operation. Sterilisation is confirmed by physical indicators (time, temperature and pressure records), chemical indicators (indicator tape and strips that change colour) and biological indicators (spore tests with Geobacillus stearothermophilus for steam).`,
        },
        {
          title: 'Aseptic technique in theatre',
          content: `The **sterile field** includes the scrubbed team's gowns from chest to waist and from the gloves to just above the elbow, the draped area of the patient and the instrument trolley surface. The backs of gowns, below the waist and below the level of the table are regarded as non-sterile.

Key practices:

- **Surgical hand antisepsis** with an antimicrobial soap scrub or an alcohol-based surgical hand rub, following a timed, standardised technique, after removing jewellery and with short, clean nails.
- **Gowning and closed gloving**, with double gloving for many operations because it reduces inner glove perforation.
- **Skin preparation** from the incision site outwards, with an alcohol-based antiseptic allowed to dry fully before draping, especially when diathermy is to be used, because pooled alcohol can ignite.
- **Theatre discipline**: minimal traffic, doors closed, masks covering nose and mouth, and immediate admission and correction of any break in sterility.

The **WHO Surgical Safety Checklist** (2008) has three pauses: **Sign In** before induction of anaesthesia, **Time Out** before skin incision, and **Sign Out** before the patient leaves theatre. Haynes and colleagues (2009) showed in eight hospitals across the world that its introduction was associated with substantial reductions in complications and deaths. It costs almost nothing and should be used for every operation.`,
        },
      ],
    },
    {
      title: 'Wound Healing Terminology',
      content: `Healing is the body's response to injury that restores continuity of tissues. **Regeneration** replaces lost tissue with tissue of the same type (as in liver and epidermis); **repair** replaces it with fibrous scar. Most surgical wounds heal by repair.

The phases of healing overlap: **haemostasis** (minutes), **inflammation** (roughly the first few days, with neutrophils first and then macrophages, which orchestrate repair), **proliferation** (from about the fourth day to the third week or so, with fibroblasts, angiogenesis, granulation tissue, wound contraction and epithelialisation) and **remodelling** (from about the third week for a year or more, with replacement of type III collagen by type I and cross-linking). A wound gains strength gradually and reaches only about 70–80% of the strength of unwounded skin.`,
      subsections: [
        {
          title: 'Intentions of healing',
          content: `| Term | Meaning | Indications | Result |
|---|---|---|---|
| Primary intention | Edges brought together at the time of surgery | Clean wounds with little tissue loss | Fast healing, fine scar |
| Secondary intention | Wound left open to heal by granulation, contraction and epithelialisation | Dirty wounds, abscess cavities, tissue loss | Slower, larger scar, more contraction |
| Tertiary intention (delayed primary closure) | Wound left open for several days, then closed once clean | Contaminated traumatic wounds, bites, some contaminated laparotomy skin wounds | Lower infection risk than primary closure in a dirty wound |

**Granulation tissue** is new connective tissue and capillary loops in a healing wound; healthy granulation is red, moist and bleeds easily. **Overgranulation** (hypergranulation) rises above the skin surface and delays epithelialisation. **Wound contraction** (an active process by myofibroblasts that pulls edges together) differs from **contracture** (a pathological shortening of a scar that limits movement, for example across a joint after a burn).`,
        },
        {
          title: 'Scars and healing failure',
          content: `- A **hypertrophic scar** is raised and red but stays within the boundaries of the original wound, often improves with time and is common across flexures.
- A **keloid** extends beyond the boundaries of the original wound, rarely regresses, often recurs after excision and is more common in people of African descent, often on the ear lobe, shoulders and presternal area.
- **Wound dehiscence** is the separation of the layers of a closed wound. **Burst abdomen** (fascial dehiscence) is separation of the abdominal wall closure, often heralded by a serosanguinous ("pink fluid") discharge around the fifth to eighth postoperative day; if the bowel protrudes it is called **evisceration** and is a surgical emergency.
- An **incisional hernia** is a hernia through a previous surgical incision; it is a late form of fascial failure.
- A **chronic wound** is one that has not progressed through healing in an expected time, often taken as about 4–6 weeks, usually because of infection, ischaemia, pressure, malnutrition or malignancy (a Marjolin's ulcer is a squamous carcinoma arising in a chronic scar or ulcer).

Factors that impair healing are local (infection, ischaemia, foreign body, haematoma, tension, radiation, repeated trauma) and systemic (malnutrition, diabetes, corticosteroids, smoking, jaundice, uraemia, anaemia, advanced age, cancer and immunosuppression, including HIV infection with low CD4 counts).`,
        },
      ],
    },
    {
      title: 'Haemostasis and Bleeding Terminology',
      content: `**Haemostasis** has two meanings: the physiological arrest of bleeding (vasoconstriction, platelet plug formation and coagulation) and the surgical control of bleeding. **William Halsted** (1852–1922) of Johns Hopkins summarised the principles of safe operative technique that bear his name, and they remain the core of surgical training:

1. Gentle handling of tissues.
2. Meticulous haemostasis.
3. Preservation of the blood supply.
4. Strict aseptic technique.
5. Minimal tension on tissues.
6. Accurate apposition of tissues.
7. Obliteration of dead space.

**Dead space** is a cavity left in a wound after closure; it fills with blood or serum, which is an ideal culture medium. It is managed by careful layered closure, quilting sutures, pressure dressings and closed suction drains where needed.`,
      subsections: [
        {
          title: 'Types of haemorrhage by timing',
          content: `Classic surgical teaching divides haemorrhage by its timing in relation to injury or operation. This is a favourite examination topic and it changes management.

| Type | Timing | Cause | Management |
|---|---|---|---|
| Primary haemorrhage | At the time of injury or operation | Division of a vessel | Control at operation by pressure, ligation, diathermy |
| Reactionary haemorrhage | Within about 24 hours of operation | Slipped ligature, dislodged clot as blood pressure rises and vasoconstriction wears off after resuscitation and warming, coughing | Resuscitation; often return to theatre |
| Secondary haemorrhage | About 7–14 days after operation | Infection eroding a vessel, pressure necrosis from a drain or tumour erosion | Treat infection; packing or ligation of the vessel, often away from the infected field |

Haemorrhage can also be described as **revealed** (visible externally, as in haematemesis or wound bleeding) or **concealed** (into the abdomen, chest, retroperitoneum, pelvis or thigh in a femoral fracture), and as **arterial** (bright red, pulsatile), **venous** (dark, steady) or **capillary** (oozing). Concealed bleeding is the dangerous one, because the house officer sees only the vital signs.`,
        },
        {
          title: 'Instruments of haemostasis and diathermy',
          content: `Mechanical methods include pressure, artery forceps and ligature, suture ligation (transfixion for large pedicles), clips, tourniquets and packing. Topical agents include oxidised cellulose, gelatin sponge, thrombin and fibrin sealants. **Tranexamic acid**, an antifibrinolytic, reduces bleeding in surgery and trauma; in the CRASH-2 trial (2010) of injured adults with, or at risk of, significant bleeding, tranexamic acid (1 g intravenously over 10 minutes, then 1 g infused over 8 hours) reduced all-cause mortality and death from bleeding. A further analysis of the trial showed that the benefit was confined to treatment started within 3 hours of injury, and treatment started later appeared to increase the risk of death from bleeding, so it should be given early or not at all in trauma.

**Diathermy** (electrosurgery) uses high-frequency alternating current to cut or coagulate tissue. In **monopolar** diathermy current passes from the active electrode through the patient to a return electrode (the "plate"), which must be applied fully on dry, hairless, well-perfused skin away from metal implants to avoid burns. In **bipolar** diathermy current passes only between the two tips of the forceps, so it is safer near nerves, on fingers and the penis, and in patients with pacemakers. Monopolar diathermy should not be used on an appendage with a narrow base (for example the penis in circumcision) because current concentrates and may cause necrosis. Alcohol-based skin preparation must be dry before diathermy is used.`,
        },
        {
          title: 'Hypovolaemia and shock terms',
          content: `**Shock** is a state of inadequate tissue perfusion and oxygen delivery leading to cellular dysfunction. It is classified as hypovolaemic (haemorrhage, fluid loss in burns, vomiting, bowel obstruction), distributive (septic, anaphylactic, neurogenic), cardiogenic and obstructive (tension pneumothorax, cardiac tamponade, massive pulmonary embolism). The full discussion is in the shock article in this library, but the house officer must know that early haemorrhagic shock is recognised by tachycardia, narrowed pulse pressure, cool peripheries, delayed capillary refill and reduced urine output before the blood pressure falls. A normal blood pressure does not exclude significant blood loss, particularly in young adults, children and pregnant women. Adequate urine output in an adult is usually taken as at least 0.5 mL/kg per hour, and in children at least 1 mL/kg per hour.`,
        },
      ],
    },
    {
      title: 'Perioperative Phases and Complications',
      content: `The **perioperative period** runs from the decision to operate to full recovery. It has three phases: **preoperative** (assessment, optimisation, consent, preparation), **intraoperative** (from entering theatre to transfer to recovery) and **postoperative** (recovery room, ward and convalescence at home). **Enhanced Recovery After Surgery (ERAS)** is an evidence-based bundle across all three phases (shorter fasting with carbohydrate drinks, avoidance of routine bowel preparation and drains, multimodal opioid-sparing analgesia, early feeding and early mobilisation) that shortens stay and reduces complications.

Preoperative fasting follows widely used anaesthetic guidance: in general, solid food and formula milk up to 6 hours, breast milk up to 4 hours and clear fluids up to 2 hours before anaesthesia for elective surgery, although local and recent guidelines differ slightly (some now allow clear fluids closer to induction). Prolonged "nil by mouth from midnight" causes dehydration, discomfort and hypoglycaemia in children and is not necessary.`,
      subsections: [
        {
          title: 'The metabolic response to injury',
          content: `Every operation is a controlled injury, and the body responds to it in a predictable way. This **metabolic (stress) response to injury** explains many routine postoperative findings that a house officer might otherwise mistake for complications.

Sir David Cuthbertson described two phases in the 1930s and 1940s:

| Phase | Timing | Main features |
|---|---|---|
| Ebb phase | First 24–48 hours | Reduced metabolic rate and oxygen consumption, hypovolaemia, vasoconstriction; the body conserves resources |
| Flow phase (catabolic) | Days to about a week or longer, depending on the injury | Raised metabolic rate, protein breakdown and negative nitrogen balance, hyperglycaemia, weight loss |
| Flow phase (anabolic) | Weeks | Restoration of protein, fat and weight as the patient recovers |

The response is driven by afferent nerve signals from the wound, cytokines (interleukin-1, interleukin-6 and tumour necrosis factor) and hormones. Cortisol, catecholamines and glucagon rise, which causes **stress hyperglycaemia** even in people without diabetes. **Antidiuretic hormone** and **aldosterone** rise, so the patient retains salt and water and passes less urine for the first day or two, and potassium is lost in the urine. This is why a modest fall in urine output on the first postoperative day is common, why overloading the patient with intravenous saline causes oedema and ileus, and why serum sodium must be watched when hypotonic fluids are given.

The size of the response is roughly proportional to the size of the injury: it is greater after laparotomy than laparoscopy, after major trauma, burns and sepsis, and it is prolonged by pain, hypothermia, starvation and infection. Good analgesia (including regional blocks), minimal access surgery, normothermia, early feeding and early mobilisation, the components of ERAS, all blunt it. A low-grade fever in the first 48 hours is often part of this inflammatory response, which is why fever alone on the first day is rarely an indication for antibiotics.`,
        },
        {
          title: 'Describing complications by timing and type',
          content: `Complications are described in two ways. By **time**: **immediate** (during the operation or within the first 24 hours: primary or reactionary haemorrhage, anaesthetic complications, basal atelectasis starting), **early** (within the first 30 days or during the admission: infection, anastomotic leak, deep vein thrombosis, pulmonary embolism, urinary retention, paralytic ileus, delirium) and **late** (after discharge or after 30 days: incisional hernia, adhesional obstruction, stricture, keloid, recurrence of disease).

By **type**: **general** complications can follow any operation (chest infection, deep vein thrombosis, urinary tract infection, pressure ulcers, wound infection), while **specific** complications depend on the operation (recurrent laryngeal nerve palsy and hypocalcaemia after thyroidectomy, bile leak after cholecystectomy, stoma necrosis after colostomy).

A useful tool for the cause of postoperative fever is its timing: atelectasis and the inflammatory response in the first 24–48 hours (though atelectasis as a cause of fever is debated), urinary tract and cannula-site infections around the third day, wound infection from about the fifth day, and deep vein thrombosis or intra-abdominal collection or anastomotic leak from about the fifth to tenth day. Treat this as a guide to examination, not a rule; a leak can present on the second day.`,
        },
        {
          title: 'The Clavien–Dindo classification',
          content: `The **Clavien–Dindo classification** (Dindo, Demartines and Clavien, 2004) grades postoperative complications by the treatment they need. It is simple, reproducible and used worldwide for audit and research.

| Grade | Definition | Example |
|---|---|---|
| I | Any deviation from the normal course without the need for drugs (other than antiemetics, antipyretics, analgesics, diuretics, electrolytes and physiotherapy), surgical, endoscopic or radiological intervention; includes wound infections opened at the bedside | Superficial SSI opened on the ward |
| II | Requires drugs beyond those allowed for grade I, blood transfusion or total parenteral nutrition | Pneumonia treated with antibiotics; transfusion for anaemia |
| IIIa | Requires surgical, endoscopic or radiological intervention not under general anaesthesia | Ultrasound-guided drainage of a collection under local anaesthesia |
| IIIb | Intervention under general anaesthesia | Re-laparotomy for anastomotic leak |
| IVa | Life-threatening complication needing intensive care, single-organ dysfunction | Renal failure needing dialysis |
| IVb | Multi-organ dysfunction | Septic shock with respiratory and renal failure |
| V | Death of the patient | |

The suffix **d** (for disability) is added when the patient leaves hospital with a continuing complication, such as a vocal cord palsy. The **Comprehensive Complication Index** builds on this classification to summarise all complications in one patient.`,
        },
        {
          title: 'Outcome and safety terms',
          content: `- **Morbidity** is the occurrence of complications or disease; **mortality** is death. The **perioperative mortality rate** is usually reported as deaths in hospital or within 30 days of surgery.
- A **near miss** is an event that could have caused harm but did not, because it was caught in time; it must still be reported, because near misses reveal system weaknesses.
- An **adverse event** is unintended harm caused by care rather than by the disease. A **never event** is a serious, largely preventable patient safety incident that should not occur if safety measures are in place, such as wrong-site surgery or a retained swab.
- **Failure to rescue** is death after a complication that might have been treatable. Hospitals differ in mortality more because of how well they rescue patients from complications than because of how many complications they have, which is why early recognition (observation charts, early warning scores, a house officer who reviews and escalates) saves lives.
- **Audit** compares practice with a standard; **morbidity and mortality (M&M) meetings** review complications to learn, not to blame.`,
        },
      ],
    },
    {
      title: 'Documentation and Communication',
      content: `If it is not written down, in practice and in law, it did not happen. Surgical documentation must be legible, dated, timed, signed with the writer's name and designation printed, and written at or close to the time of the event. Corrections are made with a single line, initialled and dated, never by obliterating text.`,
      subsections: [
        {
          title: 'Clerking and presentation',
          content: `A surgical clerking follows the classic order: biodata, presenting complaint with duration, history of presenting complaint, systemic review, past medical and surgical history, drug and allergy history, family and social history, examination, summary, differential diagnosis, investigation plan and management plan. The **summary** is the most important sentence you will write, and it uses the terms in this lecture. Compare:

- Weak: "Patient has stomach pain and is unwell."
- Strong: "A 34-year-old trader presenting with 2 days of periumbilical pain migrating to the right iliac fossa, anorexia and low-grade fever; on examination tachycardic with localised right iliac fossa tenderness and guarding, no generalised peritonitis. Likely acute appendicitis. Plan: analgesia, IV fluids, bloods, consent and booking for appendicectomy (NCEPOD urgent to expedited depending on review)."

When you present on a ward round, start with the summary, state what has changed since the last review, give your interpretation, and propose a plan. Seniors want your judgement, not a recital.`,
        },
        {
          title: 'The operation note',
          content: `The operation note is written by the operating surgeon or an assistant immediately after the operation. A standard note includes:

1. Patient details, date and time, and urgency category.
2. Names of the surgeon, assistant, anaesthetist and scrub nurse.
3. The operation performed and the type of anaesthesia.
4. Indication and preoperative diagnosis.
5. Position, skin preparation, incision and approach.
6. Findings, including the wound class.
7. The procedure, step by step, including any specimens sent.
8. Any complications and estimated blood loss.
9. Closure technique and suture materials, and any drains.
10. Count confirmation (swabs, needles and instruments correct).
11. Antibiotic and VTE prophylaxis given and planned.
12. Detailed postoperative instructions: observations, fluids, feeding, analgesia, drain management, removal of sutures, and follow-up.

Clear postoperative instructions are the bridge from theatre to ward; the house officer will act on them at night, so write them as you would wish to receive them.`,
        },
        {
          title: 'Handover with SBAR',
          content: `**SBAR** is a structured format for urgent communication, particularly by telephone:

| Element | Content | Example |
|---|---|---|
| Situation | Who you are, the patient and the problem now | "I am the house officer on the surgical ward, calling about Mr A, who is on day two after laparotomy and has a pulse of 128 and blood pressure 90/60." |
| Background | Relevant history | "He had a right hemicolectomy for a caecal tumour; he was stable this morning." |
| Assessment | Your interpretation | "I think he is bleeding or has a leak; his abdomen is distended and tender and drain output is bloody." |
| Recommendation | What you want | "Please come and review him now; I have sent a group and cross-match and started fluids." |

Closed-loop communication (the receiver repeats the key instruction back) prevents errors, especially with drug doses. Always document the call, the time and the advice received.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The same terms apply across all ages, but their meaning in practice changes in children, older people and pregnancy.`,
      subsections: [
        {
          title: 'Children',
          content: `Children are not small adults. Their physiological reserve is good until it suddenly fails: a child in hypovolaemic shock maintains blood pressure until late, so tachycardia, poor capillary refill and reduced urine output are the warning signs. Fluid and drug doses are calculated by weight; always weigh the child or use an accepted estimate in an emergency. The circulating blood volume is roughly 70–80 mL/kg in children (higher in neonates), so a blood loss that seems small can be a large fraction of total volume.

Terminology differs too. In children an inguinal hernia is almost always indirect, from a patent processus vaginalis, and is treated by **herniotomy** (ligation and excision of the sac) rather than an adult repair. Consent is usually given by a parent, and the child's understanding should be respected. Hypothermia and hypoglycaemia develop quickly in neonates during surgery, so keep them warm and avoid prolonged fasting. Paediatric surgical conditions common in Nigeria include congenital anomalies such as anorectal malformations and Hirschsprung's disease, typhoid intestinal perforation, intussusception and burns.`,
        },
        {
          title: 'Older patients',
          content: `Older patients often have several comorbidities, take many medicines (polypharmacy) and have reduced reserve. Classic signs may be muted: peritonitis may present with confusion and little guarding, and sepsis may present without fever. **Frailty**, cognitive impairment and functional status predict outcome better than age alone. **Postoperative delirium** (an acute, fluctuating disturbance of attention and cognition) is common, distressing and associated with worse outcomes; it is prevented by good analgesia, hydration, sleep, mobilisation, hearing aids and glasses, and avoidance of unnecessary sedatives and catheters. Discussions about the goals of care, including whether an operation is in the patient's interest at all, belong in the preoperative assessment, not after a complication.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy changes the anatomy, the physiology and the meaning of signs. Blood volume rises and heart rate increases, so a pregnant woman can lose a substantial volume of blood before her blood pressure falls. The enlarging uterus is classically taught to displace the appendix and bowel upward, so appendicitis in late pregnancy may cause pain higher in the right flank, although right lower quadrant pain remains the commonest presentation at every stage. A physiological leucocytosis is normal. In the second half of pregnancy, aortocaval compression by the uterus in the supine position reduces venous return, so the patient should be placed with left lateral tilt. Two patients are at risk: maternal resuscitation is the best treatment for the fetus. Imaging that avoids ionising radiation (ultrasound, MRI) is preferred where it answers the question, but a necessary investigation or operation should not be withheld because of pregnancy, as delayed diagnosis of appendicitis leading to perforation carries a high risk of fetal loss. Involve the obstetric team early.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `The vocabulary of surgery is universal, but its application depends on resources. In many Nigerian hospitals the practical constraints are a shortage of specialists and anaesthetists, unreliable electricity and water, limited intensive care beds, limited blood supplies often depending on family replacement donors, patients presenting late after attempts at traditional or patent medicine treatment, and out-of-pocket payment that may delay investigations and surgery. These realities change how the categories in this lecture are used.`,
      subsections: [
        {
          title: 'Adapting the categories',
          content: `- **Late presentation** pushes patients up the urgency scale. Many patients present with complicated disease: perforated rather than simple appendicitis, strangulated rather than reducible hernias, and advanced rather than early cancers. Elective repair of a reducible hernia is cheaper and safer than emergency surgery for strangulation, so do not dismiss "only a hernia".
- **Triage of theatre time**: when there is one emergency theatre and three patients, the NCEPOD categories, the ASA grade and the patient's trajectory decide who goes first. Document the reasoning.
- **Typhoid intestinal perforation** remains a common cause of emergency laparotomy in Nigeria and West Africa, particularly in children and young adults, and carries considerable morbidity and mortality; wounds are typically dirty-infected and are often managed with delayed primary closure or secondary intention.
- **Antibiotic stewardship** matters even more where laboratory culture is limited. Prophylaxis should be a single dose given before incision, not a week-long course "to be safe"; prolonged courses add cost and resistance without reducing SSI.
- **Sterilisation and safety**: if instruments cannot be sterilised, the operation is not safe. The WHO Surgical Safety Checklist, the swab count and sterility discipline cost little and prevent catastrophic errors.`,
        },
        {
          title: 'Task sharing and systems',
          content: `Where specialists are scarce, many essential procedures are performed by general practitioners, medical officers and trained non-physician clinicians in some countries, under supervision and protocols. In Nigeria, house officers and medical officers in general hospitals commonly perform procedures such as wound debridement, incision and drainage, hernia repair and sometimes emergency laparotomy and caesarean section. The principles in this lecture (clear indications, correct urgency, proper consent, asepsis, Halsted's technique, honest documentation and early recognition of complications) are what make that work safe. Know your limits, call early, and refer when the needs of the patient exceed what you or your hospital can safely provide; arrange stabilisation and clear communication before transfer.

Data collection is also a skill. A simple theatre register recording the procedure, urgency, wound class, ASA grade, complications graded by Clavien–Dindo and outcomes at 30 days allows audit even without computers. Audit drives improvement: a unit cannot reduce its SSI or mortality rate until it knows what that rate is.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Surgical terminology exists to transfer precise information safely; a vague word on a ward round or a telephone call can lead to the wrong action.',
    'Most surgical terms are built from roots, prefixes and suffixes: -ectomy removes, -otomy cuts into, -ostomy creates an opening, -orrhaphy repairs by suture, -plasty reshapes and -pexy fixes.',
    'The NCEPOD classification (immediate, urgent, expedited, elective) times intervention by the patient\'s condition and the consequence of delay, not by the diagnosis alone.',
    'The ASA physical status scale (I–VI, with E for emergency) describes the patient\'s pre-existing health and correlates with perioperative mortality.',
    'Valid consent needs capacity, adequate information including material risks and alternatives, and voluntariness; it is a process, not a signature.',
    'An abscess needs drainage, cellulitis needs antibiotics, and a sinus or fistula persists while its cause (foreign body, distal obstruction, specific infection, malignancy) remains.',
    'Hernia states (reducible, irreducible, obstructed, strangulated) carry different urgencies; strangulation and Richter\'s hernia demand urgent surgery.',
    'Sepsis-3 defines sepsis as life-threatening organ dysfunction from a dysregulated response to infection; source control is the surgeon\'s key contribution.',
    'The CDC wound classes (clean, clean-contaminated, contaminated, dirty-infected) predict infection risk and guide antibiotic use; SSI is superficial incisional, deep incisional or organ/space.',
    'Sterilisation kills all organisms including spores; disinfection does not; antisepsis is applied to living tissue; the Spaulding classification decides how each item is reprocessed.',
    'Haemorrhage is primary (at operation), reactionary (within about 24 hours) or secondary (about 7–14 days, usually from infection).',
    'The Clavien–Dindo classification grades complications by the treatment they require, from grade I (no specific treatment) to grade V (death).',
    'Documentation must be dated, timed, signed and legible; the operation note and SBAR handover use the standard terms of this lecture.',
  ],

  examTips: [
    'When asked to define a term, give a precise one-sentence definition first, then an example; examiners reward precision over length.',
    'Know the difference between a sinus and a fistula and the causes of persistence; this is among the most frequently asked short-answer questions in Surgery 1.',
    'Draw the tables for NCEPOD, ASA, CDC wound classes and Clavien–Dindo from memory; they appear in short notes, viva and OSCE station questions.',
    'In a viva, describe an eponymous operation or sign in anatomical words as well as by its name.',
    'Distinguish reactionary from secondary haemorrhage by timing and cause; the trap is to call any postoperative bleeding "secondary".',
    'For hernia questions, state the state of the hernia (reducible, irreducible, obstructed, strangulated) and its implication for timing before discussing the repair.',
    'Remember that a keloid extends beyond the wound edges and a hypertrophic scar does not; this is a common single best answer item.',
  ],

  clinicalPearls: [
    'Tenderness over a hernia that will not reduce is strangulation until proved otherwise; do not attempt forceful reduction (taxis) in a tender, discoloured hernia, as you may reduce dead bowel into the abdomen.',
    'Pain out of proportion to the findings, with rapidly spreading redness and systemic toxicity, suggests necrotising soft tissue infection; the treatment is the knife, not stronger antibiotics.',
    'A pink, serous discharge from a laparotomy wound around the fifth to eighth day is the classic warning of fascial dehiscence; examine the wound and inform your senior.',
    'Tachycardia is the earliest reliable sign of hypovolaemia; a normal blood pressure in a young patient after trauma or surgery does not mean the patient is not bleeding.',
    'Write "right" or "left" in full on every consent form, theatre list and operation note, and mark the site with the patient awake; wrong-site surgery is a never event.',
    'If a wound does not heal and the patient keeps returning, ask why: a retained foreign body, a sequestrum, distal obstruction, tuberculosis or malignancy; biopsy a chronic ulcer that is not healing.',
    'A single dose of prophylactic antibiotic within 120 minutes before incision protects the wound; a week of antibiotics after a clean operation does not add protection and adds harm.',
  ],

  commonMistakes: [
    'Using "-otomy" and "-ostomy" interchangeably, for example writing tracheotomy when the patient has a tracheostomy tube in place.',
    'Calling an irreducible hernia "strangulated" (or the reverse) without describing tenderness, skin changes and signs of obstruction, so that the urgency is misjudged.',
    'Treating a fluctuant abscess with antibiotics alone, or incising an area of cellulitis expecting pus.',
    'Assuming boiling or immersion in antiseptic sterilises instruments; boiling is disinfection, and spores survive.',
    'Taking consent for a procedure one does not understand, or treating the signature as the whole of consent.',
    'Labelling every postoperative bleed as "secondary haemorrhage" regardless of its timing, and so missing a slipped ligature that needs return to theatre.',
    'Writing ambiguous abbreviations, missing the date and time, or failing to print one\'s name on clinical notes.',
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz\'s Principles of Surgery. 11th ed. New York: McGraw-Hill Education; 2019.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.',
    'Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.',
    'Dindo D, Demartines N, Clavien PA. Classification of surgical complications: a new proposal with evaluation in a cohort of 6336 patients and results of a survey. Ann Surg. 2004;240(2):205–213.',
    'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
    'Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.',
    'World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018.',
    'Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.',
    'National Confidential Enquiry into Patient Outcome and Death. The NCEPOD Classification of Intervention. London: NCEPOD; 2004.',
    'American Society of Anesthesiologists. ASA Physical Status Classification System. Last amended 2020.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'Montgomery v Lanarkshire Health Board [2015] UKSC 11.',
    'Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria. Abuja: MDCN; 2008.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 52-year-old man has carcinoma of the head of the pancreas that is found at operation to be unresectable because it encases the superior mesenteric vessels. He is jaundiced and vomiting. The surgeon joins the common bile duct to a loop of jejunum and the stomach to the jejunum. Which term best describes the purpose of this operation?',
      options: [
        'Curative',
        'Diagnostic',
        'Palliative',
        'Prophylactic',
        'Reconstructive',
      ],
      correctAnswer: 2,
      explanation: 'A double bypass (biliary and gastric) relieves jaundice and gastric outlet obstruction without removing the tumour, so its purpose is palliative: symptom relief when cure is impossible. It is not curative, because the cancer remains. Although tissue may be taken, the operation was not done to obtain a diagnosis. Reconstructive surgery restores form or function after loss or deformity, and prophylactic surgery prevents a disease that has not yet developed, neither of which applies here.',
    },
    {
      id: 'q2',
      question: 'A house officer reads in an operation note that the patient underwent "end colostomy". Which statement best explains the meaning of the suffix in this term?',
      options: [
        'A surgically created opening of the colon on to the skin surface',
        'An incision into the colon that is closed at the end of the operation',
        'Removal of the colon with joining of the remaining ends',
        'Fixation of the colon to the abdominal wall to prevent prolapse',
        'Inspection of the colon with a flexible instrument',
      ],
      correctAnswer: 0,
      explanation: 'The suffix -ostomy means making a new opening, either to the skin (colostomy, ileostomy) or between two hollow organs (gastrojejunostomy). An incision into an organ that is then closed is an -otomy (colotomy). Removal is -ectomy (colectomy), fixation is -pexy (colopexy) and inspection with an instrument is -oscopy (colonoscopy). Confusing these suffixes changes the operation completely and is a common source of documentation errors on surgical wards.',
    },
    {
      id: 'q3',
      question: 'A 40-year-old woman presents with a 6-month history of an intermittent discharge from a small opening at the natal cleft. Probing shows a tract that ends blindly in the subcutaneous tissue, containing hair. Which term best describes this lesion?',
      options: [
        'Fistula',
        'Ulcer',
        'Abscess',
        'Sinus',
        'Cyst',
      ],
      correctAnswer: 3,
      explanation: 'A sinus is a blind-ending tract that opens on to an epithelial surface; a pilonidal sinus containing hair is the classic example. A fistula connects two epithelial surfaces, which is not described here. An ulcer is a break in an epithelial surface rather than a tract. An abscess is a walled collection of pus, which may complicate a pilonidal sinus but is not the chronic lesion described. A cyst is an epithelium-lined closed sac without an opening.',
    },
    {
      id: 'q4',
      question: 'A 65-year-old man with a large inguinoscrotal hernia presents with 12 hours of colicky abdominal pain, vomiting and abdominal distension. The hernia is irreducible, mildly tender, and the overlying skin is normal. His pulse is 92 per minute and his temperature 37.2°C. What is the best description of the hernia?',
      options: [
        'Reducible hernia',
        'Obstructed hernia',
        'Strangulated hernia',
        'Richter\'s hernia',
        'Sliding hernia',
      ],
      correctAnswer: 1,
      explanation: 'An irreducible hernia with features of intestinal obstruction (colicky pain, vomiting, distension) but no signs of compromised blood supply (no marked tenderness, skin changes, fever or tachycardia) is obstructed. Strangulation would add severe tenderness, discolouration and systemic signs, though clinical distinction is imperfect, so urgent surgery is still needed. A Richter\'s hernia traps only part of the bowel wall and often causes no obstruction. A sliding hernia describes a viscus forming part of the sac wall, not a complication.',
    },
    {
      id: 'q5',
      question: 'A 28-year-old woman is listed for excision of a breast fibroadenoma. She is fit, takes no medicines, does not smoke and drinks no alcohol. On the morning of the operation the team is asked for her ASA grade. Which grade is correct?',
      options: [
        'ASA IE',
        'ASA II',
        'ASA III',
        'ASA IIE',
        'ASA I',
      ],
      correctAnswer: 4,
      explanation: 'A healthy non-smoker without systemic disease is ASA I. The E suffix is added only for emergency surgery, and this is an elective operation, so ASA IE and ASA IIE are wrong. ASA II requires mild systemic disease such as controlled hypertension, current smoking or obesity, and ASA III requires severe systemic disease with functional limitation. The ASA grade describes the patient, not the procedure, so the minor nature of the operation does not change it.',
    },
    {
      id: 'q6',
      question: 'A 22-year-old man is brought in with abdominal stab wound, pulse 140 per minute, blood pressure 70/40 mmHg, and a distended abdomen. He does not respond to two litres of crystalloid and two units of blood. Using the NCEPOD classification, which category applies to his laparotomy?',
      options: [
        'Urgent, within hours of the decision',
        'Immediate, with resuscitation simultaneous with surgery',
        'Expedited, within days',
        'Elective, after optimisation',
        'Urgent, after correction of blood pressure to normal',
      ],
      correctAnswer: 1,
      explanation: 'He is in haemorrhagic shock that does not respond to resuscitation, so only surgical control of bleeding will save him: this is NCEPOD immediate, with resuscitation continuing during the operation. Delaying to "optimise" or to normalise blood pressure first is dangerous, because the circulation cannot be restored while he is bleeding. Urgent (within hours) suits stable patients with life-threatening conditions such as perforation. Expedited and elective categories are for stable patients.',
    },
    {
      id: 'q7',
      question: 'Eighteen hours after a total thyroidectomy, a 45-year-old woman develops a rapidly enlarging neck swelling and stridor. Her blood pressure had been low during the operation and has risen since. Which type of haemorrhage is most likely?',
      options: [
        'Primary haemorrhage',
        'Secondary haemorrhage',
        'Capillary ooze from coagulopathy',
        'Reactionary haemorrhage',
        'Concealed haemorrhage from a peptic ulcer',
      ],
      correctAnswer: 3,
      explanation: 'Reactionary haemorrhage occurs within about 24 hours of operation, typically when a ligature slips or a clot dislodges as blood pressure rises and vasoconstriction wears off. After thyroidectomy it causes a tense neck haematoma that can obstruct the airway; the wound must be opened at the bedside if needed and the patient returned to theatre. Primary haemorrhage occurs during the operation. Secondary haemorrhage occurs about 7–14 days later from infection. Coagulopathy and peptic ulcer bleeding do not explain a localised neck swelling.',
    },
    {
      id: 'q8',
      question: 'A 35-year-old woman undergoes elective laparoscopic cholecystectomy for symptomatic gallstones. The gallbladder is removed intact without spillage of bile or stones, and there is no acute inflammation. How should the wound be classified using the CDC system?',
      options: [
        'Clean-contaminated',
        'Clean',
        'Contaminated',
        'Dirty-infected',
        'Contaminated, because bile is always present',
      ],
      correctAnswer: 0,
      explanation: 'The biliary tract (part of the alimentary tract) is entered under controlled conditions without unusual contamination, which defines a clean-contaminated (class II) wound. A clean wound does not enter these tracts. Contaminated wounds involve gross spillage, a major break in technique, acute inflammation or fresh trauma, and dirty-infected wounds involve established infection or perforation. The CDC class depends on contamination of the operative field, not on whether the approach is open or laparoscopic.',
    },
    {
      id: 'q9',
      question: 'Five days after an uncomplicated laparotomy, a 60-year-old man\'s wound becomes red and tender, and a few millilitres of pus discharge when two skin sutures are removed on the ward. The fascia is intact and he is otherwise well. How should this complication be graded using the Clavien–Dindo classification?',
      options: [
        'Grade II',
        'Grade IIIa',
        'Grade IIIb',
        'Grade IVa',
        'Grade I',
      ],
      correctAnswer: 4,
      explanation: 'Clavien–Dindo grade I includes deviations from the normal course that need no drugs beyond simple ones and no surgical, endoscopic or radiological intervention, and it specifically includes wound infections opened at the bedside. Grade II would apply if antibiotics were needed. Grade IIIa requires an intervention without general anaesthesia, such as image-guided drainage, and IIIb requires intervention under general anaesthesia. Grade IVa is a life-threatening complication needing intensive care.',
    },
    {
      id: 'q10',
      question: 'The sterile services unit asks how a flexible gastroscope should be reprocessed between patients. According to the Spaulding classification, which is the minimum acceptable level of processing for the gastroscope itself?',
      options: [
        'Low-level disinfection with a detergent wipe',
        'Cleaning with water only',
        'High-level disinfection after thorough cleaning',
        'Sterilisation by dry heat at 160°C',
        'Rinsing in alcohol without prior cleaning',
      ],
      correctAnswer: 2,
      explanation: 'A gastroscope contacts mucous membranes, so it is a semi-critical item that needs at least high-level disinfection, always after thorough mechanical cleaning. Low-level disinfection or water alone is acceptable only for non-critical items touching intact skin. Dry heat at 160°C would destroy a flexible endoscope. Alcohol rinsing without cleaning leaves organic material that protects organisms. Note that biopsy forceps passed through the scope into tissue are critical items and must be sterile.',
    },
    {
      id: 'q11',
      question: 'A 30-year-old man has a hot, red, swollen, tender area on the forearm, 8 cm across, with an ill-defined edge after a minor abrasion. There is no fluctuation, and bedside ultrasound shows no fluid collection. He is otherwise well. What is the most appropriate next step?',
      options: [
        'Elevation, marking of the edge and oral antibiotics, with review',
        'Incision and drainage under local anaesthesia',
        'Urgent surgical debridement in theatre',
        'Needle aspiration of the swelling to obtain pus',
        'Excision of the affected skin and subcutaneous tissue',
      ],
      correctAnswer: 0,
      explanation: 'Diffuse redness, warmth and tenderness with an ill-defined edge and no collection is cellulitis, which is treated with elevation, antibiotics and marking of the edge to monitor spread. Incision or aspiration finds no pus and adds a wound. Debridement or excision is for necrotising infection, suggested by pain out of proportion, rapid spread, skin necrosis, crepitus or systemic toxicity, none of which is present. Review is essential, because cellulitis can evolve into an abscess.',
    },
    {
      id: 'q12',
      question: 'A 70-year-old man with peritonitis from a perforated sigmoid diverticulum has a respiratory rate of 26 per minute, is newly confused and has a systolic blood pressure of 85 mmHg. After two litres of fluid he needs noradrenaline to keep his mean arterial pressure above 65 mmHg, and his lactate is 4.5 mmol/L. Which term describes his condition according to Sepsis-3?',
      options: [
        'Systemic inflammatory response syndrome',
        'Severe sepsis',
        'Bacteraemia',
        'Sepsis without shock',
        'Septic shock',
      ],
      correctAnswer: 4,
      explanation: 'Sepsis-3 defines septic shock as sepsis needing vasopressors to maintain a mean arterial pressure of 65 mmHg or more despite adequate fluid resuscitation, with a lactate above 2 mmol/L; he meets both criteria. "Severe sepsis" was removed from the definitions in 2016. SIRS describes an inflammatory response without the organ dysfunction emphasis and is non-specific. Bacteraemia is only the presence of bacteria in blood. He has sepsis, but the vasopressor need makes septic shock the correct term.',
    },
    {
      id: 'q13',
      question: 'A 24-year-old woman had an earring site on the ear lobe that became a firm, shiny, raised mass extending well beyond the original puncture over two years. It was excised a year ago and has recurred larger. What is the most likely diagnosis?',
      options: [
        'Hypertrophic scar',
        'Epidermoid cyst',
        'Keloid',
        'Pyogenic granuloma',
        'Marjolin\'s ulcer',
      ],
      correctAnswer: 2,
      explanation: 'A keloid extends beyond the boundaries of the original wound, rarely regresses, often recurs after simple excision and is common on the ear lobe in people of African descent. A hypertrophic scar stays within the wound boundaries and often improves with time. An epidermoid cyst is a fluctuant or firm sac with a punctum, not an expanding scar. Pyogenic granuloma is a friable vascular nodule that bleeds. Marjolin\'s ulcer is a malignant ulcer in a chronic scar.',
    },
    {
      id: 'q14',
      question: 'Ten days after debridement of an infected groin wound overlying the femoral vessels, a 38-year-old man has a sudden bleed from the groin wound, which is sloughy and discharging pus. Which type of haemorrhage is this?',
      options: [
        'Primary haemorrhage',
        'Secondary haemorrhage',
        'Reactionary haemorrhage',
        'Capillary haemorrhage',
        'Concealed haemorrhage',
      ],
      correctAnswer: 1,
      explanation: 'Secondary haemorrhage occurs about 7–14 days after operation or injury, usually because infection erodes a vessel wall, as in this infected groin wound. Primary haemorrhage occurs at the time of operation and reactionary haemorrhage within about 24 hours. Capillary haemorrhage describes the source (oozing), not timing, and concealed haemorrhage describes bleeding into a body cavity, whereas this bleed is visible. Management includes resuscitation, control, often ligation of the vessel through healthy tissue, and treatment of infection.',
    },
    {
      id: 'q15',
      question: 'A 25-year-old woman at 30 weeks\' gestation has right-sided abdominal pain, fever and tenderness in the right flank above the iliac crest. The surgical team is considering appendicitis. Which statement is most accurate?',
      options: [
        'Surgery should be deferred until after delivery to protect the fetus',
        'Computed tomography is the first imaging test in all pregnant women',
        'Leucocytosis of 13 × 10⁹/L confirms appendicitis in pregnancy',
        'Appendicitis is plausible because the enlarged uterus displaces the appendix upward',
        'She should be examined and nursed flat on her back to relieve the pain',
      ],
      correctAnswer: 3,
      explanation: 'In late pregnancy the enlarging uterus is classically taught to displace the appendix upward and laterally, so pain and tenderness may lie in the right flank. Delaying surgery risks perforation, which greatly increases fetal loss, so a necessary operation should not be deferred. Ultrasound or MRI is preferred over CT where they answer the question. A mild leucocytosis is physiological in pregnancy and confirms nothing. Lying supine causes aortocaval compression; left lateral tilt is advised.',
    },
    {
      id: 'q16',
      question: 'A house officer is asked to take written consent from a 45-year-old man for an inguinal hernia repair with mesh. The patient asks whether the operation could cause long-term pain. What is the most appropriate approach?',
      options: [
        'Reassure him that the operation is minor and has no serious risks',
        'Ask him to sign first and answer questions in the recovery room',
        'Refer the question to his wife, who will make the decision',
        'Explain the common and serious risks, including chronic groin pain, the alternatives and what to expect',
        'Tell him risks are only discussed for major operations',
      ],
      correctAnswer: 3,
      explanation: 'Valid consent requires disclosure of material risks: those a reasonable person would consider significant or that this patient clearly cares about, as he has shown by asking. Chronic groin pain is a recognised risk of mesh repair, and the alternatives (including watchful waiting for some hernias) and recovery should be discussed. False reassurance, signing before discussion, or deferring an adult with capacity to his spouse all fail the requirements of information and autonomy. Consent is a process, not a signature.',
    },
    {
      id: 'q17',
      question: 'Seven days after an emergency laparotomy for typhoid perforation, an 18-year-old has a sudden gush of pink, serous fluid soaking his dressing. The skin sutures are intact. What is the most important immediate concern?',
      options: [
        'A superficial seroma that needs only a dry dressing',
        'Impending fascial dehiscence (burst abdomen)',
        'Reactionary haemorrhage from the skin edge',
        'An incisional hernia that can be repaired electively',
        'A normal finding in the second postoperative week',
      ],
      correctAnswer: 1,
      explanation: 'A sudden serosanguinous ("pink fluid") discharge around the fifth to eighth day after laparotomy is the classic herald of fascial dehiscence: the deep layers have separated even though the skin holds. The wound should be examined, the abdomen supported, the senior informed and theatre arranged if confirmed. A seroma is possible but the timing and history after a contaminated laparotomy make dehiscence the priority. Reactionary haemorrhage occurs within 24 hours. An incisional hernia is a late complication.',
    },
    {
      id: 'q18',
      question: 'An instrument tray from theatre has visible dried blood on the instruments. The autoclave is working and validated. What should be done first?',
      options: [
        'Autoclave at 134°C immediately to save time',
        'Immerse in chlorhexidine for 10 minutes and reuse',
        'Boil the tray for 30 minutes and reuse',
        'Autoclave twice to make up for the soiling',
        'Clean the instruments thoroughly to remove organic material before sterilisation',
      ],
      correctAnswer: 4,
      explanation: 'Cleaning is the essential first step of decontamination: organic material such as dried blood shields organisms from steam and from chemicals, so sterilisation may fail if instruments are not cleaned first. Autoclaving once or twice without cleaning does not overcome this. Chlorhexidine is an antiseptic for skin and does not sterilise instruments. Boiling is disinfection, not sterilisation, because some bacterial spores survive. After cleaning and inspection, the tray is packed and steam sterilised.',
    },
    {
      id: 'q19',
      question: 'A 60-year-old woman presents with an ulcer on the shin that has been present for 4 years at the site of an old burn scar. The ulcer has recently enlarged, and its edge is raised and everted. What is the most appropriate next step?',
      options: [
        'Biopsy of the edge of the ulcer',
        'Continued dressings and review in three months',
        'Split-skin grafting of the ulcer',
        'Compression bandaging',
        'Topical antibiotic cream',
      ],
      correctAnswer: 0,
      explanation: 'An everted edge in a long-standing ulcer in a burn scar suggests squamous cell carcinoma arising in a chronic wound (Marjolin\'s ulcer). Biopsy of the edge, including normal and abnormal tissue, is essential before any treatment. Continuing dressings or applying antibiotics delays diagnosis. Grafting over an untreated malignancy is inappropriate. Compression is for venous ulcers and would not address the suspected cancer. Any chronic ulcer that fails to heal or changes character should be biopsied.',
    },
    {
      id: 'q20',
      question: 'During a circumcision on a 6-year-old boy, the surgeon asks for diathermy to control bleeding from the frenular artery. Which choice is safest?',
      options: [
        'Monopolar diathermy on a high coagulation setting',
        'Monopolar diathermy with the return plate on the thigh',
        'Bipolar diathermy or ligation',
        'Monopolar spray coagulation over the shaft',
        'Alcohol skin preparation re-applied just before diathermy',
      ],
      correctAnswer: 2,
      explanation: 'In bipolar diathermy current passes only between the two tips of the forceps, so it does not travel along the penile shaft. Monopolar current must pass through the narrow penis to the return plate, concentrating current density and risking thrombosis and necrosis of the shaft; this is true whatever the setting or plate position. Spray coagulation increases the danger. Wet alcohol preparation can ignite with diathermy and must be dry. Ligation is a safe alternative.',
    },
    {
      id: 'q21',
      question: 'A 50-year-old woman with a 3 cm breast lump has fine-needle aspiration cytology that shows "atypical cells, suspicious". The surgeon now plans to remove a cylinder of tissue with a cutting needle to establish the histological type and receptor status. What is this procedure called?',
      options: [
        'Excision biopsy',
        'Incision biopsy',
        'Frozen section',
        'Fine-needle aspiration cytology',
        'Core needle biopsy',
      ],
      correctAnswer: 4,
      explanation: 'A core needle biopsy uses a cutting needle to remove a cylinder of tissue, giving histology (tissue architecture, invasion, grade and receptor status), which cytology from FNAC cannot reliably provide. Excision biopsy removes the whole lesion, which is not the plan here. Incision biopsy removes a wedge of tissue through an open incision. Frozen section is a rapid intraoperative histological examination. FNAC has already been done and aspirates cells only.',
    },
    {
      id: 'q22',
      question: 'A 9-month-old infant is listed for repair of a reducible right inguinal hernia. The parents ask what the operation involves. Which description is most accurate?',
      options: [
        'Herniotomy: ligation and excision of the hernial sac, usually without repair of the posterior wall',
        'Hernioplasty: reinforcement of the posterior wall with mesh',
        'Herniorrhaphy: suturing the conjoint tendon to the inguinal ligament',
        'Orchidectomy to prevent recurrence',
        'Laparotomy to close the deep ring from inside',
      ],
      correctAnswer: 0,
      explanation: 'Paediatric inguinal hernias are almost always indirect, caused by a patent processus vaginalis with a normal posterior wall, so herniotomy (high ligation and excision of the sac) is the standard operation. Mesh hernioplasty and suture herniorrhaphy reinforce the posterior wall and are adult operations for acquired weakness. Orchidectomy is never indicated for a simple hernia. Laparoscopic closure of the ring is an option in some centres, but laparotomy is not the standard approach.',
    },
    {
      id: 'q23',
      question: 'A 68-year-old man is on the ward on the second day after a hemicolectomy. The nurse calls: his pulse is 124 per minute, blood pressure 96/60 mmHg, he is confused, and his drain contains 400 mL of blood. Which way of calling the registrar is most likely to lead to a prompt, correct response?',
      options: [
        'Ask the registrar to come when convenient because the patient looks unwell',
        'Describe the whole operation note before giving the observations',
        'Wait for the morning ward round and record the observations hourly',
        'Use SBAR: state the situation, background, your assessment of likely bleeding, and request immediate review',
        'Ask the nurse to call the registrar so that you can continue other ward tasks',
      ],
      correctAnswer: 3,
      explanation: 'SBAR gives the listener the essential facts in order (situation, background, assessment and a clear recommendation) and makes the urgency explicit: here, likely postoperative haemorrhage needing immediate review. A vague "looks unwell" call does not convey urgency. Reading the whole operation note first buries the key facts. Waiting until morning risks failure to rescue. Delegating the call loses the doctor\'s assessment. Start resuscitation and blood tests while help comes, and document the call.',
    },
    {
      id: 'q24',
      question: 'A 15-year-old boy presents with sudden severe left testicular pain for 3 hours, a high-riding testis and an absent cremasteric reflex. Theatre is busy with a patient having elective thyroidectomy. Which statement best reflects correct prioritisation?',
      options: [
        'He should be listed as elective because he is haemodynamically stable',
        'He should be listed as expedited, for the next day\'s list',
        'He needs urgent surgery within hours because organ viability is threatened, ahead of elective cases',
        'He should have ultrasound and await the result before any decision, whatever the delay',
        'He should be given analgesia and reviewed in the outpatient clinic',
      ],
      correctAnswer: 2,
      explanation: 'Suspected testicular torsion threatens the viability of an organ, and salvage falls sharply with time, so it is an urgent case requiring exploration within hours and takes precedence over elective work. Haemodynamic stability does not make a case elective; the consequence of delay decides the category. Expedited or next-day surgery would likely lose the testis. Ultrasound should not delay exploration when the clinical picture is typical. Outpatient review is dangerous.',
    },
    {
      id: 'q25',
      question: 'A 55-year-old man with type 2 diabetes is having an elective open inguinal hernia repair with mesh. The house officer prescribes cefuroxime to be continued for 7 days after surgery "to prevent mesh infection". Which statement is most accurate?',
      options: [
        'Prolonged antibiotics are required for every implant operation',
        'A single prophylactic dose within 120 minutes before incision is appropriate; prolonged courses add harm without benefit',
        'No antibiotic is ever indicated in clean surgery',
        'Antibiotics should be started only after closure of the wound',
        'Oral antibiotics for 14 days are better than intravenous prophylaxis',
      ],
      correctAnswer: 1,
      explanation: 'Mesh hernia repair is a clean (class I) operation with an implant, and prophylaxis may be given according to local policy as a single dose timed within 120 minutes before incision so that tissue levels are adequate when the wound is made. Continuing antibiotics after surgery does not further reduce surgical site infection and adds cost, side effects and resistance. "Never" in clean surgery is too absolute. Antibiotics started after closure miss the window of contamination, and long oral courses are not prophylaxis.',
    },
  ],
};

export default article;
