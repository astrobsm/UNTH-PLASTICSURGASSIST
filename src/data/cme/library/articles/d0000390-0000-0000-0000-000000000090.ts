import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Geriatric Surgery: Optimizing Outcomes in Elderly Patients`,

  overview: `Older people are now the fastest growing group of surgical patients in almost every health system. They present for the same operations as younger adults, hernia repair, prostatectomy, cholecystectomy, colectomy, amputation, fixation of a fractured hip, but they bring to the operating theatre a body whose reserve has been quietly eroded by age, by chronic disease and often by the medicines used to treat that disease. A younger patient who develops a chest infection after laparotomy usually recovers; an 82-year-old woman with mild dementia, poor nutrition and five regular medicines may develop the same infection, become delirious, stop eating, fall, lose her independence and die within months. The operation was technically perfect, yet the outcome was poor. Geriatric surgery is the discipline of preventing that cascade.

The central idea of this lecture is that chronological age on its own is a weak predictor of surgical outcome. What matters is physiological reserve, which is captured by the concept of frailty, together with cognition, function, nutrition, comorbidity, the urgency and magnitude of the operation, and what the patient actually wants from treatment. Two patients of the same age can have completely different risks, and an assessment built only on age leads either to ageism, where fit older people are denied beneficial surgery, or to overtreatment, where frail people are subjected to operations that leave them worse off.

Globally, the United Nations estimates that people aged 65 years and over formed about one tenth of the world's population in 2022 and will form about one sixth by 2050. Nigeria has a young population, and the proportion of older people is small, but because the population is so large the absolute number of older Nigerians runs into millions and is rising as life expectancy improves. In our own surgical wards at UNTH, elderly men with benign prostatic hyperplasia and prostate cancer, older women with breast cancer, patients with colorectal and gastric cancer, diabetic foot sepsis, hip fractures and incarcerated hernias are a daily reality. Many present late, many pay out of pocket, intensive care beds are few, and the family, not a nursing home, is usually the long-term carer. These facts shape every recommendation that follows.

The lecture moves through the physiology of ageing organ by organ, frailty and sarcopenia, the comprehensive preoperative geriatric assessment, organ-specific risk assessment and optimisation, medicines and polypharmacy, nutrition and prehabilitation, shared decision-making and consent, anaesthetic and intraoperative principles, postoperative delirium, the other complications that are characteristic of older patients, emergency surgery and hip fracture, cancer surgery in the elderly, and finally discharge, rehabilitation, palliative care and practice in resource-limited settings. Throughout, the emphasis is on judgement: what to do for the individual older person in front of you, and why.`,

  learningObjectives: [
    `Define the older surgical patient, distinguish chronological age from physiological age, and describe the global and Nigerian demographic trends that make geriatric surgery a core competence`,
    `Describe the physiological changes of ageing in the cardiovascular, respiratory, renal, hepatic, nervous, immune, musculoskeletal and integumentary systems and explain how each alters perioperative risk and drug handling`,
    `Define frailty and sarcopenia, compare the main frailty assessment tools, and use frailty to stratify surgical risk and guide shared decision-making`,
    `Perform a comprehensive preoperative geriatric assessment covering cognition, capacity, mood, function, falls, nutrition, medicines, comorbidity and social support, and choose appropriate risk scores`,
    `Apply the Beers and STOPP/START criteria and standard perioperative rules to reconcile and adjust the medicines of an older patient, including anticoagulants, antiplatelets and glucose-lowering drugs`,
    `Recognise, prevent and manage postoperative delirium using validated screening tools and multicomponent non-pharmacological strategies, reserving drugs for specific indications`,
    `Plan anaesthesia, analgesia, fluids, temperature and positioning to protect the older patient during and after surgery, and recognise the characteristic postoperative complications of old age`,
    `Manage emergency surgery in older patients, including hip fracture, the acute abdomen with atypical presentation and trauma in the anticoagulated patient, within the constraints of a resource-limited setting`,
    `Conduct goals-of-care conversations, assess decision-making capacity, involve families appropriately, and integrate palliative care and time-limited trials into surgical decision-making`,
  ],

  sections: [
    {
      title: `Defining the Older Surgical Patient`,
      content: `There is no single biological threshold at which a person becomes "elderly". The World Health Organization uses 60 years for many population purposes, high-income countries conventionally use 65 years, and geriatric medicine often subdivides older adults into the young-old (65–74 years), the old-old (75–84 years) and the oldest-old (85 years and above). In much of sub-Saharan Africa, where life expectancy has historically been lower and many people do not know their exact date of birth, 60 years or even 50 years is used in some studies. For a surgeon, these numbers matter less than the recognition that risk climbs steadily with age and climbs steeply once frailty, dementia or dependence appear.`,
      subsections: [
        {
          title: `Chronological versus physiological age`,
          content: `Chronological age is the number of years lived. Physiological or biological age describes how well the organ systems are actually functioning and how much reserve they hold. A 78-year-old retired teacher who farms daily and walks to church is physiologically younger than a 64-year-old with heart failure, diabetic nephropathy and a below-knee amputation. Outcome studies consistently show that frailty, functional dependence, cognitive impairment, malnutrition and the urgency of surgery predict complications and death better than age alone.

The practical consequence is twofold:
- Age should never be the sole reason to refuse an operation; that is ageism, and it denies fit older people treatment that would help them.
- Age should always prompt a deliberate search for the hidden deficits that age makes likely: frailty, cognitive impairment, poor nutrition, polypharmacy, sensory loss and limited social support.`
        },
        {
          title: `Epidemiology and the demographic shift`,
          content: `Worldwide the number of people aged 65 years and over is growing faster than any other age group, and the number aged 80 and over is growing fastest of all. Older adults already undergo a disproportionate share of operations in high-income countries, and they account for a disproportionate share of postoperative deaths, complications and costs.

In Nigeria the population pyramid is still broad-based and the proportion aged 65 and over is small, but rising life expectancy, urbanisation and the epidemiological transition towards non-communicable disease are steadily increasing the number of older surgical patients. The conditions that bring them to a Nigerian surgeon include:
- Benign prostatic hyperplasia and prostate cancer, which dominate elderly male urology lists.
- Breast, colorectal, gastric and skin cancers, often presenting at an advanced stage.
- Diabetic foot disease and peripheral arterial disease leading to amputation.
- Hip and other fragility fractures, frequently presenting late after attempts at traditional bone setting.
- Obstructed and strangulated hernias, intestinal obstruction and perforated viscus.
- Cataract and other ophthalmic surgery, and chronic wounds and pressure injuries.

Reliable national figures for surgical volume and outcome in older Nigerians are limited, and the surgeon should be cautious about quoting statistics from high-income settings as if they applied directly to local patients, who are often younger at the same level of frailty, present later and have less access to critical care.`
        },
        {
          title: `Why older patients do worse`,
          content: `Older patients do worse after surgery for four interlocking reasons:
1. Reduced physiological reserve, so a stress that a younger patient tolerates pushes an organ into failure.
2. Comorbidity and polypharmacy, which add their own risks and interact with anaesthesia and surgery.
3. Geriatric syndromes such as frailty, delirium, falls, incontinence and malnutrition, which are not single diseases but final common pathways of many deficits.
4. Failure to rescue: when a complication does occur, an older patient is more likely to die from it, because there is less reserve to survive a second insult and because the complication is often recognised late.

The last point is important. Complication rates in older patients are higher, but the larger difference is in mortality after a complication. Careful monitoring, early recognition and prompt treatment of complications are therefore as important as preventing them.`
        }
      ]
    },
    {
      title: `Physiology of Ageing and Surgical Risk`,
      content: `Ageing is a gradual loss of physiological reserve rather than a disease. At rest most older people have normal or near-normal organ function; the deficit appears under stress, when the organ must work harder than usual. Surgery, anaesthesia, haemorrhage, sepsis and pain are exactly such stresses. The concept of homeostenosis, the narrowing of the range within which the body can maintain homeostasis, captures this well. The table summarises the main changes and their perioperative consequences.

| System | Main age-related change | Perioperative consequence |
|---|---|---|
| Cardiovascular | Stiff arteries and ventricle, reduced beta-adrenergic response | Poor tolerance of hypovolaemia and of fluid overload |
| Respiratory | Reduced elastic recoil, raised closing volume, weak cough | Atelectasis, hypoxaemia, aspiration and pneumonia |
| Renal | Fewer nephrons, falling GFR, poor concentrating ability | Drug accumulation, acute kidney injury, dysnatraemia |
| Hepatic | Smaller liver and reduced blood flow | Slower clearance of many drugs |
| Nervous system | Neuronal loss, reduced cholinergic reserve | Delirium, postoperative cognitive dysfunction, drug sensitivity |
| Musculoskeletal | Sarcopenia and osteoporosis | Weakness, falls, fractures, slow mobilisation |
| Skin | Thin dermis, reduced blood flow and collagen | Pressure injury, skin tears, slow wound healing |
| Immune | Immunosenescence | Atypical, blunted signs of infection |
| Thermoregulation | Reduced heat production and vasoconstriction | Perioperative hypothermia |`,
      subsections: [
        {
          title: `Cardiovascular ageing`,
          content: `- **Arterial stiffening**: elastin is replaced by collagen and calcification, so systolic pressure rises, pulse pressure widens and left ventricular afterload increases.
- **Left ventricular hypertrophy and diastolic dysfunction**: the stiff ventricle relaxes slowly, so filling depends more on preload and on atrial contraction. Loss of atrial contraction in new atrial fibrillation can drop cardiac output abruptly.
- **Reduced beta-adrenergic responsiveness**: maximal heart rate falls and the heart cannot increase rate as much in response to haemorrhage or pain. Cardiac output is maintained more by increased stroke volume, which itself depends on preload.
- **Conduction system fibrosis**: sick sinus syndrome, heart block and atrial fibrillation become more common.
- **Blunted baroreflex**: orthostatic hypotension is common, and the hypotension that follows induction of anaesthesia or neuraxial block is exaggerated.

The practical message is that the older heart works within a narrow window. Too little fluid causes hypotension and organ hypoperfusion; too much causes pulmonary oedema. A normal heart rate does not exclude hypovolaemia, especially if the patient takes a beta-blocker.`
        },
        {
          title: `Respiratory ageing`,
          content: `- Loss of elastic recoil of the lung and stiffening of the chest wall reduce vital capacity and forced expiratory volume in one second (FEV1).
- Closing capacity rises and eventually exceeds functional residual capacity even in the upright position, so small airways close during normal breathing, causing ventilation–perfusion mismatch and a lower resting arterial oxygen tension.
- Respiratory muscle strength declines, cough is weaker and mucociliary clearance is slower.
- Ventilatory responses to hypoxia and hypercapnia are blunted, so an older patient may become hypoxic or hypercapnic with few warning signs, especially after opioids or sedatives.
- Protective airway reflexes and swallowing deteriorate, increasing the risk of aspiration, particularly with delirium, stroke or nasogastric tubes.

These changes explain why postoperative pulmonary complications, atelectasis, pneumonia and respiratory failure are among the commonest and most lethal complications in older surgical patients.`
        },
        {
          title: `Renal and fluid physiology`,
          content: `Renal mass and the number of functioning glomeruli decrease with age, and glomerular filtration rate falls on average by roughly 1 mL/min/1.73 m² per year from middle age, with wide individual variation. Because muscle mass falls at the same time, serum creatinine may remain within the normal range despite a substantially reduced GFR. A creatinine of 90 µmol/L in a frail 50 kg woman of 85 years may correspond to a creatinine clearance below 40 mL/min.

For drug dosing, estimate creatinine clearance with the Cockcroft–Gault equation:

| Component | Formula |
|---|---|
| Men | (140 minus age) × weight in kg ÷ (0.814 × creatinine in µmol/L) |
| Women | Male value × 0.85 |

The ageing kidney also concentrates and dilutes urine less well, conserves sodium poorly and has a blunted thirst response. Older patients therefore become dehydrated easily, develop hyponatraemia with hypotonic fluids or thiazides, and are prone to acute kidney injury from hypotension, contrast, NSAIDs, aminoglycosides and ACE inhibitors.`
        },
        {
          title: `Hepatic function and pharmacology`,
          content: `Liver mass and hepatic blood flow fall with age, reducing the clearance of drugs with high hepatic extraction such as morphine, lidocaine and propranolol. Phase I oxidative metabolism is reduced more than phase II conjugation.

Body composition also changes: total body water and lean mass fall while the proportion of fat rises. Water-soluble drugs therefore reach higher peak concentrations, and fat-soluble drugs such as benzodiazepines and many anaesthetic agents have a larger volume of distribution and a longer half-life. Serum albumin is often low in sick or malnourished older patients, increasing the free fraction of highly bound drugs such as phenytoin and warfarin.

