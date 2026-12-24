import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Site Infection: Prevention and Management`,

  overview: `A 38-year-old trader had an emergency laparotomy for a perforated typhoid ileal ulcer two days after the onset of generalised peritonitis. The perforation was repaired, the peritoneal cavity was washed out, and the midline wound was closed in one layer with the skin sutured. On the fifth postoperative day he is febrile and the lower half of the wound is red, swollen and exquisitely tender. When two skin sutures are removed, foul pus wells out. By the eighth day a pink serosanguinous fluid soaks his dressing. The ward team must decide how far down this infection goes, whether it is only in the wound or also inside the abdomen, whether he needs antibiotics or a knife or both, and whether the fascia is about to give way. Looking back, they must also ask which parts of his care could have made this infection less likely.

**Surgical site infection (SSI)** is infection of the incision or of the organ or space that was opened or manipulated during an operation, occurring within 30 days of surgery, or within 90 days when an implant is left in place for certain procedures. It is the commonest healthcare-associated infection in surgical patients and, in low- and middle-income countries, the commonest healthcare-associated infection of all. An SSI turns a successful operation into a prolonged admission, a second operation, an incisional hernia, a failed implant, or a death. It also consumes beds, dressings, antibiotics and theatre time that are scarce in our hospitals.

Most SSIs are preventable. The modern understanding of prevention rests on a simple idea that has been refined for over a century: infection occurs when the dose of bacteria reaching the wound, multiplied by their virulence, overcomes the resistance of the host. Every element of prevention either reduces the inoculum (antisepsis, asepsis, prophylactic antibiotics, gentle technique), or strengthens the host (glucose control, warming, oxygenation, nutrition, smoking cessation). Management of an established SSI follows an equally simple rule: drain the pus, remove the dead tissue and foreign material, and give antibiotics when infection is spreading or the patient is systemically unwell.

This lecture covers the definitions and classification of SSI, its burden globally and in our region, the pathogenesis and microbiology, risk stratification, evidence-based prevention before, during and after surgery (drawing on the World Health Organization 2018, Centers for Disease Control and Prevention 2017 and NICE 2019 guidelines), antibiotic prophylaxis in detail, the clinical diagnosis and investigation of SSI, the management of superficial, deep and organ/space infections and of special infections such as necrotising fasciitis and implant infection, complications, special patient groups, and practical prevention in resource-limited hospitals such as ours.`,

  learningObjectives: [
    `Define surgical site infection and classify it as superficial incisional, deep incisional or organ/space using the CDC/NHSN criteria, including the 30-day and 90-day surveillance windows.`,
    `Describe the epidemiology and burden of SSI globally and in low-income settings, including the findings of the GlobalSurg cohort and the WHO systematic review of healthcare-associated infection in developing countries.`,
    `Explain the pathogenesis of SSI in terms of inoculum, virulence and host defence, and list the common causative organisms by type of operation.`,
    `Apply the surgical wound classification and the NNIS risk index to predict SSI risk and plan prophylaxis.`,
    `Plan evidence-based preoperative, intraoperative and postoperative measures to prevent SSI, including correct antibiotic choice, dose, timing, redosing and duration.`,
    `Diagnose SSI clinically, distinguish it from its differential diagnoses, and select and interpret appropriate investigations.`,
    `Manage superficial, deep and organ/space SSI, recognise necrotising soft tissue infection and fascial dehiscence as emergencies, and outline the management of implant-associated infection.`,
    `Adapt SSI prevention and surveillance to resource-limited practice, including antibiotic stewardship and the WHO Surgical Safety Checklist.`,
  ],

  sections: [
    {
      title: `Definitions and Classification of SSI`,
      content: `The term surgical site infection replaced the older term "wound infection" in 1992, when the Centers for Disease Control and Prevention (CDC) published standardised definitions (Horan and colleagues). The change recognised that infection after surgery is not confined to the skin incision: an anastomotic leak producing a pelvic abscess, or empyema after lung resection, is as much a failure of the operation as a pus-filled wound. The definitions were designed for surveillance, so they are deliberately objective and reproducible, but they are also the vocabulary that examiners expect you to use.

The surveillance window is 30 days after the procedure for most operations. When an implant is left in place (for example a hernia mesh, joint prosthesis, vascular graft or breast implant), the current National Healthcare Safety Network (NHSN) protocols use 90 days for deep incisional and organ/space SSI after specified procedures. Older texts quote one year for implants; know that the window has been revised and say so if asked.`,
      subsections: [
        {
          title: `The three anatomical levels`,
          content: `| Level | Tissues involved | Required features (any one, plus the anatomical level) |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue of the incision | Purulent drainage from the superficial incision; organisms cultured from aseptically obtained fluid or tissue; incision deliberately opened by the surgeon with pain, tenderness, swelling, redness or heat (unless culture negative); or diagnosis by the surgeon or attending clinician |
| Deep incisional | Fascial and muscle layers | Purulent drainage from the deep incision; spontaneous dehiscence or deliberate opening with fever or localised pain; abscess or other evidence of deep infection on examination, reoperation, histology or imaging |
| Organ/space | Any part of the anatomy deeper than the fascia that was opened or manipulated | Purulent drainage from a drain placed into the organ/space; organisms isolated from the organ/space; abscess or other evidence found on examination, reoperation, histology or imaging |

Several conditions are specifically **not** counted as SSI: a stitch abscess (minimal inflammation and discharge confined to the points of suture penetration), localised stab-wound or pin-site infection (classified as skin or soft tissue infection), cellulitis alone without the other criteria, and infection of an episiotomy or circumcision site in the newborn, which are recorded separately.

When infection involves both superficial and deep layers, it is classified as deep incisional. Current NHSN protocols report an SSI at the deepest tissue level involved. Note that the 1999 CDC guideline (Mangram and colleagues) advised recording an organ/space infection that drains through the incision as deep incisional, so older texts differ; in an examination, state the convention you are using.`,
        },
        {
          title: `Grading systems used in trials and audit`,
          content: `Surveillance definitions tell you whether an SSI is present; grading systems tell you how severe it is and allow comparison in clinical trials.

- **ASEPSIS score** (Wilson and colleagues, 1986): points for Additional treatment, Serous discharge, Erythema, Purulent exudate, Separation of deep tissues, Isolation of bacteria and Stay as an inpatient prolonged beyond 14 days. A total above 20 indicates wound infection. It is widely used after cardiac and general surgery.
- **Southampton wound grading system**: grades 0 (normal healing) to V (deep or severe infection with or without tissue breakdown), with intermediate grades for bruising, erythema and serous or purulent discharge. It is simple and useful for daily ward assessment.
- **Clavien–Dindo classification**: not specific to SSI, but grades the consequences of any complication by the treatment it required (for example, bedside wound opening is grade I, antibiotics grade II, return to theatre under general anaesthesia grade IIIb).

For your examination, be able to define the three CDC levels and name at least one grading system.`,
        },
      ],
    },
    {
      title: `Epidemiology and Burden`,
      content: `SSI is among the commonest complications of surgery worldwide. In high-income countries it complicates roughly 2–5% of inpatient operations overall, with large variation by procedure: well under 2% after clean elective operations, and considerably more after colorectal surgery, emergency laparotomy and surgery in obese or diabetic patients. Surveillance programmes in Europe and the United States have repeatedly shown that SSIs increase hospital stay by several days, roughly double the risk of death in the affected patient, and substantially increase the cost of care.

The burden is greater in low- and middle-income countries. The WHO-commissioned systematic review by Allegranzi and colleagues (Lancet, 2011) found that SSI was the most frequent healthcare-associated infection in developing countries, with a pooled cumulative incidence of 5.6 per 100 surgical procedures, much higher than in Europe or the United States. The GlobalSurg Collaborative prospective cohort of gastrointestinal surgery (Lancet Infectious Diseases, 2018), which included Nigerian centres, reported SSI in 9.4% of patients in high-income, 14.0% in middle-income and 23.2% in low-income countries, and the excess in low-income countries persisted after adjustment for patient and operative factors. The same study found a high proportion of SSI organisms resistant to the prophylactic antibiotic used, particularly in low-income settings.

