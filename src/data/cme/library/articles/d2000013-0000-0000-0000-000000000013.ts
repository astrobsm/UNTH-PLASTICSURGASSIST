import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Abdominal Trauma: Assessment and Management',

  overview: `A young motorcyclist is brought into the emergency room by passers-by an hour after a collision with a lorry on the Enugu–Onitsha expressway. He is talking, his pulse is 124 per minute, his blood pressure is 96/60 mmHg, and he says only that his left side hurts. There is a graze over the left lower ribs and nothing else to see. Within the next thirty minutes the decisions taken by the house officer and the junior resident will decide whether he lives. That is abdominal trauma: an injury that is frequently silent on the outside, that bleeds into a cavity which can hide several litres of blood, and that rewards a disciplined, protocol-driven approach more than almost any other emergency in surgery.

The abdomen is injured in a large proportion of patients with major trauma, and unrecognised intra-abdominal haemorrhage is one of the classic causes of preventable trauma death. Two broad patterns exist. Blunt trauma, from road traffic crashes, falls, assaults and crush, injures solid organs (spleen and liver above all) by compression and deceleration, and hollow organs by bursting and shearing. Penetrating trauma, from stab wounds, gunshot wounds and impalement, injures whatever lies in the track of the weapon, most often the small bowel, liver and colon.

Modern management rests on a few principles that this lecture develops in detail. First, physiology before anatomy: the haemodynamically unstable patient with a source of bleeding in the abdomen needs haemorrhage control in theatre, not more imaging. Second, the stable patient deserves an accurate anatomical diagnosis, usually by contrast-enhanced CT, because most solid organ injuries in stable patients can now be managed without an operation. Third, the dying patient is not repaired, he is controlled: damage control resuscitation and damage control surgery have changed survival for the most severely injured. Fourth, hollow viscus, pancreatic, duodenal and diaphragmatic injuries are the injuries that are missed, and missed injuries kill late.

This lecture covers definitions and epidemiology, the surgical anatomy that matters in trauma, mechanisms and pathophysiology, the primary and secondary surveys, investigations and how to interpret them, decision algorithms for blunt and penetrating injury, the conduct of a trauma laparotomy and damage control surgery, the management of individual organ injuries with their grading systems, non-operative management, complications, special groups (children, pregnant women and the elderly), and the realities of practice in a Nigerian teaching hospital where CT, blood and intensive care beds are not always available. Pelvic fractures, genitourinary trauma in depth and thoracic trauma have their own articles in this library and are touched on here only where they bear on the abdomen.`,

  learningObjectives: [
    "Define blunt, penetrating and blast abdominal trauma, and describe the mechanisms by which each produces solid organ, hollow viscus and vascular injury",
    "Describe the surgical anatomy of the abdomen relevant to trauma, including the anterior abdomen, flank, back, thoracoabdominal region and the three retroperitoneal zones",
    "Conduct a primary and secondary survey in a patient with suspected abdominal injury, and recognise the classes of haemorrhagic shock and the lethal triad",
    "Select and interpret FAST, eFAST, CT, diagnostic peritoneal lavage, local wound exploration and diagnostic laparoscopy according to the patient's physiology and mechanism",
    "Apply decision algorithms for the unstable and stable blunt trauma patient, anterior abdominal stab wounds and abdominal gunshot wounds, and list the indications for laparotomy",
    "Outline the conduct of a trauma laparotomy, the phases of damage control surgery and the principles of damage control resuscitation, including tranexamic acid and balanced transfusion",
    "Grade splenic and hepatic injuries using the AAST Organ Injury Scale and state the criteria, monitoring and failure points of non-operative management",
    "Manage injuries of the pancreas, duodenum, small bowel, colon, rectum, diaphragm and major abdominal vessels in principle",
    "Recognise and manage the complications of abdominal trauma, including abdominal compartment syndrome, missed injury, intra-abdominal sepsis and overwhelming post-splenectomy infection",
    "Adapt assessment and management to children, pregnant women, the elderly and a resource-limited Nigerian hospital setting"
  ],

  sections: [
    {
      title: 'Definitions and Epidemiology',
      content: `Abdominal trauma is injury to the abdominal wall, the abdominal and pelvic viscera, the retroperitoneal organs or the great vessels, caused by the transfer of external energy. It is rarely an isolated injury in blunt trauma: most patients with significant blunt abdominal injury have injuries to the head, chest, pelvis or limbs as well, and these compete for attention and confuse examination.`,
      subsections: [
        {
          title: 'Definitions you must use precisely',
          content: `- **Blunt trauma**: energy transferred without breach of the skin into the cavity. The peritoneum is intact; injury results from compression, deceleration and shearing, and sudden rise in intraluminal pressure.
- **Penetrating trauma**: a wound that breaches the skin and may breach the peritoneum. A wound is **penetrating** when the peritoneum (or the posterior fascia in the flank and back) is breached; a wound that stops in the abdominal wall is non-penetrating, however deep it looks.
- **Low-energy penetrating injury**: stab wounds and low-velocity handgun injuries, damage confined to the wound track.
- **High-energy penetrating injury**: high-velocity rifle wounds and shotgun wounds at close range, producing temporary cavitation and injury well away from the visible track.
- **Blast injury**: primary (pressure wave, especially to gas-filled organs such as bowel), secondary (fragments), tertiary (the patient thrown against objects) and quaternary (burns, crush, inhalation).
- **Haemodynamic instability**: there is no universal number. In practice it means a systolic blood pressure below about 90 mmHg, a heart rate above about 120 per minute, or evidence of poor perfusion (cool peripheries, altered consciousness, low urine output) that does not respond to, or responds only transiently to, initial resuscitation.
- **Non-operative management (NOM)**: deliberate, monitored treatment of a diagnosed organ injury without laparotomy, in a setting where immediate operation is available if it fails. It is not the same as observation of an undiagnosed abdomen.`
        },
        {
          title: 'Global burden',
          content: `Injury is a leading cause of death in people under 45 years worldwide, and the burden falls disproportionately on low- and middle-income countries, where the World Health Organization estimates that the great majority of road traffic deaths occur. In high-income civilian practice blunt mechanisms account for most abdominal trauma, while penetrating trauma predominates in some urban centres in the Americas and South Africa.

Haemorrhage is the leading cause of potentially preventable death after injury, and the abdomen and pelvis are the commonest hidden sources. Among blunt injuries the spleen and liver are the organs most often injured; among stab wounds the liver, small bowel, diaphragm and colon are most frequently involved; and in gunshot wounds the small bowel is the commonest organ injured, followed by the colon and liver. These rankings appear consistently in standard texts and are worth remembering for examinations.`
        },
        {
          title: 'Nigeria and West Africa',
          content: `In Nigerian hospital series, road traffic crashes are repeatedly reported as the leading cause of blunt abdominal trauma, with commercial motorcycles, overloaded vehicles, poor roads and absent seat belt use contributing. Interpersonal violence, armed robbery, communal clashes, kidnapping and, in the North-East, insurgency have made gunshot and blast injuries a regular part of surgical practice, not a rarity. Falls from height (trees, buildings under construction) and farm injuries, including animal goring, are also seen.

Patients are typically young men in their productive years. Characteristic features of local practice that recur in published reports include delayed presentation (often hours, sometimes more than a day), arrival by private or commercial vehicle rather than by ambulance, limited prehospital care, out-of-pocket payment for investigations and blood, and restricted access to CT and intensive care. Mortality in local series is higher than in high-income centres and is driven largely by delay and by haemorrhage. Exact figures vary widely between centres and you should quote local data only from a published source.`
        },
        {
          title: 'Scoring injury severity',
          content: `Scores are used for triage, audit, research and comparison between hospitals. You should know what each measures, even if you are not asked to calculate them.

| Score | What it is built from | Main use |
|---|---|---|
| Abbreviated Injury Scale (AIS) | Each injury graded 1 (minor) to 6 (unsurvivable) by body region | Basis of anatomical scores |
| Injury Severity Score (ISS) | Sum of the squares of the highest AIS in the three most severely injured body regions (range 0–75) | Anatomical severity; an ISS above 15 is widely used to define major trauma |
| Revised Trauma Score (RTS) | GCS, systolic blood pressure and respiratory rate | Physiological triage and outcome prediction |
| TRISS | Combines RTS, ISS, age and mechanism (blunt or penetrating) | Probability of survival; identifies unexpected deaths for audit |
| Kampala Trauma Score | Age, number of serious injuries, systolic blood pressure, respiratory rate and neurological status | Developed in Uganda for low-resource settings; simple bedside calculation |
| AAST Organ Injury Scale | Organ-specific anatomical grading (I–V) | Describes individual organ injuries and guides management |

An unexpected death on TRISS (a patient who died despite a high predicted probability of survival) should be discussed at the morbidity and mortality meeting.`
        }
      ]
    },
    {
      title: 'Surgical Anatomy for the Trauma Surgeon',
      content: `Trauma anatomy is practical anatomy: where the organs lie in relation to surface landmarks, which are fixed and which are mobile, and which lie behind the peritoneum where clinical signs and FAST are blind.`,
      subsections: [
        {
          title: 'External regions of the abdomen',
          content: `| Region | Boundaries | Practical importance |
|---|---|---|
| Anterior abdomen | Costal margins above, inguinal ligaments and pubic symphysis below, anterior axillary lines laterally | Commonest site of stab wounds; examination and local wound exploration are possible |
| Thoracoabdominal (intrathoracic abdomen) | Nipple line or fourth intercostal space anteriorly and tip of the scapula or seventh space posteriorly, down to the costal margin | Diaphragm rises to this level in expiration, so wounds here may injure chest and abdomen and the diaphragm itself |
| Flank | Between anterior and posterior axillary lines, from the sixth intercostal space to the iliac crest | Thick muscle; retroperitoneal colon, kidney and ureter at risk |
| Back | Behind the posterior axillary lines, from the tip of the scapula to the iliac crests | Thick muscle protects; retroperitoneal injury is clinically silent; triple-contrast CT helps |
| Pelvis | Bony pelvis | Rectum, bladder, iliac vessels; pelvic fracture bleeding is often retroperitoneal |`
        },
        {
          title: 'Intraperitoneal and retroperitoneal organs',
          content: `The abdomen can be thought of as three compartments.

- **Peritoneal cavity**: the upper part (under the ribs) contains the liver, spleen, stomach, transverse colon and diaphragm, which are protected by the costal margin but are injured by lower rib fractures and deceleration. The lower part contains small bowel and sigmoid colon. Injury here produces haemoperitoneum or peritonitis that can be detected by examination, FAST and lavage.
- **Retroperitoneum**: aorta, inferior vena cava, pancreas, most of the duodenum, kidneys and ureters, and the posterior aspects of the ascending and descending colon. Injuries here produce few early signs; FAST and DPL do not detect them reliably, and CT is the key investigation.
- **Pelvic compartment**: rectum, bladder, uterus and adnexa, iliac vessels. Bleeding from pelvic fractures is predominantly venous and from cancellous bone, and is controlled by pelvic binding, preperitoneal packing and angioembolisation rather than by laparotomy.`
        },
        {
          title: 'Fixed points and vulnerable relations',
          content: `Deceleration injures structures at the junction of mobile and fixed parts:

- The **duodenojejunal flexure** (ligament of Treitz) and the **ileocaecal region**, where mobile bowel meets fixed bowel.
- The **mesentery**, torn from the bowel with resulting devascularisation that may declare itself days later.
- The **renal pedicle**, with intimal tears of the renal artery and thrombosis.
- The **liver** suspended on its hepatic veins and ligaments, giving tears near the hepatic veins and retrohepatic cava.
- The **pancreas**, compressed against the vertebral column at the neck, over the superior mesenteric vessels.

The spleen is relatively fixed by its ligaments and capsule and is related to the ninth to eleventh left ribs; fractures of these ribs should prompt a search for splenic injury, and fractures of the right lower ribs for liver injury.`
        }
      ]
    },
    {
      title: 'Mechanisms and Pathophysiology',
      content: `Understanding the mechanism lets you predict the injury pattern before the first investigation. Ask how the patient was injured, with what, at what speed, whether restrained, and from what height.`,
      subsections: [
        {
          title: 'Blunt injury mechanisms',
          content: `- **Compression and crush**: solid organs are squeezed between the anterior abdominal wall or ribs and the spine, producing lacerations and haematomas of the spleen, liver and pancreas.
- **Deceleration**: differential movement of mobile and fixed structures shears vessels and mesentery (see the fixed points above).
- **Burst injury**: a sudden rise in pressure within a closed loop of bowel, stomach or a full bladder ruptures it, typically at the antimesenteric border.
- **Seat belt injury**: a lap belt worn high over the abdomen acts as a fulcrum. The triad of abdominal wall bruising (the **seat belt sign**), hollow viscus and mesenteric injury, and a flexion-distraction (**Chance**) fracture of the lumbar spine must be sought together.
- **Handlebar injury**: a bicycle or motorcycle handlebar driven into the upper abdomen, classically producing duodenal haematoma or pancreatic transection in children, with very little external bruising.`
        },
        {
          title: 'Penetrating injury mechanisms',
          content: `The energy transferred depends on mass and, above all, velocity of the missile (kinetic energy is proportional to mass multiplied by velocity squared).

| Feature | Stab wound | Low-velocity gunshot | High-velocity gunshot |
|---|---|---|---|
| Energy | Low | Moderate | High |
| Tissue damage | Along the track only | Track plus small rim | Permanent track plus temporary cavity, remote damage |
| Peritoneal breach | In perhaps half to two thirds of anterior stab wounds | Most anterior wounds | Most wounds |
| Significant visceral injury when peritoneum breached | Minority to about half | Large majority | Large majority, often multiple |
| Usual approach | Selective | Laparotomy for peritoneal violation, selective in experienced centres | Laparotomy |

Bullets may tumble, fragment and travel unpredictable paths, so the line between entry and exit wounds is only a guide. Shotgun injuries at close range carry wadding and clothing into the wound.`
        },
        {
          title: 'Haemorrhagic shock and the lethal triad',
          content: `Loss of circulating volume first triggers a sympathetic response: tachycardia, vasoconstriction, narrowing pulse pressure and anxiety. Systolic pressure is maintained until around 30% of blood volume is lost, so **a normal blood pressure does not exclude major haemorrhage**, especially in the young and fit.

| ATLS class | Blood loss (% volume) | Heart rate | Systolic BP | Mental state | Base deficit (approximate) |
|---|---|---|---|---|---|
| I | Up to 15% | Normal | Normal | Normal | 0 to minus 2 |
| II | 15–30% | Normal or raised | Normal | Anxious | Minus 2 to minus 6 |
| III | 31–40% | Raised | Normal or reduced | Confused | Minus 6 to minus 10 |
| IV | More than 40% | Markedly raised | Reduced | Lethargic | Beyond minus 10 |

The values are a teaching guide; the elderly, athletes, patients on beta blockers and pregnant women behave differently.

Uncontrolled bleeding sets up the **lethal triad**:
- **Hypothermia** from exposure, cold fluids and an open abdomen; it impairs clotting enzymes and platelets.
- **Acidosis** from tissue hypoperfusion and lactate; it further impairs coagulation and myocardial function.
- **Coagulopathy**: acute traumatic coagulopathy begins early from tissue injury and shock (with activation of protein C and hyperfibrinolysis), and is then worsened by dilution with crystalloid.

Many authors add **hypocalcaemia** (worsened by citrate in transfused blood) as a fourth element. Each element worsens the others; the aim of modern resuscitation and damage control surgery is to break this cycle before it becomes irreversible.`
        }
      ]
    },
    {
      title: 'Primary Survey and Resuscitation',
      content: `Every injured patient is managed in the ATLS sequence, with simultaneous rather than sequential activity when a team is available. The abdomen is assessed as part of **C (circulation with haemorrhage control)**: in the shocked patient you must identify where the blood is going. Blood is lost onto the floor (external bleeding), into the chest, into the abdomen, into the pelvis and retroperitoneum, and into long bone fractures.`,
      subsections: [
        {
          title: 'The ABCDE sequence applied',
          content: `1. **Airway with cervical spine protection**: secure the airway; assume a spinal injury in blunt trauma until excluded.
2. **Breathing**: exclude tension pneumothorax, open pneumothorax, massive haemothorax and flail chest; lower rib fractures point to the spleen and liver.
3. **Circulation**: control external bleeding with pressure, insert two large-bore cannulae (14 or 16 G) or an intraosseous needle, send blood for group and crossmatch, full blood count, electrolytes, lactate or blood gas and pregnancy test, and look for the source. Apply a pelvic binder at the level of the greater trochanters if pelvic fracture is suspected.
4. **Disability**: Glasgow Coma Scale and pupils. A reduced GCS makes abdominal examination unreliable.
5. **Exposure**: fully undress, log-roll, inspect the back, flanks, perineum and buttocks for wounds, and then prevent hypothermia with warm blankets and warmed fluids.

Adjuncts to the primary survey include continuous monitoring, eFAST, chest and pelvic radiographs, urinary catheter (after excluding urethral injury signs) and gastric tube (orogastric if a basal skull fracture is suspected).`
        },
        {
          title: 'Damage control resuscitation',
          content: `Damage control resuscitation is the set of measures that keeps a bleeding patient alive until the bleeding is surgically controlled:

- **Restrictive crystalloid**: limit crystalloid to an initial bolus of about 1 litre in adults (20 mL/kg in children) and move early to blood products. Large volumes of crystalloid dilute clotting factors, worsen acidosis and contribute to abdominal compartment syndrome.
- **Permissive hypotension**: in penetrating and blunt torso haemorrhage without head injury, a target systolic pressure of about 80–90 mmHg (or a palpable radial pulse and preserved consciousness) is accepted until haemorrhage control. It is **contraindicated in traumatic brain injury**, where cerebral perfusion must be maintained, and must be used cautiously in the elderly.
- **Balanced transfusion**: in massive haemorrhage give packed red cells, plasma and platelets in a ratio approaching 1:1:1 (the PROPPR trial compared 1:1:1 with 1:1:2 and found better early haemostasis and fewer deaths from exsanguination with 1:1:1, without a significant difference in overall mortality at 24 hours or 30 days). Fresh whole blood is a valuable alternative where component therapy is unavailable.
- **Massive transfusion protocol**: a pre-agreed protocol between the emergency department, laboratory and blood bank so that products arrive in packs without repeated requests.
- **Calcium**: monitor ionised calcium and replace with intravenous calcium chloride or gluconate during massive transfusion.
- **Warmth**: warmed fluids, warm theatre, forced-air warming.`
        },
        {
          title: 'Tranexamic acid',
          content: `The CRASH-2 trial (more than 20,000 adult trauma patients with, or at risk of, significant bleeding) showed that tranexamic acid reduced all-cause mortality and death from bleeding. Further analysis showed that benefit was greatest when given early, and that treatment started after 3 hours appeared harmful.

- **Adult dose**: 1 g intravenously over 10 minutes, followed by 1 g infused over 8 hours.
- **Timing**: as early as possible and **only within 3 hours of injury**.
- **Children**: doses of about 15 mg/kg (maximum 1 g) as a loading dose followed by an infusion are used in many national paediatric guidelines; follow your local protocol.

Tranexamic acid is cheap, stable at room temperature and on the WHO Model List of Essential Medicines, so it is particularly valuable where blood is scarce.`
        },
        {
          title: 'Response to initial resuscitation',
          content: `ATLS classifies the response to an initial fluid or blood bolus, and this response drives the next decision.

| Response | Vital signs | Likely blood loss | Next step |
|---|---|---|---|
| Rapid responder | Return to normal and stay normal | Small, bleeding stopped | Complete assessment; CT if indicated |
| Transient responder | Improve and then deteriorate | Moderate, ongoing | Blood, urgent surgeon, theatre or angioembolisation likely |
| Non-responder | Remain abnormal | Severe, ongoing | Immediate haemorrhage control in theatre; exclude non-haemorrhagic shock |

A non-responder with a positive FAST goes to theatre. A non-responder with a negative FAST still needs the chest, pelvis and long bones re-examined, and tension pneumothorax, cardiac tamponade and neurogenic shock considered.`
        }
      ]
    },
    {
      title: 'Secondary Survey and Clinical Examination',
      content: `The secondary survey is a head-to-toe examination with a full history, performed once the primary survey is complete and life-threatening problems are being managed. In the abdomen it aims to find injuries that are not yet causing shock, and it should be repeated: the first examination is a baseline, not a verdict.`,
      subsections: [
        {
          title: 'History',
          content: `Use the **AMPLE** history: Allergies, Medications (especially anticoagulants, antiplatelet drugs and beta blockers), Past medical history and Pregnancy, Last meal, and Events or Environment of the injury.

For blunt trauma, ask about speed, vehicle type, seat belt or helmet use, ejection, death of another occupant, steering wheel damage, height of fall and landing surface. For penetrating trauma, ask about the weapon (knife length, type of firearm, distance), number of wounds and position at the time of injury. Information from paramedics, relatives and police is valuable and should be documented.`
        },
        {
          title: 'Examination of the abdomen',
          content: `- **Inspection**: abrasions, contusions, the seat belt sign, tyre marks, distension, wounds (count them, look in the back, axillae, perineum and gluteal folds), evisceration of omentum or bowel. Periumbilical (**Cullen**) and flank (**Grey Turner**) bruising suggest retroperitoneal haemorrhage but appear late.
- **Palpation**: tenderness, guarding, rigidity, rebound. Shoulder tip pain (**Kehr's sign**), usually left, results from diaphragmatic irritation by blood and suggests splenic injury.
- **Percussion**: tenderness on gentle percussion is a sensitive sign of peritoneal irritation that is kinder than rebound testing.
- **Auscultation**: absent bowel sounds are non-specific in trauma.
- **Pelvis**: gentle examination for instability once only; do not rock a pelvis repeatedly.
- **Perineum, rectum and genitalia**: blood at the urethral meatus, perineal or scrotal haematoma, high-riding prostate, blood on rectal examination, and vaginal examination for open pelvic fractures.
- **Back**: log-roll for wounds, tenderness and steps in the spine.`
        },
        {
          title: 'When the examination cannot be trusted',
          content: `Abdominal examination has limited sensitivity in blunt trauma, and it becomes unreliable in the following situations:

- Reduced consciousness from head injury, alcohol or drugs.
- Spinal cord injury with loss of abdominal sensation.
- Distracting injuries, such as femoral or multiple rib fractures.
- Lower rib or pelvic fractures that produce local tenderness and guarding.
- Sedation, paralysis and intubation.
- Extremes of age and pregnancy.

In these patients a normal examination means little, and imaging (FAST plus CT in the stable patient) is required. Conversely, an awake, sober patient with no distracting injury and a normal repeated examination has a low probability of a significant intra-abdominal injury.`
        },
        {
          title: 'Signs and what they suggest',
          content: `| Finding | Suggests |
|---|---|
| Left lower rib fractures, left upper quadrant tenderness, Kehr's sign | Splenic injury |
| Right lower rib fractures, right upper quadrant tenderness | Liver injury |
| Seat belt sign, lumbar Chance fracture | Small bowel, colonic or mesenteric injury, pancreatic injury |
| Epigastric bruising from a handlebar | Duodenal haematoma or perforation, pancreatic transection |
| Haematuria, loin tenderness | Renal injury |
| Blood at meatus, high-riding prostate | Urethral injury; do not catheterise blindly |
| Bowel sounds heard in the chest, abnormal chest radiograph | Diaphragmatic rupture |
| Shock with an unstable pelvis | Pelvic haemorrhage |`
        }
      ]
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `The choice of investigation depends on the patient's physiology. **Unstable patients** get bedside tests only (FAST, sometimes DPL, chest and pelvic radiographs) and then go to theatre. **Stable patients** can have a complete anatomical diagnosis, usually by CT. Never send an unstable patient to the CT scanner, which has been called the "doughnut of death" for that reason.`,
      subsections: [
        {
          title: 'Laboratory tests',
          content: `- **Group and crossmatch** (or group and save in stable patients). Send at the first cannulation.
- **Haemoglobin and haematocrit**: an initial normal value does not exclude major bleeding, because haemodilution takes hours. Falling serial values are more useful.
- **Arterial or venous blood gas, lactate and base deficit**: sensitive markers of hypoperfusion and the adequacy of resuscitation. A base deficit worse than minus 6 or a raised lactate that does not clear signals ongoing shock.
- **Coagulation**: prothrombin time, APTT, fibrinogen and platelet count; viscoelastic tests (TEG or ROTEM) where available.
- **Serum amylase or lipase**: neither sensitive nor specific for pancreatic injury early, but a rising value on repeat testing raises suspicion.
- **Urinalysis**: haematuria points to urinary tract injury.
- **Pregnancy test** in all women of reproductive age.`
        },
        {
          title: 'FAST and eFAST',
          content: `Focused Assessment with Sonography in Trauma is a bedside ultrasound examination for free fluid, performed in a few minutes during the primary survey.

The four classic windows:
1. Subxiphoid or parasternal view of the pericardium (tamponade).
2. Right upper quadrant (hepatorenal pouch, Morison's pouch, the most dependent part of the upper abdomen in the supine patient).
3. Left upper quadrant (splenorenal recess and subphrenic space).
4. Pelvis (rectovesical or rectouterine pouch), best with a full bladder.

**eFAST** adds anterior chest views for pneumothorax (absent lung sliding) and views of the pleural bases for haemothorax.

Interpretation:
- **Positive FAST in an unstable patient** means haemoperitoneum is the likely cause of shock: go to theatre.
- **Positive FAST in a stable patient** means CT to define the injury.
- **Negative FAST** does not exclude injury. It may miss small volumes of fluid (a few hundred millilitres are usually needed), hollow viscus injury, diaphragmatic and retroperitoneal injuries, and it is operator-dependent and limited by obesity and surgical emphysema. Repeat it if the patient changes.
- In pelvic fractures, free fluid on FAST may be urine or blood tracking from the pelvis, and decisions need care.`
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis (often as part of a whole-body trauma CT) is the investigation of choice in the haemodynamically stable patient. It:

- Identifies and grades solid organ injuries using the AAST scales.
- Shows **active contrast extravasation (a blush)**, pseudoaneurysm and arteriovenous fistula, which predict failure of non-operative management and guide angioembolisation.
- Assesses the retroperitoneum: pancreas, duodenum, kidneys, aorta and vena cava.
- Evaluates the spine and pelvis at the same time.

CT is weaker for hollow viscus, mesenteric, pancreatic duct and diaphragmatic injury. Findings that should make you suspect a hollow viscus injury include free fluid without a solid organ injury (especially in a man), bowel wall thickening or abnormal enhancement, mesenteric stranding or haematoma, extraluminal air and extraluminal oral contrast. Triple-contrast CT (intravenous, oral and rectal) is used in some centres for flank and back stab wounds.

A normal CT in a patient with a reliable examination and no high-risk features allows safe discharge in many cases; a patient with unexplained free fluid or a seat belt sign needs admission and serial examination.`
        },
        {
          title: 'Diagnostic peritoneal lavage',
          content: `DPL has been largely replaced by FAST and CT in well-resourced centres, but it remains a sensitive, cheap and quick test that every surgical trainee in a resource-limited setting should be able to perform.

Technique in outline: decompress the stomach and bladder, open infraumbilical approach (supraumbilical in pelvic fracture and pregnancy), insert a catheter into the peritoneal cavity, aspirate, and if no gross blood, instil 1 litre of warm normal saline (10 mL/kg in children), allow it to mix, then drain by gravity and send the effluent.

| DPL result (blunt trauma) | Positive criterion |
|---|---|
| Initial aspirate | More than 10 mL gross blood, or enteric contents |
| Red cell count | More than 100,000 per cubic millimetre |
| White cell count | More than 500 per cubic millimetre |
| Other | Bile, bacteria or food fibres on microscopy, raised amylase |

Lower red cell thresholds are used for penetrating trauma in some protocols. DPL is very sensitive for haemoperitoneum but non-specific (it is positive with minor injuries that would not need surgery), it does not assess the retroperitoneum, and the only absolute contraindication is an existing clear indication for laparotomy. Previous abdominal surgery, morbid obesity, advanced cirrhosis, coagulopathy and pregnancy are relative contraindications.`
        },
        {
          title: 'Wound exploration, laparoscopy, radiographs',
          content: `- **Local wound exploration (LWE)**: under local anaesthesia and in good light, the wound of an anterior abdominal stab is extended and followed to see whether the anterior rectus sheath (or posterior fascia) has been breached. No breach means the patient can be discharged in suitable circumstances; a breach or an uncertain result leads to serial examination, imaging or laparoscopy according to protocol. It is not appropriate for thoracoabdominal, flank or back wounds, or in uncooperative or obese patients.
- **Diagnostic laparoscopy**: useful in the stable patient for detecting peritoneal penetration in tangential wounds and, especially, **diaphragmatic injury in left thoracoabdominal stab wounds**, which CT may miss. Beware a tension pneumothorax on insufflation if the diaphragm is breached.
- **Chest radiograph**: haemothorax, pneumothorax, free air under the diaphragm, a raised hemidiaphragm, bowel or a gastric tube in the chest.
- **Pelvic radiograph**: pelvic fractures in shocked blunt trauma patients.
- **Plain abdominal films with markers**: in gunshot wounds, radiopaque markers on entry and exit wounds and biplanar films help estimate missile trajectory and locate retained fragments.
- **Contrast studies**: water-soluble contrast for suspected duodenal injury, and retrograde urethrography or cystography for lower urinary tract injury.`
        },
        {
          title: 'Comparison of diagnostic tools',
          content: `| Test | Strengths | Weaknesses | Best use |
|---|---|---|---|
| FAST | Fast, bedside, repeatable, no radiation | Operator-dependent, misses small volumes, hollow viscus and retroperitoneum | Unstable patients; triage |
| CT | Organ-specific, grades injury, shows blush and retroperitoneum | Needs stability, transport, contrast, cost | Stable patients |
| DPL | Very sensitive for blood, cheap, bedside | Invasive, non-specific, blind to retroperitoneum and diaphragm | Unstable patient when FAST is equivocal or unavailable |
| Local wound exploration | Simple, avoids admission if fascia intact | Only anterior abdomen, unreliable in obesity | Anterior abdominal stab wounds |
| Laparoscopy | Direct view of peritoneum and diaphragm | General anaesthesia, misses retroperitoneal and some bowel injuries | Stable penetrating thoracoabdominal wounds |`
        }
      ]
    },
    {
      title: 'Decision Algorithms and Indications for Laparotomy',
      content: `The single most important question is: **is the patient haemodynamically stable or not?** The second question is the mechanism: blunt, stab or gunshot. The algorithms below are simplified versions of those in ATLS, the EAST guidelines and major trauma texts; your unit protocol should be read alongside them.`,
      subsections: [
        {
          title: 'Blunt abdominal trauma',
          content: `**Unstable patient**
1. Resuscitate (damage control resuscitation, tranexamic acid within 3 hours).
2. eFAST and chest and pelvic radiographs in the resuscitation room.
3. FAST positive: laparotomy.
4. FAST negative or equivocal: look for other sources (chest, pelvis, long bones, external). If none is found and the abdomen remains the suspected source, repeat FAST or perform DPL. A pelvic source is treated with binder, preperitoneal packing or angioembolisation.

**Stable patient**
1. Complete secondary survey.
2. CT of the abdomen and pelvis with intravenous contrast if the mechanism is significant, the examination is unreliable, there is abdominal tenderness, a seat belt sign, haematuria, falling haemoglobin, or the patient is going to theatre for another injury.
3. Solid organ injury without peritonitis: non-operative management in an appropriate setting, with angioembolisation for blush where available.
4. Hollow viscus injury signs, free air or peritonitis: laparotomy.
5. Unexplained free fluid: admission, serial examination and a low threshold for laparoscopy or laparotomy.`
        },
        {
          title: 'Anterior abdominal stab wounds',
          content: `1. **Immediate laparotomy** for shock, peritonitis, evisceration, or an impaled weapon still in place (which is removed only in theatre).
2. In the stable patient without these features, the options are local wound exploration, serial clinical examination, CT and diagnostic laparoscopy.
3. If the fascia is intact on LWE, the patient may be discharged after wound care.
4. If the fascia is breached or uncertain, **selective non-operative management (SNOM)** with serial examination every few hours by the same surgeon, with or without CT, is now standard in experienced centres. The EAST guideline supports SNOM in haemodynamically stable patients without peritonitis or diffuse tenderness, and recommends a period of at least 24 hours of observation with serial examination.
5. Any development of peritonitis, haemodynamic instability or falling haemoglobin during observation is an indication for laparotomy.

Mandatory laparotomy for all anterior stab wounds with peritoneal breach produces a high rate of non-therapeutic laparotomies, which carry their own morbidity, and is no longer recommended where reliable observation is possible.`
        },
        {
          title: 'Gunshot wounds',
          content: `- Most abdominal gunshot wounds that breach the peritoneum cause significant intra-abdominal injury, so **laparotomy remains the default** in most centres, particularly in resource-limited settings.
- Selective non-operative management of gunshot wounds is practised in some high-volume centres for stable patients without peritonitis, especially tangential wounds and isolated right upper quadrant wounds involving only the liver, with CT to define the track. It requires immediate access to CT, theatre and an experienced team.
- Thoracoabdominal gunshot wounds may need both chest drainage and laparotomy; decide which cavity to open first by the drain output and the patient's physiology.
- Document the number and site of wounds rather than labelling them "entry" or "exit", which is a forensic judgement.`
        },
        {
          title: 'Indications for laparotomy',
          content: `| Category | Indication |
|---|---|
| Physiology | Haemodynamic instability with a positive FAST or DPL, or with no other source of bleeding |
| Examination | Peritonitis; evisceration; impaled object; blood in the gastric aspirate or on rectal examination with a penetrating wound |
| Imaging | Free intraperitoneal air not explained otherwise; diaphragmatic rupture; intraperitoneal bladder rupture; CT evidence of bowel or mesenteric injury with devascularisation; extraluminal oral contrast |
| Mechanism | Gunshot wound with peritoneal violation (in most centres) |
| Course | Failure of non-operative management: deterioration, rising transfusion needs, developing peritonitis |

A **non-therapeutic laparotomy** is not harmless; it carries risks of ileus, adhesions, wound infection, incisional hernia and prolonged stay. The aim of selective management is to avoid it without missing the injuries that need surgery.`
        }
      ]
    },
    {
      title: 'Trauma Laparotomy and Damage Control Surgery',
      content: `The trauma laparotomy is an operation with a fixed sequence. It must be planned before the knife touches the skin: blood in the room, a warm theatre, the patient prepared from chin to knees and laterally to the table so that the chest and groins are accessible, and a clear communication with the anaesthetist about the patient's physiology.`,
      subsections: [
        {
          title: 'The sequence of a trauma laparotomy',
          content: `1. **Incision**: a long midline incision from xiphisternum to pubis, which gives access to every quadrant and can be extended into a sternotomy or a thoracotomy.
2. **Evacuate blood and clot** rapidly, and note where the clot is thickest, because that is usually the source.
3. **Pack all four quadrants** firmly with large abdominal packs to tamponade bleeding while the anaesthetist catches up with resuscitation.
4. **Remove packs sequentially**, starting away from the suspected source, and identify and control bleeding. Direct pressure, clamps, Pringle manoeuvre, suture, splenectomy or perihepatic packing.
5. **Control contamination**: identify bowel injuries, close holes temporarily with sutures, Babcock clamps or staplers.
6. **Systematic exploration**: run the bowel from the duodenojejunal flexure to the rectum, examining both sides of every loop and the mesentery; inspect stomach (front and back via the lesser sac), duodenum (Kocher manoeuvre), pancreas, liver, spleen, diaphragm, kidneys and pelvis.
7. **Decide**: definitive repair if physiology allows, or **damage control** if it does not.

Medial visceral rotation provides retroperitoneal access: **right-sided (Cattell–Braasch)** for the inferior vena cava, right kidney, duodenum and head of pancreas, and **left-sided (Mattox)** for the aorta, its visceral branches and the left kidney.`
        },
        {
          title: 'Retroperitoneal haematoma zones',
          content: `| Zone | Location | Main structures | Blunt trauma | Penetrating trauma |
|---|---|---|---|---|
| Zone 1 (central) | Midline, from the aortic hiatus to the sacral promontory | Aorta, IVC, coeliac, superior mesenteric and renal vessels, pancreas, duodenum | Explore | Explore |
| Zone 2 (lateral) | Paracolic, the kidney area | Kidneys, renal vessels, ureters, colon | Explore only if expanding, pulsatile or ruptured, or with urine leak | Generally explore (selective in some stable renal injuries) |
| Zone 3 (pelvic) | Pelvis | Iliac vessels, pelvic venous plexus | Do not explore; pelvic binder, preperitoneal packing, angioembolisation | Explore, with proximal and distal vascular control first |

A **portal or retrohepatic** haematoma is sometimes considered separately; if stable and non-expanding it is usually not explored.`
        },
        {
          title: 'Damage control surgery: indications',
          content: `Damage control surgery is an abbreviated operation that controls bleeding and contamination only, accepts an incomplete operation, and defers definitive repair until the patient's physiology has been restored. It was popularised for abdominal trauma by Rotondo and colleagues in 1993 and is now standard.

Consider damage control early, ideally at the start of the operation, when there is:
- Profound or persistent shock, or massive transfusion.
- Hypothermia (core temperature below about 35 °C).
- Acidosis (pH below about 7.2 or a severe base deficit).
- Coagulopathy, clinical (diffuse oozing from raw surfaces) or laboratory.
- Injuries that will take a long time to repair: complex liver injuries, major vascular injuries, or combined vascular and visceral injuries.
- Inability to close the abdomen without tension, or the need for a planned second look.
- Limited resources or expertise at the operating site, with the intention to transfer.`
        },
        {
          title: 'The phases of damage control',
          content: `1. **Phase 0 (damage control resuscitation)**: in the resuscitation room, as described earlier.
2. **Phase 1 (abbreviated laparotomy)**: control haemorrhage by packing, ligation, shunting, splenectomy or nephrectomy; control contamination by stapling or tying off bowel ends without anastomosis or stoma; and apply a **temporary abdominal closure**. Aim to be out of theatre in roughly an hour.
3. **Phase 2 (ICU resuscitation)**: rewarm, correct acidosis and coagulopathy, continue balanced transfusion, ventilate, and monitor bladder pressure.
4. **Phase 3 (planned re-look)**: usually within 24–48 hours once physiology is restored; remove packs, perform definitive repairs and anastomoses or stomas, and close the abdomen if possible.
5. **Phase 4 (definitive abdominal wall closure)**: primary fascial closure where possible; otherwise staged closure, planned ventral hernia with skin graft over granulation, and later reconstruction.

Temporary abdominal closure options range from commercial negative-pressure systems to a sterile plastic sheet (an opened sterile intravenous fluid bag sewn to skin is the classic "Bogota bag") or a home-made vacuum dressing using a perforated plastic sheet, gauze or towels and suction drains under an adhesive drape. Never close the fascia under tension in a damage control patient.`
        }
      ]
    },
    {
      title: 'Solid Organ Injuries',
      content: `The spleen and liver are the organs most often injured in blunt trauma. Most injuries in stable patients can be managed non-operatively; the grading systems help predict which will fail and guide operative choices. The American Association for the Surgery of Trauma (AAST) Organ Injury Scale, revised for spleen, liver and kidney in 2018, incorporates CT vascular findings.`,
      subsections: [
        {
          title: 'Splenic injury',
          content: `Clinical clues are left upper quadrant pain, Kehr's sign, left lower rib fractures and shock.

| AAST grade (2018) | Splenic injury |
|---|---|
| I | Subcapsular haematoma less than 10% of surface area; laceration less than 1 cm deep; capsular tear |
| II | Subcapsular haematoma 10–50% of surface area; intraparenchymal haematoma less than 5 cm; laceration 1–3 cm deep |
| III | Subcapsular haematoma more than 50% of surface area; ruptured subcapsular or intraparenchymal haematoma; intraparenchymal haematoma 5 cm or more; laceration more than 3 cm deep |
| IV | Vascular injury or active bleeding confined within the splenic capsule; laceration involving segmental or hilar vessels with more than 25% devascularisation |
| V | Shattered spleen; vascular injury with active bleeding extending beyond the spleen into the peritoneum |

**Management**
- **Non-operative management** for haemodynamically stable patients without peritonitis, regardless of grade, provided monitoring and immediate surgery are available. Success falls with higher grade.
- **Angioembolisation** for contrast blush, pseudoaneurysm or high-grade injury in stable patients where interventional radiology exists.
- **Splenectomy** for haemodynamic instability, failed NOM, or associated injuries requiring laparotomy where splenic salvage would prolong surgery in a sick patient.
- **Splenorrhaphy or partial splenectomy** may be possible in stable patients at laparotomy with lower grade injuries, but is less commonly performed now that NOM is standard.

**Delayed rupture**: a subcapsular haematoma can rupture days to weeks after injury, so patients managed non-operatively need clear advice about activity and warning symptoms.`
        },
        {
          title: 'Immunisation after splenectomy',
          content: `The spleen filters encapsulated bacteria and makes opsonising antibody. Asplenic patients have a lifelong increased risk of **overwhelming post-splenectomy infection (OPSI)**, most often from Streptococcus pneumoniae, with Haemophilus influenzae type b and Neisseria meningitidis; in Nigeria, severe malaria is an added risk.

- Vaccinate against **pneumococcus, Haemophilus influenzae type b and meningococcus**. After emergency splenectomy, vaccination is usually given about 2 weeks after surgery, or before discharge if follow-up is uncertain. Annual influenza vaccination is advised.
- **Antibiotic prophylaxis** (for example oral penicillin V, or amoxicillin) is recommended for a period after splenectomy and lifelong in high-risk patients in some guidelines; recommendations differ between countries, so follow current national guidance.
- Give the patient written information, an alert card, a standby course of antibiotics for fever, and advice on malaria prophylaxis and bed nets.
- Patients managed by embolisation or non-operatively usually retain splenic function.`
        },
        {
          title: 'Liver injury',
          content: `The liver is the largest solid organ and is commonly injured in both blunt and penetrating trauma.

| AAST grade (2018) | Hepatic injury |
|---|---|
| I | Subcapsular haematoma less than 10% of surface area; laceration less than 1 cm deep |
| II | Subcapsular haematoma 10–50%; intraparenchymal haematoma less than 10 cm; laceration 1–3 cm deep and up to 10 cm long |
| III | Subcapsular haematoma more than 50%; ruptured subcapsular or parenchymal haematoma; intraparenchymal haematoma more than 10 cm; laceration more than 3 cm deep; vascular injury or active bleeding contained within the liver |
| IV | Parenchymal disruption of 25–75% of a hepatic lobe; active bleeding beyond the liver into the peritoneum |
| V | Parenchymal disruption of more than 75% of a lobe; juxtahepatic venous injury (retrohepatic vena cava, central major hepatic veins) |

Earlier versions of the scale included a grade VI (hepatic avulsion), which you may still meet in older texts.

**Management**
- **NOM** succeeds in the large majority of stable blunt liver injuries, including many high-grade injuries, with angioembolisation for blush.
- **Operative management** for instability or peritonitis. Most bleeding liver injuries can be controlled by **perihepatic packing**: packs placed above, below and lateral to the liver to compress it back into its normal shape against the diaphragm and ribs, not stuffed into the laceration.
- **Pringle manoeuvre**: compression of the hepatoduodenal ligament (portal vein, hepatic artery, common bile duct) with fingers or a soft vascular clamp. If bleeding stops, the source is portal or arterial; if it continues, suspect hepatic vein or retrohepatic caval injury.
- Other techniques: suture of bleeding vessels after finger fracture, haemostatic agents, omental packing, ligation of the hepatic artery branch, resectional debridement of non-viable tissue. Formal anatomical resection is rarely needed acutely.
- Retrohepatic caval and hepatic venous injuries are among the most lethal injuries in surgery; packing and transfer to a hepatobiliary centre is often the best choice.

**Complications** include delayed bleeding, bile leak and biloma (often managed by percutaneous drainage and ERCP with stenting), abscess, haemobilia (classically a triad of right upper quadrant pain, jaundice and upper gastrointestinal bleeding, treated by angioembolisation) and bilhaemia.`
        },
        {
          title: 'Kidney and pancreas',
          content: `**Kidney**
- Suspected with haematuria, loin tenderness or bruising, and lower rib or transverse process fractures. Haematuria can be absent in renal pedicle injury.
- Most blunt renal injuries are managed non-operatively, including many high-grade injuries in stable patients. Angioembolisation treats active bleeding.
- Operative indications: haemodynamic instability attributable to the kidney, an expanding or pulsatile perirenal haematoma, and suspected renal pedicle avulsion. When performing a nephrectomy at trauma laparotomy, confirm that a contralateral kidney is present (palpation or prior imaging).
- Urinary extravasation often resolves with observation and ureteric stenting.

| AAST grade (2018) | Renal injury |
|---|---|
| I | Subcapsular haematoma or parenchymal contusion without laceration |
| II | Perirenal haematoma confined to Gerota fascia; laceration 1 cm deep or less without urinary extravasation |
| III | Laceration more than 1 cm deep without collecting system rupture or urinary extravasation; vascular injury or active bleeding contained within Gerota fascia |
| IV | Laceration into the collecting system with urinary extravasation; renal pelvis laceration or ureteropelvic disruption; segmental vessel injury; active bleeding beyond Gerota fascia; segmental or complete infarction from vessel thrombosis |
| V | Main renal artery or vein laceration or hilar avulsion; devascularised kidney with active bleeding; shattered kidney |

**Pancreas**

| AAST grade | Pancreatic injury |
|---|---|
| I | Minor contusion or superficial laceration without duct injury |
| II | Major contusion or laceration without duct injury or tissue loss |
| III | Distal transection or parenchymal injury with duct injury |
| IV | Proximal transection (to the right of the superior mesenteric vein) or parenchymal injury involving the ampulla |
| V | Massive disruption of the pancreatic head |

- Injured in a minority of abdominal traumas, often with other organs, and frequently missed because it is retroperitoneal. Classic mechanisms are epigastric blows and handlebars.
- CT may initially appear normal; repeat imaging and MRCP or ERCP help define the main duct.
- **The key question is integrity of the main pancreatic duct.**
  - No duct injury (contusion, minor laceration): haemostasis and closed suction drainage.
  - Distal duct transection (left of the superior mesenteric vessels): **distal pancreatectomy** with or without splenectomy, plus drainage.
  - Proximal injuries (head) without duodenal destruction: wide drainage, with definitive surgery later if a fistula persists.
  - Combined destructive injury of pancreatic head and duodenum: damage control, then pancreatoduodenectomy in a stable patient at a specialist centre, which is rarely needed.
- Complications: pancreatic fistula (the commonest), pseudocyst, abscess, pancreatitis.`
        }
      ]
    },
    {
      title: 'Hollow Viscus, Diaphragm and Vascular Injuries',
      content: `Hollow viscus injuries are less common than solid organ injuries in blunt trauma but are the classic missed injuries: early signs are subtle, imaging is imperfect, and peritonitis may take hours to develop. A delay in diagnosis beyond the first day is associated with more complications and higher mortality.`,
      subsections: [
        {
          title: 'Stomach and small bowel',
          content: `- **Stomach**: rupture in blunt trauma is uncommon and usually after a full meal; penetrating injuries are common. Inspect the posterior wall through the lesser sac. Repair in one or two layers after debridement.
- **Small bowel**: the commonest organ injured in gunshot wounds and frequently injured by seat belts. Injuries are often multiple and occur in pairs (entry and exit), so count holes: an odd number means you have missed one or the missile is tangential.
- **Repair**: simple perforations involving less than half the circumference are debrided and closed transversely to avoid narrowing.
- **Resection and anastomosis** for multiple holes close together, injury involving more than half the circumference, devascularised segments from mesenteric injury, or crush.
- **Mesenteric haematoma**: explore if expanding; check viability of the related bowel.
- In damage control, staple or tie off the bowel ends and leave them in discontinuity for the relook.`
        },
        {
          title: 'Duodenum',
          content: `- Mostly retroperitoneal, so injuries present late with vague pain, vomiting, fever and retroperitoneal air on CT (air around the right kidney or psoas).
- **Duodenal haematoma** (typical in children after handlebar or abuse): causes gastric outlet obstruction. Treat non-operatively with nasogastric decompression and parenteral nutrition for up to about two to three weeks; most resolve.
- **Perforation**: debridement and primary repair for most injuries, with drainage. For complex injuries, adjuncts such as pyloric exclusion and gastrojejunostomy, duodenal diverticulisation or tube duodenostomy have been described; their benefit is debated and practice varies.
- Always look for associated pancreatic injury.`
        },
        {
          title: 'Colon and rectum',
          content: `**Colon**
- For most penetrating colonic injuries, **primary repair or resection with primary anastomosis** is safe and preferred over routine colostomy; this practice is supported by randomised trials and by a multicentre study of destructive colon injuries.
- A **diverting stoma** (or end colostomy) is still chosen for destructive injuries in the presence of risk factors: haemodynamic instability, massive transfusion, significant comorbidity, delay to surgery, gross faecal contamination, or a damage control setting in which the bowel ends are left closed until the relook.

**Rectum**
- **Intraperitoneal rectal injuries** are managed like colonic injuries.
- **Extraperitoneal rectal injuries** are usually managed by **proximal faecal diversion** (loop sigmoid colostomy) with repair if easily accessible. Routine presacral drainage and distal rectal washout are no longer recommended in current practice guidelines.
- Suspect rectal injury in penetrating wounds of the buttock, perineum and pelvis; perform digital rectal examination and proctosigmoidoscopy.`
        },
        {
          title: 'Diaphragm',
          content: `- **Blunt rupture** is more common on the left, because the liver protects the right hemidiaphragm. It produces long radial tears, often with herniation of stomach, colon or spleen into the chest.
- **Penetrating injuries** are small, frequently missed, and may present months or years later with strangulated herniation of viscera into the chest.
- The chest radiograph may show an elevated or indistinct hemidiaphragm, bowel gas or a nasogastric tube in the chest; CT may miss small tears.
- **Left thoracoabdominal stab wounds** in stable patients should be evaluated by diagnostic laparoscopy (or thoracoscopy) because of the high rate of occult diaphragmatic injury.
- Repair acutely through the abdomen with non-absorbable sutures; chronic hernias are often repaired through the chest because of adhesions.`
        },
        {
          title: 'Major abdominal vessels',
          content: `- Injuries of the aorta, inferior vena cava, iliac, superior mesenteric and portal vessels are commonly penetrating and carry very high mortality; many patients die before reaching hospital.
- Patients arrive in profound shock and need damage control resuscitation, immediate laparotomy and, in some centres, resuscitative endovascular balloon occlusion of the aorta (REBOA) or a resuscitative thoracotomy with aortic cross-clamping as bridging measures. Resuscitative thoracotomy gives its best results after penetrating injury in a patient with signs of life on arrival; survival after blunt trauma without signs of life is very poor, and EAST guidance advises against it in that group.
- Principles: **proximal and distal control before opening a haematoma**, direct pressure on venous bleeding, ligation of veins (most infrarenal venous injuries can be ligated in extremis), repair or **temporary intravascular shunting** of arteries in damage control, and avoidance of complex reconstruction in the cold, coagulopathic patient.
- Arterial repair in a contaminated field may need extra-anatomical bypass later.`
        }
      ]
    },
    {
      title: 'Non-operative Management in Practice',
      content: `Non-operative management of solid organ injury is one of the major advances in trauma surgery, but it is a **treatment, not a default**. It must be planned, monitored and abandoned at the right moment. The WSES guidelines for splenic (2017) and liver (2020) trauma, and the EAST practice management guidelines, set out the evidence.`,
      subsections: [
        {
          title: 'Selection criteria',
          content: `NOM is appropriate when all of the following apply:

1. The patient is haemodynamically stable, or a rapid responder who remains stable.
2. There is no peritonitis or other indication for laparotomy (no hollow viscus injury on imaging).
3. The injury has been defined by CT.
4. The patient is in a unit where frequent clinical review is possible, blood is available, and theatre and a surgeon are immediately available around the clock.

High grade, large haemoperitoneum, older age and a reduced conscious level are not absolute contraindications in themselves, but they increase the risk of failure and demand closer monitoring. Where interventional radiology is not available, the threshold for operation should be lower, especially with contrast blush.`
        },
        {
          title: 'Monitoring protocol',
          content: `- Admit to a high-dependency area or a ward with close nursing for the first 24–48 hours.
- Vital signs hourly initially, then less often as the patient settles.
- **Serial abdominal examination**, ideally by the same clinician, every 4–6 hours for the first day.
- **Serial haemoglobin**, commonly every 6 hours for the first day, then daily.
- Bed rest in the early phase is common practice, although the evidence for strict prolonged bed rest is weak; mobilise when stable.
- Pharmacological thromboprophylaxis is usually started once bleeding has stabilised, often within 24–48 hours in stable patients, in line with current guidelines; decide with seniors.
- Repeat imaging is indicated for clinical change, not routinely for low-grade injuries.
- Advise avoidance of contact sports and heavy lifting for a period (often 6–8 weeks for higher grade splenic injuries) and give written return advice for pain, dizziness or collapse.`
        },
        {
          title: 'Recognising failure',
          content: `NOM has failed and laparotomy (or angioembolisation in a suitable stable patient) is needed when there is:

- Haemodynamic instability or a need for repeated transfusion to maintain haemoglobin.
- Development of peritonitis, suggesting a missed hollow viscus or pancreatic injury.
- A significant fall in haemoglobin not explained by haemodilution or other injuries.
- Increasing abdominal distension or rising bladder pressure.

Most failures of splenic NOM occur within the first few days. The mistake is not that NOM fails, but that its failure is recognised late because no one is examining the patient.`
        },
        {
          title: 'Role of angioembolisation',
          content: `Angioembolisation increases the success of NOM for splenic, hepatic, renal and pelvic bleeding in stable patients and in transient responders where it can be done quickly. Indications include contrast blush, pseudoaneurysm and arteriovenous fistula on CT, and ongoing bleeding in a high-grade injury. Complications include splenic infarction and abscess, hepatic necrosis, gallbladder ischaemia and bile leak, and contrast nephropathy. In many Nigerian centres interventional radiology is not yet routinely available out of hours, and this shapes local thresholds for surgery.`
        }
      ]
    },
    {
      title: 'Complications of Abdominal Trauma',
      content: `Complications arise from the injury itself, from missed injuries, from the operation and from resuscitation. Many are preventable by careful initial assessment and anticipation.`,
      subsections: [
        {
          title: 'Abdominal compartment syndrome',
          content: `Intra-abdominal pressure (IAP) is normally about 5–7 mmHg in critically ill adults. According to the World Society of the Abdominal Compartment Syndrome (WSACS) consensus definitions:

- **Intra-abdominal hypertension (IAH)**: sustained IAP of 12 mmHg or more.
- **Abdominal compartment syndrome (ACS)**: sustained IAP above 20 mmHg (with or without an abdominal perfusion pressure below 60 mmHg) associated with **new organ dysfunction or failure**.
- **Primary ACS** follows injury or disease in the abdomen (haemoperitoneum, packing, bowel oedema); **secondary ACS** follows massive resuscitation without abdominal injury.

**Measurement**: bladder pressure through the urinary catheter, with up to 25 mL of sterile saline instilled, transducer zeroed at the mid-axillary line, read at end-expiration in the supine patient with no abdominal muscle contraction.

**Effects**: reduced venous return and cardiac output, raised airway pressures and hypoxaemia, oliguria and renal failure, raised intracranial pressure and gut ischaemia.

**Management**: prevent it by restricting crystalloid and leaving the abdomen open in damage control. Treat with sedation and neuromuscular blockade, nasogastric and rectal decompression, drainage of ascites, correction of positive fluid balance, and **decompressive laparotomy** with temporary abdominal closure when organ dysfunction persists.`
        },
        {
          title: 'Missed injuries and sepsis',
          content: `- **Missed injuries**: hollow viscus, pancreatic, duodenal, diaphragmatic and ureteric injuries, and injuries in the back and flank. Tertiary survey (a complete re-examination within 24 hours, after the patient is awake) reduces the number.
- **Intra-abdominal abscess**: fever, ileus and leucocytosis days after surgery. Diagnose by ultrasound or CT; percutaneous drainage where possible, otherwise relaparotomy.
- **Anastomotic leak and enterocutaneous fistula**: more common after damage control, in the open abdomen and with hypoalbuminaemia. Manage sepsis, skin protection, fluid and electrolyte replacement and nutrition; many low-output fistulae close spontaneously.
- **Surgical site infection and wound dehiscence**: more common after contaminated trauma laparotomy; skin may be left open or loosely closed in heavily contaminated wounds.
- **Prophylactic antibiotics**: for penetrating abdominal injury, a single preoperative dose of a broad-spectrum agent covering aerobic and anaerobic bowel flora, continued for no more than 24 hours after a hollow viscus injury has been repaired, is the evidence-based standard (EAST). Longer courses do not reduce infection and promote resistance.`
        },
        {
          title: 'Organ-specific and general complications',
          content: `| Complication | Typical cause | Key management |
|---|---|---|
| Delayed splenic rupture | Subcapsular haematoma | Splenectomy or embolisation |
| OPSI | Splenectomy | Vaccination, prophylaxis, early antibiotics for fever |
| Biloma, bile leak | Liver injury | Percutaneous drainage, ERCP and stent |
| Haemobilia | Arterial-biliary fistula after liver injury | Angioembolisation |
| Pancreatic fistula and pseudocyst | Pancreatic duct injury | Drainage, nutrition, octreotide in selected cases, endoscopic or surgical drainage |
| Urinoma | Renal collecting system injury | Ureteric stent, percutaneous drain |
| Adhesive bowel obstruction | Laparotomy | Conservative first, surgery if strangulation |
| Incisional or ventral hernia | Laparotomy, open abdomen | Elective repair after recovery |
| Venous thromboembolism | Immobility, trauma | Early mechanical and pharmacological prophylaxis |

General complications include acute kidney injury, acute respiratory distress syndrome, transfusion reactions, multiple organ dysfunction and malnutrition. Early enteral feeding, when the gut allows, reduces septic complications.`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `Children, pregnant women and the elderly respond differently to injury, and their assessment and management must be adjusted.`,
      subsections: [
        {
          title: 'Children',
          content: `- **Anatomy**: the ribs are pliable and the abdominal wall thin, so the liver and spleen are less protected and injury can occur without rib fractures. The bladder is intra-abdominal in young children.
- **Physiology**: children maintain blood pressure until late, then decompensate abruptly. Tachycardia, poor capillary refill and altered consciousness are earlier signs than hypotension.
- **Resuscitation**: initial crystalloid bolus of 20 mL/kg warmed isotonic fluid, then early blood (often 10–20 mL/kg of packed red cells); weight-based drug doses; intraosseous access if veins cannot be found.
- **Imaging**: FAST is less sensitive in children; CT involves radiation, so use it when it will change management, with paediatric protocols.
- **Non-operative management** of splenic and hepatic injuries is the standard of care in stable children and succeeds in most; splenic preservation avoids OPSI.
- **Characteristic injuries**: handlebar injuries (duodenal haematoma, pancreatic transection), seat belt injuries with Chance fractures, and falls from trees in our setting.
- **Non-accidental injury** must be considered when the history does not match the injury, presentation is delayed, or there are injuries of different ages; follow child protection procedures.`
        },
        {
          title: 'Pregnancy',
          content: `- **Physiology**: blood volume increases by up to about half, so a pregnant woman may lose a large volume before showing signs; heart rate rises and blood pressure falls slightly in normal pregnancy; the fetus may be underperfused while the mother appears stable.
- **Aortocaval compression**: after about 20 weeks, the uterus compresses the vena cava in the supine position. Use manual left uterine displacement or a left lateral tilt (with spinal precautions).
- **Treat the mother first**: the best treatment for the fetus is effective resuscitation of the mother. Give oxygen and fluids, and do not withhold necessary imaging, including CT, because of fear of radiation.
- **Specific injuries**: placental abruption (abdominal pain, uterine tenderness, vaginal bleeding, fetal distress, coagulopathy), uterine rupture, and fetomaternal haemorrhage.
- **Fetal monitoring**: a viable fetus (from about 20–24 weeks, depending on local neonatal care) should have cardiotocographic monitoring, commonly for at least 4–6 hours after significant trauma.
- **Rhesus status**: give anti-D immunoglobulin to Rh-negative mothers after abdominal trauma; the Kleihauer–Betke test quantifies fetomaternal haemorrhage and guides additional dosing.
- **Perimortem caesarean section**: in maternal cardiac arrest with a uterus at or above the umbilicus, begin within 4 minutes of arrest so that delivery occurs by about 5 minutes; it improves maternal resuscitation and may save the baby.
- Involve the obstetric team early; DPL, if needed, is performed by an open supraumbilical approach.`
        },
        {
          title: 'The elderly',
          content: `- Falls from standing height cause significant injury in the elderly, especially those on anticoagulants or antiplatelet drugs.
- Physiological reserve is reduced, and beta blockers and pacemakers blunt tachycardia, so a "normal" heart rate may be falsely reassuring; a systolic pressure that would be normal for a young adult may represent shock in a hypertensive patient.
- Lactate and base deficit are useful early markers of occult hypoperfusion.
- Reverse anticoagulation promptly where there is significant bleeding, using the appropriate agent (vitamin K and prothrombin complex concentrate for warfarin, specific reversal agents where available for direct oral anticoagulants).
- NOM is used in the elderly, but failure is tolerated less well and the threshold for intervention is lower.
- Early involvement of seniors and discussion of goals of care with the patient and family are part of good management.`
        }
      ]
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `The principles of trauma care do not change with resources, but the tools do. A junior resident at UNTH or a district hospital must know how to deliver safe care when the CT scanner is broken, the blood bank has two units of group O, and the intensive care unit is full.`,
      subsections: [
        {
          title: 'Prehospital care and the law',
          content: `Formal prehospital trauma systems remain limited in much of Nigeria, although the National Emergency Medical Service and Ambulance System and agencies such as the Federal Road Safety Corps provide some coverage. Many patients are brought by bystanders or relatives, often without spinal precautions or haemorrhage control, and often after a long delay.

The **Compulsory Treatment and Care for Victims of Gunshot Act (2017)** requires hospitals to accept and treat victims of gunshot wounds without first demanding a police report or payment, and it imposes penalties for refusal. Clinicians should know it, record findings carefully, and notify the police as the Act requires, without delaying treatment.

Hospitals can improve care by establishing a trauma team activation system, a triage protocol, a resuscitation bay with a ready trauma trolley, a written massive haemorrhage protocol, and regular training in ATLS or Primary Trauma Care courses.`
        },
        {
          title: 'Diagnosis without CT',
          content: `- **Clinical examination repeated over time** by the same experienced clinician is the most important tool. Document each examination with time and findings.
- **Surgeon-performed FAST** is cheap, portable and teachable; every surgical trainee should learn it.
- **DPL** retains a real role in the unstable patient where FAST is unavailable or equivocal, and in the patient with an unreliable examination who must go to theatre for another injury.
- **Plain radiographs**: erect chest film for free air, supine and lateral decubitus abdominal films, and marker films for gunshot tracks.
- Where NOM cannot be safely monitored (no high-dependency nursing, unreliable blood supply, no out-of-hours theatre), the threshold for laparotomy must be lower, especially for high-grade splenic injuries. A splenectomy performed early in daylight is safer than one performed late in a patient in extremis.`
        },
        {
          title: 'Blood, theatre and transfer',
          content: `- **Blood supply**: maintain a list of willing donors among staff and families (a "walking blood bank"), and consider fresh whole blood when components are not available. Tranexamic acid should be in every emergency department.
- **Autotransfusion**: in selected patients with a large haemoperitoneum and no bowel contamination, salvaged intraperitoneal blood can be filtered and reinfused, using a cell salvage device where available. It is a recognised option when bank blood is scarce, but blood contaminated by bowel content must not be reinfused, and local protocols and consent should be followed.
- **Damage control for transfer**: if definitive surgery is beyond the capacity of a hospital, a damage control laparotomy with packing and temporary closure followed by transfer can save lives. Telephone the receiving consultant, send a clear written summary and operative note, and transfer with blood and a trained escort.
- **Cost**: many patients pay out of pocket. Do not delay life-saving care for payment; most teaching hospitals have emergency provisions, and the National Health Insurance Authority framework and the gunshot law support this.
- **Audit and registries**: local trauma registries and morbidity and mortality meetings identify preventable deaths and drive improvement; they are part of the work of every resident.`
        },
        {
          title: 'Prevention',
          content: `Surgeons are advocates for injury prevention. Effective measures include enforcement of seat belt and helmet laws for motorcycle riders and passengers, speed limits, road and vehicle maintenance, regulation of commercial motorcycles, control of drink-driving, and community efforts to reduce interpersonal and armed violence. The WHO Global Status Report on Road Safety documents the effectiveness of such measures and the scale of the burden in Africa.`
        }
      ]
    }
  ],

  keyPoints: [
    "Haemodynamic status is the first decision point: unstable patients with an abdominal source of bleeding go to theatre, stable patients get an anatomical diagnosis, usually by CT",
    "The spleen and liver are the organs most often injured in blunt trauma; the small bowel is the commonest organ injured in gunshot wounds",
    "A normal blood pressure does not exclude major haemorrhage; systolic pressure usually falls only after about 30% of blood volume has been lost",
    "Damage control resuscitation means restricted crystalloid, permissive hypotension (not in head injury), balanced 1:1:1 transfusion, calcium replacement and warming",
    "Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours reduces death from bleeding when given within 3 hours of injury; later use may harm",
    "A positive FAST in an unstable patient is an indication for laparotomy; a negative FAST does not exclude injury, particularly to hollow viscera and the retroperitoneum",
    "DPL remains a sensitive bedside test where CT is unavailable: more than 10 mL gross blood, more than 100,000 red cells or more than 500 white cells per cubic millimetre is positive in blunt trauma",
    "Selective non-operative management of anterior abdominal stab wounds is safe in stable patients without peritonitis when serial examination is reliable; most gunshot wounds with peritoneal violation still need laparotomy",
    "Damage control surgery controls haemorrhage and contamination, applies a temporary closure, restores physiology in ICU and returns for definitive repair after 24–48 hours",
    "Non-operative management of solid organ injury requires stability, CT diagnosis, no peritonitis, and immediate access to theatre; failure must be recognised early by serial examination and haemoglobin",
    "Hollow viscus, duodenal, pancreatic and diaphragmatic injuries are the classic missed injuries; unexplained free fluid on CT and the seat belt sign demand admission and repeated examination",
    "After splenectomy, vaccinate against pneumococcus, Haemophilus influenzae type b and meningococcus and educate the patient about OPSI and malaria",
    "Abdominal compartment syndrome is sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction; it is prevented by limiting crystalloid and treated by decompression"
  ],

  examTips: [
    "Examiners love the question of the unstable patient with a positive FAST: the answer is laparotomy, not CT, and you should say you would resuscitate on the way to theatre",
    "Know the ATLS classes of haemorrhagic shock and the responses to fluid (rapid, transient, non-responder), and be able to link each to a management decision",
    "Be ready to describe the steps of a trauma laparotomy in order (incision, evacuation, four-quadrant packing, haemorrhage control, contamination control, systematic exploration) and the three retroperitoneal zones with blunt and penetrating approaches",
    "Learn the DPL positive criteria and the AAST splenic grading in outline; you will rarely be asked for every detail, but you must know what distinguishes grades IV and V",
    "For any abdominal trauma vignette, state the mechanism, the physiology and the likely organs injured before naming an investigation; this structure earns marks in long cases and vivas",
    "In pregnancy questions, the answer is almost always to resuscitate the mother first, displace the uterus to the left, give anti-D to Rh-negative women and never withhold necessary imaging",
    "Quote CRASH-2 correctly: tranexamic acid within 3 hours, 1 g over 10 minutes then 1 g over 8 hours"
  ],

  clinicalPearls: [
    "Thickest clot marks the source: when you open a bloody abdomen, note where the clot is densest before you suck it out",
    "Count the holes in the bowel after a gunshot wound; an odd number means you have missed one or the missile ran tangentially",
    "Kehr's sign (left shoulder tip pain) after blunt trauma is splenic blood under the diaphragm until proved otherwise",
    "Free fluid on CT without a solid organ injury, especially in a man, is a hollow viscus or mesenteric injury until proved otherwise",
    "Perihepatic packs compress the liver back into shape from outside; packs pushed into the laceration tear it further",
    "If the Pringle manoeuvre does not stop liver bleeding, think of hepatic veins or retrohepatic cava, pack, and call for help rather than mobilising the liver",
    "A transient responder is a patient who is still bleeding; treat the transient improvement as a warning, not as reassurance",
    "The decision to do damage control is best made in the first minutes of the operation, not after two hours of heroic repair in a cold, acidotic patient",
    "Before a trauma nephrectomy, feel for the other kidney"
  ],

  commonMistakes: [
    "Sending a haemodynamically unstable patient to the CT scanner instead of to theatre",
    "Being reassured by a normal blood pressure or a normal first haemoglobin in a young patient with tachycardia and a significant mechanism",
    "Treating a negative FAST as proof that there is no intra-abdominal injury, and discharging the patient without CT or observation",
    "Giving several litres of crystalloid before blood, worsening coagulopathy, acidosis and the risk of abdominal compartment syndrome",
    "Giving tranexamic acid more than 3 hours after injury, or forgetting it altogether",
    "Starting non-operative management without CT diagnosis, without serial examination, or in a ward where nobody will notice deterioration",
    "Removing an impaled knife in the emergency room rather than in theatre with control",
    "Failing to log-roll and examine the back, flanks, perineum and axillae, and so missing wounds",
    "Closing the abdomen under tension after damage control surgery",
    "Forgetting post-splenectomy vaccination and patient education before discharge"
  ],

  references: [
    "American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.",
    "Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Feliciano DV, Mattox KL, Moore EE, editors. Trauma. 9th ed. New York: McGraw Hill; 2021.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.",
    "CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.",
    "Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.",
    "Rotondo MF, Schwab CW, McGonigal MD, et al. Damage control: an approach for improved survival in exsanguinating penetrating abdominal injury. J Trauma. 1993;35(3):375–382.",
    "Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.",
    "Coccolini F, Montori G, Catena F, et al. Splenic trauma: WSES classification and guidelines for adult and pediatric patients. World J Emerg Surg. 2017;12:40.",
    "Coccolini F, Coimbra R, Ordonez C, et al. Liver trauma: WSES 2020 guidelines. World J Emerg Surg. 2020;15:24.",
    "Como JJ, Bokhari F, Chiu WC, et al. Practice management guidelines for selective nonoperative management of penetrating abdominal trauma. J Trauma. 2010;68(3):721–733.",
    "Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.",
    "CRASH-2 collaborators. The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial. Lancet. 2011;377(9771):1096–1101.",
    "Goldberg SR, Anand RJ, Como JJ, et al. Prophylactic antibiotic use in penetrating abdominal trauma: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S321–S325.",
    "Bosarge PL, Como JJ, Fox N, et al. Management of penetrating extraperitoneal rectal injuries: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2016;80(3):546–551.",
    "Baker SP, O'Neill B, Haddon W, Long WB. The injury severity score: a method for describing patients with multiple injuries and evaluating emergency care. J Trauma. 1974;14(3):187–196.",
    "World Health Organization. Global Status Report on Road Safety 2023. Geneva: World Health Organization; 2023.",
    "Federal Republic of Nigeria. Compulsory Treatment and Care for Victims of Gunshot Act, 2017."
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: "A 28-year-old motorcyclist is brought in 1 hour after colliding with a car. He is alert, pulse 128/min, BP 84/50 mmHg, and has left lower rib tenderness. After 1 litre of warmed crystalloid and 2 units of blood his BP remains 82/48 mmHg. FAST shows fluid in the splenorenal recess and pelvis. Chest and pelvic radiographs are normal. What is the most appropriate next step?",
      options: [
        "Contrast-enhanced CT of the abdomen to grade the splenic injury",
        "Diagnostic peritoneal lavage to confirm haemoperitoneum",
        "Immediate laparotomy with ongoing resuscitation",
        "Splenic angioembolisation",
        "Admission to the ward for serial examination and haemoglobin"
      ],
      correctAnswer: 2,
      explanation: "He is a non-responder with a positive FAST and no other source of bleeding, so haemoperitoneum is causing his shock and he needs immediate haemorrhage control at laparotomy while resuscitation continues. CT would delay surgery and risks arrest in the scanner. DPL adds nothing once FAST is clearly positive. Angioembolisation is reserved for stable or rapidly responding patients in centres where it is immediately available. Ward observation of a non-responder is dangerous."
    },
    {
      id: 'q2',
      question: "A 35-year-old man has a stab wound 3 cm to the left of the umbilicus. He is fully alert, pulse 88/min, BP 128/80 mmHg, with mild tenderness only around the wound and no evisceration. Local wound exploration shows that the anterior rectus sheath has been breached. In a unit with reliable surgical staff and CT available, what is the most appropriate management?",
      options: [
        "Admission for serial clinical examination by the surgical team, with laparotomy if peritonitis or instability develops",
        "Immediate laparotomy because the fascia has been breached",
        "Discharge home with oral antibiotics and wound review",
        "Diagnostic peritoneal lavage with laparotomy if the red cell count exceeds 100,000 per cubic millimetre",
        "Immediate diagnostic laparoscopy for all such wounds"
      ],
      correctAnswer: 0,
      explanation: "Selective non-operative management with serial examination for at least 24 hours is supported by EAST guidelines for stable patients without peritonitis or diffuse tenderness, even when the fascia is breached. Mandatory laparotomy for fascial breach leads to many non-therapeutic operations. Discharge is only appropriate when the fascia is intact. DPL is non-specific and adds little in a stable patient who can be examined serially. Laparoscopy is mainly reserved for thoracoabdominal wounds or uncertain cases."
    },
    {
      id: 'q3',
      question: "A 40-year-old woman sustained blunt abdominal trauma in a bus crash 2 hours ago. She is stable, pulse 92/min, BP 124/76 mmHg. CT shows a splenic laceration 4 cm deep with a subcapsular haematoma covering about 30% of the surface, no active contrast extravasation and moderate haemoperitoneum. There is no other injury. What is the AAST (2018) grade and appropriate management?",
      options: [
        "Grade II; discharge home with analgesia",
        "Grade IV; emergency splenectomy",
        "Grade V; angioembolisation",
        "Grade III; splenorrhaphy at laparotomy",
        "Grade III; non-operative management with close monitoring"
      ],
      correctAnswer: 4,
      explanation: "A laceration deeper than 3 cm makes this a grade III injury; the haematoma size alone would be grade II, but the highest feature determines the grade. A stable patient without peritonitis is managed non-operatively with serial examination and haemoglobin in a unit able to operate immediately. Grade IV requires vascular injury or hilar or segmental devascularisation, and grade V a shattered spleen or bleeding into the peritoneum. Splenorrhaphy would mean an unnecessary laparotomy, and discharge is unsafe."
    },
    {
      id: 'q4',
      question: "A 25-year-old man arrives 90 minutes after a gunshot wound to the abdomen. He is hypotensive and the team is preparing for laparotomy. Regarding tranexamic acid, which statement is correct?",
      options: [
        "It should be withheld because penetrating trauma was excluded from CRASH-2",
        "Give 1 g intravenously over 10 minutes now, followed by 1 g infused over 8 hours",
        "Give 2 g as an intravenous bolus only if fibrinogen is low",
        "It is most effective when started 3–8 hours after injury",
        "It should be given only after laparotomy confirms surgical bleeding"
      ],
      correctAnswer: 1,
      explanation: "CRASH-2 included both blunt and penetrating trauma and showed that tranexamic acid reduced death from bleeding when given early. The standard adult regimen is 1 g IV over 10 minutes followed by 1 g over 8 hours, started within 3 hours of injury. Treatment after 3 hours appeared harmful, so delay is wrong. Waiting for laboratory fibrinogen or for operative findings wastes the critical early window. A 2 g bolus has been studied in other settings but is not the CRASH-2 regimen."
    },
    {
      id: 'q5',
      question: "A restrained front-seat passenger was in a head-on collision. She has a transverse band of bruising across the lower abdomen and back pain. She is stable. CT shows a flexion-distraction fracture of L2, a small amount of free fluid between bowel loops, mesenteric stranding and no solid organ injury. What is the most likely intra-abdominal injury?",
      options: [
        "Splenic laceration",
        "Renal pedicle avulsion",
        "Diaphragmatic rupture",
        "Small bowel or mesenteric injury",
        "Liver laceration"
      ],
      correctAnswer: 3,
      explanation: "The seat belt sign, a Chance (flexion-distraction) lumbar fracture and free fluid with mesenteric stranding but no solid organ injury form the classic picture of hollow viscus and mesenteric injury from a lap belt acting as a fulcrum. The spleen and liver would show lacerations on CT. A renal pedicle injury would show non-enhancement of the kidney. Diaphragmatic rupture usually shows chest radiograph or CT changes at the diaphragm, not this lower abdominal pattern."
    },
    {
      id: 'q6',
      question: "At laparotomy for a blunt trauma patient in profound shock, there is a grade IV liver laceration and two small bowel perforations. After 3 hours of surgery and 14 units of blood, the core temperature is 34 °C, pH 7.08 and there is diffuse oozing from all raw surfaces. What should the surgeon do now?",
      options: [
        "Pack the liver, close off the bowel injuries without anastomosis, apply a temporary abdominal closure and transfer to ICU",
        "Perform a formal right hepatectomy to remove the injured liver",
        "Resect the injured bowel and perform a hand-sewn anastomosis before closing the fascia",
        "Close the fascia tightly to tamponade the liver bleeding",
        "Continue repair of all injuries until the bleeding has stopped completely"
      ],
      correctAnswer: 0,
      explanation: "The patient has the lethal triad of hypothermia, acidosis and coagulopathy. This is the indication for damage control: control haemorrhage by perihepatic packing, control contamination by stapling or tying off bowel, apply a temporary closure, and restore physiology in ICU before a planned relook. Formal hepatectomy and anastomosis prolong surgery in a dying patient. Tight fascial closure risks abdominal compartment syndrome. Continuing to operate worsens the triad and is likely to be fatal."
    },
    {
      id: 'q7',
      question: "A 30-year-old man who underwent damage control laparotomy with perihepatic packing 12 hours ago is in ICU. His airway pressures are rising, urine output has fallen to 10 mL/h despite adequate filling, and the abdomen is tense. Bladder pressure is 28 mmHg. What is the most appropriate management?",
      options: [
        "Intravenous furosemide to restore urine output",
        "Increase crystalloid infusion to improve renal perfusion",
        "Immediate CT of the abdomen to look for bleeding",
        "Decompressive re-laparotomy with temporary abdominal closure",
        "Observation and repeat bladder pressure in 6 hours"
      ],
      correctAnswer: 3,
      explanation: "A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (renal and respiratory) is abdominal compartment syndrome by the WSACS definition. Medical measures may be tried briefly, but with established organ failure after packing, decompressive laparotomy is required. Diuretics do not help when renal perfusion is reduced by pressure. More crystalloid worsens oedema and pressure. CT delays treatment and transfer is risky. Observation for 6 hours allows organ failure to progress."
    },
    {
      id: 'q8',
      question: "A 6-year-old boy fell onto the handlebar of his bicycle 2 days ago. He now has persistent bilious vomiting and epigastric fullness but is afebrile and has no peritonism. Water-soluble contrast study shows a coiled-spring appearance in the second part of the duodenum with no extravasation. What is the most appropriate management?",
      options: [
        "Urgent laparotomy and evacuation of the haematoma",
        "Gastrojejunostomy to bypass the obstruction",
        "Nasogastric decompression and parenteral nutrition",
        "Pyloric exclusion with tube duodenostomy",
        "Immediate endoscopic incision of the haematoma"
      ],
      correctAnswer: 2,
      explanation: "This is an intramural duodenal haematoma, typical of handlebar injury in children. Without perforation it is managed conservatively with nasogastric decompression and nutritional support, usually parenteral, and most resolve within two to three weeks. Surgery is reserved for failure of conservative treatment or perforation. Laparotomy, gastrojejunostomy and pyloric exclusion are operations for complex perforations or persistent obstruction. Endoscopic incision is not standard management. Always consider associated pancreatic injury and child protection issues."
    },
    {
      id: 'q9',
      question: "A 22-year-old man has a stab wound in the left seventh intercostal space in the anterior axillary line. He is stable; chest radiograph shows a small left pneumothorax, treated with a chest drain. FAST and CT abdomen are normal and there is no peritonism. What is the best next investigation?",
      options: [
        "Repeat FAST in 6 hours",
        "Diagnostic peritoneal lavage",
        "Barium swallow",
        "Discharge after 24 hours if the chest drain stops bubbling",
        "Diagnostic laparoscopy"
      ],
      correctAnswer: 4,
      explanation: "Left thoracoabdominal stab wounds carry a high risk of occult diaphragmatic injury, which CT and FAST frequently miss and which can present years later with strangulated herniation. Diagnostic laparoscopy (or thoracoscopy) is the investigation of choice in stable patients. Repeat FAST and DPL do not reliably detect small diaphragmatic tears. Barium studies are not used for this. Discharge without assessing the diaphragm risks a missed injury."
    },
    {
      id: 'q10',
      question: "During a trauma laparotomy for a blunt injury, a stable, non-expanding haematoma is found in the pelvis, associated with a known pelvic fracture. The rest of the abdomen has been dealt with. What is the most appropriate management of the pelvic haematoma?",
      options: [
        "Open the haematoma and ligate the internal iliac arteries",
        "Leave it unopened and control pelvic bleeding with pelvic binder, preperitoneal packing or angioembolisation",
        "Open and evacuate the haematoma to reduce the risk of infection",
        "Explore the haematoma to exclude ureteric injury",
        "Insert a drain into the haematoma and close"
      ],
      correctAnswer: 1,
      explanation: "A zone 3 (pelvic) haematoma in blunt trauma should not be opened, because it releases the tamponade and provokes uncontrollable venous bleeding from the pelvic plexus and fracture surfaces. Bleeding is controlled by pelvic stabilisation, extraperitoneal packing and angioembolisation. Internal iliac ligation is not an effective routine measure. Evacuating or draining the haematoma has the same tamponade-releasing problem. Ureteric injury, if suspected, is assessed by imaging rather than haematoma exploration."
    },
    {
      id: 'q11',
      question: "A 45-year-old woman is managed non-operatively for a grade III liver injury after a fall. She was stable on admission. Twelve hours later her pulse has risen from 84 to 118/min, BP is 96/60 mmHg and haemoglobin has fallen from 11.8 to 8.2 g/dL. There is no other injury. Angiography is not available in your hospital tonight. What is the next step?",
      options: [
        "Transfuse 2 units and continue non-operative management",
        "Resuscitate and proceed to laparotomy",
        "Repeat CT abdomen to see whether the injury has progressed",
        "Start tranexamic acid and observe",
        "Arrange transfer to a centre with interventional radiology tomorrow"
      ],
      correctAnswer: 1,
      explanation: "Non-operative management has failed: she has become unstable with a significant fall in haemoglobin. Without immediate angioembolisation, the correct step is laparotomy for haemorrhage control, usually by packing. Transfusing and continuing NOM simply delays surgery in a patient who is still bleeding. Repeat CT is unsafe in an unstable patient. Tranexamic acid started more than 3 hours after injury may harm. Delaying transfer until tomorrow in a bleeding patient is dangerous."
    },
    {
      id: 'q12',
      question: "A 19-year-old student underwent emergency splenectomy for a shattered spleen after a road traffic crash. He is recovering well on the fifth postoperative day and discharge is planned for tomorrow. Follow-up is uncertain because he lives far away. Which plan is most appropriate?",
      options: [
        "No vaccines are needed because the splenectomy was for trauma, not disease",
        "Give vaccines only if he develops a serious infection later",
        "Arrange vaccination 6 months after surgery when immunity has recovered",
        "Give pneumococcal vaccine alone and no antibiotic advice",
        "Give pneumococcal, Hib and meningococcal vaccines before discharge, with antibiotic advice and malaria precautions"
      ],
      correctAnswer: 4,
      explanation: "Traumatic asplenia carries the same lifelong risk of overwhelming post-splenectomy infection as splenectomy for disease. Vaccination is ideally about 2 weeks after emergency splenectomy, but if follow-up is uncertain it should be given before discharge rather than risk missing it. Cover pneumococcus, Haemophilus influenzae type b and meningococcus, provide antibiotic prophylaxis or standby advice according to guidelines, and advise on malaria. Delaying for 6 months, waiting for infection, or giving pneumococcal vaccine alone leaves him unprotected."
    },
    {
      id: 'q13',
      question: "A 27-year-old woman, 30 weeks pregnant, is brought in after a car crash. She is lying flat on a spinal board, pulse 112/min, BP 88/54 mmHg. She complains of abdominal pain. What is the most appropriate immediate action?",
      options: [
        "Manually displace the uterus to the left while beginning resuscitation",
        "Perform an immediate caesarean section to deliver the fetus",
        "Avoid all radiographs and CT until the fetus has been assessed",
        "Give a vasopressor to restore blood pressure before fluids",
        "Perform cardiotocography before any maternal resuscitation"
      ],
      correctAnswer: 0,
      explanation: "At 30 weeks the uterus compresses the inferior vena cava in the supine position, reducing venous return and worsening hypotension. Manual left uterine displacement (or tilting the board) while resuscitating the mother is the immediate priority. Caesarean section is not indicated in a mother with a cardiac output; perimortem section applies to cardiac arrest. Necessary imaging must not be withheld. Vasopressors before volume worsen uteroplacental perfusion. Fetal monitoring follows maternal resuscitation, because the mother is treated first."
    },
    {
      id: 'q14',
      question: "A 33-year-old man has a single gunshot wound to the right iliac fossa. At laparotomy there is a 1 cm perforation of the caecum with minimal contamination. He is haemodynamically stable, operated on within 2 hours of injury, and has no other injuries. What is the most appropriate management of the colonic injury?",
      options: [
        "Right hemicolectomy with end ileostomy",
        "Exteriorisation of the injured caecum",
        "Defunctioning loop transverse colostomy with repair",
        "Debridement and primary repair",
        "Leave the perforation and place a pelvic drain"
      ],
      correctAnswer: 3,
      explanation: "Non-destructive colonic injuries in stable patients without major contamination or significant comorbidity are safely managed by primary repair, as shown in randomised trials; routine colostomy is no longer recommended. Resection with stoma or exteriorisation is reserved for destructive injuries with risk factors such as shock, massive transfusion or delay. A defunctioning stoma adds morbidity and a second operation without benefit. Leaving a perforation unrepaired would cause faecal peritonitis."
    },
    {
      id: 'q15',
      question: "A man is brought in after an assault. Diagnostic peritoneal lavage is performed because FAST is unavailable and he has a head injury with GCS 9. Which result is a positive finding in blunt trauma?",
      options: [
        "Red cell count of 20,000 per cubic millimetre",
        "White cell count of 200 per cubic millimetre",
        "Aspiration of 15 mL of gross blood before lavage",
        "Return of 700 mL of the 1 litre of instilled fluid",
        "Clear effluent with a normal amylase"
      ],
      correctAnswer: 2,
      explanation: "In blunt trauma, aspiration of more than 10 mL of gross blood is a positive DPL and is an indication for laparotomy in the right clinical context. Other positive criteria are a red cell count above 100,000 or a white cell count above 500 per cubic millimetre, and bile, bacteria or food fibres. The red and white cell counts given are below the blunt thresholds. The volume of effluent returned does not indicate injury, and clear effluent with normal amylase is negative."
    },
    {
      id: 'q16',
      question: "A 60-year-old man on bisoprolol for hypertension falls from a ladder. His pulse is 78/min and BP 110/70 mmHg (usual 160/95 mmHg). He has left upper quadrant tenderness. Lactate is 4.8 mmol/L and base deficit minus 7. What is the best interpretation?",
      options: [
        "He is haemodynamically normal because his pulse is below 100/min",
        "The raised lactate is due to the beta blocker",
        "He should be discharged with analgesia because his blood pressure is normal",
        "He is likely to be in significant haemorrhagic shock masked by his beta blocker and baseline hypertension",
        "The base deficit is reliable only in children"
      ],
      correctAnswer: 3,
      explanation: "Beta blockers prevent the expected tachycardia, and a BP of 110 mmHg in a man who is normally 160 mmHg represents a significant fall. A raised lactate and a base deficit worse than minus 6 indicate tissue hypoperfusion, consistent with significant blood loss. He needs resuscitation and urgent assessment for splenic injury. A normal heart rate is falsely reassuring here. Beta blockers do not cause this lactic acidosis. Base deficit is a validated marker in adults."
    },
    {
      id: 'q17',
      question: "During a trauma laparotomy for a stab wound to the right upper quadrant, there is profuse bleeding from a deep liver laceration. The surgeon compresses the hepatoduodenal ligament and the bleeding continues unchanged. What is the most likely source of the bleeding?",
      options: [
        "The right hepatic artery",
        "The portal vein",
        "The hepatic veins or retrohepatic inferior vena cava",
        "The cystic artery",
        "The gastroduodenal artery"
      ],
      correctAnswer: 2,
      explanation: "The Pringle manoeuvre occludes inflow through the hepatic artery and portal vein. If bleeding continues despite effective Pringle, the source is outflow: the hepatic veins or the retrohepatic vena cava. These injuries are highly lethal and are best managed by perihepatic packing and senior or specialist help rather than mobilisation of the liver. Bleeding from the hepatic artery, portal vein or their branches would be reduced by the Pringle. The cystic and gastroduodenal arteries lie outside the liver laceration."
    },
    {
      id: 'q18',
      question: "A 24-year-old man has a gunshot wound to the anterior abdomen. He is haemodynamically stable but has generalised tenderness and guarding. Marker radiographs suggest a track crossing the midline. He is in a district hospital without CT. What is the most appropriate management?",
      options: [
        "Laparotomy",
        "Selective non-operative management with serial examination",
        "Local wound exploration under local anaesthesia",
        "Diagnostic peritoneal lavage before deciding",
        "Transfer to a centre with CT for assessment before any surgery"
      ],
      correctAnswer: 0,
      explanation: "Peritonitis after an abdominal gunshot wound is an absolute indication for laparotomy, regardless of haemodynamic stability; most such wounds cause significant visceral injury. Selective non-operative management of gunshot wounds is only considered in stable patients without peritonitis in experienced centres with CT. Local wound exploration has no role in gunshot wounds. DPL adds nothing when the indication is already clinical. Transfer for CT in a patient with peritonitis delays necessary surgery."
    },
    {
      id: 'q19',
      question: "A 38-year-old man is managed non-operatively after CT showed a grade II splenic injury and free fluid. On the second day he develops worsening generalised abdominal pain, fever of 38.5 °C, tachycardia and diffuse guarding. His haemoglobin is stable. What is the most likely explanation?",
      options: [
        "Delayed splenic rupture",
        "Normal resolution of haemoperitoneum",
        "Post-splenic injury atelectasis",
        "Splenic abscess",
        "Missed hollow viscus injury"
      ],
      correctAnswer: 4,
      explanation: "Developing peritonitis with fever and a stable haemoglobin suggests contamination rather than bleeding: a missed bowel or pancreatic injury is the classic cause of failure of non-operative management in this pattern, and laparotomy is indicated. Delayed splenic rupture presents with bleeding and a falling haemoglobin. Haemoperitoneum alone causes mild irritation, not progressive peritonitis with fever. Atelectasis does not cause guarding. A splenic abscess develops later, usually after embolisation, and causes localised rather than generalised signs."
    },
    {
      id: 'q20',
      question: "A 50-year-old man has an extraperitoneal rectal injury from a gunshot wound to the buttock. He is stable and the injury is low and not easily accessible. What is the most appropriate management?",
      options: [
        "Primary repair through a transanal approach without diversion",
        "Proximal diverting sigmoid colostomy",
        "Abdominoperineal resection",
        "Routine presacral drainage and distal rectal washout alone",
        "Antibiotics alone and observation"
      ],
      correctAnswer: 1,
      explanation: "Extraperitoneal rectal injuries that cannot be easily repaired are managed by proximal faecal diversion, usually a loop sigmoid colostomy, with antibiotics. Repair is added only if the injury is readily accessible. Transanal repair without diversion is not standard for gunshot injuries. Abdominoperineal resection is far too radical. Routine presacral drainage and distal washout are no longer recommended in current guidelines and would not be used alone. Antibiotics without diversion risk severe pelvic sepsis."
    },
    {
      id: 'q21',
      question: "A 3-year-old child has fallen from a balcony. She is pale, has a heart rate of 170/min and a capillary refill time of 4 seconds, but her blood pressure is in the normal range for age. What is the most appropriate initial fluid management?",
      options: [
        "Maintenance fluids only because blood pressure is normal",
        "1 litre of normal saline as a rapid bolus",
        "Wait for haemoglobin before giving any fluid",
        "Albumin 4.5% 5 mL/kg",
        "Warmed isotonic crystalloid 20 mL/kg, followed by blood 10–20 mL/kg if she does not respond"
      ],
      correctAnswer: 4,
      explanation: "Children compensate for haemorrhage by tachycardia and vasoconstriction, maintaining blood pressure until late, so tachycardia and prolonged capillary refill indicate shock despite normal pressure. Initial resuscitation is a 20 mL/kg bolus of warmed isotonic crystalloid, moving early to blood at 10–20 mL/kg. Maintenance fluids under-treat shock. A fixed 1 litre bolus is not weight-based and is excessive. Waiting for haemoglobin delays treatment, and the first value may be normal. Albumin is not a standard trauma resuscitation fluid."
    },
    {
      id: 'q22',
      question: "At trauma laparotomy for a penetrating wound, a haematoma is found in the central retroperitoneum just below the pancreas, around the origin of the superior mesenteric artery. The patient is otherwise stable. What should the surgeon do?",
      options: [
        "Leave the haematoma unopened as it is retroperitoneal",
        "Explore the haematoma after obtaining proximal and distal vascular control",
        "Pack the area and close the abdomen without exploration",
        "Order a CT scan after closure to define the injury",
        "Insert a drain and observe the output"
      ],
      correctAnswer: 1,
      explanation: "Central (zone 1) retroperitoneal haematomas are explored in both blunt and penetrating trauma, because they may contain injuries to the aorta, its visceral branches, the vena cava, pancreas or duodenum. Exploration requires proximal and distal control first, often by medial visceral rotation or supracoeliac control. Leaving it, packing without exploration, deferring to CT or draining it all risk missing a lethal vascular or visceral injury. Non-exploration applies to stable lateral haematomas in blunt trauma and pelvic haematomas in blunt trauma."
    },
    {
      id: 'q23',
      question: "A Rhesus-negative woman at 26 weeks of gestation is involved in a minor road traffic collision with a blow to the abdomen. She is stable, the uterus is non-tender and the fetal heart is normal. What is the most appropriate plan?",
      options: [
        "Discharge immediately as the injury is minor",
        "Perform immediate caesarean section to avoid abruption",
        "Give tranexamic acid to prevent abruption",
        "Give anti-D immunoglobulin, perform a Kleihauer–Betke test and monitor the fetus for several hours",
        "Avoid anti-D because there is no vaginal bleeding"
      ],
      correctAnswer: 3,
      explanation: "Even minor abdominal trauma can cause fetomaternal haemorrhage and delayed placental abruption. A Rhesus-negative mother should receive anti-D, with the Kleihauer–Betke test to quantify fetomaternal haemorrhage and guide extra doses, and a viable fetus should have cardiotocographic monitoring for several hours. Immediate discharge misses delayed abruption. Caesarean section is not indicated in a stable mother with a normal fetus. Tranexamic acid does not prevent abruption. Anti-D is needed even without vaginal bleeding."
    },
    {
      id: 'q24',
      question: "A haemodynamically stable patient has a blunt grade IV renal injury with a small, non-expanding perirenal haematoma and minor urinary extravasation on CT. Haematuria is clearing. There are no other injuries. What is the most appropriate management?",
      options: [
        "Non-operative management with monitoring, considering a ureteric stent if extravasation persists",
        "Immediate nephrectomy",
        "Renal exploration and repair of the collecting system",
        "Open drainage of the perirenal haematoma",
        "Intravenous urography before any decision"
      ],
      correctAnswer: 0,
      explanation: "Most blunt renal injuries, including many high-grade injuries in stable patients, are managed non-operatively; urinary extravasation often resolves spontaneously, and persistent leaks are treated by ureteric stenting or percutaneous drainage. Nephrectomy or exploration is indicated for instability, an expanding or pulsatile haematoma, or pedicle avulsion. Exploration of a stable perirenal haematoma releases tamponade and increases the chance of nephrectomy. Intravenous urography has been replaced by CT, which has already defined the injury."
    },
    {
      id: 'q25',
      question: "A 26-year-old man with a blunt splenic injury is being considered for non-operative management in a hospital where CT is available but there is no interventional radiology and nursing on the surgical ward is one nurse to 30 patients at night. CT shows a grade IV injury with a contrast blush. He is a rapid responder. What is the best decision?",
      options: [
        "Non-operative management on the general ward with daily haemoglobin",
        "Discharge home with advice to return if pain worsens",
        "Lower the threshold for early splenectomy, because the conditions for safe NOM are not met",
        "Give tranexamic acid daily for 5 days instead of surgery",
        "Repeat CT every 6 hours to detect bleeding"
      ],
      correctAnswer: 2,
      explanation: "Safe non-operative management needs stability, close monitoring, blood and immediate theatre access. A high-grade injury with a blush is at high risk of failure, and without angioembolisation or adequate nursing observation, deterioration may go unrecognised. Early splenectomy, performed in a controlled way, is the safer choice here. Ward NOM with daily haemoglobin is inadequate monitoring. Discharge is dangerous. Tranexamic acid is given once within 3 hours, not daily, and repeated CT exposes him to radiation without replacing clinical observation."
    }
  ]
};

export default article;
