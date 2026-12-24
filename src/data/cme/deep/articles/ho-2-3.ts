import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Postoperative Care: Analgesia, Mobilisation and VTE Prophylaxis`,

  overview: `The operation ends when the last skin suture is tied, but the patient's recovery is only beginning. What happens in the next hours and days decides whether a technically perfect procedure ends in a smooth discharge or in pneumonia, a pulmonary embolus, a wound breakdown or a death on the ward at night. Almost all of that care is prescribed, reviewed and escalated by house officers. You write the analgesia chart, decide whether the patient can sit out of bed, prescribe or forget the heparin, notice the drowsy patient on morphine and the swollen calf on the fifth day.

Three pillars of postoperative care are tightly linked. Pain that is poorly controlled keeps patients in bed, stops them coughing and breathing deeply, and drives the stress response. Patients kept in bed lose muscle, develop atelectasis and pneumonia, and pool blood in their calf veins. Stasis, combined with the hypercoagulable state that follows tissue injury, produces deep vein thrombosis and pulmonary embolism, which remain among the commonest preventable causes of death in hospital. Good analgesia makes mobilisation possible; mobilisation and pharmacological prophylaxis together prevent venous thromboembolism; and every one of these interventions has its own hazards that the prescriber must anticipate.

This lecture starts with the organisation of postoperative care and the physiology of surgical pain. It then covers pain assessment, the pharmacology of non-opioid and opioid analgesics, local and regional techniques, and how to build a multimodal regimen for different operations and patient groups. The second half deals with early mobilisation and enhanced recovery, the pathophysiology and epidemiology of venous thromboembolism, structured risk assessment, mechanical and pharmacological prophylaxis, and the diagnosis and treatment of postoperative DVT and PE. It closes with the other common postoperative problems that house officers are called to at night, and with practice in hospitals where morphine may be out of stock, compression devices are scarce and a single nurse covers a full ward.

By the end you should be able to write a complete, safe postoperative prescription for an adult or child, explain every line of it to a consultant, and recognise when something on that chart is starting to cause harm.`,

  learningObjectives: [
    `Describe the physiology of acute surgical pain, the surgical stress response and the mechanisms by which unrelieved pain causes respiratory, cardiovascular and thromboembolic complications`,
    `Assess pain, sedation and function with validated scales in adults, children and cognitively impaired patients, and use the results to adjust treatment`,
    `Prescribe a multimodal analgesic regimen with correct doses, routes and contraindications for paracetamol, NSAIDs, opioids, local anaesthetics and adjuvants`,
    `Recognise and treat opioid-induced respiratory depression and local anaesthetic systemic toxicity`,
    `Plan early mobilisation and enhanced recovery measures appropriate to the operation and the patient, and identify barriers to mobilisation on the ward`,
    `Risk-stratify surgical patients for venous thromboembolism and bleeding, and prescribe appropriate mechanical and pharmacological prophylaxis, including timing around neuraxial anaesthesia and extended prophylaxis`,
    `Diagnose suspected postoperative DVT and PE, start treatment safely and decide when to escalate`,
    `Evaluate and manage common postoperative problems including fever, nausea and vomiting, urinary retention, ileus and delirium`,
  ],

  sections: [
    {
      title: `Principles of Postoperative Care`,
      content: `Postoperative care is the planned monitoring and treatment of a patient from the end of anaesthesia until recovery is complete enough for discharge, and in many cases beyond it. It is conventionally divided into three phases, each with its own risks and its own responsible staff.

| Phase | Setting | Main risks | Who leads |
|---|---|---|---|
| Immediate (first hours) | Recovery room (post-anaesthesia care unit) | Airway obstruction, hypoxia, haemorrhage, hypotension, severe pain, nausea | Anaesthetist and recovery nurse |
| Early (first days) | Ward or high dependency unit | Pain, atelectasis, fluid imbalance, ileus, urinary retention, bleeding, delirium | Surgical team, house officer at the bedside |
| Late (days to weeks) | Ward, clinic, home | Wound infection, VTE, anastomotic leak, deconditioning, chronic pain | Surgical team and community |

