import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Management of Salmonellosis: Typhoid Perforation and Other Surgical Complications`,

  overview: `Typhoid fever is usually thought of as a medical illness, managed by physicians and paediatricians with antibiotics and fluids. In West Africa it is also a surgical disease. Typhoid intestinal perforation is one of the commonest reasons for an emergency laparotomy in Nigerian teaching hospitals, it falls mostly on children and young adults, and it still kills a proportion of patients that would be unthinkable for a perforated appendix or a perforated duodenal ulcer. A surgeon who works in Enugu will operate on typhoid perforations throughout a career, and the house officer on call will often be the first doctor to suspect one in a febrile child whose abdomen has suddenly become rigid.

Salmonellosis is broader than typhoid perforation. The genus Salmonella causes enteric fever (typhoid and paratyphoid), gastroenteritis, and invasive non-typhoidal disease, and each of these can reach the surgeon: as massive lower gastrointestinal bleeding, acalculous cholecystitis and gallbladder perforation, splenic and liver abscesses, osteomyelitis and septic arthritis in children with sickle cell disease, infected (mycotic) aneurysms in elderly patients with atherosclerotic aortas, and soft-tissue abscesses in the immunocompromised. The chronic carrier state, in which the gallbladder becomes a reservoir, is itself a surgical question when antibiotics fail.

This lecture is written for students on Surgery 2 (general and emergency surgery), house officers and junior residents preparing for the WACS and NPMCN Part I examinations. It begins with the organism and its nomenclature, the global and Nigerian burden of disease and the rise of antimicrobial resistance. It then explains the pathogenesis that makes the terminal ileum perforate and bleed, and describes the clinical picture of enteric fever. The core of the lecture is typhoid intestinal perforation: recognition, differential diagnosis, investigation, resuscitation, the choice of operation, postoperative care and the management of complications. Later sections deal with haemorrhage, hepatobiliary and splenic complications, bone and joint infection, vascular infection, special groups, prognosis, prevention, and the practical realities of managing these patients where resources are limited.

