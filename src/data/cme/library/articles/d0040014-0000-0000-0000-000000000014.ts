import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Paediatric Surgical Emergencies: Neonates, Infants and Children`,

  overview: `Paediatric surgical emergencies are conditions in a neonate, infant or child that will cause death, loss of an organ or lasting disability unless they are recognised and treated within hours. They differ from adult emergencies in three ways that every surgeon must understand. First, the diseases are different: congenital anomalies such as oesophageal atresia, malrotation with midgut volvulus, intestinal atresia, Hirschsprung disease, anorectal malformations, abdominal wall defects and congenital diaphragmatic hernia dominate the neonatal period, while infantile hypertrophic pyloric stenosis, intussusception, incarcerated inguinal hernia, testicular torsion, typhoid intestinal perforation and appendicitis dominate later childhood. Second, the physiology is different: small children lose heat, water and glucose quickly, compensate for blood loss until they suddenly decompensate, and tolerate errors in fluid prescription poorly. Third, the presentation is often non-specific: the child cannot describe pain, and bilious vomiting, refusal of feeds, irritability, a distended abdomen or a failure to pass meconium may be the only clues.

The surgical principles are simple and are repeated throughout this lecture: keep the baby warm, keep the stomach empty, keep the blood glucose normal, correct fluid and electrolyte deficits before anaesthesia unless the bowel is dying, give antibiotics when contamination or ischaemia is likely, and operate at the right time. The right time ranges from immediately (midgut volvulus, testicular torsion, perforated viscus) to after one or two days of resuscitation (pyloric stenosis, most anorectal malformations) to after weeks or months (exomphalos major treated conservatively, definitive pull-through for Hirschsprung disease).

In Nigeria and across sub-Saharan Africa, the burden is large and the outcomes are worse than in high-income countries. Children make up almost half of the population, many births take place outside hospital, referral is often late, neonatal intensive care, parenteral nutrition and paediatric anaesthesia are scarce, and a few paediatric surgeons serve very large populations. The Global PaedSurg prospective cohort study (Lancet, 2021) showed that a baby born with gastroschisis has a risk of death of about 90% in low-income countries compared with about 1% in high-income countries, and similar, if smaller, gaps exist for oesophageal atresia, anorectal malformation and Hirschsprung disease. Many of these deaths are preventable with basic measures: warmth, nasogastric decompression, intravenous fluids with glucose, early antibiotics, simple bowel coverage and safe transfer. Acquired emergencies that are rare in Europe, such as typhoid ileal perforation and late-presenting intussusception with gangrenous bowel, remain common in our practice.

