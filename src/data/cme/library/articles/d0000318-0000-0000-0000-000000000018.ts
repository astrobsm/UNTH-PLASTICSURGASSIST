import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Infections: Diagnosis and Management',

  overview: `Surgical infections are infections that either need an operation or a procedure for their cure, or that arise as a consequence of an operation or injury. They range from the trivial stitch abscess to necrotising fasciitis that kills within a day, and from the slowly smouldering surgical site infection that ruins a hernia repair to generalised tetanus that fills a ward with the sound of a ventilator. What unites them is a single principle that every surgeon must carry into every case: **antibiotics support, but surgery cures**. Pus must be drained, dead tissue must be removed, a leaking viscus must be closed or exteriorised and an infected foreign body must come out. This is **source control**, and no antibiotic, however new or expensive, can replace it.

In Nigeria and across West Africa the burden of surgical infection is heavy. Patients often present late, after treatment by patent medicine vendors, traditional bone setters or self-medication with antibiotics bought without a prescription. Wounds from road traffic crashes, farm injuries, gunshots and burns arrive contaminated and hours or days old. Diabetes, HIV infection, malnutrition and sickle cell disease are common modifiers of host defence. Tetanus remains a disease our residents still treat, and neonatal tetanus has not been eliminated in our country. Antimicrobial resistance, driven by unregulated antibiotic use, is a growing threat, and the laboratory support needed to direct therapy is not always available at night or in district hospitals.

This lecture is organised to follow the way a surgeon meets these problems. It begins with definitions, epidemiology and the biology of the contest between host and microbe. It then deals in depth with **surgical site infection (SSI)**: its definitions, risk factors, prevention bundle and treatment. It covers **abscesses and pyogenic soft tissue infections**, the **necrotising soft tissue infections** including Fournier gangrene, **clostridial myonecrosis** (gas gangrene) and **tetanus**, before drawing these together under the principles of **sepsis management, source control and antimicrobial therapy**. It closes with special groups and with practice in resource-limited settings, because the standard of care must be achievable in the hospital where the patient actually is.

For the final-year student the essentials are: the wound classification and its consequences, the CDC definitions of SSI, the features that distinguish a simple cellulitis from a necrotising infection, the tetanus prophylaxis table and the principles of source control. Residents preparing for the Part I and Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College must in addition command the pathophysiology, the evidence behind the prevention bundle, the scoring systems with their limitations, the critical care of tetanus and the stewardship principles that govern antibiotic duration.`,

  learningObjectives: [
    `Define surgical infection, surgical site infection, source control, sepsis and septic shock using current consensus definitions.`,
    `Classify operative wounds by contamination class and SSI by depth using the CDC/NHSN criteria, and relate class to expected infection risk.`,
    `Describe the patient, procedural and microbial risk factors for SSI and apply the WHO and CDC evidence-based prevention bundle, including correct antibiotic prophylaxis.`,
    `Diagnose and manage superficial and deep SSI, abscesses, cellulitis and pyomyositis, choosing correctly between drainage, debridement and antibiotics.`,
    `Recognise necrotising soft tissue infection early from clinical "hard signs", understand the role and limits of the LRINEC score, and plan emergency radical debridement.`,
    `Distinguish clostridial myonecrosis from other gas-forming and necrotising infections and outline its emergency management.`,
    `Apply the tetanus prophylaxis schedule to any wound, and manage established tetanus including spasm control, autonomic instability and airway care.`,
    `Prescribe empirical and targeted antibiotics for surgical infections according to stewardship principles, including appropriate short durations after source control.`,
    `Adapt the diagnosis and management of surgical infections to children, the elderly, pregnant women and resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions, Scope and Epidemiology',
      content: `A precise vocabulary prevents muddled thinking at the bedside and in the examination hall.

- **Surgical infection**: an infection that requires surgical or procedural treatment (drainage, debridement, resection, removal of a device) for cure, or one that complicates an operation, injury or invasive procedure.
- **Contamination**: the presence of microorganisms on a surface or in a wound without tissue invasion or host response.
- **Colonisation**: multiplication of organisms on a surface (skin, chronic wound, endotracheal tube) without tissue invasion or clinical response.
- **Infection**: invasion of tissue by microorganisms with a local and/or systemic host inflammatory response.
- **Surgical site infection (SSI)**: an infection of the incision, or of the organ or space manipulated at operation, occurring within 30 days of the procedure, or within 90 days for specified procedures, many involving an implant (CDC/NHSN).
- **Abscess**: a localised collection of pus walled off by a pyogenic membrane of granulation tissue and fibrin.
- **Cellulitis**: a spreading, non-suppurative infection of the dermis and subcutaneous tissue without a drainable collection.
- **Necrotising soft tissue infection (NSTI)**: an infection of any soft tissue layer (skin, subcutaneous fat, fascia or muscle) characterised by tissue necrosis and rapid spread; necrotising fasciitis is the commonest form.
- **Sepsis (Sepsis-3)**: life-threatening organ dysfunction caused by a dysregulated host response to infection, operationalised as an acute increase in SOFA score of 2 points or more.
- **Septic shock**: sepsis requiring vasopressors to keep the mean arterial pressure at 65 mmHg or more, with a serum lactate above 2 mmol/L despite adequate fluid resuscitation.
- **Source control**: all physical measures used to eliminate a focus of infection, control ongoing contamination and restore anatomy and function.`,
      subsections: [
        {
          title: 'Primary and secondary surgical infections',
          content: `A useful working division separates infections that bring the patient to the surgeon from those the surgeon (or the injury) creates.

| Group | Meaning | Examples |
| --- | --- | --- |
| Primary (community) | Infection is the reason for surgery | Abscess, perforated appendix, empyema, necrotising fasciitis, pyomyositis |
| Secondary (postoperative) | Infection follows an operation | SSI, anastomotic leak with peritonitis, infected mesh |
| Trauma related | Infection follows injury | Infected open fracture, gas gangrene, tetanus |
| Device related | Infection on a foreign body | Infected central line, prosthetic joint, vascular graft |
| Remote nosocomial | Postoperative infection away from the wound | Pneumonia, urinary infection, line sepsis, Clostridioides difficile colitis |

Remote nosocomial infections matter because they are often missed while the surgeon looks only at the wound, and they are a common cause of fever on the third to fifth postoperative day.`,
        },
        {
          title: 'Epidemiology and burden',
      content: `SSI is the commonest healthcare-associated infection in surgical patients in low- and middle-income countries and among the commonest everywhere. In high-income countries SSI complicates a few per cent of all operations, but the rate varies enormously with the type of surgery, being lowest after clean procedures and highest after emergency colorectal surgery.

The **GlobalSurg 2** prospective international cohort study of patients undergoing gastrointestinal surgery (Lancet Infectious Diseases, 2018) found that SSI occurred in about 9% of patients in high Human Development Index (HDI) countries, 14% in middle HDI countries and 23% in low HDI countries. The organisms isolated in low HDI settings were also more often resistant to the prophylactic antibiotic used. The study showed that the burden of SSI falls most heavily where surveillance and resources are weakest.

Nigerian hospital series have consistently reported SSI rates above those of high-income settings, particularly after emergency laparotomy, caesarean section and open fracture surgery. Rates vary widely between studies because definitions and follow-up differ, and many infections declare themselves after discharge when nobody is counting. The honest position is that most Nigerian units do not know their true SSI rate, and that structured surveillance is the first step to reducing it.`,
        },
        {
          title: 'The cost of surgical infection',
          content: `An SSI roughly doubles the length of hospital stay and adds substantially to cost, and in our setting much of that cost is paid out of pocket by the family. Deep and organ/space infections carry real mortality, and SSI is a leading cause of incisional hernia, failed implants, chronic osteomyelitis and readmission.

- **Patient cost**: extra days in hospital, repeated dressings, further surgery, loss of income.
- **Hospital cost**: occupied beds, theatre time, antibiotics and staff time.
- **Societal cost**: spread of resistant organisms between patients and into the community.`,
        },
        {
          title: 'Tetanus and necrotising infection burden',
          content: `Tetanus has largely disappeared from countries with universal vaccination and booster coverage, yet it persists in sub-Saharan Africa and South Asia. Nigeria is among the small number of countries that had not, at the time of writing, been validated by WHO as having eliminated maternal and neonatal tetanus, and Nigerian teaching hospitals continue to admit adult and neonatal cases each year, often with high case fatality.

Necrotising soft tissue infections are uncommon in absolute terms, but they cluster in patients with diabetes, HIV, chronic kidney disease and malnutrition, and after minor trauma, injections, circumcision, traditional scarification and perineal procedures. Fournier gangrene is regularly seen in Nigerian urology and general surgery units, typically in men with diabetes or urethral stricture disease.`,
        },
      ],
    },
    {
      title: 'Pathophysiology: Host, Microbe and Environment',
      content: `Whether contamination becomes infection depends on a balance that can be summarised as:

**Risk of infection is proportional to (dose of organisms × virulence) divided by host resistance.**

Classic experimental work showed that about 100,000 organisms per gram of tissue are needed to cause infection in healthy tissue, but far fewer are needed when a foreign body (a silk suture, a mesh, a prosthesis) or dead tissue is present. This is why surgical technique, gentle handling, haemostasis and removal of devitalised tissue are as important as antibiotics.`,
      subsections: [
        {
          title: 'Host defences',
          content: `- **Barriers**: intact skin, mucus, gastric acid, ciliary clearance and the normal flora that competes with pathogens. An incision breaches the first line of defence.
- **Innate immunity**: complement activation, opsonisation and recruitment of neutrophils and macrophages, which phagocytose and kill bacteria. Neutrophil function is impaired by hyperglycaemia, hypothermia, hypoxia and malnutrition.
- **Adaptive immunity**: antibody and T-cell responses that matter more for chronic and opportunistic infections, and are depressed in advanced HIV infection and with immunosuppressive drugs.
- **Tissue oxygen**: neutrophil oxidative killing depends on molecular oxygen. Poorly perfused, hypothermic or anaemic tissue kills bacteria less well, which is the basis of the emphasis on normothermia, normovolaemia and oxygenation.`,
        },
        {
          title: 'Microbial virulence',
          content: `- **Adhesins and biofilm**: Staphylococcus aureus and coagulase-negative staphylococci adhere to foreign surfaces and form biofilm, a polysaccharide matrix that shields them from antibiotics and phagocytes. Biofilm infections on implants rarely clear without removal of the implant.
- **Toxins**: Streptococcus pyogenes produces superantigens and proteases that drive necrotising fasciitis and toxic shock; Clostridium perfringens alpha toxin (a lecithinase) destroys cell membranes and muscle; Clostridium tetani produces tetanospasmin; Panton-Valentine leukocidin producing S. aureus causes recurrent abscesses and necrotising pneumonia.
- **Synergy**: in polymicrobial infections, facultative aerobes consume oxygen and create an environment in which anaerobes thrive; anaerobes in turn impair phagocytosis. This synergy underlies type I necrotising fasciitis, Fournier gangrene and intra-abdominal abscess.`,
        },
        {
          title: 'Environmental and local factors',
          content: `- **Dead space and haematoma**: blood is an excellent culture medium and keeps phagocytes away from bacteria.
- **Necrotic tissue**: devitalised muscle and fat are unperfused, so neither oxygen nor antibiotic reaches them.
- **Foreign bodies**: sutures, mesh, drains, road debris and clothing fragments in wounds reduce the infecting dose by orders of magnitude.
- **Tissue ischaemia**: tight sutures, excessive diathermy and tension starve wound edges of blood.
- **Abscess physiology**: inside an abscess the pH is low, oxygen is absent and bacterial density is high, which inactivates aminoglycosides and reduces the effect of many other antibiotics. Hence the rule that pus must be let out.`,
        },
        {
          title: 'From local infection to sepsis',
          content: `Pathogen-associated molecular patterns (such as endotoxin and peptidoglycan) and damage-associated molecular patterns released from injured tissue bind pattern recognition receptors on immune cells, triggering cytokine release (tumour necrosis factor, interleukin-1, interleukin-6). Locally this produces the cardinal signs of inflammation. When the response becomes systemic and dysregulated, it causes endothelial injury, capillary leak, vasodilatation, microvascular thrombosis and mitochondrial dysfunction, leading to hypotension, hypoperfusion and organ failure. The surgical patient may then show confusion, oliguria, tachypnoea, jaundice, coagulopathy and ileus long before the source is obvious.`,
        },
      ],
    },
    {
      title: 'Microbiology of Surgical Infections',
      content: `The likely organisms follow the anatomy. Knowing which flora a given operation or injury exposes allows a rational choice of prophylaxis and of empirical therapy before cultures return.

| Site or setting | Usual organisms | Notes |
| --- | --- | --- |
| Clean skin incisions | Staphylococcus aureus, coagulase-negative staphylococci | MRSA in colonised or hospitalised patients |
| Upper gastrointestinal and biliary | Enterobacterales, streptococci, some anaerobes | Gastric acid lowers counts unless obstructed |
| Colorectal and appendix | Escherichia coli, Klebsiella, Bacteroides fragilis, enterococci | Always cover anaerobes |
| Urinary tract | E. coli, Proteus, Klebsiella, enterococci | ESBL producers increasingly common |
| Female genital tract | Streptococci, Enterobacterales, anaerobes | Group B streptococcus in pregnancy |
| Bite wounds | Human: Eikenella, streptococci, anaerobes; dog: Pasteurella | Do not close primarily in most cases |
| Soil-contaminated trauma | Clostridia, Bacillus, Enterobacterales | Tetanus and gas gangrene risk |
| Pyomyositis, abscesses | S. aureus | Classic tropical pyomyositis |
| Necrotising fasciitis type II | Streptococcus pyogenes, sometimes S. aureus | Toxin-mediated shock |
| Water-exposed wounds | Aeromonas, Vibrio species | Fresh water and sea water respectively |`,
      subsections: [
        {
          title: 'Antimicrobial resistance in our setting',
          content: `High rates of methicillin-resistant S. aureus (MRSA), extended-spectrum beta-lactamase (ESBL) producing Enterobacterales and multidrug-resistant Pseudomonas and Acinetobacter have been reported from Nigerian tertiary hospitals, and carbapenem resistance is emerging. The drivers are familiar: antibiotics sold without prescription, incomplete courses, prolonged "prophylaxis" for days after clean surgery, and poor infection prevention practice on crowded wards.

The practical consequences for the surgeon are three. First, send pus and tissue for culture before giving antibiotics wherever possible. Second, know your own hospital's antibiogram, because national or textbook data may not reflect local resistance. Third, prescribe the narrowest effective agent for the shortest effective time. The WHO AWaRe classification (Access, Watch, Reserve) is a simple guide: Access agents such as amoxicillin, cefazolin, metronidazole and gentamicin should be the backbone of surgical prescribing, Watch agents such as ceftriaxone and ciprofloxacin should be used deliberately, and Reserve agents such as colistin should be kept for proven resistant infection.`,
        },
        {
          title: 'Taking good specimens',
          content: `- Aspirate pus with a syringe or send a piece of tissue; a dry swab of the wound surface grows colonisers rather than the pathogen.
- In necrotising infection, send deep tissue from the advancing edge at the first operation, and request a Gram stain, which can be read within an hour.
- Take two sets of blood cultures from separate sites before antibiotics in any patient with systemic features.
- For suspected tuberculous or fungal infection, ask specifically for acid-fast and fungal stains and cultures, and send tissue for histology.
- Label clearly and transport promptly; anaerobes die in air and in delayed specimens.`,
        },
      ],
    },
    {
      title: 'Surgical Site Infection: Definitions and Classes',
      content: `Two different classifications are used, and students often confuse them. The **wound class** describes the degree of contamination at the time of operation and predicts risk; the **SSI depth classification** describes an infection that has actually occurred.`,
      subsections: [
        {
          title: 'Wound contamination classes',
          content: `| Class | Definition | Examples | Approximate SSI risk |
| --- | --- | --- | --- |
| I Clean | Uninfected wound, no inflammation, respiratory, alimentary, genital and urinary tracts not entered; closed primarily | Inguinal hernia repair, thyroidectomy, mastectomy | Low, about 1–2% |
| II Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective bowel resection, caesarean section | Up to about 10% |
| III Contaminated | Open fresh accidental wounds; major breaks in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Penetrating trauma under 4 hours old, bowel surgery with gross spillage, major break in aseptic technique | About 15–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscera | Perforated appendix with pus, faecal peritonitis, drainage of abscess, wound over 4 hours old with dead tissue | About 30–40% |

The risk figures are approximate values derived from classic large series (notably Cruse and Foord); modern rates are lower in well-resourced centres but the gradient persists everywhere. The class should be recorded by the operating surgeon at the end of the operation, not guessed from the procedure name, because an elective cholecystectomy becomes class III if bile with infected stones is spilled.`,
        },
        {
          title: 'CDC/NHSN depth classification of SSI',
          content: `| Type | Tissue involved | Time window | Criteria (at least one) |
| --- | --- | --- | --- |
| Superficial incisional | Skin and subcutaneous tissue of the incision | 30 days | Purulent drainage; organism from aseptically obtained culture; pain, tenderness, swelling, redness or heat with the incision deliberately opened; diagnosis by surgeon |
| Deep incisional | Fascia and muscle layers | 30 or 90 days depending on procedure | Purulent drainage from deep layers; spontaneous dehiscence or deliberate opening with fever or localised pain; abscess on examination, imaging or histology |
| Organ/space | Any part deeper than the fascia opened or manipulated | 30 or 90 days depending on procedure | Purulent drainage from a drain into the organ/space; organism from the organ/space; abscess or other evidence of infection in that space |

Stitch abscesses (minimal inflammation and discharge confined to suture penetration points) are excluded from the definition of SSI, and so is cellulitis alone without other criteria. Organ/space infections include intra-abdominal abscess, anastomotic leak with peritonitis, empyema after thoracotomy, mediastinitis, septic arthritis after joint surgery and endometritis after caesarean section.`,
        },
        {
          title: 'Risk indices and wound scoring',
          content: `The **NNIS (now NHSN) risk index** adds one point each for an ASA physical status score of 3 or more, a contaminated or dirty-infected wound class, and an operation lasting longer than the 75th percentile duration for that procedure (the T time). Scores of 0–3 predict a stepwise rise in SSI rate and allow fair comparison between surgeons and hospitals.

For surveillance and research, wounds are scored with the **ASEPSIS** score (Additional treatment, Serous discharge, Erythema, Purulent exudate, Separation of deep tissues, Isolation of bacteria, Stay in hospital prolonged) or the **Southampton wound score**. These convert subjective wound inspection into reproducible grades and are worth knowing for the Part II examination and for audit projects.`,
        },
        {
          title: 'Risk factors for SSI',
      content: `Risk factors are best learned in three groups, because each group points to a different set of preventive actions.

| Group | Risk factor | Practical response |
| --- | --- | --- |
| Patient | Diabetes and perioperative hyperglycaemia | Optimise control; keep glucose below about 10 mmol/L perioperatively |
| Patient | Obesity | Careful closure of fat, consider wound protector and prophylactic NPWT |
| Patient | Smoking | Stop at least 4 weeks before elective surgery |
| Patient | Malnutrition, low albumin | Nutritional assessment and support before elective surgery |
| Patient | Remote infection (urine, skin, chest) | Treat and postpone elective surgery |
| Patient | Immunosuppression (steroids, HIV, chemotherapy) | Optimise; antiretroviral therapy; adjust dosing |
| Patient | Staphylococcus aureus carriage | Screen and decolonise for cardiac and orthopaedic implant surgery |
| Patient | Extremes of age, ASA 3 or more | Recognise and plan |
| Procedure | Wound class III and IV | Delayed primary closure where appropriate |
| Procedure | Long operation | Redose antibiotic; efficient technique |
| Procedure | Hypothermia, hypoxia, hypovolaemia | Warming, oxygenation, goal-directed fluid |
| Procedure | Razor shaving | Do not shave; clip immediately before surgery if needed |
| Procedure | Poor haemostasis, dead space, rough handling | Meticulous technique |
| Procedure | Blood transfusion | Restrictive transfusion strategy |
| Procedure | Implant or foreign material | Strict asepsis, laminar flow where available |
| Environment | Theatre traffic and door opening | Limit people and movement |
| Environment | Inadequate sterilisation | Validated sterile services department |`,
        },
      ],
    },
    {
      title: 'Prevention of Surgical Site Infection',
      content: `SSI prevention is a **bundle**: no single measure is enough, but together they reduce infection substantially. The two key evidence sources are the WHO Global Guidelines for the Prevention of Surgical Site Infection (first edition 2016, second edition 2018) and the CDC Guideline (2017). They agree on most points; where they differ it is mainly in how specific they are. WHO gives a 120-minute timing window for prophylaxis and an 80% inspired oxygen target, whereas CDC asks only that bactericidal levels be present at incision and recommends "increased" inspired oxygen without a number. The detailed timing and dosing rules most surgeons follow come from the joint ASHP/IDSA/SIS/SHEA prophylaxis guideline (Bratzler and colleagues, 2013).`,
      subsections: [
        {
          title: 'Preoperative measures',
          content: `- **Bathing**: patients should bathe or shower with plain or antimicrobial soap before surgery.
- **Hair removal**: avoid it; if hair must be removed, use clippers, not razors, immediately before surgery. Shaving causes micro-abrasions colonised by bacteria and increases SSI.
- **Decolonisation**: for known nasal S. aureus carriers having cardiothoracic or orthopaedic surgery, intranasal mupirocin 2% ointment with or without chlorhexidine body wash is recommended by WHO.
- **Bowel preparation**: for elective colorectal surgery WHO recommends mechanical bowel preparation combined with oral antibiotics; mechanical preparation alone, without oral antibiotics, is not recommended.
- **Nutrition**: consider multiple-nutrient enhanced formulas for underweight patients having major surgery.
- **Optimisation**: treat remote infection, control diabetes, stop smoking and correct anaemia before elective surgery.
- **Avoid prolonged preoperative stay**, which colonises the patient with hospital flora.`,
        },
        {
          title: 'Antibiotic prophylaxis: the core rules',
          content: `Prophylaxis aims to have bactericidal tissue concentrations at the moment of incision and throughout the operation. It is indicated for clean-contaminated operations, for clean operations involving an implant or where infection would be catastrophic, and for some clean operations in high-risk patients. Contaminated and dirty operations need **treatment**, not prophylaxis.

1. **Choose a narrow, appropriate agent**: cefazolin is the standard for most clean and clean-contaminated procedures; add metronidazole for colorectal, appendix and some gynaecological surgery, or use cefoxitin where available.
2. **Time it correctly**: give the intravenous dose within 60 minutes before incision (the 2013 ASHP/IDSA/SIS/SHEA guideline and most surgical societies) or within 120 minutes (WHO, which accounts for drugs with a longer half-life). For vancomycin and fluoroquinolones, start 60–120 minutes before incision.
3. **Dose for weight**: cefazolin 2 g IV for adults, 3 g IV for patients weighing 120 kg or more; children 30 mg/kg IV.
4. **Redose** during long operations (cefazolin every 4 hours of operating time) and after major blood loss (more than about 1,500 mL in adults).
5. **Stop at the end of the operation**: WHO and CDC both recommend against continuing prophylaxis after the incision is closed. Days of postoperative "cover" add cost, side effects and resistance without reducing SSI.

In caesarean section, the prophylactic dose is now given before skin incision rather than after cord clamping, because this lowers maternal infection without harming the neonate.`,
        },
        {
          title: 'Intraoperative measures',
          content: `- **Surgical hand antisepsis** with an antimicrobial soap scrub or an alcohol-based hand rub.
- **Skin preparation** with an alcohol-based chlorhexidine solution, which WHO recommends over aqueous povidone-iodine. Allow it to dry completely to avoid diathermy fires.
- **Normothermia**: active warming to keep core temperature above 36 °C.
- **Oxygenation**: WHO recommends an inspired oxygen fraction of 80% intraoperatively and for 2–6 hours afterwards in intubated adults; this recommendation is conditional, CDC recommends increased oxygen without a target, and later trials and meta-analyses have questioned the benefit, so practice varies.
- **Glycaemic control** in diabetic and non-diabetic patients.
- **Goal-directed fluid therapy** to maintain perfusion.
- **Wound protectors** in clean-contaminated, contaminated and dirty abdominal procedures.
- **Triclosan-coated sutures** are suggested by WHO for wound closure regardless of wound class.
- **Wound irrigation** with povidone-iodine solution may be considered; antibiotic irrigation is not recommended.
- **Gentle handling, haemostasis and obliteration of dead space**, which no guideline can replace.
- **Delayed primary closure** for heavily contaminated wounds: leave skin and subcutaneous tissue open, dress, and close at 3–5 days if clean.`,
        },
        {
          title: 'Postoperative measures',
          content: `- Do not continue antibiotic prophylaxis after surgery to "prevent infection", even when a drain is present.
- Remove drains as soon as clinically indicated; WHO found no benefit of prolonged drainage for SSI prevention.
- Use prophylactic negative pressure wound therapy over closed high-risk incisions where it is affordable.
- Avoid advanced dressings purely for SSI prevention; a simple sterile dressing is adequate.
- Practise hand hygiene before and after every wound inspection, and inspect wounds only when there is a reason, using aseptic technique.
- **Surveillance**: follow patients to 30 days (or 90 days where required), including after discharge by telephone or clinic review, and feed the data back to surgeons. Surveillance with feedback is itself a proven intervention.
- Use the **WHO Surgical Safety Checklist**, whose sign-in and time-out confirm that prophylaxis has been given.`,
        },
      ],
    },
    {
      title: 'Diagnosis and Management of SSI',
      content: `Most SSIs present between the fourth and tenth postoperative day, though streptococcal and clostridial wound infections can appear within 24–48 hours and implant infections may appear weeks or months later.`,
      subsections: [
        {
          title: 'Clinical features',
          content: `- **Superficial SSI**: increasing pain, erythema extending from the wound, warmth, induration, serous or purulent discharge, low-grade fever.
- **Deep SSI**: more pain, fluctuance deep to the skin edges, discharge between the fascial sutures, separation of the wound, sometimes fascial dehiscence. Salmon-pink serosanguinous discharge from a laparotomy wound suggests impending burst abdomen.
- **Organ/space SSI**: fever, tachycardia, prolonged ileus, abdominal pain or distension, diarrhoea or rectal tenesmus (pelvic abscess), shoulder tip pain or hiccups (subphrenic abscess), pus or enteric content from a drain or the wound.
- **Early wound sepsis within 48 hours** with spreading erythema, bullae, systemic toxicity or crepitus suggests group A streptococcal or clostridial infection and is an emergency.`,
        },
        {
          title: 'Investigations',
          content: `| Test | What it tells you | Pitfalls |
| --- | --- | --- |
| Full blood count | Leucocytosis, neutrophilia | Normal count does not exclude deep infection |
| C-reactive protein | Trend matters; a CRP that falls then rises after the third postoperative day suggests a complication | Rises after any operation, peaks around day 2–3 |
| Pus or tissue culture | Identifies organism and sensitivity | Surface swabs grow colonisers |
| Blood cultures | Bacteraemia in systemic illness | Send before antibiotics |
| Ultrasound | Superficial or subphrenic collections, can guide aspiration | Operator dependent; bowel gas limits view |
| CT with contrast | Intra-abdominal and pelvic abscess, anastomotic leak | Cost, availability, contrast nephropathy risk |
| Urea, electrolytes, lactate, glucose | Organ dysfunction and sepsis severity | Hyperglycaemia may reveal undiagnosed diabetes |

Always look for remote causes of postoperative fever (chest, urine, lines, calves for deep vein thrombosis, drug fever, transfusion reaction) before attributing fever to the wound.`,
        },
        {
          title: 'Management of incisional SSI',
          content: `1. **Open the wound**: remove skin sutures or staples over the infected area, let out the pus and explore the extent with a gloved finger or probe.
2. **Send pus** for Gram stain and culture.
3. **Debride** any necrotic tissue and remove infected suture material within the subcutaneous layer.
4. **Check the fascia**: if the fascia is intact, the infection is superficial; if pus tracks through or the fascia is separating, plan formal examination in theatre.
5. **Dress the open wound**: moist dressings, or negative pressure wound therapy for larger cavities once necrosis is cleared, and allow healing by secondary intention or delayed closure.
6. **Antibiotics**: not needed for a drained superficial SSI in a well patient. Give them when there is cellulitis extending more than about 5 cm from the wound edge, systemic signs (temperature above 38.5 °C, heart rate above 110), immunosuppression, or an implant at risk.
7. **Treat the cause**: optimise glucose, nutrition and anaemia.`,
        },
        {
          title: 'Management of organ/space SSI',
          content: `- **Resuscitate** using the sepsis bundle described later.
- **Image** to locate the collection (ultrasound, CT).
- **Drain**: percutaneous image-guided drainage is first choice for a single accessible, well-defined abscess. Open surgery is needed for multiple or loculated collections, failure of percutaneous drainage, generalised peritonitis, or an anastomotic leak with contamination.
- **Anastomotic leak** with peritonitis usually needs laparotomy, washout and either takedown with an end stoma or defunctioning of a repaired anastomosis.
- **Antibiotics** covering gut flora, guided by culture, typically for about 4 days after adequate source control.
- **Infected implants** (mesh, prosthetic joint, vascular graft) generally need removal for cure; salvage with retention is possible only in selected early infections with a well-fixed implant.`,
        },
      ],
    },
    {
      title: 'Abscesses and Pyogenic Soft Tissue Infections',
      content: `Skin and soft tissue infections (SSTIs) are among the commonest surgical referrals. The key decision is whether there is **pus to drain**, because an abscess needs drainage while cellulitis needs antibiotics.

| Condition | Layer | Usual organism | Key feature | Main treatment |
| --- | --- | --- | --- | --- |
| Impetigo | Epidermis | S. aureus, S. pyogenes | Honey-crusted lesions in children | Topical or oral antibiotic |
| Erysipelas | Upper dermis and lymphatics | S. pyogenes | Raised, sharply demarcated, bright red edge | Penicillin |
| Cellulitis | Deep dermis, subcutaneous fat | S. pyogenes, S. aureus | Spreading erythema, ill-defined edge | Antibiotics, elevation |
| Furuncle, carbuncle | Hair follicle, subcutaneous tissue | S. aureus | Pustule; carbuncle has multiple heads, often in diabetics | Drainage |
| Abscess | Subcutaneous or deeper | S. aureus mostly | Fluctuant, tender swelling | Incision and drainage |
| Pyomyositis | Skeletal muscle | S. aureus | Deep muscle pain, woody swelling | Drainage, antibiotics |
| Necrotising infection | Fascia, fat, muscle | Polymicrobial or S. pyogenes | Pain out of proportion, systemic toxicity | Emergency debridement |`,
      subsections: [
        {
          title: 'Principles of abscess drainage',
          content: `Ubi pus, ibi evacua: where there is pus, let it out.

1. **Confirm the abscess**: fluctuance, pointing, or pus on needle aspiration; bedside ultrasound helps when the swelling is deep or indurated.
2. **Anaesthesia**: local infiltration around (not into) small abscesses; general or regional anaesthesia for large, deep or awkward ones (breast, perianal, axilla, neck).
3. **Incise** over the point of maximal fluctuance, in the line of skin creases where possible, long enough to drain the whole cavity; a cruciate or elliptical incision prevents premature closure.
4. **Break loculi** with a finger or blunt instrument and **send pus** for culture.
5. **Irrigate** and either loosely pack or leave open; routine tight packing of small cutaneous abscesses is painful and has not been shown to improve outcome.
6. **Antibiotics**: adjunctive antibiotics give a modest improvement in cure for uncomplicated abscesses in randomised trials (Talan, 2016; Daum, 2017), but IDSA guidance reserves them for abscesses with extensive cellulitis, systemic features, immunosuppression, extremes of age, difficult sites (face, hands, genitalia) or failure of drainage alone. Guidelines differ; most surgeons in our setting give a short course when cellulitis is present.
7. **Look for the cause**: diabetes, foreign body, hidradenitis suppurativa, underlying fistula (perianal), injection drug use or recurrent PVL S. aureus infection.`,
        },
        {
          title: 'Site-specific abscesses',
          content: `- **Breast abscess**: usually lactational and staphylococcal; repeated ultrasound-guided needle aspiration with antibiotics is first line, with incision reserved for large, multiloculated abscesses or thinned, necrotic overlying skin. Breastfeeding from the affected breast can usually continue.
- **Perianal abscess**: incise and drain promptly without waiting for fluctuance; do not search aggressively for a fistula in the acute setting.
- **Injection abscess**: common after intramuscular injections given in the community; check for sciatic nerve injury in gluteal abscesses before and after drainage.
- **Deep neck and hand infections**: carry risk to the airway and to tendons respectively, and need early specialist drainage.`,
        },
        {
          title: 'Tropical pyomyositis',
          content: `Pyomyositis is a primary bacterial infection of skeletal muscle, classically seen in the tropics, including Nigeria, in otherwise healthy children and young adults, and increasingly in people with HIV or diabetes. S. aureus causes about 90% of cases in tropical series. A preceding blunt trauma or strenuous exercise is often reported.

- **Invasive (stage 1)**: cramp-like pain, low fever, woody induration without fluctuance.
- **Suppurative (stage 2)**: high fever, tense tender swelling, pus on aspiration; most patients present here.
- **Late (stage 3)**: sepsis, metastatic abscesses, septic shock.

Common sites are the quadriceps, gluteal muscles and iliopsoas. Ultrasound shows a hypoechoic intramuscular collection. Treatment is drainage (open or image-guided) plus an antistaphylococcal antibiotic such as cloxacillin or flucloxacillin, switching to clindamycin or vancomycin when MRSA is suspected. Psoas abscess may mimic appendicitis or septic arthritis of the hip; ask about spinal tuberculosis when it is chronic.`,
        },
        {
          title: 'Cellulitis: treat, elevate, reassess',
          content: `Uncomplicated cellulitis is treated with oral flucloxacillin, cloxacillin or amoxicillin-clavulanate (clindamycin in penicillin allergy), elevation of the limb and treatment of the portal of entry such as tinea pedis. Mark the edge of the erythema with a pen at presentation. Intravenous therapy is needed for systemic toxicity, rapid spread or failure of oral therapy after 48–72 hours. Failure to respond should make you reconsider the diagnosis: an underlying abscess, a necrotising infection, osteomyelitis, deep vein thrombosis, gout or a bite wound.`,
        },
        {
          title: 'Traumatic wounds, bites and open fractures',
          content: `Most infections after injury are prevented in the emergency department and the first theatre visit, not by antibiotics given days later.

- **Wound toilet**: irrigate generously with clean water or saline, remove all foreign material and excise devitalised tissue. Clean wounds seen early can be closed; contaminated, crushed or late wounds are left open for delayed primary closure.
- **Bites**: human and animal bites carry mixed aerobic and anaerobic flora. Irrigate and debride, avoid primary closure except for clean facial wounds after thorough toilet, and give amoxicillin-clavulanate for higher-risk bites (hand, face, genitalia, deep punctures, crush, immunosuppression), commonly for 3–5 days. A laceration over a knuckle after a punch is a human bite (fight bite) until proven otherwise and usually needs exploration of the joint and tendon. Always consider rabies post-exposure prophylaxis after a dog or other mammal bite.
- **Open fractures**: give intravenous antibiotics as soon as possible, ideally within 1 hour of injury (a first-generation cephalosporin such as cefazolin, or amoxicillin-clavulanate in UK practice, with added Gram-negative cover such as gentamicin for severe Gustilo–Anderson type III injuries). Splint, photograph and cover the wound, give tetanus prophylaxis, and perform formal debridement in theatre by senior surgeons; national guidance (for example the British Orthopaedic Association standard) sets this within 12–24 hours depending on contamination and energy, immediately for gross agricultural or sewage contamination.

| Gustilo–Anderson type | Wound | Infection risk |
| --- | --- | --- |
| I | Clean, under 1 cm | Low |
| II | 1–10 cm, without extensive soft tissue damage | Moderate |
| IIIA | Extensive damage, adequate soft tissue cover of bone | High |
| IIIB | Periosteal stripping, needs flap cover | Higher |
| IIIC | Arterial injury needing repair | Highest, with amputation risk |

The type is assigned after debridement, not in the emergency department, because the true extent of damage is only seen in theatre.`,
        },
      ],
    },
    {
      title: 'Necrotising Soft Tissue Infections',
      content: `Necrotising soft tissue infections are surgical emergencies. Infection spreads along the relatively avascular superficial fascia, thrombosing the perforating vessels that supply the overlying skin. The skin therefore looks deceptively normal early, while the fascia and fat beneath are dead over a wide area. Mortality is substantial, and the single factor the surgeon controls that most consistently affects survival is the **time to the first adequate debridement**.`,
      subsections: [
        {
          title: 'Microbiological classification',
          content: `| Type | Organisms | Typical host and setting | Notes |
| --- | --- | --- | --- |
| Type I (polymicrobial) | Mixed aerobes and anaerobes: streptococci, Enterobacterales, Bacteroides, anaerobic streptococci | Diabetes, obesity, older patients, perineum, trunk, after surgery | Commonest type; includes Fournier gangrene |
| Type II (monomicrobial) | Streptococcus pyogenes, sometimes with S. aureus (including MRSA) | Healthy young adults, limbs, after minor trauma or injection | Streptococcal toxic shock in up to half of cases |
| Type III | Vibrio vulnificus, Aeromonas hydrophila; Clostridium species in some classifications | Sea or fresh water exposure, liver disease | Rapidly fatal |
| Type IV (fungal) | Candida, Zygomycetes | Severely immunocompromised, trauma | Rare |

Classifications differ between authors, especially for types III and IV, and examiners will accept the polymicrobial versus monomicrobial division as the core.`,
        },
        {
          title: 'Clinical features and hard signs',
          content: `The diagnosis is clinical, and the earliest symptom is **pain out of proportion to the visible signs**. Early features overlap with cellulitis, so the surgeon must actively look for warning signs.

- **Early**: severe pain, swelling and tenderness beyond the margin of erythema, induration, fever, tachycardia.
- **Hard signs** (late but specific): tense oedema, skin bullae (especially haemorrhagic), grey-blue or dusky skin discolouration, skin anaesthesia from destruction of cutaneous nerves, crepitus or subcutaneous gas, skin necrosis, and "dishwater" (thin, grey, foul) discharge.
- **Systemic**: hypotension, confusion, oliguria and multi-organ failure, which may appear before obvious skin changes in streptococcal disease.

A cellulitis that spreads despite intravenous antibiotics, or a patient who is much sicker than the skin suggests, should be considered necrotising until proven otherwise.`,
        },
        {
          title: 'The LRINEC score and its limits',
          content: `The Laboratory Risk Indicator for Necrotising Fasciitis (Wong and colleagues, 2004) uses six routine laboratory values.

| Variable | Value | Points |
| --- | --- | --- |
| CRP (mg/L) | 150 or more | 4 |
| White cell count (×10⁹/L) | 15–25 | 1 |
| White cell count (×10⁹/L) | above 25 | 2 |
| Haemoglobin (g/dL) | 11–13.5 | 1 |
| Haemoglobin (g/dL) | below 11 | 2 |
| Sodium (mmol/L) | below 135 | 2 |
| Creatinine (µmol/L) | above 141 | 2 |
| Glucose (mmol/L) | above 10 | 1 |

A score of 6 or more raises suspicion and 8 or more indicates high risk. Later validation studies found its sensitivity far lower than in the original derivation cohort, so a **low LRINEC score must never be used to exclude necrotising fasciitis** when the clinical picture is suspicious. It is a supporting tool, not a gatekeeper.`,
        },
        {
          title: 'Imaging and the finger test',
          content: `- **Plain radiograph** may show soft tissue gas, but its absence excludes nothing.
- **Ultrasound** may show fascial fluid, thickening or gas.
- **CT** is sensitive for gas and fascial fluid and helps map deep spread, especially in the perineum and trunk.
- **MRI** is sensitive but often over-calls and takes time; it should never delay surgery in an unstable patient.
- **The finger test**: under local anaesthesia, a 2 cm incision down to deep fascia. Absence of bleeding, grey necrotic fascia, "dishwater" fluid, and a finger that dissects easily along the fascial plane without resistance confirm the diagnosis. Send tissue for Gram stain, culture and frozen section where available.

**When in doubt, explore.** A negative exploration costs a small scar; a delayed diagnosis costs a limb or a life.`,
        },
        {
          title: 'Emergency management',
          content: `1. **Resuscitate** in parallel with preparation for theatre: oxygen, intravenous crystalloid, blood cultures, glucose control, catheter and early critical care involvement.
2. **Broad-spectrum antibiotics immediately**: a common empirical regimen is a carbapenem or piperacillin-tazobactam, plus clindamycin 600–900 mg IV 8-hourly for its anti-toxin effect, plus vancomycin or linezolid where MRSA is prevalent. Where these are not available, combinations such as benzylpenicillin (or ceftriaxone) plus metronidazole plus clindamycin and gentamicin are used. Narrow once cultures return.
3. **Radical debridement within hours**: excise all necrotic skin, fat and fascia back to bleeding, healthy tissue that does not separate from the underlying layer. Incisions are long; viable skin flaps over necrotic fascia may need to be raised or excised. Amputation may be life-saving in a limb with extensive myonecrosis.
4. **Second look** within 24 hours, and repeat debridement until no further necrosis is found, typically two to four operations.
5. **Supportive care**: vasopressors as needed, nutrition (losses from large wounds are huge), blood products, glycaemic control.
6. **Adjuncts**: intravenous immunoglobulin for streptococcal toxic shock and hyperbaric oxygen are used in some centres but the evidence is limited, and neither must delay surgery.
7. **Reconstruction** once infection is controlled: negative pressure wound therapy, split-thickness skin grafts, flaps for exposed structures.`,
        },
        {
          title: 'Fournier gangrene',
          content: `Fournier gangrene is necrotising fasciitis of the perineum, scrotum and penis, occasionally extending up the abdominal wall along Colles and Scarpa fascia. It is a type I infection arising from a perianal or perirectal source (abscess, fissure, fistula), a urogenital source (urethral stricture, catheter trauma, periurethral abscess) or skin trauma. Diabetes, alcohol use, obesity and HIV are common associations.

Because the testes have their own blood supply from the testicular arteries, they are almost always spared and should not be removed unless they are themselves necrotic. Management follows the NSTI principles with radical debridement. A diverting colostomy may be needed when there is extensive perianal involvement or faecal contamination of the wound, and a suprapubic catheter when the urethra is involved. The **Fournier Gangrene Severity Index** (Laor and colleagues) uses physiological and biochemical variables to estimate mortality risk. Testes left exposed can be placed in thigh pockets temporarily, and the scrotum reconstructed with grafts or flaps later.`,
        },
      ],
    },
    {
      title: 'Clostridial Myonecrosis (Gas Gangrene)',
      content: `Gas gangrene is a rapidly progressive, life-threatening infection of skeletal muscle caused by toxin-producing clostridia, chiefly **Clostridium perfringens**, with C. septicum, C. novyi and C. histolyticum less often. Clostridia are Gram-positive, spore-forming anaerobic rods found in soil and the human gut.`,
      subsections: [
        {
          title: 'Settings and pathogenesis',
          content: `- **Traumatic**: deep, crushed or penetrating wounds contaminated with soil or clothing, open fractures, gunshot wounds, war injuries, and wounds closed primarily when they should have been left open.
- **Postoperative**: bowel and biliary surgery, amputations for ischaemia, septic abortion.
- **Spontaneous**: C. septicum infection seeding from an occult colonic carcinoma or in neutropenic patients; any spontaneous gas gangrene should prompt colonic investigation.

The organism needs a low oxidation-reduction potential, provided by dead muscle, foreign bodies and impaired blood supply. **Alpha toxin** (a phospholipase C, lecithinase) destroys cell membranes, causes haemolysis, damages capillaries and depresses myocardial contractility. **Theta toxin** (perfringolysin) adds further cytotoxicity. The incubation period is short, usually 1–4 days and sometimes only hours.`,
        },
        {
          title: 'Clinical features',
          content: `- Sudden, severe pain at a wound, often the first and dominant symptom.
- Tense swelling, pallor of the skin progressing to bronze or purple discolouration with haemorrhagic bullae.
- Thin, brown, sweet or "mousy" smelling serosanguinous discharge with little pus (toxins destroy neutrophils).
- Crepitus and gas in the tissues.
- Muscle that is pale, then brick-red, then black, does not contract when stimulated and does not bleed when cut.
- Profound toxaemia: tachycardia out of proportion to fever, hypotension, haemolysis with jaundice, renal failure and an apprehensive but often lucid patient.

Gram stain of the discharge shows large Gram-positive rods with **few or no neutrophils**, a valuable rapid clue.`,
        },
        {
          title: 'Differential diagnosis of gas in tissues',
          content: `| Condition | Muscle involvement | Toxicity | Key distinguishing feature |
| --- | --- | --- | --- |
| Clostridial myonecrosis | Yes, extensive | Severe, rapid | Dead non-contractile muscle; Gram-positive rods without neutrophils |
| Clostridial anaerobic cellulitis | No | Mild to moderate | Gas in subcutaneous tissue only; healthy muscle at operation |
| Type I necrotising fasciitis | Usually fascia and fat | Moderate to severe | Polymicrobial; necrotic fascia |
| Streptococcal myositis | Yes | Severe | Gram-positive cocci; no gas usually |
| Non-infective gas | No | None | Air from a penetrating wound, surgical emphysema, hydrogen peroxide irrigation |`,
        },
        {
          title: 'Treatment',
          content: `1. **Resuscitate** aggressively and involve critical care.
2. **Emergency radical surgery**: excise all dead muscle back to contractile, bleeding tissue; fasciotomy of involved compartments; open and leave wide open. **Amputation** (often guillotine, at a level well above the infection) is frequently required for extremity infection. Return to theatre within 24 hours for a second look.
3. **Antibiotics**: high-dose benzylpenicillin (for example 2.4 g, that is 4 million units, IV every 4 hours) **plus clindamycin** 900 mg IV 8-hourly, which suppresses toxin synthesis; metronidazole is an alternative to penicillin in allergy. Because many wounds are mixed, broaden empirical cover (for example adding gentamicin or using a carbapenem) until cultures return.
4. **Hyperbaric oxygen** inhibits alpha toxin production and is used where immediately available, but must never delay surgery; it is not available in most Nigerian hospitals.
5. **Prevention**: debride traumatic wounds thoroughly, never close contaminated war or farm wounds primarily, give prophylactic penicillin or metronidazole for high-risk wounds, and amputate devascularised limbs promptly.`,
        },
      ],
    },
    {
      title: 'Tetanus',
      content: `Tetanus is a preventable but still lethal disease caused by the neurotoxin of **Clostridium tetani**, a Gram-positive anaerobic bacillus whose terminal spores ("drumstick" appearance) survive for years in soil, dust and animal faeces. Spores enter through wounds, which may be trivial (a thorn prick, a nail injury, an injection site), chronic (leg ulcers, otitis media) or hidden. Neonatal tetanus follows contamination of the umbilical stump, for example by unclean cutting instruments or traditional cord dressings.`,
      subsections: [
        {
          title: 'Pathophysiology',
          content: `In anaerobic conditions spores germinate and the vegetative organisms release **tetanospasmin**. The toxin binds to peripheral motor nerve terminals, travels by retrograde axonal transport to the spinal cord and brainstem, and crosses into inhibitory interneurones. There it cleaves synaptobrevin, preventing release of the inhibitory transmitters glycine and gamma-aminobutyric acid (GABA). Motor neurones are disinhibited, producing rigidity and reflex spasms; disinhibition of the sympathetic nervous system produces autonomic instability. Toxin binding is irreversible, so recovery requires growth of new nerve terminals over 4–6 weeks. Antitoxin can only neutralise toxin that has not yet entered the nervous system.

The disease does **not** confer immunity, because the amount of toxin that causes disease is too small to provoke an antibody response. Every survivor must be vaccinated.`,
        },
        {
          title: 'Clinical forms and features',
          content: `- **Generalised tetanus** (the commonest): trismus (lockjaw) is usually the first sign, followed by risus sardonicus, neck stiffness, dysphagia, board-like abdominal rigidity and opisthotonos. Reflex spasms are triggered by noise, light, touch or swallowing and are intensely painful; the patient remains conscious. Laryngeal and respiratory muscle spasm can cause sudden asphyxia.
- **Localised tetanus**: rigidity confined to muscles near the wound; may progress to generalised disease.
- **Cephalic tetanus**: follows head and face wounds or otitis media, with cranial nerve palsies (often facial); prone to generalise.
- **Neonatal tetanus**: onset usually 3–14 days after birth (the WHO surveillance case definition accepts 3–28 days) with inability to suck, irritability, rigidity and spasms; mortality is very high.

**Autonomic dysfunction** typically appears in the second week in severe cases: labile hypertension and tachycardia alternating with hypotension and bradycardia, sweating, hyperpyrexia and arrhythmias. It is now a leading cause of death in patients whose airway is secured.`,
        },
        {
          title: 'Severity and prognosis',
          content: `Two time intervals predict severity: the **incubation period** (injury to first symptom, usually 3–21 days) and the **period of onset** (first symptom to first generalised spasm). Short intervals (incubation under 7 days, period of onset under 48 hours) predict severe disease.

| Ablett grade | Description | Features |
| --- | --- | --- |
| I Mild | Mild trismus, general spasticity | No respiratory compromise, no spasms, little dysphagia |
| II Moderate | Moderate trismus, rigidity | Short spasms, moderate dysphagia, mild respiratory involvement |
| III Severe | Severe trismus, generalised spasticity | Prolonged spasms, severe dysphagia, apnoeic episodes, tachypnoea |
| IV Very severe | Grade III plus autonomic dysfunction | Severe hypertension and tachycardia alternating with hypotension and bradycardia |

The **Dakar score** and the **Tetanus Severity Score** are alternative prognostic scores. The Dakar score uses the incubation period, period of onset, portal of entry, paroxysmal spasms, fever and tachycardia. The Tetanus Severity Score (Thwaites and colleagues, 2006) uses age, the time from first symptom to admission, portal of entry, difficulty breathing, coexisting illness, and blood pressure, heart rate and temperature in the first day.`,
        },
        {
          title: 'Management of established tetanus',
          content: `Treatment has four aims: remove the source of toxin, neutralise unbound toxin, control spasms and support organ function until the nervous system recovers.

1. **Admit to a quiet, darkened area** with minimal stimulation, ideally a critical care unit.
2. **Airway**: early assessment; intubation is difficult because of trismus, and repeated laryngospasm makes **early tracheostomy** the preferred route in moderate and severe tetanus where ventilation is likely to be prolonged.
3. **Neutralise toxin**: human tetanus immunoglobulin (HTIG) intramuscularly. Doses quoted range from 500 IU, which WHO notes may be as effective, to 3,000–6,000 IU, used in many guidelines; give it as early as possible. Where HTIG is unavailable, equine antitetanus serum is used after a test dose because of the risk of anaphylaxis. Intrathecal immunoglobulin has been studied, with mixed results, and is not standard everywhere.
4. **Wound care**: debride the wound after giving immunoglobulin and starting antibiotics, removing foreign bodies and dead tissue.
5. **Antibiotics**: metronidazole 500 mg IV every 6–8 hours for 7–10 days is preferred; benzylpenicillin is an alternative, though as a GABA antagonist it may theoretically worsen spasms.
6. **Spasm control**: benzodiazepines (diazepam or midazolam) in escalating doses are first line; magnesium sulphate (Thwaites and colleagues, 2006: loading dose of 40 mg/kg IV over 30 minutes, then 2 g/h for patients over 45 kg, or 1.5 g/h for those 45 kg or less, titrated to clinical effect and patellar reflexes) reduced the need for midazolam, neuromuscular blockers and verapamil for cardiovascular instability, although it did not reduce the need for mechanical ventilation; baclofen and neuromuscular blockade with ventilation for refractory spasms.
7. **Autonomic instability**: deep sedation, magnesium, and short-acting agents such as labetalol or esmolol; avoid pure beta-blockade alone, which has caused sudden death from unopposed alpha activity and hypotension.
8. **Supportive care**: nasogastric or gastrostomy feeding (high caloric needs), fluids, pressure care, thromboprophylaxis, stress ulcer prophylaxis, physiotherapy, bowel and bladder care, prevention of ventilator-associated pneumonia.
9. **Active immunisation** with tetanus toxoid at a different site from the immunoglobulin, completing a full primary course after recovery.`,
        },
        {
          title: 'Tetanus prophylaxis in wound management',
          content: `Every wound seen in the emergency department demands a decision on tetanus prophylaxis. **Tetanus-prone wounds** include those more than 6 hours old before surgical care, puncture wounds, wounds with devitalised tissue, crush injuries, burns, wounds contaminated with soil or manure, compound fractures, frostbite and wounds in patients with systemic sepsis.

| Vaccination history | Clean minor wound: toxoid | Clean minor wound: immunoglobulin | All other wounds: toxoid | All other wounds: immunoglobulin |
| --- | --- | --- | --- | --- |
| Unknown or fewer than three doses | Yes | No | Yes | Yes |
| Three or more doses | Only if 10 years or more since last dose | No | Only if 5 years or more since last dose | No |

This is the ACIP schedule; national schedules, including the UK one, differ in detail, for example in giving immunoglobulin for high-risk wounds even in vaccinated patients. The prophylactic HTIG dose is **250 IU IM** (500 IU for heavily contaminated wounds or wounds more than 24 hours old in some guidelines). Toxoid and immunoglobulin are given with separate syringes into separate sites. Thorough wound debridement is itself part of tetanus prophylaxis. In Nigeria, the toxoid is often given as tetanus-diphtheria (Td) vaccine, and pregnant women receive tetanus toxoid in antenatal care to protect the newborn.`,
        },
      ],
    },
    {
      title: 'Sepsis, Source Control and Antibiotic Principles',
      content: `The surgeon is often the physician of first contact for a septic patient and must deliver resuscitation, diagnosis and source control together. The Surviving Sepsis Campaign 2021 guidelines provide the framework.`,
      subsections: [
        {
          title: 'Recognition and the first hour',
          content: `- **Screen**: qSOFA (respiratory rate 22 or more, altered mentation, systolic blood pressure 100 mmHg or less) identifies patients at risk of poor outcome, but the 2021 guidelines recommend against using it alone as a screening tool, preferring NEWS, SIRS criteria or clinical judgement.
- **Lactate**: measure it; a raised lactate indicates hypoperfusion and guides resuscitation.
- **Blood cultures** before antibiotics, provided this causes no delay.
- **Antibiotics**: within 1 hour for probable septic shock or high likelihood of sepsis; within 3 hours for possible sepsis without shock while the diagnosis is clarified.
- **Fluids**: 30 mL/kg of balanced crystalloid within the first 3 hours for sepsis-induced hypoperfusion or shock, with frequent reassessment for fluid overload.
- **Vasopressors**: noradrenaline first line, to a mean arterial pressure of 65 mmHg; it may be started peripherally rather than waiting for central access.
- **Source control** as soon as medically and logistically practical.`,
        },
        {
          title: 'Source control: the four Ds',
          content: `| Principle | Meaning | Examples |
| --- | --- | --- |
| Drainage | Evacuate an infected fluid collection | Abscess incision, percutaneous drainage of liver or pelvic abscess, chest drain for empyema |
| Debridement | Remove infected or necrotic solid tissue | Necrotising fasciitis, infected pancreatic necrosis, gas gangrene |
| Device removal | Remove an infected foreign body | Central line, infected mesh, prosthetic graft, urinary catheter |
| Definitive control | Correct the anatomical derangement | Appendicectomy, closure of perforated ulcer, Hartmann procedure, cholecystectomy |

The least invasive procedure that achieves control is preferred (percutaneous before open, where it works). In the critically ill, a **damage control** approach may be wiser: drain and divert now, reconstruct later. Infected pancreatic necrosis is the main exception to "operate early": intervention is delayed, ideally to about 4 weeks, to allow walling off, and a step-up approach (drainage first, minimally invasive necrosectomy if needed) has replaced early open necrosectomy.`,
        },
        {
          title: 'Choosing antibiotics',
          content: `1. **Empirical** therapy is chosen on the likely source, local antibiogram, severity, recent antibiotic exposure, hospital stay and allergies.
2. **Combination** therapy is used initially in septic shock or when resistant organisms are likely; clindamycin is added for toxin-mediated infections.
3. **Targeted** therapy follows culture results; **de-escalate** to the narrowest effective agent as soon as possible.
4. **Route**: switch from intravenous to oral once the patient is improving, can absorb and a suitable oral agent exists.
5. **Dosing**: septic patients have large volumes of distribution, so give full loading doses; adjust maintenance doses for renal function; monitor aminoglycoside and vancomycin levels where possible.
6. **Duration**: short courses are now standard after adequate source control. The STOP-IT trial (Sawyer and colleagues, NEJM 2015) showed that a fixed course of about 4 days after source control of complicated intra-abdominal infection gave outcomes similar to longer, fever-guided courses. Uncomplicated cellulitis needs about 5–6 days, extended if not improving.
7. **Procalcitonin** may help decide when to stop antibiotics where available.`,
        },
        {
          title: 'Common empirical regimens',
          content: `| Infection | First-line empirical regimen (adult) | Comment |
| --- | --- | --- |
| Uncomplicated cellulitis | Flucloxacillin or cloxacillin 500 mg–1 g orally 6-hourly | Clindamycin in penicillin allergy |
| Simple abscess after drainage | Often none; cotrimoxazole or clindamycin if indicated | Drainage is the treatment |
| Community intra-abdominal infection, mild to moderate | Ceftriaxone plus metronidazole, or amoxicillin-clavulanate | Local resistance may require change |
| Severe or hospital-acquired intra-abdominal infection | Piperacillin-tazobactam or a carbapenem | Add antifungal only for specific risk |
| Necrotising soft tissue infection | Carbapenem or piperacillin-tazobactam plus clindamycin plus MRSA cover | See NSTI section |
| Gas gangrene | Benzylpenicillin plus clindamycin | Plus radical surgery |
| Tetanus | Metronidazole 500 mg IV 6–8-hourly | Plus immunoglobulin and wound care |

These are typical regimens drawn from international guidance; always follow your hospital antibiotic policy and local resistance data.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The principles do not change between groups, but presentation, dosing and priorities do.`,
      subsections: [
        {
          title: 'Children',
          content: `- Children decompensate late and suddenly: persistent tachycardia, prolonged capillary refill and reduced urine output are early warnings, while hypotension is a pre-terminal sign.
- Dose antibiotics by weight (cefazolin prophylaxis 30 mg/kg IV; metronidazole 7.5 mg/kg IV 8-hourly).
- Pyomyositis, septic arthritis, acute osteomyelitis and neck abscesses are common in Nigerian children; sickle cell disease adds Salmonella osteomyelitis to the differential.
- Neonatal tetanus and omphalitis need clean cord care, maternal tetanus toxoid in pregnancy and prompt recognition.
- Necrotising fasciitis may complicate varicella, circumcision and omphalitis.
- Fluid resuscitation for septic shock in children in resource-limited settings without intensive care must be cautious: the FEAST trial (Maitland and colleagues, NEJM 2011) found that fluid boluses increased mortality in African children with febrile illness and impaired perfusion.`,
        },
        {
          title: 'The elderly',
          content: `- Fever and leucocytosis may be absent; confusion, falls and anorexia may be the only signs of a serious infection.
- Comorbidities (diabetes, renal impairment, peripheral arterial disease) increase risk and complicate antibiotic dosing.
- Fournier gangrene and type I necrotising fasciitis are more frequent.
- Discuss realistic goals of care early when extensive debridement or amputation is needed.`,
        },
        {
          title: 'Pregnancy',
          content: `- Physiological tachycardia, low blood pressure and leucocytosis of pregnancy can mask or mimic sepsis; use obstetric early warning charts.
- Post-caesarean SSI and endometritis are common; prophylaxis before incision reduces them.
- Safe agents include penicillins, cephalosporins and (with care) metronidazole and clindamycin; avoid tetracyclines, fluoroquinolones where alternatives exist, and aminoglycosides except for clear indications.
- Tetanus toxoid is safe in pregnancy and protects the newborn through placental antibody transfer.
- Septic abortion may cause clostridial uterine infection with haemolysis and renal failure, needing evacuation or hysterectomy.`,
        },
        {
          title: 'Diabetes, HIV and other immunosuppression',
          content: `- **Diabetes**: impaired neutrophil function, neuropathy and vasculopathy make foot infections, carbuncles, Fournier gangrene and necrotising fasciitis common and severe. Control glucose with an insulin infusion during sepsis. Probe-to-bone and plain radiographs help detect osteomyelitis in diabetic foot ulcers.
- **HIV**: higher rates of pyomyositis, abscesses and SSI in advanced disease; check CD4 count, continue antiretroviral therapy and consider tuberculosis and fungal infection in atypical collections.
- **Steroids and chemotherapy**: blunt the clinical signs; peritonitis may be painless; have a low threshold for imaging.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Good outcomes from surgical infection depend more on timely surgical judgement and basic hygiene than on expensive technology. The following adaptations are realistic in Nigerian district and teaching hospitals.`,
      subsections: [
        {
          title: 'Prevention when resources are short',
          content: `- **Hand hygiene** with locally produced alcohol-based hand rub (the WHO formulation can be made in hospital pharmacies) is the cheapest and most effective infection control measure.
- **Single-dose prophylaxis** with cefazolin or ceftriaxone plus metronidazole where indicated, instead of days of postoperative antibiotics, saves money and reduces resistance.
- **Clippers instead of razors**, chlorhexidine-alcohol skin preparation, and a properly functioning sterile services department with validated autoclaving.
- **Delayed primary closure** of contaminated laparotomy and trauma wounds, a technique of proven value that costs nothing.
- **The WHO Surgical Safety Checklist** and simple SSI surveillance at 30 days by telephone.
- **Tetanus toxoid** for every pregnant woman and every injured patient whose vaccination is uncertain.`,
        },
        {
          title: 'Treatment when resources are short',
          content: `- Without CT, careful repeated clinical examination, ultrasound and the finger test can still make the diagnosis of necrotising fasciitis and abdominal collections.
- Without a laboratory, a Gram stain of pus read by the surgical team gives rapid guidance.
- Without NPWT machines, improvised negative pressure dressings using sterile foam or gauze, a drain and wall suction have been used successfully for large wounds; ensure the seal and monitor closely.
- Without hyperbaric oxygen, gas gangrene is treated by radical surgery and antibiotics, which are the main determinants of survival anyway.
- Without an intensive care bed, tetanus is managed with high-dose benzodiazepines, magnesium, early tracheostomy and careful nursing in a quiet side room; mortality falls with experienced nursing.
- Honey, sugar and other traditional wound dressings have some supporting evidence as adjuncts for wound care, but never as substitutes for debridement.`,
        },
        {
          title: 'Late presentation and referral',
          content: `Many patients reach the teaching hospital after days of community treatment with oral antibiotics, herbal applications or incision by untrained providers. Ask specifically about these, look for retained foreign material and for scarification sites, and expect resistant organisms. Primary care workers should be taught the red flags that demand urgent referral: pain out of proportion, rapidly spreading redness, skin discolouration or blisters, crepitus, trismus or neck stiffness after a wound, and any wound with signs of shock.`,
        },
      ],
    },
    {
      title: 'Complications and Outcomes',
      content: `Surgical infections cause local, regional and systemic complications, and the surgeon must anticipate them.

| Level | Complication | Prevention or management |
| --- | --- | --- |
| Local | Wound dehiscence, burst abdomen | Mass closure with a 4:1 suture to wound length ratio; urgent return to theatre |
| Local | Incisional hernia | Treat SSI early; repair after healing and infection control |
| Local | Chronic sinus, infected mesh or implant | Removal of foreign body |
| Local | Hypertrophic scarring, contracture | Scar management; reconstruction |
| Regional | Osteomyelitis, septic arthritis | Debridement, prolonged antibiotics |
| Regional | Lymphangitis, lymphoedema | Treat infection; compression later |
| Regional | Limb loss | Early recognition of NSTI and gas gangrene |
| Systemic | Sepsis, septic shock, multi-organ failure | Sepsis bundle and source control |
| Systemic | Infective endocarditis, metastatic abscesses | Echocardiography in S. aureus bacteraemia |
| Systemic | Antibiotic-associated diarrhoea, C. difficile colitis | Stewardship, short courses |
| Systemic | Secondary resistant infection, fungal infection | De-escalation, short courses |

**Prognosis** depends on the speed of source control, host factors and organism. Mortality of necrotising fasciitis has been reported widely, commonly around 20–30% in published series and higher in shocked or diabetic patients; gas gangrene mortality is high when the trunk is involved or surgery is delayed; and tetanus mortality ranges from low in centres with intensive care to very high where ventilation is unavailable. Survivors of severe surgical infection often face prolonged rehabilitation, disfigurement and economic hardship.`,
      subsections: [
        {
          title: 'Audit and quality improvement',
          content: `Every unit should know its SSI rate by procedure, its tetanus and necrotising infection outcomes, and its compliance with antibiotic prophylaxis timing and duration. Simple audit cycles (measure, change one thing, re-measure) on prophylaxis timing, hair removal and postoperative antibiotic duration are ideal resident projects for the Part II dissertation and often produce dramatic improvements.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Source control (drainage, debridement, device removal and definitive repair) cures surgical infections; antibiotics are adjuncts.`,
    `Wound contamination class (clean, clean-contaminated, contaminated, dirty-infected) predicts SSI risk and must be recorded at the end of each operation.`,
    `CDC/NHSN classifies SSI as superficial incisional, deep incisional or organ/space, within 30 days or 90 days for specified procedures, many with implants.`,
    `Surgical prophylaxis is a single preoperative dose (cefazolin 2 g IV for most adults) timed before incision, redosed in long operations, and stopped when the wound is closed.`,
    `Do not shave; clip if needed. Use alcohol-based chlorhexidine skin preparation, keep the patient warm and control glucose.`,
    `A drained superficial SSI in a well patient usually needs no antibiotics; spreading cellulitis, systemic signs or immunosuppression do.`,
    `Necrotising fasciitis presents as pain out of proportion to signs; hard signs (bullae, crepitus, skin anaesthesia, necrosis) are late.`,
    `A low LRINEC score never excludes necrotising fasciitis; when in doubt, explore surgically and debride radically within hours.`,
    `Gas gangrene needs emergency excision of all dead muscle or amputation plus benzylpenicillin and clindamycin; hyperbaric oxygen must never delay surgery.`,
    `Tetanus does not confer immunity; survivors must complete a full course of tetanus toxoid.`,
    `Tetanus management: quiet room, airway protection with early tracheostomy, human immunoglobulin, metronidazole, wound debridement, benzodiazepines and magnesium for spasms and autonomic control.`,
    `In sepsis, give antibiotics within 1 hour for probable septic shock, 30 mL/kg crystalloid for hypoperfusion, noradrenaline to MAP 65 mmHg, and achieve source control promptly.`,
    `After adequate source control of intra-abdominal infection, about 4 days of antibiotics is as effective as longer courses (STOP-IT).`,
  ],

  examTips: [
    `When asked to classify a wound, state the class with its definition and an example, then mention the approximate SSI risk and the implication for prophylaxis versus treatment.`,
    `Distinguish clearly between wound contamination class (a risk predictor) and SSI depth (an outcome); examiners deliberately mix them.`,
    `For necrotising fasciitis questions, lead with "surgical emergency", list early and hard signs, mention LRINEC with its limitations, and state that debridement must not wait for imaging.`,
    `Draw the tetanus prophylaxis table from memory: vaccination history against clean minor versus all other wounds, with toxoid and immunoglobulin columns.`,
    `In the tetanus long case or viva, describe the pathophysiology (retrograde transport, glycine and GABA blockade, irreversible binding) before management, and always mention autonomic dysfunction and vaccination after recovery.`,
    `Quote the source control "four Ds" and give an example of each; add damage control and the infected pancreatic necrosis exception for a distinction answer.`,
    `In essays on SSI prevention, structure the answer as preoperative, intraoperative and postoperative measures, citing WHO 2016/2018 and CDC 2017 guidance.`,
  ],

  clinicalPearls: [
    `A patient with "cellulitis" who needs opioids, is tachycardic and is worse after 24 hours of intravenous antibiotics has necrotising fasciitis until proven otherwise.`,
    `Wound sepsis within 48 hours of surgery is not a routine staphylococcal SSI; think of group A streptococcus or clostridia and open the wound at once.`,
    `Pink, serosanguinous discharge from a laparotomy wound around the fifth to eighth day heralds a burst abdomen; examine the fascia.`,
    `In Fournier gangrene, the testes are almost always viable because of their separate arterial supply; do not orchidectomise just because they are exposed.`,
    `Spontaneous Clostridium septicum gas gangrene without trauma should prompt a search for colonic carcinoma or neutropenia.`,
    `Trismus in a patient with a healed or trivial wound may be tetanus; examine the feet, ears and old injection sites for the portal of entry.`,
    `In gluteal injection abscesses, document sciatic nerve function before drainage; foot drop discovered afterwards will be blamed on the surgeon.`,
    `A rising CRP after the third postoperative day, after an initial fall, is a reliable early warning of an infective complication such as anastomotic leak.`,
  ],

  commonMistakes: [
    `Continuing "prophylactic" antibiotics for 5–7 days after clean surgery, which increases resistance and cost without reducing SSI.`,
    `Giving the prophylactic dose after the incision or in the ward hours before surgery, so tissue levels are inadequate at the moment of contamination.`,
    `Treating an abscess with antibiotics alone and waiting for it to "resolve", or performing an inadequate stab incision that closes before the cavity drains.`,
    `Waiting for crepitus, bullae or a high LRINEC score before exploring a suspected necrotising infection, by which time the patient is shocked.`,
    `Performing a timid first debridement for necrotising fasciitis and not returning for a planned second look within 24 hours.`,
    `Closing contaminated trauma wounds primarily, setting the stage for gas gangrene and tetanus.`,
    `Discharging a tetanus survivor without starting active immunisation, assuming the disease has made the patient immune.`,
    `Using a surface swab of a chronic wound to guide antibiotic therapy instead of deep tissue or aspirated pus.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Brunicardi FC, editor. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention Guideline for the Prevention of Surgical Site Infection, 2017. JAMA Surg. 2017;152(8):784–791.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.`,
    `Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10–e52.`,
    `Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535–1541.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `Thwaites CL, Yen LM, Loan HT, et al. Magnesium sulphate for treatment of severe tetanus: a randomised controlled trial. Lancet. 2006;368(9545):1436–1443.`,
    `Yen LM, Thwaites CL. Tetanus. Lancet. 2019;393(10181):1657–1668.`,
    `Talan DA, Mower WR, Krishnadasan A, et al. Trimethoprim-sulfamethoxazole versus placebo for uncomplicated skin abscess. N Engl J Med. 2016;374(9):823–832.`,
    `Daum RS, Miller LG, Immergluck L, et al. A placebo-controlled trial of antibiotics for smaller skin abscesses. N Engl J Med. 2017;376(26):2545–2555.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman undergoes elective open cholecystectomy for symptomatic gallstones. During dissection the gallbladder is entered and a small amount of clear bile is spilled, which is promptly sucked out. There is no acute inflammation. How should this wound be classified?`,
      options: [
        `Clean`,
        `Clean with implant`,
        `Clean-contaminated`,
        `Contaminated`,
        `Dirty-infected`,
      ],
      correctAnswer: 2,
      explanation: `Elective controlled entry into the biliary tract without unusual contamination is clean-contaminated (class II); minor spillage of uninfected bile that is promptly controlled does not upgrade it. Clean wounds (class I) involve no entry into a hollow tract, and no implant is involved. Contaminated (class III) would require gross spillage, acute non-purulent inflammation, or infected bile. Dirty-infected (class IV) implies established infection such as empyema of the gallbladder or perforation with pus.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man is to have an elective open inguinal hernia repair with polypropylene mesh. He weighs 78 kg and has no drug allergies. Which antibiotic prophylaxis plan is most appropriate?`,
      options: [
        `Cefazolin 2 g IV within 60 minutes before incision, with no postoperative doses`,
        `Cefazolin 2 g IV at the end of the operation, then 1 g 8-hourly for 24 hours`,
        `Ceftriaxone 1 g IV on the ward the evening before surgery`,
        `Oral amoxicillin-clavulanate for 5 days after surgery`,
        `No prophylaxis, because this is a clean operation`,
      ],
      correctAnswer: 0,
      explanation: `For a clean operation with an implant, a single weight-appropriate dose of cefazolin given shortly before incision achieves tissue levels when contamination occurs; WHO and CDC advise against postoperative continuation. A dose at the end of the operation misses the moment of contamination. A dose the evening before gives inadequate levels at incision. Five days of oral antibiotics adds resistance and cost without benefit. Withholding prophylaxis is defensible in some low-risk mesh repairs, but where it is used it should be timed correctly, making A the best answer.`,
    },
    {
      id: 'q3',
      question: `On the sixth day after an emergency laparotomy for a perforated duodenal ulcer, a 52-year-old man has a temperature of 38.0 °C and a red, tender, indurated midline wound with purulent discharge from the lower end. The fascia is intact on probing and he is otherwise well. What is the most appropriate management?`,
      options: [
        `Start intravenous ceftriaxone and metronidazole and observe the wound`,
        `Request an urgent CT scan of the abdomen before any wound intervention`,
        `Return to theatre for relaparotomy and peritoneal lavage`,
        `Apply a topical antibiotic dressing and review in 48 hours`,
        `Remove the skin sutures over the infected area, drain, send pus and dress the open wound`,
      ],
      correctAnswer: 4,
      explanation: `This is a superficial incisional SSI with an intact fascia in a well patient. Treatment is opening the wound to drain pus, sending a specimen for culture and allowing healing by secondary intention; antibiotics are added only for spreading cellulitis, systemic features or immunosuppression. Antibiotics alone fail to drain pus. CT and relaparotomy are for suspected organ/space infection, which is not suggested. Topical antibiotics are not recommended and do not drain the collection.`,
    },
    {
      id: 'q4',
      question: `A 38-year-old woman with poorly controlled diabetes presents with a 36-hour history of severe pain in the left thigh after an intramuscular injection. The skin shows mild erythema, but she needs opioids, her heart rate is 124/min, and the tenderness extends well beyond the erythema. LRINEC score is 4. What is the most appropriate next step?`,
      options: [
        `Admit for intravenous flucloxacillin and reassess in 48 hours`,
        `Urgent surgical exploration with a view to debridement`,
        `Arrange MRI of the thigh before deciding on surgery`,
        `Discharge on oral clindamycin since the LRINEC score is low`,
        `Ultrasound-guided aspiration and send the aspirate for culture`,
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion to the skin findings, tenderness beyond the erythema and tachycardia in a diabetic woman are classic early features of necrotising fasciitis. LRINEC has poor sensitivity and a low score must not exclude the diagnosis. Urgent exploration (the finger test) with debridement if confirmed is required. Waiting 48 hours on antibiotics, or delaying for MRI, risks rapid progression and death. Aspiration may be negative and wastes time, and discharge is dangerous.`,
    },
    {
      id: 'q5',
      question: `A 60-year-old diabetic man has a black, foul-smelling, swollen scrotum and perineum spreading to the lower abdominal wall, with crepitus. He is hypotensive. At operation, the scrotal skin and dartos are necrotic. Which structure is most likely to be viable and should usually be preserved?`,
      options: [
        `Colles fascia of the perineum`,
        `Scrotal skin adjacent to the necrosis`,
        `Dartos muscle of the contralateral hemiscrotum`,
        `The testes`,
        `Scarpa fascia of the lower abdominal wall`,
      ],
      correctAnswer: 3,
      explanation: `The testes receive their blood supply from the testicular arteries arising from the aorta, independent of the external pudendal supply to the scrotal wall, so they are almost always viable in Fournier gangrene and should not be removed unless necrotic. Colles and Scarpa fascia are the planes along which the infection spreads and must be debrided when involved. Adjacent scrotal skin and dartos share the threatened pudendal supply and are often necrotic beneath apparently normal skin.`,
    },
    {
      id: 'q6',
      question: `A 25-year-old farmer sustained a deep laceration on the sole of the foot from a rusty hoe 8 hours ago; the wound is contaminated with soil. He cannot recall any childhood vaccinations and has never had a booster. What is the correct tetanus prophylaxis?`,
      options: [
        `Tetanus toxoid plus human tetanus immunoglobulin 250 IU IM at separate sites, and wound debridement`,
        `Tetanus toxoid alone, and wound debridement`,
        `Human tetanus immunoglobulin alone, and wound debridement`,
        `Metronidazole for 5 days with no vaccine or immunoglobulin`,
        `Tetanus toxoid only if he develops trismus`,
      ],
      correctAnswer: 0,
      explanation: `This is a tetanus-prone wound (deep, soil-contaminated, more than 6 hours old) in a patient with unknown vaccination history, so he needs both active immunisation (toxoid) and passive immunisation (immunoglobulin 250 IU IM) at separate sites with separate syringes, plus thorough debridement, and later completion of the primary course. Toxoid alone takes weeks to produce protective antibody. Immunoglobulin alone gives no lasting protection. Antibiotics do not replace immunisation, and waiting for trismus means waiting for disease.`,
    },
    {
      id: 'q7',
      question: `A 34-year-old man with generalised tetanus has severe spasms controlled with diazepam and has had a tracheostomy. On the tenth day he develops episodes of blood pressure of 200/120 mmHg with heart rate of 150/min, alternating with hypotension and sweating. Which agent is most appropriate to add first?`,
      options: [
        `Propranolol infusion`,
        `Intravenous hydralazine boluses`,
        `Oral nifedipine`,
        `Magnesium sulphate infusion`,
        `Intravenous furosemide`,
      ],
      correctAnswer: 3,
      explanation: `This is autonomic dysfunction of severe tetanus. Magnesium sulphate reduces catecholamine release, stabilises the cardiovascular system and reduces spasms, and was shown in a randomised trial to reduce requirements for other drugs. Unopposed beta-blockade with propranolol has caused sudden hypotension and cardiac arrest in tetanus. Hydralazine and nifedipine treat only the hypertensive phase and worsen the hypotensive swings. Furosemide has no role and may worsen hypovolaemia.`,
    },
    {
      id: 'q8',
      question: `A 22-year-old motorcyclist has an open tibial fracture with a crushed calf, contaminated with soil, which was sutured at a private clinic 2 days ago. He now has severe pain, a tense, bronze, swollen leg with haemorrhagic bullae, a thin brown discharge, and crepitus. He is hypotensive and mildly jaundiced. A Gram stain shows large Gram-positive rods with few pus cells. What is the most likely diagnosis?`,
      options: [
        `Streptococcal necrotising fasciitis`,
        `Clostridial myonecrosis`,
        `Anaerobic clostridial cellulitis`,
        `Acute osteomyelitis of the tibia`,
        `Compartment syndrome with reactive haemolysis`,
      ],
      correctAnswer: 1,
      explanation: `Severe pain, bronze discolouration, haemorrhagic bullae, thin brown discharge, crepitus, shock and haemolytic jaundice after a contaminated crush wound closed primarily are typical of gas gangrene. Large Gram-positive rods with scanty neutrophils reflect alpha toxin destroying white cells. Streptococcal fasciitis shows Gram-positive cocci. Anaerobic cellulitis causes gas without muscle necrosis or profound toxaemia. Osteomyelitis is slower, and compartment syndrome does not explain gas, bacteria or haemolysis.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old woman is 4 days after a right hemicolectomy. Her CRP was 180 mg/L on the second postoperative day and 110 mg/L on the third, but has risen to 240 mg/L on the fourth day. She has a low-grade fever and an ileus. Her wound looks clean. What is the most appropriate next step?`,
      options: [
        `Reassure her, as CRP normally rises after bowel surgery`,
        `Remove the skin clips to look for a wound collection`,
        `Start empirical antibiotics and repeat the CRP in 3 days`,
        `Send a urine culture and await the result`,
        `Arrange contrast-enhanced CT of the abdomen to look for an anastomotic leak or collection`,
      ],
      correctAnswer: 4,
      explanation: `CRP normally peaks around the second or third day and then falls. A secondary rise after the third day, with fever and ileus, strongly suggests an infective complication, and after colectomy anastomotic leak or collection must be excluded with contrast CT. Reassurance ignores the abnormal trend. The wound is clean, so opening it is not indicated. Blind antibiotics may mask a leak needing source control. A urinary infection is possible but does not explain ileus and should not delay imaging.`,
    },
    {
      id: 'q10',
      question: `A 14-year-old boy from rural Enugu State presents with a 10-day history of fever and a painful, woody swelling of the right thigh following a football injury. There is no overlying skin change. Ultrasound shows a 6 cm hypoechoic collection within the vastus lateralis. What is the most appropriate treatment?`,
      options: [
        `Intravenous ceftriaxone alone for 6 weeks`,
        `Above-knee amputation`,
        `Drainage of the collection plus an antistaphylococcal antibiotic`,
        `Antituberculous chemotherapy`,
        `Elevation, non-steroidal anti-inflammatory drugs and physiotherapy`,
      ],
      correctAnswer: 2,
      explanation: `This is tropical pyomyositis in the suppurative stage, usually due to Staphylococcus aureus, often after minor trauma. A pus collection needs drainage, open or image-guided, plus antistaphylococcal therapy such as cloxacillin, or clindamycin or vancomycin if MRSA is likely. Antibiotics alone rarely cure a 6 cm abscess. Amputation is grossly excessive. Tuberculosis is a consideration in chronic psoas abscess, not an acute pyomyositis after trauma. Conservative treatment ignores an infective collection.`,
    },
    {
      id: 'q11',
      question: `A 50-year-old man has a laparotomy for faecal peritonitis due to a perforated sigmoid diverticulum, with a Hartmann procedure. The skin and subcutaneous tissue are heavily contaminated. What is the most appropriate management of the skin wound?`,
      options: [
        `Primary closure with interrupted nylon sutures`,
        `Leave the skin and subcutaneous tissue open with delayed primary closure if clean at 3–5 days`,
        `Primary closure over a subcutaneous suction drain`,
        `Primary closure with topical antibiotic powder in the wound`,
        `Close the fascia and skin as a single layer`,
      ],
      correctAnswer: 1,
      explanation: `In a dirty-infected (class IV) wound, leaving the skin and subcutaneous layer open and closing it after 3–5 days if clean reduces SSI considerably and costs nothing. Primary closure, with or without a drain or topical antibiotic, traps contamination in a closed space. Single-layer fascia and skin closure is not a recognised technique and risks dehiscence. Delayed primary closure or healing by secondary intention is the accepted standard for heavily contaminated laparotomy wounds.`,
    },
    {
      id: 'q12',
      question: `A 28-year-old woman develops trismus and neck stiffness 6 days after stepping on a nail. Within 24 hours of the first symptom she has generalised reflex spasms. What does the short period of onset most strongly predict?`,
      options: [
        `Localised disease that will remain confined to the foot`,
        `Cephalic tetanus with facial nerve palsy`,
        `A good response to tetanus toxoid alone`,
        `A low risk of autonomic dysfunction`,
        `Severe disease with a poor prognosis`,
      ],
      correctAnswer: 4,
      explanation: `A short incubation period (under about 7 days) and a short period of onset (under 48 hours from first symptom to first generalised spasm) predict severe tetanus with a high risk of respiratory compromise, autonomic dysfunction and death. The disease is already generalised, so it is not localised. Cephalic tetanus follows head and face wounds. Toxoid does not treat established disease, and severe disease is associated with a higher, not lower, risk of autonomic instability.`,
    },
    {
      id: 'q13',
      question: `A 55-year-old man is admitted with a perforated appendix and generalised peritonitis. He is confused, his blood pressure is 82/50 mmHg after 2 L of crystalloid, and his lactate is 5 mmol/L. Which plan best reflects the Surviving Sepsis Campaign approach?`,
      options: [
        `Blood cultures, antibiotics within 1 hour, noradrenaline to a MAP of 65 mmHg and laparotomy as soon as practicable`,
        `Antibiotics for 48 hours to "cool down" the peritonitis before surgery`,
        `Immediate laparotomy before cultures, antibiotics or vasopressors`,
        `Further 4 L of crystalloid then reassess the next morning`,
        `Hydrocortisone and observation, avoiding surgery while he is shocked`,
      ],
      correctAnswer: 0,
      explanation: `He is in septic shock. Priorities are cultures, antibiotics within 1 hour, fluid with reassessment, noradrenaline to a MAP of 65 mmHg, and source control as soon as medically and logistically practical. Delaying surgery for 48 hours allows ongoing contamination. Operating before any resuscitation or antibiotics increases anaesthetic mortality. Large further fluid volumes without reassessment risk overload, and steroids are an adjunct for refractory shock, not a substitute for source control.`,
    },
    {
      id: 'q14',
      question: `A 35-year-old man has an appendicectomy for perforated appendicitis with a localised pelvic collection, which is drained. He is afebrile with normal bowel function by the third postoperative day. According to the STOP-IT trial, what is the most appropriate duration of postoperative antibiotics?`,
      options: [
        `No antibiotics after the operation`,
        `Until the white count is normal, however long that takes`,
        `About 4 days after source control`,
        `14 days intravenous therapy`,
        `6 weeks of oral therapy`,
      ],
      correctAnswer: 2,
      explanation: `STOP-IT randomised patients with complicated intra-abdominal infection and adequate source control to a fixed course of about 4 days or to treatment until resolution of physiological abnormalities; outcomes were similar, with less antibiotic exposure in the short-course group. Giving no antibiotics is inappropriate for perforation with a collection. Continuing until the white count normalises was the comparator and offered no benefit. Fourteen days or six weeks are excessive and promote resistance and Clostridioides difficile infection.`,
    },
    {
      id: 'q15',
      question: `A nursing mother 3 weeks postpartum has a 4 cm tender, fluctuant swelling in the upper outer quadrant of the left breast with fever. Ultrasound confirms a unilocular abscess with healthy overlying skin. What is the most appropriate initial management?`,
      options: [
        `Stop breastfeeding and start bromocriptine`,
        `Formal incision and drainage under general anaesthesia with packing`,
        `Oral antibiotics alone for 2 weeks`,
        `Ultrasound-guided needle aspiration with an antistaphylococcal antibiotic, continuing breastfeeding`,
        `Excision of the affected segment of breast`,
      ],
      correctAnswer: 3,
      explanation: `A unilocular lactational breast abscess with healthy skin is best treated with repeated ultrasound-guided needle aspiration plus an antistaphylococcal antibiotic such as flucloxacillin, giving a better cosmetic result than incision. Breastfeeding can usually continue and helps drainage, so stopping and suppressing lactation is unnecessary. Incision is reserved for large, multiloculated abscesses or necrotic skin. Antibiotics alone do not drain pus, and segmental excision is inappropriate for an acute abscess.`,
    },
    {
      id: 'q16',
      question: `A 65-year-old woman presents with spontaneous gas gangrene of the right thigh without any history of trauma, surgery or injection. Cultures grow Clostridium septicum. After emergency debridement and recovery, which investigation is most important?`,
      options: [
        `Echocardiography`,
        `Nerve conduction studies of the leg`,
        `Doppler ultrasound of the leg veins`,
        `HbA1c only`,
        `Colonoscopy`,
      ],
      correctAnswer: 4,
      explanation: `Spontaneous (non-traumatic) Clostridium septicum myonecrosis is strongly associated with colonic malignancy, the organism entering the bloodstream through the ulcerated tumour mucosa, and also with neutropenia. Colonoscopy is therefore essential. Echocardiography would be important after Staphylococcus aureus bacteraemia, not this. Venous Doppler and nerve studies do not address the source. HbA1c is reasonable but does not find the likely underlying tumour.`,
    },
    {
      id: 'q17',
      question: `A 48-year-old man has extensive necrotising fasciitis of the abdominal wall. He has had one radical debridement 18 hours ago, is on piperacillin-tazobactam and clindamycin, and is now on a low dose of noradrenaline. The wound edges look slightly dusky. What is the most appropriate next step?`,
      options: [
        `Continue antibiotics and plan skin grafting in 1 week`,
        `Apply negative pressure wound therapy and review in 3 days`,
        `Return to theatre now for a planned second-look debridement`,
        `Change antibiotics to a carbapenem and observe`,
        `Arrange hyperbaric oxygen therapy before any further surgery`,
      ],
      correctAnswer: 2,
      explanation: `Necrotising infection commonly progresses after the first debridement, and a planned second look within 24 hours is standard, with repeat debridement until no further necrosis is found. Dusky edges and persistent vasopressor requirement suggest ongoing necrosis. Grafting and NPWT are for a clean wound after control. Changing antibiotics does not remove dead tissue, and hyperbaric oxygen is an adjunct that must never delay surgery.`,
    },
    {
      id: 'q18',
      question: `A 30-year-old man presents 7 days after a gluteal intramuscular injection with a large, fluctuant right buttock abscess. Which pre-drainage step is most important for medicolegal and clinical reasons?`,
      options: [
        `Document the function of the sciatic nerve`,
        `Measure the serum albumin`,
        `Obtain a CT scan of the pelvis`,
        `Start intravenous vancomycin`,
        `Perform a test dose of the anaesthetic agent`,
      ],
      correctAnswer: 0,
      explanation: `Gluteal injection injuries and abscesses can involve the sciatic nerve, either from the injection or from the infection, and any foot drop found afterwards may be attributed to the drainage. Documenting motor and sensory sciatic function before surgery is essential. CT is not needed for a clinically obvious fluctuant superficial abscess. Albumin does not change management. Vancomycin is not routine. A test dose of local anaesthetic is not standard practice.`,
    },
    {
      id: 'q19',
      question: `A surgical unit audits its practice and finds that most elective patients are shaved with razors on the ward the evening before surgery. Which change is best supported by WHO and CDC guidance?`,
      options: [
        `Shave in theatre immediately before incision instead`,
        `Use depilatory cream the day before surgery for all patients`,
        `Continue razors but add a chlorhexidine wash`,
        `Avoid hair removal, or use clippers immediately before surgery when it is necessary`,
        `Shave and then give an extra dose of prophylactic antibiotic`,
      ],
      correctAnswer: 3,
      explanation: `Razor shaving causes micro-abrasions that become colonised and increases SSI regardless of timing. WHO recommends against routine hair removal and, where necessary, clipping only, immediately before surgery. Moving razor shaving into theatre still causes skin injury. Depilatory creams for all patients are not the recommended standard and can cause skin reactions. A chlorhexidine wash or extra antibiotic does not negate the harm from shaving.`,
    },
    {
      id: 'q20',
      question: `A 26-year-old woman has a caesarean section under spinal anaesthesia. According to current guidance, when should the prophylactic antibiotic be given?`,
      options: [
        `After the cord is clamped, to avoid exposing the baby`,
        `Before skin incision`,
        `At the end of the operation`,
        `Only if labour lasted more than 12 hours`,
        `For 5 days after the operation`,
      ],
      correctAnswer: 1,
      explanation: `Prophylaxis given before skin incision reduces maternal endometritis and wound infection compared with administration after cord clamping, without evidence of harm to the neonate, so current guidance recommends giving it before incision. A dose at the end of the operation is too late. Prophylaxis is indicated for all caesarean sections, not only after prolonged labour. Prolonged postoperative courses add cost and resistance without further benefit.`,
    },
    {
      id: 'q21',
      question: `A 58-year-old man has a 3-day history of fever and a hot, red, swollen leg with a well-demarcated, raised edge spreading from a cracked web space with tinea pedis. There is no fluctuance, crepitus or disproportionate pain; vital signs are normal apart from a temperature of 38.2 °C. What is the most appropriate management?`,
      options: [
        `Urgent surgical exploration of the leg`,
        `Incision and drainage at the point of maximum redness`,
        `Intravenous meropenem plus vancomycin`,
        `Oral flucloxacillin or amoxicillin-clavulanate, limb elevation, marking the edge and treating the tinea`,
        `Hyperbaric oxygen therapy`,
      ],
      correctAnswer: 3,
      explanation: `This is uncomplicated cellulitis or erysipelas with a portal of entry in a stable patient. Oral beta-lactam therapy, elevation, marking the erythema and treating the tinea pedis are appropriate, with review at 48–72 hours. There are no features of necrotising infection to justify exploration, and no abscess to drain. Broad-spectrum meropenem and vancomycin are unjustified and promote resistance. Hyperbaric oxygen has no role.`,
    },
    {
      id: 'q22',
      question: `A 40-year-old man is recovering from moderate generalised tetanus. He is being prepared for discharge. Regarding his future protection against tetanus, which statement is correct?`,
      options: [
        `He is now immune for life because he has had the disease`,
        `He needs a full primary course of tetanus toxoid, as the disease does not confer immunity`,
        `He needs only one booster dose 10 years from now`,
        `He should receive monthly tetanus immunoglobulin for 1 year`,
        `He should avoid tetanus toxoid because it may trigger a relapse`,
      ],
      correctAnswer: 1,
      explanation: `The amount of tetanospasmin that causes disease is too small to stimulate a protective antibody response, so tetanus does not confer immunity and recurrence is possible. Survivors must complete a full primary course of tetanus toxoid, usually starting during the admission. A single delayed booster is inadequate without a primary course. Repeated immunoglobulin provides only short-lived passive protection and is not used this way. Toxoid does not cause relapse.`,
    },
    {
      id: 'q23',
      question: `A 70-year-old man had an open aortic bifemoral graft 5 weeks ago. He now has a persistent discharging sinus in the right groin wound, and CT shows fluid and gas around the graft limb. Cultures grow Staphylococcus aureus. Which statement best describes definitive management?`,
      options: [
        `Prolonged oral antibiotics alone will eradicate the infection`,
        `Daily dressings until the sinus closes spontaneously`,
        `Curettage of the sinus tract and primary closure`,
        `Antibiotic irrigation of the groin through a catheter`,
        `Removal or replacement of the infected graft with revascularisation, plus targeted antibiotics`,
      ],
      correctAnswer: 4,
      explanation: `This is a deep organ/space SSI involving an implant. Staphylococcus aureus forms biofilm on prosthetic material, protecting it from antibiotics and host defences, so cure usually requires removal of the infected graft with revascularisation (extra-anatomic bypass or in-situ replacement) and targeted antibiotics. Antibiotics alone, dressings, curettage or irrigation leave the infected foreign body in place and carry a high risk of anastomotic blow-out and haemorrhage.`,
    },
    {
      id: 'q24',
      question: `A 35-year-old woman has a 3 cm fluctuant abscess on the forearm with 1 cm of surrounding erythema. She is well, afebrile and not immunosuppressed. What is the core treatment?`,
      options: [
        `Incision and drainage`,
        `Oral flucloxacillin for 10 days without drainage`,
        `Intravenous ceftriaxone`,
        `Warm compresses and review in 1 week`,
        `Excision of the abscess with primary closure`,
      ],
      correctAnswer: 0,
      explanation: `An abscess requires drainage; this is the core treatment, and an uncomplicated abscess in a well host may not need antibiotics at all, though trials show a modest benefit from adjunctive antibiotics and guidelines differ. Antibiotics alone, oral or intravenous, do not penetrate an abscess cavity effectively. Warm compresses only delay treatment. Excision with primary closure traps residual infection and is not recommended for acute abscesses.`,
    },
    {
      id: 'q25',
      question: `A 16-day-old baby born at home is brought to hospital because she has stopped sucking, cries when touched, and has episodes of stiffening with clenched fists. The umbilical stump was dressed with a traditional preparation. Which measure would most effectively have prevented this illness?`,
      options: [
        `Prophylactic antibiotics for the newborn`,
        `Vitamin K at birth`,
        `Tetanus toxoid immunisation of the mother during pregnancy and clean cord care`,
        `BCG vaccination at birth`,
        `Exclusive breastfeeding`,
      ],
      correctAnswer: 2,
      explanation: `This is neonatal tetanus, with onset in the first weeks of life, inability to suck and spasms, after contamination of the cord stump. Maternal tetanus toxoid in pregnancy produces antibodies that cross the placenta and protect the newborn, and clean delivery and cord care prevent contamination; together they are the basis of maternal and neonatal tetanus elimination. Neonatal antibiotics do not prevent toxin disease. Vitamin K, BCG and breastfeeding are valuable but do not prevent tetanus.`,
    },
  ],
};

export default article;
