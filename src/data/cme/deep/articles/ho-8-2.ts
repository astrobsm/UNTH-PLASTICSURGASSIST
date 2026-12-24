import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Site Infections: Prevention, Recognition and Management`,

  overview: `A surgical site infection (SSI) is an infection that develops in the part of the body where an operation was performed, in the weeks after that operation. It may involve only the skin and subcutaneous fat of the incision, the deeper fascia and muscle, or any organ or space that was opened or handled during the procedure, such as the peritoneal cavity, a joint or the pleural space. SSI is one of the most common healthcare-associated infections in the world and, in low- and middle-income countries, it is the most frequently reported of them all. Every surgeon has patients with SSI, and every house officer will be called to a wound that is red, swollen, discharging or simply more painful than it should be.

SSI matters because it is common, expensive and largely preventable. A wound infection prolongs admission, delays return to work and school, increases the cost of care for families who often pay out of pocket, and spoils the result of an otherwise good operation. Deep and organ/space infections can cause wound dehiscence, burst abdomen, anastomotic leak, intra-abdominal abscess, septicaemia, loss of an implant or prosthesis, incisional hernia and death. In plastic and reconstructive surgery, infection can destroy a skin graft or flap in a day and convert a reconstructive success into a chronic wound.

The house officer has a central role at both ends of the problem. Before surgery, the intern prepares the patient: checking blood glucose, nutrition and anaemia, avoiding shaving, prescribing and timing prophylactic antibiotics correctly, and making sure the WHO Surgical Safety Checklist is completed. After surgery, the intern is usually the first to see the infected wound and must decide, often at night and without senior help at hand, whether this is a simple superficial infection that needs the wound opened and dressed, a deep or organ/space infection that needs imaging and senior review, or a necrotising soft tissue infection that needs theatre within hours.

This lecture covers the definitions and classification of SSI, its epidemiology globally and in our region, the pathophysiology and microbiology that explain why infections occur, the risk factors and how they combine, the evidence-based prevention bundle before, during and after surgery, the principles and doses of antibiotic prophylaxis, the clinical features and diagnosis of established infection, the investigations that help and how to interpret them, step-by-step management by depth of infection, complications and prognosis, special groups, and practical prevention and treatment where resources are limited. Throughout, the emphasis is on the decisions an intern actually makes on the ward and in theatre.`,

  learningObjectives: [
    `Define surgical site infection using the CDC/NHSN criteria and classify an infection as superficial incisional, deep incisional or organ/space`,
    `Assign the correct surgical wound class (clean, clean-contaminated, contaminated, dirty) and explain how it predicts infection risk and guides prophylaxis`,
    `Identify patient, procedural and environmental risk factors for SSI and correct the modifiable ones before elective surgery`,
    `Prescribe surgical antibiotic prophylaxis correctly: drug choice, dose, timing before incision, intraoperative redosing and stopping after the operation`,
    `Apply the evidence-based prevention bundle, including skin preparation, hair removal, normothermia, glycaemic control and wound care`,
    `Recognise superficial, deep and organ/space infection clinically, and distinguish them from cellulitis, haematoma, seroma, stitch reaction and necrotising soft tissue infection`,
    `Manage an established SSI step by step: opening and draining the wound, sending appropriate specimens, deciding when antibiotics are needed and when to escalate`,
    `Practise antibiotic stewardship and SSI surveillance in a resource-limited setting`
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `The most widely used definitions are those of the United States Centers for Disease Control and Prevention National Healthcare Safety Network (CDC/NHSN). They were written for surveillance, so they are deliberately strict and reproducible, but they are also the definitions used in most research and in the WHO and NICE guidelines. Knowing them lets you describe an infection precisely in the notes and at handover.

An SSI is classified by the deepest tissue layer involved and must occur within a defined surveillance period after the operation. For superficial incisional infection the period is 30 days. For deep incisional and organ/space infection, the NHSN uses a period of either 30 or 90 days depending on the procedure; operations that leave an implant, such as joint replacement, hernia repair with mesh, breast implants or cardiac surgery, carry the longer 90-day window because implant infections can present late.

| Category | Tissue involved | Surveillance period | At least one of |
|---|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue of the incision | 30 days | Purulent drainage; organisms from an aseptically obtained specimen; incision deliberately opened with pain, tenderness, swelling, redness or heat; diagnosis by the surgeon or attending doctor |
| Deep incisional | Fascia and muscle layers of the incision | 30 or 90 days by procedure | Purulent drainage from the deep layer; spontaneous dehiscence or deliberate opening with fever or localised pain; abscess on examination, imaging or histology |
| Organ/space | Any part of the body deeper than the fascia that was opened or manipulated | 30 or 90 days by procedure | Purulent drainage from a drain into the organ/space; organisms from fluid or tissue there; abscess found on examination, reoperation, imaging or histology |

A stitch abscess, which is minimal inflammation and discharge confined to the points of suture penetration, is not counted as an SSI under these definitions. Nor is a localised stab-wound or pin-site infection, which is classified as a skin or soft tissue infection depending on depth. Cellulitis alone, redness spreading from the wound without pus, does not meet the strict surveillance definition of SSI, although clinically it is still an infection that may need treatment.`,
      subsections: [
        {
          title: `Related terms you must use correctly`,
          content: `- **Wound infection** is the everyday clinical term; in the notes, state the depth (superficial, deep, organ/space) as well.
