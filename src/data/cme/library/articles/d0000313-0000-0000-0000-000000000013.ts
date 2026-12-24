import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Urological Surgery: Common Conditions and Their Management`,

  overview: `A 68-year-old retired civil servant is brought to the emergency department at midnight. He has not passed urine for fourteen hours and is in great distress. For three years he has had a poor stream, nocturia four times a night and the feeling that his bladder never empties; a patent medicine vendor sold him "prostate tablets" that he took for a few months. His bladder is palpable to the umbilicus, the prostate feels large, firm and smooth on rectal examination, and his serum creatinine, when it returns, is 210 µmol/L. A house officer makes two attempts at urethral catheterisation with a 14 Fr Foley catheter, and blood appears at the meatus. What should happen next, and who should do it? Once the bladder is drained, how will we decide whether this is benign prostatic hyperplasia or prostate cancer, whether the kidneys will recover, and which operation, if any, he needs?

This patient illustrates the reality of urology on a Nigerian surgical take. Urological conditions make up a large share of general surgical admissions and of the emergencies a junior surgeon must handle alone at night: acute urinary retention, ureteric colic, the obstructed infected kidney, testicular torsion, priapism, paraphimosis and injuries to the kidney, bladder and urethra. They also include some of the commonest cancers in our population. Prostate cancer is the most frequently diagnosed cancer in Nigerian men, and many of them present for the first time with bone pain, anaemia or paraplegia from metastatic disease.

**Urology** is the surgical specialty concerned with the kidneys, ureters, bladder, urethra and the male genital organs (prostate, seminal vesicles, testes, epididymides and penis), together with the adrenal glands in many units. This lecture is built around the conditions that a final-year student must recognise and begin to manage, and that a registrar must be able to manage completely and defend in the WACS and NPMCN examinations:

- urinary stone disease (urolithiasis) and the obstructed kidney;
- benign prostatic hyperplasia and male lower urinary tract symptoms;
- acute and chronic urinary retention, catheterisation and suprapubic cystostomy;
- urethral stricture disease;
- prostate, bladder and kidney cancer;
- the acute scrotum and the penile emergencies;
- injuries of the urinary tract.

