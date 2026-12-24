import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Site Infections: Prevention, Diagnosis and Management`,

  overview: `A surgical site infection (SSI) is an infection of the incision, or of the organ or space opened or manipulated during an operation, that develops within a defined period after surgery. It is the commonest healthcare-associated infection in surgical patients and, in low- and middle-income countries, the commonest healthcare-associated infection of all. Every surgeon will see SSIs, and every surgical team carries some responsibility for the SSIs its patients develop, because a large proportion of them are preventable with measures that are cheap, simple and well supported by evidence.

The consequences of an SSI go far beyond a discharging wound. An infected wound lengthens hospital stay, often by a week or more, multiplies the cost of care, delays adjuvant treatment such as chemotherapy, increases the risk of wound dehiscence and incisional hernia, and in its organ/space form (an intra-abdominal abscess, an anastomotic leak, mediastinitis or an infected joint replacement) can kill. For the patient paying out of pocket, as most Nigerian patients do, an SSI can turn an affordable operation into a financial catastrophe for the household.

Three ideas run through this lecture. First, an SSI is the outcome of a contest between the bacterial inoculum, the virulence of the organisms and the defences of the host; every preventive measure works by reducing the inoculum, or by strengthening the host defences at the moment of contamination. Second, prevention is most effective as a bundle: no single measure abolishes SSI, but several evidence-based measures applied reliably to every patient reduce rates substantially. Third, the treatment of an established incisional SSI is primarily mechanical (opening and draining the wound), while antibiotics are an adjunct for spreading infection, systemic illness or vulnerable hosts.

This lecture covers the definitions used for surveillance, the epidemiology of SSI globally and in West Africa, the pathogenesis and microbiology, wound classification and risk indices, the evidence-based preventive measures before, during and after surgery (including antibiotic prophylaxis with doses), the diagnosis and treatment of established SSI from the superficial wound abscess to the implant infection, the complications, the special groups and the realities of practice in resource-limited settings. It is pitched at the final MBBS examination, with the additional depth that senior residents need for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Define surgical site infection and classify it as superficial incisional, deep incisional or organ/space according to the CDC/NHSN surveillance criteria`,
    `Describe the epidemiology and burden of SSI globally and in low-income settings such as Nigeria, and explain why surveillance matters`,
    `Explain the pathogenesis of SSI in terms of inoculum, virulence and host defence, and name the common causative organisms for different operations`,
    `Classify operative wounds by contamination class and calculate the NNIS risk index, and list the patient and procedural risk factors for SSI`,
    `Apply evidence-based preventive measures before, during and after surgery, including correct choice, dose, timing, re-dosing and duration of antibiotic prophylaxis`,
    `Diagnose an established SSI clinically, choose and interpret appropriate investigations, and distinguish SSI from its mimics`,
    `Manage superficial, deep and organ/space SSIs, including indications for antibiotics, drainage, negative pressure wound therapy and removal of implants`,
    `Adapt SSI prevention and management to special groups and to practice in resource-limited settings, with attention to antimicrobial stewardship`,
  ],

  sections: [
    {
      title: `Definitions and surveillance criteria`,
      content: `Consistent definitions are essential because SSI rates are used to compare surgeons, units and hospitals, and to judge whether a preventive measure works. The most widely used definitions are those of the United States Centers for Disease Control and Prevention National Healthcare Safety Network (CDC/NHSN), first standardised by Horan and colleagues in 1992; the World Health Organization (WHO) uses the same framework in its global guidelines.

An SSI is classified by the deepest tissue layer involved:

| Category | Tissues involved | Time window after surgery |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue of the incision | 30 days |
| Deep incisional | Fascia and muscle layers of the incision | 30 or 90 days, depending on the procedure |
| Organ/space | Any part of the anatomy deeper than the fascia that was opened or manipulated | 30 or 90 days, depending on the procedure |

Older definitions extended the window to one year when an implant was left in place. The current NHSN definitions instead assign a 30-day or 90-day window to each operative category, with the longer window for operations such as joint replacement, hernia repair with mesh, breast surgery, cardiac surgery and craniotomy. Examination questions still often quote "30 days, or one year if an implant is present", and candidates should know both versions.`,
      subsections: [
        {
          title: `Criteria for a superficial incisional SSI`,
          content: `The infection involves only the skin and subcutaneous tissue of the incision and at least one of the following is present:

- Purulent drainage from the superficial incision.
- An organism isolated from an aseptically obtained culture of fluid or tissue from the superficial incision.
- The incision is deliberately opened by the surgeon or attending doctor and the patient has at least one sign or symptom of infection (pain or tenderness, localised swelling, erythema or heat), unless the culture is negative.
- A diagnosis of superficial incisional SSI made by the surgeon or attending doctor.

Two conditions are specifically **not** counted as SSI: a stitch abscess (minimal inflammation and discharge confined to the points of suture penetration) and cellulitis by itself, without one of the criteria above. An infected burn wound and a localised stab-wound infection are also classified separately.`,
        },
        {
          title: `Criteria for deep incisional and organ/space SSI`,
          content: `A **deep incisional SSI** involves the fascia and muscle and is shown by purulent drainage from the deep incision (not from the organ/space), spontaneous dehiscence or deliberate opening of the deep incision in a febrile or tender patient, or an abscess involving the deep incision found on examination, at reoperation, or on imaging.

An **organ/space SSI** involves any part of the body deeper than the fascia that was opened or manipulated, and is shown by purulent drainage from a drain placed into the organ/space, an organism isolated from fluid or tissue in the organ/space, or an abscess found on examination, at reoperation, on histology or on imaging. It must also meet a site-specific definition, for example intra-abdominal infection, mediastinitis, osteomyelitis, endometritis or meningitis.

An anastomotic leak with peritonitis or abscess, an infected collection after splenectomy, mediastinitis after sternotomy and a periprosthetic joint infection are all organ/space SSIs. When an infection involves both superficial and deep layers it is reported as deep incisional.`,
        },
        {
          title: `Wound scoring systems`,
          content: `Because clinical judgement varies, scoring systems have been developed for research and audit:

- **ASEPSIS score** (Wilson and colleagues, 1986): points for Additional treatment, Serous discharge, Erythema, Purulent exudate, Separation of deep tissues, Isolation of bacteria and prolonged inpatient Stay. A score above 20 indicates wound infection, and higher scores indicate greater severity.
- **Southampton wound grading scale**: grades the wound from 0 (normal healing) through bruising, erythema and serous discharge to grade IV (purulent discharge) and grade V (deep or severe infection with or without tissue breakdown).

These scores are most useful in trials and audits. In daily practice the CDC/NHSN criteria are the reference standard.`,
        },
        {
          title: `Why surveillance matters`,
          content: `Surveillance, meaning the systematic collection, analysis and feedback of SSI data, is itself a preventive measure. Units that measure and feed back their own SSI rates to surgeons consistently see those rates fall. Because more than half of SSIs now present after discharge, surveillance must include post-discharge follow-up by clinic review, telephone or text message, or examination of wound photographs; otherwise the true rate is underestimated. In many Nigerian hospitals patients are discharged early to reduce costs, and SSIs are then treated by a local clinic or a patent medicine vendor and never recorded, so the apparent rate is falsely low.`,
        },
      ],
    },
    {
      title: `Epidemiology and burden`,
      content: `SSI is reported in roughly 2–5% of patients undergoing surgery in high-income countries, although the rate varies greatly with the type of operation, from below 1% after clean elective procedures to 20% or more after emergency colorectal surgery. In low- and middle-income countries the burden is much heavier. The WHO identifies SSI as the most frequently surveyed and the commonest healthcare-associated infection in these countries.

The GlobalSurg 1 study, a prospective international cohort of patients undergoing gastrointestinal surgery published in 2018, found that the SSI rate rose as the human development index of the country fell: about 9% in high-income countries, 14% in middle-income countries and 23% in low-income countries. The difference persisted after adjustment for patient and operative factors. The same study found that organisms resistant to the prophylactic antibiotic given were commoner in low-income settings, and that SSI was associated with longer hospital stay and higher mortality.

Nigerian hospital studies, mostly single-centre and of varied methodology, have repeatedly reported SSI rates after general surgery, obstetric surgery and orthopaedic surgery that are higher than those in high-income countries, with Staphylococcus aureus and Gram-negative bacilli (including Escherichia coli, Klebsiella and Pseudomonas species) as the leading isolates and frequent resistance to commonly used antibiotics. Because methods and definitions differ between these studies, a single national figure should not be quoted; the consistent message is that SSI is common, often due to resistant organisms, and under-recorded.`,
      subsections: [
        {
          title: `The cost of an SSI`,
          content: `An SSI harms the patient, the family and the health system:

- **Length of stay**: hospital stay is typically prolonged by a week or more, and readmission is common.
- **Cost**: dressings, antibiotics, further operations and lost earnings multiply the cost of the episode. Where patients pay out of pocket, this is a common route to catastrophic health expenditure.
- **Morbidity**: dehiscence, incisional hernia, chronic sinus, implant failure, delayed adjuvant therapy and poor cosmetic outcome.
- **Mortality**: patients with SSI have a higher risk of death than matched patients without SSI, and most of the excess deaths are due to organ/space infections.
- **Antimicrobial resistance**: every SSI generates antibiotic use, and prolonged or inappropriate use drives resistance in the hospital and community.`,
        },
        {
          title: `Timing of presentation`,
          content: `Most incisional SSIs become clinically evident on the fifth to tenth postoperative day, and many after the patient has gone home. Infections appearing within the first 48 hours are unusual and should raise suspicion of a virulent organism such as Streptococcus pyogenes (group A streptococcus) or Clostridium species, which can cause a rapidly spreading necrotising infection. Infections of implants may present weeks or months after surgery, often with low-virulence organisms such as coagulase-negative staphylococci or Cutibacterium acnes.`,
        },
      ],
    },
    {
      title: `Pathogenesis`,
      content: `Every surgical wound is contaminated with bacteria to some degree; even in a clean operation in a modern theatre, bacteria from the patient's skin and the theatre air reach the wound. Whether infection follows depends on the balance between three factors, often expressed as:

**Risk of SSI ≈ (dose of bacterial contamination × virulence) ÷ resistance of the host**

The classical experimental threshold is that more than about 10⁵ (100,000) organisms per gram of tissue are needed to cause infection in healthy tissue. This threshold falls dramatically in the presence of foreign material: in the classic experiments of Elek and Conen in 1957, a silk suture reduced the number of S. aureus needed to produce a stitch abscess in human skin by a factor of about 10,000, to roughly 100 organisms. This is why implants, mesh, dead tissue, haematoma and multifilament braided sutures increase SSI risk so much.`,
      subsections: [
        {
          title: `Sources of contaminating organisms`,
          content: `- **Endogenous flora (the main source)**: the patient's own skin flora (staphylococci, streptococci, Cutibacterium), and the flora of any hollow viscus opened, such as Gram-negative bacilli and anaerobes from the colon, or vaginal flora at caesarean section and hysterectomy.
- **Exogenous sources**: the theatre team (hands, nasal carriage, shedding of skin squames), the theatre air, inadequately sterilised instruments, contaminated antiseptic solutions or irrigation fluids, and linen.
- **Haematogenous seeding**: occasionally an implant is seeded from a distant focus such as a urinary tract infection, a skin infection or an intravenous cannula site, sometimes long after surgery.

Nasal carriage of S. aureus is present in about a fifth to a third of people and is an important risk factor for staphylococcal SSI, particularly in cardiac and orthopaedic surgery.`,
        },
        {
          title: `The decisive period and host defences`,
          content: `Experimental work in the 1960s (Burke and Miles) showed that there is a "decisive period" of a few hours after bacteria are introduced into tissue, during which the fate of the inoculum is determined. Antibiotics are effective in preventing infection only if they are present in the tissue during this period, which is why prophylaxis must be given before the incision and not afterwards.

