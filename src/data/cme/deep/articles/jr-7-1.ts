import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Evidence-Based Surgery and Critical Appraisal of the Literature',
  overview: `Every surgical decision rests on a claim about what will happen to the patient. When we tell a mother that her son's appendicitis needs an operation, when we choose a mesh repair over a Bassini repair, or when we give one dose of cefazolin rather than five days of ceftriaxone, we are making a prediction about benefit and harm. Evidence-based surgery is the discipline of making those predictions on the best information available, rather than on habit, the preference of the most senior person on the ward round, or what the last textbook we read happened to say.

The classic definition comes from David Sackett and colleagues, writing in 1996: evidence-based medicine is the conscientious, explicit and judicious use of current best evidence in making decisions about the care of individual patients. The definition has three parts that are often forgotten. The evidence must be the best available, not simply the most recent or the most loudly promoted. It must be integrated with clinical expertise, because only the surgeon at the bedside can judge whether this patient resembles the patients in the trial. And it must respect the values and circumstances of the patient, who may weigh a small risk of recurrence very differently from the surgeon.

Surgery has a complicated relationship with evidence. Many of our operations entered practice through the work of gifted individuals, were refined by trial and error, and were never compared with an alternative in a randomised trial. Operations are hard to blind, the result depends on the skill of the operator, techniques change while a trial is running, and patients and surgeons often have strong preferences that make randomisation difficult. These problems are real, but they are reasons to design studies cleverly, not reasons to abandon evidence. When surgical dogma has been tested properly it has sometimes been overturned: arthroscopic washout for knee osteoarthritis did no better than a sham procedure, routine nasogastric decompression after laparotomy has not been shown to help, and many patients with uncomplicated appendicitis recover with antibiotics alone.

For the junior resident preparing for the West African College of Surgeons (WACS) and National Postgraduate Medical College of Nigeria (NPMCN) examinations, this subject has two faces. It is examined directly, in questions on study design, bias, the interpretation of a 2 × 2 table, the meaning of a confidence interval, and the calculation of the number needed to treat. It is also the foundation of the dissertation that every trainee must complete, and of the journal clubs, audits and morbidity and mortality meetings that shape a surgical career. A surgeon who cannot read a paper critically will be at the mercy of whoever wrote it.

This lecture follows the five steps of evidence-based practice: ask, acquire, appraise, apply and assess. It covers how to frame an answerable question, how to search the literature with the resources available in a Nigerian teaching hospital, the hierarchy of study designs and why it exists, the sources of bias and how to recognise them, the appraisal of randomised trials, observational studies, diagnostic accuracy studies and systematic reviews, the statistics a surgeon must understand, the grading of evidence and guidelines, and finally audit, research ethics and the practice of evidence-based surgery where resources are limited.`,
  learningObjectives: [
    'Define evidence-based surgery, describe its three components and outline the five steps of evidence-based practice',
    'Convert a clinical problem into an answerable PICO question and choose the study design best suited to answer it',
    'Search the literature efficiently using PubMed, the Cochrane Library and Research4Life resources available in Nigeria',
    'Describe the hierarchy of evidence, the main sources of bias and confounding, and the special difficulties of surgical trials',
    'Critically appraise a randomised controlled trial, a cohort study, a case-control study, a diagnostic accuracy study and a systematic review using structured checklists',
    'Calculate and interpret relative risk, odds ratio, absolute risk reduction, number needed to treat, sensitivity, specificity, predictive values and likelihood ratios',
    'Interpret p values, confidence intervals, statistical power and forest plots, and distinguish statistical from clinical significance',
    'Explain how GRADE rates the certainty of evidence and how guidelines are appraised and adapted to a resource-limited setting',
    'Distinguish clinical audit from research and describe the ethical and regulatory requirements for surgical research in Nigeria'
  ],
  sections: [
    {
      title: 'What Evidence-Based Surgery Is and Is Not',
      content: `Evidence-based surgery is the application of the principles of evidence-based medicine to the selection, timing and conduct of surgical care. It is not a separate science. It borrows its tools from clinical epidemiology and biostatistics, and adapts them to the peculiarities of operative practice.

The three components can be drawn as overlapping circles: research evidence, clinical expertise and patient values. Good decisions sit where all three overlap. A decision based on evidence alone ignores the fact that the patient in front of us may be older, sicker or poorer than the trial participants. A decision based on expertise alone repeats the errors of the past. A decision based on patient preference alone abandons the professional duty to advise. Later writers added a fourth element, the clinical state and circumstances of the patient, including what the hospital can actually provide.`,
      subsections: [
        {
          title: 'A short history',
          content: `The idea that treatments should be tested is old. James Lind compared remedies for scurvy among sailors in 1747, in what is often called the first controlled clinical trial. Ernest Codman, a Boston surgeon in the early twentieth century, argued for the end result idea: every hospital should follow its patients long enough to know whether the treatment worked, and should publish its failures. He was ridiculed at the time, but his idea is the root of modern surgical audit and outcome registries.

Archibald Cochrane, a British epidemiologist, argued in his 1972 book Effectiveness and Efficiency that health services should rest on treatments shown to work in randomised trials, and in 1979 he criticised the profession for not having organised critical summaries of those trials, specialty by specialty. The Cochrane Collaboration, founded in 1993 and named after him, now produces systematic reviews across every field, including surgery. The term evidence-based medicine was popularised by Gordon Guyatt and the McMaster University group in the early 1990s, and Sackett's 1996 editorial in the BMJ gave the definition still quoted today.

In surgery, a series of papers in the Lancet in 2009 described the difficulties of evaluating surgical innovation and proposed the IDEAL framework, which sets out how a new operation should move from first use in humans to a definitive randomised comparison and long-term surveillance.`
        },
        {
          title: 'Common misconceptions',
          content: `Several misunderstandings recur in journal clubs and examination answers:

- **Evidence-based means randomised trials only.** The best evidence depends on the question. A trial is ideal for comparing treatments, but prognosis is best studied in cohorts, and rare harms are often first detected in case reports.
- **Absence of evidence is evidence of absence.** A small trial that finds no significant difference has not shown that two treatments are equal; it may simply have been too small.
- **Evidence-based medicine is cookbook medicine.** The method explicitly requires the clinician to judge whether evidence applies to the patient.
- **Old practice is wrong and new practice is right.** Novelty is not evidence. Many new devices enter practice on thin data, and some are later withdrawn.
- **Statistical significance means clinical importance.** A large study can show a statistically significant but trivial difference.`
        },
        {
          title: 'The five steps of evidence-based practice',
          content: `The practical method is usually taught as five steps:

1. Ask a focused clinical question that can be answered.
2. Acquire the best evidence by an efficient search.
3. Appraise that evidence for validity, size of effect and applicability.
4. Apply the evidence to the patient, combining it with expertise and the patient's values.
5. Assess the outcome and your own performance, and refine the process.

The rest of this lecture follows these steps. In daily practice the busy surgeon rarely performs all five from scratch. More often the work has already been done by a guideline panel or a systematic review, and the task is to judge whether that summary is trustworthy and applies locally.`
        }
      ]
    },
    {
      title: 'Asking an Answerable Clinical Question',
      content: `Clinical questions are of two kinds. Background questions ask for general knowledge: what causes Marjolin ulcer, or what is the blood supply of the radial forearm flap. Textbooks answer these well. Foreground questions ask about a specific decision for a specific kind of patient: in adults with a burn of more than 20% total body surface area, does early excision and grafting reduce mortality compared with delayed excision? Foreground questions are the ones evidence-based practice addresses, and they need a precise structure.`,
      subsections: [
        {
          title: 'The PICO framework',
          content: `A well-built foreground question has four elements, remembered as PICO, sometimes extended to PICOT or PICOS:

| Element | Meaning | Example |
|---|---|---|
| P | Patient, population or problem | Adults with uncomplicated acute appendicitis confirmed on CT |
| I | Intervention or exposure | Antibiotic treatment without operation |
| C | Comparison | Appendicectomy |
| O | Outcome | Treatment success at one year, complications, length of stay |
| T | Time frame | Follow-up of at least one year |
| S | Study design | Randomised controlled trial |

Each element sharpens the search. The population tells you whether a study's participants resemble your patient. The outcome should be one that matters to patients, such as death, function, pain or return to work, rather than a surrogate such as a laboratory value, unless the surrogate is known to track the patient-important outcome.`
        },
        {
          title: 'Types of question and the best design',
          content: `Different questions need different study designs. Matching the question to the design is a common examination theme.

| Question type | Example in surgery | Best primary design |
|---|---|---|
| Therapy or intervention | Does negative pressure wound therapy speed healing of diabetic foot wounds? | Randomised controlled trial |
| Harm or aetiology | Does smoking increase flap failure? | Cohort study; case-control if the outcome is rare |
| Prognosis | What is five-year survival after resection of Dukes C colon cancer? | Inception cohort |
| Diagnosis | How accurate is ultrasound for acute appendicitis in children? | Cross-sectional study against a reference standard |
| Prevalence | How common is keloid among patients attending a surgical outpatient clinic? | Cross-sectional survey |
| Experience or meaning | How do women experience mastectomy in our community? | Qualitative study |
| Cost | Is day-case hernia repair cheaper than inpatient repair? | Economic evaluation alongside a trial |

It would be unethical to randomise patients to smoking, so harm questions are usually answered by observational designs. A rare outcome, such as a cancer arising in a chronic scar, is best studied by starting with the cases and looking back for exposures, which is a case-control design.`
        },
        {
          title: 'Primary and secondary outcomes',
          content: `A study should state one primary outcome in advance; the sample size is calculated for it. Secondary outcomes are useful but exploratory. Be wary when a paper's abstract emphasises a secondary outcome that happened to reach significance while the primary outcome did not.

Composite outcomes combine several events, such as death, myocardial infarction or reoperation, into one. They increase the number of events and so the power of a trial, but they can mislead when the components differ greatly in importance and the effect is driven by the least serious one. Always look at the individual components.

Surrogate outcomes, such as a fall in wound area at two weeks or a laboratory marker, are attractive because they are quick to measure. They are only valid when changing the surrogate reliably changes the outcome patients care about, such as complete healing, amputation or death.`
        }
      ]
    },
    {
      title: 'Acquiring the Evidence: Searching Efficiently',
      content: `Most surgeons search badly: a few words typed into a general search engine, and the first result that agrees with what they already believed. An efficient search starts with the most processed, pre-appraised sources and moves to individual studies only when necessary.

Haynes described a hierarchy of evidence resources, later expressed as the 6S pyramid. At the top are computerised decision support systems linked to the patient record. Below them are summaries such as evidence-based textbooks and guidelines, then synopses of syntheses, syntheses (systematic reviews), synopses of single studies, and finally single studies. The higher you start, the less appraisal you must do yourself, but the more you depend on the quality of whoever did the summarising.`,
      subsections: [
        {
          title: 'Databases and where to find them',
          content: `The main resources a Nigerian surgical trainee should know:

| Resource | What it contains | Access |
|---|---|---|
| PubMed (MEDLINE) | Over 30 million citations in biomedicine, indexed with MeSH terms | Free online |
| Cochrane Library | Cochrane systematic reviews and the CENTRAL register of trials | Abstracts free; full reviews free in many low-income countries |
| Embase | European and pharmacological literature, more conference abstracts | Subscription; ask the medical library whether it is available |
| Research4Life (HINARI) | Full text of thousands of journals for institutions in eligible low- and middle-income countries | Institutional login through the medical library |
| African Journals Online (AJOL) | Many African journals, including Nigerian surgical journals | Free or low-cost |
| Google Scholar | Broad coverage including grey literature and citations | Free, but unfiltered |
| Clinical trial registries | ClinicalTrials.gov, WHO ICTRP, Pan African Clinical Trials Registry | Free; useful for unpublished and ongoing trials |
| Guideline sources | NICE, WHO, specialty societies | Free online |

Many trainees do not know that their teaching hospital library may have Research4Life access. Ask the librarian; it opens much of the literature that otherwise sits behind a paywall.`
        },
        {
          title: 'Building a search strategy',
          content: `A structured search uses the PICO elements:

1. Write down synonyms for each element. For appendicitis: appendicitis, appendiceal inflammation. For antibiotics: antibiotic, antimicrobial, non-operative management, conservative treatment.
2. Combine synonyms within an element with OR, which widens the search.
3. Combine different elements with AND, which narrows it.
4. Use NOT sparingly, because it can remove relevant papers.
5. Use truncation (append an asterisk to a word stem in the database search box, for example appendic followed by the asterisk) to capture word endings, and quotation marks for exact phrases.
6. Use MeSH terms in PubMed, which index articles by concept regardless of the words the authors used.
7. Apply filters such as the PubMed Clinical Queries for therapy or diagnosis, publication type, age group and date.

A good habit is to save the search and record the date, the database and the number of results. This is essential for a systematic review and useful for a dissertation literature review.`
        },
        {
          title: 'Grey literature and publication bias',
          content: `Studies with positive, exciting results are more likely to be published, published quickly, published in English and published in high-impact journals. Studies with negative results may never appear. This is publication bias, and it makes treatments look better than they are.

To counter it, systematic reviewers search trial registries, conference proceedings, theses and dissertations, and contact authors and manufacturers. Since 2005 the International Committee of Medical Journal Editors has required prospective registration of trials as a condition of publication, which allows readers to compare what was planned with what was reported.

Local dissertations are an important part of the grey literature in West Africa. Much of what is known about the pattern of surgical disease in Nigerian hospitals exists in college dissertations and local journals that are poorly indexed. A thorough search of AJOL and the college libraries often finds local data that international databases miss.`
        }
      ]
    },
    {
      title: 'Study Designs and the Hierarchy of Evidence',
      content: `Study designs are broadly experimental, where the investigator allocates the intervention, or observational, where the investigator watches what happens. Observational studies are further divided into analytical designs, which compare groups, and descriptive designs, which do not.

The hierarchy of evidence ranks designs by their protection against bias for questions about treatment effect. It is a rough guide, not a law. A well-conducted cohort study can be more trustworthy than a small, poorly randomised trial, and the GRADE system, discussed later, explicitly allows evidence to be rated up or down.`,
      subsections: [
        {
          title: 'The main study designs compared',
          content: `| Design | How it works | Strengths | Weaknesses |
|---|---|---|---|
| Randomised controlled trial | Participants randomly allocated to intervention or control and followed forward | Balances known and unknown confounders; strongest test of cause | Expensive, slow, may not reflect real practice; hard to blind in surgery |
| Cohort study | Exposed and unexposed groups followed for outcomes, prospectively or from records | Can measure incidence and several outcomes; good for prognosis and harm | Confounding; loss to follow-up; slow for rare outcomes |
| Case-control study | People with the outcome compared with people without it for past exposures | Efficient for rare diseases; quick and cheap | Recall and selection bias; cannot measure incidence; yields odds ratios |
| Cross-sectional study | Exposure and outcome measured at one point in time | Measures prevalence; good for diagnostic accuracy | Cannot establish which came first |
| Case series and case reports | Description of patients with a condition or treatment | Detects new diseases, rare harms and new techniques | No comparison group; cannot test cause |
| Ecological study | Compares populations rather than individuals | Generates hypotheses cheaply | Ecological fallacy: group associations may not hold for individuals |
| Qualitative study | Interviews, focus groups and observation | Explores experience, beliefs and barriers | Not designed to measure effect size |`
        },
        {
          title: 'Levels of evidence',
          content: `Several schemes exist. The Oxford Centre for Evidence-Based Medicine (OCEBM) levels, revised in 2011, assign levels by question type. For treatment benefit they run approximately as follows:

| Level | Treatment benefit evidence |
|---|---|
| 1 | Systematic review of randomised trials, or n-of-1 trials |
| 2 | Randomised trial, or observational study with a dramatic effect |
| 3 | Non-randomised controlled cohort or follow-up study |
| 4 | Case series, case-control or historically controlled studies |
| 5 | Mechanism-based reasoning |

Many surgical journals ask authors to state a level of evidence, and the older OCEBM scheme with sublevels such as 1a and 2b is still widely quoted in textbooks. Recommendations are then graded, traditionally from A (consistent level 1 studies) to D (level 5 evidence or troublingly inconsistent studies). Examiners accept any recognised scheme provided the principle is clear: designs that better control bias rank higher for questions of treatment effect.`
        },
        {
          title: 'Why randomisation matters',
          content: `In an observational comparison, the patients who receive one treatment almost always differ from those who receive the other. Surgeons operate on fitter patients, offer laparoscopy to slimmer patients and choose flaps for patients with better vessels. If the operated group does better, we cannot tell whether the operation or the selection made the difference. This is confounding by indication.

Randomisation, done properly, makes allocation independent of every patient characteristic, known or unknown. With sufficient numbers the groups are balanced, and any difference in outcome beyond what chance would produce can be attributed to the treatment. No statistical adjustment in an observational study can achieve this for unmeasured confounders, which is why the randomised trial is the reference standard for treatment questions.`
        }
      ]
    },
    {
      title: 'Bias, Confounding and Chance',
      content: `When a study reports an association, there are four possible explanations: chance, bias, confounding, or a true causal effect. Critical appraisal is largely the systematic exclusion of the first three.

Chance is random error. It is reduced by larger samples and quantified by p values and confidence intervals. Bias is systematic error, a deviation from the truth built into the design or conduct of the study; it is not reduced by a larger sample and can even become more convincing as numbers grow. Confounding occurs when a third factor is associated with both the exposure and the outcome and is not on the causal pathway between them.`,
      subsections: [
        {
          title: 'Types of bias',
          content: `The Cochrane framework groups bias in trials into domains, and similar ideas apply to observational studies:

| Bias | What happens | Protection |
|---|---|---|
| Selection bias | Groups differ at baseline because of how patients were allocated or recruited | Random sequence generation and allocation concealment |
| Performance bias | Groups receive different care apart from the intervention, often because staff know the allocation | Blinding of patients and carers; standardised co-interventions |
| Detection bias | Outcomes are measured differently between groups | Blinded outcome assessors; objective outcomes |
| Attrition bias | Patients lost or excluded differ between groups | Complete follow-up; intention-to-treat analysis |
| Reporting bias | Only favourable outcomes are reported | Trial registration; published protocols |
| Recall bias | Cases remember past exposures differently from controls | Records rather than memory; blinded interviewers |
| Lead-time bias | Earlier diagnosis by screening appears to prolong survival | Compare mortality rather than survival from diagnosis |
| Length-time bias | Screening detects slow-growing disease preferentially | Randomised screening trials |
| Verification bias | Only test-positive patients get the reference standard | Apply the reference standard to all |
| Publication bias | Negative studies remain unpublished | Search registries and grey literature |

Surgical studies have additional hazards. The learning curve means a new operation may look worse early in a trial and better later. Expertise bias arises when surgeons skilled in one procedure are compared with surgeons less skilled in the other.`
        },
        {
          title: 'Confounding and how to control it',
          content: `A classic illustration: a study finds that patients who carry matches have more lung cancer. Carrying matches does not cause cancer; smoking is associated with both. In surgery, a cohort may show that patients who receive blood transfusion have more wound infections. Transfusion may be harmful, but sicker patients with larger operations are both more likely to be transfused and more likely to become infected.

Confounding can be controlled at the design stage or the analysis stage:

- **Design.** Randomisation, restriction (studying only one stratum, such as non-smokers) and matching (pairing each case with a control of the same age and sex).
- **Analysis.** Stratification, multivariable regression, and propensity score methods, which estimate each patient's probability of receiving the treatment and then match or weight patients with similar scores.

All analysis-stage methods can adjust only for confounders that were measured, and measured accurately. Residual confounding remains, which is why a well-adjusted observational study still ranks below a trial for causal questions.`
        },
        {
          title: 'Judging causation',
          content: `When trials are impossible, causation is inferred from the body of observational evidence. The Bradford Hill considerations, proposed in 1965, remain the standard framework:

- Strength of the association
- Consistency across studies and settings
- Specificity of the association
- Temporality, the cause preceding the effect, which is the only essential criterion
- Biological gradient, or dose response
- Biological plausibility
- Coherence with what is known of the disease
- Experimental evidence, for example the effect disappearing when the exposure is removed
- Analogy with similar established causes

These are not a checklist to be scored. They guide judgement. The link between cigarette smoking and impaired wound healing and flap necrosis, for example, satisfies temporality, plausibility, dose response and reversal on stopping.`
        }
      ]
    },
    {
      title: 'Randomised Controlled Trials in Surgery',
      content: `The randomised controlled trial (RCT) allocates participants to two or more groups by chance and compares outcomes. In drug trials the method is mature: placebo tablets, double blinding and standardised doses. Surgical trials face particular obstacles, and the appraiser must understand them to judge a surgical trial fairly.`,
      subsections: [
        {
          title: 'Randomisation and allocation concealment',
          content: `Two separate steps protect against selection bias. The first is generation of a truly random sequence, by computer or random number tables. Alternation, date of birth, hospital number and day of the week are not random; they are quasi-randomisation, and the clinician can predict the next allocation.

The second, often confused with the first, is allocation concealment: the person enrolling the patient must not know the next allocation until the patient is irreversibly entered. Methods include central telephone or web randomisation and sequentially numbered, opaque, sealed envelopes opened only after enrolment. Trials with inadequate concealment have been shown to exaggerate treatment effects. Concealment is always possible, even when blinding is not.

Variants of randomisation include block randomisation, which keeps group sizes balanced over time, and stratified randomisation, which balances important prognostic factors such as tumour stage or centre. Cluster randomisation allocates whole groups, such as wards or hospitals, and is used when the intervention acts at that level, such as a surgical safety checklist.`
        },
        {
          title: 'Blinding in operative trials',
          content: `Blinding means that the people involved do not know which treatment a patient received. Up to five groups can be blinded: patients, surgeons, other carers, outcome assessors and data analysts. The terms single blind and double blind are used inconsistently, so a good report states exactly who was blinded.

The operating surgeon can rarely be blinded. Patients can sometimes be blinded with identical dressings over incisions, and outcome assessors can almost always be blinded, for example by having an independent nurse assess wound infection from photographs. When blinding is impossible, objective outcomes such as death or reoperation are less vulnerable to bias than subjective ones such as pain or satisfaction.

Sham surgery, in which the control group undergoes anaesthesia and skin incisions without the therapeutic step, is ethically contentious but has been decisive. The trial by Moseley and colleagues in 2002 found that arthroscopic lavage or debridement for knee osteoarthritis was no better than a sham procedure, and a Finnish sham-controlled trial in 2013 found the same for partial meniscectomy in degenerative meniscal tears. Both changed practice.`
        },
        {
          title: 'Surgical expertise and the learning curve',
          content: `A surgical intervention is a complex package: the operation, the surgeon, the team, the anaesthetic and the aftercare. Results depend on skill, and skill improves with experience. If a new technique is compared while surgeons are still learning it, the trial will be biased against it; if the comparison is made by enthusiasts at high-volume centres, results may not generalise.

Solutions include requiring surgeons to have performed a minimum number of procedures before joining, standardising and auditing the technique (for example with photographs of key steps), and recording surgeon and centre so that their effect can be analysed. In an expertise-based trial, patients are randomised to surgeons who perform only the procedure in which they are expert, rather than every surgeon performing both. This reduces crossover and differential expertise.`
        },
        {
          title: 'Equipoise, consent and recruitment',
          content: `Randomisation is ethical only when there is genuine uncertainty in the expert community about which treatment is better. This is clinical equipoise. An individual surgeon may have a preference, but if the profession as a whole is uncertain, a trial is justified.

Recruitment to surgical trials is difficult. Patients may want to choose their operation, surgeons may be reluctant to relinquish control, and the difference between treatments is often visible, such as an open versus a laparoscopic scar. Explaining uncertainty honestly, using trained recruiters and adopting pragmatic designs improve recruitment. Patient preference trials and cohort designs nested within trials are alternatives when randomisation is refused.

Pragmatic trials ask whether a treatment works in routine practice, with broad inclusion criteria and usual-care surgeons. Explanatory trials ask whether it can work under ideal conditions. Both are legitimate; the reader must know which kind is being read before judging applicability.`
        },
        {
          title: 'Intention to treat and per protocol',
          content: `Patients do not always receive the treatment to which they were allocated. A patient randomised to antibiotics for appendicitis may proceed to appendicectomy; a patient randomised to laparoscopy may be converted to open surgery.

In an intention-to-treat (ITT) analysis, every patient is analysed in the group to which they were randomised, whatever happened afterwards. This preserves the balance created by randomisation and estimates the effect of a policy of offering the treatment, which is what a clinician needs to know. In a per-protocol analysis, only patients who received the allocated treatment as planned are included. This estimates the effect of actually receiving the treatment, but it breaks randomisation, because patients who deviate are usually different.

For superiority trials ITT is the primary analysis. For non-inferiority trials, ITT can make treatments look similar because crossovers dilute differences, so both analyses should be reported and should agree.`
        },
        {
          title: 'Superiority, equivalence and non-inferiority',
          content: `A superiority trial asks whether the new treatment is better. An equivalence trial asks whether two treatments differ by no more than a pre-specified margin in either direction. A non-inferiority trial asks whether the new treatment is not worse than the standard by more than a pre-specified margin, usually because it has other advantages such as being cheaper, less invasive or available without an operating theatre.

The non-inferiority margin must be set in advance and justified clinically. The conclusion depends on where the confidence interval lies relative to that margin, not on the p value of a conventional test. Trials of antibiotics versus appendicectomy, such as the Finnish APPAC trial (2015) and the American CODA trial (2020), are good examples: antibiotics avoided an operation in most patients, but roughly a quarter to a third of patients still needed appendicectomy within the follow-up period, and the conclusion depends on which outcome and margin the reader values.`
        },
        {
          title: 'Other trial designs and effects to recognise',
          content: `Examiners often ask candidates to name a design from a short description:

| Design | How it works | Typical use and caution |
|---|---|---|
| Parallel group | Each patient receives one treatment | The standard design |
| Crossover | Each patient receives both treatments in random order, separated by a washout period | Stable chronic conditions such as analgesia for chronic pain; useless for curative operations, and carry-over effects must be excluded |
| Factorial | Two interventions tested at once, patients randomised to neither, either or both | Efficient, but assumes the two interventions do not interact |
| Cluster | Wards, hospitals or districts are randomised | Interventions delivered at group level; needs a larger sample because patients within a cluster resemble each other |
| Stepped wedge | Clusters cross from control to intervention in random order until all receive it | When an intervention will be rolled out everywhere anyway |
| Split body or within patient | Two treatments applied to two sites on the same patient, such as two halves of a donor site | Common in wound and scar research; each patient is his own control |

Three effects can make an ineffective treatment look useful when there is no concurrent control group. Regression to the mean: patients are often enrolled when their symptoms are at their worst, so they tend to improve whatever is done. The Hawthorne effect: people change their behaviour, and staff improve their care, simply because they know they are being observed. The placebo effect: expectation alone improves subjective outcomes such as pain, and the ritual of an operation is a powerful placebo. A before-and-after study without a control group cannot separate any of these from a true treatment effect.`
        }
      ]
    },
    {
      title: 'Appraising a Randomised Trial Step by Step',
      content: `Structured checklists make appraisal reliable and quick. Widely used tools include the Critical Appraisal Skills Programme (CASP) checklists and the JAMA Users' Guides to the Medical Literature. For assessing risk of bias in systematic reviews, the Cochrane Risk of Bias tool, version 2 (RoB 2), is now standard. For reporting, authors should follow the CONSORT 2010 statement, and its flow diagram is often the fastest way to understand a trial.

Every appraisal answers three questions. Are the results valid? What are the results? Will the results help me care for my patient?`,
      subsections: [
        {
          title: 'Are the results valid?',
          content: `Work through the following:

1. Did the trial address a clearly focused question, with defined population, intervention, comparison and outcome?
2. Was assignment of patients truly randomised, and was allocation concealed?
3. Were the groups similar at the start? Look at the baseline characteristics table, but do not demand p values for baseline differences, because any difference after proper randomisation is by definition due to chance.
4. Were patients, clinicians and outcome assessors blinded as far as possible?
5. Apart from the intervention, were the groups treated equally, with the same follow-up schedule and co-interventions?
6. Were all patients accounted for at the end? Loss to follow-up of more than about 20%, or unequal loss between groups, should worry the reader.
7. Were patients analysed in the groups to which they were randomised?
8. Was the trial stopped early for benefit? Trials stopped early after a small number of events tend to overestimate effects.`
        },
        {
          title: 'What are the results?',
          content: `Next consider the size and precision of the effect:

- How large is the treatment effect? Look for the absolute risk reduction and number needed to treat, not only the relative risk reduction, which sounds impressive even for rare outcomes.
- How precise is it? A narrow 95% confidence interval indicates a precise estimate; a wide interval, even if it excludes no effect, leaves uncertainty about how big the benefit is.
- Were all clinically important outcomes considered, including harms, costs and patient-reported outcomes?
- Was the sample size calculation reported, and did the trial recruit the planned number?

A useful check is to ask whether the conclusion in the abstract matches the primary outcome in the results. Spin, the presentation of non-significant primary results in a favourable light, is common.`
        },
        {
          title: 'Will the results help my patient?',
          content: `Applicability, also called external validity or generalisability, is a judgement:

- Are my patients similar enough to the trial participants? Consider age, disease severity, comorbidity such as HIV or sickle cell disease, nutritional status and time to presentation.
- Can my hospital deliver the intervention as it was delivered in the trial, with the same expertise, equipment, monitoring and follow-up?
- Do the benefits outweigh the harms and costs for this patient, and does the patient agree?
- Are there practical barriers such as drug availability, out-of-pocket cost, or distance from the hospital for follow-up?

A trial of antibiotics for appendicitis in Finland assumed access to CT, reliable follow-up and rapid return if symptoms recurred. Applying it to a patient who lives several hours from a hospital with no CT scanner requires careful thought, not automatic adoption.`
        }
      ]
    },
    {
      title: 'Appraising Observational Studies',
      content: `Much surgical evidence is observational, and some questions can only be answered this way. The STROBE statement guides the reporting of cohort, case-control and cross-sectional studies, and the Newcastle–Ottawa Scale and the ROBINS-I tool are used to assess their risk of bias in systematic reviews.`,
      subsections: [
        {
          title: 'Cohort studies',
          content: `A cohort study identifies people by exposure and follows them for outcomes. A prospective cohort is assembled now and followed into the future; a retrospective (historical) cohort uses existing records to look at exposure and outcome that have already happened, but the logic still runs from exposure to outcome.

Appraisal questions:

- Was the cohort recruited in an acceptable way, representative of the population of interest?
- Was exposure measured accurately and in the same way in both groups?
- Was the outcome measured objectively, and were assessors blind to exposure?
- Were important confounders identified and adjusted for?
- Was follow-up complete and long enough for outcomes to occur?
- For prognosis studies, was the cohort an inception cohort, assembled at a common early point in the disease? Patients collected at a tertiary centre years after diagnosis are survivors and give an optimistic prognosis.

Cohort studies give incidence and relative risk directly, and can study several outcomes of one exposure.`
        },
        {
          title: 'Case-control studies',
          content: `A case-control study starts with the outcome. Cases with the disease and controls without it are compared for past exposures. The design is efficient for rare diseases and diseases with long latency.

The key appraisal points are the selection of controls and the measurement of exposure. Controls should come from the same population that gave rise to the cases, so that had they developed the disease they would have been cases. Hospital controls may have diseases related to the exposure. Exposure should be measured identically, ideally from records, because patients with a disease search their memories more thoroughly than healthy controls, producing recall bias.

Because the investigator chooses the ratio of cases to controls, incidence cannot be calculated, and the measure of association is the odds ratio. When the disease is rare, the odds ratio approximates the relative risk.`
        },
        {
          title: 'Cross-sectional studies and case series',
          content: `Cross-sectional studies measure exposure and outcome at the same time. They are the right design for prevalence and for diagnostic accuracy, but they cannot show which came first. A survey finding that patients with chronic leg ulcers are more often depressed cannot tell us whether the ulcer caused the depression or the reverse.

Case series dominate the surgical literature of West Africa, often as retrospective reviews of a hospital's experience over several years. They are valuable for describing the local pattern of disease, the presentation, the operations done and the complications seen, and they generate hypotheses. They cannot show that one treatment is better than another because there is no concurrent comparison group, the patients are selected, data are often incomplete, and outcomes are rarely assessed in a standard way. When writing or reading a case series, look for consecutive inclusion, a clear denominator, defined outcomes and the proportion lost to follow-up.`
        },
        {
          title: 'Registries and big data',
          content: `Large registries and administrative databases, such as national joint registries and the American College of Surgeons National Surgical Quality Improvement Program (ACS NSQIP), allow study of rare outcomes and real-world practice in very large numbers. Their weaknesses are coding errors, missing variables and confounding. With huge samples, trivial differences become statistically significant, so the clinical importance of any difference must be judged separately.

Africa has far fewer such registries, though international collaborative cohort studies, such as the African Surgical Outcomes Study published in the Lancet in 2018, have begun to describe surgical outcomes across the continent. Contributing complete, accurate data to such collaborations is one of the most valuable things a trainee can do.`
        }
      ]
    },
    {
      title: 'Appraising Diagnostic Test Studies',
      content: `A diagnostic accuracy study compares a test with a reference standard (sometimes called the gold standard) in a group of patients in whom the diagnosis is uncertain. The STARD 2015 statement guides reporting and the QUADAS-2 tool assesses risk of bias. The 2 × 2 table is the foundation of every calculation and is among the most frequently examined topics in primary examinations.`,
      subsections: [
        {
          title: 'The 2 × 2 table',
          content: `| Test result | Disease present | Disease absent |
|---|---|---|
| Positive | a (true positive) | b (false positive) |
| Negative | c (false negative) | d (true negative) |

From this table:

- **Sensitivity** = a / (a + c): the proportion of people with the disease who test positive.
- **Specificity** = d / (b + d): the proportion of people without the disease who test negative.
- **Positive predictive value (PPV)** = a / (a + b): the probability that a person with a positive test has the disease.
- **Negative predictive value (NPV)** = d / (c + d): the probability that a person with a negative test is free of disease.
- **Positive likelihood ratio (LR+)** = sensitivity / (1 minus specificity).
- **Negative likelihood ratio (LR−)** = (1 minus sensitivity) / specificity.
- **Prevalence** = (a + c) / (a + b + c + d).

The mnemonics SnNout and SpPin help: a highly sensitive test, when negative, rules the disease out; a highly specific test, when positive, rules it in.`
        },
        {
          title: 'A worked example',
          content: `Suppose a new ultrasound sign for appendicitis has a sensitivity of 90% and a specificity of 80%, and is tested on 1,000 children with abdominal pain, of whom 100 truly have appendicitis.

| Ultrasound sign | Appendicitis | No appendicitis | Total |
|---|---|---|---|
| Positive | 90 | 180 | 270 |
| Negative | 10 | 720 | 730 |
| Total | 100 | 900 | 1,000 |

The PPV is 90 out of 270, about 33%: two thirds of children with a positive sign do not have appendicitis. The NPV is 720 out of 730, about 98.6%. The LR+ is 0.9 divided by 0.2, giving 4.5, and the LR− is 0.1 divided by 0.8, giving 0.125.

Now apply the same test in a surgical ward where half of the referred children have appendicitis. Sensitivity and specificity are unchanged, but the PPV rises sharply and the NPV falls. Predictive values depend on prevalence; sensitivity, specificity and likelihood ratios, in principle, do not. This is why a test that performs well in a specialist centre may disappoint in a general clinic, and why examiners love to ask about it.`
        },
        {
          title: 'Likelihood ratios and pre-test probability',
          content: `Likelihood ratios are the most useful single summary of a test because they convert a pre-test probability into a post-test probability. Convert the pre-test probability to odds (probability divided by one minus probability), multiply by the likelihood ratio, then convert back. The Fagan nomogram does this graphically.

A rough guide to the impact of likelihood ratios:

| Likelihood ratio | Effect on probability of disease |
|---|---|
| Above 10 | Large increase; often conclusive |
| 5–10 | Moderate increase |
| 2–5 | Small increase |
| 1 | No change; test useless |
| 0.2–0.5 | Small decrease |
| 0.1–0.2 | Moderate decrease |
| Below 0.1 | Large decrease; often conclusive |

The pre-test probability comes from clinical assessment, local prevalence data or a validated score such as the Alvarado score. This is the formal expression of what good surgeons do intuitively: the same test result means different things in different patients.`
        },
        {
          title: 'Bias in diagnostic studies and ROC curves',
          content: `Common flaws include spectrum bias, where the study includes obvious cases and healthy volunteers rather than the difficult patients in whom the test will actually be used, which inflates accuracy; verification bias, where only some patients receive the reference standard; incorporation bias, where the test result forms part of the reference standard; and lack of blinding of those interpreting the test or the reference standard.

When a test gives a continuous result, such as a white cell count or a C-reactive protein level, the threshold chosen trades sensitivity against specificity. A receiver operating characteristic (ROC) curve plots sensitivity against 1 minus specificity at every threshold. The area under the curve (AUC) summarises overall discrimination: 0.5 is no better than chance and 1.0 is perfect. The threshold chosen depends on the consequence of each error: for a test intended to rule out a dangerous condition before discharge, high sensitivity is preferred.`
        }
      ]
    },
    {
      title: 'Statistics Every Surgeon Must Understand',
      content: `Surgeons do not need to perform complex analyses, but they must understand what the numbers in a results section mean, recognise common errors and know which test suits which data. Close collaboration with a statistician from the design stage, not after the data are collected, is the mark of a good researcher.`,
      subsections: [
        {
          title: 'Data types and descriptive statistics',
          content: `| Data type | Examples | Summary | Typical display |
|---|---|---|---|
| Nominal (categorical) | Sex, blood group, wound infection yes or no | Counts and percentages | Bar chart |
| Ordinal | Pain on a 0–10 scale, ASA grade, tumour grade | Median and interquartile range | Bar chart or box plot |
| Continuous, normally distributed | Haemoglobin, height | Mean and standard deviation | Histogram |
| Continuous, skewed | Length of stay, hospital cost | Median and interquartile range | Box plot |
| Time to event | Time to recurrence or death | Median survival; survival at fixed times | Kaplan–Meier curve |

The standard deviation (SD) describes the spread of individual values; in a normal distribution about 68% of values lie within one SD of the mean and about 95% within two. The standard error of the mean (SEM) is the SD divided by the square root of the sample size; it describes the precision of the mean, not the spread of the data. Reporting SEM instead of SD makes data look less variable than they are, a common trick to watch for.`
        },
        {
          title: 'P values, confidence intervals and errors',
          content: `A p value is the probability of observing a result at least as extreme as the one found if the null hypothesis (no difference) were true. It is not the probability that the null hypothesis is true, and it says nothing about the size or importance of an effect. The conventional threshold of 0.05 is arbitrary.

A 95% confidence interval (CI) gives a range of values compatible with the data; loosely, it is the range within which the true effect plausibly lies. If the 95% CI for a difference excludes zero, or for a ratio excludes one, the result is significant at the 5% level. The CI is more informative than the p value because it shows both the direction and the plausible size of the effect.

| | Null hypothesis true | Null hypothesis false |
|---|---|---|
| Reject null (significant result) | Type I error (alpha), false positive | Correct: power (1 minus beta) |
| Do not reject null | Correct | Type II error (beta), false negative |

Power is the probability of detecting a real effect of a given size. Most trials aim for 80–90% power. Many surgical trials are underpowered, so a non-significant result often means the question remains open.`
        },
        {
          title: 'Sample size and multiple testing',
          content: `The sample size calculation requires four inputs: the significance level (usually 0.05), the desired power (usually 80% or 90%), the expected event rate or variability in the control group, and the smallest clinically important difference the trial aims to detect. Smaller differences, rarer events and greater variability all require larger samples. A dissertation proposal without a justified sample size calculation will be sent back.

Testing many outcomes or subgroups increases the chance of a false positive. With 20 independent tests at the 5% level, one significant result is expected by chance alone. Corrections such as the Bonferroni method divide the threshold by the number of tests. Subgroup analyses should be few, pre-specified, biologically plausible and tested by an interaction test, not by comparing p values within each subgroup. The famous demonstration from the ISIS-2 trial, in which aspirin appeared not to help patients born under Gemini or Libra, shows how easily subgroups mislead.`
        },
        {
          title: 'Choosing a statistical test',
          content: `| Comparison | Parametric test | Non-parametric alternative |
|---|---|---|
| Two independent groups, continuous outcome | Unpaired (independent samples) t-test | Mann–Whitney U test |
| Two paired measurements, continuous outcome | Paired t-test | Wilcoxon signed-rank test |
| Three or more independent groups | One-way analysis of variance (ANOVA) | Kruskal–Wallis test |
| Two categorical variables | Chi-square test | Fisher's exact test when expected counts are small |
| Paired categorical data | McNemar's test | |
| Association of two continuous variables | Pearson correlation | Spearman rank correlation |
| Several predictors of a binary outcome | Logistic regression | |
| Time-to-event comparison | Log-rank test; Cox proportional hazards regression | |

Parametric tests assume approximately normal distributions; non-parametric tests use ranks and make fewer assumptions. Correlation does not imply causation, and a correlation coefficient describes linear association only.`
        },
        {
          title: 'Measures of effect: risks and odds',
          content: `For a binary outcome, let the control event rate (CER) be the risk in the control group and the experimental event rate (EER) the risk in the treated group.

| Measure | Calculation | Meaning |
|---|---|---|
| Relative risk (RR) | EER divided by CER | Risk in treated relative to control; 1 means no effect |
| Relative risk reduction (RRR) | (CER minus EER) divided by CER | Proportional reduction in risk |
| Absolute risk reduction (ARR) | CER minus EER | Actual difference in risk |
| Number needed to treat (NNT) | 1 divided by ARR | Patients treated for one to benefit |
| Number needed to harm (NNH) | 1 divided by absolute risk increase | Patients treated for one to be harmed |
| Odds ratio (OR) | Odds of event in treated divided by odds in control | Used in case-control studies and logistic regression |
| Hazard ratio (HR) | Ratio of instantaneous event rates over time | Used in survival analysis |

Worked example: in a trial of antibiotic prophylaxis for an operation, wound infection occurs in 20% of controls and 10% of treated patients. The RR is 0.5, the RRR is 50%, the ARR is 10 percentage points and the NNT is 1 divided by 0.10, which gives ten patients. If the baseline risk were 2% and fell to 1%, the RRR would still be 50%, but the ARR would be only 1 percentage point and the NNT would rise to one hundred. Relative measures are fairly constant across risk groups; absolute benefit depends on baseline risk. This is why prophylaxis is most worthwhile in high-risk patients.`
        },
        {
          title: 'Survival analysis',
          content: `Time-to-event data are complicated by censoring: some patients have not had the event by the end of follow-up, or are lost. Simply calculating the percentage who died ignores how long each patient was observed. The Kaplan–Meier method estimates the probability of survival at each time point, using all patients for as long as they were followed, and is displayed as a stepped curve. Numbers at risk should be printed beneath the curve; the right-hand end, where few patients remain, is unreliable.

Two curves are compared with the log-rank test. The Cox proportional hazards model estimates hazard ratios while adjusting for other variables, assuming that the ratio of hazards is constant over time. When curves cross, that assumption fails. Loss to follow-up is a particular problem in Nigerian cancer surgery, where patients may not return for financial reasons, and if those lost are sicker than those who return, survival will be overestimated.`
        }
      ]
    },
    {
      title: 'Systematic Reviews and Meta-Analysis',
      content: `A narrative review is an expert's summary of selected literature; it is vulnerable to the author's bias in choosing what to cite. A systematic review answers a focused question using explicit, reproducible methods to find, select, appraise and synthesise all relevant studies. A meta-analysis is the statistical combination of results from studies in a systematic review. Not every systematic review should include a meta-analysis: pooling very different studies produces a precise but meaningless number.

The PRISMA 2020 statement guides the reporting of systematic reviews, and its flow diagram shows how many records were identified, screened, excluded with reasons and included. Protocols should be registered in advance, for example in PROSPERO.`,
      subsections: [
        {
          title: 'Appraising a systematic review',
          content: `Key questions, drawn from CASP and the AMSTAR 2 tool:

1. Did the review address a clearly focused question with a registered protocol?
2. Was the search comprehensive, covering several databases, trial registries and grey literature without language restriction?
3. Were study selection and data extraction done independently by two reviewers?
4. Was the risk of bias of each included study assessed with an appropriate tool, such as RoB 2 for trials or ROBINS-I for non-randomised studies?
5. Were the results combined appropriately, with heterogeneity explored?
6. Was publication bias assessed?
7. Are the conclusions supported by the data, with the certainty of evidence graded?

A meta-analysis of small, biased trials remains biased. Garbage in, garbage out.`
        },
        {
          title: 'Reading a forest plot',
          content: `The forest plot is the signature display of meta-analysis:

- Each horizontal line is one study. The square marks the point estimate and its size reflects the study's weight, usually related to sample size and precision; the line is the 95% CI.
- The vertical line of no effect is at 1 for ratios (RR, OR, HR) and at 0 for differences.
- The diamond at the bottom is the pooled estimate; its width is the pooled 95% CI.
- If the diamond does not touch the line of no effect, the pooled result is statistically significant.
- The labels beneath the axis tell you which side favours which treatment. Check them; they vary between plots.
- Heterogeneity statistics are printed below.

In the examination, you may be shown a forest plot and asked which study had the most weight, whether the pooled result is significant, and whether heterogeneity is present.`
        },
        {
          title: 'Heterogeneity and models',
          content: `Heterogeneity means that the results of studies differ more than chance alone would explain. Clinical heterogeneity reflects differences in patients, interventions and outcomes; methodological heterogeneity reflects differences in design and risk of bias; statistical heterogeneity is what the numbers show.

The chi-square (Cochran Q) test detects heterogeneity but has low power with few studies. The I² statistic describes the percentage of variability due to heterogeneity rather than chance. As a rough guide from the Cochrane Handbook, 0–40% may not be important, 30–60% may represent moderate heterogeneity, 50–90% substantial and 75–100% considerable heterogeneity; the bands overlap deliberately because interpretation depends on context.

A fixed-effect model assumes one true effect shared by all studies. A random-effects model assumes the true effects vary and estimates their average, giving relatively more weight to small studies and a wider CI. When heterogeneity is substantial, the reviewer should explore its causes by subgroup analysis or meta-regression rather than simply switch models.`
        },
        {
          title: 'Funnel plots and publication bias',
          content: `A funnel plot displays each study's effect size against a measure of its precision, such as the standard error. In the absence of bias, the points form a symmetrical inverted funnel: large precise studies cluster near the true effect at the top, small imprecise studies scatter widely at the bottom. Asymmetry, typically a gap where small negative studies should be, suggests publication bias, although it can also arise from genuine differences between small and large studies or from poor quality in small trials. Funnel plots are unreliable with fewer than about ten studies.`
        }
      ]
    },
    {
      title: 'From Evidence to Guidelines: GRADE and AGREE',
      content: `Clinicians rarely have time to appraise every primary study. Clinical practice guidelines, developed by expert panels using systematic reviews, translate evidence into recommendations. But guidelines vary in quality, may be influenced by conflicts of interest, and are often written for health systems very different from ours.`,
      subsections: [
        {
          title: 'The GRADE approach',
          content: `The Grading of Recommendations Assessment, Development and Evaluation (GRADE) system is used by WHO, Cochrane, NICE and most major guideline bodies. It rates the certainty of evidence for each outcome, not for each study, in four levels: high, moderate, low and very low.

Evidence from randomised trials starts as high certainty and evidence from observational studies starts as low. It is then rated down or up:

| Rate down for | Rate up for (mainly observational evidence) |
|---|---|
| Risk of bias | Large magnitude of effect |
| Inconsistency (unexplained heterogeneity) | Dose–response gradient |
| Indirectness (different population, intervention or outcome) | Plausible confounding that would reduce the observed effect |
| Imprecision (wide confidence intervals, few events) | |
| Publication bias | |

Recommendations are then classed as strong or conditional (weak), depending on the balance of benefits and harms, the certainty of evidence, patient values and preferences, and resource use. A strong recommendation means most informed patients would choose the action; a conditional one means choices will vary and shared decision making is especially important. A strong recommendation can rest on low-certainty evidence when the balance of benefit and harm is clear.`
        },
        {
          title: 'Appraising a guideline with AGREE II',
          content: `The AGREE II instrument assesses guideline quality in six domains:

- Scope and purpose
- Stakeholder involvement, including patients and the intended users
- Rigour of development: systematic search, explicit links between evidence and recommendations, external review, update procedure
- Clarity of presentation
- Applicability: barriers, resource implications and audit criteria
- Editorial independence: funding and declared conflicts of interest

A guideline developed by a panel whose members hold patents on the device it recommends, with no systematic review behind it, deserves scepticism however prestigious the society that published it.`
        },
        {
          title: 'Adapting guidelines to local practice',
          content: `Guidelines from high-income countries assume resources that may not be available: CT scanning out of hours, low-molecular-weight heparin for every patient, intensive care beds, or reliable pathology turnaround. Adopting them wholesale can be impossible or harmful, while ignoring them wastes the evidence they contain.

The sensible approach is adaptation: keep the evidence, but revisit the recommendations in the light of local resources, costs, disease patterns and values. WHO guidelines are often written with low-resource settings in mind and are a good starting point. The WHO Surgical Safety Checklist, the WHO guidelines on prevention of surgical site infection and the WHO Essential Medicines List are examples of evidence-based standards designed to be usable in Nigerian hospitals.

Where no guideline exists, a local protocol written by the department, based on the best available evidence, agreed by consensus and audited, is far better than every consultant doing something different.`
        }
      ]
    },
    {
      title: 'Applying Evidence at the Bedside',
      content: `The final steps of evidence-based practice turn appraisal into action. Here the patient's values and circumstances, and the surgeon's judgement, become central. Evidence describes average effects in groups; the surgeon must decide for one person.`,
      subsections: [
        {
          title: 'Individualising the benefit',
          content: `Trials report an average effect, but patients differ in baseline risk. Because relative risk reductions tend to be similar across risk groups, a patient's absolute benefit can be estimated by applying the trial's RRR to that patient's own baseline risk. A patient with twice the baseline risk of the trial's control group will have roughly twice the absolute benefit and half the NNT.

Harms must be individualised in the same way. An elderly patient with renal impairment may be more susceptible to the harms of a drug than trial participants who were younger and fitter. Comorbidities common in our setting, including HIV infection, sickle cell disease, malnutrition and late presentation, are often exclusion criteria in trials, so evidence about such patients may be indirect.`
        },
        {
          title: 'Shared decision making',
          content: `Shared decision making means that the surgeon and patient reach a decision together, the surgeon contributing knowledge of the options, benefits and risks, and the patient contributing values, priorities and circumstances. It is most important when the evidence is uncertain, when options have very different trade-offs, and when the recommendation is conditional.

Present risks in absolute terms and natural frequencies: 10 out of 100 people like you will develop a wound infection without this treatment, and 5 out of 100 with it. Avoid quoting only relative reductions, which overstate benefit. Visual aids, such as icon arrays, help patients with limited numeracy. In many Nigerian families, decisions involve spouses and senior relatives, and the cost of each option to the family is a legitimate part of the discussion.`
        },
        {
          title: 'Evidence and the law of consent',
          content: `Modern consent law in many common-law jurisdictions requires the surgeon to disclose material risks and reasonable alternatives, judged from the perspective of a reasonable patient and of the particular patient. The UK Supreme Court's 2015 judgment in Montgomery v Lanarkshire Health Board is often cited. Nigerian courts and the Code of Medical Ethics of the Medical and Dental Council of Nigeria also require informed consent. Knowledge of the evidence is therefore a medico-legal duty: a surgeon cannot disclose alternatives or quantify risks without knowing what the evidence says.`
        }
      ]
    },
    {
      title: 'Audit, Research Ethics and Practice in Limited Resources',
      content: `The fifth step of evidence-based practice, assessment of outcomes, connects to clinical audit and quality improvement. And because the evidence base for surgery in sub-Saharan Africa is thin, trainees who generate good local evidence make a genuine contribution. The Lancet Commission on Global Surgery (2015) estimated that about five billion people lack access to safe, affordable surgical and anaesthesia care when needed, with the greatest gaps in low- and middle-income countries, and called for better data on surgical outcomes from these regions.`,
      subsections: [
        {
          title: 'Audit versus research',
          content: `| Feature | Clinical audit | Research |
|---|---|---|
| Purpose | Measures current practice against an agreed standard | Generates new knowledge about what the best practice is |
| Question | Are we doing what we should be doing? | What should we be doing? |
| Intervention | No new treatment; uses usual care | May involve a new treatment, test or randomisation |
| Ethics approval | Usually needs institutional registration, not full ethics review | Requires research ethics committee approval |
| Generalisability | Local | Intended to be generalisable |

The audit cycle has five stages: choose a topic and set the standard; measure current practice; compare practice with the standard; implement change; and re-audit to close the loop. An audit that is never re-audited has achieved nothing. Morbidity and mortality meetings serve a similar purpose for individual adverse events, and should focus on systems and learning rather than blame.`
        },
        {
          title: 'Ethics and regulation of research',
          content: `The ethical foundation of research involving human participants is the Declaration of Helsinki of the World Medical Association, first adopted in 1964 and revised several times, most recently in 2024; its principles, together with those of the Belmont Report (respect for persons, beneficence and justice), include scientific validity, independent ethical review, informed consent, confidentiality and special protection for vulnerable participants.

In Nigeria, the National Health Research Ethics Committee (NHREC), given a statutory basis by the National Health Act 2014, and the National Code of Health Research Ethics govern research, and every teaching hospital has a health research ethics committee that must approve a study before it starts, including dissertation projects. Clinical trials of drugs and devices also involve the National Agency for Food and Drug Administration and Control (NAFDAC) and should be prospectively registered, for example in the Pan African Clinical Trials Registry.

Research misconduct includes fabrication, falsification and plagiarism, and also duplicate publication, undeclared conflicts of interest and gift authorship. Trainees should also beware predatory journals, which charge publication fees without genuine peer review; check a journal's indexing and publisher before submitting.`
        },
        {
          title: 'The IDEAL framework for surgical innovation',
          content: `New operations do not fit neatly into drug-trial phases. The IDEAL framework describes stages:

| Stage | Name | Typical study | Purpose |
|---|---|---|---|
| 1 | Idea | First-in-human report | Proof of concept |
| 2a | Development | Prospective development study | Refine technique in a few patients |
| 2b | Exploration | Prospective cohort or feasibility trial | Learning curve, wider use, prepare for a trial |
| 3 | Assessment | Randomised trial | Compare with current standard |
| 4 | Long-term study | Registry | Rare and late outcomes, quality control |

A local innovation, such as a modified flap or a low-cost device for negative pressure wound therapy built from locally available materials, should be reported honestly through these stages, with full disclosure of complications and failures, rather than being promoted on the strength of a few good photographs.`
        },
        {
          title: 'Evidence-based practice where resources are limited',
          content: `Practising evidence-based surgery in a Nigerian or wider West African hospital has particular challenges: limited internet access, journal subscriptions out of reach, few local trials, power cuts, patients who pay out of pocket, and high loss to follow-up. Practical responses:

- Use free pre-appraised resources: Cochrane abstracts, WHO guidelines, PubMed with free full-text filters, and Research4Life through the hospital library.
- Hold regular structured journal clubs using a checklist, with a trainee presenting and a consultant supervising.
- Prioritise low-cost, high-value evidence-based interventions: the Surgical Safety Checklist, single-dose antibiotic prophylaxis, early mobilisation, thromboprophylaxis in high-risk patients and appropriate fluid management.
- Design dissertations to answer locally relevant questions with adequate sample size, prospective data collection and defined outcomes, rather than repeating retrospective case series.
- Collaborate in multicentre studies across Nigeria and Africa, which overcome small numbers at any single centre.
- Record outcomes systematically, because a department that does not measure its results cannot know whether it is improving.

The goal is not to copy the practice of wealthy health systems but to make the best decision possible for each patient with the resources available, and to generate the evidence that patients in our region need.`
        }
      ]
    }
  ],
  keyPoints: [
    'Evidence-based surgery integrates the best research evidence with clinical expertise and the patient\'s values and circumstances; no one element is sufficient.',
    'The five steps are ask, acquire, appraise, apply and assess; a focused PICO question drives the search and the choice of study design.',
    'Match the design to the question: trials for therapy, cohorts for prognosis and harm, case-control studies for rare outcomes, cross-sectional studies for prevalence and diagnostic accuracy.',
    'An association may be due to chance, bias, confounding or true causation; appraisal systematically excludes the first three.',
    'Random sequence generation and allocation concealment protect against selection bias; concealment is always possible even when blinding is not.',
    'Intention-to-treat analysis preserves randomisation and is the primary analysis for superiority trials.',
    'Sensitivity, specificity and likelihood ratios describe a test; predictive values depend on prevalence and change from one setting to another.',
    'A p value is not the probability that the null hypothesis is true; confidence intervals show both the direction and the plausible size of an effect.',
    'Relative risk reductions stay fairly constant across risk groups, but absolute benefit and the NNT depend on baseline risk.',
    'A non-significant result from a small trial is often a type II error rather than proof that treatments are equal.',
    'In a forest plot, the diamond is the pooled estimate; if it crosses the line of no effect, the pooled result is not significant; I² describes heterogeneity.',
    'GRADE rates certainty of evidence per outcome as high, moderate, low or very low, and recommendations as strong or conditional.',
    'Audit measures practice against a standard and must be re-audited; research generates new knowledge and requires ethics committee approval.'
  ],
  examTips: [
    'Draw the 2 × 2 table with disease status across the top and test result down the side every time, and label the cells before calculating anything.',
    'When asked for the NNT, convert percentages to proportions, calculate the absolute risk reduction, take its reciprocal and round up to the next whole patient.',
    'Know which measure goes with which design: relative risk from cohorts and trials, odds ratio from case-control studies and logistic regression, hazard ratio from survival analysis.',
    'Distinguish allocation concealment from blinding clearly; examiners frequently test this difference.',
    'In the viva, structure every appraisal as validity, results and applicability, and name a recognised checklist such as CASP or CONSORT.',
    'Learn the definitions of type I and type II errors and power, and remember the four inputs to a sample size calculation.',
    'For audit questions, describe the full audit cycle and emphasise re-audit to close the loop.'
  ],
  clinicalPearls: [
    'Before you change practice on the strength of one paper, ask whether your patients, your theatre and your follow-up resemble those in the study.',
    'Always look for the absolute numbers behind a relative risk reduction; a 50% reduction of a 1% risk helps one patient in a hundred.',
    'A negative result from an ultrasound in a child with a high clinical suspicion of appendicitis does not rule the diagnosis out; the post-test probability depends on where you started.',
    'In a surgical trial, check whether surgeons in each arm were equally experienced; a learning curve can make a good new operation look bad.',
    'When a paper reports mean ± SEM, multiply the SEM by the square root of the sample size to estimate the true spread of the data.',
    'Your own outcomes, measured honestly, are evidence too; an audit of your wound infection rate is more relevant to your next patient than a trial from another continent.',
    'The librarian is an underused member of the surgical team; Research4Life access often opens journals that trainees assume are unavailable.'
  ],
  commonMistakes: [
    'Treating a statistically non-significant difference in a small study as proof that two treatments are equivalent.',
    'Confusing allocation concealment with blinding, or assuming that a trial that could not blind surgeons is therefore worthless.',
    'Quoting the positive predictive value of a test from a specialist centre as if it applied unchanged in a population with a much lower prevalence.',
    'Reporting a relative risk reduction to patients without the absolute risk reduction, which exaggerates benefit.',
    'Using a per-protocol analysis as the main result of a superiority trial, losing the protection of randomisation.',
    'Calling a retrospective case series a cohort study and drawing causal conclusions about which treatment is better.',
    'Performing an audit without an explicit standard, or never re-auditing after the change.',
    'Starting a dissertation without a sample size calculation, a statistician or ethics committee approval.'
  ],
  references: [
    'Sackett DL, Rosenberg WMC, Gray JAM, Haynes RB, Richardson WS. Evidence based medicine: what it is and what it isn\'t. BMJ. 1996;312:71–72.',
    'Straus SE, Glasziou P, Richardson WS, Haynes RB. Evidence-Based Medicine: How to Practice and Teach EBM. 5th ed. Edinburgh: Elsevier; 2018.',
    'Guyatt G, Rennie D, Meade MO, Cook DJ, eds. Users\' Guides to the Medical Literature: A Manual for Evidence-Based Clinical Practice. 3rd ed. New York: McGraw-Hill Education / JAMA; 2015.',
    'Greenhalgh T. How to Read a Paper: The Basics of Evidence-Based Medicine and Healthcare. 6th ed. Oxford: Wiley-Blackwell; 2019.',
    'Schulz KF, Altman DG, Moher D; CONSORT Group. CONSORT 2010 Statement: updated guidelines for reporting parallel group randomised trials. BMJ. 2010;340:c332.',
    'Page MJ, McKenzie JE, Bossuyt PM, et al. The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. BMJ. 2021;372:n71.',
    'Guyatt GH, Oxman AD, Vist GE, et al. GRADE: an emerging consensus on rating quality of evidence and strength of recommendations. BMJ. 2008;336:924–926.',
    'McCulloch P, Altman DG, Campbell WB, et al. No surgical innovation without evaluation: the IDEAL recommendations. Lancet. 2009;374:1105–1112.',
    'Higgins JPT, Thomas J, Chandler J, et al, eds. Cochrane Handbook for Systematic Reviews of Interventions. 2nd ed. Chichester: Wiley-Blackwell / The Cochrane Collaboration; 2019.',
    'von Elm E, Altman DG, Egger M, et al. The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement. Lancet. 2007;370:1453–1457.',
    'Bossuyt PM, Reitsma JB, Bruns DE, et al. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. BMJ. 2015;351:h5527.',
    'Whiting PF, Rutjes AWS, Westwood ME, et al. QUADAS-2: a revised tool for the quality assessment of diagnostic accuracy studies. Ann Intern Med. 2011;155:529–536.',
    'Sterne JAC, Savović J, Page MJ, et al. RoB 2: a revised tool for assessing risk of bias in randomised trials. BMJ. 2019;366:l4898.',
    'Moseley JB, O\'Malley K, Petersen NJ, et al. A controlled trial of arthroscopic surgery for osteoarthritis of the knee. N Engl J Med. 2002;347:81–88.',
    'Salminen P, Paajanen H, Rautio T, et al. Antibiotic therapy vs appendectomy for treatment of uncomplicated acute appendicitis: the APPAC randomized clinical trial. JAMA. 2015;313:2340–2348.',
    'Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386:569–624.',
    'Hill AB. The environment and disease: association or causation? Proc R Soc Med. 1965;58:295–300.',
    'Federal Ministry of Health, Nigeria. National Code of Health Research Ethics. Abuja: National Health Research Ethics Committee.',
    'Sihvonen R, Paavola M, Malmivaara A, et al. Arthroscopic partial meniscectomy versus sham surgery for a degenerative meniscal tear. N Engl J Med. 2013;369:2515–2524.',
    'CODA Collaborative. A randomized trial comparing antibiotics with appendectomy for appendicitis. N Engl J Med. 2020;383:1907–1919.',
    'Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391:1589–1598.',
    'O\'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A resident wants to know whether smoking increases the risk of total flap loss after free tissue transfer. Total flap loss occurs in fewer than 5% of free flaps at her hospital, and the department has detailed records of every free flap performed over 15 years. Which study design would answer her question most efficiently?`,
      options: [
        `A randomised controlled trial allocating patients to smoke or not smoke`,
        `A case-control study comparing smoking history in patients with and without total flap loss`,
        `A cross-sectional survey of smoking prevalence among current flap patients`,
        `A case series describing all patients who suffered total flap loss`,
        `An ecological study comparing smoking rates and flap loss rates across countries`
      ],
      correctAnswer: 1,
      explanation: `The outcome is rare and records exist, so starting from cases with flap loss and comparing their exposure with controls is efficient; a retrospective cohort would also work but needs data on every patient. Randomising people to smoke is unethical. A cross-sectional survey measures prevalence and cannot establish the sequence of exposure and outcome. A case series of failures has no comparison group. An ecological study compares populations and invites the ecological fallacy, telling us nothing reliable about individual patients.`
    },
    {
      id: 'q2',
      question: `In a trial comparing two hernia repair techniques, the trial coordinator prepared a computer-generated random list, and theatre nurses kept the list pinned in the theatre office, where the operating surgeon checked it before seeing the patient on the morning of surgery. Which aspect of trial validity is most compromised?`,
      options: [
        `Random sequence generation`,
        `Blinding of outcome assessors`,
        `Intention-to-treat analysis`,
        `Allocation concealment`,
        `Sample size calculation`
      ],
      correctAnswer: 3,
      explanation: `The sequence itself was properly random, but because the surgeon could see the next allocation before enrolling the patient, he could steer patients towards or away from a technique. This is failure of allocation concealment, which causes selection bias and has been shown to exaggerate treatment effects. Blinding of assessors concerns outcome measurement after surgery. Intention-to-treat relates to analysis. Sample size is unaffected. Central randomisation after enrolment would have solved the problem.`
    },
    {
      id: 'q3',
      question: `A new rapid test for necrotising soft tissue infection is evaluated in 200 patients with suspected infection, of whom 50 have necrotising infection confirmed at surgery. The test is positive in 45 of the 50 with disease and in 30 of the 150 without disease. What is the sensitivity of the test?`,
      options: [
        `90%`,
        `80%`,
        `60%`,
        `85%`,
        `97%`
      ],
      correctAnswer: 0,
      explanation: `Sensitivity is true positives divided by all with disease: 45 of 50, or 90%. Specificity is true negatives divided by all without disease: 120 of 150, or 80%, which is the commonest distractor. The positive predictive value is 45 of 75, or 60%. The negative predictive value is 120 of 125, or 96%, close to the 97% option. Drawing the 2 × 2 table and labelling each cell before calculating avoids confusing these measures.`
    },
    {
      id: 'q4',
      question: `Using the same rapid test for necrotising soft tissue infection, with sensitivity 90% and specificity 80%, a district hospital applies it to all patients with cellulitis, among whom the prevalence of necrotising infection is only 2%. What happens to the test's performance in this population compared with the original study population, where prevalence was 25%?`,
      options: [
        `Sensitivity falls and specificity rises`,
        `Both sensitivity and specificity fall`,
        `The negative predictive value falls`,
        `The positive likelihood ratio falls`,
        `The positive predictive value falls substantially`
      ],
      correctAnswer: 4,
      explanation: `Predictive values depend on prevalence. When prevalence falls from 25% to 2%, most positive results are false positives and the positive predictive value falls sharply, while the negative predictive value rises. Sensitivity, specificity and likelihood ratios are properties of the test and, in principle, do not change with prevalence, although spectrum effects can alter them in practice. This is why a test validated in a specialist centre may generate many false alarms when used for screening in a low-prevalence setting.`
    },
    {
      id: 'q5',
      question: `A trial of antibiotic prophylaxis before a clean-contaminated operation reports wound infection in 15% of the control group and 5% of the treated group. How many patients must receive prophylaxis to prevent one wound infection?`,
      options: [
        `3`,
        `20`,
        `10`,
        `7`,
        `67`
      ],
      correctAnswer: 2,
      explanation: `The absolute risk reduction is 15% minus 5%, which is 10 percentage points or 0.10, and the number needed to treat is its reciprocal, 1 divided by 0.10, which gives ten patients. The relative risk is 0.33 and the relative risk reduction is 67%, which explains the distractors 3 and 67; twenty is the reciprocal of 5%, the treated event rate, and 7 is roughly the reciprocal of 15%. Always compute the absolute difference first.`
    },
    {
      id: 'q6',
      question: `In a trial comparing antibiotics alone with appendicectomy for uncomplicated appendicitis, 30% of patients randomised to antibiotics eventually underwent appendicectomy. The authors analysed all patients in the groups to which they were randomised, regardless of whether they later had an operation. What is the main advantage of this approach?`,
      options: [
        `It preserves the balance between groups created by randomisation`,
        `It estimates the effect of actually receiving antibiotics without surgery`,
        `It increases the statistical power to detect a difference`,
        `It removes the need to blind outcome assessors`,
        `It allows patients who crossed over to be excluded fairly`
      ],
      correctAnswer: 0,
      explanation: `Intention-to-treat analysis keeps every patient in the randomised group, so the prognostic balance achieved by randomisation is maintained, and the result estimates the effect of a policy of offering antibiotics, which is what clinicians need. Estimating the effect of actually receiving the treatment is the aim of a per-protocol analysis, which breaks randomisation. Crossover dilutes differences, so intention-to-treat does not increase power. It has no bearing on blinding, and excluding crossovers is exactly what it avoids.`
    },
    {
      id: 'q7',
      question: `A trial of 60 patients compares two dressings for split-skin graft donor sites. Time to healing was 12 days in one group and 14 days in the other, with p = 0.21, and the authors conclude that the dressings are equally effective. What is the most important criticism of this conclusion?`,
      options: [
        `The p value shows a 21% probability that the dressings are equal`,
        `The difference of two days is too small to matter clinically`,
        `The trial may have been underpowered, so a real difference could have been missed`,
        `A p value above 0.05 proves that the null hypothesis is true`,
        `The authors should have used a one-tailed test to reach significance`
      ],
      correctAnswer: 2,
      explanation: `Absence of evidence is not evidence of absence. A small trial that fails to reach significance may be committing a type II error, and only a confidence interval showing that any difference lies within a pre-defined equivalence margin, ideally in an equivalence trial, supports a claim of equal effect. A p value is not the probability that the null hypothesis is true, and a non-significant result does not prove it. Switching to a one-tailed test after seeing the data is improper.`
    },
    {
      id: 'q8',
      question: `A meta-analysis of eight trials comparing mesh and suture repair of incisional hernia reports a pooled risk ratio for recurrence of 0.45 (95% CI 0.32–0.63) with I² of 15%. Which interpretation is most appropriate?`,
      options: [
        `The result is not statistically significant because the risk ratio is below 1`,
        `There is considerable heterogeneity, so the trials should not have been pooled`,
        `Mesh repair more than doubles the risk of recurrence`,
        `The confidence interval is too wide to draw any conclusion`,
        `Mesh repair reduces the risk of recurrence, with little heterogeneity between trials`
      ],
      correctAnswer: 4,
      explanation: `A risk ratio of 0.45 with a confidence interval wholly below 1 indicates a statistically significant reduction in recurrence with mesh, and an I² of 15% suggests heterogeneity that is probably unimportant. A ratio below 1 favours the intervention; it does not imply non-significance or increased risk. The interval from 0.32 to 0.63 is reasonably precise and excludes no effect. Certainty would still depend on risk of bias in the included trials, which GRADE would assess.`
    },
    {
      id: 'q9',
      question: `A department wishes to know whether its surgeons give antibiotic prophylaxis within 120 minutes before skin incision, as recommended by the WHO global guidelines for the prevention of surgical site infection. A registrar reviews 100 consecutive anaesthetic charts. What best describes this project?`,
      options: [
        `A randomised controlled trial requiring full ethics committee review`,
        `A clinical audit measuring practice against an established standard`,
        `A prospective cohort study of surgical site infection`,
        `A case-control study of antibiotic timing`,
        `A qualitative study of prescribing behaviour`
      ],
      correctAnswer: 1,
      explanation: `The project measures current practice against an agreed standard without testing any new intervention, which defines clinical audit. It should be registered with the hospital audit or quality office, and after implementing change it must be re-audited to close the loop. There is no randomisation, so it is not a trial. It does not follow patients for infection outcomes, so it is not a cohort study, and it does not compare cases with controls or explore experiences through interviews.`
    },
    {
      id: 'q10',
      question: `A cohort study finds that patients who received blood transfusion during major abdominal surgery had twice the rate of surgical site infection of those who were not transfused. Transfused patients were older, had longer operations and more often had malignancy. What is the most likely explanation that must be excluded before concluding that transfusion causes infection?`,
      options: [
        `Recall bias`,
        `Lead-time bias`,
        `Publication bias`,
        `Confounding by indication`,
        `Verification bias`
      ],
      correctAnswer: 3,
      explanation: `Sicker patients undergoing larger operations are both more likely to be transfused and more likely to develop infection, so the association may reflect the reasons for transfusion rather than its effect. This is confounding by indication, addressed by multivariable adjustment, propensity scores or ideally randomisation. Recall bias arises when cases remember exposures differently in case-control studies. Lead-time bias concerns screening and survival. Verification bias affects diagnostic studies, and publication bias operates across studies rather than within one.`
    },
    {
      id: 'q11',
      question: `In a randomised trial of laparoscopic versus open repair of perforated peptic ulcer, blinding of operating surgeons is impossible. Which measure would best reduce bias in the assessment of postoperative wound infection?`,
      options: [
        `Allowing each surgeon to choose the technique he is most comfortable with`,
        `Excluding patients who were converted from laparoscopic to open repair`,
        `Having an independent assessor, unaware of the allocation, diagnose infection using standard criteria`,
        `Increasing the sample size until the result becomes significant`,
        `Using quasi-randomisation by hospital number to simplify allocation`
      ],
      correctAnswer: 2,
      explanation: `When surgeons cannot be blinded, detection bias is reduced by blinding outcome assessors and using objective, standard definitions, such as the CDC surgical site infection criteria, sometimes applied to photographs with incisions covered. Letting surgeons choose techniques destroys randomisation. Excluding conversions breaks intention-to-treat. Increasing sample size reduces random error, not bias, and repeatedly testing until significance is reached is improper. Quasi-randomisation by hospital number allows prediction of allocation and introduces selection bias.`
    },
    {
      id: 'q12',
      question: `A study compares the C-reactive protein (CRP) level in 120 patients with suspected anastomotic leak after colorectal surgery against the findings at CT or relaparotomy. Results are presented as a curve of sensitivity against 1 minus specificity at different CRP thresholds, and the area under the curve is 0.86 for this test. What does that area represent?`,
      options: [
        `The overall ability of CRP to discriminate between patients with and without a leak`,
        `The probability that a patient with a raised CRP has a leak`,
        `The prevalence of anastomotic leak in the study population`,
        `The optimal CRP threshold for diagnosing a leak`,
        `The positive likelihood ratio at the chosen threshold`
      ],
      correctAnswer: 0,
      explanation: `The area under a receiver operating characteristic curve summarises discrimination across all thresholds: 0.5 is no better than chance and 1.0 is perfect, so 0.86 indicates good discrimination. The probability that a patient with a raised CRP has a leak is the positive predictive value, which depends on prevalence and a chosen threshold. The optimal threshold is read from a point on the curve, not its area. Likelihood ratios relate to a specific threshold, not the whole curve.`
    },
    {
      id: 'q13',
      question: `A guideline panel finds that the only evidence available to it on early excision and grafting of deep burns comes from observational studies that consistently show a large reduction in mortality, with a clear relationship between earlier excision and better survival. Using GRADE, how should the certainty of this evidence be handled?`,
      options: [
        `It must be rated very low because no randomised trials exist`,
        `It must be rated high because the effect is consistent`,
        `It cannot be graded and no recommendation can be made`,
        `It starts as low and may be rated up for a large effect and a dose–response gradient`,
        `It starts as moderate and is rated down for indirectness`
      ],
      correctAnswer: 3,
      explanation: `In GRADE, observational evidence starts at low certainty. It may be rated up when there is a large magnitude of effect, a dose–response gradient, or when plausible confounding would have reduced the observed effect. It is not automatically very low, and consistency alone does not make it high. GRADE always allows a recommendation, which may still be strong if the balance of benefit and harm is clear. Observational evidence does not start at moderate certainty.`
    },
    {
      id: 'q14',
      question: `A trial reports that a new drug reduces the risk of postoperative venous thromboembolism by 50%. In the trial, the risk fell from 2% in the control group to 1% in the treated group. A surgeon is counselling a low-risk patient. Which statement best communicates the benefit?`,
      options: [
        `The drug halves your risk, so you should definitely take it`,
        `About 100 patients like those in the trial need treatment for one to avoid a clot`,
        `The drug prevents clots in 50 out of 100 patients who take it`,
        `The drug reduces your risk from 2% to zero`,
        `Without the drug you have a 50% chance of a clot`
      ],
      correctAnswer: 1,
      explanation: `The absolute risk reduction is 1 percentage point, so the number needed to treat is about 100, and a low-risk patient may have even less absolute benefit. Quoting only the 50% relative reduction exaggerates benefit and can mislead. The statement that clots are prevented in 50 out of 100 patients confuses relative with absolute risk. The risk does not fall to zero, and a 50% chance of a clot misreads the relative reduction as a baseline risk. Absolute terms support shared decisions.`
    },
    {
      id: 'q15',
      question: `A surgical journal publishes a sham-controlled trial in which patients with chronic knee pain were randomised to arthroscopic debridement or skin incisions alone under the same anaesthetic, with patients and outcome assessors blinded. Both groups improved equally. What is the most important lesson from this design?`,
      options: [
        `Sham-controlled trials are never ethically acceptable in surgery`,
        `Arthroscopic debridement causes harm in all patients`,
        `Improvement after surgery always proves the operation works`,
        `Blinding is irrelevant when the outcome is subjective`,
        `Part of the benefit attributed to an operation may be a placebo effect and natural history`
      ],
      correctAnswer: 4,
      explanation: `When both groups improve equally, the improvement after real surgery reflects placebo effects, regression to the mean and natural history rather than the therapeutic step. This was shown for arthroscopic surgery in knee osteoarthritis by Moseley and colleagues. Sham trials are contentious but can be ethical with full consent and genuine equipoise. The trial showed no benefit rather than universal harm. Improvement after surgery alone proves nothing without a control, and blinding matters most for subjective outcomes such as pain.`
    },
    {
      id: 'q16',
      question: `A resident designs a dissertation comparing wound infection after two skin preparation solutions. He expects an infection rate of 20% with the standard solution and wants to detect a reduction to 10%. Which change would increase the number of patients required?`,
      options: [
        `Accepting 80% rather than 90% power`,
        `Aiming to detect a reduction to 5% rather than 10%`,
        `Raising the significance level from 0.01 to 0.05`,
        `Aiming to detect a smaller reduction, from 20% to 15%`,
        `Using a one-sided rather than a two-sided significance test`
      ],
      correctAnswer: 3,
      explanation: `Sample size rises when the difference to be detected is smaller, so aiming to detect a fall from 20% to 15% needs many more patients. Accepting lower power and raising the significance level from 0.01 to 0.05 both reduce the sample size. Aiming for a larger difference, to 5%, also reduces it. A one-sided test needs fewer patients, although it is rarely justified because a new treatment could be worse. The four inputs are alpha, power, baseline rate and the minimum important difference.`
    },
    {
      id: 'q17',
      question: `A paper on length of hospital stay after major burns reports a mean of 28 days and a standard deviation of 31 days, with a range of 3–180 days. Which summary would describe these data most appropriately?`,
      options: [
        `Mean and standard error of the mean`,
        `Median and interquartile range`,
        `Mean and 95% confidence interval`,
        `Mode and range`,
        `Mean and standard deviation, as reported`
      ],
      correctAnswer: 1,
      explanation: `Length of stay is typically right-skewed, and a standard deviation larger than the mean, with a long tail to 180 days, confirms that these data are not normally distributed. The median and interquartile range describe skewed data better. The standard error describes the precision of the mean, not the spread, and makes data look less variable. A confidence interval describes uncertainty about the mean rather than the distribution. The mode is rarely useful for continuous data, and the mean is distorted by outliers.`
    },
    {
      id: 'q18',
      question: `A resident compares the mean postoperative pain scores, measured on a continuous visual analogue scale and approximately normally distributed, between two independent groups receiving different analgesic regimens. Which statistical test is most appropriate?`,
      options: [
        `Unpaired (independent samples) t-test`,
        `Paired t-test`,
        `Chi-square test`,
        `McNemar's test`,
        `Log-rank test`
      ],
      correctAnswer: 0,
      explanation: `Two independent groups with an approximately normally distributed continuous outcome are compared with the unpaired t-test; if the data were skewed, the Mann–Whitney U test would be used. A paired t-test is for two measurements on the same patients, such as before and after treatment. The chi-square test compares categorical data. McNemar's test is for paired categorical data. The log-rank test compares survival curves for time-to-event outcomes, not pain scores at one time.`
    },
    {
      id: 'q19',
      question: `A trial of a new wound dressing has a primary outcome of complete healing at 12 weeks, which shows no significant difference. The abstract highlights a significant reduction in pain at dressing change, one of 14 secondary outcomes, and concludes that the dressing should be adopted. What is the best response to this report?`,
      options: [
        `Adopt the dressing because pain matters to patients`,
        `Accept the conclusion because secondary outcomes are pre-specified`,
        `Reject the trial entirely as fraudulent`,
        `Repeat the analysis using a per-protocol approach to find significance`,
        `Treat the pain finding as hypothesis-generating, given multiple testing and a negative primary outcome`
      ],
      correctAnswer: 4,
      explanation: `With 14 secondary outcomes, at least one significant result is likely by chance, and emphasising it while the primary outcome was negative is spin. The pain finding may be real but should be confirmed in a trial designed for that outcome. Pain matters, but a chance finding is not reliable evidence. Pre-specification does not remove the multiple-testing problem. There is no evidence of fraud, and searching for significance through alternative analyses is itself a form of bias.`
    },
    {
      id: 'q20',
      question: `A case-control study of Marjolin ulcer compares 40 patients with squamous cell carcinoma arising in burn scars with 120 patients with chronic burn scar ulcers without malignancy, examining duration of the ulcer. What measure of association should be reported?`,
      options: [
        `Relative risk`,
        `Incidence rate`,
        `Odds ratio`,
        `Hazard ratio`,
        `Number needed to treat`
      ],
      correctAnswer: 2,
      explanation: `In a case-control study the investigator fixes the ratio of cases to controls, so incidence and relative risk cannot be calculated directly; the odds ratio is the appropriate measure, and it approximates the relative risk when the outcome is rare. Incidence requires following a defined population over time, as in a cohort. Hazard ratios come from survival analysis. The number needed to treat applies to interventions in trials, not to exposures in case-control studies.`
    },
    {
      id: 'q21',
      question: `A consultant reads a high-quality randomised trial from Europe showing that a protocol of antibiotics alone treats uncomplicated appendicitis effectively, with patients selected by CT and reviewed rapidly if symptoms recurred. He works in a rural Nigerian hospital without CT, and many patients live several hours away. Which aspect of the evidence is he chiefly considering?`,
      options: [
        `Internal validity`,
        `Statistical significance`,
        `Publication bias`,
        `Allocation concealment`,
        `Applicability to his patients and setting`
      ],
      correctAnswer: 4,
      explanation: `The trial may be internally valid, with proper randomisation and concealment, but the question is whether its results apply when the selection tool, CT, is unavailable and rapid return is difficult. This is applicability, also called external validity or generalisability, and in GRADE terms indirectness. Statistical significance concerns chance in the trial itself. Publication bias is a property of the literature as a whole, and allocation concealment is a component of internal validity, not applicability.`
    },
    {
      id: 'q22',
      question: `A systematic review's forest plot shows six trials comparing two methods of skin closure for caesarean section wounds. One large trial has a much bigger square than the others, and its confidence interval is the narrowest. What does the size of the square indicate?`,
      options: [
        `The magnitude of the treatment effect in that trial`,
        `The risk of bias in that trial`,
        `The weight given to that trial in the pooled analysis`,
        `The duration of follow-up in that trial`,
        `The p value of that trial`
      ],
      correctAnswer: 2,
      explanation: `In a forest plot, the area of each square represents the weight of the study in the meta-analysis, which largely reflects its precision and sample size; the narrow interval confirms this. The effect size is shown by the position of the square on the horizontal axis, not its size. Risk of bias is assessed separately, sometimes shown in an adjacent table. Duration of follow-up and p values are not represented by square size.`
    },
    {
      id: 'q23',
      question: `A surgeon develops a modified local flap for reconstruction of lower-eyelid defects and has used it successfully in three patients. He wishes to evaluate it properly. According to the IDEAL framework, what is the most appropriate next step?`,
      options: [
        `A prospective development study in a small series, recording technique modifications and all complications`,
        `An immediate multicentre randomised trial against the standard flap`,
        `Publication of the three cases claiming superiority over existing techniques`,
        `A long-term national registry of all eyelid reconstructions`,
        `A meta-analysis of published eyelid reconstruction studies`
      ],
      correctAnswer: 0,
      explanation: `After the Idea stage of first use, IDEAL recommends a Development stage: a small prospective series in which the technique is refined, modifications are recorded and every complication is reported. A randomised trial is premature before the technique is stable and the learning curve is understood. Claiming superiority from three cases without comparison is unjustified. Registries belong to the long-term stage, and a meta-analysis of other studies cannot evaluate a new technique that has not yet been studied.`
    },
    {
      id: 'q24',
      question: `A resident plans a prospective study randomising patients with chronic leg ulcers to honey dressings or standard saline dressings at a Nigerian teaching hospital, as part of his dissertation. What is required before the first patient is recruited?`,
      options: [
        `Approval from the head of department only, because honey is a natural product`,
        `Registration of the project with the clinical audit office`,
        `Verbal consent from patients, with ethics approval sought before publication`,
        `Approval from the hospital health research ethics committee, written informed consent and trial registration`,
        `Approval from the journal intended for publication`
      ],
      correctAnswer: 3,
      explanation: `This is research involving randomisation of human participants, so it requires prior approval by the institutional health research ethics committee under the National Code of Health Research Ethics, written informed consent from participants, and prospective trial registration, which journals require. A natural product does not exempt the study. Audit registration is for measuring practice against a standard, not testing interventions. Ethics approval cannot be obtained retrospectively, and journals do not approve studies before they are conducted.`
    },
    {
      id: 'q25',
      question: `A trial reports a hazard ratio for death of 0.70 (95% CI 0.55–0.89) comparing adjuvant chemotherapy with observation after resection of colon cancer. Which statement is correct?`,
      options: [
        `Chemotherapy reduces the absolute risk of death by 30%`,
        `At any time during follow-up, the rate of death in the chemotherapy group was about 30% lower, and the result is statistically significant`,
        `The result is not significant because the confidence interval does not include 0`,
        `Seventy percent of patients receiving chemotherapy survived`,
        `The number needed to treat is 0.3`
      ],
      correctAnswer: 1,
      explanation: `A hazard ratio of 0.70 means the instantaneous rate of death was about 30% lower in the chemotherapy group, assuming proportional hazards, and because the confidence interval excludes 1, the line of no effect for ratios, the result is significant. A 30% reduction is relative, not absolute. Zero is the line of no effect for differences, not ratios. The hazard ratio is not a survival proportion, and the number needed to treat must be calculated from absolute risks at a stated time.`
    }
  ]
};

export default article;
