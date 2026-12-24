import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Sepsis and Septic Shock: Recognition and Management in the Surgical Patient',
  overview: `Sepsis is the commonest way in which surgical patients die of infection. The patient with typhoid ileal perforation who arrives on the third day of peritonitis, the diabetic with a neglected foot abscess, the burned child whose wound turns green on the fifth day after injury, the woman with an anastomotic leak after a right hemicolectomy and the young man with Fournier gangrene all share one final pathway: an infection that has escaped local control and provoked a host response that damages the patient's own organs. The surgeon is uniquely placed in this story, because most surgical sepsis has a source that only an operation or a drain can remove. Antibiotics, fluids and vasopressors buy time; source control ends the disease.

The Third International Consensus Definitions for Sepsis and Septic Shock, published by Singer and colleagues in 2016 and usually called Sepsis-3, redefined sepsis as life-threatening organ dysfunction caused by a dysregulated host response to infection. Septic shock is the subset of sepsis in which circulatory, cellular and metabolic abnormalities are profound enough to increase mortality substantially. These definitions moved the emphasis away from the inflammatory signs of the older SIRS criteria and towards organ failure, measured with the Sequential Organ Failure Assessment (SOFA) score.

Management has also changed. The large early goal-directed therapy trials of the last decade showed that rigid protocols driven by central venous catheter targets add nothing to prompt, well-delivered usual care, and the Surviving Sepsis Campaign guidelines of 2021 now emphasise early recognition, immediate antimicrobials, measured fluid resuscitation with balanced crystalloids, early noradrenaline, frequent reassessment and timely source control. In African practice two further lessons matter: the FEAST trial showed that fluid boluses increased mortality in febrile African children without hypotension, and the shortage of intensive care beds, laboratory support and reliable drug supply means that the ward team must often deliver much of what would elsewhere be done in an intensive care unit.

This lecture covers definitions and their evolution, epidemiology, the pathophysiology from pathogen recognition to mitochondrial failure, the common surgical sources and organisms, recognition and screening, investigations and their interpretation, the first hour of resuscitation, antimicrobial choice, the principles and timing of source control, vasopressors, inotropes and corticosteroids, organ support and supportive care, complications and long-term outcome, special groups including children, pregnant women, the elderly and burned patients, and practical sepsis care where resources are limited. It is written for the junior resident preparing for the WACS and NPMCN Part I examinations, but every section is meant to be used at the bedside.`,
  learningObjectives: [
    'Define sepsis and septic shock using the Sepsis-3 criteria and explain why SIRS and qSOFA were abandoned as diagnostic and screening criteria respectively',
    'Describe the pathophysiology of sepsis from pathogen recognition, through endothelial and microcirculatory injury, to cellular and mitochondrial dysfunction',
    'Calculate the SOFA score and interpret lactate, procalcitonin, blood gases and other investigations in a septic surgical patient',
    'Deliver the Hour-1 bundle and a structured resuscitation plan, including fluid choice, volume, reassessment and vasopressor initiation',
    'Choose appropriate empirical antimicrobials for common surgical sources and plan de-escalation and duration',
    'Apply the principles of source control, including its timing, the least invasive effective method and damage control surgery',
    'Manage refractory septic shock using vasopressin, corticosteroids and inotropes, and recognise when each is indicated',
    'Adapt sepsis care for children, pregnant women, the elderly, burned patients and resource-limited Nigerian hospitals'
  ],
  sections: [
    {
      title: 'Definitions and How They Evolved',
      content: `The language of sepsis has changed three times in thirty years, and examiners expect residents to know both the current definitions and why the older ones were replaced. Confusion between "sepsis", "infection", "bacteraemia" and "SIRS" still appears in case notes and leads to both over-treatment and missed deterioration.`,
      subsections: [
        {
          title: 'Sepsis-1 and Sepsis-2: the SIRS era',
          content: `The 1991 American College of Chest Physicians and Society of Critical Care Medicine consensus conference introduced the systemic inflammatory response syndrome (SIRS). SIRS was present when two or more of the following were found:

- Temperature above 38 °C or below 36 °C
- Heart rate above 90 beats per minute
- Respiratory rate above 20 breaths per minute or PaCO2 below 32 mmHg
- White cell count above 12 × 10⁹/L, below 4 × 10⁹/L, or more than 10% immature forms

Sepsis was SIRS plus infection, severe sepsis was sepsis with organ dysfunction, and septic shock was sepsis with hypotension despite fluid resuscitation. The 2001 revision (Sepsis-2) added a long list of signs but kept the framework. The weakness of SIRS is that it is neither sensitive nor specific: most postoperative patients, trauma patients and patients with pancreatitis meet SIRS criteria without infection, while a large Australian and New Zealand study found that about one in eight patients with infection and new organ failure did not meet two SIRS criteria at all.`
        },
        {
          title: 'Sepsis-3 definitions',
          content: `The 2016 task force defined the conditions conceptually and then operationally.

| Term | Conceptual definition | Operational (clinical) criteria |
|---|---|---|
| Infection | Invasion of normally sterile tissue by organisms | Clinical, microbiological or imaging evidence |
| Sepsis | Life-threatening organ dysfunction caused by a dysregulated host response to infection | Suspected or documented infection plus an acute rise in SOFA score of 2 points or more |
| Septic shock | Sepsis with circulatory and cellular or metabolic abnormalities that substantially increase mortality | Vasopressor needed to keep MAP at or above 65 mmHg and serum lactate above 2 mmol/L despite adequate fluid resuscitation |

The baseline SOFA score is assumed to be zero in a patient without known pre-existing organ dysfunction. A rise of 2 points was associated with an in-hospital mortality of roughly 10% in the derivation cohorts, which is why the task force described sepsis as "life-threatening". Hospital mortality in septic shock defined this way exceeded 40%. The term "severe sepsis" was abandoned, because all sepsis is by definition severe.`
        },
        {
          title: 'Related terms you must use precisely',
          content: `- **Bacteraemia** means viable bacteria in the blood. It may be transient and harmless, as after dental extraction or urethral catheter change, and it is neither necessary nor sufficient for sepsis.
- **Infection without sepsis** is infection with no new organ dysfunction, for example a cellulitis in an otherwise well patient.
- **Source** is the anatomical focus, such as peritonitis, empyema or necrotising soft tissue infection.
- **Source control** is every physical measure taken to eliminate the focus, control ongoing contamination and restore anatomy and function.
- **Refractory septic shock** has no single agreed definition; it usually describes shock requiring high doses of noradrenaline (often above about 0.25–0.5 µg/kg/min) or several vasopressors despite adequate fluids.
- **Maternal sepsis**, as defined by the World Health Organization, is organ dysfunction resulting from infection during pregnancy, childbirth, the post-abortion period or the postpartum period.`
        }
      ]
    },
    {
      title: 'Epidemiology and Burden',
      content: `Sepsis is a global public health problem that the World Health Assembly recognised in a 2017 resolution calling on member states to improve its prevention, recognition and management. The best global estimate comes from the Global Burden of Disease analysis by Rudd and colleagues, published in the Lancet in 2020: an estimated 48.9 million cases and 11 million sepsis-related deaths worldwide in 2017, about one in five of all global deaths. The burden fell most heavily on sub-Saharan Africa, Oceania and South and East Asia, and about two in every five cases occurred in children under five years of age. Because these estimates are modelled from limited data in low-income regions, they carry wide uncertainty, and the true burden in Africa may be underestimated.`,
      subsections: [
        {
          title: 'The African and Nigerian picture',
          content: `Reliable population data for Nigeria are sparse, and residents should be cautious with any precise local figure that cannot be traced to a published source. What is consistently reported from Nigerian and West African teaching hospitals is a pattern rather than a single number:

- Surgical sepsis presents late, often after days of self-medication, herbal treatment or care at a private clinic, so many patients already have established organ dysfunction at first contact.
- Secondary peritonitis from typhoid ileal perforation, perforated peptic ulcer, perforated appendicitis and strangulated hernia remains a major cause of surgical sepsis, alongside necrotising soft tissue infection, diabetic foot sepsis, pyomyositis, osteomyelitis, burn wound sepsis and puerperal and post-abortal sepsis.
- Intensive care beds, invasive monitoring and renal replacement therapy are limited, and costs are frequently paid out of pocket, which delays investigations and operations.
- Antimicrobial resistance, including extended-spectrum beta-lactamase producing Enterobacterales and meticillin-resistant Staphylococcus aureus, is widely reported, driven in part by unregulated antibiotic sales.

The consequence is that many sepsis deaths in our setting are not deaths from untreatable disease but from delay: delayed presentation, delayed recognition, delayed antibiotics and delayed source control.`
        },
        {
          title: 'Risk factors for sepsis and poor outcome',
          content: `| Category | Examples |
|---|---|
| Extremes of age | Neonates, infants, adults over about 65 years |
| Immunosuppression | HIV, diabetes mellitus, malnutrition, chemotherapy, steroids, sickle cell disease, splenectomy |
| Breached barriers | Burns, major wounds, surgery, intravascular and urinary catheters, endotracheal tubes |
| Chronic disease | Chronic kidney disease, cirrhosis, heart failure, malignancy |
| Pregnancy and puerperium | Prolonged rupture of membranes, unsafe abortion, retained products, caesarean section |
| System factors | Late presentation, limited monitoring, delayed antibiotics, inadequate source control |`
        }
      ]
    },
    {
      title: 'Pathophysiology',
      content: `Sepsis is not simply "infection plus inflammation". It is a dysregulated response in which pro-inflammatory and anti-inflammatory processes run simultaneously, the endothelium and coagulation system are injured, the microcirculation fails, and cells become unable to use oxygen even when it is delivered. Understanding this sequence explains why fluids alone cannot always restore perfusion, why lactate rises, and why source control matters so much.`,
      subsections: [
        {
          title: 'Recognition of pathogens and damage',
          content: `Innate immune cells carry pattern recognition receptors, including the Toll-like receptors, NOD-like receptors and C-type lectin receptors. They recognise pathogen-associated molecular patterns (PAMPs) such as lipopolysaccharide from Gram-negative outer membranes, lipoteichoic acid and peptidoglycan from Gram-positive organisms, flagellin and microbial nucleic acids. The same receptors recognise damage-associated molecular patterns (DAMPs) released by injured host cells, such as HMGB1, heat shock proteins, mitochondrial DNA and histones. This is why necrotic tissue, haematoma and devitalised bowel sustain the inflammatory response even after organisms are suppressed, and why debridement is therapeutic in its own right.

Receptor engagement activates intracellular signalling, notably through NF-κB, and leads to transcription of cytokines such as tumour necrosis factor alpha, interleukin-1 and interleukin-6, chemokines, and inducible nitric oxide synthase. Superantigen toxins produced by Streptococcus pyogenes and some Staphylococcus aureus strains bypass normal antigen processing and activate a very large fraction of T cells at once, producing toxic shock syndrome.`
        },
        {
          title: 'Endothelium, coagulation and capillary leak',
          content: `The endothelium is the central organ of sepsis. Cytokines and neutrophil products shed the endothelial glycocalyx, loosen intercellular junctions and increase permeability, so plasma leaks into the interstitium. This produces tissue oedema, hypovolaemia despite total body fluid overload, and the poor response of the circulation to repeated boluses.

At the same time the endothelium becomes pro-coagulant. Tissue factor is expressed on monocytes and endothelial cells, the natural anticoagulants (antithrombin, protein C and tissue factor pathway inhibitor) are consumed or down-regulated, and fibrinolysis is suppressed by plasminogen activator inhibitor-1. Neutrophil extracellular traps add a further scaffold for thrombus. The result ranges from mild thrombocytopenia to disseminated intravascular coagulation with microvascular thrombosis, organ ischaemia and bleeding, and in meningococcal or streptococcal sepsis purpura fulminans with limb gangrene.`
        },
        {
          title: 'Vasodilatation and myocardial depression',
          content: `Septic shock is classically a distributive shock. Excess nitric oxide, prostacyclin, activation of ATP-sensitive potassium channels in vascular smooth muscle and relative vasopressin deficiency combine to produce vasodilatation that is resistant to catecholamines. Adrenergic receptors are down-regulated. Early in the course the warm, vasodilated, high cardiac output picture dominates; in later or untreated sepsis, hypovolaemia from leak and myocardial depression produce a cold, low output state.

Septic cardiomyopathy affects a substantial minority of patients in septic shock. It is a reversible biventricular dysfunction with reduced ejection fraction and sometimes dilatation, caused by cytokines, nitric oxide and impaired calcium handling rather than coronary occlusion. Troponin may rise. It usually recovers over 7–10 days in survivors.`
        },
        {
          title: 'Microcirculatory and cellular failure',
          content: `Even when blood pressure is restored, flow within the microcirculation is heterogeneous: some capillaries are stopped, others shunt. Red cells become less deformable, leukocytes adhere and microthrombi form. Oxygen delivery to the tissues may therefore be inadequate despite normal macro-haemodynamics, a dissociation that explains why mean arterial pressure alone is an incomplete target.

Within cells, mitochondrial dysfunction reduces oxidative phosphorylation, a state sometimes called cytopathic hypoxia. Organs may reduce their function in a way that is partly adaptive, similar to hibernation, which helps explain why organs of survivors often recover with little structural damage on histology. Lactate rises in sepsis through several routes: tissue hypoxia, but also adrenergic stimulation of aerobic glycolysis in skeletal muscle and reduced hepatic clearance. Hyperlactataemia is therefore a marker of severity and of stress, not proof of anaerobic metabolism.`
        },
        {
          title: 'Immunosuppression and the late phase',
          content: `The anti-inflammatory response begins alongside the pro-inflammatory one. Interleukin-10 and transforming growth factor beta rise, monocytes lose HLA-DR expression, and lymphocytes die by apoptosis. Many patients who survive the first days enter a state of immunoparalysis with persistent inflammation, catabolism and susceptibility to secondary infections, including Candida, Enterococcus, resistant Gram-negative organisms and reactivated viruses. Most late deaths in sepsis follow these secondary infections or the progressive failure of organs rather than the initial shock.`
        }
      ]
    },
    {
      title: 'Surgical Sources and Common Organisms',
      content: `The source predicts the organism, and the organism determines the empirical antibiotic. A useful habit is to ask three questions of every septic surgical patient: where is the source, which organisms usually live there, and has this patient been exposed to hospital flora or antibiotics that make resistant organisms likely?`,
      subsections: [
        {
          title: 'Sources and their usual pathogens',
          content: `| Source | Usual organisms | Notes |
|---|---|---|
| Community-acquired secondary peritonitis | Escherichia coli, Klebsiella, other Enterobacterales, Bacteroides fragilis, streptococci | Typhoid perforation adds Salmonella Typhi; polymicrobial flora dominate after perforation |
| Postoperative peritonitis or anastomotic leak | As above plus Enterococcus, Pseudomonas, ESBL producers, Candida | Hospital flora and prior antibiotics change the pattern |
| Biliary sepsis (cholangitis) | E. coli, Klebsiella, Enterococcus, anaerobes | Obstruction must be relieved; Charcot triad and Reynolds pentad |
| Necrotising soft tissue infection | Polymicrobial (type I); Streptococcus pyogenes (type II); Clostridium species; Vibrio and Aeromonas in water exposure | Toxin-mediated shock; surgical emergency |
| Diabetic foot sepsis | Staphylococcus aureus, streptococci, Gram-negative bacilli, anaerobes | Often polymicrobial; underlying ischaemia and osteomyelitis |
| Burn wound sepsis | Staphylococcus aureus including MRSA, Pseudomonas aeruginosa, Acinetobacter, Klebsiella, Candida | Organisms change with time from injury and hospital stay |
| Urosepsis | E. coli, Klebsiella, Proteus, Enterococcus | Obstructed infected kidney needs drainage |
| Catheter-related bloodstream infection | Coagulase-negative staphylococci, S. aureus, Gram-negative bacilli, Candida | Remove the line |
| Postoperative pneumonia | Pneumococcus and Haemophilus early; Gram-negative bacilli and S. aureus late | Aspiration and ventilator association |
| Puerperal and post-abortal sepsis | Group A streptococcus, E. coli, anaerobes, Clostridium species | Retained products must be evacuated |`
        },
        {
          title: 'Necrotising soft tissue infection',
          content: `Plastic surgeons see a disproportionate share of necrotising soft tissue infection, and it is the archetype of sepsis that only surgery can cure. Pain out of proportion to the visible signs, tense oedema beyond the erythema, bullae, skin anaesthesia, grey dishwater discharge, crepitus and rapidly progressing systemic toxicity are the warning features. Late signs such as skin necrosis and crepitus are absent in many early cases.

The Laboratory Risk Indicator for Necrotizing Fasciitis (LRINEC) score, described by Wong and colleagues in 2004, combines C-reactive protein, white cell count, haemoglobin, sodium, creatinine and glucose. A score of 6 or more raises suspicion, but later studies showed poor sensitivity, so a low score must never override clinical suspicion. The decisive test is surgical exploration: a finger passes easily along the deep fascial plane, the fascia is grey and does not bleed, and there is dishwater fluid. Fournier gangrene is necrotising infection of the perineum and genitalia and is managed on the same principles.`
        }
      ]
    },
    {
      title: 'Clinical Recognition and Screening',
      content: `Sepsis kills fastest when no one notices it. The early signs are often subtle and non-specific: a respiratory rate creeping up, new confusion in an elderly patient, a fall in urine output, a heart rate that does not settle, or a patient who simply "does not look right" to the nurse. A rising respiratory rate is the most frequently ignored vital sign and among the most predictive.`,
      subsections: [
        {
          title: 'Clinical features by system',
          content: `| System | Features of organ dysfunction |
|---|---|
| Cardiovascular | Tachycardia, hypotension, wide pulse pressure early, cold mottled peripheries late, prolonged capillary refill |
| Respiratory | Tachypnoea, hypoxaemia, rising oxygen requirement, ARDS |
| Neurological | Confusion, agitation, drowsiness, delirium (septic encephalopathy) |
| Renal | Oliguria below 0.5 mL/kg/h, rising creatinine |
| Hepatic | Jaundice, rising bilirubin, coagulopathy |
| Haematological | Thrombocytopenia, DIC, bleeding from puncture sites, purpura |
| Metabolic | Hyperglycaemia or hypoglycaemia, metabolic acidosis, raised lactate |
| Gastrointestinal | Ileus, feed intolerance, stress ulceration |

Fever is common but not universal. Hypothermia, particularly in the elderly, neonates and the malnourished, is associated with worse outcomes. Remember that beta-blockers blunt tachycardia, steroids mask fever and peritonism, and elderly or immunosuppressed patients may have a soft abdomen despite peritonitis.`
        },
        {
          title: 'qSOFA, NEWS2 and screening',
          content: `The quick SOFA (qSOFA) score gives one point each for respiratory rate of 22 per minute or more, altered mentation, and systolic blood pressure of 100 mmHg or less. Two or more points outside the ICU identified patients at higher risk of death or prolonged ICU stay in the Sepsis-3 cohorts. However, qSOFA is specific but insensitive, and a patient with one point can still have sepsis. The Surviving Sepsis Campaign 2021 guidelines therefore recommend against using qSOFA alone as a screening tool, compared with SIRS, the National Early Warning Score (NEWS) or the Modified Early Warning Score (MEWS).

NEWS2, used widely in the United Kingdom, scores respiratory rate, oxygen saturation, supplemental oxygen, systolic pressure, pulse, consciousness and temperature. An aggregate of 5 or more should trigger urgent review, and 7 or more an emergency response. In a Nigerian ward, any consistently applied early warning chart, with a clear rule that a high score triggers review by a doctor within a defined time, is worth more than the choice between tools.

The practical sequence is: suspect infection, look for organ dysfunction, and if it is present treat as sepsis immediately while confirming the diagnosis.`
        },
        {
          title: 'Differential diagnosis',
          content: `Several conditions mimic sepsis, and some coexist with it.

| Mimic | Distinguishing clues |
|---|---|
| Hypovolaemic or haemorrhagic shock | Bleeding, falling haemoglobin, cold peripheries from the outset, no infective focus |
| Acute pancreatitis | Epigastric pain radiating to the back, raised lipase or amylase; may become infected later |
| Pulmonary embolism | Sudden dyspnoea, right ventricular strain, risk factors |
| Adrenal crisis | Steroid use or withdrawal, hyponatraemia, hyperkalaemia, refractory hypotension |
| Anaphylaxis | Exposure to trigger, urticaria, bronchospasm, rapid onset |
| Thyroid storm | Hyperthermia, atrial fibrillation, known thyroid disease |
| Severe malaria | Travel or residence in endemic area, positive film or rapid test; may coexist with bacterial sepsis |
| Transfusion reaction | Temporal link to blood products |
| Postoperative SIRS | Fever and tachycardia in the first day or two after surgery without organ failure |

In West Africa, a positive malaria test does not exclude bacterial sepsis. Co-infection is common, particularly in children and in patients with typhoid.`
        }
      ]
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations in sepsis have four purposes: to confirm organ dysfunction and measure its severity, to identify the organism, to locate the source, and to monitor response. None should delay antibiotics or resuscitation in a patient with suspected septic shock.`,
      subsections: [
        {
          title: 'The SOFA score',
          content: `| System | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Respiration: PaO2/FiO2 (mmHg) | 400 or more | Below 400 | Below 300 | Below 200 with respiratory support | Below 100 with respiratory support |
| Coagulation: platelets (× 10⁹/L) | 150 or more | Below 150 | Below 100 | Below 50 | Below 20 |
| Liver: bilirubin (µmol/L) | Below 20 | 20–32 | 33–101 | 102–204 | Above 204 |
| Cardiovascular | MAP 70 mmHg or more | MAP below 70 mmHg | Dopamine below 5 or any dobutamine | Dopamine 5.1–15, or adrenaline or noradrenaline up to 0.1 | Dopamine above 15, or adrenaline or noradrenaline above 0.1 |
| Central nervous system: GCS | 15 | 13–14 | 10–12 | 6–9 | Below 6 |
| Renal: creatinine (µmol/L) or urine output | Below 110 | 110–170 | 171–299 | 300–440 or below 500 mL/day | Above 440 or below 200 mL/day |

Catecholamine doses are in µg/kg/min given for at least an hour. Where blood gases are unavailable, the SpO2/FiO2 ratio is sometimes used as a surrogate, but it has not been validated as a direct replacement in the original score.`
        },
        {
          title: 'Lactate',
          content: `Lactate should be measured at recognition and repeated within 2–4 hours if it is above 2 mmol/L. A lactate of 4 mmol/L or more identifies high-risk patients and was the threshold for a fluid bolus in earlier bundles. Falling lactate is associated with survival, and the Surviving Sepsis Campaign suggests guiding resuscitation to decrease lactate in patients with an elevated level.

Interpret it with care. Lactate also rises with adrenaline infusion, liver failure, metformin, seizures and vigorous exercise. The lactate in Hartmann's solution is a theoretical rather than a clinically important cause. A normal lactate does not exclude sepsis. Point-of-care lactate meters are inexpensive and are among the most useful investments a Nigerian emergency unit can make.`
        },
        {
          title: 'Microbiology',
          content: `- Take at least two sets of blood cultures (aerobic and anaerobic bottles) before antibiotics, provided this causes no significant delay. One set should be percutaneous, and one through any line in place for more than 48 hours.
- Culture the source: pus from abscesses, peritoneal fluid at operation, deep tissue from debridement (better than superficial swabs), urine, sputum or tracheal aspirate, and cerebrospinal fluid if meningitis is possible.
- Send a Gram stain from pus and tissue; it can guide therapy within hours.
- In typhoid perforation, culture blood and peritoneal fluid; the Widal test has poor specificity and should not guide management.
- Malaria testing, HIV testing with consent, and fungal cultures where risk factors exist are frequently relevant in our setting.

Blood cultures are positive in only about a third to a half of patients with sepsis, so a negative culture never excludes it.`
        },
        {
          title: 'Biomarkers and blood tests',
          content: `| Test | Use | Caveats |
|---|---|---|
| Full blood count | Leucocytosis or leucopenia, thrombocytopenia | Neither specific nor sensitive |
| Urea, electrolytes, creatinine | Acute kidney injury, potassium | Creatinine lags behind injury |
| Liver function tests | Hepatic dysfunction, cholangitis | Cholestasis of sepsis is common |
| Coagulation profile | DIC, preparation for surgery | Check fibrinogen where possible |
| Arterial or venous blood gas | Acidosis, lactate, oxygenation, base deficit | Venous gas adequate for pH and lactate |
| Glucose | Stress hyperglycaemia or hypoglycaemia | Check in all, especially children |
| C-reactive protein | Trend over days | Rises after any surgery; slow to fall |
| Procalcitonin | Supports decision to stop antibiotics | SSC 2021 suggests against using it to start antibiotics |

Procalcitonin rises more specifically in bacterial infection than CRP, and falling values have been used in trials to shorten antibiotic courses safely. It is costly and not widely available, so serial clinical assessment and CRP remain the usual tools in most Nigerian hospitals.`
        },
        {
          title: 'Imaging to find the source',
          content: `- **Chest radiograph** for pneumonia, empyema and free subdiaphragmatic gas on an erect film.
- **Bedside ultrasound** for free fluid, liver and subphrenic abscesses, gallbladder and biliary dilatation, hydronephrosis, pleural effusion, soft tissue collections and assessment of the inferior vena cava and cardiac function. It is portable and inexpensive, and residents should learn to use it.
- **Contrast-enhanced CT** of the abdomen is the most useful single test for postoperative intra-abdominal sepsis and anastomotic leak, provided the patient is stable enough to travel and renal function permits contrast.
- **Plain radiographs** of a limb may show gas in soft tissues, but absence of gas does not exclude necrotising infection.
- **Echocardiography** for endocarditis and septic cardiomyopathy.

Never send an unstable patient with an obvious clinical source for imaging. A rigid, silent abdomen with free gas on the chest film needs a laparotomy, not a CT scan.`
        }
      ]
    },
    {
      title: 'Initial Resuscitation: The First Hour',
      content: `Sepsis is a medical emergency in the same way as polytrauma, myocardial infarction and stroke. The 2018 update of the Surviving Sepsis Campaign bundle by Levy, Evans and Rhodes combined the earlier 3-hour and 6-hour bundles into a single Hour-1 bundle, to be started immediately at recognition, with "time zero" defined as the time of triage or the earliest chart evidence of sepsis.`,
      subsections: [
        {
          title: 'The Hour-1 bundle',
          content: `1. Measure lactate, and remeasure it if the initial value is above 2 mmol/L.
2. Obtain blood cultures before giving antibiotics.
3. Give broad-spectrum antibiotics.
4. Begin rapid administration of 30 mL/kg crystalloid for hypotension or lactate of 4 mmol/L or more.
5. Give vasopressors if the patient is hypotensive during or after fluid resuscitation, to keep mean arterial pressure at 65 mmHg or more.

The bundle is a set of actions to begin within the hour, not a set of targets to complete within it. In parallel, give high-flow oxygen to keep saturation within the target range, insert two large-bore cannulae, catheterise the bladder to measure hourly urine output, check glucose, and call the senior surgeon and anaesthetist early. The 2021 guidelines made the 30 mL/kg volume a weak recommendation based on low-quality evidence, and many clinicians now give it as smaller boluses with reassessment after each.`
        },
        {
          title: 'Why time matters',
          content: `Observational studies have repeatedly linked delays in antibiotics and in bundle completion with higher mortality. Kumar and colleagues, studying patients with septic shock and hypotension, reported in 2006 that each hour of delay in effective antimicrobial therapy after the onset of hypotension was associated with a measurable fall in survival. Later analyses of the New York State mandated sepsis programme, reported by Seymour and colleagues in 2017, found that each hour of delay in completing the bundle and giving antibiotics was associated with higher in-hospital mortality. These are observational data, but they are consistent and they underpin the current recommendation to give antibiotics within one hour when shock is present or sepsis is probable.`
        },
        {
          title: 'Fluids: which, how much, and when to stop',
          content: `**Choice of fluid.** The SMART trial (Semler and colleagues, 2018) found a small reduction in a composite of death, new renal replacement therapy and persistent renal dysfunction with balanced crystalloids compared with 0.9% saline in critically ill adults, with a larger effect in the sepsis subgroup. The Surviving Sepsis Campaign 2021 suggests balanced crystalloids such as Ringer's lactate (Hartmann's solution) over saline. Saline remains acceptable when it is all that is available, but large volumes cause hyperchloraemic acidosis. Albumin is suggested in patients who have received large volumes of crystalloid. Hydroxyethyl starches must not be used: in the 6S trial they increased death and renal replacement therapy in severe sepsis, and in the CHEST trial they increased the need for renal replacement therapy. Gelatins are not recommended.

**Volume and reassessment.** Give fluid in boluses of about 250–500 mL in adults, reassessing after each: pulse, blood pressure, capillary refill, mental state, urine output, respiratory rate, oxygen saturation, lung crepitations and, if available, ultrasound of the inferior vena cava and lungs. Dynamic tests predict fluid responsiveness better than static ones; a passive leg raise that increases stroke volume or pulse pressure suggests further fluid will help.

**The evidence on restriction.** The CLOVERS trial (2023) compared a restrictive strategy using earlier vasopressors with a liberal fluid strategy in adults with sepsis-induced hypotension and found no difference in 90-day mortality. The message is that neither extreme is required: give enough fluid to restore perfusion, then stop and start vasopressors rather than continuing to pour crystalloid into a leaking circulation.

**Signs of fluid overload** include rising respiratory rate, falling saturation, new crepitations, B-lines on lung ultrasound, raised jugular venous pressure and peripheral oedema. Once they appear, further boluses are harmful.`
        },
        {
          title: 'Resuscitation targets',
          content: `| Target | Goal | Comment |
|---|---|---|
| Mean arterial pressure | 65 mmHg or more | SEPSISPAM found no mortality benefit from targeting 80–85 mmHg; higher targets may help previously hypertensive patients' kidneys |
| Capillary refill time | Normalising, about 3 seconds or less | ANDROMEDA-SHOCK suggested CRT-guided resuscitation is at least as good as lactate-guided |
| Lactate | Falling | Remeasure every 2–4 hours while raised |
| Urine output | About 0.5 mL/kg/h or more | Needs a catheter and an hourly chart |
| Mental state | Improving | Simple and always available |

The Rivers trial of early goal-directed therapy (2001) used central venous pressure and central venous oxygen saturation targets and reported a large mortality benefit. The three large follow-up trials, ProCESS (United States, 2014), ARISE (Australasia, 2014) and ProMISe (United Kingdom, 2015), found no benefit from protocolised EGDT over usual care. Central venous pressure is a poor guide to fluid responsiveness and should not be used alone.`
        },
        {
          title: 'A step-by-step bedside algorithm',
          content: `The following sequence is a teaching framework for the septic surgical patient. Several steps are performed at the same time by different members of the team.

1. Recognise: suspected infection plus an abnormal early warning score, new confusion, hypotension or oliguria. Call for senior help.
2. Airway and breathing: give oxygen, count the respiratory rate, check saturation and look for respiratory failure.
3. Circulation: two large cannulae; take blood cultures, lactate, glucose, full blood count, electrolytes, creatinine, liver tests, clotting and a group and save from the same punctures.
4. Antibiotics: first dose of an empirical regimen chosen for the likely source, given within the hour if shock or probable sepsis.
5. Fluids: balanced crystalloid boluses of about 250–500 mL, reassessing after each, up to about 30 mL/kg if hypotensive or lactate is 4 mmol/L or more.
6. Vasopressor: noradrenaline if MAP stays below 65 mmHg during or after fluids, peripherally if necessary.
7. Source: examine fully, use bedside ultrasound or imaging only if the patient is stable enough, and book theatre or drainage at the time of diagnosis.
8. Monitor: catheter and hourly urine output, hourly observations, repeat lactate in 2–4 hours.
9. Escalate: discuss with the anaesthetist and intensive care team; decide on the place of care.
10. Review: reassess within the hour and again after source control, and document the plan, the antibiotic review date and the relook plan.`
        }
      ]
    },
    {
      title: 'Antimicrobial Therapy',
      content: `Antibiotics are the only treatment directed at the organism, and the first dose is the most important dose a septic patient receives. The principles are: give it early, give it intravenously, give enough, cover the likely organisms for this source and this patient, and then narrow and stop as soon as the evidence allows.`,
      subsections: [
        {
          title: 'Timing',
          content: `The Surviving Sepsis Campaign 2021 recommends:

- For possible septic shock or a high likelihood of sepsis, give antimicrobials immediately, ideally within one hour of recognition.
- For possible sepsis without shock, perform a rapid assessment of infectious and non-infectious causes, and if concern for infection persists give antimicrobials within three hours.

In the surgical patient with obvious peritonitis or necrotising infection, there is no diagnostic uncertainty to resolve: give the first dose in the emergency room, not on the way to theatre.`
        },
        {
          title: 'Empirical choices by source',
          content: `Local antibiograms must guide choices; the regimens below are common starting points, and doses assume normal renal function in an adult.

| Source | Reasonable empirical regimen | Extra cover when indicated |
|---|---|---|
| Community-acquired peritonitis, mild to moderate | Ceftriaxone 2 g IV daily plus metronidazole 500 mg IV 8-hourly | Amoxicillin-clavulanate is an alternative |
| Severe or hospital-acquired peritonitis, anastomotic leak | Piperacillin-tazobactam 4.5 g IV 6–8-hourly, or meropenem 1 g IV 8-hourly if ESBL risk | Antifungal if recurrent perforation, prolonged antibiotics or Candida in fluid |
| Necrotising soft tissue infection | Broad cover such as piperacillin-tazobactam or a carbapenem, plus clindamycin 600–900 mg IV 8-hourly | Vancomycin or linezolid if MRSA risk |
| Burn wound sepsis | Guided by recent wound and blood cultures; anti-pseudomonal beta-lactam | MRSA cover according to unit flora |
| Cholangitis | Piperacillin-tazobactam, or ceftriaxone plus metronidazole | Biliary drainage is essential |
| Urosepsis | Ceftriaxone, or an aminoglycoside such as gentamicin 5–7 mg/kg IV once daily | Carbapenem if ESBL risk |
| Typhoid perforation | Ceftriaxone plus metronidazole | Fluoroquinolone resistance is widespread; adjust to culture sensitivity, as ceftriaxone-resistant strains have been reported in parts of Asia |

Clindamycin is added in necrotising and streptococcal toxic shock because it suppresses toxin production at the ribosome, independent of bacterial growth phase. The 2021 guidelines suggest adding MRSA cover only when the risk is high, and double Gram-negative cover only when the risk of multidrug resistance is high.`
        },
        {
          title: 'Dosing in sepsis',
          content: `Sepsis changes pharmacokinetics. Capillary leak and fluid resuscitation increase the volume of distribution, so loading doses should be full regardless of renal function. Augmented renal clearance in young patients can produce subtherapeutic levels of renally cleared drugs, while acute kidney injury later in the course causes accumulation. For time-dependent antibiotics such as beta-lactams, prolonged or continuous infusion after a loading dose is suggested by the 2021 guidelines for patients with septic shock. Aminoglycosides are concentration-dependent and are best given once daily. Vancomycin is usually started with a loading dose of about 25–30 mg/kg and adjusted to levels where they are available.`
        },
        {
          title: 'De-escalation and duration',
          content: `- Review the antibiotic prescription every day, and record an indication and a planned review date on the chart.
- Narrow the spectrum once cultures and sensitivities are available and the patient is improving.
- After adequate source control in intra-abdominal infection, a fixed course of about four days was as effective as a longer course in the STOP-IT trial (Sawyer and colleagues, 2015).
- Shorter courses are suggested over longer courses for most infections with good source control; procalcitonin can support the decision to stop.
- Persistent fever or rising inflammatory markers after a short course should prompt a search for an undrained collection, not an automatic escalation to a broader antibiotic.

Antimicrobial stewardship is part of sepsis care. Every unnecessary day of carbapenem selects for resistant organisms in our wards and in our community.`
        }
      ]
    },
    {
      title: 'Source Control: Surgical Principles',
      content: `Source control is the most important intervention a surgeon makes in sepsis. No antibiotic will sterilise an undrained abscess, a leaking anastomosis, an infarcted bowel loop or a limb full of necrotic fascia. The Surviving Sepsis Campaign 2021 recommends that a source requiring emergent control be identified or excluded rapidly and that any required intervention be carried out as soon as medically and logistically practical.`,
      subsections: [
        {
          title: 'The four components',
          content: `| Component | Meaning | Examples |
|---|---|---|
| Drainage | Evacuate an infected collection | Percutaneous drainage of a liver or psoas abscess, incision and drainage, thoracostomy for empyema |
| Debridement | Remove infected or necrotic solid tissue | Necrotising fasciitis, infected pancreatic necrosis, diabetic foot, burn eschar |
| Device removal | Remove infected foreign material | Central lines, urinary catheters, infected mesh, orthopaedic implants |
| Definitive control | Correct the anatomical derangement | Closure or resection of perforated bowel, cholecystectomy, amputation |

The guiding rule is to use the least physiologically damaging intervention that achieves effective control. A well-defined unilocular abscess may need only percutaneous drainage under ultrasound guidance; generalised peritonitis needs laparotomy; necrotising fasciitis needs radical debridement.`
        },
        {
          title: 'Timing of source control',
          content: `The 2016 Surviving Sepsis Campaign guidelines suggested source control within about 6–12 hours of diagnosis where practical; the 2021 guidelines dropped the fixed window and simply say as soon as medically and logistically possible. In practice, aim for the shortest achievable delay in patients with a clearly identified source, and operate immediately in necrotising soft tissue infection, where each hour of delay allows the infection to advance along the fascial plane. Observational data have associated delays in surgical source control beyond this window with higher mortality.

Resuscitation and source control are not sequential steps. The patient is resuscitated while theatre is prepared, and in many cases resuscitation will not succeed until the source is removed. Waiting for a "stable" patient with ongoing faecal peritonitis or spreading necrotising fasciitis is a common and lethal error. The anaesthetist and surgeon should agree a plan that continues resuscitation in theatre.`
        },
        {
          title: 'Damage control surgery in sepsis',
          content: `In the patient with septic shock, acidosis, coagulopathy and hypothermia, prolonged definitive surgery adds physiological insult. Damage control principles apply:

1. Abbreviated first operation: control contamination by resecting or stapling off perforated bowel without anastomosis, wash out the peritoneum, drain collections, and leave the abdomen temporarily closed with a vacuum or Bogotá bag dressing if needed.
2. Physiological restoration in the ICU over the next day or two: warming, correction of coagulopathy and acidosis, ongoing resuscitation and antibiotics.
3. Planned relook with definitive reconstruction, anastomosis or stoma formation, and abdominal closure once the patient has stabilised.

In typhoid perforation with heavy contamination, multiple perforations or a friable ileum, many Nigerian surgeons favour segmental resection or exteriorisation over simple closure, because re-perforation and faecal fistula carry high mortality. In necrotising fasciitis, planned second-look debridement within about 24 hours is routine, and repeated debridement continues until no further necrosis is found. Reconstruction with skin grafts or flaps waits until the wound is clean and the patient's physiology is restored.`
        },
        {
          title: 'Practical points at operation',
          content: `- Send pus and tissue for culture and Gram stain from the deepest part of the wound.
- Mark the extent of debridement on the skin and photograph it for comparison at the relook.
- Excise all non-bleeding, grey or liquefied fascia and muscle back to healthy bleeding tissue; in necrotising infection skin may be preserved if it remains viable over healthy fascia.
- Irrigate generously, but irrigation does not replace debridement.
- Communicate clearly with the family before the operation about the possibility of amputation, stoma or repeated operations.
- Document an operation note that tells the next team exactly what was found, what was removed, and when the relook is due.`
        }
      ]
    },
    {
      title: 'Vasopressors, Inotropes and Corticosteroids',
      content: `When the mean arterial pressure remains below 65 mmHg despite initial fluids, vasopressors are needed. They should not be delayed until the full 30 mL/kg has been given if the patient is profoundly hypotensive, because prolonged hypotension itself worsens organ injury.`,
      subsections: [
        {
          title: 'Choice of vasopressor',
          content: `| Agent | Main action | Usual adult dose | Role |
|---|---|---|---|
| Noradrenaline | Alpha-1 vasoconstriction with modest beta-1 inotropy | About 0.05–0.5 µg/kg/min IV, titrated | First-line in all guidelines |
| Vasopressin | V1 receptor vasoconstriction | 0.03 units/min IV, fixed dose | Added when noradrenaline reaches about 0.25–0.5 µg/kg/min |
| Adrenaline | Alpha and beta agonist | About 0.05–0.5 µg/kg/min IV | Added or substituted when MAP inadequate; raises lactate |
| Dobutamine | Beta-1 inotropy | 2.5–20 µg/kg/min IV | Septic cardiomyopathy with low cardiac output despite adequate MAP |
| Dopamine | Dose-dependent dopaminergic, beta and alpha effects | Not recommended as first-line | More arrhythmias than noradrenaline in trials |

The SOAP II trial (De Backer and colleagues, 2010) found more arrhythmias with dopamine than noradrenaline and a higher mortality with dopamine in the cardiogenic shock subgroup. The VASST trial (Russell and colleagues, 2008) found no overall mortality difference when low-dose vasopressin was added to noradrenaline, but the addition reduces noradrenaline requirements. Phenylephrine is a pure alpha agonist and may reduce cardiac output; it is not recommended as routine.`
        },
        {
          title: 'Peripheral versus central administration',
          content: `The 2021 guidelines suggest starting vasopressors through a peripheral cannula rather than delaying until central access is obtained. Use a large, well-functioning cannula in a proximal vein such as the antecubital fossa, at low-to-moderate concentration, inspect the site frequently for extravasation, and plan central access if the infusion is needed for more than a few hours or at high dose. Extravasated noradrenaline can cause skin necrosis; phentolamine infiltration is the specific antidote where it is available.

Where infusion pumps are scarce, a dedicated burette and careful drop counting allow a controlled infusion, but the risks of bolus or interruption are greater. An arterial line is recommended as soon as practical in patients on vasopressors.`
        },
        {
          title: 'Corticosteroids',
          content: `Corticosteroids have been studied in septic shock for decades with conflicting results.

- The ADRENAL trial (Venkatesh and colleagues, 2018) of hydrocortisone 200 mg/day in ventilated patients with septic shock found no difference in 90-day mortality but faster resolution of shock and shorter ventilation.
- The APROCCHSS trial (Annane and colleagues, 2018) of hydrocortisone plus fludrocortisone found lower 90-day mortality.

The Surviving Sepsis Campaign 2021 suggests intravenous hydrocortisone 200 mg/day, usually given as 50 mg every 6 hours, for adults with septic shock and an ongoing requirement for vasopressor therapy, typically noradrenaline or adrenaline at 0.25 µg/kg/min or more for at least four hours after starting. Hyperglycaemia and hypernatraemia are the usual side effects. Steroids are not indicated in sepsis without shock. Patients on long-term steroids need stress doses whether or not they meet these criteria.`
        },
        {
          title: 'Therapies that did not work',
          content: `Residents should know which treatments failed, because they still appear in practice and in examinations.

| Therapy | Outcome |
|---|---|
| Activated protein C (drotrecogin alfa) | Withdrawn after the PROWESS-SHOCK trial found no benefit |
| Hydroxyethyl starch | Increased renal replacement therapy and mortality |
| Intravenous vitamin C, alone or with thiamine and hydrocortisone | No benefit in randomised trials; SSC 2021 suggests against |
| Sodium bicarbonate for lactic acidosis | Not recommended unless pH 7.2 or lower with moderate or severe acute kidney injury |
| Polymyxin B haemoperfusion | No mortality benefit in the EUPHRATES trial |
| Low-dose dopamine for renal protection | Does not prevent renal failure |`
        }
      ]
    },
    {
      title: 'Organ Support and Supportive Care',
      content: `Once the first hours are over, the patient's survival depends on meticulous supportive care: protecting the lungs, kidneys, gut and skin, preventing secondary infection and thrombosis, feeding, and repeatedly reassessing whether the source has truly been controlled.`,
      subsections: [
        {
          title: 'Respiratory support',
          content: `Sepsis is the commonest cause of the acute respiratory distress syndrome (ARDS). For ventilated patients with sepsis-induced ARDS, use lung-protective ventilation: tidal volume of about 6 mL/kg of predicted body weight, plateau pressure below 30 cmH2O, and appropriate PEEP. Prone positioning for more than 12 hours a day is recommended for moderate to severe ARDS. For hypoxaemic patients not yet intubated, high-flow nasal oxygen is suggested over non-invasive ventilation. In a ward without a ventilator, early recognition of rising oxygen requirement and early transfer or anaesthetic review are critical, because intubating a hypoxic, shocked patient is dangerous and needs preparation.`
        },
        {
          title: 'Renal support',
          content: `Acute kidney injury occurs in a large proportion of patients with septic shock. Avoid nephrotoxins such as aminoglycoside courses longer than necessary, non-steroidal anti-inflammatory drugs and unnecessary contrast. Maintain perfusion pressure, adjust drug doses to renal function, and monitor potassium closely. Renal replacement therapy, either continuous or intermittent, is used for the usual indications: refractory hyperkalaemia, severe acidosis, fluid overload unresponsive to diuretics and uraemic complications. The 2021 guidelines suggest against starting renal replacement therapy solely for a rise in creatinine or oliguria without these indications. Where haemodialysis is unavailable, peritoneal dialysis is a practical option in many patients, although it may be difficult after laparotomy.`
        },
        {
          title: 'Blood products and coagulation',
          content: `The TRISS trial (Holst and colleagues, 2014) found no difference in mortality between transfusion thresholds of 7 g/dL and 9 g/dL in septic shock, and a restrictive threshold of 7 g/dL is recommended in most adults. Patients with active bleeding, acute myocardial ischaemia or severe hypoxaemia are exceptions. Platelets and plasma are given for bleeding or before procedures, not to correct laboratory values in a non-bleeding patient. Erythropoietin is not recommended for anaemia of sepsis.`
        },
        {
          title: 'Glucose, nutrition and prophylaxis',
          content: `| Element | Recommendation |
|---|---|
| Glucose | Start insulin when glucose is 10 mmol/L (180 mg/dL) or more; target about 8–10 mmol/L (144–180 mg/dL); avoid hypoglycaemia |
| Nutrition | Early enteral feeding, within about 72 hours, if the gut can be used |
| Venous thromboembolism | Pharmacological prophylaxis, preferably low molecular weight heparin, unless contraindicated |
| Stress ulcer prophylaxis | Proton pump inhibitor or H2 antagonist in patients with risk factors for gastrointestinal bleeding |
| Pressure injury | Two-hourly turning, pressure-relieving surfaces, skin inspection |
| Sedation | Minimise; daily interruption in ventilated patients |
| Lines and catheters | Daily review of need; remove when no longer required |

The NICE-SUGAR trial (2009) found higher mortality with intensive glucose control targeting 4.5–6.0 mmol/L than with a conventional target, largely because of hypoglycaemia. Tight control is therefore no longer recommended.`
        },
        {
          title: 'Reassessment and the failure to improve',
          content: `A septic surgical patient who fails to improve, or who improves and then deteriorates, has an uncontrolled source until proven otherwise. Look for an undrained collection, a new anastomotic leak, residual necrosis, an infected line, a resistant organism, an antibiotic dose that is too low, or a new hospital-acquired infection such as pneumonia, urinary infection or Clostridioides difficile colitis. Re-examine the wound and the abdomen daily, repeat imaging when needed, and be ready to return to theatre. A relook laparotomy that finds nothing is far less harmful than one that is performed too late.`
        }
      ]
    },
    {
      title: 'Complications, Prognosis and Recovery',
      content: `Sepsis is not over when the patient leaves the ICU or the ward. Survivors have high rates of readmission, late death, physical disability and cognitive and psychological problems, a cluster sometimes called post-sepsis syndrome.`,
      subsections: [
        {
          title: 'Complications',
          content: `| Complication | Key points |
|---|---|
| Acute respiratory distress syndrome | Lung-protective ventilation, prone positioning, conservative fluids once shock resolves |
| Acute kidney injury | Avoid nephrotoxins, renal replacement for standard indications |
| Disseminated intravascular coagulation | Treat the cause; blood products for bleeding |
| Septic cardiomyopathy | Usually reversible; dobutamine if low output persists |
| Critical illness polyneuropathy and myopathy | Weakness, difficult weaning; early mobilisation |
| Peripheral gangrene | From DIC and vasopressors; demarcation before amputation where possible |
| Abdominal compartment syndrome | After massive fluid and laparotomy; measure bladder pressure |
| Secondary infections | Ventilator-associated pneumonia, line infection, fungal infection |
| Delirium | Common; minimise sedatives, maintain sleep and orientation |

Symmetrical peripheral gangrene of fingers and toes may follow septic shock, particularly in meningococcal and streptococcal sepsis and with high-dose vasopressors. Unless the gangrene is wet and infected, it is usually wise to wait for demarcation before amputation, because the eventual level is often more distal than first feared.`
        },
        {
          title: 'Prognosis',
          content: `Mortality depends on the severity of organ dysfunction, age, comorbidity, the source and, above all, the speed and adequacy of treatment. The SOFA score at presentation and its change over the first 48–72 hours both predict outcome: a rising SOFA score despite treatment is ominous. Persistent hyperlactataemia, the need for multiple vasopressors and failure of source control are all associated with death. Abdominal sources and necrotising soft tissue infection carry high mortality when control is delayed. Many survivors have reduced quality of life a year later, with muscle weakness, fatigue, memory and concentration difficulties, anxiety, depression and post-traumatic stress.`
        },
        {
          title: 'Rehabilitation and follow-up',
          content: `- Begin mobilisation and physiotherapy as early as the patient's physiology allows.
- Screen for nutritional deficits and continue nutritional support after discharge.
- Review medicines, renal function and wounds at follow-up.
- Explain to the patient and family that fatigue, poor sleep, low mood and memory problems are common after sepsis and usually improve.
- Plan reconstruction of large debridement defects, stoma reversal or amputation rehabilitation once the patient has recovered.
- Recognise that readmission with recurrent infection is common in the months after discharge, and counsel patients to return early.`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `Children, pregnant and postpartum women, the elderly and the burned patient differ in their physiology, their presentation and the evidence base for treatment. The core principles remain the same: recognise early, give antibiotics promptly, resuscitate thoughtfully and control the source.`,
      subsections: [
        {
          title: 'Children',
          content: `Children compensate for shock well and then decompensate suddenly; hypotension is a late, pre-terminal sign. Tachycardia, tachypnoea, prolonged capillary refill, cool peripheries, altered consciousness and reduced urine output are the important early signs.

The Phoenix Sepsis Criteria, published by Schlapbach and colleagues in JAMA in 2024 after an international consensus, define paediatric sepsis as suspected infection with a Phoenix Sepsis Score of 2 points or more, scored across respiratory, cardiovascular, coagulation and neurological systems. Septic shock is sepsis with at least one cardiovascular point. These criteria replaced the 2005 paediatric SIRS-based definitions.

The Surviving Sepsis Campaign paediatric guidelines (Weiss and colleagues, 2020) recommend antibiotics within one hour for septic shock and within three hours for sepsis without shock. In health systems with intensive care available, up to 40–60 mL/kg of fluid may be given in boluses of 10–20 mL/kg over the first hour, titrated to perfusion and stopped if signs of overload appear. In health systems without intensive care, the guidelines advise against bolus fluids in children who are not hypotensive, and for those with hypotension up to 40 mL/kg in boluses of 10–20 mL/kg over the first hour.

This caution comes from the FEAST trial (Maitland and colleagues, NEJM 2011), conducted in Kenya, Tanzania and Uganda. In febrile children with impaired perfusion but without hypotension, fluid boluses of albumin or saline increased 48-hour mortality compared with no bolus. Adrenaline or noradrenaline is preferred over dopamine for fluid-refractory shock. Check glucose in every sick child, and treat hypoglycaemia promptly.`
        },
        {
          title: 'Pregnancy and the puerperium',
          content: `Maternal sepsis is a leading direct cause of maternal death worldwide and in Nigeria, frequently associated with unsafe abortion, prolonged labour, prolonged rupture of membranes, retained products of conception and caesarean section. Normal pregnancy raises heart rate and white cell count and lowers blood pressure, which makes both SIRS and qSOFA less reliable; obstetric-modified early warning charts are preferred.

Management follows the same principles with additional points:

- Position the woman with left lateral tilt after about 20 weeks to relieve aortocaval compression.
- Evacuate retained products, drain pelvic abscesses and, rarely, perform hysterectomy for uncontrolled uterine sepsis such as myometrial necrosis or gas gangrene.
- Group A streptococcus causes rapidly progressive puerperal sepsis and toxic shock; add clindamycin to broad-spectrum cover.
- Avoid tetracyclines and fluoroquinolones in pregnancy where alternatives exist, but never withhold effective antibiotics from a mother in septic shock.
- Monitor the fetus, but resuscitate the mother first: maternal resuscitation is fetal resuscitation.
- Involve obstetricians, anaesthetists and neonatologists early.`
        },
        {
          title: 'The elderly',
          content: `Older patients present atypically: confusion, falls, reduced mobility, hypothermia and anorexia are common, while fever and leucocytosis may be absent. Comorbidity, polypharmacy (beta-blockers, diuretics, anticoagulants) and frailty increase risk. Pre-existing hypertension may mean that a "normal" blood pressure represents relative hypotension. Early, honest discussion of goals of care with the patient and family is part of good management, but age alone must never be the reason to withhold antibiotics, resuscitation or source control.`
        },
        {
          title: 'The burned patient',
          content: `Burn patients have a persistent hypermetabolic and inflammatory state: tachycardia, tachypnoea and fever are expected after a major burn, so standard SIRS and sepsis criteria perform poorly. The American Burn Association consensus of 2007 (Greenhalgh and colleagues) proposed burn-specific triggers, including progressive tachycardia and tachypnoea, temperature above 39 °C or below 36.5 °C, progressive thrombocytopenia, hyperglycaemia without diabetes and inability to continue enteral feeding.

Signs of burn wound infection include conversion of partial-thickness to full-thickness injury, discoloured or black patches, green pigmentation suggesting Pseudomonas, rapid eschar separation, graft loss and erythema spreading into unburned skin. Quantitative tissue biopsy and histology are the reference standard where available. The cornerstone of prevention is early excision and grafting of deep burns, combined with topical antimicrobials, strict infection control and early enteral feeding. Topical silver sulfadiazine does not replace excision, and prophylactic systemic antibiotics are not recommended routinely.`
        }
      ]
    },
    {
      title: 'Sepsis Care in Resource-Limited Settings',
      content: `Most of the evidence for sepsis care comes from well-resourced intensive care units. The challenge in many Nigerian hospitals is to apply its principles with limited monitoring, intermittent laboratory services, few ICU beds and patients who pay for every drug and test. Good outcomes are still possible if the basics are done reliably and quickly.`,
      subsections: [
        {
          title: 'What matters most and costs least',
          content: `- **Recognition.** Train nurses and doctors to count the respiratory rate, use an early warning chart and escalate. This costs almost nothing.
- **Antibiotics within the hour.** Keep an emergency sepsis box in the emergency room and theatre with first doses of ceftriaxone, metronidazole and gentamicin, cannulae, giving sets, culture bottles and crystalloid, so that treatment does not wait for relatives to buy drugs.
- **Measured fluids.** Use balanced crystalloid if available, saline if not, in boluses with reassessment, and stop when signs of overload appear.
- **Early source control.** Book theatre at the time of diagnosis, not after the patient has "stabilised".
- **Simple monitoring.** Hourly pulse, blood pressure, respiratory rate, saturation, capillary refill, mental state and urine output via catheter on a clear chart.
- **Lactate and glucose at the bedside.** Point-of-care meters are inexpensive and change management.
- **Bedside ultrasound.** Find collections, assess the inferior vena cava and lungs, and guide drainage.`
        },
        {
          title: 'Vasopressors without an ICU',
          content: `Where no ICU bed is available, carefully monitored peripheral noradrenaline in a high-dependency area of the ward can be lifesaving, following a written local protocol that specifies concentration, cannula site checks and observation frequency. If noradrenaline is unavailable, adrenaline infusion is an acceptable alternative. Dopamine is less desirable but may be the only agent available; if used, monitor for arrhythmias. Every hospital should agree in advance which ward areas may run vasopressor infusions and who supervises them.`
        },
        {
          title: 'Antimicrobial resistance and stewardship',
          content: `Nigeria, like many low- and middle-income countries, faces rising resistance, and the WHO Global Antimicrobial Resistance and Use Surveillance System (GLASS) and Nigeria's National Action Plan on antimicrobial resistance both emphasise surveillance and stewardship. Practical steps for a surgical unit include:

1. Send cultures before antibiotics whenever possible, so that the next patient's empirical choice is informed by local data.
2. Compile a simple unit antibiogram from culture results each year.
3. Reserve carbapenems for proven or strongly suspected resistant infection.
4. Stop antibiotics when infection is excluded or source control is complete and the planned course is finished.
5. Practise hand hygiene, aseptic line care and proper wound care to prevent hospital-acquired sepsis.`
        },
        {
          title: 'Communication, cost and transfer',
          content: `Septic patients and their families face sudden and large costs. Explain clearly and early what is needed, why delay is dangerous, and which items are most urgent. Social welfare units, hospital emergency drug funds and health insurance schemes can help where they exist. When transfer to a centre with intensive care is required, stabilise first as far as possible, start antibiotics and fluids before departure, send a clear written summary, and ensure that the receiving team has accepted the patient. A septic patient who arrives at a tertiary centre without antibiotics, cultures or a referral letter has lost precious hours.`
        }
      ]
    }
  ],
  keyPoints: [
    'Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection, operationalised as suspected infection plus an acute rise in SOFA score of 2 points or more',
    'Septic shock is sepsis requiring vasopressors to keep MAP at or above 65 mmHg with lactate above 2 mmol/L despite adequate fluid resuscitation, and carries a hospital mortality above 40%',
    'qSOFA predicts poor outcome but is too insensitive to be used alone for screening; early warning scores such as NEWS2 are preferred',
    'The Hour-1 bundle is lactate, blood cultures, broad-spectrum antibiotics, 30 mL/kg crystalloid for hypotension or lactate of 4 mmol/L or more, and vasopressors for persistent hypotension',
    'Give antibiotics within one hour when shock or probable sepsis is present; each hour of delay is associated with higher mortality',
    'Balanced crystalloids are preferred over saline, albumin may be added after large volumes, and starches must not be used',
    'Give fluid in boluses with reassessment after each; stop when perfusion is restored or signs of overload appear, and start vasopressors early',
    'Noradrenaline is the first-line vasopressor; add vasopressin when noradrenaline requirements are high and consider hydrocortisone 200 mg/day for persisting vasopressor need',
    'Source control by drainage, debridement, device removal and definitive repair is the decisive treatment in surgical sepsis and should not wait for full stabilisation',
    'Damage control surgery and planned relooks protect the physiologically exhausted patient with heavy contamination or necrotising infection',
    'In African children without hypotension, FEAST showed fluid boluses increased mortality; follow the paediatric guidance for settings without intensive care',
    'A septic patient who fails to improve has an uncontrolled source until proven otherwise'
  ],
  examTips: [
    'Quote Sepsis-3 precisely: "life-threatening organ dysfunction caused by a dysregulated host response to infection", and state the operational criteria for sepsis and septic shock separately',
    'Be able to list the six SOFA systems and the three qSOFA components from memory, and explain why qSOFA is not a diagnostic or screening criterion',
    'Know the landmark trials by name and finding: Rivers, ProCESS, ARISE, ProMISe, FEAST, SMART, SEPSISPAM, VASST, ADRENAL, APROCCHSS, TRISS and NICE-SUGAR',
    'In a viva on a septic surgical patient, structure your answer as resuscitation, antibiotics, source control and organ support, and say that these run in parallel',
    'When asked about necrotising fasciitis, emphasise that the diagnosis is clinical and surgical, that LRINEC has poor sensitivity, and that clindamycin is added for toxin suppression',
    'Explain the mechanism of raised lactate in sepsis beyond hypoxia, including adrenergic aerobic glycolysis and reduced clearance',
    'Relate your answers to local practice: typhoid perforation, late presentation, limited ICU beds and antimicrobial resistance are expected in WACS and NPMCN answers'
  ],
  clinicalPearls: [
    'The respiratory rate is the vital sign most often omitted and most often abnormal early in sepsis; count it for a full minute',
    'New confusion in an elderly surgical patient is sepsis until proven otherwise',
    'Give the first antibiotic dose in the emergency room, not on the way to theatre',
    'Pain out of proportion to the visible signs, with oedema beyond the erythema, is necrotising infection until the fascia has been seen',
    'A patient who improves and then deteriorates on the fifth to seventh postoperative day after bowel surgery has an anastomotic leak until proven otherwise',
    'Peripheral noradrenaline through a good proximal cannula is safer than prolonged hypotension while waiting for central access',
    'A positive malaria test does not exclude bacterial sepsis in a febrile, shocked surgical patient',
    'Mark the margins of debridement on the skin and photograph them, so the relook team can judge progression'
  ],
  commonMistakes: [
    'Waiting for culture results, imaging or a "stable" patient before giving antibiotics or proceeding to source control',
    'Continuing fluid boluses in a patient who has stopped responding and is developing pulmonary oedema, instead of starting a vasopressor',
    'Using qSOFA or SIRS alone to rule out sepsis in a patient with obvious organ dysfunction',
    'Relying on central venous pressure to judge fluid responsiveness',
    'Escalating antibiotics repeatedly in a febrile postoperative patient instead of searching for an undrained collection',
    'Giving routine bolus fluids to febrile children with poor perfusion but no hypotension in a setting without intensive care',
    'Treating a raised lactate as proof of hypovolaemia and giving fluid without reassessing perfusion',
    'Reducing the first antibiotic dose because of acute kidney injury; loading doses should be full'
  ],
  references: [
    'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
    'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.',
    'Levy MM, Evans LE, Rhodes A. The Surviving Sepsis Campaign Bundle: 2018 update. Crit Care Med. 2018;46(6):997–1000.',
    'Rudd KE, Johnson SC, Agesa KM, et al. Global, regional, and national sepsis incidence and mortality, 1990–2017: analysis for the Global Burden of Disease Study. Lancet. 2020;395(10219):200–211.',
    'Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.',
    'Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign international guidelines for the management of septic shock and sepsis-associated organ dysfunction in children. Pediatr Crit Care Med. 2020;21(2):e52–e106.',
    'Schlapbach LJ, Watson RS, Sorce LR, et al. International consensus criteria for pediatric sepsis and septic shock. JAMA. 2024;331(8):665–674.',
    'Rivers E, Nguyen B, Havstad S, et al. Early goal-directed therapy in the treatment of severe sepsis and septic shock. N Engl J Med. 2001;345(19):1368–1377.',
    'Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults. N Engl J Med. 2018;378(9):829–839.',
    'Annane D, Renault A, Brun-Buisson C, et al. Hydrocortisone plus fludrocortisone for adults with septic shock. N Engl J Med. 2018;378(9):809–818.',
    'Venkatesh B, Finfer S, Cohen J, et al. Adjunctive glucocorticoid therapy in patients with septic shock. N Engl J Med. 2018;378(9):797–808.',
    'Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.',
    'Wong CH, Khin LW, Heng KS, et al. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535–1541.',
    'World Health Organization. Statement on maternal sepsis. Geneva: WHO; 2017.',
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old man is reviewed on the surgical ward with cellulitis of the leg. Temperature is 38.6 °C, pulse 104/min, respiratory rate 20/min, blood pressure 124/78 mmHg and GCS 15. Platelets, bilirubin, creatinine and oxygen saturation are normal. Which statement best describes his condition under Sepsis-3?`,
      options: [
        `He has sepsis because he meets the SIRS criteria with a documented infection`,
        `He has infection without sepsis because there is no new organ dysfunction`,
        `He has septic shock because his heart rate exceeds 100 beats per minute`,
        `He has sepsis because his qSOFA score is at least 1 point`,
        `He has severe sepsis because he has fever and tachycardia with cellulitis`
      ],
      correctAnswer: 1,
      explanation: `Sepsis-3 requires suspected infection plus an acute rise in SOFA score of 2 points or more. This man has infection and SIRS features but normal organ function, so he has infection without sepsis. SIRS criteria no longer define sepsis because they lack specificity. Septic shock requires vasopressors and raised lactate. qSOFA is a prognostic prompt, not a diagnostic criterion, and he scores zero anyway. "Severe sepsis" was abandoned in 2016. He still needs antibiotics and close observation for deterioration.`
    },
    {
      id: 'q2',
      question: `A 60-year-old woman has faecal peritonitis after an anastomotic leak. After 30 mL/kg of Hartmann's solution and noradrenaline 0.2 µg/kg/min, her MAP is 67 mmHg. Which additional finding confirms that she meets the Sepsis-3 definition of septic shock?`,
      options: [
        `Platelet count of 90 × 10⁹/L`,
        `Urine output of 0.3 mL/kg/h over the last two hours`,
        `Positive blood culture growing Escherichia coli`,
        `Serum lactate of 3.4 mmol/L`,
        `Temperature of 39.2 °C with rigors`
      ],
      correctAnswer: 3,
      explanation: `Septic shock under Sepsis-3 needs both a vasopressor requirement to maintain MAP of 65 mmHg or more and a lactate above 2 mmol/L despite adequate fluid resuscitation. She already needs noradrenaline, so a lactate of 3.4 mmol/L completes the definition. Thrombocytopenia and oliguria are organ dysfunctions that raise her SOFA score but are not part of the shock definition. Bacteraemia is neither necessary nor sufficient. Fever is a non-specific inflammatory sign.`
    },
    {
      id: 'q3',
      question: `A 72-year-old man is two days after a Hartmann procedure. He is newly confused, respiratory rate 24/min, systolic BP 96 mmHg. The house officer notes that his "qSOFA is positive" and asks what this means. What is the most accurate response?`,
      options: [
        `It identifies a patient with suspected infection at higher risk of death and should prompt urgent assessment for organ dysfunction`,
        `It confirms the diagnosis of sepsis and replaces the need to calculate a SOFA score`,
        `It confirms septic shock and mandates immediate vasopressor therapy`,
        `It is the recommended single screening tool for sepsis on surgical wards`,
        `It indicates that bacteraemia is likely and blood cultures will be positive`
      ],
      correctAnswer: 0,
      explanation: `qSOFA (respiratory rate of 22 or more, altered mentation, systolic pressure of 100 mmHg or less) identifies patients with suspected infection who are at higher risk of poor outcome, and should prompt urgent assessment for organ dysfunction and treatment. It does not diagnose sepsis, which requires a SOFA rise of 2 or more. It does not define shock, which needs vasopressors and raised lactate. The 2021 guidelines recommend against qSOFA alone for screening. It does not predict culture positivity.`
    },
    {
      id: 'q4',
      question: `During a ward round you are asked why lactate is raised in a septic patient whose blood pressure, capillary refill and urine output have all normalised after resuscitation. Which mechanism best explains persistent hyperlactataemia in this situation?`,
      options: [
        `Ongoing occult haemorrhage from the surgical site`,
        `Excess chloride from the resuscitation fluid`,
        `Laboratory error from haemolysis of the sample`,
        `Lactate production by bacteria in the bloodstream`,
        `Adrenergic stimulation of aerobic glycolysis with reduced hepatic clearance`
      ],
      correctAnswer: 4,
      explanation: `In sepsis lactate rises not only from tissue hypoxia but also from catecholamine-driven aerobic glycolysis in skeletal muscle (via Na/K-ATPase activity) and from reduced hepatic clearance. This explains persistent hyperlactataemia when macro-perfusion is restored. Occult bleeding would usually produce other signs of hypovolaemia. Chloride causes hyperchloraemic acidosis, not hyperlactataemia. Haemolysis mainly affects potassium. Bacterial lactate production in blood is not a clinically significant source.`
    },
    {
      id: 'q5',
      question: `A 30-year-old man presents with generalised peritonitis from typhoid ileal perforation. BP 82/50 mmHg, pulse 128/min, lactate 5.1 mmol/L. Blood cultures have been taken. Which action should accompany the first antibiotic dose within the first hour?`,
      options: [
        `Wait for an abdominal CT scan before starting fluids`,
        `Insert a central venous catheter and target a CVP of 8–12 mmHg before giving fluid`,
        `Begin rapid crystalloid resuscitation of up to 30 mL/kg in boluses with reassessment`,
        `Give 500 mL of hydroxyethyl starch to restore volume quickly`,
        `Give intravenous sodium bicarbonate to correct the lactic acidosis`
      ],
      correctAnswer: 2,
      explanation: `Hypotension with lactate above 4 mmol/L meets the bundle indication for rapid crystalloid of up to 30 mL/kg, preferably balanced, given in boluses with reassessment. Imaging must not delay resuscitation, and the clinical source here is obvious. Protocolised CVP targets added nothing in ProCESS, ARISE and ProMISe, and CVP is a poor guide to fluid responsiveness. Starches increased renal failure and death. Bicarbonate is not recommended for lactic acidosis unless pH is 7.2 or lower with significant kidney injury.`
    },
    {
      id: 'q6',
      question: `A 55-year-old woman with cholangitis has received 2 litres of Hartmann's solution. Her MAP is now 58 mmHg, respiratory rate has risen from 24 to 32/min, SpO2 has fallen to 89% on oxygen and there are new bibasal crepitations. What is the best next step?`,
      options: [
        `Start noradrenaline to achieve a MAP of 65 mmHg and stop further boluses`,
        `Give a further 1 litre crystalloid bolus over 15 minutes`,
        `Give 20% albumin 500 mL and furosemide together`,
        `Start dopamine at 10 µg/kg/min through a peripheral cannula`,
        `Accept the MAP because she is likely to improve after ERCP`
      ],
      correctAnswer: 0,
      explanation: `She remains hypotensive but now shows signs of fluid overload: rising respiratory rate, falling saturation and crepitations. Further boluses would worsen pulmonary oedema, so noradrenaline, the first-line vasopressor, should be started to restore a MAP of 65 mmHg. Albumin plus furosemide does not treat vasodilatation. Dopamine causes more arrhythmias and is not first-line. Accepting hypotension while awaiting biliary drainage risks further organ injury; drainage and vasopressor support should run together.`
    },
    {
      id: 'q7',
      question: `A 40-year-old man with septic shock from a perianal abscess is hypotensive despite 2.5 litres of crystalloid. Central venous access will take at least an hour to arrange. A good 18G cannula is in the antecubital fossa. What is the best approach?`,
      options: [
        `Continue crystalloid boluses until central access is obtained`,
        `Give intermittent boluses of undiluted adrenaline through the cannula`,
        `Start dilute noradrenaline through the peripheral cannula with frequent site checks`,
        `Delay vasopressors until an arterial line is in place`,
        `Start phenylephrine as it is safe peripherally and first-line in sepsis`
      ],
      correctAnswer: 2,
      explanation: `The 2021 guidelines suggest starting vasopressors peripherally rather than delaying until central access is available. A large proximal cannula, dilute infusion and frequent inspection for extravasation make this reasonably safe, with central access planned if needed. Continuing boluses in a non-responder risks overload. Undiluted adrenaline boluses cause dangerous swings. An arterial line is desirable but must not delay treatment of hypotension. Phenylephrine is not first-line and may reduce cardiac output.`
    },
    {
      id: 'q8',
      question: `A 50-year-old man with septic shock after laparotomy for perforated duodenal ulcer is on noradrenaline 0.35 µg/kg/min for six hours, with MAP 63 mmHg. Source control has been achieved. Echocardiography shows good ventricular function. Which is the most appropriate addition?`,
      options: [
        `Dobutamine 10 µg/kg/min`,
        `Dopamine 5 µg/kg/min for renal protection`,
        `Intravenous vitamin C with thiamine`,
        `Sodium bicarbonate infusion`,
        `Vasopressin 0.03 units/min and intravenous hydrocortisone 50 mg 6-hourly`
      ],
      correctAnswer: 4,
      explanation: `With noradrenaline above about 0.25 µg/kg/min and an inadequate MAP, the guidelines suggest adding vasopressin rather than escalating noradrenaline alone, and suggest hydrocortisone 200 mg/day for persisting vasopressor need of at least four hours. Dobutamine is for low cardiac output, which echocardiography has excluded. Low-dose dopamine does not protect the kidneys. Vitamin C showed no benefit in trials. Bicarbonate does not improve haemodynamics in lactic acidosis.`
    },
    {
      id: 'q9',
      question: `A 35-year-old diabetic presents with a painful swollen thigh after a minor injection. The skin shows only mild erythema, but the pain is severe and there is tense oedema extending beyond the redness. BP 92/60 mmHg. His LRINEC score is 4. What is the most appropriate management?`,
      options: [
        `Admit for intravenous antibiotics and repeat LRINEC in 24 hours`,
        `Resuscitate, start broad-spectrum antibiotics with clindamycin, and perform urgent surgical exploration`,
        `Request MRI of the thigh before deciding on surgery`,
        `Elevate the limb and give oral flucloxacillin`,
        `Aspirate the thigh with a needle and await Gram stain`
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion to the signs, tense oedema beyond the erythema and systemic toxicity strongly suggest necrotising soft tissue infection. LRINEC has poor sensitivity, and a low score must not override clinical suspicion. The patient needs resuscitation, broad antibiotics with clindamycin for toxin suppression, and urgent exploration, which is both diagnostic and therapeutic. Waiting 24 hours or for MRI allows spread along the fascia. Oral antibiotics and needle aspiration are inadequate.`
    },
    {
      id: 'q10',
      question: `At the first debridement of necrotising fasciitis of the abdominal wall, a 48-year-old woman has extensive grey non-bleeding fascia removed. She remains on noradrenaline in the ICU. When should she return to theatre?`,
      options: [
        `Only if the wound becomes offensive`,
        `After seven days, when the wound is ready for skin grafting`,
        `When cultures confirm the organism`,
        `At a planned relook within about 24 hours, with further debridement until no necrosis remains`,
        `Only once vasopressors have been weaned off completely`
      ],
      correctAnswer: 3,
      explanation: `Necrotising infection often progresses beyond the first margins, so a planned relook within about 24 hours, and repeated debridement until no necrotic tissue remains, is standard. Waiting for odour, culture results or vasopressor weaning allows hidden progression and perpetuates shock; ongoing vasopressor need may itself signal residual necrosis. Reconstruction is deferred until the wound is clean and physiology restored, but seven days without inspection is far too long in the acute phase.`
    },
    {
      id: 'q11',
      question: `A 65-year-old man has septic shock from faecal peritonitis due to a perforated sigmoid carcinoma. Lactate is 7 mmol/L, pH 7.15, temperature 35.2 °C and INR 1.9 despite resuscitation in theatre. What is the most appropriate operative strategy?`,
      options: [
        `Anterior resection with primary anastomosis and covering ileostomy`,
        `Subtotal colectomy with ileorectal anastomosis`,
        `Abbreviated laparotomy with resection, washout, no anastomosis and planned relook`,
        `Laparoscopic lavage alone without resection`,
        `Defer surgery until the lactate normalises in the ICU`
      ],
      correctAnswer: 2,
      explanation: `Acidosis, hypothermia and coagulopathy indicate exhausted physiology, so damage control is appropriate: control contamination by resecting the perforated segment, wash out, avoid anastomosis, leave a temporary closure if needed and plan a relook after ICU restoration. Primary anastomosis in this state risks leak. Subtotal colectomy is longer and unnecessary. Lavage alone leaves a perforated tumour in place. Deferring surgery leaves the source uncontrolled, and lactate will not normalise until it is removed.`
    },
    {
      id: 'q12',
      question: `A 28-year-old woman has a well-defined 7 cm unilocular liver abscess on ultrasound, with fever and hypotension responding to fluids. She has no peritonitis. What is the preferred method of source control?`,
      options: [
        `Ultrasound-guided percutaneous drainage`,
        `Emergency laparotomy and open drainage`,
        `Antibiotics alone for six weeks without drainage`,
        `Right hepatectomy`,
        `Laparoscopic cholecystectomy`
      ],
      correctAnswer: 0,
      explanation: `Source control should use the least physiologically damaging intervention that achieves control. A well-defined unilocular abscess is ideally drained percutaneously under ultrasound guidance, with antibiotics. Laparotomy is reserved for rupture, failure of percutaneous drainage or complex collections. Antibiotics alone are inappropriate for a large pyogenic abscess in a septic, hypotensive patient. Hepatectomy is excessive. Cholecystectomy does not drain a liver abscess. In amoebic abscess, aspiration is used selectively alongside metronidazole.`
    },
    {
      id: 'q13',
      question: `A 58-year-old man in septic shock has a creatinine of 320 µmol/L and oliguria. You plan piperacillin-tazobactam. The pharmacist asks about the first dose. What is the best advice?`,
      options: [
        `Halve the first dose because of renal failure`,
        `Withhold antibiotics until renal function is reassessed`,
        `Give the first dose orally to avoid nephrotoxicity`,
        `Switch to gentamicin because it is less renally cleared`,
        `Give a full loading dose and adjust subsequent doses to renal function`
      ],
      correctAnswer: 4,
      explanation: `Capillary leak and fluid resuscitation increase the volume of distribution in sepsis, so the loading dose should be full regardless of renal function. Subsequent doses or intervals are adjusted to renal clearance. Halving the first dose risks subtherapeutic levels at the most critical time. Withholding antibiotics in septic shock is dangerous. Oral therapy is unreliable in shock with gut hypoperfusion. Gentamicin is renally cleared and nephrotoxic, making it a poor choice here.`
    },
    {
      id: 'q14',
      question: `A 33-year-old man had laparotomy for perforated appendicitis with generalised peritonitis, with complete source control. He is afebrile and eating by the third postoperative day. How long should antibiotics continue?`,
      options: [
        `Until the white cell count is completely normal, regardless of duration`,
        `For about four days after source control, then stop if he remains well`,
        `For a fixed fourteen days intravenously`,
        `Until the wound sutures are removed`,
        `For six weeks orally to prevent recurrence`
      ],
      correctAnswer: 1,
      explanation: `The STOP-IT trial showed that about four days of antibiotics after adequate source control in complicated intra-abdominal infection was as effective as continuing until physiological abnormalities resolved. Current guidelines favour shorter courses with good source control. Waiting for a normal white cell count prolongs exposure without benefit. Fourteen days and six weeks are unnecessarily long and promote resistance. Suture removal is unrelated to infection control.`
    },
    {
      id: 'q15',
      question: `A 46-year-old woman is on the ninth day after a right hemicolectomy, treated with antibiotics for a presumed chest infection. She has persistent fever, ileus and rising CRP despite changing to meropenem, but she is haemodynamically stable and her abdomen is soft. What is the most appropriate next step?`,
      options: [
        `Add vancomycin and an antifungal agent`,
        `Stop antibiotics for 48 hours and repeat cultures`,
        `Give intravenous hydrocortisone for presumed adrenal insufficiency`,
        `Request contrast-enhanced CT of the abdomen to look for a leak or collection`,
        `Start total parenteral nutrition and observe`
      ],
      correctAnswer: 3,
      explanation: `A septic patient who fails to improve after bowel surgery has an uncontrolled source until proven otherwise, most likely an anastomotic leak or intra-abdominal collection. Contrast CT is the most useful test in a stable patient and allows planning of drainage or relaparotomy. Escalating antibiotics repeatedly without finding the source is a classic error. Stopping antibiotics risks deterioration. Adrenal insufficiency is unlikely without steroid exposure. Parenteral nutrition does not address the problem.`
    },
    {
      id: 'q16',
      question: `A 4-year-old girl at a district hospital without intensive care has fever, cold peripheries, capillary refill of 4 seconds and tachycardia, but a normal blood pressure for age. She is alert. Malaria test is negative. What is the most appropriate fluid management alongside antibiotics?`,
      options: [
        `Give 20 mL/kg saline bolus and repeat to 60 mL/kg in the first hour`,
        `Give 20 mL/kg 5% albumin bolus over 30 minutes`,
        `Give 40 mL/kg Ringer's lactate over the first hour`,
        `Start dopamine peripherally without fluids`,
        `Avoid bolus fluids and give maintenance fluids with close monitoring`
      ],
      correctAnswer: 4,
      explanation: `The paediatric Surviving Sepsis Campaign guidance for settings without intensive care advises against bolus fluids in children who are not hypotensive, based on FEAST, where boluses of saline or albumin in African children with impaired perfusion but no hypotension increased mortality. Maintenance fluids, antibiotics within the hour, glucose check and close monitoring are appropriate. Boluses up to 40 mL/kg are reserved for hypotension in such settings. Dopamine is not preferred and fluids are not contraindicated.`
    },
    {
      id: 'q17',
      question: `A 26-year-old woman, five days after a home delivery, has fever, foul lochia, a tender bulky uterus, BP 84/50 mmHg and lactate 4.5 mmol/L. Ultrasound shows retained products. Antibiotics and fluids have started. What is the most important additional step?`,
      options: [
        `Evacuation of retained products of conception as soon as she is resuscitated`,
        `Oxytocin infusion alone and review in 48 hours`,
        `Total abdominal hysterectomy as the first procedure`,
        `Await blood culture results before any procedure`,
        `Oral antibiotics and discharge with follow-up`
      ],
      correctAnswer: 0,
      explanation: `Retained products are the source and must be removed promptly as part of source control, alongside broad-spectrum antibiotics (with clindamycin if group A streptococcus is suspected) and resuscitation. Oxytocin alone does not reliably evacuate infected tissue. Hysterectomy is reserved for uncontrolled uterine sepsis such as myometrial necrosis, not used first. Waiting for cultures delays source control. Oral treatment and discharge are inappropriate for a woman in septic shock.`
    },
    {
      id: 'q18',
      question: `A 38-year-old man with 40% total body surface area burns is on the sixth day after injury. He has had tachycardia and fever since admission. Which finding most strongly suggests burn wound infection?`,
      options: [
        `Temperature of 38.4 °C`,
        `Heart rate of 115/min`,
        `Conversion of a partial-thickness area to full thickness with dark discolouration`,
        `White cell count of 13 × 10⁹/L`,
        `Respiratory rate of 22/min`
      ],
      correctAnswer: 2,
      explanation: `Major burns cause a persistent hypermetabolic state, so moderate fever, tachycardia, tachypnoea and leucocytosis are expected and poorly discriminate infection. Local wound change is more specific: conversion of partial-thickness to full-thickness injury, dark or black discolouration, green pigment, rapid eschar separation and graft loss suggest invasive infection. Burn-specific criteria such as those of the American Burn Association reflect this, using progressive trends and markers like feed intolerance and thrombocytopenia.`
    },
    {
      id: 'q19',
      question: `A 70-year-old woman has septic shock from an obstructed infected kidney with a ureteric stone. She is on noradrenaline, antibiotics have been given and she is in the radiology suite. What is the most appropriate source control?`,
      options: [
        `Open pyelolithotomy`,
        `Extracorporeal shock wave lithotripsy`,
        `Medical expulsive therapy with tamsulosin`,
        `Percutaneous nephrostomy or retrograde ureteric stent`,
        `Emergency nephrectomy`
      ],
      correctAnswer: 3,
      explanation: `An obstructed infected kidney is a urological emergency that needs drainage, by percutaneous nephrostomy or retrograde stenting, as the least invasive effective source control. Definitive stone treatment is deferred until sepsis resolves. Open pyelolithotomy and nephrectomy are excessive in an unstable patient. Lithotripsy is contraindicated in active infection with obstruction because it may worsen bacteraemia. Medical expulsive therapy is far too slow and leaves pus under pressure.`
    },
    {
      id: 'q20',
      question: `A septic shock patient in the ICU has a haemoglobin of 7.8 g/dL. He is not bleeding and has no cardiac ischaemia or severe hypoxaemia. The registrar asks about transfusion. What is the best course?`,
      options: [
        `Transfuse two units to reach 10 g/dL`,
        `Do not transfuse; use a threshold of 7 g/dL`,
        `Transfuse to reach 9 g/dL because he is on vasopressors`,
        `Give erythropoietin to stimulate red cell production`,
        `Transfuse fresh frozen plasma to improve oxygen delivery`
      ],
      correctAnswer: 1,
      explanation: `The TRISS trial found no mortality difference between thresholds of 7 g/dL and 9 g/dL in septic shock, and guidelines recommend a restrictive threshold of 7 g/dL in most adults without bleeding, myocardial ischaemia or severe hypoxaemia. Transfusing to 10 g/dL reflects the obsolete Rivers protocol. Vasopressor use alone is not an indication for a higher threshold. Erythropoietin is not recommended. Plasma does not carry oxygen and is not indicated without bleeding.`
    },
    {
      id: 'q21',
      question: `A 52-year-old man in septic shock after laparotomy has blood glucose readings of 14–16 mmol/L. He is not diabetic. What is the most appropriate glycaemic target?`,
      options: [
        `Start insulin and aim for about 8–10 mmol/L, avoiding hypoglycaemia`,
        `Start insulin and aim for 4.5–6.0 mmol/L`,
        `No treatment because stress hyperglycaemia is protective`,
        `Stop all dextrose and give oral metformin`,
        `Aim for glucose above 15 mmol/L to support brain metabolism`
      ],
      correctAnswer: 0,
      explanation: `Guidelines recommend starting insulin when glucose reaches 10 mmol/L (180 mg/dL) and targeting about 8–10 mmol/L (144–180 mg/dL). NICE-SUGAR showed higher mortality with intensive control targeting 4.5–6.0 mmol/L, largely due to hypoglycaemia. Untreated hyperglycaemia above 10 mmol/L increases infection and other complications. Metformin is unsuitable in shock because of lactic acidosis risk and unreliable absorption. Deliberately high glucose has no benefit.`
    },
    {
      id: 'q22',
      question: `A 44-year-old woman with septic shock from pneumonia after surgery is intubated for ARDS with a PaO2/FiO2 ratio of 120 mmHg. Her predicted body weight is 60 kg. Which ventilatory strategy is most appropriate?`,
      options: [
        `Tidal volume 10 mL/kg with zero PEEP`,
        `Tidal volume 8–10 mL/kg to normalise PaCO2`,
        `High-frequency oscillatory ventilation as first-line`,
        `Tidal volume 12 mL/kg with high PEEP`,
        `Tidal volume about 360 mL, plateau pressure below 30 cmH2O and prone positioning`
      ],
      correctAnswer: 4,
      explanation: `Lung-protective ventilation for sepsis-induced ARDS uses about 6 mL/kg of predicted body weight (360 mL for 60 kg) with plateau pressure below 30 cmH2O and adequate PEEP. With a PaO2/FiO2 ratio below 150 mmHg, prone positioning for more than 12 hours a day is recommended. Large tidal volumes cause volutrauma and increase mortality, and normalising PaCO2 is not a priority. High-frequency oscillation did not improve outcomes and is not recommended.`
    },
    {
      id: 'q23',
      question: `A 24-year-old student is admitted with fever, perforated typhoid ileitis and shock in a Nigerian teaching hospital. His relatives have not yet bought drugs, and the pharmacy is closed. What is the best system-level measure to prevent such delay in future?`,
      options: [
        `Ask relatives to buy antibiotics from a patent medicine store before admission`,
        `Delay antibiotics until the morning when the pharmacy opens`,
        `Keep an emergency sepsis box with first-dose antibiotics, fluids and culture bottles in the emergency unit`,
        `Use oral ciprofloxacin from the ward stock instead`,
        `Transfer every septic patient to another hospital`
      ],
      correctAnswer: 2,
      explanation: `An emergency sepsis box containing first doses of antibiotics, crystalloid, cannulae and culture bottles allows treatment within the hour regardless of payment or pharmacy hours, with costs recovered later. Relying on relatives or patent medicine stores introduces delay and quality problems. Delaying until morning risks death. Oral ciprofloxacin is unreliable in shock and fluoroquinolone resistance in Salmonella Typhi is widespread. Transferring all septic patients is impractical and delays care.`
    },
    {
      id: 'q24',
      question: `A 63-year-old woman is treated for septic shock from an infected pressure injury. On the third ICU day her fingertips and toes become dark, dry and cold while she remains on high-dose noradrenaline. The wound has been debrided. What is the best plan for the digits?`,
      options: [
        `Immediate amputation of all affected digits`,
        `Protect the digits and wait for demarcation unless wet gangrene develops`,
        `Stop noradrenaline immediately regardless of blood pressure`,
        `Start full-dose thrombolysis`,
        `Apply hot compresses to improve circulation`
      ],
      correctAnswer: 1,
      explanation: `Symmetrical peripheral gangrene follows septic shock, DIC and high-dose vasopressors. Dry gangrene should be protected and allowed to demarcate, because the final level is often more distal than first feared; early amputation sacrifices viable tissue. Wet, infected gangrene is the exception. Stopping vasopressors abruptly risks cardiovascular collapse. Thrombolysis carries high bleeding risk in DIC and is not standard. Heat increases metabolic demand and risks burns on ischaemic skin.`
    },
    {
      id: 'q25',
      question: `A 68-year-old man with a known history of hypertension on three agents has septic shock from cholangitis. With noradrenaline his MAP is 66 mmHg, but urine output remains low and creatinine is rising. Which statement about his blood pressure target is most accurate?`,
      options: [
        `A MAP of 65 mmHg is always sufficient and should never be exceeded`,
        `A MAP of 80–85 mmHg reduced mortality in all septic shock patients`,
        `MAP should be guided by central venous pressure alone`,
        `A modestly higher MAP may be considered, because SEPSISPAM suggested renal benefit in chronic hypertension`,
        `MAP targets are irrelevant once source control is planned`
      ],
      correctAnswer: 3,
      explanation: `The guideline target is a MAP of 65 mmHg, and SEPSISPAM found no mortality benefit from targeting 80–85 mmHg overall. However, in the subgroup with chronic hypertension, the higher target was associated with less renal replacement therapy, so an individualised, modestly higher MAP may be considered. Saying 65 mmHg is always sufficient ignores this. CVP is a poor guide to perfusion. Haemodynamic targets remain important until and after source control.`
    }
  ]
};

export default article;
