import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Inotropes and Vasopressors: Cardiovascular Pharmacology in Surgical Shock",
  overview: `Inotropes and vasopressors are among the most powerful drugs a surgical team will ever prescribe. Given correctly, they buy time for a septic abdomen to be drained, for a bleeding vessel to be controlled, or for an ischaemic heart to be reperfused. Given carelessly, they hide hypovolaemia, starve the gut and the fingers of blood, provoke lethal arrhythmias and, when they run out of a drip at 3 a.m., let the blood pressure collapse within minutes. These are drugs measured in micrograms per kilogram per minute, with half-lives of a few minutes, and every part of their use, from the choice of agent to the line through which they run, demands precision.

This lecture is written for medical students on the Surgery 2 posting, for house officers who will be the first doctor to see a hypotensive patient on the ward, and for junior residents preparing for the WACS and NPMCN Part I examinations. It begins with the physiology that explains why blood pressure falls and how each drug raises it: the determinants of mean arterial pressure, cardiac output and systemic vascular resistance, and the receptors through which catecholamines and their alternatives act. It then classifies shock and describes the haemodynamic profile of each type, because the right drug depends on the wrong physiology. Each important agent is described in turn, with its receptor profile, dose range, indications and hazards, and the landmark trials that changed practice are summarised.

The practical heart of the lecture is the bedside: how to decide that a vasopressor is needed, how to calculate and prepare an infusion, which line to use, how to monitor, how to recognise and treat complications such as extravasation, and how to wean. Management algorithms are given for septic, haemorrhagic, cardiogenic, anaphylactic, neurogenic and obstructive shock, and for hypotension in the operating theatre. Special attention is paid to children, pregnant women and older adults, and to the realities of practice in Nigerian and other resource-limited hospitals, where intensive care beds, infusion pumps and noradrenaline itself may be scarce. Where guidelines differ, this is stated; where evidence is weak, that is said too.`,
  learningObjectives: [
    "Define inotrope, vasopressor, inodilator and chronotrope, and explain how mean arterial pressure depends on cardiac output and systemic vascular resistance.",
    "Describe the adrenergic, dopaminergic, vasopressin and phosphodiesterase pathways through which these drugs act, and predict the haemodynamic effect of each agent from its receptor profile.",
    "Classify shock into hypovolaemic, distributive, cardiogenic and obstructive types, describe the haemodynamic profile of each, and choose the appropriate first-line drug.",
    "Prescribe, calculate and prepare an infusion of noradrenaline, adrenaline, dopamine or dobutamine correctly, and state the indications for central and peripheral administration.",
    "Apply current guidance on blood pressure targets, fluid resuscitation, adjunctive vasopressin and corticosteroids in septic shock, including the evidence from the major trials.",
    "Recognise and manage the complications of vasoactive therapy, including extravasation, arrhythmias, digital and mesenteric ischaemia and metabolic effects.",
    "Adapt vasoactive therapy to children, pregnant women, older adults and patients with trauma, spinal cord injury or anaphylaxis.",
    "Plan safe vasoactive therapy in a resource-limited setting, including the use of microdrip sets, push-dose pressors and early surgical source control.",
  ],
  sections: [
    {
      title: "Definitions and the Language of Haemodynamics",
      content: `Precise terms prevent dangerous confusion. Many doctors use "inotrope" loosely to mean any drug that raises blood pressure, but the drugs differ fundamentally in what they do to the heart and to the vessels, and choosing the wrong one can make a patient worse.

| Term | Definition | Examples |
|---|---|---|
| Inotrope (positive) | Increases myocardial contractility | Dobutamine, adrenaline, milrinone, levosimendan |
| Vasopressor | Raises blood pressure mainly by arterial vasoconstriction | Noradrenaline, phenylephrine, vasopressin, metaraminol |
| Inopressor | Has both inotropic and vasoconstrictor effects | Adrenaline, noradrenaline (mild inotropy), high-dose dopamine |
| Inodilator | Increases contractility and dilates vessels | Milrinone, levosimendan, dobutamine (mild) |
| Chronotrope | Increases heart rate | Isoprenaline, atropine (indirectly), adrenaline |
| Lusitrope | Improves myocardial relaxation in diastole | Milrinone, levosimendan |

Two further words are worth knowing. **Vasoplegia** describes pathological loss of vascular tone, with low systemic vascular resistance that responds poorly to catecholamines; it occurs in septic shock, after cardiopulmonary bypass and in late haemorrhagic shock. **Catecholamine-refractory shock** means hypotension persisting despite escalating catecholamine doses; definitions vary, but a noradrenaline requirement above roughly 0.5 micrograms/kg/min is commonly used in trials.

Doses of catecholamines are expressed in micrograms per kilogram per minute in most intensive care units and in paediatrics, but some adult units prescribe in micrograms per minute without weight adjustment. Both are acceptable, but mixing the two on one chart has caused serious errors. Every unit should use one convention and write it explicitly.`,
      subsections: [
        {
          title: "Why the distinction matters",
          content: `Consider two hypotensive patients on the same surgical ward. The first is a 45-year-old man with faecal peritonitis, warm peripheries, a bounding pulse, a low diastolic pressure and a low systemic vascular resistance; his heart is pumping hard into dilated vessels. The second is a 70-year-old woman who has had a large anterior myocardial infarction after a hip fracture; she is cold, clammy and confused, with a narrow pulse pressure and crackles at both lung bases. Her vessels are already maximally constricted and her heart is failing.

The first patient needs a vasopressor to restore tone. Giving him a pure inodilator such as milrinone would drop his pressure further. The second patient needs support for contractility, and a pure vasoconstrictor such as phenylephrine would raise her afterload, reduce her stroke volume and worsen pulmonary oedema. The same "low blood pressure" demands opposite drugs. This is the central lesson of the lecture: treat the physiology, not the number.`,
        },
      ],
    },
    {
      title: "Physiology of Blood Pressure and Perfusion",
      content: `The aim of vasoactive therapy is not a number on the monitor but adequate oxygen delivery to the tissues. Blood pressure is only a surrogate, although an important one, because organ blood flow depends on perfusion pressure once autoregulation fails.

The fundamental relationships are simple and examinable:

- Mean arterial pressure (MAP) ≈ cardiac output × systemic vascular resistance, plus central venous pressure (usually small enough to ignore at the bedside).
- MAP can be estimated as diastolic pressure plus one third of the pulse pressure.
- Cardiac output = heart rate × stroke volume.
- Stroke volume depends on preload, contractility and afterload.
- Oxygen delivery (DO2) = cardiac output × arterial oxygen content, and arterial oxygen content is dominated by haemoglobin concentration and its saturation.

It follows that blood pressure can fall because the heart rate is too slow or too fast, because the ventricle is underfilled, because contractility is depressed, or because the arterioles have lost their tone. A vasopressor corrects only the last of these. In hypovolaemia it raises pressure by squeezing an empty circulation, and in cardiogenic shock it may raise pressure while reducing flow. Recognising which component has failed is therefore the first step in choosing a drug.`,
      subsections: [
        {
          title: "Preload, contractility and afterload",
          content: `**Preload** is the stretch of the ventricular muscle at the end of diastole. According to the Frank–Starling relationship, stroke volume rises as preload increases until the ventricle reaches the flat part of its curve, after which further filling only raises filling pressures and causes oedema. A patient is "fluid responsive" when he is on the steep part of the curve, so a fluid challenge increases stroke volume by about 10–15% or more.

**Contractility** is the intrinsic strength of contraction at a given preload and afterload. It is increased by sympathetic stimulation through beta-1 receptors, by calcium and by phosphodiesterase inhibitors, and reduced by acidosis, hypoxia, sepsis-associated myocardial depression, ischaemia, beta-blockers and many anaesthetic agents.

**Afterload** is the resistance against which the ventricle ejects, approximated clinically by systemic vascular resistance for the left ventricle and pulmonary vascular resistance for the right. A healthy ventricle tolerates rises in afterload well; a failing ventricle does not, and its stroke volume falls steeply as afterload rises. This is why vasoconstrictors can harm the patient in cardiogenic shock and why inodilators help.`,
        },
        {
          title: "Autoregulation and the MAP target",
          content: `Most vital organs autoregulate their blood flow across a range of perfusion pressure, classically quoted as a MAP of about 60–150 mmHg in healthy adults. Below the lower limit, flow becomes pressure-dependent and falls in proportion to pressure. The kidney, the brain and the heart are particularly vulnerable. In chronic hypertension the autoregulatory curve shifts to the right, so a MAP that is adequate for a young patient may cause renal or cerebral hypoperfusion in an older hypertensive patient.

This is the physiological basis of the conventional initial MAP target of 65 mmHg in septic shock, recommended by the Surviving Sepsis Campaign guidelines of 2021, and of the suggestion that some chronically hypertensive patients may benefit from a slightly higher target. It also explains why pressure must be interpreted alongside markers of perfusion: urine output, mental state, capillary refill, skin temperature and lactate. A MAP of 65 mmHg with a confused, oliguric, mottled patient is not adequate resuscitation.`,
        },
        {
          title: "Oxygen delivery and consumption",
          content: `Tissues extract about 25% of delivered oxygen at rest. When delivery falls, extraction rises and mixed venous oxygen saturation falls, until a critical point is reached beyond which consumption becomes supply-dependent and anaerobic metabolism generates lactate. Central venous oxygen saturation measured from a superior vena cava catheter approximates mixed venous saturation; a value below about 70% in shock suggests inadequate delivery relative to demand, while a high value in septic shock may reflect impaired tissue extraction rather than adequate perfusion.

Inotropes increase oxygen delivery by increasing cardiac output, but they also increase myocardial oxygen consumption, which matters in coronary disease. Correcting anaemia, hypoxaemia and pain may improve the balance as much as any drug.`,
        },
      ],
    },
    {
      title: "Receptor Pharmacology",
      content: `Almost all vasoactive drugs act on a small number of receptors in the heart and blood vessels. If a student knows the receptor profile of a drug, its clinical effects can be predicted rather than memorised.

| Receptor | Main location | Second messenger | Effect of stimulation |
|---|---|---|---|
| Alpha-1 | Arteriolar and venous smooth muscle | Gq, IP3, intracellular calcium | Vasoconstriction, increased venous return |
| Alpha-2 | Presynaptic nerve terminals, CNS | Gi, reduced cAMP | Reduced noradrenaline release, sedation |
| Beta-1 | Myocardium, sinoatrial node | Gs, increased cAMP | Increased contractility, heart rate and conduction |
| Beta-2 | Vascular and bronchial smooth muscle, liver, skeletal muscle | Gs, increased cAMP | Vasodilation, bronchodilation, glycogenolysis, potassium uptake into cells |
| Dopamine D1 | Renal, mesenteric and coronary arterioles | Gs, increased cAMP | Vasodilation, natriuresis |
| Vasopressin V1 | Vascular smooth muscle | Gq, intracellular calcium | Vasoconstriction independent of adrenergic receptors |
| Vasopressin V2 | Renal collecting duct | Gs, increased cAMP | Water reabsorption (antidiuresis) |
| Angiotensin AT1 | Vascular smooth muscle, adrenal | Gq | Vasoconstriction, aldosterone release |

The relative effects of the common catecholamines can be summarised as follows. The plus signs are approximate and dose-dependent.

| Drug | Alpha-1 | Beta-1 | Beta-2 | D1 | Net effect |
|---|---|---|---|---|---|
| Noradrenaline | +++ | ++ | 0 or + | 0 | Strong vasoconstriction, modest inotropy |
| Adrenaline, low dose | + | +++ | ++ | 0 | Inotropy, tachycardia, some vasodilation |
| Adrenaline, high dose | +++ | +++ | ++ | 0 | Inopressor |
| Dopamine, low dose | 0 | + | 0 | ++ | Splanchnic and renal vasodilation |
| Dopamine, high dose | ++ | ++ | + | ++ | Inopressor with tachycardia |
| Dobutamine | + | +++ | ++ | 0 | Inodilator |
| Isoprenaline | 0 | +++ | +++ | 0 | Chronotrope, vasodilator |
| Phenylephrine | +++ | 0 | 0 | 0 | Pure vasoconstriction, reflex bradycardia |`,
      subsections: [
        {
          title: "Cellular mechanisms",
          content: `Beta-1 stimulation activates adenylyl cyclase through the stimulatory G protein. The resulting cyclic AMP activates protein kinase A, which phosphorylates L-type calcium channels and phospholamban, increasing calcium entry in systole and calcium reuptake into the sarcoplasmic reticulum in diastole. The heart contracts more strongly and relaxes faster. The same pathway increases the slope of pacemaker depolarisation, so heart rate rises.

Phosphodiesterase-3 inhibitors such as milrinone prevent the breakdown of cyclic AMP, producing the same intracellular effect without needing the beta receptor. This is why they still work in patients on beta-blockers and in those whose receptors have been down-regulated by prolonged catecholamine exposure. In vascular smooth muscle, raised cyclic AMP causes relaxation, so these drugs are inodilators.

Alpha-1 and V1 receptors act through the Gq protein and phospholipase C, generating inositol trisphosphate, which releases calcium from intracellular stores and causes smooth muscle contraction. Because vasopressin uses a separate receptor, it can still constrict vessels when adrenergic receptors respond poorly, as in severe acidosis or prolonged septic shock.`,
        },
        {
          title: "Tachyphylaxis and acidosis",
          content: `Prolonged high-dose catecholamine exposure leads to receptor desensitisation and down-regulation, so the dose needed to maintain pressure rises over hours to days. Severe acidaemia also blunts the response to catecholamines. Relative deficiency of vasopressin and of cortisol develops in septic shock, and both are replaced in adjunctive strategies. These mechanisms explain why "adding a second agent" with a different mechanism is often more effective than pushing the first agent ever higher.`,
        },
      ],
    },
    {
      title: "Shock: Classification and Haemodynamic Profiles",
      content: `Shock is a state of acute circulatory failure in which oxygen delivery is inadequate for the metabolic needs of the tissues, leading to cellular dysoxia. Hypotension is common but not essential; a young patient may maintain pressure through intense vasoconstriction until late. Conversely, hypotension without hypoperfusion, such as after a spinal anaesthetic in a healthy patient, is not shock.

The classification proposed by Weil and Shubin remains the most useful for choosing therapy.

| Type | Common surgical causes | Cardiac output | SVR | Filling pressures | Skin |
|---|---|---|---|---|---|
| Hypovolaemic | Haemorrhage, burns, bowel obstruction, vomiting, fistulae | Low | High | Low | Cold, pale, slow capillary refill |
| Distributive | Sepsis, anaphylaxis, spinal cord injury, adrenal crisis | Normal or high (early sepsis) | Low | Low or normal | Warm early, mottled later |
| Cardiogenic | Myocardial infarction, arrhythmia, myocarditis, cardiomyopathy | Low | High | High | Cold, clammy, congested |
| Obstructive | Tension pneumothorax, cardiac tamponade, massive pulmonary embolism | Low | High | High (venous) | Cold, distended neck veins |

In practice, shock is often mixed. A septic patient with peritonitis is also hypovolaemic from third-space loss and may develop septic cardiomyopathy. A trauma patient may combine haemorrhage, tension pneumothorax and spinal cord injury. The classification guides the first decision, but repeated reassessment is essential.`,
      subsections: [
        {
          title: "Epidemiology",
          content: `Sepsis is the most common cause of shock in intensive care units worldwide, followed by cardiogenic and hypovolaemic shock; obstructive shock is relatively uncommon. The Global Burden of Disease analysis published in 2020 estimated about 49 million cases of sepsis and 11 million sepsis-related deaths worldwide in 2017, with the highest burden in sub-Saharan Africa and South Asia, and a large share in children.

In Nigerian surgical practice, septic shock commonly follows typhoid ileal perforation, perforated peptic ulcer, complicated appendicitis, intestinal obstruction with strangulation, necrotising soft tissue infection, obstetric sepsis and infected burns. Haemorrhagic shock follows road traffic injury, violence and obstetric haemorrhage. Reliable national figures for the incidence of shock and for vasopressor use are not available, and published local series are mostly single-centre reports; students should be cautious of quoted numbers that lack a source. What is well documented is the shortage of intensive care beds in sub-Saharan Africa, which means that many patients needing vasopressors are managed in high-dependency areas, theatres or even general wards.`,
        },
        {
          title: "Sepsis-3 definitions",
          content: `The Third International Consensus Definitions (Sepsis-3), published in 2016, define sepsis as life-threatening organ dysfunction caused by a dysregulated host response to infection. Organ dysfunction is identified by an acute rise in the Sequential Organ Failure Assessment (SOFA) score of two points or more.

**Septic shock** is a subset of sepsis in which circulatory and cellular or metabolic abnormalities are profound enough to increase mortality substantially. It is identified clinically by the need for a vasopressor to maintain a MAP of 65 mmHg or more, together with a serum lactate above 2 mmol/L, despite adequate fluid resuscitation. Hospital mortality in septic shock defined this way exceeded 40% in the cohorts used to derive the definition. The definition makes vasopressor use part of the diagnosis itself, which is a reminder of how central these drugs are to the condition.`,
        },
      ],
    },
    {
      title: "The Catecholamines",
      content: `Catecholamines are the workhorses of vasoactive therapy. They are rapid in onset, have plasma half-lives of about 2–3 minutes and are easily titrated, but they must be given by continuous infusion, ideally by syringe pump. The doses below are typical adult ranges; units vary, and the dose is always titrated to effect.

| Drug | Usual infusion range | First-line indications | Main hazards |
|---|---|---|---|
| Noradrenaline | 0.05–0.5 micrograms/kg/min, sometimes higher | Septic and other vasodilatory shock; hypotension in cardiogenic shock | Peripheral and splanchnic ischaemia, extravasation necrosis |
| Adrenaline | 0.05–0.5 micrograms/kg/min | Anaphylaxis, cardiac arrest, second agent in septic shock, paediatric cold shock | Tachyarrhythmia, raised lactate, hyperglycaemia |
| Dopamine | 5–20 micrograms/kg/min | Largely replaced; bradycardic hypotension where others unavailable | Arrhythmia, excess mortality in cardiogenic shock subgroup |
| Dobutamine | 2.5–20 micrograms/kg/min | Low cardiac output with adequate pressure; septic cardiomyopathy | Hypotension, tachycardia, arrhythmia |
| Isoprenaline | 0.5–10 micrograms/min | Symptomatic bradycardia or heart block as a bridge to pacing | Tachyarrhythmia, hypotension |`,
      subsections: [
        {
          title: "Noradrenaline",
          content: `Noradrenaline (norepinephrine) is the endogenous neurotransmitter of postganglionic sympathetic neurons. It is a potent alpha-1 agonist with moderate beta-1 activity and little beta-2 activity. It raises MAP mainly by arteriolar constriction, and it also constricts venous capacitance vessels, mobilising unstressed blood volume and increasing venous return. Its beta-1 effect largely offsets the baroreflex slowing that a pure vasoconstrictor would cause, so the heart rate changes little or falls slightly.

The Surviving Sepsis Campaign guidelines of 2021 recommend noradrenaline as the first-line vasopressor in adult septic shock. This recommendation rests on the SOAP II trial (De Backer and colleagues, 2010), which compared dopamine with noradrenaline in 1,679 patients with shock and found no overall difference in 28-day mortality, but more arrhythmic events with dopamine and higher mortality with dopamine in the prespecified cardiogenic shock subgroup, and on subsequent meta-analyses.

Noradrenaline is usually started at 0.05–0.1 micrograms/kg/min and titrated every few minutes to the MAP target. It may be started through a well-sited peripheral cannula while central access is obtained; the 2021 guidelines suggest starting peripherally rather than delaying. In hypovolaemia it raises pressure at the expense of flow, so fluid status must be addressed in parallel, not after.`,
        },
        {
          title: "Adrenaline",
          content: `Adrenaline (epinephrine) stimulates alpha-1, beta-1 and beta-2 receptors. At low infusion rates beta effects predominate: cardiac output and heart rate rise, and beta-2 vasodilation in skeletal muscle may lower diastolic pressure. At higher rates alpha-1 vasoconstriction dominates and it becomes a powerful inopressor.

Its distinctive metabolic effects are important. Beta-2 stimulation accelerates aerobic glycolysis in skeletal muscle, producing lactate without tissue hypoxia, and raises blood glucose. A rising lactate during an adrenaline infusion therefore does not necessarily mean worsening perfusion, and the CAT trial and others observed transient hyperlactataemia that resolved when the drug was stopped. Adrenaline also lowers serum potassium by driving it into cells.

Adrenaline is the drug of choice in anaphylaxis (by the intramuscular route first), in cardiac arrest, and in children with cold shock. In adult septic shock it is a reasonable second agent added to noradrenaline, or an alternative where noradrenaline is unavailable. In cardiogenic shock after myocardial infarction, the OptimaCC trial (Levy and colleagues, 2018) compared adrenaline with noradrenaline and was stopped early because of more refractory shock with adrenaline, so noradrenaline is preferred when a vasopressor is needed in that setting.`,
        },
        {
          title: "Dopamine",
          content: `Dopamine is the precursor of noradrenaline. Its effects are classically described as dose-dependent: at 1–3 micrograms/kg/min it acts on D1 receptors in the renal and mesenteric beds; at about 3–10 micrograms/kg/min beta-1 effects predominate; and above about 10 micrograms/kg/min alpha-1 vasoconstriction takes over. In real patients these bands overlap widely because plasma levels vary several-fold at the same infusion rate.

The idea of "renal-dose dopamine" to protect the kidneys has been disproved. The ANZICS Clinical Trials Group randomised 328 critically ill patients with early renal dysfunction to low-dose dopamine or placebo and found no difference in peak creatinine, need for dialysis, length of stay or mortality (Lancet, 2000). Low-dose dopamine causes diuresis without protecting renal function and may suppress prolactin and other anterior pituitary hormones.

Since SOAP II, dopamine has been relegated to a second-line agent. The 2016 sepsis guidelines suggested it only as an alternative in highly selected patients with absolute or relative bradycardia and a low risk of tachyarrhythmia, and the 2021 guidelines recommend noradrenaline over all other vasopressors. It nevertheless remains widely stocked in Nigerian hospitals and is sometimes the only vasoactive drug available; in that situation it is a legitimate choice, used at vasopressor doses with careful rhythm monitoring.`,
        },
        {
          title: "Dobutamine",
          content: `Dobutamine is a synthetic catecholamine with predominant beta-1 activity and lesser beta-2 and alpha-1 effects. It increases contractility and heart rate and modestly reduces systemic vascular resistance, so cardiac output rises while blood pressure may stay the same or fall. It is therefore an inotrope, not a vasopressor, and should never be started alone in a hypotensive vasodilated patient.

Its main uses are cardiogenic shock and low cardiac output states where pressure is adequate or supported by noradrenaline, and septic shock in which cardiac dysfunction persists despite adequate filling and pressure; the 2021 sepsis guidelines suggest adding dobutamine to noradrenaline, or switching to adrenaline, in that situation. It is also used in stress echocardiography. Doses start at 2.5–5 micrograms/kg/min. Tachycardia, ventricular ectopy and hypotension limit its use, and tolerance develops after 48–72 hours of continuous infusion.`,
        },
        {
          title: "Isoprenaline",
          content: `Isoprenaline (isoproterenol) is a pure beta agonist. It increases heart rate and contractility and causes marked beta-2 vasodilation. Its main role today is as a temporary chronotrope in symptomatic bradycardia or complete heart block unresponsive to atropine, while transcutaneous or transvenous pacing is arranged, and in some cases of torsades de pointes associated with bradycardia. It is not a drug for vasodilatory shock, because it lowers diastolic pressure and increases myocardial oxygen demand.`,
        },
      ],
    },
    {
      title: "Non-catecholamine Agents and Adjuncts",
      content: `When catecholamines fail, cause unacceptable side effects or cannot be used, drugs acting through other receptors become valuable. Several of them are also used in the operating theatre for brief periods of hypotension.

| Drug | Mechanism | Typical adult dose | Main role |
|---|---|---|---|
| Vasopressin | V1 agonist | 0.03 units/min fixed infusion | Second agent in septic shock to spare noradrenaline |
| Phenylephrine | Pure alpha-1 agonist | Bolus 50–100 micrograms IV; infusion titrated | Anaesthetic and spinal hypotension, obstetric spinal hypotension |
| Ephedrine | Indirect and direct alpha and beta agonist | 3–6 mg IV boluses | Anaesthetic hypotension with bradycardia |
| Metaraminol | Mainly alpha-1, some indirect action | 0.5–1 mg IV boluses | Anaesthetic hypotension; peripheral infusion in some units |
| Milrinone | Phosphodiesterase-3 inhibitor | 0.375–0.75 micrograms/kg/min, loading dose often omitted | Low output after cardiac surgery, right ventricular failure, beta-blocked patients |
| Levosimendan | Calcium sensitiser, potassium channel opener | 0.05–0.2 micrograms/kg/min for 24 hours | Acute decompensated heart failure; limited availability |
| Angiotensin II | AT1 agonist | Titrated infusion in nanograms/kg/min | Refractory vasodilatory shock where licensed |
| Hydrocortisone | Restores vascular responsiveness | 200 mg/day IV in divided doses or infusion | Septic shock needing ongoing vasopressors |
| Methylene blue | Inhibits nitric oxide/guanylate cyclase pathway | 1–2 mg/kg IV over 20–60 minutes | Rescue in vasoplegia; specialist use |`,
      subsections: [
        {
          title: "Vasopressin",
          content: `Vasopressin is the antidiuretic hormone. In early septic shock plasma levels rise, but within a day or two they fall to inappropriately low levels for the degree of hypotension, a relative deficiency. Low-dose vasopressin restores vascular tone through V1 receptors that are unaffected by catecholamine desensitisation or acidosis.

The VASST trial (Russell and colleagues, 2008) randomised 778 patients with septic shock already on noradrenaline to vasopressin 0.01–0.03 units/min or additional noradrenaline. There was no significant difference in 28-day mortality overall, but a possible benefit in the less severe stratum. Vasopressin reduces the noradrenaline dose needed. The Surviving Sepsis Campaign guidelines of 2021 suggest adding vasopressin rather than escalating noradrenaline when the noradrenaline dose reaches about 0.25–0.5 micrograms/kg/min. Vasopressin is given at a fixed dose rather than titrated, usually up to 0.03 units/min; higher doses have been associated with cardiac, digital and mesenteric ischaemia. It is expensive and rarely available in most Nigerian hospitals. Terlipressin, a longer-acting analogue, is used mainly for variceal bleeding and hepatorenal syndrome.`,
        },
        {
          title: "Phenylephrine, ephedrine and metaraminol",
          content: `These are the drugs of the anaesthetic room. **Phenylephrine** is a pure alpha-1 agonist that raises pressure and causes reflex bradycardia; it is ideal when hypotension is due to vasodilation in a patient with a normal or fast heart rate, and it is the recommended first-line drug for hypotension after spinal anaesthesia for caesarean section, according to the international consensus statement of 2018. It is a poor choice in bradycardia and in a failing heart.

**Ephedrine** acts mainly indirectly by releasing noradrenaline from nerve endings, with some direct alpha and beta effects. It raises both heart rate and pressure, making it useful when hypotension is accompanied by bradycardia. Because it depends on stored noradrenaline, repeated doses become less effective (tachyphylaxis). It crosses the placenta and causes fetal acidosis more often than phenylephrine.

**Metaraminol** is widely used in British and Commonwealth practice as a bolus vasopressor and, in some units, as a peripheral infusion bridge before central access, though evidence for the latter is limited. Its availability in Nigeria varies.`,
        },
        {
          title: "Milrinone and levosimendan",
          content: `**Milrinone** inhibits phosphodiesterase-3, raising cyclic AMP in cardiac and vascular muscle. It increases contractility, improves diastolic relaxation and dilates both systemic and pulmonary vessels. It is useful where beta receptors are blocked or down-regulated and in right ventricular failure from pulmonary hypertension. Its elimination half-life is about 2–3 hours in heart failure and much longer in renal impairment, so hypotension caused by milrinone does not resolve quickly when the infusion is stopped; the loading dose is frequently omitted for this reason, and a vasopressor is often run alongside it.

**Levosimendan** sensitises troponin C to calcium, increasing contractility without increasing intracellular calcium or oxygen demand to the same degree, and opens ATP-sensitive potassium channels in vascular muscle, causing vasodilation. An active metabolite prolongs its effect for days after a 24-hour infusion. Trials in septic shock (LeoPARDS, 2016) showed no benefit, and it is not recommended for that indication. Neither drug is commonly available outside cardiac centres in Nigeria.`,
        },
        {
          title: "Corticosteroids in septic shock",
          content: `Septic shock is associated with impaired cortisol production and reduced tissue responsiveness to glucocorticoids, sometimes called critical illness-related corticosteroid insufficiency. Corticosteroids restore vascular responsiveness to catecholamines. Two large trials published in 2018 shaped current practice: ADRENAL (Venkatesh and colleagues), in which hydrocortisone 200 mg/day did not reduce 90-day mortality but shortened time to resolution of shock, and APROCCHSS (Annane and colleagues), in which hydrocortisone plus fludrocortisone reduced 90-day mortality.

The 2021 Surviving Sepsis Campaign guidelines suggest intravenous hydrocortisone 200 mg/day, given as 50 mg every 6 hours or as a continuous infusion, for adults with septic shock and an ongoing requirement for vasopressor therapy, defined in the guideline as noradrenaline or adrenaline at 0.25 micrograms/kg/min or more for at least 4 hours. A random cortisol level or an ACTH stimulation test is not needed to make this decision. Hyperglycaemia and hypernatraemia are the common side effects. A separate and important point for surgeons: patients on long-term steroids who become hypotensive peri-operatively may have adrenal crisis, which responds to hydrocortisone and not to escalating catecholamines alone.`,
        },
        {
          title: "Rescue agents for refractory vasoplegia",
          content: `**Angiotensin II** raised blood pressure in catecholamine-resistant vasodilatory shock in the ATHOS-3 trial (Khanna and colleagues, 2017), though without a proven mortality benefit; it is licensed in some countries but is not generally available in West Africa. **Methylene blue** inhibits nitric oxide synthase and guanylate cyclase and is used as a rescue drug in vasoplegia after cardiopulmonary bypass and in refractory septic or anaphylactic shock. It must be avoided in patients taking serotonergic drugs because of the risk of serotonin syndrome, and in glucose-6-phosphate dehydrogenase deficiency because of haemolysis, which is relevant in West African populations where G6PD deficiency is common. It also interferes with pulse oximetry. Both are specialist interventions.`,
        },
      ],
    },
    {
      title: "Assessment and Monitoring",
      content: `The decision to start a vasopressor and the decision about how much to give are both made at the bedside, by repeated clinical assessment supported by simple investigations. Monitoring on a vasoactive infusion must be continuous, because the drugs act within minutes and their effects disappear just as quickly.

The initial assessment of the hypotensive surgical patient follows an ABCDE approach. Airway and breathing are secured first, with oxygen. Under circulation, look for the cause: external or concealed bleeding, a distended tender abdomen, a dry patient with high nasogastric and drain losses, warm peripheries with a bounding pulse, cold peripheries with raised jugular venous pressure, muffled heart sounds, unilateral absent breath sounds with tracheal deviation, urticaria and wheeze, or bradycardia with a sensory level. The cause determines the treatment.`,
      subsections: [
        {
          title: "Clinical markers of perfusion",
          content: `- **Mental state**: agitation, confusion or drowsiness is an early sign of cerebral hypoperfusion.
- **Capillary refill time**: press the fingertip for 5 seconds; refill longer than 3 seconds is abnormal in adults. In the ANDROMEDA-SHOCK trial (Hernández and colleagues, 2019), targeting normalisation of capillary refill time was at least as good as targeting lactate clearance in early septic shock, and it is free.
- **Skin**: temperature gradient between the knee and the foot, and mottling around the knee, both correlate with mortality in septic shock.
- **Urine output**: below 0.5 mL/kg/h for several hours suggests renal hypoperfusion; a urinary catheter with hourly measurements is essential.
- **Heart rate and rhythm**: persistent tachycardia despite resuscitation suggests ongoing hypovolaemia, sepsis, pain or a drug effect.

These signs are interpreted together. A patient on noradrenaline whose MAP is at target but whose capillary refill is prolonged, whose feet are cold and whose urine output is falling may be hypovolaemic, may have a failing heart, or may be over-constricted.`,
        },
        {
          title: "Laboratory investigations",
          content: `| Investigation | What it tells you | Interpretation in shock |
|---|---|---|
| Arterial or venous lactate | Global perfusion and metabolic stress | Above 2 mmol/L abnormal; above 4 mmol/L indicates high risk; trend matters more than a single value |
| Arterial blood gas | Acid–base status, oxygenation | Metabolic acidosis with raised anion gap in hypoperfusion; severe acidaemia blunts catecholamine response |
| Full blood count | Haemoglobin, white cells, platelets | Anaemia limits oxygen delivery; thrombocytopenia in sepsis or consumption |
| Urea, creatinine, electrolytes | Renal function, potassium | Acute kidney injury; hypokalaemia with adrenaline and beta agonists |
| Glucose | Stress response, drug effect | Hyperglycaemia with adrenaline and steroids; hypoglycaemia in children and liver failure |
| Troponin, ECG | Myocardial ischaemia or infarction | Suggests cardiogenic component or demand ischaemia from tachycardia |
| Blood cultures, source cultures | Organism and sensitivity | Taken before antibiotics where this causes no delay |
| Coagulation profile | Coagulopathy | Disseminated intravascular coagulation in sepsis; trauma-induced coagulopathy |
| Central venous oxygen saturation | Balance of delivery and consumption | Below 70% suggests low delivery; high values may reflect poor extraction |

Lactate deserves particular comment. It rises in hypoperfusion, but also with adrenaline, liver failure, metformin, seizures and beta-agonist therapy. A lactate that falls with treatment is reassuring; one that rises despite apparently adequate pressure prompts a search for an uncontrolled source, bowel ischaemia or inadequate cardiac output.`,
        },
        {
          title: "Haemodynamic monitoring",
          content: `**Blood pressure**: an arterial line gives beat-to-beat pressure and allows frequent blood gases; it is the standard of care for patients on vasopressors in intensive care. Non-invasive cuff pressures are less accurate at low pressures and in arrhythmia, but where an arterial line is unavailable the cuff should cycle every 2–5 minutes during titration.

**Central venous catheter**: provides a secure route for vasoactive drugs, allows central venous oxygen saturation measurement and gives a central venous pressure. A single central venous pressure value is a poor guide to fluid responsiveness and should not be used alone to decide on fluid.

**Point-of-care ultrasound**: a focused cardiac and lung scan shows left and right ventricular function, pericardial effusion and tamponade, a dilated right ventricle in pulmonary embolism, inferior vena cava size and variation, B-lines of pulmonary oedema and pneumothorax. It is now an expected skill in emergency and critical care and is portable enough for district hospitals.

**Dynamic tests of fluid responsiveness**: a passive leg raise, which returns about 300 mL of blood from the legs, with a rise in stroke volume or pulse pressure, predicts a response to fluid without giving any. Pulse pressure variation in ventilated patients and stroke volume monitors are refinements available in better-resourced units.`,
        },
      ],
    },
    {
      title: "Practical Prescribing and Administration",
      content: `More harm comes from errors in preparing and delivering vasoactive infusions than from choosing the wrong drug. Every house officer must be able to calculate an infusion rate, check a colleague's calculation and recognise when something is wrong.

The universal formula is:

**Rate (mL/h) = dose (micrograms/kg/min) × weight (kg) × 60 ÷ concentration (micrograms/mL)**

For example, a 70 kg man needs noradrenaline at 0.1 micrograms/kg/min. The unit standard is 4 mg made up to 50 mL, which is 80 micrograms/mL. The rate is 0.1 × 70 × 60 ÷ 80, which is 5.25 mL/h. If the unit uses 4 mg in 250 mL (16 micrograms/mL), the same dose needs 26.25 mL/h. The same drug and dose can therefore run at very different rates, which is why the concentration must always be written on the syringe label and the chart.

| Drug | Common adult preparation | Concentration |
|---|---|---|
| Noradrenaline | 4 mg in 50 mL 5% glucose or 0.9% saline | 80 micrograms/mL |
| Adrenaline | 4 mg in 50 mL | 80 micrograms/mL |
| Dopamine | 200 mg in 50 mL | 4,000 micrograms/mL |
| Dobutamine | 250 mg in 50 mL | 5,000 micrograms/mL |
| Vasopressin | 20 units in 50 mL | 0.4 units/mL (0.03 units/min is 4.5 mL/h) |

Local protocols vary in concentrations and diluents; always follow your unit's standard and never improvise concentrations at night.`,
      subsections: [
        {
          title: "Central versus peripheral administration",
          content: `Traditionally, vasopressors were given only through a central venous catheter, because extravasation from a peripheral vein can cause skin necrosis. Delay in starting a vasopressor while waiting for central access, however, prolongs hypotension. Observational studies and systematic reviews have shown that peripheral administration through a large, well-functioning cannula in a proximal vein, for a limited time and with frequent site checks, has a low rate of serious extravasation injury. The 2021 Surviving Sepsis Campaign guidelines therefore suggest starting vasopressors peripherally rather than delaying until central access is secured.

Good peripheral practice includes a cannula of 20 gauge or larger in the antecubital fossa or upper arm rather than the hand or wrist, confirmation of a good blood return, hourly inspection of the site, a dedicated cannula used for nothing else, and conversion to central access if high doses or prolonged use are needed. Many units set local limits on dose and duration for peripheral use; these limits differ and are not standardised.`,
        },
        {
          title: "Safe delivery of the infusion",
          content: `- Use a syringe driver or volumetric pump; gravity drips are dangerous for vasoactive drugs.
- Give the drug through a dedicated lumen, never with other infusions or boluses that would flush it in as a bolus.
- Never flush a line containing a vasopressor; the dead space may contain enough drug to cause a hypertensive surge and arrhythmia.
- Prepare the next syringe before the current one runs out and change over by "double pumping": start the new syringe, confirm the pressure, then stop the old one. Interruptions of even a few minutes can cause profound hypotension because the half-life is so short.
- Label the syringe and line with the drug, the total amount, the volume and the concentration.
- Prescribe a target, such as "titrate noradrenaline to MAP 65–70 mmHg", not a fixed rate.
- Record the rate, the dose and the haemodynamic response hourly, and more often during titration.`,
        },
        {
          title: "Push-dose pressors and boluses",
          content: `Brief, predictable falls in pressure, for example during induction of anaesthesia or while an infusion is being set up, are often treated with small intravenous boluses. Phenylephrine 50–100 micrograms, ephedrine 3–6 mg and metaraminol 0.5–1 mg are the standard anaesthetic boluses. In emergency and critical care, dilute adrenaline at 10 micrograms/mL, given in 5–20 microgram aliquots, is used as a "push-dose pressor".

Bolus vasopressors are dangerous when the dilution is improvised. A common error is to give adrenaline 1 mg (the cardiac arrest dose) to a patient who is hypotensive but has a pulse, which can cause severe hypertension, myocardial ischaemia and ventricular arrhythmia. The 1 mg dose is for cardiac arrest only. Any bolus should be prepared from a written recipe, clearly labelled, and checked by a second person.`,
        },
      ],
    },
    {
      title: "Management by Type of Shock",
      content: `The general sequence for any shocked surgical patient is the same: resuscitate airway and breathing, obtain access, take bloods including lactate, give appropriately sized fluid boluses with reassessment after each, identify and control the cause, and start a vasoactive drug when hypotension persists or is life-threatening. The specific choices differ with the type of shock.

A step-by-step approach to persistent hypotension:

1. Confirm the reading with a correctly sized cuff or an arterial line, and look at the patient.
2. Treat reversible causes immediately: tension pneumothorax, tamponade, arrhythmia, anaphylaxis, bleeding, hypoglycaemia.
3. Assess fluid responsiveness and give crystalloid in boluses, reassessing after each.
4. If hypotension persists, or if the diastolic pressure is very low, start a vasopressor without waiting for fluid to be "complete".
5. Choose the agent by physiology: noradrenaline for vasodilation, an inotrope added when cardiac output is low, adrenaline for anaphylaxis.
6. Set a MAP target, usually 65 mmHg initially, and individualise it.
7. Escalate with a second agent or adjunct rather than ever-higher doses of one.
8. Achieve source control or haemorrhage control as early as possible; drugs only buy time.`,
      subsections: [
        {
          title: "Septic shock in the surgical patient",
          content: `The Surviving Sepsis Campaign guidelines of 2021 suggest at least 30 mL/kg of intravenous crystalloid within the first 3 hours for sepsis-induced hypoperfusion or septic shock, a weak recommendation based on low-quality evidence; balanced crystalloids are suggested over 0.9% saline. Fluid should be given as boluses with reassessment rather than as a blind volume. Broad-spectrum antibiotics should be given within one hour when shock is present.

Noradrenaline is the first-line vasopressor, targeting an initial MAP of 65 mmHg. In SEPSISPAM (Asfar and colleagues, 2014), targeting 80–85 mmHg rather than 65–70 mmHg did not reduce mortality and increased atrial fibrillation, although chronically hypertensive patients in the higher-target group needed less renal replacement therapy. The 65 trial (Lamontagne and colleagues, 2020) in patients aged 65 or more found that permissive hypotension with a MAP of 60–65 mmHg was not harmful. When noradrenaline reaches about 0.25–0.5 micrograms/kg/min, vasopressin is suggested as a second agent; adrenaline may be added if MAP remains inadequate. Dobutamine or adrenaline is added for septic cardiomyopathy with persistent hypoperfusion. Hydrocortisone is suggested for an ongoing vasopressor requirement.

For the surgeon, the single most important intervention is **source control**: laparotomy for perforation or anastomotic leak, drainage of an abscess, debridement of necrotising fasciitis, removal of an infected device. The guidelines recommend rapid identification and control of the source. A patient on rising vasopressor doses with an undrained septic focus will not improve with more drug, and resuscitation should proceed in parallel with preparation for theatre, not as a precondition for it. It is a common and fatal error to wait for a patient to be "stable enough for surgery" when the operation is what will stabilise him.`,
        },
        {
          title: "Haemorrhagic shock and trauma",
          content: `In haemorrhage the problem is an empty circulation, and the treatment is to stop the bleeding and replace blood. Vasopressors do not treat hypovolaemia and, given early in place of volume, may increase mortality by masking blood loss and worsening tissue perfusion. The ATLS approach emphasises haemorrhage control, early blood products, tranexamic acid within 3 hours of injury, and limited crystalloid.

Permissive hypotension, accepting a systolic pressure of about 80–90 mmHg until bleeding is controlled, is advocated in penetrating and blunt trauma without head injury. In traumatic brain injury, hypotension doubles mortality, and the Brain Trauma Foundation guidelines recommend maintaining systolic pressure at 100 mmHg or more in patients aged 50–69 years and at 110 mmHg or more in those aged 15–49 or over 70 years. The European guideline on management of major bleeding (2023 edition) suggests vasopressors in addition to fluids to maintain target pressure only when life-threatening hypotension persists, and an inotrope in the presence of myocardial dysfunction. In practice, a vasopressor may be needed briefly in trauma at induction of anaesthesia, with spinal cord injury, or when vasoplegia develops after prolonged shock, but its use should prompt the question: has the bleeding really been controlled?`,
        },
        {
          title: "Cardiogenic shock",
          content: `Cardiogenic shock is defined by hypotension, usually systolic pressure below 90 mmHg, with signs of hypoperfusion and evidence of a primary cardiac cause. In surgical practice it follows perioperative myocardial infarction, arrhythmia, decompensated valvular disease, peripartum cardiomyopathy or septic cardiomyopathy.

Treatment includes oxygen, cautious or no fluid if the lungs are congested, correction of arrhythmias, and urgent cardiology involvement. In the SHOCK trial (Hochman and colleagues, 1999), early revascularisation of acute myocardial infarction complicated by cardiogenic shock improved survival at 6 months, and revascularisation remains central. Where pressure is very low, noradrenaline is used to restore perfusion pressure, preferred over adrenaline after OptimaCC and over dopamine after SOAP II. Dobutamine is added to increase cardiac output when pressure allows. Milrinone or levosimendan is used in beta-blocked patients or in specialist centres. Mechanical support such as an intra-aortic balloon pump or extracorporeal membrane oxygenation is largely unavailable in Nigeria outside a few cardiac centres.`,
        },
        {
          title: "Staging cardiogenic shock: the SCAI scheme",
          content: `The Society for Cardiovascular Angiography and Interventions (SCAI) proposed a five-stage description of cardiogenic shock in 2019, updated in 2022. It is increasingly used to communicate severity and to decide when to escalate support, and it reminds the junior doctor that shock is a continuum rather than a single threshold.

| Stage | Name | Typical picture |
|---|---|---|
| A | At risk | Large infarct or heart failure, but normal pressure and perfusion |
| B | Beginning | Relative hypotension or tachycardia, perfusion still preserved |
| C | Classic | Hypoperfusion (cold, oliguric, raised lactate) needing a vasoactive drug or mechanical support |
| D | Deteriorating | Failing to respond to initial treatment, escalating support needed |
| E | Extremis | Refractory collapse, often cardiac arrest in progress |

For the surgical team the practical message is simple: a post-operative patient at stage B, with a creeping heart rate and a falling urine output after a myocardial infarction, should be discussed with cardiology and critical care before reaching stage C, because each stage carries a higher mortality and the options narrow quickly.`,
        },
        {
          title: "Anaphylaxis",
          content: `Anaphylaxis in the surgical setting is commonly caused by antibiotics, neuromuscular blocking agents, chlorhexidine, latex and colloids. It presents with sudden hypotension, bronchospasm, angioedema and urticaria, though skin signs may be absent under drapes.

Adrenaline is the essential drug. The Resuscitation Council UK guideline (2021) recommends intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL) for adults and children over 12 years, 0.3 mg for children aged 6–12 years, 0.15 mg for those aged 6 months to 6 years and 0.1–0.15 mg for infants under 6 months, into the anterolateral thigh, repeated after 5 minutes if needed. In the anaesthetised patient with intravenous access and monitoring, experienced anaesthetists give titrated intravenous boluses of 50 micrograms in adults. Large volumes of crystalloid are needed because of capillary leak. If two doses of intramuscular adrenaline fail, an adrenaline infusion is started, ideally with expert help. Antihistamines and steroids are not first-line treatments and must never delay adrenaline. Patients on beta-blockers may be resistant to adrenaline; intravenous glucagon (typically 1–2 mg in adults, repeated as needed) is used in that situation, usually on expert advice.`,
        },
        {
          title: "Neurogenic and obstructive shock",
          content: `**Neurogenic shock** follows spinal cord injury above about T6, with loss of sympathetic outflow. The patient is hypotensive with warm peripheries and, characteristically, bradycardia, because cardiac sympathetic fibres from T1–T4 are lost while vagal tone persists. Haemorrhage must first be excluded, because a trauma patient with spinal injury may also be bleeding. Treatment is cautious fluid, atropine for bradycardia, and a vasopressor with beta-1 activity, such as noradrenaline or dopamine, rather than pure phenylephrine, which worsens bradycardia. The 2013 guidelines of the American Association of Neurological Surgeons and Congress of Neurological Surgeons suggested maintaining MAP at 85–90 mmHg for the first 7 days after acute cervical cord injury; the evidence is low quality and practice varies.

**Obstructive shock** is treated by relieving the obstruction: needle or finger decompression and chest drain for tension pneumothorax, pericardiocentesis or surgical drainage for tamponade, and thrombolysis or embolectomy for massive pulmonary embolism. Vasopressors only bridge to these procedures. In massive pulmonary embolism, the right ventricle is failing against high afterload; large fluid boluses can worsen it by distending the right ventricle and shifting the septum, and noradrenaline is used to maintain systemic pressure and right coronary perfusion.`,
        },
        {
          title: "Hypotension in the operating theatre",
          content: `Hypotension after induction of general anaesthesia, or after spinal and epidural anaesthesia, is caused mainly by vasodilation and reduced sympathetic tone, sometimes compounded by hypovolaemia from bowel preparation, vomiting or bleeding. It is usually treated with boluses of phenylephrine, ephedrine or metaraminol and with fluid. Intraoperative hypotension, even of short duration below a MAP of about 60–65 mmHg, has been associated in observational studies with acute kidney injury and myocardial injury, though causation is not proven.

The surgeon should know that persistent intraoperative hypotension needing an infusion is a warning, not a routine event. It may indicate unrecognised bleeding, sepsis from the pathology being operated on, anaphylaxis, a pneumothorax from a central line, or cardiac ischaemia, and it warrants a pause and a conversation between surgeon and anaesthetist.`,
        },
      ],
    },
    {
      title: "Complications and Their Management",
      content: `Every vasoactive drug can cause harm, and the harm is usually dose-related and time-related. The patient on a vasopressor should be examined daily, and often more frequently, specifically for complications.

| Complication | Agents most often implicated | Prevention and management |
|---|---|---|
| Extravasation necrosis | Noradrenaline, adrenaline, dopamine, vasopressin | Proximal large cannula, site checks; stop, aspirate, infiltrate phentolamine, elevate |
| Tachyarrhythmias, atrial fibrillation | Dopamine, adrenaline, dobutamine, isoprenaline | Use lowest effective dose; correct potassium and magnesium; switch agent |
| Myocardial ischaemia | All catecholamines, high-dose vasopressin | Avoid excessive tachycardia; ECG and troponin |
| Digital ischaemia and gangrene | High-dose noradrenaline, vasopressin | Add second agent to reduce dose; inspect fingers and toes; optimise volume |
| Mesenteric ischaemia | High-dose vasopressors, vasopressin | Suspect with rising lactate, abdominal distension, feed intolerance |
| Hyperglycaemia and raised lactate | Adrenaline | Interpret lactate with care; insulin as per protocol |
| Hypotension | Dobutamine, milrinone, levosimendan | Ensure adequate filling; add vasopressor |
| Hyponatraemia | Vasopressin (V2 effect at higher doses), terlipressin | Monitor sodium |
| Endocrine and immune effects | Dopamine | Avoid prolonged use |`,
      subsections: [
        {
          title: "Extravasation injury",
          content: `Extravasation of a vasopressor into the subcutaneous tissue causes intense local vasoconstriction, pallor, coldness and pain, followed by blistering and full-thickness necrosis if untreated. In surgical and plastic surgery practice these injuries are seen on the dorsum of the hand and the forearm, particularly in neonates and children, and may need debridement and skin grafting.

Immediate management:

1. Stop the infusion, but leave the cannula in place initially.
2. Aspirate as much drug as possible through the cannula, then remove it.
3. Mark the affected area and photograph it.
4. Infiltrate phentolamine, an alpha-blocker, 5–10 mg diluted in 10 mL of 0.9% saline in adults, subcutaneously through multiple small injections across the blanched area, ideally within 12 hours; paediatric doses are weight-based and should be taken from a paediatric formulary.
5. Where phentolamine is unavailable, topical glyceryl trinitrate paste and subcutaneous terbutaline have been used, with weaker evidence.
6. Elevate the limb, restart the vasopressor through another site, and review the area regularly.
7. Refer to plastic surgery early if blistering, persisting pallor or signs of necrosis develop.

Warm or cold compresses are debated for vasoconstrictor extravasation; cold compresses are generally avoided because they add vasoconstriction.`,
        },
        {
          title: "Peripheral and visceral ischaemia",
          content: `High-dose vasopressors, especially in a patient who is still hypovolaemic, can cause symmetrical peripheral gangrene of the fingers and toes, sometimes progressing to the ears, nose and genitalia, particularly when disseminated intravascular coagulation coexists. The mechanism combines vasoconstriction, low flow and microthrombosis. Prevention means avoiding very high doses of a single agent, adding vasopressin or corticosteroids to spare catecholamines, ensuring adequate volume, and treating the coagulopathy. Once dry gangrene has developed, amputation is usually delayed until demarcation is clear, unless infection supervenes.

Mesenteric ischaemia is harder to recognise in a sedated ventilated patient. It should be suspected when lactate rises despite stable haemodynamics, when the abdomen distends or feeding fails, or when there is unexplained metabolic acidosis. Non-occlusive mesenteric ischaemia may need laparotomy and resection.`,
        },
        {
          title: "Arrhythmias and myocardial injury",
          content: `Tachyarrhythmias are the commonest serious adverse effect of catecholamines. Atrial fibrillation in a patient on vasopressors increases the vasopressor requirement and is itself associated with worse outcome. Management includes correction of potassium to above 4.0 mmol/L and magnesium, reduction of the dose of beta agonists where possible, switching from dopamine or adrenaline to noradrenaline, and amiodarone or cardioversion as appropriate. Ventricular arrhythmias call for immediate review of the dose, the electrolytes and the possibility of myocardial ischaemia.`,
        },
      ],
    },
    {
      title: "Special Groups",
      content: `The principles of vasoactive therapy apply across ages, but physiology, drug handling and evidence differ substantially in children, pregnant women and older adults. These groups also feature prominently in examinations.`,
      subsections: [
        {
          title: "Children",
          content: `Children compensate for hypovolaemia and sepsis with intense tachycardia and vasoconstriction, so blood pressure falls late; hypotension in a child is a pre-terminal sign. Capillary refill time, heart rate, mental state and urine output are more sensitive indicators. Paediatric septic shock is frequently "cold", with low cardiac output and high vascular resistance, rather than the "warm" pattern common in adults, though both occur.

The Surviving Sepsis Campaign paediatric guidelines of 2020 suggest adrenaline or noradrenaline rather than dopamine as the first-line vasoactive drug, with the choice guided by physiology: adrenaline for myocardial dysfunction and cold shock, noradrenaline for vasodilated warm shock. Either may be started peripherally if central access is not readily available.

Fluid deserves special emphasis in Africa. The FEAST trial (Maitland and colleagues, 2011) randomised over 3,000 children with severe febrile illness and impaired perfusion in Kenya, Tanzania and Uganda, without severe hypotension, to fluid boluses of 20–40 mL/kg or no bolus. Fluid boluses increased 48-hour mortality. As a result, the 2020 paediatric guidelines recommend, in health systems without intensive care, that boluses are not given to children with sepsis who are not hypotensive, while hypotensive children receive up to 40 mL/kg in boluses of 10–20 mL/kg over the first hour with reassessment for fluid overload. In settings with intensive care, up to 40–60 mL/kg in the first hour is suggested. This is directly relevant to Nigerian paediatric surgical wards.

For infusion preparation, the "rule of six" is still used in many units: 0.6 mg/kg of adrenaline or noradrenaline made up to 100 mL gives 0.1 micrograms/kg/min at 1 mL/h, and 6 mg/kg of dopamine or dobutamine in 100 mL gives 1 microgram/kg/min at 1 mL/h. Medication safety bodies now encourage standard concentrations instead, because individualised dilutions are error-prone; follow your unit's protocol.`,
        },
        {
          title: "Pregnancy",
          content: `Pregnancy alters cardiovascular physiology: cardiac output rises by 30–50%, systemic vascular resistance falls, and from about 20 weeks the gravid uterus compresses the inferior vena cava when the woman lies supine. The first manoeuvre for any hypotensive pregnant woman beyond mid-pregnancy is left lateral tilt or manual left uterine displacement.

Spinal hypotension at caesarean section is very common. The international consensus statement of 2018 (Kinsella and colleagues) recommends prophylactic phenylephrine infusion, starting at about 25–50 micrograms/min, adjusted to maintain systolic pressure at or near baseline, with co-loading of crystalloid; ephedrine is less favoured because it causes more fetal acidosis. Noradrenaline has been studied as an alternative with less bradycardia. Bradycardia with hypotension is treated with ephedrine or an anticholinergic.

In septic shock from obstetric causes, such as septic abortion, chorioamnionitis or puerperal sepsis, noradrenaline is used as in non-pregnant adults. Concern about reduced uterine blood flow should not prevent the use of a vasopressor in a hypotensive mother, because maternal hypotension itself compromises the fetus. Source control, including evacuation of retained products or hysterectomy, is as important here as in surgical sepsis.`,
        },
        {
          title: "Older adults and chronic hypertension",
          content: `Older patients have stiffer vessels, reduced beta-receptor responsiveness, more coronary and cerebrovascular disease and a narrower margin before arrhythmias develop. Many take beta-blockers, ACE inhibitors or angiotensin receptor blockers that blunt the response to hypotension and to catecholamines; hypotension after induction in patients on ACE inhibitors may respond better to vasopressin than to catecholamines, although this is a specialist intervention.

Two trials inform the MAP target. In SEPSISPAM, chronically hypertensive patients randomised to a higher target needed less renal replacement therapy, but there was no mortality benefit and more atrial fibrillation. In the 65 trial, permissive hypotension in patients aged 65 or older was not harmful and reduced vasopressor exposure. The practical approach is to start with 65 mmHg and individualise according to perfusion, especially urine output and mental state.`,
        },
        {
          title: "Renal and hepatic impairment",
          content: `Catecholamines are metabolised rapidly by catechol-O-methyltransferase and monoamine oxidase and are little affected by renal or hepatic failure. Milrinone is renally excreted and accumulates in kidney injury, so the dose must be reduced. Patients with liver cirrhosis have a hyperdynamic vasodilated circulation, low baseline pressures and relative adrenal insufficiency; noradrenaline is the first-line vasopressor and terlipressin is used for hepatorenal syndrome.`,
        },
      ],
    },
    {
      title: "Practice in Resource-limited Settings",
      content: `The evidence base for vasoactive therapy comes almost entirely from well-resourced intensive care units. Many Nigerian and West African hospitals have few critical care beds, unreliable electricity, limited numbers of syringe pumps, and intermittent supplies of noradrenaline, while dopamine and adrenaline are more often available. Arterial lines and blood gas analysers may be unavailable. Safe practice in these conditions requires adaptation, not abandonment of principles.

Priorities in a resource-limited setting:

- **Prevent shock**: early diagnosis of peritonitis and typhoid perforation, timely surgery, prompt antibiotics, adequate preoperative resuscitation and safe obstetric care prevent more deaths than any drug.
- **Control the source**: the operation is the definitive treatment for most surgical septic shock.
- **Use what is available**: adrenaline or dopamine at vasopressor doses is a reasonable choice when noradrenaline is absent. Choose by physiology and monitor the rhythm.
- **Monitor simply but often**: frequent cuff pressures, pulse, capillary refill, mental state and hourly urine output can be recorded by a trained nurse.
- **Respect the fluid evidence**: in African children without hypotension, FEAST showed that fluid boluses can kill.
- **Plan for drug supply**: ensure the next syringe or bag is prepared and the drug stocked before starting an infusion, especially overnight.`,
      subsections: [
        {
          title: "Infusions without a syringe pump",
          content: `Where no syringe driver or volumetric pump is available, a vasopressor may have to be given by a gravity infusion. This is hazardous, because drip rates drift with arm position, venous pressure and cannula patency. If it must be done, the safest method uses a paediatric burette with a microdrip set delivering 60 drops/mL, in which the number of drops per minute equals the number of millilitres per hour. A dilute concentration is used so that small changes in drop rate cause small changes in dose, and only a limited volume is placed in the burette so that accidental free flow cannot deliver a large bolus. The rate must be counted and recorded frequently, and the patient must be in a closely observed area.

This is a compromise, not a standard, and should be replaced by a pump as soon as one is available. Every surgical department should consider whether a small number of syringe drivers for vasoactive drugs is among its most valuable equipment purchases.`,
        },
        {
          title: "Where to nurse the patient",
          content: `A patient on a vasopressor needs one-to-one or near one-to-one nursing, continuous ECG and frequent pressure measurement. Where intensive care is not available, a high-dependency area on the surgical ward or the theatre recovery room, staffed by nurses trained in vasoactive infusions, is better than an open ward. Clear escalation pathways, a written protocol for each drug and a standard concentration chart pinned at the bedside reduce errors. Teaching house officers and nurses the infusion formula, the double-pumping technique and the management of extravasation is a cheap and effective intervention.`,
        },
      ],
    },
    {
      title: "Weaning, Outcomes and Prognosis",
      content: `Vasoactive drugs are weaned once the cause of shock has been controlled, perfusion has improved and the dose has been stable or falling. Weaning is gradual: the dose is reduced in small steps while MAP and perfusion are watched, and the drug is stopped when the patient maintains pressure on a minimal dose. A sudden fall in pressure during weaning prompts a search for a cause, such as hypovolaemia, a new septic focus, sedation, arrhythmia or adrenal insufficiency.

When two agents are running, the order of weaning is not well established. Many units reduce noradrenaline first and stop vasopressin last, because observational data suggest more hypotension when vasopressin is stopped first, but this is based on retrospective studies and practice varies. Hydrocortisone is continued until vasopressors have been discontinued and is then usually tapered or stopped according to local protocol.

Prognosis in shock depends more on the cause, the speed of treatment and the patient's reserve than on the vasopressor chosen. High and rising vasopressor requirements, persistently raised lactate, mottling, and multiple organ dysfunction are associated with high mortality. Hospital mortality in septic shock defined by Sepsis-3 criteria is commonly above 40% in high-income cohorts and is likely higher where intensive care is limited, although reliable Nigerian figures are lacking. Among survivors, prolonged vasopressor exposure is associated with digital loss, myocardial injury and longer intensive care stay.`,
      subsections: [
        {
          title: "What the trials have and have not shown",
          content: `| Trial | Comparison | Main finding |
|---|---|---|
| ANZICS low-dose dopamine (2000) | Dopamine 2 micrograms/kg/min versus placebo | No renal protection |
| VASST (2008) | Vasopressin versus noradrenaline added to noradrenaline | No overall mortality difference |
| SOAP II (2010) | Dopamine versus noradrenaline | More arrhythmias with dopamine; worse in cardiogenic shock subgroup |
| FEAST (2011) | Fluid bolus versus none in African children | Boluses increased mortality |
| SEPSISPAM (2014) | MAP 80–85 versus 65–70 mmHg | No mortality difference; more atrial fibrillation with higher target |
| ATHOS-3 (2017) | Angiotensin II versus placebo | Improved MAP; mortality not significantly different |
| ADRENAL and APROCCHSS (2018) | Hydrocortisone, with or without fludrocortisone | Faster shock reversal; mortality benefit in APROCCHSS only |
| OptimaCC (2018) | Adrenaline versus noradrenaline in cardiogenic shock | More refractory shock with adrenaline |
| 65 trial (2020) | Permissive hypotension in patients aged 65 or more | No harm; less vasopressor exposure |

No vasopressor has been shown to reduce mortality compared with another in a large definitive trial. The choice of agent matters mainly through its side effects. What reliably saves lives is early recognition, timely antibiotics, source control and careful titration.`,
        },
      ],
    },
  ],
  keyPoints: [
    "Mean arterial pressure equals cardiac output multiplied by systemic vascular resistance; identify which has failed before choosing a drug.",
    "Vasopressors constrict vessels; inotropes increase contractility; inodilators such as dobutamine and milrinone may lower blood pressure.",
    "Noradrenaline is the first-line vasopressor in adult septic shock, with an initial MAP target of 65 mmHg individualised by perfusion.",
    "Low-dose renal dopamine does not protect the kidneys, and dopamine causes more arrhythmias than noradrenaline.",
    "Adrenaline is the essential drug in anaphylaxis, given intramuscularly first; the 1 mg intravenous dose is for cardiac arrest only.",
    "Vasopressin at a fixed dose up to 0.03 units/min is added when noradrenaline requirements reach about 0.25–0.5 micrograms/kg/min.",
    "Hydrocortisone 200 mg/day is suggested in septic shock with an ongoing vasopressor requirement.",
    "Vasopressors do not treat hypovolaemia; in haemorrhage the priorities are bleeding control and blood.",
    "Source control is the definitive treatment of surgical septic shock; resuscitation and preparation for theatre run in parallel.",
    "Vasopressors may be started through a large proximal peripheral cannula rather than delayed while central access is obtained.",
    "Infusion rate (mL/h) = dose (micrograms/kg/min) × weight (kg) × 60 ÷ concentration (micrograms/mL); always label the concentration.",
    "Extravasation of a vasopressor is treated by stopping, aspirating and infiltrating phentolamine, with early plastic surgery referral if necrosis threatens.",
    "In African children with severe febrile illness but without hypotension, fluid boluses increased mortality in FEAST.",
  ],
  examTips: [
    "When asked to compare agents, structure your answer by receptor profile, then haemodynamic effect, then indication and hazards; examiners reward the logic, not a list.",
    "Draw the haemodynamic profile table of the four types of shock (cardiac output, SVR, filling pressure, skin) from memory; it underpins most viva questions.",
    "Know the names, dates and one-line conclusions of SOAP II, VASST, SEPSISPAM, ADRENAL, APROCCHSS, FEAST and the ANZICS dopamine trial.",
    "Be able to calculate an infusion rate aloud for a given weight, dose and concentration; this is a favourite practical viva question.",
    "Quote the Sepsis-3 definition of septic shock exactly: vasopressor needed for MAP of 65 mmHg or more and lactate above 2 mmol/L despite adequate fluid.",
    "In any surgical shock vignette, mention source control or haemorrhage control explicitly; omitting it is a common reason for losing marks.",
    "State the anaphylaxis adrenaline doses by age and route, and distinguish them from cardiac arrest doses.",
  ],
  clinicalPearls: [
    "A low diastolic pressure (below about 40 mmHg) suggests profound vasodilation and is a reason to start noradrenaline early, even while fluid is still being given.",
    "Bradycardia with hypotension and warm feet after spinal cord injury is neurogenic shock, but always look for bleeding first.",
    "A rising lactate on an adrenaline infusion may be a drug effect from beta-2 stimulated glycolysis rather than worsening perfusion; look at the patient and the capillary refill.",
    "Never flush the line that carries a vasopressor; ask the nurse to label it and keep it dedicated.",
    "If the pressure crashes suddenly in a stable patient on noradrenaline, check the syringe, the pump and the cannula before escalating the dose.",
    "Steroid-dependent patients who become hypotensive peri-operatively need hydrocortisone, not just more catecholamine.",
    "Phenylephrine is ideal for spinal hypotension with a fast heart rate; ephedrine is better when the heart rate is slow.",
    "When noradrenaline doses keep rising in a surgical patient, ask what has not been drained, debrided or removed.",
  ],
  commonMistakes: [
    "Starting a vasopressor in hypovolaemic or haemorrhagic shock to 'treat the number' instead of giving blood and controlling the bleeding.",
    "Starting dobutamine alone in a hypotensive septic patient, which can lower pressure further because of beta-2 vasodilation.",
    "Prescribing low-dose 'renal' dopamine to protect the kidneys, a practice disproved more than two decades ago.",
    "Giving adrenaline 1 mg intravenously to a hypotensive patient with a pulse, causing severe hypertension and arrhythmia.",
    "Delaying laparotomy or debridement until the patient is 'stable', when the operation is what will stabilise him.",
    "Letting the syringe run out or changing it without double pumping, causing abrupt hypotension.",
    "Writing a dose without the concentration, or mixing micrograms/min and micrograms/kg/min on the same chart.",
    "Ignoring an extravasation site until blistering appears, by which time necrosis is established.",
  ],
  references: [
    "Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.",
    "Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.",
    "Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign international guidelines for the management of septic shock and sepsis-associated organ dysfunction in children. Pediatr Crit Care Med. 2020;21(2):e52–e106.",
    "De Backer D, Biston P, Devriendt J, et al. Comparison of dopamine and norepinephrine in the treatment of shock. N Engl J Med. 2010;362(9):779–789.",
    "Russell JA, Walley KR, Singer J, et al. Vasopressin versus norepinephrine infusion in patients with septic shock. N Engl J Med. 2008;358(9):877–887.",
    "Asfar P, Meziani F, Hamel JF, et al. High versus low blood-pressure target in patients with septic shock. N Engl J Med. 2014;370(17):1583–1593.",
    "Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.",
    "Bellomo R, Chapman M, Finfer S, et al. Low-dose dopamine in patients with early renal dysfunction: a placebo-controlled randomised trial. Lancet. 2000;356(9248):2139–2143.",
    "Venkatesh B, Finfer S, Cohen J, et al. Adjunctive glucocorticoid therapy in patients with septic shock. N Engl J Med. 2018;378(9):797–808.",
    "Annane D, Renault A, Brun-Buisson C, et al. Hydrocortisone plus fludrocortisone for adults with septic shock. N Engl J Med. 2018;378(9):809–818.",
    "Levy B, Clere-Jehl R, Legras A, et al. Epinephrine versus norepinephrine for cardiogenic shock after acute myocardial infarction. J Am Coll Cardiol. 2018;72(2):173–182.",
    "Khanna A, English SW, Wang XS, et al. Angiotensin II for the treatment of vasodilatory shock. N Engl J Med. 2017;377(5):419–430.",
    "Kinsella SM, Carvalho B, Dyer RA, et al. International consensus statement on the management of hypotension with vasopressors during caesarean section under spinal anaesthesia. Anaesthesia. 2018;73(1):71–92.",
    "Hochman JS, Sleeper LA, Webb JG, et al. Early revascularization in acute myocardial infarction complicated by cardiogenic shock. N Engl J Med. 1999;341(9):625–634.",
    "Lamontagne F, Richards-Belle A, Thomas K, et al. Effect of reduced exposure to vasopressors on 90-day mortality in older critically ill patients with vasodilatory hypotension: a randomized clinical trial. JAMA. 2020;323(10):938–949.",
    "Hernández G, Ospina-Tascón GA, Damiani LP, et al. Effect of a resuscitation strategy targeting peripheral perfusion status vs serum lactate levels on 28-day mortality among patients with septic shock: the ANDROMEDA-SHOCK randomized clinical trial. JAMA. 2019;321(7):654–664.",
    "Myburgh JA, Higgins A, Jovanovska A, et al. A comparison of epinephrine and norepinephrine in critically ill patients. Intensive Care Med. 2008;34(12):2226–2234.",
    "Gordon AC, Perkins GD, Singer M, et al. Levosimendan for the prevention of acute organ dysfunction in sepsis. N Engl J Med. 2016;375(17):1638–1648.",
    "Rudd KE, Johnson SC, Agesa KM, et al. Global, regional, and national sepsis incidence and mortality, 1990–2017: analysis for the Global Burden of Disease Study. Lancet. 2020;395(10219):200–211.",
    "Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.",
    "Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80.",
    "Baran DA, Grines CL, Bailey S, et al. SCAI clinical expert consensus statement on the classification of cardiogenic shock. Catheter Cardiovasc Interv. 2019;94(1):29–37.",
    "Resuscitation Council UK. Emergency treatment of anaphylaxis: guidelines for healthcare providers. London: Resuscitation Council UK; 2021.",
    "American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.",
    "Brunton LL, Knollmann BC, editors. Goodman & Gilman's The Pharmacological Basis of Therapeutics. 14th ed. New York: McGraw Hill; 2023.",
    "O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 34-year-old man is brought to theatre for laparotomy for typhoid ileal perforation. After 2 litres of balanced crystalloid his blood pressure is 82/38 mmHg, pulse 124/min, peripheries warm, capillary refill 2 seconds and lactate 4.2 mmol/L. Which drug is the most appropriate first-line vasoactive agent?",
      options: [
        "Dobutamine infusion",
        "Noradrenaline infusion",
        "Low-dose dopamine infusion",
        "Isoprenaline infusion",
        "Milrinone infusion",
      ],
      correctAnswer: 1,
      explanation: "This is septic shock with a vasodilated, warm profile and a very low diastolic pressure after fluid. Noradrenaline is the recommended first-line vasopressor because it restores arteriolar tone with little tachycardia. Dobutamine and milrinone are inodilators that can lower pressure further in a vasodilated patient. Low-dose dopamine has no proven renal or survival benefit and causes more arrhythmias. Isoprenaline is a pure beta agonist that increases heart rate and dilates vessels, the opposite of what is needed here.",
    },
    {
      id: "q2",
      question: "A house officer is asked to start noradrenaline at 0.1 micrograms/kg/min for a 60 kg woman with septic shock. The unit standard syringe is 4 mg of noradrenaline made up to 50 mL. What infusion rate should be set on the syringe driver?",
      options: [
        "1.5 mL/h",
        "3.0 mL/h",
        "6.0 mL/h",
        "4.5 mL/h",
        "9.0 mL/h",
      ],
      correctAnswer: 3,
      explanation: "The concentration is 4,000 micrograms in 50 mL, which is 80 micrograms/mL. The dose per hour is 0.1 × 60 × 60, which is 360 micrograms/h, and 360 ÷ 80 gives 4.5 mL/h. A rate of 3.0 mL/h would deliver only two thirds of the dose and 1.5 mL/h only one third, while 6.0 mL/h would overdose the patient by a third and 9.0 mL/h would double the dose. Writing the concentration on the label prevents these errors.",
    },
    {
      id: "q3",
      question: "A 52-year-old man with faecal peritonitis has been on noradrenaline for 6 hours after laparotomy. His dose has risen to 0.4 micrograms/kg/min to keep his MAP at 65 mmHg. Echocardiography shows good biventricular function and he appears adequately filled. What is the most appropriate next step in vasoactive management?",
      options: [
        "Add vasopressin at a fixed dose of 0.03 units/min",
        "Add dobutamine at 5 micrograms/kg/min",
        "Switch noradrenaline to dopamine",
        "Increase noradrenaline until the MAP reaches 85 mmHg",
        "Add milrinone at 0.5 micrograms/kg/min",
      ],
      correctAnswer: 0,
      explanation: "Current sepsis guidelines suggest adding vasopressin rather than escalating noradrenaline further when the dose reaches about 0.25–0.5 micrograms/kg/min. It acts on V1 receptors and spares catecholamine. Dobutamine and milrinone are indicated for cardiac dysfunction, which echocardiography has excluded, and both may lower pressure. Switching to dopamine increases arrhythmia risk without benefit. A higher MAP target of 80–85 mmHg did not reduce mortality in SEPSISPAM and increased atrial fibrillation, so pushing the dose to that target is not justified.",
    },
    {
      id: "q4",
      question: "A surgical registrar suggests running dopamine at 2 micrograms/kg/min for a postoperative patient whose creatinine has risen from 90 to 160 micromol/L, to 'protect the kidneys'. His MAP is 75 mmHg on no vasopressor. What is the best response?",
      options: [
        "Agree, because low-dose dopamine increases renal blood flow and prevents dialysis",
        "Agree, but use dobutamine instead because it is more renally selective",
        "Agree, provided the infusion is given through a central line",
        "Agree, provided urine output is measured hourly",
        "Decline, because low-dose dopamine does not prevent renal failure or death",
      ],
      correctAnswer: 4,
      explanation: "The ANZICS randomised trial of low-dose dopamine in critically ill patients with early renal dysfunction found no reduction in peak creatinine, dialysis or mortality. Dopamine may increase urine output without protecting renal function and has endocrine and arrhythmic side effects. Dobutamine is not renally selective. A central line or hourly urine output does not make an ineffective treatment useful. The correct management is to optimise volume and perfusion, stop nephrotoxins and treat the cause of the kidney injury.",
    },
    {
      id: "q5",
      question: "A 28-year-old woman develops sudden hypotension of 70/40 mmHg, wheeze and widespread urticaria two minutes after intravenous ceftriaxone in the surgical ward. She weighs 65 kg and has a peripheral cannula but no monitoring beyond a cuff. What is the most appropriate immediate drug treatment?",
      options: [
        "Hydrocortisone 200 mg intravenously",
        "Chlorphenamine 10 mg intravenously",
        "Adrenaline 0.5 mg intramuscularly into the anterolateral thigh",
        "Adrenaline 1 mg intravenously as a rapid bolus",
        "Noradrenaline infusion through the peripheral cannula",
      ],
      correctAnswer: 2,
      explanation: "This is anaphylaxis, and intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the thigh is the first-line treatment in adults, repeated after 5 minutes if needed. Intravenous adrenaline 1 mg is the cardiac arrest dose and in a patient with a pulse can cause severe hypertension and ventricular arrhythmias. Steroids and antihistamines are not first-line and must not delay adrenaline. Noradrenaline lacks the beta-2 bronchodilator and mast cell-stabilising effect that makes adrenaline the drug of choice.",
    },
    {
      id: "q6",
      question: "A 22-year-old motorcyclist arrives with a pulse of 136/min, blood pressure 76/50 mmHg, a distended abdomen and a positive FAST scan for free fluid. He has had 1 litre of crystalloid. The anaesthetist is preparing for laparotomy. Which is the most appropriate approach to his circulation now?",
      options: [
        "Start noradrenaline to achieve a MAP of 65 mmHg before transfer to theatre",
        "Give a further 3 litres of crystalloid to normalise blood pressure",
        "Transfuse blood products, give tranexamic acid and proceed to haemorrhage control",
        "Start dopamine and observe the response for 30 minutes",
        "Start dobutamine because his cardiac output is low",
      ],
      correctAnswer: 2,
      explanation: "This is haemorrhagic shock from intra-abdominal bleeding. The priorities are blood, tranexamic acid within 3 hours of injury and immediate surgical control, with permissive hypotension until bleeding stops. Vasopressors do not treat an empty circulation and may mask blood loss and worsen perfusion. Large volumes of crystalloid dilute clotting factors and worsen coagulopathy. Delaying surgery to observe a drug response wastes time. Dobutamine increases contractility, which is not the problem in a young heart pumping an inadequate volume.",
    },
    {
      id: "q7",
      question: "A 66-year-old woman develops cardiogenic shock from an anterior myocardial infarction on the second day after hemicolectomy. Her blood pressure is 78/56 mmHg, she is cold and clammy, and she has bilateral basal crackles. Which vasopressor is preferred to restore her perfusion pressure?",
      options: [
        "Noradrenaline",
        "Adrenaline",
        "Phenylephrine",
        "Dopamine",
        "Vasopressin",
      ],
      correctAnswer: 0,
      explanation: "In cardiogenic shock needing a vasopressor, noradrenaline is preferred. OptimaCC found more refractory shock with adrenaline than with noradrenaline after myocardial infarction, and SOAP II found higher mortality with dopamine in the cardiogenic shock subgroup. Phenylephrine raises afterload without inotropic support and may reduce stroke volume in a failing ventricle. Vasopressin is not a first-line agent in cardiogenic shock. Dobutamine may be added for low output, and urgent cardiology review for revascularisation is essential.",
    },
    {
      id: "q8",
      question: "A 40-year-old man on noradrenaline through a peripheral cannula on the dorsum of the hand is found to have a cold, pale, painful swelling around the cannula site. What is the most appropriate immediate step after stopping the infusion?",
      options: [
        "Remove the cannula at once and apply a cold compress",
        "Remove the cannula and apply a firm compression bandage",
        "Restart the infusion through the same cannula at a lower rate",
        "Aspirate through the cannula, then infiltrate phentolamine subcutaneously into the area",
        "Inject hyaluronidase and arrange an urgent fasciotomy",
      ],
      correctAnswer: 3,
      explanation: "Vasopressor extravasation causes intense local vasoconstriction and can progress to skin necrosis. After stopping, residual drug is aspirated through the cannula, which is then removed, and phentolamine, an alpha-blocker, is infiltrated subcutaneously across the blanched area. The vasopressor is restarted through another site. Cold compresses add vasoconstriction and compression bandages worsen ischaemia. Restarting through the same cannula continues the injury. Hyaluronidase is used for other extravasations, and fasciotomy is reserved for compartment syndrome.",
    },
    {
      id: "q9",
      question: "A 75 kg man has septic shock from a perineal necrotising soft tissue infection. He has had 2.5 litres of crystalloid and noradrenaline has been running for 5 hours at 0.3 micrograms/kg/min. Which additional measure is recommended by the 2021 Surviving Sepsis Campaign guidelines?",
      options: [
        "Measure a random cortisol before deciding on steroids",
        "Start hydrocortisone 200 mg/day intravenously",
        "Start dexamethasone 8 mg twice daily",
        "Perform a short ACTH stimulation test first",
        "Withhold steroids until vasopressin has been added",
      ],
      correctAnswer: 1,
      explanation: "The guidelines suggest intravenous hydrocortisone 200 mg/day for adults with septic shock and an ongoing vasopressor requirement, defined as noradrenaline or adrenaline at 0.25 micrograms/kg/min or more for at least 4 hours. Random cortisol levels and ACTH tests are not needed to make this decision. Dexamethasone is not the recommended agent. There is no requirement to add vasopressin first. Most importantly, this patient needs urgent radical debridement, which is the definitive treatment.",
    },
    {
      id: "q10",
      question: "A 30-year-old woman develops hypotension of 85/50 mmHg with a heart rate of 112/min three minutes after a spinal anaesthetic for elective caesarean section. She is in left lateral tilt and crystalloid co-loading is running. Which vasopressor is most appropriate?",
      options: [
        "Ephedrine 30 mg intravenously",
        "Adrenaline 0.5 mg intramuscularly",
        "Dopamine infusion at 10 micrograms/kg/min",
        "Dobutamine infusion at 5 micrograms/kg/min",
        "Phenylephrine 50–100 micrograms intravenously",
      ],
      correctAnswer: 4,
      explanation: "The international consensus statement recommends phenylephrine as the first-line vasopressor for spinal hypotension at caesarean section, preferably as a prophylactic infusion, with boluses for breakthrough hypotension. It causes less fetal acidosis than ephedrine. Ephedrine is preferred when hypotension is accompanied by bradycardia, which is not the case here, and 30 mg is an excessive bolus. Intramuscular adrenaline is for anaphylaxis. Dopamine and dobutamine infusions are inappropriate for a brief vasodilatory fall in pressure.",
    },
    {
      id: "q11",
      question: "A 4-year-old child weighing 16 kg is admitted to a Nigerian district hospital without an intensive care unit with fever, lethargy, cold peripheries and a capillary refill of 4 seconds. Her systolic blood pressure is 92 mmHg. What is the most appropriate fluid strategy according to current paediatric sepsis guidance?",
      options: [
        "Give 20 mL/kg of crystalloid over 5 minutes and repeat up to 60 mL/kg",
        "Give 40 mL/kg of colloid over the first hour",
        "Start adrenaline and give 60 mL/kg of fluid in the first hour",
        "Give maintenance fluids without boluses and treat the infection",
        "Give 10 mL/kg of 5% glucose as a bolus every 15 minutes",
      ],
      correctAnswer: 3,
      explanation: "In the FEAST trial in East African children with severe febrile illness and impaired perfusion without hypotension, fluid boluses increased mortality. The 2020 paediatric guidelines therefore recommend that, in systems without intensive care, children with sepsis who are not hypotensive should not receive boluses but maintenance fluid, with antibiotics and close monitoring. This child is not hypotensive. Large boluses of crystalloid or colloid risk the harm seen in FEAST. Glucose boluses do not expand the circulation effectively.",
    },
    {
      id: "q12",
      question: "A 25-year-old man has a complete cervical cord injury at C5 after a fall from a mango tree. His blood pressure is 80/45 mmHg, pulse 48/min and feet are warm. FAST and chest X-ray are normal and pelvic X-ray shows no fracture. Which vasoactive drug is most appropriate?",
      options: [
        "Phenylephrine infusion",
        "Dobutamine infusion",
        "Isoprenaline infusion",
        "Milrinone infusion",
        "Noradrenaline infusion",
      ],
      correctAnswer: 4,
      explanation: "This is neurogenic shock with loss of sympathetic tone, causing vasodilation and bradycardia from unopposed vagal activity. Once haemorrhage has been excluded, a vasopressor with beta-1 activity such as noradrenaline restores tone without worsening the heart rate. Phenylephrine is a pure alpha agonist and causes reflex bradycardia. Dobutamine and milrinone are inodilators that may worsen hypotension. Isoprenaline increases heart rate but lowers vascular resistance. Atropine can be used for symptomatic bradycardia.",
    },
    {
      id: "q13",
      question: "A 58-year-old man with septic shock on noradrenaline 0.2 micrograms/kg/min has a MAP of 68 mmHg after drainage of a liver abscess. His central venous oxygen saturation is 55%, capillary refill is 5 seconds, and echocardiography shows severe global left ventricular hypokinesia with a dilated inferior vena cava that does not vary with respiration. What is the most appropriate next step?",
      options: [
        "Increase noradrenaline to achieve a MAP of 85 mmHg",
        "Add dobutamine",
        "Give a further 30 mL/kg of crystalloid",
        "Add phenylephrine",
        "Start hydrocortisone and observe",
      ],
      correctAnswer: 1,
      explanation: "This patient has septic cardiomyopathy: adequate pressure on noradrenaline but low oxygen delivery shown by the low central venous saturation and poor peripheral perfusion, with a poorly contracting ventricle and no sign of fluid responsiveness. Current guidance suggests adding dobutamine, or switching to adrenaline, in this situation. Raising the MAP target increases afterload on a failing heart. More fluid is unlikely to help. Phenylephrine increases afterload without inotropy. Hydrocortisone is not indicated at this dose and does not address cardiac output.",
    },
    {
      id: "q14",
      question: "During weaning of a noradrenaline infusion in a stable postoperative patient, the MAP suddenly falls from 70 to 45 mmHg just after the nurse changes the syringe. The rest of the examination is unchanged. What is the most likely cause?",
      options: [
        "Interruption of drug delivery during the syringe change",
        "New anastomotic leak with recurrent sepsis",
        "Acute adrenal insufficiency",
        "Tachyphylaxis to noradrenaline",
        "Anaphylaxis to the new syringe diluent",
      ],
      correctAnswer: 0,
      explanation: "Catecholamines have half-lives of only a few minutes, so any interruption during a syringe change can cause abrupt hypotension. The temporal link with the change and the absence of other new findings point to a delivery problem. The safe technique is to start the new syringe before stopping the old one and to check the line and pump. Recurrent sepsis, adrenal insufficiency and tachyphylaxis develop over hours rather than seconds. Anaphylaxis to a standard diluent is extremely unlikely and would usually cause other signs.",
    },
    {
      id: "q15",
      question: "A 45-year-old woman receiving an adrenaline infusion for septic shock has a rising lactate from 3.0 to 5.5 mmol/L over 4 hours. Her MAP is 72 mmHg, capillary refill 2 seconds, peripheries warm, urine output 1 mL/kg/h, and glucose 14 mmol/L. What is the most likely explanation for the lactate?",
      options: [
        "Mesenteric ischaemia from excessive vasoconstriction",
        "Worsening septic shock with tissue hypoxia",
        "Beta-2 adrenergic stimulation of aerobic glycolysis",
        "Liver failure from hepatic hypoperfusion",
        "Thiamine deficiency",
      ],
      correctAnswer: 2,
      explanation: "Adrenaline stimulates beta-2 receptors in skeletal muscle, accelerating aerobic glycolysis and producing lactate without tissue hypoxia; the accompanying hyperglycaemia supports this. Her clinical perfusion markers are all reassuring. Mesenteric ischaemia and worsening shock would usually be accompanied by deteriorating perfusion, abdominal signs or rising vasopressor needs. Liver failure is not suggested. Thiamine deficiency is a cause of lactic acidosis but is unlikely here. The lactate should be interpreted in the clinical context rather than prompting escalation.",
    },
    {
      id: "q16",
      question: "A 62-year-old man taking long-term prednisolone 10 mg daily for rheumatoid arthritis becomes hypotensive after emergency laparotomy for a perforated duodenal ulcer. He is on noradrenaline 0.15 micrograms/kg/min. His sodium is 128 mmol/L and glucose 3.8 mmol/L. What is the most important additional treatment?",
      options: [
        "Intravenous hydrocortisone",
        "Vasopressin infusion",
        "Hypertonic saline",
        "Switching noradrenaline to adrenaline",
        "Adding dobutamine",
      ],
      correctAnswer: 0,
      explanation: "Chronic steroid use suppresses the hypothalamic–pituitary–adrenal axis, and the stress of surgery can precipitate adrenal crisis, with hypotension, hyponatraemia and hypoglycaemia. The treatment is intravenous hydrocortisone, and pressure often responds dramatically. Vasopressin and adrenaline may raise pressure but do not correct the underlying deficiency. Hypertonic saline does not treat the cause of the hyponatraemia. Dobutamine is for low cardiac output and is not indicated. Perioperative steroid cover should have been prescribed.",
    },
    {
      id: "q17",
      question: "A 50-year-old woman is in septic shock after a perforated appendix, at a hospital where noradrenaline is out of stock. Adrenaline and dopamine are available, as are syringe drivers and ECG monitoring. Her MAP remains 55 mmHg after 2 litres of crystalloid. Which is the most appropriate choice?",
      options: [
        "Wait for noradrenaline to be supplied from another hospital",
        "Give further crystalloid until the MAP reaches 65 mmHg",
        "Start an adrenaline infusion titrated to a MAP of 65 mmHg",
        "Start dobutamine and add dopamine if needed",
        "Give repeated intravenous boluses of adrenaline 1 mg",
      ],
      correctAnswer: 2,
      explanation: "Adrenaline is a reasonable alternative vasopressor when noradrenaline is unavailable, and guidelines accept it as an alternative or second agent in septic shock. It should be titrated by infusion with rhythm monitoring. Waiting for supplies prolongs hypotension. Unlimited fluid causes oedema and does not correct vasoplegia. Dobutamine alone may lower pressure. Bolus adrenaline 1 mg is the cardiac arrest dose and is dangerous in a patient with a pulse. Dopamine is an option but has more arrhythmias.",
    },
    {
      id: "q18",
      question: "A 71-year-old woman with long-standing hypertension is in septic shock from cholangitis. On noradrenaline her MAP is 65 mmHg, but she remains oliguric at 0.2 mL/kg/h and confused, with a normal lactate and adequate filling. Endoscopic drainage has been performed. What is the most reasonable adjustment?",
      options: [
        "Stop noradrenaline because the lactate is normal",
        "Give a further 30 mL/kg of fluid",
        "Add dobutamine",
        "Trial a slightly higher MAP target and reassess urine output and mental state",
        "Switch to phenylephrine",
      ],
      correctAnswer: 3,
      explanation: "Chronic hypertension shifts the autoregulatory curve to the right, and in SEPSISPAM chronically hypertensive patients randomised to a higher MAP target needed less renal replacement therapy. Guidelines advise starting at 65 mmHg and individualising according to perfusion. A careful trial of a higher target with reassessment of urine output and mental state is reasonable here. Stopping the vasopressor ignores ongoing hypoperfusion. Further fluid in an adequately filled patient risks overload. Dobutamine is for low output, and phenylephrine offers no advantage.",
    },
    {
      id: "q19",
      question: "A 48-year-old man has been on high-dose noradrenaline and vasopressin for 3 days for septic shock from infected pancreatic necrosis with disseminated intravascular coagulation. His fingertips and toes are now dusky and cold. Which is the most appropriate approach to the digital changes?",
      options: [
        "Immediate amputation of affected digits to prevent infection",
        "Increase vasopressin to improve perfusion pressure",
        "Apply warm compresses and start therapeutic heparin regardless of bleeding risk",
        "Ignore the changes because they are expected and reversible",
        "Minimise vasopressor doses, optimise volume, treat the coagulopathy and delay amputation until demarcation",
      ],
      correctAnswer: 4,
      explanation: "Symmetrical peripheral ischaemia results from vasoconstriction, low flow and microthrombosis. Management aims to reduce the vasopressor burden where possible, ensure adequate volume and treat disseminated intravascular coagulation. Established dry gangrene is usually allowed to demarcate before amputation unless infection develops. Early amputation removes potentially viable tissue. Increasing vasopressin worsens digital ischaemia. Anticoagulation in active coagulopathy requires specialist judgement. The changes are not reliably reversible and must not be ignored.",
    },
    {
      id: "q20",
      question: "A 33-year-old man is hypotensive at 74/50 mmHg after a stab wound to the left chest. His neck veins are distended, heart sounds are muffled and breath sounds are equal. Focused ultrasound shows a pericardial effusion with right ventricular diastolic collapse. Which is the definitive immediate management?",
      options: [
        "Start noradrenaline and transfer to the ward",
        "Relieve the tamponade by pericardiocentesis or surgical decompression",
        "Start dobutamine to improve contractility",
        "Insert a left chest drain",
        "Give 3 litres of crystalloid and reassess",
      ],
      correctAnswer: 1,
      explanation: "This is obstructive shock from cardiac tamponade, confirmed by ultrasound. The definitive treatment is to relieve the obstruction, by pericardiocentesis as a temporising measure and usually by surgical exploration after penetrating trauma. Vasopressors and fluid only bridge to decompression. Dobutamine cannot overcome the filling restriction. A chest drain treats pneumothorax or haemothorax, but breath sounds are equal and the ultrasound shows tamponade. Large crystalloid volumes may transiently help filling but delay definitive care.",
    },
    {
      id: "q21",
      question: "An anaesthetist induces general anaesthesia for a 55-year-old man undergoing open inguinal hernia repair. His blood pressure falls from 140/85 to 82/50 mmHg with a heart rate of 46/min. He is otherwise stable. Which drug is the most appropriate first choice?",
      options: [
        "Phenylephrine 100 micrograms intravenously",
        "Noradrenaline infusion",
        "Adrenaline 1 mg intravenously",
        "Dobutamine infusion",
        "Ephedrine 6 mg intravenously",
      ],
      correctAnswer: 4,
      explanation: "Post-induction hypotension with bradycardia is best treated with ephedrine, which raises heart rate and blood pressure through indirect and direct adrenergic actions. Phenylephrine is a pure alpha agonist that would raise pressure but worsen bradycardia through the baroreflex. An infusion of noradrenaline or dobutamine is not needed for a brief, predictable fall. Adrenaline 1 mg is the cardiac arrest dose and would be dangerous. Reducing anaesthetic depth and giving fluid are also appropriate measures.",
    },
    {
      id: "q22",
      question: "A 68-year-old man with severe heart failure on long-term bisoprolol remains in low cardiac output after emergency surgery despite dobutamine 15 micrograms/kg/min. His MAP is 70 mmHg on low-dose noradrenaline. Which inotrope is most likely to be effective?",
      options: [
        "Higher-dose dobutamine",
        "Milrinone",
        "Dopamine",
        "Isoprenaline",
        "Phenylephrine",
      ],
      correctAnswer: 1,
      explanation: "Milrinone inhibits phosphodiesterase-3, raising intracellular cyclic AMP without acting through beta receptors, so it remains effective when beta receptors are blocked or down-regulated. It is an inodilator, so noradrenaline is continued to maintain pressure, and it accumulates in renal failure. Higher doses of dobutamine, dopamine or isoprenaline all depend on beta receptors that are blocked by bisoprolol and add tachycardia and arrhythmia risk. Phenylephrine has no inotropic action and increases afterload on a failing ventricle.",
    },
    {
      id: "q23",
      question: "On a surgical ward without syringe drivers, a resident must run a dilute adrenaline infusion for a child with septic shock awaiting transfer. Which is the safest method of delivery available?",
      options: [
        "A standard adult giving set at 20 drops/mL counted every few hours",
        "Hourly intravenous boluses of undiluted adrenaline",
        "A paediatric burette with a 60 drops/mL microdrip set, limited volume, counted frequently",
        "Intramuscular adrenaline every 15 minutes indefinitely",
        "A concentrated infusion run fast through a gravity set to minimise volume",
      ],
      correctAnswer: 2,
      explanation: "When no pump is available, a paediatric burette with a microdrip set delivering 60 drops/mL is the safest compromise: drops per minute equal millilitres per hour, small changes in drop rate cause small changes in dose, and limiting the burette volume prevents a large accidental bolus. A standard adult set gives coarse control and dangerous variation. Undiluted boluses cause surges and troughs. Repeated intramuscular adrenaline is for anaphylaxis, not prolonged shock. Concentrated gravity infusions risk severe overdose with any free flow.",
    },
    {
      id: "q24",
      question: "A 46-year-old woman with septic shock from an infected burn wound has received noradrenaline for 12 hours. The surgical team has postponed debridement because 'she is too unstable for theatre'. Her noradrenaline requirement has doubled over 6 hours. What is the most appropriate management?",
      options: [
        "Continue to escalate vasopressors and wait for stability before debridement",
        "Change antibiotics and reassess in 48 hours",
        "Add vasopressin and defer surgery until the dose falls",
        "Proceed to urgent debridement as part of resuscitation, with anaesthetic support",
        "Add dobutamine and repeat blood cultures",
      ],
      correctAnswer: 3,
      explanation: "Rising vasopressor requirements in a patient with an uncontrolled infective source indicate that source control is needed urgently. The guidelines recommend rapid identification and control of the source. Waiting for stability that will not come without surgery is a common fatal error. Changing antibiotics, adding vasopressin or dobutamine, and repeating cultures may all be appropriate supportive measures, but none replaces removal of infected tissue. Resuscitation and preparation for theatre should proceed in parallel.",
    },
    {
      id: "q25",
      question: "A 59-year-old man has recovered from septic shock after drainage of a pelvic abscess. He is on noradrenaline 0.03 micrograms/kg/min, his MAP has been 78 mmHg for 12 hours, lactate is normal and urine output is good. What is the most appropriate next step?",
      options: [
        "Gradually wean the noradrenaline while monitoring MAP and perfusion",
        "Stop noradrenaline abruptly because the dose is low",
        "Switch to dopamine before weaning",
        "Continue the current dose for another 48 hours",
        "Add hydrocortisone to allow weaning",
      ],
      correctAnswer: 0,
      explanation: "The source has been controlled, perfusion has recovered and the dose is low and stable, so gradual weaning with monitoring of MAP and perfusion is appropriate. Abrupt cessation of a catecholamine with a very short half-life can cause rebound hypotension, so stepwise reduction is preferred. Switching to dopamine adds arrhythmia risk without benefit. Continuing unnecessarily prolongs exposure to adverse effects and intensive monitoring. Hydrocortisone is indicated for an ongoing high vasopressor requirement, not for weaning a low dose.",
    },
  ],
};

export default article;
