import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Lower Urinary Tract Symptoms (LUTS) and the International Prostate Symptom Score (IPSS)`,

  overview: `Lower urinary tract symptoms (LUTS) are the complaints a patient makes about the way the bladder stores and empties urine: going too often, getting up at night, rushing to the toilet, leaking, a weak or interrupted stream, straining, dribbling and the feeling that the bladder has not emptied. They are among the commonest reasons an older man attends a surgical outpatient clinic in Nigeria, and they are very common in women too, although women tend to present to gynaecologists and physicians rather than to surgeons.

The single most important idea in this lecture is that **LUTS are symptoms, not a diagnosis**. The old habit of calling every older man with a poor stream a case of "prostatism" or "BPH" has been abandoned because the same symptoms can come from an enlarged prostate, a urethral stricture, prostate cancer, a bladder stone, a bladder tumour, a urinary tract infection, an overactive or underactive detrusor, a neurological disease, diabetes, heart failure, or simply drinking too much fluid in the evening. The clinician's task is to take the symptom complex, measure it, and then work out which of these mechanisms is responsible, because the treatment of each is different and some of them are dangerous to miss.

The **International Prostate Symptom Score (IPSS)** is the tool used worldwide to measure the severity of male LUTS. It began as the American Urological Association Symptom Index (AUA-SI), published by Barry and colleagues in 1992, and was adopted internationally with one extra question on quality of life. It has seven symptom questions each scored 0–5, giving a total of 0–35, plus a quality of life question scored 0–6. It tells you how bad the symptoms are and how much they bother the patient; it does not tell you why the patient has them. A man with a bladder cancer and a man with a large benign prostate can have the same score.

This lecture is pitched at the MBBS final examination, with the depth a junior resident needs for the Part I (membership) examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It covers:

- the standard terminology of the International Continence Society (ICS), which examiners expect you to use correctly;
- the epidemiology of LUTS and of benign prostatic hyperplasia (BPH);
- the applied anatomy and neurophysiology of the bladder, urethra and prostate;
- the pathophysiology that links bladder outlet obstruction, detrusor dysfunction and nocturia to the symptoms;
- the differential diagnosis, with the red flags that demand urgent investigation;
- the IPSS in detail: its questions, scoring, interpretation, strengths, limitations and alternatives such as the Visual Prostate Symptom Score for patients with limited literacy;
- clinical assessment, including a proper digital rectal examination;
- investigations and how to interpret them: urinalysis, serum creatinine, prostate specific antigen (PSA), the frequency volume chart, uroflowmetry, post-void residual measurement, ultrasound, urethrography, cystoscopy and urodynamics;
- a stepwise management algorithm: watchful waiting and lifestyle advice, drug treatment, and surgery;
- acute and chronic urinary retention and the other complications of untreated obstruction;
- special groups: women, children, the frail elderly, neurological patients and pregnancy;
- practice in a resource-limited setting, where late presentation, catheter dependence and cost dominate decisions.

Throughout, remember the patient sitting in front of you. Most men with LUTS want to know three things: whether they have cancer, whether they will need an operation, and whether they can sleep through the night again. A clear, structured assessment answers all three.`,

  learningObjectives: [
    `Define lower urinary tract symptoms using International Continence Society terminology and classify them into storage, voiding and post-micturition symptoms.`,
    `Distinguish the terms benign prostatic hyperplasia, benign prostatic enlargement, benign prostatic obstruction and bladder outlet obstruction, and explain why LUTS is not synonymous with BPH.`,
    `Describe the neural control of micturition and the zonal anatomy of the prostate, and relate them to the pathophysiology of storage and voiding symptoms.`,
    `Administer, score and interpret the International Prostate Symptom Score and its quality of life question, and state its limitations and alternatives.`,
    `Plan and interpret the basic and specialist investigations of LUTS, including the frequency volume chart, uroflowmetry, post-void residual, PSA and urodynamics.`,
    `Construct a stepwise management plan for male LUTS, choosing between watchful waiting, alpha-blockers, 5-alpha reductase inhibitors, antimuscarinics, beta-3 agonists, desmopressin and surgery, with standard doses and side effects.`,
    `State the absolute indications for prostate surgery and compare transurethral resection, open prostatectomy, incision and enucleation techniques.`,
    `Manage acute and chronic urinary retention safely, including post-obstructive diuresis, and recognise the red flags that require urgent referral.`,
    `Adapt the assessment and management of LUTS to women, children, the frail elderly and to a resource-limited Nigerian setting.`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `Precise language matters in this subject. Much of the confusion in older textbooks came from using the words "prostatism", "BPH" and "obstruction" as if they meant the same thing. The International Continence Society (ICS) standardised the terminology in 2002 (Abrams and colleagues), and the joint International Urogynecological Association and ICS report of 2010 did the same for women. Use these terms in the examination and on the ward.

**Lower urinary tract symptoms (LUTS)** are the subjective indicators of a disease or change in condition as perceived by the patient, carer or partner, which lead the patient to seek help. They are grouped by the phase of the micturition cycle to which they relate: the storage phase, the voiding phase and the period immediately after micturition.

**Signs** are what the clinician observes or measures: a palpable bladder, a measured post-void residual, a frequency volume chart, a flow rate. **Urodynamic observations** are made during urodynamic testing, for example detrusor overactivity. **Conditions** are the diagnoses that explain them, for example benign prostatic obstruction or an overactive bladder.`,
      subsections: [
        {
          title: `Storage, voiding and post-micturition symptoms`,
          content: `The table below gives the three groups with their ICS definitions. The older terms "irritative" (for storage) and "obstructive" (for voiding) should be avoided because they wrongly imply a cause: storage symptoms are not always due to irritation, and voiding symptoms occur without obstruction when the detrusor is weak.

| Group | Symptom | Meaning |
|---|---|---|
| Storage | Increased daytime frequency | Patient feels he voids too often by day; more than eight voids in waking hours is a common working threshold |
| Storage | Nocturia | Waking during the main sleep period to void, each void preceded and followed by sleep |
| Storage | Urgency | Sudden compelling desire to pass urine which is difficult to defer |
| Storage | Urinary incontinence | Any involuntary leakage of urine: urgency, stress, mixed, overflow or continuous |
| Storage | Bladder sensation | Increased, reduced, absent or non-specific |
| Voiding | Slow stream | Reduced force of the stream compared with previous performance or others |
| Voiding | Splitting or spraying | The stream does not leave as a single column |
| Voiding | Intermittency | The stream stops and starts one or more times during micturition |
| Voiding | Hesitancy | Delay in starting micturition once ready to void |
| Voiding | Straining | Muscular effort (abdominal straining) to start, keep up or improve the stream |
| Voiding | Terminal dribble | Prolonged final part of micturition when flow has slowed to a dribble |
| Post-micturition | Feeling of incomplete emptying | The bladder does not feel empty after passing urine |
| Post-micturition | Post-micturition dribble | Involuntary loss of urine immediately after finishing, usually on leaving the toilet |

Post-micturition dribble in men is usually due to pooling of urine in the bulbar urethra and is relieved by milking the urethra forward after voiding; it is rarely a sign of serious disease. It must be distinguished from terminal dribble, which happens during the act of voiding.`,
        },
        {
          title: `BPH, BPE, BPO and BOO`,
          content: `These four terms describe different things and examiners test the distinction.

| Term | Type | Definition |
|---|---|---|
| Benign prostatic hyperplasia (BPH) | Histological | Proliferation of stromal and epithelial cells in the transition zone; a microscopic diagnosis |
| Benign prostatic enlargement (BPE) | Clinical | Enlargement of the gland due to BPH, found on examination or imaging |
| Benign prostatic obstruction (BPO) | Functional | Bladder outlet obstruction proven or presumed to be caused by BPE |
| Bladder outlet obstruction (BOO) | Urodynamic | High detrusor pressure with low flow on pressure flow study, from any cause |

The overlap between these is incomplete. Many men have BPH on histology without enlargement; many with an enlarged gland are not obstructed; and many men with LUTS have neither, their symptoms coming from the bladder itself. A man can have a 100 mL prostate and few symptoms, and another a 25 mL gland with severe obstruction because of a tight bladder neck or a prominent median lobe. The phrase **"LUTS suggestive of BPO"** or **"male LUTS"** is the modern way of describing the presenting problem before the cause is proven.`,
        },
        {
          title: `Overactive bladder and related syndromes`,
          content: `**Overactive bladder (OAB) syndrome** is defined by symptoms alone: urgency, usually with frequency and nocturia, with or without urgency incontinence, in the absence of urinary tract infection or other obvious pathology. "OAB wet" has incontinence, "OAB dry" does not. OAB is a symptom diagnosis and must not be confused with **detrusor overactivity**, which is a urodynamic observation of involuntary detrusor contractions during filling. Many patients with OAB show detrusor overactivity, but not all, and some with detrusor overactivity have no symptoms.

**Detrusor underactivity** is a contraction of reduced strength or duration, giving prolonged or incomplete emptying. Its symptom counterpart, sometimes called underactive bladder, produces voiding symptoms that are easily mistaken for obstruction. **Nocturia** is a symptom, while **nocturnal polyuria** is a sign found on the frequency volume chart: excessive urine production at night, defined by the ICS as more than 20% of the 24-hour output in young adults and more than 33% in older adults. **Global polyuria** is a 24-hour output over 40 mL/kg body weight, roughly 2.8 litres in a 70 kg adult (often rounded to 3 litres).`,
        },
      ],
    },
    {
      title: `Epidemiology`,
      content: `LUTS are extremely common in both sexes and their prevalence rises steadily with age. The EPIC study (Irwin and colleagues, 2006), a population survey of more than 19,000 adults in Canada, Germany, Italy, Sweden and the United Kingdom, found that about 63% of men and 67% of women reported at least one lower urinary tract symptom. Nocturia was the single commonest symptom. Storage symptoms were more frequent than voiding symptoms in both sexes, and overactive bladder affected roughly one adult in eight to nine.

**Histological BPH** is strongly age-related. Autopsy studies (Berry and colleagues, 1984) showed it is rare before the age of 40, present in about half of men in their fifties, and found in most men (roughly 80–90%) by their eighties. Clinical enlargement and symptoms follow more slowly, and only a minority of men with histological BPH ever need surgery.

**Risk factors** for BPH and male LUTS include increasing age, the presence of functioning testes (men castrated before puberty do not develop BPH), family history, obesity, the metabolic syndrome and diabetes. Physical activity appears protective. Storage symptoms in both sexes are associated with obesity, diabetes, depression, constipation and neurological disease.`,
      subsections: [
        {
          title: `The Nigerian and West African picture`,
          content: `Reliable population prevalence figures for LUTS in Nigeria are limited, and the published hospital series describe a selected population. What is consistently reported from Nigerian and other West African teaching hospitals, and what every resident sees in clinic, is the following pattern:

- BPH is the commonest cause of LUTS in men over 50 years presenting to urology and general surgery clinics.
- Many men present late, often for the first time in **acute urinary retention**, with an indwelling urethral catheter inserted elsewhere, or with complications such as bladder stones, haematuria or renal impairment.
- **Urethral stricture** is an important cause of voiding LUTS in younger and middle-aged men; post-infective (gonococcal) strictures, traumatic strictures after pelvic fracture or straddle injury, and iatrogenic strictures from catheterisation and instrumentation are all seen.
- **Prostate cancer** is common in men of African descent, tends to present at a younger age and a more advanced stage, and often presents with LUTS, bone pain or retention. The overlap with BPH is the main reason why every man with LUTS needs a careful rectal examination.
- In areas endemic for **Schistosoma haematobium**, chronic infection can cause bladder fibrosis, calcification, stones, ureteric obstruction and squamous cell carcinoma, presenting with terminal haematuria and storage symptoms.
- Many patients use herbal remedies before presenting, and cost limits long-term drug therapy and investigations.

Because local figures vary between centres and studies, quote patterns rather than precise percentages in the examination unless you know the source.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Lower Urinary Tract`,
      content: `The lower urinary tract is a reservoir (the bladder) and an outlet (the bladder neck, urethra and sphincters), which must work in two opposite modes. During storage the bladder relaxes and the outlet is closed; during voiding the bladder contracts and the outlet opens. Almost every lower urinary tract symptom comes from a failure of one of these two modes or of their coordination.