Host defence at the wound depends largely on neutrophil killing, which requires oxygen to generate reactive oxygen species (the oxidative burst). Anything that reduces tissue oxygen tension impairs this defence: hypothermia (through vasoconstriction), hypovolaemia, pain, smoking, anaemia, tight closure under tension and diathermy-burnt or crushed tissue. Hyperglycaemia impairs neutrophil chemotaxis and phagocytosis. Malnutrition, steroids, chemotherapy, uncontrolled HIV infection and uraemia impair host defences more broadly.`,
        },
        {
          title: `Biofilm and the infected implant`,
          content: `Many organisms, notably S. aureus, coagulase-negative staphylococci and Pseudomonas aeruginosa, adhere to foreign surfaces and produce an extracellular polysaccharide matrix called a biofilm. Within a biofilm the bacteria grow slowly, are protected from neutrophils and antibodies, and tolerate antibiotic concentrations hundreds of times higher than those that kill free-floating (planktonic) bacteria. This explains why an established infection of a mesh, joint prosthesis, vascular graft or orthopaedic plate often cannot be cured with antibiotics alone, and why removal of the implant is frequently necessary.`,
        },
      ],
    },
    {
      title: `Microbiology of surgical site infection`,
      content: `The organisms causing an SSI are predicted mainly by the operation and the flora of the tissues breached. In clean operations the skin flora predominates; when a hollow viscus is opened, its flora predominates and infections are often polymicrobial.

| Operation | Usual organisms |
|---|---|
| Clean surgery (hernia, breast, thyroid, orthopaedic, cardiac, vascular) | S. aureus, coagulase-negative staphylococci, streptococci |
| Gastroduodenal and biliary surgery | Enteric Gram-negative bacilli, enterococci, streptococci, occasionally anaerobes |
| Appendicectomy and colorectal surgery | Gram-negative bacilli (E. coli, Klebsiella), anaerobes (Bacteroides fragilis), enterococci |
| Caesarean section and hysterectomy | Gram-negative bacilli, group B streptococci, enterococci, anaerobes, genital mycoplasmas |
| Urological surgery with urine entry | Gram-negative bacilli, enterococci |
| Head and neck surgery through mucosa | Oral streptococci, anaerobes, S. aureus |
| Implant surgery (late infection) | Coagulase-negative staphylococci, Cutibacterium acnes, S. aureus |

S. aureus remains the single commonest organism isolated from SSIs overall.`,
      subsections: [
        {
          title: `Resistant organisms`,
          content: `- **Methicillin-resistant S. aureus (MRSA)**: resistant to all beta-lactams (except the newest anti-MRSA cephalosporins). Prophylaxis with cefazolin does not cover it, and units with a high MRSA rate, or known carriers, may need vancomycin or another agent added.
- **Extended-spectrum beta-lactamase (ESBL) producing Enterobacterales**: resistant to third-generation cephalosporins such as ceftriaxone. ESBL-producing E. coli and Klebsiella are frequently reported in Nigerian hospital and community isolates, a pattern linked to the widespread use of ceftriaxone and other third-generation cephalosporins.
- **Carbapenem-resistant organisms**: increasingly reported and very difficult to treat.
- **Pseudomonas aeruginosa and Acinetobacter**: common in patients with prolonged hospital stay, intensive care admission and burns.

Knowledge of the local antibiogram, produced by the hospital microbiology laboratory from its own isolates, is the basis of rational empirical treatment.`,
        },
        {
          title: `Early, rapidly spreading infection`,
          content: `A wound that becomes extremely painful, swollen and discoloured within 24–48 hours of surgery, with systemic toxicity, should be presumed to be a necrotising soft tissue infection until proved otherwise:

- **Group A streptococcus**: rapidly spreading erythema and oedema, pain out of proportion to signs, early toxic shock, thin "dishwater" discharge.
- **Clostridial infection (gas gangrene)**: severe pain, bronze or dusky skin, crepitus, thin brown foul discharge and gas on imaging; classically after contaminated trauma or bowel surgery.
- **Polymicrobial necrotising fasciitis**: after bowel, perineal or abdominal wall surgery, especially in diabetic patients.

These are surgical emergencies that need urgent radical debridement, high-dose antibiotics and resuscitation. Their detailed management is covered in the separate lecture on necrotising soft tissue infections.`,
        },
      ],
    },
    {
      title: `Wound classification and risk assessment`,
      content: `The traditional wound classification describes the degree of contamination at the time of operation. It was established by the National Research Council in the 1960s and adopted by the CDC, and remains the commonest way to predict SSI risk and to decide on antibiotic prophylaxis.

| Class | Definition | Examples | Approximate traditional SSI rate |
|---|---|---|---|
| I Clean | Uninfected wound, no inflammation, respiratory, alimentary, genital and urinary tracts not entered; closed primarily | Inguinal hernia repair, thyroidectomy, mastectomy | 1–5% |
| II Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective colectomy, caesarean section | 3–11% |
| III Contaminated | Open fresh accidental wounds, major break in sterile technique, gross spillage from the gut, acute non-purulent inflammation | Fresh open fracture, appendicectomy for non-perforated inflamed appendix with spillage | 10–17% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue, existing clinical infection or perforated viscera | Perforated appendix with pus, faecal peritonitis, drainage of abscess | Over 25% |

The rates quoted are approximate and come from older series; modern rates are lower in high-income settings but often similar or higher in low-income settings. The wound class is a crude predictor, because it ignores patient factors and the duration of surgery.`,
      subsections: [
        {
          title: `The NNIS risk index`,
          content: `The National Nosocomial Infections Surveillance (NNIS) risk index, described by Culver and colleagues in 1991, improves prediction by adding a patient factor and a procedural factor to the wound class. One point is scored for each of:

1. An ASA physical status score of 3, 4 or 5.
2. A contaminated or dirty-infected wound (class III or IV).
3. An operation lasting longer than T hours, where T is the 75th percentile of duration for that type of operation.

The index ranges from 0 to 3, and the SSI rate rises steadily with each point. A patient with a clean wound who is ASA 3 and has a long operation (score 2) may be at greater risk than a fit patient undergoing a short contaminated operation (score 1). In laparoscopic cholecystectomy and colectomy, a laparoscopic approach reduces the risk, and the NHSN later adjusted the index for this.`,
        },
        {
          title: `Patient-related risk factors`,
          content: `| Risk factor | Mechanism and comment |
|---|---|
| Diabetes mellitus and perioperative hyperglycaemia | Impaired neutrophil function; risk rises with glucose level, including in non-diabetic patients |
| Obesity | Poorly vascularised fat, dead space, long incisions, inadequate antibiotic tissue levels if dose not adjusted |
| Malnutrition and hypoalbuminaemia | Impaired immunity and healing; common in Nigerian surgical patients with chronic disease or cancer |
| Smoking | Vasoconstriction and tissue hypoxia; stopping 4–8 weeks before surgery reduces wound complications |
| Immunosuppression | Steroids, chemotherapy, biologics, uncontrolled HIV infection |
| Remote infection | Urinary, chest or skin infection at the time of surgery seeds the wound |
| Nasal carriage of S. aureus | Endogenous source of staphylococcal SSI |
| Extremes of age | Neonates and the very elderly have impaired defences |
| Prolonged preoperative stay | Colonisation with resistant hospital flora |
| Previous irradiation of the site | Poor perfusion and healing |
| High ASA score | Marker of comorbidity |`,
        },
        {
          title: `Procedure-related risk factors`,
          content: `- **Wound class and emergency surgery**: emergency operations carry higher risk than elective ones of the same type.
- **Duration of operation**: risk rises with time, reflecting both exposure and complexity.
- **Surgical technique**: rough handling, excessive diathermy, dead space, haematoma, devitalised tissue, mass ligatures and tight closure all increase risk.
- **Foreign material**: implants, mesh, braided sutures and drains.
- **Hypothermia, hypoxia and hypovolaemia** during surgery.
- **Blood transfusion**: associated with higher SSI rates, probably partly through immunomodulation and partly as a marker of complexity. The CDC advises that a necessary transfusion should never be withheld simply to prevent SSI.
- **Inappropriate prophylaxis**: wrong drug, wrong dose, wrong timing or failure to re-dose in long operations.
- **Hair removal with a razor**: causes microabrasions colonised by bacteria.
- **Theatre discipline**: frequent door opening, excess traffic and talking increase airborne bacterial counts.
- **Open approach compared with laparoscopy**: laparoscopic operations generally have lower incisional SSI rates.`,
        },
      ],
    },
    {
      title: `Prevention: principles and the preoperative phase`,
      content: `SSI prevention is guided by three major evidence-based guidelines: the WHO Global Guidelines for the Prevention of Surgical Site Infection (first edition 2016, second edition 2018), the CDC Guideline for the Prevention of Surgical Site Infection (2017), and the guideline of the National Institute for Health and Care Excellence (NICE NG125, 2019). They agree on most recommendations and differ in a few details, notably the timing of antibiotic prophylaxis and the use of high inspired oxygen.

The measures are best applied as a **bundle**: a small set of evidence-based interventions delivered together to every eligible patient, with compliance audited. Bundles typically include appropriate prophylaxis, correct hair removal, skin antisepsis with alcohol-based chlorhexidine, normothermia and glucose control. The WHO Surgical Safety Checklist provides the moment to confirm several of them ("Has antibiotic prophylaxis been given within the last 60 minutes?").`,
      subsections: [
        {
          title: `Optimising the patient before elective surgery`,
          content: `- **Treat remote infections** before elective surgery, for example urinary infection before joint replacement and dental sepsis before cardiac valve surgery.
- **Nutrition**: WHO suggests oral or enteral multiple-nutrient-enhanced formulas for underweight patients undergoing major surgery. Severely malnourished patients benefit from 7–14 days of nutritional support before elective major surgery.
- **Glycaemic control**: optimise diabetes before elective surgery; a markedly raised HbA1c is a reason to defer elective non-urgent surgery where possible.
- **Smoking cessation**: advise stopping, ideally at least 4 weeks before surgery.
- **Weight reduction** before elective surgery in the morbidly obese where feasible.
- **Immunosuppressive drugs**: WHO recommends that they should not be stopped routinely simply to prevent SSI, because of the risks of disease flare and adrenal crisis.
- **Shorten the preoperative stay**: admit on the day of surgery, or the day before, and complete investigations as an outpatient.`,
        },
        {
          title: `Bathing and decolonisation`,
          content: `- **Preoperative bathing**: patients should bathe or shower before surgery. Plain soap or an antimicrobial soap may be used; the guidelines do not find a clear advantage for chlorhexidine body washes over plain soap in reducing SSI.
- **Nasal decolonisation**: WHO recommends that patients known to be nasal carriers of S. aureus undergoing cardiothoracic or orthopaedic surgery should receive intranasal mupirocin 2% ointment (twice daily for 5 days), with or without chlorhexidine body wash. In a landmark trial by Bode and colleagues (2010), screening and decolonisation of carriers more than halved hospital-acquired S. aureus infections. Universal use of mupirocin without screening risks resistance.`,
        },
        {
          title: `Hair removal`,
          content: `Hair should not be removed unless it will interfere with the operation. If it must be removed, use **electric clippers** on the day of surgery, never a razor, at any time. Shaving causes microscopic cuts that become colonised, and the risk is highest when shaving is done the night before. Depilatory creams are acceptable but can irritate the skin. This is one of the simplest and best-established preventive measures, yet razor shaving the night before surgery is still common practice in many Nigerian wards and should be stopped.`,
        },
        {
          title: `Bowel preparation for colorectal surgery`,
          content: `WHO recommends that **mechanical bowel preparation alone, without oral antibiotics, should not be used** for elective colorectal surgery, because it does not reduce SSI. It suggests that preoperative **oral antibiotics combined with mechanical bowel preparation** should be used to reduce SSI in adults undergoing elective colorectal surgery; a commonly used regimen is oral neomycin with oral metronidazole or erythromycin the day before surgery. This is given in addition to the standard intravenous prophylaxis at induction. Practice varies between centres and guidelines continue to evolve on whether oral antibiotics without mechanical preparation are sufficient.`,
        },
      ],
    },
    {
      title: `Antibiotic prophylaxis`,
      content: `Antibiotic prophylaxis means giving an antibiotic before contamination occurs, so that effective concentrations are present in the tissues during the decisive period. It is distinct from treatment of established infection. In contaminated and dirty operations, the antibiotic given at induction is the start of a therapeutic course rather than prophylaxis alone.

