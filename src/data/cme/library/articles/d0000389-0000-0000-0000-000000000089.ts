import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Paediatric Surgery: Common Conditions and Core Principles`,

  overview: `On a busy Saturday call at a Nigerian teaching hospital, the paediatric surgery registrar is asked to see four children in two hours. A two-day-old girl, transferred from a private maternity home, has been vomiting green fluid since her first feed. A five-week-old firstborn boy has had forceful milky vomiting for a week and now looks sunken-eyed and lethargic. A seven-month-old boy has had bouts of screaming, drawing up his legs, and has just passed a stool of blood and mucus. And a premature baby on the neonatal unit has a tender, irreducible swelling in the right groin. Each child has a different disease, but the same set of principles decides whether each one survives: recognise the pattern early, resuscitate correctly with the right fluid in the right volume, keep the baby warm and the stomach decompressed, confirm the diagnosis with the simplest reliable test, and operate at the right time with an operation sized for a small patient.

**Paediatric surgery** is the surgical care of the fetus, newborn, infant, child and adolescent. It differs from adult surgery less in the operations themselves than in the patient: a different physiology, a different spectrum of disease dominated by congenital anomalies and acquired conditions peculiar to childhood, different drug doses and fluid volumes, and a family who must be partners in every decision. In sub-Saharan Africa children make up close to half of the population, yet trained paediatric surgeons, neonatal intensive care, parenteral nutrition and paediatric anaesthesia remain scarce. Many conditions that carry a near-zero mortality in high-income countries still kill a large fraction of affected babies in our region, mostly because of late presentation, hypothermia, sepsis, aspiration and the lack of neonatal support rather than because of the operation itself.

This lecture first sets out the principles that apply to every surgical child (physiology, fluids, thermoregulation, nutrition and perioperative care). It then works through the conditions every final-year student must be able to recognise and every registrar must be able to manage: the approach to neonatal intestinal obstruction, oesophageal atresia with tracheo-oesophageal fistula, malrotation with midgut volvulus, intestinal atresias, Hirschsprung disease, anorectal malformations, necrotising enterocolitis, abdominal wall defects, infantile hypertrophic pyloric stenosis, intussusception, and the groin and umbilical conditions of childhood. It closes with the realities of practising paediatric surgery in a resource-limited setting.`,

  learningObjectives: [
    `Explain the physiological differences between neonates, infants and adults that alter fluid therapy, thermoregulation, anaesthesia and the response to surgical stress.`,
    `Calculate maintenance, deficit and resuscitation fluids for a surgical child using the Holliday–Segar method, and choose an appropriate isotonic fluid while avoiding iatrogenic hyponatraemia and hypoglycaemia.`,
    `Apply a structured approach to the neonate with intestinal obstruction, distinguishing proximal from distal causes using the history, examination and plain radiograph, and identify bilious vomiting as a surgical emergency.`,
    `Describe the classification, associated anomalies, preoperative care and operative principles for oesophageal atresia, duodenal and jejunoileal atresia, malrotation with volvulus, Hirschsprung disease and anorectal malformations.`,
    `Stage necrotising enterocolitis using the modified Bell criteria and state the absolute and relative indications for surgery.`,
    `Diagnose and manage infantile hypertrophic pyloric stenosis, including correction of hypochloraemic hypokalaemic metabolic alkalosis before pyloromyotomy.`,
    `Diagnose intussusception, select patients for non-operative enema reduction, and recognise the indications for laparotomy.`,
    `Manage inguinal hernia, hydrocele, undescended testis and umbilical hernia in children, including the timing of operation and the management of an incarcerated hernia.`,
    `Discuss the causes of excess mortality from neonatal surgical conditions in sub-Saharan Africa and the practical measures that improve outcomes in resource-limited settings.`,
  ],

  sections: [
    {
      title: `The Child Is Not a Small Adult`,
      content: `Every principle of paediatric surgical care flows from a handful of physiological facts. Children have a larger surface area relative to their weight, a higher metabolic rate, a higher proportion of body water, smaller physiological reserves and immature organ systems. The younger the child, the more pronounced these differences, so the neonate (first 28 days of life) and especially the preterm neonate are the most vulnerable surgical patients in the hospital.`,
      subsections: [
        {
          title: `Body water, blood volume and the kidney`,
          content: `Total body water is about 75–80% of body weight in the term neonate (higher in the preterm baby) and falls towards the adult value of about 60% by the end of the first year. Extracellular water is proportionally much larger in the newborn. The neonatal kidney has a low glomerular filtration rate and a limited ability to concentrate urine or to excrete a sodium or water load, so the newborn tolerates both dehydration and fluid overload poorly.

Circulating blood volume is approximately:

| Age group | Blood volume (mL/kg) |
| --- | --- |
| Preterm neonate | 90–100 |
| Term neonate | 80–90 |
| Infant | 75–80 |
| Older child | 70–75 |
| Adult | 65–70 |