**The bladder** is a hollow muscular organ lined by urothelium. Its wall is the detrusor muscle, a meshwork of smooth muscle bundles. The trigone is the triangular area between the two ureteric orifices and the internal urethral meatus. The bladder normally holds 400–600 mL in an adult, and the first desire to void is usually felt at around half of capacity.

**The bladder neck and internal sphincter** consist of smooth muscle, richly supplied with alpha-1 adrenergic receptors in men. Contraction during ejaculation closes the bladder neck and prevents retrograde ejaculation, which is why operations that open or resect the bladder neck commonly cause retrograde ejaculation, and why alpha-blockers can disturb ejaculation.

**The external (rhabdo)sphincter** surrounds the membranous urethra in men and the middle third of the urethra in women. It is striated muscle under voluntary control through the pudendal nerve. In men it is the main continence mechanism after prostatectomy, which is why injury to it at operation causes stress incontinence.`,
      subsections: [
        {
          title: `Zonal anatomy of the prostate`,
          content: `The prostate surrounds the proximal urethra below the bladder neck. It weighs about 20 g in a young adult. McNeal's zonal anatomy is the clinically useful description:

| Zone | Approximate share of young gland | Clinical importance |
|---|---|---|
| Peripheral zone | About 70% | Posterior and lateral; palpable on rectal examination; site of most prostate cancers |
| Central zone | About 25% | Surrounds the ejaculatory ducts; relatively few cancers |
| Transition zone | About 5–10% | Surrounds the proximal urethra; the site of origin of BPH |
| Anterior fibromuscular stroma | Non-glandular | Anterior; no glandular disease |
| Periurethral glands | Very small | Can give rise to the median lobe |

As BPH develops, the transition zone nodules enlarge and compress the peripheral zone outwards into a thin rim, the **surgical capsule**. At open prostatectomy or enucleation the surgeon shells out the adenoma in the plane between it and this compressed capsule, leaving the peripheral zone behind. That is why a man who has had a prostatectomy for BPH can still develop prostate cancer, and why he still needs rectal examination and PSA testing when indicated.

A **median (middle) lobe** grows up from the region of the bladder neck into the bladder. It can act like a ball valve, causing obstruction out of proportion to the size felt on rectal examination, and it is seen on ultrasound as intravesical prostatic protrusion.`,
        },
        {
          title: `Neural control of micturition`,
          content: `Three peripheral nerve supplies control the lower urinary tract, coordinated by centres in the brainstem and cortex.

