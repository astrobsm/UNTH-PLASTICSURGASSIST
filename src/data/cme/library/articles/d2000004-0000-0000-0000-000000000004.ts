import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Enterocutaneous Fistulae: Assessment and Phased Management`,

  overview: `An enterocutaneous fistula (ECF) is an abnormal communication between the lumen of the gastrointestinal tract and the skin. It is one of the most feared complications in general surgery because it turns a patient who was expected to go home within a week into one who may stay in hospital for months, consume large amounts of nursing time, fluids, dressings and nutrition, and still die of sepsis, malnutrition or electrolyte derangement.

Most enterocutaneous fistulae are made by surgeons. The classic story is a patient who had a laparotomy for a perforated typhoid ileum, a strangulated hernia, an obstructed bowel or abdominal trauma, did reasonably well for a few days, then developed fever, ileus and a red, tender wound that discharged pus and, a day or two later, bile-stained or faeculent fluid. In West Africa the setting is often an emergency operation on a sick, late-presenting, malnourished patient, which is exactly the setting in which anastomoses leak.

The modern approach to ECF is built on lessons learned over sixty years:

- **Sepsis kills.** Uncontrolled intra-abdominal infection, not the fistula itself, is the main cause of death. Finding and draining pus comes before everything else.
- **Malnutrition and electrolyte loss kill slowly.** Chapman, Foran and Dunphy showed in 1964 that patients given adequate nutrition had far lower mortality than those who were not; parenteral and enteral nutrition later transformed outcomes.
- **Early re-operation on a hostile abdomen is dangerous.** Laparotomy in the first weeks after the index operation, through dense vascular adhesions, creates new enterotomies and more fistulae. Unless the patient has generalised peritonitis or uncontrolled sepsis, the surgeon should control the fistula without opening the abdomen.
- **Many fistulae close on their own** once sepsis is controlled, nutrition is adequate and there is no distal obstruction; those that will close usually do so within about 4–6 weeks.
- **Definitive surgery is planned, not rushed.** It is done months later, in a well-nourished patient with a soft abdomen, by an experienced surgeon, with resection of the fistulous bowel and a healthy anastomosis.

These principles are summarised in the acronym **SNAP** (Skin care and Sepsis control, Nutrition, Anatomy of the fistula, Procedure or Plan) and the closely related **SOWATS** sequence (Sepsis, Optimisation of nutrition, Wound care, Anatomy, Timing, Surgery). This lecture follows that sequence: definitions and classification, causes and epidemiology, applied physiology of gut secretions, pathophysiology, clinical assessment, investigations, the phased management algorithm with its fluid, drug, nutrition and wound care components, the indications and techniques of definitive surgery, complications, prognosis, special groups and the realities of managing a fistula in a resource-limited hospital such as ours.`,

  learningObjectives: [
    `Define an enterocutaneous fistula and related terms (enteroatmospheric fistula, simple and complex fistula, intestinal failure) and classify fistulae by anatomy, output, aetiology and complexity.`,
    `List the common causes of enterocutaneous fistula, including the causes particularly relevant in Nigeria such as typhoid ileal perforation, abdominal tuberculosis and late-presenting obstructed hernia.`,
    `Explain the daily volumes and electrolyte content of gastrointestinal secretions and predict the fluid, electrolyte and acid–base disturbances caused by fistulae at different levels.`,
    `Assess a patient with a suspected fistula: confirm the diagnosis, recognise sepsis, quantify output and assess nutritional status, and choose and interpret investigations including CT and fistulography.`,
    `Apply a phased (SNAP or SOWATS) management algorithm, including resuscitation, source control, output reduction with drugs and oral fluid restriction, and protection of the skin.`,
    `Plan nutritional support, choosing between oral, enteral, fistuloclysis and parenteral routes, and prevent and manage refeeding syndrome.`,
    `State the factors that prevent spontaneous closure and the indications, timing and technical principles of definitive surgical repair, including abdominal wall reconstruction.`,
    `Adapt the management of enterocutaneous fistula to a resource-limited setting and to children, older adults and pregnant women.`,
  ],

  sections: [
    {
      title: `Definitions and terminology`,
      content: `A **fistula** is an abnormal communication between two epithelial surfaces, for example between two hollow organs or between a hollow organ and the skin. A **sinus**, by contrast, is a blind-ending tract that opens onto an epithelial surface but does not communicate with a second one. The distinction matters in practice: a discharging postoperative wound may be a sinus over an infected suture or a collection, or it may be a true fistula from bowel.

An **enterocutaneous fistula** connects the gastrointestinal tract (from the oesophagus to the rectum) with the skin. Strictly, fistulae from the stomach are gastrocutaneous, from the duodenum duodenocutaneous, from the small bowel enterocutaneous and from the colon colocutaneous, but in everyday surgical language "enterocutaneous fistula" is used for the whole group. **Internal fistulae** connect two internal organs (enteroenteric, colovesical, colovaginal) and are not the subject of this lecture except where they coexist with an external opening.`,
      subsections: [
        {
          title: `Enteroatmospheric fistula`,
          content: `An **enteroatmospheric fistula (EAF)** is a fistula that opens directly into an open abdominal wound, with no overlying skin or soft tissue and no tract. The bowel mucosa is exposed to the air in the base of a laparostomy. EAF is a special and far more dangerous form of fistula:

- It has no tract, so it **never closes spontaneously** in practice.
- Effluent pours over the exposed viscera and granulation tissue, causing continuing contamination and erosion of neighbouring bowel, which may produce further fistulae.
- Containing the effluent is technically very difficult because there is no skin to which an appliance can adhere.
- Mortality has historically been much higher than for a conventional ECF.

EAF is a complication of the **open abdomen**, used for damage-control surgery, abdominal compartment syndrome and severe peritonitis. Exposed bowel that is allowed to dry, is handled roughly at dressing changes, or lies against negative pressure foam without a protective layer is at particular risk.`,
        },
        {
          title: `Simple and complex fistulae`,
          content: `A **simple fistula** has a single, short, direct tract, no associated abscess, no other organ involvement and an intact abdominal wall around it.

A **complex fistula** has one or more of the following:

- an associated abscess cavity
- multiple tracts or multiple bowel openings
- involvement of other organs (bladder, vagina, another loop of bowel)
- opening into the base of a disrupted or open wound (including EAF)
- complete disruption (discontinuity) of the bowel, with the two ends separated
- distal obstruction or diseased bowel at the origin

Complex fistulae close spontaneously far less often, need more imaging to understand and nearly always need surgery in the end.`,
        },
        {
          title: `Intestinal failure`,
          content: `**Intestinal failure** is the reduction of gut function below the minimum needed to absorb macronutrients and water and electrolytes, so that intravenous supplementation is required to maintain health or growth. The European Society for Clinical Nutrition and Metabolism (ESPEN) recognises three functional types:

| Type | Description | Typical examples |
|---|---|---|
| Type 1 | Acute, short-term, usually self-limiting | Postoperative ileus, short periods after abdominal surgery |
| Type 2 | Prolonged acute condition, often in metabolically unstable patients, needing complex multidisciplinary care and intravenous support for weeks or months | Enterocutaneous fistula with sepsis, abdominal catastrophe, open abdomen |
| Type 3 | Chronic, in metabolically stable patients, needing intravenous support for months or years | Short bowel syndrome after massive resection |

A high-output ECF is the commonest cause of **type 2 intestinal failure**. Thinking of the fistula patient as a patient with intestinal failure, rather than as a patient with a "leaking wound", helps the team focus on fluid balance and nutrition from the first day.`,
        },
      ],
    },
    {
      title: `Aetiology and epidemiology`,
      content: `Across published series from high-income countries, roughly three quarters or more of enterocutaneous fistulae follow surgery and the remainder arise "spontaneously" from disease of the bowel itself. Standard texts commonly quote about 75–85% postoperative and 15–25% spontaneous. Accurate population incidence figures are not available, and the incidence after a given operation depends heavily on the urgency of surgery, the degree of contamination and the condition of the patient.`,
      subsections: [
        {
          title: `Postoperative fistulae`,
          content: `Postoperative fistulae arise from:

1. **Anastomotic leak**, the single commonest cause. Risk factors include emergency surgery, peritonitis, malnutrition and low albumin, anaemia, shock and vasopressor use, steroids, smoking, poor blood supply, tension, and technical error.
2. **Unrecognised enterotomy** during adhesiolysis, closure of the abdomen or insertion of a drain or trocar. A needle or suture that catches bowel during mass closure is a classic cause.
3. **Bowel ischaemia** from devascularisation during mobilisation, or from strangulation that was not appreciated at operation.
4. **Leak from a repaired perforation**, such as simple closure of a typhoid ileal perforation in oedematous, friable bowel.
5. **Erosion by foreign material**: drains left against bowel, synthetic mesh in contact with viscera, retained swabs.
6. **The open abdomen**, which exposes bowel to drying, trauma and negative pressure (enteroatmospheric fistula).

The typical timing is that a leak declares itself between the third and the tenth postoperative day, often first as a wound infection or a collection that, when drained, starts to discharge bowel content.`,
        },
        {
          title: `Spontaneous fistulae`,
          content: `Spontaneous fistulae arise from disease that erodes through the bowel wall towards the skin:

| Cause | Comment |
|---|---|
| Crohn disease | Transmural inflammation; fistulae may arise de novo or after surgery; uncommon in Nigeria but increasingly recognised |
| Malignancy | Colorectal or gastric carcinoma invading the abdominal wall; fistula through tumour will not close |
| Radiation enteritis | Follows pelvic radiotherapy (cervix, prostate, rectum); poor healing, often obstruction too |
| Diverticular disease | Usually colovesical, but colocutaneous after drainage of an abscess |
| Appendicitis | Particularly after drainage of an appendix abscess or appendicectomy with a necrotic base |
| Abdominal tuberculosis | Ileocaecal and peritoneal TB can fistulate, especially after surgery; important in our setting |
| Infections | Amoebic colitis, actinomycosis; typhoid perforation that discharges through the wall |
| Trauma | Missed bowel injury after blunt or penetrating trauma |
| Ischaemia | Mesenteric ischaemia with partial necrosis sealed by the abdominal wall |`,
        },
        {
          title: `The Nigerian and West African context`,
          content: `There is no reliable national incidence figure for ECF in Nigeria, and we should not invent one. What is well established, from teaching hospital series and from daily experience, is the pattern of disease that produces fistulae in our hospitals:

- **Typhoid ileal perforation** remains a common indication for emergency laparotomy in Nigeria and other West African countries. Patients often present late, septic and malnourished, with multiple perforations in inflamed bowel. Postoperative leak and fistula are well-recognised complications, and re-operation is common.
- **Strangulated and obstructed hernias**, often presenting days late, lead to resection of gangrenous bowel in contaminated fields.
- **Abdominal tuberculosis** can mimic Crohn disease or malignancy and may first declare itself as a fistula after laparotomy.
- **Abdominal trauma**, including gunshot injury, with delayed presentation and missed injuries.
- **Late presentation, limited intensive care, interrupted supplies of intravenous fluids and parenteral nutrition, and the cost of stoma appliances** all make prevention and early control of fistulae even more important than in well-resourced settings.

Reported mortality from ECF in low- and middle-income countries is generally higher than in specialist intestinal failure units in high-income countries, largely because of sepsis and malnutrition.`,
        },
      ],
    },
    {
      title: `Applied physiology of gut secretions`,
      content: `To manage a fistula you must know what the gut normally secretes and absorbs. In an adult, roughly 8–10 litres of fluid enter the upper gastrointestinal tract each day: about 2 litres of ingested food and drink and 6–8 litres of saliva, gastric juice, bile, pancreatic juice and small intestinal secretions. Almost all of it is reabsorbed, mainly in the jejunum and ileum, and only about 1–1.5 litres reach the caecum. The colon absorbs most of the rest, so that faecal water is normally only about 100–200 mL per day.

