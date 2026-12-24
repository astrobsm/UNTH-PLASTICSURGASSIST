import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Gastrointestinal Bleeding: Upper and Lower Gastrointestinal Haemorrhage`,

  overview: `Acute gastrointestinal (GI) bleeding is one of the commonest emergencies seen by general surgeons, physicians and emergency teams, and one of the few in which a junior doctor's actions in the first hour decide whether the patient lives. It ranges from a single episode of coffee-ground vomiting in a young man who can safely go home, to torrential haematemesis from oesophageal varices or a posterior duodenal ulcer eroding the gastroduodenal artery, to a frail elderly woman passing maroon clots from diverticular disease while taking an anticoagulant. The same principles apply across this range: recognise shock early, resuscitate with judgement rather than reflex, stratify risk with validated scores, find the source with the right test at the right time, stop the bleeding with the least invasive effective method, and prevent it from happening again.

Practice has changed a great deal in the last two decades. Randomised trials have shown that a restrictive transfusion strategy saves lives, that tranexamic acid does not help and may harm, that endoscopy within 24 hours is as good as a rush to the endoscopy suite in the middle of the night for most non-variceal bleeds, that pre-emptive TIPS improves survival in high-risk variceal bleeding, and that CT angiography and catheter embolisation have largely displaced blind surgical resection for lower GI haemorrhage. Surgery has moved from first-line treatment to rescue therapy, but when it is needed it is needed urgently, and the surgeon must know exactly what to do once the abdomen is open.

In Nigeria and much of West Africa, the context differs. Oesophageal varices from hepatitis B and C related cirrhosis and from schistosomal periportal fibrosis make a larger contribution to upper GI bleeding than in Western series; non-prescription NSAID use and Helicobacter pylori infection are widespread; colorectal cancer and haemorrhoids figure prominently in lower GI bleeding; and typhoid ileal ulceration, amoebic colitis and intestinal tuberculosis remain on the differential diagnosis. Out-of-hours endoscopy, interventional radiology, blood components and intensive care beds are not always available. This lecture therefore covers the modern evidence and also the clinical judgement and surgical skills that must replace technology when technology is absent. It is written for final-year students who need a safe, structured approach, and for senior residents preparing for the WACS and NPMCN Part II examinations who need the depth to defend their decisions.`,

  learningObjectives: [
    `Define upper, lower and small bowel GI bleeding using the anatomical landmarks currently accepted, and distinguish haematemesis, coffee-ground vomitus, melaena and haematochezia, explaining what each implies about the source and rate of bleeding.`,
    `Describe the epidemiology and causes of upper and lower GI bleeding globally and in Nigeria, and classify them by site, mechanism and age group.`,
    `Assess and resuscitate a patient with acute GI bleeding using a structured approach, including restrictive transfusion thresholds, management of anticoagulants and antiplatelet drugs, and avoidance of harmful interventions such as tranexamic acid.`,
    `Calculate and interpret the Glasgow-Blatchford, Rockall, AIMS65 and Oakland scores, and use them to decide on discharge, timing of endoscopy and level of care.`,
    `Select and interpret investigations including endoscopy with the Forrest classification, CT angiography, catheter angiography, red cell scintigraphy, capsule endoscopy and Meckel scan.`,
    `Outline the endoscopic, pharmacological, radiological and surgical management of non-variceal upper GI bleeding, including the operative technique for a bleeding duodenal and gastric ulcer.`,
    `Manage acute variceal haemorrhage according to current consensus, including vasoactive drugs, antibiotic prophylaxis, band ligation, balloon tamponade, pre-emptive and rescue TIPS, and surgical options for non-cirrhotic portal hypertension.`,
    `Manage acute lower GI and small bowel bleeding, state the indications for surgery, and adapt management to children, the elderly, pregnant women and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, Terminology and Epidemiology`,
      content: `GI bleeding is classified by the anatomical site of the source, because the site determines the likely causes, the first investigation and the treatment.`,
      subsections: [
        {
          title: `Anatomical definitions`,
          content: `- **Upper GI bleeding (UGIB)** arises proximal to the duodenojejunal flexure (ligament of Treitz): oesophagus, stomach and duodenum.
- **Small bowel bleeding** arises between the ligament of Treitz and the ileocaecal valve. The older term "obscure GI bleeding" is now reserved for bleeding with no source found after upper endoscopy, colonoscopy and small bowel evaluation (American College of Gastroenterology, 2015).
- **Lower GI bleeding (LGIB)** arises distal to the ileocaecal valve: colon, rectum and anus. Many older texts define LGIB as anything distal to the ligament of Treitz; examiners accept either if you state your definition.
- **Overt bleeding** is visible (haematemesis, melaena, haematochezia). **Occult bleeding** is detected only by faecal occult blood testing or iron deficiency anaemia.
- **Acute bleeding** presents over hours to days; **chronic bleeding** presents as iron deficiency anaemia or intermittent small losses.`,
        },
        {
          title: `Clinical terms that localise the bleed`,
          content: `| Term | Meaning | Usual source | Implication |
|---|---|---|---|
| Haematemesis | Vomiting of fresh red blood or clots | Proximal to the ligament of Treitz | Active, often brisk bleeding |
| Coffee-ground vomitus | Vomit of blood altered by gastric acid | Upper GI tract | Slower or stopped bleeding; overcalled at the bedside |
| Melaena | Black, tarry, sticky, offensive stool | Usually upper GI; can be small bowel or right colon | About 50–100 mL of blood in the upper GI tract, with several hours of transit |
| Haematochezia | Fresh or maroon blood per rectum | Usually colon or anorectum | From an upper source only if bleeding is massive with rapid transit |
| Occult bleeding | Positive faecal test or iron deficiency | Anywhere | Investigate as chronic blood loss |

Roughly one in ten to one in seven patients presenting with severe haematochezia has an upper GI source, usually a brisk duodenal ulcer bleed, and these patients are almost always shocked. This is why the haemodynamically unstable patient with fresh rectal bleeding must have the upper GI tract excluded before anyone operates on the colon.`,
        },
        {
          title: `Global epidemiology`,
          content: `- The annual incidence of acute UGIB in high-income countries is commonly quoted at about 50–150 per 100,000 adults, higher in deprived populations and the elderly. The incidence of peptic ulcer bleeding has fallen as Helicobacter pylori prevalence has declined and PPI use has risen, while bleeding related to NSAIDs, aspirin and anticoagulants has risen in older people.
- In the 2007 UK national audit of UGIB, overall mortality was about 10%, and was much higher in patients who bled while already in hospital for another reason than in those admitted because of the bleed.
- Acute LGIB is somewhat less common than UGIB in Western series and predominantly affects the elderly. In the UK national audit of LGIB the in-hospital mortality was low, about 3–4%, and most deaths were related to comorbidity rather than exsanguination.
- Most deaths in GI bleeding are not from blood loss itself but from decompensation of cardiac, respiratory, renal or hepatic disease. This is why comorbidity features in every risk score.`,
        },
        {
          title: `Nigerian and West African picture`,
          content: `Published Nigerian endoscopy series from teaching hospitals consistently report peptic ulcer disease, oesophageal varices, gastritis and erosive duodenitis, and gastric cancer as the leading causes of UGIB. Compared with Western data, varices account for a larger proportion of cases, reflecting the high prevalence of chronic hepatitis B and C, alcohol-related liver disease, and schistosomal periportal fibrosis in endemic areas. A notable proportion of patients in some series have no lesion found, partly because endoscopy is often delayed beyond the window in which lesions are visible.

For LGIB, Nigerian colonoscopy series commonly identify haemorrhoids, colorectal cancer, colonic polyps, and colitis (infective, amoebic, and inflammatory bowel disease) as the leading findings. Diverticular disease and angiodysplasia are seen increasingly in older urban patients but appear less dominant than in Western series. Colorectal cancer in Nigeria often presents at a younger age and at a later stage, so any adult with rectal bleeding deserves a full colonic evaluation and not a casual diagnosis of "piles". Precise local incidence figures are not available from population-based studies, and published proportions vary widely between centres.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Pathophysiology`,
      content: `A surgeon who is going to under-run a bleeding duodenal ulcer or ligate a bleeding vessel must know the arterial anatomy, and every clinician must understand how the body responds to haemorrhage.`,
      subsections: [
        {
          title: `Arterial supply relevant to bleeding`,
          content: `- **Stomach**: left and right gastric arteries along the lesser curve (the left gastric is the commonest culprit in a high lesser-curve ulcer), right and left gastroepiploic arteries along the greater curve, and short gastric arteries to the fundus.
- **Duodenum**: the **gastroduodenal artery** (GDA), a branch of the common hepatic artery, runs behind the first part of the duodenum. A posterior duodenal bulb ulcer erodes it and produces some of the most dangerous bleeding in surgery. The GDA gives off the superior pancreaticoduodenal and right gastroepiploic arteries, and receives collateral flow from below, so ligation must control it above, below and the transverse pancreatic branch medially.
- **Colon**: the superior mesenteric artery supplies the caecum to the distal transverse colon (ileocolic, right colic, middle colic); the inferior mesenteric artery supplies the left colon and upper rectum. Selective catheterisation of these vessels is the basis of mesenteric angiography and embolisation.
- **Rectum and anus**: superior, middle and inferior rectal arteries, with a rich submucosal plexus. Haemorrhoids are cushions of vascular tissue, so bleeding is bright red arterial blood.`,
        },
        {
          title: `Portal venous system and varices`,
          content: `The portal vein is formed behind the neck of the pancreas by the union of the superior mesenteric and splenic veins. When portal pressure rises, blood is diverted through portosystemic collaterals: at the gastro-oesophageal junction (left gastric vein to oesophageal veins, forming oesophageal and gastric varices), at the anorectal junction (rectal varices), at the umbilicus (caput medusae), and retroperitoneally. A hepatic venous pressure gradient (HVPG) of 10 mmHg or more defines clinically significant portal hypertension, and varices are at risk of bleeding when the HVPG reaches about 12 mmHg. Variceal wall tension, not just pressure, determines rupture: large varices with thin walls and red signs on endoscopy are the most dangerous.

In non-cirrhotic portal hypertension, such as hepatosplenic schistosomiasis (Schistosoma mansoni) or extrahepatic portal vein obstruction in children, liver synthetic function is usually preserved. These patients tolerate bleeding and surgery much better than cirrhotic patients, which changes the surgical options available.`,
        },
        {
          title: `Physiology of haemorrhage`,
          content: `Acute blood loss triggers a sympathetic response with tachycardia, peripheral vasoconstriction and increased myocardial contractility, followed by activation of the renin–angiotensin–aldosterone system and release of antidiuretic hormone. Transcapillary refill moves interstitial fluid into the circulation over hours, which is why the **initial haemoglobin can be normal** in a patient who has lost a third of the blood volume: haemodilution takes time and is accelerated by intravenous fluids.

Elderly patients and those taking beta-blockers or calcium channel blockers may not mount a tachycardia, and young patients may maintain a near-normal blood pressure until they have lost 30–40% of their volume and then collapse suddenly. A **shock index** (heart rate divided by systolic blood pressure) above 1 is a simple bedside marker of significant haemodynamic compromise.