This lecture is pitched for final-year students and senior residents preparing for the WACS and NPMCN Part II examinations. It covers paediatric physiology and resuscitation, the systematic approach to the vomiting or obstructed neonate, the major neonatal anomalies, the common emergencies of infancy and childhood, and the adaptations required for safe practice where resources are limited. Acute appendicitis and abdominal trauma are covered in detail in their own library articles and are discussed here only where the paediatric aspects differ.`,

  learningObjectives: [
    `Explain how neonatal and infant physiology (thermoregulation, fluid balance, glucose homeostasis and circulatory compensation) alters the assessment and resuscitation of a child with a surgical emergency, and prescribe safe resuscitation and maintenance fluids.`,
    `Use a systematic approach to the vomiting neonate and infant, distinguishing bilious from non-bilious vomiting, and interpret plain radiographs and contrast studies in neonatal intestinal obstruction.`,
    `Describe the classification, immediate management and operative principles of oesophageal atresia, congenital diaphragmatic hernia, malrotation with midgut volvulus, intestinal atresia, Hirschsprung disease, anorectal malformations and abdominal wall defects.`,
    `Stage necrotising enterocolitis with the modified Bell criteria and state the indications for surgery and the role of peritoneal drainage.`,
    `Diagnose and prepare a child with infantile hypertrophic pyloric stenosis for pyloromyotomy, including correction of hypochloraemic hypokalaemic metabolic alkalosis.`,
    `Manage intussusception from diagnosis to image-guided enema reduction or operation, and recognise contraindications to non-operative reduction.`,
    `Recognise and treat the acute scrotum, incarcerated inguinal hernia, typhoid intestinal perforation and dangerous ingested foreign bodies in children.`,
    `Adapt the management of paediatric surgical emergencies to resource-limited settings, including transfer, conservative strategies and family counselling.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `A paediatric surgical emergency is any condition in a person under 16–18 years (definitions vary by institution) that requires surgical assessment and usually intervention within hours to prevent death or serious morbidity. It is useful to divide these conditions by age, because age is the single most powerful clue to the diagnosis.`,
      subsections: [
        {
          title: `Age groups and their typical emergencies`,
          content: `| Age group | Definition | Typical surgical emergencies |
|---|---|---|
| Neonate | Birth to 28 days | Oesophageal atresia, congenital diaphragmatic hernia, malrotation with volvulus, duodenal and jejunoileal atresia, Hirschsprung disease, anorectal malformation, gastroschisis, exomphalos, necrotising enterocolitis, meconium ileus |
| Infant | 1–12 months | Pyloric stenosis (peak 3–6 weeks), intussusception, incarcerated inguinal hernia, late-presenting malrotation |
| Toddler and preschool | 1–5 years | Intussusception (to about 2 years), ingested and inhaled foreign bodies, burns, appendicitis (often perforated) |
| School age and adolescent | 5–16 years | Appendicitis, typhoid ileal perforation, testicular torsion, ovarian torsion, trauma, lymphoma presenting as intussusception |

Congenital anomalies requiring surgery may present outside the neonatal period. Malrotation can present at any age, Hirschsprung disease is frequently diagnosed in older children in African practice, and a missed anorectal malformation with a small fistula may present with chronic constipation.`,
        },
        {
          title: `Global and Nigerian burden`,
          content: `Congenital anomalies affect roughly 3–6% of births worldwide (estimates vary with how anomalies are counted) and are now among the leading causes of death in children under five, as deaths from infection fall. The Lancet Commission on Global Surgery (2015) estimated that most of the world's population cannot obtain safe, timely and affordable surgical care, and children are among those worst served.

The Global PaedSurg study (2021), a prospective cohort of seven common gastrointestinal congenital anomalies in 264 hospitals across 74 countries, including African centres, found that mortality was far higher in low-income and middle-income countries than in high-income countries for every anomaly studied. Factors associated with death included sepsis at presentation, a higher ASA grade at operation, surgery without a safety checklist or without an anaesthetist present, and lack of access to ventilation and parenteral nutrition. Late arrival and long transfer distances are recurrent themes in African reports.

Nigerian and other West African series consistently report the same patterns:
- **Late presentation.** Neonates arrive days after birth, often hypothermic, septic and dehydrated; intussusception commonly presents after 24–48 hours of symptoms, so bowel resection rates are high.
- **Different disease mix.** Typhoid ileal perforation, late Hirschsprung disease and conservatively managed exomphalos are common; meconium ileus is rare because cystic fibrosis is uncommon in West African populations.
- **Workforce and facility gaps.** Few neonatal intensive care beds, limited paediatric anaesthesia and almost no routine access to parenteral nutrition.

These realities shape the management choices discussed in each section.`,
        },
        {
          title: `Principles common to every emergency`,
          content: `1. Recognise red flags early: bilious vomiting, abdominal distension with tenderness, peritonism, bloody or currant jelly stools, shock, hypothermia and a sudden change in behaviour.
2. Resuscitate before transport and before anaesthesia, but do not delay surgery when the bowel or testis is ischaemic.
3. Decompress the stomach with a nasogastric or orogastric tube in any child with vomiting or distension.
4. Monitor temperature, glucose and urine output from the start.
5. Involve the paediatric surgeon, the anaesthetist and the neonatologist or paediatrician together, and counsel the family honestly about the likely course.`,
        },
      ],
    },
    {
      title: `Applied Physiology: Why Children Are Different`,
      content: `Most avoidable deaths in paediatric surgery are not caused by technical failure at operation but by hypothermia, hypoglycaemia, fluid errors, aspiration and unrecognised sepsis. Understanding the physiology behind these complications is the foundation of safe practice.`,
      subsections: [
        {
          title: `Thermoregulation`,
          content: `Neonates have a large surface area relative to their weight, thin skin, little subcutaneous fat and limited ability to shiver. They generate heat by non-shivering thermogenesis in brown fat, which consumes oxygen and glucose. A cold baby therefore becomes hypoxic, hypoglycaemic, acidotic and coagulopathic, and its sepsis risk rises. Exposed bowel in gastroschisis or an open neural tube increases evaporative heat and fluid loss dramatically.

Practical measures:
- Nurse in an incubator or under a radiant warmer at the neutral thermal environment; use skin-to-skin (kangaroo) care in a stable baby when no incubator exists.
- Cover the head, wrap the limbs, warm intravenous fluids, and warm the theatre before the baby arrives.
- Measure axillary temperature on arrival and regularly afterwards; aim for 36.5–37.5 °C.`,
        },
        {
          title: `Body water, fluids and electrolytes`,
          content: `Total body water is about 75–80% of body weight in a term neonate and higher in preterm babies, falling towards adult values by the end of the first year. Neonatal kidneys concentrate urine poorly and handle a sodium load poorly. Insensible losses are high, especially under radiant warmers and phototherapy.

| Parameter | Neonate | Infant | Child |
|---|---|---|---|
| Circulating blood volume | 85–90 mL/kg | about 80 mL/kg | 70–80 mL/kg |
| Normal heart rate (beats/min) | 110–160 | 100–150 | 70–120 (falls with age) |
| Normal respiratory rate (breaths/min) | 30–60 | 25–40 | 15–30 |
| Target urine output | 1–2 mL/kg/h | 1–2 mL/kg/h | at least 1 mL/kg/h |

Maintenance fluid in children beyond the neonatal period is classically calculated by the Holliday–Segar formula: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg, and 20 mL/kg/day for each kilogram above 20 kg (the hourly "4–2–1" rule gives the same result). Term neonates start at about 60 mL/kg/day on the first day, rising by about 20–30 mL/kg/day to 150 mL/kg/day by the end of the first week; neonatal units vary and preterm babies need individual prescriptions.

Current guidance (NICE NG29) recommends that routine maintenance fluid be an isotonic crystalloid containing sodium 131–154 mmol/L (for example 0.9% sodium chloride or a balanced solution), with glucose added as needed, because hypotonic fluids in sick surgical children cause hyponatraemia from non-osmotic antidiuretic hormone release. NG29 also covers term neonates, for whom it advises an isotonic crystalloid that contains glucose; in practice many neonatal units use 10% glucose with added sodium after the first day, and local neonatal protocols differ. Gastrointestinal losses from nasogastric tubes, stomas and fistulae must be measured and replaced millilitre for millilitre, usually with 0.9% sodium chloride with added potassium.`,
        },
        {
          title: `Glucose, airway and circulation`,
          content: `- **Glucose.** Neonates have small glycogen stores and high metabolic demands. A baby who is nil by mouth without intravenous glucose becomes hypoglycaemic within hours. Check capillary glucose on arrival and every 4–6 hours; treat a level below 2.6 mmol/L (thresholds vary between units) with an intravenous bolus of 2 mL/kg of 10% dextrose followed by an infusion.
- **Airway and breathing.** Infants breathe largely through the nose and depend on the diaphragm, so a distended abdomen splints breathing. The airway is small, and a millimetre of oedema causes a large rise in resistance.
- **Circulation.** Children maintain blood pressure until they have lost about 25–30% of circulating volume, then collapse abruptly. Tachycardia, prolonged capillary refill (more than 2 seconds centrally), cool peripheries, reduced urine output and altered consciousness are the early signs; hypotension is a late and pre-terminal sign.
- **Drug dosing.** All drug doses and fluid volumes are weight based. Weigh the child, or estimate weight with a validated tape, and write the weight on every chart.`,
        },
      ],
    },
    {
      title: `Assessment, Resuscitation and Safe Transfer`,
      content: `Every child with a suspected surgical emergency is assessed with a structured primary survey (airway, breathing, circulation, disability, exposure, plus "don't ever forget glucose") followed by a focused history and examination.`,
      subsections: [
        {
          title: `History and examination clues`,
          content: `- **Antenatal history.** Polyhydramnios suggests a high intestinal obstruction or oesophageal atresia; antenatal ultrasound may already have shown a double bubble, an abdominal wall defect or a diaphragmatic hernia.
- **Birth history.** Gestation, birth weight, place of delivery and time of first feed.
- **Vomiting.** Its colour (bile-stained green, not yellow), timing relative to feeds and force.
- **Stooling.** When meconium was first passed (more than 90% of term babies pass meconium within 24 hours, and failure to pass it within 48 hours is abnormal), whether stools contain blood, and the pattern of constipation.
- **Examination.** Look for dysmorphic features (trisomy 21 is associated with duodenal atresia and Hirschsprung disease), the anus and perineum, the inguinal regions and scrotum, the abdomen for distension, visible peristalsis, masses and erythema of the abdominal wall (a sign of underlying gangrene or perforation in a neonate).`,
        },
        {
          title: `Fluid resuscitation`,
          content: `For a child with hypovolaemia from gastrointestinal loss, haemorrhage or third-space sequestration, give a bolus of 10–20 mL/kg of warmed isotonic crystalloid (0.9% sodium chloride or Ringer's lactate) and reassess after each bolus. Neonates and children with cardiac disease receive 10 mL/kg boluses. After 40–60 mL/kg, consider blood (10–15 mL/kg of packed red cells), inotropes and senior or intensive care input.

The FEAST trial (Maitland and colleagues, 2011) found that fluid boluses in African children with severe febrile illness and impaired perfusion but without hypotension increased mortality. This trial did not study children with surgical fluid loss, but it is a warning that fluid must be given in measured aliquots with reassessment, not as a reflex. A child with typhoid perforation or gangrenous intussusception who is dehydrated from vomiting still needs volume, given carefully.`,
        },
        {
          title: `Gastric decompression, antibiotics and analgesia`,
          content: `- **Nasogastric tube.** Size 8 Fr in neonates, 10–12 Fr in older children, on free drainage with regular aspiration. In oesophageal atresia, a double-lumen Replogle tube on continuous low suction in the upper pouch prevents aspiration of saliva.
- **Antibiotics.** Give broad-spectrum intravenous antibiotics for suspected perforation, ischaemic bowel, necrotising enterocolitis, Hirschsprung-associated enterocolitis and open abdominal wall defects. A common neonatal regimen is ampicillin (or benzylpenicillin), gentamicin and metronidazole; older children with peritonitis commonly receive a third-generation cephalosporin with metronidazole. Follow local antibiograms and a neonatal formulary for doses.
- **Vitamin K.** Every neonate requiring surgery should have received vitamin K (1 mg intramuscularly for a term baby).
- **Analgesia.** Children feel pain and deserve analgesia; paracetamol and carefully titrated opioids with monitoring are appropriate, and analgesia does not mask surgical signs.`,
        },
        {
          title: `Safe transfer of the surgical neonate`,
          content: `Many babies seen at UNTH are referred from primary and secondary centres. Deaths during transfer are often caused by hypothermia, hypoglycaemia and aspiration. A referring doctor should ensure the following before the baby leaves:
1. Warmth: incubator, or skin-to-skin contact with the mother wrapped together, head covered.
2. Airway: nasogastric or Replogle tube in place and aspirated regularly; baby positioned on its side or head up in oesophageal atresia.
3. Intravenous access with 10% dextrose running; if access is difficult, call for help or use an intraosseous or umbilical route; feeding through a gastric tube is never a substitute for intravenous glucose in an obstructed baby.
4. Exposed bowel covered in clean plastic wrap, not wet gauze.
5. A referral note with the birth history, maternal blood sample for cross-matching where possible, and a phone call to the receiving team.`,
        },
      ],
    },
    {
      title: `The Vomiting Neonate and Neonatal Intestinal Obstruction`,
      content: `Vomiting is common in newborns and is usually benign. The question that matters is whether it is bile-stained. **Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise**, because volvulus can infarct the whole midgut within hours. Other causes of bilious vomiting include duodenal atresia distal to the ampulla, jejunoileal atresia, meconium ileus, Hirschsprung disease, anorectal malformation and sepsis with ileus.`,
      subsections: [
        {
          title: `Four cardinal features of obstruction`,
          content: `1. Polyhydramnios on antenatal scan (high obstruction).
2. Bile-stained vomiting.
3. Abdominal distension, greater with lower obstruction.
4. Failure to pass meconium in the first 24–48 hours.

A high obstruction (duodenum, proximal jejunum) causes early vomiting with little distension. A low obstruction (ileum, colon) causes marked distension and later vomiting.`,
        },
        {
          title: `Interpreting the plain abdominal radiograph`,
          content: `Air reaches the stomach within minutes of birth, the small bowel by about 3 hours and the rectum by about 24 hours. A supine radiograph, sometimes with a lateral decubitus or cross-table lateral view, is the first investigation.

| Radiograph pattern | Likely diagnosis | Next step |
|---|---|---|
| Double bubble, no distal gas | Duodenal atresia | Resuscitate, echocardiography, duodenoduodenostomy |
| Double bubble with some distal gas | Duodenal stenosis, web, or malrotation with volvulus | Urgent upper gastrointestinal contrast study |
| Few dilated loops ("triple bubble") | Jejunal atresia | Laparotomy after resuscitation |
| Many dilated loops | Ileal atresia, meconium ileus, Hirschsprung disease, colonic atresia | Contrast enema |
| Soap-bubble appearance in right iliac fossa | Meconium ileus | Water-soluble contrast enema |
| Pneumatosis intestinalis, portal venous gas | Necrotising enterocolitis | Medical management, serial films |
| Free gas (football sign, Rigler sign) | Perforation | Laparotomy or peritoneal drain |
| Gasless abdomen in a sick baby with bilious vomiting | Midgut volvulus | Emergency contrast study or laparotomy |

A normal plain film does not exclude malrotation with volvulus.`,
        },
        {
          title: `Malrotation and midgut volvulus`,
          content: `During weeks 4–12 of gestation the midgut herniates into the umbilical cord, rotates 270 degrees anticlockwise around the superior mesenteric artery and returns to the abdomen, fixing the duodenojejunal flexure to the left of the spine and the caecum in the right iliac fossa. This gives the small bowel mesentery a broad base from the left upper quadrant to the right lower quadrant. In malrotation the duodenojejunal flexure lies to the right, the caecum lies high, the mesenteric base is narrow and fibrous **Ladd bands** run from the caecum across the duodenum to the right paracolic gutter. The narrow mesentery allows the midgut to twist clockwise around the superior mesenteric vessels (midgut volvulus), while the bands can obstruct the duodenum.

About half to three-quarters of symptomatic cases present in the first month of life, but malrotation can present at any age with intermittent bilious vomiting, chronic abdominal pain or failure to thrive.

**Diagnosis.** In a stable baby, the upper gastrointestinal contrast study is the investigation of choice: the duodenojejunal flexure fails to cross to the left of the left vertebral pedicle at the level of the duodenal bulb, and a volvulus shows a "corkscrew" or abrupt beak. Ultrasound may show reversal of the normal relationship (superior mesenteric vein to the left of the artery) and the "whirlpool" sign of twisted vessels. A baby with bilious vomiting and shock, peritonism or bloody stools needs resuscitation and immediate laparotomy without imaging.

**Ladd procedure.**
1. Eviscerate the bowel and untwist the volvulus anticlockwise ("turn back the hands of the clock"), usually through one or more full turns.
2. Divide Ladd bands to free the duodenum, and straighten the duodenum along the right side.
3. Widen the mesenteric base by dividing peritoneal adhesions between the duodenum and the colon.
4. Perform an appendicectomy, because the caecum will lie in the left abdomen.
5. Return the small bowel to the right and the colon to the left of the abdomen.

If the bowel is of doubtful viability after detorsion, close the abdomen without resection and perform a planned second-look laparotomy at 24–48 hours rather than resect large lengths of bowel that may recover. Extensive necrosis leads to short bowel syndrome, which carries a very high mortality where parenteral nutrition is unavailable.`,
        },
        {
          title: `Duodenal atresia and stenosis`,
          content: `Duodenal atresia results from failure of recanalisation of the duodenum and occurs in about 1 in 5,000–10,000 live births. About a quarter to a third of affected babies have trisomy 21, and cardiac anomalies, annular pancreas and malrotation are associated. Most obstructions are just distal to the ampulla, so vomiting is bilious, but a preampullary obstruction causes non-bilious vomiting.

The plain radiograph shows the double bubble. Management is not a midnight emergency if there is no distal gas, because volvulus is then unlikely; the baby is resuscitated, an echocardiogram is obtained, and a **duodenoduodenostomy** (Kimura "diamond-shaped" anastomosis) is performed. Annular pancreas is bypassed, never divided. A duodenal web is excised with care to avoid the ampulla. Long-term survival is now determined mainly by cardiac disease and prematurity.`,
        },
        {
          title: `Jejunoileal atresia and meconium ileus`,
          content: `Jejunoileal atresia follows an intrauterine vascular accident (shown experimentally by Louw and Barnard), so associated anomalies outside the bowel are less frequent than in duodenal atresia. The Grosfeld classification is used:

| Type | Description |
|---|---|
| I | Mucosal web or membrane, bowel wall and mesentery intact |
| II | Blind ends joined by a fibrous cord, mesentery intact |
| IIIa | Blind ends separated by a V-shaped mesenteric gap |
| IIIb | "Apple-peel" or "Christmas tree": proximal jejunal atresia, absent distal superior mesenteric artery, distal ileum spiralling around a single retrograde vessel |
| IV | Multiple atresias, "string of sausages" |

At laparotomy the grossly dilated proximal bulbous end is resected or tapered, the distal bowel is flushed with saline to exclude further atresias, and an end-to-oblique anastomosis is made. Bowel length is measured and recorded. Type IIIb and type IV carry the highest risk of short bowel.

Meconium ileus is obstruction of the terminal ileum by thick, inspissated meconium, and in Caucasian populations it is the earliest manifestation of cystic fibrosis in about 15% of affected babies. It is rare in West Africa. Uncomplicated cases may be relieved by a water-soluble contrast enema; complicated cases (volvulus, perforation, meconium peritonitis, pseudocyst) need laparotomy.`,
        },
      ],
    },
    {
      title: `Oesophageal Atresia and Tracheo-oesophageal Fistula`,
      content: `Oesophageal atresia (OA), with or without a tracheo-oesophageal fistula (TOF), occurs in about 1 in 3,000–4,500 live births. It results from abnormal division of the foregut into the trachea and oesophagus in the fourth week of gestation. About half of affected babies have other anomalies, most commonly cardiac, and the **VACTERL association** (vertebral, anorectal, cardiac, tracheo-oesophageal, renal and limb anomalies) must be sought in every case.`,
      subsections: [
        {
          title: `Gross classification`,
          content: `| Gross type | Anatomy | Approximate frequency |
|---|---|---|
| A | Pure oesophageal atresia, no fistula (gasless abdomen, usually long gap) | 7–8% |
| B | Atresia with proximal fistula | about 1% |
| C | Atresia with distal fistula | 85% |
| D | Atresia with proximal and distal fistulae | 1–2% |
| E | H-type fistula without atresia | 4% |

Type E (the H-type fistula) presents later with coughing or choking on feeds and recurrent chest infections; it is demonstrated by a prone tube oesophagogram or by bronchoscopy and is usually repaired through a cervical approach.`,
        },
        {
          title: `Clinical features and diagnosis`,
          content: `Antenatally, there may be polyhydramnios and a small or absent stomach bubble. After birth the baby is "mucousy", with frothy saliva at the mouth, and chokes, coughs and becomes cyanosed with the first feed. **No feed should be given until a tube has been passed into the stomach in a baby with excess salivation.**

The diagnosis is confirmed by passing a stiff 10 Fr orogastric tube: it stops at about 10 cm from the gums. A chest and abdominal radiograph with the tube in place shows it coiled in the upper pouch. Gas in the stomach and bowel indicates a distal fistula; a gasless abdomen suggests pure atresia or a proximal fistula only. Contrast into the pouch is unnecessary and risks aspiration. The radiograph also shows vertebral anomalies, the cardiac shadow and any aspiration pneumonia. Echocardiography identifies cardiac disease and the side of the aortic arch (a right-sided arch changes the operative approach), and renal ultrasound completes the VACTERL screen.`,
        },
        {
          title: `Preoperative care and risk stratification`,
          content: `- Replogle tube in the upper pouch on continuous low suction, flushed regularly.
- Nurse head up or on the side to reduce reflux of gastric acid through the distal fistula.
- Avoid bag-mask ventilation and high-pressure ventilation if possible, because gas passes through the fistula into the stomach, distends it and can perforate it. If ventilation is needed, operate early or occlude the fistula.
- Intravenous 10% dextrose, antibiotics if pneumonia is present.

The **Spitz classification** (1994) predicts survival from birth weight and major cardiac disease: group I is a birth weight of at least 1,500 g without major cardiac disease (survival approaching 100% in modern series), group II is a birth weight below 1,500 g or major cardiac disease, and group III has both (lowest survival). The older Waterston classification (1962) used birth weight, pneumonia and associated anomalies: group A over 2,500 g and well; group B 1,800–2,500 g and well, or heavier with moderate pneumonia or anomaly; group C under 1,800 g, or heavier with severe pneumonia or anomaly. In African series, aspiration pneumonia from delayed diagnosis and prematurity are the main drivers of mortality.`,
        },
        {
          title: `Operative principles and complications`,
          content: `Repair of the common type C anomaly is performed through a right posterolateral thoracotomy in the fourth intercostal space, using an extrapleural approach so that an anastomotic leak drains outside the pleural cavity. The azygos vein is divided or preserved, the distal fistula is ligated and divided flush with the trachea, the upper pouch is mobilised and a single-layer end-to-end anastomosis is made over a transanastomotic tube. Thoracoscopic repair is performed in specialised centres.

**Long-gap atresia** (usually types A and B) cannot be anastomosed primarily. A gastrostomy is made for feeding, and the upper pouch is kept on suction; the gap often shortens with growth, allowing a delayed primary anastomosis at about 2–3 months. If that fails, a cervical oesophagostomy with later oesophageal replacement (gastric transposition, colonic or jejunal interposition) is required.

| Complication | Notes |
|---|---|
| Anastomotic leak | Usually minor and managed with drainage; major disruption is rare |
| Anastomotic stricture | Common (about a third); treated by dilatation; worsened by reflux |
| Recurrent fistula | Presents with coughing on feeds and chest infections; needs endoscopic or open repair |
| Gastro-oesophageal reflux | Very common; antireflux surgery for failed medical therapy |
| Tracheomalacia | Barking cough, apnoeic spells; severe cases need aortopexy |
| Oesophageal dysmotility | Lifelong; dysphagia and food bolus impaction |`,
        },
      ],
    },
    {
      title: `Congenital Diaphragmatic Hernia`,
      content: `Congenital diaphragmatic hernia (CDH) occurs in about 1 in 2,500–4,000 births. Most are posterolateral **Bochdalek** hernias (about 85% left sided); anterior **Morgagni** hernias are less common and usually present later with mild symptoms. The problem is not the hole in the diaphragm but the **pulmonary hypoplasia** and **pulmonary hypertension** that develop because abdominal viscera occupy the chest during lung development. Both lungs are affected, the ipsilateral more severely.`,
      subsections: [
        {
          title: `Presentation and diagnosis`,
          content: `Many cases are detected on antenatal ultrasound, where the lung-to-head ratio (and its observed-to-expected value) and liver herniation predict severity. After birth the baby presents with respiratory distress, cyanosis, a scaphoid abdomen, a barrel-shaped chest, displaced heart sounds and bowel sounds in the chest. A chest radiograph with a nasogastric tube in place shows bowel loops in the hemithorax with mediastinal shift; the tube tip curling into the chest is confirmatory. Differential diagnoses include congenital pulmonary airway malformation and diaphragmatic eventration.

Babies who present after the first day with mild symptoms have less pulmonary hypoplasia and a much better prognosis; this selection bias explains why survival in some African series of late presenters appears good while the severely affected babies die before reaching a surgeon.`,
        },
        {
          title: `Resuscitation: gentle ventilation`,
          content: `The CDH EURO Consortium consensus (2015 update) underlies modern practice:
1. **Do not ventilate with a bag and mask.** Intubate immediately in the delivery room for any baby with respiratory distress, so that gas does not enter the herniated bowel.
2. Pass a large nasogastric tube on continuous suction to decompress the bowel in the chest.
3. Use gentle ventilation: limit peak pressures (about 25 cmH2O or less), accept permissive hypercapnia (PaCO2 of about 50–70 mmHg) and a preductal oxygen saturation of 80–95%.
4. Treat pulmonary hypertension and support the circulation; high-frequency oscillation, inhaled nitric oxide and extracorporeal membrane oxygenation are used in specialised centres.

**Surgery is not an emergency.** Repair (primary suture or patch, through the abdomen or chest, open or minimally invasive) is delayed until the baby is physiologically stable, often 2–5 days after birth. Operating on an unstable baby worsens pulmonary hypertension.`,
        },
        {
          title: `Prognosis and long-term issues`,
          content: `In high-income centres survival is about 70–80% for isolated CDH. Poor prognostic features include liver herniation, a low observed-to-expected lung-to-head ratio, right-sided defects, associated anomalies and the need for a large patch. Long-term problems include chronic lung disease, pulmonary hypertension, gastro-oesophageal reflux, failure to thrive, chest wall deformity and recurrence (more common after patch repair). Where neonatal ventilation is not available, survival depends almost entirely on how severe the hypoplasia is, and the family must be counselled accordingly.`,
        },
      ],
    },
    {
      title: `Hirschsprung Disease and Enterocolitis`,
      content: `Hirschsprung disease is the congenital absence of ganglion cells in the submucous (Meissner) and myenteric (Auerbach) plexuses of the distal bowel, caused by failure of craniocaudal migration of neural crest cells during weeks 5–12 of gestation. The aganglionic segment always starts at the internal anal sphincter and extends proximally for a variable distance. It cannot relax, causing functional obstruction. The incidence is about 1 in 5,000 live births, with a male predominance of about 4:1 in short-segment disease. Around 10% of patients have trisomy 21, and mutations in the RET proto-oncogene are the commonest genetic association.`,
      subsections: [
        {
          title: `Extent and presentation`,
          content: `| Extent of aganglionosis | Approximate frequency |
|---|---|
| Rectosigmoid (short segment) | 75–80% |
| Long segment (beyond the sigmoid) | about 10–15% |
| Total colonic aganglionosis | 5–10% |
| Near-total intestinal aganglionosis | rare |

In the neonate the classic picture is delayed passage of meconium beyond 48 hours, abdominal distension and bilious vomiting. Rectal examination may produce an explosive gush of gas and stool ("blast sign"). In older children, as is common in Nigerian practice where many babies are not diagnosed in the neonatal period, the disease presents with chronic constipation from birth, a grossly distended abdomen, failure to thrive, faecal masses and an empty rectum on examination. This is distinguished from functional constipation, which typically starts after infancy, with soiling and a rectum loaded with stool.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `- **Rectal biopsy (the diagnostic test).** A suction rectal biopsy taken at least 1–2 cm above the dentate line in neonates, or a full-thickness biopsy in older children, shows absent ganglion cells, hypertrophic nerve trunks, increased acetylcholinesterase-positive nerve fibres, and absent calretinin staining. A biopsy taken too low (in the physiological hypoganglionic zone) gives a false positive result.
- **Contrast enema.** Shows a narrow distal segment, a cone-shaped transition zone and dilated proximal colon, with a rectosigmoid index below 1 and retained contrast on a 24-hour film. It helps plan surgery but does not make the diagnosis; the transition zone may be absent in neonates and in total colonic disease.
- **Anorectal manometry.** Absence of the rectoanal inhibitory reflex; useful in older children where available.`,
        },
        {
          title: `Hirschsprung-associated enterocolitis`,
          content: `Hirschsprung-associated enterocolitis (HAEC) is the main cause of death in Hirschsprung disease and can occur before or after definitive surgery. It presents with fever, abdominal distension, explosive foul-smelling diarrhoea, lethargy and sometimes shock and perforation. Plain films show dilated bowel, cut-off of rectal gas and sometimes pneumatosis.

Management:
1. Resuscitation with intravenous fluids and correction of electrolytes.
2. Nil by mouth and nasogastric decompression.
3. Broad-spectrum intravenous antibiotics including metronidazole.
4. Rectal decompression with gentle rectal washouts using warm 0.9% saline (10–20 mL/kg per washout, repeated until the return is clear).
5. A defunctioning stoma if the child does not improve quickly or the bowel perforates.

Never use tap water or hypertonic phosphate enemas for washouts in small children.`,
        },
        {
          title: `Definitive surgery`,
          content: `The aim is to remove the aganglionic bowel and bring ganglionic bowel down to just above the dentate line while preserving the sphincters. Frozen-section biopsies (or seromuscular levelling biopsies) confirm ganglion cells at the level of the pull-through.

| Procedure | Principle |
|---|---|
| Swenson | Full-thickness rectal resection and coloanal anastomosis |
| Duhamel | Retrorectal pull-through with a side-to-side stapled anastomosis, retaining the anterior aganglionic rectum |
| Soave | Endorectal mucosectomy with pull-through inside a seromuscular cuff |
| Transanal endorectal pull-through (De la Torre) | Soave principle performed entirely through the anus, with or without laparoscopic assistance |

In neonates who are well and whose bowel can be decompressed by washouts, a primary single-stage transanal pull-through is standard in many centres. Where washouts cannot be supervised at home, where the colon is massively dilated, in enterocolitis and in older children with megacolon, a **levelling colostomy** placed in ganglionic bowel is safer, with definitive pull-through later. Long-term problems include persistent obstructive symptoms, soiling, enterocolitis and constipation, so follow-up into adolescence is required.`,
        },
      ],
    },
    {
      title: `Anorectal Malformations`,
      content: `Anorectal malformations (ARM) occur in about 1 in 5,000 live births and range from a minor anterior ectopic anus to a cloaca, in which the urinary, genital and intestinal tracts share a single perineal opening. Most babies have a fistula from the rectum to the perineum or to the urinary or genital tract. Associated anomalies are common (VACTERL), especially urological, spinal (tethered cord and sacral anomalies) and cardiac anomalies. The diagnosis is made by examining the perineum at birth; a missed ARM presenting days later with distension and sepsis is a preventable tragedy.`,
      subsections: [
        {
          title: `Krickenbeck classification`,
          content: `| Major clinical group (Krickenbeck 2005) | Typical sex |
|---|---|
| Perineal (cutaneous) fistula | Both |
| Rectourethral fistula (bulbar or prostatic) | Male |
| Rectovesical (bladder neck) fistula | Male |
| Vestibular fistula | Female |
| Cloaca | Female |
| No fistula | Both (common in trisomy 21) |
| Anal stenosis | Both |

The older Wingspread classification (high, intermediate, low) is still met in examinations; "low" lesions correspond roughly to perineal fistulae and anal stenosis, and these generally have the best continence outcome. The sacral ratio on a radiograph and a normal spine predict better continence.`,
        },
        {
          title: `The first 24 hours: decision making`,
          content: `Meconium takes about 16–24 hours to be pushed through a fistula by rising intraluminal pressure, so the decision is usually made after the first day. During this time the baby is kept nil by mouth with a nasogastric tube and intravenous fluids, and the VACTERL screen is started (echocardiography, renal ultrasound, spinal imaging and plain films).

1. **Perineal fistula** (meconium on the perineum, bucket-handle skin, midline raphe "black ribbon"): primary anoplasty in the neonatal period without a colostomy.
2. **Vestibular fistula in a girl**: primary posterior sagittal anorectoplasty (PSARP) in experienced hands, or a colostomy first; the fistula usually allows decompression, so this is not an emergency.
3. **No visible fistula in a boy, meconium in the urine, or a flat bottom**: a **divided colostomy** (descending or proximal sigmoid, with a separate mucous fistula) is the safe choice, followed by a distal high-pressure colostogram to delineate the fistula and PSARP at 1–3 months.
4. **Cloaca**: colostomy, drainage of any hydrocolpos and urinary diversion if needed, with complex reconstruction later in a specialised centre.

A cross-table lateral prone radiograph at about 24 hours, with a marker on the perineum, helps when the clinical picture is uncertain: a rectal gas shadow less than 1 cm from the skin suggests a low lesion suitable for a perineal approach.`,
        },
        {
          title: `Operative principles and outcomes`,
          content: `The posterior sagittal anorectoplasty described by Peña and de Vries (1982) divides the sphincter complex exactly in the midline, separates the rectum from the urinary or genital tract, closes the fistula and places the rectum within the sphincter mechanism. A transverse colostomy or loop colostomy allows faecal spill into the distal limb and urinary tract and is avoided; a divided descending or proximal sigmoid colostomy with well-separated stomas is preferred (Peña). After PSARP the parents are taught a programme of anal dilatation, followed by colostomy closure. Long-term outcomes range from normal continence in perineal fistulae to poor continence in bladder neck fistulae and long-channel cloacae; a bowel management programme (enemas or antegrade continence procedures) helps children with faecal incontinence remain clean.`,
        },
      ],
    },
    {
      title: `Abdominal Wall Defects: Gastroschisis and Exomphalos`,
      content: `The two common neonatal abdominal wall defects differ in anatomy, associations, management and prognosis, and comparing them is a favourite examination question.`,
      subsections: [
        {
          title: `Gastroschisis and exomphalos compared`,
          content: `| Feature | Gastroschisis | Exomphalos (omphalocele) |
|---|---|---|
| Defect | Full-thickness defect usually to the right of a normally inserted umbilical cord | Central defect at the umbilical ring; cord inserts into the sac |
| Sac | None; bowel exposed to amniotic fluid, thickened and matted | Present (amnion and peritoneum), unless ruptured |
| Contents | Small and large bowel, sometimes stomach and gonads; liver rarely | Bowel; liver in large (major) defects |
| Maternal age | Young mothers (often under 20) | Wide range; older mothers when chromosomal anomalies are present |
| Associated anomalies | Uncommon, except intestinal atresia in about 10% | Common (about half or more): cardiac, chromosomal (trisomies 13, 18, 21), Beckwith–Wiedemann syndrome, pentalogy of Cantrell |
| Main threat | Heat and fluid loss, bowel ischaemia, sepsis, intestinal dysmotility | Associated anomalies, sac rupture, pulmonary hypoplasia in giant defects |
| Urgency | Neonatal emergency | Urgent only if the sac is ruptured |`,
        },
        {
          title: `Gastroschisis: first-hour care and repair`,
          content: `1. Cover the exposed bowel immediately in clean transparent plastic wrap (cling film) or a bowel bag, without wet gauze, to reduce heat and evaporative loss and allow inspection.
2. Support the bowel centrally on the abdomen and lay the baby on its right side, so that the mesentery is not kinked over the edge of the defect.
3. Pass a nasogastric tube and aspirate regularly.
4. Start intravenous fluids generously (losses are large; boluses of 10–20 mL/kg are often needed) with glucose, and give broad-spectrum antibiotics.
5. Keep the baby warm and check the bowel colour frequently; a dusky bowel often means a tight defect that must be enlarged at once.

Reduction is performed by primary closure if the bowel goes back without raising intra-abdominal pressure excessively (watch ventilation pressures and bladder pressure), or by a **preformed spring-loaded silo** placed at the bedside with gradual reduction over 3–10 days, followed by closure. Sutureless closure, in which the umbilical cord is laid over the defect and the wound left to heal, avoids general anaesthesia in many babies. Feeding may take weeks to establish because of dysmotility, which is why parenteral nutrition matters so much and why survival in low-income settings is so poor.

In resource-limited practice, bedside silo reduction without general anaesthesia, sutureless closure, early enteral feeding as soon as bowel function returns, careful thermal care and early antibiotics are the most effective changes a unit can make.`,
        },
        {
          title: `Exomphalos: conservative and operative options`,
          content: `A minor exomphalos (defect less than about 4–5 cm, no liver) can be closed primarily after assessment for associated anomalies. Every baby needs echocardiography, renal ultrasound, glucose monitoring (hypoglycaemia in Beckwith–Wiedemann syndrome) and karyotype where available.

A giant exomphalos with an intact sac is not a surgical emergency. **Conservative "paint and wait" treatment** with a topical escharotic agent applied to the sac (silver sulfadiazine is commonly used; povidone iodine has caused hypothyroidism and iodine toxicity in neonates, and mercury-containing agents should never be used) allows the sac to epithelialise over weeks to months, leaving a ventral hernia that is repaired electively in childhood. This approach is widely used in African centres because it avoids early major surgery and ventilation. A ruptured sac converts exomphalos into an emergency managed like gastroschisis, with a worse prognosis because of associated anomalies.`,
        },
      ],
    },
    {
      title: `Necrotising Enterocolitis`,
      content: `Necrotising enterocolitis (NEC) is an inflammatory necrosis of the bowel wall, mainly in preterm and low-birth-weight babies, and is the commonest gastrointestinal surgical emergency of the neonatal unit. Its pathogenesis combines an immature intestinal barrier and immune response, abnormal bacterial colonisation, enteral formula feeding and episodes of hypoxia or reduced intestinal perfusion. Human breast milk is protective. The terminal ileum and the colon are most often affected. Term babies with NEC usually have a predisposing condition such as cyanotic heart disease, polycythaemia or perinatal asphyxia.`,
      subsections: [
        {
          title: `Clinical features and modified Bell staging`,
          content: `The baby, typically 1–3 weeks old and recently started on feeds, develops feed intolerance with large gastric aspirates, abdominal distension, bloody stools, temperature instability, apnoea and lethargy. Laboratory findings include thrombocytopenia, metabolic acidosis, neutropenia or neutrophilia, and a rising C-reactive protein.

| Modified Bell stage | Clinical and radiological features | Management |
|---|---|---|
| IA and IB (suspected) | Feed intolerance, mild distension; non-specific films; IB has bright red rectal blood | Nil by mouth, antibiotics for about 3 days while cultures are awaited |
| IIA (definite, mildly ill) | Above plus absent bowel sounds, pneumatosis intestinalis | Nil by mouth, antibiotics for 7–10 days |
| IIB (definite, moderately ill) | Above plus mild acidosis, thrombocytopenia, portal venous gas, sometimes ascites | Nil by mouth, antibiotics for 14 days, correction of acidosis |
| IIIA (advanced, bowel intact) | Above plus hypotension, severe acidosis, disseminated intravascular coagulation, peritonitis, ascites | Intensive support; surgery if no improvement |
| IIIB (advanced, perforated) | Above plus pneumoperitoneum | Surgery (laparotomy or peritoneal drain) |`,
        },
        {
          title: `Medical management`,
          content: `- Stop enteral feeds and decompress the stomach with an orogastric tube on free drainage.
- Give intravenous fluids, correct acidosis and coagulopathy, and transfuse platelets or blood as needed.
- Start broad-spectrum antibiotics after taking blood cultures; regimens vary between units (for example ampicillin, gentamicin and metronidazole, or a cephalosporin with metronidazole).
- Obtain serial abdominal radiographs every 6–12 hours in the acute phase, including a left lateral decubitus view to show free gas.
- Restart feeds gradually after the agreed period of bowel rest, preferably with breast milk.`,
        },
        {
          title: `Indications for surgery`,
          content: `The only absolute indication for surgery is **pneumoperitoneum**, signifying perforation. Relative indications include clinical deterioration despite maximal medical treatment, a fixed dilated loop on serial films, a palpable mass, abdominal wall erythema or oedema, and a positive paracentesis (brown fluid or bacteria on Gram stain). Portal venous gas indicates severe disease but is not alone an indication.

At laparotomy, frankly necrotic bowel is resected and stomas are usually created; questionable bowel is left and reassessed at a second look. In very small, unstable babies, a **primary peritoneal drain** inserted at the bedside under local anaesthesia through the right lower quadrant decompresses the abdomen. A North American trial (Moss and colleagues, NEJM 2006) and the international NET trial (Rees and colleagues, Annals of Surgery 2008) found no clear difference in survival between initial laparotomy and initial peritoneal drainage for perforated NEC in very-low-birth-weight babies, although most drained babies in the NET trial later needed laparotomy. The larger NICHD trial (Blakely and colleagues, Lancet 2021) in extremely-low-birth-weight babies suggested that when the preoperative diagnosis is NEC, initial laparotomy is probably associated with a lower rate of death or neurodevelopmental impairment, whereas for spontaneous intestinal perforation the two approaches gave similar results. Many surgeons therefore now prefer laparotomy for perforated NEC when the baby can safely be anaesthetised, and use a drain to stabilise babies too sick to move or where no safe anaesthesia is available. **Spontaneous intestinal perforation** is a distinct condition of extremely preterm babies, often in the first 10 days of life and associated with indometacin or steroid exposure: a single terminal ileal perforation with otherwise healthy bowel and no pneumatosis. It is important to distinguish because the bowel is not necrotic and drainage alone often suffices.

Late complications include intestinal strictures (often colonic, presenting weeks later with obstruction, so a contrast study is advised before stoma closure) and short bowel syndrome.`,
        },
      ],
    },
    {
      title: `Infantile Hypertrophic Pyloric Stenosis`,
      content: `Infantile hypertrophic pyloric stenosis (IHPS) is hypertrophy and hyperplasia of the circular muscle of the pylorus, narrowing and elongating the pyloric channel and causing gastric outlet obstruction. It is not present at birth. Incidence in Western populations is about 1–4 per 1,000 live births, with a male predominance of about 4:1, and first-born boys and infants with a family history (especially maternal) are at higher risk. Exposure to erythromycin or azithromycin in the first two weeks of life is an established risk factor. In Nigeria, pyloric stenosis is seen regularly but often presents late, with marked dehydration and malnutrition, because projectile vomiting is initially attributed to overfeeding or infection.`,
      subsections: [
        {
          title: `Clinical presentation`,
          content: `- Typical age at onset is 2–8 weeks, with a peak at 3–6 weeks; onset after 12 weeks is rare.
- Non-bilious, forceful projectile vomiting immediately after feeds, increasing in frequency; the baby remains hungry and feeds again eagerly ("hungry vomiter").
- Altered blood ("coffee grounds") may appear from associated gastritis.
- Weight loss, dehydration, constipation and, in some babies, jaundice (indirect hyperbilirubinaemia from reduced glucuronyl transferase activity).
- A **test feed** with the baby relaxed on the mother's lap and the examiner on the left may reveal visible gastric peristalsis moving left to right and a palpable "olive" in the right upper quadrant, best felt just after vomiting. An experienced examiner who palpates the olive needs no further imaging.`,
        },
        {
          title: `Metabolic derangement and its correction`,
          content: `Loss of gastric hydrochloric acid produces **hypochloraemic, hypokalaemic metabolic alkalosis**. The kidney first excretes bicarbonate with sodium and potassium. As volume depletion progresses, aldosterone drives sodium retention in exchange for potassium and hydrogen ions, so the urine becomes paradoxically acidic despite systemic alkalosis ("paradoxical aciduria"), worsening both the hypokalaemia and the alkalosis. Hypoglycaemia may occur in prolonged starvation.

**Pyloric stenosis is a medical emergency, not a surgical one.** Anaesthesia in an alkalotic infant risks postoperative apnoea, because alkalosis depresses ventilatory drive. Correct first:
1. Resuscitate the dehydrated infant with 10–20 mL/kg boluses of 0.9% sodium chloride.
2. Continue with 0.45% sodium chloride with 5% glucose plus 10–20 mmol/L of potassium chloride (added only once urine output is established), commonly at about 1.5 times maintenance; many units now use 0.9% sodium chloride with 5% glucose and potassium.
3. Replace nasogastric losses with 0.9% sodium chloride plus potassium.
4. Recheck electrolytes every 6–12 hours.

Proceed to surgery when the infant is clinically rehydrated and the electrolytes are corrected. Commonly used targets are a chloride of at least 100 mmol/L, bicarbonate below 28 mmol/L (some units accept up to 30), and normal potassium; exact thresholds vary between units.`,
        },
        {
          title: `Ultrasound diagnosis`,
          content: `Ultrasound is the investigation of choice when the olive is not palpable. Commonly used criteria are a pyloric muscle thickness of at least 3–4 mm, a pyloric channel length of at least 15–17 mm and a pyloric diameter above about 12 mm, with failure of gastric contents to pass through the channel. Muscle thickness is the most reliable single measurement; values of 2–3 mm are equivocal, especially in premature or very young infants, and the scan may be repeated after a few days. An upper gastrointestinal contrast study (string sign, shoulder sign, double-track sign) is used only when ultrasound is unavailable or inconclusive. The differential diagnosis includes gastro-oesophageal reflux, overfeeding, sepsis, urinary tract infection, raised intracranial pressure, congenital adrenal hyperplasia (salt-losing crisis causes hyperkalaemic acidosis, not alkalosis) and pylorospasm.`,
        },
        {
          title: `Ramstedt pyloromyotomy`,
          content: `Under general anaesthesia (the stomach is emptied with a nasogastric tube before induction to prevent aspiration), the pylorus is delivered through a right upper quadrant transverse incision, a supraumbilical (Tan–Bianchi) incision or laparoscopically. A longitudinal serosal incision is made on the avascular anterosuperior surface from the pyloric vein of Mayo at the duodenal end to the gastric antrum, and the hypertrophied muscle is split with a pyloric spreader until the mucosa bulges throughout the length of the incision. The two halves of muscle should move independently.

**Mucosal perforation** happens most often at the duodenal end, where the hypertrophied muscle ends abruptly against thin duodenal wall. It is detected by insufflating air through the nasogastric tube. If perforation occurs, close the mucosa with fine absorbable sutures and cover it with omentum, or close the whole myotomy and perform a fresh myotomy after rotating the pylorus about 45–90 degrees; feeds are delayed for about 24 hours and antibiotics given.

Postoperatively, feeds are restarted within hours (ad libitum feeding is as safe as graded regimens), and postoperative vomiting is common for a day or two and is not a reason for alarm. Persistent vomiting beyond a week suggests an incomplete myotomy. Results are excellent, with mortality close to zero where the infant is properly prepared.`,
        },
      ],
    },
    {
      title: `Intussusception`,
      content: `Intussusception is the invagination of a proximal segment of bowel (the intussusceptum) into the adjacent distal segment (the intussuscipiens). It is the commonest cause of intestinal obstruction between 6 months and 3 years of age, with a peak at 5–9 months, and is more common in boys. About 90% of cases in infants are **idiopathic ileocolic** intussusceptions, thought to be caused by hypertrophied Peyer patches after viral infections (adenovirus and others). A pathological lead point is found in about 5–10% overall, rising with age.`,
      subsections: [
        {
          title: `Pathophysiology and lead points`,
          content: `Peristalsis drags the intussusceptum and its mesentery into the distal bowel. Venous and lymphatic obstruction cause oedema and mucosal bleeding, producing "redcurrant jelly" stool; arterial compromise follows, with gangrene and perforation. Delay is therefore dangerous.

| Lead point | Typical patient |
|---|---|
| Hypertrophied Peyer patches (idiopathic) | Infant 3 months–2 years |
| Meckel diverticulum | Any age, often recurrent |
| Juvenile polyp, polyposis syndromes (Peutz–Jeghers) | Older child, recurrent or small bowel intussusception |
| Lymphoma (in our setting, Burkitt lymphoma) | Child over 3–5 years, weight loss, mass |
| Duplication cyst | Infant or child |
| Henoch–Schönlein purpura (intramural haematoma) | Child with purpura, often ileo-ileal |
| Postoperative | After abdominal or retroperitoneal surgery, usually small bowel |

Transient small-bowel intussusceptions seen incidentally on ultrasound in children with gastroenteritis are short (less than about 3 cm), lack a lead point and usually resolve spontaneously; they do not need reduction.`,
        },
        {
          title: `Clinical features`,
          content: `- Sudden episodes of severe colicky pain every 10–20 minutes, with the infant drawing up the legs, screaming and turning pale, then lying quietly or lethargic between attacks.
- Vomiting, initially of food and later bile-stained.
- Rectal passage of blood and mucus ("redcurrant jelly") is a relatively late sign.
- A sausage-shaped mass, often in the right upper quadrant or epigastrium, concave towards the umbilicus, with an "empty" right iliac fossa (sign of Dance).
- Rectal examination may show blood, or rarely the apex of the intussusceptum.

The classic triad of pain, a palpable mass and redcurrant jelly stool is present in fewer than half of children. Lethargy may be the dominant feature and is mistaken for meningitis or encephalopathy. Severe dehydration, fever, distension and peritonism indicate late disease, which is common in Nigerian practice where children often arrive after 48 hours.`,
        },
        {
          title: `Investigations`,
          content: `**Ultrasound** is the investigation of choice, with sensitivity and specificity approaching 100% in experienced hands. It shows a "target" or "doughnut" sign in transverse section and a "pseudokidney" sign in longitudinal section, typically 3–5 cm in diameter. Doppler showing absent flow, trapped free fluid within the intussusception and a pathological lead point suggest that reduction will be more difficult.

A plain radiograph may be normal or show a soft tissue mass, absent caecal gas, small bowel obstruction or free gas; its main role is to exclude perforation before enema reduction. Full blood count, electrolytes and group and cross-match are sent.`,
        },
        {
          title: `Non-operative reduction`,
          content: `Image-guided enema reduction is first-line treatment in a resuscitated child without peritonitis. Prerequisites are intravenous access, fluid resuscitation, a nasogastric tube in a vomiting child, a surgeon informed and theatre available.

**Contraindications** are peritonitis, radiological perforation (free gas) and persistent shock despite resuscitation. Long duration of symptoms, small-bowel obstruction on X-ray and age under 3 months or over 3 years are associated with lower success but are not absolute contraindications.

| Technique | Notes |
|---|---|
| Pneumatic (air) reduction under fluoroscopy | Most widely used; maximum pressure about 120 mmHg; perforation causes tension pneumoperitoneum, so a needle for decompression must be available |
| Hydrostatic reduction with saline under ultrasound | No radiation; widely used in Nigerian and other African centres because it needs only an ultrasound machine |
| Barium or water-soluble contrast under fluoroscopy | Older method ("rule of threes": reservoir about 3 feet above the table, up to 3 attempts of 3 minutes); barium peritonitis after perforation is serious |

Successful reduction is confirmed by free flow of air or fluid into the terminal ileum with disappearance of the mass. Success rates of about 80–90% are reported in high-income centres, lower with late presentation. If reduction is partial and the child remains stable, a **delayed repeat enema** after 30 minutes to a few hours increases success. The perforation risk is under 1% in most series. Recurrence after enema reduction is about 10% and is usually treated with a further enema, but repeated recurrence or a recurrence in an older child prompts a search for a lead point.`,
        },
        {
          title: `Operative management`,
          content: `Indications are failed or incomplete enema reduction, peritonitis or perforation, shock despite resuscitation, a pathological lead point, and lack of facilities or expertise for enema reduction.

Through a right transverse incision (or laparoscopically in stable children), the intussusception is reduced by **squeezing the apex back proximally from the distal bowel** ("milking"), never by pulling on the proximal bowel. Viability is assessed after warm packs. Gangrenous or irreducible bowel, a perforation or a lead point requires resection with primary anastomosis; an appendicectomy is often performed. In late-presenting children with gross contamination and shock, a stoma may be safer. Postoperative recurrence is uncommon (a few per cent).

Rotavirus vaccines carry a small increased risk of intussusception (of the order of 1–6 additional cases per 100,000 vaccinated infants, mainly in the week after the first dose), which is far outweighed by their benefit against diarrhoeal death; parents should be told to seek care for colicky pain or bloody stool after vaccination.`,
        },
      ],
    },
    {
      title: `Emergencies of the Older Infant and Child`,
      content: `Beyond the neonatal period, the commonest paediatric surgical emergencies in our setting are incarcerated inguinal hernia, testicular torsion, typhoid intestinal perforation, appendicitis and dangerous foreign bodies.`,
      subsections: [
        {
          title: `Incarcerated inguinal hernia`,
          content: `Paediatric inguinal hernias are indirect, caused by a patent processus vaginalis, and are commoner in boys, preterm infants and on the right side. The risk of incarceration is highest in the first year of life, especially in preterm infants, which is why infant hernias are repaired soon after diagnosis rather than placed on a long waiting list. In girls, the ovary may be the content and can tort.

An incarcerated hernia presents as a tender, irreducible groin swelling with irritability, vomiting and, later, distension. Differential diagnoses include encysted hydrocele of the cord, testicular torsion with an undescended testis, and inguinal lymphadenitis.

Management:
1. In the absence of peritonitis, bloody stools, skin discoloration or prolonged incarceration, give analgesia and sedation, elevate the foot of the bed, and attempt gentle bimanual **taxis**, guiding the contents through the internal ring.
2. Most incarcerated hernias in children reduce in this way. After successful reduction, admit and perform herniotomy after 24–48 hours, when the oedema of the sac has settled.
3. If reduction fails, or there are signs of strangulation, operate urgently. The testis is inspected, because incarceration can compress the testicular vessels and cause testicular infarction.

Herniotomy (high ligation of the sac at the internal ring without repair of the posterior wall) is the standard operation in children.`,
        },
        {
          title: `The acute scrotum and testicular torsion`,
          content: `Testicular torsion has a bimodal distribution: **extravaginal torsion** in the neonate (the whole cord and tunica twist, often before birth, and salvage is rare) and **intravaginal torsion** in adolescents, associated with a high investment of the tunica vaginalis ("bell clapper" deformity), which is usually bilateral.

| Feature | Testicular torsion | Torsion of a testicular appendage | Epididymo-orchitis |
|---|---|---|---|
| Typical age | Adolescent (also neonate) | Prepubertal boy, about 7–12 years | Sexually active adolescent, or infant with urinary anomaly |
| Onset | Sudden, severe, often with vomiting | Gradual, moderate pain | Gradual, with fever or urinary symptoms |
| Examination | High-riding, horizontal, diffusely tender testis; absent cremasteric reflex | Tender nodule at the upper pole, "blue dot" sign | Tender epididymis, relief on elevation is unreliable |
| Management | Immediate exploration | Analgesia and rest; explore if doubt | Antibiotics after urinalysis and culture |

**Time is testis.** Salvage exceeds 90% when detorsion occurs within about 6 hours of onset and falls sharply after 12 hours, to below 10% after 24 hours. Clinical suspicion is an indication for immediate scrotal exploration; Doppler ultrasound may be used only if it does not delay surgery. Clinical scoring systems such as the TWIST score help less experienced clinicians but do not replace exploration when torsion is likely.

At exploration through a midline or transverse scrotal incision, the testis is untwisted, wrapped in warm packs and observed. A viable testis is fixed with non-absorbable sutures (three-point fixation or a dartos pouch); a necrotic testis is removed. **The contralateral testis is always fixed**, because the anatomical predisposition is bilateral. Manual detorsion (rotating the testis outwards, "opening the book") may relieve ischaemia while theatre is prepared, but surgery is still required.`,
        },
        {
          title: `Typhoid intestinal perforation`,
          content: `Typhoid ileal perforation remains a major cause of emergency laparotomy in Nigerian children, most often in school-age children in the second to third week of illness, although it may occur early. Perforation follows necrosis of hyperplastic Peyer patches in the antimesenteric border of the terminal ileum, usually within 60 cm of the ileocaecal valve. Reported mortality in West African series has varied widely and remains substantial, driven by delayed presentation, sepsis, multiple perforations and postoperative wound infection and enterocutaneous fistula.

**Features.** A child with prolonged fever, abdominal pain, diarrhoea or constipation develops worsening pain, distension, generalised tenderness and signs of sepsis. An erect chest or lateral decubitus radiograph may show free gas, though its absence does not exclude perforation. Abdominal ultrasound shows free fluid with debris. Serological tests (Widal) are unreliable and must never delay laparotomy.

**Management.**
1. Aggressive resuscitation with crystalloid boluses, nasogastric decompression and urinary catheterisation; correct hypokalaemia and anaemia.
2. Intravenous antibiotics active against Salmonella Typhi and anaerobes (a third-generation cephalosporin such as ceftriaxone plus metronidazole is widely used; resistance patterns vary).
3. Laparotomy as soon as the child is resuscitated, ideally within hours.
4. At operation, inspect the entire small bowel and caecum. A single perforation with healthy surrounding bowel is excised (freshening the edges) and closed transversely in one or two layers. Multiple closely spaced perforations, or friable bowel, require segmental resection with anastomosis, or an ileostomy in an unstable child with gross contamination.
5. Copious peritoneal lavage with warm saline; consider delayed primary closure of the skin, because wound infection is very common.

Re-perforation, faecal fistula, intra-abdominal abscess and wound dehiscence are common complications; the family should be warned that a second operation may be needed.`,
        },
        {
          title: `Meckel diverticulum and ovarian torsion`,
          content: `**Meckel diverticulum** is the persistent antimesenteric remnant of the vitellointestinal duct, present in about 2% of people, usually within about 60 cm (2 feet) of the ileocaecal valve, and symptomatic far more often in boys and in young children. Complications in children are:
- **Painless rectal bleeding**, often massive and maroon or dark red, from ulceration of the adjacent ileum by acid secreted from ectopic gastric mucosa; typical in a child under 2–5 years. A technetium-99m pertechnetate scan identifies ectopic gastric mucosa, but a negative scan does not exclude the diagnosis, and laparoscopy is diagnostic and therapeutic.
- **Obstruction**, by intussusception with the diverticulum as lead point, or by volvulus or internal herniation around a band to the umbilicus.
- **Diverticulitis and perforation**, which mimic appendicitis; if a normal appendix is found at operation, the terminal ileum must be inspected.

Treatment is resuscitation, transfusion if needed, and excision: a wedge or segmental ileal resection is preferred for bleeding, because the ulcer lies in the adjacent ileum, not in the diverticulum.

**Ovarian torsion** occurs at any age, including in infants and in girls with normal ovaries, although an enlarged ovary (functional cyst or mature teratoma) is a common lead. It presents with sudden lower abdominal pain, vomiting and sometimes a mass, and is easily mistaken for appendicitis. Ultrasound shows an enlarged, oedematous ovary with peripheral follicles; preserved Doppler flow does not exclude torsion. Management is urgent laparoscopy or laparotomy with **detorsion and ovarian preservation**, even when the ovary looks dark, because most such ovaries recover function; oophorectomy is reserved for a frankly necrotic, disintegrating ovary. A cyst is treated by cystectomy at the same or a later operation.`,
        },
        {
          title: `Appendicitis in young children`,
          content: `Appendicitis is covered fully in its own library article. In children under 5 years the diagnosis is frequently delayed because the history is vague and the omentum is short, so perforation rates are high. Scoring systems (the Paediatric Appendicitis Score and the Alvarado score) and ultrasound support clinical judgement. Typhoid perforation, intussusception in older children, mesenteric adenitis, pneumonia, urinary tract infection and sickle cell crisis are important differential diagnoses in Nigerian children.`,
        },
        {
          title: `Ingested and inhaled foreign bodies`,
          content: `Most swallowed objects pass spontaneously, but three require urgent action:
- **Button batteries lodged in the oesophagus** cause liquefactive necrosis within 2 hours and can erode into the aorta or trachea. They must be removed endoscopically as an emergency. In a child over 1 year who has swallowed a battery within the previous 12 hours, honey (10 mL every 10 minutes, up to six doses) on the way to hospital reduces injury, as recommended by the US National Capital Poison Center; it is not given if perforation is suspected. A battery's "double halo" on the radiograph distinguishes it from a coin.
- **Multiple magnets** (or a magnet with a metal object) can attract across bowel walls, causing pressure necrosis, fistulae and perforation; they need early endoscopic or surgical retrieval.
- **Sharp objects and impacted oesophageal foreign bodies** (coins in the upper oesophagus with drooling) require endoscopic removal.

Inhaled foreign bodies (groundnuts, seeds) present with choking followed by cough, wheeze, unilateral reduced air entry or recurrent pneumonia; a normal chest radiograph does not exclude them, and rigid bronchoscopy under general anaesthesia is both diagnostic and therapeutic.`,
        },
      ],
    },
    {
      title: `Outcomes and Practice in Resource-Limited Settings`,
      content: `Outcomes in paediatric surgical emergencies depend more on the timing of presentation, the physiological state of the child and the quality of perioperative care than on the operation itself. The gap in outcomes between low-income and high-income countries is not mainly due to a lack of sophisticated technology: much of it can be closed by reliable delivery of simple measures, by sensible choice of operation, and by systems that move babies to the right place quickly.`,
      subsections: [
        {
          title: `General complications to anticipate`,
          content: `| Complication | Prevention and management |
|---|---|
| Hypothermia | Warm environment, warm fluids, covered head, short exposure in theatre |
| Hypoglycaemia | Glucose-containing infusion, regular capillary glucose checks |
| Hyponatraemia and fluid overload | Isotonic maintenance fluids, daily weights and electrolytes, measured losses replaced |
| Aspiration pneumonia | Nasogastric decompression, head-up positioning, rapid sequence induction |
| Surgical site infection and dehiscence | Antibiotics, delayed primary closure in contaminated cases, nutritional support |
| Adhesive small bowel obstruction | Early recognition of bilious vomiting after laparotomy; conservative trial, then adhesiolysis |
| Short bowel syndrome | Preserve length, second-look laparotomy, enteral feeding and specialised referral |
| Stoma complications | Correct siting, careful fluid replacement for high-output proximal stomas |`,
        },
        {
          title: `Prognosis by condition`,
          content: `In high-income settings, survival for isolated duodenal atresia, pyloric stenosis, intussusception, gastroschisis and anorectal malformations exceeds 95%, and survival for oesophageal atresia in Spitz group I approaches 100%. Survival in CDH is about 70–80% in specialised centres, and NEC requiring surgery carries mortality of roughly 20–40% in very-low-birth-weight babies. Long-term morbidity is often functional: dysphagia and reflux after oesophageal atresia, constipation and soiling after Hirschsprung disease and ARM repair, and intestinal failure after extensive resections.

In low-income settings, the Global PaedSurg study showed that mortality for most gastrointestinal congenital anomalies is many times higher than in high-income countries. Intussusception mortality in African series is also higher than in Europe, largely because of late presentation, gangrenous bowel and limited access to enema reduction.`,
        },
        {
          title: `High-impact, low-cost interventions`,
          content: `- **Early recognition at birth.** Every newborn should have the mouth, anus, abdominal wall and spine examined, and a tube passed when excessive salivation is noted.
- **Thermal care.** Kangaroo care during transfer, warm theatres and incubators.
- **Standardised neonatal surgical admission bundles.** Intravenous glucose, nasogastric decompression, antibiotics, temperature and glucose charts, weight on every chart.
- **Bedside procedures.** Preformed silo or sutureless gastroschisis closure without general anaesthesia, peritoneal drainage for perforated NEC in unstable babies, ultrasound-guided saline enema reduction of intussusception.
- **Conservative strategies where appropriate.** Escharotic treatment of giant exomphalos, levelling colostomy and staged pull-through for late Hirschsprung disease, divided colostomy for ARM when safe primary repair is not possible.
- **Nutrition.** Breast milk feeding, early enteral feeding as soon as bowel function returns, and peripheral parenteral nutrition where it can be made safely.
- **Safe anaesthesia.** Paediatric anaesthesia training, appropriate equipment sizes and monitoring including pulse oximetry, as promoted by the WHO Surgical Safety Checklist.`,
        },
        {
          title: `Counselling families and ethical issues`,
          content: `Parents in our setting often face long hospital stays, out-of-pocket costs for drugs, blood and investigations, and the stigma attached to congenital anomalies. Honest explanation of the diagnosis, the treatment plan, the likely number of operations (for example colostomy, pull-through and closure) and the prognosis builds trust and reduces abandonment of treatment. Stoma care teaching, connection with social welfare services and parent support groups, and clear written follow-up plans are part of good surgical care. In lethal or severely disabling combinations of anomalies, palliative care with dignity and family involvement is an appropriate and humane option, decided together with the family.`,
        },
        {
          title: `Systems and referral`,
          content: `Regional neonatal surgical services work best with a clear referral pathway: a telephone consultation before transfer, standard pre-transfer stabilisation, and feedback to referring units. Antenatal diagnosis allows delivery near a paediatric surgical centre, which is the single most effective way to improve outcomes for gastroschisis, CDH and complex anomalies. Audit of local outcomes, ideally contributing to multicentre registries, identifies where deaths are occurring and which interventions help.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise; an unstable baby goes straight to laparotomy, a stable one has an urgent upper gastrointestinal contrast study.`,
    `Keep the baby warm, the stomach empty and the glucose normal: hypothermia, hypoglycaemia and aspiration kill more surgical neonates than technical failures.`,
    `Fluid resuscitation is given in measured boluses of 10–20 mL/kg (10 mL/kg in neonates) with reassessment after each; maintenance fluid in children should be isotonic.`,
    `In oesophageal atresia, a tube that stops at about 10 cm confirms the diagnosis; gas in the abdomen means a distal fistula; a Replogle tube on continuous suction prevents aspiration.`,
    `Congenital diaphragmatic hernia is a physiological, not surgical, emergency: intubate (no bag-mask), decompress the stomach, ventilate gently and repair only after stabilisation.`,
    `Rectal biopsy showing absent ganglion cells is the diagnostic test for Hirschsprung disease; enterocolitis is its main cause of death and is treated with fluids, antibiotics and rectal washouts.`,
    `In anorectal malformations, wait about 24 hours before deciding: a perineal fistula needs anoplasty, a boy without a visible fistula needs a divided sigmoid colostomy.`,
    `Gastroschisis has no sac and few associated anomalies; exomphalos has a sac and frequent associated anomalies. Cover gastroschisis bowel in plastic wrap, support it centrally and replace large fluid losses.`,
    `Pneumoperitoneum is the only absolute indication for surgery in necrotising enterocolitis; early trials showed similar survival after laparotomy and primary peritoneal drainage, but the 2021 NICHD trial favours laparotomy for perforated NEC when the baby can be safely anaesthetised, with drainage kept for the unstable baby or spontaneous intestinal perforation.`,
    `Pyloric stenosis causes hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria; correct the electrolytes before Ramstedt pyloromyotomy.`,
    `Intussusception is diagnosed by ultrasound and treated by image-guided air or saline enema unless there is peritonitis, perforation or uncorrectable shock.`,
    `Suspected testicular torsion needs immediate exploration and bilateral fixation; do not delay for imaging.`,
    `Typhoid ileal perforation is a common, lethal emergency in Nigerian children: resuscitate, give antibiotics and operate early, inspecting the whole small bowel.`,
  ],

  examTips: [
    `When asked about a vomiting neonate, always state the colour of the vomit first and say "bilious vomiting is malrotation with volvulus until proven otherwise" before listing other causes.`,
    `For pyloric stenosis, examiners expect the full chain: loss of hydrochloric acid, hypochloraemic hypokalaemic metabolic alkalosis, aldosterone-driven paradoxical aciduria, correction before surgery, and the risk of postoperative apnoea if the alkalosis is not corrected.`,
    `Learn the Gross classification of oesophageal atresia with frequencies, the Spitz prognostic groups, the Grosfeld classification of jejunoileal atresia and the modified Bell staging of NEC; they are favourite short-answer and viva questions.`,
    `Compare gastroschisis and exomphalos in a table under the headings defect position, sac, cord insertion, associated anomalies, maternal age and management; this structure scores well in essays and vivas.`,
    `For intussusception, give contraindications to enema reduction precisely (peritonitis, perforation, shock not responding to resuscitation) and state that operative reduction is by squeezing from distal, not pulling from proximal.`,
    `In a long case or viva on Hirschsprung disease in an older Nigerian child, discuss why a levelling colostomy and staged pull-through may be preferred, and name at least three pull-through operations with their principles.`,
    `For the acute scrotum, quote the time-dependent salvage figures for torsion and always say that the contralateral testis is fixed at the same operation.`,
  ],

  clinicalPearls: [
    `A baby with frothy saliva should not be fed until a stiff orogastric tube has been passed into the stomach; this single step prevents aspiration pneumonia, the main killer in oesophageal atresia in our setting.`,
    `A normal plain abdominal radiograph does not exclude midgut volvulus; when the baby has bilious vomiting, get the contrast study or go to theatre.`,
    `Abdominal wall erythema and oedema in a sick neonate is a sign of underlying necrotic bowel or perforation until proven otherwise.`,
    `In gastroschisis, a bowel that turns dusky after the baby is moved usually means the mesentery is kinked over the edge of the defect; reposition the baby on its right side and support the bowel centrally.`,
    `The olive of pyloric stenosis is easiest to feel just after the baby vomits, with the baby feeding from a bottle on the mother's lap and the examiner's left hand under the right costal margin.`,
    `A child with intussusception may present mainly with lethargy and pallor and be investigated for meningitis; perform an abdominal ultrasound in any lethargic infant with vomiting.`,
    `In older children with intussusception, especially with weight loss or an abdominal mass, think of Burkitt lymphoma as the lead point in our setting.`,
    `Neonatal hypoglycaemia is silent: check the capillary glucose of every nil-by-mouth surgical baby on arrival and every few hours.`,
    `After laparotomy for typhoid perforation, leaving the skin open for delayed primary closure greatly reduces the wound infection and dehiscence that are so common after this operation.`,
  ],

  commonMistakes: [
    `Sending a baby with bilious vomiting home or treating it as "sepsis" or feed intolerance without a contrast study, and losing the midgut to volvulus.`,
    `Taking an infant with pyloric stenosis to theatre the same night before the alkalosis and hypokalaemia are corrected.`,
    `Ventilating a baby with congenital diaphragmatic hernia with a bag and mask, inflating the herniated bowel and worsening respiratory failure, or rushing an unstable baby to theatre.`,
    `Attempting enema reduction of intussusception in a child with peritonitis, free gas or uncorrected shock, or pulling the intussusceptum out from proximal bowel at operation and tearing it.`,
    `Covering gastroschisis bowel with wet gauze and allowing the baby to become hypothermic and dehydrated during transfer.`,
    `Taking a rectal biopsy too close to the dentate line, giving a false diagnosis of Hirschsprung disease, or relying on a contrast enema alone to diagnose or exclude it.`,
    `Waiting for a Doppler ultrasound before exploring a boy with a typical history of testicular torsion, or fixing only the affected testis.`,
    `Using hypotonic maintenance fluids, unmeasured fluid boluses or tap water rectal washouts in small children, causing hyponatraemia or water intoxication.`,
  ],

  references: [
    `Holcomb GW III, Murphy JP, St Peter SD, eds. Holcomb and Ashcraft's Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020.`,
    `Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, eds. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Global PaedSurg Research Collaboration. Mortality from gastrointestinal congenital anomalies at 264 hospitals in 74 low-income, middle-income, and high-income countries: a multicentre, international, prospective cohort study. Lancet. 2021;398(10297):325–339.`,
    `Spitz L, Kiely EM, Morecroft JA, Drake DP. Oesophageal atresia: at-risk groups for the 1990s. J Pediatr Surg. 1994;29(6):723–725.`,
    `Snoek KG, Reiss IK, Greenough A, et al. Standardized postnatal management of infants with congenital diaphragmatic hernia in Europe: the CDH EURO Consortium consensus – 2015 update. Neonatology. 2016;110(1):66–74.`,
    `Bell MJ, Ternberg JL, Feigin RD, et al. Neonatal necrotizing enterocolitis: therapeutic decisions based upon clinical staging. Ann Surg. 1978;187(1):1–7.`,
    `Walsh MC, Kliegman RM. Necrotizing enterocolitis: treatment based on staging criteria. Pediatr Clin North Am. 1986;33(1):179–201.`,
    `Moss RL, Dimmitt RA, Barnhart DC, et al. Laparotomy versus peritoneal drainage for necrotizing enterocolitis and perforation. N Engl J Med. 2006;354(21):2225–2234.`,
    `Rees CM, Eaton S, Kiely EM, Wade AM, McHugh K, Pierro A. Peritoneal drainage or laparotomy for neonatal bowel perforation? A randomized controlled trial. Ann Surg. 2008;248(1):44–51.`,
    `Blakely ML, Tyson JE, Lally KP, et al. Initial laparotomy versus peritoneal drainage in extremely low birthweight infants with surgical necrotising enterocolitis or isolated intestinal perforation: a multicentre, randomised, controlled trial. Lancet. 2021.`,
    `Peña A, de Vries PA. Posterior sagittal anorectoplasty: important technical considerations and new applications. J Pediatr Surg. 1982;17(6):796–811.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital (NICE guideline NG29). London: NICE; 2015, updated 2020.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A term neonate born at a health centre is referred to UNTH at 10 hours of age with frothy saliva and choking on the first feed. A 10 Fr orogastric tube stops at 10 cm from the gums, and a radiograph shows the tube coiled in the upper chest with gas in the stomach and bowel. Which anatomical type is most likely?`,
      options: [
        `Pure oesophageal atresia without fistula`,
        `Oesophageal atresia with a proximal fistula only`,
        `Oesophageal atresia with a distal tracheo-oesophageal fistula`,
        `H-type fistula without atresia`,
        `Oesophageal atresia with laryngotracheal cleft`,
      ],
      correctAnswer: 2,
      explanation: `The coiled tube confirms atresia, and gas in the bowel means air reaches the stomach through a distal fistula: Gross type C, about 85% of cases. Pure atresia and atresia with only a proximal fistula produce a gasless abdomen and are usually long-gap. An H-type fistula has no atresia, so the tube would pass into the stomach and the baby presents later with choking on feeds. A laryngotracheal cleft does not prevent passage of the tube.`,
    },
    {
      id: 'q2',
      question: `A 3-day-old term baby who fed well initially has had four episodes of green vomiting since this morning. She is pink, well perfused, with a soft non-distended abdomen, and passed meconium on the first day. A plain abdominal radiograph is unremarkable. What is the most appropriate next step?`,
      options: [
        `Urgent upper gastrointestinal contrast study`,
        `Repeat plain abdominal radiograph in 6 hours`,
        `Contrast enema to exclude Hirschsprung disease`,
        `Nasogastric decompression and restart feeds after 12 hours`,
        `Abdominal ultrasound of the pylorus`,
      ],
      correctAnswer: 0,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise, and a normal plain film does not exclude it. A stable baby needs an urgent upper GI contrast study to show the position of the duodenojejunal flexure. Repeat films waste time while bowel may infarct. A contrast enema is the test for low obstruction, not this picture. Restarting feeds is dangerous. Pyloric stenosis causes non-bilious vomiting and presents at 3–6 weeks.`,
    },
    {
      id: 'q3',
      question: `A 5-week-old boy has projectile non-bilious vomiting for 6 days. He is moderately dehydrated. Ultrasound shows pyloric muscle thickness 5 mm and channel length 19 mm. Results: sodium 131 mmol/L, potassium 2.9 mmol/L, chloride 84 mmol/L, bicarbonate 36 mmol/L. After a 20 mL/kg saline bolus, what is the best plan?`,
      options: [
        `Pyloromyotomy tonight, as the diagnosis is confirmed`,
        `Intravenous 8.4% sodium bicarbonate to correct the acid–base disorder`,
        `Oral rehydration solution and atropine, with surgery if vomiting persists`,
        `10% dextrose infusion alone until urine output improves`,
        `Glucose–saline infusion with potassium chloride, then pyloromyotomy once chloride and bicarbonate are normal`,
      ],
      correctAnswer: 4,
      explanation: `He has hypochloraemic hypokalaemic metabolic alkalosis. The priority is rehydration and correction with sodium chloride-containing glucose infusion plus potassium (once passing urine), then Ramstedt pyloromyotomy when chloride is at least about 100 mmol/L and bicarbonate below about 28 mmol/L. Operating now risks postoperative apnoea from alkalosis. Bicarbonate would worsen the alkalosis. Atropine is not standard treatment. Dextrose alone provides no chloride or potassium and risks hyponatraemia.`,
    },
    {
      id: 'q4',
      question: `An 8-month-old girl has had episodes of screaming with pallor and drawing up of the legs for 14 hours, with two vomits. She is alert after a 20 mL/kg saline bolus, the abdomen is soft without guarding, and ultrasound shows a target sign in the right upper quadrant. Plain film shows no free gas. What is the most appropriate management?`,
      options: [
        `Emergency laparotomy with manual reduction`,
        `Image-guided pneumatic or hydrostatic enema reduction with a surgeon present`,
        `Observation and repeat ultrasound in 12 hours`,
        `Diagnostic laparoscopy`,
        `Intravenous antibiotics and nasogastric decompression only`,
      ],
      correctAnswer: 1,
      explanation: `This is uncomplicated ileocolic intussusception in a resuscitated child without peritonitis or perforation, so image-guided enema reduction (air under fluoroscopy or saline under ultrasound) is first-line, with a surgeon informed and theatre available. Laparotomy is reserved for failure, peritonitis, perforation or uncorrectable shock. Observation risks ischaemia; only short transient small-bowel intussusceptions resolve spontaneously. Laparoscopy is not first-line. Antibiotics and decompression alone do not reduce the intussusception.`,
    },
    {
      id: 'q5',
      question: `A 13-month-old boy from a rural community arrives with 4 days of colicky pain, bilious vomiting and redcurrant jelly stools. He is febrile, tachycardic, and has generalised guarding. Ultrasound shows an intussusception with free fluid. What is the most appropriate management after resuscitation?`,
      options: [
        `Pneumatic reduction at a pressure of 120 mmHg`,
        `Ultrasound-guided saline enema reduction`,
        `Barium enema following the rule of threes`,
        `Laparotomy with reduction or resection`,
        `Delayed repeat enema after 6 hours of antibiotics`,
      ],
      correctAnswer: 3,
      explanation: `Peritonitis is an absolute contraindication to enema reduction, because the bowel is likely gangrenous or perforated and pressure may cause catastrophic perforation. After resuscitation, antibiotics and nasogastric decompression, laparotomy is needed, with gentle reduction by squeezing from distal and resection of non-viable bowel. Air, saline and barium enemas are all contraindicated here. Delayed repeat enema applies only to a stable child after partial initial reduction, not to a child with peritonitis.`,
    },
    {
      id: 'q6',
      question: `A 3-week-old boy with trisomy 21 did not pass meconium until 72 hours of age and now has abdominal distension and intermittent bilious vomiting. Rectal examination produces an explosive release of gas and stool. Which investigation will establish the diagnosis?`,
      options: [
        `Suction rectal biopsy at least 1–2 cm above the dentate line`,
        `Contrast enema showing a transition zone`,
        `Anorectal manometry`,
        `Plain abdominal radiograph with a prone lateral view`,
        `Sweat chloride test`,
      ],
      correctAnswer: 0,
      explanation: `Hirschsprung disease is diagnosed histologically: a suction rectal biopsy shows absent submucosal ganglion cells, hypertrophic nerve trunks, increased acetylcholinesterase staining and absent calretinin. The biopsy must be taken above the normal hypoganglionic zone. A contrast enema helps define the transition zone but is not diagnostic and may be normal in neonates. Manometry is less practical in neonates. Plain films are non-specific. The sweat test is for cystic fibrosis.`,
    },
    {
      id: 'q7',
      question: `A 4-month-old with biopsy-proven Hirschsprung disease, awaiting surgery and managed with home washouts, presents with fever of 38.9 °C, a tense distended abdomen, foul-smelling explosive diarrhoea and lethargy. What is the most appropriate initial management?`,
      options: [
        `Oral rehydration solution and loperamide`,
        `Emergency transanal endorectal pull-through`,
        `Intravenous fluids, nil by mouth, intravenous antibiotics including metronidazole, and saline rectal washouts`,
        `Phosphate enema followed by observation`,
        `Stool culture and outpatient review in 48 hours`,
      ],
      correctAnswer: 2,
      explanation: `This is Hirschsprung-associated enterocolitis, the main cause of death in the disease. Management is resuscitation, bowel rest, nasogastric decompression, broad-spectrum antibiotics covering anaerobes and gentle saline rectal washouts, with a stoma if there is no rapid improvement. Antimotility agents are dangerous. Definitive pull-through is never performed in active enterocolitis. Phosphate enemas cause dangerous electrolyte disturbance in infants. Outpatient care risks death from sepsis and perforation.`,
    },
    {
      id: 'q8',
      question: `A term boy is noted at birth to have no anal opening. At 24 hours there is no meconium on the perineum, the buttocks are flat, and meconium is seen in the urine. Echocardiography and renal ultrasound are normal. What is the most appropriate surgical management now?`,
      options: [
        `Perineal anoplasty`,
        `Primary posterior sagittal anorectoplasty within 48 hours`,
        `Loop transverse colostomy`,
        `Observation for a further 48 hours for meconium to appear`,
        `Divided sigmoid colostomy, followed later by a distal colostogram and PSARP`,
      ],
      correctAnswer: 4,
      explanation: `Meconium in the urine indicates a rectourinary fistula, a higher malformation that should not be repaired primarily in most units. A divided sigmoid colostomy with separated stomas decompresses the bowel without faecal spill into the urinary tract, and a distal high-pressure colostogram later defines the fistula before PSARP. Anoplasty is for perineal fistulae. A loop transverse colostomy allows spill into the distal limb and urinary tract. Further waiting is unnecessary because the decision is already clear.`,
    },
    {
      id: 'q9',
      question: `A baby is born at a general hospital with loops of thickened, matted bowel protruding through a defect to the right of a normally inserted umbilical cord. Transfer to UNTH will take 2 hours. Which is the most appropriate immediate care before transfer?`,
      options: [
        `Cover the bowel with saline-soaked gauze and pad it tightly to the abdomen`,
        `Wrap the bowel in clean plastic film, support it centrally with the baby on its right side, pass a nasogastric tube, start intravenous fluids and keep warm`,
        `Attempt manual reduction of the bowel and strap the abdomen`,
        `Start breastfeeding to prevent hypoglycaemia during transfer`,
        `Delay transfer until the baby has had a blood transfusion`,
      ],
      correctAnswer: 1,
      explanation: `In gastroschisis, plastic wrap reduces evaporative heat and fluid loss while allowing inspection; supporting the bowel centrally with the baby on its right side prevents mesenteric kinking. Nasogastric decompression, intravenous fluid with glucose, antibiotics and warmth are essential. Wet gauze cools the baby and dries out. Forced reduction can cause abdominal compartment syndrome and bowel ischaemia. Feeding is contraindicated. Transfusion is not routinely needed and should not delay transfer.`,
    },
    {
      id: 'q10',
      question: `A term baby has a 7 cm central abdominal wall defect covered by an intact membranous sac containing liver and bowel, with the cord inserted into the sac. He is breathing comfortably. Echocardiography is normal. The unit has no neonatal ventilator. What is the most appropriate management?`,
      options: [
        `Emergency primary fascial closure under general anaesthesia`,
        `Excision of the sac and placement of a silo`,
        `Immediate transfer abroad for operative repair`,
        `Topical escharotic treatment of the intact sac, with delayed repair of the ventral hernia`,
        `Painting the sac with a mercury-containing antiseptic`,
      ],
      correctAnswer: 3,
      explanation: `This is a giant exomphalos with an intact sac, which is not a surgical emergency. "Paint and wait" with a suitable escharotic such as silver sulfadiazine allows epithelialisation, avoids early major surgery and ventilation, and is widely used in African centres; the ventral hernia is repaired later. Primary closure of a liver-containing defect risks respiratory failure and caval compression. Excising the sac converts it into a gastroschisis-like problem. Mercury-containing agents are toxic and must not be used.`,
    },
    {
      id: 'q11',
      question: `A term baby develops severe respiratory distress and cyanosis minutes after birth. The abdomen is scaphoid and heart sounds are heard on the right. The midwife is preparing to give bag-and-mask ventilation. What is the most appropriate immediate action?`,
      options: [
        `Continue bag-and-mask ventilation until the oxygen saturation rises`,
        `Endotracheal intubation and placement of a nasogastric tube on suction`,
        `Insert a left-sided chest drain`,
        `Emergency laparotomy to reduce the herniated viscera`,
        `Start high-flow nasal oxygen only and observe`,
      ],
      correctAnswer: 1,
      explanation: `This is congenital diaphragmatic hernia. Bag-mask ventilation inflates the herniated bowel in the chest and worsens lung compression, so the baby should be intubated promptly and the stomach decompressed with a nasogastric tube, followed by gentle ventilation with permissive hypercapnia. A chest drain may injure herniated bowel and is wrong unless there is a pneumothorax. Surgery is delayed until the baby is physiologically stable. Nasal oxygen alone is inadequate for this severity.`,
    },
    {
      id: 'q12',
      question: `A 14-year-old boy wakes with sudden severe left scrotal pain and vomiting. At 3 hours, the left testis is high, horizontal and diffusely tender, and the cremasteric reflex is absent. The ultrasound department opens in 4 hours. What is the most appropriate management?`,
      options: [
        `Analgesia and Doppler ultrasound when the department opens`,
        `Antibiotics for epididymo-orchitis after urinalysis`,
        `Manual detorsion and discharge if the pain resolves`,
        `Scrotal elevation and review after 6 hours`,
        `Immediate scrotal exploration with detorsion and bilateral fixation`,
      ],
      correctAnswer: 4,
      explanation: `The clinical picture is typical of intravaginal testicular torsion. Salvage exceeds 90% if detorsion is achieved within about 6 hours, so delaying for imaging is wrong. Exploration with detorsion, assessment of viability and fixation of both testes (the bell-clapper anomaly is bilateral) is required. Epididymo-orchitis has a gradual onset and is unlikely. Manual detorsion may relieve ischaemia but must still be followed by surgical fixation. Observation loses the testis.`,
    },
    {
      id: 'q13',
      question: `A 2-month-old boy born at 32 weeks presents with a tense, tender, irreducible right inguinal swelling for 5 hours. He is irritable but feeding, with no vomiting, no bloody stool and normal overlying skin. What is the most appropriate management?`,
      options: [
        `Analgesia and sedation, gentle taxis, then herniotomy after 24–48 hours`,
        `Immediate herniotomy without attempting reduction`,
        `Discharge with an elective surgical clinic appointment in 3 months`,
        `Ultrasound and aspiration of the swelling`,
        `Laparotomy and bowel resection`,
      ],
      correctAnswer: 0,
      explanation: `Most incarcerated paediatric inguinal hernias without signs of strangulation can be reduced by sedation, analgesia and gentle taxis. Herniotomy is then performed after 24–48 hours when the oedema has settled, reducing the risk of injury to the cord. Emergency operation is reserved for failed reduction or signs of strangulation. Discharge with a long wait is wrong in a preterm infant at high risk of recurrence. Aspiration may injure bowel. Resection is not indicated without evidence of non-viable bowel.`,
    },
    {
      id: 'q14',
      question: `A 26-day-old baby born at 27 weeks, weighing 850 g, is on the neonatal unit with modified Bell stage IIIB necrotising enterocolitis: pneumoperitoneum, hypotension on inotropes and coagulopathy. The neonatal anaesthetist is unavailable for several hours. What is the most appropriate intervention?`,
      options: [
        `Continue antibiotics and serial radiographs only`,
        `Restart trophic feeds of breast milk`,
        `Transfer to theatre immediately for laparotomy without anaesthetic support`,
        `Bedside primary peritoneal drainage under local anaesthesia`,
        `Rectal washouts with saline`,
      ],
      correctAnswer: 3,
      explanation: `Pneumoperitoneum is the absolute indication for surgery in necrotising enterocolitis. In an unstable extremely-low-birth-weight baby, a bedside primary peritoneal drain under local anaesthesia decompresses the abdomen and stabilises the baby; trials found survival similar to initial laparotomy, though many drained babies later need laparotomy, which can follow once safe anaesthesia is available. Medical treatment alone does not address perforation. Feeding is contraindicated. Operating without safe anaesthesia is dangerous. Rectal washouts are for Hirschsprung enterocolitis, not NEC.`,
    },
    {
      id: 'q15',
      question: `A 10-year-old girl with 2 weeks of fever develops generalised peritonitis. After resuscitation and antibiotics she undergoes laparotomy, which shows a single 5 mm antimesenteric perforation 30 cm from the ileocaecal valve with healthy surrounding bowel and moderate contamination. What is the best operative option?`,
      options: [
        `Right hemicolectomy`,
        `End ileostomy and mucous fistula in all cases`,
        `Excise the perforation edges, close transversely, and perform thorough peritoneal lavage`,
        `Oversew the perforation with an omental patch only, without lavage`,
        `Close the abdomen and continue antibiotics alone`,
      ],
      correctAnswer: 2,
      explanation: `For a single typhoid perforation with healthy surrounding bowel, excision of the necrotic edges and transverse closure (to avoid narrowing), with copious warm saline lavage, is appropriate and avoids a stoma. Resection or ileostomy is reserved for multiple perforations, friable bowel or an unstable patient with gross contamination. Right hemicolectomy is excessive. An omental patch without lavage leaves contamination and an unreliable repair. Closing without repair will lead to ongoing peritonitis and death.`,
    },
    {
      id: 'q16',
      question: `A 2-year-old is brought 1 hour after his mother saw him swallow a small round object from a remote control. He is drooling. A chest radiograph shows a round radio-opaque disc in the upper oesophagus with a "double halo" rim. What is the most appropriate management?`,
      options: [
        `Observe and repeat the radiograph in 24 hours to see whether it passes`,
        `Give a laxative to hasten passage`,
        `Induce vomiting with salt water`,
        `Outpatient review the next morning`,
        `Emergency endoscopic removal within hours`,
      ],
      correctAnswer: 4,
      explanation: `The double halo sign identifies a button battery, which causes liquefactive necrosis of the oesophagus within about 2 hours and can erode into the aorta or trachea. Emergency endoscopic removal is mandatory; honey on the way to hospital may reduce injury in a child over 1 year. Observation and laxatives are appropriate only for coins or batteries that have passed beyond the oesophagus in some circumstances. Induced vomiting risks aspiration and further injury.`,
    },
    {
      id: 'q17',
      question: `A neonate with features of trisomy 21 vomits bile-stained fluid from the first feed. There is no abdominal distension. Plain radiograph shows a double bubble with no gas beyond. He is stable after resuscitation. What is the most appropriate management?`,
      options: [
        `Emergency laparotomy within the hour for presumed volvulus`,
        `Contrast enema to identify the transition zone`,
        `Echocardiography, correction of fluid and electrolytes, then duodenoduodenostomy`,
        `Gastrojejunostomy`,
        `Division of an annular pancreas`,
      ],
      correctAnswer: 2,
      explanation: `A double bubble without distal gas in a baby with trisomy 21 indicates duodenal atresia. Because there is no distal gas, volvulus is unlikely and the operation is not a midnight emergency; echocardiography is essential because cardiac anomalies are common. Duodenoduodenostomy (diamond anastomosis) is the standard repair. Gastrojejunostomy causes blind-loop and marginal ulcer problems. An annular pancreas is bypassed, never divided, because of fistula and pancreatitis risks. A contrast enema is unhelpful.`,
    },
    {
      id: 'q18',
      question: `An 8 kg infant is nil by mouth after an uncomplicated operation and has no ongoing abnormal losses. Using the Holliday–Segar formula, what is the approximate hourly maintenance fluid rate?`,
      options: [
        `About 33 mL/h`,
        `About 20 mL/h`,
        `About 48 mL/h`,
        `About 60 mL/h`,
        `About 80 mL/h`,
      ],
      correctAnswer: 0,
      explanation: `Holliday–Segar gives 100 mL/kg/day for the first 10 kg, so an 8 kg infant needs about 800 mL/day, approximately 33 mL/h; the "4–2–1" rule gives 32 mL/h. 20 mL/h would be underhydration. 48 mL/h and 60 mL/h approximate 1.5 times and nearly twice maintenance, sometimes used for correction of deficits but not for routine maintenance. 80 mL/h would cause fluid overload and hyponatraemia, particularly with hypotonic fluids.`,
    },
    {
      id: 'q19',
      question: `At laparotomy on a 6-day-old baby with bilious vomiting, the entire small bowel is dusky and twisted around a narrow mesenteric pedicle, with Ladd bands crossing the duodenum. What is the correct first operative step?`,
      options: [
        `Resect all dusky bowel and fashion a jejunostomy`,
        `Divide Ladd bands before untwisting the bowel`,
        `Perform appendicectomy first to prevent contamination`,
        `Untwist the midgut anticlockwise and assess viability with warm packs`,
        `Fix the small bowel to the posterior abdominal wall in its normal position`,
      ],
      correctAnswer: 3,
      explanation: `Midgut volvulus twists clockwise, so the first step is to deliver the bowel and untwist it anticlockwise ("turn back the hands of the clock"), then assess viability. Only then are Ladd bands divided, the mesentery widened, appendicectomy performed and the bowel placed non-rotated (small bowel right, colon left). Resecting dusky bowel before detorsion may remove bowel that would recover; doubtful bowel is reassessed at a second look. Fixation (enteropexy) is not part of the standard Ladd procedure.`,
    },
    {
      id: 'q20',
      question: `At laparotomy for neonatal bowel obstruction, there is a proximal jejunal atresia with a large mesenteric defect, absence of the distal superior mesenteric artery, and the distal ileum coiled around a single retrograde vessel. How is this classified?`,
      options: [
        `Grosfeld type I`,
        `Grosfeld type IIIb`,
        `Grosfeld type II`,
        `Grosfeld type IIIa`,
        `Grosfeld type IV`,
      ],
      correctAnswer: 1,
      explanation: `The apple-peel or Christmas-tree deformity, with proximal jejunal atresia, absent distal SMA and distal bowel spiralling around a single retrograde vessel, is type IIIb, which carries a high risk of short bowel. Type I is a mucosal web with intact wall. Type II has blind ends joined by a fibrous cord. Type IIIa has a V-shaped mesenteric gap without the apple-peel vascular pattern. Type IV consists of multiple atresias like a string of sausages.`,
    },
    {
      id: 'q21',
      question: `A 2-week-old baby born at 30 weeks develops feed intolerance and abdominal distension. Bowel sounds are absent, but he is haemodynamically stable without acidosis. Abdominal radiograph shows pneumatosis intestinalis without free gas. What is the most appropriate management?`,
      options: [
        `Nil by mouth, gastric decompression, broad-spectrum antibiotics and serial radiographs`,
        `Laparotomy and resection of affected bowel`,
        `Primary peritoneal drain`,
        `Continue feeds at a reduced volume`,
        `Contrast enema to exclude Hirschsprung disease`,
      ],
      correctAnswer: 0,
      explanation: `Pneumatosis with absent bowel sounds in a stable, non-acidotic baby is modified Bell stage IIA (definite NEC, mildly ill). Treatment is medical: stop feeds, decompress the stomach, give broad-spectrum antibiotics for about 7–10 days and monitor with serial radiographs. Laparotomy and peritoneal drainage are reserved for perforation or deterioration. Continuing feeds worsens NEC. A contrast enema is contraindicated in acute NEC because of perforation risk.`,
    },
    {
      id: 'q22',
      question: `A baby with oesophageal atresia and distal fistula weighs 1,300 g at birth. Echocardiography shows no major cardiac anomaly. In which prognostic group does this baby belong?`,
      options: [
        `Spitz group I`,
        `Spitz group III`,
        `Waterston group A`,
        `Spitz group II`,
        `Waterston group B`,
      ],
      correctAnswer: 3,
      explanation: `The Spitz classification uses birth weight and major cardiac disease. Group I is at least 1,500 g without major cardiac disease; group II is below 1,500 g or major cardiac disease; group III has both. A 1,300 g baby without cardiac disease is group II. Group I would require a birth weight of at least 1,500 g. Waterston groups use older criteria: group A is over 2,500 g and well, and group B is 1,800–2,500 g and well or heavier with moderate pneumonia or anomalies, so neither fits this baby.`,
    },
    {
      id: 'q23',
      question: `During open Ramstedt pyloromyotomy in a 6-week-old, air insufflated through the nasogastric tube bubbles from a small breach in the mucosa at the duodenal end of the myotomy. What is the most appropriate action?`,
      options: [
        `Ignore it, because small breaches seal spontaneously`,
        `Convert to a gastrojejunostomy`,
        `Perform a pyloroplasty of the Heineke–Mikulicz type`,
        `Leave a drain and feed immediately after surgery`,
        `Repair the breach (or close the myotomy and perform a new one after rotating the pylorus), delay feeds and give antibiotics`,
      ],
      correctAnswer: 4,
      explanation: `Mucosal perforation, most common at the duodenal end, must be recognised and repaired: fine absorbable sutures with an omental patch, or closure of the whole myotomy with a fresh myotomy after rotating the pylorus about 45–90 degrees. Feeds are delayed for about 24 hours and antibiotics given. Ignoring it risks peritonitis and death. Gastrojejunostomy and pyloroplasty are unnecessary major procedures. A drain with immediate feeding does not repair the leak.`,
    },
    {
      id: 'q24',
      question: `A 7-year-old boy presents with 5 days of intermittent abdominal pain, vomiting and weight loss over the past month. Ultrasound shows an ileocolic intussusception with a hypoechoic mass at its apex and enlarged mesenteric nodes. What is the most likely lead point?`,
      options: [
        `Meckel diverticulum`,
        `Juvenile polyp`,
        `Burkitt lymphoma`,
        `Hypertrophied Peyer patches`,
        `Henoch–Schönlein purpura`,
      ],
      correctAnswer: 2,
      explanation: `Intussusception beyond the infant age group has a pathological lead point more often, and weight loss, a solid apical mass and mesenteric lymphadenopathy suggest lymphoma, which in our setting is usually Burkitt lymphoma. A Meckel diverticulum is the commonest lead point overall but does not explain weight loss and nodes. Juvenile polyps cause colocolic intussusception and rectal bleeding. Peyer patch hypertrophy is the idiopathic infant cause. Henoch–Schönlein purpura causes ileo-ileal intussusception with purpura.`,
    },
    {
      id: 'q25',
      question: `A general hospital calls to transfer a neonate with confirmed oesophageal atresia to UNTH, a 3-hour journey. Besides keeping the baby warm and giving intravenous 10% dextrose, what is the most important measure during transfer?`,
      options: [
        `Feeding expressed breast milk by spoon in small volumes`,
        `Continuous or frequent suction of the upper pouch through a Replogle or orogastric tube, with the baby head up or on its side`,
        `Bag-mask ventilation if the oxygen saturation falls below 95%`,
        `Insertion of a urinary catheter to monitor output`,
        `Contrast study of the upper pouch before leaving to confirm the diagnosis`,
      ],
      correctAnswer: 1,
      explanation: `Saliva collects in the blind upper pouch and is aspirated, causing pneumonia, the main preventable cause of death. Continuous Replogle suction (or frequent aspiration of an orogastric tube) with head-up or lateral positioning prevents this. Any oral feeding is absolutely contraindicated. Bag-mask ventilation forces gas through the distal fistula, distending the stomach. A urinary catheter is not a priority. A contrast study is unnecessary and risks aspiration.`,
    },
  ],
};

export default article;