A fistula diverts this fluid to the outside before it can be reabsorbed. The more proximal the fistula, the larger the volume lost and the less bowel is left to compensate.`,
      subsections: [
        {
          title: `Volumes and electrolyte content`,
          content: `The figures below are approximate values quoted in standard textbooks; individual patients vary widely.

| Secretion | Volume per day | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | HCO3 (mmol/L) |
|---|---|---|---|---|---|
| Saliva | 1–1.5 L | 10–40 | 20 | 15–30 | 30 |
| Gastric juice | 1.5–2.5 L | 40–100 | 10–15 | 100–140 | Nil |
| Bile | 0.5–1 L | 140–150 | 5 | 100 | 35–40 |
| Pancreatic juice | 0.7–1 L | 140 | 5 | 50–80 | 80–110 |
| Small intestine (jejunum and ileum) | 1.5–3 L | 110–140 | 5–10 | 100–120 | 20–30 |
| Normal stool | 0.1–0.2 L | 20–40 | 30–90 | 15–20 | Variable |

Three practical points follow:

- **Small bowel and pancreatobiliary fluid is roughly isotonic with plasma and rich in sodium.** Replacement should be with sodium-containing fluid such as 0.9% sodium chloride, not dextrose.
- **Gastric fluid is rich in hydrogen and chloride ions.** Its loss causes hypochloraemic metabolic alkalosis.
- **Pancreatic, biliary and small bowel fluid is rich in bicarbonate.** Large losses cause a normal anion gap metabolic acidosis.`,
        },
        {
          title: `Why oral water makes the output worse`,
          content: `The jejunal mucosa is "leaky": it cannot absorb sodium against a concentration gradient. When a patient with a proximal fistula drinks water, tea, soft drinks or other hypotonic fluids, sodium moves from the blood into the jejunal lumen until the luminal content is isotonic, and this sodium-rich fluid then pours out of the fistula. The patient becomes thirstier, drinks more, and loses more sodium and water. This vicious cycle is one of the commonest reasons a high-output fistula patient develops acute kidney injury on the ward.

