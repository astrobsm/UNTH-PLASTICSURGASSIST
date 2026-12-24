import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Blood Products and Transfusion Medicine in Surgical Practice`,

  overview: `Blood transfusion is one of the commonest interventions a surgical patient receives, and one of the few that can kill within minutes when a single step is done carelessly. It is also a transplant of living tissue from one person to another, drawn from a scarce and largely voluntary supply that in Nigeria is chronically short. Every unit you request therefore carries three obligations: a genuine clinical indication, a safe journey from donor to vein, and a clear record of what was given and what happened.

This lecture builds transfusion practice from first principles. We begin with the physiology that tells us when a patient actually needs red cells, plasma or platelets, and why haemoglobin alone is a poor guide in acute bleeding. We then cover blood group serology, the preparation and storage of each component, pretransfusion testing and the ordering of blood for elective surgery, and the bedside procedure that prevents wrong-blood-in-patient errors. The clinical core follows: evidence-based transfusion thresholds, the management of major haemorrhage with damage control resuscitation and tranexamic acid, and the recognition and treatment of transfusion reactions. We close with patient blood management, special groups (children, older patients, pregnant women, people with sickle cell disease and Jehovah's Witnesses) and the realities of transfusion practice in resource-limited hospitals such as many in West Africa.

For the medical student, the goal is to understand why each rule exists. For the house officer, the goal is to be the safe pair of hands who takes the sample, checks the unit, recognises the reaction and calls for help early. Most serious transfusion incidents are not failures of knowledge at consultant level; they are failures of identification and vigilance at the bedside, at night, by tired junior staff.`,

  learningObjectives: [
    `Explain the physiology of oxygen delivery, blood volume and haemostasis that underpins the decision to transfuse red cells, plasma, platelets or cryoprecipitate.`,
    `Describe the ABO and Rh(D) systems, the other clinically significant red cell antigens, and the compatibility rules for red cells and plasma.`,
    `Describe how each blood component is prepared, stored and issued, its expected effect and its main indications.`,
    `Distinguish group and save from crossmatch, use a maximum surgical blood ordering schedule, and know when to use emergency group O blood.`,
    `Carry out a safe bedside transfusion: correct sample labelling, the pre-administration check, monitoring and documentation.`,
    `Apply restrictive transfusion thresholds and justify exceptions, including acute coronary syndrome and active haemorrhage.`,
    `Activate and run a major haemorrhage protocol using damage control resuscitation principles, balanced component ratios and tranexamic acid.`,
    `Recognise, classify and manage acute and delayed transfusion reactions, including haemolysis, TRALI, TACO, sepsis and anaphylaxis.`,
    `Apply the three pillars of patient blood management, including preoperative anaemia correction and cell salvage.`,
    `Adapt transfusion practice for children, pregnancy, sickle cell disease, Jehovah's Witnesses and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Introduction, Definitions and History`,
      content: `Transfusion medicine is the clinical and laboratory discipline concerned with collecting, testing, processing, storing and administering blood and its components, and with monitoring the outcome. In surgery it sits at the intersection of haematology, anaesthesia, critical care and the operating theatre.`,
      subsections: [
        {
          title: `Core definitions`,
          content: `- **Whole blood**: blood collected from a donor into an anticoagulant–preservative solution, unseparated. One adult donation is about 450 mL plus around 63 mL of anticoagulant.
- **Blood component**: a therapeutic part of blood separated by physical means (centrifugation, freezing, apheresis): red cells, platelets, plasma and cryoprecipitate.
- **Plasma derivative (fractionated product)**: a pharmaceutical made by industrial fractionation of pooled plasma, such as albumin, prothrombin complex concentrate, fibrinogen concentrate, factor concentrates and intravenous immunoglobulin. These are virally inactivated and are licensed as medicines.
- **Homologous (allogeneic) transfusion**: blood from another person. **Autologous** transfusion returns the patient's own blood, by preoperative donation, acute normovolaemic haemodilution or cell salvage.
- **Massive transfusion**: classically replacement of one blood volume within 24 hours; practical definitions are given in the major haemorrhage section.
- **Haemovigilance**: the surveillance of the whole transfusion chain to detect, report and learn from adverse events and near misses.
- **Patient blood management (PBM)**: an evidence-based, patient-centred approach that manages the patient's own blood (anaemia, coagulation and blood loss) so that transfusion is avoided where possible and given well where needed.`
        },
        {
          title: `Milestones that shaped practice`,
          content: `Landsteiner described the ABO groups in 1901, which first made compatible transfusion predictable. The Rh system was described around 1940, and citrate anticoagulation and refrigerated storage during the two World Wars made blood banking possible. The 1980s brought the realisation that blood transmits HIV and hepatitis viruses, which led to donor selection, serological screening and later nucleic acid testing. Since the late 1990s randomised trials such as TRICC have shown that giving less blood is usually as safe as giving more, and trials such as CRASH-2 and PROPPR reshaped the management of traumatic haemorrhage.

The lesson of this history is that every era believed transfusion to be safe until a new hazard was discovered. Treat each unit as a drug with side effects that you must justify.`
        },
        {
          title: `Why this matters to a surgical trainee`,
          content: `- Surgery and trauma are among the largest users of red cells and plasma in most hospitals.
- Junior doctors take most crossmatch samples, write most requests, and are first to see most reactions.
- The commonest cause of a fatal ABO-incompatible transfusion is a human identification error, not a laboratory failure.
- Unnecessary transfusion wastes a scarce resource that a bleeding patient elsewhere in the hospital may need tonight.`
        }
      ]
    },
    {
      title: `Epidemiology and the Blood Supply`,
      content: `Access to safe blood is very unequal across the world. The World Health Organization reports that around 118 million donations are collected each year globally, with a median donation rate of about 31 per 1,000 population in high-income countries compared with about 5 per 1,000 in low-income countries. Many countries in sub-Saharan Africa fall well below the commonly quoted benchmark of 10 donations per 1,000 population needed to meet basic needs.`,
      subsections: [
        {
          title: `Who uses blood`,
          content: `In high-income countries most red cells go to older patients with medical conditions, cancer and elective surgery. In sub-Saharan Africa the pattern is different: a large share of transfusions go to children with severe anaemia (often malaria-related), women with obstetric haemorrhage, trauma victims and people with sickle cell disease. Surgical demand comes from trauma, ruptured ectopic pregnancy, postpartum haemorrhage, upper gastrointestinal bleeding, major cancer surgery and burns.`
        },
        {
          title: `Donor types and why they matter`,
          content: `| Donor type | Description | Safety profile |
|---|---|---|
| Voluntary non-remunerated | Gives freely, regularly, without payment | Safest; lowest rate of transfusion-transmissible infection |
| Family or replacement | Relative or friend donates to replace blood used for a patient | Higher infection risk; pressure to conceal risk behaviour |
| Paid (commercial) | Donor is paid | Highest risk; discouraged by WHO |
| Directed donation | Donor chooses the recipient, often a relative | Risk of TA-GvHD from relatives; needs irradiation where possible |
| Autologous | Patient's own blood | No alloimmune or infective risk from others; clerical risk remains |

WHO recommends that all blood come from regular voluntary non-remunerated donors. In Nigeria and much of West Africa, family replacement donation still supplies a large proportion of blood, and paid donation persists in places. The National Blood Service Commission, established in law in 2021 to succeed the National Blood Transfusion Service, is responsible for coordinating a national, voluntary-donor-based system, but hospital-based blood banks relying on replacement donors remain common.`
        },
        {
          title: `The local picture`,
          content: `Several features of Nigerian practice are well documented qualitatively and are worth knowing:

- Group O is the commonest ABO group in most Nigerian donor series, and Rh(D) negative individuals are uncommon, so Rh(D) negative blood is genuinely scarce.
- Seroprevalence of hepatitis B in Nigerian donors is substantial, with hepatitis C, HIV and syphilis also detected; screening is mandatory but test quality varies between centres.
- Malaria parasites can be transmitted by transfusion in endemic areas.
- Whole blood, often fresh, is still widely transfused because component separation, platelet agitators and plasma freezers are not available everywhere.
- Shortages lead to delayed surgery, and to emergencies managed with fresh blood from relatives.

Precise national figures change and vary by study, so quote local data only from your own hospital's blood bank records or a named published study.`
        }
      ]
    },
    {
      title: `Applied Physiology: Oxygen, Volume and Clotting`,
      content: `The rational use of blood depends on understanding what each component is meant to fix. Red cells restore oxygen-carrying capacity. Plasma, cryoprecipitate and platelets restore haemostasis. None of them is the right tool simply to expand circulating volume: crystalloid is used for that, while blood is reserved for oxygen carriage and clotting.`,
      subsections: [
        {
          title: `Oxygen delivery`,
          content: `Oxygen delivery (DO2) is the product of cardiac output and arterial oxygen content. Arterial oxygen content is approximately 1.34 × Hb (g/dL) × SaO2, plus a very small dissolved fraction. At rest, delivery is about four times consumption, so there is a large physiological reserve.

When haemoglobin falls slowly, the body compensates by:

- raising cardiac output (mainly heart rate and stroke volume);
- lowering blood viscosity, which improves flow;
- increasing red cell 2,3-diphosphoglycerate, shifting the oxygen dissociation curve to the right so that more oxygen is released to tissues;
- increasing oxygen extraction by tissues.

This is why a young, well-compensated patient with chronic anaemia and a haemoglobin of 6 g/dL may be walking around, whereas an older patient with coronary disease may develop ischaemia at 8 g/dL. The decision to transfuse depends on the patient's ability to compensate, not on a number alone.`
        },
        {
          title: `Blood volume and acute blood loss`,
          content: `| Group | Approximate blood volume |
|---|---|
| Term neonate | 85–90 mL/kg |
| Infant and child | 75–80 mL/kg |
| Adult man | 70 mL/kg |
| Adult woman | 65 mL/kg |
| Late pregnancy | about 100 mL/kg (increased by roughly 40–50%) |

In acute haemorrhage, the first measured haemoglobin can be near normal, because the patient has lost whole blood and not yet diluted the remainder. Haemoglobin falls only as interstitial fluid shifts in and as crystalloid is given. A normal haemoglobin in a hypotensive, tachycardic trauma patient is therefore false reassurance. Judge acute blood loss by the clinical picture, the mechanism, the shock index (heart rate divided by systolic pressure, worrying above 1) and lactate or base deficit.`
        },
        {
          title: `Haemostasis in brief`,
          content: `Normal haemostasis needs adequate numbers of functioning platelets, sufficient coagulation factors (fibrinogen is the first to fall critically in major bleeding), ionised calcium, normal temperature and pH, and an intact endothelium. In major bleeding the clotting system fails through several mechanisms at once: consumption at the wound, dilution by fluids, hyperfibrinolysis, hypothermia, acidosis and hypocalcaemia. This explains the trauma teaching of the lethal triad (hypothermia, acidosis, coagulopathy), often extended to a lethal diamond by adding hypocalcaemia.`
        },
        {
          title: `The storage lesion`,
          content: `Stored red cells change progressively. They lose 2,3-DPG (so they release oxygen less readily for the first day or so after transfusion), leak potassium into the supernatant, become less deformable, and accumulate microparticles and free haemoglobin. Randomised trials comparing fresher with older red cells in adults have not shown a clinical advantage for fresh blood, so routine requests for fresh blood are not justified in adults. Freshness does matter for large-volume transfusion in neonates, for exchange transfusion and for intrauterine transfusion, where high potassium loads are dangerous.`
        }
      ]
    },
    {
      title: `Blood Group Serology and Compatibility`,
      content: `More than 40 blood group systems are recognised, but in day-to-day surgery two matter most: ABO, because its antibodies are present in everyone without prior exposure, and Rh(D), because D is highly immunogenic.`,
      subsections: [
        {
          title: `The ABO system`,
          content: `ABO antigens are carbohydrates on red cells (and many other tissues). Group A and B genes encode enzymes that add sugars to the H substance; the O gene is non-functional. From the first months of life, people make antibodies against the A or B antigens they lack, probably in response to similar antigens on gut bacteria. These antibodies are mainly IgM, fix complement efficiently and cause rapid **intravascular** haemolysis. That is why ABO incompatibility is the most dangerous mistake in transfusion.

| Group | Antigens on red cells | Antibodies in plasma | Red cells the patient can receive | Plasma the patient can receive |
|---|---|---|---|---|
| O | None (H only) | Anti-A and anti-B | O only | O, A, B, AB |
| A | A | Anti-B | A, O | A, AB |
| B | B | Anti-A | B, O | B, AB |
| AB | A and B | None | AB, A, B, O | AB only |

The rule for red cells is to give cells that lack any antigen the patient has antibody against. The rule for plasma is the reverse: give plasma whose antibodies will not attack the patient's cells. Group O red cells are therefore the universal red cell donor, and group AB plasma is the universal plasma donor. Group O plasma, and group O whole blood, contain anti-A and anti-B and must not be given freely to non-O patients; when group O whole blood is used in emergencies, many services use units tested and found to have low titres of anti-A and anti-B.`
        },
        {
          title: `The Rh system and anti-D`,
          content: `Rh(D) positive means the red cells carry the D antigen. Unlike ABO, there are no naturally occurring anti-D antibodies. A D negative person makes anti-D after exposure to D positive red cells through transfusion or pregnancy. The proportion sensitised by a D positive unit is high in healthy volunteers and lower, though still substantial, in sick hospital patients. The consequences are delayed haemolysis with later transfusions and, much more importantly, haemolytic disease of the fetus and newborn in a future pregnancy.

Practical rules:

- Give D negative red cells to D negative girls and women of childbearing potential whenever possible.
- In a life-threatening emergency, if D negative blood is not available, D positive blood may be given to save life; the decision and the reason are documented, and the haematologist advises on follow-up (including whether anti-D immunoglobulin or red cell exchange is appropriate in a woman of childbearing potential).
- D negative men and older women may receive D positive red cells when D negative stock is short, a common necessity in Nigeria where D negative blood is scarce, provided they do not already have anti-D; a patient with known anti-D must receive D negative cells.
- Platelets and plasma contain few or no red cells, but D negative women of childbearing potential who receive D positive platelets should be considered for anti-D immunoglobulin.`
        },
        {
          title: `Other clinically significant antigens`,
          content: `| System | Key antigen(s) | Why it matters |
|---|---|---|
| Kell | K | Highly immunogenic; anti-K causes haemolytic transfusion reactions and severe fetal anaemia; K negative blood is preferred for girls and women of childbearing potential |
| Rh (non-D) | C, c, E, e | Anti-E and anti-c are common alloantibodies; phenotype-matched blood is used in sickle cell disease |
| Kidd | Jka, Jkb | Antibodies fade below detection and then return briskly; classic cause of delayed haemolytic reactions |
| Duffy | Fya, Fyb | Fy(a−b−) phenotype is common in people of West African descent and protects against Plasmodium vivax; relevant to antibody work-up |
| MNS | M, N, S, s | Anti-S and anti-s can be significant; anti-M and anti-N usually not |

Alloantibodies against these antigens are formed only after previous transfusion or pregnancy. The antibody screen in the laboratory exists to find them before blood is issued.`
        }
      ]
    },
    {
      title: `Blood Components: Preparation, Storage and Use`,
      content: `Separating one whole blood donation into components lets one donor help several patients, and lets each patient receive only what they need. Learn the storage conditions because they explain the time limits and the infective risks.

| Component | Typical adult unit | Storage | Shelf life (typical) | Expected effect in an adult |
|---|---|---|---|---|
| Whole blood (CPDA-1) | About 450 mL blood plus anticoagulant | 2–6 °C | Up to 35 days | Hb rise about 1 g/dL per unit; some coagulation factors but few functional platelets after a few days |
| Red cells in additive solution | About 250–350 mL | 2–6 °C | Up to 35–42 days depending on solution | Hb rise about 1 g/dL per unit in a 70 kg adult |
| Platelets (pooled or apheresis adult dose) | About 200–300 mL | 20–24 °C with continuous agitation | 5 days (up to 7 with bacterial screening) | Platelet count rise often 20–40 × 10⁹/L |
| Fresh frozen plasma | About 200–300 mL | Frozen at −18 °C or colder (−25 °C or colder in UK practice) | 1–3 years by standard; 24 hours once thawed, longer for designated thawed plasma | 15 mL/kg raises most factors by roughly 15–20% |
| Cryoprecipitate | Single unit 20–40 mL; usually issued as pools of 5 | Frozen as for plasma | Use within 4 hours of thawing | Two adult pools (10 units) raise fibrinogen by roughly 1 g/L |

Exact volumes and shelf lives differ between national standards and processing methods; follow your blood bank's labels.`,
      subsections: [
        {
          title: `Red cells and whole blood`,
          content: `Red cell concentrates are the component of choice for anaemia and for most surgical blood loss. In a 70 kg adult without ongoing bleeding, one unit raises haemoglobin by about 1 g/dL. A smaller rise than expected suggests continued bleeding, haemolysis or hypersplenism.

Whole blood remains the main product in many West African hospitals. It is reasonable for acute haemorrhage because it replaces volume, red cells and some plasma together. It is a poor choice for chronic anaemia, heart failure or the elderly because the extra plasma volume can precipitate circulatory overload. Platelets in whole blood stored at 2–6 °C lose much of their function within days, and labile factors V and VIII decline, so stored whole blood does not reliably correct coagulopathy.`
        },
        {
          title: `Platelets`,
          content: `Platelets are prepared either by pooling the buffy coats of four to six whole blood donations or by apheresis from a single donor. Both provide one adult therapeutic dose. Because they are stored at room temperature, platelets carry the highest risk of **bacterial contamination** of any component; a high fever or rigors during a platelet transfusion must be treated as possible septic transfusion until proven otherwise.

Platelets should be ABO compatible where possible. Do not refrigerate them on the ward, and do not hold them in a theatre fridge. Check a count 10–60 minutes after transfusion if refractoriness is suspected.`
        },
        {
          title: `Fresh frozen plasma`,
          content: `FFP is plasma frozen soon after collection to preserve coagulation factors. It contains all the coagulation factors, fibrinogen (around 2–3 g/L, so far less concentrated than cryoprecipitate) and natural anticoagulants. The adult therapeutic dose is 15 mL/kg, about four units for a 70 kg patient; a single unit of FFP in an adult is almost never useful.

FFP is **not** indicated for volume replacement, for a mildly prolonged INR without bleeding before minor procedures, or as nutrition. For urgent warfarin reversal, prothrombin complex concentrate is preferred where available because it acts faster with a small volume.`
        },
        {
          title: `Cryoprecipitate and fibrinogen`,
          content: `Cryoprecipitate is the cold-insoluble precipitate that forms when FFP is thawed slowly at 1–6 °C. It is rich in fibrinogen, factor VIII, von Willebrand factor, factor XIII and fibronectin. Its main surgical use is to correct **hypofibrinogenaemia** in major haemorrhage, typically when fibrinogen is below 1.5 g/L, or below 2 g/L in obstetric haemorrhage. Where available, fibrinogen concentrate is an alternative with a precise dose and viral inactivation. Fibrinogen is the first factor to fall to critical levels in massive bleeding, so it deserves early attention.`
        },
        {
          title: `Special modifications`,
          content: `| Modification | What it does | Main indications |
|---|---|---|
| Leucodepletion | Removes most white cells by filtration | Reduces febrile reactions, HLA alloimmunisation and CMV transmission; universal in many countries |
| Irradiation (gamma or X-ray) | Inactivates donor lymphocytes | Prevents TA-GvHD: directed donations from relatives, intrauterine and neonatal exchange transfusions, Hodgkin lymphoma, purine analogue therapy, stem cell transplantation, severe congenital immunodeficiency |
| Washing | Removes plasma proteins | Recurrent severe allergic reactions, IgA deficiency with anti-IgA antibodies |
| CMV seronegative | Donor CMV antibody negative | Intrauterine transfusion and neonates in some guidelines (leucodepletion is otherwise accepted as equivalent) |
| Phenotype-matched | Matched for Rh C, c, E, e and K, sometimes more | Sickle cell disease, thalassaemia, patients with multiple alloantibodies |

Irradiation shortens the shelf life of red cells and raises potassium; irradiated units for neonates should be used soon after irradiation.`
        },
        {
          title: `Plasma derivatives`,
          content: `- **Albumin** (4–5% and 20%): used in paracentesis for large-volume ascites, some burns protocols and specific hepatology indications; not a routine resuscitation fluid.
- **Prothrombin complex concentrate (PCC)**: factors II, VII, IX and X; first line for emergency reversal of warfarin with vitamin K.
- **Fibrinogen concentrate**: alternative to cryoprecipitate.
- **Specific factor concentrates**: factor VIII and IX for haemophilia; surgery in these patients must be planned with a haematologist.
- **Anti-D immunoglobulin and intravenous immunoglobulin**.`
        }
      ]
    },
    {
      title: `Pretransfusion Testing and Ordering Blood`,
      content: `The laboratory's job is to make sure the unit issued is compatible with the patient's blood. Its success depends entirely on receiving a sample that truly came from the named patient. A perfectly performed crossmatch on a sample from the wrong patient produces a confidently wrong result.`,
      subsections: [
        {
          title: `Taking the sample`,
          content: `1. Positively identify the patient: ask them to state their full name and date of birth, and check against the wristband. For unconscious or confused patients, use the wristband and the trauma or emergency number.
2. Take blood from one patient at a time and label the tube at the bedside, by hand or with a bedside-printed label, immediately after collection.
3. Never pre-label tubes, and never label a tube away from the patient.
4. Complete the request form with the indication, the components and the number of units, the urgency and relevant history (previous transfusion, pregnancy, known antibodies, sickle cell disease).
5. Sign the sample and form; the laboratory will reject mismatched or incompletely labelled samples, and you should not argue with that rule.

Many services require two separate samples, taken at different times, to confirm a first-time patient's ABO group before electronically issuing group-specific blood. In patients transfused or pregnant within the last three months, a fresh sample is needed for each set of crossmatches (often valid for 72 hours) because new antibodies may form.`
        },
        {
          title: `Group and save versus crossmatch`,
          content: `| Test | What is done | Time | When to use |
|---|---|---|---|
| Group and save (type and screen) | ABO and D grouping plus antibody screen; serum stored; no units reserved | About 40 minutes | Operations where transfusion is possible but unlikely |
| Immediate spin or electronic crossmatch | Confirms ABO compatibility of selected units when the antibody screen is negative | 5–15 minutes after group and screen are known | Most crossmatches in patients without antibodies |
| Full (antiglobulin) crossmatch | Patient serum against donor cells at 37 °C with antiglobulin phase | About 45–60 minutes | Patients with alloantibodies, or where electronic issue is not validated |
| Group-specific uncrossmatched | ABO and D matched to the patient's confirmed group, not crossmatched | About 10–15 minutes from sample receipt | Life-threatening bleeding when there is no time for crossmatch |
| Emergency group O | No testing; issued from the emergency fridge | Immediately | Exsanguinating haemorrhage with unknown group |

If the antibody screen is positive, the laboratory must identify the antibody and find antigen-negative units, which can take hours or days. Tell the laboratory early about patients with sickle cell disease or previous transfusions so that work can start before the operating list.`
        },
        {
          title: `The maximum surgical blood ordering schedule`,
          content: `A **maximum surgical blood ordering schedule (MSBOS)** lists, for each common operation, whether a group and save or a crossmatch of a stated number of units is needed. It is based on the hospital's own audit of how much blood each operation actually uses. The aim is a crossmatch-to-transfusion ratio of about 2 or less; a much higher ratio means units are being reserved and returned unused, losing shelf life and tying up stock.

Examples of the logic (each hospital sets its own figures):

- Laparoscopic cholecystectomy, hernia repair, thyroidectomy in an uncomplicated patient: group and save.
- Open colectomy, hysterectomy for large fibroids, total hip replacement: group and save or two units, by local audit.
- Oesophagectomy, major liver resection, open aortic surgery, revision arthroplasty: crossmatch several units with cell salvage available.

Adjust the schedule for the individual: preoperative anaemia, anticoagulants, known antibodies, Jehovah's Witness status and anticipated difficulty all change the plan.`
        },
        {
          title: `Emergency release of blood`,
          content: `When a patient is exsanguinating, delay kills more surely than incompatibility. Group O red cells (D negative for girls and women of childbearing potential and children, D positive for others when stock is limited) can be issued immediately from the emergency supply. Always take the group and crossmatch sample **before** the first unit of group O blood is given, because transfused O cells confuse later grouping. Switch to group-specific and then crossmatched blood as soon as the laboratory can provide it. Emergency plasma, if needed before the group is known, is group AB (or group A low-titre plasma in some protocols).`
        }
      ]
    },
    {
      title: `Administering a Transfusion Safely`,
      content: `The bedside is where most serious errors happen. The procedure below is deliberately rigid: it is designed to protect the patient on the night when you are tired, interrupted and caring for two patients with similar names.`,
      subsections: [
        {
          title: `Before collection`,
          content: `- Confirm the indication, the prescription (component, number of units, rate and any special requirements such as irradiated or washed), and that informed consent has been obtained and recorded.
- Ensure reliable venous access: a 20 G cannula is adequate for routine transfusion in adults; use 14–16 G or larger for rapid transfusion.
- Record baseline temperature, pulse, blood pressure, respiratory rate and oxygen saturation.
- Collect the unit only when you are ready to start it. Red cells must be started within about 30 minutes of leaving controlled storage, or returned promptly to the blood bank, and the transfusion should be completed within 4 hours of removal from storage.`
        },
        {
          title: `The bedside check`,
          content: `1. Ask the patient to state their full name and date of birth where possible.
2. Check the wristband details against the compatibility label on the unit: name, date of birth and hospital number must be identical.
3. Check the unit's donation number and blood group on the bag against the compatibility label.
4. Check the expiry date and time, and inspect the bag for leaks, clots, discolouration or unusual cloudiness (a purple or very dark unit suggests bacterial contamination).
5. Check that special requirements on the prescription are met.
6. Sign the documentation, ideally with a second trained checker or an electronic bedside system, according to local policy.

If anything does not match, do not transfuse; return the unit and contact the blood bank.`
        },
        {
          title: `Giving the unit`,
          content: `- Use a blood administration set with an integral filter of 170–200 micrometres; change the set at least every 12 hours or as local policy states, and after platelets.
- Do not add drugs to blood or run them through the same lumen.
- The only routine compatible crystalloid is 0.9% sodium chloride. Dextrose solutions cause red cell clumping and haemolysis, and calcium-containing fluids such as Hartmann's or Ringer's lactate can initiate clotting in the line.
- Use a validated blood warmer for rapid or large-volume transfusion, and for patients with cold agglutinins. Never warm blood in hot water, on a radiator or in a microwave.
- Usual rates: red cells over 90–120 minutes per unit in stable adults (slower, with care, if at risk of TACO); platelets over 30 minutes; FFP over about 30 minutes per unit; cryoprecipitate pools over 15–30 minutes. Massive haemorrhage overrides all of these.`
        },
        {
          title: `Monitoring and documentation`,
          content: `Severe reactions usually begin within the first 15 minutes, so observe the patient closely at the start. Record observations before each unit, 15 minutes after starting each unit, and at the end, with more frequent observation if the patient is unwell or unconscious; also ask the patient to report any new symptoms. Unconscious and anaesthetised patients cannot complain of pain or chest tightness, so unexplained hypotension, tachycardia, bleeding from the wound or haemoglobinuria during anaesthesia must prompt you to consider a reaction.

The record should show the indication, consent, the units given (donation numbers), start and finish times, observations and any adverse event. The traceability from donor to recipient is a legal requirement in many countries and essential when a donor is later found to carry an infection.`
        }
      ]
    },
    {
      title: `Indications and Transfusion Thresholds`,
      content: `The modern approach is **restrictive**: transfuse when the expected benefit is clear, give the smallest effective dose, then reassess. A large body of randomised evidence supports this for red cells in stable patients.`,
      subsections: [
        {
          title: `The red cell evidence`,
          content: `| Trial | Population | Comparison | Main finding |
|---|---|---|---|
| TRICC (1999) | Critically ill adults | Hb below 7 vs below 10 g/dL | Restrictive at least as safe; fewer transfusions |
| FOCUS (2011) | Hip fracture surgery with cardiovascular risk | Symptoms or Hb below 8 vs below 10 g/dL | No difference in death or ability to walk |
| TRICS III (2017) | Moderate to high risk cardiac surgery | Hb below 7.5 vs below 9.5 g/dL | Restrictive non-inferior for major outcomes |
| MINT (2023) | Acute myocardial infarction with anaemia | Hb below 7–8 vs below 10 g/dL | Restrictive not shown to be safe; a possible harm signal |

The 2023 AABB international guideline recommends a restrictive threshold of 7 g/dL for most hospitalised adults, 7.5 g/dL for cardiac surgery and 8 g/dL for orthopaedic surgery or pre-existing cardiovascular disease. Many clinicians now use a more liberal threshold (around 10 g/dL) in acute coronary syndromes, in light of MINT. Guidelines differ in detail, so follow your hospital policy.`
        },
        {
          title: `Applying red cell thresholds`,
          content: `- **Stable adult, no cardiac disease**: consider transfusion below 7 g/dL; target 7–9 g/dL.
- **Known cardiovascular disease or orthopaedic surgery**: consider below 8 g/dL.
- **Acute coronary syndrome**: individual decision with senior input; many use a higher threshold.
- **Active haemorrhage**: thresholds do not apply. Transfuse to restore circulation and stop the bleeding; the Hb lags behind the loss.
- **Chronic iron deficiency anaemia before elective surgery**: treat the cause and give iron, rather than transfuse, if surgery can be delayed.

After each unit in a non-bleeding patient, reassess symptoms and check the haemoglobin before giving the next. The single-unit policy commonly saves a second, unnecessary unit.`
        },
        {
          title: `Platelets`,
          content: `| Situation | Usual threshold (×10⁹/L) |
|---|---|
| Prophylaxis, stable, no bleeding (for example bone marrow failure) | Below 10 |
| Prophylaxis with sepsis, fever or other bleeding risk | Below 20 |
| Central venous catheter insertion (ultrasound-guided) | Below 10–20, by local policy |
| Lumbar puncture | Below 40 (guidelines range from 20 to 50) |
| Major surgery or most invasive procedures | Below 50 |
| Neurosurgery or posterior segment eye surgery | Below 100 |
| Major haemorrhage | Keep above 50 (above 100 for head injury in many protocols) |

Platelet transfusion is generally avoided in immune thrombocytopenia (except for life-threatening bleeding), thrombotic thrombocytopenic purpura and heparin-induced thrombocytopenia, where it may worsen thrombosis. Patients on antiplatelet drugs who bleed do not automatically need platelets; discuss with a haematologist, especially in intracranial haemorrhage where routine platelet transfusion was not beneficial in the PATCH trial.`
        },
        {
          title: `Plasma and cryoprecipitate`,
          content: `- **FFP** is indicated for bleeding with a prolonged PT or APTT (commonly ratio above 1.5), in major haemorrhage as part of the protocol, in DIC with bleeding, and for specific factor deficiencies when no concentrate exists. Prophylactic FFP before procedures for a mildly prolonged INR is not supported by evidence.
- **Cryoprecipitate** is indicated for bleeding with fibrinogen below 1.5 g/L (below 2 g/L in obstetric haemorrhage), in DIC, and where viscoelastic testing shows a low fibrinogen contribution to clot strength.`
        },
        {
          title: `Reading the coagulation screen`,
          content: `Before asking for plasma or platelets, interpret the screen and ask what is causing the abnormality. A component treats a deficiency; it does not treat the cause.

| Pattern | Common surgical causes | Usual response |
|---|---|---|
| PT prolonged, APTT normal | Warfarin, early vitamin K deficiency (obstructive jaundice, prolonged fasting, antibiotics), early liver disease | Vitamin K; PCC if bleeding or urgent surgery |
| APTT prolonged, PT normal | Unfractionated heparin, haemophilia A or B, lupus anticoagulant (a laboratory effect, not a bleeding risk) | Check the heparin history; haematology advice for factor deficiency |
| PT and APTT both prolonged | Major haemorrhage with dilution, DIC, severe liver disease, high-dose anticoagulants | Treat the cause; FFP if bleeding |
| Low fibrinogen | Major haemorrhage, obstetric haemorrhage, DIC | Cryoprecipitate or fibrinogen concentrate |
| Low platelets, normal clotting times | Dilution, immune thrombocytopenia, heparin-induced thrombocytopenia, sepsis, hypersplenism | Depends on the cause; platelets are not given for ITP or HIT unless bleeding is life-threatening |

**Disseminated intravascular coagulation** is suspected when a septic, injured, obstetric or shocked patient has a low or falling platelet count, prolonged PT, low fibrinogen and raised D-dimer. Treat the cause (drain the abscess, deliver the placenta, control the bleeding, give antibiotics). Components are given to a DIC patient who is bleeding or needs a procedure, not to correct numbers alone.

Remember that a normal coagulation screen does not exclude a bleeding tendency (platelet dysfunction, von Willebrand disease, factor XIII deficiency), and that a careful history of easy bruising or bleeding after previous surgery or dental extraction is often more useful than the screen.`
        },
        {
          title: `Reversing anticoagulants before surgery`,
          content: `| Drug | Elective surgery | Emergency surgery or bleeding |
|---|---|---|
| Warfarin | Stop about 5 days before; bridge if high thrombotic risk; check INR the day before | Vitamin K 5–10 mg IV plus PCC (dose by INR and weight, often 25–50 IU/kg); FFP 15 mL/kg only if PCC is unavailable |
| Unfractionated heparin | Stop infusion 4–6 hours before | Protamine (1 mg neutralises about 100 units of heparin given in the previous 2 hours) |
| Low molecular weight heparin | Last prophylactic dose about 12 hours, therapeutic dose about 24 hours before | Protamine gives partial reversal |
| Dabigatran | Stop 1–4 days before depending on renal function and bleeding risk | Idarucizumab where available |
| Rivaroxaban, apixaban | Stop 1–3 days before depending on renal function and bleeding risk | PCC (often 50 IU/kg) or andexanet alfa where licensed and available, by local protocol; the evidence for both is limited |
| Aspirin, clopidogrel | Decision balances bleeding against stent thrombosis; never stop dual antiplatelet therapy for a recent stent without cardiology advice | Platelets only for significant bleeding, with haematology advice |

Vitamin K takes several hours to work; PCC acts within minutes. Vitamin K must accompany PCC, or the INR will rise again as the PCC wears off.`
        }
      ]
    },
    {
      title: `Major Haemorrhage and Massive Transfusion`,
      content: `Major haemorrhage is the leading preventable cause of death after injury and a major cause of maternal death in Nigeria. The surgeon's priority is to **stop the bleeding**; transfusion only buys time for that. A patient who is bleeding into the abdomen needs the theatre or interventional radiology, not another round of investigations.`,
      subsections: [
        {
          title: `Definitions and recognition`,
          content: `Practical definitions of massive transfusion include replacement of one blood volume in 24 hours, 50% of blood volume in 3 hours, or more than four units of red cells in one hour with ongoing need. Definitions describe the past; protocols should be activated on **prediction**, using the clinical picture.

| ATLS class | Blood loss (% volume) | Heart rate | Blood pressure | Mental state | Usual initial need for blood |
|---|---|---|---|---|---|
| I | Up to 15% | Normal | Normal | Slightly anxious | Usually none |
| II | 15–30% | Mildly raised | Normal, narrowed pulse pressure | Anxious | Possibly |
| III | 31–40% | Raised | Falling | Confused | Yes |
| IV | Over 40% | Markedly raised | Low | Lethargic | Massive transfusion protocol |

These classes are a teaching guide; children, athletes, pregnant women, older people and patients on beta blockers may not follow them. Base deficit, lactate and the shock index help to identify occult shock.`
        },
        {
          title: `Activating a major haemorrhage protocol`,
          content: `A major haemorrhage protocol (MHP) is a pre-agreed sequence that lets one phone call release blood products in fixed packs without repeated requests. A typical sequence:

1. The team leader declares major haemorrhage and a named person phones the blood bank using the agreed phrase, giving patient identity, location and contact.
2. Take samples for crossmatch, full blood count, coagulation screen, fibrinogen, urea and electrolytes, calcium and blood gas, ideally before group O blood is started.
3. Give emergency group O red cells while waiting for group-specific blood.
4. The blood bank issues pack 1 (for example four to six units of red cells with four units of plasma) and prepares pack 2 with platelets and cryoprecipitate.
5. Give tranexamic acid early (see below).
6. Repeat laboratory or point-of-care tests every 30–60 minutes and adjust components to results.
7. Deactivate the protocol promptly when bleeding is controlled, and return unused products so they are not wasted.

Each hospital adapts this to its stock. In a hospital without platelets or cryoprecipitate on site, fresh whole blood may be the only source of platelets and fibrinogen.`
        },
        {
          title: `Damage control resuscitation`,
          content: `Damage control resuscitation combines haemostatic resuscitation with damage control surgery:

- **Permissive hypotension**: in penetrating trauma without head injury, accept a systolic pressure around 80–90 mmHg (or a palpable radial pulse and preserved mentation) until bleeding is controlled. In traumatic brain injury, maintain higher pressures to protect cerebral perfusion.
- **Minimise crystalloid**: large volumes dilute clotting factors, worsen acidosis and cause oedema. Move to blood products early.
- **Balanced components**: give plasma and platelets with red cells in a ratio approaching 1:1:1 for units of plasma, platelets and red cells. The PROPPR trial found that this ratio achieved haemostasis more often and reduced deaths from exsanguination at 24 hours, without a significant difference in overall 30-day mortality, compared with a 1:1:2 ratio.
- **Prevent the lethal triad**: warm all fluids and blood, warm the patient and theatre, correct ionised calcium, and treat acidosis by restoring perfusion.
- **Damage control surgery**: control haemorrhage and contamination quickly (packing, shunts, ligation, stapled bowel ends), leave the abdomen open if necessary, and complete definitive repair after physiological recovery in critical care.`
        },
        {
          title: `Tranexamic acid`,
          content: `Tranexamic acid is an antifibrinolytic that blocks the binding of plasminogen to fibrin. Its use is supported by three large trials:

- **CRASH-2 (2010)** in bleeding trauma: 1 g IV over 10 minutes then 1 g IV over 8 hours reduced all-cause mortality; the benefit was greatest when given early, and starting after 3 hours from injury appeared harmful in later analysis.
- **WOMAN (2017)** in postpartum haemorrhage: 1 g IV, with a second 1 g if bleeding continued after 30 minutes or restarted within 24 hours, reduced death from bleeding, especially when given within 3 hours of birth.
- **HALT-IT (2020)** in gastrointestinal bleeding: high-dose tranexamic acid did not reduce death and increased venous thromboembolism, so it is not used routinely for GI bleeding.

TXA is cheap, stable at room temperature and widely available, which makes it particularly valuable in resource-limited settings. In children, a commonly used trauma regimen is 15 mg/kg IV (maximum 1 g) followed by 2 mg/kg per hour, but protocols differ.`
        },
        {
          title: `Monitoring during major haemorrhage`,
          content: `| Target | Suggested goal | How to correct |
|---|---|---|
| Haemoglobin | About 7–9 g/dL once bleeding slows | Red cells |
| Platelets | Above 50 × 10⁹/L (above 100 in head injury) | Platelets or fresh whole blood |
| PT and APTT ratio | Below 1.5 | FFP 15 mL/kg |
| Fibrinogen | Above 1.5 g/L (above 2 g/L in obstetrics) | Cryoprecipitate or fibrinogen concentrate |
| Ionised calcium | Above 1.1 mmol/L | 10 mL of 10% calcium chloride or 30 mL of 10% calcium gluconate IV |
| Temperature | Above 36 °C | Warmers, forced-air blankets, warm theatre |
| pH | Above 7.2 | Restore perfusion; stop bleeding |

Viscoelastic tests (TEG and ROTEM) give a result on whole blood within minutes and can guide targeted therapy where available. Where they are not, clinical judgement and the formula ratios must suffice.`
        },
        {
          title: `Metabolic complications of massive transfusion`,
          content: `- **Hypocalcaemia**: citrate in each unit binds ionised calcium. The liver normally clears citrate quickly, but in shock, hypothermia and liver disease it accumulates, causing hypotension, reduced myocardial contractility, prolonged QT and impaired clotting. Measure ionised calcium and replace it.
- **Hyperkalaemia**: stored red cells leak potassium; rapid transfusion through a central line, especially of older or irradiated blood, can cause arrhythmia, particularly in children.
- **Hypothermia**: a unit straight from 4 °C cools the patient; hypothermia impairs platelet and enzyme function.
- **Acid–base**: early acidosis is from shock; later, metabolism of citrate produces a metabolic alkalosis.
- **Dilutional coagulopathy and thrombocytopenia**: avoided by balanced component therapy.`
        }
      ]
    },
    {
      title: `Adverse Effects of Transfusion`,
      content: `Adverse events range from mild urticaria to rapid death. The general principle when any reaction is suspected is: **stop the transfusion, keep the line open, assess airway, breathing and circulation, check the identity of patient and unit, and call for help**. Only when you are sure the reaction is mild and not haemolytic may the unit be resumed.

| Reaction | Typical timing | Key features |
|---|---|---|
| Acute haemolytic (ABO incompatible) | Minutes, often the first 15 minutes | Fever, rigors, loin or chest pain, hypotension, haemoglobinuria, oozing, DIC, renal failure |
| Febrile non-haemolytic | During or within 4 hours | Temperature rise of 1 °C or more, chills, otherwise well |
| Allergic, mild | During | Urticaria and itch only |
| Anaphylaxis | Minutes | Hypotension, bronchospasm, angioedema |
| Bacterial contamination | Minutes to hours | High fever, rigors, profound hypotension; especially platelets |
| TRALI | Within 6 hours | Hypoxaemia, bilateral infiltrates, often hypotension and fever |
| TACO | Within 12 hours | Dyspnoea, hypertension, raised JVP, pulmonary oedema |
| Delayed haemolytic | 3–14 days | Falling Hb, jaundice, fever, positive DAT, new antibody |
| Post-transfusion purpura | 5–12 days | Severe thrombocytopenia and bleeding |
| TA-GvHD | 1–6 weeks | Fever, rash, diarrhoea, liver dysfunction, pancytopenia; usually fatal |
| Iron overload | Months to years | Liver, heart and endocrine damage after many transfusions |
| Transfusion-transmitted infection | Weeks to years | HBV, HCV, HIV, syphilis, malaria and others |`,
      subsections: [
        {
          title: `Acute haemolytic transfusion reaction`,
          content: `ABO incompatibility, almost always from a wrong-blood-in-patient error, causes complement-mediated intravascular haemolysis, release of cytokines, hypotension, disseminated intravascular coagulation and acute kidney injury. The severity relates to the volume transfused, which is why early observation matters.

Management:

1. Stop the transfusion immediately and disconnect the giving set, keeping the cannula patent with 0.9% saline through a new set.
2. Resuscitate: airway, oxygen, fluid boluses, vasopressors if needed; call the senior and critical care team.
3. Check the patient's identity against the unit label; if another patient may have received this patient's blood, alert the blood bank at once, because two patients are now at risk.
4. Return the unit and giving set to the blood bank, and send samples for repeat grouping and crossmatch, direct antiglobulin test (DAT), full blood count, coagulation screen, bilirubin, LDH, haptoglobin, urea and electrolytes, and urine for haemoglobin.
5. Maintain urine output above about 1 mL/kg/hour with fluids; monitor for hyperkalaemia and renal failure.
6. Treat DIC with components guided by results.
7. Report the event through the hospital haemovigilance system.`
        },
        {
          title: `Febrile and allergic reactions`,
          content: `Febrile non-haemolytic reactions are caused by cytokines in the unit or by recipient antibodies to donor white cells, and are much less common with leucodepleted products. They are a diagnosis of exclusion: a fever during transfusion could also be early haemolysis or bacterial contamination. If the rise is under 2 °C, the patient is otherwise well and the identity check is correct, slow or pause the unit and give paracetamol; if there is a larger rise, rigors, hypotension or other symptoms, stop and investigate.

Mild allergic reactions with urticaria alone respond to pausing the unit and giving an antihistamine (for example chlorphenamine 10 mg IV in adults); the unit may be restarted slowly if symptoms resolve. Anaphylaxis is treated as any anaphylaxis: stop the transfusion, give intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL) in adults, oxygen, fluids and airway support. Patients with IgA deficiency and anti-IgA antibodies need washed cells or products from IgA-deficient donors in future.`
        },
        {
          title: `TRALI versus TACO`,
          content: `Both present as breathlessness and hypoxaemia during or soon after transfusion, and distinguishing them changes treatment.

| Feature | TRALI | TACO |
|---|---|---|
| Mechanism | Donor anti-HLA or anti-neutrophil antibodies activate recipient neutrophils in the lung | Too much volume or too fast for the heart |
| Blood pressure | Often low | Often high |
| JVP | Normal or low | Raised |
| Temperature | Fever common | Usually normal |
| BNP or NT-proBNP | Normal or modest rise | Markedly raised |
| Response to diuretic | None, may worsen | Improves |
| Treatment | Supportive; oxygen and ventilation; avoid diuresis | Stop, sit up, oxygen, IV furosemide |

TACO is now one of the commonest causes of serious transfusion morbidity in haemovigilance reports. Prevent it by assessing every patient for risk (age over 70, heart failure, renal failure, hypoalbuminaemia, positive fluid balance, low body weight), transfusing one unit at a time, using slower rates, considering a diuretic and prescribing red cells by weight in small adults. TRALI risk has fallen in countries that make plasma mainly from male donors.`
        },
        {
          title: `Septic transfusion reactions`,
          content: `Bacterial contamination comes from donor skin, unrecognised donor bacteraemia or faulty storage. Platelets are the commonest culprit because they are stored warm; red cells may carry cold-tolerant organisms such as Yersinia. Suspect it with high fever, rigors and hypotension shortly after starting a unit. Stop the transfusion, take blood cultures from the patient, send the unit for Gram stain and culture, start broad-spectrum intravenous antibiotics according to your sepsis protocol, and alert the blood bank so that other components from the same donation can be withdrawn.`
        },
        {
          title: `Delayed and late complications`,
          content: `- **Delayed haemolytic reaction**: a patient previously sensitised by pregnancy or transfusion has an antibody below detection (Kidd antibodies are notorious). After re-exposure the antibody rises over days and destroys transfused cells, causing a falling haemoglobin, jaundice and a positive DAT 3–14 days later. In sickle cell disease this can become a dangerous hyperhaemolysis syndrome in which the patient's own cells are also destroyed.
- **Transfusion-associated graft-versus-host disease**: donor lymphocytes engraft in a recipient who cannot reject them, either because the recipient is immunocompromised or because the donor shares HLA haplotypes, as happens with **blood from first-degree relatives**. It is almost always fatal and is prevented only by irradiation (leucodepletion reduces but does not abolish risk). This is directly relevant to the West African practice of transfusing fresh blood from family members.
- **Post-transfusion purpura**: usually in a previously pregnant woman lacking the HPA-1a platelet antigen; managed with high-dose intravenous immunoglobulin and haematology advice.
- **Iron overload**: each unit of red cells contains about 200–250 mg of iron; regular transfusion (sickle cell disease, thalassaemia) requires monitoring of ferritin and chelation.
- **Alloimmunisation**: makes future crossmatching difficult and is a particular risk in sickle cell disease and multiparous women.`
        },
        {
          title: `Transfusion-transmitted infections`,
          content: `WHO recommends that all donations be screened at a minimum for HIV, hepatitis B, hepatitis C and syphilis, using quality-assured tests. In malaria-endemic areas, transfusion-transmitted malaria is a recognised risk, and some services screen donors or give recipients prophylaxis or treatment in specific circumstances. A window period exists for every test, during which a recently infected donor can test negative, which is why voluntary, low-risk, regular donors matter and why nucleic acid testing reduces but cannot remove the risk. Rapid test kits used in some small hospitals have lower sensitivity than laboratory enzyme immunoassays. Every transfusion is therefore a residual infection risk, and the patient should be told so during consent.`
        }
      ]
    },
    {
      title: `Patient Blood Management`,
      content: `Patient blood management shifts the question from which blood product to give, to how to avoid needing one. It is endorsed by the World Health Assembly and many national programmes. Its three pillars apply before, during and after surgery.

| Pillar | Before surgery | During surgery | After surgery |
|---|---|---|---|
| Optimise red cell mass | Detect and treat anaemia; iron, B12, folate; treat underlying cause | Time surgery to when anaemia is corrected | Treat postoperative anaemia with iron; avoid excessive sampling |
| Minimise blood loss | Stop or bridge anticoagulants and antiplatelets; correct coagulopathy | Meticulous surgical haemostasis, tourniquets, positioning, minimally invasive surgery, tranexamic acid, cell salvage, normothermia | Monitor drains; early return to theatre for surgical bleeding; correct coagulopathy |
| Harness tolerance of anaemia | Assess cardiorespiratory reserve; plan thresholds | Optimise oxygen delivery and cardiac output | Restrictive thresholds; single-unit transfusions; oxygen as needed |`,
      subsections: [
        {
          title: `Preoperative anaemia`,
          content: `Preoperative anaemia is common, especially in patients with colorectal cancer, gynaecological bleeding and chronic disease, and is associated with more transfusion and worse outcomes. Check a full blood count at least two to four weeks before major elective surgery with expected blood loss, so that there is time to act.

- Iron deficiency is the commonest treatable cause. Confirm with ferritin (below 30 micrograms/L indicates deficiency; up to 100 may still be deficient in inflammation) and transferrin saturation.
- Oral iron (for example ferrous sulfate 200 mg once daily or on alternate days) works if there are several weeks and the patient tolerates it.
- Intravenous iron is preferred when surgery is within a few weeks, oral iron fails or is not tolerated, or absorption is impaired. Use a preparation and dose according to your formulary, in a setting equipped to treat hypersensitivity.
- Look for and treat the cause: occult gastrointestinal blood loss, menorrhagia, hookworm infestation, schistosomiasis, malaria, nutritional deficiency, chronic kidney disease or haemoglobinopathy.
- Do not transfuse simply to reach a preoperative number when elective surgery can wait for iron therapy to work.`
        },
        {
          title: `Reducing intraoperative blood loss`,
          content: `Good surgery is the most effective blood conservation technique. Principles include careful dissection in correct planes, early control of named vessels, use of diathermy and energy devices, tourniquets in limb surgery, local infiltration with adrenaline in plastic and head and neck surgery, positioning to reduce venous pressure at the operative site, and staged procedures for very large operations. Tranexamic acid reduces blood loss in many elective operations, notably arthroplasty, with a large meta-analytic evidence base. Keep the patient warm, because even mild hypothermia increases blood loss.`
        },
        {
          title: `Autologous techniques`,
          content: `- **Intraoperative cell salvage** collects shed blood, washes it and returns the red cells. It is valuable in major orthopaedic, vascular, cardiac and obstetric surgery, and in ruptured ectopic pregnancy and splenic or liver trauma. Relative contraindications are bowel contamination and malignancy, but both are being re-examined with leucocyte filters and in life-threatening haemorrhage. Many Jehovah's Witnesses accept cell salvage when the circuit is kept continuous with the body.
- **Acute normovolaemic haemodilution** removes several units of the patient's blood at induction, replaces the volume with crystalloid or colloid, and reinfuses the blood after the main blood loss.
- **Preoperative autologous donation** is now rarely used in high-income settings because it causes preoperative anaemia and many units are wasted, and it does not remove the risk of clerical error.
- **Simple autotransfusion** of blood from a haemothorax through a filter or improvised collection has been used in resource-limited settings for exsanguinating chest and abdominal haemorrhage; it should follow local protocol and attention to sterility.`
        }
      ]
    },
    {
      title: `Special Patient Groups`,
      content: `The principles do not change, but the doses, thresholds and risks do. Several groups deserve separate thought.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `Children have a larger blood volume per kilogram, smaller absolute reserves and greater vulnerability to errors of volume, temperature and potassium. Always prescribe paediatric transfusions by weight, in millilitres, not in units.

| Component | Typical paediatric dose | Notes |
|---|---|---|
| Red cells | 10–20 mL/kg, or by formula | Volume (mL) ≈ weight (kg) × desired Hb rise (g/dL) × 4 for red cells in additive solution; do not exceed an adult unit without review |
| Whole blood | About 20 mL/kg | WHO uses roughly 6 × weight × desired Hb rise for whole blood |
| Platelets | 10–15 mL/kg | Higher count targets for neonates with bleeding |
| FFP | 15 mL/kg | For bleeding with coagulopathy |
| Cryoprecipitate | 5–10 mL/kg | For low fibrinogen |

In African children with severe anaemia, the TRACT trial (2019) showed that in uncomplicated severe anaemia (Hb 4–6 g/dL without severity features) careful monitoring without immediate transfusion was safe, and that a 20 mL/kg whole blood equivalent volume was not superior overall to 30 mL/kg. Children with signs of shock, respiratory distress, impaired consciousness or Hb below 4 g/dL need prompt transfusion. Neonates, intrauterine transfusions and exchange transfusions need fresh, CMV-safe and usually irradiated units.`
        },
        {
          title: `Older patients`,
          content: `Older patients have less cardiac reserve and are the group most prone to TACO. Use a single-unit policy, assess fluid balance, consider slower rates and a diuretic for those at risk, and prescribe by weight in frail, small adults. They may also have multiple causes of anaemia and be on anticoagulants or antiplatelet agents that need careful perioperative planning.`
        },
        {
          title: `Pregnancy and obstetric haemorrhage`,
          content: `Obstetric haemorrhage is a leading cause of maternal death in Nigeria, and surgical trainees will meet it in ruptured ectopic pregnancy, placenta praevia and accreta, uterine rupture and postpartum haemorrhage. Key points:

- Fibrinogen falls early and is a strong predictor of severe postpartum haemorrhage; aim to keep it above 2 g/L.
- Give tranexamic acid 1 g IV within 3 hours of birth for postpartum haemorrhage, per WOMAN and WHO guidance.
- Activate the major haemorrhage protocol early; involve senior obstetric, anaesthetic and haematology staff.
- Give D negative and K negative red cells to D negative and K negative women of childbearing potential, and anti-D immunoglobulin after sensitising events as per guidelines.
- Cell salvage is increasingly used in caesarean haemorrhage, with a leucocyte filter.
- Antenatal anaemia should be treated with iron long before delivery.`
        },
        {
          title: `Sickle cell disease`,
          content: `Nigeria carries the largest burden of sickle cell disease in the world, so surgeons here will regularly operate on affected patients, for example for cholecystectomy, splenectomy, avascular necrosis of the hip, leg ulcers and acute abdominal emergencies.

- The TAPS trial showed that preoperative transfusion to a haemoglobin of about 10 g/dL in HbSS patients undergoing low or medium risk surgery reduced perioperative complications, mainly acute chest syndrome, compared with no transfusion.
- Do not raise haemoglobin much above 10–11 g/dL with simple transfusion, because the increased viscosity of sickle blood can provoke crises and stroke. Exchange transfusion is used when HbS must be lowered without raising haemoglobin excessively.
- Use red cells matched at least for Rh (C, c, E, e) and K, because alloimmunisation is common; tell the blood bank well in advance.
- Avoid hypothermia, hypoxia, dehydration and acidosis; give good analgesia and incentive spirometry to prevent acute chest syndrome.
- Be alert to delayed haemolytic reactions and hyperhaemolysis, which present as a crisis with a falling haemoglobin days after transfusion. In hyperhaemolysis the haemoglobin may fall below the pre-transfusion level; further transfusion can worsen it, so involve a haematologist at once (treatment commonly includes intravenous immunoglobulin and corticosteroids).`
        },
        {
          title: `Jehovah's Witnesses and refusal of blood`,
          content: `Most Jehovah's Witnesses refuse whole blood, red cells, white cells, platelets and plasma, but individuals differ on fractions (albumin, clotting factor concentrates, cryoprecipitate) and on procedures such as cell salvage and haemodialysis. An adult with capacity has the right to refuse blood even if death results, and that refusal must be respected.

- Discuss each product and procedure individually, in private, and document precisely what the patient will and will not accept, including an advance decision if one exists.
- Optimise preoperatively with iron and, in selected cases, erythropoiesis-stimulating agents; plan meticulous haemostasis, cell salvage if acceptable, tranexamic acid and a senior surgeon.
- Hospital liaison committees can help with information and transfer to experienced centres.
- For children, discuss with senior colleagues and the hospital legal team; courts in many jurisdictions authorise transfusion in a child's best interests when life is at risk.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Much of the evidence above comes from well-stocked hospitals. In many Nigerian and West African hospitals the questions are different: is there blood at all, has it been screened properly, and can it be kept cold? Safe practice in these settings is not lower-standard practice; it is careful adaptation.`,
      subsections: [
        {
          title: `Planning when blood is scarce`,
          content: `- Use the MSBOS principle and do not reserve blood that is unlikely to be used; returned units may have lost hours of their cold-chain life.
- Mobilise donors before elective surgery, especially for patients known to need blood, and encourage relatives to become regular voluntary donors rather than one-off replacement donors.
- Correct anaemia before elective surgery so that less blood is needed.
- Keep a small emergency stock of group O red cells or whole blood for the emergency room, labour ward and theatre, with a clear policy for its use and replacement.
- Tranexamic acid, good surgical technique, tourniquets and early operative control of bleeding are the cheapest blood-saving tools available.`
        },
        {
          title: `Fresh whole blood and walking blood banks`,
          content: `In military and remote practice, a **walking blood bank** of pre-screened donors can provide fresh warm whole blood when stored components are unavailable. Fresh whole blood contains functional platelets and coagulation factors and can be lifesaving in major haemorrhage where platelets and cryoprecipitate do not exist. Its risks are real: limited time for infection screening (rapid tests only), the need for ABO compatibility or low-titre group O blood, and TA-GvHD when the donor is a close relative and the unit is not irradiated. Use it under a written protocol with documented screening and consent, not as an improvised habit.`
        },
        {
          title: `The cold chain and the laboratory`,
          content: `Red cells and whole blood must be stored in a monitored blood bank refrigerator at 2–6 °C, not in a domestic fridge with food or drugs. Interrupted electricity is a common threat: blood banks need temperature monitoring, alarms and a backup power plan. A unit left on the ward for hours, or warmed in a basin of hot water, must not be used. Sample identification, a correct ABO grouping with reverse grouping, and an antiglobulin crossmatch or antibody screen should be maintained even where automation is not available, because they prevent the commonest fatal reactions.`
        },
        {
          title: `Safety culture and haemovigilance`,
          content: `Every hospital should have a hospital transfusion committee, a written transfusion policy, training for staff who take samples and give blood, and a reporting route for reactions and near misses. National haemovigilance systems such as the UK SHOT scheme have shown that most serious incidents come from human error, and that reporting near misses (for example wrongly labelled samples caught by the laboratory) is the best way to prevent the next death. Junior doctors should report without fear: the aim is a safer system, not blame.`
        }
      ]
    },
    {
      title: `Consent, Ethics and Outcomes`,
      content: `Transfusion is a treatment with benefits, risks and alternatives, so valid consent is required except in emergencies where the patient lacks capacity and delay would be harmful. In such cases transfuse in the patient's best interests, then inform them afterwards that they were transfused.`,
      subsections: [
        {
          title: `What to discuss`,
          content: `- Why transfusion is recommended and the expected benefit.
- The common and serious risks: reactions, TACO, the small residual risk of infection, and alloimmunisation (relevant to future pregnancy).
- Alternatives: iron, tranexamic acid, cell salvage, accepting a lower haemoglobin, or no transfusion.
- That a patient who has received blood cannot usually donate blood afterwards in many national systems.
- Record the discussion and the patient's decision in the notes. Give written information where available, in a language the patient understands.`
        },
        {
          title: `Outcomes and prognosis`,
          content: `For a patient in haemorrhagic shock, timely transfusion with surgical control is lifesaving, and survival depends far more on the speed of haemorrhage control than on any ratio. For stable patients, observational studies consistently associate transfusion with more infection, longer stay and higher mortality after surgery, although part of that association reflects sicker patients being transfused. Randomised trials reassure us that restrictive strategies do not worsen outcomes in most groups, and they reduce exposure to the risks above. The outcome that matters most to the system is availability: blood saved by good practice today is blood available for the next bleeding patient.`
        }
      ]
    }
  ],

  keyPoints: [
    `Transfusion is a tissue transplant with real risks; justify every unit with a clear clinical indication and record it.`,
    `The commonest cause of fatal ABO-incompatible transfusion is a patient identification error at sample-taking or at the bedside, not a laboratory mistake.`,
    `Group O red cells are the universal red cell donor; group AB plasma is the universal plasma donor; plasma compatibility runs in the reverse direction to red cell compatibility.`,
    `Give D negative and K negative red cells to girls and women of childbearing potential wherever possible, to prevent haemolytic disease of the fetus and newborn.`,
    `Haemoglobin does not reflect acute blood loss early; use the clinical picture, shock index, lactate and mechanism in bleeding patients.`,
    `For most stable adults use a restrictive threshold (around 7 g/dL, 8 g/dL with cardiovascular disease or orthopaedic surgery), give one unit at a time and reassess.`,
    `Major haemorrhage needs early protocol activation, haemorrhage control, balanced components approaching 1:1:1, early tranexamic acid, warmth and calcium.`,
    `Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours within 3 hours of trauma (CRASH-2), and 1 g IV within 3 hours for postpartum haemorrhage (WOMAN), saves lives.`,
    `For any suspected reaction: stop the transfusion, keep the line open with saline, resuscitate, recheck identity and call for help.`,
    `TRALI causes hypoxaemia with hypotension and normal BNP; TACO causes hypoxaemia with hypertension, raised JVP and high BNP and responds to diuretics.`,
    `Fresh blood from first-degree relatives risks fatal TA-GvHD unless irradiated.`,
    `Patient blood management (treat anaemia, reduce blood loss, tolerate anaemia) reduces transfusion and improves outcomes.`,
  ],

  examTips: [
    `When asked about compatibility, draw the ABO table with antigens and antibodies: red cell and plasma compatibility rules follow logically and you will not reverse them under pressure.`,
    `Examiners like the TRALI versus TACO comparison: learn blood pressure, JVP, BNP and response to diuretic as the four discriminating features.`,
    `In a viva on major haemorrhage, start with stopping the bleeding and calling for help before talking about products and ratios.`,
    `Know the storage conditions of each component, and explain why platelets carry the highest bacterial risk (stored at 20–24 °C).`,
    `Quote evidence by name with its key message: TRICC (restrictive is safe), PROPPR (1:1:1 improves early haemostasis), CRASH-2 and WOMAN (early tranexamic acid), TAPS (preoperative transfusion in sickle cell disease).`,
    `For paediatric questions, always give doses in mL/kg and mention the formula weight × desired Hb rise × 4 for red cells.`,
  ],

  clinicalPearls: [
    `Take the crossmatch sample before you hang the first unit of emergency group O blood; afterwards the patient's group becomes hard to read.`,
    `A purple or very dark unit, or rigors with hypotension during platelets, should make you think of bacterial contamination: stop, culture the patient and the bag, and give antibiotics.`,
    `An anaesthetised patient cannot tell you about loin pain; unexplained hypotension, oozing from the wound or red urine in theatre may be a haemolytic reaction.`,
    `If one unit raises the haemoglobin less than about 1 g/dL in an adult, look for ongoing bleeding, haemolysis or a large spleen before ordering more.`,
    `In massive transfusion, give calcium early and often; hypocalcaemia from citrate quietly worsens both hypotension and clotting.`,
    `Fibrinogen is the first factor to run out in major bleeding; in postpartum haemorrhage a level below 2 g/L should prompt cryoprecipitate or fibrinogen concentrate.`,
    `In sickle cell disease aim for a preoperative haemoglobin around 10 g/dL and no higher with simple transfusion; a crisis several days after transfusion may be delayed haemolysis.`,
    `A single unit of FFP in an adult is almost always a wasted unit; the dose is 15 mL/kg, roughly four units.`,
  ],

  commonMistakes: [
    `Pre-labelling sample tubes or labelling them at the nurses' station instead of at the bedside, which causes wrong-blood-in-tube errors.`,
    `Reassuring yourself with a normal first haemoglobin in a shocked trauma patient and delaying blood.`,
    `Giving large volumes of crystalloid in major haemorrhage instead of moving early to blood products, causing dilutional coagulopathy and hypothermia.`,
    `Transfusing two units by habit in a stable patient when one unit and reassessment would suffice.`,
    `Running blood through the same line as dextrose, Ringer's lactate or drugs, or warming units in hot water.`,
    `Giving FFP to correct a mildly raised INR before a minor procedure in a patient who is not bleeding.`,
    `Treating breathlessness after transfusion with furosemide without considering TRALI, or ignoring TACO risk in an elderly patient with heart failure.`,
    `Using fresh blood from a parent or sibling for an immunocompromised patient or neonate without irradiation, risking TA-GvHD.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Norfolk D, ed. Handbook of Transfusion Medicine. 5th ed. Norwich: The Stationery Office (UK Blood Services); 2013.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `World Health Organization. Educational modules on clinical use of blood. Geneva: World Health Organization; 2021.`,
    `Carson JL, Stanworth SJ, Guyatt G, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892–1902.`,
    `Hébert PC, Wells G, Blajchman MA, et al. A multicenter, randomized, controlled clinical trial of transfusion requirements in critical care. N Engl J Med. 1999;340(6):409–417.`,
    `Carson JL, Brooks MM, Hébert PC, et al. Restrictive or liberal transfusion strategy in myocardial infarction and anemia (MINT). N Engl J Med. 2023;389(26):2446–2456.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). Lancet. 2010;376(9734):23–32.`,
    `WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN). Lancet. 2017;389(10084):2105–2116.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
    `Maitland K, Kiguli S, Olupot-Olupot P, et al. Immediate transfusion in African children with uncomplicated severe anemia (TRACT). N Engl J Med. 2019;381(5):407–419.`,
    `Delaney M, Wendel S, Bercovitz RS, et al. Transfusion reactions: prevention, diagnosis, and treatment. Lancet. 2016;388(10061):2825–2836.`,
    `Hunt BJ, Allard S, Keeling D, et al. A practical guideline for the haematological management of major haemorrhage. Br J Haematol. 2015;170(6):788–803.`,
    `New HV, Berryman J, Bolton-Maggs PHB, et al. Guidelines on transfusion for fetuses, neonates and older children. Br J Haematol. 2016;175(5):784–828.`,
    `Cohn CS, Delaney M, Johnson ST, Katz LM, eds. AABB Technical Manual. 20th ed. Bethesda: AABB; 2020.`,
    `Carson JL, Terrin ML, Noveck H, et al. Liberal or restrictive transfusion in high-risk patients after hip surgery (FOCUS). N Engl J Med. 2011;365(26):2453–2462.`,
    `Mazer CD, Whitlock RP, Fergusson DA, et al. Restrictive or liberal red-cell transfusion for cardiac surgery (TRICS III). N Engl J Med. 2017;377(22):2133–2144.`,
    `HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT). Lancet. 2020;395(10241):1927–1936.`,
    `Baharoglu MI, Cordonnier C, Al-Shahi Salman R, et al. Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH). Lancet. 2016;387(10038):2605–2613.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 32-year-old man of blood group B Rh(D) positive is bleeding from a stab wound and needs red cells before a crossmatch can be completed. His group has been confirmed on two samples. Which red cells are suitable?`,
      options: [
        `Group B or group O red cells`,
        `Group A or group O red cells`,
        `Group AB red cells only`,
        `Group B or group AB red cells`,
        `Group O red cells only`,
      ],
      correctAnswer: 0,
      explanation: `A group B patient has anti-A in his plasma, so he can safely receive red cells lacking the A antigen: group B (identical) or group O. Group A and group AB cells carry A antigen and would cause intravascular haemolysis. Group O only is safe but unnecessarily restrictive once his group is confirmed, and wastes the scarce universal stock. Choosing B or AB reverses the rule by confusing red cell compatibility with plasma compatibility, which runs in the opposite direction.`,
    },
    {
      id: 'q2',
      question: `A 24-year-old woman with a ruptured ectopic pregnancy is in class III shock and her group is not yet known. The emergency fridge holds group O D positive and group O D negative units. What is the most appropriate first red cell choice?`,
      options: [
        `Group O D positive, as it is more plentiful`,
        `Group O D negative red cells`,
        `Wait for group-specific blood in 10–15 minutes`,
        `Group AB D negative red cells`,
        `Fresh whole blood from her husband`,
      ],
      correctAnswer: 1,
      explanation: `In a woman of childbearing potential with an unknown group, emergency red cells should be group O D negative to avoid anti-D sensitisation and future haemolytic disease of the newborn. O D positive is acceptable for men and older women when D negative stock is short, and could be used here only if no D negative blood existed. Waiting for group-specific blood in class III shock risks death. AB cells are incompatible with group O recipients, and fresh blood from her husband is unscreened and unnecessary.`,
    },
    {
      id: 'q3',
      question: `A house officer is asked to take a crossmatch sample from a confused elderly man at 2 a.m. The nurse has printed and attached labels to tubes at the station to save time. What should the house officer do?`,
      options: [
        `Use the labelled tubes because the nurse has checked the details`,
        `Use the tubes but ask the patient his name first`,
        `Discard the pre-labelled tubes, identify the patient by wristband and label new tubes at the bedside`,
        `Take the sample and ask the laboratory to confirm identity`,
        `Defer the sample until the morning when the patient is less confused`,
      ],
      correctAnswer: 2,
      explanation: `Pre-labelled tubes are a classic cause of wrong-blood-in-tube errors, the root of most fatal ABO-incompatible transfusions. The correct practice is to identify the patient positively (wristband when he cannot state his details reliably) and label the tube at the bedside immediately after collection. Asking a confused patient his name is unreliable. The laboratory cannot detect a mislabelled sample from a first-time patient. Deferring the sample may delay needed blood and does not solve the identification problem.`,
    },
    {
      id: 'q4',
      question: `Fifteen minutes into a red cell transfusion after a hemicolectomy, a 58-year-old woman develops rigors, loin pain, a temperature of 39.2 °C and a blood pressure of 80/40 mmHg. What is the most important immediate action?`,
      options: [
        `Give paracetamol and slow the transfusion`,
        `Give chlorphenamine and continue the transfusion`,
        `Give intravenous furosemide`,
        `Stop the transfusion, keep the line open with saline and resuscitate`,
        `Send blood cultures and complete the unit to avoid wastage`,
      ],
      correctAnswer: 3,
      explanation: `Rigors, loin pain, fever and hypotension early in a transfusion suggest an acute haemolytic reaction or bacterial contamination, both life-threatening. The first step is to stop the transfusion, keep the cannula patent with saline through a new set, resuscitate and then check identity and call for help. Paracetamol and slowing are for a mild febrile reaction in a well patient. Chlorphenamine treats urticaria only. Furosemide treats overload, which this is not. Completing the unit would increase the dose of incompatible or contaminated blood.`,
    },
    {
      id: 'q5',
      question: `Three hours after receiving two units of FFP for a coagulopathy, a 45-year-old man becomes breathless with SpO2 of 84% on air, BP 88/50 mmHg, temperature 38.4 °C, a normal JVP and bilateral infiltrates on chest X-ray. BNP is normal. What is the most likely diagnosis?`,
      options: [
        `Transfusion-associated circulatory overload`,
        `Acute haemolytic transfusion reaction`,
        `Anaphylaxis to plasma proteins`,
        `Aspiration pneumonitis`,
        `Transfusion-related acute lung injury`,
      ],
      correctAnswer: 4,
      explanation: `Acute hypoxaemia with bilateral infiltrates within 6 hours of a plasma-rich product, with hypotension, fever, normal JVP and normal BNP, is typical of TRALI, caused by donor anti-HLA or anti-neutrophil antibodies. TACO would show hypertension, raised JVP and high BNP. Haemolysis presents with loin pain and haemoglobinuria rather than isolated lung injury. Anaphylaxis occurs within minutes with bronchospasm and angioedema. Aspiration is possible but less likely without a clear event and does not explain the timing.`,
    },
    {
      id: 'q6',
      question: `An 82-year-old woman with heart failure and a haemoglobin of 6.8 g/dL after hip fracture fixation receives two units of red cells over 2 hours. She becomes breathless with BP 178/96 mmHg, raised JVP and basal crackles. What is the best management?`,
      options: [
        `Stop the transfusion, sit her up, give oxygen and intravenous furosemide`,
        `Continue the transfusion and give hydrocortisone`,
        `Give intramuscular adrenaline 0.5 mg`,
        `Start broad-spectrum antibiotics and send cultures from the bag`,
        `Give a further fluid bolus of 500 mL saline`,
      ],
      correctAnswer: 0,
      explanation: `Breathlessness with hypertension, raised JVP and crackles after rapid transfusion in an elderly woman with heart failure is TACO. Management is to stop the transfusion, sit her up, give oxygen and a diuretic. It could have been prevented by one unit at a time, slower rates and a prophylactic diuretic. Hydrocortisone and adrenaline treat allergic and anaphylactic reactions, which lack these features. Antibiotics are for septic reactions with fever and hypotension. More fluid would worsen pulmonary oedema.`,
    },
    {
      id: 'q7',
      question: `A 70 kg man with blunt trauma is in haemorrhagic shock and the major haemorrhage protocol is activated. Which strategy best reflects current damage control resuscitation?`,
      options: [
        `Two litres of warmed crystalloid, then red cells if he remains hypotensive`,
        `Early red cells, plasma and platelets in a ratio approaching 1:1:1, with tranexamic acid and rapid haemorrhage control`,
        `Red cells only until laboratory coagulation results are available`,
        `Colloid infusion to restore normal blood pressure before surgery`,
        `Plasma only, as coagulopathy is the main cause of death`,
      ],
      correctAnswer: 1,
      explanation: `Damage control resuscitation uses early balanced blood components approaching 1:1:1, tranexamic acid, minimal crystalloid, permissive hypotension without head injury, prevention of hypothermia and early surgical or radiological control. PROPPR found better early haemostasis with this ratio. Large crystalloid or colloid volumes dilute clotting factors and worsen the lethal triad. Waiting for laboratory results before giving plasma lets coagulopathy develop. Plasma alone fails to restore oxygen-carrying capacity.`,
    },
    {
      id: 'q8',
      question: `A 26-year-old motorcyclist arrives 90 minutes after a crash with a pelvic fracture, heart rate 130/min and BP 85/50 mmHg. Which tranexamic acid regimen is most appropriate?`,
      options: [
        `No tranexamic acid, as more than one hour has passed`,
        `1 g IV only if fibrinogen is below 1.5 g/L`,
        `1 g IV over 10 minutes, then 1 g IV over 8 hours`,
        `2 g orally now, then 1 g orally 8 hourly`,
        `4 g IV over 24 hours, as used for gastrointestinal bleeding`,
      ],
      correctAnswer: 2,
      explanation: `CRASH-2 showed reduced mortality with tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours in bleeding trauma, with greatest benefit when given early and no benefit, possibly harm, after 3 hours. At 90 minutes he is within the window. TXA is not withheld while waiting for fibrinogen results. Oral dosing is too slow and unreliable in shock. High-dose regimens were tested in HALT-IT for GI bleeding and increased thrombosis without benefit.`,
    },
    {
      id: 'q9',
      question: `During massive transfusion of 12 units of products in 2 hours, a patient remains hypotensive despite adequate filling, with a prolonged QT on the monitor and an ionised calcium of 0.82 mmol/L. What is the best treatment?`,
      options: [
        `Intravenous sodium bicarbonate`,
        `Intravenous furosemide`,
        `Insulin and dextrose`,
        `10 mL of 10% calcium chloride intravenously`,
        `More fresh frozen plasma`,
      ],
      correctAnswer: 3,
      explanation: `Citrate in blood products binds ionised calcium, and in shock the liver cannot clear it fast enough, producing hypocalcaemia with hypotension, reduced contractility, prolonged QT and impaired clotting. Calcium chloride 10 mL of 10% (or calcium gluconate 30 mL of 10%) corrects it. Bicarbonate does not address the cause and lowers ionised calcium further. Insulin and dextrose treat hyperkalaemia, which shortens rather than prolongs QT. More FFP adds more citrate. Furosemide is irrelevant.`,
    },
    {
      id: 'q10',
      question: `A 40-year-old man with uncomplicated iron deficiency anaemia (Hb 9.2 g/dL) is booked for open right hemicolectomy for a caecal adenocarcinoma in 3 weeks. What is the most appropriate preoperative plan for his anaemia?`,
      options: [
        `Transfuse two units of red cells the day before surgery`,
        `Proceed without intervention because Hb is above 7 g/dL`,
        `Start oral iron the evening before surgery`,
        `Give erythropoietin weekly until surgery`,
        `Give intravenous iron now and recheck the haemoglobin before surgery`,
      ],
      correctAnswer: 4,
      explanation: `Patient blood management calls for correcting preoperative anaemia; colorectal cancer commonly causes iron deficiency. With surgery 3 weeks away and ongoing blood loss, intravenous iron raises haemoglobin and iron stores faster and more reliably than oral iron. Transfusing a stable patient simply to reach a number exposes him to avoidable risks. Ignoring the anaemia increases the chance of perioperative transfusion. Oral iron the night before is useless, and erythropoietin is not first line in iron deficiency.`,
    },
    {
      id: 'q11',
      question: `A 22-year-old woman with HbSS sickle cell disease and a baseline haemoglobin of 7.5 g/dL is scheduled for elective laparoscopic cholecystectomy. What transfusion plan is best supported by evidence?`,
      options: [
        `Preoperative transfusion to about 10 g/dL with Rh and K matched red cells`,
        `No transfusion, because laparoscopic surgery is low risk`,
        `Transfuse to 14 g/dL to maximise oxygen delivery`,
        `Transfuse fresh whole blood from her mother on the morning of surgery`,
        `Give two units of FFP before induction`,
      ],
      correctAnswer: 0,
      explanation: `The TAPS trial showed that preoperative transfusion to about 10 g/dL in HbSS patients having low or medium risk surgery, including cholecystectomy, reduced complications, mainly acute chest syndrome. Rh (C, c, E, e) and K matched cells reduce alloimmunisation, which is common in sickle cell disease. Withholding transfusion increased complications in TAPS. A haemoglobin of 14 g/dL would cause hyperviscosity and crises. Unirradiated blood from a relative risks TA-GvHD, and FFP has no role.`,
    },
    {
      id: 'q12',
      question: `A haematology patient on a surgical ward develops fever 39.8 °C, rigors and BP 70/40 mmHg twenty minutes after starting an apheresis platelet transfusion. Identity checks are correct. What is the most likely cause?`,
      options: [
        `Febrile non-haemolytic transfusion reaction`,
        `Bacterial contamination of the platelet unit`,
        `Transfusion-associated circulatory overload`,
        `Post-transfusion purpura`,
        `Mild allergic reaction`,
      ],
      correctAnswer: 1,
      explanation: `Platelets are stored at 20–24 °C, which allows bacterial growth, so they carry the highest risk of septic transfusion reactions. High fever, rigors and profound hypotension soon after starting a unit suggest sepsis: stop, culture patient and bag, give antibiotics and alert the blood bank. A febrile non-haemolytic reaction does not cause shock. TACO causes hypertension and breathlessness. Post-transfusion purpura is a thrombocytopenia occurring about a week later. Allergic reactions cause urticaria, not septic shock.`,
    },
    {
      id: 'q13',
      question: `A 6-year-old boy weighing 20 kg with a haemoglobin of 5 g/dL after a femoral fracture needs red cells in additive solution to raise his haemoglobin by about 4 g/dL. Using the standard formula, what volume should be prescribed?`,
      options: [
        `80 mL`,
        `160 mL`,
        `320 mL`,
        `480 mL`,
        `Two adult units`,
      ],
      correctAnswer: 2,
      explanation: `For red cells in additive solution the commonly used formula is volume (mL) = weight (kg) × desired Hb rise (g/dL) × 4, which gives 20 × 4 × 4 = 320 mL. Paediatric transfusions are prescribed in millilitres, not units. 80 mL and 160 mL would under-correct, and 480 mL uses a factor of 6, which applies to whole blood rather than red cells. Prescribing two adult units risks overload and wastes product; doses should not exceed an adult unit without review.`,
    },
    {
      id: 'q14',
      question: `A 68-year-old man on warfarin for atrial fibrillation (INR 4.8) has a perforated duodenal ulcer and needs laparotomy within the hour. What is the best way to reverse his anticoagulation?`,
      options: [
        `Withhold warfarin and wait for the INR to fall`,
        `Give FFP 2 units only`,
        `Give oral vitamin K 1 mg`,
        `Give prothrombin complex concentrate plus intravenous vitamin K 5–10 mg`,
        `Give protamine sulfate`,
      ],
      correctAnswer: 3,
      explanation: `Emergency warfarin reversal requires prothrombin complex concentrate, which replaces factors II, VII, IX and X within minutes, together with intravenous vitamin K 5–10 mg to sustain the correction once the PCC wears off. FFP is a second-line alternative that needs about 15 mL/kg, far more than 2 units, and acts slowly because of the volume. Oral low-dose vitamin K takes many hours. Waiting is not compatible with an hour's deadline. Protamine reverses heparin, not warfarin.`,
    },
    {
      id: 'q15',
      question: `Eight days after a transfusion for postpartum haemorrhage, a 29-year-old woman who had two previous pregnancies develops jaundice and a fall in haemoglobin from 10.1 to 7.4 g/dL. The direct antiglobulin test is positive and a new anti-Jka is identified. What is the diagnosis?`,
      options: [
        `Acute haemolytic transfusion reaction`,
        `Transfusion-transmitted hepatitis B`,
        `Post-transfusion purpura`,
        `Autoimmune haemolytic anaemia unrelated to transfusion`,
        `Delayed haemolytic transfusion reaction`,
      ],
      correctAnswer: 4,
      explanation: `A previously sensitised patient, here by pregnancy, can have an antibody below the detection limit at crossmatch. Kidd antibodies characteristically fade and then rise briskly after re-exposure, causing a delayed haemolytic reaction 3–14 days later with falling haemoglobin, jaundice, a positive DAT and a newly identifiable alloantibody. Acute haemolysis occurs within minutes to hours. Hepatitis B would take weeks to months and would not cause a positive DAT. Post-transfusion purpura affects platelets, not red cells.`,
    },
    {
      id: 'q16',
      question: `A father offers to donate fresh blood directly for his 3-week-old son, who needs transfusion after neonatal surgery. The hospital has an irradiator. Which risk is specifically reduced by irradiating this unit?`,
      options: [
        `Transfusion-associated graft-versus-host disease`,
        `Febrile non-haemolytic reaction`,
        `Transfusion-related acute lung injury`,
        `Transmission of hepatitis B`,
        `Transfusion-associated circulatory overload`,
      ],
      correctAnswer: 0,
      explanation: `Blood from a first-degree relative shares HLA haplotypes with the recipient, so donor lymphocytes may escape rejection, engraft and cause TA-GvHD, which is almost always fatal. Neonates are also immunologically immature. Irradiation inactivates donor lymphocytes and prevents this. Leucodepletion, not irradiation, reduces febrile reactions. TRALI is reduced by male-donor plasma strategies. Irradiation does not inactivate viruses such as hepatitis B, which need donor screening. TACO is prevented by careful dosing by weight.`,
    },
    {
      id: 'q17',
      question: `A 52-year-old woman on the ward after an uncomplicated mastectomy has a haemoglobin of 7.6 g/dL. She has no cardiac history, is not bleeding, and is asymptomatic with a pulse of 84/min. What is the most appropriate management?`,
      options: [
        `Transfuse two units of red cells`,
        `Do not transfuse; monitor, and treat any iron deficiency`,
        `Transfuse one unit and recheck the haemoglobin`,
        `Give FFP to improve volume`,
        `Transfuse whole blood to reach 10 g/dL`,
      ],
      correctAnswer: 1,
      explanation: `In a stable, asymptomatic adult without cardiovascular disease, restrictive guidelines advise transfusion only below about 7 g/dL. At 7.6 g/dL with no bleeding and no symptoms, transfusion offers no benefit and exposes her to risk; monitor and correct iron deficiency. A single-unit policy is the right approach once transfusion is indicated, but here it is not. Two units or transfusing to 10 g/dL reflects outdated liberal practice. FFP is never a volume expander.`,
    },
    {
      id: 'q18',
      question: `A 30-year-old woman has a major postpartum haemorrhage after caesarean section. Despite uterotonics and 4 units of red cells, she oozes from the wound. Platelets are 92 × 10⁹/L, PT ratio 1.3 and fibrinogen 1.1 g/L. Which product is most needed now?`,
      options: [
        `Platelets`,
        `Further red cells only`,
        `Cryoprecipitate or fibrinogen concentrate`,
        `Albumin 20%`,
        `Vitamin K intravenously`,
      ],
      correctAnswer: 2,
      explanation: `Fibrinogen falls early in obstetric haemorrhage and a level below 2 g/L predicts progression to severe bleeding. At 1.1 g/L, with diffuse oozing, she needs cryoprecipitate (typically two adult pools) or fibrinogen concentrate, alongside tranexamic acid. Her platelet count, above 50 × 10⁹/L, is adequate. Red cells alone do not fix the clotting defect. Albumin has no haemostatic role. Vitamin K acts slowly and corrects vitamin K-dependent factors, not fibrinogen.`,
    },
    {
      id: 'q19',
      question: `During an elective transfusion, a 35-year-old man develops itchy urticaria on the trunk. His pulse, blood pressure, temperature and breathing are unchanged and the identity check is correct. What is the best management?`,
      options: [
        `Stop the transfusion permanently and send a full haemolysis screen`,
        `Give intramuscular adrenaline and call the resuscitation team`,
        `Give intravenous furosemide`,
        `Pause the unit, give an antihistamine and restart slowly if the rash settles`,
        `Continue the transfusion at a faster rate to finish quickly`,
      ],
      correctAnswer: 3,
      explanation: `Isolated urticaria without hypotension, airway or breathing involvement is a mild allergic reaction to donor plasma proteins. Pause the unit, give an antihistamine such as chlorphenamine, and restart slowly with close observation if symptoms settle. Adrenaline is for anaphylaxis with hypotension, bronchospasm or angioedema. Permanently stopping and a full haemolysis work-up are unnecessary for isolated urticaria with stable observations. Furosemide treats overload. Speeding up increases exposure to the allergen and is unsafe.`,
    },
    {
      id: 'q20',
      question: `A patient with a negative antibody screen is to have elective open colectomy. The hospital audit shows this operation uses blood in very few cases. The theatre list requests a crossmatch of four units for every patient. What change best applies blood ordering principles?`,
      options: [
        `Crossmatch six units to be safe`,
        `Request fresh blood less than 5 days old`,
        `Crossmatch two units and give them routinely at the end of surgery`,
        `Order FFP with every crossmatch`,
        `Use group and save according to a maximum surgical blood ordering schedule`,
      ],
      correctAnswer: 4,
      explanation: `A maximum surgical blood ordering schedule, based on local audit, recommends group and save for operations that rarely need blood. With a negative antibody screen, crossmatched units can be issued within minutes if needed. Routine crossmatching of four units ties up stock and raises the crossmatch-to-transfusion ratio. Crossmatching more is the opposite of good practice. Routine transfusion at the end of surgery is unjustified. Fresh blood is not needed in adults, and routine FFP has no evidence base.`,
    },
    {
      id: 'q21',
      question: `A 34-year-old Jehovah's Witness with capacity, needing elective myomectomy, refuses red cells, platelets and plasma but says she may accept some treatments. What is the best preoperative approach?`,
      options: [
        `Discuss each product and technique individually, document her decisions, optimise haemoglobin and plan cell salvage if acceptable`,
        `Tell her the operation cannot proceed unless she accepts blood`,
        `Respect her refusal publicly, but transfuse if she bleeds under anaesthesia`,
        `Ask her husband to consent to blood on her behalf`,
        `Seek a court order before surgery`,
      ],
      correctAnswer: 0,
      explanation: `An adult with capacity may refuse blood, and the refusal must be respected even if she bleeds. Good practice is a private, detailed discussion of each component, fraction and technique (such as cell salvage, albumin or fibrinogen concentrate), clear documentation, preoperative optimisation with iron and meticulous surgical planning. Refusing to operate without discussion is poor care. Transfusing against her stated wishes is assault. A spouse cannot consent for a competent adult, and courts are not involved for competent adults.`,
    },
    {
      id: 'q22',
      question: `A 3-year-old child in a Nigerian district hospital has malaria and a haemoglobin of 5.2 g/dL. She is alert, with no respiratory distress, no signs of shock and no other severity features. Based on the TRACT trial, what is the best initial approach?`,
      options: [
        `Immediate transfusion of 30 mL/kg whole blood`,
        `Treat the malaria and monitor closely, transfusing if severity features develop or Hb falls below 4 g/dL`,
        `Immediate transfusion of 10 mL/kg FFP`,
        `Exchange transfusion`,
        `Transfuse red cells to a target of 12 g/dL`,
      ],
      correctAnswer: 1,
      explanation: `TRACT found that in African children with uncomplicated severe anaemia (Hb 4–6 g/dL with no severity features), close monitoring without immediate transfusion was safe and spared blood. She needs antimalarial treatment and observation, with transfusion if Hb falls below 4 g/dL or severity features appear. Immediate whole blood transfusion is not required. FFP has no role in anaemia. Exchange transfusion is reserved for specific indications, and transfusing to 12 g/dL wastes blood and risks overload.`,
    },
    {
      id: 'q23',
      question: `A unit of red cells is collected from the blood bank at 10:00 for a ward patient, but the cannula tissues and is not replaced until 14:45. The unit has stayed on the trolley at room temperature. What should be done?`,
      options: [
        `Transfuse it quickly over 30 minutes`,
        `Refrigerate it in the ward drug fridge and use it later`,
        `Transfuse it through a blood warmer`,
        `Return it to the blood bank for safe disposal and request another unit`,
        `Transfuse it with a dose of antibiotic`,
      ],
      correctAnswer: 3,
      explanation: `Red cells should be transfused within 4 hours of leaving controlled storage, because bacteria multiply at room temperature. After nearly 5 hours out of the cold chain this unit is unsafe and should be returned to the blood bank for documented disposal, and a new unit requested when the patient is ready. Transfusing quickly or through a warmer does not remove contamination. A ward drug fridge is not a monitored blood fridge. Prophylactic antibiotics are not a substitute for safe practice.`,
    },
    {
      id: 'q24',
      question: `A 44-year-old man with a gunshot wound to the liver is exsanguinating in a hospital that has no platelets or cryoprecipitate in stock. Screened donors are available on site. Which measure best supports haemostasis while surgical control is obtained?`,
      options: [
        `Large volumes of warmed crystalloid`,
        `Stored whole blood older than 3 weeks`,
        `Albumin 4.5% infusion`,
        `Vitamin K 10 mg intravenously`,
        `Fresh whole blood from screened, ABO-compatible donors under a written protocol`,
      ],
      correctAnswer: 4,
      explanation: `Where platelets and cryoprecipitate are unavailable, fresh warm whole blood from screened, compatible donors provides functioning platelets, fibrinogen and labile factors alongside red cells, and is used in military and resource-limited practice under protocol. Crystalloid and albumin dilute clotting factors and worsen coagulopathy. Old stored whole blood has few functioning platelets and reduced factors V and VIII. Vitamin K acts slowly and does not address consumptive coagulopathy. Surgical control of the liver bleeding remains the priority.`,
    },
    {
      id: 'q25',
      question: `A 60-year-old man is given a unit of red cells intended for another patient in the next bed. He is group A; the unit is group B. Ten minutes later he becomes hypotensive and oozes from cannula sites. After stopping the transfusion and resuscitating, what else must be done urgently?`,
      options: [
        `Alert the blood bank immediately, because the other patient may have received this patient's unit`,
        `Restart the unit slowly with hydrocortisone cover`,
        `Wait for the DAT result before informing anyone`,
        `Give platelets as first-line treatment`,
        `Start oral iron to replace haemolysed cells`,
      ],
      correctAnswer: 0,
      explanation: `A wrong-unit transfusion often means two errors: the unit meant for another patient may have been given here, and this patient's unit may be on its way into the neighbour. Alert the blood bank immediately so that both patients are protected, send samples for investigation, return the bag, and report the incident. Restarting an incompatible unit is dangerous. Waiting for results delays protecting the second patient. Platelets are not first-line for haemolytic DIC, and oral iron is irrelevant.`,
    },
  ],
};

export default article;