| Pathway | Spinal origin | Nerve | Transmitter and receptor | Action |
|---|---|---|---|---|
| Parasympathetic | S2–S4 | Pelvic splanchnic nerves | Acetylcholine on M3 (and M2) muscarinic receptors | Detrusor contraction; voiding |
| Sympathetic | T10–L2 | Hypogastric nerves | Noradrenaline on beta-3 (detrusor) and alpha-1 (bladder neck, prostate) receptors | Detrusor relaxation and outlet closure; storage |
| Somatic | S2–S4 (Onuf's nucleus) | Pudendal nerve | Acetylcholine on nicotinic receptors | External sphincter contraction; voluntary continence |

During **storage**, bladder afferents signal stretch; sympathetic activity relaxes the detrusor (through beta-3 receptors) and contracts the bladder neck (alpha-1), and the pudendal nerve keeps the external sphincter closed. Higher centres in the frontal cortex inhibit the voiding reflex until it is socially appropriate.

During **voiding**, the cortex releases its inhibition, the periaqueductal grey (which receives bladder afferent information) activates the **pontine micturition centre** (Barrington's nucleus), and this switches the spinal circuits to voiding mode: parasympathetic outflow contracts the detrusor, sympathetic and pudendal outflows are inhibited, and the sphincters relax in coordination with the detrusor contraction.

This anatomy explains the drugs used in LUTS. **Antimuscarinics** block M3 receptors and reduce involuntary detrusor contractions; **beta-3 agonists** such as mirabegron promote detrusor relaxation; **alpha-1 blockers** relax the smooth muscle of the bladder neck and prostate; and drugs with anticholinergic or alpha-agonist effects (antihistamines, decongestants, tricyclic antidepressants) can tip a borderline man into retention.

It also explains neurogenic patterns. A lesion above the pons (stroke, dementia, Parkinson's disease) removes cortical inhibition and gives detrusor overactivity with coordinated sphincter relaxation. A suprasacral spinal cord lesion (spinal injury, multiple sclerosis) gives detrusor overactivity with **detrusor sphincter dyssynergia**, a dangerous high-pressure pattern. A sacral or peripheral lesion (cauda equina syndrome, pelvic surgery, diabetic neuropathy) gives an underactive or acontractile detrusor with retention.`,
        },
      ],
    },
    {
      title: `Pathophysiology of LUTS`,
      content: `Male LUTS arise from four broad mechanisms which often coexist in the same patient: bladder outlet obstruction, detrusor overactivity, detrusor underactivity and nocturnal polyuria or other systemic causes of increased urine production. A good assessment tries to identify which of them dominates, because each responds to a different treatment.`,
      subsections: [
        {
          title: `Benign prostatic hyperplasia`,
          content: `BPH is a proliferation of both stromal (smooth muscle and fibrous) and glandular epithelial elements in the transition zone. It is androgen-dependent: testosterone is converted within the prostate by the enzyme **5-alpha reductase** (type 2 predominating in the prostate) to dihydrotestosterone (DHT), which is far more potent at the androgen receptor and drives growth. This is the target of finasteride (type 2 inhibitor) and dutasteride (types 1 and 2).

Obstruction from BPE has two components:

- **The static component**: the bulk of the adenoma narrowing and elongating the prostatic urethra. It responds slowly to 5-alpha reductase inhibitors, which shrink the gland over months, and definitively to surgery.
- **The dynamic component**: the tone of smooth muscle in the prostatic stroma, capsule and bladder neck, mediated by alpha-1A adrenoceptors. It changes from day to day, rises with cold, alcohol and sympathomimetic drugs, and responds within days to alpha-blockers.

Inflammation within the prostate, metabolic factors and the configuration of the gland (especially a median lobe) also influence how obstructive a given volume of tissue is.`,
        },
        {
          title: `The bladder's response to obstruction`,
          content: `The detrusor responds to outlet obstruction in a predictable sequence, and the stage the bladder has reached largely determines both symptoms and prognosis.

1. Compensation: the detrusor hypertrophies and generates higher pressures to maintain flow. Voiding symptoms are mild.
2. Trabeculation and instability: hypertrophied muscle bundles form trabeculae, with saccules and diverticula between them. Changes in innervation and smooth muscle cause detrusor overactivity, producing frequency, urgency and nocturia. These storage symptoms are often what bring the patient to the doctor.
3. Decompensation: the detrusor eventually fails, contracting weakly. The post-void residual rises, the stream weakens further, and the patient may develop chronic retention, overflow incontinence, infection and stones.
4. Upper tract damage: in some men the bladder becomes poorly compliant, storage pressure rises, and that pressure is transmitted to the ureters and kidneys, causing bilateral hydroureteronephrosis and renal impairment. This is **high-pressure chronic retention**, a surgical emergency in slow motion.

This sequence explains why storage symptoms may persist after a successful prostatectomy in a man whose bladder has been obstructed for years, and why some men with a weak, decompensated detrusor do poorly after surgery. Warn patients of this before operation.`,
        },
        {
          title: `Why patients get up at night`,
          content: `Nocturia is the most bothersome symptom for many patients and the least specific. It has three groups of causes, which the frequency volume chart separates.

| Mechanism | Examples | Clue on the chart |
|---|---|---|
| Global polyuria | Diabetes mellitus, diabetes insipidus, high fluid intake, diuretics, hypercalcaemia, lithium | High 24-hour volume day and night |
| Nocturnal polyuria | Evening fluid, alcohol or caffeine, heart failure, peripheral oedema mobilised on lying down, obstructive sleep apnoea, chronic kidney disease, loss of the nocturnal rise in vasopressin with age | More than a third of the 24-hour output produced at night in an older adult |
| Reduced bladder capacity | BPO, detrusor overactivity, high residual, bladder stone or tumour, cystitis, interstitial cystitis, radiation | Many small voids by day and night |
| Sleep disorders | Insomnia, pain, anxiety, sleep apnoea | Waking for other reasons and voiding because awake |

A man who wakes four times a night and passes a litre and a half of urine overnight does not need a prostatectomy; he needs his heart, feet, fluids, sugar and sleep looked at. Treating his prostate alone will not help.`,
        },
      ],
    },
    {
      title: `Causes and Differential Diagnosis`,
      content: `Think in terms of the anatomy: the bladder, the outlet, the nerves, and the rest of the body. The table lists the important causes of LUTS in adults.

| Site | Men | Women | Typical features |
|---|---|---|---|
| Prostate | BPE/BPO, prostate cancer, prostatitis | Not applicable | Age over 50; DRE findings; PSA |
| Bladder neck | Primary bladder neck obstruction, bladder neck stenosis after surgery | Rare | Younger men; voiding symptoms with small prostate |
| Urethra | Stricture, meatal stenosis, urethral cancer | Urethral diverticulum, stenosis | Plateau flow curve; history of infection, trauma or instrumentation |
| Bladder | OAB, detrusor underactivity, stones, carcinoma or carcinoma in situ, cystitis, schistosomiasis | OAB, cystitis, stones, carcinoma | Haematuria, dysuria, sterile pyuria |
| Pelvic floor and prolapse | Rare | Stress incontinence, pelvic organ prolapse | Leakage with cough; vaginal bulge |
| Neurological | Spinal injury, MS, Parkinson's disease, stroke, cauda equina, diabetic neuropathy | Same | Back pain, saddle anaesthesia, gait or bowel disturbance |
| Systemic | Diabetes, heart failure, CKD, sleep apnoea, high fluid intake | Same | Polyuria or nocturnal polyuria |
| Drugs | Diuretics, anticholinergics, antihistamines, decongestants, opioids, tricyclics, calcium channel blockers | Same | Onset with new medicine |
| Functional and behavioural | Habitual frequency, constipation, anxiety | Same | Normal chart volumes |`,
      subsections: [
        {
          title: `Red flags that change the pathway`,
          content: `Certain findings mean that this is not routine LUTS and needs urgent investigation, whatever the symptom score.

- **Visible or non-visible haematuria**: exclude urothelial cancer with cystoscopy and upper tract imaging, and stones.
- **A hard, nodular or asymmetric prostate on DRE, or a raised PSA**: assess for prostate cancer.
- **A palpable bladder after voiding, overflow incontinence or bedwetting in an older man**: suspect chronic retention; check creatinine and image the kidneys.
- **Raised creatinine or hydronephrosis**: high-pressure chronic retention until proven otherwise; catheterise.
- **Recurrent urinary tract infections**: look for a residual, stones or a diverticulum.
- **Bladder pain, dysuria with sterile pyuria, or storage symptoms in a smoker**: consider carcinoma in situ and tuberculosis.
- **Neurological symptoms**: back pain, saddle anaesthesia, leg weakness or bowel disturbance suggest cauda equina syndrome and need emergency imaging.
- **Weight loss, bone pain or anaemia**: consider metastatic prostate cancer.
- **LUTS in a young man**: consider stricture, prostatitis, bladder neck obstruction or neurological disease rather than BPH.`,
        },
      ],
    },
    {
      title: `The International Prostate Symptom Score`,
      content: `The IPSS is a self-administered questionnaire of eight questions. The first seven ask about symptoms over **the past month**; the eighth asks about quality of life. It was developed and validated by the Measurement Committee of the American Urological Association as the AUA Symptom Index (Barry and colleagues, J Urol 1992), and was adopted by the World Health Organization sponsored International Consultation on BPH, which added the quality of life question and the international name.

The questionnaire contains three storage questions and four voiding or emptying questions. Learn which is which: examiners ask.`,
      subsections: [
        {
          title: `The seven symptom questions`,
          content: `| Number | Domain | Question (over the past month) | Group |
|---|---|---|---|
| Q1 | Incomplete emptying | How often have you had a sensation of not emptying your bladder completely after you finished urinating? | Voiding (post-micturition) |
| Q2 | Frequency | How often have you had to urinate again less than two hours after you finished urinating? | Storage |
| Q3 | Intermittency | How often have you found you stopped and started again several times when you urinated? | Voiding |
| Q4 | Urgency | How often have you found it difficult to postpone urination? | Storage |
| Q5 | Weak stream | How often have you had a weak urinary stream? | Voiding |
| Q6 | Straining | How often have you had to push or strain to begin urination? | Voiding |
| Q7 | Nocturia | How many times did you most typically get up to urinate from the time you went to bed until the time you got up in the morning? | Storage |

For questions one to six the answers are scored as follows:

| Answer | Score |
|---|---|
| Not at all | 0 |
| Less than 1 time in 5 | 1 |
| Less than half the time | 2 |
| About half the time | 3 |
| More than half the time | 4 |
| Almost always | 5 |

Question seven is scored by the number of times: none scores 0, once scores 1, twice scores 2, three times scores 3, four times scores 4, and five or more times scores the maximum of 5 points.

The **storage subscore** is the sum of questions two, four and seven (maximum 15); the **voiding subscore** is the sum of questions one, three, five and six (maximum 20). Reporting the subscores is useful because a man with a predominantly storage pattern may need a different drug from one with a predominantly voiding pattern.`,
        },
        {
          title: `Total score and severity bands`,
          content: `The total symptom score is the sum of the seven questions and ranges from 0 to 35.

| Total IPSS | Severity | Usual implication |
|---|---|---|
| 0–7 | Mild | Usually watchful waiting with lifestyle advice, if no complications |
| 8–19 | Moderate | Discuss drug treatment if bothersome |
| 20–35 | Severe | Drug treatment or surgery, depending on bother, findings and preference |

These bands are a guide to severity and to counselling, not a rule. The decision to treat depends on how much the symptoms bother the patient, the presence of complications, the findings on examination and investigation, and the patient's own choice. A man with a score of 22 who is not bothered and has no complications may reasonably choose to wait; a man with a score of 6 who has recurrent retention needs surgery.`,
        },
        {
          title: `The quality of life question`,
          content: `The eighth question asks: **"If you were to spend the rest of your life with your urinary condition just the way it is now, how would you feel about that?"** It is scored separately, never added to the symptom total.

| Answer | Score |
|---|---|
| Delighted | 0 |
| Pleased | 1 |
| Mostly satisfied | 2 |
| Mixed: about equally satisfied and dissatisfied | 3 |
| Mostly dissatisfied | 4 |
| Unhappy | 5 |
| Terrible | 6 |

The bother score often drives the decision more than the symptom total. Record the result as, for example, "IPSS 18, QoL 4", or with subscores as "IPSS 18 (storage 9, voiding 9), QoL 4".`,
        },
        {
          title: `Uses of the IPSS`,
          content: `- **Baseline severity** at the first visit, recorded in the notes.
- **Shared decision-making**: showing the patient how severe and bothersome his symptoms are relative to others.
- **Monitoring**: repeat at each review. A fall of about 3 points or more is generally regarded as a change the patient can perceive; drug trials in BPH typically report improvements of several points over placebo.
- **Detecting progression**: a rise of 4 points or more was one of the definitions of clinical progression used in the MTOPS trial.
- **Audit and research**: comparing outcomes of different operations and drugs.
- **Phenotyping**: the storage and voiding subscores point towards bladder or outlet dominant problems.`,
        },
        {
          title: `Limitations of the IPSS`,
          content: `The IPSS is a measure, not a diagnostic test. Its main limitations are these:

- **It is not specific to the prostate or to men.** Women with LUTS score similarly to men of the same age, and men with bladder cancer, stones, strictures, OAB or diabetes may score highly. Do not use it to diagnose BPH.
- **It correlates poorly with prostate volume, flow rate and residual volume.** A high score does not prove obstruction and a low score does not exclude it.
- **It omits incontinence**, post-micturition dribble, pain and sexual function.
- **It depends on literacy, numeracy and language.** It was written in English and the response options ("less than 1 time in 5") are hard for some patients. Validated translations exist in many languages, but in a busy Nigerian clinic it is often read aloud and translated on the spot, which changes its properties.
- **It covers only the past month** and may miss episodic problems.
- **Interviewer bias**: patients may give the answer they think the doctor wants.`,
        },
        {
          title: `Alternatives and complements`,
          content: `- **Visual Prostate Symptom Score (VPSS)**: developed and validated in South Africa (van der Walt, Heyns and colleagues, 2011) for men with limited education. It uses pictograms to ask about frequency, nocturia, stream strength and quality of life. It correlates well with the IPSS and patients can complete it without help far more often. It is a practical choice for many Nigerian clinics.
- **ICIQ questionnaires** (International Consultation on Incontinence Questionnaire) such as ICIQ-MLUTS for men and ICIQ-FLUTS for women, and ICIQ-UI Short Form for incontinence; these include incontinence and bother for each symptom.
- **Overactive Bladder Symptom Score (OABSS)** for storage symptoms.
- **International Index of Erectile Function (IIEF-5)** to record sexual function before treatment, because many treatments affect erection and ejaculation.
- **The frequency volume chart** is the objective complement to any questionnaire and is essential when nocturia or frequency dominates.`,
        },
      ],
    },
    {
      title: `Clinical Assessment`,
      content: `A structured history and examination answer most questions about LUTS and identify the patients who need more than routine care.`,
      subsections: [
        {
          title: `History`,
          content: `- **The symptoms**: which ones, when they began, whether they are getting worse, and which bother the patient most. Complete the IPSS and QoL question.
- **Storage or voiding pattern**, and incontinence: urgency, stress, overflow or continuous.
- **Episodes of retention**, catheterisation and their triggers (cold, alcohol, constipation, drugs, surgery, immobility).
- **Haematuria, dysuria, fever, loin pain**, passage of stones or debris.
- **Fluid intake**: how much, what (tea, coffee, alcohol, fizzy drinks) and when, particularly in the evening.
- **Systemic disease**: diabetes, hypertension, heart failure, renal disease, sleep apnoea (snoring, daytime sleepiness), constipation.
- **Neurological history**: back pain, saddle numbness, weakness, tremor, stroke, spinal injury or surgery, diabetes with neuropathy.
- **Previous urological history**: urethritis or sexually transmitted infection (stricture), pelvic trauma, instrumentation, prostate or pelvic surgery, radiotherapy, schistosomiasis exposure.
- **Drugs**: diuretics (and their timing), anticholinergics, antihistamines and cold remedies, decongestants, opioids, tricyclics, and herbal preparations.
- **Sexual function**: erection and ejaculation, both as a comorbidity and as a baseline before treatment.
- **Family history** of prostate cancer.
- **Social circumstances**: ability to afford long-term drugs, distance from hospital, occupation and mobility.`,
        },
        {
          title: `Examination`,
          content: `- **General**: pallor, oedema, signs of uraemia, weight, cognitive state, mobility.
- **Abdomen**: palpate and percuss for a distended bladder, which is dull to percussion arising from the pelvis; ballot the kidneys; look for scars.
- **External genitalia**: phimosis, meatal stenosis, palpable urethral induration or fistula (stricture), testicular examination.
- **Digital rectal examination (DRE)**, with consent and a chaperone, ideally after voiding. Note anal tone and perianal sensation; estimate the size of the prostate (a normal adult gland is about the size of a chestnut, roughly 20 g); assess its consistency (smooth and rubbery in BPE, hard in cancer), surface (smooth or nodular), the median sulcus (preserved in BPE, often obliterated by cancer), symmetry, mobility of the rectal mucosa over it, and tenderness (prostatitis). DRE tends to underestimate the volume of large glands.
- **Focused neurological examination**: perineal (S2–S4 dermatome) sensation, anal tone, bulbocavernosus reflex, lower limb power, reflexes and gait.
- **In women**: vaginal examination for atrophy, prolapse, a urethral diverticulum or a pelvic mass, and a cough stress test.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations are chosen to exclude serious disease, to assess the bladder and upper tracts, and to plan treatment. Guidelines (EAU, AUA and NICE) differ in detail but agree on the core: every man with LUTS needs a history, symptom score, examination including DRE, and urinalysis; most need a frequency volume chart when storage symptoms dominate; and specialist tests are added when treatment beyond lifestyle advice is planned.

| Investigation | Who | What it tells you |
|---|---|---|
| Urinalysis (dipstick, with microscopy and culture if positive) | All | Infection, haematuria, glycosuria, proteinuria |
| Serum creatinine and electrolytes | Suspected retention, renal disease, before surgery; many units test all | Renal impairment from obstruction |
| Fasting glucose or HbA1c | Polyuria, nocturia, risk factors | Diabetes |
| PSA | After counselling, when a diagnosis of cancer would change management, or to estimate gland size | Cancer risk; gland volume; progression risk |
| Frequency volume chart | Storage symptoms, nocturia, before drug treatment | Polyuria, nocturnal polyuria, functional capacity |
| Uroflowmetry | Before drug or surgical treatment | Maximum flow rate and pattern |
| Post-void residual (bladder scan or ultrasound) | Before treatment, especially before antimuscarinics | Incomplete emptying, chronic retention |
| Ultrasound of kidneys, bladder and prostate | Raised creatinine, high residual, haematuria, before surgery | Hydronephrosis, stones, tumour, diverticula, prostate volume, median lobe |
| Retrograde and micturating urethrography | Suspected stricture | Site, length and number of strictures |
| Cystourethroscopy | Haematuria, suspected stricture or cancer, before some operations | Urethra, prostate configuration, bladder mucosa |
| Pressure flow urodynamics | Diagnosis unclear, young men, neurological disease, after failed surgery, before surgery when flow is not clearly reduced or residual is large | Obstruction versus detrusor underactivity; detrusor overactivity; compliance |`,
      subsections: [
        {
          title: `PSA in men with LUTS`,
          content: `PSA is a glycoprotein secreted by prostatic epithelium. It is prostate-specific, not cancer-specific: it rises with BPH, prostatitis, urinary infection, retention, catheterisation, instrumentation and, to a small degree, ejaculation and DRE.

- **Counsel before testing**: explain that a raised result may lead to MRI and biopsy, and that a normal result does not exclude cancer.
- **Avoid testing during infection or soon after retention or catheterisation**; repeat once the cause has settled, usually several weeks later.
- **Gland volume**: PSA correlates with prostate volume. A PSA above about 1.5 ng/mL suggests a gland larger than about 30–40 mL and an increased risk of progression, retention and surgery, which favours a 5-alpha reductase inhibitor.
- **5-alpha reductase inhibitors halve the PSA** after about six to twelve months; double the measured value for interpretation, and investigate any rise while on treatment.
- **Thresholds**: age-specific reference ranges and a common cut-off of 4 ng/mL are used, but practice varies; men of African descent are at higher risk of prostate cancer, which should lower your threshold for further assessment.`,
        },
        {
          title: `Frequency volume chart and bladder diary`,
          content: `The patient records the time and volume of every void, and in the fuller **bladder diary** also fluid intake, urgency and leakage episodes, for at least three days (EAU recommends a minimum of three days). A plastic jug with volume markings is all that is needed.

From the chart calculate:

- **24-hour urine output**: polyuria if over 40 mL/kg.
- **Nocturnal urine volume** (all urine produced during the sleep period including the first morning void) and the **nocturnal polyuria index** (nocturnal volume divided by 24-hour volume): above 0.33 in an older adult indicates nocturnal polyuria.
- **Maximum voided volume**: an estimate of functional bladder capacity; consistently small volumes (under about 200 mL) suggest reduced capacity from OAB, obstruction, residual urine or bladder disease.
- **Number of voids** by day and night, and the relation to fluid intake.

The chart is the single most useful test in nocturia and is cheap enough to use everywhere. A chart that shows 3.5 litres of tea and water a day explains frequency far better than any scan.`,
        },
        {
          title: `Uroflowmetry`,
          content: `The patient voids into a flowmeter in private with a comfortably full bladder, and the machine records flow rate against time.

- **A voided volume of at least 150 mL** is needed for a valid result, because flow rate depends on volume. Repeat the test if the volume is small or the trace is atypical.
- **Maximum flow rate (Qmax)**: above 15 mL/s is generally regarded as normal in men; 10–15 mL/s is equivocal; below 10 mL/s makes obstruction likely, though a weak detrusor gives the same result.
- **Pattern**: a normal curve is bell-shaped. A flattened, prolonged, low curve suggests obstruction; a long, flat **plateau** with a constant low rate is typical of urethral stricture; an intermittent, fluctuating trace suggests abdominal straining or dyssynergia; a very rapid, high "superflow" curve is seen with OAB or low outlet resistance.

The key limitation: **uroflowmetry cannot distinguish obstruction from detrusor underactivity**. A low Qmax means either the outlet is narrow or the pump is weak. Only a pressure flow study separates the two.`,
        },
        {
          title: `Post-void residual measurement`,
          content: `PVR is measured immediately after voiding by transabdominal ultrasound (or a portable bladder scanner) or, where these are not available, by in-out catheterisation with full aseptic precautions.

- There is **no universally agreed threshold**. In general a residual under about 50 mL is normal, values above 100–200 mL indicate incomplete emptying, and values above about 300 mL suggest chronic retention.
- A single reading can mislead: repeat it if it is unexpectedly high, especially if the patient voided in unfamiliar surroundings or with an over-full bladder.
- A large residual does not prove obstruction; it may reflect detrusor underactivity.
- A raised residual is a caution against antimuscarinic drugs, and many guidelines advise against them if the PVR is above about 150 mL.
- A large residual with a raised creatinine or hydronephrosis demands catheterisation.`,
        },
        {
          title: `Imaging and endoscopy`,
          content: `**Ultrasound** is the workhorse investigation in Nigerian practice because it is cheap and widely available. A transabdominal scan of the kidneys, bladder and prostate shows hydronephrosis, renal cortical thickness, bladder wall thickening and trabeculation, diverticula, stones, tumours, the residual and the prostate volume. Volume is estimated with the ellipsoid formula (length × width × height × 0.52), where 1 mL is roughly 1 g. Transrectal ultrasound is more accurate. **Intravesical prostatic protrusion** of more than 10 mm, measured on a sagittal view of a moderately full bladder, suggests a median lobe and a higher chance of obstruction and failure of medical therapy.

**Retrograde urethrography** combined with micturating cystourethrography defines the site and length of a urethral stricture and is essential before urethroplasty. **Cystourethroscopy** is indicated for haematuria, suspected stricture, suspected cancer and to assess the prostate before some procedures; it is not needed simply to diagnose BPH. **CT urography** is the standard upper tract imaging for visible haematuria where available. **Multiparametric MRI** of the prostate is used in the pathway for suspected cancer, not for routine LUTS.`,
        },
        {
          title: `Pressure flow urodynamics`,
          content: `Filling cystometry measures bladder sensation, capacity, compliance and detrusor overactivity; the voiding (pressure flow) study measures detrusor pressure at maximum flow (PdetQmax) together with Qmax. Two standard indices are used in men:

| Index | Formula | Interpretation |
|---|---|---|
| Bladder outlet obstruction index (BOOI) | PdetQmax minus twice Qmax | Above 40 obstructed; 20–40 equivocal; below 20 unobstructed |
| Bladder contractility index (BCI) | PdetQmax plus five times Qmax | Above 150 strong; 100–150 normal; below 100 weak |

Pressures are in cm H2O and flow in mL/s. High pressure with low flow means obstruction; low pressure with low flow means a weak detrusor. Urodynamics are invasive and expensive and are not needed for most men, but are recommended before surgery in men under about 50 or over 80 years, with neurological disease, when the residual is very large, when Qmax is above 10 mL/s and the diagnosis is uncertain, and after previous failed outlet surgery.`,
        },
      ],
    },
    {
      title: `Management Algorithm for Male LUTS`,
      content: `The management of male LUTS is stepwise and individualised. A practical algorithm, consistent with the EAU, AUA and NICE guidelines, is as follows.

1. Assess: history, IPSS with QoL, examination including DRE, urinalysis, and a frequency volume chart where storage symptoms or nocturia dominate.
2. Identify complications or red flags: retention, raised creatinine, hydronephrosis, recurrent infection, bladder stones, refractory haematuria, suspicious DRE or PSA, neurological disease. These go to specialist investigation and usually surgery or other definitive treatment.
3. If there are no complications and the symptoms are mild or not bothersome: watchful waiting with education, lifestyle advice and review.
4. If symptoms are bothersome: choose drug treatment according to the dominant problem. Voiding symptoms predominate: an alpha-blocker. Enlarged gland (over about 40 mL, or PSA over about 1.5 ng/mL) and risk of progression: add or use a 5-alpha reductase inhibitor. Storage symptoms persisting on an alpha-blocker with a low residual: add an antimuscarinic or beta-3 agonist. Nocturnal polyuria: treat the cause, adjust fluids and diuretics, and consider desmopressin with sodium monitoring. Coexisting erectile dysfunction: consider tadalafil.
5. Review at four to twelve weeks for alpha-blockers and antimuscarinics, and at six to twelve months for 5-alpha reductase inhibitors, repeating the IPSS and checking side effects.
6. If drugs fail, are not tolerated, or the patient prefers: offer surgery after appropriate assessment.`,
      subsections: [
        {
          title: `Watchful waiting and lifestyle advice`,
          content: `Many men with mild to moderate, non-bothersome LUTS do not deteriorate for years, and some improve. Watchful waiting is an active strategy, not neglect: it includes reassurance (particularly that the symptoms do not mean cancer, once cancer has been reasonably excluded), education and review, usually yearly.

Lifestyle measures with reasonable evidence:

- **Fluid management**: aim for 1.5–2 litres a day in a temperate climate (more in hot weather or heavy work), reduce intake in the two hours before bed, and do not restrict to the point of dehydration.
- **Reduce bladder irritants**: caffeine (coffee, tea, cola) and alcohol, especially in the evening.
- **Double voiding**: void, wait a minute, then try again, for incomplete emptying.
- **Urethral milking** for post-micturition dribble.
- **Bladder training**: gradually extend the interval between voids, using distraction and pelvic floor contraction to suppress urgency.
- **Review medicines**: change the timing of diuretics to the morning or early afternoon; stop unnecessary anticholinergics and decongestants.
- **Treat constipation**, lose weight, increase physical activity, and elevate the legs in the evening if there is dependent oedema.

Self-management programmes built on these elements have been shown to improve symptom scores and reduce the need for drugs.`,
        },
      ],
    },
    {
      title: `Drug Treatment`,
      content: `Drug treatment is the mainstay for bothersome, uncomplicated male LUTS. The doses below are standard adult oral doses; adjust for renal and hepatic function and check local formularies, because brands and availability vary in Nigeria.

| Class | Examples and usual adult dose | Onset | Main effects | Main side effects |
|---|---|---|---|---|
| Alpha-1 blockers | Tamsulosin 0.4 mg once daily; silodosin 8 mg once daily; alfuzosin 10 mg once daily (modified release); doxazosin 1 mg at night titrated to 4–8 mg; terazosin titrated | Days | Improve IPSS and Qmax; do not shrink gland or prevent progression | Dizziness, postural hypotension, asthenia, nasal congestion, ejaculatory dysfunction, intraoperative floppy iris syndrome |
| 5-alpha reductase inhibitors | Finasteride 5 mg once daily; dutasteride 0.5 mg once daily | 6–12 months | Shrink gland by about a quarter; reduce risk of retention and surgery; halve PSA | Reduced libido, erectile and ejaculatory dysfunction, gynaecomastia |
| Antimuscarinics | Oxybutynin 2.5–5 mg two or three times daily; tolterodine 2 mg twice daily (or 4 mg modified release once daily); solifenacin 5–10 mg once daily; trospium 20 mg twice daily | Weeks | Reduce urgency, frequency and urgency incontinence | Dry mouth, constipation, blurred vision, confusion in elderly; retention if residual high |
| Beta-3 agonist | Mirabegron 50 mg once daily (25 mg in moderate renal or hepatic impairment) | Weeks | Reduce storage symptoms without anticholinergic burden | Hypertension, tachycardia, headache, urinary tract infection |
| Phosphodiesterase-5 inhibitor | Tadalafil 5 mg once daily | Weeks | Improves LUTS and erectile function; little effect on Qmax | Headache, flushing, dyspepsia; contraindicated with nitrates |
| Vasopressin analogue | Desmopressin taken at bedtime (formulation-specific dose) | Days | Reduces nocturnal urine production | Hyponatraemia, especially in older people |`,
      subsections: [
        {
          title: `Alpha-blockers`,
          content: `Alpha-1 blockers are first-line for bothersome male LUTS because they work quickly and are effective whatever the prostate size. They reduce the IPSS by roughly 30–40% from baseline in trials, several points more than placebo, and improve Qmax modestly. All available agents are of broadly similar efficacy; they differ in side effects.

- **Tamsulosin and silodosin** are relatively selective for the alpha-1A receptor and cause less hypotension but more ejaculatory dysfunction (reduced or absent ejaculate).
- **Doxazosin and terazosin** need dose titration because of first-dose hypotension; take the first dose at bedtime.
- **Alfuzosin** sits between them.
- **Intraoperative floppy iris syndrome**: warn every man to tell his eye surgeon he takes an alpha-blocker before cataract surgery, and consider delaying the start of an alpha-blocker in a man whose cataract operation is planned.
- Alpha-blockers do not reduce the long-term risk of retention or surgery.
- An alpha-blocker for two to three days before trial without catheter improves the chance of voiding after acute retention (as shown with alfuzosin in the ALFAUR study).`,
        },
        {
          title: `5-alpha reductase inhibitors and combination`,
          content: `5-alpha reductase inhibitors (5-ARIs) block the conversion of testosterone to DHT, shrinking the prostate by roughly 18–28% over six to twelve months. They are effective only in enlarged glands (EAU suggests over 40 mL; others use 30 mL) and take months to work, so warn the patient not to expect an early benefit.

Their unique advantage is that they alter the natural history: they reduce the risk of acute urinary retention and of surgery. They also reduce bleeding from the prostate and are used for recurrent haematuria from BPE once cancer has been excluded.

In the large chemoprevention trials (PCPT with finasteride and REDUCE with dutasteride) these drugs reduced the overall detection of prostate cancer but were associated with a small increase in high-grade tumours, and regulators added a warning. The interpretation of this finding is still debated, but it is a further reason to assess any PSA rise on treatment carefully.

**Combination therapy** with an alpha-blocker and a 5-ARI is better than either alone in men with an enlarged prostate and moderate to severe symptoms. Two landmark trials established this:

- **MTOPS** (McConnell and colleagues, NEJM 2003): doxazosin, finasteride, the combination or placebo for about 4.5 years. Combination reduced the risk of clinical progression by about two-thirds, more than either drug alone, and finasteride (alone or combined) reduced retention and surgery.
- **CombAT** (Roehrborn and colleagues, 2010): dutasteride plus tamsulosin was superior to tamsulosin alone in reducing retention or surgery over four years (though not significantly better than dutasteride alone on that outcome), and superior to either monotherapy for symptoms.

Combination is intended for long-term use, generally more than a year. Some men can later stop the alpha-blocker once the gland has shrunk.`,
        },
        {
          title: `Treating storage symptoms and nocturia`,
          content: `**Antimuscarinics** are used for men whose storage symptoms dominate or persist despite an alpha-blocker. The concern that they cause retention in obstructed men has been overstated in trials, but caution is still needed: measure the PVR first and avoid them if it is high (above about 150 mL in many guidelines), and review the residual after starting. In older people they add to the **anticholinergic burden**, which is linked to confusion, falls and cognitive decline; oxybutynin is the most likely to cross into the brain. Avoid them in untreated narrow-angle glaucoma and myasthenia gravis.

**Mirabegron**, a beta-3 agonist, gives similar benefit to antimuscarinics without anticholinergic effects, and is often preferred in the elderly where available and affordable. Check the blood pressure before and during treatment; avoid it in severe uncontrolled hypertension.

**Desmopressin** reduces nocturnal urine production and is used for nocturnal polyuria once other causes (heart failure, diabetes, sleep apnoea, evening fluids) have been addressed. Its main risk is **hyponatraemia**, which can cause confusion, seizures and death. Check the serum sodium before starting, within the first week, at about one month and periodically thereafter, and use extra caution in men over 65 and in those with heart failure or taking diuretics. Formulations and licensed doses differ between countries and guidelines.

**Tadalafil 5 mg daily** improves LUTS and is a good choice when erectile dysfunction coexists; it must never be combined with nitrates.

**Phytotherapy** (for example saw palmetto, Serenoa repens, and African plum, Pygeum africanum) is widely used. Products are heterogeneous, and high-quality trials of saw palmetto have not shown benefit over placebo. Ask about these remedies and do not let them delay the investigation of red flags.`,
        },
      ],
    },
    {
      title: `Surgical Management`,
      content: `Surgery relieves obstruction more effectively and durably than any drug, at the cost of operative risk and long-term sexual side effects. The decision weighs the indication, the size and configuration of the gland, the state of the detrusor, the patient's fitness and preference, and the expertise and equipment available.`,
      subsections: [
        {
          title: `Indications for surgery`,
          content: `**Absolute (complication) indications** in BPO:

- Refractory or recurrent acute urinary retention (failed trial without catheter despite an alpha-blocker).
- Chronic retention with renal impairment or hydronephrosis attributable to BPO.
- Recurrent urinary tract infections due to BPO.
- Bladder stones secondary to BPO.
- Recurrent or refractory haematuria from the prostate despite 5-ARI therapy.
- Large bladder diverticula with complications, due to obstruction.

**Relative indications**: bothersome moderate to severe LUTS that have not responded to drugs, side effects of drugs that the patient will not tolerate, or a patient's informed preference for surgery over lifelong medication.

Before surgery, confirm that the problem is obstruction (by flow rate and, where indicated, urodynamics), exclude cancer and infection, assess the upper tracts and renal function, and counsel about retrograde ejaculation, incontinence and the possibility that storage symptoms will persist.`,
        },
        {
          title: `Choice of operation`,
          content: `| Procedure | Best suited to | Key points |
|---|---|---|
| Transurethral incision of the prostate (TUIP) | Glands under about 30 mL without a median lobe; young men wishing to preserve ejaculation | One or two incisions through bladder neck and prostate; less retrograde ejaculation than TURP |
| Transurethral resection of the prostate (TURP), monopolar or bipolar | Glands of about 30–80 mL | Long-standing reference standard; bipolar uses saline and largely avoids TUR syndrome |
| Open simple prostatectomy (retropubic Millin or transvesical Freyer) | Large glands over about 80 mL; coexisting bladder stones or diverticulum; where endoscopic equipment is unavailable | Enucleation of the adenoma from the surgical capsule; more blood loss and longer stay, but highly effective and durable |
| Holmium laser enucleation (HoLEP) and other enucleation techniques | Any size, including very large glands | Endoscopic equivalent of open prostatectomy; less bleeding and shorter stay; long learning curve and costly equipment |
| Photoselective vaporisation (laser) | Moderate glands; men on anticoagulants | Less bleeding; no tissue for histology |
| Minimally invasive options (prostatic urethral lift, water vapour therapy, prostatic artery embolisation) | Selected men, often wishing to preserve ejaculation | Availability limited; less durable than TURP |

In many Nigerian hospitals, **open prostatectomy** remains common because patients often present with very large glands and because endoscopic equipment, maintenance and consumables are limited. Transvesical (Freyer) prostatectomy has the advantage of allowing removal of bladder stones and inspection of the bladder at the same operation.`,
        },
        {
          title: `Complications of prostate surgery`,
          content: `| Timing | Complication | Notes |
|---|---|---|
| Intraoperative and early | Haemorrhage | Clot retention; managed with irrigation, traction on the catheter balloon, and return to theatre if persistent |
| Intraoperative and early | TUR syndrome | Absorption of hypotonic irrigating fluid (glycine or water) in monopolar TURP: dilutional hyponatraemia, hypertension then hypotension, bradycardia, confusion, visual disturbance, seizures; risk rises with long resection time and large glands |
| Early | Urinary tract infection and sepsis | Treat preoperative infection; antibiotic prophylaxis |
| Early | Failure to void after catheter removal | Often a decompensated detrusor |
| Early | Capsular perforation, rectal injury (rare) | Careful technique |
| Late | Retrograde ejaculation | Affects most men after TURP and open prostatectomy; warn before surgery |
| Late | Erectile dysfunction | Reported, less common than retrograde ejaculation |
| Late | Urinary incontinence | Usually transient urgency; stress incontinence from sphincter injury is uncommon but serious |
| Late | Urethral stricture and bladder neck contracture | Present with recurrent voiding symptoms and a plateau flow |
| Late | Regrowth of adenoma | Retreatment needed in a minority after years |

**TUR syndrome** is a favourite examination topic. Prevention: limit resection time (traditionally about an hour), keep irrigation pressure low, use bipolar resection with saline where available, and monitor sodium in long resections. Treatment: stop the operation and secure haemostasis, give oxygen, restrict fluid, give a loop diuretic for fluid overload, check serum sodium, and correct severe symptomatic hyponatraemia carefully with hypertonic saline in a high-dependency setting, avoiding over-rapid correction.`,
        },
      ],
    },
    {
      title: `Urinary Retention and Complications of Obstruction`,
      content: `Retention is the complication of LUTS that most often brings a man to hospital in Nigeria. Distinguish acute from chronic retention, and low-pressure from high-pressure chronic retention.

| Feature | Acute retention | Chronic low-pressure retention | Chronic high-pressure retention |
|---|---|---|---|
| Pain | Severe suprapubic pain | Usually painless | Usually painless |
| Volume drained | Typically under about 1 litre | Large, often over 1 litre | Large, often over 1 litre |
| Upper tracts | Normal | Usually normal | Bilateral hydronephrosis |
| Renal function | Normal | Normal | Impaired |
| Typical clue | Sudden inability to void | Large residual, overflow dribbling | Nocturnal enuresis, uraemia, hypertension |`,
      subsections: [
        {
          title: `Acute urinary retention`,
          content: `Acute retention is the painful inability to void, with a palpable, tender bladder. It may be **spontaneous** (from BPO progression) or **precipitated**: by alcohol, cold, constipation, anticholinergic or sympathomimetic drugs, general or spinal anaesthesia, immobility, pain after surgery, or urinary infection. Precipitated retention has a better chance of resolving.

Management:

1. Relieve the retention: urethral catheterisation with a 12–16 Ch Foley catheter under aseptic technique and generous lubricating anaesthetic gel. Record the volume drained; this is the most useful single number for deciding the next step.
2. If urethral catheterisation fails, do not force it. Suspect a stricture or false passage. A senior can attempt with a coudé catheter or under endoscopic guidance; otherwise insert a suprapubic catheter, provided the bladder is clearly palpable and there is no lower abdominal scar or suspicion of bladder cancer, ideally under ultrasound guidance.
3. Look for and treat precipitating factors, check urinalysis, creatinine and electrolytes.
4. Start an alpha-blocker and arrange a trial without catheter after two to three days in suitable men.
5. If the trial fails, or retention recurs, plan surgery or, in men unfit for surgery, long-term catheterisation or clean intermittent self-catheterisation.

A large drained volume (over about 1 litre) suggests acute-on-chronic retention and a lower chance of successful trial without catheter.`,
        },
        {
          title: `Chronic retention and post-obstructive diuresis`,
          content: `Chronic retention is a painless, palpable bladder with a large residual. In **high-pressure chronic retention** the raised storage pressure is transmitted to the kidneys, causing bilateral hydronephrosis and renal failure. Classic clues are bedwetting in an older man, hypertension, and features of uraemia. This needs catheterisation, monitoring and, after recovery of renal function, outlet surgery. A trial without catheter is not appropriate, because the kidneys will be damaged again.

After decompression, watch for:

- **Post-obstructive diuresis**: a physiological diuresis from accumulated salt, water and urea, sometimes worsened by a temporary tubular concentrating defect. Monitor urine output hourly, daily weight, blood pressure, and electrolytes. A diuresis of more than about 200 mL/hour for several hours is significant. Allow the patient to drink to thirst if alert; give intravenous saline if he cannot keep up or is hypovolaemic (units differ on 0.9% or 0.45% saline), usually replacing a proportion, often about half, rather than all of the output, so as not to drive the diuresis.
- **Haematuria after decompression**: from rupture of mucosal vessels; usually settles.
- **Hypotension**: from vasovagal effects or fluid loss.

There is no good evidence that slow or clamped drainage reduces haematuria or hypotension; most guidelines now advise complete drainage.

Other complications of untreated BPO include recurrent infection, bladder stones (an outlet obstruction stone in a man should prompt assessment of the prostate), bladder diverticula, haematuria and, rarely, renal failure leading to death in patients who present very late.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `LUTS are not confined to older men. The same structured approach applies, but the causes and priorities differ.`,
      subsections: [
        {
          title: `Women`,
          content: `Storage symptoms and incontinence predominate in women; voiding symptoms are less common and, when present, should raise the possibility of prolapse, a urethral diverticulum or stricture, a pelvic mass, previous continence surgery or a neurological cause.

- **Stress urinary incontinence** results from urethral hypermobility or intrinsic sphincter deficiency, often after childbirth; first-line treatment is supervised pelvic floor muscle training for at least three months.
- **OAB** is treated with bladder training, fluid advice, and then antimuscarinics or mirabegron.
- **Mixed incontinence** is treated according to the predominant component.
- **Genitourinary syndrome of menopause** (vaginal atrophy) contributes to frequency, urgency and recurrent infection; vaginal oestrogen helps.
- **Vesicovaginal fistula** causes continuous leakage and must not be mistaken for urge incontinence; it remains a significant problem after prolonged obstructed labour in West Africa.
- The IPSS can be used to quantify symptoms in women, but female-specific questionnaires such as ICIQ-FLUTS are more appropriate.`,
        },
        {
          title: `Children`,
          content: `LUTS in children are assessed using the International Children's Continence Society (ICCS) terminology. Daytime wetting, urgency, holding manoeuvres, infrequent voiding and recurrent infections are the usual complaints.

- **Constipation** is the commonest associated problem and treating it often cures the bladder symptoms (bladder and bowel dysfunction).
- **Nocturnal enuresis** is bedwetting in a child aged 5 years or older; monosymptomatic enuresis responds to reassurance, an enuresis alarm or desmopressin.
- **Posterior urethral valves** must be suspected in any boy with a poor stream, straining, a palpable bladder, urinary infection or renal impairment; they are an emergency in infancy and need catheterisation, a micturating cystourethrogram and paediatric urology care.
- **Neurogenic bladder** from spina bifida needs clean intermittent catheterisation and close upper tract surveillance.
- **Meatal stenosis** after circumcision causes a thin deflected stream.
- **Urethral stricture** after trauma or instrumentation also occurs.
- The IPSS is not validated for young children; use age-appropriate tools.`,
        },
        {
          title: `The frail elderly and neurological patients`,
          content: `In older people LUTS are multifactorial. Cognitive impairment, immobility, constipation, polypharmacy, heart failure and diabetes all contribute, and the aim is often comfort, dignity and avoiding falls at night rather than cure.

- Review all medicines and the total **anticholinergic burden**; prefer mirabegron to antimuscarinics where possible, and avoid oxybutynin.
- Use **desmopressin** with great caution, if at all, because of hyponatraemia.
- Simple measures (a urinal or commode beside the bed, night lighting, timed voiding, evening leg elevation) may reduce nocturia and prevent falls.
- In men unfit for surgery with retention, a long-term catheter (suprapubic is often preferred for comfort and to avoid urethral erosion) or intermittent catheterisation by a carer is acceptable.

In **neurological patients** (spinal cord injury, multiple sclerosis, Parkinson's disease, stroke) the priorities are to protect the upper tracts, achieve continence and prevent infection. Urodynamic assessment is usually needed before treatment, and clean intermittent self-catheterisation is the cornerstone for incomplete emptying.`,
        },
        {
          title: `Pregnancy`,
          content: `Frequency, urgency and nocturia are normal in pregnancy, caused by increased urine production and pressure from the enlarging uterus. Stress incontinence is common in late pregnancy and after delivery.

- Always exclude **urinary tract infection** with urinalysis and culture; asymptomatic bacteriuria should be treated in pregnancy because of the risk of pyelonephritis.
- **Acute urinary retention** in pregnancy is uncommon; it may occur with a retroverted, incarcerated gravid uterus at the end of the first trimester or early in the second (around 12–16 weeks), or after delivery, particularly following epidural analgesia, prolonged labour or instrumental delivery. Postpartum retention needs prompt catheterisation to avoid overdistension injury.
- Antimuscarinics, mirabegron and desmopressin are generally avoided in pregnancy; pelvic floor muscle training is safe and effective.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings and Prognosis`,
      content: `Much of the evidence on LUTS comes from settings with flowmeters, bladder scanners, urodynamics, laser equipment and affordable long-term drugs. In many Nigerian and West African hospitals none of these can be assumed. Good practice adapts the principles rather than abandoning them.`,
      subsections: [
        {
          title: `Adapting assessment and treatment`,
          content: `- **The symptom score still matters**. Use the IPSS read aloud in the patient's language, or the pictorial VPSS, and record it. It makes monitoring possible and makes your notes meaningful to the next doctor.
- **The DRE is free** and must never be omitted, because prostate cancer is common and often aggressive in African men.
- **Urinalysis and a frequency volume chart** with a marked jug cost almost nothing and answer many questions about nocturia and polyuria.
- **Ultrasound** is widely available and gives renal, bladder, residual and prostate information in one test.
- **Flow rate** can be estimated crudely by timing a measured void (volume in mL divided by time in seconds gives average flow) when no flowmeter is available; this is not a substitute for uroflowmetry but can show a grossly poor stream.
- **Drug choice is shaped by cost**. Generic tamsulosin and finasteride are the most practical long-term options. Explain clearly that a 5-ARI takes months to work, otherwise patients stop it.
- **Retention**: teach staff safe catheterisation and the danger of forcing a catheter; recognise that repeated difficult catheterisation is a major cause of iatrogenic stricture. Suprapubic catheterisation is a safe, essential skill for every surgical trainee.
- **Long-term catheter** patients need regular catheter changes, a plan for definitive treatment, and education about infection, blockage and stone formation.
- **Open prostatectomy** remains an excellent operation for large glands where endoscopic resources are lacking, and its outcomes in experienced hands are good.
- **Herbal remedies and delayed presentation** are best tackled by community education: LUTS in an older man are worth assessing early, before retention and renal damage.`,
        },
        {
          title: `Natural history and prognosis`,
          content: `The natural history of untreated male LUTS is variable. Many men remain stable for years and some improve; others progress. Factors that predict **progression**, acute retention and the need for surgery include:

- increasing age;
- higher symptom score;
- larger prostate volume (over about 30–40 mL);
- higher PSA (over about 1.5 ng/mL);
- lower Qmax;
- larger post-void residual;
- a median lobe or marked intravesical protrusion.

Men with these features are those in whom a 5-ARI, alone or in combination, offers the most long-term benefit, and in whom early surgery may be appropriate.

After surgery, most men obtain a large and durable fall in IPSS and rise in Qmax. Persistent storage symptoms after relief of obstruction are common in the first months and usually improve, but some men with long-standing detrusor overactivity or underactivity have residual symptoms. The prognosis of high-pressure chronic retention depends on how much renal function recovers after drainage, which is why early recognition is so important.`,
        },
      ],
    },
  ],

  keyPoints: [
    `LUTS are symptoms, not a diagnosis; they arise from the prostate, urethra, bladder, nerves or systemic disease, in both sexes.`,
    `Classify LUTS into storage (frequency, nocturia, urgency, incontinence), voiding (slow stream, splitting, intermittency, hesitancy, straining, terminal dribble) and post-micturition (incomplete emptying, post-micturition dribble) symptoms.`,
    `BPH is histological, BPE is clinical enlargement, BPO is obstruction due to BPE, and BOO is a urodynamic diagnosis from any cause; they overlap only partly.`,
    `BPH arises in the transition zone; most prostate cancers arise in the peripheral zone, which is left behind after prostatectomy for BPH.`,
    `The IPSS has seven symptom questions scored 0–5 (total 0–35) and a separate quality of life question scored 0–6; mild is 0–7, moderate 8–19 and severe 20–35.`,
    `The IPSS storage questions are frequency, urgency and nocturia (Q2, Q4, Q7); the voiding questions are incomplete emptying, intermittency, weak stream and straining (Q1, Q3, Q5, Q6).`,
    `Every man with LUTS needs a history, symptom score, examination including DRE, and urinalysis; the frequency volume chart is essential when storage symptoms or nocturia dominate.`,
    `A Qmax below 10 mL/s suggests obstruction but cannot distinguish it from a weak detrusor; only pressure flow urodynamics separates the two. Flow is valid only with a voided volume of at least 150 mL.`,
    `Alpha-blockers act within days and treat symptoms; 5-ARIs take six to twelve months, shrink glands over about 40 mL, halve PSA and reduce retention and surgery; combination is best for large glands with moderate to severe symptoms.`,
    `Measure the post-void residual before giving an antimuscarinic and avoid antimuscarinics when the residual is high; check serum sodium when using desmopressin.`,
    `Absolute indications for prostate surgery include refractory retention, renal impairment from BPO, recurrent infection, bladder stones and refractory haematuria.`,
    `High-pressure chronic retention presents with painless retention, bedwetting, hydronephrosis and renal impairment; catheterise, monitor for post-obstructive diuresis, and plan surgery rather than a trial without catheter.`,
  ],

  examTips: [
    `When asked to classify LUTS, use the ICS groups (storage, voiding, post-micturition) and avoid the outdated terms "irritative" and "obstructive"; say why they are misleading.`,
    `Be able to list the seven IPSS questions in order, the scoring of each, the severity bands, and that the quality of life question is scored separately from 0 to 6.`,
    `In a long case of an elderly man with LUTS, always report the IPSS and QoL, the DRE findings in a structured way (size, consistency, surface, sulcus, mucosa), the bladder after voiding, and the renal function.`,
    `Distinguish BPH, BPE, BPO and BOO crisply; examiners like the statement that BOO is a urodynamic diagnosis.`,
    `When discussing drugs, give the mechanism (alpha-1 adrenoceptors, 5-alpha reductase type 2, M3 receptors, beta-3 receptors), onset, standard dose and the key side effect of each class, and quote MTOPS or CombAT for combination therapy.`,
    `For TUR syndrome, explain the mechanism (absorption of hypotonic glycine irrigant), features, prevention and management in sequence; it is a frequent viva question.`,
    `Know the indications for surgery as two lists, absolute and relative, and match the operation to gland size.`,
  ],

  clinicalPearls: [
    `A man who wakes four times a night but produces half his daily urine overnight has nocturnal polyuria; look at his heart, feet, sugar, sleep and evening drinks before his prostate.`,
    `Bedwetting in an older man is high-pressure chronic retention until proven otherwise; feel for the bladder and check the creatinine the same day.`,
    `The DRE underestimates large glands and cannot feel a median lobe; a small-feeling prostate does not exclude obstruction.`,
    `Interpret PSA in a man on finasteride or dutasteride by doubling it, and treat any rise while on treatment as suspicious.`,
    `A plateau-shaped flow curve in a middle-aged man with a history of urethritis or a difficult catheterisation is a stricture, not BPH; get a urethrogram before any prostate procedure.`,
    `Never force a urethral catheter; a failed catheterisation in a man with a palpable bladder is an indication for a suprapubic catheter, not for repeated blind attempts.`,
    `Ask about cold remedies and antihistamines in every man presenting with acute retention; precipitated retention has a better chance of a successful trial without catheter.`,
    `Warn every man starting an alpha-blocker to tell his eye surgeon before cataract surgery, because of floppy iris syndrome.`,
  ],

  commonMistakes: [
    `Using the IPSS to diagnose BPH: it measures symptom severity in men and women and cannot identify the cause.`,
    `Adding the quality of life score to the symptom total, giving a "score out of 41".`,
    `Omitting the DRE or urinalysis in a man with LUTS, and so missing prostate cancer, infection or haematuria from a bladder tumour.`,
    `Interpreting a uroflowmetry result from a voided volume under 150 mL, or calling a low Qmax "obstruction" without considering detrusor underactivity.`,
    `Starting an antimuscarinic in an older man without measuring the post-void residual, precipitating retention or confusion.`,
    `Expecting finasteride or dutasteride to work within weeks, or prescribing them for a small gland, and so judging them a failure.`,
    `Performing a trial without catheter in a man with high-pressure chronic retention and impaired renal function.`,
    `Checking PSA immediately after an episode of retention, catheterisation or urinary infection, and alarming the patient with a falsely raised value.`,
  ],

  references: [
    `Abrams P, Cardozo L, Fall M, Griffiths D, Rosier P, Ulmsten U, et al. The standardisation of terminology of lower urinary tract function: report from the Standardisation Sub-committee of the International Continence Society. Neurourology and Urodynamics. 2002;21(2):167–178.`,
    `Barry MJ, Fowler FJ Jr, O'Leary MP, Bruskewitz RC, Holtgrewe HL, Mebust WK, Cockett AT, and the Measurement Committee of the American Urological Association. The American Urological Association symptom index for benign prostatic hyperplasia. Journal of Urology. 1992;148(5):1549–1557.`,
    `European Association of Urology. EAU Guidelines on Management of Non-neurogenic Male Lower Urinary Tract Symptoms (LUTS), incl. Benign Prostatic Obstruction (BPO). Arnhem: EAU Guidelines Office; updated annually.`,
    `Lerner LB, McVary KT, Barry MJ, et al. Management of lower urinary tract symptoms attributed to benign prostatic hyperplasia: AUA Guideline, Parts I and II. Journal of Urology. 2021;206(4).`,
    `National Institute for Health and Care Excellence. Lower urinary tract symptoms in men: management. Clinical guideline CG97. London: NICE; 2010 (updated 2015).`,
    `McConnell JD, Roehrborn CG, Bautista OM, et al. The long-term effect of doxazosin, finasteride, and combination therapy on the clinical progression of benign prostatic hyperplasia. New England Journal of Medicine. 2003;349(25):2387–2398.`,
    `Roehrborn CG, Siami P, Barkin J, et al. The effects of combination therapy with dutasteride and tamsulosin on clinical outcomes in men with symptomatic benign prostatic hyperplasia: 4-year results from the CombAT study. European Urology. 2010;57(1):123–131.`,
    `Irwin DE, Milsom I, Hunskaar S, et al. Population-based survey of urinary incontinence, overactive bladder, and other lower urinary tract symptoms in five countries: results of the EPIC study. European Urology. 2006;50(6):1306–1315.`,
    `van der Walt CL, Heyns CF, Groeneveld AE, Edlin RS, van Vuuren SP. Prospective comparison of a new visual prostate symptom score versus the international prostate symptom score in men with lower urinary tract symptoms. Urology. 2011;78(1):17–20.`,
    `Haylen BT, de Ridder D, Freeman RM, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for female pelvic floor dysfunction. Neurourology and Urodynamics. 2010;29(1):4–20.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018. Chapters on the prostate and seminal vesicles, and the urinary bladder.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, eds. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old man attends clinic with a two-year history of passing urine every hour by day, getting up three times at night, and having to rush to the toilet. His stream is good. Which statement best describes how his symptoms should be classified?`,
      options: [
        `Obstructive symptoms, implying benign prostatic obstruction`,
        `Voiding symptoms, implying detrusor underactivity`,
        `Storage symptoms, which do not by themselves identify the cause`,
        `Post-micturition symptoms, implying urethral pooling`,
        `Irritative symptoms, implying urinary tract infection`,
      ],
      correctAnswer: 2,
      explanation: `Frequency, nocturia and urgency are storage symptoms in the ICS classification. The term describes the phase of the micturition cycle affected, not the cause, which could be detrusor overactivity, BPO, infection, a bladder tumour or nocturnal polyuria. "Irritative" and "obstructive" are outdated because they wrongly imply a mechanism; storage symptoms are not always due to infection or irritation. His symptoms are not voiding symptoms (his stream is good) and not post-micturition symptoms, which are incomplete emptying and after-dribble.`,
    },
    {
      id: 'q2',
      question: `A 70-year-old man completes the IPSS. He scores 3 for incomplete emptying, 4 for frequency, 2 for intermittency, 4 for urgency, 3 for weak stream, 1 for straining and 3 for nocturia, and he answers "unhappy" on the quality of life question. How should his result be recorded?`,
      options: [
        `IPSS 20 (severe), QoL 5`,
        `IPSS 25 (severe), including QoL`,
        `IPSS 20 (moderate), QoL 5`,
        `IPSS 17 (moderate), QoL 5`,
        `IPSS 20 (severe), QoL 4`,
      ],
      correctAnswer: 0,
      explanation: `The seven symptom scores sum to 3+4+2+4+3+1+3 = 20, which falls in the severe band of 20–35. The quality of life question is scored separately from 0 (delighted) to 6 (terrible), and "unhappy" scores 5. Adding the QoL score to the total, giving 25, is a common error. A total of 20 is the bottom of the severe band, not moderate (8–19). "Mostly dissatisfied" would be 4, not "unhappy".`,
    },
    {
      id: 'q3',
      question: `A 58-year-old man has an IPSS of 16. His storage subscore is to be calculated separately because his main complaints are frequency and urgency. Which IPSS questions make up the storage subscore?`,
      options: [
        `Questions 1, 3 and 5`,
        `Questions 1, 2 and 7`,
        `Questions 3, 5 and 6`,
        `Questions 4, 6 and 7`,
        `Questions 2, 4 and 7`,
      ],
      correctAnswer: 4,
      explanation: `The storage subscore is the sum of question 2 (frequency), question 4 (urgency) and question 7 (nocturia), with a maximum of 15. The voiding subscore comprises questions 1 (incomplete emptying), 3 (intermittency), 5 (weak stream) and 6 (straining), with a maximum of 20. Options that include question 1, 3, 5 or 6 mix in voiding items. Reporting the subscores helps to choose treatment, for example adding an antimuscarinic or beta-3 agonist when storage symptoms dominate.`,
    },
    {
      id: 'q4',
      question: `A 66-year-old man with LUTS gets up four times a night. His 3-day frequency volume chart shows a mean 24-hour output of 2,100 mL, of which 900 mL is passed between going to bed and the first morning void. His voided volumes are 250–350 mL. What is the most likely explanation for his nocturia?`,
      options: [
        `Global polyuria`,
        `Nocturnal polyuria`,
        `Reduced functional bladder capacity`,
        `Detrusor overactivity`,
        `Bladder outlet obstruction`,
      ],
      correctAnswer: 1,
      explanation: `His nocturnal urine volume is 900 of 2,100 mL, a nocturnal polyuria index of about 0.43, above the 0.33 threshold for older adults, so he has nocturnal polyuria. His 24-hour output is well below 40 mL/kg (about 2.8 litres for 70 kg), so this is not global polyuria. Voided volumes of 250–350 mL indicate preserved functional capacity, arguing against reduced capacity from detrusor overactivity or obstruction. Look for heart failure, oedema, sleep apnoea and evening drinking.`,
    },
    {
      id: 'q5',
      question: `A 62-year-old man undergoes uroflowmetry. He voids 95 mL with a maximum flow rate of 8 mL/s and a flattened curve. What is the most appropriate interpretation?`,
      options: [
        `He has proven bladder outlet obstruction`,
        `He has detrusor underactivity and should not have surgery`,
        `The result is normal for his age`,
        `The test should be repeated because the voided volume is too small to interpret`,
        `He has a urethral stricture and needs a urethrogram`,
      ],
      correctAnswer: 3,
      explanation: `Flow rate depends on voided volume, and a volume of at least 150 mL is needed for a valid result. With only 95 mL, a low Qmax and flattened curve may simply reflect the small volume, so the test should be repeated with a comfortably full bladder. Even a valid low Qmax does not prove obstruction, because a weak detrusor gives the same picture; only pressure flow studies separate them. A plateau curve suggests stricture but cannot be judged on this trace.`,
    },
    {
      id: 'q6',
      question: `A 68-year-old man has severe voiding LUTS. Uroflowmetry on two occasions (voided volumes 280 and 310 mL) shows Qmax of 7 mL/s. His IPSS is 24. A pressure flow study is planned before surgery because his history suggests possible diabetic neuropathy. What is the main question this study answers?`,
      options: [
        `Whether his low flow is due to outlet obstruction or a weak detrusor`,
        `Whether his prostate is benign or malignant`,
        `The exact volume of his prostate`,
        `Whether he has upper tract dilatation`,
        `Whether he will develop retrograde ejaculation after surgery`,
      ],
      correctAnswer: 0,
      explanation: `A low Qmax may be due to obstruction (high detrusor pressure, low flow) or detrusor underactivity (low pressure, low flow). Pressure flow urodynamics distinguish them, using the bladder outlet obstruction index and contractility index. This matters here because diabetic neuropathy can cause an underactive detrusor, and outlet surgery helps such men less. Urodynamics do not diagnose cancer (PSA, DRE, MRI and biopsy do), measure prostate volume (ultrasound), assess the upper tracts, or predict ejaculatory outcome.`,
    },
    {
      id: 'q7',
      question: `A 72-year-old man has bothersome storage symptoms despite four months of tamsulosin 0.4 mg daily. He has mild cognitive impairment and his post-void residual on ultrasound is 60 mL. Which is the most appropriate additional treatment?`,
      options: [
        `Oxybutynin 5 mg three times daily`,
        `Desmopressin at bedtime without monitoring`,
        `Mirabegron 50 mg once daily, with blood pressure monitoring`,
        `Increase tamsulosin to 1.2 mg daily`,
        `Immediate TURP`,
      ],
      correctAnswer: 2,
      explanation: `Persistent storage symptoms on an alpha-blocker with a low residual justify adding a drug for storage symptoms. In an older man with cognitive impairment, a beta-3 agonist such as mirabegron avoids anticholinergic burden; blood pressure must be monitored. Oxybutynin is the antimuscarinic most likely to worsen cognition. Desmopressin treats nocturnal polyuria, not urgency, and always needs sodium monitoring. Tamsulosin is used at 0.4 mg; escalation does not treat storage symptoms. Surgery is not indicated by storage symptoms alone.`,
    },
    {
      id: 'q8',
      question: `A 65-year-old man with moderate LUTS has a smooth, firm, non-tender prostate estimated at 60 mL on transabdominal ultrasound and a PSA of 3.2 ng/mL. He wants the treatment most likely to reduce his long-term risk of acute urinary retention and surgery. Which is the best choice?`,
      options: [
        `Tamsulosin alone`,
        `Tadalafil 5 mg daily`,
        `Solifenacin 5 mg daily`,
        `Saw palmetto extract`,
        `Combination of an alpha-blocker and a 5-alpha reductase inhibitor`,
      ],
      correctAnswer: 4,
      explanation: `In a man with an enlarged gland (over about 40 mL), a PSA over about 1.5 ng/mL and moderate symptoms, combination therapy gives the best symptom relief and reduction in progression. MTOPS and CombAT showed that 5-ARI-containing regimens reduce retention and surgery, which alpha-blockers alone do not. Tadalafil improves symptoms, not progression. Solifenacin treats storage symptoms and does not alter the gland. Saw palmetto has not been shown superior to placebo in high-quality trials.`,
    },
    {
      id: 'q9',
      question: `A 63-year-old man has been taking finasteride 5 mg daily for two years for BPE. His PSA before treatment was 2.4 ng/mL. His current PSA is 2.2 ng/mL. What is the most appropriate interpretation?`,
      options: [
        `Normal; finasteride lowers PSA so no action is needed`,
        `Suspicious; the PSA has not halved as expected, the adjusted value is about 4.4 ng/mL, and he needs assessment`,
        `Reassuring; the PSA has fallen slightly`,
        `The finasteride has failed and should be switched to dutasteride`,
        `The result is invalid because PSA cannot be measured on finasteride`,
      ],
      correctAnswer: 1,
      explanation: `5-ARIs halve the PSA after six to twelve months. On treatment his PSA should have fallen to about 1.2 ng/mL; a value of 2.2 corresponds to about 4.4 ng/mL off treatment, a failure to fall as expected, which should prompt a check of adherence, DRE and assessment for prostate cancer. Treating the measured value at face value, or calling a small fall reassuring, misses this. PSA remains interpretable on 5-ARIs if doubled, and the value says nothing about drug failure.`,
    },
    {
      id: 'q10',
      question: `A 75-year-old man is brought to the emergency department unable to pass urine for 12 hours after taking an over-the-counter cold remedy containing pseudoephedrine and chlorphenamine. He has a tender, palpable bladder. Urethral catheterisation drains 750 mL. What is the most appropriate next step?`,
      options: [
        `Schedule TURP on the next elective list`,
        `Remove the catheter immediately and observe`,
        `Start finasteride and remove the catheter in one week`,
        `Stop the cold remedy, start an alpha-blocker, and plan a trial without catheter after two to three days`,
        `Insert a suprapubic catheter for long-term drainage`,
      ],
      correctAnswer: 3,
      explanation: `This is precipitated acute retention: pseudoephedrine increases bladder neck tone (alpha-agonist) and chlorphenamine is anticholinergic. The drained volume of 750 mL is below the level suggesting chronic retention. Stopping the drug, starting an alpha-blocker and attempting a trial without catheter after two to three days gives a good chance of voiding. Surgery is for failed or recurrent retention. Immediate removal without an alpha-blocker is less likely to succeed, finasteride takes months to act, and long-term suprapubic drainage is unnecessary.`,
    },
    {
      id: 'q11',
      question: `A 69-year-old man presents with three months of bedwetting and tiredness. He has a painless, dull, distended bladder to the umbilicus. Serum creatinine is 380 µmol/L, and ultrasound shows bilateral hydronephrosis. A urethral catheter drains 2.4 litres. What is the most appropriate plan?`,
      options: [
        `Trial without catheter after 48 hours on tamsulosin`,
        `Continuous catheter drainage, hourly urine output and electrolyte monitoring, then definitive outlet surgery once renal function stabilises`,
        `Clamp the catheter after every 500 mL to prevent haematuria`,
        `Immediate haemodialysis and catheter removal`,
        `Start desmopressin to control the bedwetting`,
      ],
      correctAnswer: 1,
      explanation: `Painless retention, nocturnal enuresis, renal impairment and bilateral hydronephrosis indicate high-pressure chronic retention. Management is catheter drainage, close monitoring for post-obstructive diuresis with fluid replacement as needed, and outlet surgery once renal function has recovered or stabilised. A trial without catheter is inappropriate because the kidneys would be damaged again. Clamping has no proven benefit and most guidelines advise complete drainage. Dialysis is not first-line once obstruction is relieved. Desmopressin would be dangerous.`,
    },
    {
      id: 'q12',
      question: `Six hours after catheterisation for chronic retention, a 71-year-old man has passed 350, 400, 380, 420, 390 and 410 mL in successive hours. He is alert and drinking. Blood pressure is 118/70 mmHg lying and 96/60 mmHg standing. What is the most appropriate management?`,
      options: [
        `Clamp the catheter to reduce the output`,
        `Give furosemide to clear retained fluid`,
        `Replace the entire hourly output with intravenous 5% dextrose`,
        `Restrict fluids to 1 litre a day`,
        `Encourage oral intake and give intravenous saline to replace part of the output, monitoring electrolytes and weight`,
      ],
      correctAnswer: 4,
      explanation: `An output over about 200 mL/hour for several hours with a postural fall in blood pressure indicates significant post-obstructive diuresis with volume depletion. He should drink to thirst and receive intravenous saline replacing a proportion of output, with monitoring of electrolytes, weight and blood pressure. Replacing every millilitre perpetuates the diuresis, and 5% dextrose risks hyponatraemia. Clamping does not stop the physiological diuresis, furosemide worsens depletion, and fluid restriction is dangerous in a hypovolaemic patient.`,
    },
    {
      id: 'q13',
      question: `A 45-year-old man has a poor stream, straining and post-void dribble. He had urethral discharge treated "with injections" in his twenties and a difficult catheterisation after a road traffic accident. His prostate feels normal. Uroflowmetry shows Qmax 6 mL/s with a long, flat, box-shaped trace. Which investigation should come next?`,
      options: [
        `Retrograde urethrography with micturating cystourethrography`,
        `Transrectal ultrasound-guided prostate biopsy`,
        `Pressure flow urodynamics`,
        `Serum PSA`,
        `Start tamsulosin and review in three months`,
      ],
      correctAnswer: 0,
      explanation: `A plateau (box-shaped) flow curve in a younger man with previous urethritis and traumatic catheterisation strongly suggests urethral stricture. Retrograde urethrography with micturating cystourethrography defines the site, length and number of strictures and guides treatment (urethrotomy or urethroplasty). Prostate biopsy and PSA address cancer, which is unlikely with a normal gland. Urodynamics are not needed when the anatomy explains the obstruction. An alpha-blocker does not treat a fixed stricture and would delay diagnosis.`,
    },
    {
      id: 'q14',
      question: `A 67-year-old man with moderate LUTS has a hard, irregular nodule in the left lobe of his prostate with an obliterated median sulcus. His IPSS is 15 and his PSA is pending. What is the most appropriate approach?`,
      options: [
        `Treat as BPH with tamsulosin and review in six months`,
        `Book a TURP to relieve his symptoms and obtain tissue`,
        `Refer urgently on the suspected prostate cancer pathway, with PSA and further assessment such as MRI and biopsy`,
        `Repeat the DRE in a year if PSA is normal`,
        `Start finasteride to shrink the nodule`,
      ],
      correctAnswer: 2,
      explanation: `A hard, irregular nodule with loss of the median sulcus is suspicious of prostate cancer whatever the PSA, and men of African descent are at higher risk. He needs urgent assessment with PSA and, where available, MRI and targeted biopsy. Treating the LUTS as BPH would delay diagnosis. TURP is not a diagnostic tool for peripheral zone cancer, which lies outside the transition zone. A normal PSA does not exclude cancer when DRE is abnormal, and finasteride is not a cancer treatment.`,
    },
    {
      id: 'q15',
      question: `A 70-year-old man is starting tamsulosin 0.4 mg daily for bothersome voiding LUTS. He mentions he is on the waiting list for cataract surgery next month. What is the most important advice?`,
      options: [
        `Take tamsulosin in the morning to avoid nocturia`,
        `Expect the drug to take six months to work`,
        `Stop tamsulosin if he develops a dry mouth`,
        `Tell the eye surgeon he is taking an alpha-blocker, and consider delaying the start of tamsulosin until after the cataract operation`,
        `Avoid all fluids after midday`,
      ],
      correctAnswer: 3,
      explanation: `Alpha-blockers, especially tamsulosin, cause intraoperative floppy iris syndrome, which complicates cataract surgery. The surgeon must be told so the technique can be adapted; many advise delaying the start of the alpha-blocker until after a planned cataract operation. Alpha-blockers act within days, not months (that is 5-ARIs). Dry mouth is an antimuscarinic side effect. Severe fluid restriction risks dehydration, and the timing advice offered does not address the real hazard.`,
    },
    {
      id: 'q16',
      question: `A 76-year-old man with nocturnal polyuria (no heart failure, normal glucose) is started on desmopressin at bedtime. Five days later he is confused and has a seizure. Which investigation is most urgent?`,
      options: [
        `Serum calcium`,
        `CT urogram`,
        `Post-void residual measurement`,
        `PSA`,
        `Serum sodium`,
      ],
      correctAnswer: 4,
      explanation: `Desmopressin is an antidiuretic that can cause water retention and hyponatraemia, particularly in men over 65. Confusion and seizures within the first week strongly suggest severe hyponatraemia, so serum sodium is the most urgent test; desmopressin should be stopped and the hyponatraemia corrected carefully. Sodium should be checked before starting, within the first week and at about one month. Calcium, PSA, residual volume and CT urography do not explain an acute encephalopathy after starting desmopressin.`,
    },
    {
      id: 'q17',
      question: `A 74-year-old man on long-term tamsulosin and finasteride has had two failed trials without catheter after acute retention. Ultrasound shows a 140 mL prostate with a large median lobe and two 2 cm bladder stones. He is fit for surgery. The hospital has no holmium laser. Which operation is most appropriate?`,
      options: [
        `Open transvesical (Freyer) prostatectomy with removal of the stones`,
        `Transurethral incision of the prostate`,
        `Long-term suprapubic catheter`,
        `Prostatic urethral lift`,
        `Monopolar TURP with a two-hour resection`,
      ],
      correctAnswer: 0,
      explanation: `Refractory retention and bladder stones are absolute indications for surgery. For a very large gland (over about 80 mL) without laser enucleation, open prostatectomy is appropriate, and the transvesical approach lets the surgeon remove the stones and inspect the bladder at the same time. TUIP is for glands under about 30 mL without a median lobe. A long monopolar resection of 140 mL risks TUR syndrome and bleeding. A urethral lift is unsuitable for median lobes and large glands. Long-term catheterisation is for unfit patients.`,
    },
    {
      id: 'q18',
      question: `Fifty minutes into a monopolar TURP under spinal anaesthesia using glycine irrigation, a 72-year-old man becomes restless and confused, complains of blurred vision, and his blood pressure rises then falls with a heart rate of 48/min. What is the most likely cause?`,
      options: [
        `Capsular perforation with extravasation causing pain`,
        `High spinal block`,
        `Anaphylaxis to the antibiotic prophylaxis`,
        `TUR syndrome from absorption of hypotonic irrigating fluid`,
        `Hypoglycaemia`,
      ],
      correctAnswer: 3,
      explanation: `Confusion, visual disturbance, hypertension followed by hypotension and bradycardia during monopolar TURP with glycine irrigation are classic features of TUR syndrome: absorption of hypotonic fluid causing dilutional hyponatraemia and fluid overload, with glycine toxicity affecting vision. Management is to stop the procedure, secure haemostasis, check sodium, give oxygen and diuretics for overload, and correct severe hyponatraemia carefully. High spinal block causes hypotension with bradycardia but not visual symptoms. Anaphylaxis causes hypotension with tachycardia and rash.`,
    },
    {
      id: 'q19',
      question: `A 39-year-old man has had weak stream and hesitancy for two years. He has no history of urethritis or trauma. DRE reveals a small, smooth prostate. Qmax is 8 mL/s with a voided volume of 320 mL, and the urethrogram is normal. Which condition is most likely, and which test confirms it?`,
      options: [
        `BPH; confirmed by transrectal ultrasound`,
        `Primary bladder neck obstruction; confirmed by video urodynamics`,
        `Prostate cancer; confirmed by PSA`,
        `Overactive bladder; confirmed by frequency volume chart`,
        `Urethral stricture; confirmed by uroflowmetry`,
      ],
      correctAnswer: 1,
      explanation: `Voiding LUTS in a young man with a small prostate, low flow and a normal urethrogram suggest primary bladder neck obstruction or another functional cause such as dysfunctional voiding or detrusor underactivity. Video urodynamics confirm high-pressure, low-flow voiding with failure of the bladder neck to open. BPH is unlikely at 39 with a small gland. PSA cannot confirm cancer. OAB causes storage symptoms. A stricture has been excluded by the normal urethrogram, and uroflowmetry cannot confirm any specific diagnosis.`,
    },
    {
      id: 'q20',
      question: `A 60-year-old man asks why his consultant does not simply rely on his IPSS of 26 to recommend prostate surgery. Which statement about the IPSS is most accurate?`,
      options: [
        `A score of 20 or more is an absolute indication for prostatectomy`,
        `The IPSS correlates closely with prostate volume and maximum flow rate`,
        `The IPSS measures symptom severity and bother but cannot identify the cause of the symptoms`,
        `The IPSS is valid only in men with a proven enlarged prostate`,
        `The IPSS includes questions on incontinence and sexual function`,
      ],
      correctAnswer: 2,
      explanation: `The IPSS quantifies the severity of LUTS and, with the QoL question, their bother; it does not diagnose the cause, and women and men with bladder disease score similarly to men with BPO. It correlates poorly with prostate volume, flow rate and residual volume. A high score is not an absolute indication for surgery; those are complications such as refractory retention or renal impairment. The IPSS omits incontinence and sexual function, and it is not restricted to men with an enlarged prostate.`,
    },
    {
      id: 'q21',
      question: `A 68-year-old farmer from a rural community who cannot read is referred with LUTS. The clinic wants a validated, self-completed measure of his symptom severity that he can use at follow-up visits without an interpreter. Which tool is most appropriate?`,
      options: [
        `The Visual Prostate Symptom Score`,
        `The IIEF-5 questionnaire`,
        `The IPSS read aloud by a relative`,
        `A single question on stream strength`,
        `The bladder outlet obstruction index`,
      ],
      correctAnswer: 0,
      explanation: `The Visual Prostate Symptom Score uses pictograms for frequency, nocturia, stream strength and quality of life. It was validated in South Africa against the IPSS, correlates well with it, and men with limited education complete it unaided far more often. Reading the IPSS aloud through a relative introduces bias and is not self-completion. The IIEF-5 measures erectile function. A single question is not validated for severity. The BOOI is a urodynamic index, not a symptom measure.`,
    },
    {
      id: 'q22',
      question: `A 77-year-old man with BPE has persistent storage symptoms. He is considered for an antimuscarinic. Which finding most strongly argues against starting one?`,
      options: [
        `An IPSS storage subscore of 11`,
        `A prostate volume of 45 mL`,
        `Nocturia three times a night`,
        `A history of controlled hypertension`,
        `A post-void residual of 280 mL`,
      ],
      correctAnswer: 4,
      explanation: `Antimuscarinics reduce detrusor contractility and can precipitate retention in a man who is already emptying poorly. Many guidelines advise against them when the post-void residual exceeds about 150 mL, so a residual of 280 mL is a strong contraindication and suggests he needs assessment for chronic retention. A high storage subscore and nocturia are reasons to consider treatment, not contraindications. A 45 mL prostate favours adding a 5-ARI. Controlled hypertension is more relevant to mirabegron than to antimuscarinics.`,
    },
    {
      id: 'q23',
      question: `A 6-year-old boy is brought to the clinic with a weak stream, straining and recurrent febrile urinary tract infections. His bladder is palpable after voiding and his creatinine is mildly raised. What is the most likely diagnosis?`,
      options: [
        `Monosymptomatic nocturnal enuresis`,
        `Overactive bladder`,
        `Posterior urethral valves`,
        `Bladder and bowel dysfunction due to constipation`,
        `Benign prostatic hyperplasia`,
      ],
      correctAnswer: 2,
      explanation: `A boy with a poor stream, straining, a palpable bladder after voiding, febrile infections and renal impairment has bladder outlet obstruction, and posterior urethral valves are the most important cause. He needs catheter drainage, a micturating cystourethrogram and paediatric urology care. Enuresis and OAB do not cause retention or renal impairment. Constipation-related bladder and bowel dysfunction is common but rarely causes a palpable bladder with raised creatinine. BPH does not occur in children.`,
    },
    {
      id: 'q24',
      question: `A 64-year-old man with moderate LUTS asks whether he should start medication. His IPSS is 10, QoL score 1 ("pleased"), DRE shows a smooth 25 mL gland, urinalysis is normal, PVR is 30 mL and creatinine is normal. Which management is most appropriate?`,
      options: [
        `Start combination tamsulosin and dutasteride`,
        `Watchful waiting with lifestyle advice and review`,
        `Arrange pressure flow urodynamics`,
        `Offer TURP`,
        `Start oxybutynin`,
      ],
      correctAnswer: 1,
      explanation: `His symptoms are moderate but not bothersome (QoL 1), he has no complications, a small benign-feeling gland, a low residual and normal investigations. Watchful waiting with education, fluid and caffeine advice, bladder training and review is appropriate, and many such men remain stable. Combination therapy is for enlarged glands with bothersome symptoms; a 5-ARI is ineffective in a 25 mL gland. Urodynamics and surgery are not indicated. Oxybutynin is not justified without bothersome storage symptoms.`,
    },
    {
      id: 'q25',
      question: `A 73-year-old man in acute retention arrives at a district hospital. Two attempts at urethral catheterisation by a nurse have failed with bleeding from the meatus. His bladder is clearly palpable to above the umbilicus and he has no abdominal scars. No urologist is available. What is the most appropriate next step?`,
      options: [
        `Repeated urethral attempts with a stiffer, larger catheter`,
        `Refer to a centre 200 km away without draining the bladder`,
        `Give intravenous furosemide`,
        `Insert a suprapubic catheter under aseptic technique, ideally with ultrasound guidance`,
        `Prescribe tamsulosin and observe for spontaneous voiding`,
      ],
      correctAnswer: 3,
      explanation: `Failed catheterisation with meatal bleeding suggests a stricture or false passage. Further forceful attempts risk worsening urethral trauma and causing a stricture. With a clearly palpable bladder, no lower abdominal scar and no suspicion of bladder cancer, a suprapubic catheter is safe and effective, ideally inserted under ultrasound guidance. Transferring a man in painful retention without drainage is unsafe. Furosemide increases bladder distension. Tamsulosin alone will not relieve established acute retention.`,
    },
  ],
};

export default article;