**Indications**

- **Clean-contaminated and contaminated operations**: prophylaxis is indicated.
- **Clean operations with an implant or prosthesis** (mesh, joint replacement, vascular graft, cardiac surgery): prophylaxis is indicated, because the consequences of infection are severe.
- **Clean operations without implants** (for example excision of a lump, thyroidectomy): prophylaxis is generally not needed in low-risk patients, although many units give it for longer operations, high-risk patients, or where local SSI rates are high. The guidelines leave this to clinical judgement informed by local SSI rates.
- **Dirty-infected operations**: treatment with antibiotics is required, starting before or at induction and continuing postoperatively for a defined course.`,
      subsections: [
        {
          title: `The five rights of prophylaxis`,
          content: `1. The right **drug**: active against the organisms likely to contaminate the wound, narrow in spectrum, safe and cheap. A first-generation cephalosporin (cefazolin) is the agent of choice for most clean and clean-contaminated operations, with metronidazole added when anaerobes are expected.
2. The right **dose**: a full therapeutic dose, adjusted for body weight.
3. The right **time**: given so that tissue levels are high at incision.
4. The right **re-dosing**: repeated during long operations or major blood loss.
5. The right **duration**: stopped at the end of the operation.

Each of these is commonly violated, and each violation increases SSI risk or antimicrobial resistance.`,
        },
        {
          title: `Timing of prophylaxis`,
          content: `Prophylaxis given after the incision is much less effective, and prophylaxis given many hours before surgery has worn off by the time of contamination. In a landmark observational study of nearly 3,000 patients, Classen and colleagues (1992) found the lowest SSI rate when the antibiotic was given within the 2 hours before incision.

- **WHO (2018)** recommends administration within 120 minutes before incision, taking into account the half-life of the drug.
- **The American ASHP/IDSA/SIS/SHEA guideline (Bratzler 2013) and SIGN** recommend administration within 60 minutes before incision for most agents, and within 120 minutes for vancomycin and fluoroquinolones, which need slow infusion.
- **CDC (2017)** does not set a fixed interval; it asks only that bactericidal concentrations be present in serum and tissue when the incision is made. **NICE** advises a single intravenous dose on starting anaesthesia.
- In practice, giving the antibiotic intravenously at induction of anaesthesia satisfies all guidelines and is easy to remember and audit.
- **Caesarean section**: prophylaxis should be given before skin incision rather than after cord clamping, as this reduces maternal infection without harming the baby.
- **Tourniquet surgery**: the antibiotic must be fully infused before the tourniquet is inflated.`,
        },
        {
          title: `Choice and dose of agents`,
          content: `The doses below are standard adult intravenous doses from the American (Bratzler and colleagues, 2013) prophylaxis guidelines, widely adopted elsewhere. Local formularies and antibiograms may differ.

| Agent | Adult IV dose | Re-dose interval | Comment |
|---|---|---|---|
| Cefazolin | 2 g (3 g if weight 120 kg or more) | Every 4 hours | First choice for most operations |
| Cefuroxime | 1.5 g | Every 4 hours | Common alternative where cefazolin is unavailable |
| Metronidazole | 500 mg | Not usually needed | Added for anaerobic cover in colorectal, appendix and gynaecological surgery |
| Co-amoxiclav (amoxicillin-clavulanate) | 1.2 g | Per local protocol (short half-life) | Used in UK practice for many GI operations; not part of the Bratzler guideline, which lists ampicillin-sulbactam 3 g re-dosed every 2 hours |
| Clindamycin | 900 mg | Every 6 hours | For severe beta-lactam allergy |
| Vancomycin | 15 mg/kg, infused over at least 60 minutes | Not usually needed | For MRSA carriers or high MRSA prevalence; start within 120 minutes of incision |
| Gentamicin | 5 mg/kg single dose (dose on adjusted weight in obesity) | Not usually needed | Gram-negative cover, often with clindamycin or vancomycin in allergic patients |

Paediatric doses are weight-based, for example cefazolin 30 mg/kg and metronidazole 15 mg/kg intravenously.`,
        },
        {
          title: `Re-dosing and duration`,
          content: `- **Re-dose** when the operation lasts longer than about two half-lives of the drug (every 4 hours for cefazolin and cefuroxime) and after blood loss of more than about 1,500 mL in an adult. Re-dosing is easily forgotten; the anaesthetist should set a timer.
- **Duration**: WHO recommends **against** continuing prophylaxis after the operation is complete, and this applies whether or not drains are present. The CDC likewise recommends no additional doses after closure in clean and clean-contaminated procedures. Some specialty guidelines still allow up to 24 hours (for example some orthopaedic implant operations) or 48 hours in cardiac surgery, but there is no evidence that longer courses reduce SSI, and they clearly increase Clostridioides difficile infection and resistance.

Audits in Nigerian teaching hospitals have repeatedly documented the practice of continuing "prophylactic" antibiotics, often ceftriaxone and metronidazole, for 5–7 days or longer after clean and clean-contaminated operations. This practice does not prevent SSI, adds cost for the patient, and is a major driver of the ESBL resistance now common in our isolates. Changing it is one of the most valuable things a surgical unit can do.`,
        },
        {
          title: `Common prophylaxis regimens by operation`,
          content: `| Operation | Recommended regimen | Notes |
|---|---|---|
| Inguinal hernia with mesh | Cefazolin 2 g | Often omitted in low-risk open repair in some guidelines; reasonable where SSI rates are high |
| Breast surgery, thyroidectomy | None routinely, or cefazolin 2 g | Clean without implant; judgement |
| Cholecystectomy | Cefazolin 2 g for open operations and high-risk laparoscopic cases | Low-risk elective laparoscopic: not required |
| Appendicectomy | Cefazolin 2 g plus metronidazole 500 mg | If perforated, continue as treatment |
| Elective colorectal surgery | Cefazolin plus metronidazole IV, with oral antibiotics and bowel preparation | Re-dose cefazolin after 4 hours |
| Caesarean section | Cefazolin 2 g before incision | Azithromycin 500 mg IV added for women in labour or with ruptured membranes in some guidelines |
| Joint replacement, internal fixation | Cefazolin 2 g | Vancomycin for MRSA carriers |
| Open fracture | Start cefazolin as soon as possible after injury | Add Gram-negative cover for severe (Gustilo III) fractures; this is treatment, not prophylaxis |
| Severe beta-lactam allergy | Clindamycin or vancomycin plus gentamicin | Add metronidazole when anaerobes are expected if using vancomycin and gentamicin |`,
        },
        {
          title: `The patient labelled penicillin-allergic`,
          content: `A penicillin "allergy" label is common, and most labelled patients are not truly allergic when tested. The label matters because the alternatives (clindamycin, vancomycin, aminoglycosides) are less effective prophylaxis for most operations, and patients given them have higher SSI rates.

- **Take a proper history**: what drug, what reaction, how long ago. Gastrointestinal upset or a remote, mild, non-urticarial rash is not a contraindication to beta-lactams.
- **Cefazolin and penicillin**: cross-reactivity between penicillins and cephalosporins depends mainly on the side chain, and cefazolin has a side chain not shared with any penicillin. Its cross-reactivity with penicillin is very low, and recent allergy practice parameters allow cefazolin in most penicillin-allergic patients, including many with a history of penicillin anaphylaxis. Older guidelines, including Bratzler 2013, advise avoiding all cephalosporins after an immediate-type (IgE-mediated) reaction, and local practice still varies.
- **True anaphylaxis to cephalosporins, or to both drug classes**: avoid beta-lactams and use clindamycin or vancomycin, combined with gentamicin (or another Gram-negative agent) and metronidazole as the operation requires.
- **Refer for allergy assessment** where available, so that a false label is removed before future operations.`,
        },
      ],
    },
    {
      title: `Prevention: the intraoperative phase`,
      content: `The operating theatre is where the inoculum enters the wound and where host defences are at their lowest. Intraoperative measures aim to reduce contamination, avoid creating conditions that favour bacterial growth, and keep tissue perfusion and oxygenation high.`,
      subsections: [
        {
          title: `Hand and skin antisepsis`,
          content: `- **Surgical hand preparation**: either scrubbing with an antimicrobial soap and water or rubbing with a suitable alcohol-based hand rub before donning sterile gloves. WHO considers both acceptable; alcohol-based rubs are faster, kinder to the skin and do not depend on clean running water, which makes them valuable where water supply is unreliable.
- **Patient skin preparation**: WHO and CDC recommend an **alcohol-based** antiseptic, and WHO specifically recommends **alcohol-based chlorhexidine gluconate**. In the trial by Darouiche and colleagues (2010), 2% chlorhexidine in 70% isopropyl alcohol reduced SSI in clean-contaminated surgery compared with aqueous povidone-iodine.
- Alcohol-based solutions must be **allowed to dry completely** before draping and before diathermy is used, because pooled alcohol under drapes has caused theatre fires and burns.
- Alcohol-based solutions should not be used on mucous membranes, the eye or open wounds; aqueous povidone-iodine or aqueous chlorhexidine is used on these.
- Plastic adhesive incise drapes, with or without antimicrobial impregnation, are not recommended by WHO for the purpose of preventing SSI.`,
        },
        {
          title: `Physiological measures`,
          content: `- **Normothermia**: keep core temperature at or above 36 °C with warmed fluids, forced-air warming blankets and a warm theatre. In the landmark trial by Kurz and colleagues (1996), mild intraoperative hypothermia roughly tripled the SSI rate after colorectal surgery. Measure temperature during all operations longer than 30 minutes.
- **Oxygenation**: WHO suggests 80% inspired oxygen intraoperatively and, where feasible, for 2–6 hours after surgery in intubated adults under general anaesthesia. The CDC (2017) also recommends increased inspired oxygen for intubated patients with normal lung function. The recommendation is nonetheless controversial: trials are conflicting, NICE does not recommend it, and later meta-analyses have questioned the benefit and raised concern about possible harm.
- **Glucose control**: WHO suggests protocols for intensive perioperative blood glucose control in both diabetic and non-diabetic adults. The CDC recommends keeping blood glucose below 200 mg/dL (about 11.1 mmol/L). Avoid hypoglycaemia, which is dangerous.
- **Fluid management**: goal-directed fluid therapy is suggested by WHO; both hypovolaemia and gross fluid overload impair tissue perfusion and healing.`,
        },
        {
          title: `Surgical technique`,
          content: `Halsted's principles remain the foundation of SSI prevention:

- Handle tissues gently and minimise diathermy damage; use cutting rather than coagulation current where possible.
- Achieve meticulous haemostasis, because haematoma is an excellent culture medium.
- Excise devitalised tissue and remove foreign bodies.
- Eliminate dead space, but avoid tight subcutaneous sutures, which strangle fat.
- Avoid closing skin under tension.
- Change gloves and instruments after a contaminated stage, such as after an anastomosis, before closing the abdomen.
- Use monofilament rather than braided sutures in contaminated fields.
- Keep operating time as short as is consistent with good technique.`,
        },
        {
          title: `Adjuncts with conditional evidence`,
          content: `| Measure | WHO position | Comment |