Most deaths after surgery occur not in theatre but on the ward, often after a period of deterioration that was charted but not acted upon. The house officer's job is to make that deterioration visible early and to escalate it.`,
      subsections: [
        {
          title: `Handover from Theatre to Ward`,
          content: `Every patient arriving on the ward should come with written postoperative instructions. Read the operation note and the anaesthetic chart before you see the patient, not after. You need to know:

- The procedure performed, the findings and any intraoperative problems such as unexpected bleeding or a difficult airway
- The anaesthetic technique: general, spinal, epidural, nerve block or local infiltration, and the drugs and doses already given, including long-acting local anaesthetic and intraoperative opioid
- Estimated blood loss, fluids and blood given, and urine output in theatre
- Drains, catheters, nasogastric tubes and what output is expected
- Specific instructions: limb elevation, flap monitoring, position restrictions, nil-by-mouth duration, when to start feeding and when to start heparin
- The time the last anticoagulant or antiplatelet was given and whether a neuraxial catheter is in place

If any of this is missing, ask the anaesthetist or the surgeon before they leave the hospital. A missing time of the last heparin dose or an undocumented epidural catheter is how spinal haematomas happen.`,
        },
        {
          title: `The Postoperative Ward Round`,
          content: `A structured review prevents omissions. A practical sequence for every postoperative patient each day is:

1. Read the observation chart and early warning score trend for the last 24 hours, not just the last set.
2. Ask about pain at rest and on movement, nausea, flatus, bowel opening, passing urine, eating and mobility.
3. Examine the chest, abdomen, wound, drains, calves and cannula sites.
4. Review fluid balance, drain output and urine output.
5. Review blood results and decide which tests are actually needed tomorrow.
6. Review the drug chart: analgesia (regular and as required), antiemetics, laxatives, antibiotics with a stop date, VTE prophylaxis, the patient's usual medicines and anything that should now stop.
7. Set the mobilisation goal for the day and write it down.
8. Document a plan and expected date of discharge.

The drug chart deserves special attention because errors there are both common and dangerous. Check that every opioid has a laxative and an antiemetic beside it, that NSAIDs are not given to a patient whose creatinine is rising, and that the heparin has been given or has a documented reason for omission.`,
        },
      ],
    },
    {
      title: `Physiology of Surgical Pain`,
      content: `Pain is defined by the International Association for the Study of Pain as an unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage. Two parts of this definition matter at the bedside. First, pain is always subjective: the patient's report is the measurement, and a doctor's opinion that an operation "should not be that painful" is not a valid reason to withhold treatment. Second, pain has an emotional dimension: anxiety, fear and previous experience change how much pain is felt.

Surgical pain is mainly nociceptive. Incision, retraction and tissue damage release potassium, hydrogen ions, bradykinin, prostaglandins, histamine and cytokines. These activate and sensitise nociceptors on thinly myelinated A-delta fibres (sharp, well-localised pain) and unmyelinated C fibres (dull, burning, poorly localised pain). Signals travel to the dorsal horn of the spinal cord, where they are modulated, then ascend in the spinothalamic tracts to the thalamus and cortex. Descending pathways from the brainstem, using noradrenaline, serotonin and endogenous opioids, can suppress transmission in the dorsal horn.`,
      subsections: [
        {
          title: `Peripheral and Central Sensitisation`,
          content: `After injury the pain system becomes more sensitive. Peripheral sensitisation occurs when inflammatory mediators, especially prostaglandins, lower the activation threshold of nociceptors around the wound, so that light touch and movement become painful (primary hyperalgesia). This is the target of NSAIDs and local anaesthetic infiltration.

Central sensitisation occurs when a barrage of C-fibre input activates N-methyl-D-aspartate (NMDA) receptors in the dorsal horn, amplifying responses to subsequent input ("wind-up"). The area of tenderness spreads beyond the wound (secondary hyperalgesia) and pain may be provoked by stimuli that are not normally painful (allodynia). Central sensitisation is the rationale for ketamine, for regional blocks placed before incision, and for treating pain early and adequately rather than letting it become established.

Neuropathic pain arises from direct nerve injury: amputation, mastectomy, thoracotomy, inguinal hernia repair and many plastic surgical procedures carry this risk. It is described as burning, shooting or electric, often with numbness, and responds poorly to opioids alone.`,
        },
        {
          title: `Why Unrelieved Pain Harms Patients`,
          content: `Pain is not merely unpleasant. It drives the neuroendocrine stress response and has measurable effects on every organ system.

| System | Effect of unrelieved pain | Clinical consequence |
|---|---|---|
| Respiratory | Splinting, shallow breathing, suppressed cough | Atelectasis, hypoxaemia, pneumonia, especially after upper abdominal and thoracic surgery |
| Cardiovascular | Sympathetic activation, tachycardia, hypertension, raised myocardial oxygen demand | Myocardial ischaemia in patients with coronary disease |
| Haematological | Immobility plus a hypercoagulable stress response | Deep vein thrombosis and pulmonary embolism |
| Gastrointestinal | Sympathetic inhibition of gut motility | Ileus, nausea, delayed feeding |
| Genitourinary | Sphincter spasm | Urinary retention |
| Metabolic | Catabolism, hyperglycaemia, sodium and water retention | Muscle wasting, poor glycaemic control, oedema |
| Psychological | Anxiety, sleep loss, distress | Delirium, loss of trust, poor cooperation with physiotherapy |
| Long term | Persistent nociceptive input and nerve injury | Chronic postsurgical pain |`,
        },
        {
          title: `Chronic Postsurgical Pain`,
          content: `Chronic postsurgical pain is pain that develops or increases after surgery and persists beyond the normal healing period, usually taken as at least three months. The review by Kehlet, Jensen and Woolf in the Lancet (2006) estimated that persistent pain follows 10–50% of common operations such as amputation, thoracotomy, mastectomy and hernia repair, and that it is severe in roughly 2–10% of patients. The strongest predictors are the severity of acute postoperative pain, nerve injury during the operation, preoperative pain and psychological factors such as anxiety and catastrophising. Good acute pain control and careful handling of nerves are therefore not only kindness but prevention of a long-term disability.`,
        },
      ],
    },
    {
      title: `Assessing Pain, Sedation and Function`,
      content: `Pain should be assessed and recorded with the vital signs, which is why many hospitals call it "the fifth vital sign". Assess it at rest and, more importantly, on movement: on coughing, deep breathing or sitting up. A patient who scores 2 out of 10 lying still but 9 out of 10 when trying to cough is not adequately treated, because the purpose of analgesia after surgery is to allow function.`,
      subsections: [
        {
          title: `Pain Scales for Different Patients`,
          content: `Choose a scale the patient can use, and use the same scale each time so that trends are meaningful.

| Scale | Patient group | How it works |
|---|---|---|
| Numerical rating scale (NRS) | Adults and older children who understand numbers | 0 = no pain, 10 = worst imaginable; 1–3 mild, 4–6 moderate, 7–10 severe |
| Verbal rating scale | Adults, including many elderly patients | None, mild, moderate, severe |
| Visual analogue scale | Research and literate adults | Mark on a 100 mm line |
| Wong–Baker FACES | Children from about 3 years and adults with language barriers | Six faces from smiling to crying |
| FLACC | Infants and preverbal children (about 2 months–7 years) | Face, Legs, Activity, Cry, Consolability, each scored 0–2 |
| PAINAD | Adults with advanced dementia | Breathing, vocalisation, facial expression, body language, consolability |

In a multilingual ward, make sure the patient understands the scale in their own language. Many patients in our setting under-report pain out of politeness, stoicism or fear that analgesics are addictive or expensive. Ask directly and watch the patient move.`,
        },
        {
          title: `Sedation and Respiratory Monitoring`,
          content: `Sedation precedes respiratory depression with opioids. Respiratory rate alone is a late and unreliable sign, so always record a sedation score with the respiratory rate and oxygen saturation in any patient on regular or patient-controlled opioids.

| Score | Description | Action |
|---|---|---|
| 0 | Awake and alert | Continue |
| 1 | Mildly drowsy, easy to rouse | Continue, observe |
| 2 | Moderately drowsy, easy to rouse but unable to stay awake | Withhold further opioid, increase monitoring, review the prescription |
| 3 | Severely drowsy, difficult to rouse | Stop opioids, oxygen, call for help, give naloxone |
| S | Normal sleep, easy to rouse | Continue |

A sedation score of 2 is the warning sign that most often goes unheeded. It should trigger a review by a doctor, not another dose of morphine.`,
        },
        {
          title: `Functional Goals Rather Than Zero Pain`,
          content: `The aim is not a pain score of zero, which can usually be achieved only with dangerous doses of opioid. The aim is pain that allows the patient to breathe deeply, cough, sit out of bed, walk and sleep. Agree these functional goals with the patient: "I want you to be able to cough and walk to the toilet today." A functional activity score (A = no limitation, B = mild limitation, C = significant limitation of the activity because of pain) is a useful adjunct to the numerical score.`,
        },
      ],
    },
    {
      title: `Non-Opioid Analgesics`,
      content: `Non-opioid analgesics are the foundation of every postoperative regimen. They are prescribed regularly, not "as required", unless there is a contraindication, because regular dosing maintains steady blood levels and reduces opioid requirement. Each reduces opioid consumption and opioid side effects.

| Drug | Adult dose | Maximum | Main cautions |
|---|---|---|---|
| Paracetamol | 1 g orally, rectally or IV every 6 hours | 4 g in 24 hours | 15 mg/kg per dose (max 60 mg/kg/day) if weight under 50 kg; max about 3 g/day with malnutrition, chronic alcohol use or hepatic impairment |
| Ibuprofen | 400 mg orally every 8 hours with food | 2.4 g/day (1.2 g/day is usually enough) | Renal impairment, peptic ulcer, heart failure, asthma sensitive to NSAIDs |
| Diclofenac | 50 mg orally every 8 hours, or 75 mg IM or IV every 12 hours | 150 mg/day | As ibuprofen; higher cardiovascular risk; IM injection is painful and can cause sterile abscess |
| Ketorolac | 10–30 mg IV or IM every 4–6 hours | 90 mg/day in adults (60 mg/day in elderly); limit to 2–5 days | Potent; high renal and gastrointestinal risk |
| Celecoxib | 200 mg orally every 12 hours (short term) | 400 mg/day | Less gastric injury; renal and cardiovascular risks remain |

Doses differ slightly between formularies and countries; check the hospital formulary or the British National Formulary for local practice.`,
      subsections: [
        {
          title: `Paracetamol`,
          content: `Paracetamol acts centrally, probably through inhibition of prostaglandin synthesis in the central nervous system and effects on descending serotonergic pathways. Alone it is effective for mild pain; with an NSAID it is effective for many moderate pains; and with opioids it reduces opioid consumption.

Intravenous paracetamol reaches higher peak levels faster than oral paracetamol, but once the patient can swallow, oral is equally effective and far cheaper. Rectal absorption is slow and variable. The commonest dangerous error is cumulative overdose: a patient prescribed regular paracetamol who also receives a combination tablet containing paracetamol, or who is given IV and oral doses on the same day by different nurses. Always check every product on the chart. Weight-based dosing matters in small, malnourished adults, who are common on surgical wards in our setting, and in those with liver disease or chronic alcohol use.`,
        },
        {
          title: `NSAIDs and Their Contraindications`,
          content: `NSAIDs inhibit cyclo-oxygenase (COX) and so reduce prostaglandin production at the site of injury. They are excellent for somatic pain, bone pain and pain from inflammation, and they reduce opioid consumption by roughly a third in many studies of combined regimens.

Their adverse effects follow directly from their mechanism. Prostaglandins protect the gastric mucosa, maintain renal blood flow when the patient is volume depleted, and (through thromboxane) support platelet aggregation.

| Situation | Risk | Practical rule |
|---|---|---|
| Active or previous peptic ulcer or GI bleeding | Ulcer and haemorrhage | Avoid, or use COX-2 selective drug with a proton pump inhibitor only on senior advice |
| eGFR below 30, rising creatinine, hypovolaemia, oliguria | Acute kidney injury | Avoid until volume status and renal function are normal |
| ACE inhibitor or ARB plus diuretic | "Triple whammy" acute kidney injury | Avoid or monitor creatinine closely |
| Severe heart failure | Fluid retention, decompensation | Avoid |
| Aspirin- or NSAID-exacerbated asthma | Bronchospasm | Avoid; ask about previous reaction specifically |
| Anticoagulation, bleeding disorder, thrombocytopenia | Bleeding | Avoid or use with caution |
| Third trimester of pregnancy | Premature closure of ductus arteriosus | Avoid after about 30 weeks |
| Elderly patients | All of the above more likely | Use the lowest dose for the shortest time |

Many asthmatic patients tolerate NSAIDs well; the contraindication is a history of bronchospasm triggered by aspirin or an NSAID. Concerns that NSAIDs impair bone healing or anastomotic healing exist but the evidence is mixed, and some surgeons avoid them after spinal fusion, fracture fixation or bowel anastomosis; follow your consultant's practice.`,
        },
        {
          title: `The WHO Ladder and Its Limits`,
          content: `The WHO analgesic ladder was published in 1986 for cancer pain. It recommends non-opioids for mild pain, adding a weak opioid for moderate pain and replacing that with a strong opioid for severe pain. It remains a useful teaching framework and is commonly examined.

Acute postoperative pain, however, is usually most severe immediately after surgery and then declines. Postoperative prescribing therefore often works down the ladder rather than up it: strong opioid and regional techniques in the first 24–48 hours, then regular paracetamol and NSAID with a weak opioid as required, then simple analgesia alone. Review the regimen daily and step down as the pain settles.`,
        },
      ],
    },
    {
      title: `Opioid Analgesics`,
      content: `Opioids act on mu, kappa and delta receptors in the brain and spinal cord. Mu receptor agonism provides analgesia but also causes respiratory depression, sedation, nausea, constipation, pruritus, urinary retention and dependence. Opioids treat moderate to severe nociceptive pain well, but are less effective for neuropathic pain and for pain on movement than for pain at rest.

| Drug | Typical adult dose | Notes |
|---|---|---|
| Morphine | IV titration 1–2 mg every 5 minutes in recovery; 5–10 mg SC or IM every 4 hours as required; 5–10 mg orally every 4 hours as required | Reference strong opioid; active metabolite accumulates in renal failure |
| Oxycodone | 5 mg orally every 4–6 hours as required | Useful oral alternative; also accumulates in renal failure |
| Fentanyl | 25–50 microgram IV, titrated, by anaesthetists | Short acting; used in theatre, recovery and PCA; less affected by renal failure |
| Tramadol | 50–100 mg orally or IV every 4–6 hours | Max 400 mg/day; lowers seizure threshold; serotonin syndrome with SSRIs; nausea common |
| Codeine | 30–60 mg orally every 4–6 hours | Max 240 mg/day; prodrug activated by CYP2D6, so effect is unpredictable |
| Pentazocine | 30–60 mg IM every 3–4 hours | Partial agonist; ceiling effect; hallucinations and dysphoria; antagonises full agonists |
| Pethidine | 50–100 mg IM | Not recommended; neurotoxic metabolite causes seizures, especially in renal failure and sickle cell disease |

Doses are for opioid-naive adults. Reduce doses and increase intervals in the elderly, the frail, and those with renal or hepatic impairment, sleep apnoea or respiratory disease.`,
      subsections: [
        {
          title: `Choosing Among Ward Opioids`,
          content: `Pentazocine and pethidine remain widely used on Nigerian surgical wards, largely from habit and availability. Both have important drawbacks. Pentazocine is a mixed agonist–antagonist: its analgesia has a ceiling, it causes dysphoria and hallucinations, and if given to a patient already receiving morphine it can partly reverse the morphine and precipitate pain or withdrawal. Pethidine is metabolised to norpethidine, which accumulates with repeated dosing and in renal impairment and lowers the seizure threshold. Neither is a good routine choice. Morphine, given by an appropriate route and dose with proper monitoring, is safer and more effective, and is on the WHO Essential Medicines List.

Codeine is a prodrug converted to morphine by the liver enzyme CYP2D6, whose activity varies genetically. Poor metabolisers get little analgesia; ultra-rapid metabolisers, who are relatively common in some North and East African populations, can produce enough morphine to cause respiratory depression. Deaths in children after tonsillectomy led regulators, including the UK MHRA and the US FDA, to contraindicate codeine in children under 12 years and in under-18s after tonsillectomy or adenoidectomy. Do not prescribe it to breastfeeding mothers either. The FDA applies the same restrictions to tramadol in children (under 12 years, and under 18 after tonsillectomy or adenoidectomy).

Tramadol has both weak opioid and serotonin–noradrenaline reuptake actions. It causes less respiratory depression than morphine but more nausea, and it should be avoided in epilepsy and with serotonergic antidepressants.`,
        },
        {
          title: `Routes and Patient-Controlled Analgesia`,
          content: `The oral route is preferred as soon as the patient can swallow and absorb. Intramuscular injection is painful, absorption is erratic in shocked or cold patients, and dosing depends on a nurse being free to give it, which in a busy ward means long gaps without analgesia. Subcutaneous injection through an indwelling cannula is less painful and equally effective.

Patient-controlled analgesia (PCA) delivers a small IV bolus, typically morphine 1 mg, when the patient presses a button, with a lockout of about 5 minutes and usually no background infusion. It works because the patient titrates to their own pain and because a sedated patient stops pressing. It is unsafe if anyone other than the patient presses the button ("PCA by proxy"), if a background infusion is added in an opioid-naive patient, or if monitoring of sedation and respiratory rate is not done. Where PCA pumps are not available, a nurse-administered protocol of small regular SC or IV doses with sedation scoring gives similar safety.`,
        },
        {
          title: `Opioid Side Effects and Their Prevention`,
          content: `Prescribe prevention alongside every opioid.

- Nausea and vomiting: prescribe an antiemetic as required, for example ondansetron 4 mg IV or orally every 8 hours, cyclizine 50 mg every 8 hours or metoclopramide 10 mg every 8 hours (avoid metoclopramide in bowel obstruction and Parkinson's disease)
- Constipation: tolerance does not develop, so prescribe a regular stimulant or osmotic laxative such as senna 7.5–15 mg at night or lactulose 15 mL twice daily unless the operation forbids it
- Pruritus: common with neuraxial opioids; low-dose naloxone or an antihistamine may help
- Urinary retention: check bladder volume in any patient who has not passed urine within 6–8 hours
- Sedation and respiratory depression: monitor sedation score, respiratory rate and saturation; prescribe naloxone on the chart of every patient receiving strong opioid

Risk factors for respiratory depression include age over 65, opioid naivety, obstructive sleep apnoea, obesity, renal impairment, concurrent sedatives such as benzodiazepines or gabapentinoids, and the first 24 hours after surgery.`,
        },
        {
          title: `Treating Opioid-Induced Respiratory Depression`,
          content: `If a patient on opioids is difficult to rouse, has a respiratory rate below 8 breaths per minute or is desaturating:

1. Stop the opioid, including PCA and epidural opioid infusions.
2. Call for help and assess airway, breathing and circulation; open the airway and give high-flow oxygen.
3. Support ventilation with a bag-valve-mask if breathing is inadequate.
4. Give naloxone 100–200 microgram IV, repeated every 2–3 minutes until the patient is rousable with an adequate respiratory rate. In children the titrated dose is about 1–4 microgram/kg. If IV access is lost, naloxone can be given IM or SC.
5. Remember that naloxone lasts 30–90 minutes, shorter than morphine, modified-release opioids or intrathecal morphine; observe closely for renarcotisation and start a naloxone infusion if repeated doses are needed.
6. Look for the cause: overdose, renal failure, concurrent sedatives, hypercapnia, sepsis or another diagnosis.

Titrate naloxone. A full 400 microgram bolus in a postoperative patient reverses analgesia abruptly and can cause severe pain, hypertension, pulmonary oedema and arrhythmias.`,
        },
      ],
    },
    {
      title: `Local and Regional Anaesthesia and Adjuvants`,
      content: `Local anaesthetics block voltage-gated sodium channels and so stop nerve conduction. They provide the most complete analgesia available and spare opioids. Techniques range from simple wound infiltration by the surgeon to peripheral nerve blocks, fascial plane blocks (such as transversus abdominis plane and erector spinae blocks), spinal anaesthesia and continuous epidural infusions.`,
      subsections: [
        {
          title: `Maximum Doses of Local Anaesthetic`,
          content: `Toxicity depends on the total dose, the site (absorption is fastest from intercostal and caudal sites, slower from subcutaneous tissue), and the addition of adrenaline, which slows absorption.

| Drug | Maximum without adrenaline | Maximum with adrenaline | Duration |
|---|---|---|---|
| Lidocaine | 3 mg/kg (about 200 mg) | 7 mg/kg (about 500 mg) | 1–2 hours |
| Bupivacaine | 2 mg/kg (about 150 mg) | 2 mg/kg (adrenaline does not raise the limit appreciably) | 4–8 hours |
| Levobupivacaine | 2 mg/kg (about 150 mg) | Similar | 4–8 hours |
| Ropivacaine | 3 mg/kg (about 200 mg) | Similar | 4–8 hours |

A 1% solution contains 10 mg/mL. Thus 20 mL of 1% lidocaine is 200 mg, the plain maximum for a 70 kg adult. Calculate before you inject, use ideal rather than actual body weight in the obese, and record the total given in the notes so that the next doctor does not exceed it.`,
        },
        {
          title: `Local Anaesthetic Systemic Toxicity`,
          content: `Toxicity usually follows inadvertent intravascular injection or an excessive dose. Early features are circumoral numbness, metallic taste, tinnitus, light-headedness and agitation, progressing to seizures, loss of consciousness, bradycardia, ventricular arrhythmias and cardiac arrest. Bupivacaine is particularly cardiotoxic.

Management, following the Association of Anaesthetists safety guideline:

1. Stop injecting and call for help.
2. Maintain the airway, give 100% oxygen and ventilate if necessary.
3. Control seizures with a benzodiazepine, thiopental or propofol in small doses.
4. Give 20% lipid emulsion: 1.5 mL/kg IV over 1 minute, then an infusion of 15 mL/kg/hour; up to two further boluses may be given at 5-minute intervals and the infusion doubled to 30 mL/kg/hour, to a cumulative maximum of 12 mL/kg.
5. If cardiac arrest occurs, start CPR and continue for a prolonged period, because recovery may take more than an hour.

Know where the lipid emulsion is kept in your theatre and wards before you need it.`,
        },
        {
          title: `Epidurals and Spinal Opioids on the Ward`,
          content: `Epidural infusions of dilute local anaesthetic, often with fentanyl, give excellent analgesia after laparotomy and thoracotomy. The ward team must monitor for:

- Hypotension from sympathetic block: give fluid and reduce the infusion; exclude bleeding before blaming the epidural
- Excessive motor block: new or increasing leg weakness must be reported at once, because it may signal an epidural haematoma or abscess compressing the cord, and decompression within hours is needed to preserve function
- Respiratory depression from epidural or intrathecal opioid, which can be delayed by up to 12–24 hours with intrathecal morphine
- Pruritus, urinary retention and nausea
- Catheter site infection

Never give additional systemic opioid or sedatives to a patient with an epidural or recent intrathecal morphine without discussing it with the anaesthetist.`,
        },
        {
          title: `Adjuvant Analgesics`,
          content: `Several drugs that are not classical analgesics reduce pain or opioid consumption.

| Drug | Mechanism | Use and cautions |
|---|---|---|
| Ketamine | NMDA antagonist | Low-dose IV in theatre or infusion; reduces opioid use and central sensitisation; hallucinations at higher doses |
| Dexamethasone | Anti-inflammatory | 4–8 mg IV at induction reduces nausea and modestly reduces pain; raises blood glucose |
| Gabapentin, pregabalin | Calcium channel alpha-2-delta ligands | Useful for neuropathic pain; routine perioperative use is not recommended by recent reviews; sedation and respiratory depression with opioids |
| Clonidine, dexmedetomidine | Alpha-2 agonists | Adjuncts in blocks and sedation; hypotension, bradycardia |
| Magnesium | NMDA antagonism | Intraoperative adjunct; evidence modest |
| Amitriptyline | Reuptake inhibition | Neuropathic pain; not for acute nociceptive pain |

Non-drug measures also help: explanation before surgery, splinting the wound with a pillow when coughing, positioning, limb elevation, ice for swollen limbs, warmth and reassurance.`,
        },
      ],
    },
    {
      title: `Building a Multimodal Analgesic Plan`,
      content: `Multimodal analgesia combines drugs and techniques that act at different points in the pain pathway: local anaesthetic at the periphery and spinal cord, NSAIDs at the site of inflammation, paracetamol centrally and opioids at spinal and supraspinal receptors. The effects are additive or synergistic, so each drug can be used at a lower dose with fewer side effects. The American Pain Society, ASRA and ASA joint guideline (Chou and colleagues, 2016) strongly recommends multimodal analgesia for most postoperative patients.

A practical sequence for writing a postoperative analgesic prescription:

1. Plan before surgery: discuss pain expectations with the patient, identify risk factors (opioid tolerance, renal failure, sleep apnoea, sickle cell disease, previous difficult pain control) and ask the anaesthetist about a regional technique.
2. Prescribe regular paracetamol unless contraindicated.
3. Add a regular NSAID for 2–5 days if there are no contraindications.
4. Prescribe an opioid as required, by the simplest effective route, with a clear dose range and minimum interval.
5. Prescribe an antiemetic as required, a regular laxative and naloxone.
6. Write the monitoring required: pain, sedation, respiratory rate and saturation.
7. Review every day, step down as pain settles and stop opioids before discharge whenever possible.`,
      subsections: [
        {
          title: `Procedure-Specific Examples`,
          content: `Pain intensity varies with the operation, and the PROSPECT group (procedure-specific postoperative pain management) publishes recommendations for individual procedures. Typical starting points are shown below; adapt them to the patient.

| Operation | Expected pain | Suggested regimen |
|---|---|---|
| Excision of skin lesion, hand surgery under block | Mild | Regular paracetamol and NSAID; weak opioid as required for 1–3 days |
| Inguinal hernia repair, laparoscopic cholecystectomy | Moderate | Local infiltration or TAP block; regular paracetamol and NSAID; oral opioid as required |
| Thyroidectomy, mastectomy | Moderate | Regular paracetamol and NSAID; oral morphine or tramadol as required; watch for neck haematoma |
| Laparotomy | Severe | Epidural, rectus sheath catheters or PCA for 48–72 hours; regular paracetamol; NSAID if renal function allows |
| Open fracture fixation, amputation | Severe | Regional block or epidural; regular paracetamol and NSAID; opioid; early treatment of neuropathic pain |
| Major burns and skin grafting | Severe, with dressing pain | Background regular analgesia plus planned extra doses before dressing changes; ketamine for large dressings |
| Free flap reconstruction | Moderate to severe | Multimodal regimen; avoid hypotension and vasoconstriction; NSAIDs per surgeon's preference |`,
        },
        {
          title: `Children`,
          content: `Children feel pain as intensely as adults, and neonates may be more sensitive because descending inhibitory pathways are immature. Historically, children's pain has been undertreated.

- Paracetamol 15 mg/kg every 4–6 hours orally (maximum 60 mg/kg/day in most guidance, 75 mg/kg/day in some formularies for short periods); lower maximum doses apply to neonates
- Ibuprofen 5–10 mg/kg every 6–8 hours orally for children over 3 months without contraindications (maximum 30 mg/kg/day)
- Morphine 50–100 microgram/kg IV or 200–400 microgram/kg orally for children over 1 year, with careful monitoring; lower doses in infants and neonates
- No codeine under 12 years, and no codeine after tonsillectomy under 18
- Use topical anaesthetic cream before cannulation and caudal or nerve blocks for lower abdominal and limb surgery

Always calculate doses in mg/kg, write the weight on the chart and check that the dose does not exceed the adult maximum. Involve parents in assessment and comfort, and use FLACC or faces scales.`,
        },
        {
          title: `The Elderly and Organ Impairment`,
          content: `Older patients are more sensitive to opioids, have reduced renal clearance, are more likely to have contraindications to NSAIDs and are at high risk of delirium. Under-treatment is also common and itself causes delirium. Start opioids at about half the usual adult dose, extend intervals, use regular paracetamol and regional techniques, and assess with a verbal scale or PAINAD if cognition is impaired.

In renal impairment, morphine-6-glucuronide and codeine metabolites accumulate and cause prolonged sedation. Use smaller doses at longer intervals, or prefer fentanyl or oxycodone with care, and avoid NSAIDs and pethidine. In hepatic impairment, reduce paracetamol to a maximum of about 3 g/day (or less in severe disease), avoid NSAIDs in cirrhosis because of renal and bleeding risks, and titrate opioids slowly since encephalopathy may be precipitated.`,
        },
        {
          title: `Pregnancy and Breastfeeding`,
          content: `Paracetamol is the analgesic of choice throughout pregnancy. NSAIDs should be avoided after about 30 weeks of gestation because of premature closure of the ductus arteriosus and oligohydramnios, and they are generally avoided earlier unless an obstetrician agrees; the US FDA warns against use from about 20 weeks because of fetal renal effects and oligohydramnios. Opioids such as morphine can be used for severe pain; near delivery they may cause neonatal respiratory depression, so tell the paediatric team. After caesarean section, multimodal regimens with paracetamol, NSAID and oral morphine are standard and compatible with breastfeeding, but codeine and tramadol are best avoided in breastfeeding mothers because of variable metabolism and infant exposure.`,
        },
        {
          title: `Sickle Cell Disease and Opioid Tolerance`,
          content: `Nigeria has the largest number of people living with sickle cell disease in the world. Patients with sickle cell disease undergoing surgery need careful planning with the haematology team: adequate hydration, oxygen, warmth, avoidance of acidosis and early, generous analgesia, because postoperative pain can precipitate a vaso-occlusive crisis and hypoventilation can precipitate acute chest syndrome. Avoid pethidine. Encourage incentive spirometry and early mobilisation.

Patients who take opioids regularly, whether for chronic pain or because of substance use, need their baseline dose continued plus additional analgesia for the operation, regional techniques and adjuvants. Their requirements are often several times those of opioid-naive patients. Under-treatment is far more common than overdose in this group, and withdrawal causes agitation, sweating and diarrhoea that may be mistaken for sepsis.`,
        },
        {
          title: `Discharge Analgesia and Opioid Stewardship`,
          content: `Plan discharge analgesia on the ward round before the day of discharge, not as the patient is leaving.

- Most patients need only regular paracetamol, with an NSAID where safe, for a few days after discharge
- If an opioid is genuinely needed, prescribe a short course of an immediate-release oral drug (usually no more than 3–5 days) rather than a modified-release preparation, and state when to stop
- Do not discharge opioid-naive patients on modified-release opioids started after surgery
- Write the analgesic plan clearly in the discharge letter so that the next doctor knows what to reduce and stop
- Teach the patient and family the warning signs of excess sedation and constipation, and to keep tablets away from children

Persistent use of opioids after surgery is a recognised harm, and the house officer who writes the discharge prescription is well placed to prevent it.`,
        },
      ],
    },
    {
      title: `Early Mobilisation and Enhanced Recovery`,
      content: `Bed rest was once prescribed as treatment after surgery. It is now recognised as a cause of harm. Within days of immobility, muscle protein is lost rapidly, insulin resistance increases, lung volumes fall, venous return from the legs slows and orthostatic tolerance is lost. Older patients who lose function in hospital may never regain it.

Mobilisation means progressive physical activity, from sitting up in bed to sitting out in a chair, standing, walking and climbing stairs. Most patients can sit out of bed on the day of surgery or the first postoperative day and walk with assistance on the first or second day, unless the operation or a specific complication forbids it.

| Effect of immobility | Mechanism | Prevented or reduced by mobilisation |
|---|---|---|
| Atelectasis and pneumonia | Reduced functional residual capacity, poor cough | Upright posture, deep breathing, walking |
| Deep vein thrombosis | Venous stasis in calf muscle | Calf muscle pump activity |
| Muscle wasting and weakness | Disuse and catabolism | Early loading and protein intake |
| Insulin resistance | Inactivity and stress response | Activity and early feeding |
| Pressure injury | Unrelieved pressure over bony prominences | Position changes and sitting out |
| Ileus and constipation | Reduced gut motility | Ambulation and early feeding |
| Delirium and low mood | Sensory deprivation, sleep disruption | Orientation, daylight, activity |`,
      subsections: [
        {
          title: `Enhanced Recovery After Surgery`,
          content: `Enhanced recovery after surgery (ERAS) programmes bundle evidence-based measures across the whole perioperative journey to reduce the surgical stress response and speed return of function. The ERAS Society guideline for colorectal surgery (Gustafsson and colleagues, 2019) is the best known, and similar guidance exists for many specialties. Implementation of ERAS bundles is associated with shorter hospital stay and fewer complications without an increase in readmission.

| Phase | Core elements |
|---|---|
| Before surgery | Counselling and expectation setting, nutritional screening, treatment of anaemia, stopping smoking and alcohol, carbohydrate drinks, avoiding long fasting (clear fluids up to 2 hours before anaesthesia) |
| During surgery | Minimally invasive approach where possible, short-acting anaesthetics, regional analgesia, goal-directed fluids, normothermia, PONV prophylaxis, avoiding routine drains and nasogastric tubes |
| After surgery | Multimodal opioid-sparing analgesia, early oral intake, early removal of catheters and drips, mobilisation from the day of surgery, chewing gum, VTE prophylaxis, clear discharge criteria |

Several elements can be adopted on any ward at minimal cost: shorter fasting, early feeding, early removal of urinary catheters and drips, and a written mobilisation target each day.`,
        },
        {
          title: `A Practical Mobilisation Plan`,
          content: `Write a specific goal on the ward round each day, for example "sit out for 2 hours and walk to the toilet twice". Typical progression for a patient after major abdominal surgery:

- Day of surgery: sit up in bed, deep breathing and leg exercises hourly while awake, sit on the edge of the bed or in a chair if stable
- First postoperative day: sit out for several hours, walk with assistance at least twice
- Second postoperative day onwards: walk independently several times a day, increase distance, climb stairs before discharge if the home has them

Teach every patient ankle pumping and deep breathing exercises, ideally before surgery. Incentive spirometers are helpful but deep breathing and coughing with the wound supported by a pillow is effective and free.`,
        },
        {
          title: `Barriers and Exceptions`,
          content: `The common barriers on our wards are mostly fixable. Inadequate analgesia is the first. Others include multiple tubes and lines tethering the patient, postural hypotension, nausea, fear, lack of chairs or walking aids, too few nurses or physiotherapists, cultural expectations that a sick person should stay in bed, and relatives who discourage movement out of kindness. Remove unnecessary catheters and drips, give analgesia before physiotherapy, sit the patient up slowly to detect postural hypotension, and explain to the family why walking helps.

Genuine exceptions need a written instruction from the surgeon, not an assumption. Examples are unstable spinal or pelvic fractures, some lower limb flaps and skin grafts that need a period of elevation and rest before dangling (plastic surgeons often specify a graduated dangling regime), patients with active bleeding or haemodynamic instability, and some neurosurgical patients. Even when walking is not allowed, bed exercises, chest physiotherapy, position changes and VTE prophylaxis must continue.`,
        },
      ],
    },
    {
      title: `Venous Thromboembolism: Pathophysiology and Burden`,
      content: `Venous thromboembolism (VTE) covers deep vein thrombosis (DVT) and pulmonary embolism (PE). Most clinically important PEs arise from thrombi in the proximal deep veins of the leg (popliteal, femoral and iliac) or pelvis. Thrombi often start in the valve pockets of calf veins; about a fifth to a quarter of untreated calf thrombi extend proximally, and proximal DVT carries a high risk of embolism.

The mechanism was described by Virchow as a triad of venous stasis, endothelial injury and hypercoagulability. Surgery provides all three: immobility and anaesthesia cause stasis, operative trauma and positioning injure vessels, and tissue injury releases tissue factor and triggers an acute-phase response with increased fibrinogen and factor VIII and reduced fibrinolysis. The hypercoagulable state begins during surgery and persists for weeks; many postoperative VTE events occur after discharge.`,
      subsections: [
        {
          title: `How Common Is Postoperative VTE?`,
          content: `Without prophylaxis, studies using systematic venography found DVT in roughly 15–40% of patients after general surgery and 40–60% after hip or knee arthroplasty, according to the ACCP evidence review by Geerts and colleagues (2008). Most of these were asymptomatic, but fatal PE occurred in a small and important proportion. The multinational ENDORSE study (Cohen and colleagues, Lancet 2008) found that around half of all hospital inpatients, and more than half of surgical inpatients, were at risk of VTE, yet many at-risk patients did not receive recommended prophylaxis.

Data from Nigeria and West Africa are limited and mostly from single centres. It has sometimes been claimed that VTE is rare in Africans, but published hospital studies from the region have documented DVT and PE in surgical, obstetric, trauma and medical patients, and autopsy series have found PE that was not suspected in life. Low recorded rates more likely reflect under-diagnosis, limited access to Doppler ultrasound and CT pulmonary angiography, and late presentation than true protection. Black populations elsewhere have VTE rates at least as high as white populations. Assume that your patients are at risk.`,
        },
        {
          title: `Patient and Procedure Risk Factors`,
          content: `Risk depends on the patient and the operation together.

| Patient factors | Procedure and admission factors |
|---|---|
| Age over 60 | Major surgery lasting more than 45–60 minutes |
| Previous VTE or first-degree relative with VTE | Hip, knee, pelvic and major lower limb surgery or fracture |
| Active cancer or cancer treatment | Abdominal and pelvic cancer surgery |
| Obesity (BMI over 30) | Spinal cord injury, major trauma |
| Pregnancy and the first 6 weeks after delivery | Prolonged immobility or reduced mobility |
| Combined oral contraceptive or hormone replacement therapy | Central venous catheters |
| Known thrombophilia, antiphospholipid syndrome | Critical care admission, sepsis |
| Heart failure, chronic lung disease, inflammatory disease | Plaster casts and immobilising splints |
| Varicose veins with phlebitis, dehydration | Burns, especially with lower limb involvement |
| Sickle cell disease, nephrotic syndrome | Long operations in plastic surgery, such as free flaps and abdominoplasty |`,
        },
        {
          title: `Clinical Consequences`,
          content: `Pulmonary embolism may be fatal, and fatal PE often occurs without any preceding clinically obvious DVT. Survivors may develop chronic thromboembolic pulmonary hypertension. DVT can lead to post-thrombotic syndrome, with chronic leg swelling, pain, skin changes and venous ulceration, which is a long-term disability seen in many leg ulcer clinics. Treating established VTE also exposes the patient to months of anticoagulation and its bleeding risk. Prevention is therefore far better than cure, and hospital-acquired VTE is regarded as a patient safety indicator in many health systems.`,
        },
      ],
    },
    {
      title: `VTE and Bleeding Risk Assessment`,
      content: `Every surgical patient should have a documented VTE risk assessment on admission, reassessed after surgery and whenever the clinical situation changes. NICE guideline NG89 (2018) requires assessment of both thrombosis risk and bleeding risk, and a balance between them before prescribing pharmacological prophylaxis. Many hospitals use the UK Department of Health tool; others use the Caprini score, which was developed and validated in surgical patients.`,
      subsections: [
        {
          title: `The Caprini Score`,
          content: `The Caprini score adds points for individual risk factors. A simplified version of the commonly used items is shown below.

| Points | Risk factors |
|---|---|
| 1 point each | Age 41–60; minor surgery; BMI over 25; swollen legs; varicose veins; pregnancy or postpartum; oral contraceptive or HRT; sepsis in the last month; serious lung disease; acute myocardial infarction; heart failure; inflammatory bowel disease; medical patient at bed rest |
| 2 points each | Age 61–74; major open surgery over 45 minutes; laparoscopic surgery over 45 minutes; malignancy; confined to bed over 72 hours; immobilising plaster cast; central venous access |
| 3 points each | Age 75 or more; previous VTE; family history of VTE; factor V Leiden or other thrombophilia; lupus anticoagulant or anticardiolipin antibodies; heparin-induced thrombocytopenia |
| 5 points each | Elective hip or knee arthroplasty; hip, pelvis or leg fracture; stroke within the last month; acute spinal cord injury within the last month |

Interpretation, as used in the ACCP 2012 guideline for non-orthopaedic surgery (Gould and colleagues):

| Total score | Risk category | Approximate VTE risk without prophylaxis | Suggested prophylaxis |
|---|---|---|---|
| 0 | Very low | Under 0.5% | Early mobilisation only |
| 1–2 | Low | About 1.5% | Mechanical prophylaxis |
| 3–4 | Moderate | About 3% | LMWH or UFH, or mechanical if bleeding risk is high |
| 5 or more | High | About 6% | LMWH or UFH plus mechanical; consider extended prophylaxis |

Plastic surgeons have validated the Caprini score in their own patients (Pannucci and colleagues, 2011): VTE risk rose steeply with the score, and patients scoring above 8 had a postoperative VTE rate of roughly one in ten. Long reconstructive procedures, abdominoplasty and body contouring push many plastic surgical patients into the highest bands.`,
        },
        {
          title: `Assessing Bleeding Risk`,
          content: `Pharmacological prophylaxis is withheld or delayed when the risk of bleeding outweighs the benefit. Factors that increase bleeding risk include:

- Active bleeding or a recent major bleed
- Acquired bleeding disorders, such as liver failure with raised INR, or inherited ones such as haemophilia
- Thrombocytopenia (platelets below 75 x 10^9/L in the UK Department of Health tool; some protocols use 50 x 10^9/L)
- Concurrent anticoagulants or dual antiplatelet therapy
- Uncontrolled systolic hypertension (above 230/120 mmHg in the NICE tool)
- Neurosurgery, spinal surgery or eye surgery, and recent intracranial haemorrhage
- Lumbar puncture, spinal or epidural anaesthesia within the previous 4 hours or expected within the next 12 hours
- Operations where a small haematoma is catastrophic, such as some free flaps, facelifts and thyroid surgery; discuss with the operating surgeon

Bleeding risk is often temporary. A patient in whom heparin is deferred today because of a fresh anastomosis or oozing wound should be reassessed every day, with mechanical prophylaxis in the meantime.`,
        },
      ],
    },
    {
      title: `Mechanical and Pharmacological Prophylaxis`,
      content: `Prophylaxis combines general measures, mechanical methods and anticoagulant drugs. General measures apply to everyone: early mobilisation, adequate hydration, avoiding unnecessary immobility, and stopping oestrogen-containing contraceptives or HRT 4 weeks before major elective surgery where appropriate (NICE NG89 recommends considering this and providing alternative contraception).`,
      subsections: [
        {
          title: `Mechanical Methods`,
          content: `Mechanical methods reduce venous stasis without bleeding risk.

| Method | How it works | Notes |
|---|---|---|
| Graduated compression (anti-embolism) stockings | Graded pressure, highest at the ankle, increases venous flow | Must be measured and fitted correctly; remove daily to inspect the skin; less useful when used alone in high-risk patients |
| Intermittent pneumatic compression | Sequential inflation of leg or foot cuffs empties the deep veins | Effective, including intraoperatively; requires equipment and power |
| Foot impulse devices | Compress the plantar venous plexus | Useful when calf cuffs cannot be applied |
| Ankle exercises and walking | Calf muscle pump | Free and available everywhere |

Contraindications to stockings and compression devices include peripheral arterial disease or absent foot pulses, peripheral neuropathy with insensate skin, severe leg oedema or heart failure, recent skin graft on the leg, dermatitis or fragile skin, and leg deformity preventing correct fit. Badly fitted stockings that roll down create a tourniquet and can cause pressure ulcers. The CLOTS 1 trial (2009) found that thigh-length stockings did not reduce DVT after stroke and caused skin damage, which is a reminder that mechanical methods are not harmless and should not replace drugs when drugs are indicated. In elective surgical patients already receiving LMWH, the GAPS trial (Shalhoub and colleagues, BMJ 2020) found that adding stockings gave no further reduction in VTE, so in a resource-limited ward stockings are a lower priority than giving the heparin reliably.`,
        },
        {
          title: `Drugs for Prophylaxis`,
          content: `Low molecular weight heparin (LMWH) is the first choice for most surgical patients. It is given once daily by subcutaneous injection, does not need routine monitoring and has a lower risk of heparin-induced thrombocytopenia than unfractionated heparin (UFH).

| Drug | Prophylactic adult dose | Notes |
|---|---|---|
| Enoxaparin | 40 mg SC once daily | Reduce to 20 mg once daily if creatinine clearance below 30 mL/min; consider weight-adjusted dosing in very low or high body weight |
| Dalteparin | 5000 units SC once daily | 2500 units for lower-risk patients in some protocols |
| Tinzaparin | 4500 units SC once daily | Weight-adjusted in some regimens |
| Unfractionated heparin | 5000 units SC every 8–12 hours | Preferred in severe renal failure; shorter acting; monitor platelets |
| Fondaparinux | 2.5 mg SC once daily | Synthetic factor Xa inhibitor; avoid if creatinine clearance below 20 mL/min; useful after HIT |
| Rivaroxaban, apixaban, dabigatran | Licensed doses for hip and knee arthroplasty | Oral; used mainly in orthopaedics |
| Aspirin | 75–150 mg orally once daily | Accepted by NICE after hip and knee arthroplasty in selected patients, usually following initial LMWH after hip replacement |

Doses and products vary between guidelines and formularies. Check the platelet count and renal function before starting, and recheck platelets if heparin continues beyond a few days.`,
        },
        {
          title: `Timing and Duration`,
          content: `Timing balances thrombosis against bleeding. In most surgical patients, the first postoperative prophylactic dose of LMWH is given 6–12 hours after the end of surgery, provided haemostasis is secure and the operating team agrees. NICE NG89 asks that prophylaxis, once indicated, is started promptly (generally within 14 hours of admission) unless procedure-specific timing applies. In Europe, some regimens start LMWH 12 hours before elective surgery; in North America it is usually started postoperatively.

Duration:

- Most general surgical patients: until they are fully mobile or discharged, typically at least 5–7 days, in line with the ACCP guideline
- Major abdominal or pelvic surgery for cancer: extended LMWH for 28 days after surgery, based on trials such as ENOXACAN II (Bergqvist and colleagues, N Engl J Med 2002), which showed a reduction in venographic DVT with 4 weeks compared with 1 week of enoxaparin
- Elective hip replacement: about 28–35 days; knee replacement: about 14 days, with options including LMWH, aspirin or a direct oral anticoagulant
- Hip fracture surgery: about 1 month of LMWH or fondaparinux
- Patients with major trauma, spinal cord injury or reduced mobility at discharge: continue according to specialist advice

Discharge is not the end of risk. Patients needing extended prophylaxis must be taught to inject themselves or have a relative trained, given sharps disposal advice and supplied with enough doses.`,
        },
        {
          title: `Neuraxial Anaesthesia and Anticoagulants`,
          content: `Spinal and epidural haematoma is rare but devastating, causing permanent paraplegia if not decompressed quickly. The ASRA guideline (Horlocker and colleagues, 4th edition, 2018) sets minimum intervals between anticoagulant doses and neuraxial procedures. For prophylactic once-daily LMWH:

- Wait at least 12 hours after a prophylactic dose before inserting a spinal or epidural, or removing an epidural catheter
- Give the next prophylactic dose no sooner than 4 hours after catheter removal
- For therapeutic LMWH, wait at least 24 hours before neuraxial puncture
- For subcutaneous UFH 5000 units every 8–12 hours, wait 4–6 hours after a dose before neuraxial puncture or catheter removal

European and local guidelines differ slightly, so always follow the anaesthetic department's protocol and ask the anaesthetist before removing any epidural catheter in a patient on anticoagulants. Any new back pain, leg weakness or numbness after neuraxial block in an anticoagulated patient is an emergency requiring urgent MRI and neurosurgical opinion.`,
        },
        {
          title: `Heparin-Induced Thrombocytopenia`,
          content: `Heparin-induced thrombocytopenia (HIT) is an immune reaction in which antibodies against heparin–platelet factor 4 complexes activate platelets. Paradoxically, it causes thrombosis rather than bleeding. It typically appears 5–10 days after starting heparin (earlier if heparin was given in the previous 100 days), with a fall in platelet count of more than 50% from baseline, and may present with new venous or arterial thrombosis or skin necrosis at injection sites.

It is commoner with UFH than LMWH and after cardiac and orthopaedic surgery than in medical patients. The 4Ts score (Thrombocytopenia, Timing, Thrombosis, oTher causes) estimates probability. If HIT is suspected, stop all heparin, including flushes, send antibody testing, and start a non-heparin anticoagulant such as fondaparinux, argatroban or a direct oral anticoagulant on haematology advice. Do not give platelet transfusions routinely and do not start warfarin until the platelet count has recovered.`,
        },
        {
          title: `Prophylaxis in Special Groups`,
          content: `Some patients need a different approach from the standard adult prescription.

| Group | Key considerations |
|---|---|
| Pregnancy and the puerperium | Risk is highest in the first 6 weeks after delivery; the RCOG Green-top Guideline 37a advises considering LMWH for 10 days after caesarean section, and 6 weeks for women at high risk; doses are weight banded (for example enoxaparin 40 mg daily for 50–90 kg) |
| Children | Routine pharmacological prophylaxis is rarely needed before puberty; consider it in adolescents with additional risk factors such as obesity, oestrogen use, major trauma or prolonged immobility, on paediatric advice |
| Obesity | Fixed doses may be too low; many protocols increase the dose, for example enoxaparin 40 mg twice daily when BMI is 40 or more; guidelines differ, so follow the local protocol |
| Low body weight | Patients under about 50 kg may need a reduced dose; check the formulary |
| Severe renal impairment | Reduce enoxaparin to 20 mg daily or use UFH, as above |
| Burns and major plastic surgery | Often high Caprini scores; balance against graft and flap bleeding with the operating surgeon, and do not forget prophylaxis because the patient "is young" |

For pregnant or postpartum surgical patients, involve the obstetric team. Most of these adjustments are about dose and duration, not about whether to give prophylaxis at all.`,
        },
      ],
    },
    {
      title: `Diagnosing and Treating Postoperative DVT and PE`,
      content: `Clinical signs of VTE are unreliable. Most postoperative DVTs are silent, and the classical signs of a swollen, warm, tender calf are present in only a minority. PE may present with sudden breathlessness, pleuritic chest pain, haemoptysis, tachycardia, a new oxygen requirement, unexplained fever, collapse or simply anxiety and a feeling that something is wrong. Maintain a low threshold for suspicion.`,
      subsections: [
        {
          title: `Clinical Probability and D-Dimer`,
          content: `Use a structured clinical probability score before testing. The two-level Wells score for DVT and the Wells score for PE are the most widely used.

| Wells PE criterion | Points |
|---|---|
| Clinical signs and symptoms of DVT | 3 |
| Alternative diagnosis less likely than PE | 3 |
| Heart rate over 100 per minute | 1.5 |
| Immobilisation 3 days or more, or surgery in the previous 4 weeks | 1.5 |
| Previous DVT or PE | 1.5 |
| Haemoptysis | 1 |
| Active cancer | 1 |

A score above 4 makes PE likely; 4 or below makes it unlikely. Note that every recent surgical patient already scores 1.5 for surgery, and many have tachycardia.

D-dimer is a fibrin degradation product. It is sensitive but not specific: it is raised after any operation, in infection, cancer, pregnancy and old age. A negative D-dimer helps exclude VTE when probability is low, but in the first weeks after major surgery it will almost always be positive and therefore adds little. In a postoperative patient with suspected VTE, proceed directly to imaging.`,
        },
        {
          title: `Imaging`,
          content: `| Test | Use | Comments |
|---|---|---|
| Compression duplex ultrasound of the leg | First test for suspected DVT | Non-compressible vein is diagnostic; operator dependent; widely available in teaching hospitals |
| CT pulmonary angiography | First test for suspected PE in most centres | Requires contrast and adequate renal function; may be unavailable at night or unaffordable |
| Ventilation–perfusion scan | Alternative if contrast is contraindicated | Limited availability |
| Echocardiography | Bedside assessment in shocked patients | Right ventricular dilatation supports massive PE and justifies thrombolysis when CT is not possible |
| ECG and chest X-ray | Exclude other diagnoses | Sinus tachycardia is the commonest ECG finding; S1Q3T3 is uncommon and non-specific |
| Arterial blood gas | Severity | Hypoxaemia with hypocapnia; normal values do not exclude PE |

Where imaging is delayed and clinical suspicion is high, guidelines including NICE NG158 advise giving interim therapeutic anticoagulation while awaiting the test, provided bleeding risk is acceptable. In a recently operated patient, discuss this with the surgical registrar first.`,
        },
        {
          title: `Treatment of Confirmed VTE`,
          content: `Treatment prevents extension and recurrence while the body lyses the clot. Options for most patients:

- Therapeutic LMWH, for example enoxaparin 1 mg/kg SC every 12 hours or 1.5 mg/kg once daily; in severe renal impairment (creatinine clearance below 30 mL/min) use 1 mg/kg once daily or switch to UFH
- Unfractionated heparin by IV infusion, adjusted to the APTT, when rapid reversal may be needed (recent surgery, high bleeding risk, possible return to theatre, thrombolysis being considered or severe renal failure)
- Direct oral anticoagulants, for example rivaroxaban 15 mg twice daily for 21 days then 20 mg once daily, or apixaban 10 mg twice daily for 7 days then 5 mg twice daily; they need no monitoring but cost more and need adequate renal function
- Warfarin, started with LMWH and overlapped for at least 5 days and until the INR has been 2.0 or more for 24 hours, with a target INR of 2.0–3.0; it is cheap and widely available, but needs INR monitoring and interacts with many drugs and foods

For VTE provoked by surgery, 3 months of anticoagulation is usually sufficient. Haemodynamically unstable (high-risk or massive) PE is managed with resuscitation and systemic thrombolysis unless contraindicated; recent major surgery is a relative contraindication, so surgical embolectomy or catheter-directed therapy may be preferred where available. An inferior vena cava filter is reserved for proximal DVT or PE when anticoagulation is absolutely contraindicated, and should be removed once anticoagulation becomes possible.`,
        },
        {
          title: `Anticoagulation After a Fresh Operation`,
          content: `Starting full anticoagulation days after surgery is a real risk to the wound, anastomosis or flap, and the decision should involve the operating surgeon. Practical steps include checking haemoglobin, platelets, clotting and renal function first; using UFH infusion if the risk of bleeding is high, because it can be stopped and reversed with protamine; examining the wound and drains frequently; and documenting the balance of risks discussed. Do not let fear of bleeding lead to no treatment of a confirmed PE, which carries a substantial early mortality if untreated.`,
        },
      ],
    },
    {
      title: `Other Common Postoperative Problems`,
      content: `Pain, immobility and VTE interact with many other postoperative problems. The house officer is usually the first doctor called, and a systematic approach is essential.`,
      subsections: [
        {
          title: `Postoperative Fever`,
          content: `Fever after surgery is common, and many early fevers are part of the inflammatory response to tissue injury rather than infection. The classic "5 Ws" mnemonic remains a useful checklist, although the timings are approximate and evidence linking early fever to atelectasis is weak.

| Cause | Typical timing | Clues | Action |
|---|---|---|---|
| Inflammatory response, atelectasis ("wind") | First 48 hours | Low-grade fever, reduced basal air entry | Deep breathing, mobilisation; investigate if unwell |
| Pneumonia | Day 3 onwards | Productive cough, crackles, hypoxaemia | Chest X-ray, sputum culture, antibiotics |
| Urinary tract infection ("water") | Day 3–5, especially with catheter | Dysuria, cloudy urine, catheter in place | Urine culture; remove catheter if possible |
| Surgical site infection ("wound") | Day 5–7 | Erythema, discharge, wound pain | Open and drain, swab, antibiotics if cellulitis |
| Anastomotic leak or collection | Day 5–10 | Abdominal pain, ileus, tachycardia, peritonism | Urgent senior review, imaging |
| DVT or PE ("walking") | Day 5–14 and after discharge | Calf swelling, breathlessness, tachycardia | Duplex ultrasound, CTPA |
| Drugs and transfusion ("wonder drugs") | Any time | New drug, rash, eosinophilia, recent transfusion | Review chart, stop offending drug |
| Line infection, thrombophlebitis | Any time | Red, painful cannula site | Remove cannula, culture tip and blood |
| Malaria | Any time in endemic areas | Rigors, headache, no surgical source | Blood film or rapid test |

In West Africa, malaria must always be considered in a febrile postoperative patient, and so must typhoid in patients operated on for perforation. A raised early warning score, new confusion, hypotension or a lactate rise suggests sepsis and needs immediate sepsis management and senior review, regardless of the day.`,
        },
        {
          title: `Postoperative Nausea and Vomiting`,
          content: `Postoperative nausea and vomiting (PONV) is distressing, delays feeding and mobilisation, and can disrupt wounds and flaps. The simplified Apfel score (Apfel and colleagues, Anesthesiology 1999) counts four risk factors: female sex, non-smoking, history of PONV or motion sickness, and postoperative opioid use. With 0, 1, 2, 3 and 4 factors the approximate risk is 10%, 20%, 40%, 60% and 80% respectively.

Prevention is chosen by the anaesthetist according to risk, often with dexamethasone and ondansetron. On the ward, prescribe an antiemetic from a different class from those already given, look for causes such as ileus, obstruction, hypotension, hypoxia, hyperglycaemia and excess opioid, and replace losses. Persistent vomiting with distension after abdominal surgery is ileus or obstruction until proven otherwise and needs a nasogastric tube and review.`,
        },
        {
          title: `Urinary Retention and Ileus`,
          content: `Postoperative urinary retention is common after spinal anaesthesia, perineal, anal and hernia surgery, in older men with prostatic enlargement, and with opioids and anticholinergic drugs. It presents with lower abdominal discomfort, restlessness or simply no urine output. Palpate the bladder and use a bladder scanner where available; a volume above about 500–600 mL with inability to void warrants catheterisation. Do not give a diuretic to an anuric postoperative patient before excluding retention.

Ileus is the temporary cessation of coordinated gut motility. Some delay after abdominal surgery is expected, typically with return of bowel function within 2–4 days. Prolonged ileus is promoted by opioids, electrolyte disturbance (especially low potassium and magnesium), fluid overload, intra-abdominal sepsis and immobility. Management is supportive: correct electrolytes, avoid fluid excess, reduce opioids using multimodal analgesia, mobilise, and insert a nasogastric tube if the patient is vomiting. Look actively for a leak, collection or mechanical obstruction if ileus is prolonged or the patient is unwell.`,
        },
        {
          title: `Delirium`,
          content: `Postoperative delirium is an acute disturbance of attention and cognition with a fluctuating course. It is common in older patients, especially after emergency and hip fracture surgery, and is associated with longer stay, functional decline and higher mortality. Precipitants include pain, opioids, anticholinergic drugs, benzodiazepines, hypoxia, infection, dehydration, electrolyte disturbance, urinary retention, constipation, alcohol withdrawal, sleep deprivation and sensory impairment.

Screen with a brief tool such as the 4AT. Treat the causes, ensure adequate but not excessive analgesia, maintain hydration, mobilise, involve family members for reorientation, provide glasses and hearing aids, and avoid physical restraint. Antipsychotics such as haloperidol in small doses are reserved for severe distress or danger and should be used with senior advice.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `The principles in this lecture apply everywhere, but how they are delivered depends on the resources available. Many Nigerian hospitals face intermittent stock-outs of morphine, high costs of LMWH that patients often pay out of pocket, few compression devices, limited Doppler and CT access, and low nurse-to-patient ratios, especially at night. These constraints change methods, not standards.`,
      subsections: [
        {
          title: `Analgesia When Resources Are Limited`,
          content: `- Make regular paracetamol and NSAIDs the backbone of every regimen; they are cheap and effective and are often omitted for no reason
- Ask surgeons and anaesthetists to use long-acting local anaesthetic infiltration and simple blocks routinely; bupivacaine wound infiltration costs little and spares opioids
- Advocate through the pharmacy and drugs committee for a reliable supply of oral and injectable morphine, which is on the WHO Essential Medicines List and is cheap; regulatory barriers rather than cost are the main reason it is often unavailable
- Prefer scheduled SC morphine through an indwelling cannula over repeated painful IM pentazocine
- Prescribe analgesia before transfer to the ward so that the patient is not left without it while the drug chart is rewritten
- Teach relatives the warning signs of excessive sedation, because they are at the bedside more than any nurse can be`,
        },
        {
          title: `VTE Prevention When Resources Are Limited`,
          content: `When LMWH is unaffordable, subcutaneous UFH 5000 units every 8–12 hours is an effective and cheaper alternative, at the cost of more injections and more need to check platelets. Where stockings and pneumatic devices are not available, structured mobilisation, ankle exercises and hydration must be done deliberately and recorded. Make sure that patients discharged on extended prophylaxis understand the cost and duration in advance, and help families plan for it.

When imaging is unavailable, clinical probability assessment is more important, not less. A high-probability patient with no bleeding contraindication may need empirical anticoagulation while transfer or imaging is arranged; discuss with a senior. Bedside echocardiography and compression ultrasound performed by trained clinicians can support decisions in hospitals without CT.`,
        },
        {
          title: `Systems That Make Care Reliable`,
          content: `Individual vigilance fails at 3 a.m. Systems prevent harm:

- A preprinted postoperative order set that includes regular paracetamol, an NSAID with contraindication tick boxes, an opioid with naloxone, an antiemetic, a laxative and a VTE risk assessment box
- A VTE risk assessment completed on admission and on the first postoperative day, audited monthly
- Sedation scoring printed on the observation chart beside respiratory rate
- Daily mobilisation targets written on a board at the bedside
- A clear policy for timing heparin around epidurals and spinal anaesthesia, agreed with the anaesthetic department
- Regular audit of pain scores, VTE prophylaxis compliance and hospital-acquired VTE, fed back to the ward team

House officers are well placed to lead such audits, and they are a good first quality improvement project.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Unrelieved postoperative pain causes atelectasis, pneumonia, myocardial ischaemia, ileus, delirium, immobility and VTE, and predicts chronic postsurgical pain`,
    `Assess pain at rest and on movement with a scale the patient can use, and set functional goals rather than aiming for zero pain`,
    `Always record a sedation score with respiratory rate in patients on opioids; increasing sedation precedes respiratory depression`,
    `Multimodal analgesia with regular paracetamol, an NSAID where safe, local anaesthetic techniques and opioid as required gives better analgesia with fewer side effects`,
    `Postoperative pain is greatest early and then falls, so prescribing usually steps down the WHO ladder rather than up it`,
    `Avoid NSAIDs in hypovolaemia, rising creatinine, eGFR below 30, peptic ulcer disease, severe heart failure and NSAID-sensitive asthma`,
    `Pethidine and pentazocine are poor routine choices; codeine is contraindicated in children under 12 and after tonsillectomy in under-18s`,
    `Every opioid prescription needs an antiemetic, a laxative and naloxone written beside it; titrate naloxone in 100–200 microgram doses`,
    `Calculate the maximum dose of local anaesthetic before injecting and know how to give 20% lipid emulsion for systemic toxicity`,
    `Early mobilisation from the day of surgery is a core element of enhanced recovery, and inadequate analgesia is its commonest barrier`,
    `Assess every surgical patient for both VTE risk and bleeding risk, using a tool such as the Caprini score, and reassess after surgery`,
    `Enoxaparin 40 mg SC once daily (20 mg if creatinine clearance is below 30 mL/min) or UFH 5000 units SC every 8–12 hours are standard prophylaxis; extend LMWH to 28 days after major abdominal or pelvic cancer surgery`,
    `Wait at least 12 hours after prophylactic LMWH before neuraxial puncture or epidural catheter removal, and at least 4 hours after removal before the next dose`,
    `D-dimer is almost always raised after surgery, so suspected postoperative VTE should go straight to imaging`,
  ],

  examTips: [
    `Be able to list the systemic effects of unrelieved pain and link each to a complication; this is a favourite viva opening`,
    `Know the WHO analgesic ladder and explain why acute postoperative pain is usually managed by stepping down it`,
    `Learn the contraindications to NSAIDs and the "triple whammy" of NSAID, ACE inhibitor or ARB, and diuretic`,
    `Learn the maximum doses of lidocaine with and without adrenaline and of bupivacaine, and be able to convert percentage to mg/mL`,
    `Know the management of opioid-induced respiratory depression step by step, including naloxone dose and its short duration of action`,
    `Know Virchow's triad, how surgery produces each element, and the Caprini risk categories with matching prophylaxis`,
    `Know the timing rules for LMWH around epidural catheters and the indications for extended prophylaxis`,
    `Be ready to discuss the causes of postoperative fever by timing, including malaria in an endemic setting`,
  ],

  clinicalPearls: [
    `Ask the patient to cough before you write "pain controlled" in the notes; pain on movement is what stops recovery`,
    `A drowsy patient on morphine with a normal respiratory rate is still in danger: sedation is the early warning sign`,
    `If a patient on regular paracetamol is also receiving a combination tablet, they may be getting a paracetamol overdose`,
    `New leg weakness in a patient with an epidural is a spinal haematoma or abscess until proven otherwise; stop the infusion and call the anaesthetist immediately`,
    `Giving pentazocine to a patient already on morphine can partly reverse the morphine and make pain worse`,
    `A postoperative patient who cannot pass urine and is restless at night often has a full bladder, not delirium; scan or palpate before sedating`,
    `When heparin is withheld because of bleeding risk, write a date to reassess it; temporary contraindications too often become permanent omissions`,
    `Unexplained tachycardia, a new oxygen requirement or low-grade fever around the fifth to tenth postoperative day should prompt you to think of PE`,
  ],

  commonMistakes: [
    `Prescribing analgesia only "as required" so that patients wait in pain for a busy nurse, instead of regular simple analgesia with opioid on top`,
    `Prescribing opioids without an antiemetic, a laxative and naloxone, or without sedation monitoring`,
    `Giving NSAIDs to a dehydrated or oliguric patient, or to one taking an ACE inhibitor and diuretic, and causing acute kidney injury`,
    `Using codeine in young children or after tonsillectomy, and assuming all patients metabolise it the same way`,
    `Giving a full 400 microgram naloxone bolus to a postoperative patient, causing severe pain and cardiovascular instability, then forgetting that the naloxone wears off before the opioid`,
    `Failing to perform or document a VTE risk assessment, or stopping prophylaxis at discharge in a patient who needs 28 days`,
    `Removing an epidural catheter or giving LMWH without checking the time of the last dose against the neuraxial timing rules`,
    `Using graduated compression stockings in a patient with peripheral arterial disease or fragile skin, or applying badly fitting stockings that roll down`,
    `Sending a D-dimer to "rule out" PE on the third day after a laparotomy, then being falsely reassured or falsely alarmed`,
    `Keeping patients in bed without a surgical reason, or failing to give analgesia before physiotherapy`,
  ],

  references: [
    `Schug SA, Palmer GM, Scott DA, Alcock M, Halliwell R, Mott JF, eds. Acute Pain Management: Scientific Evidence. 5th ed. Melbourne: Australian and New Zealand College of Anaesthetists and Faculty of Pain Medicine; 2020.`,
    `Chou R, Gordon DB, de Leon-Casasola OA, et al. Management of postoperative pain: a clinical practice guideline from the American Pain Society, the American Society of Regional Anesthesia and Pain Medicine, and the American Society of Anesthesiologists. J Pain 2016;17:131–157.`,
    `Kehlet H, Jensen TS, Woolf CJ. Persistent postsurgical pain: risk factors and prevention. Lancet 2006;367:1618–1625.`,
    `World Health Organization. Cancer Pain Relief. Geneva: WHO; 1986.`,
    `Association of Anaesthetists of Great Britain and Ireland. AAGBI Safety Guideline: Management of Severe Local Anaesthetic Toxicity. London: AAGBI; 2010.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations (2018). World J Surg 2019;43:659–695.`,
    `National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018, updated 2019.`,
    `Gould MK, Garcia DA, Wren SM, et al. Prevention of VTE in nonorthopedic surgical patients: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines. Chest 2012;141(2 Suppl):e227S–e277S.`,
    `Geerts WH, Bergqvist D, Pineo GF, et al. Prevention of venous thromboembolism: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines (8th edition). Chest 2008;133(6 Suppl):381S–453S.`,
    `Caprini JA. Thrombosis risk assessment as a guide to quality patient care. Dis Mon 2005;51:70–78.`,
    `Cohen AT, Tapson VF, Bergmann JF, et al. Venous thromboembolism risk and prophylaxis in the acute hospital care setting (ENDORSE study): a multinational cross-sectional study. Lancet 2008;371:387–394.`,
    `Bergqvist D, Agnelli G, Cohen AT, et al. Duration of prophylaxis against venous thromboembolism with enoxaparin after surgery for cancer. N Engl J Med 2002;346:975–980.`,
    `Horlocker TT, Vandermeulen E, Kopp SL, et al. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine evidence-based guidelines (fourth edition). Reg Anesth Pain Med 2018;43:263–309.`,
    `National Institute for Health and Care Excellence. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158). London: NICE; 2020.`,
    `Apfel CC, Läärä E, Koivuranta M, Greim CA, Roewer N. A simplified risk score for predicting postoperative nausea and vomiting. Anesthesiology 1999;91:693–700.`,
    `Pannucci CJ, Bailey SH, Dreszer G, et al. Validation of the Caprini risk assessment model in plastic and reconstructive surgery patients. J Am Coll Surg 2011;212:105–112.`,
    `Shalhoub J, Lawton R, Hudson J, et al. Graduated compression stockings as adjuvant to pharmaco-thromboprophylaxis in elective surgical patients (GAPS study): randomised controlled trial. BMJ 2020;369:m1309.`,
    `Royal College of Obstetricians and Gynaecologists. Reducing the Risk of Venous Thromboembolism during Pregnancy and the Puerperium. Green-top Guideline No. 37a. London: RCOG; 2015.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 45-year-old man is on the ward 4 hours after an open inguinal hernia repair under spinal anaesthesia. He reports pain of 2/10 lying still but 8/10 when he tries to sit up or cough. Paracetamol 1 g 6-hourly is prescribed. What is the most appropriate next step?`,
      options: [
        `Document that pain is controlled because the resting score is low`,
        `Add a regular NSAID and an oral opioid as required, and reassess pain on movement`,
        `Prescribe IM pethidine 100 mg 4-hourly as required`,
        `Ask the anaesthetist to site an epidural catheter`,
        `Advise him to stay in bed until the pain settles`,
      ],
      correctAnswer: 1,
      explanation: `The purpose of postoperative analgesia is function: pain of 8/10 on coughing will prevent deep breathing and mobilisation, so the resting score is misleading. Adding a regular NSAID (if no contraindication) and an oral opioid as required builds a multimodal regimen. Pethidine is a poor choice because of its neurotoxic metabolite and painful IM route. An epidural is disproportionate after hernia repair. Keeping him in bed increases atelectasis and VTE risk.`,
    },
    {
      id: `q2`,
      question: `A 72-year-old woman had a laparotomy 2 days ago. She is on morphine PCA. The nurse finds she is difficult to keep awake but rousable to voice, with respiratory rate 11/min and saturation 95% on 2 L oxygen. What is the most appropriate immediate action?`,
      options: [
        `Give naloxone 400 microgram IV as a bolus`,
        `Encourage her to keep pressing the PCA button so that pain does not return`,
        `Reassure the nurse because the respiratory rate is above 10`,
        `Stop the PCA, increase observations and review the cause of sedation`,
        `Add a background infusion to the PCA so she can sleep comfortably`,
      ],
      correctAnswer: 3,
      explanation: `She has a sedation score of 2 (moderately drowsy, unable to stay awake), which is the early warning of opioid toxicity even though her respiratory rate is acceptable. Stopping the opioid, increasing monitoring and looking for causes such as renal impairment or other sedatives is correct. Naloxone is not yet needed, and a 400 microgram bolus would reverse analgesia abruptly. Reassurance ignores the warning sign, and a background infusion would worsen the risk.`,
    },
    {
      id: `q3`,
      question: `A 58-year-old man on lisinopril and furosemide has a creatinine rise from 90 to 150 micromol/L on the first day after a bowel resection. His urine output has been 20 mL/hour. Which analgesic on his chart should be stopped first?`,
      options: [
        `Diclofenac 50 mg 8-hourly`,
        `Paracetamol 1 g 6-hourly`,
        `Morphine 5 mg SC 4-hourly as required`,
        `Ondansetron 4 mg 8-hourly as required`,
        `Bupivacaine wound catheter infusion`,
      ],
      correctAnswer: 0,
      explanation: `NSAIDs reduce prostaglandin-mediated renal blood flow, and combined with an ACE inhibitor, a diuretic and hypovolaemia (the "triple whammy") they cause acute kidney injury. Diclofenac must be stopped, and fluid status assessed. Paracetamol is safe in renal impairment at normal doses. Morphine needs dose reduction if renal failure develops but is not the priority cause. Ondansetron is an antiemetic, and local anaesthetic wound infusions have no renal toxicity.`,
    },
    {
      id: `q4`,
      question: `A 6-year-old girl is to be discharged the day after adenotonsillectomy. Her mother asks for a stronger painkiller than paracetamol. Which prescription is most appropriate?`,
      options: [
        `Codeine phosphate 1 mg/kg 6-hourly with paracetamol`,
        `Tramadol drops 2 mg/kg 6-hourly`,
        `Oral morphine 200 microgram/kg 4-hourly to take at home without supervision`,
        `Pethidine 1 mg/kg IM before discharge`,
        `Regular ibuprofen 5–10 mg/kg 8-hourly with regular paracetamol`,
      ],
      correctAnswer: 4,
      explanation: `Codeine is contraindicated in children under 12 and after tonsillectomy in under-18s because ultra-rapid CYP2D6 metabolisers can develop fatal respiratory depression, particularly with obstructive sleep apnoea. Regular paracetamol with ibuprofen is effective and safe after tonsillectomy. Tramadol carries similar metabolic concerns in children and is not licensed for this use in many countries. Unsupervised oral morphine at home is unsafe, and a single pethidine dose provides no ongoing analgesia.`,
    },
    {
      id: `q5`,
      question: `A 70 kg man needs a wound infiltration with 1% lidocaine with adrenaline before excision of a large back lipoma. What is the maximum volume that may be injected?`,
      options: [
        `14 mL`,
        `21 mL`,
        `49 mL`,
        `70 mL`,
        `100 mL`,
      ],
      correctAnswer: 2,
      explanation: `Lidocaine with adrenaline has a maximum dose of about 7 mg/kg, so a 70 kg man may receive 490 mg. A 1% solution contains 10 mg/mL, giving a maximum of 49 mL. 21 mL corresponds to the plain lidocaine limit of 3 mg/kg, and 14 mL to only 2 mg/kg. 70 mL and 100 mL would exceed the safe dose and risk local anaesthetic systemic toxicity.`,
    },
    {
      id: `q6`,
      question: `During a hand operation under axillary block with 30 mL of 0.5% bupivacaine, a 60 kg woman complains of tingling lips and a metallic taste, then has a generalised seizure. Airway support and oxygen have been started. What is the most important specific treatment?`,
      options: [
        `20% lipid emulsion 1.5 mL/kg IV bolus followed by an infusion`,
        `Naloxone 400 microgram IV`,
        `Flumazenil 200 microgram IV`,
        `Dantrolene 2.5 mg/kg IV`,
        `Adrenaline 1 mg IV immediately`,
      ],
      correctAnswer: 0,
      explanation: `She received 150 mg of bupivacaine, 2.5 mg/kg, above the 2 mg/kg limit, and her symptoms are classic local anaesthetic systemic toxicity. After airway support and seizure control, 20% lipid emulsion is the specific treatment. Naloxone reverses opioids, not local anaesthetics. Flumazenil reverses benzodiazepines and could worsen seizures. Dantrolene treats malignant hyperthermia. Standard 1 mg adrenaline is not indicated before cardiac arrest, and lower adrenaline doses are advised in LAST arrests.`,
    },
    {
      id: `q7`,
      question: `A 35-year-old woman is receiving IM pentazocine 30 mg as required after a thyroidectomy. On the second day she is switched to oral morphine, but within hours of her next pentazocine injection she reports worse pain, sweating and agitation. What is the most likely explanation?`,
      options: [
        `Allergy to morphine`,
        `Developing neck haematoma`,
        `Partial antagonism of morphine by pentazocine`,
        `Hypocalcaemia from parathyroid injury`,
        `Serotonin syndrome`,
      ],
      correctAnswer: 2,
      explanation: `Pentazocine is a mixed agonist–antagonist. Given to a patient receiving a full mu agonist it can displace and partly antagonise the morphine, causing worse pain and withdrawal-like symptoms. A neck haematoma causes swelling and airway compromise, not this timing. Hypocalcaemia causes perioral tingling, cramps and tetany. Opioid allergy is rare and presents with rash or anaphylaxis. Serotonin syndrome is associated with tramadol plus serotonergic drugs, not pentazocine.`,
    },
    {
      id: `q8`,
      question: `A 50-year-old woman is having a mastectomy with axillary clearance. She asks whether anything can be done to reduce the risk of long-term pain after surgery. Which factor is most strongly associated with chronic postsurgical pain?`,
      options: [
        `Use of absorbable skin sutures`,
        `Duration of antibiotic prophylaxis`,
        `Early discharge on the first postoperative day`,
        `Use of a closed suction drain`,
        `Severe acute postoperative pain and intraoperative nerve injury`,
      ],
      correctAnswer: 4,
      explanation: `Kehlet, Jensen and Woolf identified severe acute postoperative pain, intraoperative nerve injury, preoperative pain and psychological factors as the strongest predictors of persistent postsurgical pain after operations such as mastectomy. Good acute analgesia and careful nerve handling (for example of the intercostobrachial nerve) are preventive. Suture type, antibiotic duration and drains influence wound outcomes but are not major predictors of chronic pain. Early discharge is not itself a risk factor.`,
    },
    {
      id: `q9`,
      question: `A 64-year-old man had a laparotomy for colon cancer yesterday and has a thoracic epidural infusion of bupivacaine and fentanyl. Overnight he has become unable to lift either leg, which he could do on the evening of surgery. His last enoxaparin dose was 10 hours ago. What is the most appropriate action?`,
      options: [
        `Reduce the epidural infusion rate and reassess in 4 hours`,
        `Stop the infusion, call the anaesthetist urgently and arrange emergency MRI of the spine`,
        `Remove the epidural catheter immediately at the bedside`,
        `Give the next dose of enoxaparin as scheduled`,
        `Prescribe physiotherapy to improve leg strength`,
      ],
      correctAnswer: 1,
      explanation: `New or increasing motor block after an epidural in an anticoagulated patient suggests epidural haematoma or abscess, which needs decompression within hours to save cord function. Stop the infusion, call the anaesthetist and arrange urgent MRI and neurosurgical opinion. Simply reducing the rate delays diagnosis. Removing the catheter only 10 hours after LMWH breaches the 12-hour rule and does not treat a haematoma. Further anticoagulant is dangerous, and physiotherapy misses the emergency.`,
    },
    {
      id: `q10`,
      question: `A 48-year-old woman (BMI 32) is admitted for an elective total abdominal hysterectomy lasting about 2 hours. She takes a combined oral contraceptive and has varicose veins. Using the Caprini score, what is her risk category?`,
      options: [
        `Very low`,
        `Low`,
        `Moderate`,
        `High`,
        `Cannot be determined without a thrombophilia screen`,
      ],
      correctAnswer: 3,
      explanation: `She scores 1 for age 41–60, 2 for major surgery over 45 minutes, 1 for BMI over 25, 1 for oral contraceptive use and 1 for varicose veins, a total of six points; a score of 5 or more is high risk, calling for pharmacological plus mechanical prophylaxis. Very low, low and moderate categories correspond to scores of 0, 1–2 and 3–4, and thrombophilia screening is not required to calculate the score.`,
    },
    {
      id: `q11`,
      question: `A 66-year-old man had an anterior resection for rectal cancer and is ready for discharge on the sixth postoperative day. He is walking well and has received enoxaparin 40 mg daily. What is the recommended plan for VTE prophylaxis?`,
      options: [
        `Stop enoxaparin because he is fully mobile`,
        `Switch to aspirin 75 mg daily for 6 weeks`,
        `Continue graduated compression stockings only`,
        `Continue enoxaparin until the outpatient review in 3 months`,
        `Continue enoxaparin to complete 28 days after surgery`,
      ],
      correctAnswer: 4,
      explanation: `After major abdominal or pelvic cancer surgery, guidelines including NICE NG89 and ACCP recommend extended LMWH prophylaxis for 28 days, supported by ENOXACAN II, because the hypercoagulable state persists after discharge. Stopping at discharge because he is mobile ignores the cancer-related risk. Aspirin is not the recommended agent after cancer surgery. Stockings alone are inadequate in a high-risk patient, and 3 months of prophylaxis is longer than recommended.`,
    },
    {
      id: `q12`,
      question: `A 55-year-old man has an epidural catheter after an open nephrectomy. His last prophylactic enoxaparin 40 mg was given at 08:00, and the anaesthetist plans to remove the catheter today. What is the earliest safe time for removal, and the earliest for the next enoxaparin dose?`,
      options: [
        `Remove at 20:00 and give the next dose no earlier than 00:00`,
        `Remove at 10:00 and give the next dose at 12:00`,
        `Remove at 14:00 and give the next dose immediately`,
        `Remove at 08:00 the next day and give the next dose 24 hours later`,
        `Remove at any time because prophylactic doses carry no risk`,
      ],
      correctAnswer: 0,
      explanation: `ASRA guidance requires at least 12 hours after a prophylactic LMWH dose before neuraxial catheter removal and at least 4 hours after removal before the next dose. Removal at 20:00 and the next dose from 00:00 meets both. Removal at 10:00 or 14:00 is too early and raises the risk of spinal haematoma. Waiting 24 hours is the rule for therapeutic doses and unnecessarily delays prophylaxis. Prophylactic doses do carry risk.`,
    },
    {
      id: `q13`,
      question: `A 70-year-old man with type 2 diabetes and absent foot pulses is admitted for an above-knee amputation for an infected, non-reconstructable ischaemic foot. Which VTE prophylaxis is most appropriate after surgery?`,
      options: [
        `Thigh-length graduated compression stockings on both legs`,
        `Intermittent pneumatic compression on both legs`,
        `No prophylaxis because the limb has been amputated`,
        `Subcutaneous LMWH, without compression devices because of his arterial disease`,
        `Aspirin 75 mg daily alone`,
      ],
      correctAnswer: 3,
      explanation: `Major amputation in an elderly patient with infection is high VTE risk, so pharmacological prophylaxis with LMWH is indicated, adjusted for renal function. Peripheral arterial disease is a contraindication to compression stockings and pneumatic devices, which can cause pressure necrosis of the remaining limb and stump. Amputation does not remove the risk, because the contralateral leg and pelvic veins remain. Aspirin alone is not recommended for non-orthopaedic high-risk surgical prophylaxis.`,
    },
    {
      id: `q14`,
      question: `A 60-year-old woman has been receiving unfractionated heparin 5000 units SC 8-hourly since a hip fracture fixation 8 days ago. Her platelet count has fallen from 260 to 95 x 10^9/L and her left leg is newly swollen. What is the most appropriate management?`,
      options: [
        `Transfuse platelets and continue heparin`,
        `Switch to enoxaparin 40 mg daily`,
        `Stop all heparin and start a non-heparin anticoagulant on haematology advice`,
        `Start warfarin immediately and stop heparin`,
        `Stop heparin and give no anticoagulation until the platelets recover`,
      ],
      correctAnswer: 2,
      explanation: `A fall in platelets of more than 50% 5–10 days after starting heparin, with new thrombosis, gives a high 4Ts probability of heparin-induced thrombocytopenia. All heparin must stop and a non-heparin anticoagulant such as fondaparinux or argatroban be started, because HIT is prothrombotic. LMWH cross-reacts with the antibodies. Platelet transfusion may worsen thrombosis. Warfarin started during acute HIT can cause venous limb gangrene, and no anticoagulation leaves the thrombosis untreated.`,
    },
    {
      id: `q15`,
      question: `On the fourth day after a laparotomy for perforated typhoid, a 30-year-old man becomes breathless with heart rate 118/min and saturation 89% on air. His calves look normal. The registrar asks whether a D-dimer should be sent first. What is the best response?`,
      options: [
        `Yes, because a normal D-dimer would exclude PE`,
        `No, because D-dimer is almost always raised after surgery, so proceed to imaging`,
        `Yes, because a raised D-dimer confirms PE and allows treatment`,
        `No, because PE cannot occur when the calves are normal`,
        `No, because a young man is too low risk for PE`,
      ],
      correctAnswer: 1,
      explanation: `D-dimer is sensitive but not specific; after major surgery and in infection it is almost always raised, so it neither excludes nor confirms PE here. With a likely Wells score (recent surgery, tachycardia, PE the leading diagnosis), CT pulmonary angiography is the appropriate test, with interim anticoagulation considered after surgical discussion. Normal calves do not exclude PE because most DVTs are clinically silent, and age does not protect a recently operated, septic patient.`,
    },
    {
      id: `q16`,
      question: `A 40-year-old woman develops a confirmed proximal DVT on the third day after a laparoscopic cholecystectomy. Her renal function is normal and there is no bleeding. Which treatment plan is most appropriate?`,
      options: [
        `Prophylactic enoxaparin 40 mg daily for 6 weeks`,
        `Aspirin 300 mg daily for 3 months`,
        `Therapeutic anticoagulation, for example enoxaparin 1.5 mg/kg daily overlapped with warfarin (target INR 2–3) or a DOAC, for 3 months`,
        `Insertion of an inferior vena cava filter without anticoagulation`,
        `Bed rest with the leg elevated until the swelling settles`,
      ],
      correctAnswer: 2,
      explanation: `A provoked proximal DVT after surgery should be treated with therapeutic anticoagulation for about 3 months, using LMWH bridged to warfarin with a target INR of 2–3 or a direct oral anticoagulant. Prophylactic doses are inadequate for established thrombosis, and aspirin is not a treatment for DVT. IVC filters are reserved for patients who cannot be anticoagulated. Prolonged bed rest does not treat thrombosis and adds further immobility.`,
    },
    {
      id: `q17`,
      question: `A 34-year-old woman had a caesarean section under spinal anaesthesia 6 hours ago. She is breastfeeding and her pain is 6/10 on movement despite regular paracetamol. She has no renal disease or asthma. Which addition is most appropriate?`,
      options: [
        `Codeine 60 mg 6-hourly`,
        `Tramadol 100 mg 6-hourly`,
        `Pethidine 100 mg IM 4-hourly`,
        `Pentazocine 60 mg IM 4-hourly`,
        `Regular ibuprofen 400 mg 8-hourly with oral morphine as required`,
      ],
      correctAnswer: 4,
      explanation: `After delivery, NSAIDs are compatible with breastfeeding and very effective after caesarean section, and small doses of oral morphine as required are acceptable with infant observation. Codeine is advised against in breastfeeding mothers because ultra-rapid metabolisers can pass enough morphine to the baby to cause harm, and tramadol is best avoided for similar reasons. Pethidine accumulates in the neonate, and pentazocine causes dysphoria and has a ceiling effect.`,
    },
    {
      id: `q18`,
      question: `A 22-year-old man with sickle cell anaemia (HbSS) has had an open appendicectomy. On the first postoperative day his pain is 8/10 and he is reluctant to breathe deeply. His saturation is 94% on air. Which plan best reduces his risk of acute chest syndrome?`,
      options: [
        `Restrict fluids to avoid pulmonary oedema and give pethidine as required`,
        `Provide regular multimodal analgesia, oxygen, adequate hydration, incentive spirometry and early mobilisation`,
        `Keep him in bed for 48 hours to rest and give diazepam for anxiety`,
        `Give pentazocine as required and avoid any opioid on a regular basis`,
        `Transfuse 4 units of blood immediately`,
      ],
      correctAnswer: 1,
      explanation: `Postoperative pain and hypoventilation in sickle cell disease can trigger acute chest syndrome. Adequate regular analgesia, oxygen to maintain saturation, hydration, incentive spirometry and early mobilisation address the causes. Fluid restriction promotes sickling, and pethidine is avoided because norpethidine lowers the seizure threshold. Bed rest and benzodiazepines worsen hypoventilation. Pentazocine gives limited analgesia. Large unplanned transfusions risk hyperviscosity and should be guided by haematology.`,
    },
    {
      id: `q19`,
      question: `A 78-year-old woman is restless and pulling at her drip at 02:00 on the first night after a hemiarthroplasty for a hip fracture. She has not passed urine since returning from theatre 8 hours ago and is on regular morphine. What should be done first?`,
      options: [
        `Examine for a palpable bladder and scan or catheterise if retention is present`,
        `Give haloperidol 5 mg IM`,
        `Give an additional dose of morphine for agitation`,
        `Apply wrist restraints to protect the drip`,
        `Give furosemide 40 mg IV to increase urine output`,
      ],
      correctAnswer: 0,
      explanation: `Acute urinary retention after spinal anaesthesia and opioids is a common and reversible cause of postoperative agitation and delirium in the elderly. Palpation or a bladder scan, followed by catheterisation, may resolve the restlessness. Haloperidol and restraints treat the behaviour without the cause, and restraints worsen delirium. More morphine may worsen both retention and confusion. Furosemide in an obstructed bladder increases pain and does nothing for retention.`,
    },
    {
      id: `q20`,
      question: `A 29-year-old non-smoking woman with a history of motion sickness is scheduled for a laparoscopic gynaecological procedure and will need postoperative opioids. According to the simplified Apfel score, what is her approximate risk of postoperative nausea and vomiting without prophylaxis?`,
      options: [
        `10%`,
        `20%`,
        `40%`,
        `80%`,
        `100%`,
      ],
      correctAnswer: 3,
      explanation: `The simplified Apfel score counts female sex, non-smoking status, history of PONV or motion sickness, and postoperative opioid use. She has all four factors, giving an approximate risk of 80%. Scores of 0, 1 and 2 correspond to about 10%, 20% and 40%, and 3 factors to about 60%. No score predicts 100%. Patients at this level of risk should receive combination antiemetic prophylaxis from different drug classes.`,
    },
    {
      id: `q21`,
      question: `A 68-year-old man is on the third postoperative day after an open cholecystectomy. He is lying flat in bed, has a urinary catheter, two drips and a drain, pain 7/10 on movement, and has not yet sat out. He has crackles at both lung bases. What is the most effective single intervention to promote his recovery today?`,
      options: [
        `Prescribe broad-spectrum antibiotics for pneumonia`,
        `Order daily chest X-rays to monitor the bases`,
        `Keep him in bed until the crackles clear`,
        `Optimise analgesia, remove unneeded lines and catheter, and set a written goal to sit out and walk`,
        `Start nebulised salbutamol 4-hourly`,
      ],
      correctAnswer: 3,
      explanation: `His basal crackles most likely reflect atelectasis from immobility and pain-limited breathing. Better analgesia, removal of tethering tubes, and a specific mobilisation target address the cause and reduce pneumonia, VTE and deconditioning. Antibiotics are not indicated without evidence of infection, and daily X-rays add cost without changing management. Bed rest worsens atelectasis, and salbutamol treats bronchospasm, which he does not have.`,
    },
    {
      id: `q22`,
      question: `A 42-year-old woman has had a free flap breast reconstruction. The surgeon has asked for prophylactic LMWH to be started the morning after surgery, but at 22:00 on the day of surgery the nurse reports a slowly enlarging haematoma at the donor site. What is the most appropriate plan for VTE prophylaxis tonight?`,
      options: [
        `Give a therapeutic dose of LMWH now to protect the flap from thrombosis`,
        `Apply intermittent pneumatic compression to the legs and defer LMWH pending surgical review of the bleeding`,
        `Give prophylactic LMWH as soon as possible regardless of the haematoma`,
        `Give no VTE prophylaxis of any kind for the rest of the admission`,
        `Give aspirin 300 mg to prevent both flap failure and VTE`,
      ],
      correctAnswer: 1,
      explanation: `Active bleeding is a contraindication to pharmacological prophylaxis, and the surgeon needs to review a haematoma, which may need evacuation. Mechanical prophylaxis has no bleeding risk and protects her in the meantime; LMWH can be started once haemostasis is secure. Therapeutic or early LMWH or aspirin could worsen bleeding. Abandoning all prophylaxis is wrong because bleeding contraindications are usually temporary and must be reassessed daily.`,
    },
    {
      id: `q23`,
      question: `A 76-year-old man weighing 50 kg with an estimated creatinine clearance of 25 mL/min needs VTE prophylaxis after an emergency laparotomy. His platelets are 210 x 10^9/L. Which prescription is most appropriate?`,
      options: [
        `Enoxaparin 40 mg SC twice daily`,
        `Enoxaparin 1 mg/kg SC twice daily`,
        `Fondaparinux 2.5 mg SC daily without dose review`,
        `No pharmacological prophylaxis because of renal impairment`,
        `Enoxaparin 20 mg SC daily or unfractionated heparin 5000 units SC 12-hourly`,
      ],
      correctAnswer: 4,
      explanation: `LMWH accumulates in renal impairment, so with creatinine clearance below 30 mL/min enoxaparin is reduced to 20 mg daily, or UFH, which is not renally cleared, is used. Twice-daily 40 mg and 1 mg/kg twice daily are high-dose and therapeutic regimens with major bleeding risk. Fondaparinux is cleared renally and needs caution at this level of function. Renal impairment is not a reason to omit prophylaxis in a high-risk surgical patient.`,
    },
    {
      id: `q24`,
      question: `A 38-year-old woman on the eighth day after an abdominal hysterectomy suddenly collapses on the ward. Her blood pressure is 70/40 mmHg, heart rate 130/min and saturation 82% on high-flow oxygen. Bedside echocardiography shows a dilated right ventricle. CT is not immediately available. What is the most appropriate treatment?`,
      options: [
        `Systemic thrombolysis after rapid senior discussion of bleeding risk, with resuscitation`,
        `Prophylactic enoxaparin 40 mg SC`,
        `Oral rivaroxaban 15 mg twice daily`,
        `Insertion of an IVC filter as the first measure`,
        `Wait for CT pulmonary angiography the next morning`,
      ],
      correctAnswer: 0,
      explanation: `This is high-risk (massive) PE with shock and right ventricular dilatation. Systemic thrombolysis is the treatment of choice unless contraindicated; surgery 8 days ago is a relative contraindication, so the decision is made quickly with seniors, and embolectomy or catheter therapy considered if available. Prophylactic LMWH and oral rivaroxaban are inadequate for haemodynamic collapse. An IVC filter does not remove the clot obstructing the pulmonary arteries, and waiting for CT risks death.`,
    },
    {
      id: `q25`,
      question: `A 47-year-old woman with no allergies is febrile at 38.6 °C on the sixth day after a mastectomy in a Nigerian teaching hospital. The wound looks clean, the chest is clear, the calves are soft, the urine dipstick is negative and the cannula site is normal. She complains of headache and rigors. Which investigation should be done next?`,
      options: [
        `CT pulmonary angiography`,
        `Wound swab culture`,
        `Blood film or rapid diagnostic test for malaria, with blood cultures`,
        `Doppler ultrasound of both legs`,
        `Serum procalcitonin alone`,
      ],
      correctAnswer: 2,
      explanation: `In a malaria-endemic setting, fever with headache and rigors and no surgical source must prompt testing for malaria, alongside blood cultures for bacteraemia. A wound swab of a clean wound is unhelpful. CTPA and Doppler ultrasound are appropriate when there are features of VTE, which are absent here. Procalcitonin alone does not identify the source and cannot diagnose malaria, so it would not change immediate management.`,
    },
  ],
};

export default article;
