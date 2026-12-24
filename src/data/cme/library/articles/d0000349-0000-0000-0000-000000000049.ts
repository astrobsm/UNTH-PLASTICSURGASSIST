import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Urological Emergencies: Recognition and Management`,

  overview: `It is a Saturday night in the emergency room. A 68-year-old retired teacher has not passed urine for fourteen hours and is restless with a tender suprapubic mass. In the next cubicle a 15-year-old boy with sudden left scrotal pain since early morning has vomited twice; his mother thought it was "a hernia" and took him to a patent medicine store first. A 24-year-old man with sickle cell anaemia arrives with a painful erection that began the previous evening. A 52-year-old diabetic trader has a swollen, foul-smelling scrotum with a black patch on the skin, and a motorcyclist with a fractured pelvis has blood at the urethral meatus. Each of these patients has a urological emergency, and in each the outcome depends far more on what the first doctor does in the first hour than on anything the consultant urologist does later.

A **urological emergency** is a condition of the genitourinary tract in which delay in recognition or treatment threatens life, a kidney, a testis, the penis or long-term urinary and sexual function. Some threaten life (urosepsis from an obstructed infected kidney, Fournier gangrene, major renal haemorrhage). Others threaten an organ within hours (testicular torsion, ischaemic priapism, paraphimosis). Others cause intense suffering that must be relieved promptly even though they are rarely fatal (acute urinary retention, ureteric colic). Trauma to the kidney, ureter, bladder, urethra and external genitalia forms a fourth group that the general surgeon and the emergency physician meet far more often than the urologist.

In Nigerian teaching hospitals these conditions are seen every day. Acute urinary retention from benign prostatic hyperplasia, carcinoma of the prostate and urethral stricture is among the commonest reasons for an emergency surgical consultation in adult men. Sickle cell disease makes ischaemic priapism a condition of young men and boys rather than of elderly men on vasoactive drugs. Fournier gangrene is reported regularly from Nigerian centres, often in men who present late after self-medication. Road traffic crashes, especially motorcycle crashes, produce pelvic fractures with bladder and urethral injuries. Late presentation, limited access to computed tomography and interventional radiology, and out-of-pocket payment shape what is possible, and a good surgeon must know both the ideal pathway and the safe alternative.

This lecture is organised around clinical problems. It begins with general principles and applied anatomy, then deals with retention, the obstructed kidney, the acute scrotum, priapism and other penile emergencies, Fournier gangrene, urosepsis and haematuria, and trauma to each part of the urinary tract. It ends with special groups and practice in resource-limited settings. Throughout, the emphasis is on recognition at the bedside, the investigations that change management, and the steps a junior doctor must take before the specialist arrives.`,

  learningObjectives: [
    `Define a urological emergency and classify the common emergencies by the threat they pose to life, organ or function, and triage them correctly in the emergency room.`,
    `Assess and manage acute and acute-on-chronic urinary retention, including safe urethral and suprapubic catheterisation, recognition of post-obstructive diuresis, and planning a trial without catheter.`,
    `Diagnose ureteric colic, choose appropriate imaging and analgesia, identify the indications for urgent decompression, and manage the obstructed infected kidney as a life-threatening emergency.`,
    `Differentiate testicular torsion from its mimics using history, examination and the TWIST score, and explain why exploration must never be delayed for imaging when torsion is likely.`,
    `Distinguish ischaemic from non-ischaemic priapism, and outline the stepwise management of ischaemic priapism including corporal aspiration, intracavernosal phenylephrine and shunt surgery, with particular reference to sickle cell disease.`,
    `Recognise Fournier gangrene early, describe its resuscitation, antimicrobial therapy and radical debridement, and plan reconstruction.`,
    `Grade renal injury using the AAST scale and describe the indications for imaging, non-operative management, angioembolisation and exploration.`,
    `Recognise and manage injuries of the ureter, bladder and urethra, including the role of CT cystography, retrograde urethrography and suprapubic cystostomy.`,
    `Adapt the management of urological emergencies to children, pregnant women, the elderly and resource-limited hospitals.`,
  ],

  sections: [
    {
      title: `General Principles and Triage`,
      content: `Urological emergencies share a small number of mechanisms: **obstruction** (of the bladder outlet or of the upper tract), **ischaemia** (of the testis, the corpora cavernosa or the glans), **infection** (especially infection behind an obstruction and necrotising soft tissue infection), **haemorrhage** and **trauma**. Thinking in terms of mechanism helps the junior doctor to predict what will happen if nothing is done, and therefore how fast to act.

| Category | Examples | Main threat | Target time to definitive action |
| --- | --- | --- | --- |
| Life-threatening | Obstructed infected kidney, emphysematous pyelonephritis, Fournier gangrene, major renal haemorrhage | Septic or haemorrhagic shock, death | Resuscitate now; drain or debride within hours |
| Organ-threatening | Testicular torsion, ischaemic priapism, paraphimosis with glans compromise | Loss of testis, erectile function or glans | Minutes to a few hours |
| Function-threatening | Penile fracture, urethral injury, intraperitoneal bladder rupture, iatrogenic ureteric injury | Stricture, fistula, erectile dysfunction, renal loss | Same day or next available list |
| Symptom-driven | Acute urinary retention, uncomplicated ureteric colic, clot retention | Pain, renal impairment if neglected | Relief within the first hour |

The first assessment follows the familiar ABCDE approach. Shock in a patient with a urological complaint is septic until proven otherwise, unless there has been trauma. The quick sequential organ failure assessment (qSOFA: respiratory rate of 22 or more, altered mentation, systolic blood pressure of 100 mmHg or less) is a useful bedside prompt, but its absence does not exclude sepsis, and the Surviving Sepsis Campaign 2021 guideline advises against using qSOFA alone as a screening tool; an early warning score, SIRS criteria and clinical judgement are used alongside it.`,
      subsections: [
        {
          title: `The focused urological history`,
          content: `The history should establish the onset and character of pain, the voiding pattern before the event, the last time urine was passed, visible haematuria and clots, fever and rigors, and previous urological procedures, catheters, stones or strictures. Ask specifically about drugs: anticholinergics, tricyclic antidepressants, antihistamine cold remedies and opioids precipitate retention; intracavernosal injections, phosphodiesterase-5 inhibitors, trazodone, antipsychotics and cannabis or cocaine are associated with priapism. In Nigeria a large proportion of patients take herbal remedies or antibiotics bought from patent medicine stores before attending hospital, and this both delays presentation and partly treats infection, masking fever.

Ask about diabetes, sickle cell disease, HIV infection, chronic kidney disease and anticoagulants. In women, record the last menstrual period and pregnancy status before any imaging involving radiation.`,
        },
        {
          title: `The focused examination`,
          content: `Examine the abdomen for a palpable bladder (dull to percussion, arising from the pelvis, cannot get below it) and for renal angle tenderness or a loin mass. Always examine the external genitalia in any male with abdominal, groin or scrotal pain: torsion of the testis is missed most often in boys who complain of lower abdominal pain and are never undressed. Retract the foreskin and always replace it. Perform a digital rectal examination when it will change management (prostate size and consistency, a high-riding prostate after pelvic trauma, perianal sources of Fournier gangrene), but never before the external genitalia and the meatus have been inspected after trauma.`,
        },
        {
          title: `Investigations common to most emergencies`,
          content: `- **Urinalysis** with dipstick and microscopy: leucocytes and nitrites suggest infection; blood supports stone or trauma but its absence does not exclude either.