The raised blood urea in UGIB results from digestion and absorption of blood protein in the small intestine together with reduced renal perfusion. A urea disproportionately raised relative to creatinine therefore supports an upper source, but it is neither sensitive nor specific enough to replace endoscopy.`,
        },
        {
          title: `Pathophysiology of peptic ulcer bleeding`,
          content: `Peptic ulcers bleed when they erode a submucosal or serosal artery. Bleeding stops through vasoconstriction, platelet plug formation and fibrin clot, a process impaired by gastric acid: pepsin lyses clot and platelet aggregation fails when the pH falls below about 6, which is the rationale for high-dose acid suppression after endoscopic haemostasis. Larger vessels (over about 2 mm) at the base of large posterior duodenal or high lesser-curve gastric ulcers are less amenable to endoscopic control and more likely to rebleed.`,
        },
      ],
    },
    {
      title: `Causes and Classification`,
      content: `Causes are best learned by site and then by frequency, and the differential must always be adapted to the patient's age, drug history and background.`,
      subsections: [
        {
          title: `Causes of upper GI bleeding`,
          content: `| Cause | Approximate share in Western series | Key features |
|---|---|---|
| Peptic ulcer (duodenal more than gastric) | 30–50% | H. pylori, NSAIDs, aspirin; epigastric pain may be absent |
| Oesophagitis, gastritis, duodenitis (erosive) | 10–25% | Usually minor bleeding; NSAIDs, alcohol, reflux |
| Oesophagogastric varices | About 10% (higher in Nigeria) | Chronic liver disease, schistosomiasis; high mortality |
| Mallory-Weiss tear | 5–10% | Haematemesis after retching or vomiting; usually self-limiting |
| Upper GI malignancy | 2–5% | Gastric cancer, oesophageal cancer, lymphoma, GIST |
| Vascular lesions | Under 5% | Dieulafoy lesion, angioectasia, gastric antral vascular ectasia (GAVE) |
| Rare causes | Uncommon | Aortoenteric fistula, haemobilia, haemosuccus pancreaticus, Cameron lesions |
| No lesion found | Variable | Late endoscopy, healed lesion, missed Dieulafoy |

Shares differ between centres and with time; use them as a guide to likelihood rather than as fixed figures.`,
        },
        {
          title: `Causes of lower GI bleeding`,
          content: `| Cause | Typical patient | Characteristic bleeding |
|---|---|---|
| Diverticular disease | Older adult | Sudden, painless, large-volume, usually stops spontaneously; right-sided diverticula bleed disproportionately |
| Haemorrhoids and anal fissure | Any adult | Bright red, on paper or dripping into the pan; fissure is painful |
| Colorectal cancer and polyps | Adult, younger in Nigeria | Usually low-volume, mixed with stool, with change in bowel habit or anaemia |
| Colitis: ischaemic, infective, inflammatory, radiation | Varies | Bloody diarrhoea, often with pain |
| Angiodysplasia | Elderly, right colon | Recurrent, low-volume, iron deficiency; associated with aortic stenosis (Heyde syndrome) |
| Post-polypectomy bleeding | Recent colonoscopy | Immediate or delayed up to about two weeks |
| Rectal varices, solitary rectal ulcer, stercoral ulcer | Varies | Context-dependent |
| Upper GI source | Shocked patient | Massive haematochezia with rapid transit |

In tropical practice, add **amoebic colitis** (bloody diarrhoea, flask-shaped ulcers), **typhoid enteritis** (ileal ulcer bleeding in the second to third week of illness), **intestinal tuberculosis** (ileocaecal), and **schistosomal colonic polyps**.`,
        },
        {
          title: `Small bowel and unusual sources`,
          content: `- **Under 40 years**: small bowel tumours (GIST, neuroendocrine tumour, lymphoma), Meckel's diverticulum, Crohn's disease, Dieulafoy lesion, polyposis syndromes.
- **Over 40 years**: angioectasia, NSAID enteropathy, small bowel tumours.
- **Aortoenteric fistula**: usually between an aortic graft or aneurysm and the third or fourth part of the duodenum. A small "herald bleed" often precedes exsanguination by hours to weeks. Any patient with a previous aortic graft and GI bleeding has an aortoenteric fistula until proved otherwise.
- **Haemobilia**: bleeding into the biliary tree after liver trauma, liver biopsy, hepatic artery aneurysm or tumour. Quincke's triad: right upper quadrant pain, jaundice and GI bleeding.
- **Haemosuccus pancreaticus**: bleeding from a pseudoaneurysm (often splenic artery) into the pancreatic duct, usually after pancreatitis.
- **Systemic causes**: coagulopathy, thrombocytopenia, uraemic platelet dysfunction, viral haemorrhagic fevers such as Lassa fever (relevant in parts of Nigeria, with infection control implications), and anticoagulant overdose.`,
        },
      ],
    },
    {
      title: `Clinical Assessment`,
      content: `The history and examination must answer four questions quickly: how much has the patient bled, is the patient still bleeding, where is the blood coming from, and what is the patient's physiological reserve.`,
      subsections: [
        {
          title: `History`,
          content: `1. Nature of bleeding: haematemesis, coffee grounds, melaena or fresh blood; volume, number of episodes and timing; syncope or near-syncope (a marker of significant loss).
2. Preceding events: retching before haematemesis suggests Mallory-Weiss tear; epigastric pain suggests peptic ulcer; weight loss and dysphagia suggest malignancy; change in bowel habit suggests colorectal cancer.
3. Drug history: NSAIDs (including over-the-counter and herbal mixtures that may contain them), aspirin, clopidogrel and other P2Y12 inhibitors, warfarin, direct oral anticoagulants (DOACs), SSRIs, corticosteroids, and alcohol intake.
4. Liver disease: known cirrhosis, hepatitis B or C, previous jaundice, alcohol, schistosomiasis exposure (farming, fishing, swimming in fresh water), previous variceal bleeding.
5. Previous surgery: aortic graft, gastric surgery (marginal ulcer), recent polypectomy, recent liver biopsy.
6. Comorbidity: ischaemic heart disease, heart failure, chronic kidney disease, malignancy. These drive mortality more than the bleed itself.`,
        },
        {
          title: `Examination`,
          content: `- Vital signs: pulse, blood pressure (including a postural drop if the patient is stable enough), respiratory rate, oxygen saturation, temperature, capillary refill, conscious level and urine output.
- Pallor, cold peripheries, sweating and confusion indicate shock.
- Stigmata of chronic liver disease: jaundice, spider naevi, palmar erythema, gynaecomastia, ascites, splenomegaly, caput medusae, flapping tremor (hepatic encephalopathy).
- Abdominal examination for tenderness, masses, hepatosplenomegaly, and peritonitis (a perforated ulcer can coexist with bleeding).
- **Digital rectal examination is mandatory** to confirm melaena or fresh blood and to feel for a low rectal tumour. Follow with proctoscopy for anorectal sources.
- Skin and mucosae for telangiectasia (hereditary haemorrhagic telangiectasia), pigmented lip freckles (Peutz-Jeghers syndrome), purpura (coagulopathy), and features of connective tissue disease.`,
        },
        {
          title: `Estimating blood loss and severity`,
          content: `| Class | Blood loss (adult) | Heart rate | Blood pressure | Mental state |
|---|---|---|---|---|
| I | Up to 15% (under 750 mL) | Normal | Normal | Slightly anxious |
| II | 15–30% (750–1500 mL) | Raised | Normal; pulse pressure narrowed | Anxious |
| III | 30–40% (1500–2000 mL) | Markedly raised | Reduced | Confused |
| IV | Over 40% (over 2000 mL) | Very high or bradycardic | Severely reduced | Lethargic |

This ATLS-derived table is a teaching aid, not a precise tool, and it underestimates loss in the elderly and in patients on rate-controlling drugs. **Severe bleeding** in practice means shock, a fall in haemoglobin of 20 g/L or more, or a need for two or more units of blood.`,
        },
        {
          title: `Nasogastric aspiration`,
          content: `Routine nasogastric aspiration is not recommended. A bloody aspirate supports an upper source, but a clear aspirate does not exclude one, since a duodenal ulcer may bleed beyond a closed pylorus. Insertion is uncomfortable, may provoke vomiting and aspiration, and does not change the decision to perform endoscopy. A nasogastric tube may still be useful to empty the stomach before endoscopy in some centres, but intravenous erythromycin is a better tool for that purpose.`,
        },
      ],
    },
    {
      title: `Initial Resuscitation`,
      content: `Resuscitation comes before investigation. The bleeding patient dies from hypovolaemia, aspiration, myocardial ischaemia and coagulopathy, all of which are preventable in the first hour.`,
      subsections: [
        {
          title: `Airway, breathing and circulation`,
          content: `1. Call for help early, involving the senior surgeon, gastroenterologist or endoscopist, and anaesthetist for any shocked patient.
2. Protect the airway. Patients with massive haematemesis, a depressed conscious level or hepatic encephalopathy should be intubated before endoscopy to prevent aspiration. Position the patient on the side if vomiting.
3. Give oxygen to maintain saturation in the normal range.
4. Insert two large-bore (14–16 gauge) peripheral cannulae. Take blood for full blood count, urea and electrolytes, creatinine, liver function tests, clotting screen, and group and cross-match (four to six units for severe bleeding).
5. Give warmed crystalloid in measured boluses to restore perfusion, while blood is obtained. Avoid large volumes of crystalloid: they dilute clotting factors, cause hypothermia and may increase portal pressure in variceal bleeding. The aim is restoration of adequate perfusion (improving conscious level, capillary refill and urine output), not a normal blood pressure at any cost. Permissive hypotension is borrowed from trauma practice and has not been tested in GI bleeding; it is not appropriate in the elderly, in ischaemic heart disease or with head injury, so use it with caution and only as a short bridge to haemostasis.
6. Insert a urinary catheter in shocked patients and aim for a urine output of at least 0.5 mL/kg/h.
7. Monitor pulse, blood pressure, oxygen saturation and urine output continuously or frequently; consider high-dependency or intensive care.`,
        },
        {
          title: `Restrictive transfusion strategy`,
          content: `The landmark trial by Villanueva and colleagues (NEJM, 2013) randomised patients with acute UGIB to a restrictive threshold (transfuse below 70 g/L, target 70–90 g/L) or a liberal threshold (transfuse below 90 g/L). The restrictive strategy reduced mortality, rebleeding and complications, with the greatest benefit in patients with cirrhosis (Child-Pugh A and B), in whom overtransfusion raises portal pressure and provokes rebleeding.

| Patient group | Transfuse when haemoglobin is below | Target after transfusion |
|---|---|---|
| Most patients without cardiovascular disease | 70 g/L | 70–90 g/L |
| Patients with cardiovascular disease | 80 g/L | 100 g/L or more (ESGE) |
| Variceal bleeding | 70 g/L | 70–80 g/L (Baveno VII) |
| Massive, ongoing haemorrhage with shock | Do not wait for a haemoglobin result | Transfuse according to haemodynamics |

Thresholds are a guide. A patient who is actively bleeding and shocked needs blood now, whatever the last haemoglobin was.`,
        },
        {
          title: `Blood components and massive haemorrhage`,
          content: `- **Massive transfusion protocol**: in exsanguinating haemorrhage, give red cells, plasma and platelets in a balanced ratio (approaching 1:1:1 in trauma-derived protocols), check ionised calcium, keep the patient warm, and guide further therapy with laboratory tests or viscoelastic testing where available.
- **Platelets**: transfuse if actively bleeding with a count below 50 × 10⁹/L.
- **Fresh frozen plasma**: if the prothrombin time or INR is more than 1.5 times normal in an actively bleeding patient who is not on warfarin. In cirrhosis the INR does not reflect bleeding risk well, and correcting it with FFP is not recommended by Baveno VII.
- **Cryoprecipitate or fibrinogen concentrate**: if fibrinogen is below 1.5 g/L despite FFP.
- Do not use **recombinant factor VIIa** routinely.`,
        },
        {
          title: `Anticoagulants and antiplatelet drugs`,
          content: `| Drug | Immediate action in significant bleeding | Restart |
|---|---|---|
| Warfarin | Stop; give prothrombin complex concentrate (PCC) and vitamin K 5–10 mg IV if unstable; FFP if PCC unavailable | Usually about 7 days after haemostasis, after cardiology discussion |
| Dabigatran | Stop; idarucizumab if life-threatening and available; dialysable | Within about 7 days in most |
| Rivaroxaban, apixaban, edoxaban | Stop; consider PCC or andexanet alfa if life-threatening and available | Within about 7 days in most |
| Aspirin for primary prevention | Stop | Often do not restart |
| Aspirin for secondary prevention | Continue, or restart as soon as haemostasis is achieved | Early; stopping increases cardiovascular death |
| Dual antiplatelet therapy after recent coronary stent | Continue aspirin; discuss P2Y12 inhibitor with cardiologist | Within 5 days if stopped |

The trial by Sung and colleagues (Annals of Internal Medicine, 2010) showed that continuing low-dose aspirin after endoscopic treatment of peptic ulcer bleeding in patients with cardiovascular disease increased rebleeding slightly but reduced all-cause mortality. The decision to resume antithrombotic therapy balances the risk of rebleeding against the risk of thrombosis and must be documented.`,
        },
        {
          title: `What not to give: tranexamic acid`,
          content: `The HALT-IT trial (Lancet, 2020) randomised about 12,000 patients with significant GI bleeding to high-dose intravenous tranexamic acid or placebo. Tranexamic acid did **not** reduce death from bleeding, and venous thromboembolic events (deep vein thrombosis and pulmonary embolism) were roughly doubled; seizures were also more frequent in the tranexamic acid group. Arterial thrombotic events were similar in the two groups. Intravenous tranexamic acid should therefore not be used routinely in acute GI bleeding. This is a frequent examination question and a common error in practice, especially where tranexamic acid is readily available and endoscopy is not.`,
        },
      ],
    },
    {
      title: `Risk Stratification`,
      content: `Risk scores identify patients who can go home safely, patients who need urgent endoscopy and intensive care, and patients at high risk of death. Use them; do not rely on clinical impression alone.`,
      subsections: [
        {
          title: `Glasgow-Blatchford score`,
          content: `The Glasgow-Blatchford score (GBS) uses only clinical and laboratory data available before endoscopy and predicts the need for intervention (transfusion, endoscopic therapy or surgery) or death.

| Variable | Finding | Points |
|---|---|---|
| Blood urea (mmol/L) | 6.5–7.9 | 2 |
| | 8.0–9.9 | 3 |
| | 10.0–24.9 | 4 |
| | 25 or more | 6 |
| Haemoglobin, men (g/L) | 120–129 | 1 |
| | 100–119 | 3 |
| | Below 100 | 6 |
| Haemoglobin, women (g/L) | 100–119 | 1 |
| | Below 100 | 6 |
| Systolic blood pressure (mmHg) | 100–109 | 1 |
| | 90–99 | 2 |
| | Below 90 | 3 |
| Other markers | Pulse 100/min or more | 1 |
| | Presentation with melaena | 1 |
| | Presentation with syncope | 2 |
| | Hepatic disease | 2 |
| | Cardiac failure | 2 |

The score ranges from 0 to 23, and patients with a GBS of 0 or 1 (ESGE 2021; ACG 2021) are at very low risk and can be managed as outpatients with early endoscopy arranged, provided they have adequate social support. Higher scores indicate increasing need for intervention, but no single upper threshold mandates a particular action.`,
        },
        {
          title: `Rockall score`,
          content: `The Rockall score predicts mortality. The pre-endoscopy (clinical) component can be calculated at presentation; the complete score adds endoscopic findings.

| Variable | 0 points | 1 point | 2 points | 3 points |
|---|---|---|---|---|
| Age | Under 60 years | 60–79 years | 80 years or over | |
| Shock | Pulse under 100 and systolic BP 100 mmHg or more | Pulse 100 or more and systolic BP 100 mmHg or more | Systolic BP below 100 mmHg | |
| Comorbidity | None major | | Cardiac failure, ischaemic heart disease, any major comorbidity | Renal failure, liver failure, disseminated malignancy |
| Diagnosis | Mallory-Weiss tear, no lesion and no stigmata | All other diagnoses | Upper GI malignancy | |
| Stigmata of recent haemorrhage | None or dark spot only | | Blood in upper GI tract, adherent clot, visible or spurting vessel | |

A complete Rockall score of 2 or less indicates low risk of rebleeding and death; a score of 8 or more indicates high mortality risk. The Rockall score is less useful than the GBS for deciding who can go home.`,
        },
        {
          title: `AIMS65 and the Oakland score`,
          content: `- **AIMS65** predicts in-hospital mortality in UGIB using five factors, one point each: **A**lbumin below 30 g/L, **I**NR above 1.5, altered **M**ental status, **S**ystolic BP 90 mmHg or less, and age **65** years or more. Mortality rises steeply as the score increases. It is simple to remember but less validated for discharge decisions.
- **Oakland score** was derived from the UK LGIB audit and is recommended by the British Society of Gastroenterology (2019). It combines age, sex, previous LGIB admission, digital rectal examination findings, heart rate, systolic blood pressure and haemoglobin. Patients with a score of 8 or less, with no other indication for admission, can be discharged for urgent outpatient investigation.
- The **shock index** (heart rate divided by systolic blood pressure) above 1 after initial resuscitation identifies the unstable LGIB patient who needs CT angiography.`,
        },
        {
          title: `Practical application of scores`,
          content: `| Situation | Score | Action |
|---|---|---|
| Suspected UGIB, stable | GBS 0–1 | Consider discharge with outpatient endoscopy |
| Suspected UGIB, stable | GBS 2 or more | Admit; endoscopy within 24 hours |
| Suspected UGIB, unstable despite resuscitation | Any | Endoscopy as soon as resuscitated; senior and anaesthetic involvement |
| Suspected LGIB, stable | Oakland 8 or less | Discharge for outpatient colonoscopy |
| Suspected LGIB, stable | Oakland over 8 | Admit; inpatient colonoscopy on next available list |
| Suspected LGIB, unstable | Shock index over 1 | CT angiography, then embolisation or surgery |

Scores support judgement; they do not replace it. A patient with a low score who is frail, lives alone far from hospital, or is still bleeding should be admitted.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations serve three purposes: to measure severity, to find the source, and to prepare for treatment.`,
      subsections: [
        {
          title: `Laboratory tests`,
          content: `- **Full blood count**: haemoglobin (repeat serially; a normal initial value does not exclude major bleeding), platelets, and mean cell volume (microcytosis suggests chronic loss; macrocytosis suggests alcohol or liver disease).
- **Urea and creatinine**: a urea elevated out of proportion to creatinine supports an upper source; a BUN-to-creatinine ratio above about 30 in conventional units is commonly quoted. Creatinine also guides contrast use.
- **Liver function tests and albumin**: suspected liver disease, AIMS65.
- **Coagulation**: prothrombin time and INR, activated partial thromboplastin time, fibrinogen.
- **Group and cross-match**: number of units according to severity.
- **Lactate**: a marker of tissue hypoperfusion.
- **Hepatitis B surface antigen and hepatitis C antibody** in suspected variceal bleeding; HIV status according to local practice.
- **Electrocardiogram and troponin** in older patients and anyone with chest pain or shock, because demand ischaemia is common.`,
        },
        {
          title: `Upper GI endoscopy`,
          content: `Oesophagogastroduodenoscopy (OGD) is the investigation and treatment of choice for UGIB. It identifies the lesion, stratifies rebleeding risk by its appearance, and allows haemostasis.

- **Timing**: ESGE (2021) and ACG (2021) recommend endoscopy within 24 hours of presentation after resuscitation. The trial by Lau and colleagues (NEJM, 2020) found no mortality benefit from endoscopy within 6 hours compared with 6–24 hours in high-risk patients (GBS 12 or more), and ESGE explicitly advises against routine urgent endoscopy within 12 hours. Patients who remain unstable despite resuscitation need endoscopy as soon as possible. Suspected variceal bleeding should be scoped within 12 hours.
- **Preparation**: erythromycin 250 mg IV given 30–120 minutes before endoscopy, in the absence of QT prolongation, promotes gastric emptying, improves the view and reduces the need for repeat endoscopy.
- **Setting**: the unstable patient is scoped in theatre or the intensive care unit with airway protection and the surgeon aware.`,
        },
        {
          title: `Forrest classification of peptic ulcers`,
          content: `| Forrest class | Endoscopic appearance | Approximate rebleeding risk without endoscopic therapy | Endoscopic therapy |
|---|---|---|---|
| Ia | Active spurting | Very high | Yes |
| Ib | Active oozing | High | Yes |
| IIa | Non-bleeding visible vessel | About 40–50% | Yes |
| IIb | Adherent clot | About 20–30% | Consider clot removal and treatment of the underlying vessel |
| IIc | Flat pigmented spot | Under 10% | No |
| III | Clean base | Under 5% | No |

Forrest Ia, Ib and IIa are **high-risk stigmata** requiring endoscopic haemostasis and high-dose PPI. Patients with IIc or III lesions can be fed early, given oral PPI, and discharged soon if otherwise well. Rebleeding risk figures are approximate and drawn from older series (Laine and Peterson, NEJM 1994).`,
        },
        {
          title: `CT angiography`,
          content: `Multiphase CT angiography (CTA), with non-contrast, arterial and portal venous phases, detects active bleeding at rates of about 0.3–0.5 mL/min. It shows contrast extravasation into the lumen, localises the source, and often identifies the cause (tumour, diverticula, aortoenteric fistula). It is fast and widely available, and is the first investigation in the haemodynamically unstable patient with LGIB and in UGIB when endoscopy fails to find the source. A positive CTA should lead to catheter angiography and embolisation, ideally within an hour, or to targeted surgery. Contrast nephropathy is a risk but must not delay a life-saving study.`,
        },
        {
          title: `Other localising studies`,
          content: `| Investigation | Bleeding rate detected | Strengths | Limitations |
|---|---|---|---|
| Catheter mesenteric angiography | About 0.5–1.0 mL/min | Diagnostic and therapeutic (embolisation, vasopressin) | Invasive; requires active bleeding |
| Technetium-labelled red cell scintigraphy | About 0.1–0.5 mL/min | Very sensitive; can image intermittent bleeding over 24 hours | Poor anatomical localisation; not therapeutic; limited availability |
| Technetium pertechnetate (Meckel) scan | Not a bleeding study | Detects ectopic gastric mucosa | Sensitivity lower in adults |
| Video capsule endoscopy | Not rate-dependent | Views whole small bowel; first-line for small bowel bleeding | No therapy; retention in strictures |
| Device-assisted enteroscopy | Not rate-dependent | Diagnostic and therapeutic | Long, specialised procedure |
| CT enterography | Not rate-dependent | Small bowel tumours and Crohn's | Misses flat vascular lesions |
| Colonoscopy | Not rate-dependent | Diagnosis and therapy in LGIB | Needs bowel preparation; view obscured by blood |`,
        },
      ],
    },
    {
      title: `Non-Variceal Upper GI Bleeding: Medical and Endoscopic Management`,
      content: `Most non-variceal UGIB stops spontaneously. The aims are to treat high-risk lesions endoscopically, prevent rebleeding pharmacologically, treat the cause, and identify promptly the minority who need rescue therapy.`,
      subsections: [
        {
          title: `Proton pump inhibitors`,
          content: `- **Before endoscopy**: high-dose PPI may be started in patients awaiting endoscopy, as it reduces the proportion with high-risk stigmata. It does not reduce mortality, rebleeding or surgery, and must not delay endoscopy (NICE recommends against routine pre-endoscopy PPI; ESGE suggests it may be considered). Guidelines differ, and the difference matters less than getting the patient scoped.
- **After endoscopic haemostasis of high-risk stigmata**: high-dose PPI for 72 hours, the period of highest rebleeding risk. The classic regimen is omeprazole or esomeprazole 80 mg IV bolus followed by 8 mg/h infusion for 72 hours. Intermittent high-dose dosing (for example 40 mg IV or orally twice daily) is acceptable and appears non-inferior in meta-analysis, which is useful where infusion pumps are scarce.
- **Thereafter**: oral PPI twice daily to day 14, then once daily for the duration needed to heal the ulcer (usually 6–8 weeks for gastric ulcers), and long term if NSAIDs or antithrombotics must continue.
- **Low-risk lesions**: standard-dose oral PPI and early feeding.`,
        },
        {
          title: `Endoscopic haemostasis techniques`,
          content: `| Modality | Examples | Comment |
|---|---|---|
| Injection | Dilute adrenaline 1:10,000 | Temporary vasoconstriction and tamponade; **never use alone**, always combine with a second modality |
| Mechanical | Through-the-scope clips; over-the-scope clips (OTSC) | Clips suit visible vessels; OTSC for large or fibrotic ulcers and recurrent bleeding |
| Thermal contact | Bipolar (multipolar) probe, heater probe | Coaptive coagulation by pressing and heating the vessel |
| Thermal non-contact | Argon plasma coagulation | Superficial; best for angioectasia and GAVE |
| Topical | Haemostatic powder (TC-325, Hemospray) | Temporary rescue for diffuse or malignant bleeding; high rebleeding when used alone |

Combination therapy (adrenaline plus clips or thermal therapy) is more effective than adrenaline alone. For adherent clot, vigorous irrigation and cold-snare removal followed by treatment of the underlying vessel is reasonable. Doppler endoscopic probes, where available, can confirm that flow in the vessel has been abolished.`,
        },
        {
          title: `Helicobacter pylori and NSAIDs`,
          content: `- Test every patient with peptic ulcer bleeding for H. pylori. Biopsy-based tests can be falsely negative during acute bleeding and with PPI use, so a negative result should be repeated later (stool antigen or urea breath test after stopping PPI for two weeks).
- Eradicate H. pylori when present: this dramatically reduces the risk of recurrent ulcer bleeding. Common regimens include PPI plus amoxicillin 1 g and clarithromycin 500 mg twice daily for 14 days. Where clarithromycin resistance is high, as reported in several West African studies, bismuth quadruple therapy (PPI, bismuth, tetracycline and metronidazole for 14 days) is preferred by the Maastricht VI consensus where available. Confirm eradication with a non-invasive test.
- Stop NSAIDs where possible. If they are essential, use a COX-2 selective drug with a PPI after eradication of H. pylori.
- Biopsy every gastric ulcer at follow-up endoscopy (or at the index endoscopy if safe) to exclude malignancy, and repeat endoscopy to confirm healing.`,
        },
        {
          title: `Other non-variceal lesions`,
          content: `- **Mallory-Weiss tear**: a longitudinal mucosal tear at the gastro-oesophageal junction after retching. Most stop spontaneously; actively bleeding tears are treated with clips or band ligation plus antiemetics.
- **Dieulafoy lesion**: an abnormally large submucosal artery protruding through a tiny mucosal defect, typically on the lesser curve within about 6 cm of the gastro-oesophageal junction. It bleeds massively and intermittently and is easily missed between bleeds. Treat with clips, band ligation or thermal therapy; tattoo it for later identification.
- **Upper GI malignancy**: endoscopic haemostasis is often temporary. Options include haemostatic powder, radiotherapy, embolisation, and surgery as part of definitive cancer treatment.
- **Erosive gastritis, oesophagitis and stress ulceration**: PPI and treatment of the cause. Stress ulcer prophylaxis is used in high-risk critically ill patients (mechanical ventilation, coagulopathy).
- **GAVE (watermelon stomach)**: linear red stripes radiating from the pylorus; associated with cirrhosis and connective tissue disease; treated with argon plasma coagulation or band ligation.`,
        },
        {
          title: `Rebleeding after endoscopic therapy`,
          content: `Rebleeding is suggested by fresh haematemesis or melaena, a fall in haemoglobin, tachycardia or hypotension after initial stabilisation. Routine second-look endoscopy is not recommended, but rebleeding should be managed as follows:

1. Resuscitate and inform the senior surgeon and interventional radiologist.
2. Repeat endoscopy and attempt haemostasis again, considering an over-the-scope clip.
3. If the second endoscopic attempt fails, proceed to **transcatheter arterial embolisation (TAE)** where available, or to **surgery**.

The landmark trial by Lau and colleagues (NEJM, 1999) showed that repeat endoscopic treatment for rebleeding reduced the need for surgery without increasing mortality, and had fewer complications than immediate surgery.`,
        },
        {
          title: `Step-by-step pathway for suspected UGIB`,
          content: `1. Resuscitate: airway, two large-bore cannulae, bloods including group and cross-match, measured fluids, restrictive transfusion.
2. Ask early whether this could be variceal (known liver disease, stigmata, schistosomal exposure). If so, start a vasoactive drug and ceftriaxone now.
3. Review drugs: hold anticoagulants and reverse if life-threatening; decide on antiplatelet drugs with cardiology input. Do not give tranexamic acid.
4. Calculate the Glasgow-Blatchford score. A score of 0 or 1 in a stable patient with support at home allows outpatient endoscopy.
5. Endoscopy within 24 hours for non-variceal bleeding, within 12 hours for suspected varices, and as soon as resuscitated if the patient stays unstable. Give erythromycin beforehand.
6. Treat high-risk stigmata (Forrest Ia, Ib, IIa, and IIb after clot removal) with combination therapy, then high-dose PPI for 72 hours.
7. Test for H. pylori, resume feeding early in low-risk lesions, and plan antithrombotic resumption.
8. Rebleeding: repeat endoscopy once; if that fails, embolisation or surgery.`,
        },
      ],
    },
    {
      title: `Surgery and Interventional Radiology for Upper GI Bleeding`,
      content: `Surgery is now a rescue therapy for a small minority of patients with peptic ulcer bleeding, but those patients are often elderly and shocked, and the operation must be decisive, quick and anatomically sound.`,
      subsections: [
        {
          title: `Indications for intervention`,
          content: `- Massive bleeding with haemodynamic instability that cannot be controlled endoscopically or that prevents endoscopy.
- Failure of two endoscopic attempts to control bleeding or rebleeding.
- Rebleeding when endoscopic expertise or TAE is unavailable.
- Concurrent complication: perforation or gastric outlet obstruction.
- Persistent transfusion requirement; older texts quote thresholds such as 6 units in 24 hours (or fewer in the elderly), which remain useful prompts to seek senior review although modern guidelines no longer specify a number.
- Bleeding from a lesion that itself requires resection, such as gastric cancer or GIST.

Delaying surgery in an elderly patient who continues to bleed increases mortality: older patients tolerate repeated hypotension poorly, and the decision to operate should be made earlier in them.`,
        },
        {
          title: `Transcatheter arterial embolisation`,
          content: `TAE selectively catheterises the bleeding vessel (usually the gastroduodenal or left gastric artery) and occludes it with coils, particles or glue. It can be performed under local anaesthesia, which suits elderly and high-risk patients. Empirical embolisation of the GDA, guided by endoclips placed at endoscopy, is used when no extravasation is seen. Rebleeding after TAE is commoner than after surgery, but mortality is comparable or lower in observational studies. Complications include duodenal ischaemia, access-site haematoma and contrast nephropathy. In most Nigerian centres TAE is not routinely available, so surgery remains the main rescue therapy.`,
        },
        {
          title: `Operation for a bleeding duodenal ulcer`,
          content: `1. General anaesthesia with rapid sequence induction; resuscitation continues during surgery. Upper midline incision.
2. Kocherise the duodenum if needed. Make a longitudinal duodenotomy (or pyloroduodenotomy) over the anterior duodenal bulb, centred on the palpable ulcer or the site identified at endoscopy.
3. Control bleeding with finger pressure on the ulcer while suction clears the field.
4. Under-run the bleeding vessel with strong non-absorbable or slowly absorbable sutures on a heavy round-bodied needle, placing **three-point ligation**: sutures superior and inferior to the vessel (controlling the gastroduodenal artery above and below) and a U-stitch medially to control the transverse pancreatic branch.
5. Take care not to include the common bile duct, which lies close to the posterior duodenal wall; know where it is before deep suturing.
6. Close the duodenotomy transversely as a **Heineke-Mikulicz pyloroplasty** if the pylorus has been opened, to avoid narrowing.
7. A truncal vagotomy was traditionally added; with effective PPI and H. pylori eradication most surgeons now omit it, reserving acid-reducing surgery for patients in whom medical therapy is not possible.
8. Postoperatively: high-dose PPI, H. pylori testing and eradication, and avoidance of NSAIDs.

For a giant posterior ulcer, partial gastrectomy with exclusion of the ulcer and careful closure of the duodenal stump, or ulcer excision with duodenal reconstruction, may be required. These are high-risk operations, best done by experienced surgeons.`,
        },
        {
          title: `Operation for a bleeding gastric ulcer`,
          content: `- Make an anterior gastrotomy to identify the ulcer if it is not obvious from outside.
- **Excise the ulcer** (wedge excision) where feasible and send it for histology, because a proportion of apparently benign gastric ulcers are malignant.
- High lesser-curve ulcers involving the left gastric artery may require under-running and ligation of the left gastric artery, or a distal gastrectomy that includes the ulcer.
- For a known or suspected malignant ulcer in a stable patient, an oncological resection may be possible; in an unstable patient, control the bleeding and stage later.
- For bleeding from a Dieulafoy lesion found at operation, under-run or wedge-excise the lesion; on-table endoscopy helps to find it.`,
        },
        {
          title: `Aortoenteric fistula`,
          content: `A primary aortoenteric fistula arises from an aneurysm; a secondary fistula follows aortic graft surgery and is more common. Presentation is with a herald bleed followed by massive haemorrhage. CT angiography may show perigraft gas, fluid or loss of the fat plane, and endoscopy must reach the third and fourth parts of the duodenum. Management is emergency vascular surgery: control of the aorta, removal of the infected graft with extra-anatomical bypass or in-situ reconstruction, and duodenal repair. Endovascular stent grafting can be used as a bridge in unstable patients. Mortality remains high.`,
        },
      ],
    },
    {
      title: `Acute Variceal Haemorrhage`,
      content: `Variceal bleeding is one of the most lethal causes of GI haemorrhage. Six-week mortality in cirrhotic patients is commonly quoted at about 15–20%, rising steeply with Child-Pugh class. Management follows the Baveno VII consensus (2022) and is a bundle: resuscitate cautiously, give vasoactive drugs and antibiotics before endoscopy, band the varices, and select high-risk patients for early TIPS.`,
      subsections: [
        {
          title: `Severity of liver disease`,
          content: `| Parameter | 1 point | 2 points | 3 points |
|---|---|---|---|
| Bilirubin (µmol/L) | Under 34 | 34–50 | Over 50 |
| Albumin (g/L) | Over 35 | 28–35 | Under 28 |
| INR | Under 1.7 | 1.7–2.3 | Over 2.3 |
| Ascites | None | Mild or controlled | Moderate to severe |
| Encephalopathy | None | Grade 1–2 | Grade 3–4 |

Child-Pugh class A is a total of 5–6 points, class B 7–9 points, and class C 10–15 points. The MELD score (bilirubin, INR, creatinine, with sodium in MELD-Na) is an alternative used for transplant allocation and prognosis.`,
        },
        {
          title: `Immediate management bundle`,
          content: `1. **Resuscitation**: protect the airway, especially with encephalopathy or massive haematemesis. Restrictive transfusion: transfuse below 70 g/L, target 70–80 g/L. Avoid overfilling, which raises portal pressure. Do not routinely correct INR with FFP.
2. **Vasoactive drug, started as soon as variceal bleeding is suspected and before endoscopy**: terlipressin 2 mg IV every 4 hours until bleeding is controlled, then 1 mg IV every 4 hours, for 2–5 days; or octreotide 50 µg IV bolus followed by 50 µg/h infusion; or somatostatin. Terlipressin is contraindicated or used with caution in ischaemic heart disease and peripheral vascular disease and can cause hyponatraemia.
3. **Antibiotic prophylaxis for every patient with cirrhosis and GI bleeding**: bacterial infection is common and increases rebleeding and death. Ceftriaxone 1 g IV daily for up to 7 days is the first choice in advanced cirrhosis, where quinolone resistance is common, or after previous quinolone prophylaxis; an oral quinolone is an alternative in less severe disease where resistance permits.
4. **Endoscopy within 12 hours** of presentation, once resuscitated.
5. **Endoscopic variceal ligation (EVL)** for oesophageal varices. Sclerotherapy is an alternative only if banding is not possible.
6. **Gastric varices**: cardiofundal varices are treated with endoscopic cyanoacrylate injection; gastro-oesophageal varices extending along the lesser curve (GOV1) can be managed like oesophageal varices.
7. **Prevent hepatic encephalopathy** with lactulose; remove blood from the gut.
8. Stop beta-blockers temporarily during acute bleeding with hypotension.`,
        },
        {
          title: `Pre-emptive and rescue TIPS`,
          content: `A transjugular intrahepatic portosystemic shunt (TIPS) creates a covered stent channel between a hepatic vein and a portal vein branch, decompressing the portal system.

- **Pre-emptive TIPS**: García-Pagán and colleagues (NEJM, 2010) showed that TIPS within 72 hours (ideally within 24 hours) improved survival in high-risk patients: Child-Pugh class C with a score of 10–13, or class B over 7 with active bleeding at endoscopy. Baveno VII endorses this approach in suitable patients.
- **Rescue TIPS**: for bleeding that cannot be controlled despite vasoactive drugs and endoscopic therapy, or for early rebleeding.
- Complications include hepatic encephalopathy, shunt dysfunction, and liver failure. Contraindications include severe heart failure, pulmonary hypertension and advanced liver failure.`,
        },
        {
          title: `Balloon tamponade and oesophageal stents`,
          content: `When bleeding cannot be controlled and TIPS is not immediately available, balloon tamponade is a temporary bridge, ideally for less than 24 hours.

- The **Sengstaken-Blakemore tube** has gastric and oesophageal balloons and a gastric aspiration channel; the **Minnesota tube** adds an oesophageal aspiration channel; the **Linton-Nachlas tube** has a single large gastric balloon for gastric varices.
- The patient should be intubated first. Confirm the gastric balloon position radiologically before full inflation; inflating the gastric balloon in the oesophagus can rupture it.
- Inflate the gastric balloon and apply gentle traction; the oesophageal balloon is inflated only if bleeding continues, and pressure is monitored to reduce the risk of necrosis.
- Complications: aspiration, oesophageal ulceration and perforation, airway obstruction from balloon migration.
- A removable self-expanding covered oesophageal stent is an alternative bridge with fewer serious complications in some studies, where available.`,
        },
        {
          title: `Secondary prophylaxis`,
          content: `After a first variceal bleed, untreated patients have a high risk of rebleeding. Secondary prophylaxis combines a **non-selective beta-blocker** (propranolol, nadolol or carvedilol, titrated to tolerance) with **repeated EVL** every 2–4 weeks until varices are eradicated, then surveillance endoscopy. Patients should be considered for liver transplant assessment where accessible, treatment of hepatitis B or C, and abstinence from alcohol. Primary prophylaxis of high-risk varices in patients who have never bled uses either non-selective beta-blockers or EVL.`,
        },
        {
          title: `Non-cirrhotic portal hypertension`,
          content: `In parts of Nigeria and wider Africa, **hepatosplenic schistosomiasis** and, in children, **extrahepatic portal vein obstruction** cause variceal bleeding with preserved liver function. Key differences:

- Bleeding is often well tolerated, and encephalopathy and ascites are uncommon.
- Praziquantel treats active schistosomal infection but does not reverse established fibrosis.
- Endoscopic band ligation and beta-blockers are the first line, as in cirrhosis.
- When endoscopic therapy fails or is unavailable, surgical options are more attractive than in cirrhosis because the liver tolerates surgery: **devascularisation procedures** such as splenectomy with oesophagogastric devascularisation (Hassab operation, and the more extensive Sugiura procedure), or **portosystemic shunts** such as distal splenorenal (Warren) shunt or, in children with portal vein obstruction, a mesenterico-left portal bypass (Rex shunt) where expertise exists.
- After splenectomy, vaccination against encapsulated organisms and malaria prophylaxis or vigilance are important in endemic areas.`,
        },
      ],
    },
    {
      title: `Acute Lower GI Bleeding`,
      content: `Most acute LGIB stops spontaneously, and most patients are elderly with comorbidities. The British Society of Gastroenterology guideline (Oakland and colleagues, Gut 2019) provides a clear, practical algorithm.`,
      subsections: [
        {
          title: `BSG management algorithm`,
          content: `1. Assess haemodynamic status with the shock index after initial resuscitation.
2. **Unstable** (shock index above 1): CT angiography. If positive, catheter angiography and embolisation in centres with interventional radiology, ideally within 60 minutes. If CTA is negative, perform upper endoscopy promptly, because an upper source is likely. Emergency laparotomy is a last resort when radiology is unavailable or unsuccessful.
3. **Stable, major bleed** (Oakland over 8): admit; colonoscopy on the next available list.
4. **Stable, minor bleed** (Oakland 8 or less): discharge for outpatient investigation if no other reason for admission.
5. Throughout: restrictive transfusion and management of anticoagulants as for UGIB.`,
        },
        {
          title: `Colonoscopy in acute LGIB`,
          content: `Colonoscopy after bowel preparation (polyethylene glycol, 4–6 litres or split dose, by mouth or nasogastric tube) identifies the cause in most patients and allows treatment. Randomised trials (including Niikura and colleagues, Gastroenterology 2020) have not shown that urgent colonoscopy within 24 hours improves rebleeding or mortality compared with elective colonoscopy, though it may shorten hospital stay. Endoscopic treatment options include clips or band ligation for diverticular bleeding with stigmata, argon plasma coagulation for angiodysplasia, and clips or injection for post-polypectomy bleeding. Unprepared colonoscopy in active bleeding is difficult and rarely successful. Always perform **proctoscopy or rigid sigmoidoscopy** early to exclude an anorectal source.`,
        },
        {
          title: `Diverticular bleeding`,
          content: `Diverticular bleeding results from rupture of a vasa recta at the dome or neck of a diverticulum, is arterial, painless and often large-volume, and stops spontaneously in the majority. It recurs in a substantial minority. Although diverticula are commoner in the sigmoid colon, right-sided diverticula are disproportionately responsible for major bleeding. Endoscopic treatment is possible if stigmata are seen; angiographic embolisation is effective for active bleeding; segmental colectomy is considered for recurrent or uncontrolled bleeding from a localised segment.`,
        },
        {
          title: `Surgery for LGIB`,
          content: `- **Indications**: persistent haemodynamic instability despite resuscitation, failure or unavailability of endoscopic and radiological treatment, and recurrent severe bleeding from a localised source.
- **Localise before you resect**. Segmental colectomy guided by CTA, angiography or colonoscopy has a low rebleeding rate.
- **Blind segmental colectomy** (removing the segment thought to be responsible without localisation) carries an unacceptably high rebleeding and mortality rate and should not be done.
- If the source cannot be localised despite all efforts and the patient continues to bleed, perform **subtotal colectomy with end ileostomy**, having first excluded upper GI and anorectal sources (by endoscopy and rigid proctoscopy) and small bowel bleeding (on-table enteroscopy through an enterotomy if necessary).
- On-table colonic lavage through an appendicostomy or caecostomy with intraoperative colonoscopy can localise colonic bleeding in experienced hands.
- Anastomosis in an unstable, transfused, elderly patient carries a high leak risk; a stoma is often safer.`,
        },
        {
          title: `Specific colonic and anorectal causes`,
          content: `- **Haemorrhoids**: usually minor and outpatient, but can cause significant bleeding, especially with portal hypertension or anticoagulation. Do not attribute bleeding to haemorrhoids in an adult without excluding a proximal cause, particularly in those over 40 years or with alarm features.
- **Colorectal cancer**: bleeding is rarely massive. Treat the bleed, stage the tumour and plan oncological resection; a transfusion-dependent bleeding tumour may require palliative resection or radiotherapy.
- **Ischaemic colitis**: older patient, crampy left-sided pain then bloody diarrhoea; usually resolves with supportive care; peritonitis or gangrene require resection.
- **Infective and amoebic colitis**: stool microscopy and culture; amoebic colitis responds to metronidazole followed by a luminal agent; surgery only for perforation, toxic dilatation or massive haemorrhage.
- **Inflammatory bowel disease**: severe colitis with haemorrhage that fails medical therapy is treated by subtotal colectomy and end ileostomy.
- **Post-polypectomy bleeding**: usually managed endoscopically with clips.
- **Radiation proctitis**: argon plasma coagulation, sucralfate enemas, formalin application.`,
        },
      ],
    },
    {
      title: `Small Bowel Bleeding and the Patient with No Source Found`,
      content: `About 5–10% of GI bleeding arises in the small bowel. Before labelling bleeding as small bowel in origin, repeat the upper endoscopy and colonoscopy if the first examinations were poor or hurried, because many "obscure" lesions are within reach of standard endoscopes: Cameron lesions in a hiatus hernia, Dieulafoy lesions, angioectasia and right colonic lesions.`,
      subsections: [
        {
          title: `Diagnostic approach`,
          content: `1. Repeat OGD (including push enteroscopy to the proximal jejunum) and colonoscopy if indicated.
2. **Overt, ongoing, haemodynamically significant bleeding**: CT angiography, then catheter angiography and embolisation; or urgent device-assisted enteroscopy.
3. **Stable overt or occult bleeding**: video capsule endoscopy (ideally within 48–72 hours of an overt bleed, when diagnostic yield is highest), followed by device-assisted enteroscopy (single- or double-balloon) to treat or tattoo lesions.
4. **Suspected small bowel tumour or Crohn's disease**: CT enterography or MR enterography; avoid the capsule if a stricture is suspected.
5. **Young patient with painless bleeding**: Meckel scan.
6. **Persistent bleeding with no source**: on-table enteroscopy at laparotomy or laparoscopy.`,
        },
        {
          title: `Meckel's diverticulum`,
          content: `Meckel's diverticulum is a true diverticulum on the antimesenteric border of the ileum, a remnant of the vitellointestinal duct. The "rule of twos" is a useful teaching aid: present in about 2% of the population, within about 2 feet (60 cm) of the ileocaecal valve, about 2 inches long, two types of ectopic mucosa (gastric and pancreatic), and symptoms usually before 2 years of age. Bleeding comes from an ileal ulcer adjacent to ectopic gastric mucosa, and typically presents as painless, brick-red or maroon rectal bleeding in a child. A technetium-99m pertechnetate scan detects the ectopic gastric mucosa. Treatment of a bleeding Meckel's diverticulum is resection, usually segmental ileal resection because the bleeding ulcer lies in the adjacent ileum.`,
        },
        {
          title: `Angioectasia`,
          content: `Angioectasia (angiodysplasia) are dilated, tortuous submucosal vessels, commonest in the elderly, in the right colon and the small bowel. They cause recurrent, usually low-volume bleeding and iron deficiency anaemia, and are associated with aortic stenosis (Heyde syndrome), chronic kidney disease and von Willebrand disease. Treatment is endoscopic argon plasma coagulation, iron replacement, and, for refractory cases, medical therapy (octreotide or, in selected cases, thalidomide) or resection of a localised segment. Correcting severe aortic stenosis can reduce bleeding in Heyde syndrome.`,
        },
      ],
    },
    {
      title: `Special Patient Groups`,
      content: `The same principles apply in all patients, but children, older people and pregnant women differ in their causes, physiological reserve and treatment constraints.`,
      subsections: [
        {
          title: `Children`,
          content: `| Age group | Upper GI causes | Lower GI causes |
|---|---|---|
| Neonate | Swallowed maternal blood, vitamin K deficiency bleeding, stress gastritis | Necrotising enterocolitis, anal fissure, cow's milk protein allergy, malrotation with volvulus |
| Infant | Oesophagitis, gastritis | Anal fissure, intussusception, Meckel's diverticulum, infective colitis |
| Older child | Peptic ulcer, varices (extrahepatic portal vein obstruction), Mallory-Weiss tear | Juvenile polyps, Meckel's diverticulum, infective colitis, inflammatory bowel disease, typhoid ileal ulceration |

- The **Apt test** distinguishes swallowed maternal blood (adult haemoglobin, which turns brown with alkali) from neonatal blood (fetal haemoglobin, which stays pink).
- Every neonate should receive vitamin K at birth; vitamin K deficiency bleeding is preventable.
- **Intussusception** classically presents with colicky pain, a sausage-shaped mass and redcurrant jelly stool, but the stool sign is often late.
- Children compensate well and then decompensate suddenly; hypotension is a late, pre-terminal sign. Resuscitate with 10 mL/kg boluses of crystalloid or blood and calculate transfusion by weight.
- Paediatric endoscopes and expertise are limited in many Nigerian centres, so early referral matters.`,
        },
        {
          title: `The elderly`,
          content: `- Older patients account for most deaths from GI bleeding, chiefly from cardiac, respiratory and renal complications.
- Beta-blockers and calcium channel blockers mask tachycardia; a "normal" blood pressure may be hypotension for a chronically hypertensive patient.
- They are more likely to take NSAIDs, aspirin and anticoagulants, and to have diverticular disease, angioectasia and malignancy.
- Transfuse to a higher threshold (80 g/L) in cardiovascular disease, watch for myocardial ischaemia, and avoid fluid overload.
- Decide on surgery or embolisation earlier: older patients tolerate repeated rebleeding poorly.
- Discuss ceilings of care and goals of treatment with the patient and family early, especially in frail patients with advanced disease.`,
        },
        {
          title: `Pregnancy`,
          content: `- UGIB in pregnancy is usually due to Mallory-Weiss tears from hyperemesis gravidarum, reflux oesophagitis or peptic ulcer; variceal bleeding may occur in women with portal hypertension, often in the second trimester when blood volume rises.
- Resuscitate in the left lateral position (or with manual displacement of the uterus) to avoid aortocaval compression; involve obstetricians and monitor the fetus.
- Endoscopy is safe when strongly indicated, ideally in the second trimester, with obstetric and anaesthetic support and minimal sedation.
- PPIs and H2 receptor antagonists are generally considered safe in pregnancy. Avoid bismuth and tetracycline (so defer standard H. pylori eradication until after delivery), and avoid terlipressin because it causes uterine contraction and placental ischaemia; octreotide is preferred if a vasoactive drug is needed.
- LGIB in pregnancy is most often from haemorrhoids or fissures, but the same vigilance for colorectal cancer applies.`,
        },
        {
          title: `Patients with renal and liver disease`,
          content: `- **Chronic kidney disease**: uraemic platelet dysfunction increases bleeding; consider desmopressin and dialysis. Angioectasia is common. Adjust contrast and drug doses.
- **Cirrhosis**: not every bleed in a cirrhotic patient is variceal; peptic ulcers and portal hypertensive gastropathy are common. Treat as variceal (vasoactive drug and antibiotics) until endoscopy shows otherwise. **Portal hypertensive gastropathy** (a mosaic, snakeskin pattern mainly in the fundus and body) usually causes chronic oozing and iron deficiency rather than torrential bleeding; it is treated with a non-selective beta-blocker and iron, with argon plasma coagulation or haemostatic powder for focal bleeding, and TIPS for refractory transfusion dependence. Distinguish it from GAVE, which is antral and does not respond to portal decompression.`,
        },
      ],
    },
    {
      title: `Outcomes, Prevention and Resource-Limited Practice`,
      content: `The bleeding itself, its treatment and the patient's comorbidities all produce complications. Anticipating them improves survival, and in our setting the same principles must be delivered with fewer tools.`,
      subsections: [
        {
          title: `Complications of the bleed and its treatment`,
          content: `| Complication | Context | Prevention and management |
|---|---|---|
| Aspiration pneumonia | Haematemesis, encephalopathy, sedation for endoscopy | Airway protection, intubation before endoscopy in massive haematemesis |
| Myocardial ischaemia | Elderly, anaemia, hypotension | ECG and troponin; transfuse to 80 g/L in cardiovascular disease |
| Acute kidney injury | Hypovolaemia, contrast, hepatorenal syndrome | Early resuscitation, avoid nephrotoxins, monitor urine output |
| Hepatic encephalopathy and decompensation | Variceal bleeding | Lactulose, antibiotics, avoid sedatives |
| Transfusion complications | Massive transfusion | Balanced components, calcium, warming, transfusion-related lung injury awareness |
| Endoscopic perforation | Thermal therapy, OTSC, dilatation | Recognise early; endoscopic closure or surgery |
| Duodenal stump leak, ischaemia | After surgery or TAE | Careful technique; drainage; nutritional support |
| Venous thromboembolism | Immobility, after haemostasis | Mechanical prophylaxis early; pharmacological once haemostasis secure |`,
        },
        {
          title: `Predictors of poor outcome`,
          content: `- Increasing age and comorbidity (cardiac, renal, hepatic failure, disseminated malignancy).
- Shock at presentation.
- Bleeding that starts in patients already in hospital for another illness.
- Active bleeding or high-risk stigmata at endoscopy, and large ulcers (over about 2 cm) on the posterior duodenal bulb or high lesser curve.
- Rebleeding: this is the strongest modifiable predictor of death in peptic ulcer bleeding.
- Variceal bleeding with Child-Pugh class C disease.
- Need for emergency surgery.`,
        },
        {
          title: `Prevention of recurrence`,
          content: `- Eradicate H. pylori and confirm eradication.
- Avoid NSAIDs; if essential, use the lowest dose with PPI cover. Public education on non-prescription NSAID and herbal remedy use is important in our setting.
- Give PPI co-therapy to patients on dual antiplatelet therapy or anticoagulation with a previous bleed.
- Secondary prophylaxis for varices (beta-blocker plus EVL), and antiviral therapy for hepatitis B or C where indicated.
- Hepatitis B vaccination programmes reduce the long-term burden of cirrhosis and variceal bleeding.
- Treat iron deficiency and investigate it fully.`,
        },
        {
          title: `Adapting the algorithm to limited resources`,
          content: `In many Nigerian hospitals, out-of-hours endoscopy is limited, interventional radiology may be available only in a few tertiary centres, blood is scarce and expensive, patients often pay out of pocket, and intensive care beds are few. Good outcomes depend on clinical discipline and early decisions.

1. **Triage with the Glasgow-Blatchford score**: it needs only a blood count, urea and vital signs, and safely identifies low-risk patients who need not occupy a bed or a scarce endoscopy slot.
2. **Resuscitate with restraint**: restrictive transfusion conserves blood and improves survival. Mobilise family blood donors early, but do not overtransfuse.
3. **Use what works and avoid what does not**: start a PPI and, in suspected varices, a vasoactive drug (octreotide or terlipressin, or vasopressin with nitrates if nothing else is available) and ceftriaxone. Do not give tranexamic acid.
4. **Organise endoscopy**: establish an on-call rota and an endoscopy-in-theatre arrangement for unstable patients; a single trained endoscopist with banding devices and clips can transform outcomes.
5. **Keep a Sengstaken-Blakemore or Minnesota tube** on the ward or in the emergency unit, and ensure staff know how to place it safely.
6. **Operate early rather than late** when endoscopic and radiological rescue are unavailable and the patient continues to bleed; surgery after hours of repeated hypotension has a much higher mortality.
7. **Refer early**: when the local unit cannot offer endoscopy, refer stable patients to a centre that can before they rebleed, with a clear handover and blood products if possible.`,
        },
        {
          title: `Surgical rescue without endoscopy`,
          content: `When the source is unknown and the patient is bleeding massively:

- Confirm whether it is upper or lower: haematemesis or bloody nasogastric aspirate, raised urea and melaena point upwards.
- At laparotomy for presumed UGIB, look for a palpable duodenal or gastric ulcer, examine the stomach and duodenum through a generous anterior gastrotomy or pyloroduodenotomy, and look for blood distribution in the bowel: blood in the small bowel with an empty stomach suggests a distal source.
- On-table endoscopy, using whatever endoscope is available through the mouth or an enterotomy, helps to localise small bowel or colonic bleeding.
- For lower bleeding, examine the anorectum first; avoid blind segmental colectomy; if the colon is the source but the segment cannot be identified, subtotal colectomy with ileostomy is safest.
- For variceal bleeding with failed endoscopic therapy and no TIPS, especially in non-cirrhotic portal hypertension, a devascularisation procedure can be life-saving, whereas emergency surgery in Child-Pugh C cirrhosis carries a very high mortality.`,
        },
        {
          title: `Systems that improve outcomes`,
          content: `- A written GI bleeding protocol in the emergency department and wards, with a scoring sheet, transfusion thresholds, drug doses and escalation contacts.
- A joint surgical and gastroenterology pathway with clear ownership of the patient.
- Audit of time to endoscopy, rebleeding, transfusion use, and mortality, compared with national and international standards.
- Training of residents in basic diagnostic and therapeutic endoscopy, including banding and clipping.
- Partnership with blood transfusion services to maintain stocks of red cells and plasma.`,
        },
      ],
    },
  ],

  keyPoints: [
    `UGIB arises proximal to the ligament of Treitz; LGIB is now usually defined as distal to the ileocaecal valve, with small bowel bleeding in between.`,
    `Melaena usually means an upper source, but fresh rectal bleeding with shock may come from a brisk upper GI bleed; exclude an upper source before operating on the colon.`,
    `Peptic ulcer is the commonest cause of UGIB worldwide; in Nigeria varices contribute more than in Western series because of viral hepatitis and schistosomiasis.`,
    `Resuscitation precedes investigation: airway protection, large-bore access, measured fluids and a restrictive transfusion threshold of 70 g/L (80 g/L in cardiovascular disease).`,
    `Tranexamic acid does not reduce death in GI bleeding and increases venous thromboembolism (HALT-IT); do not use it routinely.`,
    `A Glasgow-Blatchford score of 0 or 1 identifies patients with UGIB who can be managed as outpatients; the Oakland score does the same for LGIB.`,
    `Endoscopy within 24 hours is standard for non-variceal UGIB; suspected variceal bleeding needs endoscopy within 12 hours.`,
    `Forrest Ia, Ib and IIa ulcers need combination endoscopic therapy followed by high-dose PPI for 72 hours; adrenaline injection must never be used alone.`,
    `Rebleeding is managed by repeat endoscopy, then embolisation or surgery; surgery for a bleeding duodenal ulcer is duodenotomy and three-point under-running of the gastroduodenal artery.`,
    `Variceal bleeding is treated with vasoactive drugs and antibiotics before endoscopy, band ligation, cautious transfusion, and pre-emptive TIPS in high-risk Child-Pugh B and C patients.`,
    `Unstable LGIB is investigated with CT angiography followed by embolisation; blind segmental colectomy should never be performed.`,
    `H. pylori eradication, NSAID avoidance and appropriate resumption of antithrombotic therapy prevent recurrence and death.`,
  ],

  examTips: [
    `In a long case or short case of GI bleeding, open with resuscitation and risk stratification before discussing the cause: examiners want to see priorities, not a list of differentials.`,
    `Be able to list the components of the Glasgow-Blatchford and Rockall scores, state what each predicts (need for intervention versus mortality), and give the discharge threshold for the GBS.`,
    `Describe the Forrest classification with the corresponding management for each class; this is a favourite viva question.`,
    `Know the operative steps for a bleeding posterior duodenal ulcer, including the three-point ligation and the danger to the common bile duct.`,
    `Quote the landmark trials by name and finding: Villanueva (restrictive transfusion), HALT-IT (no tranexamic acid), Lau 2020 (timing of endoscopy), García-Pagán (pre-emptive TIPS) and Sung (continuing aspirin).`,
    `For variceal bleeding, recite the bundle: airway, cautious transfusion, vasoactive drug, antibiotic, endoscopy within 12 hours with banding, and TIPS for high-risk or refractory cases.`,
    `In Part II, discuss how you would adapt management in a hospital without out-of-hours endoscopy or interventional radiology; this demonstrates judgement.`,
  ],

  clinicalPearls: [
    `A normal haemoglobin on arrival does not exclude major haemorrhage; haemodilution takes hours, so trust the pulse, blood pressure and history.`,
    `A urea rising out of proportion to creatinine in a patient with "rectal bleeding" should make you think of an upper GI source.`,
    `A patient with a previous aortic graft and any GI bleed has an aortoenteric fistula until proved otherwise; a small herald bleed is a warning, not reassurance.`,
    `Syncope at presentation is a marker of significant blood loss and scores 2 points on the Glasgow-Blatchford score.`,
    `In cirrhosis, more blood is not better: overtransfusion raises portal pressure and provokes rebleeding.`,
    `Always perform a rectal examination and proctoscopy in LGIB; a low rectal cancer or bleeding haemorrhoid can be found in minutes without any technology.`,
    `Beta-blocked elderly patients may be in profound shock with a heart rate of 70; look at the skin, the conscious level and the urine output.`,
    `Right-sided diverticula bleed disproportionately often despite sigmoid diverticula being more common.`,
  ],

  commonMistakes: [
    `Giving intravenous tranexamic acid routinely for GI bleeding, despite evidence of no mortality benefit and increased thrombosis.`,
    `Transfusing to a "normal" haemoglobin, particularly in variceal bleeding, rather than using restrictive thresholds.`,
    `Performing a laparotomy for massive haematochezia without first excluding an upper GI source by endoscopy.`,
    `Undertaking a blind segmental colectomy for unlocalised LGIB, with high rebleeding and mortality.`,
    `Using adrenaline injection alone for a high-risk peptic ulcer instead of combining it with clips or thermal therapy.`,
    `Delaying vasoactive drugs and antibiotics in suspected variceal bleeding until endoscopy confirms varices.`,
    `Stopping low-dose aspirin indefinitely in a patient with established cardiovascular disease after ulcer bleeding, increasing cardiovascular death.`,
    `Attributing rectal bleeding in an adult to haemorrhoids without examining the rest of the colon, missing colorectal cancer.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Gralnek IM, Stanley AJ, Morris AJ, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2021. Endoscopy. 2021;53(3):300–332.`,
    `Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899–917.`,
    `Oakland K, Chadwick G, East JE, et al. Diagnosis and management of acute lower gastrointestinal bleeding: guidelines from the British Society of Gastroenterology. Gut. 2019;68(5):776–789.`,
    `de Franchis R, Bosch J, Garcia-Tsao G, Reiberger T, Ripoll C; Baveno VII Faculty. Baveno VII – Renewing consensus in portal hypertension. J Hepatol. 2022;76(4):959–974.`,
    `Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11–21.`,
    `HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927–1936.`,
    `Lau JYW, Yu Y, Tang RSY, et al. Timing of endoscopy for acute upper gastrointestinal bleeding. N Engl J Med. 2020;382(14):1299–1308.`,
    `García-Pagán JC, Caca K, Bureau C, et al. Early use of TIPS in patients with cirrhosis and variceal bleeding. N Engl J Med. 2010;362(25):2370–2379.`,
    `Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet. 2000;356(9238):1318–1321.`,
    `Rockall TA, Logan RF, Devlin HB, Northfield TC. Risk assessment after acute upper gastrointestinal haemorrhage. Gut. 1996;38(3):316–321.`,
    `Sung JJ, Lau JY, Ching JY, et al. Continuation of low-dose aspirin therapy in peptic ulcer bleeding: a randomized trial. Ann Intern Med. 2010;152(1):1–9.`,
    `Gerson LB, Fidler JL, Cave DR, Leighton JA. ACG Clinical Guideline: Diagnosis and Management of Small Bowel Bleeding. Am J Gastroenterol. 2015;110(9):1265–1287.`,
    `National Institute for Health and Care Excellence. Acute upper gastrointestinal bleeding in over 16s: management. Clinical guideline CG141. London: NICE; 2012.`,
    `Laine L, Peterson WL. Bleeding peptic ulcer. N Engl J Med. 1994;331(11):717–727.`,
    `Lau JY, Sung JJ, Lam YH, et al. Endoscopic retreatment compared with surgery in patients with recurrent bleeding after initial endoscopic control of bleeding ulcers. N Engl J Med. 1999;340(10):751–756.`,
    `Malfertheiner P, Megraud F, Rokkas T, et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut. 2022;71(9):1724–1762.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old trader presents with two episodes of melaena. He takes diclofenac for back pain. Pulse is 88/min, blood pressure 128/80 mmHg, haemoglobin 138 g/L and blood urea 5.8 mmol/L. He has no syncope, liver disease or cardiac failure. What is the most appropriate next step?`,
      options: [
        `Admit for high-dose intravenous PPI infusion`,
        `Urgent endoscopy within 6 hours in theatre`,
        `Calculate his Glasgow-Blatchford score; if 0–1, discharge with early outpatient endoscopy`,
        `Insert a nasogastric tube to assess for fresh blood`,
        `Give intravenous tranexamic acid and observe overnight`,
      ],
      correctAnswer: 2,
      explanation: `His Glasgow-Blatchford score is 1 (melaena only): urea below 6.5, normal haemoglobin, pulse and blood pressure. ESGE and ACG guidelines support outpatient management with early endoscopy for a score of 0–1, provided social circumstances allow. Admission for PPI infusion is unnecessary and wastes a bed. Emergency endoscopy is reserved for unstable patients. Nasogastric aspiration does not change management and is not recommended. Tranexamic acid gave no mortality benefit and increased thrombosis in HALT-IT.`,
    },
    {
      id: 'q2',
      question: `A 62-year-old man with known cirrhosis from hepatitis B vomits about a litre of fresh blood. Pulse is 120/min and blood pressure 90/60 mmHg. Two large-bore cannulae are in place. Which intervention should be given before endoscopy?`,
      options: [
        `Terlipressin and intravenous ceftriaxone`,
        `Fresh frozen plasma to correct an INR of 1.8`,
        `Transfusion of red cells to a haemoglobin of 110 g/L`,
        `Insertion of a Sengstaken-Blakemore tube`,
        `Intravenous tranexamic acid infusion`,
      ],
      correctAnswer: 0,
      explanation: `In suspected variceal bleeding, Baveno VII recommends starting a vasoactive drug (terlipressin, octreotide or somatostatin) and antibiotic prophylaxis (ceftriaxone in advanced cirrhosis) as soon as bleeding is suspected, before endoscopy. Both reduce rebleeding and mortality. Correcting INR with FFP is not recommended because INR poorly reflects bleeding risk in cirrhosis. Transfusing to 110 g/L raises portal pressure; target 70–80 g/L. Balloon tamponade is a bridge for uncontrolled bleeding, not first-line. Tranexamic acid is not beneficial.`,
    },
    {
      id: 'q3',
      question: `At endoscopy, a 58-year-old woman with haematemesis has a 1.5 cm duodenal bulb ulcer with a raised, non-bleeding pigmented protuberance at its base. What is the Forrest classification and appropriate management?`,
      options: [
        `Forrest Ib; adrenaline injection alone`,
        `Forrest IIc; oral PPI and early discharge`,
        `Forrest III; no endoscopic therapy`,
        `Forrest IIb; observation only`,
        `Forrest IIa; combination endoscopic therapy then high-dose PPI for 72 hours`,
      ],
      correctAnswer: 4,
      explanation: `A raised non-bleeding protuberance is a visible vessel, Forrest IIa, with a rebleeding risk of about 40–50% without treatment. It requires endoscopic haemostasis, ideally combined (for example adrenaline plus clips or thermal therapy), followed by high-dose PPI for 72 hours. Forrest Ib is active oozing, and adrenaline alone is inadequate for any high-risk lesion. IIc is a flat pigmented spot and III a clean base, both low risk. IIb is an adherent clot.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old man with ischaemic heart disease is admitted with melaena. He is haemodynamically stable after fluids. His haemoglobin is 76 g/L. What is the most appropriate transfusion decision?`,
      options: [
        `No transfusion, because the threshold is 70 g/L for all patients`,
        `Transfuse, aiming for a haemoglobin of about 100 g/L`,
        `Transfuse to a haemoglobin of 130 g/L`,
        `Give intravenous iron only`,
        `Transfuse only if he becomes hypotensive`,
      ],
      correctAnswer: 1,
      explanation: `In patients with cardiovascular disease, guidelines recommend a higher transfusion threshold of 80 g/L, with ESGE suggesting a target of 100 g/L or more, because anaemia can provoke myocardial ischaemia. A threshold of 70 g/L applies to patients without cardiovascular disease. Transfusing to 130 g/L is liberal and harmful. Intravenous iron has a role in recovery but does not address acute anaemia in ischaemic heart disease. Waiting for hypotension risks myocardial infarction.`,
    },
    {
      id: 'q5',
      question: `A 68-year-old woman passes large maroon clots per rectum. After 2 litres of crystalloid her pulse is 125/min and systolic blood pressure 95 mmHg. Upper endoscopy is not immediately available. What is the most appropriate next investigation?`,
      options: [
        `Unprepared colonoscopy`,
        `Technetium-labelled red cell scintigraphy`,
        `Barium enema`,
        `Multiphase CT angiography`,
        `Capsule endoscopy`,
      ],
      correctAnswer: 3,
      explanation: `Her shock index exceeds 1 after resuscitation, so the BSG algorithm recommends CT angiography, which is rapid, localises bleeding at about 0.3–0.5 mL/min and often identifies the cause, guiding embolisation or surgery. Unprepared colonoscopy in active bleeding rarely finds the source. Red cell scintigraphy is sensitive but slow, poorly localising and often unavailable. Barium enema obscures later angiography and colonoscopy. Capsule endoscopy is for stable small bowel bleeding.`,
    },
    {
      id: 'q6',
      question: `During laparotomy for uncontrolled bleeding from a posterior duodenal bulb ulcer, which structure is most at risk when the surgeon places deep under-running sutures in the ulcer base?`,
      options: [
        `Common bile duct`,
        `Superior mesenteric vein`,
        `Left gastric artery`,
        `Inferior vena cava`,
        `Right renal artery`,
      ],
      correctAnswer: 0,
      explanation: `The common bile duct runs close to the posterior wall of the first part of the duodenum, near the gastroduodenal artery, and can be caught or narrowed by deep sutures during three-point ligation. The superior mesenteric vein lies behind the neck of the pancreas, more inferiorly and medially. The left gastric artery supplies the lesser curve of the stomach. The inferior vena cava and right renal artery are deeper retroperitoneal structures, separated from the bulb by the pancreas and duodenum.`,
    },
    {
      id: 'q7',
      question: `A 54-year-old man with a peptic ulcer bleed is treated endoscopically with clips and adrenaline. Thirty hours later he has fresh haematemesis and his pulse rises to 115/min. Interventional radiology is available. What is the most appropriate next step after resuscitation?`,
      options: [
        `Immediate laparotomy and partial gastrectomy`,
        `Increase the PPI infusion rate and observe`,
        `Repeat endoscopy with an attempt at haemostasis`,
        `Start intravenous tranexamic acid`,
        `Insert a Sengstaken-Blakemore tube`,
      ],
      correctAnswer: 2,
      explanation: `For rebleeding after initial endoscopic therapy, guidelines recommend a second endoscopic attempt; the trial by Lau and colleagues (1999) showed this reduces surgery without increasing mortality and has fewer complications. If it fails, embolisation or surgery follows. Immediate surgery skips a less invasive, effective option. Increasing PPI does not stop active arterial bleeding. Tranexamic acid is not beneficial. Balloon tamponade is for variceal bleeding, not duodenal ulcers.`,
    },
    {
      id: 'q8',
      question: `A 22-year-old woman presents with recurrent painless, dark maroon rectal bleeding. Upper endoscopy and colonoscopy are normal. She is haemodynamically stable. What is the most appropriate next investigation?`,
      options: [
        `Repeat colonoscopy in six months`,
        `Barium meal and follow-through`,
        `Diagnostic laparotomy`,
        `Mesenteric catheter angiography`,
        `Video capsule endoscopy`,
      ],
      correctAnswer: 4,
      explanation: `With normal upper endoscopy and colonoscopy and no haemodynamic instability, suspected small bowel bleeding is investigated first with capsule endoscopy, ideally soon after the bleed, followed by device-assisted enteroscopy for treatment. In a young patient a Meckel scan is also appropriate. Delaying investigation for months is unsafe. Barium studies have a low yield for mucosal and vascular lesions. Laparotomy is a last resort. Catheter angiography needs active bleeding of at least 0.5 mL/min.`,
    },
    {
      id: 'q9',
      question: `A 3-year-old boy passes a large volume of painless, brick-red stool and becomes pale. Abdominal examination is normal. Which investigation is most likely to confirm the diagnosis?`,
      options: [
        `Abdominal ultrasound`,
        `Technetium-99m pertechnetate scan`,
        `Apt test of the stool`,
        `Contrast enema`,
        `Stool microscopy for ova and parasites`,
      ],
      correctAnswer: 1,
      explanation: `Painless, large-volume rectal bleeding in a young child suggests a Meckel's diverticulum with ectopic gastric mucosa causing ileal ulceration. A technetium-99m pertechnetate scan detects the ectopic gastric mucosa. Ultrasound and contrast enema are used for intussusception, which typically causes colicky pain, a mass and redcurrant jelly stool. The Apt test distinguishes maternal from neonatal blood in newborns. Stool microscopy helps in infective colitis, which usually causes diarrhoea rather than painless brisk bleeding.`,
    },
    {
      id: 'q10',
      question: `A 35-year-old farmer from a riverine community presents with massive haematemesis. He has marked splenomegaly but no jaundice, ascites or encephalopathy, and liver function tests are near normal. Endoscopy shows large oesophageal varices. What is the most likely underlying cause?`,
      options: [
        `Alcoholic cirrhosis`,
        `Budd-Chiari syndrome`,
        `Hepatocellular carcinoma`,
        `Hepatosplenic schistosomiasis`,
        `Right heart failure`,
      ],
      correctAnswer: 3,
      explanation: `Varices with massive splenomegaly and preserved liver function in a young man with freshwater exposure strongly suggest hepatosplenic schistosomiasis (Schistosoma mansoni), causing presinusoidal periportal fibrosis and non-cirrhotic portal hypertension. Alcoholic cirrhosis usually causes signs of liver failure. Budd-Chiari syndrome presents with painful hepatomegaly and ascites. Hepatocellular carcinoma typically arises on a background of cirrhosis with deranged liver function. Right heart failure causes hepatic congestion rather than isolated varices.`,
    },
    {
      id: 'q11',
      question: `A 66-year-old man on aspirin 75 mg daily after a coronary stent placed two years ago has a bleeding duodenal ulcer successfully treated endoscopically. When should aspirin be resumed?`,
      options: [
        `Never; he should switch to clopidogrel`,
        `As soon as haemostasis is achieved, with PPI cover`,
        `After 8 weeks, once the ulcer has healed`,
        `After confirmation of H. pylori eradication`,
        `Only if he develops angina`,
      ],
      correctAnswer: 1,
      explanation: `For secondary cardiovascular prevention, aspirin should be resumed as soon as haemostasis is achieved, with PPI co-therapy. Sung and colleagues (2010) showed that continuing aspirin slightly increased rebleeding but reduced all-cause mortality. Clopidogrel alone carries a higher rebleeding risk than aspirin plus PPI. Waiting 8 weeks or for H. pylori eradication exposes him to thrombotic events. Waiting for angina risks myocardial infarction or stent thrombosis.`,
    },
    {
      id: 'q12',
      question: `A 72-year-old woman has a massive lower GI bleed. Upper endoscopy is normal, CT angiography shows no extravasation, colonoscopy is impossible because of blood, and she continues to need transfusion with recurrent hypotension. No interventional radiology is available. What is the most appropriate operation?`,
      options: [
        `Right hemicolectomy, since right-sided diverticula bleed more often`,
        `Sigmoid colectomy, since sigmoid diverticula are most common`,
        `Hartmann's procedure`,
        `Transverse loop colostomy`,
        `Subtotal colectomy with end ileostomy after excluding anorectal and small bowel sources`,
      ],
      correctAnswer: 4,
      explanation: `When colonic bleeding cannot be localised and the patient keeps bleeding, subtotal colectomy with end ileostomy is the safest operation, after excluding an anorectal source by rigid proctoscopy and a small bowel source by on-table enteroscopy where possible. Blind segmental resection, whether right hemicolectomy, sigmoid colectomy or Hartmann's procedure, has unacceptably high rebleeding and mortality. A loop colostomy does not control bleeding and only diverts the faecal stream.`,
    },
    {
      id: 'q13',
      question: `A patient with variceal bleeding continues to bleed despite terlipressin and two attempts at band ligation. TIPS will be available in 12 hours. What is the most appropriate bridging measure?`,
      options: [
        `Balloon tamponade with a Sengstaken-Blakemore or Minnesota tube after intubation`,
        `Emergency oesophageal transection`,
        `Intravenous vitamin K and fresh frozen plasma`,
        `Intravenous propranolol`,
        `Further crystalloid to maintain a systolic pressure above 120 mmHg`,
      ],
      correctAnswer: 0,
      explanation: `Balloon tamponade is an effective temporary bridge to TIPS for refractory variceal bleeding, ideally for less than 24 hours and after airway protection. A covered oesophageal stent is an alternative where available. Emergency oesophageal transection carries high mortality in cirrhosis and is rarely used. Correcting INR with vitamin K and FFP does not control variceal bleeding. Propranolol is withheld in acute bleeding with hypotension. Aggressive fluids raise portal pressure and worsen bleeding.`,
    },
    {
      id: 'q14',
      question: `A 66-year-old man had an abdominal aortic aneurysm repaired with a Dacron graft four years ago. He has a small episode of haematemesis that stops spontaneously. He is now stable. What is the most appropriate next step?`,
      options: [
        `Discharge with outpatient endoscopy in two weeks`,
        `Oral PPI and observation overnight`,
        `Barium meal`,
        `Urgent CT angiography and endoscopy to the third and fourth parts of the duodenum`,
        `H. pylori serology`,
      ],
      correctAnswer: 3,
      explanation: `GI bleeding in a patient with a previous aortic graft suggests an aortoenteric fistula until proved otherwise. A small herald bleed often precedes catastrophic haemorrhage, so urgent CT angiography and endoscopy reaching the distal duodenum, with early vascular surgical involvement, are required. Discharge or overnight observation risks fatal haemorrhage. A barium meal is insensitive and delays diagnosis. H. pylori serology addresses a peptic cause but does not exclude the lethal diagnosis.`,
    },
    {
      id: 'q15',
      question: `Which statement best describes the role of pre-endoscopic proton pump inhibitor therapy in suspected non-variceal UGIB?`,
      options: [
        `It reduces mortality and should be given to all patients`,
        `It reduces the need for surgery and replaces early endoscopy in stable patients`,
        `It downstages high-risk stigmata but does not reduce mortality, rebleeding or surgery`,
        `It is contraindicated before endoscopy because it masks lesions`,
        `It should be given only to patients with known H. pylori infection`,
      ],
      correctAnswer: 2,
      explanation: `Meta-analyses show that PPI before endoscopy reduces the proportion of patients with high-risk stigmata at endoscopy and thus the need for endoscopic therapy, but it does not reduce mortality, rebleeding or surgery. Guidelines differ: ESGE says it may be considered, whereas NICE advises against routine use. It never replaces endoscopy. It does not mask lesions to a harmful degree. Its use is not restricted to H. pylori positive patients.`,
    },
    {
      id: 'q16',
      question: `A 40-year-old man with alcoholic cirrhosis, Child-Pugh score 11, is admitted with oesophageal variceal bleeding controlled by band ligation and terlipressin. TIPS is available. What further management offers the best survival?`,
      options: [
        `Continue terlipressin for 5 days, then start propranolol and repeat banding`,
        `Surgical portocaval shunt within 48 hours`,
        `Sclerotherapy at 1 week`,
        `Balloon tamponade for 48 hours`,
        `Pre-emptive TIPS within 72 hours, ideally within 24 hours`,
      ],
      correctAnswer: 4,
      explanation: `In high-risk patients (Child-Pugh C 10–13, or B over 7 with active bleeding at endoscopy), pre-emptive TIPS within 72 hours, ideally within 24, improved survival in the trial by García-Pagán and colleagues and is endorsed by Baveno VII. Standard drug and banding prophylaxis is suitable for lower-risk patients. Surgical shunts carry high mortality in decompensated cirrhosis. Sclerotherapy is inferior to banding. Prolonged balloon tamponade risks oesophageal necrosis and is unnecessary once bleeding is controlled.`,
    },
    {
      id: 'q17',
      question: `A 2-day-old baby has a bloody vomit. The baby is well, pink and feeding, and the mother has cracked, bleeding nipples. Which test best guides management?`,
      options: [
        `Upper GI endoscopy`,
        `Coagulation screen and platelet count only`,
        `Apt test of the vomitus`,
        `Abdominal X-ray`,
        `Upper GI contrast study`,
      ],
      correctAnswer: 2,
      explanation: `In a well neonate whose mother has bleeding nipples, swallowed maternal blood is likely. The Apt test distinguishes adult haemoglobin, which turns brown with alkali, from fetal haemoglobin, which remains pink. If the blood is maternal, no further investigation is needed. Endoscopy is invasive and unnecessary. A coagulation screen is appropriate if neonatal blood is confirmed, especially if vitamin K was missed. X-ray and contrast studies are for suspected obstruction or necrotising enterocolitis.`,
    },
    {
      id: 'q18',
      question: `A 60-year-old man is having endoscopy for a brisk UGIB. Which pre-endoscopy measure most improves the view and reduces the need for repeat endoscopy?`,
      options: [
        `Intravenous erythromycin 250 mg given 30–120 minutes before endoscopy`,
        `Large-bore nasogastric lavage with ice-cold saline`,
        `Oral metoclopramide 10 mg`,
        `Intravenous hyoscine butylbromide`,
        `Intravenous tranexamic acid`,
      ],
      correctAnswer: 0,
      explanation: `Erythromycin is a motilin agonist that promotes gastric emptying of blood and clots. Given intravenously before endoscopy, it improves mucosal visualisation and reduces the need for second-look endoscopy, and is recommended by ESGE and ACG in the absence of QT prolongation. Nasogastric lavage is uncomfortable and less effective; ice-cold saline has no haemostatic benefit. Oral metoclopramide is unreliable in a vomiting patient. Hyoscine slows gastric motility. Tranexamic acid does not help.`,
    },
    {
      id: 'q19',
      question: `A 78-year-old woman with aortic stenosis has recurrent iron deficiency anaemia and intermittent melaena. Colonoscopy shows several flat red vascular lesions in the caecum. What is the most appropriate initial treatment?`,
      options: [
        `Right hemicolectomy`,
        `Mesenteric angiography and embolisation`,
        `Long-term tranexamic acid`,
        `Endoscopic argon plasma coagulation with iron replacement`,
        `Observation without treatment`,
      ],
      correctAnswer: 3,
      explanation: `Flat red caecal vascular lesions in an elderly patient with aortic stenosis are angioectasia (Heyde syndrome). First-line treatment is endoscopic argon plasma coagulation with iron replacement; aortic valve replacement may reduce bleeding. Right hemicolectomy is reserved for refractory bleeding from a localised segment. Embolisation is for active brisk bleeding, which is absent here. Tranexamic acid is not established and carries thrombotic risk. Observation leaves ongoing anaemia untreated.`,
    },
    {
      id: 'q20',
      question: `A pregnant woman at 22 weeks' gestation with known portal hypertension presents with haematemesis. Endoscopy confirms bleeding oesophageal varices. Which vasoactive drug is preferred?`,
      options: [
        `Terlipressin`,
        `Octreotide`,
        `Vasopressin`,
        `Propranolol`,
        `Isosorbide mononitrate`,
      ],
      correctAnswer: 1,
      explanation: `Octreotide is preferred in pregnancy because terlipressin and vasopressin cause uterine contraction and placental ischaemia, threatening the fetus. Octreotide reduces splanchnic blood flow without these effects. Endoscopic band ligation is safe in pregnancy. Propranolol is used for prophylaxis, not acute bleeding, and is withheld with hypotension. Isosorbide mononitrate is not an acute vasoactive treatment for variceal haemorrhage and can worsen hypotension.`,
    },
    {
      id: 'q21',
      question: `A 50-year-old man has a giant posterior duodenal ulcer bleeding at laparotomy. After opening the duodenum, the surgeon decides to under-run the vessel. Which suture placement best secures haemostasis?`,
      options: [
        `A single figure-of-eight stitch across the ulcer base`,
        `Two sutures placed superiorly and inferiorly only`,
        `Packing of the ulcer with oxidised cellulose`,
        `Sutures superior and inferior to the vessel plus a medial U-stitch for the transverse pancreatic branch`,
        `Ligation of the common hepatic artery`,
      ],
      correctAnswer: 3,
      explanation: `The gastroduodenal artery has inflow from above (common hepatic) and collateral flow from below (pancreaticoduodenal arcade), and a transverse pancreatic branch medially. Three-point ligation with superior and inferior sutures plus a medial U-stitch controls all three. A single figure-of-eight or two sutures leave the medial branch, causing rebleeding. Packing with oxidised cellulose does not control arterial bleeding. Common hepatic artery ligation is excessive and does not stop collateral flow from below.`,
    },
    {
      id: 'q22',
      question: `In the AIMS65 score for UGIB, which of the following variables is included?`,
      options: [
        `Serum albumin below 30 g/L`,
        `Blood urea above 10 mmol/L`,
        `Heart rate above 100/min`,
        `Presentation with melaena`,
        `Haemoglobin below 100 g/L`,
      ],
      correctAnswer: 0,
      explanation: `AIMS65 uses albumin below 30 g/L, INR above 1.5, altered mental status, systolic blood pressure of 90 mmHg or less, and age 65 years or more, and predicts in-hospital mortality. Blood urea, heart rate, melaena and haemoglobin are components of the Glasgow-Blatchford score, which predicts the need for intervention rather than mortality. Confusing these scores is a common examination error, so learn their components and what each predicts.`,
    },
    {
      id: 'q23',
      question: `A 30-year-old man has haematemesis after a night of heavy drinking and repeated retching. He is stable with a haemoglobin of 142 g/L. Endoscopy shows a non-bleeding linear tear at the gastro-oesophageal junction. What is the most appropriate management?`,
      options: [
        `Endoscopic band ligation of the tear`,
        `Antiemetics, PPI and early discharge`,
        `Surgical repair through a thoracotomy`,
        `Terlipressin infusion for 48 hours`,
        `Admission for high-dose PPI infusion for 72 hours`,
      ],
      correctAnswer: 1,
      explanation: `A non-bleeding Mallory-Weiss tear in a stable patient needs no endoscopic therapy, as most stop spontaneously and heal within days. Antiemetics to stop retching, a PPI, and early discharge are appropriate, with alcohol counselling. Band ligation or clips are reserved for actively bleeding tears. Thoracotomy is for Boerhaave perforation, a full-thickness rupture. Terlipressin is for variceal bleeding. High-dose PPI infusion is for high-risk peptic ulcer stigmata.`,
    },
    {
      id: 'q24',
      question: `A 64-year-old woman with a bleeding gastric ulcer on the lesser curve fails endoscopic therapy twice and undergoes laparotomy. What is the most appropriate surgical principle?`,
      options: [
        `Under-run the ulcer and leave it in situ without biopsy`,
        `Perform truncal vagotomy and drainage only`,
        `Perform total gastrectomy in all cases`,
        `Pack and close, planning relook surgery`,
        `Excise the ulcer, or resect it within a distal gastrectomy, and send it for histology`,
      ],
      correctAnswer: 4,
      explanation: `Bleeding gastric ulcers should be excised, by wedge excision or as part of a distal gastrectomy depending on site, because some apparently benign ulcers are malignant and excision also removes the bleeding vessel. Under-running without biopsy risks missing cancer and rebleeding. Vagotomy and drainage alone does not control bleeding or provide histology. Total gastrectomy is excessive for most benign ulcers. Packing is a damage-control measure for diffuse bleeding, not a discrete ulcer.`,
    },
    {
      id: 'q25',
      question: `A 55-year-old man presents to a district hospital without endoscopy with haematemesis and melaena. He has no history or stigmata of liver disease. After 1 litre of crystalloid his pulse is 110/min, blood pressure 100/70 mmHg and haemoglobin 82 g/L. Transfer to a centre with endoscopy is possible within 6 hours. What is the most appropriate approach?`,
      options: [
        `Immediate laparotomy at the district hospital`,
        `Tranexamic acid, then discharge if bleeding settles`,
        `Resuscitate, start IV PPI, transfuse if needed, and transfer with escort for endoscopy`,
        `Insert a Sengstaken-Blakemore tube before transfer`,
        `Observe for 48 hours before deciding on transfer`,
      ],
      correctAnswer: 2,
      explanation: `He has significant UGIB but responds to resuscitation, so he should be stabilised, given a PPI, transfused restrictively if needed, and transferred with an escort for endoscopy, the definitive diagnostic and therapeutic step. Laparotomy without localisation is reserved for exsanguinating bleeding that cannot wait. Tranexamic acid does not reduce death. Balloon tamponade is for suspected variceal bleeding failing other measures. Delaying transfer risks rebleeding without access to endoscopic therapy.`,
    },
  ],
};

export default article;
