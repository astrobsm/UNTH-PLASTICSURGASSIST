import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Common Infections of Surgical Importance`,

  overview: `Infection is the oldest enemy of the surgeon and it is still the commonest reason a surgical patient in Nigeria stays longer in hospital, returns to theatre, loses a limb or dies. Before Lister, an amputation carried a mortality that would be unthinkable today, and most of those deaths were from sepsis. Antisepsis, asepsis, antibiotics and modern critical care have transformed the picture, but they have not abolished the problem. They have changed its shape: we now face antimicrobial resistance, immunosuppressed hosts, implants, and patients who arrive late after days of self-medication, traditional treatment or incision by an untrained hand.

An "infection of surgical importance" is one that either needs a surgeon to cure it (because pus must be drained, dead tissue excised, a perforation closed or a foreign body removed) or one that arises as a consequence of surgery or trauma. The unifying principle is **source control**: antibiotics treat the spreading edge of an infection and the bloodstream, but they cannot sterilise an undrained abscess, a necrotic muscle compartment or a leaking bowel. The surgeon's knife, the drain and the debridement are therefore the definitive treatment of most of the conditions in this lecture, and antibiotics are their partners, not their replacement.

In our setting the spectrum is wide. On a single general surgical take at a Nigerian teaching hospital you may see a carbuncle on the back of a diabetic trader, a child with pyomyositis of the thigh, a young man with typhoid ileal perforation, a farmer with tetanus after a thorn prick, an elderly man with Fournier gangrene of the scrotum, a woman with a lactational breast abscess and a postoperative patient with a discharging laparotomy wound. Each is common, each is treatable, and each can kill if it is recognised late or managed half-heartedly.