Pharmacodynamic sensitivity increases as well: the older brain is more sensitive to opioids, benzodiazepines, anticholinergics and general anaesthetics. The minimum alveolar concentration of volatile anaesthetics falls by about 6% per decade after the age of 40 years. The guiding rule is to start low, titrate slowly and reassess often.`
        },
        {
          title: `Brain, immune system, skin and bone`,
          content: `- **Brain**: neuronal loss and reduced cholinergic reserve make the older brain vulnerable to delirium after any physiological insult. Pre-existing cognitive impairment, often undiagnosed, is the strongest single predisposing factor for postoperative delirium.
- **Immune system**: immunosenescence blunts fever and leucocytosis. Sepsis may present as confusion, falls, reduced oral intake or new incontinence rather than with fever and rigors, and peritonitis may produce little guarding.
- **Skin**: the epidermis and dermis thin, the dermo-epidermal junction flattens and dermal blood flow falls. Skin tears from adhesive tape, pressure injuries within hours on a hard theatre table, and slow wound healing are all more likely.
- **Musculoskeletal system**: sarcopenia reduces strength and mobility; osteoporosis increases fracture risk with minor falls; osteoarthritis and kyphosis complicate positioning and neuraxial anaesthesia.
- **Thermoregulation**: reduced metabolic heat production and impaired vasoconstriction make perioperative hypothermia common, with consequences that include coagulopathy, wound infection, myocardial ischaemia and delirium.`
        }
      ]
    },
    {
      title: `Frailty and Sarcopenia`,
      content: `Frailty is a clinically recognisable state of increased vulnerability resulting from age-associated decline in reserve and function across multiple physiological systems, such that the ability to cope with everyday or acute stressors is compromised. It is not the same as old age, comorbidity or disability, although the three often coexist. A frail patient has less capacity to absorb the stress of surgery and is more likely to suffer complications, prolonged stay, discharge to dependency and death. Frailty has been shown in surgical cohorts, including the landmark study by Makary and colleagues, to predict postoperative complications, length of stay and discharge to a care facility independently of conventional risk scores.`,
      subsections: [
        {
          title: `Two models of frailty`,
          content: `Two complementary models dominate the literature:

| Feature | Phenotype model (Fried) | Deficit accumulation model (Rockwood) |
|---|---|---|
| Concept | A specific clinical syndrome of energy decline | The more deficits a person has, the frailer they are |
| Components | Weight loss, exhaustion, weak grip, slow gait, low activity | Count of symptoms, signs, diseases, disabilities and test results |
| Scoring | 0 robust, 1–2 pre-frail, 3 or more frail | Frailty index = deficits present ÷ deficits counted |
| Practical form | Requires dynamometer and timed walk | Clinical Frailty Scale as a judgement-based summary |
| Strength | Biologically coherent, reproducible | Captures overall vulnerability and gradation |

