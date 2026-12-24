import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Male Factor Infertility: Evaluation and Management`,

  overview: `Infertility is one of the commonest reasons a couple seeks hospital care in Nigeria, and in our setting the woman is almost always the first, and often the only, partner to be investigated. Yet in roughly half of all infertile couples the man contributes to the problem, and in a substantial minority he is the sole cause. A woman may undergo tubal surgery, repeated hysterosalpingograms, laparoscopy and ovulation induction for years before anyone asks her husband for a semen sample. That sequence wastes time, money and the most precious resource in reproductive medicine, which is the female partner's age. The surgeon, the urologist and the general practitioner who understand male factor infertility can shorten that journey dramatically.

Male infertility is also a window on a man's general health. A low sperm count may be the first sign of a pituitary tumour, a chromosomal disorder, testicular cancer, uncontrolled diabetes, anabolic steroid abuse or the after-effects of an untreated sexually transmitted infection. The evaluation of the man is therefore never simply "get a semen analysis and refer for IVF": it is a structured clinical assessment that looks for treatable causes, for conditions that threaten life, and for genetic problems that could be passed on to children.

This lecture is written for students on the Surgery 2 posting, house officers and junior residents preparing for the WACS and NPMCN Part I (membership) examinations. It begins with definitions and epidemiology, including what is genuinely known for Nigeria and West Africa. It then revises the anatomy and physiology of the male reproductive tract and the hypothalamic–pituitary–testicular axis, because nearly every investigation and treatment makes sense only in that light. The causes are classified into pretesticular, testicular and post-testicular groups, with tables. The clinical evaluation, the semen analysis (interpreted against the WHO 2021 manual), hormone profiles, genetic tests and imaging are then covered in detail, followed by step-by-step algorithms for the commonest presentations: abnormal semen parameters, azoospermia and low-volume ejaculate. Medical treatment, the surgical operations (varicocele repair, reconstruction of obstruction, sperm retrieval) and assisted reproduction are described with their indications and complications. The lecture closes with prognosis, special groups (adolescents, men facing cancer treatment, men with sickle cell disease, the older man) and the realities of practice in a resource-limited setting such as ours.`,

  learningObjectives: [
    `Define infertility, primary and secondary infertility, and the semen terms azoospermia, oligozoospermia, asthenozoospermia, teratozoospermia and aspermia.`,
    `Describe the anatomy of the male reproductive tract and the hypothalamic–pituitary–testicular axis, and use them to explain the pattern of hormone results in each class of male infertility.`,
    `Classify the causes of male infertility into pretesticular, testicular and post-testicular groups and name the important causes in each, including those common in Nigeria.`,
    `Take a focused fertility history and perform a complete genital examination, including orchidometry, palpation of the vasa and grading of varicocele.`,
    `Instruct a patient on semen collection, and interpret a semen analysis against the WHO 2021 reference limits, recognising their limitations.`,
    `Distinguish obstructive from non-obstructive azoospermia using clinical findings, FSH, testicular volume and ejaculate volume, and select the right genetic tests.`,
    `Outline the medical, surgical and assisted reproductive options for male infertility, with their indications, expected results and complications.`,
    `Explain why exogenous testosterone must never be given to a man who wishes to father a child, and how to counsel men on fertility preservation before cancer treatment.`,
    `Adapt the evaluation and management of male infertility to a resource-limited setting without abandoning the essential steps.`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `**Infertility** is a disease of the reproductive system defined by failure to achieve a clinical pregnancy after 12 months or more of regular unprotected sexual intercourse (WHO and the International Committee for Monitoring Assisted Reproductive Technology). Evaluation is started earlier, after 6 months, when the female partner is 35 years or older, or at once when there is an obvious problem such as a history of bilateral undescended testes, known azoospermia, chemotherapy or a woman with amenorrhoea.

**Primary infertility** means the couple have never achieved a pregnancy together. **Secondary infertility** means that there has been at least one previous pregnancy, whatever its outcome, but the couple cannot conceive again. For the man, it is useful to record whether he has ever fathered a pregnancy with any partner, because previous paternity suggests that a congenital cause is unlikely and points towards an acquired problem such as varicocele, infection, medication or a vasectomy.

**Male factor infertility** is present when an abnormality in the male partner (in the semen, in sexual or ejaculatory function, or in the reproductive tract) is judged to contribute to the couple's failure to conceive. It is a description of the couple's problem, not a diagnosis in itself: the clinician must go on to find the cause.

**Subfertility** is often used interchangeably, and is arguably more accurate, because most affected men are not sterile; they simply have a reduced monthly probability of conception.`,
      subsections: [
        {
          title: `Semen terminology`,
          content: `The terms below follow the WHO manual. They describe the ejaculate; they do not explain why it is abnormal.

| Term | Meaning |
|---|---|
| Normozoospermia | All parameters at or above the reference limits |
| Oligozoospermia | Sperm concentration or total sperm number below the reference limit |
| Asthenozoospermia | Progressive motility below the reference limit |
| Teratozoospermia | Normal forms below the reference limit |
| Oligoasthenoteratozoospermia (OAT) | All three abnormalities together |
| Cryptozoospermia | No sperm in the fresh sample, a few found after centrifugation |
| Azoospermia | No sperm in the ejaculate, even after centrifugation of the pellet |
| Aspermia | No ejaculate at all (no antegrade fluid) |
| Hypospermia | Semen volume below the reference limit |
| Necrozoospermia | Low proportion of live sperm with high immotility |
| Leukocytospermia | More than 1 million peroxidase-positive white cells per mL |
| Haemospermia | Blood in the ejaculate |

**Azoospermia** must be confirmed on at least two samples, each examined after centrifugation, before it is accepted. It affects about 1% of all men and roughly 10–15% of infertile men.`,
        },
        {
          title: `Obstructive versus non-obstructive azoospermia`,
          content: `This is the single most important distinction in the azoospermic man.

- **Obstructive azoospermia (OA)**: sperm production in the testis is normal or near normal, but sperm cannot reach the ejaculate because of a blockage in the epididymis, vas deferens or ejaculatory ducts. Testes are usually of normal size and FSH is usually normal.
- **Non-obstructive azoospermia (NOA)**: the testis produces no sperm or too few to reach the ejaculate. It includes primary testicular failure (high FSH, small testes) and secondary failure from gonadotrophin deficiency (low FSH and LH).

The distinction determines everything that follows: obstruction can often be reconstructed or bypassed with high sperm retrieval rates, whereas NOA may only be overcome by microsurgical sperm extraction with ICSI, and sometimes not at all.`,
        },
        {
          title: `Global epidemiology`,
          content: `Infertility is common everywhere, but its causes, and the share attributed to men, differ between regions and depend heavily on whether men are examined at all.

The WHO estimated in 2023 that about one in six people of reproductive age worldwide experiences infertility at some time in their life, with broadly similar lifetime prevalence in high-income and in low- and middle-income countries. Couple-based studies attribute the problem to a male factor alone in roughly 20–30% of couples and to a combined male and female factor in a further 20–30%, so that the man contributes in about half. These are approximations; the true male contribution is under-recorded wherever men are not routinely examined.

Male infertility has several notable features globally:

- Most cases (perhaps 30–40% in specialist series) remain **idiopathic** after full evaluation.
- **Varicocele** is the commonest correctable finding, present in about 15% of the general male population, about 35% of men with primary infertility and a higher proportion of men with secondary infertility.
- Genetic causes (chromosomal abnormalities, Y chromosome microdeletions, CFTR mutations) together explain a significant fraction of severe oligozoospermia and azoospermia.
- There has been long-running debate about a decline in sperm counts in some populations over recent decades; the data are contested and influenced by methods of semen analysis, so they should not be quoted as settled fact.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Sub-Saharan Africa has long been described as having a distinctive pattern of infertility. The WHO multicentre study reported by Cates and colleagues in 1985 found that infection-related infertility (tubal damage in women, and post-infective damage in men) was far more prominent in Africa than in other regions, a pattern often called the "infertility belt". Secondary infertility is also proportionally more common.

Nigerian hospital-based series from teaching hospitals across the country consistently report that a male factor is found in a large share of infertile couples, comparable with or exceeding global estimates, and that abnormal semen analysis is frequently the first abnormality found once the man is tested. The causes that recur in Nigerian and West African reports include:

- **Post-infective obstruction and testicular damage** after gonorrhoea, chlamydia and other urethritis, often self-treated with drugs bought from patent medicine stores, leading to epididymitis and epididymal obstruction.
- **Varicocele**, which is common, often large, and often presented late.
- **Iatrogenic injury** to the vas or testicular blood supply during inguinal herniorrhaphy, hydrocelectomy or orchidopexy, particularly when operations were done in childhood or by inexperienced hands.
- **Late or absent orchidopexy** for undescended testes.
- **Mumps orchitis** in post-pubertal men in a population where mumps vaccination is not part of the routine national schedule.
- **Genitourinary tuberculosis and schistosomiasis**, which can involve the epididymis, seminal vesicles and prostate.
- **Sickle cell disease**, which is associated with hypogonadism, reduced semen quality, priapism and erectile dysfunction, and whose treatment with hydroxyurea can further depress spermatogenesis.
- **Lifestyle and occupational factors**: heat exposure (drivers, welders, bakers), alcohol, smoking, and increasingly the use of anabolic steroids and testosterone obtained without prescription.

