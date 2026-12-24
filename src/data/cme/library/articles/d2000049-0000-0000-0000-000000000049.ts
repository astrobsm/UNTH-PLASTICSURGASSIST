import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Haematuria and Urinary Tract Trauma: Evaluation and Management`,

  overview: `Haematuria, blood in the urine, is one of the commonest reasons a patient is referred to a surgeon, and one of the most important. It may be the first and only sign of a bladder or kidney cancer that is still curable, of a stone that is silently destroying a kidney, of schistosomiasis that will scar the bladder and ureters over the next twenty years, or of a lacerated kidney, ruptured bladder or torn urethra in a patient brought in after a road traffic crash. The same symptom therefore sits at the meeting point of two quite different kinds of surgical practice: the unhurried, systematic outpatient evaluation of a patient who noticed red urine, and the urgent, protocol-driven assessment of an injured patient in the emergency room.

This lecture deals with both. The first half covers haematuria as a symptom: what counts as haematuria, how to tell true haematuria from red urine that contains no blood, how to separate glomerular (medical) from non-glomerular (surgical) bleeding, which patients need full investigation and with what tests, and how to manage the patient who is actively bleeding or in clot retention. The second half covers trauma to the urinary tract: kidney, ureter, bladder and urethra, with a short note on the external genitalia. For each organ we cover mechanism, presentation, the imaging that answers the clinical question, the grading systems in current use, and the management that modern evidence supports, which is far more conservative than the practice of a generation ago.

Three principles run through the whole lecture:

- **Visible haematuria in an adult is a cancer symptom until proven otherwise.** Being on warfarin, aspirin or a direct oral anticoagulant, having a urinary infection or having passed a stone does not remove the duty to examine the whole urinary tract.
- **In trauma, the amount of blood in the urine does not tell you how badly the tract is injured.** A shattered kidney may produce torrential haematuria, but a renal artery thrombosis or a pelviureteric junction avulsion may produce none at all. The decision to image depends on the mechanism, the haemodynamic state and the pattern of injury, not only on the urine.
- **Do no further harm.** Blind, forceful catheterisation of a patient with blood at the urethral meatus, ill-judged exploration of a stable kidney and missed iatrogenic ureteric injury at hysterectomy or caesarean section are among the commonest causes of avoidable lifelong disability in urology.

