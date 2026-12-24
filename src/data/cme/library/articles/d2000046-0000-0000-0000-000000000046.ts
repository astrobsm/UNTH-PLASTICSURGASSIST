import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Benign Prostatic Hyperplasia: Evaluation and Treatment of the Enlarged Prostate',

  overview: `A 68-year-old retired teacher is brought to the emergency room at night, restless and in pain, unable to pass urine for twelve hours. His bladder is palpable to the umbilicus. On questioning, he admits that for three years he has been getting up four or five times every night, that his stream has become thin and slow, and that he has been told by friends that this is simply "what happens to old men". This story, repeated in every surgical emergency room in Nigeria, is the commonest way in which benign prostatic hyperplasia (BPH) presents to the junior doctor.

**Benign prostatic hyperplasia** is, strictly, a histological diagnosis: a non-malignant proliferation of stromal and epithelial cells, arising in the transition zone and periurethral glands of the prostate, that increases the number of cells rather than their size. Clinically, what matters is not the histology but its consequences: enlargement of the gland (benign prostatic enlargement), obstruction of the bladder outlet (benign prostatic obstruction), the lower urinary tract symptoms that bring men to the doctor, and the complications of long-standing obstruction, which include acute and chronic urinary retention, urinary tract infection, bladder stones, haematuria and obstructive renal failure.

BPH is a disease of ageing men and of the androgen that ageing men continue to make. It is almost universal in histological terms by the ninth decade, yet only a proportion of men with histological BPH have an enlarged gland, only a proportion of those are obstructed, and only a proportion of those are bothered enough to seek treatment. The three circles of histology, enlargement and symptoms overlap but are not identical. This is the single most important idea in the subject, because it explains why a man with a very large gland may have few symptoms, why a man with a small gland may be in retention, and why treatment is driven by symptoms, bother and complications rather than by prostate size alone.

The management of BPH has changed more in the last four decades than almost any other area of surgery. Open prostatectomy, once the standard operation, was largely replaced in high-income countries by transurethral resection of the prostate (TURP), and medical therapy with alpha-blockers and 5-alpha-reductase inhibitors now treats most men before surgery is considered. Laser enucleation, vaporisation, prostatic urethral lift, water-vapour therapy and prostatic artery embolisation have been added. In Nigeria and much of West Africa, however, many men still present late, with very large glands, long-standing catheters, infection and renal impairment, and open prostatectomy remains a common, safe and effective operation in experienced hands. The junior doctor must therefore understand both the modern guideline pathway and the realities of practice in a resource-limited setting.

This lecture covers terminology, epidemiology and natural history, surgical anatomy, pathophysiology, clinical assessment, investigation and its interpretation, the differential diagnosis, medical treatment, the management of urinary retention, surgical options and their complications, special groups and prognosis. Prostate cancer, urethral stricture and the neurogenic bladder are covered in their own library articles and are discussed here only where they must be distinguished from BPH.`,

  learningObjectives: [
    'Define BPH, benign prostatic enlargement, benign prostatic obstruction, bladder outlet obstruction and LUTS, and explain why these terms are not interchangeable.',
    'Describe the zonal anatomy of the prostate, its blood supply and relations, and relate the transition zone origin of BPH to its clinical behaviour and to the anatomy of prostatectomy.',
    'Explain the hormonal and cellular pathogenesis of BPH, the static and dynamic components of obstruction, and the response of the bladder and upper tracts to chronic obstruction.',
    'Take a focused history using the IPSS and a frequency–volume chart, perform an appropriate examination including a digital rectal examination, and distinguish benign from malignant findings.',
    'Select and interpret the investigations used in BPH, including urinalysis, serum creatinine, PSA, ultrasound with post-void residual, uroflowmetry and pressure–flow studies.',
    'Construct a stepwise management plan from watchful waiting through medical therapy to surgery, stating the indications, doses, benefits and adverse effects of alpha-blockers, 5-alpha-reductase inhibitors and combination therapy.',
    'Manage acute and chronic urinary retention safely, including catheterisation, suprapubic cystostomy, post-obstructive diuresis and trial without catheter.',
    'Compare the surgical options for BPH (TURP, TUIP, open prostatectomy, enucleation and minimally invasive techniques) and recognise and manage their complications, including TUR syndrome.',
  ],

  sections: [
    {
      title: 'Definitions and Terminology',
      content: `Confusion in terminology leads to confusion in management. Many patients, and many doctors, use "prostate" to mean any urinary symptom in an older man. The modern vocabulary separates the histology, the gland size, the obstruction and the symptoms, because each can exist without the others.`,
      subsections: [
        {
          title: 'The core terms',
          content: `| Term | Abbreviation | Meaning |
|---|---|---|
| Benign prostatic hyperplasia | BPH | Histological diagnosis: increased number of stromal and epithelial cells in the transition zone and periurethral glands |
| Benign prostatic enlargement | BPE | An increase in prostate size due to BPH (often taken as volume above about 25–30 mL) |
| Benign prostatic obstruction | BPO | Bladder outlet obstruction proven or presumed to be caused by BPE |
| Bladder outlet obstruction | BOO | Any obstruction to flow at the bladder neck or urethra, demonstrated by high pressure and low flow on pressure–flow study |
| Lower urinary tract symptoms | LUTS | Storage, voiding and post-micturition symptoms, of any cause |
| Detrusor underactivity | DUA | A contraction of reduced strength or duration, causing prolonged or incomplete emptying |
| Chronic urinary retention | CUR | A non-painful bladder that remains palpable or percussable after voiding, usually with a large residual |

The phrase "LUTS suggestive of BPO" is used in guidelines (for example the European Association of Urology) to remind us that LUTS in men are multifactorial. The bladder, the kidneys (nocturnal polyuria), the nervous system and the urethra all contribute, and the prostate is only one possible cause.`,
        },
        {
          title: 'Why the distinction matters',
          content: `- A man with a 100 mL gland may have a wide, unobstructed urethra and few symptoms; surgery will not improve him.
- A man with a 25 mL gland and a high bladder neck may be severely obstructed; size is not the indication.
- A man whose main complaint is nocturia may have nocturnal polyuria from heart failure, uncontrolled diabetes or evening fluid habits; an alpha-blocker or a TURP will not cure it.
- A man in chronic retention with a weak detrusor may fail to void after a technically perfect prostatectomy.

The examiner who asks "what is BPH?" expects the histological definition first, followed by the clinical consequences.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Natural History',
      content: `BPH is the commonest benign tumour in men and one of the commonest conditions managed by general surgeons and urologists. Its prevalence rises steeply with age.`,
      subsections: [
        {
          title: 'Prevalence',
          content: `The classic autopsy series of Berry, Coffey, Walsh and Ewing (1984) found histological BPH to be rare before the age of 40 years, present in about half of men in their sixties and in nearly 90% of men in their ninth decade. Clinical BPH, defined by enlargement plus symptoms, is less common than histological BPH at every age. Population studies show that moderate to severe LUTS affect a substantial minority of men over 50 years and become more common with each decade.

Risk factors that have been associated with clinical BPH include:
- **Age:** the dominant and unmodifiable factor.
- **Functioning testes:** men castrated before puberty do not develop BPH; androgens are permissive.
- **Family history:** early-onset, large-volume BPH clusters in families.
- **Metabolic syndrome:** obesity, diabetes, hypertension and dyslipidaemia are associated with larger glands and more LUTS.
- **Physical inactivity:** regular exercise is associated with fewer symptoms.

Ethnic differences in symptom prevalence and gland volume have been described, but findings are inconsistent and largely from American cohorts; they should not be quoted as fact for African men.`,
        },
        {
          title: 'The Nigerian and West African picture',
          content: `Hospital-based series from Nigerian teaching hospitals consistently report BPH as the commonest cause of bladder outlet obstruction in older men, and prostatectomy as one of the commonest urological operations. Several features of local practice are widely recognised, even where precise population figures are not available:

- **Late presentation**, often in acute retention or with a catheter already in place for weeks or months.
- **Large glands**, frequently well above 80 mL at operation.
- **Complications at presentation:** infected urine, bladder stones, haematuria, hydronephrosis and raised creatinine.
- **Prior self-treatment** with herbal remedies or unprescribed antibiotics.
- **Coexistent prostate cancer**, which is common in Nigerian men and frequently presents late; every man with LUTS needs this considered.
- **Cost and access:** out-of-pocket payment, limited endourological equipment outside tertiary centres and long distances to care.

These realities explain why open prostatectomy remains a major operation in many Nigerian centres, while TURP and laser techniques are expanding in tertiary hospitals.`,
        },
        {
          title: 'Natural history and progression',
          content: `BPH is a progressive disease in many, but not all, men. Untreated, symptoms tend to worsen slowly, the gland tends to grow, and the risk of acute urinary retention (AUR) and of needing surgery rises. The placebo arms of large trials such as MTOPS (Medical Therapy of Prostatic Symptoms) and PLESS (Proscar Long-term Efficacy and Safety Study) showed that a minority of men progress over four to five years, while many remain stable or improve.

The risk of progression is greater with:
- Older age.
- Larger prostate volume (above about 30–40 mL).
- Higher serum PSA (above about 1.4–1.6 ng/mL, a surrogate for volume).
- Lower maximum flow rate (Qmax).
- Higher post-void residual.
- Worse baseline symptom score.

These predictors are important: they identify the men who benefit most from a 5-alpha-reductase inhibitor, which reduces long-term risk of retention and surgery, and they are what an examiner wants when asking "which patients progress?"`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Prostate',
      content: `The prostate is a fibromuscular and glandular organ about the size of a walnut in a young adult (roughly 20 mL), lying below the bladder neck, surrounding the proximal (prostatic) urethra, behind the pubic symphysis and in front of the rectum. Its base abuts the bladder neck and its apex rests on the urogenital diaphragm and the external urethral sphincter.`,
      subsections: [
        {
          title: 'McNeal zonal anatomy',
          content: `The older lobar description (two lateral lobes, a median lobe, anterior and posterior lobes) is still used at cystoscopy and at operation, but the zonal anatomy of McNeal explains disease better.

| Zone | Proportion of normal glandular tissue | Disease association |
|---|---|---|
| Peripheral zone | About 70% | Most prostate cancers (about 70%); palpable on DRE |
| Central zone | About 25% | Surrounds the ejaculatory ducts; few cancers |
| Transition zone | About 5% | Origin of BPH; about 20% of cancers |
| Anterior fibromuscular stroma | Non-glandular | Rarely involved |
| Periurethral glands | Small | Contribute to "median lobe" growth into the bladder |

Because BPH arises centrally in the transition zone and periurethral tissue, it compresses the prostatic urethra from both sides and can push up into the bladder as a median (middle) lobe. It also compresses the peripheral zone outward into a thin rim, the **surgical capsule**. This is the plane developed at open prostatectomy and at enucleation: the surgeon removes the hyperplastic adenoma and leaves the compressed peripheral zone behind. This is why prostate cancer can still develop after a prostatectomy for BPH, and why the patient must be told so.`,
        },
        {
          title: 'Capsule, fascia and relations',
          content: `- **True capsule:** a thin fibromuscular layer around the gland.
- **False capsule:** the visceral layer of the pelvic fascia, containing the prostatic venous plexus (Santorini's plexus anteriorly).
- **Surgical capsule:** the compressed peripheral zone around an adenoma; the plane of enucleation.
- **Denonvilliers' fascia:** separates the prostate and seminal vesicles from the rectum; the reason rectal cancer seldom invades the prostate early and the plane used in radical prostatectomy.
- **Anteriorly:** the retropubic space (of Retzius) and the dorsal venous complex.
- **Inferolaterally:** levator ani.
- **Posterolaterally:** the neurovascular bundles carrying the cavernous nerves for erection.`,
        },
        {
          title: 'Blood supply and venous drainage',
          content: `The arterial supply comes mainly from the **inferior vesical artery** (a branch of the anterior division of the internal iliac), which gives the prostatic arteries. These divide into urethral branches, which enter at the bladder neck posterolaterally (classically described at about the 4–5 and 7–8 o'clock positions) and supply the adenoma, and capsular branches. The urethral branches are the vessels the surgeon controls with haemostatic sutures at the bladder neck after open prostatectomy, and they are the vessels targeted in prostatic artery embolisation. Additional supply may come from the middle rectal and internal pudendal arteries.

Venous drainage is to the prostatic venous plexus, which communicates with the internal iliac veins and with the vertebral venous plexus (Batson's plexus), explaining the spread of prostate cancer to the lumbar spine. Venous bleeding from the prostatic fossa or capsule is the main cause of haemorrhage after prostatectomy.`,
        },
        {
          title: 'Sphincters and continence',
          content: `Two sphincter mechanisms maintain continence in men:

- **The internal (bladder neck) sphincter:** smooth muscle rich in alpha-1 adrenoceptors, which also prevents retrograde ejaculation. It is resected or disrupted at almost every prostatectomy.
- **The external (rhabdosphincter, distal) sphincter:** striated muscle at and below the prostatic apex, under voluntary control via the pudendal nerve (S2–S4). Continence after prostatectomy depends on it.

The **verumontanum**, a mound on the posterior wall of the prostatic urethra where the ejaculatory ducts open, marks the distal limit of a safe TURP. Resection beyond it risks injury to the external sphincter and permanent incontinence.`,
        },
      ],
    },
    {
      title: 'Aetiology and Pathophysiology',
      content: `Two conditions are necessary for BPH: ageing and functioning testes. Neither alone explains the disease, and the exact trigger for the reawakening of growth in the transition zone in later life remains incompletely understood.`,
      subsections: [
        {
          title: 'The androgen axis',
          content: `Testosterone from the Leydig cells enters prostatic stromal cells and is converted by **5-alpha-reductase** to **dihydrotestosterone (DHT)**, which binds the androgen receptor with much greater affinity than testosterone. DHT stimulates growth factors that act on both stroma and epithelium.

- **Type 2 5-alpha-reductase** predominates in the prostate stroma; it is inhibited by finasteride.
- **Type 1 5-alpha-reductase** is found in skin and liver and also in the prostate; dutasteride inhibits both types.

Men with congenital deficiency of type 2 5-alpha-reductase have small, underdeveloped prostates and do not develop BPH, which is the clinical observation on which 5-alpha-reductase inhibitor therapy was built. Serum testosterone falls with age, yet prostatic DHT levels and androgen receptor activity are maintained, and the ratio of oestrogen to testosterone rises; oestrogens may sensitise the gland to androgen action.`,
        },
        {
          title: 'Cellular mechanisms',
          content: `- **Stromal–epithelial interaction:** the stroma, under DHT stimulation, releases growth factors (for example fibroblast growth factors and transforming growth factor beta) that drive epithelial proliferation. BPH has been described as a reawakening of embryonic inductive capacity of the stroma.
- **Imbalance of proliferation and apoptosis:** cell numbers rise because death slows as much as because division increases.
- **Chronic inflammation:** inflammatory infiltrates are common in BPH specimens and are associated with larger glands and more symptoms.
- **Histology:** nodules of fibromuscular stroma and glands, typically in the transition zone; the stroma-to-epithelium ratio in BPH is higher than in normal prostate, which is why smooth muscle tone matters so much.`,
        },
        {
          title: 'Static and dynamic obstruction',
          content: `Outflow obstruction in BPH has two components, and each is the target of a different drug class:

| Component | Mechanism | Treated by |
|---|---|---|
| Static (mechanical) | Bulk of the enlarged adenoma narrowing the prostatic urethra | 5-alpha-reductase inhibitors (shrink the gland), surgery |
| Dynamic (functional) | Tone of the smooth muscle in prostatic stroma, capsule and bladder neck, mediated by alpha-1A adrenoceptors | Alpha-1 adrenoceptor antagonists |

Smooth muscle makes up a large part of hyperplastic tissue, so relaxing it produces a rapid improvement in flow and symptoms within days, whereas shrinking the gland by hormonal means takes months.`,
        },
        {
          title: 'Response of the bladder and kidneys',
          content: `The bladder responds to outlet obstruction in stages:

1. Compensation: the detrusor hypertrophies to generate higher voiding pressures. Flow is maintained but symptoms of instability begin.
2. Trabeculation: hypertrophied muscle bundles form ridges, with sacculation between them, visible at cystoscopy.
3. Diverticula: mucosa herniates between muscle bundles to form pulsion (false) diverticula, which do not empty, harbour infection and stones, and occasionally tumours.
4. Detrusor overactivity: involuntary contractions cause urgency, frequency and urge incontinence; these may persist after the obstruction is relieved.
5. Decompensation: the detrusor fails, residual urine rises and chronic retention develops, sometimes with overflow incontinence.

When bladder pressures stay high during filling (**high-pressure chronic retention**), the ureters cannot drain against the pressure, causing bilateral hydroureteronephrosis and **obstructive uropathy**. This is the form of BPH that kills kidneys silently: the patient may present with nocturnal enuresis, a painless distended bladder, anaemia, hypertension and uraemia. Low-pressure chronic retention, by contrast, has a large, compliant bladder with normal upper tracts.

Stasis predisposes to **infection** and to **bladder stones** (usually uric acid or struvite), and the congested, friable vessels over the enlarged gland cause **haematuria**.`,
        },
      ],
    },
    {
      title: 'Clinical Features',
      content: `The patient's complaints are best organised into storage, voiding and post-micturition symptoms, as defined by the International Continence Society. The older terms "irritative" and "obstructive" are still used but are less precise, because storage symptoms are not caused only by obstruction.`,
      subsections: [
        {
          title: 'Lower urinary tract symptoms',
          content: `| Storage symptoms | Voiding symptoms | Post-micturition symptoms |
|---|---|---|
| Increased daytime frequency | Hesitancy | Sensation of incomplete emptying |
| Nocturia | Weak or slow stream | Post-micturition dribble |
| Urgency | Intermittency | |
| Urge incontinence | Straining | |
| | Splitting or spraying | |
| | Terminal dribble | |

Storage symptoms are usually the most bothersome and are the least likely to resolve after surgery, because they often reflect detrusor overactivity, ageing or nocturnal polyuria rather than obstruction alone. Voiding symptoms correlate somewhat better with obstruction but still poorly. Neither the severity of symptoms nor the size of the gland reliably predicts the degree of obstruction.`,
        },
        {
          title: 'Presentations of complicated BPH',
          content: `- **Acute urinary retention:** sudden, painful inability to void, with a tender, palpable bladder. Often precipitated by alcohol, cold, constipation, immobility after surgery, anticholinergic or sympathomimetic drugs (antihistamines, decongestants, tricyclics, opioids), or infection.
- **Chronic urinary retention:** painless, palpable bladder after voiding, often with a residual of 300 mL or more; may present with **overflow incontinence**, especially as nocturnal wetting, which is an ominous sign of high-pressure retention.
- **Recurrent urinary tract infection** or urosepsis.
- **Haematuria:** BPH is a cause, but every man with haematuria needs exclusion of bladder cancer, renal tumour and stones before it is attributed to the prostate.
- **Bladder stones:** symptoms of interrupted stream, pain at the tip of the penis at the end of micturition and haematuria.
- **Renal impairment:** anorexia, vomiting, lethargy, anaemia, fluid overload, hypertension.
- **Hernia, haemorrhoids or rectal prolapse** from chronic straining; the man presenting with an inguinal hernia should be asked about LUTS.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment',
      content: `The aims of assessment are to confirm that the symptoms are likely to be due to BPO, to measure their severity and bother, to detect complications, and to identify other conditions, especially prostate cancer, urethral stricture, neurological disease and nocturnal polyuria, that would change management.`,
      subsections: [
        {
          title: 'History',
          content: `Ask about:
- Each storage, voiding and post-micturition symptom, its duration and how much it bothers the patient.
- Episodes of retention, catheterisation and how retention was relieved.
- Haematuria, dysuria, fever, loin pain, passage of stones.
- Bone pain, weight loss and anorexia (metastatic prostate cancer).
- Previous urethritis, urethral instrumentation, catheterisation or pelvic fracture (stricture).
- Neurological disease: stroke, Parkinson's disease, diabetes with neuropathy, spinal surgery or back pain with saddle anaesthesia.
- Fluid intake habits: evening tea, alcohol, large evening fluid intake.
- Conditions causing polyuria or nocturnal polyuria: diabetes mellitus, diabetes insipidus, hypercalcaemia, heart failure, obstructive sleep apnoea, chronic kidney disease.
- Drugs: diuretics (and their timing), anticholinergics, antihistamines, decongestants, tricyclic antidepressants, opioids, calcium-channel blockers.
- Sexual function, because several treatments affect erection and ejaculation.
- Fitness for anaesthesia and surgery: cardiac, respiratory, renal, anticoagulants and antiplatelet agents.`,
        },
        {
          title: 'International Prostate Symptom Score',
          content: `The **International Prostate Symptom Score (IPSS)** is the American Urological Association Symptom Index (Barry et al., 1992) with an added quality-of-life question. Seven questions (incomplete emptying, frequency, intermittency, urgency, weak stream, straining and nocturia) are each scored 0–5, for a total of 0–35. The quality-of-life (bother) question is scored 0–6 and is recorded separately.

| Total IPSS | Severity |
|---|---|
| 0–7 | Mild |
| 8–19 | Moderate |
| 20–35 | Severe |

The IPSS is not diagnostic: women with overactive bladder and men with stricture score highly too. Its value is in grading severity, monitoring the response to treatment and making decisions with the patient. A reduction of about 3 points is generally regarded as a change the patient will notice. In a Nigerian clinic, the questionnaire may need to be administered verbally and in the patient's own language, with care that the meaning is preserved.`,
        },
        {
          title: 'Frequency–volume chart and bladder diary',
          content: `A **frequency–volume chart** records the time and volume of every void over 24 hours, ideally for three days. A bladder diary also records fluid intake, urgency and leakage. It is cheap and essential when nocturia or frequency dominate.

- **Nocturnal polyuria** is diagnosed when more than about one-third of the 24-hour urine output is passed at night in older adults (the threshold differs slightly between guidelines).
- **Global polyuria** is a 24-hour output above about 40 mL/kg.
- **Reduced functional bladder capacity** shows frequent small voids with normal total output.

A man who passes 900 mL overnight in five large voids does not have a prostate problem as his main issue, and a TURP will not stop him getting up.`,
        },
        {
          title: 'Examination',
          content: `- **General:** pallor (anaemia of renal failure or chronic disease), fluid status, oedema, blood pressure, signs of uraemia, cachexia.
- **Abdomen:** a palpable or percussable bladder; renal masses or tenderness; hernias.
- **External genitalia:** meatal stenosis, phimosis, a palpable urethral stricture or periurethral induration, epididymo-orchitis.
- **Neurological:** perineal sensation (S2–S4), anal tone, lower-limb reflexes, signs of Parkinson's disease or previous stroke.
- **Digital rectal examination (DRE):** performed with the bladder empty if possible, because a full bladder pushes the prostate down and exaggerates its size.

| DRE feature | Benign hyperplasia | Carcinoma |
|---|---|---|
| Consistency | Smooth, firm, rubbery | Hard, stony, irregular |
| Surface | Smooth | Nodular |
| Median sulcus | Usually preserved | May be obliterated |
| Symmetry | Usually symmetrical | Often asymmetrical |
| Mobility of rectal mucosa | Mucosa moves freely | Mucosa may be fixed |
| Extension | Confined to gland | May extend to seminal vesicles or pelvic side wall |

DRE underestimates prostate volume, particularly in large glands, and cannot feel a median lobe protruding into the bladder. An acutely tender, boggy prostate with fever suggests acute prostatitis or prostatic abscess; vigorous massage should be avoided.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations should be chosen to answer specific questions. The basic set for every man with LUTS is a urinalysis, a symptom score and examination; most guidelines add a PSA (after counselling), serum creatinine where renal impairment is suspected or surgery is planned, and an ultrasound measurement of post-void residual.`,
      subsections: [
        {
          title: 'Urine and blood tests',
          content: `- **Urinalysis (dipstick) and microscopy:** haematuria, pyuria, nitrites, glycosuria. Infection must be treated before invasive tests or surgery. Haematuria needs investigation in its own right.
- **Urine culture and sensitivity:** in catheterised men, in men with symptoms of infection and before surgery; a long-term catheter will always be colonised, so treat only if the patient is symptomatic or before instrumentation.
- **Serum electrolytes, urea and creatinine:** for chronic retention, hydronephrosis, recurrent infection and before surgery. Hyperkalaemia and metabolic acidosis may accompany obstructive uropathy.
- **Full blood count:** anaemia of chronic kidney disease, infection.
- **Blood glucose:** diabetes is common and causes both polyuria and detrusor dysfunction.`,
        },
        {
          title: 'Prostate-specific antigen',
          content: `PSA is a serine protease made by prostatic epithelium. It is prostate-specific, not cancer-specific. In the context of BPH it has two roles: to raise the suspicion of cancer, and to act as a surrogate for prostate volume and risk of progression.

PSA is raised by:
- Prostate cancer.
- BPH (roughly in proportion to gland volume).
- Acute urinary retention and catheterisation.
- Urinary tract infection and prostatitis.
- Instrumentation, biopsy, cystoscopy and, to a small extent, DRE and recent ejaculation.

PSA is lowered by:
- 5-alpha-reductase inhibitors (finasteride and dutasteride), which reduce PSA by about 50% after 6–12 months of treatment. The measured value should be doubled for interpretation, and any rise from the on-treatment nadir should prompt evaluation.

PSA should be measured only after counselling the patient about what an abnormal result will mean (possible biopsy, possible diagnosis of a cancer that may not need treatment). Where a man in retention or with infection has a raised PSA, the value should be repeated after the acute episode has settled, typically after some weeks, before it is acted on. Age-specific reference ranges and PSA density (PSA divided by prostate volume) help interpretation; a high PSA density raises suspicion of cancer. Where available, multiparametric MRI before biopsy is now standard in many guidelines, but in many Nigerian centres decisions still rest on DRE, PSA and transrectal ultrasound-guided biopsy.`,
        },
        {
          title: 'Ultrasound and post-void residual',
          content: `Transabdominal ultrasound is widely available in Nigeria and gives a great deal of information at low cost:

- **Post-void residual (PVR):** measured immediately after a normal void. A small residual is normal; a persistently raised residual (guidelines vary, but values above 100–200 mL are commonly regarded as significant) suggests obstruction or detrusor underactivity. PVR varies between measurements, so a single high value should be repeated.
- **Prostate volume:** estimated by the ellipsoid formula (length × width × height × 0.52). Transrectal ultrasound is more accurate. Volume guides the choice of drug (5-alpha-reductase inhibitors need a gland above about 30–40 mL) and of operation.
- **Intravesical prostatic protrusion (IPP):** a median lobe projecting into the bladder; a large protrusion predicts obstruction and failure of trial without catheter.
- **Bladder wall thickness, diverticula and stones.**
- **Upper tracts:** hydronephrosis, renal size and cortical thickness; essential in chronic retention or raised creatinine.

A man with a palpable bladder, bilateral hydronephrosis and a raised creatinine has high-pressure chronic retention until proven otherwise.`,
        },
        {
          title: 'Uroflowmetry',
          content: `The patient voids into a flowmeter in private, with a comfortably full bladder. The two key readings are the **maximum flow rate (Qmax)** and the **voided volume**.

| Qmax (with voided volume above 150 mL) | Interpretation |
|---|---|
| Above 15 mL/s | Obstruction less likely (but not excluded) |
| 10–15 mL/s | Equivocal |
| Below 10 mL/s | Obstruction likely (most such men, often quoted as about 90%, are obstructed on pressure–flow study) |

A low flow does not distinguish obstruction from a weak detrusor, and a normal flow can occur in an obstructed man with a high-pressure detrusor. The curve shape is informative: a flattened, prolonged "plateau" curve suggests a stricture, and an interrupted curve suggests straining.`,
        },
        {
          title: 'Pressure–flow urodynamics and cystoscopy',
          content: `**Pressure–flow studies** measure detrusor pressure and flow simultaneously and are the only way to prove BOO and assess detrusor contractility. They are not needed routinely but are recommended before invasive treatment in selected men:
- Younger men (under about 50 years) or very old men (over about 80 years).
- Suspected neurogenic bladder dysfunction.
- Large residual (over about 300 mL) without a clear obstruction.
- Qmax above 10 mL/s with bothersome symptoms.
- Previous unsuccessful prostate surgery.
- Storage symptoms dominating.

**Urethrocystoscopy** is indicated for haematuria, suspected stricture or bladder tumour, and before surgery to assess the length of the prostatic urethra, the median lobe and the bladder. A **retrograde urethrogram** demonstrates a stricture. **Intravenous urography** has largely been replaced by ultrasound and CT. **Biopsy** of the prostate is indicated when DRE or PSA suggests cancer; incidental cancer is found in a proportion of prostatectomy specimens removed for presumed BPH, so every specimen must be sent for histology.`,
        },
      ],
    },
    {
      title: 'Differential Diagnosis',
      content: `LUTS in an older man are not synonymous with BPH. The following conditions mimic it or coexist with it.

| Condition | Clues |
|---|---|
| Prostate cancer | Hard, nodular gland on DRE; raised PSA; bone pain, weight loss; may coexist with BPH |
| Urethral stricture | History of urethritis, catheterisation or pelvic trauma; younger patient; flat, prolonged flow curve; failed or difficult catheterisation |
| Bladder neck dysfunction or stenosis | Younger men; small gland; previous prostate surgery |
| Neurogenic bladder | Diabetes, stroke, Parkinson's disease, spinal disease; abnormal perineal sensation or anal tone |
| Detrusor underactivity | Large residual, weak flow, low detrusor pressure on urodynamics |
| Overactive bladder | Urgency and frequency dominate; normal flow and residual |
| Nocturnal or global polyuria | Large-volume voids on a frequency–volume chart; diabetes, heart failure, sleep apnoea, diuretics |
| Bladder carcinoma or carcinoma in situ | Painless haematuria, dysuria, smoking or schistosomiasis history |
| Bladder stone | Interrupted stream, terminal pain referred to the penile tip, haematuria |
| Urinary tract infection or prostatitis | Dysuria, fever, pyuria, tender prostate |
| Urogenital schistosomiasis | Endemic area exposure, terminal haematuria, calcified bladder on radiograph |
| Meatal stenosis and phimosis | Visible on examination |

In Nigerian practice, urethral stricture (post-infective and post-traumatic) and prostate cancer are the two differentials most often missed when a man is labelled "BPH" on age alone.`,
    },
    {
      title: 'Principles of Management and Conservative Care',
      content: `Treatment is chosen according to the severity of symptoms, their bother to the patient, the presence of complications, prostate size, the patient's priorities (including sexual function) and his fitness. The modern approach is a stepwise, shared decision.`,
      subsections: [
        {
          title: 'A stepwise management algorithm',
          content: `1. Assess: history, IPSS with bother score, frequency–volume chart if storage symptoms or nocturia dominate, examination with DRE, urinalysis, PSA after counselling, creatinine and ultrasound with PVR where indicated.
2. Look for absolute indications for surgery (refractory retention, recurrent infection, bladder stones, recurrent haematuria from the prostate, renal impairment due to BPO, large symptomatic diverticula). If present, proceed to surgical planning.
3. Mild or not bothersome symptoms: watchful waiting with lifestyle advice and annual review.
4. Moderate to severe, bothersome symptoms: alpha-blocker as first-line drug.
5. Prostate larger than about 40 mL, or PSA above about 1.5 ng/mL, with risk of progression: add a 5-alpha-reductase inhibitor (combination therapy), or use it alone if the patient prefers.
6. Persistent storage symptoms with a low residual: add an antimuscarinic or beta-3 agonist.
7. Nocturnal polyuria: treat the cause; consider desmopressin with sodium monitoring.
8. Coexistent erectile dysfunction: tadalafil is an option.
9. Failure of, intolerance of or preference against medical therapy: surgery or a minimally invasive procedure selected by gland size, comorbidity and the patient's wishes.`,
        },
        {
          title: 'Watchful waiting and lifestyle advice',
          content: `Men with mild symptoms, or moderate symptoms that do not bother them, can be safely observed, because many will not progress. Watchful waiting is an active process, not neglect. It includes:

- **Education and reassurance** that the condition is not cancer (once that has been reasonably excluded) and that most men do not develop retention.
- **Fluid advice:** reduce fluid intake in the evening and before travel, but maintain an adequate total intake (roughly 1.5–2 litres per day in temperate conditions, more in a hot climate).
- **Avoid bladder irritants:** caffeine (tea, coffee, cola) and alcohol, which also cause diuresis.
- **Double voiding** and urethral milking to reduce dribble.
- **Bladder retraining:** gradually lengthening the interval between voids to improve capacity.
- **Review of medications:** time diuretics for the morning, stop decongestants and antihistamines.
- **Treatment of constipation.**
- **Annual review** of symptoms and, where indicated, residual and creatinine.

Randomised data show that structured self-management of this kind improves symptom scores, and it should accompany every drug prescription.`,
        },
      ],
    },
    {
      title: 'Medical Therapy',
      content: `Drug treatment is the mainstay for uncomplicated, bothersome LUTS due to BPO. The two principal classes, alpha-blockers and 5-alpha-reductase inhibitors, act on the dynamic and static components respectively.`,
      subsections: [
        {
          title: 'Alpha-1 adrenoceptor antagonists',
          content: `Alpha-blockers relax the smooth muscle of the prostate and bladder neck. They are first-line for most men with moderate to severe LUTS because they work quickly (within days to a few weeks), work regardless of gland size and are relatively inexpensive. They typically reduce the IPSS by several points and increase Qmax modestly, but they do not shrink the prostate and do not reduce the long-term risk of AUR or surgery when used alone.

| Drug | Usual adult dose (oral) | Notes |
|---|---|---|
| Tamsulosin | 0.4 mg once daily | Alpha-1A selective; no titration; ejaculatory dysfunction more common |
| Alfuzosin | 10 mg once daily (prolonged release), after a meal | Functionally uroselective; little ejaculatory effect |
| Silodosin | 8 mg once daily | Highly alpha-1A selective; high rate of anejaculation |
| Doxazosin | 1 mg at night, titrated to 2–8 mg; or 4–8 mg modified release | Non-selective; also treats hypertension; postural hypotension |
| Terazosin | 1 mg at night, titrated to 5–10 mg | Non-selective; first-dose hypotension; titration needed |

Adverse effects:
- **Postural hypotension, dizziness and falls**, especially with the non-selective agents, in the elderly and with other antihypertensives. Give the first dose at bedtime.
- **Ejaculatory dysfunction** (reduced or absent ejaculate), most common with tamsulosin and silodosin; warn the patient.
- **Nasal congestion, asthenia, headache.**
- **Intraoperative floppy iris syndrome (IFIS)** during cataract surgery, particularly with tamsulosin. Men planning cataract surgery should tell their ophthalmologist; starting an alpha-blocker should ideally wait until after planned eye surgery.

In hypertensive men, a non-selective alpha-blocker should not be relied upon as the sole antihypertensive; evidence from cardiovascular outcome trials favoured other agents.`,
        },
        {
          title: '5-alpha-reductase inhibitors',
          content: `5-alpha-reductase inhibitors (5-ARIs) block conversion of testosterone to DHT, causing apoptosis of prostatic epithelium and shrinking the gland by about 18–28% over 6–12 months. They are effective only in enlarged glands (above about 30–40 mL), and their effect on symptoms is slow, usually taking at least 6 months to appear.

- **Finasteride** 5 mg orally once daily (type 2 inhibitor).
- **Dutasteride** 0.5 mg orally once daily (type 1 and type 2 inhibitor).

Their unique benefit is on **progression**. In PLESS, finasteride reduced the risk of acute urinary retention and of BPH-related surgery by about half over four years compared with placebo in men with enlarged glands. They also reduce prostatic bleeding and are used for recurrent haematuria due to BPH.

Adverse effects:
- Reduced libido, erectile dysfunction and reduced ejaculate volume.
- Gynaecomastia and breast tenderness.
- Halving of serum PSA, which must be accounted for in cancer surveillance.
- In the chemoprevention trials (PCPT with finasteride and REDUCE with dutasteride), the overall incidence of prostate cancer was reduced, but a higher proportion of high-grade tumours was found in the treated groups. Regulators added warnings, and 5-ARIs are not licensed to prevent prostate cancer. The interpretation of this finding remains debated.
- Women who are or may become pregnant should not handle crushed or broken tablets, because DHT inhibition can feminise a male fetus.`,
        },
        {
          title: 'Combination therapy',
          content: `Combination of an alpha-blocker with a 5-ARI is more effective than either alone in men with enlarged glands at risk of progression.

- **MTOPS** (McConnell et al., 2003) randomised over 3,000 men to doxazosin, finasteride, both or placebo. Combination therapy reduced the risk of clinical progression (a composite of symptom deterioration, retention, renal insufficiency, recurrent infection and incontinence) by about two-thirds compared with placebo, more than either drug alone. Finasteride, alone or combined, reduced the risk of AUR and of invasive therapy; doxazosin alone did not.
- **CombAT** (Roehrborn et al., 2010) compared dutasteride plus tamsulosin with each alone in men with glands of 30 mL or more and PSA of 1.5 ng/mL or more, and showed greater symptom improvement and lower risk of AUR or surgery with combination over four years compared with tamsulosin monotherapy.

Combination therapy has more side effects, particularly sexual ones, and costs more. In some men whose symptoms have settled after 6–12 months of combination, the alpha-blocker can be withdrawn while the 5-ARI is continued, but this should be individualised.`,
        },
        {
          title: 'Drugs for storage symptoms and nocturia',
          content: `- **Antimuscarinics** (for example solifenacin 5–10 mg orally once daily, tolterodine 4 mg modified release once daily, oxybutynin) reduce urgency and frequency due to detrusor overactivity. They were traditionally avoided in obstructed men for fear of retention; trials show the risk is low when the PVR is small, so guidelines allow them, usually added to an alpha-blocker, provided the residual is measured first (commonly below about 150 mL) and monitored. They cause dry mouth, constipation and, in the elderly, cognitive impairment; prefer agents with less central penetration and avoid in dementia.
- **Beta-3 agonists** (mirabegron 25–50 mg orally once daily) relax the detrusor during filling without anticholinergic burden. Monitor blood pressure.
- **Desmopressin**, a vasopressin analogue taken at bedtime, reduces nocturnal urine production in nocturnal polyuria. **Hyponatraemia** is the danger, especially in men over 65 years; serum sodium must be checked before starting and early during treatment, and it should be avoided in heart failure and fluid overload.`,
        },
        {
          title: 'Phosphodiesterase-5 inhibitors and phytotherapy',
          content: `- **Tadalafil** 5 mg orally once daily improves LUTS (but not flow rate significantly) and treats coexisting erectile dysfunction. It must not be combined with nitrates and is usually not combined with non-selective alpha-blockers because of hypotension.
- **Phytotherapy** (saw palmetto, Pygeum africanum, pumpkin seed and others) is widely used and widely sold in Nigerian markets. Products vary greatly in composition, and a Cochrane review of saw palmetto found no meaningful benefit over placebo. Guidelines differ: the European guideline mentions some standardised extracts as an option for men who wish to use them, while others do not recommend them. Patients should be asked about such products, and a delay in proper assessment while using them is the real harm.`,
        },
      ],
    },
    {
      title: 'Managing Urinary Retention',
      content: `Retention is the commonest BPH emergency seen by the junior doctor, and the decisions made in the first hours determine much of the outcome.`,
      subsections: [
        {
          title: 'Acute urinary retention',
          content: `1. Confirm the diagnosis: painful inability to void with a palpable, dull, tender bladder; a bladder scan or ultrasound helps where available.
2. Relieve it promptly by urethral catheterisation using strict aseptic technique, generous lidocaine gel instilled and held for a few minutes, and a 14–16 Ch Foley catheter. Do not use force. Inflate the balloon only once urine flows, so that it is not inflated in the urethra.
3. Record the volume drained in the first 10–15 minutes: this distinguishes acute retention (typically below about 800 mL) from acute-on-chronic retention (often well above 1 litre).
4. If urethral catheterisation fails, do not repeatedly force catheters or use an introducer without training. Ask for senior help; a coudé-tip catheter may pass a high bladder neck or median lobe, but a suspected stricture or false passage needs suprapubic catheterisation.
5. Look for and treat the precipitant: constipation, infection, drugs, post-operative pain and immobility.
6. Start an alpha-blocker (alfuzosin and tamsulosin have been studied) and arrange a trial without catheter (TWOC) after 2–3 days.

An alpha-blocker started at catheterisation and continued through the TWOC increases the chance of voiding successfully, as shown in the ALFAUR study with alfuzosin 10 mg once daily. Success is less likely with a large drained volume, older age, a very large gland, a large median lobe and no identifiable precipitant. A man who fails a TWOC usually needs surgery, and recurrent retention is an indication for it.`,
        },
        {
          title: 'Suprapubic catheterisation',
          content: `Suprapubic cystostomy (SPC) is indicated when urethral catheterisation fails or is contraindicated (urethral stricture, suspected urethral injury, false passage), and for long-term drainage in men unfit for surgery. It may be inserted percutaneously by trocar or by open cystostomy.

Safe percutaneous insertion requires:
- A full bladder, confirmed by palpation and ideally ultrasound, to displace bowel upward.
- Insertion in the midline about two fingerbreadths (2–3 cm) above the pubic symphysis, directed perpendicular or slightly toward the pelvis.
- Ultrasound guidance and an open approach where there is lower abdominal surgery, a scarred abdomen or an impalpable bladder, because of the risk of bowel injury.
- Caution in patients on anticoagulants and in suspected bladder cancer.

In many Nigerian hospitals a man arrives with an SPC placed elsewhere months earlier; the tract, the catheter and the urine must be assessed and infection treated before prostatectomy.`,
        },
        {
          title: 'Chronic retention and post-obstructive diuresis',
          content: `Men with **high-pressure chronic retention** and renal impairment need catheterisation and admission. After drainage:

- **Decompression haematuria** from the sudden fall in intravesical pressure is common but usually self-limiting. Gradual, staged decompression by clamping the catheter is no longer recommended, as it does not reduce haematuria or hypotension significantly and prolongs pain.
- **Post-obstructive diuresis** follows relief of bilateral obstruction, as the kidneys excrete retained urea, sodium and water and as the concentrating ability recovers. A urine output above about 200 mL/h for two or more consecutive hours, or above about 3 litres in 24 hours, should prompt close monitoring.
- Monitor hourly urine output, lying and standing blood pressure, daily weight, and serum sodium, potassium, urea and creatinine at least daily.
- Encourage oral intake if the patient can drink; if intravenous fluid is needed, replace a proportion of the output (often around half to three-quarters of the previous hour's output) with saline (0.9% or 0.45%, chosen according to the serum sodium) rather than matching it fully, which perpetuates the diuresis. Practice varies, and the serum sodium and clinical volume status should guide the plan.
- Most diuresis is physiological and settles within 24–48 hours; a pathological diuresis with hypotension and electrolyte imbalance needs high-dependency care.

Prostatectomy is deferred until renal function has stabilised at its new baseline, infection has been treated, anaemia corrected and the patient optimised. A TWOC is not appropriate in high-pressure chronic retention: these men are generally kept catheterised until definitive surgery, because a failed trial risks a further renal insult.`,
        },
      ],
    },
    {
      title: 'Surgical and Interventional Treatment',
      content: `Surgery remains the most effective treatment for BPO, producing the greatest improvement in symptoms and flow. The choice of procedure depends on prostate volume, the presence of a median lobe, coexistent bladder pathology (stones, diverticula), the patient's fitness and anticoagulation, his wish to preserve ejaculation, available equipment and the surgeon's experience.`,
      subsections: [
        {
          title: 'Indications for surgery',
          content: `Absolute or strong indications (complicated BPH):
- Refractory or recurrent acute urinary retention (failed TWOC).
- Chronic retention with renal impairment (obstructive uropathy) or hydronephrosis.
- Recurrent urinary tract infection due to BPO.
- Bladder stones secondary to BPO.
- Recurrent or persistent haematuria from the prostate not controlled by 5-ARI therapy.
- Large or symptomatic bladder diverticula due to BPO.
- Overflow incontinence from chronic retention.

Relative indications:
- Moderate to severe bothersome LUTS that have not responded to, or relapse on, medical therapy.
- Patient preference for definitive treatment, including inability to afford long-term medication, which is a genuine consideration in Nigerian practice where drug costs fall on the patient.

Before surgery: treat infection (send urine culture and give targeted antibiotics), correct anaemia and electrolytes, optimise cardiac and respiratory disease, stop or bridge anticoagulants and antiplatelet agents as agreed with the physician, group and save or cross-match blood, and counsel and consent the patient including the effects on ejaculation and the small risks of incontinence and erectile dysfunction.`,
        },
        {
          title: 'Transurethral resection of the prostate',
          content: `**TURP** has been the reference standard for glands of about 30–80 mL. Under spinal or general anaesthesia, a resectoscope is passed, and the adenoma is resected in chips with a diathermy loop from the bladder neck to the verumontanum, preserving the external sphincter. Chips are evacuated and sent for histology. A three-way catheter is placed for continuous bladder irrigation.

- **Monopolar TURP** requires a non-conducting, non-haemolytic irrigant, usually **1.5% glycine**, which can be absorbed through opened venous sinuses and cause TUR syndrome.
- **Bipolar TURP** uses saline as irrigant, practically eliminating TUR syndrome and allowing longer resections; its efficacy is similar to monopolar TURP.

Steps that reduce complications: limit resection time (traditionally to about 60 minutes for monopolar TURP), keep irrigation pressure low by keeping the fluid bag at a modest height above the patient, avoid perforating the capsule, identify and preserve the verumontanum, and achieve careful haemostasis before finishing. TURP improves IPSS and Qmax substantially and durably, with a reoperation rate of roughly 1–2% per year in long-term series.`,
        },
        {
          title: 'Transurethral incision of the prostate',
          content: `**TUIP** (bladder neck incision) involves one or two incisions with a Collins knife or laser from the ureteric orifices to the verumontanum, through the bladder neck and prostate to the capsule. It is suitable for small glands (under about 30 mL) without a median lobe, and for primary bladder neck obstruction. It is quicker than TURP, has less bleeding and a much lower rate of retrograde ejaculation, but may need repeating more often. It is a good choice in younger men who wish to preserve ejaculation.`,
        },
        {
          title: 'Open prostatectomy',
          content: `Open simple prostatectomy enucleates the adenoma from within the surgical capsule. It is recommended by guidelines for large glands (above about 80–100 mL) where enucleation lasers are unavailable, and where there is coexisting bladder pathology to treat at the same time (large stones, diverticula). It is widely performed in Nigeria and West Africa.

| Feature | Transvesical (Freyer) | Retropubic (Millin) |
|---|---|---|
| Access | Through the anterior bladder wall | Through the anterior prostatic capsule via the retropubic space |
| Adenoma enucleation | By finger from within the bladder | Under direct vision through the capsulotomy |
| Advantages | Deals with bladder stones, diverticula and a large median lobe; familiar to general surgeons | Excellent view of the prostatic fossa and apex; better haemostasis; bladder not opened |
| Disadvantages | Fossa haemostasis less direct; bladder opened | Less suitable for large median lobe or bladder pathology; dorsal venous complex bleeding |

Key steps (transvesical approach):
1. Lower midline or Pfannenstiel incision; extraperitoneal exposure of the bladder.
2. Cystotomy, inspection of the bladder, removal of stones and identification of the ureteric orifices.
3. Circumferential incision of the mucosa over the adenoma at the bladder neck.
4. Finger enucleation of the adenoma in the plane of the surgical capsule, pinching through the urethra at the apex to avoid tearing the external sphincter.
5. Haemostasis: sutures at the bladder neck at about 5 and 7 o'clock to control the main prostatic arteries, trigonisation or plication of the bladder neck as preferred, and packing or traction with the catheter balloon if needed.
6. A three-way urethral catheter for irrigation, with or without a suprapubic tube; closure of the bladder in layers and a retropubic drain.

Open prostatectomy has excellent and durable results with very low reoperation rates, but greater blood loss, transfusion need, longer catheterisation and hospital stay than endoscopic surgery.`,
        },
        {
          title: 'Endoscopic enucleation and vaporisation',
          content: `- **Holmium laser enucleation of the prostate (HoLEP)** and **thulium laser enucleation** replicate open prostatectomy endoscopically, enucleating the lobes in the capsular plane and morcellating them in the bladder. They suit glands of any size, including those over 80 mL, with less bleeding, shorter catheterisation and stay, and durable results. The learning curve is steep and equipment is costly.
- **Bipolar enucleation** uses the same principle with a bipolar electrode.
- **Photoselective vaporisation of the prostate (PVP)** with a high-power "GreenLight" laser vaporises tissue with good haemostasis; it is useful in men on anticoagulants, but provides no tissue for histology.`,
        },
        {
          title: 'Minimally invasive and ablative options',
          content: `| Procedure | Principle | Suitable for | Key features |
|---|---|---|---|
| Prostatic urethral lift (Urolift) | Implants retract the lateral lobes | Glands under about 70–80 mL, no obstructing median lobe | Preserves ejaculation; smaller symptom benefit than TURP; local anaesthesia possible |
| Water vapour thermal therapy (Rezum) | Convective steam causes cell death | Glands about 30–80 mL, including median lobe | Preserves ejaculation in most; temporary catheter; delayed benefit |
| Aquablation | Image-guided, heat-free waterjet resection | Glands about 30–150 mL | Robotic; bleeding risk; ejaculation often preserved |
| Prostatic artery embolisation (PAE) | Embolisation of prostatic arteries by interventional radiologist | Men unfit for or declining surgery, large glands | Avoids anaesthesia; less effective than TURP; risk of non-target embolisation |
| Temporary implantable nitinol device | Remodels bladder neck and prostatic urethra | Smaller glands | Limited long-term data |

These techniques are mostly unavailable or unaffordable in Nigerian public hospitals at present, but the junior resident should know their principles and where they sit in guidelines, because examiners increasingly ask about them.`,
        },
        {
          title: 'Choosing the operation by gland size',
          content: `| Prostate volume | Commonly recommended options |
|---|---|
| Under 30 mL | TUIP, TURP, prostatic urethral lift |
| 30–80 mL | TURP (monopolar or bipolar), laser vaporisation or enucleation, Rezum, urethral lift if no median lobe |
| Above 80 mL | Endoscopic enucleation (HoLEP or bipolar), open prostatectomy, Aquablation; PAE for the unfit |

These are guideline ranges from the European and American urological associations; they overlap and are not rigid. In practice, the available equipment and the surgeon's skill decide as much as the gland size. A safe open prostatectomy is better than an unsafe, prolonged TURP of a 120 mL gland.`,
        },
      ],
    },
    {
      title: 'Complications of Prostatectomy',
      content: `Complications should be discussed during consent and anticipated in the post-operative plan. They are conveniently grouped as intraoperative, early and late.`,
      subsections: [
        {
          title: 'Intraoperative and early complications',
          content: `| Complication | Features and management |
|---|---|
| Haemorrhage | Primary (during surgery or in the first hours), reactionary (within 24 hours) or secondary (about 10–14 days, usually infective). Increase irrigation, apply catheter traction, correct coagulopathy, transfuse as needed; clot evacuation and return to theatre for diathermy or packing if bleeding persists |
| Clot retention | Blocked catheter, distended painful bladder; bladder washout with a bladder syringe through a large three-way catheter; endoscopic clot evacuation if washout fails |
| TUR syndrome | Hyponatraemia and fluid overload from irrigant absorption; see below |
| Capsular perforation | Extravasation, abdominal distension; stop the procedure promptly, achieve haemostasis, catheter drainage; occasionally open drainage |
| Infection and urosepsis | Fever, rigors, hypotension; blood and urine cultures, broad-spectrum antibiotics per local antibiogram, resuscitation |
| Venous thromboembolism | Prevent with early mobilisation, stockings and pharmacological prophylaxis according to risk and bleeding concerns |
| Epididymo-orchitis | Painful swollen hemiscrotum; antibiotics, scrotal support |
| Failure to void after catheter removal | Usually detrusor failure in long-standing retention or residual adenoma; recatheterise, review, consider urodynamics |`,
        },
        {
          title: 'TUR syndrome',
          content: `TUR syndrome results from absorption of large volumes of hypotonic irrigant (glycine) through opened prostatic venous sinuses or a capsular perforation during monopolar resection. It causes **dilutional hyponatraemia**, **fluid overload** and, from glycine and its metabolite ammonia, direct neurotoxicity.

Risk factors:
- Prolonged resection (beyond about 60 minutes).
- Large gland.
- High irrigation pressure.
- Capsular or sinus perforation.

Features (the patient under spinal anaesthesia gives the earliest warning):
- Restlessness, confusion, nausea and vomiting.
- Hypertension and bradycardia initially, then hypotension.
- Visual disturbance, including transient blindness from glycine.
- Pulmonary oedema, seizures and coma in severe cases, usually with serum sodium below about 120 mmol/L.

Management:
1. Stop the procedure as quickly as safely possible and secure haemostasis.
2. Give oxygen and support airway, breathing and circulation.
3. Measure serum sodium, osmolality and haemoglobin urgently.
4. Restrict fluids and give a loop diuretic (furosemide) if there is fluid overload.
5. For severe symptomatic hyponatraemia (seizures, coma), give hypertonic (3%) saline in a high-dependency or intensive care setting, with frequent sodium checks.
6. Avoid correcting chronic hyponatraemia too fast; acute, symptomatic TUR hyponatraemia can be corrected more quickly, but the rise should still be monitored closely to avoid osmotic demyelination.

Bipolar resection with saline irrigation, enucleation lasers and open prostatectomy practically eliminate TUR syndrome.`,
        },
        {
          title: 'Late complications',
          content: `- **Retrograde ejaculation:** the commonest long-term effect of TURP and open prostatectomy (reported in roughly 65–75% after TURP). It is harmless but reduces fertility; it must be discussed before surgery, especially with younger men.
- **Erectile dysfunction:** reported in a small proportion; the relationship with surgery is debated, and pre-existing dysfunction is common in this age group.
- **Urinary incontinence:** transient urgency incontinence is common early and usually settles. Permanent stress incontinence from sphincter injury is uncommon (around 1% or less after TURP in experienced hands) and is a serious complication; it is managed with pelvic floor exercises, and if severe, a male sling or artificial urinary sphincter.
- **Urethral stricture:** usually at the meatus or bulbar urethra from instrument trauma; managed with dilatation, urethrotomy or urethroplasty.
- **Bladder neck contracture (stenosis):** more common after resection of small glands; managed by bladder neck incision.
- **Persistent storage symptoms:** from detrusor overactivity; treated with antimuscarinics or beta-3 agonists.
- **Regrowth and recurrence:** retreatment rates are low after open prostatectomy and enucleation, higher after vaporisation and minimally invasive techniques.
- **Incidental or later prostate cancer:** the peripheral zone remains and can develop cancer, so PSA surveillance continues where indicated.

Complications particular to open prostatectomy, which the Nigerian trainee will meet:
- **Wound infection and wound dehiscence**, more likely with infected urine, a long-term catheter, anaemia and diabetes.
- **Urinary leak and vesicocutaneous fistula:** urine from the drain site or wound; most close with prolonged, unobstructed urethral catheter drainage.
- **Osteitis pubis:** severe suprapubic pain and difficulty walking weeks after surgery; uncommon, and infection must be excluded.
- **Higher transfusion requirement** than endoscopic surgery; cross-match before the operation.
- **Bladder neck contracture and stricture**, as after TURP.`,
        },
        {
          title: 'Post-operative care routine',
          content: `- Continuous bladder irrigation with normal saline through a three-way catheter, adjusted to keep the effluent light pink (often described as "rosé"); never let the catheter block.
- Strict fluid balance chart that subtracts irrigation volume from the drained volume.
- Daily serum electrolytes after TURP, and sooner if confusion or nausea develops.
- Analgesia and treatment of bladder spasm, which may need a short course of an antimuscarinic.
- Laxatives to avoid straining.
- Catheter removal typically after 1–3 days following TURP, and longer after open prostatectomy (commonly 5–7 days), followed by a voiding trial.
- Advice on discharge: expect some haematuria for weeks; secondary haemorrhage around the second week; avoid heavy lifting and straining; return urgently with retention, heavy bleeding or fever.
- Review the histology report and follow up with symptom score, flow and residual where available.`,
        },
      ],
    },
    {
      title: 'Special Groups, Resource-Limited Practice and Prognosis',
      content: `BPH is a disease of older men, so the patient is often frail, multimorbid and on several medicines. Practice in Nigeria adds late presentation, financial constraints and limited equipment to the clinical picture.`,
      subsections: [
        {
          title: 'The frail and elderly patient',
          content: `- Alpha-blockers increase the risk of falls; start low, give at night and review postural blood pressure.
- Antimuscarinics add anticholinergic burden and can worsen cognition; prefer a beta-3 agonist, or agents with low central penetration, and avoid in dementia.
- Desmopressin causes hyponatraemia more often in men over 65 years and is often best avoided.
- For men unfit for surgery with refractory retention, options include a long-term urethral or suprapubic catheter, clean intermittent self-catheterisation where hands and cognition allow, prostatic stent or PAE where available.
- Assess goals of care: an 85-year-old with dementia and a well-managed suprapubic catheter may be better served by careful catheter care than by surgery.`,
        },
        {
          title: 'Younger men, anticoagulated men and others',
          content: `- **Men under 50 years with LUTS** are unlikely to have BPH as the cause; consider urethral stricture, primary bladder neck obstruction, prostatitis and neurogenic causes, and obtain urodynamic assessment before surgery.
- **Men wishing to preserve ejaculation or fertility:** alfuzosin rather than tamsulosin or silodosin; TUIP, urethral lift or water vapour therapy rather than TURP; full counselling.
- **Men on anticoagulants or dual antiplatelet therapy:** laser vaporisation or enucleation where available; otherwise coordinate with the cardiologist on timing and bridging.
- **Men with neurological disease:** urodynamics before surgery, because detrusor dysfunction may persist and incontinence risk is higher.
- **Diabetic men:** detrusor underactivity and polyuria are common; check glucose and PVR.

Children, women and pregnancy do not apply to BPH; LUTS in boys suggest posterior urethral valves or neurogenic bladder, which are discussed elsewhere.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `- **Make the diagnosis cheaply:** history, IPSS (verbally if needed), DRE, dipstick, creatinine and abdominal ultrasound with PVR answer most questions.
- **Never miss cancer:** PSA and DRE before surgery; send every specimen for histology; counsel men with a hard gland.
- **Choose affordable drugs:** generic tamsulosin, doxazosin and finasteride are widely available; a 5-ARI is worth its cost mainly in larger glands. Discuss long-term costs honestly, since a definitive operation may be cheaper over time.
- **Catheter care:** teach the family and patient catheter hygiene; change silicone or latex catheters at appropriate intervals; avoid treating asymptomatic bacteriuria.
- **Open prostatectomy done well:** good haemostasis, blood cross-matched in advance, antibiotic cover guided by culture, early mobilisation and thromboprophylaxis.
- **Refer appropriately:** men with obstructive uropathy, suspected cancer, stricture or neurogenic bladder should be seen by a urologist.
- **Health education:** encourage men to present early; LUTS are treatable and are not an inevitable part of ageing.`,
        },
        {
          title: 'Prognosis',
          content: `Most men with BPH do not die of it, and the majority with mild to moderate symptoms can be managed with lifestyle measures and medication. Medical therapy improves symptoms and, with 5-ARIs, reduces long-term progression. Surgery produces the largest and most durable improvement, with low reoperation rates after open prostatectomy and enucleation. The prognosis is worst in men who present late with obstructive uropathy, recurrent sepsis or a decompensated bladder: renal function may not fully recover, and a bladder that has failed may not contract again even after the obstruction is removed. Early presentation, appropriate assessment and timely treatment are the keys to a good outcome.`,
        },
      ],
    },
  ],

  keyPoints: [
    'BPH is a histological diagnosis of stromal and epithelial hyperplasia in the transition zone; histology, gland enlargement, obstruction and symptoms overlap but are not the same.',
    'Ageing and functioning testes are required; DHT, produced from testosterone by 5-alpha-reductase, drives prostatic growth.',
    'Obstruction has a static component (gland bulk, treated by 5-ARIs and surgery) and a dynamic component (alpha-1A mediated smooth muscle tone, treated by alpha-blockers).',
    'LUTS are classified into storage, voiding and post-micturition symptoms; storage symptoms are the most bothersome and the least likely to resolve after surgery.',
    'The IPSS grades symptoms as mild (0–7), moderate (8–19) or severe (20–35), with a separate quality-of-life score; it monitors severity but does not diagnose BPH.',
    'A frequency–volume chart is essential when nocturia dominates, to detect nocturnal polyuria that the prostate is not causing.',
    'PSA is raised by BPH, retention, catheterisation, infection and instrumentation, and is halved by 5-ARIs after 6–12 months.',
    'Alpha-blockers are first-line for bothersome LUTS: rapid onset, effective at any gland size, but they do not prevent progression.',
    '5-ARIs shrink glands above about 30–40 mL, act slowly and reduce the risk of retention and surgery; combination therapy (MTOPS, CombAT) is best for enlarged glands at risk of progression.',
    'Absolute indications for surgery include refractory retention, obstructive renal impairment, recurrent infection, bladder stones, recurrent prostatic haematuria and symptomatic diverticula.',
    'TURP is the reference operation for glands of about 30–80 mL; open prostatectomy or endoscopic enucleation is used for larger glands, and open surgery remains common and appropriate in Nigeria.',
    'TUR syndrome is dilutional hyponatraemia and fluid overload from glycine absorption during monopolar TURP; bipolar resection with saline practically abolishes it.',
    'After relief of high-pressure chronic retention, monitor for post-obstructive diuresis and replace only part of the urine output.',
  ],

  examTips: [
    'When asked to define BPH, give the histological definition first and then distinguish BPE, BPO, BOO and LUTS; examiners reward precise terminology.',
    'In a long case, always state the IPSS with its bother score, the DRE findings compared with carcinoma, the post-void residual and the upper tract status before discussing treatment.',
    'List the absolute indications for prostatectomy from memory; it is one of the commonest viva questions in the general surgery final examination.',
    'Know the mechanism, dose and side effects of one alpha-blocker (tamsulosin 0.4 mg daily) and one 5-ARI (finasteride 5 mg daily), and quote MTOPS for combination therapy.',
    'For TUR syndrome, describe the cause, the early signs under spinal anaesthesia, and a stepwise treatment including hypertonic saline for severe symptomatic hyponatraemia.',
    'Be able to compare the Freyer and Millin prostatectomies and explain the surgical capsule; Part I candidates are often asked about the zonal anatomy that underlies them.',
    'In a man with acute-on-chronic retention and high creatinine, mention post-obstructive diuresis, decompression haematuria and the plan to defer surgery until renal function stabilises.',
  ],

  clinicalPearls: [
    'Nocturnal bedwetting in an older man with a painless distended bladder is high-pressure chronic retention until proven otherwise; check the creatinine and the kidneys today.',
    'Record the volume drained in the first 10–15 minutes after catheterisation: more than about 1 litre suggests acute-on-chronic retention and changes the plan.',
    'A raised PSA taken while the patient is in retention or catheterised should be repeated after the episode settles before a biopsy is planned.',
    'Double the PSA of a man who has taken finasteride or dutasteride for six months or more before interpreting it.',
    'Ask every man with LUTS about urethritis, catheterisation and pelvic trauma; a stricture labelled as BPH will be made worse by a blind catheter or a TURP.',
    'Confusion, restlessness or vomiting during a TURP under spinal anaesthesia is TUR syndrome until the sodium says otherwise.',
    'Never inflate a Foley balloon until urine is seen to flow; a balloon inflated in the prostatic urethra causes bleeding and a false passage.',
    'Warn men starting tamsulosin about reduced ejaculate and to tell their ophthalmologist before cataract surgery.',
  ],

  commonMistakes: [
    'Attributing all LUTS in an older man to the prostate without a frequency–volume chart, missing nocturnal polyuria, diabetes or heart failure.',
    'Prescribing a 5-ARI for a small prostate, or stopping it after six weeks because "it is not working", when it takes six months or more to act.',
    'Forgetting that 5-ARIs halve the PSA, so a cancer is missed because the PSA looks normal.',
    'Repeatedly forcing a urethral catheter in a man who probably has a stricture, creating false passages, instead of calling for help and placing a suprapubic catheter.',
    'Performing a trial without catheter in high-pressure chronic retention with renal impairment.',
    'Replacing post-obstructive diuresis millilitre for millilitre with intravenous fluid, which perpetuates the diuresis.',
    'Failing to send the prostatectomy specimen for histology, or failing to tell the patient that prostate cancer can still develop after surgery for BPH.',
    'Not counselling about retrograde ejaculation before TURP or open prostatectomy.',
  ],

  references: [
    'O’Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the prostate and seminal vesicles.',
    'Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.',
    'European Association of Urology. EAU Guidelines on the Management of Non-neurogenic Male Lower Urinary Tract Symptoms (LUTS), incl. Benign Prostatic Obstruction (BPO). Arnhem: EAU Guidelines Office; updated annually.',
    'Lerner LB, McVary KT, Barry MJ, et al. Management of lower urinary tract symptoms attributed to benign prostatic hyperplasia: AUA guideline part I, initial work-up and medical management. J Urol. 2021;206(4):806–817.',
    'Lerner LB, McVary KT, Barry MJ, et al. Management of lower urinary tract symptoms attributed to benign prostatic hyperplasia: AUA guideline part II, surgical evaluation and treatment. J Urol. 2021;206(4):818–826.',
    'National Institute for Health and Care Excellence. Lower urinary tract symptoms in men: management. Clinical guideline CG97. London: NICE; 2010 (updated 2015).',
    'Berry SJ, Coffey DS, Walsh PC, Ewing LL. The development of human benign prostatic hyperplasia with age. J Urol. 1984;132(3):474–479.',
    'Barry MJ, Fowler FJ Jr, O’Leary MP, et al. The American Urological Association symptom index for benign prostatic hyperplasia. J Urol. 1992;148(5):1549–1557.',
    'McConnell JD, Bruskewitz R, Walsh P, et al. The effect of finasteride on the risk of acute urinary retention and the need for surgical treatment among men with benign prostatic hyperplasia (PLESS). N Engl J Med. 1998;338(9):557–563.',
    'McConnell JD, Roehrborn CG, Bautista OM, et al. The long-term effect of doxazosin, finasteride, and combination therapy on the clinical progression of benign prostatic hyperplasia (MTOPS). N Engl J Med. 2003;349(25):2387–2398.',
    'Roehrborn CG, Siami P, Barkin J, et al. The effects of combination therapy with dutasteride and tamsulosin on clinical outcomes in men with symptomatic benign prostatic hyperplasia: 4-year results from the CombAT study. Eur Urol. 2010;57(1):123–131.',
    'Thompson IM, Goodman PJ, Tangen CM, et al. The influence of finasteride on the development of prostate cancer. N Engl J Med. 2003;349(3):215–224.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old man has nocturia four times a night and mild daytime frequency. His IPSS is 14 with most points from nocturia and frequency. DRE shows a smooth 30 mL prostate, urinalysis is normal and PVR is 40 mL. A three-day frequency–volume chart shows that 48% of his 24-hour urine output is passed at night in large voids. What is the most appropriate next step?`,
      options: [
        `Start tamsulosin 0.4 mg daily`,
        `Start finasteride 5 mg daily`,
        `Look for causes of nocturnal polyuria and advise on evening fluids`,
        `Refer for transurethral resection of the prostate`,
        `Start solifenacin 5 mg daily`,
      ],
      correctAnswer: 2,
      explanation: `Nearly half of his urine output is produced at night, which is nocturnal polyuria. The prostate is not the main driver, so the next step is to look for causes such as heart failure, sleep apnoea, diabetes, diuretic timing and evening fluid habits, and to give behavioural advice. Tamsulosin would treat voiding symptoms but not overproduction of urine. Finasteride is ineffective in a 30 mL gland. TURP will not stop nocturnal polyuria, and an antimuscarinic treats detrusor overactivity rather than high nocturnal output.`,
    },
    {
      id: 'q2',
      question: `A 70-year-old man with a 60 mL smooth prostate and moderate bothersome LUTS has taken dutasteride 0.5 mg daily for two years. His PSA before treatment was 3.0 ng/mL. A PSA today is 2.6 ng/mL. How should this result be interpreted?`,
      options: [
        `It corresponds to about 5.2 ng/mL and is a rise that warrants evaluation for cancer`,
        `It is reassuring because it is below the age-specific reference range`,
        `It shows that dutasteride is ineffective and should be stopped`,
        `It is uninterpretable and PSA should no longer be measured`,
        `It indicates that the gland has regrown to its original size`,
      ],
      correctAnswer: 0,
      explanation: `5-alpha-reductase inhibitors reduce PSA by about 50% after 6–12 months, so the on-treatment value should be doubled: 2.6 ng/mL corresponds to about 5.2 ng/mL. A man on a 5-ARI whose PSA fails to fall, or rises from its nadir, needs evaluation for prostate cancer. Taking the raw value as reassuring is the classic error. The result says nothing about whether dutasteride is relieving symptoms, PSA remains useful with correction, and the value does not measure regrowth directly.`,
    },
    {
      id: 'q3',
      question: `A 58-year-old man has had moderate bothersome voiding LUTS (IPSS 17) for a year. DRE reveals a smooth, symmetrical 25 mL prostate. PSA is 0.9 ng/mL, urinalysis is normal and PVR is 50 mL. He is sexually active and has no other illness. Which initial treatment is most appropriate?`,
      options: [
        `Finasteride 5 mg once daily`,
        `Combination of dutasteride and tamsulosin`,
        `Transurethral resection of the prostate`,
        `Open retropubic prostatectomy`,
        `An alpha-blocker such as alfuzosin 10 mg once daily`,
      ],
      correctAnswer: 4,
      explanation: `He has moderate, bothersome uncomplicated LUTS with a small gland, so an alpha-blocker is first-line: it acts within days and works at any gland size. Alfuzosin has little effect on ejaculation, which suits a sexually active man. Finasteride alone, and combination with a 5-ARI, need a gland above about 30–40 mL to help and add sexual side effects. Surgery is not indicated before medical therapy in uncomplicated disease, and open prostatectomy is reserved for very large glands.`,
    },
    {
      id: 'q4',
      question: `A 72-year-old man is catheterised for acute painful retention after a night of heavy drinking. 650 mL is drained. He has a 45 mL smooth prostate, no previous retention and normal creatinine. What is the best plan?`,
      options: [
        `Immediate TURP on the next elective list`,
        `Start an alpha-blocker and perform a trial without catheter after 2–3 days`,
        `Keep the catheter for six weeks and then remove it`,
        `Insert a suprapubic catheter and plan open prostatectomy`,
        `Remove the catheter immediately once he is comfortable`,
      ],
      correctAnswer: 1,
      explanation: `This is acute retention with a clear precipitant (alcohol), modest drained volume, no prior retention and normal renal function, all predicting a successful trial. Starting an alpha-blocker such as alfuzosin and attempting a TWOC after 2–3 days improves the chance of voiding, as shown in the ALFAUR study. Surgery is reserved for failed or recurrent retention. Six weeks of catheterisation adds infection risk without benefit, a suprapubic catheter is unnecessary, and immediate removal without an alpha-blocker gives a lower chance of success.`,
    },
    {
      id: 'q5',
      question: `A 75-year-old man presents with bedwetting for two months, anorexia and lethargy. His bladder is palpable to the umbilicus but painless. Creatinine is 420 µmol/L and ultrasound shows bilateral hydronephrosis. After urethral catheterisation, 1.8 litres are drained. Which statement about his subsequent care is correct?`,
      options: [
        `A trial without catheter should be performed within 48 hours`,
        `The catheter should be clamped intermittently to prevent haematuria`,
        `Urine output should be matched millilitre for millilitre with intravenous fluid`,
        `He should be monitored for post-obstructive diuresis and kept catheterised until surgery`,
        `Prostatectomy should be performed within 24 hours to protect the kidneys`,
      ],
      correctAnswer: 3,
      explanation: `This is high-pressure chronic retention with obstructive uropathy. After drainage he needs close monitoring for post-obstructive diuresis, electrolytes and creatinine, and he should stay catheterised until definitive surgery once renal function stabilises. A TWOC risks further renal damage and is inappropriate. Intermittent clamping does not prevent decompression haematuria and is no longer recommended. Full volume replacement perpetuates the diuresis; partial replacement is preferred. Urgent prostatectomy before renal function settles and infection is treated adds risk without benefit.`,
    },
    {
      id: 'q6',
      question: `During a monopolar TURP under spinal anaesthesia, 70 minutes into resection of a large gland, a 69-year-old man becomes restless and confused, complains of nausea and blurred vision, and his blood pressure rises with a pulse of 52/min. What is the most likely cause?`,
      options: [
        `Absorption of glycine irrigant causing dilutional hyponatraemia`,
        `High spinal block`,
        `Acute myocardial infarction`,
        `Bladder perforation with intraperitoneal extravasation`,
        `Local anaesthetic toxicity`,
      ],
      correctAnswer: 0,
      explanation: `Prolonged monopolar resection of a large gland, with confusion, nausea, visual disturbance, hypertension and bradycardia, is classic TUR syndrome from absorption of hypotonic glycine irrigant, causing dilutional hyponatraemia, fluid overload and glycine toxicity. A high spinal causes hypotension and bradycardia with breathing difficulty, not hypertension and visual change. Myocardial infarction is possible but does not explain the visual features. Perforation causes abdominal pain and distension. Local anaesthetic toxicity from a spinal dose is unlikely.`,
    },
    {
      id: 'q7',
      question: `In the patient with TUR syndrome described above, the serum sodium is 114 mmol/L and he has a generalised seizure. Haemostasis has been secured and the procedure has been stopped. What is the most appropriate treatment?`,
      options: [
        `Rapid infusion of 2 litres of 0.9% saline`,
        `Intravenous 5% dextrose to maintain glucose`,
        `Hypertonic (3%) saline with frequent sodium monitoring in a high-dependency setting`,
        `Oral fluid restriction alone and recheck sodium the next day`,
        `Intravenous desmopressin`,
      ],
      correctAnswer: 2,
      explanation: `Severe symptomatic hyponatraemia with seizures needs controlled correction with hypertonic (3%) saline in a high-dependency setting, with airway support and frequent sodium checks; a loop diuretic is added for fluid overload. Large volumes of 0.9% saline add to the fluid load and correct sodium slowly. Dextrose 5% is effectively free water and worsens hyponatraemia. Fluid restriction alone is inadequate for a seizing patient. Desmopressin promotes water retention and would make the hyponatraemia worse.`,
    },
    {
      id: 'q8',
      question: `A 68-year-old man has moderate bothersome LUTS, a smooth 65 mL prostate on transrectal ultrasound, PSA 3.2 ng/mL, Qmax 9 mL/s and PVR 90 mL. He wants to reduce his risk of retention and avoid surgery. Which regimen is best supported by evidence?`,
      options: [
        `Tamsulosin alone`,
        `Tadalafil 5 mg daily`,
        `Saw palmetto extract`,
        `Solifenacin alone`,
        `Combination of an alpha-blocker and a 5-alpha-reductase inhibitor`,
      ],
      correctAnswer: 4,
      explanation: `A large gland, PSA above about 1.5 ng/mL and low Qmax all predict progression. Combination of an alpha-blocker with a 5-ARI gave the greatest reduction in clinical progression, retention and need for surgery in MTOPS and CombAT. Tamsulosin alone improves symptoms but does not reduce long-term retention or surgery. Tadalafil improves symptoms modestly without reducing progression. Saw palmetto has not shown benefit over placebo. Solifenacin alone does not address obstruction and is not appropriate as monotherapy here.`,
    },
    {
      id: 'q9',
      question: `A 35-year-old man presents with a poor stream and straining. He had a urethral discharge treated with tablets from a chemist years ago. DRE shows a small normal prostate. Uroflowmetry shows a flat, prolonged plateau curve with Qmax 6 mL/s. What is the most likely diagnosis?`,
      options: [
        `Benign prostatic hyperplasia`,
        `Detrusor underactivity`,
        `Prostate cancer`,
        `Post-infective urethral stricture`,
        `Overactive bladder`,
      ],
      correctAnswer: 3,
      explanation: `A young man with a history of urethritis, a small normal prostate and a flat, prolonged plateau flow curve has a urethral stricture until proven otherwise; a retrograde urethrogram will confirm it. BPH is unlikely at 35 years with a normal gland. Detrusor underactivity gives a low, irregular curve with straining, without the urethritis history. Prostate cancer is very unlikely and would give abnormal DRE findings. Overactive bladder causes storage symptoms with a normal flow pattern.`,
    },
    {
      id: 'q10',
      question: `A 66-year-old man with bothersome LUTS is about to start tamsulosin. He mentions that he is on the waiting list for cataract surgery next month. What is the most important advice?`,
      options: [
        `Tamsulosin is safe and no special precautions are needed`,
        `Inform the ophthalmologist, as tamsulosin is associated with intraoperative floppy iris syndrome`,
        `Tamsulosin should be stopped only on the morning of surgery to prevent all risk`,
        `Switch to finasteride, which carries the same eye risk`,
        `Take double the dose before eye surgery to prevent retention`,
      ],
      correctAnswer: 1,
      explanation: `Tamsulosin, and to a lesser extent other alpha-blockers, are associated with intraoperative floppy iris syndrome during cataract surgery. The ophthalmologist must be told so that the technique can be adapted; many advise delaying the start of an alpha-blocker until after planned cataract surgery. Stopping the drug shortly before surgery does not reliably remove the risk, since the effect can persist. Finasteride is not associated with this syndrome, and increasing the dose is inappropriate and unsafe.`,
    },
    {
      id: 'q11',
      question: `A 73-year-old man in Enugu has had a urethral catheter for three months after acute retention and two failed trials without catheter. Ultrasound shows a 140 mL prostate and a 3 cm bladder stone. There is no laser equipment in the hospital. Which operation is most appropriate?`,
      options: [
        `Transurethral incision of the prostate`,
        `Transvesical (Freyer) open prostatectomy with removal of the stone`,
        `Monopolar TURP with a separate stone procedure later`,
        `Prostatic urethral lift`,
        `Long-term catheter with a 5-ARI only`,
      ],
      correctAnswer: 1,
      explanation: `Refractory retention and a bladder stone are absolute indications for surgery. A very large gland with a bladder stone, in a hospital without enucleation lasers, is ideally treated by transvesical open prostatectomy, which removes the adenoma and the stone through one approach. TUIP is for small glands. Monopolar TURP of 140 mL risks prolonged resection, TUR syndrome and incomplete resection. Urethral lift is unsuitable for large glands. A long-term catheter with a 5-ARI does not address the stone or retention.`,
    },
    {
      id: 'q12',
      question: `A 62-year-old man has an IPSS of 6 with a quality-of-life score of 1. He gets up once at night and is not bothered. DRE shows a smooth 35 mL prostate, PSA is 1.2 ng/mL and urinalysis is normal. What is the most appropriate management?`,
      options: [
        `Tamsulosin 0.4 mg daily`,
        `Finasteride 5 mg daily`,
        `Combination therapy`,
        `Transurethral resection of the prostate`,
        `Watchful waiting with lifestyle advice and periodic review`,
      ],
      correctAnswer: 4,
      explanation: `An IPSS of 0–7 is mild, and he is not bothered by his symptoms. Watchful waiting with education, fluid advice, avoidance of bladder irritants and periodic review is appropriate and safe, because many such men do not progress. Drug therapy adds side effects and cost without meaningful benefit when symptoms are mild and not bothersome. Finasteride and combination therapy are reserved for larger glands at risk of progression, and surgery is not indicated in mild uncomplicated disease.`,
    },
    {
      id: 'q13',
      question: `At open prostatectomy for BPH, the surgeon enucleates the adenoma in a well-defined plane. Which structure forms the outer boundary of this plane and remains in the patient?`,
      options: [
        `The compressed peripheral zone forming the surgical capsule`,
        `The true anatomical capsule of the prostate`,
        `Denonvilliers' fascia`,
        `The anterior fibromuscular stroma alone`,
        `The external urethral sphincter`,
      ],
      correctAnswer: 0,
      explanation: `BPH arises in the transition zone and periurethral glands and compresses the peripheral zone outward into a thin rim, the surgical capsule. The adenoma is enucleated from within it, leaving the peripheral zone behind, which is why cancer can still develop later. The true capsule lies outside the peripheral zone. Denonvilliers' fascia separates prostate from rectum and is the plane of radical, not simple, prostatectomy. The anterior stroma is not the boundary, and the external sphincter must be preserved at the apex.`,
    },
    {
      id: 'q14',
      question: `A 70-year-old man with BPH has a PSA of 9.8 ng/mL measured on the day he was catheterised for acute retention with a urinary tract infection. DRE shows a smooth, enlarged, non-tender gland. What is the most appropriate next step regarding the PSA?`,
      options: [
        `Arrange an immediate transrectal biopsy`,
        `Start androgen deprivation therapy`,
        `Ignore it, as PSA is unreliable in BPH`,
        `Treat the infection and repeat the PSA after the acute episode has settled`,
        `Perform a bone scan`,
      ],
      correctAnswer: 3,
      explanation: `Retention, catheterisation and urinary infection all raise PSA, so a value taken at that time is unreliable. The infection should be treated and the PSA repeated after some weeks, alongside a repeat DRE, before deciding about biopsy. Immediate biopsy in an infected, catheterised man is premature and risks sepsis. Androgen deprivation and a bone scan presume a diagnosis of cancer that has not been made. PSA should not be ignored, because prostate cancer is common in Nigerian men and may coexist with BPH.`,
    },
    {
      id: 'q15',
      question: `A 66-year-old man with a 35 mL prostate and bothersome voiding LUTS is started on a drug that improves his flow within a week without changing the size of his gland. It acts on the dynamic component of benign prostatic obstruction. Which receptor is its principal target?`,
      options: [
        `Muscarinic M3 receptors in the detrusor`,
        `Beta-3 adrenoceptors in the detrusor`,
        `Alpha-1A adrenoceptors in prostatic smooth muscle`,
        `Androgen receptors in prostatic epithelium`,
        `Type 2 5-alpha-reductase enzyme in prostatic stroma`,
      ],
      correctAnswer: 2,
      explanation: `The dynamic component is the tone of prostatic and bladder neck smooth muscle, mediated mainly by alpha-1A adrenoceptors; alpha-blockers relax it and act within days. Muscarinic M3 and beta-3 receptors are targets for storage symptoms in the detrusor and do not relieve outlet obstruction. Type 2 5-alpha-reductase is the target of finasteride and acts on the static component by shrinking the gland. Androgen receptor blockade is used for prostate cancer, not BPH.`,
    },
    {
      id: 'q16',
      question: `A 67-year-old man on tamsulosin for a 30 mL prostate still has troublesome urgency and frequency. His voiding symptoms have improved, Qmax is 14 mL/s and PVR is 40 mL. Which addition is most appropriate?`,
      options: [
        `Finasteride 5 mg daily`,
        `Doxazosin in addition to tamsulosin`,
        `Desmopressin at bedtime`,
        `An antimuscarinic or beta-3 agonist with PVR monitoring`,
        `Immediate TURP`,
      ],
      correctAnswer: 3,
      explanation: `Persistent storage symptoms with a low residual after alpha-blockade are best treated by adding an antimuscarinic or a beta-3 agonist such as mirabegron, with the residual measured beforehand and monitored, since retention risk is low when PVR is small. Finasteride is of little use in a 30 mL gland. Two alpha-blockers together add hypotension without benefit. Desmopressin treats nocturnal polyuria, not daytime urgency. TURP does not reliably relieve storage symptoms and is not indicated here.`,
    },
    {
      id: 'q17',
      question: `A 78-year-old man in acute retention cannot be catheterised urethrally; two attempts by a house officer met firm resistance in the penile urethra and caused bleeding. His bladder is palpable 4 cm above the pubis. What is the most appropriate next step?`,
      options: [
        `Suprapubic catheterisation, ideally under ultrasound guidance`,
        `Further attempts with a larger, stiffer catheter`,
        `Blind insertion of a metal introducer through the urethra`,
        `Start tamsulosin and wait for spontaneous voiding`,
        `Immediate open prostatectomy`,
      ],
      correctAnswer: 0,
      explanation: `Resistance in the penile urethra with bleeding suggests a stricture or false passage. Repeated forcing, stiffer catheters or blind metal introducers by inexperienced hands deepen the false passage and can injure the rectum. A suprapubic catheter, placed in the midline above the pubis with a full bladder and ideally under ultrasound, relieves retention safely. Waiting for an alpha-blocker to work is unacceptable in painful retention, and immediate prostatectomy without assessment of the urethra is inappropriate.`,
    },
    {
      id: 'q18',
      question: `A 55-year-old married man with two children wishes to father another child. He has bothersome LUTS despite medical therapy, a 25 mL prostate without a median lobe, Qmax 8 mL/s and confirmed obstruction on pressure–flow study. Which procedure best balances efficacy and preservation of ejaculation?`,
      options: [
        `Monopolar TURP`,
        `Transvesical open prostatectomy`,
        `Transurethral incision of the prostate`,
        `Holmium laser enucleation`,
        `Photoselective vaporisation`,
      ],
      correctAnswer: 2,
      explanation: `For a small gland under about 30 mL without a median lobe, TUIP relieves obstruction with efficacy approaching TURP and a much lower rate of retrograde ejaculation, which matters to a man wishing to father children. TURP, open prostatectomy and enucleation all cause retrograde ejaculation in most men, and open surgery is excessive for a 25 mL gland. Vaporisation also commonly affects ejaculation and is no better suited. Prostatic urethral lift would be another ejaculation-sparing option where available.`,
    },
    {
      id: 'q19',
      question: `On the second day after an open transvesical prostatectomy, a 70-year-old man's catheter stops draining. He has suprapubic pain, a distended bladder and bright red clots in the tubing. Irrigation has stopped running. What is the most appropriate immediate action?`,
      options: [
        `Remove the catheter and observe`,
        `Bladder washout through the three-way catheter with a bladder syringe to evacuate clots`,
        `Increase the intravenous fluid rate`,
        `Give tranexamic acid and wait`,
        `Return to theatre for re-exploration without any bedside measures`,
      ],
      correctAnswer: 1,
      explanation: `This is clot retention. The immediate step is to clear the catheter by bladder washout with a bladder syringe, restart irrigation, and if bleeding persists apply catheter traction and correct any coagulopathy. Removing the catheter leaves him in clot retention with an unprotected bladder closure. Extra intravenous fluid does not relieve the obstruction. Tranexamic acid may help bleeding but does not clear clots. Return to theatre is reserved for bleeding or clot retention that persists despite washout and traction.`,
    },
    {
      id: 'q20',
      question: `A 60-year-old man is counselled before TURP for a 50 mL prostate. Which long-term consequence of surgery should he be told is the most common?`,
      options: [
        `Permanent total urinary incontinence`,
        `Urethral stricture`,
        `Bladder neck contracture`,
        `Permanent erectile dysfunction`,
        `Retrograde ejaculation`,
      ],
      correctAnswer: 4,
      explanation: `Retrograde ejaculation occurs in most men after TURP (reported in roughly 65–75%) because the bladder neck is resected. It is harmless but affects fertility and must be discussed before surgery. Permanent stress incontinence from sphincter injury is uncommon, at around 1% or less in experienced hands. Urethral stricture and bladder neck contracture occur in a small minority. The link between TURP and erectile dysfunction is debated and is much less common than retrograde ejaculation.`,
    },
    {
      id: 'q21',
      question: `A 68-year-old man had a TURP for long-standing chronic retention, and his catheter has now been removed. He fails to void. Pressure–flow studies show a low-pressure, poorly sustained detrusor contraction and no residual obstruction. What is the most likely reason for failure to void?`,
      options: [
        `Residual adenoma`,
        `Bladder neck contracture`,
        `Urethral stricture`,
        `TUR syndrome`,
        `Detrusor underactivity from long-standing retention`,
      ],
      correctAnswer: 4,
      explanation: `Long-standing chronic retention can leave the detrusor decompensated, and the urodynamic finding of a weak, poorly sustained contraction with no obstruction confirms detrusor underactivity. Residual adenoma, bladder neck contracture and stricture would each produce a high-pressure, low-flow obstructed pattern. TUR syndrome is an intraoperative and early electrolyte disturbance and does not cause failure to void. Clean intermittent self-catheterisation or a catheter may be needed, and this possibility should be raised before surgery in chronic retention.`,
    },
    {
      id: 'q22',
      question: `A 71-year-old man with recurrent haematuria has had bladder cancer, upper tract tumours and stones excluded by cystoscopy and CT urography. He has a 70 mL vascular prostate with congested veins at cystoscopy and mild LUTS. Which drug is most likely to reduce further bleeding?`,
      options: [
        `Tamsulosin`,
        `Finasteride`,
        `Tadalafil`,
        `Mirabegron`,
        `Desmopressin`,
      ],
      correctAnswer: 1,
      explanation: `5-alpha-reductase inhibitors such as finasteride reduce prostatic vascularity, partly by suppressing vascular growth factor activity, and are used to treat recurrent haematuria of prostatic origin once other causes have been excluded. Tamsulosin relaxes smooth muscle but does not affect bleeding. Tadalafil and mirabegron treat symptoms and have no role in haemostasis. Desmopressin is used for nocturnal polyuria and certain bleeding disorders but not for prostatic haematuria. Persistent bleeding despite a 5-ARI is an indication for surgery.`,
    },
    {
      id: 'q23',
      question: `A 64-year-old man with LUTS has a hard, irregular, asymmetrical prostate with loss of the median sulcus on DRE. His PSA is 46 ng/mL and he complains of low back pain. What is the most appropriate next step?`,
      options: [
        `Start tamsulosin and review in three months`,
        `Book a TURP to relieve symptoms`,
        `Start finasteride to shrink the gland`,
        `Arrange prostate biopsy and staging investigations`,
        `Perform open prostatectomy`,
      ],
      correctAnswer: 3,
      explanation: `A hard, irregular, asymmetrical gland with loss of the median sulcus, a markedly raised PSA and back pain strongly suggest prostate cancer with possible bone metastases. Tissue diagnosis by biopsy and staging (for example a bone scan and appropriate cross-sectional imaging) are the next steps. Treating as BPH with an alpha-blocker or finasteride delays diagnosis, and finasteride would mask the PSA. TURP and open prostatectomy are not appropriate treatments for suspected cancer before diagnosis and staging.`,
    },
    {
      id: 'q24',
      question: `A 66-year-old man has persistent LUTS despite combination therapy. His prostate is 55 mL, PVR 120 mL and pressure–flow studies confirm obstruction. He is fit, not anticoagulated, and a resectoscope with bipolar equipment is available. Which operation is most appropriate?`,
      options: [
        `Bipolar transurethral resection of the prostate`,
        `Transurethral incision of the prostate`,
        `Retropubic open prostatectomy`,
        `Prostatic artery embolisation`,
        `Long-term suprapubic catheter`,
      ],
      correctAnswer: 0,
      explanation: `Failed medical therapy with proven obstruction in a fit man with a 30–80 mL gland is the classic indication for TURP, and bipolar resection with saline irrigation gives similar efficacy to monopolar TURP while practically eliminating TUR syndrome. TUIP suits small glands under about 30 mL. Open prostatectomy is reserved for large glands, usually above 80 mL, or coexisting bladder pathology. PAE is less effective and suits men unfit for surgery. A long-term catheter is inappropriate for a fit man.`,
    },
    {
      id: 'q25',
      question: `Twelve hours after relief of chronic retention, a 74-year-old man with creatinine 380 µmol/L is passing 450 mL of urine per hour. He is alert and drinking, with a stable blood pressure. Which is the most appropriate fluid plan?`,
      options: [
        `Replace every millilitre of urine with intravenous 5% dextrose`,
        `Clamp the catheter for four hours to slow the diuresis`,
        `Encourage oral fluids, monitor closely and replace only part of the output intravenously if needed`,
        `Give furosemide to protect the kidneys`,
        `Restrict all fluids until the output falls`,
      ],
      correctAnswer: 2,
      explanation: `He has post-obstructive diuresis, which is largely physiological as the kidneys clear retained solute. If he is alert and drinking, encourage oral intake; monitor urine output, blood pressure, weight and electrolytes, and replace only a proportion of output intravenously with isotonic fluid if required. Full replacement perpetuates the diuresis, and 5% dextrose risks hyponatraemia. Clamping the catheter re-obstructs the kidneys. Furosemide worsens volume loss, and fluid restriction risks hypovolaemia and acute kidney injury.`,
    },
  ],
};

export default article;
