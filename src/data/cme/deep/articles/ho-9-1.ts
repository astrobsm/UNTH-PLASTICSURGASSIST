import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Paediatric Surgical Emergencies: Recognition, Resuscitation and First Management`,

  overview: `Children are not small adults. Their airways, circulation, fluid requirements, drug doses, patterns of disease and ways of showing illness all differ from those of the adults the house officer has spent most of medical school learning about. A child can compensate for blood loss or dehydration for a surprisingly long time, holding a normal blood pressure while the heart rate climbs and the skin cools, and then collapse suddenly when compensation fails. A neonate with bilious vomiting may look well for a few hours while the midgut is twisting and dying. An infant with intussusception may lie quietly between attacks of pain, and the parents may be reassured by a doctor who happens to examine the child in a quiet interval. Most avoidable harm in paediatric surgical emergencies comes from failure to recognise how sick the child is, failure to give the right fluid in the right volume, failure to recognise the few presentations that demand immediate senior action, and delay in referral.

The house officer in Nigeria will meet these children in the children's emergency room, on the paediatric surgical ward, in the labour ward and special care baby unit, and in the general emergency department where injured children arrive with adults. The intern is not expected to perform a Ladd's procedure or reduce an intussusception, but is expected to do several things well: recognise the seriously ill child using a structured approach; estimate weight and calculate fluids, glucose, analgesia and antibiotics correctly; start resuscitation without waiting for a diagnosis; take a focused history from the parents and examine the child, including the groins, scrotum, perineum and anus; request investigations that change management; and escalate early and clearly to the paediatric surgical registrar or consultant.

Paediatric surgical disease in West Africa has its own pattern. Many children present late, after days of home treatment, visits to patent medicine dealers or traditional healers, or delays caused by cost and distance. Late intussusception with gangrenous bowel, typhoid ileal perforation, strangulated inguinal hernia, neglected anorectal malformation, gastroschisis in a baby born far from a surgical centre, and burns from kerosene, hot water or open fires are all common. Imaging and laboratory services may be limited at night, and blood may be scarce. Neonatal mortality from congenital gastrointestinal anomalies is far higher in low-income countries than in high-income countries, and much of that difference is due to things a well-trained house officer can influence: warmth, glucose, correct fluids, gastric decompression, protection of exposed bowel, and early transfer.

