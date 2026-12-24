import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Intestinal Obstruction: Diagnosis and Management',

  overview: `Intestinal obstruction is one of the commonest reasons a surgeon is called to the emergency room, and one of the conditions in which the quality of the first few hours of care most clearly decides whether the patient lives, keeps their bowel, or dies of sepsis and multiple organ failure. It is defined as any interruption of the normal aboral (forward) passage of intestinal contents. The interruption may be mechanical, where something physically blocks the lumen, or functional, where the bowel is anatomically open but fails to propel its contents.

The condition is common in every surgical unit in the world, but its causes differ sharply between settings. In high-income countries, where abdominal surgery is frequent, postoperative adhesions are the dominant cause of small bowel obstruction. In many Nigerian and other sub-Saharan African series, obstructed and strangulated external hernias have historically been the leading cause, because groin hernias are common and are often left unrepaired for years; adhesions are rising as a cause as surgical and obstetric operations (especially caesarean section) become more frequent. Sigmoid volvulus is far more prominent in parts of Africa, the Middle East, South America and Eastern Europe (the so-called volvulus belt) than in Western Europe, and ileosigmoid knotting, a rare curiosity elsewhere, is seen regularly in African practice. Colorectal cancer, once thought rare in Africa, now presents increasingly often, and frequently late, with large bowel obstruction.

The central clinical task is not merely to say "this patient is obstructed". Any student can recognise colicky pain, vomiting, distension and absolute constipation. The real questions are these: where is the obstruction (small or large bowel), what is causing it, is it complete or partial, is there a closed loop, and above all, is the bowel strangulated or about to become so? The answers decide between a trial of non-operative management and an operation tonight. Missing strangulation is the commonest lethal error in this field, and delaying an operation that is plainly needed, in the hope that the patient will "settle", is the second.

This lecture works from first principles. It begins with definitions and classification, the causes in different age groups and settings, and the applied anatomy and physiology that explain the symptoms. It then describes the pathophysiology of fluid loss, bacterial translocation, closed loops and strangulation, and turns these into clinical signs. Investigation is covered with emphasis on interpreting the plain abdominal film (still the first image in most Nigerian hospitals), ultrasound, computed tomography and the water-soluble contrast challenge. Management is laid out as an algorithm: resuscitation, decision-making, non-operative care, and the indications for and conduct of surgery, followed by the specific causes (adhesions, hernia, malignancy, volvulus, intussusception, gallstone ileus and others), functional obstruction, complications, prognosis, special groups, and practice where computed tomography, intensive care and stents are scarce. Paediatric surgical causes and the detailed management of hernias and colorectal cancer have their own articles; here they are covered as far as they present as intestinal obstruction.`,

  learningObjectives: [
    'Define intestinal obstruction and classify it by mechanism, site, completeness, onset and the state of the blood supply (simple, closed-loop and strangulated).',
    'List the common causes of small and large bowel obstruction in adults and children, and explain how the pattern differs between high-income countries and Nigerian practice.',
    'Explain the pathophysiology of fluid and electrolyte loss, bowel distension, bacterial translocation, closed-loop obstruction and strangulation, and relate each to the clinical findings.',
    'Take a focused history and perform an examination that localises the obstruction, identifies its likely cause and detects strangulation, including examination of every hernial orifice and a rectal examination.',
    'Interpret plain abdominal radiographs, ultrasound, CT and water-soluble contrast studies in suspected obstruction, recognising the signs of closed loops, volvulus, gallstone ileus and ischaemia.',
    'Resuscitate a patient with intestinal obstruction safely, and apply a structured algorithm to decide between non-operative management and urgent operation.',
    'Describe the operative principles of laparotomy for obstruction, including assessment of bowel viability, resection, anastomosis versus stoma, and the options for obstructing colorectal cancer and sigmoid volvulus.',
    'Distinguish paralytic ileus and acute colonic pseudo-obstruction from mechanical obstruction and outline their management, including the safe use of neostigmine.',
    'Recognise and manage the complications of obstruction and its treatment, and adapt care to children, the elderly, pregnant women and resource-limited settings.',
  ],

  sections: [
    {
      title: 'Definitions and Classification',
      content: `Intestinal obstruction is a failure of intestinal contents to pass aborally, whether because the lumen is physically blocked (mechanical obstruction) or because the bowel has lost its propulsive activity (functional obstruction, often called adynamic or paralytic obstruction). Clinicians classify obstruction along several independent axes, and a complete diagnosis names each of them: for example, "acute, complete, simple, distal small bowel obstruction due to adhesions" or "acute closed-loop large bowel obstruction due to sigmoid volvulus with suspected strangulation".

No single classification is sufficient. The mechanism tells you what might be done to relieve it, the site tells you what symptoms and radiological findings to expect, completeness predicts whether non-operative treatment will work, and the state of the blood supply decides how urgently you must operate.`,
      subsections: [
        {
          title: 'The axes of classification',
          content: `| Axis | Categories | Why it matters |
|---|---|---|
| Mechanism | Mechanical (dynamic) or functional (adynamic) | Mechanical obstruction may need surgery; functional obstruction is treated medically |
| Site | Small bowel (high/proximal or low/distal) or large bowel | Determines the pattern of vomiting, distension and radiological signs |
| Completeness | Complete or partial (incomplete) | Partial obstruction usually settles without operation; complete obstruction often does not |
| Onset | Acute, chronic, or acute on chronic | Chronic obstruction suggests a stricture or tumour; acute suggests adhesions, hernia or volvulus |
| Blood supply | Simple, strangulated | Strangulation is a surgical emergency |
| Loop configuration | Open loop or closed loop | A closed loop strangulates early and cannot be decompressed by a nasogastric tube |`,
        },
        {
          title: 'Mechanical causes by anatomical relation',
          content: `The classic surgical sieve divides mechanical causes according to their relation to the bowel wall. It is useful in examinations and at the bedside because it forces you to consider causes outside the commonest few.

| Relation | Small bowel examples | Large bowel examples |
|---|---|---|
| In the lumen (intraluminal) | Gallstone, bezoar, food bolus, Ascaris lumbricoides bolus, meconium, foreign body | Faecal impaction, meconium plug, foreign body |
| In the wall (intramural) | Crohn stricture, tuberculous stricture, tumour (lymphoma, carcinoid, adenocarcinoma), intussusception, radiation stricture, intestinal atresia | Colorectal carcinoma, diverticular stricture, ischaemic stricture, Hirschsprung disease |
| Outside the wall (extramural) | Adhesions and bands, external and internal hernias, volvulus (midgut, small bowel), extrinsic tumour or abscess | Volvulus (sigmoid, caecal), extrinsic pelvic tumour, carcinomatosis |

Intussusception straddles the categories: the intussusceptum lies in the lumen of the intussuscipiens, but the lead point is usually in the wall.`,
        },
        {
          title: 'Simple, closed-loop and strangulated',
          content: `- **Simple obstruction**: the lumen is blocked at one point and the blood supply is intact. The bowel above distends and can decompress backwards into the stomach, from which a nasogastric tube can aspirate it.
- **Closed-loop obstruction**: a segment of bowel is obstructed at two points, so its contents cannot escape in either direction. Examples are volvulus, a loop trapped in a narrow-necked hernia, a loop caught under a band, and large bowel obstruction with a competent ileocaecal valve (the colon between the valve and the tumour becomes a closed loop).
- **Strangulated obstruction**: the blood supply of the obstructed segment is compromised. Venous return is impaired first, then arterial inflow, and without relief the bowel becomes gangrenous and perforates.

Strangulation is most often caused by external compression of the mesentery (a hernial neck, a band, a twist) and is therefore commonest in closed loops. It can occur without complete luminal obstruction: in a Richter hernia only part of the circumference of the bowel wall is trapped, so the patient may strangulate and perforate with few obstructive symptoms.`,
        },
        {
          title: 'Functional obstruction',
          content: `- **Paralytic (adynamic) ileus**: generalised failure of peristalsis, most often after abdominal surgery, and also with peritonitis, retroperitoneal haematoma, hypokalaemia, uraemia, sepsis and drugs such as opioids.
- **Acute colonic pseudo-obstruction (Ogilvie syndrome)**: massive colonic dilatation without a mechanical cause, typically in elderly, bedridden, medically ill or postoperative patients.
- **Chronic intestinal pseudo-obstruction**: a rare, recurrent condition due to visceral myopathy or neuropathy, primary or secondary (systemic sclerosis, diabetes, amyloidosis).
- **Mesenteric ischaemia** can present as a functional obstruction, because ischaemic bowel stops contracting; it is discussed in its own article.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Causes',
      content: `Intestinal obstruction accounts for a large share of emergency surgical admissions and emergency laparotomies worldwide. Small bowel obstruction is considerably more common than large bowel obstruction, which is usually quoted as being responsible for roughly a fifth to a quarter of cases in Western series, although the proportion is higher in regions where sigmoid volvulus is common.

The causes depend on age, on the population's history of abdominal surgery, and on how promptly hernias and cancers are treated. Memorising "adhesions are the commonest cause" is not enough for practice in Nigeria; you must know the local pattern and why it differs.`,
      subsections: [
        {
          title: 'Small bowel obstruction',
          content: `- **Adhesions** cause the majority of small bowel obstruction in high-income countries. Almost any intraperitoneal operation can produce them; pelvic and lower abdominal operations (colorectal surgery, gynaecological surgery, appendicectomy, caesarean section) carry a particular risk. The landmark SCAR study (Ellis and colleagues, Lancet 1999) showed that adhesion-related readmissions after abdominal and pelvic surgery are a major and lifelong burden.
- **External hernias** (inguinal, femoral, umbilical, paraumbilical and incisional) are the second commonest cause in high-income countries and have traditionally been the leading cause in many Nigerian and other West African series. Large, long-standing inguino-scrotal hernias in men are common in our practice, and many present only when they obstruct.
- **Malignancy**: primary small bowel tumours are rare; obstruction is more often due to extrinsic compression or peritoneal carcinomatosis from ovarian, gastric, colorectal or pancreatic cancer.
- **Inflammatory strictures**: Crohn disease is less common in Nigeria than in Europe, but abdominal tuberculosis is an important cause of ileocaecal stricture and adhesive obstruction in Africa and South Asia, and is often associated with HIV infection.
- **Others**: gallstone ileus (elderly women), bezoars (after gastric surgery, in children and in people with psychiatric illness), Ascaris lumbricoides bolus (children in endemic areas), intussusception, internal hernias (after gastric bypass), radiation enteritis and small bowel volvulus.`,
        },
        {
          title: 'Large bowel obstruction',
          content: `- **Colorectal carcinoma** is the commonest cause of large bowel obstruction in most of the world. Left-sided and rectosigmoid tumours obstruct more often than right-sided tumours because the left colon is narrower, its contents are more solid, and tumours there tend to be annular. In Nigeria, colorectal cancer frequently presents late, and obstruction may be the first presentation; a younger age profile than in Western series has been reported repeatedly from Nigerian centres.
- **Sigmoid volvulus** is the second commonest cause in many series and, in parts of Africa, may rival or exceed cancer. It is associated with a long, redundant sigmoid on a narrow mesenteric base, a high-fibre diet, chronic constipation, old age, institutional care, neuropsychiatric disease and Chagas disease in South America.
- **Diverticular stricture** is a common cause in Western populations and less common in Nigerian practice.
- **Others**: caecal volvulus, faecal impaction (elderly, immobile, opioid users), ischaemic or anastomotic stricture, extrinsic pelvic tumours and ileosigmoid knotting.`,
        },
        {
          title: 'Causes by age group',
          content: `| Age group | Common causes |
|---|---|
| Neonate | Intestinal atresia, malrotation with midgut volvulus, meconium ileus, Hirschsprung disease, anorectal malformation |
| Infant and young child | Intussusception (commonest between about 3 months and 2 years), obstructed inguinal hernia, Hirschsprung disease, Ascaris bolus in endemic areas |
| Older child and adolescent | Adhesions after previous surgery (including for typhoid perforation or appendicitis), Ascaris bolus, intussusception with a lead point, obstructed hernia |
| Young and middle-aged adult | Obstructed hernia, adhesions, abdominal tuberculosis, Crohn disease |
| Elderly | Colorectal cancer, sigmoid volvulus, adhesions, femoral hernia (women), gallstone ileus, faecal impaction, pseudo-obstruction |`,
        },
      ],
    },
    {
      title: 'Applied Anatomy and Physiology',
      content: `The small intestine is about 6–7 metres long in the adult. The jejunum makes up the proximal two-fifths and the ileum the distal three-fifths. The jejunum is wider, thicker-walled and redder, with tall, closely packed circular folds (valvulae conniventes or plicae circulares) that cross the whole width of the lumen; its mesentery has few arterial arcades and long vasa recta. The ileum is narrower, with fewer and lower folds, more arcades and shorter vasa recta. The whole small bowel is suspended on a mesentery with a root about 15 cm long, which runs obliquely from the duodenojejunal flexure, left of the second lumbar vertebra, to the right sacroiliac joint. This mobility is what allows small bowel loops to twist, herniate and become trapped under bands.

The colon is about 1.5 metres long. The caecum is its widest part and the sigmoid its narrowest. Its outer longitudinal muscle is gathered into three taeniae coli, which produce haustra; the haustral folds do not cross the whole width of the lumen. The caecum, transverse colon and sigmoid colon are intraperitoneal and mobile; the ascending and descending colon are usually fixed retroperitoneally. A mobile caecum (failure of fixation) predisposes to caecal volvulus, and a long sigmoid on a narrow mesentery predisposes to sigmoid volvulus.`,
      subsections: [
        {
          title: 'Fluid handling by the gut',
          content: `Each day roughly 8–9 litres of fluid enter the upper gastrointestinal tract: about 2 litres of oral intake plus saliva, gastric juice, bile, pancreatic juice and small bowel secretions. Almost all of this is reabsorbed, mainly in the small bowel, with the colon absorbing most of the remainder, so that only 100–200 mL leaves in the stool. When the bowel is obstructed, this enormous circulation is interrupted. Secretion continues and absorption fails, so fluid sequestrates in the lumen and in the bowel wall, and is lost by vomiting. This explains why patients with obstruction become profoundly hypovolaemic even before they have vomited much.

| Secretion | Approximate daily volume | Main electrolyte features |
|---|---|---|
| Saliva | 1–1.5 litres | Hypotonic, relatively rich in potassium |
| Gastric juice | 1.5–2.5 litres | Hydrogen and chloride ions; loss causes hypochloraemic alkalosis |
| Bile | 0.5–1 litre | Sodium and bicarbonate rich |
| Pancreatic juice | 1–1.5 litres | Bicarbonate rich; loss causes acidosis |
| Small bowel secretion | 1–2 litres | Isotonic, sodium and bicarbonate rich |`,
        },
        {
          title: 'Motility and the ileocaecal valve',
          content: `Small bowel peristalsis is coordinated by the enteric nervous system and modulated by autonomic input; the migrating motor complex sweeps the small bowel during fasting. When the lumen is obstructed, the bowel above contracts more strongly and more frequently in an attempt to overcome the block. This produces the colicky pain and the high-pitched, tinkling or rushing bowel sounds of early mechanical obstruction. With time and distension the muscle fatigues, contractions become weaker, and eventually the bowel falls silent.

The ileocaecal valve is competent in a substantial proportion of people. When the colon is obstructed distally and the valve is competent, gas and fluid entering the colon from the ileum cannot reflux back, so the colon between the valve and the obstruction becomes a closed loop. The caecum, being the widest segment, experiences the highest wall tension (the law of Laplace: wall tension is proportional to pressure multiplied by radius), and it is the caecum that splits and perforates. When the valve is incompetent, the small bowel also distends, the colon decompresses backwards, and the patient vomits earlier but the risk of caecal perforation is lower.`,
        },
      ],
    },
    {
      title: 'Pathophysiology',
      content: `The pathophysiology of obstruction is a cascade: luminal distension leads to fluid sequestration, venous congestion, mucosal injury, bacterial overgrowth and translocation, and finally, if unrelieved, ischaemia, necrosis and perforation. Each step has a clinical correlate, and good management interrupts the cascade as early as possible.`,
      subsections: [
        {
          title: 'Distension and its causes',
          content: `The bowel above an obstruction distends with gas and fluid. Most of the gas is swallowed air (largely nitrogen, which is poorly absorbed); a smaller part comes from bacterial fermentation and diffusion from the blood. The fluid is the accumulated, unabsorbed secretions described above. As intraluminal pressure rises, the bowel wall becomes oedematous, its absorptive function fails further, and it begins to secrete fluid into the lumen, a vicious circle.

Distension has consequences beyond the abdomen. It splints the diaphragm, reducing lung volumes and predisposing to basal atelectasis and pneumonia; it raises intra-abdominal pressure and can produce abdominal compartment syndrome with oliguria and raised airway pressures; and it increases the risk of aspiration of vomit, which remains a cause of death in these patients, particularly at induction of anaesthesia.`,
        },
        {
          title: 'Fluid, electrolyte and acid–base changes',
          content: `Fluid is lost by three routes: vomiting, sequestration in the bowel lumen, and oedema of the bowel wall and mesentery with transudation into the peritoneal cavity (third-space loss). The losses are largely isotonic extracellular fluid, so the patient becomes hypovolaemic with haemoconcentration, raised urea and creatinine (prerenal acute kidney injury), and oliguria. Several litres may be lost in established distal obstruction.

The acid–base picture depends on the level and on the stage:
- In **proximal obstruction** (including gastric outlet obstruction), vomiting of gastric juice loses hydrogen and chloride ions, producing hypochloraemic, hypokalaemic metabolic alkalosis. Renal compensation for volume depletion (aldosterone-driven sodium retention in exchange for potassium and hydrogen ions) worsens the alkalosis and the hypokalaemia and may produce a paradoxically acid urine.
- In **distal obstruction**, the losses are of mixed intestinal fluid and the acid–base disturbance is less predictable.
- In **strangulation or established hypovolaemia**, poor tissue perfusion and ischaemic bowel generate lactate, and metabolic acidosis dominates whatever the level.

Hypokalaemia is common and itself impairs smooth muscle function, worsening ileus.`,
        },
        {
          title: 'Bacterial overgrowth and translocation',
          content: `Stasis allows the normally sparse bacterial flora of the small bowel to multiply and to take on a colonic composition. The faeculent vomit of established distal obstruction reflects this overgrowth rather than true faecal reflux. When the mucosal barrier is damaged by distension and ischaemia, bacteria and endotoxin cross into mesenteric lymph nodes, the portal circulation and the peritoneal cavity. This translocation contributes to the systemic inflammatory response and sepsis seen even before frank perforation, and explains why antibiotics are given when strangulation is suspected and before any operation for obstruction.`,
        },
        {
          title: 'Closed loops and strangulation',
          content: `In a closed loop, secretion into the isolated segment continues while nothing escapes, so intraluminal pressure rises quickly. When the pressure exceeds venous pressure, venous outflow fails; the wall becomes congested, oedematous and dark, and blood-stained fluid leaks into the lumen and the peritoneal cavity. When the pressure, or the external constriction of the mesentery, exceeds arterial pressure, arterial inflow fails and infarction follows. The mucosa, which has the highest metabolic demand, dies first; the serosa may look deceptively healthy while the mucosa is already necrotic.

The sequence in a strangulated hernia or volvulus is therefore:
1. Venous occlusion with congestion and oedema.
2. Extravasation of blood into the wall and lumen, with a blood-stained peritoneal or hernial sac fluid.
3. Arterial occlusion with mucosal and then full-thickness necrosis.
4. Loss of the mucosal barrier with translocation of bacteria and toxins.
5. Perforation, faecal or bacterial peritonitis, septic shock and multiple organ failure.

Strangulation may develop within hours in a closed loop. This is why closed-loop obstruction is managed as a surgical emergency and is never treated with a prolonged trial of nasogastric decompression: the tube cannot decompress a loop that is closed at both ends.`,
        },
      ],
    },
    {
      title: 'Clinical Features',
      content: `The four cardinal features of intestinal obstruction are colicky abdominal pain, vomiting, abdominal distension and absolute constipation (failure to pass faeces or flatus). Their timing and prominence depend on the level of the obstruction, and the art of the clinical assessment is to use them to localise the obstruction, suggest its cause, and above all to detect strangulation.`,
      subsections: [
        {
          title: 'History',
          content: `- **Pain**: mechanical obstruction produces colicky central abdominal pain in small bowel obstruction (often with short intervals between waves) and colicky lower abdominal pain in large bowel obstruction (often with longer intervals). Pain that becomes constant, severe or localised suggests strangulation or peritonitis. Paralytic ileus is often relatively painless apart from discomfort from distension.
- **Vomiting**: early and profuse in high small bowel obstruction, at first containing gastric contents and then bile; later and less prominent in distal small bowel obstruction, where the vomit becomes faeculent (thick, brown, foul-smelling, from bacterial overgrowth). In large bowel obstruction with a competent ileocaecal valve, vomiting may be late or absent.
- **Distension**: slight in high obstruction, marked and central in distal small bowel obstruction, and marked and flank-predominant in large bowel obstruction. Sigmoid volvulus produces gross, often asymmetrical distension.
- **Constipation**: absolute constipation is an early feature in large bowel obstruction and a late feature in small bowel obstruction, because the bowel distal to a small bowel obstruction may still empty for a day or so. Passage of flatus suggests partial obstruction.

Ask also about previous abdominal or pelvic operations (including caesarean section and surgery for typhoid perforation), known hernias and whether they have recently become painful or irreducible, change in bowel habit, rectal bleeding, weight loss and anaemia (colorectal cancer), previous similar episodes (volvulus, adhesions), tuberculosis contacts, cough or HIV status, gallstone symptoms, medications (opioids, anticholinergics, calcium channel blockers), and comorbidities that affect fitness for surgery.`,
        },
        {
          title: 'Examination',
          content: `1. General: assess hydration and perfusion (dry mucous membranes, reduced skin turgor, tachycardia, hypotension, cool peripheries, prolonged capillary refill, oliguria), temperature, pallor and jaundice. Cachexia suggests malignancy or tuberculosis.
2. Inspection of the abdomen: distension, scars of previous surgery, visible peristalsis (in thin patients with chronic obstruction), and a visibly asymmetric distension in volvulus.
3. Hernial orifices: examine the inguinal, femoral, umbilical, paraumbilical, epigastric and incisional sites in every patient, with the patient lying flat. A small femoral hernia in an obese elderly woman is easily missed and may contain a Richter knuckle of strangulated bowel.
4. Palpation: tenderness, guarding and rebound, and any mass (tumour, intussusception, inflammatory mass, distended loop). Generalised mild tenderness is common in simple obstruction; focal tenderness, guarding or rebound suggests strangulation or perforation.
5. Percussion: a tympanitic note confirms gaseous distension; shifting dullness suggests ascites or free fluid.
6. Auscultation: high-pitched, tinkling or rushing sounds in early mechanical obstruction; a silent abdomen in ileus, late obstruction or peritonitis. A succussion splash may be present.
7. Digital rectal examination: an empty rectum, a palpable rectal tumour, blood or mucus (intussusception, ischaemia, cancer), faecal impaction, or a mass in the rectovesical or rectouterine pouch.`,
        },
        {
          title: 'Small versus large bowel obstruction',
          content: `| Feature | High small bowel | Low small bowel | Large bowel |
|---|---|---|---|
| Onset | Acute | Acute or subacute | Often gradual (cancer) or acute (volvulus) |
| Pain | Central colic, frequent | Central colic | Lower abdominal colic, less frequent |
| Vomiting | Early, profuse, bilious | Later, may be faeculent | Late or absent |
| Distension | Minimal | Moderate to marked, central | Marked, flanks and upper abdomen |
| Constipation | Late | Intermediate | Early and absolute |
| Dehydration | Rapid and severe | Moderate | Slower |
| Metabolic picture | Hypochloraemic alkalosis | Variable | Variable; acidosis if ischaemic |`,
        },
        {
          title: 'Differential diagnosis',
          content: `Several acute abdominal conditions mimic obstruction, either because they cause vomiting and distension or because they produce a secondary ileus. Each must be considered before a patient is committed to "drip and suck" or to laparotomy.

| Condition | Features that point to it | Key test |
|---|---|---|
| Paralytic ileus | Recent surgery, sepsis, hypokalaemia or opioids; little colic; silent abdomen; gas down to the rectum | Electrolytes, plain film, CT for a cause |
| Acute pancreatitis | Epigastric pain radiating to the back, alcohol or gallstones, local ileus ("sentinel loop") | Serum lipase or amylase more than three times normal; CT if doubt |
| Acute mesenteric ischaemia | Elderly, atrial fibrillation or vascular disease; pain out of proportion to signs; rising lactate | CT angiography |
| Perforated viscus with peritonitis | Sudden onset, board-like rigidity, absent bowel sounds | Erect chest film for free gas; CT |
| Acute colonic pseudo-obstruction | Elderly, bedridden or postoperative; painless massive colonic distension | CT or water-soluble contrast enema |
| Gastric outlet obstruction | Non-bilious projectile vomiting, succussion splash, little distension | Endoscopy |
| Renal or biliary colic, pyelonephritis | Loin or right upper quadrant pain, urinary symptoms; reflex ileus | Urinalysis, ultrasound |
| Diabetic ketoacidosis, uraemia, hypercalcaemia | Metabolic history; vomiting with abdominal pain and ileus | Glucose, ketones, blood gas, urea, calcium |
| Retroperitoneal haematoma, ruptured aortic aneurysm | Anticoagulation, trauma, back pain, shock | CT if stable; immediate surgery if not |
| Inferior myocardial infarction, basal pneumonia | Epigastric pain with vomiting, cardiorespiratory signs | ECG, troponin, chest film |

The rule is not to accept a diagnosis of "ileus" until a mechanical cause has been actively excluded, and not to accept a diagnosis of mechanical obstruction in an atypical patient until the medical mimics have been considered.`,
        },
        {
          title: 'Recognising strangulation',
          content: `No single clinical sign reliably confirms or excludes strangulation, and experienced surgeons miss it if they rely on any one feature. The following should raise strong suspicion, and the more of them are present, the stronger the case for urgent operation:

- Pain that changes from colicky to constant, or is out of proportion to the signs
- Fever and a tachycardia that persists or worsens despite fluid resuscitation
- Localised tenderness, guarding or rebound tenderness, or a tender, tense, irreducible hernia (often with overlying erythema)
- Shock out of proportion to the estimated fluid losses
- Rising white cell count, raised lactate or metabolic acidosis
- Blood-stained nasogastric aspirate or rectal blood
- CT signs of ischaemia (reduced wall enhancement, mesenteric oedema, free fluid, pneumatosis)

The absence of these features does not exclude strangulation, particularly in the elderly, the immunosuppressed and patients who have received opioids or steroids. Repeated examination by the same senior clinician over a few hours is one of the most valuable tools available.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations in intestinal obstruction have four purposes: to confirm the diagnosis, to locate the obstruction, to identify its cause, and to detect complications (strangulation, perforation and metabolic derangement) and fitness for anaesthesia. Resuscitation must never wait for imaging. Bloods are drawn when the cannula is inserted, and the patient goes to radiology only when safe to do so.`,
      subsections: [
        {
          title: 'Laboratory tests',
          content: `| Test | Typical finding | Interpretation |
|---|---|---|
| Full blood count | Raised haematocrit; leucocytosis | Haemoconcentration from dehydration; leucocytosis is non-specific but a marked or rising count suggests strangulation |
| Haemoglobin | Low | Chronic blood loss from colorectal cancer; baseline before operation |
| Urea, creatinine, electrolytes | Raised urea and creatinine; low potassium, chloride, sodium | Prerenal acute kidney injury; guides electrolyte replacement |
| Venous or arterial blood gas | Alkalosis or acidosis; raised lactate | Acidosis and raised lactate suggest ischaemia or shock, but a normal lactate does not exclude early strangulation |
| Serum amylase or lipase | Mild elevation possible | Excludes pancreatitis as a mimic; mild rises occur in obstruction and ischaemia |
| C-reactive protein | Raised | Non-specific; trends are more useful than a single value |
| Group and save or crossmatch | – | Required before operation |
| Clotting, glucose, liver tests | Variable | Fitness for anaesthesia; jaundice or abnormal liver tests may suggest metastases or gallstone disease |
| HIV, sputum or GeneXpert | When indicated | Suspected abdominal tuberculosis |
| Pregnancy test | In women of reproductive age | Affects imaging and anaesthetic decisions |`,
        },
        {
          title: 'Plain abdominal radiograph',
          content: `The supine abdominal film remains the first image in many Nigerian hospitals and, read carefully, gives a great deal of information. An erect chest radiograph should be taken at the same time to look for free subdiaphragmatic gas (perforation) and aspiration. Erect abdominal films show air–fluid levels but add little to the supine film and are no longer routine in many centres.

A useful rule is "3–6–9": the small bowel should normally be less than 3 cm in diameter, the colon less than 6 cm and the caecum less than 9 cm.

| Feature | Small bowel | Large bowel |
|---|---|---|
| Position of dilated loops | Central | Peripheral, framing the abdomen |
| Folds | Valvulae conniventes cross the full width ("stacked coins", "ladder") | Haustra do not cross the full width; spaced further apart |
| Number of loops | Many | Few |
| Diameter | Usually under 5 cm | Often over 6 cm; caecum may exceed 9 cm |
| Content | Gas and fluid; may be gasless if fully fluid-filled | Gas and faeces |

Other important signs:
- **Absence of gas in the colon and rectum** with dilated small bowel indicates complete small bowel obstruction.
- **String of beads sign** on an erect film: small bubbles trapped between the folds of fluid-filled small bowel.
- **Coffee bean (bent inner tube) sign**: a hugely dilated, inverted U-shaped loop arising from the pelvis and pointing towards the right upper quadrant, typical of sigmoid volvulus.
- **Caecal volvulus**: a dilated caecum displaced to the left upper or mid abdomen, often with dilated small bowel and an empty distal colon.
- **Rigler triad** of gallstone ileus: small bowel obstruction, gas in the biliary tree (pneumobilia) and an ectopic, often radio-opaque gallstone, usually in the right iliac fossa.
- **Gas in the hernial sac** below the inguinal ligament.
- **Signs of perforation**: free gas outlining both sides of the bowel wall (Rigler sign) or the falciform ligament.
- **Pneumatosis intestinalis and portal venous gas** suggest established ischaemia.
- In paralytic ileus, gas is distributed throughout the small and large bowel down to the rectum.

A normal plain film does not exclude obstruction, particularly a high or a closed-loop obstruction, in which the loops may be fluid-filled and invisible.`,
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis is the investigation of choice where it is available, and the Bologna (World Society of Emergency Surgery) guidelines recommend it when the diagnosis or management of adhesive obstruction is uncertain. Its sensitivity for high-grade obstruction is high. CT answers the key questions:

- **Is there obstruction, and where?** The transition point, where dilated bowel meets collapsed bowel, is identified.
- **What is the cause?** Hernia, tumour, intussusception (target sign), gallstone, bezoar, or adhesions (diagnosed when a transition point is present without any other cause).
- **Is there a closed loop?** A radial or U-shaped arrangement of dilated, fluid-filled loops with converging mesenteric vessels, two adjacent transition points, or the whirl sign of twisted mesentery.
- **Is there ischaemia?** Reduced or absent mural enhancement, bowel wall thickening, mesenteric oedema or haziness, free fluid, pneumatosis, and portal or mesenteric venous gas.
- **Is it complete?** The small bowel faeces sign (particulate, faeces-like content in dilated small bowel just proximal to the transition point) indicates prolonged stasis and usually a high-grade obstruction.

Intravenous contrast is important for assessing perfusion. In acute kidney injury, the risk of contrast nephropathy is usually outweighed by the benefit of an accurate diagnosis once resuscitation has started; discuss with the radiologist rather than abandoning the scan.`,
        },
        {
          title: 'Ultrasound',
          content: `Point-of-care and departmental ultrasound are widely available, cheap and free of radiation, which makes them particularly useful in Nigeria, in pregnancy and in children. Findings of small bowel obstruction include fluid-filled small bowel loops more than about 2.5 cm in diameter, "to-and-fro" or swirling peristalsis of the contents in mechanical obstruction (versus a still, aperistaltic bowel in ileus), visible valvulae conniventes ("keyboard sign"), free fluid between loops, and thickened, aperistaltic walls when ischaemia is developing. Ultrasound is the first-line test for intussusception in children (target or doughnut sign in transverse section, pseudokidney sign in longitudinal section) and can show an Ascaris bolus, a hernia and its contents, or a mass. Its accuracy depends on the operator and is reduced by gas-filled loops.`,
        },
        {
          title: 'Contrast studies and endoscopy',
          content: `- **Water-soluble contrast challenge (Gastrografin, diatrizoate)** in adhesive small bowel obstruction: after initial decompression, typically 50–150 mL is given orally or by nasogastric tube and an abdominal film is taken after a set interval, commonly 8–24 hours. Contrast reaching the colon predicts that the obstruction will resolve without operation, with high accuracy; failure of contrast to reach the colon by 24 hours predicts the need for operation. The hyperosmolar contrast also appears to have a modest therapeutic effect, shortening hospital stay. It must not be used when there are signs of strangulation, and aspiration of hyperosmolar contrast can cause severe pneumonitis.
- **Water-soluble contrast enema** distinguishes mechanical large bowel obstruction from pseudo-obstruction where CT is unavailable, and shows the bird beak sign of sigmoid volvulus. Barium should not be used when perforation is possible.
- **Flexible sigmoidoscopy** is both diagnostic and therapeutic in sigmoid volvulus, and permits biopsy of an obstructing rectosigmoid tumour.
- **Colonoscopy** is used for decompression in acute colonic pseudo-obstruction and for assessment of the proximal colon before elective resection.`,
        },
      ],
    },
    {
      title: 'Initial Assessment and Resuscitation',
      content: `Every patient with suspected obstruction is managed in parallel streams: resuscitation, diagnosis and decision-making. The traditional phrase "drip and suck" summarises the core of resuscitation, but it is a starting point, not a management plan. It must be accompanied by a clear decision, made by a senior surgeon and documented, about whether the patient needs an operation and when.`,
      subsections: [
        {
          title: 'The first hour',
          content: `1. Assess airway, breathing and circulation. Sit the vomiting patient up, give oxygen if hypoxaemic, and be alert to aspiration.
2. Insert two large-bore intravenous cannulae and send blood for full blood count, urea and electrolytes, creatinine, glucose, blood gas with lactate, group and save, and clotting.
3. Begin fluid resuscitation with a balanced crystalloid (Hartmann solution or Ringer lactate) or 0.9% sodium chloride. In hypotensive adults, give boluses of 500 mL over about 15 minutes and reassess after each; most patients with established obstruction need several litres over the first hours.
4. Insert a wide-bore nasogastric tube on free drainage with regular aspiration. It decompresses the stomach, reduces vomiting and the risk of aspiration, and allows the losses to be measured and replaced.
5. Insert a urinary catheter and record hourly urine output, aiming for at least 0.5 mL/kg/hour in adults.
6. Give analgesia. Intravenous opioids titrated to effect are appropriate; analgesia does not mask the signs of peritonitis enough to justify withholding it.
7. Correct electrolytes. Potassium is added once urine output is established; in most units peripheral infusion is limited to about 10 mmol per hour, and faster replacement requires central access and cardiac monitoring, according to local policy.
8. Give antiemetics as needed, and begin venous thromboembolism prophylaxis (mechanical, and pharmacological when there is no contraindication and no immediate operation).
9. Start broad-spectrum intravenous antibiotics if strangulation, perforation or sepsis is suspected, and before any operation (for example a cephalosporin with metronidazole, or co-amoxiclav, according to local guidance).
10. Keep the patient nil by mouth, and obtain senior review and the appropriate imaging.`,
        },
        {
          title: 'Monitoring a patient under observation',
          content: `Non-operative management is active management. It requires a written plan with defined observations and review times:
- Four-hourly or more frequent vital signs, using an early warning score, with escalation criteria written in the notes
- Hourly urine output and a fluid balance chart recording nasogastric losses, which are replaced volume for volume with crystalloid containing potassium, in addition to maintenance fluid
- Daily, or more frequent, urea and electrolytes; repeat lactate if there is any concern
- Repeated abdominal examination, ideally by the same senior clinician
- A planned decision time: if the obstruction has not resolved within the agreed period, or the patient deteriorates at any point, the plan changes to operation

Signs that the obstruction is resolving include reduced nasogastric output, less distension and pain, and passage of flatus or stool. Signs that it is not include persistent high aspirates, rising tachycardia, new tenderness, fever, rising white cell count or lactate, and failure of contrast to reach the colon.`,
        },
        {
          title: 'Deciding: operate now, soon, or observe',
          content: `| Category | Typical situations | Action |
|---|---|---|
| Immediate operation (after rapid resuscitation) | Peritonitis, suspected strangulation or perforation, closed-loop obstruction, strangulated hernia, sigmoid volvulus with gangrene, caecal volvulus | Operate as soon as resuscitation allows, ideally within hours; do not delay for further imaging if the clinical picture is clear |
| Early operation (within about 24 hours) | Obstruction with a clear surgical cause that will not resolve: obstructing colorectal cancer, irreducible but viable hernia, gallstone ileus, adult intussusception, virgin abdomen without a clear cause | Resuscitate, optimise and operate on the next available list |
| Trial of non-operative management | Adhesive small bowel obstruction without signs of strangulation, partial obstruction, early postoperative obstruction, inflammatory stricture, carcinomatosis in selected patients, paralytic ileus, pseudo-obstruction | Drip and suck with active monitoring, water-soluble contrast challenge, and a fixed time limit |`,
        },
      ],
    },
    {
      title: 'Adhesive Small Bowel Obstruction',
      content: `Adhesions are bands of fibrous tissue that form between peritoneal surfaces after injury, most commonly surgery but also infection (peritonitis, pelvic inflammatory disease, tuberculosis), radiotherapy and endometriosis. They form when injured peritoneum lays down fibrin that is not broken down by the normal fibrinolytic activity of the mesothelium; the fibrin is then organised into vascularised fibrous tissue. Most patients who have had a laparotomy develop some adhesions, but only a minority ever obstruct. Obstruction may follow within weeks of an operation or decades later.

Adhesive small bowel obstruction is the classic condition in which non-operative management succeeds in most patients, and the Bologna guidelines of the World Society of Emergency Surgery (most recently updated in 2017, published 2018) provide an evidence-based framework.`,
      subsections: [
        {
          title: 'Non-operative management',
          content: `In the absence of signs of strangulation, peritonitis or a closed loop, patients with adhesive obstruction are managed with fluid resuscitation, nasogastric decompression, electrolyte correction and analgesia, as described above. Most episodes of partial obstruction resolve within 24–48 hours.

The water-soluble contrast challenge is the key tool:
1. Once the patient is resuscitated and the stomach decompressed, give the contrast orally or via the nasogastric tube (spigot or clamp the tube for a period afterwards, according to local protocol).
2. Take a plain abdominal film after the agreed interval, commonly 8–24 hours.
3. If contrast has reached the colon, the obstruction is very likely to resolve; start oral fluids and diet as tolerated.
4. If contrast has not reached the colon by 24 hours, non-operative management is likely to fail and operation should be planned.

The Bologna guidelines suggest that, without signs of strangulation, non-operative management can generally be continued for up to about 72 hours, and that prolonged observation beyond this increases the risk of complications and death without increasing the chance of avoiding surgery. Patients who have not resolved within 72 hours should, in general, have an operation. Delay is particularly hazardous in the elderly and in those whose bowel may already be compromised.`,
        },
        {
          title: 'Operation for adhesive obstruction',
          content: `The aims are to relieve the obstruction, assess the viability of the bowel, resect non-viable bowel, and avoid unnecessary enterotomies.

- **Open approach**: a midline laparotomy, usually through or near the old scar, with careful entry because bowel may be adherent to the underside of the wound. The collapsed bowel distal to the obstruction is identified and followed proximally to the transition point, where the causative band or adhesion is divided. It is often easier to start at the caecum and work backwards along the collapsed ileum than to start among the dilated loops.
- **Laparoscopic adhesiolysis** is an option in selected patients, particularly those with a single band, a first episode, few previous operations and moderate distension, operated on by a surgeon experienced in the technique. It is associated with shorter stay, but conversion is common and the risk of unrecognised enterotomy must be respected.
- It is not necessary to divide every adhesion in the abdomen; only those causing the obstruction need release. Extensive adhesiolysis increases the risk of enterotomy and of further adhesions.
- Enterotomies are repaired transversely in two layers or with a single layer of interrupted sutures; full-thickness or serosal injuries must be looked for systematically by running the whole bowel before closure.
- Resection with primary anastomosis is performed for non-viable or severely damaged bowel.
- Retrograde milking of small bowel contents towards the stomach for aspiration by the anaesthetist, or decompression through an enterotomy, can make closure easier but must be done gently.`,
        },
        {
          title: 'Prevention and recurrence',
          content: `Recurrence is common after both non-operative and operative management of adhesive obstruction, and it rises with each episode. Prevention begins at the first operation: gentle tissue handling, meticulous haemostasis, avoiding unnecessary peritoneal trauma and foreign material, use of powder-free gloves, minimal access surgery where appropriate, and covering the bowel with omentum before closure. Adhesion barriers (for example hyaluronate–carboxymethylcellulose membranes) reduce adhesion formation in some settings, but their effect on clinically important obstruction is less certain and they are not routinely available in most Nigerian hospitals.`,
        },
      ],
    },
    {
      title: 'Other Causes of Small Bowel Obstruction',
      content: `Many causes of small bowel obstruction will not resolve without operation, and treating them as if they were adhesive obstruction is a common and dangerous error. A useful rule is that obstruction in a patient who has never had an abdominal operation (a "virgin abdomen") is not presumed to be adhesive; it requires a cause, by imaging or at operation.`,
      subsections: [
        {
          title: 'Obstructed and strangulated hernias',
          content: `An obstructed hernia contains bowel that is obstructed but viable; a strangulated hernia contains bowel whose blood supply is compromised. Clinically the hernia is tense, tender and irreducible, often with erythema of the overlying skin, and the patient has the features of small bowel obstruction. Femoral and narrow-necked umbilical and incisional hernias strangulate most readily; long-standing inguino-scrotal hernias are common in Nigerian men and frequently present with obstruction.

Management is resuscitation and urgent operation. Forceful manual reduction (taxis) is dangerous: it may push gangrenous bowel back into the abdomen, or reduce the hernia "en masse" with the constricting neck still in place. At operation, the sac is opened, the contents are inspected, the constricting ring is released, and bowel viability is assessed before reduction. Non-viable bowel is resected. If the hernia reduces spontaneously on induction of anaesthesia before the contents have been inspected, the bowel must still be examined, through the hernial incision or by laparoscopy or laparotomy. Mesh repair in a contaminated field is controversial; many surgeons avoid mesh when bowel has been resected, and guidelines differ.

Remember the Richter hernia, in which only part of the antimesenteric wall is trapped. It may strangulate and perforate with incomplete obstruction and few signs, typically in a femoral hernia in an elderly woman.`,
        },
        {
          title: 'Gallstone ileus',
          content: `Gallstone ileus is mechanical obstruction by a large gallstone (usually more than about 2.5 cm) that has entered the bowel through a cholecysto-enteric fistula, most often cholecystoduodenal. It is a disease of elderly women, often with significant comorbidity. The stone usually impacts in the terminal ileum, the narrowest part of the small bowel. Obstruction may be intermittent ("tumbling" obstruction) as the stone moves.

Diagnosis is by the Rigler triad on plain film or, more reliably, by CT. Treatment is laparotomy or laparoscopy and enterolithotomy: the stone is milked a short distance proximally to healthier bowel and removed through a longitudinal enterotomy, which is closed transversely. The rest of the bowel is searched for further stones. Cholecystectomy and fistula repair at the same operation (one-stage procedure) are usually avoided in frail patients because they add morbidity; they may be considered later if symptoms recur.`,
        },
        {
          title: 'Intussusception in adults',
          content: `Unlike childhood intussusception, which is usually idiopathic, adult intussusception has an identifiable lead point in most cases: a benign or malignant tumour, Meckel diverticulum, polyp, lymphoma or metastasis. Colonic intussusceptions in adults are frequently malignant. Presentation is often subacute with intermittent obstruction. CT shows the target sign. Treatment is surgical resection; non-operative reduction has no role in adults. Many surgeons avoid reducing colonic or ileocolic intussusceptions before resection because of the risk of seeding malignant cells or perforating friable bowel.`,
        },
        {
          title: 'Infective and inflammatory causes',
          content: `- **Abdominal tuberculosis** usually affects the ileocaecal region. It causes obstruction through hypertrophic strictures, matted adhesions and thickened mesentery, and frequently coexists with HIV infection. Chest radiography, ultrasound or CT, ascitic fluid analysis and histology support the diagnosis. Partial obstruction may resolve with antituberculous therapy; complete or recurrent obstruction requires operation (stricturoplasty or limited resection), followed by a full course of antituberculous treatment.
- **Ascaris lumbricoides** bolus obstruction occurs mainly in children in endemic areas, often after anthelminthic treatment that paralyses a heavy worm load. Ultrasound may show the worms. Most cases settle with non-operative management (nasogastric decompression, fluids, and in some protocols hypertonic saline enemas), with anthelminthic treatment given after the obstruction has resolved. Operation (milking the bolus into the colon, or enterotomy) is needed for failure to settle, volvulus, intussusception or perforation.
- **Crohn disease** causes obstruction through inflammatory or fibrotic strictures. Inflammatory obstruction often responds to bowel rest and medical treatment; fibrotic strictures may need stricturoplasty or limited resection, with preservation of bowel length.`,
        },
        {
          title: 'Malignant small bowel obstruction',
          content: `Obstruction from peritoneal carcinomatosis (ovarian, gastric, colorectal and pancreatic cancers) is common in advanced disease and is often at multiple levels. Decisions must be individualised and made with the patient and family, considering prognosis, performance status, the number of sites of obstruction and the patient's wishes. Options include palliative operation (bypass, resection or stoma) in selected patients with a single site and a reasonable prognosis; endoscopic stenting for gastroduodenal or colonic obstruction; a venting gastrostomy; and medical management.

Medical management in palliative care commonly uses an antisecretory drug such as hyoscine butylbromide or octreotide by continuous subcutaneous infusion, an antiemetic, opioid analgesia and, in some protocols, dexamethasone to reduce peritumoural oedema. Doses vary between palliative care guidelines; follow the local palliative care formulary and involve the palliative care team early.`,
        },
      ],
    },
    {
      title: 'Large Bowel Obstruction',
      content: `Large bowel obstruction differs from small bowel obstruction in three practical ways. First, the commonest causes (cancer and volvulus) will not resolve without intervention, so a prolonged trial of observation is rarely appropriate. Second, the risk of caecal perforation in a closed loop with a competent ileocaecal valve demands vigilance: a caecum that is tender, or larger than about 12 cm in diameter, is at high risk of perforation and needs urgent decompression. Third, pseudo-obstruction can mimic mechanical obstruction exactly on clinical and plain film grounds, so mechanical obstruction should be confirmed by CT or contrast enema before laparotomy whenever possible.`,
      subsections: [
        {
          title: 'Obstructing colorectal cancer',
          content: `Patients often give a history of altered bowel habit, rectal bleeding, weight loss and anaemia, followed by days of increasing distension and absolute constipation. CT of the chest, abdomen and pelvis confirms the site and stages the disease. Management depends on the site of the tumour, the condition of the patient and the bowel, the experience of the surgeon and the resources available. The World Society of Emergency Surgery guidelines (2017, published 2018) summarise the evidence.

| Site | Common options | Notes |
|---|---|---|
| Caecum, ascending and transverse colon | Right or extended right hemicolectomy with primary ileocolic anastomosis | Generally safe in a stable patient; end ileostomy with mucous fistula if the patient is unstable or the bowel is poor |
| Left colon and sigmoid | Hartmann procedure (resection, end colostomy, closure of the rectal stump); resection with primary anastomosis, with or without on-table colonic lavage and a defunctioning loop ileostomy; subtotal colectomy with ileorectal or ileosigmoid anastomosis | Hartmann procedure is preferred in unstable patients and with peritonitis; primary anastomosis is reasonable in selected stable patients in experienced hands |
| Rectum | Defunctioning loop colostomy (usually transverse or sigmoid) | Allows staging and neoadjuvant chemoradiotherapy before definitive resection |
| Unresectable or metastatic disease, or very high operative risk | Self-expanding metal stent (palliation), defunctioning stoma, or palliative resection | Stenting avoids a stoma for palliation |

Subtotal colectomy is indicated when the caecum is ischaemic or perforated, or when there are synchronous proximal tumours. Self-expanding metal stents can be used as a bridge to elective surgery in selected left-sided obstructions, allowing resuscitation, staging and a planned one-stage resection; trials (including the UK CReST trial) have shown reduced stoma rates with stenting, but concerns about perforation and oncological outcome mean that guidelines recommend selective use. In most Nigerian hospitals stents are not routinely available, and the choice is between a Hartmann procedure, primary resection with anastomosis, or a defunctioning stoma.`,
        },
        {
          title: 'Sigmoid volvulus',
          content: `In sigmoid volvulus, a long, redundant sigmoid loop twists around its narrow mesenteric axis, usually anticlockwise, producing a closed-loop obstruction. The patient, often an elderly man in our setting, presents with rapid, gross abdominal distension, colicky pain and absolute constipation; vomiting is often late. Many have had previous similar episodes that resolved spontaneously. The plain film shows the coffee bean sign, and a contrast enema shows a bird beak tapering at the point of twist. CT shows the whirl sign of the mesentery.

Management depends on whether the colon is viable:
1. Resuscitate, and look for signs of gangrene or perforation (peritonitis, shock, blood on rectal examination or at endoscopy, fever).
2. If there is no evidence of gangrene, decompress endoscopically with a flexible sigmoidoscope (or a rigid sigmoidoscope where flexible endoscopy is unavailable), with passage of a well-lubricated flatus tube through the point of torsion. A rush of gas and liquid faeces confirms success. The tube is secured and left for a day or two. The mucosa is inspected for ischaemia during the procedure.
3. Because recurrence after decompression alone is common, elective sigmoid colectomy is generally advised during the same admission in patients fit for surgery (ASCRS guidelines, 2016), after bowel preparation where possible.
4. If endoscopic decompression fails, or there are signs of gangrene or perforation, an emergency laparotomy is required. Gangrenous sigmoid is resected, usually with a Hartmann procedure; primary anastomosis is used by some surgeons in selected stable patients with viable bowel.

Non-resectional operations such as sigmoidopexy and mesosigmoidoplasty have been described, particularly in African practice, but recurrence rates are generally higher than after resection.`,
        },
        {
          title: 'Ileosigmoid knotting',
          content: `Ileosigmoid knotting (compound volvulus) occurs when a loop of ileum wraps around the base of the sigmoid colon, or vice versa, producing a double closed-loop obstruction in which both the small and large bowel strangulate rapidly. It is well described in Africa, the Middle East and Asia, and is associated with a long sigmoid, a long small bowel mesentery and a large meal after fasting. Patients present with sudden severe pain, vomiting, distension and early shock. The plain film may show features of both small and large bowel obstruction. Endoscopic decompression is contraindicated and dangerous. The treatment is urgent resuscitation and laparotomy: gangrenous bowel is resected (often without first untying the knot, to avoid releasing toxins and to prevent perforation), and the operation is usually completed with a primary small bowel anastomosis and a Hartmann procedure for the sigmoid. Mortality remains high.`,
        },
        {
          title: 'Caecal volvulus and other causes',
          content: `- **Caecal volvulus** occurs in patients with a mobile caecum and ascending colon. The plain film shows a dilated caecum displaced to the left upper or mid abdomen, often with small bowel dilatation. Endoscopic decompression is rarely successful and is not recommended. Treatment is operation, usually right hemicolectomy; caecopexy alone has a higher recurrence rate.
- **Diverticular stricture** may be indistinguishable from cancer and is usually treated by resection.
- **Faecal impaction** in the elderly and immobile presents with overflow diarrhoea, distension and confusion; it is treated with manual evacuation, enemas and laxatives, followed by prevention.`,
        },
      ],
    },
    {
      title: 'Functional Obstruction: Ileus and Pseudo-obstruction',
      content: `Functional obstruction must always be distinguished from mechanical obstruction, because a laparotomy for pseudo-obstruction adds risk without benefit, while observing a mechanical obstruction mistaken for ileus can be fatal.

| Feature | Paralytic ileus | Mechanical obstruction | Acute colonic pseudo-obstruction |
|---|---|---|---|
| Pain | Mild, discomfort from distension | Colicky, may become constant | Often painless or mild |
| Bowel sounds | Absent or reduced | Hyperactive, tinkling, later absent | Variable, often present |
| Distribution of gas | Small and large bowel, down to rectum | Proximal to transition point | Colon, often maximal in caecum and right colon, with apparent cut-off at splenic flexure |
| Setting | After abdominal surgery, sepsis, electrolyte disturbance, drugs | Hernia, adhesions, tumour, volvulus | Elderly, bedridden, after surgery (orthopaedic, cardiac, caesarean), severe medical illness |
| Treatment | Correct cause, supportive | Resuscitate; often surgery | Correct cause; neostigmine; colonoscopic decompression; surgery if perforation |`,
      subsections: [
        {
          title: 'Postoperative ileus',
          content: `Some degree of ileus is normal after abdominal surgery. Small bowel function returns within about a day, the stomach within a day or two, and the colon within about 2–3 days. Ileus is prolonged by opioids, extensive handling of the bowel, electrolyte disturbance (particularly hypokalaemia, hypomagnesaemia and hyponatraemia), fluid overload, intra-abdominal sepsis, retroperitoneal haematoma and anastomotic leak.

Prolonged ileus beyond about 4–5 days, or ileus that returns after bowel function has started, should prompt a search for a cause, including CT for an anastomotic leak or collection. Early postoperative small bowel obstruction (within the first few weeks) is usually due to fresh adhesions or oedema and often settles with non-operative management, but an internal hernia, a port-site hernia or a technical error must be excluded. Enhanced recovery protocols reduce ileus by limiting opioids, avoiding fluid overload, early feeding and early mobilisation.`,
        },
        {
          title: 'Acute colonic pseudo-obstruction',
          content: `Acute colonic pseudo-obstruction (Ogilvie syndrome) is massive colonic dilatation without mechanical obstruction, thought to result from an imbalance of autonomic innervation of the colon. The caecum may dilate to dangerous diameters, and perforation is the feared complication, with a high mortality.

Management, following the ASCRS guidelines (2016):
1. Exclude mechanical obstruction, usually by CT or water-soluble contrast enema.
2. Supportive care: nil by mouth, nasogastric decompression if vomiting, intravenous fluids, correction of potassium, magnesium and calcium, stop opioids, anticholinergics and calcium channel blockers where possible, treat infection, mobilise, and insert a rectal tube.
3. Monitor caecal diameter with serial plain films and repeated abdominal examination.
4. If there is no improvement after 24–48 hours, or the caecum is very distended, give neostigmine, provided there are no contraindications. Absolute contraindications are mechanical obstruction and perforation; relative contraindications include recent myocardial infarction or acute coronary syndrome, bradycardia, active bronchospasm or severe asthma, pregnancy and significant renal impairment (neostigmine is renally excreted). A standard regimen is 2 mg intravenously over 3–5 minutes with continuous cardiac monitoring, the patient supine, and atropine immediately available for symptomatic bradycardia. The randomised trial by Ponec and colleagues (NEJM 1999) showed rapid decompression in most patients.
5. If neostigmine fails or is contraindicated, colonoscopic decompression with placement of a decompression tube.
6. Operation (caecostomy, or resection if the caecum is ischaemic or perforated) for peritonitis, perforation or failure of all other measures.`,
        },
      ],
    },
    {
      title: 'Operative Principles',
      content: `Laparotomy for obstruction is among the most common emergency operations a general surgeon performs. It is high-risk: patients are often elderly, dehydrated, septic and malnourished. National audits of emergency laparotomy in high-income countries (such as the UK National Emergency Laparotomy Audit) have shown that outcomes improve when patients receive timely operation, consultant-led care, risk assessment and planned postoperative critical care. The same principles apply in Nigeria, even when the resources differ.`,
      subsections: [
        {
          title: 'Preparation and anaesthesia',
          content: `- Obtain informed consent that covers possible resection, stoma formation and the risk of death, and involve the family where the patient wishes.
- Mark a stoma site preoperatively when a stoma is possible, ideally with the stoma nurse; a poorly sited stoma causes years of misery.
- Give prophylactic antibiotics at induction (or continue therapeutic antibiotics), and venous thromboembolism prophylaxis.
- Ensure the nasogastric tube is aspirated before induction. A rapid sequence induction with cricoid pressure, according to anaesthetic practice, is used because of the risk of aspiration.
- Continue resuscitation during the operation, guided by blood pressure, urine output and lactate.`,
        },
        {
          title: 'Conduct of the laparotomy',
          content: `1. Open through a midline incision, entering carefully at a site away from previous scars where possible.
2. Note the nature of any peritoneal fluid: clear straw-coloured fluid is typical of simple obstruction; blood-stained, turbid or foul-smelling fluid suggests strangulation or perforation. Send fluid for culture.
3. Find the transition point by following collapsed bowel proximally from the caecum, or by locating the junction between dilated and collapsed bowel.
4. Relieve the obstruction: divide the band, reduce the hernia, untwist the volvulus, or resect the lesion.
5. Assess the viability of all affected bowel, and run the entire small bowel from the duodenojejunal flexure to the ileocaecal valve, and inspect the colon, to exclude further lesions or injuries.
6. Decompress grossly distended bowel if closure is difficult, by gentle retrograde milking to the nasogastric tube or by a controlled enterotomy and suction.
7. Resect non-viable bowel, then decide between anastomosis and stoma.
8. Wash out contaminated peritoneum, check haemostasis, and close the abdomen with a technique that minimises incisional hernia and burst abdomen (a continuous slowly absorbable suture with a suture length to wound length ratio of at least 4:1 is widely recommended). Consider temporary abdominal closure if the abdomen is too tense to close without causing compartment syndrome.`,
        },
        {
          title: 'Assessing bowel viability',
          content: `| Sign | Viable bowel | Non-viable bowel |
|---|---|---|
| Colour | Pink, returning to pink after release | Black, green or deep purple that does not improve |
| Sheen of serosa | Glistening | Dull, lustreless |
| Peristalsis | Present, or returns after stimulation | Absent |
| Mesenteric pulsation | Palpable at the mesenteric border | Absent |
| Bleeding from cut edge | Bright red bleeding | Dark blood or no bleeding |
| Wall consistency | Firm | Thin, flabby, friable |
| Constriction ring | Recovers | Remains thin, may perforate |

When viability is doubtful after release, wrap the bowel in warm, moist packs for 5–10 minutes, ensure the patient is warm and well oxygenated, and reassess. If doubt remains over a short segment, resect it. If a long segment is doubtful (where resection would leave the patient with short bowel), a planned second-look laparotomy at 24–48 hours allows demarcation; where available, intraoperative indocyanine green fluorescence angiography or Doppler ultrasound can help. Do not resect long lengths of possibly viable small bowel on a first look.`,
        },
        {
          title: 'Anastomosis or stoma',
          content: `Small bowel resection is usually followed by primary anastomosis, which heals well in most circumstances. Colonic anastomoses in the emergency setting carry a higher risk of leak, and the decision is a judgement that weighs the patient's physiology against local factors.

Factors favouring a stoma rather than an anastomosis:
- Haemodynamic instability, need for vasopressors, or severe acidosis
- Faecal peritonitis or gross contamination
- Severe malnutrition, hypoalbuminaemia, immunosuppression or high-dose steroids
- Poorly perfused, oedematous or grossly distended bowel at the planned anastomosis
- An inexperienced operator or limited postoperative monitoring

A damage control approach (resection without anastomosis, temporary closure, resuscitation in critical care, and return to theatre at 24–48 hours for anastomosis or stoma) is used in the most physiologically deranged patients where critical care is available.`,
        },
      ],
    },
    {
      title: 'Complications, Postoperative Care and Prognosis',
      content: `The complications of intestinal obstruction arise from the disease itself, from delayed treatment, and from the operation. Many are predictable and therefore preventable by prompt resuscitation, timely operation and careful postoperative care.`,
      subsections: [
        {
          title: 'Complications of the disease',
          content: `| Complication | Mechanism | Prevention and management |
|---|---|---|
| Hypovolaemic shock and acute kidney injury | Fluid sequestration and vomiting | Early, adequate fluid resuscitation guided by urine output |
| Aspiration pneumonitis | Vomiting with depressed consciousness or at induction | Nasogastric decompression, positioning, rapid sequence induction |
| Strangulation and gangrene | Closed loop or constricted mesentery | Early recognition and operation |
| Perforation and peritonitis | Gangrene, or caecal blow-out in a closed loop | Prevention by timely decompression; emergency laparotomy |
| Sepsis and multiple organ failure | Translocation, peritonitis | Antibiotics, source control, critical care |
| Electrolyte derangement and arrhythmias | Potassium and magnesium loss | Monitoring and replacement |
| Malnutrition | Prolonged starvation | Early nutrition; parenteral nutrition if gut use is delayed |`,
        },
        {
          title: 'Postoperative complications',
          content: `- **Prolonged ileus**: correct electrolytes, minimise opioids, exclude collections and leak.
- **Anastomotic leak**: usually presents on about the fifth to seventh postoperative day with fever, tachycardia, abdominal pain, ileus, rising inflammatory markers or enteric content in a drain. Investigate with CT; manage by resuscitation, antibiotics, and drainage or re-laparotomy with stoma formation, depending on severity.
- **Surgical site infection and burst abdomen**: common after contaminated emergency laparotomy. Wound infections are opened and drained; fascial dehiscence (often heralded by a serosanguineous discharge) requires return to theatre.
- **Intra-abdominal abscess**: percutaneous or open drainage.
- **Enterocutaneous fistula**: managed by the SNAP principles (sepsis control, nutrition, anatomy definition, and a planned procedure), with skin protection and fluid balance.
- **Short bowel syndrome** after extensive resection: careful fluid, electrolyte and nutritional management.
- **Stoma complications**: retraction, necrosis, prolapse, parastomal hernia and high output.
- **Cardiorespiratory complications, venous thromboembolism and delirium**, particularly in the elderly.
- **Recurrent obstruction** from new adhesions.`,
        },
        {
          title: 'Prognosis',
          content: `The outcome of intestinal obstruction depends mainly on the cause, the age and comorbidity of the patient, the presence of strangulation, and the delay between onset and effective treatment. Simple adhesive obstruction that resolves without operation carries a low mortality, although recurrence is common. Mortality rises considerably when strangulation requires resection, when perforation and peritonitis have occurred, in the elderly, and in obstructing malignancy. Late presentation, which is common in Nigeria because of distance, cost, traditional treatment and delay in referral, is a major contributor to the higher mortality reported from many African series. Long-term prognosis in malignant obstruction is determined by the stage of the tumour, and obstructing colorectal cancers tend to be more advanced than those presenting electively.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-limited Practice',
      content: `The principles of managing intestinal obstruction are the same in every patient and every hospital, but their application must be adapted to the person in front of you and to the resources you have.`,
      subsections: [
        {
          title: 'Children',
          content: `Children dehydrate quickly and decompensate late; tachycardia and reduced urine output are more reliable early signs than hypotension, which is a pre-terminal finding. Bilious vomiting in a neonate is malrotation with midgut volvulus until proved otherwise and requires an urgent upper gastrointestinal contrast study or operation, because the whole midgut can be lost within hours. Intussusception classically presents in an infant with episodes of inconsolable crying and drawing up of the legs, vomiting, a sausage-shaped mass and "redcurrant jelly" stool; ultrasound confirms the diagnosis, and hydrostatic or pneumatic reduction is the first-line treatment where available and safe, with operation for failure, peritonitis or a lead point. In Nigerian practice, intussusception frequently presents late, and operative reduction or resection is commonly needed. Fluid resuscitation in children uses weight-based boluses (commonly 10–20 mL/kg of isotonic crystalloid, reassessed after each), according to current paediatric guidelines. These conditions are covered fully in the paediatric surgery articles.`,
        },
        {
          title: 'The elderly',
          content: `Elderly patients present atypically, with less pain, less fever and less tenderness, and may present with confusion alone. Colorectal cancer, volvulus, femoral hernia, gallstone ileus, faecal impaction and pseudo-obstruction are relatively more common. Comorbidities and frailty increase the risks of both operation and delay. Formal risk assessment, discussion of goals of care with the patient and family, and early involvement of senior surgeons, anaesthetists and, where available, geriatricians improve decisions. Frailty is not by itself a reason to withhold surgery from a patient with strangulation, but it should inform frank discussion of likely outcomes.`,
        },
        {
          title: 'Pregnancy',
          content: `Intestinal obstruction in pregnancy is uncommon but dangerous, and its diagnosis is often delayed because nausea, vomiting, constipation and abdominal discomfort are attributed to the pregnancy. Adhesions (often from previous caesarean section) and volvulus (sigmoid or caecal, as the enlarging uterus displaces the bowel) are the commonest causes, with a peak in the third trimester and the puerperium, when the uterus changes size rapidly. Ultrasound and MRI are preferred to CT where they will answer the question, but a necessary CT or plain film should not be withheld, because maternal death or bowel gangrene is a far greater threat to the fetus than the radiation dose. Resuscitate in the left lateral tilt position, involve obstetricians and anaesthetists early, monitor the fetus, and operate when indicated; delay increases both maternal and fetal mortality.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `In many Nigerian hospitals, CT may be unavailable at night or unaffordable, critical care beds are few, stents and laparoscopic equipment are scarce, and patients often present late after attempts at home or traditional treatment. Good outcomes are still achievable by attention to fundamentals:
- Take a careful history and examine every hernial orifice and the rectum; clinical skill replaces much imaging.
- Use the plain abdominal and erect chest films intelligently, and use ultrasound, which is widely available, to show fluid-filled loops, peristalsis, free fluid, intussusception and hernia contents.
- A water-soluble contrast follow-through can be performed with simple radiography and is valuable in adhesive obstruction.
- Measure urine output hourly and keep an accurate fluid balance chart; these require only a catheter, a measuring jug and discipline.
- Do not let lack of CT delay a laparotomy that clinical findings clearly demand.
- Choose the safest operation for the setting: in a septic patient with poor postoperative monitoring, a Hartmann procedure or stoma is often wiser than a colonic anastomosis.
- Plan elective repair of hernias and elective sigmoid colectomy after decompressed volvulus, so that patients do not return as emergencies.
- Health education about early presentation, and community and policy efforts to make elective hernia repair accessible, prevent emergencies upstream.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Intestinal obstruction is classified by mechanism (mechanical or functional), site (small or large bowel), completeness, onset, and the state of the blood supply (simple, closed-loop or strangulated).',
    'Adhesions are the commonest cause of small bowel obstruction in high-income countries; obstructed external hernias have historically been the leading cause in many Nigerian series, with adhesions increasing.',
    'Colorectal cancer is the commonest cause of large bowel obstruction; sigmoid volvulus is especially common in Africa, and ileosigmoid knotting must be recognised because endoscopic decompression is contraindicated.',
    'The four cardinal features are colicky pain, vomiting, distension and absolute constipation; their timing localises the level of obstruction.',
    'Every hernial orifice must be examined, and a rectal examination performed, in every patient with suspected obstruction.',
    'No single sign excludes strangulation: constant pain, persistent tachycardia, fever, localised tenderness, raised lactate and acidosis together demand urgent operation.',
    'A closed-loop obstruction cannot be decompressed by a nasogastric tube and is a surgical emergency.',
    'Resuscitation (intravenous fluids, nasogastric decompression, urinary catheter, electrolyte correction, analgesia) begins immediately and must not wait for imaging.',
    'CT is the investigation of choice where available; on plain films, valvulae conniventes cross the full width of small bowel, haustra do not, and the 3–6–9 rule defines dilatation.',
    'Adhesive small bowel obstruction without strangulation is managed non-operatively with a water-soluble contrast challenge; most settle, and those not resolving by about 72 hours should generally have an operation.',
    'A virgin abdomen with obstruction is not adhesive until proved otherwise; it needs a cause.',
    'A caecum larger than about 12 cm or tender in a closed-loop large bowel obstruction is at high risk of perforation.',
    'Viability is judged by colour, sheen, peristalsis, mesenteric pulsation and bleeding from the cut edge; doubtful long segments may justify a planned second look.',
    'Acute colonic pseudo-obstruction must be distinguished from mechanical obstruction before laparotomy; neostigmine 2 mg intravenously with cardiac monitoring is effective when supportive care fails.',
  ],

  examTips: [
    'In a long case or short case of intestinal obstruction, examiners expect you to examine the hernial orifices and to offer a rectal examination; omitting them is a classic way to fail.',
    'Structure your answer to "management of intestinal obstruction" as resuscitation, confirmation of the diagnosis, identification of the cause and level, assessment for strangulation, and then definitive treatment (non-operative or operative), with indications for surgery listed clearly.',
    'Be able to describe and draw the plain film differences between small and large bowel obstruction, and recognise the coffee bean sign, Rigler triad and the 3–6–9 rule on a radiograph.',
    'Know the signs of strangulation and the clinical features that distinguish viable from non-viable bowel; these are favourite viva questions.',
    'For Part I and final MB examinations, explain the acid–base disturbance of proximal obstruction (hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria) and how to correct it.',
    'Know the operative options for obstructing left-sided colon cancer and their indications, and be able to discuss the role of stenting with its limitations.',
    'Expect a question on sigmoid volvulus management, including why elective resection is offered after endoscopic decompression and why decompression is contraindicated in ileosigmoid knotting.',
  ],

  clinicalPearls: [
    'A patient with obstruction and a tachycardia that does not settle with fluids has strangulated bowel until proved otherwise.',
    'Start at the collapsed bowel: at laparotomy, follow the empty distal ileum backwards from the caecum to find the transition point safely.',
    'A small, tender, irreducible lump below and lateral to the pubic tubercle in an elderly woman with vomiting is a strangulated femoral hernia, and it may be a Richter hernia with little distension.',
    'Faeculent vomiting means distal obstruction that has been present for some time; it signals a sick patient at high risk of aspiration.',
    'Pain that is disproportionate to the abdominal signs suggests ischaemia, whether from strangulation or mesenteric vascular occlusion.',
    'In large bowel obstruction, always ask whether the ileocaecal valve is competent; a tense, tender caecum is about to perforate.',
    'If a strangulated hernia reduces as anaesthesia is induced, you must still inspect the bowel that was inside it.',
    'Nasogastric aspirate volume is a vital sign in obstruction: measure it, replace it, and watch its trend.',
  ],

  commonMistakes: [
    'Failing to examine the hernial orifices, particularly the femoral canal, and missing an obstructed hernia as the cause.',
    'Labelling every obstruction "adhesive" and observing it, even in a patient who has never had an abdominal operation.',
    'Continuing non-operative management in the face of rising tachycardia, fever, localised tenderness or acidosis, or beyond about 72 hours without improvement.',
    'Giving inadequate fluid resuscitation, failing to measure urine output, and not replacing nasogastric losses and potassium.',
    'Attempting forceful reduction (taxis) of a tense, tender, irreducible hernia, risking reduction of gangrenous bowel or reduction en masse.',
    'Operating on acute colonic pseudo-obstruction without first excluding it by CT or contrast enema, or performing a laparotomy for mechanical obstruction that was actually ileus.',
    'Attempting endoscopic decompression in ileosigmoid knotting or in sigmoid volvulus with signs of gangrene.',
    'Discharging a patient after endoscopic decompression of sigmoid volvulus without planning definitive treatment, so that they return with recurrence or gangrene.',
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.',
    'Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz\'s Principles of Surgery. 11th ed. New York: McGraw-Hill Education; 2019.',
    'Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.',
    'Pisano M, Zorcolo L, Merli C, et al. 2017 WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation. World J Emerg Surg. 2018;13:36.',
    'Vogel JD, Feingold DL, Stewart DB, et al. Clinical practice guidelines for colon volvulus and acute colonic pseudo-obstruction. Dis Colon Rectum. 2016;59(7):589–600.',
    'Ponec RJ, Saunders MD, Kimmey MB. Neostigmine for the treatment of acute colonic pseudo-obstruction. N Engl J Med. 1999;341(3):137–141.',
    'Ellis H, Moran BJ, Thompson JN, et al. Adhesion-related hospital readmissions after abdominal and pelvic surgery: a retrospective cohort study. Lancet. 1999;353(9163):1476–1480.',
    'Abbas S, Bissett IP, Parry BR. Oral water soluble contrast for the management of adhesive small bowel obstruction. Cochrane Database Syst Rev. 2007;(3):CD004651.',
    'CReST Collaborative Group. Colorectal Endoscopic Stenting Trial (CReST) for obstructing left-sided colorectal cancer: randomized clinical trial. Br J Surg. 2022.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 45-year-old man presents with a 2-day history of colicky central abdominal pain, bilious vomiting and abdominal distension. He has never had an abdominal operation. His pulse is 104/min and his abdomen is distended and mildly tender. What is the most important next step in establishing the cause of his obstruction?',
      options: [
        'Request an erect abdominal radiograph to look for air–fluid levels',
        'Examine all the hernial orifices with the patient lying flat',
        'Give a water-soluble contrast challenge through a nasogastric tube',
        'Arrange an urgent colonoscopy',
        'Measure the serum amylase',
      ],
      correctAnswer: 1,
      explanation: 'In a patient with a virgin abdomen, an obstructed external hernia is a leading cause of small bowel obstruction, particularly in Nigerian practice, and it is found only if it is looked for. Examination of the inguinal, femoral, umbilical and other orifices is quick and decisive. An erect film confirms obstruction but not its cause. A contrast challenge is appropriate for adhesive obstruction, which cannot be presumed without previous surgery. Colonoscopy and amylase do not address the most likely cause.',
    },
    {
      id: 'q2',
      question: 'A 38-year-old woman with a previous caesarean section has had colicky abdominal pain and vomiting for 18 hours. She is resuscitated with intravenous fluids and nasogastric decompression. She has no fever, her pulse settles to 86/min, the abdomen is soft with mild generalised tenderness, and lactate is normal. Plain film shows dilated small bowel with gas in the colon. What is the most appropriate management?',
      options: [
        'Immediate laparotomy and adhesiolysis',
        'Urgent diagnostic laparoscopy within the next hour',
        'Discharge with oral analgesia and review in clinic',
        'Non-operative management with a water-soluble contrast challenge',
        'Barium follow-through examination',
      ],
      correctAnswer: 3,
      explanation: 'This is uncomplicated adhesive small bowel obstruction, probably partial because gas reaches the colon, with no features of strangulation. The Bologna guidelines support non-operative management with a water-soluble contrast challenge, which predicts resolution and may shorten stay. Immediate laparotomy or urgent laparoscopy exposes her to unnecessary risk when most such episodes settle. Discharge is unsafe while she is obstructed. Barium is avoided in obstruction because it can inspissate and is hazardous if perforation occurs.',
    },
    {
      id: 'q3',
      question: 'A 70-year-old man has adhesive small bowel obstruction treated non-operatively. Twelve hours after admission his pulse has risen from 96/min to 122/min despite 3 litres of crystalloid, his temperature is 38.4 °C, and he has new localised tenderness and guarding in the right iliac fossa. His lactate has risen to 4.2 mmol/L. What is the most appropriate action?',
      options: [
        'Proceed to urgent laparotomy after brief further resuscitation',
        'Give a water-soluble contrast challenge and review in 24 hours',
        'Increase the intravenous fluid rate and repeat the lactate in 6 hours',
        'Arrange an ultrasound scan of the abdomen the next morning',
        'Start intravenous antibiotics and continue observation for 72 hours',
      ],
      correctAnswer: 0,
      explanation: 'Persistent tachycardia despite fluids, fever, new localised peritonism and a rising lactate together indicate strangulation, which demands urgent operation. Antibiotics should be given, but continued observation risks gangrene, perforation and death. A contrast challenge is contraindicated once strangulation is suspected. More fluid alone treats the numbers, not the cause. Delaying for next-day ultrasound wastes time that the bowel does not have. The 72-hour rule applies only to obstruction without signs of strangulation.',
    },
    {
      id: 'q4',
      question: 'A 30-year-old man has had repeated vomiting from proximal small bowel obstruction for 3 days. Which set of blood results is most likely?',
      options: [
        'Low pH, low bicarbonate, high potassium, high chloride',
        'Low pH, high bicarbonate, low potassium, normal chloride',
        'High pH, low bicarbonate, high potassium, high chloride',
        'Normal pH, normal bicarbonate, high potassium, low chloride',
        'High pH, high bicarbonate, low potassium, low chloride',
      ],
      correctAnswer: 4,
      explanation: 'Vomiting of gastric juice from a proximal obstruction loses hydrogen and chloride ions, producing hypochloraemic metabolic alkalosis (high pH and bicarbonate). Volume depletion drives aldosterone-mediated sodium retention in exchange for potassium and hydrogen, causing hypokalaemia and sometimes paradoxical aciduria. Low pH with low bicarbonate describes metabolic acidosis, which occurs with ischaemia or shock rather than uncomplicated proximal obstruction. Hyperkalaemia and hyperchloraemia are not features of prolonged vomiting.',
    },
    {
      id: 'q5',
      question: 'A 76-year-old man in a nursing home has gross, asymmetrical abdominal distension, colicky pain and absolute constipation for 2 days. He has had two similar episodes that resolved spontaneously. A plain film shows a huge inverted U-shaped loop arising from the pelvis and extending to the right upper quadrant. There is no peritonism. What is the most appropriate initial treatment?',
      options: [
        'Immediate laparotomy and sigmoid colectomy',
        'Intravenous neostigmine with cardiac monitoring',
        'Flexible sigmoidoscopic decompression with placement of a flatus tube',
        'Water-soluble contrast follow-through',
        'Right hemicolectomy',
      ],
      correctAnswer: 2,
      explanation: 'The coffee bean sign in an elderly institutionalised man with recurrent episodes indicates sigmoid volvulus. Without signs of gangrene, endoscopic decompression with a flatus tube is the first-line treatment, followed by elective sigmoid colectomy in the same admission if he is fit. Immediate laparotomy is reserved for failed decompression or gangrene. Neostigmine treats pseudo-obstruction and is contraindicated in mechanical obstruction. Right hemicolectomy treats caecal volvulus, and a follow-through has no role.',
    },
    {
      id: 'q6',
      question: 'A 40-year-old man presents with sudden severe abdominal pain, vomiting, distension and shock 6 hours after a large meal following a day of fasting. Plain films show dilated small bowel loops together with a distended sigmoid loop. Which management is most appropriate?',
      options: [
        'Resuscitation and urgent laparotomy',
        'Flexible sigmoidoscopic decompression and observation',
        'Rigid sigmoidoscopy and rectal tube insertion',
        'Water-soluble contrast enema to reduce the volvulus',
        'Nasogastric decompression and a 48-hour trial of observation',
      ],
      correctAnswer: 0,
      explanation: 'Sudden severe pain, early shock and radiological features of both small and large bowel obstruction after a large meal following fasting suggest ileosigmoid knotting, a double closed-loop obstruction that strangulates rapidly. Endoscopic decompression, whether flexible or rigid, is contraindicated and dangerous because both loops are often gangrenous and the knot cannot be undone from below. A contrast enema will not reduce it, and observation allows gangrene to progress. Resuscitation and urgent laparotomy are required.',
    },
    {
      id: 'q7',
      question: 'On a supine abdominal radiograph of a patient with vomiting and distension, which finding best indicates that the dilated loops are small bowel?',
      options: [
        'Loops distributed around the periphery of the abdomen',
        'Loops more than 8 cm in diameter',
        'Folds that cross only part of the width of the bowel',
        'Mucosal folds that cross the entire width of the lumen',
        'Faecal material mottling within the loops',
      ],
      correctAnswer: 3,
      explanation: 'The valvulae conniventes of the small bowel cross the full width of the lumen, giving a ladder or stacked coin appearance, and dilated small bowel loops lie centrally and are numerous. Haustral folds of the colon cross only part of the width. Peripheral distribution, a diameter over about 6 cm and mottled faecal content are characteristic of the large bowel. Using several features together, rather than diameter alone, is the most reliable approach to plain film interpretation.',
    },
    {
      id: 'q8',
      question: 'An 80-year-old woman with diabetes presents with intermittent vomiting and colicky abdominal pain over 5 days. A plain abdominal film shows dilated small bowel, gas in the biliary tree and a rounded calcified opacity in the right iliac fossa. What is the most appropriate operation?',
      options: [
        'Cholecystectomy, repair of the fistula and enterolithotomy at one sitting',
        'Enterolithotomy with a search of the rest of the bowel for further stones',
        'Right hemicolectomy',
        'Ileal resection with primary anastomosis',
        'Endoscopic retrograde cholangiopancreatography',
      ],
      correctAnswer: 1,
      explanation: 'Small bowel obstruction, pneumobilia and an ectopic gallstone form the Rigler triad of gallstone ileus. In an elderly, comorbid patient the safest operation is enterolithotomy through a longitudinal enterotomy in healthy bowel proximal to the stone, closed transversely, with a search for further stones. A one-stage procedure adds morbidity and is usually avoided in frail patients. Resection is needed only if the bowel is non-viable. Right hemicolectomy and ERCP do not address an ileal stone.',
    },
    {
      id: 'q9',
      question: 'A 65-year-old man has large bowel obstruction from a tumour in the sigmoid colon. CT shows a competent ileocaecal valve with a caecal diameter of 13 cm, and the right iliac fossa is tender. Which is the main reason that urgent intervention is needed?',
      options: [
        'The tumour is likely to have metastasised to the liver',
        'The small bowel will become gangrenous from back pressure',
        'The patient will develop hypochloraemic alkalosis',
        'Colonic contents will reflux into the stomach and be aspirated',
        'The caecum is at high risk of ischaemia and perforation',
      ],
      correctAnswer: 4,
      explanation: 'With a competent ileocaecal valve, the colon between the valve and the tumour forms a closed loop. By the law of Laplace, wall tension is greatest where the radius is largest, so the caecum is the site of ischaemia and perforation. A diameter over about 12 cm with tenderness indicates impending perforation. A competent valve prevents reflux into the small bowel, so small bowel gangrene and aspiration of colonic content are not the threat. Metastasis and alkalosis do not determine urgency.',
    },
    {
      id: 'q10',
      question: 'A 58-year-old man undergoes emergency laparotomy for obstructing carcinoma of the sigmoid colon. He has faecal peritonitis from a proximal perforation, a lactate of 6 mmol/L and requires vasopressors. What is the most appropriate operation?',
      options: [
        'Resection with primary colorectal anastomosis',
        'Insertion of a self-expanding metal stent',
        'Hartmann procedure',
        'Defunctioning loop ileostomy alone, leaving the tumour in place',
        'Subtotal colectomy with ileorectal anastomosis',
      ],
      correctAnswer: 2,
      explanation: 'In an unstable patient with faecal peritonitis, vasopressor requirement and severe acidosis, an anastomosis is likely to leak and the safest operation is resection with end colostomy and closure of the rectal stump (Hartmann procedure). Primary anastomosis or subtotal colectomy with ileorectal anastomosis is reserved for selected stable patients. A stent is contraindicated in perforation. A loop ileostomy leaves the perforated, contaminating segment in place and fails to control the source of sepsis.',
    },
    {
      id: 'q11',
      question: 'A 72-year-old woman, 4 days after a hip hemiarthroplasty, develops painless, massive abdominal distension. Bowel sounds are present. A plain film shows a dilated colon with a caecum of 10 cm. A CT scan shows no mechanical obstruction. After 48 hours of supportive care, including correction of electrolytes and stopping opioids, the distension persists. Her heart rate is 84/min and she has no cardiac or renal contraindication. What is the most appropriate next step?',
      options: [
        'Emergency laparotomy and right hemicolectomy',
        'Rigid sigmoidoscopy and flatus tube',
        'Oral lactulose 20 mL three times daily',
        'Intravenous neostigmine 2 mg over 3–5 minutes with cardiac monitoring',
        'Barium enema',
      ],
      correctAnswer: 3,
      explanation: 'This is acute colonic pseudo-obstruction (Ogilvie syndrome) after orthopaedic surgery, with mechanical obstruction excluded. When supportive care fails after 24–48 hours, neostigmine 2 mg intravenously over 3–5 minutes with cardiac monitoring and atropine available is the recommended next step, supported by a randomised trial. Laparotomy is reserved for perforation or failure of all measures. Osmotic laxatives increase colonic gas and distension. A rigid sigmoidoscope cannot reach the dilated proximal colon, and barium is inappropriate.',
    },
    {
      id: 'q12',
      question: 'A patient with adhesive small bowel obstruction is given a water-soluble contrast challenge. Which result best predicts that the obstruction will resolve without operation?',
      options: [
        'Contrast is seen in the colon on a radiograph taken within 24 hours',
        'Contrast remains in the stomach at 4 hours',
        'Contrast outlines dilated small bowel loops at 24 hours without reaching the colon',
        'The patient vomits soon after the contrast is given',
        'Contrast leaks into the peritoneal cavity',
      ],
      correctAnswer: 0,
      explanation: 'Contrast reaching the colon within about 24 hours has high accuracy in predicting resolution of adhesive small bowel obstruction with non-operative treatment, and the patient can be fed. Contrast in dilated small bowel without reaching the colon by 24 hours predicts failure and the need for surgery. Contrast held in the stomach at 4 hours is too early to judge. Vomiting risks aspiration but is not predictive, and peritoneal leakage indicates perforation requiring urgent laparotomy.',
    },
    {
      id: 'q13',
      question: 'At laparotomy for a strangulated band obstruction, a 20 cm loop of ileum is dark purple after release of the band. Which finding most strongly indicates that the loop is viable after it has been wrapped in warm packs for 10 minutes?',
      options: [
        'The loop remains dull and has no visible peristalsis',
        'The constriction ring remains thin and grey',
        'The colour returns to pink with a glistening serosa and visible peristalsis',
        'There is blood-stained fluid in the peritoneal cavity',
        'The mesenteric veins remain dark and distended',
      ],
      correctAnswer: 2,
      explanation: 'Return of pink colour, a glistening serosal sheen, visible peristalsis and palpable mesenteric pulsation after release and warming indicate viable bowel. A dull serosa without peristalsis, a thin grey constriction ring and persistently congested mesenteric veins all suggest non-viability, and such segments should be resected. Blood-stained peritoneal fluid is common in strangulation and confirms that strangulation occurred, but it says nothing about whether the bowel has recovered after release.',
    },
    {
      id: 'q14',
      question: 'A 68-year-old obese woman presents with vomiting for 2 days and mild abdominal distension. She has no previous surgery. On examination there is a small, tender, irreducible lump below and lateral to the pubic tubercle on the right. Plain film shows only mild small bowel dilatation. Which statement about this condition is most accurate?',
      options: [
        'The mild distension indicates that the bowel is unlikely to be compromised',
        'It is best managed by manual reduction followed by elective repair',
        'It is most likely an obstructed inguinal hernia with a wide neck',
        'A water-soluble contrast challenge should be given before deciding on surgery',
        'It may be a Richter hernia, in which strangulation can occur with incomplete obstruction',
      ],
      correctAnswer: 4,
      explanation: 'A small tender lump below and lateral to the pubic tubercle in an elderly woman is a femoral hernia, which has a narrow neck and readily strangulates. It may be a Richter hernia, where only part of the antimesenteric wall is trapped, so strangulation and perforation can occur with mild obstructive features. Mild distension is therefore falsely reassuring. Manual reduction risks reducing gangrenous bowel. An inguinal hernia lies above and medial to the tubercle, and contrast challenges delay a necessary operation.',
    },
    {
      id: 'q15',
      question: 'A 60-year-old man has a 3-week history of increasing constipation and distension, and now absolute constipation. Rectal examination reveals a hard, fixed, circumferential tumour 7 cm from the anal verge. CT shows a dilated colon without perforation and no metastases. What is the most appropriate emergency procedure?',
      options: [
        'Abdominoperineal resection',
        'Defunctioning loop colostomy',
        'Low anterior resection with primary anastomosis',
        'Hartmann procedure',
        'Subtotal colectomy',
      ],
      correctAnswer: 1,
      explanation: 'For an obstructing mid-rectal cancer, the emergency priority is to relieve the obstruction while allowing full staging, including pelvic MRI, and neoadjuvant chemoradiotherapy before definitive resection. A defunctioning loop colostomy achieves this. Emergency abdominoperineal or anterior resection of an unstaged, possibly locally advanced rectal tumour in obstructed, unprepared bowel compromises oncological and surgical outcomes. A Hartmann procedure and subtotal colectomy are used for colonic tumours, not as first-line emergency treatment of obstructing rectal cancer.',
    },
    {
      id: 'q16',
      question: 'An 8-month-old boy has episodes of inconsolable crying with drawing up of the legs, vomiting, and a stool of blood and mucus. A sausage-shaped mass is felt in the right upper quadrant. He is not shocked and has no peritonism. Which investigation is most appropriate first?',
      options: [
        'Contrast-enhanced CT of the abdomen',
        'Barium meal and follow-through',
        'Abdominal ultrasound',
        'Diagnostic laparoscopy',
        'Colonoscopy',
      ],
      correctAnswer: 2,
      explanation: 'The age, colicky crying, vomiting, redcurrant jelly stool and sausage-shaped mass indicate intussusception. Ultrasound is the first-line investigation, showing a target or doughnut sign, and avoids radiation; if confirmed without peritonitis or shock, hydrostatic or pneumatic reduction is attempted where available. CT is unnecessary and irradiates the child. A barium meal does not image the colon. Laparoscopy is reserved for failed reduction or complications, and colonoscopy has no role in diagnosis.',
    },
    {
      id: 'q17',
      question: 'A 32-year-old HIV-positive woman has had weight loss, night sweats and intermittent colicky abdominal pain with vomiting for 2 months. Ultrasound shows thickened bowel at the ileocaecal region with matted loops and enlarged mesenteric nodes. Her current episode of partial obstruction settles with nasogastric decompression. What is the most likely diagnosis?',
      options: [
        'Ileocaecal tuberculosis',
        'Adhesive small bowel obstruction',
        'Gallstone ileus',
        'Sigmoid volvulus',
        'Small bowel carcinoid tumour',
      ],
      correctAnswer: 0,
      explanation: 'Constitutional symptoms, HIV infection and recurrent subacute obstruction with ileocaecal thickening, matted loops and mesenteric lymphadenopathy strongly suggest abdominal tuberculosis, an important cause of obstruction in Africa. Adhesive obstruction requires previous surgery or peritonitis and does not cause nodal enlargement. Gallstone ileus affects elderly women and shows pneumobilia. Sigmoid volvulus is a large bowel closed loop. Carcinoid is rare and does not explain the night sweats and nodal pattern as well.',
    },
    {
      id: 'q18',
      question: 'A 3-day-old neonate who passed meconium normally develops sudden bilious vomiting. He is feeding poorly but the abdomen is not distended. What is the most appropriate next step?',
      options: [
        'Observation with nasogastric decompression for 48 hours',
        'Rectal washouts for suspected Hirschsprung disease',
        'A trial of thickened feeds for reflux',
        'Abdominal ultrasound for pyloric stenosis',
        'An urgent upper gastrointestinal contrast study or surgical exploration',
      ],
      correctAnswer: 4,
      explanation: 'Bilious vomiting in a neonate is malrotation with midgut volvulus until proved otherwise. Distension is often absent because the obstruction is proximal, and the whole midgut may be lost within hours, so an urgent upper gastrointestinal contrast study, or exploration if the baby is unwell, is required. Observation risks catastrophic midgut infarction. Pyloric stenosis presents later with non-bilious vomiting. Thickened feeds treat reflux, and rectal washouts treat Hirschsprung disease, which presents with distension and delayed meconium.',
    },
    {
      id: 'q19',
      question: 'A 55-year-old man is admitted with adhesive small bowel obstruction. Which feature on contrast-enhanced CT most strongly indicates the need for urgent operation rather than non-operative management?',
      options: [
        'Dilated small bowel loops measuring 3.5 cm',
        'A single transition point in the right iliac fossa',
        'Air–fluid levels in the small bowel',
        'Reduced bowel wall enhancement with mesenteric oedema and free fluid',
        'Gas and faeces present in the colon',
      ],
      correctAnswer: 3,
      explanation: 'Reduced or absent mural enhancement, mesenteric oedema and free fluid are CT signs of ischaemia and indicate strangulation, which requires urgent surgery. Dilated loops, air–fluid levels and a single transition point are expected in any adhesive obstruction and do not by themselves mandate operation. Gas and faeces in the colon suggest a partial obstruction, which favours successful non-operative management. Other CT signs demanding surgery include a closed loop, whirl sign, pneumatosis and portal venous gas.',
    },
    {
      id: 'q20',
      question: 'A 50-year-old man with adhesive small bowel obstruction has been managed non-operatively for 3 days. He has no fever, his pulse is 88/min and his abdomen is soft, but nasogastric aspirates remain about 1.5 litres a day, he has not passed flatus, and contrast given 24 hours ago remains in dilated small bowel. What is the most appropriate management?',
      options: [
        'Continue non-operative management for another week',
        'Plan operation (laparoscopic or open adhesiolysis)',
        'Start total parenteral nutrition and review in 2 weeks',
        'Give a second dose of contrast and repeat the film in 48 hours',
        'Commence intravenous neostigmine',
      ],
      correctAnswer: 1,
      explanation: 'Failure of contrast to reach the colon by 24 hours and no resolution after about 72 hours predict that non-operative management will fail. The Bologna guidelines advise operation at this stage, because further delay increases complications and mortality without increasing the chance of avoiding surgery. Prolonged observation or parenteral nutrition while waiting merely postpones the inevitable. Repeating the contrast adds delay. Neostigmine is for colonic pseudo-obstruction and is contraindicated in mechanical obstruction.',
    },
    {
      id: 'q21',
      question: 'A 62-year-old woman is found at laparotomy to have a 2 cm segment of gangrenous ileum within an incisional hernia. After resection, the remaining bowel is viable and the abdomen is minimally contaminated. She is haemodynamically stable. How should the bowel be managed?',
      options: [
        'End ileostomy and mucous fistula',
        'Proximal loop ileostomy with distal resection',
        'Leave the ends stapled closed for a second-look laparotomy in 48 hours',
        'Ileocolic bypass without resection',
        'Primary end-to-end small bowel anastomosis',
      ],
      correctAnswer: 4,
      explanation: 'In a stable patient with viable bowel ends and minimal contamination, primary small bowel anastomosis is safe and avoids the morbidity of a stoma. Stomas, including an end ileostomy or loop ileostomy, are reserved for unstable patients, gross contamination or poorly perfused bowel. A damage-control approach with stapled ends and a planned second look is for patients with severe physiological derangement or doubtful long segments. A bypass leaves gangrenous bowel in situ and is never appropriate.',
    },
    {
      id: 'q22',
      question: 'A 54-year-old man becomes increasingly distended on the sixth day after a right hemicolectomy. He had passed flatus on the third day but has since stopped, and he now has a temperature of 38.3 °C, a pulse of 112/min and rising C-reactive protein. Which is the most important next step?',
      options: [
        'Contrast-enhanced CT of the abdomen',
        'Reassure him that this is normal postoperative ileus',
        'Start oral metoclopramide and encourage mobilisation',
        'Give intravenous neostigmine',
        'Reinstate oral diet to stimulate bowel function',
      ],
      correctAnswer: 0,
      explanation: 'Ileus that returns after bowel function has started, accompanied by fever, tachycardia and rising inflammatory markers around the fifth to seventh day, suggests an anastomotic leak or collection. Contrast-enhanced CT is needed to identify it and guide drainage or re-laparotomy. Attributing these features to simple ileus is a classic and dangerous error. Prokinetics and feeding ignore the probable cause, and neostigmine is inappropriate and potentially harmful in a fresh anastomosis with possible leak.',
    },
    {
      id: 'q23',
      question: 'A 29-year-old woman at 32 weeks of gestation, with a previous caesarean section, presents with colicky abdominal pain, repeated vomiting and absolute constipation for 24 hours. Her pulse is 116/min. Which approach is most appropriate?',
      options: [
        'Attribute the symptoms to pregnancy and give antiemetics',
        'Avoid all imaging until after delivery',
        'Resuscitate in left lateral tilt, image appropriately, and operate if indicated with obstetric involvement',
        'Induce labour immediately and then reassess',
        'Treat with laxatives and enemas',
      ],
      correctAnswer: 2,
      explanation: 'Obstruction in pregnancy is often missed because symptoms are attributed to the pregnancy, and delay raises maternal and fetal mortality. Adhesions from caesarean section and volvulus are typical causes in the third trimester. Resuscitation in left lateral tilt, appropriate imaging (ultrasound or MRI, and CT or plain film if needed), obstetric involvement and timely operation are correct. Withholding imaging, inducing labour first, or giving laxatives to an obstructed patient all risk gangrene and maternal death.',
    },
    {
      id: 'q24',
      question: 'A 7-year-old girl from a rural community presents with colicky abdominal pain, vomiting and a vague, mobile mass in the periumbilical region, 2 days after a single dose of an anthelminthic. Ultrasound shows a bolus of tubular structures within dilated small bowel. She has no peritonism. What is the most appropriate initial management?',
      options: [
        'Immediate laparotomy and enterotomy',
        'Nasogastric decompression, intravenous fluids and observation',
        'Further high-dose anthelminthic immediately',
        'Colonoscopy and extraction',
        'Barium enema',
      ],
      correctAnswer: 1,
      explanation: 'This is Ascaris lumbricoides bolus obstruction, often precipitated by anthelminthic treatment that paralyses a heavy worm load. Without peritonism, volvulus or perforation, most cases settle with nasogastric decompression, fluids and observation, with anthelminthic treatment given after the obstruction has resolved. Immediate laparotomy is reserved for failure to settle or complications. Further anthelminthic during obstruction may worsen the bolus. Colonoscopy cannot reach the small bowel bolus, and barium has no role.',
    },
    {
      id: 'q25',
      question: 'A 47-year-old man is being prepared for emergency laparotomy for small bowel obstruction with suspected strangulation. Which preoperative measure most directly reduces the risk of death from aspiration at induction?',
      options: [
        'Giving a proton pump inhibitor the night before',
        'Placing the patient head-down during induction',
        'Withholding analgesia until after induction',
        'Aspirating a wide-bore nasogastric tube and using a rapid sequence induction',
        'Delaying surgery until vomiting has stopped',
      ],
      correctAnswer: 3,
      explanation: 'Patients with obstruction have stomachs full of fluid regardless of fasting time. Aspirating a wide-bore nasogastric tube before induction and using a rapid sequence induction according to anaesthetic practice directly reduce the risk of aspiration. Antacid prophylaxis reduces acidity but not volume and is not the main protection. A head-down position increases regurgitation. Withholding analgesia causes suffering without benefit, and delaying surgery in suspected strangulation risks gangrene and perforation.',
    },
  ],
};

export default article;
