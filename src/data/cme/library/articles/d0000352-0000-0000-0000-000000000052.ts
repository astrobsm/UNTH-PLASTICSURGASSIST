import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Intestinal Obstruction: A Complete Clinical Guide',

  overview: `Intestinal obstruction is one of the commonest reasons for an emergency laparotomy in any Nigerian teaching hospital, and one of the conditions in which the decisions made in the first few hours most clearly decide whether the patient lives. The patient who arrives at the emergency room of UNTH Ituku-Ozalla with colicky abdominal pain, vomiting, distension and failure to pass flatus may have a simple adhesive obstruction that will settle with a nasogastric tube and an intravenous drip, or a strangulated loop of bowel that will perforate within hours if no one operates. The core skill this lecture teaches is telling those two patients apart, and doing so early.

The lecture begins with definitions and the classification of obstruction by level, completeness, mechanism and blood supply, because every later decision rests on these distinctions. It then reviews the causes, global and West African, and explains why the pattern seen on our wards (with obstructed hernias, sigmoid volvulus, ileosigmoid knotting and, in children, Ascaris and intussusception prominent) differs from that described in Western textbooks, where adhesions and colorectal cancer dominate. The applied anatomy and pathophysiology sections explain the fluid losses, the vicious cycle of distension and the progression to ischaemia, which together explain the clinical picture.

The clinical sections cover history and examination by level of obstruction, the signs of strangulation, and the investigations that matter: plain radiographs and how to read them, computed tomography (CT) as the modern standard, ultrasound where CT is not available, and the water-soluble contrast challenge in adhesive obstruction. Management is presented as algorithms: resuscitation for every patient, then the decision between non-operative and operative treatment, then the specific management of adhesive small bowel obstruction, obstructed hernia, other small bowel causes, malignant large bowel obstruction, colonic volvulus and acute colonic pseudo-obstruction. The operative principles (assessing viability, decompression, resection, anastomosis versus stoma, and damage control) are described step by step. The lecture ends with complications, prognosis, special groups (children, the elderly and pregnant women) and practice in resource-limited settings.

For the final-year student the aim is safe recognition and initial management, and a clear account of the indications for surgery. For the resident the aim is the depth needed for the WACS and NPMCN Part I and Part II examinations: the evidence behind the water-soluble contrast challenge, the Bologna guidelines, the options for obstructing left colon cancer, and the judgement involved in managing the sick, elderly patient in a setting where theatre time, CT and intensive care are all scarce.`,

  learningObjectives: [
    'Define intestinal obstruction and classify it by level, completeness, mechanism, time course and blood supply, including closed-loop obstruction and strangulation',
    'Describe the common causes of small and large bowel obstruction in adults and children, contrasting the global pattern with that seen in Nigeria and West Africa',
    'Explain the pathophysiology of fluid loss, distension and progression to ischaemia, and relate it to the clinical features and biochemical derangements',
    'Recognise the clinical and radiological features that indicate strangulation and the need for urgent surgery',
    'Interpret plain abdominal radiographs, CT and the water-soluble contrast challenge in suspected obstruction',
    'Plan the resuscitation and non-operative management of adhesive small bowel obstruction according to current evidence, and state when to abandon it',
    'Outline the management of obstructed hernia, malignant large bowel obstruction, sigmoid and caecal volvulus, ileosigmoid knotting and acute colonic pseudo-obstruction',
    'Apply the operative principles of laparotomy for obstruction, including assessment of bowel viability, decompression, resection and the choice between anastomosis and stoma',
    'Anticipate and manage the complications of obstruction and its treatment, and adapt management for children, the elderly, pregnant women and resource-limited settings',
  ],

  sections: [
    {
      title: 'Definitions and Classification',
      content: `**Intestinal obstruction** is an interruption of the normal aboral passage of intestinal contents. It may be **mechanical** (a physical barrier in the lumen, in the wall or outside the wall) or **functional** (the bowel is patent but does not propel its contents, as in paralytic ileus and acute colonic pseudo-obstruction). The term "obstruction" in surgical practice usually means mechanical obstruction; functional causes are important mainly as mimics and as complications.

A useful way to describe any obstruction is to answer five questions in turn: where is it, how complete is it, how did it start, what is causing it, and is the blood supply intact? Each answer changes management.`,
      subsections: [
        {
          title: 'Classification by five axes',
          content: `| Axis | Categories | Why it matters |
|---|---|---|
| Level | High small bowel, low small bowel, large bowel | Determines the pattern of vomiting, distension and fluid loss |
| Completeness | Partial (subacute) or complete | Passage of flatus suggests partial obstruction, which more often settles without surgery |
| Onset | Acute, chronic, acute on chronic | Acute suggests hernia, volvulus or adhesions; chronic suggests stricture or tumour |
| Site of cause | Luminal, mural, extramural | Guides the differential diagnosis (see causes section) |
| Blood supply | Simple (viable) or strangulated | Strangulation is the main determinant of mortality and mandates urgent surgery |`,
        },
        {
          title: 'Simple, closed-loop and strangulated',
          content: `- **Simple obstruction**: the lumen is occluded but the blood supply is intact. Bowel proximal to the block distends with gas and fluid; bowel distal to it empties and collapses.
- **Closed-loop obstruction**: a segment is occluded at two points, so it cannot decompress proximally or distally. Examples are volvulus, a loop trapped under an adhesive band, an internal hernia, and large bowel obstruction with a competent ileocaecal valve (the colon between valve and tumour becomes a closed loop). Pressure in the loop rises quickly and strangulation and perforation follow; the caecum is the usual site of perforation in the last example.
- **Strangulated obstruction**: the blood supply to the obstructed segment is compromised. Venous return is lost first, causing congestion, oedema and haemorrhagic infarction; arterial inflow then fails, and gangrene and perforation follow. Strangulation may occur in a closed loop, in a hernia, or by twisting of the mesentery.

**Subacute** or partial obstruction describes a patient still passing some flatus or liquid stool. **Obstipation** (absolute constipation) means no flatus and no stool. **Pseudo-obstruction** is a functional obstruction with the clinical and radiological appearance of mechanical obstruction but no mechanical cause. **Paralytic ileus** is generalised failure of peristalsis, typically after laparotomy or with sepsis, electrolyte disturbance or retroperitoneal irritation.`,
        },
      ],
    },
    {
      title: 'Causes and Epidemiology',
      content: `The causes of intestinal obstruction are best remembered by their anatomical relation to the bowel wall, and then ranked by frequency in the population being served. The ranking differs strikingly between high-income countries and sub-Saharan Africa, and examination candidates are expected to know both.`,
      subsections: [
        {
          title: 'Causes by site',
          content: `| Site | Small bowel | Large bowel |
|---|---|---|
| Luminal | Gallstone ileus, bezoar, Ascaris bolus, food bolus, foreign body, meconium ileus | Faecal impaction, foreign body |
| Mural | Crohn stricture, tuberculosis, tumour (lymphoma, carcinoid, adenocarcinoma), radiation stricture, intussusception, atresia | Colorectal carcinoma, diverticular stricture, ischaemic stricture, anastomotic stricture, Hirschsprung disease |
| Extramural | Adhesions and bands, external and internal hernia, volvulus, malrotation with midgut volvulus, extrinsic tumour, abscess | Sigmoid and caecal volvulus, ileosigmoid knotting, pelvic tumour, hernia (rare) |`,
        },
        {
          title: 'The global pattern',
          content: `In high-income countries about four in five obstructions involve the small bowel. **Adhesions** from previous surgery are by far the commonest cause of small bowel obstruction, followed by hernias and malignancy. In the large bowel, **colorectal carcinoma** is the commonest cause, followed by volvulus and diverticular stricture. Adhesive small bowel obstruction is a disease of surgical practice itself: most patients who have had a laparotomy develop adhesions, and a proportion will be admitted with obstruction years later, often repeatedly. National audits in the United Kingdom show that obstruction is one of the leading indications for emergency laparotomy, with substantial mortality in the elderly.`,
        },
        {
          title: 'The Nigerian and West African pattern',
          content: `Reports from teaching hospitals across Nigeria and West Africa describe a different ranking, although the figures vary between centres and over time, so they should be quoted as a pattern rather than as fixed percentages.

- **External hernias**, especially obstructed inguinal hernias in men, have historically been the leading cause of small bowel obstruction, because many hernias are left unrepaired for years. Many series now show adhesions overtaking hernias as surgical and caesarean section rates rise.
- **Sigmoid volvulus** is a common cause of large bowel obstruction, often the commonest in some series. Africa lies within the so-called volvulus belt, and the disease affects comparatively young adult men, in contrast to the elderly, institutionalised patients typical in Western reports. A long, redundant sigmoid colon with a narrow mesenteric base is thought to be the anatomical basis; a high-fibre diet has been proposed as a contributory factor but is not proven.
- **Ileosigmoid knotting**, a rare condition in most of the world, is reported relatively often from Africa, the Middle East and parts of Asia. It is rapidly fatal if not recognised.
- **Colorectal cancer** is increasingly recognised in Nigeria, frequently in younger patients and often presenting late, with obstruction.
- In children, **intussusception**, **obstructed hernia**, **Ascaris lumbricoides** bolus obstruction and congenital causes dominate, and typhoid perforation and abdominal tuberculosis are important mimics or causes.
- **Abdominal tuberculosis** (ileocaecal strictures and adhesions) remains a cause of subacute obstruction, particularly in people living with HIV.

The practical lesson is that the hernial orifices must be examined in every patient with obstruction, and that a young man with gross abdominal distension and obstipation in our setting has sigmoid volvulus until proved otherwise.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy and Physiology',
      content: `Some anatomical and physiological facts explain both the clinical features and the operative findings.

- The small bowel is about 6 m long in the adult. The jejunum occupies the upper left abdomen, has a wider lumen, a thicker wall, prominent circular folds (valvulae conniventes) and fewer arterial arcades with long vasa recta. The ileum lies in the lower right abdomen and pelvis, with a narrower lumen, fewer folds, more arcades and more mesenteric fat.
- The small bowel mesentery has a root about 15 cm long, running obliquely from the duodenojejunal flexure to the right sacroiliac joint. A normally fixed, broad-based mesentery resists volvulus; malrotation leaves a narrow base, which is why midgut volvulus occurs.
- The colon is about 1.5 m long. The caecum has the widest diameter, and by the law of Laplace (wall tension is proportional to pressure multiplied by radius) it experiences the greatest wall tension for any given intraluminal pressure. This is why the caecum perforates first in large bowel obstruction and pseudo-obstruction.
- The sigmoid colon and caecum (when incompletely fixed) are mobile on a mesentery and can twist; the transverse colon and splenic flexure rarely do.
- The gut handles a large daily fluid load: roughly 8–9 litres enter the lumen each day from diet, saliva, gastric juice, bile, pancreatic juice and small bowel secretions, and almost all of it is reabsorbed, mostly in the small bowel. Obstruction converts the bowel from a net absorbing organ into a net secreting one.
- Normal peristalsis is coordinated by the enteric nervous system, modulated by sympathetic (inhibitory) and parasympathetic (excitatory) supply. Pseudo-obstruction reflects an imbalance, classically excessive sympathetic or reduced parasympathetic activity, which is why a parasympathomimetic (neostigmine) works.
- The colon is colonised by a dense anaerobic and Gram-negative flora. In obstruction, bacteria also overgrow in the normally sparsely colonised small bowel, which is the basis of feculent vomiting and of bacterial translocation.`,
    },
    {
      title: 'Pathophysiology',
      content: `The consequences of obstruction follow from three processes: accumulation of gas and fluid above the block, loss of fluid and electrolytes from the circulation, and progressive vascular compromise of the distended wall.`,
      subsections: [
        {
          title: 'Distension and fluid loss',
          content: `1. Bowel above the obstruction initially contracts more vigorously to overcome the block, producing colicky pain and high-pitched, tinkling bowel sounds.
2. Gas accumulates, mostly swallowed air (largely nitrogen, which is poorly absorbed), with a smaller contribution from bacterial fermentation.
3. Fluid accumulates because absorption falls and secretion rises. Distension itself stimulates further secretion, and mucosal oedema impairs absorption, so a vicious cycle develops.
4. Fluid is lost from the circulation into the bowel lumen, into the oedematous bowel wall, into the peritoneal cavity as exudate, and externally by vomiting. This "third space" loss can amount to several litres before the patient appears dehydrated.
5. With time peristalsis weakens and the bowel becomes atonic; colic gives way to continuous discomfort, and bowel sounds diminish.

The resulting **hypovolaemia** causes tachycardia, hypotension, oliguria and prerenal acute kidney injury. The electrolyte picture depends on the level. High obstruction with copious vomiting of gastric contents causes hypochloraemic, hypokalaemic metabolic alkalosis, as in gastric outlet obstruction. Lower obstruction causes isotonic losses, and once hypoperfusion or ischaemia develops a **metabolic (lactic) acidosis** appears. Hypokalaemia is common in both and worsens ileus. Massive distension also splints the diaphragm, reducing ventilation and causing basal atelectasis and aspiration risk, and can raise intra-abdominal pressure to the level of abdominal compartment syndrome.`,
        },
        {
          title: 'Strangulation and its consequences',
          content: `When intraluminal pressure exceeds capillary and then venous pressure, or when the mesentery is twisted or constricted, perfusion of the wall falls. Venous occlusion comes first: the bowel becomes congested, dark red and oedematous, and blood-stained fluid leaks into the lumen and peritoneal cavity. Arterial occlusion follows, and the mucosa, which is the most metabolically active layer, dies first. The mucosal barrier fails, allowing **bacterial translocation** and the absorption of endotoxin and bacterial products into the portal and systemic circulation, causing systemic inflammation and septic shock. Transmural necrosis then leads to **perforation** and faecal peritonitis.

The time course varies. A tight closed loop or a hernia with a narrow neck may become gangrenous within six hours, whereas a simple adhesive obstruction may remain viable for days. This is why the clinician must look actively for signs of strangulation at admission and at every review, and why a conservative trial is permitted only when strangulation has been reasonably excluded.`,
        },
      ],
    },
    {
      title: 'Clinical Features',
      content: `The four cardinal symptoms are **colicky abdominal pain, vomiting, abdominal distension and absolute constipation**. Their timing and prominence depend on the level of obstruction, and recognising the pattern tells the clinician where the block is likely to be.`,
      subsections: [
        {
          title: 'History',
          content: `- **Pain**: colicky, central (periumbilical) in small bowel obstruction and lower abdominal in large bowel obstruction, coming in waves every few minutes in proximal obstruction and less often in distal obstruction. A change from colic to constant, severe or localised pain suggests strangulation or peritonitis.
- **Vomiting**: early and profuse in high obstruction, first of food then of bile; late in low small bowel obstruction, when it becomes **feculent** (thick, brown, foul-smelling small bowel content with bacterial overgrowth, not true faeces). Vomiting may be absent or late in large bowel obstruction with a competent ileocaecal valve.
- **Distension**: minimal in high obstruction, marked in low small bowel obstruction (central) and gross in large bowel obstruction (peripheral, in the flanks, or asymmetric in volvulus).
- **Constipation**: absolute constipation is early in large bowel obstruction and late in small bowel obstruction, because the distal bowel may empty after the onset. Passage of flatus suggests partial obstruction; diarrhoea may occur in partial obstruction or with a high faecal impaction (overflow).
- **Relevant past history**: previous abdominal or pelvic surgery, including caesarean section and appendicectomy; known hernia; weight loss, change in bowel habit or rectal bleeding (colorectal cancer); previous episodes of distension relieved spontaneously (recurrent sigmoid volvulus); tuberculosis, HIV, Crohn disease, abdominal radiotherapy; gallstones (gallstone ileus in an elderly woman); drugs that cause ileus (opioids, anticholinergics, tricyclics, calcium channel blockers).`,
        },
        {
          title: 'Features by level of obstruction',
          content: `| Feature | High small bowel | Low small bowel | Large bowel |
|---|---|---|---|
| Pain | Colicky, frequent, upper or central | Colicky, central | Colicky, lower abdomen, less frequent |
| Vomiting | Early, profuse, bilious | Later, feculent | Late or absent |
| Distension | Minimal | Moderate, central | Marked, peripheral |
| Constipation | Late | Intermediate | Early and absolute |
| Dehydration | Rapid and severe | Moderate | Slower |
| Typical electrolytes | Hypochloraemic alkalosis | Isotonic loss, acidosis if ischaemic | Usually less deranged early |`,
        },
        {
          title: 'Examination',
          content: `- **General**: degree of dehydration (dry mucosa, reduced skin turgor, sunken eyes), tachycardia, hypotension, fever, pallor, cachexia (malignancy), jaundice, and signs of sepsis. Count respiratory rate; distension and aspiration cause tachypnoea.
- **Abdomen**: inspect for distension, its distribution, visible peristalsis (seen in thin patients and in chronic obstruction) and scars. Palpate gently for tenderness, guarding, rebound and masses. Percuss for tympany and shifting dullness. Auscultate for high-pitched, tinkling or obstructive bowel sounds; absent sounds suggest ileus or late obstruction with peritonitis.
- **Hernial orifices**: examine every inguinal, femoral, umbilical, paraumbilical and incisional site. A small femoral hernia in an obese elderly woman is easily missed and is a classic cause of strangulated small bowel obstruction. A Richter hernia traps only part of the bowel circumference and may cause strangulation with little or no obstruction.
- **Digital rectal examination**: an empty rectum is common in obstruction; look for a rectal tumour, faecal impaction, blood (strangulation, intussusception, carcinoma) and, in a child, the "redcurrant jelly" stool of intussusception. Explosive passage of gas and stool after rectal examination in a neonate suggests Hirschsprung disease.
- **Other**: a pelvic examination in women where indicated, a search for an abdominal mass, lymphadenopathy, hepatomegaly and signs of tuberculosis.`,
        },
        {
          title: 'Recognising strangulation',
          content: `No single feature reliably detects strangulation, and the classical signs often appear only when the bowel is already dead. The clinician should be alert to the following, and the presence of any one should prompt urgent CT or surgery.

| Clinical | Laboratory | Imaging |
|---|---|---|
| Constant rather than colicky pain | Rising white cell count | Reduced or absent wall enhancement on CT |
| Pain out of proportion to signs | Rising serum lactate | Mesenteric oedema, haziness or free fluid |
| Fever | Metabolic acidosis, raised base deficit | Closed-loop configuration, whirl sign |
| Tachycardia persisting after fluid resuscitation | Raised creatine kinase or amylase (non-specific) | Pneumatosis intestinalis, portal venous gas |
| Localised tenderness, guarding, rebound | Rising creatinine despite fluids | Free intraperitoneal gas (perforation) |
| Tender, tense, irreducible hernia with skin changes | | Thickened wall with target sign |

A normal lactate does not exclude strangulation, particularly early or in a short segment, and a raised lactate is not specific. Serial clinical examination by the same senior clinician remains the most valuable tool.`,
        },
        {
          title: 'Differential diagnosis',
          content: `Several conditions mimic mechanical obstruction, and some of them are made worse by an unnecessary laparotomy. Others, such as mesenteric ischaemia and typhoid perforation, need surgery as urgently as strangulation does.

| Condition | Distinguishing clues |
|---|---|
| Paralytic ileus | Recent surgery, sepsis, hypokalaemia or opioids; little colic; silent abdomen; gas throughout small and large bowel with no transition point |
| Acute colonic pseudo-obstruction | Elderly, immobile or critically ill patient; massive colonic dilatation with no mechanical cause on CT or contrast enema |
| Gastroenteritis | Diarrhoea prominent, abdomen soft, air–fluid levels without marked dilatation |
| Acute pancreatitis | Epigastric pain radiating to the back, markedly raised amylase or lipase, a sentinel loop |
| Acute mesenteric ischaemia | Pain out of proportion to signs, atrial fibrillation or vascular disease, acidosis; CT angiography is diagnostic |
| Perforated viscus, including typhoid perforation | Peritonitis, free gas on the erect chest film; in typhoid, a febrile illness of one to two weeks before the perforation |
| Retroperitoneal pathology | Ruptured aortic aneurysm, renal colic, retroperitoneal haematoma; reflex ileus |
| Medical causes | Diabetic ketoacidosis, uraemia, hypercalcaemia, hypothyroidism, sickle cell crisis, porphyria |

In a patient with sickle cell disease, abdominal crisis can mimic obstruction closely; the history, a falling haemoglobin and the response to supportive care help, but CT may still be needed.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations aim to confirm obstruction, locate it, identify its cause, detect strangulation and assess the physiological derangement. They must never delay resuscitation, nor delay surgery in a patient with obvious peritonitis or a strangulated hernia.`,
      subsections: [
        {
          title: 'Laboratory tests',
          content: `- **Full blood count**: leucocytosis suggests strangulation or sepsis but is neither sensitive nor specific; anaemia suggests colorectal cancer or chronic disease.
- **Urea, creatinine and electrolytes**: detect prerenal kidney injury, hypokalaemia, hyponatraemia and hypochloraemia; repeat at least daily during non-operative management.
- **Arterial or venous blood gas with lactate**: acidosis and a rising lactate point towards ischaemia.
- **Serum amylase or lipase**: a modest rise occurs in strangulation and perforation; a marked rise suggests pancreatitis, which can cause ileus and mimic obstruction.
- **Blood glucose, calcium and magnesium**, and **thyroid function** in pseudo-obstruction.
- **Group and save or crossmatch**, **clotting screen**, and **HIV screening** with consent, which is relevant to tuberculosis and to wound healing.
- **Blood cultures** if febrile, and a **pregnancy test** in women of reproductive age.`,
        },
        {
          title: 'Plain radiographs',
          content: `A supine abdominal radiograph and an erect chest radiograph remain the first imaging tests in many Nigerian hospitals and still give useful information.

| Feature | Small bowel | Large bowel |
|---|---|---|
| Position of loops | Central | Peripheral, framing the abdomen |
| Mucosal markings | Valvulae conniventes cross the whole width ("stack of coins") | Haustra cross only part of the width |
| Number of loops | Many | Few |
| Diameter | Dilated above about 3 cm | Dilated above about 6 cm (caecum above about 9 cm) |
| Contents | Often fluid-filled with little gas | Contain gas and faeces |

The "3, 6, 9" rule is a simple guide to upper normal diameters of small bowel, colon and caecum. An erect abdominal film shows multiple air–fluid levels, which are also seen in gastroenteritis and ileus, so it adds little; most units no longer request it routinely. The **erect chest radiograph** detects free subdiaphragmatic gas (perforation) and aspiration. Specific signs include:

- **Sigmoid volvulus**: a massively dilated, inverted U-shaped loop ("coffee bean" sign) arising from the pelvis and pointing to the right upper quadrant, with loss of haustra and overlap of the left colon (the "northern exposure" sign when it rises above the transverse colon).
- **Caecal volvulus**: a large gas-filled viscus displaced to the left upper or mid abdomen, often with small bowel dilatation.
- **Gallstone ileus**: Rigler triad of small bowel obstruction, gas in the biliary tree (pneumobilia) and an ectopic, often radio-opaque, gallstone.
- **Ascaris obstruction**: a mottled "whirlpool" or "cigar bundle" appearance of worms in the small bowel of a child.
- A gasless abdomen may indicate high obstruction, fluid-filled loops or closed-loop obstruction, and must not be taken as reassurance.`,
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis is the investigation of choice in adults where it is available, with sensitivity and specificity for high-grade obstruction above about 90% in most series. It answers each of the key questions.

- **Is there obstruction, and where?** Dilated proximal bowel, collapsed distal bowel, and a **transition point** at the junction. The "small bowel faeces" sign (particulate matter in a dilated loop) often lies just proximal to the transition point.
- **What is the cause?** A beak with no mass suggests an adhesive band; CT also shows hernias (including internal and obturator hernias), tumours, intussusception (target or sausage sign), gallstones, bezoars, strictures and volvulus (whirl sign of twisted mesentery).
- **Is the bowel ischaemic?** Reduced or absent mural enhancement, wall thickening, mesenteric fat stranding and fluid, free fluid, pneumatosis and portal venous gas.
- **Is it a closed loop?** A U- or C-shaped dilated loop with two adjacent transition points and radially arranged mesenteric vessels.

Oral contrast is not essential and may be poorly tolerated by a vomiting patient; intravenous contrast is the important component. In a patient with impaired renal function the risk of contrast nephropathy must be weighed against the diagnostic benefit; in practice the information is often worth it after rehydration.`,
        },
        {
          title: 'Ultrasound and contrast studies',
          content: `- **Ultrasound** is cheap, portable and free of radiation, and in skilled hands detects dilated fluid-filled loops (above about 2.5 cm), to-and-fro or absent peristalsis, free fluid and thickened walls. It is the first-line test for **intussusception** in children (target or doughnut sign), for pregnant women, and where CT is unavailable. It is operator-dependent and limited by gas.
- **Water-soluble contrast follow-through** (diatrizoate, Gastrografin) has both diagnostic and therapeutic roles in adhesive small bowel obstruction (see the management section).
- **Water-soluble contrast enema** distinguishes mechanical large bowel obstruction from pseudo-obstruction when CT is unavailable, and shows the "bird's beak" of sigmoid volvulus. Barium is avoided in suspected obstruction or perforation, because barium peritonitis is severe and inspissated barium can convert partial into complete obstruction.
- **Flexible sigmoidoscopy or colonoscopy** is both diagnostic and therapeutic in sigmoid volvulus and allows biopsy of a distal tumour.`,
        },
      ],
    },
    {
      title: 'Initial Resuscitation and the Management Decision',
      content: `Every patient with intestinal obstruction needs the same initial package, often called "drip and suck", regardless of the cause. Resuscitation and the decision about surgery proceed in parallel, not in sequence.`,
      subsections: [
        {
          title: 'Resuscitation for every patient',
          content: `1. Assess airway, breathing and circulation. Give oxygen if hypoxic and position the vomiting patient to protect the airway.
2. Insert two large-bore cannulae, take blood for the tests above, and start intravenous crystalloid (a balanced solution such as Hartmann solution is preferred; 0.9% saline is acceptable and useful when vomiting has caused hypochloraemic alkalosis), guided by heart rate, blood pressure, capillary refill, urine output and lactate. Severely dehydrated adults may need several litres over the first hours; give boluses with reassessment and take care in the elderly and those with cardiac disease.
3. Replace potassium once urine output is established, monitoring serum levels.
4. Insert a **wide-bore nasogastric tube** (for example 16–18 Fr), aspirate the stomach and leave it on free drainage with regular aspiration. This relieves vomiting and distension, reduces aspiration risk and allows the losses to be measured and replaced.
5. Insert a **urinary catheter** and keep an hourly fluid balance chart; aim for a urine output of at least 0.5 mL/kg/hour.
6. Give **analgesia**: intravenous opioid titrated to effect is appropriate and does not mask the signs of strangulation in a way that justifies withholding it.
7. Give **antibiotics** if strangulation, perforation or sepsis is suspected and before surgery, for example a cephalosporin with metronidazole according to local policy.
8. Give venous thromboembolism prophylaxis (low molecular weight heparin plus mechanical methods) unless surgery or bleeding risk makes it inappropriate.
9. Correct the underlying contributors to ileus: stop opioids where possible (in pseudo-obstruction), correct potassium, magnesium and calcium, and treat sepsis.
10. Inform the senior surgeon and the anaesthetist early; obstruction is a time-critical condition.`,
        },
        {
          title: 'Operate now, or try conservative care?',
          content: `After initial assessment the patient falls into one of three groups.

| Group | Examples | Plan |
|---|---|---|
| Urgent surgery after rapid resuscitation | Peritonitis, suspected strangulation, closed-loop obstruction, obstructed or strangulated external hernia, CT evidence of ischaemia, free gas | Theatre as soon as resuscitated, ideally within hours |
| Non-surgical decompression | Uncomplicated sigmoid volvulus, acute colonic pseudo-obstruction | Endoscopic decompression or neostigmine, with surgery if these fail |
| Trial of non-operative management | Adhesive small bowel obstruction without strangulation, early postoperative obstruction, subacute obstruction in known Crohn disease, incomplete obstruction from peritoneal malignancy | Drip and suck, water-soluble contrast challenge, close review, surgery if not resolving |

The old aphorism "never let the sun rise or set on an obstructed bowel" was written for hernias and strangulation, and it still applies to them. It does not apply to adhesive obstruction without signs of ischaemia, most of which resolve without operation. Equally, the maxim that a "virgin abdomen" (no previous surgery) must always be explored is now debated: in patients with no previous surgery, adhesions are still found in a proportion, and some guidelines accept a cautious non-operative trial when CT shows no other cause. In a Nigerian setting without reliable CT, a virgin abdomen with obstruction should generally be explored, because hernia, tumour, volvulus and tuberculosis are all common.`,
        },
      ],
    },
    {
      title: 'Adhesive Small Bowel Obstruction',
      content: `Adhesions are fibrous bands that form between peritoneal surfaces after injury, most commonly from surgery, but also from infection (appendicitis, pelvic inflammatory disease, tuberculosis), endometriosis and radiation. They may cause obstruction by kinking, by compression under a band or by acting as a pivot for volvulus. Lower abdominal and pelvic operations, including appendicectomy, hysterectomy and caesarean section, carry a particular risk. The main evidence-based guidance is the World Society of Emergency Surgery (WSES) Bologna guidelines, whose 2017 update was published in 2018.`,
      subsections: [
        {
          title: 'Non-operative management',
          content: `In the absence of strangulation, peritonitis or a closed loop, most adhesive obstructions settle with nasogastric decompression, fluids and electrolyte correction. Repeated clinical review is essential, at least every few hours initially, ideally by the same senior clinician, with daily electrolytes and serial lactate if there is doubt.

The Bologna guidelines suggest that non-operative management can be continued for up to **72 hours** in the absence of signs of strangulation. If the obstruction has not resolved by then, surgery is recommended, because the chance of resolution falls and the risk of a missed ischaemic segment and of malnutrition rises. Any deterioration at any time (increasing pain, tenderness, fever, tachycardia, rising lactate) ends the conservative trial at once.`,
        },
        {
          title: 'Water-soluble contrast challenge',
          content: `Gastrografin (sodium and meglumine diatrizoate) is hyperosmolar. It draws fluid into the lumen, reduces wall oedema and may stimulate peristalsis, and it shows whether contrast can pass the obstruction.

1. After initial decompression, give **100 mL of water-soluble contrast** orally or through the nasogastric tube, then clamp the tube for a few hours if tolerated.
2. Take a plain abdominal radiograph, commonly at about 6–8 hours and if needed again at 24 hours.
3. If contrast reaches the colon within 24 hours, the obstruction is highly likely to resolve without surgery; feeding can begin.
4. If contrast has not reached the colon by 24 hours, non-operative management is likely to fail and surgery should be planned.

Meta-analyses have shown that contrast in the colon predicts resolution with high sensitivity and specificity, and that the challenge reduces the need for surgery and shortens hospital stay without increasing complications. Aspiration of the hyperosmolar contrast can cause severe pneumonitis, so it must not be given to a patient who is vomiting uncontrollably or cannot protect the airway. It is cheap and widely available, which makes it particularly valuable in our setting.`,
        },
        {
          title: 'Surgery for adhesive obstruction',
          content: `- **Indications**: signs of strangulation or peritonitis, closed-loop obstruction, failure to resolve within about 72 hours, failure of the contrast challenge, and recurrent obstruction affecting quality of life.
- **Approach**: open laparotomy remains standard in most Nigerian centres. Laparoscopic adhesiolysis is an option in selected patients (few previous operations, moderate distension, a likely single band) in experienced hands, with a low threshold for conversion.
- **Technique**: enter the abdomen away from previous scars where possible, because bowel is often adherent beneath them. Follow collapsed bowel proximally from the caecum to find the transition point; divide the causative band. Limit adhesiolysis to what is needed to relieve the obstruction, because extensive adhesiolysis increases enterotomies and operating time and does not prevent recurrence. Assess viability and resect only non-viable bowel.
- **Recurrence**: adhesive obstruction recurs in a substantial proportion of patients whether managed conservatively or operatively, and each operation creates new adhesions. Adhesion barriers (such as hyaluronate–carboxymethylcellulose membranes) reduce adhesion formation but are expensive and their effect on recurrent obstruction is modest.`,
        },
      ],
    },
    {
      title: 'Obstructed Hernia and Other Small Bowel Causes',
      content: `Beyond adhesions, the surgeon must recognise the causes that will not settle without operation and that carry particular risks.`,
      subsections: [
        {
          title: 'Obstructed and strangulated hernia',
          content: `An **irreducible** (incarcerated) hernia cannot be returned to the abdomen; an **obstructed** hernia contains bowel that is obstructed; a **strangulated** hernia has a compromised blood supply. Femoral hernias have the highest risk of strangulation because of the narrow, rigid femoral canal; inguinal hernias are the commonest to strangulate in absolute numbers in men. Umbilical and paraumbilical hernias in obese multiparous women, and incisional hernias with narrow necks, are other common sites in our practice.

- Clinically there is a tense, tender, irreducible swelling, no cough impulse, and features of obstruction; skin redness or discolouration suggests strangulation.
- **Management**: resuscitate rapidly and operate urgently. Do not attempt forceful reduction (taxis), because reduction "en masse" can return a gangrenous loop or the hernia still constricted by its neck into the abdomen.
- At operation, open the sac and hold the contents before dividing the constricting ring, so that bowel cannot slip back unexamined. If it does slip back, the bowel must be found and inspected, through the hernia incision, a separate laparotomy or laparoscopy.
- Resect non-viable bowel. Repair of the hernia defect follows; in a contaminated field, many surgeons avoid permanent mesh and use a tissue repair, although lightweight mesh in clean-contaminated fields is increasingly accepted.
- In a **Richter hernia** only part of the antimesenteric wall is trapped, so the patient may have little obstruction but a necrotic patch that perforates. In a **Maydl hernia** (hernia-en-W), the strangulated loop lies inside the abdomen between two loops in the sac and must be specifically inspected.
- An **obturator hernia** occurs typically in thin, elderly, multiparous women. It is rarely palpable; pain along the medial thigh made worse by extension, abduction or internal rotation of the hip (the Howship–Romberg sign) is a clue, and CT makes the diagnosis. It is usually approached through a lower midline laparotomy or laparoscopically.
- **Internal hernias** (paraduodenal, transmesenteric, through the foramen of Winslow, or through defects after previous surgery) cause closed-loop obstruction with few external signs; CT shows clustered loops in an abnormal position.`,
        },
        {
          title: 'Intussusception, gallstone ileus and bezoar',
          content: `- **Adult intussusception** is uncommon and, unlike in children, usually has a lead point, frequently a tumour. Reduction is not usually attempted for colonic intussusception, because the lead point may be malignant; the segment is resected with oncological margins. Small bowel intussusception with a clearly benign cause may be reduced before resection.
- **Gallstone ileus** occurs mainly in elderly women: a large gallstone erodes through a cholecystoenteric fistula and impacts, most often at the terminal ileum. Treatment is enterotomy proximal to the stone (on healthy bowel), extraction and closure, with a search for further stones. Cholecystectomy and fistula repair at the same operation are usually avoided in frail patients.
- **Bezoars** (phytobezoars from vegetable fibre, trichobezoars from hair, and pharmacobezoars) cause obstruction particularly after gastric surgery. At laparotomy the bezoar can often be milked into the caecum; otherwise an enterotomy is performed.
- **Primary small bowel volvulus** (twisting of the small bowel on its mesentery with no band, adhesion or malrotation) is rare in Western practice but is reported more often from Africa, the Middle East and Asia, sometimes after a large meal following a fast. It presents with sudden severe pain and early shock and needs emergency laparotomy: untwist if viable, resect if gangrenous.`,
        },
        {
          title: 'Tuberculosis, malignancy and Crohn disease',
          content: `- **Abdominal tuberculosis** commonly affects the ileocaecal region. Obstruction arises from strictures, a hypertrophic ileocaecal mass or matted adhesions in tuberculous peritonitis, and typically presents as recurrent subacute obstruction with weight loss and fever. Many patients settle with conservative management and antituberculous therapy. Surgery is indicated for complete obstruction, perforation or failure of medical therapy, and should be conservative: strictureplasty or limited resection such as a limited ileocaecal resection. Tissue must be sent for histology and culture.
- **Malignant small bowel obstruction** may be due to primary tumours (lymphoma, adenocarcinoma, neuroendocrine tumour, gastrointestinal stromal tumour) or, more commonly, peritoneal metastases from colorectal, gastric or ovarian cancer. In disseminated disease, the decision to operate requires frank discussion of prognosis; options include bypass, a venting gastrostomy and medical management with antiemetics, antisecretory drugs (such as octreotide or hyoscine butylbromide) and corticosteroids.
- **Crohn disease** strictures causing subacute obstruction are usually managed medically first; fibrotic strictures may need strictureplasty or limited resection. Crohn disease is uncommon in Nigeria and abdominal tuberculosis must be excluded first.`,
        },
        {
          title: 'Early postoperative obstruction',
          content: `Obstruction within the first 30 days after laparotomy is difficult to distinguish from prolonged ileus. Most cases are due to fibrinous (immature) adhesions and resolve with conservative care, and reoperation at 10–21 days is hazardous because of dense, vascular adhesions. CT helps to distinguish ileus from mechanical obstruction and to identify an abscess, an internal hernia through a mesenteric defect, or an anastomotic problem. Surgery is required for strangulation, a closed loop or a specific mechanical cause such as port-site or fascial dehiscence herniation.`,
        },
      ],
    },
    {
      title: 'Large Bowel Obstruction',
      content: `Large bowel obstruction is less common than small bowel obstruction but carries a higher mortality, because patients are often elderly, the cause is often malignant, and a competent ileocaecal valve creates a closed loop at risk of caecal perforation. A caecal diameter above about 12 cm, especially with caecal tenderness, warns of impending perforation.`,
      subsections: [
        {
          title: 'Malignant large bowel obstruction',
          content: `Colorectal cancer causing obstruction is most often in the sigmoid or descending colon, where the lumen is narrower and the stool more solid. Right-sided tumours obstruct less often. In obstructed patients, emergency surgery carries higher morbidity and mortality than elective surgery, and the aim is to relieve obstruction safely while giving the best chance of cure.

| Site and situation | Options |
|---|---|
| Right colon or transverse colon to the splenic flexure | Right or extended right hemicolectomy with primary ileocolic anastomosis in most patients; ileostomy with mucous fistula if unstable or peritonitis |
| Left colon, fit patient, good conditions | Segmental resection with primary anastomosis, with or without a covering loop ileostomy |
| Left colon, unstable, peritonitis, poor tissues, frail | Hartmann procedure (resection, end colostomy, closed rectal stump) |
| Left colon, unresectable or palliative | Self-expanding metal stent or defunctioning stoma |
| Left colon, potentially curable, where expertise exists | Stent as a bridge to elective surgery, or decompressing stoma followed by elective resection |
| Rectal cancer | Defunctioning loop colostomy, staging, then neoadjuvant therapy and definitive surgery |

**Subtotal colectomy** with ileorectal anastomosis is an option when the caecum is ischaemic or perforated, or when synchronous tumours are present. The 2017 WSES guidelines on obstructing left colon cancer and the ESGE stent guidelines accept stenting as a bridge to surgery in selected patients at centres with expertise, while noting concerns about perforation and long-term oncological outcome. In most Nigerian centres stenting is not routinely available, and the choice lies between primary resection and Hartmann procedure or a staged approach with an initial stoma.

Before operating, stage the disease where possible (CT of the chest, abdomen and pelvis, and carcinoembryonic antigen). At operation, follow oncological principles: high vascular ligation, adequate margins and en bloc resection of adherent structures. Counsel and mark the stoma site preoperatively whenever circumstances permit.`,
        },
        {
          title: 'Sigmoid volvulus',
          content: `Sigmoid volvulus occurs when a long, redundant sigmoid loop on a narrow mesentery twists, usually anticlockwise, around its mesenteric axis, creating a closed loop. It presents with sudden or gradual gross abdominal distension, colicky pain, absolute constipation and often a history of similar, self-resolving episodes. Vomiting is late. The plain radiograph is often diagnostic.

1. **Resuscitate** and look for signs of gangrene: peritonitis, fever, persistent tachycardia, shock, blood-stained effluent, and dark or necrotic mucosa on endoscopy.
2. **Without gangrene**: perform endoscopic decompression. Rigid sigmoidoscopy with passage of a well-lubricated flatus tube, or flexible sigmoidoscopy, untwists the loop in most patients, with a rush of gas and liquid stool. Leave the tube in place for 24–48 hours and inspect the mucosa for ischaemia.
3. **After successful decompression**: recurrence is common, so offer **sigmoid colectomy during the same admission** once the patient is fit, usually within a few days, with primary anastomosis after bowel preparation. In patients too frail for surgery, options include accepting the risk of recurrence or percutaneous endoscopic colostomy, where available.
4. **With gangrene, perforation, failed decompression or no endoscopy**: emergency laparotomy. If the bowel is viable, untwist and resect with primary anastomosis or perform a Hartmann procedure according to the patient's condition and the state of the bowel. If gangrenous, resect without untwisting first (to avoid releasing toxins and bacteria into the circulation) and generally perform a Hartmann procedure or, in a stable patient with healthy ends, primary anastomosis.

Sigmoidopexy or mesosigmoidoplasty (operations that fix or broaden the mesentery without resection) have been used in some African centres but have higher recurrence rates than resection. Many African surgeons perform resection with primary anastomosis in selected emergency cases with good results; the decision depends on the patient's physiology and the bowel.`,
        },
        {
          title: 'Ileosigmoid knotting',
          content: `In ileosigmoid knotting a loop of ileum wraps around the base of the sigmoid colon (or vice versa), creating a double closed loop. Both segments quickly become gangrenous. It typically affects young and middle-aged men and is classically associated with eating a single large meal after fasting, although the evidence for this is observational.

Clinically the patient has severe pain, early shock, vomiting and distension that is less marked than in pure sigmoid volvulus; the radiograph may show both small and large bowel dilatation. **Endoscopic decompression is contraindicated** and dangerous. The patient needs rapid resuscitation and emergency laparotomy: resect the gangrenous segments without first attempting to untie the knot (which may tear the friable bowel), restore small bowel continuity by anastomosis, and manage the colon by Hartmann procedure or primary anastomosis depending on conditions. Mortality is high.`,
        },
        {
          title: 'Caecal volvulus and acute pseudo-obstruction',
          content: `**Caecal volvulus** results from a mobile, incompletely fixed caecum and ascending colon twisting on its mesentery (or folding upwards, the caecal bascule). It affects younger adults than Western sigmoid volvulus. Endoscopic decompression rarely succeeds and risks perforation, so management is operative: **right hemicolectomy** with primary anastomosis is the procedure of choice, with an ileostomy if the patient is unstable or the bowel gangrenous. Caecopexy alone has a higher recurrence rate.

**Acute colonic pseudo-obstruction** (Ogilvie syndrome) is massive colonic dilatation without a mechanical cause, typically in elderly, immobile or critically ill patients, after orthopaedic, cardiac or pelvic surgery or caesarean section, and with electrolyte disturbances, opioids and anticholinergic drugs.

1. Exclude mechanical obstruction by CT or water-soluble contrast enema.
2. Conservative management: stop precipitating drugs, correct potassium, magnesium and calcium, nil by mouth, nasogastric and rectal tubes, mobilise or position prone or knee–chest, and treat the underlying illness. Most cases resolve within a few days.
3. If the caecum is greatly distended (above about 12 cm) or conservative care fails after about 48–72 hours, and there is no perforation or peritonitis, give **neostigmine 2 mg intravenously** over 3–5 minutes with continuous cardiac monitoring and atropine available for bradycardia. A randomised trial showed rapid decompression in most patients. Contraindications include bradycardia, recent myocardial infarction, severe bronchospasm and mechanical obstruction.
4. Colonoscopic decompression if neostigmine fails or is contraindicated.
5. Surgery (caecostomy, or resection if ischaemic or perforated) for perforation, peritonitis or failure of other measures.`,
        },
      ],
    },
    {
      title: 'Operative Principles',
      content: `Laparotomy for intestinal obstruction is one of the most common emergency operations a surgical resident performs, and one of the most likely to go wrong in tired hands at night. The principles are the same for most causes.`,
      subsections: [
        {
          title: 'Preparation and approach',
          content: `- Resuscitate, but do not over-delay surgery in strangulation; resuscitation continues in theatre.
- Obtain informed consent that includes the possibility of bowel resection and a stoma, and mark potential stoma sites.
- Give prophylactic antibiotics at induction. The anaesthetist should use rapid sequence induction after aspirating the nasogastric tube, because the risk of aspiration is high.
- Use a midline laparotomy for most cases; a groin incision suffices for many obstructed inguinal and femoral hernias, with a low threshold for laparotomy if bowel slips back or is non-viable. Open carefully, because distended loops lie directly under the peritoneum and are easily injured.`,
        },
        {
          title: 'Finding the cause and assessing viability',
          content: `1. Look at the collapsed bowel: following collapsed small bowel proximally from the caecum leads to the transition point. In large bowel obstruction, examine the caecum first for viability and impending perforation.
2. Deliver the obstructed segment gently, relieve the cause (divide a band, reduce a hernia, untwist a volvulus) and wrap the bowel in warm, moist packs.
3. **Assess viability** after 5–10 minutes of warm packing and correction of hypotension and hypoxia.

| Feature | Viable bowel | Non-viable bowel |
|---|---|---|
| Colour | Pink, regains colour | Black, dark green or grey |
| Sheen | Glistening serosa | Dull, loss of sheen |
| Peristalsis | Present, can be stimulated | Absent |
| Mesenteric pulsation | Present | Absent |
| Bleeding from a cut edge | Bright red | Dark or absent |
| Consistency | Normal tone | Thin, friable, flaccid |

Adjuncts such as Doppler ultrasound, fluorescein or indocyanine green fluorescence angiography exist but are rarely available. Where viability is doubtful over a long segment, and resection would leave a short bowel, a planned **second-look laparotomy** after 24–48 hours is safer than extensive resection. Constriction rings at the neck of a hernia or a band should be inspected; a ring that does not recover may be invaginated with seromuscular sutures or resected.`,
        },
        {
          title: 'Decompression, resection and stoma decisions',
          content: `- **Decompression** of grossly distended small bowel makes closure easier and may aid recovery. Milk contents retrogradely to the stomach for aspiration by the anaesthetist through the nasogastric tube, gently and without tearing the mesentery. Avoid enterotomy for decompression where possible because of contamination; if needed, use a purse-string and a sucker. An on-table colonic lavage is an option before primary anastomosis in left-sided obstruction.
- **Resection** removes all non-viable bowel with a margin of healthy, bleeding bowel at each end.
- **Anastomosis or stoma**: primary anastomosis is preferred in a stable patient with healthy, well-perfused, tension-free ends. A stoma (end ileostomy, double-barrelled stoma, or Hartmann procedure) is safer in shock, severe faecal peritonitis, gross oedema, malnutrition (low albumin), immunosuppression and when the surgeon is inexperienced. A defunctioned anastomosis is a compromise.
- **Damage control surgery**: in a physiologically exhausted patient (acidosis, hypothermia, coagulopathy), resect the dead bowel, leave the ends stapled or tied, apply a temporary abdominal closure, resuscitate in intensive care and return within 24–48 hours for reconstruction.
- **Closure**: close the fascia with a continuous slowly absorbable suture using a small-bites technique where possible. If closure is under tension, consider temporary closure to avoid abdominal compartment syndrome. In contaminated wounds, leave the skin open or use delayed primary closure.
- Send resected specimens for histology, especially in volvulus (to exclude malignancy) and in suspected tuberculosis.`,
        },
      ],
    },
    {
      title: 'Complications and Postoperative Care',
      content: `Complications arise from the disease (hypovolaemia, sepsis, aspiration, perforation), from the operation and from the patient's comorbidity. Many can be anticipated and prevented.`,
      subsections: [
        {
          title: 'Postoperative care',
          content: `- Continue fluid balance monitoring, electrolyte replacement (especially potassium and magnesium) and nasogastric drainage until output falls and bowel function returns. Remove the tube early when possible.
- Begin oral intake early as tolerated, within an enhanced recovery approach adapted to the emergency setting. Patients with prolonged ileus or severe malnutrition need nutritional support, enteral where possible and parenteral if the gut cannot be used for more than about a week.
- Give thromboprophylaxis, chest physiotherapy, early mobilisation and adequate analgesia, minimising opioids.
- Stoma care and counselling should begin early; high-output ileostomies need careful fluid and electrolyte management.`,
        },
        {
          title: 'Complications to anticipate',
          content: `| Complication | Features | Management |
|---|---|---|
| Aspiration pneumonia | Hypoxia, fever, chest signs | Prevention by nasogastric decompression and rapid sequence induction; antibiotics, physiotherapy |
| Acute kidney injury | Oliguria, rising creatinine | Adequate resuscitation; avoid nephrotoxins |
| Surgical site infection | Wound erythema and discharge | Open and drain the wound, dressings |
| Intra-abdominal abscess | Swinging fever, ileus, tenderness | CT-guided or open drainage, antibiotics |
| Anastomotic leak | Peritonitis, sepsis, enteric fluid in drain, often days 3–7 | Resuscitate, relaparotomy, usually stoma formation |
| Prolonged ileus | Distension, vomiting, no flatus | Correct electrolytes, reduce opioids, exclude mechanical cause |
| Enterocutaneous fistula | Enteric content through the wound | SNAP principles: sepsis control and skin care, nutrition, definition of the anatomy, then a planned procedure |
| Short bowel syndrome | High output, malnutrition after extensive resection | Nutritional support, antimotility drugs, specialist care |
| Burst abdomen | Serosanguinous discharge, then evisceration | Cover with moist packs, return to theatre |
| Recurrent obstruction | Further adhesive episodes | As for adhesive obstruction |

Refeeding syndrome is a risk in malnourished patients after several days without food; start feeding cautiously with phosphate, potassium, magnesium and thiamine replacement.`,
        },
        {
          title: 'Prognosis',
          content: `The outcome depends mainly on the presence of strangulation, the delay before treatment, the patient's age and comorbidity, and the underlying cause. Simple adhesive obstruction managed promptly has a low mortality; strangulated obstruction with resection carries a much higher mortality, particularly in the elderly and when perforation and faecal peritonitis have occurred. Delay in presentation and in surgery, which is common in our setting because of distance, cost and initial visits to traditional or patent-medicine practitioners, is repeatedly identified in African series as a major contributor to death. Malignant obstruction carries the prognosis of the underlying cancer, and patients with obstruction from colorectal cancer have a worse stage-for-stage outcome than those operated electively. Risk prediction tools such as P-POSSUM and the National Emergency Laparotomy Audit risk calculator help to inform consent and to plan postoperative critical care.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Elderly and Pregnancy',
      content: `Intestinal obstruction looks different at the extremes of life and in pregnancy, and the causes, the speed of deterioration and the priorities of management change accordingly.`,
      subsections: [
        {
          title: 'Children',
          content: `The causes vary with age, and neonatal obstruction is a specialty of its own; a brief outline is enough here.

| Age | Common causes |
|---|---|
| Neonate | Duodenal, jejunal and ileal atresia, malrotation with midgut volvulus, meconium ileus, Hirschsprung disease, anorectal malformation |
| Infant (about 3 months to 2 years) | Intussusception, obstructed inguinal hernia, malrotation |
| Older child | Ascaris bolus, adhesions, obstructed hernia, intussusception with a lead point, abdominal tuberculosis |

- **Bilious vomiting in a neonate is malrotation with midgut volvulus until proved otherwise**; an urgent upper gastrointestinal contrast study (or immediate laparotomy if unstable) is required, because the entire midgut may be lost within hours.
- **Intussusception** classically presents with paroxysmal crying and drawing up of the legs, vomiting, a sausage-shaped mass and redcurrant jelly stool, although the full triad is often absent. Ultrasound is diagnostic. In a stable child without peritonitis, pneumatic or hydrostatic reduction under imaging guidance is first-line where available; surgery is indicated for peritonitis, perforation, shock or failed reduction. Late presentation, common in Nigeria, means more children need laparotomy and resection.
- **Ascaris lumbricoides** obstruction occurs in children with a heavy worm load. Most settle with conservative management (nasogastric drainage, fluids and, after the acute episode settles, anthelmintics); some advise against giving anthelmintics during the acute obstruction because dying worms may form a tighter bolus. Surgery is needed for complete obstruction, volvulus or perforation, when the worms are milked into the colon or removed by enterotomy.
- Children dehydrate quickly; calculate fluid deficits and maintenance by weight, and involve the paediatric surgeon and anaesthetist early.`,
        },
        {
          title: 'The elderly',
          content: `Elderly patients present later, with fewer peritoneal signs and less fever, and are more likely to have malignancy, volvulus, gallstone ileus, faecal impaction, strangulated femoral or obturator hernia and pseudo-obstruction. Confusion may be the dominant symptom. Comorbidity, frailty and polypharmacy increase the risks of surgery and of delay alike. A formal frailty assessment, early senior involvement, and an honest discussion with the patient and family about goals of care should accompany the surgical decision. Delirium prevention, careful fluid management and early mobilisation improve outcomes.`,
        },
        {
          title: 'Pregnancy',
          content: `Intestinal obstruction is uncommon in pregnancy but carries risk to both mother and fetus. The commonest causes are **adhesions** (often from a previous caesarean section or appendicectomy) and **volvulus**, particularly sigmoid volvulus, which tends to occur in the third trimester as the enlarging uterus displaces a redundant sigmoid colon. Onset is more frequent at times of rapid change in uterine size: around the middle of pregnancy, near term and in the puerperium.

- Diagnosis is often delayed because vomiting, constipation and abdominal discomfort are attributed to pregnancy.
- Ultrasound and MRI without gadolinium are preferred imaging; a plain abdominal radiograph or CT should not be withheld when clinically necessary, because the radiation dose is small compared with the risk of missed strangulation.
- Manage jointly with the obstetric team: left lateral tilt, fetal monitoring, aggressive resuscitation and thromboprophylaxis. Surgery should not be delayed by pregnancy when indicated; endoscopic decompression of sigmoid volvulus is reasonable in early pregnancy without gangrene. In the third trimester, caesarean section may be needed to obtain access. Fetal loss and maternal mortality rise with strangulation and delay.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Much of the evidence on obstruction comes from hospitals with immediate CT, interventional radiology, colonic stents and intensive care beds. Nigerian surgeons must make the same decisions with fewer tools, and good outcomes are still achievable with sound clinical judgement and attention to basics.`,
      subsections: [
        {
          title: 'Diagnosis without CT',
          content: `- A careful history and examination, including the hernial orifices and rectum, establishes the diagnosis and level in most patients.
- The supine abdominal radiograph and erect chest radiograph remain valuable, especially for sigmoid volvulus, gallstone ileus and perforation.
- **Point-of-care ultrasound** by the surgical team detects dilated fluid-filled loops, absent peristalsis, free fluid and intussusception, and is cheap and repeatable.
- The **Gastrografin challenge** requires only contrast, a radiograph and a sensible protocol, and offers both diagnosis and treatment in adhesive obstruction.
- **Serial examination** by the same senior clinician, with a low threshold for surgery when strangulation cannot be excluded, is the main safety net. When in doubt in a setting without CT, it is safer to operate than to wait.`,
        },
        {
          title: 'Systems, delays and adaptations',
          content: `- **Late presentation** is the biggest single problem. Community education about hernias and about early hospital attendance for abdominal pain, and elective repair of hernias before they obstruct, would prevent many deaths.
- **Elective hernia repair** programmes, including outreach surgical camps, reduce emergency presentations.
- Stocking nasogastric tubes, urinary catheters, crystalloids, potassium and Gastrografin in the emergency room, and having a standard admission protocol for suspected obstruction, saves time.
- **Rigid sigmoidoscopy** with a flatus tube is cheap, effective decompression for sigmoid volvulus and should be available in every emergency unit.
- Where stents are unavailable, a staged approach with a defunctioning stoma or a Hartmann procedure is a safe option for obstructing left colon cancer; anastomosis should be undertaken only by an experienced surgeon in a stable patient.
- Stoma appliances are costly and sometimes unobtainable; early stoma counselling, improvised appliances and planned reversal reduce the burden.
- Intensive care beds are scarce; early recognition, damage control surgery and good ward-level monitoring (with an early warning score) partly compensate.
- Audit of emergency laparotomy outcomes, including delays from admission to theatre, is an achievable quality improvement project for every surgical department.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Intestinal obstruction is classified by level, completeness, onset, site of cause and blood supply; strangulation is the main determinant of mortality',
    'The four cardinal features are colicky pain, vomiting, distension and absolute constipation, and their timing indicates the level of obstruction',
    'Adhesions are the commonest cause of small bowel obstruction worldwide, but obstructed external hernias remain a leading cause in Nigeria, so every hernial orifice must be examined',
    'Colorectal cancer is the commonest cause of large bowel obstruction globally, while sigmoid volvulus is a major cause in Africa, often in young adult men',
    'Closed-loop obstruction cannot decompress and progresses rapidly to strangulation and perforation; it is a surgical emergency',
    'No single clinical, laboratory or imaging feature reliably excludes strangulation; constant pain, persistent tachycardia, fever, peritonism and rising lactate demand urgent action',
    'Contrast-enhanced CT is the investigation of choice where available; it identifies the transition point, cause, closed loops and ischaemia',
    'Every patient needs resuscitation with intravenous fluid, potassium replacement, nasogastric decompression, urinary catheter and analgesia, in parallel with the surgical decision',
    'Uncomplicated adhesive small bowel obstruction can be managed non-operatively for up to about 72 hours; contrast reaching the colon within 24 hours of a Gastrografin challenge predicts resolution',
    'Uncomplicated sigmoid volvulus is decompressed endoscopically and then electively resected in the same admission because recurrence is common; ileosigmoid knotting must never be decompressed endoscopically',
    'Caecal volvulus is treated by right hemicolectomy, and acute colonic pseudo-obstruction by correcting causes and, if needed, intravenous neostigmine with cardiac monitoring',
    'At laparotomy, assess viability after warm packing and correction of physiology; choose a stoma over anastomosis in shock, peritonitis, poor tissues or malnutrition',
  ],

  examTips: [
    'Structure every answer on intestinal obstruction around the five classification axes, and always state whether strangulation is present before discussing management',
    'Know the "3, 6, 9" rule for bowel diameters and be able to describe the radiograph of sigmoid volvulus, Rigler triad of gallstone ileus, and small versus large bowel distinguishing features',
    'For adhesive obstruction, quote the Bologna guidelines: up to 72 hours of non-operative management without strangulation, and the 100 mL water-soluble contrast challenge with a radiograph at 24 hours',
    'In the clinical examination, never forget the hernial orifices and the digital rectal examination; examiners frequently set a missed femoral hernia as the cause',
    'Be ready to discuss the options for obstructing left colon cancer (primary anastomosis, Hartmann procedure, stent as bridge, staged stoma) and justify your choice for the patient described',
    'Contrast the West African and Western patterns of obstruction, with sigmoid volvulus, ileosigmoid knotting and obstructed hernias prominent in our setting',
    'State the dose and precautions for neostigmine in pseudo-obstruction: 2 mg intravenously slowly, with cardiac monitoring and atropine at hand, after excluding mechanical obstruction',
  ],

  clinicalPearls: [
    'A change from colicky to constant pain, or tachycardia that persists after adequate fluid resuscitation, is strangulation until proved otherwise',
    'A gasless abdominal radiograph in a vomiting patient may mean fluid-filled loops or a closed loop, not the absence of obstruction',
    'A small femoral hernia in an obese elderly woman is the classic missed cause of small bowel obstruction; feel below and lateral to the pubic tubercle',
    'A caecum above about 12 cm in diameter, especially if tender, warns of impending perforation in large bowel obstruction or pseudo-obstruction',
    'After decompressing sigmoid volvulus, inspect the mucosa: dark, blue-black or ulcerated mucosa, or blood-stained effluent, indicates ischaemia and the need for surgery',
    'Shock out of proportion to distension in a young man with obstruction suggests ileosigmoid knotting; resect without untying the knot',
    'At laparotomy, hold the contents of a hernial sac before dividing the constricting ring, or a gangrenous loop may slip back into the abdomen unexamined',
    'In the elderly, confusion, mild distension and little tenderness may be the only signs of a strangulated obstruction',
  ],

  commonMistakes: [
    'Delaying surgery in a patient with signs of strangulation or an obstructed hernia in order to complete investigations or "optimise" for many hours',
    'Continuing non-operative management of adhesive obstruction beyond 72 hours, or despite deterioration, without a clear plan or senior review',
    'Failing to examine the hernial orifices and rectum, and so missing a strangulated femoral or Richter hernia or a rectal tumour',
    'Under-resuscitating the patient, ignoring third-space losses and hypokalaemia, and taking an unprepared patient with prerenal kidney injury to theatre',
    'Attempting endoscopic decompression in ileosigmoid knotting, gangrenous sigmoid volvulus or caecal volvulus',
    'Giving barium to a patient with suspected obstruction or perforation, or giving Gastrografin to a patient who cannot protect the airway',
    'Performing a primary anastomosis in a shocked, malnourished patient with faecal peritonitis, rather than a stoma or damage control approach',
    'Untwisting a gangrenous volvulus before clamping and resecting it, releasing toxins and bacteria into the circulation',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on intestinal obstruction.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.',
    'Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.',
    'Pisano M, Zorcolo L, Merli C, et al. 2017 WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation. World J Emerg Surg. 2018;13:36.',
    'Vogel JD, Feingold DL, Stewart DB, et al. Clinical practice guidelines for colon volvulus and acute colonic pseudo-obstruction. Dis Colon Rectum. 2016;59(7):589–600.',
    'Ponec RJ, Saunders MD, Kimmey MB. Neostigmine for the treatment of acute colonic pseudo-obstruction. N Engl J Med. 1999;341(3):137–141.',
    'Branco BC, Barmparas G, Schnüriger B, et al. Systematic review and meta-analysis of the diagnostic and therapeutic role of water-soluble contrast agent in adhesive small bowel obstruction. Br J Surg. 2010;97(4):470–478.',
    'van Hooft JE, Veld JV, Arnold D, et al. Self-expandable metal stents for obstructing colonic and extracolonic cancer: European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2020. Endoscopy. 2020;52(5):389–407.',
    'Royal College of Anaesthetists. National Emergency Laparotomy Audit (NELA) annual reports. London: RCoA.',
    'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. Accra: Ghana Publishing Corporation.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 46-year-old woman who had a caesarean section 8 years ago presents with 24 hours of colicky central abdominal pain, bilious vomiting and distension, still passing a little flatus. Pulse is 92/min after 2 litres of crystalloid, temperature 37.2 °C, and the abdomen is distended, mildly and diffusely tender without guarding. Lactate is normal and CT shows small bowel obstruction with a transition point in the pelvis and no features of ischaemia. What is the most appropriate next step?`,
      options: [
        `Immediate laparotomy and adhesiolysis`,
        `Laparoscopic adhesiolysis within 6 hours`,
        `Continue nasogastric decompression and give 100 mL of water-soluble contrast with a radiograph to follow`,
        `Barium follow-through to define the site of obstruction`,
        `Discharge with oral laxatives and outpatient review`,
      ],
      correctAnswer: 2,
      explanation: `This is uncomplicated adhesive small bowel obstruction: previous surgery, partial obstruction, no clinical, biochemical or CT signs of strangulation. The Bologna guidelines recommend non-operative management with a water-soluble contrast challenge, which is both diagnostic and therapeutic. Immediate laparotomy or early laparoscopy is unnecessary in the absence of ischaemia and exposes the patient to avoidable risk. Barium is contraindicated in obstruction, and discharge with laxatives ignores an active obstruction.`,
    },
    {
      id: 'q2',
      question: `A 72-year-old obese woman presents with 2 days of vomiting and abdominal distension. She has never had an operation. The abdomen is distended and tympanitic with mild tenderness, and plain radiographs show dilated central small bowel loops. Which examination finding is most likely to explain her obstruction?`,
      options: [
        `A small, tense, tender lump below and lateral to the pubic tubercle on the right`,
        `A large, soft, reducible paraumbilical swelling`,
        `A palpable, non-tender gallbladder`,
        `A hard, craggy liver edge`,
        `A soft, reducible lump above and medial to the pubic tubercle`,
      ],
      correctAnswer: 0,
      explanation: `A small, tense, tender lump below and lateral to the pubic tubercle is a strangulated femoral hernia, the classic missed cause of small bowel obstruction in an obese elderly woman without previous surgery. A reducible hernia, whether paraumbilical or inguinal (above and medial to the tubercle), is not causing the obstruction. A palpable gallbladder suggests distal biliary obstruction, and a craggy liver suggests metastatic disease, which may coexist but does not explain acute obstruction as directly.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old farmer from Enugu presents with 2 days of gross abdominal distension, colicky lower abdominal pain and absolute constipation. He reports two similar episodes in the past year that settled spontaneously. He is haemodynamically stable with no peritonism. The radiograph shows a massively dilated inverted U-shaped loop arising from the pelvis. What is the best initial definitive step?`,
      options: [
        `Emergency laparotomy and sigmoid colectomy`,
        `Contrast enema to confirm the diagnosis before any treatment`,
        `Intravenous neostigmine 2 mg`,
        `Colonoscopic stent insertion`,
        `Rigid or flexible sigmoidoscopic decompression with a flatus tube left in place`,
      ],
      correctAnswer: 4,
      explanation: `The history and coffee-bean radiograph indicate sigmoid volvulus without signs of gangrene, for which endoscopic decompression with a flatus tube is the first step, followed by elective sigmoid colectomy in the same admission. Emergency laparotomy is reserved for gangrene, perforation or failed decompression. A contrast enema adds little when the radiograph is diagnostic and delays treatment. Neostigmine is for pseudo-obstruction and is contraindicated in mechanical obstruction, and stents are used for malignant strictures, not volvulus.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old man with small bowel obstruction from adhesions has been managed with nasogastric drainage and fluids. Eight hours ago he was stable. He now complains that the pain has become constant, his pulse is 118/min despite further fluid, temperature is 38.3 °C and there is localised tenderness with guarding in the right iliac fossa. Lactate has risen from 1.4 to 3.6 mmol/L. What is the most appropriate management?`,
      options: [
        `Give a water-soluble contrast challenge and review at 24 hours`,
        `Proceed to urgent laparotomy after rapid resuscitation`,
        `Increase intravenous fluids and repeat lactate in 6 hours`,
        `Start broad-spectrum antibiotics and continue non-operative care`,
        `Arrange a CT scan for the next elective list`,
      ],
      correctAnswer: 1,
      explanation: `Constant pain, persistent tachycardia, fever, localised peritonism and a rising lactate indicate strangulation, which ends any conservative trial and requires urgent laparotomy after rapid resuscitation. A contrast challenge is only appropriate without signs of ischaemia. More fluids and repeat tests, or antibiotics alone, delay surgery while bowel dies. A CT scan might add information but must not delay theatre when clinical features of strangulation are this clear, and certainly not to an elective list.`,
    },
    {
      id: 'q5',
      question: `A 64-year-old man presents with 5 days of increasing abdominal distension, colicky lower abdominal pain and absolute constipation, preceded by 3 months of altered bowel habit and weight loss. He has not vomited. The caecum measures 13 cm on radiograph and is tender. Why is the caecum the segment most at risk of perforation?`,
      options: [
        `The caecum has the thinnest blood supply of the colon`,
        `The caecum has no taeniae coli`,
        `The caecum is fixed and cannot distend`,
        `A competent ileocaecal valve and the caecum's greater diameter mean greater wall tension for a given pressure`,
        `Bacterial counts are highest in the caecum`,
      ],
      correctAnswer: 3,
      explanation: `With a competent ileocaecal valve the colon between valve and tumour becomes a closed loop, and by the law of Laplace wall tension is proportional to radius times pressure, so the widest part, the caecum, experiences the highest tension and perforates first. The caecum does have taeniae, has a reasonable blood supply and is mobile rather than fixed. Bacterial counts do not determine perforation risk in this mechanical setting.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old man presents with sudden severe abdominal pain, repeated vomiting and early shock after eating a large meal following a day of fasting. There is moderate distension with generalised tenderness. The radiograph shows dilated small bowel and a dilated sigmoid loop. Resuscitation is under way. What is the most appropriate definitive management?`,
      options: [
        `Emergency laparotomy and resection of gangrenous bowel without attempting to untie the knot`,
        `Rigid sigmoidoscopic decompression and flatus tube`,
        `Laparotomy, untwisting of the knot, and observation of the bowel for recovery`,
        `Water-soluble contrast enema to reduce the volvulus`,
        `Non-operative care with nasogastric drainage for 72 hours`,
      ],
      correctAnswer: 0,
      explanation: `Early shock, small and large bowel dilatation, and the classic meal history suggest ileosigmoid knotting, a double closed loop in which both segments rapidly become gangrenous. Treatment is resuscitation and emergency laparotomy, resecting the gangrenous segments without first untying the knot, which risks tearing friable bowel and releasing toxins. Endoscopic decompression and contrast enema are contraindicated and dangerous. Non-operative care allows certain death from gangrene.`,
    },
    {
      id: 'q7',
      question: `A 78-year-old woman is admitted with small bowel obstruction. Plain radiograph shows dilated small bowel loops, gas within the biliary tree and a 3 cm calcified opacity in the right iliac fossa. She has diabetes and ischaemic heart disease. What is the most appropriate operation?`,
      options: [
        `Cholecystectomy, fistula repair and stone removal at one operation`,
        `Right hemicolectomy`,
        `Enterotomy proximal to the impacted stone, extraction and closure, with search for further stones`,
        `Endoscopic retrograde cholangiopancreatography and stone extraction`,
        `Small bowel resection including the impacted stone`,
      ],
      correctAnswer: 2,
      explanation: `Small bowel obstruction, pneumobilia and an ectopic gallstone are Rigler triad of gallstone ileus. In a frail elderly patient the standard operation is enterotomy on healthy bowel proximal to the stone, extraction and closure, checking for further stones. A one-stage cholecystectomy and fistula repair prolongs surgery and increases morbidity in such patients. Hemicolectomy and resection are unnecessary unless the bowel is non-viable, and ERCP cannot reach a stone impacted in the ileum.`,
    },
    {
      id: 'q8',
      question: `A 4-year-old boy from a rural community is brought with 2 days of colicky abdominal pain, bilious vomiting and distension. He passed a worm in his vomit yesterday. He is moderately dehydrated, the abdomen is soft with a vague mobile mass, and there is no peritonism. The radiograph shows dilated small bowel with a mottled whorled pattern. What is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy and enterotomy to remove the worms`,
        `Oral albendazole immediately and discharge`,
        `Intravenous neostigmine to stimulate peristalsis`,
        `Air enema reduction under fluoroscopy`,
        `Intravenous fluids, nasogastric decompression and observation, with surgery if signs of complications develop`,
      ],
      correctAnswer: 4,
      explanation: `This is Ascaris bolus obstruction without signs of complication, and most cases settle with conservative management: fluids by weight, nasogastric drainage and close observation, with anthelmintics once the acute episode has settled. Immediate laparotomy is reserved for complete obstruction, volvulus or perforation. Giving an anthelmintic during the acute obstruction and discharging is unsafe, and some advise against it because paralysed worms may form a tighter bolus. Neostigmine is used in colonic pseudo-obstruction and is contraindicated in mechanical obstruction, and air enema reduction is for intussusception.`,
    },
    {
      id: 'q9',
      question: `A 69-year-old man on day 4 after total hip replacement has gross abdominal distension but little pain, and is passing small amounts of flatus. He takes oral morphine. Serum potassium is 3.1 mmol/L. CT shows dilatation of the entire colon to the rectum, a caecum of 10 cm and no mechanical obstruction or perforation. What is the most appropriate first management?`,
      options: [
        `Intravenous neostigmine 2 mg immediately`,
        `Urgent laparotomy and caecostomy`,
        `Colonoscopic decompression within the hour`,
        `Stop opioids, correct potassium and magnesium, nil by mouth, nasogastric and rectal tubes, and mobilise`,
        `Subtotal colectomy`,
      ],
      correctAnswer: 3,
      explanation: `This is acute colonic pseudo-obstruction, and first-line treatment is conservative: remove precipitants such as opioids, correct electrolytes, decompress, mobilise and treat the underlying illness; most cases resolve. Neostigmine is reserved for failure of conservative care or a caecum above about 12 cm without perforation, and needs cardiac monitoring. Colonoscopic decompression follows failed neostigmine. Surgery, whether caecostomy or colectomy, is for perforation, ischaemia or failure of all other measures.`,
    },
    {
      id: 'q10',
      question: `During laparotomy for adhesive obstruction a 60 cm segment of mid-ileum is dusky after release of a band. After 10 minutes of warm packing and correction of blood pressure, which finding best indicates that the bowel is viable?`,
      options: [
        `Dull serosa with no peristalsis`,
        `Return of pink colour, serosal sheen, visible peristalsis and mesenteric arterial pulsation`,
        `Dark red colour with oedema of the wall`,
        `Thin, flaccid wall that does not contract when pinched`,
        `Dark blood oozing slowly from a pinprick`,
      ],
      correctAnswer: 1,
      explanation: `Viable bowel regains a pink colour and glistening serosal sheen, shows peristalsis and has palpable mesenteric pulsation; bright red bleeding from a cut edge is a further sign. Dull serosa and absent peristalsis, a thin flaccid unresponsive wall and dark slowly oozing blood all indicate non-viable bowel. A dark red oedematous wall reflects venous congestion and may precede infarction, so it is not reassurance of viability on its own.`,
    },
    {
      id: 'q11',
      question: `A 66-year-old man presents with obstruction from a carcinoma of the sigmoid colon. At laparotomy he is hypotensive on vasopressors, there is faecal peritonitis from a caecal perforation, and his albumin is 21 g/L. What is the most appropriate operation?`,
      options: [
        `Sigmoid colectomy with primary anastomosis without diversion`,
        `Subtotal colectomy with end ileostomy, leaving the rectal stump closed`,
        `Defunctioning transverse loop colostomy only`,
        `Self-expanding metal stent insertion on the table`,
        `Left hemicolectomy with primary anastomosis and covering ileostomy`,
      ],
      correctAnswer: 1,
      explanation: `The caecum is perforated and the patient is shocked, malnourished and has faecal peritonitis, so the perforated caecum and the tumour must both be removed and an anastomosis avoided: subtotal colectomy with end ileostomy is appropriate. Primary anastomosis, with or without covering ileostomy, is unsafe in this physiology. A loop colostomy alone leaves a perforated caecum and the cancer in place. A stent does not deal with perforation and peritonitis and is contraindicated.`,
    },
    {
      id: 'q12',
      question: `A 30-year-old woman presents with gross distension and colicky pain. CT shows a markedly dilated caecum displaced into the left upper quadrant with a whirl of mesenteric vessels and small bowel dilatation. There is no free gas and she is stable. What is the treatment of choice?`,
      options: [
        `Colonoscopic detorsion`,
        `Caecopexy alone`,
        `Intravenous neostigmine`,
        `Caecostomy tube`,
        `Right hemicolectomy`,
      ],
      correctAnswer: 4,
      explanation: `The CT appearance is caecal volvulus. Endoscopic detorsion rarely succeeds and risks perforation, so the treatment of choice is right hemicolectomy, with primary anastomosis in a stable patient with viable bowel, as recommended by the ASCRS guideline. Caecopexy and caecostomy have higher recurrence and complication rates than resection. Neostigmine is for pseudo-obstruction and is contraindicated in mechanical obstruction.`,
    },
    {
      id: 'q13',
      question: `A 52-year-old man has had adhesive small bowel obstruction managed non-operatively. He was given 100 mL of water-soluble contrast through the nasogastric tube. At 24 hours his radiograph shows contrast still confined to dilated small bowel with none in the colon. He remains clinically stable without signs of strangulation. What does this finding indicate?`,
      options: [
        `Non-operative management is likely to fail and surgery should be planned`,
        `The obstruction will resolve and oral intake can start`,
        `The diagnosis is paralytic ileus`,
        `The contrast should be repeated daily until it reaches the colon`,
        `A barium study is needed to confirm the obstruction`,
      ],
      correctAnswer: 0,
      explanation: `Failure of water-soluble contrast to reach the colon within 24 hours predicts failure of non-operative management with high accuracy, and the Bologna guidelines recommend planning surgery. Contrast in the colon, not absent contrast, predicts resolution and allows feeding. Ileus would typically allow contrast to pass slowly and lacks a transition point. Repeating the contrast daily delays inevitable surgery, and barium is contraindicated in obstruction.`,
    },
    {
      id: 'q14',
      question: `A 55-year-old man presents with a 12-hour history of a painful irreducible right inguinal swelling, vomiting and abdominal distension. The skin over the swelling is red and it is tense and tender. A junior colleague proposes firm manual reduction under sedation to avoid surgery. What is the main danger of this plan?`,
      options: [
        `Development of a femoral hernia`,
        `Testicular atrophy from cord compression`,
        `Permanent damage to the ilioinguinal nerve`,
        `Reduction en masse or return of gangrenous bowel into the abdomen`,
        `Postoperative urinary retention`,
      ],
      correctAnswer: 3,
      explanation: `In a strangulated hernia, forceful taxis risks reducing the hernia en masse, still constricted by its neck, or returning gangrenous bowel to the abdomen, where it perforates unrecognised. Redness, tenderness and obstruction mandate urgent surgery with inspection of the contents. Testicular atrophy and ilioinguinal nerve injury are complications of hernia repair, not of taxis. Femoral hernia and urinary retention are unrelated to the proposed manoeuvre.`,
    },
    {
      id: 'q15',
      question: `A 38-year-old man presents with large bowel obstruction. On the plain abdominal radiograph, which feature best distinguishes dilated colon from dilated small bowel?`,
      options: [
        `Central position of the loops`,
        `Mucosal folds crossing the full width of the bowel`,
        `Haustral folds that cross only part of the bowel width and peripheral position of the loops`,
        `Multiple air–fluid levels on an erect film`,
        `Loops that are predominantly fluid-filled with little gas`,
      ],
      correctAnswer: 2,
      explanation: `Colonic haustra cross only part of the bowel width, and dilated colon lies peripherally, framing the abdomen. Central loops with valvulae conniventes crossing the full width are features of small bowel. Multiple air–fluid levels occur in both small and large bowel obstruction, and in ileus and gastroenteritis, so they do not distinguish the two. Fluid-filled loops with little gas are typical of small bowel obstruction.`,
    },
    {
      id: 'q16',
      question: `A 9-month-old infant has had episodes of screaming with drawing up of the legs for 18 hours, vomiting and one stool of blood and mucus. She is pale between episodes, and a sausage-shaped mass is felt in the right upper quadrant. Ultrasound shows a target sign. She is haemodynamically stable with no peritonism. What is the most appropriate treatment?`,
      options: [
        `Laparotomy and manual reduction`,
        `Intravenous fluids and observation for spontaneous reduction`,
        `Barium meal and follow-through`,
        `Laparoscopic resection of the affected segment`,
        `Pneumatic or hydrostatic enema reduction under imaging guidance`,
      ],
      correctAnswer: 4,
      explanation: `The classic triad and the target sign confirm intussusception. In a stable infant without peritonitis, image-guided pneumatic or hydrostatic enema reduction is first-line, successful in most cases where available. Laparotomy is reserved for peritonitis, perforation, shock or failed reduction. Observation risks progression to ischaemia. A barium meal follows the wrong route and is not therapeutic, and resection is unnecessary when reduction can succeed.`,
    },
    {
      id: 'q17',
      question: `A 45-year-old man presents with vomiting, abdominal distension and absolute constipation. Before transfer to theatre, which component of initial management is most important in reducing the risk of aspiration at induction of anaesthesia?`,
      options: [
        `Intravenous metoclopramide`,
        `Oral antacid premedication`,
        `A wide-bore nasogastric tube aspirated before rapid sequence induction`,
        `Head-down tilt during induction`,
        `Deep sedation before transfer`,
      ],
      correctAnswer: 2,
      explanation: `Patients with intestinal obstruction have large volumes of fluid in the stomach and proximal bowel, and aspiration at induction is a major cause of death. A wide-bore nasogastric tube aspirated before rapid sequence induction reduces this risk. Metoclopramide is a prokinetic and is inappropriate in mechanical obstruction. Antacids raise gastric pH but do not reduce the volume. Head-down tilt does not empty the stomach and is not the standard position for rapid sequence induction, and deep sedation abolishes airway reflexes and increases the risk.`,
    },
    {
      id: 'q18',
      question: `A 28-year-old woman at 32 weeks of gestation presents with progressive abdominal distension, colicky pain and absolute constipation for 2 days. Her obstetric team attributes the symptoms to pregnancy. She is tachycardic and the abdomen is tympanitic above the uterus. What is the most appropriate approach?`,
      options: [
        `Joint surgical and obstetric management with appropriate imaging, without withholding radiography if clinically needed`,
        `Avoid all imaging and treat with laxatives until delivery`,
        `Immediate caesarean section followed by observation of the bowel`,
        `Wait for spontaneous labour before any surgical assessment`,
        `Barium enema to identify the level of obstruction`,
      ],
      correctAnswer: 0,
      explanation: `Obstruction in pregnancy is often delayed because symptoms are attributed to the pregnancy; in the third trimester sigmoid volvulus and adhesions are the commonest causes. Management should be joint with the obstetric team, with ultrasound, MRI or, when needed, radiography, since the radiation dose is small compared with the risk of missed strangulation. Laxatives and delay risk gangrene. Caesarean section is a means of access, not a treatment. Barium is contraindicated.`,
    },
    {
      id: 'q19',
      question: `After successful sigmoidoscopic decompression of an uncomplicated sigmoid volvulus in a fit 42-year-old man, the mucosa is healthy and the flatus tube is draining well. What is the most appropriate subsequent management?`,
      options: [
        `Discharge home with high-fibre diet advice only`,
        `Elective sigmoid colectomy during the same admission once the patient is fit`,
        `Repeat decompression whenever episodes recur`,
        `Lifelong laxatives`,
        `Transverse colostomy`,
      ],
      correctAnswer: 1,
      explanation: `Recurrence after decompression of sigmoid volvulus is common, so a fit patient should undergo sigmoid colectomy during the same admission, usually after bowel preparation and within a few days. Discharge with diet advice or laxatives leaves him at high risk of recurrence, which may present with gangrene. Repeated decompression is reserved for patients too frail for surgery. A transverse colostomy does not prevent the sigmoid twisting.`,
    },
    {
      id: 'q20',
      question: `A 33-year-old man with HIV presents with 3 months of weight loss, night sweats and recurrent colicky abdominal pain with distension that settles with fasting. CT shows a thickened ileocaecal region with a short stricture and necrotic mesenteric lymph nodes. He currently has subacute obstruction without peritonism. What is the most appropriate management?`,
      options: [
        `Right hemicolectomy with radical lymphadenectomy`,
        `Total colectomy`,
        `Immediate laparotomy and stricture bypass`,
        `Conservative treatment of the obstruction, tissue diagnosis and antituberculous therapy, with surgery for failure or complications`,
        `Corticosteroids and immunosuppression for presumed Crohn disease`,
      ],
      correctAnswer: 3,
      explanation: `The clinical picture and CT suggest ileocaecal tuberculosis. Subacute obstruction usually settles conservatively, and antituberculous therapy after a tissue or microbiological diagnosis is the cornerstone of treatment; surgery is for complete obstruction, perforation or failure, and should be conservative. Radical hemicolectomy or total colectomy is excessive. Immediate laparotomy is not needed without complete obstruction. Treating presumed Crohn disease with steroids in undiagnosed tuberculosis and HIV is dangerous.`,
    },
    {
      id: 'q21',
      question: `A 60-year-old man has been in hospital for 10 days with a caecum of 13 cm from acute colonic pseudo-obstruction that has not responded to 72 hours of conservative management. There is no peritonism and CT excludes perforation and mechanical obstruction. His heart rate is 82/min with no cardiac history. What is the most appropriate next step?`,
      options: [
        `Subtotal colectomy`,
        `Oral erythromycin and continued observation`,
        `Right hemicolectomy`,
        `Neostigmine 2 mg intravenously over 3–5 minutes with cardiac monitoring and atropine available`,
        `Percutaneous caecostomy`,
      ],
      correctAnswer: 3,
      explanation: `Pseudo-obstruction that persists after conservative care with a caecum above 12 cm, no perforation and no contraindication should be treated with intravenous neostigmine 2 mg given slowly with cardiac monitoring and atropine at hand; a randomised trial showed rapid decompression. Surgery, whether colectomy or caecostomy, is for perforation, ischaemia or failure of neostigmine and colonoscopic decompression. Continued observation with erythromycin, which has weaker evidence, risks caecal perforation.`,
    },
    {
      id: 'q22',
      question: `A 50-year-old woman develops vomiting and abdominal distension on the ninth day after an uncomplicated open hysterectomy. She passed flatus on the third day. CT shows dilated small bowel with a pelvic transition point and no closed loop, abscess or ischaemia. She is stable. What is the most appropriate management?`,
      options: [
        `Immediate relaparotomy and adhesiolysis`,
        `Nasogastric decompression, intravenous fluids and observation, with surgery only for complications or failure`,
        `Intravenous neostigmine`,
        `Laparoscopic adhesiolysis the following morning`,
        `Oral laxatives and early discharge`,
      ],
      correctAnswer: 1,
      explanation: `Early postoperative small bowel obstruction is usually due to immature fibrinous adhesions and resolves with conservative care. Reoperation in the second and third postoperative weeks is hazardous because adhesions are dense and vascular, so surgery is reserved for strangulation, a closed loop, a specific mechanical cause or failure. Neostigmine is for colonic pseudo-obstruction, not mechanical small bowel obstruction. Laxatives and discharge ignore an active obstruction.`,
    },
    {
      id: 'q23',
      question: `A 71-year-old woman undergoes laparotomy for small bowel obstruction. At operation she is acidotic (pH 7.12), hypothermic (34.8 °C) and coagulopathic, with 80 cm of gangrenous ileum. What is the most appropriate surgical strategy?`,
      options: [
        `Resection with primary hand-sewn anastomosis and fascial closure`,
        `Resection with end ileostomy, mucous fistula and fascial closure after a prolonged procedure`,
        `Leave the gangrenous bowel and close the abdomen for re-look in 48 hours`,
        `Extensive adhesiolysis of the whole small bowel to prevent recurrence`,
        `Resect the dead bowel, leave the ends closed, temporary abdominal closure, resuscitate in intensive care and return within 24–48 hours`,
      ],
      correctAnswer: 4,
      explanation: `Acidosis, hypothermia and coagulopathy are the lethal triad, and the patient needs damage control surgery: rapid resection of dead bowel with the ends closed, temporary abdominal closure, physiological correction in intensive care and planned return for reconstruction. A primary anastomosis or a prolonged reconstruction worsens the triad. Leaving gangrenous bowel in place maintains sepsis, and extensive adhesiolysis prolongs surgery without benefit.`,
    },
    {
      id: 'q24',
      question: `Which mechanism most accounts for the hypovolaemia seen in a patient with 3 days of distal small bowel obstruction who has vomited only a little?`,
      options: [
        `Sequestration of fluid in the bowel lumen, bowel wall and peritoneal cavity`,
        `Increased renal sodium excretion`,
        `Reduced oral intake alone`,
        `Haemorrhage into the bowel lumen`,
        `Insensible losses from fever`,
      ],
      correctAnswer: 0,
      explanation: `In obstruction the bowel becomes a net secretory organ: absorption falls, secretion rises, the wall becomes oedematous and exudate forms in the peritoneal cavity. This third-space sequestration can amount to several litres even when vomiting is limited. The kidneys conserve rather than excrete sodium in hypovolaemia. Reduced intake and insensible losses contribute but are small by comparison. Haemorrhage occurs only in strangulation and is modest.`,
    },
    {
      id: 'q25',
      question: `A 62-year-old man with a potentially curable obstructing carcinoma of the descending colon is stable, has no peritonitis and good nutritional status. He is treated in a tertiary centre that has an experienced colorectal surgeon but no colonic stenting service. CT shows no metastases and a viable caecum of 9 cm. Which option is most appropriate?`,
      options: [
        `Defunctioning stoma only, with no plan for resection`,
        `Palliative chemotherapy without surgery`,
        `Oncological left colectomy with primary anastomosis, with or without a covering ileostomy`,
        `Transverse colostomy and observation for 1 year`,
        `Total proctocolectomy with permanent ileostomy`,
      ],
      correctAnswer: 2,
      explanation: `In a stable, well-nourished patient with a potentially curable left-sided obstructing cancer, a viable caecum and an experienced surgeon, oncological resection with primary anastomosis, with or without a covering ileostomy, is supported by the WSES guidelines. A defunctioning stoma alone without planned resection, or long observation, abandons curative treatment. Palliative chemotherapy is inappropriate without metastases. Total proctocolectomy is excessive for a single colonic tumour.`,
    },
  ],
};

export default article;
