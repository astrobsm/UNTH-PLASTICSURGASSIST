import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Intestinal Obstruction: Small and Large Bowel`,

  overview: `Intestinal obstruction is one of the commonest reasons for emergency surgical admission and emergency laparotomy worldwide, and it is a condition in which the quality of early decisions largely determines outcome. The same patient can be managed safely with a nasogastric tube and a drip for two days, or can die of a perforated, gangrenous closed loop because the warning signs of strangulation were missed or surgery was delayed while "conservative management" continued by default. The surgeon's job is to answer a sequence of questions quickly and correctly: is this really mechanical obstruction, or is it ileus or pseudo-obstruction? Is it small bowel or large bowel? Is it complete or partial? What is the cause? Above all, is the bowel compromised, or is it about to be?

The pattern of disease differs between settings. In high-income countries adhesions from previous surgery cause most small bowel obstruction and colorectal cancer causes most large bowel obstruction. In Nigeria and much of sub-Saharan Africa, external hernias were for decades the leading cause of intestinal obstruction in adults, and they remain a major cause because many hernias are never repaired electively. As abdominal and pelvic surgery, particularly caesarean section, becomes more common, adhesive obstruction has risen in importance in Nigerian teaching hospital series. Sigmoid volvulus is far commoner in the so-called "volvulus belt" of Africa, the Middle East, South America and parts of Asia than in Western Europe or North America. Intussusception, ascariasis, abdominal tuberculosis and late-presenting colorectal cancer complete a spectrum of disease that the Nigerian surgeon must manage, often without immediate access to CT, interventional radiology, endoscopic stents or intensive care.

This lecture covers definitions and classification, epidemiology, applied anatomy and pathophysiology, clinical assessment, investigations and their interpretation, resuscitation, the specific management of adhesive small bowel obstruction, other small bowel causes, large bowel obstruction including volvulus and malignant obstruction, functional obstruction, operative principles, complications and prognosis, special groups, and practice where resources are limited. It is pitched at final MBBS level for the core material, with the additional depth that senior residents preparing for the West African College of Surgeons and National Postgraduate Medical College fellowship examinations will need. Neighbouring subjects such as hernias, intussusception in children and colorectal cancer have their own library articles; here they are discussed only as causes of obstruction.`,

  learningObjectives: [
    `Define mechanical obstruction, ileus, pseudo-obstruction, simple, closed-loop and strangulated obstruction, and classify intestinal obstruction by level, completeness, cause and time course.`,
    `Describe the common causes of small and large bowel obstruction in adults and children, contrasting high-income settings with Nigeria and West Africa.`,
    `Explain the pathophysiology of fluid and electrolyte loss, bowel wall ischaemia, bacterial translocation and perforation in intestinal obstruction, including why a closed loop is dangerous.`,
    `Take a focused history and perform an examination that distinguishes small from large bowel obstruction and detects the features of strangulation, including examination of every hernial orifice and a rectal examination.`,
    `Interpret plain abdominal radiographs, CT, water-soluble contrast studies and contrast enemas in suspected obstruction, and recognise the CT signs of ischaemia and closed-loop obstruction.`,
    `Resuscitate a patient with intestinal obstruction, correcting hypovolaemia and electrolyte disturbance, and decide on the need for and timing of surgery.`,
    `Apply the Bologna (WSES) guidelines to adhesive small bowel obstruction, including the water-soluble contrast challenge and the limits of non-operative management.`,
    `Outline the management of malignant large bowel obstruction, sigmoid and caecal volvulus, and acute colonic pseudo-obstruction, including endoscopic, pharmacological and operative options.`,
    `Describe the principles of laparotomy for obstruction: exposure, finding the transition point, decompression, assessment of viability, resection, anastomosis or stoma, and second-look surgery.`,
    `Adapt the assessment and management of intestinal obstruction to children, the elderly, pregnant women and resource-limited hospitals.`,
  ],

  sections: [
    {
      title: `Definitions and Classification`,
      content: `Intestinal obstruction is any interference with the normal aboral passage of intestinal contents. It is conventionally divided into **mechanical obstruction**, in which there is a physical blockage of the lumen, and **functional obstruction**, in which the bowel is patent but fails to propel its contents because of disordered motility. Functional obstruction of the whole gut after surgery or in systemic illness is called **paralytic ileus**; functional obstruction confined to the colon, usually in a medically ill patient, is called **acute colonic pseudo-obstruction** (Ogilvie syndrome).

The distinction matters because mechanical obstruction may need an operation, whereas operating on ileus or pseudo-obstruction usually adds harm without benefit. The classification below is used throughout this lecture.`,
      subsections: [
        {
          title: `Ways of classifying obstruction`,
          content: `| Axis | Categories | Why it matters |
| --- | --- | --- |
| Mechanism | Mechanical or functional | Mechanical may need surgery; functional rarely does |
| Level | High small bowel, low small bowel, large bowel | Determines symptoms, fluid losses and the cause |
| Completeness | Complete or partial (incomplete) | Complete obstruction resolves less often without surgery |
| Blood supply | Simple, strangulated | Strangulation is a surgical emergency |
| Configuration | Open loop or closed loop | A closed loop strangulates and perforates early |
| Time course | Acute, subacute, chronic, acute on chronic | Guides urgency and likely cause |
| Site of cause | Luminal, mural, extramural | Structures the differential diagnosis |`,
        },
        {
          title: `Simple, closed-loop and strangulated`,
          content: `- **Simple obstruction**: the lumen is blocked at one point but the blood supply is intact. The bowel proximal to the block distends and can decompress upwards into the stomach, from where it is vomited or aspirated.
- **Closed-loop obstruction**: a segment is blocked at both ends, so it cannot decompress in either direction. Classic examples are volvulus, a loop trapped in a hernia or through an adhesive band, and large bowel obstruction with a competent ileocaecal valve, in which the colon between the valve and the tumour forms a closed loop and the caecum is at risk of perforation.
- **Strangulated obstruction**: the blood supply of the obstructed segment is compromised. Venous return fails first, producing congestion, oedema and haemorrhagic infarction; arterial inflow then fails, and the bowel becomes gangrenous and perforates. Strangulation is most often caused by external hernias, adhesive bands, volvulus and intussusception.
- **Richter hernia** is a special case in which only part of the antimesenteric wall is trapped. The lumen may remain partly patent, so obstruction may be absent or incomplete while the trapped knuckle becomes gangrenous.`,
        },
        {
          title: `Luminal, mural and extramural causes`,
          content: `| Site | Small bowel examples | Large bowel examples |
| --- | --- | --- |
| Luminal (in the lumen) | Gallstone, food or hair bezoar, Ascaris bolus, meconium, foreign body | Faecal impaction, foreign body |
| Mural (in the wall) | Crohn stricture, tuberculous stricture, tumour, intussusception, radiation stricture, atresia | Carcinoma, diverticular stricture, ischaemic stricture, Hirschsprung disease, anastomotic stricture |
| Extramural (outside the wall) | Adhesions and bands, external and internal hernias, volvulus, peritoneal metastases, abscess | Sigmoid and caecal volvulus, extrinsic pelvic tumour, endometriosis |`,
        },
      ],
    },
    {
      title: `Epidemiology and Causes`,
      content: `Intestinal obstruction accounts for a large share of emergency general surgical admissions in every health system. Small bowel obstruction (SBO) is several times commoner than large bowel obstruction (LBO). The ranking of causes depends on the population: its surgical history, the frequency of elective hernia repair, the age structure, and the regional prevalence of conditions such as sigmoid volvulus, tuberculosis and intestinal parasites.`,
      subsections: [
        {
          title: `High-income settings`,
          content: `- **Adhesions** are the commonest cause of SBO in high-income countries, usually quoted as responsible for about 60–75% of cases. Adhesions follow most open abdominal and pelvic operations; adhesion-related readmission is a lifelong risk, highest after colorectal, gynaecological and paediatric surgery and lower after laparoscopic surgery.
