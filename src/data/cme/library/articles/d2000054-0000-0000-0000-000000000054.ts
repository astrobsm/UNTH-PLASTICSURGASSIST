import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Intussusception in Children: Diagnosis and Management`,

  overview: `Intussusception is the telescoping of one segment of bowel into the segment immediately distal to it. In a child between the ages of about three months and three years it is the commonest cause of acute intestinal obstruction, and it is one of the few paediatric surgical emergencies in which the speed of the first doctor decides whether the child keeps all of the bowel or loses part of it. A well infant who presents within the first day can usually be cured without an operation, by an enema that pushes the bowel back into place under ultrasound or fluoroscopic control. The same infant presenting on the third or fourth day, with bilious vomiting, a distended abdomen and shock, will very often need a laparotomy, and may need a bowel resection.

That contrast is the central fact of intussusception in Nigeria and much of sub-Saharan Africa. Published African and Nigerian series, including work from Enugu, have repeatedly described children who reach a surgeon days after the first symptom, after treatment at home, at patent medicine stores or at primary care facilities for presumed gastroenteritis, malaria or dysentery. Late presentation leads to high rates of operation, bowel resection and death, at rates that are many times higher than in high-income countries where most children are reduced by enema.

The disease is therefore a test of clinical recognition at every level of the health system. The medical student and house officer are often the first doctors to see the child in the children's emergency room. They must recognise the pattern of episodic screaming, drawing up of the legs and pallor in a previously well infant; must not be falsely reassured by the absence of blood in the stool or a mass; must know that a lethargic, floppy infant can have intussusception without obvious abdominal signs; and must start resuscitation and call for ultrasound and the surgical team without delay.

This lecture builds the subject from definitions and epidemiology, through the anatomy and pathophysiology that explain the clinical picture, to classification, clinical features, differential diagnosis and investigations. It then covers resuscitation, non-operative reduction by air, barium or saline enema, operative reduction and resection, complications, recurrence and prognosis. Later sections deal with special groups (neonates, older children with pathological lead points, postoperative intussusception, Henoch–Schönlein purpura, cystic fibrosis and the adult form, which is a different disease), the relationship between intussusception and rotavirus vaccination, and the practical management of intussusception in a resource-limited setting such as ours, where fluoroscopy may be unavailable, presentation is late and a safe laparotomy remains the backbone of care.`,

  learningObjectives: [
    `Define intussusception, its parts (intussusceptum, intussuscipiens, apex, lead point) and the distinction between idiopathic and secondary forms, and between paediatric and adult disease.`,
    `Describe the epidemiology of childhood intussusception globally and in sub-Saharan Africa, including the age and sex distribution, seasonal and infective associations, and the relationship with rotavirus vaccination.`,
    `Explain the anatomy and pathophysiology of ileocolic intussusception, linking lymphoid hyperplasia, mesenteric compression, venous congestion and ischaemia to the classic clinical features.`,
    `Recognise the typical and atypical presentations of intussusception, including the neurological (lethargic) presentation, and perform a focused examination that includes rectal examination.`,
    `Choose and interpret investigations, especially abdominal ultrasound (target and pseudokidney signs, predictors of failed reduction) and the plain abdominal radiograph.`,
    `Plan resuscitation and decide between non-operative reduction and surgery, stating the indications, contraindications, technique, success rates and complications of pneumatic, hydrostatic and ultrasound-guided saline reduction.`,
    `Describe the principles and steps of open and laparoscopic operative reduction, the assessment of bowel viability and the indications for resection.`,
    `Manage the complications of intussusception and its treatment, including perforation during enema, tension pneumoperitoneum, recurrence and postoperative problems.`,
    `Adapt the diagnosis and management of intussusception to a resource-limited Nigerian setting, including referral, delayed presentation and the use of ultrasound-guided saline reduction.`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `Intussusception (from the Latin intus, within, and suscipere, to receive) is the invagination of a proximal segment of intestine, with its mesentery, into the lumen of an adjacent distal segment. Peristalsis then drives the invaginated segment further along the receiving bowel, so that the intussusception lengthens with time. In children it usually begins near the ileocaecal valve and travels along the colon; in neglected cases the apex may reach the rectum and even prolapse through the anus.`,
      subsections: [
        {
          title: `The parts of an intussusception`,
          content: `- **Intussusceptum**: the inner, invaginating segment, which is the proximal bowel being carried along.
- **Intussuscipiens**: the outer, receiving segment, which is the distal bowel that ensheaths it.
- **Apex (leading edge)**: the advancing tip of the intussusceptum; this is where the bowel is most compressed and most at risk.
- **Neck**: the point at which the intussusceptum enters the intussuscipiens; the mesentery is squeezed here.
- **Lead point**: a lesion on or in the bowel wall that is pulled along by peristalsis and starts the invagination. In most children it is simply swollen lymphoid tissue in the terminal ileum; a discrete anatomical lesion is called a **pathological lead point**.

On cross section an established intussusception therefore has three layers of bowel wall: the outer intussuscipiens, and the returning and entering walls of the intussusceptum. This layered structure is what produces the target and pseudokidney appearances on ultrasound.`,
        },
        {
          title: `Idiopathic and secondary intussusception`,
          content: `**Idiopathic (primary) intussusception** has no discrete pathological lead point. It accounts for the great majority of cases (commonly quoted at about 90% or more) in infants and toddlers, and is believed to start at hypertrophied Peyer's patches in the terminal ileum.

**Secondary intussusception** has an identifiable pathological lead point such as a Meckel's diverticulum, polyp, duplication cyst, lymphoma or intramural haematoma. It is more likely in neonates and young infants, in children over about five years, in children with recurrent episodes, and in all adults.

**Transient small bowel intussusception** is a short, self-limiting ileoileal or jejunojejunal invagination, often found incidentally on ultrasound or CT. It is usually of no clinical significance and must not be confused with the obstructing ileocolic form.

**Adult intussusception** is a different disease: a lead point, frequently malignant in the colon, is present in most cases, and the treatment is resection rather than reduction.`,
        },
      ],
    },
    {
      title: `Epidemiology`,
      content: `Intussusception is a disease of infancy and early childhood. It is the commonest abdominal emergency causing obstruction between about three months and three years of age, and in many regions it is second only to appendicitis among acute surgical abdomens of childhood.`,
      subsections: [
        {
          title: `Age, sex and incidence`,
          content: `- **Age**: the peak is between about four and nine months; roughly two thirds of cases occur in the first year of life and most of the remainder before the age of three. It is uncommon under three months and becomes increasingly likely to have a pathological cause after about five years.
- **Sex**: boys are affected more often than girls, with a ratio usually quoted at about 3:2, and up to 2:1 in some series.
- **Incidence**: a large literature review (Jiang and colleagues, 2013) found that reported incidence varies widely between countries and regions. Incidence figures from Africa are limited by under-diagnosis and incomplete surveillance, so absence of a good local number is not evidence of a low burden.
- **Season and infection**: many series describe clustering with seasonal peaks of respiratory and gastrointestinal viral infection. Adenovirus in particular has been associated with idiopathic intussusception, and a preceding upper respiratory infection or gastroenteritis is common in the history.
- **Nutrition**: the classic patient is a well-nourished, often chubby infant, but in our setting malnourished children are also affected and tolerate delay badly.`,
        },
        {
          title: `Africa and Nigeria`,
          content: `African data, including multicentre surveillance carried out to monitor rotavirus vaccine safety and hospital series from Nigeria, consistently show three features that distinguish our practice from that in high-income countries:

1. Children present late, frequently after more than 24 hours and often after several days of symptoms, having been treated first for diarrhoea, dysentery, malaria or colic.
2. A high proportion undergo laparotomy rather than enema reduction, either because they present with peritonitis or shock, or because fluoroscopy or ultrasound with an experienced operator is not available.
3. Bowel resection and death are much more common. In high-income countries the case-fatality rate is well under 1%, whereas several African series have reported rates many times higher.

The lesson for Nigerian practice is that most of this excess harm is caused by delay, not by any difference in the disease. Early recognition at first contact is the most powerful intervention available.`,
        },
        {
          title: `Intussusception and rotavirus vaccines`,
          content: `The first licensed rotavirus vaccine (RotaShield, a rhesus-human reassortant vaccine) was withdrawn in the United States in 1999 after it was linked to an increased risk of intussusception. The current oral vaccines (the monovalent RV1 and pentavalent RV5, and newer vaccines used in Africa and Asia) were tested in very large trials. Post-marketing surveillance in some high- and middle-income countries has shown a small increase in risk, of the order of 1–6 excess cases per 100,000 vaccinated infants, concentrated in the first seven days after the first dose.

A study of the monovalent vaccine in seven African countries (Tate and colleagues, 2018) found no increased risk of intussusception after vaccination. The World Health Organization recommends rotavirus vaccination for all infants, because the deaths from rotavirus diarrhoea prevented greatly outnumber any intussusception cases caused. Nigeria has introduced rotavirus vaccine into its routine immunisation programme.

Practical implications:
- Any infant with features of intussusception in the week after rotavirus vaccination should be assessed urgently, as for any other infant.
- Parents should be told to seek care quickly for episodic crying, vomiting or blood in the stool after vaccination, but should not be discouraged from vaccinating.
- Suspected cases after vaccination should be reported through the national adverse-event-following-immunisation system, using the Brighton Collaboration case definition.`,
        },
      ],
    },
    {
      title: `Anatomy and Aetiology`,
      content: `The ileocaecal region is where most childhood intussusceptions begin, and the anatomy explains why. The terminal ileum is relatively narrow and mobile, it joins a wider and more fixed caecum and colon at the ileocaecal valve, and its wall contains the largest aggregates of lymphoid tissue in the gut.`,
      subsections: [
        {
          title: `Why the ileocaecal region?`,
          content: `- **Peyer's patches**: lymphoid follicles in the antimesenteric wall of the distal ileum are numerous and large in infancy. After a viral infection they swell and project into the lumen, forming a mass that peristalsis grips and propels.
- **Calibre mismatch**: the narrow terminal ileum enters the much wider caecum, so a bulge in the ileal wall is easily driven through the valve into the colon.
- **Mobility**: in infants the caecum and ascending colon are often relatively mobile, with a longer mesentery, which allows the colon to accept the invaginating segment and lets the intussusception travel.
- **Ileocaecal valve**: the valve itself may act as the lead point in some ileocolic cases.

This combination explains why the typical intussusception in a child is **ileocolic**: the terminal ileum telescopes through the ileocaecal valve into the caecum and travels along the colon, often reaching the transverse colon by the time of diagnosis.`,
        },
        {
          title: `Pathological lead points`,
          content: `| Lead point | Typical age and clues |
