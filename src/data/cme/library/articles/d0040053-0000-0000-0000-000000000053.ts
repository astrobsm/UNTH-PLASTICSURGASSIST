import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Colonic Volvulus: Sigmoid, Caecal and Ileosigmoid Knotting',

  overview: `Colonic volvulus is the twisting of a mobile segment of the large bowel around the axis of its own mesentery, producing a closed-loop obstruction that threatens the blood supply of the twisted segment. It is a surgical emergency in which the clock is set by ischaemia rather than by obstruction alone: a viable loop can be untwisted with an endoscope and the patient prepared for elective surgery, whereas a gangrenous loop demands resuscitation and resection, and carries a mortality several times higher.

For the surgeon working in Nigeria the subject is not a rarity. West, East and Central Africa lie within the so-called **volvulus belt**, a band of countries across Africa, the Middle East, the Indian subcontinent, Eastern Europe, Russia and the Andean highlands of South America where sigmoid volvulus is one of the leading causes of large bowel obstruction in adults. In Western Europe and North America, by contrast, colorectal cancer dominates the causes of large bowel obstruction and volvulus is a disease mainly of the elderly, the institutionalised and the neurologically impaired. In our wards the typical patient is a man in middle life, often from a rural background, with a long history of constipation and intermittent bloating, who presents with a hugely distended abdomen after a few days of absolute constipation.

This lecture covers the three entities that matter most in practice: **sigmoid volvulus**, by far the commonest; **caecal volvulus** together with its variant the caecal bascule; and **ileosigmoid knotting**, a rapidly gangrenous compound volvulus that is disproportionately common in Africa and Asia. Transverse and splenic flexure volvulus are covered briefly. For each we work through the anatomy and pathophysiology that explain the clinical picture, the plain film and CT signs that make the diagnosis, the decision between endoscopic and operative treatment, the operations themselves and their complications, and the adaptations that are needed in a hospital where CT, flexible endoscopy, critical care beds and stoma appliances may not all be available at two in the morning.

The core of the lecture is pitched at the final MBBS examination: recognise the condition, interpret the abdominal film, resuscitate, know when endoscopic decompression is appropriate and when it is dangerous, and know that decompression must be followed by definitive surgery. Senior residents preparing for the Part II fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria will find the deeper material on classification systems, the evidence behind primary anastomosis in the emergency setting, non-resectional procedures, the management of ileosigmoid knotting and the guideline positions of the American Society of Colon and Rectal Surgeons (2021) and the World Society of Emergency Surgery (2023).`,

  learningObjectives: [
    'Define colonic volvulus and distinguish sigmoid volvulus, caecal volvulus, caecal bascule, transverse and splenic flexure volvulus and ileosigmoid knotting',
    'Explain the anatomical predisposition and the closed-loop pathophysiology that lead from obstruction to ischaemia, gangrene and perforation',
    'Describe the epidemiology of colonic volvulus, including the volvulus belt and the pattern seen in Nigerian and West African practice',
    'Recognise the clinical features of each type of volvulus and identify the clinical, laboratory and endoscopic markers of bowel ischaemia',
    'Interpret plain abdominal radiographs, contrast enema and CT findings in colonic volvulus, naming the classic signs and their limitations',
    'Outline a step-by-step management algorithm for sigmoid volvulus, including the indications, technique and contraindications of endoscopic decompression',
    'Select the appropriate emergency and elective operation for sigmoid volvulus, caecal volvulus and ileosigmoid knotting, and justify the choice between primary anastomosis and Hartmann procedure',
    'Anticipate, prevent and manage the complications of colonic volvulus and its treatment, and adapt management to children, pregnant women, the frail elderly and resource-limited settings',
  ],

  sections: [
    {
      title: 'Definitions and Scope',
      content: `A **volvulus** (Latin volvere, to roll or twist) is an abnormal twisting of a loop of bowel around the axis of its mesentery. When the twist is sufficient, it occludes the lumen at both the entry and exit points of the loop, creating a **closed-loop obstruction**, and it kinks or compresses the mesenteric vessels, first the thin-walled veins and later the arteries.

Not every rotation is a volvulus in the clinical sense. A loop that rotates through less than about 180 degrees may cause intermittent partial obstruction that resolves spontaneously; rotation of 180 degrees or more usually occludes the lumen, and rotation of 360 degrees or more commonly compromises the circulation. Most sigmoid volvuli twist in an anticlockwise direction when viewed from the front.

The main entities, in descending order of frequency in most series, are summarised below.

| Entity | Definition | Usual share of colonic volvulus |
|---|---|---|
| Sigmoid volvulus | Rotation of the sigmoid loop around its mesocolon | Majority (about 60–75% in Western series, higher in the volvulus belt) |
| Caecal volvulus | Axial twisting or loop torsion of a mobile caecum and ascending colon, usually with the terminal ileum | About 25–40% in Western series, fewer in Africa |
| Caecal bascule | Upward and anterior folding of a mobile caecum over a fixed ascending colon, without axial twist | Small minority of caecal cases |
| Transverse colon volvulus | Twisting of a redundant transverse colon on a long mesocolon | Rare (a few per cent) |
| Splenic flexure volvulus | Twisting at a mobile splenic flexure, usually after loss of its ligaments | Very rare |
| Ileosigmoid knotting | Compound volvulus in which the ileum and sigmoid wrap around each other | Uncommon worldwide but well recognised in Africa, Turkey, the Middle East and Asia |

Two related terms are worth knowing. **Dolichosigmoid** (from the Greek for long) describes an elongated, redundant sigmoid on a narrow-based mesentery, the substrate on which sigmoid volvulus develops. **Megacolon** describes a chronically dilated colon, whether congenital (Hirschsprung disease), infective (Chagas disease in South America) or acquired idiopathic; all predispose to volvulus.

Colonic volvulus must be distinguished from **acute colonic pseudo-obstruction** (Ogilvie syndrome), in which the colon dilates massively without any mechanical cause, and from midgut volvulus of malrotation, a disease of infants that involves the small bowel and is covered elsewhere in the library.`,
    },
    {
      title: 'Epidemiology',
      content: `The geography of colonic volvulus is striking and has shaped how the disease is managed in different parts of the world.`,
      subsections: [
        {
          title: 'Global pattern and the volvulus belt',
          content: `In Western Europe, North America and Australia colonic volvulus causes only a small fraction of large bowel obstruction; most series place it in the low single figures as a percentage, with colorectal cancer and diverticular disease far more common. Sigmoid volvulus there is a disease of elderly patients, many living in nursing homes, with dementia, Parkinson disease, chronic psychiatric illness or spinal cord injury, and with long-standing constipation treated with laxatives and anticholinergic drugs. Caecal volvulus in the West affects a somewhat younger group and, in recent American data, a larger proportion of women.

In the **volvulus belt**, which spans much of sub-Saharan Africa, North Africa and the Middle East, Turkey, Iran, India, Pakistan, Nepal, Russia and Eastern Europe, and the Andean countries of South America, sigmoid volvulus accounts for a much larger share of large bowel obstruction, commonly quoted at between a fifth and more than half of adult cases. Patients are younger, often in the fourth to sixth decades, and predominantly male. High-altitude communities in the Andes and Chagas-endemic regions of Brazil have their own distinctive burden.`,
        },
        {
          title: 'Nigeria and West Africa',
          content: `Published series from Nigerian teaching hospitals, in both the north and the south, consistently report sigmoid volvulus among the commonest causes of adult large bowel obstruction, frequently rivalling or exceeding colorectal cancer. The patients are typically men, often farmers or traders, with a history of chronic constipation and recurrent episodes of abdominal distension that settled spontaneously or with a rectal tube before the index admission. Ileosigmoid knotting is also well described in Nigerian, Ghanaian, Ugandan and Ethiopian series, and is notorious for presenting late with gangrene.

Exact local incidence figures are not available from population-based data; hospital series measure the patients who reach surgical care, not the disease in the community. What is clear from clinical experience is that presentation is often delayed by distance, cost and initial treatment by traditional or informal practitioners, so that the proportion of gangrenous bowel at laparotomy is higher than in Western reports. This single fact explains much of the difference in mortality between settings and is why early recognition and referral are the most important public health interventions for this disease.`,
        },
        {
          title: 'Who gets which volvulus',
          content: `| Feature | Sigmoid volvulus | Caecal volvulus | Ileosigmoid knotting |
|---|---|---|---|
| Typical age (volvulus belt) | 40–70 years | 30–60 years | 30–50 years |
| Typical age (Western) | Over 70 years | 50–70 years | Rare |
| Sex | Strong male predominance in Africa | Female predominance in some Western series | Male predominance |
| Key background | Chronic constipation, dolichosigmoid, high-residue diet, neurological or psychiatric disease | Mobile caecum, previous abdominal surgery, pregnancy, distal obstruction | Long sigmoid plus long small bowel mesentery; large meal on an empty gut |
| Onset | Usually gradual, over 1–3 days | Acute, over hours | Abrupt, rapid deterioration |
| Ischaemia at presentation | Less common if early | More common | Very common |`,
        },
      ],
    },
    {
      title: 'Anatomy, Aetiology and Pathophysiology',
      content: `An understanding of why some colons twist and what happens when they do is the basis for every management decision in this condition.`,
      subsections: [
        {
          title: 'Anatomy of the sigmoid colon',
          content: `The sigmoid colon runs from the pelvic brim to the rectosigmoid junction at about the level of the third sacral vertebra. Unlike the ascending and descending colon it is intraperitoneal on a mesentery, the **sigmoid mesocolon**, whose root has an inverted V attachment to the posterior abdominal wall over the left common iliac vessels. Its blood supply comes from the sigmoid branches of the inferior mesenteric artery, with venous drainage to the inferior mesenteric vein.

The anatomical prerequisites for sigmoid volvulus are a **long, redundant sigmoid loop** and a **mesocolon that is long but narrow at its root**, so that the two limbs of the loop lie close together like the two ends of a hairpin. Such a loop can rotate on its narrow pedicle. In some patients repeated twisting and untwisting cause fibrosis and shortening of the mesocolic root (mesosigmoiditis), which brings the limbs even closer together and makes recurrence more likely.

Why the dolichosigmoid is so common in the volvulus belt is debated. Proposed contributors include a high-residue diet producing bulky stools and a capacious colon, chronic constipation, possibly genetic differences in mesenteric length, and in South America the denervation of Chagas disease. A wider female pelvis and lax abdominal wall may allow a redundant sigmoid to untwist more easily, which is one explanation offered for the male predominance in Africa.`,
        },
        {
          title: 'Anatomy of the right colon',
          content: `The caecum and ascending colon are normally fixed to the posterior abdominal wall by fusion of their mesentery during the final stage of midgut rotation. In an estimated 10–20% of people this fixation is incomplete, leaving a **mobile caecum** on a mesentery shared with the terminal ileum. Such a caecum can twist on the ileocolic vessels (caecal volvulus) or, if the ascending colon is fixed but the caecum is free, fold upward and forward over a transverse band (caecal bascule). The ileocolic artery, a branch of the superior mesenteric artery, is the vessel at risk.

Because the terminal ileum is usually caught in the twist together with the caecum and ascending colon, caecal volvulus produces a closed colonic loop and obstructs the small bowel at the same time; the patient therefore presents with features of small bowel obstruction, including vomiting, earlier than in sigmoid volvulus.`,
        },
        {
          title: 'From twist to gangrene',
          content: `Once the loop twists, a chain of events follows.

1. The lumen is occluded at both ends of the twisted loop, so gas and fluid are trapped. Swallowed air and fermentation by colonic bacteria continue to add gas.
2. Intraluminal pressure rises. By the **law of Laplace**, wall tension equals pressure multiplied by radius, so the widest part of the loop experiences the greatest tension; this is why the apex of a sigmoid loop and the caecum are the usual sites of perforation.
3. Rising wall tension and the twist itself compress the thin-walled mesenteric veins first. Venous congestion leads to oedema, haemorrhagic infarction of the mucosa and further loss of fluid into the bowel wall and lumen.
4. Arterial inflow is eventually compromised, either by the twist or by the rising venous pressure, and full-thickness ischaemia follows. The mucosa is the first layer to die, which is why endoscopy can detect early ischaemia before the serosa looks abnormal.
5. Bacteria and endotoxin translocate through the ischaemic wall; the patient develops systemic inflammation, sepsis and eventually septic shock.
6. The ischaemic wall perforates, producing faecal peritonitis.

The speed of this sequence varies. A sigmoid loop that has twisted through 180–360 degrees in a patient with a long history may remain viable for days, which is why many sigmoid volvuli are still viable at presentation. In caecal volvulus and especially in ileosigmoid knotting the vascular pedicle is strangulated early and gangrene may develop within hours.`,
        },
        {
          title: 'Systemic consequences',
          content: `Massive distension splints the diaphragm, reducing functional residual capacity and causing basal atelectasis and hypoxaemia; in the elderly this is a real cause of respiratory failure. Compression of the inferior vena cava reduces venous return. The abdominal compartment pressure may rise sufficiently to impair renal perfusion. Third-space losses into the bowel wall and lumen, vomiting (particularly in caecal volvulus and ileosigmoid knotting) and reduced intake produce hypovolaemia, pre-renal acute kidney injury and electrolyte disturbance, notably hypokalaemia. Once gangrene develops, lactic acidosis, coagulopathy and multi-organ dysfunction follow.`,
        },
        {
          title: 'Aetiology and risk factors',
          content: `Risk factors act either by creating the anatomical substrate (a long, mobile loop on a narrow pedicle) or by loading that loop with stool and gas so that it can rotate.

| Category | Risk factor | Mechanism |
|---|---|---|
| Anatomical | Dolichosigmoid with narrow mesocolic root | Mobile loop that can rotate on its pedicle |
| Anatomical | Mobile caecum (failure of fixation) | Substrate for caecal volvulus and bascule |
| Anatomical | Mesosigmoiditis from previous episodes | Shortened root approximates the limbs |
| Bowel function | Chronic constipation and laxative dependence | Loaded, elongated colon |
| Bowel function | Megacolon: Hirschsprung, Chagas, idiopathic | Dilated, redundant, poorly propulsive colon |
| Dietary | High-residue, high-fibre diet (volvulus belt) | Bulky stools, capacious colon |
| Dietary | Single large meal after fasting | Proposed trigger for ileosigmoid knotting |
| Neurological and psychiatric | Parkinson disease, dementia, multiple sclerosis, spinal cord injury, chronic psychiatric illness | Dysmotility, immobility, constipating drugs |
| Drugs | Anticholinergics, antipsychotics, opioids, tricyclic antidepressants | Slowed colonic transit |
| Environmental | Residence at high altitude | Gas expansion at low atmospheric pressure (proposed) |
| Other | Pregnancy (third trimester) | Gravid uterus displaces a redundant sigmoid or mobile caecum |
| Other | Previous abdominal surgery, adhesions acting as a fulcrum | Fixes one point around which a loop rotates |
| Other | Distal obstruction (for example a distal tumour) | Proximal dilatation and elongation, especially relevant to caecal and transverse volvulus |

In the elderly patient from a nursing home and the middle-aged African man the background differs, but the final common pathway is the same: an elongated loop that is loaded with stool and gas twists on a narrow base.`,
        },
      ],
    },
    {
      title: 'Classification Systems',
      content: `Several classifications are in use. The site-based classification in the first section is the one that guides treatment; the others below matter for fellowship examinations, for reading the literature and for operative planning.`,
      subsections: [
        {
          title: 'Caecal volvulus types',
          content: `| Type | Description | Usual position of caecum on imaging |
|---|---|---|
| Axial (organoaxial) torsion | Caecum and ascending colon twist clockwise on their long axis | Remains in the right lower quadrant |
| Loop type | Caecum twists and inverts, flipping upward | Displaced to the left upper quadrant or mid-abdomen |
| Caecal bascule | Caecum folds anteriorly and upward over the ascending colon without axial rotation | Central or upper abdomen, anterior to the ascending colon |

The axial and loop types twist the ileocolic pedicle and threaten its blood supply; the bascule is a fold rather than a twist and is less often ischaemic, although the folded caecum can still perforate from distension.`,
        },
        {
          title: 'Alver classification of ileosigmoid knotting',
          content: `Alver and colleagues described the patterns of ileosigmoid knotting from a large Turkish series, and the classification is widely used in African reports.

| Type | Active (wrapping) segment | Passive (pivot) segment |
|---|---|---|
| Type I | Ileum wraps around the base of the sigmoid (the commonest pattern) | Sigmoid |
| Type II | Sigmoid wraps around the base of a loop of ileum | Ileum |
| Type III | Ileocaecal segment wraps around the base of the sigmoid | Sigmoid |
| Undetermined | Pattern cannot be defined at operation | Either |

Each type is subdivided into **A** (no gangrene) and **B** (gangrene), and B is further subdivided according to whether the ileum, the sigmoid or both are gangrenous. In practice the subdivision that matters most is whether either segment is gangrenous, because that determines whether untwisting may be attempted.`,
        },
        {
          title: 'Clinical classification of sigmoid volvulus',
          content: `For practical decisions sigmoid volvulus is classified by the state of the bowel and the patient.

| Category | Clinical picture | Management pathway |
|---|---|---|
| Uncomplicated (viable) | Distension, no peritonism, stable, no signs of sepsis, healthy mucosa at endoscopy | Endoscopic decompression, then definitive surgery |
| Complicated: ischaemic or gangrenous | Peritonism, tachycardia, fever, rising lactate, dusky or black mucosa, blood-stained effluent | Resuscitation and emergency laparotomy with resection |
| Complicated: perforated | Generalised peritonitis, free gas | Resuscitation and emergency laparotomy |
| Recurrent | Previous episodes treated non-operatively | Decompression, then definitive surgery in the same admission |
| Unfit for any operation | Severe comorbidity, very limited life expectancy | Decompression and palliative options such as percutaneous endoscopic colostomy |

Atamanalp in Turkey proposed a more detailed classification of sigmoid volvulus combining the presence of gangrene, comorbidity and shock to predict outcome; fellowship candidates should know that such prognostic classifications exist and that gangrene, shock and age are the variables that drive mortality in every one of them.`,
        },
      ],
    },
    {
      title: 'Clinical Features',
      content: `The history and examination aim to answer three questions: is this a large bowel obstruction, is it a volvulus and of which segment, and is the bowel still viable?`,
      subsections: [
        {
          title: 'Sigmoid volvulus',
          content: `The classic patient is a man in middle or later life with chronic constipation who develops **colicky lower abdominal pain, progressive and often gross abdominal distension, and absolute constipation** (no stool and no flatus) over one to three days. Vomiting is usually late and modest, because the ileocaecal valve protects the small bowel for some time. Many patients describe previous similar episodes that resolved, sometimes after passage of a large amount of flatus; these are episodes of spontaneous detorsion and are an important clue.

On examination the abdomen is tensely and often asymmetrically distended, the distension being most marked on the left or rising out of the pelvis towards the right upper quadrant. The abdomen is tympanitic, and visible peristalsis may be seen in thin patients. Bowel sounds are often high-pitched early and diminish later. The rectum is usually empty on digital examination; a capacious empty rectum is typical.

In the uncomplicated case the patient looks uncomfortable rather than toxic, with a relatively soft abdomen despite distension and mild tenderness only.`,
        },
        {
          title: 'Caecal volvulus and bascule',
          content: `Caecal volvulus presents more acutely, with **central or right-sided colicky pain, early vomiting and distension** that is often less dramatic than in sigmoid volvulus and may be centred in the mid or upper abdomen. Because the small bowel is obstructed, the picture resembles small bowel obstruction. Some patients pass flatus or stool from the distal colon early on, which may falsely reassure. A tympanitic mass may be palpable in the mid-abdomen or left upper quadrant. Previous episodes of intermittent right-sided pain and bloating (intermittent caecal volvulus) are sometimes elicited in retrospect.`,
        },
        {
          title: 'Ileosigmoid knotting',
          content: `Ileosigmoid knotting presents dramatically: sudden severe abdominal pain, early and repeated vomiting, distension that may be relatively modest because both a small bowel and a large bowel component are involved, and rapid progression to shock. Patients often report that the pain began at night after a single large meal. The combination of features of small bowel obstruction with the radiological picture of sigmoid volvulus, a patient who is sicker than expected for a simple sigmoid volvulus, and failure of an attempt at rectal tube insertion should all raise suspicion. Peritonism and shock are common at presentation, and gangrene is found in the majority at operation.`,
        },
        {
          title: 'Recognising ischaemia and gangrene',
          content: `The single most important clinical judgement is whether the twisted loop is still viable, because it determines whether endoscopic decompression is safe. No single sign is reliable; suspicion rises with each feature present.

- Pain that becomes constant rather than colicky, or pain out of proportion to the signs
- Fever, tachycardia and hypotension, or other features of systemic inflammation and sepsis
- Localised tenderness, guarding or rebound over the loop, or generalised peritonitis
- Blood-stained rectal effluent or bloody fluid from a flatus tube
- Leucocytosis, metabolic acidosis and a rising serum lactate
- Duration of symptoms beyond about two days, and age over 70 with significant comorbidity
- Dusky, purple, black or ulcerated mucosa at endoscopy

Remember that the elderly and immunosuppressed may mount little fever or peritonism despite gangrene, and that a normal lactate does not exclude ischaemia.`,
        },
        {
          title: 'Differential diagnosis',
          content: `| Condition | Points in favour | Distinguishing investigation |
|---|---|---|
| Sigmoid volvulus | Gross distension, chronic constipation, previous episodes | Plain film coffee bean sign; CT whirl sign |
| Obstructing colorectal cancer | Weight loss, change in bowel habit, rectal bleeding, older age | CT shows a shouldered mass; endoscopy and biopsy |
| Acute colonic pseudo-obstruction (Ogilvie) | Recent surgery, trauma, sepsis, electrolyte disturbance, opioids; often less pain | Contrast enema or CT shows no transition point |
| Caecal volvulus | Small bowel obstruction picture, dilated loop in left upper quadrant | CT whirl sign in right colon mesentery |
| Adhesive small bowel obstruction | Previous laparotomy, vomiting early, central distension | Plain film shows small bowel pattern without a colonic loop |
| Toxic megacolon | Known colitis or infective colitis, bloody diarrhoea, systemic toxicity | Dilated transverse colon with mucosal islands; history |
| Faecal impaction with megarectum | Elderly, immobile; rectum packed with stool | Digital rectal examination |
| Perforated viscus or pancreatitis | Peritonitis or epigastric pain dominate | Free gas; serum lipase; CT |`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations confirm the diagnosis, identify the type of volvulus, look for evidence of ischaemia and assess fitness for treatment. They must never delay resuscitation, and in a patient with peritonitis and shock they must not delay laparotomy.`,
      subsections: [
        {
          title: 'Blood tests',
          content: `Every patient needs a full blood count, urea, creatinine and electrolytes, blood glucose, serum lactate (or arterial blood gas), clotting screen, and group and crossmatch. Liver function and albumin help assess nutritional status and prognosis.

- **Leucocytosis and neutrophilia** suggest ischaemia or perforation but are neither sensitive nor specific.
- **Raised lactate and metabolic acidosis** support ischaemia; a normal value does not exclude it.
- **Raised urea and creatinine** reflect hypovolaemia and pre-renal injury.
- **Hypokalaemia** is common after vomiting and prolonged poor intake and worsens ileus.
- **Low haemoglobin** may reflect chronic disease or, rarely, bleeding into an infarcted loop.`,
        },
        {
          title: 'Plain abdominal radiograph',
          content: `A supine abdominal film is diagnostic in a majority of sigmoid volvulus cases (reported figures vary widely between series, from roughly three in five to nine in ten), but in less than half of caecal volvulus cases, and it is often the only imaging available outside office hours. An erect chest film should also be obtained to look for free subdiaphragmatic gas.

Signs of **sigmoid volvulus**:

- **Coffee bean sign** (also called the bent inner tube sign): a hugely distended, haustra-free inverted U loop with the apposed medial walls forming a dense central line, the whole resembling a coffee bean.
- The apex of the loop lies high, often **under the left hemidiaphragm** and above the level of the transverse colon (the **northern exposure sign** describes the apex projecting above the transverse colon).
- The limbs of the loop converge inferiorly towards the left side of the pelvis.
- **Liver overlap sign**: the dilated loop overlaps the inferior border of the liver shadow.
- **Left flank overlap sign**: the loop overlaps the descending colon.
- **Frimann-Dahl sign**: three dense lines (the two outer walls and the apposed inner walls) converging towards the point of torsion.
- Proximal colonic dilatation may be present, with little or no gas in the rectum.

Signs of **caecal volvulus**: a single, large, gas-filled loop, often kidney-shaped or comma-shaped (sometimes likened to a coffee bean pointing the other way), lying in the mid-abdomen or left upper quadrant, with its concavity facing the right lower quadrant; dilated small bowel loops with air–fluid levels; and a relatively collapsed distal colon. A single haustral fold may be visible within the loop.

Signs of **ileosigmoid knotting**: features of sigmoid volvulus combined with dilated small bowel loops, sometimes with the small bowel lying to the right of a sigmoid loop displaced to the left. The film is often misread as simple sigmoid volvulus.

Free gas under the diaphragm on the erect chest film signals perforation and mandates laparotomy.`,
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis is the investigation of choice where it is available, with sensitivity and specificity approaching 100% for the diagnosis in published series. It confirms the type of volvulus, excludes a distal obstructing lesion and detects complications.

Key CT signs:

- **Whirl sign**: the twisted mesentery and its vessels spiralling around the point of torsion, seen as a whorl of soft tissue and fat. This is the most specific sign of volvulus.
- **Bird's beak sign**: tapering of the afferent and efferent limbs towards the point of torsion.
- **X-marks-the-spot sign**: crossing of the two limbs of the loop at the point of torsion.
- **Split wall sign**: mesenteric fat entering the colonic wall at the twist.
- In caecal volvulus, a dilated caecum displaced from the right iliac fossa, with whirling of the ileocolic vessels and small bowel dilatation.

CT signs of ischaemia include **reduced or absent enhancement of the bowel wall**, bowel wall thickening or, in late transmural infarction, paper-thin walls, **pneumatosis intestinalis**, portal or mesenteric venous gas, mesenteric fluid or haziness, and free fluid or free gas. These findings are specific but not sensitive; a CT that shows no ischaemia does not guarantee viable mucosa, which is one reason endoscopy remains important.`,
        },
        {
          title: 'Contrast enema',
          content: `Where CT is unavailable and the plain film is equivocal, a single-contrast enema using water-soluble contrast can confirm sigmoid volvulus by showing a **bird's beak** (or ace of spades) tapering at the rectosigmoid junction with no flow beyond. Barium must not be used because of the risk of barium peritonitis if the bowel perforates. Contrast enema is contraindicated when peritonitis or perforation is suspected. It has a limited role in caecal volvulus, where it may show beak-like tapering in the ascending colon.`,
        },
        {
          title: 'Endoscopy as a diagnostic tool',
          content: `In sigmoid volvulus, flexible or rigid sigmoidoscopy is both diagnostic and therapeutic. The endoscopist sees a spiral convergence of mucosal folds at the point of torsion, usually 15–25 cm from the anal verge, and, after passing through it, assesses the mucosa of the twisted loop.

| Mucosal appearance | Interpretation | Action |
|---|---|---|
| Pink, glistening, normal vascular pattern | Viable | Decompress and leave a tube |
| Mild oedema or patchy erythema | Congestion, probably viable | Decompress cautiously; observe closely |
| Dusky, purple or haemorrhagic, blood in lumen | Ischaemia | Abandon decompression; proceed to surgery |
| Black, grey-green, ulcerated or sloughing | Necrosis | Abandon decompression; emergency laparotomy |

Mucosal inspection is a key reason why decompression with an endoscope is preferred to blind insertion of a rectal tube.`,
        },
      ],
    },
    {
      title: 'Initial Assessment and Resuscitation',
      content: `Whatever the type of volvulus, the first hour follows the same principles as for any acute abdomen with possible strangulation.

1. Assess airway, breathing and circulation. Give oxygen if hypoxaemic; gross distension impairs ventilation.
2. Secure two wide-bore intravenous cannulae and send bloods including lactate and crossmatch.
3. Give crystalloid, preferably a balanced solution such as Hartmann solution (0.9% sodium chloride is acceptable where it is all that is available, watching for hyperchloraemic acidosis with large volumes), in boluses of about 500 mL in adults, reassessing heart rate, blood pressure, capillary refill, mental state and urine output after each; frail and cardiac patients need smaller boluses and closer review.
4. Insert a urinary catheter and aim for urine output of at least 0.5 mL/kg/h.
5. Pass a nasogastric tube if the patient is vomiting or there is small bowel distension, as in caecal volvulus and ileosigmoid knotting.
6. Correct hypokalaemia and other electrolyte abnormalities intravenously.
7. Give analgesia; titrated intravenous opioid does not mask the diagnosis and is humane.
8. Start broad-spectrum antibiotics active against Gram-negative and anaerobic organisms when ischaemia or perforation is suspected and before any operation, for example ceftriaxone 1–2 g intravenously once daily with metronidazole 500 mg intravenously every 8 hours, or cefuroxime 1.5 g intravenously every 8 hours with metronidazole; follow local antibiograms and sepsis guidance. Where there is no ischaemia, a single prophylactic dose before any operation is enough. After resection of gangrenous or perforated bowel with adequate source control, a short fixed course of about four days is as effective as longer courses for complicated intra-abdominal infection (the STOP-IT trial), provided the patient is improving.
9. Give venous thromboembolism prophylaxis once bleeding risk allows, and remember that these patients are often elderly and immobile.
10. Inform the senior surgeon, anaesthetist and theatre early, and in the elderly, discuss treatment goals and escalation with the patient and family.

Resuscitation and decision-making run in parallel. A patient with generalised peritonitis, free gas or septic shock that does not respond to initial resuscitation goes to theatre as soon as optimisation allows, without waiting for further imaging or endoscopy. Prolonged attempts to optimise a patient with dead bowel are futile, because the source of sepsis is the gangrenous loop.`,
    },
    {
      title: 'Management of Sigmoid Volvulus',
      content: `The management of sigmoid volvulus rests on a simple principle: **detorse the viable loop non-operatively, then prevent recurrence surgically; resect the non-viable loop urgently.** Both the American Society of Colon and Rectal Surgeons (2021) and the World Society of Emergency Surgery (2023) guidelines endorse this approach in its essentials.`,
      subsections: [
        {
          title: 'Decision algorithm',
          content: `1. Resuscitate and confirm the diagnosis clinically and radiologically (plain film, CT if available).
2. Look for peritonitis, perforation (free gas) or septic shock. If present, proceed to emergency laparotomy after resuscitation; do not attempt endoscopic decompression.
3. If there is no peritonitis and the patient is stable, perform endoscopic decompression, inspecting the mucosa as the scope is advanced.
4. If the mucosa is ischaemic or necrotic, or blood is seen, stop and proceed to emergency laparotomy.
5. If the mucosa is viable and decompression succeeds, leave a decompression tube for about 24–72 hours and observe clinically.
6. If decompression fails, try again with a different instrument or a more experienced endoscopist if the patient remains stable; if it fails again, proceed to laparotomy.
7. After successful decompression, optimise the patient, complete bowel preparation where appropriate, and offer **sigmoid colectomy during the same admission**, typically within a few days.
8. For patients unfit for any resection, consider non-resectional options or percutaneous endoscopic colostomy, and agree a plan for recurrence with the patient and family.`,
        },
        {
          title: 'Endoscopic decompression: technique',
          content: `Flexible sigmoidoscopy or colonoscopy is preferred because it allows mucosal inspection and has a reported success rate in the order of 70–90%. Rigid sigmoidoscopy with passage of a lubricated flatus tube remains a valid and widely practised option where flexible endoscopes are not available, and is effective when the twist lies within reach.

- Explain the procedure, obtain consent and position the patient in the left lateral position; sedation is minimal or none, as the patient should be able to report pain.
- Advance the endoscope with minimal insufflation (carbon dioxide if available) to the point of torsion, recognised by the spiral convergence of folds.
- Gently negotiate the twist, with slight rotation and suction, until the scope passes into the dilated loop; a rush of gas and liquid stool confirms decompression.
- Inspect the mucosa of the loop throughout.
- Pass a well-lubricated soft rectal tube (around 28–32 Fr) alongside or over a guidewire placed through the scope, or grasp it with the scope and carry it past the twist, and leave it secured to the buttock and draining into a bag.
- Avoid forceful pushing against resistance; perforation is the major complication.
- Confirm resolution clinically and with a repeat plain film.

The rectal tube is left in place for a day to three days to reduce early recurrence; it must be checked for blockage and for the appearance of blood, which suggests ischaemia.`,
        },
        {
          title: 'Why decompression is not enough',
          content: `Endoscopic decompression treats the episode but not the cause. The long loop on its narrow pedicle remains, and recurrence after decompression alone is commonly reported in the range of 40–70%, often within months, and each recurrence carries a renewed risk of gangrene in an ageing patient. Mortality from emergency operation for recurrent, gangrenous volvulus is much higher than from elective resection. For this reason both major guidelines recommend that fit patients be offered **elective sigmoid colectomy during the index admission** after successful decompression. Discharge home with a plan for outpatient surgery is associated with patients being lost to follow-up and returning with a recurrence, a pattern familiar to every Nigerian surgical unit.

The decision to defer surgery is legitimate in patients whose comorbidity makes any operation prohibitive, provided they and their families understand the risk of recurrence and know to return early.`,
        },
        {
          title: 'Elective or semi-elective sigmoid colectomy',
          content: `After decompression the bowel is usually healthy and the patient can be prepared: correct fluid and electrolyte deficits, improve nutrition, treat comorbid conditions, provide bowel preparation and antibiotic prophylaxis according to local protocol, and mark a stoma site in case one becomes necessary.

The operation is a **sigmoid colectomy with primary colorectal anastomosis**, open or laparoscopic. Key steps include:

- Lower midline or left iliac fossa approach (or laparoscopy); the redundant loop is easily delivered.
- Division of the sigmoid mesocolon close to the bowel, since this is benign disease and a high ligation is unnecessary; the ureter and gonadal vessels must still be identified and protected.
- Resection of the whole redundant segment, so that the descending colon can reach the upper rectum without tension and without leaving a residual floppy loop that could twist again.
- Anastomosis between healthy, well-perfused, tension-free ends, hand-sewn or stapled.

Whether to mobilise the splenic flexure depends on reach; usually it is unnecessary because the colon is redundant. In patients with a megacolon extending proximally, a more extensive resection, such as subtotal colectomy with ileorectal anastomosis, may be needed to prevent recurrence or persistent constipation; in suspected Hirschsprung disease, rectal biopsy should precede surgery.`,
        },
        {
          title: 'Emergency surgery for sigmoid volvulus',
          content: `Indications for emergency laparotomy include peritonitis, perforation, endoscopic evidence of ischaemia, failed decompression, and early recurrence despite a tube in situ.

At laparotomy the twisted loop is inspected. If it is clearly gangrenous it is **resected without first untwisting it**, to avoid releasing toxins, potassium and bacteria from the dead loop into the circulation; the base is clamped and divided across viable bowel. If the loop appears viable after careful detorsion, warm packs and observation, a resection is still performed because detorsion alone carries an unacceptable recurrence rate.

The choice of reconstruction is the main operative decision.

| Option | When appropriate | Advantages | Disadvantages |
|---|---|---|---|
| Hartmann procedure (end colostomy, rectal stump closed) | Gangrene with gross contamination, perforation, septic shock, severe comorbidity, poor tissue quality, inexperienced operator | Avoids anastomotic leak in a high-risk patient | Stoma; reversal is a major operation that many patients never undergo; stoma care costs |
| Resection and primary anastomosis | Viable or gangrenous bowel with minimal contamination in a stable patient with healthy ends | Single operation, no stoma | Leak risk, higher in shock, malnutrition and faecal loading |
| Primary anastomosis with defunctioning ileostomy | Intermediate risk | Protects the anastomosis | Second operation to close the ileostomy |
| Paul-Mikulicz double-barrel exteriorisation | Historic, sometimes used when resources are scarce | Anastomosis avoided, simpler restoration | Two stomas, skin care problems |

Experience from African and Asian centres, where large numbers of patients are treated, supports **resection with primary anastomosis** in selected stable patients even when the loop is gangrenous, provided there is no generalised faecal peritonitis or shock, and the ends are healthy. On-table colonic lavage or manual decompression of the proximal colon is used by some surgeons to remove the loaded proximal colon before anastomosis. In the unstable, septic or severely malnourished patient, the Hartmann procedure remains the safe choice, and in the most unstable patients a damage-control approach (resection, closure of both ends, temporary abdominal closure and planned re-look after physiological correction) may be life-saving.`,
        },
        {
          title: 'Judging viability and planning the resection',
          content: `Deciding where the dead bowel ends is a clinical judgement made at the table, and it decides where the bowel is divided.

| Feature | Viable bowel | Non-viable bowel |
|---|---|---|
| Colour | Pink, or dusky but recovering after detorsion and warm packs | Black, green or grey, unchanged after warm packs |
| Sheen | Glistening serosa | Dull, lustreless serosa |
| Peristalsis | Present, or returns on stimulation | Absent |
| Mesenteric pulsation | Palpable arterial pulsation near the bowel | Absent; thrombosed veins |
| Cut edge | Bright red bleeding | No bleeding, or dark venous ooze |
| Wall | Firm, normal thickness | Thin, friable or crepitant |

Practical points:

- Divide the bowel through clearly viable tissue, with a margin of healthy bowel on both sides; in the sigmoid this usually means the descending colon proximally and the upper rectum distally.
- When viability is doubtful after detorsion, give the loop 10–15 minutes under warm, moist packs with good oxygenation and blood pressure, and reassess; in sigmoid volvulus the loop is resected in any case, so doubt affects only the choice of reconstruction.
- Where available, intraoperative fluorescence angiography with indocyanine green can supplement clinical judgement, but it is not required and its role in emergency volvulus surgery is not established.
- Inspect the whole colon: a loaded, distended proximal colon may itself be ischaemic, especially the caecum, and a distal tumour must be excluded.
- In ileosigmoid knotting and caecal volvulus, measure and record the length of residual small bowel whenever ileum is resected.

Laparoscopy is increasingly used for the semi-elective colectomy after decompression and is endorsed by the guidelines where expertise exists. In the emergency setting, gross distension leaves little working space and an open operation remains usual.`,
        },
        {
          title: 'Non-resectional procedures',
          content: `Several procedures attempt to prevent recurrence without resection, and are of interest mainly where resection is judged unsafe or where the bowel is viable at emergency laparotomy and the surgeon wishes to avoid an anastomosis.

- **Detorsion alone**: untwisting without fixation. Recurrence is high and it is not recommended as definitive treatment.
- **Sigmoidopexy**: fixing the sigmoid to the lateral abdominal wall or to the transverse colon. Recurrence is substantial.
- **Extraperitonealisation**: placing the sigmoid behind a peritoneal flap. Limited evidence.
- **Mesosigmoidoplasty**: incising the peritoneum of the mesosigmoid longitudinally and closing it transversely to widen and shorten the mesenteric root, described from India; reported recurrence varies and the evidence is from small series.
- **Percutaneous endoscopic colostomy**: one or two tubes placed endoscopically through the abdominal wall into the sigmoid, fixing it and providing a vent. Used for very frail patients unfit for surgery; complications include tube dislodgement, infection and faecal leakage.

The guidelines regard these as options for selected patients rather than standard care; resection remains the definitive treatment of choice.`,
        },
      ],
    },
    {
      title: 'Management of Caecal Volvulus and Bascule',
      content: `Caecal volvulus differs from sigmoid volvulus in one decisive respect: **endoscopic detorsion is rarely successful and is not recommended**. Colonoscopic reduction succeeds in only a minority of cases, delays definitive treatment and risks perforation of a thin, distended caecum. Both ASCRS and specialist reviews advise operative management once the diagnosis is made.

**Right hemicolectomy** with primary ileocolic anastomosis is the operation of choice. It removes the mobile segment, eliminates recurrence and, because the ileocolic anastomosis has a low leak rate, can usually be performed safely even when the caecum is gangrenous, provided the patient is stable. In the unstable patient with gangrene and contamination, resection with end ileostomy and mucous fistula (or a closed colonic stump) is safer.

**Caecopexy** (suturing the caecum to the lateral parietes) and **caecostomy** (a tube vent in the caecum) were used historically to avoid resection. Caecopexy alone has a meaningful recurrence rate, and caecostomy carries complications of tube infection, leakage and fistula. ASCRS guidance favours resection over these procedures; detorsion with caecopexy may still be considered when the bowel is viable and the patient is judged unable to tolerate resection, accepting the higher recurrence risk.

For a **caecal bascule**, the same principles apply: right hemicolectomy is the definitive treatment, while caecopexy has been used for viable bowel in high-risk patients.

A distal obstructing lesion should always be sought on imaging, since a caecum distended behind a left-sided tumour can behave like a volvulus or co-exist with one.`,
    },
    {
      title: 'Ileosigmoid Knotting',
      content: `Ileosigmoid knotting (also called compound volvulus or the intestinal knot) is a rare condition worldwide but is reported with notable frequency from Africa, Turkey, Iran, India, Pakistan and Russia. It deserves its own section because it behaves very differently from simple sigmoid volvulus.`,
      subsections: [
        {
          title: 'Mechanism and predisposition',
          content: `The condition requires a long, mobile small bowel mesentery together with a redundant sigmoid on a narrow pedicle. A loaded loop of proximal small bowel, often after a single large high-residue meal taken on an otherwise empty bowel, is thought to drop into the left iliac fossa and wrap around the base of the sigmoid (Alver type I). Peristalsis of the small bowel against the sigmoid then tightens the knot. Both loops become closed loops and the vascular pedicles of both are strangulated at the same time, so gangrene develops quickly and often affects both the ileum and the sigmoid.`,
        },
        {
          title: 'Diagnosis',
          content: `Preoperative diagnosis is often missed. The clinical picture combines small bowel and large bowel obstruction, with early vomiting, severe pain, modest distension and early shock. The plain film may show a sigmoid loop with dilated small bowel loops; CT, where available, may show two whirls or an intertwined configuration of the ileal and sigmoid mesenteries. In practice, the diagnosis is frequently made at laparotomy. A useful clinical rule is that **a patient with apparent sigmoid volvulus who has early vomiting, small bowel dilatation or shock should be assumed to have ileosigmoid knotting until proved otherwise**, and should not undergo endoscopic decompression.`,
        },
        {
          title: 'Operative management',
          content: `Treatment is emergency laparotomy after rapid resuscitation, with prophylactic antibiotics and blood available.

1. Open through a midline incision and identify the knot; the pattern (ileum around sigmoid or the reverse) should be defined.
2. If either segment is gangrenous, **do not attempt to untie the knot**. Untwisting releases toxins and potassium and risks perforating friable bowel. Resect en bloc, dividing the gangrenous segments across viable bowel.
3. If the knot is too tight to manipulate and both loops are viable, enterotomy decompression of the small bowel loop may allow it to be untied safely.
4. Restore small bowel continuity by primary ileo-ileal or ileocolic anastomosis, which is generally safe.
5. Manage the sigmoid by Hartmann procedure or primary anastomosis according to the same criteria as for sigmoid volvulus; in a shocked patient with gross contamination, Hartmann procedure is safer.
6. If both loops are viable after untying, resect the redundant sigmoid to prevent recurrence; the viable small bowel can be preserved.

Mortality in published African and Asian series is substantially higher than for simple sigmoid volvulus, reflecting delayed presentation and the frequency of gangrene in both segments. Short bowel syndrome is a risk when a long length of small bowel is lost.`,
        },
      ],
    },
    {
      title: 'Transverse and Splenic Flexure Volvulus',
      content: `These are uncommon, and the diagnosis is often made on CT or at laparotomy rather than on the plain film.

**Transverse colon volvulus** requires a redundant transverse colon on a long mesocolon with approximation of the hepatic and splenic flexures. Associations include chronic constipation, Chilaiditi syndrome (colonic interposition between liver and diaphragm), distal obstruction, megacolon, pregnancy and previous surgery that has mobilised the colon. Presentation may be acute or subacute; the plain film may show a dilated loop in the upper abdomen, sometimes mimicking sigmoid volvulus. Endoscopic decompression is technically difficult and of limited success. **Resection of the transverse colon** (extended right hemicolectomy or transverse colectomy) is the definitive treatment; colopexy has a high recurrence rate.

**Splenic flexure volvulus** usually follows loss of the normal splenic flexure attachments, for example after previous surgery that divided the phrenicocolic, splenocolic or gastrocolic ligaments, or with congenital absence of these ligaments. Treatment is segmental resection, with or without primary anastomosis according to bowel viability and contamination.

Both conditions should prompt a search for distal obstruction, as with caecal volvulus.`,
    },
    {
      title: 'Special Groups',
      content: `The principles above apply throughout life, but several groups need specific attention.`,
      subsections: [
        {
          title: 'Children',
          content: `Colonic volvulus is uncommon in children and is often diagnosed late because it is not suspected. Sigmoid volvulus in childhood is associated with **Hirschsprung disease**, chronic constipation, neurodevelopmental disability, and occasionally malrotation or a mobile colon. Presentation may be intermittent, with recurrent bouts of distension, pain and vomiting.

Endoscopic decompression is feasible in a stable child with viable bowel, but a **rectal suction biopsy (or full-thickness biopsy) should be performed to exclude Hirschsprung disease** before definitive surgery, because a resection that leaves aganglionic rectum behind will fail. Sigmoid colectomy with primary anastomosis is the usual definitive treatment; if Hirschsprung disease is confirmed, a pull-through procedure is required. Caecal volvulus in children may be associated with abnormal fixation and is treated by resection or, when viable, by caecopexy in some paediatric practices.

Midgut volvulus with malrotation, a small bowel emergency of infancy, is a different disease and must not be confused with colonic volvulus.`,
        },
        {
          title: 'Pregnancy',
          content: `Intestinal obstruction in pregnancy is uncommon. Adhesions are the commonest cause overall, and volvulus is the next most frequent; among the volvuli, sigmoid volvulus predominates. It occurs most often in the **third trimester** and puerperium, when the enlarging or involuting uterus displaces a redundant sigmoid.

Diagnosis is often delayed because pain, constipation and distension are attributed to the pregnancy itself. Imaging should not be withheld: a single plain abdominal film carries a low fetal radiation dose and is justified when obstruction is suspected; MRI is useful where available, and CT should be performed when it is needed to make a life-saving diagnosis.

Management follows the same principles, with an obstetrician and neonatologist involved from the outset, the mother nursed with left lateral tilt to avoid aortocaval compression, and fetal monitoring according to gestation. Endoscopic decompression is appropriate for viable sigmoid volvulus. Definitive surgery may be deferred until after delivery if the pregnancy is advanced and the bowel is viable, recognising the risk of recurrence. Gangrene or perforation requires laparotomy irrespective of gestation, because maternal sepsis is the main threat to the fetus; caesarean section is performed at the same time only for obstetric indications or when the uterus prevents access in late pregnancy. Maternal and fetal mortality rise sharply with delay.`,
        },
        {
          title: 'The frail elderly',
          content: `Elderly patients with dementia, Parkinson disease or long-term institutional care form the main group in Western series and a growing group in Nigeria. They present atypically, often with distension and confusion rather than pain, and may lack peritonism even with gangrene. Their operative risk is high, but so is their risk of dying from recurrent volvulus.

Decisions should be shared and explicit. Options range from elective sigmoid colectomy for the reasonably fit, through percutaneous endoscopic colostomy or non-resectional procedures for the very frail, to repeated endoscopic decompression with palliative intent for patients with very limited life expectancy. Constipation must be actively managed, constipating drugs reviewed and carers taught to recognise early distension.`,
        },
        {
          title: 'Chagas disease and megacolon',
          content: `In Chagas-endemic regions of South America, destruction of the myenteric plexus by Trypanosoma cruzi causes megacolon and a high incidence of sigmoid volvulus. Although not seen in Nigeria, it is a classic examination association. Definitive treatment requires resection of the dilated segment, often with procedures specific to chagasic megacolon such as the Duhamel-type operation, because simple sigmoid colectomy may leave a dysfunctional rectum.`,
        },
      ],
    },
    {
      title: 'Complications and Prognosis',
      content: `Complications arise from the disease itself, from endoscopic treatment and from surgery.`,
      subsections: [
        {
          title: 'Complications of the disease',
          content: `- **Gangrene and perforation** with faecal peritonitis, septic shock and multi-organ failure, the main causes of death.
- **Acute kidney injury** from hypovolaemia and sepsis.
- **Respiratory compromise** from diaphragmatic splinting and aspiration in patients who vomit.
- **Recurrence** after non-operative or non-resectional treatment.
- **Chronic dysmotility** when the volvulus occurs on a background of megacolon.`,
        },
        {
          title: 'Complications of endoscopic decompression',
          content: `- **Perforation** of a distended or ischaemic loop by the endoscope or rectal tube. Signs include sudden pain, peritonism and free gas; treatment is immediate laparotomy.
- **Missed ischaemia**: decompression of a loop whose mucosa was not adequately inspected, followed by later deterioration. The tube effluent and the patient's clinical state must be reviewed regularly after decompression.
- **Early recurrence**, especially if no tube is left or the tube is removed or blocked.
- **Failure of decompression**, requiring surgery.`,
        },
        {
          title: 'Complications of surgery',
          content: `| Complication | Risk factors | Prevention and management |
|---|---|---|
| Anastomotic leak | Shock, malnutrition, faecal contamination, poor perfusion, tension | Careful selection for primary anastomosis; healthy ends; consider stoma; early CT and return to theatre for leak with peritonitis |
| Surgical site infection | Contaminated or dirty surgery | Prophylactic antibiotics within an hour of incision; wound protection; delayed primary closure of dirty wounds |
| Intra-abdominal abscess | Contamination, leak | Percutaneous or open drainage; antibiotics |
| Stoma complications | Emergency stoma, obesity, poor siting | Preoperative marking where possible; retraction, necrosis, prolapse, parastomal hernia, skin excoriation need specific care |
| Burst abdomen and incisional hernia | Distension, sepsis, malnutrition | Mass closure with a suture length to wound length ratio of at least 4:1; nutritional support |
| Prolonged ileus | Peritonitis, electrolyte disturbance | Correct potassium and magnesium; nasogastric drainage |
| Thromboembolism | Age, immobility, sepsis | Pharmacological and mechanical prophylaxis |
| Short bowel syndrome | Extensive small bowel resection in ileosigmoid knotting | Conserve viable bowel; nutritional support |
| Recurrence | Incomplete resection of redundant loop, non-resectional procedure | Resect the whole redundant segment at the definitive operation |`,
        },
        {
          title: 'Hartmann reversal',
          content: `Restoration of continuity after a Hartmann procedure is a major operation with its own morbidity, usually undertaken after three to six months when the patient has recovered and inflammation has settled. In many low-resource settings a substantial proportion of patients never undergo reversal, because of cost, fear or loss to follow-up, and live permanently with a stoma for which appliances are expensive. This is a practical argument for primary anastomosis in carefully selected patients, but it must never override safety in a septic, shocked patient.`,
        },
        {
          title: 'Prognosis and outcomes',
          content: `The outcome of colonic volvulus is determined chiefly by **the viability of the bowel, the physiological state of the patient at presentation, age and comorbidity, and the delay to treatment**.

- In uncomplicated sigmoid volvulus treated by decompression followed by elective resection, mortality is low and comparable to that of elective colonic resection for other benign disease.
- When the bowel is gangrenous, mortality rises steeply in every series; historically quoted figures for gangrenous sigmoid volvulus have been in the range of 20–40%, with higher rates in the elderly and where presentation is late.
- Emergency surgery for recurrent volvulus carries a higher mortality than planned elective surgery after the first episode, which underpins the recommendation for index-admission colectomy.
- Caecal volvulus, which is more often ischaemic at presentation, has a mortality that depends heavily on gangrene; once resected, recurrence is rare.
- Ileosigmoid knotting has the worst prognosis of the three, with mortality in many African and Asian series substantially higher than for simple sigmoid volvulus.

Predictors of death reported across series include shock at presentation, gangrene or perforation, advanced age, significant comorbidity (particularly cardiopulmonary disease), raised lactate, acute kidney injury and delayed presentation. Several of these, notably delay, are modifiable.

Long-term, patients who have had a sigmoid colectomy for volvulus rarely have a recurrence, but constipation may persist if the underlying motility disorder affects the rest of the colon.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Much of the published guidance assumes ready access to CT, flexible endoscopy, critical care and stoma appliances. The management of colonic volvulus in a Nigerian teaching hospital, and even more in a district hospital, often has to be adapted.`,
      subsections: [
        {
          title: 'Diagnosis without CT',
          content: `A careful history (previous episodes, chronic constipation, gradual onset), a clinical examination looking for peritonism, and a good-quality supine abdominal film with an erect chest film will establish the diagnosis of sigmoid volvulus in most patients. A water-soluble contrast enema can resolve diagnostic uncertainty. Bedside ultrasound, where skilled operators are available, can detect free fluid and absent peristalsis in a dilated loop, but should not be relied on to exclude ischaemia. Serial clinical examination by the same senior doctor remains one of the best tools for detecting evolving ischaemia.`,
        },
        {
          title: 'Decompression without a flexible endoscope',
          content: `Rigid sigmoidoscopy with passage of a well-lubricated rectal (flatus) tube is cheap, widely available and effective for many sigmoid volvuli, since the point of torsion is often within reach of a rigid sigmoidoscope. Its limitations are a shorter reach and a limited view of the mucosa of the twisted loop. Blind insertion of a rectal tube without any endoscopic view should be discouraged because the mucosa cannot be inspected and the risk of perforation is greater. Whatever instrument is used, the effluent must be watched for blood, and the patient must be re-examined frequently.`,
        },
        {
          title: 'Operative choices in context',
          content: `In settings where stoma appliances are costly and reversal rates are low, many African surgeons favour resection with primary anastomosis for viable and selected gangrenous sigmoid volvulus, and the published experience from Africa and Asia supports this in carefully chosen stable patients. The Hartmann procedure remains essential for the septic, shocked or severely malnourished patient. A pragmatic operating checklist helps:

- Is the patient haemodynamically stable after resuscitation, without vasopressors?
- Is contamination localised rather than generalised faecal peritonitis?
- Are the bowel ends pink, bleeding and tension-free?
- Is the patient reasonably nourished, without severe anaemia or hypoalbuminaemia?
- Is the operating surgeon experienced in colonic anastomosis, and can a leak be recognised and managed afterwards?

If the answer to any of these is no, a stoma is the safer choice.`,
        },
        {
          title: 'Systems and prevention',
          content: `Delayed presentation is the main driver of mortality. Practical interventions include education of patients known to have had an episode about the significance of distension and constipation, early referral pathways from primary care and private clinics, avoidance of repeated purgatives and enemas by informal practitioners for a distended abdomen, and above all definitive resection during the index admission so that patients do not return months later with gangrene. Clear documentation in the discharge summary of the diagnosis and the plan, and a dedicated follow-up appointment for any patient who declined surgery, reduce the number lost to follow-up.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Colonic volvulus is a closed-loop obstruction caused by twisting of a mobile colonic segment on its mesentery; ischaemia, not obstruction, determines urgency and outcome.',
    'Sigmoid volvulus is the commonest colonic volvulus; Nigeria lies in the volvulus belt, where it is a leading cause of adult large bowel obstruction, chiefly in men.',
    'The anatomical substrate of sigmoid volvulus is a long, redundant sigmoid on a mesocolon with a narrow root; chronic constipation and megacolon load the loop.',
    'Sigmoid volvulus presents with gradual gross distension, colicky pain and absolute constipation, often after previous self-limiting episodes; vomiting is late.',
    'Caecal volvulus presents acutely like a small bowel obstruction, with a dilated kidney-shaped loop displaced to the mid-abdomen or left upper quadrant.',
    'The plain film coffee bean sign and the CT whirl sign are the key radiological findings; CT also shows ischaemia and excludes a distal tumour.',
    'Peritonitis, free gas or septic shock mandate emergency laparotomy after resuscitation; endoscopic decompression is contraindicated.',
    'In uncomplicated sigmoid volvulus, endoscopic decompression with mucosal inspection and a rectal tube left for 24–72 hours is first-line treatment.',
    'Decompression alone has a high recurrence rate; fit patients should have sigmoid colectomy during the same admission.',
    'Caecal volvulus is treated by right hemicolectomy; endoscopic reduction is rarely successful and is not recommended.',
    'Gangrenous loops are resected without untwisting; Hartmann procedure is safest in shocked, septic or malnourished patients, while primary anastomosis suits stable patients with healthy ends.',
    'Ileosigmoid knotting combines small and large bowel obstruction, becomes gangrenous early, must not be decompressed endoscopically, and is resected en bloc if gangrenous.',
  ],

  examTips: [
    'When shown an abdominal film with a huge inverted U loop rising to the left hemidiaphragm, name the coffee bean sign, state sigmoid volvulus, and immediately say you would look for peritonitis before planning decompression.',
    'Always give a two-stage answer for uncomplicated sigmoid volvulus: endoscopic decompression now, sigmoid colectomy in the same admission; examiners penalise stopping at decompression.',
    'Contrast the sigmoid and caecal types in a table: age, onset, vomiting, imaging position of the loop, success of endoscopy and definitive operation.',
    'For ileosigmoid knotting, quote the Alver classification, state that the knot is not untied when gangrenous, and that endoscopic decompression is contraindicated.',
    'When asked about emergency reconstruction, give criteria for primary anastomosis versus Hartmann procedure rather than a single dogmatic answer; examiners want judgement.',
    'Know the CT signs by name: whirl sign, bird beak, X-marks-the-spot and split wall sign, and the CT features of ischaemia such as absent wall enhancement and pneumatosis.',
    'In a pregnancy viva, state that imaging is justified, that decompression is appropriate for viable sigmoid volvulus and that gangrene demands laparotomy whatever the gestation.',
  ],

  clinicalPearls: [
    'Ask every patient with large bowel obstruction about previous episodes of distension that settled; spontaneous detorsion is a strong clue to sigmoid volvulus.',
    'A patient with apparent sigmoid volvulus who is vomiting early, shocked or has dilated small bowel on the film has ileosigmoid knotting until proved otherwise.',
    'Watch the rectal tube effluent: blood in the bag after decompression means ischaemia until proved otherwise and should prompt reassessment and usually laparotomy.',
    'Resect gangrenous bowel before untwisting it; the clamp goes across the base first to stop toxins and potassium from entering the circulation.',
    'At elective colectomy, resect the whole redundant loop so that the descending colon reaches the rectum without a floppy residual segment that can twist again.',
    'In a child with sigmoid volvulus, take a rectal biopsy before definitive surgery; missed Hirschsprung disease leads to failure of a simple sigmoid resection.',
    'The elderly patient may have gangrene with little fever or peritonism; trust the lactate, the heart rate and your serial examinations rather than the absence of guarding.',
    'Do not discharge a fit patient after successful decompression with a vague promise of outpatient surgery; in our setting that patient often returns with gangrene.',
  ],

  commonMistakes: [
    'Attempting endoscopic or rectal tube decompression in a patient with peritonitis, free gas or septic shock, risking perforation and delaying life-saving surgery.',
    'Treating decompression as definitive treatment and discharging the patient without planning sigmoid colectomy.',
    'Attempting colonoscopic reduction of caecal volvulus and delaying right hemicolectomy.',
    'Untwisting a gangrenous loop or untying a gangrenous ileosigmoid knot before clamping and resecting it.',
    'Performing a primary anastomosis in a shocked, septic, malnourished patient with faecal peritonitis, rather than a Hartmann procedure.',
    'Using barium for a contrast enema in suspected volvulus, with the risk of barium peritonitis if the bowel perforates.',
    'Missing a distal obstructing carcinoma behind a caecal or transverse volvulus because CT or endoscopy of the distal colon was not performed.',
    'Attributing distension and constipation to pregnancy itself and withholding imaging, leading to late diagnosis of volvulus with gangrene.',
  ],

  references: [
    'O’Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on intestinal obstruction.',
    'Alavi K, Poylin V, Davids JS, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of colonic volvulus and acute colonic pseudo-obstruction. Dis Colon Rectum. 2021;64(9):1046–1057.',
    'Tian BWCA, Vigutto G, Tan E, et al. WSES consensus guidelines on sigmoid volvulus management. World J Emerg Surg. 2023;18:34.',
    'Raveenthiran V, Madiba TE, Atamanalp SS, De U. Volvulus of the sigmoid colon. Colorectal Dis. 2010;12(7 Online):e1–17.',
    'Gingold D, Murrell Z. Management of colonic volvulus. Clin Colon Rectal Surg. 2012;25(4):236–244.',
    'Halabi WJ, Jafari MD, Kang CY, et al. Colonic volvulus in the United States: trends, outcomes, and predictors of mortality. Ann Surg. 2014;259(2):293–301.',
    'Ballantyne GH, Brandner MD, Beart RW Jr, Ilstrup DM. Volvulus of the colon: incidence and mortality. Ann Surg. 1985;202(1):83–92.',
    'Alver O, Oren D, Tireli M, Kayabasi B, Akdemir D. Ileosigmoid knotting in Turkey: review of 68 cases. Dis Colon Rectum. 1993;36(12):1139–1147.',
    'Perrot L, Fohlen A, Alves A, Lubrano J. Management of the colonic volvulus in 2016. J Visc Surg. 2016;153(3):183–192.',
    'Townsend CM Jr, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022. Chapter on colon and rectum.',
    'Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 52-year-old farmer presents to UNTH with three days of progressive abdominal distension, colicky lower abdominal pain and absolute constipation. He reports two similar episodes in the past year that settled after he passed a large amount of flatus. He is not vomiting. Which anatomical feature most directly predisposes him to his likely condition?',
      options: [
        'A mobile caecum on a mesentery shared with the terminal ileum',
        'A redundant sigmoid colon on a mesocolon with a narrow root',
        'Absent phrenicocolic and splenocolic ligaments',
        'A long small bowel mesentery with a narrow base',
        'Interposition of the transverse colon between liver and diaphragm',
      ],
      correctAnswer: 1,
      explanation: 'Gradual distension, absolute constipation and previous self-resolving episodes in a middle-aged African man indicate sigmoid volvulus, which needs a long redundant sigmoid on a narrow-based mesocolon whose limbs lie close enough together to rotate. A mobile caecum predisposes to caecal volvulus, which presents acutely with early vomiting. Absent splenic flexure ligaments predispose to the rare splenic flexure volvulus. A long small bowel mesentery contributes to ileosigmoid knotting, and colonic interposition (Chilaiditi) relates to transverse volvulus.',
    },
    {
      id: 'q2',
      question: 'A supine abdominal radiograph of a 65-year-old man with large bowel obstruction shows a hugely dilated, haustra-free inverted U loop whose apex lies under the left hemidiaphragm, overlapping the inferior border of the liver, with three dense lines converging towards the left side of the pelvis. Which named sign describes the three converging lines?',
      options: [
        'Whirl sign',
        'Bird beak sign',
        'Northern exposure sign',
        'Frimann-Dahl sign',
        'Split wall sign',
      ],
      correctAnswer: 3,
      explanation: 'The Frimann-Dahl sign describes three dense lines, formed by the two outer walls and the apposed inner walls of the sigmoid loop, converging towards the point of torsion on a plain film. The whirl sign and split wall sign are CT findings. The bird beak sign is seen on contrast enema and CT as tapering towards the twist. The northern exposure sign refers to the apex of the sigmoid loop lying above the transverse colon, not to converging lines.',
    },
    {
      id: 'q3',
      question: 'A 60-year-old man with sigmoid volvulus is resuscitated. He has a distended but soft abdomen with no guarding, pulse 92 per minute, blood pressure 130/80 mmHg and lactate 1.4 mmol/L. There is no free gas. What is the most appropriate next step?',
      options: [
        'Flexible sigmoidoscopic decompression with mucosal inspection and placement of a rectal tube',
        'Emergency laparotomy and Hartmann procedure',
        'Water-soluble contrast enema to reduce the volvulus hydrostatically',
        'Nasogastric drainage, intravenous fluids and observation for spontaneous detorsion',
        'Intravenous neostigmine to stimulate colonic contraction',
      ],
      correctAnswer: 0,
      explanation: 'In uncomplicated sigmoid volvulus without peritonitis, free gas or shock, endoscopic decompression with mucosal inspection is first-line, with a tube left to reduce early recurrence. Emergency laparotomy is reserved for complicated cases or failed decompression. Contrast enema confirms the diagnosis but is not a reliable treatment. Observation alone risks progression to ischaemia. Neostigmine is used for acute colonic pseudo-obstruction and is contraindicated in mechanical obstruction, where it may precipitate perforation.',
    },
    {
      id: 'q4',
      question: 'During flexible sigmoidoscopy for suspected sigmoid volvulus in a 70-year-old woman, the endoscopist passes the point of torsion at 20 cm and sees dark purple, haemorrhagic mucosa with blood in the lumen. The patient is haemodynamically stable. What should be done?',
      options: [
        'Complete decompression and leave a rectal tube, then repeat endoscopy in 24 hours',
        'Complete decompression and start intravenous antibiotics, observing for peritonitis',
        'Withdraw and perform a water-soluble contrast enema to confirm the diagnosis',
        'Complete decompression and schedule elective colectomy in six weeks',
        'Abandon decompression and proceed to emergency laparotomy with resection',
      ],
      correctAnswer: 4,
      explanation: 'Dusky, haemorrhagic mucosa with blood in the lumen indicates ischaemia of the twisted loop. Decompression should be abandoned, because continuing risks perforation and merely delays resection of non-viable bowel, and the patient should proceed to laparotomy and resection. Leaving a tube and repeating endoscopy, or treating with antibiotics alone, allows gangrene to progress. A contrast enema adds nothing once the diagnosis and ischaemia are seen. Deferred elective colectomy is appropriate only when the mucosa is viable.',
    },
    {
      id: 'q5',
      question: 'A 58-year-old man has successful endoscopic decompression of his first episode of sigmoid volvulus. The mucosa was healthy, he is passing flatus and he is fit, with no significant comorbidity. He wants to go home. What is the best advice regarding definitive management?',
      options: [
        'No further treatment is needed unless the volvulus recurs',
        'Outpatient colonoscopy in three months, with surgery only if a tumour is found',
        'Sigmoid colectomy during this admission after optimisation and bowel preparation',
        'Long-term high-fibre diet and daily stimulant laxatives to prevent recurrence',
        'Percutaneous endoscopic colostomy before discharge',
      ],
      correctAnswer: 2,
      explanation: 'Decompression does not remove the redundant loop, and recurrence after decompression alone is high. ASCRS and WSES guidance recommends offering fit patients sigmoid colectomy during the index admission, which avoids emergency surgery for recurrent and possibly gangrenous volvulus. Waiting for recurrence or relying on diet and laxatives leaves this risk in place. Outpatient colonoscopy alone does not prevent recurrence. Percutaneous endoscopic colostomy is reserved for very frail patients unfit for resection.',
    },
    {
      id: 'q6',
      question: 'A 35-year-old woman presents with six hours of severe central abdominal pain and repeated vomiting. The plain film shows a large kidney-shaped gas-filled loop in the left upper quadrant with a haustral fold, multiple dilated small bowel loops with fluid levels, and little gas in the distal colon. What is the most likely diagnosis?',
      options: [
        'Caecal volvulus',
        'Sigmoid volvulus',
        'Acute colonic pseudo-obstruction',
        'Adhesive small bowel obstruction',
        'Toxic megacolon',
      ],
      correctAnswer: 0,
      explanation: 'Acute onset with early vomiting, a single dilated kidney-shaped loop displaced to the left upper quadrant, and small bowel dilatation because the terminal ileum is caught in the twist describe caecal volvulus of the loop type. Sigmoid volvulus is gradual, with late vomiting and an inverted U loop arising from the pelvis. Pseudo-obstruction shows diffuse colonic dilatation without a single displaced loop. Adhesive obstruction shows small bowel only, and toxic megacolon follows colitis, with a dilated transverse colon.',
    },
    {
      id: 'q7',
      question: 'CT confirms caecal volvulus in a 45-year-old woman. There is good enhancement of the caecal wall, no pneumatosis and no free fluid. She is stable after resuscitation. Which management is most appropriate?',
      options: [
        'Colonoscopic detorsion followed by observation',
        'Detorsion and caecostomy',
        'Detorsion alone at laparotomy',
        'Nasogastric decompression and repeat CT in 24 hours',
        'Right hemicolectomy with primary ileocolic anastomosis',
      ],
      correctAnswer: 4,
      explanation: 'Right hemicolectomy removes the mobile segment, essentially eliminates recurrence and, because the ileocolic anastomosis is safe, is the recommended treatment for caecal volvulus even in the emergency setting when the patient is stable. Colonoscopic detorsion rarely succeeds and risks perforating the distended caecum. Detorsion alone has a high recurrence rate, and caecostomy carries tube complications. Conservative treatment with repeat imaging delays definitive surgery and risks ischaemia and perforation of the caecum.',
    },
    {
      id: 'q8',
      question: 'A 40-year-old man presents at night with sudden severe abdominal pain, repeated vomiting and early hypotension after eating a large meal following a day of fasting. The plain film shows a dilated sigmoid loop together with dilated small bowel loops. A junior colleague plans flexible sigmoidoscopic decompression. What is the most appropriate response?',
      options: [
        'Proceed with decompression, as this is likely uncomplicated sigmoid volvulus',
        'Avoid endoscopy; resuscitate and perform emergency laparotomy for suspected ileosigmoid knotting',
        'Perform a barium enema to define the anatomy',
        'Insert a rectal tube blindly and observe for 12 hours',
        'Treat as adhesive small bowel obstruction with nasogastric drainage and observation',
      ],
      correctAnswer: 1,
      explanation: 'Sudden onset after a large meal on an empty gut, early vomiting, shock, and small bowel dilatation alongside a sigmoid loop strongly suggest ileosigmoid knotting, which becomes gangrenous quickly. Endoscopic decompression is ineffective and dangerous, so the patient needs resuscitation and laparotomy. Treating it as simple sigmoid volvulus or as adhesive obstruction delays surgery. Barium is contraindicated where perforation is possible, and blind rectal tube insertion neither untwists the knot nor allows mucosal assessment.',
    },
    {
      id: 'q9',
      question: 'At laparotomy for ileosigmoid knotting, the ileum is wrapped tightly around the base of the sigmoid colon and both segments are black and gangrenous. What is the correct operative step?',
      options: [
        'Untie the knot carefully, then assess viability after warm packs',
        'Decompress the small bowel by enterotomy and then untie the knot',
        'Untie the knot and perform sigmoidopexy to prevent recurrence',
        'Resect both gangrenous segments en bloc without untying the knot',
        'Exteriorise both loops intact and plan a second-look laparotomy',
      ],
      correctAnswer: 3,
      explanation: 'When either segment of an ileosigmoid knot is gangrenous, the knot should not be untied, because manipulation releases toxins and potassium into the circulation and risks perforating friable bowel. The gangrenous segments are resected en bloc across viable bowel. Enterotomy decompression helps untie a tight knot only when the loops are viable. Warm packs cannot restore black bowel, and sigmoidopexy has no place with gangrene. Exteriorising dead bowel without resection leaves the septic source in place.',
    },
    {
      id: 'q10',
      question: 'A 68-year-old man undergoes emergency laparotomy for gangrenous sigmoid volvulus. He needed noradrenaline in theatre, there is generalised faecal peritonitis from a perforation at the apex of the loop, and his albumin is 22 g/L. What is the most appropriate procedure after resection?',
      options: [
        'Primary colorectal anastomosis without diversion',
        'Primary anastomosis after on-table colonic lavage',
        'Hartmann procedure with end colostomy and closure of the rectal stump',
        'Primary anastomosis with a defunctioning loop ileostomy',
        'Mesosigmoidoplasty without resection',
      ],
      correctAnswer: 2,
      explanation: 'Vasopressor dependence, generalised faecal peritonitis and hypoalbuminaemia all raise the risk of anastomotic leak, which would be poorly tolerated. A Hartmann procedure avoids an anastomosis and is the safest choice. Primary anastomosis, with or without lavage, suits stable patients with limited contamination and healthy ends. A defunctioning ileostomy reduces the consequences of a leak but not its likelihood in this setting. Mesosigmoidoplasty is a non-resectional procedure for viable bowel and is inappropriate when the bowel is gangrenous.',
    },
    {
      id: 'q11',
      question: 'A 62-year-old man has CT for large bowel obstruction. Which finding is most specific for colonic volvulus rather than another cause of obstruction?',
      options: [
        'Dilated colon proximal to a shouldered, enhancing mass',
        'Diffuse dilatation of the whole colon to the rectum without a transition point',
        'Thickened colonic wall with pericolic fat stranding and diverticula',
        'Pneumatosis intestinalis in the caecum',
        'Swirling of mesenteric vessels and fat around a point of torsion',
      ],
      correctAnswer: 4,
      explanation: 'The whirl sign, mesenteric vessels and fat spiralling around the point of torsion, is the most specific CT sign of volvulus. A shouldered enhancing mass suggests an obstructing carcinoma. Diffuse dilatation without a transition point suggests acute colonic pseudo-obstruction. Wall thickening with diverticula and fat stranding suggests diverticulitis. Pneumatosis is a sign of ischaemia that can occur in many causes of obstruction or ischaemia and is not specific for volvulus, although it signals urgency when present.',
    },
    {
      id: 'q12',
      question: 'A 30-year-old woman at 32 weeks of gestation presents with four days of increasing distension, colicky pain and absolute constipation. She is stable with no peritonism. Her family has been told the symptoms are normal for pregnancy. What is the most appropriate initial approach?',
      options: [
        'Obtain abdominal imaging, involve obstetrics, and decompress endoscopically if sigmoid volvulus with viable bowel is confirmed',
        'Avoid all radiography until delivery and treat with laxatives and enemas',
        'Proceed directly to caesarean section followed by laparotomy',
        'Perform a barium enema under fluoroscopy to confirm the diagnosis',
        'Prescribe intravenous neostigmine to relieve the colonic distension',
      ],
      correctAnswer: 0,
      explanation: 'Sigmoid volvulus is the commonest volvulus in pregnancy, typically in the third trimester. Imaging is justified because the fetal dose of a plain film is low and delayed diagnosis threatens mother and fetus. With obstetric involvement, endoscopic decompression is appropriate for viable sigmoid volvulus. Withholding imaging and giving laxatives delays diagnosis. Caesarean section is reserved for obstetric indications or access problems. Barium is unsafe where perforation is possible, and neostigmine is contraindicated in mechanical obstruction.',
    },
    {
      id: 'q13',
      question: 'An 8-year-old boy with lifelong severe constipation presents with sigmoid volvulus, which is successfully decompressed endoscopically. The mucosa was viable. What investigation is most important before definitive surgery?',
      options: [
        'Upper gastrointestinal contrast study for malrotation',
        'Anorectal manometry alone',
        'Rectal biopsy for ganglion cells',
        'Thyroid function tests',
        'Serum calcium measurement',
      ],
      correctAnswer: 2,
      explanation: 'Sigmoid volvulus in a child with lifelong constipation raises strong suspicion of Hirschsprung disease. A rectal biopsy showing absent ganglion cells would change the operation from sigmoid colectomy to a pull-through procedure, since a simple resection leaving aganglionic rectum would fail. Malrotation studies matter for midgut volvulus, a different disease. Manometry may be supportive but is not diagnostic alone. Thyroid function and calcium are reasonable constipation screens but do not change the operative plan as biopsy does.',
    },
    {
      id: 'q14',
      question: 'Twelve hours after successful flexible endoscopic decompression of sigmoid volvulus with a rectal tube left in place, the nurse reports dark blood-stained fluid in the drainage bag. The patient has a pulse of 112 per minute and new left iliac fossa tenderness. What is the most appropriate action?',
      options: [
        'Remove the tube, which is irritating the mucosa, and observe',
        'Urgent reassessment with lactate and preparation for laparotomy for suspected ischaemia',
        'Flush the tube with saline and continue observation for 24 hours',
        'Repeat endoscopic decompression and replace the tube',
        'Start oral metronidazole and allow oral intake',
      ],
      correctAnswer: 1,
      explanation: 'Blood in the rectal tube effluent with tachycardia and new localised tenderness after decompression indicates ischaemia of the loop, which may have been missed or may have progressed. The patient needs urgent reassessment, resuscitation, antibiotics and laparotomy for resection. Removing or flushing the tube, or observing, delays treatment of possible gangrene. Repeat endoscopy risks perforating ischaemic bowel. Oral metronidazole and oral intake are inappropriate in a patient who may need emergency surgery.',
    },
    {
      id: 'q15',
      question: 'A 49-year-old man is to have an elective sigmoid colectomy four days after successful decompression of a first sigmoid volvulus. Which operative principle most reduces the risk of recurrence?',
      options: [
        'High ligation of the inferior mesenteric artery at the aorta',
        'Routine mobilisation of the splenic flexure',
        'Fixation of the descending colon to the lateral abdominal wall',
        'Resection of the whole redundant loop so no floppy residual segment remains',
        'Formation of a temporary loop ileostomy',
      ],
      correctAnswer: 3,
      explanation: 'Recurrence after colectomy for sigmoid volvulus is mainly due to leaving a redundant segment that can twist again, so the whole redundant loop should be resected to give a tension-free anastomosis without slack. High ligation is an oncological principle and is unnecessary for benign disease. The splenic flexure usually does not need mobilising because the colon is redundant. Colopexy adds little after adequate resection, and a defunctioning ileostomy protects an anastomosis but does nothing to prevent recurrence.',
    },
    {
      id: 'q16',
      question: 'An 84-year-old nursing home resident with advanced dementia and severe heart failure has had four episodes of sigmoid volvulus in a year, each decompressed endoscopically. The anaesthetist judges him unfit for laparotomy. Which option is most appropriate to reduce further episodes?',
      options: [
        'Elective open sigmoid colectomy',
        'Percutaneous endoscopic colostomy',
        'Right hemicolectomy',
        'Daily rectal washouts indefinitely without any other measure',
        'Subtotal colectomy with ileorectal anastomosis',
      ],
      correctAnswer: 1,
      explanation: 'For a patient with recurrent sigmoid volvulus who is unfit for resection, percutaneous endoscopic colostomy fixes the sigmoid to the abdominal wall and provides a vent, reducing recurrence at minimal operative risk, and is recognised as an option in this group. Open or subtotal colectomy carry prohibitive risk in this patient. Right hemicolectomy treats caecal, not sigmoid, volvulus. Rectal washouts alone do not address the redundant loop, although good bowel care should accompany any chosen option.',
    },
    {
      id: 'q17',
      question: 'A surgical resident in a district hospital without CT or a flexible endoscope sees a stable patient with a classic coffee bean sign and no peritonism. Which approach is most appropriate?',
      options: [
        'Immediate laparotomy, because decompression is unsafe without a flexible endoscope',
        'Blind rectal tube insertion without any endoscopic view, then discharge',
        'Referral without treatment to a tertiary centre 300 km away, regardless of transfer time',
        'Barium enema to confirm the diagnosis before any treatment',
        'Rigid sigmoidoscopy with passage of a lubricated flatus tube, close observation, and planned resection',
      ],
      correctAnswer: 4,
      explanation: 'Rigid sigmoidoscopy with passage of a flatus tube is cheap, widely available and effective in many sigmoid volvuli, and allows at least a limited view of the mucosa. It should be followed by observation for signs of ischaemia and definitive resection. Immediate laparotomy is unnecessary in an uncomplicated case. Blind tube insertion prevents mucosal inspection and increases perforation risk, and discharge without definitive surgery invites recurrence. Long transfers delay care, and barium is unsafe if the bowel perforates.',
    },
    {
      id: 'q18',
      question: 'Which pathophysiological principle best explains why the caecum is the usual site of perforation in caecal volvulus and in closed-loop large bowel obstruction generally?',
      options: [
        'Wall tension rises with radius at a given pressure, and the caecum has the largest diameter',
        'The caecum has the poorest arterial supply of any colonic segment',
        'The caecal mucosa lacks goblet cells and is therefore more fragile',
        'Bacterial counts are highest in the caecum, causing early wall necrosis',
        'The caecum has no longitudinal muscle layer',
      ],
      correctAnswer: 0,
      explanation: 'According to the law of Laplace, wall tension is proportional to the product of intraluminal pressure and radius, so for the same pressure the widest segment, the caecum, experiences the greatest tension and is the most likely to become ischaemic and perforate. The caecum does not have the poorest arterial supply. Its mucosa contains goblet cells, and it has taeniae coli like the rest of the colon. Bacterial load contributes to sepsis but does not explain the site of perforation.',
    },
    {
      id: 'q19',
      question: 'A 75-year-old man with sigmoid volvulus has generalised peritonitis and free gas on the erect chest film. His blood pressure is 85/50 mmHg despite two litres of crystalloid. What is the best immediate plan?',
      options: [
        'Endoscopic decompression to relieve distension before surgery',
        'Contrast-enhanced CT before any decision is made',
        'Continued resuscitation in the ward for 24 hours to optimise him before surgery',
        'Antibiotics, ongoing resuscitation and emergency laparotomy as soon as possible',
        'Intravenous neostigmine and rectal tube',
      ],
      correctAnswer: 3,
      explanation: 'Peritonitis, free gas and shock indicate perforated, gangrenous volvulus. The source of sepsis must be removed, so the patient needs antibiotics, continued resuscitation and emergency laparotomy without delay. Endoscopic decompression is contraindicated in peritonitis and perforation. CT adds delay and does not change the decision when free gas and peritonitis are already present. Prolonged ward optimisation is futile while dead bowel remains. Neostigmine is contraindicated in mechanical obstruction and perforation.',
    },
    {
      id: 'q20',
      question: 'A 55-year-old man presents with acute large bowel obstruction. He has lost 8 kg over three months and noticed dark blood in his stool. The plain film shows dilated colon to the splenic flexure. Which investigation best distinguishes his likely diagnosis from colonic volvulus?',
      options: [
        'Serum lactate',
        'Erect chest radiograph',
        'Contrast-enhanced CT of the abdomen and pelvis',
        'Abdominal ultrasound',
        'Serum carcinoembryonic antigen',
      ],
      correctAnswer: 2,
      explanation: 'Weight loss and blood in the stool suggest an obstructing colorectal carcinoma. Contrast-enhanced CT distinguishes a shouldered obstructing mass from the whirl and bird beak signs of volvulus, and also stages disease and detects complications. Lactate reflects ischaemia but not its cause. An erect chest film shows free gas but not the cause of obstruction. Ultrasound is limited by gas in large bowel obstruction. Carcinoembryonic antigen is a prognostic and follow-up marker, not a diagnostic test for obstruction.',
    },
    {
      id: 'q21',
      question: 'At emergency laparotomy for sigmoid volvulus in a stable 50-year-old man, the loop is viable after detorsion and the ends are healthy. There is no contamination, and he is well nourished. What is the most appropriate procedure?',
      options: [
        'Sigmoid colectomy with primary colorectal anastomosis',
        'Detorsion alone and abdominal closure',
        'Hartmann procedure as routine for all emergency colonic surgery',
        'Sigmoidopexy to the lateral abdominal wall',
        'Detorsion and placement of a rectal tube',
      ],
      correctAnswer: 0,
      explanation: 'A stable, well-nourished patient with viable bowel, healthy ends and no contamination is an ideal candidate for sigmoid colectomy with primary anastomosis, which treats the episode and prevents recurrence in one operation. Detorsion alone, with or without a rectal tube, and sigmoidopexy leave the redundant loop and have high recurrence rates. A routine Hartmann procedure would give the patient an unnecessary stoma and a second major operation for reversal, which many patients in our setting never undergo.',
    },
    {
      id: 'q22',
      question: 'A 70-year-old woman with Parkinson disease, on an anticholinergic drug, is admitted from a care home with massive colonic distension. CT shows diffuse dilatation of the colon to the rectum with a caecal diameter of 11 cm and no transition point or whirl sign. What is the most likely diagnosis?',
      options: [
        'Sigmoid volvulus',
        'Caecal bascule',
        'Acute colonic pseudo-obstruction',
        'Transverse colon volvulus',
        'Ileosigmoid knotting',
      ],
      correctAnswer: 2,
      explanation: 'Diffuse colonic dilatation to the rectum without a transition point or whirl sign indicates acute colonic pseudo-obstruction, which is common in elderly patients with neurological disease and anticholinergic drugs. Sigmoid, transverse and caecal volvulus and caecal bascule all produce a focal transition point or twist, usually with whirl or beak signs on CT. Ileosigmoid knotting causes combined small and large bowel obstruction with a twisted configuration. The distinction matters because neostigmine is used for pseudo-obstruction but contraindicated in volvulus.',
    },
    {
      id: 'q23',
      question: 'In the Alver classification of ileosigmoid knotting, which description corresponds to the commonest type, type I?',
      options: [
        'The sigmoid wraps around the base of a loop of ileum',
        'The ileocaecal segment wraps around the base of the sigmoid',
        'The transverse colon wraps around the sigmoid mesocolon',
        'The sigmoid and caecum twist together on a common mesentery',
        'The ileum wraps around the base of the sigmoid colon',
      ],
      correctAnswer: 4,
      explanation: 'In Alver type I, the commonest pattern, the ileum is the active segment that wraps around the base of the passive sigmoid colon. In type II the sigmoid wraps around the ileum, and in type III the ileocaecal segment wraps around the sigmoid. Each type is subdivided by the presence of gangrene. The transverse colon and caecum twisting together are not part of this classification. Knowing the pattern helps the surgeon understand the knot, but gangrene, not type, determines whether it is untied.',
    },
    {
      id: 'q24',
      question: 'A 46-year-old man with suspected sigmoid volvulus has an equivocal plain film, and CT is unavailable. Peritonism is absent. Which further investigation is most appropriate to confirm the diagnosis?',
      options: [
        'Barium enema',
        'Water-soluble contrast enema',
        'Barium meal and follow-through',
        'Diagnostic peritoneal lavage',
        'Repeat plain film in 48 hours',
      ],
      correctAnswer: 1,
      explanation: 'A water-soluble contrast enema confirms sigmoid volvulus by showing a bird beak tapering at the point of torsion and is safe if a perforation is later discovered. Barium is avoided because barium peritonitis after perforation is catastrophic. A barium follow-through examines the small bowel, is slow and adds barium above an obstruction. Diagnostic peritoneal lavage does not diagnose volvulus. Waiting 48 hours for a repeat film risks progression to ischaemia.',
    },
    {
      id: 'q25',
      question: 'Which factor is most consistently associated with higher mortality in patients treated for sigmoid volvulus?',
      options: [
        'Anticlockwise direction of the twist',
        'Previous episodes of spontaneous detorsion',
        'Male sex',
        'Gangrene of the bowel at presentation',
        'Successful endoscopic decompression followed by elective colectomy',
      ],
      correctAnswer: 3,
      explanation: 'Across series, gangrene of the bowel, together with shock, advanced age, comorbidity and delayed presentation, is the dominant predictor of death in sigmoid volvulus, increasing mortality several-fold. The direction of twist does not predict mortality, and anticlockwise rotation is simply the usual pattern. Previous self-limiting episodes are a diagnostic clue rather than a mortality predictor. Male sex reflects epidemiology in Africa. Decompression followed by elective colectomy is the low-mortality pathway that guidelines recommend.',
    },
  ],
};

export default article;
