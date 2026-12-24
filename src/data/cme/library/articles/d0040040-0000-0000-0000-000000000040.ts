import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Necrotizing Fasciitis and Necrotizing Soft Tissue Infections: Recognition and Emergency Surgical Management`,

  overview: `Necrotizing fasciitis is a rapidly progressive bacterial infection that spreads along the superficial fascia and the subcutaneous tissue, destroying them by thrombosis of the perforating vessels and by the direct action of bacterial toxins. It is the commonest and best known member of a wider family, the necrotizing soft tissue infections (NSTIs), which also includes necrotizing cellulitis and necrotizing myositis (myonecrosis, including clostridial gas gangrene). Whatever the label, these infections share three features that define the surgeon's task: they spread faster than the skin shows, they do not respond to antibiotics alone because the infected tissue has lost its blood supply, and every hour of delay before radical debridement raises the risk of death.

The disease is not common, so most doctors see only a few cases in a career, and the early stage looks like ordinary cellulitis. That is exactly why it kills. The typical story is a patient who is seen once or twice, given oral antibiotics and analgesia and sent home, and who returns hours later with bullae, skin anaesthesia, septic shock and an infection that has tracked far beyond the visible margin. The tell-tale signs of the early stage are clinical: pain out of proportion to what the skin shows, tenderness and induration beyond the erythema, rapid progression despite antibiotics, and a patient who looks more ill than the wound would explain. Recognising these signs, and acting on suspicion rather than waiting for certainty, is the single most important skill this lecture aims to build.

Modern management rests on four pillars applied at the same time: resuscitation of septic shock, early broad-spectrum antibiotics including an agent that suppresses toxin production, emergency surgical exploration and debridement of all necrotic tissue with planned re-look operations, and organ support in an intensive care setting. Once the infection is controlled, the problem becomes one of wound care, reconstruction (often with skin grafts and flaps) and rehabilitation. In Nigeria and much of West Africa, late presentation, diabetes that is undiagnosed or poorly controlled, HIV infection, intramuscular injections and incisions by untrained practitioners, herbal applications to wounds and limited access to intensive care change the picture, and the surgeon must adapt sound principles to the resources available.