This lecture covers why children are different, the assessment of the sick child, resuscitation and fluid therapy, the neonatal emergencies (bilious vomiting and malrotation, oesophageal atresia, anorectal malformation, Hirschsprung disease, abdominal wall defects and necrotising enterocolitis), infantile hypertrophic pyloric stenosis, intussusception, appendicitis, the irreducible inguinal hernia and the acute scrotum, typhoid perforation and other abdominal emergencies common in our setting, injured children including burns and ingested foreign bodies, and finally consent, communication, safeguarding and practice in resource-limited settings.`,

  learningObjectives: [
    `Explain the anatomical and physiological differences that make children compensate and then decompensate differently from adults`,
    `Assess a sick child with a structured first look and ABCDE approach, using age-specific normal vital signs`,
    `Estimate a child's weight and calculate bolus fluids, maintenance fluids, glucose, analgesia and common antibiotic doses safely`,
    `Recognise and begin first management of the key neonatal surgical emergencies, especially bilious vomiting, oesophageal atresia, anorectal malformation and abdominal wall defects`,
    `Diagnose and prepare for treatment infantile hypertrophic pyloric stenosis, intussusception, appendicitis and typhoid ileal perforation`,
    `Manage the irreducible inguinal hernia and the acute scrotum, recognising testicular torsion as a time-critical surgical emergency`,
    `Apply paediatric principles to trauma, burns and ingested foreign bodies, including button batteries`,
    `Communicate with children and parents, obtain valid consent, recognise possible abuse, and arrange safe transfer when needed`
  ],

  sections: [
    {
      title: `Why Children Are Different`,
      content: `Every decision in paediatric surgery rests on an understanding of how the child's body differs from the adult's. These differences change with age, so the neonate (first 28 days), the infant (up to one year), the toddler and preschool child, the school-age child and the adolescent each need slightly different thinking. The broad principles are summarised below and then expanded in the subsections.

| System | Difference in children | Practical consequence |
|---|---|---|
| Airway | Large head and occiput, short neck, large tongue, high anterior larynx, narrow airway | Neutral head position in infants; small swelling causes big obstruction |
| Breathing | Compliant chest wall, horizontal ribs, diaphragmatic breathing, high oxygen use | Abdominal distension splints the diaphragm; desaturation is rapid |
| Circulation | Cardiac output depends mainly on heart rate; strong vasoconstriction | Tachycardia is the early sign; hypotension is late and pre-terminal |
| Fluids | Higher water content and turnover, small absolute blood volume | Small losses matter; fluids must be calculated per kilogram |
| Metabolism | Low glycogen stores, high glucose use | Hypoglycaemia occurs quickly when fasting or septic |
| Temperature | Large surface area to mass ratio, thin skin, little fat | Hypothermia during examination, transfer and surgery |
| Immunity | Immature, especially in neonates | Sepsis is common and may present with poor feeding alone |
| Communication | Cannot describe or localise symptoms well | Parents are key historians; behaviour is a vital sign |

Children also have different diseases. Congenital anomalies dominate the neonatal period, intussusception and incarcerated hernia the first two years, and appendicitis, trauma and typhoid perforation the school-age years. The adolescent begins to resemble the adult, but torsion of the testis and ovary peak in this group.`,
      subsections: [
        {
          title: `Airway and breathing`,
          content: `The infant's large occiput flexes the neck when the child lies flat, so a small roll under the shoulders, not a pillow under the head, keeps the airway open. Infants under about six months breathe preferentially through the nose, and a nasogastric tube in one nostril plus nasal secretions can cause real respiratory difficulty. The airway is narrow, so a millimetre of oedema causes a far greater fall in airflow than in an adult.

The chest wall is soft and the ribs lie horizontally, so the child depends on the diaphragm for breathing. Gastric distension from crying, bag-mask ventilation or intestinal obstruction pushes the diaphragm up and causes respiratory failure. This is one reason an early nasogastric tube is so valuable in the distended child. Oxygen consumption per kilogram is about twice that of an adult, and the functional residual capacity is small, so a child who stops breathing desaturates within seconds. Recession, nasal flaring, grunting and head bobbing are signs of increased work of breathing; a tiring child may slow down and look deceptively calmer before arrest.`
        },
        {
          title: `Circulation and compensation`,
          content: `The young heart has limited ability to increase stroke volume, so cardiac output rises mainly by increasing heart rate. At the same time children have a powerful sympathetic vasoconstrictor response that maintains blood pressure even after the loss of a quarter or more of the circulating volume. The result is that blood pressure is a poor and late marker of shock in children. The early signs are tachycardia, prolonged capillary refill (more than 2 seconds centrally, on the sternum), cool peripheries, weak peripheral pulses, reduced urine output and altered behaviour such as irritability or drowsiness.

Circulating blood volume is roughly 85–90 mL/kg in the neonate and 70–80 mL/kg in older children. A 10 kg infant therefore has a total blood volume of about 800 mL, and a loss of 150 mL is significant. Bradycardia in a shocked or hypoxic child is a pre-arrest sign and demands immediate action on airway, breathing and circulation.`
        },
        {
          title: `Fluids, glucose and temperature`,
          content: `Infants have a higher proportion of body water, a higher metabolic rate and larger insensible losses per kilogram than adults. Their kidneys concentrate urine less well in the first months of life. These facts explain why vomiting and diarrhoea, fasting before surgery or fluid sequestered in obstructed bowel quickly lead to dehydration.

Glycogen stores are small. A neonate or sick infant kept nil by mouth without intravenous glucose can become hypoglycaemic within hours, and hypoglycaemia damages the developing brain. Check capillary glucose in every sick child, and always include glucose in maintenance fluid for neonates and infants.

Heat loss is rapid because of the large surface area relative to body mass. Hypothermia increases oxygen consumption, worsens acidosis and coagulopathy, and in neonates is strongly associated with death. Examine babies under a radiant warmer or in a warm room, cover the head, keep them dry, and plan warm transfer.`
        }
      ]
    },
    {
      title: `Recognising the Sick Child`,
      content: `Assessment begins before the child is touched. Watch from the end of the bed while the parent is talking. A useful structure is the Paediatric Assessment Triangle, which looks at appearance (tone, interaction, consolability, look or gaze, speech or cry), work of breathing (abnormal sounds, positioning, recession, flaring) and circulation to the skin (pallor, mottling, cyanosis). An abnormality in any arm of the triangle means the child is unwell, and abnormality in all three means the child is critically ill.

Then proceed with a structured ABCDE assessment, treating problems as you find them. Disability includes the AVPU score (alert, responds to voice, responds to pain, unresponsive), pupils, posture and glucose. Exposure includes temperature, rashes, the whole abdomen, the groins, the genitalia and the back, while keeping the child warm.

| Age | Respiratory rate (breaths/min) | Heart rate (beats/min) | Systolic BP (mmHg) |
|---|---|---|---|
| Under 1 year | 30–40 | 110–160 | 70–90 |
| 1–2 years | 25–35 | 100–150 | 80–95 |
| 2–5 years | 25–30 | 95–140 | 80–100 |
| 5–12 years | 20–25 | 80–120 | 90–110 |
| Over 12 years | 15–20 | 60–100 | 100–120 |

These values are approximate and differ slightly between sources; fever, pain and crying raise both heart and respiratory rates. A persistent tachycardia after the child has been settled, warmed and given analgesia should be treated as hypovolaemia or sepsis until proven otherwise. A rough guide to the lower limit of acceptable systolic pressure in children aged 1–10 years is 70 mmHg plus twice the age in years.`,
      subsections: [
        {
          title: `History from parents and child`,
          content: `Parents notice change long before doctors do, and a parent who says the child is not themselves should be taken seriously. Ask about the onset and pattern of pain or crying, vomiting (frequency, volume, and above all colour: green or yellow-green bile is never normal in a neonate), stool pattern and blood, feeding and urine output (number of wet nappies), fever, recent illness, previous surgery and the birth and neonatal history for infants. For neonates ask about antenatal scans, polyhydramnios, gestation, birth weight and the time of first meconium.

Ask what treatment has already been given at home, at a chemist or by a traditional practitioner. Herbal enemas, abdominal massage, uvulectomy and scarification are still encountered and may cause or complicate the presenting problem. Ask about immunisation, sickle cell status and nutrition. Older children can usually tell you where it hurts and what makes it worse, so speak to them directly.`
        },
        {
          title: `Examining a frightened child`,
          content: `Approach slowly, get down to the child's level, and let the child stay on the parent's lap where possible. Watch the abdomen move with breathing before touching it. Ask an older child to blow out the tummy and suck it in, to cough, or to hop: pain with any of these suggests peritonism without you needing to elicit rebound tenderness, which is cruel and adds little. Palpate with a warm hand, starting away from the area of pain, while watching the child's face rather than the abdomen. Distraction with a toy or phone helps.

Always examine the hernial orifices and external genitalia in any child with abdominal pain or vomiting; an incarcerated hernia or torsion is easily missed if the nappy stays on. In neonates inspect the perineum to confirm a normally placed anus. Rectal examination is rarely necessary in children and should be performed by the senior who will act on the finding, ideally once. Look at the chest, throat and ears, because pneumonia, tonsillitis and otitis commonly cause abdominal pain and vomiting.`
        },
        {
          title: `Red flags that need a senior now`,
          content: `Some findings demand immediate senior surgical review, regardless of the time of day.

- Bilious (green) vomiting in a neonate or infant
- Signs of shock: tachycardia, prolonged capillary refill, mottling, altered consciousness
- Peritonitis: guarding, rigidity, a child who lies still and will not move
- Abdominal distension with vomiting and absent stool or flatus
- Blood per rectum in an infant with vomiting or episodic pain
- An irreducible groin swelling, or a red, tender groin swelling
- Acute scrotal pain in any boy
- Abdominal wall defect, absent anus or inability to pass a nasogastric tube in a neonate
- A burn of more than 10% of body surface area, or any burn to the face, hands, perineum or airway
- Suspicion of non-accidental injury

When you call, give the child's age and weight, the presenting problem, the vital signs and your specific concern, and say what you have already done. A clear statement such as "I think this baby has malrotation with volvulus" gets a faster response than a vague description.`
        }
      ]
    },
    {
      title: `Weight, Fluids and Drugs`,
      content: `Every drug dose and every fluid volume in a child is calculated from body weight, so weigh the child whenever it is safe to do so and record the weight prominently on the chart. In an emergency where weighing is impossible, estimate the weight, and replace the estimate with a measured weight as soon as possible.

| Age | Formula used in APLS | Example |
|---|---|---|
| 0–12 months | (0.5 × age in months) + 4 kg | 6 months: about 7 kg |
| 1–5 years | (2 × age in years) + 8 kg | 3 years: about 14 kg |
| 6–12 years | (3 × age in years) + 7 kg | 8 years: about 31 kg |

Formulas were derived largely from well-nourished populations and may overestimate weight in undernourished children, which is common in many of our patients. A length-based tape (such as the Broselow tape) or a parent's recent clinic weight is often more accurate. Write the weight and the calculation on the chart so that another doctor or nurse can check it, and ask a colleague to check any high-risk calculation such as potassium, opioids or insulin.`,
      subsections: [
        {
          title: `Fluid boluses in shock`,
          content: `For a child in shock, give isotonic crystalloid (0.9% sodium chloride, Ringer's lactate or Hartmann's solution) as a bolus of 10 mL/kg over 5–10 minutes, then reassess heart rate, capillary refill, conscious level and liver size before giving more. Older guidance used 20 mL/kg boluses, and some guidelines (including some sepsis and APLS editions) still do; current UK and European resuscitation guidance favours 10 mL/kg with reassessment after each bolus, and 10 mL/kg has long been standard in trauma. After about 40 mL/kg without improvement, the child needs senior and anaesthetic or intensive care involvement and a search for ongoing bleeding or a surgical source.

The FEAST trial, conducted in East African children with severe febrile illness and impaired perfusion but without hypotension, found higher mortality in children given fluid boluses than in those given maintenance fluid alone. This trial has changed practice for febrile, non-hypotensive children in resource-limited settings and is reflected in WHO guidance. It does not mean that the surgical child who is losing fluid into obstructed bowel, vomiting or bleeding should be denied fluid. These children have a measurable volume deficit. The lesson is to give boluses deliberately, in small aliquots, with reassessment after each one, and to stop when perfusion improves or signs of overload (crackles, rising liver edge, increasing work of breathing) appear.

In haemorrhage, move early to blood. After an initial 10 mL/kg crystalloid, give blood in 10 mL/kg aliquots (packed red cells or fresh whole blood where that is what the blood bank provides). If intravenous access fails after two attempts or 90 seconds in a shocked child, insert an intraosseous needle into the proximal tibia.`
        },
        {
          title: `Maintenance fluid and deficits`,
          content: `Maintenance requirement is calculated with the Holliday–Segar formula, often called the 4-2-1 rule.

| Body weight | Hourly rate | Daily equivalent |
|---|---|---|
| First 10 kg | 4 mL/kg/hour | 100 mL/kg/day |
| Next 10 kg (11–20 kg) | 2 mL/kg/hour | 50 mL/kg/day |
| Each kg above 20 kg | 1 mL/kg/hour | 20 mL/kg/day |

For a 25 kg child the hourly rate is 40 mL plus 20 mL plus 5 mL, giving 65 mL per hour. Term neonates are managed differently, starting at about 60 mL/kg/day on the first day and increasing over the first week, usually under the direction of the neonatal team.

The choice of fluid matters. Sick and postoperative children secrete antidiuretic hormone in response to pain, nausea, stress and opioids, and hypotonic fluids such as 0.18% sodium chloride with 4% glucose can cause dangerous hyponatraemia, cerebral oedema and death. The NICE guideline on intravenous fluids in children recommends isotonic fluids with glucose (for example 0.9% sodium chloride with 5% glucose, or a balanced crystalloid with glucose) for routine maintenance, and suggests restricting volume to 50–80% of the calculated requirement when there is a risk of excess antidiuretic hormone. Where only hypotonic fluids are available, use them cautiously and check sodium at least daily. Local protocols differ, so follow your unit's policy while understanding the reason behind it.

Replace deficits and ongoing losses separately. Estimate the deficit from the percentage dehydration multiplied by body weight (5% dehydration in a 10 kg child is 500 mL) and replace it over 24–48 hours in addition to maintenance. Measure nasogastric losses and replace them volume for volume with 0.9% sodium chloride containing potassium. Aim for a urine output of at least 1 mL/kg/hour in children and about 2 mL/kg/hour in infants, and catheterise or weigh nappies to measure it.`
        },
        {
          title: `Glucose and electrolytes`,
          content: `Check capillary glucose on arrival in every sick infant or child and regularly while nil by mouth. Treat hypoglycaemia (glucose below about 3 mmol/L, though thresholds vary) with 2 mL/kg of 10% glucose intravenously (the WHO Pocket Book uses 5 mL/kg of 10% glucose; follow your unit's protocol), then continue a glucose-containing maintenance infusion and recheck within 15–30 minutes. Do not give 50% glucose to children; it damages veins and causes rebound hypoglycaemia.

Potassium is added to maintenance fluid only once the child is passing urine and the serum level is known, typically 10 mmol in each 500 mL bag. Never give a potassium bolus. Measure urea, electrolytes and, in vomiting infants, chloride and bicarbonate, because the pattern of electrolytes is diagnostic in pyloric stenosis.`
        },
        {
          title: `Analgesia and antibiotics`,
          content: `Pain in children is undertreated. Analgesia does not mask surgical signs and should never be withheld while waiting for a surgeon. Commonly used doses are shown below; always check your local formulary, the child's age and renal function.

| Drug | Typical dose | Notes |
|---|---|---|
| Paracetamol (oral) | 15 mg/kg every 4–6 hours | Maximum 60 mg/kg/day in most guidance; some allow 75 mg/kg/day |
| Paracetamol (IV) | 15 mg/kg if over 10 kg; 10 mg/kg if under 10 kg | Lower doses in neonates |
| Ibuprofen (oral) | 5–10 mg/kg every 6–8 hours | Avoid in dehydration, renal impairment, bleeding |
| Morphine (IV) | 0.05–0.1 mg/kg titrated | Monitor sedation and respiration; reduce in infants |
| Intranasal fentanyl | 1.5 micrograms/kg | Useful when IV access is not yet available |
| Ceftriaxone (IV) | 50–80 mg/kg once daily | Up to 100 mg/kg/day in severe infection or typhoid; avoid in jaundiced or premature neonates and never with IV calcium |
| Metronidazole (IV) | 7.5 mg/kg every 8 hours | Anaerobic cover; maximum 500 mg per dose |
| Gentamicin (IV) | 5–7 mg/kg once daily | Monitor levels and renal function |

Antibiotic choices for intra-abdominal infection vary between hospitals and should follow local resistance patterns. Give the first dose promptly in suspected perforation, peritonitis or sepsis, after taking blood cultures where available but without waiting for them.`
        }
      ]
    },
    {
      title: `The Vomiting Neonate and Bilious Vomiting`,
      content: `Vomiting is common in neonates and is usually due to overfeeding, posseting or reflux. But bilious vomiting, meaning vomit that is green or yellow-green, is a surgical emergency until proven otherwise. Bile enters the duodenum at the ampulla of Vater, so bilious vomiting means obstruction distal to the ampulla, and the most dangerous cause is malrotation with midgut volvulus. In volvulus the entire small bowel and right colon twist on a narrow mesenteric pedicle around the superior mesenteric vessels, and the whole midgut can become ischaemic within a few hours. Loss of the midgut is either fatal or leaves the child with lifelong intestinal failure.

| Cause | Typical features | Key investigation |
|---|---|---|
| Malrotation with volvulus | Sudden bilious vomiting in a previously well baby; abdomen may be flat early | Upper GI contrast study; urgent laparotomy if unwell |
| Duodenal atresia or stenosis | Bilious vomiting from first feeds; associated with Down syndrome | Plain film double bubble with little or no distal gas |
| Jejunal or ileal atresia | Bilious vomiting, distension, failure to pass normal meconium | Plain film with multiple dilated loops |
| Meconium ileus | Distension, inspissated meconium; associated with cystic fibrosis | Contrast enema showing microcolon |
| Hirschsprung disease | Delayed meconium, distension, explosive stool on rectal examination | Rectal biopsy |
| Necrotising enterocolitis | Preterm, feeding intolerance, bloody stool, distension | Plain film showing pneumatosis |
| Sepsis | Non-specific vomiting, which may be bile-stained, with poor feeding | Septic screen; surgical causes must still be excluded |

The intern's job is to recognise bilious vomiting, call the paediatric surgeon immediately, and resuscitate the baby. Do not wait to observe whether vomiting recurs, and do not attribute green vomiting to sepsis without a surgical opinion.`,
      subsections: [
        {
          title: `Malrotation and midgut volvulus`,
          content: `During fetal life the midgut herniates into the umbilical cord, rotates 270 degrees anticlockwise around the superior mesenteric artery, and returns to the abdomen, where the duodenojejunal flexure comes to lie to the left of the midline at the level of the pylorus and the caecum is fixed in the right iliac fossa. When rotation is incomplete, the mesentery has a narrow base and the bowel can twist. Peritoneal bands (Ladd's bands) from the malpositioned caecum may also compress the duodenum. Most symptomatic cases present in the first month of life, but volvulus can occur at any age.

The classic presentation is a previously well baby who suddenly develops bilious vomiting. Early on the abdomen may be soft and flat, because the obstruction is high. Later, as the bowel becomes ischaemic, the baby develops distension, tenderness, blood per rectum, shock and acidosis; by then much of the bowel may already be dead.

The upper gastrointestinal contrast study is the standard investigation in a stable baby, showing a duodenojejunal flexure that lies to the right of the left vertebral pedicle or below the pylorus, or a corkscrew appearance of the twisted duodenum. Ultrasound may show reversal of the normal relationship of the superior mesenteric artery and vein or a whirlpool sign but is operator dependent. A baby with bilious vomiting and signs of peritonitis or shock needs a laparotomy, not imaging. The operation is Ladd's procedure: detorsion (anticlockwise), division of Ladd's bands, widening of the mesenteric base, appendicectomy, and placing the small bowel on the right and the colon on the left.`
        },
        {
          title: `Duodenal and intestinal atresia`,
          content: `Duodenal atresia usually presents with bilious vomiting within the first day of life, although a minority of obstructions lie above the ampulla and cause non-bilious vomiting. There may be a history of polyhydramnios. Around a third of affected babies have Down syndrome, and cardiac anomalies are common, so examine for dysmorphic features and request an echocardiogram where available. The plain abdominal film shows the double bubble of a dilated stomach and duodenal cap; if there is gas beyond the duodenum, the diagnosis may be stenosis or malrotation, and malrotation must be excluded urgently. Duodenal atresia is not a surgical emergency in the same way as volvulus: the baby needs gastric decompression, intravenous fluids and glucose, correction of electrolytes, and duodenoduodenostomy on a planned list.

Jejunal and ileal atresias result from intrauterine vascular accidents. They cause bilious vomiting and progressive distension, with multiple dilated loops on the plain film; the more distal the atresia, the more loops and the greater the distension. Management is decompression, fluid resuscitation and laparotomy with resection and anastomosis.`
        },
        {
          title: `First management of bilious vomiting`,
          content: `1. Call the paediatric surgical team immediately and inform the neonatal or paediatric team.
2. Keep the baby warm under a radiant warmer or in an incubator, and record temperature.
3. Stop feeds and pass a nasogastric or orogastric tube (8–10 Fr), leaving it on free drainage with regular aspiration; measure and record losses.
4. Obtain intravenous access and send full blood count, electrolytes, urea, glucose, blood gas, blood culture and group and save.
5. Check glucose and start maintenance fluid containing glucose; give 10 mL/kg isotonic boluses for poor perfusion and reassess.
6. Give broad-spectrum antibiotics if the baby is unwell or volvulus is suspected, following neonatal protocols.
7. Give vitamin K if not already given.
8. Arrange urgent imaging only if the senior surgeon requests it and the baby is stable.

Document the colour of the vomit precisely. Words such as "greenish" or "bile-stained" should be checked by looking at the vomit or nappy yourself.`
        }
      ]
    },
    {
      title: `Other Neonatal Surgical Emergencies`,
      content: `Most neonatal surgical conditions are diagnosed by careful examination in the first hours of life. The house officer working in the labour ward or special care baby unit must examine every newborn for a patent anus, an intact abdominal wall and normal swallowing, and must know the immediate steps that keep these babies alive until a paediatric surgeon can operate. In many parts of Nigeria these babies are born in health centres or at home and arrive days later, cold, dehydrated, hypoglycaemic and septic; the quality of their first resuscitation largely determines whether they survive.

The common principles for all surgical neonates are warmth, glucose, gastric decompression, correct fluid, antibiotics where indicated, vitamin K, a search for associated anomalies, and early communication with parents.`,
      subsections: [
        {
          title: `Oesophageal atresia and fistula`,
          content: `Oesophageal atresia (OA), with or without a tracheo-oesophageal fistula (TOF), presents with excessive frothy saliva, choking, coughing and cyanosis with feeds, and inability to pass a tube into the stomach. Maternal polyhydramnios is common. The diagnosis is confirmed when a stiff 10 Fr tube passed through the mouth stops at about 10 cm from the gums and a chest film shows the tube curled in the upper pouch. Gas in the stomach indicates a distal fistula.

| Gross type | Anatomy | Approximate frequency |
|---|---|---|
| A | Pure atresia, no fistula (gasless abdomen) | About 8% |
| B | Atresia with proximal fistula | About 1% |
| C | Proximal atresia with distal fistula | About 85% |
| D | Atresia with proximal and distal fistulae | About 1–2% |
| E | H-type fistula without atresia | About 4% |

About half of these babies have associated anomalies, grouped under VACTERL: vertebral, anorectal, cardiac, tracheo-oesophageal, renal and limb. First management is to keep the baby nil by mouth, nurse head-up, place a double-lumen Replogle tube in the upper pouch on continuous low suction (or aspirate a single tube every 10–15 minutes if no suction is available), give intravenous glucose-containing fluids, avoid bag-mask ventilation where possible because it inflates the stomach through the fistula, and refer. Aspiration pneumonia from saliva is the main cause of early death, so keeping the pouch empty is the intern's most important task.`
        },
        {
          title: `Anorectal malformations`,
          content: `An anorectal malformation (imperforate anus) is diagnosed by inspecting the perineum, and it is missed when nobody looks. In boys, look for meconium in the urine or at a perineal opening, a bucket-handle deformity or a midline raphe fistula; in girls, count the openings in the perineum. A single perineal opening in a girl (cloaca) is a complex anomaly needing specialist care. A perineal fistula usually indicates a low lesion that may be repaired primarily, while absence of any fistula or meconium in the urine usually indicates a higher lesion.

Wait about 24 hours for the intra-abdominal pressure to push meconium through any fistula before deciding on the type; a prone cross-table lateral radiograph at that time helps estimate the distance between the rectal gas and the perineum. Many babies need a divided colostomy first, followed by a posterior sagittal anorectoplasty and later colostomy closure. Search for VACTERL anomalies, especially renal and spinal. Keep the baby nil by mouth with a nasogastric tube and intravenous fluid while the plan is made. Late presentation with massive distension, perforation or sepsis is common in our setting.`
        },
        {
          title: `Hirschsprung disease`,
          content: `Hirschsprung disease is caused by absence of ganglion cells in the distal bowel, starting at the internal sphincter and extending proximally for a variable length, most commonly to the rectosigmoid. The aganglionic segment fails to relax, producing functional obstruction. Most healthy term babies pass meconium within 24 hours and nearly all within 48 hours; failure to do so should prompt suspicion. Babies present with delayed meconium, distension and bilious vomiting, and rectal examination may release an explosive gush of gas and stool. Older children have chronic constipation from birth with distension and failure to thrive. It is more common in boys and in Down syndrome.

The diagnosis is made by rectal biopsy showing absent ganglion cells and hypertrophic nerve trunks. A contrast enema may show a transition zone. The most dangerous complication is Hirschsprung-associated enterocolitis: fever, distension, foul explosive diarrhoea and shock, which can be fatal. It is treated with resuscitation, intravenous antibiotics and rectal washouts with warm saline (typically 10–20 mL/kg in aliquots). Definitive treatment is a pull-through operation, sometimes after a stoma.`
        },
        {
          title: `Gastroschisis and exomphalos`,
          content: `Abdominal wall defects are obvious at birth, and the first hour of care strongly influences survival.

| Feature | Gastroschisis | Exomphalos (omphalocele) |
|---|---|---|
| Position | Usually right of an intact umbilical cord | Central, at the umbilicus |
| Covering sac | None; bowel is exposed and often thickened | Present (amnion and peritoneum) unless ruptured |
| Contents | Mainly bowel | Bowel, often liver |
| Associated anomalies | Uncommon apart from intestinal atresia | Common: cardiac, chromosomal, Beckwith–Wiedemann |
| Typical mother | Young | Any age |
| Main early dangers | Heat and fluid loss, bowel ischaemia, sepsis | Associated anomalies, sac rupture |

For gastroschisis, wrap the exposed bowel in clean cling film or place the lower body in a sterile bowel bag, support the bowel centrally so the mesentery is not kinked, and lay the baby on the right side. Never use wet gauze that cools and dries. Pass a nasogastric tube, start intravenous glucose-containing fluid with boluses as needed (fluid losses are large), give antibiotics, keep the baby warm, and transfer urgently. Exomphalos with an intact sac is less urgent: cover the sac to protect it and keep it moist, and look for associated anomalies and hypoglycaemia (Beckwith–Wiedemann syndrome). Large international data show that babies with gastroschisis in low-income countries die far more often than those in high-income countries, and preventable factors such as hypothermia, sepsis and lack of neonatal intensive care and parenteral nutrition account for much of the gap.`
        },
        {
          title: `Necrotising enterocolitis`,
          content: `Necrotising enterocolitis (NEC) is inflammation and necrosis of the bowel, mainly in preterm and low birth weight babies after feeds have started. Features include feeding intolerance, increasing gastric aspirates, distension, bloody stools, apnoea and temperature instability. Plain films show dilated loops, pneumatosis intestinalis (intramural gas), portal venous gas, or free gas when perforation occurs. Bell's staging, later modified, is used to grade it.

| Bell stage | Description | Typical treatment |
|---|---|---|
| I (suspected) | Non-specific signs; non-specific radiograph | Stop feeds, decompress, antibiotics, review |
| II (definite) | Pneumatosis or portal venous gas, with or without systemic illness | Nil by mouth 7–14 days, antibiotics, parenteral nutrition |
| III (advanced) | Severe illness, peritonitis, shock, with or without perforation | Resuscitation, intensive care, surgery for perforation |

Medical management is the rule. Surgery (laparotomy or peritoneal drainage in very small babies) is indicated for perforation or failure of medical treatment. Breast milk feeding reduces the risk of NEC.`
        }
      ]
    },
    {
      title: `Infantile Hypertrophic Pyloric Stenosis`,
      content: `Infantile hypertrophic pyloric stenosis (IHPS) is progressive thickening of the pyloric muscle that obstructs gastric emptying. It typically presents between 2 and 8 weeks of age, most often at 3–6 weeks, and is about four times commoner in boys. A family history is common and early exposure to erythromycin or azithromycin is associated with it. It is less frequently reported in African populations than in Europeans, but it does occur and should not be dismissed.

The baby develops non-bilious, increasingly forceful and eventually projectile vomiting shortly after feeds, and remains hungry, feeding eagerly again after vomiting. Weight gain stops, and the baby becomes dehydrated and may become jaundiced. Visible gastric peristalsis may be seen moving from left to right across the upper abdomen after a feed. The pyloric tumour, an olive-shaped mass in the epigastrium or right upper quadrant, is best felt during a test feed with the stomach emptied and the baby relaxed, by palpating deep beneath the liver edge.

Pyloric stenosis is a medical emergency, not a surgical emergency. The operation must wait until dehydration and metabolic alkalosis are corrected, because an alkalotic baby has a high risk of postoperative apnoea after anaesthesia.`,
      subsections: [
        {
          title: `The metabolic picture`,
          content: `Repeated vomiting of gastric contents loses hydrogen ions, chloride and water. The result is a hypochloraemic, hypokalaemic metabolic alkalosis. The kidney at first excretes bicarbonate with sodium and potassium, but as dehydration worsens it conserves sodium avidly in exchange for potassium and hydrogen ions, producing a paradoxically acidic urine despite systemic alkalosis. This paradoxical aciduria indicates severe depletion. Compensatory hypoventilation can cause apnoea.

Typical findings are low chloride, high bicarbonate, low or low-normal potassium and a raised pH on blood gas. Hyponatraemia may be present. The degree of alkalosis reflects the duration and severity of vomiting.`
        },
        {
          title: `Diagnosis and correction`,
          content: `Ultrasound confirms the diagnosis when the palpation is uncertain. Commonly used criteria are pyloric muscle thickness of 3 mm or more and pyloric channel length of about 15 mm or more, with failure of the canal to open during observation; thresholds vary slightly between centres. An upper gastrointestinal contrast study (showing a string sign) is an alternative where ultrasound is not available.

Management before surgery:

1. Stop feeds and pass a nasogastric tube on free drainage, replacing losses volume for volume with 0.9% sodium chloride containing potassium.
2. Give a bolus of 10 mL/kg 0.9% sodium chloride only if the baby is shocked.
3. Start maintenance and deficit fluid, commonly 0.9% sodium chloride with 5% glucose (or 0.45% sodium chloride with 5% glucose in some units), at about 1.5 times maintenance, according to local protocol.
4. Add potassium chloride (typically 10 mmol per 500 mL) once urine is passed.
5. Recheck electrolytes and blood gas every 6–12 hours.

Many units proceed to surgery when chloride is above about 100 mmol/L and bicarbonate is below about 28 mmol/L with normal potassium, though exact targets differ. The operation is Ramstedt's pyloromyotomy, open or laparoscopic, splitting the hypertrophied muscle down to the mucosa without opening it. Feeding is usually restarted within hours, and some vomiting in the first day is common. Mucosal perforation and incomplete myotomy are the main specific complications.`
        }
      ]
    },
    {
      title: `Intussusception`,
      content: `Intussusception is the invagination of a proximal segment of bowel (the intussusceptum) into the adjacent distal segment (the intussuscipiens). It is the commonest cause of intestinal obstruction in infants and young children beyond the neonatal period. Most cases occur between 3 months and 3 years of age, with a peak at about 5–9 months, and boys are affected more often. Around 90% are ileocolic. In infants the lead point is usually hypertrophied lymphoid tissue (Peyer's patches) after a viral infection, and no pathological lead point is found. In children over about 3 years, and in recurrent cases, a pathological lead point such as Meckel's diverticulum, a polyp, duplication cyst, Henoch–Schönlein purpura haematoma or lymphoma becomes more likely; in Africa, Burkitt lymphoma must be remembered in the older child.

As the mesentery is dragged into the intussuscipiens, venous and lymphatic obstruction causes oedema and mucosal bleeding, which produces the classic redcurrant jelly stool. Arterial compromise follows, leading to gangrene and perforation if the intussusception is not reduced. In our setting late presentation is common, and many children reach hospital with established obstruction, gangrene or perforation, so that operative reduction and bowel resection are needed more often than in high-income countries.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `The typical child is a previously well infant who suddenly screams with colicky pain, draws up the legs and becomes pale, with episodes every 10–20 minutes. Between attacks the child may be quiet, pale and lethargic, or may appear completely well, which is why intussusception is missed. Vomiting is common and becomes bilious as obstruction develops. Blood and mucus per rectum is a later sign. A sausage-shaped mass may be felt in the right upper quadrant or across the epigastrium, with an empty right iliac fossa (Dance's sign). Occasionally the apex prolapses through the anus and may be confused with rectal prolapse.

The classic triad of colicky pain, a palpable mass and redcurrant jelly stool is present in only a minority of children, so waiting for all three leads to delay. Some infants present with lethargy and pallor alone, mimicking sepsis or encephalopathy. Diarrhoea with blood may be misdiagnosed as dysentery. Ask about prior antidiarrhoeal or herbal treatment.`
        },
        {
          title: `Investigation`,
          content: `Ultrasound is the investigation of choice, with high sensitivity and specificity in experienced hands. It shows a target or doughnut sign in transverse section and a pseudokidney sign in longitudinal section, usually in the right abdomen. It can also show free fluid, trapped fluid within the intussusception or absent blood flow, which predict a lower chance of successful enema reduction. Plain films may show a soft tissue mass, absence of gas in the right iliac fossa, small bowel obstruction or free gas; they are useful mainly when perforation is suspected.

Send full blood count, electrolytes, group and crossmatch, and blood gas in a sick child.`
        },
        {
          title: `Reduction and surgery`,
          content: `Resuscitate first. Insert a nasogastric tube, give fluid boluses for poor perfusion, correct electrolytes, give analgesia and start antibiotics if the child is septic or operation is likely. Then the senior team chooses between enema reduction and surgery.

Non-operative reduction by air (pneumatic) enema under fluoroscopy or saline (hydrostatic) enema under ultrasound guidance is the first-line treatment in a stable child without peritonitis. Ultrasound-guided saline reduction avoids radiation and has been widely adopted in African centres. Success rates are high in early presentations and fall with duration of symptoms. A surgeon should be immediately available because perforation can occur during reduction, and a tension pneumoperitoneum after air enema needs immediate needle decompression.

| Contraindications to enema reduction | Why |
|---|---|
| Peritonitis | Suggests gangrene or perforation |
| Free intraperitoneal gas | Perforation already present |
| Shock not corrected by resuscitation | Child cannot tolerate the procedure or its complications |

Surgery is needed when enema reduction is contraindicated, fails or is unavailable. At laparotomy the intussusception is reduced by squeezing the apex back from distal to proximal (pushing, not pulling). Non-viable bowel or a pathological lead point requires resection and anastomosis. Recurrence occurs in about 10% after enema reduction and less often after surgery, often within days, so parents must be told to return if symptoms recur.`
        },
        {
          title: `Rectal bleeding and Meckel's diverticulum`,
          content: `Not every child with blood per rectum has intussusception. The age of the child, the volume and colour of the blood, and whether the child is well or unwell narrow the differential quickly.

| Presentation | Likely causes |
|---|---|
| Neonate, unwell, distended | Necrotising enterocolitis, malrotation with volvulus, Hirschsprung enterocolitis |
| Infant, episodic pain, pallor | Intussusception |
| Well child, streaks of bright blood on hard stool | Anal fissure |
| Well toddler, painless large-volume dark red bleeding | Meckel's diverticulum |
| Well child, painless bright blood after stool | Juvenile polyp |
| Fever, diarrhoea, abdominal cramps | Infective colitis or dysentery |

Meckel's diverticulum is a remnant of the vitellointestinal duct on the antimesenteric border of the distal ileum. It is often described by the rule of twos: about 2% of the population, about 2 feet (60 cm) from the ileocaecal valve, about 2 inches long, and often symptomatic before the age of two. Ectopic gastric mucosa within it secretes acid that ulcerates the adjacent ileum, causing painless, sometimes massive rectal bleeding that can drop the haemoglobin quickly. It can also cause intussusception, volvulus around a band to the umbilicus, obstruction or diverticulitis that mimics appendicitis. A technetium-99m pertechnetate scan detects ectopic gastric mucosa where available, but a negative scan does not exclude it, and a child who keeps bleeding needs laparoscopy or laparotomy. The intern's role is resuscitation, crossmatch, serial haemoglobin and early senior review.`
        }
      ]
    },
    {
      title: `Acute Appendicitis in Children`,
      content: `Acute appendicitis is the commonest acute surgical condition of childhood in most settings, with a peak in later childhood and adolescence. It is uncommon under 5 years and rare under 2 years, but in these young children the diagnosis is often delayed and perforation rates are high, because they cannot describe pain, the omentum is short and thin and fails to wall off the infection, and the symptoms are attributed to gastroenteritis or a viral illness.

The typical older child has central abdominal pain that moves to the right iliac fossa, anorexia, nausea or vomiting, low-grade fever and localised tenderness. The child walks bent forward, does not want to hop, and pain is worse on coughing or on going over bumps in the car. A child who is hungry and eating rarely has appendicitis, so anorexia is a useful clue. Younger children present with irritability, fever, vomiting, diarrhoea and diffuse tenderness or a mass.

Appendicitis in Nigeria is often believed to be uncommon in children, but it is seen regularly in teaching hospitals, frequently late and complicated. The differential diagnosis is wide and includes conditions that are particularly common in our setting.`,
      subsections: [
        {
          title: `Differential diagnosis`,
          content: `| Condition | Clues that point away from appendicitis |
|---|---|
| Mesenteric adenitis | Recent upper respiratory infection, high fever, tenderness that shifts |
| Gastroenteritis | Diarrhoea predominant, vomiting before pain, diffuse mild tenderness |
| Right lower lobe pneumonia | Cough, tachypnoea, crackles, chest film changes |
| Urinary tract infection | Dysuria, frequency, loin tenderness, pyuria on urinalysis |
| Typhoid fever or perforation | Prolonged fever, headache, relative bradycardia, later peritonitis |
| Malaria | Fever, rigors, splenomegaly, positive malaria test |
| Sickle cell abdominal crisis | Known HbSS, previous similar episodes, other painful sites |
| Diabetic ketoacidosis | Polyuria, polydipsia, Kussmaul breathing, high glucose |
| Henoch–Schönlein purpura | Purpuric rash on legs and buttocks, arthralgia |
| Intussusception | Younger child, episodic pain, mass, rectal blood |
| Ovarian torsion or cyst | Adolescent girl, sudden severe pain, vomiting |
| Constipation | Hard stools, loaded colon, pain relieved by defaecation |

A positive malaria test does not exclude appendicitis; many children in endemic areas carry parasites. Always check the urine, the chest, the glucose and the groins.`
        },
        {
          title: `Scores and imaging`,
          content: `Clinical scoring systems help organise thinking and decide who needs imaging or observation. The Paediatric Appendicitis Score (PAS) described by Samuel uses eight items:

| Item | Points |
|---|---|
| Pain on cough, percussion or hopping | 2 |
| Right iliac fossa tenderness | 2 |
| Anorexia | 1 |
| Fever (38 °C or higher) | 1 |
| Nausea or vomiting | 1 |
| Migration of pain to the right iliac fossa | 1 |
| White cell count above 10 × 10⁹/L | 1 |
| Neutrophilia (left shift) | 1 |

The maximum score is ten, and a score of 6 or more was the original cut-off for likely appendicitis. A low score makes appendicitis unlikely, a high score makes it likely, and intermediate scores call for imaging or observation with repeated examination; cut-offs differ between studies. The Alvarado score is also used. Scores support but never replace senior clinical judgement.

Ultrasound is the first-line imaging test in children because it avoids radiation; a non-compressible appendix with a diameter above about 6 mm, periappendiceal fat stranding, an appendicolith or a collection supports the diagnosis. A non-visualised appendix does not exclude appendicitis. CT is reserved for diagnostic uncertainty or suspected abscess when ultrasound is inconclusive. A pregnancy test is required in post-menarchal girls.`
        },
        {
          title: `Management`,
          content: `Give analgesia early, keep the child nil by mouth, start intravenous fluids and correct dehydration, and give antibiotics once the diagnosis is likely. Appendicectomy, open or laparoscopic, remains the standard treatment. Children with perforation and generalised peritonitis need fuller resuscitation, broad-spectrum antibiotics and operation once perfusion has improved. A child with a well-formed appendix mass or abscess and no generalised peritonitis may be treated initially with antibiotics, with percutaneous drainage of an abscess where available.

Non-operative treatment of uncomplicated appendicitis with antibiotics alone has been studied in children and is accepted by some guidelines for selected cases, including the 2020 WSES Jerusalem guidelines, but it carries a risk of recurrence and is a senior decision; it is generally not advised when an appendicolith is present. After surgery for complicated appendicitis, watch for intra-abdominal or pelvic collections, which present with persistent fever, diarrhoea, ileus or pain around the fifth to seventh postoperative day.`
        }
      ]
    },
    {
      title: `Groin Emergencies and the Acute Scrotum`,
      content: `Paediatric inguinal hernias are almost always indirect and result from a patent processus vaginalis. They are common, more frequent in boys, on the right side and in preterm infants, and the risk of incarceration is highest in the first year of life. Unlike adult hernias, they do not need a repair of the posterior wall; the operation is herniotomy, ligation of the sac at the deep ring.

Any boy with acute scrotal pain or swelling has testicular torsion until proven otherwise. Torsion is a surgical emergency because testicular viability falls steeply with time, and the decision to explore is clinical. Delays for imaging, for a theatre slot or for the next morning cost testes.`,
      subsections: [
        {
          title: `Irreducible inguinal hernia`,
          content: `The child, often an infant, presents with a firm, tender, irreducible groin swelling, irritability and sometimes vomiting. The swelling extends into the inguinal canal so you cannot get above it, which distinguishes it from a hydrocele or encysted hydrocele of the cord. Do not rely on transillumination: the thin bowel wall of an infant can transilluminate too. Signs of strangulation include redness or discolouration of the overlying skin, marked tenderness, bilious vomiting, distension, blood per rectum, fever and systemic upset.

If there are no signs of strangulation or peritonitis, the senior attempts manual reduction (taxis) after analgesia and, where safe, sedation, with the child lying comfortably. Gentle sustained pressure guides the contents back through the ring. Most incarcerated hernias in children can be reduced. After successful reduction, the child is admitted and herniotomy is performed within 24–48 hours, once tissue oedema has settled, because the risk of re-incarceration is high. If reduction fails, or there are signs of strangulation, the child needs emergency surgery after resuscitation.

In girls, an irreducible lump in the groin often contains an ovary, which can undergo torsion and should be operated on promptly. In incarceration the testis on that side is also at risk from compression of the cord, so record its state.`
        },
        {
          title: `Causes of the acute scrotum`,
          content: `| Condition | Typical age | Distinguishing features |
|---|---|---|
| Testicular torsion | Neonatal and adolescent peaks | Sudden severe pain, vomiting, high-riding transverse testis, absent cremasteric reflex |
| Torsion of a testicular appendage | Prepubertal, about 7–12 years | Gradual pain, tender nodule at upper pole, sometimes blue dot sign |
| Epididymo-orchitis | Infants with urinary anomalies, sexually active adolescents | Gradual onset, fever, dysuria, pyuria |
| Incarcerated inguinal hernia | Infants | Swelling extending into the inguinal canal, cannot get above it |
| Idiopathic scrotal oedema | Preschool children | Painless or mildly tender red swelling spreading to the perineum; testis normal |
| Henoch–Schönlein purpura | Childhood | Purpuric rash, arthralgia, abdominal pain |
| Trauma | Any | History and bruising; check for haematocele or testicular rupture |

Torsion of an appendage and epididymo-orchitis can look almost identical to torsion of the testis. When in doubt, the scrotum is explored.`
        },
        {
          title: `Testicular torsion`,
          content: `Torsion of the spermatic cord most often occurs in adolescents with a bell-clapper deformity, in which the tunica vaginalis surrounds the testis completely so the testis can rotate freely. The pain is sudden, severe and often wakes the boy from sleep; it may be felt in the lower abdomen or groin rather than the scrotum, so always examine the scrotum of a boy with abdominal pain. Nausea and vomiting are common. The testis is swollen, tender, high and may lie horizontally; the cremasteric reflex is usually absent.

Salvage rates are high when the testis is untwisted within about 6 hours and fall progressively thereafter, with poor salvage after 24 hours. Doppler ultrasound can support the diagnosis but a normal scan does not exclude intermittent or partial torsion, and imaging must never delay exploration in a convincing case. At exploration the testis is untwisted, assessed and fixed; a non-viable testis is removed. The contralateral testis is fixed at the same operation because the anatomical abnormality is usually bilateral. Manual detorsion (rotating the testis outwards, like opening a book) may be attempted by a senior while theatre is prepared, but surgery is still required.

Neonatal torsion is extravaginal and often occurs before birth, presenting as a hard, discoloured, painless scrotal mass. Management is controversial and specialist-led. Adolescents may delay because of embarrassment, so ask directly and examine with a chaperone and with sensitivity.`
        },
        {
          title: `Paraphimosis and priapism`,
          content: `Paraphimosis occurs when a tight foreskin is retracted behind the glans and not returned, often after cleaning, catheterisation or examination. The foreskin forms a constricting band, the glans and distal foreskin become oedematous, and the swelling worsens the longer it is left. Give analgesia (a penile block or topical anaesthetic gel in a cooperative child), apply firm sustained compression to the oedematous glans to reduce the swelling, then push the glans back through the ring with the thumbs while drawing the foreskin forward with the fingers. If this fails, a senior may need to perform a dorsal slit under anaesthesia. Always return the foreskin after inserting a catheter.

Priapism is a prolonged, usually painful erection unrelated to sexual stimulation. In Nigerian children the commonest cause is sickle cell disease, which produces the low-flow (ischaemic) type. This is a urological emergency, because prolonged ischaemia leads to corporal fibrosis and later erectile dysfunction. Give analgesia, oral or intravenous fluids and oxygen if hypoxic, encourage the boy to pass urine, and inform the senior and the haematology team at once. An ischaemic priapism lasting more than about 4 hours generally needs corporal aspiration with or without irrigation and an alpha-agonist such as phenylephrine, performed by an experienced clinician. Ask every boy with sickle cell disease about previous episodes, because recurrent (stuttering) priapism is common and preventable.`
        }
      ]
    },
    {
      title: `Typhoid Perforation and Abdominal Emergencies Common in West Africa`,
      content: `Some paediatric surgical emergencies are rare in textbooks written in high-income countries but are part of everyday work in Nigerian hospitals. The house officer needs to know their presentation and first management.

Typhoid ileal perforation complicates enteric fever caused by Salmonella enterica serovar Typhi. It is a major cause of emergency laparotomy in school-age children in many parts of West Africa. The organism invades Peyer's patches in the terminal ileum, which become hyperplastic, ulcerate and may perforate, typically in the second or third week of illness. Perforations are usually on the antimesenteric border of the terminal ileum, often within the last 60 cm before the ileocaecal valve, and may be single or multiple. The child has often been treated for days with antimalarials and antibiotics before the abdomen becomes acute. Morbidity is high, with wound infection, wound dehiscence, residual abscess, re-perforation and enterocutaneous fistula all common, and mortality remains significant, especially with delayed presentation.`,
      subsections: [
        {
          title: `Recognising typhoid perforation`,
          content: `The history is of a febrile illness lasting more than a week, with headache, abdominal pain, diarrhoea or constipation, and malaise, followed by sudden worsening abdominal pain, distension, vomiting and generalised peritonitis. Some children, especially those who are very ill or on steroids, show surprisingly few abdominal signs, so a sudden change in a child with typhoid fever should prompt urgent surgical review.

Investigation includes full blood count (leucopenia is common in typhoid but leucocytosis may occur after perforation), electrolytes, urea and creatinine, blood culture, an erect chest radiograph or lateral decubitus film for free gas, and ultrasound for free fluid. The Widal test is unreliable and should not be used to decide management; a negative Widal does not exclude typhoid and a positive one does not confirm it. Free gas is absent in a significant proportion of perforations, so a negative film does not exclude it.`
        },
        {
          title: `Management of typhoid perforation`,
          content: `1. Resuscitate with oxygen, intravenous access, isotonic fluid boluses and correction of electrolytes, aiming for adequate perfusion and urine output.
2. Pass a nasogastric tube and a urinary catheter.
3. Start intravenous antibiotics covering Salmonella and enteric organisms, commonly ceftriaxone plus metronidazole, according to local resistance patterns.
4. Crossmatch blood, because anaemia is common.
5. Inform the senior surgeon and anaesthetist; the child needs laparotomy as soon as resuscitation allows.

At operation the perforation is managed by excision of the edges and closure, segmental resection with anastomosis when there are multiple perforations or friable bowel, or an ileostomy in a very sick child with gross contamination. Thorough peritoneal lavage is performed. Many surgeons leave the skin open or use delayed primary closure because wound infection is so frequent. The whole small bowel is inspected for further impending perforations. Postoperatively, watch for persistent fever, faeculent discharge from the wound or drain (fistula) and signs of a new perforation.`
        },
        {
          title: `Ascaris and other local emergencies`,
          content: `Heavy infestation with Ascaris lumbricoides can cause intestinal obstruction from a bolus of worms, usually at the terminal ileum, in young children in endemic areas. The child presents with colicky pain, vomiting (sometimes of worms), distension and a palpable, mobile, doughy mass. Many settle with nasogastric decompression, intravenous fluids and observation. Practice on anthelmintics varies: many clinicians avoid albendazole or mebendazole until the obstruction has resolved, because they can provoke erratic worm migration, while others use piperazine, which paralyses the worms and lets them pass; follow the senior's plan. Surgery is needed for failure of conservative treatment, peritonitis, volvulus or intussusception, and the worms are milked into the colon where possible rather than removed through an enterotomy.

Other conditions to keep in mind include abdominal pain crises in sickle cell disease, which can mimic acute abdomen but must not lead to unnecessary laparotomy; Burkitt lymphoma presenting as an abdominal mass or intussusception; abdominal tuberculosis with obstruction or peritonitis; and primary peritonitis in children with nephrotic syndrome. Complications of traditional treatment, such as caustic enemas causing rectal injury and herbal ingestions causing gastric injury, are also encountered.`
        }
      ]
    },
    {
      title: `Injured Children: Trauma, Burns and Foreign Bodies`,
      content: `Injury is a leading cause of death in children beyond infancy worldwide. In Nigeria common mechanisms include road traffic collisions (often as pedestrians or unrestrained passengers, or on motorcycles), falls from height, burns and scalds, drowning and, increasingly, violence. The assessment of the injured child follows the same primary survey as for adults, catastrophic haemorrhage then airway with cervical spine control, breathing, circulation, disability and exposure, but with paediatric adjustments.

The child's pliable ribs and skeleton transmit force to internal organs without fracturing, so serious lung contusion or liver and spleen injury may occur with no rib fracture. The relatively large head makes head injury common. The liver and spleen sit lower and are less protected by the rib cage. A small child has a small blood volume, so a scalp laceration alone can cause significant blood loss. Gastric dilatation from crying and swallowing air is common and can splint the diaphragm, so pass a gastric tube.`,
      subsections: [
        {
          title: `Paediatric trauma principles`,
          content: `Estimate weight early (a length-based tape is useful) and calculate drug and fluid doses. Hypotension is a late sign of haemorrhage; persistent tachycardia, poor capillary refill and altered behaviour are earlier warnings. Give warmed fluids and blood in 10 mL/kg aliquots and call for blood early. Tranexamic acid is used in children with significant haemorrhage in many trauma systems, commonly 15 mg/kg intravenously (maximum 1 g) followed by an infusion, though paediatric evidence is extrapolated from adults and doses vary.

Most blunt injuries of the spleen and liver in haemodynamically stable children are managed without operation, with admission, bed rest, serial examination and haemoglobin monitoring, in a setting where theatre is available if the child deteriorates. This approach preserves the spleen and avoids lifelong risk of overwhelming post-splenectomy infection, which is particularly relevant where malaria and pneumococcal infection are common. A child who remains unstable despite resuscitation needs laparotomy. Remember the possibility of non-accidental injury when the history does not fit the injuries.

Head injury is the commonest cause of death in injured children. Use a paediatric Glasgow Coma Scale (with modified verbal responses for preverbal children) or AVPU, check pupils and glucose, and avoid hypoxia and hypotension, both of which worsen secondary brain injury. Persistent vomiting, a falling conscious level, seizures, a boggy scalp swelling in an infant, a tense fontanelle or focal signs call for urgent CT where available and neurosurgical advice. In an infant, a large scalp or intracranial bleed can itself cause shock.`
        },
        {
          title: `Burns in children`,
          content: `Burns are among the commonest injuries in Nigerian children, from hot water and food spills, kerosene and petrol fires, and flames. Children have thinner skin than adults, so a given temperature produces a deeper burn, and their large surface area means a given burn produces greater fluid loss.

Estimate the burned area with a Lund and Browder chart, which adjusts for the larger head and smaller legs of young children; the adult rule of nines overestimates the legs and underestimates the head in a young child. The child's own palm with fingers is about 1% of body surface area and is useful for scattered burns. Do not count simple erythema. Children with burns of about 10% or more of body surface area usually need intravenous fluid resuscitation, and lower thresholds are used by some services in infants.

The unit uses the ATLS 10th edition child rate (3 mL/kg per % burn of Ringer's lactate over 24 hours from the time of injury in children under 14, or 30 kg or less when the age is unknown, half in the first 8 hours; 4 mL/kg for high-voltage electrical injury; the historical Parkland 4 mL formula is no longer used) as a starting point, and children also need their normal glucose-containing maintenance fluid in addition. Adjust the rate to urine output (1–1.5 mL/kg/hour in children) rather than to the formula. Formulas differ between burn centres, so follow your unit's protocol. Give adequate analgesia, cool the burn with running tap water for 20 minutes if within 3 hours of injury while preventing hypothermia, cover with cling film, and refer for specialist burn care. Circumferential full-thickness burns of the limbs or chest may need escharotomy. Always consider safeguarding when the pattern or history is inconsistent, such as symmetrical immersion scalds of the hands, feet or buttocks.`
        },
        {
          title: `Ingested foreign bodies and button batteries`,
          content: `Most swallowed objects pass spontaneously, but several situations are emergencies. A button battery lodged in the oesophagus can cause severe mucosal burns within 2 hours because current flows through the tissue and generates hydroxide at the negative pole, leading to perforation, mediastinitis, tracheo-oesophageal fistula and fatal aorto-oesophageal fistula. On a radiograph a battery shows a double ring or halo on the frontal view and a step-off on the lateral view, which distinguishes it from a coin. Any battery in the oesophagus needs endoscopic removal immediately, regardless of symptoms or fasting status. In children over 1 year old seen within 12 hours of a suspected battery ingestion, some guidelines advise giving honey (10 mL every 10 minutes, up to six doses) on the way to hospital to reduce injury; this must not delay removal.

Two or more magnets, or one magnet with a metal object, can attract across bowel walls and cause pressure necrosis, perforation and fistula, so they need surgical or endoscopic referral. Sharp objects and coins impacted in the oesophagus also need removal. Inhaled foreign bodies, often peanuts or other seeds, present with choking followed by cough, wheeze or unilateral reduced breath sounds and need bronchoscopy. Caustic ingestion of bleach, lye or acid stored in drink bottles is a recognised and preventable cause of oesophageal stricture; do not induce vomiting.`
        }
      ]
    },
    {
      title: `Perioperative Care and Complications`,
      content: `The house officer prepares children for theatre, receives them back on the ward and is usually the first to notice complications. Good perioperative care follows directly from the physiology discussed at the start of this lecture.

Fasting before elective surgery is now short: many guidelines allow clear fluids until 1 hour before anaesthesia, breast milk until 4 hours and formula or light food until 6 hours, but follow your anaesthetist's instructions. Unnecessary prolonged fasting causes dehydration, hypoglycaemia and distress. For emergency surgery, start intravenous fluid with glucose as soon as the child is made nil by mouth. Check that consent is valid, the site is marked, blood is available for major cases, and the child's weight is recorded on the anaesthetic chart.`,
      subsections: [
        {
          title: `Postoperative monitoring`,
          content: `Record heart rate, respiratory rate, oxygen saturation, temperature, capillary refill, pain score and urine output regularly, and use a paediatric early warning score where your hospital has one. Use age-appropriate pain scales: FLACC (face, legs, activity, cry, consolability) for young or non-verbal children, faces scales for children who can point, and numerical scales for older children. Continue regular paracetamol, with an NSAID if not contraindicated, and opioid as needed with monitoring of sedation and respiratory rate.

Weigh the child daily if on intravenous fluids, measure serum sodium at least daily, and reduce or stop intravenous fluid as soon as oral intake is established. Encourage early feeding where the operation allows; most children after uncomplicated surgery can drink within hours.`
        },
        {
          title: `Common complications`,
          content: `| Complication | Warning features | First action |
|---|---|---|
| Hyponatraemia | Headache, vomiting, irritability, seizures; sodium falling | Stop hypotonic fluids, check sodium, senior review; hypertonic saline for seizures |
| Hypoglycaemia | Lethargy, sweating, seizures in a fasting infant | Glucose 2 mL/kg of 10% IV, glucose-containing maintenance |
| Hypovolaemia or bleeding | Rising heart rate, falling urine output, pallor | 10 mL/kg bolus, check haemoglobin, inform surgeon |
| Surgical site infection | Fever, redness, discharge around day 3–7 | Open and drain, swab, antibiotics if cellulitis |
| Intra-abdominal abscess | Persistent fever, ileus, diarrhoea, tenderness | Ultrasound, antibiotics, drainage |
| Adhesive obstruction | Bilious vomiting, distension after recent laparotomy | Nasogastric tube, fluids, surgical review |
| Postoperative apnoea | Former preterm infants, alkalotic infants | Apnoea monitoring, oxygen, stimulation, call for help |
| Urinary retention | Distended bladder, distress | Analgesia, warm bath, catheter if needed |

Former preterm infants under about 60 weeks postconceptional age have a recognised risk of apnoea after general anaesthesia and are usually monitored overnight after surgery such as herniotomy.`
        }
      ]
    },
    {
      title: `Consent, Communication and Safeguarding`,
      content: `A child's operation is a family event. Parents are frightened, often feel guilty for not coming sooner, and may be under financial pressure that affects their decisions. Children are frightened of pain, of separation and of the unknown. Good communication improves cooperation, reduces distress and protects the doctor.

Speak to the child at their developmental level, using simple honest language, and do not promise that something will not hurt when it will. Let a parent stay during examination and procedures where possible. Explain to parents what you think is happening, what you are doing now, what the next step is and who will make the decision, and record the conversation. Avoid giving a definite diagnosis or prognosis before the senior has seen the child, but never hide that the child is seriously ill.`,
      subsections: [
        {
          title: `Consent in the Nigerian context`,
          content: `In Nigeria the Child's Rights Act 2003 defines a child as a person under 18 years of age, and consent for treatment of a child is normally given by a parent or legal guardian. The doctor should still explain the procedure to the child in terms they understand and seek the child's agreement (assent), especially in older children and adolescents. The concept of Gillick competence comes from English law; Nigerian practice and hospital policies differ in how they treat a mature adolescent's own consent, so follow your institution's policy and involve seniors when there is disagreement.

Consent must be informed: explain the diagnosis, the proposed operation, its benefits and common or serious risks, the alternatives and the consequences of no treatment. Use an interpreter when needed rather than relying on a sibling. In a genuine emergency where a parent cannot be found and delay would risk life or serious harm, treatment necessary to save life may be given in the child's best interests; document the reasoning and the senior doctors involved. When parents refuse life-saving treatment, including blood transfusion on religious grounds, involve the consultant and hospital management early, because legal processes may be needed and take time.`
        },
        {
          title: `Recognising possible abuse`,
          content: `Child abuse presents to surgeons through injuries, burns and sometimes genital or anal findings. Red flags include an injury inconsistent with the child's developmental stage (a fracture in a baby who cannot yet roll), a history that changes or differs between carers, unexplained delay in seeking care, bruises on the ears, neck, torso or buttocks or in the shape of an object, multiple injuries of different ages, immersion scald patterns, cigarette burns and genital injury without a plausible account.

The house officer's responsibility is not to investigate or accuse but to recognise, document carefully (with body diagrams and exact quotations of what carers say), treat the injuries, keep the child safe and inform the senior and the hospital's child protection or social welfare team. Do not discharge a child about whom you have unresolved safeguarding concerns.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings and Transfer`,
      content: `Many children with surgical emergencies in Nigeria first reach a primary or secondary facility without a paediatric surgeon, neonatal intensive care, fluoroscopy or round-the-clock laboratory. The house officer may be posted to such a facility during service or may receive referrals from one. Excellent basic care can transform outcomes, and many of the interventions that matter most cost very little.

- Warmth: skin-to-skin contact with the mother (kangaroo care) for stable babies, a hat, clean dry wraps, a warm room and a heated transport incubator or a warmed bag where none is available
- Glucose: a 10% glucose infusion can be made by adding 50% glucose to 5% glucose where 10% is not supplied, following a checked recipe
- Gastric decompression: a nasogastric tube costs little and prevents aspiration and respiratory compromise
- Fluids: careful calculation in mL/kg, use of a burette or paediatric giving set to prevent accidental overload, and regular review
- Protection: cling film or a clean plastic bag over exposed bowel in gastroschisis
- Antibiotics: early first dose for suspected sepsis or perforation
- Monitoring: a written observation chart with clear triggers for calling a doctor

Late presentation is often due to cost, distance, mistrust or belief that the illness is spiritual. A respectful explanation, early contact with social welfare services where they exist, and enrolment in health insurance schemes can help families accept and complete treatment.`,
      subsections: [
        {
          title: `Safe referral and transfer`,
          content: `Before transfer, call the receiving team, give a clear handover (age, weight, diagnosis, vital signs, treatment given, current fluids and drugs), and confirm they can accept the child. Stabilise as far as possible: secure the airway if needed, establish two reliable cannulae or intraosseous access, start fluids with glucose, decompress the stomach, give antibiotics and keep the child warm. Send a written summary, investigation results, imaging, blood samples from the mother for crossmatch in neonates, and a parent with the child. Calculate the volume of fluid and glucose needed for the journey and send extra. A health worker who can monitor and resuscitate should accompany a sick child.

The receiving hospital should not be expected to repair what could have been prevented: a hypothermic, hypoglycaemic baby with exposed, dried bowel and an empty drip has a poor chance whatever surgery follows.`
        },
        {
          title: `Prognosis and the wider picture`,
          content: `With timely care most paediatric surgical emergencies have excellent outcomes. Pyloromyotomy and herniotomy are curative with very low mortality. Intussusception reduced early by enema rarely causes lasting harm, while late presentation leads to resection, sepsis and death. Testicular salvage depends on time to theatre. Babies with gastroschisis, oesophageal atresia and anorectal malformation survive in the large majority of cases in well-resourced settings, while outcomes in many low-income settings remain much worse, mainly because of late presentation, hypothermia, sepsis and lack of neonatal intensive care and parenteral nutrition.

Global surgery initiatives, including collaborative research led by African paediatric surgeons, have drawn attention to these gaps and to the fact that much of the excess mortality is avoidable with basic perinatal and perioperative measures. House officers who resuscitate well, document clearly and escalate early are part of the solution.`
        }
      ]
    }
  ],

  keyPoints: [
    `Children compensate for hypovolaemia with tachycardia and vasoconstriction; hypotension is a late, pre-terminal sign`,
    `Weigh every child, or estimate weight by formula or length tape in an emergency, and calculate all fluids and drugs per kilogram`,
    `Give fluid boluses of 10 mL/kg isotonic crystalloid with reassessment after each; move early to blood in haemorrhage`,
    `Use isotonic fluids with glucose for maintenance in sick children and monitor sodium; hypotonic fluids can cause fatal hyponatraemia`,
    `Check glucose in every sick infant and treat hypoglycaemia with 2 mL/kg of 10% glucose`,
    `Bilious vomiting in a neonate or infant is malrotation with volvulus until proven otherwise and needs an immediate surgical call`,
    `Pyloric stenosis causes hypochloraemic hypokalaemic metabolic alkalosis and is corrected medically before pyloromyotomy`,
    `Intussusception peaks at 5–9 months; the classic triad is often absent, ultrasound is diagnostic and enema reduction is first line without peritonitis`,
    `Appendicitis in children under 5 is often diagnosed late and perforated; anorexia, pain on movement and ultrasound help`,
    `An irreducible inguinal hernia is reduced by a senior if there is no strangulation, and herniotomy follows within 24–48 hours`,
    `Acute scrotal pain is testicular torsion until proven otherwise; explore without delay and fix both testes`,
    `Typhoid ileal perforation is a common emergency in Nigerian school-age children; resuscitate, give antibiotics and operate promptly`,
    `A button battery in the oesophagus needs removal within hours regardless of symptoms`,
    `Keep surgical neonates warm, give glucose, decompress the stomach, protect exposed bowel and transfer early`
  ],

  examTips: [
    `Know the APLS weight formulas and the Holliday–Segar 4-2-1 rule well enough to calculate a maintenance rate in your head`,
    `Expect a vignette of a neonate with green vomiting: the answer is urgent surgical referral and, if stable, an upper GI contrast study, not observation or a septic screen alone`,
    `Be able to describe the acid–base disturbance of pyloric stenosis, including paradoxical aciduria, and why surgery waits for its correction`,
    `Learn the contraindications to enema reduction of intussusception: peritonitis, free gas and uncorrected shock`,
    `Distinguish gastroschisis from exomphalos by position, sac and associated anomalies, and know the first-hour care of each`,
    `For testicular torsion, examiners reward the statement that imaging must not delay exploration and that the opposite testis is fixed`,
    `Know the Gross classification of oesophageal atresia, that type C is most common, and that a Replogle tube is placed in the upper pouch`,
    `Remember the differences between the Lund and Browder chart and the adult rule of nines in children`
  ],

  clinicalPearls: [
    `A settled, warm, pain-free child who remains tachycardic is hypovolaemic or septic until proven otherwise`,
    `Look at the vomit or nappy yourself; "yellow" vomit described by a parent may be bile, and bile in a neonate changes everything`,
    `An infant with intussusception may look perfectly well between attacks; ask the parent to describe the episodes and watch for at least one cycle`,
    `Ask an older child to hop or cough before you palpate: pain on these is as useful as rebound tenderness and much kinder`,
    `Always take the nappy off: the incarcerated hernia, the torsion and the absent anus are found only by looking`,
    `A boy with lower abdominal pain and vomiting needs his scrotum examined, because torsion often presents with pain in the abdomen`,
    `In typhoid fever, a sudden change in abdominal pain or distension after the first week means perforation until proven otherwise, even if free gas is absent`,
    `A coin and a button battery look similar on a quick glance; look for the double ring on the frontal film and the step on the lateral`
  ],

  commonMistakes: [
    `Waiting for hypotension before treating shock in a child, or giving repeated large boluses without reassessment`,
    `Using hypotonic maintenance fluids in a postoperative or sick child without checking sodium`,
    `Keeping an infant nil by mouth without glucose-containing intravenous fluid, causing hypoglycaemia`,
    `Attributing bilious vomiting in a neonate to sepsis or feeding problems and delaying surgical review`,
    `Rushing a baby with pyloric stenosis to theatre before alkalosis and hypokalaemia are corrected`,
    `Diagnosing gastroenteritis or dysentery in an infant with episodic pain and bloody stool without considering intussusception`,
    `Delaying scrotal exploration to obtain a Doppler ultrasound in a boy with a convincing history of torsion`,
    `Wrapping exposed gastroschisis bowel in wet gauze and transferring the baby without warmth, glucose or a nasogastric tube`,
    `Withholding analgesia from a child with abdominal pain in the belief that it masks signs`,
    `Relying on the Widal test to diagnose or exclude typhoid fever`
  ],

  references: [
    `Holcomb GW, Murphy JP, St Peter SD, editors. Holcomb and Ashcraft's Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020.`,
    `Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, editors. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011.`,
    `Advanced Life Support Group. Advanced Paediatric Life Support: A Practical Approach to Emergencies. 6th ed. Chichester: Wiley-Blackwell; 2016.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. New England Journal of Medicine. 2011;364:2483–2495.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital (NICE guideline NG29). London: NICE; 2015, updated 2020.`,
    `Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19:823–832.`,
    `Samuel M. Pediatric appendicitis score. Journal of Pediatric Surgery. 2002;37:877–881.`,
    `Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World Journal of Emergency Surgery. 2020;15:27.`,
    `Bell MJ, Ternberg JL, Feigin RD, et al. Neonatal necrotizing enterocolitis: therapeutic decisions based upon clinical staging. Annals of Surgery. 1978;187:1–7.`,
    `Global PaedSurg Research Collaboration. Mortality from gastrointestinal congenital anomalies at 264 hospitals in 74 low-income, middle-income, and high-income countries: a multicentre, international, prospective cohort study. Lancet. 2021;398:325–339.`,
    `World Health Organization. Pocket Book of Hospital Care for Children: Guidelines for the Management of Common Childhood Illnesses. 2nd ed. Geneva: WHO; 2013.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 3-year-old boy with 2 days of vomiting and abdominal pain is pale and irritable. Heart rate is 165 per minute, capillary refill 4 seconds centrally, blood pressure 92/60 mmHg. He weighs an estimated 14 kg. What is the most appropriate immediate fluid management?`,
      options: [
        `No bolus is needed because his blood pressure is normal for age`,
        `Start maintenance fluid at 48 mL per hour and review in 4 hours`,
        `Give 140 mL of 0.9% sodium chloride over 5–10 minutes and reassess`,
        `Give 280 mL of 0.18% sodium chloride with 4% glucose over 1 hour`,
        `Give 500 mL of Ringer's lactate rapidly and repeat until the heart rate normalises`
      ],
      correctAnswer: 2,
      explanation: `Tachycardia and prolonged capillary refill indicate compensated shock; normal blood pressure is expected until late in children. A 10 mL/kg isotonic bolus (140 mL) with reassessment is correct. Maintenance alone ignores the deficit and shock. Hypotonic 0.18% saline should never be used for resuscitation because it does not expand the circulation effectively and risks hyponatraemia. A fixed 500 mL bolus repeated without reassessment is far above 10 mL/kg and risks overload, which the FEAST trial showed can be harmful.`
    },
    {
      id: 'q2',
      question: `A 4-day-old term baby who had been feeding well suddenly vomits green fluid three times. The abdomen is soft and not distended, and the baby is pink with a heart rate of 150 per minute. What is the most appropriate next step?`,
      options: [
        `Call the paediatric surgical team immediately, stop feeds, pass a nasogastric tube and start intravenous fluids with glucose`,
        `Change to a hydrolysed formula and observe for further vomiting`,
        `Perform a septic screen and start antibiotics, reviewing the abdomen in 24 hours`,
        `Reassure the mother that a soft abdomen excludes surgical obstruction`,
        `Arrange an abdominal ultrasound on the next elective list`
      ],
      correctAnswer: 0,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise, and the abdomen is often soft and flat early because the obstruction is high. Immediate surgical referral, gastric decompression and intravenous fluid with glucose are required. A formula change or reassurance delays diagnosis while the midgut may become ischaemic. A septic screen is reasonable alongside surgical review but must not replace it. An elective ultrasound wastes critical hours; an urgent upper GI contrast study is the usual test if the baby is stable.`
    },
    {
      id: 'q3',
      question: `A 5-week-old boy has had increasingly forceful non-bilious vomiting for 6 days and feeds hungrily after each vomit. He is moderately dehydrated. Which set of blood results is most expected?`,
      options: [
        `Sodium 128, chloride 110, bicarbonate 14 mmol/L, potassium 5.8 mmol/L`,
        `Sodium 140, chloride 104, bicarbonate 24 mmol/L, potassium 4.2 mmol/L`,
        `Sodium 150, chloride 115, bicarbonate 18 mmol/L, potassium 3.0 mmol/L`,
        `Sodium 135, chloride 108, bicarbonate 12 mmol/L, potassium 3.2 mmol/L`,
        `Sodium 132, chloride 85, bicarbonate 34 mmol/L, potassium 2.9 mmol/L`
      ],
      correctAnswer: 4,
      explanation: `The history is typical of infantile hypertrophic pyloric stenosis. Vomiting gastric acid causes a hypochloraemic, hypokalaemic metabolic alkalosis: low chloride, high bicarbonate and low potassium, sometimes with mild hyponatraemia. The first and fourth options show metabolic acidosis, which suggests sepsis, bowel ischaemia or diarrhoeal losses rather than pyloric stenosis. Normal electrolytes may occur very early but do not fit 6 days of vomiting with dehydration. Hypernatraemia with acidosis does not fit gastric outlet obstruction.`
    },
    {
      id: 'q4',
      question: `The baby in the previous question has confirmed pyloric stenosis on ultrasound. His chloride is 84 mmol/L and bicarbonate 35 mmol/L. The parents ask when the operation will be done. What is the best response?`,
      options: [
        `Tonight, because pyloric stenosis is a surgical emergency`,
        `After intravenous fluid and electrolyte correction, when chloride and bicarbonate are near normal, usually within 24–48 hours`,
        `Only after a 2-week trial of atropine`,
        `After an upper GI contrast study to confirm the ultrasound`,
        `When the baby has gained weight on nasogastric feeds`
      ],
      correctAnswer: 1,
      explanation: `Pyloric stenosis is a medical emergency, not a surgical one. Metabolic alkalosis increases the risk of postoperative apnoea, so surgery waits until fluid, chloride and potassium are corrected, commonly with targets such as chloride above about 100 and bicarbonate below about 28 mmol/L. Operating tonight on an alkalotic baby is unsafe. A confirmatory contrast study is unnecessary after a diagnostic ultrasound. Atropine is not standard treatment, and nasogastric feeding is pointless because the obstruction persists until pyloromyotomy.`
    },
    {
      id: 'q5',
      question: `An 8-month-old girl has had episodes of screaming and drawing up her legs every 15 minutes since the morning, with two vomits. Between episodes she lies pale and quiet. There is no blood per rectum. What is the most appropriate investigation?`,
      options: [
        `Stool microscopy for ova and parasites`,
        `Plain erect chest radiograph`,
        `Urine culture and observe overnight`,
        `Abdominal ultrasound`,
        `CT scan of the abdomen with contrast`
      ],
      correctAnswer: 3,
      explanation: `Episodic colicky pain with pallor and lethargy between attacks in an infant of this age strongly suggests intussusception, even without blood per rectum, because the classic triad is often incomplete. Ultrasound is the investigation of choice and shows a target or pseudokidney sign. Stool microscopy and urine culture pursue unlikely diagnoses and delay treatment. An erect chest film looks for free gas, which is not the main question. CT is unnecessary, involves radiation and usually needs sedation when ultrasound is diagnostic.`
    },
    {
      id: 'q6',
      question: `A 10-month-old boy with ultrasound-confirmed ileocolic intussusception of 18 hours' duration is resuscitated. He has a soft, mildly tender abdomen, heart rate 130 per minute and good capillary refill. There is no free gas. What is the most appropriate treatment?`,
      options: [
        `Image-guided enema reduction with a surgeon immediately available`,
        `Immediate laparotomy and right hemicolectomy`,
        `Intravenous antibiotics alone and repeat ultrasound in 24 hours`,
        `Oral rehydration and discharge with review in clinic`,
        `Rectal washout with warm saline through a soft catheter on the ward`
      ],
      correctAnswer: 0,
      explanation: `A stable child without peritonitis, free gas or uncontrolled shock should have pneumatic or ultrasound-guided hydrostatic enema reduction, with a surgeon available for perforation or failure. Laparotomy is for contraindications or failed reduction, and hemicolectomy is not routine. Antibiotics alone leave the obstruction untreated while ischaemia progresses. Discharge is dangerous. Ward rectal washouts are used for Hirschsprung enterocolitis, not intussusception, and an uncontrolled washout without imaging cannot confirm reduction.`
    },
    {
      id: 'q7',
      question: `A newborn in the labour ward has copious frothy saliva and chokes on the first feed. A stiff tube passed through the mouth stops at 10 cm, and a chest film shows the tube coiled in the upper chest with gas in the stomach. What is the most likely anatomy?`,
      options: [
        `Pure oesophageal atresia without fistula`,
        `Oesophageal atresia with proximal fistula only`,
        `Proximal oesophageal atresia with distal tracheo-oesophageal fistula`,
        `H-type fistula without atresia`,
        `Duodenal atresia`
      ],
      correctAnswer: 2,
      explanation: `A tube coiled in a blind upper pouch confirms atresia, and gas in the stomach means air is reaching the gut through a distal fistula from the trachea, Gross type C, which accounts for about 85% of cases. Pure atresia and atresia with proximal fistula alone produce a gasless abdomen. An H-type fistula has no atresia, so a tube passes into the stomach and the presentation is later, with coughing on feeds or recurrent pneumonia. Duodenal atresia does not stop a tube at 10 cm.`
    },
    {
      id: 'q8',
      question: `A baby born at a health centre 3 hours ago arrives with loops of bowel protruding through a defect to the right of a normal umbilical cord, with no covering sac. Temperature is 35.2 °C. Which initial measure is most appropriate?`,
      options: [
        `Cover the bowel with warm wet saline gauze and lay the baby on its back`,
        `Attempt to reduce the bowel into the abdomen on the ward`,
        `Start breastfeeding to prevent hypoglycaemia`,
        `Apply silver sulfadiazine cream to the bowel and dress it`,
        `Wrap the bowel in cling film or a bowel bag, lay the baby on its right side, pass a nasogastric tube, warm and start IV glucose-containing fluid`
      ],
      correctAnswer: 4,
      explanation: `This is gastroschisis with hypothermia. Exposed bowel loses heat and fluid; cling film or a bowel bag, positioning on the right side to avoid kinking the mesentery, gastric decompression, warming, intravenous glucose and fluid, and antibiotics are the correct first steps before urgent transfer. Wet gauze cools and dries the bowel. Reduction on the ward risks abdominal compartment syndrome and ischaemia. Feeding is unsafe with obstructed, exposed bowel. Topical creams have no role on viscera.`
    },
    {
      id: 'q9',
      question: `A 14-year-old boy wakes at 4 a.m. with sudden severe left scrotal pain and vomiting. The left testis is high, horizontal and very tender, and the cremasteric reflex is absent. The radiology department can do a Doppler scan in 3 hours. What should be done?`,
      options: [
        `Wait for the Doppler scan before contacting the surgical team`,
        `Treat with antibiotics for epididymo-orchitis and review the next day`,
        `Give analgesia and arrange outpatient urology review`,
        `Arrange urgent scrotal exploration, with fixation of both testes if torsion is confirmed`,
        `Elevate the scrotum and apply ice, then re-examine in 6 hours`
      ],
      correctAnswer: 3,
      explanation: `The features are classic for testicular torsion, and salvage falls steeply after about 6 hours. A convincing clinical picture is an indication for immediate exploration; Doppler must not delay theatre and a normal scan does not exclude torsion. Antibiotics for presumed epididymo-orchitis or conservative measures waste the window for salvage. The bell-clapper anomaly is usually bilateral, so the contralateral testis is fixed as well.`
    },
    {
      id: 'q10',
      question: `A 7-month-old boy has a tense, tender, irreducible swelling in the right groin extending into the inguinal canal for 6 hours. The overlying skin is normal, he is not vomiting bile and his abdomen is soft. What is the best management?`,
      options: [
        `Emergency laparotomy through a midline incision`,
        `Senior attempt at gentle manual reduction after analgesia, then herniotomy within 24–48 hours`,
        `Aspirate the swelling with a needle to confirm a hydrocele`,
        `Discharge with planned elective herniotomy in 3 months`,
        `Rely on transillumination and, if positive, reassure that it is a hydrocele`
      ],
      correctAnswer: 1,
      explanation: `An incarcerated inguinal hernia without signs of strangulation should be reduced by gentle taxis under analgesia, with or without sedation, followed by herniotomy within 24–48 hours because of the high risk of recurrence of incarceration. Laparotomy is not the approach for an uncomplicated incarcerated hernia. Needle aspiration risks bowel injury. Delaying repair for months is unsafe in infancy. Transillumination is unreliable because thin infant bowel can also transilluminate.`
    },
    {
      id: 'q11',
      question: `A 9-year-old girl has had fever for 12 days, treated at home with antimalarials. Today she has worsening generalised abdominal pain, distension and vomiting. Her abdomen is tender with guarding. The erect chest film shows no free gas. What is the most appropriate interpretation and plan?`,
      options: [
        `Free gas is absent, so perforation is excluded; continue antimalarials`,
        `Typhoid ileal perforation is likely; resuscitate, give IV ceftriaxone and metronidazole and prepare for laparotomy`,
        `Request a Widal test and operate only if it is strongly positive`,
        `Diagnose mesenteric adenitis and give oral analgesia`,
        `Treat as severe malaria with IV artesunate and observe the abdomen for 48 hours`
      ],
      correctAnswer: 1,
      explanation: `Prolonged fever followed by acute peritonitis in a school-age Nigerian child is typical of typhoid ileal perforation. Free gas is absent in a significant proportion of perforations, so a negative film does not exclude it. Resuscitation, antibiotics covering Salmonella and enteric organisms and prompt laparotomy are required. The Widal test is unreliable and should not guide surgery. Mesenteric adenitis does not cause generalised peritonitis. Treating malaria alone and observing delays source control while peritonitis worsens.`
    },
    {
      id: 'q12',
      question: `A 2-year-old child requires maintenance intravenous fluid after a laparotomy. She weighs 12 kg. What is her maintenance rate by the Holliday–Segar formula?`,
      options: [
        `24 mL per hour`,
        `36 mL per hour`,
        `40 mL per hour`,
        `44 mL per hour`,
        `48 mL per hour`
      ],
      correctAnswer: 3,
      explanation: `The 4-2-1 rule gives 4 mL/kg/hour for the first 10 kg (40 mL) and 2 mL/kg/hour for the next 2 kg (4 mL), a total of 44 mL per hour. 48 mL per hour wrongly applies 4 mL/kg to all 12 kg. 40 mL per hour omits the second band. 24 and 36 mL per hour use incorrect multipliers. After surgery some guidelines suggest restricting to 50–80% of this figure if there is a risk of excess antidiuretic hormone, using isotonic fluid with glucose.`
    },
    {
      id: 'q13',
      question: `A 6-year-old boy is on the ward on day 2 after appendicectomy, receiving 0.18% sodium chloride with 4% glucose at full maintenance. He develops headache and vomiting, then has a generalised seizure. What is the most likely cause?`,
      options: [
        `Acute hyponatraemia from hypotonic fluid with increased antidiuretic hormone`,
        `Hypokalaemia from nasogastric losses`,
        `Febrile convulsion from wound infection`,
        `Hyperglycaemia from the glucose in the infusion`,
        `Opioid toxicity from postoperative analgesia`
      ],
      correctAnswer: 0,
      explanation: `Postoperative children secrete antidiuretic hormone in response to pain, nausea and stress, and hypotonic fluid at full maintenance can cause acute hyponatraemia with cerebral oedema, presenting as headache, vomiting and seizures. This is why NICE recommends isotonic maintenance fluids with sodium monitoring. Hypokalaemia causes weakness and arrhythmia rather than seizures. A febrile convulsion is unlikely at age 6 and needs fever. A 4% glucose infusion rarely causes significant hyperglycaemia. Opioid toxicity causes sedation and respiratory depression, not this sequence.`
    },
    {
      id: 'q14',
      question: `A 2-year-old swallowed something from a remote control 1 hour ago and is drooling. A frontal radiograph shows a round radiopaque object at the level of the clavicles with a double ring on the edge. What is the correct management?`,
      options: [
        `Observe at home and repeat the radiograph in 1 week`,
        `Give a laxative to speed passage`,
        `Induce vomiting with salt water`,
        `Admit, keep nil by mouth and arrange endoscopy the following day`,
        `Arrange immediate endoscopic removal as an emergency`
      ],
      correctAnswer: 4,
      explanation: `The double ring identifies a button battery, and its position indicates oesophageal impaction. Current flowing through the mucosa generates hydroxide and causes serious burns within 2 hours, with risk of perforation and fatal aorto-oesophageal fistula, so emergency removal is required regardless of fasting status. Observation, laxatives or delayed endoscopy allow injury to progress. Inducing vomiting is unsafe and does not dislodge an impacted battery. Honey may be given to children over 1 year on the way to theatre only if it does not delay removal.`
    },
    {
      id: 'q15',
      question: `A 4-year-old child scalded with hot water has partial-thickness burns of the anterior trunk and both anterior thighs. Which method of estimating the burned area is most accurate for this child?`,
      options: [
        `The adult rule of nines`,
        `Counting all areas of redness including simple erythema`,
        `The Lund and Browder chart`,
        `The child's own fist size as 5% of surface area`,
        `Estimating from the weight of the child alone`
      ],
      correctAnswer: 2,
      explanation: `The Lund and Browder chart adjusts for the relatively larger head and smaller legs of young children and is the most accurate method. The adult rule of nines overestimates the legs and underestimates the head in a young child. Simple erythema should not be counted, as it inflates the estimate and leads to excess fluid. The palm with fingers, not the fist, approximates 1% and is used for scattered small burns. Weight alone cannot estimate burn area.`
    },
    {
      id: 'q16',
      question: `A term baby girl aged 30 hours has not passed meconium and has a distended abdomen with bilious vomiting. Inspection of the perineum shows a normally sited anus. Rectal examination by the registrar releases an explosive gush of gas and meconium. Which investigation confirms the most likely diagnosis?`,
      options: [
        `Sweat chloride test`,
        `Upper gastrointestinal contrast study`,
        `Abdominal ultrasound for target sign`,
        `Rectal biopsy`,
        `Serum thyroid function`
      ],
      correctAnswer: 3,
      explanation: `Delayed meconium, distension and an explosive decompression on rectal examination are typical of Hirschsprung disease. The diagnosis is confirmed by rectal biopsy showing absent ganglion cells with hypertrophic nerve trunks; a contrast enema may show a transition zone but is not diagnostic. A sweat test investigates cystic fibrosis in meconium ileus. An upper GI study investigates malrotation, which is not suggested by the rectal finding. A target sign indicates intussusception, rare at this age. Hypothyroidism causes constipation but not this picture.`
    },
    {
      id: 'q17',
      question: `An 11-year-old boy has 24 hours of periumbilical pain moving to the right iliac fossa, anorexia, one vomit and a temperature of 38.2 °C. He has pain on hopping and right iliac fossa tenderness. White cell count is 15 × 10⁹/L with neutrophilia. A rapid malaria test is positive. What is the best interpretation?`,
      options: [
        `The positive malaria test explains his symptoms, so treat malaria and discharge`,
        `Acute appendicitis remains likely; keep nil by mouth, give analgesia and fluids and arrange surgical review`,
        `The fever excludes appendicitis because appendicitis causes only low-grade fever`,
        `Mesenteric adenitis is likely because the white cell count is raised`,
        `Gastroenteritis is likely and oral rehydration is all that is needed`
      ],
      correctAnswer: 1,
      explanation: `He scores very highly on the Paediatric Appendicitis Score: migration, anorexia, vomiting, fever, hopping pain, right iliac fossa tenderness, leucocytosis and neutrophilia. Asymptomatic parasitaemia is common in endemic areas, so a positive malaria test does not exclude appendicitis. A temperature of 38.2 °C is consistent with appendicitis. A raised white count does not favour mesenteric adenitis. Gastroenteritis does not explain localised peritonism without diarrhoea. Surgical review, analgesia and fluids are appropriate.`
    },
    {
      id: 'q18',
      question: `A 3-year-old weighing an estimated 14 kg needs intravenous paracetamol for abdominal pain after admission. What is the appropriate single dose?`,
      options: [
        `70 mg`,
        `140 mg`,
        `210 mg`,
        `500 mg`,
        `1000 mg`
      ],
      correctAnswer: 2,
      explanation: `The intravenous paracetamol dose for a child over 10 kg is 15 mg/kg, giving 210 mg for 14 kg. 140 mg corresponds to 10 mg/kg, the dose used for children under 10 kg, and would underdose this child. 70 mg is 5 mg/kg and ineffective. 500 mg and 1000 mg are adult doses, which would be toxic at this weight. The daily maximum is generally 60 mg/kg, so this dose can be repeated no more often than every 4–6 hours.`
    },
    {
      id: 'q19',
      question: `A 6-year-old pedestrian struck by a motorcycle has left upper quadrant tenderness and bruising. After 20 mL/kg of fluid and 10 mL/kg of blood his heart rate has fallen from 150 to 110 per minute and he remains stable over 2 hours. Ultrasound shows a splenic injury with moderate free fluid. What is the best management?`,
      options: [
        `Non-operative management with admission, serial examination and haemoglobin monitoring, with theatre available if he deteriorates`,
        `Immediate splenectomy because free fluid is present`,
        `Discharge home with analgesia because he is now stable`,
        `Diagnostic peritoneal lavage to quantify the bleeding`,
        `Elective splenectomy in 6 weeks to prevent delayed rupture`
      ],
      correctAnswer: 0,
      explanation: `Most blunt splenic injuries in children who respond to resuscitation and remain haemodynamically stable are managed non-operatively, preserving the spleen and avoiding the risk of overwhelming post-splenectomy infection, which matters greatly where malaria and pneumococcal disease are common. Free fluid alone is not an indication for surgery. Discharge is unsafe because delayed bleeding can occur. Diagnostic lavage adds nothing in a stable child already imaged. Elective splenectomy has no role after successful non-operative management.`
    },
    {
      id: 'q20',
      question: `A 3-day-old baby with jejunal atresia is being prepared for transfer to a tertiary centre 4 hours away. Which arrangement is most important for a safe journey?`,
      options: [
        `Sending the baby with the mother on public transport to save time`,
        `Removing the nasogastric tube to make the baby more comfortable`,
        `Stopping intravenous fluids during the journey to avoid overload`,
        `Feeding a small volume of breast milk before departure to prevent hypoglycaemia`,
        `Keeping the baby warm, continuing IV glucose-containing fluid with spare supplies, leaving the nasogastric tube on free drainage, and sending a trained escort with a handover`
      ],
      correctAnswer: 4,
      explanation: `Safe transfer of a surgical neonate depends on warmth, continued glucose and fluid, gastric decompression to prevent aspiration, and a trained escort who can monitor and respond, with a clear written handover to a team that has accepted the baby. Public transport without an escort is unsafe. Removing the nasogastric tube risks aspiration of bilious vomit. Stopping fluids risks hypoglycaemia and dehydration. Feeding a baby with intestinal obstruction causes vomiting and aspiration.`
    },
    {
      id: 'q21',
      question: `A 9-month-old is brought with a spiral fracture of the femur. The mother says he fell off a sofa while crawling; the father says he was injured while walking. There are bruises of different colours on the back. What is the most appropriate action for the house officer?`,
      options: [
        `Accept the mother's account and discharge after splinting`,
        `Confront the parents and accuse them of abuse`,
        `Call the police yourself before treating the fracture`,
        `Treat the fracture, but do not record the conflicting histories to avoid legal involvement`,
        `Treat the injury, document the histories and findings carefully, keep the child safe in hospital and inform the senior and the child protection team`
      ],
      correctAnswer: 4,
      explanation: `An injury inconsistent with development (a 9-month-old does not usually walk), conflicting histories and bruises of different ages are red flags for non-accidental injury. The house officer should treat the injury, document precisely, ensure the child is not discharged into danger and inform the senior and the safeguarding team, who will arrange further assessment. Accepting the account and discharging may leave the child at risk. Confronting parents is not the intern's role. Failing to document is unprofessional and harmful.`
    },
    {
      id: 'q22',
      question: `A 4-day-old preterm baby born at 30 weeks, on increasing feeds, develops abdominal distension, bloody stools and large gastric aspirates. The abdominal film shows pneumatosis intestinalis but no free gas. The baby is stable. What is the appropriate management?`,
      options: [
        `Immediate laparotomy and resection of affected bowel`,
        `Continue feeds at a slower rate with probiotics`,
        `Stop feeds, nasogastric decompression, IV antibiotics and parenteral nutrition, with serial films and surgical review`,
        `Contrast enema to identify the affected segment`,
        `Rectal washouts every 6 hours`
      ],
      correctAnswer: 2,
      explanation: `Pneumatosis indicates definite necrotising enterocolitis, Bell stage II. Treatment is medical: stop feeds, decompress the stomach, give intravenous antibiotics and parenteral nutrition or intravenous fluid, and monitor with serial examination and radiographs. Surgery is reserved for perforation or failure of medical treatment, so immediate laparotomy is not indicated in a stable baby without free gas. Continuing feeds worsens NEC. A contrast enema risks perforation in the acute phase. Rectal washouts treat Hirschsprung enterocolitis, not NEC.`
    },
    {
      id: 'q23',
      question: `A 7-year-old boy is crying with pain from a forearm fracture in the emergency room. He has no intravenous access yet and weighs 24 kg. Which analgesic option is most appropriate while awaiting access?`,
      options: [
        `Intranasal fentanyl 1.5 micrograms/kg`,
        `Wait for intravenous access before giving any analgesia`,
        `Intramuscular pethidine 100 mg`,
        `Oral codeine 60 mg`,
        `Rectal diclofenac 100 mg`
      ],
      correctAnswer: 0,
      explanation: `Intranasal fentanyl at 1.5 micrograms/kg gives rapid, effective analgesia without needing a cannula and is widely used in paediatric emergency care. Delaying analgesia is unkind and unnecessary. Pethidine 100 mg intramuscularly is an adult dose, painful to give and not recommended. Codeine is no longer advised in children because of variable metabolism and risk of respiratory depression in ultra-rapid metabolisers, and 60 mg is too high. Diclofenac 100 mg is an adult dose and inappropriate at this weight.`
    },
    {
      id: 'q24',
      question: `A 4-year-old has an irreducible inguinal hernia for 30 hours. The groin skin is red and oedematous, he has vomited bile three times, his abdomen is distended and he is tachycardic. What is the most appropriate management?`,
      options: [
        `Attempt forceful manual reduction under sedation and discharge if successful`,
        `Apply ice packs and elevate the legs overnight`,
        `Arrange elective herniotomy on the next available list in 2 weeks`,
        `Resuscitate, decompress with a nasogastric tube, give antibiotics and proceed to emergency surgery`,
        `Aspirate the hernia sac to relieve pressure`
      ],
      correctAnswer: 3,
      explanation: `Red, oedematous skin, bilious vomiting, distension and tachycardia indicate strangulation with bowel obstruction. Manual reduction is contraindicated because it may return gangrenous bowel to the abdomen (reduction en masse). The child needs resuscitation, gastric decompression, antibiotics and emergency exploration with assessment of bowel viability and herniotomy. Ice packs and delayed elective surgery ignore strangulation. Aspiration risks bowel perforation and does not relieve obstruction.`
    },
    {
      id: 'q25',
      question: `A 6-month-old baby weighs 7 kg, is hypoglycaemic at 2.1 mmol/L, and has been nil by mouth for 10 hours awaiting surgery without intravenous fluid. What is the correct immediate treatment?`,
      options: [
        `50% glucose 7 mL intravenously`,
        `10% glucose 14 mL intravenously, then glucose-containing maintenance fluid and a repeat check`,
        `Oral glucose gel and continue fasting without a drip`,
        `0.9% sodium chloride bolus 140 mL`,
        `Intramuscular glucagon and recheck the next morning`
      ],
      correctAnswer: 1,
      explanation: `Hypoglycaemia in children is treated with 2 mL/kg of 10% glucose intravenously (14 mL for 7 kg), followed by a glucose-containing maintenance infusion and a repeat glucose check within 15–30 minutes. 50% glucose is too concentrated for children, damages veins and causes rebound hypoglycaemia. Glucose gel without a drip leaves the fasting infant at continued risk. A saline bolus contains no glucose. Glucagon may help when access fails, but waiting until morning to recheck is unsafe.`
    }
  ]
};

export default article;
