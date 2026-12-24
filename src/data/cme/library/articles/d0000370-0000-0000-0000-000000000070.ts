import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Antibiotic Prophylaxis: Evidence-Based Practice',

  overview: `Surgical antibiotic prophylaxis is the administration of an antimicrobial agent to a patient who has no established infection, timed so that effective drug concentrations are present in the tissues at the moment of bacterial contamination, with the single aim of reducing the risk of surgical site infection (SSI). It is one of the most studied and most effective interventions in surgery, and also one of the most frequently misused. Given correctly, a single well-timed dose of an inexpensive drug prevents a large proportion of infections after clean-contaminated and implant surgery. Given wrongly (too early, too late, in too small a dose, with the wrong spectrum, or continued for days after the operation), it adds cost, toxicity and antimicrobial resistance without adding protection.

This lecture sets out the scientific basis of prophylaxis, from the classic experimental work on the "decisive period" to the modern randomised trials and guidelines of the World Health Organization (WHO), the United States Centers for Disease Control and Prevention (CDC), the American Society of Health-System Pharmacists (ASHP) with the Infectious Diseases Society of America (IDSA), Surgical Infection Society (SIS) and Society for Healthcare Epidemiology of America (SHEA), the Scottish Intercollegiate Guidelines Network (SIGN) and the National Institute for Health and Care Excellence (NICE). It covers the definitions you must use precisely, the epidemiology of SSI globally and in West Africa, the wound classification and risk indices, the pharmacological principles of drug choice, dose, timing, redosing and duration, procedure-specific regimens across general, obstetric, orthopaedic, plastic, urological, head and neck, cardiothoracic and vascular surgery, special patient groups, the harms of prophylaxis, the non-antibiotic measures that work alongside it, and antimicrobial stewardship in a resource-limited teaching hospital.

A central message runs through every section: prophylaxis is not treatment. Prophylaxis is about the drug being in the tissue when the knife cuts and while the wound is open. Once the skin is closed, the window in which prophylaxis can act has largely passed. Infection that is already present at operation (a perforated viscus, an abscess, an old contaminated wound) requires a treatment course, which is a different decision with different rules.

For the final MBBS examination you should be able to define prophylaxis, classify operative wounds, state when prophylaxis is indicated, and describe the correct timing, choice and duration for common operations. For the WACS and NPMCN Part I and Part II examinations you will be expected to explain the experimental basis of timing, the pharmacokinetics behind dosing and redosing, the evidence against prolonged prophylaxis, the management of the penicillin-allergic and MRSA-colonised patient, and how to design and audit a hospital prophylaxis policy.`,

  learningObjectives: [
    'Define surgical antibiotic prophylaxis and distinguish it clearly from pre-emptive and therapeutic antibiotic use',
    'Classify operative wounds using the CDC (Cruse–Foord) system and apply the NNIS risk index to estimate SSI risk',
    'Explain the experimental and clinical basis of the "decisive period" and the timing of the first dose',
    'Select an appropriate agent, dose and route for common operations, including weight-based dosing in adults and children',
    'State the indications for intraoperative redosing and the evidence-based duration of prophylaxis',
    'Manage prophylaxis in patients with penicillin allergy, MRSA colonisation, obesity, renal impairment and pregnancy',
    'Describe the harms of inappropriate prophylaxis, including Clostridioides difficile infection and antimicrobial resistance',
    'Integrate prophylaxis into an SSI prevention bundle and design an audit of prophylaxis practice in a resource-limited hospital',
  ],

  sections: [
    {
      title: 'Definitions and Core Principles',
      content: `Precise language matters in this subject, because confusion between prophylaxis and treatment is the root of most misuse. The surgeon must decide, for every patient, which of three situations applies.`,
      subsections: [
        {
          title: 'Prophylaxis, pre-emptive and therapeutic use',
          content: `- **Prophylaxis** is antimicrobial given before contamination occurs, to a patient without infection, to prevent SSI. Example: cefazolin before an elective inguinal hernia repair with mesh.
- **Pre-emptive (early) therapy** is a short course given when contamination has already occurred but infection is not yet established. Example: a fresh open fracture, a recent dog bite, or a penetrating abdominal injury with bowel spillage operated within a few hours. The course is short, usually 24 hours or less after definitive surgery.
- **Therapeutic use** is treatment of an established infection. Example: generalised peritonitis from a perforated appendix or a perforated typhoid ileum. The duration is set by source control and clinical response, not by the prophylaxis rules.

| Situation | Infection present? | Typical duration | Example |
|---|---|---|---|
| Prophylaxis | No | Single dose, at most 24 h | Elective cholecystectomy in a high-risk patient |
| Pre-emptive | Contaminated, not infected | Up to 24 h after surgery (longer for some open fractures) | Fresh penetrating colon injury repaired early |
| Therapeutic | Yes | Usually about 4 days after adequate source control | Perforated appendix with peritonitis |

The STOP-IT trial (Sawyer and colleagues, 2015) showed that after adequate source control of complicated intra-abdominal infection, a fixed course of about four days gave outcomes similar to longer courses driven by fever and leucocytosis. This is treatment, not prophylaxis, but it reminds us that even therapeutic courses are shorter than tradition suggests.`,
        },
        {
          title: 'The four pillars of correct prophylaxis',
          content: `Every prophylaxis decision answers four questions, and an error in any one defeats the purpose.

1. **Whether**: is the risk of SSI, or its consequence, high enough to justify a drug?
2. **What**: does the agent cover the organisms likely to contaminate this wound, with the narrowest adequate spectrum, and is it safe for this patient?
3. **When and how much**: is an adequate dose given intravenously so that tissue concentrations exceed the minimum inhibitory concentration (MIC) of the likely pathogens from incision to closure, with redosing in long or bloody operations?
4. **How long**: is the drug stopped at or soon after wound closure?

Prophylaxis is an adjunct and never a substitute for good surgical technique: gentle tissue handling, haemostasis, removal of dead tissue and foreign material, obliteration of dead space and avoidance of tension. A poorly performed operation cannot be rescued by antibiotics.`,
        },
        {
          title: 'Definitions of surgical site infection',
          content: `Prophylaxis is judged by its effect on SSI, so the CDC definitions must be known. SSI occurs within 30 days of the operation, or within 90 days for selected procedures involving an implant.

| Category | Tissue involved | Typical features |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue | Purulent discharge, cellulitis, wound deliberately opened |
| Deep incisional | Fascia and muscle | Deep pus, dehiscence with fever or tenderness, deep abscess |
| Organ/space | Any part opened or manipulated other than the incision | Intra-abdominal abscess, anastomotic leak with collection, empyema, septic arthritis |

Stitch abscess (minimal inflammation confined to suture points) is not counted as SSI under the CDC definitions. Surveillance must continue after discharge, because many SSIs present after the patient has gone home; in Nigerian practice post-discharge follow-up is often incomplete, which makes local SSI rates appear lower than they are.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Burden of Surgical Site Infection',
      content: `SSI is among the commonest healthcare-associated infections worldwide and the most common in many low- and middle-income countries. It prolongs hospital stay, increases readmission and reoperation, raises cost to patients who often pay out of pocket, and contributes to mortality, especially after abdominal surgery.`,
      subsections: [
        {
          title: 'Global figures',
          content: `- A WHO-commissioned systematic review (Allegranzi and colleagues, Lancet 2011) found that SSI was the most frequently reported healthcare-associated infection in hospitals of low- and middle-income countries, with a pooled cumulative incidence of 11.8 per 100 surgical procedures, several times higher than the rates reported in high-income settings.
- The GlobalSurg Collaborative prospective cohort of gastrointestinal surgery (Lancet Infectious Diseases, 2018) found SSI in 9.4% of patients in high Human Development Index (HDI) countries, 14.0% in middle HDI countries and 23.2% in low HDI countries. Antibiotic resistance in the isolated organisms was more common in the lower HDI groups.
- In high-income countries, national surveillance consistently places SSI among the leading healthcare-associated infections, and much of it is regarded as preventable with bundled care.

The excess burden in poorer settings reflects more emergency and contaminated surgery, late presentation, malnutrition, anaemia, HIV and diabetes, shortages of sterile supplies and water, crowded wards, and inconsistent application of simple measures, including correct prophylaxis.`,
        },
        {
          title: 'Nigeria and West Africa',
          content: `Published series from Nigerian teaching hospitals report SSI rates after general surgery and caesarean section that are generally higher than those from high-income settings, with Staphylococcus aureus (including methicillin-resistant strains), Escherichia coli, Klebsiella species and Pseudomonas aeruginosa prominent among isolates and high rates of resistance to commonly used agents. Rates vary widely between centres and studies because definitions and follow-up differ; quote the figures from your own hospital's audit rather than a borrowed number.

Point-prevalence surveys of antimicrobial use in Nigerian hospitals have repeatedly found that surgical prophylaxis is a major reason for antibiotic prescribing, that broad-spectrum third-generation cephalosporins (especially ceftriaxone) are heavily used, and that prophylaxis is commonly continued for several days after surgery, often switched to oral agents at discharge. This pattern is exactly what the evidence says does not reduce SSI but does drive resistance. Nigeria's National Action Plan on Antimicrobial Resistance (2017) identifies stewardship in hospitals as a priority, and surgical prophylaxis is one of the easiest places to begin.`,
        },
        {
          title: 'Why SSI matters to the surgeon',
          content: `- **Patient harm**: pain, delayed healing, wound dehiscence, incisional hernia, prosthetic failure, sepsis and death.
- **Economic harm**: in a fee-for-service system, each extra day of admission, dressing and antibiotic is paid by the family.
- **Resistance**: every unnecessary day of antibiotic selects resistant flora in the patient and the ward, so the next patient's infection is harder to treat.
- **Quality marker**: SSI rate and correct prophylaxis are standard measures of surgical quality used in audit and accreditation.`,
        },
      ],
    },
    {
      title: 'Pathophysiology: How Wounds Become Infected',
      content: `An SSI results from the interaction of three factors: the size of the bacterial inoculum, the virulence of the organisms, and the resistance of the host and the local wound environment. Prophylaxis acts on only one part of this equation, by reducing the number of viable bacteria that survive in the wound during the first hours after contamination.

A simple conceptual relationship is often quoted: the risk of SSI rises with dose of contamination multiplied by virulence, and falls with host resistance. Prophylaxis lowers the effective dose; technique lowers both the dose and the favourable environment; host optimisation raises resistance.`,
      subsections: [
        {
          title: 'Sources of contaminating organisms',
          content: `- **Endogenous flora** is the main source for most SSIs: the patient's own skin (staphylococci, streptococci, corynebacteria) and, when a hollow viscus is opened, the flora of that viscus.
- **Gastrointestinal tract**: the stomach and proximal small bowel carry few organisms when acid secretion is normal, but colonisation rises with acid suppression, obstruction, bleeding and malignancy. The distal ileum and colon carry very large numbers of aerobic Gram-negative bacilli (E. coli, Klebsiella), enterococci and anaerobes, especially Bacteroides fragilis.
- **Biliary tract**: normally sterile, but colonised by enteric organisms in the elderly, in obstruction, stones in the common duct, recent cholangitis or instrumentation.
- **Genitourinary tract**: sterile when urine is sterile; vaginal flora (mixed aerobes and anaerobes, group B streptococcus) matters in gynaecological and obstetric surgery.
- **Exogenous sources**: theatre air, staff, instruments and implants. These matter most in clean implant surgery and are controlled by sterile technique, theatre discipline and ventilation rather than antibiotics.`,
        },
        {
          title: 'Inoculum and the effect of foreign material',
          content: `Classic experimental work by Elek and Conen (1957) in human volunteers showed that very large numbers of S. aureus were needed to produce a pus-forming infection when injected intradermally, but that the presence of a silk suture reduced the required inoculum by many thousand-fold. This is the biological basis for two clinical rules: foreign material (sutures, mesh, prostheses, drains) greatly increases susceptibility to infection, and implant surgery justifies prophylaxis even when the wound is clean.

Clinical microbiology has adopted a rough threshold that a wound contaminated with more than about 100,000 organisms per gram of tissue is likely to become infected, although virulence and host factors modify this. Dead tissue, haematoma and devitalised fat act as culture media protected from host defences and from antibiotics, which cannot reach tissue without blood supply.`,
        },
        {
          title: 'The decisive period',
          content: `The landmark study of Burke (1961) inoculated S. aureus into the skin of guinea pigs and gave systemic antibiotic (penicillin among the agents studied) at different times relative to the inoculation. Antibiotic given before or at the time of contamination prevented lesions almost completely; antibiotic given about three hours or more after contamination had no effect, and the lesion was the same as in untreated animals. Burke called the first few hours after contamination the **"decisive period"**, during which host defences and antibiotic together determine whether bacteria are cleared.

This experiment explains the whole timing logic of prophylaxis: the drug must be in the tissue **before** the incision and throughout the period the wound is open. A dose started in the recovery room arrives after the decisive period has begun to close and gives little protection; a dose continued for days after closure acts on a wound that has already "decided".`,
        },
        {
          title: 'Host and operative risk factors',
          content: `| Patient factors | Operative factors |
|---|---|
| Extremes of age | Long operation (beyond the 75th centile for that procedure) |
| Diabetes and perioperative hyperglycaemia | Emergency surgery |
| Obesity | Hair removal by razor |
| Malnutrition and hypoalbuminaemia | Hypothermia |
| Smoking | Hypoxia and hypovolaemia |
| Immunosuppression (steroids, chemotherapy, untreated HIV) | Excessive diathermy and tissue damage |
| Remote infection at operation | Haematoma, dead space, drains through the wound |
| Nasal S. aureus carriage | Implants and foreign material |
| Prolonged preoperative stay | Breaks in sterile technique and theatre traffic |

Many of these are modifiable and are addressed by the SSI bundle discussed later; prophylaxis does not compensate for an uncorrected risk factor such as a blood glucose of 20 mmol/L.`,
        },
      ],
    },
    {
      title: 'Wound Classification and Risk Stratification',
      content: `The decision to give prophylaxis begins with the wound class. The CDC system, derived from the work of Cruse and Foord and the National Research Council, divides operative wounds into four classes by the expected degree of bacterial contamination.`,
      subsections: [
        {
          title: 'The CDC wound classes',
          content: `| Class | Definition | Examples | Approximate SSI risk without prophylaxis | Antibiotic approach |
|---|---|---|---|---|
| I Clean | Uninfected, no inflammation, respiratory, alimentary, genital and urinary tracts not entered; primarily closed | Thyroidectomy, mastectomy, inguinal hernia, excision of a skin lesion | Low, about 1–5% | Not routinely; give if implant or high-risk patient or catastrophic consequence |
| II Clean-contaminated | Controlled entry into the respiratory, alimentary, genital or urinary tract without unusual contamination | Elective cholecystectomy, gastrectomy, colectomy with prepared bowel, hysterectomy, caesarean section | About 5–15% | Prophylaxis indicated for most |
| III Contaminated | Open, fresh accidental wounds; major break in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Fresh traumatic laceration, penetrating bowel injury operated early, non-perforated acute appendicitis | About 15–30% | Prophylaxis or short pre-emptive course |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Perforated appendix with pus, perforated typhoid ileum, faecal peritonitis, abscess drainage | Above 30% | Therapeutic course, not prophylaxis |

The quoted percentages are approximate historical ranges and vary between sources; the exam point is the rising gradient of risk from class I to class IV, not a single figure.`,
        },
        {
          title: 'The NNIS risk index',
          content: `Wound class alone ignores the patient and the operation. The National Nosocomial Infections Surveillance (NNIS) risk index adds one point for each of:

1. American Society of Anesthesiologists (ASA) physical status of 3, 4 or 5
2. Wound class III or IV
3. Operation lasting longer than the 75th centile duration (the "T time") for that procedure

The score runs from 0 to 3 and SSI risk rises with each point within every wound class. A clean operation in an ASA 3 patient that runs long has a risk comparable to a straightforward clean-contaminated case, which is why "clean" does not automatically mean "no prophylaxis". The index is mainly a surveillance tool for comparing hospitals fairly, but it reinforces the principle that patient and operative factors matter as much as wound class.`,
        },
        {
          title: 'Using classification at the bedside',
          content: `- Classify the wound **prospectively** at the time of booking and confirm it at the end of the operation; the class sometimes changes (an elective cholecystectomy becomes contaminated after spillage of infected bile).
- Record the class on the operation note, because it determines whether the postoperative antibiotics are prophylaxis (stop) or treatment (continue for a defined course).
- A clean wound in a patient for whom infection would be catastrophic (prosthetic joint, vascular graft, cardiac valve, neurosurgical shunt, breast implant) receives prophylaxis even though baseline risk is low, because the consequence of infection is the loss of the implant or the limb.`,
        },
      ],
    },
    {
      title: 'Indications: When Prophylaxis Is and Is Not Needed',
      content: `The decision rests on the baseline risk of SSI, the consequence of infection if it occurs, and the evidence for benefit in that operation. Prophylaxis that is not indicated exposes the patient to drug harm for no gain.`,
      subsections: [
        {
          title: 'Prophylaxis generally indicated',
          content: `- All clean-contaminated operations (gastrointestinal, biliary in high-risk patients, head and neck with mucosal entry, hysterectomy, caesarean section, urological procedures with infected or uncertain urine)
- Contaminated operations, including fresh traumatic wounds and early penetrating trauma
- Clean operations involving insertion of a prosthesis or implant (joint replacement, fracture fixation, mesh hernia repair in most guidelines, vascular grafts, cardiac surgery, breast implants, cerebrospinal fluid shunts)
- Clean operations where infection would be disastrous or where the evidence shows benefit (cardiac surgery, craniotomy, some breast cancer surgery)
- Clean operations in patients at high individual risk (several NNIS factors, poorly controlled diabetes, immunosuppression), on surgical judgement
- Lower limb amputation, especially for ischaemia, because of the risk of clostridial and mixed infection`,
        },
        {
          title: 'Prophylaxis generally not indicated',
          content: `- Clean operations without implants in low-risk patients: excision of skin lesions and lipomas, simple lymph node biopsy, varicose vein surgery without implant in most guidelines, diagnostic laparoscopy
- Low-risk elective laparoscopic cholecystectomy: the ASHP guideline advises no prophylaxis in low-risk patients, and Cochrane reviews have not shown a clear benefit; give it when risk factors are present (age above 70 years, acute cholecystitis, jaundice or common duct stones, non-functioning gallbladder, conversion, pregnancy, immunosuppression, recent biliary instrumentation)
- Most clean, uncomplicated hand surgery shorter than about two hours without implants
- Most minor procedures under local anaesthesia, including clean skin surgery by plastic surgeons, unless the site or patient carries special risk

For open inguinal hernia repair with mesh, guidelines differ. The European Hernia Society guidance suggests prophylaxis is not required in low-risk patients in low-risk environments but is advisable where baseline SSI rates are high or patient risk factors are present. In most Nigerian hospitals, where baseline SSI rates are not low, giving a single preoperative dose for mesh repair is reasonable.`,
        },
        {
          title: 'Weighing benefit against harm',
          content: `When the baseline SSI risk is very low, the number of patients who must receive prophylaxis to prevent one infection becomes very large, while each still carries a small risk of anaphylaxis, C. difficile infection and colonisation with resistant organisms. When the baseline risk is high, or when the consequence is the loss of an implant, the balance clearly favours prophylaxis. The surgeon's task is to know where each operation sits on this balance, and to be honest that "just in case" prescribing is not evidence-based practice.`,
        },
      ],
    },
    {
      title: 'Choosing the Agent',
      content: `The ideal prophylactic agent is active against the organisms most likely to contaminate the wound, achieves good tissue concentrations, has a half-life long enough to cover the operation, has low toxicity and allergenicity, is inexpensive, and is not a drug reserved for treating serious established infections. For most operations this means a first- or second-generation cephalosporin, with an anti-anaerobic agent added when distal bowel or the female genital tract is opened.`,
      subsections: [
        {
          title: 'Why cefazolin is the reference agent',
          content: `Cefazolin, a first-generation cephalosporin, is the agent of choice for most clean and clean-contaminated operations in the ASHP/IDSA/SIS/SHEA guideline. It covers methicillin-sensitive S. aureus, streptococci and many community E. coli and Klebsiella, penetrates tissues well, has a half-life of roughly 1.2–2.2 hours, is cheap, and has decades of trial evidence. It does not cover anaerobes, enterococci or MRSA.

Where cefazolin is unavailable, as is common in Nigerian hospital pharmacies, cefuroxime (a second-generation cephalosporin) is a reasonable substitute for most clean and clean-contaminated operations and is used for this purpose in UK guidance. SIGN and NICE also accept co-amoxiclav for many operations, including colorectal surgery, because it covers anaerobes as well.`,
        },
        {
          title: 'The ceftriaxone problem',
          content: `Ceftriaxone is widely used for surgical prophylaxis in Nigeria because it is familiar, given once daily and readily stocked. It is effective against many Gram-negative organisms, but it has weaker activity against S. aureus than cefazolin, no anaerobic activity, and its broad Gram-negative spectrum and biliary excretion exert strong selection pressure on the gut flora, favouring extended-spectrum beta-lactamase (ESBL) producing Enterobacterales and C. difficile. Third-generation cephalosporins are classified in the WHO AWaRe system as "Watch" antibiotics, which should be reserved for specific indications.

The ASHP guideline lists ceftriaxone only as one of several alternatives, chiefly in biliary surgery and, combined with metronidazole, in colorectal surgery; no major guideline recommends it as a general first-line prophylactic agent. Where a hospital's formulary has only ceftriaxone, it remains better than an incorrectly timed or omitted dose, but stewardship committees should work to make cefazolin or cefuroxime available.`,
        },
        {
          title: 'Matching spectrum to the operative site',
          content: `| Operative site | Likely organisms | Suitable regimens |
|---|---|---|
| Skin, soft tissue, breast, hernia, orthopaedic, vascular, cardiac | S. aureus, coagulase-negative staphylococci, streptococci | Cefazolin (or cefuroxime) |
| Stomach, duodenum, biliary tract | Enteric Gram-negative bacilli, streptococci, oral anaerobes | Cefazolin; ceftriaxone or cefoxitin are alternatives in biliary surgery |
| Appendix, small bowel with obstruction, colon, rectum | Gram-negative bacilli, anaerobes (B. fragilis), enterococci | Cefazolin or cefuroxime plus metronidazole; cefoxitin; co-amoxiclav; ertapenem in selected settings |
| Head and neck with mucosal entry | Oral streptococci, anaerobes, S. aureus | Cefazolin plus metronidazole, or co-amoxiclav, or clindamycin |
| Gynaecology and caesarean section | Gram-negative bacilli, anaerobes, group B streptococcus, enterococci | Cefazolin (plus metronidazole for hysterectomy in some guidelines) |
| Urology with urine entry | Gram-negative bacilli, enterococci | Agent guided by preoperative urine culture; cefazolin, gentamicin or co-amoxiclav for clean-contaminated cases |`,
        },
        {
          title: 'Agents to avoid for routine prophylaxis',
          content: `- **Carbapenems** (meropenem, imipenem) should not be used for routine prophylaxis; ertapenem has trial evidence in colorectal surgery but most stewardship programmes reserve it because of carbapenem resistance concerns.
- **Vancomycin** is not a routine agent: it is less effective than cefazolin against methicillin-sensitive S. aureus and has no Gram-negative cover; use it only for MRSA risk or severe beta-lactam allergy.
- **Fluoroquinolones** are not routine, because of resistance and adverse effects (tendon rupture, QT prolongation, C. difficile).
- **Oral antibiotics alone** are not adequate for prophylaxis of most operations because absorption and timing are unpredictable; the exception is oral antibiotic bowel preparation before colorectal surgery, which is given in addition to intravenous prophylaxis.
- **Topical antibiotic sprays, powders and irrigations** in routine wounds lack good evidence of benefit; WHO 2016 recommends against antibiotic wound irrigation before closure.`,
        },
      ],
    },
    {
      title: 'Dose, Timing, Redosing and Duration',
      content: `The pharmacological aim is simple to state: the free drug concentration in serum and tissue should exceed the MIC of the likely organisms from the incision until the wound is closed. Each of the four practical rules below follows from that aim.`,
      subsections: [
        {
          title: 'Timing of the first dose',
          content: `- The ASHP/IDSA/SIS/SHEA guideline recommends starting the infusion **within 60 minutes before the skin incision**, extended to **within 120 minutes** for vancomycin and fluoroquinolones because they require longer infusions.
- WHO (2016) recommends administration **within 120 minutes before incision**, taking the half-life of the agent into account. Dosing very close to incision is not harmful provided the drug has been infused before the skin is cut, but a dose after incision is too late.
- Classen and colleagues (NEJM 1992) studied nearly 3,000 patients and found the lowest SSI rate when antibiotic was given in the two hours before incision. Rates were several times higher both when it was given early (2–24 hours before incision) and when it was given after incision, and in the postoperative group the risk rose with each hour of delay.
- Where a **tourniquet** is used, the dose must be fully infused before inflation, so that the drug is in the limb tissues.
- At **caesarean section**, prophylaxis should be given before skin incision rather than after cord clamping: meta-analyses show fewer maternal infections with no demonstrated harm to the neonate.

In practice, the anaesthetist is best placed to give the drug at induction, and the WHO Surgical Safety Checklist "time out" asks whether antibiotic prophylaxis has been given within the last 60 minutes. That question is only useful if someone actually answers it and acts.`,
        },
        {
          title: 'Adult doses and redosing intervals',
          content: `The following are the standard adult intravenous doses and redosing intervals in the ASHP/IDSA/SIS/SHEA guideline (2013). Local guidelines may differ slightly.

| Agent | Adult IV dose | Approximate half-life (normal renal function) | Redose interval during surgery |
|---|---|---|---|
| Cefazolin | 2 g (3 g if weight 120 kg or more) | 1.2–2.2 h | Every 4 h |
| Cefuroxime | 1.5 g | 1–2 h | Every 4 h |
| Cefoxitin | 2 g | 0.7–1.1 h | Every 2 h |
| Ceftriaxone | 2 g | 5.4–10.9 h | Not needed |
| Ampicillin–sulbactam | 3 g | 0.8–1.3 h | Every 2 h |
| Metronidazole | 500 mg | 6–8 h | Not needed |
| Clindamycin | 900 mg | 2–4 h | Every 6 h |
| Vancomycin | 15 mg/kg | 4–8 h | Not needed |
| Gentamicin | 5 mg/kg single dose (dosing weight) | 2–3 h | Not needed |
| Ertapenem | 1 g | 3–5 h | Not needed |
| Aztreonam | 2 g | 1.3–2.4 h | Every 4 h |

UK guidance commonly uses co-amoxiclav 1.2 g IV as a single dose. Gentamicin for prophylaxis is given once and calculated on actual body weight unless the patient is obese, when an adjusted dosing weight is used.`,
        },
        {
          title: 'Intraoperative redosing',
          content: `A further dose is needed when:

1. The operation continues beyond about two half-lives of the drug, measured from the first dose (not from the incision). For cefazolin the practical interval is four hours.
2. Blood loss exceeds about 1,500 mL in an adult, because drug is lost with the shed blood and diluted by replacement fluids.
3. Conditions shorten the half-life, such as extensive burns or massive fluid resuscitation.

Redosing intervals are lengthened, or redosing omitted, in renal impairment for renally excreted drugs. Forgetting to redose in long operations (free flap reconstruction, major cancer resections, complex trauma) is one of the commonest prophylaxis errors in practice; a timer set by the anaesthetist or circulating nurse solves it.`,
        },
        {
          title: 'Duration after surgery',
          content: `The evidence here is strong and consistent:

- WHO (2016) makes a **strong recommendation against prolonging prophylaxis after completion of the operation**, on the basis of a meta-analysis of randomised trials showing no reduction in SSI with prolonged administration.
- The CDC (2017) guideline recommends that, for clean and clean-contaminated procedures, **no additional prophylactic doses be given after the incision is closed**, even when a drain is present.
- The ASHP/IDSA/SIS/SHEA guideline (2013) recommends a duration of **less than 24 hours** for most procedures, accepting up to 48 hours after cardiac surgery on weaker evidence.
- NICE and SIGN recommend a single dose for most procedures, with further doses only when the operation is long or the guideline for that procedure specifies.

Guidelines therefore differ only between "stop at closure" and "stop within 24 hours"; none supports the three-, five- or seven-day courses still seen in many wards. Drains, urinary catheters, central lines, tracheostomy tubes and open wounds are **not** indications to continue prophylaxis; prolonged prophylaxis in their presence selects resistant organisms that then colonise the device. A patient who has an established infection at operation (class IV wound) needs a defined therapeutic course, which is a separate decision documented as such.`,
        },
        {
          title: 'Route of administration',
          content: `Intravenous administration is the standard because it produces reliable, predictable concentrations at the right time. Intramuscular injection gives slower, less predictable levels and is a poor substitute. Oral antibiotics before surgery cannot be timed accurately and are not used for systemic prophylaxis of major surgery, with the specific exception of oral antibiotics added to bowel preparation before elective colorectal resection. Intracameral cefuroxime in cataract surgery and antibiotic-loaded bone cement in arthroplasty are specialised local routes with their own evidence.`,
        },
      ],
    },
    {
      title: 'Procedure-Specific Recommendations',
      content: `The following summarises commonly accepted regimens. Where guidelines differ, both positions are given; your hospital's antibiogram and formulary should determine the local policy.`,
      subsections: [
        {
          title: 'General and gastrointestinal surgery',
          content: `| Procedure | Recommended prophylaxis | Notes |
|---|---|---|
| Clean surgery without implant (lumpectomy, thyroidectomy, lymph node excision) | Usually none | Consider in high-risk patients; breast cancer surgery has trial evidence of modest benefit |
| Hernia repair with mesh | Cefazolin, single dose | Guidelines differ for low-risk patients |
| Gastroduodenal surgery entering the lumen | Cefazolin | Higher risk with obstruction, bleeding, malignancy, acid suppression, morbid obesity |
| Open or high-risk laparoscopic biliary surgery | Cefazolin; ceftriaxone, cefoxitin or ampicillin–sulbactam are alternatives | None for low-risk elective laparoscopic cholecystectomy in ASHP guidance |
| Appendicectomy, uncomplicated | Cefazolin plus metronidazole, or cefoxitin | Perforated or gangrenous appendix requires a therapeutic course |
| Small bowel surgery, obstructed | Cefazolin plus metronidazole | Unobstructed proximal small bowel: cefazolin alone |
| Colorectal surgery | Cefazolin or cefuroxime plus metronidazole; cefoxitin; co-amoxiclav; ertapenem | Add oral antibiotic bowel preparation where possible |
| Splenectomy | Cefazolin | Vaccination against encapsulated organisms is a separate issue |`,
        },
        {
          title: 'Colorectal surgery and oral antibiotics',
          content: `Colorectal surgery carries some of the highest SSI rates of any elective operation. Combining intravenous prophylaxis covering aerobes and anaerobes with **oral non-absorbable or poorly absorbed antibiotics** taken the day before surgery (for example neomycin with metronidazole, or neomycin with erythromycin) reduces SSI compared with intravenous prophylaxis alone. WHO (2016) conditionally recommends preoperative oral antibiotics combined with mechanical bowel preparation for adult elective colorectal surgery, and recommends that mechanical bowel preparation **alone**, without oral antibiotics, should not be used.

Practical points for our setting: the oral regimen must be given at specified times the day before (commonly three doses during the afternoon and evening), so the ward team must own the protocol. Oral antibiotics are not a substitute for the intravenous dose at induction.`,
        },
        {
          title: 'Obstetrics and gynaecology',
          content: `- **Caesarean section**: cefazolin 2 g IV (3 g if 120 kg or more) before skin incision for all caesarean sections, elective and emergency. The C/SOAP trial (Tita and colleagues, NEJM 2016) showed that adding a single dose of azithromycin 500 mg IV to standard prophylaxis in women undergoing non-elective caesarean during labour or after membrane rupture reduced a composite of endometritis, wound infection and other infections; many guidelines now recommend this adjunct where azithromycin is available.
- **Abdominal or vaginal hysterectomy**: cefazolin; metronidazole is added in some guidelines; cefoxitin or ampicillin–sulbactam are alternatives.
- **Surgical termination of pregnancy and evacuation for incomplete miscarriage**: prophylaxis (for example doxycycline or metronidazole) reduces post-procedure infection in surgical abortion; local guidance on evacuation for miscarriage varies.
- **Pregnancy as a patient factor**: penicillins, cephalosporins, metronidazole, clindamycin and azithromycin are considered compatible with pregnancy for single-dose prophylaxis; avoid tetracyclines and, where alternatives exist, aminoglycosides and fluoroquinolones.`,
        },
        {
          title: 'Orthopaedics and open fractures',
          content: `- **Arthroplasty and closed fracture fixation**: cefazolin, with vancomycin added (not substituted) for known MRSA colonisation. Antibiotic-loaded cement is an additional measure in arthroplasty.
- **Open fractures**: antibiotics are started as soon as possible after injury (BOAST sets a standard of within one hour of injury), because delay is associated with higher infection rates. Antibiotics here are pre-emptive, not prophylactic, since contamination has already occurred.

The Gustilo–Anderson classification is assigned finally at debridement, not in the emergency department, because the true extent of soft-tissue damage is only then visible.

| Type | Wound and soft tissue | Typical features |
|---|---|---|
| I | Wound under 1 cm, clean | Low-energy, simple fracture pattern |
| II | Wound 1–10 cm, moderate soft-tissue damage | No extensive stripping or flaps |
| IIIA | Usually over 10 cm or high energy, extensive damage | Adequate soft tissue to cover bone |
| IIIB | Extensive loss with periosteal stripping and bone exposure | Needs a flap for cover |
| IIIC | Any open fracture with arterial injury | Arterial repair needed to save the limb |

| Gustilo–Anderson type | Usual regimen | Usual duration |
|---|---|---|
| I and II | Cefazolin (Gram-positive cover) | Until 24 h after wound closure |
| III (A, B, C) | Cefazolin plus Gram-negative cover (for example gentamicin); some guidelines use ceftriaxone | Up to 72 h after injury or until no more than 24 h after soft-tissue cover, whichever is sooner |
| Farmyard or faecal contamination | Add penicillin or metronidazole for clostridial and anaerobic cover | As above |

Recommendations differ between the Eastern Association for the Surgery of Trauma (EAST), British Orthopaedic Association and Plastic Surgery joint standards (BOAST) and other bodies, particularly over the agent for type III fractures; the shared principles are early administration, early thorough debridement and early soft-tissue cover. BOAST, for example, uses co-amoxiclav (or cefuroxime) from the emergency department, adds gentamicin at debridement, and continues until definitive soft-tissue closure or for a maximum of 72 hours. Tetanus prophylaxis is always assessed: tetanus toxoid for any patient not fully immunised, plus human tetanus immunoglobulin for tetanus-prone wounds in those with incomplete or unknown immunisation. Antibiotics never replace debridement.`,
        },
        {
          title: 'Plastic, hand and burns surgery',
          content: `- **Clean skin surgery** (excision of lesions, local flaps, skin grafts on clean beds): prophylaxis is generally not indicated.
- **Breast implants, tissue expanders, prosthetic reconstruction and major flaps**: cefazolin before incision. Long free-flap operations need redosing every four hours of cefazolin.
- **Clean-contaminated head and neck reconstruction** (oral cavity, pharynx): cefazolin plus metronidazole, or co-amoxiclav, or clindamycin; continue for no more than 24 hours.
- **Hand surgery**: clean, short, implant-free hand operations do not need prophylaxis; open hand injuries and bites are pre-emptive situations.
- **Bites** (human, dog, cat): co-amoxiclav is the usual agent because of Pasteurella, Eikenella and anaerobes; give a short course for high-risk bites (hand, deep puncture, crush, immunosuppression).
- **Burns**: systemic antibiotic prophylaxis is not recommended for routine burn care, because it does not prevent burn wound infection and selects resistant organisms. A single perioperative dose may be given around excision and grafting of large burns, where bacteraemia is common, according to unit policy.`,
        },
        {
          title: 'Urology, head and neck, vascular, cardiothoracic',
          content: `- **Urology**: obtain urine culture before any procedure that breaches the urinary tract mucosa; treat bacteriuria before elective surgery. For transurethral resection of the prostate and bladder tumours, prophylaxis reduces bacteriuria and sepsis; transrectal prostate biopsy carries a significant risk of sepsis, and the transperineal route is now preferred in many guidelines because it reduces infection.
- **Head and neck**: clean operations (thyroid, parotid) need no prophylaxis; clean-contaminated operations entering the upper aerodigestive tract need cover for oral flora including anaerobes.
- **Vascular**: cefazolin for procedures involving prosthetic grafts or groin incisions, and for lower limb amputation (with anaerobic cover added for ischaemic or infected limbs).
- **Cardiac and thoracic**: cefazolin or cefuroxime; cardiac surgery is the one setting where some guidelines accept up to 48 hours.
- **Neurosurgery**: cefazolin for craniotomy, spinal surgery and shunt insertion.`,
        },
      ],
    },
    {
      title: 'Special Patient Groups',
      content: `Correct prophylaxis must be adapted to the individual patient. The adjustments below are among the commonest examination and clinical questions.`,
      subsections: [
        {
          title: 'Penicillin and beta-lactam allergy',
          content: `Around one in ten patients carries a penicillin allergy label, but on formal testing most of these patients are not truly allergic. A false label is harmful: it leads to substitution of vancomycin or clindamycin, which are less effective against S. aureus, and is associated with higher SSI and C. difficile rates.

Take a structured allergy history: what drug, what reaction, how long ago, and whether the patient has since tolerated a beta-lactam.

| History | Risk | Prophylaxis approach |
|---|---|---|
| Intolerance only (nausea, diarrhoea) or family history | Not allergy | Use standard agent |
| Remote mild rash, not urticarial | Low | Cefazolin is generally safe |
| Immediate reaction (urticaria, angioedema, bronchospasm, anaphylaxis) | High | Avoid penicillins; cefazolin is accepted by many current guidelines because its side chain differs from penicillins, but follow local policy; otherwise clindamycin or vancomycin |
| Severe delayed reaction (Stevens–Johnson syndrome, toxic epidermal necrolysis, DRESS) | Contraindication to the class | Avoid all beta-lactams; use non-beta-lactam agents |

Cross-reactivity between penicillins and cephalosporins is determined mainly by similarity of the R1 side chain, not the shared beta-lactam ring, and is low for most cephalosporins; cefazolin shares its side chain with no other marketed beta-lactam. Where Gram-negative cover is needed in a patient avoiding beta-lactams, add gentamicin (or aztreonam, which does not cross-react except with ceftazidime, which shares its side chain). For anaerobic cover add metronidazole.`,
        },
        {
          title: 'MRSA colonisation',
          content: `- Screen high-risk patients before implant surgery (cardiac, arthroplasty) where MRSA is prevalent.
- In colonised patients, **add** vancomycin (15 mg/kg IV, infusion started 60–120 minutes before incision) to the standard cefazolin; do not substitute vancomycin alone, because it is inferior against methicillin-sensitive S. aureus and has no Gram-negative activity.
- Decolonisation of nasal S. aureus carriers with nasal mupirocin 2% ointment and chlorhexidine body washes before cardiothoracic and orthopaedic surgery reduced S. aureus infections in a randomised trial (Bode and colleagues, NEJM 2010); WHO recommends it for known carriers undergoing these operations.
- Give vancomycin by slow infusion (not faster than about 1 g per hour) to avoid the infusion reaction once called "red man syndrome", which is a histamine-release reaction and not a true allergy.`,
        },
        {
          title: 'Obesity and renal impairment',
          content: `- **Obesity**: larger volume of distribution and poorer adipose perfusion lower tissue concentrations. The ASHP guideline uses cefazolin 2 g for adults and 3 g for patients weighing 120 kg or more. Pharmacokinetic studies disagree on whether 3 g adds benefit over 2 g, but current guidance does not support the old 1 g dose in an obese adult. Weight-based drugs (vancomycin, gentamicin) are dosed on actual or adjusted body weight according to local policy.
- **Renal impairment**: a single preoperative dose is given at the full standard dose regardless of renal function, because loading depends on volume of distribution, not clearance. What changes is the redosing interval for renally cleared agents (cefazolin, vancomycin, gentamicin), which is lengthened or omitted. Avoid repeated gentamicin doses in patients with acute kidney injury.`,
        },
        {
          title: 'Children',
          content: `Paediatric doses are weight-based and should not exceed the adult dose. Standard intravenous doses from the ASHP guideline include:

| Agent | Paediatric IV dose |
|---|---|
| Cefazolin | 30 mg/kg |
| Cefuroxime | 50 mg/kg |
| Cefoxitin | 40 mg/kg |
| Metronidazole | 15 mg/kg |
| Clindamycin | 10 mg/kg |
| Vancomycin | 15 mg/kg |
| Gentamicin | 2.5 mg/kg |

Neonates have immature renal clearance and different volumes of distribution, so neonatal doses and intervals follow neonatal formularies. Indications in children mirror those in adults: clean paediatric operations such as herniotomy and orchidopexy do not need prophylaxis; clean-contaminated and implant operations do. Children with ventriculoperitoneal shunts and those with congenital heart disease undergoing specified procedures have specific protocols.`,
        },
        {
          title: 'Elderly, diabetic and immunocompromised patients',
          content: `- **Elderly**: higher baseline SSI risk, more colonisation of the biliary and urinary tracts, more frequent renal impairment and greater susceptibility to C. difficile. Indications are therefore broader, but duration discipline matters even more.
- **Diabetes**: perioperative hyperglycaemia independently raises SSI risk. WHO and CDC recommend perioperative glucose control (the CDC suggests below about 11.1 mmol/L, that is 200 mg/dL), in diabetic and non-diabetic patients alike. Antibiotics do not compensate for uncontrolled glucose.
- **HIV and immunosuppression**: patients with well-controlled HIV on antiretroviral therapy receive the same prophylaxis as others; those with advanced disease, neutropenia or high-dose steroids may justify prophylaxis for clean operations on surgical judgement. Prolonging the course is not supported.
- **Sickle cell disease**: patients are functionally asplenic, and children (and some adults, by local policy) take long-term oral penicillin prophylaxis against pneumococcal infection. That oral prophylaxis is continued, but it does not replace standard surgical prophylaxis, which is still given at induction for indicated operations. Perioperative hydration, oxygenation, warmth and transfusion planning matter more than antibiotic choice in preventing complications in these patients.`,
        },
        {
          title: 'Endocarditis and prosthetic joints',
          content: `Prophylaxis against infective endocarditis is a separate question from SSI prophylaxis. Current guidance (American Heart Association 2007 and later; European Society of Cardiology) restricts endocarditis prophylaxis to the highest-risk patients (prosthetic valves, previous endocarditis, certain congenital heart disease) undergoing dental procedures that manipulate the gingiva; NICE in the UK does not recommend routine prophylaxis. Gastrointestinal and genitourinary procedures do not require endocarditis prophylaxis in itself, although the usual SSI prophylaxis for the operation is given. Similarly, routine antibiotic cover for dental work in patients with prosthetic joints is not recommended by most current guidance.`,
        },
      ],
    },
    {
      title: 'Harms of Antibiotic Prophylaxis',
      content: `Every dose of antibiotic has a cost. In appropriate prophylaxis the cost is small and the benefit large; in unnecessary or prolonged prophylaxis the patient bears the harm without benefit.`,
      subsections: [
        {
          title: 'Adverse drug reactions',
          content: `- **Anaphylaxis** to beta-lactams is rare but occurs most often at induction, when it is confused with anaesthetic drug reactions; give the antibiotic where it can be observed and have adrenaline ready.
- **Nephrotoxicity and ototoxicity** from aminoglycosides and vancomycin rise with repeated doses; single-dose gentamicin prophylaxis carries little risk.
- **Vancomycin infusion reaction** with rapid infusion.
- **Drug interactions**: metronidazole with warfarin and alcohol; macrolides and QT prolongation.`,
        },
        {
          title: 'Clostridioides difficile infection',
          content: `Even a single dose of prophylaxis increases the risk of C. difficile infection slightly; the risk rises with longer courses and with clindamycin, cephalosporins (especially third generation), fluoroquinolones and co-amoxiclav. Elderly patients, those on proton pump inhibitors and those in hospitals with high C. difficile prevalence are most vulnerable. Postoperative diarrhoea with fever and leucocytosis in a surgical patient who received antibiotics should prompt stool testing, stopping unnecessary antibiotics, and treatment with oral vancomycin or fidaxomicin according to guidelines.`,
        },
        {
          title: 'Antimicrobial resistance',
          content: `Prolonged prophylaxis eradicates susceptible commensals and allows resistant organisms (MRSA, ESBL-producing and carbapenem-resistant Enterobacterales, Acinetobacter) to colonise the patient, then the ward. When an SSI does occur after prolonged prophylaxis, it is more likely to be caused by a resistant organism. WHO and the Nigerian National Action Plan on AMR both identify unnecessary surgical prophylaxis as a target. Each surgeon contributes to the resistance pattern of their own unit, and that pattern determines which antibiotics will still work for the next patient with peritonitis.`,
        },
        {
          title: 'Cost and false reassurance',
          content: `Prolonged courses cost the family money for drugs, cannulae and nursing time, and may keep patients in hospital longer for intravenous therapy. Perhaps more harmful is false reassurance: a team that relies on antibiotics may neglect asepsis, technique and glucose control, which are the measures that truly prevent infection.`,
        },
      ],
    },
    {
      title: 'Prophylaxis Within the SSI Prevention Bundle',
      content: `Antibiotics are one element of a bundle. WHO (2016, updated 2018) and CDC (2017) guidelines set out evidence-based measures across the preoperative, intraoperative and postoperative periods. The WHO Surgical Safety Checklist, shown in a multinational study including low-income sites (Haynes and colleagues, NEJM 2009) to be associated with reduced complications and mortality, includes the prophylaxis check at time-out.`,
      subsections: [
        {
          title: 'Preoperative measures',
          content: `- Bathe or shower the patient before surgery (plain or antimicrobial soap)
- Do not remove hair unless necessary; if needed, use clippers, never a razor
- Decolonise known nasal S. aureus carriers before cardiothoracic and orthopaedic surgery
- Screen for and treat remote infections (urinary tract, skin) before elective implant surgery
- Optimise nutrition, stop smoking where time permits, control blood glucose
- Oral antibiotics with mechanical bowel preparation for elective colorectal surgery
- Surgical hand preparation with an antimicrobial soap or alcohol-based hand rub`,
        },
        {
          title: 'Intraoperative measures',
          content: `- Skin preparation with an **alcohol-based chlorhexidine** solution; in a randomised trial (Darouiche and colleagues, NEJM 2010), chlorhexidine–alcohol was superior to povidone–iodine for clean-contaminated surgery
- Correctly timed and dosed intravenous prophylaxis, with redosing for long operations
- Maintain normothermia
- Goal-directed fluid management and adequate oxygenation; WHO recommends 80% inspired oxygen intraoperatively and for 2–6 hours postoperatively in intubated adults, although this recommendation has been debated and not all guidelines adopt it
- Wound protectors in abdominal surgery and triclosan-coated sutures are conditionally recommended by WHO
- Good technique: gentle handling, haemostasis, elimination of dead space, minimal diathermy damage, minimal theatre traffic`,
        },
        {
          title: 'Postoperative measures',
          content: `- Stop prophylaxis at closure or within 24 hours
- Keep the dressing intact for the first 24–48 hours unless soaked; use aseptic technique for dressing changes
- Remove drains as soon as clinically appropriate; prolonged antibiotics are not a reason to keep them, nor are drains a reason to prolong antibiotics
- Negative pressure wound therapy over closed high-risk incisions is conditionally recommended by WHO
- Conduct post-discharge surveillance to measure the true SSI rate`,
        },
        {
          title: 'Recognising and investigating SSI',
          content: `Prophylaxis is judged by the SSI rate, so residents must diagnose SSI accurately and treat it correctly when it occurs despite good prophylaxis.

- **Timing**: most incisional SSIs declare themselves between the fourth and tenth postoperative days, often after discharge. Fever in the first 48 hours is rarely due to wound infection, except for the uncommon early invasive infections (group A streptococcal or clostridial), which cause pain out of proportion, rapidly spreading erythema, bullae, crepitus or systemic toxicity and need urgent surgical review.
- **Clinical features**: pain, swelling, erythema spreading from the incision, warmth, induration, serous or purulent discharge, wound gaping, and fever. Deep and organ/space infections may show few skin signs but cause persistent fever, ileus, tachycardia, rising inflammatory markers or a palpable collection.
- **Investigations**: swab or, better, aspirate pus for Gram stain, culture and sensitivity before starting antibiotics; full blood count and C-reactive protein (a CRP that keeps rising after the third or fourth postoperative day suggests infection or leak); blood cultures if systemically unwell; blood glucose; and ultrasound or contrast-enhanced CT when a deep collection or anastomotic leak is suspected. A positive wound swab without clinical signs indicates colonisation and is not an indication for antibiotics.
- **Scoring for audit**: the ASEPSIS score and the Southampton wound grading system give reproducible definitions for research and audit alongside the CDC criteria.

| Type of SSI | First-line management | Role of antibiotics |
|---|---|---|
| Superficial, localised | Open the wound, drain pus, dressings | Usually not needed |
| Superficial with spreading cellulitis or systemic signs | Drainage plus antibiotics | Empirical, then guided by culture |
| Deep incisional or organ/space | Drainage (percutaneous or operative), source control | Therapeutic course tied to source control |
| Infected implant | Specialist decision: debridement with implant retention, or removal | Prolonged targeted therapy, often 6 weeks or more |

The cardinal principle is that **pus is drained**; antibiotics are an adjunct to drainage, not a substitute for it. Every SSI should be recorded and fed back into the unit's audit.`,
        },
      ],
    },
    {
      title: 'Clinical Scenarios and Management Algorithm',
      content: `The following algorithm can be used at booking and again at the theatre time-out.

1. Classify the wound (I to IV) and note the planned implant, if any.
2. Is the wound class IV, or is established infection present? If yes, plan a therapeutic course and document the expected duration; the induction dose is the first dose of treatment.
3. If not, is prophylaxis indicated (class II or III, implant, high-risk patient or high consequence)? If no, give none and document the decision.
4. Choose the agent by operative site and local antibiogram; check allergy history and MRSA status.
5. Calculate the dose by weight; adjust redosing for renal function.
6. Give the dose intravenously within 60 minutes before incision (120 minutes for vancomycin or fluoroquinolones), and before tourniquet inflation.
7. Redose every two half-lives or after blood loss above 1,500 mL.
8. Stop at wound closure or within 24 hours; if the operation reveals unexpected contamination or infection, reclassify and document a treatment plan instead.`,
      subsections: [
        {
          title: 'Worked example: elective colectomy',
          content: `A 62-year-old man is listed for elective right hemicolectomy for caecal carcinoma. He weighs 78 kg, has normal renal function and no allergies. The wound is clean-contaminated. The day before surgery he takes oral neomycin and metronidazole on the ward protocol. At induction he receives cefuroxime 1.5 g IV with metronidazole 500 mg IV (or cefazolin 2 g with metronidazole). The operation lasts five hours, so cefuroxime is redosed at four hours; metronidazole does not need redosing. No antibiotics are prescribed after closure. On the fifth postoperative day he develops fever and a tender, discharging wound: this is an SSI and is treated by opening the wound and draining it, with antibiotics only if there is spreading cellulitis or systemic sepsis, guided by culture.`,
        },
        {
          title: 'Worked example: emergency laparotomy',
          content: `A 24-year-old woman presents with generalised peritonitis on the background of a two-week febrile illness, and laparotomy shows a perforated terminal ileum from typhoid with faecal contamination. This is a class IV wound. The antibiotics given at induction (for example ceftriaxone plus metronidazole, or another regimen adapted to local Salmonella Typhi susceptibility) are the start of a therapeutic course, not prophylaxis, and continue after surgery for a defined period guided by source control, clinical response and the treatment needs of enteric fever itself. Calling these "prophylactic antibiotics" in the notes is a classification error that confuses later prescribers.`,
        },
        {
          title: 'Worked example: penicillin-allergic mesh repair',
          content: `A 50-year-old man listed for open mesh repair of an inguinal hernia reports a "penicillin allergy". On questioning, he developed a widespread itchy rash with lip swelling within an hour of an amoxicillin injection ten years ago. This is a history of immediate-type reaction. Many current guidelines accept cefazolin because of its unique side chain, given with monitoring; if local policy forbids beta-lactams, clindamycin 900 mg IV or vancomycin 15 mg/kg IV is an alternative. He should be referred for formal allergy assessment later so that his label is clarified for the rest of his life.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `The principles of prophylaxis are cheap: the correct drug costs very little, a single dose costs less than a five-day course, and timing costs nothing. Resource limitation is therefore not an excuse for poor prophylaxis, but it does create practical obstacles that must be solved deliberately.`,
      subsections: [
        {
          title: 'Common obstacles in Nigerian hospitals',
          content: `- **Drug supply**: cefazolin may not be stocked; the pharmacy may hold only ceftriaxone, ampicillin–cloxacillin combinations or amoxicillin–clavulanate. Ampicillin–cloxacillin combinations are poorly suited to prophylaxis because their short half-life and spectrum are inadequate for many operations without frequent redosing.
- **Patient-procured drugs**: patients are often asked to buy antibiotics before surgery, and the drug may not be on the ward when the patient is sent to theatre, so the dose is given late or not at all. A theatre stock of prophylactic agents, recharged to the patient's bill, solves this.
- **Habit and fear of litigation**: long postoperative courses are prescribed "to be safe", sometimes at patient request. Clear unit policy protects the individual surgeon.
- **Lack of microbiology**: without local antibiograms, empirical choices are guesswork; even a simple annual summary of wound culture results from the hospital laboratory is valuable.
- **Weak surveillance**: SSIs that present after discharge are missed, so units believe their rates are low.`,
        },
        {
          title: 'Building a unit prophylaxis policy',
          content: `1. Form a small group of surgeons, anaesthetists, pharmacists, microbiologists and theatre nurses.
2. Adapt an international guideline (WHO, ASHP, SIGN) to the local formulary, listing one first-line and one allergy alternative for each operation.
3. Place the policy in theatre as a one-page table and in the prescribing system.
4. Assign responsibility for the dose to the anaesthetist at induction and record the time on the anaesthetic chart.
5. Make "stop at closure" the default, with any continuation requiring a written indication (treatment of a named infection).
6. Audit timing, choice, dose and duration twice a year and feed back results to the department.`,
        },
        {
          title: 'Auditing prophylaxis',
          content: `A prophylaxis audit is an ideal resident project and a good example of the audit cycle for the WACS and NPMCN dissertation and logbook requirements.

| Standard | Target | What to record |
|---|---|---|
| Indication documented | 100% of cases | Wound class, implant, risk factors |
| Agent concordant with policy | At least 90% | Drug name |
| Correct dose for weight | At least 90% | Dose and weight |
| Given within 60 minutes before incision | At least 90% | Time of dose and time of incision |
| Redosed when operation is long | At least 90% | Duration and redose times |
| Stopped within 24 hours | At least 90% | Time of last dose |

The targets above are examples of locally agreed standards, not universal figures. After the first audit, implement changes (theatre stock, checklist emphasis, teaching), then re-audit to close the loop.`,
        },
        {
          title: 'Stewardship and the AWaRe classification',
          content: `The WHO AWaRe classification groups antibiotics into Access (narrow-spectrum, first-line agents such as cefazolin, metronidazole, gentamicin, clindamycin and co-amoxiclav), Watch (broader agents with higher resistance potential such as cefuroxime, cefoxitin, ceftriaxone, ciprofloxacin, vancomycin and the carbapenems) and Reserve (last-resort agents such as colistin). Note that cefuroxime, although a sensible substitute when cefazolin is unavailable, is a Watch agent. Surgical prophylaxis should use Access agents whenever possible, and the WHO AWaRe antibiotic book names cefazolin as the first choice for most operations. A unit that moves its prophylaxis from ceftriaxone to cefazolin (with metronidazole when bowel is opened), and from five days to a single dose, makes one of the largest single contributions a surgical department can make to hospital stewardship.`,
        },
      ],
    },
    {
      title: 'Prognosis, Controversies and Future Directions',
      content: `Correctly applied prophylaxis reduces SSI substantially in clean-contaminated and implant surgery, but it cannot reduce SSI to zero. The residual infection rate depends on patient factors, technique and the environment. Several questions remain debated, and examiners like candidates who can discuss them with balance.`,
      subsections: [
        {
          title: 'Areas of debate',
          content: `- **Prophylaxis in low-risk clean surgery** (mesh hernia repair, breast surgery, laparoscopic cholecystectomy): benefit depends on the baseline rate, so the answer differs between a high-income unit and a Nigerian district hospital.
- **Duration in cardiac and open fracture surgery**: evidence for anything beyond 24 hours is weak, but practice varies.
- **High inspired oxygen**: WHO recommends 80% inspired oxygen; later analyses questioned the benefit and raised concern about harm in some groups.
- **Oral antibiotic bowel preparation without mechanical preparation**: trials and observational data are evolving.
- **Weight-based dosing thresholds**: the 120 kg threshold for cefazolin comes from pharmacokinetic studies rather than outcome trials.
- **Cefazolin in severe penicillin allergy**: practice is moving towards using cefazolin in most patients with a penicillin allergy label, but local allergy policies differ.`,
        },
        {
          title: 'What the evidence does not support',
          content: `- Courses of more than 24 hours for routine prophylaxis
- Continuing antibiotics because of a drain or catheter
- Starting prophylaxis after the incision or in recovery
- Routine vancomycin, carbapenems or third-generation cephalosporins for clean surgery
- Mechanical bowel preparation without oral antibiotics as a means of reducing SSI
- Antibiotic wound irrigation or routine topical antibiotics on surgical wounds

Knowing what not to do is as important as knowing what to do, and in many units it is the greater source of improvement.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Prophylaxis is antibiotic given before contamination to a patient without infection; established infection at operation needs a therapeutic course, which is a different decision.',
    'The "decisive period" (Burke, 1961) means the drug must be in the tissues before incision and while the wound is open.',
    'Give the first dose intravenously within 60 minutes before incision (120 minutes for vancomycin and fluoroquinolones); WHO allows up to 120 minutes for all agents.',
    'Cefazolin 2 g IV (3 g if weight 120 kg or more) is the reference agent for most clean and clean-contaminated operations; cefuroxime is an acceptable substitute.',
    'Add anaerobic cover (metronidazole) when the distal ileum, appendix, colon or rectum is opened, or use cefoxitin or co-amoxiclav.',
    'Redose when the operation exceeds two half-lives of the drug (every 4 h for cefazolin, every 2 h for cefoxitin) or blood loss exceeds about 1,500 mL.',
    'Stop at wound closure or within 24 hours; drains and catheters are not indications to continue.',
    'Clean operations without implants in low-risk patients generally do not need prophylaxis; implants and catastrophic consequences justify it even in clean wounds.',
    'Most penicillin allergy labels are wrong; cefazolin has a unique side chain and is accepted by many guidelines except after severe delayed reactions.',
    'In MRSA carriers, vancomycin is added to cefazolin, not substituted for it, and is infused slowly before incision.',
    'For elective colorectal surgery, oral antibiotics with mechanical bowel preparation plus IV prophylaxis reduce SSI; mechanical preparation alone does not.',
    'Prolonged prophylaxis increases C. difficile infection, toxicity, cost and antimicrobial resistance without reducing SSI.',
  ],

  examTips: [
    'When asked to "discuss antibiotic prophylaxis", structure your answer around whether, what, when, how much and how long, and begin with a clear definition distinguishing prophylaxis from treatment.',
    'Always quote the experimental basis of timing (Burke 1961) and the clinical confirmation (Classen 1992); examiners reward candidates who can explain why, not just what.',
    'Know the four CDC wound classes with an example of each and the three components of the NNIS risk index.',
    'In a viva on a perforated viscus, say clearly that the antibiotics are therapeutic, not prophylactic, and give a defined duration linked to source control.',
    'Name your guidelines (WHO 2016, CDC 2017, ASHP 2013, SIGN 104) and acknowledge where they differ, especially on duration and timing windows.',
    'For open fractures, link antibiotic choice to the Gustilo–Anderson type and stress that antibiotics are started early and never replace debridement.',
    'Offer an audit of prophylaxis as your example of the audit cycle; it is concrete, local and easy to defend.',
  ],

  clinicalPearls: [
    'The anaesthetist at induction is the most reliable person to give the dose on time; make it their task and record the time on the anaesthetic chart.',
    'If the tourniquet goes up before the antibiotic has run in, the limb is unprotected; infuse first, then inflate.',
    'A five-hour free flap needs a second dose of cefazolin; set a timer at the time-out.',
    'Ask "what happened?" about every penicillin allergy: vomiting is not allergy, and a correct history often allows cefazolin.',
    'Antibiotics given in the recovery room for a clean-contaminated operation are both late and useless as prophylaxis.',
    'When contamination turns out worse than expected, reclassify the wound in the operation note and write a treatment plan with a stop date.',
    'In renal failure, give the full first dose; it is the repeat doses that need adjustment.',
    'A drain left "on antibiotic cover" for five days becomes a conduit for resistant organisms, not a protected tube.',
  ],

  commonMistakes: [
    'Continuing "prophylactic" antibiotics for three to seven days after surgery, often switching to oral agents at discharge, which increases resistance without reducing SSI.',
    'Giving the first dose too early on the ward, or too late after incision or in recovery, outside the decisive period.',
    'Using ceftriaxone as the routine prophylactic agent for all operations instead of cefazolin or cefuroxime with metronidazole where needed.',
    'Using cefazolin alone for colorectal surgery or appendicectomy, omitting anaerobic cover.',
    'Failing to redose during long operations or after major blood loss.',
    'Substituting vancomycin for cefazolin in MRSA carriers instead of adding it, leaving methicillin-sensitive S. aureus and Gram-negative organisms poorly covered.',
    'Accepting every penicillin allergy label without a history, and so using inferior second-line agents.',
    'Labelling treatment of established infection (perforated viscus, abscess) as prophylaxis, so that it is either stopped too soon or continued without a plan.',
    'Underdosing obese patients with a standard 1 g cefazolin dose.',
  ],

  references: [
    'World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.',
    'Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention Guideline for the Prevention of Surgical Site Infection, 2017. JAMA Surg. 2017;152(8):784–791.',
    'Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.',
    'Scottish Intercollegiate Guidelines Network. SIGN 104: Antibiotic prophylaxis in surgery. Edinburgh: SIGN; 2008, updated 2014.',
    'National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment (NG125). London: NICE; 2019.',
    'Burke JF. The effective period of preventive antibiotic action in experimental incisions and dermal lesions. Surgery. 1961;50:161–168.',
    'Classen DC, Evans RS, Pestotnik SL, et al. The timing of prophylactic administration of antibiotics and the risk of surgical-wound infection. N Engl J Med. 1992;326(5):281–286.',
    'Allegranzi B, Bagheri Nejad S, Combescure C, et al. Burden of endemic health-care-associated infection in developing countries: systematic review and meta-analysis. Lancet. 2011;377(9761):228–241.',
    'GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.',
    'Darouiche RO, Wall MJ Jr, Itani KM, et al. Chlorhexidine–alcohol versus povidone–iodine for surgical-site antisepsis. N Engl J Med. 2010;362(1):18–26.',
    'Tita AT, Szychowski JM, Boggess K, et al. Adjunctive azithromycin prophylaxis for cesarean delivery. N Engl J Med. 2016;375(13):1231–1241.',
    'Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.',
    'Bode LG, Kluytmans JA, Wertheim HF, et al. Preventing surgical-site infections in nasal carriers of Staphylococcus aureus. N Engl J Med. 2010;362(1):9–17.',
    'Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.',
    'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.',
    'Williams NS, O’Connell PR, McCaskie AW, eds. Bailey & Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Federal Ministries of Agriculture, Environment and Health. National Action Plan for Antimicrobial Resistance 2017–2022. Abuja: Federal Government of Nigeria; 2017.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman is having an elective open cholecystectomy for symptomatic gallstones with a history of recent common bile duct stones. She weighs 70 kg and has no allergies. The anaesthetist asks when the prophylactic cefazolin should be given. What is the best timing?`,
      options: [
        `On the ward the evening before surgery`,
        `On arrival in the theatre reception area, about three hours before incision`,
        `Intravenously within 60 minutes before the skin incision`,
        `Immediately after the gallbladder has been removed`,
        `In the recovery room after wound closure`,
      ],
      correctAnswer: 2,
      explanation: `Burke's decisive-period experiments and Classen's clinical study show that the drug must be in the tissues before contamination, so cefazolin is infused within 60 minutes before incision (WHO allows up to 120 minutes). A dose the evening before or three hours before incision gives falling levels by the time of greatest contamination. Doses after removal of the gallbladder or in recovery miss the decisive period and give little protection.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old man undergoes elective anterior resection for rectal cancer. He received cefazolin 2 g IV at induction. Which additional intravenous agent should have been given at induction to complete appropriate prophylaxis?`,
      options: [
        `Metronidazole 500 mg`,
        `Vancomycin 15 mg/kg`,
        `Gentamicin 5 mg/kg`,
        `A second dose of cefazolin 2 g`,
        `Ciprofloxacin 400 mg`,
      ],
      correctAnswer: 0,
      explanation: `Colorectal surgery exposes the wound to large numbers of anaerobes, especially Bacteroides fragilis, which cefazolin does not cover; metronidazole 500 mg IV completes the regimen. Vancomycin adds only Gram-positive and MRSA activity, gentamicin adds aerobic Gram-negative cover that cefazolin already partly provides but no anaerobic cover, and a second cefazolin dose does not widen the spectrum. Ciprofloxacin lacks anaerobic activity and is not a routine prophylactic agent.`,
    },
    {
      id: 'q3',
      question: `During a free anterolateral thigh flap reconstruction of a lower leg defect, cefazolin 2 g IV was given at 08:00. The operation is still in progress at 12:15 and blood loss so far is 600 mL. Renal function is normal. What is the most appropriate action?`,
      options: [
        `No further antibiotic, because one dose is sufficient for any operation`,
        `Give metronidazole 500 mg IV to extend the spectrum`,
        `Wait until blood loss exceeds 1,500 mL before redosing`,
        `Plan a five-day postoperative course instead of an intraoperative dose`,
        `Give a further dose of cefazolin 2 g IV now`,
      ],
      correctAnswer: 4,
      explanation: `Cefazolin should be redosed about every four hours (two half-lives) from the first dose, so at 12:15 a second 2 g dose is due. A single dose is insufficient for operations exceeding two half-lives, and redosing does not have to wait for blood loss above 1,500 mL, which is a separate indication. Metronidazole adds unnecessary anaerobic cover for a clean limb operation, and a postoperative course does not replace intraoperative tissue levels.`,
    },
    {
      id: 'q4',
      question: `After an uncomplicated elective open mesh repair of an inguinal hernia, the house officer writes up cefuroxime 750 mg IV 8-hourly for 48 hours, then oral cefuroxime for five days "because of the mesh and the drain". What is the best response?`,
      options: [
        `Continue the plan because mesh requires a week of antibiotics`,
        `Stop the antibiotics, since the single preoperative dose is sufficient`,
        `Continue only until the drain is removed`,
        `Change to ceftriaxone once daily for three days for convenience`,
        `Stop intravenous antibiotics but continue oral antibiotics for five days`,
      ],
      correctAnswer: 1,
      explanation: `WHO recommends against prolonging prophylaxis after the operation, and the CDC states that no further doses are needed after closure in clean and clean-contaminated procedures, even with a drain. A single correctly timed preoperative dose is sufficient for mesh repair. Continuing until drain removal or giving oral courses adds toxicity, cost and resistance without reducing SSI, and switching to ceftriaxone substitutes a broader Watch agent for no benefit.`,
    },
    {
      id: 'q5',
      question: `A 30-year-old man undergoes laparotomy for a 36-hour history of abdominal pain and fever; a perforated typhoid ileal ulcer with generalised faecal peritonitis is found. Ceftriaxone and metronidazole were started at induction. How should the antibiotics after surgery be classified and managed?`,
      options: [
        `As prophylaxis, stopped at wound closure`,
        `As prophylaxis, stopped within 24 hours`,
        `As pre-emptive therapy, stopped at 24 hours`,
        `As treatment of established infection, continued for a defined course guided by source control and response`,
        `As prophylaxis, continued until the drains are removed`,
      ],
      correctAnswer: 3,
      explanation: `Perforation with established peritonitis is a class IV dirty-infected wound, so antibiotics are therapeutic, not prophylactic, and continue for a defined course tied to source control, clinical response and the needs of enteric fever. Stopping at closure or at 24 hours would under-treat established infection. Pre-emptive therapy applies to recent contamination without established infection. Drain removal is never the criterion for stopping antibiotics.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old woman is listed for total thyroidectomy. She is fit, ASA 1, with no implants planned, and the expected duration is two hours. According to most current guidelines, what is the appropriate antibiotic plan?`,
      options: [
        `No routine antibiotic prophylaxis`,
        `Cefazolin 2 g IV at induction`,
        `Co-amoxiclav 1.2 g IV at induction and for 24 hours`,
        `Ceftriaxone 1 g IV daily for three days`,
        `Clindamycin 900 mg IV at induction`,
      ],
      correctAnswer: 0,
      explanation: `Thyroidectomy is a clean operation without implant, and in a low-risk patient the baseline SSI rate is low, so most guidelines do not recommend routine prophylaxis. Cefazolin would be reasonable only if patient risk factors or local rates justified it. Co-amoxiclav and clindamycin offer anaerobic cover appropriate for mucosal head and neck surgery, not a clean neck, and a three-day ceftriaxone course is unjustified in duration and spectrum.`,
    },
    {
      id: 'q7',
      question: `A 35-year-old man reports a "penicillin allergy" before open reduction and internal fixation of a closed ankle fracture. On questioning, he vomited after taking oral amoxicillin as a child and has had no rash, swelling or breathing difficulty. What is the most appropriate prophylaxis?`,
      options: [
        `Vancomycin 15 mg/kg IV`,
        `Clindamycin 900 mg IV`,
        `Cefazolin 2 g IV`,
        `Gentamicin 5 mg/kg IV`,
        `No prophylaxis, because of the allergy`,
      ],
      correctAnswer: 2,
      explanation: `Vomiting is a drug intolerance, not an allergy, so he can receive the standard first-line agent, cefazolin 2 g IV, before tourniquet inflation. Vancomycin and clindamycin are less effective against methicillin-sensitive S. aureus and are associated with higher SSI rates when used unnecessarily. Gentamicin alone gives inadequate staphylococcal cover for orthopaedic implants, and omitting prophylaxis for internal fixation is inappropriate.`,
    },
    {
      id: 'q8',
      question: `A 68-year-old man known to carry MRSA in the nose is listed for elective total knee replacement. He has no drug allergies and weighs 80 kg. Which prophylactic regimen is most appropriate?`,
      options: [
        `Vancomycin 15 mg/kg IV alone`,
        `Ceftriaxone 2 g IV alone`,
        `Cefazolin 2 g IV alone`,
        `Clindamycin 900 mg IV alone`,
        `Cefazolin 2 g IV plus vancomycin 15 mg/kg IV, with preoperative decolonisation`,
      ],
      correctAnswer: 4,
      explanation: `In a known MRSA carrier having implant surgery, vancomycin is added to cefazolin, not substituted, because vancomycin is inferior against methicillin-sensitive S. aureus and lacks Gram-negative cover; nasal mupirocin and chlorhexidine washes reduce S. aureus SSI. Vancomycin alone is therefore weaker overall, cefazolin or ceftriaxone alone miss MRSA, and clindamycin alone has unreliable MRSA activity and no Gram-negative cover.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old woman in labour with ruptured membranes for 10 hours requires emergency caesarean section for fetal distress. She has no allergies. Which prophylactic approach is best supported by evidence?`,
      options: [
        `Cefazolin after cord clamping only`,
        `Cefazolin before skin incision, with azithromycin 500 mg IV added where available`,
        `Metronidazole alone after delivery of the baby`,
        `Ampicillin 500 mg orally after the operation for five days`,
        `No prophylaxis because the operation is an emergency`,
      ],
      correctAnswer: 1,
      explanation: `Prophylaxis given before incision reduces maternal infection compared with dosing after cord clamping, without demonstrated neonatal harm. The C/SOAP trial showed that adding azithromycin 500 mg IV for non-elective caesarean in labour or after membrane rupture further reduces endometritis and wound infection. Metronidazole alone lacks staphylococcal and Gram-negative aerobic cover, oral postoperative courses are not prophylaxis, and emergency caesarean carries higher, not lower, infection risk.`,
    },
    {
      id: 'q10',
      question: `A 25-year-old motorcyclist presents two hours after injury with an open tibial fracture, a 12 cm wound and extensive soft-tissue stripping but adequate soft tissue for cover; the wound is contaminated with road dirt. What is the most appropriate initial antibiotic plan?`,
      options: [
        `Cefazolin alone, single dose, at the time of debridement`,
        `Oral amoxicillin until the wound has healed`,
        `No antibiotics until wound cultures are available`,
        `Cefazolin plus gentamicin started immediately in the emergency department`,
        `Vancomycin plus meropenem for 14 days`,
      ],
      correctAnswer: 3,
      explanation: `This is a Gustilo–Anderson type IIIA fracture, so Gram-positive cover (cefazolin) is combined with Gram-negative cover (such as gentamicin) and started as soon as possible, because delay increases infection. A single dose at debridement is late and narrow, oral amoxicillin is inadequate, waiting for cultures delays a time-critical intervention, and vancomycin with meropenem for 14 days is excessively broad and prolonged. Thorough early debridement remains essential.`,
    },
    {
      id: 'q11',
      question: `A 52-year-old man weighing 135 kg is listed for laparoscopic Roux-en-Y gastric bypass. Renal function is normal and he has no allergies. Which cefazolin dose is most appropriate at induction?`,
      options: [
        `500 mg IV`,
        `1 g IV`,
        `3 g IV`,
        `2 g IV`,
        `30 mg/kg IV, which is about 4 g`,
      ],
      correctAnswer: 2,
      explanation: `Obesity increases the volume of distribution and reduces adipose tissue concentrations, so the ASHP guideline recommends cefazolin 3 g IV for patients weighing 120 kg or more. Doses of 500 mg or 1 g risk subtherapeutic tissue levels, and 2 g is the dose for patients below 120 kg. The 30 mg/kg calculation is the paediatric dose, which should never exceed the adult maximum.`,
    },
    {
      id: 'q12',
      question: `A 60-year-old woman is having total knee replacement under a thigh tourniquet. The anaesthetist prepares cefazolin at induction. In relation to the tourniquet, when must the infusion be completed?`,
      options: [
        `Before the tourniquet is inflated`,
        `Within five minutes after tourniquet inflation`,
        `At the time of cementing the components`,
        `Immediately after tourniquet deflation`,
        `It does not matter, provided it is given within 60 minutes of incision`,
      ],
      correctAnswer: 0,
      explanation: `An inflated tourniquet isolates the limb from the circulation, so antibiotic given after inflation cannot reach the operative tissues. The infusion must be complete before inflation. Doses given after inflation or at cementing do not reach the limb, and a dose after deflation arrives once the wound has been exposed for the whole operation. The 60-minute window applies, but only if the drug has entered the limb before isolation.`,
    },
    {
      id: 'q13',
      question: `A 70-year-old man had an elective sigmoid colectomy and received appropriate single-dose prophylaxis, but the ward continued ceftriaxone and metronidazole for seven days. On the eighth day he develops profuse watery diarrhoea, fever and a white cell count of 19 × 10⁹/L. What is the most likely cause?`,
      options: [
        `Anastomotic leak presenting as diarrhoea`,
        `Ischaemic colitis from inferior mesenteric artery ligation`,
        `Normal return of bowel function`,
        `Metronidazole-induced osmotic diarrhoea`,
        `Clostridioides difficile infection associated with prolonged antibiotic use`,
      ],
      correctAnswer: 4,
      explanation: `Prolonged courses, particularly with third-generation cephalosporins, in elderly patients increase the risk of C. difficile infection, which presents with profuse diarrhoea, fever and marked leucocytosis. Stool testing and stopping unnecessary antibiotics are needed. An anastomotic leak typically causes abdominal pain, peritonism or collection rather than profuse diarrhoea alone, though it should be excluded. Ischaemic colitis usually causes bloody diarrhoea, and normal bowel recovery does not produce fever and leucocytosis.`,
    },
    {
      id: 'q14',
      question: `A 47-year-old woman develops generalised urticaria, lip swelling and wheeze within minutes of an intravenous ampicillin dose in the past. She now needs surgery, and local policy forbids all beta-lactams after immediate reactions. Which regimen is most appropriate for an elective open hernia repair with mesh?`,
      options: [
        `Co-amoxiclav 1.2 g IV`,
        `Ceftriaxone 2 g IV`,
        `Ampicillin–sulbactam 3 g IV`,
        `Clindamycin 900 mg IV`,
        `Ertapenem 1 g IV`,
      ],
      correctAnswer: 3,
      explanation: `With an immediate-type penicillin reaction and a local policy excluding beta-lactams, clindamycin 900 mg IV (or vancomycin) provides Gram-positive cover for a clean mesh repair. Co-amoxiclav and ampicillin–sulbactam are penicillins and absolutely contraindicated. Ceftriaxone and ertapenem are beta-lactams excluded by the local policy, and ertapenem is in any case an unnecessarily broad agent for a clean operation.`,
    },
    {
      id: 'q15',
      question: `A unit audit shows that 85% of patients receive their prophylactic antibiotic in the recovery room, because patients are asked to buy the drug and it often has not arrived by the time of surgery. What is the most effective system change?`,
      options: [
        `Instruct patients to buy a five-day supply in advance`,
        `Keep a theatre stock of prophylactic agents, charged to the patient, given by the anaesthetist at induction`,
        `Switch to oral antibiotics taken the morning of surgery`,
        `Give the dose on the ward the night before surgery`,
        `Extend postoperative courses to compensate for the late first dose`,
      ],
      correctAnswer: 1,
      explanation: `The problem is drug availability at the right moment. A theatre stock recharged to the patient's bill, with the anaesthetist responsible for giving the dose at induction, solves this directly and is easy to audit. Five-day supplies encourage prolonged courses, oral and night-before doses give unreliable or falling levels at incision, and extending postoperative courses does not compensate for missing the decisive period.`,
    },
    {
      id: 'q16',
      question: `In Burke's classic 1961 experiments in guinea pigs inoculated intradermally with Staphylococcus aureus, which finding established the modern principle of prophylactic timing?`,
      options: [
        `Antibiotic given before or at contamination prevented lesions, while antibiotic given about three hours or more afterwards had no effect`,
        `Antibiotic given 24 hours after contamination was as effective as antibiotic given before it`,
        `Lesions were prevented only when antibiotic was continued for seven days`,
        `Topical antibiotic was more effective than systemic antibiotic`,
        `Antibiotic was effective only if given at least 12 hours before contamination`,
      ],
      correctAnswer: 0,
      explanation: `Burke showed that antibiotic given before or at inoculation almost abolished lesions, but given about three hours or more after inoculation produced lesions no different from untreated controls. He called this window the decisive period, which underpins giving prophylaxis before incision. His findings did not support late doses, prolonged courses, or dosing many hours early, and his work compared systemic timing, not topical versus systemic routes.`,
    },
    {
      id: 'q17',
      question: `A 65-year-old man with chronic kidney disease (eGFR 18 mL/min/1.73 m²) is listed for femoropopliteal bypass with a prosthetic graft. Which statement about his cefazolin prophylaxis is correct?`,
      options: [
        `Prophylaxis should be omitted because of renal impairment`,
        `The first dose should be halved to 1 g`,
        `Gentamicin should be used instead to avoid cephalosporin accumulation`,
        `Redosing should be every 2 hours because of reduced clearance`,
        `Give the full 2 g first dose and lengthen or omit intraoperative redosing`,
      ],
      correctAnswer: 4,
      explanation: `The first dose depends on volume of distribution, not clearance, so a full 2 g dose is given. Reduced renal clearance prolongs the half-life, so intraoperative redosing intervals are lengthened or omitted. Omitting prophylaxis for a prosthetic vascular graft is inappropriate, halving the first dose risks inadequate tissue levels, gentamicin is more nephrotoxic, and shortening the redosing interval is the opposite of what reduced clearance requires.`,
    },
    {
      id: 'q18',
      question: `A 55-year-old woman is listed for elective right hemicolectomy. Her surgeon plans mechanical bowel preparation. According to WHO 2016 recommendations, what should accompany it to reduce surgical site infection?`,
      options: [
        `Nothing, because mechanical preparation alone reduces SSI`,
        `A five-day postoperative course of IV antibiotics`,
        `Oral antibiotics the day before surgery, in addition to IV prophylaxis at induction`,
        `Oral antibiotics instead of IV prophylaxis at induction`,
        `Rectal washouts with povidone–iodine instead of antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `WHO conditionally recommends preoperative oral antibiotics combined with mechanical bowel preparation for elective colorectal surgery, and recommends against mechanical preparation alone, which does not reduce SSI. The oral antibiotics are given in addition to, not instead of, IV prophylaxis covering aerobes and anaerobes at induction. Prolonged postoperative courses add harm without benefit, and rectal washouts are not an alternative to antibiotic prophylaxis.`,
    },
    {
      id: 'q19',
      question: `A 20-year-old man sustains a 3 cm human bite laceration over the third metacarpophalangeal joint after punching someone in the mouth eight hours ago. He will have exploration and washout. Which antibiotic is most appropriate?`,
      options: [
        `Flucloxacillin alone`,
        `Co-amoxiclav`,
        `Metronidazole alone`,
        `Ciprofloxacin alone`,
        `No antibiotics after thorough washout`,
      ],
      correctAnswer: 1,
      explanation: `Human bites over the knuckle (fight bites) are high risk for joint and tendon sheath infection with mixed oral flora, including Eikenella corrodens and anaerobes. Co-amoxiclav covers these organisms and is the usual choice, together with exploration and washout. Flucloxacillin misses Eikenella and anaerobes, metronidazole alone misses aerobes, ciprofloxacin alone has poor streptococcal and anaerobic cover, and withholding antibiotics in a high-risk hand bite is inappropriate.`,
    },
    {
      id: 'q20',
      question: `A 4-year-old boy weighing 16 kg is having an elective laparoscopic appendicectomy for an uninflamed appendix after recurrent pain; perforation is not expected. Which prophylactic regimen is most appropriate?`,
      options: [
        `Cefazolin 2 g IV alone`,
        `Ceftriaxone 80 mg/kg IV daily for five days`,
        `Vancomycin 15 mg/kg IV alone`,
        `Cefazolin 30 mg/kg IV plus metronidazole 15 mg/kg IV, single dose`,
        `No antibiotics because he is a child`,
      ],
      correctAnswer: 3,
      explanation: `Appendicectomy is clean-contaminated and requires aerobic and anaerobic cover, dosed by weight in children: cefazolin 30 mg/kg and metronidazole 15 mg/kg, as a single dose. The adult 2 g dose is excessive for 16 kg and lacks anaerobic cover. A five-day ceftriaxone course is therapeutic, not prophylactic, vancomycin alone misses Gram-negatives and anaerobes, and age is not a reason to omit indicated prophylaxis.`,
    },
    {
      id: 'q21',
      question: `A 42-year-old woman with a 25% total body surface area scald is admitted to the burns unit on day 1 and is clinically well. A resident proposes intravenous ceftriaxone "to prevent burn wound sepsis". What is the best evidence-based response?`,
      options: [
        `Routine systemic antibiotic prophylaxis is not recommended; use good wound care and monitor for infection`,
        `Give ceftriaxone for seven days, as burns over 20% always need cover`,
        `Give vancomycin plus meropenem because burns units harbour resistant organisms`,
        `Give oral amoxicillin until all wounds have healed`,
        `Give ceftriaxone until the first dressing change`,
      ],
      correctAnswer: 0,
      explanation: `Systemic antibiotic prophylaxis does not prevent burn wound infection and selects resistant organisms, so routine use is not recommended. Care relies on topical agents, early excision and grafting, asepsis and surveillance, with antibiotics for proven infection; a single perioperative dose may be given around excision of large burns. Seven-day ceftriaxone, broad reserve agents, oral amoxicillin until healing and courses tied to dressing changes all expose the patient to harm without benefit.`,
    },
    {
      id: 'q22',
      question: `A 63-year-old man with known MRSA colonisation is to receive vancomycin prophylaxis before a cardiac operation. The nurse plans to give 1.5 g over 10 minutes immediately before incision. What is the most important correction?`,
      options: [
        `Vancomycin should be given orally rather than intravenously`,
        `The dose should be reduced to 500 mg to avoid nephrotoxicity`,
        `It should be infused slowly, starting 60–120 minutes before incision`,
        `It should be given after cardiopulmonary bypass is established`,
        `It should be given only if an SSI develops`,
      ],
      correctAnswer: 2,
      explanation: `Vancomycin must be infused slowly (no faster than about 1 g per hour) to avoid the histamine-mediated infusion reaction and hypotension, so the infusion starts 60–120 minutes before incision to finish in time. Oral vancomycin is not absorbed and is used only for C. difficile. A 500 mg dose is subtherapeutic, dosing after bypass begins misses the decisive period, and withholding prophylaxis until infection develops is treatment, not prevention.`,
    },
    {
      id: 'q23',
      question: `A clean operation in an ASA 3 patient lasts longer than the 75th centile for that procedure. Using the NNIS risk index, what is his score?`,
      options: [
        `Zero, because the wound is clean`,
        `One, because only ASA status counts`,
        `Three, because all components are present`,
        `One, because only duration counts in clean wounds`,
        `Two, from ASA status and operative duration`,
      ],
      correctAnswer: 4,
      explanation: `The NNIS index awards one point each for ASA 3 or above, a contaminated or dirty wound (class III or IV), and duration beyond the 75th centile. This patient scores for ASA status and duration, but not for wound class, giving two. A clean wound does not make the score zero, both ASA and duration count regardless of wound class, and three requires a contaminated or dirty wound.`,
    },
    {
      id: 'q24',
      question: `A department in a Nigerian teaching hospital uses ceftriaxone 1 g IV daily for five days as routine prophylaxis for all elective general surgery. The stewardship committee proposes a change. Which proposal best reflects evidence-based practice?`,
      options: [
        `Switch to meropenem single dose to reduce the number of injections`,
        `Use cefazolin or cefuroxime, adding metronidazole when bowel is opened, as a single preoperative dose`,
        `Keep ceftriaxone but reduce the course to three days`,
        `Use oral ciprofloxacin for five days after discharge`,
        `Stop all prophylaxis for elective general surgery`,
      ],
      correctAnswer: 1,
      explanation: `Evidence supports a narrow-spectrum agent (cefazolin, an Access antibiotic, or cefuroxime where cefazolin is unavailable) with metronidazole when the bowel is opened, given once before incision. Meropenem is a broad agent that should be preserved, a three-day ceftriaxone course is still prolonged and uses a Watch antibiotic, and oral ciprofloxacin after discharge is neither prophylaxis nor stewardship. Stopping prophylaxis altogether would harm patients having clean-contaminated or implant surgery.`,
    },
    {
      id: 'q25',
      question: `A 48-year-old man has a 1.5 cm benign sebaceous cyst excised from his back under local anaesthesia in the minor theatre. He is healthy, with no implants and no diabetes. Which antibiotic plan is most appropriate?`,
      options: [
        `Oral amoxicillin for five days after the procedure`,
        `Single dose of ceftriaxone 1 g IV before the procedure`,
        `Topical antibiotic ointment applied to the wound for a week`,
        `No antibiotic prophylaxis`,
        `Oral cloxacillin for three days before the procedure`,
      ],
      correctAnswer: 3,
      explanation: `Excision of an uninfected cyst is a clean, low-risk procedure in a healthy patient without implants, so prophylaxis is not indicated. Postoperative oral courses and preoperative oral cloxacillin are not effective prophylaxis and add harm. Intravenous ceftriaxone is an unnecessary Watch antibiotic for a minor clean procedure, and routine topical antibiotics on clean surgical wounds lack evidence of benefit and promote resistance and contact sensitisation.`,
    },
  ],
};

export default article;
