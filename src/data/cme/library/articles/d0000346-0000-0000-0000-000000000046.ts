import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Ostomy Management: Construction, Care, and Complications',

  overview: `A 34-year-old trader from Onitsha was operated on at night for typhoid ileal perforation after six days of fever and four days of abdominal pain. The peritoneal cavity was full of faeculent fluid and the terminal ileum was friable, so the surgeon brought out an end ileostomy rather than risk a primary repair. On the third postoperative day the house officer finds that the bag has leaked twice, the skin around the stoma is raw and weeping, the patient has passed 2.4 litres from the stoma in 24 hours, and his serum creatinine has doubled. His wife asks whether he will "carry a bag of faeces for life" and whether he can still pray in the mosque. Every one of these problems, the leak, the skin, the dehydration, the kidney injury and the fear, was predictable, and most were preventable.

A **stoma** (Greek for "mouth") is a surgically created opening of a hollow viscus onto the body surface. An **ostomy** is the operation, or the condition of living with such an opening, and the two words are used interchangeably in practice. This lecture concerns the intestinal and urinary stomas that general, colorectal, paediatric and urological surgeons construct every week: **colostomy**, **ileostomy**, **jejunostomy** and **urostomy** (usually an ileal conduit). Feeding gastrostomy, tracheostomy and vesicostomy are also stomas, but they are covered elsewhere in the library.

Stomas are among the commonest operations performed in Nigerian teaching hospitals. They are made in emergencies more often than electively: for typhoid perforation presenting late, for gangrenous sigmoid volvulus, for obstructing colorectal cancer, for gunshot and stab injuries of the colon and rectum, for complex perineal sepsis and Fournier gangrene, and in children for anorectal malformations, Hirschsprung disease and neonatal intestinal emergencies. In our setting the patient often meets the stoma before meeting a stoma nurse, appliances are expensive and supplies irregular, and the surgeon who constructs the stoma frequently also has to teach the patient how to live with it.

A well-made stoma in the right place is almost invisible in the patient's life; a badly sited, flush, retracted or ischaemic stoma can dominate it. The quality of the stoma depends on decisions made before the operation (counselling and siting), during it (blood supply, tension, trephine, eversion) and after it (monitoring, appliance fitting, fluid balance and education). This lecture follows that sequence: it defines and classifies stomas, explains the physiology that determines their output, describes construction step by step, sets out postoperative and long-term care, and then works through the complications, from the dusky stoma on the first night to the parastomal hernia five years later, with practical algorithms that can be applied in a resource-limited hospital.`,

  learningObjectives: [
    `Define and classify intestinal and urinary stomas by site, construction, purpose and duration, and state the common indications for each in Nigerian practice.`,
    `Explain the physiology of ileostomy, jejunostomy and colostomy output, and use it to predict and prevent dehydration, sodium depletion, hypomagnesaemia and acute kidney injury.`,
    `Describe preoperative counselling and stoma site marking, including the criteria for an ideal site and the adjustments needed in obese patients, children and emergencies.`,
    `Outline the operative principles of constructing end and loop ileostomies and colostomies, an ileal conduit and a stoma in a child, including the correct spout height for each.`,
    `Plan immediate postoperative and long-term stoma care: assessment of the stoma, appliance selection and fitting, diet, medication, irrigation and patient education.`,
    `Recognise, grade and manage early and late stoma complications, including necrosis, retraction, mucocutaneous separation, high output, peristomal skin disorders, prolapse, stenosis and parastomal hernia.`,
    `Plan reversal of a temporary stoma, including its timing, pre-closure assessment, technique of closure and the complications of reversal.`,
    `Adapt stoma care to resource-limited settings and to special groups (neonates and children, the elderly, pregnant women), and address the psychological, sexual, religious and social consequences of living with a stoma.`,
  ],

  sections: [
    {
      title: 'Definitions and Terminology',
      content: `Precise language matters because operation notes, referral letters and examination answers must convey exactly what was done. The name of a stoma states three things: the organ brought out, the way it was constructed and, where relevant, its purpose.

- **Colostomy**: an opening of the colon onto the abdominal wall. Named by segment (caecostomy, transverse colostomy, sigmoid colostomy).
- **Ileostomy**: an opening of the ileum, usually the terminal ileum.
- **Jejunostomy**: an opening of the jejunum, made either as a feeding tube jejunostomy or, rarely and undesirably, as an end stoma after extensive small bowel loss.
- **Urostomy**: any stoma that diverts urine; in adults this is usually an **ileal conduit** (Bricker), in which ureters drain into an isolated segment of ileum brought to the skin.
- **End stoma**: the divided proximal end of the bowel is brought to the skin; the distal bowel is either removed, closed and left in the abdomen (as in Hartmann's procedure), or brought out separately as a mucous fistula.
- **Loop stoma**: a loop of intact bowel is brought to the surface and opened on its antimesenteric side, producing two openings: the afferent (proximal, functioning) and efferent (distal) limbs.
- **Double-barrelled stoma**: the two divided ends are brought out side by side through one trephine (the Paul–Mikulicz arrangement after sigmoid resection), allowing later closure without laparotomy.
- **End-loop stoma**: the stapled-off end of the bowel is brought out as a loop, used when the mesentery is short or the patient is obese.
- **Mucous fistula**: the distal end of divided bowel brought to the skin so that mucus can drain and the distal bowel can be inspected or irrigated.
- **Hartmann's procedure**: resection of the sigmoid or rectosigmoid with an end colostomy and closure of the rectal stump, described by Henri Hartmann in 1921 for rectal cancer and now used chiefly for perforated diverticulitis, volvulus and obstructing cancer.
- **Continent stoma**: a reservoir with a valve that the patient empties by catheter (the Kock continent ileostomy, or a Mitrofanoff appendicovesicostomy in urology).

The terms **defunctioning** (or diverting) and **decompressing** describe purpose. A defunctioning stoma diverts the faecal stream away from a distal problem (a low anastomosis, a fistula, a perineal wound); a decompressing stoma (for example a caecostomy or transverse colostomy for obstruction) relieves pressure but may not divert completely.`,
      subsections: [
        {
          title: 'Why the distinction between loop and end matters',
          content: `A loop stoma is quick to make, easy to close (often without a laparotomy) and the obvious choice for temporary diversion. However, it is larger, harder to fit with an appliance, more prone to prolapse, and a loop colostomy does not always defunction completely because stool can spill into the efferent limb. An end stoma is smaller, easier to manage and fully diverts, but reversal of an end colostomy after Hartmann's procedure is a major operation that many patients never undergo. When you write an operation note, name the stoma exactly (for example "end ileostomy, right iliac fossa, spouted 2.5 cm") and state whether it is intended to be temporary.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Indications',
      content: `Reliable population counts of people living with a stoma exist only for some high-income countries, where patient associations and appliance supply data suggest that stoma prevalence is in the order of a few people per thousand of the population. In those settings the commonest indications are colorectal cancer, inflammatory bowel disease, diverticular disease and bladder cancer, and a large share of stomas are planned and sited in advance.

There are no national registers of stomas in Nigeria or elsewhere in West Africa, and figures quoted for prevalence should be treated with caution. Hospital series from Nigerian teaching hospitals consistently report a different pattern of indications: a high proportion of emergency stomas, a younger patient population, and a large contribution from infection, volvulus, trauma and congenital anomalies. Many patients present late, with peritonitis or gangrenous bowel, in circumstances where a primary anastomosis is unsafe.`,
      subsections: [
        {
          title: 'Indications in Nigerian practice',
          content: `| Indication | Usual stoma | Comment |
|---|---|---|
| Typhoid ileal perforation with gross contamination or multiple perforations | End or loop ileostomy | Reserved for late presentation, unstable patients or friable bowel; simple repair or segmental resection is preferred when safe |
| Gangrenous sigmoid volvulus | End colostomy (Hartmann's) or Paul–Mikulicz double barrel | Primary anastomosis is used in selected stable patients |
| Obstructing left colon or rectal cancer | Loop transverse or sigmoid colostomy, or Hartmann's | Defunctioning before neoadjuvant therapy, or palliation |
| Low rectal cancer after abdominoperineal resection | Permanent end colostomy | Planned and sited |
| Low anterior resection | Defunctioning loop ileostomy | Protects a low anastomosis |
| Penetrating colorectal injury | Loop or end colostomy | Extraperitoneal rectal injury, destructive colon injury with shock |
| Fournier gangrene and complex perineal sepsis | Loop sigmoid colostomy | Faecal diversion helps perineal wound care in selected cases |
| Anorectal malformation in a neonate | Divided descending colostomy with mucous fistula | Staged repair (posterior sagittal anorectoplasty) |
| Hirschsprung disease when a primary pull-through is not possible | Levelling colostomy at ganglionic bowel | Ganglion cells confirmed on frozen section |
| Necrotising enterocolitis, complicated meconium ileus, intestinal atresia | Ileostomy or jejunostomy | High output; growth and sodium monitoring |
| Bladder cancer after cystectomy, irreparable bladder injury, some vesicovaginal fistulae | Ileal conduit | Urostomy |
| Anal cancer, radiation proctitis, complex rectovaginal fistula | Defunctioning colostomy | Often after obstetric injury |`,
        },
        {
          title: 'Temporary versus permanent intent',
          content: `Most emergency stomas are intended to be temporary, but intention and outcome differ. A substantial proportion of patients who have Hartmann's procedure never have their colostomy reversed because of age, comorbidity, recurrent cancer or the patient's own choice, and a "temporary" loop ileostomy after anterior resection is not closed in a meaningful minority of patients because of anastomotic problems or adjuvant chemotherapy. Patients must therefore be counselled honestly: a temporary stoma may become permanent.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy and Physiology',
      content: `Three pieces of anatomy determine whether a stoma will survive and function: the blood supply of the segment brought out, the length and mobility of its mesentery, and the anatomy of the anterior abdominal wall through which it passes. Three pieces of physiology determine its output: the length of functioning bowel above it, the absorptive capacity of the remaining gut, and the presence or absence of the colon.`,
      subsections: [
        {
          title: 'Blood supply and mesentery',
          content: `The terminal ileum is supplied by ileal branches of the superior mesenteric artery through arcades that become more complex distally; the last few centimetres depend on the ileocolic artery. The colon depends on the **marginal artery** (of Drummond), which links the ileocolic, right colic, middle colic, left colic and sigmoid arteries. Watershed areas exist at the splenic flexure (Griffiths' point) and at the rectosigmoid (Sudeck's point). A stoma fashioned from bowel whose marginal vessel has been divided too close, or whose mesentery has been skeletonised for more than a few centimetres, will become ischaemic.

Mesenteric length determines tension. The sigmoid and transverse colon have long mesenteries and reach the abdominal wall easily; the descending colon is retroperitoneal and must be mobilised along the white line of Toldt, sometimes with the splenic flexure, to reach the left iliac fossa without tension. In obese patients the thick abdominal wall and short, fatty mesentery are the main reasons for retraction.`,
        },
        {
          title: 'The anterior abdominal wall',
          content: `Stomas are conventionally brought through the **rectus abdominis** muscle, within its sheath. The rationale is that the muscle supports the stoma and may reduce parastomal herniation and prolapse, although randomised evidence that a transrectal route is superior to a lateral pararectal route is weak and inconsistent. The inferior epigastric vessels run on the posterior surface of the rectus in its lower half and can be injured when the trephine is made; they should be seen and preserved or ligated. The linea semilunaris, the umbilicus, the anterior superior iliac spine, the costal margin, the pubis and the natural skin creases are landmarks to avoid.`,
        },
        {
          title: 'Physiology of stoma output',
          content: `The small intestine receives about 8–9 litres of fluid a day (oral intake plus saliva, gastric, biliary, pancreatic and intestinal secretions) and absorbs most of it; the colon normally receives about 1–1.5 litres and absorbs all but 100–200 mL. The colon also salvages energy from unabsorbed carbohydrate and is the main site of sodium and water conservation.

- **Colostomy**: the output is close to normal stool. A sigmoid or descending colostomy produces formed stool once or twice a day; a transverse colostomy produces semi-formed, more frequent output.
- **Ileostomy**: in the first postoperative days output may exceed 1.5–2 litres; it then adapts over weeks to about 500–1,000 mL a day of porridge-like effluent. Ileostomy fluid contains about 80–100 mmol of sodium per litre, so a patient losing a litre a day loses as much sodium as is contained in a typical day's diet. Patients with an established ileostomy live in a state of mild chronic sodium and water depletion, with low urine volume and urine sodium, which predisposes them to uric acid and calcium oxalate stones.
- **Jejunostomy**: with less than about 100 cm of small bowel above the stoma, the output is often greater than the oral intake ("net secretor"). The jejunum is leaky to sodium; drinking water or any hypotonic fluid draws sodium into the lumen and increases output. This is why such patients must restrict hypotonic drinks and drink a glucose-saline solution with a sodium concentration of at least 90 mmol/L.
- **Terminal ileal loss**: resection of more than about 60–100 cm of terminal ileum causes vitamin B12 and bile salt malabsorption.
- **Ileal conduit**: urine flows continuously because the conduit is a passive pipe; the ileal mucosa absorbs chloride and ammonium and secretes bicarbonate, which can cause hyperchloraemic metabolic acidosis, especially if the conduit is long or the outflow is obstructed.`,
        },
      ],
    },
    {
      title: 'Classification of Stomas',
      content: `Stomas can be classified in several complementary ways. A good examination answer states the classification it is using and gives an example of each type.`,
      subsections: [
        {
          title: 'By organ, construction and duration',
          content: `| Basis | Types | Examples |
|---|---|---|
| Organ | Gastrostomy, jejunostomy, ileostomy, caecostomy, colostomy, urostomy | End ileostomy after colectomy |
| Construction | End, loop, end-loop, double-barrelled, divided with mucous fistula | Loop ileostomy after anterior resection |
| Duration | Temporary, permanent | Permanent end colostomy after abdominoperineal resection |
| Purpose | Diversion (defunctioning), decompression, drainage, feeding, evacuation | Decompressing caecostomy (rare today) |
| Continence | Incontinent (requires appliance), continent (catheterisable reservoir) | Kock pouch, Mitrofanoff channel |
| Urgency | Elective (planned, sited), emergency | Hartmann's procedure for volvulus |`,
        },
        {
          title: 'Comparison of the three common stomas',
          content: `| Feature | End colostomy | Loop ileostomy | Ileal conduit |
|---|---|---|---|
| Usual site | Left iliac fossa | Right iliac fossa | Right iliac fossa |
| Spout height | Flush to 1 cm | 2–3 cm (afferent limb) | 2–3 cm |
| Output | Formed stool, intermittent | Liquid to porridge, continuous | Urine, continuous |
| Appliance | Closed pouch | Drainable pouch | Urostomy pouch with tap and night drainage |
| Effluent enzymes | Few | Proteolytic; very irritant | Urine; alkaline urine causes crystals |
| Main metabolic risk | Low | Dehydration, sodium and magnesium loss, kidney injury | Hyperchloraemic acidosis, stones |
| Irrigation possible | Yes, for selected patients | No | No |
| Commonest long-term problem | Parastomal hernia | Skin irritation, high output | Stenosis, urinary infection, skin changes |`,
        },
      ],
    },
    {
      title: 'Preoperative Preparation and Stoma Siting',
      content: `The single most effective intervention to prevent stoma problems is preoperative counselling and marking by a trained stoma nurse or surgeon. Observational studies consistently show that patients whose stomas were marked before surgery have fewer leaks, fewer skin complications and better adjustment, and the American Society of Colon and Rectal Surgeons (ASCRS) and the Wound, Ostomy and Continence Nurses Society recommend marking for every patient who may need a stoma, including patients undergoing emergency surgery when time allows.`,
      subsections: [
        {
          title: 'Counselling the patient and family',
          content: `- Explain why a stoma is needed, whether it is intended to be temporary, and the realistic chance that it will become permanent.
- Show the patient an appliance and, if possible, let them wear one filled with a little water for a day.
- Address the questions patients in our setting ask most often: cost and availability of appliances, smell, prayer and ritual cleanliness, sexual activity, marriage, pregnancy, work, fasting and diet.
- Offer contact with a trained volunteer who lives with a stoma, where such peer support is available.
- Involve the spouse or a named family carer, with the patient's consent, because they will often help with appliance changes in the early weeks.
- Document the discussion and obtain consent that specifically includes the stoma, its possible permanence, and its common complications.`,
        },
        {
          title: 'Criteria for an ideal stoma site',
          content: `1. Within the rectus abdominis, on a flat area of skin at least about 7–8 cm across so that a baseplate can seal.
2. Away from the umbilicus, scars, skin creases and folds, the anterior superior iliac spine, the costal margin and the pubis.
3. Below or above the belt line or waistband (for example of a wrapper or trousers), according to how the patient dresses.
4. Visible to the patient, who must be able to see the stoma to care for it.
5. Checked with the patient lying, sitting, leaning forward and standing, because creases appear only when the patient sits.
6. In obese patients, usually in the upper abdomen, above the fat apron, where the abdominal wall is thinner and the patient can see the site.
7. In wheelchair users and patients with spinal deformity, assessed in the patient's usual sitting position.

The usual sites are the right iliac fossa for an ileostomy or ileal conduit and the left iliac fossa for a sigmoid colostomy. If the operation is uncertain, mark both sides. The site is marked with an indelible marker, protected with a transparent film dressing, and checked on the morning of surgery.`,
        },
        {
          title: 'The emergency patient',
          content: `In Nigerian practice many stomas are made in emergencies, often at night, when nobody has marked the patient. A two-minute assessment on the ward or in the anaesthetic room is still possible: ask the patient to sit up, look for creases, scars and the belt line, and mark the best site on each side. If this was not done, choose a site at the apex of the infra-umbilical fat fold on a line from the umbilicus to the anterior superior iliac spine, through the rectus, away from the midline wound so that the wound dressing and the baseplate do not overlap. Never bring a stoma out through the laparotomy wound or through a drain site; both lead to wound infection, leakage and hernia.`,
        },
      ],
    },
    {
      title: 'Operative Principles of Stoma Construction',
      content: `Whatever type of stoma is made, the same principles apply: **adequate blood supply, no tension, a correctly sized trephine through the rectus, and a spout of the right height with a sound mucocutaneous junction**. Most early complications (necrosis, retraction, separation) are failures of one of these principles.`,
      subsections: [
        {
          title: 'Making the trephine',
          content: `1. Grasp the marked skin with a Kocher forceps and excise a circular disc of skin about 2 cm across (slightly larger for a loop or a bulky colon); do not excise subcutaneous fat, which supports the stoma.
2. Divide the subcutaneous fat with diathermy down to the anterior rectus sheath, keeping the tunnel straight and vertical.
3. Make a cruciate incision in the anterior sheath about 2–3 cm across.
4. Split the rectus fibres longitudinally, retract them, and identify and protect the inferior epigastric vessels.
5. Incise the posterior sheath and peritoneum while the abdominal wall is held in its normal position, so that the layers stay aligned.
6. Size the opening so that it admits two fingers for an ileostomy or end colostomy, more for a loop or a thickened, obstructed colon. Too tight a trephine causes venous congestion and ischaemia; too loose a trephine invites prolapse and parastomal hernia.`,
        },
        {
          title: 'End ileostomy (Brooke)',
          content: `The terminal ileum is divided, and its mesentery trimmed for no more than about 5 cm so that the last arcade is preserved. The bowel is delivered through the trephine with a Babcock forceps without twisting, so that about 5–6 cm projects above the skin. Some surgeons close the lateral space between the mesentery and the abdominal wall, or bring the ileum through an extraperitoneal tunnel, to reduce the risk of internal herniation, although the benefit is uncertain.

The ileum is then **everted** (Brooke, 1952) to produce a spout of about 2–3 cm. Three or four absorbable sutures are placed through the full thickness of the bowel edge, a seromuscular bite about 4–5 cm down the bowel, and a subcuticular bite of the skin; tying them everts the mucosa. Interrupted sutures between the bowel edge and the dermis complete the mucocutaneous junction. Avoid sutures through the epidermis, which leave implantation islands of mucosa on the skin. A spout is essential because ileal effluent is liquid and enzyme-rich: it must drop into the pouch, not run under the baseplate.`,
        },
        {
          title: 'Loop ileostomy',
          content: `A loop of terminal ileum about 20–30 cm from the ileocaecal valve (or from an ileal pouch) is chosen so that it reaches the skin without tension. The loop is oriented so that the **afferent (proximal) limb is inferior**, or according to the surgeon's preferred convention, and marked with a suture before delivery so that the orientation is not lost. A small window is made in the mesentery and the loop is delivered through the trephine, with or without a rod or bridge beneath it. The bowel is opened transversely on the efferent side, about four fifths of the way around the circumference, and the afferent limb is everted to form a spout of 2–3 cm, while the efferent opening is sutured nearly flush. Rods have traditionally been left for 3–7 days; randomised trials have not shown that they prevent retraction in most patients, meta-analyses suggest more stoma oedema and necrosis when a rod is used, and many surgeons now omit them unless the loop is under tension. Practice still varies.`,
        },
        {
          title: 'End colostomy',
          content: `The descending or sigmoid colon is mobilised so that it reaches the skin of the left iliac fossa without tension; the sigmoid can usually be used after Hartmann's procedure, but after abdominoperineal resection with high ligation of the inferior mesenteric artery, the distal sigmoid depends on a long run of marginal artery from the middle colic, so the descending or proximal sigmoid colon is often used because its blood supply is more reliable. Check pulsatile bleeding from the cut edge or marginal vessel before you deliver the colon. The colon is brought through the trephine, either transperitoneally or through an extraperitoneal tunnel lateral to the peritoneum; the extraperitoneal route may reduce parastomal hernia and prolapse, but the evidence is from small studies. The colostomy is matured after the abdomen is closed and the wound dressed, with a slight eversion so that it sits 0.5–1 cm above the skin. A flush colostomy is acceptable for formed stool but difficult if the stool is loose.`,
        },
        {
          title: 'Loop colostomy and double-barrelled stomas',
          content: `A loop transverse colostomy is made through a trephine in the right upper quadrant through the rectus, using the right side of the transverse colon after the greater omentum has been separated from it; a loop sigmoid colostomy is made in the left iliac fossa. Both are larger and bulkier than end stomas and have the highest rates of prolapse of any stoma. A loop sigmoid colostomy is a quick, safe option for diversion in perineal sepsis, rectal injury and anal cancer, and it can often be made through a trephine alone or laparoscopically.

The Paul–Mikulicz procedure brings both ends of a resected sigmoid out side by side, with the walls sutured together; the spur can later be crushed and the stoma closed extraperitoneally. It remains useful in gangrenous sigmoid volvulus when the patient is too ill for an anastomosis.`,
        },
        {
          title: 'Ileal conduit (urostomy)',
          content: `Described by Bricker in 1950, the ileal conduit uses an isolated segment of ileum about 15–20 cm long, taken about 15–20 cm proximal to the ileocaecal valve. Intestinal continuity is restored by an ileo-ileal anastomosis. The ureters are spatulated and anastomosed to the proximal end of the conduit over stents (separately, or joined together first), and the distal end is brought to the right iliac fossa and everted as a spout of 2–3 cm, exactly like an ileostomy. The conduit should be as short as possible to limit absorption of urinary solutes, and it must be oriented isoperistaltically. Stents are removed after about 10–14 days.`,
        },
        {
          title: 'Laparoscopic and trephine stomas',
          content: `A diverting loop ileostomy or loop sigmoid colostomy can be made laparoscopically or through the trephine alone, avoiding a laparotomy. Laparoscopy allows the surgeon to identify and orient the correct loop, which is the main risk of a blind trephine stoma: bringing out the wrong loop, or twisting it so that the distal limb is functioning. If there is any doubt about orientation, inject air or saline, or confirm with a scope or contrast study before discharge.`,
        },
      ],
    },
    {
      title: 'Stomas in Children',
      content: `Paediatric stomas differ from adult stomas in their indications, their physiology and their complications. Neonatal bowel is thin and the abdominal wall is small, so siting must avoid the umbilical cord stump and the costal margin, and stomas are often made through a separate small transverse incision or the laparotomy itself in a premature baby.`,
      subsections: [
        {
          title: 'Common paediatric stomas',
          content: `- **Anorectal malformation**: a divided (separated) colostomy in the descending colon, with the distal end as a small mucous fistula, keeps faeces out of the urinary tract in boys with a rectourinary fistula and allows a distal colostogram to define the anatomy before posterior sagittal anorectoplasty. A loop colostomy should be avoided because stool spills into the distal limb and causes urinary infection and megarectum.
- **Hirschsprung disease**: when a primary pull-through is not possible (enterocolitis, late presentation with a grossly dilated colon, poor nutrition), a **levelling colostomy** is made in bowel shown on frozen section to contain ganglion cells.
- **Neonatal emergencies**: necrotising enterocolitis, complicated meconium ileus, perforation and some atresias may need an ileostomy or jejunostomy.
- **Older children**: typhoid perforation, trauma and intussusception with gangrene occasionally require ileostomy or colostomy.`,
        },
        {
          title: 'Specific problems in children',
          content: `Children with an ileostomy or jejunostomy lose sodium continuously, and total body sodium depletion impairs growth even when serum sodium is normal. A low urine sodium (commonly taken as below about 20–30 mmol/L) suggests depletion and the need for sodium supplementation. Proximal stomas may need refeeding of effluent into the distal limb (mucous fistula refeeding) to promote growth and distal bowel development. Stoma prolapse is common in infants, particularly with loop colostomies, and peristomal skin breaks down quickly. Parents must be trained to measure output, to recognise dehydration, and to fit appliances to a stoma that changes size as the child grows.`,
        },
      ],
    },
    {
      title: 'Immediate Postoperative Care',
      content: `The first postoperative week decides whether the patient will manage the stoma confidently or struggle with leaks, sore skin and dehydration. Care is shared by the surgical team, the ward nurses and, where available, the stoma care nurse.`,
      subsections: [
        {
          title: 'Assessing the new stoma',
          content: `Inspect the stoma at least daily, and more often in the first 24–48 hours, through a clear drainable pouch. Record:

| Feature | Normal | Abnormal and its meaning |
|---|---|---|
| Colour | Pink to beefy red, moist and shiny | Dusky, purple or black: ischaemia; pale: anaemia or poor perfusion |
| Size and shape | Oedematous at first; shrinks over 6–8 weeks | Progressive swelling: venous congestion or a tight trephine |
| Height | Ileostomy 2–3 cm; colostomy 0.5–1 cm | Flush or below skin: retraction |
| Mucocutaneous junction | Intact | Gap or slough: separation |
| Peristomal skin | Intact, normal colour | Red, moist, eroded: effluent contact |
| Output | Ileostomy within 24–48 h; colostomy flatus then stool in 2–5 days | Absent output with distension: ileus or obstruction; very high output: high-output stoma |
| Rod or bridge | Secure | Displaced or cutting into the mucosa |`,
        },
        {
          title: 'Fluid balance and output monitoring',
          content: `Every patient with an ileostomy or jejunostomy needs an accurate fluid balance chart, with the stoma output measured separately, daily weight where possible, and daily urea, electrolytes and creatinine in the first postoperative days, with magnesium checked if the output is high. Acute kidney injury from dehydration is one of the commonest reasons for readmission after formation of a loop ileostomy. The aim is a urine output of at least about 0.5 mL/kg per hour and, once the patient is eating, a urine sodium above about 20 mmol/L. Start teaching the patient to measure output as soon as they are mobile.`,
        },
        {
          title: 'Fitting the first appliance',
          content: `In theatre, apply a clear drainable pouch so that the stoma can be seen. Measure the stoma with a template and cut the baseplate aperture about 2–3 mm larger than the stoma; an aperture that is too small cuts into the mucosa, and one that is too large exposes skin to effluent. Remeasure at each change in the first 6–8 weeks, because oedema settles and the stoma shrinks. Empty the pouch when it is a third to half full so that its weight does not pull the baseplate off.`,
        },
        {
          title: 'Teaching and discharge',
          content: `Teaching follows a sequence: the patient watches a change, then helps, then performs a change supervised, then performs one independently. Discharge criteria should include the ability to empty and change the appliance (or a trained carer who will do so), an understanding of how much to drink and of the signs of dehydration, a stable or falling stoma output, a supply of appliances to last until the first clinic visit, and a named contact for problems. In practice, patients in our hospitals are often discharged before teaching is complete because of cost; a short written or pictorial guide in English and the local language, and a telephone contact, partly offset this.`,
        },
      ],
    },
    {
      title: 'Appliances and Long-Term Care',
      content: `A stoma appliance has two parts: a **baseplate** (flange or skin barrier) that adheres to the skin, and a **pouch** that collects effluent. Modern baseplates are made of hydrocolloid materials that absorb moisture and protect the skin.`,
      subsections: [
        {
          title: 'Types of appliance',
          content: `| Appliance | Description | Best suited to |
|---|---|---|
| One-piece closed | Pouch and baseplate in one; discarded when full | Sigmoid colostomy with formed stool; changed 1–3 times a day |
| One-piece drainable | Open end closed by a clip or integral fastener | Ileostomy, transverse colostomy, early postoperative period |
| Two-piece | Baseplate stays on for 2–4 days; pouch is changed or emptied | Patients with sensitive skin or who change pouches often |
| Urostomy pouch | Drainable with a tap and anti-reflux valve; attaches to a night drainage bag | Ileal conduit |
| Convex baseplate | Curved baseplate that pushes the skin down around the stoma | Flush or retracted stoma, creases, soft abdomen |
| Pre-cut versus cut-to-fit | Pre-cut sizes are easier for patients with poor sight or dexterity | Elderly patients once the stoma size has settled |`,
        },
        {
          title: 'Accessories',
          content: `- **Stoma paste and seals (washers, rings)**: fill creases and uneven skin to improve the seal.
- **Barrier films and creams**: protect the skin from effluent; creams must be thin so the baseplate still sticks.
- **Stoma powder**: absorbs moisture from weepy, eroded skin; dust on, brush off excess, then seal with barrier film.
- **Adhesive removers**: reduce skin stripping when baseplates are removed.
- **Support belts and hernia garments**: improve security and support a parastomal hernia.
- **Deodorants and filters**: charcoal filters in pouches vent flatus without odour.`,
        },
        {
          title: 'Diet, drugs and daily life',
          content: `Patients with a colostomy can usually eat a normal diet. Patients with an ileostomy should chew well and introduce high-residue foods cautiously, because large quantities of fibrous foods (for example, groundnuts, coconut, maize husks, orange pith, raw vegetables and mushrooms) can cause a **food bolus obstruction** at the stoma. They need adequate salt and fluid, and more during hot weather, fever, exercise and the Ramadan fast; patients with a high-output stoma should discuss fasting with their doctor beforehand.

Drugs are absorbed less reliably through a short gut. Enteric-coated and modified-release preparations may pass through an ileostomy unabsorbed; liquid, soluble or immediate-release forms are preferred, and patients should report tablets seen in the pouch. Laxatives are irrelevant to ileostomates and diuretics increase dehydration. The combined oral contraceptive pill may be less reliable in patients with high-output stomas.

Bathing, swimming, work, travel and sexual activity are possible. Clothing rarely needs to change if the stoma was well sited. Heavy lifting should be avoided for the first 6–12 weeks, and patients who do manual work should be fitted with a support garment.`,
        },
        {
          title: 'Colostomy irrigation',
          content: `Selected patients with a permanent end sigmoid or descending colostomy can irrigate: about 500–1,000 mL of lukewarm water is instilled through a cone every 24–48 hours, after which the colon empties over 30–60 minutes and the patient may then wear only a small stoma cap between irrigations. Irrigation is useful where appliances are expensive or scarce, and for patients for whom continence of stool matters greatly for religious or social reasons. It is not suitable for ileostomies, for transverse colostomies, for patients with parastomal hernia or prolapse, during chemotherapy or pelvic radiotherapy, for patients with active colonic disease, or for those who lack the manual skill and privacy needed. Teaching should be done by an experienced nurse, and a cone (not a catheter) is used to reduce the risk of perforation.`,
        },
      ],
    },
    {
      title: 'Early Complications',
      content: `Complications of stomas are common, with reported overall rates ranging widely between series because of differing definitions and follow-up, but often affecting a third or more of patients. Early complications arise within the first 30 days and are mostly technical; late complications develop over months and years. Emergency stomas, obesity, poor siting, inflammatory bowel disease, malnutrition and the absence of a stoma nurse all increase the risk.

| Early complication | Main cause | Key action |
|---|---|---|
| Ischaemia and necrosis | Tension, over-skeletonised mesentery, tight trephine, hypotension | Assess depth; revise if below fascia |
| Retraction | Tension, obesity, early rod removal | Convex appliance; revise if leaking or below fascia |
| Mucocutaneous separation | Tension, ischaemia, malnutrition, steroids, diabetes | Fill gap with alginate or hydrofibre; seal over it |
| High output | Short bowel, early ileostomy physiology, sepsis | Fluid and sodium management, antimotility drugs |
| Peristomal skin irritation | Leakage of effluent | Refit appliance, treat skin |
| Bleeding | Mesenteric or mucosal vessel | Pressure, silver nitrate, suture |
| Obstruction and ileus | Oedema, adhesions, twist, tight fascia, food bolus | Exclude mechanical cause; decompress gently |
| Parastomal abscess or wound infection | Contamination, haematoma | Drain away from the baseplate area where possible |`,
      subsections: [
        {
          title: 'Ischaemia and necrosis',
          content: `A dusky stoma on the first postoperative night is common and usually reflects venous congestion or superficial ischaemia; the question is **how deep** the ischaemia extends. Pass a lubricated clear glass test tube (or a clear blood-collection tube) into the stoma and shine a torch into it, or use a proctoscope or flexible endoscope, to see the colour of the mucosa below the skin.

1. If the mucosa is pink at or above the level of the fascia, the necrosis is superficial. Observe; the dead mucosa sloughs and the stoma heals, often with later stenosis or retraction.
2. If the mucosa is dark below the fascia, or the patient shows signs of peritonitis, the stoma must be revised urgently at laparotomy, because the necrotic segment may perforate into the peritoneal cavity.
3. Correct hypotension, hypovolaemia and anaemia, and release any tight sutures or a constricting rod.

Prevention lies in checking the cut edge for bleeding before delivery, mobilising adequately, avoiding over-trimming of the mesentery and making a trephine of adequate size, especially in obese patients and in obstructed, oedematous colon.`,
        },
        {
          title: 'Retraction and mucocutaneous separation',
          content: `**Retraction** is the stoma lying flush with or below the skin. Early retraction is due to tension or ischaemia; late retraction to weight gain. It causes leakage under the baseplate and rapid skin damage, especially with an ileostomy. Management starts with a convex baseplate, seals and a belt. Revision is needed if the retraction is below the fascia (risk of peritoneal contamination) or if leakage cannot be controlled; a local revision through the trephine is sometimes possible, but laparotomy may be needed to mobilise more bowel.

**Mucocutaneous separation** is a partial or complete gap between the bowel edge and the skin. Small separations heal by secondary intention: fill the cavity with an alginate or hydrofibre dressing, cover it with stoma powder or a seal, and apply the appliance over it, changing it every one to two days. Complete or deep separation with retraction below the fascia needs surgical revision. Healing of a separation by scarring often produces later stenosis.`,
        },
        {
          title: 'High-output stoma',
          content: `A high-output stoma is usually defined as an output above about 1.5–2 litres in 24 hours, persisting for more than a day or two, or any output that causes dehydration. It is most common in the first weeks after ileostomy and in patients with a jejunostomy. First exclude a treatable cause: intra-abdominal sepsis, partial obstruction, Clostridioides difficile or other enteric infection, recurrent Crohn disease, abrupt withdrawal of steroids or opioids, and drugs such as prokinetics.

**Management algorithm**

1. Resuscitate with intravenous 0.9% sodium chloride and correct potassium and magnesium; record intake, output, urine volume and weight.
2. Restrict oral hypotonic fluids (water, tea, coffee, soft drinks, fruit juice and low-sodium oral rehydration salts) to about 500–1,000 mL a day.
3. Give a glucose-saline solution with sodium of at least 90 mmol/L, about 1 litre a day in sips. The St Mark's solution is made by dissolving 20 g of glucose, 3.5 g of sodium chloride and 2.5 g of sodium bicarbonate (or 2.9 g of sodium citrate) in 1 litre of water. Standard low-osmolarity WHO oral rehydration salts contain 75 mmol/L of sodium, which is less effective for a jejunostomy.
4. Separate drinks from meals, add salt to food and favour thicker, starchy foods (pap, rice, yam, bread).
5. Give **loperamide** 30–60 minutes before meals; start with 2–4 mg four times daily. Doses well above the usual licensed maximum of 16 mg a day are used under specialist supervision in high-output stomas because absorption is poor; open the capsules or use the liquid if capsules appear in the pouch.
6. Add **codeine phosphate** 30–60 mg up to four times daily if loperamide alone is insufficient, mindful of sedation and dependence.
7. For outputs above about 2 litres a day with a jejunostomy, reduce gastric secretion with a proton pump inhibitor such as omeprazole 40 mg orally once or twice daily (or intravenously if oral absorption is doubtful).
8. Octreotide has a limited role and is reserved for refractory cases on specialist advice.
9. If output remains high despite these measures, the patient may need parenteral fluids or nutrition, and early reversal of a temporary stoma should be considered.

Guidelines on exact thresholds and doses differ; the British Society of Gastroenterology guidance on short bowel is a useful reference.`,
        },
        {
          title: 'Bleeding, obstruction and early skin damage',
          content: `Minor bleeding from the mucocutaneous junction or mucosa is common and settles with pressure, a little adrenaline-soaked gauze or silver nitrate; a bleeding mesenteric vessel needs a suture. **Obstruction** at an ileostomy in the first days may be due to oedema at a tight fascial opening, a twist, adhesions, an internal hernia lateral to the stoma or a food bolus later on. Gentle digital examination of the stoma, a soft catheter passed into it, and abdominal imaging help distinguish these. Early skin damage almost always reflects leakage and is managed as described in the section on peristomal skin.`,
        },
      ],
    },
    {
      title: 'Late Complications',
      content: `Late complications develop months or years after formation and include parastomal hernia, prolapse, stenosis, late retraction, chronic skin disorders, parastomal varices, recurrence of the underlying disease at the stoma, and metabolic problems. The surgeon who reviews stoma patients in clinic should examine each patient lying and standing, coughing, with the appliance removed.

| Late complication | Most associated with | First-line management | Indication for surgery |
|---|---|---|---|
| Parastomal hernia | End colostomy, obesity, lateral or oversized trephine | Support belt, appliance adjustment | Obstruction, strangulation, pain, leakage |
| Prolapse | Loop transverse colostomy, infants | Reduction (sugar for oedema), support | Incarceration, ischaemia, recurrent prolapse |
| Stenosis | Ischaemia, separation, Crohn disease | Dilatation, stool softeners | Obstructive symptoms |
| Late retraction | Weight gain | Convex appliance | Uncontrollable leakage |
| Parastomal varices | Portal hypertension | Local pressure, treat portal hypertension | Avoid local revision |
| Pyoderma gangrenosum | Inflammatory bowel disease | Topical or systemic immunosuppression | Rarely, resiting |`,
      subsections: [
        {
          title: 'Parastomal hernia',
          content: `A parastomal hernia is an incisional hernia related to a stoma: abdominal contents protrude through the trephine alongside the stoma. It is the commonest late complication of a colostomy. Reported incidence varies very widely with the definition, the length of follow-up and whether it is detected clinically or by CT; figures of up to about half of end colostomies at several years are reported in CT-based series. It is less common after ileostomy and loop stomas. Risk factors include obesity, older age, a trephine that is too large, a stoma brought out lateral to the rectus, chronic cough, constipation, steroid use, malnutrition and wound infection.

Most hernias cause bulging, difficulty with the appliance and an aching discomfort. Obstruction and strangulation are uncommon but serious. Clinical examination while the patient coughs or strains, with a finger in the stoma, usually suffices; CT confirms the diagnosis and the size of the defect.

The European Hernia Society (EHS) classification is based on the size of the defect and the presence of an associated incisional hernia:

| EHS type | Defect size | Concomitant incisional hernia |
|---|---|---|
| Type I | 5 cm or less | No |
| Type II | 5 cm or less | Yes |
| Type III | More than 5 cm | No |
| Type IV | More than 5 cm | Yes |

Each type is further labelled **P** (primary) or **R** (recurrent after a previous repair), so a first-time 4 cm hernia with no midline hernia is "EHS type I P".

**Management.** Asymptomatic or mildly symptomatic hernias are managed with a support belt or garment, appliance adjustment and weight reduction. Surgery is indicated for obstruction, strangulation, persistent pain or leakage that cannot be controlled. Options include:

- **Primary suture repair of the defect**: simple, but recurrence is high and it is generally not recommended.
- **Relocation of the stoma** to a fresh site: recurrence at the new site and an incisional hernia at the old one are common.
- **Mesh repair**, which is preferred. Mesh may be placed in the onlay, sublay (retromuscular) or intraperitoneal position. Intraperitoneal techniques include the **keyhole** repair (mesh with a slit around the bowel), the **Sugarbaker** repair (mesh covering the defect with the bowel lateralised beneath it) and the **sandwich** combination. Laparoscopic Sugarbaker repair has generally shown lower recurrence than laparoscopic keyhole repair.

**Prevention.** Trials of a prophylactic mesh placed when an end colostomy is formed have given conflicting results: earlier smaller trials and the Dutch PREVENT trial reported fewer hernias, whereas the larger Swedish STOMAMESH trial found no reduction. The 2018 EHS guideline made a recommendation in favour of prophylactic mesh for permanent end colostomies, but the later evidence has made this contested, and guidelines differ. Whatever the mesh decision, a trephine of appropriate size through the rectus is basic practice.`,
        },
        {
          title: 'Stoma prolapse',
          content: `Prolapse is the telescoping of bowel outward through the stoma; the efferent limb of a loop transverse colostomy is the classic site. A prolapse may be several centimetres to many centimetres long. It is distressing, makes appliance fitting difficult and can become oedematous, incarcerated, ulcerated or ischaemic.

1. **Uncomplicated prolapse**: reduce manually with the patient lying flat, using gentle steady pressure; if oedema prevents reduction, cover the prolapse with granulated sugar for 15–30 minutes to draw out fluid osmotically, then reduce. Fit a larger appliance and a support belt or prolapse shield.
2. **Incarcerated or ischaemic prolapse**: emergency surgery, usually resection of the prolapsed segment and refashioning of the stoma.
3. **Recurrent prolapse**: if the stoma is temporary, the best treatment is to close it; if permanent, convert a loop to an end stoma, or perform local excision of the redundant bowel and refashion it through the same trephine (a local procedure through the stoma itself).`,
        },
        {
          title: 'Stenosis and late retraction',
          content: `Stenosis is narrowing of the stoma at skin or fascial level, typically after ischaemia, mucocutaneous separation or recurrent Crohn disease. It causes noisy, explosive output, colicky pain and intermittent obstruction. A narrowing that admits the little finger may be managed with stool softeners and gentle regular dilatation; repeated forceful dilatation causes fissuring and more scarring. Symptomatic stenosis needs revision: a local excision of the scarred ring and refashioning of a new mucocutaneous junction is often enough, but a laparotomy may be needed if the bowel cannot be advanced. In an ileal conduit, stenosis causes high residual urine, infection and upper tract dilatation, and requires revision. Late retraction from weight gain is managed with convex appliances, weight reduction and, if necessary, revision.`,
        },
        {
          title: 'Parastomal varices and disease recurrence',
          content: `In a patient with portal hypertension (for example from liver cirrhosis, schistosomiasis or primary sclerosing cholangitis associated with ulcerative colitis), portosystemic collaterals develop at the mucocutaneous junction, producing a bluish, purple halo of dilated veins around the stoma (caput medusae). They bleed, sometimes torrentially. Initial treatment is local pressure, correction of coagulopathy and blood transfusion; sclerotherapy, suture ligation or embolisation can control acute bleeding, and definitive treatment is to reduce portal pressure (non-selective beta-blockers, a transjugular intrahepatic portosystemic shunt or, in selected schistosomal patients, a surgical shunt) or liver transplantation. Local surgical revision usually fails because new varices form at the new junction.

Recurrence of the underlying disease must always be considered: Crohn disease can produce ulceration, fistula and stenosis at an ileostomy, and colorectal cancer can recur at a colostomy. Any new mass, ulcer, bleeding or persistent stenosis at a stoma needs biopsy.`,
        },
        {
          title: 'Investigating a stoma problem',
          content: `Most stoma problems are diagnosed by looking at the stoma, the skin and the back of the baseplate. Investigations answer specific questions:

| Investigation | Question it answers | Interpretation |
|---|---|---|
| Serum urea, creatinine, sodium, potassium, magnesium | Is the patient dehydrated or depleted? | Rising urea and creatinine with low magnesium suggest high output; low magnesium keeps potassium low |
| Spot urine sodium | Is total body sodium depleted? | Below about 20 mmol/L suggests depletion even if serum sodium is normal |
| Blood gas with chloride | Is there conduit acidosis? | Normal anion gap acidosis with high chloride after an ileal conduit |
| Contrast study through the stoma (loopogram) | Which limb is functioning? Is there a leak, stricture or obstruction? | Use water-soluble contrast; confirms orientation and distal integrity before closure |
| Looposcopy or endoscopy with biopsy | Is there recurrent Crohn disease or cancer? | Biopsy any ulcer, mass or persistent stenosis |
| CT of the abdomen | Is there a parastomal hernia, collection or obstruction? | Defines defect size for EHS typing and plans repair |
| Conduitogram and residual urine via catheter | Is an ileal conduit obstructed? | A large residual volume or upper tract dilatation suggests stenosis or ureteroileal stricture |
| Stool for Clostridioides difficile | Is infection driving high output? | Test before starting antimotility drugs in a sudden rise |`,
        },
      ],
    },
    {
      title: 'Peristomal Skin Disorders',
      content: `Peristomal skin problems are the commonest problem patients report, and many are under-reported because patients assume them to be normal. Most are caused by contact of the skin with effluent because of a poorly fitting appliance; the commonest root causes are an aperture cut too large, a poorly sited or flush stoma, creases and weight change. The Ostomy Skin Tool, which scores **D**iscolouration, **E**rosion and **T**issue overgrowth (the DET score), is a validated way of describing severity and following progress.`,
      subsections: [
        {
          title: 'Differential diagnosis of peristomal skin problems',
          content: `| Condition | Appearance | Cause | Treatment |
|---|---|---|---|
| Irritant contact dermatitis | Red, moist, eroded skin matching the area of leakage | Effluent under the baseplate | Find and stop the leak; resize aperture, seals, convexity; stoma powder and barrier film |
| Allergic contact dermatitis | Itchy, red rash matching the exact shape of a product | Allergy to adhesive or accessory | Change product; topical steroid lotion (not cream) briefly; patch testing |
| Mechanical trauma (skin stripping) | Superficial abrasions, irregular | Frequent or rough removal | Adhesive remover; longer wear time; two-piece system |
| Candida infection | Red rash with satellite pustules | Moisture, antibiotics, diabetes | Antifungal powder such as nystatin; keep skin dry |
| Folliculitis | Pustules at hair follicles | Shaving or pulling hairs | Clip hair rather than shave; gentle removal |
| Pyoderma gangrenosum | Painful ulcers with undermined, violaceous edges | Inflammatory bowel disease, other systemic disease | Exclude infection; topical or intralesional steroid, topical tacrolimus, systemic therapy; do not debride |
| Pseudoverrucous (hyperplastic) lesions | Warty grey thickening | Chronic urine or effluent contact, usually urostomy | Correct aperture size and stop the leak; dilute vinegar soaks are sometimes used; biopsy if lesions persist |
| Mucosal granulomas | Small red friable nodules at the junction | Suture material, friction | Silver nitrate; remove retained sutures |
| Mucosal implantation | Mucosa growing on the skin | Sutures through the epidermis | Excision or cautery if troublesome |`,
        },
        {
          title: 'A practical approach to sore skin',
          content: `1. Look at the back of the baseplate removed from the patient: the track of effluent shows where the leak is.
2. Measure the stoma again and recut the aperture 2–3 mm larger than the stoma.
3. Look at the patient sitting: creases or a dip beside the stoma call for paste, seals or a convex baseplate.
4. Treat eroded skin with stoma powder sealed with a barrier film, then apply the appliance; avoid greasy creams and ointments, which prevent adhesion.
5. Increase wear time and change the appliance gently; frequent changes worsen damage.
6. Treat infection or allergy specifically, and refer early any painful ulcer that does not respond, especially in inflammatory bowel disease.`,
        },
      ],
    },
    {
      title: 'Metabolic, Urinary and Psychosocial Consequences',
      content: `Beyond the stoma itself, the diversion alters fluid balance, urinary chemistry and body image.

- **Dehydration and acute kidney injury**: the leading cause of readmission after ileostomy, especially in the elderly and in patients receiving chemotherapy that causes diarrhoea.
- **Hypomagnesaemia**: common in high-output stomas; it causes weakness, cramps and arrhythmias, and makes hypokalaemia resistant to correction. Oral magnesium salts are laxative, so magnesium oxide at night or intravenous magnesium may be needed, together with correction of sodium depletion (secondary hyperaldosteronism increases renal magnesium loss).
- **Renal stones**: uric acid and calcium oxalate stones are more common with an ileostomy because of concentrated, acidic urine.
- **Gallstones**: more common after terminal ileal resection because of bile salt loss.
- **Vitamin B12 deficiency**: after terminal ileal resection or a long conduit; check annually.
- **Ileal conduit**: hyperchloraemic metabolic acidosis, urinary infection (bacteriuria is almost universal and should not be treated unless the patient is symptomatic), stones, ureteroileal stricture and upper tract deterioration. Specimens for culture should be taken from a catheter passed into the conduit, not from the pouch.`,
      subsections: [
        {
          title: 'Psychological, sexual and religious aspects',
          content: `Depression, anxiety, social isolation and altered body image are common after stoma formation and are worse after emergency surgery, in younger patients and when the stoma leaks. Sexual dysfunction after rectal excision results partly from damage to the pelvic autonomic nerves and partly from body image; it should be asked about explicitly. Many Nigerian patients worry about marriage and fertility, about odour in shared living spaces, and about ritual purity: Muslim patients may ask whether they can perform ablution and pray, and Christian patients whether they can attend church and receive communion. Practical guidance (changing or emptying the appliance before prayer, a well-sealed appliance with a filter, clean clothing, and, where appropriate, consultation with a religious leader) helps patients return to worship and community life. A stoma does not by itself prevent pregnancy, vaginal delivery or breastfeeding.`,
        },
        {
          title: 'Pregnancy and the elderly',
          content: `During pregnancy the stoma may enlarge, change shape or prolapse as the abdomen grows, and the aperture must be remeasured regularly; nausea and vomiting can precipitate dehydration in women with an ileostomy, and obstruction from adhesions can mimic labour or obstetric emergencies. Most women with a stoma can deliver vaginally, and caesarean section is undertaken for obstetric reasons, with the obstetrician aware of the stoma and its mesentery.

Elderly patients have poorer vision and dexterity, more skin fragility, more comorbidity and a higher risk of dehydration and kidney injury. One-piece pre-cut appliances, involvement of a carer, simple written instructions and a low threshold for checking renal function are important. Age alone is not a contraindication to reversal, but fitness for a second operation and continence must be assessed carefully.`,
        },
      ],
    },
    {
      title: 'Reversal of Temporary Stomas',
      content: `Reversal restores intestinal continuity, but it is not a minor operation: it carries risks of anastomotic leak, small bowel obstruction, surgical site infection and incisional hernia, and a mortality that is low but not zero, particularly after Hartmann's reversal.`,
      subsections: [
        {
          title: 'Timing and pre-closure assessment',
          content: `- **Loop ileostomy** after anterior resection is conventionally closed after about 8–12 weeks, or after adjuvant chemotherapy. The Danish and Swedish EASY trial showed that early closure at 8–13 days, in selected patients without anastomotic leak, was safe and reduced complications over the following year.
- **Loop colostomy** for trauma or sepsis is closed once the distal injury or wound has healed, usually after 6–12 weeks.
- **Hartmann's reversal** is usually deferred for at least 3–6 months, until the inflammatory adhesions have softened and the patient has recovered nutritionally.

Before closure, confirm that the distal bowel is healed and patent with a water-soluble contrast enema through the efferent limb or rectum and, for cancer, with endoscopy; check anal sphincter function (digital examination, and a history of continence before surgery), nutritional status and fitness for surgery. In children with anorectal malformation, the colostomy is closed after the anoplasty has healed and a dilatation programme has achieved the target size.`,
        },
        {
          title: 'Technique of loop stoma closure',
          content: `1. Make a circumferential incision at the mucocutaneous junction and free the bowel from the subcutaneous fat and fascia down into the peritoneal cavity.
2. Excise the scarred edge, then close the bowel transversely with sutures or a stapler, or perform a resection with a stapled or hand-sewn anastomosis if the loop is damaged.
3. Return the bowel to the abdomen and close the fascia with a slowly absorbable or non-absorbable suture.
4. Close the skin with a **purse-string** suture, which leaves a small central opening to drain; randomised trials and meta-analyses show fewer surgical site infections than with linear primary closure.
5. Consider reinforcing the fascial closure with mesh in patients at high risk of incisional hernia. The ROCSS trial found that prophylactic biological mesh reduced clinically detected hernias at the closure site, although cost and availability of biological mesh limit its use in our setting.`,
        },
        {
          title: 'After reversal',
          content: `Patients should expect frequent, loose stools for some weeks. After low anterior resection, many develop **low anterior resection syndrome** (frequency, urgency, clustering and incontinence), which is managed with diet, bulking agents, loperamide, pelvic floor training and, in severe cases, transanal irrigation or sacral nerve stimulation; a few choose a permanent stoma. Postoperative ileus and small bowel obstruction are the commonest early complications of loop ileostomy closure; anastomotic leak is uncommon but must be suspected in a patient with fever, tachycardia and abdominal pain.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Many of the complications described above are amplified in hospitals where stoma nurses are few, appliances are costly and supplies are intermittent. Some practical principles help.

- **Train every surgical nurse in basic stoma care.** Where there is no enterostomal therapy nurse, designate and train a ward nurse as the stoma link nurse, and use available training resources from international stoma nursing organisations.
- **Choose the stoma the patient can afford to live with.** When there is a choice, a colostomy is easier and cheaper to manage than an ileostomy; a well-spouted ileostomy is far easier than a flush one; an end stoma is easier to fit than a bulky loop.
- **Avoid improvised appliances that damage skin.** Polythene bags tied with string or taped to the skin lead to leakage and severe excoriation of ileostomy skin. If appliances are scarce, prioritise them for ileostomies and urostomies; a left-sided colostomy with formed stool can be managed for a time with closed pouches, careful skin protection and, in suitable patients, irrigation.
- **Protect the skin with what is available.** Zinc oxide preparations, applied thinly to intact skin around a colostomy, are widely available and useful; they are less suitable under an adhesive baseplate because they impair adhesion. Never apply caustic or traditional preparations to the stoma or its skin.
- **Monitor ileostomy output and renal function** even when laboratory access is limited: measured output, urine volume, weight and a daily check for thirst, dizziness and dark urine are inexpensive and effective.
- **Plan reversal early** for temporary stomas, because the longer a patient lives with a stoma in a low-resource setting, the higher the cumulative cost and the greater the risk of loss to follow-up.
- **Keep a stoma register** in the surgical department so that every patient with a temporary stoma is tracked to reversal and complications can be audited.
- **Counsel families directly.** Stigma, cost and fear of "the bag" can lead patients to abscond or to remove appliances; time spent with the patient and family before discharge prevents readmissions.`,
      subsections: [
        {
          title: 'A step-by-step plan for the emergency stoma',
          content: `1. Before surgery: explain that a stoma may be needed, mark the best site on each side with the patient sitting, and document consent.
2. During surgery: choose the stoma that is safest for the patient's condition; preserve blood supply, avoid tension, bring the stoma through the rectus away from the wound, spout an ileostomy, and apply a clear drainable appliance.
3. In the first 48 hours: check colour, height and output at least twice daily; use the test-tube test for a dusky stoma; chart fluid balance and check renal function.
4. In the first week: refit the appliance to size, treat skin early, start education and identify a carer.
5. At discharge: confirm the patient can manage, has appliances, knows the dehydration warning signs and has a clinic date and telephone contact.
6. In clinic: examine standing and coughing, look at the skin, check weight and renal function, and plan the date of reversal.`,
        },
      ],
    },
    {
      title: 'Prognosis and Quality of Life',
      content: `The prognosis of a patient with a stoma is principally the prognosis of the underlying disease. For the stoma itself, most patients adapt within a few months to a well-made stoma, return to work and family life, and report a reasonable quality of life, especially when they have had preoperative counselling and access to a stoma nurse. Quality of life is worst in the first months after emergency surgery, with a poorly sited or leaking stoma, with high output and with a parastomal hernia. Patients with a temporary stoma should be followed until reversal, and those with a permanent stoma should have lifelong access to appliances and to a clinic where complications can be treated early. The surgeon's responsibility does not end when the stoma is made: a stoma is a lifelong relationship between the patient, the appliance and the health service.`,
    },
  ],

  keyPoints: [
    `A stoma is a surgically created opening of a hollow viscus onto the skin; name it precisely by organ, construction (end, loop, end-loop, double-barrelled) and intent (temporary or permanent).`,
    `In Nigerian practice most stomas are made in emergencies for typhoid perforation, volvulus, obstructing cancer, trauma, perineal sepsis and congenital anomalies, often without preoperative marking.`,
    `Preoperative counselling and site marking, with the patient sitting, standing and lying, reduce leakage, skin complications and psychological morbidity.`,
    `The ideal site lies within the rectus, on a flat area of skin, away from scars, creases, the umbilicus and bony prominences, and visible to the patient; never use the laparotomy wound.`,
    `An ileostomy must be spouted 2–3 cm (Brooke eversion) because its effluent is liquid and enzyme-rich; a colostomy needs only 0.5–1 cm.`,
    `Ileostomy fluid contains about 80–100 mmol/L of sodium; dehydration and acute kidney injury are the commonest causes of readmission after loop ileostomy.`,
    `A high-output stoma (above about 1.5–2 litres a day) is managed by excluding a cause, restricting hypotonic fluids, giving a glucose-saline solution with at least 90 mmol/L of sodium, and using loperamide, codeine and a proton pump inhibitor.`,
    `A dusky stoma needs assessment of the depth of ischaemia with a test tube and torch; necrosis below the fascia requires urgent revision.`,
    `Parastomal hernia is the commonest late complication of an end colostomy; most are managed conservatively, and mesh repair (Sugarbaker or keyhole, sublay or intraperitoneal) is preferred when surgery is needed.`,
    `Prolapse is most common with a loop transverse colostomy; oedematous prolapse can often be reduced after applying granulated sugar, and the definitive treatment of a temporary stoma prolapse is closure.`,
    `Most peristomal skin problems are irritant dermatitis from a leak; find the leak, resize the aperture, use seals or convexity, and avoid greasy creams under the baseplate.`,
    `Before reversing a stoma, confirm healing and patency of the distal bowel with contrast and, where relevant, endoscopy; close the skin with a purse-string suture to reduce wound infection.`,
  ],

  examTips: [
    `When asked to "classify stomas", give a table with at least three bases of classification (organ, construction, duration or purpose) and an example of each; examiners reward organisation.`,
    `Be able to list the criteria for an ideal stoma site in order, and explain why each matters; this is a favourite short-answer and viva question.`,
    `In a viva on a dusky stoma, describe the test-tube and torch assessment and state the decision point clearly: necrosis above the fascia is observed, below the fascia is revised.`,
    `Know the composition and the rationale of a glucose-saline solution (at least 90 mmol/L sodium) and why plain water makes a jejunostomy output worse; this distinguishes a strong Part II candidate.`,
    `Learn the EHS classification of parastomal hernia (types I–IV, 5 cm cut-off, presence of incisional hernia) and the named repairs (keyhole, Sugarbaker, sandwich).`,
    `For paediatric questions, remember that anorectal malformations need a divided descending colostomy with a mucous fistula, not a loop colostomy, and that Hirschsprung disease needs a levelling colostomy in ganglionic bowel.`,
    `In a short case of a patient with a stoma, describe site, number of openings, spout height, colour, output, the peristomal skin and the presence of a cough impulse, then examine the abdomen for scars and the perineum for an anus.`,
  ],

  clinicalPearls: [
    `Turn the removed baseplate over and look at it: the track of effluent tells you where the leak is and therefore how to stop it.`,
    `A patient with a new ileostomy who is "drinking well" but has rising creatinine is often drinking plain water; switch some of that intake to an oral rehydration solution with adequate sodium.`,
    `Capsules seen whole in an ileostomy pouch mean the drug is not being absorbed; change to liquid or dispersible forms.`,
    `Mark the stoma site with the patient sitting up: a site that looks perfect on a lying patient may disappear into a skin fold when they sit to eat.`,
    `A flush or retracted ileostomy that leaks repeatedly is a surgical problem, not a nursing failure; revise it rather than blaming the patient or the nurse.`,
    `Bleeding from a stoma in a patient with liver disease or schistosomiasis suggests parastomal varices; do not refashion the stoma, treat the portal hypertension.`,
    `In a child with an ileostomy who is failing to thrive despite good feeding, check the urine sodium; sodium depletion is a silent cause of poor growth.`,
    `When a loop stoma is made through a trephine alone, confirm which limb is proximal before maturing it; a reversed loop stoma diverts nothing.`,
  ],

  commonMistakes: [
    `Bringing a stoma out through the laparotomy wound or a drain site, which leads to wound infection, leakage and hernia.`,
    `Fashioning a flush ileostomy, which guarantees leakage of caustic effluent and severe peristomal skin damage.`,
    `Treating a high-output stoma by encouraging the patient to drink more water, which increases sodium loss and output.`,
    `Assuming a dusky stoma is "only bruising" without assessing the depth of ischaemia, and missing necrosis below the fascia that will perforate.`,
    `Making a loop colostomy in a neonate with an anorectal malformation, allowing faeces to enter the distal limb and the urinary tract.`,
    `Applying greasy creams or ointments to peristomal skin under the baseplate, so the appliance cannot adhere and the leak worsens.`,
    `Reversing a stoma without first confirming that the distal anastomosis or injury has healed and that the distal bowel is patent.`,
    `Losing patients with temporary stomas to follow-up because no register is kept, so the stoma becomes permanent by default.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the small and large intestine and the rectum.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Hendren S, Hammond K, Glasgow SC, et al. Clinical practice guidelines for ostomy surgery. Dis Colon Rectum. 2015;58(4):375–387.`,
    `Salvadalena G, Hendren S, McKenna L, et al. WOCN Society and ASCRS position statement on preoperative stoma site marking for patients undergoing colostomy or ileostomy surgery. J Wound Ostomy Continence Nurs. 2015;42(3):249–252.`,
    `Antoniou SA, Agresta F, Garcia Alamino JM, et al. European Hernia Society guidelines on prevention and treatment of parastomal hernias. Hernia. 2018;22(1):183–198.`,
    `Śmietański M, Szczepkowski M, Alexandre JA, et al. European Hernia Society classification of parastomal hernias. Hernia. 2014;18(1):1–6.`,
    `Odensten C, Strigård K, Rutegård J, et al. Use of prophylactic mesh when creating a colostomy does not prevent parastomal hernia: a randomized controlled trial (STOMAMESH). Ann Surg. 2019;269(3):427–431.`,
    `Reinforcement of Closure of Stoma Site (ROCSS) Collaborative and West Midlands Research Collaborative. Prophylactic biological mesh reinforcement versus standard closure of stoma site (ROCSS): a multicentre, randomised controlled trial. Lancet. 2020;395(10222):417–426.`,
    `Danielsen AK, Park J, Jansen JE, et al. Early closure of a temporary ileostomy in patients with rectal cancer: a multicenter randomized controlled trial. Ann Surg. 2017;265(2):284–290.`,
    `Nightingale J, Woodward JM. Guidelines for management of patients with a short bowel. Gut. 2006;55(Suppl 4):iv1–iv12.`,
    `Brooke BN. The management of an ileostomy, including its complications. Lancet. 1952;2(6725):102–104.`,
    `Bricker EM. Bladder substitution after pelvic evisceration. Surg Clin North Am. 1950;30(5):1511–1521.`,
    `Levitt MA, Peña A. Anorectal malformations. Orphanet J Rare Dis. 2007;2:33.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old man had an end ileostomy for typhoid perforation three days ago. His stoma output is 2.4 litres in 24 hours, he is drinking about 3 litres of water and soft drinks daily, and his creatinine has risen from 80 to 170 µmol/L. After intravenous resuscitation, which oral fluid advice is most appropriate?`,
      options: [
        `Encourage at least 4 litres of water daily to match losses`,
        `Restrict hypotonic drinks to about 1 litre and give a glucose-saline solution with at least 90 mmol/L of sodium`,
        `Replace all drinks with fruit juice to provide potassium`,
        `Stop all oral intake for a week and give total parenteral nutrition`,
        `Give standard WHO oral rehydration salts as the only fluid, without restriction`,
      ],
      correctAnswer: 1,
      explanation: `Hypotonic drinks draw sodium into the lumen of a short or adapting small bowel, increasing output and sodium loss; this patient's kidney injury is driven by sodium and water depletion. Restricting hypotonic fluids and giving a glucose-saline solution with sodium of at least 90 mmol/L uses sodium-glucose co-transport to promote absorption. More water worsens output. Fruit juice is hypotonic. Low-osmolarity WHO salts contain 75 mmol/L of sodium and are less effective. Prolonged nil by mouth with parenteral nutrition is unnecessary at this stage.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old woman is to undergo abdominoperineal resection for low rectal cancer. She is obese with a large lower abdominal fat apron and wears her wrapper tied at the level of the umbilicus. Where should her colostomy most appropriately be marked?`,
      options: [
        `In the left iliac fossa on the midpoint between the umbilicus and the anterior superior iliac spine, marked with her lying flat`,
        `Through the lower end of the planned midline incision`,
        `In the left upper abdomen above the fat apron, within the rectus, checked sitting and standing`,
        `Lateral to the rectus sheath in the left flank, where the skin is flattest`,
        `Directly beneath the umbilicus in the midline`,
      ],
      correctAnswer: 2,
      explanation: `In obese patients the lower abdomen is hidden beneath a fat apron, the abdominal wall is thickest there, and the patient cannot see the stoma. A site in the upper abdomen, above the fold and within the rectus, checked in several positions, allows her to see and care for it. The standard left iliac fossa point marked lying flat may vanish into a fold when she sits. Stomas must not be placed in the incision or at the umbilicus, and a site lateral to the rectus increases hernia risk.`,
    },
    {
      id: 'q3',
      question: `On the first postoperative night after a Hartmann's procedure for gangrenous sigmoid volvulus, the colostomy is dark purple. The patient is stable and the abdomen is soft. A lubricated clear test tube passed into the stoma with a torch shows pink mucosa about 1 cm below the skin surface, above the level of the fascia. What is the best management?`,
      options: [
        `Observe, correct any hypovolaemia, and monitor; expect sloughing and possible later stenosis`,
        `Immediate laparotomy and refashioning of the colostomy`,
        `Excise the dark mucosa at the bedside under local anaesthesia`,
        `Start intravenous heparin infusion to improve perfusion`,
        `Apply granulated sugar to reduce oedema and reduce the stoma`,
      ],
      correctAnswer: 0,
      explanation: `The test-tube and torch assessment shows that the ischaemia is superficial and lies above the fascia. Such stomas usually slough superficially and heal, sometimes leaving stenosis or retraction, so the correct course is observation with correction of hypovolaemia and anaemia. Laparotomy is required when the ischaemia extends below the fascia or there are peritoneal signs. Bedside excision serves no purpose. Heparin does not treat mechanical ischaemia. Sugar is used for an oedematous prolapse, not an ischaemic stoma.`,
    },
    {
      id: 'q4',
      question: `A 65-year-old man has had an end colostomy for five years. He reports a bulge around the stoma that is larger when he stands and coughs, with mild aching and occasional difficulty keeping his appliance on. There is no obstruction. CT shows a 4 cm fascial defect without an associated midline hernia. What is the most appropriate initial management?`,
      options: [
        `Urgent laparotomy and primary suture repair of the defect`,
        `Relocation of the stoma to the right iliac fossa`,
        `Laparoscopic keyhole mesh repair within the next week`,
        `Conversion to an end ileostomy`,
        `A support belt or garment, appliance adjustment and weight advice, with review`,
      ],
      correctAnswer: 4,
      explanation: `This is an EHS type I parastomal hernia (defect 5 cm or less, no concomitant incisional hernia) with mild symptoms. Most such hernias are managed conservatively with a support belt, appliance changes and weight management, reserving surgery for obstruction, strangulation, persistent pain or leakage that cannot be controlled. Primary suture repair has high recurrence and is not recommended. Relocation and early mesh repair are options for significant symptoms, not first-line here. Conversion to an ileostomy would worsen his physiology.`,
    },
    {
      id: 'q5',
      question: `A 6-month-old boy had a loop transverse colostomy at another hospital for an anorectal malformation with a rectourethral fistula. He has had three urinary tract infections, and his mother sees faecal matter in his urine. What is the most likely explanation?`,
      options: [
        `Vesicoureteric reflux unrelated to the colostomy`,
        `Stoma stenosis causing proximal obstruction`,
        `Spill-over of stool into the distal limb of the loop colostomy, reaching the urinary tract through the fistula`,
        `Parastomal hernia compressing the bladder`,
        `Mucosal prolapse of the proximal limb`,
      ],
      correctAnswer: 2,
      explanation: `A loop colostomy does not defunction completely: stool passes into the distal limb and, in a boy with a rectourethral fistula, into the urinary tract, causing infections and faecaluria. This is why a divided descending colostomy with a separate small mucous fistula is recommended in anorectal malformations. Vesicoureteric reflux does not explain faeces in the urine. Stenosis, prolapse and parastomal hernia do not route stool into the bladder.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old woman with a loop ileostomy after low anterior resection has red, moist, eroded skin in a crescent below her stoma. When her baseplate is removed, a track of effluent is seen on its back running from the aperture towards six o'clock. Sitting up reveals a skin crease at the same position. What is the best next step?`,
      options: [
        `Apply a thick layer of zinc oxide ointment before the next baseplate`,
        `Prescribe oral fluconazole`,
        `Apply a potent topical steroid cream daily under the appliance`,
        `Refit with seal or paste to fill the crease, consider a convex baseplate, and treat the skin with stoma powder and barrier film`,
        `Arrange urgent resiting of the stoma`,
      ],
      correctAnswer: 3,
      explanation: `This is irritant contact dermatitis caused by a leak along a crease, shown by the effluent track on the baseplate. The cure is to stop the leak by filling the crease with paste or seals, adding convexity if needed, resizing the aperture, and treating the eroded skin with powder sealed by barrier film. Thick ointments and creams prevent adhesion and worsen leakage. There is no evidence of candida. Resiting is reserved for leaks that cannot be controlled by appliance measures.`,
    },
    {
      id: 'q7',
      question: `A 30-year-old man with Crohn disease has an end ileostomy. He develops a painful peristomal ulcer with a purple, undermined edge that has enlarged despite careful appliance fitting. Swabs show only skin flora. Which treatment is most appropriate?`,
      options: [
        `Surgical debridement of the ulcer edge`,
        `Topical or intralesional corticosteroid or topical tacrolimus, with gastroenterology input`,
        `Systemic antifungal therapy`,
        `Immediate resiting of the ileostomy`,
        `Daily silver nitrate cautery`,
      ],
      correctAnswer: 1,
      explanation: `A painful ulcer with violaceous undermined edges in a patient with inflammatory bowel disease is typical of pyoderma gangrenosum. After infection has been excluded, treatment is with topical or intralesional corticosteroids or topical tacrolimus, escalating to systemic therapy, together with control of the bowel disease. Debridement provokes extension of the ulcer (pathergy). Antifungals treat candida, which this is not. Resiting may simply move the problem, and silver nitrate is for granulomas.`,
    },
    {
      id: 'q8',
      question: `A 52-year-old woman with a loop transverse colostomy, made six weeks ago for an obstructing sigmoid cancer, presents with a 10 cm oedematous prolapse of the stoma. It is pink and warm, and she is not obstructed. Gentle manual reduction fails. What should be done next?`,
      options: [
        `Emergency resection of the prolapsed segment`,
        `Apply granulated sugar to the prolapsed bowel for 15–30 minutes, then attempt reduction again`,
        `Incise the oedematous mucosa to drain it`,
        `Leave the prolapse unreduced and apply a larger dressing`,
        `Give intravenous dexamethasone and observe`,
      ],
      correctAnswer: 1,
      explanation: `An oedematous but viable prolapse that cannot be reduced is treated by applying granulated sugar, which draws out fluid osmotically, followed by reduction and fitting of a larger appliance and support. Emergency resection is reserved for incarcerated or ischaemic prolapse. Incising the mucosa invites bleeding and infection. Leaving it unreduced risks ulceration and ischaemia. Steroids have no role in reducing mechanical oedema of a prolapse.`,
    },
    {
      id: 'q9',
      question: `A registrar is forming a permanent end colostomy in a 60-year-old man with a thick abdominal wall. The colon reaches the skin without tension. Which step in making the trephine is most likely to contribute to a later flush or retracted stoma?`,
      options: [
        `Excising the subcutaneous fat at the trephine`,
        `Making the skin disc only 2 cm across`,
        `Splitting the rectus fibres rather than dividing them`,
        `Making a cruciate incision in the anterior sheath`,
        `Checking the cut edge of the colon for bleeding`,
      ],
      correctAnswer: 0,
      explanation: `The subcutaneous fat supports the stoma and keeps it from sinking; excising a cylinder of fat removes that support and encourages a flush or retracted stoma, particularly in thicker abdominal walls. A skin disc of about 2 cm, splitting rather than dividing the rectus, and a cruciate fascial incision are all standard parts of a good trephine. Checking the cut edge for bleeding is good practice to confirm blood supply and does not cause retraction.`,
    },
    {
      id: 'q10',
      question: `A 70-year-old man had a Bricker ileal conduit for bladder cancer two years ago. Routine bloods show sodium 139, potassium 3.4, chloride 112 and bicarbonate 17 mmol/L. Which mechanism best explains these results?`,
      options: [
        `Loss of bicarbonate in diarrhoea from bile salt malabsorption`,
        `Renal tubular acidosis from cisplatin`,
        `Lactic acidosis from occult sepsis`,
        `Diabetic ketoacidosis`,
        `Absorption of chloride and ammonium with secretion of bicarbonate by the ileal mucosa of the conduit`,
      ],
      correctAnswer: 4,
      explanation: `Normal anion gap (hyperchloraemic) metabolic acidosis is a recognised metabolic complication of an ileal conduit, because ileal mucosa exposed to urine absorbs chloride and ammonium and secretes bicarbonate. The risk rises with a long conduit or poor drainage. Bile salt diarrhoea can cause bicarbonate loss but is less likely here. Lactic acidosis and ketoacidosis produce a raised anion gap, which this patient does not have (gap about 10). Cisplatin causes magnesium wasting more characteristically than this picture.`,
    },
    {
      id: 'q11',
      question: `Ten weeks after a low anterior resection with a defunctioning loop ileostomy, a 55-year-old man is listed for ileostomy closure. He has recovered well. Which investigation is most important before closure?`,
      options: [
        `Barium meal and follow-through`,
        `CT colonography of the whole colon`,
        `Abdominal ultrasound`,
        `Water-soluble contrast enema to confirm that the anastomosis is healed and patent, with endoscopy as appropriate`,
        `Colonic transit study`,
      ],
      correctAnswer: 3,
      explanation: `Before reversing a defunctioning ileostomy, the surgeon must confirm that the distal anastomosis has healed without a leak or sinus and is not strictured; a water-soluble contrast enema, often combined with endoscopy, does this. A barium meal assesses the upper gut, not the anastomosis, and barium should be avoided if a leak is possible. CT colonography and ultrasound do not assess anastomotic integrity as directly. A transit study has no role in deciding on closure.`,
    },
    {
      id: 'q12',
      question: `A 40-year-old woman with known schistosomal periportal fibrosis has had a colostomy for a rectovaginal fistula. She presents with recurrent brisk bleeding from around the stoma, which has a bluish halo of dilated veins at the mucocutaneous junction. Bleeding is controlled by pressure. What is the best definitive approach?`,
      options: [
        `Treatment directed at the portal hypertension, such as a portosystemic shunt procedure, with local measures for acute bleeding`,
        `Local refashioning of the colostomy at the same site`,
        `Resiting of the colostomy to the right side`,
        `Cautery of all visible veins weekly`,
        `Long-term oral tranexamic acid`,
      ],
      correctAnswer: 0,
      explanation: `A bluish halo of veins at the mucocutaneous junction in a patient with portal hypertension indicates parastomal varices. Acute bleeding responds to pressure, suture or sclerotherapy, but recurrence is prevented by lowering portal pressure, for example by a transjugular intrahepatic portosystemic shunt or embolisation where available. Local refashioning or resiting fails because new portosystemic collaterals form at the new junction. Repeated cautery and tranexamic acid do not address the cause.`,
    },
    {
      id: 'q13',
      question: `A 28-year-old woman has a well-functioning end ileostomy. She is taking an enteric-coated anti-inflammatory tablet and a modified-release preparation, and notices intact tablets in her pouch. What is the most appropriate advice?`,
      options: [
        `Double the dose of each tablet`,
        `Take the tablets at night only`,
        `Stop all oral medication and use injections`,
        `Switch to liquid, dispersible or immediate-release preparations where possible`,
        `Take the tablets with a large glass of water`,
      ],
      correctAnswer: 3,
      explanation: `Enteric-coated and modified-release preparations need time and a long gut to release their drug, and in a patient with an ileostomy they may pass unabsorbed. Switching to liquid, dispersible or immediate-release forms restores absorption. Doubling the dose does not solve a release problem and may cause toxicity if absorption varies. Night dosing is irrelevant. Injections are unnecessary for most drugs. More water does not help and may increase ileostomy output.`,
    },
    {
      id: 'q14',
      question: `A 47-year-old man with a parastomal hernia beside his end colostomy develops colicky abdominal pain, vomiting and absolute constipation for 12 hours. The hernia is tense, tender and irreducible, and the skin over it is red. What is the most appropriate management?`,
      options: [
        `Fit a support belt and review in clinic`,
        `Nasogastric decompression and observation for 72 hours`,
        `Resuscitation and emergency surgery to reduce and assess the contents, with repair or stoma relocation as appropriate`,
        `Colostomy irrigation to relieve obstruction`,
        `Elective laparoscopic Sugarbaker repair in six weeks`,
      ],
      correctAnswer: 2,
      explanation: `A tense, tender, irreducible hernia with obstruction and overlying erythema suggests incarceration with possible strangulation. The patient needs resuscitation and emergency surgery to release the hernia, assess bowel viability and resect if necessary, with repair or relocation determined by contamination and fitness. A support belt and elective repair are for uncomplicated hernias. Conservative decompression delays treatment of possible strangulation. Irrigation is contraindicated in parastomal hernia and would not relieve incarceration.`,
    },
    {
      id: 'q15',
      question: `A 67-year-old woman has a permanent end sigmoid colostomy after abdominoperineal resection. She produces formed stool, has good eyesight and manual skill, and finds appliances expensive. She asks about irrigation. Which statement is correct?`,
      options: [
        `Irrigation is contraindicated in all permanent colostomies`,
        `She is a suitable candidate; irrigation with about 500–1,000 mL of warm water through a cone every 24–48 hours may allow her to wear only a stoma cap`,
        `Irrigation should be done with a rigid catheter passed deeply into the colon`,
        `Irrigation is the preferred method for patients with a parastomal hernia`,
        `Irrigation is equally suitable for an ileostomy`,
      ],
      correctAnswer: 1,
      explanation: `A patient with a permanent left-sided end colostomy, formed stool and the necessary dexterity is an ideal candidate for irrigation, which can reduce appliance costs and give her predictable continence. A cone, not a catheter, is used to reduce the risk of perforation. Irrigation is not used for ileostomies, whose output is continuous and liquid, nor in patients with parastomal hernia or prolapse, or during chemotherapy or pelvic radiotherapy.`,
    },
    {
      id: 'q16',
      question: `A 3-week-old premature infant has a jejunostomy after resection for necrotising enterocolitis. He is feeding well, but weight gain is poor. Serum sodium is 136 mmol/L. What investigation is most useful next?`,
      options: [
        `Sweat chloride test`,
        `Abdominal ultrasound for adhesions`,
        `Thyroid function tests`,
        `Stool culture`,
        `Spot urine sodium to look for total body sodium depletion`,
      ],
      correctAnswer: 4,
      explanation: `Infants with proximal stomas lose large amounts of sodium in their effluent, and total body sodium depletion impairs growth even when serum sodium is normal, because the kidney conserves sodium avidly. A low urine sodium identifies the deficit and guides supplementation. Sweat testing addresses cystic fibrosis, which is not suggested here. Ultrasound, thyroid tests and stool culture are not the first priorities in an otherwise well infant with a high stoma and poor weight gain.`,
    },
    {
      id: 'q17',
      question: `During an emergency laparotomy for a destructive sigmoid gunshot wound in a hypotensive patient, the surgeon resects the injured segment. Which procedure is most appropriate?`,
      options: [
        `Primary colorectal anastomosis with a covering loop ileostomy`,
        `Primary anastomosis without diversion`,
        `Total colectomy and ileorectal anastomosis`,
        `End colostomy with closure of the rectal stump (Hartmann's procedure)`,
        `Caecostomy tube and closure of the bowel ends`,
      ],
      correctAnswer: 3,
      explanation: `In a shocked patient with a destructive colonic injury, contamination and possible need for damage control, an anastomosis is at high risk of leaking. Resection with an end colostomy and closure of the rectal stump is the safest option; in a damage-control laparotomy the ends may be stapled and the stoma made at the second look. Primary anastomosis is preferred in stable patients without shock or heavy transfusion, but not here. Total colectomy is excessive. A caecostomy tube does not divert stool and does not deal with the divided bowel ends.`,
    },
    {
      id: 'q18',
      question: `A 59-year-old woman underwent laparoscopic loop sigmoid colostomy through a trephine for an anal cancer causing incontinence. On the fifth postoperative day she is eating, her abdomen is soft and not distended, but the stoma passes only a little mucus while she still has two or three bowel actions of fresh stool per anus each day. Which problem is most likely?`,
      options: [
        `The colostomy was matured with the distal (efferent) limb as the functioning opening`,
        `Postoperative ileus`,
        `Stoma necrosis`,
        `Parastomal hernia`,
        `Early stoma stenosis`,
      ],
      correctAnswer: 0,
      explanation: `When a loop stoma is fashioned with its limbs reversed or twisted, the faecal stream continues distally and stool keeps passing per anus while the stoma produces little. This is a recognised risk of trephine and laparoscopic stomas when orientation is not confirmed; a contrast study through each limb confirms it. Ileus is unlikely in a patient who is eating with a soft abdomen, and would reduce output from both routes. Necrosis would be evident on inspection. Parastomal hernia and stenosis are late complications and would not explain continued fresh stool per anus.`,
    },
    {
      id: 'q19',
      question: `Which of the following is the most important difference in construction between an end ileostomy and an end colostomy?`,
      options: [
        `The ileostomy is brought out lateral to the rectus muscle`,
        `The colostomy requires a larger skin disc of at least 5 cm`,
        `The ileostomy is everted to form a spout of about 2–3 cm`,
        `The colostomy must always be brought out through an extraperitoneal tunnel`,
        `The ileostomy is sutured to the epidermis to prevent retraction`,
      ],
      correctAnswer: 2,
      explanation: `Ileostomy effluent is liquid and contains proteolytic enzymes, so the stoma is everted to form a spout of about 2–3 cm that delivers effluent into the pouch, protecting the skin. A colostomy needs only 0.5–1 cm. Both stomas are ideally placed through the rectus. A 5 cm skin disc is far too large. The extraperitoneal route is an option for colostomy, not a requirement. Sutures through the epidermis cause mucosal implantation and are avoided.`,
    },
    {
      id: 'q20',
      question: `A 63-year-old man is having a loop ileostomy closed. His BMI is 32 kg/m2 and he had a wound infection after his original surgery. Which skin closure technique is most likely to reduce surgical site infection?`,
      options: [
        `Primary linear closure with interrupted nylon sutures`,
        `Leaving the wound completely open with daily packing for six weeks`,
        `Linear closure with skin staples`,
        `Subcuticular continuous absorbable suture over a closed suction drain`,
        `Purse-string skin closure leaving a small central opening`,
      ],
      correctAnswer: 4,
      explanation: `Randomised trials and meta-analyses show that purse-string closure of a stoma closure wound reduces surgical site infection compared with linear primary closure, while avoiding the long healing time of a fully open wound. It leaves a small central opening that drains and heals quickly with a good cosmetic result. Linear closure with sutures or staples, with or without a drain, traps contaminated fluid. Leaving the wound open with packing causes prolonged pain and dressing burden.`,
    },
    {
      id: 'q21',
      question: `A 4-year-old boy with Hirschsprung disease presented late with gross colonic dilatation and enterocolitis. The surgeon plans an initial stoma before definitive pull-through. Where should the stoma be placed?`,
      options: [
        `At the most distal point of the dilated colon, regardless of histology`,
        `As a loop ileostomy in all cases`,
        `At a level of bowel confirmed on frozen section to contain ganglion cells (levelling colostomy)`,
        `At the narrow, aganglionic segment, to decompress it`,
        `As a caecostomy tube`,
      ],
      correctAnswer: 2,
      explanation: `A levelling colostomy is made in bowel proven by frozen section to contain ganglion cells, ensuring that the stoma functions and defining the level for later pull-through. A stoma made in aganglionic bowel will not function because the bowel cannot propel stool. The dilated segment may lie above a transition zone that is not fully ganglionic, so histology must guide the choice. Ileostomy is reserved for total colonic aganglionosis, and a caecostomy does not divert adequately.`,
    },
    {
      id: 'q22',
      question: `A 50-year-old woman is having an end colostomy formed as part of abdominoperineal resection. The registrar asks about prophylactic mesh at the stoma site to prevent parastomal hernia. Which statement best reflects the current evidence?`,
      options: [
        `Prophylactic mesh is proven to eliminate parastomal hernia and is mandatory`,
        `Mesh is contraindicated at any stoma`,
        `Prophylactic mesh is recommended only for loop ileostomies`,
        `Trials conflict: some showed fewer hernias, but the large STOMAMESH trial found no benefit, and guidelines differ`,
        `Primary suture narrowing of the trephine is equivalent to mesh`,
      ],
      correctAnswer: 3,
      explanation: `Earlier smaller trials and the Dutch PREVENT trial reported fewer parastomal hernias with prophylactic mesh, and the 2018 European Hernia Society guideline recommended it for permanent end colostomies. However, the larger Swedish STOMAMESH trial found no reduction, so the evidence is conflicting and practice varies. Mesh is not mandatory, nor contraindicated. It is not specifically indicated for loop ileostomies, and no trial shows suture narrowing to be equivalent.`,
    },
    {
      id: 'q23',
      question: `A 72-year-old man with a new loop ileostomy after anterior resection is due for discharge. He lives alone, has early cataracts and mild arthritis of the hands. Which arrangement best reduces his risk of readmission?`,
      options: [
        `Discharge with closed pouches and advice to drink plenty of water`,
        `Keep him in hospital until the ileostomy is reversed`,
        `Prescribe regular loperamide 4 mg four times daily for all patients`,
        `Discharge without appliances, asking family to buy them later`,
        `A pre-cut drainable appliance, a trained carer, a dehydration action plan and an early renal function check`,
      ],
      correctAnswer: 4,
      explanation: `Dehydration and kidney injury are the commonest reasons for readmission after loop ileostomy, and older patients with poor vision and dexterity struggle with cut-to-fit appliances. A pre-cut drainable appliance, a trained carer, clear advice on fluids and warning signs, and an early renal function check address these risks. Closed pouches are wrong for ileostomy effluent, and plain water worsens sodium loss. Prolonged admission is unnecessary. Routine loperamide is not indicated unless output is high.`,
    },
    {
      id: 'q24',
      question: `A 38-year-old woman has had an end ileostomy for ulcerative colitis for ten years. She is now 30 weeks pregnant and finds her appliance leaks more often; the stoma has increased in size. What is the most appropriate advice?`,
      options: [
        `Remeasure the stoma regularly and adjust the appliance aperture as pregnancy progresses`,
        `Plan an elective caesarean section because of the stoma`,
        `Stop all fluid intake after 6 pm to reduce output`,
        `Arrange stoma revision before delivery`,
        `Terminate the pregnancy because of the risk of prolapse`,
      ],
      correctAnswer: 0,
      explanation: `The stoma commonly enlarges and changes shape during pregnancy as the abdomen expands, so the aperture must be remeasured and the appliance adjusted. Most women with an ileostomy can deliver vaginally, and caesarean section is undertaken for obstetric indications. Restricting fluid risks dehydration in an ileostomate. Revision is not indicated for a change that will settle after delivery, and the stoma is no reason to end a pregnancy.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old man has a two-year-old ileal conduit. He has grey, warty thickening of the skin around the stoma and leakage of urine onto the skin because the aperture of his appliance is much larger than the stoma. What is the most likely diagnosis?`,
      options: [
        `Squamous cell carcinoma of the peristomal skin`,
        `Pseudoverrucous (hyperplastic) lesions from chronic urine contact`,
        `Allergic contact dermatitis to the adhesive`,
        `Peristomal candidiasis`,
        `Pyoderma gangrenosum`,
      ],
      correctAnswer: 1,
      explanation: `Grey, warty thickening around a urostomy where the skin is constantly bathed in urine because the aperture is too large is characteristic of pseudoverrucous lesions. Treatment is to resize the aperture so that skin is no longer exposed and control the leak; the lesions then usually regress. Allergic dermatitis is itchy and matches the shape of a product. Candida produces red rash with satellite pustules. Pyoderma gangrenosum causes painful undermined ulcers. Carcinoma is rare and would be suspected only if lesions persisted after the leak is corrected.`,
    },
  ],
};

export default article;