The solution is to **restrict hypotonic oral fluid** (commonly to about 500–1000 mL per day) and to give sodium either intravenously or as an oral glucose–electrolyte solution with a sodium concentration of at least 90 mmol/L, which allows coupled sodium–glucose absorption. A well-known example is St Mark's solution: sodium chloride 3.5 g, sodium bicarbonate 2.5 g and glucose 20 g dissolved in 1 litre of water. Standard World Health Organization oral rehydration salts (reduced osmolarity, sodium 75 mmol/L) are less effective for this purpose but are better than water and are widely available.`,
        },
        {
          title: `Which bowel is lost matters`,
          content: `- **Duodenal and proximal jejunal fistulae** lose the largest volumes and have little upstream bowel to absorb anything; output is often over 1.5–2 litres a day, and the effluent contains activated pancreatic enzymes that digest the skin within hours.
- **Ileal fistulae** lose the site of vitamin B12 and bile salt absorption. Prolonged loss of terminal ileum leads to B12 deficiency, bile salt malabsorption and fat malabsorption.
- **Colonic fistulae** usually have low output, less corrosive effluent and a much better chance of closure.
- Loss of the **ileocaecal valve and colon** increases transit speed and fluid loss; a retained colon can absorb a surprising amount of water, sodium and energy (from fermented carbohydrate).`,
        },
      ],
    },
    {
      title: `Pathophysiology and the lethal triad`,
      content: `The classic description of the fistula patient's problems is a triad of **sepsis, malnutrition and fluid–electrolyte imbalance**, with **skin breakdown** as a fourth problem that makes all the others worse. These are interdependent: sepsis drives catabolism and prevents nutritional repair; malnutrition impairs immunity and healing so sepsis persists; fluid loss causes renal failure; and excoriated skin is painful, becomes infected and makes it impossible to measure or contain output.`,
      subsections: [
        {
          title: `Sepsis`,
          content: `Sepsis is the main cause of death in most series. It arises from:

- an intra-abdominal or pelvic abscess related to the original leak (the commonest)
- generalised peritonitis when the leak is not contained
- wound infection and necrotising soft tissue infection of the abdominal wall
- central venous catheter infection in patients on parenteral nutrition
- hospital-acquired pneumonia and urinary infection in immobile, malnourished patients

Persistent fever, tachycardia, rising white cell count or C-reactive protein, rising fistula output, new ileus and failure to gain weight on adequate nutrition should all prompt a search for undrained pus.`,
        },
        {
          title: `Malnutrition and catabolism`,
          content: `Malnutrition in fistula patients has several causes acting together:

- the patient is usually kept nil by mouth or eats poorly because of nausea, ileus and pain
- nutrients and protein are lost directly in the effluent; protein loss can be substantial in high-output fistulae
- the bypassed bowel cannot absorb, and proximal fistulae function as a short bowel
- sepsis and inflammation raise energy expenditure and drive muscle breakdown, so the patient loses lean mass even when energy intake seems adequate
- many patients were already malnourished before the operation, particularly in our setting

Malnutrition delays wound healing and fistula closure, impairs immunity and increases mortality. Hypoalbuminaemia in these patients reflects inflammation and illness severity at least as much as nutrition, but a low albumin at presentation consistently predicts a worse outcome.`,
        },
        {
          title: `Fluid, electrolyte and acid–base disorders`,
          content: `| Fistula level | Main losses | Typical biochemical picture |
|---|---|---|
| Gastric | Water, H+, Cl−, K+ | Hypochloraemic, hypokalaemic metabolic alkalosis |
| Duodenal and pancreatic | Water, Na+, HCO3−, enzymes | Hyponatraemia, metabolic acidosis, dehydration |
| Proximal jejunal | Large volume of water and Na+, HCO3−, Mg2+ | Sodium depletion, pre-renal AKI, hypomagnesaemia, metabolic acidosis |
| Ileal | Water, Na+, HCO3−, bile salts | Dehydration, acidosis, later B12 and fat-soluble vitamin deficiency |
| Colonic | Smaller volumes, K+ | Usually mild disturbance; hypokalaemia with high output |

**Magnesium** deserves special mention. Hypomagnesaemia is common with high small bowel losses, causes refractory hypokalaemia and hypocalcaemia, and is often missed because magnesium is not on the routine electrolyte panel. **Sodium depletion** can be present with a normal serum sodium; a **urinary sodium below about 20 mmol/L** in a patient with a high-output fistula indicates total body sodium depletion and the need for more sodium.`,
        },
        {
          title: `Skin injury`,
          content: `Small bowel effluent, especially from the duodenum and jejunum, contains activated proteolytic and lipolytic enzymes and bile acids. Within hours of contact it causes erythema, then weeping excoriation and finally deep ulceration of the skin around the opening. The damaged skin:

- is extremely painful, and dressing changes become a daily ordeal
- weeps, so appliances and adhesives will not stick, and output is leaked rather than measured
- becomes colonised and infected, including by Candida
- enlarges the wound and may extend the defect, sometimes producing a large raw area that is itself a source of protein and fluid loss

Early and expert skin protection is therefore treatment, not comfort care.`,
        },
      ],
    },
    {
      title: `Classification systems`,
      content: `Classification guides prognosis, the need for nutritional support, the likelihood of spontaneous closure and communication between team members. A complete description of a fistula states its anatomy (organ of origin and route), its output, its aetiology and whether it is simple or complex. For example: "a high-output, complex, postoperative proximal jejunal fistula opening into the base of a laparostomy" tells every member of the team what kind of patient this is.`,
      subsections: [
        {
          title: `Anatomical classification`,
          content: `| Origin | Typical output | Prognosis for spontaneous closure |
|---|---|---|
| Oesophageal and gastric | Variable | Gastric fistulae close less readily; oesophageal fistulae after resection often close with drainage and nutrition |
| Lateral duodenal (side wall) | High | Lower closure rate; corrosive effluent |
| Duodenal stump (after gastrectomy) | Moderate to high | Often closes with drainage, as it is an end fistula |
| Pancreatobiliary | Variable | Usually closes if no distal obstruction |
| Jejunal | Often high | Listed as favourable in classic series when the tract is long and the bowel healthy, but high-output proximal jejunal fistulae often behave poorly |
| Ileal | Moderate | Intermediate; less favourable with Crohn disease |
| Colonic | Usually low | Most favourable |

**End fistulae** (from a blind stump, such as a duodenal stump) tend to close more readily than **lateral fistulae** (from the side wall of continuous bowel).`,
        },
        {
          title: `Physiological classification by output`,
          content: `The most widely used output-based classification is:

| Category | Output in 24 hours | Implications |
|---|---|---|
| Low output | Less than 200 mL | Often distal; usually manageable with oral or enteral feeding; better closure rate |
| Moderate output | 200–500 mL | Intermediate |
| High output | More than 500 mL | Usually proximal small bowel; needs IV fluid and electrolyte replacement, often parenteral nutrition; lower closure rate and higher mortality |

Some authors define "very high output" as more than 1.5–2 litres a day, at which level oral intake alone almost never maintains hydration. Output should be measured accurately over 24 hours, preferably on several days, because it fluctuates with eating, drinking, sepsis and drugs. Note that some authors use slightly different thresholds; what matters is that the team uses one system consistently.`,
        },
        {
          title: `Aetiological and complexity classification`,
          content: `| System | Categories |
|---|---|
| Aetiology | Postoperative (anastomotic leak, enterotomy, ischaemia) versus spontaneous (Crohn disease, malignancy, radiation, infection including TB, diverticular disease, trauma) |
| Complexity | Simple (single short tract, no abscess, no other organ) versus complex (abscess, multiple tracts, other organs, open wound, discontinuity) |
| Relationship to wound | Fistula with a tract through intact abdominal wall versus enteroatmospheric fistula in an open abdomen |
| Continuity | Lateral fistula with bowel in continuity versus end fistula or complete disruption |`,
        },
        {
          title: `Classification of the open abdomen`,
          content: `When the fistula arises in an open abdomen, the Björck classification (as amended in 2016) is used to describe the wound and guide management:

| Grade | Description |
|---|---|
| 1A | Clean open abdomen, no adherence between bowel and abdominal wall |
| 1B | Contaminated open abdomen, no adherence |
| 1C | Enteric leak, no fixation |
| 2A | Clean, developing fixation |
| 2B | Contaminated, developing fixation |
| 2C | Enteric leak, developing fixation |
| 3A | Clean, frozen abdomen |
| 3B | Contaminated, frozen abdomen |
| 4 | Established enteroatmospheric fistula, frozen abdomen |

The higher the grade, the less likely the fascia can be closed and the more likely a planned ventral hernia with later reconstruction is the realistic aim.`,
        },
      ],
    },
    {
      title: `Clinical features, diagnosis and investigations`,
      content: `The diagnosis of an established fistula is usually obvious: bile-stained, succus-like or faeculent fluid discharging from the wound or a drain site. The challenge is to recognise the leak early, before the patient is moribund, and to recognise the sepsis that accompanies it.`,
      subsections: [
        {
          title: `The typical postoperative presentation`,
          content: `A typical sequence after an emergency laparotomy is:

1. Initial progress, sometimes with early return of bowel sounds.
2. From about the third to the seventh day: fever, tachycardia, abdominal pain, prolonged ileus or vomiting, and failure to progress with feeding.
3. A red, swollen, tender wound, which is opened or discharges spontaneously; pus comes first.
4. Within hours or days the discharge changes to bile-stained, green-brown or faeculent fluid, sometimes with recognisable food particles.
5. If the leak is not contained, generalised peritonitis and septic shock develop instead.

A sudden rise in drain output, or a change in its colour to bilious or turbid, may be the first sign. Unexplained tachycardia, new atrial fibrillation, confusion in an older patient, oliguria and a rising C-reactive protein after the third day should all raise the suspicion of a leak.`,
        },
        {
          title: `History and examination`,
          content: `The history should establish:

- the original disease and operation (from the operation note, not memory): what was resected, where the anastomoses are, whether a stoma was made, and the condition of the bowel
- the timing of onset and the character and volume of discharge
- symptoms of sepsis, thirst, reduced urine output, weight loss, and oral intake
- relevant background: Crohn disease, tuberculosis, malignancy, radiotherapy, HIV status, diabetes, steroids

Examination should assess:

- **Haemodynamic status and hydration**: pulse, blood pressure, capillary refill, mucous membranes, urine output
- **Signs of sepsis**: fever, tachycardia, tachypnoea, altered mental state
- **The abdomen**: generalised peritonitis or a localised mass or collection; distension suggesting distal obstruction
- **The wound and fistula**: number and position of openings, whether mucosa is visible (a pouting mucosa suggests an epithelialised, short tract), the effluent, and the state of the surrounding skin
- **Nutritional status**: weight and body mass index, muscle wasting (temporalis, interossei, quadriceps), loss of subcutaneous fat, mid-upper arm circumference, oedema`,
        },
        {
          title: `Confirming that the discharge is enteric`,
          content: `When it is unclear whether a discharge comes from bowel, simple tests help:

- **Oral dye or charcoal**: methylene blue or activated charcoal given by mouth or nasogastric tube that appears in the wound confirms a communication with the upper gut. It says nothing about the level.
- **Biochemistry of the fluid**: high amylase suggests pancreatic or proximal small bowel content; bilirubin suggests bile; creatinine much higher than serum indicates urine; triglyceride over about 1.2 mmol/L (110 mg/dL) suggests chyle.

| Discharge | Likely source | Confirmatory test |
|---|---|---|
| Thick pus, no bile | Wound infection or abscess | Culture; ultrasound or CT for collection |
| Bile-stained, thin, high volume | Duodenal, jejunal or biliary fistula | Fluid bilirubin and amylase; CT |
| Faeculent, brown, offensive | Ileal or colonic fistula | CT with contrast; fistulogram |
| Clear, watery, high volume | Urinary leak or ascites | Fluid creatinine versus serum |
| Milky | Chylous leak | Fluid triglyceride |
| Clear, high amylase, little bile | Pancreatic fistula | Fluid amylase |`,
        },
        {
          title: `The three purposes of investigation`,
          content: `Investigations serve three separate purposes, and it helps to think of them in that order: to assess the patient's physiological state (bloods), to find sepsis (imaging for collections, cultures), and later, once the patient is stable, to define the anatomy of the fistula for planning (contrast studies and endoscopy). The anatomical studies are not urgent; doing a detailed fistulogram on a septic, shocked patient answers the wrong question first.`,
        },
        {
          title: `Blood and urine tests`,
          content: `| Test | What it tells you |
|---|---|
| Full blood count | Anaemia, leucocytosis, thrombocytosis of sepsis |
| Urea, creatinine, sodium, potassium, chloride, bicarbonate | Dehydration, AKI, acid–base disorder |
| Magnesium, phosphate, calcium | Losses; baseline before feeding to detect refeeding syndrome |
| Liver function tests | Baseline before parenteral nutrition; cholestasis of sepsis or PN |
| Albumin and C-reactive protein | Illness severity; trend of inflammation; prognosis |
| Blood glucose | Stress hyperglycaemia; monitoring on PN |
| Blood cultures, wound and fluid cultures | Organisms and sensitivities for targeted antibiotics |
| Urine sodium | Below about 20 mmol/L indicates sodium depletion in high-output losses |
| Fistula output sodium (if available) | Guides sodium replacement |
| HIV test, and TB investigations where indicated | Underlying disease affecting healing and choice of treatment |`,
        },
        {
          title: `Imaging to find sepsis`,
          content: `- **Contrast-enhanced CT of the abdomen and pelvis** with IV contrast (and oral water-soluble contrast where possible) is the single most useful investigation. It shows collections and their accessibility for percutaneous drainage, the site of the leak, the state of the bowel, distal obstruction and the relationship of loops to the abdominal wall.
- **Ultrasound** is widely available, portable and useful for superficial and subphrenic or pelvic collections, and to guide drainage, but it is limited by gas, wounds and dressings. In many Nigerian hospitals it will be the first, and sometimes only, imaging available.
- **Chest radiograph**: pneumonia, effusion, and position of the central line.

Imaging should be **repeated** whenever the patient shows signs of new or persisting sepsis. A single negative scan in the first week does not exclude a collection forming later.`,
        },
        {
          title: `Imaging to define the anatomy`,
          content: `Once sepsis is controlled, usually after the first one to two weeks, the team needs a "road map" of the fistula:

- **Fistulography (fistulogram)**: water-soluble contrast injected gently through a fine catheter into the external opening under fluoroscopy. It shows the length and course of the tract, any cavity, which bowel it enters, whether the bowel is in continuity, and whether contrast passes freely downstream or there is distal obstruction.
- **Small bowel contrast study (follow-through)** or **CT enterography**: assesses the length and health of bowel proximal and distal to the fistula, strictures and further fistulae.
- **Contrast enema or distal loop study**: assesses the colon and any distal limb.
- **MR enterography**: useful in Crohn disease to define active disease and strictures without radiation.
- **Endoscopy**: upper GI endoscopy for gastric and duodenal fistulae; colonoscopy for colonic fistulae and to obtain biopsies for suspected Crohn disease, tuberculosis or malignancy.

The key questions the anatomical work-up must answer are: Where is the fistula? How long is the tract? Is there an abscess cavity? Is the bowel in continuity? Is there distal obstruction? Is the bowel at the origin diseased? How much healthy bowel is there upstream and downstream?`,
        },
      ],
    },
    {
      title: `The phased management algorithm`,
      content: `Management follows a sequence of overlapping phases. The detail varies between authors, but all versions agree on the order: **stabilise and control sepsis first; then nourish and protect; then define the anatomy; then wait; and only then operate if the fistula has not closed.**

| Phase | Typical timing | Main aims |
|---|---|---|
| Recognition and stabilisation | First 24–48 hours | Resuscitation, correct electrolytes, start skin protection, measure output |
| Sepsis control | First days to two weeks | Find and drain collections, appropriate antibiotics, avoid premature laparotomy |
| Nutrition and output control | From the first few days, continuing | Reduce output, start nutrition, prevent refeeding syndrome |
| Anatomical definition | After sepsis is controlled, often 7–10 days onwards | CT, fistulogram, endoscopy; decide whether closure is likely |
| Healing and decision | Up to about 6 weeks of optimal care | Allow spontaneous closure; rehabilitate; consider home care |
| Definitive surgery | Usually at least 3 months, often 6–12 months after the last laparotomy | Resection of fistula, anastomosis, abdominal wall repair |
| Rehabilitation | After surgery | Nutrition, mobility, psychological recovery |`,
      subsections: [
        {
          title: `The SNAP and SOWATS mnemonics`,
          content: `The intestinal failure unit at Salford popularised **SNAP**:

- **S**: Skin protection and Sepsis control
- **N**: Nutrition
- **A**: Anatomy of the fistula defined
- **P**: Procedure (planned definitive surgery)

The Maastricht group (Visschers and colleagues) described a closely similar sequence, **SOWATS**: Sepsis control, Optimisation of nutrition, Wound care, Anatomy, Timing of surgery and Surgical strategy. In their series of 135 consecutive patients treated with this structured approach, outcomes compared well with earlier reports. You do not need to remember both; you do need to remember that sepsis comes first and surgery comes last.`,
        },
        {
          title: `When early surgery is needed`,
          content: `The rule "do not operate early" has exceptions. Early laparotomy is indicated for:

- **generalised peritonitis** from an uncontained leak, usually in the first postoperative days
- **septic shock** or worsening organ failure from a source that cannot be drained percutaneously
- **bowel ischaemia or necrosis**
- **haemorrhage** that cannot be controlled radiologically
- **complete wound dehiscence with evisceration** that needs temporary abdominal closure

The aim of an early operation is **damage control, not cure**: wash out, drain collections, and exteriorise the leaking bowel as a stoma (or bring both ends out) rather than resect and re-anastomose in a septic, oedematous abdomen where a new anastomosis is likely to leak again. If the leak is from a site that cannot be exteriorised (for example the duodenum), wide drainage with tube decompression is used. The abdomen may be left open with a temporary closure.

Between roughly the second and the sixth week after laparotomy, adhesions are dense, vascular and oedematous ("hostile" or "frozen" abdomen). Elective re-operation in this window carries a high risk of further enterotomies and should be avoided unless life is at stake.`,
        },
      ],
    },
    {
      title: `Resuscitation, sepsis control and output reduction`,
      content: `The first day sets the course. A patient with a fresh high-output fistula may be several litres depleted, hypokalaemic, acidotic and septic. Treatment begins in parallel: resuscitation, cultures and antibiotics, imaging for sepsis, skin protection and an accurate fluid chart.`,
      subsections: [
        {
          title: `Fluid and electrolyte resuscitation`,
          content: `1. Insert two large-bore cannulae, take bloods including magnesium and phosphate, and start a balanced crystalloid (Hartmann solution) or 0.9% sodium chloride guided by clinical response.
2. Insert a urinary catheter and aim for a urine output of at least 0.5 mL/kg/hour in adults; this is the best bedside indicator of adequate replacement.
3. Measure all losses: fistula, nasogastric aspirate, drains, stoma and urine, on a strict 24-hour fluid balance chart. Weigh the patient daily if possible.
4. Replace losses with fluid of similar composition: small bowel and pancreatobiliary losses with 0.9% sodium chloride or Hartmann solution plus potassium; gastric losses with 0.9% sodium chloride plus potassium chloride.
5. Correct potassium, magnesium and phosphate, giving IV magnesium (magnesium sulphate) for significant deficiency. Hypokalaemia will not correct until magnesium is replaced.
6. Consider a central venous catheter for patients needing large-volume replacement or parenteral nutrition; insert it under strict aseptic technique and reserve one lumen for PN.

Avoid large volumes of 5% dextrose as the main replacement fluid in high-output fistulae; it worsens hyponatraemia and does not replace sodium losses.`,
        },
        {
          title: `Worked example: a daily fluid prescription`,
          content: `A 60 kg man has a jejunal fistula draining 1.5 litres in the last 24 hours. He is euvolaemic after resuscitation, passing adequate urine, and allowed only small sips by mouth. A simple way to build his prescription for the next 24 hours is to add **maintenance** to **replacement of measured losses**.

| Component | Water | Sodium | Potassium |
|---|---|---|---|
| Maintenance (adult, about 25–30 mL/kg/day; Na and K about 1 mmol/kg/day) | About 1.5–1.8 L | About 60 mmol | About 60 mmol |
| Replacement of 1.5 L of jejunal effluent (Na roughly 100–140 mmol/L) | 1.5 L | About 150–210 mmol | About 10–15 mmol |
| Approximate total | About 3–3.3 L | About 210–270 mmol | About 70–75 mmol |

In practice the replacement volume is given as 0.9% sodium chloride or Hartmann solution, the maintenance volume as a maintenance crystalloid, and potassium is added according to the serum level. Magnesium is checked and replaced separately.

The prescription is a starting estimate, not a fixed rule. It is reviewed at least daily against the urine output (aim for at least 0.5 mL/kg/hour, and ideally more than 1 litre a day), the urine sodium (aim above 20 mmol/L), the weight, the serum electrolytes and creatinine, and the measured output, which changes with eating, drugs and sepsis. Where the effluent sodium can be measured, it replaces the textbook estimate. Older patients and those with heart or kidney disease need smaller, more frequent adjustments.`,
        },
        {
          title: `Source control and antibiotics`,
          content: `- **Drain every significant collection.** Percutaneous drainage under ultrasound or CT guidance is preferred where available; it converts an uncontrolled leak into a controlled fistula. Superficial collections can be drained by opening the wound.
- **Open the wound** and remove skin sutures or clips if it is infected; debride necrotic tissue and fascia.
- **Give antibiotics for sepsis**, initially broad-spectrum covering Gram-negative and anaerobic organisms (for example a third-generation cephalosporin with metronidazole, or according to local protocol), then narrow according to cultures and stop when sepsis is controlled. Antibiotics do not treat an undrained abscess and do not close fistulae; prolonged "prophylactic" courses select resistant organisms and Candida.
- **Remove or exchange infected central lines.**
- **Look for other sources**: chest, urine, line, pressure areas.

A common and lethal error is to keep a patient on escalating antibiotics for persistent fever without repeating imaging to find a collection.`,
        },
        {
          title: `Drugs to reduce output`,
          content: `Reducing output makes fluid balance easier, protects the skin and makes appliances work. It has not been convincingly shown to increase the rate of spontaneous closure.

| Measure | Typical adult regimen | Notes |
|---|---|---|
| Restrict hypotonic oral fluid | About 500–1000 mL/day | Essential for proximal fistulae; give an oral rehydration solution with sodium at least 90 mmol/L instead |
| Proton pump inhibitor | Omeprazole 40 mg orally or IV once or twice daily | Reduces gastric secretion volume; useful when output is high |
| Loperamide | 2–4 mg orally four times daily, taken before meals; higher doses used under specialist supervision | Slows transit; tablets may pass undissolved through a rapid-transit gut, so they can be opened or crushed |
| Codeine phosphate | 30–60 mg orally four times daily | Added when loperamide alone is insufficient; sedation and dependence |
| Octreotide | 50–200 micrograms subcutaneously three times daily (commonly 100 micrograms) | Reserved for persistent high output; expensive; review after a few days and stop if no meaningful reduction |
| Nil by mouth and nasogastric drainage | Short-term | Useful in the acute phase with ileus or vomiting; prolonged nil by mouth is not required for most fistulae |

Somatostatin and its analogues reduce the volume of pancreatic, biliary and intestinal secretions. A meta-analysis of the small randomised trials (Rahbour and colleagues, 2012) suggested shorter time to closure and possibly more closures, but no reduction in mortality; trials were small and heterogeneous and guidelines differ on their routine use. In a resource-limited setting, fluid restriction, oral rehydration solution, proton pump inhibitor and loperamide achieve much of the benefit at a fraction of the cost.`,
        },
      ],
    },
    {
      title: `Nutritional support`,
      content: `Nutrition is the second pillar of fistula management. Before parenteral nutrition, mortality from ECF was very high; Chapman, Foran and Dunphy reported in 1964 that mortality fell markedly in patients who received adequate nutrition, and later series confirmed that nutritional support improved survival and closure, although it does not by itself close a fistula. The goal is to prevent further loss of lean tissue, support healing and make the patient fit for surgery if it is needed.`,
      subsections: [
        {
          title: `Nutritional assessment`,
          content: `Assessment combines:

- **History**: weight before illness, recent weight loss (more than 10% in 3–6 months is significant), appetite and intake
- **Anthropometry**: weight and BMI (beware fluid shifts and oedema), mid-upper arm circumference, triceps skinfold, hand-grip strength where available
- **Clinical signs**: muscle wasting, loss of fat, oedema, skin and hair changes, glossitis
- **Biochemistry**: albumin and prealbumin are mainly markers of inflammation and prognosis rather than nutrition; trends are more useful than single values
- **Screening tools**: the Malnutrition Universal Screening Tool (MUST) or NRS-2002 to identify risk
- **Fistula output and the length of bowel available** for absorption`,
        },
        {
          title: `Requirements`,
          content: `Typical targets for adults, which must be individualised and adjusted to response:

| Component | Typical target | Comment |
|---|---|---|
| Energy | 20–30 kcal/kg/day | Avoid overfeeding, which causes hyperglycaemia, liver steatosis and carbon dioxide excess; start lower in those at refeeding risk |
| Protein | 1.5 g/kg/day, up to 2–2.5 g/kg/day with high output | Effluent losses and catabolism increase needs |
| Water and sodium | Maintenance plus measured losses | Sodium content of effluent is high in small bowel fistulae |
| Potassium, magnesium, phosphate | Replace according to levels | Especially during refeeding |
| Vitamins and trace elements | Daily supplementation | Zinc losses are high in small bowel effluent; vitamin B12 after ileal loss |

Guidelines differ in the exact numbers; ESPEN and specialist intestinal failure units give similar ranges.`,
        },
        {
          title: `Choosing the route`,
          content: `The general principle is **"if the gut works, use it"**, but the gut must work below the fistula, or the fistula must be distal enough that enough bowel above it can absorb.

- **Oral diet**: suitable for low-output and many colonic or distal ileal fistulae. A low-residue diet, with energy-dense supplements, plus oral rehydration solution for proximal fistulae.
- **Enteral tube feeding**: nasogastric or nasojejunal feeding when the patient cannot eat enough. Polymeric feeds are usually adequate; elemental feeds offer little proven advantage.
- **Feeding distal to the fistula**: through a nasojejunal tube passed beyond a proximal fistula, or through a tube placed directly into the distal limb.
- **Fistuloclysis**: feeding (and in some units reinfusion of collected chyme) into the bowel distal to the fistula, through a catheter introduced via the distal opening of the fistula itself. Teubner and colleagues (2004) showed that fistuloclysis could replace parenteral nutrition in a majority of suitable patients and, by keeping the distal bowel in use, it may make reconstructive surgery easier. It needs a fistula whose distal limb can be identified and intubated, and a reasonable length of healthy distal bowel.
- **Parenteral nutrition (PN)**: required for high-output proximal fistulae, for patients with intestinal failure, distal obstruction or insufficient absorptive length, and while sepsis prevents enteral feeding. Even on PN, giving a small amount of enteral nutrition helps to maintain mucosal integrity and liver health.

Enteral feeding does increase fistula output; a modest rise is acceptable if the patient is otherwise improving, but a large rise, dehydration or worsening skin suggests the enteral component should be reduced and PN used.`,
        },
        {
          title: `Refeeding syndrome`,
          content: `Severely malnourished fistula patients are at high risk of **refeeding syndrome**: a shift of phosphate, potassium and magnesium into cells when feeding starts, driven by insulin, causing hypophosphataemia, hypokalaemia, hypomagnesaemia, salt and water retention and thiamine deficiency. Consequences include cardiac arrhythmia, heart failure, respiratory failure, confusion and Wernicke encephalopathy.

NICE guidance (CG32) for adults at high risk:

1. Start feeding at no more than 10 kcal/kg/day (5 kcal/kg/day in those at extreme risk, such as BMI below 14 or negligible intake for more than 15 days), increasing slowly over 4–7 days to full needs.
2. Give thiamine 200–300 mg orally daily (or IV vitamin B preparations if oral is not possible), with a full vitamin B complex, starting before feeding and continuing for the first 10 days.
3. Give potassium, phosphate and magnesium supplements unless levels are already high, and check them daily for the first week.
4. Restore circulating volume and monitor fluid balance closely.`,
        },
        {
          title: `Parenteral nutrition complications`,
          content: `| Complication | Prevention and management |
|---|---|
| Catheter-related bloodstream infection | Dedicated lumen, strict asepsis, trained staff; blood cultures from line and periphery; remove the line if the patient is unstable or the organism is Staphylococcus aureus or Candida |
| Central venous thrombosis | Correct tip position; review need for line regularly |
| Hyperglycaemia | Avoid overfeeding; monitor glucose; insulin as required |
| Electrolyte disturbance and refeeding | Daily biochemistry initially |
| Liver dysfunction (intestinal failure–associated liver disease) | Avoid overfeeding and excess lipid; give some enteral feed; treat sepsis |
| Metabolic bone disease (long term) | Calcium, vitamin D, monitoring |

Where PN is not available or not affordable, as in many Nigerian hospitals, every effort should be made to feed enterally, distal to the fistula if necessary, and to reduce output so that oral or tube feeding becomes possible.`,
        },
      ],
    },
    {
      title: `Wound, skin and fistula care`,
      content: `The fistula opening and the surrounding skin must be managed by a dedicated team, ideally including a stoma or wound care nurse. The aims are to **contain the effluent, measure it accurately, protect the skin, control odour and allow the patient to mobilise and eat**. A well-contained fistula transforms the patient's comfort and morale and makes nutritional and fluid management more accurate.`,
      subsections: [
        {
          title: `Containing the effluent`,
          content: `1. **Clean and dry** the skin gently with water; avoid antiseptics and alcohol on excoriated skin.
2. **Protect the skin** with barrier products: hydrocolloid sheets, stoma paste or seals to fill creases, stoma powder on weeping skin, barrier films. Zinc oxide paste is a cheap and effective barrier when appliances are not available.
3. **Apply a drainable stoma bag or a wound manager pouch** cut to the size of the opening. High-output bags with a tap can be connected to a night drainage bag.
4. **For several openings or a large wound**, use a large wound manager or "trough" technique, building up a level surface with paste and hydrocolloid.
5. **Change the appliance only when necessary**, not on a fixed schedule; each removal strips skin.
6. Record the output measured from the bag, not estimated from soaked gauze.

Simply packing gauze over a high-output fistula leads to soaked dressings, excoriated skin, unmeasured losses and many dressing changes each day; it should be a temporary measure only.`,
        },
        {
          title: `Negative pressure wound therapy`,
          content: `**Negative pressure wound therapy (NPWT)** can be used for large wounds containing a fistula, provided the fistula itself is isolated from the foam so that suction does not draw effluent through the wound or enlarge the bowel defect. Techniques include:

- surrounding the fistula opening with a ring of hydrocolloid or silicone ("fistula isolation") and bringing the effluent into a separate stoma bag
- the "floating stoma" technique for enteroatmospheric fistulae, in which the edges of the bowel opening are sutured to a sheet of plastic or silicone through which the effluent drains into a bag
- tube or nipple diversion devices that channel the effluent away from the foam

Foam should never lie directly on exposed bowel without a non-adherent protective layer, because NPWT on unprotected bowel can itself cause fistulae. Improvised NPWT using wall suction, gauze and adhesive film is used in many resource-limited settings, including in Nigeria, and can be effective when applied with the same principles.`,
        },
        {
          title: `Enteroatmospheric fistula care`,
          content: `An EAF is managed by:

- protecting the remaining exposed bowel from contamination and drying with non-adherent layers and NPWT where appropriate
- diverting the effluent away from the wound using a floating stoma, a fistula adapter or a ring device
- encouraging granulation and, once the granulation bed is mature, applying split-skin grafts over the granulating viscera, which converts the open abdomen into a skin-covered wound with a controlled stoma-like fistula
- planning definitive reconstruction many months later, usually 6–12 months, when the graft can be pinched up off the underlying bowel

Attempts to suture an EAF directly in the open wound almost always fail, because the bowel is inflamed and there is no healthy tissue to cover the repair.`,
        },
        {
          title: `What not to do`,
          content: `- Do not insert a **Foley catheter or large tube** into a fistula to "control" it; the balloon and tube enlarge the tract and prevent closure. A drain may be used in an abscess cavity, but not to intubate the bowel opening, except deliberately for fistuloclysis.
- Do not **suture** a fistula opening closed at the bedside or in theatre during the acute phase; it will break down.
- Do not apply caustic or traditional preparations to the skin.
- Do not underestimate **pain and psychological distress**: patients with long-standing fistulae are often depressed, isolated by odour and frightened. Analgesia, honest explanation, psychological support and early mobilisation are part of treatment.`,
        },
      ],
    },
    {
      title: `Spontaneous closure: prediction and the waiting period`,
      content: `Once sepsis is controlled, nutrition is adequate and the skin is protected, the team must decide whether the fistula is likely to close without surgery. Published closure rates vary widely between series, depending on case mix, from about a fifth to over half of fistulae. Most fistulae that close do so **within about 4–6 weeks** of sepsis control and adequate nutrition. A fistula that has not closed by then, particularly one with an unfavourable feature, rarely closes later, and further waiting is for the purpose of preparing the patient and the abdomen for surgery rather than in hope of closure.`,
      subsections: [
        {
          title: `Factors that prevent closure (FRIENDS)`,
          content: `The mnemonic **FRIENDS** summarises factors that prevent spontaneous closure:

| Letter | Factor | Why it prevents closure |
|---|---|---|
| F | Foreign body (mesh, suture, drain, retained swab) | Persistent infection and a lining that cannot heal |
| R | Radiation | Ischaemic, fibrotic, poorly healing bowel and tissues |
| I | Infection or inflammation (abscess, Crohn disease, TB) | Ongoing destruction and sepsis |
| E | Epithelialisation of the tract | Mucosa grows to the skin, forming a permanent stoma-like opening |
| N | Neoplasm | Tumour tissue does not heal; malignant fistulae persist |
| D | Distal obstruction | Raised intraluminal pressure forces content out of the fistula |
| S | Short tract (less than about 2 cm) or Steroids | A short tract epithelialises quickly; steroids impair healing |

Other unfavourable features include a large bowel wall defect (more than about 1 cm), complete discontinuity of the bowel, high output, malnutrition, a lateral duodenal or jejunal origin, enteroatmospheric fistula and multiple fistulae.`,
        },
        {
          title: `Favourable and unfavourable features`,
          content: `| Favourable for closure | Unfavourable for closure |
|---|---|
| Colonic, oesophageal, duodenal stump or pancreatobiliary origin | Gastric, lateral duodenal, ileal (especially with Crohn disease) |
| Low output | High output |
| Long tract (more than 2 cm), small bowel defect | Short tract, defect more than 1 cm, mucosa visible at skin |
| Healthy bowel, no distal obstruction | Diseased bowel at origin, distal obstruction or discontinuity |
| Sepsis controlled, good nutrition | Ongoing sepsis, malnutrition, low albumin |
| Single tract through intact abdominal wall | Multiple tracts, open abdomen, enteroatmospheric fistula |
| Postoperative after surgery for benign disease | Malignancy, radiation, foreign body |`,
        },
        {
          title: `Using the waiting period well`,
          content: `The weeks and months between control and surgery are not idle time. They are used to:

- build up nutrition until weight and muscle mass improve and the patient is anabolic
- mobilise, with physiotherapy, to restore strength and prevent chest infection and venous thromboembolism
- discharge suitable patients home on oral nutrition, enteral feeds or, in specialist systems, home parenteral nutrition, which improves quality of life and frees hospital beds
- allow the abdomen to soften; adhesions mature from dense and vascular to filmy over months
- complete the anatomical work-up and treat underlying disease (anti-tuberculous therapy, Crohn disease treatment)
- counsel the patient and family about the plan, the risks and the likely timescale

Signs that the abdomen is ready for surgery include a **soft, supple abdominal wall**, **prolapse of the fistula mucosa** (indicating that the bowel is no longer fixed tightly to the wall), and, after skin grafting of an open abdomen, a graft that can be pinched and lifted off the underlying bowel (the "pinch test").`,
        },
      ],
    },
    {
      title: `Definitive surgery`,
      content: `Definitive surgery is needed for fistulae that fail to close, and from the start for those with features that make closure impossible (complete discontinuity, distal obstruction, neoplasm, epithelialised short tract, foreign body, enteroatmospheric fistula). It is major, often long, surgery and is best undertaken by a surgeon experienced in reconstruction of the gastrointestinal tract and abdominal wall, in a unit with critical care support.`,
      subsections: [
        {
          title: `Indications and timing`,
          content: `**Indications**

- failure of closure after an adequate period of optimal conservative care
- anatomical features that preclude closure (FRIENDS factors, discontinuity, EAF)
- fistula arising from diseased bowel (Crohn disease, malignancy, radiation damage) that must be resected for its own sake
- recurrent sepsis from the fistula

**Timing**

- Most specialist units wait **at least 3 months and often 6–12 months** after the last laparotomy. An absolute minimum often quoted is about 6 weeks, but operating this early on a fistula that has not closed meets dense adhesions.
- The patient should be free of sepsis, nutritionally replete and anabolic, mobile, and have a soft abdomen.
- Older series showed that operations performed in the early hostile period carried higher recurrence and mortality.

Early operation, before this, is reserved for the emergencies listed earlier and aims at damage control rather than definitive repair.`,
        },
        {
          title: `Preoperative preparation`,
          content: `- Up-to-date anatomical imaging showing all bowel, the fistula, any other fistulae and distal obstruction
- Nutritional optimisation; stop PN only when enteral feeding is established or continue it around surgery
- Correct anaemia, electrolytes and glucose
- Plan the abdominal wall closure: is primary fascial closure likely, or will component separation, biological mesh or a staged approach be needed? Involve a plastic surgeon where appropriate
- Stoma site marking if a stoma may be needed
- Thromboprophylaxis, prophylactic antibiotics at induction, cross-matched blood
- Consent that includes the risk of recurrent fistula, stoma, prolonged surgery, intensive care and death`,
        },
        {
          title: `Operative principles`,
          content: `1. **Entry**: enter the abdomen through a fresh area of the abdominal wall where possible, often by extending the old incision above or below into virgin territory, rather than cutting straight down onto the fistula.
2. **Complete adhesiolysis**: free the entire small bowel from the ligament of Treitz to the ileocaecal junction, and the colon as needed, using careful sharp dissection. Every loop must be examined; missed distal obstructions or further fistulae cause recurrence. Repair every serosal tear and enterotomy as you go.
3. **Excise the fistula tract** and the involved skin and abdominal wall en bloc with the bowel.
4. **Resect the segment of bowel** bearing the fistula back to healthy, well-vascularised bowel. Simple oversewing or wedge excision of the bowel opening has a much higher recurrence rate than resection and should be avoided.
5. **Restore continuity with a well-vascularised, tension-free anastomosis** in healthy bowel. Many surgeons prefer a hand-sewn anastomosis in this setting; some series have reported higher recurrence with stapled anastomoses, although the evidence is not conclusive.
6. **Measure and record the length of remaining small bowel**, which guides later nutritional care.
7. **Cover the anastomosis with omentum** where available, interposing it between bowel and the abdominal wall closure.
8. **Close the abdominal wall** securely without tension (see below).
9. **Defunction or exteriorise** if conditions are poor (unexpected sepsis, poor bowel, unstable patient): a proximal stoma is safer than an anastomosis that will leak.
10. Feeding access (for example a feeding jejunostomy) may be placed if prolonged recovery is expected.`,
        },
        {
          title: `Abdominal wall reconstruction`,
          content: `Fistula patients often have large abdominal wall defects from previous laparostomy, debridement and infection. Options include:

- **primary fascial closure** when tension-free closure is possible
- **component separation techniques** (anterior or posterior with transversus abdominis release) to advance the rectus muscles to the midline
- **biological or biosynthetic mesh** in a contaminated field, accepting a higher rate of later hernia
- **synthetic mesh** is generally avoided in direct contact with bowel or in a contaminated field because of infection and erosion (itself a cause of fistula), though practice is evolving and lightweight macroporous meshes in a retromuscular position are used selectively
- **planned ventral hernia**: closing skin only, or skin-grafting over the bowel, and repairing the hernia later as a separate operation, which is often the safest choice in resource-limited settings

The repair of the bowel and the repair of the abdominal wall can be done at the same operation or staged; the decision depends on the size of the defect, contamination and local expertise.`,
        },
        {
          title: `Non-operative and minimally invasive options`,
          content: `Several techniques have been used to close fistulae without laparotomy, with variable and generally modest success. They are most useful in low-output fistulae with a long tract and no FRIENDS factors:

- fibrin glue or biological plugs inserted into the tract
- endoscopic clips (including over-the-scope clips) for gastric, duodenal and colonic fistulae close to an endoscopically accessible lumen
- endoscopic stents across a leaking anastomosis in selected upper GI and colorectal leaks

These techniques do not replace the basic principles; a plug placed in a tract with distal obstruction or an abscess will fail.`,
        },
      ],
    },
    {
      title: `Complications, outcomes and prognosis`,
      content: `Mortality from ECF has fallen from historical figures of around 40–60% in mid-twentieth-century series (Edmunds and colleagues reported mortality of over 40% in 1960) to roughly 5–20% in modern specialist units, although figures vary widely with case mix and are higher in low-resource settings and for enteroatmospheric fistulae. Most deaths are due to sepsis and multi-organ failure, often with malnutrition as a contributing factor.`,
      subsections: [
        {
          title: `Complications of the fistula and its treatment`,
          content: `| Complication | Comment and management |
|---|---|
| Intra-abdominal abscess and sepsis | Commonest cause of death; repeat imaging and drainage |
| Dehydration and acute kidney injury | Strict fluid balance, sodium replacement, oral fluid restriction |
| Electrolyte disturbances (K, Mg, Na, phosphate) | Daily monitoring and replacement |
| Malnutrition and refeeding syndrome | Planned nutritional support, slow start, thiamine |
| Skin excoriation, cellulitis, candidiasis | Barrier care, appropriate pouching, antifungals |
| Haemorrhage | From eroded vessels in the wound or bowel; may need angiographic embolisation or surgery |
| Catheter sepsis and thrombosis | Line care, dedicated lumen |
| Venous thromboembolism | Prophylaxis, mobilisation |
| Liver dysfunction | Intestinal failure–associated liver disease; minimise overfeeding, give enteral nutrition |
| Psychological effects | Depression, anxiety, body image; supportive care |
| Short bowel syndrome | After resection; may need long-term nutritional support |
| Recurrent fistula after repair | Reported in roughly 10–20% in many published series, higher in some; risk higher with oversewing, sepsis, poor nutrition |
| Incisional hernia | Common after reconstruction; may be planned |`,
        },
        {
          title: `Predictors of poor outcome`,
          content: `Factors associated with higher mortality and lower closure in published series include:

- uncontrolled sepsis
- low serum albumin at presentation
- high output
- proximal (gastric, lateral duodenal, jejunal) origin
- multiple fistulae or an enteroatmospheric fistula
- malignancy, radiation enteritis or Crohn disease
- older age and significant comorbidity
- treatment outside a structured, multidisciplinary programme

Martinez and colleagues, and Visschers and colleagues, both reported that a systematic, protocol-based approach was associated with improved outcomes, which reinforces the value of a clear local algorithm.`,
        },
      ],
    },
    {
      title: `Special groups, resource-limited practice and prevention`,
      content: `The principles of fistula care are the same for all patients, but their application differs in children, older adults, pregnancy, specific diseases and in hospitals without intensive care, parenteral nutrition or interventional radiology. Prevention, finally, is the most effective treatment of all.`,
      subsections: [
        {
          title: `Children`,
          content: `- Causes include complications of surgery for intestinal atresia, malrotation, intussusception, necrotising enterocolitis, typhoid perforation and trauma.
- Children have smaller fluid reserves and become dehydrated, hypoglycaemic and hypothermic quickly; fluids must be calculated by weight and losses replaced carefully.
- Nutritional needs per kilogram are higher and growth must be monitored; malnutrition has lasting effects.
- Paediatric PN requires specialised formulation and pharmacy support; enteral and distal feeding are particularly valuable.
- Paediatric surgeons and dietitians should be involved early.`,
        },
        {
          title: `Older adults and patients with comorbidity`,
          content: `- Older patients tolerate sepsis, dehydration and immobility poorly; delirium is common and may be the first sign of a leak.
- Renal reserve is limited, so AKI develops early with high output; nephrotoxic drugs must be avoided.
- Sarcopenia is often present before surgery and worsens rapidly.
- Goals of care should be discussed openly: for some frail patients with malignant or complex fistulae, a palliative approach focused on comfort, containment and nutrition is more appropriate than major reconstructive surgery.`,
        },
        {
          title: `Pregnancy`,
          content: `Enterocutaneous fistula in pregnancy is rare. It may occur in women with Crohn disease, after surgery for appendicitis or other emergencies during pregnancy, or after caesarean section complicated by bowel injury. Management requires close collaboration with obstetricians: imaging choices should minimise fetal radiation (ultrasound and MRI where possible, CT when the information is essential), nutritional needs are increased, and the timing of definitive surgery is usually deferred until after delivery unless the mother's life is threatened. There is little high-quality evidence, and decisions are individualised.`,
        },
        {
          title: `Crohn disease, tuberculosis and malignancy`,
          content: `- **Crohn disease**: fistulae arising from active disease may respond to medical therapy (including biological agents after exclusion of sepsis), but fistulae from a stricture or a diseased segment usually need resection of that segment. Sepsis must be drained before immunosuppression.
- **Abdominal tuberculosis**: should be considered in any spontaneous fistula or poorly healing postoperative fistula in our setting, particularly with ascites, an ileocaecal mass, lymphadenopathy or HIV infection. Biopsy of the tract or bowel and treatment with standard anti-tuberculous therapy may allow closure without further surgery, or make surgery safer.
- **Malignancy**: a fistula through tumour will not close. Resection is offered where curative or meaningful palliation is possible; otherwise containment and comfort are the aims.
- **Radiation enteritis**: the irradiated bowel heals poorly; definitive surgery resects the damaged segment and anastomoses non-irradiated bowel where possible.`,
        },
        {
          title: `Managing fistulae with limited resources`,
          content: `In many Nigerian and West African hospitals the team may lack interventional radiology, CT on demand, parenteral nutrition, stoma appliances and intensive care beds, and the family may be paying for everything. Principles still apply, with adaptations:

1. **Recognise leaks early**: daily review of the wound, pulse, temperature and abdomen after every emergency laparotomy; act on unexplained tachycardia.
2. **Control sepsis** with ultrasound-guided or open drainage and opening of the wound; avoid early relaparotomy except for peritonitis.
3. **Measure output** with a simple collecting bag and measuring jug; even improvised pouches from urine bags or clean plastic containers allow measurement.
4. **Protect the skin** with zinc oxide paste, petroleum jelly or locally available barrier preparations, and improvise a drainage pouch.
5. **Use oral rehydration solution** and restrict plain water; give PPI and loperamide, which are cheap and effective.
6. **Feed by mouth or tube wherever possible**: energy-dense local foods and feeds, nasogastric feeding, feeding distal to the fistula, and fistuloclysis using the distal limb; PN only where it can be safely provided.
7. **Use improvised NPWT** with wall or portable suction where appropriate, following fistula isolation principles.
8. **Refer early** to a centre with expertise when the fistula is complex, high output or enteroatmospheric and transfer is possible.
9. **Counsel the family** early about the expected duration and cost of treatment, which reduces discharge against medical advice.`,
        },
        {
          title: `Prevention`,
          content: `Because most fistulae are iatrogenic, prevention matters most:

- optimise patients before elective surgery (nutrition, anaemia, smoking, glycaemic control)
- in emergency surgery, resuscitate before operating and judge the risk of an anastomosis honestly; in a shocked, septic, malnourished patient with peritonitis, an exteriorised stoma or damage-control approach is often safer than a primary anastomosis
- meticulous technique: good blood supply, no tension, careful handling of bowel, recognition and repair of every enterotomy during adhesiolysis
- for typhoid perforations, debride or resect unhealthy bowel rather than simply oversewing a perforation in grossly inflamed tissue, and consider an ileostomy when the bowel is very friable or there are many perforations
- close the abdomen carefully, keeping bowel away from the needle; use omentum to cover the bowel beneath the closure
- avoid leaving drains or synthetic mesh in direct contact with bowel
- in the open abdomen, protect the bowel with a non-adherent layer, keep it moist, minimise handling and aim for early fascial closure
- detect leaks early with a low threshold for imaging when recovery is not as expected`,
        },
      ],
    },
  ],

  keyPoints: [
    `An enterocutaneous fistula is an abnormal communication between the gastrointestinal tract and the skin; most (about three quarters or more) follow surgery, mainly anastomotic leak or unrecognised enterotomy.`,
    `In Nigeria, typhoid ileal perforation, late-presenting strangulated hernia, trauma and abdominal tuberculosis are important settings in which fistulae arise.`,
    `The lethal triad is sepsis, malnutrition and fluid–electrolyte imbalance, made worse by skin breakdown; sepsis is the main cause of death.`,
    `Fistulae are classified by anatomy, output (low under 200, moderate 200–500, high over 500 mL/day), aetiology and complexity; an enteroatmospheric fistula opens into an open abdomen and does not close spontaneously.`,
    `Proximal small bowel effluent is sodium-rich and isotonic: replace with 0.9% sodium chloride or Hartmann solution, restrict hypotonic oral fluid and give oral rehydration solution with sodium at least 90 mmol/L.`,
    `Management is phased (SNAP or SOWATS): sepsis control and skin care first, then nutrition, then anatomy, and definitive surgery last.`,
    `Drain collections and treat sepsis; avoid early relaparotomy between roughly the second and sixth week unless there is peritonitis, uncontrolled sepsis, ischaemia or haemorrhage, and then aim for damage control and exteriorisation.`,
    `Output can be reduced with oral fluid restriction, proton pump inhibitors, loperamide and codeine, and octreotide for persistent high output; these ease management but do not convincingly increase closure.`,
    `Nutrition is essential: enteral or oral where possible, including feeding distal to the fistula and fistuloclysis; parenteral nutrition for high-output proximal fistulae; prevent refeeding syndrome.`,
    `FRIENDS factors (foreign body, radiation, infection or inflammation, epithelialisation, neoplasm, distal obstruction, short tract or steroids) prevent spontaneous closure; most fistulae that close do so within about 4–6 weeks.`,
    `Definitive surgery is usually delayed at least 3 months and often 6–12 months after the last laparotomy, and involves full adhesiolysis, resection of the fistulous bowel, a healthy anastomosis and secure abdominal wall closure.`,
    `Prevention through careful judgement in emergency surgery, meticulous technique and early detection of leaks is the most effective strategy.`,
  ],

  examTips: [
    `When asked about management, structure your answer by phases: resuscitation and sepsis control, nutrition and skin care, anatomical definition, waiting for spontaneous closure, then definitive surgery. Examiners look for "sepsis first, surgery last".`,
    `Know the output thresholds (less than 200, 200–500, more than 500 mL per 24 hours) and be able to predict the electrolyte and acid–base effects of gastric versus small bowel losses.`,
    `Learn the FRIENDS mnemonic and be ready to explain why each factor prevents closure, not just list it.`,
    `In a vignette with a septic patient and a fistula, the answer is almost always to look for and drain a collection, not to add antibiotics or start a fistulogram.`,
    `Remember that fistuloclysis means feeding into the bowel distal to the fistula through the fistula's distal limb, and that it can replace parenteral nutrition in suitable patients.`,
    `For definitive surgery, emphasise timing (months, not weeks), complete adhesiolysis, resection rather than oversewing, and abdominal wall reconstruction.`,
    `Be prepared to discuss how you would manage a fistula in a hospital without PN or CT; Nigerian examiners value practical, resource-aware answers.`,
  ],

  clinicalPearls: [
    `A patient with a proximal fistula who is "thirsty and drinking a lot" is losing more sodium with every cup of water; restrict hypotonic fluids and give a high-sodium oral rehydration solution.`,
    `A urine sodium below about 20 mmol/L in a patient with a high-output fistula means sodium depletion even if serum sodium is normal.`,
    `Hypokalaemia that will not correct usually means hypomagnesaemia; check and replace magnesium.`,
    `Rising fistula output, new fever or failure to gain weight on adequate feeding usually means undrained sepsis; repeat the imaging.`,
    `Visible pouting mucosa at the skin means an epithelialised, short tract; this fistula will not close and needs planned surgery.`,
    `Never push a Foley catheter into a fistula to "control" it; it enlarges the tract and prevents closure.`,
    `A good stoma nurse and a well-fitted pouch can save a fistula patient more pain and more skin than any drug.`,
    `When forced to operate early in a septic abdomen, bring the bowel out as a stoma; an anastomosis made in that field will probably leak again.`,
  ],

  commonMistakes: [
    `Early relaparotomy to "close the fistula" in the hostile abdomen of the second to sixth week, causing new enterotomies and more fistulae.`,
    `Treating persistent fever with ever-broader antibiotics instead of imaging and draining the collection.`,
    `Replacing high small bowel losses with 5% dextrose, or allowing free oral water, leading to hyponatraemia, sodium depletion and acute kidney injury.`,
    `Starting full feeding in a severely malnourished patient without thiamine and electrolyte monitoring, precipitating refeeding syndrome.`,
    `Estimating output from soaked gauze rather than measuring it in a pouch, so that losses are underestimated.`,
    `Oversewing the fistulous opening at definitive surgery instead of resecting the involved bowel, with a high recurrence rate.`,
    `Forgetting to look for distal obstruction, tuberculosis, Crohn disease or malignancy in a fistula that will not close.`,
    `Neglecting the skin and the patient's pain, mood and family, leading to discharge against medical advice.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey & Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Edmunds LH Jr, Williams GM, Welch CE. External fistulas arising from the gastro-intestinal tract. Ann Surg. 1960;152(3):445–471.`,
    `Chapman R, Foran R, Dunphy JE. Management of intestinal fistulas. Am J Surg. 1964;108:157–164.`,
    `Berry SM, Fischer JE. Classification and pathophysiology of enterocutaneous fistulas. Surg Clin North Am. 1996;76(5):1009–1018.`,
    `Lloyd DA, Gabe SM, Windsor AC. Nutrition and management of enterocutaneous fistula. Br J Surg. 2006;93(9):1045–1055.`,
    `Teubner A, Morrison K, Ravishankar HR, Anderson ID, Scott NA, Carlson GL. Fistuloclysis can successfully replace parenteral feeding in the nutritional support of patients with enterocutaneous fistula. Br J Surg. 2004;91(5):625–631.`,
    `Visschers RG, Olde Damink SW, Winkens B, Soeters PB, van Gemert WG. Treatment strategies in 135 consecutive patients with enterocutaneous fistulas. World J Surg. 2008;32(3):445–453.`,
    `Martinez JL, Luque-de-León E, Mier J, Blanco-Benavides R, Robledo F. Systematic management of postoperative enterocutaneous fistulas: factors related to outcomes. World J Surg. 2008;32(3):436–443.`,
    `Rahbour G, Siddiqui MR, Ullah MR, Gabe SM, Warusavitarne J, Vaizey CJ. A meta-analysis of outcomes following use of somatostatin and its analogues for the management of enterocutaneous fistulas. Ann Surg. 2012;256(6):946–954.`,
    `Björck M, Kirkpatrick AW, Cheatham M, et al. Amended classification of the open abdomen. Scand J Surg. 2016;105(1):5–10.`,
    `Klek S, Forbes A, Gabe S, et al. Management of acute intestinal failure: a position paper from the European Society for Clinical Nutrition and Metabolism (ESPEN) Special Interest Group. Clin Nutr. 2016;35(6):1209–1218.`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. London: NICE; 2006 (updated 2017).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old man had resection of a gangrenous ileal segment with primary anastomosis for a strangulated inguinal hernia presenting 4 days late. On the sixth postoperative day he is febrile (38.9 °C), with pulse 118/min, and the wound discharges pus followed by bile-stained fluid. The abdomen is tender only around the wound. What is the most appropriate immediate priority?`,
      options: [
        `Immediate relaparotomy to resect the leaking anastomosis and re-anastomose`,
        `Fistulogram to define the anatomy of the tract`,
        `Resuscitation, cultures, antibiotics, opening the wound and imaging to find and drain any collection`,
        `Start parenteral nutrition and keep nil by mouth for six weeks`,
        `Start octreotide and wait for spontaneous closure`,
      ],
      correctAnswer: 2,
      explanation: `This is an early postoperative fistula with sepsis but no generalised peritonitis. The first priority is resuscitation and source control: cultures, antibiotics, opening the infected wound and ultrasound or CT to find and drain collections. Relaparotomy with re-anastomosis in a septic abdomen is likely to leak again and is reserved for generalised peritonitis, when exteriorisation is preferred. A fistulogram answers an anatomical question that is not yet relevant. Nutrition and octreotide follow sepsis control.`,
    },
    {
      id: 'q2',
      question: `A patient has a proximal jejunal fistula with an output of 2.2 litres per day. He is very thirsty and has been drinking large amounts of water and tea. Serum sodium is 133 mmol/L, creatinine is rising and urine sodium is 8 mmol/L. Which change to management is most important?`,
      options: [
        `Restrict hypotonic oral fluids and give intravenous 0.9% sodium chloride plus an oral rehydration solution containing at least 90 mmol/L sodium`,
        `Encourage more oral water to correct the dehydration`,
        `Replace losses with intravenous 5% dextrose`,
        `Give intravenous furosemide to improve urine output`,
        `Start intravenous hypertonic 3% saline as a rapid bolus`,
      ],
      correctAnswer: 0,
      explanation: `Hypotonic oral fluid draws sodium into the leaky jejunal lumen and increases fistula output, worsening sodium depletion. A urine sodium of 8 mmol/L confirms depletion despite near-normal serum sodium. Restricting hypotonic fluids and giving isotonic IV saline and a high-sodium oral solution breaks the cycle. More water worsens the problem; 5% dextrose provides no sodium; furosemide in a volume-depleted patient is harmful; hypertonic saline boluses are for severe symptomatic hyponatraemia, not this situation.`,
    },
    {
      id: 'q3',
      question: `A woman had a distal gastrectomy for a bleeding ulcer 10 days ago. She now has a fistula from the gastric remnant with output of 900 mL/day of clear acidic fluid. Which biochemical picture is most likely?`,
      options: [
        `Hyperchloraemic metabolic acidosis with hyperkalaemia`,
        `Normal anion gap metabolic acidosis with hypokalaemia`,
        `Raised anion gap metabolic acidosis with hyperkalaemia`,
        `Respiratory alkalosis with hypernatraemia`,
        `Hypochloraemic, hypokalaemic metabolic alkalosis`,
      ],
      correctAnswer: 4,
      explanation: `Gastric juice is rich in hydrogen and chloride ions with little bicarbonate. Its loss produces a hypochloraemic metabolic alkalosis, and renal potassium wasting (driven by volume depletion and aldosterone) causes hypokalaemia, the same picture as pyloric stenosis. Normal anion gap acidosis is typical of pancreatic, biliary or small bowel losses that are rich in bicarbonate. Raised anion gap acidosis would suggest lactic acidosis from shock or sepsis, and respiratory alkalosis is not the primary disturbance.`,
    },
    {
      id: 'q4',
      question: `A patient with a postoperative ileal fistula has been well controlled for three weeks on enteral feeding with output around 300 mL/day. Over the past four days his fistula output has doubled, he has spikes of fever and his weight has fallen despite full feeds. What is the most appropriate next step?`,
      options: [
        `Switch to a broader-spectrum antibiotic and review in one week`,
        `Repeat contrast-enhanced CT of the abdomen and pelvis to look for a collection`,
        `Perform definitive surgical repair now that three weeks have passed`,
        `Start octreotide to reduce the output`,
        `Stop enteral feeding and start parenteral nutrition only`,
      ],
      correctAnswer: 1,
      explanation: `Rising output, fever and failure to gain weight on adequate feeding signal new or undrained sepsis, usually an intra-abdominal collection. Repeat CT is needed to find it and to guide percutaneous drainage. Escalating antibiotics without source control is a classic error. At three weeks the abdomen is hostile and definitive surgery is premature. Octreotide treats a symptom and changing the feeding route ignores the underlying cause.`,
    },
    {
      id: 'q5',
      question: `Six weeks after laparotomy for typhoid perforation, a 19-year-old man has a persistent fistula in the wound with output of 150 mL/day. Pink, pouting mucosa is visible flush with the skin. Fistulogram shows a 1 cm tract into the terminal ileum with free passage of contrast distally. Why is this fistula unlikely to close spontaneously?`,
      options: [
        `The output is high`,
        `There is distal obstruction`,
        `It arises from the colon`,
        `The tract is short and epithelialised`,
        `Typhoid fistulae never close`,
      ],
      correctAnswer: 3,
      explanation: `Visible mucosa at the skin and a tract shorter than about 2 cm indicate epithelialisation, which creates a permanent stoma-like opening (the E and S of FRIENDS). The output of 150 mL/day is low, contrast passes freely so there is no distal obstruction, and the fistula arises from the ileum rather than the colon. Fistulae after typhoid perforation can close if they have no unfavourable features, so this patient needs planned definitive surgery.`,
    },
    {
      id: 'q6',
      question: `A severely malnourished 45-year-old woman (BMI 15 kg/m2, negligible intake for 10 days) with a high-output fistula is about to start parenteral nutrition. Which plan best reduces the risk of refeeding syndrome?`,
      options: [
        `Start at about 10 kcal/kg/day, give thiamine before feeding, supplement potassium, phosphate and magnesium and check them daily, then increase over 4–7 days`,
        `Start at full calculated requirements to correct malnutrition quickly`,
        `Give a large intravenous glucose bolus before feeding to prevent hypoglycaemia`,
        `Withhold all phosphate and potassium until levels fall below normal`,
        `Delay all nutrition until the fistula has closed`,
      ],
      correctAnswer: 0,
      explanation: `NICE CG32 recommends starting high-risk patients at no more than 10 kcal/kg/day, giving thiamine and B vitamins before and during early feeding, supplementing and monitoring potassium, phosphate and magnesium daily, and increasing over 4–7 days. Full feeding immediately and glucose boluses trigger insulin release and intracellular shifts of phosphate and potassium. Waiting for levels to fall invites arrhythmia. Withholding nutrition until closure leads to worsening malnutrition, which delays healing and increases mortality.`,
    },
    {
      id: 'q7',
      question: `A patient has a proximal jejunal fistula draining 1.4 L/day through a healed abdominal wall, with the distal limb clearly identifiable and contrast studies showing a healthy, unobstructed distal small bowel of good length. Parenteral nutrition is not available in the hospital. Which nutritional strategy is most appropriate?`,
      options: [
        `Nil by mouth with intravenous dextrose until the fistula closes`,
        `Oral diet only, ignoring the fistula output`,
        `Fistuloclysis: feeding through a catheter placed into the distal limb of the fistula`,
        `A nasogastric tube feed delivered into the stomach at full rate`,
        `Immediate surgical closure so that oral feeding can resume`,
      ],
      correctAnswer: 2,
      explanation: `Fistuloclysis uses the healthy distal bowel by feeding through a catheter in the distal limb. Teubner and colleagues showed it can replace parenteral nutrition in most suitable patients, and it keeps the distal bowel in use before reconstruction. Intravenous dextrose alone provides inadequate nutrition. Oral or gastric feeding into a proximal jejunal fistula mostly pours out of the fistula and increases losses. Immediate surgery in a malnourished patient is not indicated.`,
    },
    {
      id: 'q8',
      question: `Which of the following features is MOST favourable for spontaneous closure of an enterocutaneous fistula?`,
      options: [
        `A lateral duodenal fistula with output of 1200 mL/day`,
        `A fistula from a segment of irradiated ileum`,
        `A fistula through a recurrent colonic carcinoma`,
        `A fistula with a stricture distal to the opening`,
        `A low-output colonic fistula with a 4 cm tract and no abscess`,
      ],
      correctAnswer: 4,
      explanation: `A low-output colonic fistula with a long tract, no abscess and healthy surroundings has the best chance of closure. High-output lateral duodenal fistulae close less readily. Radiation (R), neoplasm (N) and distal obstruction (D) are FRIENDS factors that prevent closure: irradiated bowel heals poorly, tumour tissue does not heal, and distal obstruction raises intraluminal pressure and keeps the tract open.`,
    },
    {
      id: 'q9',
      question: `On the third day after closure of a perforated duodenal ulcer, a patient develops generalised peritonitis, septic shock and bile in the drain. What is the most appropriate management after resuscitation?`,
      options: [
        `Percutaneous drainage only and a six-week trial of conservative management`,
        `Relaparotomy with washout, wide drainage and duodenal decompression as damage control`,
        `Start octreotide and nil by mouth without further intervention`,
        `Fistulogram to define whether the leak is lateral or end`,
        `Endoscopic clip closure of the leak as first-line treatment`,
      ],
      correctAnswer: 1,
      explanation: `Generalised peritonitis and septic shock are indications for early relaparotomy, which is damage control: washout, wide drainage and duodenal decompression, with feeding access if possible. Percutaneous drainage alone cannot control a free, uncontained leak with generalised peritonitis. Octreotide and fistulography do not address the source. Endoscopic clips may suit selected contained leaks in stable patients but are not appropriate first-line treatment for a shocked patient with peritonitis.`,
    },
    {
      id: 'q10',
      question: `A patient with a high-output small bowel fistula remains hypokalaemic (K 2.9 mmol/L) despite 100 mmol of intravenous potassium chloride daily for three days. What investigation is most likely to explain this?`,
      options: [
        `Serum amylase`,
        `Serum calcium`,
        `Serum phosphate`,
        `Serum magnesium`,
        `Serum lipase`,
      ],
      correctAnswer: 3,
      explanation: `Hypomagnesaemia is common with high small bowel losses and causes renal potassium wasting, so hypokalaemia does not correct until magnesium is replaced. Magnesium is often missing from routine panels and is overlooked. Calcium may be low secondarily, but it does not explain refractory hypokalaemia. Phosphate matters in refeeding but does not cause renal potassium loss. Amylase and lipase are irrelevant to the potassium problem.`,
    },
    {
      id: 'q11',
      question: `Three weeks after a laparotomy for multiple gunshot injuries, a patient has a stable low-output fistula, no sepsis and is gaining weight. A junior colleague suggests taking him back to theatre to resect the fistula now. What is the main reason to defer surgery?`,
      options: [
        `Fistulae never close after trauma`,
        `Adhesions at this stage are dense and vascular, so surgery risks new enterotomies and recurrence`,
        `The patient must be on parenteral nutrition for at least a year first`,
        `Octreotide must be given for three months first`,
        `Surgery is contraindicated after gunshot injuries`,
      ],
      correctAnswer: 1,
      explanation: `Between roughly the second and sixth week after laparotomy the abdomen is hostile, with dense vascular adhesions; operating then risks new enterotomies, further fistulae and higher mortality. The fistula may also close spontaneously. Fistulae after trauma can close. There is no requirement for a year of PN or a course of octreotide before surgery, and previous gunshot injury does not contraindicate later repair.`,
    },
    {
      id: 'q12',
      question: `Which mnemonic letter and factor pair from FRIENDS is correctly matched with its mechanism of preventing closure?`,
      options: [
        `F: fibrosis, which causes rapid epithelialisation`,
        `E: enteral feeding, which increases output`,
        `D: drains, which reduce output`,
        `N: nutrition, which accelerates healing`,
        `D: distal obstruction, which raises intraluminal pressure and keeps the tract open`,
      ],
      correctAnswer: 4,
      explanation: `In FRIENDS, D stands for distal obstruction, which raises pressure in the bowel above it and forces content out of the fistula. F is foreign body, E is epithelialisation of the tract and N is neoplasm. Enteral feeding increases output somewhat but is not a FRIENDS factor and is usually desirable. Drains in contact with bowel are a type of foreign body, not a means of reducing output.`,
    },
    {
      id: 'q13',
      question: `A patient has a laparostomy after damage-control surgery for an abdominal catastrophe. Small bowel effluent now pours from an opening in an exposed loop in the base of the wound, with no tract and no overlying skin. Which statement about this condition is most accurate?`,
      options: [
        `It is an enteroatmospheric fistula; it practically never closes spontaneously and the effluent must be diverted away from the wound`,
        `It should be oversewn primarily at the bedside to prevent further contamination`,
        `It will usually close within four weeks with adequate nutrition`,
        `It is best managed by placing a Foley catheter in the opening and inflating the balloon`,
        `Negative pressure foam should be applied directly onto the opening to seal it`,
      ],
      correctAnswer: 0,
      explanation: `An opening into an open abdomen without a tract is an enteroatmospheric fistula. Because there is no tract, it practically never closes, and management aims to divert effluent with a floating stoma or fistula isolation device, protect the remaining bowel and later graft the granulation bed. Suturing inflamed bowel fails. A Foley enlarges the opening. Foam placed directly on exposed bowel without protection can create further fistulae.`,
    },
    {
      id: 'q14',
      question: `A 35-year-old woman has a high-output jejunal fistula (1.8 L/day) despite oral fluid restriction, oral rehydration solution, omeprazole and loperamide. Which statement about adding octreotide is most accurate?`,
      options: [
        `Octreotide reliably doubles the rate of spontaneous closure and should be given to every fistula patient`,
        `Octreotide is contraindicated in small bowel fistulae`,
        `Octreotide should be given intravenously for at least six months`,
        `Octreotide can reduce output and may shorten time to closure, but it has not been shown to reduce mortality and should be stopped if it does not help`,
        `Octreotide replaces the need for nutritional support`,
      ],
      correctAnswer: 3,
      explanation: `Somatostatin analogues reduce gastrointestinal secretions and output. Meta-analysis of small trials suggested shorter time to closure and perhaps more closures, but no mortality benefit, so octreotide is a selective adjunct for persistent high output; it is reviewed after a few days and stopped if ineffective. It is not proven to double closure, is not contraindicated in small bowel fistulae, is usually given subcutaneously, and does nothing to replace nutritional support.`,
    },
    {
      id: 'q15',
      question: `Five months after a postoperative ileal fistula developed, a well-nourished patient with a soft abdomen and prolapsing fistula mucosa is listed for definitive surgery. Which operative step is most important in reducing recurrence?`,
      options: [
        `Simple oversewing of the fistula opening from inside the abdomen`,
        `Limited dissection around the fistula only, to avoid enterotomies elsewhere`,
        `Resection of the fistula-bearing bowel segment with a tension-free anastomosis in healthy bowel after complete adhesiolysis`,
        `Placing synthetic mesh directly on the anastomosis to reinforce it`,
        `Leaving a large drain against the anastomosis`,
      ],
      correctAnswer: 2,
      explanation: `Resection of the involved segment and a healthy, tension-free anastomosis after complete adhesiolysis is the key principle; complete adhesiolysis ensures that distal obstruction and further fistulae are not missed. Oversewing has a much higher recurrence rate. Limited dissection risks leaving distal obstruction. Synthetic mesh and drains in contact with bowel are foreign bodies that can erode and cause new fistulae.`,
    },
    {
      id: 'q16',
      question: `A fistula discharges clear watery fluid in large volume after a difficult pelvic operation. You are unsure whether it is bowel or urinary in origin. Which single test on the fluid best distinguishes them?`,
      options: [
        `Fluid amylase`,
        `Fluid triglyceride`,
        `Fluid glucose`,
        `Fluid creatinine compared with serum creatinine`,
        `Fluid pH`,
      ],
      correctAnswer: 3,
      explanation: `Urine has a creatinine concentration many times higher than serum, so a fluid creatinine far above the serum level confirms a urinary leak. Amylase suggests pancreatic or proximal small bowel content, and triglyceride suggests chyle. Fluid glucose and pH are non-specific and do not reliably separate urinary from enteric fluid. Oral dye or charcoal can also show a communication with the gut, but creatinine is the most useful single test here.`,
    },
    {
      id: 'q17',
      question: `A 60-year-old man has a postoperative fistula with an output of 350 mL/day. According to the commonly used output classification, how is this fistula described?`,
      options: [
        `Low output`,
        `Moderate output`,
        `High output`,
        `Very high output`,
        `Low output, because it is below 500 mL/day`,
      ],
      correctAnswer: 1,
      explanation: `The commonly used classification defines low output as less than 200 mL per 24 hours, moderate as 200–500 mL and high as more than 500 mL. An output of 350 mL/day is therefore moderate. Some authors describe more than 1.5–2 litres as very high output, which is not the case here. Being below 500 mL/day makes it not high output, but it is not low output either, because low output means less than 200 mL. Output should be measured over 24 hours on several days because it fluctuates.`,
    },
    {
      id: 'q18',
      question: `A 22-year-old man with HIV infection has a fistula that persists eight weeks after an appendicectomy for an ileocaecal mass described as "inflammatory". There is low-grade fever, weight loss and ascites, and no abscess on CT. What is the most important next step?`,
      options: [
        `Immediate right hemicolectomy without further investigation`,
        `Increase the dose of octreotide`,
        `Obtain tissue (biopsy of the tract or bowel) and investigate for abdominal tuberculosis`,
        `Apply fibrin glue to the tract`,
        `Start a long course of broad-spectrum antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `In our setting, a persistent fistula after surgery for an ileocaecal mass in an HIV-positive patient with ascites and weight loss strongly suggests abdominal tuberculosis, an infective cause that prevents closure. Tissue diagnosis allows anti-tuberculous therapy, which may achieve closure or make surgery safer. Resection without diagnosis or treatment risks further leak. Octreotide, glue and empirical antibiotics do not treat the underlying disease.`,
    },
    {
      id: 'q19',
      question: `A patient with a high-output fistula is being fed parenterally through a central line. He develops fever with rigors 30 minutes after each PN bag is connected, and no collection is found on CT. What is the most likely diagnosis?`,
      options: [
        `Anastomotic leak`,
        `Refeeding syndrome`,
        `Hospital-acquired pneumonia`,
        `Intestinal failure–associated liver disease`,
        `Catheter-related bloodstream infection`,
      ],
      correctAnswer: 4,
      explanation: `Rigors shortly after the line is used, with no intra-abdominal source on CT, strongly suggest catheter-related bloodstream infection. Blood cultures should be taken from the line and peripherally, and the line removed if the patient is unstable or the organism is Staphylococcus aureus or Candida. A new leak would usually cause a collection or rising output. Refeeding syndrome causes electrolyte disturbance, not rigors. Pneumonia and liver disease do not fit the timing.`,
    },
    {
      id: 'q20',
      question: `A patient with a fistula in a midline wound has severe excoriation of the surrounding skin. The nurses are changing soaked gauze six times a day and output is being "estimated". What is the best next step in wound management?`,
      options: [
        `Apply skin barrier products and a drainable pouch or wound manager fitted to the opening, ideally with a stoma or wound care nurse`,
        `Continue gauze dressings but increase to hourly changes`,
        `Insert a Foley catheter into the fistula and inflate the balloon to stop the leak`,
        `Clean the skin with povidone-iodine and alcohol at each change`,
        `Suture the fistula opening closed at the bedside`,
      ],
      correctAnswer: 0,
      explanation: `Effluent must be contained in a well-fitted pouch or wound manager with barrier products to protect the skin, allow accurate measurement and reduce painful dressing changes; stoma and wound nurses are central to this. More frequent gauze changes strip skin and still do not measure losses. A Foley enlarges the tract. Antiseptics and alcohol damage excoriated skin. Bedside suturing of an inflamed fistula breaks down.`,
    },
    {
      id: 'q21',
      question: `A district hospital without parenteral nutrition or CT is managing a patient with a moderate-output ileal fistula after typhoid perforation. Which approach is most appropriate?`,
      options: [
        `Keep the patient nil by mouth on intravenous dextrose until the fistula closes`,
        `Perform relaparotomy in the second week to close the fistula`,
        `Use ultrasound to detect and drain collections, restrict hypotonic fluids with oral rehydration solution, give loperamide and a PPI, feed orally or by tube, and protect the skin`,
        `Discharge the patient home with gauze dressings and review in three months`,
        `Give long-term broad-spectrum antibiotics in place of drainage`,
      ],
      correctAnswer: 2,
      explanation: `The same principles apply with limited resources: control sepsis with ultrasound-guided or open drainage, reduce output with oral fluid restriction, oral rehydration solution, loperamide and PPI, use the gut for nutrition, and protect the skin with barrier creams and improvised pouches. Dextrose alone starves the patient. Second-week relaparotomy enters a hostile abdomen. Discharge without nutrition or follow-up is unsafe, and antibiotics do not replace drainage.`,
    },
    {
      id: 'q22',
      question: `Which statement about the timing of definitive surgery for a persistent enterocutaneous fistula is most accurate?`,
      options: [
        `It should be done within two weeks of the fistula appearing to prevent malnutrition`,
        `It should be done as soon as the patient is afebrile, whatever the interval since laparotomy`,
        `It should never be done; all fistulae eventually close`,
        `It should be delayed for at least two years in every case`,
        `It is usually delayed at least three months and often six to twelve months, until sepsis is resolved, nutrition is restored and the abdomen is soft`,
      ],
      correctAnswer: 4,
      explanation: `Specialist units usually wait at least three months, and often six to twelve months, after the last laparotomy so that adhesions mature, sepsis resolves and nutrition is restored. Early operation enters the hostile abdomen and increases recurrence and mortality. Being afebrile is not enough on its own. Many fistulae do not close, particularly those with FRIENDS factors, so surgery is often necessary. A fixed two-year delay has no basis.`,
    },
    {
      id: 'q23',
      question: `A 54-year-old man is having definitive repair of an ileal fistula. After resection and anastomosis the fascia cannot be closed without tension and the field is contaminated. Which option for the abdominal wall is generally most appropriate?`,
      options: [
        `Biological or biosynthetic mesh, component separation, or a planned ventral hernia with later repair`,
        `Heavyweight synthetic mesh placed directly on the bowel`,
        `Forced primary fascial closure under high tension`,
        `Leaving the abdomen open with bowel exposed and dry dressings`,
        `Closing the skin over a large drain lying on the anastomosis`,
      ],
      correctAnswer: 0,
      explanation: `In a contaminated field with a defect that cannot be closed without tension, options include component separation, biological or biosynthetic mesh, or skin closure with a planned ventral hernia repaired later. Heavyweight synthetic mesh in contact with bowel in a contaminated field risks infection and erosion with new fistulae. Forced tight closure risks dehiscence and abdominal compartment syndrome. Exposed dry bowel leads to enteroatmospheric fistula, and drains on anastomoses are foreign bodies.`,
    },
    {
      id: 'q24',
      question: `A frail 82-year-old woman with metastatic ovarian cancer develops an enterocutaneous fistula through a tumour deposit in the abdominal wall. Her performance status is poor and she wishes to go home. What is the most appropriate plan?`,
      options: [
        `Urgent laparotomy with resection and anastomosis`,
        `Six weeks of parenteral nutrition in hospital to allow spontaneous closure`,
        `Fibrin glue injection to seal the tract`,
        `A palliative approach with effluent containment, skin care, symptom control and appropriate oral nutrition`,
        `Insertion of a Foley catheter into the fistula to reduce leakage`,
      ],
      correctAnswer: 3,
      explanation: `A fistula through tumour (N in FRIENDS) will not close, and major surgery in a frail patient with metastatic disease and poor performance status is unlikely to help. A palliative approach focusing on containment with a well-fitted pouch, skin protection, symptom control, oral nutrition and support at home respects her wishes. PN and glue will not close a malignant fistula, and a Foley catheter enlarges the opening.`,
    },
    {
      id: 'q25',
      question: `Which intraoperative decision during an emergency laparotomy for typhoid perforation is most likely to reduce the risk of a later enterocutaneous fistula in a shocked, malnourished patient with gross faecal peritonitis and very friable, multiply perforated ileum?`,
      options: [
        `Simple primary closure of each perforation in the inflamed bowel`,
        `Resection of the affected ileum with exteriorisation as an ileostomy rather than primary anastomosis`,
        `Wedge excision and closure of the worst perforation only`,
        `Primary anastomosis with synthetic mesh reinforcement`,
        `Closure of the abdomen with a drain placed directly against the repairs`,
      ],
      correctAnswer: 1,
      explanation: `In a shocked, malnourished patient with gross peritonitis and friable, multiply perforated bowel, a primary repair or anastomosis is likely to leak and form a fistula. Resection with an ileostomy avoids an anastomosis in hostile conditions and can be reversed later. Simple closure or wedge excision of inflamed bowel risks breakdown. Mesh and drains against bowel are foreign bodies that can cause fistulae.`,
    },
  ],
};

export default article;
