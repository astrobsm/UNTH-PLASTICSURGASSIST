import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Small Bowel Surgery: Obstruction and Resection',

  overview: `Small bowel obstruction is one of the commonest reasons for an emergency laparotomy anywhere in the world, and it is the condition through which most surgical trainees first learn to judge when to operate and when to wait. The patient with colicky central abdominal pain, vomiting, distension and absolute constipation is a daily presentation in the emergency rooms of Nigerian teaching hospitals, and the decisions that follow (how much fluid, whether to pass a nasogastric tube, which radiograph to request, whether the bowel is strangulated, whether it is safe to observe, how to judge viability at operation, whether to join the bowel or bring it out as a stoma) determine whether the patient goes home in a week or dies of sepsis, anastomotic leak or short bowel syndrome.

The causes differ by setting. In high-income countries, adhesions from previous abdominal and pelvic surgery account for most cases, with hernias and malignancy a distant second and third. In West Africa the classic teaching, from series across Nigeria and Ghana over several decades, is that external hernias (especially strangulated inguinal hernias in men) were the leading cause; as caesarean section, laparotomy for typhoid perforation and trauma, and gynaecological surgery have become more common, postoperative adhesions have risen to rival or overtake hernias in many urban centres. The tropics also bring causes that are rare in temperate textbooks: ileosigmoid knotting, Ascaris lumbricoides bolus obstruction in children, abdominal tuberculosis with ileocaecal strictures, late-presenting intussusception in infants, and Burkitt lymphoma presenting as an ileocaecal mass.

Resection of the small bowel is the operation that follows when bowel is dead, perforated, irreversibly strictured or diseased by tumour. Its principles (adequate margins of healthy, well-perfused bowel, a tension-free anastomosis with good blood supply, preservation of length, and recognition of when an anastomosis is unsafe) apply equally to obstruction, trauma, Crohn disease, tuberculosis, mesenteric ischaemia and tumours.

This lecture covers the definitions, epidemiology, surgical anatomy and physiology of the small intestine, the pathophysiology of obstruction and strangulation, classification, clinical assessment, investigations and their interpretation, resuscitation and non-operative management of adhesive obstruction (including the water-soluble contrast challenge), the indications for and conduct of laparotomy, assessment of viability, techniques of resection and anastomosis, the specific causes of obstruction that matter in our practice, complications such as anastomotic leak, enterocutaneous fistula and short bowel syndrome, special groups (children, the elderly and pregnant women), prognosis and prevention, and practice in a resource-limited setting. Colonic obstruction, the acute abdomen in general and the detailed management of individual hernias are covered in companion articles in the library and are mentioned here only where they bear on the small bowel.`,

  learningObjectives: [
    `Define mechanical small bowel obstruction, paralytic ileus, pseudo-obstruction, simple, strangulated and closed-loop obstruction, and classify the causes by their relation to the bowel wall.`,
    `Describe the surgical anatomy and physiology of the jejunum and ileum, and explain the pathophysiology of fluid loss, bacterial translocation and strangulation in obstruction.`,
    `Take a focused history and examination in suspected small bowel obstruction, recognise the clinical and radiological features that suggest strangulation, and identify all hernial orifices including femoral and obturator.`,
    `Interpret plain abdominal radiographs and CT scans in suspected small bowel obstruction, and explain the use of the water-soluble contrast challenge in adhesive obstruction.`,
    `Plan resuscitation and non-operative management of adhesive small bowel obstruction according to the Bologna (WSES) guidelines, and state the indications for urgent and delayed surgery.`,
    `Describe the conduct of laparotomy for small bowel obstruction: adhesiolysis, decompression, assessment of viability, resection, and the choice between anastomosis and stoma.`,
    `Discuss the management of specific causes of obstruction relevant to West African practice, including strangulated hernia, ileosigmoid knotting, intussusception, Ascaris bolus, abdominal tuberculosis and gallstone ileus.`,
    `Recognise and manage the complications of small bowel resection, including anastomotic leak, enterocutaneous fistula and short bowel syndrome, and adapt management to children, the elderly, pregnant women and resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions and Terminology',
      content: `Precise terms matter because they change management. Examiners expect a candidate to use them correctly, and colleagues act on them at handover.`,
      subsections: [
        {
          title: 'Obstruction, ileus and pseudo-obstruction',
          content: `**Intestinal obstruction** is any interference with the normal aboral passage of intestinal contents. It may be **mechanical** (a physical barrier in the lumen, in the wall or outside the bowel) or **functional** (failure of propulsion without a barrier).

**Paralytic (adynamic) ileus** is functional failure of propulsion of the whole gut, typically after laparotomy, in peritonitis, retroperitoneal haematoma, hypokalaemia, uraemia, or with opioids. The abdomen is distended and silent rather than colicky and tinkling.

**Pseudo-obstruction** describes functional obstruction that mimics a mechanical cause. Acute colonic pseudo-obstruction (Ogilvie syndrome) is the common example; chronic intestinal pseudo-obstruction is a rare neuromuscular disorder of the small bowel and colon.

**Small bowel obstruction (SBO)** refers to a mechanical obstruction anywhere from the duodenojejunal flexure to the ileocaecal valve. Gastric outlet and duodenal obstruction are usually considered separately because their presentation and causes differ.`,
        },
        {
          title: 'Simple, strangulated and closed-loop obstruction',
          content: `- **Simple obstruction**: the lumen is occluded but the blood supply is intact.
- **Strangulated obstruction**: the blood supply to the obstructed segment is compromised, first venous then arterial, leading to infarction, gangrene and perforation if untreated. Strangulation is the main determinant of death in SBO.
- **Closed-loop obstruction**: a segment is occluded at two points, so its contents cannot escape proximally or distally. Pressure rises rapidly within the loop and strangulation follows early. Examples are a loop twisted around an adhesive band, a volvulus, a loop trapped in a hernia with a narrow neck, and ileosigmoid knotting.
- **Complete obstruction**: no gas or fluid passes the obstruction; the patient passes neither flatus nor faeces after the distal bowel has emptied.
- **Partial (incomplete) obstruction**: some contents pass; the patient may still pass flatus or even loose stool. Partial obstruction is much more likely to resolve without surgery.
- **Incarceration** means that the contents of a hernia cannot be reduced; **strangulation** means their blood supply is compromised. An incarcerated hernia is not necessarily strangulated, but every irreducible, tender hernia must be treated as strangulated until proven otherwise.`,
        },
        {
          title: 'Resection terms',
          content: `**Enterectomy** (small bowel resection) is removal of a segment of jejunum or ileum, followed by **enteroenterostomy** (small bowel anastomosis) or by exteriorisation as stomas. **Right hemicolectomy** or **ileocaecal resection** is required when the terminal ileum is resected so close to the ileocaecal valve that the ileal stump would be ischaemic or too short, and an **ileocolic anastomosis** follows. **Strictureplasty** widens a stricture without resection, preserving length. **Enterolithotomy** is removal of a gallstone or foreign body through an enterotomy. **Adhesiolysis** is division of adhesions.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Causes',
      content: `Small bowel obstruction accounts for a large share of emergency general surgical admissions worldwide. Most series from high-income countries attribute roughly two thirds or more of cases to adhesions, with hernias, malignancy and Crohn disease making up most of the remainder. Adhesions form after most transperitoneal operations, and a meaningful proportion of patients who have had a laparotomy will be readmitted at some point with adhesive obstruction; lower abdominal and pelvic operations (colorectal, gynaecological, appendicectomy) carry the highest risk.

In sub-Saharan Africa the pattern is different and is changing. Older Nigerian, Ghanaian and East African series consistently listed obstructed or strangulated external hernias as the leading cause of mechanical intestinal obstruction in adults, reflecting large untreated inguinal hernias in working men. More recent series from urban teaching hospitals, including those in south-east Nigeria, report adhesions as an equal or leading cause, a shift attributed to the rising number of caesarean sections, gynaecological operations and laparotomies for typhoid perforation, trauma and peritonitis. Precise proportions vary between centres and over time, and students should quote the trend rather than a single figure.`,
      subsections: [
        {
          title: 'Causes classified by site',
          content: `| Site | Adults | Children |
| --- | --- | --- |
| Extramural (outside the wall) | Adhesions and bands; external hernias (inguinal, femoral, umbilical, incisional); internal hernias; volvulus; ileosigmoid knotting; extrinsic tumour or abscess | Congenital bands (Ladd bands); malrotation with midgut volvulus; inguinal hernia; vitello-intestinal band from Meckel diverticulum |
| Intramural (in the wall) | Tumours (adenocarcinoma, neuroendocrine tumour, lymphoma, GIST, metastases); tuberculous and Crohn strictures; radiation enteritis; ischaemic stricture; anastomotic stricture; intramural haematoma | Intestinal atresia and stenosis; duplication cyst; intussusception (wall telescoping); Burkitt lymphoma |
| Intraluminal | Gallstone ileus; bezoar; food bolus; foreign body; enteroliths | Ascaris lumbricoides bolus; meconium ileus; swallowed foreign bodies |`,
        },
        {
          title: 'Causes that dominate in our setting',
          content: `- **Strangulated external hernias**, often long-standing inguinoscrotal hernias in men and femoral or umbilical hernias in women, presenting late after attempts at reduction at home or by traditional practitioners.
- **Postoperative adhesions**, especially after caesarean section, myomectomy, appendicectomy and laparotomy for typhoid perforation or trauma.
- **Ileosigmoid knotting**, uncommon worldwide but well described in Africa, the Middle East, India and Eastern Europe, typically in young and middle-aged men after a single large high-fibre meal.
- **Intussusception** in infants, which in many Nigerian centres presents late, so that bowel resection is required far more often than in high-income settings.
- **Ascaris bolus obstruction** in children in areas with poor sanitation.
- **Abdominal tuberculosis**, with ileocaecal or multiple small bowel strictures, often with HIV coinfection.
- **Malignancy**, including small bowel lymphoma and metastatic or locally invading colorectal, ovarian and gastric cancer.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy and Physiology',
      content: `The small intestine runs from the pylorus to the ileocaecal valve. The duodenum, about 25 cm long and largely retroperitoneal, is followed at the duodenojejunal flexure (marked by the ligament of Treitz) by the mesenteric small bowel. Its length is very variable, commonly quoted as 3–8 metres in adults when measured along the antimesenteric border at operation, with the proximal two fifths conventionally called jejunum and the distal three fifths ileum. There is no sharp boundary between them. The length of remaining bowel, not the length removed, is what matters for function, and it should always be measured and recorded at the end of a resection.`,
      subsections: [
        {
          title: 'Jejunum versus ileum',
          content: `| Feature | Jejunum | Ileum |
| --- | --- | --- |
| Position | Upper left abdomen | Lower right abdomen and pelvis |
| Diameter and wall | Wider, thicker wall | Narrower, thinner wall |
| Plicae circulares | Tall and closely packed | Sparse, absent distally |
| Mesenteric arcades | One or two, with long vasa recta | Many tiers, with short vasa recta |
| Mesenteric fat | Less, with windows near the bowel | More, extending to the bowel wall |
| Lymphoid tissue | Scattered follicles | Peyer patches on the antimesenteric border |
| Main absorptive roles | Most nutrients, iron, folate, calcium | Vitamin B12 and bile salts (terminal ileum), water |

The mesentery has a root about 15 cm long running obliquely from the left of L2 to the right sacroiliac joint, which is why the whole small bowel can twist around it in midgut volvulus.`,
        },
        {
          title: 'Blood supply and its surgical relevance',
          content: `The jejunum and ileum are supplied by jejunal and ileal branches of the superior mesenteric artery (SMA), which form arcades in the mesentery and end as vasa recta that run to the bowel wall without anastomosing with each other. The terminal ileum is supplied by the ileocolic artery. Venous drainage is to the superior mesenteric vein and then the portal vein, and lymph drains through mesenteric nodes to the coeliac and superior mesenteric nodes and the cisterna chyli.

Three consequences follow. First, the antimesenteric border is the most poorly perfused part of the wall, so it is where ischaemic necrosis and pressure perforation begin, and where viability is judged. Second, division of the mesentery must preserve the arcade supplying the bowel ends that will be joined; a wedge-shaped (V) mesenteric excision for benign disease preserves the arcades of the remaining bowel, whereas a cancer resection takes the mesentery back towards its origin with the draining nodes. Third, thrombosis of the SMA at its origin threatens the whole midgut, from the jejunum to about two thirds of the way along the transverse colon, whereas an embolus typically lodges a few centimetres further on, beyond the origins of the middle colic artery and the first jejunal branches, so the proximal jejunum is often spared.`,
        },
        {
          title: 'Fluid handling and motility',
          content: `The gut receives roughly 8–9 litres of fluid a day: about 2 litres from diet and the rest from saliva, gastric juice, bile, pancreatic juice and intestinal secretions. The small bowel absorbs most of it, so that only around 1–1.5 litres reach the caecum, and the colon absorbs all but about 150–200 mL. Obstruction interrupts this recycling. Secretions continue, absorption fails, and fluid sequesters in the bowel lumen and wall and in the peritoneal cavity, so a patient can lose several litres of extracellular fluid without any external loss at all.

Motility is governed by the enteric nervous system with extrinsic autonomic modulation. In the fasting state the migrating motor complex sweeps the bowel every 90–120 minutes; after a meal segmental mixing predominates. Above an obstruction, peristalsis initially increases (producing colic and the high-pitched bowel sounds of early obstruction) and later fails as the bowel becomes distended and fatigued.`,
        },
      ],
    },
    {
      title: 'Pathophysiology and Classification',
      content: `Understanding the sequence of events explains the clinical picture and the logic of treatment, and a structured classification turns that understanding into a complete diagnosis.`,
      subsections: [
        {
          title: 'Distension, fluid and electrolyte loss',
          content: `1. Gas (mostly swallowed air, which is largely nitrogen and poorly absorbed) and fluid accumulate proximal to the obstruction.
2. Distension stimulates more secretion and impairs absorption, so fluid continues to pool in the lumen.
3. The bowel wall becomes oedematous and fluid transudes into the peritoneal cavity.
4. Vomiting adds external losses. In high obstruction, vomiting is early and profuse, with loss of gastric acid, chloride and potassium; in low obstruction, distension dominates and vomiting is later and faeculent.
5. The result is hypovolaemia, haemoconcentration, prerenal acute kidney injury, hypokalaemia and acid–base disturbance. Hypokalaemia itself worsens ileus, so it must be corrected.

Distension also splints the diaphragm, impairs ventilation and raises intra-abdominal pressure, and in severe cases produces abdominal compartment syndrome.`,
        },
        {
          title: 'Bacterial overgrowth and translocation',
          content: `Stasis allows bacteria to multiply in the normally sparsely colonised small bowel, giving the faeculent, foul-smelling vomit of established distal obstruction. As the mucosal barrier fails with distension and ischaemia, bacteria and endotoxin pass to mesenteric lymph nodes and the portal circulation. Translocation contributes to the systemic inflammatory response and to sepsis even before frank perforation.`,
        },
        {
          title: 'The sequence of strangulation',
          content: `Strangulation begins when pressure at a hernia neck, band or twist occludes the thin-walled veins while arterial inflow continues. The segment becomes congested, oedematous and dark red, and blood-stained fluid leaks into the lumen and the peritoneal cavity (the haemorrhagic, foul-smelling fluid found in a strangulated hernia sac). Rising tissue pressure then compromises arterial inflow, and the bowel infarcts, starting at the mucosa and the antimesenteric border. Gangrenous bowel is black or green, flaccid and without sheen; perforation follows, with faecal peritonitis.

In a closed loop, intraluminal pressure rises unchecked and these changes can occur within hours. This is why a closed-loop obstruction on CT is an indication for early operation even if the patient looks deceptively well.`,
        },
        {
          title: 'Ways of classifying obstruction',
          content: `Obstruction is classified in several overlapping ways, and a complete diagnosis states each of them: for example, "acute, complete, simple, distal small bowel obstruction due to adhesions" or "acute strangulated small bowel obstruction due to an incarcerated right femoral hernia".

| Basis | Categories | Why it matters |
| --- | --- | --- |
| Nature | Mechanical or functional (ileus, pseudo-obstruction) | Functional obstruction is treated medically |
| Speed of onset | Acute, chronic, acute on chronic, subacute | Chronic suggests tumour, tuberculosis or Crohn stricture |
| Level | High (proximal jejunum) or low (distal ileum); small or large bowel | Predicts vomiting versus distension and the fluid deficit pattern |
| Completeness | Complete or partial | Partial obstruction usually resolves without surgery |
| Blood supply | Simple or strangulated | Strangulation demands urgent operation |
| Loop configuration | Open loop or closed loop | Closed loops strangulate early |
| Cause | Extramural, intramural or intraluminal | Guides imaging and the operation |`,
        },
        {
          title: 'High versus low small bowel obstruction',
          content: `| Feature | High (proximal) | Low (distal ileal) |
| --- | --- | --- |
| Vomiting | Early, profuse, bilious | Late, faeculent |
| Pain | Colic, often less marked | Central colic, prominent |
| Distension | Minimal | Marked, central |
| Constipation | Late (distal bowel empties first) | Earlier and absolute |
| Radiograph | Few dilated loops, may be nearly normal | Many dilated loops in a ladder pattern |
| Main metabolic problem | Dehydration and hypokalaemia; alkalosis only if gastric losses predominate | Isotonic dehydration, later acidosis |`,
        },
        {
          title: 'Grading adhesive disease at operation',
          content: `Several intraoperative adhesion scores exist (for example the Peritoneal Adhesion Index), and they are used mainly in research. For clinical practice it is enough to describe adhesions as a single band, a few localised adhesions, or dense matted adhesions involving most of the bowel ("frozen abdomen"), because this description predicts the difficulty of the operation, the risk of inadvertent enterotomy and the likelihood that laparoscopy will succeed.`,
        },
      ],
    },
    {
      title: 'Clinical Presentation',
      content: `The four cardinal features of intestinal obstruction are colicky abdominal pain, vomiting, abdominal distension and absolute constipation (no faeces and no flatus). Their timing and prominence depend on the level and completeness of the obstruction, as described above.`,
      subsections: [
        {
          title: 'History',
          content: `- **Pain**: central, colicky, coming in waves every few minutes in small bowel obstruction. A change from colic to constant, severe or localised pain is a warning sign of strangulation or perforation.
- **Vomiting**: note its onset, frequency, volume and character (food, bile, faeculent). Faeculent vomit indicates distal obstruction with stasis.
- **Bowel habit**: when the patient last passed flatus and stool. Passage of flatus suggests partial obstruction.
- **Previous surgery**: every abdominal and pelvic operation, including caesarean section and appendicectomy, and any previous admissions with obstruction.
- **Hernias**: a known lump in the groin or umbilicus, whether it has become painful or irreducible, and any attempts at reduction.
- **Red flags for malignancy or chronic disease**: weight loss, change in bowel habit, anaemia, night sweats and cough (tuberculosis), previous cancer, previous radiotherapy.
- **Medications**: opioids, anticholinergics, anticoagulants (intramural haematoma), and in children, deworming history.
- **Comorbidities** that affect fitness for surgery and fluid resuscitation: cardiac, renal and respiratory disease, diabetes, HIV status.`,
        },
        {
          title: 'Examination',
          content: `1. General: dehydration (dry tongue, sunken eyes, reduced skin turgor), pallor, jaundice, fever, wasting.
2. Vital signs: pulse, blood pressure, respiratory rate, temperature, oxygen saturation, urine output. Tachycardia out of proportion to the history is an early sign of strangulation.
3. Inspection: distension, visible peristalsis in thin patients, scars of previous operations.
4. Palpation: tenderness, guarding and rebound; a mass (intussusception, tumour, tuberculous mass, abscess, ileosigmoid knot).
5. **Hernial orifices**: examine both groins, the umbilicus, the linea alba and every scar. A small femoral hernia in an obese elderly woman is the classic missed cause of obstruction.
6. Percussion: tympany in distension; shifting dullness if there is ascites.
7. Auscultation: high-pitched, tinkling or obstructive bowel sounds in early mechanical obstruction; a silent abdomen in late obstruction, ileus or peritonitis.
8. Digital rectal examination: an empty rectum supports complete obstruction; blood suggests intussusception, ischaemia or tumour; a mass may be felt.
9. In women, consider pelvic examination for pelvic masses and the obturator canal (an obturator hernia may be palpable vaginally or rectally).`,
        },
        {
          title: 'Recognising strangulation',
          content: `No clinical sign, laboratory test or combination of them reliably distinguishes strangulated from simple obstruction. A classic prospective study by Sarr and colleagues showed that experienced surgeons using the traditional signs failed to recognise a substantial proportion of strangulated obstructions before operation. Suspect strangulation when there is any of the following:

- Continuous rather than colicky pain, or pain out of proportion to the findings
- Fever, tachycardia, or hypotension despite resuscitation
- Localised tenderness, guarding or rebound (peritonism)
- A tender, tense, irreducible hernia, or erythema and oedema of the overlying skin
- Leucocytosis, rising lactate or metabolic acidosis
- CT features of ischaemia or a closed loop

The practical lesson is that clinical suspicion of strangulation lowers the threshold for operation; its absence does not license prolonged observation.`,
        },
        {
          title: 'Differential diagnosis',
          content: `| Condition | Distinguishing features |
| --- | --- |
| Paralytic ileus | Recent surgery, sepsis, hypokalaemia or opioids; silent distended abdomen; gas throughout small bowel and colon |
| Large bowel obstruction | Distension early and marked; vomiting late; dilated colon on radiograph; older patient with change in bowel habit or sigmoid volvulus |
| Acute colonic pseudo-obstruction | Elderly, bedridden or postoperative patient; massive colonic distension without a transition point |
| Gastroenteritis | Diarrhoea, often fever, no distension; contacts with similar illness |
| Acute mesenteric ischaemia | Pain out of proportion to signs, atrial fibrillation, vascular disease; may cause diarrhoea and bloody stool |
| Perforated viscus and peritonitis | Generalised rigidity, free gas under the diaphragm, often typhoid in our setting |
| Acute pancreatitis | Epigastric pain radiating to the back, raised amylase or lipase, sentinel loop |
| Ureteric colic and pyelonephritis | Loin to groin pain, haematuria, no distension |
| Diabetic ketoacidosis and uraemia | Abdominal pain with vomiting and metabolic derangement; may produce ileus |`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations answer four questions: is there mechanical obstruction, where and how complete is it, what is the cause, and is the bowel strangulated? They must never delay resuscitation or surgery in a patient with peritonitis or an obviously strangulated hernia, where the diagnosis is clinical.`,
      subsections: [
        {
          title: 'Laboratory tests',
          content: `- **Full blood count**: haemoconcentration from dehydration; leucocytosis raises suspicion of strangulation; anaemia suggests chronic bleeding from a tumour.
- **Urea, creatinine and electrolytes**: prerenal acute kidney injury, hypokalaemia, hyponatraemia and hypochloraemia guide fluid replacement.
- **Arterial or venous blood gas with lactate**: metabolic acidosis and raised lactate are associated with ischaemia, but lactate is neither sensitive nor specific; a normal value does not exclude strangulation, and dehydration alone can raise it.
- **Serum amylase or lipase**: to exclude pancreatitis; note that amylase can be moderately raised in strangulation.
- **Blood glucose**, group and save or crossmatch, and clotting profile before surgery.
- **HIV and other tests** as indicated (for example sputum and chest radiograph when tuberculosis is suspected).`,
        },
        {
          title: 'Plain abdominal radiograph',
          content: `A supine abdominal radiograph, with an erect chest radiograph to look for free gas, remains the first imaging test in many Nigerian hospitals and is often enough to confirm mechanical obstruction. The useful upper limits of normal diameter follow the "3–6–9 rule": about 3 cm for small bowel, 6 cm for colon and 9 cm for the caecum.

| Finding | Interpretation |
| --- | --- |
| Central dilated loops over 3 cm with valvulae conniventes crossing the full width | Small bowel dilatation |
| Peripheral dilated bowel with haustra that do not cross the full width | Colonic dilatation |
| Multiple fluid levels on an erect or decubitus film, often in a step-ladder pattern | Mechanical obstruction (also seen in ileus and gastroenteritis) |
| Little or no gas in the colon and rectum | Complete small bowel obstruction |
| Gas throughout small and large bowel to the rectum | Ileus or partial obstruction |
| "String of beads" (small gas bubbles trapped between valvulae in fluid-filled loops) | Small bowel obstruction with fluid-filled loops |
| Gasless abdomen in a vomiting patient | High obstruction or fluid-filled loops; does not exclude obstruction |
| Gas in the biliary tree with a calcified stone in the right iliac fossa | Gallstone ileus |
| Gas-filled bowel projected over the groin or scrotum | Obstructed inguinal or femoral hernia |
| Free gas under the diaphragm | Perforation; operate |

The plain film is diagnostic in a majority of established cases but is poor at identifying the cause or strangulation.`,
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis (intravenous contrast; oral contrast is not essential and may be poorly tolerated in a vomiting patient) is now the investigation of choice where it is available. It confirms obstruction, locates the **transition point**, identifies the cause, and detects signs of ischaemia and closed loops. Its accuracy for high-grade obstruction is high, and it changes management in a substantial proportion of patients.

Signs to look for:
- **Transition point** between dilated proximal and collapsed distal bowel, and the cause at that point (band, hernia, mass, stricture, intussusception, gallstone).
- **Small bowel faeces sign**: particulate faeces-like material in a dilated loop just proximal to the transition point; it suggests a subacute obstruction of some duration.
- **Closed loop**: a C- or U-shaped dilated, fluid-filled loop with two adjacent transition points, radial arrangement of mesenteric vessels, and "beak" signs at the points of narrowing.
- **Whirl sign**: twisting of mesenteric vessels around an axis, indicating volvulus.
- **Signs of ischaemia**: reduced or absent wall enhancement (most specific), wall thickening with a target appearance, mesenteric oedema and haziness, free fluid, pneumatosis intestinalis, and portal or mesenteric venous gas (a late, ominous sign).
- **Target or "doughnut" sign** of intussusception.
- **Ectopic gallstone and pneumobilia** of gallstone ileus.`,
        },
        {
          title: 'Ultrasound and other imaging',
          content: `Ultrasound in skilled hands shows dilated, fluid-filled loops with to-and-fro peristalsis, absent peristalsis in late or ischaemic obstruction, free fluid, and specific causes such as intussusception (target sign in transverse section, pseudokidney in longitudinal section) and Ascaris (worms seen as tubular echogenic structures). It is cheap, portable, free of radiation and widely available in Nigeria, and is the first imaging in children and in pregnancy.

Magnetic resonance imaging without gadolinium is used in pregnancy where available. Small bowel follow-through, CT enterography and MR enterography belong to the elective investigation of chronic or recurrent partial obstruction, tuberculosis and Crohn disease, not to the acute setting.`,
        },
        {
          title: 'The water-soluble contrast challenge',
          content: `Water-soluble contrast (commonly 100 mL of diatrizoate, Gastrografin, given orally or through the nasogastric tube, which is then clamped for a few hours) is both diagnostic and possibly therapeutic in **adhesive** small bowel obstruction without features of strangulation. An abdominal radiograph is taken after several hours, typically between 4 and 24 hours according to local protocol.

- Contrast reaching the colon within 24 hours predicts resolution with non-operative management with high accuracy.
- Failure of contrast to reach the colon by 24 hours predicts failure of conservative treatment, and surgery should be planned.
- Meta-analyses and the WSES Bologna guidelines indicate that it shortens hospital stay and probably reduces the need for operation (the trials disagree on the size of this effect), without changing mortality.

Cautions: do not use it when strangulation or peritonitis is suspected; aspiration of hyperosmolar contrast causes chemical pneumonitis, so the patient must be alert and the stomach decompressed first; and **never use barium** in suspected obstruction, because it inspissates proximal to the obstruction and causes severe peritonitis if the bowel perforates.`,
        },
      ],
    },
    {
      title: 'Resuscitation and Non-Operative Management',
      content: `Every patient with intestinal obstruction needs resuscitation, whether or not an operation follows. Many patients with adhesive obstruction will settle without surgery; patients with hernias, closed loops, strangulation or malignancy usually will not.`,
      subsections: [
        {
          title: 'Initial resuscitation',
          content: `1. Assess airway, breathing and circulation. Give oxygen if hypoxic.
2. Insert two large-bore intravenous cannulae and take blood for the tests above.
3. Give isotonic crystalloid (Hartmann solution or 0.9% saline) as boluses guided by pulse, blood pressure, capillary refill and urine output; established obstruction often needs several litres.
4. Add potassium once urine output is established, guided by serum levels.
5. Pass a urinary catheter and aim for urine output of at least 0.5 mL/kg/hour in adults.
6. Pass a wide-bore nasogastric tube, aspirate regularly and leave it on free drainage; it relieves vomiting, reduces aspiration risk and decompresses the bowel. Measure and replace the losses.
7. Give analgesia: intravenous opioids titrated to effect. Analgesia does not mask the signs of peritonitis enough to justify withholding it.
8. Keep the patient nil by mouth and record a fluid balance chart.
9. Give thromboprophylaxis according to local protocol once bleeding risk is assessed.
10. If strangulation, perforation or peritonitis is suspected, give broad-spectrum antibiotics covering Gram-negative and anaerobic organisms (for example intravenous ceftriaxone 1–2 g daily with metronidazole 500 mg 8-hourly, or local equivalents) and proceed to theatre.

This "drip and suck" approach is the foundation of non-operative management; in a patient going to theatre it should be done quickly and continued in the anaesthetic room, not used as a reason to delay surgery.`,
        },
        {
          title: 'Who can be managed non-operatively',
          content: `Non-operative management is appropriate for **adhesive** small bowel obstruction (and some postoperative, radiation and incomplete malignant obstructions) when there are **no** signs of strangulation, peritonitis or a closed loop. The WSES Bologna guidelines recommend:

- Non-operative management for patients with ASBO without signs of strangulation or peritonitis.
- Close clinical review (by the same team where possible) at least twice daily, with repeated examination, observations, fluid balance and blood tests.
- The water-soluble contrast challenge as part of the protocol.
- Surgery if obstruction has not resolved within about **72 hours** of non-operative management, and earlier if the patient deteriorates or the contrast challenge fails.

Patients with no previous abdominal surgery (a "virgin abdomen") need a cause identified, usually by CT, before conservative management is considered, because hernias, tumours, internal hernias and volvulus are more likely than adhesions. Recent evidence suggests that some of these patients do have congenital or inflammatory adhesions and may be managed like ASBO once CT has excluded other causes, but this decision belongs to a senior surgeon.`,
        },
        {
          title: 'Monitoring and signs of failure',
          content: `Signs that non-operative management is failing or that strangulation has developed:

- Increasing pain, or change from colic to constant pain
- Rising pulse, fever, falling blood pressure or falling urine output despite fluids
- Development of localised tenderness, guarding or peritonism
- Rising white cell count, lactate or creatinine
- Persistently high nasogastric output without passage of flatus or stool
- Contrast not reaching the colon by 24 hours

Prolonged conservative treatment beyond 3–5 days in patients who are not improving is associated with more bowel resections, more complications and higher mortality, which is why the guidelines set a limit.`,
        },
      ],
    },
    {
      title: 'Operative Management',
      content: `The aims of surgery are to relieve the obstruction, remove non-viable or diseased bowel, restore continuity safely where possible, treat the underlying cause, and preserve as much bowel length as possible.`,
      subsections: [
        {
          title: 'Indications and timing',
          content: `| Urgency | Indications |
| --- | --- |
| Immediate (after rapid resuscitation) | Peritonitis or perforation; clinically strangulated or obstructed hernia; CT signs of ischaemia or closed loop; volvulus; ileosigmoid knotting |
| Urgent (within hours) | Obstruction without previous surgery and a surgical cause on CT; worsening clinical condition during observation |
| Planned (after failed conservative care) | Adhesive obstruction not resolving within about 72 hours; contrast not in colon at 24 hours |
| Elective | Recurrent partial obstruction from a known stricture, tuberculosis, Crohn disease or tumour, after optimisation |

Consent must cover the possibility of bowel resection, stoma formation, and a second-look operation. Mark a stoma site preoperatively when a stoma is likely.`,
        },
        {
          title: 'Open or laparoscopic approach',
          content: `Laparotomy through a midline incision remains the standard and is the safest approach for most surgeons and patients in our setting, particularly with gross distension, dense adhesions, peritonitis or haemodynamic instability.

Laparoscopic adhesiolysis is an option in selected patients, typically those with a single band or limited previous surgery, moderate distension and no peritonitis. An international randomised trial (LASSO) found shorter hospital stay with laparoscopic adhesiolysis compared with open surgery in selected patients with ASBO. Open access (Hasson technique) away from previous scars reduces the risk of injury; handling distended bowel with atraumatic graspers, and handling the collapsed distal bowel rather than the distended proximal bowel, reduces inadvertent enterotomy. Low threshold for conversion is a mark of judgement, not failure.`,
        },
        {
          title: 'Conduct of laparotomy',
          content: `1. Open the abdomen carefully, entering through a fresh part of the wound away from previous scars where possible, as bowel is often adherent to the old incision.
2. Note and sample free fluid. Clear fluid suggests simple obstruction; blood-stained, turbid or foul-smelling fluid suggests strangulation or perforation.
3. Find the transition point by following collapsed bowel proximally from the ileocaecal junction. Collapsed bowel is easier and safer to handle than distended bowel.
4. Deal with the cause: divide the band, reduce and repair the hernia, untwist the volvulus, resect the tumour or stricture.
5. Divide only the adhesions needed to relieve the obstruction and to inspect the bowel. Extensive "complete" adhesiolysis increases the risk of enterotomy and adds little in most cases.
6. Assess viability of every segment that was compromised.
7. Run the whole small bowel from the duodenojejunal flexure to the ileocaecal valve to look for a second site, enterotomies and serosal tears, and repair them.
8. Decompress the bowel if distension prevents closure or threatens the anastomosis, by gently milking contents retrogradely to the stomach for nasogastric aspiration. Avoid an enterotomy for decompression unless unavoidable, because of contamination.
9. Wash out the peritoneal cavity if contaminated, check haemostasis and close the abdomen without tension, using a mass closure technique. If closure is under tension because of oedema, consider a temporary abdominal closure and planned return.`,
        },
        {
          title: 'Assessing viability',
          content: `| Feature | Viable bowel | Non-viable bowel |
| --- | --- | --- |
| Colour | Pink, or dusky but improving after release | Black, dark green, grey or persistent purple |
| Serosal sheen | Glistening | Dull and lustreless |
| Peristalsis | Present, or returns after warming | Absent despite stimulation |
| Mesenteric pulsation | Present in the vessels next to the bowel | Absent |
| Cut-edge bleeding | Bright red bleeding | No bleeding or dark venous ooze |
| Consistency | Normal | Thin, flaccid, or thick and oedematous with a necrotic smell |

When viability is doubtful after release of a band or hernia, wrap the bowel in warm moist packs, give oxygen, correct hypotension, and reassess after 10–20 minutes. Adjuncts where available include Doppler ultrasound of the antimesenteric border and fluorescence angiography with intravenous fluorescein or indocyanine green; these improve, but do not replace, clinical judgement.

The rules are simple: resect clearly dead bowel; keep clearly viable bowel; in borderline cases, resect if only a short segment is involved, and plan a **second-look laparotomy at 24–48 hours** when a long segment is doubtful and resection would leave the patient with a short bowel. A strangulated constriction ring (for example at a hernia neck) that has lost its sheen should be invaginated with seromuscular sutures or the segment resected.`,
        },
      ],
    },
    {
      title: 'Principles and Techniques of Resection and Anastomosis',
      content: `Small bowel anastomosis is one of the core operations of general surgery, and its principles apply wherever it is done.`,
      subsections: [
        {
          title: 'Principles of a safe anastomosis',
          content: `- **Good blood supply**: bowel ends must bleed from their cut edges and the mesentery must not be stripped back from the bowel ends by more than a few millimetres.
- **No tension**: the ends must lie together comfortably.
- **Healthy tissue**: join only bowel that is clearly viable and free of disease at the margin.
- **Accurate apposition** of the submucosa, the strength layer of the gut wall, with mucosa inverted.
- **Adequate lumen** and no distal obstruction.
- **Watertight but not strangulating sutures**, placed about 3–5 mm apart and 3–5 mm from the edge.
- **A healthy patient**: correct hypovolaemia, anaemia and hypothermia; recognise hypoalbuminaemia, steroids, sepsis and shock as risk factors for leak.
- **Close the mesenteric defect** to prevent internal herniation, taking care not to injure the vessels.`,
        },
        {
          title: 'Steps of small bowel resection',
          content: `1. Identify the segment to be removed and choose the transection points in healthy, well-perfused bowel.
2. Divide the mesentery: a V-shaped excision for benign disease; a wider resection to the mesenteric root for cancer, taking the lymph nodes.
3. Ligate or seal the mesenteric vessels in sequence.
4. Apply non-crushing bowel clamps on the retained bowel and crushing clamps on the specimen; divide the bowel obliquely (removing slightly more antimesenteric than mesenteric border) to widen the lumen and preserve the antimesenteric blood supply.
5. Check cut-edge bleeding.
6. Construct the anastomosis, close the mesenteric window, and check patency between finger and thumb.
7. Measure and record the length of remaining small bowel, the presence or absence of the ileocaecal valve and the colon, and send the specimen for histology.`,
        },
        {
          title: 'Hand-sewn and stapled techniques',
          content: `| Technique | Features | Comment |
| --- | --- | --- |
| Single-layer interrupted extramucosal (seromuscular–submucosal) | Absorbable or non-absorbable sutures, knots outside | Reliable, economical, preferred by many surgeons |
| Single-layer continuous | Slowly absorbable monofilament (for example 3/0 polydioxanone) | Quick and economical; leak rates comparable to interrupted |
| Two-layer | Inner all-coats continuous plus outer interrupted seromuscular (Lembert) layer | Traditional; more inversion and slightly narrower lumen |
| Stapled side-to-side ("functional end-to-end") | Linear cutter staplers | Fast; costly; ileocolic stapled anastomosis has a lower leak rate than hand-sewn in a Cochrane review |

For end-to-end small bowel anastomosis there is no consistent difference in leak rates between well-performed hand-sewn and stapled techniques; the surgeon's skill and the patient's condition matter more. In Nigeria the cost and availability of staplers mean that hand-sewn anastomosis remains the standard, and every trainee must master it. Where diameters differ greatly (for example proximal distended and distal collapsed bowel), an oblique cut or a Cheatle slit along the antimesenteric border of the narrow end corrects the mismatch; a side-to-side anastomosis is an alternative.`,
        },
        {
          title: 'Anastomosis or stoma',
          content: `A primary anastomosis is usually safe in the small bowel, which heals well. Exteriorisation as a stoma or double-barrelled stoma, or damage-control surgery, is preferred when there is:

- Haemodynamic instability requiring vasopressors, or severe acidosis, hypothermia or coagulopathy
- Gross faecal peritonitis, especially of long duration
- Doubtful viability of the remaining bowel
- Severe malnutrition and hypoalbuminaemia, especially with sepsis
- Immunosuppression or high-dose steroids

A high (proximal jejunal) stoma brings its own dangers of dehydration and electrolyte loss, so reversal should be planned early, and the proximal and distal ends may be brought out together to make later re-anastomosis easier. In damage-control surgery the bowel ends are stapled or tied off, the abdomen is temporarily closed, the patient is resuscitated in intensive care, and continuity is restored at a planned re-look within 24–48 hours.`,
        },
      ],
    },
    {
      title: 'Specific Causes of Obstruction',
      content: `Each specific cause has its own presentation and surgical solution. The conditions below are those most often met in practice and in examinations.`,
      subsections: [
        {
          title: 'Adhesions and bands',
          content: `Adhesions form when peritoneal injury (handling, drying, ischaemia, foreign material such as glove powder or sutures, infection and blood) leads to fibrin deposition that is not broken down by local fibrinolysis, and is then organised into fibrous bands. Most patients with previous laparotomy have adhesions, but only a minority develop obstruction.

Management follows the non-operative protocol unless there are signs of strangulation, a closed loop or failure to resolve. At operation, divide the obstructing band or adhesions only. Recurrence is common: patients treated non-operatively are readmitted more often than those operated on, but operation itself creates new adhesions, so neither route abolishes the risk. Prevention (see the prognosis section) is the best treatment.`,
        },
        {
          title: 'Strangulated external hernias',
          content: `An obstructed or strangulated inguinal, femoral, umbilical or incisional hernia is a surgical emergency. Do not attempt forceful reduction (taxis) of a tender, irreducible hernia, as dead bowel may be reduced into the abdomen ("reduction en masse" or reduction of gangrenous bowel) and perforate. At operation, open the sac first, inspect the contents, release the constriction (dividing the constricting ring if necessary), assess viability and resect if needed before repairing the defect. If the bowel slips back before it can be inspected, it must be retrieved through the hernial incision or by laparotomy or laparoscopy.

Femoral hernias strangulate more often than inguinal hernias because of the narrow, rigid neck; a Richter hernia (only part of the circumference of the bowel wall trapped) may strangulate without complete obstruction, so vomiting may be absent. Obturator hernia occurs in thin, elderly, multiparous women and may produce pain along the medial thigh to the knee, worse on extension and internal rotation of the hip (the Howship–Romberg sign), and loss of the adductor reflex with a preserved patellar reflex (the Hannington-Kiff sign); it is usually diagnosed on CT or at laparotomy. Mesh repair in a contaminated field after resection is debated; many surgeons in our setting prefer tissue repair after resection, while recent evidence suggests that synthetic mesh can be used in clean-contaminated fields with acceptable infection rates.`,
        },
        {
          title: 'Ileosigmoid knotting',
          content: `In ileosigmoid knotting, a loop of ileum wraps around the base of a long, mobile, narrow-based sigmoid colon (or vice versa), creating two closed loops that strangulate rapidly. It occurs mainly in adult men in Africa, the Middle East, South Asia and Eastern Europe, and is associated with a long sigmoid mesocolon and a single large bulky meal after fasting. The knot is classified by which component is active (the Alver classification):

| Type | Active component | Comment |
| --- | --- | --- |
| I | Ileum wraps around the sigmoid | Commonest form |
| II | Sigmoid wraps around the ileum | Less common |
| III | Ileocaecal segment wraps around the sigmoid | Least common |

The direction of the twist (clockwise or anticlockwise) is also recorded, but it matters less than whether either loop is gangrenous.

Presentation is sudden, severe abdominal pain with early shock, vomiting and distension, often with features of both small and large bowel obstruction; the radiograph may show a dilated sigmoid loop with dilated small bowel. Preoperative diagnosis is often made only at laparotomy.

Management is aggressive resuscitation, broad-spectrum antibiotics and immediate laparotomy. Gangrene of one or both components is common. Do not attempt to untie a gangrenous knot, because this risks perforation and release of toxins; resect the gangrenous segments en bloc (decompressing the sigmoid by enterotomy if necessary to allow the knot to be undone where viable). The small bowel is usually re-anastomosed; the sigmoid is managed by primary anastomosis or Hartmann procedure according to the patient's condition and contamination. Mortality is substantial, reflecting the speed of strangulation and frequent delays in presentation.`,
        },
        {
          title: 'Intussusception',
          content: `Intussusception is telescoping of a proximal segment of bowel (intussusceptum) into the adjacent distal segment (intussuscipiens). In infants (most commonly between about 3 months and 3 years) it is usually ileocolic and idiopathic, associated with hypertrophied Peyer patches after viral infection. The classic features are paroxysmal colic with drawing up of the legs and pallor, vomiting, a sausage-shaped mass and "redcurrant jelly" stool, though the full triad is present in a minority. Ultrasound is diagnostic.

In stable infants without peritonitis, non-operative reduction by air or hydrostatic (saline) enema under fluoroscopic or ultrasound guidance is the first choice where available. Operation is indicated for peritonitis, perforation, shock, failed enema reduction, or where enema reduction is not available. At operation, reduce by gentle squeezing of the apex from distal to proximal (not by pulling), and resect if the bowel is non-viable or irreducible, or if a pathological lead point is found. In Nigeria, late presentation means that many children need operative reduction and a significant proportion need resection.

In adults, most intussusceptions have a pathological lead point: a polyp, lipoma, Meckel diverticulum, lymphoma, primary carcinoma or metastasis (classically melanoma). Small bowel intussusceptions in adults are more often benign than colonic ones, but resection is usually required, and many surgeons resect without prior reduction when malignancy is suspected. Short, transient, non-obstructing small bowel intussusceptions seen incidentally on CT without a lead point usually need no operation.`,
        },
        {
          title: 'Ascaris bolus obstruction',
          content: `A bolus of Ascaris lumbricoides worms can obstruct the terminal ileum, usually in children aged about 2–10 years in areas of poor sanitation, sometimes after an anthelmintic that paralyses the worms. The child presents with colic, vomiting (sometimes of worms), distension and a palpable doughy or "bag of worms" mass. Ultrasound or a plain film may show the worm mass.

Most cases settle with resuscitation, nasogastric decompression and, once the obstruction is resolving, anthelmintic treatment. Practice differs on timing: albendazole and mebendazole can provoke worm migration and tighten the bolus, so most units defer them until obstruction has resolved, while some older African protocols gave piperazine (which causes flaccid paralysis of the worms) down the nasogastric tube during partial obstruction. Hypertonic saline or water-soluble contrast enemas have been used to soften the bolus. Surgery is indicated for peritonitis, volvulus, intussusception, perforation or failure of conservative care: the bolus is milked into the colon if possible, an enterotomy is made in healthy bowel to remove the worms if not, and gangrenous segments are resected. Anthelmintic treatment is given to the patient and the household.`,
        },
        {
          title: 'Abdominal tuberculosis and Crohn disease',
          content: `**Intestinal tuberculosis** most often affects the ileocaecal region and may cause single or multiple strictures, an inflammatory ileocaecal mass, adhesions and matted loops, or perforation. Patients often have weight loss, fever, night sweats, ascites and HIV coinfection. Many patients with partial obstruction improve on antituberculous therapy, but fibrotic strictures, complete obstruction, perforation and diagnostic uncertainty require surgery: strictureplasty for short strictures, limited resection or ileocaecal resection for a mass, with biopsy and culture. Full antituberculous treatment follows according to national guidelines.

**Crohn disease** is less common in Nigeria than in Europe or North America but is increasingly diagnosed, and it is an important differential diagnosis of ileocaecal tuberculosis. Surgery is reserved for complications (fibrostenotic stricture, fistula, abscess, perforation, bleeding, malignancy, failure of medical therapy or growth failure in children) because it is not curative. The principles are bowel conservation: resect only macroscopically involved bowel (microscopically clear margins are not needed) and use **strictureplasty** for short or multiple strictures. Heineke–Mikulicz strictureplasty suits short strictures (up to about 10 cm), Finney strictureplasty medium ones, and isoperistaltic side-to-side strictureplasty long ones. Strictureplasty is contraindicated with sepsis, phlegmon, fistula, perforation or suspected malignancy at the stricture.`,
        },
        {
          title: 'Gallstone ileus, bezoars and foreign bodies',
          content: `**Gallstone ileus** occurs when a large gallstone, usually over 2.5 cm, enters the bowel through a cholecystoenteric (usually cholecystoduodenal) fistula and impacts, most often in the terminal ileum. It typically affects elderly women, and presentation may be intermittent ("tumbling" obstruction). **Rigler's triad** on imaging is small bowel obstruction, pneumobilia and an ectopic gallstone; CT shows all three far more reliably than a plain film. Treatment is enterolithotomy: the stone is milked proximally into healthy bowel and removed through a longitudinal enterotomy closed transversely, and the rest of the bowel is checked for further stones. Cholecystectomy and fistula closure at the same operation (one-stage) adds morbidity in frail elderly patients, so enterolithotomy alone, with or without later cholecystectomy, is usually preferred.

**Bezoars** (phytobezoars from vegetable fibre, trichobezoars from hair) cause obstruction particularly after gastric surgery. A bezoar can sometimes be fragmented and milked into the colon; otherwise enterotomy is required. **Foreign bodies** rarely obstruct the small bowel unless there is a stricture.`,
        },
        {
          title: 'Tumours of the small bowel',
          content: `| Tumour | Usual site | Clinical points |
| --- | --- | --- |
| Adenocarcinoma | Duodenum and proximal jejunum | Traditionally the commonest primary malignancy (neuroendocrine tumours now rival it in recent registries); associated with FAP, Lynch syndrome, Crohn disease and coeliac disease |
| Neuroendocrine (carcinoid) tumour | Distal ileum | Often multiple; mesenteric fibrosis causes obstruction and ischaemia; carcinoid syndrome usually implies liver metastases |
| Lymphoma | Ileum | Includes Burkitt lymphoma (ileocaecal mass, intussusception in children) and HIV-related lymphomas |
| GIST | Stomach more than small bowel | Bleeding or mass; driven by KIT or PDGFRA mutations; imatinib for advanced or high-risk disease |
| Metastases | Any | Melanoma, breast, lung; and peritoneal spread from ovary, colon and stomach |
| Kaposi sarcoma | Any | HIV-related; bleeding and intussusception |

Small bowel tumours present late with obstruction, bleeding, anaemia, intussusception or perforation. Resection with a wide mesenteric excision and lymphadenectomy is required for adenocarcinoma and neuroendocrine tumours; lymphoma is primarily treated with chemotherapy, with surgery for complications. In malignant obstruction from peritoneal disease, the goals of surgery are palliative: bypass, a venting gastrostomy, or a stoma, balanced against the patient's prognosis and wishes.`,
        },
        {
          title: 'Other causes worth remembering',
          content: `- **Midgut volvulus with malrotation**: bilious vomiting in a neonate is malrotation with volvulus until proven otherwise; the Ladd procedure is an emergency.
- **Meckel diverticulum**: causes obstruction by a vitello-intestinal band, volvulus around the band, intussusception, or incarceration in a hernia (Littre hernia). Symptomatic diverticula are resected.
- **Internal hernias**: paraduodenal, transmesenteric, and after Roux-en-Y gastric bypass through Petersen or mesenteric defects; CT shows a cluster of loops or a swirl.
- **Radiation enteritis**: chronic strictures and adhesions years after pelvic radiotherapy for cervical cancer, common in our gynaecological oncology patients; surgery is hazardous and should be limited.
- **Early postoperative obstruction**: within about 30 days of laparotomy; distinguishing adhesions from ileus can be difficult; most settle without surgery, but CT is needed to exclude a technical cause, a hernia through the wound or port site, or an abscess.
- **Acute mesenteric ischaemia**: arterial embolus, arterial thrombosis, mesenteric venous thrombosis or non-occlusive ischaemia; pain out of proportion to signs; CT angiography; revascularisation (embolectomy or bypass) before resection, and a planned second look.`,
        },
      ],
    },
    {
      title: 'Complications of Obstruction and Resection',
      content: `Complications arise from the disease (sepsis, aspiration, acute kidney injury), from the operation (enterotomy, wound infection, burst abdomen) and from resection (anastomotic leak, fistula, short bowel syndrome).`,
      subsections: [
        {
          title: 'General postoperative complications',
          content: `- **Aspiration pneumonitis**: prevent by nasogastric decompression before induction and rapid sequence induction.
- **Prolonged ileus**: correct potassium, magnesium and hypoalbuminaemia; minimise opioids; look for a cause (leak, abscess).
- **Surgical site infection**: common after emergency bowel surgery; consider delayed primary closure of the skin in contaminated cases.
- **Wound dehiscence and incisional hernia**: risk factors include malnutrition, sepsis, distension, obesity and poor closure technique; small-bite mass closure reduces incisional hernia.
- **Acute kidney injury**: from hypovolaemia and sepsis.
- **Venous thromboembolism**: give thromboprophylaxis and mobilise early.
- **Intra-abdominal abscess**: drain percutaneously under ultrasound or CT guidance where possible.`,
        },
        {
          title: 'Anastomotic leak',
          content: `Leak usually presents between the third and seventh postoperative days, though it can be earlier or later. Signs include persistent or new tachycardia, fever, abdominal pain out of proportion to the operation, prolonged ileus, rising inflammatory markers, confusion, new atrial fibrillation, and enteric content in a drain or the wound. A leak must be actively excluded in any patient who is not progressing as expected; CT with intravenous contrast is the investigation of choice.

Management depends on the patient's condition:
- **Generalised peritonitis or sepsis**: resuscitation, antibiotics and relaparotomy, usually with takedown of the anastomosis and exteriorisation as stomas, or damage-control surgery. Re-suturing a leaking anastomosis in a septic abdomen usually fails.
- **Contained leak or abscess in a stable patient**: percutaneous drainage, antibiotics and nutritional support, accepting that a controlled fistula may form.`,
        },
        {
          title: 'Enterocutaneous fistula',
          content: `An enterocutaneous fistula is an abnormal communication between the small bowel and the skin, most often after anastomotic leak or inadvertent enterotomy. Fistulas are classified by output, which predicts metabolic difficulty:

| Output per 24 hours | Classification |
| --- | --- |
| Under 200 mL | Low output |
| 200–500 mL | Moderate output |
| Over 500 mL | High output |

Management follows the **SNAP** principle, which exists in slightly different forms but always covers the same ground:
1. Sepsis control: drain abscesses, treat infection, resuscitate.
2. Nutrition: enteral where possible (including feeding distal to the fistula, or fistuloclysis), parenteral when not; correct fluid and electrolyte losses.
3. Anatomy: define the fistula with fistulogram and CT once the patient is stable.
4. Protection of the skin and Planned definitive surgery: stoma appliances or wound drainage systems, barrier creams, and skin care from a stoma nurse.

Factors that prevent spontaneous closure are remembered by the mnemonic **FRIENDS**: Foreign body, Radiation, Inflammatory bowel disease or Infection, Epithelialisation of the tract, Neoplasm, Distal obstruction, and Short tract (under about 2 cm) or Steroids. A useful proportion of fistulas close spontaneously within several weeks with good care; those that do not are repaired electively, typically after at least 3–6 months, once the patient is nourished and the abdominal adhesions have softened. Early reoperation in a hostile abdomen causes further fistulas.`,
        },
        {
          title: 'Short bowel syndrome and intestinal failure',
          content: `Short bowel syndrome is malabsorption resulting from loss of functional small bowel length, usually defined in adults as less than about 200 cm of remaining small intestine. Its severity depends on the length remaining, which part remains (loss of ileum is worse than loss of jejunum because the ileum absorbs vitamin B12 and bile salts and adapts better), whether the colon is in continuity, and whether the ileocaecal valve is preserved. In adults, approximate thresholds for long-term dependence on parenteral support are under about 100 cm of jejunum with an end jejunostomy, under about 60–65 cm with jejunum joined to colon, and under about 30–35 cm when the ileocaecal valve and colon are preserved. These figures guide counselling rather than predicting an individual outcome.

Three types are described: end jejunostomy (the most difficult, with high stoma output), jejunocolic anastomosis, and jejunoileal anastomosis with an intact ileocaecal valve and colon.

Management phases:
- **Acute**: replace large fluid and electrolyte losses intravenously, start parenteral nutrition, give high-dose proton pump inhibitors to reduce gastric hypersecretion, and control output with loperamide (often in high doses) and codeine.
- **Adaptation** (over 1–2 years): introduce enteral and oral feeding; restrict hypotonic drinks and give an oral rehydration solution with sodium at least 90 mmol/L for high-output stomas; replace vitamin B12, magnesium, zinc and fat-soluble vitamins. Patients with a colon benefit from a high-carbohydrate diet but risk oxalate kidney stones and D-lactic acidosis.
- **Long term**: home parenteral nutrition where available, GLP-2 analogue therapy (teduglutide) in selected patients, autologous intestinal reconstruction (such as serial transverse enteroplasty in children) and intestinal transplantation in specialised centres.

In Nigeria, home parenteral nutrition and intestinal transplantation are essentially unavailable, so the surgeon's best tool is prevention: conserve bowel, use second-look laparotomy for doubtful bowel instead of wide resection, use strictureplasty, and restore continuity with the colon as early as safely possible.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The causes, presentation and management of small bowel obstruction vary with age and physiological state.`,
      subsections: [
        {
          title: 'Neonates and children',
          content: `| Age | Important causes |
| --- | --- |
| Neonate | Intestinal atresia, malrotation with volvulus, meconium ileus, incarcerated inguinal hernia, Hirschsprung disease (functional) |
| Infant (3 months–3 years) | Intussusception, incarcerated inguinal hernia, malrotation with volvulus |
| Older child | Adhesions after surgery (including typhoid perforation repair), Ascaris bolus, Meckel diverticulum complications, Burkitt lymphoma, appendix mass |

Children dehydrate quickly and compensate until late, so tachycardia and poor capillary refill must be acted on early. Fluid boluses are 10–20 mL/kg of isotonic crystalloid, reassessed after each bolus, with maintenance fluid calculated by weight and losses replaced. Bilious vomiting in any infant demands urgent assessment for malrotation. Paediatric surgery input is needed for all neonatal obstructions.`,
        },
        {
          title: 'Elderly patients',
          content: `Older patients present later and with fewer signs: pain is less severe, fever and leucocytosis may be absent, and confusion may be the leading feature. Causes include femoral and obturator hernias, gallstone ileus, malignancy, mesenteric ischaemia, volvulus and faecal impaction mimicking obstruction. Comorbidities (heart failure, chronic kidney disease, anticoagulation) complicate fluid management and anaesthesia. Frailty assessment and early senior involvement in decision-making, including honest discussion of ceilings of care, are essential, because mortality after emergency laparotomy rises steeply with age and frailty.`,
        },
        {
          title: 'Pregnancy',
          content: `Intestinal obstruction in pregnancy is uncommon but dangerous, because nausea, vomiting, abdominal discomfort and constipation are attributed to pregnancy and diagnosis is delayed. Adhesions from previous surgery (including caesarean section) and volvulus are the commonest causes, and the risk rises when the uterus changes size rapidly: in the second and third trimesters, at the time of delivery and in the puerperium.

Ultrasound is the first imaging; MRI without gadolinium is used where available. A plain radiograph or CT should not be withheld when the diagnosis is uncertain and the mother is at risk, because the foetal radiation dose of a single study is low and the risk of missed strangulation is far greater. Management involves the obstetric team from the outset: left lateral tilt, foetal monitoring where the foetus is viable, resuscitation as for the non-pregnant patient, and operation when indicated without delay. Maternal and foetal outcomes are worst when diagnosis is late.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Most Nigerian patients with small bowel obstruction are treated in general hospitals and teaching hospitals with intermittent CT, limited intensive care, few staplers, no home parenteral nutrition, and patients who pay out of pocket. Good outcomes are still achievable when the fundamentals are done well.`,
      subsections: [
        {
          title: 'Adapting the pathway',
          content: `- **Clinical diagnosis first**: a careful history, examination of all hernial orifices and a plain radiograph confirm obstruction in most patients; CT should be used selectively for patients without previous surgery, suspected closed loop or ischaemia, and diagnostic doubt.
- **Ultrasound** at the bedside can confirm obstruction, show free fluid and absent peristalsis, and diagnose intussusception and Ascaris.
- **Water-soluble contrast** is cheap and widely available, and the challenge can be run with plain radiographs.
- **Monitoring** by the same team twice daily, with fluid balance and urine output charts, replaces sophisticated tests.
- **Hand-sewn anastomosis** with locally available sutures is safe and economical.
- **Early operation** is often safer than prolonged observation when intensive care is limited and the patient may deteriorate overnight.
- **Stomas** have their own burden (appliance cost and availability, skin problems, stigma), so plan reversal and involve a stoma nurse.`,
        },
        {
          title: 'Delay and the three delays model',
          content: `Late presentation is the single biggest driver of bowel resection and death in obstruction in many African series. The "three delays" model (delay in seeking care, delay in reaching care, delay in receiving care) is useful: patients first visit patent medicine stores, traditional practitioners or bonesetters, may have had hernias manipulated, and arrive days after onset. Within hospitals, delays in getting results, blood, theatre space and payment add more. Surgeons can reduce the third delay by protocols for emergency laparotomy, deposit waivers for emergencies, and prioritising strangulated hernias and ileosigmoid knotting, and can reduce the first by community education about hernias and elective hernia repair. The Lancet Commission on Global Surgery framed emergency laparotomy as a core "bellwether" procedure that every district hospital should be able to provide.`,
        },
      ],
    },
    {
      title: 'Prognosis, Recurrence and Prevention',
      content: `Mortality from simple adhesive obstruction treated promptly is low, but it rises considerably with strangulation, bowel resection, delayed operation, old age, comorbidity and late presentation. African series report higher mortality than those from high-income countries, mainly because of late presentation, gangrene at operation and limited critical care. Recurrence after adhesive obstruction is common whether it is treated operatively or not.`,
      subsections: [
        {
          title: 'Preventing adhesions',
          content: `- Handle tissues gently, keep the bowel moist and minimise the time it spends outside the abdomen.
- Use powder-free gloves, avoid unnecessary foreign material and gauze abrasion, and achieve good haemostasis.
- Use laparoscopic approaches where appropriate, since they produce fewer adhesions.
- Avoid unnecessary peritoneal closure and drains.
- Consider barrier agents such as hyaluronate–carboxymethylcellulose membranes in selected patients at high risk; they reduce adhesion formation, but their effect on clinically important obstruction is modest, and cost limits their use in our setting.
- Repair inguinal, femoral and umbilical hernias electively, which prevents strangulated hernias, the most lethal cause of obstruction in our setting.`,
        },
        {
          title: 'Follow-up and counselling',
          content: `After an episode of adhesive obstruction, explain the risk of recurrence and advise the patient to present early if colic, vomiting or distension recur. Review histology after any resection, arrange oncology or gastroenterology referral where needed, and for patients with short bowel, high-output stomas or fistulas, provide nutritional follow-up, regular measurement of electrolytes, magnesium and vitamin B12, and a plan for stoma reversal.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Small bowel obstruction is mechanical when a physical barrier exists and functional when propulsion fails; the four cardinal features are colicky pain, vomiting, distension and absolute constipation.`,
    `Adhesions are the commonest cause in high-income countries; in West Africa strangulated external hernias were historically the leading cause, with adhesions now rising to rival them in urban centres.`,
    `Strangulation is the main cause of death and cannot be reliably excluded clinically; tachycardia, fever, constant pain, peritonism, leucocytosis, raised lactate and CT signs of ischaemia should prompt operation.`,
    `A closed-loop obstruction strangulates early and needs urgent operation even when the patient looks well.`,
    `Examine every hernial orifice, including the femoral canal, in every patient with obstruction.`,
    `CT with intravenous contrast identifies the transition point, the cause, closed loops and ischaemia; reduced wall enhancement is the most specific CT sign of ischaemia.`,
    `Adhesive obstruction without strangulation is managed non-operatively with fluids, nasogastric decompression and the water-soluble contrast challenge, with surgery if it has not resolved within about 72 hours.`,
    `Contrast reaching the colon within 24 hours predicts resolution of adhesive obstruction; barium is contraindicated in obstruction.`,
    `Bowel viability is judged by colour, sheen, peristalsis, mesenteric pulsation and cut-edge bleeding after warming and reassessment; doubtful long segments call for a second-look laparotomy rather than extensive resection.`,
    `A safe anastomosis needs good blood supply, no tension, healthy ends and a fit patient; a stoma or damage control is safer in shock, gross peritonitis, doubtful viability or severe malnutrition.`,
    `Ileosigmoid knotting causes rapid double closed-loop strangulation; resect gangrenous segments without untying the knot.`,
    `Short bowel syndrome depends on remaining length, segment and colon in continuity; in our setting prevention by bowel conservation is the main treatment.`,
  ],

  examTips: [
    `In a long case or viva, state the diagnosis fully: acute or chronic, complete or partial, simple or strangulated, level, and cause (for example "acute simple adhesive distal small bowel obstruction").`,
    `Always say you would examine the hernial orifices and perform a rectal examination; omitting the femoral canal in an elderly woman is a classic way to fail an OSCE station.`,
    `Know the 3–6–9 rule for bowel diameter and be able to distinguish small bowel (central, valvulae conniventes crossing the whole width) from large bowel (peripheral, haustra) on a radiograph.`,
    `Quote the Bologna (WSES) guidelines for adhesive obstruction: non-operative management without strangulation, water-soluble contrast, and surgery by about 72 hours if unresolved.`,
    `Be ready to list the signs of viable bowel and to describe the warm-pack test and second-look laparotomy.`,
    `Rigler's triad (obstruction, pneumobilia, ectopic gallstone) and the FRIENDS mnemonic for fistula non-closure are favourite short-answer questions.`,
    `For Part II, discuss ileosigmoid knotting, late intussusception and strangulated hernia as West African problems and relate outcomes to delayed presentation.`,
  ],

  clinicalPearls: [
    `Tachycardia that does not settle with fluids in a patient with obstruction is strangulation until proven otherwise.`,
    `When a patient with no previous abdominal surgery presents with obstruction, the cause is a hernia, tumour or volvulus until proven otherwise; look at the groins and get a CT if available.`,
    `Follow collapsed bowel proximally from the ileocaecal junction to find the transition point; it is safer than handling the distended loops first.`,
    `Bowel that is dusky but regains colour, sheen and peristalsis after 10–20 minutes in warm packs can usually be kept; check the constriction ring separately.`,
    `Always measure and record the remaining small bowel length after a resection; it is the single most useful fact for the surgeon who manages the patient next.`,
    `A Richter hernia can strangulate without causing complete obstruction, so absence of vomiting does not exclude a strangulated femoral hernia.`,
    `The patient who is "not quite right" on the fourth day after an anastomosis has a leak until proven otherwise; look for it rather than waiting.`,
    `In ileosigmoid knotting, decompress and resect; never untwist a gangrenous knot.`,
  ],

  commonMistakes: [
    `Failing to examine the femoral and obturator regions, missing a small strangulated hernia in an elderly woman.`,
    `Continuing "drip and suck" for days in a patient with rising pulse, fever or localised tenderness instead of operating.`,
    `Treating obstruction in a virgin abdomen as adhesive without looking for another cause.`,
    `Using barium instead of water-soluble contrast in suspected obstruction.`,
    `Under-resuscitating: giving maintenance fluid only, not replacing nasogastric losses, or omitting potassium once urine output is established.`,
    `Performing a primary anastomosis in a shocked patient with gross faecal peritonitis or doubtful bowel, rather than a stoma or damage control.`,
    `Resecting long segments of borderline bowel instead of planning a second look, leaving the patient with short bowel syndrome.`,
    `Forcefully reducing a tender, irreducible hernia, returning gangrenous bowel to the abdomen.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the small intestine and on intestinal obstruction.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on the small intestine.`,
    `Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019. Chapter on the small intestine.`,
    `Badoe EA, Archampong EQ, da Rocha-Afodu JT, editors. Principles and Practice of Surgery Including Pathology in the Tropics. 4th ed. Accra: Ghana Publishing Corporation; 2009. Chapter on intestinal obstruction.`,
    `ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.`,
    `Abbas S, Bissett IP, Parry BR. Oral water soluble contrast for the management of adhesive small bowel obstruction. Cochrane Database Syst Rev. 2007;(3):CD004651.`,
    `Sarr MG, Bulkley GB, Zuidema GD. Preoperative recognition of intestinal strangulation obstruction: prospective evaluation of diagnostic capability. Am J Surg. 1983;145(1):176–182.`,
    `Sallinen V, Di Saverio S, Haukijärvi E, et al. Laparoscopic versus open adhesiolysis for adhesive small bowel obstruction (LASSO): an international, multicentre, randomised, open-label trial. Lancet Gastroenterol Hepatol. 2019;4(4):278–286.`,
    `Choy PYG, Bissett IP, Docherty JG, Parry BR, Merrie A, Fitzgerald A. Stapled versus handsewn methods for ileocolic anastomoses. Cochrane Database Syst Rev. 2011;(9):CD004320.`,
    `Pironi L, Arends J, Bozzetti F, et al. ESPEN guidelines on chronic intestinal failure in adults. Clin Nutr. 2016;35(2):247–307.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old woman who had two caesarean sections presents with 24 hours of central colicky abdominal pain, bilious vomiting and distension. She last passed flatus 12 hours ago. Pulse is 92/min, temperature 37.2 °C, and the abdomen is distended and mildly tender without guarding. Hernial orifices are normal. Radiographs show dilated central small bowel loops with fluid levels. What is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy and adhesiolysis`,
        `Intravenous fluids, nasogastric decompression, analgesia and close review`,
        `Barium follow-through to define the level of obstruction`,
        `Oral laxatives and early mobilisation`,
        `Colonoscopy to exclude a colonic cause`,
      ],
      correctAnswer: 1,
      explanation: `This is adhesive small bowel obstruction after previous surgery, with no clinical sign of strangulation (no fever, modest tachycardia, no peritonism). The Bologna guidelines recommend resuscitation, nasogastric decompression and close review, with a water-soluble contrast challenge, as the initial approach. Immediate laparotomy is reserved for strangulation, peritonitis or a closed loop. Barium is contraindicated because it inspissates proximal to an obstruction and causes severe peritonitis if the bowel perforates. Laxatives are inappropriate, and colonoscopy has no role in small bowel obstruction.`,
    },
    {
      id: 'q2',
      question: `A 70-year-old thin woman presents with 2 days of vomiting and abdominal distension. She has never had abdominal surgery. She reports pain radiating down the inner aspect of her left thigh to the knee. Radiographs show small bowel obstruction. Which diagnosis best explains her presentation?`,
      options: [
        `Adhesive small bowel obstruction`,
        `Gallstone ileus`,
        `Femoral hernia`,
        `Obturator hernia`,
        `Sigmoid volvulus`,
      ],
      correctAnswer: 3,
      explanation: `Pain along the medial thigh from compression of the obturator nerve (the Howship–Romberg sign) in a thin, elderly woman with small bowel obstruction and no previous surgery points to an obturator hernia, usually confirmed by CT. Adhesions are unlikely without previous surgery. A femoral hernia is also common in elderly women and must be excluded, but it presents as a groin lump below and lateral to the pubic tubercle rather than with obturator nerve pain. Gallstone ileus causes pneumobilia, and sigmoid volvulus causes large bowel obstruction.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old man with adhesive small bowel obstruction has been managed non-operatively for 24 hours. He is stable and comfortable. He received 100 mL of water-soluble contrast through the nasogastric tube, and a radiograph 24 hours later shows contrast in the caecum and ascending colon. What is the best interpretation?`,
      options: [
        `Obstruction is likely to resolve without surgery`,
        `He needs laparotomy within the next 6 hours`,
        `The test is unreliable and should be repeated with barium`,
        `Strangulation is likely`,
        `The obstruction must be in the colon`,
      ],
      correctAnswer: 0,
      explanation: `Contrast reaching the colon within 24 hours of a water-soluble contrast challenge predicts resolution of adhesive small bowel obstruction with non-operative management with high accuracy, and diet can usually be reintroduced. Failure of contrast to reach the colon by 24 hours predicts failure and should prompt surgery. Barium must never be used in suspected obstruction. Passage of contrast says nothing about strangulation, which is a clinical and CT judgement, and contrast in the caecum indicates that the small bowel is patent, not that the obstruction is colonic.`,
    },
    {
      id: 'q4',
      question: `A 52-year-old man has small bowel obstruction from adhesions after an appendicectomy. CT shows a U-shaped, fluid-filled loop of ileum with two adjacent transition points, radially arranged mesenteric vessels, and reduced enhancement of the loop wall. He has mild tenderness, pulse 98/min, and lactate 1.8 mmol/L. What is the most appropriate next step?`,
      options: [
        `Water-soluble contrast challenge`,
        `Repeat CT in 24 hours`,
        `Continue nasogastric decompression for 72 hours`,
        `Colonoscopic decompression`,
        `Urgent laparotomy or laparoscopy`,
      ],
      correctAnswer: 4,
      explanation: `The CT shows a closed-loop obstruction with reduced wall enhancement, the most specific CT sign of ischaemia. Closed loops strangulate early, and an apparently well patient with a normal lactate may still have compromised bowel; lactate is neither sensitive nor specific. Urgent operation is required. A contrast challenge and 72 hours of decompression are appropriate only for adhesive obstruction without strangulation or a closed loop, and waiting for a repeat scan risks gangrene. Colonoscopy has no role in small bowel obstruction.`,
    },
    {
      id: 'q5',
      question: `At laparotomy for a strangulated right inguinal hernia, a 20 cm segment of ileum is dark purple after release of the constriction ring. After 15 minutes in warm moist packs with correction of hypotension, which finding most strongly indicates that the bowel is viable?`,
      options: [
        `The segment remains dark but feels soft`,
        `Blood-stained fluid in the hernial sac`,
        `Return of pink colour, serosal sheen and visible peristalsis`,
        `Absence of pulsation in the adjacent mesentery`,
        `Dark venous ooze from a pinprick of the antimesenteric border`,
      ],
      correctAnswer: 2,
      explanation: `Viable bowel regains pink colour and serosal sheen, shows peristalsis, has pulsating vessels in the adjacent mesentery, and bleeds bright red from a cut edge. Persistent dark colour, absent mesenteric pulsation and dark venous ooze indicate non-viability. Blood-stained sac fluid is a sign of strangulation that has already occurred, not of recovery. When viability remains doubtful in a long segment, a second-look laparotomy at 24–48 hours is preferable to extensive resection.`,
    },
    {
      id: 'q6',
      question: `A 32-year-old farmer presents 8 hours after a large evening meal following a day of fasting, with sudden severe abdominal pain, vomiting, distension and shock. Radiographs show a dilated sigmoid loop with dilated small bowel loops. At laparotomy, a loop of ileum is wrapped around the base of the sigmoid colon, and both are gangrenous. What is the most appropriate operative step?`,
      options: [
        `En bloc resection of the gangrenous segments without first untying the knot`,
        `Untie the knot and observe the bowel for recovery`,
        `Sigmoidopexy and ileal decompression without resection`,
        `Sigmoidoscopic detorsion followed by elective surgery`,
        `Ileostomy proximal to the knot without resection`,
      ],
      correctAnswer: 0,
      explanation: `This is ileosigmoid knotting, a double closed-loop obstruction that strangulates quickly and is commonest in Africa, the Middle East and Eastern Europe. When the segments are gangrenous, they should be resected en bloc without untying the knot, which could cause perforation and release of toxins. Untying and observing, or fixation without resection, leaves dead bowel in the abdomen. Sigmoidoscopic detorsion is a treatment for simple sigmoid volvulus, not for knotting with gangrene, and a proximal stoma alone does not remove dead bowel.`,
    },
    {
      id: 'q7',
      question: `An 8-month-old boy presents with 3 days of intermittent screaming episodes, vomiting and passage of blood-stained mucoid stool. He is pale, with a capillary refill time of 4 seconds and a sausage-shaped mass in the right upper quadrant. There is diffuse guarding. Ultrasound shows a target sign. After fluid resuscitation, what is the most appropriate management?`,
      options: [
        `Air enema reduction under fluoroscopy`,
        `Hydrostatic saline enema under ultrasound guidance`,
        `Observation and repeat ultrasound in 6 hours`,
        `Laparotomy with operative reduction or resection`,
        `Oral antibiotics and anthelmintic therapy`,
      ],
      correctAnswer: 3,
      explanation: `This infant has intussusception with peritonism and shock after a 3-day history, which is common in Nigerian practice. Peritonitis, perforation and shock are contraindications to enema reduction, so laparotomy is required, with gentle operative reduction by squeezing the apex distally to proximally, and resection if the bowel is non-viable or irreducible. Air and hydrostatic enemas are first-line only in stable infants without peritonitis. Observation risks perforation, and anthelmintic treatment addresses Ascaris, not intussusception.`,
    },
    {
      id: 'q8',
      question: `A 78-year-old woman presents with intermittent vomiting and colicky pain over 5 days. She has a long history of right upper quadrant pain. CT shows dilated small bowel, gas in the biliary tree and a 3 cm laminated stone in the distal ileum. She has heart failure and diabetes. What is the most appropriate operation?`,
      options: [
        `Cholecystectomy, fistula repair and enterolithotomy in one stage`,
        `Enterolithotomy through a healthy proximal segment, checking for other stones`,
        `Right hemicolectomy`,
        `Endoscopic retrograde cholangiopancreatography and stone extraction`,
        `Ileal resection including the impacted stone`,
      ],
      correctAnswer: 1,
      explanation: `This is gallstone ileus, with Rigler's triad on CT. In frail elderly patients, enterolithotomy alone (milking the stone proximally to healthy bowel and removing it through an enterotomy) is preferred, and the whole bowel must be checked for further stones. A one-stage procedure with cholecystectomy and fistula repair adds operating time and morbidity. Resection is needed only if the bowel at the impaction is non-viable. ERCP cannot reach a stone impacted in the ileum, and right hemicolectomy is unnecessary.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man undergoes small bowel resection for a strangulated hernia. On the fifth postoperative day he has a pulse of 118/min, temperature 38.4 °C, worsening abdominal pain, new confusion and generalised peritonism. Systolic blood pressure is 85 mmHg despite fluids. What is the most appropriate management?`,
      options: [
        `Percutaneous drainage of any collection under CT guidance`,
        `Antibiotics alone and review in 24 hours`,
        `Total parenteral nutrition and somatostatin`,
        `Laparoscopic lavage with re-suturing of the anastomosis`,
        `Resuscitation, antibiotics and relaparotomy with takedown of the anastomosis and stoma formation`,
      ],
      correctAnswer: 4,
      explanation: `This is an anastomotic leak with generalised peritonitis and septic shock. Management is resuscitation, broad-spectrum antibiotics and relaparotomy, usually with takedown of the anastomosis and exteriorisation as stomas or damage control, because re-suturing a leaking anastomosis in a septic abdomen usually fails. Percutaneous drainage is suitable only for a contained leak in a stable patient. Antibiotics alone or nutritional measures alone do not control the source of sepsis.`,
    },
    {
      id: 'q10',
      question: `Three weeks after laparotomy for an anastomotic leak, a 36-year-old woman has a fistula on her midline wound draining 750 mL of bilious fluid daily. She is afebrile with no collection on CT. What is the most important immediate priority after control of sepsis?`,
      options: [
        `Immediate relaparotomy and resection of the fistula`,
        `Fibrin glue injection into the tract`,
        `Correction of fluid and electrolyte losses with nutritional support`,
        `Oral diet without restriction to promote healing`,
        `A fistulogram on the same day`,
      ],
      correctAnswer: 2,
      explanation: `This is a high-output fistula (over 500 mL per day). After sepsis control, the priorities of the SNAP approach are replacing fluid and electrolyte losses and providing nutrition, enteral if possible or parenteral if not, while protecting the skin. Early reoperation in a hostile abdomen causes further fistulas; definitive surgery waits for months. Anatomical definition with a fistulogram is important but follows stabilisation. Unrestricted oral intake increases output, and fibrin glue has little role in a high-output fistula.`,
    },
    {
      id: 'q11',
      question: `After an extensive resection for midgut volvulus, a 30-year-old man has 80 cm of jejunum remaining, brought out as an end jejunostomy, with the ileum, ileocaecal valve and colon removed. Which complication is most likely in the early weeks?`,
      options: [
        `Oxalate kidney stones`,
        `Severe dehydration and hypomagnesaemia from high stoma output`,
        `D-lactic acidosis`,
        `Vitamin B12 deficiency within the first month`,
        `Gallstone formation within the first month`,
      ],
      correctAnswer: 1,
      explanation: `With less than about 100 cm of jejunum ending in a stoma, early high output causes dehydration, sodium depletion and hypomagnesaemia; patients usually need parenteral fluids and nutrition, proton pump inhibitors, antimotility drugs and oral rehydration solution with high sodium content. Oxalate stones and D-lactic acidosis need a colon in continuity, which this patient lacks. Vitamin B12 stores last years, so deficiency does not appear in the first month, and gallstones are a later complication.`,
    },
    {
      id: 'q12',
      question: `A 6-year-old girl from a rural community presents with colicky abdominal pain, vomiting, and a doughy mobile mass in the right lower abdomen. She vomited a worm yesterday. She is haemodynamically stable with no peritonism. Ultrasound shows dilated small bowel with numerous tubular echogenic structures in the terminal ileum. What is the most appropriate initial management?`,
      options: [
        `Intravenous fluids, nasogastric decompression and observation, with anthelmintic once the obstruction is resolving`,
        `Immediate laparotomy and enterotomy to remove the worms`,
        `Oral albendazole at once, before any decompression`,
        `Barium enema to reduce the bolus`,
        `Discharge with oral anthelmintic and review in a week`,
      ],
      correctAnswer: 0,
      explanation: `Ascaris bolus obstruction without peritonism usually resolves with resuscitation and nasogastric decompression; anthelmintic therapy is usually given once the obstruction is resolving, because albendazole given into an obstructed, vomiting child can stimulate worm migration and tighten the bolus. Surgery is reserved for peritonitis, volvulus, intussusception, perforation or failure of conservative care. Barium is contraindicated in obstruction, and outpatient treatment of a vomiting child with obstruction is unsafe.`,
    },
    {
      id: 'q13',
      question: `During an elective resection of the small bowel, you need to join a dilated proximal jejunum of 4 cm diameter to a collapsed distal segment of 2 cm. Which technique most appropriately corrects the size mismatch in a hand-sewn end-to-end anastomosis?`,
      options: [
        `Plicating the larger end with purse-string sutures`,
        `Dividing both ends at right angles to the bowel axis`,
        `Excising part of the mesentery of the distal end`,
        `Cutting the narrow end obliquely and extending it with an antimesenteric slit`,
        `Joining the ends under slight tension to stretch the distal lumen`,
      ],
      correctAnswer: 3,
      explanation: `An oblique cut and an antimesenteric (Cheatle) slit on the narrower end enlarge its circumference to match the wider end while preserving the mesenteric blood supply; a side-to-side anastomosis is an alternative. Plicating the wider end with purse-strings narrows the lumen and risks leak. Transverse division does nothing to correct the mismatch. Stripping mesentery devascularises the bowel end, and any tension is a recognised cause of anastomotic leak.`,
    },
    {
      id: 'q14',
      question: `A 60-year-old woman with no previous surgery has had three episodes of small bowel obstruction in 6 months, each settling with conservative management. She has lost 8 kg and is anaemic. Which investigation is most appropriate next?`,
      options: [
        `Plain abdominal radiograph only`,
        `Water-soluble contrast challenge`,
        `CT of the abdomen and pelvis, with CT or MR enterography if needed`,
        `Diagnostic peritoneal lavage`,
        `Barium meal and follow-through during the next acute episode`,
      ],
      correctAnswer: 2,
      explanation: `Recurrent partial obstruction with weight loss and anaemia in a patient without previous surgery suggests a small bowel tumour, tuberculosis or Crohn stricture. Cross-sectional imaging with CT, and enterography when needed, defines the transition point and the cause. A plain radiograph confirms obstruction but not its cause. The water-soluble contrast challenge is a tool for adhesive obstruction, not a diagnostic test for a new cause. Lavage has no role, and barium should not be given during acute obstruction.`,
    },
    {
      id: 'q15',
      question: `A 28-year-old woman with HIV infection presents with 3 months of weight loss, night sweats, colicky abdominal pain and distension. CT shows thickening of the terminal ileum and caecum, enlarged necrotic mesenteric nodes, and a short ileal stricture with proximal dilatation. She is still passing flatus. Which is the most appropriate approach?`,
      options: [
        `Immediate right hemicolectomy`,
        `Start infliximab for presumed Crohn disease`,
        `Long-term nasogastric decompression without further tests`,
        `Total parenteral nutrition for 3 months`,
        `Confirm tuberculosis where possible, start antituberculous therapy and reserve surgery for complications or failure`,
      ],
      correctAnswer: 4,
      explanation: `This picture suggests ileocaecal tuberculosis with a stricture and partial obstruction. Diagnosis should be confirmed where possible (for example by nodal sampling or colonoscopic biopsy), antituberculous therapy started, and surgery reserved for complete obstruction, perforation, fibrotic strictures not responding, or diagnostic doubt; strictureplasty or limited resection preserves length. Immediate hemicolectomy is not required in partial obstruction. Infliximab in undiagnosed tuberculosis can cause disseminated disease. Prolonged decompression or parenteral nutrition alone does not treat the cause.`,
    },
    {
      id: 'q16',
      question: `A 25-year-old man with Crohn disease has obstructive symptoms. At laparotomy there are four short fibrotic strictures in the jejunum and ileum, each 3–5 cm long, with no abscess or fistula, and he has already had one ileocaecal resection. What is the most appropriate operative management?`,
      options: [
        `Heineke–Mikulicz strictureplasty of each stricture`,
        `Resection of all affected bowel with wide margins`,
        `Bypass of the diseased segments`,
        `End ileostomy proximal to the first stricture`,
        `Close the abdomen and give high-dose steroids`,
      ],
      correctAnswer: 0,
      explanation: `Multiple short fibrotic strictures in a patient with a previous resection are the ideal indication for strictureplasty, which relieves obstruction while preserving bowel length and protecting against short bowel syndrome. Heineke–Mikulicz strictureplasty suits short strictures; Finney and side-to-side strictureplasty suit longer ones. Wide margins are unnecessary in Crohn disease, because recurrence is not reduced by them. Bypass leaves diseased bowel with risks of bacterial overgrowth and cancer, and steroids do not resolve fibrotic strictures.`,
    },
    {
      id: 'q17',
      question: `A 65-year-old woman presents with 2 days of vomiting but no abdominal distension and only mild central colic. She is passing small amounts of flatus. There is a small, tender, irreducible lump below and lateral to the left pubic tubercle with overlying erythema. What is the most likely diagnosis?`,
      options: [
        `Incarcerated direct inguinal hernia`,
        `Strangulated femoral hernia of Richter type`,
        `Inguinal lymphadenitis`,
        `Saphena varix`,
        `Obturator hernia`,
      ],
      correctAnswer: 1,
      explanation: `A tender irreducible lump below and lateral to the pubic tubercle is a femoral hernia. In a Richter hernia only part of the bowel circumference is trapped, so the lumen remains partly open and obstruction may be incomplete, while the trapped wall can still strangulate and perforate. Erythema suggests strangulation. Inguinal hernias lie above and medial to the pubic tubercle. A saphena varix is soft, compressible and has a cough thrill. Lymphadenitis is not associated with vomiting, and obturator hernias are not palpable in the groin.`,
    },
    {
      id: 'q18',
      question: `A 29-year-old woman at 32 weeks of gestation, who had a caesarean section 3 years ago, presents with 36 hours of colicky abdominal pain, bilious vomiting and constipation. Pulse is 112/min, with localised tenderness. Ultrasound is inconclusive. What is the most appropriate next step?`,
      options: [
        `Reassure that these are symptoms of pregnancy and give antiemetics`,
        `Immediate caesarean section followed by observation`,
        `Avoid all imaging involving radiation until delivery`,
        `Barium follow-through to confirm the diagnosis`,
        `Obstetric involvement, resuscitation and MRI or CT, followed by surgery if obstruction is confirmed`,
      ],
      correctAnswer: 4,
      explanation: `Obstruction in pregnancy, most often from adhesions or volvulus, is frequently missed because symptoms are attributed to the pregnancy, and delay worsens maternal and foetal outcomes. Tachycardia and localised tenderness raise concern for strangulation. She needs resuscitation, obstetric involvement and definitive imaging; MRI without gadolinium is preferred where available, and a single CT gives a low foetal dose that is justified when the mother is at risk. Surgery should not be delayed if indicated. Caesarean section is decided on obstetric grounds, and barium is contraindicated.`,
    },
    {
      id: 'q19',
      question: `Two days after a laparotomy for small bowel obstruction, a 50-year-old man has abdominal distension, no bowel sounds and no flatus. Pulse is 84/min, he is afebrile, the wound is clean, and serum potassium is 2.9 mmol/L. Radiographs show gas throughout the small bowel and colon. What is the most appropriate management?`,
      options: [
        `Urgent relaparotomy`,
        `Neostigmine infusion`,
        `CT to exclude anastomotic leak before any other treatment`,
        `Correct hypokalaemia, minimise opioids and continue supportive care`,
        `Colonoscopic decompression`,
      ],
      correctAnswer: 3,
      explanation: `Gas throughout the small and large bowel with absent bowel sounds in a well patient early after laparotomy suggests postoperative paralytic ileus, worsened by hypokalaemia. Treatment is supportive: correct potassium and magnesium, minimise opioids, decompress the stomach if vomiting and mobilise. Relaparotomy is not indicated without signs of obstruction or sepsis. CT is needed if he fails to progress or develops signs of a leak, but not first. Neostigmine and colonoscopic decompression are used for acute colonic pseudo-obstruction.`,
    },
    {
      id: 'q20',
      question: `A 56-year-old man with obstruction undergoes laparotomy. The small bowel is distended to the point that closure of the abdomen would be under tension, and an anastomosis has just been completed after resection of a gangrenous segment. What is the preferred way to decompress the bowel?`,
      options: [
        `Multiple needle punctures along the antimesenteric border`,
        `A long enterotomy for open suction of each loop`,
        `Gently milking contents retrogradely to the stomach for nasogastric aspiration`,
        `Leaving the bowel distended and closing under tension`,
        `Pushing contents distally through the new anastomosis`,
      ],
      correctAnswer: 2,
      explanation: `Gentle retrograde milking of small bowel contents to the stomach, where the anaesthetist aspirates them through the nasogastric tube, decompresses the bowel without opening it. Needle punctures and enterotomies contaminate the peritoneal cavity and create sites of leak. Closing under tension risks dehiscence and abdominal compartment syndrome; if closure remains tight, temporary abdominal closure is preferable. Forcing contents through a fresh anastomosis puts it under strain.`,
    },
    {
      id: 'q21',
      question: `A 42-year-old man is admitted with obstruction from postoperative adhesions. Non-operative management was started 4 days ago. He remains stable but nasogastric output is still about 1.5 L per day, he has not passed flatus, and contrast given 48 hours ago has not reached the colon. What is the most appropriate step?`,
      options: [
        `Continue non-operative management for another week`,
        `Repeat the contrast challenge`,
        `Start total parenteral nutrition and observe`,
        `Discharge on a fluid diet`,
        `Operate: adhesiolysis by laparotomy or laparoscopy`,
      ],
      correctAnswer: 4,
      explanation: `The Bologna guidelines recommend surgery when adhesive obstruction has not resolved after about 72 hours of non-operative management, and failure of contrast to reach the colon by 24 hours predicts failure. Continuing conservative treatment beyond this point increases the risk of bowel resection, complications and death. Repeating the contrast challenge only delays the decision, and parenteral nutrition does not treat the obstruction. Discharge is unsafe while he remains obstructed.`,
    },
    {
      id: 'q22',
      question: `A 68-year-old woman presents with small bowel obstruction. CT shows a 4 cm target-shaped mass in the mid ileum with an intussusception of ileum into ileum and a soft-tissue lesion at the apex. There are no signs of peritonitis. What is the most appropriate management?`,
      options: [
        `Hydrostatic enema reduction`,
        `Observation, as most adult intussusceptions resolve spontaneously`,
        `Segmental resection with mesentery and nodes, generally without prior reduction`,
        `Endoscopic polypectomy of the lead point`,
        `Operative reduction alone without resection`,
      ],
      correctAnswer: 2,
      explanation: `In adults, intussusception usually has a pathological lead point, and an obstructing intussusception with a mass at its apex needs resection. Many surgeons resect without reducing first, taking the mesentery and nodes, when malignancy is possible, to avoid manipulating the tumour and to give an oncological specimen. Enema reduction is a paediatric technique for idiopathic intussusception. Transient, non-obstructing intussusceptions without a lead point may be observed, but not this one. Endoscopy cannot reach the mid ileum easily, and reduction alone leaves the lesion behind.`,
    },
    {
      id: 'q23',
      question: `A 38-year-old woman is undergoing laparotomy for faecal peritonitis from a perforated, gangrenous small bowel segment caused by an internal hernia. Symptoms began 4 days ago. She is on noradrenaline, with a lactate of 6 mmol/L, temperature 35.2 °C and a prolonged prothrombin time. After resection, what is the most appropriate next step?`,
      options: [
        `Close the bowel ends, apply temporary abdominal closure, and resuscitate in intensive care before restoring continuity`,
        `Primary hand-sewn anastomosis and fascial closure`,
        `Primary stapled anastomosis with a covering loop ileostomy`,
        `Extensive adhesiolysis of the remaining bowel before closure`,
        `Primary anastomosis with an omental wrap and mesh closure`,
      ],
      correctAnswer: 0,
      explanation: `She has the lethal combination of shock requiring vasopressors, acidosis, hypothermia and coagulopathy after prolonged faecal peritonitis. Damage-control surgery limits the operation to controlling contamination: resect dead bowel, close the ends, apply temporary abdominal closure, and restore continuity at a planned re-look within 24–48 hours once she is resuscitated. A primary anastomosis in this setting carries a high leak risk, with or without a defunctioning stoma or omental wrap. Extensive adhesiolysis prolongs the operation and risks enterotomy.`,
    },
    {
      id: 'q24',
      question: `In an end-to-end hand-sewn small bowel anastomosis, which layer of the bowel wall provides the greatest holding strength for sutures and must be included in every stitch?`,
      options: [
        `Mucosa`,
        `Submucosa`,
        `Circular muscle`,
        `Longitudinal muscle`,
        `Serosa`,
      ],
      correctAnswer: 1,
      explanation: `The submucosa, rich in collagen, is the strength layer of the gut wall and must be included in every suture of an intestinal anastomosis; this is why the single-layer extramucosal technique (seromuscular and submucosal bites) works well. The mucosa is soft and holds sutures poorly, and is ideally inverted. The muscle layers and the serosa add apposition and seal but little holding strength on their own, which is why seromuscular Lembert sutures are an outer, not a sole, layer.`,
    },
    {
      id: 'q25',
      question: `A 47-year-old man underwent resection of a 2 m segment of gangrenous jejunum and ileum. At the end of the operation the remaining small bowel is not measured. On the third day he has high stoma output, and a second surgeon must estimate his risk of intestinal failure. Which information would have been most useful in the operation note?`,
      options: [
        `Length of bowel resected`,
        `Duration of the operation`,
        `Number of sutures used in the closure`,
        `Length of remaining small bowel and whether the ileocaecal valve and colon remain`,
        `Weight of the resected specimen`,
      ],
      correctAnswer: 3,
      explanation: `The risk and severity of short bowel syndrome depend on the length of remaining small bowel (normal length varies widely, so the length removed is a poor guide), which segments remain, and whether the ileocaecal valve and colon are present and in continuity. These determine the likely need for parenteral support and guide plans for early stoma reversal. Operation time, sutures used and specimen weight do not predict intestinal failure.`,
    },
  ],
};

export default article;