This lecture covers the definitions, epidemiology, surgical anatomy, microbiology and pathophysiology, classification systems, clinical features at the common anatomical sites, differential diagnosis, investigations and their limitations (including the LRINEC score), resuscitation and antimicrobial therapy, operative technique, wound care and reconstruction, complications and prognosis, special groups, and practice in resource-limited settings. Fournier's gangrene and cervical necrotizing fasciitis are discussed as sites of necrotizing fasciitis; other library articles deal with them and with diabetic foot sepsis in greater detail.`,

  learningObjectives: [
    `Define necrotizing fasciitis and the wider group of necrotizing soft tissue infections, and distinguish them from cellulitis, erysipelas, abscess and pyomyositis.`,
    `Describe the epidemiology and risk factors of necrotizing fasciitis globally and in the Nigerian setting, including the role of diabetes, HIV, injections, trauma and traditional wound practices.`,
    `Explain the surgical anatomy of the fascial planes and the pathophysiology of tissue necrosis, including perforator thrombosis and the role of streptococcal and clostridial toxins.`,
    `Classify necrotizing infections by microbiology (types I–IV), depth and anatomical site, and use the Wang clinical staging, the LRINEC score and the Fournier's Gangrene Severity Index appropriately.`,
    `Recognise the early, intermediate and late clinical features, and interpret laboratory tests, imaging and the bedside finger test, knowing their limitations.`,
    `Plan and carry out the emergency management of a patient with suspected necrotizing fasciitis: resuscitation, empirical and targeted antibiotic therapy, timing of surgery and planned re-look operations.`,
    `Describe the principles of operative debridement at each common site, including indications for amputation, faecal diversion and urinary diversion.`,
    `Outline wound management, negative pressure wound therapy and reconstruction, and the complications, prognosis and long-term rehabilitation of survivors.`,
    `Adapt management to children, pregnant and postpartum women, the elderly, and resource-limited hospitals.`,
  ],

  sections: [
    {
      title: `Definitions, Terminology and History`,
      content: `Necrotizing soft tissue infection (NSTI) is an umbrella term for any infection of the skin, subcutaneous tissue, fascia or muscle that causes tissue necrosis. Surgeons and microbiologists have used many overlapping names over the last century, and examiners expect the candidate to know which terms are current and why the umbrella term is useful: the treatment (early debridement plus antibiotics plus support) is the same whatever layer is involved, and the exact depth is often known only at operation.`,
      subsections: [
        {
          title: `Core definitions`,
          content: `- **Necrotizing fasciitis** is a necrotizing infection whose main plane of spread is the superficial fascia and the deeper layer of the subcutaneous fat, with secondary necrosis of the overlying skin and, at times, of the deep fascia. The muscle is usually spared.
- **Necrotizing cellulitis** is necrosis confined to the skin and subcutaneous fat without fascial involvement. It is less common and behaves less aggressively.
- **Necrotizing myositis** is necrotizing infection of skeletal muscle. When caused by Clostridium species it is called **clostridial myonecrosis** or gas gangrene; group A streptococcus can also cause a non-clostridial myonecrosis.
- **Fournier's gangrene** is necrotizing fasciitis of the perineum, scrotum, penis and perianal region.
- **Cervical necrotizing fasciitis** arises in the fascial spaces of the neck, usually from dental, pharyngeal or tonsillar infection, and can spread to the mediastinum.
- **Synergistic gangrene** (Meleney's progressive bacterial synergistic gangrene) is a slowly progressive, mainly cutaneous infection of the abdominal or chest wall after surgery, caused by microaerophilic streptococci with Staphylococcus aureus.`,
        },
        {
          title: `Historical landmarks`,
          content: `Descriptions of rapidly spreading soft tissue gangrene go back to Hippocrates. Joseph Jones, a surgeon of the Confederate army in the American Civil War, reported thousands of cases of "hospital gangrene" with very high mortality. In 1883 Jean-Alfred Fournier described sudden gangrene of the scrotum and penis in previously healthy young men; the condition still bears his name, although we now know that most patients have a urological, anorectal or skin source and many are not previously healthy. Frank Meleney in 1924 linked haemolytic streptococci to "hemolytic streptococcus gangrene" in China and emphasised early wide incision. The term **necrotizing fasciitis** was introduced by Ben Wilson in 1952 to describe the defining feature: necrosis of the fascia with relative sparing of the muscle beneath. The 1980s and 1990s brought renewed public attention when invasive group A streptococcal infections with toxic shock syndrome increased in Europe and North America and the popular press coined the phrase "flesh-eating bacteria".`,
        },
        {
          title: `Why the umbrella term matters`,
          content: `The preoperative distinction between cellulitis, fasciitis and myositis is often impossible and does not change the first decision, which is whether the patient needs surgical exploration. Using the term NSTI keeps attention on the shared priorities and avoids the trap of labelling a lesion "only cellulitis" because the skin looks innocent. In the operating note, however, the surgeon should record the deepest layer involved, the extent in centimetres or by anatomical landmarks, and the appearance of the fascia and muscle, because these determine prognosis and the reconstructive plan.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Necrotizing fasciitis is uncommon. Population studies from North America and Europe report an incidence in the order of a few cases per 100,000 people per year, higher in older adults and in some indigenous and socially deprived populations. Men are affected more often than women in most series, largely because of the male predominance of Fournier's gangrene. Mortality in modern high-income series is commonly reported around 20%, with a wide range depending on the site, the organism, the age and comorbidity of the patient and, above all, the time to first debridement.`,
      subsections: [
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population incidence figures for Nigeria do not exist. Published experience comes from hospital case series in teaching hospitals across the country, and these consistently describe the following pattern:
- Late presentation, often days after the onset, after treatment at patent medicine stores, by traditional healers or in private clinics without surgical cover.
- A high proportion of patients with diabetes mellitus, much of it undiagnosed until admission, and of patients living with HIV.
- Infections that follow intramuscular injections given in unsterile conditions, often of quinine, antibiotics or analgesics; minor trauma; traditional scarification and incisions; herbal or other substances applied to wounds; snake bites treated with tight tourniquets and incisions; and post-operative wound infections, including after caesarean section.
- A large share of Fournier's gangrene, frequently linked to urethral stricture, perianal abscess, haemorrhoid treatment and scrotal trauma.
- Cervical necrotizing fasciitis from neglected dental infection.

Mortality in these series varies widely and depends heavily on case mix and on the availability of intensive care; the candidate should not quote a single "Nigerian mortality figure" as if it were established.`,
        },
        {
          title: `Host risk factors`,
          content: `Type II (group A streptococcal) disease often affects young, previously healthy people, whereas most patients with type I (polymicrobial) disease have at least one of the following:

| Risk factor | Mechanism or comment |
|---|---|
| Diabetes mellitus | Impaired neutrophil function, microvascular disease, neuropathy masking pain; the commonest comorbidity in most series |
| Obesity | Thick, poorly perfused subcutaneous fat; difficult examination |
| Chronic kidney or liver disease | Immune dysfunction; cirrhosis is the key risk for Vibrio vulnificus |
| HIV infection and other immunosuppression | Includes corticosteroids, chemotherapy, transplant drugs and malnutrition |
| Peripheral arterial disease | Ischaemic tissue is easily infected and poorly reached by antibiotics |
| Alcohol misuse and injecting drug use | Skin popping, unsterile injection, neglect; injecting drug users are at risk of clostridial infection |
| Malignancy | Especially colorectal and haematological; perineal or abdominal wall NSTI may be the first sign of colorectal cancer |
| Older age | Delayed and atypical presentation, more comorbidity |
| Varicella (children) | Breaks in the skin allow invasive group A streptococcal infection |
| NSAID use | May mask early signs; a causal role in worsening infection is suspected but not proven |`,
        },
        {
          title: `Precipitating events`,
          content: `A portal of entry is found in most patients, although in up to a fifth no source is identified (so-called idiopathic or cryptogenic disease, typical of haematogenous group A streptococcal infection seeding a site of blunt trauma or muscle strain).

- **Skin breaches:** abrasions, lacerations, insect bites, burns, injection sites, tattoos and chronic ulcers, including the diabetic foot.
- **Surgery:** abdominal and perineal operations, caesarean section, episiotomy, circumcision, hernia repair, haemorrhoidectomy and even minor procedures. Bowel perforation and anastomotic leak can produce abdominal wall NSTI.
- **Visceral sources:** perianal and ischiorectal abscess, perforated colonic cancer or diverticulitis, urethral stricture with periurethral abscess, and dental abscess for the neck.
- **Blunt trauma and muscle strain:** these can host haematogenous streptococcal seeding without any break in the skin.
- **Water exposure:** marine and brackish water (Vibrio species) and fresh water (Aeromonas species) contaminating wounds.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Soft Tissue Planes`,
      content: `Understanding the layers of the body wall explains both the clinical picture and the operation. From the surface inwards are the epidermis and dermis, the subcutaneous fat, the superficial fascia (a membranous layer within the subcutaneous tissue), more fat in some regions, the deep (investing) fascia, and muscle with its epimysium.`,
      subsections: [
        {
          title: `The superficial fascial system`,
          content: `The superficial fascia is a continuous sheet of connective tissue that divides the subcutaneous fat into a superficial and a deep layer. It carries the subdermal arterial and venous plexuses and the cutaneous nerves, and it is relatively poorly vascularised compared with skin and muscle. The skin itself receives its blood through **perforating vessels** (musculocutaneous and septocutaneous perforators) that pass from the deep vessels through the deep fascia and the superficial fascia to reach the subdermal plexus.

When infection spreads along the superficial fascial plane, these perforators are thrombosed as they cross it. The result is that the overlying skin is gradually starved of blood. This explains several cardinal features:
- The skin looks relatively normal early, because ischaemia has not yet become necrosis.
- Blisters, dusky discolouration and finally black necrosis appear later and over a smaller area than the underlying fascial necrosis.
- The cutaneous nerves running in the fascia are destroyed, so the skin becomes anaesthetic.
- Antibiotics given intravenously cannot reach the thrombosed tissue in effective concentration.`,
        },
        {
          title: `Regional fascial continuities`,
          content: `The superficial fascia has named regional forms whose continuity determines the pattern of spread, a favourite examination topic:

| Region | Fascial layer | Continuous with | Clinical relevance |
|---|---|---|---|
| Lower anterior abdominal wall | Scarpa's fascia (membranous layer) | Colles' fascia of perineum, dartos of scrotum | Fournier's gangrene spreads up the abdominal wall to the clavicles |
| Perineum | Colles' fascia | Dartos, Scarpa's fascia | Attached laterally to the ischiopubic rami and posteriorly to the perineal membrane and perineal body, so infection does not track back into the ischioanal fossae or down the thighs readily |
| Penis | Dartos (superficial), Buck's fascia (deep) | Dartos with Colles' fascia; Buck's with the deep perineal fascia | Infection deep to Buck's fascia from urethral sources is confined to the penile shaft initially; once Buck's fascia is breached it spreads with Colles' fascia |
| Neck | Superficial and deep cervical fascia | Mediastinum via the retropharyngeal, danger and pretracheal spaces | Cervical NSTI can cause descending necrotizing mediastinitis |
| Thigh | Fascia lata | Scarpa's fascia blends with it just below the inguinal ligament | Explains the limit of extravasated urine and of perineal infection |

The testes have their own blood supply from the testicular arteries, which arise from the aorta and are not part of the scrotal skin circulation; they are almost always viable in Fournier's gangrene and must not be removed unless they are themselves gangrenous, which suggests a retroperitoneal or intra-abdominal source.`,
        },
        {
          title: `Compartments and muscle`,
          content: `Muscle is well vascularised and is usually spared in necrotizing fasciitis, which is why the muscle looks healthy and pink once the grey fascia has been excised. When muscle is involved, think of clostridial myonecrosis, aggressive group A streptococcal infection, or secondary compartment syndrome from oedema within an osteofascial compartment. Swollen, tense compartments with pain on passive stretch must be decompressed by fasciotomy at the same operation.`,
        },
      ],
    },
    {
      title: `Microbiology and Pathophysiology`,
      content: `The organisms involved determine the speed of progression, the systemic toxicity and the choice of antibiotics. The traditional microbiological classification into types is still widely used and is summarised below; it is helpful for teaching and for empirical therapy, although many series do not fit it neatly.`,
      subsections: [
        {
          title: `Microbiological classification`,
          content: `| Type | Organisms | Typical patient and site | Behaviour |
|---|---|---|---|
| Type I (polymicrobial) | Mixed aerobes and anaerobes: streptococci other than group A, Staphylococcus aureus, Enterobacterales (E. coli, Klebsiella, Proteus), Bacteroides, Peptostreptococcus, Clostridium species | Diabetics, elderly, immunosuppressed; perineum (Fournier's), trunk, diabetic foot, post-operative wounds | Commonest type in most series (often over half); more insidious onset; gas common |
| Type II (monomicrobial Gram-positive) | Group A streptococcus (Streptococcus pyogenes), sometimes with S. aureus; occasionally groups B, C, G streptococci; community-acquired MRSA in some regions | Any age, often previously healthy; limbs; after minor trauma or none | Very rapid; streptococcal toxic shock syndrome in up to half; gas uncommon |
| Type III (Gram-negative marine and clostridial) | Vibrio vulnificus and other vibrios, Aeromonas hydrophila; many authors also place clostridial myonecrosis here | Cirrhosis, wound exposure to sea or fresh water, raw seafood; contaminated deep wounds for clostridia | Fulminant; septic shock within hours; high mortality |
| Type IV (fungal) | Mucorales (Mucor, Rhizopus), Candida, Aspergillus | Severe immunosuppression, uncontrolled diabetes, contaminated traumatic wounds | Slowly or rapidly progressive; angioinvasion; high mortality |

Authors differ on whether clostridial gas gangrene belongs in type I, type III or a category of its own; examiners accept any consistent scheme that recognises the four broad groups.`,
        },
        {
          title: `Type I disease: synergy`,
          content: `In polymicrobial infection, facultative aerobes consume oxygen and lower the redox potential, allowing obligate anaerobes to grow. The anaerobes in turn produce enzymes (hyaluronidase, collagenase, lipase) that break down connective tissue and assist spread. Incomplete oxidation of substrates by mixed flora produces hydrogen, nitrogen, hydrogen sulphide and methane, which are poorly soluble in tissue fluid and accumulate as **subcutaneous gas**. Gas therefore indicates anaerobic or facultative metabolism and is typical of type I and clostridial disease, but it is a late sign and its absence never excludes NSTI.`,
        },
        {
          title: `Group A streptococcus and toxic shock`,
          content: `Streptococcus pyogenes owes its virulence to several factors:
- **M protein**, which resists phagocytosis; certain M types (M1 and M3 especially) are linked with invasive disease.
- **Streptococcal pyrogenic exotoxins** (SpeA, SpeC and others), which act as **superantigens**. They bind major histocompatibility class II molecules and T-cell receptors outside the normal antigen-binding groove, activating a large fraction of T cells at once and releasing massive amounts of tumour necrosis factor, interleukin-1, interleukin-6 and interferon-gamma. The result is capillary leak, shock and multi-organ failure: **streptococcal toxic shock syndrome**.
- **Streptolysins O and S** and **SpeB** (a cysteine protease) that damage cells and degrade tissue.

Toxin production is greatest when bacteria are in the stationary phase of growth, which is when cell-wall active antibiotics such as penicillin work least well (the **Eagle effect**). Clindamycin and linezolid inhibit protein synthesis and so reduce toxin production regardless of the growth phase; this is the rationale for adding clindamycin.`,
        },
        {
          title: `Clostridial myonecrosis`,
          content: `Clostridium perfringens produces **alpha toxin**, a phospholipase C that lyses cell membranes, causes haemolysis, depresses myocardial contractility and promotes platelet and neutrophil aggregation within vessels, so that leucocytes fail to reach the infected tissue. Microscopy of the tissue therefore shows Gram-positive bacilli with remarkably few inflammatory cells. Clostridium septicum causes spontaneous (non-traumatic) gas gangrene, classically in patients with colorectal cancer or neutropenia; such a patient needs colonoscopy once recovered. Clostridium sordellii is associated with gynaecological and obstetric infections and injecting drug use, and causes profound capillary leak with a leukaemoid reaction.`,
        },
        {
          title: `The cascade of tissue destruction`,
          content: `1. Organisms enter the subcutaneous tissue through a breach or by haematogenous seeding.
2. Bacterial enzymes and toxins spread the infection along the superficial fascia, where resistance is low.
3. Perforating vessels thrombose; the tissue becomes ischaemic, which favours anaerobic growth and blocks delivery of antibiotics and immune cells.
4. Cutaneous nerves are destroyed, producing anaesthesia; the skin develops oedema, then blisters (initially clear, later haemorrhagic), then frank necrosis.
5. Liquefactive necrosis of fat and fascia produces the thin, grey, foul "dishwater" fluid found at operation.
6. Toxins and inflammatory mediators enter the circulation, producing sepsis, septic shock, acute kidney injury, coagulopathy and acute respiratory distress syndrome.

The practical conclusion is that the source of the systemic illness is dead tissue that antibiotics cannot sterilise. Only its removal controls the source.`,
        },
      ],
    },
    {
      title: `Classification and Scoring Systems`,
      content: `NSTIs can be classified by microbiology (see above), by depth, by anatomical site and by severity. Several scores have been developed to help diagnosis and to predict outcome; each has limitations, and none replaces clinical judgement and surgical exploration.`,
      subsections: [
        {
          title: `Classification by depth and site`,
          content: `| Basis | Categories |
|---|---|
| Depth | Necrotizing cellulitis (skin and fat), necrotizing fasciitis (superficial fascia), necrotizing myositis (muscle) |
| Site | Limbs (commonest overall), perineum and genitalia (Fournier's gangrene), trunk and abdominal wall, head and neck (cervical, periorbital, scalp), post-operative wound |
| Onset | Hyperacute (hours, usually type II or III), acute (days), subacute (type I in diabetics, or Meleney's synergistic gangrene) |
| Source | Primary or idiopathic (no portal found), secondary (trauma, surgery, injection, visceral source) |`,
        },
        {
          title: `Wang clinical staging`,
          content: `Wang and colleagues described three clinical stages based on the evolving skin signs. Early disease is the stage at which diagnosis is most often missed and treatment is most effective.

| Stage | Clinical features |
|---|---|
| Stage 1 (early) | Tenderness extending beyond the visible erythema, swelling, warm skin, erythema; looks like cellulitis |
| Stage 2 (intermediate) | Blisters or bullae with serous fluid, skin fluctuance, induration that is woody or hard |
| Stage 3 (late) | Haemorrhagic bullae, skin anaesthesia, crepitus, skin necrosis with dusky or black discolouration |

Hard signs (stage 3 features, together with gas on imaging and systemic shock) are specific but late. Waiting for them to appear before operating is the classic error.`,
        },
        {
          title: `The LRINEC score`,
          content: `The Laboratory Risk Indicator for Necrotizing Fasciitis (LRINEC) was derived by Wong and colleagues in 2004 from a retrospective Singapore series to help distinguish NSTI from other severe soft tissue infections using six routine blood tests.

| Variable | Value | Points |
|---|---|---|
| C-reactive protein (mg/L) | Under 150 | 0 |
| C-reactive protein (mg/L) | 150 or more | 4 |
| White cell count (×10⁹/L) | Under 15 | 0 |
| White cell count (×10⁹/L) | 15–25 | 1 |
| White cell count (×10⁹/L) | Over 25 | 2 |
| Haemoglobin (g/dL) | Over 13.5 | 0 |
| Haemoglobin (g/dL) | 11–13.5 | 1 |
| Haemoglobin (g/dL) | Under 11 | 2 |
| Sodium (mmol/L) | 135 or more | 0 |
| Sodium (mmol/L) | Under 135 | 2 |
| Creatinine (µmol/L) | 141 or less | 0 |
| Creatinine (µmol/L) | Over 141 | 2 |
| Glucose (mmol/L) | 10 or less | 0 |
| Glucose (mmol/L) | Over 10 | 1 |

The maximum possible score is thirteen. In the original paper, a score of 5 or less was low risk, 6–7 intermediate and 8 or more high risk, and a cut-off of 6 or more had high positive and negative predictive values. External validation has been disappointing: a systematic review and meta-analysis by Fernando and colleagues in 2019 found that a LRINEC of 6 or more had a pooled sensitivity of only about two thirds, so roughly one patient in three with NSTI scores below the threshold. The score is therefore useful to raise suspicion (a high score in a patient with an apparently simple cellulitis should prompt surgical review) but must **never be used to exclude** NSTI. Its specificity would also be expected to fall in diabetics (glucose point), in chronic kidney disease (creatinine points) and in patients with anaemia from other causes (haemoglobin points), all common in our population, because these points are scored whatever their cause.`,
        },
        {
          title: `Prognostic scores for Fournier's gangrene`,
          content: `The **Fournier's Gangrene Severity Index (FGSI)**, described by Laor and colleagues in 1995, is an adaptation of the APACHE II physiology score. It assigns 0–4 points to each of nine variables: temperature, heart rate, respiratory rate, serum sodium, potassium, creatinine and bicarbonate, haematocrit and white cell count. In the original series a score above 9 was associated with a high probability of death and a score of 9 or less with a high probability of survival. The **Uludag FGSI** adds points for the extent of disease (spread beyond the perineum and genitalia) and for age over 60 years. These scores are used for audit, prognosis and communication with relatives; they do not decide whether to operate, which is always yes.

General sepsis and critical care scores (qSOFA, SOFA, APACHE II) also apply to NSTI and are useful for triage to intensive care.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The clinical diagnosis rests on the combination of local signs that are out of keeping with simple cellulitis, rapid progression, and systemic toxicity. The cardinal early symptom is **pain out of proportion to the physical findings**, although this may be absent in diabetics with neuropathy, in patients given strong analgesia or NSAIDs, in the elderly and in those with reduced consciousness.`,
      subsections: [
        {
          title: `History`,
          content: `- Onset and speed: hours to a few days; a lesion that has spread visibly between two examinations a few hours apart is alarming.
- Pain: severe, constant, often described by the patient as the worst pain of their life, and requiring increasing doses of opioid.
- Portal of entry: trauma, injection, surgery, bite, scarification, herbal application, water exposure, varicella, dental pain, perianal or urethral symptoms.
- Treatment already given: antibiotics bought over the counter, NSAIDs, herbal preparations, incisions by unqualified practitioners.
- Comorbidity: diabetes (ask about thirst and polyuria even if never diagnosed), HIV status, alcohol, renal and liver disease, steroids, malignancy, pregnancy or recent delivery.
- Systemic symptoms: fever or rigors, vomiting and diarrhoea (common in streptococcal toxic shock and often misdiagnosed as gastroenteritis), confusion, reduced urine output.`,
        },
        {
          title: `Local signs by stage`,
          content: `| Feature | Simple cellulitis | Early NSTI | Late NSTI |
|---|---|---|---|
| Pain | Proportionate to erythema | Disproportionate, extends beyond erythema | May decrease as nerves die; skin anaesthetic |
| Erythema margin | Well defined, spreading slowly | Ill-defined; may be faint | Dusky, purple, grey, then black |
| Oedema | Pitting, limited | Tense, woody induration beyond erythema | Extensive |
| Blisters | Rare, small | Serous bullae may appear | Haemorrhagic bullae |
| Crepitus | Absent | Usually absent | Present in a minority (mainly type I and clostridial) |
| Lymphangitis | Common | Unusual (lymphatics are deeper or thrombosed) | Unusual |
| Response to antibiotics | Improves within 24–48 hours | Progresses despite antibiotics | Progresses |

Marking the edge of the erythema and of the tenderness with a skin pen and re-examining every 1–2 hours is a simple and powerful way to demonstrate progression. A senior surgeon should perform the re-examination.`,
        },
        {
          title: `Systemic features`,
          content: `Systemic toxicity ranges from tachycardia and fever to full septic shock with multiple organ dysfunction. Features of concern include tachycardia above 100 per minute, hypotension, tachypnoea, oliguria, confusion, hypothermia (an ominous sign), jaundice and a bleeding tendency. **Streptococcal toxic shock syndrome** is defined by isolation of group A streptococcus with hypotension and at least two of: renal impairment, coagulopathy, liver involvement, acute respiratory distress syndrome, a generalised erythematous macular rash that may desquamate, and soft tissue necrosis. A patient who looks much sicker than the wound suggests should be assumed to have NSTI until proven otherwise.`,
        },
        {
          title: `Site-specific presentations`,
          content: `- **Limbs:** the commonest site overall; often after minor trauma, injection or a diabetic foot ulcer. Lower limb infection can track proximally to the groin and trunk.
- **Fournier's gangrene:** scrotal and perineal pain and swelling, often with a urethral or anorectal source; dusky patches of scrotal skin, crepitus and a foul smell. Infection can spread along Scarpa's fascia to the abdominal wall and chest wall.
- **Abdominal wall:** after laparotomy, stoma formation, hernia repair, percutaneous drains or bowel perforation; mistaken for wound infection.
- **Cervical:** neck swelling and pain after dental infection, pharyngitis or tonsillar abscess; trismus, dysphagia, stridor and chest pain suggest airway compromise and mediastinal spread.
- **Head and scalp, periorbital:** uncommon; periorbital NSTI is usually streptococcal and threatens vision.
- **Post-partum and post-operative perineum:** after episiotomy, perineal tear or caesarean section.`,
        },
      ],
    },
    {
      title: `Differential Diagnosis`,
      content: `The main task is to separate NSTI from simple soft tissue infection, because the former needs surgery today and the latter does not. Several non-infective conditions also mimic NSTI.

| Condition | Distinguishing features |
|---|---|
| Cellulitis | Well-defined spreading erythema, pain proportionate, no anaesthesia or bullae, responds to antibiotics within 24–48 hours |
| Erysipelas | Superficial, raised sharply demarcated edge, often face or leg, streptococcal, responds rapidly to penicillin |
| Subcutaneous abscess | Localised fluctuant swelling, pus on aspiration or ultrasound, systemic upset proportionate |
| Pyomyositis (tropical) | Common in the tropics including Nigeria; S. aureus abscess within a large muscle (quadriceps, gluteal, psoas); woody muscle swelling, overlying skin often normal; ultrasound or MRI shows intramuscular collection |
| Clostridial myonecrosis | Contaminated deep wound or bowel source, very rapid, bronze skin, gas, myonecrosis with little pus; managed in the same way as NSTI |
| Deep vein thrombosis | Swollen limb, pain, but no fever or toxicity out of proportion; duplex ultrasound diagnostic |
| Compartment syndrome | Pain on passive stretch, tense compartment, history of fracture or crush; can coexist with NSTI |
| Snake bite envenomation | History, fang marks, coagulopathy; local tissue necrosis from cytotoxic venom; secondary infection can become NSTI |
| Pyoderma gangrenosum | Painful ulcer with undermined violaceous edge; associated inflammatory bowel disease or arthritis; worsens with debridement (pathergy) |
| Warfarin or heparin skin necrosis, calciphylaxis, purpura fulminans | Drug history, renal failure, meningococcal sepsis or protein C deficiency |
| Buruli ulcer | Mycobacterium ulcerans; painless nodule then large undermined ulcer; systemic features absent; endemic foci in West Africa |

The key discriminating points between cellulitis and NSTI are pain beyond the erythema, induration beyond the erythema, bullae, anaesthesia, crepitus, rapid spread and systemic toxicity. When in doubt, explore.`,
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `NSTI is a **clinical diagnosis confirmed at operation**. Investigations support the diagnosis, stage organ dysfunction, guide antibiotics and resuscitation, and identify comorbidity. No test can safely exclude NSTI in a patient with strong clinical suspicion, and no investigation should delay surgery in a patient with hard signs or shock.`,
      subsections: [
        {
          title: `Laboratory tests`,
          content: `- **Full blood count:** leucocytosis with left shift is usual; leucopenia indicates overwhelming sepsis or immunosuppression. Thrombocytopenia suggests disseminated intravascular coagulation.
- **Urea, creatinine and electrolytes:** hyponatraemia is common and is part of the LRINEC; acute kidney injury reflects shock, rhabdomyolysis or toxin effect.
- **Blood glucose and HbA1c:** hyperglycaemia is frequent; new diabetes is diagnosed in many patients.
- **C-reactive protein:** usually very high; a CRP of 150 mg/L or more scores four LRINEC points.
- **Serum lactate:** a level above 2 mmol/L defines septic shock when combined with vasopressor need, and guides resuscitation.
- **Creatine kinase:** raised levels suggest muscle involvement (myonecrosis) or rhabdomyolysis.
- **Coagulation screen and fibrinogen:** for DIC and before surgery.
- **Liver function tests, arterial or venous blood gas, albumin.**
- **Blood cultures (two sets) before antibiotics**, without delaying them; positive in a large minority, especially in type II disease.
- **HIV test** with consent, and other tests suggested by the history.`,
        },
        {
          title: `Microbiology from the tissue`,
          content: `The most useful specimens are taken at operation: **deep tissue biopsies** from the advancing edge and from the necrotic centre, sent for Gram stain, aerobic and anaerobic culture, and, where available, fungal culture. Swabs of surface pus are much less useful because they grow colonising organisms. A Gram stain of a frozen section or of fluid can be reported within an hour and may show Gram-positive cocci in chains (streptococcus), Gram-positive bacilli (clostridia) or mixed flora. Aspiration of bullae can also be sent. Histology of the fascia confirms the diagnosis by showing necrosis, thrombosis of vessels and neutrophil infiltration, and fungal elements if present.`,
        },
        {
          title: `Imaging`,
          content: `| Modality | What it shows | Strengths | Limitations |
|---|---|---|---|
| Plain radiograph | Subcutaneous gas | Cheap, available everywhere, quick | Gas is late and absent in many (especially type II); sensitivity under half in pooled data |
| Ultrasound | Subcutaneous thickening, fluid along the deep fascia, gas (dirty shadowing); the STAFF findings | Bedside, no radiation, can be done in the emergency room | Operator dependent; limited published validation |
| CT with contrast | Gas, fascial thickening, fluid collections along fascia, lack of fascial enhancement, source (abscess, bowel perforation) | Best overall accuracy of the widely available tests; defines extent and source, especially for the perineum, abdominal wall and neck | Requires transfer, time and contrast in a patient with AKI; normal CT does not fully exclude NSTI |
| MRI | Fascial thickening and high T2 signal along deep fascia | Very sensitive | Over-calls (non-specific oedema), slow, often unavailable; not suitable for an unstable patient |

In the 2019 meta-analysis by Fernando and colleagues, CT was the most accurate imaging test, with a sensitivity of nearly 90%, and plain radiography had a sensitivity under 50%. Imaging is most valuable in the stable patient with an equivocal picture and in defining extent at complex sites (neck, perineum, retroperitoneum). It must never delay surgery in a patient with shock or hard signs.`,
        },
        {
          title: `The bedside finger test`,
          content: `When the diagnosis is uncertain, a **finger test** (exploratory incision) can be performed in the emergency room or, preferably, in theatre:
1. Under local anaesthesia (or general anaesthesia in theatre), make a 2–3 cm incision over the most suspicious area down to the deep fascia.
2. Insert a gloved index finger along the plane superficial to the deep fascia.
3. The test is positive if the finger dissects the tissues with little or no resistance, if there is no bleeding from the tissues, and if thin grey turbid "dishwater" fluid is present.
4. Send tissue for Gram stain, culture and frozen section.

A positive finger test is an indication for immediate formal debridement. A negative test in a patient with high suspicion does not stop the surgeon extending the exploration. Many surgeons regard exploration in theatre under anaesthesia as better than a bedside test, because the incision can be extended immediately if positive.`,
        },
      ],
    },
    {
      title: `Initial Management and Antimicrobial Therapy`,
      content: `Management begins the moment NSTI is suspected and runs in parallel streams: call for senior help, resuscitate, start antibiotics, inform theatre and anaesthesia, and arrange intensive care. The guiding principle is that **source control by surgery is the definitive treatment**; everything else buys time and supports the patient through it.`,
      subsections: [
        {
          title: `Management algorithm`,
          content: `1. Suspect NSTI in any soft tissue infection with disproportionate pain, induration beyond erythema, bullae, anaesthesia, crepitus, rapid spread or systemic toxicity.
2. Call the most senior surgeon available immediately and inform anaesthesia and theatre.
3. Resuscitate according to sepsis principles: airway, oxygen, two large-bore cannulae, bloods including cultures and lactate, crystalloid fluid, urinary catheter.
4. Give empirical broad-spectrum intravenous antibiotics with an anti-toxin agent within the first hour.
5. If hard signs or shock are present, go straight to theatre: imaging is not needed.
6. If the diagnosis is uncertain and the patient is stable, obtain senior review, mark the skin, calculate the LRINEC, consider CT or ultrasound, and re-examine within 1–2 hours; explore if suspicion persists or the lesion progresses.
7. Operate: radical debridement of all necrotic tissue, specimens for microbiology and histology, haemostasis, dressing.
8. Admit to intensive or high-dependency care; continue organ support.
9. Return to theatre for a planned re-look within 24 hours, and repeatedly until no further necrosis is found.
10. Rationalise antibiotics according to cultures and clinical response; plan wound care and reconstruction.`,
        },
        {
          title: `Resuscitation and organ support`,
          content: `The Surviving Sepsis Campaign guidance applies. Give an initial crystalloid bolus (commonly 30 mL/kg within the first three hours for sepsis-induced hypoperfusion, adjusted for cardiac and renal function), preferring balanced solutions. Start noradrenaline if the mean arterial pressure remains below 65 mmHg after fluid; it can be started through a large peripheral vein while central access is arranged. Monitor urine output hourly, aiming for at least 0.5 mL/kg per hour. Correct coagulopathy before and during surgery with fresh frozen plasma, platelets and cryoprecipitate guided by tests and bleeding. Control blood glucose with an insulin infusion, avoiding both hyperglycaemia and hypoglycaemia. Patients often need mechanical ventilation, renal replacement therapy and blood transfusion because debridement of large areas causes considerable blood loss. Give tetanus prophylaxis according to immunisation status, and start venous thromboembolism prophylaxis once bleeding is controlled.`,
        },
        {
          title: `Empirical antibiotic regimens`,
          content: `Empirical therapy must cover Gram-positive organisms including streptococci and S. aureus (with MRSA cover where it is prevalent), Gram-negative bacilli and anaerobes, and should include a protein synthesis inhibitor to suppress toxin production. The 2014 Infectious Diseases Society of America (IDSA) guideline and the 2018 World Society of Emergency Surgery and Surgical Infection Society Europe (WSES/SIS-E) consensus give broadly similar recommendations. Doses below are standard adult intravenous doses for normal renal function; adjust for renal impairment and follow local antibiograms.

| Component | Usual choice | Adult dose (IV) | Alternatives |
|---|---|---|---|
| Broad Gram-negative and anaerobic cover | Piperacillin-tazobactam | 4.5 g every 6–8 hours | Meropenem 1 g every 8 hours; or ceftriaxone 2 g daily plus metronidazole 500 mg every 8 hours |
| Anti-MRSA cover (where MRSA is a concern) | Vancomycin | 15–20 mg/kg every 8–12 hours, guided by levels | Linezolid 600 mg every 12 hours (also suppresses toxin) |
| Anti-toxin agent | Clindamycin | 600–900 mg every 8 hours | Linezolid |

Once group A streptococcus is confirmed, the IDSA recommends **benzylpenicillin plus clindamycin**. For clostridial infection the same combination is used. For Vibrio vulnificus, **doxycycline 100 mg every 12 hours plus ceftriaxone or cefotaxime** is recommended. For Aeromonas, doxycycline plus ciprofloxacin or ceftriaxone. For mucormycosis, **liposomal amphotericin B** with radical debridement and correction of the underlying immune defect.

Guidelines do not fix a duration: antibiotics are continued until no further debridement is needed, the patient has improved clinically and fever has settled for about 48–72 hours. Clindamycin resistance in streptococci is increasing in some regions, which is a reason to combine it with a beta-lactam rather than use it alone.`,
        },
        {
          title: `Adjunctive therapies`,
          content: `- **Intravenous immunoglobulin (IVIG):** neutralises superantigens; observational data suggest benefit in streptococcal toxic shock. The INSTINCT randomised trial (Madsen and colleagues, 2017) of IVIG in unselected NSTI showed no improvement in physical function and no clear mortality benefit. Guidelines differ: some suggest considering IVIG for streptococcal toxic shock, while others do not recommend it routinely. It is expensive and rarely available in our setting; it must never delay surgery.
- **Hyperbaric oxygen therapy:** raises tissue oxygen tension and has theoretical benefits against anaerobes and clostridial alpha toxin. There is no randomised evidence, and transfer to a chamber must never delay debridement or compromise critical care. It is not available in most Nigerian centres.
- **Nutrition:** NSTI is a severe catabolic state with protein loss from large wounds. Start enteral feeding early (within 24–48 hours), providing generous protein; use a nasogastric tube if oral intake is inadequate.
- **Glycaemic control, stopping NSAIDs, and correcting anaemia and hypoalbuminaemia** support healing.`,
        },
        {
          title: `Infection control and close contacts`,
          content: `Invasive group A streptococcal infection can spread to staff, other patients and household members, and clusters on surgical and obstetric wards have been described.
- Nurse a patient with suspected or confirmed group A streptococcal NSTI in a side room with droplet and contact precautions until at least 24 hours of effective antibiotic therapy have been given; wound dressings and drainage remain infectious and need contact precautions.
- Inform the infection prevention team and, where the disease is notifiable, the public health authority.
- Advise household contacts to seek care at once if they develop fever, sore throat or a painful skin lesion. Some national guidance (for example in the United Kingdom) recommends antibiotic prophylaxis for selected close contacts at higher risk, such as a mother and her newborn when either is the case; follow the local public health advice, as recommendations differ between countries.
- Two or more cases on the same ward or in the same theatre within a short period should prompt an outbreak investigation, including screening of staff where advised.`,
        },
      ],
    },
    {
      title: `Operative Management`,
      content: `Early and adequate surgical debridement is the most important factor under the surgeon's control. Observational studies consistently show higher mortality when the first operation is delayed (commonly analysed as beyond 12 or 24 hours from admission) and when the first debridement is inadequate. The aim of the first operation is to remove **all** necrotic and infected tissue, whatever the cosmetic or functional cost, because what remains will kill the patient.`,
      subsections: [
        {
          title: `Preparation and consent`,
          content: `- Consent the patient (or relatives) for exploration, wide debridement, possible amputation, possible stoma or suprapubic catheter for perineal disease, repeated operations, intensive care, and later reconstruction. Explain the risk of death honestly.
- Cross-match blood: large debridements bleed.
- Anaesthesia must be prepared for septic shock: invasive arterial monitoring, vasopressors, and avoidance of drugs that worsen hypotension. Regional anaesthesia is usually contraindicated because of coagulopathy and haemodynamic instability.
- Position and prepare widely so that incisions can be extended well beyond the visible disease; prepare the whole limb, the abdomen and perineum, or the neck and chest as appropriate.
- Have a photographic record taken before and after debridement for the notes and for the team.`,
        },
        {
          title: `Technique of debridement`,
          content: `1. Make an incision through the skin over the area of maximal involvement, in the long axis of the limb or along relaxed skin tension lines where possible, down to and through the deep fascia.
2. Assess the fascia: in NSTI it is grey, dull, swollen and non-bleeding, and separates easily from the overlying fat and the muscle beneath; dishwater fluid may be present and there is often a foul smell.
3. Take tissue specimens from the advancing edge for Gram stain, culture and histology before irrigation.
4. Extend the incision in both directions until healthy, adherent, bleeding fascia is reached; the finger dissecting along the plane guides the extent.
5. Excise all non-viable skin, subcutaneous fat and fascia. Skin that is undermined but still bleeding and viable may be preserved over healthy tissue to aid reconstruction, but skin over necrotic fascia must be excised or will die.
6. Inspect the muscle: healthy muscle is red, bleeds when cut and contracts when stimulated (the four Cs: colour, consistency, contractility and capillary bleeding). Excise dead muscle; perform fasciotomy if compartments are tense.
7. Achieve meticulous haemostasis with diathermy and ligatures; irrigate with copious warm saline.
8. Leave the wound open. Dress with moist gauze or, once haemostasis is secure and no necrosis remains, negative pressure wound therapy.
9. Document the extent, the layers involved and what remains in doubt.`,
        },
        {
          title: `Amputation`,
          content: `Primary amputation is indicated when a limb is not salvageable or when debridement would leave a non-functional limb in an unstable patient: extensive myonecrosis (especially clostridial), infection involving joints with destroyed soft tissue, a dead ischaemic limb in peripheral arterial disease, or uncontrollable sepsis despite debridement. A **guillotine amputation** at a level through healthy tissue, with formal revision once sepsis is controlled, is safer than primary closure. In the diabetic foot, NSTI often requires below-knee or above-knee amputation; the level is decided by the extent of infection and the perfusion.`,
        },
        {
          title: `Fournier's gangrene: specific points`,
          content: `- Position in lithotomy; examine the anorectum and urethra under anaesthesia to identify the source (perianal abscess, fistula, rectal perforation or cancer, urethral stricture with extravasation).
- Debride all necrotic scrotal, penile, perineal and abdominal wall skin and fascia; extend along Scarpa's fascia if needed.
- **Preserve the testes**, which are almost always viable; they can be placed temporarily in subcutaneous thigh pouches or covered with moist dressings until reconstruction.
- **Urinary diversion:** a urethral catheter is usually enough; a suprapubic catheter is placed when there is urethral stricture, urethral injury or extensive penile involvement.
- **Faecal diversion:** a defunctioning colostomy is considered when the anal sphincter is involved, when there is extensive perianal wound that will be soiled, or when the source is rectal. Faecal management systems and NPWT have reduced the need for stomas in selected patients.
- Treat the underlying urological or anorectal cause once the patient is stable.`,
        },
        {
          title: `Cervical necrotizing fasciitis: specific points`,
          content: `- **Secure the airway first**: trismus, oedema and distortion make intubation difficult; awake fibreoptic intubation or tracheostomy under local anaesthetic may be needed, ideally planned jointly by anaesthesia and the surgical team.
- Obtain contrast CT of the neck and chest, if the patient is stable enough, to define spread into the deep neck spaces and the mediastinum.
- Drain and debride through generous cervical incisions, opening all involved spaces; extract the offending tooth or drain the tonsillar source.
- **Descending necrotizing mediastinitis** requires thoracic surgical drainage (thoracotomy, sternotomy or video-assisted thoracoscopic surgery) in addition to cervical drainage, as transcervical drainage alone is often inadequate for infection extending below the carina.`,
        },
        {
          title: `Abdominal wall and the re-look operation`,
          content: `For abdominal wall NSTI, look for an intra-abdominal source such as anastomotic leak, perforation or a contaminated stoma; CT is helpful. Debridement may leave large full-thickness defects requiring temporary abdominal closure and later reconstruction with mesh, flaps or skin grafts on granulating viscera.

A **planned re-look** within 24 hours (and earlier if the patient deteriorates) is standard after the first debridement. Necrosis often continues at the margins in the first day or two because thrombosis extends beyond what was visible. Re-look operations continue, every 24–48 hours, until no further necrotic tissue is found and the wound has a clean, bleeding base. Many patients need between two and four operations, and some need more. A patient who fails to improve or deteriorates after debridement has residual necrosis or another source until proven otherwise.`,
        },
      ],
    },
    {
      title: `Wound Care, Reconstruction and Rehabilitation`,
      content: `Survivors are left with large wounds, sometimes involving a whole limb, the genitalia or a large part of the trunk. The reconstructive phase begins once the infection is controlled, and the plastic surgeon should be involved early, ideally from the first re-look, so that debridement preserves potentially useful tissue and wound care prepares the bed for closure.`,
      subsections: [
        {
          title: `Wound bed preparation`,
          content: `- Daily or alternate-day dressings under analgesia or anaesthesia, with serial bedside or theatre debridement of residual slough.
- **Negative pressure wound therapy (NPWT)** once necrosis is excised and haemostasis is secure: it removes exudate, reduces oedema, promotes granulation and contracts the wound, reducing the frequency of dressing changes and the time to grafting. Low-cost improvised NPWT systems built from wall suction, foam or gauze and adhesive film have been used successfully in Nigerian and other African centres.
- Topical agents such as honey, dilute hypochlorite solutions and silver dressings are used in various centres; evidence for superiority of any one is limited.
- Optimise nutrition, glycaemic control, haemoglobin and albumin.`,
        },
        {
          title: `The reconstructive ladder in NSTI`,
          content: `| Option | Typical use |
|---|---|
| Healing by secondary intention | Small wounds, perineal wounds in a patient unfit for further surgery |
| Delayed primary or secondary closure | Narrow wounds once clean, sometimes with skin flaps preserved at debridement |
| Split-thickness skin grafting | The workhorse for large wounds with healthy granulation or muscle, including the penis and limbs; meshed grafts for large areas |
| Local and regional flaps | Exposed bone, tendon, joint, vessels or testes; scrotal reconstruction with advancement of residual scrotal skin, thigh flaps (for example medial thigh or gracilis flaps) |
| Dermal substitutes | Where available, to improve the quality of cover over tendons and joints |
| Free tissue transfer | Selected defects in specialist centres |

Scrotal reconstruction: residual scrotal skin is remarkably elastic and can often be advanced to cover the testes; otherwise split-skin grafts directly on the testes (often with good cosmetic results) or medial thigh flaps are used. Penile shaft defects are covered with split-thickness grafts.`,
        },
        {
          title: `Rehabilitation and follow-up`,
          content: `Survivors often have contractures, lymphoedema, chronic pain, loss of a limb, sexual dysfunction after Fournier's gangrene, and psychological consequences including depression and post-traumatic stress. Early physiotherapy with splintage to prevent contractures, occupational therapy, prosthetic fitting after amputation and psychological support are essential. Long-term management of the underlying diabetes, HIV or other condition reduces the risk of recurrence, and patients with clostridial septicum infection or unexplained perineal or abdominal wall NSTI need investigation for colorectal cancer.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `NSTI carries a high mortality and a heavy burden of morbidity in survivors. Death usually results from septic shock and multi-organ failure in the first days or from later complications of prolonged critical illness.`,
      subsections: [
        {
          title: `Early and late complications`,
          content: `| Category | Complications |
|---|---|
| Systemic | Septic shock, streptococcal toxic shock syndrome, acute kidney injury, acute respiratory distress syndrome, DIC, myocardial dysfunction, hepatic dysfunction |
| Metabolic | Hyperglycaemia and diabetic ketoacidosis, hyponatraemia, hypoalbuminaemia, protein-energy malnutrition |
| Haematological | Anaemia from blood loss and sepsis, thrombocytopenia, venous thromboembolism |
| Local | Progression of necrosis, secondary haemorrhage, exposure of vital structures, wound contamination, graft failure |
| Critical care | Ventilator-associated pneumonia, catheter-related infection, pressure injuries, critical illness polyneuropathy and myopathy |
| Long term | Amputation, contractures, lymphoedema, chronic pain, disfigurement, sexual and urinary dysfunction, psychological sequelae |`,
        },
        {
          title: `Prognostic factors`,
          content: `Factors associated with higher mortality in published series include:
- **Delay to first debridement** (the most important modifiable factor) and inadequate first debridement.
- Advanced age, multiple comorbidities, and particularly chronic kidney disease, cirrhosis and immunosuppression.
- Septic shock, raised lactate, acute kidney injury and multiple organ failure at presentation.
- Truncal, cervical and perineal involvement with extension to the abdominal wall or mediastinum, compared with limb disease.
- Clostridial, Vibrio and fungal infections, and streptococcal toxic shock.
- High severity scores (APACHE II, SOFA, FGSI).

Mortality in the literature ranges from under 10% in some recent specialist series to over 50% in series with late presentation, fungal infection or mediastinal involvement. In counselling relatives, the surgeon should give an honest, individual estimate rather than a single figure.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The principles of early recognition, resuscitation, antibiotics and debridement apply to all patients, but children, pregnant and postpartum women, the elderly and the immunosuppressed present particular challenges.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `NSTI is rare in children, who are usually previously healthy. Recognised settings are:
- **Varicella:** secondary group A streptococcal infection of varicella lesions is the classic paediatric precipitant; a child with chickenpox whose fever returns or whose pain and swelling increase at one site should be assessed for NSTI.
- **Neonatal necrotizing fasciitis:** complicating omphalitis, circumcision, fetal scalp electrodes, mastitis or injections; often polymicrobial, with a high mortality. Clean cord care and aseptic circumcision are preventive.
- **Post-operative and post-injection infections,** and infections in children with malnutrition, HIV or malignancy.

Children may not report pain clearly, and irritability, refusal to move a limb or refusal to feed can be the only signs. Fluids, antibiotics and debridement follow the same principles with weight-based dosing (for example, clindamycin 10–13 mg/kg IV every 6–8 hours according to the IDSA). Noma (cancrum oris), seen in malnourished children in the Sahel and northern Nigeria, is a different disease, an orofacial gangrene, and is covered elsewhere.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `- NSTI can follow caesarean section, episiotomy, perineal tears, Bartholin's abscess, and septic abortion including unsafe procedures. Group A streptococcal puerperal sepsis can progress to toxic shock within hours.
- Clostridium sordellii and C. perfringens infection after childbirth or abortion are rare but often fatal; uterine involvement may require hysterectomy.
- Antibiotic choice must consider fetal safety: penicillins, cephalosporins, carbapenems, clindamycin and metronidazole are generally acceptable; tetracyclines such as doxycycline and aminoglycosides are avoided where alternatives exist.
- Maternal resuscitation takes priority, with left lateral uterine displacement after 20 weeks, a multidisciplinary team including the obstetrician and neonatologist, and fetal monitoring when the fetus is viable.
- Debridement must not be delayed because of pregnancy.`,
        },
        {
          title: `The elderly and immunosuppressed`,
          content: `Older patients and those on steroids, chemotherapy or with advanced HIV may have blunted fever, leucocyte response and pain. Confusion, falls or unexplained hypotension may be the presenting complaint. Fungal and unusual organisms are more likely in the immunosuppressed, so tissue should be sent for fungal culture and histology. Pre-morbid frailty strongly influences outcome, and early, honest discussion of goals of care with the patient and family is appropriate, particularly when amputation or extensive perineal surgery is needed.`,
        },
        {
          title: `Patients with diabetes`,
          content: `Diabetes is the commonest comorbidity in NSTI. Neuropathy reduces pain, so pain out of proportion is less reliable; foot infections may track proximally along tendon sheaths and fascial compartments of the foot and leg. Hyperglycaemia and diabetic ketoacidosis must be treated alongside sepsis, with an insulin infusion and careful potassium monitoring. Peripheral arterial disease should be assessed, as revascularisation may be needed to heal wounds once sepsis is controlled.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence for NSTI management comes from high-income settings with ready access to CT, intensive care, blood products and plastic surgery. In many Nigerian and West African hospitals, some or all of these are limited. The principles do not change, and the most effective intervention, early and adequate surgical debridement, needs only a theatre, an anaesthetist and a surgeon who recognises the disease.`,
      subsections: [
        {
          title: `Adapting the principles`,
          content: `- **Diagnosis:** rely on careful, repeated clinical examination with skin marking, and on the finger test or exploration in theatre. Plain radiography and bedside ultrasound are usually available; CT should not be allowed to delay surgery.
- **Antibiotics:** choose from what the pharmacy reliably stocks. A practical empirical combination is ceftriaxone plus metronidazole plus clindamycin; alternatives include amoxicillin-clavulanate or ampicillin with gentamicin and metronidazole, with benzylpenicillin and clindamycin once group A streptococcus is suspected. Consider MRSA where local data suggest it. Adjust gentamicin for renal function. Microbiology from deep tissue should still be sent.
- **Resuscitation:** crystalloids are available everywhere; where vasopressors and intensive care beds are scarce, operate early, because source control is what makes the patient haemodynamically stable.
- **Blood:** mobilise family donors early and liaise with the blood bank before the operation.
- **Wound care:** improvised NPWT, regular dressings, and early split-skin grafting with skin harvested by hand knife or dermatome are effective and affordable.
- **Referral:** if the hospital cannot provide surgery, the patient should be resuscitated, given the first dose of antibiotics and transferred immediately with a clear referral note; a district surgeon who recognises the disease should perform a life-saving first debridement before transfer if transfer will be long.`,
        },
        {
          title: `Cost, delay and prevention`,
          content: `Out-of-pocket payment remains a major barrier in Nigeria, delaying surgery while families raise funds. Hospital policies that allow emergency surgery before full payment, and early involvement of social welfare services, save lives. Prevention focuses on:
- Community education about early presentation of painful, rapidly spreading swellings.
- Safe injection practice and discouraging intramuscular injections by untrained vendors.
- Discouraging incisions and the application of herbal substances to wounds and snake bites.
- Screening for and controlling diabetes and HIV, and careful foot care in diabetics.
- Aseptic technique in surgery, obstetric practice and circumcision, and good cord care for neonates.
- Prompt treatment of dental infection, perianal abscesses and urethral stricture.`,
        },
        {
          title: `Audit and teamwork`,
          content: `Because NSTI is uncommon, outcomes improve when a hospital agrees a written pathway: a defined list of red-flag signs for emergency staff, a policy that the on-call consultant is informed directly, an agreed empirical antibiotic regimen, a theatre priority category that places suspected NSTI with other immediate life-threatening emergencies, and joint care between general, plastic, urological and orthopaedic surgeons, anaesthetists, intensivists, microbiologists and physicians. Regular audit of time from arrival to first debridement is a simple measure of the quality of the service.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Necrotizing soft tissue infection (NSTI) is an umbrella term for necrotizing cellulitis, fasciitis and myositis; management is the same: resuscitation, antibiotics and early radical debridement.`,
    `Infection spreads along the superficial fascia and thromboses the perforating vessels, so the skin looks better than the tissue beneath and antibiotics alone cannot control it.`,
    `Pain out of proportion to the skin signs, tenderness and induration beyond the erythema, rapid progression and systemic toxicity are the early clues; bullae, anaesthesia, crepitus and necrosis are late.`,
    `Type I (polymicrobial) is the commonest and occurs mainly in diabetics and the elderly; type II (group A streptococcus) affects the healthy and causes toxic shock; type III includes Vibrio and clostridia; type IV is fungal.`,
    `The diagnosis is clinical and confirmed at operation; no laboratory test or image can safely exclude it.`,
    `A LRINEC score of 6 or more raises suspicion, but about one third of patients with NSTI score below 6, so a low score must never be used to rule it out.`,
    `CT is the most accurate imaging test; plain films show gas in fewer than half of patients; imaging must never delay surgery in a shocked patient or one with hard signs.`,
    `Empirical antibiotics cover Gram-positive, Gram-negative and anaerobic organisms and include clindamycin (or linezolid) to suppress toxin production; for confirmed group A streptococcus give penicillin plus clindamycin.`,
    `Delay to the first debridement and inadequate first debridement are the main modifiable determinants of death; all non-viable tissue must be excised until healthy, bleeding, adherent fascia is reached.`,
    `Planned re-look operations within 24 hours and repeatedly until no necrosis remains are standard.`,
    `In Fournier's gangrene the testes are almost always viable and should be preserved; consider urinary and faecal diversion according to the source and extent.`,
    `Survivors need early reconstruction (NPWT, skin grafts and flaps), rehabilitation and control of the underlying diabetes, HIV or other risk factor.`,
  ],

  examTips: [
    `When asked to distinguish cellulitis from necrotizing fasciitis, list pain out of proportion, induration beyond erythema, bullae, skin anaesthesia, crepitus, rapid spread despite antibiotics and systemic toxicity, then state that surgical exploration settles the doubt.`,
    `Know the six LRINEC variables and their cut-offs, the thresholds of 6 and 8, and the key criticism that its sensitivity in validation studies is too low to exclude the diagnosis.`,
    `In management questions, always state the sequence: senior help, resuscitation, blood cultures, antibiotics with an anti-toxin agent, immediate debridement, ICU, planned re-look within 24 hours.`,
    `Be able to explain the Eagle effect and why clindamycin is added: protein synthesis inhibition suppresses toxin production regardless of bacterial growth phase.`,
    `For Fournier's gangrene, examiners expect: the fascial continuities (Colles, dartos, Scarpa), the source (anorectal, urological, skin), preservation of the testes, indications for suprapubic catheter and colostomy, and the FGSI.`,
    `In fellowship vivas, discuss the evidence honestly: IVIG (INSTINCT showed no functional benefit), hyperbaric oxygen (no randomised data) and the observational evidence linking delay to death.`,
    `Mention the local context: late presentation, diabetes, HIV, unsterile injections, traditional wound treatments and cost barriers, and how you would adapt antibiotics and wound care to available resources.`,
  ],

  clinicalPearls: [
    `Mark the edges of the erythema and of the tenderness with a skin pen and re-examine within 1–2 hours; visible progression in that time is an indication to explore.`,
    `A patient who looks far sicker than the wound would explain has NSTI until proven otherwise; vomiting and diarrhoea with a painful limb may be streptococcal toxic shock, not gastroenteritis.`,
    `Grey, dull, non-bleeding fascia that strips easily with a finger, with thin dishwater fluid and no pus, is the operative signature of necrotizing fasciitis.`,
    `Skin anaesthesia over a painful swelling means the cutaneous nerves in the fascia are dead; it is a late but very specific sign.`,
    `The testes have their own blood supply from the aorta and are almost never necrotic in Fournier's gangrene; a gangrenous testis points to a retroperitoneal or intra-abdominal source.`,
    `Clostridium septicum gas gangrene without trauma is a marker of colorectal cancer or neutropenia; arrange colonoscopy once the patient recovers.`,
    `If the patient does not improve within 24 hours of debridement, assume residual necrotic tissue or a missed source and go back to theatre rather than changing the antibiotics.`,
    `Diabetic neuropathy blunts pain; in diabetics rely more on induration, rapid spread, crepitus, hyperglycaemia and systemic toxicity.`,
  ],

  commonMistakes: [
    `Diagnosing simple cellulitis, prescribing oral antibiotics and discharging a patient whose pain is out of proportion to the skin signs.`,
    `Waiting for hard signs (crepitus, necrosis, gas on X-ray) or for CT before operating on a patient who is septic or deteriorating.`,
    `Using a low LRINEC score to exclude necrotizing fasciitis when the clinical picture is suggestive.`,
    `Performing a limited incision and drainage as for an abscess instead of radical debridement to healthy, bleeding fascia.`,
    `Failing to plan a re-look operation within 24 hours, or changing antibiotics instead of re-exploring a deteriorating patient.`,
    `Removing viable testes in Fournier's gangrene, or neglecting the urethral or anorectal source.`,
    `Giving penicillin alone for streptococcal NSTI without clindamycin, or omitting anaerobic cover in perineal and truncal disease.`,
    `Neglecting glycaemic control, nutrition and early involvement of the plastic surgeon and physiotherapist.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10–e52.`,
    `Sartelli M, Guirao X, Hardcastle TC, et al. 2018 WSES/SIS-E consensus conference: recommendations for the management of skin and soft-tissue infections. World J Emerg Surg. 2018;13:58.`,
    `Stevens DL, Bryant AE. Necrotizing soft-tissue infections. N Engl J Med. 2017;377(23):2253–2265.`,
    `Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535–1541.`,
    `Fernando SM, Tran A, Cheng W, et al. Necrotizing soft tissue infection: diagnostic accuracy of physical examination, imaging, and LRINEC score: a systematic review and meta-analysis. Ann Surg. 2019;269(1):58–65.`,
    `Wang YS, Wong CH, Tay YK. Staging of necrotizing fasciitis based on the evolving cutaneous features. Int J Dermatol. 2007;46(10):1036–1041.`,
    `Laor E, Palmer LS, Tolia BM, Reid RE, Winter HI. Outcome prediction in patients with Fournier's gangrene. J Urol. 1995;154(1):89–92.`,
    `Madsen MB, Hjortrup PB, Hansen MB, et al. Immunoglobulin G for patients with necrotising soft tissue infection (INSTINCT): a randomised, blinded, placebo-controlled trial. Intensive Care Med. 2017;43(11):1585–1593.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063–e1143.`,
    `Wilson B. Necrotizing fasciitis. Am Surg. 1952;18(4):416–431.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old trader presents with a swollen, red left leg two days after a small abrasion. The erythema covers 8 cm of the shin, but she has severe pain and marked tenderness extending to the knee, well beyond the erythema. Pulse is 118/min and temperature 38.9 °C. She has received oral amoxicillin for one day. Which feature most strongly suggests necrotizing fasciitis rather than cellulitis?`,
      options: [
        `Fever above 38.5 °C`,
        `Pain and tenderness extending beyond the visible erythema`,
        `Erythema of the shin after a skin abrasion`,
        `Failure to improve after 24 hours of oral amoxicillin`,
        `Swelling of the affected leg`,
      ],
      correctAnswer: 1,
      explanation: `Tenderness and pain extending beyond the erythema reflect infection spreading along the superficial fascia beneath apparently normal skin, and is one of the most useful early discriminators of NSTI. Fever and swelling occur in both cellulitis and NSTI. An abrasion is a common portal for either. Lack of improvement after only 24 hours of oral antibiotics is non-specific, because cellulitis often takes 24–48 hours to respond, although progression despite antibiotics is concerning. The disproportionate, extended tenderness is the best single clue here.`,
    },
    {
      id: 'q2',
      question: `A 62-year-old man with poorly controlled diabetes presents with perineal and scrotal pain for three days. The scrotum is swollen with dusky patches and crepitus, and he has a foul-smelling perianal discharge. Which group of organisms is most likely to be isolated from deep tissue at operation?`,
      options: [
        `Group A streptococcus alone`,
        `Vibrio vulnificus`,
        `Mucorales species`,
        `A mixture of aerobic Gram-negative bacilli, streptococci and anaerobes`,
        `Methicillin-resistant Staphylococcus aureus alone`,
      ],
      correctAnswer: 3,
      explanation: `This is Fournier's gangrene in a diabetic with an anorectal source: classic type I (polymicrobial) necrotizing fasciitis with Enterobacterales, non-group A streptococci, staphylococci and anaerobes such as Bacteroides. Synergy between aerobes and anaerobes produces gas and crepitus. Group A streptococcus causes monomicrobial type II disease, usually in limbs and without gas. Vibrio requires water exposure and usually cirrhosis. Mucorales cause fungal type IV disease in the severely immunosuppressed. MRSA alone is an uncommon cause of perineal NSTI.`,
    },
    {
      id: 'q3',
      question: `A 25-year-old previously healthy man develops severe pain in his right thigh after a football injury with no skin break. Within 18 hours he is hypotensive with vomiting, diarrhoea, a creatinine of 230 µmol/L and a platelet count of 70 ×10⁹/L. The thigh is tense and tender with little erythema. What is the most likely underlying mechanism of his systemic illness?`,
      options: [
        `Superantigen activation of large numbers of T cells by streptococcal pyrogenic exotoxins`,
        `Phospholipase C (alpha toxin) causing haemolysis and cell membrane lysis`,
        `Endotoxin release from Gram-negative bacilli`,
        `Hypovolaemia from gastroenteritis`,
        `Rhabdomyolysis from the sports injury alone`,
      ],
      correctAnswer: 0,
      explanation: `Haematogenous group A streptococcal infection seeding a site of blunt muscle injury in a healthy young man, with shock, renal impairment and thrombocytopenia, is streptococcal toxic shock syndrome. Pyrogenic exotoxins act as superantigens, activating many T cells and producing a cytokine storm. Alpha toxin is the clostridial mechanism and usually follows a contaminated wound. Endotoxin is a Gram-negative mechanism, more typical of type I disease. Vomiting and diarrhoea are features of toxic shock, not a separate gastroenteritis, and simple rhabdomyolysis would not explain the fever and coagulopathy.`,
    },
    {
      id: 'q4',
      question: `A 45-year-old woman has a painful, swollen forearm after an intramuscular injection given by a vendor. Her LRINEC score is 4. The surgical registrar notes induration beyond the erythema and a serous bulla, and the swelling has extended 5 cm since a mark was drawn two hours ago. She is tachycardic but normotensive. What is the most appropriate next step?`,
      options: [
        `Discharge on oral flucloxacillin with review in 48 hours, as the LRINEC score is low`,
        `Admit for intravenous antibiotics and repeat the LRINEC score in 24 hours`,
        `Request MRI of the forearm before deciding on surgery`,
        `Aspirate the bulla and await the culture result`,
        `Start intravenous antibiotics and take her to theatre for surgical exploration`,
      ],
      correctAnswer: 4,
      explanation: `Induration beyond erythema, a bulla and documented spread over two hours are strong clinical signs of NSTI, and they override a low LRINEC score, which misses about one third of cases. She needs resuscitation, broad-spectrum antibiotics and urgent exploration. Discharge or observation with repeat scoring wastes critical hours. MRI is slow, often unavailable and over-calls fascial oedema; it should not delay surgery when clinical suspicion is high. Bulla aspiration can be sent for Gram stain, but waiting for culture delays definitive treatment.`,
    },
    {
      id: 'q5',
      question: `Five patients with soft tissue infection have the results below; every value not listed is within the zero-point range. Which combination gives the highest LRINEC score?`,
      options: [
        `CRP 120 mg/L, white cell count 27 ×10⁹/L, haemoglobin 10 g/dL, sodium 138 mmol/L`,
        `CRP 140 mg/L, white cell count 18 ×10⁹/L, sodium 130 mmol/L, glucose 12 mmol/L`,
        `CRP 160 mg/L, white cell count 16 ×10⁹/L, sodium 132 mmol/L, creatinine 150 µmol/L`,
        `CRP 100 mg/L, white cell count 30 ×10⁹/L, creatinine 160 µmol/L, glucose 14 mmol/L`,
        `CRP 155 mg/L, white cell count 12 ×10⁹/L, haemoglobin 14 g/dL, glucose 8 mmol/L`,
      ],
      correctAnswer: 2,
      explanation: `Option C scores 4 (CRP of 150 or more) plus 1 (white cell count 15–25) plus 2 (sodium under 135) plus 2 (creatinine over 141), giving 9 before haemoglobin and glucose. Option A gives 0+2+2+0 = 4; option B gives 0+1+2+1 = 4; option D gives 0+2+2+1 = 5; option E gives 4+0+0+0 = 4. The CRP threshold carries the greatest single weight, but combined renal and sodium derangements matter too. Remember that even a high score supports, rather than replaces, clinical judgement.`,
    },
    {
      id: 'q6',
      question: `A 50-year-old man is taken to theatre for suspected necrotizing fasciitis of the thigh. Which operative finding confirms the diagnosis?`,
      options: [
        `Grey, non-bleeding fascia that separates easily from the overlying fat on finger dissection, with thin turbid fluid`,
        `Thick yellow pus in a well-defined cavity within the subcutaneous fat`,
        `Red, contractile muscle that bleeds when cut`,
        `Oedematous subcutaneous fat with brisk bleeding from cut edges`,
        `A collection of pus deep to the deep fascia within the quadriceps muscle`,
      ],
      correctAnswer: 0,
      explanation: `Necrotic fascia is grey, dull and non-bleeding, and the plane between fat and fascia opens easily with a finger because the tissue has lost its integrity; thin dishwater fluid rather than frank pus is typical. A well-defined pus cavity indicates an abscess. Red, contractile, bleeding muscle is healthy. Oedematous but bleeding fat suggests cellulitis. An intramuscular pus collection in the quadriceps is pyomyositis, common in the tropics, which needs drainage but is a different condition.`,
    },
    {
      id: 'q7',
      question: `A patient with confirmed group A streptococcal necrotizing fasciitis has been debrided. The microbiologist recommends benzylpenicillin plus clindamycin. What is the main reason for including clindamycin?`,
      options: [
        `To cover anaerobes that penicillin does not reach`,
        `To provide synergistic killing of penicillin-resistant streptococci`,
        `To suppress bacterial toxin production, which is independent of the growth phase`,
        `To improve penetration into necrotic tissue`,
        `To cover methicillin-resistant Staphylococcus aureus`,
      ],
      correctAnswer: 2,
      explanation: `Clindamycin inhibits bacterial protein synthesis and so reduces production of streptococcal exotoxins and M protein; its effect does not depend on the bacteria dividing. Penicillin acts on dividing bacteria and is less effective when a large inoculum is in the stationary phase (the Eagle effect). Group A streptococcus remains uniformly penicillin-sensitive, so resistance is not the reason. Clindamycin has anaerobic and some MRSA activity, but these are not why it is recommended in confirmed streptococcal disease. No antibiotic penetrates thrombosed, necrotic tissue well.`,
    },
    {
      id: 'q8',
      question: `A 55-year-old man with diabetes is admitted at 22:00 with necrotizing fasciitis of the lower leg, blood pressure 85/50 mmHg after two litres of crystalloid and lactate 5 mmol/L. CT is not available until the morning. The theatre is free but the anaesthetist is concerned about his instability. What is the best course of action?`,
      options: [
        `Continue antibiotics and fluids overnight and operate after CT in the morning`,
        `Perform bedside incision and drainage under local anaesthesia on the ward`,
        `Transfer him to another hospital with CT before any surgery`,
        `Delay surgery until his blood pressure normalises on vasopressors for 12 hours`,
        `Start vasopressors, continue resuscitation and proceed to debridement tonight`,
      ],
      correctAnswer: 4,
      explanation: `Persistent septic shock is driven by necrotic infected tissue, and only debridement controls the source. Resuscitation, vasopressors and antibiotics should continue during transfer to theatre, but delay for imaging or haemodynamic stabilisation increases mortality and shock may not improve until the source is removed. CT is unnecessary when the clinical diagnosis is clear and the patient is shocked. A bedside incision cannot achieve adequate debridement. Transfer to another hospital purely for CT is dangerous and delays source control.`,
    },
    {
      id: 'q9',
      question: `A 70-year-old man has Fournier's gangrene arising from a urethral stricture with periurethral abscess. At operation, the scrotal skin and dartos are necrotic and the necrosis extends along the penile shaft. Both testes look pink and healthy. What is the most appropriate management of the testes and the urinary tract?`,
      options: [
        `Bilateral orchidectomy and urethral catheterisation`,
        `Preserve the testes and place a suprapubic catheter`,
        `Preserve the testes and pass a urethral catheter through the stricture`,
        `Unilateral orchidectomy of the more exposed testis and suprapubic catheter`,
        `Preserve the testes and perform an immediate urethroplasty`,
      ],
      correctAnswer: 1,
      explanation: `The testes have their own blood supply from the testicular arteries and are almost always viable; they should be preserved, covered with moist dressings or placed in thigh pouches. With a urethral stricture and periurethral sepsis, urethral catheterisation is difficult and may worsen the injury, so a suprapubic catheter is preferred. Orchidectomy removes healthy organs needlessly. Immediate urethroplasty in an infected, septic field is inappropriate; definitive stricture repair is deferred until the patient has recovered and the wound has healed.`,
    },
    {
      id: 'q10',
      question: `Twenty-four hours after a wide debridement of abdominal wall necrotizing fasciitis, a patient remains on increasing noradrenaline and his lactate is rising. Blood cultures are pending. What is the most appropriate next step?`,
      options: [
        `Change piperacillin-tazobactam to meropenem`,
        `Add intravenous immunoglobulin`,
        `Arrange hyperbaric oxygen therapy`,
        `Return to theatre for re-exploration and further debridement, and look for an intra-abdominal source`,
        `Increase fluid resuscitation and review in a further 24 hours`,
      ],
      correctAnswer: 3,
      explanation: `Failure to improve after debridement indicates residual necrotic tissue or an unrecognised source, such as an anastomotic leak or bowel perforation underlying abdominal wall NSTI. A planned re-look within 24 hours is standard, and deterioration demands it urgently. Changing antibiotics does not address source control. IVIG has no proven benefit in unselected NSTI and is not a substitute for surgery. Hyperbaric oxygen lacks randomised evidence and must never delay debridement. Waiting another 24 hours risks progression to irreversible multi-organ failure.`,
    },
    {
      id: 'q11',
      question: `A 48-year-old fisherman with alcoholic cirrhosis develops haemorrhagic bullae and septic shock within 12 hours of cutting his hand while handling fish in brackish water. In addition to urgent debridement, which antibiotic combination is most appropriate?`,
      options: [
        `Benzylpenicillin and clindamycin`,
        `Vancomycin and gentamicin`,
        `Doxycycline and ceftriaxone`,
        `Flucloxacillin and metronidazole`,
        `Liposomal amphotericin B and clindamycin`,
      ],
      correctAnswer: 2,
      explanation: `A wound exposed to brackish or sea water in a patient with cirrhosis, with haemorrhagic bullae and rapid shock, suggests Vibrio vulnificus (type III) infection. The IDSA recommends doxycycline with a third-generation cephalosporin such as ceftriaxone or cefotaxime, alongside early debridement. Penicillin and clindamycin target group A streptococcus and clostridia. Vancomycin and gentamicin do not provide reliable Vibrio cover. Flucloxacillin and metronidazole cover staphylococci and anaerobes only. Amphotericin is for fungal infection, which does not progress this fast.`,
    },
    {
      id: 'q12',
      question: `Regarding the LRINEC score, which statement is most accurate?`,
      options: [
        `A score below 6 does not exclude necrotizing fasciitis because its sensitivity in validation studies is only about two thirds`,
        `A score of 6 or more is diagnostic of necrotizing fasciitis and justifies amputation`,
        `It is most accurate in patients with diabetes and chronic kidney disease`,
        `It includes the presence of gas on plain radiography`,
        `It was derived from a large prospective multicentre randomised trial`,
      ],
      correctAnswer: 0,
      explanation: `The Fernando 2019 meta-analysis found a pooled sensitivity of about 68% for a LRINEC of 6 or more, so roughly one in three patients with NSTI scores below the threshold; a low score cannot exclude the disease. A high score raises suspicion but is not diagnostic and never justifies amputation by itself. Diabetes and renal disease add points unrelated to NSTI, reducing accuracy. The score uses six blood tests only, with no imaging. It was derived retrospectively in a single Singapore centre, not from a randomised trial.`,
    },
    {
      id: 'q13',
      question: `A 35-year-old woman develops severe pain, dusky skin and grey watery discharge from her Pfannenstiel wound on the third day after caesarean section. She is febrile and tachycardic. Ultrasound shows fluid along the rectus sheath. What is the most appropriate management?`,
      options: [
        `Open a small part of the wound, pack it and continue oral antibiotics`,
        `Start intravenous co-amoxiclav and review the wound in 48 hours`,
        `Arrange MRI of the abdominal wall before any surgical decision`,
        `Treat as wound haematoma and observe`,
        `Resuscitate, give broad-spectrum antibiotics with clindamycin, and perform urgent wide debridement with exploration for uterine involvement`,
      ],
      correctAnswer: 4,
      explanation: `Severe pain, dusky skin, dishwater discharge and systemic toxicity after caesarean section indicate post-operative NSTI, possibly streptococcal or clostridial, which can progress rapidly to toxic shock. Management is resuscitation, broad-spectrum antibiotics with an anti-toxin agent, and urgent radical debridement, with assessment of the uterus because infection may involve it. Opening a small portion of the wound is inadequate. Observation on antibiotics or waiting for MRI delays source control. A haematoma does not produce dishwater fluid with systemic sepsis.`,
    },
    {
      id: 'q14',
      question: `A 4-year-old girl has had chickenpox for five days. Her fever, which had settled, returns, and she becomes irritable and refuses to bear weight on her left leg. The thigh is swollen, warm and very tender, with a faint area of erythema. What is the most important diagnosis to exclude?`,
      options: [
        `Transient synovitis of the hip`,
        `Group A streptococcal necrotizing fasciitis complicating varicella`,
        `Varicella-zoster encephalitis`,
        `Deep vein thrombosis`,
        `Simple secondary impetigo of a varicella lesion`,
      ],
      correctAnswer: 1,
      explanation: `Varicella is the classic precipitant of invasive group A streptococcal infection, including necrotizing fasciitis, in children. Recurrence of fever after initial settling, a painful swollen limb with little erythema and irritability should prompt urgent surgical assessment. Transient synovitis does not cause fever of this pattern or thigh swelling. Encephalitis presents with neurological signs. DVT is rare in young children. Impetigo is superficial and does not cause deep swelling, refusal to bear weight or systemic toxicity.`,
    },
    {
      id: 'q15',
      question: `A 58-year-old man presents with a swollen, tense lower leg two days after a crush injury. At exploration for suspected necrotizing fasciitis, the subcutaneous fascia is grey and necrotic, and the anterior compartment muscle is pale, does not bleed when cut and does not contract on stimulation. Which action is most appropriate for the muscle?`,
      options: [
        `Leave the muscle, as necrotizing fasciitis spares muscle`,
        `Cover the muscle with a split-thickness skin graft at the same operation`,
        `Close the deep fascia over the muscle to protect it`,
        `Excise the non-viable muscle, decompress the other compartments and plan a re-look`,
        `Start hyperbaric oxygen and reassess the muscle in 48 hours`,
      ],
      correctAnswer: 3,
      explanation: `Pale, non-bleeding, non-contractile muscle is dead (failing the colour, consistency, contractility and capillary bleeding assessment) and must be excised; myonecrosis or compartment syndrome complicates the picture. Other compartments should be decompressed if tense, and a re-look is mandatory. Muscle is usually spared in pure fasciitis, but that does not justify leaving dead muscle. Grafting onto an infected, necrotic bed fails. Closing fascia increases compartment pressure. Hyperbaric oxygen must not replace or delay excision.`,
    },
    {
      id: 'q16',
      question: `A 65-year-old woman presents with spontaneous gas gangrene of the thigh without any history of trauma or surgery. Tissue cultures grow Clostridium septicum. After she recovers from debridement, which investigation is most important?`,
      options: [
        `Echocardiography`,
        `Colonoscopy`,
        `Bone marrow aspiration`,
        `HIV viral load`,
        `Mammography`,
      ],
      correctAnswer: 1,
      explanation: `Spontaneous (non-traumatic) Clostridium septicum infection is strongly associated with colorectal malignancy, the organism entering the bloodstream through the mucosa of the tumour; colonoscopy is therefore essential. Neutropenia and haematological malignancy are also associated, but a full blood count would usually reveal these before bone marrow examination. Echocardiography is relevant to endocarditis, not this organism. HIV testing is appropriate in all NSTI with consent but is not the specific association here. Mammography is unrelated.`,
    },
    {
      id: 'q17',
      question: `A 40-year-old man presents with neck swelling five days after a painful lower molar. He has trismus, crepitus over the submandibular region, and chest pain. Oxygen saturation is 94% on air with soft stridor. What is the first priority?`,
      options: [
        `Contrast CT of the neck and chest to define the extent`,
        `Intravenous dexamethasone and observation`,
        `Dental extraction under local anaesthesia`,
        `Bedside incision and drainage of the submandibular swelling`,
        `Secure the airway, planned jointly by anaesthesia and the surgeon, by awake fibreoptic intubation or tracheostomy`,
      ],
      correctAnswer: 4,
      explanation: `Cervical necrotizing fasciitis from an odontogenic source with stridor and trismus threatens the airway, which must be secured first, usually by awake fibreoptic intubation or tracheostomy under local anaesthesia. Only then should CT (to define mediastinal spread, suggested by chest pain) and wide surgical drainage follow. Sending a patient with stridor to the CT scanner risks airway loss. Steroids and observation delay definitive care. Dental extraction and bedside drainage are inadequate and unsafe before the airway is controlled.`,
    },
    {
      id: 'q18',
      question: `Which anatomical arrangement explains why urine extravasated from a ruptured bulbar urethra, and Fournier's gangrene, can spread to the anterior abdominal wall but not down the thighs?`,
      options: [
        `Colles' fascia is continuous with Scarpa's fascia and attached laterally to the ischiopubic rami and posteriorly to the perineal body, while Scarpa's fascia fuses with the fascia lata below the inguinal ligament`,
        `Buck's fascia is continuous with the fascia lata of the thigh`,
        `The dartos muscle is attached to the inguinal ligament along its whole length`,
        `The deep perineal pouch opens into the ischioanal fossae`,
        `The external spermatic fascia is continuous with Camper's fascia`,
      ],
      correctAnswer: 0,
      explanation: `Colles' fascia of the perineum continues as the dartos of the scrotum and Scarpa's fascia of the abdominal wall. It is attached to the ischiopubic rami and the posterior border of the perineal membrane at the perineal body, and Scarpa's fascia fuses with the fascia lata just below the inguinal ligament. This confines spread to the perineum, scrotum, penis and abdominal wall. Buck's fascia is a deep penile layer limiting spread to the penis. The other options are anatomically incorrect.`,
    },
    {
      id: 'q19',
      question: `A plastic surgery registrar reviews a patient five days after the last of three debridements for necrotizing fasciitis of the thigh. The wound is 20 × 15 cm with healthy granulation tissue over muscle, and the patient is stable and eating. What is the most appropriate method of closure?`,
      options: [
        `Free latissimus dorsi flap`,
        `Primary closure under tension`,
        `Split-thickness skin grafting, after a period of NPWT if needed`,
        `Full-thickness skin graft from the groin`,
        `Healing by secondary intention over several months`,
      ],
      correctAnswer: 2,
      explanation: `A large, clean, well-granulating wound over muscle without exposed bone, tendon or vessels is best covered by split-thickness skin grafting, which can be meshed for large areas; NPWT can prepare the bed and secure the graft. Free flaps are reserved for exposed vital structures. Primary closure under tension of a large defect fails and risks necrosis. Full-thickness grafts are limited by donor size and take less reliably on granulation tissue. Healing by secondary intention would be slow and leave contractures.`,
    },
    {
      id: 'q20',
      question: `A fellowship candidate is asked about intravenous immunoglobulin (IVIG) in necrotizing soft tissue infection. Which statement best reflects the current evidence?`,
      options: [
        `IVIG halves mortality in all NSTI and is recommended by all guidelines`,
        `IVIG is the first-line treatment and can be used instead of surgery in streptococcal disease`,
        `IVIG is contraindicated in streptococcal toxic shock syndrome`,
        `The INSTINCT trial showed no improvement in physical function with IVIG in unselected NSTI, and guidelines differ on its use in streptococcal toxic shock`,
        `IVIG is only useful in Gram-negative necrotizing fasciitis`,
      ],
      correctAnswer: 3,
      explanation: `IVIG neutralises streptococcal superantigens, and observational studies suggest benefit in streptococcal toxic shock. However, the INSTINCT randomised trial (2017) of IVIG in unselected NSTI showed no improvement in physical function and no clear mortality benefit, so guidelines differ, some suggesting it may be considered for streptococcal toxic shock. It is never a substitute for debridement. It is not contraindicated in streptococcal disease. Its mechanism is directed against Gram-positive superantigens, not Gram-negative infection.`,
    },
    {
      id: 'q21',
      question: `A 52-year-old woman with HIV and a CD4 count of 80 cells/µL has a slowly spreading black necrotic wound on her leg after a farm injury. Despite two debridements and broad-spectrum antibiotics including clindamycin, the necrosis continues to spread. Histology shows broad, ribbon-like aseptate hyphae invading vessels. What is the most appropriate change in management?`,
      options: [
        `Add vancomycin`,
        `Switch to meropenem and linezolid`,
        `Add oral fluconazole`,
        `Start intravenous immunoglobulin`,
        `Start liposomal amphotericin B and continue radical debridement`,
      ],
      correctAnswer: 4,
      explanation: `Broad, ribbon-like aseptate hyphae with angioinvasion indicate mucormycosis (type IV fungal NSTI), seen in severe immunosuppression and contaminated traumatic wounds. Treatment is radical debridement plus liposomal amphotericin B and correction of the immune defect. Antibacterial changes such as vancomycin, meropenem or linezolid do not treat fungal infection. Fluconazole has no activity against Mucorales. IVIG targets streptococcal superantigens and has no role in fungal infection.`,
    },
    {
      id: 'q22',
      question: `A district hospital in a rural area receives a 45-year-old man with clinically obvious necrotizing fasciitis of the leg and early shock. There is a theatre and an anaesthetist, but no CT, no ICU and no vancomycin. The nearest teaching hospital is six hours away by road. What is the best plan?`,
      options: [
        `Transfer immediately without antibiotics so cultures can be taken at the teaching hospital`,
        `Give oral ciprofloxacin and arrange outpatient review at the teaching hospital`,
        `Resuscitate, give available intravenous antibiotics such as ceftriaxone, metronidazole and clindamycin, perform a first radical debridement, then refer`,
        `Wait for the patient to stabilise on fluids before deciding whether surgery is needed`,
        `Perform an above-knee amputation in all cases to avoid the need for re-look operations`,
      ],
      correctAnswer: 2,
      explanation: `The most effective life-saving intervention, early debridement, is possible with a theatre, an anaesthetist and a surgeon. When transfer is long, a first radical debridement after resuscitation and available broad-spectrum antibiotics with clindamycin offers the best chance of survival, followed by referral for re-look and critical care. Withholding antibiotics for cultures is wrong. Oral outpatient therapy is grossly inadequate. Waiting for stabilisation delays source control. Routine amputation is unnecessary; amputation is reserved for unsalvageable limbs.`,
    },
    {
      id: 'q23',
      question: `A 60-year-old woman with type 2 diabetes and peripheral neuropathy presents with a swollen foot and leg. She reports little pain. There is crepitus over the dorsum of the foot, a blood glucose of 24 mmol/L and a pulse of 120/min. Which statement best guides your assessment?`,
      options: [
        `The absence of pain does not exclude necrotizing infection, because neuropathy masks it; crepitus and systemic toxicity indicate urgent exploration`,
        `Lack of pain makes necrotizing fasciitis unlikely; treat as cellulitis`,
        `Crepitus is diagnostic of clostridial myonecrosis and requires immediate amputation without exploration`,
        `Hyperglycaemia should be corrected fully before any surgery is considered`,
        `Plain radiographs showing no gas would exclude the diagnosis`,
      ],
      correctAnswer: 0,
      explanation: `Diabetic neuropathy blunts the pain that characterises early NSTI, so pain is an unreliable sign in diabetics. Crepitus with tachycardia and hyperglycaemia indicates gas-forming, likely polymicrobial NSTI requiring urgent exploration and debridement. Crepitus in a diabetic foot is usually type I infection, not necessarily clostridial, and the extent of surgery is decided at exploration. Hyperglycaemia is corrected alongside, not before, surgery because sepsis drives it. Plain films miss gas in more than half of cases.`,
    },
    {
      id: 'q24',
      question: `In a patient with Fournier's gangrene, which finding is the strongest indication for a defunctioning colostomy?`,
      options: [
        `Involvement of the scrotal skin only`,
        `A urethral stricture as the source`,
        `Diabetes mellitus`,
        `Necrosis involving the anal sphincter with a large perianal wound that will be continuously soiled`,
        `Testicular exposure after debridement`,
      ],
      correctAnswer: 3,
      explanation: `Faecal diversion is considered when the anal sphincter is involved, when an extensive perianal wound will be soiled by faeces, or when the source is rectal (perforation or cancer). It protects the wound during healing and grafting. Isolated scrotal disease does not need a colostomy. A urethral source needs urinary diversion (suprapubic catheter), not faecal diversion. Diabetes alone is not an indication. Exposed testes are managed by dressings, thigh pouches or later cover with skin grafts or flaps.`,
    },
    {
      id: 'q25',
      question: `An audit at a teaching hospital finds that the median time from arrival to first debridement for necrotizing fasciitis is 30 hours. Which single change to the care pathway is most likely to reduce mortality?`,
      options: [
        `Routine MRI for all suspected cases before surgery`,
        `A pathway with red-flag signs that triggers direct consultant review and immediate theatre priority for suspected cases`,
        `Adding hyperbaric oxygen therapy for all patients`,
        `Mandatory LRINEC score of 8 or more before booking theatre`,
        `Routine IVIG for all cases`,
      ],
      correctAnswer: 1,
      explanation: `Delay to first debridement is the most important modifiable determinant of mortality, so a pathway that speeds recognition, senior review and access to theatre addresses the main problem. Routine MRI adds delay and over-calls oedema. Hyperbaric oxygen and IVIG lack strong evidence and do not address delay. Requiring a LRINEC of 8 or more would miss many patients, since the score's sensitivity is limited, and would further delay surgery in those who need it most.`,
    },
  ],
};

export default article;