Throughout, the emphasis is on safe first steps, on structured investigation and on choosing the right treatment for the facilities available. Many of our hospitals have no lithotripter, limited access to CT and endoscopy, and patients who pay for their care out of pocket. A good urological surgeon in this setting must know both the modern standard and the safe alternative when that standard is not available. Neighbouring subjects, such as paediatric urology, renal transplantation and genitourinary infections in detail, are covered in other library articles; here they appear only where they bear directly on the common adult conditions.`,

  learningObjectives: [
    `Describe the applied anatomy and physiology of the upper and lower urinary tract that explain the presentation of stones, obstruction, retention and urological injury.`,
    `Take a focused urological history, examine the abdomen, genitalia and prostate, and select and interpret the appropriate investigations, including urinalysis, PSA, ultrasound, CT urography, urethrography and cystoscopy.`,
    `Manage ureteric colic and recognise the obstructed infected kidney as an emergency that requires drainage, choosing between medical expulsive therapy, shock wave lithotripsy, ureteroscopy and percutaneous nephrolithotomy.`,
    `Assess and treat men with lower urinary tract symptoms due to benign prostatic hyperplasia, including the indications for and complications of transurethral and open prostatectomy.`,
    `Manage acute and chronic urinary retention safely, including failed urethral catheterisation, suprapubic cystostomy and post-obstructive diuresis.`,
    `Outline the evaluation, staging and stage-appropriate treatment of prostate, bladder and renal cancer, and the emergency management of metastatic spinal cord compression.`,
    `Diagnose and treat testicular torsion, priapism, paraphimosis and Fournier's gangrene without harmful delay.`,
    `Classify and manage renal, bladder and urethral injuries, and adapt urological practice to resource-limited settings.`,
  ],

  sections: [
    {
      title: `Applied Anatomy and Physiology`,
      content: `Most urological presentations can be predicted from anatomy. The urinary tract is a muscular conduit with three natural narrowings in the ureter, a reservoir that must store at low pressure and empty completely, and an outlet whose resistance is controlled by smooth and striated muscle that the prostate surrounds.`,
      subsections: [
        {
          title: `The kidney and ureter`,
          content: `The kidneys lie retroperitoneally on the posterior abdominal wall from about T12 to L3, the right slightly lower than the left because of the liver. Each is enclosed in a fibrous capsule, perinephric fat and Gerota's fascia, which contains haemorrhage from a kidney injury and limits the local spread of renal cancer. The renal hilum contains, from front to back, the renal vein, the renal artery and the pelvis. The renal arteries are **end arteries**: segmental branches do not anastomose, so occlusion of a segmental artery causes infarction of that segment, and the avascular plane of Brödel between the anterior and posterior divisions is used in some open stone operations.

The ureter is about 25–30 cm long. It runs on the psoas muscle, crosses the common iliac bifurcation at the pelvic brim, and enters the bladder obliquely through an intramural tunnel that forms a flap valve against reflux. Its three narrowest points are the **pelviureteric junction (PUJ)**, the crossing of the iliac vessels and the **vesicoureteric junction (VUJ)**, and these are where stones lodge; the VUJ is the narrowest of all. The ureter's blood supply is segmental, from the renal artery above, the gonadal and iliac vessels in the middle and the vesical arteries below, running in the adventitia, so careless stripping during surgery causes ischaemic strictures.

Pain from the kidney and upper ureter is felt in the loin and costovertebral angle (T10–L1 segments). As a stone descends, pain is referred to the iliac fossa, the groin, the testis or labium (genitofemoral nerve), and finally, at the VUJ, to the tip of the penis with frequency and urgency because the stone irritates the trigone.`,
        },
        {
          title: `The bladder, prostate and urethra`,
          content: `The bladder is an extraperitoneal reservoir that, in the adult, lies behind the pubic symphysis when empty and rises into the abdomen as it fills. A distended bladder strips the peritoneum upwards off the anterior abdominal wall, which is why a **suprapubic cystostomy is safe only when the bladder is full** and palpable or clearly seen on ultrasound. The dome is covered by peritoneum, so a blow to a full bladder ruptures it intraperitoneally, whereas a pelvic fracture tears the extraperitoneal part.

The prostate surrounds the proximal urethra below the bladder neck. McNeal's zonal anatomy is examinable:

| Zone | Proportion of normal gland | Clinical importance |
|---|---|---|
| Peripheral zone | About 70% | Origin of most prostate cancers; palpable on rectal examination |
| Central zone | About 25% | Surrounds the ejaculatory ducts; few cancers arise here |
| Transition zone | About 5% | Surrounds the urethra; site of benign prostatic hyperplasia |
| Anterior fibromuscular stroma | Non-glandular | Rarely involved |

The male urethra is about 18–20 cm long. The **posterior urethra** comprises the prostatic and membranous parts; the membranous urethra passes through the external (striated) sphincter and is tethered to the perineal membrane, which explains why it is torn when the pelvis is fractured. The **anterior urethra** comprises the bulbar and penile (pendulous) parts within the corpus spongiosum; the bulbar urethra is crushed against the pubis in a straddle injury and is the commonest site of post-infective and post-instrumentation strictures.`,
        },
        {
          title: `Physiology of storage and voiding`,
          content: `During storage the detrusor relaxes under sympathetic (T10–L2, hypogastric nerve, beta-3 receptors) control while the bladder neck and external sphincter contract (alpha-1 receptors in the bladder neck and prostate, and the pudendal nerve, S2–S4, to the striated sphincter). Voiding is coordinated by the pontine micturition centre: parasympathetic (S2–S4, pelvic nerve, muscarinic M3 receptors) contraction of the detrusor with simultaneous relaxation of the outlet. These receptors are the targets of the drugs used for lower urinary tract symptoms: **alpha-1 blockers** relax the prostatic smooth muscle, **antimuscarinics** and **beta-3 agonists** reduce detrusor overactivity.

When the outlet is obstructed, the detrusor first hypertrophies and generates higher voiding pressures. The bladder wall becomes trabeculated, saccules and diverticula form, and the residual urine increases. Eventually the detrusor decompensates, the bladder dilates and chronic retention develops. If storage pressures rise high enough, they are transmitted to the upper tracts, producing bilateral hydronephrosis and renal impairment: **high-pressure chronic retention**, the most dangerous form of bladder outlet obstruction.`,
        },
      ],
    },
    {
      title: `Clinical Assessment and Investigations`,
      content: `A urological history covers pain, haematuria, lower urinary tract symptoms (LUTS), fever, sexual function and previous instrumentation, together with a drug history (anticholinergics, decongestants and opioids precipitate retention; anticoagulants unmask, but never explain away, haematuria), occupation (dye and rubber workers for bladder cancer), smoking, and residence or childhood swimming in rivers and lakes (schistosomiasis). Examination includes the abdomen and loins, the external genitalia with the patient standing and lying, the inguinal regions and a digital rectal examination (DRE) of the prostate.`,
      subsections: [
        {
          title: `Lower urinary tract symptoms`,
          content: `LUTS describe symptoms, not a diagnosis, and are best grouped into three phases:

| Phase | Symptoms | Usual meaning |
|---|---|---|
| Storage | Frequency, urgency, urge incontinence, nocturia | Detrusor overactivity, infection, stone, carcinoma in situ, nocturnal polyuria |
| Voiding | Hesitancy, poor or intermittent stream, straining, terminal dribbling | Bladder outlet obstruction or poor detrusor contractility |
| Post-micturition | Incomplete emptying, post-micturition dribble | Residual urine; urine trapped in the bulbar urethra |

The **International Prostate Symptom Score (IPSS)** quantifies seven symptoms, each scored 0–5, giving a total of 0–35: mild 0–7, moderate 8–19, severe 20–35, with a separate quality-of-life question. A **frequency-volume chart** over three days distinguishes nocturnal polyuria (more than about one third of the 24-hour output produced at night, often from heart failure, oedema mobilisation or evening fluids) from reduced bladder capacity. Storage symptoms in a smoker, especially dysuria without infection, should prompt cystoscopy and cytology for carcinoma in situ.`,
        },
        {
          title: `Haematuria`,
          content: `Visible (macroscopic) haematuria in an adult is a cancer symptom until proven otherwise. Roughly 10–20% of adults with visible haematuria have a urological malignancy in most series, most often bladder cancer. Timing helps localise the source: initial haematuria suggests the urethra or prostate, terminal haematuria the bladder neck or trigone (classically schistosomiasis or a stone), and total haematuria the bladder or upper tract. Painless haematuria suggests tumour; painful haematuria suggests stone or infection, though tumours can bleed and form clots that cause colic.

| Cause group | Examples |
|---|---|
| Neoplastic | Bladder urothelial or squamous carcinoma, renal cell carcinoma, upper tract urothelial carcinoma, prostate cancer |
| Inflammatory and infective | Bacterial cystitis, schistosomiasis, tuberculosis, radiation cystitis |
| Calculous | Renal, ureteric or bladder stones |
| Prostatic | Vascular benign prostatic hyperplasia |
| Traumatic and iatrogenic | Renal or bladder injury, catheterisation, recent surgery |
| Medical (nephrological) | Glomerulonephritis, IgA nephropathy, sickle cell nephropathy (papillary necrosis), coagulopathy |

Red cell casts, dysmorphic red cells, proteinuria and hypertension point to a glomerular cause, which is a nephrological rather than a urological problem. Everyone else with visible haematuria needs **upper tract imaging (CT urography where available, otherwise ultrasound with IVU) and cystoscopy**, plus urine culture and cytology.`,
        },
        {
          title: `Laboratory tests and PSA`,
          content: `Urinalysis (dipstick and microscopy) and culture are the foundation: nitrites and leucocytes suggest infection, sterile pyuria suggests tuberculosis, stone or carcinoma in situ, and the urine pH guides stone management. Serum creatinine and electrolytes are essential before contrast, in retention and in any bilateral obstruction. A full blood count may show anaemia of chronic disease, of haematuria or of marrow infiltration by metastatic prostate cancer.

**Prostate-specific antigen (PSA)** is a serine protease produced by prostatic epithelium. It is organ-specific but not cancer-specific. It rises with benign enlargement, prostatitis, urinary infection, retention, catheterisation and instrumentation, and is lowered by about half by 5-alpha-reductase inhibitors after six months of treatment. It should therefore not be measured during acute retention or infection; repeat it some weeks after the episode has settled. Commonly used upper reference values rise with age (for example, about 2.5 ng/mL in the 40s to about 6.5 ng/mL in the 70s in some schemes), and guidelines differ on fixed and age-specific thresholds. A PSA above 100 ng/mL in a man with bone pain is, in practice, diagnostic of metastatic prostate cancer, but tissue confirmation should still be sought whenever it is safe and affordable.`,
        },
        {
          title: `Imaging and endoscopy`,
          content: `| Investigation | Main uses | Notes |
|---|---|---|
| Ultrasound (kidneys, bladder, prostate) | Hydronephrosis, renal masses, post-void residual, prostate volume, bladder stones | Cheap, safe in pregnancy; poor for ureteric stones |
| Plain KUB radiograph | Follow-up of radio-opaque stones | Misses uric acid stones and many ureteric stones |
| Non-contrast CT KUB | Diagnosis of suspected ureteric colic | Gold standard; sensitivity and specificity above 95% |
| CT urography (multiphase) | Haematuria, upper tract tumours, renal masses, trauma | Delayed phase shows urine leaks |
| Intravenous urography (IVU) | Stone and obstruction where CT is unavailable | Contrast risk; still useful in many Nigerian centres |
| Retrograde and micturating urethrography | Urethral stricture length and site; urethral injury | Combined study defines a posterior gap |
| Uroflowmetry and post-void residual | Objective assessment of LUTS | Qmax below 10 mL/s suggests obstruction, but a weak detrusor gives the same curve; void volume should exceed 150 mL |
| Diuretic renogram (MAG3) and DMSA scan | Split function and true obstruction | Guide nephrectomy versus pyeloplasty |
| Multiparametric MRI of prostate | Detection and localisation of significant cancer before biopsy | PI-RADS score 1–5 |
| Flexible and rigid cystoscopy | Haematuria, bladder tumour, stricture, stones | Essential for diagnosis of bladder cancer |

Pressure-flow urodynamic studies are reserved for men in whom the diagnosis of obstruction is uncertain, for neurological patients and before invasive treatment when the flow rate is above 10 mL/s or the patient is young.`,
        },
      ],
    },
    {
      title: `Urinary Stone Disease: Epidemiology and Pathogenesis`,
      content: `Urolithiasis is the formation of crystalline concretions in the urinary tract. Its lifetime prevalence is about 5–10% in most high-income countries and is rising worldwide with obesity, diabetes, dietary change and hotter climates; recurrence is common, with roughly half of untreated stone formers forming another stone within about ten years. Men are affected more often than women. In Nigeria, upper tract stones are seen regularly in urological practice, though published series suggest they are less common than in the "stone belt" of the Middle East and South Asia; endemic bladder stones in malnourished children, once common in the northern states, are now less frequent but still encountered.`,
      subsections: [
        {
          title: `How stones form`,
          content: `Stones form when urine becomes **supersaturated** with a salt, allowing crystals to nucleate, grow and aggregate, and when those crystals are retained long enough to become a stone. Retention is helped by Randall's plaques (subepithelial calcium phosphate deposits at the renal papillae), stasis and foreign bodies. Natural **inhibitors** of crystallisation, especially urinary citrate, magnesium and glycoproteins such as uromodulin, normally prevent this. Risk factors therefore fall into four groups:

- **Low urine volume:** hot climates, outdoor work, poor fluid intake; probably the most important modifiable factor in our environment.
- **Excess promoters:** hypercalciuria (idiopathic, primary hyperparathyroidism, immobilisation, sarcoidosis), hyperoxaluria (dietary, enteric after small bowel resection or bariatric surgery), hyperuricosuria (gout, high purine diet, tumour lysis), cystinuria.
- **Deficient inhibitors:** hypocitraturia (renal tubular acidosis, chronic diarrhoea, thiazides with hypokalaemia).
- **Anatomical and infective factors:** PUJ obstruction, medullary sponge kidney, horseshoe kidney, urinary diversion, bladder outlet obstruction, neurogenic bladder, and infection with urease-producing organisms.`,
        },
        {
          title: `Stone types`,
          content: `| Stone | Approximate frequency | Radiology | Key associations and treatment points |
|---|---|---|---|
| Calcium oxalate | Most common (often 60–70% alone or mixed) | Radio-opaque | Hypercalciuria, hyperoxaluria, hypocitraturia, low urine volume |
| Calcium phosphate | About 10–15% | Radio-opaque | Renal tubular acidosis, hyperparathyroidism, alkaline urine |
| Uric acid | About 5–10% | Radiolucent on X-ray, visible on CT | Acid urine, gout, metabolic syndrome, tumour lysis; dissolves with urinary alkalinisation |
| Struvite (magnesium ammonium phosphate) | About 5–10% | Radio-opaque, often staghorn | Urease-producing organisms such as Proteus and Klebsiella; must be completely cleared |
| Cystine | 1–2% | Faintly opaque, ground-glass | Autosomal recessive cystinuria; young patients, recurrent, hard to fragment |
| Drug stones (e.g. indinavir) | Rare | Radiolucent even on CT | Antiretroviral history in patients with HIV |

Recognising a probable uric acid stone matters, because it may be dissolved with oral potassium citrate or sodium bicarbonate, aiming for a urine pH of about 6.5–7.2, avoiding surgery altogether. Struvite stones are infection stones: the bacteria live within the stone, so antibiotics alone cannot sterilise the urine and incomplete removal leads to rapid regrowth.`,
        },
      ],
    },
    {
      title: `Urinary Stone Disease: Diagnosis and Management`,
      content: `Ureteric colic is one of the most severe pains known. It is sudden, colicky on a constant background, radiates from loin to groin, and makes the patient restless and unable to lie still, unlike the patient with peritonitis who lies motionless. Nausea and vomiting are common, and microscopic haematuria is present in most, though its absence does not exclude a stone.`,
      subsections: [
        {
          title: `Differential diagnosis of loin pain`,
          content: `Always consider conditions that kill if missed. In a man over 60 with "renal colic" for the first time, **a leaking abdominal aortic aneurysm must be excluded**. Other differentials include acute pyelonephritis, renal infarction, appendicitis (especially retrocaecal), biliary colic, diverticulitis, ectopic pregnancy and ovarian torsion in women, testicular torsion presenting with referred abdominal pain, and, in our patients with sickle cell disease, papillary necrosis or a sickle crisis.`,
        },
        {
          title: `Initial assessment and analgesia`,
          content: `The essential questions are: is there a stone, where is it and how big is it, is the kidney obstructed, is the urine infected, and is there one functioning kidney or two? Investigations include urinalysis and culture, full blood count, creatinine and electrolytes, serum calcium and urate, a pregnancy test in women of childbearing age, and imaging. **Non-contrast CT KUB** is the imaging of choice in adults; ultrasound is first line in pregnancy and in children, and in many of our centres ultrasound plus a plain film or IVU is what is available.

Analgesia comes first. **NSAIDs are first-line**, because they relieve pain, reduce ureteric oedema and reduce the need for rescue analgesia more effectively than opioids: diclofenac 75 mg intramuscularly or 100 mg rectally is widely used, with intravenous paracetamol 1 g as an alternative or adjunct, and an opioid such as morphine reserved for pain not controlled by these. Avoid NSAIDs in renal impairment, a solitary kidney, dehydration, peptic ulcer disease and late pregnancy. Forced intravenous hydration does not speed stone passage and is not recommended beyond correcting dehydration.`,
        },
        {
          title: `The obstructed infected kidney`,
          content: `A stone that obstructs an infected kidney creates a closed space of pus under pressure. The patient has loin pain with fever, rigors, tachycardia or hypotension, and may progress rapidly to septic shock and death. This is a **urological emergency**: antibiotics cannot penetrate an obstructed collecting system, and **urgent decompression** is mandatory.

1. Resuscitate with intravenous fluids, take blood and urine cultures and start broad-spectrum intravenous antibiotics immediately according to the local antibiogram (for example, ceftriaxone, or gentamicin if renal function allows, with escalation for known resistant organisms).
2. Decompress the kidney within hours by **percutaneous nephrostomy** under ultrasound guidance or by **retrograde ureteric stent (JJ stent)** insertion; a randomised trial by Pearle and colleagues found the two equally effective, and the choice depends on local skills, the patient's coagulation and fitness for anaesthesia.
3. Do **not** attempt definitive stone removal (ureteroscopy or lithotripsy) until the infection has resolved, because manipulation of an infected system can precipitate overwhelming sepsis.
4. Treat the stone electively once the patient is well and the urine is sterile.

Other indications for urgent intervention are obstruction of a solitary or transplanted kidney, bilateral obstruction, acute kidney injury and pain that cannot be controlled.`,
        },
        {
          title: `Conservative management and expulsive therapy`,
          content: `Most small ureteric stones pass spontaneously. The likelihood falls with size and proximal position: most stones of 5 mm or less pass, but the chance falls substantially for stones of 6–10 mm, and stones larger than 10 mm seldom pass. Observation is appropriate for a patient with a small stone, controlled pain, no infection and good renal function, with review and repeat imaging within about four to six weeks, because silent obstruction can destroy a kidney.

**Medical expulsive therapy (MET)** with an alpha-blocker, usually tamsulosin 0.4 mg orally once daily, relaxes ureteric smooth muscle. The large SUSPEND trial (Pickard and colleagues, Lancet 2015) found no overall benefit for stones under 10 mm, but subsequent meta-analyses suggest a benefit for **distal ureteric stones larger than 5 mm**, and guidelines (EAU, AUA) continue to offer MET in that group. It should be stopped if there is infection, uncontrolled pain or worsening renal function.`,
        },
        {
          title: `Active stone removal`,
          content: `| Situation | Preferred options | Comments |
|---|---|---|
| Renal stone under 10 mm | Shock wave lithotripsy (SWL) or flexible ureteroscopy (RIRS) | Observation for small asymptomatic calyceal stones |
| Renal stone 10–20 mm | SWL, RIRS or percutaneous nephrolithotomy (PCNL) | Lower pole stones over 10 mm clear poorly with SWL |
| Renal stone over 20 mm or staghorn | PCNL | Complete clearance is the goal, especially for struvite |
| Proximal ureteric stone under 10 mm | SWL or ureteroscopy | Both acceptable |
| Distal ureteric stone, or any ureteric stone over 10 mm | Ureteroscopy (rigid or flexible) with laser or pneumatic lithotripsy | Highest stone-free rates in one session; SWL remains an option for distal stones under 10 mm |
| Any stone with no endourology available | Open or laparoscopic pyelolithotomy, nephrolithotomy or ureterolithotomy | Still appropriate in many resource-limited centres |

Contraindications to SWL include pregnancy, uncorrected coagulopathy, untreated urinary infection, distal obstruction, and an arterial aneurysm near the stone. Very hard stones (cystine, calcium oxalate monohydrate, brushite) and a skin-to-stone distance over about 10 cm in obese patients predict SWL failure. Complications of ureteroscopy include ureteric perforation, avulsion (the most feared), stricture and sepsis; of PCNL, bleeding (occasionally needing angioembolisation), pleural injury with supracostal access, colonic injury and sepsis.

Open stone surgery has largely disappeared in high-income countries but remains a legitimate and safe option in Nigeria where endourological equipment or expertise is lacking, provided the surgeon follows the same principle of complete clearance and preserves renal tissue. A non-functioning, infected stone-bearing kidney with a normal contralateral kidney is best treated by **nephrectomy**.`,
        },
        {
          title: `Metabolic evaluation and prevention`,
          content: `Every stone should be analysed when it can be retrieved. All patients need basic evaluation: urinalysis, serum calcium, urate, creatinine and bicarbonate. High-risk patients (children, recurrent formers, bilateral or staghorn stones, solitary kidney, cystine or uric acid stones, bowel disease) need a **24-hour urine collection** for volume, calcium, oxalate, urate, citrate, sodium and, where relevant, cystine.

General advice applies to all: drink enough fluid to pass **at least 2–2.5 litres of urine a day**, more in hot weather and outdoor work; reduce salt and animal protein; keep a **normal dietary calcium** intake, because restricting calcium increases intestinal oxalate absorption and stone risk. Specific therapies include thiazides for hypercalciuria, potassium citrate for hypocitraturia and uric acid stones, allopurinol for hyperuricosuric calcium stones, and high fluid intake with urinary alkalinisation for cystinuria. A raised serum calcium needs parathyroid hormone measurement to exclude primary hyperparathyroidism.`,
        },
      ],
    },
    {
      title: `Benign Prostatic Hyperplasia`,
      content: `Benign prostatic hyperplasia (BPH) is a histological diagnosis: proliferation of the stromal and epithelial cells of the transition zone. Benign prostatic enlargement (BPE) is the clinical finding of a large gland, and benign prostatic obstruction (BPO) is the obstruction it causes. These are not the same: a large gland may cause no symptoms, and a small fibrous gland can obstruct severely. Histological BPH is age-dependent: it is uncommon before 40, present in about half of men in their fifties and in about 90% of men in their eighties in autopsy studies.

BPH requires **androgens**: testosterone is converted by 5-alpha-reductase (type 2 in the prostate) to dihydrotestosterone, which drives growth, and men castrated before puberty do not develop BPH. Obstruction has a **static** component (the bulk of the gland) and a **dynamic** component (alpha-1 adrenergic smooth muscle tone), which is why both shrinking the gland and relaxing the muscle help.`,
      subsections: [
        {
          title: `Assessment of a man with LUTS`,
          content: `The aim is to confirm that symptoms are due to BPO, exclude other causes, look for complications and judge how bothersome the symptoms are.

- **History:** IPSS and quality of life, frequency-volume chart, haematuria, dysuria, neurological disease, diabetes, drugs, sexual function, previous urethral instrumentation or gonorrhoea (stricture).
- **Examination:** palpable bladder; DRE for size, consistency, nodularity and loss of the median sulcus (a hard, nodular or asymmetrical gland suggests cancer); a brief neurological examination including perineal sensation and anal tone.
- **Investigations:** urinalysis, creatinine, PSA after counselling, ultrasound for post-void residual and prostate volume and to look for hydronephrosis, bladder stones and diverticula; uroflowmetry where available.
- **Further tests** as indicated: cystoscopy for haematuria, urethrography if a stricture is suspected, urodynamics if the diagnosis is uncertain.

Clinical estimation of size on DRE commonly underestimates large glands. Transabdominal ultrasound gives a sufficient volume for treatment planning and for choosing between endoscopic and open surgery.`,
        },
        {
          title: `Conservative and medical treatment`,
          content: `Men with mild, non-bothersome symptoms and no complications can be managed by **watchful waiting** with lifestyle advice: reduce evening fluids, caffeine and alcohol, void twice in succession, and review drugs. Medical therapy is offered when symptoms are bothersome:

| Drug class | Example and usual adult dose | Effect | Important adverse effects |
|---|---|---|---|
| Alpha-1 blocker | Tamsulosin 0.4 mg orally once daily; alfuzosin 10 mg once daily; doxazosin titrated 1–8 mg daily | Rapid symptom relief within days to weeks | Postural hypotension, dizziness, ejaculatory dysfunction, intraoperative floppy iris syndrome during cataract surgery |
| 5-alpha-reductase inhibitor (5-ARI) | Finasteride 5 mg once daily; dutasteride 0.5 mg once daily | Shrinks gland by about 20–30% over 6–12 months; reduces risk of retention and surgery | Reduced libido, erectile and ejaculatory dysfunction, gynaecomastia; halves PSA |
| Combination (alpha-blocker plus 5-ARI) | As above | Best for larger glands (over about 30–40 mL) with moderate to severe symptoms | Additive adverse effects |
| Antimuscarinic or beta-3 agonist | Solifenacin 5 mg daily; mirabegron 50 mg daily | Storage symptoms | Use cautiously with significant residual urine |
| Phosphodiesterase-5 inhibitor | Tadalafil 5 mg once daily | LUTS with or without erectile dysfunction | Do not combine with nitrates |

The MTOPS and CombAT trials showed that combination therapy reduces the risk of clinical progression, acute retention and surgery more than either drug alone in men with enlarged glands. Phytotherapy (saw palmetto and similar extracts) is widely sold in Nigeria; good trials have not shown it to be better than placebo, and patients should be told so kindly.`,
        },
        {
          title: `Indications for surgery`,
          content: `Absolute or strong indications for surgical treatment of BPO include:

- refractory or recurrent acute urinary retention (failed trial without catheter);
- chronic retention with renal impairment or upper tract dilatation (high-pressure chronic retention);
- recurrent urinary tract infection due to residual urine;
- recurrent or refractory haematuria of prostatic origin despite a 5-ARI;
- bladder stones secondary to obstruction;
- large bladder diverticula causing infection or incomplete emptying;
- bothersome symptoms not adequately controlled by, or not tolerated on, medical therapy, or when the patient prefers surgery.`,
        },
        {
          title: `Surgical options`,
          content: `| Operation | Best suited to | Key points |
|---|---|---|
| Transurethral resection of the prostate (TURP) | Glands about 30–80 mL | Reference standard; monopolar or bipolar |
| Transurethral incision of the prostate (TUIP) | Small glands under about 30 mL without a median lobe | Less retrograde ejaculation |
| Open simple prostatectomy (transvesical Freyer or retropubic Millin) | Large glands over about 80 mL, bladder stones or diverticula | Widely practised in Nigeria; greater blood loss and longer stay |
| Holmium laser enucleation (HoLEP) | Any size, including very large glands | Size-independent; requires equipment and a long learning curve |
| Photoselective vaporisation and newer minimally invasive procedures | Selected patients, anticoagulated men | Variable availability and durability |

**Monopolar TURP** uses a non-conductive irrigant (1.5% glycine). Absorption of large volumes through opened venous sinuses causes **TUR syndrome**: dilutional hyponatraemia and fluid overload with confusion, restlessness, nausea, bradycardia, hypertension then hypotension, visual disturbance (glycine is a retinal inhibitory transmitter) and, in severe cases, seizures and death. Risk rises with long resection time (over about 60–90 minutes), large glands, high irrigant height and capsular perforation. Prevention is by limiting resection time, low irrigation pressure and using **bipolar TURP in normal saline**, which virtually eliminates dilutional hyponatraemia. Treatment is to stop the procedure promptly, achieve haemostasis, check serum sodium, give oxygen and a loop diuretic for overload, and give hypertonic (3%) saline in a high-dependency setting for severe symptomatic hyponatraemia, with careful monitoring to avoid excessive correction.

Other complications of prostatectomy include primary and secondary haemorrhage (clot retention requires bladder washout through a three-way catheter with continuous irrigation), infection, **retrograde ejaculation** (most men after TURP and open prostatectomy, which must be explained beforehand), erectile dysfunction in a minority, urinary incontinence (rare, from sphincter injury), bladder neck contracture and urethral stricture. The tissue must always be sent for histology, because a proportion of glands removed for apparently benign disease contain incidental cancer.`,
        },
      ],
    },
    {
      title: `Urinary Retention and Bladder Drainage`,
      content: `**Acute urinary retention (AUR)** is the sudden, painful inability to pass urine with a palpable, tender bladder. **Chronic retention** is a painless, gradually enlarging residual volume, often over 300–500 mL, sometimes with overflow incontinence or nocturnal enuresis; the patient may not know he has it. **Acute-on-chronic retention** combines a large painless bladder with a sudden inability to void. The distinction matters because chronic and acute-on-chronic retention are more often associated with renal impairment and post-obstructive diuresis.`,
      subsections: [
        {
          title: `Causes of retention`,
          content: `| Category | Causes |
|---|---|
| Obstructive | BPH, prostate cancer, urethral stricture, clot, bladder or urethral stone, meatal stenosis, phimosis, faecal impaction, pelvic mass, retroverted gravid uterus |
| Neurogenic | Spinal cord injury or compression (including metastatic prostate cancer), cauda equina syndrome, multiple sclerosis, diabetic neuropathy, herpes zoster, after spinal anaesthesia |
| Pharmacological | Anticholinergics, tricyclic antidepressants, antihistamines, opioids, sympathomimetics (cold remedies) |
| Postoperative and other | Pain, immobility, anaesthesia, constipation, alcohol excess, urinary infection |

In women, retention is uncommon and should always prompt a search for a neurological cause or a pelvic mass. In a man with retention and back pain, examine the legs, perineal sensation and anal tone, because spinal cord compression from metastatic prostate cancer can present this way.`,
        },
        {
          title: `Urethral catheterisation`,
          content: `Catheterisation is a sterile surgical procedure, not a ward chore. Use the smallest suitable catheter (usually 12–16 Fr Foley for retention; a 20–22 Fr three-way catheter for clot retention), adequate lignocaine gel instilled several minutes before insertion, and full aseptic technique. Inflate the balloon only after urine flows, to avoid inflating it in the urethra. Record the **residual volume** drained, which distinguishes acute from chronic retention, and always replace the foreskin to prevent paraphimosis.

If gentle insertion fails, do not use force or repeated attempts. A coudé (curved tip) catheter may pass an enlarged median lobe; failure should otherwise prompt senior review, flexible cystoscopy with guidewire placement where available, or **suprapubic cystostomy**. Blood at the meatus after failed attempts suggests a false passage, and further blind attempts will worsen it.`,
        },
        {
          title: `Suprapubic cystostomy`,
          content: `A suprapubic catheter (SPC) may be placed percutaneously by trocar or by open cystostomy. Percutaneous insertion is safe when:

- the bladder is distended and palpable or clearly seen on ultrasound;
- the puncture is in the midline about two finger-breadths above the pubic symphysis, aiming slightly caudally;
- urine is first aspirated with a needle along the intended track.

It is relatively contraindicated when the bladder cannot be felt or seen, after previous lower abdominal or pelvic surgery (bowel may be adherent), when bladder cancer is suspected (tumour seeding) and in uncorrected coagulopathy. Ultrasound guidance reduces bowel injury. **Open cystostomy** under local or spinal anaesthesia remains a valuable and safe skill where trocar kits or ultrasound are unavailable.`,
        },
        {
          title: `After drainage`,
          content: `**Post-obstructive diuresis** follows relief of chronic or acute-on-chronic retention with renal impairment, because of accumulated urea, salt and water and temporary tubular concentrating failure. A urine output of more than about 200 mL per hour for two or more consecutive hours is a commonly used warning sign. Manage with hourly urine output, daily weights, lying and standing blood pressure, twice-daily electrolytes initially, and free oral fluids; if the patient cannot keep up orally or becomes hypotensive, give intravenous isotonic fluid at a fraction (often about two thirds to three quarters) of the previous hour's output rather than matching it volume for volume, which can perpetuate the diuresis. Transient haematuria after drainage is common and settles; slow or intermittent drainage has not been shown to prevent it.

In AUR due to BPH, starting an alpha-blocker (for example alfuzosin or tamsulosin) at catheterisation and attempting a **trial without catheter (TWOC)** after two or three days improves the chance of successful voiding (in the ALFAUR trial, about 62% versus 48% with placebo). Men who fail TWOC, or who had high-pressure chronic retention with renal impairment, are usually best treated by prostatectomy once renal function has stabilised; the long-term catheter is a last resort for men unfit for surgery.`,
        },
      ],
    },
    {
      title: `Urethral Stricture Disease`,
      content: `A urethral stricture is a narrowing of the anterior urethra caused by **spongiofibrosis**, scarring of the urethral epithelium and the underlying corpus spongiosum. Narrowing of the posterior urethra is usually called a stenosis or, after pelvic fracture, a pelvic fracture urethral injury (PFUI), because it is a distraction defect rather than spongiofibrosis. Stricture disease is a major part of urological practice in Nigeria, where historically it followed untreated or poorly treated gonococcal urethritis; increasingly, our strictures are **iatrogenic** (traumatic or prolonged catheterisation, transurethral surgery) or **traumatic** (straddle injury, pelvic fracture), with lichen sclerosus an important cause of long penile and meatal strictures.`,
      subsections: [
        {
          title: `Presentation and evaluation`,
          content: `Patients, often younger than those with BPH, describe a slow, sometimes spraying stream, straining, prolonged voiding, post-micturition dribbling, recurrent urinary infection, epididymo-orchitis, periurethral abscess or, in neglected cases, the **"watering-can perineum"** of multiple urethrocutaneous fistulae. Acute retention may occur. A previous history of urethral discharge, catheterisation or perineal trauma is typical.

Uroflowmetry shows a characteristic flat, plateau-shaped curve. The key investigation is a **combined retrograde urethrogram and micturating cystourethrogram**, which shows the site, length and number of strictures; for a PFUI with a suprapubic catheter in place, a simultaneous "up and downogram" through the urethra and the SPC defines the length of the gap. Urethroscopy and, in some centres, ultrasound urethrography supplement these.`,
        },
        {
          title: `Treatment options`,
          content: `| Procedure | Indication | Comments |
|---|---|---|
| Urethral dilatation (sounds or balloon) | Temporising; unfit patients | Seldom curative; risk of false passage |
| Direct vision internal urethrotomy (DVIU) | Short (under about 1.5–2 cm) first-time bulbar stricture | Success falls sharply with repeated urethrotomies; repeated DVIU is not recommended |
| Excision and primary anastomosis (EPA) | Short bulbar strictures, roughly 1–2.5 cm | Highest long-term success, often above 90% |
| Substitution urethroplasty (buccal mucosal graft or flap) | Longer bulbar and penile strictures | Buccal mucosa is the graft of choice |
| Staged urethroplasty | Complex, infected or lichen sclerosus strictures, failed repairs | First stage lays the urethra open; second stage closes it months later |
| Delayed anastomotic posterior urethroplasty | Pelvic fracture urethral injury | Done about three months after injury through a perineal approach |
| Perineal urethrostomy | Very long or recurrent disease, unfit patients | Simple, durable, patient sits to void |

A common error in our setting is to offer repeated dilatations or urethrotomies for years. If a short bulbar stricture recurs after one urethrotomy, the patient should be offered **urethroplasty**, ideally in a centre with reconstructive experience.`,
        },
      ],
    },
    {
      title: `Prostate Cancer`,
      content: `Prostate cancer is the second commonest cancer in men worldwide and, according to GLOBOCAN estimates, the commonest cancer in Nigerian men. Men of African ancestry have among the highest incidence and mortality rates in the world, and in Nigeria many present late, with locally advanced or metastatic disease. Risk factors are **age**, **African ancestry** and **family history** (particularly BRCA2 mutations and Lynch syndrome); diet and obesity probably contribute. More than 95% are **acinar adenocarcinomas**, most arising in the peripheral zone.`,
      subsections: [
        {
          title: `Presentation`,
          content: `Early, organ-confined prostate cancer is usually asymptomatic. It is found through a raised PSA or an abnormal DRE. LUTS in a man with prostate cancer are often due to coexisting BPH. Locally advanced disease causes outflow obstruction, haematuria, haemospermia and, by compressing the ureters, bilateral hydronephrosis and renal failure. Metastatic disease presents with **bone pain** (spine, pelvis, ribs; the metastases are typically osteosclerotic), pathological fractures, anaemia, weight loss, lymphoedema of the legs and **metastatic spinal cord compression**. On DRE, cancer feels hard, irregular or nodular, and the median sulcus may be obliterated; a "frozen" pelvis indicates extensive local spread.`,
        },
        {
          title: `Diagnosis, grading and staging`,
          content: `The diagnosis is made on biopsy. Where available, **multiparametric MRI** before biopsy localises suspicious lesions (PI-RADS 3–5) and allows targeted biopsy, and transperineal biopsy has a lower infection risk than the transrectal route. A systematic transrectal ultrasound-guided biopsy usually takes 10–12 cores, under antibiotic prophylaxis.

Histological grade is reported as the **Gleason score** and the **ISUP Grade Group**:

| ISUP Grade Group | Gleason score | Behaviour |
|---|---|---|
| Grade Group 1 | 6 (3+3) or less | Low grade; rarely lethal |
| Grade Group 2 | 7 (3+4) | Favourable intermediate |
| Grade Group 3 | 7 (4+3) | Unfavourable intermediate |
| Grade Group 4 | 8 | High grade |
| Grade Group 5 | 9–10 | Highest grade; worst prognosis |

Staging uses the TNM system: T1 is clinically inapparent (T1a and T1b found at TURP, T1c on biopsy for raised PSA); T2 is palpable but confined to the prostate; T3 extends through the capsule (T3a) or into the seminal vesicles (T3b); T4 invades adjacent structures such as the bladder neck, rectum or pelvic wall. Staging investigations for intermediate and high-risk disease include MRI of the pelvis, a **bone scan** and CT of the chest, abdomen and pelvis; PSMA PET-CT is more sensitive where available. Risk groups combine these:

| Risk group (EAU, simplified) | Criteria |
|---|---|
| Low | PSA under 10 ng/mL and Grade Group 1 and cT1–cT2a |
| Intermediate | PSA 10–20 ng/mL or Grade Group 2–3 or cT2b |
| High (localised) | PSA over 20 ng/mL or Grade Group 4–5 or cT2c |
| Locally advanced | cT3–cT4 or clinically involved pelvic nodes |
| Metastatic | Distant nodes, bone or visceral metastases |`,
        },
        {
          title: `Screening and early detection`,
          content: `PSA-based screening remains contentious. The European Randomised Study of Screening for Prostate Cancer (ERSPC) showed a reduction of about one fifth in prostate cancer mortality, whereas the American PLCO trial, heavily contaminated by testing in the control arm, did not. The harms are overdiagnosis and overtreatment of indolent cancers, biopsy complications, and the urinary and sexual effects of radical treatment. Current guidelines therefore recommend **informed, shared decision-making** rather than population screening. Because of their higher risk, men of African ancestry and men with a family history or BRCA2 mutation are advised to start the discussion earlier, from about 40–45 years in European guidance; recommendations differ between bodies. In Nigeria, where most men present late, raising awareness and testing symptomatic men promptly remain the priorities.`,
        },
        {
          title: `Treatment of localised disease`,
          content: `- **Active surveillance** for low-risk (and selected favourable intermediate-risk) cancer: regular PSA, DRE, MRI and repeat biopsy, with curative treatment if the disease progresses. It avoids overtreatment without losing the window for cure.
- **Watchful waiting** for older men or those with serious comorbidity and limited life expectancy: no curative intent, with hormonal treatment when symptoms appear.
- **Radical prostatectomy** (open, laparoscopic or robot-assisted) for fit men with a life expectancy of more than about ten years and intermediate or high-risk disease. Main complications are **urinary incontinence** and **erectile dysfunction**, plus anastomotic stricture.
- **External beam radiotherapy**, combined with androgen deprivation therapy (short course for intermediate risk, two to three years for high-risk and locally advanced disease), or brachytherapy in selected patients. Side effects include radiation proctitis and cystitis and erectile dysfunction.

Radiotherapy services in Nigeria are limited and waiting times can be long, so treatment decisions must consider what can actually be delivered.`,
        },
        {
          title: `Advanced and metastatic disease`,
          content: `The mainstay is **androgen deprivation therapy (ADT)**, because prostate cancer is initially androgen-dependent:

- **Bilateral orchidectomy**, usually subcapsular, produces castrate testosterone levels within hours. It is cheap, a single procedure and requires no compliance, which makes it the most practical form of ADT for many Nigerian patients; the psychological effects must be discussed with sensitivity.
- **LHRH (GnRH) agonists**, for example goserelin 3.6 mg subcutaneously every 4 weeks or 10.8 mg every 12 weeks. They cause an initial testosterone surge (**tumour flare**) that can worsen bone pain, obstruction or spinal compression; an anti-androgen such as bicalutamide 50 mg daily is started beforehand and continued for the first few weeks.
- **GnRH antagonists** (degarelix) produce rapid castration without flare.

ADT causes hot flushes, loss of libido, erectile dysfunction, fatigue, anaemia, osteoporosis, metabolic syndrome and increased cardiovascular risk. For fit men with metastatic hormone-sensitive disease, trials such as CHAARTED, STAMPEDE and LATITUDE showed that adding **docetaxel** or an androgen receptor pathway inhibitor (abiraterone with prednisolone, enzalutamide, apalutamide) to ADT prolongs survival; **ADT alone is no longer the standard for fit men** where these drugs can be obtained. In selected fit men, particularly with high-volume disease, "triplet" therapy (ADT plus docetaxel plus darolutamide or abiraterone, as in the ARASENS and PEACE-1 trials) improves survival further. When the disease progresses despite castrate testosterone it is termed **castration-resistant prostate cancer (CRPC)**, managed with the same agents in sequence, docetaxel or cabazitaxel, radium-223 and, for BRCA-mutated disease, PARP inhibitors where available. Bone health is protected with calcium, vitamin D and zoledronic acid or denosumab, and single-fraction palliative radiotherapy relieves painful bone metastases.`,
        },
        {
          title: `Metastatic spinal cord compression`,
          content: `Back pain in a man with prostate cancer, especially thoracic or nocturnal pain, pain on coughing, leg weakness, sensory level, or sphincter disturbance, requires immediate assessment. **Metastatic spinal cord compression** is an emergency; the neurological status at the start of treatment determines the outcome, so a man who walks in usually walks out and a paraplegic usually stays paraplegic.

1. Start high-dose corticosteroids at once (commonly dexamethasone 16 mg daily with gastric protection; regimens differ between guidelines).
2. Obtain **MRI of the whole spine** urgently, within 24 hours.
3. Arrange urgent definitive treatment: radiotherapy, or decompressive surgery with stabilisation in selected fit patients.
4. For the hormone-naive patient, achieve castration **immediately** by bilateral orchidectomy or a GnRH antagonist; never start an LHRH agonist alone, because the flare can complete the paralysis.
5. Catheterise if in retention, protect pressure areas and give thromboprophylaxis.`,
        },
      ],
    },
    {
      title: `Bladder Cancer`,
      content: `Bladder cancer is the commonest malignancy of the urinary tract worldwide. In most countries over 90% are **urothelial (transitional cell) carcinomas**, with **cigarette smoking** the main risk factor, followed by occupational exposure to aromatic amines (dye, rubber, leather and paint industries), cyclophosphamide, pelvic radiotherapy and chronic irritation. In regions endemic for **Schistosoma haematobium**, chronic infection causes **squamous cell carcinoma**, which tends to affect younger patients and to present at a muscle-invasive stage. Nigerian series have reported a higher proportion of squamous cell carcinoma than Western series, particularly from schistosomiasis-endemic northern states. Long-term indwelling catheters and bladder stones also predispose to squamous cell carcinoma; adenocarcinoma arises in urachal remnants and in bladder exstrophy.`,
      subsections: [
        {
          title: `Presentation and diagnosis`,
          content: `About 80–90% present with **painless visible haematuria**. Others have storage LUTS (frequency, urgency, dysuria), particularly with carcinoma in situ, clot retention, recurrent infection, or features of advanced disease: loin pain from ureteric obstruction, uraemia, pelvic pain, leg oedema and weight loss. Bimanual examination under anaesthesia assesses fixity.

Diagnosis requires **cystoscopy** (flexible, under local anaesthetic, where available), with **CT urography** to image the upper tracts, which harbour synchronous tumours in a few per cent of patients, and urine cytology, which is sensitive for high-grade tumours and CIS but poor for low-grade tumours. Definitive diagnosis and local staging are by **transurethral resection of bladder tumour (TURBT)**: the resection must include **detrusor muscle**, because without muscle in the specimen the pathologist cannot say whether the tumour is muscle-invasive. Staging of invasive disease uses CT of the chest, abdomen and pelvis.`,
        },
        {
          title: `Staging and risk groups`,
          content: `| T stage | Definition | Group |
|---|---|---|
| Ta | Non-invasive papillary carcinoma | Non-muscle-invasive (NMIBC) |
| Tis | Carcinoma in situ: flat, high-grade | Non-muscle-invasive |
| T1 | Invades lamina propria | Non-muscle-invasive (high risk) |
| T2a and T2b | Invades inner or outer half of detrusor muscle | Muscle-invasive (MIBC) |
| T3 | Invades perivesical fat | Muscle-invasive |
| T4 | Invades prostate, uterus, vagina, pelvic or abdominal wall | Muscle-invasive, locally advanced |

About three quarters of urothelial cancers are non-muscle-invasive at diagnosis in high-income countries. NMIBC is divided into low, intermediate and high risk according to stage, grade, size, number, recurrence history and the presence of CIS; T1 high-grade tumours and CIS are high risk.`,
        },
        {
          title: `Management of bladder cancer`,
          content: `**Non-muscle-invasive disease:**

- Complete TURBT, followed by a **single immediate postoperative instillation** of intravesical chemotherapy (for example mitomycin C) within 24 hours for presumed low and intermediate-risk tumours, unless there is perforation or heavy bleeding.
- **Re-resection** within about 2–6 weeks for T1 tumours or when the first resection was incomplete or contained no muscle.
- Intermediate risk: a course of intravesical chemotherapy or BCG.
- High risk: intravesical **BCG** induction and maintenance; early radical cystectomy is considered for the highest-risk tumours and for BCG failure.
- Lifelong cystoscopic surveillance, because recurrence is common.

**Muscle-invasive disease:** the standard for fit patients is **cisplatin-based neoadjuvant chemotherapy followed by radical cystectomy** with pelvic lymphadenectomy and urinary diversion, usually an **ileal conduit** or, in selected patients, an orthotopic neobladder. Bladder-preserving **trimodal therapy** (maximal TURBT followed by chemoradiotherapy) is an alternative for selected patients. Metastatic disease is treated with platinum-based chemotherapy, immunotherapy and, increasingly, antibody-drug conjugates where accessible. In resource-limited settings, many patients with schistosomal squamous cell carcinoma present with large, fixed tumours, and palliation of bleeding (radiotherapy, intravesical alum, tumour resection) and of obstruction may be the realistic aims.`,
        },
      ],
    },
    {
      title: `Renal Cell Carcinoma and Upper Tract Tumours`,
      content: `Renal cell carcinoma (RCC) accounts for most solid renal tumours in adults and arises from the renal tubular epithelium. Risk factors include smoking, obesity, hypertension, end-stage renal disease with acquired cystic disease, and inherited syndromes, especially **von Hippel–Lindau disease** (inactivation of the VHL gene, which also underlies most sporadic clear cell cancers). It is about twice as common in men. Many are now discovered incidentally on ultrasound or CT performed for other reasons; in Nigeria, by contrast, many patients still present with large symptomatic tumours.`,
      subsections: [
        {
          title: `Pathology and presentation`,
          content: `| Subtype | Proportion | Features |
|---|---|---|
| Clear cell | About 75% | VHL pathway; most metastatic disease |
| Papillary | About 10–15% | Often multifocal; types associated with hereditary syndromes |
| Chromophobe | About 5% | Better prognosis |
| Collecting duct and medullary | Rare | Aggressive; renal medullary carcinoma occurs in young people with sickle cell trait |

The classic triad of **haematuria, loin pain and a palpable mass** occurs in only about 10% and indicates advanced disease. Other features include a new left-sided varicocele that does not empty on lying down (tumour in the left renal vein), leg oedema from inferior vena caval (IVC) thrombus, and **paraneoplastic syndromes**: hypertension (renin), polycythaemia (erythropoietin), hypercalcaemia (PTH-related peptide or bone metastases), non-metastatic hepatic dysfunction (Stauffer's syndrome), fever, anaemia and weight loss. The renal medullary carcinoma association is worth remembering in our population: a young person with sickle cell trait and haematuria with a renal mass needs urgent evaluation.`,
        },
        {
          title: `Investigation and complex cysts`,
          content: `Ultrasound distinguishes simple cysts from solid masses. Multiphase **contrast-enhanced CT** of the abdomen characterises the mass (enhancement over about 15–20 Hounsfield units suggests a solid tumour), shows the renal vein and IVC, nodes, adrenals, liver and the contralateral kidney, and CT of the chest stages the lungs. Renal biopsy is not routinely needed before surgery but is useful for small masses when surveillance or ablation is considered, and before systemic therapy for metastatic disease. Cystic masses are classified by the **Bosniak** system:

| Bosniak class | Appearance | Approach |
|---|---|---|
| I | Simple cyst: thin wall, no septa, no enhancement | Benign; no follow-up |
| II | Few thin septa, fine calcification, small hyperdense cyst | Benign; no follow-up |
| IIF | More septa or minimal thickening, needs follow-up | Imaging surveillance |
| III | Thick or irregular enhancing walls or septa | About half malignant; surgery or surveillance in selected cases |
| IV | Enhancing soft-tissue component | Mostly malignant; surgical excision |`,
        },
        {
          title: `Staging and treatment of RCC`,
          content: `The TNM T stage: T1 is 7 cm or less and confined to the kidney (T1a 4 cm or less, T1b over 4 to 7 cm); T2 is over 7 cm and confined to the kidney; T3 extends into the renal vein or IVC or the perinephric fat but not beyond Gerota's fascia; T4 extends beyond Gerota's fascia or contiguously into the ipsilateral adrenal.

- **Small renal masses (T1a):** partial nephrectomy (nephron-sparing surgery) is preferred to preserve renal function; ablation or active surveillance suit selected older or frail patients.
- **T1b–T3 tumours:** radical nephrectomy, open or laparoscopic, removing the kidney within Gerota's fascia; partial nephrectomy when technically feasible for T1b.
- **Venous tumour thrombus:** radical nephrectomy with thrombectomy, which may need cardiopulmonary bypass if the thrombus reaches the atrium; outcomes are reasonable in the absence of metastases.
- **Metastatic disease:** systemic therapy, now usually combinations of immune checkpoint inhibitors and tyrosine kinase inhibitors in high-income settings. Cytoreductive nephrectomy is reserved for selected patients with good performance status, after the CARMENA trial showed sunitinib alone was not inferior in intermediate and poor-risk disease. RCC is relatively resistant to conventional chemotherapy and radiotherapy, though radiotherapy palliates bone and brain metastases.

**Upper tract urothelial carcinoma** of the renal pelvis or ureter shares risk factors with bladder cancer (and is associated with Lynch syndrome and with aristolochic acid). It is diagnosed by CT urography, ureteroscopy and cytology; the standard treatment for high-risk disease is **radical nephroureterectomy with excision of a bladder cuff**, because recurrence in the ureteric stump is common if the distal ureter is left behind. Wilms' tumour, the main renal tumour of children, is covered in the paediatric surgery articles.`,
        },
      ],
    },
    {
      title: `Scrotal, Penile and Perineal Emergencies`,
      content: `The acute scrotum is sudden pain, with or without swelling, of the scrotum or its contents. The governing rule is simple: **acute scrotal pain in a child, adolescent or young man is testicular torsion until proven otherwise**, and when in doubt, explore. The commonest causes are torsion of the spermatic cord, torsion of a testicular appendage (hydatid of Morgagni) and epididymo-orchitis; others include incarcerated inguinal hernia, trauma, Henoch–Schönlein purpura, idiopathic scrotal oedema, haemorrhage into a tumour and Fournier's gangrene.

Three penile emergencies regularly present to the surgical registrar: priapism, paraphimosis and penile fracture. Fournier's gangrene, a necrotising infection of the perineum and genitalia, is also a true surgical emergency that frequently presents to urologists. Testicular tumours, though not emergencies, are included here because they are an important differential diagnosis of a scrotal swelling.`,
      subsections: [
        {
          title: `Testicular torsion`,
          content: `Torsion has two peaks: the neonatal period (extravaginal torsion, the whole tunica twisting) and adolescence, roughly 12–18 years (intravaginal torsion). Intravaginal torsion occurs because of the **bell-clapper deformity**, in which the tunica vaginalis attaches high on the cord, allowing the testis to rotate freely; the deformity is commonly bilateral. Twisting first obstructs venous return and then arterial inflow, causing infarction.

Features favouring torsion: sudden severe pain, often waking the boy from sleep or after exercise, with nausea and vomiting; a swollen, tender, **high-riding testis with a horizontal lie**; **absent cremasteric reflex**; and sometimes previous self-limiting episodes (intermittent torsion). Pain may be felt in the lower abdomen, so the scrotum must be examined in every boy with abdominal pain. Elevation of the testis does not reliably relieve pain in epididymitis or worsen it in torsion, so Prehn's sign should not be relied on.

**Time is testis.** Salvage rates exceed 90% when the testis is detorted within about six hours of onset and fall steeply after 12–24 hours. Colour Doppler ultrasound can support the diagnosis but a normal study does not exclude torsion, and imaging must **never delay** exploration when clinical suspicion is high.`,
        },
        {
          title: `Operative management of torsion`,
          content: `1. Obtain consent for exploration, detorsion, fixation of both testes and possible orchidectomy.
2. Explore through a midline (median raphe) or transverse scrotal incision; open the tunica vaginalis and deliver the testis.
3. Untwist the cord and wrap the testis in warm, saline-soaked swabs for several minutes; assess colour and, if doubtful, incise the tunica albuginea to look for fresh arterial bleeding.
4. If viable, fix the testis (orchidopexy), commonly with non-absorbable sutures at three points or by placing it in a dartos pouch.
5. If clearly necrotic, perform orchidectomy, because a dead testis may provoke antisperm antibodies and will become a source of infection.
6. **Always fix the contralateral testis**, because the bell-clapper deformity is usually bilateral.

Manual detorsion, rotating the testis outwards (from medial to lateral, like opening a book) under analgesia, may relieve ischaemia while theatre is prepared, but it does not replace exploration and fixation. Torsion of a testicular appendage causes more localised pain at the upper pole, sometimes with a visible **"blue dot"**, and is managed with analgesia if the diagnosis is certain; if there is any doubt, explore.`,
        },
        {
          title: `Epididymo-orchitis`,
          content: `Epididymo-orchitis typically develops more gradually, with fever, dysuria or urethral discharge and a tender, swollen epididymis; the cremasteric reflex is usually preserved. In sexually active men under about 35 years, **Neisseria gonorrhoeae** and **Chlamydia trachomatis** are the main causes; in older men and those with outflow obstruction or recent instrumentation, enteric organisms predominate. Mumps orchitis, tuberculosis and brucellosis should be considered in the appropriate setting.

Investigations include urinalysis and culture, urethral swab or nucleic acid amplification test, and ultrasound if an abscess is suspected. Treatment for probable sexually transmitted infection is ceftriaxone by single intramuscular injection (500 mg or 1 g according to the guideline used) plus doxycycline 100 mg orally twice daily for 10–14 days, with partner notification; enteric infection is treated with an oral fluoroquinolone (such as ofloxacin or levofloxacin) for about two weeks where local sensitivities allow. Scrotal support, rest and analgesia help, and failure to improve should prompt imaging for an abscess or an underlying tumour.`,
        },
        {
          title: `Testicular tumours in brief`,
          content: `Testicular cancer is the commonest solid cancer in young white men but is uncommon in Black African men. It typically presents as a **painless, hard testicular lump**. Most are **germ cell tumours** (seminoma and non-seminomatous germ cell tumours); maldescent is the main risk factor. The essential points for the surgeon are:

- Investigate any intratesticular mass by scrotal ultrasound and measure **tumour markers** before orchidectomy: alpha-fetoprotein (raised in yolk sac elements, never in pure seminoma), beta-hCG and LDH.
- Perform **radical inguinal orchidectomy**, clamping and dividing the cord at the deep ring. **Never biopsy or remove a suspected testicular tumour through the scrotum**, because this disturbs the lymphatic drainage (to the para-aortic nodes) and risks scrotal recurrence.
- Stage with CT of the chest, abdomen and pelvis, and refer to oncology: cure rates are very high even for metastatic disease with cisplatin-based chemotherapy.
- Offer sperm banking before treatment where it is available.`,
        },
        {
          title: `Priapism`,
          content: `Priapism is a persistent erection lasting more than four hours unrelated to sexual stimulation. In Nigeria, **sickle cell disease** is the most important cause in children and young men; others include intracavernosal injections, drugs (trazodone, antipsychotics, cocaine), haematological malignancy (leukaemia), and penile or perineal trauma.

| Feature | Ischaemic (low-flow) | Non-ischaemic (high-flow) |
|---|---|---|
| Mechanism | Venous outflow obstruction; compartment syndrome of the penis | Arteriocavernous fistula after trauma |
| Pain | Painful | Usually painless |
| Rigidity | Fully rigid corpora; soft glans | Partially rigid |
| Cavernosal blood gas | Dark blood; low pO2, high pCO2, acidotic | Bright red; similar to arterial blood |
| Urgency | Emergency; fibrosis and permanent erectile dysfunction follow | Not an emergency; may resolve or need selective embolisation |

Ischaemic priapism requires prompt stepwise treatment. After analgesia and a dorsal penile nerve block, **aspirate** blood from the corpora with a 16–18 G butterfly needle, with or without saline irrigation, then inject a dilute **alpha-agonist**, usually phenylephrine (for example 100–500 micrograms every 3–5 minutes, with monitoring of blood pressure and pulse, up to a total of about 1 mg within an hour; doses differ between guidelines and should be reduced in children and in cardiovascular disease). If this fails, perform a **surgical shunt** (distal shunts first, such as the Winter, Ebbehoj or T-shunt, then proximal shunts). In sickle cell disease, give oxygen, hydration and analgesia and involve the haematologist, but do **not** let systemic sickle treatment delay penile aspiration. Counsel all patients about the risk of erectile dysfunction, which rises steeply with duration beyond about 24–48 hours.`,
        },
        {
          title: `Paraphimosis and penile fracture`,
          content: `**Paraphimosis** occurs when a retracted foreskin cannot be returned over the glans; a constricting ring causes oedema of the glans and distal prepuce, which worsens the constriction. It is frequently iatrogenic, after catheterisation or examination when the foreskin is not replaced. Treatment is prompt manual reduction: analgesia or a penile block, firm compression of the oedematous glans for several minutes (granulated sugar or multiple needle punctures can help reduce oedema), then pushing the glans back with the thumbs while drawing the foreskin forwards with the fingers. If this fails, a **dorsal slit** under local anaesthesia relieves the constriction, with elective circumcision later.

**Penile fracture** is rupture of the tunica albuginea of an erect penis, usually during vigorous intercourse or forceful bending. The patient reports a cracking sound, immediate detumescence and a rapidly enlarging "aubergine" haematoma. Blood at the meatus or difficulty voiding suggests associated urethral injury, which should be assessed with urethrography or urethroscopy. **Early surgical repair** of the tunical tear through a subcoronal degloving or direct incision gives better erectile outcomes than conservative treatment.`,
        },
        {
          title: `Fournier's gangrene`,
          content: `Fournier's gangrene is a polymicrobial necrotising fasciitis of the perineum, scrotum and penis. Predisposing factors include diabetes mellitus, alcoholism, immunosuppression including HIV, urethral stricture with periurethral extravasation and perianal sepsis. It begins with scrotal pain and swelling and progresses rapidly to crepitus, skin necrosis and septic shock, often with pain out of proportion to the visible changes in the early stages.

Management is **resuscitation, broad-spectrum intravenous antibiotics covering aerobes and anaerobes, and urgent radical surgical debridement** of all necrotic tissue, repeated every 24–48 hours as needed. The testes are usually spared because they have a separate blood supply. Urinary diversion by suprapubic cystostomy is needed when the source is urethral, and faecal diversion may be required for perianal sources. Once the wound is clean, the defect is reconstructed with secondary closure, skin grafts or thigh flaps. Mortality remains substantial even with good care, so delay to theatre is the avoidable error.`,
        },
      ],
    },
    {
      title: `Urological Trauma`,
      content: `Urological injuries occur in about one in ten patients with significant abdominal trauma. The kidney is the most commonly injured urological organ. Injuries to the bladder and posterior urethra are strongly associated with pelvic fractures, and anterior urethral injuries with straddle falls. Assessment follows ATLS principles; the urological injury is rarely the first priority but is often the one that causes long-term disability.`,
      subsections: [
        {
          title: `Renal injury`,
          content: `Most renal injuries in civilian practice are blunt (road traffic crashes, falls, assaults); penetrating injuries from stab and gunshot wounds are more likely to need surgery. Haematuria is common but its degree does not correlate with severity, and a renal pedicle avulsion may produce none. Imaging is indicated for blunt trauma with visible haematuria, non-visible haematuria with shock (systolic pressure below 90 mmHg), a significant deceleration mechanism, and all penetrating flank injuries with suspected renal involvement. **Contrast-enhanced CT with a delayed (excretory) phase** grades the injury and shows urinary extravasation.

| AAST grade (simplified) | Injury |
|---|---|
| I | Contusion or subcapsular haematoma without laceration |
| II | Perirenal haematoma confined within Gerota's fascia, or laceration 1 cm deep or less without urinary extravasation |
| III | Laceration over 1 cm without collecting system injury, or vascular injury or active bleeding contained within Gerota's fascia |
| IV | Laceration into the collecting system with extravasation, renal pelvis injury, segmental vessel injury, or active bleeding beyond Gerota's fascia |
| V | Shattered kidney, or main renal artery or vein laceration or avulsion, or devascularised kidney with active bleeding |

The great majority of blunt renal injuries, including most grade IV injuries, are managed **non-operatively**: bed rest, serial haemoglobin and observation, with angioembolisation for active bleeding where interventional radiology exists and ureteric stenting for persistent urinoma. Absolute indications for exploration are **haemodynamic instability not responding to resuscitation**, an expanding or pulsatile retroperitoneal haematoma found at laparotomy, and suspected renal pedicle avulsion. In a patient undergoing emergency laparotomy without preoperative imaging, a single-shot on-table IVU (2 mL/kg contrast with a film at about ten minutes) confirms the presence of a functioning contralateral kidney before nephrectomy. Late complications include hypertension (Page kidney), arteriovenous fistula and urinoma.`,
        },
        {
          title: `Bladder injury`,
          content: `Bladder rupture presents with visible haematuria (in nearly all patients with a significant injury), suprapubic pain and tenderness, inability to void, and in intraperitoneal rupture, abdominal distension, ileus and a rising creatinine from peritoneal reabsorption of urine. **CT cystography** or conventional retrograde cystography (with at least 300–350 mL of contrast in an adult and a post-drainage film) is diagnostic; simply clamping the catheter during a standard CT is not sufficient.

| Feature | Extraperitoneal rupture | Intraperitoneal rupture |
|---|---|---|
| Usual mechanism | Pelvic fracture; bone fragments or shearing | Blow to a full bladder (seat belt, assault, fall while drunk) |
| Frequency | Most common, roughly 60–90% | Less common |
| Cystogram | Flame-shaped extravasation around the bladder base | Contrast outlining bowel loops and paracolic gutters |
| Management | Urethral catheter drainage for about 10–14 days, then cystogram | Surgical repair in two layers via laparotomy |

Extraperitoneal ruptures need open repair when there is bladder neck involvement, bone fragments in the bladder, associated rectal or vaginal injury, or when the patient is undergoing open fixation of the pelvis.`,
        },
        {
          title: `Urethral injury`,
          content: `**Posterior urethral injury** (PFUI) accompanies pelvic fractures, especially unstable fractures with pubic rami involvement and symphyseal diastasis. The classic signs are **blood at the external meatus**, inability to void and a palpable bladder; a "high-riding" prostate on DRE is unreliable. **Anterior urethral injury**, usually to the bulbar urethra after a straddle fall, presents with perineal pain, bruising and blood at the meatus. If Buck's fascia is intact, the haematoma stays confined to the penile shaft; if Buck's fascia is torn, blood spreads under Colles' fascia to give the classic **butterfly perineal haematoma**.

When urethral injury is suspected, **do not attempt blind urethral catheterisation**, which may convert a partial tear into a complete rupture and introduce infection. A gentle **retrograde urethrogram** should be performed first if the patient is stable. Management principles are:

- Partial tears may be managed with a single careful attempt at catheterisation by an experienced surgeon, or with suprapubic drainage.
- Complete posterior ruptures are managed with **suprapubic cystostomy** and **delayed anastomotic urethroplasty** after about three months, once the pelvic haematoma has resolved; early endoscopic realignment is practised in some centres but its benefit is debated.
- Penetrating anterior urethral injuries are usually repaired early; blunt anterior injuries are drained suprapubically and reconstructed later.

Long-term consequences include urethral stricture, erectile dysfunction (common after PFUI, mainly from the injury itself rather than from the repair) and incontinence.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Urological problems in children, pregnant women and frail older adults require adjustments to investigation and treatment. The detailed management of congenital anomalies is covered in paediatric articles, but every surgeon should know the following principles.

Most of the urological care in Nigeria is delivered by general surgeons and urologists working with constrained equipment, limited imaging, unreliable electricity and patients who pay out of pocket. The principles of good care do not change, but the route to it often does.`,
      subsections: [
        {
          title: `Pregnancy`,
          content: `Physiological dilatation of the collecting systems, more on the right, is normal from the second trimester and must not be mistaken for obstruction. Renal colic in pregnancy is investigated first by **ultrasound** (including transvaginal ultrasound for distal stones and assessment of ureteric jets); MRI without gadolinium is the second-line test, with low-dose CT reserved for difficult cases after the first trimester. Paracetamol and opioids are used for pain; **NSAIDs should be avoided, particularly in the third trimester** because of premature closure of the ductus arteriosus. An obstructed infected kidney is drained by JJ stent or nephrostomy; stents encrust faster in pregnancy and need changing every 4–8 weeks. Ureteroscopy is feasible in experienced hands, while SWL and PCNL are contraindicated. Asymptomatic bacteriuria in pregnancy should be treated because it predisposes to pyelonephritis.`,
        },
        {
          title: `Children and older adults`,
          content: `In **children**, stones require full metabolic and anatomical evaluation, because a correctable cause is common; endemic bladder stones respond to removal and nutritional improvement. Posterior urethral valves must be suspected in a boy with poor stream, palpable bladder, urinary infection or renal impairment. Acute scrotal pain must be explored early, and neonatal torsion, though seldom salvageable, still warrants consideration of contralateral fixation. Ischaemic priapism in a child with sickle cell disease is treated with the same urgency as in adults, using weight-adjusted doses.

In **older adults**, polypharmacy (anticholinergics, sedatives, diuretics) is a frequent contributor to LUTS and retention; delirium may be the presenting feature of retention or urosepsis; frailty and comorbidity, rather than age alone, determine fitness for surgery; and chronic retention with silent renal impairment is often discovered late. Treatment goals should be discussed openly: for an 85-year-old with metastatic prostate cancer, a well-planned orchidectomy and good symptom control may matter more than any other intervention.`,
        },
        {
          title: `Practical adaptations`,
          content: `- **Imaging:** ultrasound is the workhorse; combined with a plain film or an IVU it answers most questions about stones and obstruction when CT is unavailable or unaffordable.
- **Stones:** where SWL and endourology are unavailable, open pyelolithotomy, ureterolithotomy and nephrolithotomy remain safe and effective. Prevention through adequate fluid intake is cheap and powerful in a hot climate.
- **BPH:** open simple prostatectomy remains a valid operation, particularly for the large glands we commonly see. Careful haemostasis, availability of blood, and a three-way catheter for irrigation reduce complications.
- **Retention:** every surgeon should be competent in open and percutaneous suprapubic cystostomy; it is the safe answer to failed catheterisation and to urethral injury.
- **Prostate cancer:** bilateral subcapsular orchidectomy is effective, affordable and immediate; it removes the burden of monthly injections and is the preferred ADT for many patients.
- **Strictures:** avoid the cycle of repeated dilatations; refer to reconstructive centres for urethroplasty.
- **Catheter care:** teach patients and families catheter hygiene, regular changes and the danger of blocked catheters; long-term catheters predispose to infection, stones and squamous cell carcinoma.
- **Late presentation:** many patients arrive after prolonged self-medication or care from traditional healers. Health education in communities and primary care, and prompt referral of men with LUTS, haematuria or bone pain, are part of the surgeon's job.`,
        },
        {
          title: `Safety, audit and teaching`,
          content: `Antibiotic prophylaxis for endoscopic and open urological surgery should follow local resistance patterns, and urine should be sterile before elective instrumentation wherever possible. Audit of complications such as TUR syndrome, postoperative bleeding and catheter-related infection should be routine, and morbidity and mortality meetings should include urological cases. Task sharing has a place: trained nurses can perform catheterisation, catheter changes and bladder washouts, and registrars should become independently competent in cystoscopy, suprapubic cystostomy, open prostatectomy, orchidectomy and scrotal exploration before completing training.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Stones lodge at the pelviureteric junction, the pelvic brim and the vesicoureteric junction; the VUJ is the narrowest point.`,
    `Non-contrast CT KUB is the imaging of choice for ureteric colic in adults; ultrasound is first line in pregnancy and children.`,
    `NSAIDs are first-line analgesia for renal colic unless contraindicated by renal impairment, a solitary kidney or late pregnancy.`,
    `An obstructed infected kidney is an emergency: antibiotics plus urgent decompression by nephrostomy or JJ stent, with definitive stone treatment later.`,
    `Most ureteric stones of 5 mm or less pass spontaneously; MET with tamsulosin mainly helps distal stones over 5 mm.`,
    `BPH arises in the transition zone, prostate cancer mostly in the peripheral zone.`,
    `Alpha-blockers act within days; 5-alpha-reductase inhibitors take months, shrink the gland, reduce retention and surgery, and halve the PSA.`,
    `TUR syndrome is dilutional hyponatraemia and fluid overload from glycine absorption; bipolar resection in saline largely prevents it.`,
    `Suprapubic cystostomy is safe only when the bladder is palpable or seen on ultrasound; never force a catheter after failed attempts or in suspected urethral injury.`,
    `Prostate cancer is the commonest cancer in Nigerian men; many present with metastases, and bilateral orchidectomy is effective, affordable ADT.`,
    `Never start an LHRH agonist alone in a man with spinal metastases at risk of cord compression.`,
    `Painless visible haematuria in an adult requires upper tract imaging and cystoscopy; bladder cancer is the commonest cause found.`,
    `Acute scrotal pain in a young male is torsion until proven otherwise; explore promptly and fix both testes.`,
    `Never approach a suspected testicular tumour through the scrotum; perform inguinal orchidectomy after measuring tumour markers.`,
    `Most blunt renal injuries are managed non-operatively; extraperitoneal bladder ruptures are drained, intraperitoneal ruptures are repaired.`,
  ],

  examTips: [
    `In a long case of BPH, present the IPSS, DRE findings, residual urine, renal function and PSA, then justify the choice between medical therapy, TURP and open prostatectomy using gland size and complications.`,
    `For short cases of the scrotum, be ready to examine for torsion signs (lie, height, cremasteric reflex) and to explain why Doppler should not delay exploration.`,
    `Know the tables: stone types and their radiology, McNeal zones, ISUP Grade Groups, bladder cancer T stages, Bosniak classes, AAST renal injury grades and ischaemic versus non-ischaemic priapism.`,
    `When asked about TUR syndrome, give its pathophysiology, risk factors, clinical features, prevention and stepwise treatment; examiners want the bipolar saline point.`,
    `For metastatic prostate cancer vivas, discuss tumour flare, orchidectomy versus LHRH agonists, intensification with docetaxel or abiraterone, and the emergency management of cord compression.`,
    `In Part II, link guidelines to local practice: state the EAU or AUA standard, then explain what you would do in a centre without SWL, endourology, MRI or radiotherapy.`,
    `Be able to compare extraperitoneal and intraperitoneal bladder rupture, and anterior and posterior urethral injury, in a table with mechanism, signs, imaging and treatment.`,
  ],

  clinicalPearls: [
    `A first episode of "renal colic" in a man over 60 is a leaking aortic aneurysm until proven otherwise.`,
    `Fever with a stone on imaging changes the plan entirely: drain first, remove the stone later.`,
    `A radiolucent stone on plain film that is dense on CT is probably uric acid; try alkalinisation before surgery.`,
    `Always replace the foreskin after catheterisation; paraphimosis is frequently iatrogenic.`,
    `Measure the volume drained at catheterisation; it is the simplest test that separates acute from chronic retention.`,
    `A man with back pain and retention needs his legs, perineal sensation and anal tone examined before he leaves the emergency room.`,
    `A new left varicocele that does not empty on lying down should prompt imaging of the left kidney.`,
    `In sickle cell disease, treat ischaemic priapism with penile aspiration early; systemic measures alone waste erectile tissue.`,
    `Blood at the meatus after a pelvic fracture means urethrography first, not a catheter.`,
  ],

  commonMistakes: [
    `Measuring PSA during acute retention, infection or after catheterisation and then labelling the patient as having cancer on a falsely raised value.`,
    `Attempting ureteroscopy or lithotripsy in an obstructed, infected kidney instead of simply draining it.`,
    `Delaying scrotal exploration for a Doppler scan, or relying on Prehn's sign, when the clinical picture suggests torsion.`,
    `Fixing only the affected testis after torsion, leaving the contralateral bell-clapper testis at risk.`,
    `Performing a trocar suprapubic cystostomy when the bladder is not palpable or seen on ultrasound, causing bowel injury.`,
    `Starting an LHRH agonist without anti-androgen cover, or at all, in a man with impending spinal cord compression.`,
    `Offering repeated urethrotomies or dilatations for a recurrent short bulbar stricture instead of referral for urethroplasty.`,
    `Approaching a testicular mass through a scrotal incision or biopsying it.`,
    `Attributing haematuria to anticoagulation or a known benign prostate without investigating the urinary tract.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the kidneys and ureters, the urinary bladder, the prostate and seminal vesicles, the urethra and penis, and the testis and scrotum.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2020.`,
    `European Association of Urology. EAU Guidelines on Urolithiasis; Management of Non-neurogenic Male LUTS; Prostate Cancer; Non-muscle-invasive and Muscle-invasive Bladder Cancer; Renal Cell Carcinoma; Urological Trauma. Arnhem: EAU Guidelines Office; updated annually.`,
    `Pickard R, Starr K, MacLennan G, et al. Medical expulsive therapy in adults with ureteric colic: a multicentre, randomised, placebo-controlled trial. Lancet. 2015;386(9991):341–349.`,
    `Pearle MS, Pierce HL, Miller GL, et al. Optimal method of urgent decompression of the collecting system for obstruction and infection due to ureteral calculi. J Urol. 1998;160(4):1260–1264.`,
    `McConnell JD, Roehrborn CG, Bautista OM, et al. The long-term effect of doxazosin, finasteride, and combination therapy on the clinical progression of benign prostatic hyperplasia. N Engl J Med. 2003;349(25):2387–2398.`,
    `Schröder FH, Hugosson J, Roobol MJ, et al. Screening and prostate-cancer mortality in a randomized European study. N Engl J Med. 2009;360(13):1320–1328.`,
    `Sweeney CJ, Chen YH, Carducci M, et al. Chemohormonal therapy in metastatic hormone-sensitive prostate cancer. N Engl J Med. 2015;373(8):737–746.`,
    `Barry MJ, Fowler FJ Jr, O'Leary MP, et al. The American Urological Association symptom index for benign prostatic hyperplasia. J Urol. 1992;148(5):1549–1557.`,
    `Bivalacqua TJ, Allen BK, Brock G, et al. Acute ischemic priapism: an AUA/SMSNA guideline. J Urol. 2021;206(5):1114–1121.`,
    `Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old man presents with sudden left loin-to-groin pain. He is afebrile, his pain is controlled with an NSAID, creatinine is normal and urinalysis shows blood but no nitrites or leucocytes. Non-contrast CT shows a 4 mm stone in the distal left ureter with mild hydronephrosis. What is the most appropriate management?`,
      options: [
        `Emergency ureteroscopy`,
        `Urgent percutaneous nephrostomy`,
        `Analgesia, observation and repeat imaging to confirm passage`,
        `Shock wave lithotripsy within 24 hours`,
        `Open ureterolithotomy`,
      ],
      correctAnswer: 2,
      explanation: `A small (4 mm) distal stone in a patient with controlled pain, no infection and normal renal function has a high chance of passing spontaneously, so conservative management with analgesia and follow-up imaging is appropriate. Emergency ureteroscopy and SWL are reserved for stones unlikely to pass, failed observation or uncontrolled pain. Nephrostomy is for obstruction with infection or renal failure. Open surgery has no role for a small stone that is likely to pass. MET could be added but offers little for stones under 5 mm.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old woman has right loin pain, rigors, temperature 39.4 °C, pulse 120/min and blood pressure 90/60 mmHg. Ultrasound shows a dilated right collecting system and CT confirms an 8 mm stone in the right proximal ureter. Intravenous fluids and antibiotics have been started. What is the next most important step?`,
      options: [
        `Urgent decompression by percutaneous nephrostomy or retrograde JJ stent`,
        `Ureteroscopy and laser lithotripsy of the stone the same night`,
        `Shock wave lithotripsy once blood pressure stabilises`,
        `Medical expulsive therapy with tamsulosin and reassessment in 48 hours`,
        `Continuation of antibiotics alone for 72 hours before imaging again`,
      ],
      correctAnswer: 0,
      explanation: `This is an obstructed infected kidney with septic shock, a urological emergency. Antibiotics cannot sterilise an obstructed system, so urgent drainage by nephrostomy or JJ stent is required; a randomised trial showed both work equally well. Definitive stone treatment by ureteroscopy or SWL during active infection risks overwhelming sepsis and must wait until the infection resolves. MET and antibiotics alone leave pus under pressure and are dangerous in this situation.`,
    },
    {
      id: 'q3',
      question: `A 52-year-old man with gout has recurrent left colic. A plain radiograph shows no calcification, but CT shows a 9 mm stone in the left renal pelvis with a density of about 400 Hounsfield units. Urine pH is 5.0. Which initial treatment is most appropriate?`,
      options: [
        `Percutaneous nephrolithotomy`,
        `Shock wave lithotripsy`,
        `Thiazide diuretic and dietary calcium restriction`,
        `Oral urinary alkalinisation with potassium citrate`,
        `Open pyelolithotomy`,
      ],
      correctAnswer: 3,
      explanation: `A radiolucent stone on plain film that is visible on CT with low attenuation in an acid urine in a man with gout is almost certainly uric acid. Uric acid stones dissolve with oral alkalinisation, aiming for a urine pH of about 6.5–7.2, avoiding surgery if the kidney is not obstructed or infected. PCNL, SWL and open surgery are reserved for failure of dissolution. Thiazides treat hypercalciuria, and calcium restriction is harmful because it increases oxalate absorption.`,
    },
    {
      id: 'q4',
      question: `A 64-year-old man with moderate LUTS (IPSS 17) has a smooth, benign-feeling prostate estimated at 65 mL on ultrasound, post-void residual of 80 mL, normal creatinine and PSA 2.8 ng/mL. He wants medical treatment that will also reduce his long-term risk of retention and surgery. Which regimen is most appropriate?`,
      options: [
        `Tamsulosin alone`,
        `Tamsulosin combined with dutasteride`,
        `Solifenacin alone`,
        `Saw palmetto extract`,
        `Tadalafil alone`,
      ],
      correctAnswer: 1,
      explanation: `For a man with a large gland and moderate to severe bothersome symptoms, combination therapy with an alpha-blocker and a 5-alpha-reductase inhibitor gives rapid symptom relief and reduces the risk of acute retention and surgery, as the MTOPS and CombAT trials showed. Tamsulosin alone relieves symptoms but does not shrink the gland or reduce progression. Antimuscarinics treat storage symptoms and are not first choice alone. Tadalafil improves symptoms but does not prevent progression, and saw palmetto has not outperformed placebo.`,
    },
    {
      id: 'q5',
      question: `Seventy-five minutes into a monopolar TURP for a 90 mL gland under spinal anaesthesia, a 70-year-old man becomes confused and restless, complains of blurred vision and has bradycardia with hypertension. What is the most likely cause?`,
      options: [
        `Hypoglycaemia from prolonged fasting`,
        `High spinal block`,
        `Acute myocardial infarction`,
        `Bladder perforation with intraperitoneal extravasation`,
        `Dilutional hyponatraemia from glycine absorption`,
      ],
      correctAnswer: 4,
      explanation: `This is TUR syndrome: absorption of hypotonic glycine irrigant through opened venous sinuses causes fluid overload and dilutional hyponatraemia, with confusion, bradycardia, hypertension and visual disturbance from glycine toxicity. Long resection time and a large gland are classic risk factors. A high spinal block causes hypotension and respiratory difficulty early, not confusion after an hour. Myocardial infarction and hypoglycaemia do not explain the visual change. Perforation causes abdominal pain and distension; it may coexist and increases absorption.`,
    },
    {
      id: 'q6',
      question: `A 72-year-old man has been in painless retention; catheterisation drains 2,100 mL and his creatinine is 380 µmol/L. Over the next four hours his urine output is 450–600 mL per hour and his standing blood pressure falls. What is the most appropriate fluid management?`,
      options: [
        `Restrict fluids to 1.5 litres per day to reduce the diuresis`,
        `Replace a proportion of the hourly output with intravenous isotonic fluid while encouraging oral intake and monitoring electrolytes`,
        `Clamp the catheter intermittently to slow decompression`,
        `Give intravenous furosemide to protect the kidneys`,
        `Replace exactly the previous hour's output with 5% dextrose`,
      ],
      correctAnswer: 1,
      explanation: `This is post-obstructive diuresis after relief of high-pressure chronic retention, and he is becoming volume depleted. He needs intravenous isotonic fluid replacing part of the output (often around two thirds to three quarters) with oral fluid, frequent electrolytes and observation. Fluid restriction risks hypovolaemia and acute kidney injury. Clamping does not prevent the diuresis. Furosemide worsens volume loss. Matching volume for volume can perpetuate the diuresis, and 5% dextrose causes hyponatraemia.`,
    },
    {
      id: 'q7',
      question: `A 66-year-old man in acute retention cannot be catheterised after two careful attempts with a 14 Fr Foley and a coudé catheter; there is now blood at the meatus. His bladder is palpable to the umbilicus and there is no history of abdominal surgery. What is the most appropriate next step?`,
      options: [
        `Further attempts using a catheter introducer (stylet)`,
        `Insertion of a smaller 10 Fr catheter with more force`,
        `Urgent retrograde urethrogram followed by repeated catheterisation`,
        `Suprapubic cystostomy`,
        `Intravenous tamsulosin and a trial of voiding`,
      ],
      correctAnswer: 3,
      explanation: `After failed urethral catheterisation with blood at the meatus suggesting a false passage, further blind or forceful attempts will worsen the injury. With a full, palpable bladder and no previous lower abdominal surgery, suprapubic cystostomy is safe and definitive drainage. Introducers in inexperienced hands cause false passages. A urethrogram may help later but delays drainage of a painful bladder. There is no intravenous tamsulosin, and an alpha-blocker cannot relieve established retention with a massively distended bladder.`,
    },
    {
      id: 'q8',
      question: `A 38-year-old man had a gonococcal urethritis treated by a chemist 15 years ago. He now strains to void and has a spraying stream. Retrograde and micturating urethrography show a single 1.5 cm stricture of the bulbar urethra. He had one internal urethrotomy a year ago and the stricture has recurred. What is the best treatment?`,
      options: [
        `Excision and primary anastomotic urethroplasty`,
        `Repeat internal urethrotomy`,
        `Regular urethral dilatation every three months`,
        `Perineal urethrostomy`,
        `Long-term suprapubic catheter`,
      ],
      correctAnswer: 0,
      explanation: `A short recurrent bulbar stricture after a failed urethrotomy is best treated by excision and primary anastomosis, which has long-term success rates often above 90%. Repeat urethrotomy after a first failure has a low chance of cure. Dilatation is palliative and risks false passages. Perineal urethrostomy is for very long or complex disease or unfit patients. A long-term suprapubic catheter is inappropriate for a fit young man with a curable stricture.`,
    },
    {
      id: 'q9',
      question: `A 70-year-old man presents with bone pain in his back and pelvis. DRE reveals a hard, irregular prostate, PSA is 480 ng/mL and a bone scan shows multiple metastases. Neurological examination is normal and there is no spinal canal compromise on MRI. He cannot afford monthly injections or new hormonal agents. What is the most appropriate treatment?`,
      options: [
        `Radical prostatectomy`,
        `External beam radiotherapy to the prostate alone`,
        `Bicalutamide 50 mg daily alone`,
        `Active surveillance`,
        `Bilateral subcapsular orchidectomy`,
      ],
      correctAnswer: 4,
      explanation: `Metastatic hormone-sensitive prostate cancer is treated with androgen deprivation. Bilateral subcapsular orchidectomy produces castrate testosterone within hours, is a single affordable procedure and needs no adherence, making it the best choice for this man. Radical prostatectomy and radiotherapy to the prostate alone are not standard first-line treatment for widespread metastases. Bicalutamide 50 mg alone is inferior to castration. Active surveillance is for low-risk localised disease, not symptomatic metastatic cancer.`,
    },
    {
      id: 'q10',
      question: `A 68-year-old man with newly diagnosed metastatic prostate cancer has thoracic back pain that wakes him at night, and new heaviness of both legs. Power is 4/5 bilaterally. What is the single most important immediate action?`,
      options: [
        `Start goserelin depot injection`,
        `Arrange a bone scan`,
        `Give high-dose dexamethasone and arrange urgent MRI of the whole spine`,
        `Start zoledronic acid infusion`,
        `Prescribe opioid analgesia and review in clinic in one week`,
      ],
      correctAnswer: 2,
      explanation: `Back pain with new leg weakness in metastatic prostate cancer means metastatic spinal cord compression. Immediate high-dose dexamethasone and urgent whole-spine MRI, followed by radiotherapy or surgery and immediate castration, preserve function. An LHRH agonist alone such as goserelin can cause tumour flare and complete the paralysis. A bone scan does not show the cord. Bisphosphonates protect bone in the long term but do nothing for acute compression, and delaying review risks permanent paraplegia.`,
    },
    {
      id: 'q11',
      question: `A 62-year-old man has a PSA of 7.4 ng/mL measured two days after he was catheterised for acute urinary retention with a urinary tract infection. His prostate feels smooth and benign. What is the most appropriate next step regarding the PSA?`,
      options: [
        `Repeat the PSA several weeks after the infection and catheterisation have resolved`,
        `Arrange immediate transrectal prostate biopsy`,
        `Start androgen deprivation therapy`,
        `Arrange a bone scan`,
        `Reassure him that the PSA is normal for his age and never repeat it`,
      ],
      correctAnswer: 0,
      explanation: `PSA rises with urinary infection, retention and catheterisation, so a value taken in these circumstances is unreliable. The correct step is to treat the infection and repeat the PSA several weeks later before deciding on further investigation. Immediate biopsy risks unnecessary harm and infection-related sepsis. ADT and a bone scan are not indicated without a diagnosis of cancer. Simple reassurance without repeat testing could miss a cancer if the PSA remains raised.`,
    },
    {
      id: 'q12',
      question: `A 58-year-old man who has smoked 30 pack-years has had three episodes of painless visible haematuria. Ultrasound of the kidneys and bladder is normal and urine culture is sterile. What is the most appropriate next investigation?`,
      options: [
        `Urine cytology alone and review in six months`,
        `Prostate biopsy`,
        `Cystoscopy with CT urography`,
        `Renal biopsy`,
        `A course of antibiotics and repeat urinalysis`,
      ],
      correctAnswer: 2,
      explanation: `Painless visible haematuria in a smoker is bladder cancer until proven otherwise, and a normal ultrasound does not exclude a bladder or upper tract tumour. He needs cystoscopy to inspect the bladder and CT urography for the upper tracts. Cytology alone misses low-grade tumours. Prostate biopsy is not indicated without other evidence. Renal biopsy is for glomerular disease, which is unlikely without proteinuria or casts. Antibiotics are inappropriate for sterile urine and would delay diagnosis.`,
    },
    {
      id: 'q13',
      question: `A 40-year-old farmer from a riverine area who swam in local streams as a child presents with haematuria and suprapubic pain. Cystoscopy shows a large, solid tumour on the posterior bladder wall with surrounding sandy patches. Which histological type is most likely?`,
      options: [
        `Urothelial carcinoma`,
        `Adenocarcinoma of urachal origin`,
        `Small cell carcinoma`,
        `Leiomyosarcoma`,
        `Squamous cell carcinoma`,
      ],
      correctAnswer: 4,
      explanation: `Chronic infection with Schistosoma haematobium causes chronic inflammation and squamous metaplasia, predisposing to squamous cell carcinoma, which tends to affect younger patients and present at a muscle-invasive stage; sandy patches are typical of schistosomiasis. Urothelial carcinoma is commonest worldwide and occurs in schistosomiasis areas too, but this history favours squamous carcinoma. Urachal adenocarcinoma arises at the dome. Small cell carcinoma and leiomyosarcoma are rare and have no link with schistosomiasis.`,
    },
    {
      id: 'q14',
      question: `A 60-year-old man underwent TURBT for a solitary 2 cm papillary bladder tumour. Histology shows a high-grade tumour invading the lamina propria (T1), and no detrusor muscle was present in the specimen. What is the most appropriate next step?`,
      options: [
        `Cystoscopic surveillance at three months only`,
        `Repeat TURBT within about 2–6 weeks, then intravesical BCG`,
        `Immediate radical cystectomy with ileal conduit`,
        `Systemic cisplatin-based chemotherapy`,
        `External beam radiotherapy to the bladder`,
      ],
      correctAnswer: 1,
      explanation: `A T1 high-grade tumour without detrusor muscle in the specimen may be understaged, so re-resection within about 2–6 weeks is mandatory; if it confirms non-muscle-invasive disease, intravesical BCG induction and maintenance follow. Surveillance alone undertreats a high-risk tumour. Immediate cystectomy may be appropriate for the very highest risk but is not the next step before accurate staging. Systemic chemotherapy and radiotherapy are not standard for non-muscle-invasive disease.`,
    },
    {
      id: 'q15',
      question: `A 55-year-old man has a 3.5 cm solid enhancing mass in the upper pole of the right kidney found on ultrasound done for dyspepsia. CT of the chest and abdomen shows no metastases, and the left kidney is normal. He is fit. What is the most appropriate treatment?`,
      options: [
        `Radical nephrectomy`,
        `Systemic tyrosine kinase inhibitor therapy`,
        `External beam radiotherapy`,
        `Partial nephrectomy`,
        `Percutaneous biopsy and observation regardless of result`,
      ],
      correctAnswer: 3,
      explanation: `A small (T1a, 4 cm or less) solid renal mass in a fit patient is best treated by partial nephrectomy, which gives equivalent cancer control to radical nephrectomy while preserving renal function. Radical nephrectomy is reserved for larger or technically unsuitable tumours. Tyrosine kinase inhibitors are for metastatic disease. Renal cell carcinoma is relatively radioresistant. Biopsy can help in selected small masses, but observation regardless of result is inappropriate for a fit middle-aged man.`,
    },
    {
      id: 'q16',
      question: `A 48-year-old man has noticed a swelling in the left scrotum over two months. Examination shows a varicocele that does not empty when he lies down. What is the most appropriate next investigation?`,
      options: [
        `Semen analysis`,
        `Scrotal Doppler ultrasound only`,
        `Venography of the left testicular vein`,
        `Imaging of the left kidney and renal vein, ideally by contrast-enhanced CT`,
        `Serum alpha-fetoprotein and beta-hCG`,
      ],
      correctAnswer: 3,
      explanation: `A new left varicocele in an older man that does not decompress on lying down suggests obstruction of the left renal vein, into which the left testicular vein drains, classically by renal cell carcinoma with venous extension. Abdominal imaging of the left kidney is required. Semen analysis and venography are for fertility-related varicocele. Scrotal Doppler confirms the varicocele but not its cause. Tumour markers are used for testicular masses, which are not present here.`,
    },
    {
      id: 'q17',
      question: `A 14-year-old boy wakes at 1 a.m. with severe left scrotal pain and vomiting. Four hours later the left testis lies high and horizontally and the cremasteric reflex is absent. The radiology department cannot perform a Doppler scan until later in the morning. What is the most appropriate management?`,
      options: [
        `Analgesia and Doppler ultrasound when available`,
        `Immediate scrotal exploration with fixation of both testes`,
        `Intravenous antibiotics for epididymo-orchitis`,
        `Elevation of the scrotum and review after four hours`,
        `Elective exploration on the next routine list`,
      ],
      correctAnswer: 1,
      explanation: `The sudden onset, vomiting, high horizontal testis and absent cremasteric reflex strongly suggest torsion. Salvage exceeds 90% within about six hours and falls steeply afterwards, so immediate exploration, detorsion and bilateral fixation are required; imaging must not delay surgery. Waiting for Doppler or for a routine list risks losing the testis. Epididymo-orchitis develops more gradually and usually preserves the cremasteric reflex. Scrotal elevation (Prehn's sign) is unreliable for distinguishing the two.`,
    },
    {
      id: 'q18',
      question: `A 26-year-old man has a painless, hard, 3 cm swelling of the right testis. Ultrasound confirms a solid intratesticular mass. What is the most appropriate operative approach after measuring tumour markers?`,
      options: [
        `Scrotal incision and excision biopsy`,
        `Fine-needle aspiration cytology through the scrotum`,
        `Scrotal orchidectomy`,
        `Observation and repeat ultrasound in three months`,
        `Radical inguinal orchidectomy with high ligation of the cord`,
      ],
      correctAnswer: 4,
      explanation: `A solid intratesticular mass is a germ cell tumour until proven otherwise. The correct operation is radical inguinal orchidectomy with clamping and division of the cord at the deep ring. Any scrotal approach, including biopsy, aspiration or scrotal orchidectomy, breaches the scrotal lymphatics, risks scrotal skin recurrence and adds the inguinal nodes to the normal para-aortic drainage. Observation is inappropriate because testicular cancer is highly curable when treated early.`,
    },
    {
      id: 'q19',
      question: `A 17-year-old boy with sickle cell anaemia has had a painful, rigid erection for nine hours. Cavernosal blood is dark, and blood gas shows a pO2 of 25 mmHg and pH 7.15. He has received intravenous fluids, oxygen and analgesia. What is the next step?`,
      options: [
        `Corporal aspiration with irrigation and intracavernosal phenylephrine`,
        `Exchange transfusion and observation for 24 hours`,
        `Ice packs and oral pseudoephedrine`,
        `Selective arterial embolisation`,
        `Immediate penile prosthesis insertion`,
      ],
      correctAnswer: 0,
      explanation: `This is ischaemic (low-flow) priapism, confirmed by dark, hypoxic, acidotic cavernosal blood. It is an emergency, and the first-line treatment is corporal aspiration with irrigation followed by intracavernosal phenylephrine, with shunt surgery if this fails. Systemic sickle measures such as exchange transfusion must not delay penile treatment. Ice and oral agents are ineffective at this stage. Embolisation treats high-flow priapism. Early prosthesis insertion is reserved for prolonged refractory cases.`,
    },
    {
      id: 'q20',
      question: `A 25-year-old motorcyclist with an unstable pelvic fracture has blood at the external urethral meatus and cannot void. His bladder is palpable. He is haemodynamically stable after resuscitation. What is the most appropriate step for bladder drainage?`,
      options: [
        `Urethral catheterisation with a 16 Fr Foley catheter by the house officer`,
        `Repeated attempts at urethral catheterisation with a stylet`,
        `Retrograde urethrogram, followed by suprapubic cystostomy if there is a complete rupture`,
        `Immediate open primary repair of the urethra`,
        `Observation until he voids spontaneously`,
      ],
      correctAnswer: 2,
      explanation: `Blood at the meatus with a pelvic fracture indicates a likely posterior urethral injury. A retrograde urethrogram should be performed before any catheter, and a complete rupture is managed with suprapubic cystostomy followed by delayed urethroplasty. Blind catheterisation, especially with a stylet, can convert a partial tear into a complete one and introduce infection. Immediate open repair in a pelvic haematoma causes bleeding and poor outcomes. Observation leaves a distended bladder undrained.`,
    },
    {
      id: 'q21',
      question: `A 30-year-old man was assaulted while drunk with a full bladder. He has lower abdominal pain, distension and cannot void; a catheter drains a small amount of bloodstained urine. CT cystography shows contrast outlining loops of small bowel. What is the most appropriate management?`,
      options: [
        `Urethral catheter drainage for 10–14 days`,
        `Suprapubic catheter alone`,
        `Observation with serial abdominal examination`,
        `Angioembolisation of the vesical arteries`,
        `Laparotomy and two-layer repair of the bladder`,
      ],
      correctAnswer: 4,
      explanation: `A blow to a full bladder ruptures the dome intraperitoneally, shown by contrast outlining bowel loops. Intraperitoneal rupture requires laparotomy and surgical repair, because urine in the peritoneum causes peritonitis, ileus and uraemia from reabsorption, and these tears rarely heal with drainage alone. Catheter drainage for 10–14 days is the treatment for uncomplicated extraperitoneal rupture. Observation and suprapubic drainage alone are inadequate. Embolisation treats arterial bleeding, not urinary leakage.`,
    },
    {
      id: 'q22',
      question: `A 23-year-old man is haemodynamically stable after a fall from a height. He has visible haematuria. Contrast CT with a delayed phase shows a 2 cm right renal laceration extending into the collecting system with a small urinary extravasation and a perirenal haematoma, without active arterial bleeding. Which is the most appropriate management?`,
      options: [
        `Immediate right nephrectomy`,
        `Immediate exploration and renorrhaphy`,
        `Non-operative management with bed rest, serial haemoglobin and repeat imaging if indicated`,
        `Percutaneous drainage of the perirenal haematoma`,
        `Angioembolisation of the right renal artery`,
      ],
      correctAnswer: 2,
      explanation: `This is an AAST grade IV injury (collecting system laceration with extravasation) in a stable patient. Most such blunt injuries heal with non-operative management: bed rest, monitoring and repeat imaging, with a ureteric stent if a urinoma persists. Exploration or nephrectomy is indicated for haemodynamic instability or pedicle avulsion and risks unnecessary loss of the kidney. Draining the haematoma can introduce infection and release tamponade. Embolisation is used only for active bleeding or pseudoaneurysm.`,
    },
    {
      id: 'q23',
      question: `A 28-year-old woman at 30 weeks' gestation has right loin pain, fever of 38.9 °C and pyuria. Ultrasound shows moderate right hydronephrosis with a 7 mm stone at the right ureterovesical junction. After intravenous fluids and antibiotics, what is the most appropriate next step?`,
      options: [
        `Ureteric JJ stent insertion or percutaneous nephrostomy`,
        `Shock wave lithotripsy`,
        `Percutaneous nephrolithotomy`,
        `Diclofenac and tamsulosin with outpatient follow-up`,
        `Induction of labour to allow imaging`,
      ],
      correctAnswer: 0,
      explanation: `An obstructed infected kidney in pregnancy needs urgent decompression by JJ stent or nephrostomy, as outside pregnancy; stents encrust faster in pregnancy and need regular changes. SWL and PCNL are contraindicated in pregnancy. NSAIDs such as diclofenac should be avoided in the third trimester because of premature ductus arteriosus closure, and outpatient care is unsafe with sepsis. Induction of labour is not needed to manage a stone.`,
    },
    {
      id: 'q24',
      question: `A 58-year-old man with diabetes presents with a three-day history of scrotal pain and fever. The scrotal skin is dusky with crepitus extending to the perineum, his pulse is 124/min and blood pressure 88/50 mmHg. After resuscitation and broad-spectrum intravenous antibiotics, what is the most important next step?`,
      options: [
        `Scrotal ultrasound to exclude torsion`,
        `Hyperbaric oxygen therapy before surgery`,
        `Intravenous antibiotics alone and review in 24 hours`,
        `Urgent radical surgical debridement of all necrotic tissue`,
        `Bilateral orchidectomy`,
      ],
      correctAnswer: 3,
      explanation: `This is Fournier's gangrene, a necrotising fasciitis of the perineum and genitalia. Survival depends on resuscitation, broad-spectrum antibiotics and urgent radical debridement, repeated as needed. Antibiotics alone cannot penetrate necrotic tissue. Imaging and hyperbaric oxygen must not delay surgery. The testes have a separate blood supply from the testicular arteries and are usually viable, so orchidectomy is rarely needed.`,
    },
    {
      id: 'q25',
      question: `A 76-year-old man has been catheterised for retention by a nurse in the clinic. Three hours later he returns with a painful, swollen glans; the foreskin is retracted behind a tight oedematous ring. What is the most appropriate first step?`,
      options: [
        `Immediate emergency circumcision under general anaesthesia`,
        `Analgesia or penile block, compression of the glans and manual reduction of the foreskin`,
        `Removal of the catheter and observation`,
        `Topical corticosteroid cream and review in a week`,
        `Oral antibiotics and scrotal elevation`,
      ],
      correctAnswer: 1,
      explanation: `This is paraphimosis, often iatrogenic after catheterisation when the foreskin is not replaced. First-line treatment is analgesia or a penile block, compression of the oedematous glans and manual reduction. If this fails, a dorsal slit under local anaesthesia relieves the constriction, with elective circumcision later rather than emergency circumcision. Removing the catheter does not relieve the constriction. Steroid cream is used for phimosis, not paraphimosis, and antibiotics do not address the problem.`,
    },
  ],
};

export default article;