Precise national prevalence figures for each cause do not exist, and local series differ in their methods, so quote local data qualitatively unless you are citing a specific study. Equally important is the social context: in many communities infertility is still blamed on the woman, men may refuse to provide semen, and couples may spend years with traditional and spiritual healers before reaching a hospital. These factors shape how we must counsel and investigate.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `Every investigation in male infertility tests one link in a chain that runs from the hypothalamus to the urethral meatus. A clear picture of that chain makes the interpretation of results almost automatic.`,
      subsections: [
        {
          title: `The testis`,
          content: `The adult testis measures about 4.5–5.1 cm in length, with a volume of about 15–25 mL. Roughly 80–90% of its volume is made up of seminiferous tubules, so a testis with failed spermatogenesis is small and often soft. This is why testicular volume is such a useful clinical marker.

- **Seminiferous tubules** contain germ cells at every stage of development, supported by **Sertoli cells**. Sertoli cells respond to FSH and to intratesticular testosterone, nourish developing germ cells, form the blood–testis barrier with their tight junctions, and secrete **inhibin B**, which feeds back to suppress FSH. When germ cells are lost, inhibin B falls and FSH rises; a raised FSH is therefore a marker of damaged spermatogenesis.
- **Leydig cells** lie in the interstitium between tubules. They respond to LH by producing testosterone. Intratesticular testosterone concentrations are many times higher than serum concentrations, and it is this local testosterone that drives spermatogenesis.
- The testis lies in the scrotum at about 2–4 °C below core body temperature. This is maintained by the thin scrotal skin with no subcutaneous fat, the dartos and cremaster muscles, and the **pampiniform plexus**, whose veins surround the testicular artery and cool arterial blood by countercurrent heat exchange. Raised scrotal temperature, as in varicocele, cryptorchidism, fever or occupational heat, impairs spermatogenesis.`,
        },
        {
          title: `Spermatogenesis`,
          content: `Spermatogenesis proceeds from spermatogonia (stem cells on the basement membrane) through primary and secondary spermatocytes (meiosis) to round spermatids, which then undergo spermiogenesis to become elongated spermatozoa. The whole process takes roughly 64–74 days, and transit through the epididymis takes a further 10–14 days or so.

The clinical consequences are important:

- A semen sample reflects what happened to the testis about two to three months earlier. A febrile illness, such as severe malaria, can depress the count for that period and then recover.
- After any treatment, whether stopping a drug, repairing a varicocele or starting gonadotrophins, the semen should not be reassessed for at least three months, and the full effect may take six months or longer.
- Toxic exposures (chemotherapy, radiotherapy) kill dividing germ cells first; if the stem cells survive, recovery may take years.`,
        },
        {
          title: `The excurrent ducts and accessory glands`,
          content: `Sperm leave the seminiferous tubules through the rete testis and efferent ductules into the **epididymis**, a single coiled tube about 5–6 metres long packed into the head, body and tail. In the epididymis sperm acquire progressive motility and the ability to fertilise. The tail of the epididymis and the vas deferens store sperm.

The **vas deferens** runs in the spermatic cord, through the inguinal canal, leaves the cord at the deep ring, crosses the external iliac vessels, passes over the ureter near the bladder ("water under the bridge") and joins the duct of the **seminal vesicle** to form the **ejaculatory duct**, which traverses the prostate to open on the verumontanum in the prostatic urethra.

The ejaculate is made up mainly of accessory gland secretions:

| Source | Approximate share of volume | Characteristic contents | pH |
|---|---|---|---|
| Testis and epididymis | About 5% | Spermatozoa | Neutral |
| Seminal vesicles | About 65–75% | Fructose, semenogelin (coagulation) | Alkaline |
| Prostate | About 20–30% | Citric acid, zinc, acid phosphatase, PSA (liquefaction) | Acidic |
| Bulbourethral glands | Small | Pre-ejaculate mucus | Alkaline |

This table explains a classic pattern: if the seminal vesicles are absent or their ducts obstructed (CBAVD, ejaculatory duct obstruction), the ejaculate is low in volume, acidic, contains no fructose and contains no sperm.`,
        },
        {
          title: `The hypothalamic–pituitary–testicular axis`,
          content: `The hypothalamus secretes **gonadotrophin-releasing hormone (GnRH)** in pulses into the portal circulation. Pulsatility is essential: continuous GnRH (or a long-acting GnRH agonist) suppresses rather than stimulates the pituitary. GnRH drives the anterior pituitary to release:

- **LH**, which stimulates Leydig cells to make testosterone.
- **FSH**, which, together with intratesticular testosterone, stimulates Sertoli cells to support spermatogenesis.

Testosterone (partly after conversion to oestradiol) feeds back on the hypothalamus and pituitary to suppress LH and FSH. Inhibin B feeds back specifically on FSH. Prolactin in excess inhibits GnRH pulsatility.

This explains the most important single rule in andrology: **exogenous testosterone suppresses LH and FSH, the testis stops making its own testosterone, intratesticular testosterone falls and spermatogenesis fails**. Testosterone is a male contraceptive, not a fertility drug.

Ejaculation is a spinal reflex. **Emission** (deposition of semen into the posterior urethra, with closure of the bladder neck) is under sympathetic control from T10–L2 via the hypogastric nerves. **Expulsion** (rhythmic contraction of the bulbospongiosus and pelvic floor) is under somatic control from S2–S4 via the pudendal nerve. Loss of sympathetic tone, as in diabetes, after retroperitoneal lymph node dissection or with alpha-blockers, causes retrograde ejaculation or failure of emission.`,
        },
      ],
    },
    {
      title: `Aetiology and Classification`,
      content: `The traditional and still most useful classification is anatomical: **pretesticular** (endocrine, the testis is normal but is not stimulated), **testicular** (primary failure of spermatogenesis) and **post-testicular** (sperm are produced but cannot reach the egg because of obstruction, ejaculatory or sexual dysfunction, or sperm dysfunction). A practical clinical addition is the category of **idiopathic** infertility, in which no cause is found despite full evaluation.

| Category | Hormone pattern | Testes | Examples |
|---|---|---|---|
| Pretesticular | Low or inappropriately normal LH, FSH and testosterone | Small, soft | Kallmann syndrome, pituitary tumour, hyperprolactinaemia, anabolic steroids, opioids |
| Testicular | High FSH (often high LH), low or normal testosterone | Small (often) | Klinefelter syndrome, Y microdeletion, cryptorchidism, mumps orchitis, chemotherapy, varicocele |
| Post-testicular | Normal FSH, LH and testosterone | Normal size | CBAVD, post-infective epididymal obstruction, vasectomy, ejaculatory duct obstruction, retrograde ejaculation |`,
      subsections: [
        {
          title: `Pretesticular causes`,
          content: `These cause **hypogonadotrophic hypogonadism** (secondary hypogonadism). They are uncommon, accounting for a small percentage of infertile men, but they matter because they are among the most treatable.

- **Congenital**: Kallmann syndrome (GnRH deficiency with anosmia or hyposmia, caused by failure of GnRH neurones to migrate with the olfactory neurones; mutations in genes such as ANOS1, previously KAL1, and FGFR1), and normosmic idiopathic hypogonadotrophic hypogonadism. Associated features of Kallmann syndrome include cleft lip or palate, unilateral renal agenesis, synkinesis (mirror movements) and dental agenesis.
- **Acquired pituitary disease**: pituitary adenomas (especially prolactinomas), craniopharyngioma, pituitary surgery or radiotherapy, head injury, apoplexy, infiltrative disease (haemochromatosis, sarcoidosis, histiocytosis) and tuberculosis.
- **Hyperprolactinaemia**: prolactinoma, and drugs such as dopamine antagonists (metoclopramide, haloperidol, risperidone and other antipsychotics), as well as hypothyroidism and chronic renal failure.
- **Exogenous hormones**: testosterone and anabolic steroids (now a leading cause in young men who attend gyms), high-dose glucocorticoids, oestrogens, and progestogens.
- **Opioids**, which suppress GnRH.
- **Systemic illness and nutrition**: severe obesity (aromatase in fat converts testosterone to oestradiol, which suppresses gonadotrophins), uncontrolled diabetes, chronic liver or kidney disease, starvation, extreme exercise and critical illness.
- **Congenital adrenal hyperplasia**, in which excess adrenal androgens suppress gonadotrophins and testicular adrenal rest tumours may develop.`,
        },
        {
          title: `Testicular causes`,
          content: `These cause **primary testicular failure** (hypergonadotrophic hypogonadism, or isolated failure of spermatogenesis with normal testosterone).

- **Chromosomal**: Klinefelter syndrome (47,XXY and mosaics), the commonest genetic cause of NOA; 46,XX testicular disorder of sex development (SRY translocated to an X chromosome, always azoospermic); balanced translocations and Robertsonian translocations (more often associated with oligozoospermia and recurrent miscarriage).
- **Y chromosome microdeletions** of the azoospermia factor (AZF) regions AZFa, AZFb and AZFc.
- **Developmental**: cryptorchidism (unilateral or bilateral), testicular dysgenesis, anorchia.
- **Varicocele**, which damages the testis through heat, venous stasis, reflux of adrenal and renal metabolites, hypoxia and oxidative stress.
- **Infection**: mumps orchitis after puberty (orchitis complicates roughly a fifth to a third of post-pubertal mumps and is bilateral in a minority, commonly quoted as 15–30%), bacterial epididymo-orchitis, tuberculosis, HIV.
- **Trauma and torsion**, with loss of one testis or damage to both through an immune or vascular mechanism.
- **Gonadotoxic treatment**: alkylating agents (cyclophosphamide, procarbazine, busulfan), cisplatin, radiotherapy to the pelvis or testis, and hydroxyurea.
- **Systemic disease**: sickle cell disease, cirrhosis, chronic renal failure.
- **Environmental and lifestyle**: heat, smoking, heavy alcohol use, pesticides and heavy metals; the evidence for most environmental toxins in humans is weak but plausible.
- **Testicular cancer**, which is more common in infertile men, and germ cell neoplasia in situ, which is found in a small proportion of testicular biopsies in men with severe infertility.
- **Idiopathic** testicular failure, in which a growing number of single-gene causes are being identified.`,
        },
        {
          title: `Post-testicular causes`,
          content: `**Obstruction** of the excurrent ducts:

- **Epididymal obstruction**: the commonest site of acquired obstruction in our setting, usually after gonococcal or chlamydial epididymitis, or tuberculosis. Also follows trauma, previous scrotal surgery (hydrocelectomy, spermatocele excision) and congenital disconnection of the epididymis from the testis.
- **Vasal obstruction**: vasectomy, iatrogenic injury during inguinal hernia repair (particularly with mesh, and in children), and **congenital bilateral absence of the vas deferens (CBAVD)**. CBAVD accounts for about 1–2% of infertile men and a larger share of men with obstructive azoospermia. Most men with CBAVD carry at least one CFTR mutation; it is regarded as a mild genital form of cystic fibrosis.
- **Ejaculatory duct obstruction**: congenital midline (Müllerian or utricular) cysts, calculi, post-infective or post-surgical stenosis.
- **Young syndrome**: obstructive azoospermia from thick inspissated secretions in the epididymis with chronic sinusitis and bronchiectasis.

**Ejaculatory dysfunction**: retrograde ejaculation (diabetes, alpha-blockers, bladder neck surgery including transurethral resection of the prostate, retroperitoneal lymph node dissection), anejaculation (spinal cord injury, multiple sclerosis, psychological), and premature ejaculation severe enough to prevent intravaginal ejaculation.

**Sexual dysfunction**: erectile dysfunction, low coital frequency, poor timing of intercourse in relation to ovulation, and the use of lubricants that are toxic to sperm.

**Sperm dysfunction**: antisperm antibodies (after vasectomy reversal, trauma, torsion or infection), primary ciliary dyskinesia (Kartagener syndrome, immotile sperm with situs inversus and bronchiectasis), globozoospermia and other structural defects, and male accessory gland infection.`,
        },
      ],
    },
    {
      title: `Varicocele in Detail`,
      content: `Varicocele is the abnormal dilatation and tortuosity of the veins of the pampiniform plexus. Because it is the commonest correctable abnormality in infertile men, and because it is the male infertility topic examiners ask most often in surgery, it deserves its own section.`,
      subsections: [
        {
          title: `Anatomy and pathogenesis`,
          content: `About 90% of clinical varicoceles are left-sided; true isolated right varicoceles are uncommon and bilateral disease is found in a significant minority when men are examined carefully. The left predominance is explained by:

- The left testicular vein is longer and enters the left renal vein at a right angle, so the hydrostatic column is taller and flow is less favourable.
- The left renal vein may be compressed between the aorta and the superior mesenteric artery (the "nutcracker" effect).
- Valves in the left testicular vein are more often absent or incompetent.
- The right testicular vein enters the inferior vena cava obliquely.

A varicocele of sudden onset in an older man, a right-sided varicocele alone, or one that does not decompress on lying down should raise suspicion of a retroperitoneal mass (for example a left renal tumour with renal vein thrombus, or a right-sided tumour compressing the vena cava). Such a patient needs abdominal imaging.

The mechanisms by which varicocele damages spermatogenesis include raised scrotal temperature, venous stasis and hypoxia, reflux of renal and adrenal metabolites, oxidative stress and increased sperm DNA fragmentation. The damage can be progressive: the affected testis may lose volume over time, which is the main reason for considering repair in adolescents.`,
        },
        {
          title: `Clinical grading`,
          content: `Examine the patient standing, in a warm room, first at rest and then during a Valsalva manoeuvre. Then lay him down and confirm that the veins empty.

| Grade (Dubin and Amelar) | Findings |
|---|---|
| Subclinical | Not palpable or visible; detected only on ultrasound or Doppler |
| Grade I (small) | Palpable only during Valsalva |
| Grade II (moderate) | Palpable at rest, not visible |
| Grade III (large) | Visible through the scrotal skin at rest ("bag of worms") |

On ultrasound, veins larger than about 3 mm in diameter with reversal of flow on Valsalva are generally accepted as abnormal, though the cut-offs differ between societies. Ultrasound is useful when examination is difficult (obesity, a tight scrotum, previous surgery), but treatment decisions in infertility are made on **clinical** varicoceles; repairing subclinical varicoceles has not been shown to improve fertility.`,
        },
        {
          title: `Indications for repair`,
          content: `Current EAU and AUA/ASRM guidance broadly agree that varicocele repair should be offered when all of the following apply:

1. The couple are trying to conceive and have documented infertility.
2. The varicocele is palpable (clinical).
3. The man has one or more abnormal semen parameters (or raised sperm DNA fragmentation, in some guidelines).
4. The female partner has normal fertility or a potentially correctable cause, and her age allows time for the benefit to appear.

Repair is **not** recommended for men with normal semen, for subclinical varicoceles, or as a routine step when the couple will anyway need IVF or ICSI for a female factor. When the woman is older, it may be wiser to proceed directly to assisted reproduction, because semen improvement after repair takes three to six months or more.

Meta-analyses show that repair of clinical varicocele in men with abnormal semen improves sperm concentration and motility in most men, and there is moderate evidence of improved natural pregnancy rates, although the trials are heterogeneous. In men with NOA and a clinical varicocele, repair may lead to the return of a few sperm to the ejaculate in a minority, and may improve sperm retrieval; this remains a matter of debate. Other indications include testicular pain attributable to the varicocele and, in adolescents, a persistent loss of testicular volume on the affected side.`,
        },
        {
          title: `Methods of repair`,
          content: `| Technique | Approach | Recurrence | Hydrocele | Comment |
|---|---|---|---|---|
| Microsurgical subinguinal or inguinal varicocelectomy | Small groin incision, operating microscope, preserve artery and lymphatics | Lowest (about 1–2%) | Lowest (under 1%) | Regarded as the gold standard |
| Open inguinal (Ivanissevich) without microscope | Inguinal canal, ligation of veins | Higher | Higher | Widely done where microscopes are not available |
| Retroperitoneal high ligation (Palomo) | Above the internal ring, mass ligation of vessels | Low in children, higher in adults | Higher, as lymphatics are divided | Common in children |
| Laparoscopic ligation | Transperitoneal | Variable | Higher unless lymphatics are spared | Requires general anaesthesia and laparoscopic skills |
| Percutaneous embolisation or sclerotherapy | Via the femoral or jugular vein | Moderate | Very low | Needs interventional radiology; radiation exposure |

The principles of an open repair are to identify and ligate all dilated internal spermatic and external spermatic (cremasteric) veins, to preserve the testicular artery (identified by its pulsation, ideally with a micro-Doppler), and to preserve the lymphatics so as to avoid a post-operative hydrocele. Gubernacular veins may be delivered and ligated if the testis is delivered.

Complications include hydrocele (the commonest after non-microsurgical repair), recurrence or persistence, testicular artery injury with atrophy (rare but serious, especially if the vasal artery has also been damaged by previous surgery), wound infection, haematoma and genitofemoral or ilioinguinal nerve injury. Semen analysis is repeated about three and six months after repair.`,
        },
      ],
    },
    {
      title: `Clinical Evaluation of the Male Partner`,
      content: `Every man in an infertile couple deserves a full history and examination by a clinician, not just a semen analysis ordered by phone. The EAU and AUA/ASRM guidelines both recommend that the male and female partners be evaluated at the same time, because the female partner's age and fertility status determine how much time is available.`,
      subsections: [
        {
          title: `History`,
          content: `**Fertility and sexual history**

- Duration of infertility, previous contraception, and any pregnancy the man has fathered with this or another partner.
- Female partner's age, menstrual history and any previous investigations.
- Coital frequency, knowledge of the fertile window, erectile function, ejaculation (premature, delayed, absent, painful, low volume, cloudy urine afterwards), libido, and the use of lubricants.

**Developmental and childhood history**

- Undescended testes, age at orchidopexy and whether one or both sides were affected.
- Inguinal hernia or hydrocele repair in childhood, which may have damaged the vas.
- Timing of puberty: delayed or absent puberty suggests hypogonadotrophic hypogonadism or Klinefelter syndrome.
- Sense of smell (anosmia in Kallmann syndrome).

**Medical and surgical history**

- Mumps after puberty, with testicular swelling.
- Sexually transmitted infections, urethral discharge, epididymitis, and how they were treated.
- Tuberculosis, schistosomiasis, sickle cell disease, diabetes, renal or liver disease.
- Chronic cough, sinusitis or bronchiectasis (CFTR disease, Young syndrome, primary ciliary dyskinesia).
- Cancer and its treatment; retroperitoneal, pelvic, bladder neck or scrotal surgery; spinal injury.
- Scrotal trauma or torsion.

**Drugs and exposures**

- Testosterone, anabolic steroids, "body-building" supplements and herbal "power" remedies.
- Opioids, alpha-blockers (tamsulosin), 5-alpha-reductase inhibitors (finasteride), antipsychotics, sulfasalazine, cimetidine, spironolactone, chemotherapy, hydroxyurea.
- Smoking, alcohol, cannabis and other recreational drugs.
- Occupation and heat: long-distance driving, welding, bakery and furnace work, frequent hot baths, laptops on the lap, tight underwear.
- Recent fever (for example severe malaria) within the previous three months.

**Family history**

- Infertility, cystic fibrosis, hypogonadism, or consanguinity.`,
        },
        {
          title: `Physical examination`,
          content: `Examine the patient in a warm, private room, with a chaperone where appropriate.

**General examination**

- Height, weight, body mass index and waist circumference.
- Body habitus: eunuchoid proportions (arm span exceeding height by more than 5 cm, long legs) suggest pre-pubertal hypogonadism such as Klinefelter syndrome.
- Secondary sexual characteristics: facial, axillary and pubic hair, voice, muscle mass.
- Gynaecomastia (Klinefelter syndrome, oestrogen excess, liver disease, drugs, testicular tumour).
- Signs of anabolic steroid use: acne, marked muscularity, small testes.
- Visual fields (pituitary tumour), sense of smell, thyroid, signs of chronic liver or renal disease.

**Genital examination**

1. Inspect the penis for hypospadias, chordee, phimosis, urethral discharge and Peyronie plaques. An abnormally placed meatus may deposit semen outside the vagina.
2. Examine the testes with the patient lying and standing. Note their position, consistency and any mass. Measure volume with a Prader orchidometer or with calipers or ultrasound. A volume under about 15 mL is small; a small firm testis of a few millilitres strongly suggests Klinefelter syndrome, whereas small soft testes suggest hypogonadotrophic hypogonadism or post-pubertal damage. On ultrasound, volume is estimated as length × width × height × 0.52 (the ellipsoid formula); some centres use 0.71 (the Lambert formula), which agrees better with orchidometer readings, so state which you used.
3. Palpate each epididymis along its length. Fullness and induration of the head or body suggest obstruction; craggy or beaded epididymis suggests tuberculosis; absence of the body and tail occurs in CBAVD.
4. Palpate each vas deferens between thumb and finger above the testis. **Failure to feel the vasa is diagnostic of CBAVD** in a man with low-volume azoospermia. Look for vasectomy defects or granulomas.
5. Examine the spermatic cords standing, at rest and with Valsalva, for varicocele, and grade it.
6. Examine the inguinal regions for hernia and scars.
7. Perform a digital rectal examination when ejaculatory duct obstruction, prostatitis or a midline cyst is suspected, or in the older man.`,
        },
      ],
    },
    {
      title: `Semen Analysis and its Interpretation`,
      content: `Semen analysis is the cornerstone of male infertility evaluation, but it is not a test of fertility. It measures the quantity and quality of sperm in one sample; many men with values below the reference limits father children naturally, and some men with normal values are infertile. It must be performed in a laboratory that follows the WHO manual, and the result must be interpreted together with the clinical picture and the female partner's fertility.`,
      subsections: [
        {
          title: `Collecting the sample`,
          content: `Poor collection is the commonest cause of a misleading result in practice. Give the patient clear instructions, in writing if possible.

- Abstain from ejaculation for **2–7 days** before the sample.
- Collect the entire ejaculate by masturbation into a clean, wide-mouthed, non-toxic container supplied by the laboratory. The first part of the ejaculate is the richest in sperm, so losing it gives a falsely low count.
- Ordinary condoms and lubricants are spermicidal and must not be used. Where masturbation is unacceptable for religious or cultural reasons, special non-toxic seminal collection condoms can be used during intercourse; coitus interruptus is unreliable because the first fraction is often lost.
- Collect at the laboratory if possible. If collected at home, deliver the sample within about one hour, kept close to body temperature (for example inside a shirt pocket), and avoid extremes of heat or cold.
- Record the abstinence period, the time of collection, any spillage, and any recent illness or medication.

At least **two samples** should be examined when the first is abnormal, because semen parameters vary considerably within the same man. The traditional advice is to repeat after at least a few weeks; when the first sample shows azoospermia or severe abnormality, the repeat can be arranged sooner. Remember that a recent fever can depress the count for up to three months.`,
        },
        {
          title: `WHO 2021 reference limits`,
          content: `The WHO 2021 manual (sixth edition) gives lower reference limits, derived as the fifth centile of values from men whose partners conceived within 12 months. Values below these limits are found in 5% of fertile men; they are not cut-offs for infertility.

| Parameter | WHO 2021 lower reference limit (fifth centile) | WHO 2010 value for comparison |
|---|---|---|
| Semen volume | 1.4 mL | 1.5 mL |
| Sperm concentration | 16 million per mL | 15 million per mL |
| Total sperm number | 39 million per ejaculate | 39 million per ejaculate |
| Total motility (progressive plus non-progressive) | 42% | 40% |
| Progressive motility | 30% | 32% |
| Vitality (live sperm) | 54% | 58% |
| Normal forms (strict criteria) | 4% | 4% |
| pH | 7.2 or higher (consensus value) | 7.2 or higher |
| Peroxidase-positive leucocytes | Under 1 million per mL (consensus value) | Under 1 million per mL |

Examiners may ask for either edition, so know both and say which you are quoting. The 2021 manual also emphasises that semen parameters form a continuum: the lower the values, the lower the probability of natural conception, but there is wide overlap between fertile and infertile men. It discourages using a single parameter in isolation and recommends that results are interpreted alongside the clinical findings.`,
        },
        {
          title: `Patterns and what they suggest`,
          content: `| Pattern | Likely explanations | Next step |
|---|---|---|
| Azoospermia, normal volume, normal pH | NOA or obstruction in the epididymis or vas | FSH, testosterone, testicular volume; genetics |
| Azoospermia, low volume (under 1.4 mL), acidic pH, no fructose | CBAVD or ejaculatory duct obstruction | Palpate vasa, TRUS, CFTR testing, renal ultrasound |
| Low volume, sperm present, or no ejaculate | Retrograde ejaculation, incomplete collection, partial ejaculatory duct obstruction, hypogonadism | Post-ejaculatory urine, testosterone, TRUS |
| Severe oligozoospermia (under 5 million per mL) | Testicular failure, genetic causes, varicocele, hormone deficiency | Hormones, karyotype, Y microdeletion |
| Isolated asthenozoospermia | Varicocele, antisperm antibodies, infection, prolonged abstinence, ciliary defects, collection problems | Repeat sample, MAR test, vitality test, examine for varicocele |
| Necrozoospermia | Infection, heat, toxins, epididymal dysfunction | Vitality test, look for infection |
| Leukocytospermia | Accessory gland infection or inflammation, smoking | Culture and urethral swab for STI; treat specific infection |
| Isolated teratozoospermia | Often of uncertain significance | Rarely an indication for treatment by itself |

A total motile sperm count (volume multiplied by concentration multiplied by the proportion of progressively motile sperm) is a practical way of summarising a sample when planning assisted reproduction.`,
        },
        {
          title: `Additional semen tests`,
          content: `- **Post-ejaculatory urinalysis**: in a man with low-volume or absent ejaculate, the finding of sperm in a centrifuged urine sample voided after orgasm confirms retrograde ejaculation.
- **Seminal fructose**: absent in CBAVD and complete ejaculatory duct obstruction, because the seminal vesicles are absent or blocked.
- **Vitality testing** (eosin–nigrosin or hypo-osmotic swelling): distinguishes dead sperm from live immotile sperm; important when motility is very low.
- **Antisperm antibody testing** (mixed antiglobulin reaction or immunobead test): considered significant when a large proportion (commonly 50% or more) of motile sperm are coated; indicated in isolated asthenozoospermia or sperm agglutination.
- **Peroxidase staining** for leucocytes, and semen culture where infection is suspected.
- **Sperm DNA fragmentation** tests (such as SCSA, TUNEL, the sperm chromatin dispersion test): may help in couples with recurrent pregnancy loss or repeated failure of assisted reproduction; their routine use is not agreed and guidelines differ.`,
        },
      ],
    },
    {
      title: `Endocrine, Genetic and Imaging Investigations`,
      content: `Further investigations are guided by the semen result and the clinical findings. They are not all needed in every man.`,
      subsections: [
        {
          title: `Hormone profile`,
          content: `A hormonal evaluation, at minimum FSH and early-morning total testosterone, is indicated in men with abnormal semen (particularly concentration under about 10 million per mL), impaired sexual function or clinical signs of hypogonadism. Add LH, prolactin and oestradiol as indicated. Testosterone should be measured in the morning (roughly between 7 and 11 a.m.) and a low value repeated before it is acted on.

| Condition | FSH | LH | Testosterone | Prolactin |
|---|---|---|---|---|
| Normal | Normal | Normal | Normal | Normal |
| Hypogonadotrophic hypogonadism | Low | Low | Low | Normal or high (if prolactinoma) |
| Primary testicular failure (e.g. Klinefelter) | High | High | Low or normal | Normal |
| Isolated spermatogenic failure (e.g. Sertoli cell only, AZF deletion) | High | Normal | Normal | Normal |
| Obstructive azoospermia | Normal | Normal | Normal | Normal |
| Exogenous testosterone or anabolic steroids | Low | Low | High, normal or low depending on agent | Normal |
| Androgen insensitivity | Normal or high | High | High | Normal |

An FSH above the upper reference limit, combined with small testes, strongly suggests NOA. A frequently quoted study found that an FSH above about 7.6 IU/L together with a testicular long axis under about 4.6 cm predicted NOA in most azoospermic men. A normal FSH, however, does not exclude NOA: men with maturation arrest may have normal FSH and normal-sized testes. In men with low testosterone and low or normal LH, measure prolactin and consider pituitary imaging. Thyroid function, glucose and HbA1c are useful in selected men.`,
        },
        {
          title: `Genetic testing`,
          content: `| Test | Indication | Why it matters |
|---|---|---|
| Karyotype | NOA, or oligozoospermia (EAU: under 10 million per mL; AUA/ASRM uses a stricter threshold, tied to raised FSH or testicular atrophy), and couples with recurrent pregnancy loss | Detects Klinefelter syndrome, translocations and 46,XX males |
| Y chromosome microdeletion (AZFa, b, c) | NOA or severe oligozoospermia (thresholds differ: under 5 million per mL in EAU guidance; AUA/ASRM uses a lower count threshold, so check the current edition) | Predicts the chance of sperm retrieval; deletions are inherited by sons |
| CFTR mutation analysis | CBAVD, unilateral absence of the vas, or idiopathic epididymal obstruction; test the female partner as well | Risk of a child with cystic fibrosis |
| Gene panels and others | Selected cases (Kallmann genes, primary ciliary dyskinesia) | Mainly in specialist centres |

Interpretation of Y microdeletions:

- **Complete deletion of AZFa or AZFb** (or AZFb plus c): the chance of finding sperm at surgery is essentially nil, so sperm retrieval is not advised; the couple should be counselled about donor sperm or adoption.
- **AZFc deletion**: the commonest; men may have severe oligozoospermia or NOA, and sperm can be retrieved by micro-TESE in a substantial proportion (often quoted around half or more). Any son conceived by ICSI will inherit the deletion and is likely to be infertile, so genetic counselling is essential.

Genetic counselling should be offered whenever an abnormality is found, and ideally before ICSI in any man with severe male factor infertility.`,
        },
        {
          title: `Imaging and testicular biopsy`,
          content: `**Scrotal ultrasound** is useful to confirm a clinically uncertain varicocele, to measure testicular volume accurately, and to look for testicular masses, microlithiasis, epididymal dilatation (obstruction) and hydrocele. Because infertile men have a higher risk of testicular cancer, many centres scan routinely; any solid intratesticular lesion requires urological assessment with tumour markers.

**Transrectal ultrasound (TRUS)** is indicated in a man with low-volume, acidic, azoospermic or severely oligozoospermic ejaculate and palpable vasa. Findings that suggest ejaculatory duct obstruction include dilated seminal vesicles (anteroposterior diameter over about 15 mm), dilated ejaculatory ducts (over about 2.3 mm), a midline prostatic cyst or calcification. Seminal vesicle aspiration showing many sperm supports the diagnosis.

**Renal ultrasound** is advised in men with unilateral vasal agenesis, and in men with CBAVD who do not carry CFTR mutations, because of the association with ipsilateral renal agenesis.

**Pituitary MRI** is indicated in hypogonadotrophic hypogonadism or significantly raised prolactin.

**Testicular biopsy** is now rarely performed as a purely diagnostic test. When surgery is undertaken in an azoospermic man, it should be combined with sperm extraction and cryopreservation, so that the patient does not need a second operation. Histology may show normal spermatogenesis (obstruction), hypospermatogenesis, maturation arrest, Sertoli cell only pattern, tubular sclerosis, or germ cell neoplasia in situ.`,
        },
      ],
    },
    {
      title: `Management Algorithms`,
      content: `Management is guided by three questions: is there a specific treatable cause, what is the female partner's age and fertility status, and what does the couple want and can they afford? The following stepwise algorithms cover the commonest presentations.`,
      subsections: [
        {
          title: `Initial approach for every couple`,
          content: `1. Evaluate both partners together and early; establish the woman's age, ovulation and tubal status.
2. Take a full history and examine the man, including the vasa and the cords.
3. Obtain a semen analysis following WHO methods; repeat if abnormal.
4. Correct general factors at once: stop smoking, reduce alcohol, lose weight if obese, stop anabolic steroids and testosterone, review medications, avoid scrotal heat, treat systemic illness, and advise intercourse every one to two days during the fertile window.
5. Order hormones, genetic tests and imaging according to the semen pattern.
6. Treat any specific cause (hormone deficiency, varicocele, obstruction, infection, ejaculatory dysfunction).
7. If no treatable cause is found, or if the female partner's age demands it, proceed to assisted reproduction matched to the severity of the male factor.
8. Look for and address health conditions revealed by the work-up, such as testicular cancer, pituitary tumour, diabetes or a genetic syndrome.`,
        },
        {
          title: `Algorithm for azoospermia`,
          content: `1. Confirm azoospermia on two centrifuged samples.
2. Check semen volume and pH.
3. If volume is low and pH acidic: palpate the vasa. Absent vasa mean CBAVD; arrange CFTR testing for both partners, renal ultrasound in selected men, and sperm retrieval (MESA, PESA or TESA) with ICSI. Palpable vasa suggest ejaculatory duct obstruction; arrange TRUS and consider transurethral resection of the ejaculatory ducts or sperm retrieval.
4. If volume is normal: measure FSH, LH and testosterone and assess testicular volume.
5. Normal FSH and normal testes suggest obstruction of the epididymis or vas. Options are microsurgical reconstruction (vasovasostomy or vasoepididymostomy) or sperm retrieval with ICSI.
6. Low FSH, LH and testosterone indicate hypogonadotrophic hypogonadism; look for the cause (prolactin, MRI, drugs) and treat with gonadotrophins or a dopamine agonist.
7. Raised FSH and small testes indicate NOA; arrange karyotype and Y microdeletion testing, counsel the couple, and offer micro-TESE with ICSI unless complete AZFa or AZFb deletion is present. Donor sperm and adoption should be discussed in every case.`,
        },
        {
          title: `Algorithm for oligozoospermia and asthenozoospermia`,
          content: `1. Repeat the semen analysis, reviewing collection technique and abstinence.
2. Look for and remove reversible factors (heat, drugs, smoking, recent illness, anabolic steroids).
3. If concentration is under about 10 million per mL, measure FSH and testosterone and consider a karyotype; if under about 5 million per mL, add Y microdeletion testing (thresholds differ between guidelines).
4. Examine for clinical varicocele and repair it if the criteria are met and the female partner's age allows.
5. Look for infection (leukocytospermia, urethritis, prostatitis) and treat specific organisms; do not give repeated empirical antibiotics.
6. In isolated asthenozoospermia, consider antisperm antibodies, vitality testing and primary ciliary dyskinesia.
7. Choose assisted reproduction according to the severity: timed intercourse or IUI for mild male factor, IVF for moderate, ICSI for severe male factor or when previous IVF fertilisation has failed.`,
        },
      ],
    },
    {
      title: `Medical Treatment`,
      content: `Medical therapy is highly effective for a small group of men with hormonal causes and has limited, uncertain benefit for the large group with idiopathic infertility. Avoid the temptation to prescribe empirically for every abnormal semen result.`,
      subsections: [
        {
          title: `Hypogonadotrophic hypogonadism`,
          content: `This is the most rewarding condition in male infertility, because spermatogenesis can be induced in most men.

- **Human chorionic gonadotrophin (hCG)** acts like LH, stimulating Leydig cells to raise intratesticular testosterone. A commonly used regimen is 1,500–2,500 IU by subcutaneous or intramuscular injection two to three times a week, adjusted to keep serum testosterone in the normal range.
- **FSH** (recombinant FSH or human menopausal gonadotrophin) is added, typically 75–150 IU by subcutaneous injection three times a week, if the man remains azoospermic after several months of hCG alone, and from the start in men with congenital disease and very small testes.
- **Pulsatile GnRH** by a subcutaneous pump is an alternative for hypothalamic disease, but is rarely available.
- Response takes time: sperm usually appear within 6–12 months but may take up to two years. Men with larger initial testicular volume and those who had some pubertal development respond better; previous cryptorchidism predicts a poorer response.
- Once sperm appear, they can be cryopreserved, and natural conception is often possible even with low counts.

Testosterone replacement can be used to virilise these men when they are not seeking fertility, but must be stopped and replaced by gonadotrophins when fertility is desired. Regimens and doses vary between centres; follow local endocrinology protocols.`,
        },
        {
          title: `Hyperprolactinaemia and other endocrine causes`,
          content: `- **Prolactinoma**: dopamine agonists are first-line treatment. Cabergoline is usually started at 0.25–0.5 mg orally once or twice a week and titrated to normalise prolactin; bromocriptine is a cheaper alternative given daily in divided doses but is less well tolerated. Macroadenomas need visual field monitoring and endocrine and neurosurgical input.
- **Drug-induced hyperprolactinaemia**: change the offending drug where safe to do so, in discussion with the prescriber.
- **Hypothyroidism** and **congenital adrenal hyperplasia** should be treated with replacement therapy, which may restore fertility.
- **Anabolic steroid or testosterone-induced suppression**: stop the drug. Spermatogenesis often recovers over 6–12 months or longer, but recovery can be incomplete after prolonged use. hCG, sometimes with an oral agent, is used off-label to hasten recovery in specialist practice.`,
        },
        {
          title: `Empirical treatment in idiopathic infertility`,
          content: `- **Selective oestrogen receptor modulators** (clomiphene citrate, commonly 25 mg orally daily, or tamoxifen) and **aromatase inhibitors** (anastrozole, letrozole) raise endogenous gonadotrophins and testosterone. They are used off-label. Meta-analyses suggest modest improvement in semen parameters and possibly pregnancy rates in idiopathic oligozoospermia, but the evidence is of low quality, and guidelines differ: AUA/ASRM guidance considers their benefit limited compared with assisted reproduction, while EAU guidance allows their use in selected men. Aromatase inhibitors are particularly considered in obese men with a low testosterone to oestradiol ratio.
- **Antioxidants and supplements** (vitamins C and E, zinc, selenium, folic acid, coenzyme Q10, L-carnitine) are widely used and generally safe. A Cochrane review found only low-quality evidence that they might increase live birth rates, and the MOXI randomised trial found no improvement in semen parameters or live birth with an antioxidant combination. They should not delay effective treatment.
- **FSH in idiopathic oligozoospermia with normal FSH**: some evidence of benefit on semen parameters and pregnancy rates; use is mainly in specialist centres.`,
        },
        {
          title: `Infection, ejaculatory and sexual dysfunction`,
          content: `- **Urethritis and epididymo-orchitis**: treat the organism and the partner according to national STI guidelines. Prompt treatment of acute epididymitis may prevent obstruction; long-standing obstruction will not reverse with antibiotics.
- **Leukocytospermia without proven infection**: evidence that antibiotics improve fertility is weak; investigate for infection rather than giving repeated courses.
- **Genitourinary tuberculosis**: standard antituberculous therapy; obstruction often persists and sperm retrieval may be needed.
- **Retrograde ejaculation**: sympathomimetic agents increase bladder neck tone and can restore antegrade ejaculation in some men, especially those with diabetes or after lymph node dissection with partial nerve damage. Pseudoephedrine (for example 60 mg orally four times a day, or 120 mg twice a day) or imipramine (25 mg orally two to three times a day) are commonly used, starting some days before a planned ejaculation. Regimens vary. If this fails, sperm can be recovered from alkalinised urine after ejaculation, washed and used for IUI or ICSI.
- **Anejaculation**: penile vibratory stimulation (first line in spinal cord injury above T10), then electroejaculation under anaesthesia, then surgical sperm retrieval. Monitor for autonomic dysreflexia in men with high spinal injuries.
- **Erectile dysfunction and premature ejaculation**: phosphodiesterase type 5 inhibitors, treatment of underlying diabetes or hypertension, psychosexual therapy, and specific treatment for premature ejaculation. Some couples benefit from home self-insemination with a syringe.`,
        },
      ],
    },
    {
      title: `Surgical Management and Assisted Reproduction`,
      content: `Surgery in male infertility has three aims: to correct a cause (varicocele), to reconstruct the excurrent ducts (vasovasostomy, vasoepididymostomy, transurethral resection of the ejaculatory ducts), and to retrieve sperm directly from the epididymis or testis for ICSI when correction is not possible. Microsurgical skills and an operating microscope transform the results of reconstruction and of sperm extraction in NOA. Varicocele repair has been covered above.`,
      subsections: [
        {
          title: `Reconstruction of obstruction`,
          content: `**Vasovasostomy** joins the two cut ends of the vas, most commonly after vasectomy. The microsurgical two-layer or modified one-layer technique gives the best results. At operation, fluid from the testicular end of the vas is examined: copious clear fluid or fluid containing sperm indicates that the epididymis is patent and vasovasostomy is appropriate; thick, pasty fluid with no sperm suggests secondary epididymal obstruction, which requires vasoepididymostomy instead.

**Vasoepididymostomy** joins the vas to an epididymal tubule above the obstruction, usually by the intussusception technique. It is the operation for post-infective epididymal obstruction, which is common in our setting. It is technically demanding, results depend heavily on the surgeon's microsurgical experience, and the return of sperm to the ejaculate may take many months.

The landmark Vasovasostomy Study Group (Belker and colleagues) showed that patency and pregnancy rates after vasectomy reversal fall as the interval since vasectomy lengthens, but useful results are achieved even after long intervals. The age of the female partner is the main determinant of whether reconstruction or sperm retrieval with ICSI is the better choice. Sperm should be cryopreserved at the time of reconstruction whenever possible, as a back-up.

**Transurethral resection of the ejaculatory ducts (TURED)** is performed for confirmed ejaculatory duct obstruction or a midline cyst: the verumontanum is resected with a resectoscope until the ducts are unroofed. Complications include retrograde ejaculation, reflux of urine into the ejaculatory ducts and seminal vesicles (with epididymitis), recurrent obstruction, and rarely rectal injury or incontinence.

**Iatrogenic vasal injury in the groin** (after hernia repair) is difficult to reconstruct, particularly when mesh has been used; sperm retrieval and ICSI is often the realistic option. The best treatment is prevention: careful identification and gentle handling of the vas during every inguinal operation, especially in children.`,
        },
        {
          title: `Surgical sperm retrieval`,
          content: `| Procedure | Description | Main indication | Notes |
|---|---|---|---|
| PESA | Percutaneous epididymal sperm aspiration with a fine needle | Obstructive azoospermia | Simple, local anaesthesia, small yield |
| MESA | Microsurgical epididymal sperm aspiration | Obstructive azoospermia, especially CBAVD | Large numbers of motile sperm, good for freezing |
| TESA | Testicular sperm aspiration with a needle | Obstructive azoospermia, anejaculation | Simple, low yield in NOA |
| TESE | Open testicular biopsy, one or several sites | OA and NOA | Conventional; multiple biopsies increase yield in NOA |
| Micro-TESE | Testis opened widely under the operating microscope; dilated, opaque tubules most likely to contain sperm are selected | NOA | Highest retrieval rate in NOA with least tissue removed |

In **obstructive azoospermia**, sperm retrieval is successful in almost all men. In **non-obstructive azoospermia**, sperm are found by micro-TESE in roughly 40–60% of men in experienced centres, varying with histology: retrieval is likeliest with hypospermatogenesis, intermediate with Klinefelter syndrome and maturation arrest, and lowest in the pure Sertoli cell only pattern. No preoperative test, including FSH, reliably predicts whether sperm will be found, apart from complete AZFa or AZFb deletions, which predict failure.

Retrieved sperm are used for ICSI, either fresh (coordinated with the female partner's oocyte retrieval) or after cryopreservation. Complications of testicular surgery include haematoma, infection, pain, and a temporary or occasionally permanent fall in testosterone, particularly after repeated or extensive biopsies in small testes. Men with Klinefelter syndrome should be monitored for hypogonadism afterwards.`,
        },
        {
          title: `Assisted reproductive technology`,
          content: `Assisted reproduction bypasses rather than corrects the male factor. It is the correct choice when no treatable cause exists, when treatment has failed, or when the female partner's age leaves no time for a male treatment to work. The method is matched to the number of motile sperm available.

| Method | Principle | Typical male indication |
|---|---|---|
| Timed intercourse | Intercourse every one to two days in the fertile window | Normal or near-normal semen |
| Intrauterine insemination (IUI) | Washed, concentrated motile sperm placed in the uterus around ovulation | Mild male factor (enough motile sperm after washing), ejaculatory or erectile dysfunction, retrograde ejaculation, antisperm antibodies |
| In vitro fertilisation (IVF) | Oocytes retrieved and incubated with prepared sperm | Moderate male factor, or combined male and female factors |
| Intracytoplasmic sperm injection (ICSI) | A single sperm injected directly into each oocyte | Severe oligozoospermia, poor motility or morphology, surgically retrieved sperm, failed fertilisation at IVF |
| Donor sperm insemination | Sperm from a screened donor used for IUI or IVF | Azoospermia with failed or declined retrieval, serious inheritable disease |

The threshold for IUI is commonly expressed as a total motile sperm count after washing of a few million or more; centres use different values. Below this, IVF or ICSI is preferred.

**ICSI**, first reported to produce pregnancies by Palermo and colleagues in 1992, revolutionised male infertility: even a man with a handful of testicular sperm can father his genetic child. Its limitations must still be explained:

- It requires the female partner to undergo ovarian stimulation and oocyte retrieval, with their own risks, including ovarian hyperstimulation syndrome.
- Success depends heavily on the female partner's age.
- Genetic abnormalities of the father (Y microdeletions, CFTR mutations, chromosomal translocations) can be passed to the child; genetic counselling and, where appropriate, testing of the female partner or preimplantation genetic testing should be offered.
- Children conceived by ICSI may have a slightly higher risk of certain congenital and imprinting disorders than naturally conceived children, though the absolute risk remains low and part of the excess may relate to parental infertility itself.
- It is expensive and, in Nigeria, is largely provided by private centres and paid out of pocket.`,
        },
      ],
    },
    {
      title: `Complications, Prognosis and Health Implications`,
      content: `**Complications of the condition itself** are mostly psychological and social. Infertility causes depression, anxiety, marital conflict, stigma and, in many communities, divorce or polygamy, with the burden falling disproportionately on women even when the cause is male. Sensitive, private counselling of both partners together is part of the treatment.

**Complications of treatment** have been listed with each operation and drug. The most common in surgical practice are hydrocele and recurrence after varicocele repair, haematoma and infection after scrotal surgery, failure of reconstruction (anastomotic stricture), retrograde ejaculation after TURED, and testosterone deficiency after extensive testicular sperm extraction.

**Prognosis** depends chiefly on:

- The cause: hypogonadotrophic hypogonadism and obstruction carry a good prognosis; NOA with a Sertoli cell only pattern or complete AZFa or AZFb deletion carries a poor prognosis for genetic paternity.
- The female partner's age and fertility, which is often the single strongest predictor of a live birth.
- The duration of infertility: the longer it has lasted, the lower the chance of spontaneous conception.
- Access to and affordability of assisted reproduction.

Many men with mild or moderate semen abnormalities will still father a child naturally, and couples should be told so.

**Male infertility as a marker of health**: infertile men have a higher prevalence of testicular cancer, and large cohort studies have associated poor semen quality with greater general morbidity and earlier death. Infertility evaluation may reveal diabetes, the metabolic syndrome, pituitary disease, hypogonadism (with its effects on bone and cardiovascular health) or genetic syndromes. The man should be followed up for these conditions in his own right, even when the couple's fertility problem has been solved by ICSI.`,
    },
    {
      title: `Special Groups`,
      content: `Some groups need particular care in counselling and management.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Much male infertility is prevented, or caused, in childhood:

- **Undescended testis**: orchidopexy is recommended between 6 and 18 months of age (EAU paediatric guidance advises completing surgery by 12 months, and by 18 months at the latest). Delayed surgery is associated with poorer spermatogenesis and a higher risk of malignancy. Men with a history of bilateral undescended testes have markedly lower paternity rates than those with unilateral disease.
- **Inguinal hernia and hydrocele surgery in children**: the vas is tiny and easily crushed or divided. Gentle technique protects future fertility.
- **Testicular torsion**: urgent exploration preserves the testis; fixation of the opposite side protects it.
- **Adolescent varicocele**: repair is considered when the affected testis is persistently smaller than the other (a volume difference of about 20% or more on serial measurements is a commonly used threshold), when there is pain, or when semen analysis (in older adolescents) is abnormal. Routine repair of every varicocele in adolescence is not recommended.
- **Mumps vaccination** prevents mumps orchitis.
- **Klinefelter syndrome** diagnosed in adolescence may be considered for early sperm retrieval and cryopreservation in specialist centres; this practice is still evolving.`,
        },
        {
          title: `Men facing cancer treatment`,
          content: `Chemotherapy and radiotherapy can permanently destroy spermatogenesis. Every post-pubertal male, including adolescents, who is about to receive gonadotoxic treatment should be offered **sperm cryopreservation before treatment starts**, ideally before orchidectomy for testicular cancer. Several samples may be banked over a few days. If the man cannot ejaculate, sperm may be retrieved surgically at the time of orchidectomy (onco-TESE). For prepubertal boys, cryopreservation of testicular tissue is offered only in research settings.

In Nigeria, sperm banking facilities exist mainly in fertility centres in larger cities; the surgeon who diagnoses a testicular tumour or lymphoma should refer the patient urgently, before treatment begins, rather than lose the only opportunity. Men should be advised to avoid conception for a period after chemotherapy (commonly at least a year) because of potential DNA damage in sperm.`,
        },
        {
          title: `Sickle cell disease`,
          content: `Men with sickle cell disease have a higher prevalence of delayed puberty, hypogonadism and abnormal semen parameters, and priapism may lead to erectile dysfunction. Hydroxyurea, now widely used and of great benefit, can reduce sperm concentration and motility; these effects are often but not always reversible. Men of reproductive age starting hydroxyurea should be counselled and offered sperm cryopreservation where available. The decision to stop hydroxyurea in order to conceive must weigh the risk of crises and should be made with the haematologist. Couples should also be offered haemoglobin genotype testing of the female partner and genetic counselling.`,
        },
        {
          title: `The older man`,
          content: `Male fertility declines more gradually than female fertility, but advancing paternal age (commonly from about 40–45 years) is associated with lower semen volume and motility, longer time to conception, a higher rate of miscarriage, and small increases in the risk of some de novo genetic disorders (such as achondroplasia) and neurodevelopmental conditions in the offspring. Older men are also more likely to have erectile dysfunction, prostatic disease and medications that affect ejaculation, such as alpha-blockers and 5-alpha-reductase inhibitors. Their partners may also be older, which shortens the window for treatment.`,
        },
        {
          title: `The man taking testosterone`,
          content: `Testosterone, and anabolic steroids marketed as "body-building" products or sold as "power" injections, are increasingly used by young Nigerian men without prescription, and testosterone is sometimes prescribed for "low libido" without asking about fertility plans. Such men present with small testes, suppressed LH and FSH, and oligozoospermia or azoospermia. Stop the drug, explain that recovery may take a year or more and may be incomplete, and refer for specialist management if recovery does not occur. Never start testosterone in a man who wishes to father a child.`,
        },
        {
          title: `HIV, hepatitis B and serodiscordant couples`,
          content: `HIV and hepatitis B are common in our population, and both affect fertility care.

- **Screen both partners** for HIV, hepatitis B and hepatitis C, and syphilis, before any assisted reproduction, and ideally at the first infertility visit. Laboratories must handle samples from infected men separately, and sperm from infected men is stored in separate cryopreservation tanks.
- **HIV and semen**: HIV infection, and some antiretroviral drugs, are associated with lower semen volume, motility and morphology. Untreated infection can also cause hypogonadism.
- **The HIV-positive man with an HIV-negative partner**: when the man is on antiretroviral therapy with a sustained undetectable viral load, the risk of sexual transmission is effectively zero, and timed natural intercourse in the fertile window is an accepted option. Where viral suppression is not confirmed, options include pre-exposure prophylaxis for the female partner, and sperm washing (density gradient and swim-up) followed by IUI, IVF or ICSI. Follow national HIV guidance and involve the HIV clinic.
- **Hepatitis B**: vaccinate a non-immune partner before attempting conception, and refer the infected man for assessment of liver disease and treatment.
- **Counselling**: disclosure between partners, confidentiality and stigma need particular care; the clinician should not disclose a diagnosis without the patient's consent except as the law allows.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Much of the world's male infertility is managed in settings without andrology laboratories, operating microscopes or affordable IVF. The principles do not change, but the clinician must prioritise.`,
      subsections: [
        {
          title: `Doing the essentials well`,
          content: `- **See the man early.** Ask for a semen analysis at the first infertility visit, before the woman undergoes invasive tests. Explain, with tact, that the test is simple, painless and cheap compared with the investigations she would otherwise have.
- **Examine him properly.** Orchidometry, palpation of the vasa and examination for varicocele require only a trained hand and a few minutes, and they direct the rest of the work-up. A Prader orchidometer is inexpensive; a ruler and the formula for an ellipsoid can substitute.
- **Insist on a good semen laboratory.** Many results are unreliable because of poor collection, delayed transport, non-standard counting chambers or lack of centrifugation in apparent azoospermia. Know which local laboratory follows WHO methods, and repeat an abnormal test before acting.
- **Use FSH wisely.** Where genetic testing is unavailable or unaffordable, FSH, testicular volume, palpation of the vasa and ejaculate volume can still distinguish obstruction from testicular failure in most men.
- **Treat the treatable**: gonadotrophin deficiency, hyperprolactinaemia, drug effects, clinical varicocele with abnormal semen, and STIs in both partners.`,
        },
        {
          title: `Avoiding harm and waste`,
          content: `- Do not prescribe testosterone, repeated empirical antibiotics, or expensive cocktails of supplements as a substitute for diagnosis.
- Do not perform diagnostic testicular biopsy without arranging cryopreservation of the tissue if sperm are found, unless there is no alternative; a second operation reduces the remaining tissue and adds cost.
- Do not operate on subclinical varicoceles, or on a varicocele when the female partner is in her forties and the couple will need ICSI anyway.
- When reconstructive microsurgery is not available locally, refer to a centre where it is, rather than attempt a macroscopic vasoepididymostomy with low success.
- Counsel honestly about the realistic chance of success and the costs of IVF and ICSI, which are largely unfunded in Nigeria. Many couples spend their savings on repeated cycles in centres that do not publish results; help them ask the right questions.`,
        },
        {
          title: `Prevention and public health`,
          content: `- Prompt and correct treatment of urethritis and epididymitis, with partner notification, is probably the most important single preventive measure for male infertility in sub-Saharan Africa.
- Timely orchidopexy, careful paediatric inguinal surgery and urgent exploration of acute scrotal pain protect the testes.
- Health education should target the use of testosterone and anabolic steroids, smoking and heavy alcohol use.
- Integrating male evaluation into gynaecology and family planning clinics reduces the stigma that falls on women and shortens the time to diagnosis.
- Community and religious leaders can help to change the belief that infertility is the woman's problem alone.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Infertility is failure to conceive after 12 months of regular unprotected intercourse; evaluate after 6 months when the woman is 35 years or older.`,
    `A male factor contributes in about half of infertile couples and is the sole cause in about a fifth to a third; evaluate both partners together and early.`,
    `Causes are pretesticular (low FSH and LH), testicular (high FSH, small testes) and post-testicular (normal hormones, normal testes); many remain idiopathic.`,
    `Semen analysis follows the WHO 2021 manual: 2–7 days abstinence, complete sample, delivered within an hour; repeat abnormal results. Lower reference limits include volume 1.4 mL, 16 million per mL, 39 million per ejaculate, 30% progressive motility and 4% normal forms.`,
    `WHO reference limits are fifth centiles of fertile men, not thresholds for infertility.`,
    `Azoospermia with low volume, acidic pH and impalpable vasa means CBAVD; test both partners for CFTR mutations.`,
    `Raised FSH with small testes indicates non-obstructive azoospermia; arrange karyotype and Y microdeletion testing before sperm retrieval.`,
    `Complete AZFa or AZFb deletions predict failure of sperm retrieval; AZFc deletions allow retrieval in many men but are passed on to sons.`,
    `Varicocele is the commonest correctable cause; repair is indicated for a palpable varicocele with abnormal semen in an infertile couple whose female partner has normal or treatable fertility. Microsurgical subinguinal repair has the lowest recurrence and hydrocele rates.`,
    `Exogenous testosterone suppresses spermatogenesis; hypogonadotrophic hypogonadism is treated with hCG plus FSH, and prolactinoma with a dopamine agonist.`,
    `Sperm can be retrieved in almost all men with obstruction and in roughly half of men with NOA by micro-TESE; retrieved sperm are used for ICSI.`,
    `Offer sperm cryopreservation to every post-pubertal male before gonadotoxic cancer treatment.`,
    `Male infertility is a marker of general health and of testicular cancer risk; follow up the man in his own right.`,
  ],

  examTips: [
    `In any long case or viva on infertility, state early that you would evaluate the male partner at the same time as the female partner, with a history, examination and semen analysis.`,
    `Learn the hormone pattern table (FSH, LH, testosterone) for hypogonadotrophic hypogonadism, primary testicular failure and obstruction; examiners love to give a set of results and ask for the diagnosis.`,
    `Quote the WHO 2021 lower reference limits and say they are fifth centiles; be ready to give the 2010 values if asked.`,
    `When asked why varicocele is commoner on the left, give at least three reasons, and mention that a right-sided or sudden-onset varicocele demands imaging for a retroperitoneal or renal mass.`,
    `Always mention genetic counselling when you propose ICSI for severe male factor, and state the specific tests (karyotype, Y microdeletion, CFTR) with their indications.`,
    `Remember the triad of low-volume, acidic, fructose-negative azoospermia: CBAVD or ejaculatory duct obstruction; then say "I would palpate the vasa".`,
    `If asked to treat a hypogonadal man who wants children, say "not testosterone" and explain why before describing hCG and FSH.`,
  ],

  clinicalPearls: [
    `The vasa are the most frequently forgotten part of the genital examination; feeling for them takes ten seconds and makes the diagnosis of CBAVD.`,
    `A testis of a few millilitres that feels firm, in a tall man with gynaecomastia and azoospermia, is Klinefelter syndrome until the karyotype proves otherwise.`,
    `A semen sample reflects the testis two to three months ago; ask about severe malaria or other febrile illness before acting on a poor result.`,
    `Low ejaculate volume is often a collection error (the first fraction lost); ask how the sample was collected before ordering a transrectal scan.`,
    `Ask every young muscular man with azoospermia about injections from the gym or patent medicine store; anabolic steroid suppression is common and often reversible.`,
    `Whenever you operate on an azoospermic testis, have the embryology laboratory ready to freeze sperm; a diagnostic biopsy without cryopreservation wastes the opportunity.`,
    `In secondary infertility after a period of fertility, think of acquired causes: varicocele, infection, drugs, weight gain, diabetes and vasectomy.`,
    `During inguinal hernia surgery in a child, the vas is the width of a thread; never grasp it with toothed forceps.`,
  ],

  commonMistakes: [
    `Investigating the woman extensively for months or years before requesting a semen analysis from her partner.`,
    `Diagnosing azoospermia on a single sample, or on a sample that was not centrifuged.`,
    `Treating semen parameters just below the WHO reference limits as proof of male infertility, rather than as one factor in the couple's chance of conception.`,
    `Prescribing testosterone for low libido or "weakness" in a man trying to conceive, thereby producing azoospermia.`,
    `Repairing a subclinical varicocele, or repairing a varicocele in a man with normal semen, or when the female partner's age means the couple need ICSI anyway.`,
    `Performing sperm retrieval in a man with a complete AZFa or AZFb deletion, or proceeding to ICSI without offering genetic counselling.`,
    `Failing to test the female partner for CFTR mutations when the man has CBAVD.`,
    `Missing a testicular tumour on examination or ultrasound in an infertile man.`,
    `Repeating empirical courses of antibiotics or supplements instead of making a diagnosis.`,
  ],

  references: [
    `World Health Organization. WHO laboratory manual for the examination and processing of human semen. 6th edition. Geneva: World Health Organization; 2021.`,
    `European Association of Urology. EAU Guidelines on Sexual and Reproductive Health (male infertility chapter). Arnhem: EAU Guidelines Office; current edition.`,
    `Schlegel PN, Sigman M, Collura B, et al. Diagnosis and treatment of infertility in men: AUA/ASRM guideline, parts I and II. Journal of Urology. 2021;205(1):36–51.`,
    `Cooper TG, Noonan E, von Eckardstein S, et al. World Health Organization reference values for human semen characteristics. Human Reproduction Update. 2010;16(3):231–245.`,
    `World Health Organization. Infertility prevalence estimates, 1990–2021. Geneva: World Health Organization; 2023.`,
    `Cates W, Farley TMM, Rowe PJ. Worldwide patterns of infertility: is Africa different? Lancet. 1985;2(8455):596–598.`,
    `Agarwal A, Mulgund A, Hamada A, Chyatte MR. A unique view on male infertility around the globe. Reproductive Biology and Endocrinology. 2015;13:37.`,
    `Dubin L, Amelar RD. Varicocele size and results of varicocelectomy in selected subfertile men with varicocele. Fertility and Sterility. 1970;21(8):606–609.`,
    `Palermo G, Joris H, Devroey P, Van Steirteghem AC. Pregnancies after intracytoplasmic injection of single spermatozoon into an oocyte. Lancet. 1992;340(8810):17–18.`,
    `Schlegel PN. Testicular sperm extraction: microdissection improves sperm yield with minimal tissue excision. Human Reproduction. 1999;14(1):131–135.`,
    `Belker AM, Thomas AJ, Fuchs EF, Konnak JW, Sharlip ID. Results of 1,469 microsurgical vasectomy reversals by the Vasovasostomy Study Group. Journal of Urology. 1991;145(3):505–511.`,
    `Steiner AZ, Hansen KR, Barnhart KT, et al. The effect of antioxidants on male factor infertility: the Males, Antioxidants, and Infertility (MOXI) randomized clinical trial. Fertility and Sterility. 2020;113(3):552–560.`,
    `Smits RM, Mackenzie-Proctor R, Yazdani A, et al. Antioxidants for male subfertility. Cochrane Database of Systematic Reviews. 2019;3:CD007411.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA (eds). Campbell-Walsh-Wein Urology. 12th edition. Philadelphia: Elsevier; 2021.`,
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 32-year-old trader and his 27-year-old wife have tried to conceive for 18 months. She has regular cycles and a normal hysterosalpingogram. His first semen analysis, collected at home and delivered three hours later, shows a concentration of 9 million per mL with 18% progressive motility. What is the most appropriate next step?`,
      options: [
        `Start clomiphene citrate and repeat the analysis in three months`,
        `Repeat the semen analysis with correct collection, after taking a history and examining him`,
        `Refer the couple directly for ICSI`,
        `Request karyotype and Y chromosome microdeletion testing`,
        `Arrange scrotal Doppler ultrasound to look for a subclinical varicocele`,
      ],
      correctAnswer: 1,
      explanation: `A single abnormal semen result, especially one delivered three hours after collection, is unreliable; motility falls with delay and temperature change. The man needs a history and examination and a repeat sample delivered within an hour after 2–7 days abstinence. Empirical clomiphene treats a number, not a diagnosis. ICSI is premature for a possibly moderate abnormality in a young couple. Genetic testing is reserved for severe oligozoospermia or azoospermia, and subclinical varicoceles are not treated.`,
    },
    {
      id: 'q2',
      question: `A 29-year-old man with primary infertility has azoospermia on two centrifuged samples. Semen volume is 0.8 mL with a pH of 6.6 and fructose is absent. Testes are 20 mL each. FSH, LH and testosterone are normal. On examination neither vas deferens can be felt. Which investigation is most important before any treatment?`,
      options: [
        `Testicular biopsy for histology`,
        `Pituitary MRI`,
        `Karyotype`,
        `CFTR mutation analysis of both partners`,
        `Transrectal ultrasound of the prostate`,
      ],
      correctAnswer: 3,
      explanation: `Low-volume, acidic, fructose-negative azoospermia with impalpable vasa and normal testes is congenital bilateral absence of the vas deferens. Most affected men carry CFTR mutations, and if the female partner is a carrier the child could have cystic fibrosis, so both should be tested before sperm retrieval and ICSI. Testicular histology adds nothing because spermatogenesis is normal. MRI is for hypogonadotrophic hypogonadism. Karyotype is mainly for NOA. TRUS is useful when the vasa are palpable and ejaculatory duct obstruction is suspected.`,
    },
    {
      id: 'q3',
      question: `A 24-year-old body-builder presents with his wife after a year of infertility. He has acne and marked muscle bulk. Both testes are 8 mL and soft. Semen shows azoospermia. FSH and LH are both below the reference range. Which is the most likely cause?`,
      options: [
        `Use of exogenous anabolic steroids or testosterone`,
        `Klinefelter syndrome`,
        `Bilateral epididymal obstruction`,
        `Sertoli cell only syndrome`,
        `Bilateral mumps orchitis`,
      ],
      correctAnswer: 0,
      explanation: `Suppressed FSH and LH with small soft testes and azoospermia indicate hypogonadotrophic hypogonadism, and in a muscular young man with acne, anabolic steroid or testosterone use is by far the likeliest cause. Klinefelter syndrome, Sertoli cell only syndrome and mumps orchitis are primary testicular failures and give raised FSH. Epididymal obstruction gives normal hormones and normal-sized testes. Management is to stop the drug and wait for recovery, with specialist hCG treatment if it does not occur.`,
    },
    {
      id: 'q4',
      question: `A 35-year-old man with 2 years of primary infertility is tall with sparse body hair and bilateral gynaecomastia. Each testis is about 3 mL and firm. Semen shows azoospermia. FSH and LH are markedly raised and testosterone is low. What is the most likely karyotype?`,
      options: [
        `46,XY`,
        `46,XX`,
        `47,XYY`,
        `45,X/46,XY`,
        `47,XXY`,
      ],
      correctAnswer: 4,
      explanation: `Tall stature, gynaecomastia, small firm testes, azoospermia and hypergonadotrophic hypogonadism are classic for Klinefelter syndrome, 47,XXY, the commonest genetic cause of NOA. A 46,XX male (SRY translocation) is also azoospermic but tends to be of normal or short stature. 47,XYY men are usually fertile with normal testes. 45,X/46,XY mosaicism causes disorders of sex development with ambiguous genitalia. A 46,XY karyotype would not explain this phenotype. Micro-TESE can find sperm in a proportion of Klinefelter men.`,
    },
    {
      id: 'q5',
      question: `A 30-year-old man has azoospermia on two samples with normal volume and pH. Testes are 9 mL each. FSH is three times the upper reference limit. Karyotype is 46,XY. Y chromosome testing shows a complete AZFb deletion. The couple ask about surgical sperm retrieval. What is the best advice?`,
      options: [
        `Micro-TESE gives about a 50% chance of finding sperm`,
        `Conventional multiple-biopsy TESE is preferred to micro-TESE`,
        `Sperm retrieval is not advised because sperm are virtually never found; discuss donor sperm or adoption`,
        `Varicocele repair should be performed first to induce spermatogenesis`,
        `hCG and FSH therapy will restore sperm to the ejaculate`,
      ],
      correctAnswer: 2,
      explanation: `Complete deletions of AZFa or AZFb predict an essentially nil chance of finding sperm by any technique, so surgery is not recommended and the couple should be counselled about donor sperm or adoption. A roughly 50% retrieval rate applies to AZFc deletions and to NOA in general, not to complete AZFb deletion. There is no varicocele described. Gonadotrophins are effective in hypogonadotrophic hypogonadism, not in primary testicular failure with already high FSH.`,
    },
    {
      id: 'q6',
      question: `A 28-year-old man with 18 months of infertility has a left scrotal swelling visible at rest that feels like a bag of worms and empties on lying down. Two semen analyses show 8 million per mL with 20% progressive motility. His 26-year-old wife has been fully evaluated and is normal. What is the most appropriate management?`,
      options: [
        `Microsurgical subinguinal varicocelectomy`,
        `Observation and repeat semen analysis in one year`,
        `Immediate IVF with ICSI`,
        `Empirical antibiotics for presumed accessory gland infection`,
        `Scrotal support and antioxidant supplements only`,
      ],
      correctAnswer: 0,
      explanation: `This is a grade III clinical varicocele in an infertile man with abnormal semen and a young, fertile partner, which meets the guideline criteria for repair. Microsurgical subinguinal repair has the lowest recurrence and hydrocele rates. Observation for a year wastes time. IVF and ICSI are not first-line when a correctable cause exists and the woman is young. There is no evidence of infection, and scrotal support and antioxidants have no proven effect on fertility in this situation.`,
    },
    {
      id: 'q7',
      question: `A 55-year-old man presents with a right-sided varicocele that appeared over the past six weeks and does not decompress when he lies flat. He has had intermittent painless haematuria. What is the next step?`,
      options: [
        `Microsurgical right varicocelectomy`,
        `Percutaneous embolisation of the right testicular vein`,
        `Contrast-enhanced CT of the abdomen`,
        `Semen analysis and hormone profile`,
        `Scrotal support and review in three months`,
      ],
      correctAnswer: 2,
      explanation: `A sudden-onset, isolated right-sided varicocele that does not empty on lying down, in an older man with haematuria, suggests a retroperitoneal or renal mass obstructing venous drainage, such as a renal cell carcinoma with tumour thrombus. Abdominal cross-sectional imaging is required urgently. Repairing or embolising the varicocele treats the sign and misses the cancer. Semen analysis is irrelevant to the immediate problem, and observation could delay diagnosis of a malignancy.`,
    },
    {
      id: 'q8',
      question: `A 26-year-old man with Kallmann syndrome has been on testosterone injections since adolescence. He has recently married and wishes to start a family. Semen shows azoospermia. What is the most appropriate treatment?`,
      options: [
        `Increase the testosterone dose`,
        `Clomiphene citrate 25 mg orally daily`,
        `Micro-TESE with ICSI`,
        `Cabergoline`,
        `Stop testosterone and start hCG, adding FSH if azoospermia persists`,
      ],
      correctAnswer: 4,
      explanation: `In hypogonadotrophic hypogonadism the testis is normal but unstimulated. Stopping testosterone and giving hCG (to stimulate Leydig cells and raise intratesticular testosterone), with FSH added as needed, induces spermatogenesis in most men over 6–24 months. More testosterone further suppresses spermatogenesis. Clomiphene works by raising pituitary gonadotrophins, which cannot happen when GnRH is absent. Micro-TESE is unnecessary when spermatogenesis can be induced medically. Cabergoline treats hyperprolactinaemia, which is not present.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man with type 2 diabetes for 10 years reports that he has orgasms but little or no fluid comes out, and his urine is cloudy afterwards. Semen volume is 0.3 mL with no sperm. Which test will confirm the most likely diagnosis?`,
      options: [
        `Transrectal ultrasound`,
        `Microscopy of a centrifuged urine sample passed after ejaculation`,
        `Serum FSH and testosterone`,
        `Seminal fructose`,
        `Testicular biopsy`,
      ],
      correctAnswer: 1,
      explanation: `Diabetic autonomic neuropathy impairs bladder neck closure, causing retrograde ejaculation; the cloudy post-orgasm urine is characteristic. Sperm in a centrifuged post-ejaculatory urine sample confirm it. TRUS investigates ejaculatory duct obstruction, which would not produce sperm in the urine or cloudy urine. Hormones assess testicular function, which is not the problem. Seminal fructose helps in CBAVD and duct obstruction. Biopsy is invasive and unnecessary; treatment is with sympathomimetics or sperm recovery from alkalinised urine.`,
    },
    {
      id: 'q10',
      question: `A 33-year-old man had repeated courses of self-medication for urethral discharge in his early twenties and once had a painful swollen left scrotum. He now has azoospermia with normal volume and pH. Both testes are 18 mL, both vasa are palpable, and the heads of both epididymides are indurated and full. FSH is normal. What is the most likely diagnosis?`,
      options: [
        `Ejaculatory duct obstruction`,
        `Non-obstructive azoospermia with maturation arrest`,
        `Congenital bilateral absence of the vas deferens`,
        `Bilateral post-infective epididymal obstruction`,
        `Retrograde ejaculation`,
      ],
      correctAnswer: 3,
      explanation: `Normal testicular size, normal FSH and normal semen volume and pH with azoospermia point to obstruction upstream of the seminal vesicles, and indurated, full epididymides after previous urethritis and epididymitis localise it to the epididymis, a common pattern in West Africa. Ejaculatory duct obstruction and CBAVD give low-volume, acidic semen, and in CBAVD the vasa are impalpable. Maturation arrest cannot be excluded by FSH alone, but the epididymal signs favour obstruction. Retrograde ejaculation gives low volume.`,
    },
    {
      id: 'q11',
      question: `For the man in the previous scenario, his wife is 29 years old with normal fertility. The couple prefer natural conception if possible. A surgeon with microsurgical training is available. What is the most appropriate operation?`,
      options: [
        `Vasovasostomy`,
        `Transurethral resection of the ejaculatory ducts`,
        `Microsurgical vasoepididymostomy with sperm cryopreservation`,
        `Bilateral varicocelectomy`,
        `Micro-TESE`,
      ],
      correctAnswer: 2,
      explanation: `Epididymal obstruction is bypassed by joining the vas to an epididymal tubule above the block; with a young partner and a preference for natural conception, microsurgical vasoepididymostomy is appropriate, and sperm found at surgery should be frozen as a back-up for ICSI. Vasovasostomy is for vasal obstruction, as after vasectomy. TURED treats ejaculatory duct obstruction. No varicocele is present. Micro-TESE is designed for NOA; in obstruction simpler retrieval suffices if reconstruction is not chosen.`,
    },
    {
      id: 'q12',
      question: `A 31-year-old man has azoospermia. His testes are each 20 mL and FSH is normal. Which statement about his evaluation is most accurate?`,
      options: [
        `Obstruction is likely, but a normal FSH does not exclude spermatogenic failure such as maturation arrest`,
        `Normal FSH proves that spermatogenesis is normal`,
        `Genetic testing is never indicated with normal testicular size`,
        `Diagnostic testicular biopsy alone, without sperm freezing, is the preferred next step`,
        `He should receive hCG to stimulate spermatogenesis`,
      ],
      correctAnswer: 0,
      explanation: `Normal testicular volume and FSH in azoospermia strongly suggest obstruction, but men with maturation arrest can have normal FSH and normal-sized testes, so the inference is probabilistic. Normal FSH therefore does not prove normal spermatogenesis. Genetic tests may still be indicated, for example CFTR testing in idiopathic epididymal obstruction. Any testicular surgery should include sperm extraction and cryopreservation rather than histology alone. hCG treats gonadotrophin deficiency, which is not present.`,
    },
    {
      id: 'q13',
      question: `A 22-year-old man has just been diagnosed with Hodgkin lymphoma and is due to start chemotherapy with an alkylating agent next week. He is unmarried. What should be offered before treatment begins?`,
      options: [
        `Testosterone injections to protect the testes during chemotherapy`,
        `A GnRH agonist, which reliably preserves spermatogenesis`,
        `Nothing, because spermatogenesis always recovers after chemotherapy`,
        `Semen analysis after chemotherapy to decide whether banking is needed`,
        `Counselling and sperm cryopreservation, with urgent referral to a sperm bank`,
      ],
      correctAnswer: 4,
      explanation: `Alkylating chemotherapy may permanently destroy spermatogenesis, so every post-pubertal male should be offered sperm banking before treatment starts, with urgent referral so that treatment is not delayed. Hormonal suppression with testosterone or GnRH agonists has not been shown to protect the human testis. Recovery after chemotherapy is unpredictable and may never occur. Waiting until after chemotherapy loses the only opportunity to store sperm unaffected by the drugs.`,
    },
    {
      id: 'q14',
      question: `A 34-year-old man with a sperm concentration of 3 million per mL on two samples and normal testosterone has a raised FSH and testes of 12 mL. His karyotype is normal. Y chromosome testing reveals an AZFc deletion. The couple plan ICSI. What is the key counselling point?`,
      options: [
        `The deletion is not inherited and has no implications for their children`,
        `Any son conceived will inherit the deletion and is likely to have impaired fertility`,
        `Daughters conceived will be infertile`,
        `The deletion predicts that ICSI cannot succeed`,
        `Varicocele repair will reverse the deletion`,
      ],
      correctAnswer: 1,
      explanation: `Y chromosome microdeletions are transmitted to every son, who is therefore likely to have impaired spermatogenesis; daughters do not inherit the Y chromosome and are unaffected. AZFc deletions are compatible with sperm in the ejaculate or retrieval by micro-TESE, so ICSI can succeed. A genetic deletion cannot be reversed by any treatment. Genetic counselling before ICSI is therefore essential so that the couple make an informed decision.`,
    },
    {
      id: 'q15',
      question: `A newly married 30-year-old man asks why his semen analysis was reported as abnormal with a total motility of 38%, a concentration of 20 million per mL and 5% normal forms. Using the WHO 2021 lower reference limits, which parameter is below the limit?`,
      options: [
        `Concentration`,
        `Normal morphology`,
        `None of the parameters given`,
        `Total motility`,
        `Both concentration and morphology`,
      ],
      correctAnswer: 3,
      explanation: `The WHO 2021 lower reference limits are 16 million per mL for concentration, 42% for total motility and 4% for normal forms. His concentration (20 million per mL) and morphology (5%) are above these limits, while total motility of 38% is below 42%. Under the 2010 limit of 40% it would also have been low. The result should be repeated, and he should be told that a single borderline parameter only modestly reduces the chance of natural conception.`,
    },
    {
      id: 'q16',
      question: `A 38-year-old man with azoospermia and FSH twice the upper reference limit has testes of 10 mL each. Karyotype is 46,XY and there is no Y microdeletion. His wife is 34 years old. Which sperm retrieval technique offers the highest chance of finding sperm?`,
      options: [
        `Microdissection testicular sperm extraction (micro-TESE)`,
        `Percutaneous epididymal sperm aspiration (PESA)`,
        `Microsurgical epididymal sperm aspiration (MESA)`,
        `Testicular fine-needle aspiration of a single site`,
        `Vasal aspiration`,
      ],
      correctAnswer: 0,
      explanation: `This is non-obstructive azoospermia, in which spermatogenesis is patchy. Micro-TESE uses the operating microscope to find the dilated tubules most likely to contain sperm and gives the highest retrieval rate with the least tissue removed. Epididymal and vasal techniques (PESA, MESA, vasal aspiration) depend on sperm reaching the ducts, which happens in obstruction, not NOA. Single-site needle aspiration samples too little tissue and has a low yield in NOA.`,
    },
    {
      id: 'q17',
      question: `A 27-year-old man has a prolactin level of 3,500 mIU/L, low testosterone, low LH, reduced libido and oligozoospermia. MRI shows a 7 mm pituitary adenoma. Visual fields are normal. What is the first-line treatment?`,
      options: [
        `Transsphenoidal surgery`,
        `Testosterone replacement`,
        `Pituitary radiotherapy`,
        `Clomiphene citrate`,
        `Cabergoline`,
      ],
      correctAnswer: 4,
      explanation: `A microprolactinoma causing hypogonadotrophic hypogonadism is treated first with a dopamine agonist; cabergoline normalises prolactin, shrinks the tumour and usually restores gonadotrophin secretion and spermatogenesis. Surgery is reserved for intolerance or resistance, and radiotherapy is rarely used. Testosterone would suppress spermatogenesis further and leaves the cause untreated. Clomiphene cannot overcome the prolactin-mediated suppression of GnRH and does not treat the tumour.`,
    },
    {
      id: 'q18',
      question: `A 36-year-old man with severe oligozoospermia (1 million per mL) asks about IUI. His wife is 31 years old with normal tubes and ovulation. After sperm preparation, the total motile count is well below 1 million. Which form of assisted reproduction is most appropriate?`,
      options: [
        `Timed intercourse for another year`,
        `Intrauterine insemination`,
        `Intracytoplasmic sperm injection`,
        `Conventional IVF`,
        `Donor sperm insemination as first-line`,
      ],
      correctAnswer: 2,
      explanation: `With a total motile count after preparation far below the few million generally needed for IUI, the chance of success with IUI or with conventional IVF (which needs many motile sperm around each oocyte) is low. ICSI requires only one sperm per oocyte and is the method of choice for severe male factor. Further timed intercourse wastes time. Donor sperm is reserved for when the man's own sperm cannot be used or the couple choose it, not as first-line here.`,
    },
    {
      id: 'q19',
      question: `During an elective right inguinal herniotomy in a 3-year-old boy, which step most effectively protects his future fertility?`,
      options: [
        `Routine placement of a mesh to prevent recurrence`,
        `Identifying the vas and vessels and separating the sac without grasping the vas with forceps`,
        `Ligating the sac together with the cord structures to avoid bleeding`,
        `Excising the hernial sac with the cremaster and spermatic fascia en bloc`,
        `Delaying surgery until after puberty`,
      ],
      correctAnswer: 1,
      explanation: `The paediatric vas is tiny and easily crushed, divided or devascularised; careful identification and gentle separation of the sac from the vas and vessels, without toothed forceps, prevents iatrogenic obstruction that may present years later as azoospermia. Mesh is not used in paediatric herniotomy and can itself cause vasal obstruction. Ligating or excising cord structures with the sac damages the vas. Delay risks incarceration, which can also cause testicular infarction.`,
    },
    {
      id: 'q20',
      question: `A 30-year-old man with oligozoospermia (12 million per mL) and normal hormones has no varicocele and no identifiable cause. He asks for "fertility drugs" and wants to know about antioxidant supplements. Which statement is most accurate?`,
      options: [
        `Testosterone will raise his sperm count`,
        `Antioxidants have been proven in large trials to double live birth rates`,
        `Empirical antibiotics should be given for three months`,
        `Evidence for empirical drugs and antioxidants in idiopathic infertility is weak, and they should not delay effective treatment`,
        `Clomiphene is contraindicated in all men`,
      ],
      correctAnswer: 3,
      explanation: `In idiopathic oligozoospermia, clomiphene, aromatase inhibitors and antioxidants have at most modest, low-quality evidence; the MOXI trial showed no benefit of antioxidants on semen or live birth, and a Cochrane review rated the evidence low. They must not delay assisted reproduction when indicated, especially if the female partner is older. Testosterone suppresses spermatogenesis. Antibiotics without proven infection are not indicated. Clomiphene is used off-label in selected men, so it is not contraindicated in all.`,
    },
    {
      id: 'q21',
      question: `A 28-year-old man with sickle cell anaemia (HbSS) has frequent crises and his haematologist plans to start hydroxyurea. He is newly married and hopes to have children within a few years. What is the most appropriate advice regarding his fertility?`,
      options: [
        `Hydroxyurea has no effect on male fertility`,
        `He should refuse hydroxyurea until he has completed his family`,
        `Testosterone should be given with hydroxyurea to protect spermatogenesis`,
        `Semen analysis is pointless in sickle cell disease`,
        `Counsel him that hydroxyurea may impair spermatogenesis, offer semen analysis and sperm banking before starting, and arrange genotype testing for his wife`,
      ],
      correctAnswer: 4,
      explanation: `Hydroxyurea can reduce sperm concentration and motility, often reversibly but not always, so men should be counselled and offered pre-treatment semen analysis and sperm cryopreservation where available. Refusing a disease-modifying drug that reduces crises and mortality is not appropriate advice. Testosterone would further suppress spermatogenesis. Men with sickle cell disease often have abnormal semen independent of treatment, so analysis is informative. His wife's haemoglobin genotype determines the risk of an affected child.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old man has severe oligozoospermia. Semen volume is 0.9 mL with a pH of 6.8, and both vasa are palpable. Transrectal ultrasound shows dilated seminal vesicles and a 12 mm midline prostatic cyst. What is the most appropriate surgical treatment?`,
      options: [
        `Transurethral resection of the ejaculatory ducts`,
        `Microsurgical vasoepididymostomy`,
        `Bilateral vasovasostomy`,
        `Micro-TESE`,
        `Open prostatectomy`,
      ],
      correctAnswer: 0,
      explanation: `Low-volume, acidic semen with severe oligozoospermia, palpable vasa, dilated seminal vesicles and a midline cyst indicate ejaculatory duct obstruction, which is treated by transurethral resection of the ejaculatory ducts or unroofing of the cyst. Vasoepididymostomy and vasovasostomy address epididymal and vasal obstruction, which are not present. Micro-TESE is for NOA. Open prostatectomy is an inappropriate, highly morbid operation for this condition. Complications of TURED include retrograde ejaculation and urinary reflux into the ducts.`,
    },
    {
      id: 'q23',
      question: `A 31-year-old man had a microsurgical left subinguinal varicocelectomy six weeks ago. He asks when he should repeat his semen analysis to judge the result. What is the best advice?`,
      options: [
        `At two weeks, because improvement is immediate`,
        `Immediately, because the testis recovers within days`,
        `At about three months and again at about six months`,
        `Only after two years`,
        `Never, because conception is the only measure of success`,
      ],
      correctAnswer: 2,
      explanation: `Spermatogenesis takes roughly 64–74 days, with further time for epididymal transit, so any improvement after varicocele repair appears from about three months and may continue to six months or longer. Testing at two weeks or immediately reflects sperm produced before surgery. Waiting two years wastes time that the female partner may not have. Semen analysis is a useful interim measure, helping the couple decide whether to proceed to assisted reproduction.`,
    },
    {
      id: 'q24',
      question: `A 34-year-old man with secondary infertility is found to have a firm, non-tender 1 cm nodule within the left testis on examination during infertility evaluation. Semen shows moderate oligozoospermia. What is the most appropriate next step?`,
      options: [
        `Reassure him and repeat examination in a year`,
        `Varicocele repair`,
        `Antibiotics for presumed orchitis`,
        `Scrotal ultrasound and serum tumour markers, with sperm banking before any orchidectomy`,
        `Fine-needle aspiration biopsy of the nodule through the scrotum`,
      ],
      correctAnswer: 3,
      explanation: `A firm intratesticular nodule is a testicular cancer until proved otherwise, and infertile men have an increased risk. He needs scrotal ultrasound and tumour markers (AFP, beta-hCG, LDH), and, because orchidectomy and possible chemotherapy may worsen fertility, sperm should be banked first. Observation risks progression. There is no varicocele and no sign of infection. Transscrotal needle biopsy of a suspected testicular tumour is contraindicated because of the risk of seeding into scrotal lymphatics.`,
    },
    {
      id: 'q25',
      question: `A 37-year-old woman and her 39-year-old husband have 3 years of infertility. He has a grade II left varicocele and a concentration of 10 million per mL with 25% progressive motility. She has a reduced ovarian reserve and her gynaecologist recommends IVF. What is the most appropriate advice regarding the varicocele?`,
      options: [
        `Repair the varicocele and delay IVF for at least one year`,
        `Proceed with IVF or ICSI without delaying for varicocele repair`,
        `Embolise the varicocele and repeat semen analysis before any decision`,
        `Repair both sides, assuming bilateral subclinical disease`,
        `Treat with testosterone to improve semen while awaiting IVF`,
      ],
      correctAnswer: 1,
      explanation: `The couple's chance of a live birth depends mainly on the female partner's age and ovarian reserve. Varicocele repair takes three to six months or more to improve semen and offers little when IVF or ICSI is already required for a female factor, so guidelines advise proceeding with assisted reproduction without delay. Delaying a year, or embolising first, wastes time she does not have. Subclinical varicoceles are not repaired. Testosterone would suppress spermatogenesis and could make ICSI harder.`,
    },
  ],
};

export default article;