A blood loss that looks trivial on the swab count can therefore be a large fraction of a small child's circulating volume: 40 mL is about 15% of the blood volume of a 3 kg neonate. Swabs should be weighed, suction measured and losses replaced early.`,
        },
        {
          title: `Cardiovascular and respiratory differences`,
          content: `The neonatal myocardium has limited contractile reserve, so cardiac output depends mainly on heart rate. Bradycardia in a sick neonate is a pre-arrest sign, usually from hypoxia, and must be treated as such. Children compensate for hypovolaemia by tachycardia and vasoconstriction for a long time; hypotension is a late, pre-terminal sign. Capillary refill time, heart rate, conscious level, peripheral temperature and urine output are more useful than blood pressure.

The infant airway is narrow, the tongue relatively large, and the neonate is a preferential nose breather, so a nasogastric tube in one nostril can compromise breathing in a small baby. The chest wall is compliant and the diaphragm is the main respiratory muscle; abdominal distension splints the diaphragm and causes respiratory failure. Decompressing the stomach is therefore a respiratory as well as a gastrointestinal manoeuvre. Preterm babies are prone to apnoea after general anaesthesia and need monitoring for at least 12–24 hours after surgery.`,
        },
        {
          title: `Thermoregulation`,
          content: `Neonates lose heat rapidly by radiation, convection, evaporation and conduction because of their large surface area, thin skin and little subcutaneous fat. They generate heat by non-shivering thermogenesis in brown fat, which consumes oxygen and glucose. Hypothermia causes acidosis, hypoglycaemia, coagulopathy, impaired immunity and increased mortality, and it is one of the commonest preventable causes of death in neonatal surgical patients in our setting.

Practical measures:

- Transport the baby skin to skin with the mother (kangaroo care) or wrapped, with the head covered, when an incubator is not available.
- Warm the theatre before the baby arrives; use an overhead radiant heater or a warming mattress.
- Wrap the limbs and head in cotton wool or plastic during surgery and expose only the operative field.
- Warm the skin preparation solution and irrigation fluids; avoid pools of wet solution under the baby.
- Measure the temperature regularly before, during and after the operation.`,
        },
        {
          title: `Metabolism, glucose and immunity`,
          content: `Neonates have small glycogen stores and a high glucose requirement (about 4–8 mg/kg/min). Fasting, sepsis, hypothermia and stress rapidly produce hypoglycaemia, which may be silent or present as jitteriness, apnoea, seizures or lethargy. Blood glucose should be checked on admission and regularly thereafter. Hypoglycaemia is treated with 2 mL/kg of 10% dextrose intravenously, followed by a continuous glucose-containing infusion. Concentrated (50%) dextrose should not be given to neonates as a bolus.

The neonate's humoral and cellular immunity are immature, and sepsis presents subtly with temperature instability, poor feeding, apnoea, jaundice or feed intolerance. Vitamin K (phytomenadione 1 mg intramuscularly for a term baby) should be confirmed as given before any neonatal operation.`,
        },
        {
          title: `Consent, communication and safeguarding`,
          content: `Consent is given by a parent or legal guardian, but older children should be involved in the discussion according to their maturity, and their assent sought. Parents of a newborn with a congenital anomaly are often frightened, may blame themselves and may face pressure from the extended family. A clear, honest explanation of the condition, the operation, the likely need for further procedures and the long-term outlook builds the trust needed for follow-up over many years. Clinicians must also remain alert to injuries or presentations that suggest non-accidental injury.`,
        },
      ],
    },
    {
      title: `Fluids, Electrolytes and Nutrition`,
      content: `More children are harmed by poorly prescribed intravenous fluids than by most surgical complications. Every surgical child on intravenous fluids needs a weight, a written calculation, a clear goal and daily review of clinical state, weight, electrolytes and glucose. Fluid therapy has four components: resuscitation, replacement of the existing deficit, maintenance, and replacement of ongoing losses.`,
      subsections: [
        {
          title: `Maintenance fluid: the Holliday–Segar method`,
          content: `Holliday and Segar (1957) related water needs to energy expenditure, giving the familiar formula for maintenance fluid in children beyond the neonatal period:

| Body weight | Per 24 hours | Per hour |
| --- | --- | --- |
| First 10 kg | 100 mL/kg | 4 mL/kg |
| Second 10 kg (11–20 kg) | 50 mL/kg | 2 mL/kg |
| Each kg above 20 kg | 20 mL/kg | 1 mL/kg |

A 25 kg child therefore needs 1000 + 500 + 100 = 1600 mL per day, or 40 + 20 + 5 = 65 mL/h. Daily sodium needs are about 2–3 mmol/kg and potassium needs about 1–2 mmol/kg.

Postoperative children have high levels of antidiuretic hormone from pain, nausea, opioids and stress, and they retain free water. Hypotonic fluids such as 0.18% saline with 4% dextrose caused deaths from hyponatraemic encephalopathy. Current guidance (for example NICE NG29) is to use **isotonic** fluids, such as 0.9% sodium chloride or a balanced crystalloid, with added glucose (usually 5% dextrose) for maintenance in children beyond the neonatal period, and to consider restricting volume to about 50–80% of the calculated maintenance when antidiuretic hormone secretion is likely. Plasma sodium and glucose should be checked at least daily while on intravenous fluids.`,
        },
        {
          title: `Fluids in the newborn`,
          content: `Term neonates start on about 40–60 mL/kg/day on the first day of life, increasing daily to about 120–150 mL/kg/day by the end of the first week in many African units (NICE NG29 suggests more conservative volumes, about 80–100 mL/kg/day for days 3–7, rising to 100–150 mL/kg/day after the first week); preterm babies, babies under radiant heaters and those with phototherapy need more, and babies with asphyxia or heart failure need less. Because of their glucose needs, neonates are usually maintained on 10% dextrose, with sodium added after the first 24–48 hours once a diuresis has occurred, and potassium added once urine output is established. Units and guidelines differ in the exact starting volumes, so local neonatal protocols should be followed.

Neonates with gastroschisis, peritonitis or large nasogastric losses may need far more than these volumes, which is why daily weight, urine output, serum sodium and glucose are essential.`,
        },
        {
          title: `Resuscitation and the lesson of FEAST`,
          content: `A child in shock from hypovolaemia (vomiting, diarrhoea, third-space loss, haemorrhage) needs a bolus of isotonic crystalloid, typically 10 mL/kg in current guidance (20 mL/kg in older protocols, and many surgical units still use 10–20 mL/kg), reassessed after each bolus. Blood is given for haemorrhage, typically 10–20 mL/kg of packed cells.

The FEAST trial (Maitland and colleagues, 2011), conducted in East African children with severe febrile illness and impaired perfusion but without hypotension, found that fluid boluses increased mortality compared with maintenance fluid alone. This trial was not about surgical hypovolaemia, but it teaches that boluses must be given for a clear indication, in measured volumes, with frequent reassessment for hepatomegaly, crepitations and worsening respiratory distress.`,
        },
        {
          title: `Ongoing losses and urine output`,
          content: `Nasogastric aspirate is replaced millilitre for millilitre, usually with 0.9% saline containing 10–20 mmol/L of potassium chloride, every 4–6 hours. Stoma and fistula losses are measured and replaced similarly. The target urine output is at least 1 mL/kg/h in children and 1–2 mL/kg/h in infants and neonates. Weighing nappies is a simple and accurate method in a ward without urinary catheters (1 g equals about 1 mL).`,
        },
        {
          title: `Nutrition`,
          content: `Malnutrition is common in African surgical children at presentation and is worsened by prolonged fasting. Enteral feeding should be started as early as the gut allows; breast milk is the best feed for most surgical neonates and infants. When the gut cannot be used for a prolonged period (gastroschisis, short bowel, complex atresias), parenteral nutrition is life-saving but expensive, requires central access and laboratory monitoring, and is unavailable in many Nigerian hospitals. Where it is unavailable, surgical decisions should favour strategies that allow early enteral feeding, such as primary anastomosis over prolonged stomas when safe, and transanastomotic feeding tubes in selected duodenal atresias.

Preoperative fasting guidance used by many paediatric anaesthesia societies is solids and formula milk 6 hours, breast milk 4 hours and clear fluids 1 hour before anaesthesia; local anaesthetic practice should be followed.`,
        },
      ],
    },
    {
      title: `Neonatal Intestinal Obstruction: An Approach`,
      content: `Intestinal obstruction is the commonest reason for emergency surgery in the newborn. The four cardinal features are **polyhydramnios** in pregnancy, **bilious vomiting**, **abdominal distension** and **failure to pass meconium** within 24–48 hours. The relative prominence of these features points to the level of obstruction.

**Bilious (green) vomiting in a neonate is due to a surgical cause until proven otherwise, and malrotation with midgut volvulus must be excluded urgently.** A yellow vomit may be milk curd; green or dark-green vomit is bile.`,
      subsections: [
        {
          title: `High versus low obstruction`,
          content: `| Feature | High (proximal) obstruction | Low (distal) obstruction |
| --- | --- | --- |
| Examples | Duodenal atresia, malrotation, jejunal atresia | Ileal atresia, meconium ileus, Hirschsprung disease, anorectal malformation |
| Polyhydramnios | Common | Less common |
| Vomiting | Early, often bilious | Later, bilious or faeculent |
| Distension | Minimal or epigastric | Marked and generalised |
| Meconium | May be passed | Usually not passed or delayed |
| Plain radiograph | Few dilated loops (double bubble in duodenal atresia) | Many dilated loops, few or no fluid levels in meconium ileus |
| Next investigation | Often none (duodenal atresia) or upper GI contrast | Contrast enema |

Many babies with duodenal atresia pass meconium, because the obstruction is distal to the meconium already formed in the colon. Passage of meconium therefore does not exclude obstruction.`,
        },
        {
          title: `Examination and plain radiograph`,
          content: `Examine the baby fully: general state, hydration, temperature, jaundice, dysmorphic features (trisomy 21), cardiac murmurs, the abdomen (distension, visible peristalsis, erythema or oedema of the abdominal wall that suggests peritonitis), the hernial orifices, the perineum and anus, and the spine. An abdominal wall erythema in a sick baby suggests perforation or necrotic bowel.

A supine abdominal radiograph, with a lateral decubitus or cross-table lateral view if perforation is suspected, is the key first investigation. Air reaches the stomach within minutes of birth, the small bowel within a few hours and the rectum by about 12–24 hours, so a film after the first day maps the level of obstruction. Free air (football sign, Rigler sign), intramural gas (pneumatosis) and portal venous gas are ominous findings.`,
        },
        {
          title: `Initial management of any obstructed neonate`,
          content: `1. Keep the baby warm and nil by mouth.
2. Pass a nasogastric or orogastric tube (size 8–10 Fr) and aspirate regularly, leaving it on free drainage.
3. Secure intravenous access and take blood for full blood count, electrolytes, urea, glucose, blood culture and group and crossmatch.
4. Correct dehydration and give maintenance fluid with glucose; replace gastric losses.
5. Give vitamin K if not already given; start broad-spectrum antibiotics if there is sepsis, perforation or ischaemia.
6. Arrange the definitive investigation and inform the theatre, anaesthetist and neonatal unit early.
7. Counsel the parents.`,
        },
      ],
    },
    {
      title: `Oesophageal Atresia and Tracheo-oesophageal Fistula`,
      content: `Oesophageal atresia (OA) is a congenital interruption of the oesophagus, with or without a fistula between the oesophagus and the trachea (TOF). It results from abnormal separation of the foregut into the trachea and oesophagus during the fourth to sixth weeks of gestation. It affects roughly 1 in 3000–4500 live births.`,
      subsections: [
        {
          title: `Anatomical classification`,
          content: `The Gross classification (with the equivalent Vogt types) is the one most often examined:

| Gross type | Anatomy | Approximate frequency |
| --- | --- | --- |
| A | Pure oesophageal atresia, no fistula (long gap, gasless abdomen) | About 8% |
| B | Atresia with proximal TOF | About 1% |
| C | Atresia with distal TOF | About 85% |
| D | Atresia with proximal and distal TOF | About 1–3% |
| E | H-type TOF without atresia | About 4% |

Type C, the commonest, has a blind upper pouch and a lower oesophagus connected to the trachea near the carina, so gas passes into the stomach and the abdomen is gas-filled. In types A and B the abdomen is gasless and the gap between the two ends is usually long.`,
        },
        {
          title: `Associated anomalies: VACTERL`,
          content: `About half of babies with OA have another anomaly. The **VACTERL** association groups vertebral defects, anorectal malformation, cardiac defects, tracheo-oesophageal fistula, renal anomalies and limb (radial) defects. Cardiac anomalies are the most important for survival. Chromosomal anomalies (trisomies 18 and 21) and the CHARGE association also occur. Every baby with OA needs an echocardiogram (which also identifies a right-sided aortic arch, altering the side of thoracotomy), a renal ultrasound, and spine and limb assessment, and the anus must be examined.`,
        },
        {
          title: `Clinical presentation`,
          content: `Antenatally there may be polyhydramnios with a small or absent stomach bubble. After birth the baby is "mucusy", with excessive frothy saliva at the mouth, and chokes, coughs and becomes cyanosed with the first feed. The diagnosis is confirmed by failure to pass a stiff 10 Fr tube more than about 10–12 cm from the gums. A chest and abdominal radiograph with the tube in place shows it coiled in the upper pouch, and the presence or absence of gas in the abdomen distinguishes a distal fistula from pure atresia. Contrast studies of the upper pouch are rarely needed and risk aspiration.

**Every newborn who is mucusy or who chokes on the first feed should have a tube passed into the stomach before any further feed.** Feeding a baby with undiagnosed OA leads to aspiration pneumonia, the main cause of late presentation and death in our setting. H-type fistula presents later with choking on feeds and recurrent chest infections and is diagnosed by a prone tube oesophagogram or bronchoscopy.`,
        },
        {
          title: `Preoperative care`,
          content: `- Nurse the baby head up (about 30–45 degrees) or prone to reduce reflux of gastric contents through the fistula.
- Place a double-lumen Replogle tube in the upper pouch on continuous low-pressure suction; if unavailable, frequent oropharyngeal suctioning by a dedicated nurse.
- Avoid bag-and-mask ventilation where possible, because gas passes through the fistula and distends the stomach, splinting the diaphragm and risking gastric perforation.
- Treat aspiration pneumonia with antibiotics and physiotherapy; keep warm; maintain glucose.
- Complete the VACTERL screen, especially echocardiography.`,
        },
        {
          title: `Operative principles`,
          content: `The standard operation for type C is a right posterolateral thoracotomy (left if there is a right-sided arch), usually through the fourth intercostal space with an extrapleural approach, division and closure of the fistula, and primary end-to-end anastomosis of the oesophagus. Thoracoscopic repair is performed in experienced centres. Babies who are too sick for repair may first have the fistula ligated and a gastrostomy.

Long-gap atresia (typically types A and B) is managed with a gastrostomy for feeding and upper pouch suction, followed by delayed primary anastomosis after a period of growth (often around 3 months), or by traction techniques, or by replacement with stomach (gastric pull-up), colon or jejunum. In settings without long-term suction and nursing support, a cervical oesophagostomy with gastrostomy and later replacement may be the safest option.`,
        },
        {
          title: `Complications and prognosis`,
          content: `Early complications are anastomotic leak, recurrent fistula and pneumonia. Later problems include anastomotic stricture (treated by dilatation), gastro-oesophageal reflux (common and a cause of strictures), tracheomalacia with a barking cough and dying spells, and dysmotility of the oesophagus, which persists for life.

Prognostic classifications reflect the improvement in neonatal care. The Waterston classification (1962) was based on birth weight, pneumonia and anomalies. The Spitz classification (1994) uses birth weight and major cardiac disease:

| Spitz group | Criteria | Survival in the original series |
| --- | --- | --- |
| I | Birth weight 1500 g or more, no major cardiac anomaly | About 97% |
| II | Birth weight under 1500 g, or major cardiac anomaly | About 59% |
| III | Birth weight under 1500 g and major cardiac anomaly | About 22% |

Reports from Nigeria and other sub-Saharan countries describe much higher mortality than these figures, driven by late referral, aspiration pneumonia, hypothermia, prematurity and the lack of neonatal intensive care. Early diagnosis at birth and correct handling before transfer are the most effective interventions available.`,
        },
      ],
    },
    {
      title: `Malrotation and Midgut Volvulus`,
      content: `During the fifth to twelfth weeks of gestation the midgut herniates into the umbilical cord, rotates 270 degrees anticlockwise around the superior mesenteric artery and returns to the abdomen, fixing the duodenojejunal (DJ) flexure to the left of the spine and the caecum in the right iliac fossa. The result is a broad-based small bowel mesentery that runs obliquely from the left upper quadrant to the right lower quadrant and cannot twist.

In **malrotation**, rotation and fixation are incomplete: the DJ flexure lies to the right of the midline, the caecum lies high in the upper abdomen, and peritoneal (Ladd) bands run from the caecum across the duodenum to the right abdominal wall. The midgut is suspended on a narrow mesenteric pedicle around the superior mesenteric vessels and can twist (volvulus), obstructing the bowel and its blood supply. Malrotation is present in a significant minority of the population at autopsy but becomes symptomatic in far fewer; most symptomatic cases present in the first month of life, although it can present at any age.`,
      subsections: [
        {
          title: `Clinical presentation`,
          content: `The classic presentation is sudden **bilious vomiting** in a previously well neonate. Early on, the abdomen may be soft and not distended, because the obstruction is high, and the baby may look deceptively well. As ischaemia progresses there is distension, tenderness, rectal bleeding, shock, acidosis and abdominal wall erythema. Older children may present with intermittent abdominal pain and vomiting, malabsorption or chylous ascites from chronic partial volvulus, or with duodenal obstruction from Ladd bands alone.

Midgut volvulus can infarct the entire small bowel from the duodenum to the transverse colon within hours. It is the most time-critical surgical emergency in the neonate, and **a baby with bilious vomiting must not be left waiting until the next day for an investigation.**`,
        },
        {
          title: `Investigation`,
          content: `A plain radiograph may be normal or show a dilated stomach and duodenum with little distal gas; a gasless abdomen in a sick baby is ominous. The **upper gastrointestinal contrast study** is the gold standard in a stable baby: the normal DJ flexure lies to the left of the left vertebral pedicle at the level of the duodenal bulb. Malrotation shows the DJ flexure to the right or low; volvulus shows a "corkscrew" or beaked duodenum.

Doppler ultrasound may show reversal of the normal relationship of the superior mesenteric vein (normally to the right of the artery) and the "whirlpool sign" of vessels twisted around the axis. A whirlpool sign is highly suggestive, but a normal ultrasound does not exclude malrotation. A shocked baby with peritonitis needs a laparotomy, not a contrast study.`,
        },
        {
          title: `The Ladd procedure`,
          content: `After resuscitation, a transverse supraumbilical laparotomy is performed:

1. Deliver the entire midgut and untwist the volvulus in an **anticlockwise** direction ("turn back the hands of time"), usually two to three turns.
2. Assess viability, wrapping the bowel in warm moist packs.
3. Divide the Ladd bands across the duodenum and straighten the duodenum.
4. Widen the base of the mesentery by dividing the peritoneal adhesions around the superior mesenteric vessels.
5. Perform an appendicectomy, because the caecum will lie in the left abdomen and later appendicitis would be atypical.
6. Return the small bowel to the right and the colon to the left of the abdomen (non-rotation).

Clearly necrotic bowel is resected. When viability of extensive bowel is uncertain, the bowel is detorted, left in place and a planned second-look laparotomy performed in 24–48 hours, to save as much length as possible. Massive infarction leads to short bowel syndrome, which is frequently fatal where parenteral nutrition is unavailable. Laparoscopic Ladd procedure is an option for the stable child without volvulus in experienced hands.`,
        },
      ],
    },
    {
      title: `Intestinal Atresia and Stenosis`,
      content: `Atresia is complete occlusion of the lumen; stenosis is partial narrowing. Duodenal atresia arises from failure of recanalisation of the duodenum after the solid stage of development, whereas jejunoileal atresia arises from an intrauterine vascular accident (volvulus, intussusception, internal hernia or thromboembolism) that infarcts a segment of formed bowel, which is then resorbed, as shown experimentally by Louw and Barnard.`,
      subsections: [
        {
          title: `Duodenal atresia`,
          content: `Duodenal obstruction affects roughly 1 in 5000–10 000 live births. About a third of affected babies have trisomy 21, and cardiac anomalies, malrotation, annular pancreas and oesophageal atresia are associated. Most atresias lie just distal to the ampulla of Vater, so vomiting is usually bilious; a minority are preampullary with non-bilious vomiting.

The plain radiograph shows the **double bubble** (gas in the stomach and the proximal duodenum) with no distal gas; this is diagnostic of complete obstruction and no further imaging is needed. If there is distal gas, the obstruction is incomplete, and malrotation with volvulus must be excluded urgently by contrast study or laparotomy.

Treatment, after resuscitation and gastric decompression, is a **duodenoduodenostomy**, commonly the side-to-side or proximal transverse to distal longitudinal ("diamond-shaped", Kimura) anastomosis, bypassing an annular pancreas rather than dividing it. A web may be excised through a duodenotomy, taking care to protect the ampulla. Malrotation must be sought and the distal bowel checked for further atresias. Gastric emptying is often slow at first, and a transanastomotic feeding tube allows early enteral feeding where parenteral nutrition is not available. Long-term survival is good and is determined mainly by associated cardiac disease.`,
        },
        {
          title: `Jejunoileal atresia: Grosfeld classification`,
          content: `| Type | Description |
| --- | --- |
| I | Mucosal web or membrane with intact bowel wall and mesentery |
| II | Two blind ends joined by a fibrous cord, mesentery intact |
| IIIa | Two blind ends separated by a V-shaped mesenteric defect |
| IIIb | "Apple peel" or "Christmas tree": proximal jejunal atresia, absent SMA beyond the middle colic, distal ileum spiralled around a single retrograde vessel; often short bowel |
| IV | Multiple atresias ("string of sausages") |

Babies present with bilious vomiting and distension that increases with the level of obstruction, and usually fail to pass normal meconium. The plain film shows multiple dilated loops with fluid levels; a contrast enema shows a small unused "microcolon" and excludes other distal causes.`,
        },
        {
          title: `Operative principles for jejunoileal atresia`,
          content: `- At laparotomy, inspect the entire bowel from the duodenum to the rectum; multiple atresias occur in a significant minority, and saline injected into the distal bowel confirms patency.
- The proximal bulbous segment is dilated and dysmotile; it is resected back to more normal calibre, or tapered (tapering enteroplasty) when length is precious, to avoid a functional obstruction at the anastomosis.
- An end-to-back (end-to-oblique) single-layer anastomosis compensates for the size discrepancy between the proximal and distal ends.
- Stomas are used in babies with peritonitis, perforation, meconium ileus or questionable viability.
- Measure and record the remaining bowel length; short bowel is the main determinant of long-term outcome.`,
        },
        {
          title: `Meconium ileus and other distal causes`,
          content: `Meconium ileus is obstruction of the terminal ileum by thick, inspissated meconium and is almost always a manifestation of cystic fibrosis. It appears to be uncommon in West African populations, but it should be considered in a baby with distal obstruction, a "soap bubble" appearance in the right iliac fossa and few fluid levels. Uncomplicated cases can be relieved by a therapeutic water-soluble contrast enema; complicated cases (volvulus, perforation, meconium peritonitis with calcification) need laparotomy.

Other distal causes include Hirschsprung disease, functional immaturity of the colon in preterm babies or infants of diabetic mothers (meconium plug, small left colon syndrome), and anorectal malformations, which are diagnosed by simple inspection of the perineum.`,
        },
      ],
    },
    {
      title: `Hirschsprung Disease`,
      content: `Hirschsprung disease (congenital aganglionic megacolon) is the absence of ganglion cells from the myenteric and submucosal plexuses of a continuous segment of distal bowel, always beginning at the internal anal sphincter and extending proximally for a variable distance. It results from failure of the craniocaudal migration of vagal neural crest cells during the fifth to twelfth weeks of gestation. It affects roughly 1 in 5000 live births, with a male predominance in short-segment disease, and is associated with trisomy 21 and mutations in genes such as RET. The aganglionic bowel cannot relax and causes a functional obstruction. (This condition is covered in detail in a separate library article; the essentials are summarised here.)`,
      subsections: [
        {
          title: `Presentation and extent`,
          content: `The rectosigmoid is involved in about three quarters of patients; long-segment disease and total colonic aganglionosis are less common. The classic neonatal picture is **delayed passage of meconium** beyond 24–48 hours in a term baby, with distension and bilious vomiting. A rectal examination is often followed by an explosive release of gas and stool. Older infants and children present with chronic constipation dating from birth, abdominal distension, failure to thrive and an empty rectum, in contrast to functional constipation, where the rectum is loaded and soiling is common.

**Hirschsprung-associated enterocolitis** (fever, distension, explosive foul diarrhoea, shock) is the main cause of death and can occur before or after the definitive operation. It is treated with intravenous fluids, broad-spectrum antibiotics including metronidazole, gastric decompression and rectal washouts, with a stoma if it fails to settle.`,
        },
        {
          title: `Diagnosis and treatment`,
          content: `A contrast enema may show a transition zone between narrow distal and dilated proximal bowel, and a rectosigmoid index below one. The diagnosis is confirmed by **rectal biopsy**: a suction biopsy of mucosa and submucosa in the neonate, or a full-thickness biopsy in an older child, taken above the physiological hypoganglionic zone near the dentate line. Absent ganglion cells, hypertrophic nerve trunks, increased acetylcholinesterase staining and absent calretinin staining confirm the diagnosis. Anorectal manometry (absent rectoanal inhibitory reflex) is used in some centres.

Initial management is decompression by regular rectal washouts with warm saline, or a levelling colostomy in normally ganglionated bowel confirmed by frozen section. Definitive surgery removes the aganglionic segment and brings ganglionated bowel down to the anus: the Swenson, Duhamel and Soave pull-through operations, and the single-stage transanal endorectal pull-through (De la Torre), which is now widely used for rectosigmoid disease. Long-term problems include constipation, soiling and recurrent enterocolitis, so follow-up into adolescence is required.`,
        },
      ],
    },
    {
      title: `Anorectal Malformations`,
      content: `Anorectal malformations (ARM) are a spectrum of congenital defects in which the rectum fails to open normally on the perineum, often ending in a fistula to the urinary tract, the vestibule or the perineum. They affect roughly 1 in 4000–5000 live births and are among the commonest neonatal surgical conditions seen in Nigerian teaching hospitals. The old classification into high, intermediate and low lesions (Wingspread) has been replaced in most centres by the **Krickenbeck classification** (2005), which is based on the fistula and guides surgery.`,
      subsections: [
        {
          title: `Krickenbeck classification`,
          content: `| Krickenbeck category | Types included |
| --- | --- |
| Major clinical groups | Perineal (cutaneous) fistula; rectourethral fistula (bulbar or prostatic); rectovesical (bladder neck) fistula; vestibular fistula; cloaca; no fistula; anal stenosis |
| Rare or regional variants | Pouch colon (reported mainly from northern India); rectal atresia or stenosis; rectovaginal fistula; H-type fistula; others |

In boys the commonest defect is a rectourethral (bulbar) fistula; in girls the commonest is a rectovestibular fistula. A **cloaca** is a single perineal opening into which the urethra, vagina and rectum all drain through a common channel; a common channel shorter than 3 cm has a much better prognosis than one longer than 3 cm. Imperforate anus without fistula is particularly associated with trisomy 21.`,
        },
        {
          title: `Assessment of the newborn with ARM`,
          content: `The diagnosis should be made at the first newborn examination by inspecting the perineum; it is still sometimes missed until the baby is distended. Assessment covers:

- **Perineal inspection** for a fistula (meconium on the perineum, a "bucket handle" skin tag, a subepithelial meconium track along the median raphe, or a vestibular opening), the quality of the buttocks and natal cleft, and the number of perineal openings in a girl.
- **Urine** for meconium or air (meconuria indicates a rectourinary fistula).
- **VACTERL screen**: echocardiogram, renal and bladder ultrasound, spinal ultrasound for tethered cord, plain films of the sacrum and spine (a sacral ratio below about 0.4 predicts poor continence), and a tube passed to exclude oesophageal atresia.

Because the rectum takes time to distend and meconium takes time to be pushed through a fistula, the decision is usually delayed until **16–24 hours** after birth, while the baby is decompressed and kept on intravenous fluids. If the fistula is not evident, a prone cross-table lateral radiograph with a marker on the anal dimple estimates the distance between the rectal gas and the skin.`,
        },
        {
          title: `Initial surgical decision`,
          content: `1. Perineal fistula in either sex: primary anoplasty or minimal posterior sagittal anorectoplasty in the neonatal period, without a colostomy.
2. Vestibular fistula in a girl: either primary repair by an experienced surgeon or a colostomy followed by later repair; practice varies.
3. Male with no visible fistula and rectal gas more than about 1 cm from the skin, meconuria, or an abnormal sacrum: a **divided (separated) sigmoid colostomy** with a mucous fistula, which prevents faecal contamination of the urinary tract and allows a distal colostogram.
4. Cloaca: colostomy, drainage of any hydrocolpos and urinary diversion as required, with reconstruction in a specialised centre.

The distal **high-pressure colostogram** before definitive repair defines the fistula and the height of the rectum. The definitive operation is the **posterior sagittal anorectoplasty (PSARP)** described by Peña and de Vries, performed in the prone jack-knife position through a midline incision that divides the sphincter complex exactly in the midline under electrical muscle stimulation; laparoscopic assistance is used for rectovesical fistulas. Anal dilatations with graduated dilators begin about 2 weeks after repair, and the colostomy is closed once the target size is reached.`,
        },
        {
          title: `Outcome and bowel management`,
          content: `Prognosis for continence depends on the type of malformation, the sacrum and spine, and the quality of the repair. Perineal and vestibular fistulas usually do well; rectovesical fistulas and long-channel cloacas have poorer continence. Constipation is the commonest long-term problem after repair and must be treated aggressively, because chronic rectal dilatation causes overflow soiling. Children who are incontinent can achieve social continence through a structured **bowel management programme** (daily enemas or, later, an antegrade continence enema through an appendicostomy). Long-term follow-up for urological, gynaecological and psychological issues is essential.`,
        },
      ],
    },
    {
      title: `Necrotising Enterocolitis`,
      content: `Necrotising enterocolitis (NEC) is an acquired inflammatory necrosis of the intestine, most often the terminal ileum and proximal colon, and is the commonest gastrointestinal surgical emergency of the preterm neonate. Around nine in ten affected babies are preterm, and the risk rises as gestational age and birth weight fall. The pathogenesis is multifactorial: an immature gut barrier and immune response, abnormal bacterial colonisation, enteral feeding (especially formula) and episodes of hypoxia or poor gut perfusion. Term babies who develop NEC usually have a predisposing condition such as congenital heart disease, polycythaemia, perinatal asphyxia or gastroschisis.`,
      subsections: [
        {
          title: `Clinical features and modified Bell staging`,
          content: `The typical baby is a preterm infant on enteral feeds, often in the second or third week of life, who develops feed intolerance with large or bilious gastric aspirates, abdominal distension, bloody stools and systemic signs (apnoea, bradycardia, temperature instability, lethargy). Late signs are abdominal wall erythema or oedema, a fixed mass, shock, metabolic acidosis, thrombocytopenia and disseminated intravascular coagulation.

The modified Bell staging (Walsh and Kliegman) is used to grade severity and guide treatment:

| Stage | Description | Key features |
| --- | --- | --- |
| IA and IB | Suspected NEC | Non-specific systemic signs, mild distension, gastric residuals; occult (IA) or frank (IB) rectal blood |
| IIA | Definite NEC, mildly ill | As above plus absent bowel sounds and pneumatosis intestinalis on radiograph |
| IIB | Definite NEC, moderately ill | Mild metabolic acidosis and thrombocytopenia, portal venous gas, with or without ascites |
| IIIA | Advanced NEC, bowel intact | Hypotension, severe acidosis, disseminated intravascular coagulation, peritonitis |
| IIIB | Advanced NEC, bowel perforated | As IIIA plus pneumoperitoneum |

Serial abdominal radiographs (supine and lateral decubitus or cross-table lateral) every 6–12 hours in the acute phase detect perforation. Bowel ultrasound, where expertise exists, can show bowel wall thinning, absent perfusion and complex free fluid before free air appears.`,
        },
        {
          title: `Medical and surgical management`,
          content: `Medical treatment is the mainstay for stages I and II:

- Stop enteral feeds, pass an orogastric tube on free drainage and aspirate regularly.
- Give intravenous fluids, correct acidosis, thrombocytopenia and coagulopathy, and support ventilation and circulation as needed.
- Start broad-spectrum intravenous antibiotics after a blood culture, commonly ampicillin (or a penicillin), gentamicin and metronidazole, adjusted to local sensitivities; courses of about 7–14 days are usual for definite NEC.
- Provide parenteral nutrition where available, and restart feeds cautiously, preferably with breast milk, once the baby has recovered.

**Pneumoperitoneum is the one absolute indication for surgery.** Relative indications include clinical deterioration despite maximal medical treatment, a fixed dilated loop on serial films, abdominal wall erythema, a tender mass, and paracentesis showing brown fluid or bacteria. The operative options are laparotomy, with resection of clearly necrotic bowel and stomas (or, in selected localised disease, primary anastomosis), and **primary peritoneal drainage** under local anaesthesia, which is often used in extremely low birth weight babies too unstable for laparotomy. Trials comparing the two approaches have not shown a clear overall advantage for either, and practice varies. In extensive (pan-intestinal) disease the surgeon limits resection to preserve length, uses a "clip and drop" approach with a planned second look, or adopts a "patch, drain and wait" strategy.

Late complications include intestinal strictures (most often in the colon, presenting weeks later with obstruction, so a contrast enema is often done before feeds are advanced or stomas closed), short bowel syndrome and impaired neurodevelopment. Prevention rests on exclusive breast milk feeding, cautious feed advancement and, increasingly in high-income units, probiotics, although their use remains debated. Mortality of surgical NEC remains substantial everywhere and is higher in our setting, where ventilation and parenteral nutrition are scarce.`,
        },
      ],
    },
    {
      title: `Abdominal Wall Defects`,
      content: `The two major congenital abdominal wall defects are gastroschisis and exomphalos (omphalocele). They are frequently confused, but their anatomy, associated anomalies, management and prognosis differ fundamentally.

| Feature | Gastroschisis | Exomphalos (omphalocele) |
| --- | --- | --- |
| Site | Small defect, almost always to the right of an intact cord | Central defect at the umbilical ring; cord inserts into the sac |
| Covering sac | None; bowel exposed, often thickened and matted | Present (amnion and peritoneum) unless ruptured |
| Contents | Small and large bowel, sometimes stomach or gonad | Bowel; liver in exomphalos major |
| Associated anomalies | Uncommon apart from intestinal atresia | Common: cardiac, chromosomal (trisomy 13, 18, 21), Beckwith–Wiedemann syndrome |
| Maternal factors | Young maternal age | Often older maternal age |
| Main threat to life | Heat and fluid loss, sepsis, bowel ischaemia, prolonged gut dysfunction | Associated anomalies, pulmonary hypoplasia in giant defects |`,
      subsections: [
        {
          title: `Gastroschisis`,
          content: `The exposed bowel loses heat and water rapidly and can become ischaemic if the defect is tight or the bowel kinks. Immediately after birth:

- Wrap the bowel in clean cling film or place the lower body in a sterile plastic bag, keeping the bowel central and supported, never kinked over the abdominal wall.
- Lie the baby on the right side to avoid tension on the mesentery.
- Pass a gastric tube, start intravenous fluids (needs are high) and antibiotics, keep warm and transfer urgently.

The bowel is returned either by primary closure, by gradual reduction in a preformed spring-loaded silo or an improvised silo with later closure, or by sutureless closure using the umbilical cord. The bowel often takes weeks to function, during which parenteral nutrition is ideally provided. The Global PaedSurg prospective cohort study (2021) found that mortality from gastroschisis was close to 90% in low-income countries compared with under 2% in high-income countries, largely because of the lack of neonatal intensive care, parenteral nutrition and timely silo reduction. Low-cost silos, ward-based reduction, early feeding and good neonatal nursing are central to improving survival in our region.`,
        },
        {
          title: `Exomphalos`,
          content: `Exomphalos minor (defect under about 4–5 cm, no liver; definitions vary between units) is usually closed primarily. Exomphalos major and giant exomphalos with an intact sac can be managed **non-operatively**: the sac is painted with an escharotic agent (for example silver sulfadiazine or a silver-impregnated dressing) to promote epithelialisation, and the resulting ventral hernia is repaired months or years later. Povidone-iodine and mercurochrome have been used but carry risks of hypothyroidism and mercury toxicity respectively. Every baby with exomphalos needs an echocardiogram, a careful search for chromosomal features, and monitoring of glucose, because babies with Beckwith–Wiedemann syndrome (macroglossia, overgrowth, exomphalos) develop severe hypoglycaemia from hyperinsulinism, and later need surveillance for embryonal tumours such as Wilms tumour and hepatoblastoma.`,
        },
      ],
    },
    {
      title: `Infantile Hypertrophic Pyloric Stenosis`,
      content: `Infantile hypertrophic pyloric stenosis (IHPS) is hypertrophy and hyperplasia of the circular muscle of the pylorus, producing progressive gastric outlet obstruction in the first weeks of life. It is the commonest condition requiring surgery in early infancy in many Western countries; it appears to be less frequent in African populations, but it is regularly seen in Nigerian practice. It is about four times commoner in boys, is often seen in firstborn sons, shows familial clustering, and has been associated with exposure to erythromycin and azithromycin in early infancy. The cause is unknown; reduced neuronal nitric oxide synthase in the pyloric muscle has been demonstrated.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `Symptoms usually begin at **2–8 weeks of age** (most commonly 3–6 weeks). The baby has **non-bilious, projectile vomiting** shortly after feeds, because the obstruction is proximal to the ampulla. Characteristically the infant is hungry and feeds eagerly immediately after vomiting. With time there is weight loss, dehydration, constipation and lethargy; vomitus may be streaked with altered blood from gastritis. A mild unconjugated hyperbilirubinaemia occurs in a few infants.

On examination, visible gastric peristalsis passing from left to right may be seen during a **test feed**. The pyloric "tumour" or **olive** is felt in the epigastrium or right upper quadrant, just lateral to the rectus, best when the baby is relaxed, feeding and the stomach has been emptied by a nasogastric tube. A confidently palpated olive is diagnostic.`,
        },
        {
          title: `Metabolic derangement`,
          content: `Repeated vomiting of gastric juice loses hydrogen and chloride ions, producing a **hypochloraemic metabolic alkalosis**. The kidney initially excretes bicarbonate with sodium and potassium in an alkaline urine. As dehydration progresses, aldosterone drives sodium retention in exchange for potassium and hydrogen ions, causing **hypokalaemia** and a **paradoxical aciduria** that worsens the alkalosis. Alkalosis also reduces ionised calcium and depresses ventilation.

The importance for surgery is that an alkalotic infant is at risk of **postoperative apnoea** after anaesthesia. IHPS is therefore a **medical emergency but not a surgical one**: the operation waits until the electrolytes are corrected.`,
        },
        {
          title: `Investigation`,
          content: `**Ultrasound** is the investigation of choice when the olive cannot be felt. Commonly used criteria are a pyloric muscle thickness of 3 mm or more (some use 4 mm) and a pyloric channel length of 15–17 mm or more, with failure of the pylorus to open during real-time observation. An upper GI contrast study, used where ultrasound expertise is unavailable, shows the elongated narrow pyloric canal ("string sign"), with "shoulder" and "double track" signs. Blood tests include electrolytes, urea, chloride, bicarbonate (or a capillary blood gas), glucose and bilirubin.`,
        },
        {
          title: `Resuscitation before surgery`,
          content: `- Stop feeds and pass a nasogastric tube on free drainage; replace aspirate with 0.9% saline containing potassium chloride.
- If shocked, give 10–20 mL/kg of 0.9% saline as a bolus.
- Rehydrate with an isotonic, glucose-containing fluid (0.9% saline with 5% dextrose in most current protocols; 0.45% saline with 5% dextrose in older protocols) with potassium chloride added once urine output is established, commonly at about 1.5 times maintenance.
- Repeat electrolytes every 6–12 hours. Commonly used targets before surgery are serum chloride of at least 100 mmol/L (some units use 106) and bicarbonate below about 28 mmol/L (some use 30), with a normal potassium.

Correction usually takes 24–48 hours, longer in severely depleted infants.`,
        },
        {
          title: `Pyloromyotomy`,
          content: `The operation is the **Ramstedt pyloromyotomy**, performed through a right upper quadrant transverse incision, a supraumbilical (Bianchi) incision or laparoscopically. The pylorus is delivered, and a longitudinal incision is made through the serosa on its anterosuperior avascular surface, from the pyloric vein of Mayo onto the gastric antrum. The muscle is split down to the submucosa with a blunt spreader until the mucosa bulges throughout the length of the incision and the two halves move independently.

The main hazard is **mucosal perforation**, most often at the duodenal end, where the hypertrophied muscle ends abruptly against the thin duodenal wall. It is detected by instilling air through the nasogastric tube; if found, it is repaired and covered with omentum, or the myotomy is closed and a new one performed at a different site, and feeds are delayed for about 24 hours. Other complications are incomplete myotomy (persistent vomiting beyond the first week), wound infection and incisional hernia. Feeds can usually be restarted within a few hours, with rapid advance to full feeds; some vomiting in the first 24–48 hours is expected. The long-term outcome is excellent.`,
        },
      ],
    },
    {
      title: `Intussusception`,
      content: `Intussusception is the invagination of a segment of bowel (the intussusceptum) into the adjacent distal bowel (the intussuscipiens). The mesentery is dragged in with it, causing venous obstruction, oedema, mucosal bleeding and eventually arterial ischaemia, gangrene and perforation. It is the commonest cause of intestinal obstruction in infants and young children beyond the neonatal period.`,
      subsections: [
        {
          title: `Epidemiology and causes`,
          content: `Most cases occur between 3 months and 3 years, with a peak at 5–9 months, and boys are affected more often. About 90% of childhood intussusceptions are **ileocolic** and idiopathic: hypertrophy of the Peyer patches in the terminal ileum after a viral infection (adenovirus, rotavirus) or around the time of weaning acts as the lead point. A pathological lead point becomes more likely outside the usual age range, particularly beyond about 3 years:

| Lead point | Clue |
| --- | --- |
| Meckel diverticulum | Older infant or child, recurrent episodes |
| Polyp (juvenile, Peutz–Jeghers) | Pigmented lips in Peutz–Jeghers syndrome |
| Lymphoma (including Burkitt) | Child over 3 years, weight loss, mass |
| Henoch–Schönlein purpura | Purpuric rash; often small-bowel intussusception |
| Duplication cyst | Cystic lesion on ultrasound |

A small increase in intussusception risk was observed with the first rotavirus vaccine (RotaShield), which was withdrawn; current rotavirus vaccines carry a much smaller risk that is clearly outweighed by their benefits.`,
        },
        {
          title: `Clinical features`,
          content: `The classic triad is **colicky abdominal pain, vomiting and rectal bleeding**, but it is present in only a minority of children. A previously well infant develops episodes of inconsolable screaming with pallor and drawing up of the legs, lasting a few minutes and recurring every 15–20 minutes, with lethargy between attacks. Vomiting is initially of stomach contents and later bilious. The **"redcurrant jelly" stool** of blood and mucus is a relatively late sign of mucosal ischaemia. Some infants present only with lethargy and pallor.

Examination may reveal a **sausage-shaped mass** in the right upper quadrant or along the line of the transverse colon, with emptiness of the right iliac fossa (Dance sign). Rectal examination may show blood and mucus, and occasionally the apex is felt or prolapses through the anus. Late presentation, common in our setting, brings distension, dehydration, fever, peritonitis and shock. Acute bacillary dysentery and gastroenteritis are the commonest misdiagnoses.`,
        },
        {
          title: `Investigation`,
          content: `**Ultrasound** is the investigation of choice, with very high sensitivity and specificity in experienced hands: a **target (doughnut) sign** in transverse section and a **pseudokidney sign** in longitudinal section, usually in the right abdomen. It can also identify a lead point, free fluid and absent blood flow in the bowel wall. A plain radiograph may show a soft tissue mass, an absent caecal gas shadow, small bowel obstruction or free air, and is mainly useful to exclude perforation before an enema.`,
        },
        {
          title: `Non-operative reduction`,
          content: `After resuscitation (intravenous access, fluid bolus if needed, nasogastric tube, analgesia, antibiotics in many protocols) and with a surgeon informed and theatre available, a radiological enema is the first-line treatment in a stable child without peritonitis:

- **Pneumatic (air) reduction** under fluoroscopy, with a controlled maximum pressure, commonly about 120 mmHg.
- **Hydrostatic reduction** with saline under ultrasound guidance, which avoids radiation and is particularly useful in resource-limited settings, or with contrast under fluoroscopy.

Successful reduction is shown by free flow of air or fluid into the terminal ileum and disappearance of the mass. Success rates of 80–90% are reported in high-income settings; they are lower when the history is long. A delayed repeat enema after a few hours is reasonable in a stable child after a partial reduction.

**Contraindications** are peritonitis, perforation (free air) and shock that does not respond to resuscitation. A long history, rectal bleeding and small bowel obstruction reduce the success rate but are not absolute contraindications. The main complication is perforation, which with air enema can cause a tension pneumoperitoneum needing immediate needle decompression. Recurrence after enema reduction occurs in roughly 10% of children, usually within days, and is again treated by enema.`,
        },
        {
          title: `Operative management`,
          content: `Indications for surgery are peritonitis, perforation, failed or incomplete enema reduction, a suspected pathological lead point, and the absence of safe radiological facilities. Through a right transverse incision (or laparoscopically), the intussusception is reduced by **squeezing the apex retrogradely** from distal to proximal, like squeezing toothpaste from a tube, never by pulling on the proximal bowel. Viability is assessed after warming. Gangrenous, irreducible or perforated bowel, or a pathological lead point, requires resection (usually an ileocolic or limited right hemicolectomy) with primary anastomosis where the child's condition allows. Appendicectomy is commonly added. Nigerian series have reported that many children present late and need bowel resection, with higher mortality than in high-income countries; earlier recognition by primary health workers is the key to reducing both.`,
        },
      ],
    },
    {
      title: `Groin and Umbilical Conditions`,
      content: `Inguinal hernia, hydrocele, undescended testis and umbilical hernia are the most frequent reasons for elective paediatric surgery. Their pathology differs from adult disease, and so does their operation.`,
      subsections: [
        {
          title: `Embryology of the processus vaginalis`,
          content: `The processus vaginalis is a peritoneal diverticulum that accompanies the testis through the inguinal canal into the scrotum in the last trimester and normally obliterates around birth, leaving the tunica vaginalis around the testis. Failure to obliterate produces a spectrum: a complete patent processus allows bowel or omentum into the scrotum (inguinoscrotal hernia); a narrow patent processus admits only fluid (communicating hydrocele); a segment that remains patent between closed segments forms an encysted hydrocele of the cord (in girls, a hydrocele of the canal of Nuck).

Paediatric inguinal hernias are therefore almost all **indirect**, and the posterior wall of the canal is normal; the operation required is a **herniotomy** (high ligation of the sac), not a repair of the posterior wall.`,
        },
        {
          title: `Inguinal hernia`,
          content: `Inguinal hernia occurs in a few per cent of term children and is several times commoner in boys and in preterm infants, in whom it can affect a large proportion of the most premature. It is right-sided in most children and bilateral in a minority. It presents as an intermittent groin or scrotal swelling, especially on crying or straining, that reduces spontaneously or with gentle pressure; the cord may feel thickened ("silk sign").

The risk of **incarceration** is highest in the first year of life, especially in premature infants, and incarceration threatens both the bowel and the testis (by compression of the testicular vessels). For this reason, infant hernias should be repaired soon after diagnosis rather than placed on a long waiting list. In girls, an irreducible "lump" in the hernia may be the ovary, and bilateral hernias in a phenotypic girl should prompt consideration of complete androgen insensitivity syndrome.

**Herniotomy**: through a small skin-crease incision, the external oblique is opened in older children (not always in infants, in whom the rings overlie each other), the sac is separated carefully from the vas and vessels, twisted, transfixed and ligated at the internal ring, and excess sac removed. Laparoscopic repair is also practised. Complications include recurrence, injury to the vas, testicular atrophy and iatrogenic ascent of the testis.`,
        },
        {
          title: `The incarcerated inguinal hernia`,
          content: `1. Resuscitate the child, give analgesia and keep nil by mouth.
2. If there are no signs of strangulation (peritonitis, shock, discoloured overlying skin, blood per rectum), attempt **gentle taxis** after adequate analgesia or sedation, elevating the foot of the bed; most incarcerated paediatric hernias can be reduced.
3. After successful reduction, perform herniotomy after 24–48 hours, once oedema of the sac has settled and the tissues are less friable, but in the same admission.
4. If reduction fails, or there are signs of strangulation, operate immediately; the bowel and testis are assessed, and resection is performed if the bowel is non-viable.

In the operating theatre, many incarcerated hernias reduce on induction of anaesthesia; the bowel must still be inspected if strangulation was suspected.`,
        },
        {
          title: `Hydrocele`,
          content: `Hydroceles in infants are common and usually communicating. They are painless, transilluminate, and the examiner can get above the swelling, which distinguishes them from a hernia. Most resolve spontaneously as the processus closes, so observation is recommended in infancy. Surgery (ligation of the patent processus through an inguinal approach, as for a herniotomy, rather than the scrotal procedures used in adults) is offered if the hydrocele persists beyond about 1–2 years of age (thresholds vary between guidelines), varies markedly in size suggesting a wide communication, or is associated with a hernia. A new hydrocele in an older child should prompt examination for an underlying testicular tumour or torsion, with ultrasound if the testis cannot be felt.`,
        },
        {
          title: `Undescended testis`,
          content: `About 1–3% of term boys and a larger proportion of preterm boys have an undescended testis at birth; many descend in the first few months, but a testis that has not descended by about 6 months will not descend spontaneously. Undescended testes must be distinguished from **retractile** testes, which can be brought to the bottom of the scrotum and stay there, and require no surgery but should be reviewed.

The risks of an undescended testis are reduced fertility, an increased risk of malignancy (germ cell tumour), torsion, associated hernia and psychological effects. Current guidelines recommend **orchidopexy between 6 and 18 months of age**; the European guideline advises completion by 12 months and the American Urological Association by 18 months. A palpable testis is brought down through an inguinal incision with high ligation of the associated processus and fixed in a dartos pouch. An impalpable testis is assessed by examination under anaesthesia and laparoscopy, and an intra-abdominal testis may need a staged Fowler–Stephens orchidopexy. Bilateral impalpable testes in a newborn require urgent assessment for a disorder of sex development, including congenital adrenal hyperplasia in a virilised genetic female.`,
        },
        {
          title: `Umbilical hernia`,
          content: `Umbilical hernia results from a patent umbilical ring and is particularly common in African children and in preterm infants. Unlike adult paraumbilical hernias, the defect is a true umbilical hernia that usually narrows and closes spontaneously, commonly by 4–5 years of age, and incarceration is rare. Strapping coins or binders over the umbilicus does not help and may cause skin damage. Repair (with a curved subumbilical incision and closure of the fascial defect) is offered for hernias that persist beyond about 4–5 years, very large defects unlikely to close (often quoted as over 1.5–2 cm), incarceration, or complications. A **supraumbilical (paraumbilical)** hernia in a child does not close spontaneously and should be repaired.`,
        },
      ],
    },
    {
      title: `Other Common Conditions in Brief`,
      content: `Several other conditions form a large part of everyday paediatric surgical work in Nigeria. They are covered in neighbouring library articles but must be recognised in any approach to the sick child.`,
      subsections: [
        {
          title: `Acute abdomen in older children`,
          content: `- **Acute appendicitis** is the commonest acute surgical abdomen in older children. Young children present late and perforate early because the omentum is short and history is hard to obtain.
- **Typhoid ileal perforation** remains an important cause of peritonitis and death in Nigerian children. It typically follows one to two weeks of fever and requires resuscitation, antibiotics and early laparotomy.
- **Meckel diverticulum** may present with painless rectal bleeding (ectopic gastric mucosa), intussusception, obstruction or diverticulitis; a technetium pertechnetate scan helps where available.
- **Testicular torsion** is a surgical emergency in which exploration must not be delayed for investigations if the diagnosis is likely.`,
        },
        {
          title: `Neonatal and childhood masses`,
          content: `Abdominal masses in children are most often renal (hydronephrosis, Wilms tumour) or adrenal (neuroblastoma). Burkitt lymphoma is common in the West African tropics and may present as an abdominal mass or intussusception in an older child. Sacrococcygeal teratoma is the commonest neonatal tumour and should be excised early, with the coccyx, because the risk of malignancy rises with age. Any child with a mass should be evaluated with ultrasound, appropriate tumour markers and cross-sectional imaging before biopsy or excision, in discussion with the paediatric oncology team.`,
        },
        {
          title: `Congenital diaphragmatic hernia`,
          content: `Congenital diaphragmatic hernia (CDH) is a defect in the diaphragm through which abdominal viscera enter the chest. About 85% are left-sided posterolateral (Bochdalek) defects; anterior retrosternal (Morgagni) hernias are less common and often present later. The real threat to life is not the hernia but the associated **pulmonary hypoplasia and pulmonary hypertension**.

The newborn presents with respiratory distress and cyanosis, a scaphoid abdomen, a barrel-shaped chest, displaced heart sounds and bowel sounds in the chest; the radiograph shows bowel loops in the hemithorax with mediastinal shift. Management priorities:

- Intubate early if there is respiratory distress and **avoid bag-and-mask ventilation**, which inflates the herniated bowel and worsens lung compression.
- Pass an orogastric tube on suction to decompress the stomach and bowel.
- Use gentle ventilation with permissive hypercapnia and accept preductal saturations of about 85% or more, to avoid barotrauma to the hypoplastic lungs.
- Repair the defect (primary closure or a patch) only after the cardiorespiratory state has stabilised; CDH is a physiological emergency, not a surgical one.

Survival is good in experienced high-income centres with ventilation and pulmonary vasodilator support, but in resource-limited settings babies with severe hypoplasia often die before or soon after surgery, and survivors are usually those with milder disease who present later.`,
        },
        {
          title: `Penile and urethral conditions`,
          content: `- **Hypospadias**: the urethral meatus opens on the ventral surface of the penis, scrotum or perineum, usually with a dorsal hooded prepuce and ventral curvature (chordee). The foreskin is needed for repair, so **circumcision must not be performed** in a boy with hypospadias. Repair is usually done at about 6–18 months. Severe proximal hypospadias with an undescended testis should prompt assessment for a disorder of sex development.
- **Circumcision complications** are a frequent reason for paediatric surgical referral in Nigeria: haemorrhage, meatal stenosis, urethrocutaneous fistula, excessive skin removal, partial or total glans amputation and infection. Circumcision is contraindicated in hypospadias, epispadias, a buried or webbed penis and uncorrected bleeding disorders.
- **Posterior urethral valves** are the commonest cause of congenital lower urinary tract obstruction in boys. They may be suspected antenatally from bilateral hydronephrosis and a thick-walled bladder, or present with a poor urinary stream, urinary infection, a palpable bladder or renal failure. The micturating cystourethrogram is diagnostic. Initial management is bladder drainage with a urethral catheter and correction of electrolytes, followed by endoscopic valve ablation (or vesicostomy in a small baby when endoscopes are unavailable) and long-term renal follow-up.`,
        },
      ],
    },
    {
      title: `Paediatric Surgery in Resource-Limited Settings`,
      content: `The Lancet Commission on Global Surgery (2015) estimated that billions of people lack access to safe, affordable surgical and anaesthesia care, and children in sub-Saharan Africa are among the worst served. The Global PaedSurg study (2021) showed that babies born with common gastrointestinal anomalies such as gastroschisis, oesophageal atresia and anorectal malformation are far more likely to die in low-income countries than in high-income countries. The gap is mainly in prehospital and perioperative care rather than in the operations themselves.`,
      subsections: [
        {
          title: `Reasons for excess mortality`,
          content: `| Factor | Practical consequence |
| --- | --- |
| Delayed recognition and referral | Aspiration pneumonia in oesophageal atresia, gangrene in volvulus and intussusception |
| Hypothermia during transfer | Acidosis, coagulopathy, sepsis and death before or after surgery |
| Lack of neonatal intensive care | No ventilation for respiratory failure after major surgery |
| No parenteral nutrition | Death from malnutrition in gastroschisis and short bowel |
| Sepsis and limited antibiotics | Overwhelming infection in premature babies |
| Few trained paediatric anaesthetists and surgeons | Delays to theatre and higher anaesthetic risk |
| Out-of-pocket payment | Families delay presentation or abandon treatment |`,
        },
        {
          title: `What improves outcomes`,
          content: `- **Training birth attendants and primary health workers** to examine every newborn (pass a tube in the mucusy baby, inspect the anus, recognise bilious vomiting) and to refer early.
- **Safe transfer**: skin-to-skin warmth, an open nasogastric tube, nil by mouth, intravenous dextrose-containing fluid if available, the bowel wrapped in a plastic bag in gastroschisis, and a referral note.
- **Simple, evidence-based perioperative bundles**: temperature checks, glucose monitoring, careful fluid prescribing, prophylactic antibiotics and the WHO Surgical Safety Checklist.
- **Low-cost adaptations**: ultrasound-guided saline enema reduction of intussusception, preformed or improvised silos for gastroschisis with ward-based reduction, escharotic management of large exomphalos, and early enteral feeding with breast milk.
- **Task sharing and networks**: collaboration between paediatric surgeons, general surgeons in district hospitals, neonatologists and nurses, supported by telephone or WhatsApp advice and clear referral pathways.
- **Financial protection**: health insurance cover for children and waiver schemes, so that families present early and complete treatment, including staged procedures such as colostomy closure.`,
        },
        {
          title: `Antenatal diagnosis and counselling`,
          content: `Antenatal ultrasound can identify abdominal wall defects, duodenal atresia (double bubble with polyhydramnios), dilated bowel and some cases of oesophageal atresia. Where antenatal diagnosis is made, the mother should be referred to deliver in a centre with paediatric surgical support, which avoids the hazards of neonatal transfer. Even where antenatal ultrasound is not universal, routine examination of the newborn by a trained person remains the single most important screening tool.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Neonates have a high surface area to weight ratio, small glycogen stores and limited renal reserve, so hypothermia, hypoglycaemia and fluid errors are common, preventable causes of death.`,
    `Maintenance fluid follows Holliday–Segar (4–2–1 mL/kg/h); use isotonic fluid with glucose in children beyond the neonatal period, check sodium and glucose daily, and give resuscitation boluses only for a clear indication with reassessment.`,
    `Bilious vomiting in a neonate is surgical until proven otherwise, and malrotation with midgut volvulus must be excluded urgently by an upper GI contrast study or laparotomy.`,
    `Oesophageal atresia is suspected in a mucusy baby and confirmed by a tube that will not pass beyond 10–12 cm; type C (distal fistula) is commonest, and half have VACTERL or other anomalies.`,
    `The double bubble with no distal gas is diagnostic of duodenal atresia, which is associated with trisomy 21 and treated by duodenoduodenostomy.`,
    `Jejunoileal atresia results from an intrauterine vascular accident; the Grosfeld classification (types I–IV) guides surgery, and the entire bowel must be checked for further atresias.`,
    `Hirschsprung disease presents with delayed passage of meconium; diagnosis is by rectal biopsy, and enterocolitis is the main cause of death.`,
    `Anorectal malformations are classified by the Krickenbeck system; perineal fistulas are repaired primarily, while most males without a visible fistula need a divided sigmoid colostomy followed by PSARP.`,
    `Necrotising enterocolitis is mainly a disease of fed preterm babies; most cases are treated medically, and pneumoperitoneum is the only absolute indication for surgery.`,
    `Congenital diaphragmatic hernia is a physiological, not surgical, emergency: intubate, decompress the stomach, avoid bag-and-mask ventilation and repair only after stabilisation.`,
    `Pyloric stenosis causes hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria; correct electrolytes before Ramstedt pyloromyotomy.`,
    `Ileocolic intussusception in an infant is treated first by air or saline enema reduction unless there is peritonitis, perforation or uncorrected shock.`,
    `Paediatric inguinal hernias are indirect and are treated by herniotomy soon after diagnosis because incarceration is commonest in infancy.`,
    `Orchidopexy for undescended testis is recommended between 6 and 18 months, while most umbilical hernias close spontaneously by 4–5 years.`,
  ],

  examTips: [
    `In any short case or vignette of a vomiting neonate, state the colour of the vomit first: bilious points to obstruction distal to the ampulla, and you must mention malrotation with volvulus.`,
    `Know the biochemistry of pyloric stenosis thoroughly, including why the urine becomes paradoxically acidic, and say explicitly that the operation is not an emergency.`,
    `Be able to draw and label the Gross classification of oesophageal atresia and state which type is commonest and which give a gasless abdomen.`,
    `For anorectal malformations, examiners expect the 24-hour rule, the VACTERL screen, the decision between primary repair and colostomy, and the name of the PSARP operation.`,
    `When discussing intussusception, list the contraindications to enema reduction and describe how to reduce the intussusception at laparotomy (squeeze, do not pull).`,
    `Contrast gastroschisis and exomphalos in a table (site, sac, associations, prognosis); this is a favourite viva question.`,
    `Always calculate maintenance fluid aloud for the weight given in a fluid question and name the fluid type, the additives and how you will monitor.`,
  ],

  clinicalPearls: [
    `A baby who passes meconium can still have duodenal atresia or malrotation; passage of meconium does not exclude a high obstruction.`,
    `A soft, non-distended abdomen does not exclude midgut volvulus, because the obstruction is high; the sick-looking baby with green vomit needs an urgent study.`,
    `Feeding a mucusy newborn before passing a tube is the most common error that converts a curable oesophageal atresia into a fatal aspiration pneumonia.`,
    `Empty the stomach with a nasogastric tube before feeling for the pyloric olive; a relaxed, feeding baby makes the olive much easier to palpate.`,
    `In an older child with intussusception, especially beyond 3 years, look for a pathological lead point such as Burkitt lymphoma, a polyp or a Meckel diverticulum.`,
    `A bilateral inguinal hernia in a phenotypic girl may contain testes; inspect the gonad at herniotomy and consider androgen insensitivity.`,
    `In gastroschisis, kinking of the bowel over the edge of the defect causes ischaemia during transfer; support the bowel centrally and lay the baby on the right side.`,
    `Check the blood glucose of every baby with exomphalos; Beckwith–Wiedemann syndrome causes profound hypoglycaemia.`,
    `Never circumcise a boy with a hooded prepuce or ventral meatus; the foreskin is the tissue needed for hypospadias repair.`,
  ],

  commonMistakes: [
    `Prescribing hypotonic fluid (such as 0.18% saline with dextrose) as postoperative maintenance, causing hyponatraemic encephalopathy.`,
    `Taking an infant with pyloric stenosis to theatre before the alkalosis and hypokalaemia are corrected, risking postoperative apnoea.`,
    `Treating bilious vomiting in a neonate as feed intolerance or sepsis and delaying the contrast study until the bowel has infarcted.`,
    `Misdiagnosing intussusception as dysentery or gastroenteritis because the child has bloody stools, and so presenting late with gangrenous bowel.`,
    `Performing a posterior wall repair (herniorrhaphy) instead of a simple herniotomy in a child, or placing an infant hernia on a long waiting list.`,
    `Making a decision about colostomy versus primary repair in anorectal malformation within the first few hours, before meconium has had time to appear through a fistula.`,
    `Continuing feeds in a preterm baby with distension, bilious aspirates and bloody stools instead of stopping feeds and starting treatment for necrotising enterocolitis.`,
    `Pulling the proximal bowel to reduce an intussusception at laparotomy, which tears the bowel.`,
    `Untwisting a midgut volvulus clockwise, which tightens it, or resecting extensive bowel of doubtful viability instead of planning a second look.`,
  ],

  references: [
    `Holcomb GW III, Murphy JP, St Peter SD, eds. Holcomb and Ashcraft's Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020.`,
    `Coran AG, Adzick NS, Krummel TM, Laberge JM, Shamberger RC, Caldamone AA, eds. Pediatric Surgery. 7th ed. Philadelphia: Elsevier Saunders; 2012.`,
    `Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, eds. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.`,
    `Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(5):823–832.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital (NICE guideline NG29). London: NICE; 2015 (updated 2020).`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.`,
    `Spitz L, Kiely EM, Morecroft JA, Drake DP. Oesophageal atresia: at-risk groups for the 1990s. J Pediatr Surg. 1994;29(6):723–725.`,
    `Grosfeld JL, Ballantine TV, Shoemaker R. Operative management of intestinal atresia and stenosis based on pathologic findings. J Pediatr Surg. 1979;14(3):368–375.`,
    `Holschneider A, Hutson J, Peña A, et al. Preliminary report on the International Conference for the Development of Standards for the Treatment of Anorectal Malformations. J Pediatr Surg. 2005;40(10):1521–1526.`,
    `Peña A, de Vries PA. Posterior sagittal anorectoplasty: important technical considerations and new applications. J Pediatr Surg. 1982;17(6):796–811.`,
    `Bell MJ, Ternberg JL, Feigin RD, et al. Neonatal necrotizing enterocolitis: therapeutic decisions based upon clinical staging. Ann Surg. 1978;187(1):1–7.`,
    `Walsh MC, Kliegman RM. Necrotizing enterocolitis: treatment based on staging criteria. Pediatr Clin North Am. 1986;33(1):179–201.`,
    `Global PaedSurg Research Collaboration. Mortality from gastrointestinal congenital anomalies at 264 hospitals in 74 low-income, middle-income, and high-income countries: a multicentre, international, prospective cohort study. Lancet. 2021;398(10297):325–339.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 5-week-old firstborn boy has had non-bilious projectile vomiting for 6 days. He is lethargic with sunken eyes. Capillary gas: pH 7.54, bicarbonate 36 mmol/L, chloride 84 mmol/L, potassium 2.9 mmol/L. An olive is palpable. What is the most appropriate next step?`,
      options: [
        `Urgent Ramstedt pyloromyotomy within the next 2 hours`,
        `Intravenous isotonic saline with dextrose and added potassium, with repeat electrolytes before surgery`,
        `Oral rehydration solution and a trial of smaller, more frequent feeds`,
        `Intravenous 0.18% saline with 4% dextrose at twice maintenance`,
        `Upper gastrointestinal contrast study to confirm the diagnosis`,
      ],
      correctAnswer: 1,
      explanation: `Pyloric stenosis is a medical, not surgical, emergency. This infant has hypochloraemic hypokalaemic metabolic alkalosis, which predisposes to postoperative apnoea, so electrolytes must be corrected with isotonic saline containing dextrose and potassium (once urine is passed) before pyloromyotomy. Immediate surgery is unsafe. Oral rehydration does not correct the deficit in a vomiting infant. Hypotonic 0.18% saline worsens hypochloraemia and risks hyponatraemia. A palpable olive is diagnostic, so a contrast study adds nothing and delays treatment.`,
    },
    {
      id: 'q2',
      question: `A 2-day-old term baby, well yesterday, has started vomiting dark-green fluid. The abdomen is soft and not distended, and meconium has been passed. The baby is haemodynamically stable. A plain radiograph shows a mildly distended stomach with some distal gas. What is the most appropriate next investigation?`,
      options: [
        `Contrast enema`,
        `Repeat plain radiograph in 24 hours`,
        `Abdominal CT scan`,
        `Urgent upper gastrointestinal contrast study`,
        `Septic screen and observation on antibiotics`,
      ],
      correctAnswer: 3,
      explanation: `Bilious vomiting in a neonate is surgical until proven otherwise, and malrotation with midgut volvulus must be excluded urgently. In a stable baby the upper GI contrast study is the gold standard, showing the position of the duodenojejunal flexure and any corkscrew twist. A soft abdomen and passed meconium do not exclude volvulus because the obstruction is high. Waiting 24 hours or treating as sepsis risks infarction of the midgut. A contrast enema is for distal obstruction, and CT adds radiation without being the standard test.`,
    },
    {
      id: 'q3',
      question: `A newborn is noticed to have copious frothy saliva and chokes with cyanosis at the first feed. A 10 Fr tube stops at 10 cm from the gums. The radiograph shows the tube coiled in the upper chest and gas throughout the bowel. Which anatomical type is most likely?`,
      options: [
        `Oesophageal atresia with distal tracheo-oesophageal fistula`,
        `Pure oesophageal atresia without fistula`,
        `Oesophageal atresia with proximal tracheo-oesophageal fistula only`,
        `H-type tracheo-oesophageal fistula without atresia`,
        `Congenital oesophageal stenosis`,
      ],
      correctAnswer: 0,
      explanation: `Gross type C, atresia with a distal fistula, accounts for about 85% of cases. The tube coils in the blind upper pouch, and air passes from the trachea through the distal fistula into the stomach, giving gas in the bowel. Pure atresia (type A) and atresia with only a proximal fistula (type B) produce a gasless abdomen. H-type fistula has no atresia, so a tube passes to the stomach and presentation is later. Stenosis would allow a tube to pass with resistance and does not produce this neonatal picture.`,
    },
    {
      id: 'q4',
      question: `While awaiting transfer to theatre, a neonate with oesophageal atresia and distal fistula develops increasing abdominal distension and desaturation. Which aspect of preoperative care is most likely to have caused this deterioration?`,
      options: [
        `Nursing the baby head-up at 30–45 degrees`,
        `Continuous suction of the upper pouch through a Replogle tube`,
        `Starting intravenous 10% dextrose maintenance fluid`,
        `Giving intravenous broad-spectrum antibiotics`,
        `Vigorous bag-and-mask ventilation during a desaturation episode`,
      ],
      correctAnswer: 4,
      explanation: `Positive-pressure ventilation by bag and mask forces gas through the distal tracheo-oesophageal fistula into the stomach, distending it, splinting the diaphragm and causing further hypoxia and even gastric perforation. It should be avoided where possible, and if intubation is needed the tube tip should lie beyond the fistula. Head-up positioning reduces reflux through the fistula, Replogle suction prevents aspiration of saliva, and dextrose maintenance and antibiotics are appropriate parts of preoperative care, so none of them explains the distension.`,
    },
    {
      id: 'q5',
      question: `A neonate with features of trisomy 21 has bilious vomiting from the first day. The radiograph shows a large gas-filled stomach and proximal duodenum with no gas beyond. What is the definitive treatment?`,
      options: [
        `Gastrojejunostomy`,
        `Division of an annular pancreas`,
        `Duodenoduodenostomy`,
        `Pyloromyotomy`,
        `Ladd procedure alone`,
      ],
      correctAnswer: 2,
      explanation: `A double bubble without distal gas is diagnostic of complete duodenal obstruction, usually duodenal atresia, which is strongly associated with trisomy 21. The treatment is duodenoduodenostomy, often a diamond-shaped anastomosis, bypassing the obstruction. An annular pancreas must be bypassed, not divided, because division causes pancreatic fistula and does not relieve the underlying duodenal narrowing. Gastrojejunostomy is associated with blind loop and marginal ulcer problems. Pyloromyotomy treats pyloric stenosis, and a Ladd procedure alone does not relieve an intrinsic atresia, though malrotation should be sought.`,
    },
    {
      id: 'q6',
      question: `At laparotomy for neonatal midgut volvulus, the surgeon has untwisted the bowel. Most of the small bowel is dusky but not clearly necrotic after warming. What is the best course of action?`,
      options: [
        `Complete the Ladd procedure, leave the bowel in place and plan a second-look laparotomy in 24–48 hours`,
        `Resect all dusky bowel and perform a primary anastomosis`,
        `Resect all dusky bowel and fashion a high jejunostomy`,
        `Close the abdomen and give palliative care only`,
        `Fix the small bowel to the posterior abdominal wall to prevent recurrence`,
      ],
      correctAnswer: 0,
      explanation: `When the viability of extensive bowel is uncertain, the priority is to preserve length and avoid short bowel syndrome, which is often fatal without parenteral nutrition. The volvulus is reduced, the Ladd procedure completed, and a second look at 24–48 hours allows recovering bowel to declare itself. Resecting all dusky bowel, whether with anastomosis or jejunostomy, sacrifices bowel that may recover. Palliation is premature at this stage. Fixation sutures are not part of the standard Ladd procedure and do not address viability.`,
    },
    {
      id: 'q7',
      question: `An 8-month-old boy has intermittent screaming episodes for 18 hours, vomiting and a redcurrant jelly stool. He is alert, pulse 150/min, capillary refill 2 seconds after one fluid bolus, and the abdomen is soft with a right upper quadrant mass. Ultrasound shows a target sign. What is the most appropriate management?`,
      options: [
        `Immediate laparotomy and manual reduction`,
        `Intravenous antibiotics and observation for spontaneous reduction`,
        `Image-guided air or saline enema reduction with a surgeon available`,
        `Barium meal and follow-through to identify a lead point`,
        `Colonoscopic reduction`,
      ],
      correctAnswer: 2,
      explanation: `This resuscitated, stable infant without peritonitis or perforation should have non-operative reduction by pneumatic or hydrostatic enema under imaging, with the surgical team ready in case of failure or perforation. Success rates are high in idiopathic ileocolic intussusception. Laparotomy is reserved for peritonitis, perforation, failed reduction or uncorrected shock. Antibiotics alone do not reduce an established intussusception. A barium meal is unhelpful and delays treatment, and colonoscopic reduction is not a recognised first-line method.`,
    },
    {
      id: 'q8',
      question: `A 2-year-old girl with intussusception is being considered for air enema reduction. Which finding is an absolute contraindication to the enema?`,
      options: [
        `Symptoms for more than 24 hours`,
        `Blood and mucus per rectum`,
        `Small bowel dilatation on the plain radiograph`,
        `Age over 18 months`,
        `Generalised peritonitis with free intraperitoneal air`,
      ],
      correctAnswer: 4,
      explanation: `Peritonitis and perforation (free air) are absolute contraindications, together with shock that does not respond to resuscitation, because the bowel is already gangrenous or perforated and needs laparotomy. A long history, rectal bleeding and small bowel obstruction lower the chance of success and raise the risk of perforation, but they are relative and many such children are still reduced safely. Age over 18 months raises the possibility of a pathological lead point but does not by itself prevent an attempt at enema reduction.`,
    },
    {
      id: 'q9',
      question: `A term boy is 6 hours old. He has no anal opening, no visible perineal fistula and no meconium in the urine yet. He is otherwise well. What is the most appropriate immediate plan?`,
      options: [
        `Immediate divided sigmoid colostomy`,
        `Gastric decompression, intravenous fluids, VACTERL screening and reassessment of the perineum and urine at 16–24 hours`,
        `Immediate posterior sagittal anorectoplasty`,
        `Invertogram now to measure the distance between rectal gas and the skin`,
        `Feed normally and review in the outpatient clinic`,
      ],
      correctAnswer: 1,
      explanation: `Meconium takes 16–24 hours to be pushed through a fistula and gas takes time to reach the rectum, so the surgical decision is deferred until then while the baby is decompressed, given fluids and screened for associated anomalies. An early colostomy may be unnecessary if a perineal fistula appears, and immediate PSARP without knowing the anatomy is inappropriate. A radiograph taken at 6 hours underestimates rectal descent and may wrongly suggest a high lesion. Feeding a baby with an untreated malformation leads to obstruction.`,
    },
    {
      id: 'q10',
      question: `A 1-day-old girl has a normal-looking vulva but no anus in the normal position. Meconium is seen emerging from an opening in the posterior vestibule, just outside the hymen, with separate urethral and vaginal openings. How is this malformation classified under the Krickenbeck system?`,
      options: [
        `Cloaca`,
        `Perineal fistula`,
        `Rectovaginal fistula`,
        `Vestibular fistula`,
        `Imperforate anus without fistula`,
      ],
      correctAnswer: 3,
      explanation: `A rectal opening in the vestibule, outside the hymen, is a vestibular fistula, the commonest anorectal malformation in girls. A cloaca has a single perineal opening for urethra, vagina and rectum, whereas this girl has separate urethral and vaginal openings. A perineal fistula opens on the perineal skin anterior to the sphincter, not in the vestibule. True rectovaginal fistula is rare and opens inside the vagina, and imperforate anus without fistula has no external opening at all.`,
    },
    {
      id: 'q11',
      question: `A 3-day-old term boy has not passed meconium, has a distended abdomen and bilious vomiting. Rectal examination produces an explosive passage of gas and meconium with temporary relief. Contrast enema shows a narrow rectum with a cone-shaped transition to dilated sigmoid. Which investigation confirms the diagnosis?`,
      options: [
        `Sweat chloride test`,
        `Thyroid function tests`,
        `Suction rectal biopsy`,
        `Anorectal manometry`,
        `Repeat contrast enema at 6 weeks`,
      ],
      correctAnswer: 2,
      explanation: `The picture is classic Hirschsprung disease. Diagnosis is confirmed histologically by suction rectal biopsy showing absent ganglion cells, hypertrophic nerve trunks, increased acetylcholinesterase activity and absent calretinin. A sweat test investigates cystic fibrosis and meconium ileus. Hypothyroidism causes constipation but not this neonatal obstruction with a transition zone. Manometry showing an absent rectoanal inhibitory reflex is supportive in some centres but is not the gold standard and is difficult in neonates, and repeating the enema delays treatment.`,
    },
    {
      id: 'q12',
      question: `A 10-week-old infant with rectosigmoid Hirschsprung disease, awaiting pull-through and managed with washouts, presents with fever, abdominal distension, explosive foul-smelling diarrhoea and lethargy. What is the most appropriate initial management?`,
      options: [
        `Intravenous fluids, broad-spectrum antibiotics including metronidazole, gastric decompression and rectal washouts`,
        `Oral rehydration and loperamide`,
        `Urgent transanal endorectal pull-through`,
        `Stop rectal washouts until the diarrhoea settles`,
        `Stool culture and await the result before treating`,
      ],
      correctAnswer: 0,
      explanation: `This is Hirschsprung-associated enterocolitis, the main cause of death in the disease. It requires resuscitation, broad-spectrum antibiotics with anaerobic cover such as metronidazole, nasogastric decompression and regular rectal washouts to decompress the colon, with a stoma if it does not settle. Antimotility drugs are dangerous because they worsen stasis. Definitive pull-through is not performed during acute enterocolitis. Stopping washouts removes the key decompressive treatment, and waiting for cultures delays life-saving therapy.`,
    },
    {
      id: 'q13',
      question: `A 4-year-old boy weighing 18 kg is fasted after laparotomy for appendicular peritonitis. What is his hourly maintenance fluid requirement by the Holliday–Segar method, and the most appropriate fluid?`,
      options: [
        `56 mL/h of 0.18% saline with 4% dextrose`,
        `72 mL/h of 0.9% saline with 5% dextrose`,
        `40 mL/h of 10% dextrose`,
        `56 mL/h of 0.9% saline with 5% dextrose`,
        `80 mL/h of 0.45% saline with 2.5% dextrose`,
      ],
      correctAnswer: 3,
      explanation: `By the 4–2–1 rule, the first 10 kg needs 40 mL/h and the next 8 kg needs 16 mL/h, giving 56 mL/h. Current guidance recommends isotonic fluid with glucose, such as 0.9% saline with 5% dextrose, because postoperative children secrete antidiuretic hormone and retain free water. The same volume of 0.18% saline is hypotonic and has caused fatal hyponatraemia. 72 mL/h and 80 mL/h are miscalculations, and plain 10% dextrose without sodium is a neonatal regimen that would cause hyponatraemia in this child.`,
    },
    {
      id: 'q14',
      question: `A 6-week-old boy has a reducible right inguinoscrotal swelling that appears on crying. He was born at 32 weeks. The parents ask about timing of surgery. What is the best advice?`,
      options: [
        `Wait until he is 2 years old, as most hernias close spontaneously`,
        `Arrange herniotomy soon, ideally in the next few weeks, because the risk of incarceration is highest in infancy`,
        `Apply a truss until he is old enough for a mesh repair`,
        `Observe, as surgery is only needed if the hernia becomes irreducible`,
        `Perform a Bassini repair of the posterior wall at school age`,
      ],
      correctAnswer: 1,
      explanation: `Paediatric inguinal hernias result from a patent processus vaginalis and do not close spontaneously. The risk of incarceration, threatening both bowel and testis, is greatest in the first year, especially in preterm infants, so herniotomy is arranged soon after diagnosis, with anaesthetic planning for apnoea risk. Waiting until 2 years confuses hernia with hydrocele. Trusses are ineffective and harmful in infants. Mesh and posterior wall repairs such as Bassini are adult operations that are not indicated, because the posterior wall in a child is normal.`,
    },
    {
      id: 'q15',
      question: `A 9-month-old boy is brought with a tense, tender, irreducible right groin swelling for 5 hours. He is feeding, the scrotal skin is not discoloured, there is no blood per rectum and the abdomen is soft. What is the most appropriate management?`,
      options: [
        `Immediate groin exploration without attempting reduction`,
        `Reduction under general anaesthesia followed by discharge home`,
        `Observation with ice packs and review in clinic in 2 weeks`,
        `Ultrasound of the groin and admission for observation only`,
        `Analgesia or sedation, gentle taxis, then herniotomy after 24–48 hours in the same admission`,
      ],
      correctAnswer: 4,
      explanation: `Most incarcerated paediatric hernias without signs of strangulation can be reduced by gentle taxis after analgesia or sedation. Elective herniotomy then follows in 24–48 hours, once the oedema has settled, during the same admission because re-incarceration is common. Immediate exploration is reserved for failed reduction or signs of strangulation, as operating on oedematous tissues increases complications. Discharge without repair, observation with ice packs, or merely imaging leaves the child at continued risk of strangulation and testicular infarction.`,
    },
    {
      id: 'q16',
      question: `An 8-month-old boy has a left testis that cannot be felt in the scrotum and is palpable in the superficial inguinal pouch; it cannot be manipulated into the scrotum. The right testis is normal. What is the most appropriate management?`,
      options: [
        `Observe until puberty, when it will descend`,
        `Hormonal treatment with human chorionic gonadotrophin as definitive therapy`,
        `Diagnostic laparoscopy`,
        `Orchidectomy because of malignancy risk`,
        `Inguinal orchidopexy, completed before 12–18 months of age`,
      ],
      correctAnswer: 4,
      explanation: `A palpable undescended testis that has not descended by 6 months will not descend spontaneously. Orchidopexy through an inguinal incision with ligation of the processus vaginalis is recommended between 6 and 18 months, with European guidance favouring completion by 12 months, to protect fertility and allow examination for later tumour. Waiting until puberty causes germ cell damage. Hormonal therapy has low success and is not recommended as definitive treatment. Laparoscopy is for impalpable testes, and orchidectomy is not indicated for a viable testis.`,
    },
    {
      id: 'q17',
      question: `A term baby has a defect to the right of an intact umbilical cord, with matted, oedematous small bowel exposed and no covering membrane. The referral centre is 3 hours away. Which immediate measure is most important?`,
      options: [
        `Cover the bowel with dry gauze and lay the baby supine`,
        `Wrap the bowel in cling film or a sterile plastic bag, support it centrally, lie the baby on the right side and keep warm`,
        `Attempt reduction of the bowel into the abdomen before transfer`,
        `Feed the baby to prevent hypoglycaemia during transfer`,
        `Paint the bowel with povidone-iodine to prevent infection`,
      ],
      correctAnswer: 1,
      explanation: `This is gastroschisis. The exposed bowel loses heat and fluid rapidly and can become ischaemic if it kinks over the edge of a small defect. Wrapping it in cling film or a plastic bag, keeping it centrally supported and lying the baby on the right side, with warmth, a gastric tube and intravenous fluids, are the key measures. Dry gauze sticks and allows evaporation. Forced reduction in an unprepared baby risks abdominal compartment syndrome. Feeding is contraindicated, and escharotics are used for intact exomphalos sacs, not exposed bowel.`,
    },
    {
      id: 'q18',
      question: `A neonate has a large central abdominal wall defect covered by an intact membrane containing liver and bowel, with the cord inserting into the sac. The baby has macroglossia and is jittery. What is the most important immediate investigation?`,
      options: [
        `Blood glucose`,
        `Karyotype`,
        `Abdominal ultrasound for Wilms tumour`,
        `Serum calcium`,
        `Echocardiogram`,
      ],
      correctAnswer: 0,
      explanation: `Exomphalos with macroglossia suggests Beckwith–Wiedemann syndrome, in which hyperinsulinism causes severe, early neonatal hypoglycaemia; jitteriness is a warning sign, so blood glucose must be checked immediately and treated with 2 mL/kg of 10% dextrose if low. Echocardiography and karyotype are essential parts of the work-up for exomphalos but are not as urgent as correcting hypoglycaemia. Surveillance for Wilms tumour is part of long-term follow-up, and hypocalcaemia is less likely to explain these features.`,
    },
    {
      id: 'q19',
      question: `During a Ramstedt pyloromyotomy, air instilled through the nasogastric tube bubbles from the duodenal end of the myotomy. What is the most appropriate action?`,
      options: [
        `Ignore it, as small leaks seal spontaneously`,
        `Convert to a gastrojejunostomy`,
        `Repair the mucosal perforation, cover with omentum or perform a fresh myotomy elsewhere, and delay feeds for about 24 hours`,
        `Perform a partial gastrectomy`,
        `Close the abdomen and insert a drain only`,
      ],
      correctAnswer: 2,
      explanation: `Mucosal perforation is the main intraoperative complication of pyloromyotomy, usually at the duodenal end where hypertrophic muscle ends abruptly against thin duodenal wall. A recognised perforation is repaired, often with an omental patch, or the myotomy is closed and a new one made at another site, and feeding is delayed for about a day. An unrecognised or ignored perforation causes peritonitis and is the dangerous scenario. Gastrojejunostomy and gastrectomy are excessive, and a drain alone does not treat the leak.`,
    },
    {
      id: 'q20',
      question: `A 5-year-old boy presents with colicky abdominal pain, vomiting and weight loss over 3 weeks. Ultrasound shows an ileocolic intussusception and a solid mass at its apex with enlarged mesenteric nodes. What is the most likely cause?`,
      options: [
        `Hypertrophic Peyer patches after viral infection`,
        `Meckel diverticulum`,
        `Juvenile polyp`,
        `Burkitt lymphoma`,
        `Henoch–Schönlein purpura`,
      ],
      correctAnswer: 3,
      explanation: `Intussusception beyond 3 years is more likely to have a pathological lead point. A solid apex mass with mesenteric nodes and weight loss in a West African child strongly suggests lymphoma, particularly Burkitt lymphoma, which is common in our region. Peyer patch hyperplasia is the idiopathic cause in infants and does not produce a solid mass with nodes. Meckel diverticulum and juvenile polyp are lead points but lack weight loss and nodes, and Henoch–Schönlein purpura usually causes small-bowel intussusception with a purpuric rash.`,
    },
    {
      id: 'q21',
      question: `A 10-month-old girl has a reducible umbilical swelling, about 1 cm wide, that bulges on crying. She has never had pain or irreducibility. The mother has been strapping a coin over it. What is the best advice?`,
      options: [
        `Elective repair within the next month`,
        `Continue strapping the coin to speed closure`,
        `Urgent repair because of the risk of strangulation`,
        `Stop strapping; observe, as most close by 4–5 years, and return if it becomes painful or irreducible`,
        `Ultrasound to exclude a supraumbilical hernia before deciding`,
      ],
      correctAnswer: 3,
      explanation: `True umbilical hernias are common in African children and most close spontaneously by 4–5 years; incarceration is rare. Repair is reserved for persistence beyond that age, very large defects or complications. Coin strapping does not hasten closure and can damage the skin. Early elective or urgent repair is unnecessary for a small, asymptomatic hernia. A supraumbilical hernia, which does not close spontaneously, is diagnosed clinically by its position above the umbilicus rather than by routine ultrasound.`,
    },
    {
      id: 'q22',
      question: `A 2-week-old baby with suspected sepsis and possible necrotising enterocolitis is found unresponsive with blood glucose 1.6 mmol/L. What is the most appropriate immediate treatment?`,
      options: [
        `50% dextrose 1 mL/kg intravenous bolus`,
        `Oral glucose gel and recheck in 1 hour`,
        `Intramuscular glucagon alone`,
        `Increase the maintenance infusion rate without a bolus`,
        `10% dextrose 2 mL/kg intravenous bolus followed by a continuous glucose infusion`,
      ],
      correctAnswer: 4,
      explanation: `Symptomatic neonatal hypoglycaemia is treated with 2 mL/kg of 10% dextrose intravenously, followed by a continuous glucose infusion with repeated monitoring, because the neonate's small glycogen stores are rapidly exhausted. Concentrated 50% dextrose is hyperosmolar and harmful to neonatal veins and the brain. Oral gel is inappropriate in an unresponsive baby with possible enterocolitis. Glucagon depends on glycogen stores that are depleted in a septic neonate, and simply raising the infusion rate is too slow for a symptomatic baby.`,
    },
    {
      id: 'q23',
      question: `A 3-year-old boy has a left scrotal swelling present since infancy. It is soft, transilluminates, the examiner can get above it, and it is smaller in the morning and larger in the evening. What is the most appropriate operation?`,
      options: [
        `Jaboulay eversion of the sac through a scrotal incision`,
        `Lord plication through a scrotal incision`,
        `Ligation of the patent processus vaginalis through an inguinal incision`,
        `Aspiration and sclerotherapy`,
        `Orchidopexy with excision of the tunica`,
      ],
      correctAnswer: 2,
      explanation: `A paediatric hydrocele that varies in size is communicating, caused by a narrow patent processus vaginalis. When it persists beyond about 1–2 years it is treated through an inguinal incision by ligation of the processus, as in herniotomy. Jaboulay and Lord procedures are scrotal operations for adult non-communicating hydroceles and leave the communication open, so the hydrocele recurs. Aspiration and sclerotherapy are not used in children and risk infection and peritoneal irritation, and orchidopexy is irrelevant because the testis is normally sited.`,
    },
    {
      id: 'q24',
      question: `A newborn in a rural health centre is noted to be very mucusy and coughs during the first breastfeed. The nearest paediatric surgical unit is 5 hours away. What is the most important action before transfer?`,
      options: [
        `Pass a gastric tube to check that it reaches the stomach, stop feeds, suction the mouth regularly and keep the baby warm and head-up`,
        `Continue breastfeeding to prevent hypoglycaemia during the journey`,
        `Arrange a barium swallow before referral`,
        `Give oral antibiotics and review the next day`,
        `Transfer without a tube to avoid causing trauma`,
      ],
      correctAnswer: 0,
      explanation: `A mucusy baby who chokes on feeds has oesophageal atresia until proven otherwise. Passing a tube identifies the atresia, and stopping feeds, regular suction of the upper pouch, warmth and head-up positioning prevent aspiration pneumonia and hypothermia, the main causes of death in late-referred babies. Continued feeding guarantees aspiration. A barium swallow risks barium aspiration and delays transfer. Oral antibiotics and overnight review waste critical time, and omitting the tube leaves the diagnosis and pouch drainage unaddressed.`,
    },
    {
      id: 'q25',
      question: `A 6-day-old baby is referred with bilious vomiting since day 2, marked distension and failure to pass meconium. The radiograph shows many dilated loops with fluid levels. At laparotomy there is a proximal ileal blind end separated from the distal ileum by a V-shaped mesenteric gap. Which Grosfeld type is this?`,
      options: [
        `Type I`,
        `Type IIIa`,
        `Type II`,
        `Type IIIb`,
        `Type IV`,
      ],
      correctAnswer: 1,
      explanation: `Grosfeld type IIIa jejunoileal atresia has two blind ends completely separated with a V-shaped mesenteric defect. Type I is a mucosal web with intact wall and mesentery, and type II has blind ends joined by a fibrous cord with intact mesentery. Type IIIb is the apple-peel deformity with absent superior mesenteric artery beyond the middle colic branch and the distal bowel spiralled around a single vessel. Type IV refers to multiple atresias, which is why the whole bowel must always be checked.`,
    },
  ],
};

export default article;
