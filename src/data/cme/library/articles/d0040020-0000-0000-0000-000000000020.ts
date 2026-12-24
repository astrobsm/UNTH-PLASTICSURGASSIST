import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Benign Prostatic Hyperplasia: Evaluation and Management of Male Lower Urinary Tract Symptoms`,

  overview: `Benign prostatic hyperplasia (BPH) is the commonest benign tumour in men and the commonest reason an elderly man is referred to a urology clinic. In every Nigerian teaching hospital, including ours in Enugu, the emergency room sees men with acute urinary retention on most nights, the urology wards carry men with long-term urethral catheters waiting for surgery, and the theatre list regularly includes open and transurethral prostatectomies. Many of these men have lived with poor stream and nocturia for years, have tried herbal remedies, and present only when they cannot pass urine at all, when they have a bladder stone, or when the kidneys have already begun to fail.

BPH is a histological diagnosis, but the patient does not come with histology. He comes with lower urinary tract symptoms (LUTS), and the clinician's task is to decide whether those symptoms are caused by an enlarged prostate obstructing the bladder outlet, by the bladder itself, by excessive night-time urine production, or by another disease such as a urethral stricture, prostate cancer or a neurological disorder. Having made that decision, he must judge how much the symptoms bother the patient, whether there are complications that demand intervention, and which of a widening range of medical, minimally invasive and surgical treatments best fits the patient, the gland and the resources available.

This lecture builds the subject in that order. It begins with the terminology that separates BPH, benign prostatic enlargement and benign prostatic obstruction, then reviews epidemiology, the zonal anatomy of the prostate, and the pathophysiology of hyperplasia and of the bladder's response to obstruction. It goes on to the clinical features and the differential diagnosis of male LUTS, the investigations and how to interpret them (including the International Prostate Symptom Score, PSA, ultrasound, uroflowmetry and pressure-flow studies), and the natural history of the disease. Management is treated in detail: conservative care, each drug class with doses and evidence, combination therapy, the emergency management of acute and chronic retention, and the operations from transurethral resection to open prostatectomy and the newer minimally invasive techniques. The lecture ends with complications, special groups and practice in a resource-limited setting.

The core is pitched at the level expected in the MBBS final examination, where a candidate must be able to take a urological history, examine the prostate, manage acute retention safely and outline the treatment of BPH. The added depth on urodynamics, the major trials of medical therapy, the technical detail of TURP and open prostatectomy, and the management of TUR syndrome and post-obstructive diuresis is what senior residents need for the Part II (fellowship) examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Define benign prostatic hyperplasia, benign prostatic enlargement, benign prostatic obstruction, bladder outlet obstruction and lower urinary tract symptoms, and use each term correctly.`,
    `Describe the zonal anatomy of the prostate and explain the hormonal, cellular and mechanical (static and dynamic) mechanisms by which BPH produces obstruction, and the bladder and upper tract changes that follow.`,
    `Take a focused history using the International Prostate Symptom Score, perform a digital rectal examination, and construct a differential diagnosis of male LUTS.`,
    `Select and interpret the investigations for a man with LUTS, including urinalysis, renal function, PSA, ultrasound, post-void residual, frequency-volume chart, uroflowmetry and pressure-flow studies.`,
    `Choose appropriate medical therapy (alpha-blockers, 5-alpha-reductase inhibitors, combination therapy, antimuscarinics, beta-3 agonists, PDE5 inhibitors and desmopressin) with correct doses, expected benefits and adverse effects.`,
    `Manage acute urinary retention and chronic retention safely, including catheterisation, suprapubic cystostomy, trial without catheter and post-obstructive diuresis.`,
    `State the absolute and relative indications for surgery, and compare TURP, TUIP, laser enucleation and vaporisation, minimally invasive techniques and open prostatectomy.`,
    `Recognise, prevent and treat the complications of BPH and of its treatment, including TUR syndrome, haemorrhage, urethral stricture, bladder neck contracture and incontinence.`,
    `Adapt the evaluation and treatment of BPH to the realities of a resource-limited West African setting.`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `Precise language matters in BPH because the histological disease, the enlarged gland, the obstruction and the symptoms do not always occur together. A man may have a large gland with few symptoms, or severe symptoms with a small gland and an overactive bladder. Modern guidelines (EAU, AUA and NICE) therefore separate the following terms.

| Term | Meaning | How it is established |
| --- | --- | --- |
| Benign prostatic hyperplasia (BPH) | Histological proliferation of stromal and epithelial cells in the transition zone and periurethral glands | Histology (autopsy, TURP or prostatectomy specimen) |
| Benign prostatic enlargement (BPE) | Enlargement of the gland caused by BPH | DRE or imaging; volume above about 25–30 mL |
| Bladder outlet obstruction (BOO) | Any obstruction to urine flow between the bladder neck and the external meatus | Pressure-flow study: high detrusor pressure with low flow |
| Benign prostatic obstruction (BPO) | BOO caused by BPE | Pressure-flow study in a man with BPE |
| Lower urinary tract symptoms (LUTS) | Storage, voiding and post-micturition symptoms, whatever the cause | History, symptom score |
| Overactive bladder (OAB) | Urgency, usually with frequency and nocturia, with or without urge incontinence, without infection or other obvious disease | History; detrusor overactivity on cystometry |

LUTS are not synonymous with BPH. The older terms "prostatism" and "symptoms of BPH" are avoided because they imply a cause that has not been proven. In practice, the phrase "LUTS suggestive of BPO" is used for a man over about 50 years whose symptoms, examination and simple tests point to the prostate, while recognising that only pressure-flow studies prove obstruction.`,
      subsections: [
        {
          title: `The three groups of LUTS`,
          content: `The International Continence Society groups LUTS into three families, and the old division into "obstructive" and "irritative" symptoms has been replaced because storage symptoms are not simply irritation, and voiding symptoms do not prove obstruction.

| Group | Symptoms | Main underlying mechanism |
| --- | --- | --- |
| Storage | Frequency, urgency, nocturia, urge incontinence | Detrusor overactivity, reduced capacity, nocturnal polyuria, infection, stones, carcinoma in situ |
| Voiding | Hesitancy, weak stream, intermittency, straining, terminal dribbling, incomplete emptying (partly) | Outlet obstruction or weak detrusor |
| Post-micturition | Feeling of incomplete emptying, post-micturition dribble | Residual urine; urine pooling in the bulbar urethra |