In Fried's phenotype the five criteria are unintentional weight loss (about 4.5 kg or more in the past year), self-reported exhaustion, weak grip strength, slow walking speed and low physical activity.`
        },
        {
          title: `The Clinical Frailty Scale`,
          content: `The Clinical Frailty Scale (CFS), developed by Rockwood and colleagues, is the most practical tool for a busy surgical clinic. It grades the patient from 1 to 9 on the basis of clinical judgement about their function in the two weeks before the current illness.

| CFS level | Description |
|---|---|
| 1 Very fit | Robust, active, energetic, exercises regularly |
| 2 Fit | No active disease symptoms but less fit than level 1 |
| 3 Managing well | Medical problems well controlled, not regularly active |
| 4 Living with very mild frailty | Not dependent, but symptoms limit activities, slowed up |
| 5 Living with mild frailty | Needs help with higher activities such as finances, transport, heavy housework |
| 6 Living with moderate frailty | Needs help with all outside activities and with keeping house, bathing |
| 7 Living with severe frailty | Completely dependent for personal care, but stable |
| 8 Living with very severe frailty | Completely dependent, approaching end of life |
| 9 Terminally ill | Life expectancy under about six months, not otherwise frail |

A CFS of 5 or more identifies frailty and should trigger comprehensive geriatric assessment, a frank discussion of risk and, where time allows, prehabilitation. The CFS is validated for people aged 65 and over and should not be applied to young people with stable disability.`
        },
        {
          title: `Quick bedside frailty measures`,
          content: `When formal tools are impractical, several simple measures correlate with surgical outcome:
- **Gait speed**: walking speed over 4–5 metres; a speed below about 0.8 m/s indicates poor reserve.
- **Timed Up and Go test**: the patient rises from a chair, walks 3 metres, turns, returns and sits. A time of about 15 seconds or longer has been associated with postoperative complications and institutional discharge.
- **Grip strength** with a hand dynamometer.
- **Edmonton Frail Scale**: a short multidomain questionnaire with a timed clock-drawing test, usable by non-geriatricians.
- **Functional history**: ability to climb a flight of stairs, walk to the market, bathe and dress independently.

These measures cost almost nothing and can be done in any Nigerian outpatient clinic. A tape measure on the corridor floor and a watch with a second hand are sufficient for gait speed and Timed Up and Go.`
        },
        {
          title: `Sarcopenia`,
          content: `Sarcopenia is the progressive, generalised loss of skeletal muscle mass, strength and function. The revised European consensus (EWGSOP2) defines probable sarcopenia by low muscle strength, confirms it by low muscle quantity or quality, and grades it as severe when physical performance, such as gait speed, is also low.

Sarcopenia matters to surgeons because it predicts complications, chemotherapy toxicity and death after major abdominal and cancer surgery. It can coexist with a normal or high body mass index (sarcopenic obesity), so a normal weight does not exclude it. Where a staging CT scan has already been done, the cross-sectional area of the psoas or total skeletal muscle at the level of the third lumbar vertebra gives an opportunistic estimate of muscle mass without extra cost or radiation. Resistance exercise and adequate protein intake are the only treatments with consistent evidence, which is the rationale for prehabilitation.`
        }
      ]
    },
    {
      title: `Comprehensive Preoperative Geriatric Assessment`,
      content: `Comprehensive geriatric assessment (CGA) is a multidimensional, usually multidisciplinary, process that identifies the medical, psychological and functional problems of an older person and produces a coordinated plan to address them. Preoperative CGA has been shown in several studies to reduce postoperative complications and length of stay in older patients undergoing elective surgery. The joint American College of Surgeons and American Geriatrics Society guideline (Chow and colleagues) lists the domains that every older surgical patient should have assessed. Even where no geriatrician is available, the surgical team can cover these domains in a structured clerking.`,
      subsections: [
        {
          title: `Domains of the preoperative assessment`,
          content: `| Domain | How to assess | Why it matters |
|---|---|---|
| Cognition | Mini-Cog, Abbreviated Mental Test, informant history | Baseline for delirium; capacity for consent |
| Decision-making capacity | Understand, retain, weigh, communicate | Valid consent |
| Mood | Ask about depression; short screening questions | Depression predicts poor recovery |
| Function | Activities of daily living, instrumental activities | Predicts dependence after surgery |
| Mobility and falls | Falls history, Timed Up and Go | Postoperative falls, rehabilitation needs |
| Frailty | Clinical Frailty Scale | Overall vulnerability |
| Nutrition | Weight loss, BMI, MUST or MNA, albumin | Wound healing, infection, mortality |
| Medicines | Full reconciliation, Beers and STOPP/START | Adverse drug events, delirium |
| Comorbidity | Cardiac, pulmonary, renal, diabetes, anaemia | Organ-specific risk |
| Senses | Vision, hearing, dentition, swallowing | Delirium prevention, aspiration |
| Alcohol and substances | Screening questions | Withdrawal delirium |
| Social support | Who lives with the patient, who will care | Safe discharge |
| Goals and preferences | Values, advance wishes, surrogate decision-maker | Shared decision-making |`
        },
        {
          title: `Cognitive screening`,
          content: `Up to a fifth or more of older surgical patients have unrecognised cognitive impairment, and it is the strongest predictor of postoperative delirium. A short screen should be done and documented before surgery, ideally with an informant who knows the patient.

The Mini-Cog combines recall of three words with a clock-drawing test, scores 0–5 and takes about three minutes; a score below 3 suggests cognitive impairment. The Abbreviated Mental Test Score (AMTS) uses ten simple questions, and a score below 8 out of 10 suggests impairment. Both tools need cultural and linguistic adaptation: an illiterate patient may fail a clock-drawing task for reasons unrelated to dementia, and questions about the name of the monarch or president should be locally relevant. Low formal education is common among older Nigerians, so collateral history from family about memory, behaviour and recent change is especially valuable.

A documented baseline lets the team recognise postoperative delirium as a change rather than assume that confusion was always present.`
        },
        {
          title: `Global risk scores`,
          content: `No single score captures geriatric risk, but several are useful when combined with frailty and functional assessment:

| Tool | What it estimates | Comment |
|---|---|---|
| ASA physical status | Overall preoperative health | Simple, subjective, does not include age or operation |
| Revised Cardiac Risk Index | Major cardiac complications | Six factors; ignores frailty |
| P-POSSUM | Mortality after general surgery | Uses intraoperative data; can overpredict in low-risk groups |
| ACS NSQIP surgical risk calculator | Multiple complications and mortality | Web-based; includes functional status; derived in the United States |
| NELA risk model | Mortality after emergency laparotomy | United Kingdom audit data |
| Clinical Frailty Scale | Vulnerability | Adds information not captured by organ-based scores |

Scores calibrated in high-income health systems may underestimate risk where critical care, blood and rapid imaging are limited. They should inform, not replace, clinical judgement and the conversation with the patient.`
        },
        {
          title: `Investigations in the older patient`,
          content: `Routine testing should be guided by the patient's conditions and the magnitude of surgery, not by age alone, but the older patient usually needs more testing because comorbidity is common.
- **Full blood count**: anaemia is common and is an independent predictor of transfusion, complications and death.
- **Urea, electrolytes and creatinine** with calculated creatinine clearance for drug dosing; sodium abnormalities are frequent with diuretics.
- **Blood glucose and HbA1c** in known or suspected diabetes.
- **Liver function tests and albumin** where nutrition or hepatic disease is a concern.
- **Electrocardiogram** before intermediate or high-risk surgery and in those with cardiovascular disease; look for atrial fibrillation, conduction block and previous infarction.
- **Chest radiograph** only for a specific indication such as new respiratory symptoms or suspected heart failure.
- **Echocardiography** for an unexplained murmur, suspected severe valve disease (aortic stenosis is common in the elderly), or dyspnoea of unknown cause.
- **Coagulation screen** in those taking anticoagulants or with liver disease.
- **Urinalysis** in urological surgery and when infection is suspected, remembering that asymptomatic bacteriuria in older people does not need treatment before most non-urological procedures.`
        }
      ]
    },
    {
      title: `Organ-Specific Risk and Optimisation`,
      content: `Once the global picture is clear, each major system is assessed for specific risk and, where possible, optimised. The intensity of optimisation depends on the urgency of surgery: an elective hernia repair can wait for weeks of preparation, a strangulated hernia cannot wait for hours. In every case the question is what can be improved within the time available, and whether the improvement is worth the delay.`,
      subsections: [
        {
          title: `Cardiac evaluation`,
          content: `Cardiac assessment in the older patient follows the same principles as in younger adults, as set out in the 2022 European Society of Cardiology guideline and the American College of Cardiology/American Heart Association guidance, with particular attention to:
1. Active cardiac conditions that must be treated before elective surgery: unstable angina or recent myocardial infarction, decompensated heart failure, significant arrhythmia and severe symptomatic valve disease, especially aortic stenosis.
2. Functional capacity: inability to climb two flights of stairs or walk briskly uphill (less than about 4 metabolic equivalents) indicates limited reserve, although in an older patient this may reflect arthritis or frailty rather than heart disease.
3. Clinical risk factors from the Revised Cardiac Risk Index: high-risk surgery, ischaemic heart disease, heart failure, cerebrovascular disease, insulin-treated diabetes and a creatinine above about 177 µmol/L.

Biomarkers such as natriuretic peptides and troponin are increasingly used to refine risk where available. Continue established beta-blockers and statins. Do not start a high-dose beta-blocker on the day of surgery: the POISE trial showed that, although myocardial infarction fell, stroke and overall mortality rose. Hypertension should be controlled, but elective surgery is not usually postponed for a blood pressure below about 180/110 mmHg, and aggressive lowering immediately before surgery risks hypotension.`
        },
        {
          title: `Pulmonary evaluation and optimisation`,
          content: `Postoperative pulmonary complications are at least as frequent as cardiac complications in older patients and contribute heavily to mortality. Risk factors include age, ASA grade, functional dependence, COPD, heart failure, low preoperative oxygen saturation, recent respiratory infection, anaemia, upper abdominal or thoracic incisions, prolonged surgery and emergency surgery. The ARISCAT score combines several of these.

Optimisation includes:
- Treating active infection and bronchospasm before elective surgery.
- Stopping smoking, ideally at least 4–8 weeks before surgery, though stopping at any time is worthwhile.
- Teaching deep breathing exercises and incentive spirometry before the operation, when the patient can learn them without pain.
- Inspiratory muscle training as part of prehabilitation in high-risk patients.
- Screening for obstructive sleep apnoea and swallowing difficulty.
- Choosing minimally invasive or lower abdominal approaches, and regional anaesthesia where appropriate.`
        },
        {
          title: `Renal, anaemia and diabetes`,
          content: `- **Kidney**: calculate creatinine clearance, stop nephrotoxic drugs where possible, avoid dehydration during prolonged fasting, and plan contrast use carefully. Consider withholding ACE inhibitors and angiotensin receptor blockers on the morning of surgery when hypotension is a concern; practice varies between guidelines.
- **Anaemia**: defined by the WHO as haemoglobin below 13 g/dL in men and 12 g/dL in non-pregnant women. Investigate before elective surgery; in an older patient iron deficiency should prompt a search for gastrointestinal blood loss, including colorectal cancer. Oral or intravenous iron given several weeks before major surgery reduces transfusion; intravenous iron acts faster when surgery cannot wait long.
- **Diabetes**: assess control with HbA1c and look for end-organ damage. Older patients are vulnerable to hypoglycaemia, which may present as confusion or falls rather than sweating. Aim for perioperative glucose of roughly 6–10 mmol/L, accepting up to about 12 mmol/L; avoid tight control that risks hypoglycaemia. Schedule the diabetic patient early on the list to shorten fasting.`
        },
        {
          title: `Optimisation in the time available`,
          content: `| Urgency | Example | Realistic optimisation |
|---|---|---|
| Immediate (minutes–hours) | Ruptured aneurysm, uncontrolled bleeding | Resuscitate in theatre; decide on goals quickly |
| Urgent (hours) | Perforated viscus, strangulated hernia | Fluids, antibiotics, analgesia, correct potassium, reverse anticoagulation, goals-of-care talk |
| Expedited (days) | Hip fracture, obstructing cancer | Treat heart failure, correct anaemia and electrolytes, nerve block, delirium prevention |
| Elective (weeks) | Hernia, cholecystectomy, prostatectomy, most cancer resections | Full CGA, prehabilitation, nutrition, iron, deprescribing, social planning |

The common error is to apply elective standards to urgent patients, delaying a life-saving operation for tests that will not change management, or to apply urgent standards to elective patients, operating without using the weeks available to improve the patient.`
        }
      ]
    },
    {
      title: `Medicines and Polypharmacy`,
      content: `Polypharmacy, conventionally the regular use of five or more medicines, is common in older people and is a major cause of adverse drug events, falls, delirium and admissions. In the perioperative period these risks are amplified by fasting, new drugs, altered renal function and interactions with anaesthetic agents. In Nigeria the problem is compounded by medicines bought without prescription from patent medicine vendors, herbal and traditional preparations, and duplicate prescriptions from several clinics. A complete medicine history must therefore ask specifically about over-the-counter drugs, herbal remedies and anything bought at the market or chemist.`,
      subsections: [
        {
          title: `Medicine reconciliation and review`,
          content: `A structured approach:
1. Obtain a complete list from the patient, family, prescriptions and the actual packets or bottles brought to clinic.
2. Confirm what the patient really takes, how often, and why.
3. Identify potentially inappropriate medicines using explicit criteria.
4. Decide for each medicine whether to continue, withhold before surgery, adjust the dose, or stop permanently.
5. Record a clear plan for the day of surgery and for restarting each medicine afterwards.
6. Review again after surgery, when renal function, oral intake and the clinical picture may have changed.

The American Geriatrics Society Beers Criteria, updated in 2023, list medicines that are potentially inappropriate in older adults, those to avoid in particular diseases, important interactions and renal dose adjustments. The STOPP/START criteria, updated to version 3 in 2023, list both potentially inappropriate prescriptions (STOPP) and important omissions (START). Both are widely used; neither replaces judgement about the individual.`
        },
        {
          title: `Deliriogenic and high-risk medicines`,
          content: `| Drug class | Examples | Problem in the older surgical patient |
|---|---|---|
| Anticholinergics | Promethazine, chlorphenamine, hyoscine, amitriptyline, oxybutynin | Delirium, urinary retention, constipation |
| Benzodiazepines | Diazepam, lorazepam, midazolam | Delirium, falls, respiratory depression |
| Pethidine | Pethidine (meperidine) | Neurotoxic metabolite norpethidine, seizures, delirium |
| Sedative hypnotics | Zolpidem and similar | Delirium, falls |
| Antipsychotics | Long-term use in dementia | Stroke, death; avoid unless clearly indicated |
| NSAIDs | Diclofenac, ibuprofen | Acute kidney injury, gastrointestinal bleeding, heart failure |
| Long-acting sulfonylureas | Glibenclamide | Prolonged hypoglycaemia |
| Metoclopramide | Metoclopramide | Extrapyramidal effects; avoid in Parkinson's disease |

Promethazine and diazepam are cheap and widely used in Nigerian hospitals as sedatives and antiemetics, which makes them a common, preventable cause of postoperative confusion in older patients.`
        },
        {
          title: `Perioperative rules for common medicines`,
          content: `| Medicine | Usual perioperative plan |
|---|---|
| Beta-blockers, statins | Continue, including the morning of surgery |
| Calcium channel blockers | Usually continue |
| ACE inhibitors, ARBs | Often withheld for 24 hours before surgery; guidelines differ |
| Diuretics | Usually withhold on the morning of surgery |
| Aspirin for secondary prevention | Usually continue; stop only for surgery with severe bleeding risk such as intracranial or some urological procedures |
| Clopidogrel, ticagrelor, prasugrel | If safe, stop clopidogrel about 5 days, ticagrelor 3–5 days and prasugrel 7 days before; never stop after a recent coronary stent without cardiology advice |
| Warfarin | Stop about 5 days before; check INR; bridge only for high thrombotic risk such as mechanical mitral valve |
| Direct oral anticoagulants | Stop 24–72 hours or longer depending on drug, renal function and bleeding risk |
| Metformin | Omit on the day of surgery; restart when eating and renal function is stable |
| SGLT2 inhibitors | US FDA and ADA advice: stop at least 3 days before (4 days for ertugliflozin) because of euglycaemic ketoacidosis; UK guidance omits them the day before and the day of surgery; check ketones if unwell |
| Sulfonylureas | Omit on the day of surgery |
| Insulin | Reduce long-acting dose, usually by about 20%; follow local protocol |
| Corticosteroids | Continue; give supplementary hydrocortisone according to the stress of surgery |
| Levodopa | Never omit; give on time, by nasogastric tube if necessary |
| Antiepileptics | Continue |

Abrupt withdrawal of some medicines, including benzodiazepines, antidepressants, antiparkinsonian drugs, beta-blockers and alcohol, can itself precipitate delirium or other harm.`
        }
      ]
    },
    {
      title: `Nutrition and Prehabilitation`,
      content: `Malnutrition is common in older surgical patients, especially those with cancer, dental problems, poverty, social isolation or dementia, and is strongly associated with wound dehiscence, anastomotic leak, infection, pressure injury, prolonged stay and death. Prehabilitation is the use of the preoperative period to improve physical, nutritional and psychological reserve so that the patient falls less far and recovers more quickly after surgery.`,
      subsections: [
        {
          title: `Nutritional screening and assessment`,
          content: `Screen every older patient with a validated tool such as the Malnutrition Universal Screening Tool (MUST), the Mini Nutritional Assessment (MNA) or the Nutritional Risk Screening 2002 (NRS 2002). The European Society for Clinical Nutrition and Metabolism (ESPEN) surgical guideline identifies severe nutritional risk by any of:
- Weight loss of more than 10–15% within six months.
- Body mass index below 18.5 kg/m².
- Subjective Global Assessment grade C or NRS score above 5.
- Serum albumin below 30 g/L in the absence of hepatic or renal dysfunction.

Albumin is a negative acute phase protein and a better marker of illness severity and prognosis than of nutritional intake, so it must be interpreted with the clinical picture. Mid-upper arm circumference and calf circumference are useful when weighing is impractical or oedema distorts weight.`
        },
        {
          title: `Nutritional optimisation`,
          content: `- For patients at severe nutritional risk, ESPEN recommends nutritional support for 7–14 days before major surgery, even if this delays the operation, provided the delay is safe.
- Oral nutritional supplements are first line; where commercial products are unaffordable, energy- and protein-dense local foods such as eggs, beans, groundnut paste, fish, milk and fortified pap can be used under dietitian guidance.
- Aim for adequate protein, commonly about 1.2–1.5 g/kg/day in older surgical patients, together with adequate energy.
- Enteral feeding is preferred to parenteral feeding whenever the gut works.
- Correct deficiencies of vitamin D, iron, folate and vitamin B12 when found.
- Avoid unnecessary prolonged fasting: clear fluids up to 2 hours and food up to 6 hours before anaesthesia are safe for most patients, and carbohydrate drinks reduce insulin resistance.
- After surgery, restart oral intake early, provide help with feeding, and ensure dentures are available.`
        },
        {
          title: `Prehabilitation programmes`,
          content: `A multimodal prehabilitation programme usually lasts about 2–6 weeks before elective major surgery and combines:
1. Exercise: aerobic training such as walking, combined with resistance exercise for the legs and inspiratory muscle training.
2. Nutrition: protein and energy optimisation as above.
3. Psychological support: explanation, anxiety reduction, setting expectations and involving family.
4. Medical optimisation: correcting anaemia, controlling diabetes, smoking and alcohol cessation, deprescribing.

Trials have shown improvements in functional capacity and, in some studies, fewer complications and shorter stays, with the greatest benefit in frail or deconditioned patients; the evidence is still evolving and not all trials are positive. In a resource-limited setting, a simple home walking programme with a daily step target, chair-rise exercises, breathing exercises and dietary advice, supervised by a family member and reviewed in clinic, is achievable and inexpensive. The waiting time for an elective cancer operation, which in many Nigerian centres is several weeks, can be turned into a prehabilitation window rather than wasted time.`
        }
      ]
    },
    {
      title: `Shared Decision-Making, Capacity and Consent`,
      content: `For an older patient the most important decision is often not how to operate, but whether to operate at all. Outcomes that surgeons conventionally measure, such as 30-day mortality, matter less to many older people than whether they will be able to live at home, walk, think clearly, eat with their family and avoid prolonged suffering. Shared decision-making brings the surgeon's knowledge of the options and their likely outcomes together with the patient's knowledge of their own values and priorities.`,
      subsections: [
        {
          title: `Structuring the goals-of-care conversation`,
          content: `A practical sequence:
1. Prepare: know the diagnosis, the options including non-operative and palliative management, and a realistic estimate of the outcomes of each.
2. Ask what the patient understands about their illness and what they want to know.
3. Explore what matters most: independence, living at home, being free of pain, seeing a family event, avoiding a stoma or prolonged hospital stay.
4. Describe the options, including no operation, in plain language. Avoid presenting surgery as the only choice when it is not.
5. Use a best case, worst case and most likely case framework to describe what life might look like after each option, not only the risk of dying.
6. Make a recommendation that fits the patient's stated goals.
7. Agree a plan, including limits of treatment such as resuscitation status and intensive care, and document it.

High-risk surgery in a frail patient should include an explicit discussion of the likelihood of prolonged ventilation, a stoma, institutional or family-dependent care, and death, and of what the patient would want if things go badly.`
        },
        {
          title: `Assessing decision-making capacity`,
          content: `Capacity is decision-specific and time-specific, and it is presumed unless shown otherwise. A patient has capacity for a decision if they can:
- Understand the information relevant to the decision.
- Retain it long enough to make the decision.
- Use or weigh the information in reaching a decision.
- Communicate the decision by any means.

Dementia, delirium, deafness and language barriers do not automatically remove capacity; they may require more time, an interpreter, hearing aids, written material, or reassessment when delirium has resolved. If the patient lacks capacity and the decision cannot wait, the team acts in the patient's best interests, informed by any known prior wishes and by close family. When the decision can wait, it should wait until capacity is regained.`
        },
        {
          title: `Family, culture and the Nigerian context`,
          content: `In many Nigerian families, decisions about the care of an older relative are made collectively, often with an eldest son, daughter or other senior relative acting as spokesperson. Respecting this is part of culturally competent care, but the patient remains the person whose consent matters when they have capacity. Good practice includes:
- Asking the patient privately whom they wish to be involved and how much they want to know.
- Not allowing relatives to withhold a diagnosis from a competent patient who wishes to know it, while respecting a patient's own choice to delegate decisions.
- Discussing cost openly where care is paid out of pocket, because an operation that leads to a long intensive care stay can impoverish a family, and families have a right to understand this before agreeing.
- Recognising religious and spiritual values that shape choices about end-of-life care.
- Documenting who was present, what was discussed and what was decided.
- Staying alert to neglect, financial exploitation or abuse of the older person, which can be hidden by a family that appears supportive; unexplained injuries, untreated pressure sores, severe malnutrition and a long unexplained delay in seeking care should prompt a sensitive private conversation and social work involvement.

The Code of Medical Ethics of the Medical and Dental Council of Nigeria requires informed consent, and these principles apply with particular force when the patient is old and the risks are high.`
        },
        {
          title: `Time-limited trials and treatment limits`,
          content: `A time-limited trial is an agreement to provide a treatment, such as postoperative intensive care or ventilation, for a defined period with defined markers of improvement, after which the team, patient and family review whether continuing is in the patient's interest. It is especially useful after emergency surgery in a frail patient, where the outcome is uncertain. Agreeing in advance what would count as failure makes later conversations easier and reduces the risk of prolonged burdensome treatment that the patient would not have wanted.

Do-not-attempt-resuscitation decisions are not automatically suspended in theatre; they should be reviewed explicitly with the patient and anaesthetist before surgery, a process sometimes called required reconsideration, so that everyone knows what will and will not be done if the patient deteriorates.`
        }
      ]
    },
    {
      title: `Anaesthetic and Intraoperative Principles`,
      content: `The surgeon and anaesthetist share responsibility for protecting the older patient during the operation. Many of the measures are simple, cheap and easily forgotten. The guiding principle is to minimise the physiological insult: shorter operations, smaller incisions, less blood loss, stable blood pressure and temperature, careful positioning and judicious use of drugs.`,
      subsections: [
        {
          title: `Choice of anaesthetic technique`,
          content: `Regional anaesthesia, spinal anaesthesia for hip fracture or transurethral resection of the prostate, and peripheral nerve blocks for limb surgery, avoids airway instrumentation and reduces opioid requirements. However, large trials comparing spinal with general anaesthesia for hip fracture surgery, such as REGAIN, have not shown a clear difference in delirium or in survival with recovery of walking. The choice should therefore be individualised by the anaesthetist according to anticoagulation, aortic stenosis, spinal anatomy, cooperation and patient preference.

Whatever the technique:
- Reduce induction doses of intravenous agents and give them slowly; older patients have slower circulation times and exaggerated hypotension.
- Avoid deep anaesthesia; processed EEG monitoring, where available, helps avoid excessive anaesthetic depth.
- Avoid heavy sedation during regional anaesthesia.
- Avoid anticholinergic premedication and benzodiazepines where possible.`
        },
        {
          title: `Haemodynamics and fluids`,
          content: `- Avoid sustained hypotension: in older patients intraoperative hypotension is associated with myocardial injury, acute kidney injury, stroke and delirium. A common target is a mean arterial pressure of at least 65 mmHg, or no more than about 20% below baseline in a hypertensive patient.
- Give fluids to a goal rather than by formula. Both underfilling and overloading are poorly tolerated by the stiff older heart. Where cardiac output monitoring is unavailable, use clinical endpoints: pulse, blood pressure response to a small fluid bolus, urine output, capillary refill and lactate if available.
- Use balanced crystalloid solutions, and avoid large volumes of hypotonic fluid, which risk hyponatraemia.
- Transfuse according to clinical need; a restrictive threshold around 7–8 g/dL is acceptable for many patients, with a higher threshold commonly used in active cardiac ischaemia.`
        },
        {
          title: `Temperature, positioning and skin`,
          content: `- **Temperature**: measure core temperature, warm the theatre, cover exposed areas, warm intravenous and irrigation fluids, and use forced-air warming where available. Aim for a core temperature of at least 36 °C. Hypothermia increases wound infection, bleeding, cardiac events and delirium.
- **Positioning**: older patients have stiff joints, osteoporosis, kyphosis and fragile skin. Move them gently, support the neck, avoid forcing joints into positions they cannot adopt awake, and protect the eyes.
- **Pressure areas**: pad the heels, sacrum, elbows and occiput; a pressure injury can begin within a few hours on a hard theatre table.
- **Skin**: use low-adhesion dressings and tape, remove adhesives carefully, and avoid shearing when moving the patient.
- **Nerves**: protect the ulnar and common peroneal nerves, which are superficial and vulnerable in thin patients.`
        },
        {
          title: `Surgical technique and approach`,
          content: `- Choose the least invasive operation that achieves the patient's goals. A defunctioning stoma or a Hartmann's procedure may be safer than a primary anastomosis in a frail septic patient; a local resection may be preferable to a radical one in a patient with limited life expectancy.
- Minimally invasive surgery reduces pain, ileus and pulmonary complications, but pneumoperitoneum and steep positioning may be poorly tolerated by patients with severe cardiac or respiratory disease.
- Meticulous haemostasis matters more because older patients tolerate anaemia poorly.
- Wound healing is slower: consider interrupted closure or delayed removal of sutures, and avoid tension.
- Keep operations short where possible; prolonged duration is a risk factor for most complications.
- Enhanced recovery after surgery (ERAS) protocols benefit older patients at least as much as younger ones and should be used rather than abandoned because of age.`
        }
      ]
    },
    {
      title: `Postoperative Delirium`,
      content: `Delirium is an acute, fluctuating disturbance of attention and awareness, with additional disturbance of cognition, that develops over hours to days and is caused by a medical condition, a drug or withdrawal from a drug. It is the commonest postoperative complication in older patients. Reported incidence varies widely with the population and the operation, from around one in ten after elective surgery to as many as half of patients after hip fracture or cardiac surgery. Delirium is not benign: it is associated with longer hospital stay, falls, pressure injury, institutionalisation, long-term cognitive decline and increased mortality. It is also frequently missed, especially the hypoactive form.`,
      subsections: [
        {
          title: `Subtypes and recognition`,
          content: `| Subtype | Features | Pitfall |
|---|---|---|
| Hyperactive | Agitation, restlessness, pulling at lines, hallucinations | Recognised, but often treated with sedatives that worsen it |
| Hypoactive | Withdrawn, drowsy, quiet, slow, not eating | Commonest and most often missed; mistaken for depression or fatigue; worse prognosis |
| Mixed | Fluctuates between the two | Inconsistent findings between shifts |

Delirium is distinguished from dementia by its acute onset, fluctuating course and prominent inattention. A patient may have both, and dementia is the strongest risk factor for delirium. Collateral history from family about baseline function is therefore essential: if the family say "this is not our mother", believe them.`
        },
        {
          title: `Risk factors`,
          content: `Delirium results from the interaction of predisposing vulnerability and precipitating insults. A very vulnerable patient may become delirious after a minor insult, such as a urinary catheter or a dose of promethazine.

| Predisposing factors | Precipitating factors |
|---|---|
| Age, especially over 80 years | Major or emergency surgery, hip fracture |
| Dementia or cognitive impairment | Infection, hypoxia, hypotension |
| Previous delirium | Uncontrolled pain |
| Frailty and functional dependence | Deliriogenic drugs, polypharmacy |
| Visual and hearing impairment | Dehydration, electrolyte disturbance, hypoglycaemia |
| Depression | Urinary retention, constipation, catheters |
| Alcohol misuse | Sleep deprivation, unfamiliar environment, restraints |
| Malnutrition, severe illness | Alcohol or benzodiazepine withdrawal |`
        },
        {
          title: `Screening tools`,
          content: `Screen every older surgical patient at least daily, and whenever their behaviour changes.
- **Confusion Assessment Method (CAM)**: delirium is diagnosed when there is (1) acute onset and fluctuating course and (2) inattention, plus either (3) disorganised thinking or (4) altered level of consciousness. The CAM-ICU is adapted for ventilated patients.
- **4AT**: a rapid tool assessing alertness, the Abbreviated Mental Test 4, attention (months of the year backwards) and acute change or fluctuation. A score of 4 or more suggests possible delirium. It needs no special training and can be used in patients who are too drowsy for formal testing.
- **Simple attention test**: asking the patient to name the months of the year backwards, or the days of the week backwards in a patient with less formal education, is a quick bedside test of inattention.`
        },
        {
          title: `Prevention`,
          content: `Multicomponent non-pharmacological prevention is the most effective strategy. The Hospital Elder Life Program, studied by Inouye and colleagues in a landmark controlled trial, reduced the incidence of delirium in hospitalised older patients. Its components and their surgical equivalents include:
- **Orientation**: clocks, calendars, windows, regular explanation of where they are and what is happening, and the presence of family members.
- **Sensory aids**: spectacles and hearing aids returned as soon as the patient leaves theatre; dentures for eating.
- **Early mobilisation**: out of bed on the first postoperative day whenever possible.
- **Sleep**: minimise night-time observations and noise where safe, and avoid hypnotics.
- **Hydration and nutrition**: encourage oral fluids and food, and help with feeding.
- **Pain control**: regular multimodal analgesia; uncontrolled pain causes delirium as surely as excessive opioids.
- **Avoid tethers**: remove urinary catheters, drains and unnecessary lines early; avoid physical restraints.
- **Medicine review**: avoid anticholinergics, benzodiazepines and pethidine.
- **Bowel and bladder**: prevent constipation and detect urinary retention with a bladder scan or examination.

Proactive geriatric consultation has reduced delirium after hip fracture in randomised studies. In Nigeria, a family member staying at the bedside, which is customary on many wards, is a powerful and free delirium prevention measure that the team should encourage, while instructing the family on orientation and recognising change.`
        },
        {
          title: `Management of established delirium`,
          content: `1. Recognise it and tell the team and family; document that it is new.
2. Look for and treat the cause: check oxygen saturation, blood pressure, glucose, temperature, urine output, bladder volume, bowels, pain, wound, chest and urine for infection, electrolytes including sodium and calcium, and the drug chart. Consider anastomotic leak, myocardial infarction, stroke, pulmonary embolism and alcohol withdrawal.
3. Continue the non-pharmacological measures above, with a calm environment, consistent staff and family presence.
4. Use drugs only when the patient is severely distressed or is a danger to themselves or others and verbal de-escalation has failed. Low-dose haloperidol, for example 0.5 mg orally or intramuscularly, repeated cautiously after an interval if needed, is commonly used for the shortest possible time; check the QT interval where possible, and keep the total daily dose low (commonly a ceiling of about 5 mg in 24 hours in older patients). Antipsychotics have not been shown to shorten delirium or reduce mortality.
5. Avoid haloperidol in Parkinson's disease and dementia with Lewy bodies, where it may cause severe rigidity; seek specialist advice.
6. Reserve benzodiazepines for alcohol or benzodiazepine withdrawal, or for seizures.
7. Follow the patient after discharge, because cognitive recovery may take weeks and some patients never return to baseline.`
        }
      ]
    },
    {
      title: `Other Postoperative Complications in the Elderly`,
      content: `Besides delirium, older patients are particularly prone to a characteristic set of complications. Many are preventable with attention to basic care, and the cumulative effect of several minor complications can be a major loss of function. The table summarises them.

| Complication | Key risk factors | Prevention and management |
|---|---|---|
| Pneumonia and atelectasis | Pain, immobility, aspiration, opioids | Analgesia, breathing exercises, sitting up, early mobilisation, swallow assessment |
| Acute kidney injury | Hypovolaemia, hypotension, NSAIDs, contrast | Fluid balance, avoid nephrotoxins, review drugs, monitor output and creatinine |
| Urinary retention | Prostatic enlargement, anticholinergics, opioids, spinal anaesthesia | Bladder scan, timely catheterisation, early catheter removal, treat constipation |
| Catheter-associated infection | Prolonged catheterisation | Remove catheters as soon as possible |
| Venous thromboembolism | Immobility, cancer, pelvic and hip surgery | Risk assessment, mechanical and pharmacological prophylaxis adjusted for renal function |
| Falls | Delirium, orthostatic hypotension, sedatives, unfamiliar ward | Supervised mobilisation, low beds, call bells, avoid sedatives |
| Pressure injury | Immobility, malnutrition, incontinence | Two-hourly turning, pressure-relieving surfaces, skin checks |
| Functional decline | Bed rest, delirium, poor nutrition | Early mobilisation, physiotherapy, avoid unnecessary bed rest |
| Malnutrition | Poor intake, nil by mouth | Early feeding, supplements, help with meals |
| Constipation and ileus | Opioids, immobility | Laxatives, early mobilisation, opioid sparing |`,
      subsections: [
        {
          title: `Postoperative cognitive dysfunction`,
          content: `Postoperative cognitive dysfunction (POCD), now often grouped within perioperative neurocognitive disorders, refers to a decline in memory, attention or processing speed detected by neuropsychological testing in the weeks to months after surgery. It differs from delirium in being subtle, without fluctuating consciousness, and detectable only by testing against a baseline. It is more common in older patients, after major surgery and in those with pre-existing cognitive impairment. Most patients improve over months, but a minority do not. Its causes are probably multifactorial, including neuroinflammation; no specific anaesthetic technique has been proven to prevent it. Patients and families should be warned that some older people feel mentally slower for a period after major surgery.`
        },
        {
          title: `Analgesia in the older patient`,
          content: `Pain in older people is often under-treated because of fear of side effects, communication difficulty or dementia. Untreated pain causes delirium, immobility, pneumonia and sleep loss.
- Assess pain regularly with a simple numerical or verbal scale, or with an observational tool such as PAINAD in patients with dementia.
- Use multimodal analgesia: regular paracetamol, local anaesthetic wound infiltration, peripheral nerve blocks or neuraxial techniques where appropriate, and opioids titrated for breakthrough pain.
- Paracetamol 1 g orally or intravenously six-hourly is standard, with a reduced dose, often 15 mg/kg, in patients weighing under 50 kg, with hepatic impairment or with malnutrition; guidelines differ on the exact threshold.
- Start opioids at roughly 25–50% lower doses than for younger adults and titrate to effect; prefer short-acting agents initially. Morphine metabolites accumulate in renal impairment, so choose and dose opioids according to creatinine clearance.
- Avoid pethidine. Use NSAIDs only with great caution and for short courses, avoiding them in renal impairment, heart failure and peptic ulcer disease.
- Prescribe a laxative with every regular opioid.`
        },
        {
          title: `Venous thromboembolism prophylaxis`,
          content: `Age is a major risk factor for venous thromboembolism, and many older surgical patients have additional factors such as cancer, immobility and hip or pelvic surgery. Every patient should have a documented risk assessment. Mechanical prophylaxis with graduated compression stockings or intermittent pneumatic compression is used where appropriate, avoiding stockings in peripheral arterial disease and fragile skin. Pharmacological prophylaxis with low-molecular-weight heparin, for example enoxaparin 40 mg subcutaneously once daily, is standard for most moderate and high-risk patients, with dose reduction when creatinine clearance is below 30 mL/min (20 mg once daily in UK labelling, 30 mg once daily in US labelling), or unfractionated heparin 5000 units subcutaneously two or three times daily in severe renal impairment. Check the platelet count and the baseline haemoglobin, and time neuraxial block and catheter removal around heparin doses according to local anaesthetic guidance. Extended prophylaxis for about four weeks is recommended after major abdominal or pelvic cancer surgery and after hip fracture surgery.`
        },
        {
          title: `Failure to rescue`,
          content: `Failure to rescue is death after a complication that could have been treated. It explains much of the variation in mortality between hospitals, and older patients are most vulnerable to it. Signs of deterioration in older patients are frequently subtle: new confusion, reduced oral intake, a rising respiratory rate, reduced urine output or a "just not right" impression from the nurse or family. Fever and tachycardia may be absent, especially with beta-blockers or immunosenescence.

Measures that reduce failure to rescue include regular observations with an early warning score, a clear escalation pathway, daily senior review, a low threshold for imaging when recovery deviates from the expected course, and early return to theatre when a surgical complication such as anastomotic leak is suspected. A patient whose recovery is not going to plan has a complication until proved otherwise.`
        }
      ]
    },
    {
      title: `Emergency Surgery and Hip Fracture`,
      content: `Emergency surgery in older patients carries far higher mortality than elective surgery of the same magnitude. The patient arrives without the chance of optimisation, often with sepsis, dehydration, electrolyte disturbance and anticoagulation, and often after a delayed presentation. The NCEPOD report "An Age Old Problem" in the United Kingdom highlighted deficiencies in the care of older surgical patients, and national audits of emergency laparotomy and hip fracture have since shown that structured, consultant-led pathways improve survival.`,
      subsections: [
        {
          title: `Atypical presentation of the acute abdomen`,
          content: `The older patient with a surgical abdomen often presents atypically:
- Pain may be mild, poorly localised or absent, especially with dementia, diabetes or corticosteroid use.
- Fever and leucocytosis may be absent despite peritonitis.
- Guarding and rigidity may be minimal because of weak abdominal muscles.
- Confusion, falls, vomiting or simply "going off legs" may be the presenting features.
- Conditions more common in the elderly include perforated diverticular disease, colorectal cancer causing obstruction or perforation, sigmoid volvulus, incarcerated hernia, acute mesenteric ischaemia, gallstone ileus, perforated peptic ulcer from NSAIDs, and ruptured abdominal aortic aneurysm.

Pain out of proportion to examination findings, especially with atrial fibrillation, suggests acute mesenteric ischaemia. Have a low threshold for CT imaging, and remember that a normal white cell count and the absence of fever do not exclude a serious surgical cause.`
        },
        {
          title: `Emergency laparotomy pathway`,
          content: `The principles drawn from emergency laparotomy audits and guidance apply in any setting:
1. Assess risk on arrival and document it; frailty adds independent prognostic information.
2. Start antibiotics promptly when sepsis is suspected, ideally within an hour.
3. Arrange imaging and senior review without delay; the decision to operate should be made by a consultant or senior registrar.
4. Hold a goals-of-care discussion before surgery, including the option of palliative non-operative care.
5. Operate within a time frame that matches the urgency; patients with septic shock need source control within hours.
6. Ensure senior surgical and anaesthetic presence in theatre for high-risk patients.
7. Admit high-risk patients to critical care or the highest level of monitoring available.
8. Involve geriatric medicine after surgery where possible, which has been associated with better outcomes in older emergency laparotomy patients.

In Nigerian hospitals with limited intensive care, the decision about postoperative destination should be made before surgery, and the patient and family should know what level of support is realistically available.`
        },
        {
          title: `Hip fracture`,
          content: `Hip fracture is the archetypal geriatric surgical emergency. It occurs mostly in frail older people after a fall from standing height, carries substantial mortality within a year, and leaves many survivors with reduced mobility and independence. Its management is the model for orthogeriatric care.

| Component | Standard of care |
|---|---|
| Analgesia on arrival | Paracetamol, cautious opioid and a fascia iliaca or femoral nerve block |
| Timing | Surgery on the day of or the day after admission (NICE); delay increases mortality and complications |
| Correctable causes of delay | Anaemia, electrolytes, heart failure, anticoagulation; do not delay for non-essential tests |
| Operation | Fixation or arthroplasty that allows full weight bearing immediately |
| Mobilisation | Out of bed on the day after surgery |
| Orthogeriatric care | Joint care with a geriatrician; delirium prevention; nutrition |
| Secondary prevention | Falls assessment and bone protection to prevent the next fracture |

In Nigeria, delays to definitive surgery are common because of cost, implant availability and initial treatment by traditional bone setters. Prolonged traction and bed rest in an older patient cause pressure injury, pneumonia, venous thromboembolism and delirium, so early operative fixation should be the goal wherever possible. When surgery is genuinely impossible, active non-operative management with good analgesia, early sitting and nursing care is better than prolonged bed rest.`
        },
        {
          title: `Choosing the hip fracture operation`,
          content: `The operation depends on the fracture pattern, the patient's prior mobility and cognition, and the implants available. The NICE recommendations can be summarised as follows:

| Fracture pattern | Usual operation | Comment |
|---|---|---|
| Undisplaced intracapsular | Internal fixation (cannulated screws or sliding hip screw) | Consider arthroplasty in the very old or frail |
| Displaced intracapsular | Arthroplasty: hemiarthroplasty or total hip replacement | Blood supply to the femoral head is likely disrupted, so fixation often fails |
| Displaced intracapsular in a fit, active, cognitively intact patient | Total hip replacement | Offered to those who walked independently outdoors with no more than a stick |
| Trochanteric (extracapsular) | Sliding hip screw for stable patterns | Intramedullary nail for reverse oblique or unstable patterns |
| Subtrochanteric | Intramedullary nail | High bending forces make plate fixation less reliable |

Cemented femoral stems are recommended for hemiarthroplasty and total hip replacement in NICE guidance, but bone cement implantation syndrome, with sudden hypotension, hypoxaemia or cardiac arrest at the time of cementing, is a recognised risk in frail patients. The surgeon should warn the anaesthetist before cementing, and the team should be ready to support the circulation.

Secondary prevention matters as much as the operation. Every patient should have a falls assessment and an assessment of bone health, with vitamin D and calcium replacement and a bone-protective drug such as an oral bisphosphonate or zoledronic acid, once renal function and vitamin D status allow. A previous fragility fracture roughly doubles the risk of the next one.`
        },
        {
          title: `Trauma and head injury on anticoagulants`,
          content: `Older trauma patients are under-triaged: a fall from standing height can produce serious injury, and normal vital signs can conceal significant blood loss, particularly in patients on beta-blockers. A systolic blood pressure that would be acceptable in a younger adult may represent shock in a hypertensive older patient.

Older patients taking anticoagulants or antiplatelet agents who sustain a head injury have a high risk of intracranial haemorrhage, which may be delayed. They should have a low threshold for CT of the head even with a minor mechanism and a normal Glasgow Coma Scale score; NICE head injury guidance (2023) advises CT within 8 hours of injury for patients on anticoagulants even when there is no other indication. Rapid reversal of warfarin with intravenous vitamin K and prothrombin complex concentrate, or of direct oral anticoagulants with specific agents where available, is required when bleeding is significant. Rib fractures in older patients cause pneumonia and death out of proportion to their apparent severity; good analgesia, including regional techniques, and physiotherapy are essential.`
        }
      ]
    },
    {
      title: `Cancer Surgery in Older Patients`,
      content: `Cancer is predominantly a disease of older age, and many of the operations performed on older Nigerians are for cancer: breast, colorectal, gastric, prostate, skin and head and neck. Older patients are under-represented in clinical trials, so evidence about the benefits and harms of treatment in this group is weaker than for younger adults. The aim of geriatric oncology is to avoid both overtreatment of frail patients and undertreatment of fit ones.`,
      subsections: [
        {
          title: `Geriatric assessment in oncology`,
          content: `The International Society of Geriatric Oncology (SIOG) and other bodies recommend geriatric screening for older people with cancer, followed by full geriatric assessment for those who screen positive. The G8 screening tool, which scores food intake, weight loss, mobility, neuropsychological problems, BMI, number of medicines, self-rated health and age, is widely used; a score of 14 or less suggests the need for full assessment. Geriatric assessment identifies problems that are not otherwise recognised, predicts treatment toxicity and helps tailor treatment.

Key questions for every older patient with cancer:
- Is the patient likely to die with the cancer or of it? Life expectancy depends on comorbidity and frailty as well as age.
- What is the patient's main goal: cure, prolongation of life, symptom control, or avoiding a particular outcome such as a stoma?
- Can a less radical treatment achieve most of the benefit with fewer harms?`
        },
        {
          title: `Tailoring treatment`,
          content: `| Cancer | Options that may suit a frail older patient |
|---|---|
| Breast cancer, hormone receptor positive | Primary endocrine therapy in selected very frail patients; wide local excision under local anaesthesia; omission of axillary surgery in selected cases |
| Colorectal cancer | Stenting for obstruction as a bridge or palliation; local excision for early rectal cancer; defunctioning stoma rather than resection |
| Gastric outlet obstruction from cancer | Gastrojejunostomy or stenting rather than radical gastrectomy |
| Prostate cancer | Active surveillance or androgen deprivation (for example bilateral orchidectomy, which is affordable and effective) rather than radical treatment |
| Skin cancer | Excision under local anaesthesia; radiotherapy where available |

These options should be discussed openly. A fit 80-year-old with a curable colon cancer may benefit from a standard resection just as a younger patient does; frailty, not age, should drive the decision to modify treatment.`
        }
      ]
    },
    {
      title: `Discharge, Rehabilitation and Palliative Care`,
      content: `For an older patient, the operation is only the beginning of recovery. Discharge planning starts at the preoperative assessment, when the team learns who lives with the patient, what the home is like and who will help. Functional recovery may take weeks to months, and a patient discharged too early, or into a home that cannot support them, is at high risk of readmission, falls and further decline.`,
      subsections: [
        {
          title: `Planning a safe discharge`,
          content: `A safe discharge for an older patient includes:
- A functional assessment: can the patient walk, transfer, use the toilet, eat and take their medicines?
- A medicine reconciliation with a clear list of what to take, what was stopped and what was changed, written in language the family understands.
- Instructions to the family about wound care, warning signs of complications and of delirium, and how to seek help.
- Arrangements for physiotherapy, wound care, stoma care and follow-up.
- Communication with the primary care doctor or referring hospital.
- Planning for equipment such as walking frames, commodes or pressure-relieving mattresses where available.

In Nigeria, the family is usually the care system. Teaching a family member how to help the patient mobilise, prevent pressure sores, manage a stoma or catheter and recognise deterioration is a key part of the discharge process, and the family's capacity to provide care, including financial capacity, must be assessed honestly.`
        },
        {
          title: `Palliative care and surgery`,
          content: `Palliative care is not the opposite of surgery. Many surgical procedures, such as a defunctioning stoma for malignant obstruction, a gastrojejunostomy, drainage of a malignant effusion, toilet mastectomy for a fungating breast cancer, or debridement of a malodorous tumour, are palliative interventions that greatly improve quality of life. Equally, some older patients choose not to have an operation that is offered, and that choice deserves full support with symptom control.

Early involvement of a palliative care team, where one exists, improves symptom control and supports families. Where it does not, the surgical team must provide basic palliative care: adequate analgesia including oral morphine, relief of nausea, constipation and breathlessness, mouth care, and honest communication. UNTH and a growing number of Nigerian teaching hospitals have palliative care services, but access to oral morphine and trained staff remains uneven across the country.`
        },
        {
          title: `Prognosis and outcome measures`,
          content: `Prognosis after surgery in older patients depends on frailty, cognition, function, nutrition, comorbidity, the urgency and magnitude of surgery and the occurrence of complications. Patients with severe frailty undergoing emergency major surgery have a substantial risk of death or permanent dependence, while fit older patients undergoing elective surgery often do almost as well as younger adults.

Outcome measures that matter to older patients include:
- Survival, but also survival with independence.
- Return to the previous place of residence and previous level of function.
- Days alive and at home in the months after surgery.
- Cognitive recovery.
- Symptom relief and quality of life.

Surgeons should include these outcomes when counselling patients and should audit them, not only 30-day mortality, when evaluating their own geriatric surgical practice.`
        }
      ]
    },
    {
      title: `Geriatric Surgery in Resource-Limited Settings`,
      content: `Most of the evidence in geriatric surgery comes from high-income countries with geriatricians, critical care beds, rehabilitation units and nursing homes. Nigerian surgeons must adapt the principles to settings where these are scarce. Many of the most effective interventions are, fortunately, cheap: they depend on attention and organisation rather than equipment.`,
      subsections: [
        {
          title: `Low-cost, high-value interventions`,
          content: `| Intervention | Resource needed |
|---|---|
| Frailty screening with the Clinical Frailty Scale | Training only |
| Gait speed or Timed Up and Go | A chair, a tape measure and a watch |
| Mini-Cog or AMTS with family history | Paper and a pen |
| Medicine review to stop promethazine, diazepam and pethidine | A pharmacist or a careful doctor |
| Nutritional screening and food-based supplementation | Weighing scale, dietitian advice, local foods |
| Spectacles, hearing aids and dentures returned after surgery | A ward checklist |
| Family member at the bedside for orientation | Encouragement and instruction |
| Early mobilisation and catheter removal | Nursing and physiotherapy time |
| Turning schedules and pressure area care | Nursing time, simple padding |
| Goals-of-care discussion before high-risk surgery | Time and communication skills |`
        },
        {
          title: `Building a geriatric surgical service`,
          content: `Practical steps for a Nigerian surgical department:
1. Include frailty, cognition, function and nutrition in the standard clerking proforma for every patient aged 65 years or over.
2. Develop shared care with internal medicine or geriatric medicine, especially for hip fracture and emergency laparotomy patients.
3. Agree a ward delirium protocol covering screening, prevention and the avoidance of deliriogenic drugs.
4. Train nurses and families to recognise subtle deterioration and new confusion.
5. Use enhanced recovery principles routinely, including shorter fasting and early feeding.
6. Plan postoperative destination and limits of treatment before high-risk surgery.
7. Audit outcomes that matter, including delirium, pressure injuries, falls, length of stay, return home and mortality.
8. Advocate for health insurance coverage and affordable implants so that older patients with hip fractures and cancers are not delayed for financial reasons.

The American College of Surgeons Geriatric Surgery Verification programme sets out standards for high-income hospitals, and while its full requirements are beyond most Nigerian centres, its themes of patient goals, medicine management, delirium prevention and functional outcomes are universal.`
        }
      ]
    }
  ],

  keyPoints: [
    `Chronological age alone is a weak predictor of surgical outcome; frailty, cognition, function, nutrition, comorbidity and the urgency of surgery matter more.`,
    `Ageing is a loss of physiological reserve (homeostenosis); deficits become apparent under the stress of surgery, haemorrhage and sepsis rather than at rest.`,
    `The older heart is stiff and preload dependent with a blunted heart rate response, so both hypovolaemia and fluid overload are poorly tolerated and a normal pulse does not exclude bleeding.`,
    `Serum creatinine overestimates renal function in older people with low muscle mass; calculate creatinine clearance for drug dosing.`,
    `Frailty, measured simply with the Clinical Frailty Scale, gait speed or the Timed Up and Go test, independently predicts complications, prolonged stay, dependence and death.`,
    `Every older surgical patient needs assessment of cognition, capacity, function, falls, nutrition, medicines, sensory deficits, social support and goals of care.`,
    `Polypharmacy is a major preventable cause of delirium and adverse events; use the Beers and STOPP/START criteria and avoid anticholinergics, benzodiazepines and pethidine.`,
    `Postoperative delirium is common, frequently hypoactive and missed, and associated with mortality and long-term cognitive decline; screen daily with the 4AT or CAM.`,
    `Delirium prevention is multicomponent and non-pharmacological: orientation, sensory aids, mobilisation, sleep, hydration, nutrition, pain control and removal of catheters.`,
    `Older patients have higher complication rates but an even greater excess of death after complications; preventing failure to rescue is as important as preventing complications.`,
    `Emergency surgery in older patients carries high mortality; structured, consultant-led pathways with early antibiotics, prompt surgery and critical care improve outcomes.`,
    `Hip fracture surgery should be done on the day of or the day after admission, with a nerve block on arrival, immediate full weight bearing and orthogeriatric care.`,
    `Shared decision-making should describe what life will look like after each option, including no operation, and should consider time-limited trials and treatment limits.`,
  ],

  examTips: [
    `When asked about the physiology of ageing, organise your answer system by system and, for each change, state the perioperative consequence; examiners reward linking physiology to practice.`,
    `Know the five components of Fried's frailty phenotype and the levels of the Clinical Frailty Scale; be ready to explain why frailty is not the same as age, comorbidity or disability.`,
    `Be able to state the CAM diagnostic algorithm exactly: acute onset and fluctuating course, plus inattention, plus either disorganised thinking or altered consciousness.`,
    `In a viva on an elderly patient listed for surgery, structure your answer: urgency, global assessment including frailty and cognition, organ-specific risk, medicines, nutrition, goals of care, then the intraoperative and postoperative plan.`,
    `Quote the Cockcroft–Gault equation and explain why serum creatinine misleads in the elderly; this is a frequent short-answer question.`,
    `For hip fracture, know the standards: analgesia with a nerve block, surgery within the day of or day after admission, operations that allow full weight bearing, early mobilisation and secondary prevention.`,
    `Mention the Nigerian context in essays: late presentation, out-of-pocket costs, limited critical care, family caregiving, traditional bone setters and over-the-counter medicines.`,
  ],

  clinicalPearls: [
    `If the family say "this is not how our father normally is", treat it as delirium until proved otherwise and look for the cause.`,
    `A quiet, sleepy older patient who has stopped eating on the second postoperative day may have hypoactive delirium, a chest infection or an anastomotic leak, not simply "tiredness".`,
    `Return spectacles, hearing aids and dentures in the recovery room; it costs nothing and is one of the simplest delirium prevention measures.`,
    `Promethazine given as an antiemetic or sedative to an older patient is a common, entirely preventable cause of postoperative confusion and urinary retention.`,
    `In an older man who becomes agitated after surgery, examine for a palpable bladder before reaching for a sedative.`,
    `A heart rate of 80 beats per minute in a patient taking a beta-blocker can conceal significant haemorrhage; look at the trend in blood pressure, urine output and lactate.`,
    `Abdominal pain out of proportion to examination in an older patient with atrial fibrillation is acute mesenteric ischaemia until proved otherwise.`,
    `Ask the frail patient what matters most to them before discussing the operation; the answer often changes which operation, if any, is the right one.`,
  ],

  commonMistakes: [
    `Refusing or recommending an operation on the basis of age alone, without assessing frailty, function, cognition and the patient's goals.`,
    `Accepting a normal serum creatinine as normal renal function in a frail older patient and prescribing full doses of renally excreted drugs.`,
    `Treating agitation with benzodiazepines or promethazine without looking for its cause, thereby worsening the delirium.`,
    `Failing to document baseline cognition, so that postoperative delirium is mistaken for pre-existing dementia and its cause is never sought.`,
    `Leaving a urinary catheter in place for days for convenience, causing infection, immobility and delirium.`,
    `Delaying hip fracture surgery for non-essential investigations while the patient develops pressure injuries and pneumonia on traction.`,
    `Under-treating pain in an older or cognitively impaired patient for fear of opioid side effects, which itself causes delirium and immobility.`,
    `Discussing the risks of an operation only in terms of death, without describing the likelihood of dependence, a stoma or prolonged care.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Chow WB, Rosenthal RA, Merkow RP, Ko CY, Esnaola NF. Optimal preoperative assessment of the geriatric surgical patient: a best practices guideline from the American College of Surgeons National Surgical Quality Improvement Program and the American Geriatrics Society. J Am Coll Surg. 2012;215(4):453–466.`,
    `Mohanty S, Rosenthal RA, Russell MM, Neuman MD, Ko CY, Esnaola NF. Optimal perioperative management of the geriatric patient: a best practices guideline from the American College of Surgeons NSQIP and the American Geriatrics Society. J Am Coll Surg. 2016;222(5):930–947.`,
    `Fried LP, Tangen CM, Walston J, et al. Frailty in older adults: evidence for a phenotype. J Gerontol A Biol Sci Med Sci. 2001;56(3):M146–M156.`,
    `Rockwood K, Song X, MacKnight C, et al. A global clinical measure of fitness and frailty in elderly people. CMAJ. 2005;173(5):489–495.`,
    `Makary MA, Segev DL, Pronovost PJ, et al. Frailty as a predictor of surgical outcomes in older patients. J Am Coll Surg. 2010;210(6):901–908.`,
    `Inouye SK, Bogardus ST, Charpentier PA, et al. A multicomponent intervention to prevent delirium in hospitalized older patients. N Engl J Med. 1999;340(9):669–676.`,
    `2023 American Geriatrics Society Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052–2081.`,
    `O'Mahony D, Cherubini A, Guiteras AR, et al. STOPP/START criteria for potentially inappropriate prescribing in older people: version 3. Eur Geriatr Med. 2023;14(4):625–632.`,
    `Weimann A, Braga M, Carli F, et al. ESPEN guideline: clinical nutrition in surgery. Clin Nutr. 2017;36(3):623–650.`,
    `Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J. 2022;43(39):3826–3924.`,
    `National Institute for Health and Care Excellence. Hip fracture: management (CG124). London: NICE; 2011, updated 2023.`,
    `National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management in hospital and long-term care (CG103). London: NICE; 2010, updated 2023.`,
    `Cruz-Jentoft AJ, Bahat G, Bauer J, et al. Sarcopenia: revised European consensus on definition and diagnosis. Age Ageing. 2019;48(1):16–31.`,
    `National Confidential Enquiry into Patient Outcome and Death. An Age Old Problem: a review of the care received by elderly patients undergoing surgery. London: NCEPOD; 2010.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 79-year-old retired headmaster is referred for elective repair of a symptomatic inguinal hernia. He farms daily, walks 3 km to church, takes amlodipine for hypertension and has normal blood tests. The referring doctor suggests the hernia be "left alone because of his age". What is the most appropriate response?`,
      options: [
        `Agree, because age over 75 years is a contraindication to elective surgery`,
        `Offer a truss and review in a year`,
        `Assess frailty, cognition and comorbidity and offer elective repair if he is fit and wishes it`,
        `Refer for coronary angiography before any decision`,
        `Offer surgery only if the hernia becomes irreducible`,
      ],
      correctAnswer: 2,
      explanation: `Chronological age alone is a weak predictor of outcome; frailty, function, cognition and comorbidity matter more. This man is clearly robust, so refusing surgery on the basis of age is ageism and exposes him to the far higher risk of emergency surgery for incarceration. A truss does not treat the hernia and waiting for irreducibility converts a low-risk elective operation into a high-risk emergency. Coronary angiography is not indicated in an asymptomatic man with good functional capacity undergoing low-risk surgery.`,
    },
    {
      id: 'q2',
      question: `An 84-year-old woman is admitted for elective right hemicolectomy. She weighs 48 kg and her serum creatinine is 88 µmol/L, within the laboratory reference range. Which statement best describes her renal function?`,
      options: [
        `Her creatinine clearance is probably substantially reduced, and drug doses should be based on a calculated clearance`,
        `Her renal function is normal because her creatinine is within the reference range`,
        `Her GFR is likely to be increased because of low muscle mass`,
        `Her creatinine clearance can be assumed to be at least 90 mL/min`,
        `Her renal function can only be assessed by isotope GFR measurement`,
      ],
      correctAnswer: 0,
      explanation: `GFR falls with age, and low muscle mass in a small older woman lowers creatinine production, so a normal creatinine conceals reduced clearance. By Cockcroft–Gault, (140 − 84) × 48 ÷ (0.814 × 88), multiplied by 0.85, gives roughly 32 mL/min, which is well below normal. Drug dosing should use calculated clearance. Assuming normal function because creatinine is in range is the classic error. Isotope GFR is accurate but unnecessary; a calculated estimate is adequate for most clinical decisions.`,
    },
    {
      id: 'q3',
      question: `A 76-year-old man taking bisoprolol for ischaemic heart disease is brought in after a fall onto a fence post with a splenic injury. His pulse is 78 per minute and blood pressure is 118/70 mmHg; his usual blood pressure is about 160/90 mmHg. What is the most accurate interpretation?`,
      options: [
        `He is haemodynamically normal and can be observed on the ward`,
        `His normal heart rate excludes significant haemorrhage`,
        `The blood pressure fall is due to anxiety`,
        `He needs a beta-blocker dose increase for rate control`,
        `He may be in significant haemorrhagic shock masked by beta-blockade and his hypertensive baseline`,
      ],
      correctAnswer: 4,
      explanation: `The ageing heart has a blunted beta-adrenergic response, and beta-blockers further prevent tachycardia, so heart rate is an unreliable sign of blood loss in older patients. A systolic pressure of 118 mmHg represents a fall of over 40 mmHg from his usual baseline, consistent with significant hypovolaemia. He needs urgent resuscitation and assessment for intervention, not ward observation. Anxiety does not explain the fall, and increasing a beta-blocker in a bleeding patient would be dangerous.`,
    },
    {
      id: 'q4',
      question: `An 81-year-old woman attends the surgical clinic before elective cholecystectomy. She lives with her daughter, needs help with shopping, cooking and managing her money, but can wash and dress herself. Which Clinical Frailty Scale level best fits her?`,
      options: [
        `Level 3, managing well`,
        `Level 5, living with mild frailty`,
        `Level 7, living with severe frailty`,
        `Level 4, living with very mild frailty`,
        `Level 8, living with very severe frailty`,
      ],
      correctAnswer: 1,
      explanation: `On the Clinical Frailty Scale, level 5 describes people who need help with higher-order instrumental activities such as finances, transport, heavy housework and shopping, while remaining independent in personal care. Level 4 patients are not dependent on others but are slowed or limited by symptoms. Level 7 means complete dependence for personal care. Level 3 describes well-controlled disease without functional limitation. A score of 5 or more identifies frailty and should prompt comprehensive geriatric assessment and frank discussion of risk.`,
    },
    {
      id: 'q5',
      question: `On the second day after an open sigmoid colectomy, an 80-year-old man is noted by nurses to be "very calm": he is drowsy, says little, has eaten nothing and cannot name the months of the year backwards. His family say he was sharp before surgery. What is the most likely diagnosis?`,
      options: [
        `Normal postoperative fatigue`,
        `Previously unrecognised dementia`,
        `Postoperative depression`,
        `Hypoactive delirium`,
        `Postoperative cognitive dysfunction`,
      ],
      correctAnswer: 3,
      explanation: `An acute change from baseline with inattention (unable to recite months backwards) and reduced alertness is delirium; the quiet, withdrawn form is hypoactive delirium, which is the commonest and most frequently missed subtype and carries a worse prognosis. Dementia is chronic, not acute, and the family describe normal baseline cognition. Depression does not cause inattention of acute onset. Postoperative cognitive dysfunction is subtle, without altered consciousness, and is detected by neuropsychological testing. He needs an urgent search for a cause, including anastomotic leak.`,
    },
    {
      id: 'q6',
      question: `A 77-year-old man becomes agitated and pulls at his drip on the night after transurethral resection of the prostate. The junior doctor is asked to prescribe something to settle him. Which is the most appropriate first action?`,
      options: [
        `Assess for a precipitating cause, including a blocked catheter, hypoxia, hyponatraemia and pain`,
        `Give diazepam 10 mg intravenously`,
        `Give promethazine 25 mg intramuscularly`,
        `Apply physical restraints to protect the drip`,
        `Give pethidine for presumed pain`,
      ],
      correctAnswer: 0,
      explanation: `New agitation in an older surgical patient is delirium until proved otherwise, and the first step is to find and treat its cause. After TURP, clot retention with a blocked catheter and dilutional hyponatraemia from irrigation fluid absorption are important causes, along with hypoxia and pain. Benzodiazepines and anticholinergic promethazine worsen delirium, and pethidine has a neurotoxic metabolite. Physical restraints increase agitation and injury. Drugs, if needed, come only after assessment and de-escalation.`,
    },
    {
      id: 'q7',
      question: `A 74-year-old woman with known Parkinson's disease is severely agitated and at risk of injuring herself on the third day after hip hemiarthroplasty. A reversible cause has been treated, and reorientation and family presence have failed. Which drug should be avoided?`,
      options: [
        `Paracetamol`,
        `Her usual levodopa preparation`,
        `Haloperidol`,
        `A laxative`,
        `Low-molecular-weight heparin`,
      ],
      correctAnswer: 2,
      explanation: `Haloperidol and other typical antipsychotics block dopamine receptors and can cause severe rigidity and worsening of Parkinson's disease and of dementia with Lewy bodies; specialist advice should be sought. Her levodopa must never be omitted, because missed doses themselves cause rigidity, swallowing problems and delirium. Paracetamol, laxatives and thromboprophylaxis are all appropriate parts of routine post-hip fracture care and do not worsen her condition.`,
    },
    {
      id: 'q8',
      question: `Which set of features fulfils the Confusion Assessment Method criteria for delirium?`,
      options: [
        `Chronic memory loss and disorientation in time`,
        `Hallucinations and agitation without inattention`,
        `Low mood, poor sleep and loss of appetite`,
        `Disorganised thinking and drowsiness of gradual onset over a year`,
        `Acute onset with fluctuating course, inattention and disorganised thinking`,
      ],
      correctAnswer: 4,
      explanation: `The CAM requires features 1 and 2, acute onset with fluctuating course and inattention, together with either feature 3, disorganised thinking, or feature 4, altered level of consciousness. Chronic memory loss suggests dementia. Hallucinations and agitation without inattention do not satisfy the algorithm, because inattention is mandatory. Low mood and poor sleep suggest depression. A gradual onset over a year is inconsistent with delirium, which develops over hours to days.`,
    },
    {
      id: 'q9',
      question: `A 70-year-old man is admitted for elective anterior resection. He takes amlodipine, metformin, aspirin 75 mg for a previous transient ischaemic attack, oxybutynin, amitriptyline for sleep and diazepam at night. Which pair of medicines is most important to stop or replace to reduce his risk of postoperative delirium?`,
      options: [
        `Amlodipine and aspirin`,
        `Amitriptyline and oxybutynin, both strongly anticholinergic`,
        `Metformin and amlodipine`,
        `Aspirin and metformin`,
        `Amlodipine and oxybutynin`,
      ],
      correctAnswer: 1,
      explanation: `Strongly anticholinergic drugs such as amitriptyline and oxybutynin are listed in the Beers criteria as potentially inappropriate in older people and are well-recognised causes of delirium, urinary retention and constipation. Diazepam also needs careful tapering, not abrupt withdrawal. Aspirin for secondary prevention after a TIA is usually continued. Metformin is withheld only on the day of surgery for metabolic reasons, not because of delirium. Amlodipine has no meaningful deliriogenic effect.`,
    },
    {
      id: 'q10',
      question: `A 78-year-old man with type 2 diabetes is listed for elective laparoscopic cholecystectomy. He takes empagliflozin, metformin and lisinopril. According to US FDA and American Diabetes Association guidance, when should empagliflozin be stopped?`,
      options: [
        `On the morning of surgery only`,
        `It should be continued throughout`,
        `Seven days before surgery`,
        `At least three days before surgery`,
        `Only if his HbA1c is above 69 mmol/mol`,
      ],
      correctAnswer: 3,
      explanation: `SGLT2 inhibitors such as empagliflozin, dapagliflozin and canagliflozin should be stopped at least three days before surgery, and ertugliflozin four days before, because of the risk of euglycaemic diabetic ketoacidosis during fasting and surgical stress. UK guidance is shorter (the day before and the day of surgery), but stopping only on the morning of surgery is too late under either. Continuing it is unsafe. Seven days is unnecessarily long. The decision depends on the drug's risks, not on his glycaemic control.`,
    },
    {
      id: 'q11',
      question: `An 83-year-old woman with an obstructing sigmoid cancer has lost 14% of her body weight over five months and has a BMI of 17 kg/m². She is not obstructed completely and is tolerating a liquid diet. What is the best nutritional strategy before resection?`,
      options: [
        `Proceed to surgery immediately without nutritional support`,
        `Give 7–14 days of nutritional support before surgery, preferably via the gut`,
        `Start total parenteral nutrition for six weeks`,
        `Rely on her serum albumin to decide whether she is malnourished`,
        `Keep her nil by mouth until surgery to rest the bowel`,
      ],
      correctAnswer: 1,
      explanation: `Weight loss above 10–15% in six months and BMI below 18.5 kg/m² indicate severe nutritional risk. ESPEN recommends 7–14 days of nutritional support before major surgery in such patients, even with some delay, using the enteral route whenever the gut works. Parenteral nutrition is reserved for those who cannot be fed enterally, and six weeks is excessive. Albumin reflects inflammation and illness severity as much as nutrition. Unnecessary fasting worsens malnutrition.`,
    },
    {
      id: 'q12',
      question: `An 86-year-old woman with moderate dementia sustains an intracapsular fracture of the femoral neck. She is admitted on a Monday. Her haemoglobin is 11.2 g/dL and potassium 3.4 mmol/L, and she is in pain. What is the best plan?`,
      options: [
        `Skin traction for six weeks, as she is too old for surgery`,
        `Delay surgery until an echocardiogram and full cognitive assessment are completed`,
        `Treat with bed rest and opioid analgesia, then mobilise when pain-free`,
        `Transfuse to a haemoglobin of 14 g/dL before any surgery`,
        `Fascia iliaca block on arrival, correct potassium and operate on Monday or Tuesday`,
      ],
      correctAnswer: 4,
      explanation: `Standard hip fracture care is early analgesia including a fascia iliaca or femoral nerve block, correction of easily reversible abnormalities, and surgery on the day of or the day after admission, which reduces mortality, pressure injury and pneumonia. Traction and prolonged bed rest cause serious complications in frail older patients. Mild anaemia and hypokalaemia are quickly corrected and should not delay surgery. Echocardiography is needed only for specific indications such as a suspicious murmur, and transfusion to 14 g/dL is unnecessary.`,
    },
    {
      id: 'q13',
      question: `A 79-year-old man with atrial fibrillation not on anticoagulation presents with severe central abdominal pain for six hours. He is writhing, but his abdomen is soft with mild tenderness, and his lactate is 4.8 mmol/L. What is the most likely diagnosis?`,
      options: [
        `Acute mesenteric ischaemia`,
        `Biliary colic`,
        `Constipation`,
        `Acute gastroenteritis`,
        `Renal colic`,
      ],
      correctAnswer: 0,
      explanation: `Pain out of proportion to abdominal findings in an older patient with atrial fibrillation is the classic presentation of embolic acute mesenteric ischaemia, and a raised lactate supports it, although a normal lactate does not exclude it. Urgent CT angiography and surgical review are needed. Renal and biliary colic can cause severe pain but rarely a high lactate. Constipation and gastroenteritis are diagnoses of exclusion in this setting and would be dangerous assumptions.`,
    },
    {
      id: 'q14',
      question: `An 81-year-old woman taking warfarin for atrial fibrillation slips at home and strikes her head. She has a small scalp laceration, a Glasgow Coma Scale score of 15 and no neurological deficit. What is the most appropriate management?`,
      options: [
        `Suture the laceration and discharge with a head injury leaflet`,
        `Observe overnight without imaging`,
        `Check INR and arrange urgent CT of the head`,
        `Stop warfarin for one week and discharge`,
        `Give intravenous vitamin K routinely and discharge`,
      ],
      correctAnswer: 2,
      explanation: `Older patients taking anticoagulants have a high risk of intracranial haemorrhage after even minor head injury, which may be clinically silent initially. NICE recommends CT of the head within 8 hours in anticoagulated patients, together with an INR. Discharging or observing without imaging risks missing a haematoma. Stopping warfarin or giving vitamin K without evidence of bleeding exposes her to stroke risk; reversal with vitamin K and prothrombin complex concentrate is indicated if haemorrhage is found.`,
    },
    {
      id: 'q15',
      question: `A 72-year-old man is listed for elective total hip replacement. He takes bisoprolol and atorvastatin for stable angina, and lisinopril and bendroflumethiazide for hypertension. Which perioperative plan is most appropriate?`,
      options: [
        `Stop all cardiac medicines a week before surgery`,
        `Stop bisoprolol and atorvastatin the day before surgery`,
        `Double the bisoprolol dose on the morning of surgery`,
        `Continue bisoprolol and atorvastatin; consider withholding lisinopril and bendroflumethiazide on the morning of surgery`,
        `Continue every medicine including the diuretic on the morning of surgery`,
      ],
      correctAnswer: 3,
      explanation: `Established beta-blockers and statins should be continued perioperatively, because abrupt withdrawal of beta-blockers can precipitate ischaemia and rebound tachycardia. ACE inhibitors and diuretics are commonly withheld on the morning of surgery to reduce hypotension and electrolyte disturbance, although guidelines differ. Starting or escalating a high dose of beta-blocker on the day of surgery increased stroke and mortality in POISE. Stopping all cardiac medication a week before is unsafe.`,
    },
    {
      id: 'q16',
      question: `An 88-year-old man with severe frailty (Clinical Frailty Scale 7) and advanced dementia presents with perforated diverticulitis and faecal peritonitis. His family are present. What should happen before any decision about laparotomy?`,
      options: [
        `Proceed to laparotomy immediately without discussion because it is an emergency`,
        `Defer all decisions until he regains capacity`,
        `Ask the junior house officer to obtain consent from the eldest son`,
        `Decide against surgery on the basis of age alone`,
        `A senior-led discussion with the family about his likely outcomes, wishes and the option of palliative care`,
      ],
      correctAnswer: 4,
      explanation: `In a severely frail patient with dementia, emergency laparotomy carries a high risk of death and of survival with greater dependence. A senior-led best-interests discussion with the family, informed by his known values, should cover operative and palliative options and treatment limits. Operating without discussion ignores his goals. Waiting for capacity that will not return delays urgent care. Consent cannot be delegated to a relative in this way, and age alone should not decide the outcome.`,
    },
    {
      id: 'q17',
      question: `A 75-year-old woman with hormone receptor positive breast cancer is to undergo wide local excision. Which preoperative test is most useful in identifying her overall risk of postoperative complications beyond conventional organ-based scores?`,
      options: [
        `A frailty assessment such as the Clinical Frailty Scale or Timed Up and Go`,
        `Serum CA 15-3`,
        `Routine chest radiograph`,
        `Bone scan`,
        `Coagulation screen`,
      ],
      correctAnswer: 0,
      explanation: `Frailty assessment adds independent prognostic information about complications, length of stay and dependence that is not captured by ASA or organ-based scores, and it is inexpensive. Tumour markers such as CA 15-3 have no role in surgical risk assessment. A routine chest radiograph, bone scan or coagulation screen should be ordered only for specific clinical indications; none measures overall vulnerability to surgical stress.`,
    },
    {
      id: 'q18',
      question: `A 68-year-old man had spinal anaesthesia for an inguinal hernia repair. Six hours later he is restless and complains of lower abdominal discomfort. He has not passed urine since surgery. He has benign prostatic enlargement. What is the most appropriate next step?`,
      options: [
        `Give a further dose of opioid`,
        `Give intramuscular promethazine to settle him`,
        `Start intravenous furosemide`,
        `Assess the bladder by examination or bladder scan and catheterise if retained`,
        `Encourage more oral fluids and review in the morning`,
      ],
      correctAnswer: 3,
      explanation: `Postoperative urinary retention is common in older men after spinal anaesthesia, especially with prostatic enlargement, and it causes restlessness and delirium. The bladder should be examined or scanned and catheterised if retained. Opioids and anticholinergic promethazine worsen retention. Furosemide is inappropriate because the problem is outflow, not production. More fluids would only increase bladder distension, and delaying review risks bladder injury and worsening agitation.`,
    },
    {
      id: 'q19',
      question: `A 77-year-old woman with a creatinine clearance of 25 mL/min requires thromboprophylaxis after laparotomy for colon cancer. Which approach is most appropriate?`,
      options: [
        `Enoxaparin 40 mg subcutaneously twice daily`,
        `A renally adjusted regimen, such as enoxaparin 20–30 mg once daily or unfractionated heparin, plus mechanical measures`,
        `No thromboprophylaxis because of renal impairment`,
        `Aspirin 75 mg alone`,
        `Full-dose therapeutic anticoagulation`,
      ],
      correctAnswer: 1,
      explanation: `She is at high risk of venous thromboembolism because of age, cancer and major abdominal surgery, so prophylaxis is essential. Low-molecular-weight heparin accumulates when creatinine clearance is below 30 mL/min, so the dose is reduced (enoxaparin 20 mg once daily in UK labelling, 30 mg in US labelling), or unfractionated heparin is used, with mechanical prophylaxis where appropriate. Withholding prophylaxis leaves her unprotected. Aspirin alone is not standard after cancer surgery, and twice-daily or therapeutic doses risk bleeding.`,
    },
    {
      id: 'q20',
      question: `Which intervention has the strongest evidence for preventing postoperative delirium in older patients?`,
      options: [
        `Routine prophylactic haloperidol`,
        `Routine night sedation with a benzodiazepine`,
        `A multicomponent non-pharmacological programme including orientation, sensory aids, mobilisation, sleep and hydration`,
        `Prolonged bed rest to reduce exertion`,
        `Keeping a urinary catheter in place to avoid toileting`,
      ],
      correctAnswer: 2,
      explanation: `Multicomponent non-pharmacological interventions, exemplified by the Hospital Elder Life Program, reduce the incidence of delirium in older hospitalised patients and are the cornerstone of prevention. Routine prophylactic antipsychotics have not consistently reduced delirium or improved outcomes. Benzodiazepines precipitate delirium. Bed rest and indwelling catheters are recognised precipitants of delirium, functional decline and infection.`,
    },
    {
      id: 'q21',
      question: `A 73-year-old woman is listed for elective gastrectomy for cancer in six weeks' time. She is deconditioned, mildly anaemic from iron deficiency and has a Clinical Frailty Scale score of 5. Which is the most appropriate use of the waiting time?`,
      options: [
        `A multimodal prehabilitation programme with exercise, nutrition and iron replacement`,
        `Strict bed rest to conserve energy`,
        `No intervention, as the operation is already scheduled`,
        `Bring surgery forward to the next available list regardless of preparation`,
        `Admit her for six weeks of preoperative observation`,
      ],
      correctAnswer: 0,
      explanation: `Prehabilitation uses the preoperative period to improve physical, nutritional and psychological reserve, with the greatest benefit in frail or deconditioned patients. Exercise, protein-rich nutrition and correction of iron deficiency anaemia, with intravenous iron if time is short, are practical components. Bed rest worsens deconditioning. Wasting the interval or bringing surgery forward forgoes the chance to optimise her. Admission for observation is costly and does not improve fitness.`,
    },
    {
      id: 'q22',
      question: `An 80-year-old woman with mild dementia is offered surgery for a symptomatic gallbladder. She can understand the explanation, remember it during the conversation, discuss the pros and cons, and states that she would like the operation. Her son insists that she lacks capacity because she has dementia. What is the correct position?`,
      options: [
        `She lacks capacity because dementia removes capacity`,
        `Her son must sign the consent form as next of kin`,
        `She has capacity for this decision and can give her own consent`,
        `The decision must be referred to the courts`,
        `Surgery should be deferred until a psychiatrist assesses her`,
      ],
      correctAnswer: 2,
      explanation: `Capacity is decision-specific and presumed unless shown otherwise. A patient with dementia may still have capacity if she can understand, retain, weigh and communicate the decision, as this patient can. She can therefore consent herself, though involving her family with her permission is good practice. A diagnosis of dementia does not remove capacity automatically, relatives cannot consent on behalf of a capacitous adult, and neither court referral nor psychiatric assessment is needed here.`,
    },
    {
      id: 'q23',
      question: `A 71-year-old man is to have elective laparotomy. Which perioperative measure most directly reduces his risk of wound infection, bleeding and cardiac events related to temperature?`,
      options: [
        `Cooling the theatre to reduce sweating`,
        `Withholding all intravenous fluids`,
        `Using unwarmed irrigation fluids to reduce bleeding`,
        `Infusing cold crystalloid to reduce metabolic demand`,
        `Active warming to maintain core temperature at 36 °C or above`,
      ],
      correctAnswer: 4,
      explanation: `Older patients lose heat readily under anaesthesia because of reduced heat production and impaired vasoconstriction. Perioperative hypothermia increases wound infection, coagulopathy and bleeding, myocardial ischaemia and delirium. Active warming with warmed fluids, covering and forced-air devices, aiming for a core temperature of at least 36 °C, is recommended. Cooling the theatre, cold fluids and unwarmed irrigation all promote hypothermia, and withholding fluids risks hypovolaemia.`,
    },
    {
      id: 'q24',
      question: `On the third day after an anterior resection, a 76-year-old man has new confusion, a respiratory rate of 24 per minute and reduced urine output. He has no fever and his pulse is 82 per minute on bisoprolol. What is the most appropriate action?`,
      options: [
        `Reassure the family that confusion is normal after surgery`,
        `Prescribe night sedation and review the next day`,
        `Increase the opioid dose for presumed pain`,
        `Senior review with a full search for complications, including urgent imaging for anastomotic leak`,
        `Encourage oral fluids and repeat observations in 12 hours`,
      ],
      correctAnswer: 3,
      explanation: `Older patients often present with subtle signs of deterioration such as new confusion, tachypnoea and oliguria, while fever and tachycardia may be absent, especially on beta-blockers. Anastomotic leak typically presents around this time. Prompt senior review, blood tests, early imaging and return to theatre if required prevent failure to rescue. Reassurance, sedation, extra opioids and a delayed review all waste time and may worsen delirium and respiratory depression.`,
    },
    {
      id: 'q25',
      question: `A 69-year-old man has creatinine clearance of 28 mL/min and requires postoperative analgesia after open inguinal hernia repair. Which analgesic should be avoided?`,
      options: [
        `Paracetamol at an appropriate dose`,
        `Pethidine`,
        `Local anaesthetic wound infiltration`,
        `Ilioinguinal nerve block`,
        `Carefully titrated low-dose oral opioid for breakthrough pain`,
      ],
      correctAnswer: 1,
      explanation: `Pethidine is metabolised to norpethidine, which accumulates in renal impairment and in older people and causes neurotoxicity, seizures and delirium; it is listed in the Beers criteria as inappropriate. Paracetamol, wound infiltration and an ilioinguinal block form the basis of multimodal analgesia. A low-dose, carefully titrated opioid chosen with renal function in mind can be used for breakthrough pain with appropriate monitoring and a laxative.`,
    },
  ],
};

export default article;