This lecture builds from principles to specific conditions. It begins with definitions, the host–pathogen–environment triad, the microbiology of surgical infection and the principles of antimicrobial therapy. It then reviews surgical site infection in outline (it has its own dedicated library articles), and moves to the common soft tissue infections: abscesses and pyogenic skin infections, cellulitis and erysipelas, pyomyositis, necrotising soft tissue infection and clostridial myonecrosis. Tetanus is treated in depth because it remains a preventable killer in West Africa. Sepsis and septic shock are covered as they apply to the surgical patient, followed by visceral infections that bring patients to the general surgeon (typhoid perforation, liver abscess and intra-abdominal collections), bone and joint sepsis, the chronic and tropical infections (actinomycosis, mycetoma and Buruli ulcer), blood-borne viruses and the surgical team, and finally antimicrobial stewardship and practice when resources are limited.`,

  learningObjectives: [
    `Define infection, colonisation, contamination, sepsis and septic shock, and explain the principle of source control.`,
    `Describe the host, organism and environmental factors that determine whether a wound becomes infected, and list the common pathogens of surgical infection.`,
    `Diagnose and manage abscesses, furuncles, carbuncles, cellulitis, erysipelas and pyomyositis, including the technique of incision and drainage.`,
    `Recognise necrotising soft tissue infection and clostridial myonecrosis early, and outline their emergency surgical and medical management.`,
    `Explain the pathogenesis, clinical grading and intensive management of tetanus, and apply tetanus prophylaxis correctly to any wound.`,
    `Apply the Sepsis-3 definitions and the initial sepsis bundle to a deteriorating surgical patient.`,
    `Outline the diagnosis and management of typhoid ileal perforation, amoebic and pyogenic liver abscess, and postoperative intra-abdominal abscess.`,
    `Describe the features and principles of management of acute osteomyelitis, septic arthritis, actinomycosis, mycetoma and Buruli ulcer.`,
    `Apply standard precautions and post-exposure prophylaxis after occupational exposure to HIV, hepatitis B and hepatitis C.`,
    `Practise antimicrobial stewardship and safe infection management in a resource-limited setting.`,
  ],

  sections: [
    {
      title: `Definitions and General Principles`,
      content: `Precise language matters because the words we use determine what we do. A swab that grows Staphylococcus aureus from a dry, healing wound does not mean the patient needs antibiotics; a febrile patient with a hot, swollen, tender wound does.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `| Term | Meaning | Clinical implication |
|---|---|---|
| Contamination | Organisms present on a surface or in a wound without multiplication | Cleaning and debridement; usually no antibiotics |
| Colonisation | Organisms multiplying without a host response | Do not treat a swab result alone |
| Infection | Invasion and multiplication of organisms with a host inflammatory response | Treat; look for a source that needs drainage |
| Abscess | A localised collection of pus walled off by granulation and fibrous tissue | Drain; antibiotics alone usually fail |
| Cellulitis | Spreading infection of the dermis and subcutaneous tissue without a collection | Antibiotics, elevation; look for an abscess |
| Sepsis | Life-threatening organ dysfunction caused by a dysregulated host response to infection | Bundle of care within the first hour |
| Septic shock | Sepsis needing vasopressors to keep MAP at or above 65 mmHg with lactate above 2 mmol/L despite adequate fluids | Critical care; urgent source control |

The older term **SIRS** (systemic inflammatory response syndrome: two or more of abnormal temperature, tachycardia, tachypnoea and abnormal white cell count) is still widely used on the wards. It is sensitive but not specific: a patient on the first postoperative day after a laparotomy often meets SIRS criteria from the operation alone. Sepsis-3 replaced it with organ dysfunction because organ dysfunction is what predicts death.`,
        },
        {
          title: `The host, the organism and the environment`,
          content: `Whether contamination becomes infection depends on a balance that can be summarised as: risk of infection is proportional to the dose of organisms multiplied by their virulence, divided by the resistance of the host.

- **Dose.** Experimental and clinical work suggests that wounds containing more than about 10⁵ organisms per gram of tissue are likely to become infected. Dead tissue, haematoma and foreign bodies lower the number needed dramatically, because they shelter bacteria from phagocytes.
- **Virulence.** Organisms differ in their ability to invade and damage tissue. Streptococcus pyogenes spreads through tissue planes using streptokinase and hyaluronidase; S. aureus forms abscesses with coagulase and kills leucocytes with toxins such as Panton–Valentine leukocidin; clostridia produce exotoxins that destroy muscle and red cells.
- **Host resistance.** Local factors include ischaemia, oedema, devitalised tissue, haematoma, dead space, foreign material and poor technique. Systemic factors include diabetes, malnutrition, anaemia, HIV infection, sickle cell disease, steroids, chemotherapy, renal failure, obesity, smoking, hypothermia and extremes of age.

The surgeon cannot alter the virulence of an organism, but can control the dose (by debridement, washout and drainage) and the local host factors (by good technique, haemostasis, avoiding dead space and preserving blood supply). These are Halsted principles in practice, and they prevent more infection than any antibiotic.`,
        },
        {
          title: `Source control`,
          content: `Source control means every physical measure used to eliminate a focus of infection, control ongoing contamination and restore anatomy and function. It has four components:

1. Drainage of pus, whether by incision, percutaneous catheter or open operation.
2. Debridement of infected and necrotic tissue until bleeding, viable tissue is reached.
3. Device removal, including infected lines, catheters, prostheses and mesh where necessary.
4. Definitive control of the source of contamination, such as closing a perforation, resecting gangrenous bowel or diverting the faecal stream.

Timing matters. In sepsis and septic shock, international guidance recommends that a source needing intervention is controlled as soon as is medically and logistically practical once resuscitation has started, rather than waiting for the patient to be "optimised". A patient with necrotising fasciitis or faecal peritonitis does not become fit for theatre on the ward; he becomes fit in theatre once the source is removed.`,
        },
      ],
    },
    {
      title: `Microbiology and Antimicrobial Principles`,
      content: `Most surgical infections are caused by a predictable set of organisms that come from the patient's own skin and mucosal surfaces, from the environment of the injury, or from the hospital. Knowing the likely organism for each site lets you choose sensible empirical treatment before culture results return.`,
      subsections: [
        {
          title: `Usual organisms by site`,
          content: `| Site or infection | Usual organisms | Notes |
|---|---|---|
| Skin abscess, furuncle, carbuncle | Staphylococcus aureus | MRSA rates vary widely by hospital |
| Cellulitis, erysipelas | Streptococcus pyogenes and other beta-haemolytic streptococci; S. aureus | Erysipelas is classically streptococcal |
| Pyomyositis | S. aureus in the large majority | Tropical; often no portal of entry |
| Necrotising fasciitis type I | Mixed aerobes (Enterobacterales, streptococci) and anaerobes (Bacteroides, Peptostreptococcus) | Perineum, abdominal wall, diabetic foot |
| Necrotising fasciitis type II | S. pyogenes, sometimes with S. aureus | Limbs; healthy young adults |
| Gas gangrene | Clostridium perfringens, other clostridia | Contaminated deep wounds; muscle |
| Intra-abdominal sepsis | Escherichia coli, Klebsiella, Bacteroides fragilis, enterococci | Polymicrobial; anaerobic cover needed |
| Acute osteomyelitis in children | S. aureus; Salmonella in sickle cell disease | Kingella kingae in young children elsewhere |
| Burns and chronic wounds | Pseudomonas aeruginosa, S. aureus, Enterobacterales | Colonisation versus invasive infection |

Gram-negative bacilli resistant to many first-line agents, including extended-spectrum beta-lactamase (ESBL) producers, are increasingly reported from Nigerian and other West African hospitals. Local antibiograms are more useful than any textbook table, and every surgical unit should know its own.`,
        },
        {
          title: `Principles of antimicrobial therapy`,
          content: `- **Take specimens first.** Pus (not a dry swab), tissue and blood cultures should be taken before the first dose whenever this does not delay treatment of a septic patient.
- **Start empirically, then narrow.** Choose an empirical regimen that covers the likely organisms for the site, then review at 48–72 hours with culture results and de-escalate.
- **Dose correctly.** Under-dosing selects for resistance. Serious infections need full intravenous doses; adjust for renal function and weight.
- **Treat for a defined period.** For most intra-abdominal infections with adequate source control, about four days of antibiotics after source control is as effective as longer courses (the STOP-IT trial). Most uncomplicated cellulitis needs 5–7 days.
- **Antibiotics do not replace drainage.** If a patient is not improving on appropriate antibiotics, look for undrained pus before changing the drug.
- **Prophylaxis is not treatment.** Prophylaxis is a short course (usually one dose) given to prevent infection in a contaminated field; treatment is a course given for established infection.`,
        },
        {
          title: `Common empirical regimens for adults`,
          content: `Doses below are standard adult doses for normal renal function; always check local guidelines and the patient's allergy history.

| Infection | Common empirical choice | Penicillin allergy alternative |
|---|---|---|
| Cellulitis (mild, oral) | Flucloxacillin 500 mg–1 g orally 6-hourly | Clarithromycin 500 mg orally 12-hourly or doxycycline |
| Cellulitis (severe, IV) | Flucloxacillin 1–2 g IV 6-hourly, with benzylpenicillin if streptococcal | Clindamycin 600 mg IV 6–8-hourly |
| Erysipelas | Benzylpenicillin 1.2 g IV 6-hourly or phenoxymethylpenicillin orally | Clarithromycin or clindamycin |
| Intra-abdominal sepsis | Ceftriaxone 1–2 g IV daily plus metronidazole 500 mg IV 8-hourly, or piperacillin–tazobactam 4.5 g IV 6–8-hourly | Ciprofloxacin plus metronidazole (resistance common) |
| Necrotising fasciitis | Broad cover (for example piperacillin–tazobactam or a carbapenem) plus clindamycin 600–900 mg IV 8-hourly | Add vancomycin or linezolid where MRSA is likely |
| Gas gangrene | Benzylpenicillin 2.4 g IV 4-hourly plus clindamycin 900 mg IV 8-hourly | Clindamycin with metronidazole |

Guidelines differ on details, and drug availability in Nigerian hospitals often decides the regimen. Where carbapenems are not available, ceftriaxone with metronidazole and clindamycin is a commonly used combination for severe polymicrobial soft tissue infection.`,
        },
      ],
    },
    {
      title: `Surgical Site Infection in Outline`,
      content: `Surgical site infection (SSI) has dedicated articles in this library, so it is summarised here only as far as it is needed to place the other infections in context. SSI is among the commonest healthcare-associated infections worldwide and the commonest in low- and middle-income countries. The GlobalSurg collaborative study of gastrointestinal surgery (published in 2018) found SSI rates rising from about 9% in high-income settings to about 23% in low-income settings, and showed that the difference persisted after adjustment for patient and operative risk.`,
      subsections: [
        {
          title: `CDC classification of SSI`,
          content: `| Type | Tissues involved | Typical features |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue of the incision | Pus from the wound, erythema, tenderness, wound opened by surgeon |
| Deep incisional | Fascia and muscle of the incision | Pus from the deep layers, dehiscence with fever, deep abscess |
| Organ or space | Any part of the anatomy opened or handled other than the incision | Intra-abdominal abscess, empyema, anastomotic leak with collection |

Surveillance definitions count infections that appear within 30 days of the operation; current US (NHSN) rules extend this to 90 days for selected procedures, many of them involving implants such as joint replacement, hernia mesh and breast prostheses (older definitions used one year for any implant).`,
        },
        {
          title: `Wound contamination classes`,
          content: `| Class | Definition | Example | Approximate SSI risk without prophylaxis |
|---|---|---|---|
| Clean | No inflammation; respiratory, alimentary and genitourinary tracts not entered | Inguinal hernia repair, thyroidectomy | Under 2% |
| Clean-contaminated | Tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective bowel resection | Below 10% |
| Contaminated | Fresh open trauma, major breaks in asepsis, gross gut spillage, acute non-purulent inflammation | Penetrating abdominal trauma, appendicitis without pus | About 15–20% |
| Dirty | Old traumatic wounds with devitalised tissue, established infection or perforated viscus | Perforated typhoid ileum, drainage of abscess | Often 30% or higher |

These figures are traditional estimates and vary between studies. Rates in our setting are often higher, particularly after emergency laparotomy for peritonitis.`,
        },
        {
          title: `Management of an infected wound`,
          content: `1. Remove sutures or staples over the affected area and open the wound enough to drain all pus.
2. Send pus for culture and sensitivity.
3. Probe the deep layers gently: if the fascia is breached or there is enteric content, the patient has a deep or organ-space infection and needs imaging or re-exploration.
4. Irrigate, debride slough, and dress the wound open; consider negative pressure wound therapy for large wounds where available.
5. Give antibiotics only if there is surrounding cellulitis of more than a few centimetres, systemic features or an immunocompromised host.
6. Close the wound secondarily or by delayed primary closure once it is clean and granulating.

The single most effective treatment for a superficial SSI is opening the wound. A patient who remains febrile after this deserves a search for a deeper source.`,
        },
      ],
    },
    {
      title: `Abscesses and Pyogenic Skin Infections`,
      content: `Abscesses are the commonest infection a junior surgeon treats. They range from a small furuncle that drains spontaneously to a large gluteal, breast or perianal abscess that needs general anaesthesia. The principle never changes: **where there is pus, let it out** (ubi pus, ibi evacua).`,
      subsections: [
        {
          title: `Pathology of an abscess`,
          content: `Bacteria, most often S. aureus, invade tissue and provoke an acute inflammatory response. Neutrophils accumulate and die, releasing enzymes that liquefy the tissue. The result is pus: a mixture of dead and living leucocytes, bacteria, necrotic tissue and exudate. Around it, granulation tissue and later fibrous tissue form a pyogenic membrane. This wall localises the infection, but it also keeps antibiotics out, which is why an established abscess needs drainage. If untreated, an abscess tracks along the path of least resistance and points to the skin, ruptures into a cavity or forms a sinus or fistula.`,
        },
        {
          title: `Furuncle, carbuncle and related lesions`,
          content: `| Lesion | Description | Typical sites and hosts | Treatment |
|---|---|---|---|
| Folliculitis | Superficial infection of hair follicles | Beard, thighs, buttocks | Hygiene, topical antiseptic |
| Furuncle (boil) | Deep follicular abscess, single opening | Neck, axilla, buttocks | Warm compresses; incision when fluctuant |
| Carbuncle | Confluent furuncles with multiple openings and subcutaneous necrosis | Nape of neck and back; diabetics, the elderly | Antibiotics, glucose control, excision or cruciate incision and debridement |
| Hidradenitis suppurativa | Chronic recurrent nodules, sinuses and scarring of apocrine areas | Axillae, groins, perineum | Long-term medical care; excision of affected skin |
| Infected epidermoid cyst | Inflamed cyst with pus | Anywhere | Drain acutely; excise the cyst wall once settled |

A carbuncle should always prompt a test for diabetes. Lesions on the face between the eyes and the corners of the mouth (the "danger triangle") drain through the facial and ophthalmic veins to the cavernous sinus and should not be squeezed; cavernous sinus thrombosis is rare but devastating.`,
        },
        {
          title: `Clinical diagnosis of a collection`,
          content: `The classical signs of inflammation (rubor, calor, dolor, tumor and loss of function) do not tell you whether pus is present. Fluctuation is a late sign and is often absent in deep abscesses (gluteal, breast, parotid, thigh) and in the palm where the skin is thick. Useful pointers to pus include throbbing pain that disturbs sleep, swinging fever, a tense brawny swelling with central softening, and pitting oedema over the area. Bedside ultrasound is the best simple tool: it shows a hypoechoic collection, its depth and loculation, and it can guide needle aspiration. When ultrasound is not available, needle aspiration with a wide-bore needle confirms pus.`,
        },
        {
          title: `Incision and drainage step by step`,
          content: `1. Confirm the collection clinically or by ultrasound and check glucose, haemoglobin and HIV status where indicated.
2. Choose anaesthesia: local infiltration around (not into) a small superficial abscess, regional block, or general anaesthesia for large, deep or very painful collections and for children.
3. Incise over the point of maximal fluctuation, along skin creases or Langer lines where possible, and parallel to nerves and vessels in the limbs.
4. Make the incision long enough to drain freely; a cruciate or elliptical incision prevents early skin closure over the cavity.
5. Send pus for Gram stain, culture and sensitivity, and for acid-fast bacilli if the abscess is cold or chronic.
6. Break down loculi gently with a finger or blunt instrument (Hilton method near important structures: open the deep layer with sinus forceps rather than a blade).
7. Irrigate the cavity with saline and pack loosely or leave a drain; tight packing causes pain and does not improve healing.
8. Biopsy the wall of any abscess with an unusual appearance, especially in the breast, to exclude malignancy.
9. Arrange daily dressings and review; most cavities heal by secondary intention within 1–3 weeks.

Antibiotics are not required after adequate drainage of a simple skin abscess in a healthy person, although randomised trials in high-income countries have shown a modest improvement in cure rates when an anti-staphylococcal agent is added. Give them for surrounding cellulitis, systemic features, diabetes or immunosuppression, abscesses on the face or hand, or extremes of age.`,
        },
        {
          title: `Breast abscess in brief`,
          content: `Lactational breast abscess is usually caused by S. aureus entering through a cracked nipple. Ultrasound-guided needle aspiration, repeated as necessary with antibiotics such as flucloxacillin, is now first-line treatment and gives a better cosmetic result than open drainage. Incision is reserved for large abscesses, thinned or necrotic overlying skin, or failure of aspiration. The mother should continue breastfeeding or express milk from the affected side, because milk stasis worsens the infection. Non-lactational abscesses, often periareolar and linked to smoking and duct ectasia, recur frequently and require exclusion of carcinoma in older women.`,
        },
        {
          title: `Acute hand infections`,
          content: `Hand infections are common after minor injuries, thorn pricks and bites, and they are disabling out of all proportion to their size because pus in the closed spaces of the hand destroys tendons and joints. S. aureus is the usual organism; human and animal bites add mouth flora and anaerobes.

| Infection | Site | Key features | Treatment |
|---|---|---|---|
| Paronychia | Nail fold | Red, tender nail fold, pus beside or under the nail | Early: antibiotics and soaks; pus: incise the fold, remove part of the nail if pus lies beneath it |
| Pulp space infection (felon) | Fibrous septa of the fingertip pulp | Severe throbbing pain, tense pulp; risk of osteomyelitis of the distal phalanx | Drain through a lateral or volar incision, avoiding the pinch surface where possible |
| Web space infection | Fat of the web space | Fingers held apart, dorsal swelling | Drain through volar and, if needed, dorsal incisions without cutting the web |
| Flexor tenosynovitis | Flexor tendon sheath | Kanavel signs | Urgent sheath irrigation in theatre plus IV antibiotics |
| Deep palmar space infection | Thenar or midpalmar space | Loss of palmar concavity, marked dorsal oedema | Surgical drainage |

The four **Kanavel signs** of flexor sheath infection are a finger held in slight flexion, fusiform swelling of the whole finger, tenderness along the line of the sheath, and severe pain on passive extension (the most sensitive early sign). A wound over a knuckle after a punch is a human bite until proved otherwise and needs exploration, washout and antibiotics such as amoxicillin–clavulanate. Dorsal swelling of the hand often reflects pus in the palm, because the dorsal skin is lax; examine the palm carefully. Elevate the hand, splint it in the safe position and start early movement once infection is controlled.`,
        },
      ],
    },
    {
      title: `Cellulitis, Erysipelas and Lymphatic Spread`,
      content: `Cellulitis is a spreading bacterial infection of the dermis and subcutaneous fat. It is one of the commonest reasons for surgical admission, and it is also over-diagnosed: many red legs are not infected. The surgeon's main tasks are to confirm the diagnosis, exclude an underlying abscess or necrotising infection, and treat predisposing conditions.`,
      subsections: [
        {
          title: `Cellulitis versus erysipelas`,
          content: `| Feature | Erysipelas | Cellulitis |
|---|---|---|
| Depth | Upper dermis and superficial lymphatics | Deeper dermis and subcutaneous fat |
| Edge | Sharply demarcated, raised | Poorly demarcated, flat |
| Colour | Bright, fiery red | Pink to red |
| Typical organism | Streptococcus pyogenes | Streptococci and S. aureus |
| Common sites | Face and lower leg | Lower leg most often |
| Systemic upset | Often marked, abrupt fever and rigors | Variable |
| First-line drug | Penicillin | Flucloxacillin (or penicillin plus flucloxacillin) |

Predisposing factors include breaks in the skin (tinea pedis between the toes is the commonest and easily missed), lymphoedema (including that of lymphatic filariasis and podoconiosis, both found in Nigeria), venous insufficiency, obesity, diabetes, previous cellulitis and trauma.`,
        },
        {
          title: `Severity grading (Eron classification)`,
          content: `| Class | Description | Usual management |
|---|---|---|
| I | No systemic toxicity, no uncontrolled comorbidity | Oral antibiotics as an outpatient |
| II | Systemically unwell, or well with a comorbidity that may delay recovery | Oral or IV antibiotics; short admission or outpatient IV therapy |
| III | Significant systemic upset (confusion, tachycardia, hypotension) or limb-threatening infection | Admit for IV antibiotics; surgical review |
| IV | Sepsis syndrome or life-threatening infection such as necrotising fasciitis | Emergency surgical assessment and critical care |

This classification, popularised in UK guidance on cellulitis, is useful because it links severity to place of care.`,
        },
        {
          title: `Management and differential diagnosis`,
          content: `Mark the edge of the erythema with a pen and record the time; this lets the next doctor judge progress objectively. Elevate the limb, treat tinea, give analgesia and antibiotics. Redness may spread for the first 24–48 hours even on correct treatment, as toxins already released continue to act, so do not change antibiotics too early in a patient who is systemically improving.

Reconsider the diagnosis when the picture is atypical. The important differential diagnoses of a red, swollen leg are deep vein thrombosis, venous (stasis) eczema, acute lipodermatosclerosis, gout, a ruptured Baker cyst, an underlying abscess, septic arthritis, osteomyelitis and, most importantly, necrotising fasciitis. Bilateral "cellulitis" is almost never infection.

Lymphangitis (red streaks along lymphatics toward tender regional nodes) and acute lymphadenitis are signs of spread from a distal focus, such as a web-space infection of the foot, which must be searched for and drained. A suppurating inguinal or axillary node needs drainage and a search for the primary source; a chronic matted node raises the possibility of tuberculosis.`,
        },
      ],
    },
    {
      title: `Pyomyositis`,
      content: `Pyomyositis is a primary bacterial infection of skeletal muscle, usually with abscess formation, that arises without an obvious penetrating wound. It is classically a tropical disease, which is why it is sometimes called tropical pyomyositis, and it is common enough in Nigeria to be a routine surgical diagnosis. One of the best-known clinical series was published from Nigeria by Chiedozi in 1979.`,
      subsections: [
        {
          title: `Epidemiology and pathogenesis`,
          content: `Pyomyositis affects children and young adults most often, males more than females, and is seen with increasing frequency in people with HIV infection, diabetes and malnutrition. S. aureus is responsible for the large majority of cases. Healthy skeletal muscle is normally resistant to bacterial infection, so a predisposing injury is thought to be needed: blunt trauma or vigorous exercise, nutritional deficiency, and possibly prior viral or parasitic muscle damage have all been proposed. Bacteraemia then seeds the damaged muscle. The large muscles of the thigh (quadriceps), the gluteal muscles, the iliopsoas and the calf are the commonest sites, and multiple abscesses occur in a minority.`,
        },
        {
          title: `Clinical stages`,
          content: `| Stage | Timing | Features | Management |
|---|---|---|---|
| Invasive | First 1–2 weeks | Insidious cramping pain, low fever, woody induration, little tenderness, no pus | Antibiotics may abort it |
| Suppurative | Second to third week | Fever, marked tenderness, swelling; pus on aspiration | Drainage plus antibiotics |
| Late (septic) | Untreated | Sepsis, metastatic abscesses, septic shock, organ failure | Resuscitation, drainage of all collections, critical care |

Most patients in our setting present in the suppurative stage. Because the pus lies deep to the muscle fascia, fluctuation is a late sign and the swelling is often mistaken for a haematoma, deep vein thrombosis, osteomyelitis or a soft tissue sarcoma.`,
        },
        {
          title: `Investigation and treatment`,
          content: `Ultrasound is usually enough to confirm a collection and guide aspiration. MRI is the most sensitive test, particularly in the early stage and for psoas or pelvic muscles, and CT helps with deep pelvic and psoas collections. The white cell count, ESR and CRP are raised; creatine kinase is often normal because the infection is focal. Blood cultures are positive in a minority.

Treatment is drainage of pus, by open incision under anaesthesia (dividing the muscle in the line of its fibres and breaking loculi) or by image-guided catheter drainage, together with an anti-staphylococcal antibiotic such as flucloxacillin or cloxacillin given intravenously at first and continued orally; total courses of 2–6 weeks are reported, commonly about three weeks, guided by clinical and laboratory response. Check for HIV, diabetes and sickle cell disease. Iliopsoas pyomyositis can mimic septic arthritis of the hip or appendicitis, with a flexed hip that is painful to extend (the psoas sign).`,
        },
      ],
    },
    {
      title: `Necrotising Soft Tissue Infection and Gas Gangrene`,
      content: `Necrotising soft tissue infection (NSTI) is a group of rapidly progressive infections that destroy skin, subcutaneous tissue, fascia and sometimes muscle. Necrotising fasciitis has its own library article, so this section focuses on what every junior must know: **suspect it early, and get the patient to theatre**. Delay in surgical debridement is the most consistent modifiable predictor of death.`,
      subsections: [
        {
          title: `Microbiological classification`,
          content: `| Type | Organisms | Typical setting |
|---|---|---|
| Type I (polymicrobial) | Mixed aerobes and anaerobes | Older or diabetic patients; perineum (Fournier gangrene), abdominal wall after surgery, diabetic foot |
| Type II (monomicrobial) | Group A streptococcus, sometimes S. aureus including MRSA | Limbs of otherwise healthy people after minor trauma; may cause toxic shock |
| Type III | Clostridia or marine Vibrio species | Deep contaminated wounds; Vibrio after sea-water exposure |
| Type IV (described by some) | Fungal, such as Candida or mucormycosis | Immunocompromised hosts |

Fournier gangrene is a type I necrotising fasciitis of the perineum, genitalia and perianal region, arising from colorectal, urological or skin sources. Its frequency in Nigerian surgical practice, and its association with diabetes, late presentation and traditional remedies, make it a condition every surgical trainee here will manage.`,
        },
        {
          title: `Pathophysiology and clinical clues`,
          content: `Organisms spread along the fascial planes faster than the overlying skin changes, and thrombosis of the perforating vessels causes ischaemic necrosis of skin from below. This is why the skin may look deceptively normal while the fascia beneath is liquefying.

Early features:
- Pain out of proportion to the visible signs, often the first and most important clue.
- Swelling and induration extending beyond the margin of erythema.
- Tachycardia and fever with a patient who looks more ill than the skin suggests.

Later features:
- Bullae (clear, then haemorrhagic), dusky or violaceous skin, and skin necrosis.
- Anaesthesia of the skin as cutaneous nerves are destroyed.
- Crepitus from gas in the tissues (absent in many cases).
- "Dishwater" thin, grey, foul-smelling discharge, and septic shock.`,
        },
        {
          title: `Investigations and the LRINEC score`,
          content: `The Laboratory Risk Indicator for Necrotising Fasciitis (LRINEC), described by Wong and colleagues in 2004, combines six routine tests.

| Variable | Value | Points |
|---|---|---|
| C-reactive protein (mg/L) | 150 or more | 4 |
| White cell count (× 10⁹/L) | 15–25 | 1 |
| White cell count (× 10⁹/L) | Above 25 | 2 |
| Haemoglobin (g/dL) | 11–13.5 | 1 |
| Haemoglobin (g/dL) | Below 11 | 2 |
| Sodium (mmol/L) | Below 135 | 2 |
| Creatinine (µmol/L) | Above 141 | 2 |
| Glucose (mmol/L) | Above 10 | 1 |

A score of 6 or more raises suspicion and 8 or more is strongly predictive. Later validation studies showed that the score lacks sensitivity, so **a low LRINEC must never be used to exclude necrotising infection** in a patient who looks clinically suspicious. Plain radiographs may show gas; CT is more sensitive for gas and fascial fluid; but imaging must not delay surgery when the clinical suspicion is strong. The definitive diagnostic test is surgical exploration: a small incision down to fascia showing grey, oedematous fascia that separates easily from the overlying tissue on finger dissection (the "finger test"), absent bleeding and dishwater fluid confirms the diagnosis.`,
        },
        {
          title: `Management`,
          content: `1. Resuscitate immediately: oxygen, wide-bore cannulae, crystalloid, blood cultures, lactate and a urinary catheter.
2. Start broad-spectrum intravenous antibiotics that cover streptococci, staphylococci, Gram-negative bacilli and anaerobes, with clindamycin added to suppress toxin production.
3. Take the patient to theatre within hours, not the next day. Excise all necrotic skin, fat, fascia and muscle back to bleeding, healthy tissue; send tissue for culture and histology.
4. Plan a second look within 24 hours and repeat debridement until no further necrosis is found; most patients need several operations.
5. For Fournier gangrene, consider faecal diversion (colostomy) for extensive perianal involvement and urinary diversion (suprapubic catheter) for urethral involvement. The testes have their own blood supply and are usually viable.
6. Provide critical care, glycaemic control, nutrition and analgesia, and adjust antibiotics to cultures.
7. Reconstruct once the wound is clean, with negative pressure therapy, split-skin grafts or flaps.

Intravenous immunoglobulin for streptococcal toxic shock and hyperbaric oxygen are adjuncts with limited or conflicting evidence and are not widely available; neither should delay surgery. Reported mortality varies widely, from about 10% in well-resourced recent series to 30% or more in older and low-resource series, and is higher with delay, older age, diabetes and organ failure.`,
        },
        {
          title: `Clostridial myonecrosis`,
          content: `Clostridia are anaerobic, Gram-positive, spore-forming bacilli found in soil and in the gut. Their spores survive for years and germinate in tissue where oxygen tension is low. Two clostridial infections matter most to the surgeon: gas gangrene (clostridial myonecrosis), described here, and tetanus, which is covered in the next section.

Gas gangrene is caused mostly by Clostridium perfringens, with C. septicum, C. novyi and others. It follows deep, contaminated wounds with devitalised muscle, such as crush injuries, gunshot wounds, open fractures, high amputations in ischaemic limbs, septic abortion and occasionally bowel surgery. C. septicum causes spontaneous (non-traumatic) gas gangrene, classically in patients with colorectal cancer or neutropenia, and its finding should prompt a search for a colonic malignancy.

The key toxin of C. perfringens is the alpha toxin, a phospholipase (lecithinase) that destroys cell membranes, causing myonecrosis, haemolysis, capillary leak and cardiovascular collapse. The incubation period is short, often less than three days and sometimes only hours.`,
        },
        {
          title: `Features and differentiation`,
          content: `The patient develops sudden severe pain in the wound, followed by swelling, tense shiny skin that turns bronze and then purple-black with haemorrhagic bullae, a thin brown sweet- or foul-smelling discharge, and crepitus. Systemically there is tachycardia out of proportion to fever, anxiety or a strange mental clarity, haemolytic jaundice and shock. Gram stain of the exudate shows large Gram-positive rods with few neutrophils, because the toxins destroy leucocytes.

| Feature | Clostridial myonecrosis | Anaerobic cellulitis | Non-clostridial NSTI |
|---|---|---|---|
| Tissue involved | Muscle | Subcutaneous tissue above fascia | Fascia and fat; muscle late |
| Onset | Hours to 3 days | Several days | Days |
| Pain | Severe, early | Mild | Severe, out of proportion |
| Gas | Usually present | Abundant | Variable |
| Toxaemia | Profound | Mild | Marked |
| Muscle at surgery | Pale, non-contractile, does not bleed | Viable | Viable early |`,
        },
        {
          title: `Treatment of gas gangrene`,
          content: `1. Resuscitate and give high-dose benzylpenicillin with clindamycin intravenously.
2. Perform radical excision of all dead muscle without delay; test muscle viability by colour, consistency, contractility on stimulation and capillary bleeding (the "four Cs").
3. Lay the wound open widely; fasciotomy is often needed, and amputation, sometimes guillotine, may be life-saving in an extremity.
4. Return to theatre within 24 hours and repeat as required.
5. Use hyperbaric oxygen as an adjunct only where it is available and does not delay surgery.

Prevention is far more effective than treatment. Thorough early debridement of traumatic wounds, removal of foreign material, avoidance of primary closure of contaminated war or crush wounds, and delayed primary closure are the measures that eliminated most gas gangrene from military surgery.`,
        },
      ],
    },
    {
      title: `Tetanus`,
      content: `Tetanus is an acute, often fatal disease caused by the neurotoxin of Clostridium tetani. It is entirely preventable by vaccination, yet it continues to kill children and adults in Nigeria and other West African countries, and neonatal tetanus remains a public health problem where births take place outside health facilities and the umbilical stump is dressed with contaminated materials. At the time of writing, Nigeria was among the small number of countries not yet validated by WHO as having eliminated maternal and neonatal tetanus; check current WHO status. Surgeons see tetanus after minor wounds, chronic ulcers, injections, circumcision, surgery in unsterile conditions, otitis media and septic abortion.`,
      subsections: [
        {
          title: `Pathogenesis`,
          content: `C. tetani spores enter through a wound, often a trivial one such as a thorn prick or nail puncture, and germinate in anaerobic conditions created by necrotic tissue or a foreign body. The organism stays localised but produces **tetanospasmin**, which travels by retrograde axonal transport from motor nerve endings to the spinal cord and brainstem. There it is taken up by inhibitory interneurons and cleaves synaptobrevin, preventing the release of the inhibitory transmitters glycine and GABA. Motor neurons are released from inhibition, causing rigidity and spasms, and disinhibition of the sympathetic nervous system causes autonomic instability. Once bound, the toxin cannot be neutralised; recovery requires the growth of new nerve terminals and takes several weeks.

The incubation period (wound to first symptom) is usually 3–21 days. The **period of onset** (first symptom to first generalised spasm) is the more useful prognostic sign: a period of onset under 48 hours predicts severe disease. Shorter incubation periods and wounds closer to the head also carry a worse prognosis.`,
        },
        {
          title: `Clinical forms and features`,
          content: `- **Generalised tetanus** is the commonest form. Trismus (lockjaw) from masseter spasm is the most frequent presenting feature, followed by neck stiffness, dysphagia, risus sardonicus, board-like abdominal rigidity and opisthotonus. Reflex spasms are triggered by noise, light, touch or swallowing, and are painful because consciousness is preserved. Laryngeal spasm and spasm of the respiratory muscles cause asphyxia.
- **Localised tetanus** produces rigidity near the wound and may progress to the generalised form.
- **Cephalic tetanus** follows head injury or otitis media and involves the cranial nerves, often the facial nerve.
- **Neonatal tetanus** presents in a baby who sucked and cried normally for the first two days, usually between the third and fourteenth days of life (the WHO surveillance definition allows onset up to the 28th day), with inability to suck, irritability, rigidity and spasms; mortality is very high.

Autonomic dysfunction usually appears in the second week in severe cases, with labile hypertension, tachycardia, arrhythmias, sweating, fever and sudden cardiac arrest. It is now the main cause of death in patients whose airway is secured. The diagnosis is clinical; there is no reliable laboratory test, and failure to isolate the organism from the wound does not exclude tetanus.`,
        },
        {
          title: `Grading of severity (Ablett)`,
          content: `| Grade | Description | Clinical features |
|---|---|---|
| I | Mild | Mild to moderate trismus, general spasticity, no spasms, no respiratory embarrassment, little or no dysphagia |
| II | Moderate | Moderate trismus, well-marked rigidity, mild to moderate short spasms, moderate respiratory embarrassment with respiratory rate above 30, mild dysphagia |
| III | Severe | Severe trismus, generalised spasticity, prolonged reflex spasms, respiratory rate above 40, apnoeic spells, severe dysphagia, tachycardia above 120 |
| IV | Very severe | Grade III with violent autonomic disturbance of the cardiovascular system (severe labile hypertension and tachycardia alternating with hypotension and bradycardia) |

The differential diagnosis includes dental abscess or peritonsillar abscess causing trismus, dystonic reactions to drugs such as metoclopramide or phenothiazines, strychnine poisoning, meningitis, hypocalcaemic tetany and rabies.`,
        },
        {
          title: `Management of established tetanus`,
          content: `1. Admit to a quiet, darkened area of a high-dependency or intensive care unit and minimise stimulation.
2. Secure the airway early in moderate and severe disease. Where prolonged ventilation is likely, early tracheostomy is preferred, because endotracheal tubes provoke spasms and laryngeal spasm can make re-intubation impossible.
3. Neutralise unbound toxin with human tetanus immunoglobulin intramuscularly; doses used range from about 500 IU to 3000–6000 IU, and there is evidence that lower doses are as effective. Intrathecal immunoglobulin has shown benefit in some trials and meta-analyses but is not yet standard everywhere. Equine antitoxin is used where human immunoglobulin is unavailable, after a test dose because of anaphylaxis risk.
4. Eradicate the organism: give metronidazole 500 mg IV 8-hourly for 7–10 days, which most guidelines prefer to benzylpenicillin (penicillin is a GABA-A antagonist in theory, and one trial found metronidazole gave better outcomes; penicillin remains an acceptable alternative). Debride the wound once the patient has been sedated and the immunoglobulin given.
5. Control spasms with benzodiazepines (diazepam in escalating doses), magnesium sulphate, and in severe cases neuromuscular blockade with ventilation.
6. Treat autonomic instability with magnesium sulphate, adequate sedation and short-acting agents; avoid beta-blockers used alone, which have been associated with sudden death.
7. Provide nutrition early (nasogastric or gastrostomy feeding, as the energy needs of spasms are high), thromboprophylaxis, pressure care, bowel care and physiotherapy.
8. Start active immunisation before discharge: recovery from tetanus does not confer immunity, so a full primary course of tetanus toxoid must be given.

Mortality in African series has often been high, particularly where ventilation is not available, and depends heavily on access to intensive care. Even without a ventilator, careful nursing, sedation, magnesium and tracheostomy save many lives.`,
        },
        {
          title: `Tetanus prophylaxis in wound management`,
          content: `A **tetanus-prone wound** is any wound or burn needing surgical intervention that is delayed beyond about 6 hours, a wound with much devitalised tissue, a puncture wound especially with soil or manure contact, a wound containing foreign bodies, a compound fracture, or a wound in a patient with systemic sepsis. A **high-risk** tetanus-prone wound is one heavily contaminated with soil or manure or with extensive devitalised tissue.

The table below follows the dose-and-interval approach used in WHO and US (CDC) guidance.

| Tetanus vaccine history | Clean, minor wound | Tetanus-prone wound |
|---|---|---|
| Three or more doses, last within 5 years | Nothing needed | Nothing needed |
| Three or more doses, last 5–10 years ago | Nothing needed | Booster vaccine |
| Three or more doses, last over 10 years ago | Booster vaccine | Booster vaccine |
| Fewer than three doses, or unknown | Vaccine, then complete the course | Vaccine and immunoglobulin, then complete the course |

UK guidance (the Green Book) counts doses rather than years and also advises immunoglobulin for **high-risk** tetanus-prone wounds even in some immunised patients; patients with HIV or other immunosuppression should receive immunoglobulin for any tetanus-prone wound whatever their vaccine history. The usual prophylactic dose of human tetanus immunoglobulin is 250 IU intramuscularly, increased to 500 IU for heavily contaminated wounds, burns or wounds more than 24 hours old. Give the vaccine and the immunoglobulin with separate syringes at different sites. Because guidance differs, follow the national or local protocol. In Nigeria, many adults cannot document their immunisation status and should be treated as unimmunised. **Debridement is the most important part of prophylaxis**: immunoglobulin cannot protect against a wound full of necrotic tissue and soil.`,
        },
      ],
    },
    {
      title: `Sepsis and Septic Shock in the Surgical Patient`,
      content: `Most surgical infections kill through sepsis. Sepsis is a medical emergency in the same way as a myocardial infarction: delays of even an hour in antibiotics and resuscitation worsen survival in septic shock. The surgeon's distinctive contribution is finding and controlling the source.`,
      subsections: [
        {
          title: `Sepsis-3 definitions and screening`,
          content: `The Third International Consensus Definitions (Sepsis-3, 2016) define sepsis as life-threatening organ dysfunction caused by a dysregulated host response to infection, identified clinically by an acute rise of 2 or more points in the SOFA (Sequential Organ Failure Assessment) score. Septic shock is sepsis with circulatory and metabolic abnormalities profound enough to increase mortality substantially: vasopressors needed to keep the mean arterial pressure at 65 mmHg or more, and serum lactate above 2 mmol/L, despite adequate fluid resuscitation.

The quick SOFA (qSOFA) uses three bedside signs: respiratory rate of 22/min or more, altered mentation, and systolic blood pressure of 100 mmHg or less. Two or more identify a patient outside intensive care at higher risk of death. The 2021 Surviving Sepsis Campaign guidance recommends against using qSOFA alone as a screening tool because it is insensitive; early warning scores such as NEWS2 and clinical judgement are preferred.`,
        },
        {
          title: `The first hour`,
          content: `1. Recognise the patient and call for senior help.
2. Give high-flow oxygen if hypoxaemic and assess the airway, breathing and circulation.
3. Take blood cultures (and cultures of any accessible source) before antibiotics, without delaying them.
4. Measure lactate and repeat it if it is raised.
5. Give broad-spectrum intravenous antibiotics within one hour for probable septic shock or sepsis with high likelihood of infection.
6. For hypotension or lactate of 4 mmol/L or more, give crystalloid, typically 30 mL/kg within the first 3 hours, reassessing after each bolus for response and for fluid overload.
7. Start a vasopressor (noradrenaline first-line) if the mean arterial pressure stays below 65 mmHg; it may be started peripherally while central access is obtained.
8. Insert a urinary catheter and monitor hourly urine output, aiming for at least 0.5 mL/kg/hour.
9. Identify the source by examination and imaging, and plan its control.

Balanced crystalloids such as Ringer lactate (Hartmann solution) are preferred to large volumes of normal saline. In children and in malnourished patients, fluid boluses must be given with particular caution.`,
        },
        {
          title: `Finding the source after surgery`,
          content: `A useful way to think about postoperative fever is by timing.

| Timing after surgery | Common causes |
|---|---|
| First 48 hours | Physiological response to surgery, atelectasis, transfusion reaction, early streptococcal or clostridial wound infection, missed injury |
| Days 3–5 | Pneumonia, urinary infection, cannula phlebitis, early anastomotic leak |
| Days 5–10 | Wound infection, anastomotic leak, intra-abdominal abscess, deep vein thrombosis |
| After 10 days | Deep collections, prosthetic infection, drug fever, Clostridioides difficile colitis |

Remember the non-surgical causes common in Nigeria: malaria can coexist with surgical sepsis and should be tested for rather than assumed, and attributing every postoperative fever to malaria is a classic and dangerous error.`,
        },
      ],
    },
    {
      title: `Visceral Infections Seen by the General Surgeon`,
      content: `Several infections that begin as medical illnesses come to the surgeon when they cause perforation, abscess or obstruction. This section covers typhoid perforation, liver abscess and postoperative intra-abdominal abscess. Peritonitis in general and abdominal tuberculosis are covered in their own library articles.`,
      subsections: [
        {
          title: `Typhoid ileal perforation`,
          content: `Enteric fever, caused by Salmonella enterica serovar Typhi (and less commonly Paratyphi), remains endemic in Nigeria. The organism invades the Peyer patches of the terminal ileum, which become hyperplastic, ulcerate and may perforate, usually on the antimesenteric border within about 60 cm of the ileocaecal valve, most often in the second or third week of illness. Perforation is far more common in low-income countries than in industrialised ones, and it carries significant mortality and morbidity in West African series, with very high rates of wound infection.

Clinical picture: a patient, often a child or young adult, with a history of fever and abdominal discomfort for one to several weeks (frequently already treated for "malaria and typhoid") develops sudden worsening abdominal pain and generalised peritonitis. Signs may be blunted in a very toxic patient. The Widal test is unreliable and should not be used to make or exclude the diagnosis; the diagnosis of perforation is clinical, supported by free gas on an erect chest radiograph (absent in a proportion of cases) or ultrasound showing free fluid.

Management:
1. Resuscitate with crystalloid, correct electrolytes (hypokalaemia is common), insert a nasogastric tube and urinary catheter.
2. Give intravenous antibiotics covering Salmonella, Gram-negatives and anaerobes; ceftriaxone with metronidazole is widely used because resistance of S. Typhi to older agents and to fluoroquinolones is common. Extensively drug-resistant strains (reported mainly from South Asia) need a carbapenem or azithromycin, guided by culture.
3. Perform laparotomy as soon as resuscitation allows. Freshen the edges of the perforation and close it transversely in one or two layers (practice varies), or perform segmental resection with anastomosis (or ileostomy in a very sick patient) for multiple perforations or a friable bowel.
4. Inspect the whole terminal ileum for impending perforations, wash out the peritoneal cavity thoroughly with warm saline.
5. Consider leaving the skin open for delayed primary closure, because wound infection is very common.

Complications include wound infection and dehiscence, residual intra-abdominal abscess, enterocutaneous fistula and re-perforation. Prevention depends on safe water, sanitation and typhoid conjugate vaccines.`,
        },
        {
          title: `Amoebic and pyogenic liver abscess`,
          content: `| Feature | Amoebic liver abscess | Pyogenic liver abscess |
|---|---|---|
| Cause | Entamoeba histolytica from the colon via the portal vein | Bacteria from biliary tract, portal pyaemia (appendicitis, diverticulitis), bacteraemia, trauma |
| Typical organisms | Amoebic trophozoites | E. coli, Klebsiella pneumoniae, streptococci, anaerobes |
| Patient | Young adult male, endemic area | Older patient, diabetes, biliary disease |
| Number | Usually single, right lobe | Often multiple |
| Content | "Anchovy sauce" pus, usually sterile on culture | Foul pus, culture-positive |
| Diagnosis | Ultrasound or CT plus amoebic serology | Ultrasound or CT plus blood and pus cultures |
| Main treatment | Metronidazole, then a luminal agent | Drainage plus antibiotics |

Amoebic liver abscess presents with fever, right upper quadrant pain, tender hepatomegaly and intercostal tenderness; diarrhoea is often absent. Treatment is metronidazole 750 mg orally three times daily for 7–10 days, followed by a luminal amoebicide (such as diloxanide furoate or paromomycin) to clear intestinal cysts. Most respond within 72 hours. Aspiration, ultrasound-guided, is indicated when there is no response to medical treatment after 3–5 days, when the diagnosis is uncertain, for large abscesses at risk of rupture, and for left lobe abscesses, which can rupture into the pericardium. Rupture into the peritoneum, pleura or pericardium is a surgical emergency.

Pyogenic liver abscess needs percutaneous drainage (aspiration or catheter) of collections over a few centimetres, prolonged antibiotics (often 4–6 weeks in total), and treatment of the source, such as biliary obstruction. Surgical drainage is reserved for failed percutaneous treatment, multiloculated abscesses or rupture.`,
        },
        {
          title: `Postoperative intra-abdominal abscess`,
          content: `Collections form in the dependent spaces of the peritoneal cavity: the pelvis, the right and left subphrenic spaces, the subhepatic space (Morison pouch), the paracolic gutters and between bowel loops. They typically present 5–10 days after surgery for peritonitis or after anastomotic leak, with swinging fever, prolonged ileus, localised tenderness, diarrhoea or tenesmus (pelvic abscess), shoulder-tip pain, hiccups or pleural effusion (subphrenic abscess), and a persistently raised white cell count or CRP.

Ultrasound is useful for subphrenic, subhepatic and pelvic collections; contrast-enhanced CT is the most accurate test. Image-guided percutaneous drainage plus antibiotics is first-line treatment for accessible, unilocular collections. A pelvic abscess may drain spontaneously or be drained through the rectum or vagina. Laparotomy or laparoscopy is needed for multiple or interloop collections, failure of percutaneous drainage, or an uncontrolled leak. Where CT and interventional radiology are not available, as in many Nigerian hospitals at night, the clinical course and ultrasound must guide a timely decision to re-operate.`,
        },
      ],
    },
    {
      title: `Bone and Joint Infection`,
      content: `Acute haematogenous osteomyelitis and septic arthritis are surgical emergencies of childhood that are common in West Africa and often present late with chronic osteomyelitis, pathological fractures or destroyed joints. A general surgical trainee must recognise them and initiate management even if orthopaedic colleagues complete it.`,
      subsections: [
        {
          title: `Acute haematogenous osteomyelitis`,
          content: `In children, bacteraemia seeds the metaphysis of long bones, where slow flow in the sinusoidal loops of the metaphyseal vessels favours bacterial lodgement. The femur and tibia are most often involved. S. aureus is the commonest organism; in sickle cell disease, Salmonella species are especially frequent, and in Nigeria sickle cell disease is common enough that every child with osteomyelitis should have a haemoglobin genotype test. Pus raises the intraosseous pressure, strips the periosteum and devascularises the cortex, producing a sequestrum (dead bone) surrounded by an involucrum (new periosteal bone).

The child presents with fever, refusal to bear weight or use the limb (pseudoparalysis), and exquisite metaphyseal tenderness. Plain radiographs are normal for the first 10–14 days, so a normal film does not exclude the diagnosis; ultrasound may show a subperiosteal collection, and MRI is the most sensitive test. Blood cultures, white cell count, ESR and CRP support the diagnosis.

Treatment is high-dose intravenous anti-staphylococcal antibiotics (with cover for Salmonella in sickle cell disease, for example a third-generation cephalosporin), switched to oral treatment once the child improves, and surgical drainage (drilling or windowing of the cortex) if there is a subperiosteal abscess or no response within 48–72 hours. Chronic osteomyelitis requires sequestrectomy once an adequate involucrum has formed, plus soft tissue cover.`,
        },
        {
          title: `Septic arthritis`,
          content: `Septic arthritis is a destructive infection of a joint that can ruin articular cartilage within days, and in infants can destroy the femoral head. The hip and knee are commonly affected. A hot, swollen joint held in the position of maximal capsular volume (the hip in flexion, abduction and external rotation), with severe pain on any movement, is septic until proved otherwise.

Kocher criteria help distinguish septic arthritis of the hip from transient synovitis in children: inability to bear weight, temperature above 38.5 °C, ESR above 40 mm/hour and white cell count above 12 × 10⁹/L. The probability of septic arthritis rises steeply as more criteria are present, and CRP above 20 mg/L has been added by later work. Diagnosis is confirmed by joint aspiration (turbid fluid, a white cell count typically above 50 × 10⁹/L with neutrophil predominance, organisms on Gram stain); send fluid for culture before antibiotics where this causes no delay. Treatment is urgent washout (arthrotomy or arthroscopic lavage) plus intravenous antibiotics.`,
        },
      ],
    },
    {
      title: `Chronic and Tropical Infections`,
      content: `Some infections present to the surgeon as chronic swellings, sinuses or ulcers and are easily mistaken for malignancy or simple pyogenic infection. Pus or tissue for culture and histology is the key to diagnosis, and treatment is usually prolonged and largely medical, with surgery for debridement, drainage or reconstruction. Tuberculosis, the most important chronic infection of all, is covered in its own library articles.`,
      subsections: [
        {
          title: `Actinomycosis`,
          content: `Actinomyces israelii and related species are anaerobic Gram-positive branching bacteria that live in the mouth, gut and female genital tract. They cause chronic suppurative infection that crosses tissue planes, forms multiple sinuses and discharges pus containing yellow "sulphur granules" (colonies of the organism). Forms include cervicofacial (the commonest, after dental infection or extraction; a woody, "lumpy jaw" swelling of the mandibular area), thoracic, abdominal (often ileocaecal after appendicectomy or bowel perforation, mimicking carcinoma or Crohn disease) and pelvic (associated with long-standing intrauterine devices). Treatment is prolonged high-dose penicillin, typically for many weeks to months, with surgical drainage or excision for abscesses and sinuses.`,
        },
        {
          title: `Mycetoma`,
          content: `Mycetoma ("Madura foot") is a chronic granulomatous infection of the subcutaneous tissue, spreading to fascia, muscle and bone, caused by inoculation of organisms from soil through minor trauma, typically to the foot of a barefoot farm worker. It occurs across the "mycetoma belt" that includes the northern parts of Nigeria. The diagnostic triad is a painless subcutaneous swelling, multiple discharging sinuses and grains in the discharge.

| Feature | Actinomycetoma | Eumycetoma |
|---|---|---|
| Cause | Aerobic actinomycetes (Nocardia, Actinomadura, Streptomyces) | True fungi (Madurella mycetomatis commonest) |
| Grains | Often yellow, white or red, small | Usually black, larger |
| Progression | Faster, more inflammatory, bone involvement earlier | Slower, better encapsulated |
| Treatment | Antibiotic combinations for months (for example co-trimoxazole with amikacin) | Antifungals (itraconazole) combined with surgical excision |

Inadequate local excision of eumycetoma leads to recurrence; extensive disease with bone destruction may ultimately require amputation. Biopsy should be deep, as superficial specimens miss the grains.`,
        },
        {
          title: `Buruli ulcer`,
          content: `Buruli ulcer is caused by Mycobacterium ulcerans, which produces mycolactone, a toxin that causes painless necrosis of subcutaneous fat and suppresses the local immune response. It is endemic in parts of West Africa including Nigeria, and it affects children most commonly, often near wetlands. It begins as a painless nodule, plaque or oedematous swelling and progresses to a large ulcer with characteristically deeply undermined edges and a necrotic, cotton-wool base. Pain and fever are typically absent, which delays presentation.

Diagnosis is by PCR of swabs or fine-needle aspirates from the undermined edge, with Ziehl–Neelsen staining as a simpler bedside test. WHO recommends combination antibiotics, rifampicin with clarithromycin given for 8 weeks, as first-line treatment. Surgery is now used for debridement of necrotic tissue, skin grafting of large defects and release of contractures, rather than wide excision as the primary treatment. Physiotherapy to prevent contractures is essential.`,
        },
      ],
    },
    {
      title: `Blood-Borne Viruses and the Surgical Team`,
      content: `Surgeons are exposed to blood and body fluids every day, and the surgical patient population in Nigeria has a meaningful prevalence of HIV, hepatitis B and hepatitis C. The 2018 Nigeria HIV/AIDS Indicator and Impact Survey (NAIIS) reported an HIV prevalence of about 1.4% among adults aged 15–49 years and, in the same survey, a hepatitis B surface antigen prevalence of about 8% and hepatitis C antibody prevalence of about 1%. Hospital-based studies of surgical patients in Nigeria often report higher figures. Hepatitis B is therefore the greatest occupational infection risk to the Nigerian surgical team, and it is preventable by vaccination.`,
      subsections: [
        {
          title: `Risk of transmission`,
          content: `| Virus | Approximate risk after a needlestick from an infected source | Prevention |
|---|---|---|
| Hepatitis B (non-immune recipient) | About 1–6% if the source is HBeAg negative; about 22–31% if HBeAg positive | Vaccination with documented response; immunoglobulin for non-immune staff after exposure |
| Hepatitis C | Below 2% (older figures about 1.8%; more recent estimates lower, around 0.2–0.5%) | No vaccine and no PEP; follow-up testing and early direct-acting antiviral treatment |
| HIV | About 0.3% after percutaneous exposure; about 0.09% after mucous membrane exposure | Post-exposure prophylaxis with antiretrovirals |

Risk increases with deep injury, visible blood on the device, a hollow-bore needle that was in a vein or artery, and a high viral load in the source.`,
        },
        {
          title: `Standard precautions and theatre practice`,
          content: `- Treat all blood and body fluids as potentially infectious; universal testing of patients is not a substitute for universal precautions.
- Use double gloving for procedures with high exposure risk; it reduces inner-glove perforation.
- Use a neutral zone or kidney dish to pass sharp instruments rather than hand-to-hand.
- Never re-sheath needles; dispose of sharps at the point of use.
- Use blunt-tipped needles for fascial closure where available, and instruments rather than fingers to hold tissue being sutured.
- Wear eye protection for any procedure that may splash.
- Ensure every member of the surgical team is vaccinated against hepatitis B and knows their antibody status.`,
        },
        {
          title: `After an exposure`,
          content: `1. Wash the wound freely with soap and running water; encourage bleeding but do not scrub or suck; irrigate splashes to eyes or mouth with water.
2. Report immediately to the designated officer and document the incident.
3. Assess the risk: type of exposure, source HIV, HBsAg and HCV status (with consent), and the recipient's hepatitis B immunity.
4. Start HIV post-exposure prophylaxis as soon as possible, ideally within 2 hours and no later than 72 hours. Current WHO guidance recommends a dolutegravir-based regimen with tenofovir and lamivudine (or emtricitabine) for 28 days.
5. Give hepatitis B vaccine and, for non-immune staff exposed to an HBsAg-positive (or unknown high-risk) source, hepatitis B immunoglobulin, ideally within 24 hours and preferably no later than 7 days. A worker with a documented anti-HBs level of at least 10 mIU/mL after vaccination needs no further treatment.
6. Arrange baseline and follow-up testing for HIV, HBV and HCV, and counselling.

A surgeon who is HIV, HBV or HCV positive is not automatically barred from practice; national and professional guidance on exposure-prone procedures should be followed, and confidential occupational health advice sought.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `The same infection behaves differently in different hosts, and the right management depends on what is available. A sensible surgeon adapts the ideal to the setting without abandoning its principles.`,
      subsections: [
        {
          title: `Special groups`,
          content: `| Group | Particular concerns |
|---|---|
| Children | Rapid dehydration; fluid boluses with caution; osteomyelitis and septic arthritis; neonatal tetanus; pyomyositis; general anaesthesia usually needed for drainage |
| Elderly | Blunted fever and leucocytosis; confusion as the first sign; more Gram-negative and polymicrobial infection; drug interactions and renal impairment |
| Pregnancy | Avoid tetracyclines, fluoroquinolones and aminoglycosides where alternatives exist; puerperal sepsis and septic abortion (group A streptococcus, clostridia); tetanus toxoid protects mother and newborn |
| Diabetes | Carbuncles, NSTI, Fournier gangrene, diabetic foot sepsis; tight glucose control aids healing |
| HIV infection | Pyomyositis, atypical and multiple abscesses, tuberculosis; wound healing is usually satisfactory when CD4 counts are preserved |
| Sickle cell disease | Salmonella osteomyelitis; functional asplenia raises risk of encapsulated organisms |
| Malnutrition | Poor healing, absent inflammatory signs, high mortality; nutritional rehabilitation is part of treatment |`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Many of the patients described in this lecture present late, after self-medication with antibiotics bought without prescription, local incision or herbal applications. Investigations may be limited, imaging unavailable after hours, and the patient may be paying for every drug. The principles that keep patients safe in these conditions are simple:

- Clinical diagnosis comes first. A careful history and examination, repeated at intervals, catches most deteriorating infections.
- Bedside tools are powerful: a needle aspiration, a Gram stain, a marked edge of erythema, a urine dipstick and a portable ultrasound.
- Source control does not need high technology. Incision and drainage, debridement and washout can be done in any functioning theatre.
- Choose affordable, effective antibiotics, dose them properly and stop them on time. Wasting money on long courses of broad-spectrum drugs for colonised wounds leaves nothing for the next septic patient.
- Delayed primary closure of contaminated and dirty wounds prevents much wound sepsis in emergency laparotomy and trauma.
- Every tetanus-prone wound is an opportunity to prevent tetanus with debridement, vaccine and, where indicated, immunoglobulin.`,
        },
        {
          title: `Antimicrobial stewardship`,
          content: `Antimicrobial resistance is one of the major global health threats, and the burden is heaviest in sub-Saharan Africa. Surgical units drive much hospital antibiotic use through prolonged prophylaxis and unfocused treatment. Every surgeon can contribute:

1. Give prophylaxis as a single intravenous dose before incision (WHO advises within 120 minutes, allowing for the drug's half-life; for cefazolin most units aim for the hour before incision), redose only if the operation is prolonged or blood loss is heavy, and do not continue it after the operation (WHO recommendation).
2. Take specimens before treatment so that therapy can be narrowed.
3. Review every antibiotic prescription at 48–72 hours: stop, switch to oral, narrow or continue with a stop date.
4. Use the shortest effective course once the source is controlled.
5. Know your local antibiogram and the WHO AWaRe categories (Access, Watch, Reserve), using Access antibiotics first where appropriate.
6. Practise hand hygiene between every patient; it remains the cheapest and most effective infection control measure.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Source control (drainage, debridement, device removal and control of contamination) is the definitive treatment of most surgical infections; antibiotics cannot sterilise undrained pus or dead tissue.`,
    `Risk of infection depends on the dose of organisms, their virulence and host resistance; dead tissue, haematoma and foreign bodies greatly reduce the dose needed to cause infection.`,
    `S. aureus causes most abscesses, carbuncles and pyomyositis; beta-haemolytic streptococci cause most erysipelas and much cellulitis; intra-abdominal infections are polymicrobial.`,
    `Fluctuation is a late sign in deep abscesses; ultrasound or needle aspiration confirms pus, and incision and drainage must be generous enough to drain all loculi.`,
    `Pain out of proportion to visible signs is the cardinal early clue to necrotising soft tissue infection, and a low LRINEC score must never be used to exclude it.`,
    `Necrotising fasciitis and gas gangrene need urgent radical debridement with planned second-look surgery; delay in surgery is the main modifiable cause of death.`,
    `Tetanus is a clinical diagnosis; trismus is the commonest first feature and a period of onset under 48 hours indicates severe disease.`,
    `Tetanus treatment rests on airway control, immunoglobulin, metronidazole, wound debridement, spasm control with benzodiazepines and magnesium, and active immunisation before discharge.`,
    `Sepsis is organ dysfunction from a dysregulated response to infection; septic shock needs vasopressors for MAP 65 mmHg or more with lactate above 2 mmol/L despite fluids.`,
    `Typhoid ileal perforation needs resuscitation, ceftriaxone with metronidazole and early laparotomy; the Widal test is not a reliable basis for diagnosis.`,
    `Amoebic liver abscess is treated with metronidazole followed by a luminal agent; aspiration is reserved for failure to respond, diagnostic doubt, large or left lobe abscesses.`,
    `Hepatitis B is the greatest occupational infection risk to the Nigerian surgical team; vaccination, standard precautions and prompt post-exposure prophylaxis prevent most transmission.`,
  ],

  examTips: [
    `In any question about an abscess, the answer is almost always drainage; antibiotics alone are the classic distractor.`,
    `Know the CDC SSI classification (superficial incisional, deep incisional, organ or space) and the four wound contamination classes with an example of each; they are favourite short-answer questions.`,
    `For tetanus, examiners expect pathogenesis (tetanospasmin blocks glycine and GABA release), the difference between incubation period and period of onset, Ablett grading and the full management plan including immunisation on recovery.`,
    `When asked about necrotising fasciitis, state that diagnosis is clinical and confirmed at surgery, describe the finger test, and give the LRINEC components with the warning about its low sensitivity.`,
    `Use Sepsis-3 language in the Part I examination: organ dysfunction, SOFA, qSOFA and the septic shock definition, then describe the first-hour bundle in order.`,
    `In tropical surgery questions, remember the Nigerian specifics: pyomyositis, typhoid perforation, mycetoma, Buruli ulcer, Salmonella osteomyelitis in sickle cell disease and neonatal tetanus.`,
    `Tables comparing erysipelas with cellulitis, amoebic with pyogenic liver abscess, and actinomycetoma with eumycetoma score well and are quick to draw in a written paper.`,
  ],

  clinicalPearls: [
    `A carbuncle or recurrent boils in an adult is diabetes until proved otherwise; check the blood glucose before you reach for the scalpel.`,
    `Mark the edge of cellulitis with a pen and the time; the next doctor can then judge progress rather than guess.`,
    `If the patient looks sicker than the skin, think necrotising infection; if pain needs opioids and the skin looks only pink, explore.`,
    `Tachycardia out of proportion to fever after a contaminated wound should make you look under the dressing for gas gangrene.`,
    `Most patients with pyomyositis are first diagnosed with "DVT", "haematoma" or "sarcoma"; a needle in the swelling settles it.`,
    `In tetanus, every injection, noise or careless examination can trigger a spasm that closes the larynx; plan procedures under sedation and keep the ward quiet.`,
    `A postoperative fever is not malaria until you have examined the wound, chest, cannula sites, calves and abdomen and tested for malaria.`,
    `Leaving the skin open after laparotomy for typhoid perforation or faecal peritonitis costs a few days of dressings and saves many wound infections.`,
  ],

  commonMistakes: [
    `Treating an abscess with repeated courses of antibiotics instead of draining it, or making an incision too small to drain all loculi.`,
    `Waiting for fluctuation before draining a deep abscess of the breast, buttock or thigh, when ultrasound or aspiration would confirm pus days earlier.`,
    `Using a normal LRINEC score, normal X-ray or absence of crepitus to exclude necrotising fasciitis, and delaying theatre until the next day.`,
    `Performing a timid debridement of necrotising infection and failing to plan a second look within 24 hours.`,
    `Giving tetanus toxoid alone to an unimmunised patient with a dirty wound, omitting immunoglobulin and, worse, omitting debridement.`,
    `Discharging a patient who has recovered from tetanus without starting a primary immunisation course, on the false belief that the disease confers immunity.`,
    `Relying on the Widal test to diagnose typhoid perforation, or delaying laparotomy because free gas is absent on the chest radiograph.`,
    `Continuing prophylactic antibiotics for days after a clean operation, or treating a positive wound swab from a healing wound.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on surgical infection and tropical infections.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022. Chapter on surgical infections and antibiotic use.`,
    `Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill Education; 2019. Chapter on surgical infections.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47:1181–1247.`,
    `Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535–1541.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10–e52.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection (STOP-IT). N Engl J Med. 2015;372:1996–2005.`,
    `World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.`,
    `Yen LM, Thwaites CL. Tetanus. Lancet. 2019;393:1657–1668.`,
    `Thwaites CL, Yen LM, Loan HT, et al. Magnesium sulphate for treatment of severe tetanus: a randomised controlled trial. Lancet. 2006;368:1436–1443.`,
    `World Health Organization. Guidelines for HIV post-exposure prophylaxis. Geneva: WHO; 2024.`,
    `World Health Organization. Tetanus vaccines: WHO position paper, February 2017. Wkly Epidemiol Rec. 2017;92(6):53–76.`,
    `Chiedozi LC. Pyomyositis: review of 205 cases in 112 patients. Am J Surg. 1979;137:255–259.`,
    `World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 54-year-old trader with no known illness presents with a 6-day painful swelling on the nape of the neck. There is a 6 cm indurated, red mass with several discharging openings and central slough. Temperature is 38.2 °C. Which investigation is most important before definitive treatment?`,
      options: [
        `Ultrasound of the neck`,
        `Plain radiograph of the cervical spine`,
        `Random blood glucose`,
        `Erythrocyte sedimentation rate`,
        `Swab for acid-fast bacilli`,
      ],
      correctAnswer: 2,
      explanation: `This is a carbuncle: confluent staphylococcal follicular abscesses with multiple openings and subcutaneous necrosis, classically on the nape of the neck. Carbuncles are strongly associated with diabetes mellitus, which is often undiagnosed and which, if uncontrolled, impairs healing and favours spreading infection. A blood glucose is therefore essential. Ultrasound adds little because the diagnosis and extent are clinically obvious. Spinal radiographs and ESR do not change management, and acid-fast staining is relevant to cold chronic abscesses, not this acute pyogenic lesion.`,
    },
    {
      id: 'q2',
      question: `A 28-year-old woman, three weeks post partum and breastfeeding, has a painful, red, swollen upper outer quadrant of the left breast for five days despite oral flucloxacillin. There is no fluctuation. Ultrasound shows a 3 cm unilocular hypoechoic collection. What is the most appropriate management?`,
      options: [
        `Ultrasound-guided needle aspiration, continue antibiotics, and continue breastfeeding or expressing`,
        `Formal incision and drainage under general anaesthesia with packing`,
        `Change to intravenous ceftriaxone and stop breastfeeding from that side`,
        `Suppress lactation with bromocriptine and observe`,
        `Core needle biopsy to exclude inflammatory carcinoma before any treatment`,
      ],
      correctAnswer: 0,
      explanation: `A lactational breast abscess of this size is best treated by ultrasound-guided aspiration, repeated if necessary, with continued anti-staphylococcal antibiotics. Continuing to breastfeed or express prevents milk stasis, which worsens infection. Open incision is reserved for large collections, thinned or necrotic skin or failed aspiration, and gives a worse cosmetic result. Changing antibiotics without draining pus fails because antibiotics cannot penetrate the abscess. Suppressing lactation is unnecessary. Biopsy matters for non-lactational or atypical lesions, but should not delay drainage here.`,
    },
    {
      id: 'q3',
      question: `A 15-year-old boy presents with 12 days of pain and swelling of the right thigh, now with fever of 39 °C. He recalls a football injury two weeks ago. The anterior thigh is tense, warm and very tender over the muscle belly without fluctuation; there is no bony tenderness at the distal femoral metaphysis. Knee and hip movements are preserved. Plain radiograph of the femur is normal. What is the most likely diagnosis?`,
      options: [
        `Acute haematogenous osteomyelitis of the femur`,
        `Deep vein thrombosis of the femoral vein`,
        `Organising haematoma of the quadriceps`,
        `Pyomyositis of the quadriceps`,
        `Soft tissue sarcoma of the thigh`,
      ],
      correctAnswer: 3,
      explanation: `A teenager in the tropics with minor blunt trauma, then a tense, tender, febrile swelling of a large muscle without fluctuation in the second to third week is typical of suppurative-stage pyomyositis, usually due to S. aureus. Ultrasound and aspiration would confirm pus. Osteomyelitis is less likely because it typically causes point metaphyseal tenderness, and the swelling here is diffuse within muscle. Haematoma does not cause high fever. DVT and sarcoma are the classic misdiagnoses: DVT is rare at this age and sarcoma does not present acutely with fever.`,
    },
    {
      id: 'q4',
      question: `A 60-year-old man with diabetes has had pain in the left leg for 24 hours after a minor abrasion. The skin shows only mild pink erythema, but he needs intravenous morphine, pulse is 124/min and blood pressure 92/58 mmHg. LRINEC score is 4. What is the most appropriate next step?`,
      options: [
        `Admit for intravenous flucloxacillin, elevation and review in 24 hours`,
        `Resuscitate, start broad-spectrum antibiotics with clindamycin and perform urgent surgical exploration`,
        `Request MRI of the leg and decide on surgery after the result`,
        `Repeat the LRINEC score in 12 hours before deciding on surgery`,
        `Arrange duplex ultrasound to exclude deep vein thrombosis first`,
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion to the skin signs, with tachycardia and hypotension, in a diabetic patient is necrotising soft tissue infection until proved otherwise. The diagnosis is confirmed at surgical exploration, which must happen urgently with resuscitation and broad-spectrum antibiotics including clindamycin. The LRINEC score has poor sensitivity and a low score must not reassure. Waiting for MRI or a repeat score delays the single intervention that reduces mortality. Treating as simple cellulitis is the commonest fatal error, and a duplex scan does not explain shock.`,
    },
    {
      id: 'q5',
      question: `During debridement of a crushed thigh wound sustained four days earlier, the surgeon must decide which muscle to excise. Which finding best indicates that the muscle is viable?`,
      options: [
        `Dark red colour with a soft consistency`,
        `Pale colour that becomes pink after warm saline packs`,
        `Absence of gas bubbles on palpation`,
        `Normal appearance of the overlying fascia`,
        `Contraction when pinched and brisk bleeding when cut`,
      ],
      correctAnswer: 4,
      explanation: `Muscle viability at debridement is judged by the four Cs: colour, consistency, contractility and capacity to bleed. Of these, contraction when pinched or stimulated and bleeding when cut are the most reliable, because colour can be misleading when muscle is bruised or stained with blood. Dark, soft muscle is usually dead. Absence of gas does not exclude myonecrosis, as gas is a late or variable sign. Fascia may look normal over necrotic muscle in clostridial infection, so it cannot be used to judge the muscle beneath.`,
    },
    {
      id: 'q6',
      question: `A 35-year-old farmer stepped on a nail 9 days ago. He now has difficulty opening his mouth and neck stiffness, and 30 hours later develops his first generalised spasm. He is fully conscious. Which feature best predicts that his illness will be severe?`,
      options: [
        `The site of the wound on the foot`,
        `The interval of 30 hours between the first symptom and the first spasm`,
        `The incubation period of 9 days`,
        `The presence of trismus as the first symptom`,
        `Preserved consciousness during spasms`,
      ],
      correctAnswer: 1,
      explanation: `The period of onset, the interval between the first symptom and the first generalised spasm, is the most useful prognostic indicator in tetanus; less than 48 hours predicts severe disease. An incubation period of 9 days is typical and less discriminating than the period of onset. A distal wound on the foot carries a better prognosis than a head or neck wound. Trismus is the commonest first symptom in all grades and does not indicate severity, and consciousness is preserved in all forms of tetanus.`,
    },
    {
      id: 'q7',
      question: `A 42-year-old man with generalised tetanus has frequent spasms and is ventilated through a tracheostomy. On the ninth day he develops labile blood pressure from 210/120 to 80/50 mmHg, tachycardia and profuse sweating. Which agent is most appropriate to control this complication?`,
      options: [
        `Intravenous propranolol alone`,
        `Additional human tetanus immunoglobulin`,
        `Intravenous benzylpenicillin`,
        `Intravenous magnesium sulphate`,
        `Intravenous hydralazine boluses`,
      ],
      correctAnswer: 3,
      explanation: `He has autonomic instability, the commonest cause of death in ventilated tetanus patients, typically appearing in the second week. Magnesium sulphate reduces catecholamine release and spasms and is widely used for autonomic control alongside deep sedation. Beta-blockers used alone have been associated with hypotension and sudden death. Further immunoglobulin cannot reverse toxin already bound to neurons. Benzylpenicillin only eradicates the organism, for which metronidazole is preferred, and has no effect on autonomic instability. Hydralazine boluses risk precipitous hypotension in a patient whose pressure swings widely.`,
    },
    {
      id: 'q8',
      question: `A 25-year-old motorcyclist has a deep laceration of the leg contaminated with soil, sustained 10 hours ago. He cannot remember ever being vaccinated against tetanus. After thorough debridement, which additional tetanus prophylaxis is most appropriate?`,
      options: [
        `Tetanus-containing vaccine and human tetanus immunoglobulin at separate sites, then complete the vaccine course`,
        `Tetanus-containing vaccine only, then complete the course`,
        `Human tetanus immunoglobulin only`,
        `Oral metronidazole for 7 days without vaccine`,
        `No prophylaxis because the wound has been debrided`,
      ],
      correctAnswer: 0,
      explanation: `This is a tetanus-prone, likely high-risk wound (soil contamination, delayed beyond 6 hours) in a patient with unknown immunisation status, who should be treated as unimmunised. He needs both immediate passive protection with human tetanus immunoglobulin and active immunisation with a vaccine, given with separate syringes at different sites, followed by completion of the primary course. Vaccine alone takes weeks to produce antibody. Immunoglobulin alone leaves him unprotected in future. Antibiotics do not replace immunisation, and debridement, although essential, is not sufficient on its own.`,
    },
    {
      id: 'q9',
      question: `A 68-year-old man had an anterior resection 6 days ago. He is confused, respiratory rate is 26/min, blood pressure 88/50 mmHg after 2 litres of crystalloid, and lactate is 4.6 mmol/L. His abdomen is distended and tender. Which statement best describes his condition and the priority?`,
      options: [
        `Systemic inflammatory response to surgery; continue observation`,
        `Sepsis without shock; give oral antibiotics and repeat lactate tomorrow`,
        `Septic shock; start vasopressors, broad-spectrum antibiotics and plan urgent source control`,
        `Hypovolaemic shock from bleeding; transfuse and observe`,
        `Malaria complicating surgery; start artesunate and observe the abdomen`,
      ],
      correctAnswer: 2,
      explanation: `He has hypotension persisting after adequate fluid with lactate above 2 mmol/L, which meets the Sepsis-3 definition of septic shock once vasopressors are needed. The likely source is an anastomotic leak, so management is noradrenaline, broad-spectrum intravenous antibiotics within the hour, imaging if it does not delay matters, and urgent source control by re-operation. Calling it a surgical inflammatory response ignores organ dysfunction. Oral antibiotics are inadequate. There is no evidence of haemorrhage, and attributing postoperative sepsis to malaria without testing is a dangerous error.`,
    },
    {
      id: 'q10',
      question: `A 45-year-old woman has a red, hot, swollen left lower leg. She is well, with temperature 37.9 °C and pulse 88/min, has well-controlled hypertension, and has scaling and fissuring between the toes. The erythema is poorly demarcated. What is the most appropriate management?`,
      options: [
        `Admission for intravenous meropenem`,
        `Urgent surgical exploration of the calf`,
        `Duplex ultrasound and anticoagulation without antibiotics`,
        `Topical antifungal alone without antibiotics`,
        `Oral flucloxacillin, limb elevation, treatment of tinea pedis and marking the edge of erythema`,
      ],
      correctAnswer: 4,
      explanation: `This is Eron class I cellulitis in a systemically well patient, suitable for oral flucloxacillin as an outpatient with elevation and review. The interdigital tinea is the portal of entry and must be treated to reduce recurrence. Marking the edge allows objective review. Meropenem is a reserve agent with no indication here and promotes resistance. There are no features of necrotising infection to justify exploration. DVT is a differential, but fever, warmth and an obvious portal of entry favour cellulitis, and topical antifungal alone would leave the bacterial infection untreated.`,
    },
    {
      id: 'q11',
      question: `A 19-year-old student has 10 days of fever and abdominal discomfort treated at a chemist as "malaria and typhoid". He now has 18 hours of severe generalised abdominal pain, board-like rigidity and absent bowel sounds. Erect chest radiograph shows no free gas. What is the most appropriate management?`,
      options: [
        `Resuscitation, intravenous ceftriaxone and metronidazole, then laparotomy`,
        `Conservative treatment with intravenous antibiotics and nasogastric suction for 72 hours`,
        `Repeat the Widal test to confirm typhoid before surgery`,
        `CT scan of the abdomen and decide on surgery in the morning`,
        `Colonoscopy to identify the site of ulceration`,
      ],
      correctAnswer: 0,
      explanation: `The history and generalised peritonitis strongly suggest typhoid ileal perforation. Free gas is absent in a proportion of perforations, so a normal chest radiograph does not exclude it. After resuscitation and antibiotics active against S. Typhi and enteric organisms, early laparotomy is required. Conservative treatment of established peritonitis from typhoid perforation carries a high mortality. The Widal test is unreliable and irrelevant to the decision. Delaying for CT is unnecessary when clinical peritonitis is obvious, and colonoscopy is dangerous in perforation.`,
    },
    {
      id: 'q12',
      question: `A 32-year-old man has had fever and right upper quadrant pain for two weeks. Ultrasound shows a single 6 cm abscess in the right lobe of the liver; amoebic serology is positive. He is started on metronidazole. Which is the strongest indication for aspiration in such a patient?`,
      options: [
        `Abscess diameter of 6 cm in the right lobe`,
        `Positive amoebic serology`,
        `Raised alkaline phosphatase`,
        `No clinical improvement after 4 days of metronidazole`,
        `Right pleural effusion of small volume`,
      ],
      correctAnswer: 3,
      explanation: `Most amoebic liver abscesses respond to metronidazole within about 72 hours, and aspiration is reserved for failure of medical treatment after 3–5 days, diagnostic uncertainty, left lobe abscesses (risk of pericardial rupture) and very large abscesses with imminent rupture. A 6 cm right lobe abscess alone does not mandate aspiration. Positive serology supports the diagnosis and argues against the need for diagnostic aspiration. Raised alkaline phosphatase is common and non-specific. A small reactive effusion is frequent and not itself an indication.`,
    },
    {
      id: 'q13',
      question: `A 7-year-old boy with sickle cell anaemia (HbSS) presents with 3 days of fever and refusal to use his right arm. There is marked tenderness over the distal humeral metaphysis. Radiograph is normal. Which empirical antibiotic plan is most appropriate?`,
      options: [
        `Oral amoxicillin for 7 days`,
        `Intravenous anti-staphylococcal therapy with a third-generation cephalosporin to cover Salmonella`,
        `Intravenous metronidazole alone`,
        `No antibiotics until the radiograph shows periosteal reaction`,
        `Intravenous gentamicin alone`,
      ],
      correctAnswer: 1,
      explanation: `This child has acute haematogenous osteomyelitis; plain films are normal for the first 10–14 days, so treatment must not wait for radiological change. In sickle cell disease Salmonella species are frequent causes alongside S. aureus, so empirical treatment should cover both, for example an anti-staphylococcal agent with a third-generation cephalosporin. Oral amoxicillin is inadequate for acute osteomyelitis. Metronidazole covers anaerobes, which are not the usual pathogens. Gentamicin alone gives poor staphylococcal cover and bone penetration and carries nephrotoxicity in a child with sickle nephropathy.`,
    },
    {
      id: 'q14',
      question: `A 58-year-old diabetic man presents with a 3-day painful swollen scrotum, now black and foul-smelling, with crepitus extending to the perineum and lower abdominal wall. He is septic. After resuscitation and antibiotics, what is the most appropriate operative plan?`,
      options: [
        `Bilateral orchidectomy and primary closure of the scrotum`,
        `Incision and drainage of the scrotum with a corrugated drain only`,
        `Defer surgery for 48 hours of intravenous antibiotics to demarcate the necrosis`,
        `Hyperbaric oxygen therapy before any surgery`,
        `Radical debridement of all necrotic tissue with preservation of the testes and a planned second look`,
      ],
      correctAnswer: 4,
      explanation: `This is Fournier gangrene, a type I polymicrobial necrotising fasciitis of the perineum. Treatment is urgent radical debridement of all necrotic skin, fat and fascia, with planned re-look within 24 hours and diversion if the anal region or urethra is involved. The testes have an independent blood supply from the testicular arteries and are usually viable, so orchidectomy is rarely needed. Simple drainage leaves necrotic tissue behind. Waiting for demarcation allows fatal spread, and hyperbaric oxygen is at most an adjunct that must never delay surgery.`,
    },
    {
      id: 'q15',
      question: `Eighteen hours after a contaminated gunshot wound to the thigh was sutured closed in a peripheral clinic, a 30-year-old man develops severe wound pain, tachycardia of 140/min disproportionate to a temperature of 37.6 °C, a bronze discoloured swelling and a thin brown discharge. Gram stain shows large Gram-positive rods with few neutrophils. Which antibiotic combination is most appropriate alongside surgery?`,
      options: [
        `Ciprofloxacin and metronidazole`,
        `Flucloxacillin alone`,
        `High-dose benzylpenicillin and clindamycin`,
        `Vancomycin and gentamicin`,
        `Ceftriaxone alone`,
      ],
      correctAnswer: 2,
      explanation: `The rapid onset, disproportionate tachycardia, bronze skin, brown discharge and large Gram-positive rods with scanty leucocytes indicate clostridial myonecrosis, made likely by primary closure of a contaminated wound. Radical debridement is essential, supported by high-dose benzylpenicillin with clindamycin, which inhibits toxin synthesis. Ciprofloxacin has poor clostridial activity. Flucloxacillin and ceftriaxone alone are not the agents of choice and lack the antitoxin effect of clindamycin. Vancomycin with gentamicin is not standard, and aminoglycosides are inactive in anaerobic tissue.`,
    },
    {
      id: 'q16',
      question: `A house officer sustains a deep needlestick injury with a hollow-bore needle after taking blood from a patient known to be HIV positive with a high viral load. She washed the wound immediately. Which is the most appropriate next step?`,
      options: [
        `Test herself for HIV and start prophylaxis only if positive`,
        `Wait for the source patient's viral load result before deciding`,
        `Start zidovudine monotherapy within 7 days`,
        `Report the injury and start a three-drug post-exposure prophylaxis regimen as soon as possible, ideally within 2 hours`,
        `Take no action because the risk of transmission is below 1%`,
      ],
      correctAnswer: 3,
      explanation: `A deep hollow-bore injury from a source with high viral load is a high-risk exposure. Post-exposure prophylaxis is most effective when started as soon as possible, ideally within 2 hours and no later than 72 hours, using a three-drug regimen such as tenofovir with lamivudine and dolutegravir for 28 days. Baseline testing is done, but prophylaxis is not withheld pending results. Waiting for the source viral load wastes valuable time. Zidovudine monotherapy is outdated, and a low average risk is no reason to withhold effective prophylaxis.`,
    },
    {
      id: 'q17',
      question: `A 23-year-old man presents from a rural community in northern Nigeria with a 4-year painless swelling of the left foot with multiple sinuses discharging black grains. Radiograph shows bone involvement of the tarsals. Which management is most appropriate?`,
      options: [
        `Long-term antifungal therapy such as itraconazole combined with surgical excision`,
        `Co-trimoxazole and amikacin alone`,
        `Rifampicin and clarithromycin for 8 weeks`,
        `Incision and drainage of the sinuses with a short course of flucloxacillin`,
        `Prolonged high-dose penicillin`,
      ],
      correctAnswer: 0,
      explanation: `Painless swelling, sinuses and black grains indicate eumycetoma, most often due to Madurella mycetomatis. Treatment combines prolonged antifungal therapy, such as itraconazole, with surgical excision; inadequate excision leads to recurrence, and extensive bone disease may eventually need amputation. Co-trimoxazole with amikacin is a regimen for actinomycetoma, caused by aerobic actinomycetes, not true fungi. Rifampicin with clarithromycin treats Buruli ulcer. Drainage with flucloxacillin treats pyogenic abscesses, and prolonged penicillin treats actinomycosis, neither of which fits this picture.`,
    },
    {
      id: 'q18',
      question: `A 9-year-old girl from a riverine community has a painless ulcer on the forearm that began as a nodule 6 weeks ago. The ulcer is 5 cm wide with deeply undermined edges and a white necrotic base. She has no fever. What is the most appropriate first-line treatment once the diagnosis is confirmed?`,
      options: [
        `Wide surgical excision with a 2 cm margin`,
        `Oral flucloxacillin for 2 weeks`,
        `Rifampicin and clarithromycin for 8 weeks with wound care`,
        `Standard four-drug antituberculous therapy for 6 months`,
        `Intralesional corticosteroid injection`,
      ],
      correctAnswer: 2,
      explanation: `A painless ulcer with deeply undermined edges in a child from a wetland area of West Africa is typical of Buruli ulcer caused by Mycobacterium ulcerans. WHO recommends combination therapy with rifampicin and clarithromycin for 8 weeks as first-line treatment, with wound care, physiotherapy and surgery reserved for debridement, grafting and contracture release. Wide excision as primary treatment has been abandoned. Flucloxacillin does not treat mycobacteria. Standard tuberculosis treatment is not the recommended regimen, and steroids would worsen infection.`,
    },
    {
      id: 'q19',
      question: `On the seventh day after laparotomy for perforated appendicitis with pus, a 24-year-old woman has swinging fever, diarrhoea with mucus, tenesmus and suprapubic discomfort. The wound is clean. What is the most likely diagnosis?`,
      options: [
        `Superficial incisional surgical site infection`,
        `Pelvic abscess`,
        `Clostridioides difficile colitis`,
        `Right subphrenic abscess`,
        `Urinary tract infection`,
      ],
      correctAnswer: 1,
      explanation: `Swinging fever about a week after surgery for purulent peritonitis, with diarrhoea, mucus and tenesmus, indicates a pelvic abscess irritating the rectum. A rectal or vaginal examination may reveal a tender boggy mass, and ultrasound confirms it; many drain spontaneously or through the rectum. A superficial SSI is excluded by the clean wound. C. difficile colitis can cause diarrhoea after antibiotics but not tenesmus with a pelvic mass. A subphrenic abscess gives shoulder-tip pain, hiccups and basal chest signs. Urinary infection does not usually cause tenesmus and mucus.`,
    },
    {
      id: 'q20',
      question: `A 40-year-old man presents with a 10-month woody, painless swelling of the angle of the mandible following a dental extraction. Several skin sinuses discharge pus containing yellow granules. What is the most likely causative organism?`,
      options: [
        `Mycobacterium tuberculosis`,
        `Staphylococcus aureus`,
        `Madurella mycetomatis`,
        `Nocardia brasiliensis`,
        `Actinomyces israelii`,
      ],
      correctAnswer: 4,
      explanation: `A chronic woody swelling of the jaw after dental extraction, crossing tissue planes and discharging pus with yellow "sulphur granules", is cervicofacial actinomycosis caused by Actinomyces israelii, an anaerobic oral commensal. It is treated with prolonged high-dose penicillin and drainage. Tuberculous lymphadenitis produces matted nodes and caseous pus without granules. S. aureus causes acute abscesses, not chronic woody induration. Madurella and Nocardia cause mycetoma, typically of the foot after soil inoculation, and Madurella grains are black.`,
    },
    {
      id: 'q21',
      question: `A 6-year-old boy has a 2-day history of a painful hip, cannot bear weight, has a temperature of 39.0 °C, ESR 55 mm/hour and white cell count 16 × 10⁹/L. The hip is held flexed, abducted and externally rotated. What is the most appropriate next step?`,
      options: [
        `Reassure, give ibuprofen and review in a week for transient synovitis`,
        `Skin traction and oral antibiotics for two weeks`,
        `MRI of the pelvis as an outpatient`,
        `Ultrasound-guided or surgical joint aspiration followed by urgent washout and intravenous antibiotics`,
        `Plain radiograph and repeat blood tests in 48 hours`,
      ],
      correctAnswer: 3,
      explanation: `He meets all four Kocher criteria (non-weight-bearing, fever above 38.5 °C, ESR above 40 mm/hour, white cell count above 12 × 10⁹/L), giving a very high probability of septic arthritis of the hip. The femoral head can be destroyed within days, so diagnosis by aspiration and urgent washout with intravenous antibiotics are required. Treating as transient synovitis risks catastrophe. Oral antibiotics and traction are inadequate. An outpatient MRI and a 48-hour wait both delay definitive treatment, and early radiographs are often normal.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old woman has a 4 cm fluctuant gluteal abscess. You plan incision and drainage. Which technical step is most important in preventing recurrence?`,
      options: [
        `A generous incision with digital breakdown of all loculi so the cavity drains freely`,
        `A small stab incision to minimise scarring`,
        `Primary closure of the skin over a suction drain`,
        `Tight packing of the cavity with ribbon gauze for 5 days`,
        `Injection of antibiotic into the cavity after drainage`,
      ],
      correctAnswer: 0,
      explanation: `Recurrence after abscess drainage is mostly due to undrained loculi or premature closure of the skin over a residual cavity. A generous incision, often elliptical or cruciate, and gentle breakdown of all loculi with a finger allow free drainage and healing from the base. A stab incision seals early and the abscess re-forms. Primary closure traps residual infection. Tight packing is painful and does not improve healing compared with loose packing or none, and instillation of antibiotics into the cavity has no proven benefit over adequate drainage.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old man presents 36 hours after the onset of pain and undergoes an emergency laparotomy for a perforated duodenal ulcer with 1 litre of turbid, bile-stained peritoneal fluid and fibrin. Source control is achieved. He is improving clinically on intravenous antibiotics. What is the most appropriate duration of antibiotic therapy after the operation?`,
      options: [
        `A single dose at induction only`,
        `Until the drain is removed`,
        `About 4 days, provided he continues to improve`,
        `Fourteen days of intravenous therapy`,
        `Until the white cell count is completely normal and the wound has healed`,
      ],
      correctAnswer: 2,
      explanation: `This is a complicated intra-abdominal infection with adequate source control. The STOP-IT trial showed that a fixed course of about four days of antibiotics after source control gave outcomes similar to longer courses guided by resolution of physiological abnormalities. A single dose is prophylaxis and is inadequate for established peritonitis. Linking duration to drain removal, wound healing or a fully normal white cell count prolongs exposure, increases resistance and C. difficile risk, and adds cost without benefit. Fourteen days intravenously is excessive when the patient is improving.`,
    },
    {
      id: 'q24',
      question: `A 4-day-old baby delivered at home is brought with inability to suck, stiffness and spasms provoked by touch. The umbilical stump was dressed with a traditional paste. The mother has never received tetanus toxoid. Which intervention would most effectively have prevented this illness?`,
      options: [
        `Prophylactic penicillin to the baby at birth`,
        `Tetanus toxoid immunisation of the mother before or during pregnancy`,
        `Tetanus immunoglobulin given to the baby on the first day of life`,
        `Routine pentavalent vaccine for the baby at 6 weeks`,
        `Bathing the baby with chlorhexidine on the first day`,
      ],
      correctAnswer: 1,
      explanation: `Neonatal tetanus results from contamination of the umbilical stump in a baby whose mother lacks protective antibody. Immunising women of childbearing age and pregnant women with tetanus toxoid transfers antibody across the placenta and is the cornerstone of maternal and neonatal tetanus elimination, together with clean delivery and cord care. Antibiotics at birth are not a recommended preventive strategy. Routine immunoglobulin to all home-born babies is impractical. Infant vaccination at 6 weeks comes too late to protect a neonate, and skin bathing alone does not address cord care or immunity.`,
    },
    {
      id: 'q25',
      question: `A surgical registrar is planning antibiotic use for an elective open right hemicolectomy for caecal carcinoma in a 62-year-old man, expected to last two hours. Which practice best reflects current WHO guidance on surgical antibiotic prophylaxis?`,
      options: [
        `Oral amoxicillin for 5 days after surgery`,
        `No antibiotic, because mechanical bowel preparation has been given`,
        `Intravenous ceftriaxone daily until the skin sutures are removed`,
        `Intravenous antibiotics at induction, continued while the abdominal drain is in place`,
        `A single intravenous dose of cefazolin (or cefuroxime) with metronidazole shortly before incision, not continued after surgery`,
      ],
      correctAnswer: 4,
      explanation: `Colectomy is clean-contaminated surgery, and prophylaxis covering skin flora, Gram-negative bacilli and anaerobes is clearly indicated. WHO recommends a single dose given before incision (within 120 minutes, most units aiming for the last hour), redosed only for prolonged surgery, and recommends against continuing prophylaxis after the operation. Mechanical bowel preparation does not replace intravenous prophylaxis. Postoperative oral or intravenous courses, including those tied to drains or suture removal, do not lower infection rates further and increase resistance, adverse effects and cost.`,
    },
  ],
};

export default article;