Published audits from Nigerian teaching hospitals, including our own region, have consistently reported SSI rates after general surgical and obstetric operations that are higher than those from high-income countries, with Gram-negative bacilli (Escherichia coli, Klebsiella and Pseudomonas species) prominent alongside Staphylococcus aureus and with frequent resistance to commonly used antibiotics. Rates vary widely with the case mix, the definition used and whether surveillance continued after discharge, so quote local figures only from your own unit's audit. A unit that does not measure its SSI rate does not know it.`,
      subsections: [
        {
          title: `Why our setting carries a higher burden`,
          content: `Several factors combine in Nigerian and West African practice:

- **Case mix**: a large share of emergency surgery for late-presenting disease, such as typhoid perforation, perforated appendicitis, strangulated hernia, obstructed labour and neglected trauma, which produces contaminated and dirty wounds.
- **Patient factors**: malnutrition, anaemia, uncontrolled diabetes, HIV infection, sickle cell disease and delayed presentation.
- **System factors**: interrupted water and electricity supply affecting sterilisation and theatre ventilation, shortages of single-use items, crowded wards, and long preoperative stays.
- **Antibiotic practice**: prophylaxis given at the wrong time (often after the operation has started or on return to the ward), the use of third-generation cephalosporins as routine prophylaxis, and prolonged postoperative courses, all of which add cost and select resistant organisms without reducing SSI.
- **Limited surveillance**: few hospitals follow patients after discharge, so many SSIs, which typically appear on the fifth to tenth postoperative day, are treated in outpatient clinics or elsewhere and never recorded.`,
        },
        {
          title: `Consequences for patient and hospital`,
          content: `An SSI prolongs admission, often by a week or more after major surgery, and may require repeated dressings, a second anaesthetic, wound débridement and further antibiotics. Deep and organ/space infections carry a real mortality, particularly when an anastomotic leak or intra-abdominal abscess is recognised late. Long-term consequences include incisional hernia (a deep wound infection is one of the strongest risk factors for later herniation), chronic sinus formation, implant loss, osteomyelitis, poor cosmetic scars and loss of earnings. For patients who pay out of pocket, a single SSI can be financially catastrophic for the family.`,
        },
      ],
    },
    {
      title: `Pathogenesis and Microbiology`,
      content: `Every surgical wound is contaminated by the end of the operation. Whether contamination becomes infection depends on the balance captured in a classic relationship:

**Risk of SSI ∝ (dose of bacterial contamination × virulence) ÷ resistance of the host**

Experimental work since the 1950s has shown that more than about 100,000 organisms per gram of tissue are usually needed to cause infection in healthy tissue. The presence of a foreign body dramatically reduces this threshold: Elek and Conen showed in human volunteers that a silk suture reduced the inoculum of staphylococci needed to produce a pus-forming infection by a factor of many thousands. This is why haematoma, necrotic tissue, dead space, braided sutures and implants all increase SSI risk.`,
      subsections: [
        {
          title: `Sources of contamination`,
          content: `- **Endogenous flora (most SSIs)**: the patient's own skin flora (staphylococci, streptococci, Cutibacterium) for clean operations, and the flora of the viscus opened for clean-contaminated operations (enteric Gram-negative bacilli, enterococci and anaerobes such as Bacteroides fragilis from the colon; mixed oral flora from the pharynx; Gram-negatives from the urinary tract).
- **Exogenous sources**: the surgical team (hands, hair, nasal shedding), contaminated instruments and implants, the theatre air, and the ward environment after surgery. Exogenous sources matter most in implant surgery, where very small inocula can establish infection.
- **Haematogenous seeding**: occasionally a distant infection (urinary tract, dental, skin) seeds an implant or wound. This is why remote infections should be treated before elective surgery.

Most contamination occurs during the operation itself. A closed incision is substantially sealed by epithelial bridging within about 48 hours, which is why prophylactic antibiotics need only cover the operative period, and why later wound infections generally reflect bacteria implanted at operation rather than infection through the dressing.`,
        },
        {
          title: `Host defence and the wound environment`,
          content: `Neutrophils are the first defence against bacteria in the wound. They kill bacteria largely by oxidative killing, generating superoxide and other reactive oxygen species from molecular oxygen. This process depends on the partial pressure of oxygen in the tissue, which in turn depends on subcutaneous perfusion. Anything that lowers tissue oxygen tension therefore impairs bacterial killing: hypothermia (which causes thermoregulatory vasoconstriction), hypovolaemia, pain and sympathetic stress, smoking (nicotine vasoconstriction and carbon monoxide), anaemia, and tight sutures or dressings that strangle the wound edge.

Hyperglycaemia impairs neutrophil chemotaxis, phagocytosis and killing, even in non-diabetic patients with stress hyperglycaemia. Malnutrition, corticosteroids, chemotherapy, uraemia and advanced HIV infection impair both immune function and the collagen synthesis needed for healing.

Within the wound, dead tissue (from excessive diathermy, crushing with forceps or mass ligatures), haematoma and seroma provide a culture medium that is shielded from neutrophils and antibiotics. On implants and braided sutures, bacteria such as Staphylococcus aureus and coagulase-negative staphylococci form **biofilms**: communities encased in a polysaccharide matrix that are highly tolerant of antibiotics and host defences. Biofilm explains why implant infections usually need the implant removed.`,
        },
        {
          title: `Common organisms by type of operation`,
          content: `| Operation | Usual pathogens | Notes |
|---|---|---|
| Clean (hernia, thyroid, breast, orthopaedic, vascular, cardiac) | Staphylococcus aureus, coagulase-negative staphylococci, streptococci | MRSA in colonised patients; low-virulence organisms on implants |
| Gastroduodenal, biliary | Enteric Gram-negative bacilli, enterococci, streptococci | Higher risk with obstruction, achlorhydria, age over 70 |
| Small bowel (obstructed or perforated) | Gram-negative bacilli, enterococci, anaerobes | Typhoid perforation produces heavy faecal-type contamination |
| Appendix, colon, rectum | Gram-negative bacilli (E. coli, Klebsiella), Bacteroides fragilis and other anaerobes, enterococci | Polymicrobial infection is the rule |
| Head and neck through mucosa | Oral streptococci, anaerobes, staphylococci | Gram-negatives after previous radiotherapy or tracheostomy |
| Obstetric and gynaecological | Gram-negative bacilli, group B streptococci, enterococci, anaerobes | Prolonged labour and ruptured membranes increase risk |
| Urological | Gram-negative bacilli, enterococci | Treat bacteriuria before entering the urinary tract |

Staphylococcus aureus remains the single commonest cause of SSI after clean surgery worldwide. In many Nigerian series, Gram-negative organisms, including extended-spectrum beta-lactamase producers, are as common as or commoner than staphylococci overall, reflecting the high proportion of contaminated emergency operations.`,
        },
      ],
    },
    {
      title: `Wound Class and Risk Stratification`,
      content: `The surgical wound classification, originally from the National Research Council study of the 1960s and adopted by the CDC, grades the degree of contamination expected at operation. It is assigned at the end of the procedure and remains the single most useful bedside predictor of SSI risk.`,
      subsections: [
        {
          title: `The four wound classes`,
          content: `| Class | Definition | Examples | Approximate SSI risk (traditional figures) |
|---|---|---|---|
| I Clean | Uninfected wound, no inflammation, respiratory, alimentary, genital or uninfected urinary tract not entered; closed primarily | Inguinal hernia repair, thyroidectomy, mastectomy, varicose vein surgery | 1–2% |
| II Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective bowel resection, hysterectomy, caesarean section | About 3–10% |
| III Contaminated | Open fresh accidental wounds; major breaks in sterile technique; gross spillage from the gastrointestinal tract; acute non-purulent inflammation | Penetrating abdominal trauma within a few hours, non-perforated acute appendicitis with inflammation, enterotomy with spillage | About 10–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscera | Perforated appendix with pus, typhoid perforation with peritonitis, drainage of an abscess, faecal peritonitis | Over 20% (often much higher without good practice) |

The percentages are those quoted in standard textbooks from older surveillance data; modern rates are lower with good prophylaxis, and much higher in many low-income settings. Wound class determines **whether** prophylaxis is needed (class II and above, and class I with an implant or where infection would be catastrophic) and **whether antibiotics are therapeutic rather than prophylactic** (class IV, where infection is already present and a treatment course is given).`,
        },
        {
          title: `The NNIS risk index`,
          content: `Wound class alone ignores the patient and the operation. The National Nosocomial Infections Surveillance (NNIS) system risk index, described by Culver and colleagues in 1991, adds one point for each of the following:

1. American Society of Anesthesiologists (ASA) physical status score of 3, 4 or 5.
2. Wound class III (contaminated) or IV (dirty-infected).
3. Operation duration longer than T hours, where T is the 75th percentile of duration for that procedure.

The score ranges from 0 to 3, and SSI risk rises steadily with each point, within every wound class. A clean operation in a sick patient that runs long can carry more risk than a routine clean-contaminated operation in a fit patient. Laparoscopic approaches lower the risk for many procedures, and NHSN now uses more sophisticated procedure-specific models, but the NNIS index remains the classic examination answer.`,
        },
      ],
    },
    {
      title: `Risk Factors for SSI`,
      content: `Risk factors are best learned in three groups: the patient, the operation and the environment. Some are fixed, but many can be modified, and these modifiable factors are the targets of the prevention bundle.

| Group | Risk factor | Modifiable? | Action |
|---|---|---|---|
| Patient | Diabetes and hyperglycaemia | Yes | Optimise control; perioperative glucose monitoring |
| Patient | Obesity | Partly | Weight-adjusted antibiotic dose; careful closure; consider prophylactic NPWT |
| Patient | Smoking | Yes | Stop at least 4 weeks before elective surgery |
| Patient | Malnutrition, hypoalbuminaemia | Yes | Preoperative nutritional support |
| Patient | Remote infection at time of surgery | Yes | Treat before elective surgery |
| Patient | Staphylococcus aureus nasal carriage | Yes | Decolonise known carriers for high-risk surgery |
| Patient | Immunosuppression (steroids, chemotherapy, advanced HIV) | Partly | Do not stop essential immunosuppressants; optimise |
| Patient | Extremes of age, ASA 3 or higher, prolonged preoperative stay | Partly | Admit on the day of surgery where possible |
| Operation | Wound class III or IV | No | Appropriate antibiotics; consider delayed closure |
| Operation | Long duration | Partly | Experienced surgeon, good planning; redose antibiotics |
| Operation | Poor technique: haematoma, dead tissue, dead space | Yes | Gentle handling, haemostasis, avoid mass diathermy |
| Operation | Implants and foreign material | Partly | Strict asepsis; minimise handling of the implant |
| Operation | Hypothermia, hypoxia, hypovolaemia | Yes | Warming, adequate oxygenation and fluids |
| Operation | Blood transfusion | Partly | Avoid unnecessary transfusion |
| Environment | Shaving with a razor | Yes | Do not remove hair, or use clippers |
| Environment | Inadequate skin and hand antisepsis | Yes | Alcohol-based antiseptics |
| Environment | Theatre traffic, door opening, poor sterilisation | Yes | Theatre discipline; sterilisation audit |
| Environment | Wrongly timed or wrongly chosen prophylaxis | Yes | Protocol, checklist and audit |`,
      subsections: [
        {
          title: `Patient factors worth emphasising`,
          content: `**Diabetes mellitus** increases SSI risk both through chronic microvascular disease and through acute hyperglycaemia. A high preoperative HbA1c is associated with more infection, and stress hyperglycaemia in a patient without known diabetes carries similar risk. **Obesity** increases risk through a thick, poorly perfused subcutaneous layer, larger dead spaces, longer operations and lower tissue antibiotic concentrations when standard doses are used. **Smoking** reduces tissue oxygenation and impairs neutrophil function and collagen synthesis; trials of smoking cessation interventions started several weeks before surgery have shown fewer wound complications. **Malnutrition** is common in our patients with chronic gastrointestinal obstruction, malignancy, tuberculosis and chronic wounds; serum albumin below 30 g/L is a marker of high risk, although albumin is also a negative acute-phase protein.

**HIV infection** with a low CD4 count is associated with higher rates of SSI in several African series, but a well-controlled patient on antiretroviral therapy can be treated as other patients. Continue antiretroviral therapy perioperatively. **Sickle cell disease** increases risk through hyposplenism, tissue hypoxia and transfusion.`,
        },
      ],
    },
    {
      title: `Preoperative Prevention`,
      content: `Prevention begins in the clinic, long before the patient enters theatre. The measures below are drawn from the WHO Global Guidelines (2018), the CDC guideline (2017) and NICE guideline NG125 (2019). Where the guidelines differ, this is stated.`,
      subsections: [
        {
          title: `Optimising the patient`,
          content: `- **Treat remote infections** (urinary tract infection, chest infection, infected skin lesions, dental sepsis) before elective surgery, and postpone elective implant surgery until they have resolved.
- **Diabetes**: check HbA1c; improve control before elective surgery where time allows. Many units defer elective surgery when HbA1c is markedly raised, commonly above about 8.5–9% (69–75 mmol/mol), but thresholds vary between guidelines.
- **Smoking**: advise stopping at least four weeks before elective surgery.
- **Nutrition**: WHO suggests considering oral or enteral multiple-nutrient-enhanced formulas for underweight patients undergoing major surgery. Severely malnourished patients scheduled for major elective surgery benefit from 7–14 days of preoperative nutritional support, preferably enteral.
- **Immunosuppressants**: WHO recommends against stopping immunosuppressive medication solely to prevent SSI.
- **Anaemia**: correct iron deficiency before elective surgery to reduce the need for transfusion.
- **Length of stay**: admit on the day of surgery or as close to it as possible; a long preoperative stay allows colonisation with hospital organisms.`,
        },
        {
          title: `Bathing, hair removal and decolonisation`,
          content: `**Bathing**: patients should bathe or shower before surgery. WHO recommends plain or antimicrobial soap, and found no clear advantage of chlorhexidine soap over plain soap for routine use.

**Hair removal**: hair should not be removed routinely. If it must be removed (for access or to apply dressings), use electric clippers with a single-use head, as close to the time of surgery as possible. **Razors must not be used**: shaving causes microscopic cuts that become colonised, and razor shaving, especially the night before, is consistently associated with higher SSI rates. Depilatory creams are acceptable but can irritate the skin.

**Staphylococcus aureus decolonisation**: known nasal carriers of S. aureus undergoing cardiothoracic or orthopaedic surgery should receive intranasal mupirocin 2% ointment, usually twice daily for five days, with or without chlorhexidine body washes (WHO recommendation, based partly on the trial of Bode and colleagues, which showed fewer S. aureus infections after decolonisation of carriers). Screening and decolonisation for other surgery is a local decision. Restrict mupirocin to proven carriers in defined high-risk groups to limit resistance.`,
        },
        {
          title: `Bowel preparation for colorectal surgery`,
          content: `Mechanical bowel preparation (MBP) **alone** does not reduce SSI or anastomotic leak and should not be used for that purpose. However, WHO recommends that preoperative **oral antibiotics combined with MBP** be used in adults undergoing elective colorectal surgery to reduce SSI; a typical regimen combines a non-absorbable or poorly absorbed agent covering aerobes (such as neomycin) with one covering anaerobes (such as metronidazole or erythromycin), given the day before surgery. Oral antibiotics never replace intravenous prophylaxis at induction. NICE does not routinely recommend mechanical bowel preparation, so practice differs; follow your unit's colorectal protocol.`,
        },
      ],
    },
    {
      title: `Antibiotic Prophylaxis`,
      content: `Prophylactic antibiotics are given to achieve effective concentrations of an appropriate drug in the tissues **at the moment of contamination**, which is the time of incision and throughout the operation. They supplement, but never replace, good aseptic and surgical technique. The landmark observational study of Classen and colleagues (New England Journal of Medicine, 1992) showed the lowest SSI rates when antibiotics were given in the two hours before incision, with higher rates when they were given earlier, or later than the incision.

Distinguish clearly between **prophylaxis**, which prevents infection in a wound that is not yet infected, and **treatment**, which is a therapeutic course for infection already present, as in a dirty-infected (class IV) operation such as a perforated appendix with pus. Giving "prophylaxis" for five days after a clean operation is neither: it is a misuse that increases cost, adverse drug reactions, Clostridioides difficile infection and antimicrobial resistance.`,
      subsections: [
        {
          title: `When prophylaxis is indicated`,
          content: `- **Clean-contaminated and contaminated operations**: always.
- **Clean operations with an implant or prosthesis** (mesh, joint replacement, vascular graft, cardiac valve): yes.
- **Clean operations where infection would be catastrophic** (cardiac, neurosurgical, many orthopaedic procedures): yes.
- **Clean operations without implant in low-risk patients** (for example, excision of a small skin lesion, thyroidectomy): generally not required, though some guidelines advise it for breast surgery and for high-risk patients.
- **Dirty-infected operations**: the patient needs a therapeutic course, usually started before surgery, not prophylaxis. Give the first dose before incision so tissue levels are present during surgery.`,
        },
        {
          title: `Timing, dose and redosing`,
          content: `1. Give the first dose **intravenously within 60 minutes before the skin incision**, ideally at induction of anaesthesia. Drugs requiring a slow infusion (vancomycin, fluoroquinolones) are started within 120 minutes before incision so that the infusion is complete. WHO advises administration within 120 minutes before incision while taking the half-life of the drug into account; CDC and the ASHP guideline specify 60 minutes for most agents.
2. When a tourniquet is used, give the dose and allow it to reach the tissues before the tourniquet is inflated.
3. Use a full therapeutic dose adjusted for weight: for cefazolin, 2 g IV for adults, 3 g for patients weighing 120 kg or more, and 30 mg/kg for children (ASHP 2013 guideline).
4. **Redose** during long operations: when the procedure exceeds two half-lives of the drug (for cefazolin, every 4 hours; for cefuroxime, every 4 hours; for metronidazole, redosing is usually not needed for typical operation lengths), and after major blood loss (more than about 1,500 mL in adults).
5. **Stop** prophylaxis at the end of the operation. WHO and CDC recommend against continuing prophylaxis after the incision is closed in the operating room, even in the presence of a drain. ASHP allows up to 24 hours, and some cardiac protocols up to 48 hours. There is no evidence that longer courses prevent SSI.`,
        },
        {
          title: `Choosing the agent`,
          content: `The drug should cover the organisms expected at the site, be safe and inexpensive, and ideally not be one needed for treating serious infections. First- and second-generation cephalosporins are the backbone of prophylaxis worldwide.

| Operation | Usual first choice | Severe beta-lactam allergy |
|---|---|---|
| Clean with implant (hernia mesh, orthopaedic, vascular) | Cefazolin 2 g IV | Clindamycin 900 mg IV, or vancomycin 15 mg/kg IV |
| Gastroduodenal, biliary (high risk) | Cefazolin 2 g IV | Clindamycin plus gentamicin, or clindamycin plus a fluoroquinolone |
| Appendicectomy, colorectal | Cefazolin 2 g IV plus metronidazole 500 mg IV; or cefuroxime 1.5 g plus metronidazole | Gentamicin (single dose, 5 mg/kg) plus metronidazole, or clindamycin plus gentamicin |
| Caesarean section | Cefazolin 2 g IV before incision | Clindamycin plus gentamicin |
| Head and neck through mucosa | Cefazolin plus metronidazole, or co-amoxiclav | Clindamycin |
| Known MRSA carrier, clean implant surgery | Add vancomycin 15 mg/kg IV to cefazolin | Vancomycin |

Ceftriaxone is widely used for prophylaxis in Nigeria because of availability and its long half-life. It is not the recommended first-line prophylactic agent in international guidelines: its broader Gram-negative spectrum is unnecessary for most clean operations, it lacks anaerobic cover for colorectal surgery, and its routine use drives resistance and C. difficile infection. Where cefazolin is genuinely unavailable, a unit protocol should define the alternative and keep it to a single preoperative dose.

Penicillin allergy labels are often inaccurate. Many patients labelled allergic tolerate cephalosporins, and cefazolin has a side chain distinct from penicillins. Guidelines differ on cefazolin after a history of penicillin anaphylaxis: ASHP 2013 and many local policies advise clindamycin or vancomycin, whereas more recent allergy guidance from the United States supports giving cefazolin because cross-reactivity is very low. Take a careful allergy history (what happened, how soon, how severe) and follow your unit policy.`,
        },
        {
          title: `Paediatric doses of common agents`,
          content: `| Drug | Child dose (IV, before incision) | Redosing interval in long cases |
|---|---|---|
| Cefazolin | 30 mg/kg (maximum adult dose) | 4 hours |
| Cefuroxime | 50 mg/kg | 4 hours |
| Metronidazole | 15 mg/kg | Not usually required |
| Gentamicin | 2.5 mg/kg (ASHP) | Not usually required |
| Clindamycin | 10 mg/kg | 6 hours |
| Vancomycin | 15 mg/kg, infused over at least 60 minutes | Not usually required |

These follow the ASHP/IDSA/SIS/SHEA 2013 guideline. Do not exceed the adult dose. Local formularies may differ in detail.`,
        },
      ],
    },
    {
      title: `Intraoperative Prevention`,
      content: `In the theatre, the aims are to keep the inoculum small, to keep the tissues healthy and well oxygenated, and to leave a wound that can heal without dead tissue, haematoma or dead space.`,
      subsections: [
        {
          title: `Hand and skin antisepsis`,
          content: `**Surgical hand preparation** may use either a suitable antimicrobial soap and water scrub or an alcohol-based hand rub; WHO considers them equivalent in efficacy. The first scrub of the day should include cleaning under the nails. Alcohol rubs save water and time, which matters where running water is unreliable. Remove rings and keep nails short.

**Patient skin preparation**: WHO and NICE recommend an **alcohol-based** antiseptic solution, preferably **chlorhexidine gluconate in alcohol**. The trial of Darouiche and colleagues (New England Journal of Medicine, 2010) found fewer SSIs with chlorhexidine–alcohol than with aqueous povidone-iodine in clean-contaminated surgery. Apply with friction from the incision site outwards, over a wide enough area to allow extension of the incision and drain sites.

Alcohol-based preparations are **flammable**. Allow them to dry completely (at least the time recommended by the manufacturer) and prevent pooling in the umbilicus, under the patient or beneath the drapes before using diathermy. On mucous membranes, the eye and the ear, use an aqueous preparation instead.`,
        },
        {
          title: `Normothermia, oxygen, fluids and glucose`,
          content: `**Normothermia**: keep the core temperature at or above 36 °C before, during and after surgery. The trial of Kurz and colleagues (New England Journal of Medicine, 1996) showed that colorectal surgery patients kept warm had about one third the SSI rate of those allowed to become mildly hypothermic, and a shorter hospital stay. Use forced-air warming, warmed intravenous and irrigation fluids, a warm theatre and covering of exposed parts, and measure temperature.

**Oxygen**: WHO recommends that adult patients under general anaesthesia with tracheal intubation receive an inspired oxygen fraction of 80% during surgery and, where feasible, for 2–6 hours afterwards. CDC also supports increased FiO2 in patients with normal pulmonary function. Subsequent trials and meta-analyses have been inconsistent, and NICE does not make this recommendation, so this is an area where guidelines differ.

**Fluids**: avoid both hypovolaemia (which reduces wound perfusion) and gross fluid overload (which causes tissue oedema). WHO suggests goal-directed fluid therapy intraoperatively.

**Glucose**: WHO recommends protocols for intensive perioperative blood glucose control in both diabetic and non-diabetic adults, without specifying a target. CDC recommends keeping glucose below 200 mg/dL (11.1 mmol/L) in all patients. Very tight control (for example, 4.5–6.0 mmol/L, the intensive arm of the NICE-SUGAR trial in critically ill patients) increased hypoglycaemia and, in that trial, mortality, without additional benefit. A practical target for most surgical patients is roughly 6–10 mmol/L, accepting up to about 11–12 mmol/L, and avoiding hypoglycaemia.`,
        },
        {
          title: `Surgical technique`,
          content: `Halsted's principles remain the most powerful intraoperative prevention measures:

- Handle tissues gently; avoid crushing skin edges with toothed forceps.
- Achieve careful haemostasis, using fine diathermy and fine ligatures rather than mass ligation or broad coagulation of fat, which leaves necrotic tissue.
- Remove devitalised tissue and foreign material; irrigate gross contamination.
- Eliminate dead space without strangulating tissue; avoid unnecessary drains, and when drains are used, bring them out through a separate stab incision and remove them as soon as they stop serving a purpose.
- Close the fascia with a slowly absorbable monofilament suture using the small-bites technique (suture length to wound length ratio of at least 4:1, bites about 5 mm from the edge and about 5 mm apart), which reduces both incisional hernia and wound complications.
- Prefer monofilament sutures to braided ones in contaminated fields.
- Minimise operating time without compromising safety.

**Antibacterial-coated sutures**: WHO and NICE support triclosan-coated sutures to reduce SSI, regardless of the type of surgery, but the FALCON trial in low- and middle-income countries found no reduction in SSI after abdominal surgery, and cost and availability limit their use in our setting.

**Wound protectors** (plastic ring-drape devices) received a conditional recommendation from WHO for clean-contaminated, contaminated and dirty abdominal surgery. The large UK ROSSINI trial (Pinkney and colleagues, BMJ 2013) found no reduction in SSI after laparotomy, so the evidence is conflicting.

**Wound irrigation**: WHO suggests considering irrigation of the incision with aqueous povidone-iodine before closure, particularly in clean and clean-contaminated wounds, and recommends against antibiotic irrigation. Saline irrigation removes debris but has not been proven to reduce SSI.

**Changing gloves and instruments**: after a contaminated phase (for example, completing a bowel anastomosis), the whole team changes gloves and uses a separate clean set of instruments for abdominal wall closure. The ChEETAh cluster-randomised trial (NIHR Global Surgery Unit, Lancet 2022), run in seven low- and middle-income countries including Nigeria, found that this simple, cheap step reduced SSI after abdominal surgery, and it should be part of every unit's routine.`,
        },
        {
          title: `Evidence from low- and middle-income trials`,
          content: `Most SSI guidelines rest on trials from high-income countries. Two large pragmatic trials by the NIHR Global Health Research Unit on Global Surgery, both recruiting in Nigeria and other African and Asian countries, now inform practice in settings like ours:

| Trial | Question | Main finding | Practical message |
|---|---|---|---|
| FALCON (Lancet 2021) | Alcoholic chlorhexidine versus aqueous povidone-iodine skin preparation; triclosan-coated versus uncoated sutures, in clean-contaminated and dirty abdominal surgery | Neither alcoholic chlorhexidine nor triclosan-coated sutures reduced SSI in this setting | The guideline preference for chlorhexidine–alcohol remains, but neither product should displace cheaper bundle elements; spend on reliability first |
| ChEETAh (Lancet 2022) | Routine change of gloves and instruments before abdominal wound closure | Fewer SSIs with glove and instrument change | Adopt it routinely: it costs little and works |

The lesson for a resident is that evidence is context-dependent. An intervention that works in a high-income trial may add little where SSI is driven by heavy contamination, late presentation and resistant organisms, while the cheapest behavioural measures (timely prophylaxis, clean closure instruments, normothermia) often give the greatest return.`,
        },
        {
          title: `Theatre environment and discipline`,
          content: `- Keep doors closed and limit the number of people and their movement; each door opening disturbs the airflow.
- Ensure correct sterilisation of instruments, with chemical and, ideally, biological indicators, and records that allow tracing of each set.
- Wear clean theatre attire, with hair fully covered and masks worn properly over the nose.
- Inspect drapes and gowns: once wet through, they no longer act as a barrier.
- Laminar airflow theatres have not been shown to reduce SSI after joint replacement in recent analyses, and WHO advises against installing them purely for SSI prevention; good conventional ventilation with adequate air changes is sufficient.
- Antimicrobial-impregnated incise drapes have not been shown to reduce SSI and WHO recommends against their use for that purpose.`,
        },
      ],
    },
    {
      title: `Wound Closure, Dressings and Surveillance`,
      content: `The way the wound is closed and cared for after surgery influences both the infection rate and how early infection is detected.`,
      subsections: [
        {
          title: `Closure of contaminated and dirty wounds`,
          content: `In clean and clean-contaminated operations, primary closure is the rule. In heavily contaminated or dirty wounds, such as faecal peritonitis, typhoid perforation with established peritonitis or a neglected traumatic wound, the skin and subcutaneous tissue are commonly left open and packed lightly, with the fascia closed. The wound is inspected after about 3–5 days, and if clean with healthy granulation, the skin is closed (**delayed primary closure**). Wounds that remain dirty heal by **secondary intention**. Trials comparing primary and delayed primary closure in contaminated abdominal wounds have given mixed results, and some surgeons close such wounds primarily with loosely placed interrupted sutures; delayed closure remains a reasonable and widely taught choice in our setting, where the consequences of a closed infected wound are severe.

Traumatic wounds should be thoroughly débrided and irrigated, and the patient's tetanus immunisation status checked, with toxoid and, for tetanus-prone wounds in incompletely immunised patients, human tetanus immunoglobulin. Clean lacerations presenting early can be closed primarily; heavily contaminated or late wounds and bite wounds (other than on the face) are generally left open or closed in delayed fashion.`,
        },
        {
          title: `Postoperative wound care`,
          content: `- Cover a primarily closed wound with a sterile, interactive dressing for the first 48 hours. WHO recommends against advanced dressings (such as silver-containing dressings) purely to prevent SSI.
- Use aseptic technique for any dressing change during this period; after 48 hours, the patient may shower.
- **Prophylactic negative pressure wound therapy (NPWT)** on primarily closed incisions in high-risk patients (for example, the obese, or after contaminated laparotomy) received a conditional recommendation from WHO. Its cost limits routine use, and it must not be confused with NPWT for open wounds.
- Do not continue prophylactic antibiotics because a drain is present; WHO recommends against this.
- Remove drains as soon as clinically indicated.
- Instruct patients and carers on the signs of infection and how to seek help after discharge.`,
        },
        {
          title: `Surveillance and feedback`,
          content: `Surveillance with regular feedback of SSI rates to surgeons was among the earliest interventions shown to reduce SSI: Cruse and Foord's ten-year study of over 60,000 wounds in Calgary, published in 1980, documented a fall in SSI rates after the introduction of surveillance and surgeon-specific feedback. Effective surveillance:

1. Uses standard CDC/NHSN definitions.
2. Continues after discharge, by clinic review, telephone or community health workers, for 30 days (90 days for selected implant procedures), because most SSIs present after the patient has gone home.
3. Records the wound class, ASA score, duration of operation, antibiotic timing and organism.
4. Feeds results back confidentially to each surgical team and to the theatre and infection prevention committee.
5. Drives audit of the bundle elements, such as the proportion of patients receiving prophylaxis within 60 minutes before incision.

Routine wound swabs of healthy wounds are not surveillance; they detect colonisation, not infection, and lead to inappropriate antibiotics.`,
        },
      ],
    },
    {
      title: `Clinical Features and Diagnosis`,
      content: `SSI is a clinical diagnosis. Most incisional SSIs present between the fifth and tenth postoperative days, often after discharge. Infections in the first 48 hours are unusual and should raise immediate concern for **group A streptococcal or clostridial infection**, which can progress to necrotising infection within hours. Organ/space infections such as intra-abdominal abscess typically present in the first two postoperative weeks, and implant infections may appear months later.`,
      subsections: [
        {
          title: `Symptoms and signs by level`,
          content: `**Superficial incisional SSI**: increasing pain at the wound after the initial improvement, erythema, swelling, warmth and induration around the incision, followed by discharge of pus, often through a gap between sutures. Fever is common but may be absent.

**Deep incisional SSI**: features above plus deeper tenderness and induration, palpable defect in the fascia, discharge from deep layers, or spontaneous separation of the wound. A sudden discharge of serosanguinous ("salmon pink" or "prune juice") fluid from a laparotomy wound, usually around the sixth to tenth day, is the classic warning of impending **fascial dehiscence** (burst abdomen).

**Organ/space SSI**: persistent or swinging pyrexia, tachycardia, prolonged ileus, abdominal or pelvic pain, diarrhoea or tenesmus with a pelvic collection, rising inflammatory markers, purulent or faeculent fluid in a drain, and sometimes a clean-looking wound. In a patient who is not progressing as expected after bowel surgery, assume an anastomotic leak or abscess until proven otherwise.

**Systemic features**: temperature above 38.5 °C or below 36 °C, heart rate above 110 per minute, hypotension, confusion, oliguria or rising lactate indicate sepsis and change management.`,
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Distinguishing features |
|---|---|
| Superficial SSI | Erythema and tenderness localised to the incision, pus, typically fifth to tenth day |
| Seroma | Painless fluctuant swelling, clear straw-coloured fluid, no erythema, no fever |
| Haematoma | Early swelling and bruising, dark blood on aspiration; may become infected |
| Stitch abscess | Small pustules confined to suture tracks, minimal surrounding inflammation |
| Allergic or contact dermatitis | Itching, erythema matching the outline of the dressing or tape, no tenderness or pus |
| Fat necrosis | Oily yellow discharge, especially in obese patients, often without systemic upset |
| Necrotising soft tissue infection | Pain out of proportion, rapidly spreading oedema beyond erythema, dusky skin, bullae, crepitus, systemic toxicity |
| Organ/space infection or anastomotic leak | Systemic signs and abdominal findings out of proportion to the wound |
| Fascial dehiscence | Serosanguinous discharge, palpable fascial gap, evisceration |
| Other causes of postoperative fever | Atelectasis or pneumonia, urinary or line infection, venous thromboembolism, drug fever, transfusion reaction |`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `- **Pus or tissue for Gram stain, culture and sensitivity**: obtain pus by aspiration or deep tissue sample after cleaning the skin, rather than a superficial swab, which grows skin colonisers. Send it before starting antibiotics if possible. The result guides targeted therapy, and the unit's cumulative results inform its prophylaxis and empirical treatment policies.
- **Full blood count**: leucocytosis supports infection; a very high or very low white cell count suggests severe sepsis.
- **C-reactive protein (CRP)**: rises after any surgery and peaks around the second to third postoperative day. A CRP that fails to fall or rises again after the third day suggests infection, and a low CRP after colorectal surgery has a useful negative predictive value for anastomotic leak. Procalcitonin is an alternative where available.
- **Blood cultures**: in patients with fever, rigors or sepsis.
- **Blood glucose, urea, electrolytes and creatinine**: for undiagnosed or poorly controlled diabetes and for organ dysfunction.
- **Serum lactate**: in suspected sepsis.
- **Ultrasound**: identifies subcutaneous collections, intra-abdominal and pelvic abscesses, and guides aspiration; inexpensive and widely available.
- **Contrast-enhanced CT**: the investigation of choice for suspected organ/space infection or anastomotic leak after abdominal surgery, and for planning percutaneous drainage.
- **Plain radiographs**: gas in soft tissues suggests a gas-forming infection; plain films are of limited value otherwise.
- **HIV test and CD4 count**: in patients with unexplained or recurrent infection, with consent.

Remember that wound swabs from healthy-looking wounds frequently grow coagulase-negative staphylococci and other skin organisms, which represent colonisation and do not need treatment.`,
        },
      ],
    },
    {
      title: `Management of Established SSI`,
      content: `The cornerstone of management is **source control**: open the wound, drain pus, remove dead tissue and foreign material, and allow the wound to heal from the base. Antibiotics are added when there is spreading cellulitis, systemic involvement, or deeper infection, and for patients at special risk. Antibiotics alone will not cure an undrained collection.`,
      subsections: [
        {
          title: `Superficial incisional SSI`,
          content: `1. Remove sutures or staples over the affected part of the incision and open the wound fully along its infected length.
2. Send pus for culture and sensitivity.
3. Probe gently to confirm that the fascia is intact; if it is not, treat as a deep SSI or impending dehiscence.
4. Irrigate with saline and débride any slough.
5. Dress the open wound with a moist dressing (saline gauze or another simple dressing) changed once or twice daily as the exudate requires, allowing healing by secondary intention, or close later by delayed suture once clean.
6. Give systemic antibiotics only if there is surrounding cellulitis or systemic involvement. The IDSA 2014 skin and soft tissue infection guideline suggests a short course of antibiotics in addition to opening the incision when there is erythema and induration extending more than 5 cm from the wound edge, a temperature above 38.5 °C, heart rate above 110 per minute, or white cell count above 12,000 per microlitre.
7. Choose the empirical antibiotic according to the operation: an antistaphylococcal agent after clean surgery of the trunk or limbs (for example, flucloxacillin, or a first-generation cephalosporin), and an agent covering Gram-negative organisms and anaerobes after operations on the gut or female genital tract (for example, co-amoxiclav, or a cephalosporin plus metronidazole). Adjust to culture results and local resistance patterns.
8. Check and control blood glucose.

Large open wounds that are clean may be managed with NPWT where available to speed closure and reduce the dressing burden.`,
        },
        {
          title: `Deep incisional SSI and fascial dehiscence`,
          content: `A deep SSI usually needs exploration under anaesthesia: open the wound, drain pus, excise necrotic fascia and subcutaneous fat, remove infected braided sutures where practicable, and leave the wound open. Give antibiotics guided by Gram stain and culture, and look for an underlying organ/space source such as an anastomotic leak.

**Burst abdomen (fascial dehiscence with evisceration)** is a surgical emergency:

1. Reassure the patient, lay them flat with hips and knees flexed, and cover the exposed bowel with sterile packs soaked in warm saline.
2. Give analgesia, start intravenous fluids, insert a nasogastric tube, and keep the patient nil by mouth.
3. Do not attempt to push the bowel back on the ward.
4. Return to theatre for washout, débridement of necrotic fascia, exclusion of an intra-abdominal cause (leak, abscess) and closure, usually by mass closure with interrupted or continuous monofilament sutures, with or without tension sutures, or temporary abdominal closure (such as a Bogotá bag or NPWT) when closure is impossible.

Risk factors include deep SSI, malnutrition, anaemia, raised intra-abdominal pressure (ileus, coughing, ascites), poor closure technique, jaundice, uraemia, malignancy and steroid use. Mortality is substantial, largely because of the underlying cause, and incisional hernia commonly follows.`,
        },
        {
          title: `Organ/space SSI`,
          content: `1. Resuscitate and start empirical broad-spectrum antibiotics covering Gram-negative organisms and anaerobes (for example, a third-generation cephalosporin plus metronidazole, or piperacillin–tazobactam, adjusted to local resistance and later to culture).
2. Image with contrast-enhanced CT (or ultrasound where CT is unavailable).
3. Drain localised collections percutaneously under image guidance where feasible.
4. Return to theatre for generalised peritonitis, an anastomotic leak with sepsis, a collection that cannot be drained percutaneously, or failure to improve within 24–48 hours of drainage.
5. At relaparotomy, wash out, control the source (resect and exteriorise a leaking anastomosis, or defunction it), and consider leaving the abdomen open for planned relook in severe faecal peritonitis.
6. Continue antibiotics for a short defined course after adequate source control; the STOP-IT trial (Sawyer and colleagues, 2015) showed that about four days of antibiotics after source control in complicated intra-abdominal infection was as effective as longer courses.`,
        },
        {
          title: `Necrotising soft tissue infection`,
          content: `Necrotising infection of the wound or abdominal wall, including necrotising fasciitis, is uncommon but lethal. Suspect it when pain is out of proportion to the visible signs, oedema extends beyond the erythema, the skin becomes dusky, purple or anaesthetic, there are bullae or crepitus, a thin grey "dishwater" discharge, or rapidly progressive systemic toxicity. Type I infection is polymicrobial (common after abdominal and perineal surgery); type II is caused by group A streptococci, sometimes with S. aureus; clostridial myonecrosis can follow contaminated wounds.

The diagnosis is clinical; imaging or scoring systems (such as the LRINEC score) must not delay surgery. Management is:

- Aggressive resuscitation in a high-dependency setting.
- Broad-spectrum intravenous antibiotics, including clindamycin to suppress toxin production, plus agents covering Gram-negatives, anaerobes and MRSA where prevalent.
- **Urgent radical surgical débridement** of all necrotic tissue back to bleeding, viable tissue, repeated every 24–48 hours until no further necrosis is found.
- Later reconstruction with skin grafts or flaps.

Delay in débridement is the main modifiable determinant of death.`,
        },
        {
          title: `Implant-associated infection`,
          content: `Infection of mesh, joint prostheses, vascular grafts or cardiac devices is difficult because of biofilm. Early infection (within a few weeks) with a stable implant may sometimes be salvaged by débridement, antibiotics and implant retention, with exchange of modular parts in arthroplasty. Late or chronic infection with a discharging sinus usually requires **removal of the implant**, with a one-stage or two-stage replacement depending on the organism and the site.

After hernia repair, infection of a large-pore monofilament polypropylene mesh can sometimes be controlled with drainage, NPWT and antibiotics, while infected multifilament or expanded polytetrafluoroethylene meshes almost always need removal. A chronic sinus months after mesh repair should be investigated with ultrasound or CT and a sinogram where helpful, and managed by surgical exploration and removal of the infected mesh.`,
        },
        {
          title: `Sternal and other site-specific SSIs`,
          content: `Deep sternal wound infection and mediastinitis after median sternotomy present with fever, sternal instability ("click") and discharge; management is débridement, removal of wires, NPWT and later muscle flap reconstruction. Infection after craniotomy may involve the bone flap, which is usually removed. Perineal wound infection after abdominoperineal resection is common and is reduced by flap closure of the perineum in irradiated patients. These are summarised here because they illustrate the general rule: drain, débride, remove foreign material, then reconstruct.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `Most superficial SSIs heal well with drainage and dressings within 2–6 weeks, depending on the size of the wound. Complications arise when infection is deep, extends to the organ space, involves an implant, or occurs in a compromised host.

| Complication | Comment |
|---|---|
| Sepsis and septic shock | From deep, organ/space or necrotising infection; requires resuscitation and source control |
| Fascial dehiscence | Most often between the sixth and tenth postoperative days; needs urgent closure |
| Incisional hernia | Deep SSI is among the strongest risk factors; repair is best delayed until the wound and patient have recovered, often 6–12 months |
| Enterocutaneous fistula | From infected collections communicating with bowel or an anastomosis; manage with SNAP principles (sepsis, nutrition, anatomy, procedure) |
| Chronic sinus | Usually from a retained foreign body (braided suture, mesh, swab); explore and remove |
| Implant loss, osteomyelitis | Require removal of the implant, prolonged antibiotics and staged reconstruction |
| Hypertrophic scarring, contracture | Particularly after healing by secondary intention in children and across joints |
| Antimicrobial adverse effects | Including C. difficile colitis and acquisition of resistant organisms |
| Death | Most likely with necrotising infection, anastomotic leak with peritonitis, and mediastinitis |

The prognosis of an SSI depends mainly on the depth of infection, the speed of source control and the physiological reserve of the patient. Long-term outcome is also shaped by whether a hernia, fistula or implant failure follows. Every SSI should be recorded and discussed at the departmental morbidity and mortality meeting so that preventable causes are identified.`,
    },
    {
      title: `Special Patient Groups`,
      content: `The principles of prevention and management are the same in all patients, but certain groups need adjustment of dosing, emphasis or technique.`,
      subsections: [
        {
          title: `Children`,
          content: `SSI rates in children are generally lower than in adults after comparable operations, but neonates, malnourished children and those with emergency abdominal operations (perforated appendix, typhoid perforation, intussusception with gangrene) are at high risk. Prophylactic antibiotic doses are calculated by weight and must not exceed adult doses; for example, cefazolin 30 mg/kg IV and metronidazole 15 mg/kg IV before incision. Hypothermia develops quickly in infants, so warming is particularly important. Many paediatric abdominal wounds can be closed with absorbable subcuticular sutures, avoiding painful suture removal. Children with perforated appendicitis need a therapeutic, not prophylactic, antibiotic course, which modern evidence supports keeping short when source control is good.`,
        },
        {
          title: `The elderly`,
          content: `Older patients have more comorbidity (diabetes, cardiovascular disease, malignancy), poorer nutrition, thinner skin and slower healing. Their response to infection may be muted: confusion, falls, poor oral intake or new atrial fibrillation may be the first sign of an SSI, and fever may be absent. Adjust doses of renally excreted drugs, such as gentamicin and vancomycin, for renal function, and prefer a single dose of aminoglycoside.`,
        },
        {
          title: `Pregnancy and caesarean section`,
          content: `Caesarean section is among the most frequently performed operations in Nigeria and a major contributor to SSI numbers. Prophylaxis with a single dose of cefazolin 2 g IV (3 g if 120 kg or more) is given **before skin incision**, rather than after cord clamping: WHO and the Royal College of Obstetricians and Gynaecologists support this, as it reduces maternal infection without evidence of harm to the baby. For a woman in labour or with ruptured membranes, some guidelines add azithromycin, based on the C/SOAP trial (Tita and colleagues, NEJM 2016). Vaginal cleansing with povidone-iodine before caesarean section in women in labour is supported by Cochrane review evidence. Obesity, prolonged labour, chorioamnionitis, multiple vaginal examinations and emergency surgery increase risk. Avoid drugs contraindicated in pregnancy when choosing treatment for an established infection (for example, tetracyclines and, as far as possible, aminoglycosides for prolonged courses).`,
        },
        {
          title: `Obesity, diabetes and immunosuppression`,
          content: `- **Obesity**: increase the prophylactic dose (cefazolin 3 g for 120 kg or more), redose appropriately, avoid deep dead spaces, consider prophylactic NPWT for high-risk incisions, and be meticulous with fascial closure.
- **Diabetes**: place diabetic patients first on the operating list where possible, use a variable-rate insulin infusion for major surgery when the patient will miss more than one meal, and monitor glucose closely after surgery when infection risk and stress hyperglycaemia are greatest.
- **Immunosuppression**: patients on long-term corticosteroids need perioperative steroid cover and have impaired healing; patients with advanced HIV infection or on chemotherapy may present with minimal inflammation. Maintain a low threshold for imaging and exploration.`,
        },
      ],
    },
    {
      title: `SSI Prevention in Resource-Limited Settings`,
      content: `Most of the measures that prevent SSI are cheap. Timing a single dose of an inexpensive antibiotic correctly, not shaving with a razor, using alcohol-based skin preparation, keeping patients warm, handling tissues gently and stopping antibiotics at the end of the operation cost little or save money. The expensive interventions (NPWT, triclosan sutures, wound protectors) have the weakest evidence and the least relevance to most of our patients. The priorities in our hospitals are therefore reliability and discipline rather than technology.`,
      subsections: [
        {
          title: `The SSI prevention bundle`,
          content: `A bundle is a small set of evidence-based measures that, when applied together and reliably to every patient, achieve more than each one alone. A practical bundle for a Nigerian surgical unit includes:

1. Patient bath or shower before surgery.
2. No hair removal, or clipping only, on the day of surgery.
3. Correct antibiotic, correct dose, given within 60 minutes before incision, redosed in long operations, and stopped at the end of surgery.
4. Alcohol-based chlorhexidine skin preparation, allowed to dry.
5. Normothermia throughout the perioperative period.
6. Blood glucose control in all patients.
7. Good surgical technique, with glove change and clean instruments for closure of contaminated abdominal wounds.
8. Sterile dressing kept on for 48 hours and changed aseptically.
9. Surveillance with feedback.

Compliance with each element should be audited. A bundle that is written on a poster but not measured rarely changes outcomes.`,
        },
        {
          title: `The WHO Surgical Safety Checklist`,
          content: `The WHO Surgical Safety Checklist, introduced in 2008 and evaluated in eight hospitals in high- and low-income countries (Haynes and colleagues, NEJM 2009), was associated with reductions in complications, including SSI, and in deaths. Among its items, the "time out" before skin incision explicitly asks whether antibiotic prophylaxis has been given within the last 60 minutes, and the team confirms sterility of instruments. The checklist works best when used genuinely, read aloud with the whole team, rather than ticked afterwards.`,
        },
        {
          title: `Practical adaptations and stewardship`,
          content: `- **Sterilisation**: protect the central sterile services department; validate autoclave cycles with indicator tapes and, where possible, biological indicators; keep a backup power supply for autoclaves, and never use instruments whose processing is uncertain.
- **Water and hand hygiene**: when running water is unreliable, alcohol-based hand rub (which can be produced locally using the WHO formulation) provides effective surgical hand antisepsis.
- **Antibiotic stewardship**: write a unit prophylaxis protocol based on local culture data; make cefazolin (or an agreed alternative) available in theatre; give the dose in theatre, not on the ward; and stop it at closure. Audit and challenge habits such as routine five-day postoperative ceftriaxone and metronidazole after clean operations.
- **Improvised NPWT**: low-cost systems using sterile gauze or foam, an occlusive film and wall or portable suction have been described and used in African centres for open wounds. They require careful monitoring of the seal and suction.
- **Post-discharge follow-up**: use telephone calls, text messages or a simple wound review clinic around the second week, and teach patients the signs of infection.
- **Laboratory support**: send pus for culture, even when the result arrives late, so that the unit builds its own antibiogram.
- **Patient education**: delayed presentation of SSI is common; patients should know when to return.`,
        },
        {
          title: `A worked approach to the opening case`,
          content: `The patient with the infected laparotomy wound after typhoid perforation had a class IV (dirty-infected) operation, so he needed a therapeutic course of antibiotics covering enteric Gram-negatives and anaerobes, and the skin might reasonably have been left open for delayed primary closure. On the fifth day, the appropriate response is to open the wound fully, send pus for culture, check that the fascia is intact, and give antibiotics because of his fever. The serosanguinous discharge on the eighth day warns of impending fascial dehiscence; he should be examined for a fascial gap, kept nil by mouth, and prepared for theatre, where an intra-abdominal collection or leak at the ileal repair must be excluded. Ultrasound or CT is indicated if he remains septic. His nutrition, anaemia and glucose must be corrected. His case should be reviewed at the departmental audit, with attention to antibiotic timing, skin closure decisions and suture technique.`,
        },
      ],
    },
  ],

  keyPoints: [
    `SSI is infection of the incision or of the organ/space operated on, within 30 days of surgery, or 90 days for specified implant procedures (NHSN).`,
    `The CDC/NHSN definitions classify SSI as superficial incisional (skin and subcutaneous tissue), deep incisional (fascia and muscle) or organ/space; classify by the deepest level involved.`,
    `SSI is the commonest healthcare-associated infection in low- and middle-income countries; GlobalSurg found SSI after gastrointestinal surgery in 23.2% of patients in low-income countries.`,
    `Risk is proportional to bacterial dose and virulence and inversely proportional to host resistance; a foreign body reduces the inoculum needed for infection enormously.`,
    `Wound class (clean, clean-contaminated, contaminated, dirty-infected) and the NNIS index (ASA 3 or more, contaminated or dirty wound, long operation) predict SSI risk.`,
    `Prophylactic antibiotics are given IV within 60 minutes before incision (120 minutes for vancomycin), redosed in long operations or after major blood loss, and stopped at the end of surgery.`,
    `Cefazolin is the first-line prophylactic agent for most operations, with metronidazole added for colorectal and appendiceal surgery; routine ceftriaxone prophylaxis is not recommended.`,
    `Do not remove hair; if necessary, use clippers. Never use razors.`,
    `Use alcohol-based chlorhexidine skin preparation and let it dry before using diathermy.`,
    `Maintain normothermia, adequate oxygenation, fluid balance and glucose control in all patients, diabetic or not.`,
    `Good surgical technique (haemostasis, gentle handling, removal of dead tissue, monofilament sutures, small-bites fascial closure) is the most important intraoperative measure.`,
    `Established SSI is treated by opening and draining the wound; antibiotics are added for cellulitis, systemic signs, deep infection or high-risk patients.`,
    `Pain out of proportion, rapidly spreading oedema and systemic toxicity suggest necrotising infection, which needs urgent radical débridement.`,
    `Surveillance with post-discharge follow-up and feedback to surgeons reduces SSI rates.`,
  ],

  examTips: [
    `When asked to classify a wound, state the class, define it, and give its approximate SSI risk; when asked about SSI levels, use the CDC/NHSN terms superficial incisional, deep incisional and organ/space.`,
    `In any question on prophylaxis, cover the five elements: indication, choice of agent, dose (weight-adjusted), timing (within 60 minutes before incision) and duration (single dose, redose in long cases, stop at closure).`,
    `Distinguish prophylaxis from treatment: a perforated viscus with pus needs a therapeutic course, not prophylaxis.`,
    `Quote landmark evidence accurately: Classen 1992 for timing, Kurz 1996 for normothermia, Darouiche 2010 for chlorhexidine–alcohol, Cruse and Foord 1980 for surveillance, Haynes 2009 for the checklist, and ChEETAh 2022 for glove and instrument change in low- and middle-income settings.`,
    `For an essay on prevention, organise your answer as preoperative, intraoperative and postoperative measures, and patient, operative and environmental factors; examiners reward structure.`,
    `Mention guideline disagreement where it exists (supplemental oxygen, wound protectors, mechanical bowel preparation with oral antibiotics, prophylaxis duration); it shows maturity.`,
    `In a postoperative fever question, work through the differential by time since surgery and always examine the wound, chest, urine, lines and calves.`,
  ],

  clinicalPearls: [
    `An SSI within the first 48 hours is a group A streptococcal or clostridial infection until proven otherwise; examine the wound immediately and widely.`,
    `A salmon-pink serosanguinous discharge from a laparotomy wound around the seventh day means the fascia is giving way; do not dismiss it as a wound infection.`,
    `A swinging fever and prolonged ileus after bowel surgery with a clean wound is an anastomotic leak or abscess until a CT scan says otherwise.`,
    `A wound that is opened and drained adequately usually settles without antibiotics; a collection that is not drained will not settle with them.`,
    `Prophylaxis given on return to the ward is almost useless: the bacteria entered the wound in theatre.`,
    `A chronic discharging sinus months after surgery usually has a foreign body at its base: a braided suture, an infected mesh or a retained swab.`,
    `If pain is far worse than the wound looks, mark the edge of the erythema and look again within a few hours; necrotising infection outruns its skin signs.`,
    `A positive swab from a healthy-looking wound is colonisation; treat the patient, not the swab.`,
  ],

  commonMistakes: [
    `Giving the prophylactic antibiotic after the incision, at the end of surgery, or on the ward, instead of within 60 minutes before incision.`,
    `Continuing "prophylactic" antibiotics for five days or until drains or sutures are removed, which adds cost, side effects and resistance without benefit.`,
    `Shaving the operative site with a razor, especially the night before surgery.`,
    `Using diathermy before an alcohol-based skin preparation has dried, risking an operating-theatre fire.`,
    `Treating a wound abscess with antibiotics alone without opening and draining it.`,
    `Taking a superficial swab of a wound rather than sending pus or tissue, and then treating skin colonisers.`,
    `Missing an organ/space infection because the incision looks clean.`,
    `Pushing eviscerated bowel back on the ward or delaying theatre in a burst abdomen.`,
    `Using standard antibiotic doses in morbidly obese patients and failing to redose in long operations.`,
  ],

  references: [
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: World Health Organization; 2018.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surg. 2017;152(8):784–791.`,
    `National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment. NICE guideline NG125. London: NICE; 2019 (updated 2020).`,
    `Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.`,
    `Horan TC, Gaynes RP, Martone WJ, Jarvis WR, Emori TG. CDC definitions of nosocomial surgical site infections, 1992: a modification of CDC definitions of surgical wound infections. Infect Control Hosp Epidemiol. 1992;13(10):606–608.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.`,
    `Allegranzi B, Bagheri Nejad S, Combescure C, et al. Burden of endemic health-care-associated infection in developing countries: systematic review and meta-analysis. Lancet. 2011;377(9761):228–241.`,
    `Classen DC, Evans RS, Pestotnik SL, Horn SD, Menlove RL, Burke JP. The timing of prophylactic administration of antibiotics and the risk of surgical-wound infection. N Engl J Med. 1992;326(5):281–286.`,
    `Kurz A, Sessler DI, Lenhardt R. Perioperative normothermia to reduce the incidence of surgical-wound infection and shorten hospitalization. N Engl J Med. 1996;334(19):1209–1215.`,
    `Darouiche RO, Wall MJ Jr, Itani KM, et al. Chlorhexidine–alcohol versus povidone–iodine for surgical-site antisepsis. N Engl J Med. 2010;362(1):18–26.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10–e52.`,
    `Culver DH, Horan TC, Gaynes RP, et al. Surgical wound infection rates by wound class, operative procedure, and patient risk index. Am J Med. 1991;91(3B):152S–157S.`,
    `Cruse PJ, Foord R. The epidemiology of wound infection: a 10-year prospective study of 62,939 wounds. Surg Clin North Am. 1980;60(1):27–40.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `NIHR Global Research Health Unit on Global Surgery. Reducing surgical site infections in low-income and middle-income countries (FALCON): a pragmatic, multicentre, stratified, randomised controlled trial. Lancet. 2021.`,
    `NIHR Global Research Health Unit on Global Surgery. Routine sterile glove and instrument change at the time of abdominal wound closure to prevent surgical site infection (ChEETAh): a pragmatic, cluster-randomised trial in seven low-income and middle-income countries. Lancet. 2022.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on surgical infection and wound healing.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old woman had an open appendicectomy for an inflamed, non-perforated appendix. On the fifth postoperative day the wound is red and tender and pus drains from between two skin sutures. On probing, the external oblique aponeurosis is intact and there is no intra-abdominal tenderness. How should this infection be classified?`,
      options: [
        `Deep incisional SSI`,
        `Superficial incisional SSI`,
        `Organ/space SSI`,
        `Stitch abscess, not counted as SSI`,
        `Cellulitis, not meeting the SSI definition`,
      ],
      correctAnswer: 1,
      explanation: `Purulent drainage from the skin and subcutaneous layer of the incision within 30 days, with intact fascia, meets the CDC/NHSN definition of superficial incisional SSI. Deep incisional SSI requires involvement of fascia or muscle, which is excluded by the intact aponeurosis. Organ/space SSI would need infection deeper than the fascia, such as a pelvic abscess. A stitch abscess is confined to suture points with minimal inflammation, and the frank pus here exceeds simple cellulitis.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man undergoes laparotomy 36 hours after the onset of severe epigastric pain. A perforated duodenal ulcer is found with purulent fluid throughout the peritoneal cavity. How should this operative wound be classified?`,
      options: [
        `Clean`,
        `Clean-contaminated`,
        `Contaminated`,
        `Dirty-infected`,
        `Clean with implant`,
      ],
      correctAnswer: 3,
      explanation: `A perforated viscus with established purulent peritonitis is the definition of a dirty-infected (class IV) wound, which carries the highest SSI risk and requires a therapeutic antibiotic course. A clean-contaminated wound involves controlled entry into the gut without unusual contamination, as in elective gastrectomy. A contaminated wound involves fresh gross spillage or acute non-purulent inflammation; the presence of pus and a 36-hour delay move this into the dirty category.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old man is scheduled for elective open inguinal hernia repair with polypropylene mesh. The protocol prescribes cefazolin 2 g IV. When should it be given to be most effective?`,
      options: [
        `Within 60 minutes before the skin incision`,
        `On call from the ward, about 2–3 hours before incision`,
        `Immediately after the skin incision`,
        `At the time of mesh placement`,
        `At skin closure, so that levels persist after surgery`,
      ],
      correctAnswer: 0,
      explanation: `The aim is effective tissue concentration at the moment of contamination, which begins at incision. Guidelines (CDC, ASHP) recommend giving cefazolin within 60 minutes before incision, ideally at induction. Classen and colleagues showed higher SSI rates when antibiotics were given too early or after incision. Giving the drug at mesh placement or closure leaves tissues unprotected during the period of contamination, and doses given hours before incision may have fallen below effective levels.`,
    },
    {
      id: 'q4',
      question: `During an elective pancreatoduodenectomy, cefazolin 2 g IV was given 30 minutes before incision. Four hours after incision the operation is still in progress, and the estimated blood loss is 800 mL. What is the most appropriate action regarding prophylaxis?`,
      options: [
        `Give nothing further; a single preoperative dose is sufficient`,
        `Give a second dose only at skin closure`,
        `Switch to ceftriaxone 1 g IV because of the long operation`,
        `Plan cefazolin 1 g IV 8-hourly for five days after surgery`,
        `Give a further dose of cefazolin 2 g IV now`,
      ],
      correctAnswer: 4,
      explanation: `Prophylactic antibiotics should be redosed when an operation exceeds about two half-lives of the drug; for cefazolin the recommended interval is 4 hours (ASHP 2013). Redosing is also indicated for blood loss over about 1,500 mL, which has not yet occurred. Waiting until closure leaves tissues inadequately protected during the remaining operation. Switching to ceftriaxone is unnecessary, and a five-day postoperative course adds no protection while increasing resistance and adverse effects.`,
    },
    {
      id: 'q5',
      question: `A 52-year-old man with a hairy abdomen is to undergo elective laparotomy tomorrow. The ward nurse asks how to prepare his skin. What is the best advice regarding hair removal?`,
      options: [
        `Shave the abdomen with a razor tonight so that the skin is clean in the morning`,
        `Shave with a razor in theatre immediately before skin preparation`,
        `Leave the hair, or use electric clippers on the day of surgery if removal is needed`,
        `Apply a depilatory cream one week before surgery`,
        `Shave with a razor on the ward on the morning of surgery`,
      ],
      correctAnswer: 2,
      explanation: `WHO, CDC and NICE advise against routine hair removal; if it is needed, clippers should be used close to the time of surgery. Razors cause microscopic skin cuts that become colonised, and razor shaving, especially the night before, increases SSI. Shaving in theatre still causes these abrasions. Depilatory creams are an acceptable alternative but are applied close to surgery, not a week before, and can irritate the skin.`,
    },
    {
      id: 'q6',
      question: `An audit in your hospital shows that the theatre uses aqueous povidone-iodine for skin preparation. Which skin preparation do the WHO and NICE guidelines recommend for most clean and clean-contaminated operations on intact skin?`,
      options: [
        `Chlorhexidine gluconate in alcohol`,
        `Aqueous povidone-iodine`,
        `Aqueous chlorhexidine gluconate`,
        `Hydrogen peroxide`,
        `Cetrimide with chlorhexidine (aqueous)`,
      ],
      correctAnswer: 0,
      explanation: `Alcohol-based antiseptics, preferably chlorhexidine in alcohol, are recommended by WHO and NICE because they produce rapid and sustained reductions in skin flora; Darouiche and colleagues found fewer SSIs with chlorhexidine–alcohol than aqueous povidone-iodine. Aqueous preparations are reserved for mucous membranes or where alcohol is contraindicated. Hydrogen peroxide and cetrimide mixtures are cleaning agents, not recommended operative skin antiseptics. Alcohol preparations must dry before diathermy is used.`,
    },
    {
      id: 'q7',
      question: `A 60-year-old man with type 2 diabetes is undergoing a right hemicolectomy. Which perioperative blood glucose strategy best reduces his risk of SSI while remaining safe?`,
      options: [
        `Tight control at 4.5–6.0 mmol/L with an insulin infusion`,
        `No monitoring if his preoperative HbA1c was satisfactory`,
        `Keep glucose below about 10–11 mmol/L (180–200 mg/dL) and avoid hypoglycaemia`,
        `Accept glucose up to 15 mmol/L as a normal stress response`,
        `Monitor glucose only if he develops a wound infection`,
      ],
      correctAnswer: 2,
      explanation: `Hyperglycaemia impairs neutrophil function and increases SSI in diabetic and non-diabetic patients. CDC recommends glucose below 200 mg/dL (11.1 mmol/L), and WHO supports glucose control protocols for all. Very tight targets, as tested in NICE-SUGAR, increased hypoglycaemia without added benefit. Accepting 15 mmol/L tolerates harmful hyperglycaemia. A satisfactory HbA1c does not remove the risk of perioperative stress hyperglycaemia, so monitoring is still required throughout surgery and recovery.`,
    },
    {
      id: 'q8',
      question: `On the sixth day after laparotomy, a 48-year-old man has a temperature of 38.8 °C and a pulse of 115 per minute. The wound is erythematous for about 7 cm on each side, and pus drains when sutures are removed. The fascia is intact and the abdomen is soft. What is the most appropriate management?`,
      options: [
        `Oral antibiotics alone, leaving the sutures in place`,
        `Open and drain the wound with dressings, without antibiotics`,
        `Urgent relaparotomy`,
        `Hot compresses and observation for 48 hours`,
        `Open and drain the wound, send pus for culture, and give systemic antibiotics`,
      ],
      correctAnswer: 4,
      explanation: `Opening and draining the wound is the cornerstone of treating superficial SSI. The IDSA guideline advises adding systemic antibiotics when there is erythema more than 5 cm from the wound edge, temperature above 38.5 °C or heart rate above 110, all present here. Drainage without antibiotics is appropriate only for localised infection. Antibiotics alone fail to treat an undrained collection. Relaparotomy is not indicated with intact fascia and a soft abdomen.`,
    },
    {
      id: 'q9',
      question: `A 65-year-old woman is seven days after an anterior resection with primary anastomosis. She has a swinging fever, prolonged ileus and lower abdominal tenderness. Her wound looks clean, and her CRP has risen from 90 mg/L on the fourth day to 210 mg/L. What is the most appropriate next investigation?`,
      options: [
        `Swab of the wound for culture`,
        `Contrast-enhanced CT of the abdomen and pelvis`,
        `Erect chest radiograph`,
        `Plain abdominal radiograph`,
        `Serum procalcitonin before deciding further`,
      ],
      correctAnswer: 1,
      explanation: `Persistent fever, ileus and a rising CRP after the third postoperative day, with a clean wound, suggest organ/space SSI such as an anastomotic leak or pelvic abscess. Contrast-enhanced CT is the investigation of choice and guides percutaneous drainage or relaparotomy. A wound swab is irrelevant to a deep collection. Plain and chest radiographs are insensitive after recent laparotomy because residual free gas is expected. Procalcitonin adds little and delays definitive imaging.`,
    },
    {
      id: 'q10',
      question: `Thirty-six hours after an emergency laparotomy for faecal peritonitis, a patient complains of severe wound pain. The skin around the wound is dusky with bullae, there is crepitus, a thin grey discharge, and the blood pressure is 85/50 mmHg. What is the most appropriate management?`,
      options: [
        `Broad-spectrum antibiotics and review in 24 hours`,
        `MRI of the abdominal wall to confirm the diagnosis`,
        `Bedside removal of skin sutures and daily dressings`,
        `Resuscitation, broad-spectrum antibiotics including clindamycin, and urgent radical surgical débridement`,
        `Hyperbaric oxygen therapy before any surgery`,
      ],
      correctAnswer: 3,
      explanation: `Early pain, dusky skin, bullae, crepitus, dishwater discharge and shock indicate necrotising soft tissue infection. Treatment is resuscitation, broad-spectrum antibiotics with clindamycin for toxin suppression, and urgent radical débridement back to viable tissue, repeated as needed. Antibiotics alone or delayed review allow rapid progression and death. MRI should never delay surgery when the diagnosis is clinically clear. Bedside opening is inadequate, and hyperbaric oxygen is unproven and must not postpone débridement.`,
    },
    {
      id: 'q11',
      question: `A 68-year-old man is listed for elective total hip replacement. Preoperative screening shows nasal carriage of methicillin-sensitive Staphylococcus aureus. Which measure is most appropriate to reduce his SSI risk?`,
      options: [
        `No action, because the organism is methicillin-sensitive`,
        `Oral ciprofloxacin for one week before surgery`,
        `Intranasal mupirocin ointment, with or without chlorhexidine body washes, before surgery`,
        `Postpone surgery until three consecutive nasal swabs are negative`,
        `IV vancomycin for five days after surgery`,
      ],
      correctAnswer: 2,
      explanation: `WHO recommends intranasal mupirocin, with or without chlorhexidine body wash, for known S. aureus carriers undergoing cardiothoracic and orthopaedic surgery; Bode and colleagues showed fewer S. aureus infections after decolonisation. Methicillin-sensitive carriage still increases risk, so doing nothing is wrong. Ciprofloxacin does not reliably decolonise the nose and promotes resistance. Postponing surgery for repeated negative swabs is unnecessary, and prolonged postoperative vancomycin is not prophylaxis.`,
    },
    {
      id: 'q12',
      question: `A 29-year-old woman at term is having an elective caesarean section. She has no drug allergies and weighs 78 kg. What is the most appropriate antibiotic prophylaxis?`,
      options: [
        `Cefazolin 2 g IV before skin incision`,
        `Cefazolin 2 g IV after the umbilical cord is clamped`,
        `Ceftriaxone and metronidazole IV for five days after surgery`,
        `Oral amoxicillin for seven days after surgery`,
        `No prophylaxis because the operation is elective`,
      ],
      correctAnswer: 0,
      explanation: `Caesarean section is a clean-contaminated operation, and prophylaxis reduces maternal wound infection and endometritis even when elective. WHO and the RCOG recommend giving the antibiotic before skin incision rather than after cord clamping, which reduces maternal infection without evidence of neonatal harm. A five-day IV course or a week of oral amoxicillin adds no benefit over a single dose and promotes resistance. Omitting prophylaxis is wrong.`,
    },
    {
      id: 'q13',
      question: `A 34-year-old woman weighing 132 kg is to undergo an elective open ventral hernia repair with mesh. What is the most appropriate prophylactic dose of cefazolin, given IV before incision?`,
      options: [
        `1 g`,
        `1.5 g`,
        `2 g`,
        `3 g`,
        `4 g`,
      ],
      correctAnswer: 3,
      explanation: `Obesity reduces tissue antibiotic concentrations when standard doses are given. The ASHP/IDSA/SIS/SHEA guideline recommends cefazolin 2 g for adults and 3 g for patients weighing 120 kg or more. One gram, the dose used in older protocols, is inadequate for this patient, and 2 g is the standard adult dose for patients under 120 kg. Four grams exceeds recommended single prophylactic dosing without evidence of extra benefit.`,
    },
    {
      id: 'q14',
      question: `A 50-year-old man with a documented history of anaphylaxis to penicillin is to undergo open reduction and internal fixation of a closed tibial fracture. Your hospital follows the ASHP 2013 guideline, which advises avoiding beta-lactams after immediate-type penicillin reactions. What is the most appropriate prophylactic antibiotic?`,
      options: [
        `Cefazolin 2 g IV`,
        `Clindamycin 900 mg IV`,
        `Co-amoxiclav 1.2 g IV`,
        `Metronidazole 500 mg IV`,
        `No prophylaxis because the fracture is closed`,
      ],
      correctAnswer: 1,
      explanation: `Internal fixation is clean surgery with an implant, so prophylaxis is indicated, and omitting it is wrong. Under the ASHP 2013 guideline, patients with immediate-type penicillin allergy receive clindamycin or vancomycin to cover staphylococci and streptococci. Co-amoxiclav contains a penicillin and is contraindicated. Metronidazole covers only anaerobes. Newer allergy guidance permits cefazolin after penicillin anaphylaxis because its side chain differs, but the unit policy stated here excludes it.`,
    },
    {
      id: 'q15',
      question: `A trial shows that patients allowed to become mildly hypothermic during colorectal surgery have more SSIs than those actively warmed. Which mechanism best explains this finding?`,
      options: [
        `Bacteria multiply faster in cooler tissue`,
        `Hypothermia increases neutrophil oxidative killing`,
        `Hypothermia reduces the need for blood transfusion`,
        `Hypothermia causes peripheral vasodilation and wound oedema`,
        `Thermoregulatory vasoconstriction lowers subcutaneous oxygen tension and impairs neutrophil oxidative killing`,
      ],
      correctAnswer: 4,
      explanation: `Mild hypothermia triggers thermoregulatory vasoconstriction, which reduces subcutaneous perfusion and oxygen tension. Neutrophil oxidative killing depends on tissue oxygen, so bacterial clearance is impaired; collagen deposition is also reduced. Kurz and colleagues showed about one third the SSI rate in warmed patients. Bacteria do not multiply faster in cool tissue, hypothermia reduces rather than increases oxidative killing, it increases bleeding and transfusion, and it causes vasoconstriction, not vasodilation.`,
    },
    {
      id: 'q16',
      question: `After an uncomplicated elective open mesh inguinal hernia repair, a senior colleague prescribes IV ceftriaxone for five days "because there is a mesh". What does the evidence support?`,
      options: [
        `Five days of antibiotics significantly reduces mesh infection`,
        `Antibiotics should continue for 48 hours whenever an implant is used`,
        `Antibiotics should continue until the drain is removed`,
        `Antibiotics should continue until the sutures are removed`,
        `A single preoperative dose is sufficient; prolonged courses add no benefit and increase harm`,
      ],
      correctAnswer: 4,
      explanation: `WHO and CDC recommend stopping prophylaxis at the end of the operation, including when implants or drains are present; ASHP allows up to 24 hours at most. There is no evidence that longer courses prevent mesh infection, while they increase cost, adverse reactions, C. difficile infection and resistance. The 48-hour, drain-based and suture-based rules reflect habit rather than evidence, and ceftriaxone is not a recommended first-line prophylactic agent anyway.`,
    },
    {
      id: 'q17',
      question: `On the eighth day after an emergency laparotomy, a 55-year-old man's dressing is soaked with pink serous fluid. When the dressing is removed, loops of small bowel are visible in the wound. What is the most appropriate immediate step?`,
      options: [
        `Gently replace the bowel and strap the abdomen with adhesive tape`,
        `Cover the bowel with warm saline-soaked sterile packs, resuscitate, and arrange urgent return to theatre`,
        `Apply negative pressure wound therapy on the ward`,
        `Manage with daily dressings and allow healing by secondary intention`,
        `Obtain a CT scan before deciding on management`,
      ],
      correctAnswer: 1,
      explanation: `This is a burst abdomen, a surgical emergency. The bowel is protected with warm saline-soaked sterile packs, the patient is reassured, given analgesia, fluids and a nasogastric tube, and taken urgently to theatre for washout, exclusion of a leak or abscess, and closure. Replacing bowel on the ward risks injury and contamination. NPWT directly on exposed bowel is unsafe without theatre assessment. CT delays definitive treatment and dressings alone are inappropriate.`,
    },
    {
      id: 'q18',
      question: `A 70-year-old woman, ASA 3, undergoes elective right hemicolectomy without spillage. The operation takes longer than the 75th percentile for that procedure. What is her NNIS risk index score?`,
      options: [
        `2`,
        `0`,
        `1`,
        `3`,
        `4`,
      ],
      correctAnswer: 0,
      explanation: `The NNIS index adds one point each for ASA 3 or higher, wound class III or IV, and operation duration above the 75th percentile for that procedure. She scores one point for ASA 3 and one for the long operation; an elective colectomy without spillage is clean-contaminated (class II), which scores no point. Her score is therefore 2. The index ranges from 0 to 3, so 4 is impossible, and 3 wrongly counts the wound class.`,
    },
    {
      id: 'q19',
      question: `Four months after an open inguinal hernia repair with a multifilament polyester mesh, a 58-year-old man presents with a persistent discharging sinus in the scar that has recurred despite three courses of oral antibiotics. Ultrasound shows fluid around the mesh. What is the most appropriate management?`,
      options: [
        `Cauterise the sinus with silver nitrate`,
        `A further six-week course of oral antibiotics`,
        `Surgical exploration with removal of the infected mesh`,
        `Simple incision and drainage of the sinus`,
        `Observation, as the sinus will close spontaneously`,
      ],
      correctAnswer: 2,
      explanation: `A chronic sinus with peri-mesh fluid indicates biofilm infection of the mesh. Multifilament meshes harbour bacteria in their interstices and almost never clear with antibiotics, so exploration and removal of the infected mesh is required. Repeated antibiotic courses have already failed and cannot eradicate biofilm. Silver nitrate treats granulation, not deep infection. Incision and drainage alone leaves the foreign body in place, and the sinus will not close spontaneously.`,
    },
    {
      id: 'q20',
      question: `A 40-year-old woman develops a wound infection with pus on the sixth day after total thyroidectomy. Which organism is most likely to be isolated?`,
      options: [
        `Escherichia coli`,
        `Bacteroides fragilis`,
        `Pseudomonas aeruginosa`,
        `Staphylococcus aureus`,
        `Enterococcus faecalis`,
      ],
      correctAnswer: 3,
      explanation: `Thyroidectomy is a clean operation; no hollow viscus is entered, so SSIs arise from the patient's skin flora, and Staphylococcus aureus is the commonest cause of SSI after clean surgery worldwide. Escherichia coli, Bacteroides fragilis and Enterococcus faecalis are gut organisms that cause SSI after gastrointestinal, appendiceal or colorectal surgery. Pseudomonas aeruginosa is more associated with prolonged hospital stay, burns and moist dressings than with early clean-wound infection.`,
    },
    {
      id: 'q21',
      question: `On the fourth day after a mastectomy, a routine swab of the healing wound grows coagulase-negative staphylococci. The patient is afebrile and the wound is dry with no erythema or tenderness. What is the most appropriate action?`,
      options: [
        `Start IV vancomycin`,
        `Continue routine wound care without antibiotics`,
        `Open the wound to look for a collection`,
        `Repeat the swab daily until it is negative`,
        `Change to a silver-impregnated dressing`,
      ],
      correctAnswer: 1,
      explanation: `SSI is a clinical diagnosis. Coagulase-negative staphylococci are normal skin flora, and their growth from a clinically healthy wound represents colonisation, not infection, so no treatment is needed. Starting vancomycin treats a laboratory result and promotes resistance. Opening a healing wound without clinical signs is harmful. Repeated swabs are uninformative, and routine swabbing of healthy wounds should stop. WHO recommends against advanced dressings purely for SSI prevention.`,
    },
    {
      id: 'q22',
      question: `Your department's SSI rate after general surgical operations is high. Which intervention has the strongest historical evidence of reducing SSI rates across a surgical service?`,
      options: [
        `Routine wound swabs on every patient before discharge`,
        `Extending prophylactic antibiotics to five days for all operations`,
        `Installation of ultraviolet lights in every theatre`,
        `Weekly formaldehyde fumigation of operating theatres`,
        `Active surveillance including after discharge, with feedback of SSI rates to each surgical team`,
      ],
      correctAnswer: 4,
      explanation: `Cruse and Foord's ten-year Calgary study showed that SSI surveillance with confidential feedback of rates to surgeons was followed by a sustained fall in SSI, and surveillance with feedback remains a core recommendation. Routine swabs detect colonisation, not infection. Prolonged antibiotics do not reduce SSI and increase resistance. Ultraviolet lights and formaldehyde fumigation are not evidence-based SSI prevention measures and fumigation carries occupational hazards.`,
    },
    {
      id: 'q23',
      question: `A 62-year-old man is listed for elective laparoscopic sigmoid colectomy for cancer. According to the WHO guideline, which preoperative bowel strategy best reduces his SSI risk?`,
      options: [
        `Mechanical bowel preparation alone`,
        `No bowel preparation and no oral antibiotics`,
        `Mechanical bowel preparation plus five days of IV antibiotics after surgery`,
        `Oral antibiotics combined with mechanical bowel preparation, plus IV prophylaxis at induction`,
        `A single phosphate enema on the morning of surgery`,
      ],
      correctAnswer: 3,
      explanation: `WHO recommends preoperative oral antibiotics combined with mechanical bowel preparation for adults having elective colorectal surgery, together with standard IV prophylaxis (for example, cefazolin plus metronidazole) at induction. Mechanical preparation alone does not reduce SSI or leak. Omitting both forgoes a proven benefit, although NICE practice differs. Postoperative IV antibiotics for five days are not prophylaxis. A single enema does not reduce colonic bacterial load enough to affect SSI.`,
    },
    {
      id: 'q24',
      question: `A 57-year-old man with gastric outlet obstruction from a distal gastric cancer has lost 15% of his body weight. His serum albumin is 24 g/L. A distal gastrectomy is planned. Which measure is most likely to reduce his risk of wound infection and dehiscence?`,
      options: [
        `Preoperative enteral nutritional support for 7–14 days`,
        `Intravenous human albumin infusion the day before surgery`,
        `Extending antibiotic prophylaxis to seven days after surgery`,
        `Proceeding to surgery immediately without nutritional support`,
        `Postponing surgery for six months to allow weight gain`,
      ],
      correctAnswer: 0,
      explanation: `Severe malnutrition impairs immunity and collagen synthesis, increasing SSI and dehiscence. A course of preoperative nutritional support, preferably enteral (for example, via a nasojejunal tube beyond the obstruction), for 7–14 days improves outcomes in severely malnourished patients. Albumin infusion corrects a number, not nutritional status. Prolonged antibiotics do not compensate. Operating immediately ignores a modifiable risk, while a six-month delay is inappropriate for a cancer causing obstruction.`,
    },
    {
      id: 'q25',
      question: `A 4-year-old boy weighing 16 kg is having an elective pull-through operation and the protocol specifies cefazolin prophylaxis. What is the correct preoperative IV dose?`,
      options: [
        `160 mg`,
        `320 mg`,
        `480 mg`,
        `1 g`,
        `2 g`,
      ],
      correctAnswer: 2,
      explanation: `The ASHP/IDSA/SIS/SHEA guideline recommends cefazolin 30 mg/kg IV for children, not exceeding the adult dose; 30 mg/kg × 16 kg = 480 mg, given within 60 minutes before incision and redosed after 4 hours in long cases. 160 mg (10 mg/kg) and 320 mg (20 mg/kg) underdose the child. 1 g and 2 g are adult doses that exceed the weight-based recommendation for a 16 kg child.`,
    },
  ],
};

export default article;