- **Hernias** (inguinal, femoral, umbilical, incisional and parastomal) are the next commonest cause of SBO.
- **Malignancy**, either primary small bowel tumours or, much more often, peritoneal metastases from colorectal, ovarian or gastric cancer, accounts for a substantial minority.
- **Colorectal cancer** causes most LBO in these settings, followed by volvulus and diverticular stricture.
- Rarer causes include Crohn disease, gallstone ileus, bezoars, internal hernias after gastric bypass, radiation enteritis and adult intussusception, which usually has a tumour as its lead point.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `- Older Nigerian and other African series consistently reported **obstructed and strangulated external hernias** as the leading cause of intestinal obstruction in adults, reflecting the large reservoir of unrepaired inguinal hernias in men and the late presentation of many patients.
- More recent series from Nigerian teaching hospitals report that **adhesions** now rival or exceed hernias as the leading cause in many centres, in step with increasing rates of laparotomy and caesarean section. The exact proportions vary between hospitals and over time, so learn the pattern rather than a single figure.
- **Sigmoid volvulus** is a common cause of LBO in Nigeria and other countries in the volvulus belt, often in adult men, and is associated in the literature with a long, redundant sigmoid colon on a narrow mesentery, high-fibre diets and chronic constipation. In these regions it may rival colorectal cancer as the commonest cause of LBO.
- **Colorectal cancer** in Nigeria frequently presents late and at a younger age than in Western series, and a proportion of patients present for the first time with obstruction.
- **Intussusception** is the commonest cause of intestinal obstruction in infants and young children; in African series it also occurs in older children and adults more often than Western teaching suggests, and many children present late with gangrenous bowel.
- **Ascaris lumbricoides** bolus obstruction occurs in children in endemic areas, and **abdominal tuberculosis** (strictures, adhesions and matted nodes) is an important cause of subacute obstruction in adults, particularly with HIV co-infection.
- Neonatal causes (atresias, malrotation with volvulus, Hirschsprung disease, anorectal malformations) are managed by paediatric surgeons and are discussed briefly under special groups.`,
        },
        {
          title: `Common causes by age`,
          content: `| Age group | Small bowel | Large bowel |
| --- | --- | --- |
| Neonate | Atresia, malrotation with midgut volvulus, meconium ileus | Hirschsprung disease, anorectal malformation, meconium plug |
| Infant and young child | Intussusception, obstructed inguinal hernia | Hirschsprung disease (late presentation) |
| Older child | Adhesions, Ascaris bolus, intussusception, Meckel band | Rare |
| Young and middle-aged adult | Hernia, adhesions, tuberculosis, Crohn disease | Sigmoid volvulus (in endemic regions), colorectal cancer |
| Elderly | Adhesions, hernia (including femoral), malignancy, gallstone ileus | Colorectal cancer, sigmoid volvulus, diverticular stricture, pseudo-obstruction |`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `An understanding of the normal anatomy and physiology of the gut explains the symptoms, the fluid losses and the radiological appearances of obstruction, and it guides the operation.`,
      subsections: [
        {
          title: `Small bowel`,
          content: `- The small intestine is about 6–7 m long in adults, running from the duodenojejunal flexure (ligament of Treitz) to the ileocaecal valve. The jejunum occupies the upper left abdomen; the ileum lies in the lower abdomen and pelvis.
- The **jejunum** has a wider lumen, a thicker wall, prominent circular folds (valvulae conniventes or plicae circulares) and long vasa recta with few arterial arcades. The **ileum** is narrower, has fewer folds, more fat in its mesentery and multiple arcades with short vasa recta.
- The valvulae conniventes cross the whole width of the lumen, which is why distended jejunum shows a "stack of coins" or ladder pattern on a plain radiograph. The featureless distal ileum may look tubular.
- The mesentery of the small bowel has a root only about 15 cm long, running obliquely from the left of the second lumbar vertebra to the right sacroiliac joint. The superior mesenteric vessels run in it; a twist of the whole mesentery (midgut volvulus) therefore threatens the entire small bowel and the right colon.`,
        },
        {
          title: `Large bowel and the ileocaecal valve`,
          content: `- The colon is about 1.5 m long. The caecum has the largest diameter and the thinnest wall, so by the law of Laplace (wall tension is proportional to pressure multiplied by radius) it is the site of highest wall tension and the commonest site of perforation in distal colonic obstruction.
- The ascending and descending colon are retroperitoneal and fixed. The transverse and sigmoid colon have mesenteries and can twist. The caecum is mobile in a minority of people, which allows caecal volvulus or caecal bascule.
- The colonic wall has taeniae coli and haustra, whose folds do not cross the whole lumen; this distinguishes colon from small bowel on plain films.
- The **ileocaecal valve** is competent in a proportion of people. When it is competent, a distal colonic obstruction creates a closed loop between the valve and the tumour, so the colon distends rapidly and the caecum may perforate before small bowel distension and vomiting appear. When it is incompetent, gas and fluid reflux into the ileum, the colon partly decompresses, and the picture resembles low SBO.
- The marginal artery and the watershed areas at the splenic flexure (Griffiths point) and the rectosigmoid (Sudeck point) are relevant when ischaemia complicates obstruction or resection.`,
        },
        {
          title: `Normal fluid handling by the gut`,
          content: `- The gut handles about 8–9 L of fluid each day in an adult: roughly 2 L of oral intake and 6–7 L of salivary, gastric, biliary, pancreatic and small intestinal secretion.
- Almost all of this is reabsorbed, most in the small bowel and about 1–1.5 L in the colon, leaving only about 100–200 mL in the stool.
- Obstruction stops reabsorption distal to the block and increases secretion proximal to it. Several litres of isotonic fluid can therefore be sequestered in the bowel lumen and wall (the "third space") or lost by vomiting, even when the patient has had little measurable output.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `The events that follow mechanical obstruction occur in a predictable cascade. Understanding them explains why patients become shocked, why delay is dangerous, and why some obstructions resolve while others do not.`,
      subsections: [
        {
          title: `Distension and its sources`,
          content: `- Proximal to the obstruction, the bowel distends with **gas** and **fluid**. Most of the gas is swallowed air (largely nitrogen, which is poorly absorbed); a smaller part comes from bacterial fermentation and diffusion from blood.
- Fluid accumulates from continued secretion and failed reabsorption. As intraluminal pressure rises, secretion increases further and absorption falls, a vicious circle.
- Peristalsis initially increases in an attempt to overcome the block, producing colicky pain and loud, high-pitched, "tinkling" bowel sounds. With time, the distended bowel tires and peristalsis diminishes, so a quiet abdomen in late obstruction does not mean improvement.
- Distal to the obstruction, the bowel continues to empty for some hours, which is why the patient may pass stool or flatus early in the illness even with complete obstruction.`,
        },
        {
          title: `Fluid and electrolyte disturbance`,
          content: `- Losses come from vomiting, sequestration in the lumen, oedema of the bowel wall and, later, exudation into the peritoneal cavity.
- The result is **hypovolaemia**, haemoconcentration, prerenal acute kidney injury and, in severe cases, shock.
- Electrolyte changes depend on the level. **High obstruction** (proximal jejunum, or gastric outlet obstruction) causes loss of gastric acid, producing hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria. **Low small bowel and large bowel obstruction** cause more isotonic losses; the patient may be dehydrated with relatively normal electrolytes, or acidotic if there is ischaemia or renal impairment.
- Hypokalaemia is common and worsens ileus, so it must be corrected.`,
        },
        {
          title: `Ischaemia, translocation and perforation`,
          content: `- As intraluminal pressure rises, venous and lymphatic outflow from the bowel wall is impaired. The wall becomes oedematous, mucosal perfusion falls, and the mucosal barrier fails.
- Bacteria overgrow in the stagnant lumen, and bacteria and endotoxin translocate to mesenteric lymph nodes, portal blood and the peritoneal cavity. This contributes to the systemic inflammatory response and to sepsis, even before perforation.
- In **strangulation**, the mechanism (hernial neck, band or twist) directly occludes the mesenteric veins and then the arteries. Infarction of the mucosa occurs within hours; full-thickness gangrene and perforation follow. Blood and toxic fluid in the strangulated loop pass into the peritoneal cavity, producing peritonitis and septic shock.
- In a **closed loop**, pressure rises rapidly because the segment cannot decompress, so ischaemia and perforation occur earlier than in simple obstruction.
- Pressure perforation can also occur away from the strangulated segment, for example caecal perforation in LBO with a competent ileocaecal valve, and perforation of the bowel at the constricting ring of a hernia neck.`,
        },
        {
          title: `Why the timing of surgery matters`,
          content: `Mortality in intestinal obstruction rises with delay because the processes above are progressive. Simple obstruction treated early carries a low mortality. Once strangulation, gangrene or perforation occurs, the patient needs resection, often in the presence of peritoneal contamination and sepsis, with much higher mortality, more stomas and more complications. No clinical sign or test reliably detects ischaemia early, so the guiding principle is to **operate when strangulation is suspected rather than wait until it is certain**, and never to let non-operative management drift beyond defined limits.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The four cardinal features of mechanical obstruction are **colicky abdominal pain, vomiting, abdominal distension and absolute constipation** (no stool and no flatus). Their relative prominence and timing depend on the level of the obstruction, and that pattern is the first clue to the site.`,
      subsections: [
        {
          title: `Symptoms by level`,
          content: `| Feature | High small bowel | Low small bowel | Large bowel |
| --- | --- | --- | --- |
| Pain | Colicky, central, frequent | Colicky, central or periumbilical | Lower abdominal, less intense colic, longer intervals |
| Vomiting | Early, profuse, bile-stained | Later, may become faeculent | Late or absent, faeculent if ileocaecal valve incompetent |
| Distension | Minimal | Moderate, central | Marked, often in the flanks first |
| Constipation | Late (distal bowel empties first) | Intermediate | Early and absolute |
| Dehydration | Rapid | Moderate | Slower |
| Typical history | Hours | Hours to a day or two | Days, often preceded by change in bowel habit |`,
        },
        {
          title: `History: what to ask`,
          content: `- **Pain**: onset, site, character and whether colicky or constant. A change from colicky to constant, severe pain suggests strangulation or peritonitis.
- **Vomiting**: onset, frequency, content (food, bile, faeculent material) and volume.
- **Bowels**: time since last stool and flatus; preceding change in bowel habit, rectal bleeding, tenesmus or weight loss (colorectal cancer); previous similar episodes (volvulus, adhesions, tuberculosis).
- **Previous surgery**: any laparotomy, caesarean section, appendicectomy or hernia repair. A patient with no previous surgery and no hernia has a much higher chance of another cause, including malignancy and internal hernia.
- **Hernia**: a known lump that has become painful, tense or irreducible.
- **Past medical history**: malignancy, tuberculosis or HIV, Crohn disease, gallstones, previous radiotherapy, chronic constipation, psychiatric illness or neurological disease (pseudo-obstruction and volvulus).
- **Drugs**: opioids, anticholinergics, tricyclic antidepressants, calcium channel blockers and anticoagulants (intramural haematoma).
- **In women**: menstrual and obstetric history, pregnancy, previous caesarean section and endometriosis.
- In children: worm passage, red currant jelly stool, previous episodes and feeding history.`,
        },
        {
          title: `Examination`,
          content: `- **General**: degree of dehydration (dry mucosa, reduced skin turgor, low urine output), temperature, pulse, blood pressure, respiratory rate, oxygen saturation, conscious level, pallor, jaundice, cachexia and lymphadenopathy.
- **Inspection**: distension (central in SBO, flank and generalised in LBO), visible peristalsis in thin patients, scars of previous surgery, and asymmetrical distension (the "bent inner tube" of sigmoid volvulus rising from the pelvis to the right upper quadrant).
- **Hernial orifices**: examine inguinal, femoral, umbilical, paraumbilical, epigastric, incisional and parastomal sites in every patient. A small femoral hernia in an obese elderly woman is easily missed, and so is a Richter hernia.
- **Palpation**: tenderness, guarding, rigidity and rebound; a mass (tumour, intussusception, inflammatory mass, distended loop).
- **Percussion**: tympanitic in gas-filled distension; shifting dullness if ascites or fluid-filled loops.
- **Auscultation**: hyperactive, high-pitched or tinkling bowel sounds in early mechanical obstruction; a silent abdomen in late obstruction, ileus or peritonitis. Auscultation is unreliable and should never by itself decide the diagnosis.
- **Digital rectal examination**: empty rectum, faecal impaction, rectal tumour, blood, or a pelvic mass; in intussusception, the apex may be palpable or red currant jelly found on the glove.
- **Chest and cardiovascular**: aspiration, atrial fibrillation (mesenteric ischaemia), heart failure and fitness for anaesthesia.`,
        },
        {
          title: `Features suggesting strangulation`,
          content: `No single feature reliably confirms or excludes strangulation. Clinical diagnosis misses a proportion of strangulated bowel, which is why CT, when available, and a low threshold for surgery are important. The following should make you suspect it:

- Pain that becomes **continuous and severe**, or pain out of proportion to the abdominal findings
- **Fever**, persistent **tachycardia** or **hypotension** despite fluid resuscitation
- **Localised tenderness, guarding or rebound**, or generalised peritonitis
- A tense, tender, **irreducible hernia** with overlying erythema
- **Leucocytosis**, rising lactate, metabolic acidosis or raised creatine kinase, while remembering that these are late and non-specific
- Blood in the rectum or in nasogastric aspirate
- Failure to improve, or deterioration, during non-operative management

Classic teaching (from the work of Sarr and colleagues) lists five signs: continuous pain, fever, tachycardia, peritoneal signs and leucocytosis. The more that are present, the more likely strangulation is, but in that work experienced surgeons still failed to recognise a substantial proportion of strangulated bowel before operation, and the absence of these signs does not exclude it.`,
        },
        {
          title: `Differential diagnosis`,
          content: `Several conditions mimic intestinal obstruction, and some of them make an operation harmful. Consider them in every patient, particularly when the history is short or the signs are atypical.

| Condition | Clues | Key test |
| --- | --- | --- |
| Gastroenteritis | Diarrhoea, contacts, no distension, no scar | Clinical course; plain film usually unhelpful |
| Acute pancreatitis | Epigastric pain to the back, alcohol or gallstones, sentinel loop | Serum lipase or amylase above three times normal; CT |
| Acute mesenteric ischaemia | Atrial fibrillation, pain out of proportion to signs, acidosis | CT angiography |
| Perforated viscus or peritonitis | Rigidity, generalised tenderness, free gas | Erect chest film; CT |
| Paralytic ileus | Recent surgery, sepsis, electrolyte disorder, silent abdomen | Gas throughout small and large bowel, no transition point |
| Colonic pseudo-obstruction | Hospitalised ill patient, massive colonic distension | Contrast enema or CT shows no mechanical block |
| Metabolic causes | Diabetic ketoacidosis, uraemia, hypercalcaemia, porphyria | Glucose, ketones, renal function, calcium |
| Extra-abdominal causes | Inferior myocardial infarction, basal pneumonia, ureteric colic | ECG, chest film, urinalysis |
| Gynaecological and obstetric | Ectopic pregnancy, ovarian torsion, pelvic sepsis | Pregnancy test, pelvic ultrasound |
| Severe constipation or faecal impaction | Elderly, immobile, opioids, rectum loaded with stool | Rectal examination |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations answer four questions: is there obstruction, where is it, what is causing it, and is the bowel compromised? They also assess the physiological damage and fitness for surgery. In a shocked patient with peritonitis or an obviously strangulated hernia, investigations must not delay resuscitation and surgery.`,
      subsections: [
        {
          title: `Blood tests`,
          content: `- **Full blood count**: leucocytosis suggests strangulation or sepsis; haemoconcentration reflects dehydration; anaemia suggests malignancy or chronic disease.
- **Urea, creatinine and electrolytes**: prerenal acute kidney injury, hypokalaemia, hyponatraemia and, in high obstruction, hypochloraemia. Repeat during resuscitation.
- **Arterial or venous blood gas with lactate**: metabolic acidosis and raised lactate suggest ischaemia or hypoperfusion. Lactate is sensitive in advanced ischaemia but may be normal when ischaemia is early or localised, so a normal lactate does not exclude strangulation.
- **C-reactive protein**: a raised value supports inflammation or ischaemia and may help with trends.
- **Amylase or lipase**: may be modestly raised in obstruction or ischaemia; markedly raised values suggest pancreatitis as an alternative diagnosis.
- **Group and save or crossmatch**, coagulation screen, glucose, and liver function tests. HIV screening with consent is appropriate where tuberculosis is suspected.`,
        },
        {
          title: `Plain abdominal radiograph`,
          content: `A supine abdominal film is cheap, widely available and still useful in Nigerian practice. An erect chest radiograph is taken to look for free gas under the diaphragm and to assess the lungs.

| Finding | Small bowel | Large bowel |
| --- | --- | --- |
| Position of loops | Central | Peripheral, framing the abdomen |
| Mucosal pattern | Valvulae conniventes cross the whole width | Haustra cross only part of the width |
| Number of loops | Many | Few |
| Upper limit of normal diameter | About 3 cm | About 6 cm (caecum about 9 cm) |
| Contents | Gas and fluid; may be mostly fluid with few gas shadows | Gas, faeces |

- The **3–6–9 rule** is a useful approximation: small bowel above 3 cm, colon above 6 cm and caecum above 9 cm are abnormal. A caecum distended beyond about 10–12 cm is at risk of perforation, particularly if distension is acute.
- Multiple air-fluid levels on an erect or decubitus film support obstruction but also occur in ileus and gastroenteritis.
- A fluid-filled obstructed small bowel may show very little gas, giving a deceptively "gasless" abdomen; a "string of beads" sign (small gas bubbles trapped between folds) suggests fluid-filled loops.
- **Sigmoid volvulus** produces a hugely distended, inverted U-shaped loop without haustra arising from the pelvis and pointing towards the right upper quadrant (the "coffee bean" or "bent inner tube" sign). **Caecal volvulus** produces a distended caecum displaced towards the left upper quadrant, often with small bowel dilatation.
- **Gallstone ileus** may show the classic triad (Rigler triad) of pneumobilia, SBO and an ectopic, sometimes calcified, gallstone.
- Absence of gas in the rectum supports complete obstruction. The plain film is normal or non-diagnostic in a significant minority of patients with SBO.`,
        },
        {
          title: `Computed tomography`,
          content: `Contrast-enhanced CT of the abdomen and pelvis with intravenous contrast is the investigation of choice for suspected obstruction when it is available. It has high sensitivity for obstruction and the transition point, identifies the cause in most patients, and is the best available test for detecting ischaemia and closed-loop obstruction. Oral contrast is not essential, because fluid in dilated loops acts as a natural negative contrast, and oral contrast delays the scan and may provoke vomiting.

CT findings to report and interpret:
- **Transition point**: the change from dilated proximal to collapsed distal bowel; the "small bowel faeces sign" (faeces-like material in dilated small bowel) often lies just proximal to it.
- **Cause**: hernia, mass, intussusception (target sign), gallstone, bezoar, inflammatory stricture, peritoneal deposits, or no visible cause (presumed adhesive band).
- **Closed loop**: a C-shaped or U-shaped fluid-filled loop with two adjacent transition points, radial mesenteric vessels converging on a point, beak signs, and the whirl sign of twisted mesentery.
- **Ischaemia**: reduced or absent bowel wall enhancement (the most specific sign), bowel wall thickening, increased wall density on unenhanced images, mesenteric oedema or haziness, mesenteric fluid, ascites, pneumatosis intestinalis, and portal or mesenteric venous gas (a late sign).
- **Complications**: free intraperitoneal gas, abscess, perforation, and associated pathology such as liver metastases.

When CT is unavailable, clinical judgement and plain films remain the basis of decision making, and the threshold for laparotomy should be correspondingly lower.`,
        },
        {
          title: `Water-soluble contrast, ultrasound and endoscopy`,
          content: `- **Water-soluble contrast follow-through** (diatrizoate, commonly Gastrografin) has diagnostic and possibly therapeutic value in adhesive SBO; its use is described in the section on adhesive obstruction. Barium must not be given by mouth in suspected obstruction, because it can inspissate proximal to the block and makes subsequent surgery messy if there is a perforation.
- **Water-soluble contrast enema** distinguishes mechanical LBO from pseudo-obstruction and can show the level and shape of a colonic stricture (the "apple core" of carcinoma, the "bird's beak" of volvulus). It is useful when CT is unavailable or equivocal.
- **Ultrasound** is the first-line test for intussusception in children (target or doughnut sign) and is useful in pregnancy and where CT is not available. In adults, experienced operators can identify dilated fluid-filled loops, to-and-fro peristalsis, absent peristalsis, free fluid and wall thickening; it is less reliable for the cause and transition point.
- **Flexible sigmoidoscopy and colonoscopy** confirm sigmoid volvulus, achieve detorsion, decompress pseudo-obstruction, obtain biopsies of a tumour and allow stent placement in selected malignant obstruction.
- **MRI** is used in pregnancy when ultrasound is inconclusive and in selected Crohn disease cases.`,
        },
      ],
    },
    {
      title: `Initial Resuscitation and General Management`,
      content: `Every patient with suspected obstruction receives the same initial management, often summarised as "drip and suck", while the diagnosis is refined and the decision about surgery is made. Resuscitation and assessment run in parallel; the presence of peritonitis or strangulation shortens the time available but does not remove the need to resuscitate.`,
      subsections: [
        {
          title: `The first hour`,
          content: `1. Assess airway, breathing and circulation; give oxygen if saturation is low. Vomiting patients with reduced consciousness are at risk of aspiration.
2. Insert two wide-bore intravenous cannulae and take blood for the tests listed above, including a blood gas with lactate.
3. Begin fluid resuscitation with a balanced crystalloid such as Hartmann solution or Ringer lactate, or 0.9% sodium chloride where balanced solutions are unavailable. In shock, give boluses of 500 mL (or 250 mL in the elderly and those with heart disease) and reassess after each.
4. Pass a **nasogastric tube** (14–18 Fr in adults) and aspirate the stomach, then leave it on free drainage with regular aspiration. This relieves vomiting and distension, reduces aspiration risk and allows measurement of losses. Confirm position before use.
5. Insert a **urinary catheter** and aim for urine output of at least 0.5 mL/kg/hour.
6. Give analgesia. Intravenous opioids titrated to effect do not mask important signs and should not be withheld.
7. Keep the patient nil by mouth and start a fluid balance chart.
8. Inform the senior surgeon and anaesthetist early if strangulation, peritonitis or closed-loop obstruction is suspected.`,
        },
        {
          title: `Fluids and electrolytes`,
          content: `- Estimate the deficit from the history, clinical signs and laboratory values, then replace it over the first 12–24 hours, faster if the patient is shocked, alongside maintenance fluid and replacement of ongoing nasogastric losses millilitre for millilitre.
- Nasogastric losses are rich in sodium, chloride and potassium; replace them with balanced crystalloid or 0.9% sodium chloride with added potassium.
- Correct **hypokalaemia** with potassium chloride added to the infusion. Peripheral infusion rates should generally not exceed 10 mmol per hour without cardiac monitoring, and potassium should not be given until urine output is established.
- Monitor urea, creatinine and electrolytes at least daily, more often in the sick patient, and correct magnesium and phosphate where measured.
- In the elderly, those with heart or kidney disease, and in septic shock, use small boluses and frequent reassessment, and involve critical care early. A central venous catheter and arterial line help in the sickest patients.`,
        },
        {
          title: `Antibiotics, VTE prophylaxis and nutrition`,
          content: `- **Antibiotics** are not needed for simple obstruction managed non-operatively. They are given when strangulation, perforation or sepsis is suspected and as prophylaxis at the start of surgery. A common regimen in Nigerian practice is ceftriaxone 1–2 g intravenously daily with metronidazole 500 mg intravenously every 8 hours; follow your hospital's protocol and local resistance patterns. Contamination with gangrenous bowel usually needs a short treatment course rather than single-dose prophylaxis.
- **Venous thromboembolism prophylaxis**: low molecular weight heparin (for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function and weight) plus mechanical measures, unless contraindicated or surgery is imminent.
- **Nutrition**: if obstruction is not resolving within a few days, or the patient is malnourished, plan nutritional support. Parenteral nutrition is reserved for patients who cannot be fed enterally for a prolonged period, such as those with malignant obstruction or prolonged postoperative ileus.
- **Medicines review**: stop drugs that impair motility where possible, and review anticoagulants before surgery.`,
        },
        {
          title: `Deciding on surgery`,
          content: `The first decision is whether the patient needs an operation now, an operation soon, or a trial of non-operative management.

| Category | Typical situations | Action |
| --- | --- | --- |
| Immediate surgery after rapid resuscitation | Peritonitis, perforation, CT signs of ischaemia, closed loop, strangulated hernia, septic shock from the bowel | Operate as soon as the patient is resuscitated, within hours |
| Early surgery (same day or next list) | Obstructed but viable hernia, complete obstruction in a "virgin abdomen" without hernia, LBO from cancer, failed endoscopic detorsion of volvulus | Resuscitate, optimise, operate on the next available list |
| Trial of non-operative management | Adhesive SBO without signs of strangulation, partial obstruction, early postoperative obstruction, known peritoneal malignancy, Crohn flare, pseudo-obstruction | Drip and suck, contrast challenge where appropriate, regular senior review, clear time limit |

The **virgin abdomen** (no previous surgery and no hernia) deserves mention: adhesions are unlikely, so a cause that needs surgery, such as tumour, internal hernia or band, is common. Most surgeons image such patients with CT and operate rather than observe; some recent data show that adhesive bands can occur without previous surgery, so CT findings guide the decision where available.`,
        },
      ],
    },
    {
      title: `Adhesive Small Bowel Obstruction`,
      content: `Adhesive small bowel obstruction (ASBO) is the commonest form of SBO in most settings. Adhesions are fibrous bands that form between peritoneal surfaces after injury, most often from surgery, but also from infection (appendicitis, pelvic inflammatory disease, tuberculosis), radiotherapy or endometriosis. Most patients with ASBO settle without surgery, but a minority have a closed loop or strangulation and need prompt laparotomy. The international Bologna guidelines, produced by the World Society of Emergency Surgery (WSES), set out an evidence-based approach.`,
      subsections: [
        {
          title: `How adhesions form`,
          content: `- Peritoneal injury (cutting, abrasion, drying, ischaemia, heat, foreign material, infection) damages the mesothelium and triggers an inflammatory exudate rich in fibrinogen, which is converted to fibrin on the injured surfaces.
- Normally, fibrinolysis by tissue plasminogen activator released from healthy mesothelium dissolves this fibrin within a few days, and the surface re-mesothelialises without scarring.
- When the injured tissue is ischaemic or inflamed, plasminogen activator inhibitors predominate and fibrinolytic activity falls. The fibrin matrix persists, fibroblasts and new vessels invade it, and it matures over weeks into vascularised fibrous adhesions.
- This explains the practical measures that reduce adhesions: gentle handling, avoiding peritoneal drying and ischaemic tissue (for example excessive suture ligation or mass ligatures), minimising foreign material and contamination, and choosing laparoscopy where appropriate.
- Adhesions are not only a cause of obstruction: they also cause chronic pain, female infertility and difficult, slower re-operations with a higher risk of enterotomy.`,
        },
        {
          title: `Who can have non-operative management`,
          content: `- Patients with ASBO and **no** signs of peritonitis, strangulation, closed loop or ischaemia (clinically and, where available, on CT) can safely undergo an initial trial of non-operative management.
- Non-operative management consists of nil by mouth, nasogastric decompression, intravenous fluids and electrolyte correction, analgesia and frequent clinical review by the same team, ideally every few hours in the first day.
- A large proportion of patients settle, many within 24–48 hours. Partial obstruction is more likely to resolve than complete obstruction.
- Patients with repeated episodes, many previous operations or a "hostile abdomen" are often managed non-operatively for longer, because surgery carries a high risk of enterotomy and the obstruction may recur anyway. The decision must still respond to signs of strangulation.`,
        },
        {
          title: `The water-soluble contrast challenge`,
          content: `Water-soluble contrast (diatrizoate meglumine and sodium, commonly Gastrografin) given by the nasogastric tube has a diagnostic role and probably a therapeutic one. It is hyperosmolar, so it draws fluid into the lumen, reduces wall oedema and may stimulate peristalsis.

1. Decompress the stomach through the nasogastric tube first.
2. Give 50–150 mL of water-soluble contrast through the tube (100 mL is commonly used), then clamp the tube for a period, often around 2 hours, if the patient tolerates it.
3. Obtain a plain abdominal radiograph, usually at 24 hours (some protocols take an earlier film at 4–8 hours).
4. If contrast has reached the colon by 24 hours, the obstruction is very likely to resolve without surgery; the patient can usually start oral intake.
5. If contrast has not reached the colon by 24 hours, non-operative management is likely to fail and surgery should be considered.

Meta-analyses, including that of Branco and colleagues, found that the appearance of contrast in the colon within 24 hours predicts resolution with high sensitivity and specificity, and that water-soluble contrast reduces the need for surgery and shortens hospital stay. Use it with care where aspiration risk is high: aspiration of hyperosmolar contrast causes severe pneumonitis. It is not given to patients who need immediate surgery.`,
        },
        {
          title: `When to stop waiting`,
          content: `- Operate at once if signs of strangulation, peritonitis or ischaemia develop at any stage.
- The Bologna guidelines recommend that non-operative management should generally not continue beyond **72 hours** without resolution; after this, surgery is indicated in most patients, because delay increases morbidity and mortality without increasing the chance of resolution.
- High nasogastric output (often quoted as more than 500 mL per day by the third day) and failure of contrast to reach the colon predict failure.
- Do not let non-operative management continue by default over a weekend or across team handovers. Write a clear plan with a decision point.`,
        },
        {
          title: `Operation for ASBO`,
          content: `- **Open laparotomy** remains the standard in most Nigerian centres. Enter the abdomen away from the old scar if possible, or at its end where adhesions may be fewer, and take great care to avoid enterotomy.
- Find the collapsed bowel and follow it proximally to the transition point; divide the obstructing band, release the kink and assess viability.
- **Laparoscopic adhesiolysis** is increasingly used in selected patients (few previous operations, moderate distension, haemodynamic stability, expected single band) in centres with expertise. It is associated with shorter stay and fewer wound complications, but risks missed enterotomy and frequently requires conversion. In the LASSO randomised trial, in which patients were selected because CT suggested a single adhesive band, laparoscopic adhesiolysis shortened hospital stay compared with open surgery; this result should not be extrapolated to patients with matted adhesions. Many patients with dense adhesions are better served by an open approach.
- Limit adhesiolysis to what is needed to relieve the obstruction; extensive division of every adhesion increases enterotomy risk and operating time without clear benefit.
- Inadvertent enterotomies must be identified and repaired; a missed enterotomy is a major cause of postoperative peritonitis and death.`,
        },
        {
          title: `Recurrence and prevention`,
          content: `- After an episode of ASBO, recurrence is common whether the episode was managed with or without surgery. Recurrence is somewhat less common after operative than non-operative management, but surgery itself creates new adhesions.
- Adhesion formation is reduced by minimally invasive surgery, gentle tissue handling, avoidance of glove powder, minimal use of dry packs, haemostasis, avoiding unnecessary foreign material and avoiding peritoneal drying and ischaemia.
- Adhesion barriers (for example hyaluronate–carboxymethylcellulose film) reduce adhesion formation in trials but have not been shown convincingly to reduce SBO, are costly and are rarely available in Nigeria.
- Counsel patients after any laparotomy about symptoms of obstruction and the need to seek care early.`,
        },
      ],
    },
    {
      title: `Other Causes of Small Bowel Obstruction`,
      content: `After adhesions, the main causes of SBO are hernias and malignancy. Several less common causes have specific features and specific treatments.`,
      subsections: [
        {
          title: `Obstructed and strangulated hernias`,
          content: `- An obstructed hernia is irreducible with features of intestinal obstruction; a strangulated hernia additionally has compromised blood supply. Both need urgent surgery after resuscitation.
- Inguinal hernias are commonest in men; femoral hernias are more likely to strangulate because of their narrow, rigid neck and are especially common in elderly women. Umbilical, paraumbilical and incisional hernias are common in obese and multiparous women.
- Do not attempt forceful reduction ("taxis") of a tender, tense hernia with signs of strangulation: it can reduce gangrenous bowel into the abdomen (reduction en masse or reduction of dead bowel), leading to peritonitis.
- At operation, open the sac and inspect the contents before reduction. If the bowel slips back into the abdomen before inspection, it must be retrieved and examined, which may need a separate laparotomy or laparoscopy.
- Non-viable bowel is resected and anastomosed. In a contaminated field, a tension-free tissue repair is traditionally used; recent evidence and the WSES guidelines support mesh repair in clean and clean-contaminated cases, and many surgeons avoid mesh where there is gangrene or gross contamination.`,
        },
        {
          title: `Malignant small bowel obstruction`,
          content: `- **Primary small bowel tumours** (adenocarcinoma, neuroendocrine tumour, lymphoma, gastrointestinal stromal tumour) are uncommon; they may also act as the lead point of adult intussusception.
- **Peritoneal metastases** from gastric, colorectal, ovarian and pancreatic cancer are a common cause of SBO in patients with advanced disease. Obstruction is often at multiple levels, and the prognosis is poor.
- Management of malignant bowel obstruction in advanced cancer is individualised and often palliative: options include surgical bypass or stoma in selected patients, venting gastrostomy, and medical management with antiemetics, corticosteroids, antisecretory drugs (such as octreotide or hyoscine butylbromide) and opioid analgesia. Involve the palliative care team and the patient's family in decision making.`,
        },
        {
          title: `Gallstone ileus and bezoars`,
          content: `- **Gallstone ileus** occurs when a large gallstone erodes through a cholecystoenteric fistula, usually into the duodenum, and impacts in the narrowest part of the small bowel, typically the terminal ileum. It mainly affects elderly women, often with intermittent "tumbling" obstruction. The standard operation is **enterolithotomy**: a longitudinal enterotomy proximal to the stone, removal of the stone, transverse closure, and a search for further stones. Cholecystectomy and fistula repair at the same sitting add risk in a frail patient and are usually deferred or omitted.
- **Bezoars** are masses of undigested material: phytobezoars (vegetable fibre, persimmons) after gastric surgery, trichobezoars (hair) in young women with trichophagia. A bezoar in the small bowel can sometimes be milked into the caecum; otherwise an enterotomy is needed, and the stomach must be checked for further material.`,
        },
        {
          title: `Inflammatory and infective strictures`,
          content: `- **Crohn disease**: obstruction may be due to acute inflammation (which responds to medical treatment and bowel rest) or to fibrotic stricture (which may need strictureplasty, resection or endoscopic dilatation). Crohn disease is less common in Nigeria than in Western countries, but it is increasingly recognised.
- **Abdominal tuberculosis**: ileocaecal tuberculosis, strictures and dense adhesions cause subacute and acute obstruction. Clinical features include weight loss, fever, night sweats, ascites and a right iliac fossa mass. At laparotomy, the surgeon should obtain tissue (nodes, peritoneum, bowel) for histology and culture, relieve the obstruction with the least extensive procedure (stricturoplasty, limited resection or bypass), and start antituberculous therapy after diagnosis. Tuberculosis and Crohn disease are easily confused, and the distinction matters before steroids are used.
- **Radiation enteritis** causes late strictures after pelvic radiotherapy (for example for cervical cancer, which is common in Nigeria).`,
        },
        {
          title: `Internal hernias, volvulus and intussusception`,
          content: `- **Internal hernias** occur through paraduodenal fossae, the foramen of Winslow, mesenteric defects, and defects created by surgery (for example after Roux-en-Y reconstruction). They often present with intermittent pain and few signs, and carry a high risk of strangulation.
- **Small bowel volvulus** in adults is usually secondary to adhesions, a Meckel band or malrotation; in children, malrotation with midgut volvulus is a surgical emergency.
- **Adult intussusception** is uncommon in Western countries and almost always has a lead point (tumour, polyp, Meckel diverticulum, lymphoid hyperplasia, or a feeding tube). In the small bowel the lead point may be benign; in the colon it is usually malignant. Adults usually need resection rather than reduction, particularly in the colon. In parts of Africa, idiopathic adult intussusception without a lead point is reported more often than in Western series.
- **Ascaris lumbricoides** bolus obstruction in children is discussed under special groups.`,
        },
        {
          title: `Early postoperative obstruction`,
          content: `- After abdominal surgery, failure of bowel function may be due to prolonged **postoperative ileus** or to early mechanical **postoperative SBO**, usually from fresh, flimsy adhesions, but sometimes from an internal hernia, a port-site hernia, an anastomotic problem, an abscess or a technical error.
- Ileus usually causes a silent, distended abdomen with diffuse dilatation of small and large bowel on imaging; mechanical obstruction causes colicky pain after a period of normal function, with a transition point on CT.
- Most early postoperative SBO from inflammatory adhesions resolves with non-operative management, and reoperation within the first few weeks is technically hazardous because of dense, vascular adhesions ("the frozen abdomen"). Reoperate early, however, if there are signs of strangulation, sepsis, anastomotic leak or a specific mechanical cause such as a port-site hernia.`,
        },
      ],
    },
    {
      title: `Large Bowel Obstruction`,
      content: `Large bowel obstruction usually presents in older patients with a history of several days of distension and absolute constipation, often with a preceding change in bowel habit. The main causes are colorectal cancer, volvulus, diverticular stricture and, in the differential diagnosis, acute colonic pseudo-obstruction. The two immediate priorities are to confirm mechanical obstruction (to avoid operating on pseudo-obstruction) and to identify caecal or closed-loop distension that threatens perforation.`,
      subsections: [
        {
          title: `Malignant large bowel obstruction`,
          content: `Colorectal cancer presents with obstruction in a significant minority of patients, more often in left-sided tumours, because the left colon is narrower and its contents more solid. Obstructing tumours are frequently locally advanced. CT of the chest, abdomen and pelvis stages the disease and should be done before definitive surgery wherever available, because it may change the plan (for example to palliative stoma in widespread metastatic disease).

**Right-sided and transverse colon tumours** (to the proximal transverse colon): the standard operation is a right or extended right hemicolectomy with primary ileocolic anastomosis. An end ileostomy with a mucous fistula or a defunctioning loop ileostomy is used when the patient is unstable, malnourished, immunosuppressed or heavily contaminated.

**Left-sided tumours** (distal transverse colon, splenic flexure, descending and sigmoid colon, rectosigmoid): the main options are:

| Option | Description | Typical use |
| --- | --- | --- |
| Hartmann procedure | Resection, end colostomy, closed rectal stump | Unstable or septic patient, perforation, poor bowel, frail elderly, limited expertise |
| Resection with primary anastomosis | With or without on-table colonic lavage, with or without defunctioning ileostomy | Stable patient, good bowel, experienced surgeon |
| Subtotal colectomy with ileorectal anastomosis | Removes all dilated or damaged colon and synchronous lesions | Caecal ischaemia or perforation, synchronous tumours |
| Defunctioning loop colostomy (transverse or sigmoid) | Decompression alone; staged resection later | Unfit patient, locally advanced or rectal tumour needing neoadjuvant therapy |
| Self-expanding metal stent | Endoscopic decompression | Palliation of incurable disease; bridge to elective surgery in selected patients |

The WSES guidelines on colorectal cancer emergencies accept Hartmann procedure as the preferred option in high-risk patients and support resection with primary anastomosis in selected stable patients. Stenting as a bridge to surgery converts an emergency operation into an elective one and reduces stoma rates, but concerns about perforation and oncological outcome mean it is used selectively; the ESGE guideline recommends it as a treatment option for potentially curable left-sided obstruction after discussion in a multidisciplinary team and in palliation of incurable disease. Stents are not widely available in Nigeria and their cost is a real barrier.

**Rectal cancer** causing obstruction is usually treated with a defunctioning loop colostomy, followed by staging and neoadjuvant therapy, rather than emergency resection.`,
        },
        {
          title: `Sigmoid volvulus`,
          content: `Sigmoid volvulus is a twist of the sigmoid colon around its mesenteric axis, producing a closed loop and, if the twist is tight or prolonged, strangulation. Predisposing factors include a long, redundant sigmoid colon with a narrow mesenteric base, chronic constipation, high-fibre diets, Chagas disease in South America, neurological and psychiatric illness, institutionalisation and old age. In Africa it often affects relatively young and middle-aged men, while in Western countries it typically affects frail elderly patients in care homes.

**Presentation**: sudden or gradually increasing massive abdominal distension, colicky pain and absolute constipation; vomiting is late. Many patients report previous similar episodes that resolved spontaneously. The plain radiograph usually shows the "coffee bean" sign; CT shows the whirl sign and beaking, and assesses viability.

**Management**:
1. Resuscitate.
2. If there are no signs of peritonitis or gangrene, perform **endoscopic detorsion** with a flexible sigmoidoscope (or a rigid sigmoidoscope and soft flatus tube where flexible endoscopy is unavailable). A gush of flatus and liquid stool confirms detorsion. Inspect the mucosa: dusky, black or ulcerated mucosa indicates ischaemia and requires surgery.
3. Leave a rectal tube in place for 24–72 hours to reduce early recurrence.
4. Because recurrence after detorsion alone is common (reported in about half or more of patients in many series), offer **elective sigmoid colectomy** during the same admission once the patient is resuscitated and prepared, in fit patients.
5. If there are signs of peritonitis or gangrene, or detorsion fails, perform **emergency laparotomy**. For viable bowel, untwist and resect with primary anastomosis or Hartmann procedure depending on the state of the patient and the bowel. For gangrenous bowel, resect without untwisting first where possible (to avoid releasing toxins and bacteria into the circulation) and usually perform a Hartmann procedure; primary anastomosis is practised in some African centres in selected stable patients.
6. Non-resectional procedures such as sigmoidopexy, extraperitonealisation and mesosigmoidoplasty are used in some African and Asian centres. The evidence for them comes from small, mostly single-centre series; recurrence after fixation procedures is generally reported as higher than after resection, so they are best reserved for selected cases.

**Ileosigmoid knotting** (compound volvulus), in which the ileum wraps around the base of the sigmoid colon, is particularly reported from Africa, Asia and the Middle East. It progresses rapidly to gangrene of both small and large bowel, endoscopic decompression is contraindicated, and it requires urgent laparotomy with resection.`,
        },
        {
          title: `Caecal volvulus and other colonic causes`,
          content: `- **Caecal volvulus** results from a twist of a mobile caecum and ascending colon. It presents with features of distal SBO plus a distended loop that may lie in the left upper quadrant. Endoscopic detorsion is rarely successful and is not recommended. The treatment is **right hemicolectomy**, with primary anastomosis in most patients; caecopexy alone has a high recurrence rate. A variant, **caecal bascule**, is an anterior folding of the caecum without axial twist.
- **Transverse colon volvulus** is rare and usually treated by resection.
- **Diverticular stricture** causes subacute obstruction and is difficult to distinguish from cancer; it is resected as for cancer, with histology.
- **Faecal impaction** in the elderly or immobile can cause obstruction and even stercoral perforation; it is relieved by enemas and manual disimpaction.
- **Anastomotic stricture** after previous colorectal surgery may be managed endoscopically.`,
        },
      ],
    },
    {
      title: `Functional Obstruction: Ileus and Pseudo-obstruction`,
      content: `Functional obstruction must be distinguished from mechanical obstruction, because the treatment is medical and surgery is usually harmful.`,
      subsections: [
        {
          title: `Paralytic ileus`,
          content: `- Paralytic ileus is a generalised failure of intestinal motility. Normal return of function after abdominal surgery occurs over about 24 hours in the small bowel, 24–48 hours in the stomach and 48–72 hours in the colon; **prolonged postoperative ileus** is failure of function beyond the expected period.
- Causes include abdominal surgery, peritonitis, retroperitoneal haematoma or inflammation (pancreatitis, spinal or pelvic fracture), sepsis, hypokalaemia, hyponatraemia, hypomagnesaemia, uraemia, diabetic ketoacidosis, hypothyroidism, and drugs (opioids, anticholinergics, tricyclic antidepressants).
- Clinically the abdomen is distended, often painless or mildly uncomfortable, with absent bowel sounds; vomiting may be effortless and large in volume. Imaging shows gas throughout both small and large bowel without a transition point.
- **Treatment** is to identify and treat the cause (for example an intra-abdominal abscess or anastomotic leak), correct electrolytes, minimise opioids (using multimodal analgesia), decompress with a nasogastric tube if vomiting, and support with fluids. Enhanced recovery measures (early feeding, early mobilisation, avoiding fluid overload, chewing gum) help prevent ileus after elective surgery.
- Postoperative ileus that does not resolve should prompt a search for a mechanical or septic cause, usually by CT.`,
        },
        {
          title: `Acute colonic pseudo-obstruction`,
          content: `Acute colonic pseudo-obstruction (Ogilvie syndrome) is massive dilatation of the colon, usually the caecum and right colon, without a mechanical cause. It occurs in hospitalised patients with serious illness: after surgery (especially orthopaedic, cardiac and caesarean), trauma, sepsis, heart failure, neurological disease, electrolyte disturbance and opioid use. The risk is caecal ischaemia and perforation, which increases with caecal diameter above about 12 cm and with the duration of distension.

**Diagnosis**: plain films show colonic dilatation, often with a "cut-off" at the splenic flexure, and the key step is to exclude mechanical obstruction with a water-soluble contrast enema or CT.

**Management**:
1. **Conservative measures** for 24–48 hours in patients without signs of ischaemia or massive caecal distension: treat the underlying illness, correct potassium and magnesium, stop opioids and anticholinergics, nil by mouth, nasogastric decompression, rectal tube, mobilise and position the patient prone or knee–chest if possible.
2. **Neostigmine**, if conservative management fails and there is no mechanical obstruction or perforation: 2 mg intravenously given slowly over 3–5 minutes, with continuous cardiac monitoring and atropine immediately available because of the risk of bradycardia. Response (passage of flatus and stool) usually occurs within minutes. A randomised controlled trial by Ponec and colleagues showed rapid decompression in most patients given neostigmine compared with none given placebo. Contraindications include mechanical obstruction, bradycardia, recent myocardial infarction, active bronchospasm and renal failure (relative).
3. **Colonoscopic decompression** if neostigmine fails or is contraindicated, often with placement of a decompression tube; recurrence is common.
4. **Surgery** (caecostomy, or resection if ischaemic or perforated, often subtotal colectomy with end ileostomy) is reserved for perforation, ischaemia, peritonitis or failure of other measures, and carries high mortality in these ill patients.`,
        },
        {
          title: `Distinguishing ileus, pseudo-obstruction and LBO`,
          content: `| Feature | Paralytic ileus | Colonic pseudo-obstruction | Mechanical LBO |
| --- | --- | --- | --- |
| Setting | After surgery, sepsis, electrolyte disorder | Hospitalised, medically or surgically ill | Usually at home, older patient |
| Pain | Minimal | Mild to moderate | Colicky |
| Bowel sounds | Absent | Present or reduced | Active early |
| Gas pattern | Small and large bowel, no transition | Colonic, often to splenic flexure or rectum | Dilated colon to a transition point |
| Contrast enema or CT | No obstruction | No mechanical obstruction | Obstructing lesion or twist |
| Treatment | Treat cause, supportive | Supportive, neostigmine, colonoscopic decompression | Surgery, stent or endoscopic detorsion |`,
        },
      ],
    },
    {
      title: `Operative Principles at Laparotomy`,
      content: `Laparotomy for intestinal obstruction follows a sequence of steps whatever the cause. A systematic approach prevents missed pathology, avoids unnecessary resection and reduces enterotomy and contamination. The WHO Surgical Safety Checklist, consent that includes possible stoma formation, and a pre-operative stoma site marking where time allows are part of good practice.`,
      subsections: [
        {
          title: `Anaesthesia and preparation`,
          content: `- Patients with obstruction have a full stomach and are at high risk of aspiration: aspirate the nasogastric tube before induction and use rapid sequence induction with cricoid pressure, according to anaesthetic practice.
- Give prophylactic antibiotics at induction and repeat them in long operations or with heavy blood loss.
- Position supine; use the modified lithotomy (Lloyd-Davies) position when a colonic resection or access to the rectum is likely.
- Use a midline incision in most cases, extended as needed; a groin or specific incision for an isolated hernia, converting to laparotomy if needed.`,
        },
        {
          title: `Finding and relieving the obstruction`,
          content: `1. On opening the peritoneum, note and sample any fluid: clear fluid suggests simple obstruction, blood-stained fluid suggests strangulation, and faeculent or purulent fluid suggests perforation.
2. Find **collapsed bowel** and follow it proximally to the transition point. Starting at the caecum (for SBO) or the rectum (for LBO) and working towards the dilated bowel is safer than handling distended loops first.
3. Handle distended bowel gently: it tears easily, and its mesentery may be oedematous.
4. Identify and relieve the cause: divide a band, reduce and repair a hernia, untwist a volvulus, or resect a tumour.
5. Run the **whole** small bowel from the duodenojejunal flexure to the ileocaecal valve and inspect the colon, to find second lesions, additional bands, other gallstones or synchronous tumours.`,
        },
        {
          title: `Decompression of distended bowel`,
          content: `- Massively distended bowel makes closure difficult and increases postoperative abdominal pressure. Decompression can be achieved by **retrograde milking** of small bowel contents into the stomach, from where the anaesthetist aspirates them through the nasogastric tube. This must be gentle to avoid serosal tears and mesenteric haematoma.
- Alternatively, decompress through an enterotomy at a site planned for resection, or through a needle or trocar with suction, controlling spillage with a purse-string suture and packs.
- In LBO, colonic decompression may be achieved through the cut end of a resected specimen or with on-table lavage, depending on the planned procedure.`,
        },
        {
          title: `Assessing bowel viability`,
          content: `After relieving the obstruction, wrap the suspect bowel in warm, moist packs, ensure the patient is well oxygenated and normotensive, and wait for about 10 minutes before reassessing.

| Sign | Viable bowel | Non-viable bowel |
| --- | --- | --- |
| Colour | Pink, returns from dusky | Black, dark green or purple, unchanged after warming |
| Serosa | Shiny | Dull, lost sheen |
| Peristalsis | Present, may be seen after stimulation | Absent |
| Mesenteric pulsation | Present | Absent |
| Bleeding from cut surface | Bright red | Dark or none |
| Consistency | Firm, normal wall | Thin, friable or thickened and boggy |

- Constriction rings at the neck of a hernia or at the base of a band may be the only non-viable area; a small, doubtful ring can be invaginated with seromuscular sutures, but a clearly necrotic ring requires resection.
- Adjuncts include Doppler of the antimesenteric border and indocyanine green fluorescence angiography where available.
- When viability of long segments is uncertain, particularly when resection would leave short bowel, the options are to resect only clearly dead bowel and plan a **second-look laparotomy** within 24–48 hours, or to leave the bowel in discontinuity with a temporary closure in a damage control approach.`,
        },
        {
          title: `Resection, anastomosis or stoma`,
          content: `- Resect non-viable bowel back to healthy, bleeding margins with a normal-appearing mucosa.
- **Small bowel**: primary anastomosis is usual, hand-sewn (single-layer interrupted or continuous, or two-layer) or stapled. Defer anastomosis or create stomas if the patient is unstable, septic, acidotic, coagulopathic or receiving vasopressors, or if the bowel is grossly oedematous.
- **Colon**: decisions on anastomosis versus stoma depend on the patient (physiology, comorbidity, nutrition, immunosuppression), the bowel (oedema, contamination, blood supply) and the surgeon (experience).
- Record the length of remaining small bowel when significant resection has been performed; less than about 100 cm ending in a jejunostomy, or about 50–70 cm with colon in continuity, places the patient at risk of intestinal failure.
- **Damage control laparotomy**: in a patient in extremis, resect dead bowel, leave the ends stapled or tied, control contamination, apply a temporary abdominal closure, resuscitate in intensive care, and return within 24–48 hours for definitive reconstruction.`,
        },
        {
          title: `Closure and the abdominal wall`,
          content: `- Close the midline with a continuous, slowly absorbable or non-absorbable monofilament suture using the small-bites technique (suture length to wound length ratio of at least 4:1), which reduces incisional hernia.
- If the bowel is very oedematous and closure would raise intra-abdominal pressure excessively, use a temporary abdominal closure rather than forcing closure, to avoid abdominal compartment syndrome.
- Consider leaving the skin open or loosely closed in heavily contaminated cases, with delayed primary closure.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `Morbidity and mortality after intestinal obstruction reflect the patient's age and comorbidity, the delay to treatment, the presence of strangulation or perforation, and the extent of the surgery. Audits of emergency laparotomy such as the United Kingdom National Emergency Laparotomy Audit (NELA) have shown that intestinal obstruction is one of the commonest indications for emergency laparotomy and that mortality is substantial in elderly and frail patients. Nigerian series similarly report higher mortality with gangrenous bowel, late presentation and advanced age.`,
      subsections: [
        {
          title: `Early complications`,
          content: `- **Aspiration pneumonitis** at induction or during vomiting
- **Surgical site infection** and wound dehiscence (burst abdomen), common after contaminated surgery and in malnourished patients
- **Anastomotic leak**, which usually presents between the third and seventh postoperative days with fever, tachycardia, abdominal pain, peritonitis or a feculent wound or drain discharge
- **Enterocutaneous fistula**, often after a missed enterotomy or leak
- **Intra-abdominal abscess**
- **Prolonged postoperative ileus** and early postoperative obstruction
- **Acute kidney injury**, electrolyte disturbance and sepsis
- **Venous thromboembolism**
- **Abdominal compartment syndrome**
- **Stoma complications**: ischaemia, retraction, high output with dehydration and electrolyte loss
- Cardiorespiratory complications and delirium in the elderly`,
        },
        {
          title: `Managing a high-output stoma or fistula`,
          content: `- A high-output stoma (often defined as more than 1.5–2 L per day) causes dehydration, hyponatraemia, hypomagnesaemia and acute kidney injury.
- Treatment is to restrict hypotonic oral fluids, give an oral rehydration solution with adequate sodium, replace losses intravenously, and use antimotility drugs such as loperamide (often in higher doses than for diarrhoea) and proton pump inhibitors.
- Enterocutaneous fistulas are managed with the SNAP approach: treat **S**epsis, optimise **N**utrition, care for the skin and define the **A**natomy, and plan definitive **P**rocedure, usually not before several months.`,
        },
        {
          title: `Late complications and prognosis`,
          content: `- **Recurrent adhesive obstruction** after laparotomy
- **Incisional hernia**, particularly after contaminated midline laparotomy
- **Short bowel syndrome** after massive resection
- **Stoma reversal**: many Hartmann procedures, particularly in elderly patients, are never reversed, and reversal carries its own morbidity
- **Prognosis**: simple obstruction treated early has a low mortality, whereas strangulation, gangrene, perforation, advanced age and malignancy raise it considerably. In malignant LBO, the long-term prognosis depends on tumour stage, and emergency presentation is associated with poorer survival than elective presentation.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Children, the elderly and pregnant women differ in the causes of obstruction, in their presentation and in their physiological reserve.`,
      subsections: [
        {
          title: `Neonates and children`,
          content: `- **Bilious vomiting in a neonate** is malrotation with midgut volvulus until proven otherwise; it needs urgent upper GI contrast study or surgery, because the entire midgut can become gangrenous within hours.
- Other neonatal causes include duodenal atresia (the "double bubble" sign, associated with Down syndrome), jejunoileal atresia, meconium ileus, Hirschsprung disease (delayed passage of meconium beyond 24–48 hours) and anorectal malformations, which are identified at the first examination of the newborn.
- **Intussusception** is the commonest cause of intestinal obstruction between about 3 months and 3 years of age, usually ileocolic, often after a viral illness with lymphoid hyperplasia (Peyer patches) as a lead point. It presents with episodic screaming and drawing up of the legs, pallor, vomiting, a sausage-shaped mass and red currant jelly stool. Ultrasound confirms the diagnosis. Non-operative reduction by air or hydrostatic (saline or contrast) enema under imaging guidance is the first-line treatment in the stable child without peritonitis; surgery is needed for peritonitis, shock, perforation or failed reduction. Late presentation, common in Nigeria, increases the rate of surgery and resection.
- **Ascaris lumbricoides** bolus obstruction occurs in children in endemic areas, often after anthelmintic treatment that causes the worms to clump. Many settle with nasogastric decompression, fluids and hypertonic saline or water-soluble contrast enemas; surgery (milking into the colon, or enterotomy and extraction, resection if gangrenous) is needed for complete obstruction, volvulus or perforation. Anthelmintics are given after the obstruction resolves.
- Obstructed **inguinal hernia** is common in infants, particularly premature infants, and is usually reducible by gentle taxis followed by early herniotomy.
- Children decompensate late and quickly: tachycardia and prolonged capillary refill are early signs, and hypotension is a pre-terminal sign. Fluids are calculated by weight.`,
        },
        {
          title: `The elderly`,
          content: `- Elderly patients have more malignancy, volvulus, femoral hernias, gallstone ileus, faecal impaction and pseudo-obstruction.
- They present later, with fewer signs: peritonism may be minimal, fever may be absent, and confusion may be the main feature.
- Frailty, comorbidity and polypharmacy increase operative risk; frailty scoring and risk tools (such as the NELA or P-POSSUM scores) help to inform decisions and discussions with families.
- Shared decision making about the aims of surgery, including whether a stoma is acceptable and whether surgery is appropriate at all, should start early, and palliative care is sometimes the right choice.`,
        },
        {
          title: `Pregnancy`,
          content: `- Intestinal obstruction in pregnancy is uncommon but dangerous for mother and fetus. The commonest causes are adhesions and volvulus (sigmoid and caecal); the risk is higher when the uterus enlarges rapidly (around mid-pregnancy), as the fetal head descends near term, and in the early puerperium, when the uterus involutes.
- Symptoms are easily attributed to the pregnancy (vomiting, constipation, abdominal discomfort), which delays diagnosis.
- Ultrasound is the first imaging test; MRI without gadolinium is preferred when further imaging is needed. A plain radiograph or CT is justified if it is needed for diagnosis, because the radiation dose is low compared with the risk of missed strangulation.
- Management is a joint surgical and obstetric decision. Endoscopic detorsion of sigmoid volvulus may be attempted in early pregnancy without peritonitis; strangulation needs prompt laparotomy. Caesarean section is performed for obstetric reasons only, sometimes to gain access in late pregnancy.
- Maternal and fetal mortality rise with delay. Left lateral tilt, fetal monitoring according to gestation, and corticosteroids for fetal lung maturity in preterm pregnancy are considered.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many Nigerian hospitals, including some teaching hospitals out of hours, cannot offer immediate CT, interventional radiology, flexible endoscopy, endoscopic stents, adhesion barriers or intensive care beds. Good outcomes are still possible if care is organised around clinical judgement and timely surgery.`,
      subsections: [
        {
          title: `Diagnosis without CT`,
          content: `- Base decisions on careful history, examination (including every hernial orifice and a rectal examination), serial reassessment by the same doctor, plain radiographs, blood tests and, where available, ultrasound.
- Use a water-soluble contrast follow-through for adhesive obstruction where contrast is available; if it is not, a defined period of drip and suck with regular review remains reasonable in the absence of strangulation.
- A water-soluble contrast enema (or, where none is available, a carefully performed rigid sigmoidoscopy) helps distinguish mechanical LBO from pseudo-obstruction and confirms sigmoid volvulus.
- Because ischaemia cannot be excluded by imaging, the threshold for laparotomy must be lower: a patient whose pain, pulse, temperature or tenderness is worsening needs an operation, not another day of observation.`,
        },
        {
          title: `Organising care`,
          content: `- **Late presentation** is common because of distance, cost, prior care from traditional healers or patent medicine vendors, and use of purgatives or "native" herbal enemas. These patients arrive dehydrated and septic and need aggressive resuscitation.
- Ask specifically about **herbal concoctions and enemas**, which may cause acute kidney injury, colitis or rectal injury.
- Prioritise emergency theatre access for strangulated and closed-loop obstruction; escalate within the department when the emergency list is blocked.
- Where intensive care is limited, prefer simpler operations in sick patients: a Hartmann procedure or a stoma rather than a high-risk anastomosis, and damage control techniques.
- Stoma care is a major burden: involve stoma care nurses where available, teach patients and families, and plan reversal.
- **Prevention** is part of surgical care: promote elective repair of inguinal and other hernias, which prevents emergency presentation with strangulation, and recognise that each laparotomy and caesarean section carries a lifelong adhesion risk.
- Audit local outcomes (mortality, resection rate, time to surgery) to improve care; the absence of national registries makes hospital-level audit more valuable.`,
        },
        {
          title: `A practical algorithm`,
          content: `1. Resuscitate: fluids, nasogastric tube, catheter, analgesia, bloods and gas.
2. Examine every hernial orifice; perform a rectal examination.
3. If there is peritonitis, a strangulated hernia, sepsis attributable to the bowel, or imaging signs of ischaemia or closed loop, operate after rapid resuscitation.
4. If LBO is suspected, confirm with plain films, then contrast enema, endoscopy or CT; detorse sigmoid volvulus endoscopically if there are no signs of gangrene; operate for malignant obstruction, caecal volvulus and failed detorsion.
5. If adhesive SBO is suspected without strangulation, start non-operative management with a water-soluble contrast challenge where available, and review regularly.
6. Operate if strangulation develops, if contrast has not reached the colon by 24 hours and the patient is not improving, or if obstruction has not resolved by 72 hours.
7. If the abdomen is virgin with no hernia, image if possible and plan early surgery.
8. After surgery, monitor for leak, sepsis, ileus and electrolyte disturbance, and plan follow-up and stoma care.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Intestinal obstruction is mechanical (a physical block) or functional (ileus or colonic pseudo-obstruction); operating on functional obstruction rarely helps and may harm.`,
    `Adhesions cause most small bowel obstruction in high-income countries and increasingly in Nigerian centres, while external hernias remain a major cause in Nigeria and West Africa.`,
    `Colorectal cancer is the commonest cause of large bowel obstruction in most settings, but sigmoid volvulus is a major cause in the African volvulus belt.`,
    `High small bowel obstruction causes early profuse vomiting with little distension; large bowel obstruction causes early distension and constipation with late vomiting.`,
    `A closed loop (volvulus, trapped hernia, LBO with a competent ileocaecal valve) strangulates and perforates early; the caecum is the commonest site of perforation in distal colonic obstruction.`,
    `No clinical sign or blood test, including lactate, reliably excludes strangulation; continuous pain, tachycardia, fever, localised tenderness and leucocytosis should prompt surgery.`,
    `Contrast-enhanced CT is the investigation of choice when available: it shows the transition point, the cause, closed loops and signs of ischaemia such as reduced wall enhancement.`,
    `Every patient needs resuscitation with balanced crystalloid, nasogastric decompression, a urinary catheter, electrolyte correction and analgesia; opioids do not mask signs.`,
    `In adhesive obstruction without strangulation, a water-soluble contrast challenge predicts resolution if contrast reaches the colon within 24 hours, and non-operative management should not usually exceed 72 hours.`,
    `Sigmoid volvulus without gangrene is detorsed endoscopically, followed by elective sigmoid colectomy because recurrence is common; gangrene, ileosigmoid knotting and caecal volvulus need surgery.`,
    `Acute colonic pseudo-obstruction is treated by correcting the cause, then neostigmine 2 mg intravenously over 3–5 minutes with cardiac monitoring, then colonoscopic decompression, with surgery reserved for ischaemia or perforation.`,
    `At laparotomy, find collapsed bowel, follow it to the transition point, relieve the cause, run the whole bowel, assess viability after warming, and choose anastomosis or stoma according to the patient's physiology and the state of the bowel.`,
  ],

  examTips: [
    `In a clinical case, state the four cardinal features, then explicitly say whether the obstruction is small or large bowel, complete or partial, simple or strangulated, and give your reasons.`,
    `Always say that you would examine all hernial orifices and perform a digital rectal examination; examiners regularly fail candidates who miss a femoral hernia.`,
    `Be able to describe a plain abdominal radiograph systematically: distinguish valvulae conniventes from haustra, quote the 3–6–9 rule, and recognise the coffee bean sign of sigmoid volvulus and Rigler triad of gallstone ileus.`,
    `Know the Bologna guideline approach to adhesive SBO: indications for immediate surgery, the water-soluble contrast challenge and its interpretation at 24 hours, and the 72-hour limit for non-operative management.`,
    `For malignant LBO, be ready to compare Hartmann procedure, resection with primary anastomosis, subtotal colectomy, defunctioning stoma and stenting, and to justify your choice for a given patient.`,
    `For fellowship examinations, be prepared to discuss ileosigmoid knotting, adult intussusception, abdominal tuberculosis and Ascaris obstruction, since these are emphasised in West African practice and examinations.`,
    `Know the dose, route, monitoring and contraindications of neostigmine in colonic pseudo-obstruction, and why mechanical obstruction must be excluded first.`,
  ],

  clinicalPearls: [
    `A patient with "gastroenteritis" who is vomiting but has no diarrhoea and has a scar on the abdomen has adhesive obstruction until proven otherwise.`,
    `Passing stool or flatus early in the illness does not exclude complete obstruction: the bowel distal to the block keeps emptying for some hours.`,
    `A silent abdomen late in obstruction is a sign of exhaustion, ischaemia or peritonitis, not of improvement.`,
    `A "gasless" abdomen on plain film can hide high-grade SBO with fluid-filled loops; trust the clinical picture and look for the string of beads sign.`,
    `Tenderness over a distended caecum in large bowel obstruction means impending perforation; treat it as an emergency regardless of the measured diameter.`,
    `Never reduce a tense, tender, discoloured hernia by force; open the sac and look at the bowel.`,
    `When the patient has never had surgery and has no hernia, adhesive obstruction is unlikely; look hard for a tumour, internal hernia or band, and plan surgery.`,
    `In gangrenous sigmoid volvulus, resect the twisted loop before untwisting it where possible, to avoid sudden release of toxins and bacteria into the circulation.`,
  ],

  commonMistakes: [
    `Failing to examine the femoral and other hernial orifices, particularly in obese elderly women, and missing a strangulated femoral or Richter hernia.`,
    `Continuing non-operative management of adhesive obstruction beyond 72 hours, or across a weekend, without a clear decision point.`,
    `Relying on a normal lactate, a normal white cell count or the absence of fever to exclude strangulation.`,
    `Operating on acute colonic pseudo-obstruction or paralytic ileus without excluding a medical cause and without a contrast enema or CT to exclude mechanical obstruction.`,
    `Giving oral barium to a patient with suspected small bowel obstruction.`,
    `Under-resuscitating patients before anaesthesia, or giving potassium before establishing urine output, leading to cardiovascular collapse or hyperkalaemia.`,
    `Attempting endoscopic detorsion of a sigmoid volvulus in the presence of peritonitis, or of ileosigmoid knotting, or of caecal volvulus.`,
    `Withholding analgesia in the mistaken belief that opioids mask abdominal signs.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Brunicardi FC, ed. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019.`,
    `Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.`,
    `Pisano M, Zorcolo L, Merli C, et al. 2017 WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation. World J Emerg Surg. 2018;13:36.`,
    `Branco BC, Barmparas G, Schnüriger B, et al. Systematic review and meta-analysis of the diagnostic and therapeutic role of water-soluble contrast agent in adhesive small bowel obstruction. Br J Surg. 2010;97(4):470–478.`,
    `Vogel JD, Feingold DL, Stewart DB, et al. Clinical practice guidelines for colon volvulus and acute colonic pseudo-obstruction. Dis Colon Rectum. 2016;59(7):589–600.`,
    `Ponec RJ, Saunders MD, Kimmey MB. Neostigmine for the treatment of acute colonic pseudo-obstruction. N Engl J Med. 1999;341(3):137–141.`,
    `Raveenthiran V, Madiba TE, Atamanalp SS, De U. Volvulus of the sigmoid colon. Colorectal Dis. 2010;12(7):e1–e17.`,
    `van Hooft JE, Veld JV, Arnold D, et al. Self-expandable metal stents for obstructing colonic and extracolonic cancer: European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2020. Endoscopy. 2020;52(5):389–407.`,
    `Birindelli A, Sartelli M, Di Saverio S, et al. 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias. World J Emerg Surg. 2017;12:37.`,
    `Sarr MG, Bulkley GB, Zuidema GD. Preoperative recognition of intestinal strangulation obstruction: prospective evaluation of diagnostic capability. Am J Surg. 1983;145(1):176–182.`,
    `Sallinen V, Di Saverio S, Haukijärvi E, et al. Laparoscopic versus open adhesiolysis for adhesive small bowel obstruction (LASSO): an international, multicentre, randomised, open-label trial. Lancet Gastroenterol Hepatol. 2019;4(4):278–286.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old woman who had two caesarean sections presents with 18 hours of colicky central abdominal pain and bilious vomiting. Pulse is 92/min, temperature 37.1 °C, and the abdomen is mildly distended and non-tender, with no hernia. CT shows dilated small bowel with a single transition point, collapsed colon, normal wall enhancement and no free fluid. What is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy and adhesiolysis`,
        `Diagnostic laparoscopy within 6 hours`,
        `Nasogastric decompression, intravenous fluids and a water-soluble contrast challenge`,
        `Oral barium follow-through to define the transition point`,
        `Discharge with oral laxatives and review in clinic`,
      ],
      correctAnswer: 2,
      explanation: `This is adhesive small bowel obstruction with no clinical or CT evidence of strangulation, closed loop or ischaemia. The Bologna guidelines recommend initial non-operative management with drip and suck and a water-soluble contrast challenge, which predicts resolution and may hasten it. Immediate laparotomy or laparoscopy is reserved for strangulation, peritonitis or failure of non-operative treatment. Oral barium is contraindicated in suspected obstruction because it inspissates. Discharge with laxatives ignores a complete mechanical obstruction.`,
    },
    {
      id: 'q2',
      question: `The woman in the previous question receives 100 mL of water-soluble contrast through her nasogastric tube. A plain radiograph 24 hours later shows contrast in the caecum and ascending colon. She is passing flatus and her abdomen is soft. What is the best next step?`,
      options: [
        `Remove the nasogastric tube and begin oral fluids, advancing the diet as tolerated`,
        `Proceed to laparotomy because contrast has not reached the rectum`,
        `Repeat the contrast study at 48 hours before starting oral intake`,
        `Arrange CT to confirm resolution before feeding`,
        `Continue nil by mouth for a further 72 hours`,
      ],
      correctAnswer: 0,
      explanation: `Contrast reaching the colon within 24 hours predicts resolution of adhesive SBO with high sensitivity and specificity, and with clinical improvement she can start oral intake and be prepared for discharge. Contrast need not reach the rectum; arrival in the colon is the accepted criterion. Repeating the study or obtaining CT adds delay and radiation without changing management. Prolonged nil by mouth increases hospital stay and catabolism without benefit once obstruction has resolved.`,
    },
    {
      id: 'q3',
      question: `A 72-year-old woman presents with 2 days of vomiting and colicky central abdominal pain. She has never had surgery. She is obese, and the abdomen is distended but soft. Plain radiographs show dilated small bowel loops. Which examination finding is most important to seek before any other decision?`,
      options: [
        `A succussion splash`,
        `Visible peristalsis`,
        `Shifting dullness`,
        `A small tender lump below and lateral to the pubic tubercle`,
        `Hyperactive tinkling bowel sounds`,
      ],
      correctAnswer: 3,
      explanation: `An elderly obese woman with SBO and a virgin abdomen has a strangulated femoral hernia until proven otherwise. Femoral hernias lie below and lateral to the pubic tubercle, are small, easily missed in obesity and strangulate readily because of the narrow, rigid femoral canal. A succussion splash suggests gastric outlet obstruction. Visible peristalsis and tinkling bowel sounds confirm obstruction but not its cause. Shifting dullness suggests ascites and does not change immediate management.`,
    },
    {
      id: 'q4',
      question: `A 55-year-old man with a 4-day history of increasing distension and absolute constipation has a caecal diameter of 11 cm on plain film with a cut-off in the sigmoid colon and no small bowel dilatation. He is tender in the right iliac fossa. What best explains this pattern?`,
      options: [
        `An incompetent ileocaecal valve allowing reflux into the ileum`,
        `A competent ileocaecal valve creating a closed loop between the valve and the obstruction`,
        `Acute colonic pseudo-obstruction`,
        `Caecal volvulus`,
        `Paralytic ileus secondary to dehydration`,
      ],
      correctAnswer: 1,
      explanation: `A distal colonic obstruction with a competent ileocaecal valve produces a closed loop: gas and fluid cannot escape backwards into the ileum, so the colon distends without small bowel dilatation. The caecum, with the widest diameter and highest wall tension by the law of Laplace, is the commonest site of perforation; right iliac fossa tenderness suggests impending perforation. An incompetent valve would produce small bowel dilatation. Pseudo-obstruction usually affects hospitalised ill patients and has no mechanical lesion; caecal volvulus places the caecum in the left upper quadrant with small bowel dilatation.`,
    },
    {
      id: 'q5',
      question: `A 28-year-old man presents 10 hours after the onset of colicky abdominal pain with vomiting. He has a painful, tense, irreducible right inguinoscrotal swelling with red overlying skin. Pulse is 118/min and temperature 38.3 °C. What is the most appropriate management?`,
      options: [
        `Sedation and gentle taxis followed by elective repair`,
        `CT of the abdomen and pelvis before deciding on surgery`,
        `Nasogastric decompression and observation for 24 hours`,
        `Ultrasound of the groin to assess blood flow in the sac`,
        `Rapid resuscitation and urgent groin exploration with inspection of the sac contents`,
      ],
      correctAnswer: 4,
      explanation: `Fever, tachycardia, a tense tender irreducible hernia and red overlying skin indicate strangulation. He needs rapid resuscitation and urgent exploration, opening the sac to inspect bowel viability before reduction, with resection if necessary. Taxis is contraindicated because it can reduce gangrenous bowel into the abdomen. CT and ultrasound would delay treatment without changing the decision. Observation risks gangrene, perforation and peritonitis, and greatly increases mortality.`,
    },
    {
      id: 'q6',
      question: `A 46-year-old trader from northern Nigeria presents with 2 days of massive abdominal distension and constipation after previous similar episodes that resolved. He is haemodynamically stable with a non-tender abdomen. The plain film shows a huge inverted U-shaped loop arising from the pelvis. What is the most appropriate next step?`,
      options: [
        `Emergency laparotomy and sigmoid colectomy`,
        `Endoscopic detorsion with a sigmoidoscope and placement of a rectal tube`,
        `Oral water-soluble contrast follow-through`,
        `Intravenous neostigmine 2 mg`,
        `Caecopexy`,
      ],
      correctAnswer: 1,
      explanation: `The coffee bean sign with a history of recurrent episodes indicates sigmoid volvulus. Without signs of peritonitis or gangrene, endoscopic detorsion with a flexible or rigid sigmoidoscope and a rectal tube is first-line, allowing mucosal inspection and avoiding emergency surgery. Emergency laparotomy is for failed detorsion, gangrene or peritonitis. Oral contrast has no role. Neostigmine is for pseudo-obstruction and is contraindicated in mechanical obstruction. Caecopexy is a procedure for caecal volvulus.`,
    },
    {
      id: 'q7',
      question: `The man in the previous question has successful endoscopic detorsion with healthy-appearing mucosa. He is 46, fit and keen to avoid further episodes. What is the best definitive plan?`,
      options: [
        `Discharge with a high-fibre diet and no further intervention`,
        `Repeat endoscopic detorsion if it recurs`,
        `Sigmoidopexy at the next elective admission in 6 months`,
        `Elective sigmoid colectomy during the same admission after bowel preparation and optimisation`,
        `Long-term laxatives and colonoscopic surveillance`,
      ],
      correctAnswer: 3,
      explanation: `Recurrence after detorsion alone is common, often reported in about half or more of patients, and each recurrence carries risk of gangrene. Guidelines, including the ASCRS colon volvulus guideline, recommend elective sigmoid colectomy during the same admission in fit patients. Repeated detorsion and laxatives leave the patient exposed to recurrent volvulus. Sigmoidopexy has higher recurrence than resection. Waiting six months for surgery leaves a period of high recurrence risk.`,
    },
    {
      id: 'q8',
      question: `A 60-year-old man undergoes laparotomy for sigmoid volvulus with peritonitis. The sigmoid loop is black and the mesentery is twisted twice. He is hypotensive despite fluids and has a lactate of 6 mmol/L. What is the most appropriate operation?`,
      options: [
        `Resection of the gangrenous loop without prior untwisting, with end colostomy and closure of the rectal stump`,
        `Untwisting the loop and observing for return of colour`,
        `Detorsion and sigmoidopexy`,
        `Resection with primary anastomosis and no stoma`,
        `Defunctioning transverse loop colostomy alone`,
      ],
      correctAnswer: 0,
      explanation: `Gangrenous sigmoid volvulus in an unstable, acidotic patient is best treated by resection, ideally without untwisting first to avoid releasing toxins and bacteria into the circulation, followed by a Hartmann procedure. Untwisting and observation or sigmoidopexy leave dead bowel. Primary anastomosis in a shocked, acidotic patient with peritonitis risks leakage and death. A defunctioning colostomy alone leaves gangrenous bowel in the abdomen.`,
    },
    {
      id: 'q9',
      question: `A 68-year-old woman is on the orthopaedic ward 4 days after hip fracture fixation. She has massive abdominal distension, mild discomfort and bowel sounds are present. Potassium is 3.1 mmol/L. Plain films show a caecum of 10 cm with gas throughout the colon to the rectum; CT shows no mechanical obstruction and no ischaemia. What is the most appropriate first-line management?`,
      options: [
        `Immediate colonoscopic decompression`,
        `Laparotomy and caecostomy`,
        `Intravenous neostigmine 2 mg immediately`,
        `Subtotal colectomy`,
        `Correct potassium, stop opioids and anticholinergics, nasogastric and rectal decompression, and treat the underlying illness`,
      ],
      correctAnswer: 4,
      explanation: `This is acute colonic pseudo-obstruction after orthopaedic surgery. With a caecum under 12 cm and no signs of ischaemia, first-line treatment is conservative for 24–48 hours: correct electrolytes, stop drugs that impair motility, decompress and treat the cause. Neostigmine is used if conservative measures fail. Colonoscopic decompression is second-line after neostigmine fails or is contraindicated. Surgery is reserved for ischaemia, perforation or failure of all other measures.`,
    },
    {
      id: 'q10',
      question: `Despite 48 hours of conservative treatment, the woman in the previous question still has a 12 cm caecum without peritonism. She has no cardiac disease, a heart rate of 84/min and normal renal function. Which is the most appropriate next step?`,
      options: [
        `Laparotomy and right hemicolectomy`,
        `Water-soluble contrast follow-through`,
        `Neostigmine 2 mg intravenously over 3–5 minutes with cardiac monitoring and atropine available`,
        `Oral erythromycin for 5 days`,
        `Continue conservative management for a further week`,
      ],
      correctAnswer: 2,
      explanation: `When conservative management fails and mechanical obstruction has been excluded, intravenous neostigmine is the next step, given slowly with continuous cardiac monitoring because of the risk of bradycardia, with atropine at hand. The randomised trial by Ponec and colleagues showed rapid decompression in most patients. Surgery is reserved for ischaemia or perforation. An oral contrast study adds nothing. Erythromycin evidence is weak, and prolonged waiting with a 12 cm caecum increases perforation risk.`,
    },
    {
      id: 'q11',
      question: `A 64-year-old man presents with large bowel obstruction. CT shows an obstructing tumour in the sigmoid colon, a caecum of 13 cm with pneumatosis, and no distant metastases. He is stable after resuscitation. What is the most appropriate operation?`,
      options: [
        `Subtotal colectomy with ileorectal or ileosigmoid anastomosis, or end ileostomy if unfit for anastomosis`,
        `Sigmoid colectomy with primary anastomosis only`,
        `Defunctioning transverse loop colostomy`,
        `Endoscopic stent as a bridge to surgery`,
        `Hartmann procedure leaving the caecum in place`,
      ],
      correctAnswer: 0,
      explanation: `Pneumatosis in a 13 cm caecum indicates ischaemic damage from closed-loop distension. The ischaemic caecum and the tumour must both be removed, which is achieved by subtotal colectomy, with an anastomosis if the patient is stable or an end ileostomy if not. Resecting only the sigmoid, or performing a Hartmann procedure or defunctioning colostomy, leaves ischaemic caecum that may perforate. A stent decompresses but does not deal with caecal ischaemia.`,
    },
    {
      id: 'q12',
      question: `A 79-year-old frail woman with heart failure presents with large bowel obstruction from a descending colon cancer. CT shows multiple liver and lung metastases. She is stable and decompressing poorly. Expertise and devices are available. Which is the most appropriate option?`,
      options: [
        `Extended left hemicolectomy with primary anastomosis`,
        `Subtotal colectomy`,
        `Nasogastric decompression only and discharge home`,
        `Hartmann procedure with liver resection`,
        `Endoscopic self-expanding metal stent for palliation`,
      ],
      correctAnswer: 4,
      explanation: `For incurable metastatic left-sided colonic cancer causing obstruction, palliation by self-expanding metal stent avoids laparotomy and a stoma, and is recommended by ESGE and WSES guidelines where expertise is available. Major resections carry high mortality in a frail woman with heart failure and do not change the prognosis of widespread disease. Nasogastric decompression alone leaves the obstruction untreated. Liver resection is not appropriate with lung metastases in an emergency.`,
    },
    {
      id: 'q13',
      question: `A 74-year-old woman has intermittent vomiting over 5 days. Plain radiograph shows dilated small bowel loops, gas in the biliary tree, and a 3 cm calcified opacity in the right iliac fossa. What is the most appropriate operation?`,
      options: [
        `Cholecystectomy, fistula closure and enterolithotomy in one stage`,
        `Enterolithotomy through a longitudinal enterotomy proximal to the stone, with a search for further stones`,
        `Right hemicolectomy`,
        `Endoscopic retrograde cholangiopancreatography and stone extraction`,
        `Small bowel resection including the stone`,
      ],
      correctAnswer: 1,
      explanation: `Pneumobilia, SBO and an ectopic gallstone form Rigler triad of gallstone ileus. In frail elderly patients enterolithotomy alone, with a search for further stones, has lower mortality than a single-stage procedure; cholecystectomy and fistula repair can be deferred or omitted. Right hemicolectomy is unnecessary. ERCP cannot reach a stone impacted in the ileum. Resection is reserved for perforated or ischaemic bowel at the impaction site.`,
    },
    {
      id: 'q14',
      question: `A 40-year-old man with SBO undergoes laparotomy. A band is divided, releasing a 40 cm loop of ileum that is dark purple. After 10 minutes in warm packs with normal blood pressure, it is pink with visible peristalsis and pulsatile mesenteric vessels, but a 1 cm constriction ring at one end is grey and thinned. What is the best management?`,
      options: [
        `Resect the entire 40 cm loop`,
        `Leave the bowel and plan a second-look laparotomy at 24 hours`,
        `Limited resection of the necrotic constriction ring with primary anastomosis`,
        `Exteriorise the loop as a double-barrelled stoma`,
        `Close the abdomen without further action`,
      ],
      correctAnswer: 2,
      explanation: `The loop has recovered on clinical criteria (colour, peristalsis, mesenteric pulsation), so it does not need resection. A clearly necrotic, thinned constriction ring is a site of later perforation and must be dealt with; a limited resection with anastomosis is safest, although a small doubtful ring may be invaginated. Resecting the whole loop sacrifices viable bowel. A second look is for doubtful viability of long segments. Ignoring the ring risks perforation and peritonitis.`,
    },
    {
      id: 'q15',
      question: `A patient with adhesive SBO has been managed non-operatively for 72 hours. The nasogastric output remains 1.2 L per day, there is no flatus, and the 24-hour contrast film shows contrast only in dilated small bowel. He is not tender and his observations are normal. What is the most appropriate next step?`,
      options: [
        `Continue non-operative management for another 72 hours`,
        `Repeat the contrast challenge`,
        `Start total parenteral nutrition and continue observation`,
        `Proceed to surgery`,
        `Give intravenous neostigmine`,
      ],
      correctAnswer: 3,
      explanation: `Failure of contrast to reach the colon by 24 hours, persistent high nasogastric output and absence of flatus after 72 hours predict failure of non-operative management. The Bologna guidelines recommend surgery at this stage, because continued delay increases morbidity without increasing resolution. Repeating contrast or starting parenteral nutrition only prolongs waiting. Neostigmine is for colonic pseudo-obstruction and is contraindicated in mechanical obstruction.`,
    },
    {
      id: 'q16',
      question: `A 63-year-old man with a previous appendicectomy has SBO. CT shows a C-shaped cluster of dilated fluid-filled loops with two adjacent transition points, a mesenteric whirl, mesenteric oedema and reduced wall enhancement. He has moderate tenderness and a pulse of 104/min. What is the most appropriate action?`,
      options: [
        `Nasogastric decompression and water-soluble contrast challenge`,
        `Repeat CT in 12 hours`,
        `Observe for 72 hours with serial lactate measurements`,
        `Colonoscopy`,
        `Urgent laparotomy after rapid resuscitation`,
      ],
      correctAnswer: 4,
      explanation: `The CT shows a closed-loop obstruction with signs of ischaemia (mesenteric whirl, oedema and reduced wall enhancement), supported by tachycardia and tenderness. This is an indication for immediate surgery after rapid resuscitation, not non-operative management. A contrast challenge, repeated imaging or serial lactate measurements all delay surgery while ischaemia progresses to gangrene and perforation. Colonoscopy has no role in small bowel closed-loop obstruction.`,
    },
    {
      id: 'q17',
      question: `A 9-month-old boy has a 24-hour history of episodic screaming with drawing up of the legs, vomiting and one red currant jelly stool. He is alert, with normal perfusion and a soft abdomen with a mass in the right upper quadrant. Ultrasound shows a target sign. What is the best treatment?`,
      options: [
        `Emergency laparotomy and manual reduction`,
        `Laparoscopic reduction`,
        `Image-guided pneumatic or hydrostatic enema reduction`,
        `Nasogastric decompression and observation`,
        `Oral anthelmintic and review in 24 hours`,
      ],
      correctAnswer: 2,
      explanation: `This is ileocolic intussusception in a stable infant without peritonitis. Image-guided air or hydrostatic enema reduction is first-line and succeeds in most children, avoiding laparotomy. Surgery, open or laparoscopic, is reserved for peritonitis, shock, perforation or failed reduction. Observation risks progression to gangrene. Anthelmintics are relevant to Ascaris obstruction, not to intussusception, and could cause harm by delaying treatment.`,
    },
    {
      id: 'q18',
      question: `A 26-day-old neonate who previously fed well develops sudden bilious vomiting. The abdomen is not distended and the baby is mildly tachycardic. What is the most appropriate next step?`,
      options: [
        `Urgent upper gastrointestinal contrast study or surgical exploration for suspected malrotation with volvulus`,
        `Change to a hydrolysed formula and review in 48 hours`,
        `Abdominal ultrasound for pyloric stenosis`,
        `Rectal washouts for presumed Hirschsprung disease`,
        `Contrast enema for meconium ileus`,
      ],
      correctAnswer: 0,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise; a flat abdomen does not exclude it, because obstruction is proximal. Delay can lead to infarction of the entire midgut, so urgent upper GI contrast study or laparotomy is needed. Pyloric stenosis causes non-bilious vomiting. Hirschsprung disease and meconium ileus cause distal obstruction with distension and failure to pass meconium. Changing formula delays a life-saving diagnosis.`,
    },
    {
      id: 'q19',
      question: `A 6-year-old girl from a rural community develops colicky abdominal pain and vomiting 2 days after mass deworming treatment. She is stable, with a mobile, non-tender mass and no peritonism. Plain films show dilated small bowel with a whorled mass of tubular densities in the right lower quadrant. What is the best initial management?`,
      options: [
        `Immediate laparotomy and enterotomy`,
        `A further dose of anthelmintic immediately`,
        `Colonoscopic removal of the worms`,
        `Nasogastric decompression, intravenous fluids and water-soluble contrast or hypertonic saline, with surgery if it fails`,
        `Discharge with oral fluids`,
      ],
      correctAnswer: 3,
      explanation: `Ascaris bolus obstruction after deworming, without peritonism, usually settles with conservative measures: decompression, fluids, and water-soluble contrast or hypertonic saline. Surgery is reserved for failure, volvulus, ischaemia or perforation. Further anthelmintic now may paralyse more worms and enlarge the bolus; it is given after the obstruction resolves. Colonoscopy cannot reach a small bowel bolus. Discharge is unsafe with ongoing obstruction.`,
    },
    {
      id: 'q20',
      question: `A 38-year-old woman living with HIV presents with weight loss, night sweats, recurrent colicky pain and vomiting. Examination shows a right iliac fossa mass and ascites. At laparotomy for SBO, there are multiple ileal strictures, thickened peritoneum with tubercles and matted lymph nodes. What is the most appropriate operative approach?`,
      options: [
        `Extensive resection of all affected small bowel`,
        `Relieve obstruction with the least extensive procedure, obtain tissue for histology and culture, and start antituberculous therapy`,
        `Close the abdomen and start steroids for presumed Crohn disease`,
        `Right hemicolectomy only`,
        `Bypass the whole ileum with a jejunocolic anastomosis without biopsy`,
      ],
      correctAnswer: 1,
      explanation: `The features suggest abdominal tuberculosis. Surgery should relieve obstruction conservatively (strictureplasty, limited resection or bypass), obtain tissue for histology and mycobacterial culture, and lead to antituberculous treatment, which treats the residual disease. Extensive resection risks short bowel. Steroids for presumed Crohn disease could disseminate tuberculosis. A right hemicolectomy alone may not relieve multiple strictures, and bypass without biopsy loses the diagnosis.`,
    },
    {
      id: 'q21',
      question: `Which CT finding is most specific for ischaemia in a patient with small bowel obstruction?`,
      options: [
        `Dilated small bowel greater than 3 cm`,
        `Reduced or absent enhancement of the bowel wall`,
        `Small bowel faeces sign`,
        `Air-fluid levels`,
        `Collapsed colon`,
      ],
      correctAnswer: 1,
      explanation: `Reduced or absent enhancement of the bowel wall after intravenous contrast is the most specific CT sign of ischaemia in SBO. Dilatation above 3 cm and air-fluid levels indicate obstruction, not ischaemia. The small bowel faeces sign helps localise the transition point and is associated with obstruction, but not specifically with strangulation. A collapsed colon suggests complete obstruction. Other ischaemia signs include mesenteric oedema, ascites, pneumatosis and portal venous gas.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old woman at 30 weeks of gestation, with a previous laparotomy for ectopic pregnancy, has 24 hours of colicky pain, vomiting and constipation. She is stable with mild distension and no peritonism. Ultrasound shows dilated small bowel with to-and-fro peristalsis but is inconclusive about the cause. What is the most appropriate next imaging test?`,
      options: [
        `No imaging; treat as hyperemesis`,
        `Barium meal and follow-through`,
        `Diagnostic laparoscopy`,
        `Repeat ultrasound in 1 week`,
        `MRI of the abdomen without gadolinium`,
      ],
      correctAnswer: 4,
      explanation: `In pregnancy, ultrasound is first-line, and MRI without gadolinium is preferred when further imaging is needed; CT is acceptable if MRI is unavailable or the patient is deteriorating, because missed strangulation is far more dangerous than the radiation dose. Hyperemesis does not occur at 30 weeks with constipation and colicky pain. Barium is contraindicated in obstruction. Laparoscopy at 30 weeks is technically difficult and not first-line for diagnosis. Waiting a week risks strangulation.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old man with advanced colorectal cancer develops vomiting and distension 3 days after a sigmoid colectomy with primary anastomosis. The abdomen is distended and quiet, with no tenderness. Plain films show gas in both small and large bowel without a transition point. Serum potassium is 2.9 mmol/L, and he has been on morphine via a pump. What is the most appropriate management?`,
      options: [
        `Correct potassium, reduce opioids using multimodal analgesia, nasogastric decompression if vomiting, and monitor for sepsis`,
        `Re-laparotomy for presumed mechanical obstruction`,
        `Intravenous neostigmine 2 mg`,
        `Oral water-soluble contrast and immediate feeding`,
        `Colonoscopic decompression`,
      ],
      correctAnswer: 0,
      explanation: `The picture is paralytic ileus: early postoperative, a silent painless abdomen, generalised gas in small and large bowel and two reversible causes (hypokalaemia and opioids). Treatment is supportive with correction of the causes, while watching for signs of anastomotic leak or abscess, which would warrant CT. Re-laparotomy is not indicated. Neostigmine and colonoscopic decompression are for colonic pseudo-obstruction and risk stressing a fresh anastomosis.`,
    },
    {
      id: 'q24',
      question: `A 45-year-old man from south-eastern Nigeria presents with a 10-hour history of sudden severe abdominal pain, vomiting and distension. He is shocked, with a tender abdomen. Plain films show a dilated sigmoid loop together with dilated small bowel loops. At sigmoidoscopy, a twist is seen but the scope cannot be passed. What is the most likely diagnosis and appropriate management?`,
      options: [
        `Simple sigmoid volvulus; repeat endoscopic detorsion`,
        `Colonic pseudo-obstruction; neostigmine`,
        `Caecal volvulus; right hemicolectomy`,
        `Ileosigmoid knotting; urgent laparotomy with resection of non-viable bowel`,
        `Sigmoid cancer; Hartmann procedure`,
      ],
      correctAnswer: 3,
      explanation: `Sudden onset, rapid shock, and dilated sigmoid colon together with small bowel loops suggest ileosigmoid knotting, a compound volvulus particularly reported from Africa and Asia. It progresses quickly to gangrene of both ileum and sigmoid; endoscopic decompression is contraindicated, and urgent laparotomy with resection is needed. Repeat detorsion wastes time and risks perforation. Neostigmine is contraindicated. Caecal volvulus and cancer do not explain the endoscopic twist with small bowel involvement.`,
    },
    {
      id: 'q25',
      question: `A 31-year-old woman presents with a sudden severe right-sided abdominal pain and vomiting. Plain films show a markedly distended caecum lying in the left upper quadrant with dilated small bowel. CT confirms caecal volvulus without signs of ischaemia. What is the treatment of choice?`,
      options: [
        `Colonoscopic detorsion and rectal tube`,
        `Caecopexy alone`,
        `Right hemicolectomy`,
        `Neostigmine 2 mg intravenously`,
        `Tube caecostomy`,
      ],
      correctAnswer: 2,
      explanation: `Caecal volvulus is treated by right hemicolectomy, usually with primary anastomosis when the patient is stable, because this eliminates recurrence. Endoscopic detorsion rarely succeeds in caecal volvulus and is not recommended by the ASCRS guideline. Caecopexy and tube caecostomy have higher recurrence and complication rates. Neostigmine is for acute colonic pseudo-obstruction and is contraindicated in mechanical obstruction.`,
    },
  ],
};

export default article;
