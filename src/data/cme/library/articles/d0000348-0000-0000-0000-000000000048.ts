import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Paediatric Surgical Emergencies: Recognition, Resuscitation and Definitive Management`,

  overview: `It is two o'clock in the morning in the children's emergency room. A two-day-old girl referred from a primary health centre has vomited green fluid four times; her abdomen is soft and not distended. In the next cubicle an eight-month-old boy has had episodes of screaming and drawing up his legs for two days, and his mother has just shown you a napkin stained with blood and mucus. On the neonatal unit a 29-week preterm baby on day ten of feeds has a distended, shiny abdomen and has stopped tolerating feeds. A five-year-old from a rural community has had fever for two weeks and now has generalised abdominal pain and rigidity. Each of these children has a surgical emergency, and each will live or die according to how quickly the problem is recognised, how well the child is resuscitated, and whether the right operation is done at the right time.

**Paediatric surgical emergencies** are conditions in neonates, infants and children that threaten life, an organ or a limb and need urgent surgical assessment, with or without operation. They fall into two broad groups. The first is the **congenital anomalies that declare themselves in the neonatal period**: oesophageal atresia, congenital diaphragmatic hernia, abdominal wall defects, intestinal atresias, malrotation with volvulus, Hirschsprung's disease and anorectal malformations. The second is the **acquired emergencies of infancy and childhood**: necrotising enterocolitis, infantile hypertrophic pyloric stenosis, intussusception, incarcerated inguinal hernia, testicular torsion, acute appendicitis, typhoid intestinal perforation and ingested foreign bodies.

The child is not a small adult. Neonates lose heat rapidly, become hypoglycaemic quickly, have a small circulating blood volume, compensate for shock with tachycardia until they suddenly decompensate, and cannot describe their symptoms. Many of the signs that guide adult practice, such as localised tenderness or guarding, are unreliable or late. A surgeon who manages children must therefore know the physiology, recognise a handful of danger signals (bilious vomiting, failure to pass meconium, a distended abdomen, blood per rectum, an irreducible groin swelling, a painful scrotum) and act on them without delay.