In Nigeria and West Africa the subject has particular features. Schistosoma haematobium is endemic in many communities and is a leading cause of haematuria in school-age children and young adults. Sickle cell disease and trait produce papillary necrosis and haematuria. Road traffic crashes, falls from height and interpersonal violence, including gunshot wounds, are common causes of renal, bladder and urethral injury, and obstetric and gynaecological surgery is a major source of iatrogenic ureteric and bladder injury. CT urography, cystoscopy and interventional radiology may be scarce or expensive, so the clinician must know how to obtain the most information from history, examination, urine microscopy, ultrasound, a plain film and a carefully performed retrograde urethrogram or cystogram.`,

  learningObjectives: [
    `Define visible and non-visible haematuria, distinguish true haematuria from pseudohaematuria and dipstick false positives, and interpret urine microscopy findings that separate glomerular from non-glomerular bleeding`,
    `List the urological, nephrological and systemic causes of haematuria, including those that are particularly important in Nigeria such as schistosomiasis and sickle cell disease`,
    `Apply a risk-based investigation pathway for visible and non-visible haematuria, choosing appropriately between ultrasound, CT urography, cystoscopy and urine cytology`,
    `Manage acute heavy haematuria and clot retention, including bladder washout, continuous irrigation and the escalation ladder for intractable haemorrhagic cystitis`,
    `Identify the indications for imaging after blunt and penetrating trauma to the urinary tract and grade renal injuries using the AAST organ injury scale`,
    `Outline the non-operative and operative management of renal trauma, including the indications for angioembolisation and renal exploration`,
    `Recognise and manage iatrogenic and external ureteric injury, matching the method of repair to the level and length of the defect`,
    `Diagnose and manage extraperitoneal and intraperitoneal bladder rupture and anterior and posterior urethral injuries, avoiding the complications of blind catheterisation`,
    `Adapt the evaluation of haematuria and urological trauma to children, the elderly, pregnant women and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `**Haematuria** means the presence of red blood cells in the urine. It is described by how it is detected, by when in the stream it appears, and by whether it is accompanied by symptoms.

**Visible haematuria** (macroscopic or gross haematuria) is blood that the patient or clinician can see. As little as about 1 mL of blood in a litre of urine can turn it pink or red, so the visible colour says little about the volume of blood lost. **Non-visible haematuria** (microscopic haematuria, microhaematuria) is detected only by dipstick or microscopy. The definition most widely used, including in the AUA/SUFU microhematuria guideline, is **3 or more red blood cells per high-power field** on microscopy of a properly collected, centrifuged midstream specimen. Guidelines differ on how it is confirmed. The AUA/SUFU guideline treats a positive dipstick alone as a screening finding that must be confirmed by microscopy before a patient is labelled as having microhaematuria and committed to invasive investigation. UK guidance (BAUS and NICE) accepts a dipstick reading of 1+ or more as significant and does not require routine microscopy, while regarding a trace reading as negative. Microscopy remains valuable wherever it is available, because it also shows red cell morphology, casts and Schistosoma ova.

Non-visible haematuria is further described as **symptomatic** (accompanied by lower urinary tract symptoms such as dysuria, frequency, urgency or hesitancy) or **asymptomatic**. Some guidelines also use the term **persistent**, meaning two of three dipstick tests positive, taken some weeks apart, after a urinary tract infection has been excluded or treated.`,
      subsections: [
        {
          title: `Pseudohaematuria: red urine without red cells`,
          content: `Not all red or dark urine contains blood. The first question is whether there are red cells on microscopy. Red or brown urine with a negative dipstick for blood suggests a pigment:

- **Foods**: beetroot (beeturia), blackberries, and some food dyes
- **Drugs**: rifampicin (orange-red), phenazopyridine, nitrofurantoin (brown), metronidazole (dark), senna, phenolphthalein, doxorubicin
- **Metabolic**: porphyria (urine darkens on standing), alkaptonuria, bilirubinuria

Red urine with a positive dipstick but **no red cells** on microscopy suggests **haemoglobinuria** or **myoglobinuria**, because the dipstick detects the peroxidase-like activity of the haem molecule, not the cell. Haemoglobinuria follows intravascular haemolysis: in our setting think of G6PD deficiency after an oxidant drug or infection, severe falciparum malaria (blackwater fever), incompatible transfusion and sickle cell crises. Myoglobinuria follows rhabdomyolysis from crush injury, prolonged immobilisation, extreme exertion, seizures or electrical injury, and is an important cause of acute kidney injury in trauma patients.

Other causes of a misleading result include menstrual or vaginal contamination, lochia, contamination from a bleeding perineal or penile lesion, oxidising cleaning agents in the specimen container (false positive), high urinary ascorbic acid (false negative) and factitious haematuria, where the patient adds blood to the specimen.`,
        },
        {
          title: `Timing within the stream`,
          content: `The point in the urinary stream at which blood appears is a useful, though imperfect, clue to its source:

| Pattern | Description | Likely source |
| --- | --- | --- |
| Initial haematuria | Blood at the start, clearing later | Anterior urethra, meatus |
| Terminal haematuria | Clear urine, blood at the end of voiding | Bladder neck, prostate, trigone; classical in schistosomiasis and bladder stone |
| Total haematuria | Blood mixed throughout the stream | Bladder or upper tract (kidney, ureter) |
| Urethrorrhagia | Blood from the meatus independent of voiding | Urethra distal to the sphincter, including urethral injury |

The old three-glass test formalised this observation. It is seldom used now, but asking the patient the same question takes seconds and still guides examination and imaging.`,
        },
      ],
    },
    {
      title: `Epidemiology and Burden`,
      content: `Non-visible haematuria is common. Screening studies in adults in high-income countries have found microhaematuria on dipstick in a substantial minority of people, and the rate rises with age. Most of these people have no serious disease, but a small and important proportion have a urological cancer. Visible haematuria carries a much higher yield: in most published series of adults referred to haematuria clinics, around one in five or more patients with visible haematuria have a urological malignancy, most often bladder cancer, whereas the proportion with non-visible haematuria is much smaller. This difference is the basis of the different urgency with which the two are investigated.

**Bladder cancer** is the commonest cancer found in adults investigated for haematuria. Visible, painless, intermittent haematuria is its presenting feature in the large majority of patients. Smoking is the most important modifiable risk factor; occupational exposure to aromatic amines (dye, rubber, leather and some chemical industries), previous pelvic radiotherapy, cyclophosphamide exposure and chronic bladder inflammation (long-term catheters, stones, schistosomiasis) are others. Men are affected about three to four times as often as women, but women tend to present later, often after repeated courses of antibiotics for presumed cystitis.

**Kidney cancer** (renal cell carcinoma) and **upper tract urothelial carcinoma** are less common causes. The classical triad of haematuria, loin pain and a palpable mass is a feature of advanced disease and is now uncommon in high-income countries, where most kidney cancers are found incidentally on imaging. In Nigeria and much of sub-Saharan Africa, late presentation is still the rule, and many patients present with the triad, weight loss or metastases.

**Urinary trauma** accounts for a modest share of all trauma but is frequent in absolute numbers. The kidney is the most commonly injured genitourinary organ, and most renal injuries are caused by blunt trauma. In Nigerian trauma practice, road traffic crashes (including motorcycle crashes), falls and assault are the leading blunt mechanisms, and gunshot and stab wounds are important penetrating mechanisms. Ureteric injury from external trauma is rare; most ureteric injuries are iatrogenic, during gynaecological, obstetric, colorectal and vascular surgery and ureteroscopy.`,
      subsections: [
        {
          title: `The Nigerian and West African picture`,
          content: `Several features of haematuria in our setting deserve emphasis:

- **Urinary schistosomiasis** (Schistosoma haematobium) is endemic in many parts of Nigeria, including communities in the South-East, and Nigeria carries one of the largest schistosomiasis burdens in the world. Terminal haematuria in a school-age child or adolescent from an endemic area is schistosomiasis until proven otherwise. In some communities it is so common that it is regarded as normal in boys.
- **Squamous cell carcinoma of the bladder** associated with chronic schistosomiasis has historically formed a larger share of bladder cancers in schistosomiasis-endemic regions of Africa than in Europe or North America, where urothelial carcinoma predominates. Reports from Nigerian centres show regional variation, with urothelial carcinoma well represented in non-endemic areas.
- **Sickle cell disease and sickle cell trait** cause haematuria through renal papillary necrosis. Nigeria has the largest population of people with sickle cell disease in the world. Sickle cell trait is also associated with **renal medullary carcinoma**, a rare and aggressive tumour of young people.
- **Prostatic disease** (benign prostatic enlargement and prostate cancer) is a common cause of haematuria in older men; prostate cancer is a leading cancer in Nigerian men and often presents late.
- **Late presentation** of all urological cancers is common because of cost, distance, belief in traditional remedies and the attribution of haematuria to infection or "staphylococcus".

Reliable population figures for most of these conditions in Nigeria are limited, so the clinician should be cautious about quoting precise local rates.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `A clear picture of the anatomy of the urinary tract explains both where bleeding comes from and how each organ is injured.

**The kidneys** lie retroperitoneally on the posterior abdominal wall, at about the level of T12 to L3, the right slightly lower than the left because of the liver. Each is enclosed in a fibrous capsule, then perirenal fat, then **Gerota's (renal) fascia**, which contains a perirenal haematoma and provides a tamponade that underlies the success of non-operative management. The kidneys are protected by the lower ribs, the spine, the psoas and quadratus lumborum muscles and the abdominal viscera. The renal artery is an end artery: segmental branches do not anastomose, so occlusion of a segmental artery causes a wedge-shaped infarct, and occlusion of the main artery infarcts the whole kidney, and because warm ischaemia is tolerated only briefly, function is rarely salvageable once more than a few hours have passed. The renal pedicle is the point of fixation; sudden deceleration stretches the artery, tears the intima and causes thrombosis.

**The ureters** run on the psoas, cross the pelvic brim at the bifurcation of the common iliac artery, run down the pelvic side wall and pass under the uterine artery ("water under the bridge") about 1.5–2 cm lateral to the cervix before entering the bladder obliquely. Their blood supply is segmental: from the renal artery above, the gonadal, aortic and common iliac branches in the middle, and the vesical and uterine branches below. In the abdomen the vessels approach from the medial side, in the pelvis from the lateral side, which is why the ureter should be mobilised with its adventitia intact. The ureter is small, mobile and retroperitoneal, so it is rarely injured by blunt trauma but is very vulnerable at surgery, especially at the pelvic brim, at the uterine artery crossing, at the vaginal vault and at the ureterovesical junction.

**The bladder** is a pelvic organ in adults when empty, protected by the bony pelvis, but rises into the abdomen as it fills. A full bladder is therefore far more vulnerable. Its dome is covered by peritoneum; rupture there causes urine to leak into the peritoneal cavity (intraperitoneal rupture). The anterior and inferior surfaces are extraperitoneal and lie close to the pubic rami and the puboprostatic ligaments, so pelvic fractures cause extraperitoneal rupture. In infants and young children the bladder is an abdominal organ even when empty.

**The male urethra** has posterior (prostatic and membranous) and anterior (bulbar and penile) parts. The membranous urethra passes through the urogenital diaphragm and is fixed; the prostate is fixed to the pubis by the puboprostatic ligaments. In a pelvic fracture with disruption of the pelvic ring, shearing forces tear the urethra at or just distal to the prostatic apex, at the bulbomembranous junction. The bulbar urethra lies in the perineum over the pubic arch and is crushed against the bone in a straddle injury. The female urethra is short and mobile and is rarely injured, except in severe pelvic fractures and in obstetric trauma.

**Fascial planes** determine where extravasated blood and urine go. If Buck's fascia is intact after an anterior urethral injury, the haematoma is confined to the penile shaft. If Buck's fascia is breached, blood and urine spread deep to Colles' fascia, which is continuous with Scarpa's fascia of the abdominal wall, producing the classical **butterfly haematoma** of the perineum and spreading onto the scrotum and lower abdominal wall but not into the thighs, because Colles' fascia is attached to the fascia lata.`,
      subsections: [
        {
          title: `Physiology of glomerular bleeding`,
          content: `Red cells that cross a damaged glomerular basement membrane are squeezed through small gaps and then exposed to the changing osmolality and pH of the tubule. They emerge **dysmorphic**: small, irregular, with blebs and budding (acanthocytes are particularly specific). In the tubule they may be trapped in Tamm-Horsfall protein to form **red cell casts**, which are pathognomonic of a glomerular or tubular source. Because urokinase and other fibrinolytic factors are present in the tubular fluid, glomerular bleeding does **not** form clots, and the urine is often smoky, brown or "cola-coloured" rather than bright red. Accompanying **proteinuria** is common.

Bleeding from the collecting system, ureter, bladder, prostate or urethra produces **isomorphic** (normal-shaped) red cells, no casts, little protein in proportion to the blood, and frequently clots. Long, worm-like clots suggest that the blood has been moulded in the ureter and point to an upper tract source.`,
        },
      ],
    },
    {
      title: `Causes of Haematuria`,
      content: `The causes of haematuria are best organised anatomically and by whether the bleeding is glomerular. The commonest causes vary with age: infection, stones and schistosomiasis in the young; cancer, prostatic disease and stones in the old.

| Site | Important causes |
| --- | --- |
| Glomerulus | IgA nephropathy, thin basement membrane disease, post-infectious (post-streptococcal) glomerulonephritis, Alport syndrome, lupus nephritis, vasculitis |
| Renal parenchyma and pelvis | Renal cell carcinoma, upper tract urothelial carcinoma, Wilms tumour (children), polycystic kidney disease, papillary necrosis (sickle cell, analgesics, diabetes), pyelonephritis, renal tuberculosis, trauma, arteriovenous malformation, renal infarction |
| Ureter | Stones, urothelial carcinoma, schistosomal disease, trauma, instrumentation |
| Bladder | Bladder cancer, cystitis (bacterial, schistosomal, tuberculous), bladder stone, radiation and cyclophosphamide cystitis, trauma, catheter trauma |
| Prostate | Benign prostatic enlargement (vascular prostatic surface), prostate cancer, prostatitis, after prostatic biopsy or surgery |
| Urethra | Urethritis, stricture, stone, tumour, trauma, foreign body, meatal stenosis |
| Systemic | Coagulopathy, excessive anticoagulation, thrombocytopenia, sickle cell disease and trait, haemophilia, vigorous exercise, loin pain haematuria syndrome |

**Anticoagulants and antiplatelet drugs** do not themselves cause haematuria in a normal urinary tract at therapeutic levels; they unmask an underlying lesion. Patients on these drugs who develop haematuria have rates of significant urological pathology comparable to those not on them, and must be investigated in the same way. Only gross over-anticoagulation (a very high INR) is a reasonable explanation by itself, and even then the tract should be examined once the INR is corrected.`,
      subsections: [
        {
          title: `Glomerular versus non-glomerular haematuria`,
          content: `| Feature | Glomerular (nephrological) | Non-glomerular (urological) |
| --- | --- | --- |
| Colour | Brown, smoky, cola-coloured | Bright red or pink |
| Clots | Absent | Often present |
| Red cell morphology | Dysmorphic, acanthocytes | Isomorphic |
| Casts | Red cell casts | Absent |
| Proteinuria | Often significant | Minimal or proportional to blood |
| Associated features | Hypertension, oedema, raised creatinine, recent sore throat or skin infection | Pain, lower urinary tract symptoms, mass, risk factors for cancer |
| Next step | Nephrology assessment, urine protein to creatinine ratio, renal function, serology, possibly biopsy | Urological evaluation: imaging plus cystoscopy |

A patient with features of glomerular disease does not usually need cystoscopy, but a patient at high risk of urological cancer, such as a smoker over the age of 50, can have both kinds of disease, so a glomerular picture should not be used to abandon a urological evaluation that is otherwise indicated.`,
        },
        {
          title: `Urinary schistosomiasis in practice`,
          content: `Schistosoma haematobium cercariae penetrate the skin of people who swim, wash, fish or farm in fresh water infested with Bulinus snails. Adult worms live in the vesical venous plexus and lay eggs with a characteristic **terminal spine**; the eggs pass through the bladder wall, causing granulomatous inflammation. Clinical features include:

- Terminal haematuria and dysuria, mostly in children and adolescents
- Sandy patches, polyps and ulcers on cystoscopy; calcification of the bladder wall ("eggshell bladder") on a plain film
- Late fibrosis: contracted bladder, bladder neck obstruction, ureteric strictures, hydroureteronephrosis and renal failure
- Squamous cell carcinoma of the bladder in long-standing disease
- Female genital schistosomiasis, which increases the risk of HIV acquisition

Diagnosis is by microscopy of a filtered or centrifuged **midday** urine specimen (egg excretion peaks around midday, and the last few millilitres of urine are richest), by urine dipstick haematuria as a community screening tool, and by ultrasound for complications. Treatment is **praziquantel 40 mg/kg orally as a single dose**, which is the WHO-recommended regimen; it can be repeated in endemic areas. Mass drug administration to school-age children is the backbone of control programmes. A patient over about 40 with long-standing schistosomiasis and haematuria still needs cystoscopy, because treatment of the infection does not remove the cancer risk.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of the Patient with Haematuria`,
      content: `The history and examination answer three questions: is this true haematuria, is it glomerular or urological, and how likely is cancer?

**History**

- **Character**: visible or found on testing; colour; timing in the stream; clots and their shape; how many episodes; painless or painful.
- **Pain**: colicky loin pain radiating to the groin suggests a stone or clot colic; suprapubic pain and dysuria suggest cystitis; painless haematuria is the classical presentation of urothelial cancer.
- **Lower urinary tract symptoms**: voiding symptoms point to prostatic enlargement or stricture; storage symptoms without infection, especially in a smoker, raise the possibility of carcinoma in situ.
- **Systemic**: weight loss, bone pain, fever, night sweats (tuberculosis), recent sore throat or skin infection, rash, joint pain, haemoptysis (vasculitis), oedema.
- **Risk factors for cancer**: age, smoking (record pack-years), occupation, pelvic radiotherapy, cyclophosphamide, long-term catheter, chronic schistosomiasis.
- **Bleeding risk**: anticoagulants, antiplatelets, NSAIDs, herbal remedies, bleeding disorders, sickle cell status.
- **Recent events**: trauma, catheterisation, instrumentation, vigorous exercise, menstruation.
- **Residence and water contact**: swimming or farming in rivers and ponds in endemic areas.
- **Family history**: polycystic kidney disease, Alport syndrome (with deafness), sickle cell disease, urological cancers.

**Examination**

- General: pallor, cachexia, lymphadenopathy, oedema, blood pressure (hypertension in glomerulonephritis and polycystic kidneys), signs of bleeding elsewhere.
- Abdomen: ballotable renal mass, palpable bladder (retention or clot retention), suprapubic tenderness.
- External genitalia: meatal lesion, blood at the meatus, varicocele (a new left varicocele that does not empty when the patient lies down may indicate a left renal tumour with tumour thrombus in the renal vein).
- Digital rectal examination: prostatic size, consistency and nodules; fixed pelvic mass.
- Pelvic examination in women: to exclude a gynaecological source.`,
      subsections: [
        {
          title: `Building a risk estimate`,
          content: `By the end of the consultation the clinician should be able to place the patient in a broad risk group. Features that increase the probability of urological cancer include:

- Visible haematuria, especially painless and especially with clots
- Age over 40 in men and over 50 in women, with risk rising steadily thereafter
- Smoking history, particularly more than 10 pack-years and above all more than 30 pack-years
- Occupational exposure to aromatic amines and other carcinogens
- Previous pelvic radiotherapy or cyclophosphamide
- Irritative voiding symptoms without infection
- Chronic bladder inflammation: long-term catheter, chronic schistosomiasis, recurrent stones
- A large number of red cells on microscopy (for example more than 25 per high-power field)

A young woman with a single episode of microhaematuria during a proven urinary infection that clears after treatment is low risk; a 65-year-old man who has smoked for forty years and has had two episodes of painless visible haematuria is very high risk and needs the full evaluation urgently.`,
        },
      ],
    },
    {
      title: `Investigation of Haematuria`,
      content: `The core investigation of haematuria has three components: **urine tests**, **imaging of the upper tract**, and **cystoscopy** of the lower tract. Which components are needed, and how urgently, depends on the type of haematuria and the patient's risk.

**Urine tests**

- **Dipstick**: blood, protein, nitrite and leucocyte esterase. Dipstick blood detects haem, so confirm with microscopy.
- **Microscopy**: number of red cells per high-power field, red cell morphology (phase contrast microscopy where available), casts, crystals, white cells and parasite ova (Schistosoma eggs).
- **Culture**: to diagnose and treat infection. If haematuria was attributed to infection, repeat the urinalysis after treatment; persistent haematuria still needs evaluation.
- **Protein quantification**: a spot urine albumin to creatinine or protein to creatinine ratio when proteinuria is present.
- **Cytology**: voided urine cytology has high sensitivity for **high-grade** urothelial carcinoma and **carcinoma in situ**, but poor sensitivity for low-grade tumours. It is not a substitute for cystoscopy. The AUA/SUFU guideline advises against cytology or urine tumour markers in the initial evaluation of microhaematuria, but allows cytology for persistent microhaematuria after a negative evaluation, especially with irritative symptoms or risk factors for carcinoma in situ. It remains useful in visible haematuria with high-risk features and in surveillance of treated urothelial cancer.
- **Tuberculosis**: three early-morning urine samples for acid-fast bacilli and mycobacterial culture (or molecular testing) in sterile pyuria with haematuria.

**Blood tests**

- Full blood count (anaemia, thrombocytopenia), haemoglobin electrophoresis or sickling test where relevant
- Urea, electrolytes and creatinine with eGFR, which also determine whether intravenous contrast is safe
- Clotting screen and INR in patients on anticoagulants or with heavy bleeding
- PSA in men only after counselling, and interpreted with caution in the presence of infection, retention or recent catheterisation
- Serological tests (complement, ASO titre, ANA, ANCA) when a glomerular cause is suspected`,
      subsections: [
        {
          title: `Imaging the upper tract`,
          content: `| Test | Strengths | Limitations | Typical use |
| --- | --- | --- | --- |
| Ultrasound (kidneys and bladder) | Cheap, safe, no radiation or contrast, widely available | Poor at detecting small urothelial tumours of the pelvis and ureter and small stones; operator dependent | First-line in low and intermediate risk, children, pregnancy, impaired renal function, low-resource settings |
| CT urography (unenhanced, nephrographic and excretory phases) | Best single test for renal masses, stones and upper tract urothelial tumours | Radiation, contrast nephropathy and allergy risk, cost | Visible haematuria and high-risk non-visible haematuria |
| Non-contrast CT KUB | Gold standard for stones | Misses tumours | Suspected stone with colic |
| MR urography | No ionising radiation | Expensive, less sensitive for small stones and calcification | Contrast allergy, pregnancy, impaired renal function when gadolinium is acceptable |
| Retrograde pyelography | Excellent images of the collecting system, can be combined with cystoscopy, washings and ureteroscopy | Invasive, needs anaesthesia | Contrast contraindicated, or to clarify an equivocal filling defect |
| Plain KUB film | Radio-opaque stones, bladder calcification in schistosomiasis | Low sensitivity | Adjunct where CT is unavailable |
| Intravenous urography | Shows collecting system outline | Largely replaced by CT urography; poor for masses | Still used where CT is unavailable |

**Cystoscopy** remains the gold standard for examining the bladder and urethra. Flexible cystoscopy is done as an outpatient procedure under local anaesthetic gel and is well tolerated. Rigid cystoscopy under anaesthesia allows biopsy, clot evacuation, diathermy and transurethral resection of bladder tumour, and is often the practical choice where flexible instruments are not available. Ultrasound may show a bladder tumour, but a normal bladder ultrasound does **not** exclude a flat tumour or carcinoma in situ.`,
        },
        {
          title: `Risk-stratified pathways`,
          content: `**Visible haematuria in adults.** Investigate everyone, unless the haematuria is clearly explained, for example by a proven infection with complete clearance afterwards (and even then many units still examine high-risk patients). The standard evaluation is **cystoscopy plus upper tract imaging**, with CT urography preferred in most adults who can safely receive contrast. The NICE suspected cancer guideline (NG12) recommends urgent referral for people aged 45 and over with unexplained visible haematuria without urinary tract infection, or visible haematuria that persists or recurs after successful treatment of infection.

**Non-visible haematuria in adults.** First confirm it on microscopy and exclude benign causes (infection, menstruation, vigorous exercise, recent instrumentation). The AUA/SUFU 2020 guideline then stratifies risk:

| Risk group | Typical features | Recommended evaluation |
| --- | --- | --- |
| Low | Women under 50 or men under 40; never smokers or under 10 pack-years; 3–10 red cells per high-power field; no other risk factors | Repeat urinalysis within about six months, or cystoscopy and renal ultrasound after shared decision |
| Intermediate | Women 50–59 or men 40–59; 10–30 pack-years; 11–25 red cells per high-power field; or a low-risk patient whose repeat test is still positive | Cystoscopy and renal ultrasound |
| High | Age 60 or over; more than 30 pack-years; more than 25 red cells per high-power field; or a history of visible haematuria | Cystoscopy and CT urography |

Guidelines differ in detail. NICE NG12 recommends urgent referral for people aged 60 and over with unexplained non-visible haematuria and either dysuria or a raised white cell count, while the European Association of Urology guidance emphasises evaluation based on risk factors. Whichever framework is used locally, the reasoning is the same: the intensity of investigation should match the probability of cancer.

**After a negative evaluation.** Most patients with a negative full evaluation have a good prognosis. Those with persistent haematuria should have periodic urinalysis, and new visible haematuria, a rising red cell count or new irritative symptoms should prompt re-evaluation. Hypertension, proteinuria or declining renal function prompts nephrology referral.`,
        },
      ],
    },
    {
      title: `Management of Acute Haematuria and Clot Retention`,
      content: `Most patients with haematuria are not bleeding dangerously, and the bleeding stops by itself. A minority present with heavy bleeding, anaemia or clot retention, which is a urological emergency: the bladder fills with clot, the patient cannot void, the bladder distends and bleeds further because the stretched bladder wall cannot contract on its vessels.

**Initial assessment and resuscitation**

1. Assess the airway, breathing and circulation; insert large-bore cannulae if the patient is shocked; group and crossmatch; check full blood count, renal function and clotting.
2. Review drugs: withhold anticoagulants and antiplatelets where the indication allows, after discussion with the prescribing team; reverse warfarin with vitamin K and prothrombin complex concentrate when bleeding is life-threatening; correct thrombocytopenia.
3. Insert a **three-way irrigating catheter**, typically 20–24 Ch, which has a wide drainage channel to allow clots to pass.
4. Perform a **manual bladder washout** with a bladder syringe and sterile water or saline until all clot has been evacuated and the returning fluid is pink or clear. This is the most important step; continuous irrigation into a bladder still full of clot simply distends it.
5. Start **continuous bladder irrigation** with normal saline, adjusting the rate to keep the effluent light pink. Record input and output carefully: the difference is the urine output, and an unrecognised blocked catheter with irrigation running can rupture the bladder.
6. Treat infection if present, and give analgesia.

If bleeding persists despite washout and irrigation, the patient needs **cystoscopy under anaesthesia**, evacuation of clot (with an Ellik evacuator or similar), identification of the source, and diathermy or resection of the bleeding lesion. A bleeding bladder tumour may be resected at the same sitting; bleeding from the prostate may need transurethral resection or diathermy.`,
      subsections: [
        {
          title: `Escalation for intractable haemorrhagic cystitis`,
          content: `Diffuse bladder bleeding that does not respond to cystoscopic diathermy is usually due to **radiation cystitis**, **cyclophosphamide or ifosfamide cystitis**, **viral cystitis** (BK virus or adenovirus after bone marrow transplantation) or advanced bladder or prostate cancer. Management escalates step by step:

| Step | Measure | Notes |
| --- | --- | --- |
| 1 | Clot evacuation, irrigation, correction of coagulopathy, transfusion | Always the starting point |
| 2 | Cystoscopic diathermy of discrete bleeding points | Under anaesthesia |
| 3 | Intravesical alum (aluminium potassium sulphate, commonly 1%) by continuous irrigation | Does not need anaesthesia; caution in renal failure because of aluminium absorption |
| 4 | Hyperbaric oxygen therapy | Best evidence in radiation cystitis; limited availability |
| 5 | Intravesical formalin under anaesthesia | Painful and toxic; exclude vesicoureteric reflux by cystogram first, because reflux can cause ureteric fibrosis and papillary necrosis |
| 6 | Selective embolisation of the anterior divisions of the internal iliac arteries | Where interventional radiology exists |
| 7 | Urinary diversion (nephrostomies) with or without cystectomy | Last resort |

**Prevention** matters: mesna and hyperhydration prevent cyclophosphamide and ifosfamide cystitis.

**Tranexamic acid** is sometimes used for heavy haematuria. It reduces bleeding but can produce firm clots in the ureters and bladder that cause obstruction and clot retention, and it should be used cautiously, particularly in upper tract bleeding. The regimen of 1 g intravenously over 10 minutes followed by 1 g over 8 hours, proven to reduce death from bleeding in the CRASH-2 trial of trauma patients, is a trauma resuscitation regimen, to be started within 3 hours of injury, and is not specific to urological bleeding.`,
        },
        {
          title: `Bleeding from the upper tract`,
          content: `Heavy bleeding from the kidney, as opposed to the bladder, may come from a tumour, an arteriovenous malformation, a pseudoaneurysm after biopsy, nephrostomy, percutaneous nephrolithotomy or trauma, or papillary necrosis in sickle cell disease. CT angiography identifies a vascular lesion, and **selective angioembolisation** is the first-line treatment when available, preserving the rest of the kidney. Clot colic is treated with analgesia, and obstruction with a stent or nephrostomy. Haematuria in sickle cell disease is usually managed conservatively with hydration, rest, alkalinisation and treatment of the crisis, and nephrectomy is rarely justified; but a sickle cell trait patient with haematuria and a renal mass must be investigated for renal medullary carcinoma.`,
        },
      ],
    },
    {
      title: `Principles of Genitourinary Trauma`,
      content: `Urological injuries rarely kill on their own, but they often accompany injuries that do, and they cause much of the long-term disability after pelvic and abdominal trauma. The injured patient is managed according to **Advanced Trauma Life Support** principles: the primary survey and resuscitation come first, the urinary tract is assessed in the secondary survey, and definitive urological management is planned around the patient's overall physiology.

**Mechanisms**

- **Blunt** trauma (road traffic crashes, falls, assaults, sports) causes most renal and bladder injuries. Direct blows compress the kidney against the ribs and spine; sudden **deceleration** tears the renal pedicle and the pelviureteric junction. Pelvic fractures tear the bladder and posterior urethra.
- **Penetrating** trauma (stab and gunshot wounds) injures any part of the tract and is more likely to need operative management. High-velocity gunshot wounds cause cavitation and blast damage beyond the visible track.
- **Iatrogenic** injury during surgery, catheterisation and endourology is the commonest cause of ureteric injury and an important cause of bladder and urethral injury.

**Signs that suggest urological injury**

- Haematuria, visible or non-visible
- Loin bruising, flank tenderness, fractured lower ribs or lumbar transverse processes
- Penetrating wound of the flank, back, lower chest or abdomen
- Pelvic fracture, especially with displacement of the pubic rami or symphysis diastasis
- Blood at the urethral meatus, inability to void, a distended bladder, perineal or scrotal haematoma
- In women, vaginal bleeding with a pelvic fracture, which suggests a vaginal laceration and possible urethral or bladder injury

**Catheterisation in trauma.** A urinary catheter is needed to monitor urine output in most major trauma patients. Before inserting one, look at the meatus, perineum and scrotum and feel the pelvis. If there is **blood at the meatus**, a perineal butterfly haematoma or an unstable pelvic fracture with inability to void, assume a urethral injury. A retrograde urethrogram should be done before catheterisation where it is available and the patient is stable. Practice differs on whether a single gentle attempt at catheterisation by an experienced clinician is acceptable; the EAU guideline permits it, whereas many trauma teams prefer to go straight to suprapubic drainage. What is never acceptable is a forceful or repeated attempt, which can convert a partial tear into a complete one, introduce infection into a pelvic haematoma and increase the risk of stricture.`,
      subsections: [
        {
          title: `When to image the urinary tract`,
          content: `| Situation | Imaging recommended |
| --- | --- |
| Blunt trauma with visible haematuria | CT abdomen and pelvis with contrast, including a delayed excretory phase |
| Blunt trauma with non-visible haematuria and hypotension (systolic below 90 mmHg at any point) | CT with delayed phase |
| Blunt trauma with a rapid deceleration mechanism, or major associated injuries, regardless of haematuria | CT with delayed phase |
| Penetrating trauma to the flank, back or abdomen with suspected renal injury, regardless of haematuria | CT with delayed phase if stable |
| Pelvic fracture with visible haematuria | CT cystography or retrograde cystography |
| Blood at the meatus or suspected urethral injury | Retrograde urethrogram |
| Stable adult with non-visible haematuria only and no other indicators after blunt trauma | Imaging usually not required |

The **delayed excretory phase** (about 10–20 minutes after contrast) is essential: the arterial and portal venous phases show parenchymal and vascular injury but not urinary extravasation, so injuries to the collecting system and ureter are missed without it.

In children, the hypotension criterion is unreliable because children maintain their blood pressure until they have lost a large proportion of their blood volume. A lower threshold for imaging is used, guided by the mechanism and associated injuries; the AUA urotrauma guideline, for example, advises CT in stable children with blunt trauma who have more than 50 red cells per high-power field. Ultrasound (including FAST and contrast-enhanced ultrasound where expertise exists) has a greater role to limit radiation.`,
        },
      ],
    },
    {
      title: `Renal Trauma`,
      content: `The kidney is the most frequently injured organ of the genitourinary tract. Most renal injuries are minor and heal without intervention. The aim of modern management is to **preserve renal tissue** and to avoid unnecessary nephrectomy, while not missing the minority of injuries that will bleed to death.

**Clinical features**: haematuria (present in most, but absent in a significant minority, including some of the most severe vascular injuries and pelviureteric junction disruption), flank pain and tenderness, loin bruising, a flank mass (expanding haematoma or urinoma), fractured lower ribs and shock.

**Grading**: the American Association for the Surgery of Trauma (AAST) organ injury scale for the kidney, updated in 2018 to incorporate vascular injury and active bleeding seen on CT, is the standard. It predicts the need for intervention and nephrectomy.

| AAST grade | Description (2018 revision, simplified) |
| --- | --- |
| I | Subcapsular haematoma or parenchymal contusion without laceration |
| II | Perirenal haematoma confined to Gerota's fascia; parenchymal laceration 1 cm deep or less, without urinary extravasation |
| III | Parenchymal laceration more than 1 cm deep without collecting system injury or urinary extravasation; any vascular injury or active bleeding contained within Gerota's fascia |
| IV | Laceration into the collecting system with urinary extravasation; renal pelvis laceration or complete pelviureteric disruption; segmental artery or vein injury; active bleeding beyond Gerota's fascia; segmental or complete infarction from vessel thrombosis without active bleeding |
| V | Main renal artery or vein laceration or avulsion of the hilum; devascularised kidney with active bleeding; shattered kidney with loss of identifiable parenchymal anatomy |

Advance one grade for bilateral injuries up to grade III.`,
      subsections: [
        {
          title: `Non-operative management`,
          content: `**Non-operative management (NOM)** is the standard for all haemodynamically stable patients with grade I–III injuries, and for most stable patients with grade IV and selected grade V injuries, in both blunt and carefully selected penetrating trauma. It consists of:

- Admission to a ward or high-dependency unit with serial observation of vital signs, haemoglobin and urine colour
- Bed rest until visible haematuria clears is traditional, although its benefit is unproven; early mobilisation is increasingly accepted once the patient is stable
- Analgesia, and antibiotics where there is urinary extravasation, a urinoma or an open wound, according to local policy
- Readiness for angioembolisation or surgery if the patient deteriorates
- **Repeat imaging** (CT with delayed phase) at any time for fever, falling haemoglobin, increasing flank pain or a palpable mass. Practice differs on routine re-imaging: many centres repeat CT at about 48–72 hours for grade IV and V injuries, especially with urinary extravasation, whereas the AUA guideline reserves it for deep lacerations with clinical signs of a complication. Routine re-imaging of grade I–III injuries is not needed in a patient who is doing well

**Urinary extravasation** in a grade IV injury usually settles without intervention. Persistent or enlarging urinoma, fever or obstruction is treated with a ureteric stent (JJ stent), with or without percutaneous drainage of the urinoma.

**Angioembolisation** is the first-line intervention for active arterial bleeding, pseudoaneurysm or arteriovenous fistula in a patient who is stable or responds to resuscitation, where interventional radiology is available. It has a high success rate in grade III–IV injuries and can sometimes be repeated, though success is lower in grade V injuries.`,
        },
        {
          title: `Indications for renal exploration`,
          content: `Absolute indications:

- Haemodynamic instability that does not respond to resuscitation and is attributable to the kidney
- An expanding or pulsatile perirenal haematoma found at laparotomy for other injuries
- Renal pedicle avulsion (main vessel injury with ongoing bleeding)

Relative indications:

- Renal pelvis or pelviureteric junction disruption
- A large devitalised segment with urinary extravasation, particularly with associated pancreatic or bowel injury
- Failed angioembolisation or failed endourological management
- Incomplete staging in a patient undergoing laparotomy

**Non-expanding perirenal haematomas** found at laparotomy for other injuries, in a stable patient, should generally be left alone, because opening Gerota's fascia releases the tamponade and frequently ends in nephrectomy. If the status of the injured or the contralateral kidney is unknown, a **one-shot intravenous urogram** on the table (about 2 mL/kg of contrast as an intravenous bolus, with a plain film at about 10 minutes) confirms that a functioning contralateral kidney exists and shows gross extravasation. Where CT is unavailable before laparotomy, as often happens in our setting, this simple test can prevent a disaster.`,
        },
        {
          title: `Operative principles in renal trauma`,
          content: `1. Approach through a long midline laparotomy, which allows inspection of all organs and access to both kidneys and the great vessels.
2. Many surgeons obtain **vascular control** of the renal artery and vein before opening Gerota's fascia, by incising the posterior peritoneum medial to the inferior mesenteric vein over the aorta. Its effect on the nephrectomy rate is debated, and some experienced trauma surgeons open the haematoma directly and control the hilum manually; follow local expertise.
3. Open Gerota's fascia, evacuate the haematoma and assess the kidney.
4. For **renorrhaphy**, debride non-viable tissue sharply, ligate bleeding vessels with fine absorbable sutures, close the collecting system watertight, cover the defect with perirenal fat, omentum or an absorbable haemostatic bolster, and close the capsule over it without tension.
5. **Partial nephrectomy** is used for injuries confined to one pole.
6. **Nephrectomy** is chosen when the kidney is shattered, the patient is in extremis (damage control), or vascular repair is not feasible. Revascularisation of a main renal artery thrombosis is rarely successful unless done very early, and is not usually attempted in a patient with a normal contralateral kidney.
7. Drain the retroperitoneum, particularly if the collecting system was opened.
8. In **damage control** surgery, pack the renal fossa or remove the kidney quickly, and leave definitive reconstruction for later.

Hilar dissection for a gunshot wound is dangerous: the renal vein is short on the right and often torn close to the vena cava.`,
        },
        {
          title: `Complications and follow-up of renal trauma`,
          content: `| Complication | Timing | Management |
| --- | --- | --- |
| Delayed haemorrhage (pseudoaneurysm, arteriovenous fistula) | Usually within the first few weeks | Angioembolisation; surgery if unavailable or failed |
| Urinoma | Early | Stent, percutaneous drainage |
| Perinephric abscess | Early to intermediate | Antibiotics and percutaneous or open drainage |
| Hypertension (renin-mediated, Page kidney from a compressing subcapsular haematoma, arterial stenosis) | Months to years | Blood pressure follow-up; antihypertensives; occasionally decompression, revascularisation or nephrectomy |
| Loss of renal function | Late | Nuclear scan (DMSA or MAG3) where available to assess differential function |
| Hydronephrosis from fibrosis around the pelvis or ureter | Late | Imaging and pyeloplasty if needed |

Patients with grade III–V injuries should have blood pressure checks during follow-up, and imaging if symptoms recur. Most return to normal activity within weeks, but contact sports and heavy lifting are usually avoided for several weeks after significant injuries.`,
        },
      ],
    },
    {
      title: `Ureteric Trauma`,
      content: `Ureteric injuries are uncommon but important because they are so often **missed**. Most are **iatrogenic**: during hysterectomy (abdominal, vaginal and laparoscopic), caesarean section and caesarean hysterectomy, colorectal resection, vascular surgery, retroperitoneal surgery and ureteroscopy. External trauma causes few ureteric injuries, mostly from gunshot wounds, and these almost always occur with other serious abdominal injuries. In Nigerian practice, obstetric surgery for obstructed labour and postpartum haemorrhage and gynaecological surgery for large fibroids are important settings for ureteric injury.

**Mechanisms of iatrogenic injury**: ligation, crushing by a clamp, transection, partial excision, thermal injury from diathermy or energy devices, and devascularisation by stripping the ureteric adventitia. Thermal and devascularisation injuries often declare themselves only days later, as necrosis and leakage.

**Recognition at operation**: the best protection is knowing where the ureter is and seeing it. Pre-operative ureteric stents help identify the ureter in difficult re-operative or inflammatory cases but do not prevent injury. If injury is suspected during surgery, inspect the ureter directly; intravenous indigo carmine or methylene blue (where available) can show a leak, and cystoscopy can show whether urine jets from each ureteric orifice.

**Delayed presentation** is common. Features include:

- Flank pain and fever after pelvic surgery
- Prolonged ileus, abdominal distension and rising creatinine (urine absorbed from the peritoneum)
- Urine leaking from the wound or a drain; drain fluid creatinine much higher than serum creatinine confirms urine
- Watery vaginal discharge days to weeks after hysterectomy (ureterovaginal fistula; distinguish from vesicovaginal fistula with a dye test and imaging)
- Anuria after bilateral ligation
- Silent loss of a kidney after unilateral ligation, found years later`,
      subsections: [
        {
          title: `AAST grading of ureteric injury`,
          content: `| Grade | Description |
| --- | --- |
| I | Haematoma only (contusion without devascularisation) |
| II | Laceration less than 50% of the circumference |
| III | Laceration 50% or more of the circumference |
| IV | Complete transection with less than 2 cm of devascularisation |
| V | Avulsion with more than 2 cm of devascularisation |

CT with a delayed excretory phase is the key investigation for suspected external or delayed iatrogenic injury: it shows contrast extravasation, urinoma, hydronephrosis or non-opacification of the distal ureter. Retrograde pyelography is the most accurate study and can be combined with stent insertion in the same sitting.`,
        },
        {
          title: `Repair of ureteric injuries`,
          content: `**Principles of repair**

- Debride to healthy, bleeding tissue
- Spatulate both ends and make a tension-free, watertight anastomosis with fine absorbable sutures
- Place an internal stent (JJ stent) across the repair
- Drain the area externally
- Isolate the repair from associated injuries with omentum or peritoneum, especially when there is a bowel, vascular or pancreatic injury

**Choice of repair by level and length of the defect**

| Level and situation | Preferred repair |
| --- | --- |
| Partial injury or contusion, recognised early | Stent alone; or primary closure over a stent |
| Upper or mid ureter, short defect | Ureteroureterostomy (spatulated end-to-end anastomosis) |
| Lower ureter (distal to the iliac vessels) | Ureteric reimplantation (ureteroneocystostomy), with a **psoas hitch** to bridge a moderate gap |
| Lower and mid ureter, longer defect | **Boari flap** (a tubularised flap of bladder wall) with psoas hitch |
| Mid ureter, long defect where the opposite ureter is normal | Transureteroureterostomy (used selectively) |
| Very long defect or whole ureter lost | Ileal ureter replacement, or renal autotransplantation; nephrectomy if the kidney is poorly functioning |

**Damage control**: in an unstable patient, do not attempt reconstruction. Ligate the ureter and place a percutaneous nephrostomy later, or bring the ureter out as a cutaneous ureterostomy or drain it with a catheter (tube ureterostomy), and reconstruct when the patient has recovered.

**Delayed recognition**: if the injury is found within the first few days and the patient is well, immediate repair is often possible. Later, or in the presence of sepsis, the safe first step is urinary diversion with a nephrostomy or an attempted retrograde or antegrade stent, followed by definitive repair after a period of several weeks to a few months. A successfully placed stent is the definitive treatment for many partial injuries.`,
        },
      ],
    },
    {
      title: `Bladder Trauma`,
      content: `Bladder injuries are classified as **extraperitoneal**, **intraperitoneal** or combined, and by mechanism as blunt, penetrating or iatrogenic.

**Blunt bladder injury** is strongly associated with **pelvic fracture**: the large majority of patients with blunt bladder rupture have a pelvic fracture, although only a minority of pelvic fractures are associated with bladder rupture.

- **Extraperitoneal rupture** is the commonest type. It results from shearing forces at the bladder base or direct laceration by bone fragments, and is typically located near the bladder neck and anterolateral wall. Extravasated urine stays in the perivesical space and may track into the thigh, scrotum, perineum or anterior abdominal wall.
- **Intraperitoneal rupture** results from a sudden rise in pressure in a **full bladder**, typically a blow to the lower abdomen or a seat-belt injury, often in a patient who had been drinking alcohol. The dome, the weakest part, bursts and urine flows into the peritoneal cavity. It is relatively more common in children because the bladder is an abdominal organ.

**Iatrogenic bladder injury** occurs during caesarean section (especially repeat caesarean section and caesarean section in labour), hysterectomy, hernia repair, transurethral resection of bladder tumour and prostate, and mid-urethral sling procedures. Obstetric fistula from prolonged obstructed labour is a special form of pressure necrosis that is common in parts of Nigeria and is outside the scope of this lecture.

**Clinical features**: the classical triad is **visible haematuria**, **suprapubic pain and tenderness**, and **difficulty or inability to void**. Visible haematuria is present in nearly all bladder ruptures, and visible haematuria with a pelvic fracture is an absolute indication for cystography. Intraperitoneal rupture may present late with abdominal distension, ileus, peritonitis, ascites, and a rising urea and creatinine due to reabsorption of urine across the peritoneum ("pseudo-renal failure").`,
      subsections: [
        {
          title: `Cystography`,
          content: `**Retrograde cystography**, either conventional or as **CT cystography**, is the diagnostic test. Both have similar accuracy when performed correctly.

- After a urethral injury has been excluded, instil dilute contrast through a urethral catheter by gravity until the bladder is distended, to a volume of **at least 300–350 mL in adults** or until the patient feels discomfort. Small volumes produce false negatives because a small tear does not leak at low pressure.
- For conventional cystography, take a film with the bladder full and a **post-drainage film**, which shows extraperitoneal extravasation hidden behind a full bladder.
- **Passive filling by clamping the catheter during an ordinary CT is not adequate** and misses injuries.

Interpretation:

| Finding | Interpretation |
| --- | --- |
| Flame-shaped or streaky extravasation confined to the pelvis, around the bladder base | Extraperitoneal rupture |
| Contrast outlining bowel loops, paracolic gutters and the undersurface of the liver | Intraperitoneal rupture |
| Teardrop-shaped bladder without extravasation | Compression by pelvic haematoma |
| Both patterns | Combined injury |`,
        },
        {
          title: `Management of bladder injuries`,
          content: `| Injury | Standard management |
| --- | --- |
| Bladder contusion | Catheter drainage for a few days if needed |
| Uncomplicated extraperitoneal rupture | Catheter drainage (urethral or suprapubic) for about 10–14 days, then cystogram before removal |
| Complicated extraperitoneal rupture | Open surgical repair |
| Intraperitoneal rupture | Laparotomy and repair in two layers, with catheter drainage |
| Penetrating injury | Exploration and repair, inspecting the ureteric orifices |
| Iatrogenic injury recognised at surgery | Immediate two-layer repair, catheter drainage |

**Complicated extraperitoneal ruptures** that need surgery include: involvement of the bladder neck, bone fragments penetrating the bladder, associated rectal or vaginal injury, entrapment of the bladder wall, persistent leakage after catheter drainage, and patients undergoing laparotomy or open internal fixation of the pelvis for other reasons (the bladder can be repaired at the same time, reducing infection of the orthopaedic hardware).

**Intraperitoneal ruptures** need surgical repair because they rarely heal with drainage alone and the urinary ascites causes peritonitis and metabolic disturbance. Repair is through a lower midline laparotomy; the edges are debrided and closed in two layers with absorbable sutures, the abdomen is washed out, and the bladder is drained, usually with a urethral catheter alone, as suprapubic catheters offer no additional benefit in uncomplicated repairs. A cystogram is often performed before catheter removal, about 7–14 days later. Laparoscopic repair of isolated intraperitoneal rupture is an option where expertise exists.

Antibiotic prophylaxis while catheters are in place and the management of the pelvic haematoma (which should not be opened unnecessarily) follow standard trauma principles.`,
        },
      ],
    },
    {
      title: `Urethral Trauma`,
      content: `Urethral injuries occur almost exclusively in men. They are divided into **posterior** injuries, nearly always associated with pelvic fracture, and **anterior** injuries, usually caused by straddle falls, direct blows, penile fracture, penetrating wounds or iatrogenic catheter trauma.

**Clinical features**

- **Blood at the external urethral meatus** is the cardinal sign, present in many but not all patients
- Inability to void with a palpable, distended bladder
- Perineal, scrotal or penile haematoma; a **butterfly perineal haematoma** suggests an anterior (bulbar) injury with breach of Buck's fascia
- A **high-riding or impalpable prostate** on rectal examination suggests posterior disruption, but this sign is unreliable in the acute setting because of pelvic haematoma
- Blood on the examining finger at rectal examination suggests an associated rectal injury, which changes management
- In women, blood at the introitus or vaginal laceration with a pelvic fracture

**Retrograde urethrography** is the diagnostic test. With the patient in the oblique position (about 30–45 degrees, the down-side thigh flexed), 20–30 mL of water-soluble contrast is injected gently through a small catheter balloon gently inflated in the fossa navicularis, or with a penile clamp. Extravasation with filling of the bladder indicates a **partial** tear; extravasation without any filling of the bladder indicates a **complete** rupture.

| Type | Typical mechanism | Retrograde urethrogram |
| --- | --- | --- |
| Partial posterior injury | Pelvic fracture | Extravasation at the membranous urethra, contrast reaches the bladder |
| Complete posterior injury (pelvic fracture urethral injury) | Pelvic fracture with ring disruption, symphysis diastasis | Extravasation, no contrast in the bladder |
| Partial anterior injury | Straddle injury, penile fracture, iatrogenic | Extravasation from the bulbar or penile urethra, bladder fills |
| Complete anterior injury | Severe straddle injury, penetrating wound | No contrast passes proximal to the injury |`,
      subsections: [
        {
          title: `Posterior urethral injury`,
          content: `**Pelvic fracture urethral injury** (PFUI) occurs in a minority of male pelvic fractures, mostly unstable fractures with disruption of the anterior pelvic ring, such as straddle fractures of all four pubic rami, symphysis diastasis and vertical shear injuries. The urethra is usually torn at the bulbomembranous junction, just below the prostatic apex.

**Initial management**:

1. Resuscitate and manage the pelvic fracture and associated injuries according to ATLS. The urethral injury is not life-threatening; bladder drainage is.
2. Establish urinary drainage by **suprapubic cystostomy**, percutaneous under ultrasound guidance if the bladder is palpable, or open with a formal small incision, which also allows inspection of the bladder. Place the suprapubic catheter high in the midline so that it does not interfere with later pelvic fixation or urethroplasty.
3. **Primary endoscopic realignment** (passing a catheter across the defect using a flexible cystoscope from above and below) is an option in a stable patient within the first few days, by an experienced team. It may reduce the length of a subsequent stricture, and some patients avoid further surgery, but many still develop a stricture; it should never be done by blind manipulation.
4. Immediate open urethroplasty is **not** recommended: it is technically difficult in a fresh pelvic haematoma and associated with high rates of incontinence and erectile dysfunction. The exception is an associated bladder neck injury or rectal injury, which needs early repair.

**Definitive management** is **delayed anastomotic urethroplasty**, usually performed about **3 months** after injury once the haematoma has resolved and the patient can lie in the lithotomy position. Before surgery, combined antegrade (through the suprapubic tract) and retrograde urethrography defines the length and position of the defect. Through a perineal approach, the fibrous scar is excised and the healthy ends of the bulbar and prostatic urethra are anastomosed without tension. The progressive perineal approach uses sequential manoeuvres (mobilisation of the bulbar urethra, separation of the corporal bodies, inferior pubectomy and supracrural rerouting) to gain length. Success rates in experienced hands are high.

**Long-term complications**: urethral stricture, erectile dysfunction (often caused by the injury itself rather than by surgery), and incontinence (particularly with bladder neck injury).`,
        },
        {
          title: `Anterior urethral injury`,
          content: `**Straddle injury**: a fall astride a bicycle frame, motorcycle tank, fence, beam or the edge of a gutter crushes the bulbar urethra against the pubic arch. The patient presents with blood at the meatus, perineal pain, a perineal haematoma and difficulty voiding.

- **Partial injuries** may be managed by suprapubic cystostomy or by a gently placed urethral catheter (after urethrography) for about 2–3 weeks.
- **Complete blunt injuries** are managed by suprapubic diversion followed by delayed urethroplasty once the extent of the spongiofibrosis is clear, because the crushed spongiosum makes immediate repair unreliable.
- **Penetrating anterior injuries** (stab and low-velocity gunshot wounds) in stable patients are explored and repaired immediately, with spatulated anastomosis for short defects; long defects are marsupialised or diverted for later reconstruction.

**Iatrogenic urethral injury** is common in hospital practice: inflating the balloon of a Foley catheter in the urethra, forceful passage of a catheter against an enlarged prostate or stricture, and false passages from instrumentation. Prevention is by advancing the catheter fully to the hub and seeing urine before inflating the balloon, using adequate lubricant, and calling for help with a difficult catheter. Management is drainage (often suprapubic) and later assessment for stricture.

**Penile fracture** (rupture of the tunica albuginea of the corpus cavernosum during vigorous intercourse or forced bending of the erect penis) presents with a cracking sound, immediate detumescence, pain and a swollen, bruised, deviated penis ("aubergine deformity"). A minority have an associated urethral injury, suggested by blood at the meatus, haematuria or inability to void. Management is **early surgical repair** of the tunica, with repair of any urethral tear, which gives better long-term erectile function and less curvature than conservative management.`,
        },
        {
          title: `External genitalia: a brief note`,
          content: `Scrotal and testicular trauma usually follows a direct blow. Ultrasound shows loss of integrity of the tunica albuginea or a heterogeneous testis, and **testicular rupture** requires early exploration and repair, because early surgery salvages more testes. Large haematoceles are also explored. Penile and scrotal skin loss (degloving injuries, burns, animal and human bites) are managed by debridement, antibiotics and reconstruction, often with plastic surgical input; human bites must be treated as contaminated wounds. Genital injuries in children and in women should always raise the question of sexual abuse.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `**Children**

Haematuria in children has a different spectrum of causes. Glomerular causes are relatively more common (post-streptococcal glomerulonephritis after a sore throat or skin infection, IgA nephropathy, Alport syndrome, IgA vasculitis, formerly Henoch-Schönlein purpura), alongside urinary infection, hypercalciuria, stones, **schistosomiasis** in endemic areas, sickle cell disease and, rarely, **Wilms tumour** (nephroblastoma), which usually presents as an abdominal mass in a young child with haematuria in a minority. Bladder cancer is very rare. Ultrasound is the first imaging test, cystoscopy is rarely needed, and the threshold for referral to a paediatric nephrologist is low when there is proteinuria, hypertension or impaired renal function.

Children's kidneys are **more vulnerable to trauma** than adults' because they are relatively larger, have less perirenal fat, are protected by weaker abdominal muscles and a more pliable, less ossified thoracic cage, and may retain fetal lobulation. **Pre-existing anomalies** such as pelviureteric junction obstruction, hydronephrosis, horseshoe kidney or a Wilms tumour may first present with haematuria after a trivial injury; haematuria out of proportion to the injury should prompt a search for one. Non-operative management is as successful in children as in adults. Bladder rupture in children is relatively more often intraperitoneal, and posterior urethral injuries in boys may extend into the prostate and bladder neck. For cystography in a child, the expected bladder capacity is commonly estimated as (age in years + 2) × 30 mL, and the bladder is filled to about that volume rather than to the adult 300–350 mL.

**The elderly**

Older patients have the highest probability of urological cancer and are often on anticoagulants or antiplatelet drugs. The presence of these drugs should never be accepted as an explanation for haematuria. Comorbidity and renal impairment influence the choice of imaging: ultrasound plus cystoscopy, with non-contrast CT or MR urography, may be preferred when contrast is unsafe. In trauma, older patients tolerate blood loss poorly and may be on beta-blockers that mask tachycardia, and minor falls can cause significant injury.

**Pregnancy**

Haematuria in pregnancy is most often due to infection or stones; physiological dilatation of the collecting systems (more marked on the right) must not be mistaken for obstruction. Ultrasound is the first imaging test, MRI without gadolinium is used when more detail is needed, and low-dose CT is acceptable when the diagnosis matters and other tests are inconclusive. Cystoscopy can be performed safely if needed. In trauma, the priorities are maternal resuscitation with left lateral uterine displacement after about 20 weeks, assessment of the fetus, and appropriate imaging; CT should not be withheld when the mother's life is at risk. Iatrogenic bladder and ureteric injury at caesarean section is a significant concern in our setting, especially at repeat caesarean section, caesarean section after prolonged labour and caesarean hysterectomy. The bladder should be emptied before surgery, the bladder flap reflected carefully, and any suspicion of injury investigated before closing the abdomen.`,
    },
    {
      title: `Resource-Limited Practice, Complications and Prognosis`,
      content: `Many Nigerian hospitals lack round-the-clock CT, interventional radiology, flexible cystoscopy and urology cover. Good practice is still possible.

**Haematuria**

- Take a careful history and examine fully, including a digital rectal examination; check the urine yourself on microscopy for red cell morphology, casts and Schistosoma ova.
- Treat infection and schistosomiasis, but repeat the urinalysis afterwards; persistent haematuria still needs evaluation.
- Ultrasound of the kidneys and bladder is widely available and detects most renal masses, hydronephrosis, many bladder tumours, large stones and prostatic enlargement. A plain film shows radio-opaque stones and bladder calcification.
- Rigid cystoscopy under anaesthesia is available in most tertiary centres and many secondary centres; refer patients with visible haematuria and risk factors rather than treating them repeatedly with antibiotics.
- Clot retention can be managed with a large-bore three-way catheter, a bladder syringe and normal saline. Where three-way catheters are unavailable, repeated manual washout through the largest two-way catheter that will pass is a reasonable temporary measure.

**Trauma**

- Examine the meatus, perineum and pelvis before catheterising every injured patient. A suprapubic cystostomy is a simple, life-saving and continence-saving procedure that every general surgeon and senior trainee should be able to perform.
- A retrograde urethrogram needs only a syringe, a small catheter, water-soluble contrast and a plain radiograph machine. A conventional retrograde cystogram with filling and drainage films can be done in any hospital with plain radiography.
- Where CT is unavailable, a stable patient with a suspected renal injury can be observed with serial examination, haemoglobin and urine colour, ultrasound and, if needed, an intravenous urogram; an unstable patient needs laparotomy, with a one-shot intravenous urogram on the table where possible.
- Avoid unnecessary renal exploration in stable patients: the evidence that most renal injuries heal without surgery applies to all settings.
- Refer delayed reconstruction (urethroplasty, complex ureteric repair) to centres with experience; a suprapubic catheter safely bridges the gap for weeks or months.

**Prevention** is part of surgical practice: helmet and seat-belt use, safer motorcycle transport, mass praziquantel treatment and safe water supplies, smoking cessation, and careful surgical technique in obstetric and gynaecological surgery all reduce the burden described in this lecture.`,
      subsections: [
        {
          title: `Complications and prognosis`,
          content: `**Haematuria**

The prognosis of haematuria depends entirely on its cause. Patients with a negative full evaluation for visible or high-risk non-visible haematuria have a low subsequent risk of urological cancer, but not zero. Glomerular haematuria with normal blood pressure, no proteinuria and normal renal function, such as thin basement membrane disease, generally has a good prognosis; IgA nephropathy and Alport syndrome may progress to chronic kidney disease, so these patients need long-term nephrology follow-up. Bladder cancer detected at the non-muscle-invasive stage has a much better outlook than muscle-invasive disease, which is the main reason for prompt investigation. Untreated urinary schistosomiasis can progress silently to obstructive uropathy, renal failure and squamous cell carcinoma.

**Urinary tract trauma**

| Organ | Main long-term complications |
| --- | --- |
| Kidney | Delayed bleeding, urinoma, abscess, hypertension, loss of function |
| Ureter | Stricture, hydronephrosis, fistula (ureterovaginal, ureterocutaneous), silent loss of the kidney |
| Bladder | Persistent leak, vesicovaginal or vesicocutaneous fistula, pelvic abscess, reduced capacity |
| Posterior urethra | Stricture, erectile dysfunction, incontinence |
| Anterior urethra | Stricture, chordee, periurethral abscess, urethrocutaneous fistula |

Most renal injuries heal fully with non-operative management, and nephrectomy rates have fallen as conservative management and angioembolisation have become standard. Bladder ruptures that are diagnosed promptly heal well; delayed diagnosis of intraperitoneal rupture carries a substantial risk of sepsis and death. The outcome of urethral injury is determined largely by the severity of the original injury and by avoiding secondary damage from inappropriate catheterisation or premature open repair; delayed anastomotic urethroplasty gives durable results in most patients treated in experienced centres.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Non-visible haematuria is 3 or more red cells per high-power field on microscopy (AUA/SUFU); UK guidance accepts a dipstick of 1+ or more, but microscopy, where available, also shows morphology, casts and ova.`,
    `A positive dipstick with no red cells suggests haemoglobinuria or myoglobinuria; red urine with a negative dipstick suggests a pigment such as beetroot or rifampicin.`,
    `Glomerular bleeding gives brown urine, dysmorphic red cells, red cell casts and proteinuria without clots; urological bleeding gives red urine, isomorphic cells and often clots.`,
    `Visible haematuria in an adult needs cystoscopy and upper tract imaging (usually CT urography), even when the patient is anticoagulated.`,
    `Non-visible haematuria is investigated according to risk: age, sex, smoking, red cell count and previous visible haematuria determine whether to repeat, use ultrasound or use CT urography.`,
    `Terminal haematuria in a child from an endemic area is schistosomiasis until proven otherwise; treat with praziquantel 40 mg/kg orally as a single dose.`,
    `Clot retention is treated by manual washout through a large three-way catheter before continuous irrigation; persistent bleeding needs cystoscopy and diathermy.`,
    `In trauma, image the kidney with contrast CT including a delayed phase for visible haematuria, non-visible haematuria with shock, deceleration injuries and penetrating wounds.`,
    `Most renal injuries, including most grade IV injuries, are managed without surgery in stable patients; angioembolisation treats active bleeding and pseudoaneurysm.`,
    `Do not open a stable, non-expanding perirenal haematoma found at laparotomy; confirm a functioning contralateral kidney with a one-shot IVU when the kidney must be explored.`,
    `Most ureteric injuries are iatrogenic and many are recognised late; the repair is chosen by the level and length of the defect, with damage control by diversion in unstable patients.`,
    `Extraperitoneal bladder rupture is usually treated with catheter drainage; intraperitoneal rupture needs surgical repair.`,
    `Blood at the meatus means a retrograde urethrogram before any catheter; posterior urethral injuries are managed by suprapubic cystostomy and delayed urethroplasty at about 3 months.`,
  ],

  examTips: [
    `When asked for the investigation of painless visible haematuria, state the triad clearly: urine tests (microscopy, culture, cytology where indicated), upper tract imaging with CT urography, and cystoscopy.`,
    `Examiners like the glomerular versus non-glomerular table; learn the features of each and remember that clots exclude a glomerular source.`,
    `Know the AAST renal grading in outline (I contusion, II laceration up to 1 cm, III over 1 cm without collecting system injury, IV collecting system or segmental vessel, V hilar avulsion or shattered kidney) and the indications for exploration.`,
    `For bladder rupture, describe the technique of cystography (at least 300–350 mL, filling and drainage films) and contrast the management of extraperitoneal and intraperitoneal rupture.`,
    `In any trauma OSCE involving a pelvic fracture, inspect the meatus and say you will not pass a catheter if there is blood at the meatus until a urethrogram has been done; offer suprapubic cystostomy.`,
    `For ureteric injury, give the repair by level: ureteroureterostomy for upper and mid, reimplantation with psoas hitch or Boari flap for lower, and ileal replacement or autotransplantation for long defects.`,
    `In a Nigerian examination, always include schistosomiasis and sickle cell disease in the differential diagnosis of haematuria and mention squamous cell carcinoma of the bladder.`,
  ],

  clinicalPearls: [
    `Anticoagulants unmask lesions rather than cause bleeding from a healthy tract: a patient on warfarin or a DOAC with haematuria deserves the same evaluation as anyone else once the INR or drug effect is controlled.`,
    `A woman over 50 treated repeatedly for "cystitis" with haematuria but negative cultures needs cystoscopy; delayed diagnosis of bladder cancer in women often starts this way.`,
    `Worm-like clots suggest an upper tract source moulded in the ureter, which should focus the search on the kidney and ureter.`,
    `The absence of haematuria does not exclude a renal pedicle injury or pelviureteric junction avulsion; in a deceleration injury, image on mechanism.`,
    `Urinary ascites from an unrecognised intraperitoneal bladder rupture causes a rising creatinine that is not renal failure; drain fluid or ascitic creatinine far above serum creatinine confirms urine.`,
    `Watery vaginal discharge after hysterectomy or caesarean section is a ureteric or bladder fistula until proven otherwise; a three-swab or dye test and CT urography distinguish them.`,
    `Running continuous irrigation into a bladder still full of clot only distends it further; evacuate the clot manually first, and watch input and output.`,
    `A high-riding prostate is an unreliable sign in the acute pelvic fracture; blood at the meatus and inability to void are more useful, and the urethrogram decides.`,
  ],

  commonMistakes: [
    `Attributing visible haematuria to anticoagulation, a urinary infection or a known stone and failing to complete cystoscopy and upper tract imaging.`,
    `Diagnosing haematuria on dipstick alone without microscopy, and so missing myoglobinuria in a crushed or immobilised trauma patient.`,
    `Relying on ultrasound alone to exclude bladder cancer in a high-risk patient; flat tumours and carcinoma in situ are invisible on ultrasound.`,
    `Forcing a urethral catheter in a patient with blood at the meatus or a pelvic fracture, converting a partial urethral tear into a complete one.`,
    `Performing CT without a delayed excretory phase, or cystography by passive filling with a clamped catheter, and missing collecting system or bladder injuries.`,
    `Opening Gerota's fascia over a stable, non-expanding haematoma at laparotomy, leading to an unnecessary nephrectomy.`,
    `Treating intraperitoneal bladder rupture with catheter drainage alone, which allows ongoing urinary ascites, peritonitis and metabolic derangement.`,
    `Attempting immediate open repair of a posterior urethral disruption in a fresh pelvic haematoma instead of suprapubic diversion and delayed urethroplasty.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Barocas DA, Boorjian SA, Alvarez RD, et al. Microhematuria: AUA/SUFU Guideline. J Urol. 2020;204(4):778–786.`,
    `Morey AF, Broghammer JA, Hollowell CMP, McKibben MJ, Souter L. Urotrauma Guideline 2020: AUA Guideline. J Urol. 2021;205(1):30–35.`,
    `European Association of Urology. EAU Guidelines on Urological Trauma. Arnhem: EAU Guidelines Office; updated annually.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `National Institute for Health and Care Excellence. Suspected cancer: recognition and referral (NICE guideline NG12). London: NICE; 2015, updated.`,
    `World Health Organization. WHO guideline on control and elimination of human schistosomiasis. Geneva: WHO; 2022.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old retired man who has smoked 20 cigarettes a day for 40 years has had two episodes of painless red urine with small clots over a month. He takes warfarin for atrial fibrillation and his INR is 2.6. Urine culture is negative. What is the most appropriate next step?`,
      options: [
        `Stop warfarin and repeat urinalysis in three months`,
        `Renal ultrasound alone, with cystoscopy only if it is abnormal`,
        `Flexible cystoscopy and CT urography`,
        `Urine cytology alone and review with the result`,
        `Reassure him that the bleeding is due to warfarin at a therapeutic INR`,
      ],
      correctAnswer: 2,
      explanation: `This is painless visible haematuria in a high-risk older smoker, so he needs the full evaluation: cystoscopy to examine the bladder and CT urography for the upper tract. A therapeutic INR does not explain haematuria; anticoagulants unmask underlying lesions. Ultrasound alone misses flat bladder tumours, carcinoma in situ and small upper tract tumours, so a normal scan would falsely reassure. Cytology has poor sensitivity for low-grade tumours and cannot replace cystoscopy. Delaying three months risks progression of a cancer.`,
    },
    {
      id: 'q2',
      question: `A 25-year-old builder is brought in after being trapped under a collapsed wall for six hours. His urine is dark brown. Dipstick shows 3+ blood, but microscopy shows no red cells. What is the most likely explanation?`,
      options: [
        `Myoglobinuria from rhabdomyolysis`,
        `Renal contusion with microscopic haematuria`,
        `Bladder rupture with extravasation`,
        `Post-streptococcal glomerulonephritis`,
        `Contamination of the specimen with oxidising agents`,
      ],
      correctAnswer: 0,
      explanation: `The dipstick detects the peroxidase-like activity of haem, so it is positive with free myoglobin or haemoglobin even when no red cells are present. A prolonged crush injury causes rhabdomyolysis and myoglobinuria, which threatens acute kidney injury and needs aggressive fluids and monitoring of creatine kinase and potassium. Renal contusion and bladder rupture would produce red cells on microscopy. Glomerulonephritis gives dysmorphic cells and casts. Contamination by oxidants is possible but far less likely in this clinical context.`,
    },
    {
      id: 'q3',
      question: `A 13-year-old boy from a riverine farming community in Ebonyi State complains of blood at the end of urination and burning micturition for several months. He swims in the local stream. Which investigation is most likely to confirm the diagnosis?`,
      options: [
        `Urine culture and sensitivity`,
        `Retrograde urethrography`,
        `CT urography`,
        `Early-morning urine for acid-fast bacilli`,
        `Microscopy of a filtered midday terminal urine specimen for ova`,
      ],
      correctAnswer: 4,
      explanation: `Terminal haematuria with dysuria in a school-age boy with freshwater contact in an endemic area is urinary schistosomiasis until proven otherwise. Egg excretion peaks around midday and is greatest in the last part of the stream, so filtration or centrifugation of a midday terminal specimen to look for eggs with a terminal spine confirms it. Culture is useful for bacterial infection but would not explain months of symptoms. CT urography and urethrography are unnecessary first steps. Tuberculosis is a rarer cause in this age group.`,
    },
    {
      id: 'q4',
      question: `A 19-year-old student has smoky brown urine ten days after a sore throat. Blood pressure is 160/100 mmHg and there is periorbital oedema. Which urinary finding best supports a glomerular source of haematuria?`,
      options: [
        `Small worm-like clots`,
        `Red cell casts and dysmorphic red cells`,
        `Isomorphic red cells and no proteinuria`,
        `Terminal haematuria`,
        `Calcium oxalate crystals`,
      ],
      correctAnswer: 1,
      explanation: `Red cell casts form when red cells entering the tubule are trapped in Tamm-Horsfall protein, so they are pathognomonic of a glomerular or tubular source; dysmorphic cells, especially acanthocytes, indicate passage through a damaged glomerular basement membrane. This picture fits post-streptococcal glomerulonephritis. Clots, particularly worm-like ones, point to a urological, often upper tract source. Isomorphic cells without protein suggest non-glomerular bleeding. Terminal haematuria suggests the bladder neck or prostate. Oxalate crystals suggest stone disease.`,
    },
    {
      id: 'q5',
      question: `A 34-year-old woman who has never smoked is found to have 6 red cells per high-power field on microscopy of a properly collected urine sample at a routine check. She has no symptoms, culture is negative and renal function is normal. According to the AUA/SUFU risk-based approach, what is the most appropriate management?`,
      options: [
        `CT urography and cystoscopy within two weeks`,
        `Urine cytology and cystoscopy`,
        `Immediate nephrology referral for renal biopsy`,
        `Repeat urinalysis within about six months, or ultrasound and cystoscopy after shared decision`,
        `No further action of any kind is needed`,
      ],
      correctAnswer: 3,
      explanation: `She is in the low-risk group: a woman under 50, never smoker, 3–10 red cells per high-power field and no other risk factors. The guideline recommends repeat urinalysis within about six months, or cystoscopy and renal ultrasound after shared decision-making; if the repeat is positive she moves to intermediate risk. CT urography and cystoscopy are for high-risk patients. Cytology is not part of routine low-risk evaluation. Biopsy is not indicated without proteinuria, hypertension or renal impairment. Doing nothing at all ignores the need for a repeat test.`,
    },
    {
      id: 'q6',
      question: `A 70-year-old man on the ward after transurethral resection of a bladder tumour is in severe suprapubic pain. His bladder is palpable to the umbilicus and the irrigation catheter has stopped draining, although the irrigation is still running. What should be done first?`,
      options: [
        `Stop the irrigation and perform a manual bladder washout with a bladder syringe to evacuate the clot`,
        `Increase the rate of irrigation to flush the catheter`,
        `Give intravenous tranexamic acid and observe`,
        `Insert a suprapubic catheter immediately`,
        `Book an urgent CT scan of the abdomen`,
      ],
      correctAnswer: 0,
      explanation: `This is clot retention with a blocked irrigating catheter and a distending bladder, which risks bladder rupture. The irrigation must be stopped and the clot evacuated by manual washout with a bladder syringe, changing to a larger three-way catheter if needed; if bleeding persists, return to theatre for clot evacuation and diathermy. Increasing irrigation into a blocked system worsens distension. Tranexamic acid may produce firmer clots. A suprapubic catheter does not solve a bladder full of clot. Imaging delays an urgent mechanical problem.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old motorcyclist hit a stationary truck at speed. He is alert, pulse 96/min and blood pressure 126/80 mmHg throughout. He has left loin bruising and his urine is dipstick positive for blood, with no visible haematuria. Which feature most strongly indicates that he needs contrast CT of the abdomen with a delayed phase?`,
      options: [
        `The presence of non-visible haematuria alone`,
        `His age`,
        `The rapid deceleration mechanism`,
        `The normal blood pressure`,
        `The absence of visible haematuria`,
      ],
      correctAnswer: 2,
      explanation: `In blunt trauma, imaging is indicated for visible haematuria, for non-visible haematuria with hypotension, and for rapid deceleration injuries or major associated injuries regardless of the urine. A high-speed collision is a deceleration mechanism that can tear the renal pedicle or pelviureteric junction, sometimes without any haematuria. Non-visible haematuria alone in a stable adult does not mandate imaging. A normal blood pressure and the absence of visible haematuria are reassuring, not indications. Age is irrelevant here.`,
    },
    {
      id: 'q8',
      question: `CT of a stable 35-year-old man after a fall shows a right renal laceration 2 cm deep that extends into the collecting system with contrast extravasation in the delayed phase. There is no active arterial bleeding and the contralateral kidney is normal. What is the AAST grade and the most appropriate initial management?`,
      options: [
        `Grade II; discharge with oral analgesia`,
        `Grade III; immediate renal exploration`,
        `Grade V; nephrectomy`,
        `Grade III; percutaneous nephrostomy`,
        `Grade IV; non-operative management with observation and repeat imaging`,
      ],
      correctAnswer: 4,
      explanation: `A laceration into the collecting system with urinary extravasation is grade IV in the AAST scale. In a haemodynamically stable patient, grade IV injuries are managed non-operatively with close observation, analgesia, antibiotics according to policy and repeat CT if complications develop (many centres re-image grade IV injuries at about 48–72 hours); a persistent urinoma is treated with a stent and drainage. Grade III lacks collecting system injury, and grade V describes hilar avulsion or a shattered kidney. Exploration or nephrectomy in a stable patient risks needless loss of the kidney.`,
    },
    {
      id: 'q9',
      question: `At laparotomy for a splenic injury after a road traffic crash in a hospital without CT, the surgeon finds a non-expanding, non-pulsatile left perirenal haematoma. The patient is now stable after splenectomy. What is the most appropriate action regarding the kidney?`,
      options: [
        `Open Gerota's fascia to inspect the kidney`,
        `Perform left nephrectomy to prevent delayed bleeding`,
        `Place a drain in the perirenal haematoma`,
        `Leave the haematoma undisturbed and confirm the contralateral kidney with a one-shot IVU`,
        `Ligate the left renal artery`,
      ],
      correctAnswer: 3,
      explanation: `A stable, non-expanding perirenal haematoma should be left alone because Gerota's fascia provides tamponade, and opening it often leads to uncontrollable bleeding and unnecessary nephrectomy. Where CT was not done, a one-shot intravenous urogram on the table confirms that both kidneys function and shows gross extravasation, which guides later care. Draining a closed haematoma introduces infection. Nephrectomy and arterial ligation sacrifice a kidney that would probably heal. Exploration is reserved for expanding or pulsatile haematomas or instability.`,
    },
    {
      id: 'q10',
      question: `A 32-year-old woman develops right flank pain, fever and a rising creatinine four days after a difficult caesarean hysterectomy for a ruptured uterus. Her abdominal drain is producing large volumes of clear fluid. The drain fluid creatinine is many times her serum creatinine. CT shows a urinoma near the right distal ureter. What is the best initial management?`,
      options: [
        `Immediate laparotomy and ureteric reimplantation`,
        `Percutaneous nephrostomy or attempted ureteric stenting, with later definitive repair if needed`,
        `Remove the drain and observe`,
        `Right nephrectomy`,
        `Intravenous antibiotics alone`,
      ],
      correctAnswer: 1,
      explanation: `A drain fluid creatinine far above serum creatinine confirms urine, and the picture is a delayed iatrogenic distal ureteric injury with sepsis. The safe first step is urinary diversion by percutaneous nephrostomy or an attempted retrograde or antegrade stent, which may be definitive for a partial injury, with drainage of the urinoma. Early open reimplantation in a septic, inflamed pelvis risks failure; definitive repair is planned later if needed. Removing the drain or giving antibiotics alone ignores the leak, and nephrectomy is unwarranted.`,
    },
    {
      id: 'q11',
      question: `During an abdominal hysterectomy, the left ureter is found transected 3 cm above the ureterovesical junction, with a 4 cm gap after debridement. The patient is stable. Which repair is most appropriate?`,
      options: [
        `Ligation of the ureter and later nephrostomy`,
        `Ureteric reimplantation into the bladder with a psoas hitch`,
        `Ileal ureter replacement`,
        `Transureteroureterostomy to the right ureter`,
        `Primary end-to-end ureteroureterostomy under tension`,
      ],
      correctAnswer: 1,
      explanation: `Injuries of the lower ureter close to the bladder are best treated by ureteric reimplantation, and a psoas hitch brings the bladder up to bridge a moderate gap without tension, over a stent with drainage. End-to-end anastomosis under tension is prone to leakage and stricture, and distal stumps have a poor blood supply. Transureteroureterostomy risks the normal ureter and is reserved for selected mid-ureteric losses. Ileal replacement is for very long defects. Ligation is a damage-control option only for unstable patients.`,
    },
    {
      id: 'q12',
      question: `A 40-year-old man with a pelvic fracture after a crash has visible haematuria. There is no blood at the meatus and a urethral catheter passes easily. Which investigation is most appropriate to assess for bladder injury?`,
      options: [
        `Abdominal ultrasound`,
        `Portal venous phase CT with the catheter clamped`,
        `Intravenous urography`,
        `Flexible cystoscopy in the emergency department`,
        `Retrograde cystography with at least 300–350 mL of contrast, by conventional or CT technique`,
      ],
      correctAnswer: 4,
      explanation: `Visible haematuria with a pelvic fracture is an absolute indication for retrograde cystography. The bladder must be actively filled with at least 300–350 mL of dilute contrast, and conventional cystography needs a post-drainage film; CT cystography is equally accurate. Passive filling by clamping the catheter during a routine CT produces false negatives because small tears do not leak at low pressure. Ultrasound and intravenous urography are insensitive for bladder rupture. Cystoscopy is not the diagnostic test in acute trauma.`,
    },
    {
      id: 'q13',
      question: `A cystogram in a patient with a pelvic fracture shows flame-shaped extravasation of contrast confined to the perivesical space around the bladder base. The bladder neck is intact, there are no bone fragments in the bladder and no rectal injury, and he does not need pelvic fixation. What is the most appropriate management?`,
      options: [
        `Catheter drainage for about 10–14 days, then a cystogram before removing the catheter`,
        `Immediate laparotomy and two-layer repair`,
        `Laparoscopic repair of the bladder dome`,
        `Suprapubic catheter with open drainage of the pelvic haematoma`,
        `No catheter; observe for spontaneous healing`,
      ],
      correctAnswer: 0,
      explanation: `Flame-shaped extravasation confined to the pelvis is an extraperitoneal rupture. Uncomplicated extraperitoneal rupture heals with catheter drainage for about 10–14 days, confirmed by a cystogram before catheter removal. Surgery is reserved for complicated cases: bladder neck injury, bone fragments, rectal or vaginal injury, persistent leak, or when the patient is undergoing laparotomy or internal fixation anyway. Dome repair is for intraperitoneal rupture. Opening the pelvic haematoma risks bleeding and infection, and no drainage at all allows ongoing extravasation.`,
    },
    {
      id: 'q14',
      question: `A 30-year-old man was kicked in the lower abdomen during a fight after drinking heavily. Twelve hours later he has abdominal distension, lower abdominal tenderness, visible haematuria and a raised urea and creatinine. Cystography shows contrast outlining loops of bowel and the paracolic gutters. What is the most appropriate treatment?`,
      options: [
        `Urethral catheter drainage for two weeks`,
        `Haemodialysis for acute kidney injury`,
        `Laparotomy and repair of the bladder in two layers`,
        `Suprapubic catheter alone`,
        `Angioembolisation of the internal iliac arteries`,
      ],
      correctAnswer: 2,
      explanation: `A blow to a full bladder causes intraperitoneal rupture at the dome, and contrast outlining bowel loops and paracolic gutters confirms it. Intraperitoneal ruptures need surgical repair, usually a two-layer closure through a lower midline laparotomy with washout and catheter drainage. The rising urea and creatinine reflect reabsorption of urine from the peritoneum, not intrinsic renal failure, so dialysis is not the answer. Catheter drainage alone, by either route, rarely seals an intraperitoneal tear. Embolisation treats bleeding, not a leak.`,
    },
    {
      id: 'q15',
      question: `A 24-year-old man with an unstable pelvic fracture after a motorcycle crash has blood at the urethral meatus and cannot void. His bladder is palpable. He is stable after resuscitation. What is the most appropriate immediate step?`,
      options: [
        `Pass a 16 Ch Foley catheter with firm pressure`,
        `Immediate open primary repair of the urethra`,
        `Pass a urethral catheter over a guidewire blindly`,
        `Retrograde urethrogram, then suprapubic cystostomy if there is a disruption`,
        `Observe until he voids spontaneously`,
      ],
      correctAnswer: 3,
      explanation: `Blood at the meatus with an unstable pelvic fracture and retention indicates a likely posterior urethral injury. A retrograde urethrogram defines partial or complete disruption, and urinary drainage is then established with a suprapubic cystostomy placed high in the midline. Forceful or blind catheterisation can convert a partial tear into a complete one and infect the pelvic haematoma. Immediate open repair in a fresh pelvic haematoma increases incontinence and erectile dysfunction. Observation leaves a distended bladder undrained.`,
    },
    {
      id: 'q16',
      question: `A 26-year-old man had a suprapubic cystostomy for a complete pelvic fracture urethral injury. He is now ambulant and his pelvic fracture has healed. What is the most appropriate definitive management and its usual timing?`,
      options: [
        `Urethral dilatation starting at two weeks`,
        `Permanent suprapubic catheter`,
        `Optical urethrotomy at one week`,
        `Immediate open urethroplasty while still in hospital`,
        `Delayed anastomotic urethroplasty about three months after injury, after combined urethrography`,
      ],
      correctAnswer: 4,
      explanation: `Complete posterior urethral disruption heals with a fibrous gap. The standard definitive treatment is delayed anastomotic urethroplasty through a perineal approach about three months after injury, once the haematoma has resolved, after combined antegrade and retrograde urethrography defines the gap. Excision of scar and tension-free anastomosis gives durable results. Dilatation and urethrotomy cannot bridge a complete obliterative defect and often fail. Early open repair is avoided. A permanent suprapubic catheter is unnecessary for a reconstructable injury.`,
    },
    {
      id: 'q17',
      question: `A 22-year-old man slipped and fell astride a gutter edge. He has a perineal haematoma shaped like a butterfly that extends onto the scrotum but not into the thighs, and blood at the meatus. Which structure is most likely injured?`,
      options: [
        `Bulbar urethra with breach of Buck's fascia, blood contained by Colles' fascia`,
        `Membranous urethra with the haematoma above the urogenital diaphragm`,
        `Penile urethra with intact Buck's fascia`,
        `Bladder neck`,
        `Prostatic urethra`,
      ],
      correctAnswer: 0,
      explanation: `A straddle injury crushes the bulbar urethra against the pubic arch. When Buck's fascia is breached, blood and urine spread deep to Colles' fascia, producing a butterfly perineal haematoma that extends to the scrotum and abdominal wall but not the thighs, because Colles' fascia attaches to the fascia lata. With Buck's fascia intact the haematoma is confined to the penile shaft. Membranous, prostatic and bladder neck injuries are associated with pelvic fractures and produce pelvic rather than perineal haematoma.`,
    },
    {
      id: 'q18',
      question: `A 28-year-old woman, 30 weeks pregnant, has right loin pain and microscopic haematuria. She is afebrile. Which is the most appropriate first imaging test?`,
      options: [
        `CT urography`,
        `Intravenous urography`,
        `Plain abdominal radiograph`,
        `Renal and bladder ultrasound`,
        `Retrograde pyelography`,
      ],
      correctAnswer: 3,
      explanation: `In pregnancy, ultrasound is the first-line imaging for haematuria and suspected stones because it involves no ionising radiation or contrast. Physiological dilatation of the collecting system, more marked on the right, must be interpreted carefully. MRI without gadolinium is used if more detail is needed, and low-dose CT only if other tests are inconclusive and the diagnosis matters. CT urography and intravenous urography involve radiation and contrast. A plain film adds radiation and little information. Retrograde studies are invasive.`,
    },
    {
      id: 'q19',
      question: `A 7-year-old boy fell off a low wall onto his side and has visible haematuria out of proportion to the minor injury. He is stable. Ultrasound shows a markedly dilated renal pelvis with thin cortex on the injured side. What is the most likely explanation?`,
      options: [
        `Grade V renal injury from the fall`,
        `Pre-existing pelviureteric junction obstruction revealed by minor trauma`,
        `Post-streptococcal glomerulonephritis`,
        `Bladder rupture`,
        `Acute ureteric injury from the fall`,
      ],
      correctAnswer: 1,
      explanation: `Children's kidneys are more vulnerable to trauma, and a pre-existing anomaly such as pelviureteric junction obstruction, hydronephrosis or a Wilms tumour can present with haematuria after trivial injury. A dilated pelvis with thinned cortex indicates long-standing obstruction rather than acute injury. Haematuria out of proportion to the mechanism should prompt this search. A grade V injury needs major force. Glomerulonephritis does not follow trauma. Bladder rupture and ureteric injury from a minor fall are very unlikely and would not cause these ultrasound findings.`,
    },
    {
      id: 'q20',
      question: `A 58-year-old man who completed pelvic radiotherapy for prostate cancer three years ago has recurrent heavy haematuria. Cystoscopy shows diffuse telangiectatic bleeding without a tumour, and diathermy has failed. Renal function is normal. Which is the most appropriate next step?`,
      options: [
        `Intravesical formalin`,
        `Radical cystectomy`,
        `Continuous bladder irrigation with 1% alum`,
        `Bilateral nephrostomies`,
        `Internal iliac artery embolisation`,
      ],
      correctAnswer: 2,
      explanation: `This is radiation cystitis refractory to washout and diathermy. The escalation ladder next offers intravesical alum, usually 1% by continuous irrigation, which does not need anaesthesia; caution is needed in renal failure because of aluminium absorption. Hyperbaric oxygen is also useful where available. Formalin is effective but painful, toxic and given under anaesthesia after excluding vesicoureteric reflux. Embolisation, nephrostomies and cystectomy are later steps when less invasive treatments fail.`,
    },
    {
      id: 'q21',
      question: `A 35-year-old man felt a crack and lost his erection during vigorous intercourse. The penis is swollen, bruised and deviated, and he has blood at the meatus. What is the most appropriate management?`,
      options: [
        `Cold compresses, analgesia and observation`,
        `Aspiration of the haematoma`,
        `Oral phosphodiesterase inhibitors to maintain erections`,
        `Early surgical exploration, repair of the tunica albuginea and assessment and repair of the urethra`,
        `Delayed urethroplasty at three months`,
      ],
      correctAnswer: 3,
      explanation: `This is a penile fracture, a tear of the tunica albuginea, and blood at the meatus suggests an associated urethral injury. Early surgical repair of the tunica, with urethral assessment and repair of any tear, gives better erectile function and less curvature than conservative management. Observation and aspiration leave the tear unrepaired and risk curvature, plaques and erectile dysfunction. Phosphodiesterase inhibitors would worsen the bleeding. Delayed urethroplasty is used for posterior or blunt anterior strictures, not acute penile fracture.`,
    },
    {
      id: 'q22',
      question: `A 23-year-old man with sickle cell disease has painless visible haematuria during a mild crisis. Ultrasound shows normal-sized kidneys without a mass and urine culture is negative. What is the most likely cause and appropriate initial management?`,
      options: [
        `Renal cell carcinoma; refer for nephrectomy`,
        `Renal papillary necrosis; hydration, rest and treatment of the crisis`,
        `Schistosomiasis; praziquantel`,
        `IgA nephropathy; renal biopsy`,
        `Bladder cancer; urgent cystectomy`,
      ],
      correctAnswer: 1,
      explanation: `Sickling in the hypoxic, hypertonic renal medulla causes papillary ischaemia and necrosis, a common cause of haematuria in sickle cell disease and trait. Management is usually conservative with hydration, rest, analgesia and treatment of the crisis; heavy bleeding may need transfusion or selective embolisation, and nephrectomy is rarely justified. A mass would raise concern for renal medullary carcinoma, but none was seen. Schistosomiasis, IgA nephropathy and bladder cancer are possible in principle but do not fit this setting as well.`,
    },
    {
      id: 'q23',
      question: `A 40-year-old man with a stab wound to the left flank is hypotensive despite 2 litres of crystalloid and 2 units of blood. FAST shows no intraperitoneal fluid, but there is a large, expanding left retroperitoneal haematoma at laparotomy. What is the most appropriate step?`,
      options: [
        `Close the abdomen and arrange CT`,
        `Pack the abdomen and transfer for angioembolisation`,
        `Place a ureteric stent`,
        `Insert a drain and observe`,
        `Explore the kidney, ideally with vascular control first, proceeding to repair or nephrectomy`,
      ],
      correctAnswer: 4,
      explanation: `Haemodynamic instability unresponsive to resuscitation and an expanding retroperitoneal haematoma are absolute indications for renal exploration. Many surgeons obtain vascular control before opening Gerota's fascia, then perform renorrhaphy, partial nephrectomy or nephrectomy according to the injury and the patient's physiology. CT and angioembolisation are for stable or responding patients; transfer of an unstable patient is dangerous. Stenting does not control haemorrhage, and drainage with observation allows ongoing bleeding.`,
    },
    {
      id: 'q24',
      question: `A 52-year-old woman has been treated three times in six months for "cystitis" with visible haematuria, but every urine culture has been negative. She smoked for 25 years. Ultrasound of the kidneys and bladder is normal. What is the most appropriate next step?`,
      options: [
        `Cystoscopy and CT urography`,
        `A further course of antibiotics for six weeks`,
        `Repeat ultrasound in six months`,
        `Urine cytology alone`,
        `Referral to gynaecology`,
      ],
      correctAnswer: 0,
      explanation: `Recurrent visible haematuria with negative cultures in a 52-year-old smoker is a cancer warning, and repeated treatment for presumed cystitis is a common cause of delayed bladder cancer diagnosis in women. She needs cystoscopy and CT urography. A normal ultrasound does not exclude flat tumours, carcinoma in situ or small upper tract tumours. More antibiotics without infection delays diagnosis. Cytology is insensitive for low-grade tumours and cannot replace cystoscopy. A gynaecological source should be considered but does not replace urological evaluation.`,
    },
    {
      id: 'q25',
      question: `Six days after an abdominal hysterectomy, a 46-year-old woman notices continuous watery leakage from the vagina while still voiding normally. A three-swab test with methylene blue instilled into the bladder shows the top swab wet but not blue. What is the most likely diagnosis?`,
      options: [
        `Vesicovaginal fistula`,
        `Stress urinary incontinence`,
        `Ureterovaginal fistula`,
        `Urethrovaginal fistula`,
        `Vaginal vault infection with discharge`,
      ],
      correctAnswer: 2,
      explanation: `Continuous watery leakage soon after hysterectomy with normal voiding suggests a fistula. Methylene blue in the bladder stains the swabs in a vesicovaginal fistula; a wet but unstained top swab indicates urine coming from the ureter, a ureterovaginal fistula, which CT urography or retrograde pyelography confirms. Normal voiding shows the bladder still fills from the other ureter. Urethrovaginal fistula would stain the lowest swab blue. Stress incontinence is intermittent with effort. Vault discharge would not be clear and continuous urine.`,
    },
  ],
};

export default article;