|---|---|
| Meckel's diverticulum | Commonest pathological lead point in children; may be inverted; ileoileal or ileocolic |
| Juvenile or hamartomatous polyp | Older children; Peutz–Jeghers syndrome gives recurrent small bowel intussusception and perioral pigmentation |
| Enteric duplication cyst | Infants; cystic lesion on ultrasound adjacent to the bowel |
| Lymphoma (usually Burkitt or other non-Hodgkin) | Child over about five years; mass, weight loss, lymphadenopathy; relevant in Africa where Burkitt lymphoma is endemic |
| Intramural haematoma | Henoch–Schönlein purpura, haemophilia or anticoagulation; often ileoileal |
| Inspissated stool | Cystic fibrosis; older children |
| Appendix | Inverted appendiceal stump or appendiceal mucocele, rare |
| Ectopic pancreas or other heterotopia | Rare |
| Suture line or feeding tube | Postoperative or tube-related intussusception |

A pathological lead point should be actively sought when the child is under three months or over five years, when the intussusception is ileoileal, when it recurs more than once, when enema reduction fails at a persistent filling defect, or when ultrasound shows a lesion within the mass.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `The clinical picture of intussusception follows directly from what happens to the invaginated bowel and its mesentery. Understanding the sequence allows the clinician to predict the stage of the disease from the history and examination.`,
      subsections: [
        {
          title: `Obstruction and colic`,
          content: `Once the lead point is gripped, peristaltic waves repeatedly drive the intussusceptum forward. Each wave stretches the mesentery and the bowel wall and produces a spasm of severe visceral pain, which in an infant appears as sudden inconsolable screaming with drawing up of the legs. Between waves the pain eases and the infant may appear relatively well, or exhausted and pale.

The intussusception obstructs the lumen. At first the obstruction is incomplete and stool may still pass from the bowel distal to the mass, which is why a normal stool early in the illness does not exclude the diagnosis. As obstruction progresses, vomiting becomes more frequent and eventually bilious, and the abdomen distends.`,
        },
        {
          title: `The vascular cascade`,
          content: `The mesentery of the intussusceptum is dragged in between the layers of bowel and is compressed at the neck. Low-pressure veins are occluded first:

1. **Venous and lymphatic obstruction**: the intussusceptum becomes congested and oedematous, which tightens the intussusception and makes reduction harder.
2. **Mucosal congestion and bleeding**: blood and mucus leak from the engorged mucosa and mix with stool, producing the dark red, jelly-like stool described as **redcurrant jelly**. This is a sign of established venous compromise, not an early sign.
3. **Arterial compromise**: as tissue pressure rises, arterial inflow fails and the intussusceptum becomes ischaemic, beginning at the apex.
4. **Gangrene and perforation**: necrotic bowel allows translocation of bacteria, and eventually perforates, producing peritonitis and septic shock.

The outer intussuscipiens usually remains viable for longer, but it too can be damaged by pressure, by distension of the obstructed bowel, or during an enema.`,
        },
        {
          title: `Systemic effects`,
          content: `- **Fluid loss**: vomiting, third-space sequestration in the obstructed bowel and oedematous wall cause hypovolaemia. Infants have small reserves and become shocked quickly.
- **Sepsis**: bacterial translocation through ischaemic bowel causes fever, tachycardia and, later, septic shock.
- **Lethargy**: profound lethargy or apparent encephalopathy may be the dominant feature, probably from the combination of pain, hypovolaemia, sepsis and possibly endogenous opioid release. It can mislead the clinician towards meningitis or cerebral malaria.
- **Electrolyte and acid–base disturbance**: hypokalaemia from vomiting and metabolic acidosis from hypoperfusion and ischaemia are common in late presenters.

Time is the critical variable. The longer the history, the more oedematous and ischaemic the bowel, the lower the success of enema reduction and the higher the chance of perforation and resection.`,
        },
      ],
    },
    {
      title: `Classification`,
      content: `Intussusception is classified by anatomical site, by cause, by age group and, for vaccine safety and research purposes, by the level of diagnostic certainty. Each classification has practical consequences.`,
      subsections: [
        {
          title: `Classification by site`,
          content: `| Type | Description | Clinical notes |
|---|---|---|
| Ileocolic | Terminal ileum through the ileocaecal valve into the colon | By far the commonest in children (most series 80–90%); usually idiopathic |
| Ileo-ileocolic | Ileoileal intussusception that then passes through the valve | Often harder to reduce; may have a lead point |
| Ileoileal | Small bowel into small bowel | Suggests a lead point, Henoch–Schönlein purpura or a postoperative cause; not reducible by enema in most cases |
| Jejunojejunal | Proximal small bowel | Postoperative, tube-related or Peutz–Jeghers syndrome |
| Caecocolic | Caecum into ascending colon | Uncommon |
| Colocolic | Colon into colon | Rare in children; lead point likely (polyp); in adults often carcinoma |
| Retrograde | Distal bowel into proximal | Rare; postoperative or after gastrojejunostomy in adults |`,
        },
        {
          title: `Classification by cause and age`,
          content: `| Group | Usual cause | Implication |
|---|---|---|
| Neonate (first month) | Lead point common; prenatal intussusception may cause atresia | Usually surgical; may mimic necrotising enterocolitis |
| Infant 3 months–3 years | Idiopathic, lymphoid hyperplasia | Enema reduction is first-line if no contraindication |
| Child 3–5 years | Mostly idiopathic, lead point becoming more likely | Enema first-line; look for a lesion |
| Child over 5 years | Pathological lead point in a substantial proportion (Meckel's, polyp, lymphoma) | Enema may be attempted, but a lesion must be excluded; low threshold for surgery |
| Postoperative | Usually ileoileal, after abdominal or retroperitoneal surgery | Surgical; enema rarely helps |
| Adult | Lead point in about 90%, often malignant in colon | Resection, generally without prior reduction |`,
        },
        {
          title: `Brighton Collaboration case definition`,
          content: `The Brighton Collaboration case definition (Bines and colleagues, 2004) was designed for surveillance of intussusception as an adverse event after immunisation and is widely used in research, including in Africa. It grades diagnostic certainty:

- **Level 1 (definite)**: surgical demonstration of invagination; or radiological demonstration by air or liquid contrast enema, or by ultrasound showing a mass with characteristic features that is reduced by enema; or demonstration at autopsy.
- **Level 2 (probable)**: clinical criteria, namely two major criteria, or one major plus three minor criteria.
- **Level 3 (possible)**: four or more minor criteria.

Major criteria include evidence of intestinal obstruction, features of intestinal vascular compromise or venous congestion (such as passage of blood per rectum, redcurrant jelly stool, or blood on rectal examination), and features of invagination (an abdominal mass, a rectal mass or prolapse, or imaging that shows the intussusception). Minor criteria include predisposing factors (age under one year, male sex), abdominal pain, vomiting, lethargy, pallor, hypovolaemic shock, and a plain radiograph showing an abnormal but non-specific bowel gas pattern. The clinician does not need to memorise the full definition, but should know it exists and why it matters for vaccine safety reporting.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The diagnosis is clinical first. The doctor who thinks of intussusception, and asks the right questions, will order the right test. The **classic triad** of colicky abdominal pain, a palpable mass and redcurrant jelly stool is present in only a minority of children (most series report well under half, commonly 20–40%), so waiting for all three features guarantees late diagnosis.`,
      subsections: [
        {
          title: `History`,
          content: `- **Paroxysmal colicky pain**: a previously well infant suddenly screams, draws the knees up to the abdomen, goes pale and may sweat. The episode lasts a few minutes and recurs every 10–30 minutes. Between attacks the infant may feed, play or sleep. Parents often describe it vividly; ask them to show what the child does.
- **Vomiting**: reflex and non-bilious at first; later bilious and then faeculent as obstruction becomes established. Bilious vomiting in an infant is always a surgical warning sign.
- **Rectal bleeding**: blood and mucus, the redcurrant jelly stool, usually appears after 12–24 hours. Early on, the child may pass a normal stool. Diarrhoea at the start is common and leads to the wrong diagnosis of gastroenteritis or dysentery.
- **Lethargy and pallor**: increasingly prominent with time; may be the only feature in some infants.
- **Antecedent illness**: upper respiratory infection, gastroenteritis or recent vaccination.
- **Duration**: always record the time of the first episode of pain or vomiting, because it predicts the success of enema reduction and the need for resection.
- **Treatment so far**: antispasmodics, antimalarials, antibiotics, enemas or herbal preparations given at home or elsewhere may have delayed presentation and can mask features.
- **Red flags for a lead point**: age under three months or over five years, weight loss, recurrent episodes, known Henoch–Schönlein purpura, cystic fibrosis, perioral pigmentation or recent abdominal surgery.`,
        },
        {
          title: `Examination`,
          content: `1. **General state**: pallor, lethargy, dehydration, temperature, capillary refill, heart rate and blood pressure. Assess for shock before anything else.
2. **Abdomen between spasms**: a **sausage-shaped mass**, firm and slightly mobile, is classically felt in the right upper quadrant or epigastrium, curving along the line of the transverse colon. It may harden during a spasm. It is easiest to feel early, before distension, when the child is calm; warm hands and patience help.
3. **Dance's sign**: an empty right iliac fossa, because the caecum has been pulled away into the intussusception. It is described but neither sensitive nor reliable.
4. **Distension, tenderness and guarding**: distension indicates established obstruction; peritonism, rigidity or abdominal wall discolouration suggest gangrene or perforation.
5. **Rectal examination**: should be done gently with the little finger. It may reveal blood and mucus on the glove, and occasionally the apex of the intussusceptum is palpable as a cervix-like mass. A protruding mass from the anus in a sick child may be the intussusception and must be distinguished from rectal prolapse.
6. **General survey for causes**: purpuric rash on the legs and buttocks (Henoch–Schönlein purpura), perioral pigmentation (Peutz–Jeghers syndrome), lymphadenopathy or hepatosplenomegaly (lymphoma).`,
        },
        {
          title: `Rectal prolapse versus prolapsed intussusception`,
          content: `Passing a finger or a probe alongside a prolapsing mass distinguishes the two:

| Feature | Rectal prolapse | Prolapsed intussusception |
|---|---|---|
| Finger alongside the mass | Cannot pass; mucosa continuous with anal skin | Passes into a sulcus between the mass and the anal canal |
| Child | Often well; may have diarrhoea, malnutrition, worm infestation or cough | Ill, with obstruction and colic |
| Mucosa | Concentric folds, pink | Dusky, oedematous, bleeding |
| Management | Manual reduction, treat the cause | Resuscitation and emergency reduction, usually surgical |

A prolapsed intussusception means the apex has travelled the whole length of the colon. It indicates a long history and a high risk of bowel compromise, and it is a contraindication to enema reduction in most units.`,
        },
        {
          title: `Atypical presentations`,
          content: `- **Neurological (lethargic) presentation**: an infant presents floppy, drowsy or apparently encephalopathic, sometimes with apparent seizures, with few abdominal signs. Lumbar puncture and malaria testing may be done, and intussusception missed. Ultrasound of the abdomen should be part of the work-up of an unexplained lethargic infant.
- **Painless intussusception**: some infants, especially the very young, have little obvious colic; they present with vomiting, pallor or bleeding alone.
- **Diarrhoeal presentation**: frequent small stools with mucus and blood are mistaken for dysentery, and the child receives antibiotics or antiamoebic drugs while the bowel dies.
- **Shock with no clear focus**: the late presenter may arrive in hypovolaemic or septic shock with a distended abdomen; the diagnosis is made at resuscitation or at laparotomy.
- **Chronic or subacute intussusception**: in older children with a lead point, recurrent abdominal pain, intermittent obstruction and weight loss may continue for weeks.`,
        },
      ],
    },
    {
      title: `Differential Diagnosis`,
      content: `Intussusception overlaps clinically with many common childhood illnesses. The single most dangerous error in our setting is to label an infant with colic, vomiting and bloody mucoid stool as having gastroenteritis or dysentery and send the child home.`,
      subsections: [
        {
          title: `Conditions to distinguish`,
          content: `| Condition | Points in favour | Points against intussusception |
|---|---|---|
| Acute gastroenteritis | Fever, large watery stools, often other cases at home | Profuse watery diarrhoea rather than small mucoid stools; no paroxysms with pallor; no mass |
| Bacillary or amoebic dysentery | Fever, tenesmus, frequent small bloody stools | Older child; toxic but without paroxysmal colic or mass; stool microscopy positive |
| Infantile colic | Crying in the evening in a young infant | Child well between episodes, feeding and thriving, no vomiting or blood, age under about four months |
| Malrotation with volvulus | Bilious vomiting, often neonate or young infant | Bilious vomiting is early and dominant; upper GI contrast shows abnormal duodenojejunal flexure |
| Strangulated inguinal hernia | Irreducible groin swelling | Examine the groins in every vomiting infant |
| Acute appendicitis | Older child, periumbilical then right iliac fossa pain, fever | Rare under two years, but perforates early when it does occur |
| Henoch–Schönlein purpura | Purpura, arthralgia, abdominal pain, haematuria | Can coexist: ultrasound is needed if pain is severe or vomiting occurs |
| Meckel's diverticulum bleeding | Painless, large-volume rectal bleeding | Painless, bright or maroon blood without obstruction |
| Necrotising enterocolitis | Preterm neonate, feed intolerance, distension | Pneumatosis on radiograph; neonatal intensive care context |
| Meningitis, sepsis, cerebral malaria | Lethargy, fever, seizures | Consider intussusception in the lethargic infant with any abdominal feature |
| Adhesive obstruction | Previous laparotomy | History of surgery; generally no redcurrant jelly stool |`,
        },
      ],
    },
    {
      title: `Investigations`,
      content: `Investigations confirm the diagnosis, assess the child's physiological state and select the treatment. They must never delay resuscitation, and in a shocked child with peritonitis they must not delay surgery.`,
      subsections: [
        {
          title: `Ultrasound: the investigation of choice`,
          content: `Abdominal ultrasound performed by an experienced operator has a sensitivity and specificity close to 100% for ileocolic intussusception. It involves no radiation, can be done at the bedside, and often shows the cause and the predictors of failed reduction. A high-frequency linear probe is swept systematically along the colon from the right iliac fossa to the rectum.

**Diagnostic signs**:
- **Target (doughnut) sign** on transverse section: concentric alternating hypoechoic and echogenic rings, usually 3–5 cm in diameter, most often in the right upper quadrant or beneath the liver.
- **Pseudokidney (sandwich) sign** on longitudinal section: the layered bowel with its echogenic mesentery resembles a kidney.
- **Crescent-in-doughnut sign**: the echogenic mesenteric fat carried into the intussusception, seen as a crescent within the target.

**Features that help decide treatment**:
- **Doppler flow**: absent blood flow in the intussusceptum suggests ischaemia and a lower chance of successful reduction, although it does not by itself forbid an attempt in a stable child.
- **Trapped fluid** between the layers and **enlarged lymph nodes** within the intussusception are associated with lower success.
- **Free fluid**: a small amount is common; large or echogenic free fluid suggests perforation or necrosis.
- **Lead point**: a cystic lesion (duplication cyst, Meckel's), a solid mass (lymphoma, polyp) or thickened bowel wall.
- **Small bowel intussusception**: short (usually under about 3.5 cm long), small diameter (under about 2.5 cm), with preserved peristalsis and no lead point; such transient intussusceptions usually resolve and need only repeat scanning or observation.

Ultrasound is also used to guide hydrostatic saline reduction and to confirm complete reduction afterwards.`,
        },
        {
          title: `Plain abdominal radiograph`,
          content: `The plain film is neither sensitive nor specific and is not required to make the diagnosis when ultrasound is available. Its main roles are to show obstruction and to exclude free gas before an enema when perforation is suspected.

Possible findings:
- A soft tissue mass, often in the right upper quadrant, sometimes with a meniscus or **crescent sign** of gas outlining the apex.
- A paucity of gas in the right lower quadrant, with no visible caecal gas or faeces.
- The **target sign** on radiograph: two concentric fat-density rings over the right kidney (uncommonly seen).
- Dilated small bowel loops with air–fluid levels in established obstruction.
- **Free intraperitoneal gas**: Rigler's sign (both sides of the bowel wall visible), the football sign on a supine film, or gas under the diaphragm on an erect or decubitus film. This is an absolute contraindication to enema and an indication for laparotomy.

A normal plain film does not exclude intussusception.`,
        },
        {
          title: `Contrast enema and other imaging`,
          content: `- **Contrast enema (air or liquid)** under fluoroscopy is both diagnostic and therapeutic. Air shows a soft tissue mass outlined by gas; barium or water-soluble contrast shows the **meniscus** or **claw sign** at the apex and the **coiled-spring sign** as contrast enters between the layers.
- **CT** is not routinely needed in children. It is useful in older children or adults where a lead point or malignancy is suspected, or where the diagnosis is unclear; it shows the target appearance and mesenteric vessels within the mass.
- **Ultrasound of the groins, chest radiograph and others** are used as the clinical picture suggests.`,
        },
        {
          title: `Laboratory tests`,
          content: `No blood test confirms intussusception. Tests guide resuscitation and preparation for possible surgery:

- **Full blood count**: haemoglobin (anaemia from bleeding or chronic disease), white cell count (raised in ischaemia or sepsis, non-specific).
- **Urea, electrolytes and creatinine**: hypokalaemia and dehydration after vomiting; renal impairment in shock.
- **Blood glucose**: hypoglycaemia is common in sick infants who have been vomiting and starving.
- **Blood gas and lactate** where available: metabolic acidosis and raised lactate suggest hypoperfusion or bowel ischaemia.
- **Group and crossmatch**: before any enema (in case perforation leads to surgery) and before laparotomy.
- **Malaria parasite test** in febrile children in endemic areas, remembering that a positive film does not explain abdominal colic and bloody stool.
- **Stool microscopy** only if dysentery remains a serious alternative; it must not delay imaging.`,
        },
      ],
    },
    {
      title: `Initial Assessment and Resuscitation`,
      content: `Every child with suspected intussusception is managed as a surgical emergency from the moment of suspicion. The surgical team should be informed at the same time that imaging is requested, because the radiological and surgical decisions are joint ones.`,
      subsections: [
        {
          title: `Immediate steps`,
          content: `1. Assess airway, breathing, circulation, disability and exposure. Give oxygen if the child is shocked or hypoxic.
2. Secure intravenous access (or intraosseous access if venous access fails in a shocked child) and take blood for the tests above, including glucose and crossmatch.
3. Correct shock with an isotonic crystalloid bolus (0.9% sodium chloride or Ringer's lactate), commonly 10–20 mL/kg over 10–20 minutes, repeated after reassessment. In severely malnourished children follow the WHO guidance, which uses smaller, slower volumes and careful monitoring because of the risk of heart failure.
4. Pass a nasogastric tube on free drainage if the child is vomiting, distended or going for surgery.
5. Keep the child nil by mouth and give maintenance fluid with glucose (for example by the Holliday–Segar 4-2-1 rule), adding replacement of nasogastric losses and potassium once urine output is established.
6. Insert a urinary catheter or measure nappy weights in the shocked child; aim for a urine output of at least 1 mL/kg/hour.
7. Provide analgesia: an infant in pain is not "masking" signs that matter, and analgesia makes ultrasound and enema easier. Intravenous paracetamol (15 mg/kg for children over 10 kg; 10 mg/kg for infants up to 10 kg, with lower doses in neonates) and titrated intravenous morphine (commonly 50–100 micrograms/kg, using lower doses and close monitoring in young infants) are standard.
8. Give antibiotics if there is fever, peritonism, shock or a long history, and always before surgery. A common regimen is intravenous ceftriaxone 50 mg/kg once daily with metronidazole 7.5 mg/kg 8-hourly; practice for routine antibiotic cover before uncomplicated enema reduction varies between units.
9. Keep the infant warm, especially during transfer and in the radiology suite.`,
        },
        {
          title: `Deciding the pathway`,
          content: `After resuscitation the team decides between non-operative reduction and operation:

| Finding | Pathway |
|---|---|
| Stable, ileocolic intussusception, no peritonitis or free gas | Enema reduction (air, barium or saline) |
| Shock that does not respond to resuscitation | Laparotomy after resuscitation |
| Peritonitis or free intraperitoneal gas | Laparotomy |
| Prolapsed intussusception through the anus, or a very long history with a sick child | Laparotomy in most units |
| Known pathological lead point or small bowel intussusception that persists | Surgery (open or laparoscopic) |
| Failed enema reduction | Repeat delayed enema if partial and stable, otherwise surgery |
| Transient small bowel intussusception, child well | Observe and repeat ultrasound |

A long history, rectal bleeding, small bowel obstruction on radiograph and young age all reduce the success of enema reduction, but none of them alone is an absolute contraindication in a child who is stable and has no peritonitis. The key contraindications are peritonitis, perforation and unresponsive shock.`,
        },
      ],
    },
    {
      title: `Non-operative Reduction`,
      content: `Enema reduction is the first-line treatment for the stable child with ileocolic intussusception. It avoids laparotomy, shortens hospital stay and has very low mortality. Success rates in experienced centres are high, commonly 80–90% with air, somewhat lower with liquid contrast, and much lower in late presenters. A systematic review for the American Pediatric Surgical Association (Kelley-Quon and colleagues, 2021) supports enema reduction as first-line care, repeated delayed attempts when the first is partially successful, and outpatient or short-stay management after successful reduction in selected children.`,
      subsections: [
        {
          title: `Indications and contraindications`,
          content: `**Indications**: a confirmed ileocolic (or ileo-ileocolic) intussusception in a child who is haemodynamically stable after resuscitation.

**Absolute contraindications**:
- Peritonitis.
- Free intraperitoneal gas (perforation).
- Shock that has not responded to resuscitation.

**Relative contraindications (unit policy varies)**:
- Prolapse of the intussusception through the anus.
- A very long history with a sick child.
- A known pathological lead point.
- Neonates, or small bowel intussusception (usually not reducible by enema).

Before starting, the surgeon should have seen the child, consent should cover the possibility of perforation and emergency surgery, an intravenous line must be running, blood must be grouped and crossmatched, and a theatre must be available. A wide-bore cannula for needle decompression must be in the room for air enema.`,
        },
        {
          title: `Pneumatic (air) reduction`,
          content: `Air enema under fluoroscopy is the preferred method in many centres. A meta-analysis by Sadigh and colleagues (2015) found air enema more successful than liquid enema.

**Technique**:
1. The child lies prone or supine; a lubricated catheter (often a balloon catheter or a catheter sealed with tape and the buttocks held together) is inserted into the rectum.
2. Air is insufflated through a manometer-controlled device. Typical maximum resting pressures are 80–120 mmHg; many protocols set a ceiling of 120 mmHg.
3. The mass is followed fluoroscopically as it is pushed back to the caecum.
4. **Successful reduction** is confirmed when air passes freely into multiple loops of distal small bowel and the mass disappears. Persistence of a mass at the caecum may be an oedematous ileocaecal valve rather than residual intussusception; ultrasound helps to decide.
5. A common convention is up to three attempts of about three minutes each, but protocols vary and the limits are set by unit policy.

**Advantages**: quicker, cleaner, higher success, lower radiation dose than barium, and air in the peritoneum after perforation is less harmful than barium with faeces.

**Main hazard**: perforation, which with air can produce a **tension pneumoperitoneum**. The abdomen suddenly distends and becomes tympanitic, the child becomes apnoeic or bradycardic, and cardiac output falls. The treatment is immediate needle decompression with a wide-bore cannula inserted in the midline (just above or below the umbilicus), followed by resuscitation and laparotomy.`,
        },
        {
          title: `Hydrostatic (liquid) reduction`,
          content: `**Fluoroscopic contrast enema**: dilute barium or water-soluble contrast flows by gravity from a reservoir. The traditional teaching is the **rule of threes**: the reservoir no higher than about three feet (about one metre) above the table, up to three attempts, each lasting about three minutes. Water-soluble contrast is now generally preferred to barium, because barium peritonitis after perforation is severe.

**Ultrasound-guided saline (hydrostatic) reduction**: warm normal saline is run by gravity or pump through a rectal catheter while the operator watches the intussusception on ultrasound. The mass is seen to move back towards the caecum and then disappear, with fluid then seen flooding the terminal ileum. A swollen ileocaecal valve often remains visible afterwards and must not be mistaken for residual intussusception. It uses no ionising radiation, needs only an ultrasound machine, a Foley catheter and saline, and has success rates comparable to fluoroscopic methods in experienced hands. It is particularly suited to centres without fluoroscopy and is increasingly used in Nigeria and other low- and middle-income countries.

The steps of ultrasound-guided saline reduction, as used in published low- and middle-income country series, are summarised in the next subsection.

Whichever method is used, the radiologist and the surgeon must agree before starting what will count as success, what the pressure or height limit is, and when to stop.`,
        },
        {
          title: `Ultrasound-guided saline reduction: the steps`,
          content: `This method is the one most likely to be available in a Nigerian hospital without fluoroscopy, so the house officer and junior resident should know how it is done. Protocols differ between centres; the outline below is a typical one and the limits are set by unit policy.

1. Confirm the diagnosis on ultrasound, record the position and size of the mass, look for a lead point, and check for large or echogenic free fluid. Confirm that the child is resuscitated, has had analgesia, and that the surgeon has agreed and theatre is available.
2. Insert a lubricated Foley catheter into the rectum, inflate the balloon gently (or rely on taping and holding the buttocks together), and connect it to a reservoir of warm normal saline through an infusion set.
3. Raise the reservoir to the height in the unit protocol (published protocols commonly use about 80–120 cm above the table) or use a pump with a pressure gauge.
4. Follow the column of saline along the colon to the apex with the probe, and watch the apex move back towards the caecum.
5. Success is shown when the mass disappears, the ileocaecal valve is seen and saline floods freely into several loops of terminal ileum. A residual swollen valve is not a failure.
6. If the mass stops moving, allow the reservoir to drain, rest the child for a few minutes and try again, within the number of attempts and total time set by the protocol.
7. Stop at once and call the surgeon if the abdomen distends suddenly, the child deteriorates, or free fluid increases rapidly, which suggests perforation.
8. After success, drain the saline, remove the catheter and rescan the right lower quadrant to confirm that no residual mass remains.

**Advantages in our setting**: no radiation, cheap equipment, the same operator diagnoses and reduces, and the whole colon can be watched in real time. **Limitations**: it depends on operator experience, it is harder in a distended abdomen with much gas, and perforation with saline produces fluid rather than gas, which is less dramatic but still needs urgent laparotomy.`,
        },
        {
          title: `Sedation, delayed repeat and after reduction`,
          content: `- **Sedation**: practice differs. Some units use sedation to improve comfort and cooperation; others avoid it because the infant's straining (a Valsalva effect) may protect the bowel against high intraluminal pressure. Adequate analgesia should always be given.
- **Delayed repeat enema**: if the first attempt achieves partial reduction (the mass moves back but does not fully reduce) and the child remains stable without peritonitis, a repeat attempt after an interval (commonly 30 minutes to a few hours) succeeds in a useful proportion of children. The oedema at the apex settles and the venous congestion improves. This is now standard in many centres and can spare a laparotomy.
- **After successful reduction**: observe for a few hours to 24 hours, depending on unit policy and the child's condition. Start oral fluids when the child is comfortable and passing stool. Watch for fever, recurrent colic, distension or rectal bleeding that may indicate recurrence or delayed perforation. Ultrasound can confirm reduction if there is doubt.
- **Parents** must be told about the risk of recurrence (around one in ten after enema reduction) and to return urgently if the symptoms recur, particularly in the first few days.`,
        },
        {
          title: `Complications of enema reduction`,
          content: `| Complication | Recognition | Management |
|---|---|---|
| Perforation (commonly quoted under 1%) | Sudden extraluminal gas or contrast, abdominal distension, deterioration | Stop; needle decompression if tension pneumoperitoneum; resuscitate; antibiotics; urgent laparotomy |
| Tension pneumoperitoneum | Rapidly distending tympanitic abdomen, apnoea, bradycardia | Immediate midline wide-bore needle decompression, then laparotomy |
| Incomplete reduction | Persistent mass, no reflux into ileum | Delayed repeat if stable, or surgery |
| Reduction of necrotic bowel | Later fever, peritonitis, ongoing bleeding | Laparotomy and resection |
| Missed lead point | Recurrence, filling defect | Further imaging; surgery |
| Recurrence | Return of symptoms, ultrasound | Repeat enema in most cases |
| Vasovagal and respiratory events | Bradycardia, desaturation | Monitoring, airway support |

Perforation is more likely in young infants, those with long histories and those with signs of ischaemia, and it usually occurs in already damaged bowel, often the transverse colon.`,
        },
      ],
    },
    {
      title: `Operative Management`,
      content: `Surgery remains essential: it is the treatment for the child who cannot safely have an enema, for failed enema reduction, for perforation, for a pathological lead point, and for most small bowel and neonatal intussusceptions. In much of Nigeria, because of late presentation and limited access to fluoroscopy, it is still the commonest treatment.`,
      subsections: [
        {
          title: `Indications for surgery`,
          content: `- Peritonitis, free intraperitoneal gas, or perforation during enema.
- Shock that does not respond to resuscitation.
- Failed or incomplete enema reduction after a reasonable attempt (including a delayed repeat when appropriate).
- Prolapse of the intussusception through the anus, in most units.
- A suspected or confirmed pathological lead point.
- Persistent small bowel intussusception causing symptoms, and postoperative intussusception.
- Recurrent intussusception after more than one enema reduction, especially in an older child (to look for a lead point).
- No access to safe enema reduction.`,
        },
        {
          title: `Preparation and incision`,
          content: `Preoperative preparation follows the resuscitation steps above: correction of shock and electrolyte deficits, nasogastric decompression, antibiotics, warmed fluids and blood available. The anaesthetist plans a rapid sequence induction because of the full stomach.

The usual incision for open reduction in a child is a **right transverse incision**, either just above or just below the umbilicus or in the right lower quadrant, extended as needed. A transverse incision gives good access in infants, whose abdomen is wider than it is long, and heals well. In a very sick child with peritonitis, or where the diagnosis is in doubt, a more generous transverse or midline incision may be used.`,
        },
        {
          title: `Open reduction: technique`,
          content: `1. Enter the peritoneum and note the character of any fluid (clear, blood-stained, turbid or faeculent) and send it for culture.
2. Find the mass, usually in the transverse or ascending colon, and deliver it gently into the wound.
3. Reduce the intussusception by **retrograde pressure on the apex**: squeeze the bowel just distal to the apex between the fingers and thumb and push the intussusceptum back proximally, as one squeezes toothpaste out of a tube. **Do not pull** the intussusceptum out by traction on the proximal bowel, which tears the oedematous intussuscipiens.
4. Be patient. The last part, reducing the ileum back through the ileocaecal valve, is the hardest; warm packs and steady pressure for several minutes allow oedema to settle.
5. Once reduced, inspect the whole intussusception for **viability**: colour, peristalsis, mesenteric pulsation and bleeding from cut edges. The terminal ileum is often grossly oedematous, haemorrhagic and darkened but recovers when wrapped in warm saline-soaked packs for 5–10 minutes.
6. Look for a **lead point**: palpate the ileum and caecum for a Meckel's diverticulum, polyp, mass or thickening.
7. If bowel is non-viable, perforated or the intussusception is irreducible, perform a **resection** (usually a limited ileocolic or right hemicolectomy-type resection) with primary end-to-end anastomosis in most children. A stoma is reserved for the child in extremis, with gross contamination or with doubtful viability of the remaining bowel.
8. Serosal tears from reduction are repaired with fine absorbable sutures; deep tears or seromuscular stripping may require resection.
9. Many surgeons perform an **appendicectomy** during open reduction, particularly if the appendix is congested or involved, and to avoid later diagnostic confusion with the right-sided scar. Practice varies and it is not mandatory.
10. Fixation of the terminal ileum or caecum (ileopexy or caecopexy) has not been shown to prevent recurrence and is not recommended.
11. Close the abdomen in layers; wash out the peritoneum if contaminated.`,
        },
        {
          title: `Laparoscopic reduction`,
          content: `Laparoscopy is increasingly used in stable children after failed enema reduction. It confirms whether the intussusception is still present (some have reduced spontaneously or under anaesthesia), allows reduction using atraumatic graspers with a combination of gentle traction on the ileum and compression of the colon at the apex, and allows inspection for a lead point. Conversion to open surgery is needed when reduction fails, when bowel is non-viable, or when a lesion needs resection, which can then be done through a small extended umbilical or right-sided incision.

Laparoscopy needs equipment, paediatric instruments and skill, and is not appropriate for a shocked or peritonitic child. In most Nigerian centres open reduction remains the standard.`,
        },
        {
          title: `Postoperative care`,
          content: `- Continue intravenous fluids and nasogastric drainage until ileus resolves; start feeds when bowel sounds return and aspirates fall, usually within one to three days after simple reduction.
- Continue antibiotics for three to five days or longer if there was resection, perforation or contamination; give a single prophylactic dose only after uncomplicated reduction with viable bowel, according to unit policy.
- Provide regular analgesia, initially intravenous, then oral.
- Monitor temperature, wound and abdomen daily for wound infection, collections, anastomotic leak and recurrent obstruction.
- Send any resected bowel or lead point for histology, especially in an older child, where lymphoma must be excluded.
- Counsel parents on recurrence (lower after surgery, roughly 1–4%) and on later adhesive obstruction.`,
        },
      ],
    },
    {
      title: `Complications, Recurrence and Prognosis`,
      content: `The outcome of intussusception depends above all on the duration of symptoms before treatment and on the quality of resuscitation. Early, idiopathic intussusception treated by enema has an excellent prognosis; late disease with gangrene and sepsis can be fatal.`,
      subsections: [
        {
          title: `Complications of the disease and its treatment`,
          content: `| Category | Complication |
|---|---|
| Disease | Hypovolaemic shock, electrolyte disturbance, hypoglycaemia, bowel gangrene, perforation, peritonitis, septic shock, death |
| Enema reduction | Perforation, tension pneumoperitoneum, incomplete reduction, recurrence, missed lead point |
| Operation | Wound infection and dehiscence, intra-abdominal abscess, anastomotic leak, prolonged ileus, adhesive small bowel obstruction, incisional hernia |
| After resection | Short bowel syndrome (rare; with extensive resection), diarrhoea after ileocaecal resection, vitamin B12 malabsorption if long ileal resection |
| Late | Recurrence, adhesive obstruction, the diagnosis of a lead point lesion such as lymphoma |

Wound infection is the commonest postoperative complication in our setting and is more frequent after resection and contamination.`,
        },
        {
          title: `Recurrence`,
          content: `- Recurrence after enema reduction occurs in roughly 10% of children (reported ranges are wider), and after operative reduction in roughly 1–4%. Recurrence after resection is rare.
- Most recurrences occur within the first few days, but some occur weeks or months later.
- Most recurrences are still idiopathic and can be treated by repeat enema reduction, which has a success rate similar to the first attempt.
- After two or more recurrences, or with any recurrence in an older child, a pathological lead point must be sought, by careful ultrasound and if necessary contrast studies, laparoscopy or laparotomy.
- Steroids and other drugs to prevent recurrence are not part of standard practice.`,
        },
        {
          title: `Prognosis and the effect of delay`,
          content: `With early diagnosis and enema reduction the mortality in high-income settings is very low, well under 1%. The factors associated with poor outcome are consistent across studies:

- Long duration of symptoms before treatment.
- Presentation in shock or with peritonitis.
- Need for bowel resection.
- Young age and malnutrition.
- Delayed or inadequate resuscitation, and delayed access to theatre.
- Postoperative sepsis.

Nigerian and other African series report much higher rates of resection and mortality, largely because of delay. Improving outcomes therefore depends as much on community and primary care awareness, rapid referral and efficient emergency surgical services as on technical skill in theatre.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Intussusception outside the typical infant age group, or in particular clinical settings, behaves differently and needs a different approach.`,
      subsections: [
        {
          title: `Neonates and young infants`,
          content: `Intussusception in the first month is rare. It may present with distension, feed intolerance, bilious vomiting and rectal bleeding, and in preterm babies is easily mistaken for necrotising enterocolitis. A pathological lead point (duplication cyst, Meckel's diverticulum) is more common. **Prenatal intussusception** is one recognised cause of jejunal and ileal atresia, the intussuscepted segment infarcting and resorbing before birth. Neonatal intussusception is usually treated surgically, and enema reduction is approached with great caution if at all.

Infants under three months also have a higher chance of a lead point and a lower threshold for operative exploration.`,
        },
        {
          title: `Older children and lead points`,
          content: `In a child over about five years with intussusception, a pathological lead point should be assumed until excluded. Important causes are Meckel's diverticulum, polyps (including Peutz–Jeghers syndrome) and lymphoma. In Africa, abdominal **Burkitt lymphoma** can present with intussusception, often with an ileocaecal mass, weight loss and other abdominal masses. Enema reduction may still be attempted if the child is stable, but a filling defect or residual mass needs further imaging or surgery, and any resected tissue needs histology. A diagnosis of lymphoma changes the management completely, so that oncology review is required.`,
        },
        {
          title: `Postoperative intussusception`,
          content: `Postoperative intussusception typically develops within the first two weeks after abdominal or retroperitoneal surgery (for example, nephrectomy for Wilms tumour, or major bowel surgery), and is usually ileoileal or jejunojejunal. It presents as small bowel obstruction after an initial return of bowel function, and is easily attributed to prolonged ileus or adhesions. Bloody stools and a mass are uncommon. Ultrasound may show the intussusception. Treatment is usually surgical reduction, as enema rarely reaches it. Proposed mechanisms include disordered peristalsis, prolonged handling of bowel and suture lines or tubes acting as lead points.`,
        },
        {
          title: `Henoch–Schönlein purpura and cystic fibrosis`,
          content: `**Henoch–Schönlein purpura (IgA vasculitis)** commonly causes abdominal pain from bowel wall oedema and haemorrhage. Intramural haematoma can act as a lead point for intussusception, which is most often ileoileal and therefore usually not reducible by enema. Severe or persistent pain, vomiting or a mass in a child with purpura needs ultrasound; small bowel intussusception may be managed conservatively if transient, but persistent obstruction needs surgery.

**Cystic fibrosis** is uncommon in Nigeria but should be remembered: inspissated stool in the terminal ileum can act as a lead point, and intussusception may occur in older children and adolescents, sometimes with recurrent episodes. Distal intestinal obstruction syndrome is the main differential.`,
        },
        {
          title: `Adult intussusception: a contrast`,
          content: `Intussusception in adults is uncommon and accounts for only a small proportion of adult bowel obstruction. It differs from the paediatric disease in almost every respect:

| Feature | Children | Adults |
|---|---|---|
| Cause | Mostly idiopathic | Pathological lead point in about 90% |
| Malignancy | Rare (lymphoma in older children) | Common in colonic intussusception; less common but significant in small bowel |
| Presentation | Acute, colic, vomiting, bleeding | Often subacute or chronic intermittent pain and partial obstruction |
| Diagnosis | Ultrasound | CT |
| Treatment | Enema reduction first-line | Resection; reduction of colonic intussusception before resection is generally avoided because of the malignancy risk |

The pregnant woman with intussusception is rare; she should be managed as an adult with a likely lead point, with imaging chosen to minimise fetal radiation and surgery as indicated. This lecture focuses on the paediatric disease; adult intussusception is covered with adult intestinal obstruction.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the excess deaths from intussusception in Africa happen before the child reaches a surgeon or because the system cannot deliver timely care. The surgeon working in a Nigerian teaching or general hospital should think about the whole pathway, not only the operation.`,
      subsections: [
        {
          title: `Earlier recognition and referral`,
          content: `- Teach that **paroxysmal crying with pallor in a previously well infant** is intussusception until proven otherwise, whether or not there is blood in the stool.
- Teach that **bloody mucoid stool in an infant** under two years should never be treated as dysentery without considering intussusception, particularly when there is vomiting or colic.
- Primary care workers, nurses, community health extension workers and patent medicine vendors are the first contact for many families. Simple messages about referral criteria (inconsolable episodic crying, bilious vomiting, blood in the stool, a distended abdomen or a lethargic infant) save bowel.
- Referral should be accompanied by intravenous access and fluids where possible, nasogastric decompression if vomiting, a written note of the time of onset, and a phone call to the receiving team.`,
        },
        {
          title: `Making the most of available resources`,
          content: `- **Ultrasound** is widely available in Nigerian hospitals and is the key investigation. Every surgical and radiology trainee should learn to recognise a target sign. Point-of-care ultrasound by trained surgeons and emergency physicians is a reasonable approach where formal radiology is delayed.
- **Ultrasound-guided saline reduction** needs no fluoroscopy and is a cheap, radiation-free alternative that suits our setting, provided that theatre and a surgeon are immediately available if perforation occurs.
- **Where no safe reduction service exists**, early laparotomy is the correct and safe treatment; it is better to operate early on a child with viable bowel than to transfer a deteriorating child for an enema.
- **Theatre access**: intussusception should be categorised as an urgent case on the emergency list, not left until the end of the day. The longer the wait, the more likely a resection.
- **Blood and fluids**: ensure crossmatched blood, warmed fluids and paediatric equipment, and use a paediatric early warning chart after surgery.`,
        },
        {
          title: `Counselling and consent`,
          content: `Parents should be told, in language they understand, what intussusception is, what the options are, the likelihood that an enema will work, the risk of perforation and of conversion to surgery, and the possibility of resection or a stoma in late cases. In our setting families may be worried about cost; the discussion should be honest about the much greater cost and risk of delay. Consent for enema reduction should include consent for laparotomy if it becomes necessary. Recurrence and the signs that should bring them back urgently must be explained before discharge.`,
        },
        {
          title: `A practical management algorithm`,
          content: `1. Suspect intussusception in any infant or young child with episodic colic, pallor, vomiting, bloody stool, a mass or unexplained lethargy.
2. Resuscitate: airway, oxygen if needed, intravenous access, fluid bolus for shock, glucose check, analgesia, nasogastric tube if vomiting, nil by mouth.
3. Inform the surgical team and request urgent abdominal ultrasound.
4. If ultrasound shows a transient short small bowel intussusception in a well child, observe and rescan.
5. If ultrasound confirms ileocolic intussusception and the child has peritonitis, free gas or unresponsive shock, proceed to laparotomy after resuscitation.
6. If the child is stable with no contraindication, attempt enema reduction (air, contrast or ultrasound-guided saline) with the surgeon aware and theatre available.
7. If reduction is complete, observe, feed and discharge with recurrence advice.
8. If reduction is partial and the child stable, consider a delayed repeat attempt; otherwise, or if reduction fails, proceed to operative reduction.
9. At operation reduce by retrograde pressure, assess viability, resect non-viable bowel or a lead point with primary anastomosis, and send tissue for histology.
10. Look for a lead point in children under three months, over five years, with recurrent episodes or with small bowel intussusception.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Intussusception is the invagination of a proximal segment of bowel (the intussusceptum) into the adjacent distal segment (the intussuscipiens); in children it is usually ileocolic and idiopathic.`,
    `It is the commonest cause of intestinal obstruction between about three months and three years, with a peak between four and nine months and a male predominance.`,
    `Idiopathic intussusception is thought to start at hypertrophied Peyer's patches in the terminal ileum after viral infection; a pathological lead point is more likely under three months, over five years and in recurrent or small bowel cases.`,
    `Mesenteric compression causes venous congestion, then mucosal bleeding (redcurrant jelly stool), arterial compromise, gangrene and perforation, so delay directly worsens outcome.`,
    `The classic triad of colicky pain, a sausage-shaped mass and redcurrant jelly stool is present in only a minority; episodic screaming with pallor in a well infant is the key history.`,
    `A lethargic or apparently encephalopathic infant may have intussusception with few abdominal signs; include abdominal ultrasound in the work-up.`,
    `Ultrasound is the investigation of choice, with near-perfect accuracy in skilled hands; it shows the target and pseudokidney signs and predictors of failed reduction.`,
    `Resuscitation with isotonic fluid, analgesia, nasogastric decompression and antibiotics when indicated precedes any reduction attempt.`,
    `Enema reduction (air, contrast or ultrasound-guided saline) is first-line in the stable child; peritonitis, free gas and unresponsive shock are absolute contraindications.`,
    `Perforation during air enema can cause tension pneumoperitoneum, treated by immediate midline needle decompression followed by laparotomy.`,
    `At operation the intussusception is reduced by squeezing the apex back proximally, never by pulling; non-viable bowel or a lead point is resected with primary anastomosis.`,
    `Recurrence is about one in ten after enema reduction and lower after surgery; most recurrences are idiopathic and can be reduced again by enema.`,
    `In Nigeria, late presentation drives high rates of laparotomy, resection and death; early recognition and rapid referral are the most effective interventions.`,
  ],

  examTips: [
    `When describing the pathophysiology, follow the sequence: lead point, invagination, mesenteric compression, venous congestion, mucosal bleeding, arterial compromise, gangrene and perforation. Examiners reward the logical link between each stage and a clinical sign.`,
    `Always state that the classic triad is present in a minority of cases and that the absence of blood in the stool does not exclude intussusception.`,
    `In a management question, list resuscitation first, then imaging, then the decision between enema and surgery with the absolute contraindications to enema stated clearly.`,
    `Know the ultrasound signs by name (target or doughnut, pseudokidney or sandwich, crescent-in-doughnut) and the plain radiograph signs of perforation (Rigler's sign, football sign).`,
    `Describe operative reduction as "milking the apex back proximally" and say explicitly that the intussusceptum is not pulled; mention viability assessment with warm packs and resection with primary anastomosis.`,
    `For the WACS and NPMCN Part I examinations, be ready to contrast paediatric and adult intussusception, and to discuss why outcomes in Nigeria differ from those in high-income countries.`,
    `In an OSCE with a parent, take the time of onset, the pattern of crying, vomiting (bilious or not), stool changes, prior treatment and vaccination history, then explain the plan and consent for possible surgery.`,
  ],

  clinicalPearls: [
    `Ask the mother to imitate what the baby does during an attack: sudden screaming, legs drawn up and pallor, followed by quiet or sleep, is far more telling than any single sign.`,
    `Feel for the mass between spasms and before the abdomen distends; it is usually higher than expected, in the right upper quadrant or under the liver.`,
    `A rectal examination with the little finger may reveal blood and mucus that the parents have not noticed, and turns a possible diagnosis into a probable one.`,
    `When an infant with "dysentery" has vomiting and is pale between bouts of crying, scan the abdomen before giving the antibiotics.`,
    `The ileum is often purple and oedematous after open reduction; wrap it in warm wet packs and wait several minutes before deciding it is dead.`,
    `If the enema reduction is partial and the child is well, a second attempt after a short wait often succeeds and spares a laparotomy.`,
    `Keep a wide-bore cannula ready in the room for every air enema; tension pneumoperitoneum is rare but kills within minutes if not decompressed.`,
    `In a child over five with intussusception, think of Burkitt lymphoma and Meckel's diverticulum, and send any resected tissue for histology.`,
  ],

  commonMistakes: [
    `Diagnosing gastroenteritis or dysentery in an infant with colic, vomiting and bloody mucoid stool, and sending the child home or treating with antibiotics alone.`,
    `Waiting for redcurrant jelly stool or a palpable mass before considering the diagnosis, when these are late signs.`,
    `Sending a shocked, unresuscitated infant to radiology for an enema, or attempting enema reduction in a child with peritonitis or free gas.`,
    `Pulling on the proximal bowel to reduce the intussusception at operation, tearing the intussuscipiens, instead of squeezing the apex back.`,
    `Resecting oedematous, dusky bowel too quickly without allowing time for recovery with warm packs, or, conversely, leaving non-viable bowel.`,
    `Failing to look for a pathological lead point in an older child, a young infant or recurrent intussusception, and missing a lymphoma.`,
    `Discharging a child after reduction without explaining the risk and signs of recurrence.`,
    `Delaying a child with intussusception on the emergency theatre list behind less urgent cases.`,
  ],

  references: [
    `Holcomb GW III, Murphy JP, St Peter SD, eds. Holcomb and Ashcraft's Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020. Chapter on intussusception.`,
    `Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, eds. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011. Chapter on intussusception.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Kelley-Quon LI, Arthur LG, Williams RF, et al. Management of intussusception in children: a systematic review. Journal of Pediatric Surgery. 2021;56(3):587–596.`,
    `Bines JE, Kohl KS, Forster J, et al. Acute intussusception in infants and children as an adverse event following immunization: case definition and guidelines of data collection, analysis, and presentation. Vaccine. 2004;22(5–6):569–574.`,
    `Tate JE, Mwenda JM, Armah G, et al. Evaluation of intussusception after monovalent rotavirus vaccination in Africa. New England Journal of Medicine. 2018;378(16):1521–1528.`,
    `Jiang J, Jiang B, Parashar U, Nguyen T, Bines J, Patel MM. Childhood intussusception: a literature review. PLoS One. 2013;8(7):e68482.`,
    `Sadigh G, Zou KH, Razavi SA, Khan R, Applegate KE. Meta-analysis of air versus liquid enema for intussusception reduction in children. American Journal of Roentgenology. 2015;205(5):W542–W549.`,
    `Applegate KE. Intussusception in children: evidence-based diagnosis and treatment. Pediatric Radiology. 2009;39(Suppl 2):S140–S143.`,
    `Ekenze SO, Mgbor SO. Childhood intussusception: the implications of delayed presentation. African Journal of Paediatric Surgery. 2010.`,
    `World Health Organization. Rotavirus vaccines: WHO position paper, July 2021. Weekly Epidemiological Record. 2021;96(28):301–320.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 7-month-old boy is brought to the children's emergency room with 14 hours of episodes in which he screams, draws up his legs and turns pale, settling for 15–20 minutes between attacks. He has vomited twice, non-bilious. He has passed one normal stool. He is alert, heart rate 140 per minute, capillary refill 2 seconds; the abdomen is soft with no definite mass. What is the most appropriate next step?`,
      options: [
        `Discharge with oral rehydration and advise return if blood appears in the stool`,
        `Give an antispasmodic and observe on the ward for 24 hours`,
        `Arrange urgent abdominal ultrasound and inform the surgical team`,
        `Request a plain erect abdominal radiograph and stool microscopy`,
        `Proceed directly to diagnostic laparotomy`,
      ],
      correctAnswer: 2,
      explanation: `Episodic screaming with pallor in a previously well infant is intussusception until proven otherwise, even without a mass or blood, because the classic triad is present in a minority and blood is a late sign. Ultrasound is the investigation of choice, accurate and radiation-free, and the surgeons should be involved early. Discharge or antispasmodics delay diagnosis while the bowel becomes ischaemic. A plain film is insensitive and stool microscopy irrelevant. Laparotomy is unnecessary in a stable child who may be cured by enema.`,
    },
    {
      id: `q2`,
      question: `A 9-month-old girl has confirmed ileocolic intussusception on ultrasound after 36 hours of symptoms. She is lethargic, heart rate 180 per minute, capillary refill 5 seconds, with a distended, diffusely tender abdomen with guarding. What is the most appropriate management?`,
      options: [
        `Resuscitate with fluid boluses, antibiotics and nasogastric decompression, then proceed to laparotomy`,
        `Attempt air enema reduction immediately at a maximum pressure of 80 mmHg`,
        `Attempt ultrasound-guided saline reduction because it avoids radiation`,
        `Give intravenous fluids and repeat the ultrasound in six hours`,
        `Proceed immediately to laparotomy without waiting for resuscitation`,
      ],
      correctAnswer: 0,
      explanation: `This child has shock and peritonitis, both contraindications to enema reduction because the bowel is probably gangrenous or perforated and an enema risks perforation and sepsis. The correct approach is rapid resuscitation (isotonic fluid boluses, antibiotics, nasogastric tube, glucose, catheter) followed by laparotomy. Air or saline enema at any pressure is unsafe here. Waiting six hours allows further deterioration. Operating on an unresuscitated, shocked infant increases anaesthetic and surgical mortality; resuscitation should be swift but not omitted.`,
    },
    {
      id: `q3`,
      question: `Which mechanism best explains the passage of redcurrant jelly stool in intussusception?`,
      options: [
        `Arterial thrombosis of the ileocolic artery producing mucosal infarction`,
        `Bleeding from ulcerated hypertrophied Peyer's patches at the lead point`,
        `Invasive bacterial colitis complicating the obstruction`,
        `Disseminated intravascular coagulation from sepsis`,
        `Venous congestion of the intussusceptum from compression of its mesentery`,
      ],
      correctAnswer: 4,
      explanation: `The mesentery of the intussusceptum is compressed at the neck, and low-pressure veins are occluded before arteries. The congested, oedematous mucosa leaks blood and mucus, which mix with stool to form redcurrant jelly stool. It therefore reflects established venous compromise and is a relatively late sign. Arterial compromise follows later and causes gangrene rather than the typical stool. Peyer's patches start the process but do not bleed significantly. Bacterial colitis and disseminated coagulation are not the mechanism.`,
    },
    {
      id: `q4`,
      question: `During an air enema reduction in a 6-month-old, the radiologist sees gas suddenly outlining the liver edge; the abdomen distends rapidly and becomes tense, and the infant becomes bradycardic with falling saturation. What is the immediate action?`,
      options: [
        `Increase the insufflation pressure to complete the reduction quickly`,
        `Insert a wide-bore cannula into the peritoneal cavity in the midline to decompress the abdomen`,
        `Intubate and ventilate the infant before taking any other action`,
        `Pass a nasogastric tube and aspirate the stomach`,
        `Transfer the infant to theatre for immediate laparotomy`,
      ],
      correctAnswer: 1,
      explanation: `This is perforation with tension pneumoperitoneum: the distended peritoneum splints the diaphragm and compresses the vena cava, causing respiratory failure and cardiovascular collapse. The life-saving step is immediate midline needle decompression with a wide-bore cannula, which is why one should be in the room for every air enema. Laparotomy follows after decompression and resuscitation. Intubation does not relieve the cause and may fail to restore output. Nasogastric aspiration does not decompress the peritoneum, and increasing pressure is dangerous.`,
    },
    {
      id: `q5`,
      question: `A 10-month-old has undergone air enema reduction of an ileocolic intussusception. The mass moved back to the caecum but persisted there, and no air entered the small bowel after three attempts. He remains well, with stable observations and a soft abdomen. What is the most appropriate next step?`,
      options: [
        `Discharge him, since the mass has reached the caecum and must be reduced`,
        `Proceed to immediate laparotomy and right hemicolectomy`,
        `Give intravenous dexamethasone to reduce bowel oedema and repeat tomorrow`,
        `Repeat the enema after an interval of 30 minutes to a few hours, keeping theatre available`,
        `Request a CT scan of the abdomen to look for a lead point before any further step`,
      ],
      correctAnswer: 3,
      explanation: `Partial reduction in a stable child without peritonitis is the classic indication for a delayed repeat enema. After an interval the oedema and venous congestion at the apex settle and a useful proportion reduce, sparing a laparotomy. Reduction is complete only when air flows freely into the ileum, so discharge is unsafe. Immediate surgery is reasonable if delay is impossible, but hemicolectomy is not indicated without non-viable bowel or a lesion. Steroids are not standard, and CT adds radiation and delay without changing management.`,
    },
    {
      id: `q6`,
      question: `At laparotomy for irreducible intussusception in an 8-month-old, the surgeon finds an ileocolic intussusception with its apex in the transverse colon. What is the correct technique for reduction?`,
      options: [
        `Squeeze the bowel just distal to the apex and push the intussusceptum back proximally`,
        `Hold the terminal ileum and apply steady traction to pull the intussusceptum out`,
        `Incise the intussuscipiens longitudinally over the apex and deliver the intussusceptum`,
        `Inject saline into the colon distal to the mass to reduce it hydrostatically`,
        `Resect the whole mass without attempting reduction`,
      ],
      correctAnswer: 0,
      explanation: `Open reduction is performed by retrograde pressure on the apex, squeezing the colon distal to it and pushing the intussusceptum back, like squeezing toothpaste from a tube. Pulling on the ileum tears the oedematous intussuscipiens and the mesentery. Incising the intussuscipiens creates an unnecessary enterotomy in obstructed bowel. Intraoperative saline injection is not the standard technique. Resection without reduction is reserved for adults or for children with obviously gangrenous or irreducible bowel, not as a first step.`,
    },
    {
      id: `q7`,
      question: `A 2-year-old boy with a 3-day history of colicky pain, vomiting and passage of bloody mucoid stool is referred with a mass protruding from the anus. The child is ill and the abdomen distended. A finger can be passed alongside the mass into a sulcus between it and the anal canal. What is the most likely diagnosis?`,
      options: [
        `Complete rectal prolapse`,
        `Prolapsed juvenile rectal polyp`,
        `Prolapsed ileocolic intussusception`,
        `Prolapsed internal haemorrhoids`,
        `Rectal duplication cyst`,
      ],
      correctAnswer: 2,
      explanation: `An ill child with obstruction, bloody stool and a mass at the anus around which a finger passes into a sulcus has a prolapsed intussusception, whose apex has travelled the whole colon. It implies a long history and a high risk of compromised bowel, so most units proceed to laparotomy. In rectal prolapse the mucosa is continuous with the anal skin and no sulcus exists, and the child is usually well. A juvenile polyp is small, on a stalk and painless. Haemorrhoids and duplication cysts do not fit.`,
    },
    {
      id: `q8`,
      question: `A 5-month-old girl is brought in drowsy and floppy. She was well yesterday. She is afebrile, glucose 4.8 mmol/L, with no meningism. She is pale, her mother reports two vomits, and the abdomen seems soft. A lumbar puncture is normal, and the rectal glove shows a smear of blood-stained mucus. What investigation is most likely to reveal the diagnosis?`,
      options: [
        `Electroencephalogram`,
        `CT scan of the head`,
        `Blood film for malaria parasites`,
        `Urine toxicology screen`,
        `Abdominal ultrasound`,
      ],
      correctAnswer: 4,
      explanation: `Intussusception can present with profound lethargy or apparent encephalopathy with minimal abdominal signs, the so-called neurological presentation. In a previously well infant of typical age with vomiting and unexplained drowsiness, abdominal ultrasound should be part of the work-up and often shows a target sign. Malaria testing is reasonable in Nigeria but the child is afebrile and it would not explain the picture alone. EEG and head CT are not first-line without seizures or focal signs. Toxicology is less likely without a history.`,
    },
    {
      id: `q9`,
      question: `An ultrasound in a 3-year-old with intermittent abdominal pain during a viral illness shows a 2 cm diameter, 2.5 cm long small bowel intussusception in the left upper quadrant, with visible peristalsis and no lead point. The child is playing and eating, and the colon is normal. What is the best management?`,
      options: [
        `Air enema reduction`,
        `Observation and repeat ultrasound`,
        `Laparoscopic reduction`,
        `Open reduction through a right transverse incision`,
        `CT scan to exclude lymphoma`,
      ],
      correctAnswer: 1,
      explanation: `A short, small-calibre small bowel intussusception with preserved peristalsis and no lead point in a well child is typical of transient small bowel intussusception, which usually resolves spontaneously. Observation with repeat ultrasound is appropriate. An enema is aimed at ileocolic disease and does not reach small bowel intussusception. Surgery, open or laparoscopic, is only needed if it persists, causes obstruction or has a lead point. CT adds radiation without being needed in this benign picture.`,
    },
    {
      id: `q10`,
      question: `A 7-year-old boy presents with a two-week history of recurrent colicky abdominal pain, weight loss and night sweats. Ultrasound shows an ileocolic intussusception with a solid hypoechoic mass at the apex and multiple enlarged mesenteric lymph nodes. What is the most likely underlying cause?`,
      options: [
        `Meckel's diverticulum`,
        `Hypertrophied Peyer's patches`,
        `Juvenile polyp`,
        `Burkitt lymphoma`,
        `Enteric duplication cyst`,
      ],
      correctAnswer: 3,
      explanation: `In a child over five, a pathological lead point is likely. Weight loss, night sweats, a solid mass at the apex and mesenteric lymphadenopathy point to lymphoma, and in Africa abdominal Burkitt lymphoma commonly involves the ileocaecal region. Meckel's diverticulum is the commonest lead point overall but lacks systemic symptoms and lymphadenopathy. Peyer's patches cause idiopathic disease in infants. A juvenile polyp is usually colorectal and not associated with weight loss. A duplication cyst appears cystic, not solid.`,
    },
    {
      id: `q11`,
      question: `A house officer prepares an 11-month-old for air enema reduction of an ileocolic intussusception. The child is stable after a 20 mL/kg fluid bolus. Which item is essential before the procedure begins?`,
      options: [
        `A CT scan to exclude a pathological lead point`,
        `Surgical review with consent for possible laparotomy and a theatre available`,
        `A barium meal to exclude malrotation`,
        `A normal white cell count`,
        `A 24-hour period of nasogastric decompression`,
      ],
      correctAnswer: 1,
      explanation: `Enema reduction carries a small risk of perforation, so the surgeon should have assessed the child, consent should include laparotomy, blood should be crossmatched and a theatre available. CT is not routine in children and exposes them to radiation. A barium meal is irrelevant to the decision. The white cell count is non-specific and does not determine suitability. Delaying for 24 hours of decompression allows the intussusception to become more oedematous and ischaemic, lowering success.`,
    },
    {
      id: `q12`,
      question: `In comparing air enema with liquid contrast enema for reduction of ileocolic intussusception in children, which statement is best supported by evidence?`,
      options: [
        `Liquid contrast enema has a higher reduction success rate than air`,
        `Barium is the preferred liquid because barium peritonitis is mild`,
        `Air enema avoids all risk of perforation`,
        `Liquid enema is contraindicated in children under one year`,
        `Air enema achieves higher success with less radiation`,
      ],
      correctAnswer: 4,
      explanation: `A meta-analysis comparing air and liquid enema found air enema more successful, and it is quicker with lower radiation dose; it is the preferred method in many centres. Perforation still occurs with any method, and with air can cause tension pneumoperitoneum. Barium peritonitis after perforation is severe, which is why water-soluble contrast or saline is now preferred over barium. Liquid enema is not contraindicated in infants; ultrasound-guided saline reduction is widely used at all ages.`,
    },
    {
      id: `q13`,
      question: `A district hospital in Nigeria has a good ultrasound machine and an experienced sonographer but no fluoroscopy. A stable 8-month-old has a confirmed ileocolic intussusception of 18 hours' duration. A surgeon and theatre are available. Which approach is most appropriate?`,
      options: [
        `Ultrasound-guided hydrostatic saline reduction with the surgeon present`,
        `Immediate laparotomy, because enema reduction requires fluoroscopy`,
        `Transfer to a tertiary centre 6 hours away for an air enema`,
        `Rectal washout with soap and water to relieve the obstruction`,
        `Conservative management with antibiotics and nasogastric drainage`,
      ],
      correctAnswer: 0,
      explanation: `Ultrasound-guided saline reduction uses no radiation, needs only ultrasound, a rectal catheter and saline, and achieves success comparable to fluoroscopic methods in experienced hands, making it ideal here. Laparotomy is safe but unnecessary as first-line in a stable child when reduction is available. A long transfer allows the bowel to deteriorate. A soap enema is not a controlled reduction and is dangerous. Antibiotics and drainage do not reduce an ileocolic intussusception and allow progression to gangrene.`,
    },
    {
      id: `q14`,
      question: `After open reduction of an ileocolic intussusception in a 10-month-old, the terminal ileum is purple, oedematous and has a few serosal petechiae, but the mesentery is pulsatile. What is the best next step?`,
      options: [
        `Resect the terminal ileum and caecum with primary anastomosis`,
        `Exteriorise the ileum as an end ileostomy`,
        `Perform an ileopexy to prevent recurrence`,
        `Wrap the bowel in warm saline packs for several minutes and reassess viability`,
        `Close the abdomen and plan a second-look laparotomy in 48 hours`,
      ],
      correctAnswer: 3,
      explanation: `Oedematous, dusky ileum is common after reduction and often recovers. Warm saline packs for several minutes, followed by reassessment of colour, peristalsis and mesenteric pulsation, prevents unnecessary resection. Resection or stoma is indicated only for non-viable or perforated bowel. Ileopexy has not been shown to prevent recurrence. A planned second look is reserved for extensive bowel of doubtful viability, not a short segment that can be assessed now with pulsatile mesentery.`,
    },
    {
      id: `q15`,
      question: `Which plain abdominal radiograph finding in a child with suspected intussusception is an absolute contraindication to enema reduction?`,
      options: [
        `Absence of gas in the right iliac fossa`,
        `A soft tissue mass in the right upper quadrant`,
        `Visualisation of both sides of the bowel wall (Rigler's sign)`,
        `Multiple small bowel air–fluid levels`,
        `A crescent of gas outlining the apex of the intussusception`,
      ],
      correctAnswer: 2,
      explanation: `Rigler's sign, where both the inner and outer surfaces of the bowel wall are visible, indicates free intraperitoneal gas and hence perforation, an absolute contraindication to enema and an indication for laparotomy. Absent right iliac fossa gas, a soft tissue mass and the crescent sign all support the diagnosis of intussusception and do not forbid reduction. Small bowel air–fluid levels show obstruction and lower the chance of success, but are not by themselves an absolute contraindication.`,
    },
    {
      id: `q16`,
      question: `A 6-month-old boy had a successful air enema reduction four days ago and was discharged the next morning. He now returns with the same pattern of colic and vomiting; ultrasound shows recurrent ileocolic intussusception. He is stable without peritonitis. What is the most appropriate management?`,
      options: [
        `Laparotomy, because recurrence indicates a pathological lead point`,
        `CT scan of the abdomen before any treatment`,
        `Laparoscopy with ileopexy`,
        `Oral steroids to reduce lymphoid hyperplasia`,
        `Repeat enema reduction`,
      ],
      correctAnswer: 4,
      explanation: `Recurrence after enema reduction occurs in about one in ten children, most often within days, and is usually still idiopathic in this age group. A repeat enema has a success rate similar to the first and is the appropriate treatment for a stable infant. A single recurrence in a 6-month-old does not mandate surgery; lead points should be sought after multiple recurrences or in older children. CT is unnecessary, ileopexy does not prevent recurrence and steroids are not standard.`,
    },
    {
      id: `q17`,
      question: `A 13-month-old boy is treated at a patent medicine store for two days for "dysentery" with metronidazole and an antispasmodic. He now has bilious vomiting, abdominal distension and bloody mucoid stool. What is the most important lesson from this case for primary care workers?`,
      options: [
        `Bloody mucoid stool with vomiting and colic in an infant needs urgent assessment for intussusception`,
        `Metronidazole should be replaced by ciprofloxacin for dysentery in infants`,
        `Antispasmodics are the correct first-line treatment for infant colic`,
        `Stool microscopy should be performed before any referral`,
        `Infants with dysentery should be given oral rehydration and reviewed after a week`,
      ],
      correctAnswer: 0,
      explanation: `Late presentation after treatment for presumed dysentery is a major cause of resection and death in Nigerian series. Bloody mucoid stool with vomiting and colic in an infant must prompt urgent referral and ultrasound for intussusception. Changing the antibiotic misses the point. Antispasmodics mask colic and delay diagnosis. Stool microscopy delays referral. Review after a week would allow gangrene and perforation, as has happened here.`,
    },
    {
      id: `q18`,
      question: `A 9-month-old has an ileocolic intussusception on ultrasound and is stable. Which of the following ultrasound findings is most strongly associated with a reduced chance of successful enema reduction?`,
      options: [
        `A target sign 3.5 cm in diameter`,
        `A crescent of echogenic mesenteric fat within the mass`,
        `Fluid trapped between the layers of the intussusception`,
        `The mass located in the right upper quadrant`,
        `A small amount of anechoic free fluid in the pelvis`,
      ],
      correctAnswer: 2,
      explanation: `Trapped fluid between the layers of the intussusception, like absent Doppler flow and enlarged nodes within the mass, has been associated with lower success of enema reduction and reflects congestion and ischaemia. A 3–5 cm target and the crescent of mesenteric fat are typical features of any ileocolic intussusception. A right upper quadrant location is common. A small amount of simple free fluid is frequent and not by itself significant, unlike large or echogenic free fluid.`,
    },
    {
      id: `q19`,
      question: `A 6-year-old girl has palpable purpura on the buttocks and legs, arthralgia and severe colicky abdominal pain with vomiting. Ultrasound shows an intussusception confined to the small bowel, with a thickened bowel wall. It persists on a repeat scan and she has signs of obstruction. What is the most appropriate management?`,
      options: [
        `Air enema reduction`,
        `Surgical reduction`,
        `High-dose intravenous immunoglobulin`,
        `Hydrostatic barium enema`,
        `Observation alone for 72 hours`,
      ],
      correctAnswer: 1,
      explanation: `Henoch–Schönlein purpura can cause intramural haematoma that acts as a lead point, producing a typically ileoileal intussusception. Small bowel intussusception is not usually reachable by enema, so air or barium enema is unlikely to work. When it persists and causes obstruction, surgical reduction (open or laparoscopic) is required. Immunoglobulin is not a treatment for this complication. Observation is appropriate only for transient intussusception, not one that persists with obstruction.`,
    },
    {
      id: `q20`,
      question: `A 4-year-old has a nephrectomy for Wilms tumour. On the sixth postoperative day, after bowel function had returned, he develops bilious vomiting and distension without rectal bleeding. Ultrasound shows a small bowel target sign. What is the most likely diagnosis?`,
      options: [
        `Paralytic ileus`,
        `Adhesive small bowel obstruction`,
        `Ileocolic intussusception from tumour metastasis`,
        `Postoperative ileoileal intussusception`,
        `Superior mesenteric artery syndrome`,
      ],
      correctAnswer: 3,
      explanation: `Postoperative intussusception typically follows abdominal or retroperitoneal surgery such as nephrectomy for Wilms tumour, presents in the first two weeks as obstruction after an initial return of bowel function, rarely with blood or mass, and is usually ileoileal. The ultrasound target sign confirms it. Paralytic ileus does not show a target sign and follows directly from surgery. Adhesions are possible but do not explain the target. Metastasis causing ileocolic intussusception is unlikely, and SMA syndrome gives duodenal obstruction.`,
    },
    {
      id: `q21`,
      question: `A 58-year-old man has had intermittent abdominal pain and distension for two months. CT shows a colocolic intussusception in the sigmoid colon with a soft tissue mass at the apex. What is the most appropriate management?`,
      options: [
        `Air enema reduction followed by colonoscopy`,
        `Operative reduction and colonoscopy afterwards`,
        `Barium enema reduction under fluoroscopy`,
        `Oncological resection of the affected colon, generally without prior reduction`,
        `Observation, since many adult intussusceptions are transient`,
      ],
      correctAnswer: 3,
      explanation: `Adult intussusception usually has a pathological lead point, and colonic intussusception is often caused by carcinoma. Standard practice is resection along oncological principles, generally without prior reduction because of the risk of tumour dissemination or perforation. Enema reduction, as used in children, is not appropriate. Operative reduction before resection risks the same problems. Transient small bowel intussusception is sometimes seen on CT in adults, but a colocolic intussusception with a mass is not transient.`,
    },
    {
      id: `q22`,
      question: `A WACS Part I candidate is asked which age group of children with intussusception is most likely to have a pathological lead point. What is the best answer?`,
      options: [
        `Infants aged 4–9 months`,
        `Children over about 5 years`,
        `Children aged 12–24 months`,
        `Infants who recently received rotavirus vaccine`,
        `Children aged 2–3 years`,
      ],
      correctAnswer: 1,
      explanation: `Idiopathic intussusception from lymphoid hyperplasia predominates between about three months and three years, including the peak at 4–9 months. The likelihood of a pathological lead point, such as Meckel's diverticulum, polyp or lymphoma, rises in children over about five years (and in neonates and young infants under three months). Intussusception after rotavirus vaccination occurs at the typical infant age and is idiopathic, not caused by a lead point.`,
    },
    {
      id: `q23`,
      question: `A mother asks whether her 6-week-old should receive rotavirus vaccine because she has read it causes intussusception. What is the most accurate advice?`,
      options: [
        `The vaccine should be avoided because it causes intussusception in about 1 in 100 infants`,
        `The vaccine is safe only if given after six months of age`,
        `Rotavirus vaccines have never been associated with intussusception`,
        `The baby should have an ultrasound before each dose`,
        `Any small risk is outweighed by the benefit, but she should seek care urgently for episodic crying, vomiting or blood in the stool`,
      ],
      correctAnswer: 4,
      explanation: `Current rotavirus vaccines have been associated in some settings with a small increase in risk (about 1–6 per 100,000 infants, mostly in the week after the first dose), and an African study found no increased risk. WHO recommends vaccination because the benefit in preventing rotavirus deaths greatly outweighs this. The risk is not 1 in 100. Early, not late, first doses are recommended, because natural intussusception risk rises with age. An earlier vaccine was withdrawn, so association is not zero. Routine ultrasound has no role.`,
    },
    {
      id: `q24`,
      question: `A 9-month-old has a successful air enema reduction for idiopathic ileocolic intussusception with air flowing freely into the small bowel. The child is comfortable and the abdomen is soft. What is the most appropriate post-reduction plan?`,
      options: [
        `Short observation, oral feeds when comfortable, and advice to return urgently if symptoms recur`,
        `Elective laparotomy to exclude a lead point`,
        `Seven days of intravenous antibiotics`,
        `Nil by mouth for 72 hours with nasogastric drainage`,
        `Routine colonoscopy within one week`,
      ],
      correctAnswer: 0,
      explanation: `After successful enema reduction of idiopathic intussusception in a well infant, observation for a short period, early oral feeding and clear advice about the signs of recurrence are appropriate; evidence supports short-stay or outpatient management in selected children. Laparotomy is not needed in a typical infant. Prolonged antibiotics and prolonged starvation offer no benefit. Colonoscopy has no role in idiopathic infant intussusception.`,
    },
    {
      id: `q25`,
      question: `At laparotomy for a 3-day history of intussusception in a 14-month-old, the ileocolic intussusception cannot be reduced by gentle squeezing, and the apex feels firm and black through the colon wall. The child is otherwise stable after resuscitation. What is the most appropriate procedure?`,
      options: [
        `Continue forceful reduction with traction on the ileum`,
        `Leave the intussusception in place and form a proximal ileostomy`,
        `Resect the intussusception en bloc with primary ileocolic anastomosis`,
        `Perform a caecopexy and close the abdomen`,
        `Close the abdomen and attempt a postoperative air enema`,
      ],
      correctAnswer: 2,
      explanation: `An irreducible intussusception with gangrenous apex should be resected en bloc without further attempts at reduction, which risk perforation and contamination. In a child who is stable after resuscitation, primary ileocolic anastomosis is standard; a stoma is reserved for the child in extremis or with gross contamination. Traction is never used. Leaving gangrenous bowel in place with a proximal stoma is dangerous. Caecopexy does nothing, and an enema after a failed operative reduction of dead bowel is contraindicated.`,
    },
  ],
};

export default article;