Storage symptoms are usually the most bothersome to the patient, while voiding symptoms are the most closely linked to the prostate. This distinction drives drug choice: an alpha-blocker helps voiding, while an antimuscarinic or beta-3 agonist helps storage.`,
        },
        {
          title: `Static and dynamic obstruction`,
          content: `The obstruction in BPO has two components. The **static (mechanical) component** is the bulk of hyperplastic tissue compressing and distorting the prostatic urethra; it is reduced by shrinking the gland (5-alpha-reductase inhibitors) or removing it (surgery). The **dynamic component** is the tone of smooth muscle in the prostatic stroma, capsule and bladder neck, mediated mainly by alpha-1A adrenoceptors; it is relaxed by alpha-blockers within days. Smooth muscle makes up a large part of the hyperplastic stroma, which explains why a drug that does nothing to the size of the gland can improve flow and symptoms.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `BPH is age-dependent and almost universal in elderly men. In the classic autopsy series of Berry and colleagues, histological BPH was not found before the age of 30 years, was present in roughly half of men in their fifties, and in about 90% of men over 80 years. Not every man with histological BPH develops enlargement, and not every man with enlargement develops symptoms or obstruction, but the prevalence of moderate to severe LUTS rises steadily with each decade after the age of fifty.

The disease has two absolute requirements: **ageing** and **functioning testes** producing androgens. Men castrated before puberty do not develop BPH, and men with congenital 5-alpha-reductase type 2 deficiency have small prostates and do not develop it.`,
      subsections: [
        {
          title: `Risk factors and associations`,
          content: `- **Age**: the dominant risk factor for histology, enlargement, symptoms and complications.
- **Androgens**: dihydrotestosterone (DHT) is necessary but not sufficient; serum testosterone falls with age, yet the gland keeps growing, which shows that local DHT and growth factors matter more than serum levels.
- **Family history**: early-onset, large-volume BPH requiring surgery before 60 years clusters in families.
- **Metabolic syndrome, obesity and diabetes**: associated with larger glands and more LUTS, probably through hyperinsulinaemia, inflammation and autonomic overactivity.
- **Chronic prostatic inflammation**: commonly found in BPH specimens and associated with larger glands and a higher risk of retention.
- **Physical activity**: associated with a lower risk of LUTS in observational studies.
- **Ethnicity**: comparative data are inconsistent; there is no reliable evidence that the prevalence of histological BPH differs greatly between races.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population-based prevalence data for BPH in Nigeria are limited, and figures quoted in lectures should be treated with caution. What is consistently reported from Nigerian and West African hospital series is a pattern of presentation rather than a precise prevalence:

- BPH is the commonest cause of bladder outlet obstruction and acute urinary retention in elderly men presenting to Nigerian hospitals.
- Patients often present late, with acute or chronic retention, an indwelling catheter, a bladder stone, infection or impaired renal function, rather than with uncomplicated LUTS.
- Large glands are common at presentation, and open simple prostatectomy remains a frequent operation in many centres where resectoscopes, lasers and trained endourologists are not universally available.
- Prostate cancer is common in Nigerian men and often presents at an advanced stage, so it must always be considered in the man with "BPH".

Late presentation reflects cost, distance, belief that poor stream is a normal part of ageing, and the use of herbal remedies before hospital care. These factors shape much of the practical management described later.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Prostate`,
      content: `The prostate is a fibromuscular and glandular organ about the size of a chestnut, weighing about 20 g in the young adult. It lies below the bladder neck, surrounds the prostatic urethra, rests on the urogenital diaphragm (the external urethral sphincter lies just below the apex), and is separated from the rectum behind by Denonvilliers' fascia. The base is applied to the bladder neck and the apex points downwards. The ejaculatory ducts pass obliquely through the gland to open on the verumontanum, a mound on the posterior wall of the prostatic urethra.

The verumontanum is the single most important landmark in transurethral surgery: the external sphincter lies just distal to it, so resection distal to the verumontanum risks permanent incontinence.`,
      subsections: [
        {
          title: `McNeal's zonal anatomy`,
          content: `The old lobar description (two lateral lobes, a median lobe, anterior and posterior lobes) is still used at cystoscopy, but McNeal's zonal anatomy explains where disease arises.

| Zone | Share of normal glandular tissue | Clinical significance |
| --- | --- | --- |
| Peripheral zone | About 70% | Origin of most prostate cancers; palpable on DRE |
| Central zone | About 25% | Surrounds the ejaculatory ducts; few cancers |
| Transition zone | About 5% | Origin of BPH nodules; forms the "adenoma" |
| Periurethral glands | Under 1% | Origin of median (middle) lobe hyperplasia |
| Anterior fibromuscular stroma | Non-glandular | Fibromuscular tissue; no glandular disease |

As the transition zone enlarges it compresses the peripheral zone outwards into a thin rim, the **surgical capsule** (false capsule). Enucleation at open prostatectomy and laser enucleation use the plane between the adenoma and this compressed peripheral zone. Because the peripheral zone is left behind, a man who has had a prostatectomy for BPH can still develop prostate cancer and still needs follow-up of new symptoms.`,
        },
        {
          title: `Blood supply, nerves and receptors`,
          content: `The arterial supply comes mainly from the inferior vesical artery, which divides into urethral branches entering at the bladder neck (around the 5 and 7 o'clock positions) and capsular branches. The urethral branches are the main source of bleeding at TURP and open prostatectomy, which is why haemostatic sutures are placed at these positions on the bladder neck. Venous drainage is into the prostatic venous plexus (Santorini), which communicates with the vertebral venous plexus; open venous sinuses at the capsule are the route by which irrigating fluid is absorbed during TURP.

The gland is innervated by the pelvic plexus. Sympathetic fibres act on **alpha-1A adrenoceptors** in the stroma, capsule and bladder neck, and are the target of alpha-blockers. Parasympathetic fibres regulate secretion. The cavernous nerves run posterolaterally outside the capsule and are not normally at risk in enucleation for BPH. The bladder neck has a sphincteric role in ejaculation: when it is resected or relaxed, semen passes backwards into the bladder (retrograde ejaculation).`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `BPH is a true hyperplasia (increase in cell number), not hypertrophy, involving both the stroma and the epithelium of the transition zone and periurethral glands. The earliest lesions are stromal nodules around the periurethral glands; later, glandular nodules develop and coalesce. The hyperplastic tissue is a mixture of smooth muscle, fibrous stroma and glands in varying proportions.`,
      subsections: [
        {
          title: `Hormonal and cellular mechanisms`,
          content: `- **Dihydrotestosterone**: testosterone is converted to DHT within stromal cells by **5-alpha-reductase type 2**. DHT binds the androgen receptor with greater affinity than testosterone and drives the production of growth factors.
- **Stromal-epithelial interaction**: stromal cells secrete growth factors (such as fibroblast growth factors and transforming growth factor beta) that act on themselves and on epithelial cells, recreating a developmental "reawakening" of the embryonic mesenchyme.
- **Oestrogens**: the ratio of oestrogen to androgen rises with age and may sensitise the gland to androgen through up-regulation of the androgen receptor.
- **Reduced apoptosis**: an imbalance between proliferation and programmed cell death allows accumulation of cells.
- **Inflammation**: chronic inflammatory infiltrates release cytokines that promote stromal growth.

These mechanisms explain the treatments: 5-alpha-reductase inhibitors lower intraprostatic DHT, induce apoptosis of epithelial cells and shrink the gland by roughly a fifth to a quarter over 6–12 months, with the largest effect in large glands.`,
        },
        {
          title: `The bladder's response to obstruction`,
          content: `The bladder, not the prostate, is the organ that generates most symptoms and most complications. Obstruction raises voiding pressure, and the detrusor responds in stages:

1. **Compensation**: smooth muscle hypertrophy and increased collagen allow a normal flow to be maintained at higher pressure. The bladder wall thickens.
2. **Trabeculation and sacculation**: hypertrophied muscle bundles form ridges (trabeculae), and mucosa herniates between them to form saccules and, eventually, diverticula, which empty poorly and harbour infection and stones.
3. **Detrusor overactivity**: partial denervation and altered cell-to-cell coupling cause involuntary contractions, producing urgency, frequency and urge incontinence. This is why storage symptoms may persist after a successful prostatectomy.
4. **Decompensation**: eventually the detrusor fails, residual urine increases, and chronic retention develops. A weak, decompensated detrusor may not recover even after the obstruction is removed.

Residual urine predisposes to infection and bladder stones (usually uric acid or struvite stones). Straining may cause or reveal inguinal hernias and haemorrhoids, which are classically associated with outlet obstruction and should prompt a question about urinary symptoms.`,
        },
        {
          title: `Upper tract effects and retention types`,
          content: `When high intravesical pressure persists through the filling phase, the ureters must work against it and eventually dilate. Bilateral hydroureteronephrosis and obstructive uropathy follow, with rising creatinine, polyuria from impaired concentrating ability, anaemia and, untreated, uraemia.

| Feature | Acute retention | Chronic low-pressure retention | Chronic high-pressure retention |
| --- | --- | --- | --- |
| Onset | Sudden inability to void | Gradual | Gradual |
| Pain | Severe suprapubic pain | Painless | Painless |
| Residual volume | Usually under 1,000 mL | Over about 300 mL by definition, often far more | Over about 300 mL, often far more |
| Bladder pressure at end of voiding | Not applicable | Low | High |
| Upper tracts and creatinine | Usually normal | Usually normal | Hydronephrosis, renal impairment |
| Typical clue | Distress, tender palpable bladder | Overflow incontinence, distended non-tender bladder | Nocturnal enuresis, hypertension, uraemia |
| Key risk after catheter | Recurrence | Detrusor may not recover | Post-obstructive diuresis |

Nocturnal enuresis in an elderly man is a classical sign of chronic high-pressure retention and must never be dismissed as simple incontinence. Acute-on-chronic retention, in which a man with a chronically distended bladder suddenly cannot void, combines features of both and often has a large residual volume.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The typical patient is a man over 50 years with a gradual onset of LUTS over months or years. The history should establish the type, severity and bother of symptoms, the presence of complications, and the clues to other diagnoses.`,
      subsections: [
        {
          title: `The history`,
          content: `- **Voiding symptoms**: hesitancy, poor or intermittent stream, straining, prolonged voiding, terminal dribbling.
- **Storage symptoms**: frequency (normally fewer than about eight voids a day), urgency, urge incontinence, nocturia (number of times woken to void).
- **Post-micturition symptoms**: incomplete emptying, post-micturition dribble.
- **Complications**: previous retention or catheterisation, haematuria, dysuria and fever (infection), passage of stones, symptoms of renal failure (anorexia, vomiting, lethargy, pruritus, hiccups), overflow incontinence, bed-wetting.
- **Red flags for other diagnoses**: visible haematuria, bone pain or weight loss (prostate cancer), previous urethritis, urethral trauma or catheterisation (stricture), back problems, diabetes, stroke or Parkinson's disease (neurogenic bladder), very short history in a young man.
- **Drugs**: diuretics (frequency), anticholinergics, tricyclic antidepressants, antihistamines and decongestants containing alpha-agonists (all can precipitate retention), opioids.
- **Fluid habits**: total intake, evening intake, caffeine and alcohol.
- **Sexual function**: erectile and ejaculatory function, because they influence drug and operation choice.
- **Fitness for surgery**: cardiorespiratory disease, anticoagulants and antiplatelet drugs, bleeding disorders, diabetes.

The history must also measure **bother**. Two men with the same symptom score may feel very differently about them, and bother rather than score alone usually decides whether a man wants treatment.`,
        },
        {
          title: `The International Prostate Symptom Score`,
          content: `The IPSS is the AUA Symptom Index (Barry and colleagues) with an added quality-of-life question. It contains seven questions, each scored from 0 (not at all) to 5 (almost always), covering incomplete emptying, frequency, intermittency, urgency, weak stream, straining and nocturia, giving a total of 0 to 35, plus one quality-of-life (bother) question scored 0 (delighted) to 6 (terrible).

| Total IPSS | Severity | Usual approach |
| --- | --- | --- |
| 0–7 | Mild | Watchful waiting and lifestyle advice if not bothersome |
| 8–19 | Moderate | Offer medical therapy if bothersome |
| 20–35 | Severe | Medical therapy; consider surgery, especially if complicated or refractory |

Four questions relate to voiding (incomplete emptying, intermittency, weak stream, straining) and three to storage (frequency, urgency, nocturia), so the score can be split into voiding and storage subscores to guide drug choice. The IPSS is not diagnostic: women and men with overactive bladder or stricture can score highly. Its value is in quantifying severity and in measuring response to treatment. It should be self-administered where possible; in patients who cannot read English it should be administered in their own language or carefully by an interpreter, recognising that this reduces its precision.`,
        },
        {
          title: `Examination`,
          content: `- **General**: pallor, uraemic features, hydration, blood pressure, fever, signs of neurological disease, cognitive state.
- **Abdomen**: palpable or percussible bladder (tender in acute retention, non-tender in chronic), ballotable kidneys, scars, hernias.
- **External genitalia**: meatal stenosis, phimosis, palpable urethral induration (stricture), epididymo-orchitis.
- **Digital rectal examination (DRE)**: assess size (in grams or in finger-breadths), consistency, symmetry, nodules, the median sulcus, mobility of the rectal mucosa over the gland, and tenderness. BPH gives a smooth, firm, rubbery, symmetrical enlargement with a preserved median sulcus. A hard, irregular, nodular gland or obliteration of the sulcus with fixity suggests carcinoma. A boggy tender gland suggests prostatitis or abscess.
- **Neurological**: perianal sensation, anal tone and bulbocavernosus reflex (sacral roots S2–S4), lower limb neurology, when a neurogenic cause is possible.

DRE tends to underestimate the size of large glands and cannot assess a median lobe, which projects into the bladder. It must be done after the bladder has been emptied, because a full bladder pushes the prostate down and makes it feel larger.`,
        },
        {
          title: `Differential diagnosis of male LUTS`,
          content: `Every man with LUTS needs the question "is this really the prostate?" asked and answered. Misdiagnosis leads to the commonest disasters in BPH practice: a TURP for an unrecognised neurogenic bladder that leaves the man incontinent, or a missed stricture or cancer.

| Condition | Clues in history | Clues on examination or tests |
| --- | --- | --- |
| BPE/BPO | Gradual LUTS in a man over 50 years | Smooth, enlarged gland; flow reduced; PVR may be raised |
| Urethral stricture | Younger man; previous urethritis, catheter, instrumentation, perineal trauma; very slow, spraying stream | Plateau-shaped flow curve; urethrogram shows stricture |
| Prostate cancer | Bone pain, weight loss, haematuria; often asymptomatic | Hard, nodular gland; raised PSA; biopsy |
| Bladder neck dysfunction or stenosis | Young man; or after previous prostate surgery | Normal-sized gland; videourodynamics or cystoscopy |
| Detrusor underactivity | Diabetes, elderly, long history | Low flow with low detrusor pressure on urodynamics |
| Overactive bladder | Predominantly urgency and frequency | Normal flow; detrusor overactivity on cystometry |
| Nocturnal polyuria | Nocturia with large night-time volumes | Frequency-volume chart: night output over a third of 24-hour output |
| Neurogenic bladder | Diabetes, stroke, Parkinson's disease, multiple sclerosis, spinal disease | Abnormal neurological examination; urodynamics |
| Bladder stone | Terminal haematuria, pain at end of voiding radiating to the penile tip, interrupted stream | Ultrasound or X-ray |
| Bladder cancer or carcinoma in situ | Painless haematuria, smoking, storage symptoms, urinary schistosomiasis | Urine cytology, cystoscopy |
| Urinary tract infection or prostatitis | Dysuria, fever, perineal pain | Pyuria, positive culture, tender prostate |
| Drug-induced | Anticholinergics, decongestants, opioids, diuretics | Temporal relation to drug |
| Systemic causes of polyuria | Thirst, weight loss | Hyperglycaemia, hypercalcaemia, heart failure, renal failure |

In our setting, **urinary schistosomiasis** deserves special mention: chronic infection may produce bladder fibrosis, calcification, ureteric strictures and squamous cell carcinoma of the bladder, and can mimic or coexist with BPH in a man from an endemic area.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations are chosen to confirm the cause of LUTS, assess complications, exclude important alternatives and guide treatment. Guidelines divide them into those recommended for all men, those that are optional or selective, and those reserved for men being considered for surgery.

| Investigation | Recommended for | What it tells you |
| --- | --- | --- |
| IPSS and bother score | All | Severity and baseline for follow-up |
| Urinalysis (dipstick and microscopy) | All | Infection, haematuria, glycosuria, proteinuria |
| Serum creatinine and electrolytes | All with suspected retention or upper tract risk; most men in our setting | Renal impairment from obstruction |
| PSA | Men with a life expectancy over 10 years after counselling, or when it would change management | Cancer risk; surrogate for prostate volume |
| Frequency-volume chart (bladder diary) | Prominent storage symptoms or nocturia | Nocturnal polyuria, polyuria, small functional capacity |
| Post-void residual (PVR) | All men being considered for treatment | Incomplete emptying; safety of antimuscarinics |
| Uroflowmetry | Before treatment, especially surgery | Maximum flow rate and curve shape |
| Ultrasound of kidneys, bladder and prostate | Most men in our setting; all with raised creatinine or large PVR | Hydronephrosis, bladder wall, stones, diverticula, prostate volume, median lobe |
| Pressure-flow urodynamics | Selected men before surgery | Proves obstruction; detrusor contractility |
| Urethrocystoscopy | Haematuria, suspected stricture, before some procedures | Urethra, prostate configuration, bladder |
| Urine cytology | Haematuria or predominant storage symptoms with risk factors | Urothelial carcinoma |
| Retrograde urethrogram | Suspected stricture | Site and length of stricture |
| Prostate biopsy (TRUS or transperineal), with or without MRI | Abnormal DRE or raised PSA | Cancer |`,
      subsections: [
        {
          title: `PSA in the man with LUTS`,
          content: `Prostate-specific antigen is produced by both benign and malignant prostatic epithelium, so it rises with gland volume, infection, retention, catheterisation and instrumentation, as well as with cancer. Two uses must be kept separate:

- **Cancer risk**: an abnormal PSA for age, or a rising PSA, prompts evaluation for cancer, increasingly with multiparametric MRI before biopsy. PSA testing should be preceded by counselling about the benefits and harms of diagnosis. In Nigerian men, in whom prostate cancer is common and often advanced at presentation, most urologists have a low threshold for testing men with LUTS.
- **Volume and progression**: PSA correlates with prostate volume. In the large trials of medical therapy, men with larger glands and higher PSA were at greater risk of retention and surgery, and gained more from 5-alpha-reductase inhibitors.

PSA should not be measured during acute retention, active infection or within a few weeks of catheterisation or instrumentation, because it will be spuriously raised. A 5-alpha-reductase inhibitor lowers PSA by about half after 6–12 months; the measured value should be doubled for interpretation, and any rise while on the drug should be investigated.`,
        },
        {
          title: `Uroflowmetry and post-void residual`,
          content: `Uroflowmetry measures the volume voided over time. For the result to be meaningful the voided volume should be at least 150 mL, and ideally two or more flows are recorded.

| Maximum flow rate (Qmax) | Interpretation in a man with LUTS |
| --- | --- |
| Over 15 mL/s | Obstruction unlikely, though not excluded |
| 10–15 mL/s | Equivocal |
| Under 10 mL/s | Obstruction likely, but a weak detrusor gives the same result |

Curve shape helps: a prolonged, flattened curve with a low peak suggests obstruction or weak detrusor; a flat "plateau" box-shaped curve strongly suggests urethral stricture; an interrupted curve suggests straining or abdominal voiding. Uroflowmetry cannot distinguish obstruction from detrusor underactivity, which is the main reason for pressure-flow studies.

Post-void residual is measured by ultrasound (or by in-out catheter if ultrasound is unavailable) immediately after voiding. A single raised PVR should be repeated. There is no universal cut-off, but residuals persistently above about 200–300 mL indicate significant bladder dysfunction, predict a poorer response to medical therapy, and are a reason for caution with antimuscarinics.`,
        },
        {
          title: `Ultrasound and prostate volume`,
          content: `Transabdominal ultrasound is widely available in Nigeria and gives a great deal of information for its cost. It shows hydronephrosis, renal size and cortical thickness, bladder wall thickness, trabeculation, diverticula, stones, bladder tumours and residual urine. Prostate volume is estimated by the ellipsoid formula (length × width × height × 0.52), with 1 mL of prostate taken as about 1 g. Transrectal ultrasound (TRUS) is more accurate but less tolerated.

**Intravesical prostatic protrusion (IPP)**, the distance the median lobe projects into the bladder measured on a sagittal scan, is a useful non-invasive predictor of obstruction and of failure of trial without catheter. It is commonly graded as grade I (under 5 mm), grade II (5–10 mm) and grade III (over 10 mm), with grade III strongly associated with BPO. A significant median lobe also matters for treatment choice: it excludes prostatic urethral lift and TUIP and favours resection or enucleation.

Volume guides therapy: 5-alpha-reductase inhibitors are indicated for glands over about 30–40 mL; TUIP suits glands under 30 mL; TURP is generally used for 30–80 mL; and enucleation (open, laser or bipolar) is preferred for larger glands.`,
        },
        {
          title: `Pressure-flow studies`,
          content: `Pressure-flow urodynamics measures detrusor pressure (bladder pressure minus abdominal pressure) during voiding together with flow, and is the only test that distinguishes obstruction from weak detrusor. The International Continence Society nomogram uses two simple indices (Abrams):

| Index | Formula | Interpretation |
| --- | --- | --- |
| Bladder outlet obstruction index (BOOI) | PdetQmax − 2 × Qmax | Over 40 obstructed; 20–40 equivocal; under 20 unobstructed |
| Bladder contractility index (BCI) | PdetQmax + 5 × Qmax | Over 150 strong; 100–150 normal; under 100 weak |

Here PdetQmax is the detrusor pressure (cmH2O) at maximum flow. Urodynamics is invasive and not routinely needed. Guidelines advise it before surgery in men whose diagnosis is uncertain: men under about 50 years or over 80 years, men who void volumes under 150 mL, men with a Qmax over 10–15 mL/s, men with a PVR over about 300 mL, men with suspected neurogenic bladder, and men who have had previous unsuccessful surgery. Where urodynamics is not available, these men deserve particular care in counselling before an operation.`,
        },
        {
          title: `Natural history and progression`,
          content: `BPH is a slowly progressive condition, but the course in an individual is unpredictable. Many men with mild symptoms remain stable for years, and some improve. Others progress to worsening symptoms, acute retention or the need for surgery. The large placebo arms of the medical therapy trials provide the best data on progression in men who are not treated.

Factors that predict progression, acute urinary retention and the need for surgery include:

- Older age
- Larger prostate volume (above about 30–40 mL)
- Higher PSA (a surrogate for volume)
- Higher symptom score
- Lower maximum flow rate
- Larger post-void residual
- Significant intravesical prostatic protrusion
- Chronic prostatic inflammation

Recognising these factors identifies the men who benefit most from a 5-alpha-reductase inhibitor (alone or in combination), and those in whom watchful waiting is least safe.`,
        },
        {
          title: `Acute urinary retention: precipitants`,
          content: `Acute urinary retention may be **spontaneous** or **precipitated**. Spontaneous retention carries a higher chance of recurrence and of eventual surgery. Common precipitants are:

- Constipation or faecal impaction
- Alcohol excess or large fluid load
- Cold weather and immobility
- Anaesthesia and surgery, especially hernia, anorectal and orthopaedic operations, and spinal anaesthesia
- Drugs: anticholinergics, tricyclics, antihistamines, decongestants, opioids, benzodiazepines
- Urinary tract infection or prostatitis
- Prostatic infarction
- Delaying micturition

Precipitated retention may resolve once the precipitant is corrected, so a trial without catheter is more likely to succeed.`,
        },
      ],
    },
    {
      title: `Conservative and Medical Management`,
      content: `Treatment is driven by bother, severity, complications and patient preference, not by gland size alone. Men without complications whose symptoms are not bothersome can be safely observed. Medical therapy is first-line for most men with bothersome, uncomplicated LUTS.`,
      subsections: [
        {
          title: `Watchful waiting and lifestyle advice`,
          content: `Watchful waiting (active surveillance) suits men with mild or moderate symptoms that do not bother them and no complications. It is not "doing nothing": it combines explanation, reassurance and behavioural advice, with review at intervals (commonly annually, or sooner if symptoms change).

- Reduce fluid intake in the evening and before travel or social events, while keeping total daily intake adequate (about 1.5 L in most men).
- Reduce caffeine and alcohol, which are diuretic and bladder irritants.
- Double voiding (voiding again a few minutes after the first void) for incomplete emptying.
- Urethral milking (pressing behind the scrotum after voiding) for post-micturition dribble.
- Bladder retraining: gradually extending the interval between voids to suppress urgency.
- Treat constipation.
- Review medications: change timing of diuretics, avoid decongestants and anticholinergics where possible.

These measures alone produce worthwhile improvement in many men and form the base of every other treatment.`,
        },
        {
          title: `Alpha-1 adrenoceptor antagonists`,
          content: `Alpha-blockers are the usual first-line drug for bothersome moderate to severe LUTS. They relax smooth muscle in the prostate and bladder neck, reduce the dynamic component of obstruction, and improve symptoms (typically reducing IPSS by a few points more than placebo) and Qmax (by roughly 2–3 mL/s) within days to weeks. They do not shrink the prostate, do not reduce PSA, and do not reduce the long-term risk of retention or surgery.

| Drug | Usual oral dose | Notes |
| --- | --- | --- |
| Tamsulosin (modified release) | 0.4 mg once daily | Alpha-1A selective; no titration; ejaculatory dysfunction common |
| Alfuzosin (prolonged release) | 10 mg once daily | Clinically uroselective; little ejaculatory effect |
| Silodosin | 8 mg once daily | Highly alpha-1A selective; anejaculation very common; reduce in renal impairment |
| Doxazosin | Start 1 mg daily, titrate to 4–8 mg | Needs titration; more postural hypotension; also lowers blood pressure |
| Terazosin | Start 1 mg at night, titrate to 5–10 mg | Needs titration; first-dose hypotension |

Adverse effects include dizziness, postural hypotension and syncope (especially with the non-selective drugs and in the elderly or men on other antihypertensives), asthenia, nasal congestion and ejaculatory dysfunction (reduced or absent ejaculate). **Intraoperative floppy iris syndrome** during cataract surgery is associated particularly with tamsulosin; men due for cataract surgery should tell their ophthalmologist, and starting an alpha-blocker shortly before planned cataract surgery should be avoided. The first dose of the titrated drugs is best taken at bedtime. Doxazosin should not be relied on as the sole treatment of hypertension in a man with BPH; the two conditions should be managed on their own merits.`,
        },
        {
          title: `5-alpha-reductase inhibitors`,
          content: `5-alpha-reductase inhibitors (5ARIs) lower intraprostatic DHT, induce epithelial apoptosis and reduce prostate volume by about a fifth to a quarter over 6–12 months. They are indicated for men with bothersome LUTS and an enlarged prostate (over about 30–40 mL, or PSA above about 1.4–1.6 ng/mL as a surrogate). Their benefit is slow: symptom improvement takes at least 3–6 months, and full effect 6–12 months.

| Drug | Usual oral dose | Isoenzymes inhibited |
| --- | --- | --- |
| Finasteride | 5 mg once daily | Type 2 |
| Dutasteride | 0.5 mg once daily | Types 1 and 2 |

Their unique advantage is a reduction in **disease progression**. In the PLESS trial (McConnell and colleagues, 1998), finasteride over four years roughly halved the risk of acute urinary retention and of BPH-related surgery compared with placebo in men with enlarged prostates. Adverse effects are sexual: reduced libido, erectile dysfunction, reduced ejaculate volume, and occasionally gynaecomastia and breast tenderness. The drugs halve the serum PSA, which must be remembered at every PSA check. 5ARIs also reduce bleeding from the prostate and are used for recurrent haematuria due to BPH. They are teratogenic to a male fetus: women who are or may become pregnant should not handle crushed or broken tablets.

In the two large chemoprevention trials (PCPT with finasteride and REDUCE with dutasteride), 5ARIs reduced the overall detection of prostate cancer but high-grade tumours were found somewhat more often in the treated groups. Whether this is a true effect or a detection artefact of the smaller gland is debated, but regulators added a warning, and a 5ARI should not be started without a baseline PSA and DRE.`,
        },
        {
          title: `Combination therapy`,
          content: `Combining an alpha-blocker with a 5ARI gives rapid symptom relief from the alpha-blocker and long-term protection against progression from the 5ARI.

- **MTOPS** (McConnell and colleagues, 2003) randomised over 3,000 men to placebo, doxazosin, finasteride or both, for a mean of about 4.5 years. Combination therapy reduced the risk of overall clinical progression more than either drug alone. Doxazosin alone reduced symptom progression but not retention or surgery; finasteride and the combination reduced retention and invasive therapy.
- **CombAT** (Roehrborn and colleagues, 2010) compared dutasteride, tamsulosin and the combination over four years in men with prostates of at least 30 mL and PSA 1.5–10 ng/mL. Combination therapy gave greater symptom improvement than either monotherapy and reduced retention or surgery more than tamsulosin alone.

Combination therapy is therefore recommended for men with moderate to severe bothersome LUTS, an enlarged prostate and features predicting progression, who are willing to take long-term treatment. Some clinicians stop the alpha-blocker after 6–12 months in men whose symptoms are well controlled, accepting that some will need it restarted.`,
        },
        {
          title: `Drugs for storage symptoms and nocturia`,
          content: `- **Antimuscarinics** (for example oxybutynin, tolterodine, solifenacin 5–10 mg once daily) reduce urgency, frequency and urge incontinence. They are used alone for predominant storage symptoms or added to an alpha-blocker when storage symptoms persist. The fear of precipitating retention is real but the risk is small in men with a low PVR; they should be used cautiously with a PVR above about 150 mL and avoided in men with a large residual or previous retention. Side effects are dry mouth, constipation, blurred vision and, importantly in the elderly, cognitive impairment; oxybutynin is the worst offender for confusion, and the total anticholinergic burden of all the patient's drugs should be considered.
- **Beta-3 agonists** (mirabegron 50 mg once daily, with 25 mg used in some patients, such as those with renal or hepatic impairment) relax the detrusor during filling without anticholinergic side effects. Blood pressure should be checked because mirabegron can raise it, and it should not be used in severe uncontrolled hypertension.
- **Phosphodiesterase-5 inhibitors**: tadalafil 5 mg once daily improves LUTS (though not Qmax significantly) and erectile function, and is useful in men with both. It must never be combined with nitrates.
- **Desmopressin** (an antidiuretic) reduces nocturnal urine production in men with proven **nocturnal polyuria** on a frequency-volume chart. It carries a real risk of hyponatraemia, especially in men over 65 years; sodium must be checked before starting, within the first week and after dose changes, and many clinicians avoid it in the frail elderly.`,
        },
        {
          title: `Phytotherapy and herbal remedies`,
          content: `Plant extracts are popular worldwide and in Nigeria, where many men will have used local herbal preparations before reaching hospital. The best-studied extract, saw palmetto (Serenoa repens), was no better than placebo for symptoms or flow over a year in a well-conducted randomised trial (the STEP trial, Bent and colleagues, 2006), and later trials and systematic reviews have reached similar conclusions. Other extracts (such as Pygeum africanum, derived from an African plum tree, and pumpkin seed) have weaker and inconsistent evidence. Guidelines differ: some make no recommendation, while others allow specific standardised extracts as an option. The practical points are that unregulated preparations vary in content, may delay effective care, and may interact with other drugs or harm the liver or kidneys. Patients should be asked about them without judgement and advised honestly.`,
        },
        {
          title: `A stepwise treatment algorithm`,
          content: `The following sequence, consistent with the EAU, AUA and NICE guidance, can be used on the ward round or in the clinic for a man with LUTS suggestive of BPO.

1. Look first for complications or red flags: retention, raised creatinine or hydronephrosis, recurrent infection, bladder stones, visible haematuria, an abnormal DRE or a raised PSA. Complications point towards intervention; red flags call for investigation of another diagnosis before BPH is treated.
2. If there are no complications and the symptoms are not bothersome, offer watchful waiting with lifestyle advice and review.
3. If voiding symptoms are bothersome, start an alpha-blocker and review after 4–12 weeks.
4. If the prostate is enlarged (over about 30–40 mL, or PSA above about 1.5 ng/mL) and the man is at risk of progression, add or start a 5ARI and explain that it takes months to work.
5. If storage symptoms persist with a low PVR, add an antimuscarinic or a beta-3 agonist.
6. If nocturia dominates, use a frequency-volume chart; treat nocturnal polyuria with fluid advice, review of evening diuretics and, in selected men with careful sodium monitoring, desmopressin.
7. If there is erectile dysfunction as well, daily tadalafil is an option.
8. If symptoms are refractory to drugs, if drugs are not tolerated or not wanted, or if absolute indications are present, choose a procedure according to gland size, median lobe, fitness, anticoagulation, ejaculatory wishes and local expertise.
9. If the man is unfit for any procedure, offer a long-term catheter (preferably suprapubic) or clean intermittent self-catheterisation.

Guidelines differ in detail. The EAU uses a volume of about 40 mL for 5ARI therapy, while the AUA accepts about 30 mL or a PSA above 1.5 ng/mL as evidence of enlargement; both agree that the decision should be shared with the patient.`,
        },
      ],
    },
    {
      title: `Emergency Management of Urinary Retention`,
      content: `Acute urinary retention is the commonest urological emergency. The man is in severe pain with a tender, palpable, dull suprapubic swelling. The priorities are to relieve the retention safely, find and treat the precipitant, protect the kidneys and plan definitive care.`,
      subsections: [
        {
          title: `Catheterisation step by step`,
          content: `1. Confirm the diagnosis clinically (palpable, dull, tender bladder) and, where available, with a bladder scan or ultrasound.
2. Explain the procedure and obtain consent; use full aseptic technique.
3. Use a 14–16 Fr Foley catheter with adequate lignocaine gel instilled into the urethra and held for a few minutes before insertion.
4. Insert the catheter fully to the bifurcation before inflating the balloon with sterile water, so that the balloon is never inflated in the prostatic urethra.
5. Record the volume drained in the first 10–15 minutes (the residual volume), because it distinguishes acute from acute-on-chronic retention and predicts trial without catheter.
6. Replace the foreskin to prevent paraphimosis.
7. Send urine for microscopy and culture, and check serum creatinine and electrolytes.

If the catheter will not pass, do not use force, a stylet or repeated attempts by inexperienced hands, which create false passages and strictures. A senior may try a coudé (curved-tip) catheter. If urethral catheterisation fails, perform a **suprapubic cystostomy**, ideally under ultrasound guidance, provided the bladder is clearly palpable and there is no history of lower abdominal surgery, pelvic malignancy or haematuria suggesting bladder tumour. Where a percutaneous kit is unavailable, open suprapubic cystostomy under local anaesthesia is a safe alternative and is widely practised in our hospitals.

Rapid complete drainage of the bladder is safe; the old practice of clamping to drain the bladder slowly is not supported by evidence. Transient haematuria may occur and is usually minor.`,
        },
        {
          title: `Trial without catheter`,
          content: `For men with acute retention and no renal impairment, a **trial without catheter (TWOC)** is usually offered after 2–3 days on an alpha-blocker. In the ALFAUR study, alfuzosin started at the time of catheterisation increased the proportion of successful TWOCs compared with placebo, and this is now standard practice. A successful TWOC is more likely in men under about 65 years, with a residual volume under about 1,000 mL, a clear precipitant, and a smaller gland without a large median lobe.

Even after a successful TWOC, many men have further retention within the following months, so they should be counselled about definitive treatment, usually a 5ARI for a large gland or surgery. A failed TWOC is an indication for surgery in a fit man. A catheter can be maintained (urethral or suprapubic) while he is worked up; in frail men unfit for surgery, a long-term catheter or intermittent self-catheterisation is an acceptable definitive option.`,
        },
        {
          title: `Chronic retention and post-obstructive diuresis`,
          content: `In **chronic high-pressure retention** with renal impairment, the man should be catheterised and admitted. TWOC is inappropriate: the bladder will not empty, and the kidneys will deteriorate again. He needs definitive surgery once renal function has stabilised and infection is controlled.

Relief of obstruction may be followed by **post-obstructive diuresis**, a large urine output caused by excretion of retained salt, water and urea, and by temporary loss of tubular concentrating ability. A commonly used definition is a urine output above 200 mL/h for two consecutive hours, or above 3 L in 24 hours. It is usually physiological and self-limiting, but in some men it becomes pathological, with dehydration, hypotension and electrolyte loss.

- Monitor hourly urine output, blood pressure, pulse and postural blood pressure, and weigh the patient daily.
- Check serum electrolytes, urea and creatinine at least daily (more often if output is very large); measure magnesium and phosphate.
- Allow oral fluids freely in an alert patient; most men need only this.
- If output is very large or the patient is hypotensive, confused or unable to drink, give intravenous fluid (usually 0.9% saline), replacing a proportion of the previous hour's output rather than all of it, so as not to perpetuate the diuresis.
- Watch for hyponatraemia, hypernatraemia, hypokalaemia and hypomagnesaemia, and correct them.

Renal function usually improves over days. A creatinine that fails to improve suggests irreversible damage or another cause, and ultrasound should be repeated to ensure the upper tracts have decompressed.`,
        },
      ],
    },
    {
      title: `Indications for Intervention and Choice of Procedure`,
      content: `Surgery is the most effective treatment for BPO, with the greatest improvements in symptoms and flow, but it carries risks that must be weighed against the benefits. The indications fall into two groups.

| Absolute (complicated BPH) | Relative |
| --- | --- |
| Refractory urinary retention (failed TWOC) | Moderate to severe LUTS not responding to medical therapy |
| Chronic retention with renal impairment from BPO | Patient preference for definitive treatment, or intolerance of drugs |
| Recurrent urinary tract infection due to BPO | Large PVR with symptoms |
| Bladder stones secondary to BPO | Bladder diverticulum causing problems |
| Recurrent or refractory haematuria from the prostate despite a 5ARI | Wish to avoid lifelong medication |

Before surgery, the surgeon must be confident that the symptoms are caused by obstruction (with urodynamics where the picture is unclear), that cancer has been reasonably excluded (DRE, PSA and biopsy where indicated), that infection is treated, that anticoagulants and antiplatelet drugs have been managed, and that the patient understands the likely outcome, including sexual effects.`,
      subsections: [
        {
          title: `Choosing a procedure`,
          content: `The choice depends on prostate volume and configuration, the patient's fitness and anticoagulation, his wish to preserve ejaculation, the surgeon's skills and the equipment available.

| Procedure | Typical gland size | Main advantages | Main drawbacks |
| --- | --- | --- | --- |
| TUIP (transurethral incision) | Under 30 mL, no median lobe | Short, little bleeding, less retrograde ejaculation | Higher re-treatment rate; unsuitable for larger glands |
| Monopolar or bipolar TURP | 30–80 mL | Long-term evidence; tissue for histology | Bleeding, TUR syndrome (monopolar), retrograde ejaculation |
| Laser enucleation (HoLEP, ThuLEP) or bipolar enucleation | Any size, especially over 80 mL | Size-independent; little bleeding; short stay; durable | Steep learning curve; costly equipment |
| Photoselective vaporisation (PVP) | 30–80 mL | Good haemostasis; suitable on anticoagulants | No tissue for histology; costly fibres |
| Prostatic urethral lift | 30–80 mL, no median lobe | Day case; preserves ejaculation | Less symptom improvement than TURP; re-treatment |
| Water vapour thermal therapy | 30–80 mL | Office-based; preserves ejaculation | Catheter for days; delayed effect |
| Aquablation | 30–150 mL | Preserves ejaculation in many | Bleeding; costly |
| Prostatic artery embolisation | Moderate to large glands | Avoids anaesthesia | Interventional radiology needed; less effective than TURP |
| Open simple prostatectomy | Over 80–100 mL, or with large stone or diverticulum | Complete removal; low re-treatment; no special equipment | Bleeding, transfusion, longer stay, abdominal wound |

Prostatic urethral lift, water vapour therapy, aquablation and embolisation are not widely available in Nigeria; they are summarised here because they appear in current guidelines and examinations.`,
        },
      ],
    },
    {
      title: `Transurethral Surgery`,
      content: `Transurethral resection of the prostate (TURP) has been the reference standard against which all other procedures are compared for decades. It removes the obstructing adenoma from inside, using a resectoscope with a wire loop carrying high-frequency current, leaving a cavity that re-epithelialises over the following weeks.`,
      subsections: [
        {
          title: `Monopolar and bipolar TURP`,
          content: `In **monopolar TURP**, current passes from the loop through the patient to a return electrode (diathermy plate). The irrigating fluid must be non-conductive, so a hypotonic, non-electrolyte solution such as **1.5% glycine** (or sorbitol or mannitol solutions) is used. Absorption of this fluid causes TUR syndrome.

In **bipolar TURP**, current passes between active and return poles on the resectoscope itself, so **0.9% saline** can be used for irrigation. TUR syndrome due to dilutional hyponatraemia is essentially eliminated (although absorption of large volumes of saline can still cause fluid overload, so resection time still matters), and longer resections are safer; efficacy is similar to monopolar TURP. Bipolar systems also allow enucleation of larger glands. Where both are available, bipolar is generally preferred.`,
        },
        {
          title: `Operative principles of TURP`,
          content: `1. Ensure sterile urine (treat infection first) and give prophylactic antibiotics according to local protocol; stop or bridge anticoagulants and most antiplatelet drugs after discussion with the prescribing physician.
2. Spinal anaesthesia is often preferred because it allows early recognition of TUR syndrome (confusion, restlessness) in an awake patient.
3. Place the patient in lithotomy; perform urethrocystoscopy first to inspect the urethra, prostate, bladder (stones, tumours, diverticula) and the ureteric orifices.
4. Identify the landmarks: bladder neck, ureteric orifices, verumontanum and external sphincter.
5. Resect systematically, commonly starting with the median lobe, then the lateral lobes from the bladder neck to the verumontanum, keeping irrigation pressure low (fluid bag height around 60 cm above the patient) and resection time limited (usually within about 60 minutes for monopolar TURP).
6. Never resect distal to the verumontanum, to protect the external sphincter, and avoid undermining the trigone or perforating the capsule.
7. Achieve meticulous haemostasis with coagulation, evacuate all chips with an Ellik evacuator, and send all tissue for histology.
8. Insert a three-way catheter (usually 20–22 Fr) with continuous saline irrigation until the urine is light pink.

The catheter is usually removed after 2–3 days and the patient voids before discharge. Men are advised to avoid heavy lifting, straining and intercourse for a few weeks, and warned that **secondary haemorrhage** around the second week, when sloughs separate, is common and usually settles with increased fluid intake.`,
        },
        {
          title: `TUR syndrome`,
          content: `TUR syndrome results from absorption of large volumes of hypotonic irrigating fluid through open venous sinuses, especially with capsular perforation, high irrigation pressure, prolonged resection and large glands. It produces **dilutional hyponatraemia**, fluid overload and, with glycine, direct toxicity from glycine and its metabolite ammonia.

- **Early features**: restlessness, confusion, nausea and vomiting, headache, rising blood pressure with bradycardia (circulatory overload and hyponatraemia), and, with glycine, transient visual disturbance or blindness.
- **Late features**: hypotension, pulmonary oedema, seizures, coma and death.

Management:
1. Stop the operation as soon as possible, secure haemostasis quickly and insert the catheter.
2. Check serum sodium urgently (and blood glucose, to exclude hypoglycaemia as a cause of confusion).
3. Give oxygen and support airway, breathing and circulation; transfer to a high-dependency area.
4. Give a loop diuretic (for example furosemide 20–40 mg intravenously) if there is fluid overload.
5. Correct severe or symptomatic hyponatraemia (seizures, coma, or sodium usually well below 120 mmol/L) with **hypertonic (3%) saline** under close monitoring, aiming for gradual correction because overly rapid correction risks osmotic demyelination; follow current hyponatraemia guidance for the rate.
6. Treat seizures with a benzodiazepine.

Prevention is better than treatment: limit resection time, keep irrigation pressure low, avoid capsular perforation, monitor the patient's mental state under spinal anaesthesia, and use bipolar resection with saline where possible.`,
        },
        {
          title: `TUIP, laser and minimally invasive options`,
          content: `**Transurethral incision of the prostate (TUIP)** makes one or two incisions from the ureteric orifice region through the bladder neck to the verumontanum, down to the capsule, opening the outlet. For glands under 30 mL without a median lobe it gives results close to TURP with less bleeding and a lower rate of retrograde ejaculation, but re-operation is more common.

**Holmium laser enucleation (HoLEP)** enucleates the adenoma in the surgical capsule plane in lobes, pushes them into the bladder and fragments them with a morcellator. It is size-independent, causes little bleeding, allows tissue histology, and has outcomes at least as good as TURP and open prostatectomy for large glands, with short catheter time and hospital stay. Its drawbacks are the cost of equipment and a long learning curve.

**Photoselective vaporisation of the prostate (PVP)** with a high-power laser vaporises tissue with excellent haemostasis, which makes it attractive in men who cannot stop anticoagulants, but it provides no tissue for histology.

**Ejaculation-preserving techniques**, including the prostatic urethral lift (permanent implants that hold the lateral lobes apart), water vapour thermal therapy and aquablation, aim to relieve obstruction while preserving antegrade ejaculation; they are less effective than TURP in symptom and flow improvement, or have shorter follow-up, and are mainly options for men who prioritise sexual function.`,
        },
      ],
    },
    {
      title: `Open Simple Prostatectomy`,
      content: `Open simple prostatectomy removes the adenoma by enucleation through an abdominal incision, leaving the surgical capsule. It is the operation of choice for very large glands (over about 80–100 mL) where endoscopic enucleation is not available, and when there are associated problems best dealt with through an open approach: large bladder stones, bladder diverticula needing excision, or inguinal hernia that can be repaired through the same lower abdominal approach. In many Nigerian hospitals it is still the commonest prostatectomy performed, and every surgical resident must understand it.

It gives excellent and durable improvement in symptoms and flow with a low re-treatment rate, but has greater blood loss, transfusion requirement and hospital stay than endoscopic enucleation.`,
      subsections: [
        {
          title: `Transvesical and retropubic approaches`,
          content: `| Feature | Transvesical (Freyer; suprapubic) | Retropubic (Millin) |
| --- | --- | --- |
| Access | Through the anterior bladder wall | Through the anterior prostatic capsule, without opening the bladder |
| Best suited to | Large median lobe, bladder stones, diverticula, intravesical pathology | Large lateral lobes, obese patients, when the bladder need not be opened |
| Haemostasis | Indirect; sutures at bladder neck, packing, balloon traction | Direct vision of the prostatic fossa; easier control |
| Bladder inspection | Excellent | Limited |
| Urine leak risk | From bladder wall closure | From capsulotomy closure |

Freyer's operation is traditionally the more common approach in West African practice. In outline: a lower midline or Pfannenstiel incision; extraperitoneal exposure of the bladder; cystotomy; inspection of the bladder and removal of any stones; circumferential incision of the mucosa over the adenoma at the bladder neck; finger enucleation of the adenoma in the plane of the surgical capsule, with the index finger, taking care to divide the urethra at the apex cleanly and not to tear the external sphincter; haemostasis; insertion of a three-way urethral catheter, often with a suprapubic catheter; and closure of the bladder in layers with a drain in the retropubic space.`,
        },
        {
          title: `Haemostasis in open prostatectomy`,
          content: `Bleeding is the main hazard of open prostatectomy and the main reason patients need transfusion. Group and cross-match blood beforehand. Measures used, often in combination, include:

- Haemostatic figure-of-eight sutures at the bladder neck at the 5 and 7 o'clock positions to ligate the main prostatic arteries.
- Bladder neck plication or reconstruction (trigonisation) to narrow the fossa and reduce bleeding, while avoiding over-narrowing that causes bladder neck stenosis.
- Temporary packing of the fossa with a gauze pack, removed before closure (or, in some techniques, brought out and removed later).
- Inflation of the Foley balloon in the fossa or at the bladder neck with gentle traction for a limited period (usually a few hours) to tamponade bleeding.
- Continuous bladder irrigation through a three-way catheter to prevent clot retention.
- Correction of coagulopathy; tranexamic acid is used by many surgeons to reduce blood loss, though practice varies.

Postoperatively, irrigation continues until the urine clears. The drain is removed when output is minimal, the urethral catheter after about 5–7 days (when urine is clear and any leak has settled), and voiding is confirmed before discharge.`,
        },
      ],
    },
    {
      title: `Complications of BPH and Its Treatment`,
      content: `Complications arise from the disease itself (retention, infection, stones, haematuria, renal failure, diverticula, hernias and haemorrhoids from straining) and from its treatment. The surgeon should know the complications of each operation well enough to obtain informed consent and to recognise them early.`,
      subsections: [
        {
          title: `Complications of prostatectomy`,
          content: `| Timing | Complication | Notes on prevention and treatment |
| --- | --- | --- |
| Intraoperative | Haemorrhage | Systematic haemostasis; transfusion; balloon traction; return to theatre if uncontrolled |
| Intraoperative | Capsular perforation, extravasation | Stop resecting; catheter drainage; most settle |
| Intraoperative | TUR syndrome | See TUR syndrome; bipolar resection prevents dilutional form |
| Early | Clot retention | Wash out clots with a bladder syringe through a large catheter; increase irrigation; return to theatre if persistent |
| Early | Urinary tract infection, epididymo-orchitis, sepsis | Treat preoperative infection; antibiotic prophylaxis |
| Early | Deep vein thrombosis and pulmonary embolism | Early mobilisation; mechanical and pharmacological prophylaxis as appropriate |
| Early (open) | Wound infection, urinary leak, suprapubic fistula | Adequate catheter drainage; most leaks close spontaneously |
| Intermediate | Secondary haemorrhage (around the second week) | Fluids; treat infection; readmit for irrigation if heavy |
| Intermediate | Transient storage symptoms, urge incontinence | Explain; antimuscarinic if needed; usually improves |
| Late | Retrograde ejaculation | Very common after TURP and open prostatectomy; counsel beforehand about reduced fertility |
| Late | Erectile dysfunction | Reported in a minority; causation uncertain |
| Late | Urethral stricture (meatal, bulbar) | Gentle instrumentation; appropriate sheath size; dilatation or urethrotomy |
| Late | Bladder neck contracture | More likely with small glands; incision |
| Late | Stress incontinence | Sphincter injury; pelvic floor exercises; artificial urinary sphincter for persistent cases |
| Late | Recurrent obstruction (regrowth or incomplete resection) | Re-treatment |
| Late | Incidental prostate cancer in specimen | Grade and stage; manage on its merits |

Permanent stress incontinence after TURP is uncommon in experienced hands but devastating; it is usually due to resection distal to the verumontanum or to an unrecognised sphincter weakness. Persistent storage symptoms are more often due to detrusor overactivity that predated surgery than to surgical injury.`,
        },
        {
          title: `Incidental prostate cancer`,
          content: `Every TURP chip and enucleated adenoma must be sent for histology. Incidental carcinoma is found in a proportion of specimens, and is staged T1a (5% or less of resected tissue involved) or T1b (more than 5%). Management depends on grade, extent, PSA, life expectancy and patient wishes, and ranges from active surveillance to radical treatment. A patient's PSA should be checked a few months after surgery to establish a new baseline, because the remaining peripheral zone can still harbour or develop cancer. In Nigeria, where prostate cancer is common and often aggressive, the histology report must be followed up and not filed unread.`,
        },
      ],
    },
    {
      title: `Prognosis, Follow-up and Special Groups`,
      content: `Most men with BPH have a good outcome. Men with mild symptoms often remain stable for years. Medical therapy improves symptoms in most men, and combination therapy reduces long-term progression. Surgery gives the largest and most durable improvement, with re-treatment rates varying by procedure (lowest after enucleation and open prostatectomy, higher after TUIP and minimally invasive techniques). Men whose detrusor has decompensated may have persistent poor emptying after surgery, which is a reason not to delay treatment in men with progressive retention.

Follow-up is tailored: men on watchful waiting are reviewed about yearly; men starting an alpha-blocker are reviewed after 4–12 weeks, and men on a 5ARI after 3–6 months and then yearly, with IPSS, PVR and, where relevant, PSA (remembering to double it on a 5ARI). After surgery, review at about 4–12 weeks checks symptoms, flow, PVR and the histology result.`,
      subsections: [
        {
          title: `The elderly and frail`,
          content: `Most men with BPH are elderly, and many have comorbidities that change management:

- **Falls and postural hypotension**: alpha-blockers, especially the non-selective ones, may cause falls; choose a uroselective drug, start at bedtime and review antihypertensives.
- **Cognitive impairment**: avoid anticholinergic drugs, especially oxybutynin, and consider the total anticholinergic burden.
- **Polypharmacy**: review drugs that cause retention or polyuria.
- **Anticoagulants and antiplatelets**: plan perioperative management with the physician; consider PVP or laser enucleation where available.
- **Unfit for surgery**: a long-term catheter (suprapubic is usually preferred over urethral for comfort, hygiene and reduced urethral damage) or clean intermittent self-catheterisation can provide a good quality of life.
- **Hyponatraemia**: avoid desmopressin in the frail elderly, or monitor sodium very closely.`,
        },
        {
          title: `Younger men, neurological disease and others`,
          content: `- **Men under about 50 years** with LUTS are unlikely to have BPO; think of urethral stricture, bladder neck dysfunction, prostatitis, neurological disease and infection, and investigate with flow curve, urethrogram and urodynamics before any operation.
- **Neurological disease** (stroke, Parkinson's disease, diabetes with neuropathy, spinal disease): urodynamics is essential before surgery, because TURP in a man whose symptoms come from detrusor overactivity or underactivity may give no benefit or cause incontinence.
- **Men who wish to preserve ejaculation or fertility**: counsel carefully; consider TUIP for small glands, or ejaculation-preserving procedures where available.
- **Children and pregnancy**: BPH does not occur in children or affect pregnancy; in boys, outlet obstruction suggests posterior urethral valves, meatal stenosis or neurogenic bladder, which are outside this lecture.`,
        },
      ],
    },
    {
      title: `BPH Practice in a Resource-Limited Setting`,
      content: `Managing BPH in Nigeria and much of West Africa differs from the textbook picture in predictable ways, and the good surgeon adapts rather than abandons the principles.`,
      subsections: [
        {
          title: `Common challenges`,
          content: `- **Late presentation** with retention, long-term catheters, stones, infection and renal impairment, often after herbal treatment.
- **Cost**: patients pay out of pocket for drugs, investigations and surgery; long-term combination therapy may be unaffordable, and adherence suffers.
- **Limited endoscopic equipment** and trained endourologists in many hospitals, so open prostatectomy remains common; resectoscopes and laser systems are concentrated in tertiary centres.
- **Limited urodynamics**: pressure-flow studies are available only in a few centres.
- **Blood supply**: open prostatectomy depends on a reliable blood bank.
- **Long-term urethral catheters**: often changed irregularly, leading to infection, encrustation, stones, urethral erosion and strictures.
- **Prostate cancer**: common and often advanced, so careful DRE and PSA are particularly important before labelling a man as having BPH.`,
        },
        {
          title: `Practical adaptations`,
          content: `1. Use transabdominal ultrasound routinely: it gives prostate volume, IPP, PVR, bladder stones and upper tract status in one affordable test.
2. Check serum creatinine and electrolytes in every man with retention or a large residual.
3. Use generic alpha-blockers and 5ARIs, which are much cheaper than branded drugs, and explain clearly why a 5ARI must be taken for months before it works.
4. Teach safe catheterisation and the alternative of suprapubic cystostomy to every house officer, and avoid repeated forceful urethral attempts that create strictures.
5. Where a long-term catheter is needed, prefer suprapubic drainage, arrange regular changes, and teach catheter care.
6. Treat infection and optimise renal function, haemoglobin and nutrition before elective surgery; cross-match blood for open prostatectomy.
7. Choose the operation the team performs safely and well: a well-performed open prostatectomy is better than a poorly performed endoscopic procedure.
8. Send every specimen for histology and follow up the result.
9. Educate communities and primary care workers that poor stream and nocturia are treatable, to encourage earlier presentation.`,
        },
      ],
    },
  ],

  keyPoints: [
    `BPH is a histological diagnosis; benign prostatic enlargement, benign prostatic obstruction and LUTS are separate entities that often but not always coexist.`,
    `BPH arises in the transition zone (and periurethral glands for the median lobe), whereas most prostate cancers arise in the peripheral zone, which remains after prostatectomy.`,
    `Ageing and androgens (DHT produced by 5-alpha-reductase type 2) are essential to the development of BPH.`,
    `Obstruction has a static component (gland bulk) treated by 5ARIs or surgery, and a dynamic component (alpha-1A-mediated smooth muscle tone) treated by alpha-blockers.`,
    `The bladder's response to obstruction (hypertrophy, trabeculation, diverticula, detrusor overactivity and decompensation) causes most symptoms and complications.`,
    `The IPSS grades symptoms as mild (0–7), moderate (8–19) or severe (20–35); bother, not score alone, usually drives treatment.`,
    `Every man with LUTS needs urinalysis, DRE, assessment of renal function where retention is possible, and consideration of stricture, cancer, neurogenic bladder and nocturnal polyuria.`,
    `A low Qmax does not distinguish obstruction from a weak detrusor; only pressure-flow studies (BOOI and BCI) can.`,
    `Alpha-blockers act within days but do not prevent progression; 5ARIs take 6–12 months, shrink the gland, halve PSA and reduce the risk of retention and surgery in enlarged glands.`,
    `Combination therapy (MTOPS, CombAT) is best for men with enlarged glands at risk of progression.`,
    `Acute retention is managed by catheterisation, an alpha-blocker and TWOC; chronic high-pressure retention with renal impairment needs catheter drainage, monitoring for post-obstructive diuresis, and surgery, not TWOC.`,
    `TURP remains the reference procedure for glands of 30–80 mL; enucleation (laser or open) is preferred for very large glands, and TUIP for small glands without a median lobe.`,
    `TUR syndrome is dilutional hyponatraemia from absorbed hypotonic irrigant; prevent it by limiting resection time and pressure, and by using bipolar resection with saline.`,
    `Every prostatectomy specimen must be examined histologically because incidental prostate cancer is found in a proportion of cases.`,
  ],

  examTips: [
    `When asked to "discuss BPH", structure your answer: definitions, epidemiology, aetiology, anatomy (McNeal zones), pathology including bladder changes, clinical features, investigations, treatment (conservative, medical, surgical) and complications.`,
    `Distinguish acute, chronic low-pressure and chronic high-pressure retention clearly; examiners often present an elderly man with bed-wetting and a raised creatinine to see whether you recognise chronic high-pressure retention.`,
    `Know at least two drugs from each class with doses, their mechanism, time to effect and main side effects, and the names and key findings of PLESS, MTOPS and CombAT.`,
    `Be able to state the indications for surgery as absolute (complicated) and relative, and justify your choice of operation by gland size, median lobe and available resources.`,
    `In vivas on TURP, describe the landmarks (verumontanum and external sphincter), the irrigating fluids for monopolar and bipolar resection, and the recognition and management of TUR syndrome step by step.`,
    `For the WACS/NPMCN Part II, be ready to describe Freyer's and Millin's prostatectomy, their indications, the haemostatic manoeuvres, and the postoperative care in a Nigerian ward.`,
    `Always mention excluding prostate cancer (DRE, PSA, histology) and the effect of 5ARIs on PSA; this is a frequent discriminator between pass and distinction answers.`,
  ],

  clinicalPearls: [
    `Nocturnal enuresis in an elderly man means chronic high-pressure retention until proven otherwise; examine the abdomen and check the creatinine.`,
    `Always record the volume drained after catheterising for retention: it tells you whether this is acute or acute-on-chronic, and predicts the outcome of TWOC.`,
    `Inflate the Foley balloon only after the catheter is fully inserted and urine has drained; a balloon inflated in the prostatic urethra causes bleeding and pain.`,
    `A man on finasteride or dutasteride whose PSA is "normal" may not be normal: double the value, and investigate any rise.`,
    `A median lobe does not feel enlarged on DRE; ultrasound with IPP measurement reveals it and changes the choice of procedure.`,
    `A plateau-shaped, box-like flow curve in a younger man is a urethral stricture, not BPH; get a urethrogram before you reach for a resectoscope.`,
    `Ask about planned cataract surgery before starting tamsulosin, and warn the ophthalmologist if the patient already takes it.`,
    `A confused, restless patient with bradycardia and hypertension near the end of a long monopolar TURP has TUR syndrome until the sodium says otherwise.`,
    `If a urethral catheter will not pass in retention, stop and do a suprapubic cystostomy; repeated forceful attempts make strictures that last a lifetime.`,
  ],

  commonMistakes: [
    `Attributing all male LUTS to the prostate and operating without excluding urethral stricture, neurogenic bladder, nocturnal polyuria or bladder cancer.`,
    `Measuring PSA during acute retention, infection or soon after catheterisation, then subjecting the patient to unnecessary biopsy.`,
    `Expecting a 5ARI to work within weeks, or prescribing it for a small prostate, and abandoning it before 6 months.`,
    `Offering a TWOC to a man with chronic high-pressure retention and renal impairment, instead of keeping him drained and planning surgery.`,
    `Ignoring post-obstructive diuresis after relieving chronic retention, or replacing every millilitre of urine intravenously and perpetuating it.`,
    `Prescribing oxybutynin to a frail elderly man with a large residual, precipitating retention or confusion.`,
    `Failing to warn the patient preoperatively about retrograde ejaculation after TURP or open prostatectomy.`,
    `Not sending prostatectomy chips or adenoma for histology, or not following up the histology report.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA (eds). Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.`,
    `European Association of Urology. EAU Guidelines on the Management of Non-neurogenic Male Lower Urinary Tract Symptoms (LUTS), incl. Benign Prostatic Obstruction (BPO). Arnhem: EAU Guidelines Office; updated annually (consult the current edition at uroweb.org).`,
    `McNeill SA, Hargreave TB, Roehrborn CG; ALFAUR Study Group. Alfuzosin 10 mg once daily in the management of acute urinary retention: results of a double-blind placebo-controlled study. Urology. 2005;65(1):83–89.`,
    `Lerner LB, McVary KT, Barry MJ, et al. Management of lower urinary tract symptoms attributed to benign prostatic hyperplasia: AUA guideline part I, initial work-up and medical management. J Urol. 2021;206(4):806–817.`,
    `Lerner LB, McVary KT, Barry MJ, et al. Management of lower urinary tract symptoms attributed to benign prostatic hyperplasia: AUA guideline part II, surgical evaluation and treatment. J Urol. 2021;206(4):818–826.`,
    `National Institute for Health and Care Excellence. Lower urinary tract symptoms in men: management (CG97). London: NICE; 2010, updated 2015.`,
    `Berry SJ, Coffey DS, Walsh PC, Ewing LL. The development of human benign prostatic hyperplasia with age. J Urol. 1984;132(3):474–479.`,
    `McNeal JE. Origin and evolution of benign prostatic enlargement. Invest Urol. 1978;15(4):340–345.`,
    `Barry MJ, Fowler FJ, O'Leary MP, et al. The American Urological Association symptom index for benign prostatic hyperplasia. J Urol. 1992;148(5):1549–1557.`,
    `McConnell JD, Bruskewitz R, Walsh P, et al. The effect of finasteride on the risk of acute urinary retention and the need for surgical treatment among men with benign prostatic hyperplasia. N Engl J Med. 1998;338(9):557–563.`,
    `McConnell JD, Roehrborn CG, Bautista OM, et al. The long-term effect of doxazosin, finasteride, and combination therapy on the clinical progression of benign prostatic hyperplasia. N Engl J Med. 2003;349(25):2387–2398.`,
    `Roehrborn CG, Siami P, Barkin J, et al. The effects of combination therapy with dutasteride and tamsulosin on clinical outcomes in men with symptomatic benign prostatic hyperplasia: 4-year results from the CombAT study. Eur Urol. 2010;57(1):123–131.`,
    `Bent S, Kane C, Shinohara K, et al. Saw palmetto for benign prostatic hyperplasia. N Engl J Med. 2006;354(6):557–566.`,
    `Abrams P. Bladder outlet obstruction index, bladder contractility index and bladder voiding efficiency: three simple indices to define bladder voiding function. BJU Int. 1999;84(1):14–15.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old man has had a weak stream, hesitancy and nocturia three times a night for two years. His IPSS is 16 with a quality-of-life score of 4. DRE shows a smooth, symmetrical gland of about 50 g. Urinalysis is normal, creatinine is normal and PVR is 60 mL. He wants rapid relief and has no plans for cataract surgery. What is the most appropriate initial treatment?`,
      options: [
        `Watchful waiting with lifestyle advice only`,
        `Finasteride 5 mg daily alone`,
        `Tamsulosin 0.4 mg daily, with lifestyle advice`,
        `Solifenacin 5 mg daily`,
        `Transurethral resection of the prostate`,
      ],
      correctAnswer: 2,
      explanation: `He has moderate, bothersome, uncomplicated LUTS and wants rapid relief, so an alpha-blocker with lifestyle advice is the best first step; it acts within days. Watchful waiting suits men who are not bothered, and he clearly is. Finasteride alone would help a 50 g gland but takes 6–12 months, which does not meet his wish for quick relief (adding it later as combination therapy is reasonable). Solifenacin targets storage symptoms, and his are mainly voiding. TURP is not indicated without complications or failed medical therapy.`,
    },
    {
      id: 'q2',
      question: `A 72-year-old man is brought to the emergency room unable to pass urine for 10 hours, with severe suprapubic pain. He had a hernia repair under spinal anaesthesia yesterday and has been constipated. A 16 Fr Foley catheter drains 750 mL. Creatinine is normal. What is the best plan?`,
      options: [
        `Start an alpha-blocker, treat constipation, and arrange a trial without catheter after 2–3 days`,
        `Book him for TURP on the next list because retention is an absolute indication`,
        `Remove the catheter immediately now that the bladder is empty`,
        `Insert a suprapubic catheter and plan long-term drainage`,
        `Clamp the catheter intermittently to retrain the bladder for two weeks`,
      ],
      correctAnswer: 0,
      explanation: `This is precipitated acute retention (spinal anaesthesia, surgery, constipation) with a modest residual and normal renal function, so a TWOC on an alpha-blocker after correcting the precipitant has a good chance of success. Surgery is indicated for retention only after a failed TWOC or with complications. Removing the catheter immediately, before the bladder recovers and the precipitant is treated, risks early recurrence. Long-term suprapubic drainage is for men unfit for surgery. Catheter clamping has no proven benefit.`,
    },
    {
      id: 'q3',
      question: `A 70-year-old man presents with bed-wetting at night for three months and swelling of the legs. He denies pain. His bladder is palpable to the umbilicus and non-tender. Blood pressure is 170/100 mmHg and creatinine is 420 micromol/L. Ultrasound shows bilateral hydronephrosis. After urethral catheterisation, what is the most appropriate next step in management?`,
      options: [
        `Trial without catheter after 48 hours on tamsulosin`,
        `Clamp the catheter after every 500 mL to prevent haematuria`,
        `Immediate TURP the next day before renal function improves`,
        `Remove the catheter and start intermittent self-catheterisation at home`,
        `Admit, monitor hourly urine output and electrolytes for post-obstructive diuresis, and keep the bladder drained`,
      ],
      correctAnswer: 4,
      explanation: `Painless retention with nocturnal enuresis, hypertension, hydronephrosis and renal failure is chronic high-pressure retention. After drainage he is at risk of post-obstructive diuresis and electrolyte disturbance, so he needs admission, monitoring and continuous drainage while renal function recovers, followed by elective surgery. TWOC is inappropriate because the bladder will not empty and the kidneys will deteriorate again. Clamping is unnecessary. Surgery should await stabilisation of renal function. Discharge to self-catheterisation ignores the diuresis risk.`,
    },
    {
      id: 'q4',
      question: `A 66-year-old man on tamsulosin for one year has persistent bothersome LUTS. His prostate volume on ultrasound is 65 mL, PSA is 4.2 ng/mL (biopsy negative last year), and PVR is 90 mL. He wants to reduce his risk of retention and avoid surgery. Which change is most appropriate?`,
      options: [
        `Switch tamsulosin to alfuzosin`,
        `Add dutasteride 0.5 mg daily`,
        `Add oxybutynin 5 mg three times daily`,
        `Add saw palmetto extract`,
        `Increase tamsulosin to 0.8 mg daily`,
      ],
      correctAnswer: 1,
      explanation: `He has an enlarged gland with a higher PSA, both predictors of progression, so adding a 5ARI to make combination therapy is indicated; CombAT showed dutasteride plus tamsulosin reduced symptoms more than monotherapy and reduced retention or surgery compared with tamsulosin alone. Switching alpha-blockers or increasing the dose offers little and does not reduce progression. Oxybutynin treats storage symptoms and carries anticholinergic risks in the elderly. Saw palmetto was no better than placebo in a large randomised trial.`,
    },
    {
      id: 'q5',
      question: `A 68-year-old man has taken finasteride 5 mg daily for two years. His PSA today is 3.0 ng/mL; before starting finasteride it was 2.4 ng/mL. DRE is unchanged. How should this result be interpreted?`,
      options: [
        `Reassuring, because 3.0 ng/mL is within the normal range for his age`,
        `Expected, because finasteride raises PSA by about half`,
        `Uninterpretable, because PSA cannot be used in men on finasteride`,
        `Concerning, because the adjusted value is about 6.0 ng/mL and PSA has risen on treatment`,
        `Reassuring, because a rise of less than 1 ng/mL in two years is normal`,
      ],
      correctAnswer: 3,
      explanation: `5ARIs lower PSA by about half after 6–12 months, so the measured value should be doubled, giving about 6.0 ng/mL; moreover, PSA should fall on finasteride, and any rise while on it warrants evaluation for cancer. Taking 3.0 ng/mL at face value misses this. Finasteride lowers rather than raises PSA. PSA remains useful in men on 5ARIs if adjusted and followed for change. A rise in a man whose PSA should be suppressed is not "normal".`,
    },
    {
      id: 'q6',
      question: `During a monopolar TURP under spinal anaesthesia lasting 85 minutes, using 1.5% glycine irrigation, a 74-year-old man becomes restless and confused and complains that he cannot see clearly. His pulse is 48/min and blood pressure 180/105 mmHg. What is the most appropriate immediate action?`,
      options: [
        `Stop resecting, secure haemostasis, and send urgent serum sodium and glucose`,
        `Give intravenous haloperidol and continue the resection`,
        `Increase irrigation pressure to complete the resection faster`,
        `Give intravenous atropine and continue the resection`,
        `Convert to general anaesthesia and continue the resection`,
      ],
      correctAnswer: 0,
      explanation: `Confusion, visual disturbance, bradycardia and hypertension during a prolonged glycine TURP indicate TUR syndrome: dilutional hyponatraemia, fluid overload and glycine toxicity. The operation must be terminated quickly with haemostasis, and sodium (and glucose) checked urgently, followed by diuretic and, if severe, hypertonic saline. Sedating him or converting to general anaesthesia and continuing masks the signs and increases absorption. Raising irrigation pressure worsens absorption. Atropine treats the bradycardia but not the cause.`,
    },
    {
      id: 'q7',
      question: `A 34-year-old man has a slow, spraying stream and straining for a year. He had urethral discharge treated several times in his twenties. DRE shows a small normal prostate. Uroflowmetry shows a flat, box-shaped curve with Qmax 6 mL/s. What is the most appropriate next investigation?`,
      options: [
        `Serum PSA`,
        `Transrectal ultrasound of the prostate`,
        `Retrograde urethrogram`,
        `Pressure-flow urodynamics`,
        `Frequency-volume chart`,
      ],
      correctAnswer: 2,
      explanation: `A young man with previous urethritis, a spraying stream and a plateau-shaped flow curve almost certainly has a urethral stricture; a retrograde (with micturating) urethrogram defines its site and length and guides treatment. PSA and TRUS address the prostate, which is small and unlikely to be the cause at his age. Pressure-flow studies would show obstruction but not its site. A frequency-volume chart assesses storage problems and nocturnal polyuria, not a voiding obstruction of this type.`,
    },
    {
      id: 'q8',
      question: `A 76-year-old man complains mainly of nocturia five times a night. Daytime voiding is not troublesome. His frequency-volume chart shows a 24-hour urine output of 2,400 mL, of which 1,200 mL is passed between bedtime and waking. Prostate volume is 30 mL, PVR is 40 mL. What is the most likely principal cause of his nocturia?`,
      options: [
        `Benign prostatic obstruction`,
        `Detrusor underactivity`,
        `Reduced functional bladder capacity`,
        `Chronic urinary retention`,
        `Nocturnal polyuria`,
      ],
      correctAnswer: 4,
      explanation: `Half his 24-hour output is produced at night; nocturnal polyuria is defined in older men as more than about a third of 24-hour output at night. The chart therefore points to overproduction rather than a prostatic cause; causes such as heart failure, evening fluids, diuretic timing and sleep apnoea should be sought. BPO is unlikely with a small gland, low PVR and minimal daytime symptoms. Detrusor underactivity and chronic retention would give a large residual. Reduced capacity would cause daytime frequency with small voids.`,
    },
    {
      id: 'q9',
      question: `A 61-year-old man with BPH on tamsulosin is scheduled for cataract surgery next month. Which complication of his medication is the ophthalmic surgeon most concerned about?`,
      options: [
        `Acute angle-closure glaucoma`,
        `Intraoperative floppy iris syndrome`,
        `Retinal detachment`,
        `Postoperative endophthalmitis`,
        `Corneal oedema`,
      ],
      correctAnswer: 1,
      explanation: `Tamsulosin, through alpha-1A blockade of the iris dilator muscle, is strongly associated with intraoperative floppy iris syndrome: a flaccid, billowing iris with progressive miosis during phacoemulsification, increasing the risk of complications. The surgeon should be told so he can plan for it; stopping the drug beforehand does not reliably prevent it. Alpha-blockers do not cause angle-closure glaucoma (anticholinergics are the concern there). Retinal detachment, endophthalmitis and corneal oedema are not specifically linked to alpha-blockers.`,
    },
    {
      id: 'q10',
      question: `A 69-year-old man has troublesome urgency, frequency and occasional urge incontinence despite three months of tamsulosin, which improved his stream. PVR is 50 mL, and urinalysis and cytology are normal. He has mild hypertension controlled on amlodipine and normal cognition. What is the most appropriate addition?`,
      options: [
        `Finasteride 5 mg daily`,
        `Desmopressin at bedtime`,
        `TURP`,
        `An antimuscarinic such as solifenacin 5 mg daily, with review of PVR`,
        `Doxazosin in addition to tamsulosin`,
      ],
      correctAnswer: 3,
      explanation: `Persistent storage symptoms on an alpha-blocker with a low PVR are an indication for adding an antimuscarinic (or a beta-3 agonist), with monitoring of PVR and symptoms of retention. Finasteride addresses gland volume, not detrusor overactivity, and takes months. Desmopressin treats nocturnal polyuria, not urgency. TURP may not relieve storage symptoms caused by detrusor overactivity and is not indicated here. Combining two alpha-blockers adds side effects without benefit.`,
    },
    {
      id: 'q11',
      question: `A 73-year-old man in acute retention cannot be catheterised by the house officer, who made three attempts with a 16 Fr Foley; there is now blood at the meatus. The bladder is palpable to just below the umbilicus. He has no previous abdominal surgery. What is the most appropriate next step?`,
      options: [
        `Further attempts with a smaller catheter and a metal stylet`,
        `Suprapubic cystostomy`,
        `Insert a 22 Fr three-way catheter`,
        `Give an alpha-blocker and wait for spontaneous voiding`,
        `Perform emergency TURP`,
      ],
      correctAnswer: 1,
      explanation: `After failed urethral catheterisation with urethral bleeding, further blind attempts risk false passages and strictures. With a clearly palpable bladder and no previous lower abdominal surgery, a suprapubic cystostomy (percutaneous, ideally ultrasound-guided, or open) is safe and decisive. A stylet in inexperienced hands is dangerous. A larger catheter is no easier to pass and adds trauma. Waiting leaves him in painful retention. Emergency TURP is not the management of acute retention.`,
    },
    {
      id: 'q12',
      question: `A 67-year-old man is planned for elective prostatectomy for refractory retention. Ultrasound estimates the prostate at 140 mL, with a 3 cm bladder stone and a large bladder diverticulum. The hospital has no laser and no morcellator. Which operation is most appropriate?`,
      options: [
        `Transurethral incision of the prostate`,
        `Monopolar TURP with cystolitholapaxy`,
        `Prostatic urethral lift`,
        `Retropubic (Millin) prostatectomy alone`,
        `Transvesical (Freyer) prostatectomy with removal of the stone and excision of the diverticulum`,
      ],
      correctAnswer: 4,
      explanation: `A very large gland with a bladder stone and diverticulum, in a centre without laser enucleation, is a classic indication for open transvesical prostatectomy, which allows enucleation, stone removal and diverticulectomy through the opened bladder. TUIP is for glands under 30 mL. Monopolar TURP of a 140 mL gland would require prolonged resection with a high risk of TUR syndrome and incomplete resection. Prostatic urethral lift is for 30–80 mL glands. Millin's approach does not open the bladder, so it does not deal well with the stone and diverticulum.`,
    },
    {
      id: 'q13',
      question: `In a pressure-flow study, a 70-year-old man has a maximum flow rate of 8 mL/s with a detrusor pressure at maximum flow of 90 cmH2O. Which interpretation is correct?`,
      options: [
        `Obstructed, with normal detrusor contractility`,
        `Unobstructed, with a weak detrusor`,
        `Equivocal obstruction, with strong contractility`,
        `Obstructed, with a weak detrusor`,
        `Unobstructed, with detrusor overactivity`,
      ],
      correctAnswer: 0,
      explanation: `BOOI is PdetQmax minus twice Qmax: 90 minus 16 gives 74, well above the threshold of 40, so he is obstructed. BCI is PdetQmax plus five times Qmax: 90 plus 40 gives 130, which lies in the normal range of 100–150. He is therefore obstructed with normal contractility and likely to do well after surgery. The other options miscalculate the indices; "weak detrusor" would require a BCI under 100, and detrusor overactivity is a filling-phase finding not assessed by these indices.`,
    },
    {
      id: 'q14',
      question: `A 58-year-old man with bothersome LUTS has a prostate of 25 mL on ultrasound with no median lobe. Uroflowmetry and urodynamics confirm obstruction. Medical therapy has failed. He is keen to minimise the risk of retrograde ejaculation. Which procedure best suits him among those available at your centre?`,
      options: [
        `Open transvesical prostatectomy`,
        `Holmium laser enucleation`,
        `Monopolar TURP`,
        `Transurethral incision of the prostate`,
        `Retropubic prostatectomy`,
      ],
      correctAnswer: 3,
      explanation: `TUIP suits small glands under about 30 mL without a median lobe; it relieves obstruction with results close to TURP, less bleeding, and a lower rate of retrograde ejaculation, though re-treatment is more common. Open prostatectomy (either approach) is for very large glands and causes retrograde ejaculation in most men. HoLEP is size-independent but causes retrograde ejaculation in most men and is unnecessary for a small gland. TURP works but carries a higher risk of retrograde ejaculation than TUIP.`,
    },
    {
      id: 'q15',
      question: `On the second evening after open transvesical prostatectomy, a 71-year-old man develops lower abdominal pain and distension. The three-way catheter is draining very little, the irrigation fluid is not returning, and the bladder is palpable. Pulse is 98/min and blood pressure is stable. What is the most appropriate immediate step?`,
      options: [
        `Increase the rate of irrigation`,
        `Give intravenous furosemide`,
        `Wash out the bladder through the catheter with a bladder syringe to evacuate clots`,
        `Remove the catheter and observe for spontaneous voiding`,
        `Return to theatre immediately for re-exploration`,
      ],
      correctAnswer: 2,
      explanation: `A distended bladder with failed return of irrigant after prostatectomy is clot retention. The first step is to stop inflow and evacuate clots by bladder washout with a bladder syringe through the catheter, changing to a larger catheter if needed. Increasing irrigation against a blocked outflow worsens distension and bleeding. Furosemide does not relieve mechanical blockage. Removing the catheter is wrong in the early postoperative period. Return to theatre is reserved for persistent clot retention or bleeding not controlled by washout.`,
    },
    {
      id: 'q16',
      question: `A 63-year-old man with LUTS has a hard, irregular nodule in the right lobe of the prostate on DRE. PSA is 14 ng/mL. He has no urinary retention or infection. What is the most appropriate next step?`,
      options: [
        `Start finasteride and repeat PSA in six months`,
        `Perform TURP to relieve symptoms and obtain tissue`,
        `Start tamsulosin and review in three months`,
        `Repeat PSA in one year`,
        `Arrange MRI of the prostate and prostate biopsy`,
      ],
      correctAnswer: 4,
      explanation: `A hard, irregular nodule with a raised PSA strongly suggests prostate cancer, which must be confirmed or excluded by biopsy, ideally guided by prior multiparametric MRI where available. Starting finasteride would lower PSA and confuse assessment. TURP samples the transition zone, while most cancers are peripheral, so it is not a diagnostic tool and would delay staging. Treating symptoms with tamsulosin alone or delaying PSA ignores a likely cancer, which in Nigerian men often progresses rapidly.`,
    },
    {
      id: 'q17',
      question: `A 79-year-old man with mild cognitive impairment, controlled heart failure and a history of falls has bothersome voiding LUTS. PVR is 220 mL on two occasions. Prostate volume is 45 mL. Which drug treatment is least appropriate for him?`,
      options: [
        `Alfuzosin 10 mg once daily`,
        `Finasteride 5 mg once daily`,
        `Oxybutynin 5 mg three times daily`,
        `Tamsulosin 0.4 mg once daily`,
        `Combination of tamsulosin and dutasteride`,
      ],
      correctAnswer: 2,
      explanation: `Oxybutynin is a non-selective antimuscarinic that crosses the blood-brain barrier, worsening cognition in the elderly, and with a persistent PVR over 200 mL it risks precipitating retention; it is the least appropriate choice. Uroselective alpha-blockers (alfuzosin, tamsulosin) are reasonable with care about falls and bedtime dosing. Finasteride or combination therapy is appropriate for a 45 mL gland and does not affect cognition or blood pressure.`,
    },
    {
      id: 'q18',
      question: `Six hours after drainage of chronic retention (residual 2,100 mL, creatinine 380 micromol/L), a 75-year-old man is passing 450 mL of urine per hour. He is alert and drinking, blood pressure is 128/76 mmHg with no postural drop, and serum sodium is 138 mmol/L. What is the most appropriate management?`,
      options: [
        `Continue monitoring of output, vital signs and electrolytes, and encourage oral fluids`,
        `Replace every millilitre of urine with intravenous 5% dextrose`,
        `Clamp the catheter to reduce the diuresis`,
        `Give desmopressin to reduce urine output`,
        `Give intravenous furosemide to protect the kidneys`,
      ],
      correctAnswer: 0,
      explanation: `He has post-obstructive diuresis but is alert, drinking and haemodynamically stable with normal sodium, so it is likely physiological; monitoring with free oral fluids is appropriate. Intravenous fluid is reserved for hypotension, inability to drink or electrolyte derangement, and replacing every millilitre (especially with dextrose, which risks hyponatraemia) perpetuates the diuresis. Clamping defeats the purpose of drainage. Desmopressin would cause dangerous fluid retention. Furosemide would worsen volume loss.`,
    },
    {
      id: 'q19',
      question: `A 65-year-old man is counselled before a TURP for a 55 mL prostate. He asks which long-term effect of the operation is most likely. Which answer is most accurate?`,
      options: [
        `Permanent stress urinary incontinence`,
        `Urethral stricture requiring urethrotomy`,
        `Bladder neck contracture`,
        `Retrograde ejaculation`,
        `Permanent erectile dysfunction`,
      ],
      correctAnswer: 3,
      explanation: `Retrograde ejaculation is the commonest long-term effect of TURP, occurring in most men because the bladder neck is resected; it must be discussed before surgery, particularly because it reduces fertility. Permanent stress incontinence is uncommon when resection stays proximal to the verumontanum. Urethral stricture and bladder neck contracture occur in a small minority. Erectile dysfunction is reported in a minority, and whether TURP causes it is uncertain.`,
    },
    {
      id: 'q20',
      question: `A 60-year-old man with LUTS and an enlarged prostate also has erectile dysfunction, which bothers him greatly. He takes no nitrates and has stable cardiovascular disease. Which single drug best addresses both problems?`,
      options: [
        `Finasteride 5 mg daily`,
        `Tadalafil 5 mg daily`,
        `Doxazosin 4 mg daily`,
        `Mirabegron 50 mg daily`,
        `Dutasteride 0.5 mg daily`,
      ],
      correctAnswer: 1,
      explanation: `Daily low-dose tadalafil improves both LUTS and erectile function and is licensed for both; nitrate use must be excluded because the combination causes severe hypotension. Finasteride and dutasteride shrink the gland but can worsen erectile function and libido. Doxazosin improves voiding symptoms but not erections and adds postural hypotension. Mirabegron treats storage symptoms and has no effect on erectile function.`,
    },
    {
      id: 'q21',
      question: `A 55-year-old man with LUTS for two years was found to have a PSA of 9.0 ng/mL, measured in the emergency room two days after he was catheterised for acute retention with a urinary tract infection. DRE shows a smooth, benign-feeling 60 g gland. What is the most appropriate action regarding the PSA?`,
      options: [
        `Arrange immediate prostate biopsy`,
        `Start androgen deprivation therapy`,
        `Accept the value as due to BPH and never repeat it`,
        `Treat the infection and repeat PSA after several weeks, once the catheter and infection have settled`,
        `Start finasteride and repeat PSA in a week`,
      ],
      correctAnswer: 3,
      explanation: `PSA is spuriously raised by retention, catheterisation and infection, so a value measured in this setting cannot be interpreted. The infection should be treated and PSA repeated after several weeks; if it remains raised, MRI and biopsy follow. Immediate biopsy risks an unnecessary procedure and sepsis in an infected patient. Androgen deprivation without a diagnosis is wrong. Ignoring a possibly significant value is unsafe in a Nigerian man. Finasteride would lower PSA and obscure interpretation.`,
    },
    {
      id: 'q22',
      question: `Which statement about the zonal anatomy of the prostate is correct and clinically important after an enucleation for BPH?`,
      options: [
        `BPH arises in the peripheral zone, so enucleation removes the tissue at risk of cancer`,
        `BPH arises in the transition zone, and the peripheral zone left behind can still develop cancer`,
        `BPH arises in the central zone, so the ejaculatory ducts are always removed`,
        `BPH arises in the anterior fibromuscular stroma, which forms the surgical capsule`,
        `BPH arises in the peripheral zone, and the transition zone forms the surgical capsule`,
      ],
      correctAnswer: 1,
      explanation: `BPH arises in the transition zone and periurethral glands; as it grows, it compresses the peripheral zone into the surgical capsule, which is left behind at enucleation. Because most cancers arise in the peripheral zone, a man can still develop prostate cancer after prostatectomy for BPH, and new symptoms or a rising PSA must be investigated. The peripheral zone is the commonest site of cancer, not BPH. The central zone and anterior stroma are not the origin of BPH.`,
    },
    {
      id: 'q23',
      question: `A 77-year-old man with severe chronic obstructive pulmonary disease, recent myocardial infarction and dementia has had two failed trials without catheter. He is not fit for anaesthesia. His family can care for him at home. What is the most appropriate long-term management?`,
      options: [
        `Monopolar TURP under spinal anaesthesia`,
        `Open simple prostatectomy`,
        `A further trial without catheter on doubled tamsulosin`,
        `Repeated urethral catheter changes every 3 days`,
        `A long-term catheter, preferably suprapubic, with regular changes and catheter care`,
      ],
      correctAnswer: 4,
      explanation: `In a man unfit for surgery with refractory retention, long-term catheter drainage is an acceptable definitive option; a suprapubic catheter is usually preferred for comfort, hygiene and avoidance of urethral damage, with regular changes and family education. Intermittent self-catheterisation is unrealistic with dementia. TURP and open prostatectomy carry unacceptable risk in this man. A further TWOC is unlikely to succeed after two failures. Changing a catheter every few days is unnecessary and traumatic.`,
    },
    {
      id: 'q24',
      question: `A 62-year-old man asks about a herbal preparation containing saw palmetto that his friends recommend for his moderate LUTS. Which answer best reflects the evidence?`,
      options: [
        `In a well-conducted randomised trial, saw palmetto was no better than placebo for symptoms or flow`,
        `Saw palmetto reduces the risk of acute retention by half, like finasteride`,
        `Saw palmetto is more effective than tamsulosin for voiding symptoms`,
        `Saw palmetto shrinks the prostate within four weeks`,
        `Saw palmetto is recommended as first-line therapy in all major guidelines`,
      ],
      correctAnswer: 0,
      explanation: `In the STEP trial (Bent and colleagues, 2006), saw palmetto did not improve symptoms or flow compared with placebo over a year, and subsequent reviews have been similar. There is no evidence that it prevents retention, outperforms tamsulosin or rapidly shrinks the gland. Guidelines do not recommend it first-line; some make no recommendation at all. Patients should be advised honestly and asked about herbal products, which vary in content.`,
    },
    {
      id: 'q25',
      question: `A fit 66-year-old man has a 50 mL prostate with a large median lobe (IPP 15 mm) causing refractory retention. He takes no anticoagulants. Your centre offers monopolar and bipolar TURP, prostatic urethral lift and open prostatectomy. Which procedure is most appropriate?`,
      options: [
        `Prostatic urethral lift`,
        `Transurethral incision of the prostate`,
        `Bipolar TURP`,
        `Open transvesical prostatectomy`,
        `Prostatic artery embolisation`,
      ],
      correctAnswer: 2,
      explanation: `A 50 mL gland with a median lobe causing retention is ideal for TURP, and bipolar resection with saline avoids dilutional TUR syndrome. Prostatic urethral lift and TUIP are contraindicated or ineffective with a significant median lobe, and TUIP is for glands under 30 mL. Open prostatectomy is unnecessarily invasive for a 50 mL gland. Prostatic artery embolisation is not offered at this centre and is less effective than TURP for relieving retention.`,
    },
  ],
};

export default article;