- **Cellulitis** is diffuse spreading infection of the dermis and subcutaneous tissue without a collection of pus.
- **Abscess** is a localised collection of pus walled off by granulation and fibrous tissue; it needs drainage, not antibiotics alone.
- **Wound dehiscence** is partial or complete separation of the wound edges. Superficial dehiscence involves skin and fat; fascial dehiscence of a laparotomy, with bowel visible or protruding, is a burst abdomen.
- **Seroma** is a collection of serous fluid under the wound, typically after mastectomy, abdominoplasty, hernia repair or axillary dissection; it is not infected unless it becomes so.
- **Haematoma** is a collection of blood; it is an excellent culture medium and predisposes to infection.
- **Necrotising soft tissue infection** is a rapidly progressive infection spreading along fascial planes with tissue necrosis; it is a surgical emergency and is discussed separately below.`
        },
        {
          title: `Why the definition includes the surgeon's diagnosis`,
          content: `The NHSN criteria allow the surgeon or attending doctor to diagnose a superficial SSI on clinical grounds, and they allow an incision deliberately opened by the clinician for pain, tenderness, swelling, redness or heat to count even if the culture is negative or not sent. This reflects reality: many infected wounds are opened and drained before any swab is taken, and a negative culture in a patient already on antibiotics does not exclude infection. Conversely, a positive swab from a healthy-looking wound usually represents colonisation, not infection. The diagnosis is clinical first and microbiological second.`
        }
      ]
    },
    {
      title: `Epidemiology and Burden`,
      content: `SSI is among the commonest complications of surgery worldwide. In high-income countries it complicates roughly 2–5% of inpatient operations overall, with much higher rates after colorectal surgery, emergency laparotomy and surgery in contaminated fields. In low- and middle-income countries the burden is considerably greater. A systematic review of healthcare-associated infection in developing countries, published by Allegranzi and colleagues for the WHO in 2011, found that SSI was the most frequently surveyed and most common healthcare-associated infection, with a pooled incidence of around 11.8 per 100 surgical procedures, several times the figures reported from Europe and the United States.

The GlobalSurg 2 international cohort study (published in 2018) examined SSI after gastrointestinal surgery across countries grouped by the Human Development Index. The SSI rate rose steeply as development fell: about 9% in high-HDI countries, about 14% in middle-HDI countries and about 23% in low-HDI countries. Importantly, the organisms isolated in low-HDI countries were more often resistant to the antibiotics used for prophylaxis, which means that our patients are more likely to become infected and more likely to be infected with organisms that standard prophylaxis does not cover.

Published single-centre studies from Nigerian teaching hospitals report SSI rates that vary widely with the case mix, the definition used and the length of follow-up, but most exceed figures from high-income settings, and the highest rates are consistently seen after emergency abdominal surgery, typhoid ileal perforation, caesarean section in labour and contaminated trauma. Many studies also report Staphylococcus aureus, including methicillin-resistant strains, and Gram-negative bacilli producing extended-spectrum beta-lactamases (ESBL) as frequent isolates. You should know the local antibiogram of your own hospital, because it should guide both prophylaxis and treatment.`,
      subsections: [
        {
          title: `The cost of an SSI to patient and hospital`,
          content: `Studies from high-income countries have shown that patients with SSI stay in hospital longer, are more likely to need intensive care, are several times more likely to be readmitted and have roughly twice the risk of death compared with matched patients without SSI. Organ/space infections drive most of the deaths. In Nigeria, where most patients pay for care themselves, the additional days, dressings, antibiotics and repeat operations can push a family into financial hardship. Prevention is therefore an equity issue as well as a clinical one.`
        },
        {
          title: `Why rates are hard to compare`,
          content: `A large proportion of SSIs, often quoted as up to half, become evident after discharge, particularly after day-case and short-stay surgery. Hospitals that only count infections seen on the ward underestimate their rates. True comparison requires a standard definition, a defined follow-up period, active post-discharge surveillance (clinic review, telephone or text follow-up, or patient photographs of the wound) and stratification by wound class and risk. When you read a published SSI rate, ask how infections were defined and how long patients were followed.`
        }
      ]
    },
    {
      title: `Pathophysiology and Microbiology`,
      content: `Every surgical wound is contaminated with bacteria. Whether contamination progresses to infection depends on the balance between the number and virulence of the organisms and the ability of the host and the local wound environment to clear them. A useful way of expressing this is that the risk of infection rises with the dose of bacteria and their virulence, and falls with the resistance of the host. Classic experimental work showed that a skin wound typically becomes infected when contamination exceeds about 100,000 organisms per gram of tissue, but that far fewer organisms are needed when foreign material, such as a suture, is present. A single silk suture reduces the required inoculum dramatically, which is why implants, dead tissue, haematoma and excess suture material are so important.

The sources of contaminating organisms are mainly endogenous: the patient's own skin flora and, when a hollow viscus is opened, the flora of the gut, biliary tree, respiratory, genital or urinary tract. Exogenous sources include the hands and nasal flora of the theatre team, contaminated instruments or implants, the theatre air and, rarely, contaminated antiseptic solutions. Most contamination happens during the operation itself; the wound closed in theatre is sealed by fibrin within about 24–48 hours, after which surface contamination becomes much less important.

Host defences at the wound depend on adequate perfusion and oxygen delivery. Neutrophils kill bacteria by an oxidative burst that requires molecular oxygen, so hypoxia, hypothermia (which causes vasoconstriction), hypovolaemia, smoking, anaemia and tissue crushed by heavy retraction or diathermy all impair killing. Hyperglycaemia impairs neutrophil chemotaxis and phagocytosis. Malnutrition, steroids, chemotherapy and uncontrolled HIV infection weaken the systemic response.`,
      subsections: [
        {
          title: `Common organisms by type of operation`,
          content: `| Operation or site | Usual organisms | Implication for prophylaxis |
|---|---|---|
| Clean skin and soft tissue, breast, hernia, orthopaedic, plastic surgery | Staphylococcus aureus, coagulase-negative staphylococci, streptococci | First-generation cephalosporin such as cefazolin |
| Upper gastrointestinal and hepatobiliary | Gram-negative bacilli (Escherichia coli, Klebsiella), enterococci, oral anaerobes | Cefazolin, with metronidazole if obstruction or bowel opened |
| Colorectal and appendix | Gram-negative bacilli and anaerobes, especially Bacteroides fragilis | Cefazolin or cefuroxime plus metronidazole |
| Gynaecological and caesarean section | Gram-negative bacilli, enterococci, group B streptococci, anaerobes | Cefazolin; consider additional cover in labour |
| Head and neck through mucosa | Oral streptococci and anaerobes, Staphylococcus aureus | Cefazolin plus metronidazole, or amoxicillin-clavulanate |
| Urological | Gram-negative bacilli, enterococci | Guided by urine culture |`
        },
        {
          title: `Timing tells you about the organism`,
          content: `Most SSIs present between the fifth and tenth postoperative days, the time it takes a contaminating inoculum to multiply and form pus. An infection evident within the first 24–48 hours is unusual and should alarm you: it suggests Streptococcus pyogenes (group A streptococcus) or Clostridium species, both of which can cause rapidly spreading necrotising infection and toxic shock. Late presentation, weeks or months after the operation, is typical of infection around an implant or mesh, often due to coagulase-negative staphylococci or Staphylococcus aureus living in biofilm.`
        },
        {
          title: `Biofilm, implants and chronic infection`,
          content: `Bacteria that adhere to a foreign surface, such as a prosthetic joint, mesh, plate, breast implant or braided non-absorbable suture, can form a biofilm: a community of organisms embedded in a self-produced matrix. Organisms in biofilm grow slowly, resist host defences and tolerate antibiotic concentrations hundreds of times higher than those that kill free-floating bacteria. This is why implant infection often cannot be cured by antibiotics alone and frequently requires removal of the implant, and why a chronic discharging sinus over an old non-absorbable suture usually settles only when the suture is removed.`
        }
      ]
    },
    {
      title: `Classification Systems and Risk Scores`,
      content: `Two classifications are essential: the depth classification described above, and the surgical wound classification, which describes the degree of contamination at the time of the operation. The wound class is recorded by the surgeon at the end of the procedure and should appear in the operation note. It predicts the risk of infection and determines whether antibiotics are prophylactic or therapeutic.

| Wound class | Definition | Examples | Approximate historical SSI rate |
|---|---|---|---|
| Clean (class I) | Uninfected wound, no inflammation, respiratory, alimentary, genital and urinary tracts not entered; primarily closed | Inguinal hernia repair, thyroidectomy, mastectomy, elective orthopaedic and most plastic surgery | 1–2% |
| Clean-contaminated (class II) | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, gastrectomy, elective colectomy with prepared bowel, hysterectomy, caesarean section | Under 10% |
| Contaminated (class III) | Open fresh accidental wounds; major break in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Fresh traumatic laceration, appendicectomy for non-perforated inflamed appendix, enterotomy with spillage | About 15–20% |
| Dirty or infected (class IV) | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Perforated appendix with pus, typhoid perforation with faecal peritonitis, drainage of abscess, debridement of a necrotic wound | About 30–40% |

The rates in the table come from older large surveillance studies, notably the work of Cruse and Foord, and from the CDC; they are given to show the gradient rather than as targets. Modern rates for clean surgery with good practice are often lower, and rates in our setting for dirty emergency surgery may be higher.`,
      subsections: [
        {
          title: `The NNIS risk index`,
          content: `Wound class alone does not capture all risk. The National Nosocomial Infections Surveillance (NNIS) risk index, developed by the CDC, adds one point for each of three factors:
- An American Society of Anesthesiologists (ASA) physical status score of 3, 4 or 5.
- A wound class of contaminated or dirty.
- An operation lasting longer than the 75th percentile (the "T time") for that procedure.

The score ranges from 0 to 3, and the SSI rate rises with each point. A long clean operation in a sick patient can carry more risk than a short clean-contaminated operation in a fit one. The index is used mainly for surveillance and for fair comparison between surgeons and hospitals.`
        },
        {
          title: `Wound scoring: ASEPSIS and Southampton`,
          content: `For research and audit, wounds can be scored objectively. The ASEPSIS score, described by Wilson and colleagues in 1986, awards points for additional treatment (antibiotics, drainage of pus, debridement), serous exudate, erythema, purulent exudate, separation of deep tissues, isolation of bacteria and prolonged stay; a total above 20 indicates infection. The Southampton wound grading system grades wounds from normal healing through bruising and erythema to clear or haemoserous discharge, pus, and deep infection or dehiscence. You do not need to memorise the points, but you should know these tools exist and that a structured daily wound description in the notes ("erythema 2 cm beyond the wound edge, no discharge, wound intact") is far more useful than "wound looks fine" or "wound septic".`
        }
      ]
    },
    {
      title: `Risk Factors for Surgical Site Infection`,
      content: `Risk factors fall into three groups: those belonging to the patient, those belonging to the operation, and those belonging to the environment and the system of care. They are additive. The intern's job before elective surgery is to identify and correct the modifiable ones and to document those that cannot be changed so that the team can plan accordingly.

| Group | Risk factor | Modifiable? |
|---|---|---|
| Patient | Diabetes and perioperative hyperglycaemia | Yes, by optimising control |
| Patient | Obesity (thick subcutaneous fat is poorly perfused) | Partly, over months |
| Patient | Smoking | Yes, ideally stop at least 4 weeks before |
| Patient | Malnutrition and low serum albumin | Yes, by nutritional support when time allows |
| Patient | Anaemia | Yes, by treating the cause before elective surgery |
| Patient | Remote infection (urinary, chest, skin) at the time of surgery | Yes, treat and postpone elective surgery |
| Patient | Staphylococcus aureus nasal carriage | Yes, in selected surgery by decolonisation |
| Patient | Immunosuppression: steroids, chemotherapy, uncontrolled HIV | Sometimes |
| Patient | Extremes of age, previous radiotherapy to the field | No |
| Procedure | Contaminated or dirty wound class | No, but technique and closure decisions matter |
| Procedure | Emergency rather than elective operation | Partly, by timely surgery |
| Procedure | Long operation, excessive blood loss, transfusion | Partly |
| Procedure | Poor technique: haematoma, dead space, devitalised tissue, excess diathermy | Yes |
| Procedure | Implants, mesh, drains | Partly, by careful selection |
| Procedure | Preoperative shaving | Yes, do not shave |
| Procedure | Wrong timing or omission of prophylaxis | Yes |
| Environment | Theatre traffic and door opening, poor ventilation | Yes |
| Environment | Inadequate instrument sterilisation, reused single-use items | Yes |
| Environment | Prolonged preoperative stay | Yes |`,
      subsections: [
        {
          title: `Diabetes and glycaemic control`,
          content: `Diabetes is one of the strongest and most common modifiable risk factors in our patients, many of whom are diagnosed for the first time on the surgical ward. Both chronic poor control and acute perioperative hyperglycaemia increase SSI, and perioperative hyperglycaemia matters even in patients who are not known to have diabetes. Check a random glucose on every surgical admission and HbA1c in known diabetics. For elective surgery, many guidelines advise postponing operations when HbA1c is markedly raised (UK perioperative guidance uses a threshold of about 69 mmol/mol, or 8.5%) so that control can be improved. Aim for perioperative capillary glucose of about 6–10 mmol/L, accepting up to 12 mmol/L. The CDC recommends keeping perioperative glucose below 200 mg/dL (about 11 mmol/L) in patients with and without diabetes, while WHO recommends intensive perioperative glucose control protocols without setting a single target. Avoid hypoglycaemia, which is more immediately dangerous than modest hyperglycaemia.`
        },
        {
          title: `Smoking, nutrition and anaemia`,
          content: `Nicotine causes vasoconstriction and carbon monoxide reduces oxygen delivery, so smokers have more wound infection, flap necrosis and dehiscence. Stopping at least four weeks before surgery reduces wound complications; any period of abstinence is better than none, and in elective plastic surgery many surgeons refuse to operate on active smokers for flaps and abdominoplasty. Malnutrition, assessed with weight loss, body mass index, mid-upper arm circumference and albumin, should be corrected with oral supplements or enteral feeding for 7–14 days before major elective surgery when possible. Anaemia reduces oxygen delivery and often leads to transfusion, which is itself associated with SSI; investigate and treat it before elective surgery rather than transfusing on the day.`
        },
        {
          title: `Remote infection and length of preoperative stay`,
          content: `A patient with a urinary tract infection, an infected leg ulcer or a chest infection should have it treated before elective surgery, because organisms seed the surgical site. A long preoperative stay in hospital allows colonisation of the skin with resistant hospital organisms; admit elective patients on the day of surgery or the day before when the system allows, and complete investigations as an outpatient.`
        }
      ]
    },
    {
      title: `Prevention Before Surgery`,
      content: `Prevention of SSI is best delivered as a bundle: a small set of evidence-based measures applied reliably to every patient. Bundles work because they remove the variation between individuals and shifts; the benefit comes from doing all of them every time, not from any single heroic step. The main international guidelines are the WHO Global Guidelines for the Prevention of Surgical Site Infection (2016, updated 2018), the CDC guideline (2017) and the NICE guideline NG125 (2019, updated 2020). They agree on most measures and differ on a few, which are noted below.

The preoperative measures that the house officer controls or influences are patient optimisation, bathing, hair management, decolonisation where indicated, bowel preparation for elective colorectal surgery and correct prescription of prophylaxis.`,
      subsections: [
        {
          title: `Bathing and skin cleanliness`,
          content: `Patients should bathe or shower before surgery, at least on the night before or the day of the operation. WHO advises that either plain soap or an antimicrobial soap may be used, because evidence that chlorhexidine washes reduce SSI more than plain soap is weak. In practice, ensure the patient is clean, particularly the umbilicus, groins, perineum and skin folds, and that any pre-existing skin infection is treated. Remove jewellery and nail varnish where relevant, and ask about traditional skin applications or herbal preparations on the operative site.`
        },
        {
          title: `Hair removal: do not shave`,
          content: `Shaving with a razor causes microscopic cuts that become colonised with bacteria and increases SSI. This is one of the clearest findings in the evidence and one of the most frequently broken rules on our wards. All three major guidelines recommend:
- Do not remove hair routinely.
- If hair must be removed because it interferes with the operation or the dressing, use electric clippers with a single-use head.
- Clip as close to the time of surgery as possible, ideally on the day of the operation, not the night before.
- Never use a razor, and never ask a relative or a ward attendant to shave the patient.

Depilatory creams are an alternative but can cause skin reactions; test them on a small area first.`
        },
        {
          title: `Staphylococcus aureus decolonisation`,
          content: `About a quarter to a third of people carry Staphylococcus aureus in the anterior nares, and carriers have a higher risk of staphylococcal SSI. WHO recommends that patients undergoing cardiothoracic and orthopaedic surgery who are known nasal carriers should receive intranasal mupirocin 2% ointment, usually twice daily for five days, with or without chlorhexidine body washes. Universal screening and decolonisation for all surgery is not recommended, partly because widespread use breeds mupirocin resistance. Follow your hospital's policy, particularly for implant surgery and for patients known to carry MRSA.`
        },
        {
          title: `Bowel preparation in elective colorectal surgery`,
          content: `Mechanical bowel preparation alone does not reduce SSI. WHO recommends that, for adults undergoing elective colorectal surgery, mechanical bowel preparation should be combined with preoperative oral antibiotics (for example oral neomycin combined with erythromycin or metronidazole, according to local protocol), and that mechanical preparation should not be used on its own. NICE does not routinely recommend mechanical preparation. This is an area where guidelines differ and local surgeon preference strongly influences practice, so follow the unit protocol and do not improvise. Bowel preparation is never used in emergency surgery.`
        },
        {
          title: `What not to do before surgery`,
          content: `Do not start "prophylactic" antibiotics days before an elective operation, do not stop essential immunosuppressive medicines without specialist advice, and do not routinely discontinue biologic agents unless the specialist team agrees. WHO also advises against routinely stopping immunosuppressive drugs solely to prevent SSI, because the risks of disease flare often outweigh the uncertain benefit. Discuss these patients with the consultant in advance.`
        }
      ]
    },
    {
      title: `Surgical Antibiotic Prophylaxis`,
      content: `Surgical antibiotic prophylaxis is the administration of an antibiotic so that it is present in effective concentration in the tissues at the moment of incision and throughout the operation, to kill the organisms that contaminate the wound during surgery. It is not treatment of infection, and it is not a substitute for good technique. The key principles are simple, and getting them right is one of the most important things a house officer does.

1. Give prophylaxis when it is indicated: clean-contaminated operations, contaminated operations, clean operations with an implant or prosthesis, and clean operations in which infection would be catastrophic or the patient is at high risk.
2. Choose a narrow, safe drug that covers the organisms expected at that site, usually a first-generation cephalosporin such as cefazolin, with metronidazole when anaerobes are expected.
3. Give it intravenously before the incision. WHO recommends administration within 120 minutes before incision, taking the drug's half-life into account; most protocols, including the American guideline by Bratzler and colleagues, aim for within 60 minutes for cephalosporins, and within 120 minutes for vancomycin and fluoroquinolones, which must be infused slowly.
4. Use an adequate dose, adjusted for weight.
5. Redose during long operations or after major blood loss.
6. Stop it at the end of the operation. WHO and CDC recommend no postoperative continuation of prophylaxis for clean and clean-contaminated procedures, even when a drain is present. Continuing for 24 hours is accepted in some protocols and for some procedures, but courses of several days of "prophylaxis" add resistance, Clostridioides difficile infection and cost without reducing SSI.

For dirty or infected wounds, antibiotics are treatment, not prophylaxis, and are continued as a therapeutic course guided by source control and clinical response.`,
      subsections: [
        {
          title: `Standard adult prophylaxis doses`,
          content: `| Drug | Adult dose (IV) | Redose interval during surgery | Notes |
|---|---|---|---|
| Cefazolin | 2 g; 3 g if weight 120 kg or more | Every 4 hours | First choice for most procedures |
| Cefuroxime | 1.5 g | Every 4 hours | Common UK alternative |
| Metronidazole | 500 mg | Not usually needed | Added for anaerobes in colorectal, appendix, gynaecological and head and neck mucosal surgery |
| Gentamicin | 5 mg/kg single dose, based on dosing weight | Not usually redosed | Gram-negative cover, often in beta-lactam allergy |
| Clindamycin | 900 mg | Every 6 hours | Beta-lactam allergy, Gram-positive and anaerobic cover |
| Vancomycin | 15 mg/kg, infused over at least 60 minutes | Not usually redosed | Known MRSA carriers or high MRSA prevalence; start within 120 minutes of incision |
| Amoxicillin-clavulanate | 1.2 g | Every 2–4 hours | Common in head and neck and some abdominal protocols |

These doses follow the 2013 ASHP/IDSA/SIS/SHEA clinical practice guideline (Bratzler and colleagues) and common national protocols; always check your hospital formulary and adjust for renal function where therapeutic courses follow.`
        },
        {
          title: `Choosing a regimen by procedure`,
          content: `- **Clean soft tissue, breast, hernia with mesh, orthopaedic and implant plastic surgery:** cefazolin alone.
- **Clean surgery without implant in a low-risk patient** (for example excision of a small lipoma, uncomplicated hernia repair without mesh under some protocols): prophylaxis is often not required; follow the unit protocol.
- **Elective cholecystectomy:** prophylaxis is often omitted for low-risk laparoscopic cases; give cefazolin for high-risk patients (acute cholecystitis, jaundice, age over about 70, conversion to open).
- **Appendicectomy and colorectal surgery:** cefazolin or cefuroxime plus metronidazole.
- **Caesarean section:** cefazolin 2 g IV before skin incision, not after cord clamping.
- **Contaminated traumatic wounds and open fractures:** start antibiotics as soon as possible after injury; this is early treatment of contamination as well as prophylaxis.
- **Clean head and neck surgery** (thyroid, parotid): usually none; through-mucosa surgery needs cover for oral flora.`
        },
        {
          title: `Penicillin allergy and the antibiotic history`,
          content: `Take the allergy history carefully and record the actual reaction. Many labels of "penicillin allergy" are side effects (nausea, diarrhoea) or remote childhood rashes. After a true history of anaphylaxis or angio-oedema with a penicillin, many hospital protocols still avoid all beta-lactams, although cross-reactivity between penicillins and cefazolin is very low because cefazolin has a dissimilar side chain, and newer allergy guidance accepts cefazolin even in these patients; follow your local policy. A severe delayed reaction, such as Stevens–Johnson syndrome or toxic epidermal necrolysis, is a contraindication to all beta-lactams. For patients with a convincing severe reaction, common alternatives are clindamycin 900 mg IV or vancomycin 15 mg/kg IV, combined with gentamicin or with metronidazole according to the site. Remember that alternatives such as clindamycin and vancomycin are less effective against methicillin-sensitive Staphylococcus aureus than cefazolin, so do not use them simply because the allergy history is vague.`
        },
        {
          title: `Timing failures and how to avoid them`,
          content: `The commonest errors are giving the antibiotic on the ward hours before surgery, giving it after the incision, forgetting it altogether, and continuing it for days afterwards. The WHO Surgical Safety Checklist includes a time-out question, "Has antibiotic prophylaxis been given within the last 60 minutes?", precisely because omission is common. Write the prophylaxis on the theatre chart as a once-only dose to be given at induction by the anaesthetist, not as a regular ward prescription. If a tourniquet is used, the antibiotic should be fully administered before the tourniquet is inflated.`
        }
      ]
    },
    {
      title: `Prevention During and After Surgery`,
      content: `Intraoperative measures are mostly the responsibility of the surgeon, anaesthetist and theatre nurses, but house officers scrub for operations, assist, close wounds and write postoperative orders. You must therefore know and practise them.

The core intraoperative bundle recommended by WHO, CDC and NICE includes surgical hand preparation, skin antisepsis with an alcohol-based solution, maintenance of normothermia, perioperative glycaemic control, adequate oxygenation and fluid balance, good surgical technique, and appropriate wound closure and dressing. The WHO Surgical Safety Checklist ties these together and has been shown, in the landmark study by Haynes and colleagues, to reduce postoperative complications and deaths in hospitals across high-, middle- and low-income countries.`,
      subsections: [
        {
          title: `Hand antisepsis and skin preparation`,
          content: `Surgical hand preparation can be done either by scrubbing with an antimicrobial soap and water or by rubbing with an alcohol-based hand rub; WHO considers both acceptable. Alcohol rub is quick, effective and does not depend on a clean water supply, which makes it attractive in our setting. Fingernails should be short, without artificial nails, and jewellery removed.

For the patient's skin, WHO, CDC and NICE recommend an alcohol-based antiseptic solution, with WHO favouring alcohol-based chlorhexidine gluconate. The randomised trial by Darouiche and colleagues found that chlorhexidine-alcohol was superior to aqueous povidone-iodine for clean-contaminated surgery. Important safety points:
- Allow alcohol-based preparations to dry completely before draping and using diathermy; pooled alcohol under drapes has caused theatre fires and burns.
- Do not use alcohol-based solutions on mucous membranes, the eye or open wounds; use aqueous povidone-iodine or aqueous chlorhexidine there.
- Avoid chlorhexidine near the middle ear and meninges, and be cautious in very premature neonates.
- Paint from the incision site outwards, covering an area large enough for any extension of the incision or drain sites.`
        },
        {
          title: `Normothermia, oxygen and fluids`,
          content: `Hypothermia causes peripheral vasoconstriction, reduces tissue oxygen and impairs neutrophil function. Keep the patient's core temperature at or above 36 °C before, during and after surgery, using warmed fluids, forced-air warming where available, blankets and a warm theatre, with particular care in children, the elderly and during long abdominal operations. WHO conditionally recommends a high fraction of inspired oxygen (80%) for intubated adults during and immediately after surgery, and the CDC also supports increased inspired oxygen in intubated patients with normal lung function; NICE makes no such recommendation, the evidence has been debated, and the practice is not universally adopted, so follow anaesthetic practice. Maintain adequate perfusion with goal-directed fluid therapy, avoiding both hypovolaemia and gross fluid overload, which causes tissue oedema.`
        },
        {
          title: `Surgical technique and theatre discipline`,
          content: `Good technique is the most powerful local defence. Handle tissue gently, achieve careful haemostasis without excessive diathermy char, remove dead and devitalised tissue, avoid leaving dead space, use the minimum of suture material, and keep the operation as short as safe surgery allows. Change gloves after contaminated steps and before closure in contaminated cases, and use a fresh set of closing instruments when the bowel has been opened. Wound protectors (plastic ring retractors) are recommended by WHO for clean-contaminated, contaminated and dirty abdominal surgery. Irrigation of the incision with saline before closure is reasonable; WHO conditionally supports irrigation with dilute aqueous povidone-iodine, while routine antibiotic irrigation is not recommended. Triclosan-coated sutures are recommended by WHO and NICE to reduce SSI regardless of wound class, where they are available and affordable.

Theatre discipline matters: keep the doors shut, limit the number of people in the room, minimise movement and talking over the open wound, and never reuse single-use items without a validated reprocessing method.`
        },
        {
          title: `Closing the contaminated wound`,
          content: `In a dirty wound, such as a laparotomy for faecal peritonitis or typhoid perforation, closing the skin primarily traps bacteria in the subcutaneous fat and leads to a high rate of infection. Options include:
- **Delayed primary closure:** close the fascia, leave the skin and fat open and lightly packed, and close the skin on about the fourth or fifth postoperative day if the wound is clean and granulating.
- **Healing by secondary intention:** leave the skin open to heal from the base; this is slower and leaves a wider scar.
- **Loose interrupted skin sutures with a wick or subcutaneous drain:** a compromise used in some units.

The choice is the surgeon's, but the intern who manages the wound afterwards must understand why the skin was left open and must not close it on the ward without instruction.`
        },
        {
          title: `Postoperative wound care`,
          content: `Cover a primarily closed incision with a simple sterile dressing for the first 24–48 hours. WHO and NICE advise against using advanced or antimicrobial dressings in preference to a standard dressing for the purpose of preventing SSI. Prophylactic negative pressure wound therapy over closed incisions may be considered in high-risk wounds, such as obese patients after laparotomy, where available. Use aseptic non-touch technique for dressing changes and wash hands before and after every wound inspection. Patients may shower 48 hours after surgery in most cases. Do not continue antibiotic prophylaxis beyond the operation because a drain is present, and remove drains as soon as they are no longer needed, since they are a route for bacteria. Encourage early mobilisation, feeding and good glycaemic control. Teach the patient and family the signs of infection before discharge and tell them whom to call.`
        },
        {
          title: `Where WHO, CDC and NICE differ`,
          content: `The three guidelines agree on most of the bundle. The points below are the ones on which they differ or on which one of them is silent, and they are popular examination questions because they test whether you have read the evidence rather than a single protocol.

| Measure | WHO (2016, 2018) | CDC (2017) | NICE NG125 |
|---|---|---|---|
| Timing of prophylaxis | Within 120 minutes before incision, allowing for half-life | Timed so that bactericidal levels are present at incision | Single IV dose on starting anaesthesia |
| Postoperative continuation | Recommends against | No further doses after closure, even with a drain | Single dose; not routinely continued |
| High inspired oxygen (80%) | Conditional recommendation for intubated adults | Supports increased oxygen in intubated patients with normal lung function | No such recommendation |
| Bowel preparation in elective colorectal surgery | Mechanical preparation only combined with oral antibiotics | Not addressed | Do not use mechanical preparation routinely |
| Triclosan-coated sutures | Conditional recommendation for all surgery | Not part of the core recommendations | Consider, especially in children |
| Glucose target | Intensive control, no fixed target | Below 200 mg/dL (about 11 mmol/L) | Do not give insulin routinely to patients without diabetes; follow perioperative diabetes guidance |

When guidelines differ, the hospital or unit protocol decides, and the intern's job is to follow it consistently and to raise questions through audit rather than by improvising on individual patients.`
        }
      ]
    },
    {
      title: `Clinical Features and Diagnosis`,
      content: `Most SSIs are diagnosed clinically, and the diagnosis is usually straightforward if you look at the wound. The single most important habit is to take down the dressing and inspect the wound whenever a postoperative patient has fever, new or increasing wound pain, tachycardia or a rising white cell count. Many missed infections are simply wounds that nobody looked at because the dressing was "still clean".

The classic local signs are pain and tenderness greater than expected for the stage of healing, swelling, erythema spreading from the wound edges, warmth, induration, and discharge that changes from serous to cloudy or frankly purulent. Fluctuance indicates a collection. Systemic features include fever, tachycardia, malaise and anorexia, and in severe cases the signs of sepsis: hypotension, tachypnoea, confusion and reduced urine output. A low-grade fever in the first 48 hours after surgery is common and usually reflects the inflammatory response to surgery, not infection; fever from about the fifth day onwards is much more likely to be infective.`,
      subsections: [
        {
          title: `Recognising each depth clinically`,
          content: `| Feature | Superficial incisional | Deep incisional | Organ/space |
|---|---|---|---|
| Typical onset | Days 5–10 | Days 5–14 | Days 5–14, may be later |
| Local signs | Erythema, warmth, tenderness, pus from skin | Pus from deeper layer, fascial separation, deep tenderness | Wound may look normal; deep pain, ileus, abdominal distension |
| Systemic upset | Mild or none | Often fever, tachycardia | Fever, tachycardia, sepsis common |
| Discharge | From skin or subcutaneous layer | From fascial layer, sometimes serosanguinous before dehiscence | From drain or via the wound; may be faeculent or bilious with a leak |
| Key investigation | Clinical, swab of pus | Clinical, ultrasound | Ultrasound or CT, bloods |
| Usual treatment | Open, drain, dress | Open, debride, senior review | Drainage (percutaneous or surgical), antibiotics, senior review |`
        },
        {
          title: `Warning signs of necrotising soft tissue infection`,
          content: `Necrotising soft tissue infection of a surgical wound is uncommon but deadly, and its early signs are subtle. Suspect it when you see:
- Pain out of proportion to the visible signs, or pain extending beyond the area of erythema.
- Rapid spread of erythema or swelling over hours, especially if you have marked the edge and it has advanced.
- Tense oedema beyond the erythema, dusky purple or grey skin, blistering or haemorrhagic bullae.
- Skin anaesthesia over the affected area, from destruction of cutaneous nerves.
- Crepitus or gas on imaging, from gas-forming organisms.
- Thin, greyish "dishwater" discharge rather than thick pus.
- Systemic toxicity, hypotension, confusion or acute kidney injury out of keeping with the local findings.
- Onset within 48 hours of surgery.

The LRINEC score (Laboratory Risk Indicator for Necrotising Fasciitis), described by Wong and colleagues in 2004, combines C-reactive protein, white cell count, haemoglobin, sodium, creatinine and glucose. A high score supports the diagnosis, but its sensitivity in later studies has been poor, so a low score must never be used to rule out necrotising infection in a patient who looks sick. The diagnosis is clinical and is confirmed at surgical exploration. Call the senior surgeon immediately.`
        },
        {
          title: `Differential diagnosis of a red or wet wound`,
          content: `| Condition | Distinguishing features | Management |
|---|---|---|
| Superficial SSI | Tender erythema, warmth, pus, usually days 5–10 | Open and drain; antibiotics only if spreading cellulitis or systemic signs |
| Cellulitis without collection | Spreading erythema without fluctuance or pus | Antibiotics, mark the edge, elevate, review |
| Haematoma | Early bruising and swelling, blood or altered blood discharge, often first 48 hours | Observe if small; evacuate if large, expanding or tense |
| Seroma | Painless fluctuant swelling, clear straw-coloured fluid, no erythema | Observe or aseptic aspiration; repeated aspiration risks infection |
| Stitch abscess or suture reaction | Small red spots or pustules at suture points only | Remove the affected suture, local care |
| Allergic or contact dermatitis | Itchy erythema matching the shape of the dressing or antiseptic | Remove the cause, emollient, topical steroid if needed |
| Fascial dehiscence | Serosanguinous ("pink fluid") discharge from a laparotomy around days 5–10, sometimes a sudden gush | Urgent senior review; cover with saline-soaked gauze; usually theatre |
| Necrotising infection | Severe pain, rapid spread, dusky skin, bullae, crepitus, toxicity | Resuscitate, broad-spectrum antibiotics, emergency debridement |
| Fat necrosis | Oily or yellow discharge, firm area, often obese patients | Local care, debride if needed |`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations in SSI have three purposes: to identify the organism and its sensitivities, to assess the patient's systemic response and organ function, and to find a deep collection or other source that needs drainage. They do not replace looking at the wound and they should not delay opening a wound that obviously contains pus.

The investigations an intern usually requests are a specimen for microscopy, culture and sensitivity, a full blood count, C-reactive protein, urea, electrolytes and creatinine, blood glucose, blood cultures in a febrile or septic patient, and imaging when a deep or organ/space infection is suspected.`,
      subsections: [
        {
          title: `Microbiology specimens done properly`,
          content: `Pus or tissue is far better than a swab. When you open an infected wound, aspirate pus into a sterile syringe or container, or send a piece of tissue from the wound base, and send it promptly to the laboratory with clinical details, including the operation, the date and any antibiotics given. If only a swab is possible, clean the surface with sterile saline first to remove surface colonisers, then swab the deeper part of the wound with firm pressure (the Levine technique, rotating the swab over about 1 cm² for several seconds). Do not swab dry, healthy-looking wounds or routinely swab every open wound, because positive cultures from colonised wounds lead to unnecessary antibiotics. Interpret the result in the light of the clinical picture: a heavy pure growth of Staphylococcus aureus from pus is meaningful; a scanty mixed growth of skin organisms from a clean granulating wound usually is not.`
        },
        {
          title: `Blood tests`,
          content: `A raised white cell count and C-reactive protein support infection but are not specific, because both rise after any major operation. CRP normally peaks around the second or third postoperative day and then falls; a CRP that fails to fall, or rises again after about the third or fourth day, should prompt a search for an infective complication such as SSI, anastomotic leak, chest infection or urinary infection. Serial values are much more useful than a single one. Check glucose (infection worsens control, and hyperglycaemia worsens infection), renal function (before gentamicin or vancomycin and as a marker of sepsis), and lactate in any patient with suspected sepsis. Take blood cultures before the first dose of therapeutic antibiotics in a febrile or septic patient, but do not delay antibiotics in septic shock to obtain them.`
        },
        {
          title: `Imaging for deep and organ/space infection`,
          content: `Ultrasound is cheap, available in most Nigerian hospitals and can be done at the bedside. It identifies subcutaneous and subfascial collections, intra-abdominal and pelvic abscesses, and fluid around the liver, spleen and in the pelvis, and it can guide percutaneous drainage. Its limitations are operator dependence and poor views through gas-filled bowel and in obese patients.

Contrast-enhanced CT of the abdomen and pelvis is the best test for suspected intra-abdominal abscess or anastomotic leak in a stable patient, showing rim-enhancing collections, free fluid, gas and contrast extravasation. It also guides drainage. Plain radiographs may show gas in soft tissues in necrotising infection, but their absence does not exclude it. For implant and bone infection, plain films, CT or MRI and specialist input are needed. Never send an unstable septic patient on a long journey to a scanner; resuscitate first and discuss with the senior surgeon, who may decide on exploration instead.`
        }
      ]
    },
    {
      title: `Management of Established Infection`,
      content: `The cornerstone of treatment is source control: drainage of pus, removal of dead tissue and, when necessary, removal of infected foreign material. Antibiotics are an adjunct, needed when infection is spreading into surrounding tissue or causing systemic illness, and they do not cure a collection of pus. The step-by-step approach below covers what the house officer does first, then what is escalated.

1. Assess the patient as a whole: vital signs, early warning score, sepsis screen and fluid status. Resuscitate and escalate immediately if the patient is septic.
2. Remove the dressing and inspect the whole wound in good light with a chaperone, marking the edge of any erythema with a skin marker and noting the time.
3. Decide the depth: superficial, deep, or possible organ/space; and look for any feature of necrotising infection.
4. For a superficial collection, open the wound (see below), drain the pus and send a specimen.
5. Decide whether antibiotics are required, using the criteria below, and choose them according to the likely organism and local resistance.
6. If there is any suspicion of deep or organ/space infection, fascial dehiscence or necrotising infection, inform the senior surgeon now and arrange imaging or theatre.
7. Optimise healing factors: glucose, nutrition, anaemia, mobilisation.
8. Document clearly and plan review: who will see the wound, when and what would trigger escalation.`,
      subsections: [
        {
          title: `Opening and draining a superficial infection`,
          content: `With analgesia, aseptic technique and the patient's consent, remove the sutures or staples over the area of maximum tenderness or fluctuance, and if necessary over the whole length of the infected portion. Gently separate the skin edges with a sterile instrument or gloved finger to release pus. Collect pus for culture. Break down loculi gently, and irrigate the cavity with warm sterile saline or clean drinkable water until clear. Check the base of the wound: if the fascia is intact and firm, the infection is superficial; if the fascia is separated or you can see or feel bowel, stop, cover the wound with saline-soaked gauze, keep the patient in bed and call the senior surgeon at once, because this is a fascial dehiscence.

Lightly fill the cavity with a moist dressing so that it heals from the base rather than closing over a residual space. Avoid packing tightly, which is painful and impairs drainage. Review daily at first, and change the dressing as needed according to the amount of exudate.`
        },
        {
          title: `When to give antibiotics for an SSI`,
          content: `Antibiotics are not routinely required after adequate drainage of a superficial SSI. The Infectious Diseases Society of America guideline on skin and soft tissue infections (Stevens and colleagues, 2014) recommends a short course of antibiotics in addition to opening the incision when there is significant systemic or spreading infection, defined by any of:
- Erythema and induration extending more than 5 cm from the wound edge.
- Temperature above 38.5 °C.
- Heart rate above 110 per minute.
- White cell count above 12 × 10⁹/L.

Also consider antibiotics in immunosuppressed patients, diabetics with poor control, wounds with an underlying implant or mesh, and infections near a graft or flap. Choose an agent according to the site. After clean surgery on the trunk, head, neck or limbs, cover Staphylococcus aureus and streptococci (for example flucloxacillin or a first-generation cephalosporin, or clindamycin in penicillin allergy, with MRSA cover where it is likely). After surgery on the gut, female genital tract, axilla or perineum, also cover Gram-negative organisms and anaerobes (for example amoxicillin-clavulanate, or a cephalosporin with metronidazole). Where MRSA is likely or proven, options include vancomycin IV, or orally doxycycline, co-trimoxazole or clindamycin according to sensitivities. Review the choice when culture results return, and set a stop date. The IDSA guideline suggests that a brief course of 24–48 hours is usually enough once the wound has been opened and drained; extend it, typically to about five days, only when cellulitis is extensive or slow to settle.`
        },
        {
          title: `Deep and organ/space infection`,
          content: `Deep incisional infection requires opening of the wound down to the infected layer and debridement of necrotic fascia or muscle, often in theatre under anaesthesia. If the fascia has separated, the senior surgeon will decide on resuturing, temporary abdominal closure or management as an open abdomen.

Organ/space infection, such as an intra-abdominal or pelvic abscess, requires drainage. A single well-defined collection is often best drained percutaneously under ultrasound or CT guidance, which avoids a repeat laparotomy. Multiple collections, generalised peritonitis, anastomotic leak with contamination, or failure of percutaneous drainage usually need relaparotomy. These patients need therapeutic broad-spectrum antibiotics covering Gram-negative organisms and anaerobes, chosen according to local resistance; in units with a high prevalence of ESBL-producing organisms a carbapenem may be needed for the critically ill, with de-escalation when sensitivities are known. After adequate source control in intra-abdominal infection, a fixed course of about four days of antibiotics was as effective as longer courses in the STOP-IT randomised trial (Sawyer and colleagues, 2015).`
        },
        {
          title: `Wound care after drainage`,
          content: `An open infected wound passes through phases: a sloughy, exudative phase, a granulating phase and an epithelialising phase. Choose dressings for the phase, not by habit:
- **Exudative or sloughy wound:** absorbent dressings, alginates if available, regular cleansing; sharp debridement of slough by a trained clinician.
- **Clean granulating wound:** keep moist and protected; simple non-adherent dressings; reduce the frequency of changes.
- **Heavily colonised wound:** short courses of topical antiseptics, such as dilute povidone-iodine, hypochlorite solutions or medical-grade honey, may reduce bacterial load; avoid prolonged use of cytotoxic antiseptics on healthy granulation tissue.

Negative pressure wound therapy can speed the closure of large open wounds, including some laparotomy wounds after infection, but needs a specialist decision and reliable supplies. Once the wound is clean and granulating, it may be closed by delayed suturing (secondary closure) or skin grafting, or left to heal by secondary intention. Plastic surgery input is valuable for large defects, exposed implants or wounds that fail to progress.`
        },
        {
          title: `Infected implants and mesh`,
          content: `When infection involves an implant, the decision to retain or remove it belongs to the senior surgeon and depends on the type of implant, how long it has been in place, the organism and the patient's condition. Early infections of stable orthopaedic implants may be managed by debridement, antibiotics and implant retention, whereas late or biofilm infections often require removal. Infected macroporous polypropylene mesh can sometimes be salvaged with drainage and antibiotics; microporous or multifilament meshes usually cannot. Do not start prolonged antibiotics "to save the implant" without senior discussion and microbiology input, because doing so can hide the infection without curing it.`
        }
      ]
    },
    {
      title: `Complications and Prognosis`,
      content: `Most superficial SSIs heal well once drained, with a longer stay and a broader scar but no lasting harm. Deep and organ/space infections, and infections in vulnerable patients, carry much greater risks. Knowing the complications helps you anticipate them and recognise them early.

| Complication | Key features | Management principle |
|---|---|---|
| Sepsis and septic shock | Hypotension, raised lactate, organ dysfunction | Sepsis bundle: fluids, cultures, antibiotics within one hour when shock is present or sepsis is likely, source control, critical care |
| Fascial dehiscence and burst abdomen | Pink serous discharge, sudden gush, visible bowel, usually days 5–10 | Cover with moist sterile packs, analgesia, nil by mouth, urgent return to theatre |
| Necrotising soft tissue infection | Rapid spread, severe pain, toxicity | Emergency radical debridement, repeated looks, broad-spectrum antibiotics, critical care |
| Enterocutaneous fistula | Bowel content draining through the wound after leak | Control sepsis, protect skin, nutrition, specialist management |
| Implant or mesh infection | Persistent discharge or sinus, sometimes months later | Senior and specialist decision on removal |
| Chronic sinus | Persistent discharge over a non-absorbable suture | Explore and remove the suture |
| Incisional hernia | Bulge at a previous infected laparotomy | Elective repair once tissues settle, often many months later |
| Graft or flap loss | Loss of a skin graft or flap in a reconstruction | Debridement, further reconstruction |
| Hypertrophic or keloid scarring | Wide, raised or spreading scar after secondary healing | Scar management, specialist referral |`,
      subsections: [
        {
          title: `Burst abdomen: what the intern does`,
          content: `A burst abdomen is frightening for the patient and for the doctor, but immediate management is simple. Reassure the patient and lie them flat with the knees slightly flexed. Cover the exposed bowel with large sterile swabs or towels soaked in warm normal saline, and do not try to push the bowel back. Give analgesia, keep the patient nil by mouth, insert intravenous access, take bloods including group and save, and call the senior surgeon and anaesthetist immediately. Risk factors include infection, malnutrition, anaemia, jaundice, malignancy, steroid use, raised abdominal pressure from coughing, vomiting or ileus, and poor closure technique. The pink, serosanguinous discharge that often precedes dehiscence is a warning sign: report it immediately rather than simply changing the dressing.`
        },
        {
          title: `Prognosis and long-term consequences`,
          content: `Prognosis depends mainly on the depth of infection, the speed of source control and the patient's reserve. A drained superficial infection usually heals in 2–6 weeks depending on size. Organ/space infection after emergency abdominal surgery carries a real risk of death, particularly in elderly and malnourished patients and those with delayed source control. Long-term consequences include incisional hernia, which is much more common after an infected laparotomy wound, chronic pain, poor cosmetic outcome, loss of implants and reduced trust in the health system. Good prevention, early recognition and timely drainage are what change these outcomes.`
        }
      ]
    },
    {
      title: `Special Groups`,
      content: `Some patients have a different risk of SSI, a different presentation or different prophylaxis requirements. The principles are the same, but the details change.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `Children generally heal well, but neonates, malnourished children and those with congenital anomalies operated on in the emergency setting are at high risk. Prophylactic doses are weight-based: cefazolin 30 mg/kg IV (maximum the adult dose), metronidazole 15 mg/kg IV, gentamicin 2.5 mg/kg IV, clindamycin 10 mg/kg IV, given before incision. Hypothermia develops rapidly in small children, so warming in theatre is essential. Chlorhexidine-alcohol should be used with care in very preterm infants, because of the risk of chemical burns; many neonatal units use aqueous preparations or povidone-iodine. Children may not complain of wound pain; irritability, poor feeding and fever should prompt wound inspection. Ask about traditional practices, such as application of substances to wounds, which can introduce infection.`
        },
        {
          title: `Older adults`,
          content: `Older patients have more comorbidity, more diabetes, poorer nutrition and reduced immune responses. They may not mount a fever or a raised white count, and the first sign of a serious infection may be confusion, falls, poor oral intake or a new arrhythmia. Inspect the wound whenever an older surgical patient "is not right". Check renal function before gentamicin and adjust therapeutic doses of renally excreted drugs. Pressure areas and skin tears are also at risk, and immobility increases chest and urinary infections that may coexist with SSI.`
        },
        {
          title: `Pregnancy and caesarean section`,
          content: `Caesarean section is one of the most common operations in Nigeria, and post-caesarean wound infection and endometritis are important causes of maternal morbidity. Give prophylactic cefazolin 2 g IV before skin incision rather than after cord clamping; this reduces maternal infection without harming the baby. In women undergoing caesarean section after the onset of labour or rupture of membranes, the C/SOAP trial (Tita and colleagues, 2016) showed that adding azithromycin 500 mg IV to standard prophylaxis reduced infection, and some guidelines now include it; follow your obstetric unit's protocol. Risk factors include prolonged labour, prolonged rupture of membranes, multiple vaginal examinations, chorioamnionitis, obesity and emergency surgery. When choosing therapeutic antibiotics during pregnancy or breastfeeding, avoid tetracyclines and, where possible, aminoglycosides and fluoroquinolones; penicillins and cephalosporins are generally safe.`
        },
        {
          title: `Diabetes, HIV and immunosuppression`,
          content: `Patients with diabetes need perioperative glucose monitoring and a clear plan for insulin and oral agents, and they may present with infection that is more extensive than the surface suggests. People living with HIV whose infection is well controlled on antiretroviral therapy have SSI rates close to those of the general population; low CD4 counts, malnutrition and advanced disease increase risk. Continue antiretroviral therapy throughout the perioperative period. Patients on long-term steroids or chemotherapy may show few signs of infection and heal slowly; they need a lower threshold for antibiotics and senior review.`
        },
        {
          title: `Traumatic, burn and reconstructive wounds`,
          content: `Contaminated traumatic wounds and open fractures need early antibiotics, thorough debridement and irrigation, tetanus prophylaxis and often delayed closure. Bite wounds should rarely be closed primarily except on the face. In burns, infection of the wound and graft is a leading cause of graft loss and sepsis; topical antimicrobials and early excision and grafting are the main defences. In flap surgery, an infected haematoma under a flap can compress its pedicle; increasing swelling, pain and discoloration of a flap must be reported to the plastic surgery team immediately.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many of the most effective prevention measures cost almost nothing: not shaving, giving one correctly timed dose of an inexpensive antibiotic and then stopping, washing hands, keeping theatre doors closed, completing the checklist, handling tissue gently and leaving dirty wounds open. Conversely, many of the most expensive habits, such as five-day courses of "prophylactic" third-generation cephalosporins, daily wound swabs and routine use of costly dressings, add little or nothing and drive antimicrobial resistance.

The Clean Cut programme developed by the charity Lifebox, working with hospitals in Ethiopia and elsewhere in sub-Saharan Africa, has shown that focusing on a few critical standards, such as skin preparation, instrument sterility, glove integrity, gown and drape sterility, gauze counting and antibiotic timing, can reduce SSI in low-resource hospitals. These are standards that any Nigerian theatre can audit.`,
      subsections: [
        {
          title: `Practical adaptations that work`,
          content: `- Use alcohol-based hand rub for surgical hand preparation when running water is unreliable; it can be produced locally to the WHO formulation.
- Use clippers, not razors. If clippers are unavailable, it is better to leave hair than to shave.
- Use clean drinkable water or boiled cooled water for irrigating open wounds when sterile saline is scarce; for wound cleansing, the evidence suggests no difference in infection.
- Check sterilisation: confirm that autoclave indicator tapes and, where available, chemical indicators have changed colour before opening a set, and report failures.
- Keep a simple SSI surveillance book or electronic register on each ward and at follow-up clinics.
- Teach patients to recognise infection after discharge and to return, rather than visiting a patent medicine store for antibiotics.
- Consider delayed primary closure for dirty abdominal wounds, which reduces SSI and the subsequent cost of dressings.`
        },
        {
          title: `Antibiotic stewardship for the house officer`,
          content: `Antimicrobial resistance is a major and growing problem in Nigeria and across West Africa, and surgical prophylaxis is one of the largest areas of antibiotic use in hospitals. Every prescription you write contributes. Good stewardship in surgery means:
1. A single preoperative dose for clean and clean-contaminated surgery, with intraoperative redosing only when needed.
2. No postoperative continuation of prophylaxis unless a written protocol says otherwise for that procedure.
3. Therapeutic antibiotics for established infection only when indicated, with an indication, a stop or review date and a review once culture results are back.
4. Narrow-spectrum agents wherever possible; reserve carbapenems and other last-line drugs for proven or strongly suspected resistant infection.
5. Source control first: drainage and debridement are more effective than escalating antibiotics.
6. Know your local antibiogram and the hospital policy, and ask the microbiologist when unsure.`
        },
        {
          title: `Surveillance and quality improvement`,
          content: `You cannot improve what you do not measure. Surveillance means counting SSIs using a standard definition, by procedure and wound class, including after discharge, and feeding the results back to surgeons and theatre staff. Even a simple audit, such as the proportion of patients who received prophylaxis within an hour before incision or who were shaved, can reveal fixable problems. Interns are well placed to collect these data during their rotation. Share findings at departmental meetings, and remember that the aim is to improve the system, not to blame individuals.`
        },
        {
          title: `Documentation and handover`,
          content: `Write the wound class and prophylaxis given in the operation note. In the daily ward notes, describe the wound precisely: dressing, discharge (type and amount), erythema (in centimetres from the edge), tenderness, fluctuance, and whether the edges are intact. When you open an infected wound, record what you found, what you sent to the laboratory, what antibiotics you started and why, and when the wound will be reviewed. At handover, name patients with infected wounds or suspected deep infection, say what you are worried about and what would trigger a call to the senior. Clear documentation protects the patient and you.`
        }
      ]
    }
  ],

  keyPoints: [
    `SSI is classified by depth as superficial incisional, deep incisional or organ/space, within 30 days of surgery, or 90 days for some procedures, particularly those leaving an implant`,
    `SSI is the most common healthcare-associated infection in low- and middle-income countries, and rates after gastrointestinal surgery are more than twice as high in low-HDI countries as in high-HDI countries`,
    `The wound class (clean, clean-contaminated, contaminated, dirty) predicts the risk of infection and must be recorded in the operation note`,
    `Infection risk rises with the bacterial inoculum and virulence and falls with host resistance; foreign material, dead tissue and haematoma greatly reduce the dose needed to cause infection`,
    `Do not shave: if hair must be removed, use clippers on the day of surgery`,
    `Give prophylaxis intravenously before incision, within 60 minutes for cefazolin (WHO allows up to 120 minutes), redose cefazolin every 4 hours, and stop at the end of the operation for clean and clean-contaminated surgery`,
    `Cefazolin 2 g IV (3 g if 120 kg or more) is the standard adult prophylactic agent, with metronidazole 500 mg IV when anaerobes are expected`,
    `Alcohol-based chlorhexidine skin preparation, normothermia, glycaemic control, careful technique and the WHO Surgical Safety Checklist are core parts of the prevention bundle`,
    `Most SSIs present on days 5–10; infection within 48 hours suggests group A streptococcus or clostridia and possible necrotising infection`,
    `The treatment of a superficial SSI is opening and draining the wound; antibiotics are added only for spreading erythema beyond 5 cm, systemic signs or high-risk patients`,
    `Deep and organ/space infections, fascial dehiscence and necrotising soft tissue infection need immediate senior review, imaging or theatre`,
    `Prolonged postoperative "prophylaxis" does not reduce SSI and drives antimicrobial resistance, which is a major problem in Nigerian hospitals`
  ],

  examTips: [
    `Be able to state the CDC/NHSN depth classification and surveillance periods, and the four wound classes with an example of each and their approximate infection rates`,
    `Know the principles of antibiotic prophylaxis: indication, choice, dose, timing before incision, redosing interval and duration; examiners often ask what is wrong with a five-day course`,
    `List the elements of an SSI prevention bundle in a logical order: before, during and after surgery`,
    `Know the differential diagnosis of a discharging laparotomy wound and the significance of pink serous discharge before a burst abdomen`,
    `Be ready to describe the clinical signs and immediate management of necrotising soft tissue infection, and the limitations of the LRINEC score`,
    `In an OSCE on wound assessment, always mention hand hygiene, chaperone, exposure, marking the edge of erythema, checking the fascia when the wound is opened, sending pus rather than a dry swab and documenting a review plan`,
    `Know why delayed primary closure is used for dirty abdominal wounds such as typhoid perforation`
  ],

  clinicalPearls: [
    `When a postoperative patient has a fever after the fourth day, take the dressing down and look; a clean dressing can hide a red, swollen wound`,
    `Pink, watery discharge from a laparotomy wound around days 5–10 is a dehiscence until proven otherwise; report it rather than just changing the dressing`,
    `Mark the edge of erythema with a pen and write the time; in an hour or two you will know whether it is spreading`,
    `Pain out of proportion to what you see, or anaesthetic dusky skin, is necrotising infection until a senior has seen the patient`,
    `If you open an infected wound and can feel a gap in the fascia or see bowel, stop, cover with moist saline gauze and call the senior surgeon`,
    `A positive swab from a healthy wound is colonisation; treat the patient, not the culture report`,
    `A chronic discharging sinus over a healed wound usually has a non-absorbable suture or mesh at its base; antibiotics alone will not cure it`,
    `The cheapest prevention is the most effective: a razor-free ward, a correctly timed single dose of cefazolin and a completed checklist`
  ],

  commonMistakes: [
    `Shaving the operative site the night before surgery, or allowing ward staff or relatives to do so`,
    `Giving prophylactic antibiotics on the ward hours before surgery, after the incision, or not at all because nobody prescribed them on the theatre chart`,
    `Continuing "prophylactic" antibiotics for several days after a clean or clean-contaminated operation, often because a drain is in place`,
    `Treating a wound abscess with antibiotics alone instead of opening and draining it`,
    `Swabbing dry or healthy-looking wounds and starting antibiotics because the culture grew skin organisms`,
    `Closing the skin of a dirty wound on the ward, or packing an open wound so tightly that it cannot drain`,
    `Missing a deep or organ/space infection because the skin looks normal, or attributing persistent fever and ileus to the operation alone`,
    `Reassuring a patient with severe wound pain and early systemic illness because the redness is minimal, and missing necrotising infection`
  ],

  references: [
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: World Health Organization; 2018.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surgery. 2017;152(8):784–791.`,
    `National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment (NICE guideline NG125). London: NICE; 2019, updated 2020.`,
    `Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. American Journal of Health-System Pharmacy. 2013;70(3):195–283.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infection Control and Hospital Epidemiology. 1999;20(4):250–278.`,
    `Centers for Disease Control and Prevention, National Healthcare Safety Network. Patient Safety Component Manual, Chapter 9: Surgical Site Infection (SSI) Event. Atlanta: CDC; updated annually.`,
    `Allegranzi B, Bagheri Nejad S, Combescure C, et al. Burden of endemic health-care-associated infection in developing countries: systematic review and meta-analysis. Lancet. 2011;377(9761):228–241.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infectious Diseases. 2018;18(5):516–525.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. New England Journal of Medicine. 2009;360(5):491–499.`,
    `Darouiche RO, Wall MJ, Itani KMF, et al. Chlorhexidine-alcohol versus povidone-iodine for surgical-site antisepsis. New England Journal of Medicine. 2010;362(1):18–26.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clinical Infectious Diseases. 2014;59(2):e10–e52.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. New England Journal of Medicine. 2015;372(21):1996–2005.`,
    `Tita ATN, Szychowski JM, Boggess K, et al. Adjunctive azithromycin prophylaxis for cesarean delivery. New England Journal of Medicine. 2016;375(13):1231–1241.`,
    `Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Critical Care Medicine. 2004;32(7):1535–1541.`,
    `Wilson AP, Treasure T, Sturridge MF, Grüneberg RN. A scoring method (ASEPSIS) for postoperative wound infections for use in clinical trials of antibiotic prophylaxis. Lancet. 1986;1(8476):311–313.`,
    `Forrester JA, Koritsanszky LA, Amenu D, et al. Clean Cut (adaptive, multimodal surgical infection prevention programme) for low-resource settings: a prospective quality improvement study. British Journal of Surgery. 2021;108(6):727–734.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman is on the ward on the sixth day after an open cholecystectomy. She has a temperature of 38.2 °C and her subcostal wound is red, warm and tender, with a fluctuant area at its lateral end. The fascia was closed with a continuous loop suture. Her pulse is 96 per minute and erythema extends about 2 cm from the wound. What is the most appropriate management?`,
      options: [
        `Start oral amoxicillin-clavulanate and review in three days`,
        `Arrange an urgent CT scan of the abdomen before any intervention`,
        `Remove the sutures over the fluctuant area, drain the pus, send it for culture and dress the wound`,
        `Apply a topical antibiotic ointment and cover with a dry dressing`,
        `Return her to theatre for formal wound exploration under general anaesthesia`
      ],
      correctAnswer: 2,
      explanation: `This is a superficial incisional SSI with a localised collection. The treatment is source control: open the wound over the collection, drain and culture the pus, check that the fascia is intact and dress the cavity. Antibiotics alone do not cure a collection, and with erythema of only 2 cm and no marked systemic upset they are not routinely needed. CT is unnecessary for an obvious superficial collection. Topical ointment is ineffective, and theatre is not needed for a simple superficial abscess.`
    },
    {
      id: 'q2',
      question: `A 30-year-old man is scheduled for elective open inguinal hernia repair with polypropylene mesh. The ward nurse asks how to prepare the groin, which is hairy. What should you advise?`,
      options: [
        `Do not remove hair routinely; if it must be removed, use electric clippers on the day of surgery`,
        `Shave the groin with a new razor on the evening before surgery`,
        `Shave the groin in theatre immediately before the skin preparation`,
        `Ask the patient to shave himself at home the day before admission`,
        `Apply a chlorhexidine wash and shave the area the morning of surgery`
      ],
      correctAnswer: 0,
      explanation: `Shaving with a razor causes small skin abrasions that become colonised and increases SSI; WHO, CDC and NICE all recommend no routine hair removal and, if it is necessary, clipping as close to surgery as possible. Shaving the night before is the worst option because the abrasions have hours to become colonised. Shaving in theatre still causes abrasions. Asking the patient to shave at home has the same problem. A chlorhexidine wash does not cancel the harm of shaving.`
    },
    {
      id: 'q3',
      question: `You are the house officer for an elective open right hemicolectomy in a 62-year-old man weighing 78 kg with no allergies. The anaesthetist asks what antibiotic prophylaxis is planned. Which regimen is most appropriate?`,
      options: [
        `Ceftriaxone 1 g IV daily for five days starting on the ward the evening before surgery`,
        `Oral ciprofloxacin 500 mg twice daily for seven days after surgery`,
        `Metronidazole 500 mg IV alone at induction`,
        `Cefazolin 2 g IV at induction, continued 8-hourly until the drain is removed`,
        `Cefazolin 2 g IV plus metronidazole 500 mg IV within 60 minutes before incision, with cefazolin redosed if surgery exceeds 4 hours`
      ],
      correctAnswer: 4,
      explanation: `Colorectal surgery needs cover for Gram-negative bacilli and anaerobes, so a cephalosporin plus metronidazole given before incision is standard, with cefazolin redosed every 4 hours. Starting the evening before and continuing for five days is wrong in timing and duration. Postoperative oral ciprofloxacin is not prophylaxis because it is not in the tissue at incision. Metronidazole alone misses aerobic Gram-negatives. Continuing until drain removal adds resistance without reducing SSI.`
    },
    {
      id: 'q4',
      question: `A 58-year-old woman on the eighth day after an emergency laparotomy for perforated sigmoid diverticulitis tells the nurse her dressing is soaked. You find copious pink, watery fluid from the midline wound, which is otherwise intact. She is comfortable. What is the most likely diagnosis?`,
      options: [
        `A seroma that should be aspirated on the ward`,
        `An impending fascial dehiscence requiring urgent senior review`,
        `A superficial SSI that needs a swab and oral antibiotics`,
        `A normal postoperative discharge that needs a more absorbent dressing`,
        `A urinary leak from bladder injury during surgery`
      ],
      correctAnswer: 1,
      explanation: `Copious serosanguinous ("pink") discharge from a laparotomy wound around days 5–10 is the classic warning sign of fascial dehiscence, especially after emergency surgery for peritonitis. It must be reported to the senior surgeon urgently, because it may progress to a burst abdomen. A seroma is not usually pink, is uncommon in midline laparotomy and should not be aspirated here. Superficial SSI produces pus and redness. Treating it as normal discharge risks missing dehiscence. Bladder injury is much less likely.`
    },
    {
      id: 'q5',
      question: `A 40-year-old man had excision of a large lipoma from his back 36 hours ago. He now has severe pain, a temperature of 39 °C, pulse 124 per minute and BP 92/58 mmHg. The skin around the wound is dusky with a few bullae, and the area of swelling extends well beyond the redness. His LRINEC score is 4. What is the best next step?`,
      options: [
        `Reassure him that the low LRINEC score excludes necrotising fasciitis and start oral flucloxacillin`,
        `Open the wound on the ward, pack it and review in the morning`,
        `Arrange an MRI scan and review with the result`,
        `Resuscitate, start broad-spectrum IV antibiotics and call the senior surgeon for emergency surgical exploration`,
        `Elevate the area and mark the erythema, then review in four hours`
      ],
      correctAnswer: 3,
      explanation: `Early onset, severe pain, dusky skin, bullae, oedema beyond the erythema and septic shock strongly suggest necrotising soft tissue infection, possibly streptococcal or clostridial. This needs resuscitation, broad-spectrum antibiotics and emergency debridement. The LRINEC score has poor sensitivity and a low score must never exclude the diagnosis in a sick patient. Ward drainage is inadequate. MRI delays surgery. Marking and observing is appropriate for simple cellulitis, not for a shocked patient with these signs.`
    },
    {
      id: 'q6',
      question: `A 27-year-old woman is undergoing an emergency caesarean section for obstructed labour after 18 hours of labour with ruptured membranes. She weighs 70 kg and has no allergies. What is the best antibiotic prophylaxis according to current evidence?`,
      options: [
        `Cefazolin 2 g IV before skin incision, with adjunctive azithromycin 500 mg IV if the unit protocol supports it`,
        `Cefazolin 2 g IV after the cord is clamped to avoid exposing the baby`,
        `Ampicillin 500 mg orally four times daily for five days after surgery`,
        `Ceftriaxone 1 g IV daily for seven days after surgery`,
        `No prophylaxis because emergency caesarean section is a clean operation`
      ],
      correctAnswer: 0,
      explanation: `Prophylaxis before skin incision reduces maternal infection more than giving it after cord clamping and does not harm the baby. In women in labour or with ruptured membranes, the C/SOAP trial showed that adding azithromycin reduced infection, and many protocols include it. Giving the drug only after cord clamping is outdated. Postoperative oral ampicillin and prolonged ceftriaxone are not prophylaxis and promote resistance. Caesarean section is clean-contaminated, not clean, and prophylaxis is always indicated.`
    },
    {
      id: 'q7',
      question: `A 35-year-old man underwent laparotomy for typhoid ileal perforation with gross faecal contamination of the peritoneum. The surgeon closed the fascia and left the skin and subcutaneous tissue open, lightly packed. On the second postoperative day a relative asks why the wound was not stitched. What is the best explanation?`,
      options: [
        `The skin will be left to heal entirely on its own because suturing is never done after peritonitis`,
        `The surgeon ran out of time and will close it in theatre tomorrow`,
        `Leaving the skin open avoids trapping bacteria in the fat and allows delayed primary closure in a few days if the wound is clean`,
        `It was left open so that antibiotics can be poured into the wound daily`,
        `It is left open because closed skin cannot be inspected for bleeding`
      ],
      correctAnswer: 2,
      explanation: `A dirty wound, such as one contaminated by typhoid perforation, has a high infection rate if the skin is closed primarily, because bacteria are trapped in poorly perfused fat. Leaving skin and fat open, then performing delayed primary closure around the fourth or fifth day if it is clean, reduces SSI. It is not true that suturing is never done. Time pressure is not the reason. Instilling antibiotics into the wound is not recommended. Bleeding inspection is not the rationale.`
    },
    {
      id: 'q8',
      question: `A 50-year-old man had an open appendicectomy five days ago. His wound is slightly pink at the edges, dry and not tender, and he is afebrile and eating. A routine wound swab taken by the ward team grows a scanty mixed growth of coagulase-negative staphylococci. What should you do?`,
      options: [
        `Start IV vancomycin because coagulase-negative staphylococci are often resistant`,
        `Open the wound to look for pus`,
        `Repeat the swab daily until it is negative`,
        `Start oral flucloxacillin for seven days`,
        `No antibiotics; this is colonisation of a healing wound, and routine swabbing of healthy wounds should stop`
      ],
      correctAnswer: 4,
      explanation: `A dry, non-tender wound in a well, afebrile patient is healing normally, and a scanty mixed growth of skin organisms represents colonisation, not infection. The patient, not the culture report, should be treated. Vancomycin or flucloxacillin would be unnecessary and would promote resistance. Opening a healthy wound causes harm. Repeating swabs adds cost and the same uninterpretable results. Swabs should be taken only from wounds that appear infected.`
    },
    {
      id: 'q9',
      question: `A 68-year-old man weighing 82 kg is having elective open repair of an abdominal incisional hernia with mesh. Cefazolin 2 g IV was given at induction at 09:00. Because of dense adhesions the operation is still in progress at 13:30. What should you advise the anaesthetist?`,
      options: [
        `No further antibiotic is needed because a single dose covers the entire operation`,
        `Give a further dose of cefazolin 2 g IV now`,
        `Switch to IV meropenem because the operation has become prolonged`,
        `Give the next dose on the ward six hours after the first`,
        `Give cefazolin 2 g IV three times daily for five days after surgery because mesh was used`
      ],
      correctAnswer: 1,
      explanation: `Cefazolin has a short half-life and should be redosed every 4 hours during surgery to maintain tissue levels; at 13:30 the 4-hour point has passed, so a further dose should be given now. Assuming one dose covers any duration is incorrect. Meropenem is a reserve agent with no role in prophylaxis. Waiting until the ward leaves the wound unprotected during the remainder of surgery. Five days of antibiotics after mesh repair does not reduce SSI and promotes resistance.`
    },
    {
      id: 'q10',
      question: `On the seventh day after a low anterior resection, a 60-year-old woman has a temperature of 38.8 °C, pulse 112 per minute, increasing lower abdominal pain and ileus. Her midline wound looks clean and dry. Her CRP was 120 mg/L on day 3 and is now 260 mg/L. What is the most appropriate next step?`,
      options: [
        `Reassure her that the wound is clean and that the fever is from atelectasis`,
        `Take a wound swab and start oral antibiotics`,
        `Remove the skin staples to look for pus in the subcutaneous fat`,
        `Resuscitate, send blood cultures, start IV antibiotics, inform the senior surgeon and arrange contrast CT of the abdomen and pelvis`,
        `Repeat the CRP in 48 hours before deciding what to do`
      ],
      correctAnswer: 3,
      explanation: `Fever, tachycardia, worsening pain, ileus and a rising CRP after the third day suggest an organ/space infection such as an anastomotic leak or pelvic abscess, which can occur with a normal-looking wound. She needs resuscitation, cultures, IV antibiotics, senior review and contrast CT to guide drainage or relaparotomy. Attributing the fever to atelectasis is dangerous. A swab of a dry wound is pointless. Removing staples addresses the wrong layer. Waiting 48 hours delays source control.`
    },
    {
      id: 'q11',
      question: `A 33-year-old woman is listed for elective breast reduction. She reports that she developed "a rash" with amoxicillin as a child but cannot remember details; she has since tolerated cefalexin for a urinary infection. What is the most appropriate prophylaxis?`,
      options: [
        `No prophylaxis because she may be allergic`,
        `Vancomycin 15 mg/kg IV infused over the hour after incision`,
        `Gentamicin 5 mg/kg IV alone`,
        `Clindamycin 900 mg IV, because any penicillin allergy label rules out cephalosporins`,
        `Cefazolin 2 g IV within 60 minutes before incision`
      ],
      correctAnswer: 4,
      explanation: `A vague childhood rash with amoxicillin is a low-risk history, and she has since tolerated a cephalosporin, so cefazolin, the most effective agent against staphylococci, is appropriate. Withholding prophylaxis is unjustified for a major breast operation. Vancomycin given after incision is mistimed and less effective against sensitive staphylococci. Gentamicin alone gives poor Gram-positive cover. Clindamycin is reserved for convincing severe reactions; a vague label should not push you to a less effective drug.`
    },
    {
      id: 'q12',
      question: `A 54-year-old man with type 2 diabetes is admitted for an elective open inguinal hernia repair. His capillary glucose is 17 mmol/L and his HbA1c is 10.5% (91 mmol/mol). He is otherwise well. What is the most appropriate action?`,
      options: [
        `Postpone the elective operation and optimise his diabetes control with the medical team before rescheduling`,
        `Proceed with surgery today and give extra prophylactic antibiotics for five days`,
        `Proceed today with an insulin infusion and no further action`,
        `Proceed today and accept the risk because hernia repair is clean surgery`,
        `Cancel the operation permanently because diabetes is a contraindication to mesh repair`
      ],
      correctAnswer: 0,
      explanation: `Poor long-term control (HbA1c well above about 8.5%, 69 mmol/mol) and high glucose increase SSI and other complications. For a non-urgent elective operation, it is best to postpone and optimise control before rescheduling. Extended antibiotics do not compensate for poor glycaemic control. An insulin infusion can manage the acute glucose but does not address chronic poor control when surgery can safely wait. Clean surgery still carries risk. Diabetes is not a permanent contraindication.`
    },
    {
      id: 'q13',
      question: `You are scrubbing to assist with a laparotomy. The scrub nurse has painted the abdomen with an alcohol-based chlorhexidine solution and the surgeon is in a hurry to drape and use diathermy. Pooled solution is visible in the umbilicus and flanks. What is the most important safety step?`,
      options: [
        `Cover the pooled solution with drapes so it does not drip`,
        `Wash the solution off with saline and repaint with aqueous povidone-iodine`,
        `Proceed immediately because chlorhexidine is not flammable`,
        `Remove pooled solution and allow the skin to dry completely before draping and using diathermy`,
        `Use bipolar diathermy only, which avoids any fire risk`
      ],
      correctAnswer: 3,
      explanation: `Alcohol-based antiseptics are flammable; pooled solution under drapes can ignite with diathermy and cause theatre fires and burns. The solution must be allowed to dry fully and pools removed before draping. Covering pools with drapes traps alcohol vapour and increases the danger. Washing it off loses the benefit of the superior antiseptic. The alcohol component is highly flammable. Bipolar diathermy reduces but does not eliminate the risk, and the correct step is to let the skin dry.`
    },
    {
      id: 'q14',
      question: `A 46-year-old woman opened on the ward for a superficial SSI after an abdominal hysterectomy now has erythema extending 7 cm from the wound edge, a temperature of 38.9 °C and pulse 114 per minute. The fascia is intact and the pus has been drained. What further treatment is indicated?`,
      options: [
        `No antibiotics, because drainage alone is sufficient for every superficial SSI`,
        `Topical antiseptic dressing only`,
        `A short course of antibiotics covering staphylococci, Gram-negative organisms and anaerobes in addition to drainage`,
        `Immediate return to theatre for fascial debridement`,
        `IV vancomycin and meropenem for 14 days`
      ],
      correctAnswer: 2,
      explanation: `Erythema more than 5 cm from the edge, fever above 38.5 °C and heart rate above 110 per minute are IDSA criteria for adding antibiotics to drainage of an SSI. After gynaecological surgery, cover should include staphylococci, Gram-negatives and anaerobes. Drainage alone is enough only without spreading or systemic infection. Topical dressings do not treat cellulitis. The fascia is intact, so fascial debridement is not indicated. Broad-spectrum reserve agents for 14 days are excessive without evidence of resistance.`
    },
    {
      id: 'q15',
      question: `When you open a lower midline laparotomy wound on day 7 to drain pus, you find that your probing finger passes through a defect in the fascia and you can see a loop of small bowel. The patient is stable. What should you do immediately?`,
      options: [
        `Pack the defect tightly with dry gauze and review in the morning`,
        `Stop, cover the wound with warm saline-soaked sterile gauze, keep the patient nil by mouth and call the senior surgeon now`,
        `Close the skin over the defect with interrupted sutures on the ward`,
        `Irrigate the peritoneal cavity through the defect with povidone-iodine`,
        `Apply an abdominal binder and mobilise the patient`
      ],
      correctAnswer: 1,
      explanation: `A fascial defect with visible bowel is a deep incisional infection with dehiscence. The intern should stop, protect the bowel with moist sterile dressings, keep the patient nil by mouth and call the senior surgeon for a decision on theatre. Tight dry packing can injure bowel and delays definitive care. Closing skin over an infected fascial defect traps infection. Irrigating the peritoneal cavity with antiseptic is inappropriate on the ward. A binder and mobilisation risk evisceration.`
    },
    {
      id: 'q16',
      question: `A ward audit shows that most patients undergoing elective clean-contaminated surgery receive IV ceftriaxone twice daily for 5–7 days after their operation, often "because there is a drain". As the house officer presenting the audit, what is the best evidence-based recommendation?`,
      options: [
        `Continue the current practice, since drains increase infection risk`,
        `Give a single appropriately timed preoperative dose, redose only for long operations, and stop at the end of surgery`,
        `Change to oral ciprofloxacin for seven days to shorten hospital stay`,
        `Extend the course until all drains and sutures have been removed`,
        `Replace ceftriaxone with meropenem because of local resistance`
      ],
      correctAnswer: 1,
      explanation: `WHO and CDC recommend that prophylaxis is not continued after the operation for clean and clean-contaminated surgery, even if a drain is present; prolonged courses do not reduce SSI and promote resistance and Clostridioides difficile infection. Continuing current practice ignores the evidence. Oral ciprofloxacin is still unnecessary postoperative antibiotic exposure. Extending until drain removal makes the problem worse. Meropenem is a reserve agent and has no role in routine prophylaxis.`
    },
    {
      id: 'q17',
      question: `A 25-year-old man had laparotomy and repair of a small bowel injury after a stab wound 11 days ago. He is now febrile with lower abdominal pain, diarrhoea and tenderness on rectal examination. Ultrasound shows a 6 cm well-defined pelvic collection. He is stable on IV antibiotics. What is the best definitive management?`,
      options: [
        `Continue IV antibiotics alone for six weeks`,
        `Immediate relaparotomy and washout`,
        `Oral antibiotics and discharge with clinic review`,
        `Repeat the ultrasound in one week to see if it resolves`,
        `Image-guided percutaneous or transrectal drainage of the collection with continued antibiotics`
      ],
      correctAnswer: 4,
      explanation: `A single well-defined organ/space collection in a stable patient is best drained under image guidance, which provides source control and avoids a repeat laparotomy. Antibiotics alone rarely cure an abscess of this size and prolonged courses add harm. Relaparotomy is reserved for multiple collections, generalised peritonitis, an uncontrolled leak or failed drainage. Discharging him on oral antibiotics leaves the source untreated. Waiting a week for repeat imaging delays source control in a febrile patient.`
    },
    {
      id: 'q18',
      question: `A 4-year-old boy weighing 16 kg is having an emergency appendicectomy for an inflamed, non-perforated appendix. Which prophylaxis is most appropriate?`,
      options: [
        `Cefazolin 480 mg IV plus metronidazole 240 mg IV before incision`,
        `Cefazolin 2 g IV plus metronidazole 500 mg IV before incision`,
        `Oral amoxicillin 250 mg three times daily for five days after surgery`,
        `Ceftriaxone 1 g IV and metronidazole for seven days after surgery`,
        `No prophylaxis, because children have a low infection risk`
      ],
      correctAnswer: 0,
      explanation: `Children receive weight-based prophylaxis: cefazolin 30 mg/kg and metronidazole 15 mg/kg, which for 16 kg is about 480 mg and 240 mg, given before incision. Adult doses are excessive for a small child. Postoperative oral amoxicillin is not prophylaxis and does not cover anaerobes. For non-perforated appendicitis, a seven-day course is unnecessary; prolonged treatment is reserved for complicated (perforated) disease. Appendicectomy is at least clean-contaminated surgery, so prophylaxis is indicated regardless of age.`
    },
    {
      id: 'q19',
      question: `A 39-year-old woman presents eight months after a laparoscopic-converted-to-open repair of an incisional hernia with a braided multifilament mesh. She has a persistent discharging sinus at the end of her scar that has failed three courses of oral antibiotics. Ultrasound shows a tract leading to the mesh. What is the most likely reason for treatment failure?`,
      options: [
        `She has been given the wrong antibiotic each time`,
        `She is not taking the antibiotics as prescribed`,
        `Bacteria in a biofilm on the mesh are protected from host defences and antibiotics, so the mesh usually needs removal`,
        `The sinus is a keloid scar that needs steroid injection`,
        `She has developed an incisional hernia that is pressing on the skin`
      ],
      correctAnswer: 2,
      explanation: `Late infection with a sinus tracking to a braided mesh is typical of biofilm infection on a foreign body. Organisms in biofilm resist host defences and antibiotics, so cure usually requires removal of the infected mesh, a decision for the senior surgeon. Choosing a different antibiotic or blaming adherence misses this principle. A keloid does not produce a discharging sinus. A recurrent hernia does not explain a chronic discharging tract to the mesh.`
    },
    {
      id: 'q20',
      question: `On a busy surgical ward with unreliable running water, theatre staff report that they cannot complete a full surgical scrub before every case. What is the best evidence-based alternative for surgical hand preparation?`,
      options: [
        `Washing with plain soap and stored water only`,
        `Wearing two pairs of gloves without hand preparation`,
        `Wiping the hands with a povidone-iodine swab`,
        `Surgical hand rub with an alcohol-based preparation on clean, dry hands, following the recommended technique`,
        `Skipping hand preparation for short operations under 30 minutes`
      ],
      correctAnswer: 3,
      explanation: `WHO considers surgical hand preparation with an alcohol-based hand rub to be as effective as scrubbing with antimicrobial soap; it is quick and does not depend on running water, and it can be produced locally to the WHO formulation. Plain soap washing alone is less effective for surgical preparation. Double gloving does not replace hand antisepsis. A povidone-iodine wipe is not a recognised surgical hand preparation. No operation is short enough to skip hand preparation.`
    },
    {
      id: 'q21',
      question: `A 72-year-old woman is three days into her recovery from an open reduction and internal fixation of a hip fracture. The nurses report that she has become confused and is eating poorly. Her temperature is 37.4 °C and her white cell count is normal. Her urine dipstick is negative and her chest is clear. What should you do next?`,
      options: [
        `Attribute the confusion to her age and review in a week`,
        `Prescribe haloperidol and continue routine observations`,
        `Start empirical IV meropenem for presumed sepsis`,
        `Take down the dressing, examine the wound and the surrounding thigh, and check glucose, CRP and renal function`,
        `Request an MRI of the brain`
      ],
      correctAnswer: 3,
      explanation: `Older patients often do not mount a fever or leukocytosis, and new confusion and poor intake may be the only signs of infection, including SSI over an implant. The wound must be inspected and basic tests checked before other explanations are accepted. Attributing confusion to age misses treatable causes. Sedation without assessment is unsafe. Empirical meropenem without a source or sepsis criteria is poor stewardship. Brain MRI is premature when common causes have not been examined.`
    },
    {
      id: 'q22',
      question: `A 31-year-old man had debridement and split-thickness skin grafting of a leg wound five days ago. On first inspection of the graft, there is green discharge with a sweet smell and part of the graft has liquefied. Swab shows Pseudomonas aeruginosa. What is the most appropriate management?`,
      options: [
        `Leave the dressing undisturbed for another five days to allow the graft to take`,
        `Start oral amoxicillin and continue the same dressing`,
        `Inform the plastic surgery team, perform frequent cleansing and dressing changes with an appropriate topical antimicrobial, and plan regrafting of lost areas when the bed is clean`,
        `Remove the whole graft immediately and close the wound primarily`,
        `Apply a tight compression bandage to prevent further fluid collection`
      ],
      correctAnswer: 2,
      explanation: `Infection is a leading cause of graft loss. A Pseudomonas-infected graft bed needs early recognition, senior plastic surgery review, frequent cleansing and topical antimicrobial dressings, then regrafting of lost areas once the bed is clean. Leaving the dressing undisturbed allows further loss. Amoxicillin does not cover Pseudomonas. Removing all the graft and closing primarily is not possible over a large defect and ignores surviving graft. Tight compression does not treat infection and may harm the graft.`
    },
    {
      id: 'q23',
      question: `On the third postoperative day after a total thyroidectomy, a patient develops a tense, painful swelling under the wound with purple discolouration of the overlying skin, but no fever. She had a large bruise the day before. Her voice is normal and there is no stridor. What is the most likely diagnosis?`,
      options: [
        `A wound haematoma, which predisposes to infection and may need evacuation`,
        `A superficial SSI requiring immediate oral antibiotics`,
        `A seroma that should be aspirated on the ward`,
        `A contact dermatitis from the dressing`,
        `Necrotising fasciitis of the neck`
      ],
      correctAnswer: 0,
      explanation: `Early tense swelling with purple discolouration and preceding bruising, without fever, suggests a haematoma. Haematoma is an excellent culture medium and predisposes to infection; after thyroidectomy it can also compress the airway, so it requires prompt senior review and often evacuation. Superficial SSI is usually later, with warmth and pus. Seromas are less discoloured and painful. Contact dermatitis follows the dressing outline and itches. Necrotising fasciitis would cause systemic toxicity and severe progressive pain.`
    },
    {
      id: 'q24',
      question: `You are planning a quality improvement project on SSI on your surgical unit. Many patients are discharged on the third postoperative day and are not reviewed until six weeks later. What is the most important feature of the surveillance method you design?`,
      options: [
        `Count only infections seen on the ward, because they are verified by doctors`,
        `Count positive wound swab results from the laboratory as the measure of SSI`,
        `Ask surgeons to report infections voluntarily at the monthly meeting`,
        `Record infections only in patients who were readmitted`,
        `Use a standard definition with active follow-up to 30 days after discharge, such as clinic review or telephone or photo follow-up`
      ],
      correctAnswer: 4,
      explanation: `A large proportion of SSIs, often quoted as up to half, present after discharge, especially after short stays. Valid surveillance needs a standard definition and active post-discharge follow-up to the end of the surveillance period, for example by telephone, text or wound photographs. Counting only ward infections or readmissions misses most superficial infections. Swab results reflect sampling habits and colonisation, not true SSI. Voluntary reporting is incomplete and biased.`
    },
    {
      id: 'q25',
      question: `A 29-year-old man with a 3-day-old dog bite laceration of the forearm is brought to theatre for debridement. The wound is contaminated, sloughy and red at the edges. The registrar asks how this wound should be classified and how antibiotics are viewed in this case. What is the best answer?`,
      options: [
        `Clean wound; a single prophylactic dose is enough`,
        `Dirty or infected wound; antibiotics here are treatment rather than prophylaxis and continue as a course after debridement`,
        `Clean-contaminated wound; no antibiotics are needed after surgery`,
        `Contaminated wound; prophylaxis should start 24 hours after surgery`,
        `Clean-contaminated wound; antibiotics should be given only if the culture is positive`
      ],
      correctAnswer: 1,
      explanation: `An old traumatic wound with devitalised tissue and established inflammation is a dirty or infected (class IV) wound. Antibiotics are therapeutic and continue as a course after debridement, chosen to cover bite organisms such as Pasteurella and anaerobes, for example amoxicillin-clavulanate. Classing it as clean or clean-contaminated is incorrect because it is a traumatic, infected wound. Starting antibiotics 24 hours after surgery is mistimed. Waiting for culture delays necessary treatment.`
    }
  ]
};

export default article;