- **Urine culture** before antibiotics wherever possible.
- **Full blood count, urea, electrolytes and creatinine**: obstruction of a single functioning kidney or bilateral obstruction causes acute kidney injury and hyperkalaemia.
- **Blood cultures and lactate** when sepsis is suspected.
- **Blood glucose**: undiagnosed diabetes is common in Fournier gangrene and emphysematous infection.
- **Haemoglobin electrophoresis or sickling test** in young men with priapism if the genotype is unknown.
- **Imaging** chosen for the question: bedside ultrasound for bladder volume and hydronephrosis, non-contrast CT for stones, contrast CT with delayed phase for renal trauma, retrograde urethrography for urethral injury, and CT or conventional cystography for bladder injury.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `A few anatomical facts explain most of the clinical features and the operative principles of urological emergencies.

The **kidneys** lie retroperitoneally within Gerota fascia, protected by the lower ribs, the paraspinal muscles and perirenal fat. Gerota fascia contains renal bleeding and provides tamponade, which is why most renal injuries stop bleeding without surgery and why opening a stable perirenal haematoma at laparotomy can turn a salvageable kidney into a nephrectomy. The renal artery is an end artery; its segmental branches do not anastomose, so a segmental arterial injury produces a wedge-shaped infarct. The intima of the renal artery is less elastic than the media and adventitia, so a deceleration injury stretches the vessel and tears the intima, producing thrombosis with little external bleeding.

The **ureter** has three natural narrowings where stones lodge: the pelviureteric junction, the crossing of the iliac vessels at the pelvic brim, and the vesicoureteric junction, which is the narrowest. Its blood supply is segmental, from the renal artery above, the gonadal, aortic and iliac branches in the middle, and the vesical arteries below, running in the adventitia. Stripping the adventitia during surgery devascularises the ureter and leads to delayed necrosis and fistula. The pelvic ureter passes beneath the uterine artery ("water under the bridge") two centimetres lateral to the cervix, the site of most gynaecological injuries.

The **bladder** is an extraperitoneal organ, but its dome is covered by peritoneum. When full it rises into the abdomen and the dome becomes the weakest point; a blow to a distended bladder ruptures the dome into the peritoneal cavity. Pelvic fractures, in contrast, tear the extraperitoneal bladder base or anterolateral wall, either directly with bone fragments or by shearing of the pelvic ligaments.

The **male urethra** is divided into the posterior urethra (prostatic and membranous) and the anterior urethra (bulbar and penile). The membranous urethra, fixed within the urogenital diaphragm and attached to the puboprostatic ligaments, is torn when the pelvic ring is disrupted. The bulbar urethra is crushed against the inferior pubic arch in straddle injuries. Extravasation follows fascial planes: when Buck fascia is intact, blood is confined to the penile shaft; when Buck fascia is breached, blood spreads deep to Colles fascia, which is continuous with Scarpa fascia of the abdominal wall and attached to the fascia lata below the inguinal ligament and the posterior border of the perineal membrane, producing the classical **butterfly perineal haematoma** that does not extend into the thighs.`,
      subsections: [
        {
          title: `The testis and its coverings`,
          content: `The testis is normally anchored posteriorly where the tunica vaginalis is reflected. In the **bell-clapper deformity** the tunica vaginalis invests the whole testis and the distal cord, so the testis hangs horizontally and can rotate within the tunica (intravaginal torsion). The anomaly is usually bilateral, which is why the contralateral testis must be fixed at operation. In the neonate the tunica is not yet adherent to the scrotal wall and the whole testis and tunica can twist together (extravaginal torsion).

Testicular venous drainage is obstructed first as the cord twists, followed by arterial occlusion; the degree of twist (from 180 to more than 720 degrees) and the duration together determine whether the testis survives.`,
        },
        {
          title: `The corpora and erection physiology`,
          content: `The two corpora cavernosa are enclosed in the tunica albuginea, a dense bilayered sheath that is about 2 mm thick when flaccid and thins to about 0.25–0.5 mm during erection. Erection follows relaxation of cavernosal smooth muscle, arterial inflow and compression of the subtunical venules against the tunica (veno-occlusion). Detumescence depends on smooth muscle contraction driven by noradrenaline acting on alpha-1 receptors, which is why an alpha-agonist such as phenylephrine is the drug of choice for ischaemic priapism.

In **ischaemic priapism** venous outflow fails; the trapped blood becomes hypoxic, hypercapnic and acidotic. Progressive ischaemia causes smooth muscle oedema, then necrosis and, ultimately, corporal fibrosis. The corpus spongiosum and glans have separate drainage and usually remain soft, a useful clinical sign. In **non-ischaemic priapism** an arteriocavernosal fistula, usually after perineal or penile trauma, delivers unregulated arterial blood; the corpora are well oxygenated and there is no ischaemic injury.`,
        },
        {
          title: `Fascial planes of the perineum`,
          content: `Fournier gangrene spreads along Colles fascia in the perineum, Dartos fascia in the scrotum and penis, and Scarpa fascia on the anterior abdominal wall, and may reach the axillae. The testes usually survive because their blood supply (the testicular artery from the aorta) runs in the spermatic cord, separate from the infected superficial fascia; the scrotal skin dies because its supply from the external pudendal and perineal vessels runs within the infected planes. Infection originating from a perianal source may track into the ischiorectal fossa and behind the rectum, explaining why digital rectal examination and proctoscopy are part of the assessment.`,
        },
      ],
    },
    {
      title: `Acute Urinary Retention`,
      content: `**Acute urinary retention (AUR)** is the sudden, painful inability to pass urine with a palpable or percussible bladder. It must be distinguished from **chronic retention**, in which the bladder is distended and often painless with a large post-void residual (conventionally more than 300 mL), and from **acute-on-chronic retention**, in which a patient with chronic retention suddenly cannot void and develops pain. **High-pressure chronic retention** is chronic retention with raised detrusor pressure, bilateral hydronephrosis and impaired renal function; it carries the risk of post-obstructive diuresis after drainage.

AUR is predominantly a condition of older men. In Nigeria the commonest causes in men are benign prostatic hyperplasia, carcinoma of the prostate and urethral stricture, the last often following urethritis or trauma. Many men with prostate cancer in Nigerian series first present with retention, frequently with advanced disease.

| Group | Causes |
| --- | --- |
| Obstructive, male | Benign prostatic hyperplasia, carcinoma of the prostate, urethral stricture, bladder neck stenosis, meatal stenosis, phimosis, urethral stone, blood clot |
| Obstructive, female | Pelvic mass (fibroids, ovarian tumour), retroverted gravid uterus in early pregnancy, urethral diverticulum, prolapse, vulval oedema after delivery |
| Neurogenic | Spinal cord injury or compression, cauda equina syndrome, multiple sclerosis, diabetic cystopathy, epidural or spinal anaesthesia |
| Drugs | Anticholinergics, tricyclic antidepressants, antihistamines, opioids, sympathomimetic decongestants, alcohol excess |
| Other precipitants | Constipation, postoperative pain, immobility, urinary tract infection, herpes simplex infection, psychogenic (diagnosis of exclusion) |

Precipitated retention (after surgery, anaesthesia, constipation or a drug) has a better prognosis for a successful trial without catheter than spontaneous retention.`,
      subsections: [
        {
          title: `Assessment`,
          content: `Confirm the diagnosis clinically and, where available, with a bladder scanner or ultrasound. Examine the abdomen, external genitalia, meatus, perineum and rectum, and perform a focused neurological examination: perianal sensation, anal tone and lower limb power and reflexes. New retention with back pain, saddle anaesthesia or leg weakness is **cauda equina syndrome** until proved otherwise and needs urgent MRI and neurosurgical referral, not just a catheter.

Check urea, electrolytes and creatinine in all patients. Prostate-specific antigen is unreliable immediately after retention, catheterisation or infection, and is better measured some weeks later unless the clinical picture strongly suggests metastatic prostate cancer.`,
        },
        {
          title: `Urethral catheterisation technique`,
          content: `1. Explain the procedure and obtain consent; use full aseptic technique.
2. Use a 12–16 Fr Foley catheter in most adults; larger, stiffer or coudé catheters are used when prostatic obstruction resists a standard catheter, and a three-way 20–24 Fr catheter is used for clot retention.
3. Instil 10–15 mL of lidocaine gel into the urethra and wait several minutes for it to act.
4. In men, hold the penis upright to straighten the penile urethra and advance gently; resistance at the external sphincter usually yields to steady pressure and a request to the patient to breathe slowly.
5. Inflate the balloon only after urine flows, and only after advancing the catheter to its hub, so that the balloon is not inflated in the urethra.
6. Record the volume drained in the first 15 minutes (the residual volume): it confirms the diagnosis and guides the risk of post-obstructive diuresis.
7. Replace the foreskin over the glans.

Never force a catheter. Repeated forceful attempts create a false passage, urethral bleeding and later stricture. If one or two gentle attempts by an experienced person fail, proceed to suprapubic catheterisation.

A related emergency is the **catheter whose balloon will not deflate**. Check that the valve and inflation channel are not kinked, and try cutting the inflation arm proximal to the valve. If that fails, the balloon can be punctured by passing a fine guidewire (for example from a central venous catheter set) up the cut inflation channel, or by a needle passed suprapubically under ultrasound guidance with the bladder partly filled. Never instil ether or other solvents into the balloon, and check afterwards (by cystoscopy where possible) that no balloon fragments remain to form a bladder stone.`,
        },
        {
          title: `Suprapubic catheterisation`,
          content: `Suprapubic catheterisation is indicated when urethral catheterisation fails or is contraindicated (suspected urethral injury, known dense stricture, acute prostatitis). Percutaneous insertion requires a distended, palpable bladder, ideally confirmed by ultrasound, and should be placed about two finger-breadths above the pubic symphysis in the midline, with a preliminary aspiration with a needle to confirm urine. Previous lower abdominal surgery, which may leave bowel adherent anterior to the bladder, is a relative contraindication to blind insertion; ultrasound guidance or an open cystostomy is safer. In many Nigerian hospitals a trocar suprapubic cystostomy or an open cystostomy under local anaesthesia is the standard method, and every surgical trainee should be competent in both.`,
        },
        {
          title: `Post-obstructive diuresis and haematuria`,
          content: `After relief of high-pressure chronic retention, some patients pass very large volumes of urine because of accumulated urea, retained salt and water, and a temporary concentrating defect of the renal tubules. A practical definition is urine output of more than 200 mL per hour for two consecutive hours, or more than 3 L in 24 hours. Most of this is physiological and self-limiting, but a minority develop pathological diuresis with hypovolaemia, hyponatraemia or hypernatraemia and hypokalaemia.

Monitor hourly urine output, lying and standing blood pressure, weight and daily electrolytes. Encourage oral fluids; if intravenous fluid is required, replace a proportion of the output (often about half to two-thirds) with isotonic fluid, rather than chasing the output millilitre for millilitre, which perpetuates the diuresis.

Mild haematuria after rapid decompression is common and usually settles. There is no good evidence that slow or intermittent decompression (clamping) reduces haematuria or hypotension, and most guidelines now recommend complete drainage.`,
        },
        {
          title: `Trial without catheter and definitive care`,
          content: `For men with AUR from benign prostatic enlargement, an alpha-blocker (for example tamsulosin 0.4 mg orally once daily) started at the time of catheterisation and continued for at least two to three days before removing the catheter increases the chance of a successful trial without catheter (TWOC). The best results are seen with precipitated retention, a residual volume below about 1 L, younger age and a short period of catheterisation.

Failure of TWOC, recurrent retention, high-pressure chronic retention with renal impairment, bladder stones and recurrent infection are indications for surgery, usually transurethral resection of the prostate or open prostatectomy depending on gland size and local expertise. Men with retention due to carcinoma of the prostate are managed with androgen deprivation (orchidectomy is still the most affordable option in many Nigerian centres) and may later need channel TURP. Urethral stricture requires urethral dilatation, optical urethrotomy or urethroplasty after a period of suprapubic drainage.`,
        },
      ],
    },
    {
      title: `Ureteric Colic and Acute Upper Tract Obstruction`,
      content: `**Ureteric (renal) colic** is the acute pain of upper urinary tract obstruction, most often by a stone. Pain arises from distension of the collecting system and ureteric spasm, mediated by prostaglandins, which is why non-steroidal anti-inflammatory drugs are so effective. Stone disease is common worldwide, with a lifetime prevalence of roughly 10% in many high-income countries; it is reported less often in sub-Saharan Africa, although urbanisation and changes in diet appear to be increasing it.

The pain is sudden, severe, colicky or constant, starting in the loin and radiating to the groin, the testis or the labium as the stone descends. The patient is restless and cannot find a comfortable position, in contrast to the stillness of peritonitis. Nausea and vomiting are common. Stones at the vesicoureteric junction produce frequency, urgency and strangury. Microscopic haematuria is present in most patients, but its absence does not exclude a stone.

The differential diagnosis is wide, and in an older patient a ruptured abdominal aortic aneurysm presenting as left "renal colic" is the diagnosis that must not be missed.

| Condition | Distinguishing features |
| --- | --- |
| Leaking abdominal aortic aneurysm | Age over 60, hypotension, pulsatile mass, no haematuria needed for the picture |
| Acute appendicitis | Gradual onset, periumbilical then right iliac fossa pain, fever, localised peritonism |
| Ectopic pregnancy, ovarian torsion | Positive pregnancy test, adnexal mass or tenderness, vaginal bleeding |
| Acute pyelonephritis | Fever, rigors, constant loin pain, pyuria; obstruction must still be excluded |
| Biliary colic, pancreatitis | Upper abdominal pain, jaundice, raised amylase or lipase |
| Testicular torsion | Pain in the testis with abnormal testicular examination |
| Musculoskeletal pain, herpes zoster | Pain on movement; dermatomal rash appears later |`,
      subsections: [
        {
          title: `Imaging`,
          content: `**Non-contrast CT of the kidneys, ureters and bladder (CT KUB)** is the investigation of choice in adults: it detects almost all stones, gives size, position and density, and identifies alternative diagnoses. Low-dose protocols reduce radiation. **Ultrasound** is the first-line test in pregnancy and in children and is useful where CT is not available; it shows hydronephrosis and stones in the kidney and at the vesicoureteric junction, but misses many mid-ureteric stones. A **plain KUB radiograph** shows radio-opaque stones and is useful for follow-up. **Intravenous urography**, still widely used in Nigerian hospitals where CT is costly, can demonstrate delayed excretion and the level of obstruction, but requires normal renal function and carries the risk of contrast reactions.

Uric acid stones are radiolucent on plain films but visible on CT; indinavir stones (in patients on older antiretroviral regimens) may be invisible even on CT.`,
        },
        {
          title: `Analgesia and medical expulsive therapy`,
          content: `NSAIDs are the first-line analgesic for renal colic: diclofenac 75 mg by intramuscular injection or 50–100 mg rectally, or an equivalent, provided renal function is normal and there is no contraindication. Intravenous paracetamol 1 g is an alternative. Opioids are added for refractory pain; pethidine is no longer preferred because of its toxic metabolite. Avoid NSAIDs in pregnancy (especially the third trimester), in acute kidney injury and in patients with a single kidney.

Most stones of 5 mm or less pass spontaneously. **Medical expulsive therapy** with an alpha-blocker such as tamsulosin 0.4 mg daily facilitates the passage of distal ureteric stones larger than 5 mm. The large SUSPEND trial found no benefit for stones overall, while meta-analyses suggest benefit for larger distal stones; the EAU guideline currently supports alpha-blockers for distal stones over 5 mm. Patients on observation need analgesia, advice to strain urine, and review with imaging within a few weeks; observation should not continue beyond about four to six weeks.`,
        },
        {
          title: `The obstructed infected kidney`,
          content: `A stone obstructing an infected kidney is the most dangerous emergency in stone disease. The obstructed system holds pus under pressure (**pyonephrosis**), bacteria and endotoxin enter the circulation, and septic shock can develop within hours. Antibiotics alone do not sterilise an obstructed system.

The combination of **ureteric stone or hydronephrosis plus fever, rigors, raised inflammatory markers or sepsis** demands:
1. Resuscitation following sepsis guidelines: intravenous fluids, blood and urine cultures, lactate.
2. Intravenous broad-spectrum antibiotics immediately (within the first hour when shock or a high likelihood of sepsis is present), guided by local resistance patterns (for example a third-generation cephalosporin with or without an aminoglycoside, or a carbapenem where extended-spectrum beta-lactamase producers are common).
3. **Urgent decompression** by retrograde ureteric stent (JJ stent) or percutaneous nephrostomy. The two methods are equally effective; the choice depends on availability, coagulation status, stone size and patient preference.
4. Definitive stone treatment only after the infection has resolved and the antibiotic course is complete.

Ureteroscopy for stone removal in the presence of infection is contraindicated because high irrigation pressure drives bacteria into the bloodstream.`,
        },
        {
          title: `Other indications for urgent decompression`,
          content: `- Acute kidney injury from bilateral obstruction or obstruction of a solitary functioning kidney.
- Pain or vomiting that cannot be controlled with adequate analgesia.
- A stone very unlikely to pass, combined with significant obstruction, where definitive treatment is not immediately available.

Obstructive uropathy is not only a stone problem. In Nigerian practice, bilateral ureteric obstruction by advanced carcinoma of the cervix and of the prostate is a common cause of anuria and uraemia. The decision to decompress such patients by nephrostomy must weigh the prospects of treating the cancer, and should be discussed with the patient and family before it is done.`,
        },
      ],
    },
    {
      title: `The Acute Scrotum: Testicular Torsion and Its Mimics`,
      content: `The **acute scrotum** is acute pain, swelling or both in the scrotum or its contents. Its importance lies in one diagnosis: **testicular torsion**, which destroys the testis within hours. All other causes are less urgent, so torsion is the working diagnosis in any boy or young man with acute scrotal pain until it has been excluded.

Torsion has a bimodal age distribution, with a small peak in the neonatal period and a main peak around puberty, when the testis enlarges rapidly. The annual incidence in males under 25 years is often quoted at about 1 in 4,000. The commonly taught salvage figures are approximately 90% or better within six hours of onset, falling to about 50% at 12 hours and to 10% or less after 24 hours. Late presentation is a major problem in Nigeria, and many reported series show high orchidectomy rates as a result.

| Feature | Testicular torsion | Torsion of appendix testis | Epididymo-orchitis |
| --- | --- | --- | --- |
| Age | Puberty; also neonates | Prepubertal boys, 7–12 years | Sexually active men and older men; infants with urinary anomalies |
| Onset | Sudden, often waking from sleep | Gradual or sudden, less severe | Gradual over days |
| Nausea and vomiting | Common | Uncommon | Uncommon |
| Testis | High, horizontal, diffusely tender | Normal lie; tender nodule at upper pole | Tender epididymis, later whole testis |
| Cremasteric reflex | Usually absent | Usually present | Usually present |
| Special sign | Horizontal lie, shortened cord | Blue dot sign | Fever, dysuria, pyuria |
| Management | Immediate exploration | Analgesia, rest; explore if in doubt | Antibiotics, scrotal support |

Other causes include incarcerated inguinal hernia, idiopathic scrotal oedema, Henoch–Schönlein purpura, trauma with haematocele or testicular rupture, tumour with haemorrhage, and Fournier gangrene.`,
      subsections: [
        {
          title: `Clinical assessment and the TWIST score`,
          content: `The classical history is sudden, severe testicular pain, often waking the patient from sleep or following exercise, with nausea and vomiting. Some boys complain only of lower abdominal or groin pain. Previous similar self-limiting episodes suggest intermittent torsion. On examination the testis is swollen, exquisitely tender and lies high in the scrotum, sometimes horizontally. The ipsilateral cremasteric reflex is usually absent; its presence makes torsion less likely but does not exclude it. Elevation of the testis does not relieve pain (the negative Prehn sign), but this sign is too unreliable to be used to exclude torsion.

The **TWIST score** (Testicular Workup for Ischaemia and Suspected Torsion) assigns 2 points each for testicular swelling and a hard testis, and 1 point each for an absent cremasteric reflex, nausea or vomiting, and a high-riding testis, giving a maximum score of seven. In the original paediatric validation a score of 5 or more identified torsion with high specificity and supports going straight to theatre, a score of 0–2 made torsion unlikely, and intermediate scores (3–4) were the group in which ultrasound was most useful. The score was derived in children and adolescents, and later studies found it less reliable when applied by non-urologists; it supports, but never replaces, clinical judgement.`,
        },
        {
          title: `The role of ultrasound`,
          content: `Colour Doppler ultrasound can show absent or reduced intratesticular flow and the "whirlpool sign" of a twisted cord, and can confirm alternative diagnoses. Its accuracy depends heavily on the operator, and partial or intermittent torsion may show preserved flow. **Imaging must never delay surgery when the clinical suspicion of torsion is high.** In most Nigerian hospitals an experienced sonographer is not available at night, and the correct course is exploration.`,
        },
        {
          title: `Operative management`,
          content: `1. Explore through a midline scrotal (raphe) incision or a transverse hemiscrotal incision under general anaesthesia, with consent that includes possible orchidectomy and contralateral fixation.
2. Deliver the testis, untwist the cord and wrap the testis in warm, moist swabs for several minutes.
3. Assess viability by colour, bleeding from a small incision in the tunica albuginea (the "fasciotomy" or incision test) and the return of pink colour.
4. Fix a viable testis with non-absorbable sutures (three-point fixation) or by placing it in a dartos pouch.
5. Remove a clearly necrotic testis, because a dead testis may cause infection and has been associated with antisperm antibody formation.
6. **Always fix the contralateral testis**, because the bell-clapper anomaly is usually bilateral.

**Manual detorsion** may be attempted while theatre is being prepared, after analgesia. Most testes twist medially, so the testis is rotated laterally, "like opening a book"; relief of pain and descent of the testis suggest success. About a third of testes twist laterally, so if pain worsens the direction is reversed. It does not replace surgery, because the twist may be incomplete and fixation is still needed.

Neonatal torsion is usually extravaginal and often present at birth with a hard, painless, discoloured hemiscrotum; the testis is rarely salvageable, but many surgeons explore early, especially when the torsion is bilateral or occurs after birth.`,
        },
        {
          title: `Epididymo-orchitis`,
          content: `In men under 35 years, epididymo-orchitis is usually sexually transmitted (Neisseria gonorrhoeae, Chlamydia trachomatis); in older men and in those with bladder outlet obstruction or catheters, enteric organisms predominate. Mumps orchitis occurs after parotitis. Tuberculous epididymitis should be considered in chronic, craggy, painless swelling, especially with a beaded vas or a sinus. For likely sexually transmitted infection, a commonly recommended regimen is ceftriaxone 500 mg intramuscularly once plus doxycycline 100 mg orally twice daily for 10–14 days, with partner notification; enteric infection is treated with a fluoroquinolone such as levofloxacin or ofloxacin where appropriate. National guidelines differ in the ceftriaxone dose: the CDC 2021 guideline uses 500 mg (1 g for patients weighing 150 kg or more) with doxycycline for 10 days, while the British (BASHH) guideline uses 1 g with doxycycline for 10–14 days. Diagnosing epididymo-orchitis in an adolescent with sudden pain and no urinary symptoms is a common cause of a lost testis.`,
        },
        {
          title: `Scrotal and testicular trauma`,
          content: `Blunt scrotal trauma (kicks, assault, sports and motorcycle crashes) may cause a haematocele, an intratesticular haematoma or **testicular rupture**, which is a tear of the tunica albuginea with extrusion of seminiferous tubules. Penetrating injuries from stabs, gunshots and animal bites may also injure the cord and the urethra.

- **Clinical features:** pain, swelling and bruising; a large haematocele makes the testis impossible to feel, and the absence of a palpable normal testis is itself a reason for concern. Torsion can be precipitated by trauma and must not be dismissed because there is a history of injury.
- **Ultrasound** shows a heterogeneous testis with loss of a clear contour of the tunica albuginea when rupture is present, and Doppler assesses perfusion; it is helpful but not perfectly sensitive, and clinical suspicion should prevail.
- **Management:** suspected rupture, a large or expanding haematocele, and all penetrating injuries deep to dartos are explored early. Extruded non-viable tubules are debrided and the tunica albuginea is closed with absorbable sutures; a tunica vaginalis graft can cover a large defect. Early exploration saves more testes than conservative care, which carries higher rates of later infection, atrophy and delayed orchidectomy.
- **Degloving of the scrotal or penile skin** (for example from machinery) is managed by debridement, preservation of viable skin, temporary placement of exposed testes in thigh pouches if needed, and later skin grafting.`,
        },
      ],
    },
    {
      title: `Priapism`,
      content: `**Priapism** is a full or partial erection lasting more than four hours, unrelated to or persisting beyond sexual stimulation. It is classified into three types, because their causes, mechanisms and treatment differ completely.

| Feature | Ischaemic (low-flow) | Non-ischaemic (high-flow) | Stuttering (recurrent ischaemic) |
| --- | --- | --- | --- |
| Mechanism | Veno-occlusion, trapped deoxygenated blood | Unregulated arterial inflow via a fistula | Repeated self-limiting ischaemic episodes |
| Common causes | Sickle cell disease, intracavernosal injections, drugs, haematological malignancy, idiopathic | Perineal or penile trauma, straddle injury | Sickle cell disease |
| Pain | Painful | Usually painless | Painful episodes, often nocturnal |
| Rigidity | Fully rigid corpora, soft glans | Partial, tumescent | Rigid during episodes |
| Cavernosal blood gas | Dark; pO2 below 30 mmHg, pCO2 above 60 mmHg, pH below 7.25 | Bright red; similar to arterial blood | Ischaemic pattern during episode |
| Doppler | Little or no cavernosal flow | High flow, fistula or pseudoaneurysm | Variable |
| Urgency | Emergency | Not an emergency | Prevention is the goal |

**Ischaemic priapism is a compartment syndrome of the penis.** Histological changes begin after about 12 hours, smooth muscle necrosis is established by about 24–48 hours, and erectile function is very likely to be lost after that. Each hour of delay matters.

Sickle cell disease is the most important cause in Africa. Nigeria has the largest population of people living with sickle cell disease in the world, and a substantial proportion of affected males experience priapism during their lives, often beginning in childhood or adolescence, frequently with a history of stuttering episodes that were never reported because of embarrassment.`,
      subsections: [
        {
          title: `Assessment`,
          content: `The history establishes duration (the single most important prognostic factor), previous episodes and how they ended, drugs (intracavernosal alprostadil or papaverine, oral PDE5 inhibitors, trazodone, antipsychotics, cannabis, cocaine, alcohol), haematological disease and trauma. Examination shows rigid corpora cavernosa with a soft glans and corpus spongiosum in ischaemic priapism; a perineal or penile bruise suggests the high-flow type. Abdominal and lymph node examination may reveal malignancy.

**Cavernosal blood gas** analysis is the key test, using blood aspirated from the corpus with a 19 or 21 gauge needle. Full blood count, reticulocyte count and haemoglobin genotype are taken, and colour Doppler ultrasound is used when the type is in doubt.`,
        },
        {
          title: `Stepwise management of ischaemic priapism`,
          content: `The AUA/SMSNA guideline and the EAU guideline describe the same staircase.
1. **Analgesia** and a **dorsal penile nerve block** or local infiltration at the base of the penis with plain lidocaine.
2. **Corporal aspiration** through a 16–19 gauge needle or butterfly inserted into the lateral aspect of one corpus cavernosum (avoiding the dorsal neurovascular bundle at 12 o'clock and the urethra ventrally). Aspirate dark blood until bright red blood returns; saline irrigation may be added. The corpora communicate, so one side usually drains both.
3. **Intracavernosal phenylephrine** if aspiration alone fails: a dilute solution of 100–500 micrograms per mL, injected in 1 mL aliquots every 3–5 minutes, for up to about one hour, before declaring failure (the AUA/SMSNA regimen). The EAU guideline is more conservative, describing about 200 micrograms every 3–5 minutes to a maximum of about 1 mg within an hour, and lower concentrations and volumes are used in children; follow local protocol and be aware that the guidelines differ. Monitor blood pressure and heart rate, particularly in patients with cardiovascular disease, because of hypertension and reflex bradycardia.
4. **Surgical shunt** if aspiration and phenylephrine fail. Distal (cavernoglanular) shunts are tried first: the Winter shunt (biopsy needle through the glans), the Ebbehoj shunt (scalpel), the Al-Ghorab shunt (open excision of the tips of the tunica) and the T-shunt with or without corporal tunnelling. Proximal shunts (Quackels cavernospongiosal, Grayhack cavernosaphenous) are rarely used now.
5. **Early penile prosthesis** should be considered when priapism has lasted more than about 36–48 hours or when shunts fail, because fibrosis that follows makes later implantation difficult and the penis short.

Oral terbutaline is sometimes used for drug-induced priapism of short duration, but evidence for it is weak.`,
        },
        {
          title: `Priapism in sickle cell disease`,
          content: `Systemic measures (hydration, oxygen, analgesia, alkalinisation and, in specialist centres, exchange transfusion) were once the main treatment. Current AUA guidance is clear that **intracavernosal treatment should not be delayed while systemic sickle cell treatment is given**; both should proceed together. Exchange transfusion has been associated with neurological complications (the ASPEN syndrome) in this setting. Joint care with haematology is essential.

Stuttering priapism is managed by prevention: treating the sickle cell disease (hydroxyurea), and options such as oral alpha-agonists or PDE5 inhibitors taken daily under specialist supervision, and hormonal therapy in adults. Patients should be taught that an erection lasting more than four hours requires immediate hospital attendance, and that early aspiration preserves function.`,
        },
        {
          title: `Non-ischaemic priapism`,
          content: `High-flow priapism is not an emergency because the corpora are oxygenated. Many resolve spontaneously, and observation with perineal compression and ice is appropriate initially. Persistent cases with a demonstrated fistula are treated by selective arterial embolisation with absorbable material such as autologous clot or gelatin sponge, which preserves erectile function in most patients. Phenylephrine and shunt surgery have no place in non-ischaemic priapism.`,
        },
      ],
    },
    {
      title: `Paraphimosis, Penile Fracture and Other Penile Emergencies`,
      content: `The penis is involved in several emergencies that are simple to treat if recognised early and disastrous if neglected.

**Paraphimosis** occurs when a retracted foreskin cannot be returned over the glans. The tight preputial ring acts as a tourniquet; venous and lymphatic congestion produce oedema of the inner preputial layer and the glans, which further tightens the ring until arterial supply is threatened. It is usually iatrogenic (the foreskin is not replaced after catheterisation, examination or cleaning), or follows sexual activity or the use of penile rings. The diagnosis is clinical: a swollen, painful glans with a doughnut of oedematous foreskin behind it and a tight band in the coronal sulcus.

**Penile fracture** is rupture of the tunica albuginea of one or both corpora cavernosa during erection, typically during vigorous intercourse when the penis slips out and strikes the perineum or pubis, or during forceful bending (taqaandan, a practice described in the Middle East). The patient hears a crack or pop, followed by pain, rapid detumescence and swelling with an "aubergine" (eggplant) deformity deviated away from the side of the tear.`,
      subsections: [
        {
          title: `Reduction of paraphimosis`,
          content: `1. Explain the procedure, give analgesia and consider a dorsal penile block with plain lidocaine (no adrenaline).
2. Reduce the oedema: firm, sustained manual compression of the glans and foreskin for several minutes, or wrapping with a compressive bandage; ice in a glove; or osmotic agents such as granulated sugar applied to the swollen foreskin.
3. Multiple punctures of the oedematous foreskin with a fine needle allow fluid to escape.
4. Then place the index and middle fingers of both hands behind the band and push the glans back through the ring with both thumbs while drawing the foreskin forward.
5. If reduction fails, perform a **dorsal slit** of the constricting band under local anaesthesia, then arrange elective circumcision after the oedema settles.

Necrosis of the glans is rare but has occurred when paraphimosis was neglected for days, especially in sedated or confused patients with catheters.`,
        },
        {
          title: `Management of penile fracture`,
          content: `The diagnosis is clinical in most cases. Ultrasound or MRI is reserved for doubtful cases, such as those without a clear history of a snap, where dorsal vein rupture or a suspensory ligament injury can mimic a fracture. Concomitant urethral injury occurs in a minority, more often when both corpora are torn; blood at the meatus, haematuria or difficulty voiding are indications for urethrography or urethroscopy.

**Early surgical repair** (ideally within 24 hours) is the standard of care and has fewer long-term complications than conservative management. Through a subcoronal degloving incision (or a direct incision over the defect), the haematoma is evacuated, the tear is located (usually ventrolateral and proximal) and the tunica is closed with absorbable or slowly absorbable sutures. A urethral tear is repaired over a catheter. Conservative treatment results in higher rates of penile curvature, painful erections, plaques and erectile dysfunction.`,
        },
        {
          title: `Other penile emergencies`,
          content: `- **Penile strangulation** by metal rings, nuts or hair (the hair tourniquet in infants) requires removal of the constricting object, sometimes with a ring cutter, bone saw or the help of the fire service, after aspiration of the corpora if the swelling is severe.
- **Penile amputation**, self-inflicted in psychosis or after assault, is managed by microsurgical replantation where possible: the amputated part is wrapped in saline-moistened gauze in a bag placed on ice (never directly on ice); successful replantation has been reported after up to about 16–24 hours of cold ischaemia, but results are best when it is done early.
- **Zipper injury** of the foreskin can usually be released by cutting the median bar of the zipper slider with bone cutters.
- **Bites and gunshot wounds** require debridement, antibiotics, and assessment of the urethra and corpora.
- **Complications of traditional or unskilled circumcision**, including bleeding, glans amputation and urethrocutaneous fistula, are seen regularly in Nigerian practice and require careful paediatric urological care.`,
        },
      ],
    },
    {
      title: `Fournier Gangrene`,
      content: `**Fournier gangrene** is a necrotising fasciitis of the perineum, external genitalia and perianal region. Jean-Alfred Fournier described it in 1883 as a fulminant gangrene of the penis and scrotum in healthy young men; today it is understood to have an identifiable source in most patients. It is a polymicrobial, synergistic infection of aerobic and anaerobic organisms (Escherichia coli, Klebsiella, Proteus, streptococci, staphylococci, Bacteroides and Clostridium species). Bacterial enzymes and toxins cause thrombosis of the small subcutaneous vessels, producing ischaemia, which favours anaerobes and further necrosis. The infection spreads rapidly along the fascial planes described earlier, often at a rate that can be measured in centimetres per hour.

| Source | Examples |
| --- | --- |
| Urological | Urethral stricture with periurethral abscess, urethral catheterisation or instrumentation, urethral trauma, epididymo-orchitis |
| Anorectal | Perianal and ischiorectal abscess, anal fissure, rectal perforation, haemorrhoid banding |
| Cutaneous | Scrotal skin infection, minor trauma, injection sites, genital piercing, circumcision |
| Predisposing host factors | Diabetes mellitus, alcohol use, HIV infection, malnutrition, malignancy, chronic kidney or liver disease, immunosuppression, obesity |

Diabetes mellitus is the most frequently reported risk factor. Reported mortality varies widely between series, with figures of 20–40% often quoted, and is higher with delayed presentation, sepsis, renal failure and extensive spread. Women also develop the condition (vulval or perineal necrotising fasciitis), and it is described in children.`,
      subsections: [
        {
          title: `Recognition`,
          content: `The early features are deceptive: scrotal or perineal pain and swelling out of proportion to the visible signs, with fever and malaise. The skin may initially look like cellulitis. Within hours there is tense oedema, dusky or purple discolouration, bullae, crepitus from gas in the tissues, a foul "dishwater" discharge and frank black necrosis, with severe systemic toxicity. Anaesthesia of the skin over the affected area is an ominous sign of nerve destruction.

The **LRINEC score** (based on C-reactive protein, white cell count, haemoglobin, sodium, creatinine and glucose) was designed to help distinguish necrotising fasciitis from cellulitis; it has limited sensitivity and must never delay surgery when clinical suspicion is high. Plain radiographs or ultrasound may show subcutaneous gas; CT defines the extent and the source (for example a perianal abscess or retroperitoneal spread), but is not required before operating on a patient with an obvious diagnosis. The **Fournier Gangrene Severity Index (FGSI)**, which scores physiological and laboratory variables, has been used to predict mortality.`,
        },
        {
          title: `Resuscitation and antibiotics`,
          content: `Fournier gangrene is a surgical emergency in a septic patient. Resuscitate according to sepsis principles with intravenous fluids, oxygen, correction of hyperglycaemia and electrolyte disturbance, blood cultures and urinary catheterisation for monitoring (if the urethra is passable; otherwise a suprapubic catheter).

Start broad-spectrum intravenous antibiotics immediately, covering Gram-positive, Gram-negative and anaerobic organisms. A typical adult regimen is piperacillin–tazobactam 4.5 g every 6–8 hours, or a carbapenem, **plus clindamycin** 600–900 mg every 8 hours to suppress toxin production, with vancomycin or linezolid added where MRSA is a concern. Where these are unavailable, a combination of a third-generation cephalosporin, metronidazole and an aminoglycoside (with attention to renal function) or clindamycin is commonly used. Tailor therapy to tissue cultures taken at operation.`,
        },
        {
          title: `Radical debridement`,
          content: `**Antibiotics alone do not cure Fournier gangrene.** The patient needs radical surgical debridement as soon as resuscitation has begun, not after it is complete.

1. Incise through all affected tissue and excise all necrotic skin, subcutaneous tissue and fascia until healthy, bleeding tissue is reached; the finger test (easy separation of skin from fascia with grey "dishwater" fluid) helps to define the extent.
2. Send tissue for culture and histology.
3. The testes are almost always viable and are preserved; they may be left exposed in moist dressings or placed in temporary thigh pouches.
4. A suprapubic cystostomy is indicated when the source is urethral or the urethra is involved.
5. A diverting colostomy is considered when there is extensive perianal involvement, anal sphincter destruction or a rectal source; faecal management systems are an alternative in some settings.
6. Return to theatre within 24–48 hours, and repeatedly, until no further necrosis is found.

Dressings range from saline-soaked gauze to negative pressure wound therapy; honey and other low-cost dressings have been used in some African centres. Hyperbaric oxygen is an adjunct with uncertain evidence and is generally unavailable.`,
        },
        {
          title: `Reconstruction and recovery`,
          content: `Once the wound is clean and granulating, reconstruction restores cover. Small defects heal by secondary intention; the scrotum is remarkably capable of regenerating from residual skin. Larger defects are closed with split-thickness skin grafts (especially for the penile shaft), scrotal advancement flaps or local fasciocutaneous flaps such as the medial thigh or pudendal thigh flap. Nutritional support, diabetic control, physiotherapy and psychological support are part of recovery, and the underlying source (urethral stricture, anorectal disease) must be treated definitively.`,
        },
      ],
    },
    {
      title: `Urosepsis, Emphysematous Infection and Haematuria`,
      content: `**Urosepsis** is sepsis originating in the urinary tract. It accounts for a significant share of all adult sepsis and carries substantial mortality, especially in the elderly, diabetics and those with obstruction. The principles are those of the Surviving Sepsis Campaign: early recognition, cultures, antibiotics within the first hour, source control and organ support. In urology, **source control** usually means drainage of an obstructed system, removal or replacement of an infected catheter, drainage of an abscess (renal, perinephric or prostatic) or debridement.

Patients with long-term catheters develop bacteriuria within weeks; this does not need treatment unless the patient is unwell. A septic catheterised patient needs the catheter changed before samples are taken and antibiotics started, because the biofilm on the old catheter contaminates cultures.`,
      subsections: [
        {
          title: `Emphysematous pyelonephritis`,
          content: `Emphysematous pyelonephritis is a necrotising infection of the kidney in which gas-forming organisms (most often Escherichia coli or Klebsiella) produce gas in the parenchyma, collecting system or perinephric tissues. It occurs mainly in patients with poorly controlled diabetes and in those with obstruction. CT is diagnostic. Huang and Tseng proposed a classification that guides management.

| Class | CT findings | Usual management |
| --- | --- | --- |
| 1 | Gas in the collecting system only (emphysematous pyelitis) | Antibiotics with drainage if obstructed |
| 2 | Gas in the renal parenchyma without extension beyond the kidney | Antibiotics plus percutaneous drainage |
| 3A | Extension of gas or abscess into the perinephric space | Antibiotics plus percutaneous drainage; nephrectomy if failing |
| 3B | Extension into the pararenal space | As 3A; nephrectomy more often needed |
| 4 | Bilateral disease or a solitary kidney | Antibiotics plus drainage; nephron sparing essential |

Huang and Tseng found that antibiotics combined with percutaneous drainage gave better results than emergency nephrectomy for localised disease, while extensive disease with risk factors such as thrombocytopenia, acute kidney injury, altered consciousness and shock had a high mortality and often required nephrectomy. **Emphysematous cystitis** (gas in the bladder wall) usually responds to antibiotics, catheter drainage and diabetic control.`,
        },
        {
          title: `Renal and perinephric abscess`,
          content: `A renal abscess may follow ascending infection with obstruction or haematogenous spread of Staphylococcus aureus from a skin focus. It presents with fever, loin pain and tenderness, sometimes without urinary symptoms and with sterile urine. Ultrasound or CT confirms the diagnosis. Small abscesses (often quoted as under 3 cm) may respond to antibiotics alone; larger collections require percutaneous or open drainage. A perinephric abscess may cause a psoas sign and scoliosis concave to the affected side.`,
        },
        {
          title: `Clot retention and severe haematuria`,
          content: `Visible haematuria with clots can obstruct the bladder outlet (**clot retention**). Causes include bladder cancer (including squamous cell carcinoma associated with urinary schistosomiasis in endemic parts of Nigeria), bleeding after prostatectomy, benign prostatic hyperplasia, radiation and cyclophosphamide cystitis, anticoagulation and trauma.

Management:
1. Resuscitate and cross-match if the patient is pale or haemodynamically unstable; correct coagulopathy and review anticoagulants.
2. Insert a **three-way catheter (20–24 Fr)** and perform a **bladder washout** with a bladder syringe to evacuate clot.
3. Start **continuous bladder irrigation** with normal saline, titrating the rate to keep the effluent light pink, and watch carefully for catheter blockage and bladder distension (a recurrence of pain and suprapubic swelling).
4. If washout fails, perform cystoscopic clot evacuation and diathermy of bleeding points or resection of a tumour.
5. For intractable bleeding: intravesical alum or, with great caution, formalin under anaesthesia (after excluding vesicoureteric reflux), hyperbaric oxygen for radiation cystitis, selective embolisation of the internal iliac arteries, or, as a last resort, cystectomy or urinary diversion.

Every patient with visible haematuria needs full investigation (upper tract imaging and cystoscopy) once the emergency has settled, because malignancy is common.`,
        },
      ],
    },
    {
      title: `Renal Trauma`,
      content: `The kidney is the most commonly injured genitourinary organ, involved in a minority of all trauma patients (figures of about 1–5% are commonly cited). **Blunt trauma** (road traffic crashes, falls, assault and sports) accounts for most injuries in civilian practice, but in Nigeria penetrating trauma from stab wounds and gunshots is also important. Rapid deceleration may avulse the renal pedicle or tear the intima of the renal artery. Pre-existing abnormalities such as hydronephrosis, tumours and cysts make the kidney vulnerable to trivial trauma, and children's kidneys are relatively more exposed because they have less perirenal fat and a more flexible rib cage.

Haematuria is the hallmark of renal injury, but its degree does not correlate with the severity of injury: pedicle avulsion and pelviureteric junction disruption can occur with no haematuria at all.

The American Association for the Surgery of Trauma (AAST) organ injury scale, revised in 2018, is used to grade renal injury on CT.

| Grade | Description (2018 AAST revision) |
| --- | --- |
| I | Subcapsular haematoma or parenchymal contusion without laceration |
| II | Perirenal haematoma confined to Gerota fascia; parenchymal laceration up to 1 cm deep without urinary extravasation |
| III | Laceration more than 1 cm deep without collecting system rupture or urinary extravasation; any vascular injury or active bleeding contained within Gerota fascia |
| IV | Laceration into the collecting system with urinary extravasation; renal pelvis laceration or complete pelviureteric disruption; segmental artery or vein injury; active bleeding beyond Gerota fascia; segmental or complete infarction from vessel thrombosis without active bleeding |
| V | Main renal artery or vein laceration or avulsion of the hilum; devascularised kidney with active bleeding; shattered kidney with loss of identifiable parenchymal anatomy |

Advance one grade for bilateral injuries up to grade III.`,
      subsections: [
        {
          title: `Indications for imaging`,
          content: `In adults, imaging is indicated after blunt trauma with **visible haematuria**, or **non-visible haematuria with hypotension** (systolic pressure below 90 mmHg at any time), and after **rapid deceleration injury** or **any penetrating injury** to the flank, back, lower chest or upper abdomen, regardless of haematuria. Haemodynamically stable adults with non-visible haematuria alone after blunt trauma rarely have significant renal injury.

**Contrast-enhanced CT** with arterial, nephrographic and **delayed (excretory) phases** is the investigation of choice. The delayed images, taken about 10 minutes after injection, are essential to detect urinary extravasation and collecting system or ureteric injury. Ultrasound (including FAST) detects free fluid and perirenal haematoma but cannot reliably grade the injury. Where CT is unavailable, an intravenous urogram shows function of both kidneys and gross extravasation.`,
        },
        {
          title: `Non-operative management`,
          content: `Most renal injuries, including the majority of grade IV injuries in stable patients, are managed without surgery. Non-operative management consists of bed rest until visible haematuria clears, serial haemoglobin and vital signs, analgesia, antibiotics when urinary extravasation is present, and repeat imaging if the patient deteriorates, develops fever or increasing pain, or has a grade IV–V injury. **Angioembolisation** is the preferred treatment for active arterial bleeding, pseudoaneurysm or arteriovenous fistula in a patient who is stable or responds to resuscitation. Persistent urinary extravasation leading to a urinoma usually responds to a ureteric stent or percutaneous drainage.

Selected stable patients with penetrating renal injuries (particularly stab wounds posterior to the anterior axillary line) can also be managed non-operatively in centres with good imaging and close observation.`,
        },
        {
          title: `Indications for exploration`,
          content: `Absolute indications:
- Haemodynamic instability that does not respond to resuscitation, attributed to the kidney.
- An expanding or pulsatile retroperitoneal haematoma found at laparotomy.
- Suspected renal pedicle avulsion (grade V vascular injury).

Relative indications include a devitalised segment with urinary extravasation, incomplete staging, and failure of non-operative management.

When the patient is on the table for other injuries and a perirenal haematoma is found without CT staging, perform a **one-shot intraoperative intravenous urogram** (2 mL/kg of contrast with a single plain radiograph at 10 minutes) to confirm that the contralateral kidney functions and to look for extravasation. A stable, non-expanding perirenal haematoma after blunt trauma should generally be left alone.

At exploration, early control of the renal vessels through a midline incision of the posterior peritoneum medial to the inferior mesenteric vein, before opening Gerota fascia, improves the chance of renal salvage. Reconstruction (partial nephrectomy, renorrhaphy with closure of the collecting system and haemostasis over bolsters) is preferred; nephrectomy is performed for a shattered kidney or uncontrollable bleeding in an unstable patient. Revascularisation of traumatic renal artery thrombosis rarely succeeds after a few hours of warm ischaemia.`,
        },
        {
          title: `Complications of renal injury`,
          content: `Early complications include secondary (delayed) haemorrhage, usually within the first few weeks, urinoma, perinephric abscess and urinary fistula. Late complications include hypertension (renin-mediated, from a constricting perirenal fibrous capsule, the Page kidney, or segmental ischaemia), arteriovenous fistula, hydronephrosis and loss of function. Blood pressure should be monitored at follow-up for at least a year after significant renal injury.`,
        },
      ],
    },
    {
      title: `Ureteric and Bladder Injury`,
      content: `Ureteric injuries are uncommon but frequently missed. The great majority are **iatrogenic**, occurring during gynaecological (especially abdominal hysterectomy), colorectal, vascular and urological operations, including ureteroscopy. In Nigerian obstetric practice, emergency caesarean section, caesarean hysterectomy for uterine rupture or haemorrhage, and surgery for large fibroids are common settings. External trauma injures the ureter mainly through gunshot wounds; blunt ureteric injury is rare and usually a pelviureteric junction avulsion in children after deceleration.

Mechanisms of iatrogenic injury include ligation, crushing by clamps, transection, partial excision, thermal injury from diathermy and devascularisation from stripping of the periureteric tissue. Thermal and devascularisation injuries may not be apparent for days.`,
      subsections: [
        {
          title: `Ureteric injury: recognition`,
          content: `**Intraoperative recognition** is ideal and allows immediate repair. When injury is suspected, inspect the ureter along its course, inject intravenous indigo carmine or methylene blue where available, or perform cystoscopy with retrograde ureteric catheterisation.

**Delayed presentation** follows a pattern: unexplained fever, loin pain, prolonged ileus, abdominal distension, a urinoma, rising creatinine (from reabsorption of urine from the peritoneum), or watery vaginal or wound discharge beginning days to weeks after surgery. Bilateral ligation presents as postoperative anuria. Fluid from a drain or the vagina can be confirmed as urine by measuring its creatinine, which is far higher than serum creatinine. CT urography with delayed images or retrograde pyelography demonstrates the injury.`,
        },
        {
          title: `Ureteric injury: principles of repair`,
          content: `Successful ureteric repair follows six principles: debride devitalised tissue, spatulate both ends, achieve a tension-free, watertight anastomosis with absorbable sutures, stent across the repair, drain the area, and isolate the repair with omentum or peritoneum where possible.

| Level of injury | Reconstruction options |
| --- | --- |
| Upper ureter | Ureteroureterostomy; ureterocalycostomy; autotransplantation or ileal ureter for long defects |
| Mid ureter | Ureteroureterostomy; transureteroureterostomy |
| Lower ureter | Ureteric reimplantation into the bladder, with psoas hitch or Boari flap for longer defects |
| Complete loss | Ileal ureter, autotransplantation, or nephrectomy in selected patients |

A ligature recognised at operation can be removed and the ureter stented if viable. For injuries recognised late in an unstable or septic patient, a percutaneous nephrostomy diverts urine and allows delayed reconstruction, usually after about three months; early repair is reasonable when recognised within the first few days in a fit patient. Attempts at retrograde stenting are worthwhile for partial injuries.`,
        },
        {
          title: `Bladder injury: types and mechanisms`,
          content: `Bladder injury occurs in a proportion of patients with pelvic fractures, and the large majority of bladder ruptures from blunt trauma are associated with pelvic fracture. The combination of pelvic fracture and visible haematuria is the classic indication for cystography. Iatrogenic injury occurs during caesarean section (particularly repeat sections with adhesions), hysterectomy, hernia repair and transurethral resection.

| Feature | Extraperitoneal rupture | Intraperitoneal rupture |
| --- | --- | --- |
| Frequency | Most common type (about 60–90% in series) | Less common |
| Mechanism | Pelvic fracture: bone spicule or shearing of the bladder base | Blow to the lower abdomen with a full bladder (seat belt, kick, fall while intoxicated) |
| Site | Anterolateral wall or base | Dome |
| Cystogram | Flame-shaped extravasation confined around the bladder in the pelvis | Contrast outlining bowel loops and paracolic gutters |
| Clinical clues | Suprapubic pain, haematuria, inability to void | Peritonism, ileus, ascites, rising urea and creatinine from peritoneal absorption of urine |
| Management | Catheter drainage for about 10–14 days in most cases | Surgical repair |

Combined intraperitoneal and extraperitoneal injury occurs in a small proportion of patients.`,
        },
        {
          title: `Bladder injury: diagnosis`,
          content: `**Retrograde cystography** is the investigation of choice, either as **CT cystography** or as a conventional cystogram. The bladder must be actively filled with dilute contrast through a urethral catheter (at least 300–350 mL in an adult, or until the patient feels discomfort); simply clamping the catheter during an excretory CT phase does not distend the bladder enough and misses ruptures. A conventional cystogram requires a post-drainage film, because extravasation behind a full bladder may be hidden.

If urethral injury is suspected (blood at the meatus), a retrograde urethrogram must be performed before passing the catheter for cystography.`,
        },
        {
          title: `Bladder injury: management`,
          content: `**Intraperitoneal rupture** requires laparotomy and repair of the bladder in two layers with absorbable sutures, with urethral catheter drainage (with or without a suprapubic catheter), because urine in the peritoneum causes chemical peritonitis, ileus and sepsis and the defect does not seal reliably.

**Uncomplicated extraperitoneal rupture** is managed by urethral catheter drainage, usually for 10–14 days, followed by a cystogram before removing the catheter. Surgical repair of an extraperitoneal rupture is indicated when:
- The bladder neck is involved.
- Bone fragments project into the bladder.
- There is an associated rectal or vaginal injury.
- The patient is undergoing open fixation of the pelvic fracture or laparotomy for other injuries.
- Catheter drainage is inadequate (clots, persistent extravasation).

Penetrating bladder injuries are explored and repaired, and the ureteric orifices are checked for injury.`,
        },
      ],
    },
    {
      title: `Urethral Injury`,
      content: `Urethral injuries in men are divided into **posterior urethral injuries**, almost always associated with pelvic fracture (pelvic fracture urethral injury, PFUI), and **anterior urethral injuries**, usually from straddle injuries, direct blows, penile fracture or iatrogenic instrumentation. Urethral injury in women is rare, occurs with severe pelvic fractures and is often associated with vaginal laceration. In Nigeria, motorcycle crashes are a major cause of pelvic fracture and therefore of posterior urethral injury in young men.

The **classical signs** are:
- Blood at the external urethral meatus (the most important sign).
- Inability to void with a distended bladder.
- A perineal or scrotal haematoma, which in anterior injuries with breach of Buck fascia takes the butterfly pattern.
- A high-riding or impalpable prostate on rectal examination in posterior injury (an unreliable sign in the presence of pelvic haematoma).

Any of these signs after pelvic or perineal trauma means **urethral injury until proven otherwise**, and a retrograde urethrogram should be obtained before any attempt at catheterisation.`,
      subsections: [
        {
          title: `Retrograde urethrography`,
          content: `Retrograde urethrography (RUG) is performed with the patient in an oblique position (about 30–45 degrees) and the penis on gentle stretch. A small Foley catheter is placed in the fossa navicularis with the balloon gently inflated with 1–2 mL of water, or a penile clamp is used, and 20–30 mL of water-soluble contrast is injected under fluoroscopy or with a plain film. Extravasation with some contrast entering the bladder indicates a **partial rupture**; extravasation with no filling of the bladder indicates a **complete rupture**. Where fluoroscopy is unavailable, a single oblique plain radiograph taken while the last 10 mL is injected is adequate.`,
        },
        {
          title: `Initial management`,
          content: `The guidelines differ on catheterisation. Some (including EAU guidance) accept one gentle attempt at urethral catheterisation by an experienced clinician in a patient with suspected partial injury, abandoning it at once if any resistance is met; others advise against any attempt before urethrography. All agree that blind, repeated or forceful attempts are wrong, because they can convert a partial tear into a complete one, introduce infection into the pelvic haematoma and lengthen the eventual stricture.

The safest course for the non-specialist is **suprapubic cystostomy**, placed percutaneously under ultrasound guidance or by open operation, which diverts urine and allows the injury to be assessed and treated electively. In posterior injuries, the open approach also allows inspection of the bladder.

**Anterior urethral injuries:** partial tears are managed with suprapubic or urethral catheter drainage and usually heal, sometimes with a stricture. Complete straddle injuries are managed with suprapubic diversion and delayed urethroplasty. Penetrating anterior injuries and those with penile fracture are repaired immediately.

**Posterior urethral injuries:** two strategies are used. **Early endoscopic realignment**, within days in a stable patient, can be attempted by experienced surgeons and may reduce the length of the eventual stricture, though it does not avoid stricture in many patients. **Suprapubic cystostomy followed by delayed urethroplasty**, usually after about three months when the haematoma has resolved, is the gold standard for definitive treatment of the resulting distraction defect, typically by excision and primary anastomosis through a perineal approach.`,
        },
        {
          title: `Complications`,
          content: `Urethral stricture, erectile dysfunction (from injury to the cavernous nerves or vasculature, more related to the pelvic fracture itself than to the method of treatment) and urinary incontinence (from bladder neck injury) are the main long-term complications. Patients should be counselled early, because these complications profoundly affect young men and their families. Delayed recognition of a combined urethral and rectal injury may produce a urethrorectal fistula.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Urological emergencies present differently in children, pregnant women and the elderly, and the investigations and treatments that are safe in a healthy adult may be harmful or unhelpful in these groups.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Acute scrotum:** torsion of the appendix testis is the commonest cause in prepubertal boys, but torsion of the testis must still be excluded; a boy with abdominal pain must have his scrotum examined. Idiopathic scrotal oedema and Henoch–Schönlein purpura occur in this group.
- **Retention:** acute retention in a child suggests posterior urethral valves (in infants), meatal stenosis, phimosis with balanitis, urethral or bladder stones (still seen in northern Nigeria), constipation, a pelvic tumour such as rhabdomyosarcoma, or a neurological cause such as spinal dysraphism.
- **Priapism:** most commonly due to sickle cell disease; the same urgent aspiration principles apply, with smaller doses of phenylephrine and anaesthetic support.
- **Renal trauma:** children's kidneys are more vulnerable; CT is indicated for significant microscopic haematuria (thresholds of about 50 red cells per high-power field are often used) or visible haematuria, because hypotension is a late sign in children. Ultrasound is used more freely to limit radiation. Congenital anomalies such as hydronephrosis may first present after minor trauma.
- **Hair tourniquet** of the penis is a hazard in infants and may be hidden by swelling.`,
        },
        {
          title: `Pregnancy`,
          content: `- **Renal colic in pregnancy** is investigated first with ultrasound; physiological hydronephrosis (more marked on the right from about the second trimester) complicates interpretation. MRI urography or low-dose CT is used when the answer will change management. Paracetamol and opioids are used for analgesia; NSAIDs are avoided, particularly after about 20 weeks of gestation. An obstructed infected kidney is decompressed by stent or nephrostomy; stents in pregnancy need changing frequently because of rapid encrustation.
- **Acute pyelonephritis** is more common in pregnancy and carries risks of preterm labour; it requires hospital admission and intravenous antibiotics.
- **Acute urinary retention** may occur with a retroverted gravid uterus at about 12–16 weeks and after delivery, especially after epidural analgesia or prolonged labour.
- **Bladder and ureteric injury** at caesarean section must be recognised at operation; obstructed labour remains a cause of vesicovaginal fistula in Nigeria.`,
        },
        {
          title: `The elderly`,
          content: `Older patients present atypically: urosepsis may present with confusion, falls or hypotension without fever, and retention may present as delirium or overflow incontinence. Polypharmacy is a common precipitant of retention. A ruptured abdominal aortic aneurysm must be excluded in an elderly patient with apparent renal colic. Renal function is more easily harmed by NSAIDs, contrast and dehydration, and outcomes of Fournier gangrene and emphysematous infection are worse.`,
        },
        {
          title: `Patients with sickle cell disease`,
          content: `Patients with sickle cell disease are at risk of priapism, papillary necrosis (presenting with haematuria and colic from sloughed papillae), renal medullary carcinoma (in sickle cell trait, rare but aggressive) and urinary infection. Hydration and avoidance of hypoxia are important during any emergency procedure. Haematuria in a patient with sickle cell trait or disease should still be investigated, not attributed to the haemoglobinopathy without imaging.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Much of the published guidance assumes immediate access to CT, interventional radiology, ureteroscopy and intensive care. In many Nigerian hospitals one or more of these is unavailable, unaffordable for the patient at the time of presentation, or unavailable at night. Good emergency urology in such settings depends on sound clinical judgement and on mastery of a few simple, safe procedures.

| Ideal resource | Safe alternative when unavailable |
| --- | --- |
| CT KUB for suspected stone | Ultrasound plus plain KUB radiograph; intravenous urogram if renal function is normal |
| Doppler ultrasound for acute scrotum | Clinical diagnosis with TWIST score and exploration |
| Interventional radiology nephrostomy | Ultrasound-guided nephrostomy by a trained urologist, or open nephrostomy in extremis |
| CT with delayed phase for renal trauma | Ultrasound, one-shot intravenous urogram, close clinical observation |
| CT cystography | Conventional retrograde cystogram with filling, full and post-drainage films |
| Angioembolisation | Close monitoring, transfusion and early exploration with vascular control |
| Negative pressure wound therapy | Regular saline or honey dressings, staged closure and skin grafting |
| Cavernosal blood gas analyser | Colour of aspirated blood and clinical type; treat painful rigid priapism as ischaemic |

**Core procedures** that every surgical trainee in Nigeria should be able to perform safely include urethral catheterisation with appropriate catheter choice, trocar and open suprapubic cystostomy, bladder washout and irrigation, corporal aspiration and phenylephrine injection, scrotal exploration with orchidopexy or orchidectomy, dorsal slit, debridement for Fournier gangrene, and retrograde urethrography.`,
      subsections: [
        {
          title: `Systems that reduce delay`,
          content: `Many poor outcomes in urological emergencies are caused by delay before the patient reaches hospital or before a decision is made after arrival. Useful measures include:
- Community education that sudden testicular pain in a boy is an emergency, and that an erection lasting more than four hours requires immediate attendance.
- Engagement with patent medicine vendors and primary care workers, who often see these patients first.
- Clear departmental protocols: for example, direct transfer of suspected torsion to theatre, and a "do not catheterise" alert for suspected urethral injury.
- Emergency drug packs containing phenylephrine and the equipment for corporal aspiration in the emergency room.
- Arrangements for deferred payment for emergency surgery, so that cost does not delay scrotal exploration or debridement.`,
        },
        {
          title: `Referral and transfer`,
          content: `A patient who must be transferred should be stabilised and the bladder drained first. Retention should be relieved before transfer, an obstructed infected kidney should receive antibiotics and resuscitation, and a patient with Fournier gangrene should have had initial debridement if this can be done safely. Communicate directly with the receiving team and send a written summary, imaging and a record of drugs given. Torsion is one emergency in which transfer should not be accepted as a reason for delay if any surgeon on site can explore the scrotum.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Urological emergencies threaten life (urosepsis, Fournier gangrene, renal haemorrhage), an organ (torsion, ischaemic priapism, paraphimosis) or long-term function (urethral, bladder and ureteric injury); triage by mechanism and time.`,
    `Acute urinary retention is relieved immediately by urethral catheterisation; never force a catheter, and use suprapubic cystostomy when urethral catheterisation fails or is contraindicated.`,
    `After relief of high-pressure chronic retention, monitor for post-obstructive diuresis (more than 200 mL per hour for two hours) and replace losses partially, not millilitre for millilitre.`,
    `An alpha-blocker started at catheterisation improves the chance of a successful trial without catheter in men with prostatic retention.`,
    `NSAIDs are first-line analgesia for renal colic; non-contrast CT KUB is the imaging of choice in adults and ultrasound in pregnancy and children.`,
    `An obstructed infected kidney is a life-threatening emergency: resuscitate, give antibiotics and decompress urgently by stent or nephrostomy; defer stone removal.`,
    `Sudden scrotal pain in a boy or young man is testicular torsion until proven otherwise; explore without delay and fix both testes.`,
    `Ischaemic priapism is a compartment syndrome: aspirate, then inject dilute phenylephrine, then shunt; in sickle cell disease, do not delay intracavernosal treatment for systemic measures.`,
    `Fournier gangrene needs resuscitation, broad-spectrum antibiotics including clindamycin and radical, repeated debridement; the testes are usually viable.`,
    `Most renal injuries, including many grade IV injuries, are managed non-operatively; exploration is mandatory for unresponsive instability, expanding or pulsatile haematoma and pedicle avulsion.`,
    `Blood at the meatus after pelvic or perineal trauma demands retrograde urethrography and suprapubic drainage rather than blind catheterisation.`,
    `Intraperitoneal bladder rupture needs surgical repair; most extraperitoneal ruptures heal with 10–14 days of catheter drainage.`,
  ],

  examTips: [
    `In viva questions on acute retention, always state the residual volume, check renal function, mention post-obstructive diuresis and finish with definitive management of the cause; examiners mark down candidates who stop at "insert a catheter".`,
    `When asked about the acute scrotum, say early that torsion is the diagnosis to exclude and that imaging must never delay exploration; then give the differential in a structured table of torsion, torsion of the appendix testis and epididymo-orchitis.`,
    `Know the cavernosal blood gas thresholds for ischaemic priapism (pO2 below 30 mmHg, pCO2 above 60 mmHg, pH below 7.25) and the stepwise staircase of aspiration, phenylephrine and shunts.`,
    `For renal trauma, be able to recite the AAST grades, the indications for imaging and the absolute indications for exploration, and mention the one-shot intraoperative IVU.`,
    `Contrast extraperitoneal and intraperitoneal bladder rupture in a table: mechanism, cystogram appearance and treatment. State that the bladder must be actively filled for CT cystography.`,
    `In short notes on Fournier gangrene, cover definition, aetiology, bacteriology, pathophysiology, clinical features, management (resuscitation, antibiotics, debridement, diversion, reconstruction) and prognosis, including the FGSI.`,
    `In Part II examinations, show judgement in the resource-limited setting: describe what you would do when CT or interventional radiology is not available and why it is safe.`,
  ],

  clinicalPearls: [
    `A boy who complains of lower abdominal pain and vomiting may have testicular torsion; undress him and examine the scrotum every time.`,
    `The patient with renal colic writhes; the patient with peritonitis lies still. An elderly man with first-ever "left renal colic" has a leaking aortic aneurysm until proven otherwise.`,
    `In ischaemic priapism the glans is soft while the corpora are rock hard; a fully rigid glans should make you reconsider the diagnosis.`,
    `Pain out of proportion to visible skin changes in the perineum of a diabetic is early Fournier gangrene; mark the edge of erythema and re-examine within hours.`,
    `The degree of haematuria does not reflect the severity of renal injury: a renal pedicle avulsion may produce no haematuria at all.`,
    `A rising creatinine with ascites after a lower abdominal injury or pelvic surgery suggests urine in the peritoneum from intraperitoneal bladder rupture or ureteric injury.`,
    `Always replace the foreskin after catheterising an uncircumcised man; most paraphimosis seen in hospital is caused by hospital staff.`,
    `In the septic catheterised patient, change the catheter before taking the urine sample, or the culture will reflect the biofilm rather than the infection.`,
  ],

  commonMistakes: [
    `Sending a boy with suspected torsion for ultrasound at night, or admitting him for observation, instead of exploring the scrotum; the delay costs the testis.`,
    `Treating an obstructed infected kidney with antibiotics alone and booking the stone for elective ureteroscopy, while the patient becomes septic.`,
    `Repeated forceful attempts to pass a urethral catheter in a man with a stricture or after pelvic trauma, creating false passages and converting partial into complete urethral tears.`,
    `Relying on systemic treatment (fluids, oxygen, transfusion) alone for priapism in sickle cell disease, so that the corpora are aspirated only after 24 hours or more.`,
    `Giving antibiotics for Fournier gangrene while waiting for the patient to "improve" before debridement, or performing a limited debridement that leaves necrotic fascia behind.`,
    `Opening a stable perirenal haematoma at trauma laparotomy without vascular control or a one-shot IVU, leading to an unnecessary nephrectomy.`,
    `Performing a CT cystogram by clamping the catheter during the excretory phase rather than actively filling the bladder, and missing a rupture.`,
    `Forgetting to fix the contralateral testis after torsion, leaving the patient at risk of losing his remaining testis.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the kidneys and ureters, the urinary bladder, the prostate and seminal vesicles, the urethra and penis, and the testis and scrotum.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2020.`,
    `European Association of Urology. EAU Guidelines on Urological Trauma. Arnhem: EAU Guidelines Office; updated annually.`,
    `European Association of Urology. EAU Guidelines on Urolithiasis. Arnhem: EAU Guidelines Office; updated annually.`,
    `European Association of Urology. EAU Guidelines on Sexual and Reproductive Health (priapism and penile fracture). Arnhem: EAU Guidelines Office; updated annually.`,
    `Morey AF, Brandes S, Dugi DD 3rd, et al. Urotrauma: AUA guideline. J Urol. 2014;192(2):327–335.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `Bivalacqua TJ, Allen BK, Brock G, et al. Acute ischemic priapism: an AUA/SMSNA guideline. J Urol. 2021;206(5):1114–1121.`,
    `Bivalacqua TJ, Allen BK, Brock GB, et al. The diagnosis and management of recurrent ischemic priapism, priapism in sickle cell patients, and non-ischemic priapism: an AUA/SMSNA guideline. J Urol. 2022;208(1):43–52.`,
    `Pearle MS, Pierce HL, Miller GL, et al. Optimal method of urgent decompression of the collecting system for obstruction and infection due to ureteral calculi. J Urol. 1998;160(4):1260–1264.`,
    `Pickard R, Starr K, MacLennan G, et al. Medical expulsive therapy in adults with ureteric colic: a multicentre, randomised, placebo-controlled trial (SUSPEND). Lancet. 2015;386(9991):341–349.`,
    `Huang JJ, Tseng CC. Emphysematous pyelonephritis: clinicoradiological classification, management, prognosis, and pathogenesis. Arch Intern Med. 2000;160(6):797–805.`,
    `Laor E, Palmer LS, Tolia BM, Reid RE, Winter HI. Outcome prediction in patients with Fournier's gangrene. J Urol. 1995;154(1):89–92.`,
    `Barbosa JA, Tiseo BC, Barayan GA, et al. Development and initial validation of a scoring system to diagnose testicular torsion in children. J Urol. 2013;189(5):1859–1864.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063–e1143.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 72-year-old man presents with inability to pass urine for 12 hours and suprapubic pain. He took an over-the-counter cold remedy two days ago. A tender bladder is palpable to the umbilicus. Urethral catheterisation drains 900 mL and creatinine is normal. What is the most appropriate next step to increase the chance of voiding when the catheter is removed?`,
      options: [
        `Remove the catheter immediately once the bladder is empty`,
        `Start tamsulosin and plan a trial without catheter after 2–3 days`,
        `Book transurethral resection of the prostate on the next list`,
        `Start finasteride and plan a trial without catheter in 48 hours`,
        `Replace the urethral catheter with a suprapubic catheter`,
      ],
      correctAnswer: 1,
      explanation: `This is precipitated retention (an antihistamine or sympathomimetic cold remedy) with a moderate residual volume and normal renal function, the group most likely to void successfully. An alpha-blocker such as tamsulosin started at catheterisation and continued for 2–3 days improves the success of trial without catheter. Immediate removal risks recurrence. TURP is reserved for failed trials or complications. Finasteride takes months to shrink the prostate and does not help an early trial. A suprapubic catheter is unnecessary when urethral drainage is easy.`,
    },
    {
      id: 'q2',
      question: `A 65-year-old man with long-standing poor stream is catheterised for painless retention; 2,400 mL drains and creatinine is 480 µmol/L with bilateral hydronephrosis. Over the next four hours his urine output is 450–600 mL per hour and he remains alert with stable blood pressure. What is the best management of his urine output?`,
      options: [
        `Clamp the catheter for two hours to slow the diuresis`,
        `Give intravenous furosemide to maintain the diuresis`,
        `Replace every millilitre of urine with intravenous normal saline`,
        `Encourage oral fluids, monitor vital signs and electrolytes, and give partial intravenous replacement if needed`,
        `Restrict all fluids until the output falls below 100 mL per hour`,
      ],
      correctAnswer: 3,
      explanation: `This is post-obstructive diuresis after relief of high-pressure chronic retention. Most of it is a physiological excretion of retained salt, water and urea. Management is monitoring of vitals, weight and electrolytes, oral fluids, and partial intravenous replacement if the patient cannot keep up or becomes hypovolaemic. Replacing every millilitre perpetuates the diuresis. Fluid restriction risks hypovolaemia and acute kidney injury. Clamping has no proven benefit. Diuretics are illogical and dangerous here.`,
    },
    {
      id: 'q3',
      question: `A 38-year-old man has sudden severe right loin pain radiating to the groin, with vomiting. Temperature is 39.2°C, pulse 118/min and blood pressure 95/60 mmHg. Non-contrast CT shows a 7 mm right mid-ureteric stone with moderate hydronephrosis. Intravenous fluids and antibiotics have been started. What is the most appropriate next step?`,
      options: [
        `Urgent decompression with a ureteric stent or percutaneous nephrostomy`,
        `Emergency ureteroscopy and laser fragmentation of the stone`,
        `Tamsulosin and observation for spontaneous passage`,
        `Extracorporeal shock wave lithotripsy within 24 hours`,
        `Continue antibiotics alone for 48 hours and reassess`,
      ],
      correctAnswer: 0,
      explanation: `Fever and hypotension with an obstructing stone indicate an obstructed infected kidney, a life-threatening emergency. Alongside resuscitation and antibiotics, the collecting system must be decompressed urgently; retrograde stent and nephrostomy are equally effective. Definitive stone treatment by ureteroscopy or lithotripsy is deferred until infection resolves, because manipulation under pressure causes bacteraemia. Antibiotics alone cannot sterilise an obstructed system. Medical expulsive therapy is only appropriate for uncomplicated colic.`,
    },
    {
      id: 'q4',
      question: `A 15-year-old boy has had sudden severe left testicular pain for three hours that woke him from sleep, with two episodes of vomiting. The left testis is swollen, hard, tender and lies higher than the right; the cremasteric reflex is absent. It is 2 a.m. and the on-call sonographer is not available. What is the most appropriate management?`,
      options: [
        `Admit for analgesia and arrange Doppler ultrasound in the morning`,
        `Start ceftriaxone and doxycycline for epididymo-orchitis`,
        `Arrange a radionuclide testicular scan`,
        `Attempt manual detorsion and discharge if pain resolves`,
        `Proceed to urgent scrotal exploration with bilateral fixation`,
      ],
      correctAnswer: 4,
      explanation: `His TWIST score is 7 of 7 (swelling 2, hard testis 2, absent cremasteric reflex 1, vomiting 1, high-riding testis 1), which is highly specific for torsion and supports exploration without imaging. Waiting for ultrasound or a nuclear scan loses testicular viability. Manual detorsion may be tried while theatre is prepared but never replaces exploration and fixation of both testes. Epididymo-orchitis has a gradual onset and does not fit this picture; treating it here would cost the testis.`,
    },
    {
      id: 'q5',
      question: `A 9-year-old boy has had right scrotal pain for 36 hours that started gradually. He is not vomiting. There is a 4 mm tender nodule at the upper pole of the right testis with a bluish discolouration visible through the skin. The testis has a normal lie and the cremasteric reflex is present. What is the most likely diagnosis?`,
      options: [
        `Intravaginal testicular torsion`,
        `Acute epididymo-orchitis`,
        `Torsion of the appendix testis`,
        `Idiopathic scrotal oedema`,
        `Incarcerated inguinal hernia`,
      ],
      correctAnswer: 2,
      explanation: `The blue dot sign, a localised tender nodule at the upper pole, a normal testicular lie and a preserved cremasteric reflex in a prepubertal boy are typical of torsion of the appendix testis, the commonest cause of acute scrotum in this age group. It is managed with analgesia and rest, with exploration if torsion cannot be excluded. Testicular torsion produces diffuse tenderness, a high testis and an absent reflex. Epididymo-orchitis is uncommon before puberty without urinary anomalies. Idiopathic oedema is painless swelling of the scrotal wall.`,
    },
    {
      id: 'q6',
      question: `A 22-year-old man with sickle cell anaemia (HbSS) presents with a painful erection that began 10 hours ago. The corpora cavernosa are rigid and the glans is soft. Haemoglobin is 7.5 g/dL. Which of the following is the most appropriate immediate management?`,
      options: [
        `Exchange transfusion and observe for spontaneous detumescence`,
        `Intravenous fluids, oxygen and opioids, and review in six hours`,
        `Corporal aspiration followed by intracavernosal phenylephrine, with concurrent systemic sickle cell care`,
        `Immediate proximal (Quackels) shunt`,
        `Doppler ultrasound and selective arterial embolisation`,
      ],
      correctAnswer: 2,
      explanation: `This is ischaemic priapism, which is a compartment syndrome. Current AUA/SMSNA guidance states that intracavernosal treatment (aspiration, then dilute phenylephrine) should not be delayed in sickle cell disease while systemic measures are given; both proceed together. Systemic treatment alone or exchange transfusion delays decompression, and exchange transfusion has been linked to neurological complications. Shunts are used only after aspiration and phenylephrine fail, and distal shunts precede proximal ones. Embolisation is for non-ischaemic priapism.`,
    },
    {
      id: 'q7',
      question: `A 30-year-old man has had a persistent, painless, partially rigid erection for three days since falling astride a metal bar. Aspirated cavernosal blood is bright red with pO2 of 92 mmHg and pH 7.40. Doppler ultrasound shows a cavernosal arterial blush. What is the most appropriate initial management?`,
      options: [
        `Observation with perineal compression, with selective embolisation if it persists`,
        `Intracavernosal phenylephrine injections until detumescence`,
        `Distal cavernoglanular (Winter) shunt`,
        `Immediate insertion of a penile prosthesis`,
        `Repeated corporal aspiration and saline irrigation`,
      ],
      correctAnswer: 0,
      explanation: `A painless, partially rigid erection after a straddle injury with well-oxygenated cavernosal blood and an arterial blush indicates non-ischaemic (high-flow) priapism from an arteriocavernosal fistula. It is not an emergency, because the tissue is not ischaemic; many resolve with observation and compression, and persistent cases respond to selective embolisation with absorbable material. Phenylephrine, aspiration and shunts are treatments for ischaemic priapism and add risk without benefit here. A prosthesis is never indicated for high-flow priapism.`,
    },
    {
      id: 'q8',
      question: `An 80-year-old man in a medical ward has had a urethral catheter inserted two days ago. He now has a painful, swollen glans with a tight oedematous ring of foreskin behind the corona. The glans is pink and warm. What is the most appropriate first step?`,
      options: [
        `Emergency circumcision under general anaesthesia`,
        `Remove the catheter and apply a topical steroid cream`,
        `Dorsal slit without attempting reduction`,
        `Apply ice packs and review the next morning`,
        `Analgesia or penile block, compression of the oedema and manual reduction`,
      ],
      correctAnswer: 4,
      explanation: `This is iatrogenic paraphimosis from failure to replace the foreskin after catheterisation. With a viable glans, the first step is analgesia (a dorsal penile block with plain lidocaine), reduction of the oedema by compression, ice, osmotic sugar or needle punctures, and then manual reduction. A dorsal slit is reserved for failed reduction, and circumcision is done electively later. Steroid creams are used for phimosis, not paraphimosis. Waiting overnight allows swelling to worsen and threatens the glans.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old man presents three hours after hearing a cracking sound during intercourse, followed by immediate pain and loss of erection. The penis is swollen, purple and deviated to the left. He is voiding normally and there is no blood at the meatus. What is the most appropriate management?`,
      options: [
        `Cold compresses, anti-inflammatory drugs and a urethral catheter for one week`,
        `Early surgical exploration and repair of the tunica albuginea`,
        `MRI of the penis before any decision is made`,
        `Oral PDE5 inhibitor and review in two weeks`,
        `Aspiration of the haematoma through a wide-bore needle`,
      ],
      correctAnswer: 1,
      explanation: `The snap, immediate detumescence and an aubergine deformity deviated to the opposite side are diagnostic of penile fracture, a tear of the tunica albuginea. Early surgical repair, ideally within 24 hours, gives fewer long-term complications (curvature, plaques, painful erections, erectile dysfunction) than conservative management. Imaging is needed only when the diagnosis is uncertain, which it is not here. Aspiration and PDE5 inhibitors do not address the tunical defect. Urethrography would be added if there were blood at the meatus.`,
    },
    {
      id: 'q10',
      question: `A 56-year-old man with poorly controlled diabetes has had scrotal pain for two days after a perianal abscess. Temperature is 39°C, pulse 124/min and blood pressure 90/55 mmHg. The scrotum is tense with purple patches, a black area and crepitus. Resuscitation and broad-spectrum antibiotics have been started. What is the next essential step?`,
      options: [
        `CT scan of the pelvis to define the extent before operating`,
        `Continue antibiotics for 48 hours and debride if no improvement`,
        `Hyperbaric oxygen therapy`,
        `Radical surgical debridement of all necrotic tissue as soon as possible`,
        `Bilateral orchidectomy to remove the source of infection`,
      ],
      correctAnswer: 3,
      explanation: `This is Fournier gangrene with septic shock. Antibiotics cannot penetrate thrombosed, necrotic tissue, and survival depends on early radical debridement, started as soon as resuscitation is under way, with planned re-look operations. CT may help in uncertain or retroperitoneal cases but must not delay surgery when the diagnosis is obvious. Hyperbaric oxygen is an adjunct of uncertain value and generally unavailable. The testes have a separate blood supply via the testicular arteries and are almost always viable, so orchidectomy is not required.`,
    },
    {
      id: 'q11',
      question: `During debridement for Fournier gangrene in a 60-year-old man, the scrotal skin is necrotic and is excised, exposing both testes, which are pink and bleed when the tunica is incised. Which statement best explains this finding?`,
      options: [
        `The testes are protected by the tunica albuginea, which is resistant to bacterial enzymes`,
        `The testes are supplied by the external pudendal arteries, which run deep to Colles fascia`,
        `Fournier gangrene is caused by organisms that cannot survive in testicular tissue`,
        `The testicular arteries arise from the aorta and reach the testes through the spermatic cord, separate from the infected fascia`,
        `The cremasteric muscle forms a barrier that confines the infection to the skin`,
      ],
      correctAnswer: 3,
      explanation: `The testes are supplied mainly by the testicular arteries, which arise from the aorta and run in the spermatic cord, independent of the superficial fascial planes (Dartos, Colles, Scarpa) through which Fournier infection spreads and thromboses vessels. The scrotal skin, supplied by the external pudendal and perineal vessels within those planes, dies. The external pudendal arteries supply the skin, not the testes. The tunica albuginea and cremaster are not the protective mechanism, and the polymicrobial organisms can infect almost any tissue.`,
    },
    {
      id: 'q12',
      question: `A 25-year-old motorcyclist is brought in after a crash. Blood pressure is 110/70 mmHg after one litre of crystalloid and he has visible haematuria. Contrast CT with delayed images shows a left renal laceration extending into the collecting system with urinary extravasation, a perirenal haematoma confined within Gerota fascia and no active bleeding. What is the grade of injury and appropriate management?`,
      options: [
        `Grade III; immediate exploration and renorrhaphy`,
        `Grade V; emergency nephrectomy`,
        `Grade II; discharge with oral analgesia`,
        `Grade III; angioembolisation`,
        `Grade IV; non-operative management with close observation and repeat imaging`,
      ],
      correctAnswer: 4,
      explanation: `A laceration into the collecting system with urinary extravasation is grade IV on the 2018 AAST scale. In a haemodynamically stable patient most grade IV injuries are managed non-operatively, with bed rest, serial haemoglobin, antibiotics for extravasation, and repeat imaging; persistent extravasation is treated by stenting. Grade III lacks extravasation, and grade V involves the hilum or a shattered kidney. Exploration risks nephrectomy without benefit. Angioembolisation is for active bleeding, which is absent here.`,
    },
    {
      id: 'q13',
      question: `At laparotomy for a gunshot wound to the abdomen, a 30-year-old man has a large, non-expanding, non-pulsatile right perirenal haematoma. He is now haemodynamically stable. No preoperative imaging was obtained. What is the most appropriate step regarding the kidney?`,
      options: [
        `Right nephrectomy to prevent delayed haemorrhage`,
        `Open Gerota fascia immediately to inspect the kidney`,
        `One-shot intraoperative intravenous urogram, then decide on exploration with prior vascular control`,
        `Pack the haematoma and close the abdomen without further assessment`,
        `Ligate the right renal artery to control bleeding`,
      ],
      correctAnswer: 2,
      explanation: `With an unstaged renal injury found at laparotomy, a one-shot IVU (2 mL/kg contrast and a film at 10 minutes) confirms a functioning contralateral kidney and shows extravasation, informing whether exploration is needed. Penetrating injuries with a large haematoma are often explored, but only after early vascular control, which improves renal salvage. Opening Gerota fascia without control releases tamponade and often ends in nephrectomy. Nephrectomy or arterial ligation without assessment risks leaving the patient anephric if the other kidney is absent or non-functioning.`,
    },
    {
      id: 'q14',
      question: `A 28-year-old man has a pelvic fracture after a motorcycle crash. He has blood at the urethral meatus, cannot void and has a palpable bladder. He is haemodynamically stable. A house officer is preparing to pass a 16 Fr Foley catheter. What should be done?`,
      options: [
        `Stop, perform a retrograde urethrogram and place a suprapubic catheter if injury is confirmed`,
        `Pass the catheter with plenty of lubricant, using firm pressure if resistance is met`,
        `Use a smaller 12 Fr catheter, which will pass a partial tear safely`,
        `Perform immediate open primary anastomotic urethroplasty`,
        `Leave the bladder undrained until a urologist is available the next day`,
      ],
      correctAnswer: 0,
      explanation: `Blood at the meatus after pelvic fracture indicates posterior urethral injury until proved otherwise. Retrograde urethrography should precede catheterisation, and the bladder is drained by suprapubic cystostomy. Blind or forceful catheterisation can convert a partial tear into a complete rupture and infect the pelvic haematoma; some guidelines permit only one gentle attempt by an expert. A smaller catheter does not remove this risk. Immediate urethroplasty in a fresh pelvic haematoma is not recommended. Leaving a distended bladder undrained is unacceptable.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old man fell from a ladder onto a scaffold bar, landing astride it. He has perineal pain, blood at the meatus and a swelling in the perineum and scrotum shaped like a butterfly that does not extend into the thighs. Which statement about his injury is correct?`,
      options: [
        `It is a posterior urethral injury with the haematoma confined by Buck fascia`,
        `It is a bulbar urethral injury with Buck fascia breached and blood confined by Colles fascia`,
        `It is a membranous urethral injury with extravasation into the retropubic space`,
        `It is a penile urethral injury with blood confined to the shaft by Dartos fascia`,
        `It is an extraperitoneal bladder rupture tracking into the perineum`,
      ],
      correctAnswer: 1,
      explanation: `A straddle injury crushes the bulbar urethra against the pubic arch. When Buck fascia is breached, blood and urine spread deep to Colles fascia, which is attached to the perineal membrane posteriorly and the fascia lata laterally, producing a butterfly perineal haematoma that cannot enter the thighs. If Buck fascia were intact the swelling would be confined to the penile shaft. Membranous (posterior) injuries follow pelvic fracture and extravasate into the pelvis. Bladder rupture does not produce this perineal pattern.`,
    },
    {
      id: 'q16',
      question: `A 45-year-old man has a pelvic fracture and visible haematuria. Retrograde urethrogram is normal. CT cystogram, with 350 mL of dilute contrast instilled through a catheter, shows flame-shaped extravasation confined to the perivesical tissues. There is no bone fragment in the bladder and the bladder neck is intact. He is not undergoing pelvic fixation. What is the most appropriate management?`,
      options: [
        `Urethral catheter drainage for about 10–14 days, then cystography before removal`,
        `Laparotomy and two-layer repair of the bladder`,
        `Suprapubic catheter alone with removal of the urethral catheter`,
        `Remove the catheter after 48 hours if the urine is clear`,
        `Percutaneous drainage of the extravasated urine under ultrasound guidance`,
      ],
      correctAnswer: 0,
      explanation: `Flame-shaped extravasation confined around the bladder indicates an extraperitoneal rupture, which in the absence of bladder neck involvement, bone fragments, rectal or vaginal injury or planned open pelvic fixation heals with catheter drainage alone, usually for 10–14 days, confirmed by a cystogram. Open repair is reserved for those complicating features or for intraperitoneal rupture. A 48-hour catheter is too short. Percutaneous drainage of the extravasation is unnecessary, and a suprapubic catheter offers no advantage when the urethra is intact.`,
    },
    {
      id: 'q17',
      question: `A 30-year-old man was kicked in the lower abdomen while drunk with a full bladder. Twenty-four hours later he has generalised abdominal tenderness, distension, little urine through a catheter, and creatinine has risen from 90 to 310 µmol/L. Cystogram shows contrast outlining loops of bowel. What is the most appropriate management?`,
      options: [
        `Catheter drainage for 14 days and repeat cystogram`,
        `Haemodialysis for acute kidney injury and catheter drainage`,
        `Laparotomy and surgical repair of the bladder dome`,
        `Percutaneous nephrostomy tubes to divert urine`,
        `Intravenous antibiotics and observation`,
      ],
      correctAnswer: 2,
      explanation: `A blow to a distended bladder ruptures the dome into the peritoneal cavity. Contrast outlining bowel confirms intraperitoneal rupture. The rising creatinine reflects reabsorption of urine across the peritoneum rather than true renal failure, which is why dialysis is not the answer. Intraperitoneal ruptures do not seal reliably and urine causes peritonitis and sepsis, so laparotomy with two-layer repair and catheter drainage is required. Catheter drainage alone is the treatment for extraperitoneal rupture. Nephrostomies do not address the leak.`,
    },
    {
      id: 'q18',
      question: `Six days after an abdominal hysterectomy for large fibroids, a 44-year-old woman has fever, left loin pain, abdominal distension and continuous watery discharge from the vagina while still voiding normally. Fluid creatinine is many times higher than serum creatinine. What is the most likely diagnosis?`,
      options: [
        `Vesicovaginal fistula`,
        `Left ureteric injury with ureterovaginal fistula`,
        `Vaginal vault haematoma`,
        `Urethrovaginal fistula`,
        `Pelvic lymphocele`,
      ],
      correctAnswer: 1,
      explanation: `Continuous leakage with preserved normal voiding, ipsilateral loin pain and fever suggests a ureterovaginal fistula from injury to the pelvic ureter, the commonest site of gynaecological ureteric injury. A high fluid creatinine confirms urine. A vesicovaginal fistula usually causes continuous leakage with little normal voiding, and can be distinguished by a dye test or cystoscopy. A haematoma or lymphocele would not give urine with high creatinine. A urethrovaginal fistula is not a complication typically associated with abdominal hysterectomy. CT urography with delayed images confirms the diagnosis.`,
    },
    {
      id: 'q19',
      question: `A 58-year-old woman with type 2 diabetes is septic with right loin pain. CT shows gas within the right renal parenchyma extending into the perinephric space, without pararenal extension. The left kidney is normal. According to Huang and Tseng, what is the class and the most appropriate initial approach?`,
      options: [
        `Class 1; antibiotics alone`,
        `Class 4; bilateral nephrostomies`,
        `Class 2; immediate open nephrectomy`,
        `Class 3B; observation without drainage`,
        `Class 3A; antibiotics with percutaneous drainage, proceeding to nephrectomy if she fails to improve`,
      ],
      correctAnswer: 4,
      explanation: `Gas extending into the perinephric space without pararenal extension is class 3A emphysematous pyelonephritis. Huang and Tseng found that antibiotics combined with percutaneous drainage gave better results than emergency nephrectomy for localised disease, with nephrectomy reserved for those who fail to improve or have extensive disease with risk factors. Class 1 is gas in the collecting system only, class 2 is parenchymal gas without extension, class 3B extends into the pararenal space and class 4 is bilateral or in a solitary kidney.`,
    },
    {
      id: 'q20',
      question: `A 70-year-old man had a transurethral resection of the prostate yesterday. He now has suprapubic pain and a palpable bladder; the three-way catheter has stopped draining and the irrigation fluid is not returning. Pulse is 96/min and blood pressure normal. What is the most appropriate immediate step?`,
      options: [
        `Increase the rate of bladder irrigation`,
        `Return to theatre immediately for cystoscopy`,
        `Give tranexamic acid and observe for one hour`,
        `Bladder washout with a bladder syringe to evacuate clot and unblock the catheter`,
        `Remove the catheter and insert a two-way catheter`,
      ],
      correctAnswer: 3,
      explanation: `The catheter is blocked with clot and the bladder is distending with irrigant, which risks further bleeding and capsular perforation. The immediate step is manual bladder washout with a bladder syringe through the three-way catheter. Increasing irrigation into a blocked system worsens distension. Return to theatre is needed only if washout fails or bleeding continues. Tranexamic acid does not relieve the obstruction. A two-way catheter cannot provide continuous irrigation, which is needed after washout.`,
    },
    {
      id: 'q21',
      question: `A 26-year-old woman who is 24 weeks pregnant has sudden right loin pain radiating to the groin with microscopic haematuria. She is afebrile with normal renal function. What is the most appropriate first imaging investigation?`,
      options: [
        `Non-contrast CT of the kidneys, ureters and bladder`,
        `Intravenous urography`,
        `MRI urography`,
        `Plain abdominal radiograph`,
        `Renal and bladder ultrasound`,
      ],
      correctAnswer: 4,
      explanation: `Ultrasound is the first-line imaging for suspected renal colic in pregnancy because it uses no ionising radiation, although physiological hydronephrosis (especially on the right) complicates interpretation. MRI urography or low-dose CT is reserved for cases where the result will change management. Standard CT and intravenous urography expose the fetus to radiation and are avoided as initial tests. A plain radiograph adds radiation with little diagnostic value. Analgesia should be paracetamol and opioids rather than NSAIDs at this gestation.`,
    },
    {
      id: 'q22',
      question: `A 35-year-old man has uncomplicated left renal colic. CT KUB shows a 7 mm stone at the left vesicoureteric junction with mild hydronephrosis. He is afebrile, creatinine is normal and his pain is controlled with diclofenac. Which management is most appropriate?`,
      options: [
        `Urgent percutaneous nephrostomy`,
        `Medical expulsive therapy with tamsulosin and outpatient review with imaging`,
        `Emergency open ureterolithotomy`,
        `Immediate ureteric stent insertion`,
        `Intravenous antibiotics and admission for observation`,
      ],
      correctAnswer: 1,
      explanation: `A distal ureteric stone larger than 5 mm in a patient without infection, renal impairment or uncontrolled pain is suitable for medical expulsive therapy with an alpha-blocker, which the EAU guideline supports for distal stones over 5 mm, with analgesia and review with imaging within a few weeks. Urgent decompression by nephrostomy or stent is for infection, acute kidney injury or intractable pain. Open surgery is not a first-line emergency treatment. Antibiotics are not needed without infection.`,
    },
    {
      id: 'q23',
      question: `A 67-year-old hypertensive man presents with sudden severe left loin pain radiating to the groin. He is pale and sweaty with a blood pressure of 88/50 mmHg. Urinalysis shows a trace of blood. He has never had renal colic before. What is the most important diagnosis to exclude first?`,
      options: [
        `Obstructed infected left kidney`,
        `Acute diverticulitis`,
        `Leaking abdominal aortic aneurysm`,
        `Left renal vein thrombosis`,
        `Acute pancreatitis`,
      ],
      correctAnswer: 2,
      explanation: `A first episode of apparent left renal colic in an older hypertensive man with shock is a leaking abdominal aortic aneurysm until proved otherwise; retroperitoneal blood can irritate the ureter and cause microscopic haematuria. Abdominal examination for a pulsatile mass and bedside ultrasound or CT angiography should follow immediately, with vascular referral. An obstructed infected kidney would usually cause fever, and simple colic does not cause shock. Diverticulitis, pancreatitis and renal vein thrombosis fit the picture less well.`,
    },
    {
      id: 'q24',
      question: `A 4-year-old boy is brought with acute urinary retention. His mother reports straining and dribbling for several months and passing "sand" in his urine. Examination shows a distended bladder; on gentle palpation a hard nodule is felt along the ventral penile urethra. What is the most likely cause?`,
      options: [
        `Posterior urethral valves`,
        `Phimosis`,
        `Meatal stenosis`,
        `Urethral calculus`,
        `Pelvic rhabdomyosarcoma`,
      ],
      correctAnswer: 3,
      explanation: `A hard nodule palpable along the urethra in a child who passes gritty material and has chronic straining points to a urethral calculus, usually originating as an endemic bladder stone, still seen in parts of northern Nigeria and associated with poor diet. Posterior urethral valves present in infancy and are not palpable. Phimosis and meatal stenosis are visible at the tip. Rhabdomyosarcoma presents as a pelvic mass and may cause retention, but would not produce a hard urethral nodule or passage of sand.`,
    },
    {
      id: 'q25',
      question: `A 19-year-old man presents with an erection that has lasted six hours. Aspiration from the corpora drains dark blood without detumescence. Intracavernosal phenylephrine is now to be given. Which regimen and precaution is most appropriate?`,
      options: [
        `Undiluted phenylephrine 10 mg as a single bolus without monitoring`,
        `Intravenous phenylephrine infusion titrated to blood pressure`,
        `Intracavernosal adrenaline 1 mg repeated every 15 minutes`,
        `Oral terbutaline alone and review in four hours`,
        `Dilute phenylephrine (100–500 µg/mL) in 1 mL aliquots every 3–5 minutes for up to an hour, with blood pressure and pulse monitoring`,
      ],
      correctAnswer: 4,
      explanation: `For ischaemic priapism that persists after aspiration, guidelines recommend intracavernosal phenylephrine diluted to 100–500 micrograms per mL, given in 1 mL aliquots every 3–5 minutes for up to about one hour, with monitoring for hypertension and reflex bradycardia. A large undiluted bolus risks severe hypertension, arrhythmia and stroke. Intravenous phenylephrine does not act selectively on the corpora. Adrenaline has more cardiac effects and is not the agent of choice. Oral terbutaline has weak evidence and would waste time at six hours.`,
    },
  ],
};

export default article;