|---|---|---|
| Wound protectors (plastic ring retractors) | Suggested in clean-contaminated, contaminated and dirty abdominal surgery | Evidence of moderate benefit; cost may limit use |
| Triclosan-coated sutures | Suggested for all types of surgery | Antibacterial sutures reduce SSI in meta-analyses |
| Incisional wound irrigation with aqueous povidone-iodine | May be considered | Antibiotic irrigation of the incision is not recommended |
| Prophylactic negative pressure wound therapy on closed incisions | Suggested for high-risk primarily closed wounds | Cost limits use; low-cost systems exist |
| Laminar airflow ventilation | Not recommended to reduce SSI in total joint replacement | Standard theatre ventilation is adequate |
| Drains | Remove when clinically indicated; antibiotics should not be prolonged because of a drain | Drains do not prevent SSI and may provide a route for bacteria |
| Antimicrobial or advanced dressings | Not recommended over standard dressings | Use a simple sterile dressing |`,
        },
        {
          title: `Delayed primary closure`,
          content: `In heavily contaminated and dirty wounds, such as after laparotomy for faecal peritonitis or a perforated appendix with gross pus, closing the skin primarily traps the inoculum in a dead space. An alternative is to close the fascia and leave the skin and subcutaneous tissue open, lightly packed, and then close the skin on the fourth or fifth day if the wound is clean (**delayed primary closure**). If the wound remains unhealthy it is left to heal by secondary intention or closed later (**secondary closure**). Trials comparing delayed with primary closure in contaminated abdominal wounds have given mixed results, but delayed closure remains a sound option for grossly dirty wounds, especially where postoperative surveillance is limited. Loosely placed interrupted skin sutures or staples that can be removed selectively are a practical compromise.`,
        },
        {
          title: `Theatre environment and discipline`,
          content: `- Keep theatre doors closed and limit the number of people in theatre; airborne bacterial counts rise with movement and talking.
- Ensure correct sterilisation of instruments, with validated autoclaves and indicators, and audit compliance; failures of sterilisation have caused outbreaks.
- Use single-use or correctly reprocessed antiseptic solutions; contaminated antiseptic and irrigation solutions have caused outbreaks of Gram-negative SSI.
- Staff with active skin infections or boils should not operate until treated.
- Use sterile gowns and drapes made of material that remains a barrier when wet; worn cotton linen loses its barrier function.`,
        },
      ],
    },
    {
      title: `Prevention: the postoperative phase`,
      content: `The incision is sealed by fibrin and epithelium within about 48 hours of primary closure, after which it is relatively resistant to exogenous contamination. Postoperative measures protect the wound during this time and detect infection early.

- **Dressings**: cover a primarily closed wound with a simple sterile dressing for 24–48 hours. WHO does not recommend advanced or antimicrobial dressings for the purpose of preventing SSI. The patient may shower after 48 hours.
- **Aseptic non-touch technique** for any dressing change.
- **No prolonged antibiotics**: as discussed, prophylaxis stops at the end of the operation.
- **Glucose control** continues in the postoperative period.
- **Early removal of drains, urinary catheters and intravenous cannulae**, which are portals for infection.
- **Early nutrition and mobilisation**, in line with enhanced recovery principles.
- **Surveillance and feedback**: examine wounds daily in hospital, and arrange post-discharge review. Give patients clear advice on the signs of wound infection and whom to contact.`,
      subsections: [
        {
          title: `Building an SSI prevention bundle`,
          content: `A practical bundle for a Nigerian general surgical unit, drawn from the WHO recommendations, might include:

1. No razor shaving; clip only if necessary, on the day of surgery.
2. Preoperative bath with soap.
3. The correct prophylactic antibiotic given intravenously at induction, documented on the WHO Surgical Safety Checklist.
4. Alcohol-based chlorhexidine skin preparation, allowed to dry.
5. Normothermia, using warmed fluids and blankets.
6. Glucose checked and controlled in diabetic patients.
7. Change of gloves and instruments before closing after a contaminated stage.
8. Prophylaxis stopped at the end of the operation.
9. Wound checked at 30 days by clinic visit or phone call, with results fed back.

The value of a bundle lies in reliability: a few measures done every time are better than many done sometimes. Compliance should be measured and reported to the unit.`,
        },
        {
          title: `Clean Cut and checklist programmes`,
          content: `The WHO Surgical Safety Checklist, introduced in 2008, was associated with reductions in complications including SSI in its pilot study, which included hospitals in low-income countries. The Clean Cut programme developed by the charity Lifebox focuses on six perioperative infection prevention standards (skin preparation, sterility of instruments, gown and drape integrity, antibiotic prophylaxis, gauze counting and surgical hand hygiene) and has been implemented in hospitals in sub-Saharan Africa with reductions in SSI reported. Such programmes demonstrate that improvement is possible without expensive technology, through attention to the basics and audit.`,
        },
      ],
    },
    {
      title: `Clinical features and diagnosis`,
      content: `The diagnosis of SSI is primarily clinical. The typical patient has an uneventful early postoperative course and then, around the fifth to seventh day, develops increasing wound pain, fever and a red, swollen, tender wound, which may discharge pus spontaneously or when a suture is removed.

**Local features**

- Pain and tenderness out of proportion to the normal postoperative course, often increasing rather than decreasing.
- Erythema, swelling and warmth around the wound; induration.
- Purulent or seropurulent discharge; a fluctuant collection beneath the wound.
- Separation of wound edges.
- For deep or organ/space infection, the local wound may look normal; the features are those of the underlying infection, such as abdominal pain, ileus, a tender mass, prolonged fever or failure to progress.

**Systemic features**

- Fever, tachycardia, malaise and anorexia.
- Signs of sepsis or septic shock with organ/space infection or necrotising infection.
- Unexplained hyperglycaemia in a diabetic patient may be an early clue.`,
      subsections: [
        {
          title: `Differential diagnosis of an abnormal wound`,
          content: `| Condition | Distinguishing features |
|---|---|
| Superficial incisional SSI | Day 5–10, erythema, tenderness, pus |
| Stitch abscess | Small pustules at suture holes, minimal surrounding inflammation; not an SSI |
| Seroma | Painless fluctuant swelling of clear fluid, no erythema or fever; common after mastectomy and hernia repair |
| Haematoma | Early swelling and bruising, often within 48 hours; may become secondarily infected |
| Fat necrosis | Oily, yellow discharge from an obese wound, little inflammation |
| Wound dehiscence | Serosanguinous ("pink") discharge around the seventh to tenth day heralding a burst abdomen |
| Necrotising soft tissue infection | Early onset, severe pain, rapid spread, skin discolouration, crepitus, systemic toxicity |
| Enteric or anastomotic fistula | Discharge of bowel content through the wound |
| Normal postoperative inflammation | Mild erythema confined to the wound edge, settling day by day |
| Allergic reaction to dressing or antiseptic | Itchy, sharply demarcated erythema matching the dressing |`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `- **Wound swab or, better, pus or tissue for culture and sensitivity**: obtain before starting antibiotics. Aspirated pus or a tissue sample is more reliable than a superficial swab, which often grows colonisers. The result guides definitive antibiotic choice and contributes to the local antibiogram.
- **Gram stain**: may give an early clue, for example Gram-positive cocci in clusters (staphylococci) or large Gram-positive rods (clostridia).
- **Full blood count**: leucocytosis supports infection but is non-specific after surgery. A very high or very low white cell count suggests severe sepsis.
- **C-reactive protein (CRP)**: normally rises after surgery, peaking on the second or third day and then falling. A CRP that fails to fall, or rises again, after the third postoperative day suggests an infective complication. Serial values are more useful than a single result; a low and falling CRP on the third to fifth day has a high negative predictive value for major infective complications such as anastomotic leak.
- **Procalcitonin**: more specific for bacterial infection than CRP; useful where available.
- **Blood cultures**: in febrile, septic patients.
- **Blood glucose**: in all patients, as infection worsens glycaemic control and occult diabetes may be revealed.
- **Renal and liver function, lactate**: in septic patients.
- **Ultrasound**: identifies subcutaneous and some intra-abdominal collections and can guide aspiration. It is cheap and widely available.
- **Contrast-enhanced CT**: the investigation of choice for suspected organ/space SSI after abdominal surgery, to identify abscesses and anastomotic leak and to guide percutaneous drainage.
- **Plain radiograph**: gas in the soft tissues in necrotising infection; bone changes and implant loosening in established implant infection.`,
        },
        {
          title: `When to suspect organ/space infection`,
          content: `Suspect an organ/space SSI when a patient fails to progress after major surgery, particularly:

- Persistent or swinging fever after the third postoperative day.
- Prolonged ileus, abdominal distension or new abdominal pain after bowel surgery.
- Rising CRP or white cell count after initial improvement.
- Tachycardia, new atrial fibrillation, confusion or new organ dysfunction.
- Purulent or enteric content in a drain.
- In the chest after sternotomy: sternal instability, sternal click and discharge suggest deep sternal wound infection and mediastinitis.

Do not attribute a persistent fever to the wound, the chest or the drip site without first excluding a deep collection or an anastomotic leak with imaging.`,
        },
        {
          title: `Postoperative fever by timing`,
          content: `The timing of a postoperative fever is a useful guide to its cause, although it is only a guide and every febrile patient must be examined fully.

| Timing | Common causes | Comment |
|---|---|---|
| First 24–48 hours | Physiological response to surgical trauma (cytokine release), atelectasis (often blamed, though the evidence linking it to fever is weak), transfusion reaction, early necrotising wound infection, aspiration | Usually settles without treatment; severe wound pain or toxicity means a necrotising infection until proved otherwise |
| Days 3–5 | Pneumonia, urinary tract infection, infected intravenous cannula site | Examine the chest, urine and cannula sites |
| Days 5–10 | Incisional SSI, anastomotic leak, intra-abdominal or pelvic abscess | Examine the wound; image for a deep collection if the wound looks clean |
| After the first week | Deep vein thrombosis and pulmonary embolism, deep collections, drug fever, Clostridioides difficile colitis | Consider venous thromboembolism in any immobile patient |

In Nigeria, malaria is a genuine cause of postoperative fever and should be tested for, but a positive blood film does not exclude a surgical cause and must not delay imaging when the clinical picture suggests a leak or abscess.`,
        },
      ],
    },
    {
      title: `Management of established SSI`,
      content: `The principles are those of all surgical infection: drain pus, remove dead tissue and foreign material where necessary (source control), give antibiotics when indicated, support the patient, and allow the wound to heal.

**Step-by-step approach to a suspected incisional SSI**

1. Assess the patient for sepsis: temperature, pulse, blood pressure, respiratory rate, mental state and urine output. Resuscitate first if septic.
2. Examine the whole wound and the surrounding skin. Mark the edge of any erythema with a pen to monitor spread.
3. Look for features of a necrotising infection; if present, proceed urgently to the operating theatre.
4. Open the wound over any fluctuant or purulent area: remove the sutures or staples over the area and gently separate the skin edges.
5. Send pus or tissue for culture and sensitivity.
6. Irrigate with saline, break down loculi gently with a finger or swab, and explore the fascia to check for a deep component or dehiscence.
7. Lightly pack or dress the open wound; avoid tight packing.
8. Decide whether antibiotics are indicated (see below).
9. Review daily, and plan healing by secondary intention, delayed closure or negative pressure wound therapy.
10. Record the SSI for surveillance, and investigate the cause.`,
      subsections: [
        {
          title: `When are antibiotics needed?`,
          content: `A localised superficial SSI with pus and minimal surrounding inflammation is treated adequately by opening and draining the wound alone. Antibiotics are added when there is evidence of spreading or systemic infection. The Infectious Diseases Society of America (IDSA) skin and soft tissue guideline (Stevens and colleagues, 2014) suggests antibiotics when, after opening the wound:

- Erythema and induration extend more than 5 cm from the wound edge, or
- There are systemic signs: temperature above 38.5 °C, heart rate above 110 per minute, or white cell count above 12,000 per microlitre.

Antibiotics are also appropriate for immunocompromised patients, diabetic patients with significant cellulitis, wounds overlying an implant, and organ/space infections.

