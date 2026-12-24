import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Acute Cholecystitis: From Diagnosis to Definitive Management",
  overview: `Acute cholecystitis is acute inflammation of the gallbladder. In about nine of every ten patients it follows obstruction of the cystic duct or gallbladder neck by a gallstone, and in the remainder it arises without stones, usually in a patient who is already critically ill. It is one of the commonest reasons for an emergency surgical admission worldwide, and it is a disease in which the decisions of the first few days decide the outcome: whether the diagnosis is made correctly, whether the severity is graded honestly, whether the patient is fit for early surgery, and whether the surgeon operating on an inflamed gallbladder knows when to stop.

For many years gallstone disease was taught in African medical schools as a condition of Western populations, and older Nigerian surgeons can remember a time when cholecystectomy was an unusual operation on a general surgical list. That picture has changed. Gallstones are now encountered regularly in Nigerian teaching hospitals, helped by wider availability of abdominal ultrasound, an ageing urban population, rising obesity and diabetes, and the large population of patients with sickle cell disease who form pigment stones from childhood. Patients still often present late, after days of pain treated at home or in a patent medicine store, and they may arrive with an empyema, a gangrenous gallbladder or a pericholecystic abscess rather than an early, simple attack.

This lecture is written for final-year medical students on the Surgery 3 posting and for surgical residents preparing for the WACS and NPMCN Part I and Part II examinations. It begins with definitions, epidemiology and the surgical anatomy of the gallbladder and the hepatocystic triangle, because the anatomy explains both the disease and the most feared complication of its treatment, bile duct injury. It then describes the pathophysiology of calculous and acalculous cholecystitis and the pathological stages through which an untreated gallbladder passes.

The clinical half of the lecture sets out the Tokyo Guidelines 2018 (TG18) diagnostic criteria and severity grades in tables, the clinical features and differential diagnosis, and the interpretation of blood tests, ultrasound, computed tomography, cholescintigraphy and magnetic resonance cholangiopancreatography. Management is presented as decision algorithms: resuscitation and antibiotics, the choice and timing of cholecystectomy, the role of gallbladder drainage in the patient who is too ill for surgery, and the management of associated common bile duct stones. The operative principles of laparoscopic and open cholecystectomy, the critical view of safety, and the bailout procedures for the difficult gallbladder are described step by step. The lecture closes with the complications of the disease and of its treatment, special groups (the elderly, pregnancy, children and patients with sickle cell disease, diabetes and critical illness), prognosis, and the practice of gallbladder surgery where resources are limited.`,
  learningObjectives: [
    "Define acute calculous and acalculous cholecystitis, and distinguish them from biliary colic, chronic cholecystitis, empyema, gangrene and perforation of the gallbladder.",
    "Describe the surgical anatomy of the gallbladder, cystic duct, cystic artery and hepatocystic triangle, including the common variants that predispose to bile duct injury.",
    "Explain the pathophysiology of calculous and acalculous cholecystitis, the microbiology of infected bile, and the pathological progression from oedematous to gangrenous and perforated cholecystitis.",
    "Apply the Tokyo Guidelines 2018 diagnostic criteria and severity grades to a patient, and interpret the blood tests and imaging used to make and stage the diagnosis.",
    "Construct a management plan for each severity grade, including resuscitation, antibiotic choice and duration, the timing of cholecystectomy, and the indications for percutaneous or endoscopic gallbladder drainage.",
    "Describe the steps of laparoscopic cholecystectomy, the critical view of safety and the bailout options (subtotal cholecystectomy, fundus-first dissection, conversion and drainage) for the difficult gallbladder.",
    "Recognise and manage the complications of acute cholecystitis and of cholecystectomy, including bile leak and bile duct injury, using the Strasberg classification.",
    "Adapt management for the elderly, pregnant women, children, patients with sickle cell disease or diabetes, the critically ill, and patients treated in hospitals without laparoscopic or interventional radiology services."
  ],
  sections: [
    {
      title: "Definitions and Terminology",
      content: `Precise vocabulary matters in gallbladder disease, because each term implies a different pathology, a different urgency and a different plan.

| Term | Definition | Key distinguishing feature |
|---|---|---|
| Biliary colic | Pain from transient obstruction of the gallbladder outlet by a stone | Pain settles within hours; no fever, no persistent tenderness, normal white cell count |
| Acute calculous cholecystitis | Acute inflammation of the gallbladder associated with gallstones, usually impacted in the neck or cystic duct | Pain beyond 6 hours, local tenderness, systemic inflammation, imaging signs |
| Acute acalculous cholecystitis | Acute inflammation of the gallbladder without stones | Usually in the critically ill, the injured, the burned or the septic patient |
| Chronic cholecystitis | Fibrosis and chronic inflammation of the gallbladder wall from repeated attacks | Thick, contracted gallbladder; a histological rather than a clinical diagnosis |
| Mucocele (hydrops) | Distended gallbladder full of mucus after outlet obstruction without infection | Large, non-tender or mildly tender palpable gallbladder |
| Empyema | Gallbladder filled with pus | Swinging fever, toxicity, tender mass |
| Gangrenous cholecystitis | Transmural necrosis of the gallbladder wall from ischaemia | Common in the elderly and diabetic; may have surprisingly few signs |
| Emphysematous cholecystitis | Gas in the gallbladder wall or lumen from gas-forming organisms | Diabetes, older men; high risk of perforation |
| Perforated gallbladder | Breach of the gallbladder wall | Free (biliary peritonitis), contained (pericholecystic abscess) or into bowel (fistula) |
| Xanthogranulomatous cholecystitis | Destructive inflammation with lipid-laden macrophages | Mimics carcinoma on imaging and at operation |

**Cholecystectomy** is removal of the gallbladder. **Cholecystostomy** is drainage of the gallbladder, by a percutaneous catheter, an endoscopic stent or an open tube, without removing it. **Subtotal cholecystectomy** removes most of the gallbladder but leaves part of the wall, usually the posterior wall on the liver and part of Hartmann's pouch, when the hepatocystic triangle cannot be safely dissected.

The **Tokyo Guidelines** are international consensus guidelines on acute cholangitis and acute cholecystitis, first published in 2007 (TG07) and revised in 2013 (TG13) and 2018 (TG18). TG18 is the current version and supplies the diagnostic criteria and severity grades used throughout this lecture. The **World Society of Emergency Surgery (WSES)** published its own acute calculous cholecystitis guidelines, last updated in 2020, which agree with TG18 on most points but differ on the time window for early surgery and on the use of drainage in high-risk patients.`
    },
    {
      title: "Epidemiology and Risk Factors",
      content: `Gallstones are common. In Western Europe and North America they are found in roughly 10–15% of adults, with higher figures in some indigenous American populations and lower figures in parts of Asia and sub-Saharan Africa. Most stones never cause symptoms: only about 1–2% of people with silent stones develop symptoms each year. Once symptoms have begun, however, the risk of further attacks and of complications such as acute cholecystitis, cholangitis and pancreatitis rises considerably, which is why symptomatic stones are an indication for cholecystectomy.

Acute cholecystitis is the commonest complication of gallstones. Around 90–95% of cases are calculous and 5–10% are acalculous. Calculous cholecystitis is more common in women, reflecting the female predominance of gallstones, but the sex difference narrows in acute cholecystitis and men tend to have more severe disease and higher rates of gangrene and conversion at operation. Severity and mortality rise steeply with age.`,
      subsections: [
        {
          title: "Nigeria and West Africa",
          content: `Reliable population prevalence data for gallstones in Nigeria are limited, and most published Nigerian experience consists of hospital case series rather than community surveys. The consistent message from these series is that gallstone disease is seen far more often than in the past, that women predominate, and that a substantial proportion of patients present with complicated disease. Several local factors are worth emphasising.

- **Sickle cell disease** is common in Nigeria, and chronic haemolysis produces black pigment stones from childhood. A child or adolescent with acute right upper quadrant pain and known sickle cell disease must be evaluated for cholecystitis and not simply labelled a vaso-occlusive crisis.
- **Delayed presentation** is common, often after self-medication with analgesics and antibiotics, which can mask fever and tenderness and allow progression to empyema or gangrene.
- **Typhoid fever** and other systemic infections remain causes of acalculous cholecystitis in our setting.
- **Rising obesity, diabetes and urban dietary change** are increasing the burden of cholesterol stones.

The honest position for a candidate in an examination is that gallstone disease is increasingly recognised in West Africa but that its true community prevalence is not well defined.`
        },
        {
          title: "Risk factors for gallstones and cholecystitis",
          content: `| Category | Risk factors |
|---|---|
| Demographic | Female sex, increasing age, family history, certain ethnic groups |
| Hormonal | Pregnancy, multiparity, oestrogen therapy, combined oral contraceptives |
| Metabolic | Obesity, diabetes mellitus, metabolic syndrome, hypertriglyceridaemia |
| Weight change | Rapid weight loss, very low calorie diets, bariatric surgery |
| Haemolysis | Sickle cell disease, hereditary spherocytosis, thalassaemia, malaria with haemolysis |
| Bile stasis | Prolonged fasting, total parenteral nutrition, spinal cord injury, somatostatin analogues |
| Ileal disease | Crohn's disease, ileal resection (loss of the enterohepatic circulation of bile salts) |
| Liver disease | Cirrhosis (pigment stones) |
| Drugs | Ceftriaxone (biliary sludge), fibrates, octreotide |

Risk factors specific to acalculous cholecystitis are those of critical illness: major trauma, extensive burns, major surgery (especially cardiac and vascular), sepsis, prolonged mechanical ventilation, shock with vasopressor support, total parenteral nutrition, multiple transfusions, and systemic infections including typhoid, HIV-related opportunistic infections and leptospirosis.`
        }
      ]
    },
    {
      title: "Surgical Anatomy of the Gallbladder",
      content: `Every complication of cholecystectomy is a failure of applied anatomy. The surgeon operating on an inflamed gallbladder works in tissue planes that oedema, fibrosis and bleeding have distorted, so the normal anatomy and its variants must be known well enough to recognise them when they are hidden.`,
      subsections: [
        {
          title: "The gallbladder and extrahepatic ducts",
          content: `The gallbladder is a pear-shaped sac, about 7–10 cm long, lying in the gallbladder fossa on the undersurface of segments IVb and V of the liver. Its capacity is about 30–50 mL. It is described as having a **fundus**, which projects beyond the inferior liver edge at the tip of the ninth costal cartilage where the lateral border of the right rectus meets the costal margin; a **body**, in contact with the duodenum and hepatic flexure; and a **neck**, which narrows into the cystic duct. A pouch on the neck, **Hartmann's pouch**, is a common site of stone impaction. The gallbladder is attached to the liver by the **cystic plate**, a layer of connective tissue continuous with the hilar plate. Small bile ducts (subvesical ducts, formerly called ducts of Luschka) occasionally run in or near the cystic plate and can leak if the dissection goes too deep into the liver bed.

The **cystic duct** is 2–4 cm long and contains the spiral valves of Heister. It usually joins the common hepatic duct at an acute angle on its right side to form the common bile duct, but it may run parallel to the hepatic duct for some distance, join it on its left side after passing behind it, or enter the right hepatic duct. A short or absent cystic duct is particularly dangerous because the gallbladder neck then lies directly on the bile duct.

The **common hepatic duct** is formed by the right and left hepatic ducts at the hilum. The **common bile duct** is about 7–8 cm long (with wide individual variation) and runs in the free edge of the lesser omentum (hepatoduodenal ligament), lateral to the hepatic artery and anterior to the portal vein, before passing behind the first part of the duodenum and through the head of the pancreas to the ampulla of Vater. A normal duct diameter on ultrasound is up to about 6 mm, increasing slightly with age and after cholecystectomy.`
        },
        {
          title: "The hepatocystic triangle and cystic artery",
          content: `**Calot's triangle**, as originally described, was bounded by the cystic duct, the common hepatic duct and the cystic artery. The area dissected at cholecystectomy is better called the **hepatocystic triangle**, bounded by the cystic duct below, the common hepatic duct medially and the inferior surface of the liver above. It contains the cystic artery, the cystic lymph node (of Lund or Mascagni), lymphatics, fat and sometimes an aberrant right hepatic duct or a looping right hepatic artery.

The **cystic artery** usually arises from the right hepatic artery within the hepatocystic triangle and divides into anterior (superficial) and posterior (deep) branches on the gallbladder. It may arise from the left hepatic, common hepatic or gastroduodenal artery, or there may be two cystic arteries. The **right hepatic artery** usually passes behind the common hepatic duct, but in a significant minority it crosses in front of it, and it may form a tortuous loop (the caterpillar hump) close to the gallbladder neck, where it can be mistaken for the cystic artery.

**Rouvière's sulcus** is a cleft on the inferior surface of the right lobe, present in most livers, which marks the level of the right portal pedicle. Dissection should begin and remain above (ventral to) a line drawn from Rouvière's sulcus to the base of segment IV. This simple landmark keeps the surgeon away from the common bile duct.`
        },
        {
          title: "Anatomical variants that cause injury",
          content: `| Variant | Hazard |
|---|---|
| Short or absent cystic duct | Gallbladder neck sits on the bile duct; clip may be placed across the common duct |
| Cystic duct running parallel to the hepatic duct | The common duct is mistaken for the cystic duct |
| Low insertion of an aberrant right posterior sectoral duct | The aberrant duct is divided as if it were the cystic duct |
| Cystic duct entering the right hepatic duct | Division of the right duct |
| Right hepatic artery anterior to the hepatic duct or looping near the neck | Arterial injury, troublesome bleeding, combined vasculobiliary injury |
| Accessory or double cystic artery | Bleeding after the first artery is clipped |
| Subvesical (Luschka) ducts | Postoperative bile leak from the liver bed |

The commonest mechanism of major bile duct injury is not anatomical variation, however, but **misidentification**: the common bile duct is mistaken for the cystic duct, usually because inflammation pulls the gallbladder neck and the common duct into alignment, and the surgeon accepts a visual impression without the proof offered by the critical view of safety.`
        }
      ]
    },
    {
      title: "Pathophysiology and Pathology",
      content: `The gallbladder concentrates hepatic bile five to ten times by absorbing water and electrolytes, and it contracts under the influence of cholecystokinin released from the duodenum after a fatty meal. Acute cholecystitis develops when this cycle of filling and emptying is interrupted and the trapped bile becomes an irritant and, often, an infected one.`,
      subsections: [
        {
          title: "Calculous cholecystitis",
          content: `The initiating event is impaction of a stone in Hartmann's pouch or the cystic duct. Simple obstruction alone does not reliably produce inflammation; experimentally, obstruction plus a chemical injury is needed. The sequence is as follows.

1. A stone obstructs the outlet, and the gallbladder continues to secrete mucus, raising intraluminal pressure.
2. Distension and the stone itself injure the mucosa. Mucosal phospholipase A releases lysolecithin from bile lecithin, and lysolecithin, together with concentrated bile salts, damages the epithelium.
3. Prostaglandins and other inflammatory mediators are released, increasing wall oedema and fluid secretion.
4. Rising wall tension compresses intramural vessels, producing venous congestion and then ischaemia, most marked at the fundus, which is furthest from the cystic artery.
5. Bacteria, present in bile in a proportion of cases at the outset, multiply in the stagnant bile and invade the damaged wall. Infection is usually secondary rather than the primary cause.
6. If obstruction persists, the wall becomes necrotic (gangrene), pus accumulates (empyema), and the wall may perforate.

In most patients the stone disimpacts, the gallbladder drains, and the attack settles over several days. This explains why conservative treatment usually works in the short term and why recurrence is common if the gallbladder is left in place.`
        },
        {
          title: "Microbiology of infected bile",
          content: `Bacteria are cultured from bile in a substantial proportion of patients with acute cholecystitis, more often in severe disease, the elderly and those with common duct stones. The organisms are those of the gut.

| Group | Common organisms |
|---|---|
| Gram-negative aerobes | Escherichia coli, Klebsiella species, Enterobacter species |
| Gram-positive aerobes | Enterococcus species, streptococci |
| Anaerobes | Bacteroides fragilis, Clostridium species (especially in emphysematous cholecystitis and in the elderly) |
| Special settings | Salmonella Typhi (typhoid), Pseudomonas and resistant Gram-negative organisms after previous biliary instrumentation or in healthcare-associated infection |

Bile should be sent for culture at operation or drainage in moderate and severe disease, because the results guide treatment if the patient fails to improve and they inform local antibiotic policy.`
        },
        {
          title: "Acalculous cholecystitis",
          content: `Acalculous cholecystitis is a disease of bile stasis and gallbladder ischaemia. In the critically ill patient, fasting removes the cholecystokinin stimulus, opioids and positive pressure ventilation impair emptying, and bile becomes concentrated and forms sludge. Hypotension, vasopressors and the systemic inflammatory response reduce gallbladder wall perfusion. The result is a distended, ischaemic gallbladder that progresses rapidly to gangrene and perforation, often in a sedated patient who cannot report pain.

Acalculous cholecystitis also occurs outside intensive care, in children and adults with systemic infections such as typhoid fever, viral illnesses, leptospirosis and HIV-associated opportunistic infection (cytomegalovirus, Cryptosporidium, microsporidia), and occasionally in vasculitis. Mortality is much higher than in calculous disease, largely because of the underlying illness and delayed diagnosis.`
        },
        {
          title: "Pathological stages",
          content: `TG18 describes a pathological progression that helps to explain what the surgeon finds at operation.

| Stage | Approximate timing | Findings |
|---|---|---|
| Oedematous cholecystitis | Days 2–4 | Congested, oedematous wall; dilated capillaries and lymphatics; mucosa intact; planes still easy to develop |
| Necrotising cholecystitis | Days 3–5 | Patchy haemorrhage and necrosis from raised pressure and ischaemia; full-thickness necrosis not yet established |
| Suppurative cholecystitis | Days 7–10 | Leucocytes invade the wall, intramural abscesses form; repair and fibrosis begin; the gallbladder shrinks and the planes become dense |
| Chronic cholecystitis | After repeated attacks | Fibrosis, mucosal atrophy, Rokitansky–Aschoff sinuses, contracted thick-walled gallbladder |

The practical lesson is that the gallbladder is easiest to remove in the first few days, while the inflammation is oedematous, and becomes more difficult as fibrosis develops in the second week. This is the biological basis of early cholecystectomy.`
        }
      ]
    },
    {
      title: "Diagnostic Criteria and Severity Grading (TG18)",
      content: `No single clinical sign, blood test or imaging finding is accurate enough to diagnose acute cholecystitis on its own. The Tokyo Guidelines therefore combine local signs, systemic inflammation and imaging into diagnostic criteria, and then grade severity, because severity rather than the diagnosis alone determines management.

| Criterion | Components |
|---|---|
| A. Local signs of inflammation | Murphy's sign; right upper quadrant mass, pain or tenderness |
| B. Systemic signs of inflammation | Fever; elevated C-reactive protein; elevated white cell count |
| C. Imaging findings | Imaging findings characteristic of acute cholecystitis |

**Suspected diagnosis**: one item in A plus one item in B.
**Definite diagnosis**: one item in A, one item in B, and C.

Acute hepatitis, other acute abdominal conditions and chronic cholecystitis must be excluded. The TG18 criteria have good sensitivity and specificity in validation studies and are simple enough to use at the bedside, which is why examiners expect them to be quoted accurately.`,
      subsections: [
        {
          title: "TG18 severity grades",
          content: `| Grade | Definition |
|---|---|
| Grade III (severe) | Acute cholecystitis with dysfunction of at least one organ system (see the next table) |
| Grade II (moderate) | Any one of: white cell count above 18,000/mm³; palpable tender mass in the right upper quadrant; duration of complaints longer than 72 hours; marked local inflammation (gangrenous cholecystitis, pericholecystic abscess, hepatic abscess, biliary peritonitis, emphysematous cholecystitis) |
| Grade I (mild) | Acute cholecystitis that meets neither the Grade III nor the Grade II criteria; mild inflammation in a healthy patient without organ dysfunction |

| Organ system | Definition of dysfunction for Grade III |
|---|---|
| Cardiovascular | Hypotension requiring dopamine 5 µg/kg/min or more, or any dose of noradrenaline |
| Neurological | Decreased level of consciousness |
| Respiratory | PaO2/FiO2 ratio below 300 |
| Renal | Oliguria or serum creatinine above 2.0 mg/dL |
| Hepatic | PT-INR above 1.5 |
| Haematological | Platelet count below 100,000/mm³ |

Note that the Grade II criteria are largely markers of a gallbladder that will be technically difficult to remove (a long history, a mass, intense leucocytosis, local complications), whereas the Grade III criteria are markers of a patient whose physiology is failing.`
        },
        {
          title: "Assessing the patient as well as the gallbladder",
          content: `TG18 asks the clinician to assess the patient's general condition alongside the severity grade, using the **Charlson Comorbidity Index (CCI)** and the **American Society of Anesthesiologists physical status (ASA-PS)** classification. A fit patient with Grade II disease may be a better candidate for early surgery than a frail patient with Grade I disease.

TG18 also identifies features in Grade III disease that predict a poor outcome from early surgery, sometimes called negative predictive factors: jaundice (total bilirubin 2 mg/dL or more), neurological dysfunction and respiratory dysfunction. By contrast, cardiovascular and renal dysfunction that responds promptly to resuscitation is described as favourable organ system failure. These distinctions are used in the management algorithm described later.

The **WSES** guidelines do not use the Tokyo grades for treatment selection in the same way; they emphasise early laparoscopic cholecystectomy for almost all fit patients and recommend assessment of operative risk with validated scores. In practice most units, including ours, grade with TG18 and then apply clinical judgement about fitness.`
        }
      ]
    },
    {
      title: "Clinical Features",
      content: `The typical patient is a woman in middle age with known gallstones or previous episodes of biliary colic, but acute cholecystitis occurs at every age, including in children with haemolytic disease, and its presentation in the elderly and the critically ill can be misleadingly quiet.`,
      subsections: [
        {
          title: "History",
          content: `- **Pain** begins in the epigastrium or right upper quadrant, often after a meal and often at night, like biliary colic. Unlike colic it does not settle within a few hours but persists beyond about 6 hours and becomes constant and localised to the right upper quadrant as the parietal peritoneum is involved.
- **Radiation** to the right shoulder tip or the inferior angle of the right scapula is common (referred pain via the phrenic nerve and dermatomes of the lower thoracic segments).
- **Nausea and vomiting** are frequent; anorexia is almost universal.
- **Fever** is usually low grade. High swinging fever and rigors suggest empyema, a pericholecystic abscess or cholangitis.
- **Jaundice** is not a feature of uncomplicated cholecystitis. Its presence should prompt a search for common bile duct stones, cholangitis or Mirizzi syndrome, although mild hyperbilirubinaemia can occur from inflammation alone.
- **Previous history** of biliary colic, dyspepsia with fatty food intolerance, sickle cell disease, diabetes, recent fasting or critical illness should be sought, as should self-medication with analgesics and antibiotics, which can mask the signs.`
        },
        {
          title: "Examination",
          content: `- The patient lies still, because movement hurts, and may be flushed and tachycardic.
- **Tenderness and guarding** in the right upper quadrant are the commonest signs. Rebound and rigidity confined to the right upper quadrant indicate localised peritonitis; generalised peritonitis suggests perforation.
- **Murphy's sign**: the examiner places the fingers below the right costal margin at the tip of the ninth costal cartilage and asks the patient to breathe in. The inflamed gallbladder descends onto the examining fingers and the patient catches the breath (inspiratory arrest) because of pain. The same manoeuvre on the left should not cause pain. Murphy's sign is reasonably specific but not sensitive, and it is often absent in the elderly.
- **Boas' sign** is hyperaesthesia below the right scapula.
- **A tender mass** in the right upper quadrant represents an inflamed gallbladder wrapped in omentum (a phlegmon), an empyema or a mucocele. A palpable mass is a Grade II criterion.
- **Jaundice** and signs of sepsis must be documented, because they change the grade and the plan.

Courvoisier's law states that in a jaundiced patient a palpable, non-tender gallbladder is unlikely to be due to stones; it is a law about obstructive jaundice and malignancy, and it should not be quoted as a feature of acute cholecystitis.`
        },
        {
          title: "Atypical presentations",
          content: `- **The elderly** may have little pain, no fever and minimal tenderness, yet have gangrene or perforation. Confusion, falls, tachycardia or unexplained leucocytosis may be the only clues.
- **Diabetic patients** may have blunted pain because of autonomic neuropathy and are prone to emphysematous and gangrenous cholecystitis.
- **The critically ill** patient with acalculous disease is often sedated and ventilated; unexplained fever, rising inflammatory markers, worsening organ function or intolerance of feeds should prompt a bedside ultrasound.
- **Pregnant women** may have the pain displaced upwards by the gravid uterus, and leucocytosis is physiological.
- **Children** may present with vague abdominal pain and vomiting, and in sickle cell disease the picture overlaps with an abdominal crisis.`
        },
        {
          title: "Differential diagnosis",
          content: `| Condition | Features that help to distinguish it |
|---|---|
| Biliary colic | Pain settles within hours; no fever or persistent tenderness; normal gallbladder wall |
| Acute cholangitis | Fever with rigors, jaundice and pain (Charcot's triad); dilated bile duct; cholestatic liver tests |
| Acute pancreatitis | Epigastric pain radiating to the back; serum lipase or amylase above three times normal |
| Perforated peptic ulcer | Sudden onset, generalised peritonitis, free gas under the diaphragm |
| Acute appendicitis (high or retrocaecal) | Migratory pain; tenderness more lateral and lower; normal gallbladder on ultrasound |
| Amoebic or pyogenic liver abscess | Tender hepatomegaly, intercostal tenderness, liver lesion on ultrasound with a normal gallbladder |
| Acute viral or alcoholic hepatitis | Very high transaminases; reactive gallbladder wall thickening without distension or stones |
| Right lower lobe pneumonia or pleurisy | Cough, pleuritic pain, chest signs, chest radiograph changes |
| Right pyelonephritis or ureteric colic | Loin pain, urinary symptoms, renal angle tenderness, abnormal urinalysis |
| Myocardial infarction (inferior) | Epigastric pain, risk factors, ECG and troponin changes |
| Fitz-Hugh–Curtis syndrome | Young woman, pelvic inflammatory disease, perihepatitis |
| Sickle cell abdominal crisis | Known SCD, other crisis features, normal gallbladder |

An important trap is the thick gallbladder wall that is not cholecystitis. Wall thickening is seen in hypoalbuminaemia, ascites, congestive cardiac failure, cirrhosis, acute hepatitis, nephrotic syndrome and after a meal. In these conditions the gallbladder is usually not distended, the sonographic Murphy's sign is negative, and the clinical context explains the finding.`
        }
      ]
    },
    {
      title: "Investigations and Their Interpretation",
      content: `Investigations in suspected acute cholecystitis have four aims: to confirm the diagnosis, to grade severity, to detect associated common bile duct stones or complications, and to assess fitness for anaesthesia and surgery.`,
      subsections: [
        {
          title: "Blood tests",
          content: `| Test | Typical finding | Interpretation |
|---|---|---|
| Full blood count | Leucocytosis | A white cell count above 18,000/mm³ is a Grade II criterion; very low counts can occur in overwhelming sepsis; platelets below 100,000/mm³ indicate Grade III |
| C-reactive protein | Raised | A systemic criterion in TG18; very high values have been associated with gangrene in several studies |
| Liver function tests | Normal or mildly abnormal | Mild rises in bilirubin, ALP and transaminases occur with inflammation; bilirubin above about 4 mg/dL, a dilated duct or cholangitis suggests common duct stones |
| Lipase or amylase | Normal or mildly raised | A level above three times normal suggests gallstone pancreatitis |
| Urea, electrolytes and creatinine | Dehydration, acute kidney injury | Creatinine above 2.0 mg/dL indicates Grade III |
| Clotting (PT-INR) | Usually normal | INR above 1.5 indicates hepatic dysfunction (Grade III) and affects surgery and drainage |
| Blood glucose | Hyperglycaemia | Undiagnosed or poorly controlled diabetes |
| Blood cultures | Positive in some severe cases | Take before antibiotics in Grade II and III disease |
| Haemoglobin genotype | HbSS or HbSC | Essential in Nigerian patients with unexplained or young-onset gallstones |
| Arterial blood gas and lactate | Metabolic acidosis, raised lactate | Sepsis and hypoperfusion; PaO2/FiO2 below 300 indicates Grade III |

A pregnancy test is mandatory in women of reproductive age, and an ECG is needed in older patients and in those with epigastric pain, to exclude myocardial ischaemia.`
        },
        {
          title: "Transabdominal ultrasound",
          content: `Ultrasound is the first-line imaging test. It is cheap, widely available, free of radiation, repeatable at the bedside, and it also examines the bile duct, liver, pancreas and kidneys. Its limitations are operator dependence, obesity and bowel gas.

Findings that support acute cholecystitis:
- Gallstones, often impacted in the neck, with acoustic shadowing, or sludge.
- Gallbladder distension (enlargement beyond about 8 cm long or 4 cm transverse is often quoted).
- Wall thickening: a normal wall is 3 mm or less, and a wall of more than about 4 mm is the threshold most often used for acute cholecystitis, often with a layered, oedematous appearance (sources quote 4 mm or 5 mm).
- Pericholecystic fluid.
- **Sonographic Murphy's sign**: maximal tenderness when the probe presses directly over the gallbladder. It is one of the most useful single signs but is lost if the patient has received strong analgesia and is often absent in gangrene.
- Hyperaemia of the wall on colour Doppler.

Findings that suggest complicated disease: irregular or asymmetric wall with intraluminal membranes (sloughed mucosa) and absent wall perfusion suggest gangrene; gas in the wall producing bright echoes with dirty shadowing suggests emphysematous cholecystitis; a defect in the wall with a pericholecystic collection suggests perforation. A common bile duct wider than about 6 mm, or a duct stone, should be reported, because it changes management.`
        },
        {
          title: "Computed tomography",
          content: `Contrast-enhanced CT is less sensitive than ultrasound for gallstones (many stones are isodense with bile), but it is valuable when the diagnosis is uncertain, when complications are suspected, and when another diagnosis such as perforated ulcer, pancreatitis or malignancy needs to be excluded. CT shows wall thickening, pericholecystic fat stranding, fluid and abscess, gas in the wall or lumen, wall discontinuity or non-enhancement in gangrene, liver abscess, and features suggesting gallbladder carcinoma. It is also used to guide percutaneous drainage. In an elderly or critically ill patient with an equivocal ultrasound, a CT is often the most useful next step.`
        },
        {
          title: "Cholescintigraphy (HIDA scan)",
          content: `Hepatobiliary iminodiacetic acid (HIDA) scintigraphy uses a technetium-labelled tracer that is taken up by hepatocytes and excreted into bile. In a normal study the gallbladder fills within about an hour. In acute cholecystitis the obstructed cystic duct prevents filling, so the gallbladder is not visualised, while tracer passes through the common bile duct into the duodenum. Non-filling at 4 hours, or after morphine augmentation, is diagnostic of cystic duct obstruction.

HIDA has the highest diagnostic accuracy of the imaging tests for acute calculous cholecystitis, but it takes time, is not available out of hours in most hospitals (and is not widely available in Nigeria), and gives false positive results in fasting, critically ill and parenterally fed patients, in whom the gallbladder may fail to fill without being inflamed. Its main use is in the patient with a typical history but an equivocal ultrasound.`
        },
        {
          title: "Evaluating the common bile duct",
          content: `Between 10% and 20% of patients with symptomatic gallstones have stones in the common bile duct at some stage, and these must be identified before or during cholecystectomy. The American Society for Gastrointestinal Endoscopy (ASGE) 2019 guideline stratifies the risk.

| Risk | Criteria | Suggested approach |
|---|---|---|
| High | Common duct stone seen on ultrasound or cross-sectional imaging; ascending cholangitis; or total bilirubin above 4 mg/dL with a dilated duct | ERCP before cholecystectomy, or cholecystectomy with intraoperative cholangiography and duct exploration where expertise exists |
| Intermediate | Abnormal liver tests, age over 55, or a dilated duct on ultrasound | MRCP, endoscopic ultrasound, or intraoperative cholangiography or ultrasound |
| Low | None of the above | Cholecystectomy without further duct imaging |

**MRCP** is non-invasive, does not need contrast or radiation, and is accurate for stones larger than a few millimetres; it also defines ductal anatomy and Mirizzi syndrome. **Endoscopic ultrasound** is the most sensitive test for small duct stones. **ERCP** is reserved for treatment rather than diagnosis, because it carries a risk of pancreatitis, bleeding and perforation.`
        }
      ]
    },
    {
      title: "Initial Management",
      content: `Every patient with suspected acute cholecystitis is admitted. Initial treatment is the same whatever the eventual definitive plan, and it should begin in the emergency room while the diagnosis is being confirmed.`,
      subsections: [
        {
          title: "Resuscitation and supportive care",
          content: `1. Assess airway, breathing and circulation, and look for organ dysfunction (blood pressure, urine output, consciousness, oxygen saturation).
2. Secure intravenous access; send blood for full blood count, CRP, liver and renal function, lipase or amylase, clotting, glucose, group and save, haemoglobin genotype where relevant, and blood cultures if the patient is febrile or septic.
3. Give intravenous crystalloid to correct dehydration; in septic patients follow sepsis resuscitation principles and monitor urine output with a catheter.
4. Keep the patient nil by mouth initially, with a nasogastric tube only if vomiting is persistent or there is ileus. Patients with mild disease may resume oral fluids once pain settles.
5. Give adequate analgesia. Paracetamol 1 g intravenously or orally 6-hourly (maximum 4 g per day) and a non-steroidal anti-inflammatory drug such as diclofenac 75 mg intramuscularly or intravenously, where renal function and the bleeding risk allow, are effective; opioids may be added. Analgesia does not mask the diagnosis and should not be withheld.
6. Give venous thromboembolism prophylaxis with low molecular weight heparin and stockings unless contraindicated, especially in the elderly and the immobile.
7. Control blood glucose in diabetic patients.
8. Arrange ultrasound, grade the severity with TG18, and involve the surgical team (and critical care in Grade III) early.`
        },
        {
          title: "Antibiotic therapy",
          content: `Antibiotics are given to almost all patients with acute cholecystitis, although in truly mild disease their role is debated and some guidelines regard them as optional before early surgery. They should be started promptly, and within the first hour in septic patients, after blood cultures have been taken. The choice depends on severity, whether the infection is community or healthcare associated, and local resistance patterns. The regimens below follow the principles of TG18 and WSES; local antibiograms should take precedence.

| Setting | Suitable regimens (adult doses, intravenous) |
|---|---|
| Grade I, community acquired | Cefuroxime 1.5 g 8-hourly, or ceftriaxone 1–2 g once daily, or amoxicillin–clavulanate 1.2 g 8-hourly; metronidazole 500 mg 8-hourly may be added |
| Grade II, community acquired | Ceftriaxone 1–2 g once daily plus metronidazole 500 mg 8-hourly, or piperacillin–tazobactam 4.5 g 6–8-hourly |
| Grade III or healthcare associated | Piperacillin–tazobactam 4.5 g 6-hourly, or a carbapenem such as meropenem 1 g 8-hourly; consider vancomycin for enterococcal cover in healthcare-associated infection |
| Penicillin allergy | Ciprofloxacin 400 mg 12-hourly plus metronidazole 500 mg 8-hourly (subject to local resistance) |

**Duration**: in Grade I and II disease, once the gallbladder has been removed, antibiotics can be stopped within 24 hours unless there is spread of infection beyond the gallbladder wall. A French randomised trial (Regimbeau and colleagues, 2014) found no benefit from continuing amoxicillin–clavulanate after cholecystectomy for mild and moderate calculous cholecystitis. If there is a pericholecystic abscess, perforation, emphysematous or gangrenous change, TG18 recommends 4–7 days after source control. In Grade III disease, 4–7 days after source control is usual, with longer courses for bacteraemia with enterococci or streptococci. There is little trial evidence on duration for patients treated without surgery or drainage; a course of about a week, guided by the clinical response and the inflammatory markers, is common practice rather than a guideline standard.`
        },
        {
          title: "Monitoring the response",
          content: `Most patients with mild disease improve within 24–48 hours: pain lessens, fever settles and tenderness recedes. Failure to improve, or deterioration, should prompt a reassessment for gangrene, empyema, perforation, cholangitis or an alternative diagnosis, repeat imaging (often CT), and escalation to urgent cholecystectomy or drainage. A rising white cell count, spreading peritonitis, new organ dysfunction or a palpable enlarging mass are indications for action, not for a change of antibiotic.`
        }
      ]
    },
    {
      title: "Definitive Management: Choosing the Treatment",
      content: `Definitive treatment of acute calculous cholecystitis is cholecystectomy. The questions are when to operate, and what to do for the patient who cannot safely be operated on. The answers come from the severity grade, the patient's fitness, the duration of symptoms, and the expertise and facilities available.`,
      subsections: [
        {
          title: "TG18 management by grade",
          content: `**Grade I (mild)**
- Early laparoscopic cholecystectomy is the treatment of choice when the patient is fit (CCI 5 or less and ASA-PS 2 or less in the TG18 flowchart).
- In patients with significant comorbidity (CCI 6 or more, or ASA-PS 3 or more), antibiotics and observation are reasonable, with cholecystectomy later once the risk has been reassessed, or drainage if they fail to respond.

**Grade II (moderate)**
- Early laparoscopic cholecystectomy is recommended for fit patients in a centre with advanced laparoscopic expertise.
- Where the local inflammation is severe, the surgeon is less experienced, or the patient is unfit, antibiotics and supportive care are given; if the patient does not respond, urgent or early gallbladder drainage is performed, followed by delayed cholecystectomy.

**Grade III (severe)**
- Organ support and antibiotics are started immediately.
- Early laparoscopic cholecystectomy may be performed in an advanced centre if the organ failure is favourable (cardiovascular or renal dysfunction that reverses rapidly with resuscitation), there are no negative predictive factors (jaundice, neurological or respiratory dysfunction), and the patient is otherwise fit (CCI 3 or less and ASA-PS 2 or less in the TG18 flowchart).
- Otherwise urgent or early gallbladder drainage is performed, and delayed cholecystectomy is considered once the patient has recovered.

In every grade, the presence of biliary peritonitis or a perforated gallbladder requires urgent source control by surgery or drainage, whatever the comorbidity.`
        },
        {
          title: "Early versus delayed cholecystectomy",
          content: `Until the 1990s many surgeons treated acute cholecystitis with antibiotics and performed an interval cholecystectomy 6–12 weeks later, on the theory that operating on an inflamed gallbladder was dangerous. Randomised trials and meta-analyses have overturned this.

- Early laparoscopic cholecystectomy has similar or lower rates of complications and conversion compared with delayed surgery.
- Early surgery shortens the total hospital stay and lowers the overall cost, because there is only one admission.
- A substantial proportion of patients awaiting delayed surgery are readmitted with recurrent cholecystitis, pancreatitis or cholangitis before the planned operation, and some of these readmissions require emergency surgery at a less favourable time.
- In the ACDC trial (Gutt and colleagues, 2013), immediate cholecystectomy within 24 hours of admission had markedly lower morbidity than antibiotics followed by delayed cholecystectomy on days 7–45.

**What does "early" mean?** Older teaching, and many examiners, quote **within 72 hours of the onset of symptoms**, because the inflammation is still oedematous. TG18 prefers early cholecystectomy within 72 hours of onset where possible, but recommends early surgery in Grade I and II disease even when more than 72 hours have passed, in experienced hands and in a fit patient; the evidence for operating later in the first week is weaker than for operating within 72 hours. The WSES 2020 guidelines recommend early laparoscopic cholecystectomy as soon as possible, preferably within 7 days of admission and within 10 days of the onset of symptoms. For patients who present after about 10 days, WSES suggests that delayed cholecystectomy after about 6 weeks may be preferable, unless the patient deteriorates or has peritonitis or sepsis, which require urgent intervention.

The practical rule is therefore: operate on the index admission as soon as the patient is fit and a competent surgeon and theatre are available, and the earlier the better.`
        },
        {
          title: "Gallbladder drainage in high-risk patients",
          content: `Gallbladder drainage decompresses the infected gallbladder and provides source control without removing it. It is indicated for patients with moderate or severe cholecystitis who fail to respond to medical treatment and are unfit for cholecystectomy.

| Method | Description | Advantages | Disadvantages |
|---|---|---|---|
| Percutaneous transhepatic gallbladder drainage (PTGBD) | Catheter placed under ultrasound or CT guidance through the liver into the gallbladder | Can be done at the bedside under local anaesthesia; widely recommended first choice | Catheter dislodgement; external drain for weeks; bleeding risk with coagulopathy |
| Percutaneous transperitoneal drainage | Direct puncture of the gallbladder fundus | Avoids the liver in coagulopathy or liver disease | Higher risk of bile leak and dislodgement |
| Percutaneous aspiration | Needle aspiration without leaving a catheter | Simple | Often needs repeating; less effective |
| Endoscopic transpapillary drainage | Stent passed via ERCP through the cystic duct into the gallbladder | Internal drainage; useful with coagulopathy or ascites | Technically difficult; risk of post-ERCP pancreatitis |
| EUS-guided gallbladder drainage | Lumen-apposing metal stent from duodenum or stomach into the gallbladder | Internal drainage; good results in expert centres | Needs expertise; may make later cholecystectomy harder, so best kept for patients who will never have surgery |
| Open or laparoscopic cholecystostomy | Tube placed surgically into the gallbladder | Possible where no radiology is available | Needs anaesthesia; largely historical |

The CHOCOLATE trial (Loozen and colleagues, 2018) randomised high-risk but not moribund patients (APACHE II score 7–14) to laparoscopic cholecystectomy or percutaneous drainage. Cholecystectomy produced far fewer major complications, reinterventions and recurrent biliary disease, with no difference in mortality, and the trial was stopped early. The lesson is that age and comorbidity alone should not condemn a patient to a drain: drainage is for those who are genuinely unfit, not for those who are merely old.

After percutaneous drainage the catheter is left until the patient recovers and the tract matures, usually for several weeks. Before removal a cholangiogram through the tube confirms that the cystic duct is patent. Fit patients should then be offered interval cholecystectomy; in the frail, the catheter can be removed and the gallbladder left, accepting a risk of recurrence.`
        },
        {
          title: "Managing associated common duct stones",
          content: `When common duct stones coexist with acute cholecystitis the options are:

1. Preoperative ERCP with sphincterotomy and stone extraction, followed by laparoscopic cholecystectomy during the same admission. This is the commonest approach where ERCP is available, and it is mandatory first when cholangitis is present.
2. Laparoscopic cholecystectomy with laparoscopic common bile duct exploration (transcystic or through a choledochotomy) in a single stage, which is effective in expert hands and avoids ERCP.
3. Laparoscopic cholecystectomy with intraoperative cholangiography and postoperative ERCP if stones are confirmed.
4. Open cholecystectomy with choledochotomy, exploration and T-tube drainage, which remains appropriate in hospitals without ERCP or advanced laparoscopy.

If acute cholangitis is present, biliary drainage is the priority and is graded and timed according to the TG18 cholangitis guidelines; the gallbladder is dealt with once the cholangitis has settled.`
        }
      ]
    },
    {
      title: "Operative Principles",
      content: `Laparoscopic cholecystectomy is the standard operation for acute cholecystitis. It is also the operation most associated with litigation in general surgery, because a bile duct injury turns a routine procedure for a benign disease into a life-changing event. The principles below are written as a safety culture as much as a technique.`,
      subsections: [
        {
          title: "Preparation and positioning",
          content: `- Obtain informed consent that includes the possibility of conversion to open surgery, subtotal cholecystectomy, drain placement, bile leak, bleeding, bile duct injury and retained stones.
- Give prophylactic or therapeutic antibiotics as appropriate to the severity grade.
- Position the patient supine with the table tilted head up and rotated to the left; the surgeon usually stands on the left (or between the legs in the European position).
- Use an open (Hasson) or closed technique for the umbilical port with care, then place epigastric and two right subcostal ports. Pressure of 12–14 mmHg is usual.
- Decompress a tense, distended gallbladder with a needle or suction trocar early, so that it can be grasped and retracted.`
        },
        {
          title: "Dissection and the critical view of safety",
          content: `1. Retract the fundus cephalad over the liver and Hartmann's pouch laterally and inferiorly, to open the hepatocystic triangle and separate the cystic duct from the common duct.
2. Identify Rouvière's sulcus and keep the dissection above the line from the sulcus to the base of segment IV.
3. Divide the peritoneum on both the anterior and posterior aspects of the gallbladder neck, staying close to the gallbladder.
4. Clear fat and fibrous tissue from the hepatocystic triangle by blunt dissection, using diathermy sparingly and never near the common duct.
5. Separate the lower third of the gallbladder from the cystic plate (the liver bed), so that the plate is seen behind the triangle.
6. Achieve the **critical view of safety (CVS)**, described by Strasberg in 1995, before any structure is clipped or divided.
7. Take a "time out" and document the CVS, ideally with a photograph or a two-view image.
8. Clip and divide the cystic artery and the cystic duct, then remove the gallbladder from the liver bed in the correct plane, and retrieve it in a bag.

The three components of the critical view of safety are:
- The hepatocystic triangle is cleared of fat and fibrous tissue (the common bile duct and common hepatic duct do not need to be exposed).
- The lower third of the gallbladder is separated from the liver to expose the cystic plate.
- Two, and only two, structures are seen entering the gallbladder: the cystic duct and the cystic artery.

The infundibular technique, in which the surgeon identifies the cystic duct by the way it flares into the gallbladder, is unreliable in acute inflammation and is a recognised cause of the classical injury in which the common bile duct is mistaken for the cystic duct.`
        },
        {
          title: "Adjuncts to safe identification",
          content: `- **Intraoperative cholangiography** demonstrates the ductal anatomy and common duct stones. Routine use is debated, but selective use when the anatomy is unclear is sensible, and it should be interpreted carefully (a cholangiogram that does not show the hepatic ducts is abnormal).
- **Laparoscopic ultrasound** identifies the common duct and stones without contrast.
- **Near-infrared fluorescence cholangiography** with intravenous indocyanine green outlines the extrahepatic ducts in real time where the equipment exists.
- **Asking for help** from a second senior surgeon is a safety adjunct in its own right and should be normal practice when the anatomy is unclear.`
        },
        {
          title: "Grading the gallbladder at operation",
          content: `The TG18 severity grade is a clinical grade made before surgery. What the surgeon actually finds at laparoscopy is graded separately, and recording it makes operation notes, audit of conversion and comparison between surgeons meaningful. The **Parkland grading scale** (Madni and colleagues, 2018) is a simple five-point intraoperative scale based on the first view of the gallbladder, before any dissection.

| Parkland grade | Appearance at the start of the operation |
|---|---|
| 1 | Normal-looking gallbladder, no adhesions |
| 2 | Minor adhesions at the neck; otherwise normal |
| 3 | Any of: hyperaemia, pericholecystic fluid, adhesions to the body, distended gallbladder |
| 4 | Adhesions obscuring most of the gallbladder, or a grade 1–3 gallbladder that is intrahepatic or has an impacted stone |
| 5 | Any of: perforation, necrosis, or a gallbladder that cannot be seen because of adhesions |

Higher grades are associated with longer operations, more conversions, more bailout procedures and more bile leaks. TG18 also published intraoperative findings that predict a difficult operation, such as fibrotic scarring of the hepatocystic triangle and the gallbladder bed, an impacted stone in the neck, and severe inflammation around the triangle. The practical value of both is the same: a high grade at the first look is the moment to plan the bailout, call a senior colleague and lower the threshold for stopping, rather than to discover the difficulty after an hour of dissection.`
        },
        {
          title: "The difficult gallbladder and bailout options",
          content: `In severe inflammation the hepatocystic triangle may be obliterated by oedema, fibrosis or a large impacted stone. The SAGES Safe Cholecystectomy programme and TG18 both stress that when the CVS cannot be achieved after reasonable effort, the surgeon must stop and choose a bailout procedure rather than persist.

| Bailout option | Description | Notes |
|---|---|---|
| Subtotal cholecystectomy, fenestrating | Gallbladder opened, stones removed, free walls excised; the neck is left open or the cystic duct orifice is sutured from inside | Drain placed; higher rate of postoperative bile leak, usually settling or treated by ERCP |
| Subtotal cholecystectomy, reconstituting | The remnant of Hartmann's pouch is closed, creating a small gallbladder remnant | Lower bile leak rate but the remnant can form stones and cause recurrent symptoms |
| Fundus-first (top-down) dissection | Gallbladder separated from the liver bed starting at the fundus, working towards the neck | Must stay on the gallbladder; carries its own risk of vasculobiliary injury if the surgeon strays into the hilum |
| Conversion to open surgery | Change to laparotomy | Useful for bleeding or when laparoscopic progress is impossible, but open surgery does not by itself make the dissection safe |
| Cholecystostomy | Tube placed in the gallbladder; operation abandoned | For the unstable patient or the surgeon without the expertise to proceed |
| Abort and refer | Close, drain if needed, and transfer to an HPB unit | Honourable and often the safest choice |

The terminology of Strasberg and colleagues (2016) distinguishes fenestrating from reconstituting subtotal cholecystectomy, and it is worth using precisely in operation notes and examinations. Whichever bailout is used, a subhepatic drain is placed, the procedure is clearly documented, and the patient and the receiving team are told exactly what was done.`
        },
        {
          title: "Open cholecystectomy",
          content: `Open cholecystectomy is still frequently performed in Nigeria, where laparoscopic equipment, consumables or trained staff are not always available, and every surgical resident must be competent in it.

1. A right subcostal (Kocher) incision, about two fingerbreadths below and parallel to the costal margin, gives excellent access; an upper midline or right paramedian incision is an alternative.
2. Adhesions of omentum, duodenum and colon to the gallbladder are separated, staying on the gallbladder wall.
3. The hepatic flexure and duodenum are packed down and the liver retracted upwards.
4. A distended gallbladder is aspirated and the stones in Hartmann's pouch are milked back if possible.
5. The same principles of identification apply: the hepatocystic triangle is dissected, and the cystic duct and artery are identified with certainty before ligation. The critical view of safety can and should be obtained in open surgery.
6. If the triangle is hostile, a fundus-first dissection or a subtotal cholecystectomy is performed.
7. The cystic duct is ligated with absorbable or non-absorbable ligatures, the artery is ligated, and haemostasis in the liver bed is secured.
8. A subhepatic drain is placed when there is inflammation, a subtotal resection or concern about bile leak.

The gallbladder should be opened and examined in theatre and always sent for histology, because an unexpected carcinoma is occasionally found, particularly in elderly patients with long-standing stones.`
        }
      ]
    },
    {
      title: "Complications",
      content: `Complications arise from the disease itself, from delay in treating it, and from its treatment. Their recognition and management are favourite subjects for long cases, short cases and viva questions.`,
      subsections: [
        {
          title: "Complications of acute cholecystitis",
          content: `| Complication | Features | Management |
|---|---|---|
| Empyema | Swinging fever, toxicity, tender mass; pus-filled gallbladder on imaging | Urgent cholecystectomy or drainage with antibiotics |
| Gangrene | Elderly, diabetic, male; irregular wall and membranes on imaging | Urgent cholecystectomy; drainage if unfit |
| Perforation: free (acute) | Biliary peritonitis, sepsis | Resuscitation and emergency surgery with lavage |
| Perforation: subacute | Pericholecystic or liver abscess | Drainage and antibiotics, or cholecystectomy |
| Perforation: chronic | Cholecystoenteric fistula | Often silent until gallstone ileus or cholangitis |
| Emphysematous cholecystitis | Gas in wall or lumen; diabetes | Urgent cholecystectomy or drainage with anaerobic cover |
| Gallstone ileus | Small bowel obstruction in an elderly woman; pneumobilia | Enterolithotomy through a proximal enterotomy; fistula usually left |
| Mirizzi syndrome | Stone in the neck compresses or erodes into the common hepatic duct; jaundice | MRCP or ERCP for diagnosis; subtotal cholecystectomy, with duct repair or bilioenteric bypass for fistulas |
| Cholangitis and pancreatitis | From associated duct stones | Biliary drainage per guidelines |
| Liver abscess | Spread of infection | Drainage and antibiotics |

**Gallstone ileus** is classically recognised by **Rigler's triad** on imaging: small bowel obstruction, pneumobilia and an ectopic gallstone, usually in the terminal ileum. Enterolithotomy alone is usually preferred to a one-stage operation in the elderly, because adding cholecystectomy and fistula repair increases mortality; the fistula often closes spontaneously.

**Mirizzi syndrome** is graded by the Csendes classification, from type I (external compression of the common hepatic duct without a fistula) to types II–IV (cholecystobiliary fistula involving progressively more of the duct circumference) and type V (with an additional cholecystoenteric fistula). It is a trap at operation, because the inflamed gallbladder neck and the bile duct are fused, and attempts at a standard dissection cause major duct injury.`
        },
        {
          title: "Complications of cholecystectomy",
          content: `- **Bleeding** from the cystic artery, the liver bed or a hepatic artery branch. Blind clipping or diathermy in a pool of blood is how ducts and arteries are injured; apply pressure, improve exposure, and convert or call for help if needed.
- **Bile leak**, most commonly from the cystic duct stump (slipped clip, necrotic duct) or a subvesical duct in the liver bed, and less commonly from a bile duct injury. It presents with pain, fever, ileus, bile in the drain or a collection. Investigate with ultrasound or CT, drain any collection percutaneously, and perform ERCP with sphincterotomy and stenting, which reduces the pressure gradient and allows most leaks to seal.
- **Bile duct injury**, discussed below.
- **Retained common duct stones**, presenting with pain, jaundice, cholangitis or pancreatitis; treated by ERCP.
- **Spilled gallstones**, which can cause abscesses months later; retrieve them as far as possible.
- **Port site complications**: bleeding, infection, hernia.
- **Visceral injury** to duodenum or colon, often thermal and presenting late.
- **General complications**: chest infection, venous thromboembolism, cardiac events, and the complications of sepsis.`
        },
        {
          title: "Bile duct injury and its classification",
          content: `Major bile duct injury occurs in a small proportion of laparoscopic cholecystectomies, more often in acute cholecystitis than in elective surgery. It is recognised at operation in only a minority of cases; most present in the early postoperative days with bile leak, rising bilirubin, pain and sepsis, or later with a stricture. The **Strasberg classification** is the most widely used.

| Strasberg type | Description |
|---|---|
| A | Leak from the cystic duct or a subvesical duct in the liver bed; continuity of the main duct preserved |
| B | Occlusion of an aberrant right hepatic duct (part of the biliary tree is isolated) |
| C | Transection without ligation of an aberrant right hepatic duct (leaking) |
| D | Lateral injury to the main bile duct without loss of continuity |
| E | Circumferential injury of the main duct with loss of continuity, subdivided by level (types E1 to E5, after Bismuth) |

| Type E subgroup | Level |
|---|---|
| E1 | Common hepatic duct stump longer than 2 cm |
| E2 | Common hepatic duct stump shorter than 2 cm |
| E3 | Confluence preserved, no common hepatic duct remaining |
| E4 | Confluence destroyed; right and left ducts separated |
| E5 | E-type injury plus injury to an aberrant right duct |

**Principles of management**
- If an injury is recognised at operation and an experienced hepatobiliary surgeon is not available, do not attempt a repair. Place drains, document the findings and transfer the patient to an HPB unit. Inexpert primary repair worsens the long-term outcome.
- Postoperatively, control sepsis first: drain collections, give antibiotics, and support nutrition.
- Define the anatomy fully with MRCP and, where needed, percutaneous transhepatic cholangiography; look for an associated arterial injury with CT angiography, because a vasculobiliary injury affects the timing and outcome of repair.
- Type A leaks and many type D injuries are managed endoscopically.
- Type E injuries are usually treated by **Roux-en-Y hepaticojejunostomy** in an HPB centre, either early when there is no sepsis or delayed by several weeks once inflammation and sepsis have settled. End-to-end duct repair has a high stricture rate and is generally avoided for transection injuries.
- Long-term follow-up is needed for anastomotic stricture, cholangitis and secondary biliary cirrhosis.`
        }
      ]
    },
    {
      title: "Special Groups",
      content: `Several patient groups demand modified thinking. Most of them appear in examination questions because the standard algorithm needs adapting.`,
      subsections: [
        {
          title: "The elderly",
          content: `Elderly patients have more severe disease, higher rates of gangrene, empyema and perforation, more common duct stones and more comorbidity, yet they present with fewer signs. Mortality rises with age. Despite this, fit elderly patients benefit from early laparoscopic cholecystectomy, and age alone is not an indication for drainage instead of surgery, a view supported by the CHOCOLATE trial in high-risk patients. Frailty, cognitive state and comorbidity should be assessed formally. When drainage is used in the very frail, many patients do well without a subsequent cholecystectomy, though recurrence is possible.`
        },
        {
          title: "Pregnancy",
          content: `Acute cholecystitis is the second commonest non-obstetric surgical emergency in pregnancy after appendicitis. Ultrasound is safe and is the imaging test of choice; MRCP without gadolinium is used if duct stones are suspected; ERCP can be performed with appropriate shielding when clearly indicated.

Traditional teaching was to treat medically and defer surgery to the second trimester or after delivery. Current guidance from the Society of American Gastrointestinal and Endoscopic Surgeons (SAGES) is that laparoscopic cholecystectomy is safe in any trimester and is the treatment of choice for acute cholecystitis in pregnancy, because conservative management is associated with frequent recurrence, more hospital admissions and a higher risk of preterm labour and fetal loss from recurrent attacks and pancreatitis. Practical points:
- Left lateral tilt to avoid aortocaval compression in the second half of pregnancy.
- Open (Hasson) or left upper quadrant entry, with port positions adjusted to the fundal height.
- Insufflation pressure of 10–15 mmHg.
- Fetal heart monitoring before and after surgery, and involvement of the obstetric team.
- VTE prophylaxis, because pregnancy is a prothrombotic state.
- Avoid NSAIDs, generally from about 20 weeks (oligohydramnios) and certainly in the third trimester (premature closure of the ductus arteriosus); paracetamol and opioids are used.
- Cephalosporins and metronidazole are acceptable antibiotics.`
        },
        {
          title: "Children and sickle cell disease",
          content: `Gallstones in children are uncommon in high-income countries outside haemolytic disease, obesity and prolonged parenteral nutrition. In Nigeria, sickle cell disease is the dominant cause, and pigment stones may be present from early childhood. Children may present with biliary colic, acute cholecystitis, choledocholithiasis or pancreatitis, and the symptoms can be indistinguishable from an abdominal vaso-occlusive crisis. Ultrasound should be performed in any child with sickle cell disease and recurrent right upper quadrant pain.

Laparoscopic cholecystectomy is safe and is recommended for symptomatic stones in sickle cell disease. The perioperative care is what differs.
- Plan surgery jointly with the haematologist.
- The TAPS trial (Howard and colleagues, 2013) showed that preoperative transfusion reduced clinically important complications, chiefly acute chest syndrome, in patients with HbSS and HbSβ0 thalassaemia undergoing low and medium risk surgery. A simple top-up transfusion to a haemoglobin of about 100 g/L is the usual approach; exchange transfusion is reserved for those with a high baseline haemoglobin or very high-risk situations.
- Avoid hypothermia, dehydration, hypoxia and acidosis; give generous intravenous fluids and oxygen.
- Give good analgesia, incentive spirometry and early mobilisation to prevent acute chest syndrome.
- Consider elective cholecystectomy once the acute attack has settled if early surgery cannot be safely arranged.

Acalculous cholecystitis in children occurs with typhoid, viral infections, sepsis and Kawasaki disease, and usually settles with treatment of the underlying illness.`
        },
        {
          title: "Diabetes and emphysematous cholecystitis",
          content: `Diabetic patients have a higher risk of severe disease, infection, gangrene and emphysematous cholecystitis, and their pain may be blunted. Emphysematous cholecystitis, caused by gas-forming organisms such as Clostridium perfringens, Escherichia coli and Klebsiella, is more common in older men and in diabetics, and often involves an acalculous or ischaemic gallbladder. Gas appears in the wall or lumen on plain film, ultrasound or CT. The risk of gangrene and perforation is high, so management is urgent cholecystectomy, or percutaneous drainage if the patient is unfit, with broad-spectrum antibiotics that cover anaerobes, plus tight glucose control.`
        },
        {
          title: "Acalculous cholecystitis in the critically ill",
          content: `Suspect it in any intensive care patient with unexplained sepsis, right upper quadrant tenderness or worsening organ function. Bedside ultrasound shows a distended gallbladder with sludge, wall thickening, pericholecystic fluid and sometimes gas or a sloughed mucosa; CT helps when ultrasound is equivocal. HIDA scanning is unreliable in this group because fasting alone can prevent filling.

Treatment is source control and antibiotics. **Percutaneous cholecystostomy** is the usual first choice in the unstable patient and often produces rapid improvement. Cholecystectomy is required for gangrene, perforation or failure to improve after drainage. Once the patient recovers, interval cholecystectomy is often unnecessary in acalculous disease, because the precipitating condition has resolved, though it may be offered to fit patients. Prevention includes early enteral feeding and attention to perfusion.`
        },
        {
          title: "HIV and other infections",
          content: `Patients with advanced HIV disease can develop acalculous cholecystitis and AIDS cholangiopathy from cytomegalovirus, Cryptosporidium, microsporidia and other opportunistic organisms. Typhoid fever, with its characteristic stepwise fever, relative bradycardia and abdominal symptoms, can cause acalculous cholecystitis and, rarely, gallbladder perforation; the gallbladder is also a reservoir for the chronic carrier state of Salmonella Typhi. These causes should be considered in our setting when a young patient without gallstones has acute gallbladder inflammation in the context of a systemic febrile illness, and the underlying infection treated accordingly.`
        }
      ]
    },
    {
      title: "Practice in Resource-Limited Settings",
      content: `Many Nigerian and West African hospitals manage acute cholecystitis without one or more of the facilities assumed by international guidelines: round-the-clock ultrasound, CT, HIDA, MRCP, ERCP, interventional radiology, laparoscopic equipment, critical care beds or reliable blood supply. Guidelines remain useful, but they must be applied with judgement.`,
      subsections: [
        {
          title: "Diagnosis with limited imaging",
          content: `- The diagnosis is primarily clinical, using the TG18 local and systemic criteria; a suspected diagnosis can be made without imaging and treatment started.
- Point-of-care ultrasound performed by trained surgeons and residents is increasingly available and is valuable at night and in district hospitals. Every surgical resident should learn to image the gallbladder and bile duct.
- Where CT or MRCP is unavailable, clinical assessment of jaundice, liver function tests and ultrasound duct diameter can stratify the risk of duct stones, and intraoperative assessment or cholangiography can be used.
- Haemoglobin genotype, blood glucose and HIV status should be checked, because they change the cause and the plan.`
        },
        {
          title: "Treatment choices when facilities are limited",
          content: `- **Early cholecystectomy is still the aim.** Where laparoscopy is not available, an early open cholecystectomy by a competent surgeon is a better operation than a delayed one after recurrent attacks. The principles of safe identification, including the critical view of safety, apply equally to open surgery.
- **Where early surgery is not possible**, because of theatre access, the patient's finances, the lack of an experienced surgeon or a late presentation, conservative treatment with antibiotics and an elective cholecystectomy within about 6–12 weeks is acceptable. Patients must be warned of the risk of recurrence and given clear instructions to return.
- **Where interventional radiology is unavailable**, ultrasound-guided percutaneous drainage can be performed by a trained surgeon at the bedside, and an open cholecystostomy under local or regional anaesthesia remains a life-saving option in the septic, unfit patient.
- **Where ERCP is unavailable**, duct stones are managed by open or laparoscopic common bile duct exploration with T-tube drainage, or by referral.
- **Bile duct injury** must be referred to an HPB unit; the treating surgeon's responsibility is to drain, control sepsis, document and transfer.
- **Histology** of every gallbladder must be obtained, even where it costs the patient money, because a missed carcinoma is a serious error.`
        },
        {
          title: "Systems, cost and training",
          content: `Out-of-pocket payment is the norm for many Nigerian patients, and cost shapes every decision: whether imaging is done, whether surgery happens on the index admission, and whether the patient returns for a planned interval operation. A single admission with early surgery is usually cheaper overall than two admissions, and this argument should be made to patients and hospital managers. Units developing laparoscopic services should start with elective cases under supervision, establish a culture of the critical view of safety and photographic documentation, audit conversion and bile duct injury rates, and build referral links with hepatobiliary centres. Anaesthetic and critical care capacity, rather than surgical skill alone, often determines whether Grade III patients can be operated on early.`
        }
      ]
    },
    {
      title: "Prognosis and Follow-up",
      content: `The prognosis of acute calculous cholecystitis treated promptly is excellent. Mortality in mild and moderate disease after cholecystectomy is low, but it rises with age, comorbidity, Grade III disease, gangrene and perforation, and delayed treatment. Acalculous cholecystitis carries much higher mortality because of the underlying critical illness and the frequency of gangrene and perforation at diagnosis.

Without cholecystectomy, recurrent biliary events after an attack of calculous cholecystitis are common, which is why the gallbladder should be removed in all patients fit for surgery. After percutaneous drainage without subsequent cholecystectomy, a proportion of patients have recurrent cholecystitis, so the decision to leave the gallbladder in place should be deliberate and recorded.

After cholecystectomy most patients return to normal activity within one to two weeks after laparoscopic surgery and four to six weeks after open surgery. Some have persistent dyspepsia or diarrhoea, and a few have post-cholecystectomy symptoms from retained duct stones, a long cystic duct remnant, a stone-containing gallbladder remnant after reconstituting subtotal cholecystectomy, or a bile duct stricture. Persistent or new jaundice, cholangitis or pain after cholecystectomy should be investigated rather than dismissed.

At follow-up, review the histology. If an incidental gallbladder carcinoma is reported, the T stage determines further management: tumours confined to the lamina propria (T1a) are usually adequately treated by cholecystectomy with clear margins, while deeper tumours are referred for consideration of radical re-resection. Patients with sickle cell disease remain under haematology care, and diabetic patients need ongoing glycaemic management.`
    }
  ],
  keyPoints: [
    "About 90–95% of acute cholecystitis is calculous, from a stone impacted in the gallbladder neck or cystic duct; 5–10% is acalculous and occurs mainly in the critically ill.",
    "The TG18 diagnosis is suspected with one local sign (Murphy's sign, right upper quadrant pain, tenderness or mass) plus one systemic sign (fever, raised CRP or white cell count), and definite when imaging is also characteristic.",
    "Grade III (severe) cholecystitis means organ dysfunction; Grade II (moderate) means a white cell count above 18,000/mm³, a tender mass, symptoms beyond 72 hours or marked local inflammation; Grade I is neither.",
    "Ultrasound is the first-line imaging test; HIDA is the most accurate for cystic duct obstruction but is slow, often unavailable and unreliable in fasting, critically ill patients.",
    "Jaundice is not part of simple acute cholecystitis and should prompt a search for common duct stones, cholangitis or Mirizzi syndrome.",
    "Early laparoscopic cholecystectomy on the index admission, ideally within 72 hours of onset and up to about 7–10 days, is safer, shorter and cheaper overall than delayed surgery.",
    "Percutaneous gallbladder drainage is for patients who are genuinely unfit for surgery and fail to respond to medical treatment; age alone is not a contraindication to cholecystectomy.",
    "After cholecystectomy for Grade I and II disease, antibiotics can usually be stopped within 24 hours; longer courses are needed when infection has spread beyond the gallbladder wall.",
    "The critical view of safety must be achieved and documented before any structure is clipped or divided; misidentification of the common duct for the cystic duct is the commonest cause of major bile duct injury.",
    "When the critical view cannot be achieved, the surgeon should stop and use a bailout procedure, most often a subtotal cholecystectomy with drainage, rather than persist.",
    "A bile duct injury recognised at operation should be drained and referred to an HPB unit rather than repaired by an inexperienced surgeon; transection injuries are usually treated by Roux-en-Y hepaticojejunostomy.",
    "In Nigeria, sickle cell disease is a major cause of gallstones and cholecystitis in children and young adults, and preoperative transfusion reduces perioperative complications."
  ],
  examTips: [
    "Quote the TG18 diagnostic criteria in the A, B, C format and the three severity grades with their exact defining features; examiners commonly ask for the Grade II criteria in particular.",
    "When asked about timing, give both the classical answer (within 72 hours of onset) and the current guideline position (TG18 allows later in experienced hands; WSES within 7 days of admission and 10 days of onset), and say that they differ.",
    "List the three components of the critical view of safety precisely, and be ready to describe what you would do if it cannot be achieved.",
    "Know the Strasberg classification of bile duct injury, including the Bismuth-based E1 to E5 subgroups, and the principle of drain, control sepsis, define anatomy and refer.",
    "In a long case of gallstone disease in a young Nigerian patient, always ask about and test for sickle cell disease, and discuss perioperative transfusion and prevention of acute chest syndrome.",
    "Distinguish biliary colic, acute cholecystitis and acute cholangitis clearly in the viva: duration of pain, systemic signs, jaundice and imaging separate them.",
    "Be able to describe Rigler's triad of gallstone ileus and the Csendes classification of Mirizzi syndrome, and explain why a standard dissection is dangerous in Mirizzi syndrome."
  ],
  clinicalPearls: [
    "Murphy's sign is often absent in the elderly and in diabetic patients; a quiet abdomen in an old patient with leucocytosis can hide a gangrenous gallbladder.",
    "Give adequate analgesia early, but perform the sonographic Murphy's sign before strong opioids where possible, because it may be lost afterwards.",
    "A thick gallbladder wall without distension or a sonographic Murphy's sign is often due to hypoalbuminaemia, ascites, heart failure or hepatitis rather than cholecystitis.",
    "Decompress a tense gallbladder with a needle at the start of laparoscopy; a grasper will not hold a distended, oedematous fundus.",
    "Keep dissection above the line from Rouvière's sulcus to the base of segment IV, and stay on the gallbladder wall.",
    "If you find yourself clipping a large duct that seems to continue downwards, stop and reassess: the common bile duct is most often injured when it looks like a long cystic duct.",
    "Before removing a cholecystostomy catheter, perform a tube cholangiogram to confirm cystic duct patency and ensure the tract has matured.",
    "Send every gallbladder for histology; unexpected carcinoma is found occasionally, especially in elderly patients with long-standing stones."
  ],
  commonMistakes: [
    "Calling persistent pain with fever and tenderness biliary colic and discharging the patient with analgesics.",
    "Withholding analgesia for fear of masking signs, which is unnecessary and inhumane.",
    "Delaying cholecystectomy to 6–8 weeks in a fit patient with early disease, exposing them to recurrent attacks and a harder operation.",
    "Choosing percutaneous drainage for an elderly but fit patient purely because of age, when early cholecystectomy would give better results.",
    "Relying on the infundibular view and clipping a structure before the critical view of safety is achieved.",
    "Persisting with dissection in a hostile hepatocystic triangle, or using blind diathermy and clips to control bleeding there, instead of choosing a bailout procedure.",
    "Attempting primary repair of a recognised bile duct transection without hepatobiliary expertise rather than draining and referring.",
    "Ignoring jaundice in a patient with acute cholecystitis and failing to evaluate the common bile duct.",
    "Continuing antibiotics for a week after an uncomplicated cholecystectomy for mild disease."
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.",
    "Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):41–54.",
    "Okamoto K, Suzuki K, Takada T, et al. Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):55–72.",
    "Pisano M, Allievi N, Gurusamy K, et al. 2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. World J Emerg Surg. 2020;15:61.",
    "Gutt CN, Encke J, Köninger J, et al. Acute cholecystitis: early versus delayed cholecystectomy, a multicenter randomized trial (ACDC study, NCT00447304). Ann Surg. 2013;258(3):385–393.",
    "Loozen CS, van Santvoort HC, van Duijvendijk P, et al. Laparoscopic cholecystectomy versus percutaneous catheter drainage for acute cholecystitis in high risk patients (CHOCOLATE): multicentre randomised clinical trial. BMJ. 2018;363:k3965.",
    "Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.",
    "Strasberg SM, Pucci MJ, Brunt LM, Deziel DJ. Subtotal cholecystectomy: 'fenestrating' vs 'reconstituting' subtypes and the prevention of bile duct injury. J Am Coll Surg. 2016;222(1):89–96.",
    "Regimbeau JM, Fuks D, Pautrat K, et al. Effect of postoperative antibiotic administration on postoperative infection following cholecystectomy for acute calculous cholecystitis: a randomized clinical trial. JAMA. 2014;312(2):145–154.",
    "ASGE Standards of Practice Committee, Buxbaum JL, Abbas Fehmi SM, et al. ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis. Gastrointest Endosc. 2019;89(6):1075–1105.",
    "Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.",
    "Pearl JP, Price RR, Tonkin AE, Richardson WS, Stefanidis D. SAGES guidelines for the use of laparoscopy during pregnancy. Surg Endosc. 2017;31(10):3767–3782.",
    "Madni TD, Leshikar DE, Minshall CT, et al. The Parkland grading scale for cholecystitis. Am J Surg. 2018;215(4):625–630."
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 45-year-old woman presents with 4 days of constant right upper quadrant pain and vomiting. Temperature is 38.3 °C, pulse 98/min and blood pressure 128/80 mmHg. Murphy's sign is positive and there is no palpable mass. White cell count is 14,500/mm³, creatinine and platelets are normal. Ultrasound shows gallstones, a 6 mm wall and pericholecystic fluid. What is her TG18 severity grade?",
      options: [
        "Grade I (mild) acute cholecystitis",
        "Grade II (moderate) acute cholecystitis",
        "Grade III (severe) acute cholecystitis",
        "Suspected but not definite acute cholecystitis",
        "Cannot be graded without cholescintigraphy"
      ],
      correctAnswer: 1,
      explanation: "She meets the definite diagnostic criteria (local sign, systemic signs and characteristic ultrasound), and the duration of symptoms longer than 72 hours is one of the TG18 Grade II criteria, even though her white cell count is below 18,000/mm³ and there is no mass. She has no organ dysfunction, so she is not Grade III. She is not Grade I because a Grade II feature is present. Imaging already confirms the diagnosis, so a HIDA scan is unnecessary for either diagnosis or grading."
    },
    {
      id: "q2",
      question: "A 60-year-old man is seen at midnight in a district hospital with 18 hours of right upper quadrant pain. He has right upper quadrant tenderness, a temperature of 38.0 °C and a raised C-reactive protein. No ultrasound is available until the morning. According to the TG18 diagnostic criteria, how should his diagnosis be classified at this point?",
      options: [
        "Definite acute cholecystitis",
        "Acute cholecystitis excluded until imaging is obtained",
        "Biliary colic",
        "Suspected acute cholecystitis",
        "Grade III acute cholecystitis"
      ],
      correctAnswer: 3,
      explanation: "TG18 defines a suspected diagnosis as one local sign (here right upper quadrant tenderness) plus one systemic sign (fever or raised CRP). A definite diagnosis also requires characteristic imaging, which he has not yet had, so the diagnosis cannot be called definite, but it is not excluded either and treatment should begin. Biliary colic does not produce fever and persistent tenderness. Grade III requires organ dysfunction, of which there is no evidence."
    },
    {
      id: "q3",
      question: "A 38-year-old woman presents with 12 hours of right upper quadrant pain, fever and tenderness. She is clinically stable. Which is the most appropriate first imaging investigation?",
      options: [
        "Transabdominal ultrasound of the upper abdomen",
        "Contrast-enhanced computed tomography of the abdomen",
        "Hepatobiliary iminodiacetic acid (HIDA) scintigraphy",
        "Magnetic resonance cholangiopancreatography",
        "Erect chest and supine abdominal radiographs"
      ],
      correctAnswer: 0,
      explanation: "Ultrasound is the first-line test: it is cheap, available, radiation free, shows stones, wall thickening, pericholecystic fluid and the sonographic Murphy's sign, and assesses the bile duct. HIDA is the most accurate test for cystic duct obstruction but is slow and often unavailable, so it is reserved for equivocal cases. CT is less sensitive for stones and is used for complications or diagnostic doubt. MRCP evaluates duct stones. Plain films rarely help except to show free gas or emphysematous change."
    },
    {
      id: "q4",
      question: "A 79-year-old man with ischaemic heart disease, COPD and chronic kidney disease has acute calculous cholecystitis. Despite fluids and antibiotics he remains hypotensive on noradrenaline, is confused and has a PaO2/FiO2 ratio of 220 after 12 hours. Ultrasound shows a distended gallbladder without perforation. What is the most appropriate next step?",
      options: [
        "Emergency open cholecystectomy",
        "Emergency laparoscopic cholecystectomy",
        "Continue antibiotics alone and review in six weeks",
        "ERCP with sphincterotomy",
        "Percutaneous transhepatic gallbladder drainage"
      ],
      correctAnswer: 4,
      explanation: "He has Grade III disease with negative predictive factors (neurological and respiratory dysfunction) and severe comorbidity, so TG18 recommends urgent gallbladder drainage rather than early cholecystectomy. Percutaneous transhepatic drainage can be done at the bedside under local anaesthetic and provides source control. Emergency laparoscopic or open surgery carries prohibitive risk in this physiology. Antibiotics alone have already failed. ERCP treats duct stones and cholangitis but does not drain an obstructed gallbladder."
    },
    {
      id: "q5",
      question: "A fit 34-year-old woman with Grade I acute calculous cholecystitis presents 36 hours after the onset of pain. An experienced laparoscopic surgeon and theatre are available. What is the best definitive management?",
      options: [
        "Antibiotics, discharge, and elective laparoscopic cholecystectomy at 6–8 weeks",
        "Antibiotics, discharge, and cholecystectomy only if symptoms recur",
        "Laparoscopic cholecystectomy during the index admission as soon as possible",
        "Percutaneous cholecystostomy followed by interval cholecystectomy",
        "ERCP followed by interval laparoscopic cholecystectomy"
      ],
      correctAnswer: 2,
      explanation: "Early laparoscopic cholecystectomy on the index admission is the treatment of choice for fit patients with Grade I disease. Randomised trials show it has similar or fewer complications than delayed surgery, a shorter total hospital stay and lower cost, and it avoids readmissions for recurrent attacks while waiting. Watchful waiting leaves her at substantial risk of recurrence. Cholecystostomy is for patients unfit for surgery. ERCP has no role without evidence of common duct stones."
    },
    {
      id: "q6",
      question: "A 50-year-old woman presents to a surgical clinic 14 days after the onset of right upper quadrant pain, having been treated with antibiotics at a private clinic. She is now improving, afebrile and has only mild tenderness. Ultrasound shows a thick-walled gallbladder with stones and no collection. What is the most appropriate plan under the WSES guidance?",
      options: [
        "Complete treatment and plan laparoscopic cholecystectomy after about six weeks",
        "Immediate laparoscopic cholecystectomy on this admission",
        "Percutaneous cholecystostomy",
        "Immediate open cholecystectomy",
        "Discharge without cholecystectomy and review only if symptoms recur"
      ],
      correctAnswer: 0,
      explanation: "WSES 2020 recommends early cholecystectomy within 10 days of symptom onset; for a patient who presents later and is improving, delayed cholecystectomy after about six weeks is suggested, because the gallbladder is in the fibrotic phase and surgery is more hazardous. Immediate surgery, open or laparoscopic, is reserved for deterioration, peritonitis or sepsis. Cholecystostomy is for unfit patients failing medical treatment. Discharge without planned cholecystectomy exposes a fit patient to recurrence."
    },
    {
      id: "q7",
      question: "During laparoscopic cholecystectomy for Grade II cholecystitis, the hepatocystic triangle is obliterated by dense inflammation. After 40 minutes of careful dissection the critical view of safety cannot be achieved, and the patient is stable. What is the most appropriate action?",
      options: [
        "Continue dissection in the triangle using diathermy hook until the duct is seen",
        "Clip and divide the structure that appears to be the cystic duct",
        "Perform a subtotal cholecystectomy and place a subhepatic drain",
        "Close without further procedure and treat with antibiotics alone",
        "Perform routine common bile duct exploration to find the anatomy"
      ],
      correctAnswer: 2,
      explanation: "When the critical view of safety cannot be achieved after reasonable effort, TG18 and the SAGES safe cholecystectomy programme advise stopping and choosing a bailout procedure. Subtotal cholecystectomy removes the infected gallbladder and stones while avoiding the dangerous triangle, and a drain manages any bile leak. Persisting with diathermy or clipping a presumed cystic duct is how the common duct is injured. Closing without any procedure leaves the source untreated. Choledochotomy adds risk without purpose."
    },
    {
      id: "q8",
      question: "On the third day after laparoscopic cholecystectomy for acute cholecystitis, a 52-year-old woman has 300 mL of bile per day from her subhepatic drain. She has mild pain, is afebrile, and her bilirubin is normal. Ultrasound shows no undrained collection and no duct dilatation. What is the most appropriate next step?",
      options: [
        "Immediate relaparotomy and suture of the leak",
        "Remove the drain to allow the leak to seal",
        "Roux-en-Y hepaticojejunostomy",
        "Observation alone for four weeks",
        "ERCP with sphincterotomy and biliary stent placement"
      ],
      correctAnswer: 4,
      explanation: "A controlled bile leak with normal bilirubin and no duct dilatation is most likely from the cystic duct stump or a subvesical duct (Strasberg A). ERCP with sphincterotomy and stenting lowers the pressure gradient across the papilla so the leak seals, and it shows whether a more serious injury is present. Relaparotomy is unnecessary with a controlled leak. Removing the drain risks biliary peritonitis. Hepaticojejunostomy is for transection injuries. A high-output leak should not simply be observed."
    },
    {
      id: "q9",
      question: "A 41-year-old woman is referred 10 days after laparoscopic cholecystectomy with jaundice and a biloma. MRCP and percutaneous cholangiography show complete transection of the common hepatic duct with loss of continuity, leaving a stump of 2.5 cm below the confluence. How is this injury classified?",
      options: [
        "Strasberg type A",
        "Strasberg type E1",
        "Strasberg type E3",
        "Strasberg type D",
        "Strasberg type C"
      ],
      correctAnswer: 1,
      explanation: "Type E injuries involve circumferential injury of the main duct with loss of continuity and are subdivided by the Bismuth level; a common hepatic duct stump longer than 2 cm is E1. E3 means no common hepatic duct remains but the confluence is preserved. Type A is a leak from the cystic duct or liver bed with an intact main duct. Type D is a lateral injury without loss of continuity. Type C is a leaking transected aberrant right hepatic duct."
    },
    {
      id: "q10",
      question: "A 66-year-old man with poorly controlled type 2 diabetes has 3 days of right upper quadrant pain and sepsis. CT shows gas within the gallbladder wall and lumen, without free perforation. He is fit for anaesthesia after resuscitation. What is the diagnosis and the most appropriate management?",
      options: [
        "Porcelain gallbladder; elective cholecystectomy",
        "Gallstone ileus; enterolithotomy",
        "Cholecystoduodenal fistula; observation",
        "Emphysematous cholecystitis; urgent cholecystectomy with antibiotics covering anaerobes",
        "Acalculous cholecystitis; antibiotics alone"
      ],
      correctAnswer: 3,
      explanation: "Gas in the gallbladder wall or lumen in a septic diabetic man is emphysematous cholecystitis, caused by gas-forming organisms such as Clostridium species, E. coli and Klebsiella. Gangrene and perforation are common, so a fit patient needs urgent cholecystectomy with anaerobic cover; drainage is reserved for the unfit. A porcelain gallbladder is calcification, not gas. Gallstone ileus and fistulas produce pneumobilia in the ducts rather than gas in the wall. Antibiotics alone are inadequate."
    },
    {
      id: "q11",
      question: "A 35-year-old man is in the intensive care unit on the tenth day after 40% burns. He develops new fever, rising inflammatory markers and increasing vasopressor requirements. Bedside ultrasound shows a distended gallbladder with sludge, a 6 mm wall and pericholecystic fluid, but no stones. What is the most appropriate management?",
      options: [
        "HIDA scan to confirm the diagnosis before any intervention",
        "Change the antibiotic regimen and repeat ultrasound in one week",
        "Emergency open cholecystectomy",
        "Percutaneous cholecystostomy with broad-spectrum antibiotics",
        "ERCP with sphincterotomy"
      ],
      correctAnswer: 3,
      explanation: "This is acute acalculous cholecystitis in a critically ill burns patient, which progresses rapidly to gangrene and perforation. In an unstable patient, percutaneous cholecystostomy provides prompt source control at the bedside, with cholecystectomy reserved for gangrene, perforation or failure to improve. HIDA is unreliable in fasting critically ill patients and delays treatment. Changing antibiotics without source control is inadequate. Emergency open surgery carries high risk in this physiology. ERCP does not drain the gallbladder."
    },
    {
      id: "q12",
      question: "A 27-year-old woman at 22 weeks of gestation presents with 24 hours of right upper quadrant pain, fever and a positive Murphy's sign. Ultrasound confirms acute calculous cholecystitis with a normal bile duct. The fetus is well. What is the recommended management?",
      options: [
        "Laparoscopic cholecystectomy during this admission",
        "Antibiotics and conservative treatment until after delivery",
        "Open cholecystectomy, because laparoscopy is contraindicated in pregnancy",
        "Percutaneous cholecystostomy until delivery",
        "Induction of labour followed by cholecystectomy"
      ],
      correctAnswer: 0,
      explanation: "SAGES guidance states that laparoscopic cholecystectomy is safe in any trimester and is the treatment of choice for acute cholecystitis in pregnancy, with left lateral tilt, adjusted port positions, modest insufflation pressures and fetal monitoring. Conservative treatment is associated with frequent recurrence and a higher risk of preterm labour and fetal loss. Laparoscopy is not contraindicated in pregnancy. Cholecystostomy is for patients unfit for surgery. Inducing labour at 22 weeks would be disastrous."
    },
    {
      id: "q13",
      question: "A 13-year-old boy with HbSS disease and a baseline haemoglobin of 75 g/L has recovered from an attack of acute calculous cholecystitis and is scheduled for laparoscopic cholecystectomy. What is the most appropriate preoperative haematological preparation?",
      options: [
        "Exchange transfusion to reduce HbS below 30% in every case",
        "Simple top-up transfusion to a haemoglobin of about 100 g/L",
        "No transfusion, because laparoscopic surgery is low risk",
        "Six months of hydroxyurea before any surgery",
        "Defer surgery until adulthood"
      ],
      correctAnswer: 1,
      explanation: "The TAPS trial showed that preoperative transfusion reduced clinically important complications, mainly acute chest syndrome, in HbSS and HbSβ0 patients undergoing low and medium risk surgery. A simple top-up to about 100 g/L is the usual approach when the baseline haemoglobin is low. Routine exchange transfusion is unnecessary and reserved for selected high-risk cases. Omitting transfusion increased complications in TAPS. Hydroxyurea is not a preoperative preparation, and deferring surgery exposes him to further attacks."
    },
    {
      id: "q14",
      question: "A 55-year-old woman with acute calculous cholecystitis has a total bilirubin of 5.2 mg/dL. Ultrasound shows a common bile duct of 10 mm containing a stone. She has no rigors and is haemodynamically stable. ERCP is available. What is the most appropriate management?",
      options: [
        "Laparoscopic cholecystectomy alone",
        "Antibiotics alone, with no duct imaging needed",
        "ERCP with stone extraction, then laparoscopic cholecystectomy on the same admission",
        "Percutaneous cholecystostomy",
        "HIDA scintigraphy"
      ],
      correctAnswer: 2,
      explanation: "A duct stone seen on ultrasound, and bilirubin above 4 mg/dL with a dilated duct, both place her in the ASGE high-risk group, so the duct should be cleared before or during cholecystectomy. Preoperative ERCP followed by cholecystectomy on the same admission is a standard approach where ERCP is available; single-stage laparoscopic duct exploration is an alternative in expert hands. Cholecystectomy alone leaves the stone behind. Cholecystostomy does not treat duct stones, and HIDA adds nothing."
    },
    {
      id: "q15",
      question: "A 62-year-old woman has acute right upper quadrant pain, fever and jaundice. Ultrasound and MRCP show a large stone impacted in Hartmann's pouch compressing the common hepatic duct, which is dilated above the stone, with a normal-calibre distal common bile duct and no intraductal stone. What is the diagnosis?",
      options: [
        "Choledocholithiasis",
        "Hilar cholangiocarcinoma",
        "Carcinoma of the head of the pancreas",
        "Primary sclerosing cholangitis",
        "Mirizzi syndrome"
      ],
      correctAnswer: 4,
      explanation: "Mirizzi syndrome is obstruction of the common hepatic duct by external compression from a stone impacted in the gallbladder neck or cystic duct (Csendes type I), sometimes progressing to a cholecystobiliary fistula. The dilated duct above and normal duct below the impacted stone is typical. Choledocholithiasis requires a stone within the duct. Cholangiocarcinoma and pancreatic cancer cause painless progressive jaundice with a stricture or mass. Primary sclerosing cholangitis causes multifocal strictures and beading."
    },
    {
      id: "q16",
      question: "A 70-year-old woman has right upper quadrant pain and fever but an equivocal ultrasound. HIDA scintigraphy shows prompt tracer uptake by the liver and excretion into the common bile duct and duodenum, but the gallbladder is not seen at 4 hours. What does this result indicate?",
      options: [
        "A normal study",
        "Common bile duct obstruction",
        "Acute pancreatitis",
        "A bile leak",
        "Cystic duct obstruction consistent with acute cholecystitis"
      ],
      correctAnswer: 4,
      explanation: "In acute calculous cholecystitis the obstructed cystic duct prevents tracer entering the gallbladder, while flow through the common duct into the duodenum is preserved. Non-visualisation of the gallbladder at 4 hours (or after morphine) is therefore diagnostic. A normal study shows gallbladder filling within about an hour. Common duct obstruction prevents tracer reaching the duodenum. Pancreatitis is not diagnosed by HIDA. A bile leak shows tracer outside the biliary tree."
    },
    {
      id: "q17",
      question: "A 46-year-old man undergoes uncomplicated laparoscopic cholecystectomy on the second day of Grade I acute calculous cholecystitis. There is no perforation, abscess or gangrene. What is the appropriate antibiotic plan after surgery?",
      options: [
        "Seven days of intravenous antibiotics",
        "Stop antibiotics within 24 hours of surgery",
        "Fourteen days of oral antibiotics",
        "Continue until the white cell count is normal",
        "Continue until the drain is removed"
      ],
      correctAnswer: 1,
      explanation: "In Grade I and II disease, once the gallbladder is removed and infection has not spread beyond the wall, TG18 recommends stopping antibiotics within 24 hours, and the Regimbeau randomised trial showed no benefit from continuing them after cholecystectomy. Prolonged intravenous or oral courses add cost, side effects and resistance without benefit. Using the white cell count or drain removal as the stopping rule leads to unnecessarily long courses. Longer courses are reserved for complicated or severe disease."
    },
    {
      id: "q18",
      question: "During laparoscopic cholecystectomy the surgeon has cleared the hepatocystic triangle of fat and fibrous tissue and can see two structures entering the gallbladder. Which further step is required to complete the critical view of safety?",
      options: [
        "Exposure of the common bile duct along its length",
        "Routine intraoperative cholangiography",
        "Identification of the right hepatic artery behind the duct",
        "Separation of the lower third of the gallbladder from the cystic plate",
        "Identification of the cystic lymph node"
      ],
      correctAnswer: 3,
      explanation: "The three components of Strasberg's critical view of safety are a hepatocystic triangle cleared of fat and fibrous tissue, separation of the lower third of the gallbladder from the liver bed to expose the cystic plate, and two and only two structures entering the gallbladder. Exposing the common bile duct is not required and increases risk. Cholangiography is a useful adjunct but not part of the view. Identifying the right hepatic artery or cystic node does not confirm the anatomy."
    },
    {
      id: "q19",
      question: "An 82-year-old man is brought in confused, with poor oral intake for 3 days. He is afebrile, with mild right upper quadrant tenderness and no Murphy's sign. White cell count is 22,000/mm³. Ultrasound shows a distended gallbladder with stones, an irregular asymmetric wall, intraluminal membranes and absent wall perfusion on Doppler. What is the most likely diagnosis?",
      options: [
        "Gangrenous cholecystitis",
        "Biliary colic",
        "Chronic cholecystitis",
        "Adenomyomatosis of the gallbladder",
        "Carcinoma of the gallbladder"
      ],
      correctAnswer: 0,
      explanation: "Irregular asymmetric wall thickening, sloughed mucosal membranes and absent wall perfusion are ultrasound signs of gangrene, which is commoner in elderly men and diabetics and can present with few signs; the sonographic Murphy's sign is often lost when the wall is necrotic. The very high white cell count makes this at least Grade II. Biliary colic and chronic cholecystitis do not cause marked leucocytosis. Adenomyomatosis shows comet-tail artefacts, and carcinoma usually appears as a mass."
    },
    {
      id: "q20",
      question: "A 76-year-old woman with a history of untreated gallstones presents with 3 days of colicky abdominal pain, vomiting and distension. Abdominal imaging shows dilated small bowel, gas in the biliary tree and a calcified opacity in the right iliac fossa. After resuscitation, what is the most appropriate operation?",
      options: [
        "Enterolithotomy, cholecystectomy and fistula repair as a single procedure in all patients",
        "Conservative management with nasogastric decompression until the stone passes",
        "Enterolithotomy through a proximal longitudinal enterotomy, deferring cholecystectomy",
        "ERCP to remove the stone",
        "Right hemicolectomy"
      ],
      correctAnswer: 2,
      explanation: "Small bowel obstruction, pneumobilia and an ectopic gallstone form Rigler's triad of gallstone ileus. In elderly patients enterolithotomy alone, through a healthy proximal enterotomy with a search for other stones, has lower mortality than a one-stage procedure; the cholecystoenteric fistula often closes and cholecystectomy can be deferred or omitted. Conservative management rarely succeeds. ERCP cannot reach an ileal stone. Hemicolectomy is not indicated for an obstructing stone without ischaemia."
    },
    {
      id: "q21",
      question: "A 30-year-old man presents with 10 days of fever and right upper quadrant pain. He has tender hepatomegaly and marked tenderness over the right lower intercostal spaces. Murphy's sign is negative. Ultrasound shows a normal gallbladder without stones and a 7 cm hypoechoic lesion in the right lobe of the liver. What is the most likely diagnosis?",
      options: [
        "Acute calculous cholecystitis",
        "Acute pancreatitis",
        "Amoebic liver abscess",
        "Perforated duodenal ulcer",
        "Right lower lobe pneumonia"
      ],
      correctAnswer: 2,
      explanation: "Fever, tender hepatomegaly, intercostal tenderness and a hypoechoic lesion in the right lobe of a young man are typical of amoebic liver abscess, a common mimic of cholecystitis in our setting. A normal gallbladder without stones argues strongly against calculous cholecystitis. Pancreatitis causes epigastric pain radiating to the back with raised lipase. A perforated ulcer causes sudden peritonitis and free gas. Pneumonia would produce chest signs rather than a liver lesion."
    },
    {
      id: "q22",
      question: "A frail 84-year-old woman had a percutaneous transhepatic cholecystostomy for Grade III cholecystitis five weeks ago and has made a full recovery. She declines cholecystectomy. What should be done before the catheter is removed?",
      options: [
        "Remove the catheter immediately, as she has recovered",
        "Remove the catheter without imaging once drainage falls below 50 mL per day",
        "Leave the catheter in place permanently",
        "Exchange the catheter every month indefinitely",
        "Perform a cholangiogram through the tube to confirm cystic duct patency"
      ],
      correctAnswer: 4,
      explanation: "Before removing a cholecystostomy catheter, a tube cholangiogram should confirm that the cystic duct is patent and contrast flows into the bile duct and duodenum, and the tract should be mature, usually after several weeks, to avoid bile leak. Removing it without imaging risks leak or early recurrence if the cystic duct is still blocked. A permanent catheter or indefinite exchanges are reserved for persistent obstruction in patients who can never have surgery."
    },
    {
      id: "q23",
      question: "A 35-year-old woman had 3 hours of severe epigastric and right upper quadrant pain after a fatty meal, which has now resolved completely. She is afebrile with no tenderness, and her white cell count is normal. Ultrasound shows several gallstones with a normal 2 mm wall and no pericholecystic fluid. What is the diagnosis and plan?",
      options: [
        "Biliary colic; elective laparoscopic cholecystectomy",
        "Grade I acute cholecystitis; urgent laparoscopic cholecystectomy",
        "Acute acalculous cholecystitis; percutaneous drainage",
        "Acute cholangitis; urgent ERCP",
        "Mirizzi syndrome; MRCP"
      ],
      correctAnswer: 0,
      explanation: "Pain that resolves within a few hours, with no fever, no tenderness, a normal white cell count and a normal gallbladder wall, is biliary colic. Because symptomatic stones are likely to cause further attacks and complications, elective laparoscopic cholecystectomy is advised. Acute cholecystitis requires persistent local and systemic signs. Acalculous disease means no stones. Cholangitis requires fever and jaundice. Mirizzi syndrome presents with jaundice from a stone compressing the hepatic duct."
    },
    {
      id: "q24",
      question: "A 19-year-old student has had 12 days of stepwise fever, headache, abdominal discomfort and a relative bradycardia. He now has right upper quadrant pain and tenderness. Ultrasound shows a distended, thick-walled gallbladder without stones. Which organism is the most likely cause?",
      options: [
        "Escherichia coli",
        "Clostridium perfringens",
        "Klebsiella pneumoniae",
        "Salmonella enterica serovar Typhi",
        "Enterococcus faecalis"
      ],
      correctAnswer: 3,
      explanation: "Stepwise fever, headache, abdominal symptoms and relative bradycardia suggest typhoid fever, which is a recognised cause of acute acalculous cholecystitis in endemic regions such as Nigeria; the gallbladder is also the reservoir for chronic carriage. Escherichia coli and Klebsiella are the commonest organisms in infected bile in calculous cholecystitis, but not in this clinical picture. Clostridium is associated with emphysematous cholecystitis, and enterococci with severe and healthcare-associated biliary infection."
    },
    {
      id: "q25",
      question: "A 48-year-old woman has a difficult laparoscopic cholecystectomy for acute cholecystitis. On the second postoperative day she is jaundiced with a rising bilirubin, and ultrasound shows dilated intrahepatic ducts but no collection. A clip across the common hepatic duct is suspected. The operating surgeon has no hepatobiliary training. What is the most appropriate course of action?",
      options: [
        "Immediate relaparotomy and end-to-end duct repair by the operating surgeon",
        "MRCP to define the injury and early referral to a hepatobiliary unit for reconstruction",
        "Observe, because postoperative jaundice usually settles",
        "Percutaneous drainage of the gallbladder bed",
        "Start ursodeoxycholic acid and review in a month"
      ],
      correctAnswer: 1,
      explanation: "Jaundice with dilated intrahepatic ducts early after cholecystectomy suggests occlusion of the main duct, a type E injury. The anatomy should be defined with MRCP, sepsis controlled and the patient referred early to a hepatobiliary unit, where reconstruction is usually by Roux-en-Y hepaticojejunostomy. Repair by an inexperienced surgeon, and end-to-end repair in particular, has poor results. Observation and ursodeoxycholic acid ignore a mechanical obstruction. There is no collection to drain."
    }
  ]
};

export default article;