Two principles run through the whole lecture. First, perforation is a surgical emergency in which delay is the main modifiable cause of death: the patient needs resuscitation measured in hours, not days, and then an operation. Second, the operation must fit the patient, not the surgeon's preference: a fit child with a single small perforation and little soiling needs something very different from a shocked, malnourished adolescent with several perforations and a week of faecal peritonitis.`,

  learningObjectives: [
    `Describe the classification and nomenclature of Salmonella, and distinguish enteric fever from non-typhoidal salmonellosis and invasive non-typhoidal disease.`,
    `Explain the pathogenesis of typhoid ileal ulceration and why perforation and haemorrhage occur on the antimesenteric border of the terminal ileum, usually late in the illness.`,
    `Recognise the clinical features of typhoid intestinal perforation, including the atypical and masked presentations in children and in the severely ill, and list its differential diagnoses.`,
    `Select and interpret investigations for enteric fever and for its surgical complications, including the limitations of the Widal test and of plain radiography.`,
    `Plan the resuscitation, antibiotic therapy and timing of surgery for a patient with typhoid perforation according to current sepsis principles.`,
    `Choose an appropriate operation (simple closure, wedge excision, segmental resection with anastomosis, right hemicolectomy or ileostomy) for a given operative finding and patient condition, and justify the choice.`,
    `Anticipate, prevent and manage postoperative complications, especially surgical site infection, wound dehiscence, enterocutaneous fistula and residual intra-abdominal sepsis.`,
    `Outline the surgical management of typhoid haemorrhage, typhoid cholecystitis, the chronic carrier state, splenic abscess, Salmonella osteomyelitis and mycotic aneurysm.`,
    `Describe prevention, including water and sanitation and typhoid conjugate vaccines, and adapt management to a resource-limited setting.`,
  ],

  sections: [
    {
      title: `The Organism, Definitions and Nomenclature`,
      content: `Salmonella is a genus of Gram-negative, facultatively anaerobic, motile, non-lactose-fermenting bacilli of the family Enterobacteriaceae. Almost all organisms that cause human disease belong to one species, **Salmonella enterica**, and within it to subspecies enterica. This subspecies is divided into more than 2,500 serovars by the Kauffmann–White scheme, which types the somatic (O), flagellar (H) and, for some serovars, capsular (Vi) antigens. In practice the serovar name is written with a capital letter and not in italics, so the correct form is Salmonella enterica serovar Typhi, abbreviated to Salmonella Typhi or S. Typhi. Older texts write "S. typhi" as though it were a species; you will meet both forms in examinations.

For clinical purposes the serovars fall into two groups, which behave very differently.`,
      subsections: [
        {
          title: `Typhoidal and non-typhoidal serovars`,
          content: `| Feature | Typhoidal Salmonella | Non-typhoidal Salmonella (NTS) |
|---|---|---|
| Serovars | Typhi; Paratyphi A, B and C | Enteritidis, Typhimurium and many others |
| Host range | Humans only | Wide: poultry, cattle, reptiles, humans |
| Source | Human cases and carriers via water and food | Animal products (eggs, poultry, meat), cross-contamination |
| Usual disease | Enteric fever (systemic illness) | Self-limiting gastroenteritis in healthy hosts |
| Invasive disease | The rule | In infants, the elderly, HIV, malaria, sickle cell, malnutrition |
| Surgical relevance | Ileal perforation, haemorrhage, cholecystitis, carriage | Mycotic aneurysm, osteomyelitis, abscesses, septic arthritis |
| Vaccine | Vi polysaccharide, Ty21a, conjugate (TCV) | None licensed |

Because S. Typhi and the Paratyphi serovars infect only humans, every case comes from another human, either an acute case or a chronic carrier. This is the epidemiological basis of prevention: interrupt faecal–oral transmission with safe water, sanitation and food hygiene, and the disease disappears, as it did in Europe and North America in the early twentieth century.`,
        },
        {
          title: `Definitions used in this lecture`,
          content: `- **Enteric fever**: a systemic febrile illness caused by S. Typhi (typhoid fever) or S. Paratyphi A, B or C (paratyphoid fever). The two are clinically indistinguishable, though paratyphoid is often milder.
- **Typhoid intestinal perforation (TIP)**: a full-thickness breach of the bowel wall, almost always the terminal ileum, through a typhoid ulcer, producing peritonitis. Many West African surgeons also use the term "typhoid ileal perforation".
- **Typhoid haemorrhage**: bleeding from erosion of a vessel in the base of an ileal ulcer, ranging from occult blood to exsanguinating melaena or maroon stools.
- **Invasive non-typhoidal Salmonella (iNTS) disease**: bacteraemia or focal infection (meningitis, osteomyelitis) with a non-typhoidal serovar. In sub-Saharan Africa it is a leading cause of bloodstream infection in young children.
- **Convalescent excretion**: shedding of the organism in stool for weeks to three months after recovery.
- **Chronic carrier**: a person who excretes S. Typhi or Paratyphi in stool or urine for more than one year after infection. Most chronic carriers are women and many have gallstones.
- **Relapse**: return of symptoms, usually two to three weeks after apparent cure, with the same organism.`,
        },
        {
          title: `Virulence factors that matter clinically`,
          content: `The behaviour of S. Typhi is explained by a small number of virulence systems.

- **Vi capsular polysaccharide**: masks the organism from complement and antibody, reducing the inflammatory response in the gut. This explains why typhoid usually begins without diarrhoea. The Vi antigen is the basis of the polysaccharide and conjugate vaccines.
- **Type III secretion systems** encoded on Salmonella pathogenicity islands 1 and 2: SPI-1 allows invasion of epithelial cells and M cells; SPI-2 allows survival and multiplication inside macrophage vacuoles. Intracellular survival explains the long incubation, the relapses, and why drugs that penetrate cells (fluoroquinolones, azithromycin) work well.
- **Typhoid toxin**: a genotoxin expressed inside infected cells, thought to contribute to systemic features.
- **Biofilm formation on gallstones**: allows persistence in the gallbladder and underlies chronic carriage.`,
        },
      ],
    },
    {
      title: `Epidemiology and the Burden of Disease`,
      content: `Typhoid is a disease of poor water and sanitation. The Global Burden of Disease 2017 analysis estimated about 14 million cases of typhoid and paratyphoid fever (about 11 million of them typhoid) and roughly 136,000 deaths worldwide in that year, with the highest incidence in South Asia and in parts of sub-Saharan Africa. The World Health Organization has quoted a range of 11–20 million cases and 128,000–161,000 deaths each year, and its more recent fact sheets give about 9 million cases and 110,000 deaths. These figures are modelled estimates, because most patients in endemic countries are never cultured, and they are likely to be underestimates in Africa, where blood culture is not widely available.

Transmission is faecal–oral, through water contaminated by sewage, food handled by carriers, and raw produce irrigated with contaminated water. The infecting dose is relatively high for S. Typhi (in volunteer studies of the order of a thousand to a million organisms), and it is lowered by anything that reduces gastric acidity, such as antacids, proton pump inhibitors, gastrectomy and achlorhydria. The incubation period is usually 7–14 days, with a range of about 3–60 days.`,
      subsections: [
        {
          title: `Africa, Nigeria and the surgical burden`,
          content: `Population-based surveillance in sub-Saharan Africa, notably the Typhoid Fever Surveillance in Africa Program, has confirmed that typhoid is common in many African settings, with the highest incidence in children of school age and in young adults. In Nigeria, typhoid perforation is reported in series from teaching hospitals across the country, and it is regularly among the leading causes of emergency laparotomy and of non-traumatic small bowel perforation. Hospital series from West Africa consistently report higher rates of perforation among hospitalised typhoid patients, and higher postoperative mortality, than series from Asia and from high-income countries. The reasons are a mixture of biology and health systems: late presentation, self-medication with inadequate antibiotics bought from patent medicine vendors, delays in referral and in getting to theatre, malnutrition, and limited critical care.

A practical point for the clinician in Enugu: the label "typhoid" is applied far more often than the disease occurs. Many febrile patients are diagnosed with "malaria and typhoid" on the strength of a Widal test alone. This both overtreats fever that is not typhoid (driving antimicrobial resistance) and, paradoxically, leads to undertreatment of real typhoid with short courses of whatever drug is cheapest.`,
        },
        {
          title: `Who gets typhoid perforation`,
          content: `- **Age**: in endemic West Africa, children and young adults predominate; perforation in children of school age is common in Nigerian paediatric surgical practice. In non-endemic countries it is rare and mostly affects travellers.
- **Sex**: most surgical series show a male predominance, although the reason is not established.
- **Timing in the illness**: classically the third week, but in endemic settings many patients perforate in the first or second week of symptoms, and children may perforate early.
- **Preceding treatment**: a high proportion of patients have taken antibiotics, antimalarials, analgesics or herbal remedies before arrival. Prior treatment does not protect against perforation and may mask it.
- **Other factors** associated with perforation in published series include male sex, short duration of symptoms before treatment, leucopenia, and inadequate antibiotic therapy, but these associations are not consistent enough to predict perforation in an individual patient.`,
        },
        {
          title: `Antimicrobial resistance`,
          content: `Antimicrobial resistance has reshaped the treatment of typhoid in three waves.

1. **Multidrug resistance (MDR)**, defined as resistance to the three original first-line drugs (chloramphenicol, ampicillin and co-trimoxazole), spread widely from the late 1980s and is common in Africa and Asia. These drugs should not be used empirically.
2. **Fluoroquinolone non-susceptibility** (reduced susceptibility or resistance to ciprofloxacin) became dominant in South Asia, much of it in the globally disseminated H58 lineage (genotype 4.3.1). Treatment failure with ciprofloxacin is common in such infections. Resistance is also reported in parts of Africa.
3. **Extensively drug-resistant (XDR) typhoid**, resistant to the first-line drugs, fluoroquinolones and third-generation cephalosporins, emerged in Sindh, Pakistan, from 2016. It remains susceptible to azithromycin and carbapenems.

The practical consequence is that the antibiotic choice should follow local susceptibility data and culture results wherever possible, and that a patient who is not improving on treatment needs a culture, not a change of drug at random.`,
        },
      ],
    },
    {
      title: `Pathogenesis and Pathology of the Typhoid Ulcer`,
      content: `Understanding the life cycle of S. Typhi explains the clinical timetable of typhoid and the site of its surgical complications.

1. **Ingestion and gastric passage**: organisms that survive gastric acid reach the small intestine.
2. **Invasion**: in the distal ileum the bacteria cross the epithelium, mainly through the M cells that overlie Peyer patches, and are taken up by macrophages of the lymphoid follicles.
3. **Lymphatic spread**: infected macrophages carry the organisms to the mesenteric lymph nodes.
4. **Primary bacteraemia**: a transient, clinically silent bacteraemia seeds the reticuloendothelial system: liver, spleen, bone marrow and the gallbladder. This corresponds to the incubation period.
5. **Multiplication and secondary bacteraemia**: after intracellular multiplication, organisms are released into the blood in larger numbers, and the clinical illness begins.
6. **Re-infection of the gut**: bile laden with bacteria from the infected gallbladder pours back into the intestine, re-inoculating the Peyer patches, which are already sensitised. The intense mononuclear response leads to hyperplasia, then necrosis, sloughing and ulceration.`,
      subsections: [
        {
          title: `Why the antimesenteric terminal ileum`,
          content: `Peyer patches are aggregated lymphoid follicles that lie on the antimesenteric border of the small bowel and are most numerous and largest in the terminal ileum. Typhoid ulcers therefore form here, and because Peyer patches are oval with their long axis parallel to the bowel, the ulcers are oval and lie along the long axis of the ileum. Contrast this with tuberculous ulcers, which spread along the circumferential lymphatics and are transverse ("girdle" ulcers) and which heal by fibrosis to produce strictures. Typhoid ulcers heal without significant fibrosis, so stricture after typhoid is rare.

Most typhoid perforations are found within the last 60 cm of the ileum, with the greatest concentration in the segment closest to the ileocaecal valve. Perforations occasionally occur in the jejunum, caecum, appendix or colon, which is why the whole bowel must be examined at operation.`,
        },
        {
          title: `Evolution of the lesion`,
          content: `The changes in the Peyer patch follow a rough weekly sequence, although the timing in an individual patient varies considerably.

| Stage | Approximate timing | Pathology | Clinical correlate |
|---|---|---|---|
| Hyperplasia | First week | Swelling of Peyer patches and mesenteric nodes | Fever, malaise, abdominal discomfort |
| Necrosis | Second week | Necrosis of the lymphoid tissue, mononuclear infiltrate | High fever, toxaemia, splenomegaly |
| Ulceration | Late second to third week | Sloughing leaves oval ulcers along the bowel axis | Risk of bleeding and perforation |
| Healing | Fourth week onwards | Re-epithelialisation with little fibrosis | Recovery or relapse |

Histologically the infiltrate is mononuclear: large macrophages containing bacteria, red cells and debris ("typhoid cells"), grouped into typhoid nodules, with a striking scarcity of neutrophils. This mononuclear picture parallels the leucopenia seen in the blood. The base of the ulcer may reach the serosa, where a thin, necrotic, yellow or grey patch marks an impending perforation; if a vessel in the base is eroded, the patient bleeds.

The perforation itself is usually a single round or oval hole of a few millimetres to a centimetre or more, with oedematous, friable, sometimes necrotic edges. Multiple perforations are common and should always be looked for: different series report them in roughly a fifth to a third or more of patients.`,
        },
        {
          title: `Systemic pathology`,
          content: `Typhoid is a systemic illness, and the patient who perforates is already sick. Hepatosplenomegaly reflects reticuloendothelial infection, and focal necrosis may be found in the liver. The bone marrow is infected, which explains both the high yield of marrow culture and the leucopenia, anaemia and thrombocytopenia. Myocarditis, encephalopathy, nephritis and disseminated intravascular coagulation complicate severe disease. Hypoalbuminaemia, hypokalaemia and hyponatraemia are common by the time a patient reaches theatre, and these affect anastomotic and wound healing as much as the peritonitis does.`,
        },
      ],
    },
    {
      title: `Clinical Features of Enteric Fever`,
      content: `The textbook picture is of a gradually rising fever over the first week, a sustained high fever in the second, complications in the third, and slow resolution in the fourth in those who survive. In endemic areas, and in children, the presentation is often less tidy. Fever is the one constant feature.`,
      subsections: [
        {
          title: `The classical course`,
          content: `| Period | Symptoms | Signs |
|---|---|---|
| First week | Insidious fever rising in a stepwise pattern, headache, malaise, myalgia, dry cough, abdominal discomfort, constipation more than diarrhoea in adults | Relative bradycardia, coated tongue |
| Second week | Sustained high fever, prostration, abdominal distension, diarrhoea ("pea soup" stools) | Rose spots on the trunk, tender abdomen, hepatosplenomegaly, apathy |
| Third week | Toxaemia, delirium ("typhoid state"), complications | Perforation, haemorrhage, myocarditis, encephalopathy |
| Fourth week | Gradual defervescence in survivors | Weight loss, weakness, risk of relapse |

Rose spots are small (2–4 mm) blanching pink macules on the lower chest and abdomen. They appear in a minority of patients and are hard to see on dark skin, so their absence means little. Relative bradycardia (pulse–temperature dissociation; the eponym Faget sign was coined for yellow fever but is often applied here) is a classical but unreliable sign, and it is less often seen in children.`,
        },
        {
          title: `Features in children and in endemic settings`,
          content: `- Young children often present with non-specific fever, vomiting and diarrhoea, and the illness can be mistaken for gastroenteritis, malaria or pneumonia.
- Relative bradycardia and rose spots are uncommon in children.
- Abdominal pain, tenderness and distension may be present before any perforation, making the diagnosis of a new perforation harder.
- Malaria coexists frequently in endemic areas; a positive malaria test does not exclude typhoid, and vice versa.
- Patients have often been treated before arrival, which modifies the fever curve and reduces the yield of blood culture.`,
        },
        {
          title: `Severe typhoid and non-surgical complications`,
          content: `Severe typhoid is characterised by altered consciousness (delirium, obtundation, coma), shock, or both. Other complications include myocarditis, hepatitis, pancreatitis, nephritis, haemolysis in G6PD deficiency, pneumonia and meningitis. Encephalopathy and shock carry a high mortality. These patients may also perforate, and the surgeon will often be asked to see a confused, febrile patient with a distended abdomen in whom examination is unreliable. In that situation the threshold for imaging and for laparotomy must be low.`,
        },
        {
          title: `The spectrum of surgical salmonellosis`,
          content: `Salmonella infection reaches the surgeon in many ways. The table summarises the main surgical problems, their usual organism and the key surgical decision.

| Complication | Usual organism | Typical patient | Key surgical decision |
|---|---|---|---|
| Ileal perforation | S. Typhi, Paratyphi | Child or young adult with fever for 1–3 weeks | Urgent laparotomy after resuscitation |
| Intestinal haemorrhage | S. Typhi | Third week, often with perforation risk | Transfuse; resect only if bleeding persists |
| Acute cholecystitis | S. Typhi | Acalculous, during enteric fever | Antibiotics; cholecystectomy if gangrene or perforation |
| Chronic carriage | S. Typhi | Women with gallstones | Cholecystectomy with antibiotics when drugs alone fail |
| Splenic abscess | Typhoidal and NTS | Sickle cell disease, prolonged fever | Drainage or splenectomy |
| Liver abscess | Typhoidal and NTS | Underlying liver or biliary disease | Percutaneous or open drainage |
| Osteomyelitis | NTS more than Typhi | Sickle cell disease | Antibiotics, drainage of pus, sequestrectomy |
| Septic arthritis | NTS | Sickle cell disease, immunosuppression | Urgent washout |
| Mycotic aneurysm | NTS | Elderly man with atherosclerosis | Excision, debridement, revascularisation |
| Soft-tissue abscess, empyema | NTS | HIV, diabetes, malignancy | Drainage |

The rest of this lecture deals first and in most detail with typhoid intestinal perforation, then with the others.`,
        },
      ],
    },
    {
      title: `Typhoid Intestinal Perforation: Recognition`,
      content: `The typical history is of fever for one to three weeks, often treated at home or at a chemist, followed by an abrupt worsening of abdominal pain, spreading from the right iliac fossa or lower abdomen to the whole abdomen, with vomiting and distension. The patient may say the pain "changed" or "became sharp" on a particular day. Some describe a sudden onset clearly; many, especially children and the obtunded, do not.

On examination the patient is febrile and toxic, often dehydrated, tachycardic and sometimes hypotensive. The abdomen is distended and tender, with guarding and rebound tenderness, and bowel sounds are reduced or absent. Classical board-like rigidity is less common than in perforated peptic ulcer, because the leak from the ileum is less chemically irritant than gastric acid and the abdominal wall of a wasted, toxic patient responds less. Loss of liver dullness on percussion suggests free gas. Rectal examination may reveal pelvic tenderness or a boggy pelvic collection.`,
      subsections: [
        {
          title: `The masked perforation`,
          content: `Several groups are at risk of a missed or late diagnosis:

- **The patient already on a medical ward** with typhoid, whose deterioration is attributed to the illness itself. Any new abdominal pain, increasing distension, new tachycardia, falling blood pressure or rising white count in such a patient should prompt a surgical review.
- **The obtunded or delirious patient**, who cannot report pain.
- **Young children**, who may present only with distension, vomiting, irritability and fever.
- **Patients given steroids** for severe typhoid, or strong analgesics, which blunt peritonism.
- **Patients who perforated days ago** and in whom the peritonitis has become localised by omentum and loops, presenting with a mass, an abscess or a faecal fistula through the abdominal wall or umbilicus.

The traditional teaching that perforation happens "in the third week" is useful for examinations but dangerous on the ward: in endemic settings perforation is frequently seen in the first or second week, so a short history does not exclude it.`,
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Points in favour of this condition | Distinguishing clues |
|---|---|---|
| Perforated appendicitis | Short history, periumbilical pain shifting to right iliac fossa | Little or no preceding prolonged fever |
| Perforated peptic ulcer | Dyspepsia, NSAID use, older adult, sudden severe pain, rigidity | Fever usually absent at onset; much free gas |
| Primary (spontaneous) peritonitis | Nephrotic syndrome, ascites, young girl | No free gas; pneumococcal or Gram-negative aspirate |
| Intussusception | Infant, colicky pain, red-currant jelly stool, mass | Not usually febrile early |
| Strangulated intestinal obstruction | Hernia, previous surgery, colicky pain, vomiting | Obstructive history precedes sepsis |
| Abdominal tuberculosis | Weight loss, chronic symptoms, ascites, chest disease | Transverse ulcers and strictures at operation |
| Ascaris perforation or obstruction | Worms passed, mass of worms on imaging | Worms found at laparotomy |
| Pelvic inflammatory disease or ruptured ectopic | Adolescent or adult woman, missed period, vaginal discharge | Pregnancy test, ultrasound, pelvic findings |
| Sickle cell abdominal crisis | Known sickle cell disease, previous similar episodes | Free gas absent; settles with supportive care |
| Blunt abdominal trauma | History of injury, abuse in children | Bruising, history |

The most common confusion in practice is with perforated appendicitis. The distinction often cannot be made confidently before operation, and fortunately it does not need to be: both need a laparotomy (or appendicectomy with full exploration) after resuscitation, and the diagnosis is made at operation.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations in suspected typhoid perforation have three purposes: to confirm that the abdomen needs an operation, to assess the patient's physiological state for resuscitation and anaesthesia, and to confirm the microbiological diagnosis. The diagnosis of perforation is clinical, supported by imaging. Do not delay an operation to obtain a microbiological diagnosis.`,
      subsections: [
        {
          title: `Blood tests`,
          content: `- **Full blood count**: uncomplicated typhoid typically causes leucopenia or a normal count, with relative lymphocytosis and eosinopenia. Perforation and peritonitis usually raise the white cell count, so a leucocytosis in a known typhoid patient is a warning sign. However, a normal or low count does not exclude perforation. Anaemia and thrombocytopenia are common.
- **Electrolytes, urea and creatinine**: hypokalaemia, hyponatraemia and prerenal acute kidney injury are frequent. Hypokalaemia contributes to ileus and arrhythmia and must be corrected before and after surgery.
- **Blood glucose**, especially in children and in the obtunded.
- **Serum albumin and total protein**, where available, as markers of nutritional state and predictors of wound and anastomotic failure.
- **Liver function tests**: mild transaminase elevation is common in typhoid; marked jaundice suggests hepatitis, cholecystitis or haemolysis.
- **Clotting profile** in the shocked or bleeding patient, to detect disseminated intravascular coagulation.
- **Blood grouping and cross-matching**: at least two units for most patients, more for haemorrhage.
- **Arterial or venous blood gas with lactate** where available, to quantify shock and metabolic acidosis.
- **Malaria test, HIV test and sickle cell status**, because coinfection and comorbidity change management.`,
        },
        {
          title: `Microbiological diagnosis`,
          content: `| Test | Strengths | Limitations |
|---|---|---|
| Blood culture | Definitive; gives susceptibility; yield highest in the first week | Sensitivity often quoted at about 40–80%; falls after antibiotics; needs adequate volume |
| Bone marrow culture | Most sensitive (often 80–95%), remains positive after antibiotics | Invasive, rarely done in surgical patients |
| Stool culture | Positive later in illness; detects carriage | Intermittent shedding; does not prove current infection |
| Urine culture | Occasionally positive | Low yield |
| Peritoneal fluid or tissue culture | Taken at operation; guides antibiotics | Often polymicrobial from bowel flora |
| Histopathology of resected ileum | Typical mononuclear ulceration, excludes TB and malignancy | Available only after resection |
| Widal test | Cheap and widely available | Poor sensitivity and specificity in endemic areas; single titres are unreliable |
| Rapid antibody tests (Typhidot, TUBEX) | Quick | Moderate accuracy only; not a substitute for culture |

The Widal test measures agglutinating antibodies against the O and H antigens. In endemic areas many healthy people have raised titres from previous infection or vaccination, cross-reacting antibodies are produced by other infections including malaria, and antibiotics given early can blunt the response. A single raised titre therefore neither confirms nor excludes typhoid; a fourfold rise between acute and convalescent samples is more meaningful but is of no help in an emergency. For a patient with peritonitis, the Widal test adds almost nothing to the decision to operate. Always send blood cultures before the first dose of antibiotics if this can be done without delay, and send peritoneal fluid at operation.`,
        },
        {
          title: `Imaging`,
          content: `- **Erect chest radiograph**: the first-line test for free intraperitoneal gas. The patient should sit or stand for several minutes before the film. Free gas under the diaphragm supports perforation of a hollow viscus, but it is absent in a substantial proportion of typhoid perforations, because the hole is small and sealed by fibrin and omentum or because the gas volume in the ileum is small. **Absence of free gas does not exclude perforation.**
- **Left lateral decubitus abdominal film**: useful in a child or a patient too sick to sit up; free gas collects over the liver.
- **Supine abdominal radiograph**: may show dilated loops, fluid levels (in the erect film), ground-glass appearance of fluid, and signs of free gas such as the Rigler (double wall) sign.
- **Abdominal ultrasound**: readily available and portable; shows free fluid with echoes or debris, interloop collections, thickened bowel and hepatosplenomegaly. It is also valuable for the differential diagnosis (appendix mass, intussusception, pelvic pathology, ectopic pregnancy) and for detecting residual collections after surgery.
- **Computed tomography**: the most sensitive test for small volumes of free gas and for localised collections; reserve it for doubtful cases where it is available, and never let a wait for CT delay surgery in a patient with obvious peritonitis.
- **Abdominal paracentesis** (diagnostic peritoneal tap), done with a fine needle in the flanks, can confirm faeculent, bilious or purulent fluid where imaging is unavailable or equivocal.`,
        },
        {
          title: `Assessing severity`,
          content: `Several scores are used to describe severity and predict outcome in peritonitis, and they are useful for audit and for communicating risk. The **Mannheim Peritonitis Index** combines age, sex, organ failure, malignancy, duration of peritonitis before surgery, origin of sepsis, extent of peritonitis and the character of the exudate; higher scores predict higher mortality and it has been applied to typhoid perforation in African series. **qSOFA** (respiratory rate of 22 or more, altered mentation, systolic blood pressure of 100 mmHg or less) is a quick bedside screen for patients with infection who are at risk of a poor outcome, and the full SOFA score defines sepsis according to the Sepsis-3 consensus. The 2021 Surviving Sepsis guidelines advise against using qSOFA alone as a screening tool, because a negative qSOFA misses many septic patients. The **ASA physical status** with the emergency suffix guides the anaesthetic plan. None of these scores decides whether to operate: they help to decide how hard to resuscitate, which operation to choose, and where to nurse the patient afterwards.`,
        },
      ],
    },
    {
      title: `Resuscitation and Preparation for Theatre`,
      content: `Patients with typhoid perforation are septic, hypovolaemic and catabolic. A well-run resuscitation in the emergency room, followed promptly by surgery, is the single most important determinant of survival that the team controls. The aim is to improve the patient's physiology enough to survive anaesthesia, not to normalise every laboratory value. Prolonged "optimisation" while faecal peritonitis continues is a classic cause of avoidable death.`,
      subsections: [
        {
          title: `A practical resuscitation sequence`,
          content: `1. **Airway, breathing and oxygen**: give oxygen to keep saturation adequate; assess for pneumonia and acidotic breathing.
2. **Circulation**: insert two large-bore cannulae (intraosseous access in a child if veins fail), take blood for tests and culture, and give a balanced crystalloid. The Surviving Sepsis Campaign suggests at least 30 mL/kg of intravenous crystalloid within the first three hours for sepsis-induced hypoperfusion in adults; give it in boluses and reassess after each. In children give boluses of 10–20 mL/kg with careful reassessment, as recommended in paediatric sepsis guidance, watching for fluid overload (enlarging liver, crackles, rising respiratory rate). The FEAST trial in East African children with febrile illness and impaired perfusion but without hypotension found higher mortality with fluid boluses, so the 2020 paediatric Surviving Sepsis guidelines advise caution with boluses where intensive care is unavailable and the child is not hypotensive. A child who is hypotensive, or who is losing fluid into a peritonitic abdomen, still needs boluses, given and reassessed one at a time.
3. **Antibiotics**: give broad-spectrum intravenous antibiotics as soon as sepsis is recognised, ideally within the first hour, covering S. Typhi and the enteric aerobes and anaerobes released by the perforation (see the antibiotic section).
4. **Monitoring**: urethral catheter with hourly urine output (target at least 0.5 mL/kg/h in adults and 1 mL/kg/h in children), pulse, blood pressure, capillary refill, mental state and, where available, lactate.
5. **Nasogastric tube** on free drainage to decompress the stomach, reduce vomiting and the risk of aspiration at induction.
6. **Electrolytes**: correct hypokalaemia with potassium added to maintenance fluid once urine output is established; correct severe hyponatraemia slowly.
7. **Blood**: transfuse for significant anaemia or active bleeding; correct coagulopathy with fresh frozen plasma where available.
8. **Analgesia**: give adequate opioid analgesia; it does not mask the diagnosis once the decision to operate has been made.
9. **Vasopressors**: if hypotension persists despite fluids, start a vasopressor (noradrenaline is the first choice in adult guidelines) and involve the anaesthetist; do not wait for full haemodynamic stability before operating on an uncontrolled septic source.`,
        },
        {
          title: `Timing of surgery and consent`,
          content: `Source control should be achieved as soon as the patient has been resuscitated, generally within a few hours of arrival. International guidelines on intra-abdominal infection and sepsis recommend source control as early as practical, and observational data in peritonitis link delay to higher mortality. There is no place for non-operative treatment of a free perforation with generalised peritonitis in a patient who can be operated on; a perforation that has sealed into a localised abscess in a stable patient is the exception, and it is managed by drainage and later review.

The consent discussion should be honest and should include the possibility of an ileostomy, of more than one operation, of wound infection and wound breakdown, of a faecal fistula, and of death. In Nigerian practice the family usually participates in this conversation, and for a child the parent or guardian consents. Mark the likely stoma site on the right iliac fossa if a stoma is a possibility, though in an emergency laparotomy for peritonitis this is often not practical.`,
        },
        {
          title: `Anaesthetic considerations`,
          content: `General anaesthesia with rapid sequence induction is the norm, because these patients have full stomachs and ileus. Induction may precipitate hypotension in a vasodilated, hypovolaemic patient, so the anaesthetist needs fluids running, vasopressors drawn up, and blood available. Epidural or spinal anaesthesia is generally avoided in septic shock and coagulopathy. Hypothermia worsens coagulopathy and wound infection, so warm the theatre and fluids, especially for children.`,
        },
      ],
    },
    {
      title: `Operative Management of Typhoid Perforation`,
      content: `The operation has four goals: control the source of contamination, remove the contamination, deal with bowel that is likely to perforate, and close the abdomen in a way that minimises wound complications. The choice of procedure depends on the number, size and position of the perforations, the state of the surrounding bowel, the degree and duration of peritoneal soiling, and the physiological state of the patient.`,
      subsections: [
        {
          title: `Incision and exploration`,
          content: `A midline laparotomy is the standard incision in adults, because it gives access to the whole abdomen and can be extended. In young children a transverse supraumbilical incision gives good access and is preferred by many paediatric surgeons. A right lower quadrant (Lanz or gridiron) incision made for a suspected appendicitis that turns out to be a typhoid perforation is usually inadequate; convert to or add a midline incision rather than struggle through a small wound.

On entering the abdomen:

1. **Sample** the peritoneal fluid for Gram stain, culture and susceptibility.
2. **Suck out** the fluid and remove fibrin, food debris and faeces.
3. **Find the perforation**: start at the ileocaecal junction and run the ileum proximally. Most perforations are within the last 60 cm, on the antimesenteric border.
4. **Run the whole bowel**, from the duodenojejunal flexure to the rectum, looking for further perforations and for impending perforations: thin, yellow or grey necrotic patches on the antimesenteric border, often with a dusky halo or fibrin cap.
5. **Inspect the gallbladder, appendix, caecum and spleen**: gallbladder perforation and caecal perforation occur, and an inflamed appendix may be secondary to the peritonitis.
6. **Assess the bowel wall**: thick, oedematous, friable bowel will hold sutures poorly; healthy-looking bowel adjacent to a single hole can be closed with confidence.

Record precisely the number, size and distance from the ileocaecal valve of each perforation, the presence of impending perforations, the volume and nature of the contamination, and the state of the bowel, because these determine the operation and because they are needed for audit.`,
        },
        {
          title: `Choosing the procedure`,
          content: `| Procedure | Best suited to | Advantages | Disadvantages |
|---|---|---|---|
| Simple closure (after trimming the edges) | Single or few small perforations, healthy surrounding bowel, early presentation | Quick, minimal physiological insult | Leak if edges are necrotic or bowel is oedematous |
| Wedge excision and transverse closure | Perforation with ragged or necrotic edges, otherwise healthy bowel | Removes the ulcer; histology obtained | Narrowing if done longitudinally on a small lumen |
| Segmental ileal resection with primary anastomosis | Multiple perforations close together, impending perforations, a long ulcerated segment, in a stable patient | Removes all diseased bowel in one piece | Anastomotic leak in a septic, malnourished patient |
| Right hemicolectomy | Perforations at or very close to the ileocaecal valve, caecal involvement | Avoids an anastomosis in the worst-affected ileum | Bigger operation; loss of valve |
| Resection or closure with ileostomy (end, loop or double-barrelled) | Gross faecal peritonitis, late presentation, shock, severe malnutrition, oedematous friable bowel | Avoids any anastomosis or suture line in hostile tissue | Stoma care, high output, dehydration, need for second operation |
| Exteriorisation of the perforation as an ileostomy | Single perforation in a very sick patient | Fastest option; reversal is simple | Same stoma problems |

There is no single "correct" operation, and published series from Africa and Asia support each of these in appropriate patients. The trends that emerge consistently are that a suture line or anastomosis placed in friable, oedematous bowel in a patient with prolonged faecal peritonitis is at high risk of breaking down, and that a faecal fistula after typhoid surgery is a major cause of death. Many West African surgeons therefore favour segmental resection when there are multiple or impending perforations, and a protective or exteriorised ileostomy when the patient is shocked, late or severely contaminated.`,
        },
        {
          title: `Technical points in closure and resection`,
          content: `- **Trim the edges** of a perforation back to bleeding tissue before closing it. A hole closed with necrotic edges will leak.
- **Close transversely** (perpendicular to the long axis of the bowel) to avoid narrowing the lumen. A single layer of interrupted absorbable sutures (for example 3/0 polyglactin or polydioxanone) in seromuscular or full-thickness fashion is widely used; two-layer closure is also acceptable. The technique matters less than healthy tissue without tension.
- **Impending perforations** can be oversewn with a seromuscular (Lembert) suture to invert them, or included in a resection. Leaving obvious necrotic patches untreated invites a new perforation after surgery.
- **Resection margins** should be in healthy, bleeding, soft bowel. Divide the mesentery close to the bowel. An end-to-end hand-sewn single-layer anastomosis is standard; check the lumen and the blood supply.
- **Ileostomy**: bring the bowel out through a separate trephine in the right iliac fossa where possible, avoiding the midline wound. Spout an end ileostomy if appliances will be available; in practice, where appliances are scarce, a flush loop or double-barrelled stoma may be used, with the expectation of skin excoriation.
- **Omental patch** may be used to buttress a closure, but it does not make a closure in necrotic bowel safe.`,
        },
        {
          title: `Peritoneal toilet, drains and abdominal closure`,
          content: `After source control, wash the peritoneal cavity with generous volumes of warm normal saline, several litres in adults, until the effluent is clear, paying attention to the subphrenic spaces, paracolic gutters, pelvis and between the loops. The addition of antibiotics or antiseptics to the lavage fluid is not supported by good evidence.

Routine drains do not prevent collections and may cause harm, and many guidelines recommend against routine drainage after source control of generalised peritonitis. Many surgeons still place a drain into the pelvis or near a precarious closure; if you do, remove it as soon as it stops draining.

Close the linea alba with a continuous mass closure using a slowly absorbable or non-absorbable monofilament suture (for example looped polydioxanone or nylon), with a suture length to wound length ratio of at least 4:1 and small bites. Surgical site infection rates after laparotomy for typhoid perforation are high, so in a contaminated or dirty wound many surgeons leave the skin and subcutaneous tissue open, packed with saline gauze, for delayed primary closure or healing by secondary intention. Interrupted loose skin sutures or skin sutures with a wick are alternatives. The wound is classified as dirty (CDC class IV).`,
        },
        {
          title: `Damage control and planned re-look`,
          content: `In a patient who is in refractory shock, acidotic, hypothermic or coagulopathic on the table, a short operation is safer than a complete one. Damage control means controlling contamination quickly (stapling or tying off the perforated segment, or exteriorising it), a rapid washout, and temporary abdominal closure, followed by resuscitation and a planned return to theatre within 24–48 hours for definitive surgery. A planned re-look laparotomy is also used by some surgeons when the bowel viability or the extent of ulceration is uncertain. Where intensive care is not available, these strategies must be used with thought, because a patient left with an open abdomen on a general ward without monitoring may do worse than one given a quick stoma and closed.`,
        },
        {
          title: `Laparoscopy`,
          content: `Laparoscopic repair of typhoid perforation has been described in selected stable patients, mainly in centres with laparoscopic expertise. It allows diagnosis, closure of a single perforation and lavage, with possible benefits in wound complications. It is not appropriate in shock, gross distension, multiple perforations or where the whole bowel cannot be examined reliably, and it is not yet standard practice in most West African hospitals.`,
        },
      ],
    },
    {
      title: `Antibiotic Therapy and Adjuncts`,
      content: `Antibiotics in typhoid perforation have two targets: S. Typhi itself, which is intracellular and systemic, and the mixed aerobic and anaerobic bowel flora that contaminated the peritoneum. Empirical therapy should be chosen with local resistance patterns in mind and adjusted to culture results. Guidelines differ in the details, and doses below are those in common use; check the current local formulary.`,
      subsections: [
        {
          title: `Drugs and doses`,
          content: `| Drug | Typical adult dose | Typical child dose | Comments |
|---|---|---|---|
| Ceftriaxone | 2 g IV once daily (some give 2 g 12-hourly in severe disease) | 50–100 mg/kg IV once daily, maximum about 4 g a day | Standard empirical choice for severe or complicated typhoid where XDR is not prevalent |
| Metronidazole | 500 mg IV 8-hourly | 7.5 mg/kg IV 8-hourly | Anaerobic cover for faecal peritonitis |
| Azithromycin | 500 mg to 1 g orally once daily for 5–7 days | 10–20 mg/kg orally once daily, maximum 1 g | Oral step-down or for uncomplicated disease; active against XDR strains |
| Ciprofloxacin | 500–750 mg orally 12-hourly or 400 mg IV 12-hourly | 15 mg/kg 12-hourly, used with caution | Only when the isolate is known to be fully susceptible |
| Meropenem | 1 g IV 8-hourly | 20 mg/kg IV 8-hourly | For XDR or ceftriaxone-resistant infection, often with azithromycin |

A common regimen for typhoid perforation in Nigeria is intravenous ceftriaxone plus metronidazole, started before surgery and continued until the patient is afebrile and eating, then stepped down to an oral agent chosen by susceptibility, for a total course of about 10–14 days for the typhoid component. The anaerobic peritonitis cover can usually stop earlier once source control is complete and the patient is improving; current intra-abdominal infection guidance supports short courses of about four days after adequate source control in uncomplicated cases, but the systemic typhoid infection needs the longer course.

Fever in typhoid falls slowly even on effective treatment: with ceftriaxone or azithromycin the median fever clearance time is about five to seven days. Persistent fever in the first week after surgery is therefore not, on its own, proof of antibiotic failure. Look first for a surgical cause (wound infection, collection, leak, line or chest infection), review the culture and susceptibility, and change the antibiotic for a reason rather than by the calendar.`,
        },
        {
          title: `Which drugs to avoid`,
          content: `- Chloramphenicol, ampicillin and co-trimoxazole should not be used empirically, because MDR strains are widespread.
- Ciprofloxacin should not be used empirically where fluoroquinolone resistance is common; a nalidixic acid-resistant isolate has traditionally been taken to predict poor response, although laboratories now rely mainly on ciprofloxacin MIC breakpoints, because the nalidixic acid screen misses some resistance mechanisms.
- Gentamicin and other aminoglycosides do not penetrate cells and are not effective against S. Typhi, though they may be part of empirical regimens for peritonitis.
- Avoid starting and stopping antibiotics repeatedly or giving short courses; this drives resistance and relapse.`,
        },
        {
          title: `Dexamethasone in severe typhoid`,
          content: `In a landmark randomised trial in Indonesia (Hoffman and colleagues, 1984), high-dose dexamethasone reduced mortality in patients with severe typhoid (delirium, obtundation, stupor, coma or shock) treated with chloramphenicol. The regimen was 3 mg/kg intravenously as an initial dose, followed by 1 mg/kg every six hours for eight doses. It is still recommended by many authorities for severe typhoid with encephalopathy or shock. Its use in patients who have perforated or are about to have surgery should be discussed between the physician, the anaesthetist and the surgeon, because steroids mask peritonism and may impair healing; this is an area where evidence is limited and practice differs.`,
        },
        {
          title: `Supportive measures after surgery`,
          content: `Other drugs used in the perioperative period include proton pump inhibitor or H2 blocker prophylaxis against stress ulceration in the critically ill, thromboprophylaxis with low molecular weight heparin in adolescents and adults once bleeding risk allows, and antipyretics. Paracetamol is preferred; non-steroidal drugs should be avoided in the septic, dehydrated patient with acute kidney injury and in those with gastrointestinal bleeding.`,
        },
      ],
    },
    {
      title: `Postoperative Care and Complications`,
      content: `The postoperative period after typhoid perforation is often stormy. The patient remains systemically infected with typhoid, is recovering from peritonitis, and is frequently malnourished. Complications are common and should be anticipated rather than discovered late.`,
      subsections: [
        {
          title: `Routine postoperative care`,
          content: `- **Monitoring**: vital signs, urine output, fluid balance, nasogastric output, drain output, temperature chart and wound inspection. A high-dependency bed or intensive care unit is needed for patients in shock or with organ failure.
- **Fluids and electrolytes**: replace losses including nasogastric aspirate and ileostomy output; check electrolytes daily; replace potassium and magnesium.
- **Nutrition**: begin enteral feeding as soon as the gut works, often within a few days. Early enteral nutrition is safe after closure or anastomosis in most patients and supports healing. Malnourished patients may need nasogastric or nasojejunal feeding; parenteral nutrition is rarely available and has its own complications.
- **Antibiotics**: continue as above; review culture results.
- **Mobilisation and chest physiotherapy** to prevent pneumonia and venous thromboembolism.
- **Stoma care** with a stoma nurse where one exists, early teaching of the patient and family, and careful skin protection.
- **Public health**: notify the case according to local rules, and advise the family on hand hygiene and safe water.`,
        },
        {
          title: `The main complications`,
          content: `| Complication | Recognition | Management |
|---|---|---|
| Surgical site infection | Fever, wound pain, redness, discharge from the third to the seventh day | Open the wound, drain, dress; antibiotics only for spreading cellulitis or systemic signs |
| Wound dehiscence (burst abdomen) | Serosanguinous discharge, then evisceration, usually in the first two weeks | Cover with moist sterile packs, resuscitate, return to theatre for closure (tension sutures or temporary closure) |
| Residual intra-abdominal abscess | Persistent or swinging fever, ileus, tenderness, mass, raised white count | Ultrasound or CT; percutaneous or open drainage; continue antibiotics |
| Enterocutaneous (faecal) fistula | Faecal or bilious discharge from the wound or drain, usually around the fifth to tenth day | SNAP approach (see below) |
| Anastomotic leak or re-perforation | Deterioration, generalised peritonitis, fistula | Resuscitate, re-laparotomy, usually exteriorisation |
| Adhesive intestinal obstruction | Colicky pain, distension, vomiting, early or late | Drip and suck; operate for strangulation or failure to settle |
| Stoma complications | High output, dehydration, skin excoriation, retraction, prolapse, stenosis | Fluid and electrolyte replacement, loperamide, skin barrier, revision when needed |
| Sepsis and multi-organ failure | Shock, oliguria, confusion, hypoxia | Intensive care; search for an undrained source |
| Incisional hernia | Late bulge in the scar | Elective repair once healthy |
| Typhoid relapse | Return of fever after recovery | Culture, retreat according to susceptibility |

Surgical site infection is the commonest complication in every series of typhoid perforation, and in many West African reports it affects about half of patients or more. This is the main argument for delayed primary closure of the skin.`,
        },
        {
          title: `Managing the enterocutaneous fistula`,
          content: `A faecal fistula after typhoid surgery is one of the most feared complications. Fistulae arising from the ileum are usually high-output (more than 500 mL a day), and the patient rapidly develops dehydration, electrolyte loss, skin excoriation and malnutrition. The classic structured approach is remembered as **SNAP**:

- **Sepsis**: control it first. Drain abscesses; treat wound infection. Uncontrolled sepsis is the main cause of death in fistula patients.
- **Nutrition and fluids**: measure and replace losses; correct electrolytes; feed, enterally if possible (distal feeding or elemental diets), parenterally if available and needed. Reduce output with loperamide and, where available, a somatostatin analogue or proton pump inhibitor.
- **Anatomy**: define the fistula with a fistulogram or contrast study once the patient is stable: its origin, length, the presence of distal obstruction, and associated abscess.
- **Protection of the skin and Planned surgery**: protect the skin with barrier pastes and bags, suction devices or improvised appliances, and plan definitive surgery only after sepsis is controlled, nutrition is restored and the abdomen has softened, commonly after several months.

Factors that prevent spontaneous closure are summarised in the mnemonic FRIENDS: foreign body, radiation, inflammation or infection, epithelialisation of the track, neoplasm, distal obstruction and a short track (less than 2 cm). High-output fistulae from a disrupted ileal suture line with a large wound defect seldom close spontaneously, and an early defunctioning stoma at re-laparotomy may be the safer course in such patients.`,
        },
        {
          title: `When to re-operate`,
          content: `Re-laparotomy is needed for generalised peritonitis after surgery, a burst abdomen, a large intra-abdominal collection not amenable to percutaneous drainage, persistent sepsis with no other source, and a suspected new perforation. The re-operation usually involves washout, resection of the leaking segment and an ileostomy; repeated attempts to re-close a leaking suture line in hostile bowel usually fail. Each re-operation increases mortality, which is one more reason to choose the safest appropriate operation the first time.`,
        },
      ],
    },
    {
      title: `Typhoid Haemorrhage and Hepatobiliary Complications`,
      content: `Bleeding and gallbladder disease are the two most common surgical complications of typhoid after perforation.`,
      subsections: [
        {
          title: `Intestinal haemorrhage`,
          content: `Bleeding from ileal ulcers occurs in a minority of patients with typhoid, ranging from occult blood loss to massive haemorrhage with shock. It usually appears late in the second or in the third week, as maroon or dark red stool, or melaena. Because it arises from the same ulcers that perforate, haemorrhage and perforation may coexist or follow each other.

Management is mainly non-operative:

1. Resuscitate with fluids and blood; correct coagulopathy and thrombocytopenia.
2. Continue appropriate antibiotics.
3. Monitor closely for the signs of perforation.
4. Exclude other sources (upper gastrointestinal endoscopy if haematemesis or a high urea suggests a proximal source).

Most typhoid bleeds stop with supportive care. Surgery is reserved for continuing haemorrhage despite adequate transfusion, recurrent major bleeding, or bleeding with perforation. At laparotomy the bleeding segment is identified by blood-filled bowel and by the ulcerated Peyer patches, sometimes helped by on-table enteroscopy, and a segmental ileal resection (or right hemicolectomy if the caecum is involved) is performed. Oversewing individual ulcers is less reliable. Angiographic embolisation is rarely available but has been described.`,
        },
        {
          title: `Typhoid cholecystitis and gallbladder perforation`,
          content: `The gallbladder is invaded in most cases of typhoid, and acute cholecystitis, usually acalculous, complicates some cases, particularly in children. It presents with right upper quadrant pain, tenderness, a positive Murphy sign and sometimes a palpable gallbladder, and ultrasound shows a distended gallbladder with a thickened wall and pericholecystic fluid but no stones. Most cases settle with antibiotics. Gangrene and perforation of the gallbladder are uncommon but serious, producing biliary peritonitis; they need cholecystectomy, or cholecystostomy in an unstable patient. At any laparotomy for typhoid perforation, the gallbladder should be inspected.`,
        },
        {
          title: `The chronic carrier and the gallbladder`,
          content: `Chronic carriers are a small fraction of typhoid survivors but are the reservoir that maintains transmission, particularly when they are food handlers. Carriage is more common in women, in older people and in those with gallstones, where the organism persists in biofilms on the stones and within the gallbladder wall.

- First-line treatment is a prolonged course of an effective antibiotic, for example a fluoroquinolone for several weeks if the strain is susceptible.
- In carriers with gallstones, antibiotics alone often fail, and cholecystectomy combined with antibiotic cover is the recognised option.
- Even cholecystectomy does not clear every carrier, because organisms may persist in the biliary tree, liver or intestine.

There is a well-documented epidemiological association between chronic S. Typhi carriage and carcinoma of the gallbladder, which is one reason given for cholecystectomy in carriers with gallstones in high-incidence regions. Urinary carriage occurs in association with schistosomiasis of the bladder and with urinary tract abnormalities; treating the schistosomiasis may be necessary to clear it.`,
        },
        {
          title: `Liver abscess and pancreatitis`,
          content: `Salmonella liver abscess is uncommon and usually occurs in patients with an underlying abnormality such as a hydatid or amoebic cyst, a tumour, or biliary disease. It is managed like other pyogenic abscesses, with antibiotics and percutaneous or open drainage. Typhoid hepatitis causes jaundice and raised transaminases and is managed medically. Pancreatitis, usually mild, is reported in typhoid and is managed conservatively.`,
        },
      ],
    },
    {
      title: `Extra-Intestinal Surgical Salmonellosis`,
      content: `Outside the abdomen, Salmonella causes infections that are common in particular hosts in our setting, especially children with sickle cell disease and adults with HIV, and in elderly patients with vascular disease.`,
      subsections: [
        {
          title: `Splenic abscess`,
          content: `Splenic abscess is an uncommon complication of typhoid and NTS bacteraemia, seen more often in sickle cell disease, where infarcted splenic tissue becomes infected. The patient has persistent fever, left upper quadrant pain, sometimes left shoulder tip pain and a left pleural effusion. Ultrasound or CT confirms the diagnosis. A solitary unilocular abscess can be drained percutaneously under imaging guidance with antibiotic cover; multiple, multiloculated abscesses, failed drainage or rupture need splenectomy. After splenectomy, give vaccination against pneumococcus, meningococcus and Haemophilus influenzae type b, and counsel about overwhelming post-splenectomy infection and long-term prophylaxis according to local guidance. Spontaneous splenic rupture in typhoid is rare.`,
        },
        {
          title: `Osteomyelitis and septic arthritis`,
          content: `Salmonella is the commonest cause of osteomyelitis in children with sickle cell disease in many African and other series, although Staphylococcus aureus remains important and may predominate in some reports. Bone infarction from sickling, reduced splenic function and gut ischaemia allowing bacterial translocation all contribute.

- Salmonella osteomyelitis in sickle cell disease is often diaphyseal (rather than metaphyseal as in staphylococcal infection), may be multifocal and symmetrical, and is frequently bilateral.
- The main differential diagnosis is a bone infarct (vaso-occlusive crisis), which is much more common. Persistent high fever, a raised white count and CRP, a positive blood culture, and subperiosteal fluid on ultrasound favour infection; aspiration of the fluid confirms it.
- Treatment is prolonged antibiotics (often several weeks intravenously and orally, guided by culture), with surgical drainage of subperiosteal or intramedullary pus, and later sequestrectomy for chronic osteomyelitis.
- Dactylitis (hand–foot syndrome) in infants with sickle cell disease is usually infarctive but may be infected.

Salmonella septic arthritis is also seen in sickle cell disease and in immunocompromised patients; like any septic joint, it needs urgent aspiration and washout. In adults, Salmonella spondylitis and vertebral osteomyelitis are occasionally seen.`,
        },
        {
          title: `Mycotic (infected) aneurysm`,
          content: `NTS bacteraemia in elderly patients with atherosclerosis can seed a damaged arterial wall, most often the abdominal aorta, producing an infected aneurysm or infecting a pre-existing one. Salmonella is one of the commonest organisms in infected aortic aneurysms in many reported series. The patient presents with fever, abdominal or back pain and positive blood cultures; CT angiography shows a saccular, lobulated aneurysm with periaortic soft-tissue thickening or gas. Rupture is common and mortality is high.

Management combines prolonged antibiotics with surgery: excision of the infected aneurysm and debridement of surrounding tissue, followed by revascularisation by an extra-anatomic bypass (for example axillobifemoral) or in-situ reconstruction with an antibiotic-bonded, cryopreserved or autologous graft. Endovascular repair has been used as a bridge or in unfit patients. Long-term, sometimes lifelong, suppressive antibiotic therapy may be needed. Any Salmonella bacteraemia in an older adult with vascular disease should prompt the question of an endovascular infection.`,
        },
        {
          title: `Soft-tissue and other focal infections`,
          content: `Salmonella can cause soft-tissue abscesses, infected haematomas, empyema, pericarditis, meningitis (especially in infants), urinary tract infection and infected cysts or tumours. These usually occur in hosts with HIV, diabetes, malignancy, corticosteroid therapy, sickle cell disease or malnutrition. Treatment follows the general principles of drainage and appropriate antibiotics guided by culture. In sub-Saharan Africa, iNTS bacteraemia in young children is closely linked to malaria with severe anaemia, malnutrition and HIV, and in adults to advanced HIV; it carries a high mortality and often recurs.`,
        },
      ],
    },
    {
      title: `Prognosis and Special Groups`,
      content: `Mortality after typhoid perforation varies widely between series and settings. In many reports from sub-Saharan Africa it lies between about 5% and 30%, with some series reporting higher figures, while it is much lower in well-resourced centres. Morbidity, especially wound infection, is high everywhere. The factors associated with a worse outcome in published series are consistent and are worth knowing, because several are modifiable.`,
      subsections: [
        {
          title: `Factors that predict a poor outcome`,
          content: `| Factor | Why it matters | Modifiable? |
|---|---|---|
| Long interval from perforation to surgery | Longer faecal peritonitis, more sepsis | Yes: earlier recognition, referral and theatre access |
| Shock or organ failure at presentation | Reflects severity of sepsis | Partly: prompt resuscitation |
| Multiple perforations | Larger contamination, more diseased bowel | No, but influences the choice of operation |
| Gross faecal contamination | Higher risk of abscess and fistula | Partly: earlier surgery |
| Hypoalbuminaemia and malnutrition | Poor healing, oedematous bowel | Partly: nutrition after surgery |
| Age at the extremes | Lower physiological reserve | No |
| Re-operation, fistula, burst abdomen | Each adds sepsis and catabolism | Partly: careful choice of the first operation |
| Inappropriate antibiotics | Ongoing typhoid sepsis | Yes |`,
        },
        {
          title: `Children`,
          content: `Children form a large proportion of typhoid perforation patients in Nigerian practice. Their presentation is less typical, their fluid and drug doses must be calculated by weight, and they become hypothermic and hypoglycaemic quickly. The principles of operation are the same, but the transverse incision is often chosen, the bowel is small enough that longitudinal closure of a large hole risks narrowing, and stomas in small children cause rapid dehydration and skin problems, so many paediatric surgeons try to avoid them unless the bowel is very unhealthy. Fluoroquinolones were historically avoided in children because of animal data on cartilage, but they are used when needed; ceftriaxone and azithromycin are the usual choices. Nutritional rehabilitation after discharge, and school absence, deserve attention.`,
        },
        {
          title: `The elderly`,
          content: `Typhoid perforation is less common in older adults in endemic areas, but when it occurs the presentation is often muted and comorbidity (heart, renal and lung disease, diabetes) reduces reserve. In the elderly, think also of NTS complications: bacteraemia from any source, infected aneurysm and other endovascular infection. Older patients are also more likely to have gallstones and to become chronic carriers.`,
        },
        {
          title: `Pregnancy`,
          content: `Typhoid in pregnancy is associated with miscarriage, preterm birth and, rarely, vertical transmission to the fetus or neonate. Ceftriaxone and azithromycin are generally regarded as safe in pregnancy and are the usual choices; fluoroquinolones are generally avoided unless there is no alternative. Perforation in pregnancy is difficult to diagnose because the enlarged uterus displaces the bowel and abdominal signs are atypical; ultrasound is the first-line imaging and a plain chest film with shielding is acceptable when needed. Laparotomy should not be delayed because the patient is pregnant, as maternal sepsis is the greatest threat to the fetus. Involve obstetricians early, monitor the fetus, give corticosteroids for fetal lung maturity where preterm delivery is likely and time permits, and position the patient with left lateral tilt in the later months.`,
        },
        {
          title: `HIV and sickle cell disease`,
          content: `People with advanced HIV are at increased risk of NTS bacteraemia and recurrent infection; typhoid itself is not clearly more common or more severe in HIV in most studies, but HIV status should be known for any patient with invasive Salmonella infection. People with sickle cell disease are at particular risk of Salmonella osteomyelitis, septic arthritis and splenic abscess, and of severe anaemia; a sickle cell patient with a perforation needs careful oxygenation, hydration, warmth and transfusion planning with the haematologist.`,
        },
      ],
    },
    {
      title: `Prevention and Practice in Resource-Limited Settings`,
      content: `The surgical burden of typhoid in West Africa is ultimately a consequence of unsafe water and sanitation, and the most effective long-term interventions are outside the operating theatre. The surgeon nevertheless has a role in prevention, in audit, and in organising care so that patients reach theatre in time.`,
      subsections: [
        {
          title: `Water, sanitation and hygiene`,
          content: `Safe drinking water, sanitation that separates human faeces from water sources, hand hygiene with soap, and safe food handling remain the foundation of typhoid control. Identifying and treating chronic carriers, especially food handlers, and investigating clusters of cases are public health functions that depend on accurate diagnosis and notification. Hospital clinicians contribute by obtaining cultures, reporting cases and educating patients and families.`,
        },
        {
          title: `Vaccines`,
          content: `| Vaccine | Type and route | Age | Notes |
|---|---|---|---|
| Typhoid conjugate vaccine (TCV) | Vi polysaccharide conjugated to a carrier protein, single intramuscular dose | From 6 months, in WHO guidance up to 45 years | Preferred by WHO for endemic countries; immunogenic in infants; WHO-prequalified products available |
| Vi polysaccharide | Intramuscular injection | From 2 years | Revaccination about every 3 years; poor response under 2 years |
| Ty21a | Live attenuated, oral capsules in several doses | From about 5–6 years, depending on product | Revaccination interval depends on regimen; avoid in immunosuppression |

The 2018 WHO position paper recommends TCV as the preferred typhoid vaccine and its programmatic use in countries with a high burden or high antimicrobial resistance, including catch-up campaigns in children. Trials in Nepal, Malawi and Bangladesh have shown substantial protection from TCV. No vaccine protects against all serovars: none protects against Paratyphi A and none against NTS, and vaccination does not replace water and sanitation. Several African countries have begun introducing TCV; check the current national immunisation schedule for whether, and at what age, it is offered locally.`,
        },
        {
          title: `Organising surgical care where resources are limited`,
          content: `Many of the deaths from typhoid perforation in our setting are attributable to delay and to the limits of the health system rather than to the operation itself. Practical measures that make a difference include:

- **Early recognition in the community and at first contact**: patent medicine vendors, primary health centres and general hospitals should refer febrile patients with abdominal pain and distension, rather than adding another antibiotic.
- **Rapid assessment in the emergency room**: a surgical review within an hour, a protocolised sepsis bundle, and early booking for theatre.
- **Theatre access**: emergency theatre slots and the availability of blood, oxygen and anaesthetic staff at night.
- **Choosing an operation that fits the setting**: in a hospital without intensive care or stoma appliances, a procedure that minimises the risk of leak may need to be balanced against the practical burden of a stoma. Neither choice is right everywhere; the decision should be thought through and documented.
- **Wound care**: delayed primary closure and simple dressings reduce the burden of wound infection; vacuum dressings improvised from locally available materials are used in some centres.
- **Nutrition**: locally prepared enteral feeds through a nasogastric tube are inexpensive and effective.
- **Cost**: patients often pay out of pocket; early discussion with the family and social welfare services reduces abandonment of treatment.
- **Antimicrobial stewardship**: discourage Widal-only diagnoses, obtain cultures, and use local antibiograms.
- **Audit**: record the interval from symptom onset and from arrival to surgery, the operative findings and procedure, complications and outcome. Regular departmental audit of typhoid perforation outcomes is one of the most useful quality improvement exercises a West African surgical unit can undertake.`,
        },
        {
          title: `A summary algorithm`,
          content: `1. Suspect perforation in any febrile patient with new or worsening abdominal pain, distension or peritonism, and in any typhoid patient who deteriorates.
2. Resuscitate at once: oxygen, intravenous access, bloods including culture, crystalloid boluses, catheter, nasogastric tube, analgesia.
3. Start intravenous ceftriaxone and metronidazole (or locally appropriate equivalents) without waiting for tests.
4. Confirm with an erect chest film, ultrasound or CT, but operate on clinical grounds if the signs are clear.
5. Perform a laparotomy within hours: sample and suck out the fluid, run the whole bowel, and record every perforation and impending perforation.
6. Choose the procedure: closure for few small holes in healthy bowel; resection with anastomosis for multiple or impending perforations in a stable patient; ileostomy for gross contamination, shock or friable bowel; damage control if in extremis.
7. Wash out thoroughly, close the sheath with mass closure, and consider leaving the skin open.
8. After surgery: monitor, feed early, replace losses, complete the antibiotic course with an oral agent chosen by susceptibility, and look out for wound infection, abscess and fistula.
9. Before discharge: arrange stoma reversal (commonly after about 6–12 weeks once the patient has recovered), follow-up and public health advice.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Salmonella enterica serovar Typhi and Paratyphi A, B and C infect only humans and cause enteric fever; non-typhoidal serovars come from animals and cause gastroenteritis or, in vulnerable hosts, invasive disease.`,
    `Typhoid ulcers arise in the Peyer patches of the antimesenteric terminal ileum, lie along the long axis of the bowel, and heal without stricture, unlike tuberculous ulcers.`,
    `Most perforations lie within the last 60 cm of the ileum; multiple perforations are common, so the whole bowel must be run at every laparotomy.`,
    `Perforation classically occurs in the third week, but in West Africa it often occurs in the first or second week, especially in children.`,
    `Perforation may be masked in children, the obtunded, patients on steroids and patients already on a medical ward; any typhoid patient who deteriorates needs a surgical review.`,
    `The Widal test is unreliable in endemic areas; blood culture is the standard diagnostic test, and bone marrow culture is the most sensitive.`,
    `Absence of free gas on an erect chest radiograph does not exclude typhoid perforation; ultrasound and CT help in doubtful cases.`,
    `Resuscitate promptly with fluids, antibiotics, nasogastric decompression and electrolyte correction, then operate within hours; delay is the main modifiable cause of death.`,
    `The operation is chosen by the findings and the patient: closure for few small holes in healthy bowel, resection for multiple or impending perforations, ileostomy for gross contamination, shock or friable bowel.`,
    `Surgical site infection is the commonest complication; leaving the skin open for delayed primary closure is a sensible default in a dirty wound.`,
    `Enterocutaneous fistula is managed by SNAP: control sepsis, restore nutrition and fluids, define the anatomy, protect the skin and plan surgery.`,
    `MDR, fluoroquinolone-resistant and XDR S. Typhi have changed antibiotic choice; ceftriaxone plus metronidazole is the common empirical regimen for perforation in Nigeria, adjusted to culture.`,
    `Salmonella causes osteomyelitis and splenic abscess in sickle cell disease and mycotic aneurysms in elderly atherosclerotic patients.`,
    `Typhoid conjugate vaccine, safe water and sanitation are the long-term answer to the surgical burden of typhoid.`,
  ],

  examTips: [
    `When asked to describe the pathology, contrast typhoid ulcers (longitudinal, antimesenteric, Peyer patches, heal without stricture) with tuberculous ulcers (transverse, girdle, heal with stricture): it is a favourite examiner's comparison.`,
    `In a long case or viva on typhoid perforation, structure your management as resuscitation, antibiotics, timing, operative findings, choice of procedure, closure and postoperative care, and justify the choice of operation from the findings.`,
    `Do not say "Widal positive, therefore typhoid": examiners expect you to state its limitations and to name blood culture as the diagnostic standard.`,
    `Know the definitions: chronic carrier (more than one year of excretion), relapse, convalescent excretion, MDR and XDR typhoid.`,
    `List the extra-intestinal surgical complications by system, and link Salmonella osteomyelitis to sickle cell disease and mycotic aneurysm to non-typhoidal Salmonella in the elderly.`,
    `Be ready to discuss why mortality is higher in West Africa: late presentation, self-medication, delayed surgery, malnutrition, resistance and limited critical care.`,
    `If asked about enterocutaneous fistula, give both SNAP (management) and FRIENDS (factors preventing closure).`,
  ],

  clinicalPearls: [
    `A leucocytosis in a known typhoid patient, who would normally have a low or normal white count, should make you think of perforation or another surgical complication.`,
    `The patient on the medical ward with typhoid whose abdomen is "a bit more distended today" has a perforation until proven otherwise.`,
    `Run the bowel twice if necessary: the second, missed perforation or an untreated necrotic patch is a common cause of postoperative leak and fistula.`,
    `Trim the edges of a perforation back to bleeding tissue and close it transversely; a closure of necrotic edges in oedematous bowel is the start of a fistula.`,
    `In a shocked, late patient with faecal peritonitis, a quick ileostomy that keeps the patient alive is better than an elegant anastomosis that leaks.`,
    `Leave the skin open in a dirty laparotomy wound; it is far easier to close a clean granulating wound later than to manage a burst abdomen.`,
    `Send peritoneal fluid for culture at every operation: the result may be the only microbiological confirmation, and it guides the step-down antibiotic.`,
    `In a febrile sickle cell child with bone pain that does not settle like a usual crisis, look for subperiosteal fluid on ultrasound and aspirate it.`,
  ],

  commonMistakes: [
    `Delaying surgery for prolonged "optimisation", or to wait for a Widal or culture result, while faecal peritonitis continues.`,
    `Excluding perforation because the erect chest radiograph shows no free gas.`,
    `Assuming perforation only happens in the third week and dismissing a patient with a one-week history.`,
    `Closing a single perforation and failing to examine the rest of the small bowel, the caecum and the gallbladder.`,
    `Performing a primary anastomosis in friable, oedematous bowel in a shocked, malnourished patient with gross contamination.`,
    `Closing the skin primarily over a heavily contaminated wound, then being surprised by the wound infection and dehiscence.`,
    `Using chloramphenicol, ampicillin, co-trimoxazole or empirical ciprofloxacin where resistance is common, or stopping antibiotics as soon as the operation is over.`,
    `Forgetting to replace potassium and ileostomy losses, so that the patient develops prolonged ileus or dehydration.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Parry CM, Hien TT, Dougan G, White NJ, Farrar JJ. Typhoid fever. N Engl J Med. 2002;347(22):1770–1782.`,
    `Wain J, Hendriksen RS, Mikoleit ML, Keddy KH, Ochiai RL. Typhoid fever. Lancet. 2015;385(9973):1136–1145.`,
    `Crump JA, Sjölund-Karlsson M, Gordon MA, Parry CM. Epidemiology, clinical presentation, laboratory diagnosis, antimicrobial resistance, and antimicrobial management of invasive Salmonella infections. Clin Microbiol Rev. 2015;28(4):901–937.`,
    `GBD 2017 Typhoid and Paratyphoid Collaborators. The global burden of typhoid and paratyphoid fevers: a systematic analysis for the Global Burden of Disease Study 2017. Lancet Infect Dis. 2019;19(4):369–381.`,
    `Contini S. Typhoid intestinal perforation in developing countries: still unavoidable deaths? World J Gastroenterol. 2017;23(11):1925–1931.`,
    `Hoffman SL, Punjabi NH, Kumala S, et al. Reduction of mortality in chloramphenicol-treated severe typhoid fever by high-dose dexamethasone. N Engl J Med. 1984;310(2):82–88.`,
    `Klemm EJ, Shakoor S, Page AJ, et al. Emergence of an extensively drug-resistant Salmonella enterica serovar Typhi clone harboring a promiscuous plasmid encoding resistance to fluoroquinolones and third-generation cephalosporins. mBio. 2018;9(1):e00105-18.`,
    `World Health Organization. Typhoid vaccines: WHO position paper, March 2018. Wkly Epidemiol Rec. 2018;93(13):153–172.`,
    `Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines for management of intra-abdominal infections. World J Emerg Surg. 2017;12:29.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063–e1143.`,
    `Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign international guidelines for the management of septic shock and sepsis-associated organ dysfunction in children. Pediatr Crit Care Med. 2020;21(2):e52–e106.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 12-year-old boy is brought to the emergency room with fever for 10 days, treated at a chemist with tablets of unknown type. For the last 24 hours he has had worsening generalised abdominal pain, vomiting and distension. He is febrile, pulse 132/min, with a tender, guarded, distended abdomen and absent bowel sounds. An erect chest radiograph shows no free gas. What is the most appropriate next step?`,
      options: [
        `Start oral ciprofloxacin and review after 48 hours`,
        `Request a Widal test and operate only if the titre is high`,
        `Resuscitate, start intravenous antibiotics and prepare for laparotomy`,
        `Admit for nasogastric decompression and observation for 72 hours`,
        `Arrange a barium follow-through to locate a perforation`,
      ],
      correctAnswer: 2,
      explanation: `The clinical picture is generalised peritonitis after a prolonged febrile illness, strongly suggesting typhoid perforation. Free gas is absent in a substantial minority of typhoid perforations, so a negative chest film does not exclude it. Management is resuscitation, intravenous antibiotics and laparotomy within hours. A Widal result is unreliable and must not delay surgery. Prolonged observation allows faecal peritonitis to progress, oral ciprofloxacin is inadequate and resistance is common, and barium is contraindicated when perforation is suspected.`,
    },
    {
      id: 'q2',
      question: `At laparotomy for typhoid perforation, the surgeon notes the characteristic appearance and position of the ulcers. Which description best fits typhoid ulceration of the ileum?`,
      options: [
        `Oval ulcers on the antimesenteric border with their long axis along the bowel`,
        `Transverse girdle ulcers that encircle the bowel and heal with stricture`,
        `Deep fissuring ulcers on the mesenteric border with skip lesions`,
        `Multiple small aphthous ulcers concentrated in the jejunum`,
        `A single ulcer opposite a Meckel diverticulum with ectopic gastric mucosa`,
      ],
      correctAnswer: 0,
      explanation: `Typhoid ulcers form in the Peyer patches, which lie on the antimesenteric border of the terminal ileum and are oval with their long axis parallel to the bowel, so the ulcers are longitudinal and heal with little fibrosis. Transverse girdle ulcers that heal with strictures are typical of tuberculosis. Fissuring ulcers with skip lesions on the mesenteric side suggest Crohn disease. Aphthous jejunal ulcers and Meckel ulceration are other causes of small bowel bleeding or perforation.`,
    },
    {
      id: 'q3',
      question: `A 25-year-old woman is admitted to a medical ward with blood-culture-confirmed typhoid and started on ceftriaxone. On the eighth day of admission her nurse reports that she is more distended, her pulse has risen from 96 to 124/min and her white cell count has risen from 3.8 to 15.2 × 10⁹/L. What is the most likely explanation?`,
      options: [
        `Antibiotic-associated colitis from ceftriaxone`,
        `Relapse of typhoid due to inadequate antibiotic dose`,
        `Hypokalaemic paralytic ileus`,
        `A normal inflammatory response to effective therapy`,
        `Intestinal perforation through a typhoid ulcer`,
      ],
      correctAnswer: 4,
      explanation: `Typhoid usually causes leucopenia or a normal count, so a new leucocytosis with tachycardia and increasing distension in a typhoid patient suggests perforation, which is often masked on medical wards. She needs urgent surgical review and imaging. Hypokalaemic ileus causes distension but not a sharp rise in white count and pulse. Relapse occurs after treatment ends, not during therapy. Clostridioides difficile colitis is possible but less likely, and deterioration is never a normal response to therapy.`,
    },
    {
      id: 'q4',
      question: `A 9-year-old girl with typhoid perforation is in shock. Which initial fluid resuscitation is most appropriate before theatre?`,
      options: [
        `Maintenance 5% dextrose only, to avoid fluid overload`,
        `Boluses of 10–20 mL/kg balanced crystalloid with reassessment after each`,
        `A single 60 mL/kg bolus of 5% dextrose over 15 minutes`,
        `Albumin 20% as the first-line fluid for all children`,
        `Withhold fluids until a central venous line is inserted`,
      ],
      correctAnswer: 1,
      explanation: `Paediatric sepsis guidance recommends boluses of 10–20 mL/kg of isotonic, preferably balanced, crystalloid, reassessing perfusion and looking for fluid overload after each. Dextrose is not a resuscitation fluid and large dextrose volumes cause hyponatraemia and hyperglycaemia. Concentrated albumin is not first line. Delaying fluids for central access is dangerous: peripheral or intraosseous access is adequate for initial resuscitation. Maintenance fluid alone will not correct shock.`,
    },
    {
      id: 'q5',
      question: `At laparotomy, a 16-year-old boy who has had fever for two weeks and abdominal pain for 18 hours has a single 4 mm perforation 30 cm from the ileocaecal valve, with healthy surrounding bowel and minimal seropurulent fluid. No other lesions are found after running the bowel. He is haemodynamically stable. What is the most appropriate procedure?`,
      options: [
        `Right hemicolectomy`,
        `Segmental resection with end ileostomy and mucous fistula`,
        `Exteriorisation of the perforation as a loop ileostomy`,
        `Trimming the edges and transverse closure of the perforation`,
        `Peritoneal lavage with drainage, leaving the perforation to seal`,
      ],
      correctAnswer: 3,
      explanation: `A single small perforation in healthy bowel with minimal contamination in a stable patient is best managed by debridement of the edges and simple transverse closure, which is quick and avoids a stoma. Resection with ileostomy or exteriorisation is reserved for gross contamination, shock or friable bowel. Right hemicolectomy is for lesions at or close to the ileocaecal valve or caecum. Leaving a perforation unclosed with drainage alone invites continuing leak and fistula.`,
    },
    {
      id: 'q6',
      question: `A 19-year-old man presents five days after perforation with shock needing noradrenaline, severe malnutrition (albumin 18 g/L) and gross faecal peritonitis. At laparotomy there are three perforations within 15 cm of each other and the ileum is oedematous and friable. Which procedure is most appropriate?`,
      options: [
        `Resection of the diseased segment with an ileostomy`,
        `Primary closure of each of the three perforations`,
        `Segmental resection with primary hand-sewn anastomosis`,
        `Wedge excision of each perforation with primary closure`,
        `Omental patch over each perforation`,
      ],
      correctAnswer: 0,
      explanation: `This patient has every feature that makes a suture line or anastomosis unsafe: shock, severe hypoalbuminaemia, late gross faecal contamination and friable bowel. Resecting the diseased segment and bringing out an ileostomy avoids an anastomosis in hostile conditions, reducing the risk of a fatal leak or fistula. Primary closures or wedge excisions in friable bowel are likely to leak, and a primary anastomosis carries a high leak risk here. An omental patch does not make necrotic bowel safe.`,
    },
    {
      id: 'q7',
      question: `A 30-year-old woman food vendor is found to excrete Salmonella Typhi in her stools 18 months after an episode of typhoid fever. Ultrasound shows gallstones. Despite a prolonged course of an antibiotic to which the isolate is susceptible, she continues to excrete the organism. What is the most appropriate next step?`,
      options: [
        `Reassure her, since carriers are not infectious`,
        `Typhoid vaccination to clear the carrier state`,
        `Cholecystectomy with antibiotic cover`,
        `Endoscopic sphincterotomy alone`,
        `Repeat the Widal test every three months`,
      ],
      correctAnswer: 2,
      explanation: `Excretion for more than a year defines chronic carriage, and gallstones harbour the organism in biofilms, so antibiotics alone often fail. Cholecystectomy combined with antibiotics is the recognised option when medical treatment fails, and it is particularly important for a food handler. Carriers are infectious and the reservoir of transmission. Vaccination prevents infection but does not clear carriage. Sphincterotomy does not remove the reservoir, and the Widal test has no role in monitoring carriage.`,
    },
    {
      id: 'q8',
      question: `A 7-year-old boy with homozygous sickle cell disease has had fever and swelling of both forearms for 10 days. Pain has not settled with hydration and analgesia as previous crises have. CRP is high, and ultrasound shows subperiosteal fluid along both radial shafts. Which organism is most likely?`,
      options: [
        `Streptococcus pyogenes`,
        `Mycobacterium tuberculosis`,
        `Haemophilus influenzae type b`,
        `Pseudomonas aeruginosa`,
        `Non-typhoidal Salmonella`,
      ],
      correctAnswer: 4,
      explanation: `In children with sickle cell disease, Salmonella (usually non-typhoidal) is a leading cause of osteomyelitis, often diaphyseal, multifocal and symmetrical, as here. Staphylococcus aureus remains important, but none of the alternatives offered is as likely. Tuberculous osteomyelitis is indolent with less acute fever. Haemophilus mainly causes septic arthritis in unvaccinated young children. Pseudomonas follows puncture wounds of the foot. Group A streptococcus is an occasional cause but is not associated with sickle cell disease.`,
    },
    {
      id: 'q9',
      question: `A house officer orders a Widal test for a febrile adult in Enugu, and the O titre is 1:160. Which statement best describes how this result should be interpreted?`,
      options: [
        `It confirms typhoid fever and justifies a full course of treatment`,
        `It excludes typhoid because the titre is below 1:320`,
        `It is diagnostic only if the H titre is also raised`,
        `A single titre is unreliable in endemic areas and does not confirm or exclude typhoid`,
        `It is more sensitive than blood culture in the first week`,
      ],
      correctAnswer: 3,
      explanation: `In endemic areas many people have raised Widal titres from past infection or vaccination, cross-reactions occur with other infections including malaria, and early antibiotics blunt the response. A single titre therefore neither confirms nor excludes typhoid, whatever the cut-off or the H titre. A fourfold rise in paired samples is more meaningful. Blood culture, not the Widal test, is the diagnostic standard and is most sensitive in the first week, before the antibody response develops.`,
    },
    {
      id: 'q10',
      question: `A 14-year-old girl undergoes laparotomy and closure of a single typhoid perforation. On the seventh postoperative day faeculent fluid is draining through the midline wound, about 800 mL a day. She is febrile with a tender abdomen. What is the first priority in her management?`,
      options: [
        `Immediate definitive resection of the fistula and anastomosis`,
        `Control of sepsis with fluid and electrolyte replacement`,
        `A fistulogram to define the anatomy before any other step`,
        `Starting oral feeding to stimulate closure`,
        `Applying a skin barrier and discharging her with a bag`,
      ],
      correctAnswer: 1,
      explanation: `This is a high-output enterocutaneous fistula with ongoing sepsis. Following SNAP, sepsis is controlled and fluid and electrolyte losses replaced first, because uncontrolled sepsis and dehydration are the main causes of death. Imaging the anatomy comes later, when she is stable. Definitive surgery in the early hostile abdomen usually fails, although re-laparotomy may be needed for generalised peritonitis. Skin protection is important but secondary, and oral feeding would increase output.`,
    },
    {
      id: 'q11',
      question: `A 35-year-old man with typhoid fever becomes confused and hypotensive on the ward. There is no evidence of perforation on examination or imaging. Which adjunct, in addition to appropriate antibiotics and resuscitation, has been shown in a randomised trial to reduce mortality in such severe typhoid?`,
      options: [
        `Intravenous immunoglobulin`,
        `High-dose dexamethasone`,
        `Activated protein C`,
        `Low-dose hydrocortisone for adrenal insufficiency only`,
        `Prophylactic laparotomy`,
      ],
      correctAnswer: 1,
      explanation: `In the trial by Hoffman and colleagues (1984), high-dose dexamethasone (3 mg/kg then 1 mg/kg six-hourly for eight doses) reduced mortality in severe typhoid with delirium, obtundation, coma or shock. Immunoglobulin and activated protein C have no proven role in typhoid. Low-dose hydrocortisone is a general septic shock strategy, not the regimen tested in typhoid. Prophylactic laparotomy without evidence of perforation is not indicated.`,
    },
    {
      id: 'q12',
      question: `A 70-year-old man with known hypertension and peripheral arterial disease is admitted with fever and back pain. Blood cultures grow Salmonella Enteritidis. CT shows a lobulated saccular aneurysm of the infrarenal aorta with periaortic soft-tissue stranding. What is the most appropriate management?`,
      options: [
        `Two weeks of oral ciprofloxacin and outpatient review`,
        `Elective endovascular stent graft after six months`,
        `Observation with repeat CT in three months`,
        `Percutaneous drainage of the periaortic tissue`,
        `Prolonged antibiotics with excision, debridement and revascularisation`,
      ],
      correctAnswer: 4,
      explanation: `Non-typhoidal Salmonella bacteraemia in an elderly atherosclerotic patient commonly seeds the aorta, producing a mycotic aneurysm with a high risk of rupture and death. Treatment combines prolonged intravenous antibiotics with surgical excision of the infected aneurysm, debridement and revascularisation by extra-anatomic bypass or in-situ reconstruction. Short antibiotics, observation or delayed elective repair leave him at risk of rupture. Endovascular repair is reserved as a bridge or for unfit patients, and drainage alone is inappropriate.`,
    },
    {
      id: 'q13',
      question: `A 22-year-old man is having a laparotomy for typhoid perforation. The skin has been incised, the perforation closed and the abdomen washed out. There was moderate faeculent contamination. How should the wound be managed?`,
      options: [
        `Mass closure of the sheath, leaving the skin open for delayed primary closure`,
        `Layered closure with subcutaneous drains and primary skin closure`,
        `Leaving the sheath and skin open as a laparostomy in every case`,
        `Interrupted closure of the peritoneum only, leaving the sheath open`,
        `Primary skin closure with topical antibiotics in the wound`,
      ],
      correctAnswer: 0,
      explanation: `This is a dirty wound with a high risk of surgical site infection. Closing the linea alba with continuous mass closure and leaving the skin and subcutaneous fat open for delayed primary closure or secondary healing reduces wound infection and its consequences. Primary skin closure, with or without antibiotics or drains, risks infection and dehiscence. Leaving the sheath open invites evisceration. A laparostomy is reserved for damage control, abdominal compartment syndrome or planned re-look, not every case.`,
    },
    {
      id: 'q14',
      question: `A 28-year-old woman at 24 weeks of gestation has blood-culture-confirmed typhoid without perforation. Which antibiotic regimen is most appropriate?`,
      options: [
        `Oral chloramphenicol for 14 days`,
        `Oral ciprofloxacin for 14 days`,
        `Intravenous gentamicin alone`,
        `Intravenous ceftriaxone or oral azithromycin, guided by susceptibility`,
        `Oral co-trimoxazole for 14 days`,
      ],
      correctAnswer: 3,
      explanation: `Ceftriaxone and azithromycin are effective against most strains and are regarded as safe in pregnancy, so they are the usual choices, adjusted to susceptibility. Fluoroquinolones are generally avoided in pregnancy and fluoroquinolone resistance is common. Chloramphenicol and co-trimoxazole are compromised by multidrug resistance and have pregnancy-related toxicities (grey baby syndrome, antifolate effects). Gentamicin does not penetrate cells and is ineffective against the intracellular Salmonella Typhi.`,
    },
    {
      id: 'q15',
      question: `At laparotomy for typhoid perforation, the surgeon finds two perforations 5 cm and 8 cm from the ileocaecal valve, with ulceration extending into the caecum. The patient is stable and contamination is moderate. Which procedure is most appropriate?`,
      options: [
        `Simple closure of both perforations`,
        `Segmental ileal resection with ileo-ileal anastomosis`,
        `Right hemicolectomy`,
        `Exteriorisation of both perforations as two loop ileostomies`,
        `Total colectomy with ileorectal anastomosis`,
      ],
      correctAnswer: 2,
      explanation: `Perforations at or very close to the ileocaecal valve with caecal involvement are best managed by right hemicolectomy, which removes the diseased terminal ileum and caecum and places the anastomosis between healthier ileum and the transverse colon. Simple closure near the valve with caecal ulceration risks leak and narrowing. An ileo-ileal anastomosis is not possible when the distal ileum and caecum are diseased. Two loop stomas are unnecessary in a stable patient, and total colectomy is excessive.`,
    },
    {
      id: 'q16',
      question: `A 10-year-old child with typhoid has right upper quadrant pain and tenderness, a positive Murphy sign and fever. Ultrasound shows a distended gallbladder with a thickened wall, pericholecystic fluid and no stones. He is stable with no generalised peritonitis. What is the most appropriate initial management?`,
      options: [
        `Emergency open cholecystectomy`,
        `Percutaneous cholecystostomy`,
        `Continuation of appropriate antibiotics with close monitoring`,
        `ERCP and sphincterotomy`,
        `Elective cholecystectomy after six weeks in every case`,
      ],
      correctAnswer: 2,
      explanation: `Acalculous typhoid cholecystitis usually settles with appropriate antibiotics and supportive care. Surgery is reserved for gangrene, perforation or failure to respond, when cholecystectomy is performed, or cholecystostomy if the patient is unstable. Emergency cholecystectomy is unnecessary in a stable child. ERCP treats bile duct stones, which are absent. Interval cholecystectomy is not routine after acalculous typhoid cholecystitis, because the gallbladder usually returns to normal.`,
    },
    {
      id: 'q17',
      question: `An adult is to be treated for typhoid perforation in a region where multidrug-resistant strains and fluoroquinolone resistance are common but XDR strains have not been reported. Which empirical regimen is most appropriate while awaiting culture?`,
      options: [
        `Intravenous ceftriaxone plus metronidazole`,
        `Intravenous chloramphenicol plus gentamicin`,
        `Oral ciprofloxacin plus metronidazole`,
        `Oral amoxicillin plus co-trimoxazole`,
        `Intravenous meropenem plus vancomycin`,
      ],
      correctAnswer: 0,
      explanation: `Ceftriaxone covers multidrug-resistant and most fluoroquinolone-resistant Salmonella Typhi as well as enteric Gram-negative bacteria, and metronidazole adds anaerobic cover for faecal peritonitis. Chloramphenicol, amoxicillin and co-trimoxazole are compromised by multidrug resistance. Empirical ciprofloxacin risks treatment failure where resistance is common, and oral therapy is inappropriate in peritonitis. Meropenem is kept for XDR or ceftriaxone-resistant infection, and vancomycin adds nothing against Salmonella.`,
    },
    {
      id: 'q18',
      question: `A 13-year-old boy has a laparotomy for typhoid perforation. At operation the surgeon closes the perforation found 20 cm from the ileocaecal valve but does not run the rest of the bowel. On the fifth postoperative day he develops generalised peritonitis. At re-laparotomy the original repair is intact. What is the most likely finding?`,
      options: [
        `Acalculous cholecystitis with gallbladder perforation`,
        `Adhesive small bowel obstruction with strangulation`,
        `Anastomotic leak at the site of the closure`,
        `Perforated duodenal stress ulcer`,
        `A second perforation through a missed necrotic ileal patch`,
      ],
      correctAnswer: 4,
      explanation: `Multiple perforations and impending perforations are common in typhoid, so failing to run the whole bowel risks missing a second hole or a necrotic patch that perforates later. With the original repair intact, a missed or new ileal perforation is the most likely cause. Gallbladder perforation and stress ulceration are possible but much less common. Strangulating adhesive obstruction on the fifth day is unusual, and the closure was found intact, excluding a leak at that site.`,
    },
    {
      id: 'q19',
      question: `A 45-year-old man has persistent fever and left upper quadrant pain three weeks after Salmonella bacteraemia. CT shows a single unilocular 6 cm abscess in the spleen. He is stable. What is the most appropriate management?`,
      options: [
        `Antibiotics alone for two weeks and discharge`,
        `Image-guided percutaneous drainage with antibiotics`,
        `Emergency splenectomy`,
        `Partial splenectomy through a left subcostal incision`,
        `Splenic artery embolisation`,
      ],
      correctAnswer: 1,
      explanation: `A solitary unilocular splenic abscess in a stable patient can be treated by image-guided percutaneous drainage with antibiotics, preserving the spleen. Splenectomy is reserved for multiple or multiloculated abscesses, failed drainage or rupture, and would require vaccination against encapsulated organisms. A 6 cm abscess is unlikely to resolve with antibiotics alone. Partial splenectomy is technically demanding and not standard, and embolisation would cause further infarction rather than drainage.`,
    },
    {
      id: 'q20',
      question: `A surgical registrar is auditing outcomes of typhoid perforation in a Nigerian teaching hospital. Which factor is most consistently associated with death and is most clearly within the hospital's ability to change?`,
      options: [
        `Male sex of the patient`,
        `The number of perforations found at operation`,
        `The patient's age at presentation`,
        `The interval from arrival in hospital to surgery`,
        `The distance of the perforation from the ileocaecal valve`,
      ],
      correctAnswer: 3,
      explanation: `Delay from perforation to surgery is one of the most consistent predictors of death, and the in-hospital component of that delay (assessment, resuscitation, theatre and blood availability) is directly modifiable by the hospital. The number of perforations predicts outcome but cannot be changed. Age and sex are fixed patient factors. The distance from the ileocaecal valve influences the choice of procedure but is neither a consistent predictor of mortality nor modifiable.`,
    },
    {
      id: 'q21',
      question: `A 17-year-old girl presents with fever for one week and passes large maroon stools with a pulse of 120/min and haemoglobin of 7 g/dL. Blood culture later grows Salmonella Typhi. There are no signs of peritonitis. After resuscitation and transfusion of two units, the bleeding stops. What is the most appropriate further management?`,
      options: [
        `Urgent laparotomy and segmental ileal resection`,
        `Colonoscopy and clipping of the bleeding ulcer`,
        `Mesenteric angiography and embolisation`,
        `Continue antibiotics and observe closely for further bleeding or perforation`,
        `Right hemicolectomy to prevent rebleeding`,
      ],
      correctAnswer: 3,
      explanation: `Most typhoid haemorrhages stop with resuscitation, transfusion and appropriate antibiotics, and surgery is reserved for persistent or recurrent major bleeding or coexisting perforation. Because bleeding and perforation arise from the same ulcers, close observation for both is essential. A laparotomy or hemicolectomy after the bleeding has stopped is unnecessary. Colonoscopic access to ileal ulcers is limited and angiography is rarely available and not needed once bleeding has ceased.`,
    },
    {
      id: 'q22',
      question: `A 24-year-old man who had a resection and end ileostomy for typhoid perforation is producing 2,200 mL a day from the stoma on the tenth postoperative day. He feels weak and dizzy on standing and his serum sodium is 129 mmol/L and potassium 2.9 mmol/L. What is the most appropriate management?`,
      options: [
        `Encourage him to drink large volumes of water to replace losses`,
        `Replace losses with intravenous saline and potassium and reduce output with loperamide`,
        `Immediate reversal of the ileostomy`,
        `Stop all oral intake indefinitely and wait for output to fall`,
        `Start a high-fibre diet to thicken the output`,
      ],
      correctAnswer: 1,
      explanation: `He has a high-output stoma with dehydration, hyponatraemia and hypokalaemia. Treatment is intravenous replacement of sodium-rich fluid and potassium, measured input and output, and reduction of output with loperamide (and, where helpful, restricted hypotonic fluids and an oral rehydration solution). Drinking plain water increases sodium loss through the stoma. Early reversal in a recently septic patient is unsafe. Stopping all intake indefinitely causes malnutrition, and high fibre does not reliably reduce output.`,
    },
    {
      id: 'q23',
      question: `A 6-year-old boy is brought with a 5-day history of fever, vomiting and abdominal distension but cannot describe his pain clearly. He is irritable, febrile and dehydrated with a distended, diffusely tender abdomen. The erect chest film is equivocal. Which investigation is most useful next in a hospital without CT?`,
      options: [
        `A Widal test and a malaria parasite test`,
        `A barium enema`,
        `Abdominal ultrasound, with a left lateral decubitus abdominal film if needed`,
        `Serum amylase`,
        `Stool culture`,
      ],
      correctAnswer: 2,
      explanation: `In a young child with a masked presentation, ultrasound can show free fluid with debris, interloop collections and thickened bowel, and helps exclude intussusception and appendix mass, while a left lateral decubitus film is sensitive for small amounts of free gas in a child who cannot sit up. The Widal and stool culture results will not change the decision to operate, barium is contraindicated if perforation is suspected, and amylase is not useful here.`,
    },
    {
      id: 'q24',
      question: `On the operating table during a laparotomy for typhoid perforation with gross faecal peritonitis, a 15-year-old girl becomes profoundly hypotensive despite noradrenaline, her temperature is 34.8 °C, her pH is 7.08 and oozing occurs from all raw surfaces. What is the most appropriate surgical strategy?`,
      options: [
        `Proceed with resection and hand-sewn primary anastomosis as planned`,
        `Perform a right hemicolectomy to remove all diseased bowel`,
        `Close the abdomen immediately without addressing the perforation`,
        `Perform wedge excision of every ulcer seen`,
        `Rapid control of contamination, washout and temporary closure with planned re-look`,
      ],
      correctAnswer: 4,
      explanation: `Hypothermia, acidosis and coagulopathy in refractory shock indicate that she cannot tolerate a long operation. Damage control means quickly controlling contamination by stapling, tying or exteriorising the bowel, performing a rapid washout and a temporary closure, then resuscitating in intensive care before a planned return to theatre. A primary anastomosis or hemicolectomy prolongs surgery in a patient at risk of dying on the table. Closing without source control leaves the contamination, and multiple wedge excisions waste time.`,
    },
    {
      id: 'q25',
      question: `A community health officer in Enugu asks which vaccine should be used for a community typhoid prevention campaign that will include children from 9 months of age as well as schoolchildren. Which vaccine is most appropriate?`,
      options: [
        `Typhoid conjugate vaccine as a single intramuscular dose`,
        `Vi polysaccharide vaccine every three years`,
        `Oral live attenuated Ty21a capsules`,
        `Whole-cell inactivated typhoid vaccine`,
        `No vaccine, because water and sanitation alone are recommended`,
      ],
      correctAnswer: 0,
      explanation: `The 2018 WHO position paper recommends typhoid conjugate vaccine as the preferred typhoid vaccine for endemic countries, given as a single intramuscular dose from 6 months of age, and it is immunogenic in infants. Vi polysaccharide is poorly immunogenic under 2 years. Ty21a is licensed only for older children and needs several doses. Whole-cell vaccines were abandoned because of reactogenicity. Water and sanitation remain essential but WHO recommends vaccination alongside them.`,
    },
  ],
};

export default article;