**Choice of empirical antibiotic** depends on the operation and the local antibiogram:

- After clean surgery of the trunk, head and neck or limbs: an antistaphylococcal agent such as flucloxacillin or a first-generation cephalosporin; vancomycin or another anti-MRSA agent if MRSA is likely.
- After surgery on the gut, biliary tract, female genital tract or perineum: an agent covering Gram-negative bacilli and anaerobes, such as amoxicillin-clavulanate, or a cephalosporin plus metronidazole, chosen with knowledge of local ESBL prevalence.
- Severe sepsis or suspected resistant organisms: broader cover according to local guidance, with de-escalation once cultures return.

A short course is usually sufficient once the source is controlled. Prolonged antibiotics are no substitute for drainage.`,
        },
        {
          title: `Wound care after drainage`,
          content: `- **Secondary intention**: the open wound is dressed with moist saline gauze or a simple dressing and allowed to granulate and contract. This is cheap and reliable but slow, and requires regular dressings, which family members can be taught to do.
- **Delayed or secondary closure**: once the wound is clean with healthy granulation and cultures are improving, the edges can be approximated with sutures or adhesive strips to shorten healing time.
- **Negative pressure wound therapy (NPWT)**: a foam or gauze dressing sealed with film and connected to suction (typically around 125 mmHg). It removes exudate, reduces oedema, draws the edges together and promotes granulation, and reduces the frequency of dressing changes. It is particularly useful for large, deep or heavily exudating wounds, open abdomens and sternal wounds. Low-cost systems using wall suction or simple pumps with locally available materials have been described in resource-limited settings, but must be carefully supervised.
- **Topical agents**: antiseptic solutions and honey are widely used; evidence that they speed healing of infected surgical wounds is limited, and cytotoxic solutions such as hydrogen peroxide or hypochlorite at high concentration should not be used repeatedly on a clean granulating wound.`,
        },
        {
          title: `Deep incisional SSI and dehiscence`,
          content: `A deep incisional SSI involves the fascia and may cause fascial dehiscence. The patient may need examination and debridement in theatre. Infected, necrotic fascia and sutures are removed. If the fascia has separated after laparotomy (burst abdomen), management options include:

- Resuture of the fascia with interrupted or continuous mass closure if the tissues are healthy and the abdomen is not under tension.
- Temporary abdominal closure (for example a sterile plastic sheet sutured to the fascia, or vacuum-assisted closure) if there is gross infection, oedema or intra-abdominal hypertension, with planned return to theatre.
- Healing by granulation with a planned ventral hernia repair later, in selected cases.

The patient also needs investigation for an underlying intra-abdominal cause such as an anastomotic leak or abscess, nutritional support and treatment of contributing factors.`,
        },
        {
          title: `Organ/space SSI`,
          content: `Source control is the cornerstone:

- **Intra-abdominal abscess**: image-guided percutaneous drainage (ultrasound or CT guided) is preferred for a single accessible, well-defined collection. Open or laparoscopic drainage is required for multiple, loculated or inaccessible collections, or when percutaneous drainage fails.
- **Anastomotic leak with generalised peritonitis**: urgent laparotomy, washout and usually defunctioning (stoma formation or takedown of the anastomosis), with resuscitation and broad-spectrum antibiotics. A small contained leak in a stable patient may be managed with percutaneous drainage and antibiotics.
- **Mediastinitis after sternotomy**: debridement, removal of infected wires, NPWT and later reconstruction with muscle flaps, together with prolonged targeted antibiotics.
- **Postpartum endometritis and pelvic abscess** after caesarean section: antibiotics with anaerobic cover; drainage of any abscess; occasionally hysterectomy for uncontrolled infection.

Antibiotics for organ/space infection are given intravenously initially; after adequate source control of an intra-abdominal infection, a short fixed course of about 4 days was shown in the STOP-IT trial (Sawyer and colleagues, 2015) to be as effective as longer courses.`,
        },
      ],
    },
    {
      title: `Infection of implants and prostheses`,
      content: `Infection involving an implant is among the most difficult SSIs to treat, because bacteria in biofilm on the foreign surface are protected from host defences and antibiotics. The principles apply to mesh, joint replacements, fracture fixation devices, vascular grafts, cardiac devices, breast implants and shunts.

The options are:

- **Retention with debridement**: thorough surgical debridement, irrigation and exchange of modular parts while the main implant is retained, followed by prolonged targeted antibiotics. This is most likely to succeed when the infection is early (within a few weeks of implantation or of the onset of symptoms), the implant is stable and well fixed, the soft tissues are healthy and the organism is susceptible to biofilm-active antibiotics.
- **Removal with one-stage exchange**: removal of the infected implant, debridement and immediate replacement.
- **Removal with two-stage exchange**: removal, a period of antibiotics (often with an antibiotic-loaded spacer in joint surgery), and later reimplantation once infection is eradicated.
- **Removal without replacement**: when replacement is not needed (for example a fracture that has united) or not possible.
- **Suppressive antibiotic therapy**: for patients unfit for further surgery.`,
      subsections: [
        {
          title: `Infected hernia mesh`,
          content: `The type of mesh largely determines whether it can be salvaged:

| Mesh type | Likelihood of salvage | Approach |
|---|---|---|
| Macroporous monofilament polypropylene | Often salvageable | Drainage, debridement, NPWT and antibiotics; remove only if infection persists |
| Multifilament (braided) polyester or polypropylene | Rarely salvageable | Removal usually required |
| Microporous expanded polytetrafluoroethylene (ePTFE) | Rarely salvageable | Removal usually required |

A chronic sinus discharging from a hernia repair, months or years after surgery, usually indicates an infected mesh or a non-absorbable suture and requires exploration and removal of the infected foreign material. Simple repeated antibiotic courses fail.`,
        },
        {
          title: `Infection after fracture fixation`,
          content: `Infection after internal fixation is common after open fractures and in settings with delayed presentation. If the fracture is not yet united and the fixation is stable, the implant is usually retained with debridement and antibiotics until union, and then removed. If the fixation is loose, it no longer serves its purpose and should be removed, with the fracture stabilised by external fixation. Chronic osteomyelitis with sequestrum formation requires sequestrectomy. Traditional bone setter treatment before presentation is a frequent contributor to complicated infected fractures in Nigeria.`,
        },
      ],
    },
    {
      title: `Complications and prognosis`,
      content: `Most superficial SSIs heal fully with drainage and dressings within a few weeks. The outcome is worse with deep, organ/space and implant infections and with resistant organisms.

| Complication | Comment |
|---|---|
| Wound dehiscence and burst abdomen | Infection weakens fascia; carries significant mortality in emergency laparotomy patients |
| Incisional hernia | SSI is one of the strongest risk factors; risk is several times higher after an infected laparotomy wound |
| Sepsis and septic shock | Particularly with organ/space infection and necrotising infection |
| Necrotising soft tissue infection | Life-threatening; needs radical debridement |
| Chronic sinus | Usually due to a retained foreign body (suture, mesh, sequestrum) |
| Enterocutaneous fistula | From anastomotic leak or bowel injury during wound management |
| Implant failure | Loosening, removal and revision surgery |
| Secondary haemorrhage | Erosion of vessels by infection, typically around the seventh to fourteenth day |
| Hypertrophic or ugly scar | Healing by secondary intention produces wider scars |
| Delayed adjuvant therapy | Delays chemotherapy and radiotherapy in cancer patients, with possible effect on survival |
| Death | Most deaths follow organ/space SSI with sepsis |`,
      subsections: [
        {
          title: `Investigating an SSI cluster`,
          content: `When a unit sees an unexpected increase in SSIs, or several infections with the same organism, an outbreak should be suspected and investigated with the infection prevention and control team:

- Confirm the cases using standard definitions and compare with the baseline rate.
- Look for common factors: the same theatre, surgeon, procedure, ward, instrument set, autoclave, antiseptic or irrigation solution.
- Type the organisms where possible.
- Review sterilisation records, theatre ventilation, water supply and reprocessing practices.
- Screen staff for carriage only when epidemiology points to them, and handle the results sensitively.
- Implement and audit corrective measures, and feed back the findings.`,
        },
      ],
    },
    {
      title: `Special groups`,
      content: `Certain groups of patients need particular attention because their risk is higher, the organisms differ, or the treatment must be modified.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `- SSI rates in children are generally lower than in adults, but neonates, especially preterm infants, have immature immune function and higher rates.
- Prophylaxis doses are weight-based; cefazolin 30 mg/kg intravenously is standard.
- Hypothermia develops rapidly in neonates and infants in theatre and must be actively prevented.
- Malnutrition is a common risk factor in children in low-income settings.
- Alcohol-based chlorhexidine should be used with caution in preterm neonates because of the risk of skin burns.
- Typhoid intestinal perforation, common in West African children, carries a high rate of wound infection and dehiscence; delayed primary closure is often used.`,
        },
        {
          title: `The elderly`,
          content: `- Older patients have more comorbidity, poorer nutrition and reduced immune responses, and present more often for emergency surgery.
- The features of SSI may be blunted: fever may be absent, and confusion, falls or reduced mobility may be the first signs.
- Antibiotic dosing must account for reduced renal function, especially with aminoglycosides and vancomycin.`,
        },
        {
          title: `Pregnancy and caesarean section`,
          content: `- Caesarean section is among the commonest operations in Nigeria, and post-caesarean wound infection is a frequent cause of morbidity.
- Risk factors include prolonged labour, prolonged rupture of membranes, multiple vaginal examinations, chorioamnionitis, obesity, emergency surgery and anaemia.
- Prophylaxis should be given **before skin incision**, not after cord clamping. Cefazolin 2 g is standard. In the C/SOAP trial (Tita and colleagues, 2016), adding azithromycin 500 mg intravenously for women undergoing non-elective caesarean section during labour or after membrane rupture reduced endometritis and wound infection.
- The organisms are polymicrobial, and endometritis requires anaerobic cover.
- Many antibiotics are safe in pregnancy and lactation; tetracyclines and aminoglycosides need particular caution in pregnancy.`,
        },
        {
          title: `Diabetes, obesity and HIV infection`,
          content: `- **Diabetes**: optimise glucose before, during and after surgery; check glucose in any diabetic patient with a deteriorating wound. Diabetic patients are prone to severe and necrotising infections.
- **Obesity**: increase prophylactic doses (cefazolin 3 g for weight 120 kg or more), use adequate incisions, minimise dead space, and consider prophylactic NPWT on high-risk closed incisions.
- **HIV infection**: patients with well-controlled HIV infection on antiretroviral therapy have SSI risk close to that of uninfected patients. Patients with advanced disease and low CD4 counts are at higher risk and may have unusual organisms. Antiretroviral therapy should be continued through the perioperative period.`,
        },
        {
          title: `Trauma and open fractures`,
          content: `- Traumatic wounds are contaminated or dirty from the outset; the antibiotics given are treatment, not prophylaxis.
- Early antibiotics (within hours of injury), thorough early debridement and appropriate stabilisation are the key measures.
- Primary closure of traumatic wounds that are heavily contaminated or seen late is a common cause of severe infection; leave them open or close them after debridement only when clean.
- Tetanus prophylaxis must be checked in every patient with a wound.`,
        },
      ],
    },
    {
      title: `SSI in resource-limited settings`,
      content: `In many Nigerian and West African hospitals, the surgeon must prevent and treat SSI with limited water supply, irregular electricity for autoclaves and warming devices, shortage of consumables, limited microbiology support and patients who pay for every item. Most effective measures are nonetheless cheap, and the greatest gains come from doing the basics reliably.

**Low-cost, high-value measures**

- Stop razor shaving; clip only when necessary.
- Give a single correct dose of prophylaxis at induction and stop it at the end of surgery. This saves money for the patient as well as reducing resistance.
- Use alcohol-based hand rub for surgical hand preparation when water is unreliable; it can be produced locally to the WHO formulation.
- Prepare skin with alcohol-based chlorhexidine and let it dry.
- Keep patients warm with blankets, warmed fluids and a warm theatre.
- Check glucose in diabetic patients.
- Practise meticulous surgical technique and change gloves before closure after contamination.
- Use delayed primary closure for grossly dirty wounds.
- Audit SSI rates and compliance, and feed results back.`,
      subsections: [
        {
          title: `Sterilisation and theatre infrastructure`,
          content: `Reliable sterilisation depends on functioning autoclaves, stable power, trained staff and process indicators. Hospitals should validate sterilisation with chemical indicators on every pack and biological indicators regularly, and keep records. Where power supply is erratic, the schedule of sterilisation cycles must ensure that packs are not used if a cycle was interrupted. Boiling instruments does not sterilise them, and chemical "cold sterilisation" by immersion in antiseptics is unreliable for critical instruments. Reuse of single-use items, such as suction tubing and drapes, should be avoided or controlled by validated reprocessing.`,
        },
        {
          title: `Antimicrobial stewardship`,
          content: `High rates of resistance, including ESBL-producing Enterobacterales and MRSA, have been reported from Nigerian hospitals. Contributing factors include prolonged postoperative antibiotic courses, over-reliance on ceftriaxone, self-medication, the sale of antibiotics without prescription and poor-quality drugs. Surgeons can contribute by:

- Using narrow-spectrum agents (such as cefazolin) for prophylaxis rather than third-generation cephalosporins.
- Limiting prophylaxis to a single dose, with intraoperative re-dosing where needed.
- Sending pus for culture before starting treatment, and de-escalating when results return.
- Treating established superficial SSI by drainage, using antibiotics only when indicated.
- Supporting the hospital antimicrobial stewardship committee and contributing data to the local antibiogram.`,
        },
        {
          title: `Post-discharge follow-up`,
          content: `Because many patients live far from the hospital and cannot afford repeated visits, post-discharge surveillance must be practical. Options include telephone or text-message follow-up at 30 days using a short structured questionnaire, wound photographs sent by the patient or a relative using a mobile phone, and liaison with primary health centres. Teaching patients and families to recognise the signs of infection, to keep the wound clean and dry, and to return early rather than buying antibiotics from a patent medicine store, prevents many complications.`,
        },
      ],
    },
  ],

  keyPoints: [
    `An SSI is an infection of the incision or of the organ/space operated on, occurring within 30 days of surgery, or within 90 days for certain operations including many involving implants; it is classified as superficial incisional, deep incisional or organ/space.`,
    `A stitch abscess and cellulitis alone do not meet the CDC/NHSN definition of SSI.`,
    `SSI is the commonest healthcare-associated infection in low- and middle-income countries; GlobalSurg found SSI after GI surgery in about 23% of patients in low-income countries compared with about 9% in high-income countries.`,
    `The risk of infection depends on the bacterial inoculum, its virulence and the host defences; foreign material reduces the number of organisms needed to cause infection by several orders of magnitude.`,
    `Staphylococcus aureus is the commonest single cause of SSI; Gram-negative bacilli and anaerobes predominate after gut, biliary and gynaecological surgery.`,
    `Wound class (clean, clean-contaminated, contaminated, dirty) predicts SSI risk; the NNIS index adds ASA 3 or more and prolonged operative time.`,
    `Prophylaxis must be present in the tissues at incision: give it intravenously at induction, within 60 minutes before incision (120 minutes for vancomycin; WHO allows 120 minutes for all agents).`,
    `Cefazolin 2 g IV (3 g if weight 120 kg or more) is the standard prophylactic agent for most operations, re-dosed every 4 hours or after blood loss over 1,500 mL; add metronidazole when anaerobes are expected.`,
    `Prophylaxis should not be continued after the operation; prolonged postoperative "prophylaxis" does not prevent SSI and drives resistance.`,
    `Remove hair only if necessary, with clippers and never a razor; prepare skin with alcohol-based chlorhexidine and allow it to dry.`,
    `Keep patients normothermic and control blood glucose throughout the perioperative period.`,
    `The main treatment of an incisional SSI is opening and draining the wound; antibiotics are added for spreading cellulitis over 5 cm, systemic signs, immunosuppression, implants or organ/space infection.`,
    `Organ/space SSI requires source control by percutaneous or operative drainage; persistent fever after major surgery needs imaging, not simply a change of antibiotic.`,
    `Infected implants with biofilm, especially multifilament or ePTFE mesh and loose orthopaedic implants, usually require removal for cure.`,
  ],

  examTips: [
    `Know the CDC/NHSN classification, with its depth layers and time windows, and the two exclusions (stitch abscess and cellulitis alone); examiners ask for definitions first.`,
    `Be able to draw and fill the wound classification table with an example and an approximate infection rate for each class, and to explain the NNIS risk index and its three components.`,
    `When asked about prophylaxis, structure the answer by the five rights: drug, dose, timing, re-dosing and duration, giving actual doses for cefazolin and metronidazole.`,
    `In clinical scenarios of a painful red wound on the sixth postoperative day, the expected first step is to open and drain the wound and send pus for culture, not simply to start antibiotics.`,
    `A wound problem within 48 hours of surgery with severe pain and systemic toxicity should prompt you to name necrotising infection (group A streptococcus or clostridia) and urgent debridement.`,
    `For fellowship candidates, quote the evidence: Classen (timing), Kurz (normothermia), Darouiche (chlorhexidine-alcohol), Bode (decolonisation), GlobalSurg (global burden) and the WHO 2018 guidelines.`,
    `In essay questions on prevention, divide measures into preoperative, intraoperative and postoperative, and finish with surveillance and antimicrobial stewardship relevant to Nigeria.`,
  ],

  clinicalPearls: [
    `A wound that is more painful on the fifth day than on the second is infected until proved otherwise.`,
    `Pink, serosanguinous discharge from a laparotomy wound around the seventh to tenth day is a warning of impending fascial dehiscence, not merely a wound infection.`,
    `Mark the edge of cellulitis with a pen; spread beyond the line after drainage and antibiotics means the source has not been controlled.`,
    `A chronic discharging sinus over a hernia repair months later is almost always an infected mesh or non-absorbable suture; antibiotics alone will not cure it.`,
    `A CRP that is low and falling on the third to fifth day after bowel surgery makes a major anastomotic leak unlikely and supports safe discharge.`,
    `In a febrile patient after major surgery, the wound may be the least important source: look for the abscess, the leak, the chest, the urine and the cannula.`,
    `The cheapest SSI prevention measure in Nigeria is to stop giving five days of ceftriaxone after clean surgery and to give one correct dose of cefazolin at induction instead.`,
    `Let the alcohol-based skin preparation dry fully before draping; theatre fires from pooled alcohol under drapes ignited by diathermy are well documented.`,
  ],

  commonMistakes: [
    `Giving the prophylactic antibiotic on the ward hours before surgery, or after the incision, instead of at induction.`,
    `Continuing "prophylactic" antibiotics for several days after clean or clean-contaminated surgery, or continuing them because a drain is in place.`,
    `Treating a fluctuant infected wound with antibiotics alone without opening it, allowing pus to track deeper and causing dehiscence.`,
    `Shaving the operative site with a razor the night before surgery.`,
    `Failing to re-dose cefazolin in an operation that lasts more than 4 hours or involves heavy blood loss.`,
    `Using a standard 2 g cefazolin dose in a patient weighing more than 120 kg, or forgetting to adjust prophylaxis for known MRSA carriers.`,
    `Attributing persistent fever after major abdominal surgery to a superficial wound infection or "malaria" without imaging for a deep collection or anastomotic leak.`,
    `Closing the skin primarily over a grossly contaminated wound after faecal peritonitis or a perforated appendix with pus.`,
    `Not sending pus for culture before starting antibiotics, so that resistant organisms are not identified and empirical treatment cannot be rationalised.`,
  ],

  references: [
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention Guideline for the Prevention of Surgical Site Infection, 2017. JAMA Surg. 2017;152(8):784–791.`,
    `National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment. NICE guideline NG125. London: NICE; 2019 (updated 2020).`,
    `Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.`,
    `Horan TC, Gaynes RP, Martone WJ, Jarvis WR, Emori TG. CDC definitions of nosocomial surgical site infections, 1992: a modification of CDC definitions of surgical wound infections. Infect Control Hosp Epidemiol. 1992;13(10):606–608.`,
    `Culver DH, Horan TC, Gaynes RP, et al. Surgical wound infection rates by wound class, operative procedure, and patient risk index. Am J Med. 1991;91(3B):152S–157S.`,
    `Classen DC, Evans RS, Pestotnik SL, et al. The timing of prophylactic administration of antibiotics and the risk of surgical-wound infection. N Engl J Med. 1992;326(5):281–286.`,
    `Kurz A, Sessler DI, Lenhardt R. Perioperative normothermia to reduce the incidence of surgical-wound infection and shorten hospitalization. N Engl J Med. 1996;334(19):1209–1215.`,
    `Darouiche RO, Wall MJ Jr, Itani KM, et al. Chlorhexidine-alcohol versus povidone-iodine for surgical-site antisepsis. N Engl J Med. 2010;362(1):18–26.`,
    `Bode LG, Kluytmans JA, Wertheim HF, et al. Preventing surgical-site infections in nasal carriers of Staphylococcus aureus. N Engl J Med. 2010;362(1):9–17.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10–e52.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `Tita ATN, Szychowski JM, Boggess K, et al. Adjunctive azithromycin prophylaxis for cesarean delivery. N Engl J Med. 2016;375(13):1231–1241.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old man had an open inguinal hernia repair without mesh. On the eighth postoperative day he has a small bead of pus at two of the skin suture holes, with no surrounding erythema, induration or tenderness beyond the suture points. He is afebrile. How should this be classified for surveillance?`,
      options: [
        `Superficial incisional SSI`,
        `Deep incisional SSI`,
        `Stitch abscess, not counted as an SSI`,
        `Organ/space SSI`,
        `Cellulitis meeting SSI criteria`,
      ],
      correctAnswer: 2,
      explanation: `The CDC/NHSN definitions specifically exclude a stitch abscess, meaning minimal inflammation and discharge confined to the points of suture penetration, from the definition of SSI. A superficial incisional SSI requires purulent drainage from the incision itself or the other listed criteria, not only from suture holes. There is no fascial or deeper involvement, so deep incisional and organ/space SSI are wrong. Cellulitis alone does not meet the criteria, and there is no cellulitis here anyway.`,
    },
    {
      id: 'q2',
      question: `A 52-year-old woman is having an elective open right hemicolectomy expected to last 5 hours. She weighs 75 kg and has no drug allergies. Which prophylactic plan is most appropriate?`,
      options: [
        `Cefazolin 2 g and metronidazole 500 mg IV at induction, with cefazolin repeated after 4 hours`,
        `Cefazolin 2 g IV at induction only, with no further doses`,
        `Ceftriaxone 1 g and metronidazole 500 mg IV daily for 5 days starting after surgery`,
        `Cefazolin 2 g and metronidazole 500 mg IV the evening before surgery`,
        `Vancomycin 15 mg/kg IV at induction alone`,
      ],
      correctAnswer: 0,
      explanation: `Colorectal surgery needs cover for skin flora, Gram-negative bacilli and anaerobes, so cefazolin plus metronidazole is appropriate, given at induction. Cefazolin must be re-dosed every 4 hours, so a 5-hour operation needs a second dose. Cefazolin alone lacks anaerobic cover and would not be re-dosed. Starting antibiotics after surgery misses the decisive period, and a five-day course is unnecessary. Doses the evening before will have worn off. Vancomycin alone misses Gram-negatives and anaerobes.`,
    },
    {
      id: 'q3',
      question: `A 34-year-old woman is admitted the evening before elective thyroidectomy. The ward nurse plans to shave her neck and upper chest that evening "to keep the field clean". What is the best advice?`,
      options: [
        `Shave the area that evening and apply povidone-iodine overnight`,
        `Shave the area in theatre immediately before skin preparation`,
        `Use a depilatory cream the evening before and repeat in theatre`,
        `Shave the area that evening, as shaving is acceptable if within 24 hours`,
        `Do not remove hair unless it will interfere with surgery, and if needed use clippers on the day of surgery`,
      ],
      correctAnswer: 4,
      explanation: `WHO, CDC and NICE all advise against routine hair removal; if hair must be removed, electric clippers should be used on the day of surgery. Razor shaving at any time causes microabrasions that become colonised, and the risk is greatest when shaving is done the night before. Shaving immediately before surgery reduces but does not remove this risk, so it is still inferior to clipping. Overnight povidone-iodine does not counteract shaving injury, and depilatory creams can irritate the skin.`,
    },
    {
      id: 'q4',
      question: `A 63-year-old ASA 3 man undergoes an elective inguinal hernia repair (clean) that, because of adhesions from a previous operation, lasts far longer than the 75th percentile duration for that procedure. What is his NNIS risk index score?`,
      options: [
        `0`,
        `2`,
        `1`,
        `3`,
        `4`,
      ],
      correctAnswer: 1,
      explanation: `The NNIS risk index gives one point each for ASA score 3 or more, a contaminated or dirty wound, and an operation lasting longer than the 75th percentile (T) for that procedure. This man scores one for ASA 3 and one for prolonged duration, but none for wound class because a hernia repair is clean, giving a total of 2, whereas a score of 3 would need a contaminated wound. The index has a maximum of 3, so 4 is impossible.`,
    },
    {
      id: 'q5',
      question: `A 40-year-old woman had an elective cholecystectomy converted to open. On the sixth postoperative day her subcostal wound is red, tender and fluctuant over 3 cm, and pus discharges when one suture is removed. Erythema extends 1 cm from the wound edge. Temperature is 37.6 °C and pulse 88 per minute. What is the most appropriate management?`,
      options: [
        `Oral flucloxacillin for 7 days and review in clinic`,
        `Intravenous ceftriaxone and metronidazole for 5 days`,
        `Ultrasound scan of the abdomen before any wound intervention`,
        `Open the wound over the collection, send pus for culture, and dress it without routine antibiotics`,
        `Return to theatre for laparotomy`,
      ],
      correctAnswer: 3,
      explanation: `This is a localised superficial incisional SSI. The key treatment is opening the wound to drain the pus, with culture before any antibiotic. IDSA guidance suggests antibiotics only if erythema extends more than 5 cm, or with systemic signs such as temperature above 38.5 °C or pulse above 110, none of which applies here. Antibiotics without drainage leave the pus in place. Ultrasound is not needed for an obvious superficial collection, and there is no indication for laparotomy.`,
    },
    {
      id: 'q6',
      question: `On the first postoperative day after an emergency appendicectomy, a 28-year-old man develops severe wound pain out of proportion to the appearance, dusky skin spreading rapidly from the wound, a thin brown discharge and crepitus. He is hypotensive and tachycardic. What is the most appropriate next step?`,
      options: [
        `Resuscitation, high-dose intravenous antibiotics and urgent radical surgical debridement`,
        `Remove two skin sutures, swab the wound and review in 24 hours`,
        `Change the antibiotic to intravenous meropenem and observe`,
        `Hyperbaric oxygen therapy as the first definitive treatment`,
        `Apply negative pressure wound therapy to the wound`,
      ],
      correctAnswer: 0,
      explanation: `Early onset within 48 hours, pain out of proportion, rapid spread, dusky skin, crepitus and shock indicate a necrotising soft tissue infection, clostridial or polymicrobial. This needs resuscitation, broad-spectrum high-dose antibiotics and urgent radical debridement in theatre. Removing a few sutures and waiting allows fatal progression. Antibiotics alone do not penetrate necrotic tissue. Hyperbaric oxygen is at most an adjunct and must never delay surgery. NPWT is contraindicated over untreated necrotic, infected tissue.`,
    },
    {
      id: 'q7',
      question: `A 35-year-old woman is to have an elective caesarean section under spinal anaesthesia. Regarding antibiotic prophylaxis, which statement is most accurate?`,
      options: [
        `Antibiotics should be withheld until the cord is clamped to avoid exposing the baby`,
        `Prophylaxis is not needed for elective caesarean section`,
        `Cefazolin should be given intravenously before the skin incision`,
        `Oral amoxicillin should be given for 5 days after delivery`,
        `Ceftriaxone should be given daily until discharge`,
      ],
      correctAnswer: 2,
      explanation: `Caesarean section is a clean-contaminated operation and prophylaxis is indicated whether elective or emergency. Current guidelines recommend giving it before the skin incision rather than after cord clamping, because this reduces maternal infection, including endometritis and wound infection, without demonstrated harm to the neonate. Withholding until cord clamping was the older practice. Postoperative oral or daily intravenous courses do not reduce SSI and promote resistance, and ceftriaxone is not the recommended prophylactic agent for caesarean section.`,
    },
    {
      id: 'q8',
      question: `A 58-year-old woman is having total knee replacement. Screening shows nasal carriage of methicillin-sensitive Staphylococcus aureus. Which measure is best supported by evidence to reduce her SSI risk?`,
      options: [
        `Continue intravenous cefazolin for 7 days after surgery`,
        `Postpone surgery until three negative nasal swabs are obtained`,
        `Add oral ciprofloxacin for 5 days before surgery`,
        `Perform surgery in a laminar airflow theatre only`,
        `Intranasal mupirocin, with or without chlorhexidine body wash, before surgery`,
      ],
      correctAnswer: 4,
      explanation: `WHO recommends that known S. aureus nasal carriers having cardiothoracic or orthopaedic surgery receive intranasal mupirocin, with or without chlorhexidine body wash. The trial by Bode and colleagues showed this markedly reduced hospital-acquired S. aureus infection. Prolonged postoperative cefazolin does not reduce SSI further. Repeated negative swabs are not required and delay surgery needlessly. Ciprofloxacin is not a decolonising agent. WHO does not recommend laminar airflow for reducing SSI in joint replacement.`,
    },
    {
      id: 'q9',
      question: `During an elective abdominal operation, the surgical team prepares the skin with 2% chlorhexidine in 70% isopropyl alcohol. Diathermy will be used. What is the most important safety step before draping?`,
      options: [
        `Wash off the antiseptic with sterile saline`,
        `Apply a second coat of aqueous povidone-iodine`,
        `Cover the prepared area with an iodine-impregnated incise drape`,
        `Allow the solution to dry completely and ensure none has pooled under the patient`,
        `Switch the diathermy to bipolar mode only`,
      ],
      correctAnswer: 3,
      explanation: `Alcohol-based skin preparation is flammable. Fires and burns have occurred when diathermy ignited alcohol that had not dried or that had pooled in skin folds or under drapes. The solution must be allowed to dry fully, and pooling prevented. Washing it off removes the antiseptic benefit. A second povidone-iodine coat adds nothing important. Incise drapes are not recommended by WHO for SSI prevention and do not remove the fire risk. Restricting diathermy to bipolar is unnecessary when the skin is dry.`,
    },
    {
      id: 'q10',
      question: `A 47-year-old man is having an elective laparotomy expected to take 3 hours. Which intraoperative measure is most strongly supported by a landmark randomised trial to reduce his risk of SSI?`,
      options: [
        `Irrigating the wound with an antibiotic solution before closure`,
        `Maintaining core body temperature at or above 36 °C with active warming`,
        `Placing a subcutaneous drain in every laparotomy wound`,
        `Using an iodophor-impregnated adhesive drape`,
        `Applying a silver-impregnated dressing at the end of surgery`,
      ],
      correctAnswer: 1,
      explanation: `In the trial by Kurz and colleagues, mild perioperative hypothermia roughly tripled SSI after colorectal surgery, because vasoconstriction reduces tissue oxygen and impairs neutrophil killing. Active warming to maintain normothermia is recommended by all major guidelines. WHO recommends against antibiotic irrigation of the incision. Routine subcutaneous drains do not prevent SSI. WHO does not recommend adhesive incise drapes or advanced antimicrobial dressings over standard dressings for SSI prevention.`,
    },
    {
      id: 'q11',
      question: `A 150 kg man is scheduled for an elective open ventral hernia repair with mesh. He has no allergies and is not an MRSA carrier. Which prophylactic dose is most appropriate?`,
      options: [
        `Cefazolin 1 g IV at induction`,
        `Cefazolin 3 g IV at induction`,
        `Cefazolin 2 g IV at induction and every 8 hours for 24 hours`,
        `Vancomycin 1 g IV at induction`,
        `Ceftriaxone 2 g IV at induction and daily for 3 days`,
      ],
      correctAnswer: 1,
      explanation: `Obesity increases the volume of distribution and reduces tissue antibiotic levels if the dose is not adjusted. Standard prophylaxis guidelines recommend cefazolin 3 g for patients weighing 120 kg or more. A 1 g dose is inadequate. Continuing for 24 hours offers no proven benefit, and the re-dose interval during surgery is 4 hours rather than 8 hours; vancomycin is reserved for MRSA risk or severe beta-lactam allergy. A multi-day ceftriaxone course is unnecessary and promotes resistance.`,
    },
    {
      id: 'q12',
      question: `Four days after an anterior resection for rectal cancer, a 66-year-old man has a temperature of 38.8 °C, prolonged ileus, lower abdominal tenderness and a CRP that has risen from 140 mg/L on day 2 to 260 mg/L. The laparotomy wound looks clean. What is the most appropriate next investigation?`,
      options: [
        `Wound swab for culture`,
        `Blood film for malaria parasites as the main investigation`,
        `Chest radiograph only`,
        `Contrast-enhanced CT scan of the abdomen and pelvis`,
        `Repeat CRP in 48 hours before further action`,
      ],
      correctAnswer: 3,
      explanation: `A CRP that rises after the third day, with fever and prolonged ileus after an anastomosis, strongly suggests an organ/space SSI such as an anastomotic leak or pelvic abscess. Contrast-enhanced CT is the investigation of choice and guides drainage or reoperation. A wound swab is irrelevant because the wound is clean. Malaria and chest infection should be considered but must not delay imaging for a leak. Waiting 48 hours risks progression to generalised peritonitis and septic shock.`,
    },
    {
      id: 'q13',
      question: `Ten days after an emergency appendicectomy for a perforated appendix, a 22-year-old man has fever and pelvic pain. CT shows a single, well-defined 6 cm pelvic abscess accessible from the anterior abdominal wall. He is haemodynamically stable. What is the most appropriate management?`,
      options: [
        `Image-guided percutaneous drainage with antibiotics`,
        `Intravenous antibiotics alone for 6 weeks`,
        `Immediate laparotomy and washout`,
        `Oral antibiotics and review in 2 weeks`,
        `Open the appendicectomy wound fully and pack it`,
      ],
      correctAnswer: 0,
      explanation: `A single, well-defined, accessible abscess in a stable patient is best treated by image-guided percutaneous drainage, which achieves source control with less morbidity than surgery, together with antibiotics. A 6 cm abscess is unlikely to resolve with antibiotics alone. Laparotomy is reserved for multiple, loculated or inaccessible collections, generalised peritonitis or failure of drainage. Oral antibiotics and delay risk worsening sepsis. Opening the superficial wound does not drain a deep pelvic collection.`,
    },
    {
      id: 'q14',
      question: `Eight months after an open inguinal hernia repair with braided polyester mesh, a 50-year-old man has a chronic discharging sinus in the scar that has failed three courses of oral antibiotics. Ultrasound shows fluid around the mesh. What is the definitive management?`,
      options: [
        `A further 6-week course of oral antibiotics`,
        `Daily dressings until the sinus closes`,
        `Injection of antibiotic into the sinus tract`,
        `Negative pressure wound therapy over the sinus`,
        `Surgical exploration with removal of the infected mesh`,
      ],
      correctAnswer: 4,
      explanation: `A chronic sinus months after mesh repair indicates infection of the mesh, with bacteria protected in biofilm. Multifilament (braided) and ePTFE meshes are rarely salvageable, so exploration and removal of the mesh and any non-absorbable sutures is needed for cure. Further antibiotics fail because they do not eradicate biofilm, as already shown. Dressings and sinus injections do not remove the source. NPWT may help salvage macroporous monofilament polypropylene mesh, but not braided polyester mesh with a chronic sinus.`,
    },
    {
      id: 'q15',
      question: `A 31-year-old man has laparotomy for a typhoid perforation of the ileum 48 hours after onset, with gross faecal and purulent contamination of the peritoneal cavity. The perforation is repaired and the fascia closed. How should the skin and subcutaneous tissue best be managed?`,
      options: [
        `Primary closure with a continuous subcuticular braided suture`,
        `Primary closure over a subcutaneous drain`,
        `Leave the skin open, lightly packed, and consider delayed primary closure after a few days`,
        `Primary closure and a 14-day course of antibiotics`,
        `Primary closure with an antibiotic-soaked gauze inside the wound`,
      ],
      correctAnswer: 2,
      explanation: `This is a dirty wound with a very high risk of SSI. Leaving the skin and subcutaneous tissue open and closing them a few days later if clean (delayed primary closure) avoids trapping the inoculum in a closed dead space, and is widely used after typhoid perforation in West Africa. A braided subcuticular suture is a foreign body in a contaminated field. Drains and prolonged antibiotics do not substitute for leaving the wound open. Gauze left inside a closed wound is a retained foreign body.`,
    },
    {
      id: 'q16',
      question: `A unit audit in a Nigerian teaching hospital finds that patients having clean and clean-contaminated operations routinely receive intravenous ceftriaxone and metronidazole for 5 days after surgery. Which change is best supported by WHO guidelines?`,
      options: [
        `Switch to intravenous meropenem for 3 days after surgery`,
        `Continue the same regimen but convert to oral drugs after 48 hours`,
        `Give antibiotics only after surgery, when contamination has occurred`,
        `Give a single appropriate dose at induction and stop prophylaxis at the end of the operation`,
        `Continue antibiotics until all drains are removed`,
      ],
      correctAnswer: 3,
      explanation: `WHO recommends against prolonging surgical prophylaxis after the operation is complete, regardless of drains. A single dose of an appropriate narrow-spectrum agent such as cefazolin at induction, with intraoperative re-dosing if needed, is as effective and reduces cost, adverse effects and resistance. Meropenem is a reserve antibiotic and its routine use would be harmful. Oral continuation still prolongs exposure needlessly. Postoperative-only antibiotics miss the decisive period. Continuing until drains are removed is specifically not recommended.`,
    },
    {
      id: 'q17',
      question: `Six days after a midline laparotomy for small bowel obstruction, a 70-year-old malnourished man has a large amount of serosanguinous ("pink") fluid soaking his dressing. He is otherwise well. What does this most likely indicate?`,
      options: [
        `Impending fascial dehiscence (burst abdomen)`,
        `A superficial seroma requiring no action`,
        `An enterocutaneous fistula`,
        `A stitch abscess`,
        `Normal postoperative wound ooze`,
      ],
      correctAnswer: 0,
      explanation: `A sudden discharge of large volumes of serosanguinous fluid from a laparotomy wound between about the fifth and tenth day is the classic warning sign of fascial dehiscence; the fluid is peritoneal. Risk factors here include age, malnutrition and emergency surgery. The wound must be examined and the patient prepared for theatre. A seroma is clear and not usually this copious through a midline wound. A fistula discharges bowel content. A stitch abscess is localised pus at suture holes. Copious pink fluid is not normal ooze.`,
    },
    {
      id: 'q18',
      question: `Which of the following operations is correctly classified as clean-contaminated?`,
      options: [
        `Mastectomy for breast cancer`,
        `Laparotomy for faecal peritonitis from a perforated sigmoid colon`,
        `Elective cholecystectomy for symptomatic gallstones`,
        `Debridement of a 3-day-old dog bite with devitalised tissue`,
        `Open inguinal hernia repair`,
      ],
      correctAnswer: 2,
      explanation: `A clean-contaminated operation enters the respiratory, alimentary, genital or urinary tract under controlled conditions without unusual contamination; elective cholecystectomy is the classic example. Mastectomy and inguinal hernia repair are clean, as no viscus is entered. Faecal peritonitis from a perforated colon is dirty-infected. An old traumatic wound with devitalised tissue is also dirty-infected. Correct classification determines both prophylaxis and the expected infection rate.`,
    },
    {
      id: 'q19',
      question: `After an emergency laparotomy for a perforated duodenal ulcer, a 55-year-old diabetic woman develops a superficial wound infection. The wound is opened and drained. Erythema extends 8 cm from the wound edge, temperature is 38.9 °C and pulse 116 per minute. What is the most appropriate additional measure?`,
      options: [
        `No antibiotics; drainage alone is sufficient`,
        `Empirical intravenous antibiotics, adjusted to culture results, plus glucose control`,
        `Topical antibiotic ointment to the wound`,
        `Hyperbaric oxygen therapy`,
        `Immediate resuturing of the skin`,
      ],
      correctAnswer: 1,
      explanation: `Erythema extending more than 5 cm, temperature above 38.5 °C and pulse above 110 are the IDSA criteria for adding systemic antibiotics to drainage, and she is also diabetic. Empirical intravenous antibiotics covering skin and gut flora, rationalised to culture results, are appropriate, with good glucose control. Drainage alone is insufficient with spreading cellulitis and systemic signs. Topical antibiotics do not treat cellulitis and promote resistance. Hyperbaric oxygen is not indicated. Resuturing an infected wound is wrong.`,
    },
    {
      id: 'q20',
      question: `A 44-year-old woman is having elective open hysterectomy. She has had documented anaphylaxis to amoxicillin and, during a previous operation, to cefazolin. Which prophylactic regimen is most appropriate?`,
      options: [
        `Cefazolin 2 g IV at induction`,
        `Amoxicillin-clavulanate 1.2 g IV at induction`,
        `No prophylaxis because of the allergy`,
        `Oral ciprofloxacin for 5 days after surgery`,
        `Clindamycin 900 mg IV plus gentamicin 5 mg/kg IV at induction`,
      ],
      correctAnswer: 4,
      explanation: `With anaphylaxis to both a penicillin and cefazolin, beta-lactams must be avoided. Guidelines recommend clindamycin with an aminoglycoside (or a fluoroquinolone or aztreonam) for hysterectomy, covering Gram-positive organisms, Gram-negative bacilli and anaerobes. Cefazolin itself caused anaphylaxis, and amoxicillin-clavulanate contains the penicillin that did. Hysterectomy is clean-contaminated, so omitting prophylaxis is inappropriate. A postoperative oral ciprofloxacin course misses the decisive period and leaves the incision unprotected at contamination.`,
    },
    {
      id: 'q21',
      question: `A 67-year-old man had internal fixation of a tibial fracture 3 weeks ago. He now has a discharging wound over the plate. Pus grows Staphylococcus aureus. X-rays show the plate and screws are firmly fixed and the fracture is not yet united. What is the most appropriate management?`,
      options: [
        `Immediate removal of all implants and application of a plaster cast`,
        `Oral antibiotics alone for 2 weeks`,
        `Amputation below the knee`,
        `Removal of the plate and immediate insertion of a new plate`,
        `Surgical debridement and irrigation with retention of the stable implant, plus targeted antibiotics until union`,
      ],
      correctAnswer: 4,
      explanation: `In an early infection after fracture fixation with stable implants and an ununited fracture, the implant is still performing its function. The usual approach is debridement and irrigation, retention of the stable fixation and prolonged targeted antibiotics until union, after which the implant can be removed. Removing a stable implant from an ununited fracture destabilises it. Antibiotics alone fail with implant biofilm. Amputation is not indicated. Immediate replacement with new metalwork into an infected bed is not the standard approach.`,
    },
    {
      id: 'q22',
      question: `A total joint replacement is planned for a patient known to be colonised with methicillin-resistant Staphylococcus aureus. When should intravenous vancomycin prophylaxis begin?`,
      options: [
        `At skin closure`,
        `Within 120 minutes before incision, infused over at least 60 minutes`,
        `The night before surgery`,
        `Immediately after the tourniquet is inflated`,
        `On arrival in the recovery room`,
      ],
      correctAnswer: 1,
      explanation: `Vancomycin must be infused slowly, over at least 60 minutes, to avoid infusion reactions, so guidelines recommend starting it within 120 minutes before incision, so that the infusion is complete and tissue levels are adequate at incision. Antibiotics given at closure or in recovery miss the decisive period. Doses the night before will have fallen too low. Giving it after tourniquet inflation means it cannot reach the operative limb; prophylaxis must be completed before inflation.`,
    },
    {
      id: 'q23',
      question: `Which statement best explains why foreign material such as a braided suture or mesh increases the risk of SSI?`,
      options: [
        `It causes an allergic reaction that destroys local immune cells`,
        `It increases the blood supply to the wound, carrying bacteria to it`,
        `It greatly reduces the number of bacteria needed to establish infection and allows biofilm formation`,
        `It inactivates prophylactic antibiotics in the tissues`,
        `It makes the wound more painful, so patients mobilise less`,
      ],
      correctAnswer: 2,
      explanation: `Classic experiments by Elek and Conen showed that a silk suture reduced the inoculum of S. aureus needed to cause infection by about ten thousand-fold. Foreign surfaces impair local host defences and allow bacteria to adhere and form biofilm, in which they are protected from neutrophils and antibiotics. Allergy is not the mechanism. Implants do not increase the blood supply. They do not chemically inactivate antibiotics, although biofilm makes bacteria tolerant. Pain and immobility are not the explanation.`,
    },
    {
      id: 'q24',
      question: `A surgical unit in a hospital with an unreliable piped water supply wants to improve surgical hand preparation before operations. What is the best recommendation?`,
      options: [
        `Use an alcohol-based surgical hand rub on clean, dry hands, as recommended by WHO`,
        `Wash hands with water from a shared basin, then wear two pairs of gloves`,
        `Skip hand preparation and rely on sterile gloves`,
        `Soak hands in a bowl of diluted antiseptic solution shared by the team`,
        `Wash hands with plain soap and dry them with a shared cloth towel`,
      ],
      correctAnswer: 0,
      explanation: `WHO considers both antimicrobial soap scrubbing and alcohol-based hand rub acceptable for surgical hand preparation. Where clean running water is unreliable, alcohol-based rubs are effective, quick and can be produced locally to the WHO formulation. Shared basins, bowls and towels become contaminated and can spread organisms. Gloves frequently develop unnoticed perforations, so they do not replace hand antisepsis. Double gloving is a supplementary measure, not an alternative to proper hand preparation.`,
    },
    {
      id: 'q25',
      question: `Three days after elective laparoscopic sigmoid colectomy, a 59-year-old woman feels well, is eating and has normal observations. Her CRP was 160 mg/L on day 2 and is 70 mg/L today. What is the most appropriate interpretation?`,
      options: [
        `She has an anastomotic leak and needs CT immediately`,
        `She should start empirical antibiotics for an organ/space SSI`,
        `The CRP is too high and she should stay for a week`,
        `A low and falling CRP at this stage makes a major infective complication unlikely`,
        `CRP has no value after colorectal surgery`,
      ],
      correctAnswer: 3,
      explanation: `CRP normally rises after surgery, peaking on about the second or third day, and then falls. A low and falling CRP by the third to fifth day has a high negative predictive value for major infective complications such as anastomotic leak, and supports a safe discharge when the patient is well. There is no clinical indication for CT or antibiotics. Keeping her for a week is unnecessary. CRP trends are useful after colorectal surgery, though a single value must be interpreted with the clinical picture.`,
    },
  ],
};

export default article;