In Nigeria and across West Africa the burden is large and the outcomes are worse than they need to be. Children make up almost half of the population, many babies are born outside hospitals, referral is often late, neonatal transport is improvised, and paediatric anaesthesia, neonatal intensive care and parenteral nutrition are limited to a few centres. The international Global PaedSurg study showed that mortality from common gastrointestinal congenital anomalies is many times higher in low-income countries than in high-income countries, and that much of the difference is explained by modifiable factors in the pathway of care: prenatal diagnosis, delivery at a hospital with paediatric surgery, timely resuscitation, safe anaesthesia and access to intensive care. This lecture is organised around that pathway. It begins with physiology and the general approach to the sick surgical child, then works through the important conditions in roughly the order in which they present by age, and ends with the principles of safe practice where resources are limited. Hirschsprung's disease, anorectal malformations and paediatric trauma are covered in detail in their own library articles, so here they are treated only as they relate to emergency recognition and first management.`,

  learningObjectives: [
    `Describe the physiological differences between neonates, infants and adults that determine fluid, temperature, glucose and airway management in the surgical child.`,
    `Apply a structured approach to the vomiting, distended or shocked child, and recognise bilious vomiting in a neonate as malrotation with volvulus until proven otherwise.`,
    `Diagnose and outline the initial and definitive management of oesophageal atresia, congenital diaphragmatic hernia, gastroschisis and exomphalos, including the prognostic classifications used for each.`,
    `Distinguish the causes of neonatal intestinal obstruction using clinical features and plain and contrast radiology, and plan their operative management.`,
    `Stage necrotising enterocolitis using the modified Bell criteria and state the indications for operation.`,
    `Prepare an infant with hypertrophic pyloric stenosis for pyloromyotomy by correcting the metabolic alkalosis safely.`,
    `Manage intussusception by non-operative enema reduction or operation, and state the contraindications to enema reduction.`,
    `Manage incarcerated inguinal hernia, testicular torsion, acute appendicitis and typhoid intestinal perforation in children, with attention to presentation and resources in Nigeria.`,
    `Organise safe neonatal and paediatric transfer, perioperative care and family counselling in a resource-limited setting.`,
  ],

  sections: [
    {
      title: `Scope, Definitions and Epidemiology`,
      content: `A surgical emergency in a child is any condition in which delay in surgical assessment or intervention is likely to cause death, loss of bowel or another organ, or long-term disability. The term covers conditions that need operation within hours (midgut volvulus, testicular torsion, perforated viscus), conditions that need urgent resuscitation and then planned operation within a day or two (oesophageal atresia, pyloric stenosis, most intestinal atresias), and conditions in which the surgeon's role is to decide whether operation is needed at all (necrotising enterocolitis, intussusception that may reduce by enema, an ingested foreign body).

Age is the single most useful organising principle, because the likely diagnosis changes sharply from the first day of life to adolescence.

| Age group | Typical emergencies |
|---|---|
| Neonate (first 28 days) | Oesophageal atresia, congenital diaphragmatic hernia, gastroschisis, exomphalos, intestinal atresias, malrotation with volvulus, meconium ileus, Hirschsprung's disease, anorectal malformation, necrotising enterocolitis |
| Infant (1–12 months) | Hypertrophic pyloric stenosis (peak 3–6 weeks), incarcerated inguinal hernia, intussusception (peak 5–9 months), late-presenting malrotation |
| Toddler and pre-school child | Intussusception, ingested foreign bodies including button batteries, appendicitis (often perforated at presentation), trauma |
| School-age child and adolescent | Acute appendicitis, typhoid intestinal perforation, testicular and ovarian torsion, trauma, complications of Meckel's diverticulum |`,
      subsections: [
        {
          title: `Global and West African burden`,
          content: `Congenital anomalies are a leading cause of death in the first month of life worldwide, and a large share of them are surgically correctable. In high-income countries survival for conditions such as gastroschisis, oesophageal atresia and anorectal malformation now exceeds 90 per cent. In sub-Saharan Africa the picture is very different. The Global PaedSurg prospective cohort study, which included Nigerian hospitals, reported that babies with gastroschisis, oesophageal atresia, congenital diaphragmatic hernia and intestinal obstruction were far more likely to die in low-income countries, with gastroschisis showing the greatest gap. Factors associated with death included sepsis on arrival, lack of a ventilator and parenteral nutrition, and absence of a safe surgical checklist.

Published series from Nigerian teaching hospitals repeatedly describe the same pattern: delivery outside hospital, presentation after the first day or two of life, hypothermia and sepsis on arrival, late presentation of intussusception with a high rate of operative reduction and resection, and a substantial burden of typhoid intestinal perforation in school-age children. These are problems of access and systems rather than of surgical technique, and much of the improvement available to a Nigerian surgeon lies in faster recognition, better resuscitation and safer transfer.`,
        },
        {
          title: `Why children die after emergency surgery`,
          content: `When outcomes are audited, the commonest causes of death in neonatal surgical patients in low-resource settings are rarely the anomaly itself. They are:

- **Sepsis**, often established before arrival and compounded by prolonged fasting without parenteral nutrition.
- **Hypothermia**, from delivery at home, transport without thermal protection and long waits in cold rooms.
- **Hypovolaemia and electrolyte derangement**, from vomiting, third-space losses and exposed bowel.
- **Aspiration pneumonia**, especially in oesophageal atresia and proximal intestinal obstruction.
- **Respiratory failure** without access to ventilation.
- **Delay**, which converts a viable volvulus into dead midgut and a reducible intussusception into gangrenous bowel.

Every one of these is at least partly preventable, which is why this lecture emphasises the general approach before the individual conditions.`,
        },
      ],
    },
    {
      title: `Surgical Physiology of the Neonate and Child`,
      content: `Safe emergency surgery in children rests on a working knowledge of how their physiology differs from that of adults. The differences are greatest in the neonate, particularly the preterm neonate, and narrow progressively through childhood.

| System | Neonate and infant | Clinical consequence |
|---|---|---|
| Body water | Total body water about 75–80 per cent of body weight at term, higher in the preterm; large extracellular fraction | Rapid dehydration with vomiting or exposed bowel; fluid prescriptions are weight based |
| Circulating volume | About 80–90 mL/kg at term | A loss of 30–40 mL can be significant in a 3 kg baby; measure every blood loss |
| Cardiac output | Heart-rate dependent; limited ability to increase stroke volume | Bradycardia is a pre-arrest sign; tachycardia is the earliest sign of hypovolaemia |
| Renal function | Low glomerular filtration rate; limited ability to concentrate urine or excrete a sodium load | Prone to both fluid overload and hyponatraemia; target urine output 1–2 mL/kg/h |
| Thermoregulation | Large surface area to mass ratio, thin skin, little subcutaneous fat; heat produced by brown fat (non-shivering thermogenesis) | Hypothermia occurs rapidly and causes acidosis, hypoglycaemia, coagulopathy and apnoea |
| Glucose | Small glycogen stores, high metabolic rate | Hypoglycaemia within hours of fasting; give dextrose-containing maintenance fluid |
| Airway | Large occiput and tongue, high anterior larynx, narrowest point traditionally described at the cricoid in young children | Neutral head position; small-calibre tubes; risk of post-extubation stridor |
| Breathing | Diaphragmatic breathing, compliant chest wall, high oxygen consumption | Abdominal distension splints the diaphragm; rapid desaturation during apnoea |
| Immunity | Immature neutrophil and complement function | Sepsis presents subtly with lethargy, poor feeding, temperature instability or apnoea |`,
      subsections: [
        {
          title: `Fluid and electrolyte prescribing`,
          content: `Maintenance fluid for children beyond the neonatal period is classically calculated by the Holliday–Segar method: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg and 20 mL/kg/day for each kilogram above 20 kg (equivalent to 4, 2 and 1 mL/kg/h). Current UK (NICE) and many other guidelines recommend an **isotonic** crystalloid containing 5 per cent dextrose, such as 0.9 per cent saline with 5 per cent dextrose or Hartmann's solution with dextrose, because hypotonic fluids have caused fatal hyponatraemia in postoperative children, whose antidiuretic hormone levels are high. Many units restrict maintenance volumes to about two thirds of the calculated figure after surgery for the same reason. Local practice varies, so follow your unit protocol and check electrolytes at least daily while the child is on intravenous fluid.

Neonates have different requirements. Term babies typically start at about 60 mL/kg/day on the first day, increasing by roughly 20–30 mL/kg/day to about 150 mL/kg/day by the end of the first week, using 10 per cent dextrose with sodium and potassium added after the first day or two once urine output is established. Preterm infants need more because of transepidermal water loss.

Losses are replaced separately and volume for volume. Nasogastric losses are rich in chloride and hydrogen ion and are best replaced with 0.9 per cent saline with added potassium. Losses from exposed bowel in gastroschisis are large and protein-rich and may need colloid or plasma in addition to crystalloid.

For shock, the resuscitation bolus is 10 mL/kg of isotonic crystalloid in neonates and in most children with surgical shock (some guidelines still allow 20 mL/kg in older children), repeated after reassessment. Persistent shock after 40–60 mL/kg suggests ongoing loss, sepsis or a need for blood and inotropes, and must prompt senior review.

Context matters in Africa. The FEAST trial (Maitland and colleagues, 2011), conducted in East African children with severe febrile illness and impaired perfusion but without hypotension, found higher mortality with rapid fluid boluses than with maintenance fluid alone, especially where ventilation and intensive care were unavailable. Those children were mostly medical (malaria, sepsis), not surgical, and the finding does not apply to a child who is hypovolaemic from vomiting, bleeding or third-space loss. The practical lessons are to give boluses in 10 mL/kg aliquots, reassess after each one (heart rate, capillary refill, liver edge, crepitations, conscious level), and stop when signs of fluid overload appear.`,
        },
        {
          title: `Temperature and glucose`,
          content: `A cold baby is a dying baby. Hypothermia increases oxygen consumption, causes metabolic acidosis, impairs coagulation and wound healing, and increases mortality. Measures that cost almost nothing include drying and covering the baby, a woolly hat (much heat is lost from the head), skin-to-skin contact with the mother during transfer, a warm room, warmed fluids and limiting exposure during examination and procedures. In theatre, the room should be warmed before the baby arrives, the baby placed on a warming mattress, and the limbs and head wrapped.

Blood glucose should be measured on arrival and regularly thereafter. Treat hypoglycaemia (blood glucose below about 2.6 mmol/L in neonates, the commonly used operational threshold) with 2 mL/kg of 10 per cent dextrose intravenously followed by a continuous dextrose infusion. Never give 50 per cent dextrose to a neonate.`,
        },
        {
          title: `Recognising the seriously ill child`,
          content: `Because children compensate so effectively, blood pressure falls late. The earliest signs of shock are tachycardia, prolonged capillary refill time (more than 2 seconds when measured centrally), cool peripheries, reduced urine output and altered consciousness (irritability or lethargy). Neonatal sepsis may present only as poor feeding, apnoea, temperature instability, jaundice or a mottled appearance.

The ABCDE approach used in paediatric life support courses applies to every surgical child: airway, breathing, circulation, disability (conscious level and blood glucose) and exposure (temperature, rashes, hernial orifices, genitalia, anus). Weight should be measured, not guessed, as soon as the child is stable, because every fluid and drug prescription depends on it.`,
        },
      ],
    },
    {
      title: `The General Approach to the Surgical Child`,
      content: `Most paediatric surgical emergencies present with one of a small number of patterns: vomiting, abdominal distension, failure to pass meconium or stool, blood per rectum, respiratory distress, an abdominal wall defect, a painful swelling in the groin or scrotum, or an acutely painful abdomen. A structured approach prevents dangerous diagnoses from being missed.

1. Resuscitate first: secure the airway, give oxygen, gain intravenous or intraosseous access, take blood for full blood count, electrolytes, urea, creatinine, glucose, blood culture, group and cross-match, and give fluid boluses as needed.
2. Decompress the stomach with a nasogastric tube of adequate size (8–10 Fr in a neonate) on free drainage with regular aspiration in any child with bilious vomiting, distension or suspected obstruction.
3. Keep the child warm and check glucose.
4. Start broad-spectrum antibiotics where perforation, ischaemia, sepsis or aspiration is suspected.
5. Take a focused history including the antenatal history (polyhydramnios, scan findings), the timing of passage of meconium and the colour of the vomit.
6. Examine fully, including the hernial orifices, genitalia and perineum, and inspect the vomit and the stool yourself.
7. Choose investigations that answer a specific question, beginning with plain radiographs and ultrasound.
8. Decide on the urgency of operation and communicate early with anaesthesia, the neonatal unit and the family.`,
      subsections: [
        {
          title: `Bilious vomiting in the neonate`,
          content: `Vomit that is green (not yellow) indicates obstruction distal to the ampulla of Vater until proven otherwise. In a neonate, **bilious vomiting is malrotation with midgut volvulus until proven otherwise**, because volvulus can infarct the entire midgut within a few hours and is lethal if missed. A baby who is vomiting bile but is otherwise well, with a soft, non-distended abdomen, is exactly the baby in whom volvulus is most dangerously underestimated, because distension and peritonism appear only once the bowel is dying.

| Feature | Suggests |
|---|---|
| Bilious vomiting, soft flat abdomen, well baby | Malrotation with or without volvulus, duodenal atresia or stenosis |
| Bilious vomiting with blood per rectum, shock or peritonitis | Volvulus with ischaemic bowel (operate immediately) |
| Vomiting with progressive distension, delayed meconium | Distal obstruction: ileal atresia, meconium ileus, Hirschsprung's disease, anorectal malformation |
| Double bubble with no distal gas | Duodenal atresia |
| Double bubble with some distal gas | Duodenal stenosis, web, annular pancreas or malrotation with volvulus |
| Many dilated loops, no rectal gas | Ileal atresia, meconium ileus, Hirschsprung's disease, colonic atresia |

A stable baby with bilious vomiting needs an **urgent upper gastrointestinal contrast study** to define the position of the duodenojejunal flexure, ideally within hours. The normal flexure lies to the left of the left vertebral pedicle at the level of the duodenal bulb. A flexure that is low, midline or right-sided indicates malrotation, and a corkscrew or abrupt cut-off of the duodenum indicates volvulus. Doppler ultrasound showing reversal of the superior mesenteric artery and vein relationship or a whirlpool sign supports the diagnosis but does not exclude it. A baby who is shocked, has peritonitis or is passing blood should go straight to theatre without contrast studies.`,
        },
        {
          title: `Safe transfer of the surgical neonate`,
          content: `Many babies in Nigeria arrive at a paediatric surgical centre after a long journey by public transport. Before transfer, the referring facility should, wherever possible:

- Keep the baby warm, ideally by skin-to-skin contact with the mother or a relative, with the head covered.
- Pass a nasogastric tube and aspirate it every 15–30 minutes during the journey; in oesophageal atresia, use a tube in the upper pouch with frequent suction and nurse the baby head-up.
- Cover exposed bowel in gastroschisis with clean cling film or a plastic bag, keep it in the midline to avoid kinking the mesentery, and position the baby on the side.
- Start intravenous fluid containing dextrose, if a line can be sited.
- Give a first dose of antibiotics.
- Send a note with the time of birth, gestation, birth weight, antenatal findings and treatment given.
- Telephone the receiving surgeon before departure.`,
        },
      ],
    },
    {
      title: `Oesophageal Atresia and Tracheo-oesophageal Fistula`,
      content: `Oesophageal atresia (OA) is a congenital interruption of the oesophagus, usually with an abnormal connection between the oesophagus and the trachea (tracheo-oesophageal fistula, TOF). It occurs in roughly 1 in 3,000–4,500 live births and results from abnormal separation of the foregut into the trachea and oesophagus during the fourth to sixth weeks of gestation.

| Gross type | Anatomy | Approximate frequency |
|---|---|---|
| A | Pure OA, no fistula (usually long gap, gasless abdomen) | 7–8 per cent |
| B | OA with proximal TOF | 1–2 per cent |
| C | OA with distal TOF | 85 per cent |
| D | OA with proximal and distal TOF | 1–2 per cent |
| E | H-type TOF without atresia | 4 per cent |

About half of affected babies have other anomalies. The **VACTERL association** (vertebral, anorectal, cardiac, tracheo-oesophageal, renal and limb anomalies) should be sought in every case, and chromosomal abnormalities such as trisomy 18 and trisomy 21 occur.`,
      subsections: [
        {
          title: `Presentation and diagnosis`,
          content: `Polyhydramnios may have been noted antenatally. After birth the baby is "mucusy", with frothy saliva at the mouth, and chokes, coughs and becomes cyanosed with the first feed. The essential bedside test is to pass a firm, wide-bore (10 Fr) radio-opaque tube through the mouth: in OA it stops at about 10 cm from the gums. A chest and abdominal radiograph with the tube in place shows it coiled in the upper pouch. **Gas in the stomach indicates a distal fistula**; a gasless abdomen indicates pure atresia (type A) or a proximal fistula only. The radiograph also shows vertebral and rib anomalies, the cardiac silhouette and the side of the aortic arch. Contrast studies of the upper pouch are rarely needed and carry a risk of aspiration.

Every baby needs an echocardiogram before operation, both to identify cardiac disease and to confirm the side of the aortic arch, because a right-sided arch changes the operative approach. Renal ultrasound and examination of the perineum and limbs complete the VACTERL screen.`,
        },
        {
          title: `Preoperative care and repair`,
          content: `The aims before operation are to prevent aspiration and to optimise the baby. The baby is nursed head-up, the upper pouch is kept empty by continuous or frequent suction through a double-lumen (Replogle) tube, intravenous fluid and antibiotics are given and the baby is kept warm. Positive pressure ventilation is avoided where possible, because gas passes through the distal fistula into the stomach and can cause gastric distension and perforation.

The standard operation for type C is a right extrapleural thoracotomy (or thoracoscopy in experienced centres) through the fourth intercostal space, division and closure of the fistula, and primary end-to-end oesophageal anastomosis. In long-gap OA (types A and B), the options include delayed primary anastomosis after a period of growth with gastrostomy feeding, traction techniques, or oesophageal replacement with stomach, colon or jejunum. Where the baby is too unwell for repair, ligation of the fistula with gastrostomy may be a temporising step.

Postoperative complications include anastomotic leak, anastomotic stricture (treated with dilatation), recurrent fistula, gastro-oesophageal reflux (very common) and tracheomalacia, which may cause life-threatening apnoeic episodes.`,
        },
        {
          title: `Prognostic classification`,
          content: `The **Spitz classification** uses birth weight and major cardiac disease to predict survival and remains widely quoted in examinations.

| Spitz group | Criteria | Expected survival (original series) |
|---|---|---|
| I | Birth weight at least 1,500 g, no major cardiac anomaly | About 97 per cent |
| II | Birth weight under 1,500 g or major cardiac anomaly | About 59 per cent |
| III | Birth weight under 1,500 g and major cardiac anomaly | About 22 per cent |

The older Waterston classification (birth weight, pneumonia and other anomalies) is largely historical. In low-resource settings, late presentation with established aspiration pneumonia, sepsis and lack of neonatal intensive care are more powerful determinants of outcome than either classification, and survival in African series has generally been much lower than in high-income centres.`,
        },
      ],
    },
    {
      title: `Congenital Diaphragmatic Hernia`,
      content: `Congenital diaphragmatic hernia (CDH) is a defect in the diaphragm through which abdominal viscera herniate into the chest during fetal life, occurring in about 1 in 2,500–4,000 births. The posterolateral (**Bochdalek**) defect accounts for 85–90 per cent and is left-sided in about 85 per cent of these. The anterior retrosternal (**Morgagni**) defect is uncommon and usually presents later and less dramatically.

The lethal problem in CDH is not the hole in the diaphragm but the lungs. Herniated viscera compress the developing lungs, producing **pulmonary hypoplasia** of both lungs (worse on the affected side), with fewer airway generations and alveoli and an abnormally muscular pulmonary vasculature that causes **persistent pulmonary hypertension of the newborn**. Repairing the diaphragm does not correct either problem, which is why CDH is no longer treated as a surgical emergency in the strict sense.`,
      subsections: [
        {
          title: `Clinical features and diagnosis`,
          content: `Many cases are now diagnosed on antenatal ultrasound, which also allows prognostic assessment using the observed to expected lung-to-head ratio and the position of the liver (liver herniation predicts a worse outcome). After birth the typical baby has respiratory distress and cyanosis, a **scaphoid abdomen**, a barrel-shaped chest, displaced heart sounds (to the right in left CDH) and reduced breath sounds on the affected side. A chest radiograph shows bowel loops in the hemithorax, mediastinal shift and a nasogastric tube curling into the chest. The main differential diagnosis is congenital pulmonary airway malformation, which can look similar on a radiograph but does not displace the nasogastric tube.`,
        },
        {
          title: `Resuscitation and timing of repair`,
          content: `Management is dominated by the respiratory and cardiovascular care of the newborn.

- **Do not use bag and mask ventilation.** It inflates the stomach and herniated bowel and further compresses the lungs. Intubate promptly if ventilation is needed.
- Pass a nasogastric tube and keep it on free drainage with regular aspiration.
- Use **gentle ventilation** with permissive hypercapnia, targeting preductal saturations of about 80–95 per cent (transiently lower values may be tolerated in the first two hours if they are improving) and limiting peak inspiratory pressures to avoid barotrauma to the hypoplastic lungs. This "gentle ventilation" approach, reflected in the CDH EURO Consortium consensus, is credited with much of the improvement in survival.
- Treat pulmonary hypertension and support the circulation; high-frequency oscillation, inhaled nitric oxide and extracorporeal membrane oxygenation are used in specialised centres.
- Repair the diaphragm **electively once the baby is physiologically stable**, usually after several days, by primary closure through a subcostal laparotomy or by a prosthetic or muscle flap patch if the defect is large.

In settings without neonatal ventilation, babies who present with severe respiratory distress in the first hours of life have a very poor outlook, whereas babies who present after the first day with milder symptoms have survived the initial period and generally do well after repair. This "survivor selection" must be remembered when comparing outcomes between units.`,
        },
      ],
    },
    {
      title: `Abdominal Wall Defects: Gastroschisis and Exomphalos`,
      content: `Gastroschisis and exomphalos (omphalocele) are the two common congenital abdominal wall defects. They differ in their anatomy, their associated anomalies and their management, and the distinction is a favourite examination question.

| Feature | Gastroschisis | Exomphalos (omphalocele) |
|---|---|---|
| Position of defect | Right of an intact umbilical cord | Central, at the umbilical ring |
| Covering sac | None; bowel exposed | Sac of amnion and peritoneum (may rupture) |
| Contents | Small and large bowel, sometimes stomach and gonads; liver rarely | Bowel, often liver in large defects |
| Appearance of bowel | Thickened, oedematous, matted, with a fibrinous peel | Normal bowel inside the sac |
| Size of defect | Usually small (2–4 cm) | Minor (under 4–5 cm) to giant |
| Associated anomalies | Uncommon apart from intestinal atresia (about 10 per cent) | Common: cardiac, chromosomal (trisomies 13, 18 and 21), Beckwith–Wiedemann syndrome, pentalogy of Cantrell |
| Maternal age | Typically young mothers | Often older mothers |
| Main threats | Heat and fluid loss, bowel ischaemia, sepsis, prolonged intestinal failure | Associated anomalies, pulmonary hypoplasia in giant defects |`,
      subsections: [
        {
          title: `Immediate care of gastroschisis`,
          content: `Gastroschisis is a true emergency because exposed bowel loses heat and fluid rapidly and can become ischaemic if the mesentery kinks at a small defect. The first steps are simple and must happen before or during transfer:

- Wrap the bowel in cling film or place the lower half of the baby in a sterile plastic bag, avoiding wet gauze, which cools the baby.
- Support the bowel in the midline and lie the baby on the side so the mesentery is not kinked over the edge of the defect.
- Check the colour of the bowel frequently; if it darkens, enlarge the defect or reposition urgently.
- Pass a nasogastric tube, give intravenous fluid with dextrose at generous rates (requirements are often 1.5–2 times maintenance in the first day), give antibiotics and keep the baby warm.`,
        },
        {
          title: `Reduction and closure of gastroschisis`,
          content: `The aim is to return the bowel to the abdomen without raising intra-abdominal pressure to a level that compromises ventilation, venous return, renal perfusion or the bowel itself. Options are:

1. Primary reduction and closure, either in theatre under anaesthesia or, in selected babies, at the cotside without general anaesthesia, with fascial closure or a sutureless closure using the umbilical cord as a natural patch.
2. Staged reduction using a preformed spring-loaded silo placed at the cotside, with the bowel reduced gradually over several days followed by closure.

Signs that closure is too tight include rising airway pressures, oliguria, lower-limb congestion and an intravesical pressure above about 20 mmHg. Atresia found at the time of reduction is usually managed by delayed repair after several weeks, once the peel has resolved.

Gut function recovers slowly; many babies need parenteral nutrition for weeks. Where parenteral nutrition is unavailable, as in most Nigerian units, survival is far lower, and the Global PaedSurg study found the largest outcome gap between low- and high-income countries for gastroschisis. Low-cost preformed or improvised silos, early cotside reduction, strict asepsis, early trophic feeding with breast milk and careful fluid management are the practical levers available.`,
        },
        {
          title: `Exomphalos management`,
          content: `With an intact sac, exomphalos is not an immediate surgical emergency. The priorities are to protect the sac, look for associated anomalies (echocardiography, karyotype where available, glucose monitoring for the hypoglycaemia of Beckwith–Wiedemann syndrome) and plan closure.

- **Minor exomphalos** (small defect, no liver) can usually be closed primarily within the first days of life. Beware of a small exomphalos containing a loop of bowel ("hernia of the cord"): a cord clamp applied across it will injure the bowel.
- **Major or giant exomphalos** (large defect containing liver) is usually managed conservatively by "paint and wait": the sac is painted daily with an escharotic or antiseptic agent such as silver sulfadiazine or povidone iodine, allowing it to epithelialise over weeks (repeated iodine application can cause neonatal hypothyroidism, so many units prefer silver sulfadiazine or monitor thyroid function, and mercury-containing agents are no longer used), and the resulting ventral hernia is repaired months or years later. This approach is particularly valuable where neonatal intensive care is limited.
- A **ruptured sac** converts the condition into an emergency managed like gastroschisis.`,
        },
      ],
    },
    {
      title: `Neonatal Intestinal Obstruction`,
      content: `The four cardinal features of neonatal intestinal obstruction are **polyhydramnios** in pregnancy, **bilious vomiting**, **abdominal distension** and **failure to pass meconium** in the first 24–48 hours. The higher the obstruction, the earlier and more prominent the vomiting and the less the distension; the lower the obstruction, the later the vomiting and the greater the distension. About 90 per cent of healthy term babies pass meconium within 24 hours and almost all within 48 hours.

| Cause | Key features | Plain radiograph | Definitive management |
|---|---|---|---|
| Malrotation with volvulus | Sudden bilious vomiting in a previously well baby; later blood per rectum and shock | May be normal or show gasless abdomen | Emergency Ladd's procedure |
| Duodenal atresia or stenosis | Vomiting from the first feeds, often bilious; association with trisomy 21 | Double bubble | Duodenoduodenostomy |
| Jejunoileal atresia | Bilious vomiting, distension, little or no meconium | Multiple dilated loops, fluid levels | Resection of bulbous end, anastomosis |
| Meconium ileus | Distension, thick meconium, palpable loops; cystic fibrosis | Dilated loops, soap-bubble appearance, few fluid levels | Gastrografin enema or enterotomy and washout |
| Hirschsprung's disease | Delayed meconium, distension, explosive decompression after rectal examination | Distal obstruction | Rectal washouts or stoma, then pull-through |
| Anorectal malformation | Absent or abnormal anus found on examination | Distal obstruction | Colostomy or primary repair depending on type |`,
      subsections: [
        {
          title: `Malrotation and midgut volvulus`,
          content: `During normal development the midgut herniates into the umbilical cord, rotates 270 degrees anticlockwise around the axis of the superior mesenteric artery and returns to the abdomen, after which the duodenojejunal flexure comes to lie in the left upper quadrant and the caecum in the right iliac fossa, giving the small bowel mesentery a broad base from the flexure to the caecum. In **malrotation** this process is incomplete: the flexure lies to the right, the caecum lies high in the upper abdomen, and peritoneal bands (Ladd's bands) run from the caecum across the duodenum to the right paracolic gutter. The mesentery has a narrow pedicle around which the whole midgut can twist, producing **midgut volvulus** with obstruction of the duodenum and occlusion of the superior mesenteric vessels.

Most symptomatic cases present in the first month of life, but volvulus can occur at any age. Infarction of the midgut leaves the child with short bowel syndrome or causes death.

The **Ladd's procedure** consists of:

1. Laparotomy through a transverse supraumbilical incision and evisceration of the bowel.
2. Counter-clockwise detorsion of the volvulus (usually two or three turns).
3. Assessment of viability; frankly necrotic bowel is resected, but where viability is doubtful a second-look laparotomy at 24–48 hours preserves length.
4. Division of Ladd's bands to free the duodenum.
5. Widening of the mesenteric base by separating the duodenum and caecum.
6. Appendicectomy, because the caecum will lie in the left abdomen.
7. Return of the bowel in the position of non-rotation: small bowel to the right, colon to the left.`,
        },
        {
          title: `Duodenal atresia`,
          content: `Duodenal obstruction results from failure of recanalisation of the duodenum or from annular pancreas, and the obstruction is usually just distal to the ampulla, so vomiting is bilious in most babies. About 30 per cent of affected babies have trisomy 21, and cardiac anomalies are common. The plain radiograph shows the classic **double bubble** (stomach and proximal duodenum) with no distal gas. Distal gas means the obstruction is incomplete and requires an urgent contrast study, because malrotation with volvulus can produce an identical picture.

After resuscitation and echocardiography, the operation is a **diamond-shaped duodenoduodenostomy** (Kimura), with care to identify the ampulla and to exclude a second, distal atresia by passing a tube downstream. A web may be excised through a duodenotomy, taking care not to injure the ampulla, which often opens at the edge of the web. Duodenal atresia is not an immediate emergency, but it is not an elective condition either.`,
        },
        {
          title: `Jejunoileal atresia and meconium ileus`,
          content: `Jejunoileal atresia is thought to follow an intrauterine vascular accident and is classified into types I (membrane), II (fibrous cord), IIIa (gap with mesenteric defect), IIIb ("apple peel" or "Christmas tree" deformity around a single vessel) and IV (multiple atresias). At operation, the grossly dilated proximal bulbous segment, which has poor peristalsis, is resected or tapered, the patency of the distal bowel is confirmed by saline injection, and an end-to-oblique anastomosis is made. Bowel length should be measured and recorded.

Meconium ileus is obstruction of the terminal ileum by abnormally viscid meconium and is the earliest manifestation of **cystic fibrosis**, which is much less common in West African populations than in those of European ancestry. Uncomplicated meconium ileus can be relieved with a water-soluble contrast enema under fluoroscopy, with careful fluid replacement. Complicated cases (volvulus, perforation, meconium peritonitis or pseudocyst) need laparotomy.`,
        },
        {
          title: `Hirschsprung's disease and anorectal malformations`,
          content: `Hirschsprung's disease presents in the neonate with delayed passage of meconium, distension and bilious vomiting, and a rectal examination that releases a gush of gas and stool. The emergency is **Hirschsprung-associated enterocolitis**, with fever, explosive foul diarrhoea, distension and shock, which carries a significant mortality. Initial treatment is resuscitation, intravenous antibiotics including metronidazole and rectal washouts with warm saline; a levelling colostomy may be needed. Diagnosis is by rectal biopsy and definitive treatment by pull-through, as detailed in the separate library article.

Anorectal malformations are diagnosed by careful examination of the perineum of every newborn. The emergency decision in the first 24 hours is whether the baby needs a colostomy (most males without a perineal fistula and females with a cloaca or vestibular fistula in many centres) or can undergo primary perineal repair (perineal fistula). Waiting 16–24 hours before deciding allows meconium to appear on the perineum or in the urine and allows gas to reach the distal rectum for imaging.`,
        },
      ],
    },
    {
      title: `Necrotising Enterocolitis`,
      content: `Necrotising enterocolitis (NEC) is an inflammatory necrosis of the intestine, most often the terminal ileum and colon, and is the commonest gastrointestinal emergency of the neonatal unit. More than 90 per cent of cases occur in preterm infants, and the risk rises steeply with falling gestational age and birth weight. It typically presents in the second or third week of life, after enteral feeds have begun.

The pathogenesis is multifactorial: an immature intestinal barrier and immune response, abnormal bacterial colonisation, formula feeding, and intestinal hypoperfusion. **Exclusive human milk feeding** is the most effective preventive measure known, and probiotics are used in many units; local evidence and availability should guide their use. In term babies, NEC is associated with congenital heart disease, polycythaemia, perinatal asphyxia and exchange transfusion.`,
      subsections: [
        {
          title: `Clinical features and staging`,
          content: `Early signs are non-specific: feeding intolerance with increasing gastric aspirates, abdominal distension, bilious aspirates, temperature instability, apnoea and bradycardia, and lethargy. Bloody stools, abdominal wall erythema, a fixed loop on serial radiographs and a palpable mass indicate more advanced disease. Laboratory findings include a raised C-reactive protein, thrombocytopenia, metabolic acidosis and neutropenia; falling platelets, worsening acidosis and neutropenia in particular suggest severe or progressing disease.

The **modified Bell staging** (Walsh and Kliegman) guides management.

| Stage | Clinical | Radiological | Management |
|---|---|---|---|
| IA and IB (suspected) | Temperature instability, apnoea, feeding intolerance, mild distension; IB adds bright red blood per rectum | Normal or mild ileus | Stop feeds, decompress, antibiotics for about 3 days pending cultures |
| IIA (definite, mildly ill) | As above plus absent bowel sounds, with or without tenderness | Ileus, pneumatosis intestinalis | Medical treatment for 7–10 days |
| IIB (definite, moderately ill) | Plus mild acidosis, thrombocytopenia, definite tenderness, possible cellulitis or right lower quadrant mass | Pneumatosis plus portal venous gas, with or without ascites | Medical treatment for about 14 days |
| IIIA (advanced, bowel intact) | Hypotension, severe acidosis, DIC, neutropenia, peritonitis | As IIB plus definite ascites | Intensive support; operation if no improvement |
| IIIB (advanced, perforated) | As IIIA | Pneumoperitoneum | Operation |

**Pneumatosis intestinalis** (gas in the bowel wall, seen as bubbly or linear lucencies) is the radiological hallmark. A left lateral decubitus or cross-table lateral film is the best way to show free gas in a supine baby, and abdominal ultrasound in experienced hands can assess bowel wall perfusion, thickness and free fluid.`,
        },
        {
          title: `Medical and surgical management`,
          content: `Medical management consists of stopping enteral feeds, nasogastric decompression, intravenous fluids and parenteral nutrition where available, broad-spectrum intravenous antibiotics (a common combination is ampicillin, gentamicin and metronidazole, adjusted to local resistance patterns and neonatal formulary dosing), correction of acidosis, thrombocytopenia and coagulopathy, and serial clinical examination with abdominal radiographs every 6–12 hours in the acute phase.

The only absolute indication for operation is **pneumoperitoneum** (perforation). Relative indications include clinical deterioration despite maximal medical treatment, a fixed loop on serial films, abdominal wall erythema, a mass with persistent obstruction, and a positive paracentesis (brown fluid or bacteria on Gram stain).

Operative options are laparotomy with resection of necrotic bowel and stoma formation (or primary anastomosis in localised disease), a "clip and drop back" technique with second look in multifocal disease, and **primary peritoneal drainage** at the cotside. Peritoneal drainage was originally intended as a temporising measure in very small, unstable babies; the randomised trial by Moss and colleagues found no difference in survival between drainage and laparotomy for perforated NEC in very low birth weight infants. The later NICHD Neonatal Research Network trial in extremely low birth weight infants (Blakely and colleagues, 2021) found no overall difference in death or neurodevelopmental impairment, but its prespecified analysis suggested that initial laparotomy may be preferable when the preoperative diagnosis is NEC rather than isolated intestinal perforation. Practice therefore still varies between centres, and in a unit without neonatal anaesthesia a cotside drain may be the only feasible option. Late complications include **intestinal strictures** (most often in the colon, so a contrast enema is advisable before stoma closure or before resuming full feeds after medical treatment), short bowel syndrome and neurodevelopmental impairment.`,
        },
      ],
    },
    {
      title: `Infantile Hypertrophic Pyloric Stenosis`,
      content: `Infantile hypertrophic pyloric stenosis (IHPS) is acquired hypertrophy of the circular muscle of the pylorus, producing gastric outlet obstruction. It typically presents between **3 and 6 weeks of age** (range about 2–12 weeks), is four to five times more common in boys, and is more frequent in first-born infants and in children of affected parents. Early exposure to macrolide antibiotics, particularly erythromycin in the first two weeks of life, increases the risk. The condition is reported to be less common in African populations than in those of northern European ancestry, but it is seen regularly in Nigerian centres.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `The infant develops **non-bilious, projectile vomiting** that becomes progressively more forceful and frequent, and remains hungry and eager to feed again immediately after vomiting. Untreated, the baby becomes dehydrated, loses weight and may develop jaundice from unconjugated hyperbilirubinaemia. Vomitus may be streaked with altered blood from gastritis.

The diagnostic examination is a **test feed**: with the baby relaxed and feeding from the left side, visible gastric peristalsis is seen moving from left to right across the upper abdomen, and the hypertrophied pylorus (the "olive") is palpated deep in the right upper quadrant, lateral to the rectus muscle, just below the liver edge, best felt immediately after the baby has vomited. In experienced hands a palpable olive is diagnostic; when it is not felt, ultrasound is used.`,
        },
        {
          title: `Investigations and the metabolic picture`,
          content: `Ultrasound is the investigation of choice. Commonly used diagnostic thresholds are a **pyloric muscle thickness of 3 mm or more** and a **pyloric channel length of about 15–17 mm or more**, together with failure of the canal to open during the examination. An upper gastrointestinal contrast study (string sign, shoulder sign) is rarely necessary.

Prolonged vomiting of gastric contents loses hydrogen, chloride and water, producing a **hypochloraemic, hypokalaemic metabolic alkalosis**. The kidney initially excretes bicarbonate with sodium and potassium, producing an alkaline urine. As dehydration progresses, aldosterone drives sodium retention in exchange for potassium and hydrogen ions, producing the **paradoxical aciduria** of late disease, which worsens both the hypokalaemia and the alkalosis. Severe alkalosis depresses the respiratory drive and is dangerous under anaesthesia, causing postoperative apnoea.

| Measurement | Typical finding | Target before operation (common unit thresholds) |
|---|---|---|
| Chloride | Low | At least 100 mmol/L |
| Bicarbonate | High | Below about 28 mmol/L |
| Potassium | Low or low-normal | Normal range |
| Sodium | Normal or low | Normal range |
| Urine | Alkaline early, paradoxically acid late | Adequate output |

Exact thresholds differ between units, but all agree on the principle.`,
        },
        {
          title: `Preparation and pyloromyotomy`,
          content: `**IHPS is a medical emergency but not a surgical emergency.** The operation is never rushed; the alkalosis is corrected first. Management is:

1. Stop feeds and pass a nasogastric tube to empty the stomach, replacing aspirates with 0.9 per cent saline containing potassium chloride.
2. Correct dehydration with boluses of 0.9 per cent saline if shocked.
3. Give maintenance fluid containing sodium chloride, dextrose and potassium chloride (for example 0.9 per cent or 0.45 per cent saline with 5 or 10 per cent dextrose and potassium chloride, typically 10 mmol per 500 mL (20 mmol/L) once the baby passes urine, adjusted to the serum potassium), commonly at about 1.5 times maintenance. Peripheral potassium concentrations above 40 mmol/L should not be used in infants.
4. Recheck electrolytes every 6–12 hours and operate once chloride, bicarbonate and potassium are within target, usually within 24–48 hours.

The **Ramstedt pyloromyotomy** is performed through a right upper quadrant transverse, supraumbilical or periumbilical incision, or laparoscopically. The pylorus is delivered and a longitudinal incision made through the serosa and hypertrophied muscle along its avascular anterior surface, and the muscle is split with a blunt spreader until the mucosa bulges throughout the length of the tumour. The danger point is the **duodenal end**, where the muscle thins abruptly and the mucosa is easily perforated; a perforation is repaired and may need an omental patch or a fresh myotomy elsewhere on the pylorus. Feeds are usually restarted within a few hours. Some vomiting in the first day is common; persistent vomiting suggests incomplete myotomy.`,
        },
      ],
    },
    {
      title: `Intussusception`,
      content: `Intussusception is the invagination of one segment of bowel (the **intussusceptum**) into the adjacent distal segment (the **intussuscipiens**). It is the commonest cause of intestinal obstruction in infants beyond the neonatal period, with a peak between **5 and 9 months** and most cases under 2 years. Boys are affected more than girls.

In about 90 per cent of children the cause is **idiopathic**, with hypertrophied Peyer's patches in the terminal ileum (often after a viral infection, including adenovirus) acting as the lead point, and the commonest type is **ileocolic**. A **pathological lead point** becomes more likely in neonates and in children older than about 3–5 years; causes include Meckel's diverticulum, polyps, duplication cysts, lymphoma (especially Burkitt lymphoma, relevant in West Africa), Henoch–Schönlein purpura (often ileoileal) and cystic fibrosis. A small, historical increase in risk has been linked to the first-generation rotavirus vaccine; the current vaccines carry a very small increase in risk that is far outweighed by their benefit, and they are part of the Nigerian immunisation schedule.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `The classic picture is a previously healthy, well-nourished infant with sudden episodes of **colicky pain**, screaming, pallor and drawing up of the legs every 10–20 minutes, settling between attacks; **vomiting**, which becomes bilious as obstruction develops; and **redcurrant-jelly stool** of blood and mucus, which is a late sign of venous congestion and mucosal ischaemia. A **sausage-shaped mass** may be palpable, usually in the right upper quadrant or along the line of the transverse colon, with an empty right iliac fossa (Dance's sign). In advanced cases the apex may be felt on rectal examination or may prolapse through the anus. Lethargy or a floppy, pale infant can be the dominant feature and is easily mistaken for meningitis or gastroenteritis.

The full triad of pain, mass and redcurrant-jelly stool is present in only a minority of children, and waiting for the bloody stool causes delay. In Nigerian practice the problem is often presentation after several days, when gangrene, perforation and sepsis are common, and the condition is frequently misdiagnosed as dysentery or gastroenteritis at first contact.`,
        },
        {
          title: `Investigations`,
          content: `**Ultrasound** is the investigation of choice, with sensitivity and specificity close to 100 per cent in skilled hands. It shows a **target** (doughnut) sign in transverse section and a **pseudokidney** sign in longitudinal section, and can identify a lead point, free fluid, trapped fluid within the intussusception and absent blood flow, which suggest reduced likelihood of successful enema reduction.

Plain radiographs may show a soft tissue mass, absence of gas in the right iliac fossa, small bowel obstruction or free gas, and are mainly useful to exclude perforation before enema reduction. Blood tests assess dehydration, electrolytes and sepsis.`,
        },
        {
          title: `Non-operative reduction`,
          content: `After resuscitation (intravenous access, fluid bolus, nasogastric tube, antibiotics in many protocols) and with a surgeon informed and theatre available, the first-line treatment in a stable child is **enema reduction**.

- **Pneumatic (air) reduction** under fluoroscopy, with pressures usually kept below about 120 mmHg, is preferred in many centres; reported success rates are around 80–90 per cent in good centres.
- **Hydrostatic reduction** with saline under ultrasound guidance avoids ionising radiation and is well suited to units with good ultrasound but no fluoroscopy; barium is now largely abandoned because barium peritonitis after perforation is severe.
- Reduction is confirmed by free reflux of air or fluid into the terminal ileum and disappearance of the mass.
- If the first attempt is partial and the child remains stable, a **delayed repeat attempt** after 30 minutes to a few hours increases the overall success rate.

The main complication is **perforation** (under 1 per cent in most series), which with air enema can cause tension pneumoperitoneum needing immediate needle decompression. Recurrence occurs in about 10 per cent, most often within the first days, and is usually treated by repeat enema.

**Contraindications to enema reduction** are peritonitis, perforation (free gas), shock that does not respond to resuscitation and, in many protocols, a known pathological lead point. Long duration of symptoms, small bowel obstruction on radiograph and age outside the usual range reduce the success rate but are not absolute contraindications.`,
        },
        {
          title: `Operative management`,
          content: `Operation is indicated when enema reduction is contraindicated, has failed or is unavailable, and when a pathological lead point needs to be dealt with. Through a right transverse incision (or laparoscopically in suitable cases), the intussusception is reduced by **squeezing the apex back** from distal to proximal, never by pulling on the proximal bowel, which tears it. Viability is assessed after warming. Irreducible, gangrenous or perforated bowel, or a pathological lead point, requires resection and primary anastomosis in most children; a stoma is reserved for the very sick child with gross contamination. Many surgeons remove the appendix at the same time.

In many Nigerian reports, operative reduction and bowel resection remain more common than enema reduction, reflecting late presentation and limited access to image-guided reduction. Improving early recognition at primary care level and making ultrasound-guided hydrostatic reduction available are the most effective ways to change this.`,
        },
      ],
    },
    {
      title: `Incarcerated Inguinal Hernia and the Acute Scrotum`,
      content: `Inguinal hernia in children is almost always **indirect**, resulting from a patent processus vaginalis. It affects about 1–5 per cent of term infants and a much higher proportion of preterm infants, is commoner in boys, and is more often right-sided. Unlike umbilical hernia, which usually closes spontaneously, an inguinal hernia does not resolve and should be repaired. The risk of incarceration is highest in the first year of life, especially in preterm infants, and in girls the ovary may be the incarcerated organ.`,
      subsections: [
        {
          title: `Incarcerated inguinal hernia`,
          content: `The child presents with an irritable, tender, irreducible lump in the groin that may extend into the scrotum, with or without vomiting and distension. The differential diagnosis includes an encysted hydrocele of the cord, testicular torsion (especially of an undescended testis), inguinal lymphadenitis and an abscess.

Management of an incarcerated hernia in a child without signs of strangulation:

1. Give analgesia and, where safe, sedation; nurse the child in a slight head-down position so that the hernia may reduce spontaneously.
2. Attempt **gentle taxis** after an hour or so if spontaneous reduction has not occurred, using steady pressure with one hand while the other guides the contents through the external ring. Most incarcerated hernias in children can be reduced this way.
3. After successful reduction, admit and observe, and repair the hernia within 24–72 hours, once tissue oedema has settled, because the risk of re-incarceration is high.
4. If reduction fails, or there are signs of strangulation (systemic toxicity, erythema, blood per rectum, peritonitis, obstruction on radiograph), operate urgently.

At operation, the hernia is approached through the groin; the sac is opened, the contents inspected and returned, and a **herniotomy** (high ligation of the sac at the internal ring) performed, without any repair of the posterior wall. The oedematous, friable sac in an incarcerated hernia must be handled carefully, and the vas and testicular vessels protected. Testicular infarction is a recognised complication of incarceration, as compression of the cord vessels can cause atrophy even after reduction.`,
        },
        {
          title: `Testicular torsion and the acute scrotum`,
          content: `Torsion of the spermatic cord is a surgical emergency in which salvage of the testis depends on time. It has two peaks, in the neonatal period (extravaginal torsion, often antenatal and rarely salvageable) and in adolescence (intravaginal torsion associated with the "bell-clapper" deformity). Salvage rates are high when detorsion is achieved within about **6 hours** of the onset of pain and fall steeply after 12–24 hours.

| Condition | Typical age | Onset | Key findings |
|---|---|---|---|
| Testicular torsion | Neonate; peak in adolescence | Sudden severe pain, often with vomiting | High-riding, horizontal, exquisitely tender testis; absent cremasteric reflex |
| Torsion of a testicular appendage | Pre-pubertal, about 7–12 years | Gradual | Tenderness localised to upper pole; "blue dot" sign; cremasteric reflex usually present |
| Epididymo-orchitis | Infants with urinary tract anomalies; sexually active adolescents | Gradual, with fever and urinary symptoms | Tender epididymis, pyuria |
| Idiopathic scrotal oedema | Pre-school child | Gradual | Painless or mildly painful oedema and erythema extending to the perineum; testis non-tender |
| Incarcerated inguinal hernia | Infant | Variable | Swelling extends to the external ring; cannot get above it |

When torsion is suspected clinically, **exploration should not be delayed for ultrasound**. Doppler ultrasound is useful only when the diagnosis is genuinely uncertain and it can be performed immediately, and a normal study does not exclude intermittent or partial torsion. At exploration through a scrotal incision, the cord is untwisted and the testis wrapped in warm swabs; a viable testis is fixed, and a clearly necrotic testis is removed. The **contralateral testis is always fixed** at the same operation, because the predisposing anatomy is usually bilateral.`,
        },
      ],
    },
    {
      title: `Acute Abdomen in the Older Child: Appendicitis and Typhoid Perforation`,
      content: `Beyond infancy, the commonest surgical cause of acute abdominal pain in children is **acute appendicitis**, and in Nigeria and other endemic areas **typhoid intestinal perforation** is a leading cause of generalised peritonitis in school-age children. Other causes include intussusception, complications of Meckel's diverticulum, adhesive obstruction, ovarian torsion, primary peritonitis and, importantly, medical conditions that mimic an acute abdomen: lower lobe pneumonia, mesenteric adenitis, urinary tract infection, diabetic ketoacidosis, Henoch–Schönlein purpura, sickle cell vaso-occlusive crisis and gastroenteritis.`,
      subsections: [
        {
          title: `Appendicitis in children`,
          content: `Appendicitis is uncommon under 5 years of age, but when it occurs in young children it is frequently perforated at diagnosis, because the history is unreliable, the omentum is short and poorly developed, and the diagnosis is not considered. The typical sequence of periumbilical pain shifting to the right iliac fossa, anorexia, vomiting and low-grade fever is less reliable the younger the child.

Scoring systems help structure assessment and guide imaging. The **Paediatric Appendicitis Score** (Samuel) and the **Alvarado score** are the most widely used; a low score makes appendicitis unlikely and supports observation, while an intermediate score supports imaging, and a high score supports surgical referral. Ultrasound is the first-line imaging test in children, showing a non-compressible appendix with a diameter above about 6 mm, an appendicolith, periappendiceal fluid or an abscess. Computed tomography is reserved for selected cases because of the radiation dose. Repeated examination by the same senior clinician over several hours remains one of the most valuable diagnostic tools.

Management is appendicectomy, open or laparoscopic, with antibiotics. Perforated appendicitis requires intravenous antibiotics, thorough peritoneal toilet and postoperative antibiotics for several days; an established appendix mass or abscess in a stable child may be treated with antibiotics and percutaneous drainage, followed by interval appendicectomy in selected cases. Non-operative antibiotic treatment of uncomplicated appendicitis has been studied in children and is used in some centres, but it carries a recurrence risk and is not yet the standard in most units.`,
        },
        {
          title: `Typhoid intestinal perforation`,
          content: `Typhoid fever, caused by Salmonella enterica serovar Typhi, remains endemic in Nigeria, and intestinal perforation is its most serious surgical complication. Perforation results from necrosis of hypertrophied Peyer's patches in the **antimesenteric border of the terminal ileum**, typically in the second or third week of illness. Children are frequently affected, and the condition carries substantial mortality and morbidity in published West African series, much of it from late presentation, sepsis and surgical site infection.

The typical history is fever for one to several weeks, often already treated with various antibiotics and antimalarials, followed by sudden worsening abdominal pain, distension and vomiting. The child is toxic, dehydrated and frequently malnourished and anaemic, with generalised peritonitis. Free gas under the diaphragm on an erect chest or lateral decubitus radiograph supports the diagnosis but is absent in a significant minority of cases; the diagnosis is clinical. The Widal test is unreliable and should not delay operation; blood culture should be sent before antibiotics are changed.

Management principles are:

1. Vigorous resuscitation with intravenous crystalloid, correction of electrolytes, nasogastric decompression, urinary catheter, and blood transfusion for severe anaemia.
2. Intravenous antibiotics active against Salmonella Typhi and enteric anaerobes, chosen in light of local resistance (third-generation cephalosporins such as ceftriaxone with metronidazole are widely used; fluoroquinolone resistance is widespread, and extensively drug-resistant typhoid reported from South Asia needs a carbapenem or azithromycin, so blood culture sensitivities should guide later changes).
3. **Laparotomy as soon as resuscitation is adequate**, not delayed for complete normalisation, because continued peritoneal soiling worsens sepsis.
4. At operation: thorough exploration of the whole small bowel (perforations are often multiple, and impending perforations should be sought), then closure of a single perforation after excising its edges, or **segmental resection with anastomosis** for multiple or closely clustered perforations; ileostomy or ileotransverse anastomosis for a very sick child with gross contamination and friable bowel. Copious peritoneal lavage with warm saline follows.
5. Delayed primary or secondary closure of the skin is often advised because surgical site infection is very common.

Complications include wound infection, wound dehiscence, residual intra-abdominal abscess, faecal fistula and recurrent perforation. Prevention by safe water, sanitation and typhoid conjugate vaccination is the long-term answer.`,
        },
        {
          title: `Ingested foreign bodies and button batteries`,
          content: `Most ingested foreign bodies in children (coins, small toys) pass spontaneously once they reach the stomach. Two groups need urgent action:

- **Button batteries** lodged in the oesophagus generate an electrical current and alkali that cause liquefactive necrosis within about 2 hours, leading to perforation, tracheo-oesophageal fistula and fatal aorto-oesophageal fistula. Any child with a possible button battery ingestion needs an immediate radiograph; the battery shows a double-ring or halo sign on the frontal view and a step-off on the lateral. An oesophageal battery must be removed endoscopically as an emergency. Honey (from 1 year of age) or sucralfate given before removal has been recommended by some guidelines to reduce injury when removal is delayed.
- **Multiple magnets**, or a magnet with another metal object, can attract across bowel walls, causing pressure necrosis, fistulation and perforation, and need early surgical or endoscopic referral.

Sharp objects, long objects and any foreign body causing obstruction or symptoms also need removal.`,
        },
        {
          title: `Meckel's diverticulum and ovarian torsion`,
          content: `**Meckel's diverticulum** is the persistent proximal end of the vitellointestinal duct, a true diverticulum on the antimesenteric border of the ileum. The traditional "rule of twos" (about 2 per cent of the population, about 2 feet (60 cm) from the ileocaecal valve, about 2 inches long, symptoms often before 2 years of age) is an approximation useful for examinations. Most are silent; complications present as emergencies:

1. **Painless rectal bleeding**, often brisk and maroon, in a toddler, from ulceration of the adjacent ileal mucosa by acid secreted from ectopic gastric mucosa. After resuscitation and transfusion, a technetium-99m pertechnetate scan detects the gastric mucosa, but a negative scan does not exclude the diagnosis and laparoscopy is appropriate when suspicion is high.
2. **Obstruction**, from intussusception with the diverticulum as lead point, or from volvulus or internal herniation around a band running to the umbilicus.
3. **Meckel's diverticulitis or perforation**, clinically indistinguishable from appendicitis; when a normal appendix is found at operation, the terminal ileum should be inspected for a diverticulum.

Treatment of a symptomatic diverticulum is resection, either diverticulectomy or a short segmental ileal resection with anastomosis; segmental resection is preferred for bleeding, because the ulcer lies in the adjacent ileum.

**Ovarian torsion** occurs at any age from the neonate to the adolescent, often in an ovary enlarged by a cyst or a mature teratoma, but sometimes in a normal ovary. The girl has sudden lower abdominal pain with vomiting and may be misdiagnosed as appendicitis. Ultrasound shows an enlarged, oedematous ovary, often with peripheral follicles and free fluid; Doppler flow may be preserved and does not exclude torsion. Management is urgent laparoscopy or laparotomy with **detorsion and preservation of the ovary, even when it looks dark**, because most such ovaries recover function; cystectomy is performed at the same time or later, and oophorectomy is reserved for a frankly necrotic, disintegrating ovary.`,
        },
      ],
    },
    {
      title: `Perioperative Care and Anaesthesia`,
      content: `Good surgery in children fails without good perioperative care. The operating team should plan for the particular hazards of the child: hypothermia, hypoglycaemia, fluid overload or depletion, airway difficulties, and pain that is under-recognised and under-treated.`,
      subsections: [
        {
          title: `Before theatre`,
          content: `The child should be resuscitated to a stable circulation and adequate urine output, with electrolytes and glucose corrected where time allows. For planned or semi-urgent operations, fasting times should be as short as safely possible: the 2022 European paediatric guideline recommends 6 hours for solid food, 4 hours for formula and other non-human milk, 3 hours for breast milk and 1 hour for clear fluids, although some units still use the older 6–4–2 rule. Any child fasted longer needs intravenous dextrose-containing fluid. A child with intestinal obstruction or peritonitis has a full stomach whatever the fasting time: the nasogastric tube is aspirated before induction and a rapid sequence induction is used. Consent must be obtained from a parent or guardian with a clear explanation of the operation, alternatives, risks and the possibility of a stoma or resection. In a life-threatening emergency where a guardian cannot be found, treatment in the child's best interests should not be delayed, and the reasons should be documented.

The WHO Surgical Safety Checklist should be used for every case; it was associated with lower mortality in the Global PaedSurg study.`,
        },
        {
          title: `Pain and postoperative monitoring`,
          content: `Analgesia should be multimodal. Paracetamol (orally, rectally or intravenously, with weight- and age-adjusted dosing that is lower in neonates), non-steroidal anti-inflammatory drugs in children beyond early infancy where not contraindicated, local anaesthetic wound infiltration, caudal or other regional blocks, and opioids titrated to effect with appropriate monitoring are the mainstays. Neonates and former preterm infants have an increased risk of postoperative apnoea after general anaesthesia and opioids, and need apnoea and saturation monitoring after surgery.

Postoperative fluid balance should be documented hourly in the sick child, including nasogastric losses, drains and urine output, and electrolytes checked at least daily. Early enteral feeding with breast milk is encouraged as soon as gut function allows.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the global burden of paediatric surgical emergencies falls on countries like Nigeria, where the number of paediatric surgeons is small relative to the child population and most are concentrated in teaching hospitals. Every surgeon and every general practitioner in such a system will be the first doctor to see many of these children, so the most important skills are often recognition, resuscitation and safe referral rather than complex surgery.`,
      subsections: [
        {
          title: `Practical adaptations that save lives`,
          content: `- **Antenatal recognition**: polyhydramnios and abnormal scans should trigger delivery in, or early referral to, a hospital with paediatric surgery.
- **Kangaroo care** for thermal protection during transfer and on the ward.
- **Improvised silos** for gastroschisis, and paint-and-wait for giant exomphalos where intensive care is unavailable.
- **Ultrasound-guided hydrostatic reduction** of intussusception, which needs only an ultrasound machine, saline and a trained team.
- **Peripheral parenteral nutrition** or early trophic breast milk feeds where central parenteral nutrition is unavailable.
- **Staged surgery**: for example, a colostomy for an anorectal malformation or Hirschsprung's disease in a sick baby, with definitive repair later when the child and the service are ready.
- **Ketamine-based or regional anaesthesia** delivered by trained staff where paediatric anaesthetists are scarce, following national safety standards.
- **Audit and morbidity meetings** to identify avoidable delays and act on them.`,
        },
        {
          title: `Communicating with families`,
          content: `Parents of a child with a congenital anomaly often face stigma, financial hardship and a long period of hospital care. Clear explanation that the anomaly is not the result of anything the mother did, realistic discussion of prognosis, early involvement of social welfare services, and the support of other parents all improve adherence to treatment and follow-up. Where survival is unlikely (for example, a very preterm baby with perforated NEC and no ventilator, or severe CDH without ventilation), honest discussion and appropriate palliative care are part of good surgical practice, not a failure of it.`,
        },
        {
          title: `Prognosis at a glance`,
          content: `| Condition | Outlook with timely care | Main determinants of a poor outcome |
|---|---|---|
| Oesophageal atresia | Excellent in Spitz group I in well-resourced centres | Prematurity, cardiac disease, aspiration pneumonia, late presentation |
| Congenital diaphragmatic hernia | Depends on degree of pulmonary hypoplasia | Pulmonary hypoplasia, pulmonary hypertension, liver herniation |
| Gastroschisis | Very good with parenteral nutrition and neonatal care | Sepsis, absence of parenteral nutrition, complex gastroschisis |
| Malrotation with volvulus | Excellent if operated before infarction | Delay leading to midgut infarction and short bowel |
| Necrotising enterocolitis | Variable; worse with perforation and extreme prematurity | Low gestational age, extensive necrosis, short bowel |
| Pyloric stenosis | Excellent | Inadequate preoperative correction, mucosal perforation |
| Intussusception | Excellent when reduced early | Late presentation, gangrene, perforation |
| Typhoid perforation | Significant mortality in reported series | Delay to surgery, multiple perforations, sepsis, malnutrition |`,
        },
      ],
    },
  ],

  keyPoints: [
    `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise; a well-looking baby with a soft abdomen does not exclude it.`,
    `Neonates become hypothermic and hypoglycaemic rapidly; warmth, glucose monitoring and dextrose-containing fluids are part of every resuscitation.`,
    `Tachycardia and prolonged capillary refill precede hypotension in children; low blood pressure is a late, pre-arrest sign.`,
    `Fluid boluses for surgical shock in children are commonly 10 mL/kg of isotonic crystalloid, repeated after reassessment, and postoperative maintenance should use isotonic fluid to prevent hyponatraemia.`,
    `In oesophageal atresia a firm tube stops at about 10 cm; gas in the stomach indicates a distal fistula, and echocardiography is required before repair.`,
    `In congenital diaphragmatic hernia, avoid bag and mask ventilation, use gentle ventilation, and repair the diaphragm only after physiological stabilisation.`,
    `Gastroschisis lies to the right of the cord without a sac and has few associated anomalies; exomphalos is central with a sac and frequent cardiac and chromosomal anomalies.`,
    `Double bubble without distal gas indicates duodenal atresia; distal gas with a double bubble demands an urgent contrast study to exclude volvulus.`,
    `Pneumoperitoneum is the only absolute indication for operation in necrotising enterocolitis; pneumatosis intestinalis is its radiological hallmark.`,
    `Pyloric stenosis causes hypochloraemic, hypokalaemic metabolic alkalosis with late paradoxical aciduria; correct it before pyloromyotomy, which is never an emergency operation.`,
    `Ultrasound is the investigation of choice for intussusception, and enema reduction is first-line unless there is peritonitis, perforation or uncorrected shock.`,
    `Paediatric inguinal hernias are indirect, do not resolve and should be repaired soon after reduction of an incarceration; herniotomy alone is sufficient.`,
    `Suspected testicular torsion is explored without waiting for imaging, and the opposite testis is always fixed.`,
    `Typhoid ileal perforation is a common cause of paediatric peritonitis in Nigeria; resuscitate, give appropriate antibiotics and operate promptly, examining the whole small bowel.`,
  ],

  examTips: [
    `In a short case or OSCE on a neonate, always say you would examine the perineum, the spine, the hernial orifices and the femoral pulses, and pass a nasogastric tube: these simple acts uncover anorectal malformations, VACTERL anomalies and oesophageal atresia.`,
    `Be ready to draw and explain the Gross classification of oesophageal atresia, the modified Bell staging of NEC and the comparison table of gastroschisis and exomphalos; these appear repeatedly in WACS and NPMCN papers.`,
    `For pyloric stenosis, examiners expect you to explain paradoxical aciduria step by step and to state your electrolyte targets before operation.`,
    `When describing the Ladd's procedure, list the steps in order and explain why appendicectomy is performed.`,
    `For intussusception, list both the contraindications to enema reduction and the features that predict failure, and distinguish them clearly.`,
    `In viva questions on typhoid perforation, emphasise the site (antimesenteric border of terminal ileum), timing (second to third week of illness), the need to inspect the entire small bowel and the high surgical site infection rate.`,
    `When asked about prognosis, quote the Spitz classification for oesophageal atresia and the determinants of outcome in CDH, and add the local reality of late presentation and limited intensive care.`,
  ],

  clinicalPearls: [
    `A baby who vomits green and then seems better is the most dangerous patient on the ward: volvulus can be infarcting the midgut while the abdomen is still soft.`,
    `Always look at the vomit yourself; mothers and nurses frequently describe yellow vomit as green and green vomit as "milk".`,
    `In pyloric stenosis, the olive is easiest to feel immediately after the baby has vomited, when the stomach is empty and the abdominal wall is relaxed.`,
    `A lethargic, pale infant with no obvious cause may have intussusception even without colic or blood; ultrasound is quick and decisive.`,
    `When reducing an intussusception at operation, push the apex back from below like squeezing toothpaste; never pull the proximal bowel.`,
    `In gastroschisis, a darkening bowel during transfer usually means a kinked mesentery; reposition the bowel in the midline and turn the baby on to its side.`,
    `In CDH, a nasogastric tube that curls into the chest on the radiograph confirms the diagnosis and distinguishes it from a cystic lung lesion.`,
    `A child with typhoid perforation who is said to be improving on antibiotics but has a distending, silent abdomen has a perforation until proven otherwise.`,
    `An irreducible groin lump in an infant girl may contain an ovary, which can tort and infarct; repair it urgently on the next available list rather than electively.`,
  ],

  commonMistakes: [
    `Waiting for abdominal distension or bloody stools before investigating bilious vomiting in a neonate, by which time the midgut may be dead.`,
    `Taking an infant with pyloric stenosis to theatre before the alkalosis is corrected, risking postoperative apnoea and arrhythmia.`,
    `Using hypotonic maintenance fluids in postoperative children, which can cause severe hyponatraemia and cerebral oedema.`,
    `Giving bag and mask ventilation to a baby with congenital diaphragmatic hernia, which distends the herniated bowel and worsens respiratory failure.`,
    `Diagnosing gastroenteritis or dysentery in an infant with vomiting and blood-stained stool without considering intussusception.`,
    `Sending a boy with suspected testicular torsion for ultrasound and losing hours of testicular viability.`,
    `Pulling on the proximal bowel to reduce an intussusception at laparotomy, causing serosal tears and perforation.`,
    `Closing only the obvious perforation in typhoid peritonitis without running the whole small bowel to find further perforations and impending perforations.`,
    `Wrapping exposed bowel in gastroschisis with wet gauze, which cools the baby rapidly.`,
    `Discharging an infant after reduction of an incarcerated hernia without arranging early herniotomy.`,
  ],

  references: [
    `Holcomb GW III, Murphy JP, St Peter SD, editors. Holcomb and Ashcraft's Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020.`,
    `Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, editors. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on paediatric surgery.`,
    `Snoek KG, Reiss IK, Greenough A, et al. Standardized postnatal management of infants with congenital diaphragmatic hernia in Europe: the CDH EURO Consortium consensus, 2015 update. Neonatology. 2016;110(1):66–74.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST trial). N Engl J Med. 2011;364(26):2483–2495.`,
    `Blakely ML, Tyson JE, Lally KP, et al. Initial laparotomy versus peritoneal drainage in extremely low birthweight infants with surgical necrotising enterocolitis or isolated intestinal perforation: a multicentre, randomised, controlled trial. Lancet. 2021;397.`,
    `Global PaedSurg Research Collaboration. Mortality from gastrointestinal congenital anomalies at 264 hospitals in 74 low-income, middle-income, and high-income countries: a multicentre, international, prospective cohort study. Lancet. 2021;398(10297):325–339.`,
    `Bell MJ, Ternberg JL, Feigin RD, Keating JP, Marshall R, Barton L, et al. Neonatal necrotizing enterocolitis: therapeutic decisions based upon clinical staging. Ann Surg. 1978;187(1):1–7.`,
    `Walsh MC, Kliegman RM. Necrotizing enterocolitis: treatment based on staging criteria. Pediatr Clin North Am. 1986;33(1):179–201.`,
    `Moss RL, Dimmitt RA, Barnhart DC, Sylvester KG, Brown RL, Powell DM, et al. Laparotomy versus peritoneal drainage for necrotizing enterocolitis and perforation. N Engl J Med. 2006;354(21):2225–2234.`,
    `Spitz L, Kiely EM, Morecroft JA, Drake DP. Oesophageal atresia: at-risk groups for the 1990s. J Pediatr Surg. 1994;29(6):723–725.`,
    `Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(5):823–832.`,
    `Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877–881.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital (NG29). London: NICE; 2015, updated 2020.`,
    `Advanced Life Support Group. Advanced Paediatric Life Support: A Practical Approach to Emergencies. 6th ed. Chichester: Wiley-Blackwell; 2016.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 36-hour-old term girl has vomited bright green fluid three times. She is feeding eagerly between vomits, is pink and warm, and her abdomen is soft and not distended. She passed meconium at 12 hours. Observations are normal. What is the most appropriate next step after passing a nasogastric tube and starting intravenous fluids?`,
      options: [
        `Observe on the ward and restart feeds if no further vomiting in 12 hours`,
        `Arrange an urgent upper gastrointestinal contrast study`,
        `Request a contrast enema`,
        `Perform a suction rectal biopsy`,
        `Change to a hydrolysed formula feed`,
      ],
      correctAnswer: 1,
      explanation: `Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise, and the well baby with a soft abdomen is the classic trap. In a stable baby the urgent upper GI contrast study defines the duodenojejunal flexure position and shows volvulus. Observation risks midgut infarction. A contrast enema evaluates distal obstruction and the caecal position is unreliable. Rectal biopsy addresses Hirschsprung's disease, unlikely with normal meconium passage. Formula change treats a non-surgical cause and wastes critical time.`,
    },
    {
      id: 'q2',
      question: `A 2.8 kg baby boy is noted to be drooling frothy saliva and chokes with his first feed. A 10 Fr radio-opaque tube stops 10 cm from the gums. The radiograph shows the tube coiled in the upper chest and a completely gasless abdomen. Which anatomical variant is most likely?`,
      options: [
        `Oesophageal atresia with distal tracheo-oesophageal fistula`,
        `H-type tracheo-oesophageal fistula without atresia`,
        `Oesophageal atresia with proximal and distal fistulas`,
        `Pure oesophageal atresia without fistula`,
        `Congenital oesophageal stenosis`,
      ],
      correctAnswer: 3,
      explanation: `A gasless abdomen means air cannot reach the stomach, so there is no distal fistula: pure atresia (Gross type A), or a proximal fistula only, which is rare. Type A is usually long-gap and often needs delayed repair. The commonest variant, OA with distal TOF (type C), shows gas in the stomach, as would the double fistula type D. An H-type fistula has a continuous oesophagus so the tube would pass to the stomach. Congenital stenosis rarely stops a tube so abruptly and presents later.`,
    },
    {
      id: 'q3',
      question: `A term baby is born at a general hospital with severe respiratory distress and cyanosis. The abdomen is scaphoid, heart sounds are best heard on the right and breath sounds are absent on the left. Saturations are 70 per cent in air. What is the most appropriate immediate action?`,
      options: [
        `Endotracheal intubation, nasogastric decompression and gentle ventilation`,
        `Bag and mask ventilation with 100 per cent oxygen until saturations rise`,
        `Insertion of a left intercostal chest drain`,
        `Immediate laparotomy to reduce the hernia`,
        `Continuous positive airway pressure by nasal prongs`,
      ],
      correctAnswer: 0,
      explanation: `This is a left Bochdalek CDH. Immediate intubation avoids inflating the stomach and herniated bowel, which bag and mask ventilation and nasal CPAP both do, further compressing the hypoplastic lungs. A nasogastric tube decompresses the herniated viscera, and gentle ventilation with permissive hypercapnia limits barotrauma. A chest drain inserted into what is in fact bowel will cause a perforation. Surgical repair is deferred until the baby is physiologically stable, because the problem is pulmonary hypoplasia and hypertension, not the defect itself.`,
    },
    {
      id: 'q4',
      question: `A baby born at home to an 18-year-old mother arrives 6 hours after birth with loops of thickened, matted bowel protruding through a 3 cm defect to the right of a normal umbilical cord. There is no covering membrane. While awaiting theatre, which measure is most important to prevent bowel ischaemia?`,
      options: [
        `Covering the bowel with saline-soaked gauze swabs`,
        `Immediate manual reduction of the bowel at the bedside without anaesthesia`,
        `Nursing the baby prone so that the bowel rests on the mattress`,
        `Giving intravenous albumin before any other fluid`,
        `Supporting the bowel centrally and lying the baby on the side to avoid kinking the mesentery`,
      ],
      correctAnswer: 4,
      explanation: `In gastroschisis the small defect can kink the mesenteric vessels if bowel falls to one side; central support with the baby lying on its side, wrapped in cling film, preserves perfusion. Saline gauze cools the baby and dries out, so it is avoided. Forced reduction without assessment can raise intra-abdominal pressure dangerously and is not done crudely at the bedside. Prone positioning compresses the bowel. Fluid losses are large, but crystalloid with dextrose comes first and albumin does not address mesenteric kinking.`,
    },
    {
      id: 'q5',
      question: `A newborn has a 7 cm central abdominal wall defect covered by an intact translucent sac containing liver and bowel. He is otherwise stable, with normal breathing. Echocardiography is awaited. Which is the most appropriate initial plan in a centre without neonatal intensive care?`,
      options: [
        `Emergency primary fascial closure on the first day`,
        `Placement of a spring-loaded silo and staged reduction over a week`,
        `Daily topical escharotic dressing of the sac with delayed repair of the ventral hernia`,
        `Excision of the sac and skin flap closure`,
        `Immediate transfer for fetal-style tracheal occlusion`,
      ],
      correctAnswer: 2,
      explanation: `A giant exomphalos with liver and an intact sac is not an emergency. "Paint and wait" with silver sulfadiazine or povidone iodine lets the sac epithelialise, and the ventral hernia is repaired later, avoiding a dangerous rise in intra-abdominal pressure. This is particularly suitable without intensive care. Primary closure of a giant defect risks respiratory and circulatory compromise. Silos are mainly used for gastroschisis. Excising the sac removes protection. Tracheal occlusion is a fetal therapy for diaphragmatic hernia, not exomphalos.`,
    },
    {
      id: 'q6',
      question: `A 3-day-old baby with features of trisomy 21 vomits bile with each feed. The abdomen is not distended. The plain radiograph shows a double bubble and no gas beyond it. Echocardiography reveals an atrioventricular septal defect that is haemodynamically stable. What is the definitive operation?`,
      options: [
        `Diamond-shaped duodenoduodenostomy`,
        `Gastrojejunostomy`,
        `Ladd's procedure alone`,
        `Division of an annular pancreas`,
        `Ramstedt pyloromyotomy`,
      ],
      correctAnswer: 0,
      explanation: `Double bubble without distal gas in a baby with Down syndrome indicates duodenal atresia, and the operation of choice is a diamond-shaped duodenoduodenostomy that bypasses the obstruction while preserving the ampulla. Gastrojejunostomy is associated with blind-loop problems and marginal ulceration. Ladd's procedure treats malrotation, which typically shows some distal gas. An annular pancreas is bypassed, never divided, because division causes fistula and pancreatitis and does not relieve the intrinsic duodenal stenosis that accompanies it. Pyloromyotomy treats non-bilious pyloric obstruction.`,
    },
    {
      id: 'q7',
      question: `A 10-day-old baby is brought in with bilious vomiting for 8 hours, dark blood per rectum, a tense, tender abdomen and capillary refill of 5 seconds. He was well until yesterday. After starting resuscitation, what is the most appropriate next step?`,
      options: [
        `Upper gastrointestinal contrast study to confirm the diagnosis`,
        `Doppler ultrasound of the mesenteric vessels`,
        `Laparotomy as soon as possible during resuscitation`,
        `Conservative management with antibiotics and serial radiographs`,
        `Water-soluble contrast enema`,
      ],
      correctAnswer: 2,
      explanation: `A previously well neonate with bilious vomiting, rectal bleeding, shock and peritonism has midgut volvulus with ischaemia until proven otherwise. Imaging wastes minutes that determine how much bowel survives, so he should go to theatre while resuscitation continues, for detorsion and a Ladd's procedure. Contrast studies and Doppler are appropriate only in the stable baby. Conservative management suits suspected NEC, which is far less likely in a well term baby on day ten. A contrast enema does not exclude volvulus.`,
    },
    {
      id: 'q8',
      question: `A 28-week preterm infant on day 14 of enteral feeds develops abdominal distension, bilious aspirates and blood-stained stools. She is on CPAP with stable blood pressure. The radiograph shows pneumatosis intestinalis and portal venous gas, with no free gas. Platelets are 90 × 10⁹/L. According to the modified Bell staging, what is the appropriate management?`,
      options: [
        `Primary peritoneal drainage`,
        `Laparotomy and resection of affected bowel`,
        `Continue feeds at a reduced volume`,
        `Rectal washouts and a contrast enema`,
        `Stop feeds, gastric decompression, intravenous antibiotics and serial review`,
      ],
      correctAnswer: 4,
      explanation: `Pneumatosis with portal venous gas, thrombocytopenia and no pneumoperitoneum in a baby who is not in shock is Bell stage IIB, managed medically: stop feeds, decompress, give broad-spectrum antibiotics for about 14 days and examine and X-ray serially. Peritoneal drainage and laparotomy are reserved for perforation or failure of medical treatment. Continuing feeds worsens NEC. Rectal washouts treat Hirschsprung's disease, and contrast enema is risky in acute NEC; it is used later to look for strictures.`,
    },
    {
      id: 'q9',
      question: `A 5-week-old first-born boy has had projectile, non-bilious vomiting for 6 days and is hungry after each vomit. He is moderately dehydrated. Serum results: sodium 132, potassium 2.9, chloride 84, bicarbonate 34 mmol/L. An olive is palpable. What is the most appropriate management?`,
      options: [
        `Pyloromyotomy on the next available emergency list tonight`,
        `Intravenous saline with dextrose and potassium, then pyloromyotomy once electrolytes are corrected`,
        `Intravenous 0.45 per cent saline without potassium until he passes urine, then pyloromyotomy`,
        `Oral rehydration solution and thickened feeds`,
        `Endoscopic balloon dilatation of the pylorus`,
      ],
      correctAnswer: 1,
      explanation: `Pyloric stenosis with hypochloraemic, hypokalaemic alkalosis needs correction before operation: chloride at least about 100 mmol/L, bicarbonate below about 28 mmol/L and normal potassium. Operating tonight risks postoperative apnoea from alkalosis. Potassium is withheld only until urine output is confirmed, then added; continuing a hypotonic fluid without potassium will not correct the deficit. Oral rehydration and thickened feeds fail because the outlet is obstructed. Balloon dilatation is not effective for hypertrophic muscle; pyloromyotomy is the standard.`,
    },
    {
      id: 'q10',
      question: `In the infant in the previous question, the urine is found to be acidic despite a serum bicarbonate of 34 mmol/L. Which mechanism best explains this paradoxical aciduria?`,
      options: [
        `Loss of bicarbonate in the vomitus`,
        `Hypercapnia from compensatory hypoventilation`,
        `Lactic acidosis from tissue hypoperfusion`,
        `Renal sodium retention under aldosterone in exchange for potassium and hydrogen ions`,
        `Hyperchloraemia causing bicarbonate excretion`,
      ],
      correctAnswer: 3,
      explanation: `As dehydration worsens, aldosterone drives distal sodium reabsorption; with potassium depleted, hydrogen ions are excreted in exchange, producing acid urine despite systemic alkalosis. Chloride deficiency also limits bicarbonate excretion. Vomitus contains hydrochloric acid, not bicarbonate. Compensatory hypoventilation retains carbon dioxide but does not acidify the urine. Lactic acidosis would lower serum bicarbonate. The patient is hypochloraemic, not hyperchloraemic; correcting chloride is what allows the kidney to excrete bicarbonate again.`,
    },
    {
      id: 'q11',
      question: `A 7-month-old boy has had episodes of screaming with pallor every 15 minutes for 18 hours, with vomiting. Ultrasound shows a target sign in the right upper quadrant with preserved blood flow. He is alert, with normal capillary refill after a fluid bolus, and the abdomen is soft without peritonism. Plain films show no free gas. What is the most appropriate treatment?`,
      options: [
        `Laparotomy and manual reduction`,
        `Laparoscopic reduction`,
        `Observation for spontaneous reduction`,
        `Image-guided pneumatic or hydrostatic enema reduction`,
        `Barium enema reduction under fluoroscopy`,
      ],
      correctAnswer: 3,
      explanation: `In a stable child with ileocolic intussusception and no peritonitis or perforation, enema reduction by air or saline is first-line and succeeds in most cases, with surgeons on standby. Laparotomy or laparoscopy is for failed reduction or contraindications. Spontaneous reduction occurs occasionally, mainly with small-bowel intussusceptions, but observation alone in symptomatic ileocolic disease risks ischaemia. Barium has been abandoned because barium peritonitis after perforation is severe; water-soluble or air media are used instead.`,
    },
    {
      id: 'q12',
      question: `A 9-month-old girl presents to a Nigerian teaching hospital on the fifth day of illness with intussusception. She is febrile, with a heart rate of 190 per minute despite 30 mL/kg of fluid, a tender distended abdomen and guarding. Which feature here is an absolute contraindication to enema reduction?`,
      options: [
        `Peritonitis`,
        `Duration of symptoms over 48 hours`,
        `Age under 1 year`,
        `Presence of fever`,
        `Redcurrant-jelly stool`,
      ],
      correctAnswer: 0,
      explanation: `Peritonitis indicates gangrene or perforation and is an absolute contraindication to enema reduction, as are free gas and shock unresponsive to resuscitation; this child needs laparotomy. A long history reduces the chance of success but is not by itself a contraindication. Infancy is the typical age. Fever is common and alone does not preclude an attempt. Redcurrant-jelly stool reflects mucosal congestion and does not prohibit reduction. Late presentation with peritonitis is unfortunately frequent in Nigerian practice.`,
    },
    {
      id: 'q13',
      question: `A 4-year-old boy has had three episodes of ileocolic intussusception, each reduced by enema. Which is the most likely pathological lead point, given the setting of a West African teaching hospital and his age?`,
      options: [
        `Lymphoid hyperplasia of Peyer's patches`,
        `Hypertrophied pyloric muscle`,
        `Meckel's diverticulum or Burkitt lymphoma`,
        `Mesenteric adenitis`,
        `Duodenal web`,
      ],
      correctAnswer: 2,
      explanation: `Recurrent intussusception in an older child raises the possibility of a pathological lead point. Meckel's diverticulum is the commonest, and in West Africa lymphoma, especially Burkitt lymphoma, must be considered; investigation and often operative exploration are needed. Lymphoid hyperplasia is the idiopathic cause in infants and does not need searching for. Mesenteric adenitis does not cause intussusception as a lead point inside the bowel. Pyloric muscle and duodenal webs are in the wrong location for ileocolic intussusception.`,
    },
    {
      id: 'q14',
      question: `A 3-month-old boy born at 32 weeks has a tense, tender swelling in the right groin extending into the scrotum for 4 hours. He is feeding poorly but is not vomiting bile, the abdomen is soft and the overlying skin is normal. What is the most appropriate management?`,
      options: [
        `Immediate groin exploration without attempting reduction`,
        `Analgesia, gentle taxis, then herniotomy within the next few days`,
        `Discharge after reduction with elective repair at 1 year of age`,
        `Ultrasound and review in outpatient clinic`,
        `Inguinal hernia repair with mesh reinforcement`,
      ],
      correctAnswer: 1,
      explanation: `An incarcerated inguinal hernia without signs of strangulation in an infant should be reduced by sedation, positioning and gentle taxis, followed by herniotomy within 24–72 hours once oedema subsides, because re-incarceration is common in preterm infants. Immediate exploration is for failed reduction or strangulation. Waiting until 1 year exposes the infant to further incarceration and testicular injury. Outpatient review is unsafe. Paediatric hernias are indirect and need only high ligation of the sac; mesh is not used.`,
    },
    {
      id: 'q15',
      question: `A 14-year-old boy wakes with sudden severe left scrotal pain and vomiting 3 hours ago. The left testis lies high with a horizontal lie and is extremely tender; the cremasteric reflex is absent on the left. Ultrasound is available but the sonographer is at home. What should be done?`,
      options: [
        `Wait for Doppler ultrasound to confirm absent blood flow`,
        `Prescribe antibiotics for epididymo-orchitis and review in 24 hours`,
        `Manual detorsion and discharge with outpatient follow-up`,
        `Scrotal elevation and analgesia, with exploration if pain persists overnight`,
        `Immediate scrotal exploration with bilateral orchidopexy if torsion is confirmed`,
      ],
      correctAnswer: 4,
      explanation: `Sudden pain, vomiting, a high horizontal testis and absent cremasteric reflex indicate torsion; salvage falls steeply after 6 hours, so exploration should not wait for imaging. At operation, the cord is untwisted, a viable testis fixed and the other side fixed because the bell-clapper anatomy is usually bilateral. Waiting for a sonographer loses testicular time. Epididymo-orchitis is gradual with fever and urinary symptoms. Manual detorsion may help temporarily but must be followed by urgent fixation. Overnight observation risks testicular loss.`,
    },
    {
      id: 'q16',
      question: `A 9-year-old girl from a rural community has had fever and headache for 12 days, treated with antimalarials. She now has sudden generalised abdominal pain, distension and rigidity. She is tachycardic and pale (haemoglobin 7.5 g/dL). An erect chest radiograph shows no free gas. What is the most likely diagnosis?`,
      options: [
        `Perforated peptic ulcer`,
        `Sickle cell vaso-occlusive abdominal crisis`,
        `Primary pneumococcal peritonitis`,
        `Perforated Meckel's diverticulum`,
        `Typhoid ileal perforation`,
      ],
      correctAnswer: 4,
      explanation: `Prolonged fever in the second week followed by sudden peritonitis in an endemic area is typical of typhoid perforation of the antimesenteric terminal ileum. Free gas is absent in a significant minority, so a normal film does not exclude perforation. Perforated peptic ulcer is uncommon at this age and lacks the febrile prodrome. A vaso-occlusive crisis rarely causes true rigidity, and nothing suggests she has sickle cell disease. Primary peritonitis is usually in nephrotic children. Meckel's perforation lacks this prodrome.`,
    },
    {
      id: 'q17',
      question: `At laparotomy for the child in the previous question, there are three perforations within 10 cm of each other in the terminal ileum, about 20 cm from the ileocaecal valve, with moderate contamination. The child is stable on the table. What is the most appropriate procedure?`,
      options: [
        `Simple closure of each perforation`,
        `Segmental ileal resection with primary anastomosis and peritoneal lavage`,
        `Right hemicolectomy`,
        `Exteriorisation of all three perforations as stomas`,
        `Peritoneal lavage and drainage without bowel repair`,
      ],
      correctAnswer: 1,
      explanation: `Multiple clustered perforations in a stable child are best treated by segmental resection with anastomosis, followed by copious lavage, after running the whole small bowel for further or impending perforations. Separate closures in a short diseased segment risk leaks and narrowing. Right hemicolectomy is excessive when the perforations are well clear of the valve. Stomas are kept for the very sick child with gross contamination and friable bowel. Drainage alone leaves the source uncontrolled and is not acceptable treatment.`,
    },
    {
      id: 'q18',
      question: `A 2-year-old boy is brought in after his sister saw him put a small coin-shaped object in his mouth 1 hour ago; he is drooling and refuses food. The frontal chest radiograph shows a round object in the upper oesophagus with a double-ring outline. What is the most appropriate action?`,
      options: [
        `Emergency endoscopic removal`,
        `Repeat radiograph in 24 hours to see if it has passed`,
        `Induce vomiting with an emetic`,
        `Give a laxative and observe the stools`,
        `Discharge with advice to return if he vomits blood`,
      ],
      correctAnswer: 0,
      explanation: `A double-ring or halo sign indicates a button battery, not a coin. In the oesophagus it causes liquefactive necrosis within about 2 hours and can lead to perforation and fatal aorto-oesophageal fistula, so it must be removed endoscopically as an emergency. Waiting 24 hours, as might be acceptable for an asymptomatic coin in the stomach, is dangerous here. Emetics risk aspiration and further injury. Laxatives do not move an oesophageal object. Discharge is clearly unsafe.`,
    },
    {
      id: 'q19',
      question: `A 4-year-old (16 kg) is 6 hours after laparotomy for perforated appendicitis. The registrar is writing the maintenance fluid prescription. Using the Holliday–Segar formula, what is the full calculated hourly maintenance rate?`,
      options: [
        `40 mL/h`,
        `48 mL/h`,
        `64 mL/h`,
        `52 mL/h`,
        `70 mL/h`,
      ],
      correctAnswer: 3,
      explanation: `Holliday–Segar gives 4 mL/kg/h for the first 10 kg (40 mL/h) plus 2 mL/kg/h for the next 6 kg (12 mL/h), totalling 52 mL/h, or about 1,250 mL/day (the daily version, 100 and 50 mL/kg, gives 1,300 mL). 40 mL/h counts only the first 10 kg. 64 mL/h wrongly applies 4 mL/kg/h to all 16 kg. Many units then restrict postoperative maintenance to about two thirds of this figure, and use isotonic dextrose-containing crystalloid, because antidiuretic hormone release after surgery makes hypotonic fluids dangerous.`,
    },
    {
      id: 'q20',
      question: `A 3.2 kg neonate with intestinal obstruction is cold to touch with a heart rate of 190 per minute and capillary refill of 4 seconds. Blood glucose is 1.8 mmol/L. Which initial treatment is most appropriate alongside warming?`,
      options: [
        `50 per cent dextrose 1 mL/kg intravenously`,
        `Oral glucose gel and breastfeeding`,
        `Bolus of 2 mL/kg of 10 per cent dextrose, then 10 mL/kg isotonic crystalloid and dextrose maintenance`,
        `Bolus of 40 mL/kg 0.9 per cent saline over 10 minutes`,
        `Subcutaneous glucagon only`,
      ],
      correctAnswer: 2,
      explanation: `The baby is hypoglycaemic and in compensated shock. Hypoglycaemia is treated with 2 mL/kg of 10 per cent dextrose followed by a continuous dextrose infusion; shock with a 10 mL/kg isotonic crystalloid bolus, repeated after reassessment. Concentrated 50 per cent dextrose is hyperosmolar and harmful in neonates. Oral glucose and feeding are inappropriate with obstruction. A single 40 mL/kg bolus risks fluid overload in a neonate. Glucagon depends on glycogen stores, which are scanty in a sick neonate.`,
    },
    {
      id: 'q21',
      question: `A 4-day-old term boy has not passed meconium and has progressive distension and bilious vomiting. The anus is normal. Rectal examination produces an explosive release of gas and meconium. Twelve hours later he becomes febrile with foul watery stools and tachycardia. What is the most important immediate treatment?`,
      options: [
        `Emergency pull-through operation`,
        `Loperamide to reduce stool output`,
        `Resuscitation, intravenous antibiotics including metronidazole and rectal washouts`,
        `Barium enema to define the transition zone`,
        `Oral rehydration and continued breastfeeding at home`,
      ],
      correctAnswer: 2,
      explanation: `This is Hirschsprung's disease complicated by enterocolitis, a life-threatening emergency. Treatment is fluid resuscitation, broad-spectrum intravenous antibiotics with anaerobic cover and decompression with warm saline rectal washouts, with a stoma if he fails to improve. Definitive pull-through is performed later, after diagnosis by rectal biopsy and recovery. Antidiarrhoeal agents worsen stasis. A contrast enema in acute enterocolitis risks perforation and does not treat the child. Home management is unsafe in a septic neonate.`,
    },
    {
      id: 'q22',
      question: `A 6-year-old girl has had abdominal pain for 18 hours that began around the umbilicus and moved to the right iliac fossa, with anorexia, one vomit and a temperature of 38.0 °C. She has rebound tenderness in the right iliac fossa and a neutrophilia. Her Paediatric Appendicitis Score is high. What is the most appropriate next step?`,
      options: [
        `Computed tomography of the abdomen before any decision`,
        `Discharge with oral antibiotics`,
        `Observation for 24 hours with no antibiotics`,
        `Diagnostic colonoscopy`,
        `Surgical admission for appendicectomy with intravenous antibiotics`,
      ],
      correctAnswer: 4,
      explanation: `Migratory pain, anorexia, fever, localised rebound and neutrophilia with a high Paediatric Appendicitis Score make appendicitis highly likely; appendicectomy with antibiotics is appropriate, with ultrasound if readily available. CT is reserved for diagnostic doubt because of the radiation dose. Discharge on oral antibiotics risks perforation, which is more frequent in younger children. Prolonged observation without treatment is justified only for low or equivocal scores. Colonoscopy has no role in acute appendicitis.`,
    },
    {
      id: 'q23',
      question: `A 26-week preterm baby with NEC is being treated medically. On the third day, the cross-table lateral abdominal radiograph shows free intraperitoneal gas. The baby weighs 850 g and is ventilated with unstable blood pressure. In a unit where both options are available, which statement best reflects the evidence?`,
      options: [
        `Primary peritoneal drainage and laparotomy have shown similar survival in a randomised trial in very low birth weight infants`,
        `Medical treatment should continue because pneumoperitoneum is only a relative indication`,
        `Laparotomy has been shown to halve mortality compared with drainage`,
        `Drainage is contraindicated below 1,000 g`,
        `A contrast enema should be performed to localise the perforation`,
      ],
      correctAnswer: 0,
      explanation: `Pneumoperitoneum is the absolute indication for intervention in NEC. In the randomised trial of Moss and colleagues in very low birth weight infants with perforated NEC, primary peritoneal drainage and laparotomy produced similar survival, so either approach is acceptable and practice varies. Continuing medical treatment alone is wrong. No trial showed laparotomy halving mortality. Drainage was introduced specifically for the smallest, unstable babies, not contraindicated in them. Contrast enema is dangerous in acute perforation.`,
    },
    {
      id: 'q24',
      question: `During pyloromyotomy, the surgeon notices a small bubble of bile-stained fluid at the distal end of the myotomy. Where has the mucosal perforation most likely occurred, and why?`,
      options: [
        `At the gastric end, because the antral muscle is thickest there`,
        `In the middle of the tumour, because the mucosa is thinnest there`,
        `Along the posterior wall, because it is hidden from view`,
        `At the duodenal end, where the muscle stops abruptly at the fornix of the duodenum`,
        `At the lesser curve, because the vessels are dissected there`,
      ],
      correctAnswer: 3,
      explanation: `The hypertrophied pyloric muscle ends abruptly at the duodenum, where the duodenal mucosa folds back as a fornix; the split muscle is thinnest there and the mucosa easily breached, so this is the classic site of perforation. The gastric end tapers gradually and is safer. The middle has thick muscle protecting the mucosa. The myotomy is made on the anterior avascular surface, not posteriorly, and the lesser curve vessels are not dissected. A perforation is closed and covered, or a new myotomy made.`,
    },
    {
      id: 'q25',
      question: `A 3-week-old baby has a small exomphalos of about 2 cm, and the cord was clamped at birth by a traditional birth attendant at its base. The baby now has bilious vomiting and distension. What is the most likely cause of the obstruction?`,
      options: [
        `Pyloric stenosis`,
        `Bowel trapped and injured within the cord clamp at the base of a hernia of the cord`,
        `Meconium ileus`,
        `Hirschsprung's disease`,
        `Duodenal atresia`,
      ],
      correctAnswer: 1,
      explanation: `A small exomphalos, or hernia into the umbilical cord, may contain a loop of bowel, and a clamp applied at the base of the cord can crush or transect it, causing obstruction, fistula or perforation. Inspecting the cord base before clamping prevents this. Pyloric stenosis causes non-bilious vomiting. Meconium ileus and Hirschsprung's disease present with delayed meconium in the first days, not at three weeks after normal stooling. Duodenal atresia presents with vomiting from the first feeds.`,
    },
  ],
};

export default article;
